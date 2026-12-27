import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-suites (Suites numériques). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-suites-p0-s0": [
    { title: r`Premier calcul de terme`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=2n+1$. Quelle est la valeur du terme $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Domaine de définition d'une suite`, prompt: r`Une suite numérique est une fonction définie sur :`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{N}$ ou une partie de $\mathbb{N}$ à partir d'un certain rang`, r`$\mathbb{Z}$ tout entier sans restriction`, r`l'intervalle $[0\,;\,1]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Une suite est une fonction`, prompt: r`Une suite numérique est-elle une fonction définie sur $\mathbb{N}$ ou sur une partie de $\mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Population en hausse`, prompt: r`Une population de $1200$ habitants augmente de $5\%$ par an. On note $u_0=1200$ et $u_{n+1}=1{,}05\,u_n$. Quelle est la valeur de $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 1260 }, difficulty: 1 },
    { title: r`Notation d'une suite entière`, prompt: r`Quelle notation désigne la suite entière, et non un seul de ses termes ?`, type: "qcm", options: [r`$u_n$`, r`$(u_n)$`, r`$u_{n+1}$`, r`$n$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calcul par récurrence`, prompt: r`On considère la suite définie par $u_0=2$ et $u_{n+1}=3u_n-1$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Reconnaître une relation de récurrence`, prompt: r`La suite définie par $u_0=1$ et $u_{n+1}=2u_n+3$ est définie par :`, type: "qcm", options: [r`une formule explicite uniquement`, r`une relation de récurrence`, r`une fonction continue`, r`une équation du second degré`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Suite alternée`, prompt: r`La suite définie par $u_n=(-1)^n$ pour $n\in\mathbb{N}$ est-elle alternée ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Notations vraies`, prompt: r`On considère une suite numérique $(u_n)$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$(u_n)$ désigne la suite entière`, r`$u_n$ désigne le terme d'indice $n$`, r`une suite est une fonction définie sur une partie de $\mathbb{N}$`, r`$u_n$ désigne toujours la suite entière`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Baisse de $5\%$`, prompt: r`Une grandeur vaut $800$ à l'étape $0$ et diminue de $5\%$ à chaque étape. On note $u_0=800$ et $u_{n+1}=0{,}95\,u_n$. Quelle est la valeur de $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 760 }, difficulty: 3 },
    { title: r`Escalier et carreaux`, prompt: r`Un escalier est modélisé par la suite $u_n=n^2+n+1$, où $u_n$ est le nombre de carreaux à l'étape $n$. Combien de carreaux compte l'étape $n=5$ ?`, type: "qcm", options: [r`$25$`, r`$36$`, r`$26$`, r`$31$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Interpréter un coefficient multiplicateur`, prompt: r`Une suite est définie par $u_{n+1}=1{,}08\,u_n$. Que traduit le coefficient $1{,}08$ ?`, type: "qcm", options: [r`une hausse de $8\%$`, r`une baisse de $8\%$`, r`une hausse de $1{,}08\%$`, r`une division par $1{,}08$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Reconnaître une baisse`, prompt: r`Un capital est multiplié par $0{,}95$ à chaque étape. Cela correspond-il à une baisse de $5\%$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Situations discrètes`, prompt: r`Cocher toutes les situations qui peuvent être modélisées naturellement par une suite.`, type: "multi", options: [r`l'évolution d'une population année après année`, r`le capital d'un placement après $n$ années`, r`le nombre de carreaux d'un escalier à l'étape $n$`, r`la position d'un point sur une droite à tout instant`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Retrouver un indice`, prompt: r`La suite est définie par $u_n=\frac{1}{n}$ pour $n\ge 1$. Pour quel indice $n$ a-t-on $u_n=\frac{1}{5}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Capital et intérêts composés`, prompt: r`Un capital de $1000$ euros est placé à $4\%$ par an, avec intérêts composés. On note $C_n$ le capital après $n$ années. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$C_0=1000$`, r`$C_{n+1}=1{,}04\,C_n$`, r`$C_1=1040$`, r`$C_n=C_0+4n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Capital après deux ans`, prompt: r`Un capital de $1000$ euros est placé à $4\%$ par an, avec intérêts composés. On note $C_n$ le capital après $n$ années. Quelle est la valeur de $C_2$ ?`, type: "numeric", answer: { type: "numeric", value: 1081.6 }, difficulty: 5 },
    { title: r`Terme de rang $n+1$`, prompt: r`Pour une suite $(u_n)$, quelle notation désigne le terme de rang $n+1$ ?`, type: "qcm", options: [r`$u_n+1$`, r`$u_n$`, r`$u_{n+1}$`, r`$(u_{n+1})$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Confusion sur l'indice`, prompt: r`Pour une suite numérique, le terme $u_{n+1}$ s'obtient-il toujours en ajoutant $1$ au nombre $u_n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Hausse puis baisse`, prompt: r`Une grandeur vaut $100$ à l'étape $0$. Elle augmente de $20\%$ à l'étape $1$, puis diminue de $20\%$ à l'étape $2$. Si on note $u_0=100$, $u_1=1{,}2\,u_0$ et $u_2=0{,}8\,u_1$, quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 6 },
  ],
  "1re-suites-p1-s0": [
    { title: r`Terme d'une suite explicite`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=3n-2$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Premier terme`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=2n+1$. Quelle est la valeur de $u_0$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Suite définie sur $\mathbb{N}$`, prompt: r`La suite $(u_n)$ définie par $u_n=n^2$ pour tout $n\in\mathbb{N}$ est-elle définie sur $\mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Suite définie à partir d'un rang`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{1}{n-1}$ pour $n\ge 2$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Signification d'un terme`, prompt: r`Pour une suite $(u_n)$, que représente le nombre $u_5$ ?`, type: "qcm", options: [r`la suite entière`, r`le terme d'indice $5$`, r`le terme d'indice $6$`, r`l'indice de la suite`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Trois termes par récurrence`, prompt: r`On considère la suite définie par $u_0=3$ et $u_{n+1}=2u_n-1$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 2 },
    { title: r`Reconnaître une formule explicite`, prompt: r`Laquelle des formules suivantes définit une suite de façon explicite ?`, type: "qcm", options: [r`$u_0=2$ et $u_{n+1}=u_n+3$`, r`$u_n=4n-1$`, r`$u_0=1$ et $u_{n+1}=2u_n$`, r`$u_0=0$, $u_1=1$ et $u_{n+2}=u_{n+1}+u_n$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rôle du terme initial`, prompt: r`La relation $u_{n+1}=2u_n$ suffit-elle, à elle seule, à définir une suite unique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Calculs de termes`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=5n+2$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_0=2$`, r`$u_1=7$`, r`$u_2=12$`, r`$u_n$ est constante`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Suite de Fibonacci`, prompt: r`On considère la suite définie par $u_0=0$, $u_1=1$ et $u_{n+2}=u_{n+1}+u_n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Terme d'une suite quotient`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=\frac{n+1}{n+2}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 3 },
    { title: r`Suite alternée en un rang impair`, prompt: r`Soit $u_n=(-1)^n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_3$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$-3$`, r`$-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Rang de départ`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\sqrt{n-2}$ pour $n\ge 2$. Le terme $u_0$ existe-t-il ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Suites définies par une relation`, prompt: r`On considère la suite $(u_n)$ définie par $u_0=2$ et $u_{n+1}=u_n+2n+1$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_1=3$`, r`$u_2=6$`, r`$u_3=11$`, r`$u_1=5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Polynôme en $n$`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=2n^2-n+1$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Fibonacci jusqu'à $u_5$`, prompt: r`On considère la suite de Fibonacci définie par $u_0=0$, $u_1=1$ et $u_{n+2}=u_{n+1}+u_n$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_2=1$`, r`$u_3=2$`, r`$u_4=3$`, r`$u_5=3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Récurrence avec division`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=\frac{u_n}{2}+1$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 1.75 }, difficulty: 5 },
    { title: r`Premiers termes d'une suite polynomiale`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=2n^2-1$ pour tout $n\in\mathbb{N}$. Quels sont les trois premiers termes $u_0$, $u_1$ et $u_2$ ?`, type: "qcm", options: [r`$(-1\,;\,1\,;\,7)$`, r`$(1\,;\,1\,;\,7)$`, r`$(-1\,;\,1\,;\,5)$`, r`$(0\,;\,1\,;\,7)$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Dénominateur nul`, prompt: r`La suite définie par $u_n=\frac{n+1}{n}$ pour $n\in\mathbb{N}$ est-elle définie pour tout $n\in\mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Récurrence affine`, prompt: r`On considère la suite définie par $u_0=5$ et $u_{n+1}=\frac{u_n+1}{2}$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "qcm", options: [r`$1{,}5$`, r`$2{,}5$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-suites-p1-s1": [
    { title: r`Formule explicite simple`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=2n+1$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Puissance de $-1$`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=(-1)^n$. Quelle est la valeur de $u_4$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$4$`, r`$-4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Deux premiers termes par récurrence`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=2u_n+3$. Vérifie-t-on $u_1=5$ et $u_2=13$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Récurrence affine`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=3u_n-4$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Premier terme d'une suite harmonique`, prompt: r`On considère la suite définie par $u_n=\frac{1}{n}$ pour $n\ge 1$. Quel est son premier terme ?`, type: "qcm", options: [r`$u_0=1$`, r`$u_1=1$`, r`$u_1=0$`, r`$u_2=\frac12$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Suite polynôme`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=n^2-3n+5$. Quelle est la valeur de $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Mode de génération`, prompt: r`La suite définie par $u_0=2$ et $u_{n+1}=u_n+5$ est définie par :`, type: "qcm", options: [r`une formule explicite uniquement`, r`une relation de récurrence`, r`une fonction continue`, r`une équation du second degré`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Unicité d'une suite`, prompt: r`La donnée de $u_0=2$ et de la relation $u_{n+1}=2u_n+1$ détermine-t-elle une unique suite ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Premiers termes d'une suite affine`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=2n-3$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_0=-3$`, r`$u_1=-1$`, r`$u_2=1$`, r`$u_3=4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Récurrence avec un carré`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=u_n^2-1$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Suite de l'exemple du cours`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=2u_n+3$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 29 }, difficulty: 3 },
    { title: r`Fibonacci et terme $u_5$`, prompt: r`On considère la suite définie par $u_0=0$, $u_1=1$ et $u_{n+2}=u_{n+1}+u_n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_5$ ?`, type: "qcm", options: [r`$3$`, r`$8$`, r`$13$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Terme initial différent`, prompt: r`Deux suites peuvent-elles vérifier la même relation $u_{n+1}=2u_n$ avec des termes initiaux différents ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Suite alternée`, prompt: r`On considère la suite $u_n=(-1)^n$ pour $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_0=1$`, r`$u_1=-1$`, r`$u_2=1$`, r`$u_3=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Suite quotient`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=\frac{n+1}{n+2}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Trois termes d'une récurrence`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=2u_n+3$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_1=5$`, r`$u_2=13$`, r`$u_3=29$`, r`$u_1=6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Récurrence dépendant de $n$`, prompt: r`On considère la suite définie par $u_0=3$ et $u_{n+1}=2u_n-n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 5 },
    { title: r`Récurrence quadratique`, prompt: r`On considère la suite définie par $u_0=2$ et $u_{n+1}=u_n^2+1$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "qcm", options: [r`$10$`, r`$17$`, r`$26$`, r`$27$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Vérification d'un terme`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=3n-1$ pour tout $n\in\mathbb{N}$. Le terme $u_4$ vaut-il $11$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Nature du mode de génération`, prompt: r`La suite définie par $u_0=5$ et $u_{n+1}=2u_n-3$ est :`, type: "qcm", options: [r`constante`, r`arithmétique de raison $2$`, r`définie par une relation de récurrence`, r`définie par la formule explicite $u_n=5n$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-suites-p1-s2": [
    { title: r`Lire une ordonnée`, prompt: r`Dans un repère, le point $M_3$ représentant le terme $u_3$ d'une suite a pour coordonnées $(3\,;\,7)$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Point représentant un terme`, prompt: r`Dans un repère, comment représente-t-on le terme $u_n$ d'une suite $(u_n)$ ?`, type: "qcm", options: [r`par le point de coordonnées $(u_n\,;\,n)$`, r`par le point de coordonnées $(n\,;\,u_n)$`, r`par la droite d'équation $y=n$`, r`par l'origine du repère`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Abscisses entières`, prompt: r`Dans le nuage de points représentant une suite, les abscisses des points $M_n$ sont-elles des entiers ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Ordonnée d'un point`, prompt: r`On considère la suite $u_n=2n+1$ et ses points $M_n(n\,;\,u_n)$. Quelle est l'ordonnée du point $M_2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Nature du nuage de points`, prompt: r`La représentation graphique d'une suite par un nuage de points est constituée de :`, type: "qcm", options: [r`une courbe continue`, r`points isolés $M_n(n\,;\,u_n)$`, r`une droite passant par l'origine`, r`segments horizontaux`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Point d'une suite carré`, prompt: r`On considère la suite $u_n=n^2-1$. Quelle est l'ordonnée du point $M_3(3\,;\,u_3)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Outils de la toile d'araignée`, prompt: r`Pour une suite définie par $u_{n+1}=f(u_n)$, le diagramme en toile d'araignée utilise :`, type: "qcm", options: [r`la courbe de $f$ et la droite $y=x$`, r`la courbe de $f$ et l'axe des ordonnées seulement`, r`la droite $y=-x$ et l'axe des abscisses`, r`un histogramme`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Deux abscisses distinctes`, prompt: r`Deux points $M_n$ et $M_p$ d'une suite peuvent-ils avoir la même abscisse pour $n\ne p$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Coordonnées des points`, prompt: r`On considère la suite $u_n=3n-2$ et ses points $M_n(n\,;\,u_n)$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$M_0$ a pour coordonnées $(0\,;\,-2)$`, r`$M_1$ a pour coordonnées $(1\,;\,1)$`, r`$M_2$ a pour coordonnées $(2\,;\,4)$`, r`$M_3$ a pour coordonnées $(3\,;\,6)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Suite harmonique et point`, prompt: r`On considère la suite $u_n=\frac{1}{n+1}$ pour $n\ge 0$. Quelle est l'ordonnée du point $M_1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Première projection sur la droite`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=f(u_n)$ avec $f(x)=x^2+1$. Dans le diagramme en toile d'araignée, on part de $u_0=1$ sur l'axe des abscisses, on rejoint la courbe de $f$, puis on projette sur la droite $y=x$. Quelle valeur lit-on sur l'axe des abscisses ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Première étape de la toile`, prompt: r`Pour construire le diagramme en toile d'araignée de $u_{n+1}=f(u_n)$ à partir de $u_0$, quelle est la première étape ?`, type: "qcm", options: [r`partir de $u_0$ sur l'axe des abscisses et rejoindre la courbe de $f$`, r`partir de $u_0$ sur l'axe des ordonnées et rejoindre la droite $y=x$`, r`tracer la droite $y=-x$`, r`relier directement $(0\,;\,u_0)$ à $(1\,;\,u_1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Rôle de la droite $y=x$`, prompt: r`Dans un diagramme en toile d'araignée, la droite d'équation $y=x$ sert-elle à reporter une ordonnée sur l'axe des abscisses ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Une suite constante après $u_0$`, prompt: r`On considère $u_0=2$ et $u_{n+1}=u_n^2-2$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies concernant les points $M_n(n\,;\,u_n)$.`, type: "multi", options: [r`$M_0$ a pour coordonnées $(0\,;\,2)$`, r`$M_1$ a pour coordonnées $(1\,;\,2)$`, r`$M_2$ a pour coordonnées $(2\,;\,2)$`, r`$M_1$ a pour coordonnées $(1\,;\,4)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Ordonnée d'un terme alterné`, prompt: r`Soit $u_n=(-1)^n$ pour tout $n\in\mathbb{N}$. Quelle est l'ordonnée du point $M_5$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Points alignés`, prompt: r`Dans un repère, on représente les points $M_n(n\,;\,u_n)$ de la suite $u_n=2n+1$ pour $n=0,1,2,3$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`les abscisses sont $0$, $1$, $2$ et $3$`, r`les ordonnées correspondantes sont $1$, $3$, $5$ et $7$`, r`les points sont alignés`, r`les points forment une courbe continue`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Projection après la courbe`, prompt: r`On considère la suite définie par $u_0=2$ et $u_{n+1}=f(u_n)$ avec $f(x)=x^2$. Dans le diagramme en toile d'araignée, on part de $u_0=2$ sur l'axe des abscisses, on rejoint la courbe de $f$, puis on projette sur la droite $y=x$. Quelle valeur obtient-on sur l'axe des abscisses ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Lecture verticale sur la courbe`, prompt: r`On a tracé la courbe d'une fonction $f$ et la droite $y=x$. Partant de $u_0$ sur l'axe des abscisses, on monte verticalement jusqu'à la courbe de $f$. Quelle ordonnée lit-on ?`, type: "qcm", options: [r`$u_0$`, r`$u_2$`, r`$u_1$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Courbe continue et suite`, prompt: r`Une suite numérique peut-elle être représentée par une courbe continue passant par tous les points $M_n$ sans changer sa nature discrète ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Coordonnées d'un point`, prompt: r`On considère la suite $u_n=n^2$ pour $n\in\mathbb{N}$. Quelles sont les coordonnées du point $M_3$ ?`, type: "qcm", options: [r`$(3\,;\,6)$`, r`$(3\,;\,12)$`, r`$(9\,;\,3)$`, r`$(3\,;\,9)$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-suites-p1-s3": [
    { title: r`Suite des carrés`, prompt: r`On considère la suite définie par $u_n=n^2$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Reconnaître une suite constante`, prompt: r`Parmi les suites suivantes, laquelle est constante ?`, type: "qcm", options: [r`$u_n=3$`, r`$u_n=n$`, r`$u_n=n^2$`, r`$u_n=(-1)^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Suite constante`, prompt: r`La suite définie par $u_n=5$ pour tout $n\in\mathbb{N}$ est-elle constante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Suite harmonique`, prompt: r`On considère la suite définie par $u_n=\frac{1}{n}$ pour $n\ge 1$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Suite des carrés`, prompt: r`Quelle formule définit la suite des carrés ?`, type: "qcm", options: [r`$u_n=n$`, r`$u_n=n^2$`, r`$u_n=2n$`, r`$u_n=2^n$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Suite alternée en un rang impair`, prompt: r`On considère la suite définie par $u_n=(-1)^n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_7$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Reconnaître une suite géométrique`, prompt: r`La suite définie par $u_n=2^n$ pour tout $n\in\mathbb{N}$ est :`, type: "qcm", options: [r`constante`, r`arithmétique`, r`géométrique de raison $2$`, r`alternée`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Premier rang de la suite harmonique`, prompt: r`La suite définie par $u_n=\frac{1}{n}$ pour $n\ge 1$ est-elle définie en $n=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Premiers carrés`, prompt: r`On considère la suite $u_n=n^2$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_0=0$`, r`$u_1=1$`, r`$u_2=4$`, r`$u_3=6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Puissance de $3$`, prompt: r`On considère la suite définie par $u_n=3^n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 3 },
    { title: r`Suite géométrique de raison $\frac12$`, prompt: r`On considère la suite définie par $u_n=\left(\frac12\right)^n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Reconnaître une suite alternée`, prompt: r`Parmi les suites suivantes, laquelle est alternée ?`, type: "qcm", options: [r`$u_n=n$`, r`$u_n=n^2$`, r`$u_n=(-1)^n$`, r`$u_n=\frac{1}{n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Suite géométrique de raison $4$`, prompt: r`La suite définie par $u_n=4^n$ pour tout $n\in\mathbb{N}$ est-elle une suite géométrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Alternance des signes`, prompt: r`On considère la suite $u_n=(-1)^n$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_0=1$`, r`$u_1=-1$`, r`$u_2=1$`, r`la suite est croissante`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme de deux termes harmoniques`, prompt: r`On considère la suite $u_n=\frac{1}{n}$ pour $n\ge 1$. Quelle est la valeur de $u_2+u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Reconnaître des suites géométriques`, prompt: r`Parmi les suites définies ci-dessous, cocher celles qui sont géométriques.`, type: "multi", options: [r`$u_n=3^n$`, r`$v_n=(-2)^n$`, r`$w_n=\left(\frac12\right)^n$`, r`$t_n=n^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Différence de puissances de $2$`, prompt: r`On considère la suite définie par $u_n=2^n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_5-u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 5 },
    { title: r`Croissante et non arithmétique`, prompt: r`Parmi les suites suivantes, laquelle est croissante sans être arithmétique ?`, type: "qcm", options: [r`$u_n=3$`, r`$u_n=-n$`, r`$u_n=(-1)^n$`, r`$u_n=n^2$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Suite alternée et croissance`, prompt: r`La suite définie par $u_n=(-1)^n$ pour tout $n\in\mathbb{N}$ est-elle croissante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Troisième terme d'une suite géométrique`, prompt: r`On considère la suite définie par $u_n=\left(\frac12\right)^n$ pour tout $n\in\mathbb{N}$. Que vaut $u_3$ ?`, type: "qcm", options: [r`$3$`, r`$\frac18$`, r`$\frac16$`, r`$-\frac18$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "1re-suites-p2-s0": [
    { title: r`Définition d'une suite croissante`, prompt: r`Soit $(u_n)$ une suite définie pour tout $n \in \mathbb{N}$. Quelle condition caractérise une suite croissante ?`, type: "qcm", options: [r`$u_{n+1} \ge u_n$ pour tout $n \in \mathbb{N}$`, r`$u_{n+1} \le u_n$ pour tout $n \in \mathbb{N}$`, r`$u_{n+1} > u_n$ pour tout $n \in \mathbb{N}$`, r`$u_{n+1} = u_n$ pour tout $n \in \mathbb{N}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Définition d'une suite strictement décroissante`, prompt: r`Quelle condition caractérise une suite $(u_n)$ strictement décroissante ?`, type: "qcm", options: [r`$u_{n+1} \ge u_n$ pour tout $n$`, r`$u_{n+1} \le u_n$ pour tout $n$`, r`$u_{n+1} < u_n$ pour tout $n$`, r`$u_{n+1} = u_n$ pour tout $n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Différence des deux premiers termes`, prompt: r`On considère la suite définie par $u_n = 3n - 2$ pour tout $n \in \mathbb{N}$. Combien vaut $u_1 - u_0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Suite constante et monotonie`, prompt: r`Vrai ou faux : une suite constante, c'est-à-dire telle que $u_{n+1} = u_n$ pour tout $n$, est monotone. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Nature d'une suite constante`, prompt: r`La suite définie par $u_n = 5$ pour tout $n \in \mathbb{N}$ est :`, type: "qcm", options: [r`strictement croissante`, r`strictement décroissante`, r`constante`, r`non monotone`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Sens de variation de $u_n = 4 - 3n$`, prompt: r`Quel est le sens de variation de la suite définie par $u_n = 4 - 3n$ pour tout $n \in \mathbb{N}$ ?`, type: "qcm", options: [r`strictement croissante`, r`strictement décroissante`, r`constante`, r`ni croissante ni décroissante`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Différence pour $u_n = -2n + 5$`, prompt: r`On considère la suite définie par $u_n = -2n + 5$ pour tout $n \in \mathbb{N}$. Combien vaut $u_2 - u_1$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Suite non monotone à partir de trois termes`, prompt: r`Vrai ou faux : si $u_1 < u_2$ et $u_3 < u_2$, alors la suite $(u_n)$ n'est pas monotone. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Reconnaître une suite strictement croissante`, prompt: r`Parmi les suites suivantes, laquelle est strictement croissante sur $\mathbb{N}$ ?`, type: "qcm", options: [r`$u_n = -2n + 1$`, r`$u_n = 3^n$`, r`$u_n = (-1)^n$`, r`$u_n = 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Différence pour $u_n = 7 - 5n$`, prompt: r`On considère la suite définie par $u_n = 7 - 5n$ pour tout $n \in \mathbb{N}$. Combien vaut $u_1 - u_0$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Nature de la suite $(-1)^n$`, prompt: r`Que peut-on dire de la suite définie par $u_n = (-1)^n$ pour tout $n \in \mathbb{N}$ ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Premier rang où la différence est positive`, prompt: r`On considère la suite définie par $u_n = n^2 - 4n$ pour tout $n \in \mathbb{N}$. Pour quel plus petit entier $n$ a-t-on $u_{n+1} - u_n \ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Monotonie de $u_n = n^2 - 4n$`, prompt: r`Vrai ou faux : la suite définie par $u_n = n^2 - 4n$ pour tout $n \in \mathbb{N}$ est monotone. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Suite strictement décroissante`, prompt: r`Parmi les suites suivantes, laquelle est strictement décroissante sur son ensemble de définition ?`, type: "qcm", options: [r`$u_n = n^2$ pour $n \in \mathbb{N}$`, r`$u_n = \frac{1}{n}$ pour $n \ge 1$`, r`$u_n = 3n$ pour $n \in \mathbb{N}$`, r`$u_n = n + 1$ pour $n \in \mathbb{N}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Calcul d'un terme par récurrence`, prompt: r`Une suite est définie par $u_0 = 5$ et $u_{n+1} = u_n - 4$ pour tout $n \in \mathbb{N}$. Combien vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 4 },
    { title: r`Nier la croissance d'une suite`, prompt: r`Que signifie précisément l'affirmation « la suite $(u_n)$ n'est pas croissante » ?`, type: "qcm", options: [r`$u_{n+1} < u_n$ pour tout $n \in \mathbb{N}$`, r`il existe au moins un $n \in \mathbb{N}$ tel que $u_{n+1} < u_n$`, r`$u_{n+1} \le u_n$ pour tout $n \in \mathbb{N}$`, r`$u_{n+1} = u_n$ pour tout $n \in \mathbb{N}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Propriétés générales de monotonie`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Une suite strictement croissante est croissante, donc monotone.`, r`Une suite constante est à la fois croissante et décroissante au sens large.`, r`Une suite peut n'être ni croissante ni décroissante.`, r`Si $u_{n+1} > u_n$ pour tout $n$, alors la suite est strictement décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Étude de $u_n = n^2 - 4n$`, prompt: r`On considère la suite définie par $u_n = n^2 - 4n$ pour tout $n \in \mathbb{N}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$u_1 - u_0 = -3$`, r`$u_3 - u_2 = 1$`, r`la suite $(u_n)$ n'est pas monotone`, r`la suite $(u_n)$ est strictement croissante sur $\mathbb{N}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Suites monotones`, prompt: r`Parmi les suites suivantes, lesquelles sont monotones ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$u_n = 3n - 5$ pour $n \in \mathbb{N}$`, r`$u_n = -2n + 7$ pour $n \in \mathbb{N}$`, r`$u_n = (-1)^n$ pour $n \in \mathbb{N}$`, r`$u_n = 5$ pour $n \in \mathbb{N}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Premier rang de croissance pour $n^2 - 6n$`, prompt: r`On considère la suite définie par $u_n = n^2 - 6n$ pour tout $n \in \mathbb{N}$. Pour quel plus petit entier $n$ a-t-on $u_{n+1} \ge u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-suites-p2-s1": [
    { title: r`Caractérisation d'une suite croissante`, prompt: r`Soit $(u_n)$ une suite définie pour tout $n \in \mathbb{N}$. À quelle condition sur la différence est-elle croissante ?`, type: "qcm", options: [r`$u_{n+1} - u_n \ge 0$ pour tout $n \in \mathbb{N}$`, r`$u_{n+1} - u_n \le 0$ pour tout $n \in \mathbb{N}$`, r`$u_{n+1} - u_n > 0$ pour tout $n \in \mathbb{N}$`, r`$u_{n+1} - u_n = 0$ pour tout $n \in \mathbb{N}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Caractérisation d'une suite strictement décroissante`, prompt: r`Une suite $(u_n)$ est strictement décroissante si et seulement si :`, type: "qcm", options: [r`$u_{n+1} - u_n \ge 0$ pour tout $n$`, r`$u_{n+1} - u_n \le 0$ pour tout $n$`, r`$u_{n+1} - u_n < 0$ pour tout $n$`, r`$u_{n+1} - u_n = 0$ pour tout $n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Différence de $u_n = 5n - 1$`, prompt: r`On considère la suite définie par $u_n = 5n - 1$ pour tout $n \in \mathbb{N}$. Combien vaut $u_{n+1} - u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Différence nulle`, prompt: r`Vrai ou faux : si $u_{n+1} - u_n = 0$ pour tout $n \in \mathbb{N}$, alors la suite $(u_n)$ est constante. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Signe constant de la différence`, prompt: r`Une suite $(u_n)$ vérifie $u_{n+1} - u_n = -4$ pour tout $n \in \mathbb{N}$. Que peut-on dire de cette suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nature de $u_n = n^2 + n$`, prompt: r`On considère la suite définie par $u_n = n^2 + n$ pour tout $n \in \mathbb{N}$. Que peut-on dire de son sens de variation ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calcul de $u_1 - u_0$`, prompt: r`On considère la suite définie par $u_n = n^2 + 3n$ pour tout $n \in \mathbb{N}$. Combien vaut $u_1 - u_0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Différence positive et stricte croissance`, prompt: r`Vrai ou faux : si $u_{n+1} - u_n \ge 0$ pour tout $n \in \mathbb{N}$, alors la suite $(u_n)$ est strictement croissante. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Différence négative ou nulle`, prompt: r`Pour une suite $(u_n)$, l'affirmation « $u_{n+1} - u_n \le 0$ pour tout $n \in \mathbb{N}$ » équivaut à :`, type: "qcm", options: [r`$(u_n)$ est strictement croissante`, r`$(u_n)$ est croissante`, r`$(u_n)$ est décroissante`, r`$(u_n)$ est constante`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Différence de $u_n = 3 - 2n$`, prompt: r`On considère la suite définie par $u_n = 3 - 2n$ pour tout $n \in \mathbb{N}$. Combien vaut $u_{n+1} - u_n$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Signe variable de la différence`, prompt: r`Une suite $(u_n)$ vérifie $u_{n+1} - u_n = 2n - 5$ pour tout $n \in \mathbb{N}$. Que peut-on dire de cette suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calcul de $u_2 - u_1$`, prompt: r`On considère la suite définie par $u_n = n^2 - 6n + 1$ pour tout $n \in \mathbb{N}$. Combien vaut $u_2 - u_1$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Signe de $2n + 1$`, prompt: r`Vrai ou faux : si $u_{n+1} - u_n = 2n + 1$ pour tout $n \in \mathbb{N}$, alors la suite $(u_n)$ est strictement croissante. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Différence $3 - n$`, prompt: r`Une suite $(u_n)$ vérifie $u_{n+1} - u_n = 3 - n$ pour tout $n \in \mathbb{N}$. Que peut-on dire de cette suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Différence de $u_n = \frac{n+1}{2}$`, prompt: r`On considère la suite définie par $u_n = \frac{n+1}{2}$ pour tout $n \in \mathbb{N}$. Combien vaut $u_{n+1} - u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Nier la croissance avec la différence`, prompt: r`La suite $(u_n)$ n'est pas croissante. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$u_{n+1} - u_n < 0$ pour tout $n \in \mathbb{N}$`, r`il existe au moins un $n \in \mathbb{N}$ tel que $u_{n+1} - u_n < 0$`, r`$u_{n+1} - u_n \le 0$ pour tout $n \in \mathbb{N}$`, r`$u_{n+1} - u_n = 0$ pour tout $n \in \mathbb{N}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Propriétés de la différence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $u_{n+1} - u_n = 4$ pour tout $n$, alors $(u_n)$ est strictement croissante.`, r`Si $u_{n+1} - u_n = 0$ pour tout $n$, alors $(u_n)$ est constante.`, r`Si $u_{n+1} - u_n \ge 0$ pour tout $n$, alors $(u_n)$ est croissante.`, r`Si $u_{n+1} - u_n < 0$ pour tout $n$, alors $(u_n)$ est strictement croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Étude de $u_n = n^2 - 6n + 2$`, prompt: r`On considère la suite définie par $u_n = n^2 - 6n + 2$ pour tout $n \in \mathbb{N}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$u_{n+1} - u_n = 2n - 5$ pour tout $n \in \mathbb{N}$`, r`$u_1 - u_0 = -5$`, r`$u_4 - u_3 = 1$`, r`la suite $(u_n)$ est monotone`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Équivalences du théorème pratique`, prompt: r`Parmi les affirmations suivantes sur une suite $(u_n)$, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$u_{n+1} - u_n \ge 0$ pour tout $n$ équivaut à « $(u_n)$ est croissante ».`, r`$u_{n+1} - u_n \le 0$ pour tout $n$ équivaut à « $(u_n)$ est décroissante ».`, r`$u_{n+1} - u_n > 0$ pour tout $n$ équivaut à « $(u_n)$ est strictement croissante ».`, r`Si $u_5 - u_4 < 0$, alors la suite est strictement décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Premier rang de stricte croissance`, prompt: r`On considère la suite définie par $u_n = n^2 - 6n + 1$ pour tout $n \in \mathbb{N}$. Pour quel plus petit entier $n$ a-t-on $u_{n+1} - u_n > 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-suites-p2-s2": [
    { title: r`Principe de la méthode 1`, prompt: r`Pour déterminer le sens de variation d'une suite $(u_n)$, quelle est la démarche de la méthode 1 ?`, type: "qcm", options: [r`calculer $u_{n+1} - u_n$, l'exprimer en fonction de $n$, puis étudier son signe pour tout $n \in \mathbb{N}$`, r`calculer $u_n$ seulement et regarder son chiffre des unités`, r`calculer $u_{n+1} + u_n$ et étudier son signe`, r`calculer $u_0$ et conclure immédiatement`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nature de $u_n = \frac{1}{2^n}$`, prompt: r`On considère la suite définie par $u_n = \frac{1}{2^n}$ pour tout $n \in \mathbb{N}$. Quel est son sens de variation ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul de $u_1 - u_0$ pour $u_n = \frac{1}{2^n}$`, prompt: r`On considère la suite définie par $u_n = \frac{1}{2^n}$ pour tout $n \in \mathbb{N}$. Combien vaut $u_1 - u_0$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Signe de $-\frac{1}{2^{n+1}}$`, prompt: r`Vrai ou faux : si $u_{n+1} - u_n = -\frac{1}{2^{n+1}}$ pour tout $n \in \mathbb{N}$, alors la suite $(u_n)$ est strictement décroissante. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Signe de la différence pour $u_n = n^2$`, prompt: r`On considère la suite définie par $u_n = n^2$ pour tout $n \in \mathbb{N}$. Quel est le signe de $u_{n+1} - u_n$ pour tout $n \in \mathbb{N}$ ?`, type: "qcm", options: [r`il est strictement positif`, r`il est strictement négatif`, r`il est nul`, r`il change de signe selon $n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nature de $u_n = n^2 + 2n$`, prompt: r`On considère la suite définie par $u_n = n^2 + 2n$ pour tout $n \in \mathbb{N}$. Quel est son sens de variation ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calcul de $u_1 - u_0$ pour $u_n = n^2 + 2n$`, prompt: r`On considère la suite définie par $u_n = n^2 + 2n$ pour tout $n \in \mathbb{N}$. Combien vaut $u_1 - u_0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Décroissance de $u_n = n^2 - 4n$`, prompt: r`Vrai ou faux : la suite définie par $u_n = n^2 - 4n$ pour tout $n \in \mathbb{N}$ est strictement décroissante. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Différence de $u_n = n^2 - 4n$`, prompt: r`On considère la suite définie par $u_n = n^2 - 4n$ pour tout $n \in \mathbb{N}$. Que vaut $u_{n+1} - u_n$ ?`, type: "qcm", options: [r`$2n - 3$`, r`$2n + 3$`, r`$2n - 4$`, r`$2n + 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calcul de $u_2 - u_1$ pour $u_n = \frac{3}{n}$`, prompt: r`On considère la suite définie par $u_n = \frac{3}{n}$ pour tout $n \ge 1$. Combien vaut $u_2 - u_1$ ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 3 },
    { title: r`Nature de $u_n = \frac{2n+1}{n+1}$`, prompt: r`On considère la suite définie par $u_n = \frac{2n+1}{n+1}$ pour tout $n \in \mathbb{N}$. Quel est son sens de variation ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calcul de $u_2 - u_1$ pour $u_n = n^2 - 5n$`, prompt: r`On considère la suite définie par $u_n = n^2 - 5n$ pour tout $n \in \mathbb{N}$. Combien vaut $u_2 - u_1$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Monotonie de $u_n = n^2 - 5n$`, prompt: r`Vrai ou faux : la suite définie par $u_n = n^2 - 5n$ pour tout $n \in \mathbb{N}$ est monotone. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Différence de $u_n = \frac{1}{2^n}$`, prompt: r`On considère la suite définie par $u_n = \frac{1}{2^n}$ pour tout $n \in \mathbb{N}$. Que vaut $u_{n+1} - u_n$ ?`, type: "qcm", options: [r`$-\frac{1}{2^{n+1}}$`, r`$\frac{1}{2^{n+1}}$`, r`$-\frac{1}{2^n}$`, r`$\frac{1}{2^n}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Premier rang de croissance pour $n^2 - 5n$`, prompt: r`On considère la suite définie par $u_n = n^2 - 5n$ pour tout $n \in \mathbb{N}$. Pour quel plus petit entier $n$ a-t-on $u_{n+1} - u_n \ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Signe de $\frac{n-2}{n+1}$`, prompt: r`Une suite $(u_n)$ vérifie $u_{n+1} - u_n = \frac{n-2}{n+1}$ pour tout $n \in \mathbb{N}$. Pour quel plus petit entier $n$ a-t-on $u_{n+1} - u_n \ge 0$ ?`, type: "qcm", options: [r`$n = 0$`, r`$n = 1$`, r`$n = 2$`, r`$n = 3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Interpréter le signe de la différence`, prompt: r`Parmi les affirmations suivantes sur le signe de la différence $u_{n+1} - u_n$, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $u_{n+1} - u_n = -\frac{1}{2^{n+1}}$ pour tout $n$, alors $(u_n)$ est strictement décroissante.`, r`Si $u_{n+1} - u_n < 0$ pour tout $n$, alors $(u_n)$ est strictement décroissante.`, r`Si la différence $u_{n+1} - u_n$ change de signe selon les valeurs de $n$, alors la suite n'est pas monotone.`, r`Si $u_{n+1} - u_n = 0$ pour un seul rang $n$, alors la suite est constante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Étude de $u_n = \frac{2n+1}{n+1}$`, prompt: r`On considère la suite définie par $u_n = \frac{2n+1}{n+1}$ pour tout $n \in \mathbb{N}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$u_{n+1} - u_n = \frac{1}{(n+1)(n+2)}$ pour tout $n \in \mathbb{N}$`, r`$u_{n+1} - u_n > 0$ pour tout $n \in \mathbb{N}$`, r`la suite $(u_n)$ est strictement croissante`, r`$u_0 = 2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Étude de $u_n = n^2 - 5n$`, prompt: r`On considère la suite définie par $u_n = n^2 - 5n$ pour tout $n \in \mathbb{N}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$u_{n+1} - u_n = 2n - 4$ pour tout $n \in \mathbb{N}$`, r`$u_2 - u_1 = -2$`, r`$u_3 - u_2 = 0$`, r`la suite $(u_n)$ est monotone`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Premier rang de stricte croissance pour $n^2 - 8n + 1$`, prompt: r`On considère la suite définie par $u_n = n^2 - 8n + 1$ pour tout $n \in \mathbb{N}$. Pour quel plus petit entier $n$ a-t-on $u_{n+1} - u_n > 0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "1re-suites-p2-s3": [
    { title: r`Principe de la méthode 2`, prompt: r`Lorsque tous les termes d'une suite $(u_n)$ sont strictement positifs, quelle est la démarche de la méthode 2 pour étudier son sens de variation ?`, type: "qcm", options: [r`vérifier que $u_n > 0$ pour tout $n$, puis comparer $\frac{u_{n+1}}{u_n}$ à $1$`, r`comparer $u_{n+1} + u_n$ à $0$`, r`calculer $u_{n+1} - u_n$ sans condition`, r`comparer $u_n$ à $0$ uniquement`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nature de $u_n = 2^n$`, prompt: r`On considère la suite définie par $u_n = 2^n$ pour tout $n \in \mathbb{N}$. Quel est son sens de variation ?`, type: "qcm", options: [r`elle est strictement décroissante`, r`elle est strictement croissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Quotient de deux termes de $u_n = 3^n$`, prompt: r`On considère la suite définie par $u_n = 3^n$ pour tout $n \in \mathbb{N}$. Combien vaut $\frac{u_1}{u_0}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Équivalence du quotient`, prompt: r`Vrai ou faux : pour une suite à termes strictement positifs, l'inégalité $\frac{u_{n+1}}{u_n} \ge 1$ équivaut à $u_{n+1} \ge u_n$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Nature de $u_n = \left(\frac{1}{3}\right)^n$`, prompt: r`On considère la suite définie par $u_n = \left(\frac{1}{3}\right)^n$ pour tout $n \in \mathbb{N}$. Quel est son sens de variation ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nature de $u_n = \left(\frac{3}{2}\right)^n$`, prompt: r`On considère la suite définie par $u_n = \left(\frac{3}{2}\right)^n$ pour tout $n \in \mathbb{N}$. Quel est son sens de variation ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Quotient de deux termes de $u_n = \left(\frac{1}{2}\right)^n$`, prompt: r`On considère la suite définie par $u_n = \left(\frac{1}{2}\right)^n$ pour tout $n \in \mathbb{N}$. Combien vaut $\frac{u_2}{u_1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Condition de positivité`, prompt: r`Vrai ou faux : on peut appliquer la méthode 2 à la suite définie par $u_n = (-2)^n$ pour tout $n \in \mathbb{N}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Nature de $u_n = \frac{n}{n+1}$`, prompt: r`On considère la suite définie par $u_n = \frac{n}{n+1}$ pour tout $n \ge 1$. Quel est son sens de variation ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Quotient pour $u_n = \frac{n}{n+1}$`, prompt: r`On considère la suite définie par $u_n = \frac{n}{n+1}$ pour tout $n \ge 1$. Combien vaut $\frac{u_2}{u_1}$, arrondi au millième ?`, type: "numeric", answer: { type: "numeric", value: 1.333, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Nature de $u_n = \frac{n+1}{n}$`, prompt: r`On considère la suite définie par $u_n = \frac{n+1}{n}$ pour tout $n \ge 1$. Quel est son sens de variation ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Quotient pour $u_n = \frac{n+1}{n}$`, prompt: r`On considère la suite définie par $u_n = \frac{n+1}{n}$ pour tout $n \ge 1$. Combien vaut $\frac{u_2}{u_1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Quotient strictement inférieur à $1$`, prompt: r`Vrai ou faux : si $u_n > 0$ pour tout $n$ et si $\frac{u_{n+1}}{u_n} < 1$ pour tout $n$, alors la suite $(u_n)$ est strictement décroissante. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Quotient constamment égal à $1$`, prompt: r`Une suite $(u_n)$ est à termes strictement positifs et vérifie $\frac{u_{n+1}}{u_n} = 1$ pour tout $n \in \mathbb{N}$. Que peut-on dire de cette suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Premier rang où le quotient est inférieur à $1$`, prompt: r`On considère la suite définie par $u_n = \frac{n}{2^n}$ pour tout $n \ge 1$. Pour quel plus petit entier $n \ge 1$ a-t-on $\frac{u_{n+1}}{u_n} < 1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Pourquoi exiger des termes strictement positifs`, prompt: r`Pourquoi la méthode 2 exige-t-elle que les termes $u_n$ soient strictement positifs pour comparer $\frac{u_{n+1}}{u_n}$ à $1$ ?`, type: "qcm", options: [r`parce que la division par un nombre strictement positif conserve le sens des inégalités, ce qui permet d'écrire $u_{n+1} \ge u_n \iff \frac{u_{n+1}}{u_n} \ge 1$`, r`parce que le quotient est alors toujours nul`, r`parce que la différence $u_{n+1} - u_n$ n'existe pas`, r`parce que cela évite de calculer les termes de la suite`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Étude de $u_n = \frac{3^n}{n}$`, prompt: r`On considère la suite définie par $u_n = \frac{3^n}{n}$ pour tout $n \ge 1$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\frac{u_{n+1}}{u_n} = \frac{3n}{n+1}$ pour tout $n \ge 1$`, r`$\frac{u_{n+1}}{u_n} > 1$ pour tout $n \ge 1$`, r`la suite $(u_n)$ est strictement croissante`, r`$\frac{u_{n+1}}{u_n} = \frac{3}{n+1}$ pour tout $n \ge 1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Étude de $u_n = \frac{n+1}{n}$`, prompt: r`On considère la suite définie par $u_n = \frac{n+1}{n}$ pour tout $n \ge 1$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\frac{u_{n+1}}{u_n} = \frac{n(n+2)}{(n+1)^2}$ pour tout $n \ge 1$`, r`$\frac{u_{n+1}}{u_n} < 1$ pour tout $n \ge 1$`, r`la suite $(u_n)$ est strictement décroissante`, r`les termes de la suite ne sont pas tous strictement positifs`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Propriétés de la méthode 2`, prompt: r`Parmi les affirmations suivantes sur la méthode 2 appliquée à une suite $(u_n)$ à termes strictement positifs, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`si $\frac{u_{n+1}}{u_n} > 1$ pour tout $n$, alors $(u_n)$ est strictement croissante`, r`si $\frac{u_{n+1}}{u_n} = 1$ pour tout $n$, alors $(u_n)$ est constante`, r`on peut appliquer la méthode même si certains termes $u_n$ sont nuls`, r`si $\frac{u_{n+1}}{u_n} \le 1$ pour tout $n$, alors $(u_n)$ est décroissante`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Premier rang de décroissance pour $u_n = \frac{n^2}{2^n}$`, prompt: r`On considère la suite définie par $u_n = \frac{n^2}{2^n}$ pour tout $n \ge 1$. Pour quel plus petit entier $n \ge 1$ a-t-on $\frac{u_{n+1}}{u_n} \le 1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-suites-p2-s4": [
    { title: r`Principe de la méthode 3`, prompt: r`Si une suite s'écrit $u_n = f(n)$ pour tout $n \in \mathbb{N}$, quelle condition sur la fonction $f$ permet de conclure que $(u_n)$ est croissante ?`, type: "qcm", options: [r`si $u_n = f(n)$ et si $f$ est croissante sur $[0\,;\,+\infty[$, alors $(u_n)$ est croissante`, r`si $u_n = f(n)$ et si $f$ est croissante sur $[0\,;\,+\infty[$, alors $(u_n)$ est décroissante`, r`il suffit que $f$ soit définie en $0$`, r`il faut que $f$ soit négative sur $[0\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nature de $u_n = 3n + 2$`, prompt: r`On considère la suite définie par $u_n = 3n + 2$ pour tout $n \in \mathbb{N}$. En utilisant la fonction associée $f(x) = 3x + 2$, quel est le sens de variation de la suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de la fonction associée à $u_n = n^2$`, prompt: r`On considère la suite définie par $u_n = n^2$ et la fonction associée $f(x) = x^2$. Combien vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Fonction strictement croissante`, prompt: r`Vrai ou faux : si $u_n = f(n)$ et si $f$ est strictement croissante sur $[0\,;\,+\infty[$, alors la suite $(u_n)$ est strictement croissante. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Nature de $u_n = \frac{1}{n}$`, prompt: r`On considère la suite définie par $u_n = \frac{1}{n}$ pour tout $n \ge 1$ et la fonction $f(x) = \frac{1}{x}$ sur $]0\,;\,+\infty[$. Quel est le sens de variation de la suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nature de $u_n = 2n^2 + 1$`, prompt: r`On considère la suite définie par $u_n = 2n^2 + 1$ pour tout $n \in \mathbb{N}$ et la fonction associée $f(x) = 2x^2 + 1$. Quel est le sens de variation de la suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée de $f(x) = x^2 + 3x$`, prompt: r`On considère la fonction $f(x) = x^2 + 3x$ définie sur $[0\,;\,+\infty[$. Combien vaut $f'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Réciproque de la méthode 3`, prompt: r`Vrai ou faux : si $u_n = f(n)$ et si $f$ n'est pas monotone sur $[0\,;\,+\infty[$, alors la suite $(u_n)$ n'est pas monotone. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Nature de $u_n = 5 - 2n$`, prompt: r`On considère la suite définie par $u_n = 5 - 2n$ pour tout $n \in \mathbb{N}$ et la fonction associée $f(x) = 5 - 2x$. Quel est le sens de variation de la suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Différence de deux termes de $\sqrt{n}$`, prompt: r`On considère la suite définie par $u_n = \sqrt{n}$ pour tout $n \in \mathbb{N}$. Combien vaut $u_4 - u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Nature de $u_n = \frac{n+1}{n}$`, prompt: r`On considère la suite définie par $u_n = \frac{n+1}{n} = 1 + \frac{1}{n}$ pour tout $n \ge 1$. En utilisant la fonction associée $f(x) = 1 + \frac{1}{x}$ sur $]0\,;\,+\infty[$, quel est le sens de variation de la suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivée de $f(x) = x + \frac{1}{x}$`, prompt: r`On considère la fonction $f(x) = x + \frac{1}{x}$ définie sur $]0\,;\,+\infty[$. Combien vaut $f'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Monotonie de $u_n = n^2 - 4n$`, prompt: r`Vrai ou faux : la suite définie par $u_n = n^2 - 4n$ pour tout $n \in \mathbb{N}$ n'est pas monotone. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Nature de $u_n = \frac{1}{\sqrt{n}}$`, prompt: r`On considère la suite définie par $u_n = \frac{1}{\sqrt{n}}$ pour tout $n \ge 1$ et la fonction associée $f(x) = \frac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$. Quel est le sens de variation de la suite ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est constante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Minimum de $f(x) = x^2 - 4x$`, prompt: r`On considère la fonction $f(x) = x^2 - 4x$ définie sur $[0\,;\,+\infty[$. Pour quel entier $n$ la valeur $f(n)$ est-elle minimale ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Une fonction non monotone, une suite monotone`, prompt: r`La fonction $f(x) = \left(x - \frac{1}{2}\right)^2$ n'est pas monotone sur $[0\,;\,+\infty[$. Que peut-on dire de la suite définie par $u_n = f(n)$ pour tout $n \in \mathbb{N}$ ?`, type: "qcm", options: [r`elle est strictement croissante`, r`elle est strictement décroissante`, r`elle est croissante au sens large sans être strictement croissante`, r`elle n'est pas monotone`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Propriétés de la fonction associée`, prompt: r`Parmi les affirmations suivantes sur la fonction associée $f$ et la suite $u_n = f(n)$, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f$ est croissante sur $[0\,;\,+\infty[$, alors la suite $u_n = f(n)$ est croissante.`, r`Si $f$ est strictement décroissante sur $[0\,;\,+\infty[$, alors la suite $u_n = f(n)$ est strictement décroissante.`, r`Si $f$ n'est pas monotone sur $[0\,;\,+\infty[$, alors la suite $u_n = f(n)$ n'est jamais monotone.`, r`Si $f$ est constante sur $[0\,;\,+\infty[$, alors la suite $u_n = f(n)$ est constante.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Étude de $u_n = \frac{n+1}{n}$ par fonction associée`, prompt: r`On considère la suite définie par $u_n = \frac{n+1}{n} = 1 + \frac{1}{n}$ pour tout $n \ge 1$ et la fonction $f(x) = 1 + \frac{1}{x}$ sur $]0\,;\,+\infty[$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$f'(x) = -\frac{1}{x^2}$ pour tout $x > 0$`, r`$f$ est strictement décroissante sur $]0\,;\,+\infty[$`, r`la suite $(u_n)$ est strictement décroissante`, r`$f$ est strictement croissante sur $[0\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Étude de $u_n = n^2 - 4n$ par fonction associée`, prompt: r`On considère la suite définie par $u_n = n^2 - 4n$ pour tout $n \in \mathbb{N}$ et la fonction $f(x) = x^2 - 4x$ définie sur $[0\,;\,+\infty[$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$f'(x) = 2x - 4$ pour tout $x \ge 0$`, r`$f$ est décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$`, r`la suite $(u_n)$ n'est pas monotone`, r`$f$ est croissante sur $[0\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Premier rang de croissance pour $u_n = n^3 - 3n$`, prompt: r`On considère la suite définie par $u_n = n^3 - 3n$ pour tout $n \in \mathbb{N}$. Pour quel plus petit entier $n \in \mathbb{N}$ a-t-on $u_{n+1} \ge u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-suites-p3-s0": [
    { title: r`Raison d'une suite arithmétique`, prompt: r`Une suite $(u_n)$ est arithmétique de raison $r$ lorsque, pour tout $n\in\mathbb{N}$, la différence $u_{n+1}-u_n$ vaut :`, type: "qcm", options: [r`$u_n$`, r`$r$`, r`$q$`, r`$n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer le terme suivant`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=3$ et de raison $5$. Que vaut $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Suite déterminée par deux paramètres`, prompt: r`Vrai ou faux : la donnée du premier terme $u_0$ et de la raison $r$ détermine entièrement une suite arithmétique vérifiant $u_{n+1}=u_n+r$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calculer un terme par la raison`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=7$ et de raison $-2$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Écritures d'une relation arithmétique`, prompt: r`Parmi les relations suivantes, lesquelles traduisent le fait que $(u_n)$ est une suite arithmétique de raison $r$ ?`, type: "multi", options: [r`$u_{n+1}=u_n+r$`, r`$u_{n+1}-u_n=r$`, r`$u_{n+1}=r u_n$`, r`$u_n=u_{n-1}+r$ pour tout $n\ge1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Terme de rang 4`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=2$ et de raison $3$. Que vaut $u_4$ ?`, type: "qcm", options: [r`$9$`, r`$14$`, r`$12$`, r`$11$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Terme obtenu à partir d'un terme donné`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_2=9$ et de raison $4$. Que vaut $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 2 },
    { title: r`Suite arithmétique décroissante simple`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=5$ et de raison $-3$. Que vaut $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 2 },
    { title: r`Raison nulle et constance`, prompt: r`Vrai ou faux : si la raison d'une suite arithmétique vérifiant $u_{n+1}=u_n+r$ est nulle, alors la suite est constante. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Reconnaître des récurrences arithmétiques`, prompt: r`Parmi les relations suivantes, lesquelles définissent une suite arithmétique ?`, type: "multi", options: [r`$u_{n+1}=u_n+4$`, r`$v_{n+1}=2v_n$`, r`$w_{n+1}=w_n-3$`, r`$t_{n+1}=t_n^2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Raison lue sur deux termes consécutifs`, prompt: r`On considère une suite arithmétique $(u_n)$ telle que $u_2=5$ et $u_3=11$. Quelle est sa raison ?`, type: "qcm", options: [r`$6$`, r`$5$`, r`$16$`, r`$-6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Raison calculée sur un écart de rangs`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_1=4$ et $u_6=24$. Quelle est sa raison ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Terme de rang 10`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_0=-3$ et $u_5=17$. Que vaut $u_{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 4 },
    { title: r`Premier terme à retrouver`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_1=7$ et $u_4=19$. Que vaut $u_0$ ?`, type: "qcm", options: [r`$-5$`, r`$4$`, r`$3$`, r`$11$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Propriétés de termes avec raison négative`, prompt: r`Soit $(u_n)$ la suite arithmétique définie par $u_0=4$ et de raison $r=-3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_1=1$`, r`$u_2=-2$`, r`$u_3=-4$`, r`$u_4=-8$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Retrouver le premier terme avec deux rangs`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_3=10$ et $u_8=25$. Que vaut $u_0$ ?`, type: "qcm", options: [r`$-2$`, r`$4$`, r`$7$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Raison d'une suite transformée`, prompt: r`Soit $(u_n)$ une suite arithmétique de raison $5$ et $(v_n)$ la suite définie par $v_n=2u_n-1$. Quelle est la raison de la suite $(v_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Raison déduite de deux sommes de termes`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_2+u_5=21$ et $u_1+u_4=15$. Quelle est sa raison ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Condition de constance avec un paramètre`, prompt: r`Pour quelles valeurs de $m$ la suite définie par $u_{n+1}=u_n+m^2-4$ est-elle constante ?`, type: "multi", options: [r`$2$`, r`$-2$`, r`$4$`, r`$0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Déterminer un rang à partir d'un terme`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=-2$ et de raison $5$. Pour quel indice $n$ a-t-on $u_n=2023$ ?`, type: "numeric", answer: { type: "numeric", value: 405 }, difficulty: 6 },
  ],
  "1re-suites-p3-s1": [
    { title: r`Formule du terme général`, prompt: r`Pour une suite arithmétique de premier terme $u_0$ et de raison $r$, le terme général est :`, type: "qcm", options: [r`$u_n=u_0+n+r$`, r`$u_n=u_0+nr$`, r`$u_n=u_0+r^n$`, r`$u_n=u_0+(n-1)r$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer un terme de rang 7`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=2$ et de raison $5$. Que vaut $u_7$ ?`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 1 },
    { title: r`Formule entre deux indices quelconques`, prompt: r`Vrai ou faux : pour une suite arithmétique de raison $r$, on a $u_n=u_p+(n-p)r$ pour tous entiers $p\le n$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Terme de rang 6 avec raison négative`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=10$ et de raison $-3$. Que vaut $u_6$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 1 },
    { title: r`Expressions de termes généraux arithmétiques`, prompt: r`Parmi les expressions suivantes, lesquelles définissent une suite arithmétique pour tout $n\in\mathbb{N}$ ?`, type: "multi", options: [r`$u_n=3+2n$`, r`$v_n=5\times2^n$`, r`$w_n=-4+7n$`, r`$t_n=n^2+1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Terme de rang 5 calculé directement`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=-1$ et de raison $4$. Que vaut $u_5$ ?`, type: "qcm", options: [r`$15$`, r`$18$`, r`$19$`, r`$20$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Passage du rang 2 au rang 9`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_2=7$ et de raison $3$. Que vaut $u_9$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 2 },
    { title: r`Terme éloigné avec raison négative`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_1=12$ et de raison $-5$. Que vaut $u_8$ ?`, type: "numeric", answer: { type: "numeric", value: -23 }, difficulty: 2 },
    { title: r`Puissance dans une formule de terme général`, prompt: r`Vrai ou faux : le terme général d'une suite arithmétique de raison $r$ et de premier terme $u_0$ est $u_n=u_0+r^n$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Termes d'une suite définie par une formule affine`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=2n-5$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_0=-5$`, r`$u_3=1$`, r`$u_5=5$`, r`$u_{10}=20$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Lire la raison dans une formule`, prompt: r`La suite $(u_n)$ est définie pour tout $n\in\mathbb{N}$ par $u_n=3+4n$. Quelle est sa raison ?`, type: "qcm", options: [r`$-4$`, r`$3$`, r`$n$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Retrouver le premier terme`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_3=11$ et de raison $4$. Que vaut $u_0$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Raison d'une suite à partir de deux termes`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_0=5$ et $u_6=29$. Quelle est sa raison ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Premier terme avec une raison négative`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_4=22$ et de raison $-3$. Que vaut $u_0$ ?`, type: "qcm", options: [r`$34$`, r`$10$`, r`$25$`, r`$37$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Termes divers d'une suite arithmétique`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_2=5$ et $u_5=17$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$r=4$`, r`$u_0=-3$`, r`$u_7=25$`, r`$u_{10}=33$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Déterminer un rang par une équation`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=4$ et de raison $7$. Pour quel indice $n$ a-t-on $u_n=88$ ?`, type: "qcm", options: [r`$11$`, r`$12$`, r`$13$`, r`$84$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Plus petit rang dépassant un seuil`, prompt: r`Soit $(u_n)$ la suite arithmétique telle que $u_2=7$ et $u_5=22$. Quel est le plus petit entier $n$ tel que $u_n>100$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 5 },
    { title: r`Terme lointain calculé par formule`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_1=5$ et $u_4=20$. Que vaut $u_{10}$ ?`, type: "qcm", options: [r`$45$`, r`$48$`, r`$55$`, r`$50$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Synthèse sur les formules de terme général`, prompt: r`Soit $(u_n)$ une suite arithmétique de raison $r$ et de premier terme $u_0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_n=u_0+nr$ pour tout $n\in\mathbb{N}$`, r`$u_{n+1}=u_n+r$ pour tout $n\in\mathbb{N}$`, r`$u_{p+k}=u_p+kr$ pour tous $p\in\mathbb{N}$ et $k\ge0$`, r`$u_{2n}=2u_n$ pour tout $n\in\mathbb{N}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver le premier terme par deux sommes`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_4+u_7=48$ et $u_5+u_8=56$. Que vaut $u_0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-suites-p3-s2": [
    { title: r`Variation pour une raison positive`, prompt: r`Soit $(u_n)$ une suite arithmétique de raison $r>0$. Cette suite est :`, type: "qcm", options: [r`strictement croissante`, r`strictement décroissante`, r`constante`, r`ni croissante ni décroissante`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Différence de deux termes consécutifs`, prompt: r`Soit $(u_n)$ une suite arithmétique de raison $7$. Que vaut $u_{n+1}-u_n$ pour tout $n\in\mathbb{N}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Variation pour une raison négative`, prompt: r`Vrai ou faux : si la raison d'une suite arithmétique vérifiant $u_{n+1}=u_n+r$ est strictement négative, alors cette suite est strictement décroissante. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Différence avec une raison négative`, prompt: r`Soit $(u_n)$ une suite arithmétique de raison $-4$. Que vaut $u_{n+1}-u_n$ pour tout $n\in\mathbb{N}$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Repérer les suites arithmétiques décroissantes`, prompt: r`Parmi les suites arithmétiques suivantes, lesquelles sont strictement décroissantes ?`, type: "multi", options: [r`$u_n=3n+1$`, r`$v_n=-2n+5$`, r`$w_n=5$`, r`$t_n=4-7n$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Nature d'une suite de raison nulle`, prompt: r`Soit $(u_n)$ une suite arithmétique de raison $0$. Cette suite est :`, type: "qcm", options: [r`strictement croissante`, r`strictement décroissante`, r`constante`, r`alternée`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Différence pour une formule affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=5-2n$. Que vaut $u_{n+1}-u_n$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Terme suivant avec raison négative`, prompt: r`Soit $(u_n)$ une suite arithmétique de raison $-3$ telle que $u_4=11$. Que vaut $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Monotonie d'une suite de raison non nulle`, prompt: r`Vrai ou faux : une suite arithmétique de raison $r$ avec $r\ne0$, c'est-à-dire telle que $u_{n+1}-u_n=r$, est strictement monotone. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Comparer les premiers termes`, prompt: r`Soit $(u_n)$ la suite arithmétique définie par $u_0=2$ et de raison $-5$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_1<u_0$`, r`$u_2<u_1$`, r`$u_3>u_2$`, r`$u_4<u_3$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Condition de croissance avec un paramètre`, prompt: r`Soit $(u_n)$ la suite arithmétique définie par $u_{n+1}=u_n+(m-3)$. Pour quelle condition sur $m$ cette suite est-elle strictement croissante ?`, type: "qcm", options: [r`$m<3$`, r`$m=3$`, r`$m>3$`, r`$m\ge3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Premier terme négatif d'une suite`, prompt: r`Soit $(u_n)$ la suite arithmétique définie par $u_n=6-3n$. Quel est le plus petit entier $n$ tel que $u_n<0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Plus grand entier rendant une suite décroissante`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=(m-2)n+3$. Quel est le plus grand entier $m$ tel que cette suite soit strictement décroissante ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Variation déduite de deux termes`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_3=8$ et $u_7=-4$. Cette suite est :`, type: "qcm", options: [r`strictement croissante`, r`strictement décroissante`, r`constante`, r`ni croissante ni décroissante`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur les termes et la variation`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_2=7$ et $u_4=1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$r=-3$`, r`$u_0=13$`, r`la suite $(u_n)$ est strictement décroissante`, r`$u_5=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Raison nulle avec un paramètre`, prompt: r`La suite arithmétique $(u_n)$ a pour raison $m-3$. Pour quelle valeur de $m$ cette suite est-elle constante ?`, type: "qcm", options: [r`$m=9$`, r`$m=0$`, r`$m=6$`, r`$m=3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre de termes strictement positifs`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=20$ et de raison $-3$. Combien de termes de la suite sont strictement positifs ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Constance et carré parfait`, prompt: r`Soit $(u_n)$ la suite arithmétique de raison $m^2-2m+1$. Pour quelle valeur de $m$ cette suite est-elle constante ?`, type: "qcm", options: [r`$-1$`, r`$0$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Synthèse sur le sens de variation`, prompt: r`Soit $(u_n)$ une suite arithmétique de raison $r$ et de premier terme $u_0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $r>0$, la suite est strictement croissante.`, r`Si $r<0$, la suite est strictement décroissante.`, r`Si $r=0$, la suite est constante.`, r`Si $r<0$, alors $u_{n+1}>u_n$ pour tout $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Seuil dépassé par une suite croissante`, prompt: r`Soit $(u_n)$ une suite arithmétique strictement croissante telle que $u_0=-10$ et $u_5=5$. Quel est le plus petit entier $n$ tel que $u_n>100$ ?`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 6 },
  ],
  "1re-suites-p3-s3": [
    { title: r`Nombre de termes d'une somme`, prompt: r`Dans la somme $u_0+u_1+\cdots+u_{10}$, combien y a-t-il de termes ?`, type: "qcm", options: [r`$10$`, r`$11$`, r`$9$`, r`$12$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des cinq premiers termes`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=2$ et de raison $3$. Que vaut $u_0+u_1+u_2+u_3+u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 1 },
    { title: r`Formule de la somme par les extrêmes`, prompt: r`Vrai ou faux : pour une suite arithmétique, on a $S=(\text{nombre de termes})\times\dfrac{\text{premier terme}+\text{dernier terme}}{2}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Somme des dix premiers entiers`, prompt: r`Que vaut la somme $1+2+3+\cdots+10$ ?`, type: "numeric", answer: { type: "numeric", value: 55 }, difficulty: 1 },
    { title: r`Formules correctes pour une somme`, prompt: r`Soit $(u_n)$ une suite arithmétique. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\displaystyle\sum_{k=p}^{n}u_k=\frac{(n-p+1)(u_p+u_n)}{2}$`, r`$\displaystyle\sum_{k=p}^{n}u_k=\frac{(n-p)(u_p+u_n)}{2}$`, r`$u_0+\cdots+u_{10}$ comporte $11$ termes`, r`$u_p+\cdots+u_n$ comporte $n-p$ termes`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Somme de onze termes`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=1$ et de raison $2$. Que vaut $u_0+u_1+\cdots+u_{10}$ ?`, type: "qcm", options: [r`$121$`, r`$110$`, r`$120$`, r`$100$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme de termes encadrés par deux indices`, prompt: r`Soit $(u_n)$ la suite arithmétique définie par $u_n=3n+2$. Que vaut $u_2+u_3+\cdots+u_7$ ?`, type: "numeric", answer: { type: "numeric", value: 93 }, difficulty: 2 },
    { title: r`Somme des vingt premiers nombres impairs`, prompt: r`Que vaut la somme $1+3+5+\cdots+39$ des $20$ premiers nombres impairs ?`, type: "numeric", answer: { type: "numeric", value: 400 }, difficulty: 2 },
    { title: r`Compter les termes d'une somme`, prompt: r`Vrai ou faux : dans la somme $u_0+u_1+\cdots+u_{10}$, il y a $10$ termes. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Vérifier plusieurs sommes partielles`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=5$ et de raison $-2$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_0+u_1+u_2=9$`, r`$u_0+u_1+u_2+u_3+u_4=5$`, r`$u_1+u_2+u_3=3$`, r`$u_0+u_1+u_2+u_3=10$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme de six termes consécutifs`, prompt: r`Soit $(u_n)$ la suite arithmétique définie par $u_n=2n+1$. Que vaut $u_3+u_4+\cdots+u_8$ ?`, type: "qcm", options: [r`$66$`, r`$72$`, r`$84$`, r`$60$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme des entiers jusqu'à 80`, prompt: r`Que vaut la somme $1+2+3+\cdots+80$ ?`, type: "numeric", answer: { type: "numeric", value: 3240 }, difficulty: 3 },
    { title: r`Somme de dix termes à partir de $u_1$`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_1=4$ et de raison $5$. Que vaut $u_1+u_2+\cdots+u_{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 265 }, difficulty: 4 },
    { title: r`Somme avec raison négative`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=7$ et de raison $-2$. Que vaut $u_0+u_1+\cdots+u_6$ ?`, type: "qcm", options: [r`$0$`, r`$-7$`, r`$14$`, r`$7$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Termes, nombre de termes et somme`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=4$ et de raison $3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_{10}=34$`, r`$u_0+u_1+\cdots+u_{10}=209$`, r`$u_2+u_3+\cdots+u_8$ comporte $7$ termes`, r`$u_2+u_3+\cdots+u_8=140$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Trouver un rang à partir d'une somme`, prompt: r`Pour quel entier naturel $n$ non nul a-t-on $1+2+3+\cdots+n=210$ ?`, type: "qcm", options: [r`$19$`, r`$20$`, r`$21$`, r`$210$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme entre les rangs 5 et 12`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=3$ et de raison $4$. Que vaut $u_5+u_6+\cdots+u_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 296 }, difficulty: 5 },
    { title: r`Somme déduite de deux termes`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_1=5$ et $u_6=25$. Que vaut $u_1+u_2+\cdots+u_6$ ?`, type: "qcm", options: [r`$80$`, r`$85$`, r`$90$`, r`$95$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Formules de la somme des premiers termes`, prompt: r`Soit $(u_n)$ une suite arithmétique de premier terme $u_0$ et de raison $r$. On note $S_n=u_0+u_1+\cdots+u_{n-1}$ la somme des $n$ premiers termes. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$S_n=\dfrac{n(u_0+u_{n-1})}{2}$`, r`$S_n=\dfrac{n(u_0+u_n)}{2}$`, r`$S_n=\dfrac{n(2u_0+(n-1)r)}{2}$`, r`$S_n=nu_0+\dfrac{n(n-1)}{2}r$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Nombre total de sièges d'un théâtre`, prompt: r`Un théâtre comporte $20$ rangées. La première rangée possède $15$ sièges et chaque rangée suivante possède $3$ sièges de plus que la précédente. Combien de sièges compte le théâtre au total ?`, type: "numeric", answer: { type: "numeric", value: 870 }, difficulty: 6 },
  ],
  "1re-suites-p3-s4": [
    { title: r`Nature d'une suite affine`, prompt: r`La suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=4n-7$ est :`, type: "qcm", options: [r`arithmétique de raison $-7$`, r`arithmétique de raison $4$`, r`arithmétique de raison $n$`, r`non arithmétique`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Différence de deux termes consécutifs`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=5n+2$. Que vaut $u_{n+1}-u_n$ pour tout $n\in\mathbb{N}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Forme affine et suite arithmétique`, prompt: r`Vrai ou faux : toute suite de la forme $u_n=an+b$, où $a$ et $b$ sont des réels, est une suite arithmétique. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Raison lue sur les premiers termes`, prompt: r`Les premiers termes d'une suite arithmétique sont $u_0=3$, $u_1=7$, $u_2=11$ et $u_3=15$. Quelle est sa raison ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Repérer des suites arithmétiques`, prompt: r`Parmi les suites suivantes, lesquelles sont arithmétiques ?`, type: "multi", options: [r`$u_n=3n-2$`, r`$v_n=n^2$`, r`$w_n=-5n+1$`, r`$t_n=2^n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Suite définie par une récurrence additive`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=u_n+5$ pour tout $n\in\mathbb{N}$. Que peut-on dire ?`, type: "qcm", options: [r`elle n'est pas arithmétique`, r`elle est arithmétique de raison $2$`, r`elle est arithmétique de raison $5$`, r`elle est géométrique de raison $5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Différence constante d'une suite affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=7n-4$. Que vaut $u_{10}-u_9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Raison à partir de trois termes`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_0=5$, $u_1=9$ et $u_2=13$. Quelle est sa raison ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Contre-exemple de la suite des carrés`, prompt: r`Vrai ou faux : la suite définie par $u_n=n^2$ est une suite arithmétique. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Reconnaître des suites par leurs premiers termes`, prompt: r`Parmi les suites dont les premiers termes sont donnés ci-dessous, lesquelles sont arithmétiques ?`, type: "multi", options: [r`$2, 6, 10, 14$`, r`$1, 4, 9, 16$`, r`$8, 5, 2, -1$`, r`$1, 2, 4, 8$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Annuler un terme en n au carré`, prompt: r`Pour quelle valeur de $m$ la suite définie par $u_n=(m-2)n^2+3n+1$ est-elle arithmétique ?`, type: "qcm", options: [r`$m=2$`, r`$m=0$`, r`$m=-2$`, r`$m=3$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Différence d'une suite en n carré`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^2+2n$. Que vaut $u_{n+1}-u_n$ lorsque $n=3$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Paramètre du terme quadratique`, prompt: r`Pour quelle valeur de $a$ la suite définie par $u_n=an^2+4n$ est-elle arithmétique ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Différence d'une suite non affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2n^2+n$. Que vaut $u_{n+1}-u_n$ pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$3$`, r`$4n+1$`, r`$4n+3$`, r`$2n+3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Propriétés d'une suite affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=an+b$ avec $a\ne0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite $(u_n)$ est arithmétique de raison $a$.`, r`$u_{n+1}-u_n=a$ pour tout $n\in\mathbb{N}$.`, r`La suite $(u_n)$ est arithmétique de raison $b$.`, r`$u_{n+1}-u_n$ est indépendant de $n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Condition sur un paramètre au carré`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=(m^2-4)n^2+3n-1$. Pour quelles valeurs de $m$ cette suite est-elle arithmétique ?`, type: "qcm", options: [r`$m=2$ seulement`, r`$m=-2$ seulement`, r`$m=0$`, r`$m=2$ ou $m=-2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Valeur du paramètre annulant le carré`, prompt: r`Pour quelle valeur de $m$ la suite définie par $u_n=(m-1)n^2+2n+5$ est-elle arithmétique ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Pourquoi la suite des carrés n'est pas arithmétique`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^2$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`elle est arithmétique de raison $2n+1$`, r`elle est arithmétique de raison $1$`, r`elle n'est pas arithmétique, car $u_{n+1}-u_n=2n+1$ dépend de $n$`, r`elle n'est pas arithmétique, car $u_0=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Synthèse sur la reconnaissance`, prompt: r`Soit $(u_n)$ une suite. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_n=an+b$ avec $a$ et $b$ réels, alors $(u_n)$ est arithmétique de raison $a$.`, r`Si $(u_n)$ est arithmétique, alors $u_{n+1}-u_n$ est indépendant de $n$.`, r`La suite définie par $u_n=n^2$ est arithmétique car ses premiers termes sont $0$, $1$ et $4$.`, r`Une suite constante est arithmétique de raison $0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Retrouver un rang à partir d'une différence`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=3n^2+2n$. Pour quel entier naturel $n$ la différence $u_{n+1}-u_n$ vaut-elle $23$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-suites-p4-s0": [
    { title: r`Relation de récurrence d'une suite géométrique`, prompt: r`Une suite $(u_n)$ est géométrique de raison $q$ lorsque, pour tout $n\in\mathbb{N}$ :`, type: "qcm", options: [r`$u_{n+1}=u_n+r$`, r`$u_{n+1}=q u_n$`, r`$u_{n+1}-u_n=q$`, r`$u_{n+1}=u_n+q$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer le terme suivant`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $2$. Que vaut $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Premier terme nul et termes suivants`, prompt: r`Vrai ou faux : si $u_0=0$, alors tous les termes de la suite géométrique définie par $u_{n+1}=q u_n$ sont nuls. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Terme suivant avec raison négative`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=5$ et de raison $-3$. Que vaut $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 1 },
    { title: r`Reconnaître des récurrences géométriques`, prompt: r`Parmi les relations suivantes, lesquelles définissent une suite géométrique ?`, type: "multi", options: [r`$u_{n+1}=2u_n$`, r`$v_{n+1}=v_n+3$`, r`$w_{n+1}=-w_n$`, r`$t_{n+1}=t_n^2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Terme de rang 2`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=4$ et de raison $3$. Que vaut $u_2$ ?`, type: "qcm", options: [r`$12$`, r`$24$`, r`$36$`, r`$18$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Terme de rang 3 avec raison négative`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $-2$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 2 },
    { title: r`Terme de rang 3 avec raison un demi`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=8$ et de raison $\dfrac{1}{2}$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Quotient de deux termes consécutifs`, prompt: r`Vrai ou faux : si $u_0\ne0$ et si $(u_n)$ est une suite géométrique de raison $q\ne0$, alors $\dfrac{u_{n+1}}{u_n}=q$ pour tout $n\in\mathbb{N}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Premiers termes d'une suite géométrique`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $3$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_1=3$`, r`$u_2=9$`, r`$u_3=27$`, r`$u_4=54$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Raison lue sur deux termes`, prompt: r`Soit $(u_n)$ une suite géométrique telle que $u_1=6$ et $u_2=18$. Quelle est sa raison ?`, type: "qcm", options: [r`$12$`, r`$18$`, r`$6$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Raison négative calculée par quotient`, prompt: r`Soit $(u_n)$ une suite géométrique telle que $u_0=5$ et $u_1=-15$. Quelle est sa raison ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Terme de rang 4 avec raison négative`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $-2$. Que vaut $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 4 },
    { title: r`Signes des termes avec une raison négative`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $-2$. Que peut-on dire de ses termes ?`, type: "qcm", options: [r`ils changent alternativement de signe`, r`ils sont tous positifs`, r`ils sont tous négatifs`, r`ils sont constants`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Termes d'une suite géométrique alternée`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $-3$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_1=-6$`, r`$u_2=18$`, r`$u_3=-54$`, r`$u_4=-162$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Raison au carré par deux termes`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q$ et de premier terme $u_0=4$. Pour quelle valeur de $q$ a-t-on $u_2=36$ ?`, type: "qcm", options: [r`$3$ seulement`, r`$-3$ seulement`, r`$9$`, r`$3$ ou $-3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Raison positive par deux termes`, prompt: r`Soit $(u_n)$ une suite géométrique de premier terme $u_0=5$ et telle que $u_2=45$. Quelle est la valeur positive de sa raison $q$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Terme suivant obtenu par la raison`, prompt: r`Soit $(u_n)$ une suite géométrique de premier terme $u_0=2$ et de raison $q$. On sait que $u_3=54$. Que vaut $u_4$ ?`, type: "qcm", options: [r`$54$`, r`$162$`, r`$108$`, r`$486$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Propriétés des suites géométriques`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q$ et de premier terme $u_0\ne0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$`, r`$\dfrac{u_{n+1}}{u_n}=q$ pour tout $n\in\mathbb{N}$`, r`$u_{n+2}=q^2 u_n$ pour tout $n\in\mathbb{N}$`, r`$u_{n+1}-u_n=q$ pour tout $n\in\mathbb{N}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Raison positive à partir d'une somme de deux termes`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q>0$. On sait que $u_2+u_3=12$. Quelle est la valeur de $q$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-suites-p4-s1": [
    { title: r`Formule du terme général géométrique`, prompt: r`Pour une suite géométrique de premier terme $u_0$ et de raison $q$, le terme général est :`, type: "qcm", options: [r`$u_n=u_0+nq$`, r`$u_n=u_0 q^n$`, r`$u_n=u_0+q^n$`, r`$u_n=u_0+(n-1)q$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer un terme de rang 4`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $2$. Que vaut $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 1 },
    { title: r`Formule du terme général`, prompt: r`Vrai ou faux : pour une suite géométrique de raison $q$ et de premier terme $u_0$, on a $u_n=u_0 q^n$ pour tout $n\in\mathbb{N}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Terme de rang 3 avec raison négative`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $-3$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: -27 }, difficulty: 1 },
    { title: r`Vérifier les premiers termes`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $5$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_1=10$`, r`$u_2=50$`, r`$u_3=250$`, r`$u_4=1000$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Terme de rang 3 avec raison négative`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=5$ et de raison $-2$. Que vaut $u_3$ ?`, type: "qcm", options: [r`$40$`, r`$-30$`, r`$-40$`, r`$-8$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Terme de rang 3 avec raison un demi`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=4$ et de raison $\dfrac{1}{2}$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Terme de rang 2 d'une suite explicite`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=2\times5^n$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 2 },
    { title: r`Addition et terme général`, prompt: r`Vrai ou faux : pour une suite géométrique de raison $q$ et de premier terme $u_0$, on a $u_n=u_0+q^n$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Termes d'une suite géométrique à partir de $u_1$`, prompt: r`Soit $(u_n)$ la suite géométrique de raison $2$ et de terme $u_1=6$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_2=12$`, r`$u_3=24$`, r`$u_4=48$`, r`$u_5=192$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Raison d'une suite géométrique`, prompt: r`Soit $(u_n)$ une suite géométrique telle que $u_0=2$ et $u_3=54$. Quelle est sa raison ?`, type: "qcm", options: [r`$3$`, r`$27$`, r`$9$`, r`$6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Raison positive par deux termes`, prompt: r`Soit $(u_n)$ une suite géométrique de premier terme $u_0=5$ et telle que $u_2=45$. Quelle est sa raison positive ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Raison positive par quotient de termes`, prompt: r`Soit $(u_n)$ une suite géométrique telle que $u_1=3$ et $u_3=48$. Quelle est sa raison positive ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Terme de rang 5 d'une suite explicite`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=3\times2^n$. Que vaut $u_5$ ?`, type: "qcm", options: [r`$48$`, r`$96$`, r`$192$`, r`$32$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Reconnaître des termes généraux géométriques`, prompt: r`Parmi les expressions suivantes, lesquelles définissent une suite géométrique pour tout $n\in\mathbb{N}$ ?`, type: "multi", options: [r`$u_n=3\times2^n$`, r`$v_n=4+n^2$`, r`$w_n=-5\times\left(\frac{1}{2}\right)^n$`, r`$t_n=n\times3^n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Raison d'une puissance quatrième`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q>0$ et de premier terme $u_0=2$. On sait que $u_4=162$. Que vaut $q$ ?`, type: "qcm", options: [r`$9$`, r`$81$`, r`$6$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Seuil dépassé par une suite géométrique`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $2$. Quel est le plus petit entier $n$ tel que $u_n>1000$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Raison déduite de deux termes éloignés`, prompt: r`Soit $(u_n)$ une suite géométrique telle que $u_2=12$ et $u_4=108$. Quelle est sa raison positive ?`, type: "qcm", options: [r`$9$`, r`$3$`, r`$6$`, r`$27$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Synthèse sur le terme général`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q>0$ et de premier terme $u_0>0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_n=u_0 q^n$ pour tout $n\in\mathbb{N}$`, r`$u_n=u_p q^{n-p}$ pour tous entiers $p\le n$`, r`$u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$`, r`$u_{n+1}=u_n+q$ pour tout $n\in\mathbb{N}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Terme éloigné calculé après la raison`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q>0$ et de premier terme $u_0=3$. On sait que $u_2=12$. Que vaut $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 6 },
  ],
  "1re-suites-p4-s2": [
    { title: r`Variation pour une raison supérieure à 1`, prompt: r`Soit $(u_n)$ une suite géométrique de premier terme $u_0>0$ et de raison $q>1$. Cette suite est :`, type: "qcm", options: [r`strictement décroissante`, r`strictement croissante`, r`constante`, r`alternée`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Terme suivant avec raison un demi`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=8$ et de raison $q=\dfrac{1}{2}$. Que vaut $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Constance pour une raison égale à 1`, prompt: r`Vrai ou faux : une suite géométrique de premier terme $u_0>0$ et de raison $q=1$ est constante. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Terme de rang 2 d'une suite croissante`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=2$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Règles de variation selon la raison`, prompt: r`Soit $(u_n)$ une suite géométrique de premier terme $u_0>0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $q>1$, alors $(u_n)$ est strictement croissante.`, r`Si $0<q<1$, alors $(u_n)$ est strictement décroissante.`, r`Si $q=1$, alors $(u_n)$ est constante.`, r`Si $q<0$, alors $(u_n)$ est strictement décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Variation pour une raison entre 0 et 1`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=\dfrac{1}{3}$. Cette suite est :`, type: "qcm", options: [r`strictement croissante`, r`constante`, r`alternée`, r`strictement décroissante`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Différence de deux termes consécutifs`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=4$ et de raison $q=\dfrac{3}{2}$. Que vaut $u_1-u_0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Terme de rang 3 avec raison un demi`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=16$ et de raison $q=\dfrac{1}{2}$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Suite à raison négative et monotonie`, prompt: r`Vrai ou faux : une suite géométrique de raison $q=-2$ et de premier terme $u_0=1$ est décroissante. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Comparer les premiers termes d'une suite alternée`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=-2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_1<u_0$`, r`$u_2>u_1$`, r`la suite $(u_n)$ est strictement décroissante`, r`les termes changent alternativement de signe`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nature d'une suite explicite`, prompt: r`Soit $(u_n)$ la suite géométrique définie par $u_n=3\times\left(\dfrac{1}{2}\right)^n$. Cette suite est :`, type: "qcm", options: [r`strictement décroissante`, r`strictement croissante`, r`constante`, r`alternée`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Premier terme inférieur à 10`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=100$ et de raison $q=\dfrac{1}{2}$. Quel est le plus petit entier $n$ tel que $u_n<10$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Rang d'un terme donné`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=3$. Pour quel entier naturel $n$ a-t-on $u_n=162$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Nature d'une suite définie par une puissance`, prompt: r`Soit $(u_n)$ la suite géométrique définie par $u_n=\left(\dfrac{4}{3}\right)^n$. Cette suite est :`, type: "qcm", options: [r`constante`, r`strictement décroissante`, r`strictement croissante`, r`alternée`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Vérifier les termes d'une suite décroissante`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=5$ et de raison $q=\dfrac{1}{2}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_1=2{,}5$`, r`$u_2=1{,}5$`, r`la suite $(u_n)$ est strictement décroissante`, r`$u_3>u_2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Condition sur la raison pour une suite décroissante`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=0{,}5$ et de raison $q>0$. Pour quelles valeurs de $q$ la suite est-elle strictement décroissante ?`, type: "qcm", options: [r`$q>1$`, r`$q<0$`, r`$q=1$`, r`$0<q<1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Premier terme inférieur à un demi`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=\dfrac{2}{3}$. Quel est le plus petit entier $n$ tel que $u_n<0{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Premier terme supérieur à 500`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=3$. Quel est le plus petit entier $n$ tel que $u_n>500$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Synthèse sur la variation et le signe de la raison`, prompt: r`Soit $(u_n)$ une suite géométrique de premier terme $u_0>0$ et de raison $q$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $q>1$, la suite est strictement croissante.`, r`Si $0<q<1$, la suite est strictement décroissante.`, r`Si $q<0$, la suite est alternée et n'est pas monotone.`, r`Si $q=1$, la suite est strictement croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Condition sur un paramètre pour la croissance`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=\dfrac{m}{2}$. Pour quelle condition sur $m$ la suite est-elle strictement croissante ?`, type: "qcm", options: [r`$m<2$`, r`$m=2$`, r`$m>2$`, r`$0<m<2$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-suites-p4-s3": [
    { title: r`Nombre de termes d'une somme géométrique`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q$. Combien de termes comporte la somme $u_p+u_{p+1}+\cdots+u_n$ avec $p\le n$ ?`, type: "qcm", options: [r`$n-p$ termes`, r`$n-p+1$ termes`, r`$n+p$ termes`, r`$n-p-1$ termes`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des quatre premiers termes d'une suite de raison 2`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=2$. Que vaut $u_0+u_1+u_2+u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Somme de termes égaux lorsque la raison vaut 1`, prompt: r`Vrai ou faux : si une suite géométrique a pour raison $q=1$, alors la somme de $n$ termes consécutifs vaut $n$ fois le premier de ces termes. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Somme des trois premiers termes`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=2$. Que vaut $u_0+u_1+u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 1 },
    { title: r`Reconnaître les formules de somme`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q$ et $p\le n$ deux entiers naturels. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $q=1$, alors $u_p+\cdots+u_n=(n-p+1)u_p$.`, r`Si $q\ne1$, alors $u_p+\cdots+u_n=u_p\times\dfrac{1-q^{n-p+1}}{1-q}$.`, r`Si $q\ne1$, alors $u_p+\cdots+u_n=u_p\times\dfrac{1-q^{n-p}}{1-q}$.`, r`La somme $u_p+\cdots+u_n$ comporte $n-p+1$ termes.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Somme des cinq premiers termes`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=2$. Que vaut $u_0+u_1+u_2+u_3+u_4$ ?`, type: "qcm", options: [r`$15$`, r`$16$`, r`$31$`, r`$32$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des quatre premiers termes d'une suite de raison 3`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=3$. Que vaut $u_0+u_1+u_2+u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 2 },
    { title: r`Somme de trois termes avec raison un demi`, prompt: r`Soit $(u_n)$ la suite géométrique de raison $q=\dfrac{1}{2}$ et de terme $u_1=8$. Que vaut $u_1+u_2+u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Exposant de la formule de somme`, prompt: r`Vrai ou faux : pour $q\ne1$, la somme $u_p+u_{p+1}+\cdots+u_n$ d'une suite géométrique vaut $u_p\times\dfrac{1-q^{n-p}}{1-q}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Vérifier plusieurs sommes partielles`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=2$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_0+u_1+u_2=7$`, r`$u_0+u_1+u_2+u_3=15$`, r`$u_1+u_2+u_3+u_4=30$`, r`$u_0+u_1+\cdots+u_4=32$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme des six premiers termes`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=2$. Que vaut $u_0+u_1+\cdots+u_5$ ?`, type: "qcm", options: [r`$93$`, r`$189$`, r`$192$`, r`$126$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme de cinq termes avec raison un demi`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=16$ et de raison $q=\dfrac{1}{2}$. Que vaut $u_0+u_1+\cdots+u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 3 },
    { title: r`Somme de cinq termes d'une suite croissante`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=5$ et de raison $q=3$. Que vaut $u_0+u_1+\cdots+u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 605 }, difficulty: 4 },
    { title: r`Somme des termes d'indices 2 à 5`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=3$. Que vaut $u_2+u_3+u_4+u_5$ ?`, type: "qcm", options: [r`$360$`, r`$242$`, r`$364$`, r`$120$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Sommes partielles d'une suite de raison 3`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_1+u_2+u_3=78$`, r`$u_0+u_1+\cdots+u_4=242$`, r`la somme $u_0+u_1+\cdots+u_4$ comporte $4$ termes`, r`$u_2+u_3+u_4=234$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme des termes d'indices 1 à 10`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=2$. Que vaut $u_1+u_2+\cdots+u_{10}$ ?`, type: "qcm", options: [r`$2047$`, r`$1024$`, r`$1022$`, r`$2046$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Trouver le rang à partir d'une somme`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=2$. Pour quel entier naturel $n$ a-t-on $u_0+u_1+\cdots+u_n=765$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Valeur cumulée d'un placement`, prompt: r`Un capital de $2000$ euros est placé à intérêts composés au taux annuel de $10\%$. On note $v_n$ la valeur du capital après $n$ années, de sorte que $v_{n+1}=1{,}1\,v_n$. Que vaut la somme $v_0+v_1+v_2+v_3$ ?`, type: "numeric", answer: { type: "numeric", value: 9282 }, difficulty: 5 },
    { title: r`Synthèse sur les formules de somme`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q$ et de premier terme $u_0>0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $q=1$, alors $u_0+u_1+\cdots+u_n=(n+1)u_0$.`, r`Si $q\ne1$, alors $u_0+u_1+\cdots+u_n=u_0\times\dfrac{1-q^{n+1}}{1-q}$.`, r`Si $q\ne1$, alors $u_0+u_1+\cdots+u_n=u_0\times\dfrac{1-q^n}{1-q}$.`, r`Pour $q=2$ et $u_0=1$, on a $u_0+u_1+u_2+u_3=15$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Trouver le rang pour une somme donnée`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=3$. On note $S_n=u_0+u_1+\cdots+u_n$. Pour quelle valeur de $n$ a-t-on $S_n=364$ ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$6$`, r`$7$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "1re-suites-p4-s4": [
    { title: r`Nature d'une suite en puissance`, prompt: r`La suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=3\times2^n$ est :`, type: "qcm", options: [r`arithmétique de raison $2$`, r`géométrique de raison $2$`, r`géométrique de raison $3$`, r`ni arithmétique ni géométrique`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Quotient de deux termes consécutifs`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=5\times3^n$. Que vaut le quotient $\dfrac{u_{n+1}}{u_n}$ pour tout $n\in\mathbb{N}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Reconnaître une suite non géométrique`, prompt: r`Vrai ou faux : la suite définie par $u_n=n^2$ est une suite géométrique. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Quotient de deux termes d'une suite géométrique`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=3$. Que vaut $\dfrac{u_2}{u_1}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Repérer des suites géométriques`, prompt: r`Parmi les suites suivantes, lesquelles sont géométriques ?`, type: "multi", options: [r`$u_n=2\times5^n$`, r`$v_n=3n+1$`, r`$w_n=-4\times\left(\dfrac{1}{3}\right)^n$`, r`$t_n=n^2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Raison d'une suite en puissance fractionnaire`, prompt: r`La suite $(u_n)$ définie par $u_n=4\times\left(\dfrac{1}{2}\right)^n$ est géométrique de raison :`, type: "qcm", options: [r`$4$`, r`$2$`, r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Quotient pour une raison négative`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=5\times(-2)^n$. Que vaut $\dfrac{u_2}{u_1}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Terme de rang 2 d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=3$ et $u_{n+1}=4u_n$ pour tout $n\in\mathbb{N}$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 2 },
    { title: r`Suite affine non géométrique`, prompt: r`Vrai ou faux : la suite définie par $u_n=2n+3$ est une suite géométrique. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Reconnaître et utiliser une suite géométrique`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2\times3^n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_0=2$`, r`$u_1=6$`, r`$\dfrac{u_2}{u_1}=3$`, r`la suite $(u_n)$ est arithmétique de raison $3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Produit d'un polynôme et d'une puissance`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=n\times2^n$. Cette suite est :`, type: "qcm", options: [r`géométrique de raison $2$`, r`arithmétique de raison $2$`, r`ni arithmétique ni géométrique`, r`géométrique de raison $n$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Raison déduite de deux termes consécutifs`, prompt: r`Soit $(u_n)$ une suite géométrique à termes non nuls telle que $u_1=6$ et $u_2=-18$. Quelle est sa raison ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Trouver le rang d'un terme donné`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=4\times3^n$. Pour quel entier naturel $n$ a-t-on $u_n=108$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Raison d'une suite divisée par une constante`, prompt: r`La suite $(u_n)$ définie par $u_n=\dfrac{3^n}{2}$ est :`, type: "qcm", options: [r`géométrique de raison $3$`, r`géométrique de raison $\dfrac{3}{2}$`, r`arithmétique de raison $3$`, r`ni arithmétique ni géométrique`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vérifier les termes d'une suite géométrique`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=5\times\left(\dfrac{2}{3}\right)^n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_0=5$`, r`$u_1=\dfrac{10}{3}$`, r`$\dfrac{u_{n+1}}{u_n}=\dfrac{2}{3}$ pour tout $n\in\mathbb{N}$`, r`la suite $(u_n)$ est croissante`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit d'une suite affine et d'une puissance`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=(n+1)\times2^n$. Cette suite est :`, type: "qcm", options: [r`géométrique de raison $2$`, r`géométrique de raison $n+1$`, r`arithmétique de raison $2$`, r`ni arithmétique ni géométrique`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Premier dépassement d'un placement`, prompt: r`Un capital de $1000$ euros est placé à intérêts composés au taux annuel de $5\%$. On note $c_n$ la valeur du capital après $n$ années. Quel est le plus petit entier $n$ tel que $c_n>1276$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Trouver le rang à partir d'une somme`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2\times3^n$. Pour quel entier naturel $n$ a-t-on $u_0+u_1+\cdots+u_n=242$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Synthèse sur la reconnaissance des suites`, prompt: r`Soit $(u_n)$ une suite à termes non nuls. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\dfrac{u_{n+1}}{u_n}$ est constant et égal à $q$, alors $(u_n)$ est géométrique de raison $q$.`, r`Si $(u_n)$ est géométrique de raison $q$, alors $u_n=u_0\times q^n$ pour tout $n\in\mathbb{N}$.`, r`La suite définie par $u_n=n^2$ est géométrique.`, r`La suite définie par $u_n=2n+3$ est arithmétique de raison $2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Raison d'un produit de puissances`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=2^n\times3^{n+1}$. Cette suite est géométrique de raison :`, type: "qcm", options: [r`$2$`, r`$3$`, r`$6$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-suites-p5-s0": [
    { title: r`Nombre de termes d'une somme`, prompt: r`Combien de termes comporte la somme $\sum_{k=2}^{7} (3k+1)$ ?`, type: "qcm", options: [r`$6$`, r`$5$`, r`$7$`, r`$8$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des quatre premiers entiers`, prompt: r`Que vaut la somme $\sum_{k=1}^{4} k$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Compter les termes de 3 à 6`, prompt: r`La somme $\sum_{k=3}^{6} 2^k$ comporte-t-elle $4$ termes ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Sommes égales à 6`, prompt: r`Lesquelles des sommes suivantes sont égales à $6$ ?`, type: "multi", options: [r`$\sum_{k=1}^{3} k$`, r`$\sum_{k=2}^{3} k$`, r`$\sum_{k=0}^{2} (k+1)$`, r`$\sum_{k=1}^{3} 2$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Somme d'une constante`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n} 3$.`, type: "expression", answer: { type: "expression", expected: "3*n", variable: "n" }, difficulty: 2 },
    { title: r`Somme des premiers impairs`, prompt: r`Que vaut la somme $\sum_{k=0}^{4} (2k+1)$ ?`, type: "qcm", options: [r`$16$`, r`$25$`, r`$20$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme de k au carré moins k`, prompt: r`Que vaut la somme $\sum_{k=1}^{5} (k^2-k)$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 2 },
    { title: r`Changement d'indice muet`, prompt: r`Les sommes $\sum_{k=1}^{n} u_k$ et $\sum_{i=1}^{n} u_i$ sont-elles égales pour tout entier $n\geq1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Même somme, écritures différentes`, prompt: r`Lesquelles des écritures suivantes désignent la somme $u_1+u_2+u_3+u_4$ ?`, type: "multi", options: [r`$\sum_{k=1}^{4} u_k$`, r`$\sum_{i=1}^{4} u_i$`, r`$\sum_{k=0}^{3} u_k$`, r`$\sum_{k=1}^{3} u_k$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Nombre de termes de 0 à n`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=0}^{n} 1$.`, type: "expression", answer: { type: "expression", expected: "n+1", variable: "n" }, difficulty: 3 },
    { title: r`Somme des inverses de 2 à 5`, prompt: r`Que vaut la somme $\sum_{k=2}^{5} \dfrac{1}{k}$ ?`, type: "qcm", options: [r`$\dfrac{77}{60}$`, r`$\dfrac{13}{12}$`, r`$\dfrac{17}{12}$`, r`$\dfrac{5}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme de k carré plus 1 pour k négatif`, prompt: r`Que vaut la somme $\sum_{k=-2}^{2} (k^2+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Nombre de termes de 2 puissance k`, prompt: r`La somme $\sum_{k=3}^{10} 2^k$ comporte-t-elle $8$ termes ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Indice muet et nombre de termes`, prompt: r`Pour un entier $n\geq1$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\sum_{k=1}^{n} k = \sum_{i=1}^{n} i$`, r`$\sum_{k=1}^{n} u_k = \sum_{k=0}^{n-1} u_k$`, r`La somme $\sum_{k=1}^{n} u_k$ comporte $n$ termes.`, r`La somme $\sum_{k=1}^{n} u_k$ comporte $n+1$ termes.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Somme de 1 sur 2`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n} \dfrac{1}{2}$.`, type: "expression", answer: { type: "expression", expected: "n/2", variable: "n" }, difficulty: 4 },
    { title: r`Somme des inverses des puissances de 2`, prompt: r`Que vaut la somme $\sum_{k=0}^{3} \dfrac{1}{2^k}$ ?`, type: "qcm", options: [r`$\dfrac{7}{4}$`, r`$\dfrac{31}{16}$`, r`$\dfrac{15}{8}$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme alternée des entiers`, prompt: r`Que vaut la somme $\sum_{k=1}^{5} (-1)^k k$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Nombre de termes de 0 à n en géométrique`, prompt: r`Pour un entier $n\geq1$, la somme $\sum_{k=0}^{n} q^k$ comporte-t-elle $n$ termes ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Écritures de la somme k carré plus 1`, prompt: r`Lesquelles des expressions suivantes sont égales à $\sum_{k=1}^{4} (k^2+1)$ ?`, type: "multi", options: [r`$1^2+1+2^2+1+3^2+1+4^2+1$`, r`$\sum_{j=1}^{4} (j^2+1)$`, r`$\sum_{k=1}^{4} k^2 + 4$`, r`$\sum_{k=1}^{4} k^2 + 1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme de 5 de 2 à n plus 1`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=2}^{n+1} 5$.`, type: "expression", answer: { type: "expression", expected: "5*n", variable: "n" }, difficulty: 6 },
  ],
  "1re-suites-p5-s1": [
    { title: r`Factoriser par 2 dans une somme`, prompt: r`Pour une suite $(u_k)$ et un entier $n\geq1$, à quoi est égale la somme $\sum_{k=1}^{n} (2u_k)$ ?`, type: "qcm", options: [r`$2\sum_{k=1}^{n} u_k$`, r`$\sum_{k=1}^{n} u_k$`, r`$n\sum_{k=1}^{n} u_k$`, r`$8\sum_{k=1}^{n} u_k$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Multiplier une somme par 3`, prompt: r`On sait que $\sum_{k=1}^{5} u_k=12$. Que vaut $\sum_{k=1}^{5} 3u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 1 },
    { title: r`Somme d'une constante`, prompt: r`Pour un entier $n\geq1$ et un réel $c$, a-t-on $\sum_{k=1}^{n} c = nc$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Linéarité de la somme`, prompt: r`Pour un entier $n\geq1$, tout réel $c$ et toutes suites $(u_k)$ et $(v_k)$, lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\sum_{k=1}^{n} (u_k+v_k)=\sum_{k=1}^{n} u_k+\sum_{k=1}^{n} v_k$`, r`$\sum_{k=1}^{n} (cu_k)=c\sum_{k=1}^{n} u_k$`, r`$\sum_{k=1}^{n} u_kv_k=\left(\sum_{k=1}^{n} u_k\right)\left(\sum_{k=1}^{n} v_k\right)$`, r`$\sum_{k=1}^{n} (u_k-v_k)=\sum_{k=1}^{n} u_k-\sum_{k=1}^{n} v_k$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Somme de 4`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n} 4$.`, type: "expression", answer: { type: "expression", expected: "4*n", variable: "n" }, difficulty: 2 },
    { title: r`Combinaison linéaire de deux sommes`, prompt: r`On sait que $\sum_{k=1}^{6} u_k=5$ et $\sum_{k=1}^{6} v_k=7$. Que vaut $\sum_{k=1}^{6} (2u_k-v_k)$ ?`, type: "qcm", options: [r`$17$`, r`$10$`, r`$3$`, r`$-3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme de 3k plus 2`, prompt: r`Que vaut la somme $\sum_{k=1}^{4} (3k+2)$ ?`, type: "numeric", answer: { type: "numeric", value: 38 }, difficulty: 2 },
    { title: r`Ajouter 1 à chaque terme`, prompt: r`Si $\sum_{k=1}^{n} u_k=5$ pour un entier $n\geq1$, alors $\sum_{k=1}^{n} (u_k+1)=5$. Cette affirmation est-elle vraie ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Égalités de linéarité`, prompt: r`Pour un entier $n\geq1$, lesquelles des égalités suivantes sont vraies pour toutes suites $(u_k)$ et $(v_k)$ ?`, type: "multi", options: [r`$\sum_{k=1}^{n} (u_k+2v_k)=\sum_{k=1}^{n} u_k+2\sum_{k=1}^{n} v_k$`, r`$\sum_{k=1}^{n} (u_kv_k)=\left(\sum_{k=1}^{n} u_k\right)\left(\sum_{k=1}^{n} v_k\right)$`, r`$\sum_{k=1}^{n} (u_k-3)=\sum_{k=1}^{n} u_k-3n$`, r`$\sum_{k=1}^{n} 5u_k=5\sum_{k=1}^{n} u_k+n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Somme de 5k plus 1`, prompt: r`Pour un entier $n\geq1$, développer et réduire la somme $\sum_{k=1}^{n} (5k+1)$.`, type: "expression", answer: { type: "expression", expected: "(5*n^2+7*n)/2", variable: "n" }, difficulty: 3 },
    { title: r`Double moins 3`, prompt: r`On sait que $\sum_{k=1}^{10} u_k=4$. Que vaut $\sum_{k=1}^{10} (2u_k-3)$ ?`, type: "qcm", options: [r`$14$`, r`$8$`, r`$-14$`, r`$-22$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme de k carré moins 2k plus 3`, prompt: r`Que vaut la somme $\sum_{k=1}^{5} (k^2-2k+3)$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 3 },
    { title: r`Produit des sommes`, prompt: r`Pour un entier $n\geq1$, l'égalité $\sum_{k=1}^{n} (u_kv_k)=\left(\sum_{k=1}^{n} u_k\right)\left(\sum_{k=1}^{n} v_k\right)$ est-elle vraie pour toutes suites $(u_k)$ et $(v_k)$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Linéarité avec une somme connue`, prompt: r`On sait que $\sum_{k=1}^{8} u_k=6$. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\sum_{k=1}^{8} (3u_k+1)=26$`, r`$\sum_{k=1}^{8} (u_k-2)=-10$`, r`$\sum_{k=1}^{8} (2u_k)=12$`, r`$\sum_{k=1}^{8} (u_k+5)=11$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme de 4k moins 1`, prompt: r`Pour un entier $n\geq1$, développer et réduire la somme $\sum_{k=1}^{n} (4k-1)$.`, type: "expression", answer: { type: "expression", expected: "2*n^2+n", variable: "n" }, difficulty: 4 },
    { title: r`Double d'une somme moins 5`, prompt: r`On sait que $\sum_{k=1}^{n} u_k=3n+1$ pour un entier $n\geq1$. À quoi est égale la somme $\sum_{k=1}^{n} (2u_k-5)$ ?`, type: "qcm", options: [r`$n-3$`, r`$n+2$`, r`$6n-3$`, r`$6n+2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des dix premiers impairs`, prompt: r`Que vaut la somme $\sum_{k=1}^{10} (2k-1)$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 5 },
    { title: r`Linéarité avec deux coefficients`, prompt: r`Pour un entier $n\geq1$, a-t-on $\sum_{k=1}^{n} (4u_k-2v_k)=4\sum_{k=1}^{n} u_k-2\sum_{k=1}^{n} v_k$ pour toutes suites $(u_k)$ et $(v_k)$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Propriétés avec S n`, prompt: r`Pour un entier $n\geq2$, on pose $S_n=\sum_{k=1}^{n} u_k$. Lesquelles des égalités suivantes sont vraies pour toute suite $(u_k)$ ?`, type: "multi", options: [r`$\sum_{k=1}^{n} (u_k+u_{k+1})=2S_n-u_1+u_{n+1}$`, r`$\sum_{k=1}^{n} (3u_k-2)=3S_n-2n$`, r`$\sum_{k=1}^{n} (-u_k+4)=-S_n+4n$`, r`$\sum_{k=1}^{n} u_k^2=S_n^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Différence de deux sommes`, prompt: r`Pour un entier $n\geq1$, simplifier $\sum_{k=1}^{n} (6k+2)-2\sum_{k=1}^{n} (2k+1)$.`, type: "expression", answer: { type: "expression", expected: "n^2+n", variable: "n" }, difficulty: 6 },
  ],
  "1re-suites-p5-s2": [
    { title: r`Somme des entiers de 1 à 10`, prompt: r`Que vaut la somme $\sum_{k=1}^{10} k$ ?`, type: "qcm", options: [r`$45$`, r`$55$`, r`$50$`, r`$100$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des entiers de 1 à 6`, prompt: r`Que vaut la somme $\sum_{k=1}^{6} k$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 1 },
    { title: r`Formule géométrique avec n termes`, prompt: r`Pour $q\neq1$ et $n\geq1$, a-t-on $\sum_{k=0}^{n} q^k=\dfrac{1-q^n}{1-q}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Formules de référence`, prompt: r`Pour un entier $n\geq1$ et $q\neq1$, lesquelles des formules suivantes sont vraies ?`, type: "multi", options: [r`$\sum_{k=1}^{n} k=\dfrac{n(n+1)}{2}$`, r`$\sum_{k=1}^{n} k^2=\dfrac{n(n+1)(2n+1)}{6}$`, r`$\sum_{k=0}^{n} q^k=\dfrac{1-q^n}{1-q}$`, r`$\sum_{k=0}^{n-1} q^k=\dfrac{1-q^n}{1-q}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Somme des k`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n} k$.`, type: "expression", answer: { type: "expression", expected: "n*(n+1)/2", variable: "n" }, difficulty: 2 },
    { title: r`Somme des puissances de 2`, prompt: r`Que vaut la somme $\sum_{k=0}^{5} 2^k$ ?`, type: "qcm", options: [r`$31$`, r`$32$`, r`$63$`, r`$64$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des carrés de 1 à 4`, prompt: r`Que vaut la somme $\sum_{k=1}^{4} k^2$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 2 },
    { title: r`Nombre de termes de 0 à n moins 1`, prompt: r`Pour $q\neq1$ et $n\geq1$, la somme $\sum_{k=0}^{n-1} q^k$ comporte-t-elle $n$ termes ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Expressions égales à 55`, prompt: r`Lesquelles des expressions suivantes sont égales à $55$ ?`, type: "multi", options: [r`$\sum_{k=1}^{10} k$`, r`$\sum_{k=1}^{9} k+10$`, r`$\sum_{k=1}^{5} k^2$`, r`$\sum_{k=1}^{6} k^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme des carrés`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n} k^2$.`, type: "expression", answer: { type: "expression", expected: "n*(n+1)*(2*n+1)/6", variable: "n" }, difficulty: 3 },
    { title: r`Somme des puissances de 2 de 3 à 8`, prompt: r`Que vaut la somme $\sum_{k=3}^{8} 2^k$ ?`, type: "qcm", options: [r`$504$`, r`$508$`, r`$510$`, r`$252$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme des carrés de 3 à 7`, prompt: r`Que vaut la somme $\sum_{k=3}^{7} k^2$ ?`, type: "numeric", answer: { type: "numeric", value: 135 }, difficulty: 3 },
    { title: r`Somme de k carré plus k jusqu'à 10`, prompt: r`A-t-on $\sum_{k=1}^{10} (k^2+k)=440$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Égalités avec sommes de référence`, prompt: r`Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\sum_{k=1}^{4} 3^k=3\times\dfrac{1-3^4}{1-3}$`, r`$\sum_{k=0}^{3} 2^k=\dfrac{1-2^4}{1-2}$`, r`$\sum_{k=1}^{3} k^2=\dfrac{3\times4\times7}{6}$`, r`$\sum_{k=1}^{4} k=12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des impairs à partir de 3`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n} (2k+1)$.`, type: "expression", answer: { type: "expression", expected: "n^2+2*n", variable: "n" }, difficulty: 4 },
    { title: r`Somme géométrique de raison 3`, prompt: r`Que vaut la somme $\sum_{k=0}^{3} 3^k$ ?`, type: "qcm", options: [r`$120$`, r`$81$`, r`$27$`, r`$40$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des impairs de 9 à 23`, prompt: r`Que vaut la somme $\sum_{k=5}^{12} (2k-1)$ ?`, type: "numeric", answer: { type: "numeric", value: 128 }, difficulty: 5 },
    { title: r`Autre écriture de la somme géométrique`, prompt: r`Pour $q\neq1$ et $n\geq1$, a-t-on $\sum_{k=0}^{n} q^k=\dfrac{q^{n+1}-1}{q-1}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Sommes de référence combinées`, prompt: r`Pour un entier $n\geq1$, lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\sum_{k=1}^{n} (k^2+k)=\dfrac{n(n+1)(n+2)}{3}$`, r`$\sum_{k=1}^{n} (2k-1)=n^2$`, r`$\sum_{k=0}^{n} 2^k=2^{n+1}-1$`, r`$\sum_{k=1}^{n} k^2=\dfrac{n(n+1)^2}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme de k moins 1 au carré`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n} (k^2-2k+1)$.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)*(2*n-1)/6", variable: "n" }, difficulty: 6 },
  ],
  "1re-suites-p5-s3": [
    { title: r`Somme télescopique simple`, prompt: r`Pour une suite $(v_k)$ et un entier $n\geq1$, à quoi est égale la somme $\sum_{k=1}^{n} (v_{k+1}-v_k)$ ?`, type: "qcm", options: [r`$v_{n+1}-v_1$`, r`$v_{n+1}+v_1$`, r`$v_n-v_1$`, r`$v_{n+1}-v_0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Télescopage des inverses de 1 à 4`, prompt: r`Que vaut la somme $\sum_{k=1}^{4} \left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Formule du télescopage des inverses`, prompt: r`Pour un entier $n\geq1$, a-t-on $\sum_{k=1}^{n}\left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)=1-\dfrac{1}{n+1}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Écritures d'une somme télescopique`, prompt: r`Pour une suite $(v_k)$ et un entier $n\geq1$, lesquelles des expressions suivantes sont égales à $\sum_{k=1}^{n}(v_{k+1}-v_k)$ ?`, type: "multi", options: [r`$v_{n+1}-v_1$`, r`$v_{n+1}-v_0$`, r`$(v_2-v_1)+(v_3-v_2)+\cdots+(v_{n+1}-v_n)$`, r`$v_n-v_1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Somme des inverses de k fois k plus 1`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n}\dfrac{1}{k(k+1)}$.`, type: "expression", answer: { type: "expression", expected: "n/(n+1)", variable: "n" }, difficulty: 2 },
    { title: r`Somme des k fois 2 puissance k jusqu'à 3`, prompt: r`Que vaut la somme $\sum_{k=1}^{3} k\,2^k$ ?`, type: "qcm", options: [r`$24$`, r`$30$`, r`$34$`, r`$42$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Télescopage de carrés consécutifs`, prompt: r`Que vaut la somme $\sum_{k=1}^{5} \left((k+1)^2-k^2\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 2 },
    { title: r`Télescopage avec signe opposé`, prompt: r`Pour un entier $n\geq1$, a-t-on $\sum_{k=1}^{n}(v_k-v_{k+1})=v_{n+1}-v_1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Égalités de télescopage`, prompt: r`Pour un entier $n\geq1$, lesquelles des égalités suivantes sont vraies pour toute suite $(v_k)$ ?`, type: "multi", options: [r`$\sum_{k=1}^{n}(v_{k+1}-v_k)=v_{n+1}-v_1$`, r`$\sum_{k=1}^{n}\left(\dfrac1{k(k+1)}\right)=\dfrac{n}{n+1}$`, r`$\sum_{k=1}^{n}(v_k-v_{k+1})=v_1-v_{n+1}$`, r`$\sum_{k=1}^{n}(v_{k+1}-v_k)=v_{n+1}-v_n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Différence de deux sommes décalées`, prompt: r`Pour un entier $n\geq1$, simplifier $\sum_{k=1}^{n}(3k+1)-\sum_{k=1}^{n}(3k-2)$.`, type: "expression", answer: { type: "expression", expected: "3*n", variable: "n" }, difficulty: 3 },
    { title: r`Somme des k fois 3 puissance k jusqu'à 4`, prompt: r`Que vaut la somme $\sum_{k=1}^{4} k\,3^k$ ?`, type: "qcm", options: [r`$405$`, r`$426$`, r`$360$`, r`$486$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Télescopage de carrés décalés`, prompt: r`Que vaut la somme $\sum_{k=1}^{5} \left((k+2)^2-(k+1)^2\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 3 },
    { title: r`Signe de la somme des inverses`, prompt: r`Pour un entier $n\geq1$, a-t-on $\sum_{k=1}^{n}\left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)=\dfrac{1}{n+1}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Télescopages variés`, prompt: r`Pour un entier $n\geq1$, lesquelles des égalités suivantes sont vraies pour toute suite $(v_k)$ ?`, type: "multi", options: [r`$\sum_{k=1}^{n}(2^{k+1}-2^k)=2^{n+1}-2$`, r`$\sum_{k=1}^{n}\left(\dfrac{1}{k+1}-\dfrac{1}{k}\right)=\dfrac{1}{n+1}-1$`, r`$\sum_{k=1}^{n}((k+1)^2-k^2)=n^2$`, r`$\sum_{k=1}^{n}(v_k-v_{k+1})=v_1-v_{n+1}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Télescopage des carrés`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n}\left((k+1)^2-k^2\right)$.`, type: "expression", answer: { type: "expression", expected: "n^2+2*n", variable: "n" }, difficulty: 4 },
    { title: r`Télescopage des fractions impaires`, prompt: r`Que vaut la somme $\sum_{k=1}^{4}\left(\dfrac{1}{2k-1}-\dfrac{1}{2k+1}\right)$ ?`, type: "qcm", options: [r`$\dfrac{7}{9}$`, r`$\dfrac{1}{9}$`, r`$\dfrac{4}{9}$`, r`$\dfrac{8}{9}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme décalée des k fois 2 puissance k`, prompt: r`En utilisant la méthode de la somme décalée, calculer $S=\sum_{k=1}^{5} k\,2^k$.`, type: "numeric", answer: { type: "numeric", value: 258 }, difficulty: 5 },
    { title: r`Principe de la somme décalée`, prompt: r`Pour $q\neq1$, la méthode de la somme décalée consiste-t-elle à calculer $S-qS$ pour $S=\sum_{k=1}^{n} k\,q^k$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Affirmations sur la somme décalée`, prompt: r`Pour $q\neq1$ et $n\geq1$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $S=\sum_{k=1}^{n} k\,q^k$, on a $(1-q)S=q+q^2+\cdots+q^n-nq^{n+1}$.`, r`$\sum_{k=1}^{n}(v_{k+1}-v_k)=v_{n+1}-v_1$ pour toute suite $(v_k)$.`, r`$\sum_{k=1}^{n}\left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)=1-\dfrac{1}{n+1}$.`, r`$\sum_{k=1}^{n} k\,q^k=\dfrac{q-q^{n+1}}{(1-q)^2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Télescopage des carrés à partir de k plus 2`, prompt: r`Pour un entier $n\geq1$, simplifier la somme $\sum_{k=1}^{n}\left((k+2)^2-(k+1)^2\right)$.`, type: "expression", answer: { type: "expression", expected: "n^2+4*n", variable: "n" }, difficulty: 6 },
  ],
  "1re-suites-p6-s0": [
    { title: r`Suite alternée bornée`, prompt: r`La suite définie par $u_n=(-1)^n$ pour $n\in\mathbb{N}$ est-elle bornée ?`, type: "qcm", options: [r`Oui, par $-1$ et $1$`, r`Non, elle n'est pas majorée`, r`Non, elle n'est pas minorée`, r`Oui, mais seulement minorée`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petit majorant de 2 moins 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=2-\dfrac{1}{n+1}$. Quel est le plus petit majorant de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Suite constante bornée`, prompt: r`Pour un réel $c$ fixé, la suite définie par $u_n=c$ pour tout $n\in\mathbb{N}$ est-elle bornée ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Suites bornées`, prompt: r`Pour $n\in\mathbb{N}$, lesquelles des suites suivantes sont bornées ?`, type: "multi", options: [r`$u_n=(-1)^n$`, r`$u_n=n^2$`, r`$u_n=\dfrac{1}{n+1}$`, r`$u_n=-n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Écart à 2`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=2-\dfrac{1}{n+1}$. Exprimer $2-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/(n+1)", variable: "n" }, difficulty: 2 },
    { title: r`Nature de n carré plus 1`, prompt: r`La suite définie par $u_n=n^2+1$ pour $n\in\mathbb{N}$ est :`, type: "qcm", options: [r`majorée mais non minorée`, r`minorée mais non majorée`, r`bornée`, r`ni majorée ni minorée`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Maximum de 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{1}{n+1}$. Quel est le maximum de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Suite moins n minorée`, prompt: r`La suite définie par $u_n=-n$ pour $n\in\mathbb{N}$ est-elle minorée ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Généralités sur les majorants`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour une suite $(u_n)$ définie sur $\mathbb{N}$ ?`, type: "multi", options: [r`Toute suite croissante est minorée par son premier terme.`, r`Toute suite décroissante est majorée par son premier terme.`, r`Un majorant d'une suite est toujours unique.`, r`Si une suite est majorée, alors elle est bornée.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Écart à 3 pour une fraction`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{3n+1}{n+1}$. Exprimer $3-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2/(n+1)", variable: "n" }, difficulty: 3 },
    { title: r`Minimum de 2 moins 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=2-\dfrac{1}{n+1}$. Quelle est la plus petite valeur atteinte par la suite $(u_n)$ ?`, type: "qcm", options: [r`$2$`, r`$0$`, r`$1$`, r`aucun minimum`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Plus grand terme de n plus 3 sur n plus 2`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{n+3}{n+2}$. Quel est le plus grand terme de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Majorant atteint par 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, la suite $u_n=\dfrac{1}{n+1}$ atteint-elle son majorant $1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de 2n plus 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{2n+1}{n+1}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$u_n<2$ pour tout $n\in\mathbb{N}$.`, r`$u_n\geq1$ pour tout $n\in\mathbb{N}$.`, r`La suite $(u_n)$ est bornée.`, r`La suite $(u_n)$ est décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Écart à 5 pour une fraction`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{5n+2}{n+2}$. Exprimer $5-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "8/(n+2)", variable: "n" }, difficulty: 4 },
    { title: r`Plus petit majorant de n carré plus 1 sur n carré plus 2`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{n^2+1}{n^2+2}$. Quel est le plus petit majorant de la suite $(u_n)$ ?`, type: "qcm", options: [r`$\dfrac{1}{2}$`, r`$2$`, r`aucun majorant`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Plus grand terme de n plus 2 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{n+2}{n+1}$. Quel est le plus grand terme de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Majorant 2 atteint`, prompt: r`Pour $n\in\mathbb{N}$, la suite $u_n=2-\dfrac{1}{n+1}$ atteint-elle son majorant $2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Définitions de majorant et minorant`, prompt: r`Soit $(u_n)$ une suite définie pour tout $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $m$ minore $(u_n)$, tout réel $m'\leq m$ minore aussi $(u_n)$.`, r`$(u_n)$ est bornée si et seulement s'il existe $K\geq0$ tel que $|u_n|\leq K$ pour tout $n\in\mathbb{N}$.`, r`Si $(u_n)$ est croissante, alors $u_n\geq u_0$ pour tout $n\in\mathbb{N}$.`, r`Si $(u_n)$ est majorée, alors elle est bornée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Écart à 3 pour une fraction en 2n`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{6n+1}{2n+1}$. Exprimer $3-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2/(2*n+1)", variable: "n" }, difficulty: 6 },
  ],
  "1re-suites-p6-s1": [
    { title: r`Un autre majorant`, prompt: r`Si un réel $M$ majore une suite $(u_n)$, lequel des réels suivants est aussi un majorant de cette suite ?`, type: "qcm", options: [r`$M+3$`, r`$M-2$`, r`$\dfrac{M}{2}$`, r`$1-M$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum de n carré plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=n^2+1$. Quel est le minimum de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Majoration de 1 sur n`, prompt: r`Pour $n\geq1$, on pose $u_n=\dfrac{1}{n}$. La suite $(u_n)$ est-elle majorée par $1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés des majorants`, prompt: r`Si un réel $M$ majore une suite $(u_n)$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Le réel $M+2$ majore aussi $(u_n)$.`, r`Tout réel $M'\geq M$ majore aussi $(u_n)$.`, r`Un majorant d'une suite est unique.`, r`Tout réel $M'\leq M$ majore aussi $(u_n)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Écart à 2 pour 2 moins 1 sur n`, prompt: r`Pour $n\geq1$, on pose $u_n=2-\dfrac{1}{n}$. Exprimer $2-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/n", variable: "n" }, difficulty: 2 },
    { title: r`Majorant de la suite alternée`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=(-1)^n$. Lequel des réels suivants est un majorant de la suite $(u_n)$ ?`, type: "qcm", options: [r`$-2$`, r`$1$`, r`$0$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Minimum de 2 moins 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=2-\dfrac{1}{n+1}$. Quel est le minimum de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Majoration stricte par 2`, prompt: r`Pour $n\geq1$, on pose $u_n=2-\dfrac{1}{n}$. A-t-on $u_n<2$ pour tout $n\geq1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Suites majorées ou bornées`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La suite $u_n=-n$ est majorée par $0$.`, r`La suite $u_n=n^2$ est majorée par $0$.`, r`La suite $u_n=(-1)^n$ est bornée.`, r`La suite $u_n=(-1)^n n$ est majorée.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Écart à 1 pour 1 sur n`, prompt: r`Pour $n\geq1$, on pose $u_n=\dfrac{1}{n}$. Exprimer $1-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(n-1)/n", variable: "n" }, difficulty: 3 },
    { title: r`Nature de la suite alternée multipliée par n`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=(-1)^n n$. Laquelle des descriptions suivantes est exacte ?`, type: "qcm", options: [r`majorée mais non minorée`, r`minorée mais non majorée`, r`bornée`, r`ni majorée ni minorée`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minimum de 5 moins 6 sur n`, prompt: r`Pour $n\geq1$, on pose $u_n=5-\dfrac{6}{n}$. Quel est le minimum de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Suite (-1)^n n bornée`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=(-1)^n n$. La suite $(u_n)$ est-elle bornée ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Affirmations sur les suites`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La suite $u_n=(-1)^n n$ n'est ni majorée ni minorée.`, r`La suite $u_n=n^2+1$ est minorée par $1$.`, r`La suite $u_n=2-\dfrac{1}{n}$ pour $n\geq1$ est bornée.`, r`Toute suite croissante est majorée par son premier terme.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Différence de deux termes consécutifs`, prompt: r`Pour $n\geq1$, on pose $u_n=2-\dfrac{1}{n}$. Exprimer $u_{n+1}-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/(n*(n+1))", variable: "n" }, difficulty: 4 },
    { title: r`Majorant atteint ou non`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=2-\dfrac{1}{n+1}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La suite est majorée par $2$ et elle atteint ce majorant.`, r`La suite n'est pas majorée.`, r`La suite est majorée par $2$ sans jamais atteindre ce majorant.`, r`La suite est minorée par $2$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Minimum de 5 moins 3 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=5-\dfrac{3}{n+1}$. Quel est le minimum de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Majoration par 1 de n plus 1 sur n plus 2`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{n+1}{n+2}$. A-t-on $u_n<1$ pour tout $n\in\mathbb{N}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Majorants et premiers termes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si une suite est croissante, alors elle est minorée par son premier terme.`, r`La suite $u_n=\dfrac{n+1}{n+2}$ pour $n\in\mathbb{N}$ vérifie $u_n<1$ pour tout $n$.`, r`La suite $u_n=(-1)^n n$ est bornée.`, r`La suite $u_n=2-\dfrac{1}{n}$ pour $n\geq1$ vérifie $u_n<2$ pour tout $n\geq1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Écart à 1 pour une fraction en n carré`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{n^2+1}{n^2+2}$. Exprimer $1-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/(n^2+2)", variable: "n" }, difficulty: 6 },
  ],
  "1re-suites-p6-s2": [
    { title: r`Majoration d'une suite décroissante`, prompt: r`Soit $(u_n)$ une suite décroissante définie sur $\mathbb{N}$. Par lequel des termes suivants est-elle majorée ?`, type: "qcm", options: [r`son premier terme $u_0$`, r`$0$`, r`son terme $u_n$ pour $n$ arbitraire`, r`$-u_0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum de 2 puissance n`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=2^n$. Quel est le minimum de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité 2 puissance n`, prompt: r`Pour tout $n\in\mathbb{N}$, a-t-on $2^n\geq1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Inégalités de référence`, prompt: r`Pour tout $n\in\mathbb{N}$ et tout réel $a\geq0$, lesquelles des inégalités suivantes sont vraies ?`, type: "multi", options: [r`$2^n\geq1$`, r`$n^2\geq0$`, r`$(1+a)^n\geq1+na$ pour tout réel $a\geq0$`, r`$n^2\leq n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Écart à 2 pour 2n plus 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{2n+1}{n+1}$. Exprimer $2-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/(n+1)", variable: "n" }, difficulty: 2 },
    { title: r`Inégalité de Bernoulli`, prompt: r`Pour tout réel $a\geq0$ et tout entier $n\in\mathbb{N}$, laquelle des inégalités ou égalités suivantes est toujours vraie ?`, type: "qcm", options: [r`$(1+a)^n\leq1+na$`, r`$(1+a)^n=1+na$`, r`$(1+a)^n\geq1+na$`, r`$(1+a)^n\geq1+n^2a$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majorant donné par le premier terme`, prompt: r`Pour $n\geq1$, on pose $u_n=\dfrac{5}{n+1}$. La suite $(u_n)$ est décroissante. Quel majorant obtient-on avec son premier terme $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 2 },
    { title: r`Comparaison de n carré et de n`, prompt: r`Pour tout $n\in\mathbb{N}$, a-t-on $n^2\geq n$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Outils de majoration`, prompt: r`Pour prouver qu'une suite $(u_n)$ est majorée, lesquelles des méthodes suivantes peuvent être utilisées ?`, type: "multi", options: [r`Étudier le sens de variation : une suite décroissante est majorée par son premier terme.`, r`Étudier la fonction $f$ telle que $u_n=f(n)$ sur $[0;+\infty[$.`, r`Utiliser une démonstration par récurrence.`, r`Constater que les trois premiers termes sont inférieurs à $M$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Écart à 3 pour 3n plus 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{3n+1}{n+1}$. Exprimer $3-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2/(n+1)", variable: "n" }, difficulty: 3 },
    { title: r`Différence u n plus 1 moins u n`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{2n+1}{n+1}$. Que vaut $u_{n+1}-u_n$ ?`, type: "qcm", options: [r`$\dfrac{-1}{(n+1)(n+2)}$`, r`$\dfrac{1}{n+1}$`, r`$\dfrac{2}{(n+1)(n+2)}$`, r`$\dfrac{1}{(n+1)(n+2)}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minorant obtenu avec 2 puissance n`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=4-\dfrac{3}{2^n}$. En utilisant l'inégalité $2^n\geq1$, quel minorant obtient-on pour la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Majorant atteint par une suite croissante`, prompt: r`Si une suite $(u_n)$ est croissante et majorée par un réel $M$, atteint-elle toujours ce majorant $M$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Affirmations sur les majorations`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Une suite décroissante est majorée par son premier terme.`, r`La suite $u_n=2-\dfrac{1}{n+1}$ définie sur $\mathbb{N}$ est croissante.`, r`La suite $u_n=\dfrac{2n+1}{n+1}$ vérifie $u_n>2$ pour tout $n\in\mathbb{N}$.`, r`La suite $u_n=1-\dfrac{1}{n+2}$ définie sur $\mathbb{N}$ est majorée par $1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Différence pour 2n plus 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{2n+1}{n+1}$. Exprimer $u_{n+1}-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/((n+1)*(n+2))", variable: "n" }, difficulty: 4 },
    { title: r`Variation et majoration de 2n plus 1 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{2n+1}{n+1}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La suite $(u_n)$ est décroissante et minorée par $1$.`, r`La suite $(u_n)$ est croissante et majorée par $2$.`, r`La suite $(u_n)$ est croissante et non majorée.`, r`La suite $(u_n)$ est constante.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Plus grand terme de n plus 3 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\dfrac{n+3}{n+1}$. Quel est le plus grand terme de la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Majoration par le premier terme d'une suite croissante`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=2-\dfrac{1}{n+1}$. Comme la suite $(u_n)$ est croissante, peut-on la majorer par son premier terme $u_0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Inégalités et récurrence`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{N}$, $2^n\geq1$.`, r`Pour tout réel $a\geq0$ et tout $n\in\mathbb{N}$, $(1+a)^n\geq1+na$.`, r`La suite définie par $u_0=1$ et $u_{n+1}=\dfrac{u_n}{2}+1$ est majorée par $2$.`, r`La suite $u_n=\dfrac{1}{n+2}$ définie sur $\mathbb{N}$ est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Différence pour 3 moins 2 sur n plus 1`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=3-\dfrac{2}{n+1}$. Exprimer $u_{n+1}-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2/((n+1)*(n+2))", variable: "n" }, difficulty: 6 },
  ],
  "1re-suites-limites-intuitives-s0": [
    { title: r`Limite de 7 moins 3 sur n plus 1`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = 7 - \dfrac{3}{n+1}$. Calculer $\lim\limits_{n \to +\infty} u_n$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Interpréter la notation lim u_n = 4`, prompt: r`Que signifie l'égalité $\lim\limits_{n \to +\infty} u_n = 4$ pour une suite $(u_n)$ ?`, type: "qcm", options: [r`La suite $(u_n)$ converge vers $4$.`, r`La suite $(u_n)$ est constante et égale à $4$.`, r`La suite $(u_n)$ tend vers $+\infty$.`, r`Le terme $u_4$ est la limite de la suite.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`La suite (-1)^n possède-t-elle une limite ?`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = (-1)^n$. La suite $(u_n)$ possède-t-elle une limite ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Reconnaître une suite qui tend vers moins l'infini`, prompt: r`Parmi les quatre suites suivantes, laquelle tend vers $-\infty$ quand $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$u_n = \dfrac{n+1}{n+2}$`, r`$v_n = 2 + \dfrac{1}{n}$`, r`$w_n = -3n + 5$`, r`$t_n = (-1)^n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Conjecturer une limite à partir d'un tableau de valeurs`, prompt: r`Un tableau de valeurs de la suite $u_n = \dfrac{5n+3}{n+1}$ donne $u_{10} \approx 4{,}8182$, $u_{100} \approx 4{,}9802$, $u_{1000} \approx 4{,}9980$ et $u_{10000} \approx 4{,}9998$. Quelle limite peut-on conjecturer pour la suite $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Simplifier l'expression d'une suite`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = \dfrac{n^2+3n+2}{n+2}$. Montrer que l'expression de $u_n$ se simplifie et donner cette expression simplifiée en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n+1", variable: "n" }, difficulty: 2 },
    { title: r`Modifier les premiers termes change-t-il la limite ?`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = \dfrac{n+1}{n+2}$. On définit une nouvelle suite $(v_n)$ en posant $v_0 = 100$, $v_1 = -50$, $v_2 = 0$, et $v_n = u_n$ pour tout $n \ge 3$. Quelle est la limite de la suite $(v_n)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$1$`, r`$0$`, r`Aucune limite`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Propriétés d'une limite de suite`, prompt: r`Parmi les affirmations suivantes sur les suites, lesquelles sont vraies ?`, type: "multi", options: [r`Si une suite possède une limite, cette limite est unique.`, r`Modifier un nombre fini de termes d'une suite peut changer sa limite.`, r`Une suite qui tend vers $+\infty$ ne peut pas converger vers un réel.`, r`Toute suite possède une limite.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Rapprocher les termes de la limite à moins de 0,01`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = 4 - \dfrac{5}{n+2}$. On note $\ell$ sa limite. Déterminer le plus petit entier $N$ tel que, pour tout $n \ge N$, on ait $\lvert u_n - \ell \rvert < 0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 499 }, difficulty: 3 },
    { title: r`Comportement de la suite (3n+10)/(n+3)`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = \dfrac{3n+10}{n+3}$. Que peut-on affirmer sur le comportement de $(u_n)$ quand $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`La suite converge vers $3$ et tous ses termes sont inférieurs à $3$.`, r`La suite tend vers $+\infty$.`, r`La suite converge vers $10$.`, r`La suite converge vers $3$ et tous ses termes sont supérieurs à $3$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Déterminer un paramètre pour une limite donnée`, prompt: r`Soit $a$ un réel et $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = \dfrac{an+5}{n+2}$. La suite $(u_n)$ converge vers $4$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Conjecturer un comportement à partir d'un graphique`, prompt: r`Sur un graphique, on a placé les points de coordonnées $(n\,;\,u_n)$ pour $0 \le n \le 30$. On observe que tous les points sont situés sous la droite d'équation $y = 3$, et qu'ils s'en rapprochent quand $n$ augmente. Parmi les affirmations suivantes, lesquelles peut-on conjecturer ?`, type: "multi", options: [r`La suite $(u_n)$ converge vers $3$.`, r`Pour $n$ assez grand, tous les termes $u_n$ sont aussi proches que l'on veut de $3$.`, r`Il existe un rang $n$ à partir duquel $u_n = 3$.`, r`La suite $(u_n)$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Simplifier une fraction rationnelle pour conjecturer une limite`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 2$ par $u_n = \dfrac{2n^2+3n-2}{n^2+n-2}$. 1. Factoriser le numérateur et le dénominateur par des polynômes du premier degré. 2. En déduire une expression simplifiée de $u_n$, puis montrer que $u_n = 2 + \dfrac{1}{n-1}$. 3. En déduire la limite de $(u_n)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Une suite qui oscille autour de sa limite`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = 2 + \dfrac{(-1)^n}{n+1}$. Que peut-on affirmer ?`, type: "qcm", options: [r`La suite n'a pas de limite, car le signe de $u_n - 2$ change selon la parité de $n$.`, r`La suite converge vers $2$.`, r`La suite converge vers $3$.`, r`La suite tend vers $+\infty$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Écrire une fraction sous la forme a + b/(n+2)`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = \dfrac{4n-3}{n+2}$. Donner l'écriture de $u_n$ sous la forme $a + \dfrac{b}{n+2}$, où $a$ et $b$ sont deux nombres réels.`, type: "expression", answer: { type: "expression", expected: "4-11/(n+2)", variable: "n" }, difficulty: 4 },
    { title: r`Une suite non monotone peut-elle converger ?`, prompt: r`Vrai ou faux : une suite $(u_n)$ qui n'est pas monotone ne peut pas converger vers un réel. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Quantité conjuguée et dépassement d'un seuil`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = \dfrac{1}{\sqrt{n+1}-\sqrt{n}}$. 1. Montrer que $u_n = \sqrt{n+1}+\sqrt{n}$. 2. En déduire que $(u_n)$ tend vers $+\infty$. 3. Déterminer le plus petit entier $N$ tel que $u_N > 10$.`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 5 },
    { title: r`Étudier une suite dont le terme dépend de la parité`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = \dfrac{2-(-1)^n n}{n+1}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite $(u_n)$ converge vers $0$.`, r`Pour $n$ pair, $u_n = -1 + \dfrac{3}{n+1}$.`, r`Pour $n$ impair, $u_n = 1 + \dfrac{1}{n+1}$.`, r`Les termes d'indice pair s'approchent de $-1$ et ceux d'indice impair s'approchent de $1$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 5 },
    { title: r`Étude complète d'une suite rationnelle du second degré`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_n = \dfrac{3n^2+4n+2}{(n+1)^2}$. 1. Montrer que $u_n = 3 - \dfrac{2n+1}{(n+1)^2}$. 2. En déduire la limite de $(u_n)$. 3. Déterminer le plus petit entier $N$ tel que, pour tout $n \ge N$, on ait $u_n > 2{,}9$.`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 6 },
    { title: r`Synthèse : comportements de plusieurs suites`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite de terme général $\dfrac{4n-1}{n+1}$ converge vers $4$.`, r`La suite de terme général $(-1)^n + \dfrac{1}{n}$ (pour $n \ge 1$) converge vers $0$.`, r`La suite de terme général $\dfrac{n^2+2n}{n+1} - n$ tend vers $+\infty$.`, r`Modifier un nombre fini de termes de la suite de terme général $\dfrac{4n-1}{n+1}$ ne change pas sa limite.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 6 },
  ],
  "1re-suites-limites-intuitives-s1": [
    { title: r`Reconnaître une suite qui tend vers zéro`, prompt: r`Parmi les suites définies pour tout entier $n\ge0$, laquelle tend vers $0$ ?`, type: "qcm", options: [r`$u_n=\left(\dfrac{5}{4}\right)^n$`, r`$v_n=\left(\dfrac{4}{5}\right)^n$`, r`$w_n=1^n$`, r`$t_n=(-1)^n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer un terme d'une suite géométrique`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge0$ par $u_n=\left(\dfrac{5}{2}\right)^n$. Calculer $u_3$ et donner sa valeur exacte.`, type: "numeric", answer: { type: "numeric", value: 15.625 }, difficulty: 1 },
    { title: r`Limite de la suite des puissances de moins un`, prompt: r`La suite $(u_n)$ définie pour tout entier $n\ge0$ par $u_n=(-1)^n$ admet-elle une limite ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Différence de deux termes consécutifs`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge0$ par $u_n=\left(\dfrac{4}{3}\right)^n$. Exprimer $u_{n+1}-u_n$ en fonction de $n$, sous forme simplifiée.`, type: "expression", answer: { type: "expression", expected: "(1/3)*(4/3)^n", variable: "n" }, difficulty: 1 },
    { title: r`Variations et limite d'une raison entre zéro et un`, prompt: r`La suite $(u_n)$ définie pour tout entier $n\ge0$ par $u_n=\left(\dfrac{4}{5}\right)^n$ est :`, type: "qcm", options: [r`décroissante et de limite $0$`, r`croissante et de limite $0$`, r`décroissante et de limite $1$`, r`constante et de limite $\dfrac{4}{5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Déterminer un rang par minoration`, prompt: r`On rappelle que, pour tout réel $a>0$ et tout entier $n\ge0$, on a $(1+a)^n\ge1+na$. Déterminer le plus petit entier $n$ tel que cette minoration, appliquée à $q=\dfrac{5}{4}$, garantisse $q^n>50$.`, type: "numeric", answer: { type: "numeric", value: 197 }, difficulty: 2 },
    { title: r`Raison négative comprise entre moins un et zéro`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge0$ par $u_n=\left(-\dfrac{3}{4}\right)^n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite $(u_n)$ tend vers $0$.`, r`Les termes de la suite changent alternativement de signe.`, r`La suite $(u_n)$ est décroissante.`, r`La suite $(u_n)$ tend vers $-\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Puissance inverse d'une puissance`, prompt: r`On sait que $\left(\dfrac{3}{2}\right)^8=25{,}628\,906\,25$. En déduire une valeur approchée de $\left(\dfrac{2}{3}\right)^8$ arrondie au millième.`, type: "numeric", answer: { type: "numeric", value: 0.039, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Limites des termes de rangs pairs et impairs`, prompt: r`On considère la suite $(u_n)$ définie pour tout entier $n\ge0$ par $u_n=\left(-\dfrac{5}{4}\right)^n$. Que peut-on dire des suites extraites $(u_{2n})$ et $(u_{2n+1})$ ?`, type: "qcm", options: [r`$(u_{2n})$ tend vers $-\infty$ et $(u_{2n+1})$ tend vers $+\infty$.`, r`Les deux suites extraites tendent vers $0$.`, r`$(u_{2n})$ tend vers $+\infty$ et $(u_{2n+1})$ tend vers $-\infty$.`, r`Les deux suites extraites tendent vers $+\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Majorer une puissance par son inverse`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge0$ par $u_n=\left(\dfrac{3}{4}\right)^n$. On pose $v_n=\left(\dfrac{4}{3}\right)^n$, de sorte que $u_n=\dfrac{1}{v_n}$, et on admet que $v_n\ge1+\dfrac{n}{3}$ pour tout $n\ge0$. Déterminer le plus petit entier $n$ tel que cette minoration permette de garantir $u_n<\dfrac{1}{10}$.`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 3 },
    { title: r`Identifier les suites de limite nulle`, prompt: r`Parmi les suites suivantes, lesquelles ont pour limite $0$ ?`, type: "multi", options: [r`$u_n=0^n$ pour $n\ge1$`, r`$v_n=1^n$ pour $n\ge0$`, r`$w_n=\left(\dfrac{\sqrt{2}}{2}\right)^n$ pour $n\ge0$`, r`$t_n=\left(-\dfrac{1}{2}\right)^n$ pour $n\ge0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Différence des termes pour une raison négative`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge0$ par $u_n=\left(-\dfrac{2}{3}\right)^n$. En utilisant la relation $u_{n+1}-u_n=u_n(q-1)$ avec $q=-\dfrac{2}{3}$, exprimer $u_{n+1}-u_n$ en fonction de $n$, sous forme simplifiée.`, type: "expression", answer: { type: "expression", expected: "(-5/3)*(-2/3)^n", variable: "n" }, difficulty: 3 },
    { title: r`Ensemble des raisons donnant une limite finie`, prompt: r`Pour quelles valeurs du réel $q$ la suite $(q^n)_{n\ge1}$ admet-elle une limite finie ?`, type: "qcm", options: [r`$q\in[-1\,;\,1]$`, r`$q\in]-1\,;\,1]$`, r`$q\in[0\,;\,1]$`, r`$q\in]-1\,;\,1[$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Sens de variation et signe de la différence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout entier $n\ge0$ et tout réel $q$ lorsque les expressions ont un sens ?`, type: "multi", options: [r`Pour $q>1$, on a $q^{n+1}-q^n=q^n(q-1)>0$.`, r`Pour $0<q<1$, la suite $(q^n)$ est décroissante.`, r`Pour $0<q<1$, on a $q^{n+1}-q^n>0$.`, r`Une suite croissante dont tous les termes sont supérieurs à $2$ ne peut pas tendre vers $0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Appliquer la minoration avec une racine carrée`, prompt: r`On considère $q=\sqrt{2}=1+(\sqrt{2}-1)$. On admet que $q^n\ge1+n(\sqrt{2}-1)$ pour tout entier $n\ge0$. Déterminer le plus petit entier $n$ tel que cette minoration garantisse $q^n>100$.`, type: "numeric", answer: { type: "numeric", value: 240 }, difficulty: 4 },
    { title: r`Repérer une erreur sur une raison négative`, prompt: r`Un élève affirme : « Pour $q=-\dfrac{4}{3}$, comme $\left(\dfrac{4}{3}\right)^n$ tend vers $+\infty$, la suite $(q^n)$ tend vers $+\infty$. » Quelle proposition décrit correctement l'erreur commise et la véritable conclusion ?`, type: "qcm", options: [r`Aucune erreur : la suite $(q^n)$ tend vers $+\infty$.`, r`Il a oublié que $q<0$ : la suite $(q^n)$ tend vers $0$.`, r`Il a confondu $q^n$ avec $nq$ : la suite $(q^n)$ est constante.`, r`Il a négligé le facteur $(-1)^n$ : la suite n'a pas de limite, car $\lvert q^n\rvert$ tend vers $+\infty$ en alternant de signe.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Minorer la valeur absolue d'une puissance négative`, prompt: r`On considère la suite $(u_n)$ définie pour tout entier $n\ge0$ par $u_n=\left(-\dfrac{5}{3}\right)^n$. On admet que $\left(\dfrac{5}{3}\right)^n\ge1+\dfrac{2n}{3}$ pour tout $n\ge0$.
1. Justifier que $\lvert u_n\rvert\ge1+\dfrac{2n}{3}$ pour tout $n\ge0$.
2. Déterminer le plus petit entier pair $N$ tel que, pour tout $n\ge N$, cette minoration garantisse $\lvert u_n\rvert>100$.
3. Quel est alors le signe de $u_N$ ?`, type: "numeric", answer: { type: "numeric", value: 150 }, difficulty: 5 },
    { title: r`Étudier les termes de rang pair d'une raison négative`, prompt: r`On considère la suite $(u_n)$ définie pour tout entier $n\ge0$ par $u_n=q^n$, où $q$ est un réel tel que $-1<q<0$. On pose $v_n=u_{2n}=q^{2n}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$(v_n)$ est croissante et tend vers $1$.`, r`$(v_n)$ est décroissante, positive et tend vers $0$.`, r`$(v_n)$ change alternativement de signe et tend vers $0$.`, r`$(v_n)$ est constante et égale à $q^2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Seuil de divergence et suite inverse`, prompt: r`On considère les suites $(u_n)$ et $(v_n)$ définies pour tout entier $n\ge0$ par $u_n=\left(\dfrac{11}{10}\right)^n$ et $v_n=\left(\dfrac{10}{11}\right)^n$.
1. Montrer que $u_n\ge1+\dfrac{n}{10}$ pour tout $n\ge0$.
2. En déduire que $0<v_n\le\dfrac{1}{1+\frac{n}{10}}$.
3. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, la minoration de $u_n$ et la majoration de $v_n$ garantissent à la fois $u_n>500$ et $v_n<\dfrac{1}{500}$.`, type: "numeric", answer: { type: "numeric", value: 4991 }, difficulty: 6 },
    { title: r`Synthèse sur les puissances selon la raison`, prompt: r`Pour $q\in\mathbb{R}$, on note $(u_n)_{n\ge1}$ la suite de terme général $u_n=q^n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite $(u_n)$ tend vers $0$ si et seulement si $-1<q<1$.`, r`Les termes de $(u_n)$ changent alternativement de signe si et seulement si $q<0$.`, r`La suite $(u_n)$ n'a pas de limite si et seulement si $q\le-1$.`, r`Pour $-1<q<0$, la suite $(u_n)$ est décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-suites-limites-intuitives-s2": [
    { title: r`Reconnaître une suite qui tend vers plus l'infini`, prompt: r`Parmi les quatre suites suivantes, laquelle tend vers $+\infty$ ?`, type: "qcm", options: [r`$u_n=-n^2$`, r`$u_n=\sqrt{n}$`, r`$u_n=1-2n$`, r`$u_n=(-1)^n n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Seuil dépassé par une suite arithmétique`, prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=3$ et de raison $4$, définie pour tout $n\in\mathbb{N}$. Quel est le plus petit entier $n$ tel que $u_n>100$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Limite de sept moins deux puissance n`, prompt: r`Vrai ou faux : la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=7-2^n$ tend vers $-\infty$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Quatre suites face à la divergence`, prompt: r`Parmi les suites suivantes, lesquelles tendent vers $+\infty$ ?`, type: "multi", options: [r`$u_n=n^2+3n$`, r`$v_n=\sqrt{n}+5$`, r`$w_n=5-2n$`, r`$t_n=3\times2^n$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Suite linéaire perturbée par une oscillation`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=2n+5(-1)^n$. Que peut-on dire de $(u_n)$ ?`, type: "qcm", options: [r`Elle n'a pas de limite à cause des oscillations.`, r`Elle tend vers $-\infty$.`, r`Elle tend vers $+\infty$.`, r`Elle converge vers $0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Premier dépassement d'une suite oscillante`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge1$ par $u_n=2n+(-1)^n$. Quel est le plus petit entier $n$ tel que $u_n>20$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Seuil de dépassement exprimé en fonction du paramètre`, prompt: r`Soit $m$ un réel strictement positif. On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=n^2$. Pour que $u_n>m$, il suffit que $n$ soit strictement supérieur à un réel $S(m)$. Donner l'expression de $S(m)$ en fonction de $m$ (utiliser la lettre $m$ comme variable).`, type: "expression", answer: { type: "expression", expected: "sqrt(m)", variable: "m" }, difficulty: 2 },
    { title: r`Limite d'une suite croissante majorée`, prompt: r`Vrai ou faux : si une suite $(u_n)$ est croissante et majorée par $12$, alors sa limite peut être strictement supérieure à $12$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Suite décroissante non minorée`, prompt: r`Soit $(u_n)$ une suite décroissante qui n'est pas minorée. Que peut-on affirmer ?`, type: "qcm", options: [r`$(u_n)$ converge vers un réel.`, r`$(u_n)$ n'a pas de limite.`, r`$(u_n)$ tend vers $-\infty$.`, r`$(u_n)$ tend vers $+\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Analyser la suite n moins un puissance n`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge1$ par $u_n=n-(-1)^n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_1=2$`, r`$(u_n)$ est croissante.`, r`$(u_n)$ tend vers $+\infty$.`, r`$(u_n)$ n'a pas de limite car elle n'est pas monotone.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Seuil d'une suite racine carrée décalée`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=\sqrt{n}-10$. Quel est le plus petit entier $n$ tel que $u_n>5$ ?`, type: "numeric", answer: { type: "numeric", value: 226 }, difficulty: 3 },
    { title: r`Terme général d'une suite arithmétique divergente`, prompt: r`Soit $(u_n)$ une suite arithmétique de raison $7$ telle que $u_4=30$. Exprimer $u_n$ en fonction de $n$ (utiliser la lettre $n$ comme variable).`, type: "expression", answer: { type: "expression", expected: "7*n+2", variable: "n" }, difficulty: 3 },
    { title: r`Produit d'une oscillation par un terme linéaire`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=n\bigl(2+(-1)^n\bigr)$. Que peut-on dire de $(u_n)$ ?`, type: "qcm", options: [r`Elle tend vers $+\infty$.`, r`Elle converge vers $2$.`, r`Elle n'a pas de limite, car $(-1)^n$ oscille.`, r`Elle est croissante.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés d'une suite croissante majorée`, prompt: r`Soit $(u_n)$ une suite croissante et majorée par $5$, telle que $u_0=2$. Parmi les affirmations suivantes, lesquelles sont toujours vraies ?`, type: "multi", options: [r`$(u_n)$ converge vers un réel $\ell$ tel que $\ell\le5$.`, r`$(u_n)$ est bornée.`, r`$(u_n)$ tend vers $+\infty$.`, r`La limite de $(u_n)$ vaut nécessairement $5$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Trinôme et dépassement d'un grand seuil`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=n^2-10n+30$. Quel est le plus petit entier $n$ tel que $u_n>2026$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 4 },
    { title: r`Une suite non bornée sans limite`, prompt: r`Vrai ou faux : la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=(-1)^n\sqrt{n}$ est bornée. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Seuil définitif pour une suite oscillante`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=2n+5(-1)^n$. Quel est le plus petit entier $N$ tel que $u_n>100$ pour tout $n\ge N$ ?`, type: "numeric", answer: { type: "numeric", value: 52 }, difficulty: 5 },
    { title: r`Suite non bornée : quelles conséquences`, prompt: r`Soit $(u_n)$ une suite non bornée. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $(u_n)$ est croissante, alors elle tend vers $+\infty$.`, r`$(u_n)$ tend nécessairement vers $+\infty$ ou vers $-\infty$.`, r`Si $(u_n)$ est décroissante, alors elle tend vers $-\infty$.`, r`$(u_n)$ ne peut pas converger vers un réel.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Deux suites voisines : somme ou produit par une alternance`, prompt: r`On considère les suites définies pour tout $n\in\mathbb{N}$ par $u_n=3n+2(-1)^n$ et $v_n=(-1)^n(3n+2)$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$(u_n)$ et $(v_n)$ n'ont pas de limite.`, r`$(u_n)$ et $(v_n)$ tendent vers $+\infty$.`, r`$(u_n)$ n'a pas de limite et $(v_n)$ tend vers $+\infty$.`, r`$(u_n)$ tend vers $+\infty$ et $(v_n)$ n'a pas de limite.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Croissance d'une population de bactéries`, prompt: r`Dans un laboratoire, une population de bactéries est modélisée par $u_n=3\times2^n$, où $u_n$ est le nombre de millions de bactéries au bout de $n$ jours ($n\in\mathbb{N}$). 1. Justifier que $u_n$ tend vers $+\infty$. 2. Quel est le plus petit nombre de jours $n$ tel que la population dépasse $10\,000$ millions de bactéries ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 6 },
  ],
  "1re-suites-limites-intuitives-s3": [
    { title: r`Conjecturer une limite à partir d'une table de valeurs`, prompt: r`On considère la suite $(u_n)$ définie pour tout entier $n \ge 0$ par $u_n = 5 - \dfrac{4}{n+2}$. Un tableau de valeurs donne $u_{10} \approx 4{,}667$, $u_{100} \approx 4{,}961$, $u_{1\,000} \approx 4{,}996$ et $u_{10^6} \approx 4{,}999996$. Que peut-on conjecturer pour la limite de $(u_n)$ ?`, type: "qcm", options: [r`$0$`, r`$4$`, r`$+\infty$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Écart à une limite conjecturée`, prompt: r`Une suite $(u_n)$ prend les valeurs $u_{100} = 2{,}37$, $u_{1\,000} = 2{,}037$ et $u_{10\,000} = 2{,}0037$. Un élève conjecture que $\lim\limits_{n \to +\infty} u_n = 2$. Calculer $|u_{1\,000} - 2|$.`, type: "numeric", answer: { type: "numeric", value: 0.037 }, difficulty: 1 },
    { title: r`Décomposer une fraction pour conjecturer la limite`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 1$ par $u_n = \dfrac{4n+3}{n}$. Donner l'expression de $u_n$ sous la forme $a + \dfrac{b}{n}$, où $a$ et $b$ sont des constantes ; cette écriture permet de conjecturer la limite de $(u_n)$.`, type: "expression", answer: { type: "expression", expected: "4+3/n", variable: "n" }, difficulty: 1 },
    { title: r`Suite croissante et majorée`, prompt: r`Soit $(u_n)$ une suite croissante et majorée par $4$. Vrai ou faux : la suite $(u_n)$ converge. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Lire un nuage de points autour d'une droite`, prompt: r`Sur un graphique, on a représenté le nuage de points de coordonnées $(n\,;\,u_n)$ pour $n$ allant de $1$ à $50$. Quand $n$ augmente, les points s'approchent de la droite d'équation $y = 2{,}5$ : ils sont tantôt au-dessus, tantôt en dessous de cette droite, et l'écart à la droite devient de plus en plus petit. Que peut-on conjecturer ?`, type: "qcm", options: [r`La suite $(u_n)$ n'a pas de limite puisque ses termes oscillent autour de $2{,}5$.`, r`La suite $(u_n)$ converge vers $2{,}5$.`, r`La suite $(u_n)$ a pour limite $0$.`, r`La suite $(u_n)$ tend vers $+\infty$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer des termes proches pour conjecturer`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 0$ par $u_n = \dfrac{3n - 5}{n + 2}$. Calculer $u_{98}$ et $u_{998}$, puis conjecturer la limite de $(u_n)$ quand $n$ tend vers $+\infty$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Suites géométriques : lesquelles tendent vers plus l'infini`, prompt: r`Parmi les suites suivantes, lesquelles ont pour limite $+\infty$ quand $n$ tend vers $+\infty$ ?`, type: "multi", options: [r`$u_n = (1{,}03)^n$`, r`$v_n = (0{,}97)^n$`, r`$w_n = \left(\dfrac{5}{3}\right)^n$`, r`$t_n = (-1{,}2)^n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Le piège d'une table de valeurs trop courte`, prompt: r`Soit $(v_n)$ la suite définie pour tout entier $n \ge 0$ par $v_n = (1{,}02)^n$. Un tableau donne $v_{10} \approx 1{,}219$, $v_{20} \approx 1{,}486$ et $v_{30} \approx 1{,}811$. Un élève en déduit que $(v_n)$ converge vers un réel proche de $1{,}8$. Quelle conclusion est correcte ?`, type: "qcm", options: [r`La suite converge vers $2$ environ.`, r`La suite est croissante et majorée, donc elle converge.`, r`La suite tend vers $+\infty$, car $1{,}02 > 1$.`, r`La suite converge vers $1{,}8$ environ.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Trouver le rang où l'écart devient inférieur à un centième`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 0$ par $u_n = 3 - \dfrac{2}{n+1}$. On conjecture que $\lim\limits_{n \to +\infty} u_n = 3$. Quel est le plus petit entier $n$ tel que $|u_n - 3| \le 10^{-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 199 }, difficulty: 3 },
    { title: r`Décomposer une fraction rationnelle en trois termes`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 1$ par $u_n = \dfrac{5n^2 + 2n + 7}{n^2}$. Donner l'expression de $u_n$ sous la forme $a + \dfrac{b}{n} + \dfrac{c}{n^2}$, où $a$, $b$ et $c$ sont des constantes.`, type: "expression", answer: { type: "expression", expected: "5+2/n+7/n^2", variable: "n" }, difficulty: 3 },
    { title: r`Un majorant n'est pas forcément la limite`, prompt: r`Soit $(u_n)$ une suite croissante et majorée par $7$, telle que $u_{1\,000} = 6{,}999$. Peut-on affirmer que $\lim\limits_{n \to +\infty} u_n = 7$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les conjectures de convergence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Une suite croissante converge toujours.`, r`Une suite peut converger sans être monotone.`, r`Une suite bornée converge toujours.`, r`La suite $(u_n)$ définie par $u_n = \dfrac{1}{\sqrt{n}}$ pour $n \ge 1$ tend vers $0$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Reconnaître une suite géométrique cachée et franchir un seuil`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 0$ par $u_n = \dfrac{2^n + 5^n}{5^n}$. Après avoir transformé l'écriture de $u_n$, déterminer le plus petit entier $n$ tel que $u_n \le 1{,}001$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Convergence malgré des oscillations de part et d'autre de la limite`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 1$ par $u_n = \dfrac{2n + 3(-1)^n}{n}$. On donne $u_{10} = 2{,}3$, $u_{11} \approx 1{,}727$, $u_{100} = 2{,}03$ et $u_{101} \approx 1{,}970$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La suite $(u_n)$ converge vers le réel $2$.`, r`La suite $(u_n)$ n'a pas de limite, car ses termes changent de signe autour de $2$.`, r`La suite $(u_n)$ converge vers $2{,}3$.`, r`La suite $(u_n)$ tend vers $+\infty$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Exprimer l'écart à la limite conjecturée`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 0$ par $u_n = \dfrac{4n^2 + 3n + 2}{n^2 + 1}$. On note $\ell$ la limite conjecturée de $(u_n)$. Exprimer $u_n - \ell$ sous la forme d'une fraction simplifiée.`, type: "expression", answer: { type: "expression", expected: "(3*n-2)/(n^2+1)", variable: "n" }, difficulty: 4 },
    { title: r`Simplifier une différence de deux expressions`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 0$ par $u_n = \dfrac{n^2 + 3}{n+1} - n$. Après avoir simplifié $u_n$ et conjecturé sa limite $\ell$, déterminer le plus petit entier $n$ tel que $|u_n - \ell| \le 10^{-2}$.`, type: "numeric", answer: { type: "numeric", value: 399 }, difficulty: 4 },
    { title: r`Conjecturer la limite d'une somme de premiers entiers divisée par n au carré`, prompt: r`Pour tout entier $n \ge 1$, on pose $u_n = \dfrac{1 + 2 + \cdots + n}{n^2}$. Un tableau donne $u_{10} = 0{,}55$, $u_{100} = 0{,}505$ et $u_{1\,000} = 0{,}5005$. Quelle limite peut-on conjecturer pour $(u_n)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\dfrac{1}{2}$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Comparer deux puissances au numérateur et au dénominateur`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 0$ par $u_n = \dfrac{2^{n+1} + 3^n}{3^{n+1} + 2^n}$. On donne $u_5 \approx 0{,}403$, $u_{10} \approx 0{,}343$ et $u_{20} \approx 0{,}3335$. Après avoir transformé l'écriture de $u_n$, conjecturer la limite de $(u_n)$ quand $n$ tend vers $+\infty$.`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 5 },
    { title: r`Synthèse : limite, variations, minorant et seuil d'une suite oscillante`, prompt: r`Pour tout entier $n \ge 1$, on pose $u_n = 2 + \dfrac{3}{n} + \dfrac{(-1)^n}{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite $(u_n)$ a pour limite $2$.`, r`La suite $(u_n)$ est décroissante.`, r`Pour tout entier $n \ge 400$, on a $|u_n - 2| \le 10^{-2}$.`, r`La suite $(u_n)$ est minorée par $2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Synthèse : seuil respecté pour tous les rangs à partir d'un certain rang`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 0$ par $u_n = \dfrac{3n + 5(-1)^n}{n+2}$. On note $\ell$ la limite conjecturée de $(u_n)$. Déterminer le plus petit entier $n_0$ tel que, pour tout entier $n \ge n_0$, on ait $\lvert u_n - \ell \rvert \le 10^{-2}$.`, type: "numeric", answer: { type: "numeric", value: 1098 }, difficulty: 6 },
  ],
  "1re-suites-p8-s0": [
    { title: r`Première étape d'une modélisation`, prompt: r`Quelle est la première étape d'une démarche de modélisation d'un problème concret par une suite ?`, type: "qcm", options: [r`Résoudre immédiatement l'équation $u_{n+1}=u_n$ sans identifier la grandeur.`, r`Identifier la grandeur qui évolue et la noter $u_n$ avec un indice $n$ clair.`, r`Calculer d'abord la somme de tous les termes possibles avant même de commencer la modélisation.`, r`Donner directement la réponse sans écrire de relation.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Production du deuxième mois`, prompt: r`Une entreprise produit $300$ pièces le premier mois puis $40$ pièces de plus chaque mois. Quelle est sa production au deuxième mois ?`, type: "numeric", answer: { type: "numeric", value: 340 }, difficulty: 1 },
    { title: r`Situation initiale`, prompt: r`Dans un modèle où l'indice $n$ désigne les années, la valeur $u_0$ correspond-elle à la situation initiale ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Étapes de la démarche de modélisation`, prompt: r`Parmi les propositions suivantes sur une démarche de modélisation, lesquelles sont vraies ?`, type: "multi", options: [r`Donner une notation $u_n$ à la grandeur qui évolue.`, r`Écrire la relation de passage $u_{n+1}=f(u_n)$.`, r`Exprimer $u_n$ en fonction de $n$ pour répondre.`, r`Choisir l'indice $n$ au hasard sans lien avec l'étape considérée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Premier terme d'une suite arithmétique`, prompt: r`Une grandeur $u_n$ vérifie $u_0=12$ et $u_{n+1}=u_n+5$. Quelle est la valeur de $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 2 },
    { title: r`Reconnaître une suite arithmétique`, prompt: r`La relation $u_{n+1}=u_n+7$ décrit :`, type: "qcm", options: [r`Une suite arithmétique de raison $7$.`, r`Une suite géométrique de raison $7$.`, r`Une suite arithmétique de raison $0$.`, r`Une suite géométrique de raison $1{,}07$, car on ajoute $7\%$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Population après un an`, prompt: r`Une population de $1000$ habitants augmente de $2\%$ par an. On note $u_n$ la population après $n$ années. Quelle est la valeur de $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 1020 }, difficulty: 2 },
    { title: r`Relation correcte pour une hausse en pourcentage`, prompt: r`Une grandeur augmente de $t\%$ chaque étape. La relation $u_{n+1}=u_n+t$ est-elle correcte ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Reconnaître arithmétique ou géométrique`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_{n+1}=u_n+3$ : arithmétique de raison $3$.`, r`$u_{n+1}=1{,}05u_n$ : géométrique de raison $1{,}05$.`, r`$u_{n+1}=u_n-20$ : arithmétique de raison $-20$.`, r`$u_{n+1}=u_n^2$ : géométrique de raison $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Production du douzième mois`, prompt: r`Une entreprise produit $200$ pièces le mois $0$, puis $30$ pièces de plus chaque mois. Sa production du mois $n$ est $u_n=200+30n$. Quelle est la production du mois $n=11$ ?`, type: "numeric", answer: { type: "numeric", value: 530 }, difficulty: 3 },
    { title: r`Production annuelle totale`, prompt: r`Chaque mois, une entreprise produit $150$ pièces le premier mois, puis sa production augmente de $25$ pièces par mois pendant un an. La production du mois $n$, pour $n=0$ à $11$, est $u_n=150+25n$. Quelle est la production annuelle totale ?`, type: "numeric", answer: { type: "numeric", value: 3450 }, difficulty: 3 },
    { title: r`Expression de la production mensuelle`, prompt: r`Une usine produit $500$ pièces le mois $0$ et sa production augmente de $4\%$ par mois. Quelle expression donne la production du mois $n$ ?`, type: "qcm", options: [r`$500+4n$, car on ajoute $4$ pièces par mois.`, r`$500\times0{,}04^n$`, r`$500\times1{,}4^n$, car $4\%$ devient $1{,}4$.`, r`$500\times1{,}04^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intérêts composés la première année`, prompt: r`On place $2000$ € à $5\%$ par an à intérêts composés. Après un an, le capital est-il égal à $2000+5=2005$ € ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Modélisations par suites`, prompt: r`Parmi les propositions suivantes sur les modèles par suites, lesquelles sont vraies ?`, type: "multi", options: [r`Intérêts composés au taux de $3\%$ : $C_{n+1}=1{,}03\,C_n$.`, r`Amortissement de $15\%$ : $V_{n+1}=0{,}85\,V_n$.`, r`Une hausse de $10\%$ suivie d'une baisse de $10\%$ ne redonne pas la valeur initiale.`, r`Une hausse de $t\%$ correspond à une multiplication par $\frac{t}{100}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur d'un matériel après deux ans`, prompt: r`Un matériel vaut $12000$ € et se déprécie de $15\%$ par an. Quelle est sa valeur après $2$ ans ?`, type: "numeric", answer: { type: "numeric", value: 8670 }, difficulty: 4 },
    { title: r`Franchissement d'un seuil de population`, prompt: r`Une population de $1000$ habitants augmente de $2\%$ par an : $u_n=1000\times1{,}02^n$. On donne $1{,}02^{20}\approx1{,}4859$ et $1{,}02^{21}\approx1{,}5157$. Au bout de combien d'années la population dépasse-t-elle $1500$ habitants ?`, type: "qcm", options: [r`20 ans, car $1{,}02^{20}\approx1{,}4859$ est proche de $1{,}5$.`, r`10 ans, car $1{,}02^{10}\approx1{,}2190$.`, r`21 ans`, r`30 ans, car il faut laisser à la population le temps de doubler.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Intérêts simples contre intérêts composés`, prompt: r`On place $1000$ € soit à intérêts simples ($50$ € par an), soit à intérêts composés à $4\%$ par an. Après $10$ ans, quel placement est le plus avantageux et avec quels capitaux ?`, type: "qcm", options: [r`Le placement composé, avec environ $1480{,}24$ € contre $1500$ €.`, r`Le placement simple, avec $1500$ € contre environ $1480{,}24$ €.`, r`Les deux placements donnent exactement le même capital.`, r`Le placement simple, avec $2000$ € contre environ $1480{,}24$ € pour le placement composé.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Confondre terme et somme annuelle`, prompt: r`Pour la production $u_n=150+25n$ sur $12$ mois ($n=0$ à $11$), la production annuelle totale est-elle égale à $u_{11}=425$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur la modélisation`, prompt: r`Parmi les propositions suivantes sur la démarche de modélisation, lesquelles sont vraies ?`, type: "multi", options: [r`Pour une somme cumulée, il faut additionner les termes et non prendre le dernier.`, r`Les intérêts gagnés sont $C_n-C_0$ et non $C_n$.`, r`Avant de conclure, on vérifie l'unité et l'ordre de grandeur du résultat.`, r`Pour un seuil à atteindre, il suffit toujours de calculer $u_1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Production annuelle totale d'une entreprise`, prompt: r`Chaque mois, une entreprise produit $250$ pièces le premier mois, puis $40$ pièces de plus par mois pendant un an. Quelle est la production annuelle totale ?`, type: "numeric", answer: { type: "numeric", value: 5640 }, difficulty: 6 },
  ],
  "1re-suites-p8-s1": [
    { title: r`Coefficient d'une hausse de vingt pour cent`, prompt: r`Augmenter un prix de $20\%$ revient à le multiplier par :`, type: "qcm", options: [r`$0{,}2$`, r`$1{,}2$`, r`$0{,}8$`, r`$20$, car on multiplie par le taux lui-même.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Prix après une hausse de vingt-cinq pour cent`, prompt: r`Un article coûte $80$ €. Son prix augmente de $25\%$. Quel est son nouveau prix en euros ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 1 },
    { title: r`Coefficient d'une hausse de dix pour cent`, prompt: r`Augmenter une grandeur de $10\%$ revient-il à la multiplier par $1{,}1$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Règles des coefficients multiplicateurs`, prompt: r`Parmi les propositions suivantes sur les pourcentages, lesquelles sont vraies ?`, type: "multi", options: [r`Augmenter de $t\%$ : multiplier par $1+\frac{t}{100}$.`, r`Diminuer de $t\%$ : multiplier par $1-\frac{t}{100}$.`, r`Une baisse de $25\%$ correspond à une multiplication par $0{,}75$.`, r`Augmenter de $5\%$ revient à multiplier par $0{,}05$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Prix après une baisse de trente pour cent`, prompt: r`Un article coûte $200$ €. Son prix diminue de $30\%$. Quel est son nouveau prix en euros ?`, type: "numeric", answer: { type: "numeric", value: 140 }, difficulty: 2 },
    { title: r`Hausse puis baisse du même taux`, prompt: r`Une hausse de $10\%$ suivie d'une baisse de $10\%$ :`, type: "qcm", options: [r`Ramène au prix initial, car la hausse et la baisse se compensent.`, r`Donne $99\%$ du prix initial.`, r`Donne $101\%$ du prix initial, soit une légère hausse.`, r`Augmente le prix de $1\%$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Deux hausses successives de dix pour cent`, prompt: r`Un article coûte $250$ €. Son prix subit deux hausses successives de $10\%$. Quel est son prix final en euros ?`, type: "numeric", answer: { type: "numeric", value: 302.5 }, difficulty: 2 },
    { title: r`Hausse et baisse de vingt pour cent`, prompt: r`Une hausse de $20\%$ suivie d'une baisse de $20\%$ ramène-t-elle au prix initial ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Enchaînement de coefficients multiplicateurs`, prompt: r`Parmi les propositions suivantes sur les évolutions en pourcentage, lesquelles sont vraies ?`, type: "multi", options: [r`Deux hausses successives de $10\%$ donnent un coefficient global de $1{,}21$.`, r`Une hausse de $50\%$ suivie d'une baisse de $50\%$ donne un coefficient global de $0{,}75$.`, r`Une baisse de $20\%$ suivie d'une hausse de $25\%$ redonne la valeur initiale.`, r`Une hausse de $10\%$, puis une baisse de $10\%$, puis une hausse de $10\%$ donnent un coefficient global de $1{,}1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient global après hausse et baisse de huit pour cent`, prompt: r`Une grandeur augmente de $8\%$ puis diminue de $8\%$. Quel est le coefficient multiplicateur global ?`, type: "numeric", answer: { type: "numeric", value: 0.9936 }, difficulty: 3 },
    { title: r`Capital après dix ans à intérêts composés`, prompt: r`On place $5000$ € à $3\%$ par an à intérêts composés. Quel est le capital après $10$ ans, arrondi au centime d'euro ?`, type: "numeric", answer: { type: "numeric", value: 6719.58 }, difficulty: 3 },
    { title: r`Coefficient global d'une hausse puis d'une baisse`, prompt: r`Une grandeur augmente de $t\%$, puis diminue de $t\%$. Quel est le coefficient multiplicateur global ?`, type: "qcm", options: [r`$1-\left(\frac{t}{100}\right)^2$`, r`$1+\frac{t}{100}-\frac{t}{100}$`, r`$1-\frac{2t}{100}$`, r`$\left(1+\frac{t}{100}\right)^2$, car les deux pourcentages s'ajoutent dans le coefficient multiplicateur global.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Hausse puis baisse de cinquante pour cent`, prompt: r`Après une hausse de $50\%$ suivie d'une baisse de $50\%$, la grandeur retrouve-t-elle sa valeur initiale ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Intérêts composés sur dix ans`, prompt: r`Parmi les propositions suivantes sur un placement de $5000$ € à $3\%$ par an à intérêts composés, lesquelles sont vraies ?`, type: "multi", options: [r`Chaque année, le capital est multiplié par $1{,}03$.`, r`Après $10$ ans, le capital vaut $5000\times1{,}03^{10}$ euros.`, r`Les intérêts gagnés en $10$ ans sont $C_{10}-5000$, où $C_{10}$ est le capital final.`, r`Les intérêts gagnés en $10$ ans sont exactement $5000\times1{,}03^{10}$ euros.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur d'un matériel après trois ans`, prompt: r`Un matériel vaut $12000$ € et se déprécie de $15\%$ par an. Quelle est sa valeur après $3$ ans, arrondie à l'euro ?`, type: "numeric", answer: { type: "numeric", value: 7370 }, difficulty: 4 },
    { title: r`Baisse nécessaire pour compenser une hausse`, prompt: r`Le prix d'un article augmente de $25\%$. De quel pourcentage doit-il diminuer pour revenir à son prix initial ?`, type: "qcm", options: [r`$25\%$`, r`$20\%$`, r`$15\%$`, r`$80\%$, car il faut retrancher le quart du prix augmenté.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Doubler un capital à intérêts composés`, prompt: r`On place $2000$ € à $5\%$ par an à intérêts composés. On donne $1{,}05^{14}\approx1{,}9799$ et $1{,}05^{15}\approx2{,}0789$. Au bout de combien d'années le capital dépasse-t-il $4000$ € ?`, type: "qcm", options: [r`14 ans, car $1{,}05^{14}$ est proche de $2$.`, r`10 ans, car une hausse de $5\%$ par an donne $50\%$ en dix ans.`, r`15 ans`, r`20 ans, car il faut attendre que le capital double largement avant de dépasser le seuil.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Deux hausses de dix pour cent`, prompt: r`Une grandeur subit deux hausses successives de $10\%$. Le coefficient multiplicateur global vaut-il $1{,}2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur les pourcentages`, prompt: r`Parmi les propositions suivantes sur les pourcentages et coefficients multiplicateurs, lesquelles sont vraies ?`, type: "multi", options: [r`Un coefficient multiplicateur supérieur à $1$ correspond à une hausse.`, r`Deux évolutions successives se composent en multipliant leurs coefficients multiplicateurs.`, r`Une baisse qui compense une hausse de $t\%$ n'a pas le même taux que cette hausse.`, r`Une hausse de $20\%$ suivie d'une baisse de $20\%$ redonne le prix initial.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver le prix initial`, prompt: r`Après une hausse de $20\%$ puis une baisse de $15\%$, un article coûte $306$ €. Quel était son prix initial en euros ?`, type: "numeric", answer: { type: "numeric", value: 300 }, difficulty: 6 },
  ],
  "1re-suites-p9-s0": [
    { title: r`Reconnaître une suite croissante`, prompt: r`Parmi ces phrases, laquelle décrit correctement la suite $(u_n)$ définie pour tout $n\ge0$ par $u_n=2n+1$ ?`, type: "qcm", options: [r`La suite $(u_n)$ est décroissante, car le coefficient $2$ est positif devant $n$.`, r`La suite $(u_n)$ est croissante.`, r`La suite $(u_n)$ est constante, car l'expression $2n+1$ ne dépend pas du rang $n$.`, r`La suite $(u_n)$ est géométrique de raison $2$, car on multiplie par $2$ à chaque rang.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de termes d'une somme`, prompt: r`Combien de termes comporte la somme $\sum_{k=3}^{10}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Terme initial et expression du terme général`, prompt: r`On définit une suite par $u_0=0$ et $u_{n+1}=u_n+1$ pour tout $n\ge0$. A-t-on $u_n=n+1$ pour tout $n\ge0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Erreurs fréquentes sur les suites`, prompt: r`Parmi les erreurs suivantes sur les suites, lesquelles faut-il éviter ?`, type: "multi", options: [r`Confondre le rang $n$ et la valeur du terme $u_n$.`, r`Écrire $u_{n+1}=u_n+1$ avec $u_0=0$ et croire que cela donne $u_n=n+1$.`, r`Oublier le terme initial $u_0$ dans le calcul de $u_n$.`, r`Compter les termes de $u_p$ à $u_n$ en écrivant $n-p+1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Nombre de termes de u zéro à u sept`, prompt: r`Combien de termes comporte la somme $u_0+u_1+\cdots+u_7$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Somme géométrique lorsque q vaut un`, prompt: r`Pour $q=1$, que vaut la somme $u_0+u_1+\cdots+u_n$ d'une suite géométrique de raison $q$ ?`, type: "qcm", options: [r`$(n+1)u_0$`, r`$nu_0$, car on compte $n$ termes entre $u_0$ et $u_n$ dans la somme.`, r`$\frac{1-1^{n+1}}{1-1}u_0$, qui donne $0$ après simplification.`, r`$u_0$, car tous les termes sont égaux à $u_0$ et seul le premier compte dans le total.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme des premières puissances de deux`, prompt: r`Quelle est la valeur de la somme $\sum_{k=0}^{2}2^k$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Coefficient d'une hausse de cinq pour cent`, prompt: r`Une hausse de $5\%$ correspond-elle à une multiplication par $0{,}05$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Formules de somme géométrique`, prompt: r`Parmi les formules suivantes pour la somme des termes d'une suite géométrique, lesquelles sont correctes ?`, type: "multi", options: [r`$u_0\frac{1-q^{n+1}}{1-q}$ pour $q\ne1$.`, r`$u_0\frac{1-q^n}{1-q}$ pour la somme $u_0+\cdots+u_{n-1}$ si $q\ne1$.`, r`$(n+1)u_0$ si $q=1$.`, r`$u_0\frac{1-q^{n+1}}{1-q}$ pour $q=1$, en remplaçant $q$ par $1$ dans la fraction.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme de quatre termes d'une suite géométrique`, prompt: r`On considère la suite géométrique de premier terme $u_0=3$ et de raison $q=2$. Quelle est la valeur de $u_0+u_1+u_2+u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 3 },
    { title: r`Somme des quatre premiers termes d'une suite géométrique`, prompt: r`Une suite géométrique a pour premier terme $u_0=16$ et pour raison $q=\frac12$. Quelle est la valeur de $u_0+u_1+u_2+u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`Négation d'une inégalité pour tout rang`, prompt: r`Quelle est la négation de l'affirmation « pour tout entier $n$, $u_{n+1}\ge u_n$ » ?`, type: "qcm", options: [r`Pour tout entier $n$, $u_{n+1}<u_n$, car la négation inverse l'inégalité sur tous les rangs.`, r`Il existe au moins un entier $n$ tel que $u_{n+1}\le u_n$.`, r`Il existe au moins un entier $n$ tel que $u_{n+1}<u_n$.`, r`Pour tout entier $n$, $u_{n+1}\le u_n$, car on remplace simplement le symbole par son opposé.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Majoration de la suite un moins un puissance n`, prompt: r`La suite définie par $u_n=(-1)^n$ pour $n\ge0$ est-elle majorée par $1$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Pièges classiques sur les suites`, prompt: r`Parmi les propositions suivantes sur les pièges classiques des suites, lesquelles sont vraies ?`, type: "multi", options: [r`Dans la formule de la somme géométrique, le cas $q=1$ doit être traité à part.`, r`Pour une suite à termes strictement positifs, diviser une inégalité par $u_n$ conserve le sens.`, r`La négation de « pour tout $n$, $u_n\ge0$ » est « il existe un $n$ tel que $u_n<0$ ».`, r`Une suite majorée est nécessairement croissante, car elle reste sous son majorant.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Seuil dépassé par une suite`, prompt: r`On considère la suite définie pour $n\ge0$ par $u_n=2-\frac{1}{n+1}$. Quel est le plus petit entier $n$ tel que $u_n>1{,}9$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Majorant atteint ou non`, prompt: r`La suite définie par $u_n=2-\frac{1}{n+1}$ est majorée par $2$. L'affirmation « $2$ est le maximum de la suite » est-elle vraie ?`, type: "qcm", options: [r`Oui, car $2$ est un majorant de la suite et tout majorant d'une suite est nécessairement atteint comme maximum.`, r`Oui, car $u_n$ s'approche de $2$ lorsque $n$ devient très grand.`, r`Non, car la suite n'est pas croissante et n'admet alors aucun majorant.`, r`Non, car $u_n<2$ pour tout $n$ : la valeur $2$ n'est jamais atteinte.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Affirmation vraie sur les suites`, prompt: r`Parmi les affirmations suivantes sur les suites, laquelle est vraie ?`, type: "qcm", options: [r`Toute suite majorée est convergente, car elle ne peut pas dépasser son majorant.`, r`La suite définie par $u_n=(-1)^n$ est majorée et divergente.`, r`Toute suite croissante est majorée, car elle finit par se stabiliser au-delà d'un certain rang.`, r`Une suite qui n'est pas croissante est forcément décroissante, car il n'existe que deux sens de variation.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Maximum de deux moins un sur n plus un`, prompt: r`La suite définie par $u_n=2-\frac{1}{n+1}$ pour $n\ge0$ admet-elle $2$ comme maximum ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur les erreurs et les pièges`, prompt: r`Parmi les propositions suivantes sur les suites, lesquelles sont vraies ?`, type: "multi", options: [r`Le nombre de termes de $u_p+u_{p+1}+\cdots+u_n$ est $n-p+1$.`, r`Un majorant d'une suite n'est pas forcément atteint par un terme de la suite.`, r`La suite définie par $u_n=(-1)^n$ est majorée mais elle ne converge pas.`, r`La négation de « pour tout $n$, $u_n\ge0$ » est « pour tout $n$, $u_n<0$ ».`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme de six termes d'une suite géométrique`, prompt: r`Une suite géométrique a pour premier terme $u_0=3$ et pour raison $q=\frac12$. Quelle est la valeur exacte de $u_0+u_1+\cdots+u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 5.90625 }, difficulty: 6 },
  ],
  "1re-suites-p10-s0": [
    { title: r`Premier terme d'une suite arithmético-géométrique`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=2u_n+3$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Point fixe`, prompt: r`Quel est le point fixe $\ell$ de la relation $u_{n+1}=3u_n+4$, c'est-à-dire le réel vérifiant $\ell=3\ell+4$ ?`, type: "qcm", options: [r`$2$`, r`$-2$`, r`$4$`, r`$-4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`La suite est-elle géométrique ?`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=2u_n+3$. Cette suite est-elle géométrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Point fixe avec $a=\frac12$`, prompt: r`Quel est le point fixe $\ell$ de la relation $u_{n+1}=\frac12 u_n+3$, c'est-à-dire le réel vérifiant $\ell=\frac12\ell+3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Nature de la suite auxiliaire`, prompt: r`Soit $\ell$ le point fixe de $u_{n+1}=a u_n+b$ avec $a\ne 1$, et $v_n=u_n-\ell$. La suite $(v_n)$ est :`, type: "qcm", options: [r`arithmétique de raison $a$`, r`géométrique de raison $a$`, r`constante`, r`géométrique de raison $\ell$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Suite constante égale au point fixe`, prompt: r`On considère la suite définie par $u_0=2$ et $u_{n+1}=3u_n-4$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Forme explicite`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=2u_n+1$ pour tout $n\in\mathbb{N}$. Quelle est son expression explicite ?`, type: "qcm", options: [r`$u_n=2^n-1$`, r`$u_n=2^n+1$`, r`$u_n=2^{n+1}-1$`, r`$u_n=-2^n+1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Constance d'une suite`, prompt: r`La suite définie par $u_0=2$ et $u_{n+1}=3u_n-4$ pour tout $n\in\mathbb{N}$ est-elle constante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître les bonnes formules`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=2u_n+3$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`le point fixe est $\ell=-3$`, r`la suite $(u_n+3)$ est géométrique de raison $2$`, r`$u_n=2^{n+2}-3$`, r`$u_n=-3+2^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calcul d'un terme`, prompt: r`On considère la suite définie par $u_0=5$ et $u_{n+1}=\frac12 u_n+2$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 4.125 }, difficulty: 3 },
    { title: r`Terme d'indice $4$`, prompt: r`On considère la suite définie par $u_0=3$ et $u_{n+1}=2u_n-1$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 33 }, difficulty: 3 },
    { title: r`Expression explicite avec point fixe négatif`, prompt: r`On considère la suite définie par $u_0=2$ et $u_{n+1}=3u_n+1$ pour tout $n\in\mathbb{N}$. Quelle est son expression explicite ?`, type: "qcm", options: [r`$u_n=\frac{5\times 3^n+1}{2}$`, r`$u_n=\frac{3^n-1}{2}$`, r`$u_n=\frac{5\times 3^n-1}{2}$`, r`$u_n=\frac{5\times 3^n-1}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Variation d'une suite`, prompt: r`On considère la suite définie par $u_0=4$ et $u_{n+1}=\frac12 u_n+3$ pour tout $n\in\mathbb{N}$. Cette suite est-elle croissante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Point fixe égal au terme initial`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=3u_n-2$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`le point fixe vaut $\ell=1$`, r`la suite $(u_n)$ est constante égale à $1$`, r`$v_n=u_n-1$ est nulle pour tout $n$`, r`$u_n=1+3^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Terme d'une suite croissante`, prompt: r`On considère la suite définie par $u_0=2$ et $u_{n+1}=3u_n+2$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 4 },
    { title: r`Synthèse sur une suite arithmético-géométrique`, prompt: r`On considère la suite définie par $u_0=5$ et $u_{n+1}=2u_n-3$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`le point fixe est $\ell=3$`, r`$u_n=3+2^{n+1}$`, r`$u_1=7$`, r`la suite $(u_n-3)$ est géométrique de raison $3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Seuil d'une suite convergente`, prompt: r`On considère la suite définie par $u_0=4$ et $u_{n+1}=\frac12 u_n+1$ pour tout $n\in\mathbb{N}$. Quel est le plus petit entier $n$ tel que $u_n\le 2{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Suite auxiliaire géométrique`, prompt: r`On considère la suite définie par $u_0=2$ et $u_{n+1}=3u_n+1$ pour tout $n\in\mathbb{N}$. La suite $(v_n)$ définie par $v_n=u_n+\frac12$ est :`, type: "qcm", options: [r`géométrique de raison $\frac12$`, r`géométrique de raison $3$ et de premier terme $\frac52$`, r`arithmétique de raison $3$`, r`constante`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Majoration par le point fixe`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=\frac12 u_n+1$ pour tout $n\in\mathbb{N}$. Cette suite est-elle majorée par $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Premier dépassement d'un seuil`, prompt: r`On considère la suite définie par $u_0=3$ et $u_{n+1}=2u_n-1$ pour tout $n\in\mathbb{N}$. Quel est le plus petit entier $n$ tel que $u_n>100$ ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$7$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-suites-p10-s1": [
    { title: r`Limite d'une suite décalée`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\ge 1$ par $u_n=5-\frac{1}{n}$. Quelle est la limite de $(u_n)$ quand $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Définition de la convergence`, prompt: r`Parmi les formulations suivantes, laquelle traduit « la suite $(u_n)$ converge vers $\ell$ » ?`, type: "qcm", options: [r`il existe $\varepsilon>0$ tel que pour tout $N\in\mathbb{N}$ et tout $n\ge N$, $|u_n-\ell|\le\varepsilon$`, r`pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que pour tout $n\ge N$, $|u_n-\ell|\le\varepsilon$`, r`pour tout $N\in\mathbb{N}$, il existe $\varepsilon>0$ tel que pour tout $n\ge N$, $|u_n-\ell|\le\varepsilon$`, r`il existe $N\in\mathbb{N}$ tel que pour tout $\varepsilon>0$ et tout $n\ge N$, $|u_n-\ell|\le\varepsilon$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Suite alternée et convergence`, prompt: r`La suite définie par $u_n=(-1)^n$ pour tout $n\in\mathbb{N}$ converge-t-elle vers un réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Limite d'une suite géométrique de raison $\frac12$`, prompt: r`On considère la suite définie par $u_n=\left(\frac12\right)^n$ pour tout $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite d'une suite géométrique de raison $\frac34$`, prompt: r`La suite définie par $u_n=\left(\frac34\right)^n$ pour tout $n\in\mathbb{N}$ converge vers :`, type: "qcm", options: [r`$0$`, r`$\frac34$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite d'une fraction rationnelle`, prompt: r`On considère la suite définie pour tout $n\in\mathbb{N}$ par $u_n=\frac{2n+1}{n+1}$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Reconnaître une suite sans limite finie`, prompt: r`Parmi les suites suivantes, laquelle n'a pas de limite finie ?`, type: "qcm", options: [r`$u_n=\left(\frac13\right)^n$`, r`$u_n=\left(\frac56\right)^n$`, r`$u_n=5$`, r`$u_n=(-2)^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Convergence d'une suite constante`, prompt: r`La suite constante définie par $u_n=4$ pour tout $n\in\mathbb{N}$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Suites tendant vers $0$`, prompt: r`Parmi les suites suivantes, cocher toutes celles qui convergent vers $0$.`, type: "multi", options: [r`$u_n=\left(\frac13\right)^n$`, r`$u_n=\left(\frac23\right)^n$`, r`$u_n=\left(-\frac12\right)^n$`, r`$u_n=\left(\frac43\right)^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Seuil pour la suite harmonique`, prompt: r`Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, on ait $\left|\frac{1}{n}-0\right|\le 10^{-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 3 },
    { title: r`Limite d'une autre fraction rationnelle`, prompt: r`On considère la suite définie pour tout $n\in\mathbb{N}$ par $u_n=\frac{3n+2}{n+1}$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Théorème de la limite monotone`, prompt: r`Quel énoncé correspond au théorème de la limite monotone admis dans le cours ?`, type: "qcm", options: [r`toute suite croissante converge vers un réel`, r`toute suite majorée converge vers un réel`, r`toute suite croissante et majorée converge vers un réel`, r`toute suite croissante et minorée converge vers un réel`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Suite alternée atténuée`, prompt: r`La suite définie pour $n\ge 1$ par $u_n=1+\frac{(-1)^n}{n}$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Suites divergentes`, prompt: r`Cocher toutes les suites qui n'ont pas de limite finie.`, type: "multi", options: [r`$u_n=(-1)^n$`, r`$u_n=2^n$`, r`$u_n=(-2)^n$`, r`$u_n=\left(\frac12\right)^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des entiers sur $n^2$`, prompt: r`On pose $u_n=\frac{1+2+\cdots+n}{n^2}$ pour tout $n\ge 1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Limite d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=\frac{u_n+2}{2}$ pour tout $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Suite alternée divisée par $n$`, prompt: r`On considère la suite définie pour $n\ge 1$ par $u_n=\frac{(-1)^n}{n}$. Que peut-on affirmer ?`, type: "qcm", options: [r`elle converge vers $0$`, r`elle converge vers $1$`, r`elle diverge vers $+\infty$`, r`elle n'a pas de limite à cause de l'alternance des signes`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Suite croissante non majorée`, prompt: r`Une suite $(u_n)$ croissante, c'est-à-dire telle que $u_{n+1}\ge u_n$ pour tout $n$, et non majorée peut-elle converger vers un réel fini ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Convergence des suites géométriques`, prompt: r`Soit $q$ un réel. Cocher les valeurs de $q$ pour lesquelles la suite $(q^n)$ converge.`, type: "multi", options: [r`$q=\frac12$`, r`$q=-\frac12$`, r`$q=1$`, r`$q=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite d'une somme géométrique`, prompt: r`Pour tout $n\in\mathbb{N}$, on pose $S_n=\sum_{k=0}^{n}\left(\frac12\right)^k$. Quelle est la limite de $(S_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-suites-p10-s3": [
    { title: r`Somme de puissances de $2$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{2}2^k$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Formule de la somme géométrique`, prompt: r`Pour $q\ne 1$, quelle formule donne $\sum_{k=0}^{n}q^k$ ?`, type: "qcm", options: [r`$\frac{1-q^{n}}{1-q}$`, r`$\frac{1-q^{n+1}}{1+q}$`, r`$\frac{1-q^{n+1}}{1-q}$`, r`$\frac{1-q^{n}}{1+q}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme d'une suite constante`, prompt: r`Pour la suite constante définie par $u_k=4$, a-t-on $\sum_{k=0}^{n}u_k=4(n+1)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Constante sommée`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{4}3$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Somme des premières puissances de $2$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{3}2^k$ ?`, type: "qcm", options: [r`$15$`, r`$16$`, r`$8$`, r`$14$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Début de l'exemple du cours`, prompt: r`On considère la suite définie par $u_k=2^{k+2}-3$. Quelle est la valeur de $\sum_{k=0}^{2}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 2 },
    { title: r`Formule générale de la somme`, prompt: r`Pour une suite $u_n=\ell+(u_0-\ell)a^n$ avec $a\ne 1$, quelle est la formule de $\sum_{k=0}^{n}u_k$ ?`, type: "qcm", options: [r`$(n+1)\ell+(u_0-\ell)\frac{1-a^{n}}{1-a}$`, r`$(n+1)\ell+(u_0-\ell)\frac{1-a^{n+1}}{1-a}$`, r`$(n+1)\ell+(u_0-\ell)\frac{1-a^{n+1}}{1+a}$`, r`$n\ell+(u_0-\ell)\frac{1-a^{n+1}}{1-a}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Vérification de la formule du cours`, prompt: r`Pour $u_k=2^{k+2}-3$, la somme $\sum_{k=0}^{n}u_k$ vaut-elle $4(2^{n+1}-1)-3(n+1)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Sommes de puissances de $2$`, prompt: r`Parmi les égalités suivantes, cocher celles qui sont vraies.`, type: "multi", options: [r`$\sum_{k=0}^{2}2^k=7$`, r`$\sum_{k=0}^{3}2^k=15$`, r`$\sum_{k=0}^{4}2^k=31$`, r`$\sum_{k=0}^{4}2^k=32$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme des impairs`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{4}(2k+1)$ ?`, type: "qcm", options: [r`$20$`, r`$24$`, r`$30$`, r`$25$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme d'une suite arithmético-géométrique`, prompt: r`On considère la suite définie par $u_0=5$ et $u_{n+1}=2u_n-3$. Quelle est la valeur de $\sum_{k=0}^{3}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 42 }, difficulty: 3 },
    { title: r`Expression de la somme par point fixe`, prompt: r`On considère la suite définie par $u_0=5$ et $u_{n+1}=2u_n-3$. Quelle expression donne $\sum_{k=0}^{n}u_k$ ?`, type: "qcm", options: [r`$3(n+1)+2^{n+1}-1$`, r`$3(n+1)+2^{n+2}-2$`, r`$3(n+1)+2^{n+2}-1$`, r`$3(n+1)+2^{n+1}+2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Cas de la raison $1$`, prompt: r`La somme des termes d'une suite géométrique de raison $q=1$ s'obtient-elle avec la formule $\frac{1-q^{n+1}}{1-q}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Sommes partielles de l'exemple`, prompt: r`Pour $u_k=2^{k+2}-3$, cocher les égalités vraies.`, type: "multi", options: [r`$\sum_{k=0}^{1}u_k=6$`, r`$\sum_{k=0}^{2}u_k=19$`, r`$\sum_{k=0}^{3}u_k=48$`, r`$\sum_{k=0}^{3}u_k=47$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme jusqu'au rang $4$`, prompt: r`On considère la suite définie par $u_k=2^{k+2}-3$. Quelle est la valeur de $\sum_{k=0}^{4}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 109 }, difficulty: 4 },
    { title: r`Raison négative`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=-\frac12 u_n+3$. Quelle est la valeur de $\sum_{k=0}^{3}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 7.375 }, difficulty: 4 },
    { title: r`Croissance de la somme`, prompt: r`Soit $S_n=\sum_{k=0}^{n}\left(2^{k+2}-3\right)$. Quelle est la limite de $\frac{S_n}{2^n}$ ?`, type: "qcm", options: [r`$0$`, r`$4$`, r`$8$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Majoration d'une somme géométrique`, prompt: r`Pour $n\in\mathbb{N}$, on pose $S_n=\sum_{k=0}^{n}\left(\frac12\right)^k$. La suite $(S_n)$ est-elle majorée par $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur une somme`, prompt: r`Pour $n\in\mathbb{N}$, on pose $S_n=\sum_{k=0}^{n}\left(3+2^{k+1}\right)$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$S_0=5$`, r`$S_1=12$`, r`$S_n=3(n+1)+2^{n+2}-2$`, r`$S_n=3(n+1)+2^{n+1}-2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme de six termes`, prompt: r`On considère la suite définie par $u_0=2$ et $u_{n+1}=3u_n-2$. Quelle est la valeur de $\sum_{k=0}^{5}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 370 }, difficulty: 6 },
  ],
  "1re-suites-p10-s4": [
    { title: r`Premier terme d'une récurrence homographique`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=\frac{u_n+2}{2}$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Première étape de la méthode`, prompt: r`Dans la méthode d'étude d'une suite définie par $u_{n+1}=f(u_n)$, quelle est la première étape ?`, type: "qcm", options: [r`démontrer par récurrence un encadrement`, r`calculer les premiers termes pour conjecturer le sens de variation et un encadrement`, r`résoudre directement l'équation $f(\ell)=\ell$`, r`calculer la dérivée de $f$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Majoration par $2$`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=\frac{u_n+2}{2}$ pour tout $n\in\mathbb{N}$. Cette suite est-elle majorée par $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calcul de $u_1$`, prompt: r`On considère la suite définie par $u_0=4$ et $u_{n+1}=\frac{u_n+2}{2}$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Équation de la limite`, prompt: r`Si une suite définie par $u_{n+1}=f(u_n)$ converge vers un réel $\ell$ et si $f$ est continue, alors $\ell$ vérifie :`, type: "qcm", options: [r`$\ell=f(\ell)$`, r`$\ell=u_0$`, r`$\ell=0$`, r`$\ell=f(0)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calcul de $u_2$`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=\frac{u_n+2}{2}$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Hypothèse suffisante de convergence`, prompt: r`Pour une suite croissante, quelle hypothèse supplémentaire suffit pour garantir sa convergence ?`, type: "qcm", options: [r`être non majorée`, r`être minorée`, r`être majorée`, r`être alternée`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Croissance de la suite`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=\frac{u_n+2}{2}$ pour tout $n\in\mathbb{N}$. Cette suite est-elle croissante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Premiers termes et encadrement`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=\frac{u_n+2}{2}$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_1=1$`, r`$u_2=\frac32$`, r`$0\le u_n\le 2$ pour tout $n\in\mathbb{N}$`, r`la suite $(u_n)$ est décroissante`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Point fixe de $f$`, prompt: r`Quel est le point fixe de la fonction $f(x)=\frac{x}{2}+1$, c'est-à-dire la solution de $f(x)=x$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$3$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Limite d'une récurrence affine`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$ pour tout $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Signe de la différence`, prompt: r`Dans l'étude d'une suite $u_{n+1}=f(u_n)$, si pour tout $n$ on a $u_n\in[0\,;\,2]$ et si $f(x)-x\ge 0$ pour tout $x\in[0\,;\,2]$, alors :`, type: "qcm", options: [r`la suite est croissante`, r`la suite est décroissante`, r`la suite est constante`, r`la suite diverge vers $+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Décroissance d'une récurrence affine`, prompt: r`On considère la suite définie par $u_0=3$ et $u_{n+1}=\frac{u_n+2}{2}$ pour tout $n\in\mathbb{N}$. Cette suite est-elle décroissante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Étude d'une suite convergente`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_1=2$`, r`$u_2=2{,}5$`, r`la suite est croissante et majorée par $3$`, r`la limite de la suite est $1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite avec un autre point fixe`, prompt: r`On considère la suite définie par $u_0=4$ et $u_{n+1}=\frac{u_n+6}{2}$ pour tout $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Limite d'une récurrence avec racine`, prompt: r`On considère la suite définie par $u_0=1$ et $u_{n+1}=\sqrt{2+u_n}$ pour tout $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Méthode de Héron`, prompt: r`On considère la suite définie par $u_0=2$ et $u_{n+1}=\frac{u_n^2+2}{2u_n}$ pour tout $n\in\mathbb{N}$. On admet que $(u_n)$ converge vers un réel positif $\ell$. Que vaut $\ell$ ?`, type: "qcm", options: [r`$\sqrt2$`, r`$2$`, r`$1$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Croissance par comparaison`, prompt: r`Soit $f$ une fonction croissante sur un intervalle stable par $f$, et soit $(u_n)$ la suite définie par $u_{n+1}=f(u_n)$. Si $u_1\ge u_0$, la suite $(u_n)$ est-elle nécessairement croissante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Suite définie par une racine`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=\sqrt{2+u_n}$ pour tout $n\in\mathbb{N}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$u_1=\sqrt2$`, r`$u_n\le 2$ pour tout $n\in\mathbb{N}$`, r`la suite $(u_n)$ est croissante`, r`la suite converge vers $0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Seuil de proximité de la limite`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=\frac{u_n+2}{2}$ pour tout $n\in\mathbb{N}$. Quel est le plus petit entier $n$ tel que $2-u_n\le 10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
  ],
  "1re-suites-p10-s5": [
    { title: r`Premier appel de l'algorithme de seuil`, prompt: r`On considère l'algorithme de seuil ci-dessous, qui reçoit un réel $A>0$.
[code]fonction seuil(A)
  n <- 0
  u <- 1
  tant que u < A faire
    u <- u * 1.05
    n <- n + 1
  fin tant que
  retourner n
[/code]
Que renvoie l'appel [[seuil(1.5)]] ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Signification du retour`, prompt: r`L'algorithme de seuil, avec $u$ initialisé à $1$ et multiplié par $1{,}05$ à chaque tour, renvoie :`, type: "qcm", options: [r`le plus grand entier $n$ tel que $1{,}05^n<A$`, r`le plus petit entier $n$ tel que $1{,}05^n\ge A$`, r`la valeur de $1{,}05^n$`, r`le nombre de valeurs de $A$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Cas du seuil $A=1$`, prompt: r`Dans l'algorithme de seuil du cours, on prend $A=1$. Comme $u$ est initialisé à $1$ et que la condition est $u<A$, l'algorithme renvoie-t-il $n=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Seuil égal au premier terme`, prompt: r`Dans l'algorithme de seuil du cours, pour $A=1{,}05$, quel entier $n$ est retourné ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Initialisation de l'algorithme`, prompt: r`Dans l'algorithme de seuil du cours, quelles sont les valeurs initiales de $n$ et de $u$ ?`, type: "qcm", options: [r`$n=0$ et $u=1$`, r`$n=1$ et $u=0$`, r`$n=0$ et $u=0$`, r`$n=1$ et $u=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Seuil $A=1{,}2$`, prompt: r`On considère l'algorithme de seuil du cours. Pour $A=1{,}2$, que renvoie l'appel [[seuil(1.2)]] ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Condition de sortie de la boucle`, prompt: r`Dans l'algorithme de seuil, la boucle [[tant que u < A]] s'arrête lorsque la condition $u<A$ devient fausse. À la sortie, quelle inégalité est vraie ?`, type: "qcm", options: [r`$u<A$`, r`$u=A$`, r`$u\ge A$`, r`$u\le 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Minimalité du rang retourné`, prompt: r`L'algorithme de seuil du cours renvoie-t-il toujours le plus petit entier $n$ tel que $1{,}05^n\ge A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Fonctionnement de l'algorithme`, prompt: r`Parmi les affirmations suivantes sur l'algorithme de seuil du cours, cocher celles qui sont vraies.`, type: "multi", options: [r`$n$ est initialisé à $0$`, r`$u$ est initialisé à $1$`, r`à chaque tour, $u$ est multiplié par $1{,}05$`, r`à chaque tour, $n$ diminue de $1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Seuil $A=1{,}1$`, prompt: r`On considère l'algorithme de seuil du cours. Pour $A=1{,}1$, quel entier $n$ est retourné ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$4$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Seuil $A=3$`, prompt: r`On considère l'algorithme de seuil du cours. Pour $A=3$, quel entier $n$ est retourné ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 3 },
    { title: r`Invariant de boucle`, prompt: r`Dans l'algorithme de seuil, après un certain nombre de tours de boucle, quelle relation lie $u$ et $n$ ?`, type: "qcm", options: [r`$u=1{,}05^n$ et $n$ est le nombre de tours déjà effectués`, r`$u=n$`, r`$u=1{,}05\times n$`, r`$u=1+n$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de tours pour $A=2$`, prompt: r`Pour $A=2$, l'algorithme de seuil du cours effectue-t-il exactement $15$ tours de boucle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Bilan pour $A=2$`, prompt: r`On exécute l'algorithme de seuil du cours avec $A=2$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`à la sortie, $n=15$`, r`à la sortie, $u\ge 2$`, r`avant le dernier tour, on a $u<2$`, r`à la sortie, $u=2$ exactement`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur finale de $u$`, prompt: r`On exécute l'algorithme de seuil du cours avec $A=2$. Quelle est la valeur de $u$ à la sortie, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 2.0789 }, difficulty: 4 },
    { title: r`Seuil $A=10$`, prompt: r`On considère l'algorithme de seuil du cours. Pour $A=10$, quel entier $n$ est retourné ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 4 },
    { title: r`Justification de la terminaison`, prompt: r`Pour $A=2$, pourquoi l'algorithme de seuil du cours s'arrête-t-il ?`, type: "qcm", options: [r`la suite $(1{,}05^n)$ est croissante et tend vers $+\infty$`, r`la suite $(1{,}05^n)$ est décroissante et majorée`, r`la suite $(1{,}05^n)$ est constante`, r`la suite $(n)$ est bornée`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Terminaison pour tout seuil`, prompt: r`L'algorithme de seuil du cours s'arrête-t-il pour toute valeur réelle $A>0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Variante décroissante`, prompt: r`On considère l'algorithme ci-dessous, où $A$ est un réel de $]0\,;\,1[$.
[code]fonction seuil2(A)
  n <- 0
  u <- 1
  tant que u > A faire
    u <- u * 0.95
    n <- n + 1
  fin tant que
  retourner n
[/code]
Pour $A=0{,}5$, cocher toutes les affirmations vraies.`, type: "multi", options: [r`la suite $(0{,}95)^n$ tend vers $0$, donc la boucle s'arrête`, r`à la sortie, on a $u\le A$`, r`pour $A=0{,}5$, l'algorithme renvoie $14$`, r`pour $A=0{,}5$, l'algorithme renvoie $13$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Variante avec un terme initial $2$`, prompt: r`On considère l'algorithme ci-dessous, dans lequel $u$ est initialisé à $2$.
[code]fonction seuil3(A)
  n <- 0
  u <- 2
  tant que u < A faire
    u <- u * 1.05
    n <- n + 1
  fin tant que
  retourner n
[/code]
Pour $A=3$, quel entier $n$ est retourné ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
  ],
  "1re-suites-p10-s6": [
    { title: r`Deux premiers cubes`, prompt: r`Quelle est la valeur de $1^3+2^3$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Formule de la somme des cubes`, prompt: r`Pour tout entier $n\ge 1$, à quoi est égal $\sum_{k=1}^{n}k^3$ ?`, type: "qcm", options: [r`$\left(\frac{n(n+1)}{2}\right)^3$`, r`$\frac{n^2(n+1)^2}{2}$`, r`$\left(\frac{n(n+1)}{2}\right)^2$`, r`$\frac{n(n+1)(2n+1)}{6}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vérification au rang $3$`, prompt: r`Pour $n=3$, la formule donne-t-elle $\sum_{k=1}^{3}k^3=\left(\frac{3\times 4}{2}\right)^2=36$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Somme des cubes jusqu'à $4$`, prompt: r`Quelle est la valeur de $\sum_{k=1}^{4}k^3$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 1 },
    { title: r`Carré de quelle somme ?`, prompt: r`Pour $n\ge 1$, la somme $1^3+2^3+\cdots+n^3$ est le carré de :`, type: "qcm", options: [r`$\frac{n(n+1)}{2}$`, r`$n(n+1)$`, r`$\frac{n(n+1)(2n+1)}{6}$`, r`$n^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme des cubes jusqu'à $5$`, prompt: r`Quelle est la valeur de $\sum_{k=1}^{5}k^3$ ?`, type: "numeric", answer: { type: "numeric", value: 225 }, difficulty: 2 },
    { title: r`Égalité de Faulhaber`, prompt: r`Pour tout entier $n\ge 1$, l'égalité $\sum_{k=1}^{n}k^3=\left(\sum_{k=1}^{n}k\right)^2$ est :`, type: "qcm", options: [r`vraie pour tout $n\ge 1$`, r`vraie seulement pour $n\le 3$`, r`fausse pour $n=4$`, r`vraie seulement lorsque $n$ est pair`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Vérification au rang $4$`, prompt: r`Pour $n=4$, a-t-on $\sum_{k=1}^{4}k^3=10^2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Premières sommes de cubes`, prompt: r`Parmi les égalités suivantes, cocher celles qui sont vraies.`, type: "multi", options: [r`$\sum_{k=1}^{2}k^3=9$`, r`$\sum_{k=1}^{3}k^3=36$`, r`$\sum_{k=1}^{4}k^3=100$`, r`$\sum_{k=1}^{4}k^3=64$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dépassement de $1000$`, prompt: r`Quel est le plus petit entier $n\ge 1$ tel que $\sum_{k=1}^{n}k^3>1000$ ?`, type: "qcm", options: [r`$7$`, r`$8$`, r`$9$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Cubes des nombres pairs`, prompt: r`Quelle est la valeur de $2^3+4^3+6^3+8^3+10^3$ ?`, type: "numeric", answer: { type: "numeric", value: 1800 }, difficulty: 3 },
    { title: r`Étape d'hérédité`, prompt: r`Dans l'hérédité de la démonstration de $\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$, on ajoute $(n+1)^3$ à $\left(\frac{n(n+1)}{2}\right)^2$. Après factorisation par $\frac{(n+1)^2}{4}$, quelle expression obtient-on pour la somme totale ?`, type: "qcm", options: [r`$\frac{(n+1)^2(n^2+4n+1)}{4}$`, r`$\frac{(n+1)(n+2)^2}{4}$`, r`$\frac{n^2(n+1)^2}{4}$`, r`$\frac{(n+1)^2(n+2)^2}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Trois premiers cubes impairs`, prompt: r`Pour $n=3$, la somme $1^3+3^3+5^3$ vaut-elle $153$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Formules sur les cubes`, prompt: r`Cocher les formules vraies pour tout entier $n\ge 1$.`, type: "multi", options: [r`$\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$`, r`$\sum_{k=1}^{n}(2k)^3=2n^2(n+1)^2$`, r`$\sum_{k=1}^{n}(2k-1)^3=n^2(2n^2-1)$`, r`$\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Quatre premiers cubes impairs`, prompt: r`Quelle est la valeur de $1^3+3^3+5^3+7^3$ ?`, type: "numeric", answer: { type: "numeric", value: 496 }, difficulty: 4 },
    { title: r`Somme des cent premiers cubes`, prompt: r`Quelle est la valeur de $\sum_{k=1}^{100}k^3$ ?`, type: "numeric", answer: { type: "numeric", value: 25502500 }, difficulty: 4 },
    { title: r`Somme télescopique de cubes`, prompt: r`Pour tout entier $n\ge 1$, à quoi est égal $\sum_{k=1}^{n}\left(k^3-(k-1)^3\right)$ ?`, type: "qcm", options: [r`$\left(\frac{n(n+1)}{2}\right)^2$`, r`$n^3$`, r`$n^4$`, r`$n^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Égalité entre somme de cubes et somme`, prompt: r`Existe-t-il un entier $n\ge 2$ tel que $\sum_{k=1}^{n}k^3=\sum_{k=1}^{n}k$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan pour $n=10$`, prompt: r`Pour $n=10$, cocher toutes les affirmations vraies.`, type: "multi", options: [r`$\sum_{k=1}^{10}k^3=3025$`, r`$\sum_{k=1}^{10}(2k)^3=24200$`, r`$\sum_{k=1}^{10}(2k-1)^3=19900$`, r`$\sum_{k=1}^{10}k^3=550$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver le rang`, prompt: r`Quel entier $n\ge 1$ vérifie $\sum_{k=1}^{n}k^3=44100$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
  ],
  "1re-suites-p11-s0": [
    { title: r`Différence $u_{n+1}-u_n$ pour $u_n=3n-5$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=3n-5$. Que vaut la différence $u_{n+1}-u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Monotonie de la suite $u_n=n^2$`, prompt: r`Vrai ou faux : la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=n^2$ est croissante.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Sens de variation de $u_n=4-2n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=4-2n$. Quel est son sens de variation ?`, type: "qcm", options: [r`croissante`, r`décroissante`, r`constante`, r`non monotone`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul de $u_3$ pour $u_n=\frac{n}{n+1}$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=\frac{n}{n+1}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Critère du quotient pour une suite positive`, prompt: r`On considère une suite $(u_n)$ dont tous les termes sont strictement positifs. Laquelle des conditions suivantes équivaut à « $(u_n)$ est croissante » ?`, type: "qcm", options: [r`$\frac{u_{n+1}}{u_n}\le 1$ pour tout $n$`, r`$u_{n+1}-u_n\le 0$ pour tout $n$`, r`$\frac{u_{n+1}}{u_n}\ge 1$ pour tout $n$`, r`$\frac{u_{n+1}}{u_n}=1$ pour tout $n$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calcul de $u_4-u_3$ pour $u_n=2n^2+1$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=2n^2+1$. Quelle est la valeur de $u_4-u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Équivalence entre quotient et comparaison`, prompt: r`Vrai ou faux : pour une suite $(u_n)$ à termes strictement positifs, la condition $\frac{u_{n+1}}{u_n}\ge 1$ pour tout $n$ équivaut à $u_{n+1}\ge u_n$ pour tout $n$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Valeur de $u_1-u_0$ pour $u_n=\frac{2n+1}{n+2}$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=\frac{2n+1}{n+2}$. Quelle est la valeur de $u_1-u_0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Monotonie de $u_n=n^2-4n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=n^2-4n$. Quel est son sens de variation ?`, type: "qcm", options: [r`croissante`, r`décroissante`, r`non monotone`, r`constante`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Analyser des différences et des quotients`, prompt: r`Parmi les affirmations suivantes sur les suites, lesquelles sont vraies ?`, type: "multi", options: [r`La suite définie par $u_n=3n+1$ est croissante.`, r`La suite définie par $u_n=-n+5$ est décroissante.`, r`La suite constante définie par $u_n=2$ est à la fois croissante et décroissante.`, r`Si $u_{n+1}-u_n=0$ pour tout $n$, la suite n'est ni croissante ni décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Différence nulle pour $u_n=n^2-5n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=n^2-5n$. Pour quel entier $n$ a-t-on $u_{n+1}-u_n=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Sens de variation de $u_n=\frac{n+2}{n+1}$`, prompt: r`Pour $n\in\mathbb N$, on pose $u_n=\frac{n+2}{n+1}$. Quel est le sens de variation de la suite $(u_n)$ ?`, type: "qcm", options: [r`décroissante`, r`croissante`, r`constante`, r`non monotone`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calcul de $u_4-u_3$ pour $u_n=n^2+2n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=n^2+2n$. Quelle est la valeur de $u_4-u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Suite $u_n=f(n)$ avec $f$ décroissante`, prompt: r`Vrai ou faux : si $u_n=f(n)$ pour tout $n\ge 0$ et si la fonction $f$ est décroissante sur $[0\,;\,+\infty[$, alors la suite $(u_n)$ est décroissante.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Propriétés du critère du quotient`, prompt: r`On considère une suite $(u_n)$ à termes strictement positifs. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\frac{u_{n+1}}{u_n}\ge 1$ pour tout $n$, alors $(u_n)$ est croissante.`, r`Si $\frac{u_{n+1}}{u_n}=1$ pour tout $n$, alors $(u_n)$ est constante.`, r`Si $\frac{u_{n+1}}{u_n}>1$ pour tout $n$, alors $(u_n)$ est strictement croissante.`, r`Le critère du quotient reste valable même si certains termes de la suite sont négatifs.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Premier $n$ tel que $u_{n+1}\ge u_n$ pour $u_n=(n-3)^2$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=(n-3)^2$. Quel est le plus petit entier $n$ tel que $u_{n+1}-u_n\ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Monotonie de la suite $u_n=(-1)^n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=(-1)^n$. Quel est son sens de variation ?`, type: "qcm", options: [r`croissante`, r`décroissante`, r`constante`, r`non monotone`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Suite à la fois croissante et décroissante`, prompt: r`Vrai ou faux : une suite $(u_n)$ est à la fois croissante et décroissante si et seulement si elle est constante.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Rapport $u_1/u_0$ pour $u_n=\frac{3n+2}{n+4}$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=\frac{3n+2}{n+4}$. Quelle est la valeur du rapport $\frac{u_1}{u_0}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Synthèse sur la monotonie des suites`, prompt: r`Parmi les affirmations suivantes sur les suites numériques, lesquelles sont vraies ?`, type: "multi", options: [r`Une suite numérique est une fonction définie sur $\mathbb N$ ou sur une partie de $\mathbb N$, à valeurs réelles.`, r`Si $u_{n+1}-u_n\ge 0$ pour tout $n$, alors la suite $(u_n)$ est croissante.`, r`Pour une suite à termes strictement positifs, si $\frac{u_{n+1}}{u_n}\le 1$ pour tout $n$, alors $(u_n)$ est décroissante.`, r`Toute suite croissante est strictement croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-suites-p11-s1": [
    { title: r`Terme $u_4$ d'une suite arithmétique`, prompt: r`On considère une suite arithmétique $(u_n)$ de premier terme $u_0=3$ et de raison $r=5$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 1 },
    { title: r`Sens de variation pour $r=-2$`, prompt: r`Vrai ou faux : une suite arithmétique de raison $r=-2$ est décroissante.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Expression de $u_n$ avec $u_1=7$ et $r=4$`, prompt: r`On considère une suite arithmétique $(u_n)$ telle que $u_1=7$ et de raison $r=4$. Quelle expression donne $u_n$ en fonction de $n$ pour $n\ge 1$ ?`, type: "qcm", options: [r`$u_n=7n+4$`, r`$u_n=7+(n-1)\times 4$`, r`$u_n=7+(n+1)\times 4$`, r`$u_n=4+7(n-1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul de $u_8$ à partir de $u_5$`, prompt: r`Une suite arithmétique $(u_n)$ vérifie $u_5=17$ et a pour raison $r=3$. Quelle est la valeur de $u_8$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 1 },
    { title: r`Nature de la suite $u_n=5-3n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=5-3n$. Parmi les propositions suivantes, laquelle est correcte ?`, type: "qcm", options: [r`$(u_n)$ est arithmétique de raison $5$.`, r`$(u_n)$ est géométrique de raison $-3$.`, r`$(u_n)$ est arithmétique de raison $-3$.`, r`$(u_n)$ est arithmétique de raison $3$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Terme $u_7$ avec $u_0=-5$ et $r=3$`, prompt: r`Soit $(u_n)$ une suite arithmétique de premier terme $u_0=-5$ et de raison $r=3$. Quelle est la valeur de $u_7$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Formule explicite $u_n=u_0+nr$`, prompt: r`Vrai ou faux : si $(u_n)$ est une suite arithmétique de raison $r$, alors $u_n=u_0+nr$ pour tout entier $n\ge 0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Somme des entiers de $1$ à $20$`, prompt: r`Quelle est la valeur de la somme $S=\sum_{k=1}^{20} k=1+2+\cdots+20$ ?`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 2 },
    { title: r`Raison de la suite $u_n=7-4n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=7-4n$. Quelle est sa raison si cette suite est arithmétique ?`, type: "qcm", options: [r`$-4$`, r`$7$`, r`$4$`, r`$-4n$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Reconnaître des suites arithmétiques`, prompt: r`Parmi les affirmations suivantes sur les suites arithmétiques, lesquelles sont vraies ?`, type: "multi", options: [r`La suite définie par $u_n=4n-1$ est arithmétique de raison $4$.`, r`Toute suite de la forme $u_n=an+b$, avec $a$ et $b$ réels, est arithmétique.`, r`Si $r<0$, une suite arithmétique de raison $r$ est décroissante.`, r`Une suite arithmétique de raison $r=2$ peut être constante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Raison connaissant $u_2=11$ et $u_7=31$`, prompt: r`Soit $(u_n)$ une suite arithmétique telle que $u_2=11$ et $u_7=31$. Quelle est sa raison $r$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Somme des termes de $3$ à $43$ de raison $4$`, prompt: r`On considère la somme $S=3+7+11+\cdots+43$, dont les termes sont les premiers termes d'une suite arithmétique de raison $4$. Quelle est la valeur de $S$ ?`, type: "qcm", options: [r`$230$`, r`$275$`, r`$506$`, r`$253$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Suite arithmétique de raison nulle`, prompt: r`Vrai ou faux : si $(u_n)$ est une suite arithmétique de raison $r=0$, alors tous ses termes sont égaux.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Somme des entiers de $1$ à $12$`, prompt: r`En utilisant la formule $\sum_{k=1}^{n} k=\frac{n(n+1)}{2}$, calculer la somme $S=1+2+\cdots+12$.`, type: "numeric", answer: { type: "numeric", value: 78 }, difficulty: 4 },
    { title: r`Propriétés des sommes arithmétiques`, prompt: r`Parmi les affirmations suivantes sur les suites arithmétiques et leurs sommes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous entiers $n$ et $p$, $u_n=u_p+(n-p)r$.`, r`$\sum_{k=p}^{n} u_k=(n-p+1)\frac{u_p+u_n}{2}$.`, r`Pour tout entier $n\ge 1$, $\sum_{k=1}^{n} k=\frac{n(n+1)}{2}$.`, r`Si $r>0$, la suite arithmétique $(u_n)$ est décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des $11$ premiers termes de $u_n=3n+2$`, prompt: r`On considère la suite arithmétique définie pour $n\in\mathbb N$ par $u_n=3n+2$. Quelle est la valeur de la somme $S=\sum_{k=0}^{10} u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 187 }, difficulty: 4 },
    { title: r`Intercaler quatre termes entre $2$ et $17$`, prompt: r`On intercale quatre nombres entre $2$ et $17$ de sorte que la liste $2,\ldots,17$ forme six termes consécutifs d'une suite arithmétique. Quelle est la raison de cette suite ?`, type: "qcm", options: [r`$3$`, r`$3.75$`, r`$2.5$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Somme des entiers de $0$ à $n-1$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a $\sum_{k=0}^{n-1} k=\frac{n(n-1)}{2}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Rang $n$ tel que $u_n=99$ pour $u_n=1+2n$`, prompt: r`On considère la suite arithmétique définie par $u_n=1+2n$ pour $n\in\mathbb N$. Pour quel entier $n$ a-t-on $u_n=99$ ?`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 6 },
    { title: r`Synthèse sur les suites arithmétiques`, prompt: r`Parmi les affirmations suivantes sur les suites arithmétiques, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_0=5$ et $r=-3$, alors $u_4=-7$.`, r`$\sum_{k=0}^{4}(2k+1)=25$.`, r`Si $(u_n)$ est arithmétique avec $u_1=4$ et $u_3=10$, alors $r=3$.`, r`Pour une suite arithmétique de raison $r$, la somme $u_0+u_1+\cdots+u_n$ vaut toujours $(n+1)u_0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-suites-p11-s2": [
    { title: r`Calcul de $u_4$ pour $u_0=2$ et $q=3$`, prompt: r`On considère une suite géométrique $(u_n)$ de premier terme $u_0=2$ et de raison $q=3$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 162 }, difficulty: 1 },
    { title: r`Croissance de $u_n=3\times 2^n$`, prompt: r`Vrai ou faux : la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=3\times 2^n$ est croissante.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Nature de la suite $u_n=5\times 2^n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=5\times 2^n$. Parmi les propositions suivantes, laquelle est correcte ?`, type: "qcm", options: [r`$(u_n)$ est arithmétique de raison $5$.`, r`$(u_n)$ est géométrique de raison $2$.`, r`$(u_n)$ est géométrique de raison $5$.`, r`$(u_n)$ est arithmétique de raison $2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul de $u_3$ pour $u_1=3$ et $q=4$`, prompt: r`Une suite géométrique $(u_n)$ vérifie $u_1=3$ et a pour raison $q=4$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 1 },
    { title: r`Variation de $u_0=4$ et $q=\frac{1}{2}$`, prompt: r`On considère une suite géométrique $(u_n)$ de premier terme $u_0=4>0$ et de raison $q=\frac{1}{2}$. Quel est son sens de variation ?`, type: "qcm", options: [r`croissante`, r`constante`, r`décroissante`, r`non monotone`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des termes de $0$ à $4$ pour $u_0=3$ et $q=2$`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=3$ et de raison $q=2$. Quelle est la valeur de la somme $S=\sum_{k=0}^{4} u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 93 }, difficulty: 2 },
    { title: r`Suite géométrique de raison $q=1$`, prompt: r`Vrai ou faux : si $(u_n)$ est une suite géométrique de premier terme $u_0>0$ et de raison $q=1$, alors la suite est constante.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Somme de $10$ termes pour $u_0=5$ et $q=1$`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=5$ et de raison $q=1$. Quelle est la valeur de la somme $S=\sum_{k=0}^{9} u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 2 },
    { title: r`Reconnaître des suites géométriques`, prompt: r`Parmi les affirmations suivantes sur les suites géométriques, lesquelles sont vraies ?`, type: "multi", options: [r`La suite définie par $u_n=4\times 3^n$ est géométrique de raison $3$.`, r`Si $u_0>0$ et $q<0$, la suite géométrique $(u_n)$ n'est pas monotone.`, r`La suite définie par $u_n=-2\times 5^n$ est géométrique de raison $5$.`, r`Une suite géométrique de raison $q=\frac{1}{2}$ est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme des carrés de $1$ à $4$`, prompt: r`En utilisant la formule $\sum_{k=1}^{n} k^2=\frac{n(n+1)(2n+1)}{6}$, calculer $S=\sum_{k=1}^{4} k^2$.`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`Somme des cubes de $1$ à $3$`, prompt: r`On considère la somme $S=1^3+2^3+3^3=\sum_{k=1}^{3} k^3$. Quelle est sa valeur ?`, type: "qcm", options: [r`$36$`, r`$18$`, r`$9$`, r`$216$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Formule de la somme des puissances de $q$`, prompt: r`Vrai ou faux : pour tout réel $q\ne 1$ et tout entier $n\ge 0$, on a $\sum_{k=0}^{n} q^k=\frac{1-q^{n+1}}{1-q}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Somme télescopique de $(k+1)^2-k^2$`, prompt: r`Calculer la somme $S=\sum_{k=1}^{4}\left((k+1)^2-k^2\right)$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 4 },
    { title: r`Linéarité et terme constant`, prompt: r`Parmi les affirmations suivantes sur les sommes de termes de suites, lesquelles sont vraies ?`, type: "multi", options: [r`$\sum_{k=0}^{4}(2\times 3^k+5)=2\sum_{k=0}^{4}3^k+5\times 5$.`, r`Pour tout réel $c$, $\sum_{k=1}^{3} c=3c$.`, r`$\sum_{k=0}^{n}(u_k+v_k)=\sum_{k=0}^{n}u_k+\sum_{k=0}^{n}v_k$.`, r`$\sum_{k=0}^{n}2u_k=2+\sum_{k=0}^{n}u_k$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des termes de $2$ à $5$ pour $u_0=2$ et $q=3$`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=2$ et de raison $q=3$. Quelle est la valeur de $S=\sum_{k=2}^{5} u_k$ ?`, type: "qcm", options: [r`$242$`, r`$720$`, r`$80$`, r`$728$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des cubes de $1$ à $4$`, prompt: r`En utilisant la formule $\sum_{k=1}^{n} k^3=\left(\frac{n(n+1)}{2}\right)^2$, calculer $S=\sum_{k=1}^{4} k^3$.`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 4 },
    { title: r`Décroissance pour $u_0>0$ et $0<q<1$`, prompt: r`Vrai ou faux : si $(u_n)$ est une suite géométrique de premier terme $u_0>0$ et de raison $q$ telle que $0<q<1$, alors $(u_n)$ est décroissante.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Somme mélangeant $2^k$ et constante`, prompt: r`Calculer la somme $S=\sum_{k=0}^{5}(2^k+3)$.`, type: "numeric", answer: { type: "numeric", value: 81 }, difficulty: 5 },
    { title: r`Somme télescopique de $\frac{1}{k+1}-\frac{1}{k}$`, prompt: r`Calculer la somme $S=\sum_{k=1}^{10}\left(\frac{1}{k+1}-\frac{1}{k}\right)$.`, type: "qcm", options: [r`$-\frac{1}{11}$`, r`$\frac{1}{11}$`, r`$-\frac{10}{11}$`, r`$\frac{10}{11}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur les suites géométriques`, prompt: r`Parmi les affirmations suivantes sur les suites géométriques et leurs sommes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite définie pour $n\ge 1$ par $u_n=2\times 3^{n-1}$ vérifie $u_1=2$ et $u_2=6$.`, r`Pour $q\ne 1$, $\sum_{k=0}^{n} q^k=\frac{1-q^{n+1}}{1-q}$.`, r`Si $u_0>0$ et $q<0$, la suite géométrique $(u_n)$ n'est pas monotone.`, r`Pour tout $n\ge 1$, $\sum_{k=1}^{n} k^3=\left(\frac{n(n+1)}{2}\right)^3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-suites-p11-s3": [
    { title: r`Minorant $u_0$ de la suite $u_n=3n+2$`, prompt: r`La suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=3n+2$ est croissante. D'après le cours, une suite croissante est minorée par son premier terme $u_0$. Quelle est la valeur de ce minorant $u_0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Majoration de $u_n=5-2n$ par $u_0$`, prompt: r`Vrai ou faux : la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=5-2n$ est majorée par $u_0=5$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Reconnaître une suite majorée`, prompt: r`Parmi les suites suivantes définies pour $n\in\mathbb N$, laquelle est majorée ?`, type: "qcm", options: [r`$u_n=n^2$`, r`$u_n=2n+1$`, r`$u_n=-n^2+4$`, r`$u_n=n^3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Maximum de $u_n=\frac{1}{n+1}$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=\frac{1}{n+1}$. Quelle est la valeur de son maximum ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Définition d'une suite bornée`, prompt: r`Parmi les propositions suivantes, laquelle caractérise une suite $(u_n)$ bornée ?`, type: "qcm", options: [r`Il existe $M\in\mathbb R$ tel que $u_n\le M$ pour tout $n$.`, r`Il existe $K\ge 0$ tel que $|u_n|\le K$ pour tout $n$.`, r`Il existe $m\in\mathbb R$ tel que $u_n\ge m$ pour tout $n$.`, r`Il existe $M\in\mathbb R$ tel que $u_n=M$ pour tout $n$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Maximum de la suite $u_n=4-n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=4-n$. Quelle est la valeur de son maximum ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Suite croissante minorée par $u_0$`, prompt: r`Vrai ou faux : toute suite $(u_n)$ croissante est minorée par son premier terme $u_0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Plus petite constante $K$ pour $u_n=3(-1)^n$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=3(-1)^n$. Quel est le plus petit réel $K\ge 0$ tel que $|u_n|\le K$ pour tout $n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Propriétés de bornes de plusieurs suites`, prompt: r`Parmi les affirmations suivantes sur les suites définies pour $n\in\mathbb N$, lesquelles sont vraies ?`, type: "multi", options: [r`La suite définie par $u_n=2n+1$ est minorée par $1$.`, r`La suite définie par $u_n=-n+4$ est majorée par $4$.`, r`La suite définie par $u_n=(-1)^n$ est bornée.`, r`La suite définie par $u_n=n^2$ est bornée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Minimum de $u_n=n^2-4n+3$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=n^2-4n+3$. Quelle est la valeur de son minimum ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Suite non majorée parmi quatre`, prompt: r`Parmi les suites suivantes définies pour $n\in\mathbb N$, laquelle n'est pas majorée ?`, type: "qcm", options: [r`$u_n=4-3n$`, r`$u_n=1-n^2$`, r`$u_n=-2^n$`, r`$u_n=n^3-n$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Caractérisation par $|u_n|\le K$`, prompt: r`Vrai ou faux : une suite $(u_n)$ est bornée si et seulement s'il existe un réel $K\ge 0$ tel que $|u_n|\le K$ pour tout $n$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Maximum de $u_n=1+\frac{(-1)^n}{n}$ pour $n\ge 1$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\ge 1$ par $u_n=1+\frac{(-1)^n}{n}$. Quelle est la valeur de son maximum ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Bornes de la suite $u_n=\frac{1}{n}$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\ge 1$ par $u_n=\frac{1}{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite est majorée par $1$.`, r`La suite est minorée par $0$.`, r`Le maximum de la suite est $1$, atteint pour $n=1$.`, r`Le minimum de la suite est $0$, atteint pour un certain rang $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Majorant non atteint d'une suite croissante`, prompt: r`Soit $(u_n)$ une suite croissante majorée par un réel $M$. Laquelle des affirmations suivantes est correcte ?`, type: "qcm", options: [r`$M$ est nécessairement le maximum de la suite.`, r`$M$ peut ne pas être atteint, et la suite peut alors n'avoir pas de maximum.`, r`La suite n'est pas majorée.`, r`Tous les termes de la suite sont égaux à $M$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Minimum de $u_n=(n-3)^2$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=(n-3)^2$. Quelle est la valeur de son minimum ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Majorant atteint et maximum`, prompt: r`Vrai ou faux : un réel $M$ est le maximum d'une suite $(u_n)$ si et seulement si $M$ est un majorant de la suite et s'il existe un rang $n$ tel que $u_n=M$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Minimum de $u_n=n^2-6n+8$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=n^2-6n+8$. Quelle est la valeur de son minimum ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Borne supérieure de $u_n=\frac{n}{n+1}$`, prompt: r`On considère la suite $(u_n)$ définie pour $n\in\mathbb N$ par $u_n=\frac{n}{n+1}$. Laquelle des affirmations suivantes est correcte ?`, type: "qcm", options: [r`$(u_n)$ est croissante et majorée par $1$, mais le maximum n'est pas atteint.`, r`$(u_n)$ est croissante et non majorée.`, r`$(u_n)$ est décroissante et minorée par $0$.`, r`$(u_n)$ a pour maximum $1$, atteint pour un rang $n$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Synthèse sur les bornes`, prompt: r`Parmi les affirmations suivantes sur les suites numériques, lesquelles sont vraies ?`, type: "multi", options: [r`Toute suite croissante est minorée par son premier terme.`, r`Toute suite décroissante est majorée par son premier terme.`, r`La suite définie par $u_n=(-1)^n$ est bornée.`, r`Toute suite bornée possède un maximum et un minimum.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-suites-p11-s5": [
    { title: r`Coefficient d'une hausse de $15\%$`, prompt: r`Quel est le coefficient multiplicateur associé à une hausse de $15\%$ ?`, type: "numeric", answer: { type: "numeric", value: 1.15 }, difficulty: 1 },
    { title: r`Coefficient d'une baisse de $20\%$`, prompt: r`Vrai ou faux : une baisse de $20\%$ correspond à un coefficient multiplicateur égal à $1-\frac{20}{100}=0,8$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Coefficient d'une hausse de $5\%$`, prompt: r`Quel coefficient multiplicateur permet de traduire une hausse de $5\%$ ?`, type: "qcm", options: [r`$0,95$`, r`$1,05$`, r`$5$`, r`$1,5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Capital après un an au taux $10\%$`, prompt: r`Un capital de $1\,000$ euros est placé à intérêts composés au taux annuel de $10\%$. Quelle est la valeur $C_1$ du capital après un an ?`, type: "numeric", answer: { type: "numeric", value: 1100 }, difficulty: 1 },
    { title: r`Nature de $u_{n+1}=0,5u_n+3$`, prompt: r`On considère la suite $(u_n)$ définie par $u_{n+1}=0,5u_n+3$. De quel type de suite s'agit-il ?`, type: "qcm", options: [r`arithmétique`, r`géométrique`, r`arithmético-géométrique`, r`ni arithmétique ni géométrique`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Prix après une hausse de $25\%$`, prompt: r`Un article coûte $80$ euros. Son prix subit une hausse de $25\%$. Quel est son nouveau prix ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 2 },
    { title: r`Nature des intérêts composés`, prompt: r`Vrai ou faux : avec un capital initial $C_0>0$ placé au taux $t\%$ par an à intérêts composés, la suite $(C_n)$ définie par $C_n=C_0\left(1+\frac{t}{100}\right)^n$ est géométrique de raison $1+\frac{t}{100}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Point fixe de $u_{n+1}=0,5u_n+3$`, prompt: r`On considère la suite $(u_n)$ définie par $u_{n+1}=0,5u_n+3$. Quelle est la valeur du point fixe $\ell=\frac{b}{1-a}$ associé à cette relation ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Pourcentages et coefficients multiplicateurs`, prompt: r`Parmi les correspondances suivantes entre variation en pourcentage et coefficient multiplicateur, lesquelles sont correctes ?`, type: "multi", options: [r`Une hausse de $12\%$ correspond à $1,12$.`, r`Une baisse de $8\%$ correspond à $0,92$.`, r`Une baisse de $30\%$ correspond à $0,70$.`, r`Une baisse de $50\%$ correspond à $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calcul de $u_1$ pour $u_{n+1}=0,5u_n+3$`, prompt: r`On considère la suite $(u_n)$ définie par $u_0=2$ et $u_{n+1}=0,5u_n+3$. Quelle est la valeur de $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Forme explicite de $u_{n+1}=0,5u_n+3$`, prompt: r`La suite $(u_n)$ vérifie $u_{n+1}=0,5u_n+3$ et a pour point fixe $\ell=6$. Quelle expression donne $u_n$ en fonction de $u_0$ et de $n$ ?`, type: "qcm", options: [r`$u_n=6+(u_0+6)\times 0,5^n$`, r`$u_n=6+(u_0-6)\times 2^n$`, r`$u_n=6+(u_0-6)\times 0,5^n$`, r`$u_n=3+(u_0-3)\times 0,5^n$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite de $q^n$ pour $|q|<1$`, prompt: r`Vrai ou faux : si un réel $q$ vérifie $|q|<1$, alors $q^n$ tend vers $0$ lorsque $n$ tend vers $+\infty$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Capital après deux ans au taux $5\%$`, prompt: r`Un capital de $2\,000$ euros est placé à intérêts composés au taux annuel de $5\%$. Quelle est la valeur $C_2$ du capital après deux ans ?`, type: "numeric", answer: { type: "numeric", value: 2205 }, difficulty: 4 },
    { title: r`Propriétés de $u_{n+1}=0,9u_n+2$`, prompt: r`On considère la suite $(u_n)$ définie par $u_0=1$ et $u_{n+1}=0,9u_n+2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le point fixe associé vérifie $\ell=20$.`, r`Pour tout $n\in\mathbb N$, $u_n=20-19\times 0,9^n$.`, r`$u_1=2,9$.`, r`La suite $(u_n)$ est décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $u_n=3\times 0,5^n$`, prompt: r`Que peut-on dire de la limite de la suite $(u_n)$ définie par $u_n=3\times 0,5^n$ lorsque $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`elle tend vers $0$`, r`elle tend vers $+\infty$`, r`elle tend vers $3$`, r`elle tend vers $-\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Hausse puis baisse de $20\%$ sur $100$ euros`, prompt: r`Un article coûte $100$ euros. Son prix augmente de $20\%$, puis diminue de $20\%$. Quel est son prix final ?`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 4 },
    { title: r`Théorème de convergence monotone`, prompt: r`Vrai ou faux : toute suite $(u_n)$ croissante et majorée converge.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Calcul de $u_2$ pour $u_{n+1}=0,5u_n+3$`, prompt: r`On considère la suite $(u_n)$ définie par $u_0=2$ et $u_{n+1}=0,5u_n+3$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Quelle suite diverge vers $+\infty$ ?`, prompt: r`Parmi les suites suivantes définies pour $n\in\mathbb N$, laquelle diverge vers $+\infty$ ?`, type: "qcm", options: [r`$u_n=0,9^n$`, r`$u_n=(-0,5)^n$`, r`$u_n=0,99^n$`, r`$u_n=1,05^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse sur la modélisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Une hausse de $20\%$ suivie d'une baisse de $20\%$ ramène un prix $100$ euros à sa valeur initiale.`, r`Pour $C_0>0$ et $t>0$, la suite $C_n=C_0\left(1+\frac{t}{100}\right)^n$ est croissante.`, r`Pour $u_{n+1}=au_n+b$ avec $a\ne 1$, le point fixe est $\ell=\frac{b}{1-a}$.`, r`Si $|q|<1$, alors $q^n$ tend vers $0$ quand $n$ tend vers $+\infty$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-suites-p0-s0": [
    r`**Étape 1 — Identifier la formule.**
La suite est définie pour tout $n\in\mathbb{N}$ par $u_n=2n+1$. Pour calculer $u_3$, on remplace $n$ par $3$ dans la formule.

**Étape 2 — Effectuer le calcul.**
On obtient $u_3=2\times 3+1=6+1=7$. L'indice $3$ est bien un entier naturel, donc le terme existe.

**Étape 3 — Conclure.**
Le terme d'indice $3$ de la suite vaut donc $7$. On peut vérifier les premiers termes : $u_0=1$, $u_1=3$, $u_2=5$ et $u_3=7$.

> **Conclusion.** La valeur du terme $u_3$ est $\boxed{7}$.`,
    r`**Étape 1 — Relire la définition.**
Une suite numérique est une fonction définie sur $\mathbb{N}$, ou sur une partie de $\mathbb{N}$ formée des entiers $n$ tels que $n\ge n_0$ pour un certain rang $n_0$.

**Étape 2 — Éliminer les mauvaises réponses.**
A proposer $\mathbb{R}$ décrit une fonction continue, pas une suite. C est trop large et D décrit un intervalle borné. B correspond exactement à la définition.

**Étape 3 — Conclure.**
Une suite associe donc à chaque entier $n$ un réel $u_n$. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{N}$ ou une partie de $\mathbb{N}$ à partir d'un certain rang ».`,
    r`**Étape 1 — Identifier le vocabulaire.**
Le cours définit une suite numérique comme une fonction définie sur $\mathbb{N}$, ou sur une partie de $\mathbb{N}$ de la forme $\{n\in\mathbb{N}\mid n\ge n_0\}$, à valeurs dans $\mathbb{R}$.

**Étape 2 — Vérifier la réponse.**
L'image de l'entier $n$ se note $u_n$ et s'appelle le terme d'indice $n$. Ainsi, dire qu'une suite est une fonction définie sur $\mathbb{N}$ ou une partie de $\mathbb{N}$ est conforme à la définition.

**Étape 3 — Conclure.**
La réponse est positive. On retiendra que le domaine de définition est discret, contrairement à celui d'une fonction étudiée sur un intervalle de $\mathbb{R}$.

> **Conclusion.** La réponse est « oui » : une suite est une fonction définie sur $\mathbb{N}$ ou sur une partie de $\mathbb{N}$.`,
    r`**Étape 1 — Appliquer le coefficient multiplicateur.**
Une hausse de $5\%$ correspond au coefficient multiplicateur $1+\frac{5}{100}=1{,}05$. La relation $u_{n+1}=1{,}05\,u_n$ traduit donc bien cette hausse annuelle.

**Étape 2 — Calculer $u_1$.**
On remplace $u_0$ par $1200$ : $u_1=1{,}05\times 1200=1260$.

**Étape 3 — Vérifier et conclure.**
Augmenter $1200$ de $5\%$ revient à ajouter $60$, puisque $1200\times 0{,}05=60$. On obtient bien $1200+60=1260$.

> **Conclusion.** La valeur de $u_1$ est $\boxed{1260}$.`,
    r`**Étape 1 — Distinguer les deux notations.**
Le nombre $u_n$ est un seul terme, celui d'indice $n$. Pour désigner la suite entière, c'est-à-dire la fonction $n\mapsto u_n$, on utilise des parenthèses autour de $u_n$.

**Étape 2 — Identifier la bonne proposition.**
La notation $(u_n)$ désigne la suite entière. Les notations $u_n$ et $u_{n+1}$ désignent des termes isolés, et $n$ désigne l'indice.

**Étape 3 — Conclure.**
La proposition B est donc correcte. On évitera d'écrire « la suite $u_n$ » sans parenthèses pour parler de la suite entière.

> **Conclusion.** La bonne réponse est la proposition B : « $(u_n)$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
La relation est $u_{n+1}=3u_n-1$, avec $u_0=2$. Pour $n=0$, on obtient $u_1=3u_0-1=3\times 2-1=6-1=5$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise le terme $u_1$ que l'on vient de trouver : $u_2=3u_1-1=3\times 5-1=15-1=14$.

**Étape 3 — Conclure.**
Le terme $u_2$ vaut donc $14$. On ne peut pas passer directement de $u_0$ à $u_2$ avec cette relation : il faut d'abord calculer $u_1$.

> **Conclusion.** La valeur de $u_2$ est $\boxed{14}$.`,
    r`**Étape 1 — Reconnaître la forme.**
La suite est donnée par son premier terme $u_0=1$ et par une formule qui exprime $u_{n+1}$ en fonction du terme précédent $u_n$. C'est exactement le principe d'une relation de récurrence.

**Étape 2 — Éliminer les distracteurs.**
A est fausse car la formule n'est pas explicite : $u_n$ n'est pas donné directement en fonction de $n$. C et D ne décrivent pas ce mode de génération. B correspond à la définition.

**Étape 3 — Conclure.**
La suite est bien définie par une relation de récurrence, accompagnée de son terme initial. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « une relation de récurrence ».`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n=(-1)^n$, on a $u_0=(-1)^0=1$, $u_1=(-1)^1=-1$, $u_2=(-1)^2=1$ et $u_3=(-1)^3=-1$.

**Étape 2 — Observer l'alternance.**
Les termes valent successivement $1$, $-1$, $1$, $-1$. Ils changent de signe à chaque rang : la suite est donc alternée.

**Étape 3 — Conclure.**
La suite prend alternativement les valeurs $1$ et $-1$. La réponse est positive. On retiendra que $(-1)^n$ vaut $1$ lorsque $n$ est pair et $-1$ lorsque $n$ est impair.

> **Conclusion.** La réponse est « oui » : la suite $u_n=(-1)^n$ est alternée.`,
    r`**Étape 1 — Vérifier A et B.**
A : la notation $(u_n)$ avec parenthèses désigne la suite entière : vraie. B : $u_n$ sans parenthèses désigne le terme d'indice $n$ : vraie.

**Étape 2 — Vérifier C.**
C : la définition du cours indique qu'une suite est une fonction définie sur $\mathbb{N}$ ou sur une partie de $\mathbb{N}$ à partir d'un certain rang : vraie.

**Étape 3 — Réfuter D.**
D : $u_n$ ne désigne jamais la suite entière, mais un terme isolé. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(u_n)$ désigne la suite entière », la proposition B : « $u_n$ désigne le terme d'indice $n$ » et la proposition C : « une suite est une fonction définie sur une partie de $\mathbb{N}$ ».`,
    r`**Étape 1 — Identifier le coefficient multiplicateur.**
Une baisse de $5\%$ correspond au coefficient $1-\frac{5}{100}=1-0{,}05=0{,}95$. La relation $u_{n+1}=0{,}95\,u_n$ traduit donc cette baisse.

**Étape 2 — Calculer $u_1$.**
On remplace $u_0$ par $800$ : $u_1=0{,}95\times 800$. On calcule $800\times 0{,}95=800-800\times 0{,}05=800-40=760$.

**Étape 3 — Conclure.**
La valeur après une baisse de $5\%$ est donc $760$. On vérifie que le résultat est bien inférieur à la valeur initiale $800$.

> **Conclusion.** La valeur de $u_1$ est $\boxed{760}$.`,
    r`**Étape 1 — Remplacer $n$ par $5$.**
La suite est $u_n=n^2+n+1$. Pour l'étape $n=5$, on calcule $u_5=5^2+5+1$.

**Étape 2 — Effectuer le calcul.**
On a $5^2=25$, donc $u_5=25+5+1=30+1=31$.

**Étape 3 — Éliminer les distracteurs.**
A donnerait seulement $5^2=25$, C oublierait le $5$ et donnerait $26$, B correspondrait à $6^2=36$. D est correcte. Le nombre de carreaux à l'étape $5$ est bien $31$.

> **Conclusion.** La bonne réponse est la proposition D : « $31$ ».`,
    r`**Étape 1 — Interpréter le coefficient.**
Le coefficient multiplicateur $1{,}08$ s'écrit $1+\frac{8}{100}$. Il correspond donc à une augmentation de $8\%$ à chaque étape.

**Étape 2 — Vérifier par un exemple.**
Si $u_n=100$, alors $u_{n+1}=1{,}08\times 100=108$. La valeur a augmenté de $8$, soit $8\%$ de $100$. Cela confirme l'interprétation.

**Étape 3 — Éliminer les distracteurs.**
B décrirait un coefficient $0{,}92$, C confond $1{,}08$ avec $1{,}0008$ et D décrirait une division. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « une hausse de $8\%$ ».`,
    r`**Étape 1 — Écrire le coefficient.**
Multiplier par $0{,}95$ revient à appliquer le coefficient $1-0{,}05$, qui correspond à une baisse de $5\%$. En effet, $0{,}95=1-\frac{5}{100}$.

**Étape 2 — Vérifier sur un exemple.**
Si le capital vaut $200$ euros, après multiplication par $0{,}95$ il vaut $0{,}95\times 200=190$ euros. La baisse est de $10$ euros, soit $5\%$ de $200$.

**Étape 3 — Conclure.**
Le coefficient $0{,}95$ traduit bien une baisse de $5\%$ à chaque étape. La réponse est positive.

> **Conclusion.** La réponse est « oui » : multiplier par $0{,}95$ correspond à une baisse de $5\%$.`,
    r`**Étape 1 — Vérifier A et B.**
A : l'évolution d'une population se observe année après année, donc aux rangs entiers $n$ : modélisable par une suite. B : le capital après $n$ années dépend de l'entier $n$ : modélisable par une suite.

**Étape 2 — Vérifier C.**
C : le nombre de carreaux d'un escalier est défini pour chaque étape $n$ entière : modélisable par une suite. C'est un exemple typique de grandeur discrète.

**Étape 3 — Réfuter D.**
D : la position d'un point sur une droite à tout instant dépend d'un temps réel continu, pas d'un entier : cela relève d'une fonction définie sur un intervalle de $\mathbb{R}$. D n'est pas une situation modélisée par une suite. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'évolution d'une population année après année », la proposition B : « le capital d'un placement après $n$ années » et la proposition C : « le nombre de carreaux d'un escalier à l'étape $n$ ».`,
    r`**Étape 1 — Écrire l'équation.**
On cherche l'entier $n\ge 1$ tel que $u_n=\frac{1}{5}$. Comme $u_n=\frac{1}{n}$, on résout $\frac{1}{n}=\frac{1}{5}$.

**Étape 2 — Résoudre.**
Les fractions $\frac{1}{n}$ et $\frac{1}{5}$ sont égales si et seulement si leurs dénominateurs sont égaux, donc $n=5$. La valeur $5$ est bien un entier supérieur ou égal à $1$.

**Étape 3 — Vérifier et conclure.**
On contrôle que $u_5=\frac{1}{5}$. L'indice cherché est donc $5$. On ne confond pas l'indice $n$ avec la valeur du terme $u_n$.

> **Conclusion.** L'indice cherché est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : à l'année $0$, le capital est le capital initial, donc $C_0=1000$ : vraie. B : une hausse de $4\%$ correspond au coefficient $1+\frac{4}{100}=1{,}04$, donc $C_{n+1}=1{,}04\,C_n$ : vraie.

**Étape 2 — Vérifier C.**
C : $C_1=1{,}04\times 1000=1040$ : vraie. Les intérêts de la première année valent $40$ euros.

**Étape 3 — Réfuter D.**
D : l'écriture $C_n=C_0+4n$ correspondrait à des intérêts simples, toujours calculés sur le capital initial. Avec les intérêts composés, les intérêts de la deuxième année portent aussi sur les $40$ euros gagnés, donc $C_2=1081{,}6$ et non $1008$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C_0=1000$ », la proposition B : « $C_{n+1}=1{,}04\,C_n$ » et la proposition C : « $C_1=1040$ ».`,
    r`**Étape 1 — Calculer $C_1$.**
Le capital initial est $C_0=1000$ et le coefficient annuel est $1{,}04$. Ainsi, $C_1=1{,}04\times 1000=1040$ euros.

**Étape 2 — Calculer $C_2$.**
Les intérêts de la deuxième année s'appliquent au capital $C_1$ : $C_2=1{,}04\times C_1=1{,}04\times 1040$. On obtient $C_2=1081{,}6$ euros.

**Étape 3 — Vérifier et conclure.**
On peut aussi écrire $C_2=1000\times 1{,}04^2=1000\times 1{,}0816=1081{,}6$. Les intérêts composés produisent bien $81{,}6$ euros d'intérêts sur deux ans, et non $80$ euros.

> **Conclusion.** La valeur de $C_2$ est $\boxed{1081{,}6}$.`,
    r`**Étape 1 — Analyser les notations.**
Le terme de rang $n+1$ est le terme qui suit le terme d'indice $n$. Dans la notation $u_{n+1}$, l'expression $n+1$ est placée en indice.

**Étape 2 — Éliminer les distracteurs.**
A : $u_n+1$ signifie qu'on ajoute $1$ à la valeur du terme $u_n$, ce qui est différent de $u_{n+1}$. B : $u_n$ est le terme de rang $n$. D : $(u_{n+1})$ est une notation de suite, pas un terme isolé. C est correcte.

**Étape 3 — Conclure.**
Le terme de rang $n+1$ se note bien $u_{n+1}$. La proposition C est la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition C : « $u_{n+1}$ ».`,
    r`**Étape 1 — Distinguer indice et valeur.**
Le symbole $u_{n+1}$ désigne le terme dont l'indice est $n+1$. Il ne signifie pas « $u_n$ plus $1$ » : le $+1$ porte sur l'indice, pas sur la valeur du terme.

**Étape 2 — Donner un contre-exemple.**
Prenons $u_n=2n+1$. Alors $u_n+1=2n+2$, tandis que $u_{n+1}=2(n+1)+1=2n+3$. Ces deux nombres sont différents pour tout $n$.

**Étape 3 — Conclure.**
Le terme $u_{n+1}$ ne s'obtient donc pas toujours en ajoutant $1$ à $u_n$. La réponse est négative. On retiendra que $n+1$ est le nouvel indice du terme.

> **Conclusion.** La réponse est « non » : $u_{n+1}$ est le terme d'indice $n+1$, et non le nombre $u_n+1$.`,
    r`**Étape 1 — Calculer $u_1$.**
On part de $u_0=100$ et on applique une hausse de $20\%$, soit le coefficient $1+\frac{20}{100}=1{,}2$. Ainsi, $u_1=1{,}2\times u_0=1{,}2\times 100=120$.

**Étape 2 — Calculer $u_2$.**
On applique ensuite une baisse de $20\%$, soit le coefficient $1-\frac{20}{100}=0{,}8$. On obtient $u_2=0{,}8\times u_1=0{,}8\times 120=96$.

**Étape 3 — Interpréter.**
Une hausse de $20\%$ suivie d'une baisse de $20\%$ ne ramène pas à la valeur initiale, car les pourcentages ne portent pas sur le même nombre. Le coefficient global vaut $1{,}2\times 0{,}8=0{,}96$, soit une baisse finale de $4\%$.

> **Conclusion.** La valeur de $u_2$ est $\boxed{96}$.`,
  ],
  "1re-suites-p1-s0": [
    r`**Étape 1 — Remplacer $n$ par $4$.**
La suite est définie pour tout $n\in\mathbb{N}$ par $u_n=3n-2$. Pour calculer $u_4$, on remplace $n$ par l'entier $4$ dans l'expression.

**Étape 2 — Effectuer le calcul.**
On obtient $u_4=3\times 4-2=12-2=10$. L'indice $4$ est bien un entier naturel, donc le terme existe.

**Étape 3 — Conclure.**
Le terme d'indice $4$ de la suite vaut $10$. On peut vérifier les premiers termes : $u_0=-2$, $u_1=1$, $u_2=4$, $u_3=7$ et $u_4=10$.

> **Conclusion.** La valeur du terme $u_4$ est $\boxed{10}$.`,
    r`**Étape 1 — Identifier $n$.**
Le terme demandé est $u_0$, c'est-à-dire le terme dont l'indice est $n=0$. La suite est définie par $u_n=2n+1$ pour tout $n\in\mathbb{N}$.

**Étape 2 — Calculer.**
On remplace $n$ par $0$ : $u_0=2\times 0+1=0+1=1$.

**Étape 3 — Éliminer les distracteurs.**
A donnerait $0$, qui est l'indice et non le terme. C donnerait $u_1=3$ et D correspondrait à $n=1$ dans $2n+1$. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Vérifier le domaine.**
La suite est définie par $u_n=n^2$ pour tout $n\in\mathbb{N}$. Pour chaque entier naturel $n$, l'expression $n^2$ est un nombre réel bien défini.

**Étape 2 — Calculer quelques termes.**
On a $u_0=0^2=0$, $u_1=1^2=1$, $u_2=2^2=4$ et $u_3=3^2=9$. Tous les termes existent pour $n\in\mathbb{N}$.

**Étape 3 — Conclure.**
La suite est donc définie sur $\mathbb{N}$ tout entier. La réponse est positive. On ne confond pas la suite $(u_n)$ avec l'un de ses termes $u_n$.

> **Conclusion.** La réponse est « oui » : la suite $(u_n)$ est définie sur $\mathbb{N}$ tout entier.`,
    r`**Étape 1 — Vérifier que l'indice convient.**
La suite est définie pour $n\ge 2$. L'indice $n=3$ vérifie bien cette condition, donc le terme $u_3$ existe.

**Étape 2 — Remplacer $n$ par $3$.**
On a $u_3=\frac{1}{3-1}=\frac{1}{2}=0{,}5$.

**Étape 3 — Conclure.**
La valeur du terme $u_3$ est donc $0{,}5$. On remarque que $u_0$ et $u_1$ n'existent pas avec cette formule : la suite commence au rang $2$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Distinguer la suite et ses termes.**
La notation $(u_n)$ désigne la suite entière, c'est-à-dire la fonction qui à tout entier $n$ associe le réel $u_n$. Le nombre $u_5$ est un terme isolé de cette suite.

**Étape 2 — Lire l'indice.**
Dans l'écriture $u_5$, le nombre $5$ est placé en indice. Il indique donc que l'on considère le terme de rang $5$, et non le terme de rang $6$ ni l'indice de la suite.

**Étape 3 — Éliminer les distracteurs.**
A confond la suite et le terme, C décale l'indice et D n'a pas de sens : une suite n'a pas d'indice unique. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « le terme d'indice $5$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=3$ et $u_{n+1}=2u_n-1$. Pour $n=0$, on obtient $u_1=2u_0-1=2\times 3-1=6-1=5$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise $u_1=5$ : $u_2=2u_1-1=2\times 5-1=10-1=9$.

**Étape 3 — Calculer $u_3$.**
Pour $n=2$, on utilise $u_2=9$ : $u_3=2u_2-1=2\times 9-1=18-1=17$. Le terme $u_3$ vaut donc $17$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{17}$.`,
    r`**Étape 1 — Définir une formule explicite.**
Une suite est définie de façon explicite lorsque $u_n$ est donné directement en fonction de $n$, sans avoir besoin de calculer les termes précédents.

**Étape 2 — Examiner les propositions.**
A, C et D donnent un ou plusieurs termes initiaux puis une relation entre termes successifs : ce sont des définitions par récurrence. B donne directement $u_n=4n-1$ en fonction de $n$ : c'est une formule explicite.

**Étape 3 — Conclure.**
La proposition B est la seule qui définisse la suite de façon explicite. On peut calculer $u_n$ pour n'importe quel $n$ sans passer par les termes précédents.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n=4n-1$ ».`,
    r`**Étape 1 — Analyser la relation.**
La relation $u_{n+1}=2u_n$ exprime le terme suivant en fonction du terme précédent. Elle ne précise pas de terme initial.

**Étape 2 — Donner deux exemples.**
Si $u_0=0$, alors $u_1=0$, $u_2=0$, et tous les termes sont nuls. Si $u_0=1$, alors $u_1=2$, $u_2=4$, $u_3=8$, et $u_n=2^n$. Les deux suites vérifient pourtant la même relation.

**Étape 3 — Conclure.**
La relation seule ne détermine pas une suite unique : il faut préciser le terme initial. La réponse est négative.

> **Conclusion.** La réponse est « non » : sans terme initial, la relation $u_{n+1}=2u_n$ ne définit pas une suite unique.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_0=5\times 0+2=2$ : vraie. B : $u_1=5\times 1+2=5+2=7$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_2=5\times 2+2=10+2=12$ : vraie.

**Étape 3 — Réfuter D.**
D : les termes calculés sont $2$, $7$ et $12$, qui ne sont pas égaux entre eux ; la suite n'est donc pas constante. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=2$ », la proposition B : « $u_1=7$ » et la proposition C : « $u_2=12$ ».`,
    r`**Étape 1 — Écrire les premiers termes.**
On connaît $u_0=0$ et $u_1=1$. La relation $u_{n+2}=u_{n+1}+u_n$ permet de calculer chaque terme à partir des deux précédents.

**Étape 2 — Calculer jusqu'à $u_5$.**
On a $u_2=u_1+u_0=1+0=1$, puis $u_3=u_2+u_1=1+1=2$, puis $u_4=u_3+u_2=2+1=3$, puis $u_5=u_4+u_3=3+2=5$.

**Étape 3 — Conclure.**
La suite commence donc par $0$, $1$, $1$, $2$, $3$, $5$. Le terme d'indice $5$ vaut bien $5$.

> **Conclusion.** La valeur de $u_5$ est $\boxed{5}$.`,
    r`**Étape 1 — Remplacer $n$ par $3$.**
La suite est définie pour tout $n\in\mathbb{N}$ par $u_n=\frac{n+1}{n+2}$. Pour $n=3$, on obtient $u_3=\frac{3+1}{3+2}$.

**Étape 2 — Calculer et simplifier.**
On a $u_3=\frac{4}{5}=0{,}8$. Le dénominateur $3+2=5$ est non nul, donc le quotient est bien défini.

**Étape 3 — Conclure.**
La valeur exacte est $\frac{4}{5}$, et sa valeur décimale est $0{,}8$. On vérifie que l'indice utilisé est bien $3$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{0{,}8}$.`,
    r`**Étape 1 — Appliquer la formule.**
La suite est définie par $u_n=(-1)^n$ pour tout $n\in\mathbb{N}$. Pour $n=3$, le terme vaut $u_3=(-1)^3$.

**Étape 2 — Calculer la puissance.**
L'entier $3$ est impair, donc $(-1)^3=-1$. On rappelle que $(-1)^n$ vaut $1$ si $n$ est pair et $-1$ si $n$ est impair.

**Étape 3 — Éliminer les distracteurs.**
A correspondrait à un indice pair, B et C utilisent la valeur de l'indice sans le signe. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-1$ ».`,
    r`**Étape 1 — Lire le domaine de définition.**
La suite est définie par $u_n=\sqrt{n-2}$ pour $n\ge 2$. Le terme $u_0$ correspondrait à l'indice $n=0$, qui ne vérifie pas la condition $n\ge 2$.

**Étape 2 — Vérifier par le calcul.**
En remplaçant $n$ par $0$, on obtiendrait $\sqrt{0-2}=\sqrt{-2}$, qui n'existe pas dans $\mathbb{R}$. Le terme $u_0$ n'est donc pas défini.

**Étape 3 — Conclure.**
La suite commence au rang $2$, avec $u_2=0$. Le terme $u_0$ n'existe pas. La réponse est négative.

> **Conclusion.** La réponse est « non » : $u_0$ n'existe pas, car la suite n'est définie que pour $n\ge 2$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $n=0$, $u_1=u_0+2\times 0+1=2+1=3$ : vraie. B : pour $n=1$, $u_2=u_1+2\times 1+1=3+2+1=6$ : vraie.

**Étape 2 — Vérifier C.**
C : pour $n=2$, $u_3=u_2+2\times 2+1=6+4+1=11$ : vraie.

**Étape 3 — Réfuter D.**
D : on a calculé $u_1=3$ et non $5$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=3$ », la proposition B : « $u_2=6$ » et la proposition C : « $u_3=11$ ».`,
    r`**Étape 1 — Remplacer $n$ par $3$.**
La suite est définie pour tout $n\in\mathbb{N}$ par $u_n=2n^2-n+1$. Pour $n=3$, on obtient $u_3=2\times 3^2-3+1$.

**Étape 2 — Effectuer les calculs.**
On a $3^2=9$, donc $2\times 9=18$. Ainsi, $u_3=18-3+1=15+1=16$.

**Étape 3 — Conclure.**
Le terme d'indice $3$ vaut $16$. On peut vérifier $u_0=1$, $u_1=2$ et $u_2=7$ pour contrôler le début de la suite.

> **Conclusion.** La valeur de $u_3$ est $\boxed{16}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_2=u_1+u_0=1+0=1$ : vraie. B : $u_3=u_2+u_1=1+1=2$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_4=u_3+u_2=2+1=3$ : vraie.

**Étape 3 — Réfuter D.**
D : $u_5=u_4+u_3=3+2=5$ et non $3$. D est fausse. Les bonnes réponses sont A, B et C. On vérifie ainsi que la suite de Fibonacci commence par $0$, $1$, $1$, $2$, $3$, $5$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_2=1$ », la proposition B : « $u_3=2$ » et la proposition C : « $u_4=3$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=1$ et $u_{n+1}=\frac{u_n}{2}+1$. Pour $n=0$, on obtient $u_1=\frac{1}{2}+1=\frac{3}{2}=1{,}5$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on remplace $u_1$ par $\frac{3}{2}$ : $u_2=\frac{3/2}{2}+1=\frac{3}{4}+1=\frac{7}{4}=1{,}75$.

**Étape 3 — Conclure.**
Le terme d'indice $2$ vaut $\frac{7}{4}$, soit $1{,}75$. On vérifie que le calcul porte bien sur $u_1$ et non sur $u_0$.

> **Conclusion.** La valeur de $u_2$ est $\boxed{1{,}75}$.`,
    r`**Étape 1 — Calculer $u_0$.**
Pour $u_n=2n^2-1$ et $n=0$, on obtient $u_0=2\times 0^2-1=0-1=-1$.

**Étape 2 — Calculer $u_1$ et $u_2$.**
Pour $n=1$, $u_1=2\times 1^2-1=2-1=1$. Pour $n=2$, $u_2=2\times 2^2-1=2\times 4-1=8-1=7$.

**Étape 3 — Éliminer les distracteurs.**
Les trois premiers termes sont donc $-1$, $1$ et $7$. B donne un premier terme faux, C donne $5$ au lieu de $7$ et D donne $0$ au lieu de $-1$. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(-1\,;\,1\,;\,7)$ ».`,
    r`**Étape 1 — Examiner le dénominateur.**
La suite est définie par $u_n=\frac{n+1}{n}$ pour $n\in\mathbb{N}$. Le quotient n'est défini que si son dénominateur est non nul.

**Étape 2 — Chercher la valeur interdite.**
Le dénominateur vaut $n$, donc il s'annule pour $n=0$. Pour cette valeur, l'expression $u_0=\frac{1}{0}$ n'a pas de sens.

**Étape 3 — Conclure.**
La suite n'est donc pas définie pour tout $n\in\mathbb{N}$ : elle l'est seulement pour $n\ge 1$. La réponse est négative. On écrira plutôt $u_n=\frac{n+1}{n}$ pour $n\ge 1$.

> **Conclusion.** La réponse est « non » : $u_0$ n'est pas défini, car le dénominateur s'annule en $n=0$.`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=5$ et $u_{n+1}=\frac{u_n+1}{2}$. Pour $n=0$, on obtient $u_1=\frac{5+1}{2}=\frac{6}{2}=3$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on remplace $u_1$ par $3$ : $u_2=\frac{3+1}{2}=\frac{4}{2}=2$.

**Étape 3 — Éliminer les distracteurs.**
A et B pourraient venir d'une erreur de calcul sur la fraction, D correspondrait à $u_1$. C est correcte : le terme $u_2$ vaut bien $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
  ],
  "1re-suites-p1-s1": [
    r`**Étape 1 — Remplacer $n$ par $4$.**
La suite est définie pour tout $n\in\mathbb{N}$ par $u_n=2n+1$. Pour calculer $u_4$, on remplace $n$ par l'entier $4$.

**Étape 2 — Effectuer le calcul.**
On obtient $u_4=2\times 4+1=8+1=9$.

**Étape 3 — Conclure.**
Le terme d'indice $4$ vaut $9$. Les premiers termes sont $u_0=1$, $u_1=3$, $u_2=5$, $u_3=7$ et $u_4=9$ : on retrouve les nombres impairs.

> **Conclusion.** La valeur de $u_4$ est $\boxed{9}$.`,
    r`**Étape 1 — Appliquer la formule.**
La suite est définie par $u_n=(-1)^n$ pour tout $n\in\mathbb{N}$. Pour $n=4$, on obtient $u_4=(-1)^4$.

**Étape 2 — Calculer la puissance.**
L'entier $4$ est pair, donc $(-1)^4=1$. En effet, $(-1)^2=1$ et $(-1)^4=((-1)^2)^2=1^2=1$.

**Étape 3 — Éliminer les distracteurs.**
B correspondrait à un indice impair. C et D confondent la puissance avec l'indice ou son opposé. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=1$ et $u_{n+1}=2u_n+3$. Pour $n=0$, on obtient $u_1=2u_0+3=2\times 1+3=2+3=5$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise $u_1=5$ : $u_2=2u_1+3=2\times 5+3=10+3=13$.

**Étape 3 — Conclure.**
On a bien $u_1=5$ et $u_2=13$. La réponse est positive. Les calculs se font de proche en proche, chaque terme utilisant le précédent.

> **Conclusion.** La réponse est « oui » : on a bien $u_1=5$ et $u_2=13$.`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=1$ et $u_{n+1}=3u_n-4$. Pour $n=0$, on obtient $u_1=3u_0-4=3\times 1-4=3-4=-1$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise $u_1=-1$ : $u_2=3u_1-4=3\times(-1)-4=-3-4=-7$.

**Étape 3 — Conclure.**
Le terme d'indice $2$ vaut $-7$. On vérifie que le signe négatif de $u_1$ est bien pris en compte dans le calcul de $u_2$.

> **Conclusion.** La valeur de $u_2$ est $\boxed{-7}$.`,
    r`**Étape 1 — Lire le rang de départ.**
La suite est définie par $u_n=\frac{1}{n}$ pour $n\ge 1$. Le premier indice autorisé est donc $n=1$, et non $n=0$.

**Étape 2 — Calculer le premier terme.**
En remplaçant $n$ par $1$, on obtient $u_1=\frac{1}{1}=1$. Le terme $u_0$ n'existe pas, car il faudrait calculer $\frac{1}{0}$.

**Étape 3 — Éliminer les distracteurs.**
A est faux puisque $u_0$ n'existe pas, C donne une valeur erronée et D donne le deuxième terme. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $u_1=1$ ».`,
    r`**Étape 1 — Remplacer $n$ par $5$.**
La suite est définie par $u_n=n^2-3n+5$ pour tout $n\in\mathbb{N}$. Pour $n=5$, on obtient $u_5=5^2-3\times 5+5$.

**Étape 2 — Effectuer les calculs.**
On a $5^2=25$ et $3\times 5=15$. Donc $u_5=25-15+5=10+5=15$.

**Étape 3 — Conclure.**
Le terme d'indice $5$ vaut $15$. On peut vérifier $u_0=5$, $u_1=3$ et $u_2=3$ pour contrôler la formule.

> **Conclusion.** La valeur de $u_5$ est $\boxed{15}$.`,
    r`**Étape 1 — Identifier la forme de la définition.**
La suite est donnée par un terme initial $u_0=2$ et par une relation qui exprime $u_{n+1}$ en fonction de $u_n$. C'est le schéma d'une relation de récurrence.

**Étape 2 — Éliminer les distracteurs.**
A est fausse car $u_n$ n'est pas donné directement en fonction de $n$. C et D ne décrivent pas ce procédé. B correspond exactement à la définition d'une suite définie par récurrence.

**Étape 3 — Conclure.**
La suite est bien définie par une relation de récurrence. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « une relation de récurrence ».`,
    r`**Étape 1 — Comprendre la donnée.**
On connaît le terme initial $u_0=2$ et la relation $u_{n+1}=2u_n+1$. Chaque terme se calcule uniquement à partir du terme précédent.

**Étape 2 — Vérifier l'unicité.**
Le calcul de $u_1$ est imposé : $u_1=2\times 2+1=5$. Puis $u_2=2\times 5+1=11$, et ainsi de suite. À chaque étape, le terme suivant est déterminé de manière unique.

**Étape 3 — Conclure.**
La donnée du terme initial et de la relation définit donc une unique suite. La réponse est positive. Sans le terme initial, la relation seule ne suffirait pas.

> **Conclusion.** La réponse est « oui » : $u_0=2$ et $u_{n+1}=2u_n+1$ déterminent une unique suite.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_0=2\times 0-3=-3$ : vraie. B : $u_1=2\times 1-3=-1$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_2=2\times 2-3=4-3=1$ : vraie.

**Étape 3 — Réfuter D.**
D : $u_3=2\times 3-3=6-3=3$ et non $4$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=-3$ », la proposition B : « $u_1=-1$ » et la proposition C : « $u_2=1$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=1$ et $u_{n+1}=u_n^2-1$. Pour $n=0$, on obtient $u_1=u_0^2-1=1^2-1=1-1=0$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise $u_1=0$ : $u_2=u_1^2-1=0^2-1=0-1=-1$.

**Étape 3 — Conclure.**
Le terme d'indice $2$ vaut $-1$. On remarque que le calcul du carré porte sur le terme précédent tout entier, et non sur son seul indice.

> **Conclusion.** La valeur de $u_2$ est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=1$ et $u_{n+1}=2u_n+3$. Pour $n=0$, on obtient $u_1=2\times 1+3=5$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise $u_1=5$ : $u_2=2\times 5+3=10+3=13$.

**Étape 3 — Calculer $u_3$.**
Pour $n=2$, on utilise $u_2=13$ : $u_3=2\times 13+3=26+3=29$. Le terme d'indice $3$ vaut donc $29$. On peut poursuivre le calcul pour vérifier : $u_4=2\times 29+3=58+3=61$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{29}$.`,
    r`**Étape 1 — Écrire les premiers termes.**
On connaît $u_0=0$ et $u_1=1$. La relation $u_{n+2}=u_{n+1}+u_n$ permet de calculer chaque terme à partir des deux qui le précèdent.

**Étape 2 — Calculer jusqu'à $u_5$.**
On a $u_2=u_1+u_0=1+0=1$, $u_3=u_2+u_1=1+1=2$, $u_4=u_3+u_2=2+1=3$, puis $u_5=u_4+u_3=3+2=5$.

**Étape 3 — Éliminer les distracteurs.**
La suite commence par $0$, $1$, $1$, $2$, $3$, $5$. A donnerait $u_4$, B donnerait $u_6$ et C $u_7$. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Comparer deux termes initiaux.**
La relation $u_{n+1}=2u_n$ est la même pour les deux suites. En revanche, le terme initial peut être choisi différemment.

**Étape 2 — Donner deux exemples.**
Si $u_0=0$, alors la suite est constamment nulle : $u_1=0$, $u_2=0$. Si $u_0=1$, alors $u_1=2$, $u_2=4$, $u_3=8$ et $u_n=2^n$. Les deux suites sont différentes.

**Étape 3 — Conclure.**
Deux suites peuvent donc vérifier la même relation avec des termes initiaux différents. La réponse est positive. Le terme initial fait partie intégrante de la définition.

> **Conclusion.** La réponse est « oui » : avec $u_0=0$ ou $u_0=1$, la relation $u_{n+1}=2u_n$ donne des suites différentes.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_0=(-1)^0=1$ : vraie. B : $u_1=(-1)^1=-1$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_2=(-1)^2=1$ : vraie.

**Étape 3 — Réfuter D.**
D : $u_3=(-1)^3=-1$ et non $1$. D est fausse. Les bonnes réponses sont A, B et C. On peut aussi vérifier $u_4=(-1)^4=1$ et $u_5=(-1)^5=-1$, ce qui confirme l'alternance des signes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=1$ », la proposition B : « $u_1=-1$ » et la proposition C : « $u_2=1$ ».`,
    r`**Étape 1 — Remplacer $n$ par $2$.**
La suite est définie pour tout $n\in\mathbb{N}$ par $u_n=\frac{n+1}{n+2}$. Pour $n=2$, on obtient $u_2=\frac{2+1}{2+2}$.

**Étape 2 — Calculer et simplifier.**
On a $u_2=\frac{3}{4}=0{,}75$. Le dénominateur $2+2=4$ est non nul, donc le quotient est bien défini.

**Étape 3 — Conclure.**
La valeur exacte est $\frac{3}{4}$, et sa valeur décimale est $0{,}75$. On vérifie que l'indice utilisé est bien $2$.

> **Conclusion.** La valeur de $u_2$ est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_1=2u_0+3=2\times 1+3=5$ : vraie. B : $u_2=2u_1+3=2\times 5+3=13$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_3=2u_2+3=2\times 13+3=26+3=29$ : vraie.

**Étape 3 — Réfuter D.**
D : on a calculé $u_1=5$ et non $6$ ; l'erreur viendrait d'un oubli du terme $u_0$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=5$ », la proposition B : « $u_2=13$ » et la proposition C : « $u_3=29$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=3$ et $u_{n+1}=2u_n-n$. Pour $n=0$, on obtient $u_1=2u_0-0=2\times 3=6$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise $u_1=6$ : $u_2=2u_1-1=2\times 6-1=12-1=11$.

**Étape 3 — Calculer $u_3$.**
Pour $n=2$, on utilise $u_2=11$ : $u_3=2u_2-2=2\times 11-2=22-2=20$. Le terme $u_3$ vaut donc $20$. On peut vérifier le terme suivant : $u_4=2\times 20-3=40-3=37$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{20}$.`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=2$ et $u_{n+1}=u_n^2+1$. Pour $n=0$, on obtient $u_1=u_0^2+1=2^2+1=4+1=5$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise $u_1=5$ : $u_2=u_1^2+1=5^2+1=25+1=26$.

**Étape 3 — Éliminer les distracteurs.**
A oublierait le carré, B viendrait d'une erreur $4^2+1$ et D d'un ajout de $1$ supplémentaire. C est correcte : $u_2=26$.

> **Conclusion.** La bonne réponse est la proposition C : « $26$ ».`,
    r`**Étape 1 — Remplacer $n$ par $4$.**
La suite est définie par $u_n=3n-1$ pour tout $n\in\mathbb{N}$. Pour $n=4$, on obtient $u_4=3\times 4-1$.

**Étape 2 — Effectuer le calcul.**
On a $3\times 4=12$, donc $u_4=12-1=11$.

**Étape 3 — Conclure.**
Le terme $u_4$ vaut bien $11$, comme annoncé. La réponse est positive. On vérifie aussi $u_0=-1$, $u_1=2$ et $u_2=5$. On peut également calculer $u_3=3\times 3-1=8$ pour contrôler la formule.

> **Conclusion.** La réponse est « oui » : $u_4=11$.`,
    r`**Étape 1 — Reconnaître la définition.**
La suite est donnée par un terme initial $u_0=5$ et par la relation $u_{n+1}=2u_n-3$, qui exprime un terme en fonction du précédent. Elle est donc définie par une relation de récurrence.

**Étape 2 — Éliminer les distracteurs.**
A : $u_1=2\times 5-3=7\ne 5$, donc la suite n'est pas constante. B : $u_1-u_0=2$ mais $u_2-u_1=11-7=4\ne 2$, donc elle n'est pas arithmétique de raison $2$. D : $u_1=7$ alors que $5\times 1=5$, donc la formule explicite proposée est fausse. C est correcte.

**Étape 3 — Conclure.**
La suite est bien définie par une relation de récurrence, avec $u_0=5$ et $u_{n+1}=2u_n-3$.

> **Conclusion.** La bonne réponse est la proposition C : « définie par une relation de récurrence ».`,
  ],
  "1re-suites-p1-s2": [
    r`**Étape 1 — Lire les coordonnées du point.**
Dans le nuage de points d'une suite, le point $M_n$ a pour coordonnées $(n\,;\,u_n)$. Ici, $M_3(3\,;\,7)$ : l'abscisse est l'indice $3$, l'ordonnée est la valeur du terme.

**Étape 2 — Identifier l'ordonnée.**
L'ordonnée du point $M_3$ est donc $u_3$. On lit sur les coordonnées que cette ordonnée vaut $7$.

**Étape 3 — Conclure.**
La valeur de $u_3$ est $7$. On ne confond pas l'abscisse $3$, qui est l'indice, avec l'ordonnée $7$, qui est la valeur du terme.

> **Conclusion.** La valeur de $u_3$ est $\boxed{7}$.`,
    r`**Étape 1 — Associer indice et abscisse.**
Le terme $u_n$ correspond à l'indice $n$. Dans un repère, on porte donc l'indice $n$ en abscisse et la valeur $u_n$ en ordonnée.

**Étape 2 — Identifier le point.**
Le point représentant $u_n$ est donc $M_n$ de coordonnées $(n\,;\,u_n)$. A inverse abscisse et ordonnée, C et D ne correspondent pas à un point associé au terme.

**Étape 3 — Conclure.**
La représentation graphique d'une suite est donc formée des points $M_n(n\,;\,u_n)$, pour les indices $n$ du domaine de définition.

> **Conclusion.** La bonne réponse est la proposition B : « par le point de coordonnées $(n\,;\,u_n)$ ».`,
    r`**Étape 1 — Relire la représentation.**
Une suite est une fonction définie sur une partie de $\mathbb{N}$. Ses points représentatifs sont les points $M_n$ de coordonnées $(n\,;\,u_n)$.

**Étape 2 — Examiner les abscisses.**
L'abscisse du point $M_n$ est l'indice $n$. Or $n$ est un entier naturel, ou un entier à partir d'un certain rang. Les abscisses sont donc bien des entiers.

**Étape 3 — Conclure.**
Les points du nuage sont espacés régulièrement en abscisse, puisque les indices sont des entiers. La réponse est positive. C'est ce caractère discret qui distingue une suite d'une fonction continue.

> **Conclusion.** La réponse est « oui » : les abscisses des points $M_n$ sont les entiers $n$ du domaine de définition.`,
    r`**Étape 1 — Identifier l'abscisse et l'ordonnée.**
Le point $M_n$ a pour coordonnées $(n\,;\,u_n)$. Pour $n=2$, le point $M_2$ a donc pour abscisse $2$ et pour ordonnée $u_2$.

**Étape 2 — Calculer $u_2$.**
La suite est définie par $u_n=2n+1$. Ainsi, $u_2=2\times 2+1=4+1=5$.

**Étape 3 — Conclure.**
L'ordonnée du point $M_2$ est donc $u_2=5$. Le point $M_2$ a pour coordonnées $(2\,;\,5)$.

> **Conclusion.** L'ordonnée du point $M_2$ est $\boxed{5}$.`,
    r`**Étape 1 — Décrire la représentation.**
Pour représenter une suite, on place dans un repère les points $M_n$ de coordonnées $(n\,;\,u_n)$. L'abscisse est l'indice $n$ et l'ordonnée est le terme $u_n$.

**Étape 2 — Comparer avec une courbe.**
Contrairement à une fonction définie sur un intervalle de $\mathbb{R}$, on ne relie pas les points par une courbe continue : le domaine de définition est discret. La représentation est donc un nuage de points isolés.

**Étape 3 — Éliminer les distracteurs.**
A décrit une fonction continue, C et D ne correspondent pas à la représentation d'une suite. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « points isolés $M_n(n\,;\,u_n)$ ».`,
    r`**Étape 1 — Identifier la suite.**
La suite est définie par $u_n=n^2-1$. Le point $M_3$ a pour abscisse $3$ et pour ordonnée $u_3$.

**Étape 2 — Calculer $u_3$.**
On remplace $n$ par $3$ : $u_3=3^2-1=9-1=8$.

**Étape 3 — Conclure.**
L'ordonnée du point $M_3(3\,;\,u_3)$ est donc $8$. On vérifie que le point $M_3$ a bien pour coordonnées $(3\,;\,8)$. On peut aussi calculer $u_0=-1$ et $u_1=0$ pour contrôler les premiers points du nuage.

> **Conclusion.** L'ordonnée du point $M_3$ est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler le principe de la toile d'araignée.**
Pour une suite définie par $u_{n+1}=f(u_n)$, on trace dans un repère la courbe de la fonction $f$ et la droite d'équation $y=x$.

**Étape 2 — Expliquer l'utilité de chaque élément.**
La courbe de $f$ permet de passer de l'abscisse $u_n$ à l'ordonnée $f(u_n)=u_{n+1}$. La droite $y=x$ permet de reporter cette ordonnée en abscisse pour poursuivre la construction.

**Étape 3 — Éliminer les distracteurs.**
B oublie la droite $y=x$, C utilise une droite qui n'a pas ce rôle et D ne correspond pas à un diagramme en toile d'araignée. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « la courbe de $f$ et la droite $y=x$ ».`,
    r`**Étape 1 — Identifier les abscisses.**
Le point $M_n$ a pour abscisse $n$ et le point $M_p$ a pour abscisse $p$. Or on suppose $n\ne p$.

**Étape 2 — Comparer.**
Deux nombres entiers différents ont des abscisses différentes dans le repère. Les points $M_n$ et $M_p$ ne peuvent donc pas avoir la même abscisse : ils sont situés sur des droites verticales distinctes.

**Étape 3 — Conclure.**
La réponse est négative. C'est cohérent avec le fait qu'une suite est une fonction : à un indice $n$ donné correspond un seul terme $u_n$, et deux indices distincts donnent deux abscisses distinctes.

> **Conclusion.** La réponse est « non » : si $n\ne p$, alors les abscisses $n$ et $p$ sont différentes.`,
    r`**Étape 1 — Vérifier A et B.**
A : $M_0$ a pour abscisse $0$ et pour ordonnée $u_0=3\times 0-2=-2$, donc $M_0(0\,;\,-2)$ : vraie. B : $u_1=3\times 1-2=1$, donc $M_1(1\,;\,1)$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_2=3\times 2-2=6-2=4$, donc $M_2(2\,;\,4)$ : vraie.

**Étape 3 — Réfuter D.**
D : $u_3=3\times 3-2=9-2=7$, donc $M_3(3\,;\,7)$ et non $M_3(3\,;\,6)$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $M_0$ a pour coordonnées $(0\,;\,-2)$ », la proposition B : « $M_1$ a pour coordonnées $(1\,;\,1)$ » et la proposition C : « $M_2$ a pour coordonnées $(2\,;\,4)$ ».`,
    r`**Étape 1 — Identifier l'abscisse du point.**
Le point $M_1$ a pour abscisse l'indice $1$ et pour ordonnée le terme $u_1$. La suite est définie par $u_n=\frac{1}{n+1}$ pour $n\ge 0$.

**Étape 2 — Calculer $u_1$.**
On remplace $n$ par $1$ : $u_1=\frac{1}{1+1}=\frac{1}{2}=0{,}5$.

**Étape 3 — Conclure.**
L'ordonnée du point $M_1$ est donc $0{,}5$, et ce point a pour coordonnées $(1\,;\,0{,}5)$. On ne remplace pas $n$ par $0$, car on demande le point $M_1$.

> **Conclusion.** L'ordonnée du point $M_1$ est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Première lecture sur la courbe.**
On part de $u_0=1$ sur l'axe des abscisses. On monte verticalement jusqu'à la courbe de $f(x)=x^2+1$. L'ordonnée du point obtenu est $f(1)=1^2+1=2$.

**Étape 2 — Projection sur la droite $y=x$.**
On joint ce point à la droite $y=x$ horizontalement. Le point d'intersection a pour coordonnées $(2\,;\,2)$, car il a la même abscisse et la même ordonnée.

**Étape 3 — Lire la valeur sur l'axe des abscisses.**
On redescend verticalement sur l'axe des abscisses et on lit la valeur $2$. On a bien obtenu $u_1=f(u_0)=2$.

> **Conclusion.** La valeur lue sur l'axe des abscisses est $\boxed{2}$.`,
    r`**Étape 1 — Se placer sur l'axe des abscisses.**
Pour construire la toile d'araignée de $u_{n+1}=f(u_n)$, on commence par placer $u_0$ sur l'axe des abscisses du repère.

**Étape 2 — Rejoindre la courbe.**
On trace ensuite une verticale depuis le point d'abscisse $u_0$ jusqu'à la courbe de $f$. L'ordonnée du point d'intersection est $f(u_0)=u_1$.

**Étape 3 — Éliminer les distracteurs.**
B et C ne correspondent pas à la construction, et D relierait directement deux points sans utiliser la courbe de $f$. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « partir de $u_0$ sur l'axe des abscisses et rejoindre la courbe de $f$ ».`,
    r`**Étape 1 — Comprendre le rôle de la droite $y=x$.**
Dans la toile d'araignée, après avoir lu l'ordonnée $f(u_n)=u_{n+1}$ sur la courbe de $f$, on rejoint horizontalement la droite d'équation $y=x$.

**Étape 2 — Expliquer le report.**
Sur la droite $y=x$, tout point a la même abscisse et la même ordonnée. Le point d'ordonnée $u_{n+1}$ a donc pour abscisse $u_{n+1}$, ce qui permet de reporter cette valeur sur l'axe des abscisses.

**Étape 3 — Conclure.**
La droite $y=x$ sert bien à transformer une ordonnée en abscisse pour poursuivre la construction. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la droite $y=x$ permet de reporter l'ordonnée $u_{n+1}$ sur l'axe des abscisses.`,
    r`**Étape 1 — Vérifier A et B.**
A : le point $M_0$ a pour coordonnées $(0\,;\,u_0)=(0\,;\,2)$ : vraie. B : $u_1=u_0^2-2=2^2-2=4-2=2$, donc $M_1(1\,;\,2)$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_2=u_1^2-2=2^2-2=2$, donc $M_2(2\,;\,2)$ : vraie.

**Étape 3 — Réfuter D.**
D : on a calculé $u_1=2$ et non $4$ ; le point $M_1$ a pour coordonnées $(1\,;\,2)$. D est fausse. Les bonnes réponses sont A, B et C. La suite est constante à partir du rang $1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $M_0$ a pour coordonnées $(0\,;\,2)$ », la proposition B : « $M_1$ a pour coordonnées $(1\,;\,2)$ » et la proposition C : « $M_2$ a pour coordonnées $(2\,;\,2)$ ».`,
    r`**Étape 1 — Identifier l'ordonnée cherchée.**
Le point $M_5$ a pour abscisse $5$ et pour ordonnée $u_5$. La suite est définie par $u_n=(-1)^n$.

**Étape 2 — Calculer $u_5$.**
On a $u_5=(-1)^5$. Comme $5$ est impair, $(-1)^5=-1$.

**Étape 3 — Conclure.**
L'ordonnée du point $M_5$ est donc $-1$. Le point $M_5$ a pour coordonnées $(5\,;\,-1)$. On peut vérifier que le point $M_4$ a pour ordonnée $u_4=(-1)^4=1$, ce qui confirme l'alternance des points entre les ordonnées $1$ et $-1$.

> **Conclusion.** L'ordonnée du point $M_5$ est $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : les indices sont $n=0,1,2,3$, donc les abscisses sont $0$, $1$, $2$ et $3$ : vraie. B : $u_0=1$, $u_1=3$, $u_2=5$ et $u_3=7$, donc les ordonnées sont $1$, $3$, $5$ et $7$ : vraie.

**Étape 2 — Vérifier C.**
C : les points $M_n(n\,;\,2n+1)$ vérifient tous $y=2x+1$. Ils sont donc alignés sur cette droite : vraie.

**Étape 3 — Réfuter D.**
D : la représentation d'une suite est un nuage de points isolés, pas une courbe continue. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « les abscisses sont $0$, $1$, $2$ et $3$ », la proposition B : « les ordonnées correspondantes sont $1$, $3$, $5$ et $7$ » et la proposition C : « les points sont alignés ».`,
    r`**Étape 1 — Première lecture sur la courbe.**
On part de $u_0=2$ sur l'axe des abscisses et on rejoint la courbe de $f(x)=x^2$. L'ordonnée du point obtenu est $f(2)=2^2=4$.

**Étape 2 — Projection sur la droite $y=x$.**
On rejoint horizontalement la droite $y=x$. Le point d'intersection a pour coordonnées $(4\,;\,4)$, car sur cette droite l'abscisse égale l'ordonnée.

**Étape 3 — Conclure.**
On lit donc $4$ sur l'axe des abscisses. On retrouve bien $u_1=f(u_0)=4$. La construction se poursuivrait avec $u_2=f(4)=16$.

> **Conclusion.** La valeur obtenue sur l'axe des abscisses est $\boxed{4}$.`,
    r`**Étape 1 — Relier la lecture à la suite.**
La suite est définie par $u_{n+1}=f(u_n)$. En partant de $u_0$ sur l'axe des abscisses, la verticale coupe la courbe de $f$ au point d'abscisse $u_0$ et d'ordonnée $f(u_0)$.

**Étape 2 — Identifier l'ordonnée.**
Or $f(u_0)=u_1$ par définition de la suite. L'ordonnée lue sur la courbe est donc $u_1$, et non $u_0$ ni $u_2$.

**Étape 3 — Éliminer les distracteurs.**
A correspondrait à l'abscisse de départ, B au terme suivant après un aller-retour complet, D à l'axe des abscisses. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $u_1$ ».`,
    r`**Étape 1 — Rappeler la nature d'une suite.**
Une suite est une fonction définie sur une partie de $\mathbb{N}$. Sa représentation graphique est donc un ensemble de points isolés $M_n(n\,;\,u_n)$, appelé nuage de points.

**Étape 2 — Comparer avec une courbe continue.**
Une courbe continue passerait par une infinité de points d'abscisses réelles et donnerait des valeurs entre les termes. Cela ne correspond plus à la suite, qui n'est définie que pour des indices entiers.

**Étape 3 — Conclure.**
Une suite ne peut pas être représentée par une courbe continue sans changer sa nature discrète. La réponse est négative. On peut en revanche relier les points par des pointillés pour guider l'œil, sans que cela fasse partie de la représentation stricte.

> **Conclusion.** La réponse est « non » : la représentation d'une suite est un nuage de points isolés, pas une courbe continue.`,
    r`**Étape 1 — Identifier les coordonnées du point.**
Pour la suite $u_n=n^2$, le point $M_n$ a pour coordonnées $(n\,;\,u_n)$. Pour $n=3$, l'abscisse est donc $3$ et l'ordonnée est $u_3$.

**Étape 2 — Calculer $u_3$.**
On remplace $n$ par $3$ : $u_3=3^2=9$.

**Étape 3 — Éliminer les distracteurs.**
Le point $M_3$ a pour coordonnées $(3\,;\,9)$. A donnerait $6$ au lieu de $9$, B $12$, et C inverse abscisse et ordonnée. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $(3\,;\,9)$ ».`,
  ],
  "1re-suites-p1-s3": [
    r`**Étape 1 — Identifier la suite.**
La suite est définie par $u_n=n^2$ pour tout $n\in\mathbb{N}$. C'est la suite des carrés des entiers naturels.

**Étape 2 — Remplacer $n$ par $5$.**
On obtient $u_5=5^2=5\times 5=25$.

**Étape 3 — Conclure.**
Le terme d'indice $5$ vaut $25$. Les premiers carrés sont $0$, $1$, $4$, $9$, $16$ et $25$. On ne confond pas $n^2$ avec $2n$ : ici $2\times 5=10$, qui est différent de $25$.

> **Conclusion.** La valeur de $u_5$ est $\boxed{25}$.`,
    r`**Étape 1 — Relire la définition d'une suite constante.**
Une suite est constante lorsque tous ses termes sont égaux : il existe un réel $c$ tel que $u_n=c$ pour tout $n$ du domaine de définition.

**Étape 2 — Examiner les propositions.**
A : $u_n=3$ pour tout $n$, donc tous les termes valent $3$ : la suite est constante. B : $u_n=n$ prend les valeurs $0$, $1$, $2$, etc. et n'est pas constante. C : $u_n=n^2$ varie également. D : $u_n=(-1)^n$ alterne entre $1$ et $-1$.

**Étape 3 — Conclure.**
La seule suite constante est la suite $u_n=3$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n=3$ ».`,
    r`**Étape 1 — Appliquer la définition.**
La suite est définie par $u_n=5$ pour tout $n\in\mathbb{N}$. La valeur de $u_n$ ne dépend pas de $n$ : elle vaut toujours $5$.

**Étape 2 — Vérifier quelques termes.**
On a $u_0=5$, $u_1=5$, $u_2=5$ et $u_3=5$. Tous les termes sont égaux au même nombre $5$.

**Étape 3 — Conclure.**
La suite est donc constante, égale à $5$. La réponse est positive. Sa représentation graphique est un nuage de points alignés sur la droite horizontale d'équation $y=5$.

> **Conclusion.** La réponse est « oui » : la suite définie par $u_n=5$ est constante.`,
    r`**Étape 1 — Identifier la suite harmonique.**
La suite est définie par $u_n=\frac{1}{n}$ pour $n\ge 1$. C'est la suite harmonique, définie à partir du rang $1$ seulement.

**Étape 2 — Remplacer $n$ par $4$.**
On obtient $u_4=\frac{1}{4}=0{,}25$.

**Étape 3 — Conclure.**
La valeur exacte est $\frac{1}{4}$, et sa valeur décimale est $0{,}25$. On vérifie que l'indice $4$ appartient bien au domaine $n\ge 1$.

> **Conclusion.** La valeur de $u_4$ est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Relire la suite des carrés.**
La suite des carrés est définie par $u_n=n^2$ pour tout $n\in\mathbb{N}$. Ses premiers termes sont $0$, $1$, $4$, $9$, $16$.

**Étape 2 — Éliminer les distracteurs.**
A définit la suite des entiers $u_n=n$. C définit les nombres pairs $u_n=2n$. D définit la suite géométrique $u_n=2^n$. B correspond bien à $u_n=n^2$.

**Étape 3 — Conclure.**
La suite des carrés est donc définie par la formule $u_n=n^2$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n=n^2$ ».`,
    r`**Étape 1 — Appliquer la formule.**
La suite est définie par $u_n=(-1)^n$ pour tout $n\in\mathbb{N}$. Pour $n=7$, on obtient $u_7=(-1)^7$.

**Étape 2 — Déterminer le signe.**
L'entier $7$ est impair, donc $(-1)^7=-1$. En effet, $(-1)^7=(-1)\times(-1)^6=(-1)\times 1=-1$.

**Étape 3 — Conclure.**
Le terme d'indice $7$ vaut $-1$. On retiendra que $(-1)^n$ vaut $1$ pour $n$ pair et $-1$ pour $n$ impair.

> **Conclusion.** La valeur de $u_7$ est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer le rapport de deux termes consécutifs.**
Pour $u_n=2^n$, on a $u_{n+1}=2^{n+1}=2\times 2^n$. Ainsi, le quotient $\frac{u_{n+1}}{u_n}$ vaut $2$ pour tout $n\in\mathbb{N}$.

**Étape 2 — Reconnaître la nature.**
Le rapport entre deux termes consécutifs est constant et égal à $2$. La suite est donc géométrique de raison $2$ et de premier terme $u_0=2^0=1$.

**Étape 3 — Éliminer les distracteurs.**
A est fausse car les termes $1$, $2$, $4$, $8$ ne sont pas égaux. B est fausse car la différence $u_{n+1}-u_n$ n'est pas constante. D est fausse car tous les termes sont positifs. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « géométrique de raison $2$ ».`,
    r`**Étape 1 — Examiner la formule.**
La suite harmonique est définie par $u_n=\frac{1}{n}$ pour $n\ge 1$. Le dénominateur est $n$, qui doit être non nul pour que le quotient existe.

**Étape 2 — Tester $n=0$.**
En remplaçant $n$ par $0$, on obtiendrait $u_0=\frac{1}{0}$, ce qui n'a pas de sens. Le terme $u_0$ n'est donc pas défini.

**Étape 3 — Conclure.**
La suite harmonique n'est pas définie en $n=0$ ; son domaine de définition commence à $n=1$. La réponse est négative. On écrira toujours la condition $n\ge 1$ avec cette suite.

> **Conclusion.** La réponse est « non » : $u_0=\frac{1}{0}$ n'existe pas, la suite commence au rang $1$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_0=0^2=0$ : vraie. B : $u_1=1^2=1$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_2=2^2=4$ : vraie.

**Étape 3 — Réfuter D.**
D : $u_3=3^2=9$ et non $6$ ; l'erreur viendrait d'une confusion avec $2\times 3=6$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=0$ », la proposition B : « $u_1=1$ » et la proposition C : « $u_2=4$ ».`,
    r`**Étape 1 — Identifier la suite géométrique.**
La suite est définie par $u_n=3^n$ pour tout $n\in\mathbb{N}$. C'est une suite géométrique de raison $3$ et de premier terme $u_0=3^0=1$.

**Étape 2 — Remplacer $n$ par $3$.**
On obtient $u_3=3^3=3\times 3\times 3=27$.

**Étape 3 — Conclure.**
Le terme d'indice $3$ vaut $27$. On peut vérifier les termes précédents : $u_0=1$, $u_1=3$, $u_2=9$ et $u_3=27$, en multipliant bien par $3$ à chaque étape.

> **Conclusion.** La valeur de $u_3$ est $\boxed{27}$.`,
    r`**Étape 1 — Identifier la raison.**
La suite est définie par $u_n=\left(\frac12\right)^n$ pour tout $n\in\mathbb{N}$. C'est une suite géométrique de raison $\frac12$ et de premier terme $u_0=1$.

**Étape 2 — Calculer $u_3$.**
On obtient $u_3=\left(\frac12\right)^3=\frac{1}{2^3}=\frac{1}{8}=0{,}125$.

**Étape 3 — Conclure.**
Le terme d'indice $3$ vaut $\frac{1}{8}$, soit $0{,}125$. On peut vérifier que $u_1=\frac12$, $u_2=\frac14$ et $u_3=\frac18$ en multipliant par $\frac12$ à chaque étape.

> **Conclusion.** La valeur de $u_3$ est $\boxed{0{,}125}$.`,
    r`**Étape 1 — Définir une suite alternée.**
Une suite alternée change de signe à chaque rang : ses termes sont alternativement positifs et négatifs. La suite $u_n=(-1)^n$ vérifie $u_0=1$, $u_1=-1$, $u_2=1$, etc.

**Étape 2 — Éliminer les distracteurs.**
A : $u_n=n$ est positive ou nulle, donc pas alternée. B : $u_n=n^2$ est positive ou nulle. D : $u_n=\frac{1}{n}$ est strictement positive pour $n\ge 1$. C est la seule suite alternée.

**Étape 3 — Conclure.**
La suite alternée est $u_n=(-1)^n$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=(-1)^n$ ».`,
    r`**Étape 1 — Calculer le rapport de deux termes consécutifs.**
Pour $u_n=4^n$, on a $u_{n+1}=4^{n+1}=4\times 4^n$. Le quotient $\frac{u_{n+1}}{u_n}$ vaut donc $4$ pour tout $n\in\mathbb{N}$.

**Étape 2 — Reconnaître la définition.**
Le rapport entre deux termes consécutifs est constant, égal à $4$. La suite est donc géométrique de raison $4$ et de premier terme $u_0=4^0=1$.

**Étape 3 — Conclure.**
La suite $u_n=4^n$ est bien une suite géométrique. La réponse est positive. Ses premiers termes sont $1$, $4$, $16$, $64$.

> **Conclusion.** La réponse est « oui » : la suite $u_n=4^n$ est géométrique de raison $4$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_0=(-1)^0=1$ : vraie. B : $u_1=(-1)^1=-1$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_2=(-1)^2=1$ : vraie.

**Étape 3 — Réfuter D.**
D : la suite prend successivement les valeurs $1$, $-1$, $1$, $-1$. Elle n'est pas croissante, puisque $u_1=-1<u_0=1$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=1$ », la proposition B : « $u_1=-1$ » et la proposition C : « $u_2=1$ ».`,
    r`**Étape 1 — Calculer chaque terme.**
Pour la suite harmonique $u_n=\frac{1}{n}$ avec $n\ge 1$, on a $u_2=\frac{1}{2}$ et $u_4=\frac{1}{4}$.

**Étape 2 — Additionner.**
On cherche $u_2+u_4=\frac{1}{2}+\frac{1}{4}$. On met au même dénominateur : $\frac{1}{2}=\frac{2}{4}$, donc $\frac{2}{4}+\frac{1}{4}=\frac{3}{4}=0{,}75$.

**Étape 3 — Conclure.**
La somme vaut $\frac{3}{4}$, soit $0{,}75$. On vérifie que les indices $2$ et $4$ sont bien supérieurs ou égaux à $1$.

> **Conclusion.** La valeur de $u_2+u_4$ est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $u_n=3^n$ a pour raison $3$ : géométrique. B : $v_n=(-2)^n$ a pour raison $-2$ : géométrique. C : $w_n=\left(\frac12\right)^n$ a pour raison $\frac12$ : géométrique.

**Étape 2 — Réfuter D.**
D : pour $t_n=n^2$, on a $t_0=0$, $t_1=1$, $t_2=4$. Le quotient $\frac{t_2}{t_1}=4$ alors que $\frac{t_1}{t_0}$ n'est pas défini et que $\frac{t_3}{t_2}=\frac{9}{4}\ne 4$. Le rapport entre termes consécutifs n'est pas constant : la suite n'est pas géométrique.

**Étape 3 — Conclure.**
Les suites géométriques sont $u_n=3^n$, $v_n=(-2)^n$ et $w_n=\left(\frac12\right)^n$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=3^n$ », la proposition B : « $v_n=(-2)^n$ » et la proposition C : « $w_n=\left(\frac12\right)^n$ ».`,
    r`**Étape 1 — Calculer $u_5$.**
La suite est définie par $u_n=2^n$. Pour $n=5$, on obtient $u_5=2^5=32$.

**Étape 2 — Calculer $u_3$.**
Pour $n=3$, on obtient $u_3=2^3=8$.

**Étape 3 — Faire la différence.**
On a $u_5-u_3=32-8=24$. On vérifie que $u_4=16$ et que la suite double bien à chaque rang : $8$, $16$, $32$. On peut aussi calculer $u_5-u_3=2^3(2^2-1)=8\times 3=24$, ce qui confirme le résultat.

> **Conclusion.** La valeur de $u_5-u_3$ est $\boxed{24}$.`,
    r`**Étape 1 — Étudier chaque suite.**
A : $u_n=3$ est constante, donc ni strictement croissante ni non constante. B : $u_n=-n$ est décroissante car $-1<0$; elle est arithmétique de raison $-1$. C : $u_n=(-1)^n$ alterne entre $1$ et $-1$, elle n'est pas croissante.

**Étape 2 — Vérifier D.**
D : $u_n=n^2$ vérifie $u_0=0$, $u_1=1$, $u_2=4$, $u_3=9$. Comme $n\ge 0$, on a $(n+1)^2-n^2=2n+1>0$, donc la suite est strictement croissante. La différence $u_{n+1}-u_n=2n+1$ n'est pas constante, donc elle n'est pas arithmétique.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne conviennent pas ; D est croissante et non arithmétique. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $u_n=n^2$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**
La suite est définie par $u_n=(-1)^n$. On a $u_0=1$, $u_1=-1$, $u_2=1$ et $u_3=-1$.

**Étape 2 — Comparer deux termes consécutifs.**
On a $u_0=1$ et $u_1=-1$, donc $u_1<u_0$. La suite commence par diminuer, puis $u_2=1>u_1=-1$ : elle augmente ensuite. Elle n'est donc pas croissante.

**Étape 3 — Conclure.**
La suite alterne entre $1$ et $-1$ et n'est pas monotone. La réponse est négative. On ne confond pas une suite alternée avec une suite croissante ou décroissante.

> **Conclusion.** La réponse est « non » : la suite $u_n=(-1)^n$ alterne entre $1$ et $-1$ et n'est pas croissante.`,
    r`**Étape 1 — Identifier la suite.**
La suite est définie par $u_n=\left(\frac12\right)^n$ pour tout $n\in\mathbb{N}$. C'est une suite géométrique de raison $\frac12$ et de premier terme $u_0=1$.

**Étape 2 — Calculer $u_3$.**
On remplace $n$ par $3$ : $u_3=\left(\frac12\right)^3=\frac{1^3}{2^3}=\frac{1}{8}$.

**Étape 3 — Éliminer les distracteurs.**
A donne $3$, qui est l'indice ; C donnerait $\frac{1}{2\times 3}=\frac16$ ; D est négatif alors que toutes les puissances de $\frac12$ sont positives. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac18$ ».`,
  ],
  "1re-suites-p2-s0": [
    r`**Étape 1 — Rappeler la définition.**
Une suite $(u_n)$ est croissante si chaque terme est inférieur ou égal au suivant : $u_{n+1} \ge u_n$ pour tout $n \in \mathbb{N}$. Cette inégalité peut aussi s'écrire $u_{n+1} - u_n \ge 0$.

**Étape 2 — Comparer les autres propositions.**
B $u_{n+1} \le u_n$ caractérise une suite décroissante. C $u_{n+1} > u_n$ caractérise une suite strictement croissante, ce qui est plus exigeant que « croissante ». D $u_{n+1} = u_n$ caractérise une suite constante.

**Étape 3 — Conclure.**
La définition au sens large correspond à l'inégalité $u_{n+1} \ge u_n$ pour tout $n$. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « $u_{n+1} \ge u_n$ pour tout $n \in \mathbb{N}$ ».`,
    r`**Étape 1 — Rappeler la définition du sens strict.**
Une suite $(u_n)$ est strictement décroissante si chaque terme est strictement supérieur au suivant : $u_{n+1} < u_n$ pour tout $n$.

**Étape 2 — Éliminer les autres propositions.**
A $u_{n+1} \ge u_n$ caractérise une suite croissante. B $u_{n+1} \le u_n$ caractérise une suite décroissante au sens large, sans exiger la stricte inégalité. D $u_{n+1} = u_n$ caractérise une suite constante.

**Étape 3 — Conclure.**
La strict décroissance correspond à l'inégalité stricte $u_{n+1} < u_n$ pour tout entier $n$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $u_{n+1} < u_n$ pour tout $n$ ».`,
    r`**Étape 1 — Calculer $u_0$.**
On remplace $n$ par $0$ dans $u_n = 3n - 2$ : $u_0 = 3 \times 0 - 2 = -2$.

**Étape 2 — Calculer $u_1$.**
On remplace $n$ par $1$ : $u_1 = 3 \times 1 - 2 = 1$.

**Étape 3 — Calculer la différence.**
On obtient $u_1 - u_0 = 1 - (-2) = 3$. Cette valeur positive est cohérente avec le fait que la suite $u_n = 3n - 2$ est croissante. Plus généralement, on calcule $u_{n+1} - u_n = 3(n+1) - 2 - (3n - 2) = 3$ : la différence est constante et strictement positive, donc la suite est strictement croissante.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Comprendre une suite constante.**
Une suite constante vérifie $u_{n+1} = u_n$ pour tout $n \in \mathbb{N}$. En particulier, on a à la fois $u_{n+1} \ge u_n$ et $u_{n+1} \le u_n$ pour tout $n$.

**Étape 2 — Appliquer la définition de la monotonie.**
Une suite est monotone si elle est croissante ou décroissante. Une suite constante est croissante et décroissante au sens large : elle est donc monotone.

**Étape 3 — Conclure.**
L'affirmation est vraie. Le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer deux termes successifs.**
Pour tout $n \in \mathbb{N}$, $u_n = 5$. Ainsi $u_0 = 5$, $u_1 = 5$, et plus généralement $u_{n+1} = 5 = u_n$.

**Étape 2 — Interpréter l'égalité.**
On a $u_{n+1} - u_n = 0$ pour tout $n$. La suite n'est ni strictement croissante ni strictement décroissante, et elle n'est pas non plus non monotone.

**Étape 3 — Choisir la proposition.**
Une suite dont tous les termes sont égaux à $5$ est constante. La proposition C est correcte ; A, B et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « constante ».`,
    r`**Étape 1 — Calculer la différence de deux termes successifs.**
Pour $u_n = 4 - 3n$, on a $u_{n+1} - u_n = (4 - 3(n+1)) - (4 - 3n) = 4 - 3n - 3 - 4 + 3n = -3$.

**Étape 2 — Étudier le signe.**
La différence vaut $-3 < 0$ pour tout $n \in \mathbb{N}$. Donc $u_{n+1} < u_n$ pour tout $n$.

**Étape 3 — Conclure.**
La suite est strictement décroissante. La proposition B est la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition B : « strictement décroissante ».`,
    r`**Étape 1 — Calculer $u_1$.**
Avec $u_n = -2n + 5$, on obtient $u_1 = -2 \times 1 + 5 = 3$.

**Étape 2 — Calculer $u_2$.**
On obtient $u_2 = -2 \times 2 + 5 = -4 + 5 = 1$.

**Étape 3 — Calculer la différence.**
On a $u_2 - u_1 = 1 - 3 = -2$. Cette différence négative est cohérente avec la décroissance de la suite. Plus généralement, on calcule $u_{n+1} - u_n = -2(n+1) + 5 - (-2n + 5) = -2$ : la différence est constante, égale à $-2$, donc la suite est strictement décroissante. On peut aussi vérifier directement $u_1 - u_0 = 3 - 5 = -2$.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
    r`**Étape 1 — Analyser les inégalités données.**
On sait que $u_1 < u_2$, donc $u_2 - u_1 > 0$, et que $u_3 < u_2$, donc $u_2 - u_3 > 0$. Ainsi le terme $u_2$ est strictement plus grand que ses deux voisins $u_1$ et $u_3$.

**Étape 2 — Raisonner par l'absurde.**
Si la suite était croissante, on aurait $u_1 \le u_2 \le u_3$, ce qui contredit $u_3 < u_2$. Si elle était décroissante, on aurait $u_1 \ge u_2 \ge u_3$, ce qui contredit $u_1 < u_2$.

**Étape 3 — Conclure.**
La suite ne peut être ni croissante ni décroissante : elle n'est pas monotone. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Éliminer les suites décroissantes ou constantes.**
A $u_n = -2n + 1$ a pour différence $u_{n+1} - u_n = -2 < 0$ : elle est strictement décroissante. D $u_n = 5$ est constante.

**Étape 2 — Étudier $u_n = 3^n$.**
Pour tout $n \in \mathbb{N}$, $u_{n+1} = 3^{n+1} = 3 \times 3^n = 3u_n$. Comme $u_n > 0$ et $3 > 1$, on a $u_{n+1} > u_n$ : la suite est strictement croissante.

**Étape 3 — Éliminer $(-1)^n$.**
La suite $u_n = (-1)^n$ alterne les valeurs $1$ et $-1$ : $u_0 = 1$, $u_1 = -1$, $u_2 = 1$. Elle n'est pas monotone. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n = 3^n$ ».`,
    r`**Étape 1 — Calculer $u_0$.**
Avec $u_n = 7 - 5n$, on a $u_0 = 7 - 5 \times 0 = 7$.

**Étape 2 — Calculer $u_1$.**
On a $u_1 = 7 - 5 \times 1 = 2$.

**Étape 3 — Calculer la différence.**
On obtient $u_1 - u_0 = 2 - 7 = -5$. On retrouve bien la différence constante $u_{n+1} - u_n = -5$ de cette suite arithmétique. En effet, $u_{n+1} - u_n = 7 - 5(n+1) - (7 - 5n) = -5$ pour tout $n$, ce qui confirme que la suite est strictement décroissante.

> **Conclusion.** La réponse est $\boxed{-5}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n = (-1)^n$, on obtient $u_0 = 1$, $u_1 = -1$, $u_2 = 1$ et $u_3 = -1$. Les termes alternent entre $1$ et $-1$.

**Étape 2 — Comparer des termes successifs.**
On a $u_1 < u_0$ mais $u_2 > u_1$. Il existe donc des rangs où la suite augmente et d'autres où elle diminue. Elle n'est ni croissante ni décroissante.

**Étape 3 — Choisir la proposition.**
La suite n'est pas monotone, ce qui correspond à la proposition D. A, B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « elle n'est pas monotone ».`,
    r`**Étape 1 — Calculer la différence $u_{n+1} - u_n$.**
Pour $u_n = n^2 - 4n$, on a $u_{n+1} - u_n = (n+1)^2 - 4(n+1) - (n^2 - 4n) = n^2 + 2n + 1 - 4n - 4 - n^2 + 4n = 2n - 3$.

**Étape 2 — Résoudre l'inégalité.**
On cherche $u_{n+1} - u_n \ge 0$, c'est-à-dire $2n - 3 \ge 0$, ce qui donne $2n \ge 3$, puis $n \ge 1{,}5$.

**Étape 3 — Tenir compte de $n$ entier.**
Le plus petit entier $n \in \mathbb{N}$ vérifiant $n \ge 1{,}5$ est $n = 2$. On vérifie : $u_3 - u_2 = 2 \times 2 - 3 = 1 \ge 0$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Recalculer la différence.**
Pour $u_n = n^2 - 4n$, on a $u_{n+1} - u_n = 2n - 3$. Cette différence change de signe selon les valeurs de $n$ : elle vaut $-3$ pour $n = 0$ et $1$ pour $n = 2$.

**Étape 2 — Mettre en évidence deux évolutions contraires.**
On a $u_1 - u_0 = -3 < 0$ : le terme diminue de $u_0$ à $u_1$. Mais $u_3 - u_2 = 1 > 0$ : le terme augmente de $u_2$ à $u_3$.

**Étape 3 — Conclure.**
La suite décroît d'abord puis croît : elle n'est pas monotone. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Éliminer les suites croissantes.**
A $u_n = n^2$ vérifie $u_{n+1} - u_n = 2n + 1 > 0$ pour tout $n \in \mathbb{N}$ : elle est strictement croissante. C $u_n = 3n$ a pour différence $3 > 0$ : elle est strictement croissante. D $u_n = n + 1$ a pour différence $1 > 0$ : elle est aussi strictement croissante.

**Étape 2 — Étudier $u_n = \frac{1}{n}$ pour $n \ge 1$.**
On a $u_{n+1} - u_n = \frac{1}{n+1} - \frac{1}{n} = \frac{n - (n+1)}{n(n+1)} = \frac{-1}{n(n+1)} < 0$ pour tout $n \ge 1$.

**Étape 3 — Conclure.**
La suite $u_n = \frac{1}{n}$ est strictement décroissante. La proposition B est la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n = \frac{1}{n}$ pour $n \ge 1$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
On part de $u_0 = 5$ et on applique $u_{n+1} = u_n - 4$. Ainsi $u_1 = u_0 - 4 = 5 - 4 = 1$.

**Étape 2 — Calculer $u_2$.**
On obtient $u_2 = u_1 - 4 = 1 - 4 = -3$.

**Étape 3 — Calculer $u_3$.**
Enfin, $u_3 = u_2 - 4 = -3 - 4 = -7$. On peut vérifier la formule générale $u_n = 5 - 4n$, qui donne $u_3 = 5 - 12 = -7$. En effet, chaque terme est obtenu en retranchant $4$ au précédent, donc $u_{n+1} - u_n = -4 < 0$ pour tout $n$ : la suite est strictement décroissante.

> **Conclusion.** La réponse est $\boxed{-7}$.`,
    r`**Étape 1 — Écrire la croissance sous forme d'inégalité.**
La suite $(u_n)$ est croissante signifie : pour tout $n \in \mathbb{N}$, $u_{n+1} \ge u_n$. La négation de cette affirmation universelle est une affirmation existentielle.

**Étape 2 — Nier l'inégalité.**
La négation de $u_{n+1} \ge u_n$ est $u_{n+1} < u_n$. Ainsi, dire que la suite n'est pas croissante signifie qu'il existe au moins un entier $n$ tel que $u_{n+1} < u_n$.

**Étape 3 — Éliminer les autres propositions.**
A et C décrivent des comportements valables pour tout $n$, ce qui est beaucoup plus fort et ne correspond pas à la négation. D décrit une suite constante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « il existe au moins un $n \in \mathbb{N}$ tel que $u_{n+1} < u_n$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $u_{n+1} > u_n$ pour tout $n$, alors en particulier $u_{n+1} \ge u_n$ pour tout $n$ : la suite est croissante, donc monotone. A est vraie. B : pour une suite constante, $u_{n+1} = u_n$ pour tout $n$, donc on a à la fois $u_{n+1} \ge u_n$ et $u_{n+1} \le u_n$ ; elle est croissante et décroissante au sens large. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : la suite $u_n = (-1)^n$ alterne $1$ et $-1$ ; elle n'est ni croissante ni décroissante, donc elle n'est pas monotone. C est vraie. D : $u_{n+1} > u_n$ pour tout $n$ caractérise une suite strictement croissante, pas strictement décroissante. D est fausse.

**Étape 3 — Conclure.**
Les trois propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une suite strictement croissante est croissante, donc monotone. », la proposition B : « Une suite constante est à la fois croissante et décroissante au sens large. » et la proposition C : « Une suite peut n'être ni croissante ni décroissante. ».`,
    r`**Étape 1 — Calculer la différence générale.**
Pour $u_n = n^2 - 4n$, on a $u_{n+1} - u_n = (n+1)^2 - 4(n+1) - (n^2 - 4n) = 2n - 3$.

**Étape 2 — Vérifier A et B.**
A : pour $n = 0$, $u_1 - u_0 = 2 \times 0 - 3 = -3$. A est vraie. B : pour $n = 2$, $u_3 - u_2 = 2 \times 2 - 3 = 1$. B est vraie.

**Étape 3 — Vérifier C et réfuter D.**
C : la différence $2n - 3$ vaut $-3$ en $n = 0$ et $1$ en $n = 2$ ; elle change de signe, donc la suite décroît puis croît et n'est pas monotone. C est vraie. D : la suite n'est pas strictement croissante sur $\mathbb{N}$ puisque $u_1 - u_0 = -3 < 0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1 - u_0 = -3$ », la proposition B : « $u_3 - u_2 = 1$ » et la proposition C : « la suite $(u_n)$ n'est pas monotone ».`,
    r`**Étape 1 — Étudier A et B.**
A : $u_n = 3n - 5$ a pour différence $u_{n+1} - u_n = 3 > 0$ : elle est strictement croissante, donc monotone. A est vraie. B : $u_n = -2n + 7$ a pour différence $u_{n+1} - u_n = -2 < 0$ : elle est strictement décroissante, donc monotone. B est vraie.

**Étape 2 — Étudier C.**
C : $u_n = (-1)^n$ alterne $1$ et $-1$. On a $u_1 = -1 < u_0 = 1$ mais $u_2 = 1 > u_1 = -1$ : la suite n'est ni croissante ni décroissante. C est fausse.

**Étape 3 — Étudier D et conclure.**
D : $u_n = 5$ est constante ; elle vérifie $u_{n+1} = u_n$, donc elle est croissante et décroissante au sens large : elle est monotone. D est vraie. Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n = 3n - 5$ pour $n \in \mathbb{N}$ », la proposition B : « $u_n = -2n + 7$ pour $n \in \mathbb{N}$ » et la proposition D : « $u_n = 5$ pour $n \in \mathbb{N}$ ».`,
    r`**Étape 1 — Calculer la différence $u_{n+1} - u_n$.**
Pour $u_n = n^2 - 6n$, on a $u_{n+1} - u_n = (n+1)^2 - 6(n+1) - (n^2 - 6n) = n^2 + 2n + 1 - 6n - 6 - n^2 + 6n = 2n - 5$.

**Étape 2 — Résoudre l'inégalité.**
On veut $u_{n+1} \ge u_n$, c'est-à-dire $2n - 5 \ge 0$, donc $2n \ge 5$, soit $n \ge 2{,}5$.

**Étape 3 — Tenir compte de $n$ entier.**
Le plus petit entier $n \in \mathbb{N}$ vérifiant $n \ge 2{,}5$ est $n = 3$. On vérifie : pour $n = 3$, $u_4 - u_3 = 2 \times 3 - 5 = 1 \ge 0$ ; pour $n = 2$, $u_3 - u_2 = -1 < 0$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
  ],
  "1re-suites-p2-s1": [
    r`**Étape 1 — Traduire la définition.**
La suite $(u_n)$ est croissante lorsque $u_{n+1} \ge u_n$ pour tout $n \in \mathbb{N}$. En soustrayant $u_n$ des deux membres, cette inégalité devient $u_{n+1} - u_n \ge 0$ pour tout $n \in \mathbb{N}$.

**Étape 2 — Reconnaître le théorème pratique.**
La caractérisation par la différence est simplement la traduction de la définition : le signe de $u_{n+1} - u_n$ donne le sens de variation. Une différence positive ou nulle pour tout $n$ correspond à la croissance au sens large.

**Étape 3 — Éliminer les autres propositions.**
B correspond à la décroissance. C correspond à la stricte croissance. D correspond à une suite constante. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « $u_{n+1} - u_n \ge 0$ pour tout $n \in \mathbb{N}$ ».`,
    r`**Étape 1 — Traduire la stricte décroissance.**
Une suite $(u_n)$ est strictement décroissante lorsque $u_{n+1} < u_n$ pour tout $n \in \mathbb{N}$. En retranchant $u_n$, on obtient l'inégalité équivalente $u_{n+1} - u_n < 0$ pour tout $n \in \mathbb{N}$.

**Étape 2 — Comparer avec les autres inégalités.**
A $u_{n+1} - u_n \ge 0$ caractérise la croissance au sens large. B $u_{n+1} - u_n \le 0$ caractérise la décroissance au sens large. D $u_{n+1} - u_n = 0$ caractérise une suite constante.

**Étape 3 — Conclure.**
La stricte décroissance exige que la différence soit strictement négative à chaque rang, donc la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $u_{n+1} - u_n < 0$ pour tout $n$ ».`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
Avec $u_n = 5n - 1$, on remplace $n$ par $n+1$ : $u_{n+1} = 5(n+1) - 1 = 5n + 5 - 1 = 5n + 4$.

**Étape 2 — Former la différence.**
On soustrait : $u_{n+1} - u_n = (5n + 4) - (5n - 1) = 5n + 4 - 5n + 1 = 5$.

**Étape 3 — Vérifier et interpréter.**
La différence est constante et égale à $5$, indépendamment de $n$. Elle est strictement positive pour tout $n$, ce qui confirme que la suite $u_n = 5n - 1$ est strictement croissante.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Interpréter l'égalité.**
L'hypothèse $u_{n+1} - u_n = 0$ pour tout $n \in \mathbb{N}$ signifie que $u_{n+1} = u_n$ pour tout $n$. Chaque terme est donc égal au suivant.

**Étape 2 — En déduire la constance.**
On a $u_0 = u_1$, puis $u_1 = u_2$, et de proche en proche $u_n = u_0$ pour tout $n \in \mathbb{N}$. Tous les termes de la suite sont égaux à la même valeur.

**Étape 3 — Conclure.**
La suite est constante. L'affirmation est donc vraie ; le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer le théorème pratique.**
Pour $u_n$, la différence $u_{n+1} - u_n$ vaut $-4$ pour tout $n \in \mathbb{N}$. Ce nombre est strictement négatif : $-4 < 0$.

**Étape 2 — Traduire le signe.**
Une différence strictement négative pour tout $n$ signifie que $u_{n+1} < u_n$ pour tout $n$. C'est exactement la définition d'une suite strictement décroissante.

**Étape 3 — Éliminer les autres propositions.**
A exigerait une différence strictement positive. C correspondrait à une différence nulle. D serait possible si le signe de la différence changeait, ce qui n'est pas le cas ici. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « elle est strictement décroissante ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = n^2 + n$, on a $u_{n+1} = (n+1)^2 + (n+1) = n^2 + 2n + 1 + n + 1 = n^2 + 3n + 2$. Donc $u_{n+1} - u_n = (n^2 + 3n + 2) - (n^2 + n) = 2n + 2$.

**Étape 2 — Étudier le signe.**
Pour tout $n \in \mathbb{N}$, on a $n \ge 0$, donc $2n + 2 \ge 2 > 0$. La différence $u_{n+1} - u_n$ est strictement positive pour tout $n$.

**Étape 3 — Conclure.**
La suite est strictement croissante. La proposition A est la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition A : « elle est strictement croissante ».`,
    r`**Étape 1 — Calculer $u_0$ et $u_1$.**
Avec $u_n = n^2 + 3n$, on obtient $u_0 = 0^2 + 3 \times 0 = 0$, puis $u_1 = 1^2 + 3 \times 1 = 1 + 3 = 4$.

**Étape 2 — Former la différence.**
On calcule $u_1 - u_0 = 4 - 0 = 4$.

**Étape 3 — Vérifier avec la formule générale.**
On peut aussi calculer $u_{n+1} - u_n = (n+1)^2 + 3(n+1) - n^2 - 3n = 2n + 4$. Pour $n = 0$, cette formule donne bien $4$. La différence est positive, ce qui confirme la croissance de la suite.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Donner un contre-exemple.**
L'hypothèse $u_{n+1} - u_n \ge 0$ pour tout $n$ signifie seulement que la suite est croissante au sens large. Elle autorise des différences nulles, donc des termes égaux successifs.

**Étape 2 — Vérifier sur une suite constante.**
Prenons la suite constante $u_n = 2$ pour tout $n \in \mathbb{N}$. Alors $u_{n+1} - u_n = 2 - 2 = 0 \ge 0$ pour tout $n$. Pourtant, la suite n'est pas strictement croissante puisque ses termes ne sont jamais strictement croissants.

**Étape 3 — Conclure.**
L'implication proposée est fausse : il faudrait une inégalité stricte $u_{n+1} - u_n > 0$ pour obtenir la stricte croissance. Le mot attendu est « faux ».

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la définition.**
La suite $(u_n)$ est décroissante lorsque $u_{n+1} \le u_n$ pour tout $n \in \mathbb{N}$. En retranchant $u_n$, cette condition devient $u_{n+1} - u_n \le 0$ pour tout $n \in \mathbb{N}$.

**Étape 2 — Reconnaître une équivalence.**
Le théorème pratique affirme que cette condition sur la différence est nécessaire et suffisante. L'affirmation « $u_{n+1} - u_n \le 0$ pour tout $n$ » équivaut donc exactement à la décroissance de la suite.

**Étape 3 — Éliminer les autres propositions.**
A et B concernent la croissance, avec une inégalité stricte ou large. D correspond à une différence nulle pour tout $n$, donc à une suite constante. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $(u_n)$ est décroissante ».`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
Pour $u_n = 3 - 2n$, on obtient $u_{n+1} = 3 - 2(n+1) = 3 - 2n - 2 = 1 - 2n$.

**Étape 2 — Former la différence.**
On soustrait : $u_{n+1} - u_n = (1 - 2n) - (3 - 2n) = 1 - 2n - 3 + 2n = -2$.

**Étape 3 — Interpréter le résultat.**
La différence est constante, égale à $-2 < 0$, pour tout $n \in \mathbb{N}$. La suite est donc strictement décroissante, ce qui est cohérent avec le coefficient $-2$ devant $n$.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
    r`**Étape 1 — Étudier le signe de la différence.**
La différence $u_{n+1} - u_n = 2n - 5$ est une fonction affine croissante de $n$. Elle est négative pour $n = 0$, $n = 1$ et $n = 2$ (elle vaut alors $-5$, $-3$ et $-1$), nulle pour $n = 2{,}5$ qui n'est pas entier, et positive à partir de $n = 3$ (elle vaut alors $1$).

**Étape 2 — En déduire le comportement de la suite.**
Pour $n = 0$, $u_1 - u_0 = -5 < 0$ : la suite décroît. Pour $n = 3$, $u_4 - u_3 = 1 > 0$ : la suite croît. Il existe donc des rangs où elle diminue et des rangs où elle augmente.

**Étape 3 — Conclure.**
La suite n'est ni croissante ni décroissante : elle n'est pas monotone. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « elle n'est pas monotone ».`,
    r`**Étape 1 — Calculer la différence générale.**
Pour $u_n = n^2 - 6n + 1$, on a $u_{n+1} - u_n = (n+1)^2 - 6(n+1) + 1 - (n^2 - 6n + 1) = n^2 + 2n + 1 - 6n - 6 + 1 - n^2 + 6n - 1 = 2n - 5$.

**Étape 2 — Calculer directement $u_1$ et $u_2$.**
On a $u_1 = 1^2 - 6 \times 1 + 1 = 1 - 6 + 1 = -4$, puis $u_2 = 2^2 - 6 \times 2 + 1 = 4 - 12 + 1 = -7$.

**Étape 3 — Former la différence.**
On obtient $u_2 - u_1 = -7 - (-4) = -3$. La formule générale avec $n = 1$ donne bien $2 \times 1 - 5 = -3$.

> **Conclusion.** La réponse est $\boxed{-3}$.`,
    r`**Étape 1 — Étudier le signe de $2n + 1$.**
Pour tout $n \in \mathbb{N}$, on a $n \ge 0$, donc $2n \ge 0$, puis $2n + 1 \ge 1 > 0$. La différence $u_{n+1} - u_n$ est donc strictement positive pour tout entier naturel $n$.

**Étape 2 — Appliquer le théorème pratique.**
Une suite dont la différence $u_{n+1} - u_n$ est strictement positive pour tout $n$ est strictement croissante. L'hypothèse porte sur tous les rangs $n \in \mathbb{N}$, donc la condition est remplie.

**Étape 3 — Conclure.**
La suite $(u_n)$ est strictement croissante. L'affirmation est vraie ; le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier le signe de $3 - n$.**
La différence $u_{n+1} - u_n = 3 - n$ dépend de $n$ et change de signe. Pour $n = 0$, elle vaut $3 > 0$. Pour $n = 1$, elle vaut $2 > 0$. Pour $n = 2$, elle vaut $1 > 0$. Pour $n = 3$, elle vaut $0$. Pour $n = 4$, elle vaut $-1 < 0$.

**Étape 2 — En déduire le comportement.**
Ainsi $u_1 > u_0$, $u_2 > u_1$ et $u_3 > u_2$ : la suite commence par croître. Ensuite $u_5 - u_4 = -1 < 0$ : elle finit par décroître. Les termes augmentent puis diminuent.

**Étape 3 — Conclure.**
La suite n'est ni croissante ni décroissante : elle n'est pas monotone. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « elle n'est pas monotone ».`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
Pour $u_n = \frac{n+1}{2}$, on obtient $u_{n+1} = \frac{(n+1)+1}{2} = \frac{n+2}{2}$.

**Étape 2 — Former la différence.**
On calcule $u_{n+1} - u_n = \frac{n+2}{2} - \frac{n+1}{2} = \frac{(n+2) - (n+1)}{2} = \frac{1}{2}$.

**Étape 3 — Interpréter.**
La différence est constante et égale à $0{,}5$ pour tout $n \in \mathbb{N}$. Elle est strictement positive, donc la suite est strictement croissante. Le résultat est cohérent avec l'expression $u_n = \frac{1}{2}n + \frac{1}{2}$.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Traduire la croissance.**
La suite $(u_n)$ est croissante signifie que pour tout $n \in \mathbb{N}$, $u_{n+1} - u_n \ge 0$. La négation de cette affirmation universelle est une affirmation existentielle.

**Étape 2 — Nier l'inégalité.**
La négation de $u_{n+1} - u_n \ge 0$ est $u_{n+1} - u_n < 0$. Ainsi, la suite n'est pas croissante si et seulement s'il existe au moins un entier $n$ tel que $u_{n+1} - u_n < 0$.

**Étape 3 — Éliminer les autres propositions.**
A et C sont des conditions portant sur tous les rangs, plus fortes que la simple négation de la croissance. D décrit une suite constante. Seule la proposition B traduit correctement la négation.

> **Conclusion.** La bonne réponse est la proposition B : « il existe au moins un $n \in \mathbb{N}$ tel que $u_{n+1} - u_n < 0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $u_{n+1} - u_n = 4$ pour tout $n$, alors $u_{n+1} - u_n > 0$ pour tout $n$ : la suite est strictement croissante. A est vraie. B : si $u_{n+1} - u_n = 0$ pour tout $n$, alors $u_{n+1} = u_n$ pour tout $n$ : la suite est constante. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : la condition $u_{n+1} - u_n \ge 0$ pour tout $n$ est exactement la caractérisation d'une suite croissante. C est vraie. D : une différence strictement négative pour tout $n$ caractérise une suite strictement décroissante, et non strictement croissante. D est fausse.

**Étape 3 — Conclure.**
Les trois propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_{n+1} - u_n = 4$ pour tout $n$, alors $(u_n)$ est strictement croissante. », la proposition B : « Si $u_{n+1} - u_n = 0$ pour tout $n$, alors $(u_n)$ est constante. » et la proposition C : « Si $u_{n+1} - u_n \ge 0$ pour tout $n$, alors $(u_n)$ est croissante. ».`,
    r`**Étape 1 — Vérifier A.**
On calcule $u_{n+1} - u_n$ pour $u_n = n^2 - 6n + 2$ : $(n+1)^2 - 6(n+1) + 2 - (n^2 - 6n + 2) = n^2 + 2n + 1 - 6n - 6 + 2 - n^2 + 6n - 2 = 2n - 5$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : en $n = 0$, la formule donne $u_1 - u_0 = 2 \times 0 - 5 = -5$. B est vraie. C : en $n = 3$, elle donne $u_4 - u_3 = 2 \times 3 - 5 = 1$. C est vraie.

**Étape 3 — Réfuter D.**
D : la différence $2n - 5$ est négative pour $n = 0$ et positive pour $n = 4$. La suite décroît d'abord puis croît : elle n'est pas monotone. D est fausse. Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1} - u_n = 2n - 5$ pour tout $n \in \mathbb{N}$ », la proposition B : « $u_1 - u_0 = -5$ » et la proposition C : « $u_4 - u_3 = 1$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : la caractérisation par la différence dit que $(u_n)$ est croissante si et seulement si $u_{n+1} - u_n \ge 0$ pour tout $n$. A est vraie. B : de même, $(u_n)$ est décroissante si et seulement si $u_{n+1} - u_n \le 0$ pour tout $n$. B est vraie. C : la stricte croissance équivaut à $u_{n+1} - u_n > 0$ pour tout $n$. C est vraie.

**Étape 2 — Réfuter D.**
D : l'inégalité $u_5 - u_4 < 0$ ne concerne qu'un seul rang. Elle signifie seulement que le terme $u_5$ est inférieur à $u_4$, pas que la suite est strictement décroissante pour tout $n$. Il suffit d'un contre-exemple où la différence change de signe pour voir que l'implication est fausse.

**Étape 3 — Conclure.**
Les trois propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1} - u_n \ge 0$ pour tout $n$ équivaut à « $(u_n)$ est croissante ». », la proposition B : « $u_{n+1} - u_n \le 0$ pour tout $n$ équivaut à « $(u_n)$ est décroissante ». » et la proposition C : « $u_{n+1} - u_n > 0$ pour tout $n$ équivaut à « $(u_n)$ est strictement croissante ». ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = n^2 - 6n + 1$, on a $u_{n+1} - u_n = (n+1)^2 - 6(n+1) + 1 - (n^2 - 6n + 1) = n^2 + 2n + 1 - 6n - 6 + 1 - n^2 + 6n - 1 = 2n - 5$.

**Étape 2 — Résoudre l'inégalité stricte.**
On cherche $u_{n+1} - u_n > 0$, c'est-à-dire $2n - 5 > 0$, donc $2n > 5$, soit $n > 2{,}5$.

**Étape 3 — Tenir compte de $n$ entier.**
Le plus petit entier $n \in \mathbb{N}$ tel que $n > 2{,}5$ est $n = 3$. On vérifie : pour $n = 3$, $u_4 - u_3 = 2 \times 3 - 5 = 1 > 0$ ; pour $n = 2$, $u_3 - u_2 = 2 \times 2 - 5 = -1 < 0$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
  ],
  "1re-suites-p2-s2": [
    r`**Étape 1 — Calculer la différence.**
La méthode 1 consiste à former $u_{n+1} - u_n$ pour tout $n \in \mathbb{N}$, puis à simplifier cette expression en fonction de $n$.

**Étape 2 — Étudier le signe.**
On détermine ensuite le signe de $u_{n+1} - u_n$ pour tout $n \in \mathbb{N}$ : s'il est positif ou nul, la suite est croissante ; s'il est négatif ou nul, elle est décroissante ; s'il change de signe, elle n'est pas monotone.

**Étape 3 — Éliminer les autres propositions.**
B ne donne aucune information sur les variations. C utilise une somme $u_{n+1} + u_n$, qui n'intervient pas dans la caractérisation du sens de variation. D ne suffit pas, car la valeur d'un seul terme ne détermine pas la monotonie. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « calculer $u_{n+1} - u_n$, l'exprimer en fonction de $n$, puis étudier son signe pour tout $n \in \mathbb{N}$ ».`,
    r`**Étape 1 — Former la différence.**
Pour $u_n = \frac{1}{2^n}$, on a $u_{n+1} - u_n = \frac{1}{2^{n+1}} - \frac{1}{2^n}$. On met au même dénominateur $2^{n+1}$ : $u_{n+1} - u_n = \frac{1 - 2}{2^{n+1}} = -\frac{1}{2^{n+1}}$.

**Étape 2 — Étudier le signe.**
Pour tout $n \in \mathbb{N}$, $2^{n+1} > 0$, donc $-\frac{1}{2^{n+1}} < 0$. La différence est strictement négative pour tout $n$.

**Étape 3 — Conclure.**
On a $u_{n+1} < u_n$ pour tout $n \in \mathbb{N}$ : la suite est strictement décroissante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « elle est strictement décroissante ».`,
    r`**Étape 1 — Calculer les deux termes.**
Pour $u_n = \frac{1}{2^n}$, on obtient $u_0 = \frac{1}{2^0} = 1$ et $u_1 = \frac{1}{2^1} = \frac{1}{2} = 0{,}5$.

**Étape 2 — Former la différence.**
On calcule $u_1 - u_0 = 0{,}5 - 1 = -0{,}5$.

**Étape 3 — Vérifier avec la formule générale.**
La différence générale vaut $u_{n+1} - u_n = -\frac{1}{2^{n+1}}$ ; pour $n = 0$, on retrouve $-\frac{1}{2} = -0{,}5$. Cette valeur négative confirme la décroissance de la suite.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Étudier le signe de la différence.**
L'hypothèse donne $u_{n+1} - u_n = -\frac{1}{2^{n+1}}$ pour tout $n \in \mathbb{N}$. Le nombre $2^{n+1}$ est strictement positif, donc son inverse est positif, et l'opposé est strictement négatif.

**Étape 2 — Appliquer le théorème pratique.**
On a donc $u_{n+1} - u_n < 0$ pour tout $n \in \mathbb{N}$, ce qui signifie $u_{n+1} < u_n$ pour tout $n$. C'est la définition d'une suite strictement décroissante.

**Étape 3 — Conclure.**
L'affirmation est vraie. Le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = n^2$, on a $u_{n+1} = (n+1)^2 = n^2 + 2n + 1$. Ainsi $u_{n+1} - u_n = (n^2 + 2n + 1) - n^2 = 2n + 1$.

**Étape 2 — Étudier le signe.**
Pour tout $n \in \mathbb{N}$, on a $n \ge 0$, donc $2n + 1 \ge 1 > 0$. La différence est strictement positive pour tout $n \in \mathbb{N}$.

**Étape 3 — Choisir la proposition.**
Le signe est strictement positif, ce qui correspond à la proposition A. B, C et D sont fausses : la différence ne s'annule jamais et ne change pas de signe.

> **Conclusion.** La bonne réponse est la proposition A : « il est strictement positif ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = n^2 + 2n$, on a $u_{n+1} = (n+1)^2 + 2(n+1) = n^2 + 2n + 1 + 2n + 2 = n^2 + 4n + 3$. Donc $u_{n+1} - u_n = (n^2 + 4n + 3) - (n^2 + 2n) = 2n + 3$.

**Étape 2 — Étudier le signe.**
Pour tout $n \in \mathbb{N}$, $n \ge 0$, donc $2n + 3 \ge 3 > 0$. La différence est strictement positive pour tout $n$.

**Étape 3 — Conclure.**
La suite $(u_n)$ est strictement croissante. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « elle est strictement croissante ».`,
    r`**Étape 1 — Calculer les deux termes.**
Pour $u_n = n^2 + 2n$, on obtient $u_0 = 0^2 + 2 \times 0 = 0$ et $u_1 = 1^2 + 2 \times 1 = 1 + 2 = 3$.

**Étape 2 — Former la différence.**
On calcule $u_1 - u_0 = 3 - 0 = 3$.

**Étape 3 — Vérifier.**
La formule générale donne $u_{n+1} - u_n = 2n + 3$. Pour $n = 0$, on obtient bien $2 \times 0 + 3 = 3$. Cette différence positive confirme la stricte croissance de la suite.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = n^2 - 4n$, on a $u_{n+1} - u_n = (n+1)^2 - 4(n+1) - (n^2 - 4n) = n^2 + 2n + 1 - 4n - 4 - n^2 + 4n = 2n - 3$.

**Étape 2 — Chercher un contre-exemple.**
Pour $n = 0$, $u_1 - u_0 = 2 \times 0 - 3 = -3 < 0$ : la suite commence par décroître. Pour $n = 2$, $u_3 - u_2 = 2 \times 2 - 3 = 1 > 0$ : la suite croît ensuite.

**Étape 3 — Conclure.**
La différence n'est pas toujours strictement négative : la suite n'est pas strictement décroissante (elle n'est pas monotone). L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Développer $u_{n+1}$.**
Pour $u_n = n^2 - 4n$, on a $u_{n+1} = (n+1)^2 - 4(n+1) = n^2 + 2n + 1 - 4n - 4 = n^2 - 2n - 3$.

**Étape 2 — Soustraire $u_n$.**
On calcule $u_{n+1} - u_n = (n^2 - 2n - 3) - (n^2 - 4n) = n^2 - 2n - 3 - n^2 + 4n = 2n - 3$.

**Étape 3 — Choisir la proposition.**
La différence vaut $2n - 3$, ce qui correspond à la proposition A. Les autres expressions résultent d'erreurs de développement ou de signe.

> **Conclusion.** La bonne réponse est la proposition A : « $2n - 3$ ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
Pour $u_n = \frac{3}{n}$ avec $n \ge 1$, on obtient $u_1 = \frac{3}{1} = 3$ et $u_2 = \frac{3}{2} = 1{,}5$.

**Étape 2 — Former la différence.**
On calcule $u_2 - u_1 = 1{,}5 - 3 = -1{,}5$.

**Étape 3 — Vérifier avec la formule générale.**
On a $u_{n+1} - u_n = \frac{3}{n+1} - \frac{3}{n} = \frac{3n - 3(n+1)}{n(n+1)} = -\frac{3}{n(n+1)}$. Pour $n = 1$, on retrouve $-\frac{3}{2} = -1{,}5$. La différence est négative, donc la suite est strictement décroissante.

> **Conclusion.** La réponse est $\boxed{-1.5}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = \frac{2n+1}{n+1}$, on a $u_{n+1} - u_n = \frac{2(n+1)+1}{(n+1)+1} - \frac{2n+1}{n+1} = \frac{2n+3}{n+2} - \frac{2n+1}{n+1}$.

**Étape 2 — Réduire au même dénominateur.**
On obtient $u_{n+1} - u_n = \frac{(2n+3)(n+1) - (2n+1)(n+2)}{(n+1)(n+2)}$. En développant : $(2n+3)(n+1) = 2n^2 + 5n + 3$ et $(2n+1)(n+2) = 2n^2 + 5n + 2$. La différence des numérateurs vaut $1$, donc $u_{n+1} - u_n = \frac{1}{(n+1)(n+2)}$.

**Étape 3 — Étudier le signe et conclure.**
Pour tout $n \in \mathbb{N}$, $(n+1)(n+2) > 0$, donc $u_{n+1} - u_n > 0$. La suite est strictement croissante. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « elle est strictement croissante ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
Pour $u_n = n^2 - 5n$, on obtient $u_1 = 1^2 - 5 \times 1 = 1 - 5 = -4$ et $u_2 = 2^2 - 5 \times 2 = 4 - 10 = -6$.

**Étape 2 — Former la différence.**
On calcule $u_2 - u_1 = -6 - (-4) = -6 + 4 = -2$.

**Étape 3 — Vérifier.**
La formule générale est $u_{n+1} - u_n = (n+1)^2 - 5(n+1) - (n^2 - 5n) = 2n + 1 - 5 = 2n - 4$. Pour $n = 1$, on retrouve $2 \times 1 - 4 = -2$. La différence est négative à ce rang.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = n^2 - 5n$, on a $u_{n+1} - u_n = (n+1)^2 - 5(n+1) - (n^2 - 5n) = n^2 + 2n + 1 - 5n - 5 - n^2 + 5n = 2n - 4$.

**Étape 2 — Observer le signe selon $n$.**
Pour $n = 0$, la différence vaut $-4 < 0$ : $u_1 < u_0$. Pour $n = 1$, elle vaut $-2 < 0$ : $u_2 < u_1$. Pour $n = 2$, elle vaut $0$. Pour $n = 3$, elle vaut $2 > 0$ : $u_4 > u_3$.

**Étape 3 — Conclure.**
La suite commence par décroître puis finit par croître : elle n'est pas monotone. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
Pour $u_n = \frac{1}{2^n}$, on a $u_{n+1} - u_n = \frac{1}{2^{n+1}} - \frac{1}{2^n}$. Or $\frac{1}{2^n} = \frac{2}{2^{n+1}}$.

**Étape 2 — Simplifier.**
On obtient $u_{n+1} - u_n = \frac{1}{2^{n+1}} - \frac{2}{2^{n+1}} = \frac{1 - 2}{2^{n+1}} = -\frac{1}{2^{n+1}}$.

**Étape 3 — Choisir la proposition.**
La différence vaut $-\frac{1}{2^{n+1}}$, ce qui correspond à la proposition A. Les autres propositions sont obtenues en oubliant le signe ou en prenant le mauvais dénominateur.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{1}{2^{n+1}}$ ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = n^2 - 5n$, on a $u_{n+1} - u_n = (n+1)^2 - 5(n+1) - (n^2 - 5n) = 2n - 4$.

**Étape 2 — Résoudre l'inégalité.**
On cherche $u_{n+1} - u_n \ge 0$, c'est-à-dire $2n - 4 \ge 0$, donc $2n \ge 4$, soit $n \ge 2$.

**Étape 3 — Tenir compte de $n$ entier.**
Le plus petit entier $n \in \mathbb{N}$ vérifiant $n \ge 2$ est $n = 2$. On vérifie : $u_3 - u_2 = 2 \times 2 - 4 = 0 \ge 0$. Pour $n = 1$, la différence vaut $-2 < 0$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Étudier le signe du quotient.**
On a $u_{n+1} - u_n = \frac{n-2}{n+1}$. Pour tout $n \in \mathbb{N}$, le dénominateur $n+1$ est strictement positif. Le signe de la différence est donc celui du numérateur $n-2$.

**Étape 2 — Résoudre l'inégalité.**
On veut $u_{n+1} - u_n \ge 0$, ce qui équivaut à $n - 2 \ge 0$, donc $n \ge 2$. Le plus petit entier naturel vérifiant cette condition est $n = 2$.

**Étape 3 — Choisir la proposition.**
Pour $n = 2$, la différence vaut $0$ ; pour $n = 0$ ou $n = 1$, elle est négative. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $n = 2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $-\frac{1}{2^{n+1}}$ est strictement négatif pour tout $n \in \mathbb{N}$, donc $u_{n+1} - u_n < 0$ pour tout $n$ : la suite est strictement décroissante. A est vraie. B : une différence strictement négative pour tout $n$ est exactement la caractérisation d'une suite strictement décroissante. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : si la différence change de signe, il existe un rang où $u_{n+1} - u_n < 0$ et un autre où $u_{n+1} - u_n > 0$ ; la suite n'est donc ni croissante ni décroissante, elle n'est pas monotone. C est vraie. D : une différence nulle à un seul rang signifie seulement que deux termes consécutifs sont égaux, pas que tous les termes le sont. D est fausse.

**Étape 3 — Conclure.**
Les trois propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_{n+1} - u_n = -\frac{1}{2^{n+1}}$ pour tout $n$, alors $(u_n)$ est strictement décroissante. », la proposition B : « Si $u_{n+1} - u_n < 0$ pour tout $n$, alors $(u_n)$ est strictement décroissante. » et la proposition C : « Si la différence $u_{n+1} - u_n$ change de signe selon les valeurs de $n$, alors la suite n'est pas monotone. ».`,
    r`**Étape 1 — Vérifier A.**
Pour $u_n = \frac{2n+1}{n+1}$, on calcule $u_{n+1} - u_n = \frac{2n+3}{n+2} - \frac{2n+1}{n+1} = \frac{(2n+3)(n+1) - (2n+1)(n+2)}{(n+1)(n+2)} = \frac{2n^2 + 5n + 3 - (2n^2 + 5n + 2)}{(n+1)(n+2)} = \frac{1}{(n+1)(n+2)}$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : pour tout $n \in \mathbb{N}$, $(n+1)(n+2) > 0$, donc $\frac{1}{(n+1)(n+2)} > 0$. B est vraie. C : la différence est strictement positive pour tout $n$, donc $u_{n+1} > u_n$ pour tout $n$ : la suite est strictement croissante. C est vraie.

**Étape 3 — Réfuter D.**
D : pour $n = 0$, $u_0 = \frac{2 \times 0 + 1}{0 + 1} = 1$, et non $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1} - u_n = \frac{1}{(n+1)(n+2)}$ pour tout $n \in \mathbb{N}$ », la proposition B : « $u_{n+1} - u_n > 0$ pour tout $n \in \mathbb{N}$ » et la proposition C : « la suite $(u_n)$ est strictement croissante ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $u_n = n^2 - 5n$, on a $u_{n+1} - u_n = (n+1)^2 - 5(n+1) - (n^2 - 5n) = n^2 + 2n + 1 - 5n - 5 - n^2 + 5n = 2n - 4$. A est vraie. D'autre part, $u_1 = 1 - 5 = -4$ et $u_2 = 4 - 10 = -6$, donc $u_2 - u_1 = -6 - (-4) = -2$. B est vraie.

**Étape 2 — Vérifier C.**
On a $u_2 = -6$ et $u_3 = 3^2 - 5 \times 3 = 9 - 15 = -6$, donc $u_3 - u_2 = -6 - (-6) = 0$. On peut aussi utiliser la formule : $2 \times 2 - 4 = 0$. C est vraie.

**Étape 3 — Réfuter D.**
D : la différence $2n - 4$ vaut $-4$ pour $n = 0$ et $2$ pour $n = 3$. Elle change de signe : la suite décroît puis croît, elle n'est pas monotone. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1} - u_n = 2n - 4$ pour tout $n \in \mathbb{N}$ », la proposition B : « $u_2 - u_1 = -2$ » et la proposition C : « $u_3 - u_2 = 0$ ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = n^2 - 8n + 1$, on a $u_{n+1} - u_n = (n+1)^2 - 8(n+1) + 1 - (n^2 - 8n + 1) = n^2 + 2n + 1 - 8n - 8 + 1 - n^2 + 8n - 1 = 2n - 7$.

**Étape 2 — Résoudre l'inégalité stricte.**
On cherche $u_{n+1} - u_n > 0$, c'est-à-dire $2n - 7 > 0$, donc $2n > 7$, soit $n > 3{,}5$.

**Étape 3 — Tenir compte de $n$ entier.**
Le plus petit entier $n \in \mathbb{N}$ vérifiant $n > 3{,}5$ est $n = 4$. On vérifie : pour $n = 4$, $u_5 - u_4 = 2 \times 4 - 7 = 1 > 0$ ; pour $n = 3$, $u_4 - u_3 = 2 \times 3 - 7 = -1 < 0$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
  ],
  "1re-suites-p2-s3": [
    r`**Étape 1 — Se placer sous l'hypothèse de positivité.**
La méthode 2 s'applique lorsque tous les termes de la suite sont strictement positifs : $u_n > 0$ pour tout $n$. On peut alors diviser les inégalités par $u_n$ sans en changer le sens.

**Étape 2 — Comparer le quotient à 1.**
Pour $u_n > 0$, on a $u_{n+1} \ge u_n$ si et seulement si $\frac{u_{n+1}}{u_n} \ge 1$. De même, $\frac{u_{n+1}}{u_n} \le 1$ équivaut à $u_{n+1} \le u_n$. On étudie donc le signe de $\frac{u_{n+1}}{u_n} - 1$.

**Étape 3 — Éliminer les autres propositions.**
B utilise une somme qui n'intervient pas dans la méthode. C correspond à la méthode 1 par la différence, pas à la méthode 2. D ne permet pas de conclure sur les variations. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « vérifier que $u_n > 0$ pour tout $n$, puis comparer $\frac{u_{n+1}}{u_n}$ à $1$ ».`,
    r`**Étape 1 — Vérifier la positivité.**
Pour $u_n = 2^n$, on a $2^n > 0$ pour tout $n \in \mathbb{N}$. La méthode 2 est donc applicable.

**Étape 2 — Calculer le quotient.**
On a $\frac{u_{n+1}}{u_n} = \frac{2^{n+1}}{2^n} = 2^{n+1-n} = 2$.

**Étape 3 — Comparer à 1 et conclure.**
Comme $2 > 1$, on a $\frac{u_{n+1}}{u_n} > 1$ pour tout $n \in \mathbb{N}$. Pour des termes positifs, cela équivaut à $u_{n+1} > u_n$ : la suite est strictement croissante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « elle est strictement croissante ».`,
    r`**Étape 1 — Calculer $u_0$ et $u_1$.**
Pour $u_n = 3^n$, on a $u_0 = 3^0 = 1$ et $u_1 = 3^1 = 3$.

**Étape 2 — Former le quotient.**
On calcule $\frac{u_1}{u_0} = \frac{3}{1} = 3$.

**Étape 3 — Vérifier avec la formule générale.**
Pour tout $n$, $\frac{u_{n+1}}{u_n} = \frac{3^{n+1}}{3^n} = 3$. Le quotient est constant, égal à $3 > 1$, ce qui confirme que la suite est strictement croissante.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Multiplier par un nombre strictement positif.**
On suppose $u_n > 0$ pour tout $n$. Si $\frac{u_{n+1}}{u_n} \ge 1$, on multiplie les deux membres par $u_n > 0$ : le sens de l'inégalité ne change pas et on obtient $u_{n+1} \ge u_n$.

**Étape 2 — Démontrer la réciproque.**
Réciproquement, si $u_{n+1} \ge u_n$, on divise les deux membres par $u_n > 0$ : on obtient $\frac{u_{n+1}}{u_n} \ge 1$. L'équivalence est donc établie.

**Étape 3 — Conclure.**
L'affirmation est vraie. Le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier la positivité.**
Pour $u_n = \left(\frac{1}{3}\right)^n$, on a $u_n > 0$ pour tout $n \in \mathbb{N}$. La méthode 2 s'applique.

**Étape 2 — Calculer le quotient.**
On a $\frac{u_{n+1}}{u_n} = \frac{(1/3)^{n+1}}{(1/3)^n} = \frac{1}{3}$.

**Étape 3 — Comparer à 1 et conclure.**
Comme $\frac{1}{3} < 1$, on a $\frac{u_{n+1}}{u_n} < 1$ pour tout $n$. Pour des termes strictement positifs, cela équivaut à $u_{n+1} < u_n$. La suite est strictement décroissante, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « elle est strictement décroissante ».`,
    r`**Étape 1 — Vérifier la positivité.**
Pour $u_n = \left(\frac{3}{2}\right)^n$, on a $u_n > 0$ pour tout $n \in \mathbb{N}$. La méthode 2 s'applique.

**Étape 2 — Calculer le quotient.**
On obtient $\frac{u_{n+1}}{u_n} = \frac{(3/2)^{n+1}}{(3/2)^n} = \frac{3}{2}$.

**Étape 3 — Comparer à 1.**
Comme $\frac{3}{2} = 1{,}5 > 1$, on a $\frac{u_{n+1}}{u_n} > 1$ pour tout $n$, donc $u_{n+1} > u_n$ pour tout $n$. La suite est strictement croissante. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « elle est strictement croissante ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
Pour $u_n = \left(\frac{1}{2}\right)^n$, on a $u_1 = \frac{1}{2}$ et $u_2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}$.

**Étape 2 — Former le quotient.**
On calcule $\frac{u_2}{u_1} = \frac{1/4}{1/2} = \frac{1}{4} \times \frac{2}{1} = \frac{2}{4} = \frac{1}{2} = 0{,}5$.

**Étape 3 — Vérifier.**
Pour tout $n$, le quotient $\frac{u_{n+1}}{u_n}$ vaut $\frac{1}{2}$, ce qui est cohérent avec le résultat. Comme ce quotient est inférieur à $1$ et les termes sont positifs, la suite est strictement décroissante.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Étudier les termes de la suite.**
Pour $u_n = (-2)^n$, on a $u_0 = 1$, $u_1 = -2$, $u_2 = 4$, $u_3 = -8$. Les termes alternent entre valeurs positives et négatives : ils ne sont pas tous strictement positifs.

**Étape 2 — Identifier le problème.**
La méthode 2 exige $u_n > 0$ pour tout $n$, car la division par un nombre négatif renverse le sens des inégalités. De plus, certains quotients seraient négatifs et la comparaison à $1$ ne traduirait plus le sens de variation. On ne peut donc pas appliquer cette méthode ici.

**Étape 3 — Conclure.**
L'affirmation est fausse. Le mot attendu est « faux ».

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier la positivité.**
Pour $u_n = \frac{n}{n+1}$ avec $n \ge 1$, le numérateur $n$ et le dénominateur $n+1$ sont strictement positifs. Donc $u_n > 0$ pour tout $n \ge 1$ : la méthode 2 s'applique.

**Étape 2 — Calculer le quotient.**
On a $\frac{u_{n+1}}{u_n} = \frac{(n+1)/(n+2)}{n/(n+1)} = \frac{n+1}{n+2} \times \frac{n+1}{n} = \frac{(n+1)^2}{n(n+2)}$.

**Étape 3 — Comparer le quotient à 1.**
Le numérateur vaut $(n+1)^2 = n^2 + 2n + 1$ et le dénominateur vaut $n(n+2) = n^2 + 2n$. Comme $n^2 + 2n + 1 > n^2 + 2n > 0$, le quotient est strictement supérieur à $1$. La suite est strictement croissante : proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « elle est strictement croissante ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
Pour $u_n = \frac{n}{n+1}$, on a $u_1 = \frac{1}{2}$ et $u_2 = \frac{2}{3}$.

**Étape 2 — Former le quotient.**
On calcule $\frac{u_2}{u_1} = \frac{2/3}{1/2} = \frac{2}{3} \times \frac{2}{1} = \frac{4}{3}$.

**Étape 3 — Arrondir au millième.**
La division de $4$ par $3$ donne $1{,}3333\ldots$. Le chiffre des millièmes est $3$ et le chiffre suivant est $3$, inférieur à $5$ : l'arrondi au millième est $1{,}333$. Ce quotient supérieur à $1$ confirme la croissance de la suite.

> **Conclusion.** La réponse est $\boxed{1.333}$.`,
    r`**Étape 1 — Vérifier la positivité.**
Pour $u_n = \frac{n+1}{n}$ avec $n \ge 1$, les termes sont strictement positifs : $u_n > 0$. La méthode 2 s'applique.

**Étape 2 — Calculer le quotient.**
On a $\frac{u_{n+1}}{u_n} = \frac{(n+2)/(n+1)}{(n+1)/n} = \frac{n+2}{n+1} \times \frac{n}{n+1} = \frac{n(n+2)}{(n+1)^2} = \frac{n^2 + 2n}{n^2 + 2n + 1}$.

**Étape 3 — Comparer à 1.**
Le numérateur $n^2 + 2n$ est strictement inférieur au dénominateur $n^2 + 2n + 1$, qui est positif. Donc $\frac{u_{n+1}}{u_n} < 1$ pour tout $n \ge 1$, ce qui donne $u_{n+1} < u_n$. La suite est strictement décroissante : proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « elle est strictement décroissante ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
Pour $u_n = \frac{n+1}{n}$, on a $u_1 = \frac{2}{1} = 2$ et $u_2 = \frac{3}{2} = 1{,}5$.

**Étape 2 — Former le quotient.**
On calcule $\frac{u_2}{u_1} = \frac{1{,}5}{2} = 0{,}75$. Sous forme fractionnaire : $\frac{3/2}{2} = \frac{3}{4} = 0{,}75$.

**Étape 3 — Vérifier.**
La formule générale donne $\frac{u_{n+1}}{u_n} = \frac{n(n+2)}{(n+1)^2}$. Pour $n = 1$, on obtient $\frac{1 \times 3}{2^2} = \frac{3}{4} = 0{,}75$. Ce quotient inférieur à $1$ confirme la décroissance de la suite.

> **Conclusion.** La réponse est $\boxed{0.75}$.`,
    r`**Étape 1 — Utiliser la positivité des termes.**
On suppose $u_n > 0$ pour tout $n$. L'hypothèse $\frac{u_{n+1}}{u_n} < 1$ permet de multiplier les deux membres par $u_n > 0$ sans changer le sens de l'inégalité.

**Étape 2 — En déduire l'inégalité entre les termes.**
On obtient $u_{n+1} < u_n$ pour tout $n$. C'est exactement la définition d'une suite strictement décroissante.

**Étape 3 — Conclure.**
L'affirmation est vraie. Le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire l'égalité du quotient.**
On a $\frac{u_{n+1}}{u_n} = 1$ pour tout $n \in \mathbb{N}$. Comme $u_n > 0$, on multiplie par $u_n$ et on obtient $u_{n+1} = u_n$ pour tout $n$.

**Étape 2 — Interpréter.**
Chaque terme est égal au suivant : $u_0 = u_1 = u_2 = \ldots$. Tous les termes de la suite sont donc égaux à $u_0$, la suite est constante.

**Étape 3 — Choisir la proposition.**
La suite n'est ni strictement croissante ni strictement décroissante, et elle n'est pas non monotone : elle est constante. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « elle est constante ».`,
    r`**Étape 1 — Vérifier la positivité.**
Pour $u_n = \frac{n}{2^n}$ avec $n \ge 1$, le numérateur $n$ et le dénominateur $2^n$ sont strictement positifs. La méthode 2 s'applique.

**Étape 2 — Calculer le quotient.**
On a $\frac{u_{n+1}}{u_n} = \frac{(n+1)/2^{n+1}}{n/2^n} = \frac{n+1}{2^{n+1}} \times \frac{2^n}{n} = \frac{n+1}{2n}$.

**Étape 3 — Comparer à 1.**
Le quotient est strictement inférieur à $1$ si et seulement si $n+1 < 2n$, c'est-à-dire $n > 1$. Le plus petit entier $n \ge 1$ vérifiant cette condition est $n = 2$. On vérifie : pour $n = 1$, le quotient vaut $1$ ; pour $n = 2$, il vaut $\frac{3}{4} < 1$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Justifier l'équivalence.**
Pour $u_n > 0$, on peut diviser les deux membres de l'inégalité $u_{n+1} \ge u_n$ par $u_n$ sans changer le sens : on obtient $\frac{u_{n+1}}{u_n} \ge 1$. Réciproquement, multiplier $\frac{u_{n+1}}{u_n} \ge 1$ par $u_n > 0$ redonne $u_{n+1} \ge u_n$.

**Étape 2 — Expliquer le rôle de la positivité.**
Si $u_n$ était négatif, la division par $u_n$ renverserait l'inégalité et la comparaison du quotient à $1$ ne traduirait plus la comparaison de $u_{n+1}$ et $u_n$. Si $u_n$ était nul, le quotient n'existerait pas.

**Étape 3 — Éliminer les autres propositions.**
B est faux : le quotient n'est pas nul en général. C est faux : la différence existe toujours. D est faux : la méthode utilise justement les termes. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « parce que la division par un nombre strictement positif conserve le sens des inégalités, ce qui permet d'écrire $u_{n+1} \ge u_n \iff \frac{u_{n+1}}{u_n} \ge 1$ ».`,
    r`**Étape 1 — Vérifier la positivité et calculer le quotient.**
Pour $u_n = \frac{3^n}{n}$ avec $n \ge 1$, tous les termes sont strictement positifs. On calcule $\frac{u_{n+1}}{u_n} = \frac{3^{n+1}/(n+1)}{3^n/n} = \frac{3^{n+1}}{n+1} \times \frac{n}{3^n} = \frac{3n}{n+1}$. A est vraie et D est fausse.

**Étape 2 — Comparer le quotient à 1.**
Pour $n \ge 1$, on a $3n > n+1$ car $3n - (n+1) = 2n - 1 \ge 1 > 0$. Donc $\frac{3n}{n+1} > 1$ pour tout $n \ge 1$. B est vraie.

**Étape 3 — Conclure sur les variations.**
Les termes étant strictement positifs et le quotient étant strictement supérieur à $1$ pour tout $n \ge 1$, on a $u_{n+1} > u_n$ pour tout $n \ge 1$ : la suite est strictement croissante. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{u_{n+1}}{u_n} = \frac{3n}{n+1}$ pour tout $n \ge 1$ », la proposition B : « $\frac{u_{n+1}}{u_n} > 1$ pour tout $n \ge 1$ » et la proposition C : « la suite $(u_n)$ est strictement croissante ».`,
    r`**Étape 1 — Calculer le quotient.**
Pour $u_n = \frac{n+1}{n}$ avec $n \ge 1$, les termes sont strictement positifs. On a $\frac{u_{n+1}}{u_n} = \frac{(n+2)/(n+1)}{(n+1)/n} = \frac{n(n+2)}{(n+1)^2}$. A est vraie.

**Étape 2 — Comparer à 1.**
Le numérateur vaut $n(n+2) = n^2 + 2n$ et le dénominateur vaut $(n+1)^2 = n^2 + 2n + 1$. Comme $n^2 + 2n < n^2 + 2n + 1$, le quotient est strictement inférieur à $1$ pour tout $n \ge 1$. B est vraie.

**Étape 3 — Conclure et réfuter D.**
Le quotient étant inférieur à $1$ et les termes positifs, on a $u_{n+1} < u_n$ pour tout $n \ge 1$ : la suite est strictement décroissante. C est vraie. D est fausse : pour $n \ge 1$, $n+1 > 0$ et $n > 0$, donc tous les termes sont strictement positifs.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{u_{n+1}}{u_n} = \frac{n(n+2)}{(n+1)^2}$ pour tout $n \ge 1$ », la proposition B : « $\frac{u_{n+1}}{u_n} < 1$ pour tout $n \ge 1$ » et la proposition C : « la suite $(u_n)$ est strictement décroissante ».`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $u_n > 0$, $\frac{u_{n+1}}{u_n} > 1$ équivaut à $u_{n+1} > u_n$ pour tout $n$, donc à la stricte croissance. A est vraie. B : $\frac{u_{n+1}}{u_n} = 1$ équivaut à $u_{n+1} = u_n$ pour tout $n$, donc à une suite constante. B est vraie.

**Étape 2 — Réfuter C.**
C est fausse : la méthode 2 utilise le quotient $\frac{u_{n+1}}{u_n}$, qui n'a pas de sens si un terme $u_n$ est nul. C'est précisément pour cela que l'on exige des termes strictement positifs.

**Étape 3 — Vérifier D.**
D : pour $u_n > 0$, $\frac{u_{n+1}}{u_n} \le 1$ équivaut à $u_{n+1} \le u_n$ pour tout $n$, c'est-à-dire à une suite décroissante au sens large. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\frac{u_{n+1}}{u_n} > 1$ pour tout $n$, alors $(u_n)$ est strictement croissante », la proposition B : « si $\frac{u_{n+1}}{u_n} = 1$ pour tout $n$, alors $(u_n)$ est constante » et la proposition D : « si $\frac{u_{n+1}}{u_n} \le 1$ pour tout $n$, alors $(u_n)$ est décroissante ».`,
    r`**Étape 1 — Vérifier la positivité et calculer le quotient.**
Pour $u_n = \frac{n^2}{2^n}$ avec $n \ge 1$, tous les termes sont strictement positifs. On a $\frac{u_{n+1}}{u_n} = \frac{(n+1)^2/2^{n+1}}{n^2/2^n} = \frac{(n+1)^2}{2^{n+1}} \times \frac{2^n}{n^2} = \frac{(n+1)^2}{2n^2}$.

**Étape 2 — Résoudre l'inégalité.**
On veut $\frac{u_{n+1}}{u_n} \le 1$, ce qui équivaut, puisque $2n^2 > 0$, à $(n+1)^2 \le 2n^2$. En développant : $n^2 + 2n + 1 \le 2n^2$, soit $n^2 - 2n - 1 \ge 0$.

**Étape 3 — Conclure pour $n$ entier.**
Les racines de $x^2 - 2x - 1$ sont $1 - \sqrt{2} < 0$ et $1 + \sqrt{2} \approx 2{,}414$. L'inégalité est vraie pour $n \ge 1 + \sqrt{2}$, donc pour $n \ge 3$. On vérifie : pour $n = 2$, le quotient vaut $\frac{9}{8} > 1$ ; pour $n = 3$, il vaut $\frac{16}{18} = \frac{8}{9} < 1$. Le plus petit entier est donc $3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
  ],
  "1re-suites-p2-s4": [
    r`**Étape 1 — Relier $u_n$ et $f(n)$.**
On suppose qu'il existe une fonction $f$ définie sur $[0\,;\,+\infty[$ telle que $u_n = f(n)$ pour tout $n \in \mathbb{N}$. Pour tout $n$, on a $n \le n+1$.

**Étape 2 — Utiliser la monotonie de $f$.**
Si $f$ est croissante sur $[0\,;\,+\infty[$, alors $n \le n+1$ entraîne $f(n) \le f(n+1)$, c'est-à-dire $u_n \le u_{n+1}$ pour tout $n$. La suite $(u_n)$ est donc croissante. Si $f$ est strictement croissante, on obtient la stricte croissance.

**Étape 3 — Éliminer les autres propositions.**
B inverse le sens de l'inégalité. C est insuffisant : la définition de $f$ en $0$ seul ne dit rien sur ses variations. D est sans rapport avec le sens de variation. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « si $u_n = f(n)$ et si $f$ est croissante sur $[0\,;\,+\infty[$, alors $(u_n)$ est croissante ».`,
    r`**Étape 1 — Étudier la fonction associée.**
Pour $u_n = 3n + 2$, la fonction associée est $f(x) = 3x + 2$ sur $[0\,;\,+\infty[$. Sa dérivée est $f'(x) = 3$.

**Étape 2 — Conclure sur $f$.**
Comme $f'(x) = 3 > 0$ pour tout $x \ge 0$, la fonction $f$ est strictement croissante sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure pour la suite.**
Pour tout $n$, on a $n < n+1$, donc $f(n) < f(n+1)$, soit $u_n < u_{n+1}$. La suite est strictement croissante. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « elle est strictement croissante ».`,
    r`**Étape 1 — Dériver la fonction associée.**
Pour $u_n = n^2$, la fonction associée est $f(x) = x^2$. Sa dérivée est $f'(x) = 2x$.

**Étape 2 — Évaluer en $x = 1$.**
On remplace $x$ par $1$ : $f'(1) = 2 \times 1 = 2$.

**Étape 3 — Vérifier.**
Comme $f'(x) = 2x > 0$ pour tout $x > 0$, la fonction $f$ est strictement croissante sur $[0\,;\,+\infty[$, ce qui confirme que la suite $u_n = n^2$ est strictement croissante. La valeur demandée est $f'(1) = 2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Exploiter la stricte croissance de $f$.**
On suppose que $f$ est strictement croissante sur $[0\,;\,+\infty[$ et que $u_n = f(n)$ pour tout $n \in \mathbb{N}$. Pour tout $n$, on a $n < n+1$.

**Étape 2 — Appliquer la définition.**
La stricte croissance de $f$ donne $f(n) < f(n+1)$, c'est-à-dire $u_n < u_{n+1}$, pour tout $n \in \mathbb{N}$.

**Étape 3 — Conclure.**
La suite $(u_n)$ est strictement croissante. L'affirmation est donc vraie ; le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Dériver la fonction associée.**
Pour $u_n = \frac{1}{n}$ avec $n \ge 1$, on considère $f(x) = \frac{1}{x}$ sur $]0\,;\,+\infty[$. Sa dérivée est $f'(x) = -\frac{1}{x^2}$.

**Étape 2 — Étudier le signe de la dérivée.**
Pour tout $x > 0$, $x^2 > 0$, donc $-\frac{1}{x^2} < 0$. La fonction $f$ est strictement décroissante sur $]0\,;\,+\infty[$.

**Étape 3 — Conclure pour la suite.**
Pour tout $n \ge 1$, on a $n < n+1$, donc $f(n) > f(n+1)$, soit $u_n > u_{n+1}$. La suite est strictement décroissante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « elle est strictement décroissante ».`,
    r`**Étape 1 — Dériver la fonction associée.**
Pour $u_n = 2n^2 + 1$, on considère $f(x) = 2x^2 + 1$ sur $[0\,;\,+\infty[$. Sa dérivée est $f'(x) = 4x$.

**Étape 2 — Étudier le signe.**
Pour tout $x > 0$, $f'(x) = 4x > 0$. La fonction $f$ est donc strictement croissante sur $[0\,;\,+\infty[$ (elle est même strictement croissante sur cet intervalle fermé, car $f(0) = 1$ et $f(x) > 1$ pour $x > 0$).

**Étape 3 — Conclure pour la suite.**
Ainsi $u_{n+1} - u_n = f(n+1) - f(n) > 0$ pour tout $n \in \mathbb{N}$ : la suite est strictement croissante. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « elle est strictement croissante ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x) = x^2 + 3x$, la dérivée est $f'(x) = 2x + 3$.

**Étape 2 — Évaluer en $x = 2$.**
On obtient $f'(2) = 2 \times 2 + 3 = 4 + 3 = 7$.

**Étape 3 — Interpréter.**
Comme $f'(x) = 2x + 3 > 0$ pour tout $x \ge 0$, la fonction $f$ est strictement croissante sur $[0\,;\,+\infty[$, donc la suite $u_n = f(n)$ est strictement croissante. La valeur demandée est bien $7$.

> **Conclusion.** La réponse est $\boxed{7}$.`,
    r`**Étape 1 — Comprendre la portée de la méthode 3.**
La méthode 3 donne une condition suffisante : si $f$ est monotone sur $[0\,;\,+\infty[$, alors la suite $u_n = f(n)$ est monotone. Mais la réciproque est fausse : une fonction peut ne pas être monotone sur tout l'intervalle tout en donnant une suite monotone sur les entiers.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x) = \left(x - \frac{1}{2}\right)^2$. Sa dérivée $f'(x) = 2x - 1$ est négative sur $[0\,;\,\frac{1}{2}[$ et positive sur $]\frac{1}{2}\,;\,+\infty[$ : $f$ n'est pas monotone sur $[0\,;\,+\infty[$. Pourtant, $u_0 = 0{,}25$, $u_1 = 0{,}25$, $u_2 = 2{,}25$, etc., et $u_{n+1} - u_n = 2n \ge 0$ : la suite est croissante.

**Étape 3 — Conclure.**
L'implication affirmée est donc fausse. Le mot attendu est « faux ».

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Dériver la fonction associée.**
Pour $u_n = 5 - 2n$, la fonction associée est $f(x) = 5 - 2x$ sur $[0\,;\,+\infty[$. Sa dérivée est $f'(x) = -2$.

**Étape 2 — Conclure sur $f$.**
Comme $f'(x) = -2 < 0$ pour tout $x \ge 0$, la fonction $f$ est strictement décroissante sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure pour la suite.**
Pour tout $n$, $n+1 > n$ entraîne $f(n+1) < f(n)$, c'est-à-dire $u_{n+1} < u_n$. La suite est strictement décroissante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « elle est strictement décroissante ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_4$.**
Pour $u_n = \sqrt{n}$, on a $u_1 = \sqrt{1} = 1$ et $u_4 = \sqrt{4} = 2$.

**Étape 2 — Former la différence.**
On obtient $u_4 - u_1 = 2 - 1 = 1$.

**Étape 3 — Interpréter avec la fonction associée.**
La fonction $f(x) = \sqrt{x}$ est strictement croissante sur $[0\,;\,+\infty[$, ce qui est cohérent avec $u_4 > u_1$ et avec la stricte croissance de la suite $u_n = \sqrt{n}$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Écrire la fonction associée.**
Pour $u_n = \frac{n+1}{n}$, on a $u_n = 1 + \frac{1}{n}$ pour $n \ge 1$. La fonction associée est $f(x) = 1 + \frac{1}{x}$ sur $]0\,;\,+\infty[$.

**Étape 2 — Dériver et étudier le signe.**
On a $f'(x) = -\frac{1}{x^2}$. Pour tout $x > 0$, $x^2 > 0$, donc $f'(x) < 0$. La fonction $f$ est strictement décroissante sur $]0\,;\,+\infty[$.

**Étape 3 — Conclure pour la suite.**
Pour tout $n \ge 1$, $n < n+1$ entraîne $f(n) > f(n+1)$, soit $u_n > u_{n+1}$. La suite est strictement décroissante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « elle est strictement décroissante ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x) = x + \frac{1}{x}$ sur $]0\,;\,+\infty[$, on a $f'(x) = 1 - \frac{1}{x^2}$.

**Étape 2 — Évaluer en $x = 2$.**
On obtient $f'(2) = 1 - \frac{1}{2^2} = 1 - \frac{1}{4} = \frac{3}{4} = 0{,}75$.

**Étape 3 — Interpréter.**
Comme $f'(2) = 0{,}75 > 0$, la fonction $f$ est croissante au voisinage de $2$ ; plus précisément, $f'(x) > 0$ pour $x > 1$. La suite $u_n = n + \frac{1}{n}$ est donc croissante à partir de $n = 1$. La valeur demandée est $0{,}75$.

> **Conclusion.** La réponse est $\boxed{0.75}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n = n^2 - 4n$, on a $u_0 = 0$, $u_1 = 1 - 4 = -3$, $u_2 = 4 - 8 = -4$, $u_3 = 9 - 12 = -3$ et $u_4 = 16 - 16 = 0$.

**Étape 2 — Observer deux évolutions contraires.**
On a $u_1 < u_0$ et $u_2 < u_1$ : la suite commence par décroître. Puis $u_3 > u_2$ et $u_4 > u_3$ : elle augmente ensuite.

**Étape 3 — Conclure.**
La suite n'est ni croissante ni décroissante : elle n'est pas monotone. L'affirmation est vraie ; le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Dériver la fonction associée.**
Pour $u_n = \frac{1}{\sqrt{n}}$ avec $n \ge 1$, on considère $f(x) = \frac{1}{\sqrt{x}} = x^{-1/2}$ sur $]0\,;\,+\infty[$. Sa dérivée est $f'(x) = -\frac{1}{2} x^{-3/2} = -\frac{1}{2 x^{3/2}}$.

**Étape 2 — Étudier le signe.**
Pour tout $x > 0$, $2 x^{3/2} > 0$, donc $f'(x) < 0$. La fonction $f$ est strictement décroissante sur $]0\,;\,+\infty[$.

**Étape 3 — Conclure pour la suite.**
Pour tout $n \ge 1$, $n < n+1$ entraîne $f(n) > f(n+1)$, soit $u_n > u_{n+1}$. La suite est strictement décroissante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « elle est strictement décroissante ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
Pour $f(x) = x^2 - 4x$ sur $[0\,;\,+\infty[$, la dérivée est $f'(x) = 2x - 4 = 2(x - 2)$. Elle est négative pour $x < 2$ et positive pour $x > 2$.

**Étape 2 — Localiser le minimum.**
La fonction $f$ est décroissante sur $[0\,;\,2]$ puis croissante sur $[2\,;\,+\infty[$ : elle atteint son minimum en $x = 2$. Ce minimum vaut $f(2) = 4 - 8 = -4$.

**Étape 3 — Conclure pour les entiers.**
Parmi les valeurs $f(n)$ pour $n \in \mathbb{N}$, la plus petite est donc obtenue pour $n = 2$. On vérifie : $u_2 = -4$, $u_1 = -3$, $u_3 = -3$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Étudier $f$ sur $[0\,;\,+\infty[$.**
Pour $f(x) = \left(x - \frac{1}{2}\right)^2$, la dérivée est $f'(x) = 2\left(x - \frac{1}{2}\right) = 2x - 1$. Elle est négative pour $x < \frac{1}{2}$ et positive pour $x > \frac{1}{2}$ : $f$ est décroissante puis croissante, donc non monotone sur $[0\,;\,+\infty[$.

**Étape 2 — Calculer les termes de la suite.**
On a $u_0 = \left(0 - \frac{1}{2}\right)^2 = \frac{1}{4}$, $u_1 = \left(1 - \frac{1}{2}\right)^2 = \frac{1}{4}$, puis $u_2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$, $u_3 = \left(\frac{5}{2}\right)^2 = \frac{25}{4}$, etc. Pour tout $n \in \mathbb{N}$, $u_{n+1} - u_n = 2n \ge 0$.

**Étape 3 — Conclure.**
La suite est croissante au sens large : $u_0 = u_1$ puis les termes augmentent strictement. Elle n'est pas strictement croissante à cause de l'égalité $u_0 = u_1$. Cet exemple montre que la réciproque de la méthode 3 est fausse. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « elle est croissante au sens large sans être strictement croissante ».`,
    r`**Étape 1 — Vérifier A, B et D.**
A : si $f$ est croissante sur $[0\,;\,+\infty[$, alors $n \le n+1$ entraîne $f(n) \le f(n+1)$, donc $u_n \le u_{n+1}$ : la suite est croissante. A est vraie. B : si $f$ est strictement décroissante, $n < n+1$ entraîne $f(n) > f(n+1)$, donc $u_n > u_{n+1}$ : la suite est strictement décroissante. B est vraie. D : si $f$ est constante, $f(n)$ garde la même valeur pour tout $n$ : la suite est constante. D est vraie.

**Étape 2 — Réfuter C.**
C est fausse : la méthode 3 ne donne qu'une condition suffisante. Le contre-exemple $f(x) = \left(x - \frac{1}{2}\right)^2$ n'est pas monotone sur $[0\,;\,+\infty[$, mais la suite $u_n = f(n)$ est croissante au sens large.

**Étape 3 — Conclure.**
Les trois propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est croissante sur $[0\,;\,+\infty[$, alors la suite $u_n = f(n)$ est croissante. », la proposition B : « Si $f$ est strictement décroissante sur $[0\,;\,+\infty[$, alors la suite $u_n = f(n)$ est strictement décroissante. » et la proposition D : « Si $f$ est constante sur $[0\,;\,+\infty[$, alors la suite $u_n = f(n)$ est constante. ».`,
    r`**Étape 1 — Vérifier A.**
Pour $f(x) = 1 + \frac{1}{x} = 1 + x^{-1}$ sur $]0\,;\,+\infty[$, la dérivée est $f'(x) = -x^{-2} = -\frac{1}{x^2}$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : pour tout $x > 0$, $x^2 > 0$, donc $-\frac{1}{x^2} < 0$. La fonction $f$ est strictement décroissante sur $]0\,;\,+\infty[$. B est vraie. C : pour tout $n \ge 1$, $n < n+1$ entraîne $f(n) > f(n+1)$, donc $u_n > u_{n+1}$. La suite est strictement décroissante. C est vraie.

**Étape 3 — Réfuter D.**
D est fausse : $f'(x) < 0$ sur $]0\,;\,+\infty[$, donc $f$ est strictement décroissante et non croissante sur cet intervalle. De plus, $f$ n'est pas définie en $0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(x) = -\frac{1}{x^2}$ pour tout $x > 0$ », la proposition B : « $f$ est strictement décroissante sur $]0\,;\,+\infty[$ » et la proposition C : « la suite $(u_n)$ est strictement décroissante ».`,
    r`**Étape 1 — Vérifier A.**
Pour $f(x) = x^2 - 4x$ sur $[0\,;\,+\infty[$, la dérivée est $f'(x) = 2x - 4$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : $f'(x) = 2(x - 2)$ est négatif pour $x < 2$ et positif pour $x > 2$. La fonction $f$ est donc décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. B est vraie. C : les termes $u_0 = 0$, $u_1 = -3$, $u_2 = -4$, $u_3 = -3$, $u_4 = 0$ diminuent puis augmentent : la suite n'est pas monotone. C est vraie.

**Étape 3 — Réfuter D.**
D est fausse : $f$ n'est pas croissante sur tout $[0\,;\,+\infty[$, puisqu'elle décroît sur $[0\,;\,2]$. La méthode 3 ne permet donc pas de conclure directement à la monotonie de la suite, ce que confirme l'étude des premiers termes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(x) = 2x - 4$ pour tout $x \ge 0$ », la proposition B : « $f$ est décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$ » et la proposition C : « la suite $(u_n)$ n'est pas monotone ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n = n^3 - 3n$, on a $u_{n+1} - u_n = (n+1)^3 - 3(n+1) - (n^3 - 3n)$. Or $(n+1)^3 = n^3 + 3n^2 + 3n + 1$, donc $u_{n+1} - u_n = n^3 + 3n^2 + 3n + 1 - 3n - 3 - n^3 + 3n = 3n^2 + 3n - 2$.

**Étape 2 — Tester les premiers entiers.**
Pour $n = 0$, la différence vaut $3 \times 0 + 3 \times 0 - 2 = -2 < 0$. Pour $n = 1$, elle vaut $3 + 3 - 2 = 4 \ge 0$. La condition $u_{n+1} \ge u_n$ est donc vérifiée à partir de $n = 1$.

**Étape 3 — Interpréter avec la fonction associée.**
La fonction $f(x) = x^3 - 3x$ a pour dérivée $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, négative sur $[0\,;\,1[$ et positive sur $]1\,;\,+\infty[$. La suite décroît de $u_0$ à $u_1$, puis croît à partir de $n = 1$. Le plus petit entier cherché est donc $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
  ],
  "1re-suites-p3-s0": [
    r`**Étape 1 — Rappeler la définition.**
Une suite $(u_n)$ est arithmétique de raison $r$ lorsque, pour tout entier naturel $n$,
$$u_{n+1}=u_n+r.$$
**Étape 2 — Isoler la différence.**
En retranchant $u_n$ aux deux membres, on obtient
$$u_{n+1}-u_n=r.$$
La différence entre deux termes consécutifs est donc constante et égale à la raison $r$.
**Étape 3 — Éliminer les autres propositions.**
$u_n$ dépend de $n$, $n$ est l'indice et $q$ désigne plutôt la raison d'une suite géométrique. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $r$ ».`,
    r`**Étape 1 — Utiliser la relation de récurrence.**
Pour une suite arithmétique de raison $r$, on a $u_{n+1}=u_n+r$ pour tout entier naturel $n$.
**Étape 2 — Calculer $u_1$.**
Ici $u_0=3$ et $r=5$, donc en prenant $n=0$ :
$$u_1=u_0+r=3+5=8.$$
**Étape 3 — Vérifier.**
Le terme suivant s'obtient bien en ajoutant la raison $5$ au terme initial $3$. On obtient $8$, qui est cohérent avec une suite croissante de raison positive.

> **Conclusion.** On a $u_1=\boxed{8}$.`,
    r`**Étape 1 — Analyser les données nécessaires.**
Une suite arithmétique est définie par la donnée de son premier terme $u_0$ et de sa raison $r$, car la relation $u_{n+1}=u_n+r$ permet alors de calculer tous les termes de proche en proche.
**Étape 2 — Vérifier l'unicité.**
Si deux suites arithmétiques ont le même premier terme et la même raison, elles ont le même terme suivant, puis le même terme d'après, et ainsi de suite : elles sont identiques.
**Étape 3 — Conclure.**
La donnée du couple $(u_0;r)$ détermine donc entièrement la suite arithmétique. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier le premier terme et la raison.**
Dans l'énoncé, on lit $u_0=7$ et $r=-2$. Chaque terme s'obtient donc en ajoutant $-2$ au terme précédent, ce qui revient à retrancher $2$.
**Étape 2 — Calculer les termes successifs.**
On obtient
$$u_1=7-2=5,\qquad u_2=5-2=3,\qquad u_3=3-2=1.$$
**Étape 3 — Vérifier par la formule.**
Comme $u_3=u_0+3r$, on retrouve $u_3=7+3\times(-2)=7-6=1$. Le résultat est cohérent.

> **Conclusion.** On a $u_3=\boxed{1}$.`,
    r`**Étape 1 — Vérifier les deux premières relations.**
La relation $u_{n+1}=u_n+r$ est exactement la définition d'une suite arithmétique de raison $r$ : A est vraie. En retranchant $u_n$, on obtient $u_{n+1}-u_n=r$ : B est vraie.
**Étape 2 — Réfuter C.**
La relation $u_{n+1}=r u_n$ caractérise une suite géométrique de raison $r$, et non une suite arithmétique : C est fausse.
**Étape 3 — Vérifier D.**
Pour tout $n\ge1$, la relation $u_n=u_{n-1}+r$ s'écrit aussi $u_n-u_{n-1}=r$. C'est la définition appliquée au rang $n-1$, donc D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1}=u_n+r$ », la proposition B : « $u_{n+1}-u_n=r$ » et la proposition D : « $u_n=u_{n-1}+r$ pour tout $n\ge1$ ».`,
    r`**Étape 1 — Calculer les termes successifs.**
La suite est arithmétique de raison $3$, donc chaque terme s'obtient en ajoutant $3$ au précédent. À partir de $u_0=2$ :
$$u_1=5,\qquad u_2=8,\qquad u_3=11,\qquad u_4=14.$$
**Étape 2 — Utiliser la formule du terme général.**
On peut aussi écrire $u_4=u_0+4r=2+4\times3=2+12=14$. Les deux méthodes donnent le même résultat.
**Étape 3 — Choisir la proposition.**
La valeur $u_4=14$ correspond à la proposition B. Les valeurs $9$, $12$ et $11$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $14$ ».`,
    r`**Étape 1 — Repérer le décalage d'indice.**
On passe de l'indice $2$ à l'indice $5$ en ajoutant $3$ à l'indice. Il faut donc ajouter trois fois la raison pour aller de $u_2$ à $u_5$.
**Étape 2 — Appliquer la formule.**
Avec $u_2=9$ et $r=4$,
$$u_5=u_2+(5-2)r=9+3\times4=9+12=21.$$
**Étape 3 — Vérifier terme par terme.**
On peut contrôler : $u_3=13$, $u_4=17$ et $u_5=21$. Le calcul est donc cohérent.

> **Conclusion.** On a $u_5=\boxed{21}$.`,
    r`**Étape 1 — Identifier les données.**
La suite est arithmétique avec $u_0=5$ et $r=-3$. On cherche $u_4$.
**Étape 2 — Appliquer la formule.**
$$u_4=u_0+4r=5+4\times(-3)=5-12=-7.$$
**Étape 3 — Vérifier en pas à pas.**
En ajoutant $-3$ successivement : $u_1=2$, $u_2=-1$, $u_3=-4$ et $u_4=-7$. On retrouve bien la même valeur. On peut aussi contrôler que $u_2-u_1=-3$ et $u_4-u_3=-3$, ce qui correspond à la raison $r=-3$ de la suite.

> **Conclusion.** On a $u_4=\boxed{-7}$.`,
    r`**Étape 1 — Traduire une raison nulle.**
Si $r=0$, la définition $u_{n+1}=u_n+r$ devient
$$u_{n+1}=u_n$$
pour tout entier naturel $n$.
**Étape 2 — Interpréter l'égalité.**
Chaque terme est égal au suivant, donc par enchaînement $u_0=u_1=u_2=\cdots$. Tous les termes de la suite ont la même valeur $u_0$.
**Étape 3 — Conclure.**
La suite est bien constante. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Examiner A et B.**
La relation $u_{n+1}=u_n+4$ a la forme $u_{n+1}=u_n+r$ avec $r=4$ : la suite $(u_n)$ est arithmétique de raison $4$, donc A est vraie. En revanche, $v_{n+1}=2v_n$ est la relation de récurrence d'une suite géométrique de raison $2$ (si $v_0\ne0$) : B est fausse.
**Étape 2 — Examiner C.**
La relation $w_{n+1}=w_n-3$ s'écrit $w_{n+1}=w_n+(-3)$ : la suite $(w_n)$ est arithmétique de raison $-3$, donc C est vraie.
**Étape 3 — Réfuter D.**
La relation $t_{n+1}=t_n^2$ dépend du carré du terme précédent et non d'une différence constante. Par exemple, avec $t_0=2$, on obtient $t_1=4$ et $t_2=16$ : la différence $t_1-t_0=2$ est différente de $t_2-t_1=12$. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1}=u_n+4$ » et la proposition C : « $w_{n+1}=w_n-3$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Pour une suite arithmétique de raison $r$, on a $u_3-u_2=r$.
**Étape 2 — Calculer la différence.**
Ici $u_2=5$ et $u_3=11$, donc
$$r=u_3-u_2=11-5=6.$$
**Étape 3 — Éliminer les autres propositions.**
La valeur $5$ est le terme $u_2$ lui-même, $16$ est la somme $u_2+u_3$ et $-6$ correspondrait à $u_2-u_3$, qui n'est pas la raison puisque l'on progresse de $u_2$ vers $u_3$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $6$ ».`,
    r`**Étape 1 — Exprimer l'écart entre les termes.**
Pour une suite arithmétique de raison $r$, on a
$$u_6=u_1+(6-1)r=u_1+5r.$$
**Étape 2 — Remplacer par les valeurs connues.**
Comme $u_1=4$ et $u_6=24$,
$$24=4+5r.$$
**Étape 3 — Résoudre.**
On soustrait $4$ : $20=5r$, donc $r=\dfrac{20}{5}=4$. On peut vérifier que $u_1+5r=4+20=24$. Cette valeur de $r$ est cohérente avec la donnée $u_6=24$ : la suite est bien arithmétique de raison $4$.

> **Conclusion.** La raison vaut $r=\boxed{4}$.`,
    r`**Étape 1 — Calculer d'abord la raison.**
On sait que $u_5=u_0+5r$, donc
$$17=-3+5r.$$
Ainsi $5r=20$, d'où $r=4$.
**Étape 2 — Calculer $u_{10}$.**
On utilise $u_{10}=u_0+10r$ :
$$u_{10}=-3+10\times4=-3+40=37.$$
**Étape 3 — Vérifier par un autre chemin.**
On peut aussi partir de $u_5$ : $u_{10}=u_5+(10-5)r=17+5\times4=17+20=37$. Les deux calculs concordent. On vérifie de plus que $u_5=u_0+5\times4=-3+20=17$, ce qui correspond à la donnée initiale.

> **Conclusion.** On a $u_{10}=\boxed{37}$.`,
    r`**Étape 1 — Calculer la raison.**
De $u_1$ à $u_4$, l'indice augmente de $3$. Donc
$$u_4=u_1+3r,$$
soit $19=7+3r$. Ainsi $3r=12$ et $r=4$.
**Étape 2 — Remonter au premier terme.**
On a $u_1=u_0+r$, donc $u_0=u_1-r=7-4=3$.
**Étape 3 — Choisir la proposition.**
La valeur $u_0=3$ correspond à la proposition C. On peut vérifier : $u_1=3+4=7$ et $u_4=3+4\times4=19$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Calculer les termes à partir de $u_0$.**
On a $u_0=4$ et $r=-3$, donc :
$$u_1=4-3=1,\qquad u_2=1-3=-2.$$
Ainsi A et B sont vraies.
**Étape 2 — Calculer les termes suivants.**
$$u_3=u_2-3=-2-3=-5,\qquad u_4=-5-3=-8.$$
Donc C est fausse et D est vraie.
**Étape 3 — Vérifier par la formule.**
On a $u_3=u_0+3r=4-9=-5$ et $u_4=4-12=-8$. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=1$ », la proposition B : « $u_2=-2$ » et la proposition D : « $u_4=-8$ ».`,
    r`**Étape 1 — Calculer la raison.**
De l'indice $3$ à l'indice $8$, il y a $8-3=5$ pas. Donc
$$u_8=u_3+5r.$$
En remplaçant : $25=10+5r$, d'où $5r=15$ et $r=3$.
**Étape 2 — Remonter à $u_0$.**
On a $u_3=u_0+3r$, soit $10=u_0+9$. Donc $u_0=1$.
**Étape 3 — Choisir la proposition.**
La valeur $u_0=1$ correspond à la proposition D. Vérification : $u_3=1+3\times3=10$ et $u_8=1+8\times3=25$.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Écrire la différence des termes de $(v_n)$.**
La suite $(v_n)$ est définie par $v_n=2u_n-1$. Pour tout entier naturel $n$,
$$v_{n+1}-v_n=(2u_{n+1}-1)-(2u_n-1)=2(u_{n+1}-u_n).$$
**Étape 2 — Utiliser la raison de $(u_n)$.**
Comme $(u_n)$ est arithmétique de raison $5$, on a $u_{n+1}-u_n=5$. Donc
$$v_{n+1}-v_n=2\times5=10.$$
**Étape 3 — Conclure.**
La différence $v_{n+1}-v_n$ est constante et égale à $10$ : la suite $(v_n)$ est arithmétique de raison $10$.

> **Conclusion.** La raison de $(v_n)$ est $\boxed{10}$.`,
    r`**Étape 1 — Exprimer les deux sommes à l'aide de $u_0$ et $r$.**
Pour une suite arithmétique, $u_n=u_0+nr$. Donc
$$u_2+u_5=(u_0+2r)+(u_0+5r)=2u_0+7r,$$
et
$$u_1+u_4=(u_0+r)+(u_0+4r)=2u_0+5r.$$
**Étape 2 — Soustraire les deux égalités.**
On obtient
$$(u_2+u_5)-(u_1+u_4)=(2u_0+7r)-(2u_0+5r)=2r.$$
**Étape 3 — Calculer $r$.**
Avec les valeurs de l'énoncé : $2r=21-15=6$, donc $r=3$. La raison est bien constante, ce qui confirme la nature arithmétique de la suite.

> **Conclusion.** La raison vaut $r=\boxed{3}$.`,
    r`**Étape 1 — Traduire la constance de la suite.**
La suite définie par $u_{n+1}=u_n+m^2-4$ est constante si et seulement si sa raison $r=m^2-4$ est nulle.
**Étape 2 — Résoudre l'équation.**
On doit donc avoir
$$m^2-4=0\iff m^2=4\iff m=2\ \text{ou}\ m=-2.$$
**Étape 3 — Vérifier les propositions.**
Les valeurs $2$ et $-2$ correspondent aux propositions A et B. Pour $m=2$ ou $m=-2$, on a bien $u_{n+1}=u_n$, donc la suite est constante. Les valeurs $4$ et $0$ donnent une raison non nulle : C et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2$ » et la proposition B : « $-2$ ».`,
    r`**Étape 1 — Écrire le terme général.**
La suite est arithmétique de premier terme $u_0=-2$ et de raison $5$, donc pour tout entier naturel $n$ :
$$u_n=u_0+nr=-2+5n.$$
**Étape 2 — Traduire la condition $u_n=2023$.**
On résout
$$-2+5n=2023.$$
En ajoutant $2$ : $5n=2025$.
**Étape 3 — Calculer $n$ et vérifier.**
On obtient $n=\dfrac{2025}{5}=405$. Ce nombre est bien un entier naturel. Vérification : $u_{405}=-2+5\times405=-2+2025=2023$.

> **Conclusion.** L'indice cherché est $n=\boxed{405}$.`,
  ],
  "1re-suites-p3-s1": [
    r`**Étape 1 — Rappeler la définition.**
Une suite arithmétique de raison $r$ vérifie $u_{n+1}=u_n+r$ pour tout $n\in\mathbb{N}$. Chaque terme s'obtient en ajoutant $r$ au terme précédent.
**Étape 2 — Démontrer la formule par récurrence.**
Pour $n=0$, $u_0+0\times r=u_0$ : l'initialisation est vraie. Si $u_n=u_0+nr$, alors
$$u_{n+1}=u_n+r=u_0+nr+r=u_0+(n+1)r.$$
La propriété est héréditaire, donc vraie pour tout $n$.
**Étape 3 — Éliminer les autres propositions.**
La somme $u_0+n+r$ ajoute $n$ au lieu de multiplier $r$ par $n$ ; $u_0+r^n$ est une formule de nature géométrique ; $u_0+(n-1)r$ correspondrait à un premier terme de rang $1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n=u_0+nr$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=2$ et $r=5$. Le terme général d'une suite arithmétique est $u_n=u_0+nr$.
**Étape 2 — Remplacer $n$ par $7$.**
$$u_7=u_0+7r=2+7\times5.$$
**Étape 3 — Calculer.**
$$u_7=2+35=37.$$
On peut vérifier en ajoutant successivement $5$ aux termes $u_1=7$, $u_2=12$, $u_3=17$, $u_4=22$, $u_5=27$ et $u_6=32$ : on obtient bien $u_7=37$. Le résultat est cohérent avec une suite strictement croissante, puisque la raison $5$ est positive.

> **Conclusion.** On a $u_7=\boxed{37}$.`,
    r`**Étape 1 — Écrire la formule à partir de $p$.**
Pour une suite arithmétique de raison $r$, on a $u_n=u_p+(n-p)r$ pour tous entiers $p\le n$. On le démontre en appliquant le terme général à la suite $v_k=u_{p+k}$, de premier terme $v_0=u_p$ et de même raison $r$.
**Étape 2 — Vérifier le nombre de pas.**
De l'indice $p$ à l'indice $n$, on ajoute $r$ exactement $n-p$ fois. Donc $u_n=u_p+(n-p)r$.
**Étape 3 — Conclure.**
La formule proposée est exacte pour tous $p\le n$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser le terme général.**
La suite est arithmétique de premier terme $u_0=10$ et de raison $r=-3$, donc $u_n=u_0+nr$.
**Étape 2 — Calculer $u_6$.**
$$u_6=10+6\times(-3)=10-18.$$
**Étape 3 — Conclure et vérifier.**
On obtient $u_6=-8$. En ajoutant $-3$ six fois à partir de $10$, on obtient successivement $7$, $4$, $1$, $-2$, $-5$ puis $-8$, ce qui confirme le résultat.

> **Conclusion.** On a $u_6=\boxed{-8}$.`,
    r`**Étape 1 — Examiner les expressions de la forme $an+b$.**
Une suite définie par $u_n=an+b$ est arithmétique de raison $a$, car $u_{n+1}-u_n=a$. Ainsi $u_n=3+2n$ est arithmétique de raison $2$ : A est vraie. De même, $w_n=-4+7n$ est arithmétique de raison $7$ : C est vraie.
**Étape 2 — Réfuter B.**
$v_n=5\times2^n$ est de la forme $v_0\times q^n$ avec $q=2$ : c'est une suite géométrique, et non arithmétique. B est fausse.
**Étape 3 — Réfuter D.**
Pour $t_n=n^2+1$, on a $t_{n+1}-t_n=(n+1)^2+1-(n^2+1)=2n+1$, qui dépend de $n$ : la différence n'est pas constante. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=3+2n$ » et la proposition C : « $w_n=-4+7n$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Avec $u_0=-1$ et $r=4$, on a $u_n=u_0+nr=-1+4n$.
**Étape 2 — Calculer $u_5$.**
On remplace $n$ par $5$ :
$$u_5=-1+4\times5=-1+20=19.$$
**Étape 3 — Éliminer les autres propositions.**
La valeur $15$ correspondrait à $u_4=-1+16$, la valeur $18$ à $u_0+19$ et la valeur $20$ à $5r$ sans le premier terme. La valeur correcte est $19$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $19$ ».`,
    r`**Étape 1 — Repérer l'écart entre les indices.**
On passe de l'indice $2$ à l'indice $9$ en ajoutant $9-2=7$ à l'indice. Il faut donc ajouter $7$ fois la raison.
**Étape 2 — Appliquer la formule entre deux termes.**
$$u_9=u_2+(9-2)r=7+7\times3.$$
**Étape 3 — Calculer.**
$$u_9=7+21=28.$$
On peut aussi écrire le terme général : $u_0=u_2-2r=7-6=1$, donc $u_9=1+9\times3=28$. Les deux méthodes donnent le même résultat.

> **Conclusion.** On a $u_9=\boxed{28}$.`,
    r`**Étape 1 — Se placer à partir de $u_1$.**
La suite est arithmétique de raison $-5$ et $u_1=12$. Pour aller de l'indice $1$ à l'indice $8$, on ajoute $7$ à l'indice.
**Étape 2 — Calculer $u_8$.**
$$u_8=u_1+(8-1)r=12+7\times(-5).$$
**Étape 3 — Effectuer le calcul.**
$$u_8=12-35=-23.$$
On peut vérifier en calculant d'abord $u_0=u_1-r=12+5=17$, puis $u_8=17+8\times(-5)=17-40=-23$.

> **Conclusion.** On a $u_8=\boxed{-23}$.`,
    r`**Étape 1 — Rappeler la bonne formule.**
Pour une suite arithmétique de raison $r$ et de premier terme $u_0$, on ajoute $r$ à chaque pas, donc $u_n=u_0+nr$.
**Étape 2 — Analyser la formule proposée.**
L'expression $u_0+r^n$ est une puissance de $r$, et non un multiple de $r$. Elle correspondrait à une suite géométrique de raison $r$ lorsque $u_0=1$. Or dans une suite arithmétique, $u_2=u_0+2r$ et non $u_0+r^2$ en général.
**Étape 3 — Conclure.**
La formule proposée est fausse : le terme général est $u_n=u_0+nr$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier les valeurs de $u_n=2n-5$.**
Pour $n=0$, $u_0=2\times0-5=-5$ : A est vraie. Pour $n=3$, $u_3=2\times3-5=6-5=1$ : B est vraie. Pour $n=5$, $u_5=2\times5-5=10-5=5$ : C est vraie.
**Étape 2 — Vérifier D.**
Pour $n=10$, $u_{10}=2\times10-5=20-5=15$, et non $20$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C. On peut remarquer que la suite est arithmétique de raison $2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=-5$ », la proposition B : « $u_3=1$ » et la proposition C : « $u_5=5$ ».`,
    r`**Étape 1 — Comparer à la formule du terme général.**
Pour une suite arithmétique, $u_n=u_0+nr$, où $r$ est la raison. Ici, $u_n=3+4n$.
**Étape 2 — Identifier $r$.**
En écrivant $u_n=3+n\times4$, on lit $u_0=3$ et $r=4$. On peut aussi calculer $u_{n+1}-u_n=3+4(n+1)-(3+4n)=4$.
**Étape 3 — Éliminer les autres propositions.**
$3$ est le premier terme $u_0$, $n$ est l'indice et $-4$ aurait été la raison si le coefficient de $n$ était $-4$. La raison est bien $4$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Appliquer la formule du terme général.**
Pour une suite arithmétique de raison $4$, on a $u_3=u_0+3\times4$.
**Étape 2 — Remplacer $u_3$ par sa valeur.**
$$11=u_0+12.$$
**Étape 3 — Résoudre.**
On retranche $12$ aux deux membres :
$$u_0=11-12=-1.$$
Vérification : $u_3=-1+3\times4=-1+12=11$, ce qui correspond bien à l'énoncé. On peut aussi écrire le terme général $u_n=-1+4n$ et retrouver $u_3$ en remplaçant $n$ par $3$.

> **Conclusion.** On a $u_0=\boxed{-1}$.`,
    r`**Étape 1 — Exprimer $u_6$ en fonction de $u_0$.**
La suite est arithmétique, donc $u_6=u_0+6r$.
**Étape 2 — Remplacer par les valeurs connues.**
Avec $u_0=5$ et $u_6=29$,
$$29=5+6r.$$
**Étape 3 — Résoudre l'équation.**
On retranche $5$ : $24=6r$, donc $r=\dfrac{24}{6}=4$. Vérification : $5+6\times4=5+24=29$. La suite est donc bien arithmétique de raison $4$, et son terme général s'écrit $u_n=5+4n$.

> **Conclusion.** La raison vaut $r=\boxed{4}$.`,
    r`**Étape 1 — Écrire la relation entre $u_4$ et $u_0$.**
Comme la suite est arithmétique de raison $-3$,
$$u_4=u_0+4\times(-3)=u_0-12.$$
**Étape 2 — Remplacer $u_4$ par $22$.**
$$22=u_0-12.$$
**Étape 3 — Isoler $u_0$ et choisir.**
En ajoutant $12$ : $u_0=22+12=34$. La proposition A est correcte. Les valeurs $10$, $25$ et $37$ ne conviennent pas : par exemple $u_4=10-12=-2$ et $u_4=25-12=13$.

> **Conclusion.** La bonne réponse est la proposition A : « $34$ ».`,
    r`**Étape 1 — Calculer la raison.**
De l'indice $2$ à l'indice $5$, il y a $5-2=3$ pas. Donc
$$u_5=u_2+3r,$$
soit $17=5+3r$. Ainsi $3r=12$ et $r=4$.
**Étape 2 — Calculer $u_0$.**
On a $u_2=u_0+2r$, donc $5=u_0+8$, d'où $u_0=-3$.
**Étape 3 — Vérifier C et D.**
Le terme général est $u_n=-3+4n$. Alors $u_7=-3+28=25$ : C est vraie. En revanche, $u_{10}=-3+40=37$, et non $33$ : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $r=4$ », la proposition B : « $u_0=-3$ » et la proposition C : « $u_7=25$ ».`,
    r`**Étape 1 — Écrire le terme général.**
La suite est arithmétique de premier terme $u_0=4$ et de raison $7$, donc
$$u_n=4+7n.$$
**Étape 2 — Traduire $u_n=88$.**
On résout
$$4+7n=88.$$
En retranchant $4$ : $7n=84$.
**Étape 3 — Calculer $n$ et vérifier.**
On obtient $n=\dfrac{84}{7}=12$, qui est un entier naturel. Vérification : $u_{12}=4+7\times12=4+84=88$. La proposition B est correcte. Les valeurs $11$ et $13$ donnent respectivement $81$ et $95$.

> **Conclusion.** La bonne réponse est la proposition B : « $12$ ».`,
    r`**Étape 1 — Déterminer la raison.**
On a $u_5=u_2+3r$. Donc $22=7+3r$, soit $3r=15$ et $r=5$.
**Étape 2 — Écrire le terme général.**
On a $u_0=u_2-2r=7-10=-3$, donc
$$u_n=-3+5n.$$
En particulier, $u_n=u_2+(n-2)\times5=7+5n-10=5n-3$.
**Étape 3 — Résoudre l'inégalité.**
On veut $u_n>100$, c'est-à-dire
$$5n-3>100\iff 5n>103\iff n>\frac{103}{5}=20{,}6.$$
Le plus petit entier vérifiant cette condition est $n=21$. On vérifie que $u_{20}=97\le100$ et $u_{21}=102>100$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{21}$.`,
    r`**Étape 1 — Calculer la raison.**
De l'indice $1$ à l'indice $4$, il y a $3$ pas. Donc
$$u_4=u_1+3r,$$
soit $20=5+3r$. Ainsi $3r=15$ et $r=5$.
**Étape 2 — Calculer $u_{10}$.**
On part de $u_1$ :
$$u_{10}=u_1+(10-1)r=5+9\times5=5+45=50.$$
**Étape 3 — Choisir la proposition.**
La valeur $50$ correspond à la proposition D. On peut vérifier que $u_1=50-9\times5=5$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition D : « $50$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La démonstration par récurrence donne $u_n=u_0+nr$ pour tout $n\in\mathbb{N}$ : A est vraie. La définition même est $u_{n+1}=u_n+r$ : B est vraie.
**Étape 2 — Vérifier C.**
Pour tous $p\in\mathbb{N}$ et $k\ge0$, on ajoute $r$ exactement $k$ fois en passant de l'indice $p$ à l'indice $p+k$. Donc $u_{p+k}=u_p+kr$ : C est vraie.
**Étape 3 — Réfuter D.**
Calculons séparément :
$$u_{2n}=u_0+2nr\quad\text{et}\quad 2u_n=2u_0+2nr.$$
Ces deux nombres diffèrent de $u_0$ en général. Par exemple, avec $u_0=3$ et $r=2$, $u_2=7$ tandis que $2u_1=10$. D est donc fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=u_0+nr$ pour tout $n\in\mathbb{N}$ », la proposition B : « $u_{n+1}=u_n+r$ pour tout $n\in\mathbb{N}$ » et la proposition C : « $u_{p+k}=u_p+kr$ pour tous $p\in\mathbb{N}$ et $k\ge0$ ».`,
    r`**Étape 1 — Exprimer les deux sommes.**
Pour une suite arithmétique, $u_n=u_0+nr$. Donc
$$u_4+u_7=(u_0+4r)+(u_0+7r)=2u_0+11r,$$
et
$$u_5+u_8=(u_0+5r)+(u_0+8r)=2u_0+13r.$$
**Étape 2 — Trouver la raison par différence.**
En soustrayant les deux égalités :
$$(u_5+u_8)-(u_4+u_7)=2r.$$
Donc $2r=56-48=8$, d'où $r=4$.
**Étape 3 — Calculer $u_0$.**
On remplace $r$ par $4$ dans la première égalité :
$$2u_0+11\times4=48\iff 2u_0+44=48\iff 2u_0=4\iff u_0=2.$$
Vérification : avec $u_0=2$ et $r=4$, $u_4+u_7=18+30=48$ et $u_5+u_8=22+34=56$.

> **Conclusion.** On a $u_0=\boxed{2}$.`,
  ],
  "1re-suites-p3-s2": [
    r`**Étape 1 — Calculer la différence de deux termes consécutifs.**
Pour une suite arithmétique de raison $r$, on a $u_{n+1}-u_n=r$ pour tout entier naturel $n$.
**Étape 2 — Utiliser le signe de la différence.**
Ici $r>0$, donc $u_{n+1}-u_n>0$, ce qui équivaut à $u_{n+1}>u_n$ pour tout $n$. Chaque terme est donc strictement supérieur au précédent.
**Étape 3 — Conclure.**
La suite est strictement croissante. La proposition A est correcte ; les autres propositions correspondraient à $r<0$, $r=0$ ou à une suite non monotone.

> **Conclusion.** La bonne réponse est la proposition A : « strictement croissante ».`,
    r`**Étape 1 — Rappeler la définition.**
Une suite $(u_n)$ est arithmétique de raison $r$ lorsque, pour tout $n\in\mathbb{N}$,
$$u_{n+1}=u_n+r.$$
**Étape 2 — Isoler la différence.**
En retranchant $u_n$ aux deux membres, on obtient $u_{n+1}-u_n=r$.
**Étape 3 — Remplacer par la raison.**
Ici $r=7$, donc $u_{n+1}-u_n=7$ pour tout $n$. On peut vérifier que la différence est positive, ce qui est cohérent avec une suite strictement croissante.

> **Conclusion.** On a $u_{n+1}-u_n=\boxed{7}$.`,
    r`**Étape 1 — Écrire la différence.**
Pour une suite arithmétique de raison $r$, on a $u_{n+1}-u_n=r$ pour tout entier naturel $n$.
**Étape 2 — Étudier le signe.**
Si $r<0$, alors $u_{n+1}-u_n<0$, donc $u_{n+1}<u_n$ pour tout $n$. Chaque terme est strictement inférieur au terme précédent.
**Étape 3 — Conclure.**
La suite est strictement décroissante. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la définition.**
La suite est arithmétique de raison $r=-4$, donc pour tout $n\in\mathbb{N}$,
$$u_{n+1}=u_n+r=u_n-4.$$
**Étape 2 — Calculer la différence.**
En retranchant $u_n$ aux deux membres, on obtient
$$u_{n+1}-u_n=-4.$$
**Étape 3 — Vérifier.**
La différence est constante et égale à la raison $-4$. Elle est négative, ce qui confirme que la suite est strictement décroissante.

> **Conclusion.** On a $u_{n+1}-u_n=\boxed{-4}$.`,
    r`**Étape 1 — Déterminer la raison de chaque suite.**
Une suite $u_n=an+b$ est arithmétique de raison $a$. Donc $u_n=3n+1$ a pour raison $3>0$ : elle est strictement croissante, A est fausse. $v_n=-2n+5$ a pour raison $-2<0$ : elle est strictement décroissante, B est vraie.
**Étape 2 — Examiner C et D.**
La suite $w_n=5$ est constante, de raison $0$ : C est fausse. La suite $t_n=4-7n$ est arithmétique de raison $-7<0$ : elle est strictement décroissante, D est vraie.
**Étape 3 — Conclure.**
Les suites strictement décroissantes sont $(v_n)$ et $(t_n)$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $v_n=-2n+5$ » et la proposition D : « $t_n=4-7n$ ».`,
    r`**Étape 1 — Calculer la différence.**
Pour une suite arithmétique de raison $0$, on a $u_{n+1}-u_n=0$ pour tout $n\in\mathbb{N}$.
**Étape 2 — Interpréter l'égalité.**
L'égalité $u_{n+1}-u_n=0$ équivaut à $u_{n+1}=u_n$. Chaque terme est donc égal au suivant : $u_0=u_1=u_2=\cdots$.
**Étape 3 — Conclure.**
Tous les termes de la suite sont égaux à $u_0$ : la suite est constante. La proposition C est correcte. Elle n'est ni croissante ni décroissante au sens strict.

> **Conclusion.** La bonne réponse est la proposition C : « constante ».`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
On a $u_n=5-2n$, donc
$$u_{n+1}=5-2(n+1)=5-2n-2=3-2n.$$
**Étape 2 — Calculer la différence.**
$$u_{n+1}-u_n=(3-2n)-(5-2n)=3-2n-5+2n=-2.$$
**Étape 3 — Conclure.**
La différence est constante et égale à $-2$ : la suite est arithmétique de raison $-2$, et elle est strictement décroissante. Le résultat ne dépend pas de $n$. On peut aussi lire directement la raison : dans $u_n=5-2n$, le coefficient de $n$ est $-2$.

> **Conclusion.** On a $u_{n+1}-u_n=\boxed{-2}$.`,
    r`**Étape 1 — Utiliser la définition.**
La suite est arithmétique de raison $-3$, donc pour tout $n\in\mathbb{N}$,
$$u_{n+1}=u_n-3.$$
**Étape 2 — Prendre $n=4$.**
On obtient
$$u_5=u_4-3=11-3=8.$$
**Étape 3 — Vérifier.**
La différence $u_5-u_4$ vaut bien $8-11=-3$, qui est la raison de la suite. Le terme $u_5$ est donc cohérent avec une suite strictement décroissante. On peut aussi retrouver $u_0$ par $u_0=u_4-4r=11+12=23$, puis $u_5=23+5\times(-3)=8$.

> **Conclusion.** On a $u_5=\boxed{8}$.`,
    r`**Étape 1 — Distinguer raison nulle et raison non nulle.**
Pour une suite arithmétique de raison $r$, on a $u_{n+1}-u_n=r$.
**Étape 2 — Étudier les deux signes possibles.**
Si $r>0$, alors $u_{n+1}-u_n>0$ pour tout $n$ : la suite est strictement croissante. Si $r<0$, alors $u_{n+1}-u_n<0$ pour tout $n$ : la suite est strictement décroissante.
**Étape 3 — Conclure.**
Lorsque $r\ne0$, la suite est donc soit strictement croissante, soit strictement décroissante : elle est strictement monotone. Le cas $r=0$ est le seul où la suite n'est pas strictement monotone, car elle est alors constante. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer les termes successifs.**
Avec $u_0=2$ et $r=-5$, on a
$$u_1=2-5=-3,\qquad u_2=-3-5=-8,$$
puis
$$u_3=-8-5=-13,\qquad u_4=-13-5=-18.$$
**Étape 2 — Comparer les termes deux à deux.**
On a $u_1=-3<2=u_0$ : A est vraie. $u_2=-8<-3=u_1$ : B est vraie. $u_3=-13<-8=u_2$, donc $u_3>u_2$ est fausse : C est fausse. Enfin $u_4=-18<-13=u_3$ : D est vraie.
**Étape 3 — Conclure.**
La suite est strictement décroissante, ce qui confirme les comparaisons. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1<u_0$ », la proposition B : « $u_2<u_1$ » et la proposition D : « $u_4<u_3$ ».`,
    r`**Étape 1 — Identifier la raison.**
La relation $u_{n+1}=u_n+(m-3)$ s'écrit $u_{n+1}-u_n=m-3$. La suite est donc arithmétique de raison $r=m-3$.
**Étape 2 — Imposer la stricte croissance.**
Une suite arithmétique est strictement croissante si et seulement si sa raison est strictement positive. Donc
$$m-3>0.$$
**Étape 3 — Résoudre et conclure.**
En ajoutant $3$ : $m>3$. La proposition C est correcte. Si $m=3$, la suite est constante ; si $m<3$, elle est strictement décroissante.

> **Conclusion.** La bonne réponse est la proposition C : « $m>3$ ».`,
    r`**Étape 1 — Reconnaître une suite arithmétique.**
La suite est définie par $u_n=6-3n$. On a $u_{n+1}-u_n=6-3(n+1)-(6-3n)=-3$ : c'est une suite arithmétique de raison $-3$, strictement décroissante.
**Étape 2 — Résoudre l'inéquation $u_n<0$.**
$$6-3n<0\iff 6<3n\iff n>2.$$
**Étape 3 — Trouver le plus petit entier.**
Le plus petit entier naturel strictement supérieur à $2$ est $n=3$. On vérifie : $u_2=6-6=0$ n'est pas strictement négatif, tandis que $u_3=6-9=-3<0$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{3}$.`,
    r`**Étape 1 — Identifier la raison.**
La suite $u_n=(m-2)n+3$ est de la forme $an+b$ avec $a=m-2$. Elle est donc arithmétique de raison $r=m-2$.
**Étape 2 — Traduire la stricte décroissance.**
La suite est strictement décroissante si et seulement si $r<0$, c'est-à-dire
$$m-2<0\iff m<2.$$
**Étape 3 — Chercher le plus grand entier.**
Les entiers strictement inférieurs à $2$ sont $\ldots,-1,0,1$. Le plus grand d'entre eux est $m=1$. Pour $m=1$, la raison vaut $-1$ et la suite $u_n=-n+3$ est bien strictement décroissante.

> **Conclusion.** Le plus grand entier cherché est $m=\boxed{1}$.`,
    r`**Étape 1 — Calculer la raison.**
De l'indice $3$ à l'indice $7$, il y a $4$ pas. Donc
$$u_7=u_3+4r.$$
En remplaçant : $-4=8+4r$, d'où $4r=-12$ et $r=-3$.
**Étape 2 — Interpréter le signe de la raison.**
La raison est strictement négative. Pour tout $n$, $u_{n+1}-u_n=-3<0$, donc $u_{n+1}<u_n$.
**Étape 3 — Choisir la proposition.**
La suite est strictement décroissante, ce qui correspond à la proposition B. Les propositions A, C et D correspondraient à une raison positive, nulle ou à une suite non monotone.

> **Conclusion.** La bonne réponse est la proposition B : « strictement décroissante ».`,
    r`**Étape 1 — Calculer la raison.**
De l'indice $2$ à l'indice $4$, il y a $2$ pas. Donc $u_4=u_2+2r$, soit $1=7+2r$. Ainsi $2r=-6$ et $r=-3$. A est vraie.
**Étape 2 — Calculer $u_0$.**
On a $u_2=u_0+2r$, donc $7=u_0-6$, d'où $u_0=13$. B est vraie. Comme $r=-3<0$, la suite est strictement décroissante : C est vraie.
**Étape 3 — Vérifier D.**
On calcule $u_5=u_4+r=1-3=-2$, et non $2$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $r=-3$ », la proposition B : « $u_0=13$ » et la proposition C : « la suite $(u_n)$ est strictement décroissante ».`,
    r`**Étape 1 — Associer raison et constance.**
La suite est arithmétique de raison $r=m-3$. Elle est constante si et seulement si $u_{n+1}-u_n=r=0$.
**Étape 2 — Résoudre l'équation.**
$$m-3=0\iff m=3.$$
**Étape 3 — Choisir la proposition.**
La valeur $m=3$ correspond à la proposition D. Pour $m=9$, la raison vaut $6$ et la suite est croissante ; pour $m=0$, la raison vaut $-3$ et la suite est décroissante ; pour $m=6$, la raison vaut $3$ et la suite est croissante.

> **Conclusion.** La bonne réponse est la proposition D : « $m=3$ ».`,
    r`**Étape 1 — Écrire le terme général.**
La suite est arithmétique de premier terme $u_0=20$ et de raison $-3$, donc
$$u_n=u_0+nr=20-3n.$$
**Étape 2 — Résoudre l'inéquation $u_n>0$.**
$$20-3n>0\iff 20>3n\iff n<\frac{20}{3}.$$
Or $\dfrac{20}{3}\approx6{,}67$. Les entiers naturels vérifiant cette condition sont donc $0,1,2,3,4,5,6$.
**Étape 3 — Compter et vérifier.**
Il y a $7$ entiers de $0$ à $6$. On vérifie que $u_6=20-18=2>0$ et que $u_7=20-21=-1<0$. La suite étant strictement décroissante, il n'y a plus de termes positifs après $u_6$.

> **Conclusion.** La suite possède $\boxed{7}$ termes strictement positifs.`,
    r`**Étape 1 — Écrire la raison.**
La suite est arithmétique de raison
$$r=m^2-2m+1.$$
**Étape 2 — Reconnaître un carré.**
On reconnaît l'identité remarquable $(m-1)^2=m^2-2m+1$. Donc $r=(m-1)^2$.
**Étape 3 — Imposer la constance.**
La suite est constante si et seulement si $r=0$, c'est-à-dire $(m-1)^2=0$, d'où $m-1=0$ et $m=1$. La proposition C est correcte. Pour $m=-1$, $0$ ou $2$, la raison est strictement positive et la suite est croissante.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour une suite arithmétique de raison $r$, on a $u_{n+1}-u_n=r$. Si $r>0$, alors $u_{n+1}>u_n$ pour tout $n$ : la suite est strictement croissante, A est vraie. Si $r<0$, alors $u_{n+1}<u_n$ pour tout $n$ : la suite est strictement décroissante, B est vraie.
**Étape 2 — Vérifier C.**
Si $r=0$, alors $u_{n+1}=u_n$ pour tout $n$ : tous les termes sont égaux à $u_0$, la suite est constante. C est vraie.
**Étape 3 — Réfuter D.**
Si $r<0$, on a $u_{n+1}-u_n=r<0$, donc $u_{n+1}<u_n$, et non $u_{n+1}>u_n$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $r>0$, la suite est strictement croissante. », la proposition B : « Si $r<0$, la suite est strictement décroissante. » et la proposition C : « Si $r=0$, la suite est constante. ».`,
    r`**Étape 1 — Calculer la raison.**
La suite est arithmétique et $u_5=u_0+5r$. Avec $u_0=-10$ et $u_5=5$,
$$5=-10+5r,$$
donc $5r=15$ et $r=3$. La raison est positive, ce qui confirme que la suite est strictement croissante.
**Étape 2 — Écrire le terme général.**
On a
$$u_n=u_0+nr=-10+3n.$$
**Étape 3 — Résoudre $u_n>100$.**
$$-10+3n>100\iff 3n>110\iff n>\frac{110}{3}.$$
Or $\dfrac{110}{3}\approx36{,}67$. Le plus petit entier vérifiant cette condition est $n=37$. On vérifie que $u_{36}=-10+108=98\le100$ et $u_{37}=-10+111=101>100$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{37}$.`,
  ],
  "1re-suites-p3-s3": [
    r`**Étape 1 — Compter les indices.**
La somme commence à l'indice $0$ et se termine à l'indice $10$. Les indices sont donc $0,1,2,\ldots,10$.
**Étape 2 — Appliquer la formule du nombre de termes.**
De $p=0$ à $n=10$, le nombre de termes est
$$n-p+1=10-0+1=11.$$
**Étape 3 — Vérifier et choisir.**
On peut énumérer les $11$ termes : $u_0,u_1,u_2,u_3,u_4,u_5,u_6,u_7,u_8,u_9,u_{10}$. La proposition B est correcte ; les valeurs $10$ et $9$ oublient un ou deux termes.

> **Conclusion.** La bonne réponse est la proposition B : « $11$ ».`,
    r`**Étape 1 — Identifier les termes de la somme.**
La suite est arithmétique de premier terme $u_0=2$ et de raison $3$. Les cinq premiers termes sont :
$$u_0=2,\quad u_1=5,\quad u_2=8,\quad u_3=11,\quad u_4=14.$$
**Étape 2 — Additionner ou utiliser la formule.**
La somme vaut
$$S=2+5+8+11+14=40.$$
On peut aussi appliquer la formule : il y a $5$ termes, le premier est $2$ et le dernier est $14$, donc
$$S=5\times\frac{2+14}{2}=5\times8=40.$$
**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat.

> **Conclusion.** La somme demandée est $\boxed{40}$.`,
    r`**Étape 1 — Rappeler la formule de la somme.**
Pour une suite arithmétique, la somme de termes consécutifs est
$$S=(\text{nombre de termes})\times\frac{\text{premier terme}+\text{dernier terme}}{2}.$$
**Étape 2 — Justifier par l'astuce de Gauss.**
En additionnant la somme écrite à l'endroit et à l'envers, chaque paire formée du premier et du dernier terme, du deuxième et de l'avant-dernier, etc., a la même somme $u_p+u_n$. Il y a $n-p+1$ paires.
**Étape 3 — Conclure.**
On obtient bien $S=\dfrac{(n-p+1)(u_p+u_n)}{2}$, c'est-à-dire nombre de termes fois la demi-somme des termes extrêmes. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une somme arithmétique.**
La somme $1+2+3+\cdots+10$ est la somme des termes d'une suite arithmétique de premier terme $1$, de dernier terme $10$ et de raison $1$.
**Étape 2 — Compter les termes.**
De $1$ à $10$, il y a $10$ termes. La formule donne
$$S=10\times\frac{1+10}{2}.$$
**Étape 3 — Calculer.**
$$S=10\times\frac{11}{2}=5\times11=55.$$
On peut vérifier avec la formule $\dfrac{n(n+1)}{2}$ pour $n=10$ : $\dfrac{10\times11}{2}=55$.

> **Conclusion.** La somme vaut $\boxed{55}$.`,
    r`**Étape 1 — Vérifier la formule générale.**
Pour une suite arithmétique, la somme de $u_p$ à $u_n$ comporte $n-p+1$ termes et vaut
$$\sum_{k=p}^{n}u_k=\frac{(n-p+1)(u_p+u_n)}{2}.$$
Donc A est vraie. La proposition B oublie le $+1$ dans le nombre de termes : elle est fausse.
**Étape 2 — Compter les termes de $u_0+\cdots+u_{10}$.**
De l'indice $0$ à l'indice $10$, il y a $10-0+1=11$ termes : C est vraie.
**Étape 3 — Réfuter D.**
De l'indice $p$ à l'indice $n$, il y a $n-p+1$ termes, et non $n-p$. D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\sum_{k=p}^{n}u_k=\frac{(n-p+1)(u_p+u_n)}{2}$ » et la proposition C : « $u_0+\cdots+u_{10}$ comporte $11$ termes ».`,
    r`**Étape 1 — Identifier le premier et le dernier terme.**
La suite est arithmétique de raison $2$ et $u_0=1$. On a $u_{10}=u_0+10r=1+20=21$.
**Étape 2 — Compter les termes.**
La somme $u_0+u_1+\cdots+u_{10}$ comporte $11$ termes, le premier est $1$ et le dernier est $21$.
**Étape 3 — Appliquer la formule.**
$$S=11\times\frac{1+21}{2}=11\times\frac{22}{2}=11\times11=121.$$
La proposition A est correcte. La valeur $110$ correspondrait à $10$ termes seulement.

> **Conclusion.** La bonne réponse est la proposition A : « $121$ ».`,
    r`**Étape 1 — Déterminer les termes extrêmes.**
La suite est définie par $u_n=3n+2$. Pour $n=2$, $u_2=3\times2+2=8$. Pour $n=7$, $u_7=3\times7+2=23$.
**Étape 2 — Compter les termes.**
La somme comporte $7-2+1=6$ termes.
**Étape 3 — Appliquer la formule.**
$$S=6\times\frac{u_2+u_7}{2}=6\times\frac{8+23}{2}=3\times31=93.$$
On peut vérifier en additionnant $8+11+14+17+20+23=93$.

> **Conclusion.** La somme demandée est $\boxed{93}$.`,
    r`**Étape 1 — Identifier la suite arithmétique.**
Les nombres $1,3,5,\ldots,39$ sont les $20$ premiers nombres impairs. Ils forment une suite arithmétique de raison $2$, de premier terme $1$ et de dernier terme $39$.
**Étape 2 — Appliquer la formule.**
Il y a $20$ termes, donc
$$S=20\times\frac{1+39}{2}.$$
**Étape 3 — Calculer.**
$$S=20\times\frac{40}{2}=20\times20=400.$$
On reconnaît la propriété : la somme des $n$ premiers nombres impairs vaut $n^2$. Ici $20^2=400$.

> **Conclusion.** La somme vaut $\boxed{400}$.`,
    r`**Étape 1 — Rappeler la règle de comptage.**
De l'indice $0$ à l'indice $10$, le nombre de termes est $n-p+1=10-0+1=11$.
**Étape 2 — Comparer avec l'affirmation.**
L'affirmation indique $10$ termes, ce qui revient à calculer $n-p=10-0=10$ et oublie le terme $u_0$.
**Étape 3 — Conclure.**
La somme $u_0+u_1+\cdots+u_{10}$ comporte bien $11$ termes, et non $10$. L'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les premiers termes.**
Avec $u_0=5$ et $r=-2$, on obtient
$$u_1=3,\qquad u_2=1,\qquad u_3=-1,\qquad u_4=-3.$$
**Étape 2 — Vérifier A, B et C.**
$u_0+u_1+u_2=5+3+1=9$ : A est vraie. $u_0+u_1+u_2+u_3+u_4=5+3+1-1-3=5$ : B est vraie. $u_1+u_2+u_3=3+1-1=3$ : C est vraie.
**Étape 3 — Réfuter D.**
$u_0+u_1+u_2+u_3=5+3+1-1=8$, et non $10$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0+u_1+u_2=9$ », la proposition B : « $u_0+u_1+u_2+u_3+u_4=5$ » et la proposition C : « $u_1+u_2+u_3=3$ ».`,
    r`**Étape 1 — Calculer les termes extrêmes.**
Avec $u_n=2n+1$, on a $u_3=2\times3+1=7$ et $u_8=2\times8+1=17$.
**Étape 2 — Compter les termes.**
De l'indice $3$ à l'indice $8$, il y a $8-3+1=6$ termes.
**Étape 3 — Appliquer la formule.**
$$S=6\times\frac{7+17}{2}=6\times\frac{24}{2}=6\times12=72.$$
La proposition B est correcte. On peut vérifier en additionnant $7+9+11+13+15+17=72$.

> **Conclusion.** La bonne réponse est la proposition B : « $72$ ».`,
    r`**Étape 1 — Reconnaître la somme des premiers entiers.**
La somme $1+2+\cdots+80$ est la somme des termes d'une suite arithmétique de premier terme $1$, de dernier terme $80$ et de raison $1$.
**Étape 2 — Utiliser la formule.**
Il y a $80$ termes, donc
$$S=80\times\frac{1+80}{2}.$$
**Étape 3 — Calculer.**
$$S=80\times\frac{81}{2}=40\times81=3240.$$
On retrouve la formule $\dfrac{n(n+1)}{2}$ avec $n=80$.

> **Conclusion.** La somme vaut $\boxed{3240}$.`,
    r`**Étape 1 — Déterminer les termes extrêmes.**
La suite est arithmétique de raison $5$ et $u_1=4$. Le dernier terme de la somme est
$$u_{10}=u_1+9r=4+9\times5=4+45=49.$$
**Étape 2 — Compter les termes.**
De l'indice $1$ à l'indice $10$, il y a $10$ termes.
**Étape 3 — Appliquer la formule.**
$$S=10\times\frac{u_1+u_{10}}{2}=10\times\frac{4+49}{2}=5\times53=265.$$
On peut contrôler que la moyenne des termes extrêmes vaut $26{,}5$ et que $10\times26{,}5=265$.

> **Conclusion.** La somme demandée est $\boxed{265}$.`,
    r`**Étape 1 — Calculer les termes extrêmes.**
La suite est arithmétique de raison $-2$ et $u_0=7$. Le terme de rang $6$ vaut
$$u_6=u_0+6r=7+6\times(-2)=7-12=-5.$$
**Étape 2 — Compter les termes.**
De l'indice $0$ à l'indice $6$, il y a $7$ termes.
**Étape 3 — Appliquer la formule.**
$$S=7\times\frac{u_0+u_6}{2}=7\times\frac{7+(-5)}{2}=7\times\frac{2}{2}=7.$$
La proposition D est correcte. Les valeurs $0$, $-7$ et $14$ ne correspondent pas à ce calcul.

> **Conclusion.** La bonne réponse est la proposition D : « $7$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour la suite arithmétique de premier terme $4$ et de raison $3$, on a $u_{10}=4+10\times3=34$ : A est vraie. La somme des $11$ premiers termes ($u_0$ à $u_{10}$) vaut
$$11\times\frac{u_0+u_{10}}{2}=11\times\frac{4+34}{2}=11\times19=209.$$
B est vraie.
**Étape 2 — Vérifier C.**
De l'indice $2$ à l'indice $8$, il y a $8-2+1=7$ termes : C est vraie.
**Étape 3 — Réfuter D.**
On a $u_2=4+2\times3=10$ et $u_8=4+8\times3=28$. La somme vaut
$$7\times\frac{10+28}{2}=7\times19=133,$$
et non $140$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{10}=34$ », la proposition B : « $u_0+u_1+\cdots+u_{10}=209$ » et la proposition C : « $u_2+u_3+\cdots+u_8$ comporte $7$ termes ».`,
    r`**Étape 1 — Exprimer la somme en fonction de $n$.**
La somme $1+2+\cdots+n$ est la somme des termes d'une suite arithmétique de premier terme $1$, de dernier terme $n$, comportant $n$ termes. Donc
$$1+2+\cdots+n=\frac{n(n+1)}{2}.$$
**Étape 2 — Poser l'équation.**
On cherche $n\ge1$ tel que
$$\frac{n(n+1)}{2}=210,$$
soit $n(n+1)=420$.
**Étape 3 — Résoudre et vérifier.**
On remarque que $20\times21=420$. L'équation du second degré $n^2+n-420=0$ a pour solutions $n=20$ et $n=-21$. Comme $n$ est un entier naturel non nul, la seule solution est $n=20$. La proposition B est correcte. Vérification : $\dfrac{20\times21}{2}=210$.

> **Conclusion.** La bonne réponse est la proposition B : « $20$ ».`,
    r`**Étape 1 — Calculer les termes extrêmes.**
La suite est arithmétique de premier terme $u_0=3$ et de raison $4$. Donc
$$u_5=3+5\times4=23,\qquad u_{12}=3+12\times4=51.$$
**Étape 2 — Compter les termes.**
De l'indice $5$ à l'indice $12$, il y a $12-5+1=8$ termes.
**Étape 3 — Appliquer la formule.**
$$S=8\times\frac{u_5+u_{12}}{2}=8\times\frac{23+51}{2}=8\times37=296.$$
On peut vérifier en additionnant les huit termes : $23+27+31+35+39+43+47+51=296$.

> **Conclusion.** La somme demandée est $\boxed{296}$.`,
    r`**Étape 1 — Calculer la raison.**
De l'indice $1$ à l'indice $6$, il y a $5$ pas. Donc $u_6=u_1+5r$, soit $25=5+5r$. Ainsi $5r=20$ et $r=4$.
**Étape 2 — Compter les termes et identifier les extrêmes.**
La somme $u_1+u_2+\cdots+u_6$ comporte $6$ termes, le premier est $u_1=5$ et le dernier est $u_6=25$.
**Étape 3 — Appliquer la formule.**
$$S=6\times\frac{5+25}{2}=6\times15=90.$$
La proposition C est correcte. On peut vérifier que les termes sont $5,9,13,17,21,25$ et que leur somme vaut bien $90$.

> **Conclusion.** La bonne réponse est la proposition C : « $90$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La somme $S_n=u_0+\cdots+u_{n-1}$ comporte $n$ termes, le premier est $u_0$ et le dernier est $u_{n-1}$. La formule des extrêmes donne
$$S_n=\frac{n(u_0+u_{n-1})}{2}.$$
A est vraie. En revanche, le dernier terme est $u_{n-1}$ et non $u_n$ : B est fausse.
**Étape 2 — Vérifier C.**
Comme $u_{n-1}=u_0+(n-1)r$, on a $u_0+u_{n-1}=2u_0+(n-1)r$. Donc
$$S_n=\frac{n(2u_0+(n-1)r)}{2}.$$
C est vraie.
**Étape 3 — Vérifier D.**
En développant l'expression précédente :
$$S_n=\frac{2nu_0+n(n-1)r}{2}=nu_0+\frac{n(n-1)}{2}r.$$
D est vraie. Les affirmations correctes sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $S_n=\dfrac{n(u_0+u_{n-1})}{2}$ », la proposition C : « $S_n=\dfrac{n(2u_0+(n-1)r)}{2}$ » et la proposition D : « $S_n=nu_0+\dfrac{n(n-1)}{2}r$ ».`,
    r`**Étape 1 — Modéliser par une suite arithmétique.**
Notons $u_n$ le nombre de sièges de la rangée numéro $n+1$, pour $n=0,\ldots,19$. La première rangée a $u_0=15$ sièges et chaque rangée suivante en a $3$ de plus : la suite $(u_n)$ est arithmétique de raison $3$.
**Étape 2 — Calculer le dernier terme.**
Il y a $20$ rangées, donc le dernier terme est $u_{19}$ :
$$u_{19}=u_0+19r=15+19\times3=15+57=72.$$
**Étape 3 — Calculer la somme totale.**
$$S=20\times\frac{u_0+u_{19}}{2}=20\times\frac{15+72}{2}=10\times87=870.$$
Le théâtre compte donc $870$ sièges.

> **Conclusion.** Le nombre total de sièges est $\boxed{870}$.`,
  ],
  "1re-suites-p3-s4": [
    r`**Étape 1 — Calculer la différence de deux termes consécutifs.**
Pour $u_n=4n-7$, on a
$$u_{n+1}=4(n+1)-7=4n+4-7=4n-3.$$
Donc
$$u_{n+1}-u_n=(4n-3)-(4n-7)=4n-3-4n+7=4.$$
**Étape 2 — Interpréter le résultat.**
La différence est constante et égale à $4$, indépendamment de $n$. La suite est donc arithmétique de raison $4$.
**Étape 3 — Éliminer les autres propositions.**
Le coefficient $-7$ est le terme $u_0$, pas la raison ; la raison ne peut pas être $n$ puisqu'elle doit être constante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « arithmétique de raison $4$ ».`,
    r`**Étape 1 — Écrire $u_{n+1}$.**
On a $u_n=5n+2$, donc
$$u_{n+1}=5(n+1)+2=5n+5+2=5n+7.$$
**Étape 2 — Calculer la différence.**
$$u_{n+1}-u_n=(5n+7)-(5n+2)=5n+7-5n-2=5.$$
**Étape 3 — Conclure.**
La différence vaut $5$ pour tout entier naturel $n$. La suite est donc arithmétique de raison $5$. On remarque que $5$ est le coefficient de $n$ dans l'expression $5n+2$, tandis que $2$ est le terme $u_0$ ; la différence ne dépend pas de $n$.

> **Conclusion.** On a $u_{n+1}-u_n=\boxed{5}$.`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
Soit $u_n=an+b$. Alors
$$u_{n+1}=a(n+1)+b=an+a+b.$$
**Étape 2 — Calculer la différence.**
$$u_{n+1}-u_n=(an+a+b)-(an+b)=a.$$
**Étape 3 — Conclure.**
La différence entre deux termes consécutifs est constante et égale à $a$, indépendamment de $n$ : la suite est arithmétique de raison $a$. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la définition.**
Une suite est arithmétique si la différence entre deux termes consécutifs est constante. Calculons cette différence sur les premiers termes.
**Étape 2 — Calculer les différences.**
$$u_1-u_0=7-3=4,\qquad u_2-u_1=11-7=4,\qquad u_3-u_2=15-11=4.$$
**Étape 3 — Conclure.**
La différence est constante et égale à $4$. La raison de la suite arithmétique est donc $4$. On peut aussi vérifier que $u_n=3+4n$.

> **Conclusion.** La raison de la suite est $\boxed{4}$.`,
    r`**Étape 1 — Examiner A et B.**
La suite $u_n=3n-2$ est de la forme $an+b$ avec $a=3$ : elle est arithmétique de raison $3$, A est vraie. Pour $v_n=n^2$, on a
$$v_{n+1}-v_n=(n+1)^2-n^2=2n+1,$$
qui dépend de $n$ : $v$ n'est pas arithmétique, B est fausse.
**Étape 2 — Examiner C.**
La suite $w_n=-5n+1$ est de la forme $an+b$ avec $a=-5$ : elle est arithmétique de raison $-5$, C est vraie.
**Étape 3 — Examiner D.**
Pour $t_n=2^n$, on a $t_{n+1}-t_n=2^{n+1}-2^n=2^n$, qui dépend de $n$ : $t$ n'est pas arithmétique (elle est géométrique), D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=3n-2$ » et la proposition C : « $w_n=-5n+1$ ».`,
    r`**Étape 1 — Reconnaître la relation de récurrence.**
La suite est définie par $u_{n+1}=u_n+5$, ce qui s'écrit aussi
$$u_{n+1}-u_n=5.$$
**Étape 2 — Identifier la raison.**
La différence entre deux termes consécutifs est constante et égale à $5$. Par définition, la suite est donc arithmétique de raison $5$.
**Étape 3 — Éliminer les autres propositions.**
La valeur $2$ est le premier terme $u_0$, pas la raison. La relation est additive et non multiplicative, donc la suite n'est pas géométrique. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « elle est arithmétique de raison $5$ ».`,
    r`**Étape 1 — Utiliser la forme affine.**
La suite $u_n=7n-4$ est de la forme $an+b$ avec $a=7$ et $b=-4$. Elle est donc arithmétique de raison $7$.
**Étape 2 — Calculer la différence demandée.**
Pour une suite arithmétique de raison $7$, on a $u_{10}-u_9=7$. On peut le vérifier directement : $u_{10}=7\times10-4=66$ et $u_9=7\times9-4=59$, donc $u_{10}-u_9=66-59=7$.
**Étape 3 — Conclure.**
La différence vaut bien la raison de la suite.

> **Conclusion.** On a $u_{10}-u_9=\boxed{7}$.`,
    r`**Étape 1 — Utiliser la définition.**
Pour une suite arithmétique de raison $r$, on a $u_{n+1}-u_n=r$ pour tout $n$. En particulier, $u_1-u_0=r$.
**Étape 2 — Calculer la différence.**
$$r=u_1-u_0=9-5=4.$$
On peut vérifier que $u_2-u_1=13-9=4$, ce qui confirme la constance de la différence.
**Étape 3 — Conclure.**
La raison de la suite est donc $4$. La suite est bien arithmétique puisque cette différence reste égale à $4$ entre deux termes consécutifs quelconques.

> **Conclusion.** La raison de la suite est $\boxed{4}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n=n^2$, on a $u_0=0$, $u_1=1$, $u_2=4$ et $u_3=9$.
**Étape 2 — Calculer les différences.**
$$u_1-u_0=1,\qquad u_2-u_1=3,\qquad u_3-u_2=5.$$
**Étape 3 — Conclure.**
Les différences ne sont pas égales : la différence entre deux termes consécutifs n'est pas constante. Plus généralement, $u_{n+1}-u_n=2n+1$ dépend de $n$. La suite $(n^2)$ n'est donc pas arithmétique. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Tester la première suite.**
Pour $2,6,10,14$, les différences sont $6-2=4$, $10-6=4$ et $14-10=4$ : elles sont constantes, donc cette suite est arithmétique de raison $4$. A est vraie.
**Étape 2 — Tester les autres suites.**
Pour $1,4,9,16$, les différences sont $3,5,7$ : elles ne sont pas constantes, B est fausse. Pour $8,5,2,-1$, les différences sont $5-8=-3$, $2-5=-3$ et $-1-2=-3$ : la suite est arithmétique de raison $-3$, C est vraie.
**Étape 3 — Réfuter D.**
Pour $1,2,4,8$, les différences sont $1,2,4$, qui ne sont pas constantes : la suite n'est pas arithmétique (c'est une suite géométrique de raison $2$). D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2, 6, 10, 14$ » et la proposition C : « $8, 5, 2, -1$ ».`,
    r`**Étape 1 — Développer l'expression.**
On a
$$u_n=(m-2)n^2+3n+1.$$
Pour que la suite soit arithmétique, il faut que la différence $u_{n+1}-u_n$ soit indépendante de $n$.
**Étape 2 — Calculer la différence.**
$$u_{n+1}-u_n=(m-2)\big((n+1)^2-n^2\big)+3.$$
Comme $(n+1)^2-n^2=2n+1$, la différence contient le terme $(m-2)(2n+1)$, qui dépend de $n$ si $m-2\ne0$.
**Étape 3 — Annuler le terme quadratique.**
Pour que la différence soit constante, il faut et il suffit que $m-2=0$, c'est-à-dire $m=2$. Alors $u_n=3n+1$, qui est bien arithmétique de raison $3$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $m=2$ ».`,
    r`**Étape 1 — Calculer $u_{n+1}-u_n$ en fonction de $n$.**
Pour $u_n=n^2+2n$,
$$u_{n+1}-u_n=\big((n+1)^2+2(n+1)\big)-(n^2+2n).$$
En développant : $(n+1)^2+2n+2=n^2+2n+1+2n+2=n^2+4n+3$. Ainsi
$$u_{n+1}-u_n=(n^2+4n+3)-(n^2+2n)=2n+3.$$
**Étape 2 — Remplacer $n$ par $3$.**
$$u_4-u_3=2\times3+3=9.$$
**Étape 3 — Vérifier directement.**
$u_3=3^2+2\times3=15$ et $u_4=4^2+2\times4=24$, donc $u_4-u_3=24-15=9$.

> **Conclusion.** Pour $n=3$, on a $u_{n+1}-u_n=\boxed{9}$.`,
    r`**Étape 1 — Écrire la différence.**
Pour $u_n=an^2+4n$,
$$u_{n+1}-u_n=a\big((n+1)^2-n^2\big)+4=a(2n+1)+4.$$
**Étape 2 — Étudier la dépendance en $n$.**
Si $a\ne0$, l'expression $2an+a+4$ contient le terme $2an$ et dépend de $n$ : la suite n'est pas arithmétique. Pour que la différence soit constante, il faut donc $a=0$.
**Étape 3 — Vérifier.**
Pour $a=0$, $u_n=4n$, qui est arithmétique de raison $4$. La seule valeur possible est donc $a=0$.

> **Conclusion.** La valeur cherchée est $a=\boxed{0}$.`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
On a $u_n=2n^2+n$, donc
$$u_{n+1}=2(n+1)^2+(n+1)=2(n^2+2n+1)+n+1=2n^2+5n+3.$$
**Étape 2 — Calculer la différence.**
$$u_{n+1}-u_n=(2n^2+5n+3)-(2n^2+n)=4n+3.$$
**Étape 3 — Choisir la proposition.**
La différence vaut $4n+3$, qui dépend de $n$ : la suite n'est pas arithmétique. La proposition C est correcte. Les valeurs $3$, $4n+1$ et $2n+3$ ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $4n+3$ ».`,
    r`**Étape 1 — Vérifier A, B et D.**
Pour $u_n=an+b$, on a $u_{n+1}-u_n=(a(n+1)+b)-(an+b)=a$. La suite est donc arithmétique de raison $a$ : A est vraie. La différence $u_{n+1}-u_n=a$ est bien constante et indépendante de $n$ : B et D sont vraies.
**Étape 2 — Réfuter C.**
La raison est le coefficient de $n$, c'est-à-dire $a$, et non le terme constant $b$. Par exemple, pour $u_n=3n+5$, la raison est $3$ et non $5$. C est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite $(u_n)$ est arithmétique de raison $a$. », la proposition B : « $u_{n+1}-u_n=a$ pour tout $n\in\mathbb{N}$. » et la proposition D : « $u_{n+1}-u_n$ est indépendant de $n$. ».`,
    r`**Étape 1 — Écrire la différence.**
Pour $u_n=(m^2-4)n^2+3n-1$,
$$u_{n+1}-u_n=(m^2-4)\big((n+1)^2-n^2\big)+3=(m^2-4)(2n+1)+3.$$
**Étape 2 — Conditionner la constance.**
Cette différence est indépendante de $n$ si et seulement si le coefficient de $n$, qui vaut $2(m^2-4)$, est nul. Donc
$$m^2-4=0\iff m=2\ \text{ou}\ m=-2.$$
**Étape 3 — Vérifier et choisir.**
Pour $m=2$ ou $m=-2$, le terme en $n^2$ s'annule et $u_n=3n-1$, qui est arithmétique. Les deux valeurs conviennent : la proposition D est correcte. Les propositions A et B oublient l'une des deux solutions.

> **Conclusion.** La bonne réponse est la proposition D : « $m=2$ ou $m=-2$ ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n=(m-1)n^2+2n+5$,
$$u_{n+1}-u_n=(m-1)(2n+1)+2.$$
**Étape 2 — Annuler le coefficient de $n$.**
Pour que cette différence soit indépendante de $n$, le terme en $n$, qui vaut $2(m-1)n$, doit disparaître. Il faut donc
$$m-1=0\iff m=1.$$
**Étape 3 — Vérifier.**
Pour $m=1$, $u_n=2n+5$, qui est arithmétique de raison $2$. La valeur demandée est bien $1$.

> **Conclusion.** La valeur cherchée est $m=\boxed{1}$.`,
    r`**Étape 1 — Calculer $u_{n+1}-u_n$.**
Pour $u_n=n^2$,
$$u_{n+1}-u_n=(n+1)^2-n^2=n^2+2n+1-n^2=2n+1.$$
**Étape 2 — Interpréter la dépendance en $n$.**
La différence $2n+1$ n'est pas constante : par exemple, pour $n=0$ elle vaut $1$ et pour $n=1$ elle vaut $3$. La suite n'est donc pas arithmétique.
**Étape 3 — Éliminer les autres propositions.**
Une raison doit être un nombre indépendant de $n$, donc A est fausse. La raison $1$ ne correspond qu'à la première différence, donc B est fausse. Le fait que $u_0=0$ n'empêche pas une suite d'être arithmétique : D est fausse. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « elle n'est pas arithmétique, car $u_{n+1}-u_n=2n+1$ dépend de $n$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $u_n=an+b$, on a $u_{n+1}-u_n=a$ : la suite est arithmétique de raison $a$, A est vraie. La différence entre termes consécutifs vaut toujours $a$, indépendamment de $n$ : B est vraie.
**Étape 2 — Réfuter C.**
Pour $u_n=n^2$, on a $u_0=0$, $u_1=1$, $u_2=4$ et $u_3=9$. Les différences sont $1$, $3$ puis $5$ : elles ne sont pas constantes. Le fait que les premiers termes soient $0$, $1$ et $4$ ne suffit pas. C est fausse.
**Étape 3 — Vérifier D.**
Une suite constante vérifie $u_{n+1}=u_n$, donc $u_{n+1}-u_n=0$ : elle est arithmétique de raison $0$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n=an+b$ avec $a$ et $b$ réels, alors $(u_n)$ est arithmétique de raison $a$. », la proposition B : « Si $(u_n)$ est arithmétique, alors $u_{n+1}-u_n$ est indépendant de $n$. » et la proposition D : « Une suite constante est arithmétique de raison $0$. ».`,
    r`**Étape 1 — Calculer la différence en fonction de $n$.**
Pour $u_n=3n^2+2n$,
$$u_{n+1}-u_n=3\big((n+1)^2-n^2\big)+2=3(2n+1)+2=6n+3+2=6n+5.$$
**Étape 2 — Poser l'équation.**
On veut $u_{n+1}-u_n=23$, donc
$$6n+5=23\iff 6n=18\iff n=3.$$
**Étape 3 — Vérifier.**
Pour $n=3$, $u_3=3\times9+6=33$ et $u_4=3\times16+8=56$, donc $u_4-u_3=56-33=23$. La valeur $n=3$ est bien la solution entière cherchée.

> **Conclusion.** L'entier naturel cherché est $n=\boxed{3}$.`,
  ],
  "1re-suites-p4-s0": [
    r`**Étape 1 — Rappeler la définition.**
Une suite $(u_n)$ est géométrique de raison $q$ lorsque chaque terme s'obtient en multipliant le terme précédent par le même nombre $q$ :
$$u_{n+1}=q u_n.$$
**Étape 2 — Écarter les autres relations.**
La relation $u_{n+1}=u_n+r$ caractérise une suite arithmétique de raison $r$. Les relations $u_{n+1}-u_n=q$ et $u_{n+1}=u_n+q$ sont elles aussi additives et ne traduisent pas une multiplication par une constante.
**Étape 3 — Conclure.**
La seule relation correcte est $u_{n+1}=q u_n$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $u_{n+1}=q u_n$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
La suite est géométrique de premier terme $u_0=3$ et de raison $q=2$.
**Étape 2 — Appliquer la relation de récurrence.**
Pour $n=0$, on a $u_1=q u_0$.
$$u_1=2\times3=6.$$
**Étape 3 — Vérifier.**
Le terme suivant s'obtient bien en multipliant le terme initial $3$ par la raison $2$. Le résultat $6$ est cohérent avec une suite de raison positive supérieure à $1$.

> **Conclusion.** On a $u_1=\boxed{6}$.`,
    r`**Étape 1 — Utiliser la relation de récurrence.**
La suite vérifie $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$.
**Étape 2 — Raisonner par récurrence.**
Si $u_0=0$, alors $u_1=q u_0=q\times0=0$. Si $u_n=0$, alors $u_{n+1}=q u_n=q\times0=0$. Tous les termes sont donc nuls de proche en proche.
**Étape 3 — Conclure.**
La suite est la suite constante nulle. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=5$ et $q=-3$. La relation de récurrence est $u_{n+1}=q u_n$.
**Étape 2 — Calculer $u_1$.**
$$u_1=q u_0=(-3)\times5=-15.$$
**Étape 3 — Vérifier le signe.**
La raison est négative et le premier terme est positif : le terme suivant doit être négatif. On obtient bien $-15$, ce qui est cohérent avec l'alternance des signes. Le terme $u_2$ serait ensuite $u_2=(-3)\times(-15)=45$, positif.

> **Conclusion.** On a $u_1=\boxed{-15}$.`,
    r`**Étape 1 — Examiner A et B.**
La relation $u_{n+1}=2u_n$ est de la forme $u_{n+1}=q u_n$ avec $q=2$ : elle définit une suite géométrique de raison $2$, donc A est vraie. La relation $v_{n+1}=v_n+3$ est additive : elle définit une suite arithmétique de raison $3$, donc B est fausse.
**Étape 2 — Examiner C.**
La relation $w_{n+1}=-w_n$ s'écrit $w_{n+1}=(-1)w_n$ : elle définit une suite géométrique de raison $-1$, donc C est vraie.
**Étape 3 — Réfuter D.**
La relation $t_{n+1}=t_n^2$ n'est pas de la forme $t_{n+1}=q t_n$ avec un facteur constant : elle n'est pas linéaire en $t_n$. Par exemple, avec $t_0=2$, les quotients $t_2/t_1=16/4=4$ et $t_1/t_0=4/2=2$ ne sont pas égaux. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1}=2u_n$ » et la proposition C : « $w_{n+1}=-w_n$ ».`,
    r`**Étape 1 — Écrire les termes successifs.**
La suite est géométrique de premier terme $u_0=4$ et de raison $3$. Donc
$$u_1=3\times4=12.$$
**Étape 2 — Calculer $u_2$.**
$$u_2=3\times u_1=3\times12=36.$$
**Étape 3 — Vérifier et choisir.**
On peut aussi écrire $u_2=u_0\times q^2=4\times9=36$. La proposition C est correcte. La valeur $12$ est $u_1$, $24$ est $u_0\times6$ et $18$ ne correspond pas à ce calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $36$ ».`,
    r`**Étape 1 — Écrire les premiers termes.**
Avec $u_0=2$ et $q=-2$, on a
$$u_1=-2\times2=-4,\qquad u_2=-2\times(-4)=8.$$
**Étape 2 — Calculer $u_3$.**
$$u_3=-2\times8=-16.$$
**Étape 3 — Vérifier par la formule.**
On peut aussi écrire $u_3=u_0\times q^3=2\times(-2)^3=2\times(-8)=-16$. Le signe négatif est cohérent avec une raison négative et un indice impair. On vérifie de même que $u_1$ et $u_3$ sont négatifs, tandis que $u_2$ est positif.

> **Conclusion.** On a $u_3=\boxed{-16}$.`,
    r`**Étape 1 — Écrire les termes successifs.**
La suite est géométrique de premier terme $u_0=8$ et de raison $\dfrac12$. Donc
$$u_1=8\times\frac12=4.$$
**Étape 2 — Calculer $u_2$ puis $u_3$.**
$$u_2=4\times\frac12=2,\qquad u_3=2\times\frac12=1.$$
**Étape 3 — Vérifier par la formule.**
On a $u_3=u_0\times q^3=8\times\left(\dfrac12\right)^3=8\times\dfrac18=1$. Les deux méthodes donnent $1$.

> **Conclusion.** On a $u_3=\boxed{1}$.`,
    r`**Étape 1 — Utiliser la définition.**
Si $u_0\ne0$ et si la suite est géométrique de raison $q$, alors $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$.
**Étape 2 — Montrer que $u_n$ ne s'annule jamais.**
Comme $u_0\ne0$ et $q\ne0$, on peut démontrer par récurrence que $u_n\ne0$ pour tout $n$ : si $u_n\ne0$, alors $u_{n+1}=q u_n$ est le produit de deux nombres non nuls, donc $u_{n+1}\ne0$. Ainsi tous les quotients $\dfrac{u_{n+1}}{u_n}$ existent.
**Étape 3 — Conclure.**
En divisant $u_{n+1}=q u_n$ par $u_n\ne0$, on obtient $\dfrac{u_{n+1}}{u_n}=q$ pour tout $n\in\mathbb{N}$. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer les termes successifs.**
Avec $u_0=1$ et $q=3$, on a :
$$u_1=1\times3=3,\qquad u_2=3\times3=9.$$
**Étape 2 — Continuer.**
$$u_3=9\times3=27,\qquad u_4=27\times3=81.$$
**Étape 3 — Vérifier les propositions.**
Les égalités $u_1=3$, $u_2=9$ et $u_3=27$ sont vraies. En revanche, $u_4=81$, et non $54$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=3$ », la proposition B : « $u_2=9$ » et la proposition C : « $u_3=27$ ».`,
    r`**Étape 1 — Utiliser le quotient de deux termes consécutifs.**
Pour une suite géométrique dont les termes sont non nuls, on a $u_2=q u_1$, donc
$$q=\frac{u_2}{u_1}.$$
**Étape 2 — Calculer.**
$$q=\frac{18}{6}=3.$$
**Étape 3 — Éliminer les autres propositions.**
La valeur $12$ est la différence $18-6$, qui correspondrait à une suite arithmétique, pas à une suite géométrique. Les valeurs $18$ et $6$ sont les termes eux-mêmes. La raison est bien $3$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Écrire la relation entre $u_1$ et $u_0$.**
La suite est géométrique de raison $q$, donc $u_1=q u_0$.
**Étape 2 — Remplacer par les valeurs.**
On a $u_0=5$ et $u_1=-15$, donc
$$-15=q\times5.$$
**Étape 3 — Résoudre.**
On divise par $5$ :
$$q=\frac{-15}{5}=-3.$$
Vérification : $u_1=(-3)\times5=-15$. La raison est bien $-3$. On peut aussi calculer le quotient $\dfrac{u_1}{u_0}=\dfrac{-15}{5}=-3$, ce qui redonne le même résultat.

> **Conclusion.** La raison vaut $q=\boxed{-3}$.`,
    r`**Étape 1 — Calculer les termes successifs.**
La suite est géométrique de premier terme $u_0=3$ et de raison $-2$. Donc
$$u_1=-2\times3=-6,\qquad u_2=-2\times(-6)=12.$$
**Étape 2 — Continuer jusqu'à $u_4$.**
$$u_3=-2\times12=-24,\qquad u_4=-2\times(-24)=48.$$
**Étape 3 — Vérifier par la formule.**
On a $u_4=u_0\times q^4=3\times(-2)^4=3\times16=48$. L'indice $4$ est pair, donc le terme est positif : c'est cohérent.

> **Conclusion.** On a $u_4=\boxed{48}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Avec $u_0=1$ et $q=-2$, on obtient
$$u_1=-2,\qquad u_2=4,\qquad u_3=-8,\qquad u_4=16.$$
**Étape 2 — Observer les signes.**
Les termes sont successivement positifs, négatifs, positifs, négatifs, positifs : le signe change à chaque étape car on multiplie par un nombre négatif.
**Étape 3 — Choisir la proposition.**
Les termes changent alternativement de signe. La proposition A est correcte ; les termes ne sont ni tous positifs, ni tous négatifs, ni constants.

> **Conclusion.** La bonne réponse est la proposition A : « ils changent alternativement de signe ».`,
    r`**Étape 1 — Calculer les termes un à un.**
Avec $u_0=2$ et $q=-3$, on a :
$$u_1=(-3)\times2=-6,\qquad u_2=(-3)\times(-6)=18.$$
**Étape 2 — Continuer.**
$$u_3=(-3)\times18=-54,\qquad u_4=(-3)\times(-54)=162.$$
**Étape 3 — Vérifier les propositions.**
Les égalités $u_1=-6$, $u_2=18$ et $u_3=-54$ sont vraies. En revanche, $u_4=162$, qui est positif, et non $-162$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=-6$ », la proposition B : « $u_2=18$ » et la proposition C : « $u_3=-54$ ».`,
    r`**Étape 1 — Écrire $u_2$ en fonction de $u_0$ et $q$.**
Pour une suite géométrique, $u_2=u_0\times q^2$. Ici $u_0=4$, donc
$$u_2=4q^2.$$
**Étape 2 — Résoudre l'équation.**
On veut $u_2=36$, donc
$$4q^2=36\iff q^2=9.$$
Les solutions de cette équation sont $q=3$ et $q=-3$.
**Étape 3 — Vérifier et choisir.**
Pour $q=3$, $u_2=4\times9=36$. Pour $q=-3$, $u_2=4\times(-3)^2=4\times9=36$ également. Les deux valeurs conviennent, donc la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ou $-3$ ».`,
    r`**Étape 1 — Exprimer $u_2$ en fonction de $u_0$ et $q$.**
La suite est géométrique, donc $u_2=u_0\times q^2$. Avec $u_0=5$ et $u_2=45$,
$$45=5q^2.$$
**Étape 2 — Résoudre.**
On divise par $5$ : $q^2=9$, donc $q=3$ ou $q=-3$.
**Étape 3 — Choisir la valeur positive.**
L'énoncé demande la raison positive : c'est $q=3$. Vérification : $u_2=5\times3^2=45$. L'autre solution $q=-3$ donnerait aussi $u_2=45$, car $(-3)^2=9$, mais elle est négative et ne convient donc pas.

> **Conclusion.** La raison positive cherchée est $q=\boxed{3}$.`,
    r`**Étape 1 — Déterminer la raison.**
La suite est géométrique et $u_3=u_0\times q^3$. Avec $u_0=2$ et $u_3=54$,
$$2q^3=54\iff q^3=27.$$
Le réel dont le cube vaut $27$ est $q=3$.
**Étape 2 — Calculer $u_4$.**
On passe de $u_3$ à $u_4$ en multipliant par la raison $3$ :
$$u_4=u_3\times q=54\times3=162.$$
**Étape 3 — Vérifier et choisir.**
On peut aussi écrire $u_4=u_0\times q^4=2\times3^4=2\times81=162$. La proposition B est correcte. La valeur $54$ est $u_3$, $108$ correspondrait à une raison $2$ et $486$ à une multiplication par $9$.

> **Conclusion.** La bonne réponse est la proposition B : « $162$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
La définition d'une suite géométrique de raison $q$ donne $u_{n+1}=q u_n$ pour tout $n$ : A est vraie. Comme $u_0\ne0$ et $q\ne0$ pour que les termes restent non nuls, on peut diviser par $u_n$ et obtenir $\dfrac{u_{n+1}}{u_n}=q$ : B est vraie. Enfin,
$$u_{n+2}=q u_{n+1}=q(q u_n)=q^2 u_n,$$
donc C est vraie.
**Étape 2 — Réfuter D.**
La relation $u_{n+1}-u_n=q$ serait une relation additive, de la forme $u_{n+1}=u_n+q$, et non multiplicative. Elle caractérise une suite arithmétique de raison $q$, pas une suite géométrique. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$ », la proposition B : « $\dfrac{u_{n+1}}{u_n}=q$ pour tout $n\in\mathbb{N}$ » et la proposition C : « $u_{n+2}=q^2 u_n$ pour tout $n\in\mathbb{N}$ ».`,
    r`**Étape 1 — Exprimer $u_2$ et $u_3$ en fonction de $q$.**
Avec $u_0=1$, on a $u_2=q^2$ et $u_3=q^3$. La condition $u_2+u_3=12$ devient
$$q^2+q^3=12,$$
soit $q^2(1+q)=12$.
**Étape 2 — Chercher la solution positive.**
Testons $q=2$ : $q^2(1+q)=4\times3=12$. La valeur $q=2$ convient. Pour $q>0$, la fonction $q\mapsto q^2(1+q)$ est strictement croissante, donc c'est la seule solution positive.
**Étape 3 — Vérifier.**
Pour $q=2$, $u_2=1\times2^2=4$ et $u_3=1\times2^3=8$, donc $u_2+u_3=4+8=12$. La valeur positive cherchée est bien $q=2$.

> **Conclusion.** La raison positive cherchée est $q=\boxed{2}$.`,
  ],
  "1re-suites-p4-s1": [
    r`**Étape 1 — Rappeler la définition.**
Une suite géométrique de raison $q$ vérifie $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$.
**Étape 2 — Démontrer la formule par récurrence.**
Pour $n=0$, $u_0 q^0=u_0\times1=u_0$ : l'initialisation est vraie. Si $u_n=u_0 q^n$, alors
$$u_{n+1}=q u_n=q\times u_0 q^n=u_0 q^{n+1}.$$
La propriété est héréditaire, donc vraie pour tout $n\in\mathbb{N}$.
**Étape 3 — Éliminer les autres propositions.**
La formule $u_0+nq$ est additive et correspondrait à une suite arithmétique. Les expressions $u_0+q^n$ et $u_0+(n-1)q$ ne traduisent pas une multiplication répétée par $q$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n=u_0 q^n$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
La suite est géométrique de premier terme $u_0=3$ et de raison $q=2$.
**Étape 2 — Appliquer la formule du terme général.**
$$u_n=u_0 q^n.$$
Pour $n=4$ :
$$u_4=3\times2^4=3\times16.$$
**Étape 3 — Calculer.**
$$u_4=48.$$
On peut vérifier en multipliant successivement par $2$ : $u_1=6$, $u_2=12$, $u_3=24$ et $u_4=48$. La raison $2$ multiplie bien chaque terme par le même facteur constant.

> **Conclusion.** On a $u_4=\boxed{48}$.`,
    r`**Étape 1 — Utiliser la relation de récurrence.**
La suite est géométrique de raison $q$, donc $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$.
**Étape 2 — Multiplier $q$ par lui-même.**
En partant de $u_0$, on obtient $u_1=u_0 q$, puis $u_2=u_1 q=u_0 q^2$. Par récurrence, $u_n=u_0 q^n$ pour tout $n$.
**Étape 3 — Conclure.**
La formule proposée est exacte pour tout entier naturel $n$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser le terme général.**
La suite est géométrique de premier terme $u_0=1$ et de raison $q=-3$, donc $u_n=u_0 q^n=(-3)^n$.
**Étape 2 — Calculer $u_3$.**
$$u_3=(-3)^3=(-3)\times(-3)\times(-3)=-27.$$
**Étape 3 — Vérifier.**
On peut aussi calculer les termes successifs : $u_1=-3$, $u_2=9$ et $u_3=-27$. L'indice $3$ est impair et la raison est négative, donc le terme est négatif : le résultat est cohérent.

> **Conclusion.** On a $u_3=\boxed{-27}$.`,
    r`**Étape 1 — Calculer les termes un à un.**
Avec $u_0=2$ et $q=5$, on a :
$$u_1=2\times5=10,\qquad u_2=10\times5=50.$$
**Étape 2 — Continuer.**
$$u_3=50\times5=250,\qquad u_4=250\times5=1250.$$
**Étape 3 — Vérifier les propositions.**
Les égalités $u_1=10$, $u_2=50$ et $u_3=250$ sont vraies. En revanche, $u_4=1250$, et non $1000$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=10$ », la proposition B : « $u_2=50$ » et la proposition C : « $u_3=250$ ».`,
    r`**Étape 1 — Appliquer la formule du terme général.**
La suite est géométrique de premier terme $u_0=5$ et de raison $-2$, donc
$$u_n=u_0 q^n=5\times(-2)^n.$$
**Étape 2 — Calculer $u_3$.**
$$u_3=5\times(-2)^3=5\times(-8)=-40.$$
**Étape 3 — Éliminer les autres propositions.**
La valeur $40$ oublie le signe négatif de $(-2)^3$ ; $-30$ ne correspond pas à une puissance de $-2$ ; $-8$ est la valeur de $(-2)^3$ sans le facteur $5$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $-40$ ».`,
    r`**Étape 1 — Écrire le terme général.**
La suite est géométrique de premier terme $u_0=4$ et de raison $\dfrac12$, donc
$$u_3=u_0\times\left(\frac12\right)^3.$$
**Étape 2 — Calculer.**
$$\left(\frac12\right)^3=\frac18,$$
donc
$$u_3=4\times\frac18=\frac48=\frac12=0{,}5.$$
**Étape 3 — Vérifier.**
En divisant par $2$ à chaque étape : $u_1=2$, $u_2=1$ et $u_3=0{,}5$. Le résultat est cohérent avec une suite décroissante.

> **Conclusion.** On a $u_3=\boxed{0.5}$.`,
    r`**Étape 1 — Identifier la forme du terme général.**
La suite $(u_n)$ est définie par $u_n=2\times5^n$. C'est une suite géométrique de premier terme $u_0=2\times5^0=2$ et de raison $5$.
**Étape 2 — Remplacer $n$ par $2$.**
$$u_2=2\times5^2=2\times25.$$
**Étape 3 — Calculer.**
$$u_2=50.$$
On peut aussi calculer $u_1=10$ puis $u_2=10\times5=50$. Le quotient $\dfrac{u_2}{u_1}=\dfrac{50}{10}=5$ redonne bien la raison.

> **Conclusion.** On a $u_2=\boxed{50}$.`,
    r`**Étape 1 — Rappeler la bonne formule.**
Pour une suite géométrique de raison $q$ et de premier terme $u_0$, on a $u_n=u_0 q^n$.
**Étape 2 — Analyser la formule proposée.**
L'expression $u_0+q^n$ est une somme, et non un produit. Si $u_0=2$ et $q=3$, elle donne $u_2=2+3^2=11$, alors que le vrai terme est $u_2=2\times3^2=18$. De même, avec $u_0=1$ et $q=2$, elle donnerait $u_1=3$ au lieu de $2$.
**Étape 3 — Conclure.**
La formule proposée est fausse : il faut multiplier le premier terme par la puissance de la raison, et non ajouter cette puissance. On vérifie ce constat sur les deux exemples numériques précédents.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les termes successifs.**
La suite est géométrique de raison $2$ et $u_1=6$. Donc
$$u_2=2\times6=12,\qquad u_3=2\times12=24.$$
**Étape 2 — Continuer.**
$$u_4=2\times24=48,\qquad u_5=2\times48=96.$$
**Étape 3 — Vérifier les propositions.**
Les égalités $u_2=12$, $u_3=24$ et $u_4=48$ sont vraies. En revanche, $u_5=96$, et non $192$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_2=12$ », la proposition B : « $u_3=24$ » et la proposition C : « $u_4=48$ ».`,
    r`**Étape 1 — Écrire $u_3$ en fonction de $u_0$ et $q$.**
Pour une suite géométrique, $u_3=u_0 q^3$. Avec $u_0=2$ et $u_3=54$,
$$2q^3=54.$$
**Étape 2 — Résoudre l'équation.**
On divise par $2$ :
$$q^3=27.$$
Le réel dont le cube vaut $27$ est $q=3$, car $3^3=27$.
**Étape 3 — Vérifier et choisir.**
On a bien $u_3=2\times3^3=2\times27=54$. La proposition A est correcte. La valeur $27$ est $q^3$ et non $q$ ; $9$ et $6$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Exprimer $u_2$ en fonction de $q$.**
La suite est géométrique de premier terme $u_0=5$, donc $u_2=5q^2$.
**Étape 2 — Résoudre l'équation $u_2=45$.**
$$5q^2=45\iff q^2=9.$$
Les solutions sont $q=3$ et $q=-3$.
**Étape 3 — Choisir la raison positive.**
L'énoncé demande la raison positive : c'est $q=3$. Vérification : $u_2=5\times3^2=45$. L'autre solution $q=-3$ donne aussi $u_2=45$, mais elle ne convient pas puisqu'elle est négative.

> **Conclusion.** La raison positive est $q=\boxed{3}$.`,
    r`**Étape 1 — Calculer le quotient.**
Pour une suite géométrique à termes non nuls,
$$\frac{u_3}{u_1}=\frac{u_1 q^2}{u_1}=q^2.$$
**Étape 2 — Remplacer par les valeurs.**
$$q^2=\frac{u_3}{u_1}=\frac{48}{3}=16.$$
**Étape 3 — Choisir la raison positive.**
Les solutions de $q^2=16$ sont $q=4$ et $q=-4$. La raison positive est donc $q=4$. Vérification : $u_2=3\times4=12$ et $u_3=12\times4=48$.

> **Conclusion.** La raison positive est $q=\boxed{4}$.`,
    r`**Étape 1 — Identifier la forme géométrique.**
La suite est définie par $u_n=3\times2^n$ : c'est une suite géométrique de premier terme $u_0=3$ et de raison $2$.
**Étape 2 — Remplacer $n$ par $5$.**
$$u_5=3\times2^5=3\times32.$$
**Étape 3 — Calculer et choisir.**
$$u_5=96.$$
La proposition B est correcte. La valeur $48$ est $u_4$, $192$ serait $u_6$ et $32$ est $2^5$ sans le facteur $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $96$ ».`,
    r`**Étape 1 — Examiner A et B.**
$u_n=3\times2^n$ est de la forme $c\times q^n$ avec $c=3$ et $q=2$ : c'est le terme général d'une suite géométrique de raison $2$, A est vraie. En revanche, $v_n=4+n^2$ n'est pas de la forme $c\times q^n$, et $v_{n+1}-v_n=2n+1$ dépend de $n$ : B est fausse.
**Étape 2 — Examiner C et D.**
$w_n=-5\times\left(\dfrac12\right)^n$ est de la forme $c\times q^n$ avec $c=-5$ et $q=\dfrac12$ : c'est une suite géométrique de raison $\dfrac12$, C est vraie. Pour $t_n=n\times3^n$, le quotient $\dfrac{t_{n+1}}{t_n}=\dfrac{(n+1)3^{n+1}}{n3^n}=3\times\dfrac{n+1}{n}$ dépend de $n$ : D est fausse.
**Étape 3 — Conclure.**
Les expressions qui définissent une suite géométrique sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=3\times2^n$ » et la proposition C : « $w_n=-5\times\left(\frac{1}{2}\right)^n$ ».`,
    r`**Étape 1 — Écrire l'équation.**
Pour une suite géométrique, $u_4=u_0 q^4$. Avec $u_0=2$ et $u_4=162$,
$$2q^4=162.$$
**Étape 2 — Résoudre.**
On divise par $2$ : $q^4=81$. Comme $q>0$, on a
$$q=81^{1/4}=3,$$
car $3^4=81$ (en effet $3^2=9$ et $9^2=81$).
**Étape 3 — Vérifier et choisir.**
On a $u_4=2\times3^4=2\times81=162$. La proposition D est correcte. Les valeurs $9$, $81$ et $6$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Écrire le terme général.**
La suite est géométrique de premier terme $u_0=1$ et de raison $2$, donc
$$u_n=2^n.$$
**Étape 2 — Chercher les puissances de $2$.**
On calcule les valeurs successives : $2^9=512$ et $2^{10}=1024$. Ainsi $u_9=512\le1000$ et $u_{10}=1024>1000$.
**Étape 3 — Conclure.**
La suite étant strictement croissante, le plus petit entier $n$ tel que $u_n>1000$ est $n=10$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{10}$.`,
    r`**Étape 1 — Utiliser le quotient des termes.**
Pour une suite géométrique, $u_4=u_2 q^{4-2}=u_2 q^2$. Donc
$$q^2=\frac{u_4}{u_2}=\frac{108}{12}=9.$$
**Étape 2 — Résoudre.**
Les solutions de $q^2=9$ sont $q=3$ et $q=-3$. La raison demandée est positive, donc $q=3$.
**Étape 3 — Vérifier et choisir.**
Avec $q=3$ et $u_2=12$, on a $u_3=36$ et $u_4=108$. La proposition B est correcte. La valeur $9$ est $q^2$, et non $q$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
La démonstration par récurrence donne $u_n=u_0 q^n$ pour tout $n$ : A est vraie. Pour $p\le n$, $u_n=u_0 q^n=u_0 q^p q^{n-p}=u_p q^{n-p}$ : B est vraie. La définition même est $u_{n+1}=q u_n$ : C est vraie.
**Étape 2 — Réfuter D.**
La relation $u_{n+1}=u_n+q$ est additive : elle caractérise une suite arithmétique de raison $q$, et non une suite géométrique (sauf cas très particuliers). Par exemple, avec $u_0=1$ et $q=2$, on a $u_1=2$ par la formule géométrique, tandis que $u_0+q=3$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=u_0 q^n$ pour tout $n\in\mathbb{N}$ », la proposition B : « $u_n=u_p q^{n-p}$ pour tous entiers $p\le n$ » et la proposition C : « $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$ ».`,
    r`**Étape 1 — Déterminer la raison.**
La suite est géométrique de premier terme $u_0=3$ et $u_2=12$. Or $u_2=u_0 q^2$, donc
$$3q^2=12\iff q^2=4.$$
Comme $q>0$, on obtient $q=2$.
**Étape 2 — Calculer $u_5$.**
On peut écrire
$$u_5=u_0 q^5=3\times2^5=3\times32=96.$$
**Étape 3 — Vérifier par une autre méthode.**
On a $u_2=12$, $u_3=24$, $u_4=48$ et $u_5=96$ : on retrouve bien le même résultat en multipliant quatre fois par $2$ à partir de $u_2$ : $u_5=u_2 q^3=12\times8=96$.

> **Conclusion.** On a $u_5=\boxed{96}$.`,
  ],
  "1re-suites-p4-s2": [
    r`**Étape 1 — Exprimer la différence de deux termes consécutifs.**
La suite est géométrique de raison $q$, donc $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$. En retranchant $u_n$ :
$$u_{n+1}-u_n=q u_n-u_n=(q-1)u_n.$$
**Étape 2 — Déterminer le signe des termes.**
On a $u_0>0$ et $q>1$, donc $q>0$. Par récurrence, le produit de nombres strictement positifs reste strictement positif : $u_n>0$ pour tout $n\in\mathbb{N}$.
**Étape 3 — Étudier le signe de la différence.**
Comme $q>1$, on a $q-1>0$. Le produit $(q-1)u_n$ est donc strictement positif, d'où $u_{n+1}-u_n>0$ et $u_{n+1}>u_n$ pour tout $n$. La suite est strictement croissante. La proposition B est correcte ; les autres correspondraient à $0<q<1$, $q=1$ ou $q<0$.

> **Conclusion.** La bonne réponse est la proposition B : « strictement croissante ».`,
    r`**Étape 1 — Rappeler la relation de récurrence.**
La suite est géométrique de raison $q=\dfrac{1}{2}$ et de premier terme $u_0=8$, donc
$$u_{n+1}=q u_n \quad\text{et en particulier}\quad u_1=\frac{1}{2}\times u_0.$$
**Étape 2 — Calculer $u_1$.**
$$u_1=\frac{1}{2}\times8=\frac{8}{2}=4.$$
**Étape 3 — Vérifier la cohérence.**
La raison vérifie $0<\dfrac{1}{2}<1$ et le premier terme est positif : la suite doit être strictement décroissante. On a bien $u_1=4<8=u_0$, ce qui est cohérent avec cette variation.

> **Conclusion.** On a $u_1=\boxed{4}$.`,
    r`**Étape 1 — Utiliser la définition d'une suite géométrique.**
Pour une suite géométrique de raison $q$, on a $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$.
**Étape 2 — Remplacer $q$ par $1$.**
Ici $q=1$, donc pour tout $n\in\mathbb{N}$ :
$$u_{n+1}=1\times u_n=u_n.$$
**Étape 3 — Conclure.**
Chaque terme est égal au suivant : $u_0=u_1=u_2=\cdots$. Tous les termes valent $u_0$, la suite est donc constante. L'affirmation proposée est vraie, et la condition $u_0>0$ n'est pas indispensable pour cette constance.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le terme $u_1$.**
La suite est géométrique de premier terme $u_0=3$ et de raison $q=2$, donc $u_{n+1}=2u_n$. Ainsi
$$u_1=2\times u_0=2\times3=6.$$
**Étape 2 — Calculer $u_2$.**
$$u_2=2\times u_1=2\times6=12.$$
On peut aussi utiliser le terme général : $u_2=u_0 q^2=3\times2^2=3\times4=12$.
**Étape 3 — Vérifier la variation.**
La raison est $q=2>1$ et $u_0>0$, donc la suite est strictement croissante. On vérifie bien que $u_0<u_1<u_2$, soit $3<6<12$, ce qui est cohérent.

> **Conclusion.** On a $u_2=\boxed{12}$.`,
    r`**Étape 1 — Étudier le signe de la différence.**
Pour une suite géométrique de premier terme $u_0>0$ et de raison $q$, on a $u_{n+1}-u_n=(q-1)u_n$. Comme $u_n>0$ lorsque $q>0$, le signe de la différence est celui de $q-1$.
**Étape 2 — Examiner chaque proposition.**
Si $q>1$, alors $q-1>0$, donc $u_{n+1}>u_n$ : la suite est strictement croissante, A est vraie. Si $0<q<1$, alors $q-1<0$, donc $u_{n+1}<u_n$ : la suite est strictement décroissante, B est vraie. Si $q=1$, alors $u_{n+1}=u_n$ : la suite est constante, C est vraie.
**Étape 3 — Réfuter D.**
Si $q<0$, alors $u_1=q u_0$ est du signe opposé à $u_0$, donc $u_1<u_0$, tandis que $u_2=q u_1=q^2 u_0$ est strictement positif et donc $u_2>u_1$. Les termes changent alternativement de signe : la suite n'est pas monotone. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $q>1$, alors $(u_n)$ est strictement croissante. », la proposition B : « Si $0<q<1$, alors $(u_n)$ est strictement décroissante. » et la proposition C : « Si $q=1$, alors $(u_n)$ est constante. ».`,
    r`**Étape 1 — Identifier le premier terme et la raison.**
La suite est géométrique de premier terme $u_0=2>0$ et de raison $q=\dfrac{1}{3}$.
**Étape 2 — Étudier la variation.**
La raison vérifie $0<\dfrac{1}{3}<1$. Pour tout $n$, $u_n>0$ et
$$u_{n+1}-u_n=(q-1)u_n=\left(\frac{1}{3}-1\right)u_n=-\frac{2}{3}u_n<0.$$
**Étape 3 — Conclure.**
On a $u_{n+1}<u_n$ pour tout $n\in\mathbb{N}$ : la suite est strictement décroissante. La proposition D est correcte. On peut vérifier les premiers termes : $u_0=2$, $u_1=\dfrac{2}{3}$, $u_2=\dfrac{2}{9}$, qui décroissent bien.

> **Conclusion.** La bonne réponse est la proposition D : « strictement décroissante ».`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est géométrique de premier terme $u_0=4$ et de raison $q=\dfrac{3}{2}$, donc
$$u_1=q u_0=\frac{3}{2}\times4=6.$$
**Étape 2 — Calculer la différence.**
$$u_1-u_0=6-4=2.$$
**Étape 3 — Vérifier par la formule générale.**
On sait que $u_1-u_0=(q-1)u_0=\left(\dfrac{3}{2}-1\right)\times4=\dfrac{1}{2}\times4=2$. La différence est positive, ce qui est cohérent avec une suite strictement croissante puisque $q=\dfrac{3}{2}>1$ et $u_0>0$.

> **Conclusion.** On a $u_1-u_0=\boxed{2}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
La suite est géométrique de premier terme $u_0=16$ et de raison $q=\dfrac{1}{2}$. Donc
$$u_1=\frac{1}{2}\times16=8,\qquad u_2=\frac{1}{2}\times8=4.$$
**Étape 2 — Calculer $u_3$.**
$$u_3=\frac{1}{2}\times4=2.$$
**Étape 3 — Vérifier par la formule du terme général.**
On a $u_3=u_0 q^3=16\times\left(\dfrac{1}{2}\right)^3=16\times\dfrac{1}{8}=2$. On retrouve bien le même résultat, cohérent avec la décroissance observée : $16>8>4>2$.

> **Conclusion.** On a $u_3=\boxed{2}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Avec $u_0=1$ et $q=-2$, on obtient
$$u_1=-2,\qquad u_2=4,\qquad u_3=-8.$$
**Étape 2 — Comparer les termes successifs.**
On a $u_1=-2<1=u_0$, mais $u_2=4>-2=u_1$ et $u_3=-8<4=u_2$. Les inégalités changent alternativement de sens selon la parité de l'indice.
**Étape 3 — Conclure.**
La suite n'est donc pas décroissante : une suite décroissante vérifierait $u_{n+1}\le u_n$ pour tout $n$, ce qui est faux ici dès $n=1$. Les termes changent alternativement de signe car la raison est négative. L'affirmation proposée est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les premiers termes.**
Avec $u_0=1$ et $q=-2$, la relation $u_{n+1}=-2u_n$ donne
$$u_1=-2,\qquad u_2=4,\qquad u_3=-8.$$
**Étape 2 — Vérifier A et B.**
On a $u_1=-2<1=u_0$ : A est vraie. On a $u_2=4>-2=u_1$ : B est vraie.
**Étape 3 — Vérifier C et D.**
Comme $u_2>u_1$, la suite n'est pas décroissante : C est fausse. Enfin, multiplier par un nombre négatif change le signe à chaque étape : $u_0>0$, $u_1<0$, $u_2>0$, $u_3<0$. Les termes changent alternativement de signe : D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1<u_0$ », la proposition B : « $u_2>u_1$ » et la proposition D : « les termes changent alternativement de signe ».`,
    r`**Étape 1 — Identifier le premier terme et la raison.**
La suite est définie par $u_n=3\times\left(\dfrac{1}{2}\right)^n$. On reconnaît une suite géométrique de premier terme $u_0=3\times\left(\dfrac{1}{2}\right)^0=3>0$ et de raison $q=\dfrac{1}{2}$.
**Étape 2 — Utiliser la règle de variation.**
Comme $0<q<1$ et $u_0>0$, la suite est strictement décroissante. On peut le vérifier directement : pour tout $n$, $u_n>0$ et
$$u_{n+1}=\frac{1}{2}u_n<u_n.$$
**Étape 3 — Conclure et vérifier.**
Les premiers termes valent $u_0=3$, $u_1=1{,}5$, $u_2=0{,}75$ : ils décroissent bien. La proposition A est correcte ; les autres propositions ne correspondent ni à $0<q<1$ ni à $q<0$.

> **Conclusion.** La bonne réponse est la proposition A : « strictement décroissante ».`,
    r`**Étape 1 — Écrire le terme général.**
La suite est géométrique de premier terme $u_0=100$ et de raison $q=\dfrac{1}{2}$, donc
$$u_n=100\times\left(\frac{1}{2}\right)^n=\frac{100}{2^n}.$$
**Étape 2 — Résoudre l'inéquation.**
On veut $u_n<10$, soit
$$\frac{100}{2^n}<10\iff 100<10\times2^n\iff 2^n>10.$$
**Étape 3 — Chercher le plus petit entier.**
On a $2^3=8<10$ et $2^4=16>10$. Donc $n=3$ ne convient pas et $n=4$ convient. Vérification : $u_3=\dfrac{100}{8}=12{,}5>10$ et $u_4=\dfrac{100}{16}=6{,}25<10$. La suite étant strictement décroissante, tous les termes suivants restent inférieurs à $10$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{4}$.`,
    r`**Étape 1 — Écrire le terme général.**
La suite est géométrique de premier terme $u_0=2$ et de raison $q=3$, donc
$$u_n=u_0 q^n=2\times3^n.$$
**Étape 2 — Poser l'équation.**
On cherche $n\in\mathbb{N}$ tel que $u_n=162$, c'est-à-dire
$$2\times3^n=162.$$
**Étape 3 — Résoudre et vérifier.**
En divisant par $2$ : $3^n=81$. Or $3^4=3\times3\times3\times3=81$, donc $n=4$. On vérifie : $u_4=2\times3^4=2\times81=162$. La fonction $n\mapsto3^n$ étant strictement croissante, cette solution est unique.

> **Conclusion.** L'entier cherché est $n=\boxed{4}$.`,
    r`**Étape 1 — Identifier le premier terme et la raison.**
La suite est définie par $u_n=\left(\dfrac{4}{3}\right)^n$. C'est une suite géométrique de premier terme $u_0=1>0$ et de raison $q=\dfrac{4}{3}$.
**Étape 2 — Comparer la raison à 1.**
On a $q=\dfrac{4}{3}>1$. De plus, pour tout $n$, $u_n>0$, donc
$$u_{n+1}-u_n=(q-1)u_n=\left(\frac{4}{3}-1\right)u_n=\frac{1}{3}u_n>0.$$
**Étape 3 — Conclure.**
On a $u_{n+1}>u_n$ pour tout $n$ : la suite est strictement croissante. La proposition C est correcte. On peut vérifier que $u_0=1$, $u_1=\dfrac{4}{3}\approx1{,}33$ et $u_2=\dfrac{16}{9}\approx1{,}78$, qui croissent bien.

> **Conclusion.** La bonne réponse est la proposition C : « strictement croissante ».`,
    r`**Étape 1 — Calculer les premiers termes.**
La suite est géométrique de premier terme $u_0=5$ et de raison $q=\dfrac{1}{2}$. Donc
$$u_1=\frac{1}{2}\times5=2{,}5,\qquad u_2=\frac{1}{2}\times2{,}5=1{,}25,\qquad u_3=\frac{1}{2}\times1{,}25=0{,}625.$$
**Étape 2 — Vérifier A et B.**
On a bien $u_1=2{,}5$ : A est vraie. En revanche, $u_2=1{,}25$ et non $1{,}5$ : B est fausse.
**Étape 3 — Vérifier C et D.**
Comme $0<q<1$ et $u_0>0$, la suite est strictement décroissante : C est vraie. On a $u_3=0{,}625<1{,}25=u_2$, donc $u_3>u_2$ est faux : D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=2{,}5$ » et la proposition C : « la suite $(u_n)$ est strictement décroissante ».`,
    r`**Étape 1 — Écrire le signe de la différence.**
Pour une suite géométrique de raison $q$ et de premier terme $u_0=0{,}5>0$,
$$u_{n+1}-u_n=(q-1)u_n.$$
**Étape 2 — Utiliser l'hypothèse $q>0$.**
Si $q>0$, alors $u_n>0$ pour tout $n\in\mathbb{N}$ (produit de termes strictement positifs). Le signe de $u_{n+1}-u_n$ est donc celui de $q-1$.
**Étape 3 — Résoudre l'inéquation.**
La suite est strictement décroissante si et seulement si $u_{n+1}-u_n<0$ pour tout $n$, c'est-à-dire $q-1<0$, soit $q<1$. En tenant compte de l'hypothèse $q>0$, on obtient $0<q<1$. La proposition D est correcte. Pour $q>1$ la suite croît, pour $q=1$ elle est constante, et $q<0$ est exclu par l'énoncé.

> **Conclusion.** La bonne réponse est la proposition D : « $0<q<1$ ».`,
    r`**Étape 1 — Écrire le terme général.**
La suite est géométrique de premier terme $u_0=3$ et de raison $q=\dfrac{2}{3}$, donc
$$u_n=3\times\left(\frac{2}{3}\right)^n.$$
**Étape 2 — Encadrer le rang cherché.**
On veut $u_n<0{,}5$. Calculons les termes proches du seuil :
$$u_4=3\times\left(\frac{2}{3}\right)^4=3\times\frac{16}{81}=\frac{48}{81}=\frac{16}{27}\approx0{,}593>0{,}5,$$
$$u_5=3\times\left(\frac{2}{3}\right)^5=3\times\frac{32}{243}=\frac{96}{243}=\frac{32}{81}\approx0{,}395<0{,}5.$$
**Étape 3 — Conclure.**
Pour $n=4$, le terme est encore supérieur à $0{,}5$ ; pour $n=5$, il lui est inférieur. La raison vérifie $0<q<1$ et $u_0>0$, donc la suite est strictement décroissante : tous les termes suivants restent inférieurs à $0{,}5$. Le plus petit entier cherché est $n=5$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{5}$.`,
    r`**Étape 1 — Écrire le terme général.**
La suite est géométrique de premier terme $u_0=1$ et de raison $q=3$, donc
$$u_n=u_0 q^n=1\times3^n=3^n.$$
**Étape 2 — Chercher les puissances de 3 autour de 500.**
On calcule : $3^4=81$, $3^5=243$ et $3^6=729$. Ainsi $u_5=243\le500$ et $u_6=729>500$.
**Étape 3 — Conclure.**
Comme $q=3>1$ et $u_0>0$, la suite est strictement croissante : les termes augmentent avec $n$. Le plus petit entier $n$ tel que $u_n>500$ est donc $n=6$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{6}$.`,
    r`**Étape 1 — Étudier le signe des termes et de la différence.**
Pour une suite géométrique de premier terme $u_0>0$ et de raison $q$, on a $u_{n+1}-u_n=(q-1)u_n$.
**Étape 2 — Vérifier A et B.**
Si $q>1$, alors $q>0$ et $u_n>0$ pour tout $n$, puis $q-1>0$, donc $u_{n+1}>u_n$ : la suite est strictement croissante, A est vraie. Si $0<q<1$, alors $u_n>0$ et $q-1<0$, donc $u_{n+1}<u_n$ : la suite est strictement décroissante, B est vraie.
**Étape 3 — Vérifier C et réfuter D.**
Si $q<0$, alors $u_1=q u_0<0$ et $u_2=q^2 u_0>0$, donc $u_1<u_0$ puis $u_2>u_1$ : les termes alternent de signe et la suite n'est ni croissante ni décroissante. C est vraie. Si $q=1$, alors $u_{n+1}=u_n$ : la suite est constante, et non strictement croissante. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $q>1$, la suite est strictement croissante. », la proposition B : « Si $0<q<1$, la suite est strictement décroissante. » et la proposition C : « Si $q<0$, la suite est alternée et n'est pas monotone. ».`,
    r`**Étape 1 — Exprimer la raison et le premier terme.**
La suite est géométrique de premier terme $u_0=2>0$ et de raison $q=\dfrac{m}{2}$.
**Étape 2 — Traduire la stricte croissance.**
D'après la règle de variation pour $u_0>0$, la suite est strictement croissante si et seulement si $q>1$ (si $0<q<1$ elle décroît, si $q=1$ elle est constante, et si $q<0$ elle n'est pas monotone). Donc
$$q>1\iff \frac{m}{2}>1\iff m>2.$$
**Étape 3 — Vérifier et choisir.**
Par exemple, pour $m=3$, $q=1{,}5$ et $u_1=2\times1{,}5=3>2=u_0$ : la suite croît bien. Pour $m=4$, $q=2$ et $u_1=4>2$ : elle croît encore. La condition $m>2$ correspond à la proposition C. Les cas $m=2$ (constante) et $0<m<2$ (décroissante) ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition C : « $m>2$ ».`,
  ],
  "1re-suites-p4-s3": [
    r`**Étape 1 — Compter les indices.**\nLa somme commence à l'indice $p$ et se termine à l'indice $n$. Les indices sont donc $p,p+1,\ldots,n$.
**Étape 2 — Appliquer la formule du nombre de termes.**
De $p$ à $n$, le nombre de termes est
$$n-p+1.$$
**Étape 3 — Vérifier sur un exemple et éliminer les autres propositions.**
Pour $p=0$ et $n=3$, la somme $u_0+u_1+u_2+u_3$ comporte $4$ termes, et $n-p+1=3-0+1=4$. Les valeurs $n-p$ et $n-p-1$ oublient un ou deux termes, et $n+p$ n'a pas de sens ici. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $n-p+1$ termes ».`,
    r`**Étape 1 — Calculer les termes de la somme.**\nLa suite est géométrique de premier terme $u_0=1$ et de raison $q=2$, donc
$$u_1=1\times2=2,\qquad u_2=2\times2=4,\qquad u_3=4\times2=8.$$
**Étape 2 — Additionner les termes.**
$$u_0+u_1+u_2+u_3=1+2+4+8=15.$$
**Étape 3 — Vérifier par la formule de somme.**
La somme comporte $4$ termes, de premier terme $u_0=1$, donc
$$S=u_0\times\frac{1-q^4}{1-q}=1\times\frac{1-2^4}{1-2}=\frac{1-16}{-1}=15.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** La somme demandée est $\boxed{15}$.`,
    r`**Étape 1 — Utiliser la définition d'une suite géométrique de raison 1.**\nSi $q=1$, alors pour tout indice $k$, on a $u_{k+1}=q u_k=u_k$. Tous les termes sont donc égaux au premier d'entre eux, noté ici $u_p$.
**Étape 2 — Additionner les termes.**\nLa somme de $n$ termes consécutifs s'écrit donc
$$u_p+u_{p+1}+\cdots+u_{p+n-1}=u_p+u_p+\cdots+u_p,$$
avec $n$ termes tous égaux à $u_p$.
**Étape 3 — Conclure.**\nCette somme vaut $n\times u_p$, c'est-à-dire $n$ fois le premier de ces termes. L'affirmation proposée est donc vraie, et ce quel que soit le signe de $u_p$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer les termes de la somme.**\nLa suite est géométrique de premier terme $u_0=3$ et de raison $q=2$, donc
$$u_1=2\times3=6,\qquad u_2=2\times6=12.$$
**Étape 2 — Additionner.**\n$$u_0+u_1+u_2=3+6+12=21.$$
**Étape 3 — Vérifier par la formule.**\nLa somme comporte $3$ termes, le premier est $u_0=3$ et la raison vaut $2$, donc
$$S=3\times\frac{1-2^3}{1-2}=3\times\frac{1-8}{-1}=3\times7=21.$$
Le calcul direct et la formule donnent bien le même résultat.

> **Conclusion.** La somme demandée est $\boxed{21}$.`,
    r`**Étape 1 — Vérifier le nombre de termes (proposition D).**\nDe l'indice $p$ à l'indice $n$, il y a $n-p+1$ termes. La proposition D est vraie.\n**Étape 2 — Traiter le cas $q=1$ (proposition A).**\nSi $q=1$, tous les termes sont égaux à $u_p$. La somme de $n-p+1$ termes égaux à $u_p$ vaut donc $(n-p+1)u_p$. La proposition A est vraie.\n**Étape 3 — Traiter le cas $q\ne1$ (propositions B et C).**\nLa formule de la somme des $n-p+1$ premiers termes d'une suite géométrique de raison $q\ne1$ est
$$u_p+u_{p+1}+\cdots+u_n=u_p\times\frac{1-q^{n-p+1}}{1-q}.$$
La proposition B est vraie. La proposition C, qui utilise l'exposant $n-p$, omet le dernier terme $u_n$ : elle est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $q=1$, alors $u_p+\cdots+u_n=(n-p+1)u_p$. », la proposition B : « Si $q\ne1$, alors $u_p+\cdots+u_n=u_p\times\dfrac{1-q^{n-p+1}}{1-q}$. » et la proposition D : « La somme $u_p+\cdots+u_n$ comporte $n-p+1$ termes. ».`,
    r`**Étape 1 — Identifier le nombre de termes.**\nLa somme $u_0+u_1+u_2+u_3+u_4$ comporte $5$ termes. Le premier terme est $u_0=1$ et la raison est $q=2$.
**Étape 2 — Appliquer la formule de somme.**
$$S=u_0\times\frac{1-q^5}{1-q}=1\times\frac{1-2^5}{1-2}=\frac{1-32}{-1}=31.$$
**Étape 3 — Vérifier et choisir.**
En additionnant directement : $1+2+4+8+16=31$. La proposition C est correcte. La valeur $15$ est la somme des quatre premiers termes $u_0$ à $u_3$, $16$ est $u_4$ et $32$ est $2^5$.

> **Conclusion.** La bonne réponse est la proposition C : « $31$ ».`,
    r`**Étape 1 — Calculer les termes de la somme.**\nLa suite est géométrique de premier terme $u_0=2$ et de raison $q=3$, donc
$$u_1=3\times2=6,\qquad u_2=3\times6=18,\qquad u_3=3\times18=54.$$
**Étape 2 — Additionner.**
$$u_0+u_1+u_2+u_3=2+6+18+54=80.$$
**Étape 3 — Vérifier par la formule.**
La somme comporte $4$ termes, donc
$$S=2\times\frac{1-3^4}{1-3}=2\times\frac{1-81}{-2}=2\times40=80.$$
Les deux calculs concordent.

> **Conclusion.** La somme demandée est $\boxed{80}$.`,
    r`**Étape 1 — Calculer les termes suivants.**\nLa suite est géométrique de raison $q=\dfrac{1}{2}$ et $u_1=8$, donc
$$u_2=\frac{1}{2}\times8=4,\qquad u_3=\frac{1}{2}\times4=2.$$
**Étape 2 — Additionner.**\n$$u_1+u_2+u_3=8+4+2=14.$$
**Étape 3 — Vérifier par la formule.**\nLa somme comporte $3$ termes, le premier est $u_1=8$ et la raison vaut $\dfrac{1}{2}$ :
$$S=8\times\frac{1-\left(\frac{1}{2}\right)^3}{1-\frac{1}{2}}=8\times\frac{1-\frac{1}{8}}{\frac{1}{2}}=8\times\frac{7}{8}\times2=14.$$
Le résultat est bien confirmé.

> **Conclusion.** La somme demandée est $\boxed{14}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**\nPour une suite géométrique de raison $q\ne1$, la somme de $u_p$ à $u_n$ comporte $n-p+1$ termes et vaut
$$u_p+u_{p+1}+\cdots+u_n=u_p\times\frac{1-q^{n-p+1}}{1-q}.$$
**Étape 2 — Comparer avec la formule proposée.**\nLa formule de l'énoncé utilise l'exposant $n-p$ au lieu de $n-p+1$. Elle ne correspond donc qu'à la somme des $n-p$ premiers termes, c'est-à-dire jusqu'à $u_{n-1}$, et oublie le dernier terme $u_n$.
**Étape 3 — Donner un contre-exemple.**\nPrenons $u_0=1$, $q=2$, $p=0$ et $n=2$. La vraie somme vaut $u_0+u_1+u_2=1+2+4=7$. La formule proposée donne $1\times\dfrac{1-2^2}{1-2}=\dfrac{-3}{-1}=3$, ce qui est faux. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les termes de la suite.**\nAvec $u_0=1$ et $q=2$, on a
$$u_1=2,\quad u_2=4,\quad u_3=8,\quad u_4=16.$$
**Étape 2 — Vérifier A, B et C.**\n$u_0+u_1+u_2=1+2+4=7$ : A est vraie. $u_0+u_1+u_2+u_3=1+2+4+8=15$ : B est vraie. $u_1+u_2+u_3+u_4=2+4+8+16=30$ : C est vraie.\n**Étape 3 — Réfuter D.**\nLa somme $u_0+u_1+\cdots+u_4$ comporte $5$ termes et vaut $1+2+4+8+16=31$, et non $32$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0+u_1+u_2=7$ », la proposition B : « $u_0+u_1+u_2+u_3=15$ » et la proposition C : « $u_1+u_2+u_3+u_4=30$ ».`,
    r`**Étape 1 — Identifier le nombre de termes.**\nLa somme $u_0+u_1+\cdots+u_5$ comporte de l'indice $0$ à l'indice $5$, soit $5-0+1=6$ termes. Le premier terme est $u_0=3$ et la raison vaut $q=2$.
**Étape 2 — Appliquer la formule.**
$$S=u_0\times\frac{1-q^6}{1-q}=3\times\frac{1-2^6}{1-2}=3\times\frac{1-64}{-1}=3\times63=189.$$
**Étape 3 — Vérifier et choisir.**
En sommant les termes $3$, $6$, $12$, $24$, $48$ et $96$, on obtient bien $189$. La proposition B est correcte. La valeur $93$ est la somme des cinq premiers termes, $192=3\times64$ et $126$ ne correspond pas au calcul.

> **Conclusion.** La bonne réponse est la proposition B : « $189$ ».`,
    r`**Étape 1 — Calculer les termes de la somme.**\nLa suite est géométrique de premier terme $u_0=16$ et de raison $q=\dfrac{1}{2}$, donc
$$u_1=8,\qquad u_2=4,\qquad u_3=2,\qquad u_4=1.$$
**Étape 2 — Additionner.**\n$$u_0+u_1+\cdots+u_4=16+8+4+2+1=31.$$
**Étape 3 — Vérifier par la formule.**\nLa somme comporte $5$ termes, donc
$$S=16\times\frac{1-\left(\frac{1}{2}\right)^5}{1-\frac{1}{2}}=16\times\frac{1-\frac{1}{32}}{\frac{1}{2}}=32\times\frac{31}{32}=31.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** La somme demandée est $\boxed{31}$.`,
    r`**Étape 1 — Identifier le nombre de termes.**\nLa somme $u_0+u_1+\cdots+u_4$ comporte $5$ termes. Le premier terme est $u_0=5$ et la raison vaut $q=3$.
**Étape 2 — Appliquer la formule.**
$$S=u_0\times\frac{1-q^5}{1-q}=5\times\frac{1-3^5}{1-3}=5\times\frac{1-243}{-2}=5\times121=605.$$
**Étape 3 — Vérifier par le calcul direct.**
Les termes sont $u_0=5$, $u_1=15$, $u_2=45$, $u_3=135$ et $u_4=405$. Leur somme vaut
$$5+15+45+135+405=605.$$
Le résultat est bien confirmé.

> **Conclusion.** La somme demandée est $\boxed{605}$.`,
    r`**Étape 1 — Calculer les termes concernés.**\nLa suite est géométrique de premier terme $u_0=1$ et de raison $q=3$, donc $u_n=3^n$. Ainsi
$$u_2=9,\quad u_3=27,\quad u_4=81,\quad u_5=243.$$
**Étape 2 — Additionner.**\n$$u_2+u_3+u_4+u_5=9+27+81+243=360.$$
**Étape 3 — Vérifier par la formule et choisir.**\nLa somme comporte $4$ termes, le premier est $u_2=9$ et la raison vaut $3$ :
$$S=9\times\frac{1-3^4}{1-3}=9\times\frac{1-81}{-2}=9\times40=360.$$
La proposition A est correcte. La valeur $364$ est la somme des termes d'indices $0$ à $5$, qui inclut deux termes de trop ; $242$ et $120$ ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition A : « $360$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**\nAvec $u_0=2$ et $q=3$, on obtient
$$u_1=6,\quad u_2=18,\quad u_3=54,\quad u_4=162.$$
**Étape 2 — Vérifier A, B et D.**\n$u_1+u_2+u_3=6+18+54=78$ : A est vraie. $u_0+u_1+\cdots+u_4=2+6+18+54+162=242$ : B est vraie. $u_2+u_3+u_4=18+54+162=234$ : D est vraie.\n**Étape 3 — Réfuter C.**\nDe l'indice $0$ à l'indice $4$, il y a $4-0+1=5$ termes, et non $4$. On peut aussi le vérifier avec la formule : $S=2\times\dfrac{1-3^5}{1-3}=2\times121=242$. C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1+u_2+u_3=78$ », la proposition B : « $u_0+u_1+\cdots+u_4=242$ » et la proposition D : « $u_2+u_3+u_4=234$ ».`,
    r`**Étape 1 — Identifier les termes de la somme.**\nLa somme $u_1+u_2+\cdots+u_{10}$ comporte de l'indice $1$ à l'indice $10$, soit $10-1+1=10$ termes. Le premier terme est $u_1=2$ et la raison vaut $q=2$.
**Étape 2 — Appliquer la formule.**\n$$S=u_1\times\frac{1-q^{10}}{1-q}=2\times\frac{1-2^{10}}{1-2}=2\times\frac{1-1024}{-1}=2\times1023=2046.$$
**Étape 3 — Vérifier par une autre méthode et choisir.**\nLa somme $u_0+u_1+\cdots+u_{10}$ vaut $\dfrac{2^{11}-1}{2-1}=2047$ ; en retranchant $u_0=1$, on retrouve $2046$. La proposition D est correcte. La valeur $2047$ est la somme des termes d'indices $0$ à $10$, $1024$ est $u_{10}$ et $1022$ ne correspond pas au calcul.

> **Conclusion.** La bonne réponse est la proposition D : « $2046$ ».`,
    r`**Étape 1 — Exprimer la somme en fonction de $n$.**\nLa suite est géométrique de premier terme $u_0=3$ et de raison $q=2$. La somme $S_n=u_0+u_1+\cdots+u_n$ comporte $n+1$ termes, donc
$$S_n=u_0\times\frac{1-q^{n+1}}{1-q}=3\times\frac{1-2^{n+1}}{1-2}=3\left(2^{n+1}-1\right).$$
**Étape 2 — Poser et résoudre l'équation.**\nOn veut $S_n=765$, soit
$$3\left(2^{n+1}-1\right)=765\iff 2^{n+1}-1=255\iff 2^{n+1}=256.$$
**Étape 3 — Trouver $n$ et vérifier.**\nComme $256=2^8$, on a $n+1=8$, donc $n=7$. Vérification : $S_7=3\left(2^8-1\right)=3\times255=765$. La solution est bien $n=7$.

> **Conclusion.** L'entier cherché est $n=\boxed{7}$.`,
    r`**Étape 1 — Modéliser la situation par une suite géométrique.**\nChaque année, le capital est multiplié par $1+\dfrac{10}{100}=1{,}1$. La suite $(v_n)$ est donc géométrique de premier terme $v_0=2000$ et de raison $q=1{,}1$. Ainsi $v_n=2000\times1{,}1^n$.
**Étape 2 — Appliquer la formule de somme.**\nLa somme $v_0+v_1+v_2+v_3$ comporte $4$ termes, donc
$$S=2000\times\frac{1-1{,}1^4}{1-1{,}1}.$$
Or $1{,}1^2=1{,}21$ et $1{,}1^4=1{,}21^2=1{,}4641$. D'où
$$S=2000\times\frac{1-1{,}4641}{-0{,}1}=2000\times4{,}641=9282.$$
**Étape 3 — Vérifier par le calcul direct des termes.**\nOn a $v_0=2000$, $v_1=2200$, $v_2=2420$ et $v_3=2662$. Leur somme vaut $2000+2200+2420+2662=9282$. Le résultat est confirmé.

> **Conclusion.** La somme demandée vaut $\boxed{9282}$ euros.`,
    r`**Étape 1 — Vérifier la proposition A.**\nSi $q=1$, tous les termes sont égaux à $u_0$. La somme $u_0+u_1+\cdots+u_n$ comporte $n+1$ termes, tous égaux à $u_0$, donc elle vaut $(n+1)u_0$. A est vraie.\n**Étape 2 — Vérifier B et réfuter C.**\nSi $q\ne1$, la somme des $n+1$ premiers termes de la suite géométrique de raison $q$ est
$$u_0+u_1+\cdots+u_n=u_0\times\frac{1-q^{n+1}}{1-q}.$$
B est vraie. La proposition C utilise l'exposant $n$ au lieu de $n+1$ : elle est fausse. En effet, pour $u_0=1$, $q=2$ et $n=2$, la vraie somme vaut $1+2+4=7$ alors que la formule C donne $\dfrac{1-4}{1-2}=3$.\n**Étape 3 — Vérifier D.**\nPour $q=2$ et $u_0=1$, on a $1+2+4+8=15$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $q=1$, alors $u_0+u_1+\cdots+u_n=(n+1)u_0$. », la proposition B : « Si $q\ne1$, alors $u_0+u_1+\cdots+u_n=u_0\times\dfrac{1-q^{n+1}}{1-q}$. » et la proposition D : « Pour $q=2$ et $u_0=1$, on a $u_0+u_1+u_2+u_3=15$. ».`,
    r`**Étape 1 — Exprimer $S_n$ en fonction de $n$.**\nLa suite est géométrique de premier terme $u_0=1$ et de raison $q=3$, donc $u_k=3^k$. La somme $S_n=u_0+u_1+\cdots+u_n$ comporte $n+1$ termes et vaut
$$S_n=u_0\times\frac{1-3^{n+1}}{1-3}=\frac{3^{n+1}-1}{2}.$$
**Étape 2 — Résoudre l'équation $S_n=364$.**\nOn a
$$\frac{3^{n+1}-1}{2}=364\iff 3^{n+1}-1=728\iff 3^{n+1}=729.$$
**Étape 3 — Trouver $n$ et vérifier.**\nOr $729=3^6$, donc $n+1=6$ et $n=5$. Vérification : $S_5=1+3+9+27+81+243=364$, tandis que $S_4=121$ et $S_6=1093$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
  ],
  "1re-suites-p4-s4": [
    r`**Étape 1 — Calculer le quotient de deux termes consécutifs.**
Pour $u_n=3\times2^n$, on a
$$u_{n+1}=3\times2^{n+1}=3\times2^n\times2=2u_n.$$
Donc
$$\frac{u_{n+1}}{u_n}=\frac{2u_n}{u_n}=2$$
pour tout $n\in\mathbb{N}$, car $u_n=3\times2^n>0$.
**Étape 2 — Reconnaître une suite géométrique.**
Le quotient de deux termes consécutifs est constant et égal à $2$ : la suite est géométrique de raison $2$, de premier terme $u_0=3\times2^0=3$.
**Étape 3 — Éliminer les autres propositions.**
La suite n'est pas arithmétique : $u_1-u_0=6-3=3$ et $u_2-u_1=12-6=6$, les différences ne sont pas constantes. La raison est $2$ et non $3$ (le coefficient $3$ est le premier terme). La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « géométrique de raison $2$ ».`,
    r`**Étape 1 — Écrire $u_{n+1}$ et $u_n$.**
La suite est définie par $u_n=5\times3^n$. Donc
$$u_{n+1}=5\times3^{n+1}=5\times3^n\times3.$$
**Étape 2 — Calculer le quotient.**
Comme $u_n=5\times3^n\ne0$ pour tout $n$,
$$\frac{u_{n+1}}{u_n}=\frac{5\times3^n\times3}{5\times3^n}=3.$$
**Étape 3 — Vérifier sur les premiers termes.**
On a $u_0=5$, $u_1=15$ et $u_2=45$. Les quotients valent $\dfrac{15}{5}=3$ et $\dfrac{45}{15}=3$ : la raison est bien $3$.

> **Conclusion.** On a $\dfrac{u_{n+1}}{u_n}=\boxed{3}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n=n^2$, on obtient
$$u_0=0,\qquad u_1=1,\qquad u_2=4,\qquad u_3=9.$$
**Étape 2 — Tester la définition.**
Une suite géométrique de raison $q$ vérifie $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$. Pour $n=0$, cela donnerait $u_1=q\times u_0$, soit $1=q\times0$, ce qui est impossible. La suite ne peut donc pas être géométrique.
**Étape 3 — Vérifier avec les quotients.**
En comparant les quotients des termes non nuls : $\dfrac{u_2}{u_1}=\dfrac{4}{1}=4$ et $\dfrac{u_3}{u_2}=\dfrac{9}{4}=2{,}25$. Ces quotients ne sont pas égaux, donc la suite $(n^2)$ n'est pas géométrique. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
La suite est géométrique de premier terme $u_0=2$ et de raison $q=3$, donc
$$u_1=3\times2=6,\qquad u_2=3\times6=18.$$
**Étape 2 — Calculer le quotient.**
$$\frac{u_2}{u_1}=\frac{18}{6}=3.$$
**Étape 3 — Interpréter le résultat.**
Pour une suite géométrique de raison $q$, le quotient de deux termes consécutifs non nuls vaut $q$ : en effet $\dfrac{u_2}{u_1}=q$. On retrouve bien $3$. Le fait que le quotient soit constant, indépendamment de l'indice, est la caractéristique d'une suite géométrique.

> **Conclusion.** On a $\dfrac{u_2}{u_1}=\boxed{3}$.`,
    r`**Étape 1 — Examiner A et B.**
La suite $u_n=2\times5^n$ est de la forme $c\times q^n$ avec $c=2$ et $q=5$. Son quotient $\dfrac{u_{n+1}}{u_n}=5$ est constant : elle est géométrique de raison $5$, A est vraie. La suite $v_n=3n+1$ est arithmétique de raison $3$ ; ses quotients $\dfrac{v_1}{v_0}=4$ et $\dfrac{v_2}{v_1}=\dfrac{7}{4}$ ne sont pas égaux : elle n'est pas géométrique, B est fausse.
**Étape 2 — Examiner C et D.**
La suite $w_n=-4\times\left(\dfrac{1}{3}\right)^n$ est de la forme $c\times q^n$ avec $c=-4$ et $q=\dfrac{1}{3}$ : elle est géométrique de raison $\dfrac{1}{3}$, C est vraie. La suite $t_n=n^2$ a pour quotients $\dfrac{t_1}{t_0}$ non défini et $\dfrac{t_2}{t_1}=4$, $\dfrac{t_3}{t_2}=\dfrac{9}{4}$ : ils ne sont pas constants, D est fausse.
**Étape 3 — Conclure.**
Les suites géométriques sont $(u_n)$ et $(w_n)$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=2\times5^n$ » et la proposition C : « $w_n=-4\times\left(\dfrac{1}{3}\right)^n$ ».`,
    r`**Étape 1 — Identifier la forme du terme général.**
La suite est définie par $u_n=4\times\left(\dfrac{1}{2}\right)^n$. C'est une expression de la forme $c\times q^n$ avec $c=4$ et $q=\dfrac{1}{2}$.
**Étape 2 — Calculer le quotient de deux termes consécutifs.**
$$u_{n+1}=4\times\left(\frac{1}{2}\right)^{n+1}=4\times\left(\frac{1}{2}\right)^n\times\frac{1}{2}=\frac{1}{2}u_n.$$
Donc $\dfrac{u_{n+1}}{u_n}=\dfrac{1}{2}$ pour tout $n$.
**Étape 3 — Vérifier et choisir.**
Les premiers termes sont $u_0=4$, $u_1=2$ et $u_2=1$. Les quotients valent $\dfrac{2}{4}=\dfrac{1}{2}$ et $\dfrac{1}{2}$. La raison est donc $\dfrac{1}{2}$, ce qui correspond à la proposition D. La valeur $4$ est le premier terme, $2$ est $u_1$, et $-\dfrac{1}{2}$ ne convient pas.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
La suite est définie par $u_n=5\times(-2)^n$. Donc
$$u_1=5\times(-2)^1=-10,\qquad u_2=5\times(-2)^2=5\times4=20.$$
**Étape 2 — Calculer le quotient.**
$$\frac{u_2}{u_1}=\frac{20}{-10}=-2.$$
**Étape 3 — Vérifier par le calcul général.**
Pour tout $n$,
$$\frac{u_{n+1}}{u_n}=\frac{5\times(-2)^{n+1}}{5\times(-2)^n}=-2.$$
Le quotient est constant et égal à la raison $-2$. Le signe négatif est cohérent avec l'alternance des signes des termes.

> **Conclusion.** On a $\dfrac{u_2}{u_1}=\boxed{-2}$.`,
    r`**Étape 1 — Reconnaître une suite géométrique.**
La relation $u_{n+1}=4u_n$ s'écrit $u_{n+1}=q u_n$ avec $q=4$ : la suite est géométrique de premier terme $u_0=3$ et de raison $4$.
**Étape 2 — Calculer les termes successifs.**
$$u_1=4\times u_0=4\times3=12,\qquad u_2=4\times u_1=4\times12=48.$$
**Étape 3 — Vérifier par le terme général.**
On sait que $u_n=u_0\times q^n=3\times4^n$. Pour $n=2$ : $u_2=3\times4^2=3\times16=48$. Les deux méthodes donnent le même résultat.

> **Conclusion.** On a $u_2=\boxed{48}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n=2n+3$, on obtient
$$u_0=3,\qquad u_1=5,\qquad u_2=7.$$
**Étape 2 — Comparer les quotients.**
Les quotients de termes consécutifs valent
$$\frac{u_1}{u_0}=\frac{5}{3},\qquad \frac{u_2}{u_1}=\frac{7}{5}.$$
Comme $\dfrac{5}{3}\ne\dfrac{7}{5}$ (en effet $5\times5=25$ et $3\times7=21$), les quotients ne sont pas constants. La suite n'est donc pas géométrique.
**Étape 3 — Conclure.**
La suite est en fait arithmétique de raison $2$, puisque $u_{n+1}-u_n=2$ pour tout $n$. Une suite arithmétique de raison non nulle n'est pas géométrique. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les premiers termes.**
La suite est définie par $u_n=2\times3^n$, donc
$$u_0=2\times1=2,\qquad u_1=2\times3=6,\qquad u_2=2\times9=18.$$
**Étape 2 — Vérifier A, B et C.**
On a $u_0=2$ : A est vraie. $u_1=6$ : B est vraie. Enfin $\dfrac{u_2}{u_1}=\dfrac{18}{6}=3$ : C est vraie.
**Étape 3 — Réfuter D.**
La suite est géométrique de raison $3$, car $\dfrac{u_{n+1}}{u_n}=3$ pour tout $n$. Elle n'est pas arithmétique : $u_1-u_0=6-2=4$ tandis que $u_2-u_1=18-6=12$, les différences ne sont pas constantes. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=2$ », la proposition B : « $u_1=6$ » et la proposition C : « $\dfrac{u_2}{u_1}=3$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n=n\times2^n$, on obtient
$$u_0=0\times1=0,\quad u_1=1\times2=2,\quad u_2=2\times4=8,\quad u_3=3\times8=24.$$
**Étape 2 — Tester la nature géométrique.**
Les quotients des termes non nuls valent $\dfrac{u_2}{u_1}=\dfrac{8}{2}=4$ et $\dfrac{u_3}{u_2}=\dfrac{24}{8}=3$. Ils ne sont pas égaux, donc la suite n'est pas géométrique. De plus, le quotient $\dfrac{u_1}{u_0}$ n'existe pas puisque $u_0=0$.
**Étape 3 — Tester la nature arithmétique et choisir.**
Les différences valent $u_1-u_0=2$, $u_2-u_1=6$ et $u_3-u_2=16$ : elles ne sont pas constantes, donc la suite n'est pas arithmétique. Une raison doit être un nombre fixe, indépendant de $n$, donc la raison $n$ de la proposition D n'a pas de sens. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « ni arithmétique ni géométrique ».`,
    r`**Étape 1 — Utiliser la définition d'une suite géométrique.**
Pour une suite géométrique de raison $q$, on a $u_{n+1}=q u_n$ pour tout $n\in\mathbb{N}$. En particulier, $u_2=q u_1$.
**Étape 2 — Isoler la raison.**
Comme $u_1=6\ne0$, on peut diviser par $u_1$ :
$$q=\frac{u_2}{u_1}=\frac{-18}{6}=-3.$$
**Étape 3 — Vérifier.**
On contrôle que $u_2=q u_1=(-3)\times6=-18$. La raison de la suite est bien $-3$, ce qui est cohérent avec l'alternance du signe des termes.

> **Conclusion.** La raison de la suite est $q=\boxed{-3}$.`,
    r`**Étape 1 — Écrire le terme général.**
La suite est définie par $u_n=4\times3^n$. C'est une suite géométrique de premier terme $u_0=4$ et de raison $3$. On cherche $n\in\mathbb{N}$ tel que
$$4\times3^n=108.$$
**Étape 2 — Résoudre l'équation.**
En divisant par $4$ :
$$3^n=\frac{108}{4}=27.$$
Or $27=3^3$, donc $3^n=3^3$ et $n=3$.
**Étape 3 — Vérifier.**
Pour $n=3$, on a $u_3=4\times3^3=4\times27=108$. De plus, $u_2=4\times9=36$ et $u_4=4\times81=324$, donc $n=3$ est bien le seul rang qui donne $108$.

> **Conclusion.** L'entier cherché est $n=\boxed{3}$.`,
    r`**Étape 1 — Mettre le terme général sous la forme $c\times q^n$.**
On a
$$u_n=\frac{3^n}{2}=\frac{1}{2}\times3^n.$$
On reconnaît une expression de la forme $c\times q^n$ avec $c=\dfrac{1}{2}$ et $q=3$.
**Étape 2 — Calculer le quotient de deux termes consécutifs.**
$$u_{n+1}=\frac{3^{n+1}}{2}=\frac{3\times3^n}{2}=3u_n.$$
Donc $\dfrac{u_{n+1}}{u_n}=3$ pour tout $n\in\mathbb{N}$. La suite est géométrique de raison $3$.
**Étape 3 — Vérifier et choisir.**
Les premiers termes sont $u_0=\dfrac{1}{2}$, $u_1=\dfrac{3}{2}$ et $u_2=\dfrac{9}{2}$. Les quotients valent $\dfrac{3/2}{1/2}=3$ et $\dfrac{9/2}{3/2}=3$. La proposition A est correcte. La raison $\dfrac{3}{2}$ serait obtenue à tort en divisant la raison par le coefficient $2$, et la suite n'est pas arithmétique.

> **Conclusion.** La bonne réponse est la proposition A : « géométrique de raison $3$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**
La suite est définie par $u_n=5\times\left(\dfrac{2}{3}\right)^n$, donc
$$u_0=5\times1=5,\qquad u_1=5\times\frac{2}{3}=\frac{10}{3}.$$
**Étape 2 — Vérifier A, B et C.**
On a bien $u_0=5$ : A est vraie. De même $u_1=\dfrac{10}{3}$ : B est vraie. Enfin
$$\frac{u_{n+1}}{u_n}=\frac{5\times\left(\frac{2}{3}\right)^{n+1}}{5\times\left(\frac{2}{3}\right)^n}=\frac{2}{3}$$
pour tout $n\in\mathbb{N}$ : C est vraie.
**Étape 3 — Réfuter D.**
La suite est géométrique de raison $q=\dfrac{2}{3}$. Comme $0<q<1$ et $u_0=5>0$, la suite est strictement décroissante : en effet $u_1=\dfrac{10}{3}\approx3{,}33<5=u_0$. Elle n'est donc pas croissante. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=5$ », la proposition B : « $u_1=\dfrac{10}{3}$ » et la proposition C : « $\dfrac{u_{n+1}}{u_n}=\dfrac{2}{3}$ pour tout $n\in\mathbb{N}$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n=(n+1)\times2^n$, on obtient
$$u_0=1\times1=1,\quad u_1=2\times2=4,\quad u_2=3\times4=12,\quad u_3=4\times8=32.$$
**Étape 2 — Tester la nature géométrique.**
Les quotients de termes consécutifs valent $\dfrac{u_1}{u_0}=\dfrac{4}{1}=4$, $\dfrac{u_2}{u_1}=\dfrac{12}{4}=3$ et $\dfrac{u_3}{u_2}=\dfrac{32}{12}=\dfrac{8}{3}$. Ils ne sont pas constants : la suite n'est pas géométrique. Un raison de la forme $n+1$ dépend de $n$ et ne peut pas être une raison.
**Étape 3 — Tester la nature arithmétique et choisir.**
Les différences valent $u_1-u_0=3$, $u_2-u_1=8$ et $u_3-u_2=20$ : elles ne sont pas constantes, donc la suite n'est pas arithmétique. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « ni arithmétique ni géométrique ».`,
    r`**Étape 1 — Reconnaître une suite géométrique.**
Chaque année, le capital est multiplié par $1+\dfrac{5}{100}=1{,}05$. On a donc $c_{n+1}=1{,}05\,c_n$ avec $c_0=1000$ : la suite $(c_n)$ est géométrique de raison $1{,}05$ et
$$c_n=1000\times1{,}05^n.$$
**Étape 2 — Encadrer le seuil.**
Calculons les valeurs autour de $1276$. On a $1{,}05^2=1{,}1025$ et $1{,}05^4=1{,}1025^2=1{,}21550625$, donc
$$c_4=1000\times1{,}21550625\approx1215{,}51<1276.$$
Puis $c_5=c_4\times1{,}05\approx1215{,}51\times1{,}05\approx1276{,}28>1276$.
**Étape 3 — Conclure.**
Comme $c_4<1276$ et $c_5>1276$, le plus petit entier vérifiant $c_n>1276$ est $n=5$. La suite est strictement croissante (raison $1{,}05>1$ et premier terme positif), donc les termes suivants restent supérieurs à $1276$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{5}$.`,
    r`**Étape 1 — Identifier la suite géométrique.**
La suite est définie par $u_n=2\times3^n$. C'est une suite géométrique de premier terme $u_0=2$ et de raison $3$.
**Étape 2 — Exprimer la somme en fonction de $n$.**
La somme $S_n=u_0+u_1+\cdots+u_n$ comporte $n+1$ termes, donc
$$S_n=u_0\times\frac{1-q^{n+1}}{1-q}=2\times\frac{1-3^{n+1}}{1-3}=3^{n+1}-1.$$
**Étape 3 — Résoudre l'équation et vérifier.**
On veut $S_n=242$, soit
$$3^{n+1}-1=242\iff 3^{n+1}=243.$$
Or $243=3^5$, donc $n+1=5$ et $n=4$. Vérification : $2+6+18+54+162=242$. La valeur $n=4$ est bien la solution.

> **Conclusion.** L'entier cherché est $n=\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si le quotient $\dfrac{u_{n+1}}{u_n}$ est constant et égal à $q$, alors $u_{n+1}=q u_n$ pour tout $n$ (les termes sont non nuls), ce qui est la définition d'une suite géométrique de raison $q$. A est vraie. Pour une suite géométrique de raison $q$ et de premier terme $u_0$, une démonstration par récurrence donne $u_n=u_0\times q^n$ pour tout $n\in\mathbb{N}$. B est vraie.
**Étape 2 — Réfuter C.**
Pour $u_n=n^2$, on a $u_0=0$, $u_1=1$ et $u_2=4$. Le quotient $\dfrac{u_2}{u_1}=4$ et le quotient $\dfrac{u_3}{u_2}=\dfrac{9}{4}$ ne sont pas égaux : la suite $(n^2)$ n'est pas géométrique. C est fausse.
**Étape 3 — Vérifier D.**
Pour $u_n=2n+3$, on a
$$u_{n+1}-u_n=\big(2(n+1)+3\big)-(2n+3)=2.$$
La différence est constante et égale à $2$ : la suite est arithmétique de raison $2$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\dfrac{u_{n+1}}{u_n}$ est constant et égal à $q$, alors $(u_n)$ est géométrique de raison $q$. », la proposition B : « Si $(u_n)$ est géométrique de raison $q$, alors $u_n=u_0\times q^n$ pour tout $n\in\mathbb{N}$. » et la proposition D : « La suite définie par $u_n=2n+3$ est arithmétique de raison $2$. ».`,
    r`**Étape 1 — Simplifier le terme général.**
On a
$$u_n=2^n\times3^{n+1}=2^n\times3^n\times3=3\times(2\times3)^n=3\times6^n.$$
On reconnaît une suite géométrique de premier terme $u_0=3$ et de raison $6$.
**Étape 2 — Vérifier par le quotient.**
D'une part,
$$\frac{u_{n+1}}{u_n}=\frac{2^{n+1}\times3^{n+2}}{2^n\times3^{n+1}}=2\times3=6.$$
Le quotient est constant et égal à $6$, donc la raison est $6$.
**Étape 3 — Contrôler sur les premiers termes et choisir.**
On a $u_0=1\times3=3$, $u_1=2\times9=18$ et $u_2=4\times27=108$. Les quotients valent $\dfrac{18}{3}=6$ et $\dfrac{108}{18}=6$, ce qui confirme la raison $6$. La proposition C est correcte ; $5$ est la somme $2+3$, sans rapport avec la raison.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
  ],
  "1re-suites-p5-s0": [
    r`**Étape 1 — Repérer les bornes.**
Dans la somme $\sum_{k=2}^{7} (3k+1)$, l'indice $k$ prend toutes les valeurs entières de $2$ à $7$ inclus.

**Étape 2 — Appliquer la formule du nombre de termes.**
Le nombre de termes vaut $n-p+1$, ici $7-2+1=6$. Les termes sont ceux obtenus pour $k=2,3,4,5,6,7$.

**Étape 3 — Éliminer les autres propositions.**
Les valeurs $5$, $7$ et $8$ ne correspondent pas au décompte correct. Seule la proposition A donne $6$.

> **Conclusion.** La bonne réponse est la proposition A : « $6$ ».`,
    r`**Étape 1 — Développer la somme.**
La somme $\sum_{k=1}^{4} k$ s'écrit $1+2+3+4$.

**Étape 2 — Calculer.**
On additionne les termes : $1+2=3$, puis $3+3=6$, puis $6+4=10$.

**Étape 3 — Conclure et vérifier.**
La somme vaut donc $10$. On peut aussi utiliser la formule de la somme des $n$ premiers entiers avec $n=4$, qui donne $\dfrac{4\times5}{2}=10$. Les deux méthodes donnent le même résultat, ce qui confirme le calcul.

> **Conclusion.** La valeur de la somme est $\boxed{10}$.`,
    r`**Étape 1 — Appliquer la formule du nombre de termes.**
Pour une somme $\sum_{k=p}^{n} u_k$, le nombre de termes est $n-p+1$. Ici $p=3$ et $n=6$.

**Étape 2 — Calculer le nombre de termes.**
On obtient $6-3+1=4$. Les termes sont $2^3$, $2^4$, $2^5$ et $2^6$.

**Étape 3 — Conclure.**
La somme comporte bien $4$ termes, et non $6-3=3$ termes : il ne faut pas oublier le $+1$.

> **Conclusion.** La réponse est « oui » : la somme $\sum_{k=3}^{6} 2^k$ comporte $4$ termes.`,
    r`**Étape 1 — Calculer les sommes A, B et C.**
$\sum_{k=1}^{3} k=1+2+3=6$, donc A convient. $\sum_{k=2}^{3} k=2+3=5$, donc B ne convient pas. $\sum_{k=0}^{2}(k+1)=1+2+3=6$, donc C convient.

**Étape 2 — Calculer la somme D.**
$\sum_{k=1}^{3} 2$ est la somme de trois termes égaux à $2$ : elle vaut $2+2+2=6$. Donc D convient.

**Étape 3 — Conclure.**
Les sommes égales à $6$ sont A, C et D. La somme B vaut $5$ et ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{3} k$ », la proposition C : « $\sum_{k=0}^{2} (k+1)$ » et la proposition D : « $\sum_{k=1}^{3} 2$ ».`,
    r`**Étape 1 — Compter les termes.**
La somme $\sum_{k=1}^{n} 3$ comporte $n$ termes, car l'indice varie de $1$ à $n$ inclus. Chaque terme est égal à la constante $3$.

**Étape 2 — Additionner les termes.**
On additionne donc $n$ fois le nombre $3$ : la somme vaut $3+3+\cdots+3=3n$.

**Étape 3 — Vérifier.**
Pour $n=4$, la somme vaut $3+3+3+3=12$, ce qui correspond à $3\times4=12$. L'expression simplifiée est bien $3n$.

> **Conclusion.** L'expression simplifiée est $\boxed{3n}$.`,
    r`**Étape 1 — Développer la somme.**
Pour $k$ allant de $0$ à $4$, les termes $2k+1$ sont $1$, $3$, $5$, $7$ et $9$.

**Étape 2 — Additionner.**
On calcule $1+3=4$, puis $4+5=9$, puis $9+7=16$, puis $16+9=25$.

**Étape 3 — Éliminer les autres propositions.**
$16$ correspondrait à la somme des quatre premiers termes seulement, $20$ à une erreur de calcul et $9$ au dernier terme. Seule la proposition B donne $25$.

> **Conclusion.** La bonne réponse est la proposition B : « $25$ ».`,
    r`**Étape 1 — Développer la somme.**
La somme $\sum_{k=1}^{5} (k^2-k)$ s'écrit, pour $k=1,2,3,4,5$ : $0+2+6+12+20$.

**Étape 2 — Additionner les termes.**
On obtient $0+2=2$, puis $2+6=8$, puis $8+12=20$, puis $20+20=40$.

**Étape 3 — Vérifier par une autre méthode.**
On peut aussi calculer $\sum k^2-\sum k=55-15=40$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La valeur de la somme est $\boxed{40}$.`,
    r`**Étape 1 — Rappeler le rôle de l'indice.**
Dans une somme, la lettre qui sert d'indice est muette : elle ne désigne que le rang des termes et n'apparaît pas dans le résultat.

**Étape 2 — Comparer les deux écritures.**
$\sum_{k=1}^{n} u_k$ développe $u_1+u_2+\cdots+u_n$. $\sum_{i=1}^{n} u_i$ développe exactement la même liste de termes, avec une autre lettre d'indice.

**Étape 3 — Conclure.**
Les deux sommes sont donc égales pour tout entier $n\geq1$.

> **Conclusion.** La réponse est « oui » : les sommes $\sum_{k=1}^{n} u_k$ et $\sum_{i=1}^{n} u_i$ sont égales.`,
    r`**Étape 1 — Développer chaque écriture.**
$\sum_{k=1}^{4} u_k=u_1+u_2+u_3+u_4$ : A convient. $\sum_{i=1}^{4} u_i=u_1+u_2+u_3+u_4$ : B convient.

**Étape 2 — Réfuter C.**
$\sum_{k=0}^{3} u_k=u_0+u_1+u_2+u_3$. Cette somme contient $u_0$ et non $u_4$ : C ne convient pas en général.

**Étape 3 — Réfuter D.**
$\sum_{k=1}^{3} u_k=u_1+u_2+u_3$ : il manque le terme $u_4$, donc D ne convient pas. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{4} u_k$ » et la proposition B : « $\sum_{i=1}^{4} u_i$ ».`,
    r`**Étape 1 — Compter les termes.**
L'indice $k$ varie de $0$ à $n$ inclus. Le nombre de termes est donc $n-0+1=n+1$.

**Étape 2 — Additionner.**
Chaque terme vaut $1$, et il y a $n+1$ termes. La somme vaut donc $1+1+\cdots+1=n+1$.

**Étape 3 — Vérifier.**
Pour $n=3$, $\sum_{k=0}^{3} 1=1+1+1+1=4$, ce qui correspond à $n+1=4$. L'expression simplifiée est $n+1$.

> **Conclusion.** L'expression simplifiée est $\boxed{n+1}$.`,
    r`**Étape 1 — Écrire les termes.**
La somme $\sum_{k=2}^{5} \dfrac{1}{k}$ vaut $\dfrac{1}{2}+\dfrac{1}{3}+\dfrac{1}{4}+\dfrac{1}{5}$.

**Étape 2 — Réduire au même dénominateur.**
Le dénominateur commun est $60$. On obtient $\dfrac{30}{60}+\dfrac{20}{60}+\dfrac{15}{60}+\dfrac{12}{60}=\dfrac{30+20+15+12}{60}=\dfrac{77}{60}$.

**Étape 3 — Éliminer les autres propositions.**
$\dfrac{13}{12}$ est la somme des trois premiers termes seulement, $\dfrac{17}{12}$ et $\dfrac{5}{4}$ ne correspondent pas au calcul. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{77}{60}$ ».`,
    r`**Étape 1 — Développer la somme.**
L'indice $k$ varie de $-2$ à $2$. Les termes $k^2+1$ sont obtenus pour $k=-2,-1,0,1,2$.

**Étape 2 — Calculer chaque terme.**
On obtient $(-2)^2+1=5$, $(-1)^2+1=2$, $0^2+1=1$, $1^2+1=2$ et $2^2+1=5$.

**Étape 3 — Additionner et vérifier.**
La somme vaut $5+2+1+2+5=15$. Le nombre de termes est $2-(-2)+1=5$, ce qui est cohérent. Les termes se regroupent symétriquement autour de $k=0$, ce qui explique la régularité du calcul.

> **Conclusion.** La valeur de la somme est $\boxed{15}$.`,
    r`**Étape 1 — Appliquer la formule du nombre de termes.**
Pour $\sum_{k=p}^{n} u_k$, le nombre de termes est $n-p+1$. Ici $p=3$ et $n=10$.

**Étape 2 — Calculer.**
On obtient $10-3+1=8$. Les exposants vont de $3$ à $10$ inclus, soit $3,4,5,6,7,8,9,10$.

**Étape 3 — Conclure.**
La somme comporte bien $8$ termes. Une erreur fréquente serait de calculer $10-3=7$ et d'oublier le terme initial.

> **Conclusion.** La réponse est « oui » : la somme $\sum_{k=3}^{10} 2^k$ comporte $8$ termes.`,
    r`**Étape 1 — Vérifier A.**
$\sum_{k=1}^{n} k=1+2+\cdots+n$ et $\sum_{i=1}^{n} i=1+2+\cdots+n$. La lettre d'indice est muette : les deux sommes sont égales. A est vraie.

**Étape 2 — Réfuter B.**
$\sum_{k=0}^{n-1} u_k=u_0+u_1+\cdots+u_{n-1}$, alors que $\sum_{k=1}^{n} u_k=u_1+\cdots+u_n$. Les termes diffèrent en général : B est fausse.

**Étape 3 — Vérifier C et réfuter D.**
L'indice $k$ varie de $1$ à $n$ inclus, donc la somme comporte $n$ termes : C est vraie et D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n} k = \sum_{i=1}^{n} i$ » et la proposition C : « La somme $\sum_{k=1}^{n} u_k$ comporte $n$ termes. ».`,
    r`**Étape 1 — Compter les termes.**
La somme $\sum_{k=1}^{n} \dfrac{1}{2}$ comporte $n$ termes, puisque l'indice varie de $1$ à $n$.

**Étape 2 — Additionner.**
Chaque terme vaut $\dfrac{1}{2}$. La somme vaut donc $\dfrac{1}{2}+\dfrac{1}{2}+\cdots+\dfrac{1}{2}=n\times\dfrac{1}{2}=\dfrac{n}{2}$.

**Étape 3 — Vérifier.**
Pour $n=6$, la somme vaut $6\times\dfrac{1}{2}=3$, ce qui correspond à $\dfrac{6}{2}=3$. L'expression simplifiée est bien $\dfrac{n}{2}$.

> **Conclusion.** L'expression simplifiée est $\boxed{n/2}$.`,
    r`**Étape 1 — Développer la somme.**
Pour $k=0,1,2,3$, les termes $\dfrac{1}{2^k}$ sont $1$, $\dfrac{1}{2}$, $\dfrac{1}{4}$ et $\dfrac{1}{8}$.

**Étape 2 — Réduire au même dénominateur.**
On écrit tout sur $8$ : $1+\dfrac{1}{2}+\dfrac{1}{4}+\dfrac{1}{8}=\dfrac{8}{8}+\dfrac{4}{8}+\dfrac{2}{8}+\dfrac{1}{8}=\dfrac{15}{8}$.

**Étape 3 — Éliminer les autres propositions.**
$\dfrac{7}{4}$ oublie le dernier terme, $\dfrac{31}{16}$ et $2$ ne correspondent pas à la somme. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{15}{8}$ ».`,
    r`**Étape 1 — Développer la somme.**
La somme $\sum_{k=1}^{5} (-1)^k k$ s'écrit $(-1)\times1+1\times2+(-1)\times3+1\times4+(-1)\times5$.

**Étape 2 — Calculer terme par terme.**
On obtient $-1+2-3+4-5$. En regroupant, $-1+2=1$, puis $1-3=-2$, puis $-2+4=2$, puis $2-5=-3$.

**Étape 3 — Conclure.**
La somme vaut $-3$. Le résultat est négatif car les termes négatifs sont les plus nombreux.

> **Conclusion.** La valeur de la somme est $\boxed{-3}$.`,
    r`**Étape 1 — Compter les termes.**
Dans $\sum_{k=0}^{n} q^k$, l'indice $k$ varie de $0$ à $n$ inclus. Le nombre de termes est $n-0+1=n+1$.

**Étape 2 — Comparer avec la question.**
La somme comporte $n+1$ termes (de $q^0$ à $q^n$), et non $n$ termes. Pour $n=1$, elle vaut $q^0+q^1=1+q$, soit $2$ termes.

**Étape 3 — Conclure.**
La somme ne comporte pas $n$ termes.

> **Conclusion.** La réponse est « non » : la somme $\sum_{k=0}^{n} q^k$ comporte $n+1$ termes et non $n$.`,
    r`**Étape 1 — Vérifier A et B.**
A développe exactement la somme : $1^2+1+2^2+1+3^2+1+4^2+1$. A convient. B utilise l'indice muet $j$ au lieu de $k$ : c'est la même somme. B convient.

**Étape 2 — Vérifier C.**
$\sum_{k=1}^{4} (k^2+1)=\sum_{k=1}^{4} k^2+\sum_{k=1}^{4} 1=\sum_{k=1}^{4} k^2+4$. C convient.

**Étape 3 — Réfuter D.**
$\sum_{k=1}^{4} k^2+1$ n'ajoute $1$ qu'une seule fois, alors que la somme initiale ajoute $1$ à chacun des quatre termes. D ne convient pas. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1^2+1+2^2+1+3^2+1+4^2+1$ », la proposition B : « $\sum_{j=1}^{4} (j^2+1)$ » et la proposition C : « $\sum_{k=1}^{4} k^2 + 4$ ».`,
    r`**Étape 1 — Compter les termes.**
Pour $\sum_{k=2}^{n+1} 5$, l'indice varie de $2$ à $n+1$ inclus. Le nombre de termes est $(n+1)-2+1=n$.

**Étape 2 — Additionner.**
La somme comporte donc $n$ termes, tous égaux à $5$. Elle vaut $5+5+\cdots+5=5n$.

**Étape 3 — Vérifier.**
Pour $n=3$, la somme est $\sum_{k=2}^{4} 5=5+5+5=15$, ce qui correspond à $5\times3=15$. L'expression simplifiée est $5n$.

> **Conclusion.** L'expression simplifiée est $\boxed{5n}$.`,
  ],
  "1re-suites-p5-s1": [
    r`**Étape 1 — Appliquer la linéarité.**
Dans la somme $\sum_{k=1}^{n} (2u_k)$, le facteur $2$ est commun à tous les termes. On peut le factoriser devant la somme.

**Étape 2 — Écrire l'égalité.**
On obtient $\sum_{k=1}^{n} (2u_k)=2u_1+2u_2+\cdots+2u_n=2(u_1+u_2+\cdots+u_n)=2\sum_{k=1}^{n} u_k$.

**Étape 3 — Éliminer les autres propositions.**
Les propositions B, C et D ne correspondent pas à cette factorisation. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $2\sum_{k=1}^{n} u_k$ ».`,
    r`**Étape 1 — Factoriser par 3.**
La somme $\sum_{k=1}^{5} 3u_k$ est égale à $3\sum_{k=1}^{5} u_k$, car le facteur $3$ est commun à tous les termes.

**Étape 2 — Remplacer la somme connue.**
On sait que $\sum_{k=1}^{5} u_k=12$. Donc $\sum_{k=1}^{5} 3u_k=3\times12=36$.

**Étape 3 — Vérifier.**
Si par exemple tous les $u_k$ valaient $2{,}4$, leur somme serait $5\times2{,}4=12$ et la somme des $3u_k$ vaudrait $5\times7{,}2=36$. Le résultat est cohérent.

> **Conclusion.** La valeur de la somme est $\boxed{36}$.`,
    r`**Étape 1 — Compter les termes.**
La somme $\sum_{k=1}^{n} c$ comporte $n$ termes, car l'indice $k$ varie de $1$ à $n$ inclus.

**Étape 2 — Additionner les termes constants.**
Chaque terme vaut $c$, donc la somme vaut $c+c+\cdots+c=n\times c=nc$.

**Étape 3 — Conclure.**
L'égalité $\sum_{k=1}^{n} c=nc$ est donc vraie pour tout réel $c$ et tout entier $n\geq1$.

> **Conclusion.** La réponse est « oui » : pour tout réel $c$, on a $\sum_{k=1}^{n} c=nc$.`,
    r`**Étape 1 — Vérifier A et B.**
La somme de deux suites terme à terme se sépare : $\sum(u_k+v_k)=\sum u_k+\sum v_k$. A est vraie. Un facteur constant sort de la somme : $\sum(cu_k)=c\sum u_k$. B est vraie.

**Étape 2 — Réfuter C.**
En général, la somme d'un produit n'est pas le produit des sommes. Par exemple avec $u_k=v_k=1$ et $n=2$, $\sum u_kv_k=2$ alors que $\sum u_k\times\sum v_k=4$. C est fausse.

**Étape 3 — Vérifier D.**
La différence est une combinaison linéaire avec les coefficients $1$ et $-1$ : $\sum(u_k-v_k)=\sum u_k-\sum v_k$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n} (u_k+v_k)=\sum_{k=1}^{n} u_k+\sum_{k=1}^{n} v_k$ », la proposition B : « $\sum_{k=1}^{n} (cu_k)=c\sum_{k=1}^{n} u_k$ » et la proposition D : « $\sum_{k=1}^{n} (u_k-v_k)=\sum_{k=1}^{n} u_k-\sum_{k=1}^{n} v_k$ ».`,
    r`**Étape 1 — Reconnaître une somme constante.**
La somme $\sum_{k=1}^{n} 4$ comporte $n$ termes, tous égaux à $4$.

**Étape 2 — Appliquer la formule.**
On additionne $n$ fois le nombre $4$ : la somme vaut $4n$. On peut aussi écrire $\sum_{k=1}^{n} 4=4\sum_{k=1}^{n} 1=4n$.

**Étape 3 — Vérifier.**
Pour $n=3$, la somme vaut $4+4+4=12$, ce qui correspond à $4\times3=12$. L'expression simplifiée est donc $4n$.

> **Conclusion.** L'expression simplifiée est $\boxed{4n}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
On sépare la somme en utilisant les coefficients $2$ et $-1$ : $\sum_{k=1}^{6} (2u_k-v_k)=2\sum_{k=1}^{6} u_k-\sum_{k=1}^{6} v_k$.

**Étape 2 — Remplacer les valeurs connues.**
On a $\sum_{k=1}^{6} u_k=5$ et $\sum_{k=1}^{6} v_k=7$. Donc la somme vaut $2\times5-7=10-7=3$.

**Étape 3 — Éliminer les autres propositions.**
$17$ correspondrait à $2\times5+7$, $10$ à $2\times5$ seul et $-3$ à une erreur de signe. Seule la proposition C donne $3$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Séparer la somme.**
Par linéarité, $\sum_{k=1}^{4} (3k+2)=3\sum_{k=1}^{4} k+\sum_{k=1}^{4} 2$.

**Étape 2 — Calculer chaque somme.**
On sait que $\sum_{k=1}^{4} k=1+2+3+4=10$. La somme $\sum_{k=1}^{4} 2$ vaut $4\times2=8$.

**Étape 3 — Conclure et vérifier.**
La somme vaut donc $3\times10+8=30+8=38$. On peut vérifier directement terme à terme : pour $k=1,2,3,4$, les termes $3k+2$ valent $5$, $8$, $11$ et $14$, et leur somme vaut bien $38$.

> **Conclusion.** La valeur de la somme est $\boxed{38}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
On sépare la somme : $\sum_{k=1}^{n} (u_k+1)=\sum_{k=1}^{n} u_k+\sum_{k=1}^{n} 1$.

**Étape 2 — Calculer la somme des 1.**
La somme $\sum_{k=1}^{n} 1$ comporte $n$ termes égaux à $1$, donc elle vaut $n$. Ainsi $\sum_{k=1}^{n} (u_k+1)=5+n$.

**Étape 3 — Conclure.**
Puisque $n\geq1$, la somme vaut $5+n$, qui est différent de $5$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « non » : si $\sum_{k=1}^{n} u_k=5$, alors $\sum_{k=1}^{n} (u_k+1)=5+n$, et non $5$.`,
    r`**Étape 1 — Vérifier A.**
$\sum_{k=1}^{n} (u_k+2v_k)=\sum_{k=1}^{n} u_k+2\sum_{k=1}^{n} v_k$ : c'est exactement la propriété de linéarité. A est vraie.

**Étape 2 — Réfuter B.**
La somme d'un produit n'est pas égale au produit des sommes en général. Par exemple avec $u_k=v_k=1$ et $n=2$, on obtient $2$ d'un côté et $4$ de l'autre. B est fausse.

**Étape 3 — Vérifier C et réfuter D.**
$\sum_{k=1}^{n} (u_k-3)=\sum u_k-3n$, car la somme des $n$ termes égaux à $3$ vaut $3n$ : C est vraie. Enfin $\sum 5u_k=5\sum u_k$, sans le $+n$ : D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n} (u_k+2v_k)=\sum_{k=1}^{n} u_k+2\sum_{k=1}^{n} v_k$ » et la proposition C : « $\sum_{k=1}^{n} (u_k-3)=\sum_{k=1}^{n} u_k-3n$ ».`,
    r`**Étape 1 — Séparer la somme.**
Par linéarité, $\sum_{k=1}^{n} (5k+1)=5\sum_{k=1}^{n} k+\sum_{k=1}^{n} 1$.

**Étape 2 — Remplacer par les formules de référence.**
On a $\sum_{k=1}^{n} k=\dfrac{n(n+1)}{2}$ et $\sum_{k=1}^{n} 1=n$. Donc la somme vaut $\dfrac{5n(n+1)}{2}+n$.

**Étape 3 — Réduire au même dénominateur.**
On écrit $\dfrac{5n(n+1)}{2}+n=\dfrac{5n^2+5n+2n}{2}=\dfrac{5n^2+7n}{2}$. Pour $n=2$, on obtient $\dfrac{20+14}{2}=17$, et directement $6+11=17$.

> **Conclusion.** L'expression réduite est $\boxed{(5n^2+7n)/2}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
On sépare la somme : $\sum_{k=1}^{10} (2u_k-3)=2\sum_{k=1}^{10} u_k-3\sum_{k=1}^{10} 1$.

**Étape 2 — Remplacer les valeurs.**
On sait que $\sum_{k=1}^{10} u_k=4$ et que $\sum_{k=1}^{10} 1=10$. La somme vaut donc $2\times4-3\times10=8-30=-22$.

**Étape 3 — Éliminer les autres propositions.**
$8$ correspondrait à $2\times4$ seul, $14$ à $2\times4+6$ et $-14$ à une erreur sur la somme des $3$. Seule la proposition D donne $-22$.

> **Conclusion.** La bonne réponse est la proposition D : « $-22$ ».`,
    r`**Étape 1 — Séparer la somme.**
Par linéarité, $\sum_{k=1}^{5} (k^2-2k+3)=\sum_{k=1}^{5} k^2-2\sum_{k=1}^{5} k+\sum_{k=1}^{5} 3$.

**Étape 2 — Calculer chaque somme.**
On a $\sum_{k=1}^{5} k^2=1+4+9+16+25=55$, $\sum_{k=1}^{5} k=15$ et $\sum_{k=1}^{5} 3=5\times3=15$.

**Étape 3 — Conclure.**
La somme vaut $55-2\times15+15=55-30+15=40$. On peut vérifier directement : $2+3+6+11+18=40$.

> **Conclusion.** La valeur de la somme est $\boxed{40}$.`,
    r`**Étape 1 — Rappeler la linéarité.**
La somme se sépare pour une somme ou une différence de termes, mais pas pour un produit : $\sum (u_kv_k)$ n'est pas égal en général à $\sum u_k\times\sum v_k$.

**Étape 2 — Donner un contre-exemple.**
Prenons $n=2$ et $u_1=u_2=v_1=v_2=1$. Alors $\sum_{k=1}^{2} u_kv_k=1\times1+1\times1=2$, tandis que $\sum u_k\times\sum v_k=2\times2=4$.

**Étape 3 — Conclure.**
Les deux quantités sont différentes sur cet exemple, donc l'égalité n'est pas vraie pour toutes les suites.

> **Conclusion.** La réponse est « non » : en général, $\sum_{k=1}^{n} (u_kv_k)$ n'est pas égal au produit $\left(\sum_{k=1}^{n} u_k\right)\left(\sum_{k=1}^{n} v_k\right)$.`,
    r`**Étape 1 — Vérifier A et B.**
$\sum_{k=1}^{8} (3u_k+1)=3\times6+8=18+8=26$ : A est vraie. $\sum_{k=1}^{8} (u_k-2)=6-8\times2=6-16=-10$ : B est vraie.

**Étape 2 — Vérifier C.**
$\sum_{k=1}^{8} (2u_k)=2\sum_{k=1}^{8} u_k=2\times6=12$ : C est vraie.

**Étape 3 — Réfuter D.**
$\sum_{k=1}^{8} (u_k+5)=6+8\times5=6+40=46$, et non $11$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{8} (3u_k+1)=26$ », la proposition B : « $\sum_{k=1}^{8} (u_k-2)=-10$ » et la proposition C : « $\sum_{k=1}^{8} (2u_k)=12$ ».`,
    r`**Étape 1 — Séparer la somme.**
Par linéarité, $\sum_{k=1}^{n} (4k-1)=4\sum_{k=1}^{n} k-\sum_{k=1}^{n} 1$.

**Étape 2 — Remplacer par les formules.**
On a $\sum_{k=1}^{n} k=\dfrac{n(n+1)}{2}$ et $\sum_{k=1}^{n} 1=n$. La somme vaut donc $4\times\dfrac{n(n+1)}{2}-n=2n(n+1)-n$.

**Étape 3 — Réduire.**
En développant, $2n(n+1)-n=2n^2+2n-n=2n^2+n$. Pour $n=3$, on obtient $18+3=21$, ce qui correspond à $3+7+11=21$.

> **Conclusion.** L'expression réduite est $\boxed{2n^2+n}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
On sépare la somme : $\sum_{k=1}^{n} (2u_k-5)=2\sum_{k=1}^{n} u_k-5\sum_{k=1}^{n} 1$.

**Étape 2 — Remplacer les données.**
On sait que $\sum_{k=1}^{n} u_k=3n+1$ et que $\sum_{k=1}^{n} 1=n$. La somme vaut donc $2(3n+1)-5n$.

**Étape 3 — Réduire et comparer.**
On obtient $6n+2-5n=n+2$. Les autres propositions correspondent à des erreurs de distribution ou à l'oubli du terme constant. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $n+2$ ».`,
    r`**Étape 1 — Écrire la somme.**
La somme $\sum_{k=1}^{10} (2k-1)$ est la somme des dix premiers nombres impairs : $1+3+5+\cdots+19$.

**Étape 2 — Utiliser la linéarité.**
On a $\sum_{k=1}^{10} (2k-1)=2\sum_{k=1}^{10} k-\sum_{k=1}^{10} 1=2\times\dfrac{10\times11}{2}-10$.

**Étape 3 — Calculer.**
On obtient $2\times55-10=110-10=100$. On peut aussi retenir que la somme des $n$ premiers impairs vaut $n^2$, ce qui donne $10^2=100$.

> **Conclusion.** La valeur de la somme est $\boxed{100}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
La somme se sépare avec les coefficients $4$ et $-2$ : $\sum_{k=1}^{n} (4u_k-2v_k)=4\sum_{k=1}^{n} u_k-2\sum_{k=1}^{n} v_k$.

**Étape 2 — Vérifier le coefficient -2.**
Le signe moins et le facteur $2$ portent sur toute la somme des $v_k$. On obtient bien $-2\sum_{k=1}^{n} v_k$, sans terme supplémentaire.

**Étape 3 — Conclure.**
L'égalité est donc vraie pour tout entier $n\geq1$ et toutes suites $(u_k)$ et $(v_k)$.

> **Conclusion.** La réponse est « oui » : on a bien $\sum_{k=1}^{n} (4u_k-2v_k)=4\sum_{k=1}^{n} u_k-2\sum_{k=1}^{n} v_k$.`,
    r`**Étape 1 — Vérifier A.**
On a $\sum_{k=1}^{n} (u_k+u_{k+1})=S_n+\sum_{k=1}^{n} u_{k+1}$. Or $\sum_{k=1}^{n} u_{k+1}=u_2+\cdots+u_{n+1}=S_n-u_1+u_{n+1}$. Donc la somme vaut $2S_n-u_1+u_{n+1}$ : A est vraie.

**Étape 2 — Vérifier B et C.**
$\sum_{k=1}^{n} (3u_k-2)=3S_n-2n$ : B est vraie. $\sum_{k=1}^{n} (-u_k+4)=-S_n+4n$ : C est vraie.

**Étape 3 — Réfuter D.**
La somme des carrés n'est pas le carré de la somme. Avec $u_1=u_2=1$ et $n=2$, $\sum u_k^2=2$ alors que $S_n^2=4$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n} (u_k+u_{k+1})=2S_n-u_1+u_{n+1}$ », la proposition B : « $\sum_{k=1}^{n} (3u_k-2)=3S_n-2n$ » et la proposition C : « $\sum_{k=1}^{n} (-u_k+4)=-S_n+4n$ ».`,
    r`**Étape 1 — Calculer la première somme.**
On a $\sum_{k=1}^{n} (6k+2)=6\sum_{k=1}^{n} k+2n=6\times\dfrac{n(n+1)}{2}+2n=3n^2+3n+2n=3n^2+5n$.

**Étape 2 — Calculer la seconde somme.**
On a $\sum_{k=1}^{n} (2k+1)=2\times\dfrac{n(n+1)}{2}+n=n^2+n+n=n^2+2n$. En multipliant par $2$, on obtient $2n^2+4n$.

**Étape 3 — Soustraire.**
La différence vaut $(3n^2+5n)-(2n^2+4n)=n^2+n$. Pour $n=2$, on obtient $n^2+n=6$. Directement, $6k+2$ vaut $8$ puis $14$, de somme $22$, tandis que $2(3+5)=16$, d'où $22-16=6$, ce qui confirme le résultat.

> **Conclusion.** L'expression simplifiée est $\boxed{n^2+n}$.`,
  ],
  "1re-suites-p5-s2": [
    r`**Étape 1 — Reconnaître la somme des entiers.**
La somme $\sum_{k=1}^{10} k$ vaut $1+2+\cdots+10$. C'est la somme des $10$ premiers termes d'une suite arithmétique de raison $1$.

**Étape 2 — Appliquer la formule.**
On utilise $\sum_{k=1}^{n} k=\dfrac{n(n+1)}{2}$ avec $n=10$. On obtient $\dfrac{10\times11}{2}=55$.

**Étape 3 — Éliminer les autres propositions.**
$45$ est la somme de $1$ à $9$, $50$ et $100$ ne correspondent pas au calcul. Seule la proposition B donne $55$.

> **Conclusion.** La bonne réponse est la proposition B : « $55$ ».`,
    r`**Étape 1 — Identifier la formule.**
La somme $\sum_{k=1}^{6} k$ est la somme des $6$ premiers entiers. La formule de référence est $\sum_{k=1}^{n} k=\dfrac{n(n+1)}{2}$.

**Étape 2 — Remplacer n par 6.**
On calcule $\dfrac{6\times7}{2}=\dfrac{42}{2}=21$.

**Étape 3 — Vérifier.**
En développant, $1+2+3+4+5+6=21$. Le résultat est cohérent avec la formule. On peut aussi regrouper les termes deux à deux : $1+6=7$, $2+5=7$ et $3+4=7$, ce qui donne $3\times7=21$.

> **Conclusion.** La valeur de la somme est $\boxed{21}$.`,
    r`**Étape 1 — Compter les termes.**
La somme $\sum_{k=0}^{n} q^k$ comporte $n+1$ termes : $q^0,q^1,\ldots,q^n$.

**Étape 2 — Appliquer la formule géométrique.**
Pour $q\neq1$, la somme de $N$ termes géométriques de premier terme $1$ et de raison $q$ vaut $\dfrac{1-q^N}{1-q}$. Ici $N=n+1$, donc la somme vaut $\dfrac{1-q^{n+1}}{1-q}$.

**Étape 3 — Conclure.**
La formule proposée avec $q^n$ au numérateur est donc fausse : elle omet un terme.

> **Conclusion.** La réponse est « non » : on a $\sum_{k=0}^{n} q^k=\dfrac{1-q^{n+1}}{1-q}$ et non $\dfrac{1-q^n}{1-q}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\sum_{k=1}^{n} k=\dfrac{n(n+1)}{2}$ est la somme des entiers : A est vraie. $\sum_{k=1}^{n} k^2=\dfrac{n(n+1)(2n+1)}{6}$ est la formule des carrés : B est vraie.

**Étape 2 — Réfuter C.**
La somme $\sum_{k=0}^{n} q^k$ comporte $n+1$ termes, donc son numérateur est $1-q^{n+1}$ et non $1-q^n$. C est fausse.

**Étape 3 — Vérifier D.**
La somme $\sum_{k=0}^{n-1} q^k$ comporte exactement $n$ termes, de $q^0$ à $q^{n-1}$. Sa valeur est $\dfrac{1-q^n}{1-q}$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n} k=\dfrac{n(n+1)}{2}$ », la proposition B : « $\sum_{k=1}^{n} k^2=\dfrac{n(n+1)(2n+1)}{6}$ » et la proposition D : « $\sum_{k=0}^{n-1} q^k=\dfrac{1-q^n}{1-q}$ ».`,
    r`**Étape 1 — Rappeler la formule.**
La somme des $n$ premiers entiers est $\sum_{k=1}^{n} k=\dfrac{n(n+1)}{2}$.

**Étape 2 — Vérifier sur un exemple.**
Pour $n=4$, la formule donne $\dfrac{4\times5}{2}=10$, et la somme directe $1+2+3+4=10$. Pour $n=5$, elle donne $\dfrac{5\times6}{2}=15$, ce qui correspond à $1+2+3+4+5=15$.

**Étape 3 — Conclure.**
L'expression simplifiée de $\sum_{k=1}^{n} k$ est donc $\dfrac{n(n+1)}{2}$ pour tout entier $n\geq1$.

> **Conclusion.** L'expression simplifiée est $\boxed{n(n+1)/2}$.`,
    r`**Étape 1 — Identifier une somme géométrique.**
La somme $\sum_{k=0}^{5} 2^k$ vaut $1+2+4+8+16+32$. C'est la somme de $6$ termes de raison $2$ et de premier terme $1$.

**Étape 2 — Appliquer la formule.**
On utilise $\sum_{k=0}^{n} q^k=\dfrac{1-q^{n+1}}{1-q}$ avec $q=2$ et $n=5$ : on obtient $\dfrac{1-2^6}{1-2}=\dfrac{1-64}{-1}=63$.

**Étape 3 — Éliminer les autres propositions.**
$31$ correspondrait à la somme jusqu'à $2^4$, $32$ au seul terme $2^5$ et $64$ à $2^6$. Seule la proposition C donne $63$.

> **Conclusion.** La bonne réponse est la proposition C : « $63$ ».`,
    r`**Étape 1 — Développer la somme.**
La somme $\sum_{k=1}^{4} k^2$ s'écrit $1^2+2^2+3^2+4^2=1+4+9+16$.

**Étape 2 — Calculer.**
On additionne : $1+4=5$, puis $5+9=14$, puis $14+16=30$.

**Étape 3 — Vérifier avec la formule.**
La formule $\dfrac{n(n+1)(2n+1)}{6}$ pour $n=4$ donne $\dfrac{4\times5\times9}{6}=30$. Les deux méthodes concordent. Ce contrôle est utile pour mémoriser la formule des carrés et repérer une erreur de calcul.

> **Conclusion.** La valeur de la somme est $\boxed{30}$.`,
    r`**Étape 1 — Compter les termes.**
Dans $\sum_{k=0}^{n-1} q^k$, l'indice $k$ varie de $0$ à $n-1$ inclus. Le nombre de termes est $(n-1)-0+1=n$.

**Étape 2 — Vérifier sur un exemple.**
Pour $n=3$, la somme $\sum_{k=0}^{2} q^k=q^0+q^1+q^2$ comporte $3$ termes, ce qui correspond bien à $n=3$.

**Étape 3 — Conclure.**
La somme comporte bien $n$ termes, et non $n-1$.

> **Conclusion.** La réponse est « oui » : la somme $\sum_{k=0}^{n-1} q^k$ comporte $n$ termes.`,
    r`**Étape 1 — Calculer A et B.**
$\sum_{k=1}^{10} k=\dfrac{10\times11}{2}=55$ : A convient. $\sum_{k=1}^{9} k+10=\dfrac{9\times10}{2}+10=45+10=55$ : B convient.

**Étape 2 — Calculer C.**
$\sum_{k=1}^{5} k^2=\dfrac{5\times6\times11}{6}=55$ : C convient.

**Étape 3 — Réfuter D.**
$\sum_{k=1}^{6} k^2=\dfrac{6\times7\times13}{6}=91$, et non $55$ : D ne convient pas. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{10} k$ », la proposition B : « $\sum_{k=1}^{9} k+10$ » et la proposition C : « $\sum_{k=1}^{5} k^2$ ».`,
    r`**Étape 1 — Rappeler la formule des carrés.**
La somme des carrés des $n$ premiers entiers est $\sum_{k=1}^{n} k^2=\dfrac{n(n+1)(2n+1)}{6}$.

**Étape 2 — Vérifier sur un exemple.**
Pour $n=3$, la formule donne $\dfrac{3\times4\times7}{6}=14$, ce qui correspond à $1^2+2^2+3^2=1+4+9=14$. Pour $n=4$, elle donne $30$.

**Étape 3 — Conclure.**
L'expression simplifiée de $\sum_{k=1}^{n} k^2$ est donc $\dfrac{n(n+1)(2n+1)}{6}$ pour tout $n\geq1$.

> **Conclusion.** L'expression simplifiée est $\boxed{n(n+1)(2n+1)/6}$.`,
    r`**Étape 1 — Écrire les termes.**
La somme $\sum_{k=3}^{8} 2^k$ vaut $2^3+2^4+2^5+2^6+2^7+2^8$, soit $8+16+32+64+128+256$.

**Étape 2 — Additionner.**
On calcule $8+16=24$, puis $24+32=56$, puis $56+64=120$, puis $120+128=248$, puis $248+256=504$.

**Étape 3 — Vérifier par la formule géométrique.**
Il y a $8-3+1=6$ termes, de premier terme $8$ et de raison $2$. La somme vaut $8\times\dfrac{1-2^6}{1-2}=8\times63=504$. Seule la proposition A donne $504$.

> **Conclusion.** La bonne réponse est la proposition A : « $504$ ».`,
    r`**Étape 1 — Utiliser la formule des carrés.**
On sait que $\sum_{k=1}^{n} k^2=\dfrac{n(n+1)(2n+1)}{6}$. Pour $n=7$, on obtient $\dfrac{7\times8\times15}{6}=140$.

**Étape 2 — Retrancher les termes manquants.**
La somme demandée commence à $k=3$. Il faut donc retirer $1^2+2^2=1+4=5$ de la somme de $1$ à $7$.

**Étape 3 — Conclure.**
On obtient $140-5=135$. Directement, $9+16+25+36+49=135$, ce qui confirme le résultat.

> **Conclusion.** La valeur de la somme est $\boxed{135}$.`,
    r`**Étape 1 — Séparer les deux sommes.**
On a $\sum_{k=1}^{10} (k^2+k)=\sum_{k=1}^{10} k^2+\sum_{k=1}^{10} k$.

**Étape 2 — Calculer chaque somme.**
$\sum_{k=1}^{10} k^2=\dfrac{10\times11\times21}{6}=385$ et $\sum_{k=1}^{10} k=\dfrac{10\times11}{2}=55$.

**Étape 3 — Additionner.**
On obtient $385+55=440$. L'égalité proposée est donc vraie.

> **Conclusion.** La réponse est « oui » : on a bien $\sum_{k=1}^{10} (k^2+k)=385+55=440$.`,
    r`**Étape 1 — Vérifier A et B.**
$\sum_{k=1}^{4} 3^k$ est une somme géométrique de $4$ termes, de premier terme $3$ et de raison $3$ : elle vaut $3\times\dfrac{1-3^4}{1-3}=3\times40=120$. A est vraie. Pour $k$ de $0$ à $3$, $\sum_{k=0}^{3} 2^k=\dfrac{1-2^4}{1-2}=15$. B est vraie.

**Étape 2 — Vérifier C.**
$\sum_{k=1}^{3} k^2=\dfrac{3\times4\times7}{6}=14$, ce qui correspond à $1+4+9=14$. C est vraie.

**Étape 3 — Réfuter D.**
$\sum_{k=1}^{4} k=1+2+3+4=10$, et non $12$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{4} 3^k=3\times\dfrac{1-3^4}{1-3}$ », la proposition B : « $\sum_{k=0}^{3} 2^k=\dfrac{1-2^4}{1-2}$ » et la proposition C : « $\sum_{k=1}^{3} k^2=\dfrac{3\times4\times7}{6}$ ».`,
    r`**Étape 1 — Séparer la somme.**
Par linéarité, $\sum_{k=1}^{n} (2k+1)=2\sum_{k=1}^{n} k+\sum_{k=1}^{n} 1$.

**Étape 2 — Appliquer les formules.**
On a $\sum_{k=1}^{n} k=\dfrac{n(n+1)}{2}$ et $\sum_{k=1}^{n} 1=n$. La somme vaut donc $2\times\dfrac{n(n+1)}{2}+n=n(n+1)+n$.

**Étape 3 — Réduire.**
On développe : $n(n+1)+n=n^2+n+n=n^2+2n$. Pour $n=3$, on obtient $9+6=15$, ce qui correspond à $3+5+7=15$.

> **Conclusion.** L'expression simplifiée est $\boxed{n^2+2n}$.`,
    r`**Étape 1 — Développer la somme.**
La somme $\sum_{k=0}^{3} 3^k$ vaut $3^0+3^1+3^2+3^3=1+3+9+27$.

**Étape 2 — Calculer.**
On additionne : $1+3=4$, puis $4+9=13$, puis $13+27=40$.

**Étape 3 — Vérifier par la formule.**
C'est une somme de $4$ termes de raison $3$ et de premier terme $1$ : $\dfrac{1-3^4}{1-3}=\dfrac{1-81}{-2}=40$. Les propositions A, B et C donnent respectivement $120$, $81$ et $27$. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $40$ ».`,
    r`**Étape 1 — Écrire les termes.**
Pour $k$ de $5$ à $12$, les termes $2k-1$ sont $9,11,13,15,17,19,21,23$. Il y a $12-5+1=8$ termes.

**Étape 2 — Utiliser la somme d'une suite arithmétique.**
La somme vaut $\text{nombre de termes}\times\dfrac{\text{premier terme}+\text{dernier terme}}{2}=8\times\dfrac{9+23}{2}$.

**Étape 3 — Calculer.**
On obtient $8\times\dfrac{32}{2}=8\times16=128$. On peut aussi utiliser la somme des impairs de $1$ à $23$ moins celle de $1$ à $7$.

> **Conclusion.** La valeur de la somme est $\boxed{128}$.`,
    r`**Étape 1 — Écrire la formule connue.**
Pour $q\neq1$, on sait que $\sum_{k=0}^{n} q^k=\dfrac{1-q^{n+1}}{1-q}$.

**Étape 2 — Transformer l'écriture.**
On multiplie le numérateur et le dénominateur par $-1$ : $\dfrac{1-q^{n+1}}{1-q}=\dfrac{-(1-q^{n+1})}{-(1-q)}=\dfrac{q^{n+1}-1}{q-1}$.

**Étape 3 — Conclure.**
Les deux écritures sont donc égales pour $q\neq1$ et tout $n\geq1$. L'égalité proposée est vraie.

> **Conclusion.** La réponse est « oui » : on a bien $\sum_{k=0}^{n} q^k=\dfrac{q^{n+1}-1}{q-1}$ pour $q\neq1$.`,
    r`**Étape 1 — Vérifier A et B.**
En séparant, $\sum_{k=1}^{n} (k^2+k)=\dfrac{n(n+1)(2n+1)}{6}+\dfrac{n(n+1)}{2}=\dfrac{n(n+1)(2n+1+3)}{6}=\dfrac{n(n+1)(n+2)}{3}$. A est vraie. De plus $\sum_{k=1}^{n}(2k-1)=2\times\dfrac{n(n+1)}{2}-n=n^2$. B est vraie.

**Étape 2 — Vérifier C.**
$\sum_{k=0}^{n} 2^k=\dfrac{1-2^{n+1}}{1-2}=2^{n+1}-1$. C est vraie.

**Étape 3 — Réfuter D.**
Pour $n=2$, $\sum_{k=1}^{2} k^2=5$ alors que $\dfrac{2\times3^2}{2}=9$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n} (k^2+k)=\dfrac{n(n+1)(n+2)}{3}$ », la proposition B : « $\sum_{k=1}^{n} (2k-1)=n^2$ » et la proposition C : « $\sum_{k=0}^{n} 2^k=2^{n+1}-1$ ».`,
    r`**Étape 1 — Reconnaître un carré.**
On remarque que $k^2-2k+1=(k-1)^2$. La somme devient $\sum_{k=1}^{n} (k-1)^2$.

**Étape 2 — Changer d'indice.**
En posant $j=k-1$, lorsque $k$ varie de $1$ à $n$, $j$ varie de $0$ à $n-1$. Donc la somme vaut $\sum_{j=0}^{n-1} j^2$, soit $0^2+1^2+\cdots+(n-1)^2$.

**Étape 3 — Appliquer la formule des carrés.**
La somme des carrés de $1$ à $n-1$ vaut $\dfrac{(n-1)n(2(n-1)+1)}{6}=\dfrac{n(n-1)(2n-1)}{6}$. Pour $n=3$, on obtient $5$, ce qui correspond à $0+1+4=5$.

> **Conclusion.** L'expression simplifiée est $\boxed{n(n-1)(2n-1)/6}$.`,
  ],
  "1re-suites-p5-s3": [
    r`**Étape 1 — Développer la somme.**
La somme $\sum_{k=1}^{n} (v_{k+1}-v_k)$ s'écrit $(v_2-v_1)+(v_3-v_2)+\cdots+(v_{n+1}-v_n)$.

**Étape 2 — Simplifier par télescopage.**
Les termes intermédiaires s'annulent deux à deux : $v_2$ apparaît avec $+$ et $-$ ; de même $v_3,\ldots,v_n$. Il reste le premier terme $-v_1$ et le dernier terme $v_{n+1}$.

**Étape 3 — Conclure.**
La somme vaut donc $v_{n+1}-v_1$. Les autres propositions ne correspondent pas à cette simplification. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $v_{n+1}-v_1$ ».`,
    r`**Étape 1 — Écrire les premiers termes.**
Pour $k=1,2,3,4$, la somme vaut $\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\left(\dfrac13-\dfrac14\right)+\left(\dfrac14-\dfrac15\right)$.

**Étape 2 — Télescoper.**
Les termes $-\dfrac12$ et $+\dfrac12$ s'annulent, puis $-\dfrac13$ et $+\dfrac13$, puis $-\dfrac14$ et $+\dfrac14$. Il reste $1-\dfrac15=\dfrac45$.

**Étape 3 — Donner la valeur décimale.**
On a $\dfrac45=\dfrac{8}{10}=0{,}8$. La somme vaut donc $0{,}8$.

> **Conclusion.** La valeur de la somme est $\boxed{0.8}$.`,
    r`**Étape 1 — Utiliser la décomposition.**
On écrit $\dfrac{1}{k}-\dfrac{1}{k+1}$. En développant la somme, on obtient $\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\cdots+\left(\dfrac1n-\dfrac{1}{n+1}\right)$.

**Étape 2 — Simplifier.**
Les termes se simplifient deux à deux : il reste le premier terme $1$ et le dernier terme $-\dfrac{1}{n+1}$. La somme vaut donc $1-\dfrac{1}{n+1}$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour tout entier $n\geq1$.

> **Conclusion.** La réponse est « oui » : on a $\sum_{k=1}^{n}\left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)=1-\dfrac{1}{n+1}$.`,
    r`**Étape 1 — Vérifier A.**
En développant, $\sum_{k=1}^{n}(v_{k+1}-v_k)=(v_2-v_1)+\cdots+(v_{n+1}-v_n)$. Les termes intermédiaires s'annulent : il reste $v_{n+1}-v_1$. A est vraie.

**Étape 2 — Réfuter B et D.**
La somme fait apparaître $v_1$ et $v_{n+1}$, mais pas $v_0$ ni seulement $v_n$. B et D sont fausses.

**Étape 3 — Vérifier C.**
C est simplement le développement de la somme, terme par terme : $(v_2-v_1)+(v_3-v_2)+\cdots+(v_{n+1}-v_n)$. C est vraie. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $v_{n+1}-v_1$ » et la proposition C : « $(v_2-v_1)+(v_3-v_2)+\cdots+(v_{n+1}-v_n)$ ».`,
    r`**Étape 1 — Décomposer en fractions simples.**
On remarque que $\dfrac{1}{k(k+1)}=\dfrac{1}{k}-\dfrac{1}{k+1}$, car $\dfrac{1}{k}-\dfrac{1}{k+1}=\dfrac{k+1-k}{k(k+1)}$.

**Étape 2 — Télescoper la somme.**
La somme devient $\sum_{k=1}^{n}\left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)$. En développant, les termes s'annulent deux à deux et il reste $1-\dfrac{1}{n+1}$.

**Étape 3 — Réduire.**
On obtient $1-\dfrac{1}{n+1}=\dfrac{n+1-1}{n+1}=\dfrac{n}{n+1}$. Pour $n=4$, cela donne $\dfrac45=0{,}8$, ce qui correspond à la somme directe.

> **Conclusion.** L'expression simplifiée est $\boxed{n/(n+1)}$.`,
    r`**Étape 1 — Développer la somme.**
La somme $\sum_{k=1}^{3} k\,2^k$ vaut $1\times2^1+2\times2^2+3\times2^3$.

**Étape 2 — Calculer chaque terme.**
On obtient $1\times2=2$, $2\times4=8$ et $3\times8=24$. La somme vaut donc $2+8+24=34$.

**Étape 3 — Éliminer les autres propositions.**
$24$ est seulement le dernier terme, $30$ et $42$ ne correspondent pas au calcul. Seule la proposition C donne $34$.

> **Conclusion.** La bonne réponse est la proposition C : « $34$ ».`,
    r`**Étape 1 — Reconnaître un télescopage.**
La somme $\sum_{k=1}^{5} ((k+1)^2-k^2)$ est de la forme $\sum_{k=1}^{5}(v_{k+1}-v_k)$ avec $v_k=k^2$.

**Étape 2 — Appliquer la formule.**
La somme vaut $v_{6}-v_1=6^2-1^2=36-1=35$.

**Étape 3 — Vérifier.**
En développant, les termes sont $3$, $5$, $7$, $9$ et $11$, dont la somme vaut $35$. Le résultat est cohérent : le télescopage évite d'additionner séparément tous les termes et limite les erreurs de calcul.

> **Conclusion.** La valeur de la somme est $\boxed{35}$.`,
    r`**Étape 1 — Développer la somme.**
La somme $\sum_{k=1}^{n}(v_k-v_{k+1})$ s'écrit $(v_1-v_2)+(v_2-v_3)+\cdots+(v_n-v_{n+1})$.

**Étape 2 — Simplifier.**
Les termes intermédiaires s'annulent : il reste $v_1-v_{n+1}$. Ce n'est pas $v_{n+1}-v_1$, mais son opposé.

**Étape 3 — Conclure.**
L'égalité proposée est donc fausse en général.

> **Conclusion.** La réponse est « non » : on a $\sum_{k=1}^{n}(v_k-v_{k+1})=v_1-v_{n+1}$ et non $v_{n+1}-v_1$.`,
    r`**Étape 1 — Vérifier A et C.**
A est la formule du télescopage : $\sum_{k=1}^{n}(v_{k+1}-v_k)=v_{n+1}-v_1$. A est vraie. C est la même formule avec l'ordre opposé : $\sum_{k=1}^{n}(v_k-v_{k+1})=v_1-v_{n+1}$. C est vraie.

**Étape 2 — Vérifier B.**
On décompose $\dfrac{1}{k(k+1)}=\dfrac{1}{k}-\dfrac{1}{k+1}$. La somme vaut alors $1-\dfrac{1}{n+1}=\dfrac{n}{n+1}$. B est vraie.

**Étape 3 — Réfuter D.**
La somme télescopique vaut $v_{n+1}-v_1$ et non $v_{n+1}-v_n$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n}(v_{k+1}-v_k)=v_{n+1}-v_1$ », la proposition B : « $\sum_{k=1}^{n}\left(\dfrac1{k(k+1)}\right)=\dfrac{n}{n+1}$ » et la proposition C : « $\sum_{k=1}^{n}(v_k-v_{k+1})=v_1-v_{n+1}$ ».`,
    r`**Étape 1 — Regrouper terme à terme.**
On peut réunir les deux sommes sous un même signe : $\sum_{k=1}^{n}(3k+1)-\sum_{k=1}^{n}(3k-2)=\sum_{k=1}^{n}\left((3k+1)-(3k-2)\right)$.

**Étape 2 — Simplifier le terme général.**
Pour chaque $k$, $(3k+1)-(3k-2)=3k+1-3k+2=3$. La somme vaut donc $3+3+\cdots+3$, avec $n$ termes.

**Étape 3 — Conclure.**
On obtient $3n$. Pour $n=2$, la différence vaut $(4+7)-(1+4)=11-5=6$, ce qui correspond à $3\times2=6$.

> **Conclusion.** L'expression simplifiée est $\boxed{3n}$.`,
    r`**Étape 1 — Développer la somme.**
La somme $\sum_{k=1}^{4} k\,3^k$ vaut $1\times3+2\times9+3\times27+4\times81$.

**Étape 2 — Calculer chaque terme.**
On obtient $3$, $18$, $81$ et $324$. Leur somme vaut $3+18+81+324=426$.

**Étape 3 — Éliminer les autres propositions.**
$405$ correspondrait à une erreur sur le dernier terme, $360$ à $120\times3$ et $486$ à un autre calcul. Seule la proposition B donne $426$.

> **Conclusion.** La bonne réponse est la proposition B : « $426$ ».`,
    r`**Étape 1 — Reconnaître un télescopage.**
La somme $\sum_{k=1}^{5} ((k+2)^2-(k+1)^2)$ est de la forme $\sum_{k=1}^{5}(w_{k+1}-w_k)$ avec $w_k=(k+1)^2$.

**Étape 2 — Appliquer la formule.**
La somme vaut $w_6-w_1=(6+1)^2-(1+1)^2=7^2-2^2=49-4=45$.

**Étape 3 — Vérifier.**
Les termes sont $3^2-2^2=5$, $4^2-3^2=7$, $9$, $11$ et $13$. Leur somme vaut $5+7+9+11+13=45$. Le résultat est cohérent.

> **Conclusion.** La valeur de la somme est $\boxed{45}$.`,
    r`**Étape 1 — Calculer la somme.**
En développant, $\sum_{k=1}^{n}\left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)=1-\dfrac{1}{n+1}$ : les termes intermédiaires s'annulent.

**Étape 2 — Comparer avec la proposition.**
La valeur obtenue est $1-\dfrac{1}{n+1}=\dfrac{n}{n+1}$, et non $\dfrac{1}{n+1}$. Pour $n=1$, la somme vaut $\dfrac12$ alors que $\dfrac{1}{n+1}=\dfrac12$ ; pour $n=2$, elle vaut $\dfrac23$ alors que $\dfrac13$ est proposé.

**Étape 3 — Conclure.**
Prenant $n=2$, les deux expressions sont différentes : l'égalité est fausse.

> **Conclusion.** La réponse est « non » : la somme vaut $1-\dfrac{1}{n+1}=\dfrac{n}{n+1}$ et non $\dfrac{1}{n+1}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\sum_{k=1}^{n}(2^{k+1}-2^k)=2^{n+1}-2^1=2^{n+1}-2$ : A est vraie. En développant $\sum_{k=1}^{n}\left(\dfrac{1}{k+1}-\dfrac{1}{k}\right)$, il reste $\dfrac{1}{n+1}-1$ : B est vraie.

**Étape 2 — Réfuter C.**
$\sum_{k=1}^{n}((k+1)^2-k^2)=(n+1)^2-1=n^2+2n$, et non $n^2$. C est fausse.

**Étape 3 — Vérifier D.**
$\sum_{k=1}^{n}(v_k-v_{k+1})=(v_1-v_2)+\cdots+(v_n-v_{n+1})=v_1-v_{n+1}$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n}(2^{k+1}-2^k)=2^{n+1}-2$ », la proposition B : « $\sum_{k=1}^{n}\left(\dfrac{1}{k+1}-\dfrac{1}{k}\right)=\dfrac{1}{n+1}-1$ » et la proposition D : « $\sum_{k=1}^{n}(v_k-v_{k+1})=v_1-v_{n+1}$ ».`,
    r`**Étape 1 — Reconnaître le télescopage.**
La somme $\sum_{k=1}^{n}((k+1)^2-k^2)$ est de la forme $\sum_{k=1}^{n}(v_{k+1}-v_k)$ avec $v_k=k^2$.

**Étape 2 — Appliquer la formule.**
Elle vaut $v_{n+1}-v_1=(n+1)^2-1^2=n^2+2n+1-1=n^2+2n$.

**Étape 3 — Vérifier.**
Pour $n=3$, on obtient $9+6=15$, ce qui correspond à $(2^2-1^2)+(3^2-2^2)+(4^2-3^2)=3+5+7=15$. L'expression simplifiée est $n^2+2n$.

> **Conclusion.** L'expression simplifiée est $\boxed{n^2+2n}$.`,
    r`**Étape 1 — Développer les premiers termes.**
La somme vaut $\left(1-\dfrac13\right)+\left(\dfrac13-\dfrac15\right)+\left(\dfrac15-\dfrac17\right)+\left(\dfrac17-\dfrac19\right)$.

**Étape 2 — Télescoper.**
Les termes $-\dfrac13$ et $+\dfrac13$ s'annulent, puis $-\dfrac15$ et $+\dfrac15$, puis $-\dfrac17$ et $+\dfrac17$. Il reste $1-\dfrac19=\dfrac89$.

**Étape 3 — Éliminer les autres propositions.**
$\dfrac79$ correspondrait à l'oubli d'un terme, $\dfrac19$ au dernier terme et $\dfrac49$ à une erreur de calcul. Seule la proposition D donne $\dfrac89$.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{8}{9}$ ».`,
    r`**Étape 1 — Écrire la somme.**
On a $S=\sum_{k=1}^{5} k\,2^k=1\times2+2\times4+3\times8+4\times16+5\times32$.

**Étape 2 — Calculer directement.**
Les termes valent $2$, $8$, $24$, $64$ et $160$. Leur somme vaut $2+8+24+64+160=258$.

**Étape 3 — Vérifier par la somme décalée.**
On peut aussi utiliser la formule $\sum_{k=1}^{n} k\,2^k=(n-1)2^{n+1}+2$, obtenue en calculant $S-2S$. Pour $n=5$, elle donne $4\times64+2=256+2=258$. Les deux méthodes concordent.

> **Conclusion.** La valeur de la somme est $\boxed{258}$.`,
    r`**Étape 1 — Poser S et calculer qS.**
Soit $S=\sum_{k=1}^{n} k\,q^k=q+2q^2+\cdots+nq^n$. Alors $qS=q^2+2q^3+\cdots+nq^{n+1}$.

**Étape 2 — Soustraire les deux égalités.**
On calcule $S-qS=(1-q)S$. Les termes de $q^2$ à $q^n$ se regroupent : $(1-q)S=q+q^2+\cdots+q^n-nq^{n+1}$.

**Étape 3 — Conclure.**
La différence $S-qS$ fait apparaître une somme géométrique et un dernier terme en $nq^{n+1}$. C'est bien le principe de la somme décalée.

> **Conclusion.** La réponse est « oui » : pour calculer $S=\sum_{k=1}^{n} k\,q^k$, on forme $S-qS$ afin de se ramener à une somme géométrique.`,
    r`**Étape 1 — Vérifier A et B.**
En posant $S=\sum_{k=1}^{n} k\,q^k$, le calcul de $S-qS$ donne $(1-q)S=q+q^2+\cdots+q^n-nq^{n+1}$. A est vraie. Le télescopage donne $\sum_{k=1}^{n}(v_{k+1}-v_k)=v_{n+1}-v_1$. B est vraie.

**Étape 2 — Vérifier C.**
En développant $\sum_{k=1}^{n}\left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)$, les termes s'annulent et il reste $1-\dfrac{1}{n+1}$. C est vraie.

**Étape 3 — Réfuter D.**
Pour $q=2$ et $n=2$, $\sum_{k=1}^{2} k\,2^k=2+8=10$, alors que $\dfrac{2-2^3}{(1-2)^2}=\dfrac{-6}{1}=-6$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $S=\sum_{k=1}^{n} k\,q^k$, on a $(1-q)S=q+q^2+\cdots+q^n-nq^{n+1}$. », la proposition B : « $\sum_{k=1}^{n}(v_{k+1}-v_k)=v_{n+1}-v_1$ pour toute suite $(v_k)$. » et la proposition C : « $\sum_{k=1}^{n}\left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)=1-\dfrac{1}{n+1}$. ».`,
    r`**Étape 1 — Reconnaître le télescopage.**
La somme $\sum_{k=1}^{n}((k+2)^2-(k+1)^2)$ est de la forme $\sum_{k=1}^{n}(w_{k+1}-w_k)$ avec $w_k=(k+1)^2$.

**Étape 2 — Appliquer la formule.**
Elle vaut $w_{n+1}-w_1=(n+2)^2-2^2=n^2+4n+4-4=n^2+4n$.

**Étape 3 — Vérifier.**
Pour $n=2$, on obtient $4+8=12$, ce qui correspond à $(3^2-2^2)+(4^2-3^2)=5+7=12$. L'expression simplifiée est $n^2+4n$.

> **Conclusion.** L'expression simplifiée est $\boxed{n^2+4n}$.`,
  ],
  "1re-suites-p6-s0": [
    r`**Étape 1 — Calculer les premiers termes.**
Pour $n$ pair, $(-1)^n=1$ ; pour $n$ impair, $(-1)^n=-1$. La suite alterne donc entre $1$ et $-1$.

**Étape 2 — Encadrer tous les termes.**
Pour tout $n\in\mathbb{N}$, on a $-1\leq(-1)^n\leq1$. Donc $-1$ est un minorant et $1$ est un majorant de la suite.

**Étape 3 — Conclure.**
La suite est bornée par $-1$ et $1$. Elle n'est pas monotone, mais cela n'empêche pas d'être bornée. Les autres propositions sont fausses. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « Oui, par $-1$ et $1$ ».`,
    r`**Étape 1 — Montrer que 2 majore la suite.**
Pour tout $n\in\mathbb{N}$, $n+1>0$, donc $\dfrac{1}{n+1}>0$. Ainsi $2-u_n=\dfrac{1}{n+1}>0$, ce qui donne $u_n<2$. Le réel $2$ majore bien la suite.

**Étape 2 — Montrer que 2 est le plus petit majorant.**
Soit $M<2$. On peut choisir $n$ assez grand pour que $\dfrac{1}{n+1}<2-M$. Alors $u_n=2-\dfrac{1}{n+1}>M$ : le réel $M$ ne majore pas la suite.

**Étape 3 — Conclure.**
Le plus petit majorant est donc $2$, même s'il n'est jamais atteint.

> **Conclusion.** Le plus petit majorant de la suite est $\boxed{2}$.`,
    r`**Étape 1 — Écrire la suite.**
Une suite constante vérifie $u_n=c$ pour tout $n\in\mathbb{N}$, où $c$ est un réel fixé.

**Étape 2 — Trouver un minorant et un majorant.**
Pour tout $n$, $c\leq u_n\leq c$. Le réel $c$ est donc à la fois un minorant et un majorant de la suite. On a aussi $|u_n|=|c|$ pour tout $n$.

**Étape 3 — Conclure.**
La suite est encadrée par $c$ et $c$, donc elle est bornée.

> **Conclusion.** La réponse est « oui » : toute suite constante est bornée, puisque $u_n=c$ pour tout $n$.`,
    r`**Étape 1 — Étudier A et C.**
$u_n=(-1)^n$ prend seulement les valeurs $-1$ et $1$, donc $-1\leq u_n\leq1$ : la suite est bornée, A convient. Pour $u_n=\dfrac{1}{n+1}$, on a $0<u_n\leq1$ pour tout $n\in\mathbb{N}$ : la suite est bornée, C convient.

**Étape 2 — Réfuter B.**
$u_n=n^2$ est minorée par $0$ mais n'est pas majorée : les carrés deviennent arbitrairement grands. B ne convient pas.

**Étape 3 — Réfuter D.**
$u_n=-n$ est majorée par $0$ mais n'est pas minorée : ses valeurs deviennent arbitrairement négatives. D ne convient pas. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=(-1)^n$ » et la proposition C : « $u_n=\dfrac{1}{n+1}$ ».`,
    r`**Étape 1 — Remplacer u n.**
On a $u_n=2-\dfrac{1}{n+1}$. Donc $2-u_n=2-\left(2-\dfrac{1}{n+1}\right)$.

**Étape 2 — Simplifier.**
Les $2$ s'annulent : $2-u_n=\dfrac{1}{n+1}$.

**Étape 3 — Interpréter et vérifier.**
Comme $\dfrac{1}{n+1}>0$, on a $2-u_n>0$, donc $u_n<2$ : le réel $2$ est un majorant de la suite. Pour $n=0$, on retrouve $2-u_0=2-1=1$, ce qui correspond à $\dfrac{1}{0+1}=1$. L'expression demandée est donc $\dfrac{1}{n+1}$.

> **Conclusion.** L'expression obtenue est $\boxed{1/(n+1)}$.`,
    r`**Étape 1 — Trouver un minorant.**
Pour tout $n\in\mathbb{N}$, $n^2\geq0$, donc $u_n=n^2+1\geq1$. La suite est minorée par $1$.

**Étape 2 — Montrer qu'elle n'est pas majorée.**
Si $M$ était un majorant, on aurait $n^2+1\leq M$ pour tout $n$, donc $n^2\leq M-1$. Or $n^2$ devient arbitrairement grand quand $n$ augmente : c'est impossible.

**Étape 3 — Conclure.**
La suite est minorée mais non majorée. Les propositions A, C et D sont donc fausses. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « minorée mais non majorée ».`,
    r`**Étape 1 — Étudier la suite.**
On a $u_n=\dfrac{1}{n+1}$ pour $n\in\mathbb{N}$. Le dénominateur $n+1$ est positif et augmente avec $n$, donc la fraction diminue.

**Étape 2 — Trouver le plus grand terme.**
Le plus grand terme est obtenu pour le plus petit indice, $n=0$ : $u_0=\dfrac{1}{0+1}=1$. Pour tout $n\geq0$, on a $\dfrac{1}{n+1}\leq1$.

**Étape 3 — Conclure.**
Le maximum de la suite est donc $1$, atteint pour $n=0$.

> **Conclusion.** Le maximum de la suite est $\boxed{1}$.`,
    r`**Étape 1 — Calculer les valeurs.**
Pour $n=0,1,2,\ldots$, la suite $u_n=-n$ prend les valeurs $0,-1,-2,-3,\ldots$.

**Étape 2 — Chercher un minorant.**
Une suite minorée par $m$ vérifierait $-n\geq m$, c'est-à-dire $n\leq-m$, pour tout $n\in\mathbb{N}$. Or l'entier $n$ peut être choisi plus grand que $-m$.

**Étape 3 — Conclure.**
Aucun réel $m$ ne minore la suite : elle n'est pas minorée, même si elle est majorée par $0$.

> **Conclusion.** La réponse est « non » : la suite $u_n=-n$ n'est pas minorée.`,
    r`**Étape 1 — Vérifier A et B.**
Si $(u_n)$ est croissante, alors $u_n\geq u_0$ pour tout $n\in\mathbb{N}$ : le premier terme est un minorant. A est vraie. Si $(u_n)$ est décroissante, alors $u_n\leq u_0$ : le premier terme est un majorant. B est vraie.

**Étape 2 — Réfuter C.**
Si $M$ majore une suite, tout réel $M'\geq M$ la majore aussi. Un majorant n'est donc jamais unique. C est fausse.

**Étape 3 — Réfuter D.**
Une suite peut être majorée sans être minorée, par exemple $u_n=-n$. Elle n'est alors pas bornée. D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toute suite croissante est minorée par son premier terme. » et la proposition B : « Toute suite décroissante est majorée par son premier terme. ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
On écrit $3=\dfrac{3(n+1)}{n+1}=\dfrac{3n+3}{n+1}$. Ainsi $3-u_n=\dfrac{3n+3}{n+1}-\dfrac{3n+1}{n+1}$.

**Étape 2 — Simplifier.**
On obtient $3-u_n=\dfrac{3n+3-3n-1}{n+1}=\dfrac{2}{n+1}$.

**Étape 3 — Interpréter.**
Comme $\dfrac{2}{n+1}>0$, on a $3-u_n>0$, donc $u_n<3$ : la suite est majorée par $3$. L'expression demandée est $\dfrac{2}{n+1}$.

> **Conclusion.** L'expression obtenue est $\boxed{2/(n+1)}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_n=2-\dfrac{1}{n+1}$. Pour $n=0$, $u_0=2-1=1$ ; pour $n=1$, $u_1=2-\dfrac12=1{,}5$ ; pour $n=2$, $u_2=2-\dfrac13\approx1{,}67$.

**Étape 2 — Observer la croissance.**
Comme $\dfrac{1}{n+1}$ diminue quand $n$ augmente, $2-\dfrac{1}{n+1}$ augmente. La plus petite valeur est donc atteinte pour $n=0$ et vaut $1$.

**Étape 3 — Éliminer les autres propositions.**
$2$ est le majorant non atteint, $0$ n'est jamais atteint et la suite possède bien un minimum. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Transformer l'expression.**
On écrit $\dfrac{n+3}{n+2}=\dfrac{(n+2)+1}{n+2}=1+\dfrac{1}{n+2}$.

**Étape 2 — Étudier les variations.**
La quantité $\dfrac{1}{n+2}$ diminue quand $n$ augmente. Donc $u_n$ diminue et son plus grand terme est obtenu pour $n=0$.

**Étape 3 — Calculer ce terme.**
$u_0=\dfrac{0+3}{0+2}=\dfrac32=1{,}5$. Pour tout $n\geq0$, $u_n\leq\dfrac32$. Le plus grand terme est donc $1{,}5$.

> **Conclusion.** Le plus grand terme de la suite est $\boxed{1.5}$.`,
    r`**Étape 1 — Calculer le terme d'indice 0.**
Pour $n=0$, on obtient $u_0=\dfrac{1}{0+1}=1$.

**Étape 2 — Vérifier que 1 est un majorant.**
Pour tout $n\in\mathbb{N}$, $n+1\geq1$, donc $\dfrac{1}{n+1}\leq1$. Ainsi $u_n\leq1$ pour tout $n$.

**Étape 3 — Conclure.**
Le majorant $1$ est atteint par le terme $u_0$. La suite atteint donc bien son majorant $1$.

> **Conclusion.** La réponse est « oui » : la suite atteint son majorant $1$ pour $n=0$.`,
    r`**Étape 1 — Réécrire la suite.**
On a $u_n=\dfrac{2n+1}{n+1}=\dfrac{2(n+1)-1}{n+1}=2-\dfrac{1}{n+1}$.

**Étape 2 — Vérifier A, B et C.**
Comme $\dfrac{1}{n+1}>0$, on a $u_n<2$ : A est vraie. Comme $\dfrac{1}{n+1}\leq1$, on a $u_n\geq2-1=1$ : B est vraie. La suite est donc encadrée par $1$ et $2$, ce qui prouve qu'elle est bornée : C est vraie.

**Étape 3 — Réfuter D.**
Quand $n$ augmente, $\dfrac{1}{n+1}$ diminue, donc $u_n$ augmente. La suite est croissante, et non décroissante : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n<2$ pour tout $n\in\mathbb{N}$. », la proposition B : « $u_n\geq1$ pour tout $n\in\mathbb{N}$. » et la proposition C : « La suite $(u_n)$ est bornée. ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
On écrit $5=\dfrac{5(n+2)}{n+2}=\dfrac{5n+10}{n+2}$. Donc $5-u_n=\dfrac{5n+10}{n+2}-\dfrac{5n+2}{n+2}$.

**Étape 2 — Simplifier.**
On obtient $5-u_n=\dfrac{5n+10-5n-2}{n+2}=\dfrac{8}{n+2}$.

**Étape 3 — Interpréter.**
Comme $\dfrac{8}{n+2}>0$ pour tout $n\in\mathbb{N}$, on a $5-u_n>0$, donc $u_n<5$ : le réel $5$ majore la suite.

> **Conclusion.** L'expression obtenue est $\boxed{8/(n+2)}$.`,
    r`**Étape 1 — Réécrire la suite.**
On a $u_n=\dfrac{n^2+1}{n^2+2}=\dfrac{(n^2+2)-1}{n^2+2}=1-\dfrac{1}{n^2+2}$.

**Étape 2 — Montrer que 1 majore la suite.**
Pour tout $n\in\mathbb{N}$, $\dfrac{1}{n^2+2}>0$, donc $u_n<1$. Le réel $1$ est un majorant de la suite.

**Étape 3 — Montrer que c'est le plus petit.**
Quand $n$ devient grand, $\dfrac{1}{n^2+2}$ devient très petit, donc $u_n$ s'approche de $1$ par valeurs inférieures. Tout réel $M<1$ est dépassé par un terme de la suite. Le plus petit majorant est donc $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Transformer l'expression.**
On remarque que $\dfrac{n+2}{n+1}=\dfrac{(n+1)+1}{n+1}=1+\dfrac{1}{n+1}$.

**Étape 2 — Étudier les variations.**
La quantité $\dfrac{1}{n+1}$ diminue quand $n$ augmente, donc $u_n$ diminue. Le plus grand terme est obtenu pour $n=0$.

**Étape 3 — Calculer.**
$u_0=\dfrac{0+2}{0+1}=2$. Pour tout $n\geq0$, $u_n\leq2$. Le plus grand terme est donc $2$.

> **Conclusion.** Le plus grand terme de la suite est $\boxed{2}$.`,
    r`**Étape 1 — Analyser l'équation.**
Atteindre le majorant $2$ signifierait qu'il existe $n\in\mathbb{N}$ tel que $2-\dfrac{1}{n+1}=2$, c'est-à-dire $\dfrac{1}{n+1}=0$.

**Étape 2 — Montrer l'impossibilité.**
Pour tout $n\in\mathbb{N}$, $n+1$ est un entier strictement positif, donc $\dfrac{1}{n+1}>0$. Cette quantité ne peut jamais être nulle. Ainsi $u_n<2$ pour tout $n$.

**Étape 3 — Conclure.**
La suite est majorée par $2$, mais aucun de ses termes ne vaut $2$ : elle n'atteint pas son majorant.

> **Conclusion.** La réponse est « non » : la suite $u_n=2-\dfrac{1}{n+1}$ reste strictement inférieure à $2$ et n'atteint jamais son majorant.`,
    r`**Étape 1 — Vérifier A.**
Si $m$ minore $(u_n)$, alors $u_n\geq m$ pour tout $n$. Si $m'\leq m$, on a $u_n\geq m\geq m'$, donc $m'$ minore aussi la suite. A est vraie.

**Étape 2 — Vérifier B et C.**
Si $m\leq u_n\leq M$, alors $|u_n|\leq K$ avec $K=\max(|m|,|M|)$. Réciproquement, $|u_n|\leq K$ donne $-K\leq u_n\leq K$ : la suite est bornée. B est vraie. Pour une suite croissante, $u_n\geq u_0$ pour tout $n$ : C est vraie.

**Étape 3 — Réfuter D.**
La suite $u_n=-n$ est majorée par $0$ mais n'est pas minorée : elle n'est pas bornée. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m$ minore $(u_n)$, tout réel $m'\leq m$ minore aussi $(u_n)$. », la proposition B : « $(u_n)$ est bornée si et seulement s'il existe $K\geq0$ tel que $|u_n|\leq K$ pour tout $n\in\mathbb{N}$. » et la proposition C : « Si $(u_n)$ est croissante, alors $u_n\geq u_0$ pour tout $n\in\mathbb{N}$. ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
On écrit $3=\dfrac{3(2n+1)}{2n+1}=\dfrac{6n+3}{2n+1}$. Donc $3-u_n=\dfrac{6n+3}{2n+1}-\dfrac{6n+1}{2n+1}$.

**Étape 2 — Simplifier.**
On obtient $3-u_n=\dfrac{6n+3-6n-1}{2n+1}=\dfrac{2}{2n+1}$.

**Étape 3 — Interpréter.**
Comme $2n+1>0$ pour tout $n\in\mathbb{N}$, on a $\dfrac{2}{2n+1}>0$, donc $u_n<3$ : la suite est majorée par $3$.

> **Conclusion.** L'expression obtenue est $\boxed{2/(2n+1)}$.`,
  ],
  "1re-suites-p6-s1": [
    r`**Étape 1 — Utiliser la définition d'un majorant.**
Dire que $M$ majore la suite $(u_n)$ signifie que $u_n\leq M$ pour tout $n\in\mathbb{N}$.

**Étape 2 — Comparer les réels.**
Comme $M+3\geq M$, on a $u_n\leq M\leq M+3$ pour tout $n$ : le réel $M+3$ majore donc aussi la suite. En revanche, $M-2$, $\dfrac{M}{2}$ et $1-M$ peuvent être inférieurs à certains termes, par exemple si $M=1$ et $u_n=1$ pour tout $n$.

**Étape 3 — Conclure.**
Seul le réel $M+3$ est nécessairement un majorant de la suite.

> **Conclusion.** La bonne réponse est la proposition A : « $M+3$ ».`,
    r`**Étape 1 — Montrer que 1 minore la suite.**
Pour tout $n\in\mathbb{N}$, on a $n^2\geq0$, donc $u_n=n^2+1\geq1$. Le réel $1$ est un minorant de la suite.

**Étape 2 — Montrer que 1 est atteint.**
Pour $n=0$, on obtient $u_0=0^2+1=1$. Le minorant $1$ est donc atteint par un terme de la suite : c'est son minimum.

**Étape 3 — Vérifier.**
Pour $n=1$, $u_1=2$ ; pour $n=2$, $u_2=5$. Les termes croissent et ne descendent jamais sous $1$. Le minimum est bien $1$.

> **Conclusion.** Le minimum de la suite est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition.**
Un réel $M$ majore la suite $(u_n)$ si $u_n\leq M$ pour tout $n$ de son ensemble de définition. Ici la suite est définie pour $n\geq1$ et $M=1$.

**Étape 2 — Comparer les termes à 1.**
Pour tout $n\geq1$, on a $n>0$, donc $\dfrac{1}{n}>0$. En particulier $\dfrac{1}{n}\leq\dfrac{1}{1}=1$, car le dénominateur est au moins égal à $1$.

**Étape 3 — Conclure.**
Ainsi $u_n\leq1$ pour tout $n\geq1$ : le réel $1$ est bien un majorant de la suite. De plus $u_1=1$, donc ce majorant est atteint.

> **Conclusion.** La réponse est « oui » : pour $n\geq1$, $u_n=\dfrac{1}{n}\leq1$, donc $1$ majore la suite.`,
    r`**Étape 1 — Vérifier A.**
Si $u_n\leq M$ pour tout $n$, alors $u_n\leq M\leq M+2$. Le réel $M+2$ majore donc aussi la suite. A est vraie.

**Étape 2 — Vérifier B.**
Si $M'\geq M$, alors $u_n\leq M\leq M'$ pour tout $n$. Tout réel supérieur ou égal à $M$ est donc un majorant. B est vraie.

**Étape 3 — Réfuter C et D.**
Un majorant n'est jamais unique : $M+2$ en est un autre, donc C est fausse. Enfin un réel $M'\leq M$ plus petit que $M$ ne majore pas forcément la suite : avec $M=1$ et $u_n=1$, le réel $M'=0$ ne majore pas. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le réel $M+2$ majore aussi $(u_n)$. » et la proposition B : « Tout réel $M'\geq M$ majore aussi $(u_n)$. ».`,
    r`**Étape 1 — Remplacer u n.**
On a $u_n=2-\dfrac{1}{n}$. Donc $2-u_n=2-\left(2-\dfrac{1}{n}\right)$.

**Étape 2 — Simplifier.**
Les $2$ s'annulent : $2-u_n=2-2+\dfrac{1}{n}=\dfrac{1}{n}$.

**Étape 3 — Interpréter et vérifier.**
Comme $\dfrac{1}{n}>0$ pour $n\geq1$, on a $2-u_n>0$, donc $u_n<2$ : le réel $2$ majore la suite. Pour $n=2$, on obtient $2-u_2=2-1{,}5=0{,}5=\dfrac12$. L'expression demandée est $\dfrac{1}{n}$.

> **Conclusion.** L'expression obtenue est $\boxed{1/n}$.`,
    r`**Étape 1 — Étudier les valeurs de la suite.**
Pour $n$ pair, $(-1)^n=1$ ; pour $n$ impair, $(-1)^n=-1$. La suite $(u_n)$ prend donc uniquement les valeurs $-1$ et $1$.

**Étape 2 — Tester les propositions.**
Comme tous les termes sont inférieurs ou égaux à $1$, le réel $1$ est un majorant : la proposition B convient. En revanche, $-2$, $0$ et $-1$ sont strictement inférieurs à $1$, et $u_n=1$ pour $n=0$ : ces réels ne majorent pas la suite.

**Étape 3 — Conclure.**
Seul le réel $1$ majore la suite parmi les propositions.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Encadrer la fraction.**
Pour $n\in\mathbb{N}$, on a $n+1\geq1$, donc $\dfrac{1}{n+1}\leq1$. En multipliant par $-1$, on obtient $-\dfrac{1}{n+1}\geq-1$.

**Étape 2 — En déduire un minorant.**
En ajoutant $2$, il vient $u_n=2-\dfrac{1}{n+1}\geq2-1=1$. Le réel $1$ minore la suite.

**Étape 3 — Vérifier que le minimum est atteint.**
Pour $n=0$, $u_0=2-\dfrac{1}{0+1}=2-1=1$. Le minorant $1$ est atteint : c'est le minimum de la suite. Les termes suivants valent $1{,}5$, $1{,}67$, etc.

> **Conclusion.** Le minimum de la suite est $\boxed{1}$.`,
    r`**Étape 1 — Étudier le signe de l'écart.**
On a $2-u_n=2-\left(2-\dfrac{1}{n}\right)=\dfrac{1}{n}$.

**Étape 2 — Utiliser le signe de 1 sur n.**
Pour tout $n\geq1$, le nombre $n$ est strictement positif, donc $\dfrac{1}{n}>0$. Ainsi $2-u_n>0$, ce qui équivaut à $u_n<2$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=1$, $u_1=2-1=1<2$ ; pour $n=4$, $u_4=2-\dfrac14=1{,}75<2$. L'inégalité $u_n<2$ est donc vraie pour tout $n\geq1$.

> **Conclusion.** La réponse est « oui » : pour tout $n\geq1$, $u_n=2-\dfrac{1}{n}<2$.`,
    r`**Étape 1 — Vérifier A.**
Pour $n\in\mathbb{N}$, on a $n\geq0$, donc $u_n=-n\leq0$. Le réel $0$ majore la suite $u_n=-n$. A est vraie.

**Étape 2 — Réfuter B et D.**
Pour $u_n=n^2$, on a $u_1=1>0$ : $0$ ne majore pas la suite. B est fausse. Pour $u_n=(-1)^n n$, les termes d'indice pair valent $n$ et deviennent arbitrairement grands : la suite n'est pas majorée. D est fausse.

**Étape 3 — Vérifier C.**
Pour $u_n=(-1)^n$, on a $-1\leq u_n\leq1$ pour tout $n\in\mathbb{N}$ : la suite est bornée. C est vraie. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite $u_n=-n$ est majorée par $0$. » et la proposition C : « La suite $u_n=(-1)^n$ est bornée. ».`,
    r`**Étape 1 — Remplacer u n.**
Pour $n\geq1$, on a $u_n=\dfrac{1}{n}$. Donc $1-u_n=1-\dfrac{1}{n}$.

**Étape 2 — Réduire au même dénominateur.**
On écrit $1=\dfrac{n}{n}$, d'où $1-u_n=\dfrac{n}{n}-\dfrac{1}{n}=\dfrac{n-1}{n}$.

**Étape 3 — Interpréter.**
Comme $n\geq1$, on a $n-1\geq0$ et $n>0$, donc $1-u_n\geq0$, c'est-à-dire $u_n\leq1$. Pour $n=3$, on obtient $1-\dfrac13=\dfrac23=\dfrac{3-1}{3}$, ce qui confirme le calcul.

> **Conclusion.** L'expression obtenue est $\boxed{(n-1)/n}$.`,
    r`**Étape 1 — Étudier les termes d'indice pair.**
Si $n=2k$, alors $u_n=(-1)^{2k}\times2k=2k$. Ces termes valent $0,2,4,\ldots$ et deviennent arbitrairement grands : la suite n'est pas majorée.

**Étape 2 — Étudier les termes d'indice impair.**
Si $n=2k+1$, alors $u_n=(-1)^{2k+1}(2k+1)=-(2k+1)$. Ces termes valent $-1,-3,-5,\ldots$ et deviennent arbitrairement négatifs : la suite n'est pas minorée.

**Étape 3 — Conclure.**
La suite n'est donc ni majorée ni minorée. Les propositions A, B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « ni majorée ni minorée ».`,
    r`**Étape 1 — Observer la suite.**
On a $u_n=5-\dfrac{6}{n}$ pour $n\geq1$. Le terme $-\dfrac{6}{n}$ est négatif et augmente vers $0$ quand $n$ augmente : la suite est donc croissante.

**Étape 2 — Trouver le plus petit terme.**
Le plus petit terme est obtenu pour le plus petit indice, $n=1$ : $u_1=5-\dfrac{6}{1}=5-6=-1$.

**Étape 3 — Vérifier la minoration.**
Pour tout $n\geq1$, $\dfrac{6}{n}\leq6$, donc $u_n=5-\dfrac{6}{n}\geq5-6=-1$. Le minimum est bien $-1$, atteint pour $n=1$.

> **Conclusion.** Le minimum de la suite est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $n=0$, $u_0=1$. Pour $n=1$, $u_1=(-1)^1\times1=-1$. Pour $n=2$, $u_2=(-1)^2\times2=2$. Pour $n=3$, $u_3=-3$.

**Étape 2 — Montrer qu'elle n'est pas majorée.**
Pour $n=2k$ pair, $u_{2k}=2k$. Quand $k$ augmente, $2k$ devient plus grand que n'importe quel réel $M$ fixé : aucun réel ne majore la suite.

**Étape 3 — Conclure.**
Une suite bornée devrait être majorée. Comme ce n'est pas le cas, la suite n'est pas bornée.

> **Conclusion.** La réponse est « non » : la suite $u_n=(-1)^n n$ n'est pas bornée, car elle n'est pas majorée.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n$ pair, $u_n=(-1)^n n=n$ devient grand ; pour $n$ impair, $u_n=-n$ devient très négatif. La suite n'est ni majorée ni minorée : A est vraie. Pour $u_n=n^2+1$, on a $n^2\geq0$, donc $u_n\geq1$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour $n\geq1$, $u_n=2-\dfrac{1}{n}$. On a $1\leq u_n<2$, car $\dfrac{1}{n}\leq1$ et $\dfrac{1}{n}>0$. La suite est donc bornée : C est vraie.

**Étape 3 — Réfuter D.**
Une suite croissante est minorée par son premier terme, pas majorée : par exemple $u_n=n$ est croissante et non majorée. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite $u_n=(-1)^n n$ n'est ni majorée ni minorée. », la proposition B : « La suite $u_n=n^2+1$ est minorée par $1$. » et la proposition C : « La suite $u_n=2-\dfrac{1}{n}$ pour $n\geq1$ est bornée. ».`,
    r`**Étape 1 — Écrire les deux termes.**
On a $u_n=2-\dfrac{1}{n}$ et $u_{n+1}=2-\dfrac{1}{n+1}$.

**Étape 2 — Calculer la différence.**
$u_{n+1}-u_n=\left(2-\dfrac{1}{n+1}\right)-\left(2-\dfrac{1}{n}\right)=\dfrac{1}{n}-\dfrac{1}{n+1}$.

**Étape 3 — Réduire au même dénominateur.**
Le dénominateur commun est $n(n+1)$. Donc $u_{n+1}-u_n=\dfrac{n+1}{n(n+1)}-\dfrac{n}{n(n+1)}=\dfrac{1}{n(n+1)}$. Pour $n=1$, on obtient $\dfrac12$, ce qui correspond à $u_2-u_1=1{,}5-1=0{,}5$.

> **Conclusion.** L'expression obtenue est $\boxed{1/(n(n+1))}$.`,
    r`**Étape 1 — Montrer que 2 majore la suite.**
Pour tout $n\in\mathbb{N}$, $2-u_n=2-\left(2-\dfrac{1}{n+1}\right)=\dfrac{1}{n+1}>0$. Donc $u_n<2$ pour tout $n$ : la suite est majorée par $2$ et aucun terme ne vaut $2$.

**Étape 2 — Regarder les autres propositions.**
La suite est bien majorée, donc B est fausse. De plus $u_0=1<2$, donc la suite n'est pas minorée par $2$ : D est fausse. Enfin $2$ n'est jamais atteint, donc A est fausse.

**Étape 3 — Conclure.**
La suite est majorée par $2$ sans jamais atteindre ce majorant.

> **Conclusion.** La bonne réponse est la proposition C : « La suite est majorée par $2$ sans jamais atteindre ce majorant. ».`,
    r`**Étape 1 — Montrer que 2 minore la suite.**
Pour $n\in\mathbb{N}$, on a $n+1\geq1$, donc $\dfrac{3}{n+1}\leq3$. Ainsi $u_n=5-\dfrac{3}{n+1}\geq5-3=2$.

**Étape 2 — Vérifier que 2 est atteint.**
Pour $n=0$, $u_0=5-\dfrac{3}{0+1}=5-3=2$. Le minorant $2$ est donc atteint : c'est le minimum de la suite.

**Étape 3 — Observer la suite.**
Les termes valent $2$, $3{,}5$, $4$, $4{,}25$, etc. : la suite augmente vers $5$ sans jamais l'atteindre. Le minimum reste bien $2$.

> **Conclusion.** Le minimum de la suite est $\boxed{2}$.`,
    r`**Étape 1 — Transformer l'expression.**
On remarque que $u_n=\dfrac{n+1}{n+2}=\dfrac{(n+2)-1}{n+2}=1-\dfrac{1}{n+2}$.

**Étape 2 — Étudier le signe de l'écart.**
Pour tout $n\in\mathbb{N}$, $n+2>0$, donc $\dfrac{1}{n+2}>0$. Ainsi $1-u_n=\dfrac{1}{n+2}>0$, ce qui donne $u_n<1$.

**Étape 3 — Vérifier.**
Pour $n=0$, $u_0=\dfrac12=0{,}5<1$ ; pour $n=3$, $u_3=\dfrac45=0{,}8<1$. L'inégalité $u_n<1$ est vraie pour tout $n\in\mathbb{N}$ : le réel $1$ majore la suite.

> **Conclusion.** La réponse est « oui » : pour tout $n\in\mathbb{N}$, $u_n=\dfrac{n+1}{n+2}<1$.`,
    r`**Étape 1 — Vérifier A.**
Si $(u_n)$ est croissante, alors $u_0\leq u_1\leq\cdots\leq u_n$ pour tout $n\in\mathbb{N}$. Donc $u_n\geq u_0$ : le premier terme minore la suite. A est vraie.

**Étape 2 — Vérifier B et D.**
$u_n=\dfrac{n+1}{n+2}=1-\dfrac{1}{n+2}<1$ car $\dfrac{1}{n+2}>0$ : B est vraie. Pour $n\geq1$, $u_n=2-\dfrac{1}{n}$ et $\dfrac{1}{n}>0$, donc $u_n<2$ : D est vraie.

**Étape 3 — Réfuter C.**
La suite $u_n=(-1)^n n$ n'est pas majorée, car ses termes d'indice pair valent $n$ et deviennent arbitrairement grands. Elle n'est donc pas bornée : C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si une suite est croissante, alors elle est minorée par son premier terme. », la proposition B : « La suite $u_n=\dfrac{n+1}{n+2}$ pour $n\in\mathbb{N}$ vérifie $u_n<1$ pour tout $n$. » et la proposition D : « La suite $u_n=2-\dfrac{1}{n}$ pour $n\geq1$ vérifie $u_n<2$ pour tout $n\geq1$. ».`,
    r`**Étape 1 — Remplacer u n.**
Pour $n\in\mathbb{N}$, $u_n=\dfrac{n^2+1}{n^2+2}$. Donc $1-u_n=1-\dfrac{n^2+1}{n^2+2}$.

**Étape 2 — Mettre au même dénominateur.**
On écrit $1=\dfrac{n^2+2}{n^2+2}$. Alors $1-u_n=\dfrac{n^2+2-(n^2+1)}{n^2+2}=\dfrac{1}{n^2+2}$.

**Étape 3 — Interpréter.**
Comme $n^2+2>0$, on a $1-u_n>0$, donc $u_n<1$ : le réel $1$ majore la suite. Pour $n=0$, on obtient $1-u_0=1-\dfrac12=\dfrac12=\dfrac{1}{0+2}$, ce qui confirme le calcul.

> **Conclusion.** L'expression obtenue est $\boxed{1/(n^2+2)}$.`,
  ],
  "1re-suites-p6-s2": [
    r`**Étape 1 — Utiliser la définition d'une suite décroissante.**
Dire que $(u_n)$ est décroissante signifie que $u_{n+1}\leq u_n$ pour tout $n\in\mathbb{N}$. En enchaînant ces inégalités, on obtient $u_n\leq u_{n-1}\leq\cdots\leq u_1\leq u_0$ pour tout $n$.

**Étape 2 — Identifier le majorant.**
Ainsi $u_n\leq u_0$ pour tout $n$ : le premier terme $u_0$ est un majorant de la suite. Les réels $0$ et $-u_0$ ne majorent pas forcément la suite, et $u_n$ varie avec $n$.

**Étape 3 — Conclure.**
Une suite décroissante est donc majorée par son premier terme.

> **Conclusion.** La bonne réponse est la proposition A : « son premier terme $u_0$ ».`,
    r`**Étape 1 — Encadrer les termes.**
Pour tout $n\in\mathbb{N}$, on a $2^n\geq1$, car $2^0=1$ et la multiplication par $2$ ne fait qu'augmenter les termes. Le réel $1$ minore donc la suite.

**Étape 2 — Vérifier que le minimum est atteint.**
Pour $n=0$, on obtient $u_0=2^0=1$. Le minorant $1$ est donc atteint : c'est le minimum de la suite.

**Étape 3 — Vérifier.**
Les premiers termes sont $u_0=1$, $u_1=2$, $u_2=4$, $u_3=8$ : ils sont tous supérieurs ou égaux à $1$ et le premier vaut $1$.

> **Conclusion.** Le minimum de la suite est $\boxed{1}$.`,
    r`**Étape 1 — Séparer le cas n égal à 0.**
Pour $n=0$, on a $2^0=1$, donc l'inégalité $2^n\geq1$ est une égalité.

**Étape 2 — Traiter le cas n supérieur ou égal à 1.**
Pour $n\geq1$, le produit $2^n=2\times2\times\cdots\times2$ comporte $n$ facteurs égaux à $2$. Chaque facteur étant supérieur à $1$, le produit est supérieur ou égal à $1$.

**Étape 3 — Conclure.**
L'inégalité $2^n\geq1$ est donc vraie pour tout entier naturel $n$, avec égalité seulement pour $n=0$.

> **Conclusion.** La réponse est « oui » : pour tout $n\in\mathbb{N}$, $2^n\geq1$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n\in\mathbb{N}$, on a $2^n\geq1$ (avec égalité pour $n=0$). A est vraie. De plus $n^2\geq0$ pour tout entier $n$, car le carré d'un réel est positif ou nul. B est vraie.

**Étape 2 — Vérifier C.**
Pour $a\geq0$, l'inégalité de Bernoulli donne $(1+a)^n\geq1+na$ pour tout $n\in\mathbb{N}$ : c'est l'inégalité de référence. C est vraie.

**Étape 3 — Réfuter D.**
Pour $n=2$, on a $n^2=4$ et $n=2$, donc $n^2>n$ : l'inégalité $n^2\leq n$ est fausse. D ne convient pas. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^n\geq1$ », la proposition B : « $n^2\geq0$ » et la proposition C : « $(1+a)^n\geq1+na$ pour tout réel $a\geq0$ ».`,
    r`**Étape 1 — Remplacer u n.**
On a $u_n=\dfrac{2n+1}{n+1}$. Donc $2-u_n=2-\dfrac{2n+1}{n+1}$.

**Étape 2 — Réduire au même dénominateur.**
On écrit $2=\dfrac{2(n+1)}{n+1}=\dfrac{2n+2}{n+1}$. Alors $2-u_n=\dfrac{2n+2-(2n+1)}{n+1}=\dfrac{1}{n+1}$.

**Étape 3 — Interpréter.**
Comme $n+1>0$, on a $2-u_n>0$, donc $u_n<2$ : la suite est majorée par $2$. Pour $n=1$, on obtient $2-\dfrac{3}{2}=\dfrac12=\dfrac{1}{1+1}$.

> **Conclusion.** L'expression obtenue est $\boxed{1/(n+1)}$.`,
    r`**Étape 1 — Écarter les cas d'égalité.**
Pour $n=2$ et $a=1$, on a $(1+a)^n=2^2=4$ et $1+na=1+2=3$. Les deux membres ne sont pas toujours égaux : l'égalité proposée en B est fausse, de même que l'inégalité en sens inverse en A.

**Étape 2 — Utiliser le développement du binôme.**
$(1+a)^n$ est une somme de termes positifs ou nuls lorsque $a\geq0$. Elle contient au moins les termes $1$ (pour $k=0$) et $na$ (pour $k=1$). Donc $(1+a)^n\geq1+na$.

**Étape 3 — Réfuter D.**
Pour $n=2$ et $a=1$, $(1+a)^n=4$ alors que $1+n^2a=5$ : D est fausse. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $(1+a)^n\geq1+na$ ».`,
    r`**Étape 1 — Justifier la décroissance.**
Pour $n\geq1$, on a $u_n=\dfrac{5}{n+1}$. Quand $n$ augmente, le dénominateur $n+1$ augmente et reste positif, donc la fraction diminue : la suite est décroissante.

**Étape 2 — Appliquer le majorant.**
Une suite décroissante est majorée par son premier terme. Ici le premier terme est obtenu pour $n=1$ : $u_1=\dfrac{5}{1+1}=\dfrac{5}{2}=2{,}5$.

**Étape 3 — Vérifier.**
Pour $n=4$, $u_4=\dfrac{5}{5}=1\leq2{,}5$ ; pour $n=9$, $u_9=\dfrac{5}{10}=0{,}5\leq2{,}5$. Tous les termes sont bien inférieurs ou égaux à $2{,}5$.

> **Conclusion.** Le majorant obtenu est $\boxed{2.5}$.`,
    r`**Étape 1 — Factoriser la différence.**
Pour étudier le signe de $n^2-n$, on factorise : $n^2-n=n(n-1)$.

**Étape 2 — Étudier le signe.**
Pour $n=0$, on a $n(n-1)=0\times(-1)=0$. Pour $n\geq1$, les deux facteurs $n$ et $n-1$ sont positifs ou nuls, donc leur produit est positif ou nul. Ainsi $n^2-n\geq0$.

**Étape 3 — Conclure.**
En ajoutant $n$ de chaque côté, on obtient $n^2\geq n$ pour tout $n\in\mathbb{N}$.

> **Conclusion.** La réponse est « oui » : pour tout $n\in\mathbb{N}$, $n^2\geq n$.`,
    r`**Étape 1 — Vérifier A.**
Si $(u_n)$ est décroissante, alors $u_n\leq u_0$ pour tout $n\in\mathbb{N}$ : son premier terme est un majorant. A est vraie.

**Étape 2 — Vérifier B et C.**
L'étude de la fonction $f$ telle que $u_n=f(n)$ permet de déterminer un majorant sur $[0;+\infty[$ : B est vraie. Le raisonnement par récurrence permet de prouver une propriété $u_n\leq M$ pour tout $n$ : C est vraie.

**Étape 3 — Réfuter D.**
Vérifier seulement les trois premiers termes ne prouve rien pour les suivants : une suite peut dépasser $M$ à partir du quatrième terme. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Étudier le sens de variation : une suite décroissante est majorée par son premier terme. », la proposition B : « Étudier la fonction $f$ telle que $u_n=f(n)$ sur $[0;+\infty[$. » et la proposition C : « Utiliser une démonstration par récurrence. ».`,
    r`**Étape 1 — Remplacer u n.**
On a $u_n=\dfrac{3n+1}{n+1}$. Donc $3-u_n=3-\dfrac{3n+1}{n+1}$.

**Étape 2 — Réduire au même dénominateur.**
On écrit $3=\dfrac{3(n+1)}{n+1}=\dfrac{3n+3}{n+1}$. Alors $3-u_n=\dfrac{3n+3-(3n+1)}{n+1}=\dfrac{2}{n+1}$.

**Étape 3 — Interpréter.**
Comme $n+1>0$, on a $3-u_n>0$, donc $u_n<3$ : la suite est majorée par $3$. Pour $n=0$, on obtient $3-u_0=3-1=2=\dfrac{2}{0+1}$.

> **Conclusion.** L'expression obtenue est $\boxed{2/(n+1)}$.`,
    r`**Étape 1 — Réécrire u n.**
On a $u_n=\dfrac{2n+1}{n+1}=\dfrac{2(n+1)-1}{n+1}=2-\dfrac{1}{n+1}$. De même $u_{n+1}=2-\dfrac{1}{n+2}$.

**Étape 2 — Calculer la différence.**
$u_{n+1}-u_n=\left(2-\dfrac{1}{n+2}\right)-\left(2-\dfrac{1}{n+1}\right)=\dfrac{1}{n+1}-\dfrac{1}{n+2}$.

**Étape 3 — Réduire.**
Au même dénominateur : $\dfrac{n+2-(n+1)}{(n+1)(n+2)}=\dfrac{1}{(n+1)(n+2)}$. Pour $n=0$, on obtient $\dfrac12$, ce qui correspond à $u_1-u_0=\dfrac32-1=0{,}5$.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{1}{(n+1)(n+2)}$ ».`,
    r`**Étape 1 — Utiliser l'inégalité de référence.**
Pour tout $n\in\mathbb{N}$, on a $2^n\geq1$. Les deux membres étant positifs, on peut passer aux inverses : $\dfrac{1}{2^n}\leq1$, puis multiplier par $3$ : $\dfrac{3}{2^n}\leq3$.

**Étape 2 — En déduire un minorant.**
En remplaçant dans $u_n=4-\dfrac{3}{2^n}$, on obtient $u_n\geq4-3=1$. Le réel $1$ minore la suite.

**Étape 3 — Vérifier.**
Pour $n=0$, $u_0=4-\dfrac{3}{1}=1$. Le minorant $1$ est atteint et pour $n=1$, $u_1=4-\dfrac32=2{,}5$. Le minorant obtenu est bien $1$.

> **Conclusion.** Le minorant obtenu est $\boxed{1}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
Pour $n\in\mathbb{N}$, on pose $u_n=2-\dfrac{1}{n+1}$. Montrons qu'elle est croissante et majorée par $M=2$ sans atteindre $2$.

**Étape 2 — Vérifier la croissance et la majoration.**
On a $u_{n+1}-u_n=\dfrac{1}{(n+1)(n+2)}>0$, donc $(u_n)$ est croissante. De plus $2-u_n=\dfrac{1}{n+1}>0$, donc $u_n<2$ pour tout $n$ : le réel $2$ majore la suite.

**Étape 3 — Conclure.**
Aucun terme ne vaut $2$, puisque $\dfrac{1}{n+1}$ n'est jamais nul. La suite ne peut donc pas atteindre le majorant $M=2$.

> **Conclusion.** La réponse est « non » : la suite $u_n=2-\dfrac{1}{n+1}$ est croissante et majorée par $2$, mais elle n'atteint jamais $2$.`,
    r`**Étape 1 — Vérifier A et D.**
Une suite décroissante vérifie $u_n\leq u_0$ pour tout $n$ : A est vraie. Pour $u_n=1-\dfrac{1}{n+2}$, on a $\dfrac{1}{n+2}>0$, donc $u_n<1$ : la suite est majorée par $1$. D est vraie.

**Étape 2 — Vérifier B.**
Pour $u_n=2-\dfrac{1}{n+1}$, on a $u_{n+1}-u_n=\left(2-\dfrac{1}{n+2}\right)-\left(2-\dfrac{1}{n+1}\right)=\dfrac{1}{n+1}-\dfrac{1}{n+2}=\dfrac{1}{(n+1)(n+2)}>0$. La suite est croissante : B est vraie.

**Étape 3 — Réfuter C.**
On a $u_n=\dfrac{2n+1}{n+1}=2-\dfrac{1}{n+1}<2$, car $\dfrac{1}{n+1}>0$. L'inégalité $u_n>2$ est donc fausse : C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une suite décroissante est majorée par son premier terme. », la proposition B : « La suite $u_n=2-\dfrac{1}{n+1}$ définie sur $\mathbb{N}$ est croissante. » et la proposition D : « La suite $u_n=1-\dfrac{1}{n+2}$ définie sur $\mathbb{N}$ est majorée par $1$. ».`,
    r`**Étape 1 — Écrire les deux termes.**
Pour $n\in\mathbb{N}$, $u_n=2-\dfrac{1}{n+1}$ et $u_{n+1}=2-\dfrac{1}{n+2}$.

**Étape 2 — Calculer la différence.**
$u_{n+1}-u_n=\left(2-\dfrac{1}{n+2}\right)-\left(2-\dfrac{1}{n+1}\right)=\dfrac{1}{n+1}-\dfrac{1}{n+2}$.

**Étape 3 — Réduire au même dénominateur.**
Le dénominateur commun est $(n+1)(n+2)$. Donc $u_{n+1}-u_n=\dfrac{(n+2)-(n+1)}{(n+1)(n+2)}=\dfrac{1}{(n+1)(n+2)}$. Pour $n=0$, on obtient $\dfrac12$, ce qui correspond à $u_1-u_0=1{,}5-1=0{,}5$.

> **Conclusion.** L'expression obtenue est $\boxed{1/((n+1)(n+2))}$.`,
    r`**Étape 1 — Réécrire la suite.**
On a $u_n=\dfrac{2n+1}{n+1}=\dfrac{2(n+1)-1}{n+1}=2-\dfrac{1}{n+1}$.

**Étape 2 — Étudier la majoration.**
Pour tout $n\in\mathbb{N}$, $2-u_n=\dfrac{1}{n+1}>0$, donc $u_n<2$. La suite est donc majorée par $2$. Elle vérifie aussi $u_n=2-\dfrac{1}{n+1}\geq2-1=1$.

**Étape 3 — Étudier la variation.**
$u_{n+1}-u_n=\dfrac{1}{n+1}-\dfrac{1}{n+2}=\dfrac{1}{(n+1)(n+2)}>0$, donc la suite est croissante. Elle n'est ni décroissante, ni constante, ni non majorée. Seule la proposition B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « La suite $(u_n)$ est croissante et majorée par $2$. ».`,
    r`**Étape 1 — Réécrire la suite.**
On a $u_n=\dfrac{n+3}{n+1}=\dfrac{(n+1)+2}{n+1}=1+\dfrac{2}{n+1}$.

**Étape 2 — Étudier la variation.**
Quand $n$ augmente, $n+1$ augmente et $\dfrac{2}{n+1}$ diminue. La suite $(u_n)$ est donc décroissante : elle est majorée par son premier terme.

**Étape 3 — Calculer le plus grand terme.**
Le plus grand terme est obtenu pour $n=0$ : $u_0=\dfrac{0+3}{0+1}=3$. Pour tout $n\geq0$, $u_n\leq3$. Le plus grand terme est donc $3$.

> **Conclusion.** Le plus grand terme de la suite est $\boxed{3}$.`,
    r`**Étape 1 — Identifier le rôle du premier terme.**
Pour une suite croissante, on a $u_n\geq u_0$ pour tout $n\in\mathbb{N}$ : le premier terme est un minorant, et non un majorant. Il ne permet donc pas de majorer la suite.

**Étape 2 — Vérifier sur la suite proposée.**
Ici $u_n=2-\dfrac{1}{n+1}$, donc $u_0=2-1=1$ et $u_1=2-\dfrac12=1{,}5$. On a bien $u_1>u_0$ : le premier terme $u_0=1$ ne majore pas la suite.

**Étape 3 — Conclure.**
Une suite croissante se majore par l'étude de sa limite ou par une inégalité, pas par son premier terme.

> **Conclusion.** La réponse est « non » : la suite $u_n=2-\dfrac{1}{n+1}$ est croissante, donc $u_0=1$ est un minorant et non un majorant.`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout $n\in\mathbb{N}$, $2^n\geq1$, avec égalité pour $n=0$ : A est vraie. Pour $a\geq0$, l'inégalité de Bernoulli donne $(1+a)^n\geq1+na$ pour tout $n\in\mathbb{N}$ : B est vraie.

**Étape 2 — Vérifier C.**
Calculons les premiers termes : $u_0=1$, $u_1=\dfrac12+1=1{,}5$, $u_2=\dfrac{1{,}5}{2}+1=1{,}75$. On devine $u_n=2-\dfrac{1}{2^n}$. Par récurrence, cette formule vérifie bien $u_{n+1}=\dfrac{u_n}{2}+1$ et $u_n<2$ pour tout $n$ : la suite est majorée par $2$. C est vraie.

**Étape 3 — Réfuter D.**
Pour $u_n=\dfrac{1}{n+2}$, on a $u_0=\dfrac12$ et $u_1=\dfrac13$, donc $u_1<u_0$ : la suite est décroissante. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n\in\mathbb{N}$, $2^n\geq1$. », la proposition B : « Pour tout réel $a\geq0$ et tout $n\in\mathbb{N}$, $(1+a)^n\geq1+na$. » et la proposition C : « La suite définie par $u_0=1$ et $u_{n+1}=\dfrac{u_n}{2}+1$ est majorée par $2$. ».`,
    r`**Étape 1 — Écrire les deux termes.**
Pour $n\in\mathbb{N}$, $u_n=3-\dfrac{2}{n+1}$ et $u_{n+1}=3-\dfrac{2}{n+2}$.

**Étape 2 — Calculer la différence.**
$u_{n+1}-u_n=\left(3-\dfrac{2}{n+2}\right)-\left(3-\dfrac{2}{n+1}\right)=\dfrac{2}{n+1}-\dfrac{2}{n+2}$.

**Étape 3 — Réduire au même dénominateur.**
On obtient $\dfrac{2(n+2)-2(n+1)}{(n+1)(n+2)}=\dfrac{2n+4-2n-2}{(n+1)(n+2)}=\dfrac{2}{(n+1)(n+2)}$. Pour $n=0$, cela donne $1$, ce qui correspond à $u_1-u_0=2-1=1$.

> **Conclusion.** L'expression obtenue est $\boxed{2/((n+1)(n+2))}$.`,
  ],
  "1re-suites-limites-intuitives-s0": [
    r`**Étape 1 — Observer le terme qui dépend de $n$.**
Quand $n$ devient très grand, $n+1$ devient très grand et le quotient $\dfrac{3}{n+1}$ devient aussi petit que l'on veut.

**Étape 2 — Conjecturer la limite.**
Par exemple, pour $n = 99$, $\dfrac{3}{n+1} = \dfrac{3}{100} = 0{,}03$, et pour $n = 999$, $\dfrac{3}{n+1} = 0{,}003$. Ainsi $u_n$ devient aussi proche que l'on veut de $7$ quand $n$ grandit. On écrit :
$$\lim_{n \to +\infty} u_n = 7.$$

**Étape 3 — Vérifier.**
On a $u_{99} = 7 - 0{,}03 = 6{,}97$ et $u_{999} = 7 - 0{,}003 = 6{,}997$ : les termes se rapprochent bien de $7$, par valeurs inférieures.

> **Conclusion.** On a $\lim\limits_{n \to +\infty} u_n = \boxed{7}$.`,
    r`**Étape 1 — Se rappeler la définition.**
Écrire $\lim\limits_{n \to +\infty} u_n = 4$ signifie que, pour $n$ assez grand, les termes $u_n$ deviennent aussi proches que l'on veut de $4$. On dit alors que la suite $(u_n)$ converge vers $4$.

**Étape 2 — Écarter les propositions fausses.**
La proposition B confond « tendre vers $4$ » et « être égal à $4$ » : une suite qui converge vers $4$ n'est pas nécessairement constante, par exemple $u_n = 4 + \dfrac{1}{n+1}$ converge vers $4$ sans être constante. La proposition C décrit une suite qui tend vers $+\infty$, ce qui n'a rien à voir avec la limite finie $4$. La proposition D confond l'indice $4$ avec la valeur limite $4$ : $u_4$ est un seul terme de la suite, pas sa limite.

**Étape 3 — Conclure.**
La seule proposition correcte est donc la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « La suite $(u_n)$ converge vers $4$. ».`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $n = 0$, $u_0 = (-1)^0 = 1$ ; pour $n = 1$, $u_1 = -1$ ; pour $n = 2$, $u_2 = 1$ ; pour $n = 3$, $u_3 = -1$. Plus généralement, $u_n = 1$ si $n$ est pair et $u_n = -1$ si $n$ est impair.

**Étape 2 — Examiner les trois comportements possibles.**
Les termes ne se rapprochent d'aucun nombre réel fixe : ils prennent indéfiniment les valeurs $1$ et $-1$, sans se stabiliser. Ils ne deviennent pas non plus plus grands que n'importe quel nombre fixé à l'avance, ni plus petits que n'importe quel nombre négatif, puisque tous les termes restent dans l'intervalle $[-1\,;\,1]$.

**Étape 3 — Conclure.**
Aucun des trois comportements types n'est réalisé : la suite $((-1)^n)$ n'a pas de limite.

> **Conclusion.** La suite $((-1)^n)$ n'a pas de limite : la réponse est « non ».`,
    r`**Étape 1 — Étudier la suite $w_n = -3n + 5$.**
Quand $n$ grandit, $-3n$ devient un nombre négatif de plus en plus grand en valeur absolue : par exemple $w_{100} = -295$ et $w_{1000} = -2995$. Les termes deviennent plus petits que n'importe quel nombre négatif fixé à l'avance : la suite $(w_n)$ tend donc vers $-\infty$.

**Étape 2 — Écarter les autres suites.**
Pour $u_n = \dfrac{n+1}{n+2} = 1 - \dfrac{1}{n+2}$, les termes se rapprochent de $1$ : la suite converge vers $1$. Pour $v_n = 2 + \dfrac{1}{n}$, les termes se rapprochent de $2$ : la suite converge vers $2$. Enfin $t_n = (-1)^n$ vaut alternativement $1$ et $-1$ : elle ne se stabilise pas et n'a pas de limite.

**Étape 3 — Conclure.**
La seule suite qui tend vers $-\infty$ est $(w_n)$.

> **Conclusion.** La bonne réponse est la proposition C : « $w_n = -3n + 5$ ».`,
    r`**Étape 1 — Observer les valeurs du tableau.**
Les termes augmentent : $4{,}8182$, puis $4{,}9802$, puis $4{,}9980$, puis $4{,}9998$. Les écarts avec $5$ valent environ $0{,}1818$, puis $0{,}0198$, puis $0{,}0020$, puis $0{,}0002$ : ils deviennent très petits quand $n$ grandit. Tout porte à conjecturer que la suite converge vers $5$.

**Étape 2 — Confirmer par une transformation algébrique.**
On cherche à écrire $u_n$ sous la forme $5$ moins une quantité qui tend vers $0$. Or $5(n+1) = 5n+5$, donc
$$5n+3 = 5(n+1) - 2 \qquad\text{et}\qquad u_n = \frac{5(n+1)-2}{n+1} = 5 - \frac{2}{n+1}.$$

**Étape 3 — Conclure.**
Le quotient $\dfrac{2}{n+1}$ devient aussi petit que l'on veut quand $n$ grandit : $u_n$ devient donc aussi proche que l'on veut de $5$. La conjecture est confirmée.

> **Conclusion.** On conjecture que $\lim\limits_{n \to +\infty} u_n = \boxed{5}$.`,
    r`**Étape 1 — Factoriser le numérateur.**
On développe
$$(n+1)(n+2) = n^2 + 2n + n + 2 = n^2 + 3n + 2,$$
donc $n^2+3n+2 = (n+1)(n+2)$.

**Étape 2 — Simplifier la fraction.**
Pour tout $n \in \mathbb{N}$, on a $n+2 \ge 2$, donc $n+2 \neq 0$. On peut simplifier par $n+2$ :
$$u_n = \frac{(n+1)(n+2)}{n+2} = n+1.$$

**Étape 3 — Interpréter.**
Ainsi $u_n = n+1$ pour tout $n \in \mathbb{N}$ : les termes $1$, $2$, $3$, $4$, etc. deviennent plus grands que n'importe quel nombre fixé à l'avance. La suite $(u_n)$ tend donc vers $+\infty$.

> **Conclusion.** L'expression simplifiée est $\boxed{n+1}$, et la suite tend vers $+\infty$.`,
    r`**Étape 1 — Déterminer la limite de $(u_n)$.**
On réécrit $u_n = \dfrac{n+2-1}{n+2} = 1 - \dfrac{1}{n+2}$. Quand $n$ tend vers $+\infty$, $\dfrac{1}{n+2}$ tend vers $0$, donc la suite $(u_n)$ converge vers $1$.

**Étape 2 — Comparer $(u_n)$ et $(v_n)$.**
Les deux suites coïncident pour tout $n \ge 3$ : $(v_n)$ ne diffère de $(u_n)$ que par trois termes, $v_0$, $v_1$ et $v_2$. Le comportement à l'infini ne dépend pas des premiers termes : modifier un nombre fini de termes ne change ni la nature de la suite, ni sa limite éventuelle. Donc $(v_n)$ converge aussi vers $1$.

**Étape 3 — Écarter les autres propositions.**
La valeur $v_0 = 100$ ne fait pas tendre la suite vers $+\infty$ ; $v_2 = 0$ ne l'attire pas vers $0$ ; les termes particuliers $v_0$, $v_1$, $v_2$ ne détruisent pas la convergence : la proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est la propriété d'unicité de la limite : si une suite possède une limite, celle-ci est unique. Une suite ne peut pas tendre à la fois vers deux réels distincts, ni vers un réel et vers $+\infty$. La proposition A est vraie.

**Étape 2 — Examiner les propositions B et C.**
D'après le cours, le comportement à l'infini ne dépend pas des premiers termes : modifier un nombre fini de termes ne change ni la nature de la suite, ni sa limite éventuelle. La proposition B est donc fausse. La proposition C est une conséquence de l'unicité : tendre vers $+\infty$ exclut de converger vers un réel. C est vraie.

**Étape 3 — Réfuter la proposition D.**
La suite $u_n = (-1)^n$ prend alternativement les valeurs $1$ et $-1$ : elle ne se stabilise pas et ne tend ni vers $+\infty$ ni vers $-\infty$. Elle n'a pas de limite, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si une suite possède une limite, cette limite est unique. » et la proposition C : « Une suite qui tend vers $+\infty$ ne peut pas converger vers un réel. ».`,
    r`**Étape 1 — Identifier la limite $\ell$.**
Quand $n$ grandit, $\dfrac{5}{n+2}$ devient aussi petit que l'on veut. Donc $u_n$ se rapproche de $4$ : la limite est $\ell = 4$, et $u_n < 4$ pour tout $n$.

**Étape 2 — Traduire la condition.**
Comme $u_n < 4$, on a $\lvert u_n - \ell \rvert = 4 - u_n = \dfrac{5}{n+2}$. La condition $\lvert u_n - \ell \rvert < 0{,}01$ équivaut donc à
$$\frac{5}{n+2} < 0{,}01 \iff 5 < 0{,}01\,(n+2) \iff n+2 > 500 \iff n > 498.$$

**Étape 3 — Trouver le plus petit entier $N$.**
Les entiers naturels strictement supérieurs à $498$ sont $499, 500, 501, \ldots$ : le plus petit est $N = 499$. Vérification : pour $n = 498$, $\dfrac{5}{500} = 0{,}01$, la condition n'est pas vérifiée ; pour $n = 499$, $\dfrac{5}{501} \approx 0{,}00998 < 0{,}01$.

> **Conclusion.** Le plus petit entier convenable est $\boxed{499}$.`,
    r`**Étape 1 — Faire apparaître $n+3$ au numérateur.**
On a $3(n+3) = 3n+9$, donc $3n+10 = 3(n+3)+1$. En divisant par $n+3$ :
$$u_n = \frac{3(n+3)+1}{n+3} = 3 + \frac{1}{n+3}.$$

**Étape 2 — Conjecturer la limite et la position des termes.**
Quand $n$ grandit, $\dfrac{1}{n+3}$ devient aussi petit que l'on veut : $u_n$ se rapproche donc de $3$. De plus, $\dfrac{1}{n+3} > 0$, donc $u_n > 3$ pour tout $n \in \mathbb{N}$ : les termes sont tous supérieurs à $3$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse car les termes sont au-dessus de $3$, pas en dessous. La proposition B est fausse : pour $n$ grand, la suite reste proche de $3$, elle ne dépasse pas n'importe quel nombre fixé. La proposition C confond le nombre $10$ du numérateur avec la limite.

> **Conclusion.** La bonne réponse est la proposition D : « La suite converge vers $3$ et tous ses termes sont supérieurs à $3$. ».`,
    r`**Étape 1 — Faire apparaître $n+2$ au numérateur.**
On écrit $a(n+2) = an + 2a$, donc $an + 5 = a(n+2) + (5 - 2a)$. En divisant par $n+2$ :
$$u_n = \frac{a(n+2) + (5-2a)}{n+2} = a + \frac{5-2a}{n+2}.$$

**Étape 2 — Déterminer la limite en fonction de $a$.**
Le nombre $5-2a$ est fixe, indépendant de $n$. Quand $n$ grandit, $\dfrac{5-2a}{n+2}$ devient aussi petit que l'on veut (ou vaut $0$ si $a = 2{,}5$). Ainsi $u_n$ se rapproche de $a$, donc la suite $(u_n)$ converge vers $a$.

**Étape 3 — Utiliser l'unicité de la limite.**
La suite converge vers $4$ et sa limite est $a$ : par unicité de la limite, $a = 4$. On vérifie : pour $a = 4$, $u_n = 4 + \dfrac{5-8}{n+2} = 4 - \dfrac{3}{n+2}$, qui converge bien vers $4$.

> **Conclusion.** La valeur du paramètre est $\boxed{4}$.`,
    r`**Étape 1 — Décrire la situation observée.**
Les points $(n\,;\,u_n)$ sont tous en dessous de la droite d'équation $y = 3$ et s'en rapprochent quand $n$ augmente : les ordonnées $u_n$ sont inférieures à $3$ et deviennent de plus en plus proches de $3$. C'est le comportement d'une suite qui converge vers $3$.

**Étape 2 — Valider les propositions A et B.**
La proposition A est vraie : c'est la lecture graphique de la convergence vers $3$. La proposition B est la traduction intuitive de cette convergence : pour $n$ assez grand, tous les termes $u_n$ sont aussi proches que l'on veut de $3$. B est vraie.

**Étape 3 — Réfuter les propositions C et D.**
Rien n'indique que les points atteignent la droite : au contraire, ils sont situés sous cette droite, donc on ne peut pas conjecturer que $u_n = 3$ à partir d'un certain rang. C est fausse. Enfin les points se rapprochent de la droite d'équation $y = 3$ et ne montent pas indéfiniment : la suite ne tend pas vers $+\infty$, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite $(u_n)$ converge vers $3$. » et la proposition B : « Pour $n$ assez grand, tous les termes $u_n$ sont aussi proches que l'on veut de $3$. ».`,
    r`**Étape 1 — Factoriser numérateur et dénominateur.**
On développe $(2n-1)(n+2) = 2n^2+4n-n-2 = 2n^2+3n-2$ et $(n-1)(n+2) = n^2+2n-n-2 = n^2+n-2$. Donc
$$u_n = \frac{(2n-1)(n+2)}{(n-1)(n+2)}.$$

**Étape 2 — Simplifier pour $n \ge 2$.**
Pour $n \ge 2$, on a $n+2 \ge 4$, donc $n+2 \neq 0$ et on peut simplifier :
$$u_n = \frac{2n-1}{n-1}.$$

**Étape 3 — Faire apparaître la limite.**
On écrit $2n-1 = 2(n-1)+1$, d'où
$$u_n = \frac{2(n-1)+1}{n-1} = 2 + \frac{1}{n-1}.$$
Quand $n$ grandit, $\dfrac{1}{n-1}$ devient aussi petit que l'on veut : $u_n$ se rapproche de $2$. Comme $\dfrac{1}{n-1} > 0$ pour $n \ge 2$, les termes restent supérieurs à $2$.

> **Conclusion.** On conjecture que $\lim\limits_{n \to +\infty} u_n = \boxed{2}$.`,
    r`**Étape 1 — Calculer quelques termes.**
On a $u_0 = 2 + 1 = 3$, $u_1 = 2 - \dfrac{1}{2} = 1{,}5$, $u_2 = 2 + \dfrac{1}{3} \approx 2{,}33$, $u_3 = 2 - \dfrac{1}{4} = 1{,}75$, et $u_{100} \approx 2{,}0099$, $u_{101} \approx 1{,}9902$. Les termes encadrent $2$ et s'en rapprochent.

**Étape 2 — Majorer l'écart à $2$.**
Pour tout $n \in \mathbb{N}$,
$$\lvert u_n - 2 \rvert = \left\lvert \frac{(-1)^n}{n+1} \right\rvert = \frac{1}{n+1}.$$
Or $\dfrac{1}{n+1}$ devient aussi petit que l'on veut quand $n$ grandit : pour $n$ assez grand, tous les termes $u_n$ sont aussi proches que l'on veut de $2$. La suite converge donc vers $2$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : l'alternance du signe ne fait que placer les termes tantôt au-dessus, tantôt en dessous de $2$, sans empêcher la convergence. La proposition C confond le premier terme $u_0 = 3$ avec la limite. La proposition D est fausse : les termes restent entre $1{,}5$ et $3$.

> **Conclusion.** La bonne réponse est la proposition B : « La suite converge vers $2$. ».`,
    r`**Étape 1 — Faire apparaître $n+2$ au numérateur.**
On calcule $4(n+2) = 4n+8$. Pour retrouver $4n-3$, on retranche $11$ :
$$4n-3 = 4n+8-11 = 4(n+2)-11.$$

**Étape 2 — Diviser par $n+2$.**
Pour tout $n \in \mathbb{N}$, $n+2 \neq 0$, donc
$$u_n = \frac{4(n+2)-11}{n+2} = \frac{4(n+2)}{n+2} - \frac{11}{n+2} = 4 - \frac{11}{n+2}.$$
On a donc $a = 4$ et $b = -11$.

**Étape 3 — Interpréter et vérifier.**
Quand $n$ grandit, $\dfrac{11}{n+2}$ devient aussi petit que l'on veut : $u_n$ devient aussi proche que l'on veut de $4$, par valeurs inférieures. Vérification pour $n = 0$ : $\dfrac{4 \times 0 - 3}{0+2} = -1{,}5$ et $4 - \dfrac{11}{2} = -1{,}5$.

> **Conclusion.** On obtient $u_n = \boxed{4-11/(n+2)}$, c'est-à-dire $4 - \dfrac{11}{n+2}$ avec $a = 4$ et $b = -11$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
Pour tout entier $n \ge 1$, posons $u_n = 1 + \dfrac{(-1)^n}{n}$. Calculons les premiers termes : $u_1 = 1 - 1 = 0$, $u_2 = 1 + \dfrac{1}{2} = 1{,}5$, $u_3 = 1 - \dfrac{1}{3} \approx 0{,}67$, $u_4 = 1 + \dfrac{1}{4} = 1{,}25$. La suite descend, monte, redescend : elle n'est pas monotone.

**Étape 2 — Montrer que ce contre-exemple converge.**
Pour tout $n \ge 1$,
$$\lvert u_n - 1 \rvert = \left\lvert \frac{(-1)^n}{n} \right\rvert = \frac{1}{n}.$$
Quand $n$ grandit, $\dfrac{1}{n}$ devient aussi petit que l'on veut : tous les termes $u_n$ deviennent aussi proches que l'on veut de $1$. La suite $(u_n)$ converge donc vers $1$ sans être monotone.

**Étape 3 — Conclure.**
Le contre-exemple réfute l'affirmation : une suite non monotone peut très bien converger.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Multiplier par la quantité conjuguée.**
Pour tout $n \in \mathbb{N}$, $\sqrt{n+1}-\sqrt{n} > 0$. En multipliant le numérateur et le dénominateur par $\sqrt{n+1}+\sqrt{n}$ :
$$u_n = \frac{\sqrt{n+1}+\sqrt{n}}{(\sqrt{n+1}-\sqrt{n})(\sqrt{n+1}+\sqrt{n})} = \frac{\sqrt{n+1}+\sqrt{n}}{(n+1)-n} = \sqrt{n+1}+\sqrt{n}.$$

**Étape 2 — Conjecturer le comportement à l'infini.**
Quand $n$ grandit, $\sqrt{n+1}$ et $\sqrt{n}$ deviennent plus grands que n'importe quel nombre fixé à l'avance : la suite $(u_n)$ tend donc vers $+\infty$.

**Étape 3 — Chercher le plus petit entier $N$ tel que $u_N > 10$.**
La suite est croissante, comme somme de deux quantités croissantes. On teste autour de $N = 25$ :
$$u_{24} = \sqrt{25}+\sqrt{24} = 5 + 2\sqrt{6} \approx 9{,}899 < 10, \qquad u_{25} = \sqrt{26}+5 \approx 10{,}099 > 10.$$
Comme la suite est croissante, $u_n > 10$ pour tout $n \ge 25$, et $N = 24$ ne convient pas. Le plus petit entier cherché est donc $25$.

> **Conclusion.** Le plus petit entier tel que $u_N > 10$ est $\boxed{25}$.`,
    r`**Étape 1 — Traiter le cas $n$ pair.**
Si $n$ est pair, $(-1)^n = 1$, donc
$$u_n = \frac{2-n}{n+1} = \frac{-(n+1)+3}{n+1} = -1 + \frac{3}{n+1}.$$
La proposition B est vraie. Quand $n$ grandit en restant pair, $\dfrac{3}{n+1}$ tend vers $0$, donc $u_n$ s'approche de $-1$.

**Étape 2 — Traiter le cas $n$ impair.**
Si $n$ est impair, $(-1)^n = -1$, donc
$$u_n = \frac{2+n}{n+1} = \frac{(n+1)+1}{n+1} = 1 + \frac{1}{n+1}.$$
La proposition C est vraie. Quand $n$ grandit en restant impair, $u_n$ s'approche de $1$. La proposition D est donc vraie aussi.

**Étape 3 — Réfuter la proposition A.**
Pour $n = 100$, $u_{100} = -1 + \dfrac{3}{101} \approx -0{,}97$ ; pour $n = 101$, $u_{101} = 1 + \dfrac{1}{102} \approx 1{,}01$. Les termes d'indice pair restent proches de $-1$ et ceux d'indice impair de $1$ : la suite ne se stabilise pas et n'a pas de limite, donc elle ne converge pas vers $0$. A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour $n$ pair, $u_n = -1 + \dfrac{3}{n+1}$. », la proposition C : « Pour $n$ impair, $u_n = 1 + \dfrac{1}{n+1}$. » et la proposition D : « Les termes d'indice pair s'approchent de $-1$ et ceux d'indice impair s'approchent de $1$. ».`,
    r`**Étape 1 — Établir l'écriture de $u_n$.**
On développe $3(n+1)^2 = 3(n^2+2n+1) = 3n^2+6n+3$. Donc
$$3n^2+4n+2 = 3(n+1)^2 - (2n+1), \qquad u_n = 3 - \frac{2n+1}{(n+1)^2}.$$

**Étape 2 — Conjecturer la limite.**
Pour $n$ grand, $(n+1)^2$ croît beaucoup plus vite que $2n+1$ : le quotient $\dfrac{2n+1}{(n+1)^2}$ devient aussi petit que l'on veut. Ainsi $u_n$ se rapproche de $3$, et $u_n < 3$ pour tout $n$.

**Étape 3 — Résoudre l'inéquation $u_n > 2{,}9$.**
$$3 - \frac{2n+1}{(n+1)^2} > 2{,}9 \iff \frac{2n+1}{(n+1)^2} < 0{,}1 \iff 10(2n+1) < (n+1)^2.$$
Or $10(2n+1) < n^2+2n+1 \iff n^2 - 18n - 9 > 0$. Les racines de $n^2-18n-9$ sont $9 - 3\sqrt{10}$ et $9 + 3\sqrt{10} \approx 18{,}49$. Pour $n \in \mathbb{N}$, l'inégalité équivaut donc à $n \ge 19$.

**Étape 4 — Vérifier.**
$u_{18} = 3 - \dfrac{37}{361} \approx 2{,}8975 < 2{,}9$ et $u_{19} = 3 - \dfrac{39}{400} = 2{,}9025 > 2{,}9$. Le plus petit entier convenable est bien $19$.

> **Conclusion.** Le plus petit entier tel que $u_n > 2{,}9$ pour tout $n \ge N$ est $\boxed{19}$.`,
    r`**Étape 1 — Étudier $a_n = \dfrac{4n-1}{n+1}$.**
On écrit $4(n+1) = 4n+4$, donc $4n-1 = 4(n+1) - 5$ et
$$a_n = 4 - \frac{5}{n+1}.$$
Quand $n$ grandit, $\dfrac{5}{n+1}$ tend vers $0$, donc $(a_n)$ converge vers $4$. La proposition A est vraie.

**Étape 2 — Examiner $b_n = (-1)^n + \dfrac{1}{n}$.**
Pour $n$ pair, $b_n = 1 + \dfrac{1}{n}$ s'approche de $1$ ; pour $n$ impair, $b_n = -1 + \dfrac{1}{n}$ s'approche de $-1$. Les termes ne se stabilisent pas et ne tendent ni vers $+\infty$ ni vers $-\infty$ : $(b_n)$ n'a pas de limite. B est fausse.

**Étape 3 — Examiner $c_n = \dfrac{n^2+2n}{n+1} - n$.**
On a $(n+1)^2 = n^2+2n+1$, donc $\dfrac{n^2+2n}{n+1} = \dfrac{(n+1)^2-1}{n+1} = n+1 - \dfrac{1}{n+1}$. Ainsi
$$c_n = 1 - \frac{1}{n+1},$$
qui converge vers $1$ et non vers $+\infty$. C est fausse.

**Étape 4 — Conclure pour D.**
La proposition D est la propriété du cours : modifier un nombre fini de termes d'une suite ne change ni sa nature ni sa limite. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite de terme général $\dfrac{4n-1}{n+1}$ converge vers $4$. » et la proposition D : « Modifier un nombre fini de termes de la suite de terme général $\dfrac{4n-1}{n+1}$ ne change pas sa limite. ».`,
  ],
  "1re-suites-limites-intuitives-s1": [
    r`**Étape 1 — Appliquer la règle selon la position de $q$ par rapport à $1$.**
Pour $u_n=\left(\dfrac54\right)^n$, on a $q=\dfrac54>1$, donc $u_n$ tend vers $+\infty$. Pour $w_n=1^n$, la suite est constante égale à $1$, donc tend vers $1$. Pour $t_n=(-1)^n$, les termes valent alternativement $1$ et $-1$ : la suite n'a pas de limite. Enfin, $v_n=\left(\dfrac45\right)^n$ a une raison $q=\dfrac45$ telle que $0<q<1$.

**Étape 2 — Conclure pour $v_n$ et éliminer les autres propositions.**
Comme $0<\dfrac45<1$, la suite $v_n=\left(\dfrac45\right)^n$ tend vers $0$. Les propositions A, C et D ne conviennent donc pas : A diverge vers $+\infty$, C tend vers $1$ et D n'a pas de limite.

**Étape 3 — Vérification par les premiers termes.**
On a $v_0=1$, $v_1=0{,}8$, $v_2=0{,}64$, $v_3=0{,}512$ : les termes diminuent et se rapprochent bien de $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $v_n=\left(\dfrac{4}{5}\right)^n$ ».`,
    r`**Étape 1 — Identifier la raison et l'indice.**
La suite est géométrique de raison $q=\dfrac52$ et $u_n=q^n$. Le terme demandé est $u_3=q^3$.

**Étape 2 — Calculer la puissance.**
$$u_3=\left(\frac52\right)^3=\frac{5^3}{2^3}=\frac{125}{8}=15{,}625.$$

**Étape 3 — Vérifier par le produit.**
On retrouve $u_3=u_2\times\dfrac52=\dfrac{25}{4}\times\dfrac52=\dfrac{125}{8}$. La valeur exacte est donc $15{,}625$.

> **Conclusion.** Le terme $u_3$ vaut $\boxed{15{,}625}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n=(-1)^n$, on a $u_0=(-1)^0=1$, $u_1=-1$, $u_2=1$, $u_3=-1$. Plus généralement, $u_{2k}=1$ et $u_{2k+1}=-1$ pour tout entier $k\ge0$.

**Étape 2 — Montrer que la suite n'a pas de limite.**
Les termes de rang pair valent tous $1$ et tendent donc vers $1$, tandis que les termes de rang impair valent tous $-1$ et tendent vers $-1$. Une suite qui admet une limite aurait toutes ses suites extraites convergent vers cette même limite. Ici $1\neq-1$, donc la suite $(u_n)$ n'a pas de limite.

**Étape 3 — Interpréter avec le cours.**
On est dans le cas $q=-1$ : $q^n$ alterne entre $1$ et $-1$. La suite n'est donc pas convergente et la réponse à la question est négative.

> **Conclusion.** La suite $(u_n)$ n'admet pas de limite : la réponse est « non ».`,
    r`**Étape 1 — Factoriser par $u_n$.**
On a $u_n=\left(\dfrac43\right)^n$ et $u_{n+1}=\left(\dfrac43\right)^{n+1}=\dfrac43\times\left(\dfrac43\right)^n$. Ainsi
$$u_{n+1}-u_n=\left(\frac43\right)^n\left(\frac43-1\right)=\left(\frac43\right)^n\times\frac13.$$

**Étape 2 — Simplifier et vérifier le signe.**
On obtient $u_{n+1}-u_n=\dfrac13\left(\dfrac43\right)^n$. Comme $\dfrac43>1$, cette différence est strictement positive pour tout $n$ : la suite $(u_n)$ est croissante, ce qui est cohérent avec le fait qu'elle tend vers $+\infty$.

**Étape 3 — Contrôler sur un exemple.**
Pour $n=0$ : $u_1-u_0=\dfrac43-1=\dfrac13$, ce que donne aussi la formule $\dfrac13\times\left(\dfrac43\right)^0=\dfrac13$.

> **Conclusion.** On a $u_{n+1}-u_n=\boxed{(1/3)\times(4/3)^n}$.`,
    r`**Étape 1 — Étudier le sens de variation.**
Ici $q=\dfrac45$, donc $0<q<1$. Pour tout $n\ge0$,
$$u_{n+1}-u_n=\left(\frac45\right)^n\left(\frac45-1\right)=-\frac15\left(\frac45\right)^n<0.$$
La suite $(u_n)$ est donc strictement décroissante.

**Étape 2 — Déterminer la limite.**
Comme $0<\dfrac45<1$, le cours indique que $\left(\dfrac45\right)^n$ tend vers $0$. La suite est donc décroissante et sa limite est $0$.

**Étape 3 — Éliminer les autres propositions.**
B est fausse car la suite décroît au lieu de croître. C est fausse car la limite est $0$ et non $1$. D est fausse car $u_0=1$ et $u_1=\dfrac45$ : la suite n'est pas constante.

> **Conclusion.** La bonne réponse est la proposition A : « décroissante et de limite $0$ ».`,
    r`**Étape 1 — Écrire la raison sous la forme $1+a$.**
On a $\dfrac54=1+\dfrac14$, donc $a=\dfrac14>0$. La minoration admise donne, pour tout entier $n\ge0$,
$$\left(\frac54\right)^n\ge1+n\times\frac14=1+\frac n4.$$

**Étape 2 — Résoudre l'inégalité.**
Pour que la minoration garantisse $\left(\dfrac54\right)^n>50$, il suffit que
$$1+\frac n4>50\iff \frac n4>49\iff n>196.$$
Le plus petit entier vérifiant cette condition est donc $n=197$.

**Étape 3 — Vérifier le rang trouvé.**
Pour $n=197$, la minoration vaut $1+\dfrac{197}{4}=1+49{,}25=50{,}25>50$. Pour $n=196$, elle vaut exactement $1+49=50$, ce qui ne permet pas de conclure strictement. Ainsi $197$ est bien le plus petit entier convenant.

> **Conclusion.** Le plus petit entier $n$ tel que la minoration garantisse l'inégalité est $\boxed{197}$.`,
    r`**Étape 1 — Reconnaître le cas $-1<q<0$.**
Ici $q=-\dfrac34$, donc $-1<q<0$. Le cours indique que dans ce cas $q^n$ tend vers $0$ en changeant alternativement de signe. La proposition A est donc vraie.

**Étape 2 — Vérifier l'alternance des signes.**
On écrit $u_n=(-1)^n\left(\dfrac34\right)^n$. Le facteur $\left(\dfrac34\right)^n$ est strictement positif, tandis que $(-1)^n$ vaut $1$ si $n$ est pair et $-1$ si $n$ est impair. Les termes changent donc bien de signe à chaque rang : B est vraie.

**Étape 3 — Réfuter C et D.**
La suite n'est pas décroissante : $u_0=1$, $u_1=-0{,}75$ puis $u_2=0{,}5625>u_1$, donc elle remonte au rang $2$. C est fausse. Enfin, comme $\left(\dfrac34\right)^n$ tend vers $0$, les termes se rapprochent de $0$ et non de $-\infty$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite $(u_n)$ tend vers $0$. » et la proposition B : « Les termes de la suite changent alternativement de signe. ».`,
    r`**Étape 1 — Utiliser les puissances inverses.**
On remarque que $\dfrac23$ est l'inverse de $\dfrac32$. Pour tout entier $n\ge0$,
$$\left(\frac23\right)^n=\frac{1}{\left(\frac32\right)^n}.$$

**Étape 2 — Remplacer par la valeur donnée.**
Pour $n=8$,
$$\left(\frac23\right)^8=\frac{1}{\left(\frac32\right)^8}=\frac{1}{25{,}628\,906\,25}\approx0{,}039\,018.$$

**Étape 3 — Arrondir au millième.**
Le chiffre des millièmes est $9$ et le chiffre suivant est $0$, donc l'arrondi au millième est $0{,}039$. On vérifie que $0{,}039\times25{,}628\,906\,25\approx0{,}999\,5$, proche de $1$.

> **Conclusion.** Une valeur approchée de $\left(\dfrac23\right)^8$ arrondie au millième est $\boxed{0{,}039}$.`,
    r`**Étape 1 — Exprimer les termes de rang pair.**
On a $u_n=\left(-\dfrac54\right)^n$, donc
$$u_{2n}=\left(-\frac54\right)^{2n}=\left(\frac54\right)^{2n}=\left(\frac{25}{16}\right)^n.$$
La raison $\dfrac{25}{16}$ est strictement supérieure à $1$, donc $u_{2n}$ tend vers $+\infty$.

**Étape 2 — Exprimer les termes de rang impair.**
De même,
$$u_{2n+1}=-\frac54\times\left(\frac{25}{16}\right)^n.$$
Le facteur $\left(\dfrac{25}{16}\right)^n$ tend vers $+\infty$ et il est multiplié par $-\dfrac54<0$, donc $u_{2n+1}$ tend vers $-\infty$.

**Étape 3 — Conclure et éliminer les autres propositions.**
La suite $(u_n)$ alterne donc entre des valeurs positives de plus en plus grandes et des valeurs négatives de valeur absolue de plus en plus grande : elle n'a pas de limite. Les propositions A, B et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $(u_{2n})$ tend vers $+\infty$ et $(u_{2n+1})$ tend vers $-\infty$. ».`,
    r`**Étape 1 — Passer à l'inverse dans l'inégalité.**
Pour tout $n\ge0$, $v_n=\left(\dfrac43\right)^n\ge1+\dfrac n3>0$. Comme $u_n=\dfrac{1}{v_n}$ et que $v_n>0$, on obtient
$$0<u_n\le\frac{1}{1+\frac n3}.$$

**Étape 2 — Majorer par $\dfrac{1}{10}$ et résoudre.**
La minoration garantit $u_n<\dfrac{1}{10}$ dès que
$$\frac{1}{1+\frac n3}<\frac{1}{10}\iff 1+\frac n3>10\iff \frac n3>9\iff n>27.$$
Le plus petit entier satisfaisant $n>27$ est $n=28$.

**Étape 3 — Vérifier le rang limite.**
Pour $n=28$, la majoration vaut $\dfrac{1}{1+\frac{28}{3}}=\dfrac{3}{31}\approx0{,}0968<\dfrac{1}{10}$. Pour $n=27$, elle vaut exactement $\dfrac{1}{10}$, ce qui ne suffit pas pour une inégalité stricte. La réponse est donc bien $28$.

> **Conclusion.** Le plus petit entier $n$ tel que la minoration garantisse $u_n<\dfrac{1}{10}$ est $\boxed{28}$.`,
    r`**Étape 1 — Examiner les deux cas particuliers.**
Pour $n\ge1$, $u_n=0^n=0$ : la suite $(u_n)$ est constante égale à $0$, donc sa limite est $0$. La proposition A est vraie. Pour tout $n\ge0$, $v_n=1^n=1$ : la suite $(v_n)$ est constante égale à $1$, donc tend vers $1$ et non vers $0$. La proposition B est fausse.

**Étape 2 — Étudier les deux raisons comprises entre $0$ et $1$.**
On a $0<\dfrac{\sqrt2}{2}<1$, donc la suite $w_n=\left(\dfrac{\sqrt2}{2}\right)^n$ tend vers $0$ : C est vraie. De même, $-1<-\dfrac12<0$, donc $t_n=\left(-\dfrac12\right)^n$ tend vers $0$ en alternant de signe : D est vraie.

**Étape 3 — Récapituler.**
Les suites qui tendent vers $0$ sont donc $u_n$, $w_n$ et $t_n$, soit les propositions A, C et D. Seule $v_n$ tend vers $1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=0^n$ pour $n\ge1$ », la proposition C : « $w_n=\left(\dfrac{\sqrt{2}}{2}\right)^n$ pour $n\ge0$ » et la proposition D : « $t_n=\left(-\dfrac{1}{2}\right)^n$ pour $n\ge0$ ».`,
    r`**Étape 1 — Calculer $q-1$.**
Ici $q=-\dfrac23$, donc
$$q-1=-\frac23-1=-\frac23-\frac33=-\frac53.$$

**Étape 2 — Appliquer la formule de la différence.**
On sait que $u_{n+1}-u_n=u_n(q-1)$ avec $u_n=\left(-\dfrac23\right)^n$. En remplaçant,
$$u_{n+1}-u_n=\left(-\frac23\right)^n\times\left(-\frac53\right).$$

**Étape 3 — Vérifier sur les premiers termes et interpréter.**
Pour $n=0$, $u_1-u_0=-\dfrac23-1=-\dfrac53$, ce qui correspond à la formule. Pour $n=1$, $u_2-u_1=\dfrac49+\dfrac23=\dfrac{10}{9}$ et la formule donne $\left(-\dfrac23\right)\times\left(-\dfrac53\right)=\dfrac{10}{9}$. La différence change donc de signe selon la parité de $n$.

> **Conclusion.** On a $u_{n+1}-u_n=\boxed{(-5/3)\times(-2/3)^n}$.`,
    r`**Étape 1 — Passer en revue les comportements du cours.**
Si $-1<q<1$, alors $q^n$ tend vers $0$ : la limite est finie, et $q=0$ est inclus. Si $q=1$, alors $q^n=1$ pour tout $n\ge1$ : la limite vaut $1$, finie elle aussi. En revanche, si $q>1$, $q^n$ tend vers $+\infty$ ; si $q=-1$, la suite alterne entre $1$ et $-1$ et n'a pas de limite ; si $q<-1$, elle alterne de signe avec une valeur absolue qui tend vers $+\infty$ et n'a pas de limite.

**Étape 2 — Assembler les valeurs de $q$ convenables.**
Les valeurs donnant une limite finie sont donc celles de l'intervalle $]-1\,;\,1]$ : $-1$ est exclu, tandis que $1$ est inclus.

**Étape 3 — Éliminer les autres intervalles.**
A contient $-1$, qui ne convient pas. C oublie les raisons strictement négatives comprises entre $-1$ et $0$, qui donnent pourtant une limite nulle. D oublie la valeur $q=1$, pour laquelle la suite stationne à $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $q\in]-1\,;\,1]$ ».`,
    r`**Étape 1 — Justifier les deux premières propositions.**
Pour $q>1$, on a $q^n>0$ et $q-1>0$, donc
$$q^{n+1}-q^n=q^n(q-1)>0.$$
La proposition A est vraie. Pour $0<q<1$, on a encore $q^n>0$ mais $q-1<0$, donc $q^{n+1}-q^n<0$ : la suite $(q^n)$ est strictement décroissante. B est vraie et C, qui annonce une différence positive, est fausse.

**Étape 2 — Analyser la dernière affirmation.**
Si une suite est croissante et que tous ses termes sont supérieurs à $2$, alors chaque terme reste supérieur à $2>0$ : une telle suite ne peut pas s'approcher de $0$. La proposition D est donc vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D. La proposition C est la seule fausse : elle confond le signe de $q-1$ avec celui de $1-q$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $q>1$, on a $q^{n+1}-q^n=q^n(q-1)>0$. », la proposition B : « Pour $0<q<1$, la suite $(q^n)$ est décroissante. » et la proposition D : « Une suite croissante dont tous les termes sont supérieurs à $2$ ne peut pas tendre vers $0$. ».`,
    r`**Étape 1 — Poser la minoration.**
On a $q=\sqrt2=1+(\sqrt2-1)$ avec $a=\sqrt2-1>0$. La minoration admise donne, pour tout $n\ge0$,
$$q^n\ge1+n(\sqrt2-1).$$

**Étape 2 — Résoudre l'inégalité.**
Pour que la minoration garantisse $q^n>100$, il suffit que
$$1+n(\sqrt2-1)>100\iff n(\sqrt2-1)>99\iff n>\frac{99}{\sqrt2-1}.$$
En multipliant le numérateur et le dénominateur par $\sqrt2+1$, on obtient
$$\frac{99}{\sqrt2-1}=99(\sqrt2+1)\approx99\times2{,}414\,213\,56\approx239{,}007.$$

**Étape 3 — Identifier le plus petit entier.**
Le plus petit entier strictement supérieur à $239{,}007$ est $240$. On vérifie qu'au rang $239$ la minoration vaut environ $99{,}997<100$, tandis qu'au rang $240$ elle vaut environ $100{,}411>100$.

> **Conclusion.** Le plus petit entier $n$ tel que la minoration garantisse $(\sqrt2)^n>100$ est $\boxed{240}$.`,
    r`**Étape 1 — Analyser l'erreur de l'élève.**
L'élève remplace $q=-\dfrac43$ par $\lvert q\rvert=\dfrac43$ et applique le cas $q>1$. Il oublie le facteur $(-1)^n$ dans l'écriture
$$q^n=\left(-\frac43\right)^n=(-1)^n\left(\frac43\right)^n.$$

**Étape 2 — Étudier séparément le signe et la valeur absolue.**
Le facteur $(-1)^n$ fait alterner le signe : les termes de rang pair sont positifs, ceux de rang impair sont négatifs. En revanche, $\left(\dfrac43\right)^n$ tend vers $+\infty$ car $\dfrac43>1$, donc $\lvert q^n\rvert=\left(\dfrac43\right)^n$ tend vers $+\infty$.

**Étape 3 — Conclure et éliminer les autres propositions.**
La suite ne tend ni vers $+\infty$, ni vers $0$, ni vers une constante : elle alterne des valeurs positives et négatives de valeur absolue croissante, donc elle n'a pas de limite. Seule la proposition D décrit correctement cette situation.

> **Conclusion.** La bonne réponse est la proposition D : « Il a négligé le facteur $(-1)^n$ : la suite n'a pas de limite, car $\lvert q^n\rvert$ tend vers $+\infty$ en alternant de signe. ».`,
    r`**Étape 1 — Exprimer la valeur absolue de $u_n$.**
On a $u_n=\left(-\dfrac53\right)^n=(-1)^n\left(\dfrac53\right)^n$. Comme $\left(\dfrac53\right)^n>0$, on a $\lvert u_n\rvert=\left(\dfrac53\right)^n$. La minoration admise donne donc, pour tout $n\ge0$,
$$\lvert u_n\rvert\ge1+\frac{2n}{3}.$$

**Étape 2 — Résoudre l'inégalité stricte.**
Pour que la minoration garantisse $\lvert u_n\rvert>100$, il suffit que
$$1+\frac{2n}{3}>100\iff \frac{2n}{3}>99\iff n>148{,}5.$$
Les entiers $n$ convenant sont donc ceux tels que $n\ge149$.

**Étape 3 — Tenir compte de la parité demandée.**
Le plus petit entier pair supérieur ou égal à $149$ est $N=150$. Vérifions : au rang $148$, la minoration vaut $1+\dfrac{296}{3}=\dfrac{299}{3}\approx99{,}67<100$, donc $148$ ne convient pas ; au rang $150$, elle vaut $1+100=101>100$, et elle est croissante en $n$, donc elle reste supérieure à $100$ pour tout $n\ge150$.

**Étape 4 — Déterminer le signe de $u_N$.**
Comme $N=150$ est pair, $(-1)^{150}=1$ et $u_{150}=\left(\dfrac53\right)^{150}>0$. Le terme $u_N$ est donc positif.

> **Conclusion.** Le plus petit entier pair $N$ convenant est $\boxed{150}$, et $u_N$ est positif.`,
    r`**Étape 1 — Calculer $v_n$ en fonction de $q^2$.**
On a $v_n=u_{2n}=q^{2n}=\left(q^2\right)^n$. La suite $(v_n)$ est donc géométrique de raison $Q=q^2$.

**Étape 2 — Localiser la nouvelle raison $Q$.**
Comme $-1<q<0$, on a $0<q^2<1$, c'est-à-dire $0<Q<1$. D'après le cours, une suite géométrique de raison $Q$ telle que $0<Q<1$ est décroissante, ses termes sont strictement positifs et elle tend vers $0$. Les propositions A, C et D sont donc fausses.

**Étape 3 — Vérifier sur un exemple.**
Avec $q=-\dfrac12$, on obtient $Q=\dfrac14$ et $v_n=\left(\dfrac14\right)^n$ : $v_0=1$, $v_1=0{,}25$, $v_2=0{,}0625$. La suite est bien décroissante, positive et tend vers $0$, ce qui confirme la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $(v_n)$ est décroissante, positive et tend vers $0$. ».`,
    r`**Étape 1 — Établir la minoration de $u_n$.**
On écrit $\dfrac{11}{10}=1+\dfrac{1}{10}$ avec $a=\dfrac{1}{10}>0$. La minoration admise donne, pour tout $n\ge0$,
$$u_n=\left(\frac{11}{10}\right)^n\ge1+\frac{n}{10}.$$

**Étape 2 — Majorer $v_n$.**
Comme $v_n=\left(\dfrac{10}{11}\right)^n=\dfrac{1}{u_n}$ et que $u_n\ge1+\dfrac{n}{10}>0$, on obtient
$$0<v_n\le\frac{1}{1+\frac{n}{10}}.$$

**Étape 3 — Traduire les deux conditions au rang $N$.**
Pour que la minoration garantisse $u_n>500$ pour tout $n\ge N$, il suffit que $1+\dfrac{N}{10}>500$, soit $\dfrac{N}{10}>499$, c'est-à-dire $N>4990$. Pour la seconde condition, la majoration de $v_n$ est strictement inférieure à $\dfrac{1}{500}$ exactement sous la même condition :
$$\frac{1}{1+\frac{N}{10}}<\frac{1}{500}\iff 1+\frac{N}{10}>500\iff N>4990.$$
La minoration de $u_n$ est croissante et la majoration de $v_n$ est décroissante : ces inégalités restent donc vraies pour tout $n\ge N$.

**Étape 4 — Conclure sur le plus petit entier.**
Le plus petit entier strictement supérieur à $4990$ est $N=4991$. On vérifie qu'au rang $4991$, $1+\dfrac{4991}{10}=500{,}1>500$, tandis qu'au rang $4990$ la minoration vaut exactement $500$, ce qui ne donne pas l'inégalité stricte. Cette valeur illustre la divergence très lente de $\left(\dfrac{11}{10}\right)^n$.

> **Conclusion.** Le plus petit entier $N$ tel que les encadrements précédents garantissent les deux inégalités pour tout $n\ge N$ est $\boxed{4991}$.`,
    r`**Étape 1 — Étudier la limite selon $q$.**
Si $-1<q<1$, alors $q^n$ tend vers $0$, y compris pour $q=0$ puisque $0^n=0$ pour $n\ge1$ : A est vraie. Si $q=1$, la limite est $1$, donc la condition « tend vers $0$ » exclut bien $q=1$. Pour $q>1$, la suite tend vers $+\infty$, et pour $q\le-1$, elle n'a pas de limite : elle ne tend donc pas vers $0$.

**Étape 2 — Étudier l'alternance du signe.**
Pour $q<0$, on a $q^n=(-1)^n\lvert q\rvert^n$ avec $\lvert q\rvert^n>0$ : le signe alterne à chaque rang. Réciproquement, si $q\ge0$, tous les termes sont positifs ou nuls, donc le signe n'alterne pas. B est vraie.

**Étape 3 — Étudier l'absence de limite.**
La suite n'a pas de limite exactement lorsque $q=-1$ (alternance $1,-1$) ou $q<-1$ (alternance de signe avec $\lvert q^n\rvert$ tendant vers $+\infty$), c'est-à-dire lorsque $q\le-1$ : C est vraie. Enfin, pour $-1<q<0$, la suite n'est pas décroissante : par exemple avec $q=-\dfrac12$, $u_1=-\dfrac12$, $u_2=\dfrac14$ et $u_3=-\dfrac18$, donc $u_2>u_1$ puis $u_3<u_2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite $(u_n)$ tend vers $0$ si et seulement si $-1<q<1$. », la proposition B : « Les termes de $(u_n)$ changent alternativement de signe si et seulement si $q<0$. » et la proposition C : « La suite $(u_n)$ n'a pas de limite si et seulement si $q\le-1$. ».`,
  ],
  "1re-suites-limites-intuitives-s2": [
    r`**Étape 1 — Relire les comportements de référence.**
D'après le cours, les suites $(n^2)$, $(\sqrt{n})$ et $(2^n)$ tendent vers $+\infty$. En changeant le signe, $(-n^2)$ tend vers $-\infty$. Une suite arithmétique $u_n=u_0+nr$ tend vers $+\infty$ si $r>0$ et vers $-\infty$ si $r<0$.

**Étape 2 — Examiner chaque proposition.**
A : $u_n=-n^2$ tend vers $-\infty$ et non vers $+\infty$. C : $u_n=1-2n$ est arithmétique de raison $r=-2<0$, donc tend vers $-\infty$. D : pour $n$ pair, $(-1)^n n=n$ devient aussi grand que l'on veut, tandis que pour $n$ impair, $(-1)^n n=-n$ devient aussi petit que l'on veut : cette suite n'a pas de limite.

**Étape 3 — Conclure pour la proposition B.**
Pour tout réel $M>0$, $\sqrt{n}>M$ dès que $n>M^2$. Donc $u_n=\sqrt{n}$ dépasse n'importe quel réel $M$ fixé à l'avance : elle tend vers $+\infty$.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n=\sqrt{n}$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour une suite arithmétique, $u_n=u_0+nr=3+4n$. Comme la raison $r=4$ est strictement positive, la suite tend vers $+\infty$ : elle finira donc par dépasser $100$.

**Étape 2 — Résoudre l'inéquation.**
$$3+4n>100 \iff 4n>97 \iff n>\frac{97}{4}=24{,}25.$$
Le plus petit entier strictement supérieur à $24{,}25$ est $25$.

**Étape 3 — Vérifier le rang trouvé.**
On calcule $u_{24}=3+4\times24=99<100$ et $u_{25}=3+4\times25=103>100$. Le rang $24$ ne convient pas, le rang $25$ convient, et comme la suite est croissante, tous les rangs suivants conviennent aussi.

> **Conclusion.** Le plus petit entier tel que $u_n>100$ est $\boxed{25}$.`,
    r`**Étape 1 — Revenir à la définition de la limite $-\infty$.**
Dire que $(u_n)$ tend vers $-\infty$ signifie que, pour tout réel $M$ fixé à l'avance, $u_n<M$ dès que $n$ est assez grand.

**Étape 2 — Traduire l'inégalité.**
$$u_n < M \iff 7-2^n < M \iff 2^n > 7-M.$$
La suite $(2^n)$ est géométrique de raison $2>1$ : elle tend vers $+\infty$. Elle dépasse donc le réel $7-M$ dès que $n$ est assez grand, et par suite $u_n<M$ pour $n$ assez grand, quel que soit $M$.

**Étape 3 — Vérifier sur des valeurs.**
$u_{10}=7-1\,024=-1\,017$ et $u_{20}=7-1\,048\,576=-1\,048\,569$ : les termes plongent bien vers $-\infty$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Rappeler les comportements de référence.**
On sait que $(n^2)$, $(\sqrt{n})$ et $(2^n)$ tendent vers $+\infty$, et qu'une suite arithmétique $u_0+nr$ tend vers $+\infty$ si $r>0$, vers $-\infty$ si $r<0$. De plus, ajouter une suite bornée à une suite qui tend vers $+\infty$, ou multiplier une telle suite par un nombre $a>0$, redonne une suite qui tend vers $+\infty$.

**Étape 2 — Examiner chaque suite.**
A : pour $n\ge0$, $3n\ge0$ donc $u_n=n^2+3n\ge n^2$, qui tend vers $+\infty$. B : $v_n=\sqrt{n}+5$ est la somme de $\sqrt{n}$, qui tend vers $+\infty$, et de la constante $5$, qui est bornée : $v_n$ tend vers $+\infty$. D : $t_n=3\times2^n$ est le produit de $2^n$, qui tend vers $+\infty$, par $3>0$ : $t_n$ tend vers $+\infty$.

**Étape 3 — Écarter la fausse proposition.**
C : $w_n=5-2n$ est arithmétique de raison $-2<0$ ; elle tend vers $-\infty$ et non vers $+\infty$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=n^2+3n$ », la proposition B : « $v_n=\sqrt{n}+5$ » et la proposition D : « $t_n=3\times2^n$ ».`,
    r`**Étape 1 — Séparer les deux termes.**
$u_n$ est la somme de $2n$ et de $5(-1)^n$. La suite $(2n)$ est arithmétique de raison $2>0$ : elle tend vers $+\infty$. La suite $5(-1)^n$ prend alternativement les valeurs $5$ et $-5$ : elle est bornée.

**Étape 2 — Appliquer la règle d'addition.**
Ajouter une suite bornée à une suite qui tend vers $+\infty$ donne encore une suite qui tend vers $+\infty$. Donc $(u_n)$ tend vers $+\infty$.

**Étape 3 — Éliminer les autres propositions.**
Pour $n$ pair, $u_n=2n+5$ ; pour $n$ impair, $u_n=2n-5$. Dans tous les cas $u_n\ge2n-5$, donc $u_n$ dépasse n'importe quel réel $M$ dès que $2n-5>M$. La suite ne converge pas vers $0$ (D fausse), ne tend pas vers $-\infty$ (B fausse), et les oscillations du terme borné ne l'empêchent pas de tendre vers $+\infty$ (A fausse).

> **Conclusion.** La bonne réponse est la proposition C : « Elle tend vers $+\infty$. ».`,
    r`**Étape 1 — Étudier les deux parités.**
Si $n$ est pair, $(-1)^n=1$ et $u_n=2n+1$. Si $n$ est impair, $(-1)^n=-1$ et $u_n=2n-1$. Dans tous les cas $u_n\ge2n-1$, donc $u_n>20$ dès que $2n-1>20$, c'est-à-dire $n\ge11$.

**Étape 2 — Chercher si un rang plus petit convient.**
Pour $n=10$, qui est pair, $u_{10}=2\times10+1=21>20$ : le rang $10$ convient déjà. Pour $n\le9$ : si $n$ est pair, alors $n\le8$ et $u_n\le17$ ; si $n$ est impair, alors $n\le9$ et $u_n\le2\times9-1=17$. Aucun rang $n\le9$ ne dépasse $20$.

**Étape 3 — Vérifier.**
$u_9=18-1=17<20$ et $u_{10}=20+1=21>20$. Le plus petit entier cherché est donc $10$.

> **Conclusion.** Le plus petit entier tel que $u_n>20$ est $\boxed{10}$.`,
    r`**Étape 1 — Traduire la condition.**
Comme $n\ge0$ et $m>0$, l'inégalité $n^2>m$ équivaut à $n>\sqrt{m}$. En effet, la fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : si $n>\sqrt{m}$, alors $n^2>(\sqrt{m})^2=m$.

**Étape 2 — Vérifier la réciproque.**
Si $0\le n\le\sqrt{m}$, alors $n^2\le(\sqrt{m})^2=m$, donc $u_n>m$ est faux. Le seuil est donc exactement $\sqrt{m}$ : $u_n>m$ dès que $n>\sqrt{m}$.

**Étape 3 — Contrôler sur un exemple.**
Pour $m=100$, $S(m)=\sqrt{100}=10$ : on a $u_9=81<100$ et $u_{11}=121>100$. Le raisonnement est confirmé.

> **Conclusion.** Le seuil demandé est $\boxed{\sqrt{m}}$.`,
    r`**Étape 1 — Citer la propriété du cours.**
Toute suite croissante et majorée par un réel $M$ converge vers une limite inférieure ou égale à $M$. C'est un résultat admis en Première et démontré en Terminale.

**Étape 2 — Appliquer avec $M=12$.**
Ici $(u_n)$ est croissante et $u_n\le12$ pour tout $n$. Elle converge donc vers un réel $\ell$ tel que $\ell\le12$ : la limite ne peut pas être strictement supérieure à $12$.

**Étape 3 — Interpréter l'affirmation.**
L'affirmation prétend que la limite peut être strictement supérieure à $12$, ce que la propriété exclut. Elle est donc fausse. Remarquons que c'est l'hypothèse « majorée par $12$ » qui empêche la suite de tendre vers $+\infty$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Énoncer la propriété analogue pour les suites décroissantes.**
Le cours admet que toute suite croissante non majorée tend vers $+\infty$. De façon symétrique, toute suite décroissante qui n'est pas minorée tend vers $-\infty$.

**Étape 2 — Appliquer l'hypothèse.**
Ici $(u_n)$ est décroissante et non minorée : pour tout réel $M$, il existe un rang $n$ tel que $u_n<M$. Comme la suite ne remonte jamais, tous les termes de rang supérieur restent eux aussi inférieurs à $M$. Ainsi $u_n$ devient plus petit que n'importe quel réel fixé à l'avance.

**Étape 3 — Éliminer les autres propositions.**
Une suite qui tend vers $-\infty$ ne converge vers aucun réel (A fausse) et ne tend pas vers $+\infty$ (D fausse). Elle possède bien une limite, au sens de limite infinie (B fausse).

> **Conclusion.** La bonne réponse est la proposition C : « $(u_n)$ tend vers $-\infty$. ».`,
    r`**Étape 1 — Calculer les premiers termes.**
$u_1=1-(-1)^1=1+1=2$, donc A est vraie. Ensuite $u_2=2-1=1$, $u_3=3-(-1)=4$ et $u_4=4-1=3$. Comme $u_2=1<u_1=2$, la suite n'est pas croissante : B est fausse.

**Étape 2 — Montrer la divergence vers $+\infty$.**
Si $n$ est pair, $u_n=n-1$ ; si $n$ est impair, $u_n=n+1$. Dans tous les cas $u_n\ge n-1$. Or $n-1$ dépasse n'importe quel réel $M$ dès que $n>M+1$, donc $(u_n)$ tend vers $+\infty$ : C est vraie.

**Étape 3 — Réfuter D.**
Le fait de ne pas être monotone n'empêche pas une suite de tendre vers $+\infty$ : cette suite en est justement un exemple. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=2$ » et la proposition C : « $(u_n)$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Isoler la racine carrée.**
$$u_n>5 \iff \sqrt{n}-10>5 \iff \sqrt{n}>15.$$
La fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : l'inégalité $\sqrt{n}>15$ équivaut donc à $n>15^2=225$.

**Étape 2 — Trouver le plus petit entier.**
Le plus petit entier strictement supérieur à $225$ est $226$.

**Étape 3 — Vérifier.**
$u_{225}=\sqrt{225}-10=15-10=5$, qui n'est pas strictement supérieur à $5$. En revanche, $u_{226}=\sqrt{226}-10\approx15{,}033-10=5{,}033>5$. Remarquons que $(u_n)$ tend bien vers $+\infty$ : $\sqrt{n}$ tend vers $+\infty$ et l'on ajoute la constante bornée $-10$.

> **Conclusion.** Le plus petit entier tel que $u_n>5$ est $\boxed{226}$.`,
    r`**Étape 1 — Retrouver le premier terme.**
Pour une suite arithmétique de raison $r=7$, on a $u_n=u_0+7n$. En particulier, $u_4=u_0+7\times4=u_0+28$. Comme $u_4=30$, on obtient $u_0=30-28=2$.

**Étape 2 — Écrire le terme général.**
On remplace : $u_n=u_0+7n=2+7n$, c'est-à-dire $u_n=7n+2$.

**Étape 3 — Vérifier et interpréter.**
Pour $n=4$ : $7\times4+2=30$, ce qui correspond bien à l'énoncé. La raison $7$ est strictement positive : cette suite arithmétique tend donc vers $+\infty$.

> **Conclusion.** Le terme général est $u_n=\boxed{7n+2}$ (expression à saisir avec la variable $n$ : $7n+2$).`,
    r`**Étape 1 — Étudier les deux cas de parité.**
Si $n$ est pair, $(-1)^n=1$ et $u_n=n(2+1)=3n$. Si $n$ est impair, $(-1)^n=-1$ et $u_n=n(2-1)=n$.

**Étape 2 — Encadrer par en dessous.**
Le facteur $2+(-1)^n$ vaut $3$ ou $1$ : il est toujours supérieur ou égal à $1$. Donc $u_n\ge n$ pour tout $n$. Or $n$ dépasse n'importe quel réel $M$ dès que $n>M$, donc $(u_n)$ tend vers $+\infty$.

**Étape 3 — Éliminer les autres propositions.**
La suite n'est pas croissante : $u_1=1$, $u_2=6$, $u_3=3$, donc $u_3<u_2$ (D fausse). Elle ne converge pas vers $2$ (B fausse). Enfin, l'oscillation du facteur $(-1)^n$ ne l'empêche pas de tendre vers $+\infty$ (C fausse).

> **Conclusion.** La bonne réponse est la proposition A : « Elle tend vers $+\infty$. ».`,
    r`**Étape 1 — Appliquer la propriété de convergence.**
$(u_n)$ est croissante et majorée par $5$ : d'après la propriété admise en Première, elle converge vers un réel $\ell$ vérifiant $\ell\le5$. A est donc vraie.

**Étape 2 — Montrer que la suite est bornée.**
Comme $(u_n)$ est croissante, $u_n\ge u_0=2$ pour tout $n$ : la suite est minorée par $2$. Elle est aussi majorée par $5$, donc bornée (tous ses termes appartiennent à $[2\,;\,5]$). B est vraie.

**Étape 3 — Réfuter C et D.**
Une suite majorée par $5$ ne peut pas tendre vers $+\infty$ : C est fausse. La limite n'est pas forcément $5$ : la suite constante $u_n=2$ (croissante au sens large, majorée par $5$, avec $u_0=2$) a pour limite $2\ne5$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(u_n)$ converge vers un réel $\ell$ tel que $\ell\le5$. » et la proposition B : « $(u_n)$ est bornée. ».`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
$$u_n=n^2-10n+30=(n-5)^2-25+30=(n-5)^2+5.$$
Ainsi $u_n\ge5$ pour tout $n$, avec égalité pour $n=5$. Comme $(n-5)^2$ tend vers $+\infty$ et que l'on ajoute la constante bornée $5$, la suite $(u_n)$ tend vers $+\infty$.

**Étape 2 — Résoudre l'inéquation.**
$$u_n>2026 \iff (n-5)^2+5>2026 \iff (n-5)^2>2021.$$
Or $44^2=1936<2021$ et $45^2=2025>2021$. Pour $n\le49$, on a $n-5\le44$ et $u_n\le44^2+5=1941<2026$ (ou $u_n\le30$ si $n\le5$). Pour $n=50$, $(n-5)^2=45^2=2025>2021$.

**Étape 3 — Vérifier.**
$u_{49}=49^2-10\times49+30=2401-490+30=1941<2026$ et $u_{50}=2500-500+30=2030>2026$. Le rang $49$ échoue, le rang $50$ convient.

> **Conclusion.** Le plus petit entier tel que $u_n>2026$ est $\boxed{50}$.`,
    r`**Étape 1 — Examiner la valeur absolue des termes.**
Pour tout $n$, $\lvert u_n\rvert=\lvert(-1)^n\rvert\sqrt{n}=\sqrt{n}$. Or $\sqrt{n}$ tend vers $+\infty$ : pour tout réel $M>0$, il existe des rangs $n$ pour lesquels $\sqrt{n}>M$.

**Étape 2 — Conclure sur la borne.**
Si la suite était bornée, il existerait un réel $M$ tel que $\lvert u_n\rvert\le M$ pour tout $n$, donc $\sqrt{n}\le M$ pour tout $n$, ce qui est impossible. La suite n'est donc pas bornée : l'affirmation est fausse.

**Étape 3 — Préciser le comportement.**
Pour $n$ pair, $u_n=\sqrt{n}$ tend vers $+\infty$ ; pour $n$ impair, $u_n=-\sqrt{n}$ tend vers $-\infty$. La suite est non bornée mais n'a pas de limite : elle n'est ni convergente, ni de limite $+\infty$, ni de limite $-\infty$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Séparer selon la parité.**
Si $n$ est pair, $(-1)^n=1$ et $u_n=2n+5$. Si $n$ est impair, $(-1)^n=-1$ et $u_n=2n-5$. La condition « $u_n>100$ pour tout $n\ge N$ » doit être vérifiée sur les rangs pairs comme sur les rangs impairs.

**Étape 2 — Résoudre sur chaque parité.**
Rangs pairs : $2n+5>100 \iff 2n>95 \iff n>47{,}5$, donc tout rang pair $n\ge48$ convient. Rangs impairs : $2n-5>100 \iff 2n>105 \iff n>52{,}5$, donc tout rang impair $n\ge53$ convient. En particulier, les rangs impairs $49$ et $51$ échouent encore : $u_{49}=98-5=93$ et $u_{51}=102-5=97$.

**Étape 3 — Trouver le dernier rang qui échoue.**
Le plus grand rang ne vérifiant pas $u_n>100$ est $n=51$. Ainsi $u_{52}=104+5=109>100$, $u_{53}=106-5=101>100$, et tous les termes de rang $n\ge52$ dépassent $100$. Le plus petit $N$ possible est donc $52$.

> **Conclusion.** Le plus petit entier $N$ tel que $u_n>100$ pour tout $n\ge N$ est $\boxed{52}$.`,
    r`**Étape 1 — Analyser la proposition B.**
Une suite non bornée n'a pas forcément une limite infinie : la suite $v_n=(-1)^n n$ est non bornée (pour $n$ pair, $v_n=n$ devient arbitrairement grand) mais alterne des valeurs positives et négatives, donc n'a pas de limite. B est fausse.

**Étape 2 — Exploiter la monotonie pour A et C.**
Si $(u_n)$ est croissante et non bornée, comme elle est minorée par $u_0$, elle n'est pas majorée : d'après le cours, elle tend vers $+\infty$. A est vraie. Si elle est décroissante et non bornée, comme elle est majorée par $u_0$, elle n'est pas minorée : elle tend vers $-\infty$. C est vraie.

**Étape 3 — Justifier D.**
Toute suite convergente est bornée : à partir d'un certain rang, ses termes restent proches de sa limite, et il n'y a qu'un nombre fini de termes avant ce rang. Une suite non bornée ne peut donc pas converger vers un réel : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $(u_n)$ est croissante, alors elle tend vers $+\infty$. », la proposition C : « Si $(u_n)$ est décroissante, alors elle tend vers $-\infty$. » et la proposition D : « $(u_n)$ ne peut pas converger vers un réel. ».`,
    r`**Étape 1 — Étudier $(u_n)$, qui est une somme.**
$u_n=3n+2(-1)^n$ est la somme de $3n$, suite arithmétique de raison $3>0$ qui tend vers $+\infty$, et de $2(-1)^n$, qui prend les valeurs $2$ et $-2$ : cette seconde suite est bornée. Ajouter une suite bornée à une suite qui tend vers $+\infty$ donne une suite qui tend vers $+\infty$. Donc $(u_n)$ tend vers $+\infty$.

**Étape 2 — Étudier $(v_n)$, qui est un produit.**
Si $n$ est pair, $v_n=3n+2$ tend vers $+\infty$ ; si $n$ est impair, $v_n=-(3n+2)$ tend vers $-\infty$. Les termes de rang pair deviennent aussi grands que l'on veut et ceux de rang impair aussi petits que l'on veut : $(v_n)$ n'est ni convergente, ni de limite $+\infty$, ni de limite $-\infty$. Elle n'a pas de limite.

**Étape 3 — Éliminer les autres propositions.**
Seule la proposition D décrit correctement les deux suites. A et B leur attribuent le même comportement, et C inverse les rôles de $(u_n)$ et de $(v_n)$.

> **Conclusion.** La bonne réponse est la proposition D : « $(u_n)$ tend vers $+\infty$ et $(v_n)$ n'a pas de limite. ».`,
    r`**Étape 1 — Justifier la divergence vers $+\infty$.**
La suite $(2^n)$ est géométrique de raison $2>1$ : elle tend vers $+\infty$. Multiplier une suite qui tend vers $+\infty$ par le nombre $a=3>0$ donne une suite qui tend vers $+\infty$. Donc $(u_n)$ tend vers $+\infty$ : la population croît sans limite.

**Étape 2 — Traduire la question par une inégalité.**
On cherche le plus petit entier $n$ tel que $3\times2^n>10\,000$, c'est-à-dire
$$2^n>\frac{10\,000}{3}\approx3\,333{,}3.$$

**Étape 3 — Encadrer par des puissances de $2$.**
On connaît $2^{10}=1\,024$, $2^{11}=2\,048$ et $2^{12}=4\,096$. Ainsi $3\times2^{11}=6\,144<10\,000$ et $3\times2^{12}=12\,288>10\,000$. La suite $(u_n)$ étant croissante, tous les rangs $n\ge12$ conviennent et aucun rang $n\le11$ ne convient.

> **Conclusion.** Le plus petit nombre de jours tel que la population dépasse $10\,000$ millions de bactéries est $\boxed{12}$.`,
  ],
  "1re-suites-limites-intuitives-s3": [
    r`**Étape 1 — Repérer le terme qui varie.**
L'expression $u_n = 5 - \dfrac{4}{n+2}$ est la différence d'une constante $5$ et du quotient $\dfrac{4}{n+2}$. Quand $n$ prend des valeurs de plus en plus grandes, le dénominateur $n+2$ grandit et le quotient $\dfrac{4}{n+2}$ devient aussi petit que l'on veut : il tend vers $0$.

**Étape 2 — Conjecturer la limite.**
Les valeurs du tableau confirment ce raisonnement : l'écart $u_n - 5 = -\dfrac{4}{n+2}$ vaut environ $-0{,}333$ pour $n = 10$, $-0{,}039$ pour $n = 100$ et $-4 \times 10^{-6}$ pour $n = 10^6$. Ces écarts tendent vers $0$, donc on conjecture que $\lim\limits_{n \to +\infty} u_n = 5$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A (limite $0$) oublie la constante $5$. La proposition B (limite $4$) confond la limite avec le numérateur $4$ du quotient. La proposition C ($+\infty$) est fausse : la suite est croissante, mais majorée par $5$.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Identifier le candidat limite.**
Les valeurs $u_{100} = 2{,}37$, $u_{1\,000} = 2{,}037$ et $u_{10\,000} = 2{,}0037$ se rapprochent de $2$. On peut remarquer que $u_n = 2 + \dfrac{37}{n}$ pour ces valeurs, ce qui suggère $\lim\limits_{n \to +\infty} u_n = 2$.

**Étape 2 — Calculer l'écart à la limite conjecturée.**
On sait que $u_{1\,000} = 2{,}037$, donc
$$|u_{1\,000} - 2| = |2{,}037 - 2| = 0{,}037.$$

**Étape 3 — Interpréter.**
L'écart vaut $0{,}037$, puis $0{,}0037$ pour $n = 10\,000$ : il est divisé par $10$ quand l'indice est multiplié par $10$, et devient aussi petit que l'on veut. La conjecture $\lim\limits_{n \to +\infty} u_n = 2$ est donc cohérente avec les valeurs observées.

> **Conclusion.** On a $|u_{1\,000} - 2| = \boxed{0.037}$.`,
    r`**Étape 1 — Séparer la constante et le terme en $\dfrac{1}{n}$.**
Pour $n \ge 1$, on décompose le quotient terme à terme :
$$\dfrac{4n+3}{n} = \dfrac{4n}{n} + \dfrac{3}{n} = 4 + \dfrac{3}{n}.$$
On a donc $a = 4$ et $b = 3$.

**Étape 2 — Conjecturer la limite.**
Quand $n$ tend vers $+\infty$, le terme $\dfrac{3}{n}$ devient aussi petit que l'on veut : il tend vers $0$. La suite $u_n = 4 + \dfrac{3}{n}$ s'approche donc de $4$ : on conjecture que $\lim\limits_{n \to +\infty} u_n = 4$. Vérifions : $u_{100} = 4{,}03$ et $u_{10\,000} = 4{,}0003$, l'écart $u_n - 4 = \dfrac{3}{n}$ tend bien vers $0$.

**Étape 3 — Vérifier l'expression.**
Pour $n = 1$ : $\dfrac{4+3}{1} = 7$ et $4 + \dfrac{3}{1} = 7$. Pour $n = 2$ : $\dfrac{11}{2} = 5{,}5$ et $4 + \dfrac{3}{2} = 5{,}5$. L'égalité est vérifiée.

> **Conclusion.** On obtient $u_n = \boxed{4+3/n}$, ce qui suggère que la limite de $(u_n)$ est $4$.`,
    r`**Étape 1 — Identifier le théorème du cours.**
Le cours rappelle qu'une suite croissante et majorée converge : c'est le résultat qui permet de justifier l'existence d'une limite à partir du sens de variation et d'un encadrement.

**Étape 2 — Appliquer le théorème à $(u_n)$.**
La suite $(u_n)$ est croissante et majorée par $4$, donc elle est croissante et majorée. D'après le théorème, elle converge vers un réel $\ell$ vérifiant $u_0 \le \ell \le 4$ si la suite est définie à partir du rang $0$.

**Étape 3 — Préciser ce que l'on ne peut pas dire.**
Le théorème garantit la convergence, mais pas la valeur de la limite : être majorée par $4$ ne signifie pas que la limite vaut $4$. Par exemple, la suite constante égale à $2$ est croissante, majorée par $4$, et converge vers $2$. L'affirmation « la suite converge » est donc toujours vraie.

> **Conclusion.** La réponse est « vrai » : une suite croissante et majorée converge.`,
    r`**Étape 1 — Traduire les indices du graphique.**
Sur le nuage de points de coordonnées $(n\,;\,u_n)$, la droite d'équation $y = 2{,}5$ joue le rôle d'une asymptote horizontale : quand $n$ augmente, les points s'en approchent, donc les nombres $|u_n - 2{,}5|$ deviennent de plus en plus petits.

**Étape 2 — Conjecturer la limite.**
L'écart à $2{,}5$ devient aussi petit que l'on veut quand $n$ grandit : on conjecture que $\lim\limits_{n \to +\infty} u_n = 2{,}5$. Le fait que les points soient alternativement au-dessus et en dessous de la droite montre seulement que la suite n'est pas monotone ; cela n'empêche pas la convergence, comme pour la suite $1 + \dfrac{(-1)^n}{n}$ étudiée en cours.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : l'oscillation autour de $2{,}5$ n'empêche pas la convergence. C est fausse : les points se rapprochent de $2{,}5$, pas de $0$. D est fausse : les ordonnées restent proches de $2{,}5$, elles ne deviennent pas arbitrairement grandes.

> **Conclusion.** La bonne réponse est la proposition B : « La suite $(u_n)$ converge vers $2{,}5$. »`,
    r`**Étape 1 — Calculer $u_{98}$.**
Pour $n = 98$, le dénominateur vaut $n + 2 = 100$, ce qui donne un quotient exact :
$$u_{98} = \dfrac{3 \times 98 - 5}{98 + 2} = \dfrac{294 - 5}{100} = \dfrac{289}{100} = 2{,}89.$$

**Étape 2 — Calculer $u_{998}$.**
Pour $n = 998$, le dénominateur vaut $1\,000$ :
$$u_{998} = \dfrac{3 \times 998 - 5}{998 + 2} = \dfrac{2\,994 - 5}{1\,000} = \dfrac{2\,989}{1\,000} = 2{,}989.$$

**Étape 3 — Conjecturer la limite.**
Les valeurs $u_{98} = 2{,}89$ et $u_{998} = 2{,}989$ se rapprochent de $3$. On le comprend en réécrivant :
$$u_n = \dfrac{3(n+2) - 11}{n+2} = 3 - \dfrac{11}{n+2}.$$
Le terme $\dfrac{11}{n+2}$ tend vers $0$, donc on conjecture que $\lim\limits_{n \to +\infty} u_n = 3$.

> **Conclusion.** La limite conjecturée de la suite $(u_n)$ est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le comportement de $q^n$.**
Pour $q > 1$, la suite $(q^n)$ tend vers $+\infty$. Pour $0 < q < 1$, elle tend vers $0$. Pour $q < 0$, ses termes changent alternativement de signe : si $q < -1$, elle n'a pas de limite.

**Étape 2 — Étudier chaque suite.**
A : $q = 1{,}03 > 1$, donc $(1{,}03)^n$ tend vers $+\infty$ : la proposition A est vraie.
B : $q = 0{,}97$ vérifie $0 < q < 1$, donc $(0{,}97)^n$ tend vers $0$ : B est fausse.
C : $q = \dfrac{5}{3} > 1$, donc $\left(\dfrac{5}{3}\right)^n$ tend vers $+\infty$ : C est vraie.
D : $q = -1{,}2 < -1$ ; les termes $(-1{,}2)^n$ sont alternativement positifs et négatifs, avec une valeur absolue qui grandit : la suite n'a pas de limite. D est fausse.

**Étape 3 — Conclure.**
Les seules suites qui tendent vers $+\infty$ sont celles des propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n = (1{,}03)^n$ » et la proposition C : « $w_n = \left(\dfrac{5}{3}\right)^n$ ».`,
    r`**Étape 1 — Reconnaître une suite géométrique.**
La suite $(v_n)$ est géométrique de raison $q = 1{,}02$. Comme $q > 1$, ses termes sont croissants et la suite $(q^n)$ tend vers $+\infty$. Le tableau limité aux trente premiers rangs donne une fausse impression de convergence lente vers un réel proche de $1{,}8$.

**Étape 2 — Poursuivre le calcul.**
En continuant, $v_{50} \approx 2{,}692$ et $v_{100} \approx 7{,}245$ : les termes finissent par devenir aussi grands que l'on veut. Une table de valeurs trop courte peut donc conduire à une conjecture fausse.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : extrapoler la table vers $2$ n'a pas de fondement, la suite dépasse $2$ dès que $n \ge 36$. B est fausse : la suite est croissante mais elle n'est pas majorée, le théorème « croissante et majorée » ne s'applique pas. D est fausse : $v_{30} \approx 1{,}811$ n'est qu'une étape, la suite ne converge pas.

> **Conclusion.** La bonne réponse est la proposition C : « La suite tend vers $+\infty$, car $1{,}02 > 1$. »`,
    r`**Étape 1 — Exprimer l'écart $|u_n - 3|$.**
Pour tout entier $n \ge 0$ :
$$u_n - 3 = -\dfrac{2}{n+1}, \qquad\text{donc}\qquad |u_n - 3| = \dfrac{2}{n+1}.$$

**Étape 2 — Résoudre l'inégalité.**
On cherche le plus petit entier $n \ge 0$ tel que
$$\dfrac{2}{n+1} \le 10^{-2} = \dfrac{1}{100}.$$
Comme $n + 1 > 0$, en multipliant par $100(n+1)$ on obtient $200 \le n + 1$, soit $n \ge 199$.

**Étape 3 — Vérifier le rang.**
Pour $n = 199$ : $\dfrac{2}{200} = 0{,}01 \le 10^{-2}$, l'inégalité est vérifiée (c'est même une égalité). Pour $n = 198$ : $\dfrac{2}{199} \approx 0{,}01005 > 10^{-2}$, elle est fausse. Le plus petit entier qui convient est donc bien $n = 199$.

> **Conclusion.** Le plus petit entier tel que $|u_n - 3| \le 10^{-2}$ est $\boxed{199}$.`,
    r`**Étape 1 — Décomposer la fraction.**
Pour $n \ge 1$, on sépare les trois termes du numérateur :
$$u_n = \dfrac{5n^2}{n^2} + \dfrac{2n}{n^2} + \dfrac{7}{n^2} = 5 + \dfrac{2}{n} + \dfrac{7}{n^2}.$$
On a donc $a = 5$, $b = 2$ et $c = 7$.

**Étape 2 — Conjecturer la limite.**
Quand $n$ grandit, $\dfrac{2}{n}$ et $\dfrac{7}{n^2}$ deviennent aussi petits que l'on veut : ces deux termes tendent vers $0$. La suite s'approche donc de $5$ : on conjecture que $\lim\limits_{n \to +\infty} u_n = 5$. Par exemple $u_{10} = 5 + 0{,}2 + 0{,}07 = 5{,}27$ et $u_{100} = 5 + 0{,}02 + 0{,}0007 = 5{,}0207$.

**Étape 3 — Vérifier l'expression.**
Pour $n = 1$ : $\dfrac{5+2+7}{1} = 14$ et $5 + 2 + 7 = 14$. Pour $n = 2$ : $\dfrac{20+4+7}{4} = \dfrac{31}{4} = 7{,}75$ et $5 + 1 + \dfrac{7}{4} = 7{,}75$. L'expression est correcte.

> **Conclusion.** On obtient $u_n = \boxed{5+2/n+7/n^2}$, ce qui suggère que la limite de $(u_n)$ est $5$.`,
    r`**Étape 1 — Ce que le cours permet d'affirmer.**
La suite $(u_n)$ est croissante et majorée par $7$ : d'après le théorème du cours, elle converge vers un réel $\ell$. Comme la suite est croissante, tous les termes de rang $n \ge 1\,000$ vérifient $u_n \ge u_{1\,000} = 6{,}999$, et tous les termes sont majorés par $7$. On sait seulement que $6{,}999 \le \ell \le 7$.

**Étape 2 — Chercher un contre-exemple.**
Rien n'oblige $\ell$ à être égal à $7$. Considérons la suite constante $u_n = 6{,}999$ pour tout $n \ge 1$. Elle est croissante (au sens large), majorée par $7$, et $u_{1\,000} = 6{,}999$. Pourtant sa limite est $6{,}999 \ne 7$.

**Étape 3 — Conclure.**
L'observation de termes très proches de $7$ ne suffit pas : une suite croissante majorée par $7$ peut converger vers n'importe quel réel $\ell$ vérifiant $6{,}999 \le \ell \le 7$. On ne peut donc pas affirmer que la limite vaut $7$.

> **Conclusion.** La réponse est « non » : la limite est seulement comprise entre $6{,}999$ et $7$.`,
    r`**Étape 1 — Étudier les deux affirmations fausses.**
A est fausse : la suite $u_n = n$ est croissante et tend vers $+\infty$. Être croissante ne suffit pas, il faut aussi être majorée. C est fausse : la suite $(-1)^n$ est bornée (ses termes valent $1$ ou $-1$) mais elle n'a pas de limite.

**Étape 2 — Étudier les deux affirmations vraies.**
B est vraie : une suite peut converger sans être monotone. L'exemple du cours $u_n = 1 + \dfrac{(-1)^n}{n}$ oscille autour de $1$ et converge vers $1$. D est vraie : pour $n \ge 1$, $\dfrac{1}{\sqrt{n}}$ est l'inverse de $\sqrt{n}$ ; or $\sqrt{n}$ devient aussi grand que l'on veut quand $n$ grandit, donc $\dfrac{1}{\sqrt{n}}$ tend vers $0$.

**Étape 3 — Conclure.**
Les affirmations vraies sont donc les propositions B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Une suite peut converger sans être monotone. » et la proposition D : « La suite $(u_n)$ définie par $u_n = \dfrac{1}{\sqrt{n}}$ pour $n \ge 1$ tend vers $0$. »`,
    r`**Étape 1 — Transformer l'écriture de $u_n$.**
En séparant les deux termes du numérateur et en utilisant $\dfrac{2^n}{5^n} = \left(\dfrac{2}{5}\right)^n$ :
$$u_n = \dfrac{2^n}{5^n} + \dfrac{5^n}{5^n} = 1 + \left(\dfrac{2}{5}\right)^n.$$
La suite est donc de la forme $1 + q^n$ avec $q = \dfrac{2}{5} = 0{,}4$.

**Étape 2 — Conjecturer la limite.**
Comme $0 < q < 1$, la suite $(q^n)$ tend vers $0$. On conjecture donc que $\lim\limits_{n \to +\infty} u_n = 1$. Les termes se rapprochent de $1$ : $u_2 = 1{,}16$, $u_5 = 1{,}01024$ et $u_{10} \approx 1{,}0001$.

**Étape 3 — Résoudre l'inégalité $u_n \le 1{,}001$.**
Comme $u_n = 1 + 0{,}4^n$, la condition équivaut à $0{,}4^n \le 0{,}001$. On calcule $0{,}4^7 \approx 0{,}00164 > 0{,}001$ et $0{,}4^8 \approx 0{,}000656 \le 0{,}001$ (car $0{,}4^8 = \dfrac{65\,536}{10^8}$). La suite $(0{,}4^n)$ étant décroissante, le plus petit entier qui convient est $n = 8$.

> **Conclusion.** Le plus petit entier $n$ tel que $u_n \le 1{,}001$ est $\boxed{8}$.`,
    r`**Étape 1 — Réécrire $u_n$.**
En séparant les deux termes du numérateur :
$$u_n = \dfrac{2n}{n} + \dfrac{3(-1)^n}{n} = 2 + \dfrac{3(-1)^n}{n}.$$
Le terme $(-1)^n$ vaut $1$ ou $-1$ : il change de signe, mais l'écart à $2$ est
$$|u_n - 2| = \left|\dfrac{3(-1)^n}{n}\right| = \dfrac{3}{n}.$$

**Étape 2 — Conjecturer la limite.**
L'écart $\dfrac{3}{n}$ devient aussi petit que l'on veut quand $n$ grandit, donc $\lim\limits_{n \to +\infty} u_n = 2$. Les valeurs de l'énoncé le confirment : $u_{10} = 2{,}3$ et $u_{100} = 2{,}03$ sont au-dessus de $2$, $u_{11} \approx 1{,}727$ et $u_{101} \approx 1{,}970$ sont en dessous, avec des écarts respectifs d'environ $0{,}3$ ; $0{,}03$ ; $0{,}273$ et $0{,}030$.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : l'alternance des termes autour de $2$ n'empêche pas la convergence. C est fausse : $2{,}3$ n'est que le terme $u_{10}$, pas la limite. D est fausse : les termes restent proches de $2$, ils ne deviennent pas grands.

> **Conclusion.** La bonne réponse est la proposition A : « La suite $(u_n)$ converge vers le réel $2$. »`,
    r`**Étape 1 — Conjecturer la limite $\ell$.**
Pour $n$ grand, le terme dominant du numérateur est $4n^2$ et celui du dénominateur est $n^2$. Le quotient se rapproche donc de $\dfrac{4n^2}{n^2} = 4$ : on conjecture que $\ell = 4$. En effet $u_{10} = \dfrac{432}{101} \approx 4{,}277$ et $u_{100} = \dfrac{40\,302}{10\,001} \approx 4{,}0298$.

**Étape 2 — Calculer $u_n - 4$.**
On réduit au dénominateur commun $n^2 + 1$ :
$$u_n - 4 = \dfrac{4n^2 + 3n + 2 - 4(n^2 + 1)}{n^2 + 1} = \dfrac{4n^2 + 3n + 2 - 4n^2 - 4}{n^2 + 1} = \dfrac{3n - 2}{n^2 + 1}.$$

**Étape 3 — Interpréter l'écart.**
Pour $n \ge 1$, $3n - 2 > 0$, donc $|u_n - 4| = \dfrac{3n - 2}{n^2 + 1}$. En divisant numérateur et dénominateur par $n^2$, on obtient $\dfrac{\frac{3}{n} - \frac{2}{n^2}}{1 + \frac{1}{n^2}}$ : le numérateur tend vers $0$ et le dénominateur vers $1$, donc l'écart tend vers $0$. Cela confirme la conjecture $\lim\limits_{n \to +\infty} u_n = 4$.

> **Conclusion.** On a $u_n - \ell = \boxed{(3n-2)/(n^2+1)}$ avec $\ell = 4$.`,
    r`**Étape 1 — Simplifier $u_n$.**
On réduit au même dénominateur $n + 1$ :
$$u_n = \dfrac{n^2 + 3 - n(n+1)}{n+1} = \dfrac{n^2 + 3 - n^2 - n}{n+1} = \dfrac{3 - n}{n+1}.$$
Puis on fait apparaître $-1$ :
$$u_n = \dfrac{-(n+1) + 4}{n+1} = -1 + \dfrac{4}{n+1}.$$

**Étape 2 — Conjecturer la limite.**
Le terme $\dfrac{4}{n+1}$ tend vers $0$ quand $n$ grandit, donc on conjecture que $\lim\limits_{n \to +\infty} u_n = -1$. Vérifions : $u_{10} = \dfrac{-7}{11} \approx -0{,}636$ et $u_{100} = \dfrac{-97}{101} \approx -0{,}960$, qui s'approche bien de $-1$.

**Étape 3 — Résoudre l'inégalité.**
L'écart vaut $|u_n - \ell| = |u_n + 1| = \dfrac{4}{n+1}$. On veut
$$\dfrac{4}{n+1} \le 10^{-2} \iff n + 1 \ge 400 \iff n \ge 399.$$
Pour $n = 398$, $\dfrac{4}{399} \approx 0{,}01003 > 10^{-2}$ ; pour $n = 399$, $\dfrac{4}{400} = 10^{-2}$. Le plus petit entier est donc $n = 399$.

> **Conclusion.** Le plus petit entier tel que $|u_n - \ell| \le 10^{-2}$ est $\boxed{399}$.`,
    r`**Étape 1 — Exprimer le numérateur.**
La somme $1 + 2 + \cdots + n$ est la somme des $n$ premiers entiers : elle vaut $\dfrac{n(n+1)}{2}$. Ainsi, pour $n \ge 1$,
$$u_n = \dfrac{n(n+1)}{2n^2} = \dfrac{n+1}{2n} = \dfrac{1}{2} + \dfrac{1}{2n}.$$

**Étape 2 — Conjecturer la limite.**
Le terme $\dfrac{1}{2n}$ tend vers $0$ quand $n$ grandit, donc on conjecture que $\lim\limits_{n \to +\infty} u_n = \dfrac{1}{2}$. Le tableau le confirme : $u_{10} = 0{,}55$, $u_{100} = 0{,}505$ et $u_{1\,000} = 0{,}5005$ s'approchent de $0{,}5$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : le numérateur est de l'ordre de $\dfrac{n^2}{2}$, il n'est pas négligeable devant $n^2$. B est fausse : $u_n = \dfrac{1}{2} + \dfrac{1}{2n}$ n'approche pas $1$ ; l'erreur consiste à remplacer $\dfrac{n+1}{2n}$ par $\dfrac{n}{n}$. D est fausse : la suite est décroissante et majorée par $u_1 = 1$, elle ne tend pas vers $+\infty$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Repérer les termes dominants.**
Au numérateur $2^{n+1} + 3^n$, c'est $3^n$ qui l'emporte sur $2^{n+1}$ ; au dénominateur $3^{n+1} + 2^n$, c'est $3^{n+1}$ qui l'emporte. On divise donc numérateur et dénominateur par $3^n$ :
$$u_n = \dfrac{2 \times \left(\dfrac{2}{3}\right)^n + 1}{3 + \left(\dfrac{2}{3}\right)^n}.$$

**Étape 2 — Étudier le terme $\left(\dfrac{2}{3}\right)^n$.**
Comme $0 < \dfrac{2}{3} < 1$, la suite $\left(\dfrac{2}{3}\right)^n$ tend vers $0$. Le numérateur s'approche donc de $0 + 1 = 1$ et le dénominateur de $3 + 0 = 3$. On conjecture ainsi que $\lim\limits_{n \to +\infty} u_n = \dfrac{1}{3}$.

**Étape 3 — Vérifier avec des valeurs.**
Le tableau donné est cohérent : $u_1 = \dfrac{7}{11} \approx 0{,}636$, $u_5 \approx 0{,}403$, $u_{10} \approx 0{,}343$ et $u_{20} \approx 0{,}3335$, de plus en plus proche de $0{,}333\ldots$

> **Conclusion.** La limite conjecturée de $(u_n)$ est $\boxed{\dfrac{1}{3}}$.`,
    r`**Étape 1 — Réécrire l'écart à $2$.**
On a $u_n - 2 = \dfrac{3 + (-1)^n}{n}$. Selon la parité de $n$, le numérateur vaut $4$ (si $n$ est pair) ou $2$ (si $n$ est impair). Dans tous les cas,
$$|u_n - 2| = \dfrac{3 + (-1)^n}{n} \le \dfrac{4}{n}.$$
Comme $\dfrac{4}{n}$ tend vers $0$, on conjecture que $\lim\limits_{n \to +\infty} u_n = 2$ : la proposition A est vraie.

**Étape 2 — Étudier le sens de variation et l'encadrement.**
Calculons les premiers termes : $u_1 = 4$, $u_2 = 4$, $u_3 = \dfrac{8}{3} \approx 2{,}667$ et $u_4 = 3$. On a $u_3 < u_4$ : la suite n'est pas décroissante, donc B est fausse. De plus $3 + (-1)^n \ge 2 > 0$, donc $u_n - 2 > 0$ pour tout $n \ge 1$ : la suite est minorée par $2$, la proposition D est vraie.

**Étape 3 — Vérifier le seuil de la proposition C.**
Pour $n \ge 400$, on a $\dfrac{4}{n} \le \dfrac{4}{400} = 10^{-2}$, donc $|u_n - 2| \le 10^{-2}$ : la proposition C est vraie. Ce rang est optimal au sens où $u_{398} = 2 + \dfrac{4}{398}$ donne un écart $\dfrac{4}{398} > 10^{-2}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite $(u_n)$ a pour limite $2$. », la proposition C : « Pour tout entier $n \ge 400$, on a $|u_n - 2| \le 10^{-2}$. » et la proposition D : « La suite $(u_n)$ est minorée par $2$. »`,
    r`**Étape 1 — Conjecturer la limite $\ell$.**
Pour $n$ grand, $\dfrac{3n}{n+2}$ se rapproche de $3$ et $\dfrac{5(-1)^n}{n+2}$ tend vers $0$ en changeant de signe. On conjecture donc que $\ell = 3$.

**Étape 2 — Calculer l'écart $|u_n - 3|$.**
$$u_n - 3 = \dfrac{3n + 5(-1)^n - 3(n+2)}{n+2} = \dfrac{5(-1)^n - 6}{n+2}.$$
Si $n$ est pair, $5(-1)^n - 6 = 5 - 6 = -1$, donc $|u_n - 3| = \dfrac{1}{n+2}$. Si $n$ est impair, $5(-1)^n - 6 = -5 - 6 = -11$, donc $|u_n - 3| = \dfrac{11}{n+2}$.

**Étape 3 — Résoudre l'inégalité selon la parité.**
Pour $n$ pair : $\dfrac{1}{n+2} \le \dfrac{1}{100} \iff n \ge 98$. Pour $n$ impair : $\dfrac{11}{n+2} \le \dfrac{1}{100} \iff n + 2 \ge 1\,100 \iff n \ge 1\,098$, donc pour les rangs impairs à partir de $1\,099$. Le rang $1\,097$ (impair) échoue encore : $\dfrac{11}{1\,099} \approx 0{,}01001 > 10^{-2}$. À partir de $n = 1\,098$, tous les rangs conviennent : $1\,098$ est pair et les rangs impairs suivants sont au moins égaux à $1\,099$.

> **Conclusion.** Le plus petit entier $n_0$ tel que $|u_n - 3| \le 10^{-2}$ pour tout $n \ge n_0$ est $\boxed{1098}$.`,
  ],
  "1re-suites-p8-s0": [
    r`**Étape 1 — Comprendre la démarche de modélisation.**
Pour modéliser un problème concret par une suite, on commence par identifier la grandeur qui évolue et par lui donner une notation $u_n$. L'indice $n$ représente alors le nombre d'étapes, d'années ou de mois écoulés.

**Étape 2 — Écarter les autres propositions.**
La proposition A se lance dans une équation sans savoir quelle grandeur elle représente. La proposition C calcule une somme avant même d'avoir un modèle. La proposition D donne une réponse sans relation ni justification.

**Étape 3 — Choisir la bonne réponse.**
La première étape est bien d'identifier la grandeur et de la noter clairement, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Identifier la grandeur qui évolue et la noter $u_n$ avec un indice $n$ clair. ».`,
    r`**Étape 1 — Nommer la production.**
Notons $u_n$ la production du mois d'indice $n$, en numérotant à partir de $n=0$ pour le premier mois. On a $u_0=300$, et la production augmente de $40$ pièces par mois, donc
$$u_{n+1}=u_n+40.$$

**Étape 2 — Calculer la production du deuxième mois.**
Le deuxième mois correspond à $n=1$. On obtient
$$u_1=u_0+40=300+40=340.$$

**Étape 3 — Vérifier la cohérence.**
La suite est arithmétique de raison $40$, avec $u_n=300+40n$. Pour $n=1$, on retrouve bien $340$, valeur cohérente avec une production qui augmente.

> **Conclusion.** La production du deuxième mois est $\boxed{340}$ pièces.`,
    r`**Étape 1 — Identifier le rôle de l'indice zéro.**
L'indice $n$ compte les années écoulées depuis le début de l'étude. Pour $n=0$, aucune année ne s'est encore écoulée : on se trouve donc au moment de la situation de départ.

**Étape 2 — Interpréter u zéro.**
La valeur $u_0$ est la valeur de la grandeur au début de l'évolution, avant toute augmentation ou diminution. Par exemple, pour une population initiale de $1000$ habitants augmentant de $2\%$ par an, on a $u_0=1000$ et $u_1=1020$.

**Étape 3 — Conclure.**
La valeur $u_0$ correspond bien à la situation initiale. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La modélisation commence par nommer la grandeur qui évolue : on lui donne une notation $u_n$ où $n$ repère l'étape considérée (A). On traduit ensuite l'évolution par une relation de passage $u_{n+1}=f(u_n)$ (B). Ces deux propositions sont vraies.

**Étape 2 — Justifier C.**
Pour répondre à la question posée, il faut pouvoir calculer la valeur de la grandeur à une étape quelconque : on exprime pour cela $u_n$ en fonction de $n$, par exemple $u_n=u_0+nr$ ou $u_n=u_0\times q^n$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
L'indice $n$ doit avoir un sens précis : nombre d'années, de mois, de rangées. Le choisir au hasard sans lien avec l'étape considérée rendrait la correspondance entre $u_n$ et la réalité incohérente. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Donner une notation $u_n$ à la grandeur qui évolue. », la proposition B : « Écrire la relation de passage $u_{n+1}=f(u_n)$. » et la proposition C : « Exprimer $u_n$ en fonction de $n$ pour répondre. ».`,
    r`**Étape 1 — Appliquer la relation de passage.**
La relation $u_{n+1}=u_n+5$ signifie que l'on ajoute $5$ pour passer d'un terme au suivant. Pour $n=0$, on obtient donc
$$u_1=u_0+5=12+5=17.$$

**Étape 2 — Interpréter la suite.**
La suite $(u_n)$ est arithmétique de raison $5$ et de premier terme $u_0=12$. Son terme général est donc $u_n=12+5n$.

**Étape 3 — Vérifier.**
Pour $n=1$, la formule $u_n=12+5n$ donne bien $12+5=17$. Le résultat est cohérent avec une augmentation de $5$ à chaque étape.

> **Conclusion.** La valeur de $u_1$ est $\boxed{17}$.`,
    r`**Étape 1 — Reconnaître la forme de la relation.**
La relation $u_{n+1}=u_n+7$ s'écrit $u_{n+1}-u_n=7$ : la différence entre deux termes consécutifs est constante, égale à $7$. C'est la définition d'une suite arithmétique.

**Étape 2 — Identifier la raison.**
On passe d'un terme au suivant en ajoutant toujours $7$. La raison de la suite arithmétique est donc $r=7$, et $u_n=u_0+7n$.

**Étape 3 — Choisir la bonne réponse.**
La proposition A décrit correctement cette situation. Une suite géométrique aurait une relation du type $u_{n+1}=q\,u_n$, avec une multiplication et non une addition.

> **Conclusion.** La bonne réponse est la proposition A : « Une suite arithmétique de raison $7$. ».`,
    r`**Étape 1 — Modéliser la hausse.**
Augmenter de $2\%$ revient à multiplier par $1+\frac{2}{100}=1{,}02$. La population après $n$ années vérifie donc
$$u_{n+1}=1{,}02\,u_n, \qquad u_0=1000.$$
C'est une suite géométrique de raison $1{,}02$.

**Étape 2 — Calculer u un.**
Pour $n=0$, on obtient
$$u_1=1{,}02\times u_0=1{,}02\times1000=1020.$$

**Étape 3 — Vérifier.**
Le terme général est $u_n=1000\times1{,}02^n$. Pour $n=1$, on retrouve bien $1020$ habitants, soit une augmentation de $20$ habitants, cohérente avec $2\%$ de $1000$.

> **Conclusion.** La valeur de $u_1$ est $\boxed{1020}$.`,
    r`**Étape 1 — Traduire une hausse de t pour cent.**
Augmenter une grandeur de $t\%$ revient à multiplier sa valeur par $1+\frac{t}{100}$. La relation correcte est donc
$$u_{n+1}=\left(1+\frac{t}{100}\right)u_n,$$
et non $u_{n+1}=u_n+t$.

**Étape 2 — Donner un contre-exemple.**
Prenons $t=10$ et $u_0=200$. Une hausse de $10\%$ donne $200\times1{,}1=220$. La relation $u_{n+1}=u_n+t$ donnerait $200+10=210$, ce qui est faux.

**Étape 3 — Conclure.**
Ajouter $t$ revient à une hausse fixe de $t$ unités, pas à une hausse de $t\%$. La relation proposée est incorrecte. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
$u_{n+1}=u_n+3$ équivaut à $u_{n+1}-u_n=3$ : la différence entre deux termes consécutifs est constante, donc la suite est arithmétique de raison $3$. La proposition A est vraie.

**Étape 2 — Justifier B et C.**
$u_{n+1}=1{,}05\,u_n$ signifie que l'on multiplie chaque terme par $1{,}05$ pour obtenir le suivant : la suite est géométrique de raison $1{,}05$. La proposition B est vraie. De même, $u_{n+1}=u_n-20$ est arithmétique de raison $-20$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Pour $u_{n+1}=u_n^2$, le rapport $\frac{u_{n+1}}{u_n}=u_n$ n'est pas constant : la suite n'est pas géométrique et sa raison ne vaut pas $2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1}=u_n+3$ : arithmétique de raison $3$. », la proposition B : « $u_{n+1}=1{,}05u_n$ : géométrique de raison $1{,}05$. » et la proposition C : « $u_{n+1}=u_n-20$ : arithmétique de raison $-20$. ».`,
    r`**Étape 1 — Repérer le rang du mois demandé.**
La production du mois $n$ est $u_n=200+30n$, avec $n=0$ pour le premier mois. Le mois $n=11$ correspond donc au douzième mois d'activité. On remplace $n$ par $11$ dans l'expression.

**Étape 2 — Calculer.**
On obtient
$$u_{11}=200+30\times11=200+330=530.$$

**Étape 3 — Vérifier.**
La production part de $200$ pièces et augmente de $30$ pièces à chacune des $11$ étapes suivantes : $200+11\times30=530$. Le résultat est cohérent.

> **Conclusion.** La production du mois demandé est $\boxed{530}$ pièces.`,
    r`**Étape 1 — Exprimer la production annuelle.**
La production annuelle totale est la somme des productions des douze mois, c'est-à-dire des termes d'indices $0$ à $11$ :
$$S=\sum_{n=0}^{11}(150+25n).$$

**Étape 2 — Utiliser la linéarité de la somme.**
On sépare les termes constants et le terme en $n$ :
$$S=12\times150+25\times\sum_{n=0}^{11}n.$$
Or $\sum_{n=0}^{11}n=\frac{11\times12}{2}=66$.

**Étape 3 — Calculer et vérifier.**
On obtient
$$S=1800+25\times66=1800+1650=3450.$$
La production mensuelle moyenne vaut $3450/12=287{,}5$ pièces, ce qui est cohérent avec une production allant de $150$ à $425$ pièces.

> **Conclusion.** La production annuelle totale est $\boxed{3450}$ pièces.`,
    r`**Étape 1 — Identifier le type d'évolution.**
La production augmente de $4\%$ par mois : elle est donc multipliée par le coefficient $1+\frac{4}{100}=1{,}04$ à chaque mois. La suite modélisant la production est géométrique de raison $1{,}04$.

**Étape 2 — Écrire l'expression du terme général.**
Le premier terme est $u_0=500$. Pour une suite géométrique, $u_n=u_0\times q^n$, donc
$$u_n=500\times1{,}04^n.$$

**Étape 3 — Choisir la bonne réponse.**
La proposition D donne l'expression correcte. La proposition A décrit une augmentation fixe de $4$ pièces, la proposition B multiplie par $4\%$, et la proposition C utilise la raison $1{,}4$ au lieu de $1{,}04$.

> **Conclusion.** La bonne réponse est la proposition D : « $500\times1{,}04^n$ ».`,
    r`**Étape 1 — Modéliser les intérêts composés.**
Le capital augmente de $5\%$ par an, donc il est multiplié par $1+\frac{5}{100}=1{,}05$ chaque année. On a donc $C_{n+1}=1{,}05\,C_n$ avec $C_0=2000$.

**Étape 2 — Calculer le capital après un an.**
Pour $n=0$,
$$C_1=2000\times1{,}05=2100.$$

**Étape 3 — Comparer avec la valeur proposée.**
Les intérêts de la première année s'élèvent à $2100-2000=100$ € et non à $5$ €. Le capital après un an est donc $2100$ €, pas $2005$ €. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Des intérêts composés à $3\%$ multiplient le capital par $1+\frac{3}{100}=1{,}03$ chaque année : $C_{n+1}=1{,}03\,C_n$. La proposition A est vraie. Un amortissement de $15\%$ multiplie la valeur par $1-\frac{15}{100}=0{,}85$ : $V_{n+1}=0{,}85\,V_n$. La proposition B est vraie.

**Étape 2 — Justifier C.**
Une hausse de $10\%$ suivie d'une baisse de $10\%$ donne le coefficient global $1{,}1\times0{,}9=0{,}99$, différent de $1$. La valeur finale n'est donc pas la valeur initiale. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Augmenter de $t\%$ revient à multiplier par $1+\frac{t}{100}$, et non par $\frac{t}{100}$, qui ne représente que la part ajoutée. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Intérêts composés au taux de $3\%$ : $C_{n+1}=1{,}03\,C_n$. », la proposition B : « Amortissement de $15\%$ : $V_{n+1}=0{,}85\,V_n$. » et la proposition C : « Une hausse de $10\%$ suivie d'une baisse de $10\%$ ne redonne pas la valeur initiale. ».`,
    r`**Étape 1 — Modéliser la dépréciation.**
Perdre $15\%$ par an revient à multiplier la valeur par $1-\frac{15}{100}=0{,}85$. Si $V_n$ désigne la valeur après $n$ années, alors
$$V_{n+1}=0{,}85\,V_n, \qquad V_0=12000.$$

**Étape 2 — Calculer la valeur après deux ans.**
On a $V_n=12000\times0{,}85^n$, donc
$$V_2=12000\times0{,}85^2=12000\times0{,}7225=8670.$$

**Étape 3 — Vérifier étape par étape.**
Après un an, $V_1=12000\times0{,}85=10200$. Après deux ans, $V_2=10200\times0{,}85=8670$. Les deux calculs concordent.

> **Conclusion.** La valeur du matériel après deux ans est $\boxed{8670}$ euros.`,
    r`**Étape 1 — Traduire la condition.**
La population après $n$ années est $u_n=1000\times1{,}02^n$. Elle dépasse $1500$ habitants lorsque
$$1000\times1{,}02^n>1500,$$
soit, en divisant par $1000$,
$$1{,}02^n>1{,}5.$$

**Étape 2 — Tester les puissances données.**
Pour $n=20$, on a $1{,}02^{20}\approx1{,}4859<1{,}5$ : la population ne dépasse pas encore $1500$ habitants. Pour $n=21$, on a $1{,}02^{21}\approx1{,}5157>1{,}5$ : le seuil est franchi.

**Étape 3 — Choisir la bonne réponse.**
Le plus petit nombre d'années vérifiant l'inégalité est donc $21$. La proposition C correspond à cette valeur.

> **Conclusion.** La bonne réponse est la proposition C : « 21 ans ».`,
    r`**Étape 1 — Calculer le capital à intérêts simples.**
Avec $50$ € ajoutés chaque année, le capital après $n$ années est $a_n=1000+50n$. Pour $n=10$,
$$a_{10}=1000+50\times10=1500.$$

**Étape 2 — Calculer le capital à intérêts composés.**
Le capital est multiplié par $1{,}04$ chaque année : $b_n=1000\times1{,}04^n$. Pour $n=10$,
$$b_{10}=1000\times1{,}04^{10}\approx1000\times1{,}48024\approx1480{,}24.$$

**Étape 3 — Comparer et choisir.**
À dix ans, on a $1500>1480{,}24$ : le placement à intérêts simples est le plus avantageux. La proposition B donne ce classement et les deux capitaux.

> **Conclusion.** La bonne réponse est la proposition B : « Le placement simple, avec $1500$ € contre environ $1480{,}24$ €. ».`,
    r`**Étape 1 — Calculer la production annuelle totale.**
La production annuelle est la somme
$$S=\sum_{n=0}^{11}(150+25n)=12\times150+25\times\frac{11\times12}{2}.$$
On obtient $S=1800+25\times66=1800+1650=3450$ pièces.

**Étape 2 — Calculer le terme d'indice onze.**
La production du douzième mois vaut seulement
$$u_{11}=150+25\times11=150+275=425$$ pièces.

**Étape 3 — Comparer.**
La production annuelle totale vaut $3450$ pièces, et non $425$ pièces : le nombre $425$ est la production d'un seul mois. Il ne faut pas confondre un terme de la suite et la somme de ses termes. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Lorsque la question porte sur une somme cumulée, il faut additionner tous les termes concernés. Prendre le dernier terme $u_n$ ne donne que la valeur de la dernière étape, pas le total. La proposition A est vraie.

**Étape 2 — Justifier B et C.**
Pour un capital placé, les intérêts gagnés sont la différence entre le capital final et le capital initial, soit $C_n-C_0$. La proposition B est vraie. Enfin, une réponse chiffrée n'a de sens que si l'on précise son unité et si l'on vérifie que l'ordre de grandeur est raisonnable : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Pour atteindre un seuil, il faut résoudre une inéquation du type $u_n\ge S$. Le rang solution peut être grand, par exemple $21$ années dans le modèle de population. Calculer seulement $u_1$ ne suffit donc pas. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour une somme cumulée, il faut additionner les termes et non prendre le dernier. », la proposition B : « Les intérêts gagnés sont $C_n-C_0$ et non $C_n$. » et la proposition C : « Avant de conclure, on vérifie l'unité et l'ordre de grandeur du résultat. ».`,
    r`**Étape 1 — Exprimer la production mensuelle.**
Notons $u_n$ la production du mois d'indice $n$, avec $n=0$ pour le premier mois. La production initiale est $250$ pièces et elle augmente de $40$ pièces par mois :
$$u_n=250+40n.$$
L'année comporte $12$ mois, donc $n$ varie de $0$ à $11$.

**Étape 2 — Sommer les douze mois.**
La production annuelle totale vaut
$$S=\sum_{n=0}^{11}(250+40n)=12\times250+40\times\frac{11\times12}{2}.$$
Or $\frac{11\times12}{2}=66$.

**Étape 3 — Calculer et vérifier.**
On obtient
$$S=3000+40\times66=3000+2640=5640.$$
La production mensuelle moyenne vaut $5640/12=470$ pièces, valeur cohérente entre $250$ et $690$ pièces.

> **Conclusion.** La production annuelle totale est $\boxed{5640}$ pièces.`,
  ],
  "1re-suites-p8-s1": [
    r`**Étape 1 — Écrire le coefficient multiplicateur.**
Augmenter une grandeur de $20\%$ revient à ajouter $20\%$ de sa valeur, c'est-à-dire à la multiplier par
$$1+\frac{20}{100}=1+0{,}2=1{,}2.$$

**Étape 2 — Interpréter le coefficient.**
Un prix de $100$ € devient ainsi $100\times1{,}2=120$ €. Le coefficient $1{,}2$ traduit bien une hausse de $20\%$, et non une multiplication par $0{,}2$ ou par $20$.

**Étape 3 — Choisir la bonne réponse.**
Le coefficient multiplicateur associé à une hausse de $20\%$ est donc $1{,}2$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1{,}2$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur.**
Une hausse de $25\%$ correspond au coefficient
$$1+\frac{25}{100}=1+0{,}25=1{,}25.$$
Le nouveau prix est donc obtenu en multipliant l'ancien prix par $1{,}25$.

**Étape 2 — Calculer le nouveau prix.**
Le prix initial est $80$ €, donc le nouveau prix vaut
$$80\times1{,}25=80\times\frac54=100.$$
On peut aussi ajouter les $25\%$ de $80$, soit $80\times0{,}25=20$ € : $80+20=100$ €.

**Étape 3 — Vérifier.**
Le prix augmente bien de $20$ €, ce qui représente le quart de $80$ €, donc $25\%$. Le résultat est cohérent.

> **Conclusion.** Le nouveau prix est $\boxed{100}$ euros.`,
    r`**Étape 1 — Écrire le coefficient.**
Augmenter une grandeur de $10\%$ revient à la multiplier par
$$1+\frac{10}{100}=1+0{,}1=1{,}1.$$

**Étape 2 — Vérifier sur un exemple.**
Une valeur de $100$ devient $100\times1{,}1=110$, ce qui correspond bien à une augmentation de $10\%$. Le coefficient $1{,}1$ traduit à la fois la valeur initiale et les $10\%$ ajoutés.

**Étape 3 — Conclure.**
La multiplication par $1{,}1$ correspond exactement à une hausse de $10\%$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Augmenter de $t\%$ revient à multiplier par $1+\frac{t}{100}$ : la proposition A est vraie. Diminuer de $t\%$ revient à multiplier par $1-\frac{t}{100}$ : la proposition B est vraie.

**Étape 2 — Justifier C.**
Pour une baisse de $25\%$, le coefficient vaut
$$1-\frac{25}{100}=1-0{,}25=0{,}75.$$
La proposition C est vraie.

**Étape 3 — Réfuter D.**
Augmenter de $5\%$ revient à multiplier par $1+\frac{5}{100}=1{,}05$, et non par $0{,}05$ qui ne représente que la part ajoutée. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Augmenter de $t\%$ : multiplier par $1+\frac{t}{100}$. », la proposition B : « Diminuer de $t\%$ : multiplier par $1-\frac{t}{100}$. » et la proposition C : « Une baisse de $25\%$ correspond à une multiplication par $0{,}75$. ».`,
    r`**Étape 1 — Écrire le coefficient multiplicateur.**
Une baisse de $30\%$ correspond à la multiplication par
$$1-\frac{30}{100}=1-0{,}3=0{,}7.$$

**Étape 2 — Calculer le nouveau prix.**
Le prix initial est $200$ €, donc le nouveau prix vaut
$$200\times0{,}7=140.$$
On peut aussi calculer la remise : $200\times0{,}3=60$ €, puis $200-60=140$ €.

**Étape 3 — Vérifier.**
La baisse est bien de $60$ €, soit $30\%$ de $200$ €. Le nouveau prix est cohérent avec une diminution de près d'un tiers.

> **Conclusion.** Le nouveau prix est $\boxed{140}$ euros.`,
    r`**Étape 1 — Calculer le coefficient global.**
Une hausse de $10\%$ multiplie par $1{,}1$ et une baisse de $10\%$ multiplie par $0{,}9$. Le coefficient global est donc
$$1{,}1\times0{,}9=0{,}99.$$

**Étape 2 — Interpréter ce coefficient.**
Le prix final vaut $0{,}99$ fois le prix initial, soit $99\%$ de celui-ci. Il a donc légèrement diminué de $1\%$, et non augmenté.

**Étape 3 — Choisir la bonne réponse.**
La proposition B traduit exactement ce résultat. La proposition A est fausse car les pourcentages ne s'appliquent pas à la même valeur de départ.

> **Conclusion.** La bonne réponse est la proposition B : « Donne $99\%$ du prix initial. ».`,
    r`**Étape 1 — Modéliser chaque hausse.**
Une hausse de $10\%$ correspond à un coefficient de $1+\frac{10}{100}=1{,}1$. Deux hausses successives donnent donc un coefficient global de
$$1{,}1\times1{,}1=1{,}21.$$

**Étape 2 — Appliquer au prix initial.**
Le prix initial est $250$ €, donc le prix final vaut
$$250\times1{,}21=302{,}5.$$
On peut aussi calculer la première hausse : $250\times1{,}1=275$, puis $275\times1{,}1=302{,}5$.

**Étape 3 — Vérifier.**
La hausse totale est de $52{,}5$ €, soit $\frac{52{,}5}{250}\times100=21\%$ du prix initial. Le résultat est cohérent avec le coefficient $1{,}21$.

> **Conclusion.** Le prix final est $\boxed{302{,}5}$ euros.`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
Une hausse de $20\%$ multiplie une grandeur par
$$1+\frac{20}{100}=1{,}2.$$

**Étape 2 — Calculer celui de la baisse.**
Une baisse de $20\%$ multiplie ensuite la grandeur obtenue par
$$1-\frac{20}{100}=0{,}8.$$
Le coefficient global est donc $1{,}2\times0{,}8=0{,}96$.

**Étape 3 — Comparer à la valeur initiale.**
Comme $0{,}96\ne1$, le prix final n'est pas égal au prix initial : il vaut $96\%$ de celui-ci, soit une baisse de $4\%$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Deux hausses de $10\%$ multiplient par $1{,}1\times1{,}1=1{,}21$ : la proposition A est vraie. Une hausse de $50\%$ puis une baisse de $50\%$ donnent le coefficient $1{,}5\times0{,}5=0{,}75$ : la proposition B est vraie.

**Étape 2 — Justifier C.**
Une baisse de $20\%$ multiplie par $0{,}8$ et une hausse de $25\%$ multiplie par $1{,}25$. Le coefficient global vaut
$$0{,}8\times1{,}25=1,$$
donc la valeur initiale est bien retrouvée : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Le coefficient global vaut $1{,}1\times0{,}9\times1{,}1=0{,}99\times1{,}1=1{,}089$, différent de $1{,}1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Deux hausses successives de $10\%$ donnent un coefficient global de $1{,}21$. », la proposition B : « Une hausse de $50\%$ suivie d'une baisse de $50\%$ donne un coefficient global de $0{,}75$. » et la proposition C : « Une baisse de $20\%$ suivie d'une hausse de $25\%$ redonne la valeur initiale. ».`,
    r`**Étape 1 — Traduire chaque évolution.**
Une hausse de $8\%$ multiplie la grandeur par
$$1+\frac{8}{100}=1{,}08,$$
et une baisse de $8\%$ la multiplie par
$$1-\frac{8}{100}=0{,}92.$$

**Étape 2 — Composer les deux coefficients.**
Le coefficient global est le produit
$$1{,}08\times0{,}92=0{,}9936.$$
On peut vérifier avec $100$ : $100\times1{,}08=108$, puis $108\times0{,}92=99{,}36$.

**Étape 3 — Interpréter le résultat.**
Le coefficient $0{,}9936$ est inférieur à $1$ : la grandeur a légèrement diminué de $0{,}64\%$. La hausse et la baisse ne se compensent pas exactement.

> **Conclusion.** Le coefficient multiplicateur global est $\boxed{0{,}9936}$.`,
    r`**Étape 1 — Modéliser le placement.**
Le capital est multiplié par $1+\frac{3}{100}=1{,}03$ chaque année. Après $n$ années, il vaut
$$C_n=5000\times1{,}03^n.$$

**Étape 2 — Calculer pour n égal dix.**
On a
$$C_{10}=5000\times1{,}03^{10}\approx5000\times1{,}343916\approx6719{,}58.$$

**Étape 3 — Vérifier l'ordre de grandeur.**
Les intérêts gagnés sont environ $1719{,}58$ €, soit environ $34\%$ du capital initial sur dix ans. Avec $3\%$ par an, cela correspond à un ordre de grandeur raisonnable.

> **Conclusion.** Le capital après dix ans est $\boxed{6719{,}58}$ euros.`,
    r`**Étape 1 — Écrire le coefficient global.**
Une hausse de $t\%$ multiplie par $1+\frac{t}{100}$, et la baisse de $t\%$ qui suit multiplie par $1-\frac{t}{100}$. Le coefficient global est donc
$$\left(1+\frac{t}{100}\right)\left(1-\frac{t}{100}\right)=1-\left(\frac{t}{100}\right)^2,$$
par l'identité remarquable $(a+b)(a-b)=a^2-b^2$.

**Étape 2 — Vérifier sur un exemple.**
Pour $t=10$, le coefficient vaut $1-0{,}1^2=0{,}99$, ce qui correspond à $1{,}1\times0{,}9=0{,}99$.

**Étape 3 — Choisir la bonne réponse.**
L'expression $1-\left(\frac{t}{100}\right)^2$ est la proposition A. Les autres propositions oublient que la baisse s'applique au prix déjà augmenté.

> **Conclusion.** La bonne réponse est la proposition A : « $1-\left(\frac{t}{100}\right)^2$ ».`,
    r`**Étape 1 — Traduire la hausse.**
Une hausse de $50\%$ multiplie la grandeur par
$$1+\frac{50}{100}=1{,}5.$$

**Étape 2 — Traduire la baisse.**
Une baisse de $50\%$ multiplie ensuite par
$$1-\frac{50}{100}=0{,}5.$$
Le coefficient global vaut donc $1{,}5\times0{,}5=0{,}75$.

**Étape 3 — Comparer à la valeur initiale.**
Comme $0{,}75\ne1$, la valeur finale n'est pas la valeur initiale : elle en représente $75\%$, soit une baisse de $25\%$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Un placement à intérêts composés de $3\%$ par an augmente le capital de $3\%$ chaque année. Le capital est donc multiplié par $1+\frac{3}{100}=1{,}03$ à chaque étape. La proposition A est vraie.

**Étape 2 — Justifier B et C.**
Après $n$ années, le capital vaut $C_n=5000\times1{,}03^n$, donc $C_{10}=5000\times1{,}03^{10}$ : la proposition B est vraie. Les intérêts gagnés sont la différence entre le capital final et le capital initial, soit $C_{10}-5000$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
L'expression $5000\times1{,}03^{10}$ est le capital final, capital initial compris. Elle ne représente pas les seuls intérêts gagnés. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque année, le capital est multiplié par $1{,}03$. », la proposition B : « Après $10$ ans, le capital vaut $5000\times1{,}03^{10}$ euros. » et la proposition C : « Les intérêts gagnés en $10$ ans sont $C_{10}-5000$, où $C_{10}$ est le capital final. ».`,
    r`**Étape 1 — Modéliser la dépréciation.**
Une baisse de $15\%$ par an multiplie la valeur par
$$1-\frac{15}{100}=0{,}85.$$
Après $n$ années, la valeur est donc $V_n=12000\times0{,}85^n$.

**Étape 2 — Calculer pour n égal trois.**
On a
$$V_3=12000\times0{,}85^3=12000\times0{,}614125=7369{,}5.$$

**Étape 3 — Arrondir à l'euro.**
La valeur exacte est $7369{,}5$ €. À l'euro le plus proche, on obtient $7370$ €. La valeur est cohérente : le matériel a perdu environ $38{,}6\%$ de sa valeur en trois ans.

> **Conclusion.** La valeur arrondie à l'euro est $\boxed{7370}$ euros.`,
    r`**Étape 1 — Calculer le prix après la hausse.**
Une hausse de $25\%$ multiplie le prix par $1{,}25$. Pour revenir au prix initial, il faut donc multiplier le prix augmenté par l'inverse de $1{,}25$, soit
$$\frac{1}{1{,}25}=0{,}8.$$

**Étape 2 — Interpréter ce coefficient.**
Multiplier par $0{,}8$ revient à diminuer de $20\%$, puisque
$$1-0{,}8=0{,}2=\frac{20}{100}.$$
La baisse cherche à compenser $25\%$ du prix augmenté, ce qui représente $20\%$ du prix de départ.

**Étape 3 — Choisir la bonne réponse.**
La baisse nécessaire est de $20\%$, ce qui correspond à la proposition B. Répondre $25\%$ reviendrait à appliquer les deux taux à la même valeur de référence.

> **Conclusion.** La bonne réponse est la proposition B : « $20\%$ ».`,
    r`**Étape 1 — Modéliser le capital.**
Le capital est multiplié par $1+\frac{5}{100}=1{,}05$ par an. Après $n$ années, il vaut donc
$$C_n=2000\times1{,}05^n.$$
Il dépasse $4000$ € lorsque $1{,}05^n>2$.

**Étape 2 — Tester les valeurs données.**
Pour $n=14$, on a $1{,}05^{14}\approx1{,}9799<2$ : le capital est encore inférieur à $4000$ €. Pour $n=15$, on a $1{,}05^{15}\approx2{,}0789>2$ : le capital dépasse $4000$ €.

**Étape 3 — Choisir la bonne réponse.**
Le plus petit nombre d'années qui convient est donc $15$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « 15 ans ».`,
    r`**Étape 1 — Traduire la première hausse.**
Une hausse de $10\%$ multiplie la grandeur par
$$1+\frac{10}{100}=1{,}1.$$

**Étape 2 — Enchaîner la seconde hausse.**
La seconde hausse de $10\%$ s'applique à la valeur déjà augmentée et multiplie donc encore par $1{,}1$. Le coefficient global est
$$1{,}1\times1{,}1=1{,}21.$$

**Étape 3 — Comparer au coefficient proposé.**
Le coefficient global vaut $1{,}21$ et non $1{,}2$ : cela correspond à une hausse totale de $21\%$, car les $10\%$ de la seconde étape s'appliquent aussi aux $10\%$ déjà ajoutés. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Un coefficient multiplicateur supérieur à $1$ signifie que la valeur finale est plus grande que la valeur initiale : la grandeur a augmenté. La proposition A est vraie.

**Étape 2 — Justifier B et C.**
Pour deux évolutions successives de coefficients $c_1$ et $c_2$, la valeur finale vaut $V_0\times c_1\times c_2$ : les coefficients se multiplient (B). Après une hausse de $t\%$, revenir au prix initial demande de multiplier par l'inverse de $1+\frac{t}{100}$, ce qui ne correspond pas à une baisse de $t\%$ (C). Ces deux propositions sont vraies.

**Étape 3 — Réfuter D.**
Une hausse de $20\%$ suivie d'une baisse de $20\%$ donne le coefficient $1{,}2\times0{,}8=0{,}96$, et non $1$. Le prix final vaut $96\%$ du prix initial. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un coefficient multiplicateur supérieur à $1$ correspond à une hausse. », la proposition B : « Deux évolutions successives se composent en multipliant leurs coefficients multiplicateurs. » et la proposition C : « Une baisse qui compense une hausse de $t\%$ n'a pas le même taux que cette hausse. ».`,
    r`**Étape 1 — Écrire le coefficient global.**
Une hausse de $20\%$ multiplie le prix par $1+\frac{20}{100}=1{,}2$. La baisse de $15\%$ qui suit multiplie par $1-\frac{15}{100}=0{,}85$. Le coefficient global est donc
$$1{,}2\times0{,}85=1{,}02.$$

**Étape 2 — Exprimer le prix final.**
Si $P$ désigne le prix initial, le prix final est $P\times1{,}02$. On sait qu'il vaut $306$ €, donc
$$P\times1{,}02=306.$$

**Étape 3 — Résoudre et vérifier.**
On obtient
$$P=\frac{306}{1{,}02}=300.$$
Vérification : $300\times1{,}2=360$, puis $360\times0{,}85=306$. Le résultat est cohérent.

> **Conclusion.** Le prix initial était $\boxed{300}$ euros.`,
  ],
  "1re-suites-p9-s0": [
    r`**Étape 1 — Étudier la différence entre deux termes consécutifs.**
Pour tout entier $n\ge0$,
$$u_{n+1}-u_n=\bigl(2(n+1)+1\bigr)-(2n+1)=2n+3-2n-1=2.$$
La différence est constante et strictement positive.

**Étape 2 — Conclure sur le sens de variation.**
Comme $u_{n+1}-u_n=2>0$ pour tout $n\ge0$, la suite est strictement croissante. Elle n'est ni constante ni géométrique, car on ajoute toujours $2$ et l'on ne multiplie pas par un rapport constant.

**Étape 3 — Choisir la bonne réponse.**
Seule la proposition B traduit correctement ce résultat.

> **Conclusion.** La bonne réponse est la proposition B : « La suite $(u_n)$ est croissante. ».`,
    r`**Étape 1 — Repérer les indices des termes.**
La somme $\sum_{k=3}^{10}u_k$ s'écrit
$$u_3+u_4+u_5+u_6+u_7+u_8+u_9+u_{10}.$$
Les indices vont de $3$ à $10$ inclus.

**Étape 2 — Compter les termes.**
Le nombre de termes d'une somme allant de l'indice $p$ à l'indice $n$ est
$$n-p+1=10-3+1=8.$$

**Étape 3 — Éviter le piège.**
Calculer seulement $10-3=7$ oublierait le terme de départ $u_3$. La somme comporte bien huit termes.

> **Conclusion.** La somme comporte $\boxed{8}$ termes.`,
    r`**Étape 1 — Calculer les premiers termes.**
La suite est définie par $u_0=0$ et $u_{n+1}=u_n+1$. On obtient donc
$$u_1=u_0+1=1, \qquad u_2=u_1+1=2.$$

**Étape 2 — Comparer à la formule proposée.**
Si l'on avait $u_n=n+1$ pour tout $n\ge0$, alors en $n=0$ on trouverait $u_0=0+1=1$, ce qui contredit $u_0=0$. La formule correcte est $u_n=n$, avec $u_0=0$.

**Étape 3 — Conclure.**
L'erreur vient de l'oubli du terme initial dans l'expression du terme général. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Le rang $n$ est un indice entier qui repère la position du terme, tandis que $u_n$ est la valeur de ce terme : les confondre conduit à des erreurs, donc A est une erreur à éviter. Pour $u_0=0$ et $u_{n+1}=u_n+1$, on a $u_n=n$ et non $n+1$ : la proposition B décrit une erreur à éviter.

**Étape 2 — Justifier C.**
Sans le terme initial $u_0$, on ne peut pas déterminer la valeur des termes suivants : oublier $u_0$ est bien une erreur fréquente. La proposition C est à éviter.

**Étape 3 — Écarter D.**
Compter les termes de $u_p$ à $u_n$ en écrivant $n-p+1$ est la règle correcte, et non une erreur. La proposition D ne doit donc pas être évitée.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Confondre le rang $n$ et la valeur du terme $u_n$. », la proposition B : « Écrire $u_{n+1}=u_n+1$ avec $u_0=0$ et croire que cela donne $u_n=n+1$. » et la proposition C : « Oublier le terme initial $u_0$ dans le calcul de $u_n$. ».`,
    r`**Étape 1 — Repérer les indices.**
La somme $u_0+u_1+\cdots+u_7$ fait intervenir les termes d'indices
$$0,\ 1,\ 2,\ 3,\ 4,\ 5,\ 6,\ 7.$$

**Étape 2 — Compter les termes.**
On applique la formule du nombre de termes de $u_p$ à $u_n$ :
$$n-p+1=7-0+1=8.$$
Il y a bien huit termes, car les indices commencent à $0$.

**Étape 3 — Vérifier.**
La somme commence à $u_0$ et se termine à $u_7$ : il y a un terme de plus que l'indice final, soit huit termes.

> **Conclusion.** La somme comporte $\boxed{8}$ termes.`,
    r`**Étape 1 — Identifier la suite lorsque q vaut un.**
Si $q=1$, alors pour tout $n\ge0$, $u_{n+1}=1\times u_n=u_n$. Tous les termes de la suite sont donc égaux au premier terme : $u_n=u_0$.

**Étape 2 — Additionner les termes.**
La somme $u_0+u_1+\cdots+u_n$ contient $n+1$ termes, puisque les indices vont de $0$ à $n$. Chacun vaut $u_0$, donc
$$u_0+u_1+\cdots+u_n=(n+1)u_0.$$

**Étape 3 — Écarter les autres formules.**
La fraction $\frac{1-q^{n+1}}{1-q}$ n'est pas définie pour $q=1$, car son dénominateur serait nul. La proposition A est donc la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(n+1)u_0$ ».`,
    r`**Étape 1 — Développer la somme.**
Pour $k$ variant de $0$ à $2$, la somme s'écrit
$$\sum_{k=0}^{2}2^k=2^0+2^1+2^2.$$

**Étape 2 — Calculer chaque terme.**
On a $2^0=1$, $2^1=2$ et $2^2=4$. Donc
$$\sum_{k=0}^{2}2^k=1+2+4=7.$$

**Étape 3 — Vérifier avec la formule.**
C'est une somme géométrique de raison $2$ et de premier terme $1$ : $\frac{1-2^3}{1-2}=\frac{1-8}{-1}=7$. Les deux méthodes concordent.

> **Conclusion.** La valeur de la somme est $\boxed{7}$.`,
    r`**Étape 1 — Écrire le coefficient d'une hausse de 5 pour cent.**
Augmenter une grandeur de $5\%$ revient à la multiplier par
$$1+\frac{5}{100}=1+0{,}05=1{,}05.$$

**Étape 2 — Interpréter le nombre 0,05.**
Le nombre $0{,}05$ représente seulement la part ajoutée, soit $5\%$ de la valeur initiale. Multiplier directement par $0{,}05$ reviendrait à prendre $5\%$ de la valeur, ce qui donnerait une valeur bien plus petite que l'original.

**Étape 3 — Comparer et conclure.**
Pour une valeur de $100$, on obtient $100\times1{,}05=105$ et non $100\times0{,}05=5$. La multiplication par $0{,}05$ ne correspond donc pas à une hausse de $5\%$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Pour $q\ne1$, la somme des termes de $u_0$ à $u_n$ vaut $u_0\times\frac{1-q^{n+1}}{1-q}$, car elle compte $n+1$ termes. La proposition A est vraie.

**Étape 2 — Justifier B et C.**
Pour la somme $u_0+\cdots+u_{n-1}$, le dernier exposant est $n-1$, d'où $u_0\times\frac{1-q^n}{1-q}$ si $q\ne1$ : la proposition B est vraie. Si $q=1$, tous les termes valent $u_0$ et la somme de $n+1$ termes vaut $(n+1)u_0$ : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Pour $q=1$, le dénominateur $1-q$ est nul : la fraction n'est pas définie et l'on ne peut pas remplacer $q$ par $1$ dans cette formule. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0\frac{1-q^{n+1}}{1-q}$ pour $q\ne1$. », la proposition B : « $u_0\frac{1-q^n}{1-q}$ pour la somme $u_0+\cdots+u_{n-1}$ si $q\ne1$. » et la proposition C : « $(n+1)u_0$ si $q=1$. ».`,
    r`**Étape 1 — Écrire les quatre premiers termes.**
Avec $u_0=3$ et $q=2$, on a $u_1=3\times2=6$, $u_2=6\times2=12$ et $u_3=12\times2=24$.

**Étape 2 — Additionner les termes.**
La somme demandée vaut
$$u_0+u_1+u_2+u_3=3+6+12+24=45.$$
On peut vérifier avec la formule : $3\times\frac{1-2^4}{1-2}=3\times\frac{1-16}{-1}=3\times15=45$.

**Étape 3 — Vérifier.**
La somme est cohérente avec une suite géométrique de raison $2$ et de premier terme $3$. La valeur obtenue est donc certaine.

> **Conclusion.** La valeur de la somme est $\boxed{45}$.`,
    r`**Étape 1 — Écrire les premiers termes.**
Avec $u_0=16$ et $q=\frac12$, on obtient
$$u_0=16,\quad u_1=8,\quad u_2=4,\quad u_3=2.$$

**Étape 2 — Additionner.**
La somme des quatre premiers termes vaut
$$16+8+4+2=30.$$

**Étape 3 — Vérifier par la formule.**
La somme de $u_0$ à $u_3$ vaut $u_0\times\frac{1-q^4}{1-q}=16\times\frac{1-\frac{1}{16}}{1-\frac12}=16\times\frac{\frac{15}{16}}{\frac12}=30$. Le calcul est confirmé.

> **Conclusion.** La valeur de la somme est $\boxed{30}$.`,
    r`**Étape 1 — Identifier le rôle des quantificateurs.**
L'affirmation « pour tout entier $n$, $u_{n+1}\ge u_n$ » commence par un quantificateur universel. Sa négation commence par un quantificateur existentiel : « il existe au moins un entier $n$ ».

**Étape 2 — Nier l'inégalité.**
La négation de $u_{n+1}\ge u_n$ est $u_{n+1}<u_n$ : l'égalité est exclue, car $u_{n+1}=u_n$ rendrait l'inégalité initiale vraie. Ainsi, la négation est « il existe au moins un entier $n$ tel que $u_{n+1}<u_n$ ».

**Étape 3 — Choisir la bonne réponse.**
La proposition C reprend exactement cette négation. Les propositions A et D conservent à tort « pour tout $n$ », et la proposition B utilise une inégalité large.

> **Conclusion.** La bonne réponse est la proposition C : « Il existe au moins un entier $n$ tel que $u_{n+1}<u_n$. ».`,
    r`**Étape 1 — Étudier les valeurs de la suite.**
Pour $n\ge0$, on a $(-1)^n=1$ lorsque $n$ est pair et $(-1)^n=-1$ lorsque $n$ est impair. Ainsi,
$$u_0=1,\quad u_1=-1,\quad u_2=1,\quad u_3=-1.$$

**Étape 2 — Vérifier la majoration.**
Pour tout $n\ge0$, on a $u_n\le1$, puisque ses valeurs sont $1$ ou $-1$. Le nombre $1$ est donc un majorant de la suite.

**Étape 3 — Conclure.**
La suite est bien majorée par $1$, et ce majorant est même atteint pour les rangs pairs. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Dans la formule $u_0\frac{1-q^{n+1}}{1-q}$, le dénominateur s'annule lorsque $q=1$ : il faut donc traiter ce cas à part, et A est vraie. Pour une suite à termes strictement positifs, $u_n>0$ : diviser les deux membres d'une inégalité par $u_n$ ne change pas le sens de l'inégalité. La proposition B est vraie.

**Étape 2 — Justifier C.**
La négation de « pour tout $n$, $u_n\ge0$ » s'obtient en remplaçant « pour tout » par « il existe » et en niant l'inégalité : on obtient « il existe un $n$ tel que $u_n<0$ ». La proposition C est vraie.

**Étape 3 — Réfuter D.**
Une suite majorée n'est pas forcément croissante : la suite $u_n=(-1)^n$ est majorée par $1$ et n'est pas croissante. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans la formule de la somme géométrique, le cas $q=1$ doit être traité à part. », la proposition B : « Pour une suite à termes strictement positifs, diviser une inégalité par $u_n$ conserve le sens. » et la proposition C : « La négation de « pour tout $n$, $u_n\ge0$ » est « il existe un $n$ tel que $u_n<0$ ». ».`,
    r`**Étape 1 — Isoler l'inégalité.**
On cherche le plus petit entier $n\ge0$ tel que
$$2-\frac{1}{n+1}>1{,}9.$$
En retranchant $2$ des deux membres, on obtient
$$-\frac{1}{n+1}>-0{,}1.$$
En multipliant par $-1$, le sens de l'inégalité change :
$$\frac{1}{n+1}<0{,}1.$$

**Étape 2 — Résoudre avec n positif.**
Comme $n+1>0$, on peut prendre les inverses en changeant encore le sens :
$$n+1>10,$$
donc $n>9$.

**Étape 3 — Identifier le plus petit entier.**
Le plus petit entier $n\ge0$ strictement supérieur à $9$ est $n=10$. On vérifie : $u_{10}=2-\frac{1}{11}\approx1{,}909>1{,}9$, tandis que $u_9=2-\frac{1}{10}=1{,}9$ n'est pas strictement supérieur à $1{,}9$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{10}$.`,
    r`**Étape 1 — Vérifier que 2 est un majorant.**
Pour tout entier $n\ge0$, on a $n+1>0$, donc $\frac{1}{n+1}>0$. En retranchant cette quantité positive à $2$, on obtient
$$u_n=2-\frac{1}{n+1}<2.$$
Ainsi, $u_n\le2$ pour tout $n$ : le nombre $2$ est bien un majorant de la suite.

**Étape 2 — Chercher si 2 est atteint.**
Pour que $2$ soit le maximum de la suite, il faudrait qu'il existe un entier $n\ge0$ tel que $u_n=2$. Or l'égalité $2-\frac{1}{n+1}=2$ imposerait $\frac{1}{n+1}=0$, ce qui est impossible pour un entier $n$.

**Étape 3 — Choisir la bonne réponse.**
Le nombre $2$ n'est jamais atteint : c'est un majorant, mais pas un maximum. La proposition D donne la bonne explication.

> **Conclusion.** La bonne réponse est la proposition D : « Non, car $u_n<2$ pour tout $n$ : la valeur $2$ n'est jamais atteinte. ».`,
    r`**Étape 1 — Examiner la proposition A.**
La suite majorée n'est pas forcément convergente. Par exemple, la suite $u_n=(-1)^n$ est majorée par $1$ mais elle prend alternativement les valeurs $1$ et $-1$ : elle ne converge pas. La proposition A est fausse.

**Étape 2 — Examiner la proposition B.**
La suite $u_n=(-1)^n$ vérifie $u_n\le1$ pour tout $n\ge0$ : elle est majorée. Comme ses valeurs oscillent entre $1$ et $-1$, elle n'admet pas de limite et diverge. La proposition B est vraie.

**Étape 3 — Réfuter C et D.**
La suite $u_n=n$ est croissante mais non majorée : C est fausse. La suite $(-1)^n$ n'est ni croissante ni décroissante, ce qui montre que D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « La suite définie par $u_n=(-1)^n$ est majorée et divergente. ».`,
    r`**Étape 1 — Vérifier la majoration.**
Pour tout $n\ge0$, on a $n+1>0$, donc $\frac{1}{n+1}>0$. Ainsi,
$$u_n=2-\frac{1}{n+1}<2.$$
Tous les termes de la suite sont strictement inférieurs à $2$.

**Étape 2 — Examiner la possibilité d'un maximum égal à 2.**
Un maximum est une valeur effectivement atteinte par la suite. Or l'égalité $u_n=2$ équivaudrait à $\frac{1}{n+1}=0$, ce qui n'a aucun sens pour un entier $n\ge0$. Aucun terme ne vaut $2$.

**Étape 3 — Conclure.**
La valeur $2$ est seulement un majorant, pas un maximum. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Les indices de $u_p$ à $u_n$ sont au nombre de $n-p+1$ : la proposition A est vraie. Un majorant est seulement une valeur qui borne la suite par le haut ; il peut ne jamais être atteint, comme $2$ pour la suite $u_n=2-\frac{1}{n+1}$. La proposition B est vraie.

**Étape 2 — Justifier C.**
La suite $u_n=(-1)^n$ vérifie $u_n\le1$ pour tout $n$, donc elle est majorée. Mais elle alterne entre $1$ et $-1$ et n'a pas de limite : elle ne converge pas. La proposition C est vraie.

**Étape 3 — Réfuter D.**
La négation de « pour tout $n$, $u_n\ge0$ » est « il existe au moins un $n$ tel que $u_n<0$ », et non « pour tout $n$, $u_n<0$ ». La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le nombre de termes de $u_p+u_{p+1}+\cdots+u_n$ est $n-p+1$. », la proposition B : « Un majorant d'une suite n'est pas forcément atteint par un terme de la suite. » et la proposition C : « La suite définie par $u_n=(-1)^n$ est majorée mais elle ne converge pas. ».`,
    r`**Étape 1 — Identifier les termes de la somme.**
La somme $u_0+u_1+\cdots+u_5$ contient les six premiers termes de la suite géométrique de premier terme $u_0=3$ et de raison $q=\frac12$. On a donc
$$S=u_0\times\frac{1-q^6}{1-q}=3\times\frac{1-\left(\frac12\right)^6}{1-\frac12}.$$

**Étape 2 — Simplifier l'expression.**
On sait que $1-q=1-\frac12=\frac12$ et que $\left(\frac12\right)^6=\frac{1}{64}$. Ainsi,
$$S=3\times\frac{1-\frac{1}{64}}{\frac12}=3\times2\times\frac{63}{64}=6\times\frac{63}{64}=\frac{189}{32}.$$

**Étape 3 — Donner la valeur décimale exacte.**
La fraction $\frac{189}{32}$ vaut $5{,}90625$. On vérifie en additionnant les six termes : $3+1{,}5+0{,}75+0{,}375+0{,}1875+0{,}09375=5{,}90625$.

> **Conclusion.** La valeur exacte de la somme est $\boxed{5{,}90625}$.`,
  ],
  "1re-suites-p10-s0": [
    r`**Étape 1 — Appliquer la relation.**
La suite est définie par $u_0=1$ et $u_{n+1}=2u_n+3$. Pour $n=0$, la relation donne $u_1=2u_0+3$.

**Étape 2 — Calculer.**
On remplace $u_0$ par $1$ : $u_1=2\times 1+3=2+3=5$.

**Étape 3 — Conclure.**
Le terme d'indice $1$ vaut $5$. On peut poursuivre : $u_2=2\times 5+3=13$, ce qui correspond à l'exemple du cours. On vérifie aussi que $u_1-\ell=5-(-3)=8$ et $u_0-\ell=1-(-3)=4$, donc $u_1-\ell=2(u_0-\ell)$.

> **Conclusion.** La valeur de $u_1$ est $\boxed{5}$.`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
Le point fixe $\ell$ vérifie $\ell=3\ell+4$. On regroupe les termes en $\ell$ : $\ell-3\ell=4$, soit $-2\ell=4$.

**Étape 2 — Résoudre.**
On divise par $-2$ : $\ell=\frac{4}{-2}=-2$. On vérifie que $3\times(-2)+4=-6+4=-2=\ell$.

**Étape 3 — Éliminer les distracteurs.**
A donnerait $3\times 2+4=10\ne 2$, C donnerait $16\ne 4$ et D donnerait $-8\ne -4$. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $-2$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_0=1$, puis $u_1=2\times 1+3=5$, puis $u_2=2\times 5+3=13$.

**Étape 2 — Comparer les rapports.**
Si la suite était géométrique, le rapport $\frac{u_1}{u_0}$ serait constant. Ici, $\frac{u_1}{u_0}=\frac51=5$ et $\frac{u_2}{u_1}=\frac{13}{5}=2{,}6$. Ces rapports sont différents.

**Étape 3 — Conclure.**
La suite n'est donc pas géométrique. La réponse est négative. En général, une suite $u_{n+1}=a u_n+b$ avec $b\ne 0$ n'est ni arithmétique ni géométrique.

> **Conclusion.** La réponse est « non » : les rapports $\frac{u_1}{u_0}=5$ et $\frac{u_2}{u_1}=2{,}6$ sont différents.`,
    r`**Étape 1 — Écrire l'équation.**
Le point fixe $\ell$ vérifie $\ell=\frac12\ell+3$. On soustrait $\frac12\ell$ des deux côtés : $\ell-\frac12\ell=3$, soit $\frac12\ell=3$.

**Étape 2 — Résoudre.**
On multiplie par $2$ : $\ell=6$. On vérifie que $\frac12\times 6+3=3+3=6$, ce qui confirme le résultat.

**Étape 3 — Conclure.**
Le point fixe de la relation est donc $\ell=6$. C'est la valeur vers laquelle tend la suite si elle converge.

> **Conclusion.** Le point fixe vaut $\boxed{6}$.`,
    r`**Étape 1 — Utiliser la définition du point fixe.**
Le réel $\ell$ vérifie $\ell=a\ell+b$. On en déduit $b=\ell-a\ell=(1-a)\ell$.

**Étape 2 — Calculer $v_{n+1}$.**
Par définition, $v_n=u_n-\ell$. Alors $v_{n+1}=u_{n+1}-\ell=a u_n+b-\ell$. En remplaçant $b$ par $\ell-a\ell$, on obtient $v_{n+1}=a u_n+\ell-a\ell-\ell=a(u_n-\ell)=a v_n$.

**Étape 3 — Conclure.**
La suite $(v_n)$ vérifie $v_{n+1}=a v_n$ : elle est donc géométrique de raison $a$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « géométrique de raison $a$ ».`,
    r`**Étape 1 — Chercher le point fixe.**
Pour $u_{n+1}=3u_n-4$, le point fixe vérifie $\ell=3\ell-4$, donc $-2\ell=-4$ et $\ell=2$.

**Étape 2 — Reconnaître le terme initial.**
On a $u_0=2=\ell$. La suite $(v_n)$ définie par $v_n=u_n-2$ est géométrique de raison $3$ et vérifie $v_0=u_0-2=0$.

**Étape 3 — Conclure.**
Comme $v_0=0$, tous les termes $v_n$ sont nuls, donc $u_n=2$ pour tout $n$. En particulier, $u_2=2$. On peut vérifier $u_1=3\times 2-4=2$.

> **Conclusion.** La valeur de $u_2$ est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=2u_n+1$, on résout $\ell=2\ell+1$, ce qui donne $\ell=-1$.

**Étape 2 — Utiliser la suite auxiliaire.**
On pose $v_n=u_n-(-1)=u_n+1$. Alors $v_{n+1}=2v_n$ et $v_0=u_0+1=0+1=1$. Ainsi, $v_n=1\times 2^n=2^n$.

**Étape 3 — Revenir à $u_n$ et éliminer.**
On a $u_n=v_n-1=2^n-1$. On vérifie $u_0=0$, $u_1=1$ et $u_2=3$. B donnerait $u_0=2$, C $u_0=1$ et D $u_0=0$ mais $u_1=-3$. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n=2^n-1$ ».`,
    r`**Étape 1 — Chercher le point fixe.**
Pour $u_{n+1}=3u_n-4$, on résout $\ell=3\ell-4$, d'où $\ell=2$.

**Étape 2 — Calculer les termes.**
On a $u_0=2$, puis $u_1=3\times 2-4=2$, puis $u_2=3\times 2-4=2$. Tous les termes semblent égaux à $2$.

**Étape 3 — Conclure.**
Comme $u_0$ est égal au point fixe, la suite est constante égale à $2$. La réponse est positive. On peut le voir aussi avec $v_n=u_n-2$ : $v_0=0$ et $v_{n+1}=3v_n$, donc $v_n=0$.

> **Conclusion.** La réponse est « oui » : la suite est constante égale à $2$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\ell=2\ell+3$ donne $\ell=-3$ : vraie. B : $u_{n+1}+3=2u_n+6=2(u_n+3)$, donc $(u_n+3)$ est géométrique de raison $2$ : vraie.

**Étape 2 — Vérifier C.**
C : $v_0=u_0+3=4$, donc $v_n=4\times 2^n=2^{n+2}$ et $u_n=v_n-3=2^{n+2}-3$ : vraie. On vérifie $u_0=4-3=1$, $u_1=8-3=5$.

**Étape 3 — Réfuter D.**
D : $-3+2^n$ donnerait $u_0=-3+1=-2$ et non $1$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le point fixe est $\ell=-3$ », la proposition B : « la suite $(u_n+3)$ est géométrique de raison $2$ » et la proposition C : « $u_n=2^{n+2}-3$ ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=\frac12 u_n+2$, on résout $\ell=\frac12\ell+2$, donc $\frac12\ell=2$ et $\ell=4$.

**Étape 2 — Écrire l'expression explicite.**
On a $u_n=\ell+(u_0-\ell)\left(\frac12\right)^n=4+(5-4)\left(\frac12\right)^n=4+\left(\frac12\right)^n$.

**Étape 3 — Calculer $u_3$.**
$u_3=4+\left(\frac12\right)^3=4+\frac18=4{,}125$. On peut vérifier $u_1=4{,}5$, $u_2=4{,}25$ et $u_3=4{,}125$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{4{,}125}$.`,
    r`**Étape 1 — Chercher le point fixe.**
Pour $u_{n+1}=2u_n-1$, on résout $\ell=2\ell-1$, d'où $\ell=1$.

**Étape 2 — Expliciter la suite.**
On a $u_n=1+(u_0-1)2^n=1+(3-1)2^n=1+2^{n+1}$. On vérifie $u_0=1+2=3$ et $u_1=1+4=5$.

**Étape 3 — Calculer $u_4$.**
$u_4=1+2^{5}=1+32=33$. On peut aussi calculer les termes successifs : $3$, $5$, $9$, $17$, $33$. On vérifie que $u_n-1=2^{n+1}$ est bien géométrique de raison $2$ et de premier terme $2$.

> **Conclusion.** La valeur de $u_4$ est $\boxed{33}$.`,
    r`**Étape 1 — Point fixe.**
Pour $u_{n+1}=3u_n+1$, on résout $\ell=3\ell+1$, donc $-2\ell=1$ et $\ell=-\frac12$.

**Étape 2 — Suite auxiliaire.**
On pose $v_n=u_n-\ell=u_n+\frac12$. Alors $v_n=v_0\,3^n$ avec $v_0=u_0+\frac12=2+\frac12=\frac52$. Donc $u_n=-\frac12+\frac52\times 3^n=\frac{5\times 3^n-1}{2}$.

**Étape 3 — Éliminer les distracteurs.**
En $n=0$, la formule correcte donne $\frac{5-1}{2}=2$. A donne $3$, B donne $0$ et D donne $\frac43$. C est correcte. On vérifie aussi $u_1=\frac{15-1}{2}=7=3\times 2+1$.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=\frac{5\times 3^n-1}{2}$ ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=\frac12 u_n+3$, on résout $\ell=\frac12\ell+3$, donc $\ell=6$.

**Étape 2 — Expliciter la suite.**
On a $u_n=6+(u_0-6)\left(\frac12\right)^n=6+(4-6)\left(\frac12\right)^n=6-2\left(\frac12\right)^n$.

**Étape 3 — Étudier la variation.**
Comme $\left(\frac12\right)^n$ est strictement décroissante et que son coefficient $-2$ est négatif, le terme $-2\left(\frac12\right)^n$ est strictement croissant. Ainsi, $u_{n+1}-u_n=2\left(\frac12\right)^n-2\left(\frac12\right)^{n+1}=\left(\frac12\right)^n>0$. La suite est strictement croissante. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $u_{n+1}-u_n=\left(\frac12\right)^n>0$, donc la suite est strictement croissante.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\ell=3\ell-2$ donne $-2\ell=-2$, donc $\ell=1$ : vraie. B : $u_0=1$ est égal au point fixe, donc $u_{n+1}=3u_n-2$ donne $u_1=1$, puis $u_n=1$ pour tout $n$ : la suite est constante égale à $1$ : vraie.

**Étape 2 — Vérifier C.**
C : $v_n=u_n-1=1-1=0$ pour tout $n$ : vraie. La suite $(v_n)$ est géométrique de raison $3$ et de premier terme nul.

**Étape 3 — Réfuter D.**
D : $u_n=1$ et non $1+3^n$. Pour $n=1$, $1+3^1=4\ne 1$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le point fixe vaut $\ell=1$ », la proposition B : « la suite $(u_n)$ est constante égale à $1$ » et la proposition C : « $v_n=u_n-1$ est nulle pour tout $n$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
La suite est définie par $u_0=2$ et $u_{n+1}=3u_n+2$. Pour $n=0$, on obtient $u_1=3\times 2+2=6+2=8$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise $u_1=8$ : $u_2=3\times 8+2=24+2=26$.

**Étape 3 — Vérifier par la formule explicite.**
Le point fixe vaut $\ell=\frac{2}{1-3}=-1$, donc $u_n=-1+(2+1)3^n=-1+3^{n+1}$. Pour $n=2$, on obtient $u_2=-1+3^3=-1+27=26$, ce qui confirme le calcul.

> **Conclusion.** La valeur de $u_2$ est $\boxed{26}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\ell=2\ell-3$ donne $\ell=3$ : vraie. B : $u_n=3+(5-3)2^n=3+2\times 2^n=3+2^{n+1}$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_1=2u_0-3=2\times 5-3=7$ : vraie. La formule donne aussi $u_1=3+2^2=7$.

**Étape 3 — Réfuter D.**
D : $u_n-3=2^{n+1}$, donc la suite $(u_n-3)$ est géométrique de raison $2$ et non $3$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le point fixe est $\ell=3$ », la proposition B : « $u_n=3+2^{n+1}$ » et la proposition C : « $u_1=7$ ».`,
    r`**Étape 1 — Expliciter la suite.**
Pour $u_{n+1}=\frac12 u_n+1$, le point fixe est $\ell=\frac{1}{1-\frac12}=2$. Ainsi, $u_n=2+(u_0-2)\left(\frac12\right)^n=2-2\left(\frac12\right)^n=2-\left(\frac12\right)^{n-1}$ pour $n\ge 1$.

**Étape 2 — Résoudre l'inégalité.**
On cherche $u_n\le 2{,}5$, soit $2-2\left(\frac12\right)^n\le 2{,}5$, donc $-2\left(\frac12\right)^n\le 0{,}5$, ou encore $\left(\frac12\right)^n\ge 0{,}25=\left(\frac12\right)^2$.

**Étape 3 — Conclure.**
Comme la suite $\left(\frac12\right)^n$ est décroissante, l'inégalité équivaut à $n\ge 2$. Le plus petit entier convenable est donc $n=2$. On vérifie $u_2=2-2\times\frac14=1{,}5$, qui est bien inférieur ou égal à $2{,}5$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=3u_n+1$, on résout $\ell=3\ell+1$, d'où $\ell=-\frac12$.

**Étape 2 — Identifier la suite auxiliaire.**
On pose $v_n=u_n-\ell=u_n+\frac12$. La suite $(v_n)$ est géométrique de raison $3$ et son premier terme vaut $v_0=u_0+\frac12=2+\frac12=\frac52$.

**Étape 3 — Éliminer les distracteurs.**
A confond la raison avec $\frac12$, C décrit une suite arithmétique et D une suite constante. B est correcte : $v_n=\frac52\times 3^n$.

> **Conclusion.** La bonne réponse est la proposition B : « géométrique de raison $3$ et de premier terme $\frac52$ ».`,
    r`**Étape 1 — Expliciter la suite.**
Pour $u_0=0$ et $u_{n+1}=\frac12 u_n+1$, le point fixe vaut $\ell=\frac{1}{1-\frac12}=2$. Donc $u_n=2+(0-2)\left(\frac12\right)^n=2-2\left(\frac12\right)^n$.

**Étape 2 — Majorer.**
Pour tout $n\in\mathbb{N}$, $\left(\frac12\right)^n>0$, donc $-2\left(\frac12\right)^n<0$. En ajoutant $2$, on obtient $u_n=2-2\left(\frac12\right)^n<2$.

**Étape 3 — Conclure.**
Tous les termes sont strictement inférieurs à $2$, donc la suite est majorée par $2$. La réponse est positive. On peut aussi montrer qu'elle est croissante et converge vers $2$.

> **Conclusion.** La réponse est « oui » : $u_n=2-2\left(\frac12\right)^n\le 2$ pour tout $n\in\mathbb{N}$.`,
    r`**Étape 1 — Expliciter la suite.**
Pour $u_0=3$ et $u_{n+1}=2u_n-1$, le point fixe est $\ell=1$. Donc $u_n=1+(3-1)2^n=1+2^{n+1}$.

**Étape 2 — Résoudre l'inégalité.**
On cherche $u_n>100$, soit $1+2^{n+1}>100$, donc $2^{n+1}>99$. Or $2^6=64<99$ et $2^7=128>99$.

**Étape 3 — Conclure.**
Il faut donc $n+1\ge 7$, soit $n\ge 6$. Le plus petit entier convenable est $n=6$. On vérifie $u_6=1+2^7=129>100$ et $u_5=1+2^6=65\le 100$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
  ],
  "1re-suites-p10-s1": [
    r`**Étape 1 — Étudier le terme variable.**
Lorsque $n$ tend vers $+\infty$, la suite $\left(\frac1n\right)$ tend vers $0$. En effet, pour tout $\varepsilon>0$, il suffit de choisir $N$ tel que $n\ge N$ entraîne $\frac1n\le\varepsilon$.

**Étape 2 — Utiliser les opérations sur les limites.**
On a $u_n=5-\frac1n$. La différence entre $u_n$ et $5$ vaut exactement $|u_n-5|=\frac1n$, qui devient arbitrairement petit quand $n$ grandit.

**Étape 3 — Conclure.**
La suite $(u_n)$ converge donc vers $5$. On peut vérifier sur les premiers termes : $u_1=4$, $u_{10}=4{,}9$, $u_{100}=4{,}99$, qui se rapprochent bien de $5$.

> **Conclusion.** La limite de $(u_n)$ est $\boxed{5}$.`,
    r`**Étape 1 — Relire la définition formelle.**
Une suite $(u_n)$ converge vers $\ell$ lorsque, pour tout $\varepsilon>0$, il existe un rang $N\in\mathbb{N}$ à partir duquel tous les termes vérifient $|u_n-\ell|\le\varepsilon$.

**Étape 2 — Comparer les quantificateurs.**
A place « il existe $\varepsilon>0$ » avant le « pour tout $N$ » : ce n'est pas la définition. C échange les rôles de $\varepsilon$ et $N$. D place « il existe $N$ » avant « pour tout $\varepsilon$ », ce qui donnerait une précision indépendante de $\varepsilon$. B respecte l'ordre « pour tout $\varepsilon$, il existe $N$, pour tout $n\ge N$ ».

**Étape 3 — Conclure.**
La formulation correcte est donc celle de la proposition B. On retiendra que $N$ peut dépendre de $\varepsilon$, mais pas l'inverse.

> **Conclusion.** La bonne réponse est la proposition B : « pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que pour tout $n\ge N$, $|u_n-\ell|\le\varepsilon$ ».`,
    r`**Étape 1 — Observer les premiers termes.**
La suite est définie par $u_n=(-1)^n$. On calcule $u_0=1$, $u_1=-1$, $u_2=1$, $u_3=-1$. Les termes alternent entre $1$ et $-1$ sans jamais se rapprocher d'une valeur unique.

**Étape 2 — Utiliser un argument de séparation.**
Si $(u_n)$ convergeait vers un réel $\ell$, alors pour $\varepsilon=\frac12$, il existerait un rang $N$ tel que, pour tout $n\ge N$, on ait à la fois $|1-\ell|\le\frac12$ et $|-1-\ell|\le\frac12$. Or les intervalles $\left[\frac12\,;\,\frac32\right]$ et $\left[-\frac32\,;\,-\frac12\right]$ sont disjoints : c'est impossible.

**Étape 3 — Conclure.**
La suite $u_n=(-1)^n$ ne converge vers aucun réel. La réponse est négative. Elle est bornée mais ne possède pas de limite : être bornée ne suffit pas pour converger.

> **Conclusion.** La réponse est « non » : la suite $u_n=(-1)^n$ alterne entre $1$ et $-1$ et ne converge vers aucun réel.`,
    r`**Étape 1 — Identifier la raison.**
La suite est géométrique de raison $q=\frac12$. Or $|q|=\frac12<1$. Le cours indique que, dans ce cas, la suite $(q^n)$ converge vers $0$.

**Étape 2 — Vérifier la décroissance vers $0$.**
Les premiers termes sont $u_0=1$, $u_1=0{,}5$, $u_2=0{,}25$, $u_3=0{,}125$. La suite est décroissante et minorée par $0$. De plus, $u_n=\frac{1}{2^n}$, donc pour tout $\varepsilon>0$, dès que $2^n>\frac1\varepsilon$, on a $0<u_n<\varepsilon$.

**Étape 3 — Conclure.**
La limite de $(u_n)$ est donc $0$. On retiendra que $q^n\to 0$ dès que $-1<q<1$.

> **Conclusion.** La limite de $(u_n)$ est $\boxed{0}$.`,
    r`**Étape 1 — Identifier la raison.**
La suite est géométrique de raison $q=\frac34$. On a $0<q<1$, donc $|q|<1$.

**Étape 2 — Appliquer la règle du cours.**
Le cours énonce que, si $|q|<1$, alors $q^n\to 0$. Ici, $\left(\frac34\right)^n$ devient donc arbitrairement petit lorsque $n$ grandit. On vérifie par exemple $u_{10}\approx 0{,}056$ et $u_{20}\approx 0{,}003$.

**Étape 3 — Éliminer les distracteurs.**
B donnerait une suite constante égale à $\frac34$, C une suite constante égale à $1$, et D une suite non bornée qui n'est pas la suite étudiée. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Réécrire le terme général.**
On remarque que $2n+1=2(n+1)-1$. Ainsi, pour tout $n\in\mathbb{N}$, $u_n=\frac{2(n+1)-1}{n+1}=2-\frac{1}{n+1}$.

**Étape 2 — Étudier la limite.**
Lorsque $n$ tend vers $+\infty$, $n+1$ tend aussi vers $+\infty$, donc $\frac{1}{n+1}$ tend vers $0$. Par conséquent, $u_n$ s'approche de $2$.

**Étape 3 — Conclure.**
La suite $(u_n)$ converge donc vers $2$. On vérifie que $u_0=1$, $u_1=\frac32=1{,}5$, $u_9=\frac{19}{10}=1{,}9$ : les termes augmentent vers $2$. La suite est d'ailleurs croissante et majorée par $2$.

> **Conclusion.** La limite de $(u_n)$ est $\boxed{2}$.`,
    r`**Étape 1 — Examiner les suites géométriques.**
A, B et C sont des suites géométriques de raisons respectives $\frac13$, $\frac56$ et $0$ (ou constantes). Pour A et B, la raison vérifie $|q|<1$, donc la limite est $0$. Pour C, la suite est constante égale à $5$, donc converge vers $5$.

**Étape 2 — Examiner D.**
Pour $u_n=(-2)^n$, la raison est $q=-2$, donc $|q|>1$. Les termes changent de signe et leur valeur absolue grandit : $u_0=1$, $u_1=-2$, $u_2=4$, $u_3=-8$. La suite n'a pas de limite finie.

**Étape 3 — Conclure.**
La seule suite sans limite finie est $u_n=(-2)^n$, ce qui correspond à la proposition D. On retiendra que $q\le -1$ donne une suite sans limite.

> **Conclusion.** La bonne réponse est la proposition D : « $u_n=(-2)^n$ ».`,
    r`**Étape 1 — Identifier la suite.**
La suite est définie par $u_n=4$ pour tout $n\in\mathbb{N}$. Tous ses termes sont égaux à $4$, donc la suite est constante.

**Étape 2 — Vérifier la convergence.**
Pour tout $\varepsilon>0$, on a $|u_n-4|=0\le\varepsilon$ pour tout $n\in\mathbb{N}$. On peut donc choisir $N=0$ dans la définition formelle de la limite.

**Étape 3 — Conclure.**
La suite converge vers $4$. La réponse est positive. Plus généralement, toute suite constante converge vers sa valeur constante.

> **Conclusion.** La réponse est « oui » : la suite constante $u_n=4$ converge vers $4$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : la raison est $\frac13$, donc $\left|\frac13\right|<1$ et $u_n\to 0$. B : la raison est $\frac23$, donc $\left|\frac23\right|<1$ et $u_n\to 0$. C : la raison est $-\frac12$, donc $\left|-\frac12\right|=\frac12<1$ et $u_n\to 0$.

**Étape 2 — Réfuter D.**
D : la raison est $\frac43>1$. Les termes grandissent : $u_0=1$, $u_1\approx 1{,}33$, $u_2\approx 1{,}78$. La suite diverge vers $+\infty$ et ne tend pas vers $0$.

**Étape 3 — Conclure.**
Les suites qui convergent vers $0$ sont donc celles des propositions A, B et C. Le signe de la raison ne change pas la limite dès que sa valeur absolue est strictement inférieure à $1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=\left(\frac13\right)^n$ », la proposition B : « $u_n=\left(\frac23\right)^n$ » et la proposition C : « $u_n=\left(-\frac12\right)^n$ ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $n\ge 1$, on a $\left|\frac1n-0\right|=\frac1n$. On cherche donc le plus petit entier $N$ tel que, pour tout $n\ge N$, $\frac1n\le 10^{-2}$.

**Étape 2 — Résoudre.**
L'inégalité $\frac1n\le\frac{1}{100}$ équivaut, pour $n>0$, à $n\ge 100$. Ainsi, tous les termes de rang $n\ge 100$ sont à une distance inférieure ou égale à $10^{-2}$ de $0$.

**Étape 3 — Vérifier le caractère minimal.**
Pour $n=99$, on a $\frac{1}{99}>10^{-2}$, donc $N=99$ ne convient pas. Le plus petit entier convenable est donc $N=100$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{100}$.`,
    r`**Étape 1 — Réécrire le terme général.**
On a $3n+2=3(n+1)-1$. Donc, pour tout $n\in\mathbb{N}$, $u_n=\frac{3(n+1)-1}{n+1}=3-\frac{1}{n+1}$.

**Étape 2 — Calculer la limite.**
Quand $n\to+\infty$, le terme $\frac{1}{n+1}$ tend vers $0$. Ainsi, $u_n$ tend vers $3$.

**Étape 3 — Conclure.**
La suite $(u_n)$ converge vers $3$. On peut vérifier les premiers termes : $u_0=2$, $u_1=2{,}5$, $u_2=2{,}666\ldots$, qui se rapprochent de $3$ par valeurs inférieures.

> **Conclusion.** La limite de $(u_n)$ est $\boxed{3}$.`,
    r`**Étape 1 — Relire le théorème.**
Le théorème de la limite monotone, admis dans ce cours, affirme que toute suite croissante et majorée converge vers un réel ; de même, toute suite décroissante et minorée converge.

**Étape 2 — Éliminer les énoncés incomplets.**
A oublie l'hypothèse de majoration : la suite $u_n=n$ est croissante mais diverge. B oublie la monotonie : la suite $u_n=(-1)^n$ est bornée mais ne converge pas. D est l'énoncé incorrect pour une suite croissante : c'est la minoration qui est inutile quand la suite croît, et non la majoration. C est exactement l'énoncé du cours.

**Étape 3 — Conclure.**
Le bon énoncé est donc la proposition C. On retiendra qu'il faut à la fois la monotonie et une borne du bon côté.

> **Conclusion.** La bonne réponse est la proposition C : « toute suite croissante et majorée converge vers un réel ».`,
    r`**Étape 1 — Encadrer le terme perturbateur.**
Pour $n\ge 1$, on a $\left|\frac{(-1)^n}{n}\right|=\frac1n$. Or $\frac1n\to 0$ quand $n\to+\infty$.

**Étape 2 — Appliquer la définition.**
Soit $\varepsilon>0$. Pour $n$ assez grand, $\frac1n\le\varepsilon$, donc $\left|u_n-1\right|=\left|\frac{(-1)^n}{n}\right|\le\varepsilon$. Cela signifie exactement que $(u_n)$ converge vers $1$.

**Étape 3 — Conclure.**
La suite converge donc vers $1$. La réponse est positive. L'alternance des signes ne crée pas de divergence ici, car l'amplitude $\frac1n$ tend vers $0$. Les termes sont $0$, $1{,}5$, $0{,}666\ldots$, $1{,}25$, etc.

> **Conclusion.** La réponse est « oui » : la suite $u_n=1+\frac{(-1)^n}{n}$ converge vers $1$.`,
    r`**Étape 1 — Vérifier A et B.**
A : la suite $(-1)^n$ alterne entre $1$ et $-1$, donc n'a pas de limite. B : la suite $2^n$ est géométrique de raison $2>1$, donc $2^n\to+\infty$ : pas de limite finie.

**Étape 2 — Vérifier C et D.**
C : la suite $(-2)^n$ a une raison $q=-2$ avec $|q|>1$ ; ses termes alternent en signe et grandissent en valeur absolue, donc elle n'a pas de limite finie. D : la suite $\left(\frac12\right)^n$ est géométrique de raison $\frac12$, avec $|q|<1$, donc elle converge vers $0$.

**Étape 3 — Conclure.**
Les suites sans limite finie sont donc celles des propositions A, B et C. Seule la proposition D converge.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=(-1)^n$ », la proposition B : « $u_n=2^n$ » et la proposition C : « $u_n=(-2)^n$ ».`,
    r`**Étape 1 — Calculer la somme des premiers entiers.**
On sait que $1+2+\cdots+n=\frac{n(n+1)}{2}$. Ainsi, pour tout $n\ge 1$, $u_n=\frac{n(n+1)}{2n^2}=\frac{n+1}{2n}$.

**Étape 2 — Réécrire et calculer la limite.**
On a $u_n=\frac{1}{2}+\frac{1}{2n}$. Lorsque $n\to+\infty$, $\frac{1}{2n}\to 0$. Donc $u_n$ tend vers $\frac12$.

**Étape 3 — Conclure.**
La limite de $(u_n)$ est donc $\frac12$, soit $0{,}5$. On vérifie que $u_1=1$, $u_2=\frac34=0{,}75$, $u_3=\frac{6}{9}=\frac23\approx 0{,}667$, qui se rapprochent bien de $0{,}5$.

> **Conclusion.** La limite de $(u_n)$ est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Reconnaître une suite récurrente.**
La suite est définie par $u_0=0$ et $u_{n+1}=\frac{u_n+2}{2}$. Calculons les premiers termes : $u_1=1$, $u_2=1{,}5$, $u_3=1{,}75$. La suite semble croissante et majorée par $2$.

**Étape 2 — Justifier la convergence.**
On peut montrer par récurrence que $0\le u_n\le 2$. De plus, $u_{n+1}-u_n=\frac{2-u_n}{2}\ge 0$, donc la suite est croissante. Étant croissante et majorée, elle converge d'après le théorème de la limite monotone.

**Étape 3 — Déterminer la limite.**
Si la limite est $\ell$, la relation $u_{n+1}=\frac{u_n+2}{2}$ donne à la limite $\ell=\frac{\ell+2}{2}$, donc $2\ell=\ell+2$ et $\ell=2$. Les distracteurs $0$, $1$ et $4$ ne vérifient pas cette équation ou ne correspondent pas aux termes observés. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Étudier la valeur absolue.**
On a $|u_n|=\left|\frac{(-1)^n}{n}\right|=\frac1n$. Donc $|u_n|\to 0$ lorsque $n\to+\infty$.

**Étape 2 — Conclure à la limite.**
Comme $|u_n-0|\to 0$, la suite $(u_n)$ converge vers $0$. L'alternance des signes ne gêne pas la convergence, car les termes sont de plus en plus proches de $0$ : $u_1=-1$, $u_2=\frac12$, $u_3=-\frac13$, etc.

**Étape 3 — Éliminer les distracteurs.**
B est fausse car les termes ne se rapprochent pas de $1$. C est fausse car la suite reste bornée en valeur absolue par $1$. D est fausse : l'alternance n'empêche pas la convergence vers $0$. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « elle converge vers $0$ ».`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons qu'une suite croissante $(u_n)$ et non majorée converge vers un réel fini $\ell$. Par définition, pour $\varepsilon=1$, il existe un rang $N$ tel que, pour tout $n\ge N$, $|u_n-\ell|\le 1$.

**Étape 2 — Obtenir une contradiction.**
Cela entraînerait $u_n\le\ell+1$ pour tout $n\ge N$. Comme la suite est croissante, ses termes avant $N$ sont majorés par $u_N$, donc la suite serait majorée par $\max(u_0,\ldots,u_N,\ell+1)$. Cela contredit l'hypothèse « non majorée ».

**Étape 3 — Conclure.**
Une suite croissante et non majorée ne peut donc pas converger vers un réel fini. La réponse est négative. Elle tend en fait vers $+\infty$, comme la suite $u_n=n$.

> **Conclusion.** La réponse est « non » : une suite croissante et non majorée tend vers $+\infty$ et ne converge pas vers un réel fini.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $q=\frac12$ vérifie $|q|<1$, donc $\left(\frac12\right)^n\to 0$ : la suite converge. B : $q=-\frac12$ vérifie $|q|<1$, donc $\left(-\frac12\right)^n\to 0$ : la suite converge. C : $q=1$ donne $1^n=1$ pour tout $n$, donc la suite constante converge vers $1$.

**Étape 2 — Réfuter D.**
D : $q=2>1$, donc $2^n\to+\infty$. La suite diverge et ne converge pas.

**Étape 3 — Conclure.**
Les valeurs de $q$ pour lesquelles $(q^n)$ converge sont donc $q=\frac12$, $q=-\frac12$ et $q=1$. En revanche, $q=2$ ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $q=\frac12$ », la proposition B : « $q=-\frac12$ » et la proposition C : « $q=1$ ».`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
La somme $S_n=\sum_{k=0}^{n}\left(\frac12\right)^k$ est la somme des $n+1$ premiers termes d'une suite géométrique de raison $\frac12$ et de premier terme $1$.

**Étape 2 — Calculer $S_n$.**
D'après la formule de la somme d'une suite géométrique, $S_n=\frac{1-\left(\frac12\right)^{n+1}}{1-\frac12}=2\left(1-\left(\frac12\right)^{n+1}\right)$.

**Étape 3 — Passer à la limite.**
Comme $\frac12\in\,]-1\,;\,1[$, on a $\left(\frac12\right)^{n+1}\to 0$. Donc $S_n\to 2(1-0)=2$. Les sommes partielles $1$, $1{,}5$, $1{,}75$, $1{,}875$ se rapprochent bien de $2$.

> **Conclusion.** La limite de $(S_n)$ est $\boxed{2}$.`,
  ],
  "1re-suites-p10-s3": [
    r`**Étape 1 — Développer la somme.**
On a $\sum_{k=0}^{2}2^k=2^0+2^1+2^2$.

**Étape 2 — Calculer les termes.**
On obtient $2^0=1$, $2^1=2$ et $2^2=4$, donc la somme vaut $1+2+4=7$.

**Étape 3 — Vérifier avec la formule.**
La formule géométrique donne $\frac{1-2^{3}}{1-2}=\frac{1-8}{-1}=7$, ce qui confirme le résultat. On peut aussi calculer $\sum_{k=0}^{3}2^k=15$ : le terme suivant $2^3=8$ s'ajoute bien à la somme précédente.

> **Conclusion.** La valeur de la somme est $\boxed{7}$.`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
La somme $1+q+\cdots+q^n$ comporte $n+1$ termes : le premier vaut $1$, la raison est $q$, et le dernier vaut $q^n$.

**Étape 2 — Appliquer la formule.**
Pour $q\ne 1$, la somme des $n+1$ premiers termes d'une suite géométrique de raison $q$ vaut $\frac{1-q^{n+1}}{1-q}$. On multiplie en effet $(1-q)(1+q+\cdots+q^n)=1-q^{n+1}$.

**Étape 3 — Éliminer les distracteurs.**
A utilise $q^n$ au lieu de $q^{n+1}$ : il manque un terme. B et D ont un dénominateur $1+q$ incorrect. C est la bonne formule.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1-q^{n+1}}{1-q}$ ».`,
    r`**Étape 1 — Compter les termes.**
La somme $\sum_{k=0}^{n}u_k$ comporte les termes $u_0,u_1,\ldots,u_n$, soit $n+1$ termes.

**Étape 2 — Remplacer chaque terme.**
Ici, $u_k=4$ pour tout $k$. Donc $\sum_{k=0}^{n}u_k=4+4+\cdots+4$, avec $n+1$ fois le nombre $4$.

**Étape 3 — Conclure.**
On obtient bien $4(n+1)$. La réponse est positive. On vérifie par exemple pour $n=2$ : $u_0+u_1+u_2=4+4+4=12=4\times 3$.

> **Conclusion.** La réponse est « oui » : $\sum_{k=0}^{n}u_k=4(n+1)$ pour la suite constante $u_k=4$.`,
    r`**Étape 1 — Identifier le nombre de termes.**
La somme $\sum_{k=0}^{4}3$ additionne le nombre $3$ pour chaque indice $k$ allant de $0$ à $4$. Il y a donc $4-0+1=5$ termes.

**Étape 2 — Calculer.**
Ainsi, $\sum_{k=0}^{4}3=5\times 3=15$.

**Étape 3 — Conclure.**
La somme vaut $15$. On ne confondra pas avec $4\times 3=12$, qui oublierait le terme d'indice $0$. Plus généralement, $\sum_{k=0}^{n}3=3(n+1)$, ce qui donne bien $3\times 5=15$ pour $n=4$.

> **Conclusion.** La valeur de la somme est $\boxed{15}$.`,
    r`**Étape 1 — Développer.**
On a $\sum_{k=0}^{3}2^k=2^0+2^1+2^2+2^3$.

**Étape 2 — Calculer.**
Les termes valent $1$, $2$, $4$ et $8$. Leur somme vaut $1+2+4+8=15$.

**Étape 3 — Éliminer les distracteurs.**
B donnerait $2^4=16$, qui est le terme suivant et non la somme. C donnerait seulement $2^3=8$, et D oublierait le premier terme $1$. A est correcte. La formule donne aussi $\frac{1-2^4}{1-2}=15$.

> **Conclusion.** La bonne réponse est la proposition A : « $15$ ».`,
    r`**Étape 1 — Calculer les trois termes.**
Pour $u_k=2^{k+2}-3$, on a $u_0=2^2-3=4-3=1$, $u_1=2^3-3=8-3=5$ et $u_2=2^4-3=16-3=13$.

**Étape 2 — Additionner.**
Donc $\sum_{k=0}^{2}u_k=1+5+13=19$.

**Étape 3 — Vérifier par la formule.**
Avec $n=2$, la formule du cours donne $4(2^{3}-1)-3(2+1)=4\times 7-9=28-9=19$, ce qui confirme le calcul direct. On peut aussi vérifier que $u_3=2^5-3=29$ et donc que la somme jusqu'au rang $3$ vaut $19+29=48$.

> **Conclusion.** La valeur de la somme est $\boxed{19}$.`,
    r`**Étape 1 — Décomposer la somme.**
On écrit $u_k=\ell+(u_0-\ell)a^k$. En sommant pour $k=0$ à $n$, on sépare la partie constante et la partie géométrique : $\sum_{k=0}^{n}u_k=\sum_{k=0}^{n}\ell+(u_0-\ell)\sum_{k=0}^{n}a^k$.

**Étape 2 — Calculer chaque morceau.**
La somme $\sum_{k=0}^{n}\ell$ vaut $(n+1)\ell$, car il y a $n+1$ termes. Pour $a\ne 1$, la somme géométrique vaut $\sum_{k=0}^{n}a^k=\frac{1-a^{n+1}}{1-a}$.

**Étape 3 — Conclure et éliminer.**
En regroupant, on obtient $(n+1)\ell+(u_0-\ell)\frac{1-a^{n+1}}{1-a}$. A utilise $a^n$ au lieu de $a^{n+1}$, C a un dénominateur $1+a$ et D un coefficient $n$ au lieu de $n+1$. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(n+1)\ell+(u_0-\ell)\frac{1-a^{n+1}}{1-a}$ ».`,
    r`**Étape 1 — Identifier point fixe et raison.**
Pour $u_{k+1}=2u_k+3$, le point fixe est $\ell=-3$, et $u_0=1$, donc $u_k=-3+(1+3)2^k=-3+4\times 2^k=2^{k+2}-3$.

**Étape 2 — Appliquer la formule de somme.**
On a $u_0-\ell=4$ et $a=2$. Donc $\sum_{k=0}^{n}u_k=(n+1)(-3)+4\frac{1-2^{n+1}}{1-2}$.

**Étape 3 — Simplifier.**
Comme $1-2=-1$, le quotient vaut $2^{n+1}-1$. Ainsi, la somme vaut $-3(n+1)+4(2^{n+1}-1)=4(2^{n+1}-1)-3(n+1)$. C'est bien l'expression annoncée. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\sum_{k=0}^{n}u_k=4(2^{n+1}-1)-3(n+1)$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\sum_{k=0}^{2}2^k=1+2+4=7$ : vraie. B : $\sum_{k=0}^{3}2^k=1+2+4+8=15$ : vraie.

**Étape 2 — Vérifier C.**
C : en ajoutant $2^4=16$ à la somme précédente, on obtient $15+16=31$. Donc $\sum_{k=0}^{4}2^k=31$ : vraie.

**Étape 3 — Réfuter D.**
D : la somme vaut $31$ et non $32$, qui est le terme suivant $2^5$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{2}2^k=7$ », la proposition B : « $\sum_{k=0}^{3}2^k=15$ » et la proposition C : « $\sum_{k=0}^{4}2^k=31$ ».`,
    r`**Étape 1 — Développer la somme.**
On a $\sum_{k=0}^{4}(2k+1)=1+3+5+7+9$.

**Étape 2 — Calculer.**
En regroupant, $1+3=4$, $4+5=9$, $9+7=16$, $16+9=25$. La somme vaut donc $25$.

**Étape 3 — Éliminer les distracteurs.**
A donnerait $20$, B $24$ et C $30$, qui ne correspondent pas à l'addition. D est correcte. On reconnaît que la somme des $n+1$ premiers nombres impairs vaut $(n+1)^2$ : ici $5^2=25$.

> **Conclusion.** La bonne réponse est la proposition D : « $25$ ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=2u_n-3$, on résout $\ell=2\ell-3$, d'où $\ell=3$. La suite s'écrit $u_n=3+(u_0-3)2^n=3+2\times 2^n=3+2^{n+1}$.

**Étape 2 — Calculer les premiers termes.**
On a $u_0=3+2=5$, $u_1=3+4=7$, $u_2=3+8=11$ et $u_3=3+16=19$.

**Étape 3 — Additionner.**
Ainsi, $\sum_{k=0}^{3}u_k=5+7+11+19=42$. On peut vérifier avec la formule : $3\times 4+2^{3+2}-2=12+32-2=42$.

> **Conclusion.** La valeur de la somme est $\boxed{42}$.`,
    r`**Étape 1 — Écrire la suite.**
Pour $u_0=5$ et $u_{n+1}=2u_n-3$, le point fixe est $\ell=3$. Donc $u_n=3+(5-3)2^n=3+2^{n+1}$.

**Étape 2 — Appliquer la formule de somme.**
On somme $k=0$ à $n$ : $\sum_{k=0}^{n}u_k=3(n+1)+2\sum_{k=0}^{n}2^k$. Or $\sum_{k=0}^{n}2^k=\frac{1-2^{n+1}}{1-2}=2^{n+1}-1$.

**Étape 3 — Simplifier et éliminer.**
La somme vaut $3(n+1)+2(2^{n+1}-1)=3(n+1)+2^{n+2}-2$. A correspondrait à un oubli du facteur $2$, C à une constante finale erronée, D à un signe faux. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $3(n+1)+2^{n+2}-2$ ».`,
    r`**Étape 1 — Examiner la formule.**
La formule $\frac{1-q^{n+1}}{1-q}$ comporte une division par $1-q$. Elle n'est donc valable que si $q\ne 1$.

**Étape 2 — Traiter le cas $q=1$.**
Si $q=1$, chaque terme $q^k$ vaut $1$, et la somme $\sum_{k=0}^{n}q^k$ vaut $n+1$. La formule devient $\frac{1-1}{0}$, qui est une forme indéterminée sans signification.

**Étape 3 — Conclure.**
La réponse est négative. Pour $q=1$, il faut utiliser directement la somme $n+1$, et non la formule de la somme géométrique.

> **Conclusion.** La réponse est « non » : la formule $\frac{1-q^{n+1}}{1-q}$ n'est pas définie pour $q=1$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\sum_{k=0}^{1}u_k=u_0+u_1=1+5=6$ : vraie. B : $\sum_{k=0}^{2}u_k=6+13=19$ : vraie.

**Étape 2 — Vérifier C.**
C : $u_3=2^5-3=32-3=29$, donc $\sum_{k=0}^{3}u_k=19+29=48$ : vraie. La formule donne $4(2^4-1)-3\times 4=4\times 15-12=48$.

**Étape 3 — Réfuter D.**
D : la somme vaut $48$ et non $47$. L'erreur viendrait d'un oubli d'une unité. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{1}u_k=6$ », la proposition B : « $\sum_{k=0}^{2}u_k=19$ » et la proposition C : « $\sum_{k=0}^{3}u_k=48$ ».`,
    r`**Étape 1 — Calculer les termes.**
Pour $u_k=2^{k+2}-3$, on a $u_0=1$, $u_1=5$, $u_2=13$, $u_3=29$ et $u_4=2^6-3=64-3=61$.

**Étape 2 — Additionner.**
On obtient $\sum_{k=0}^{4}u_k=1+5+13+29+61=109$.

**Étape 3 — Vérifier par la formule.**
Avec $n=4$, la formule donne $4(2^{5}-1)-3\times 5=4\times 31-15=124-15=109$, ce qui confirme le résultat. On peut aussi vérifier que $u_5=2^7-3=128-3=125$, terme qui ne fait pas partie de la somme demandée.

> **Conclusion.** La valeur de la somme est $\boxed{109}$.`,
    r`**Étape 1 — Déterminer point fixe et raison.**
Pour $u_{n+1}=-\frac12 u_n+3$, on résout $\ell=-\frac12\ell+3$, donc $\frac32\ell=3$ et $\ell=2$. La raison est $a=-\frac12$ et $u_0=1$, donc $u_n=2+(1-2)\left(-\frac12\right)^n=2-\left(-\frac12\right)^n$.

**Étape 2 — Calculer les termes.**
On a $u_0=1$, $u_1=2+\frac12=\frac52$, $u_2=2-\frac14=\frac74$ et $u_3=2+\frac18=\frac{17}{8}$.

**Étape 3 — Additionner et vérifier.**
La somme vaut $1+\frac52+\frac74+\frac{17}{8}=\frac88+\frac{20}{8}+\frac{14}{8}+\frac{17}{8}=\frac{59}{8}=7{,}375$. La formule donne $2\times 4-(1-2)\frac{1-(-\frac12)^4}{1+\frac12}=8-\frac{2}{3}\times\frac{15}{16}=8-\frac58=\frac{59}{8}$.

> **Conclusion.** La valeur de la somme est $\boxed{7{,}375}$.`,
    r`**Étape 1 — Expliciter $S_n$.**
Pour $u_k=2^{k+2}-3$, la formule du cours donne $S_n=4(2^{n+1}-1)-3(n+1)=2^{n+3}-3n-7$.

**Étape 2 — Diviser par $2^n$.**
On obtient $\frac{S_n}{2^n}=8-\frac{3n+7}{2^n}$.

**Étape 3 — Étudier la limite et éliminer.**
Pour $n\ge 4$, on a $2^n\ge n^2$, donc $0\le\frac{3n+7}{2^n}\le\frac{3n+7}{n^2}$, qui tend vers $0$. Ainsi, $\frac{3n+7}{2^n}\to 0$ et $\frac{S_n}{2^n}\to 8$. Les propositions $0$, $4$ et $+\infty$ sont donc fausses. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Calculer la somme.**
La suite est géométrique de raison $\frac12$ et de premier terme $1$. Donc $S_n=\sum_{k=0}^{n}\left(\frac12\right)^k=\frac{1-\left(\frac12\right)^{n+1}}{1-\frac12}=2\left(1-\left(\frac12\right)^{n+1}\right)$.

**Étape 2 — Majorer.**
Pour tout $n\in\mathbb{N}$, $\left(\frac12\right)^{n+1}>0$, donc $1-\left(\frac12\right)^{n+1}<1$. En multipliant par $2>0$, on obtient $S_n<2$.

**Étape 3 — Conclure.**
La suite $(S_n)$ est donc majorée par $2$ (et même strictement). La réponse est positive. Elle est aussi croissante et converge vers $2$.

> **Conclusion.** La réponse est « oui » : pour tout $n\in\mathbb{N}$, $S_n=2\left(1-\left(\frac12\right)^{n+1}\right)\le 2$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $S_0=3+2^1=5$ : vraie. B : $S_1=S_0+(3+2^2)=5+7=12$ : vraie.

**Étape 2 — Vérifier C.**
C : $S_n=\sum_{k=0}^{n}3+\sum_{k=0}^{n}2^{k+1}=3(n+1)+2\sum_{k=0}^{n}2^k=3(n+1)+2(2^{n+1}-1)=3(n+1)+2^{n+2}-2$ : vraie.

**Étape 3 — Réfuter D.**
D : il manque un facteur $2$ dans la somme géométrique : la bonne expression est $2^{n+2}-2$ et non $2^{n+1}-2$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $S_0=5$ », la proposition B : « $S_1=12$ » et la proposition C : « $S_n=3(n+1)+2^{n+2}-2$ ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=3u_n-2$, on résout $\ell=3\ell-2$, donc $2\ell=2$ et $\ell=1$. Ainsi, $u_n=1+(2-1)3^n=1+3^n$.

**Étape 2 — Calculer les termes.**
On a $u_0=2$, $u_1=4$, $u_2=10$, $u_3=28$, $u_4=82$ et $u_5=244$.

**Étape 3 — Additionner et vérifier.**
La somme vaut $2+4+10+28+82+244=370$. La formule donne $1\times 6+(2-1)\frac{1-3^6}{1-3}=6+\frac{1-729}{-2}=6+364=370$.

> **Conclusion.** La valeur de la somme est $\boxed{370}$.`,
  ],
  "1re-suites-p10-s4": [
    r`**Étape 1 — Remplacer $n$ par $0$.**
La relation est $u_{n+1}=\frac{u_n+2}{2}$. Pour $n=0$, on obtient $u_1=\frac{u_0+2}{2}$.

**Étape 2 — Calculer.**
Avec $u_0=0$, on a $u_1=\frac{0+2}{2}=\frac22=1$.

**Étape 3 — Conclure.**
Le terme $u_1$ vaut $1$. On peut poursuivre le calcul : $u_2=\frac{1+2}{2}=1{,}5$ et $u_3=\frac{1{,}5+2}{2}=1{,}75$. La suite semble croissante et majorée par $2$.

> **Conclusion.** La valeur de $u_1$ est $\boxed{1}$.`,
    r`**Étape 1 — Comprendre l'objectif de la méthode.**
Pour une suite définie par $u_{n+1}=f(u_n)$, on ne dispose pas en général de formule explicite. La méthode consiste d'abord à observer le comportement de la suite sur ses premiers termes.

**Étape 2 — Identifier la première étape.**
On calcule donc $u_0,u_1,u_2,u_3,u_4$ pour conjecturer le sens de variation et un éventuel encadrement. Ce n'est qu'ensuite que l'on démontre l'encadrement par récurrence, que l'on étudie le signe de $f(u_n)-u_n$, puis que l'on utilise le théorème de la limite monotone.

**Étape 3 — Éliminer les distracteurs.**
A et C interviennent plus tard dans la méthode. D n'est pas l'étape initiale. B est la première étape correcte.

> **Conclusion.** La bonne réponse est la proposition B : « calculer les premiers termes pour conjecturer le sens de variation et un encadrement ».`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_0=0$, $u_1=1$, $u_2=1{,}5$, $u_3=1{,}75$. Tous ces termes sont compris entre $0$ et $2$.

**Étape 2 — Démontrer l'encadrement par récurrence.**
Initialisation : $0\le u_0=0\le 2$. Hérédité : si $0\le u_n\le 2$, alors $2\le u_n+2\le 4$, donc en divisant par $2$, $1\le u_{n+1}\le 2$, et en particulier $0\le u_{n+1}\le 2$.

**Étape 3 — Conclure.**
Ainsi, $0\le u_n\le 2$ pour tout $n\in\mathbb{N}$ : la suite est majorée par $2$. La réponse est positive. Elle est même majorée par $2$ et minorée par $0$.

> **Conclusion.** La réponse est « oui » : la suite est majorée par $2$ pour tout $n\in\mathbb{N}$.`,
    r`**Étape 1 — Appliquer la relation.**
Pour $n=0$, la relation $u_{n+1}=\frac{u_n+2}{2}$ donne $u_1=\frac{u_0+2}{2}$.

**Étape 2 — Calculer.**
On remplace $u_0$ par $4$ : $u_1=\frac{4+2}{2}=\frac62=3$.

**Étape 3 — Conclure.**
Le terme $u_1$ vaut $3$. On peut vérifier que $u_2=\frac{3+2}{2}=2{,}5$, donc la suite diminue vers $2$, son point fixe. On a bien $u_1-u_0=3-4=-1<0$, ce qui confirme le début de la décroissance.

> **Conclusion.** La valeur de $u_1$ est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la continuité de $f$.**
Si $u_{n+1}=f(u_n)$ et si $(u_n)$ converge vers $\ell$, alors $u_{n+1}$ converge aussi vers $\ell$. Par continuité de $f$, $f(u_n)$ converge vers $f(\ell)$.

**Étape 2 — Passer à la limite.**
La relation $u_{n+1}=f(u_n)$ donne donc, à la limite, $\ell=f(\ell)$. La limite éventuelle est un point fixe de $f$.

**Étape 3 — Éliminer les distracteurs.**
B est fausse : la limite n'est pas nécessairement le terme initial. C n'est vraie que si $f(0)=0$. D n'a pas de raison d'être vraie. A est la bonne relation.

> **Conclusion.** La bonne réponse est la proposition A : « $\ell=f(\ell)$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
On a $u_0=0$, donc $u_1=\frac{0+2}{2}=1$.

**Étape 2 — Calculer $u_2$.**
Pour $n=1$, on utilise $u_1=1$ : $u_2=\frac{u_1+2}{2}=\frac{1+2}{2}=\frac32=1{,}5$.

**Étape 3 — Conclure.**
Le terme $u_2$ vaut $1{,}5$. On peut vérifier que $u_3=\frac{1{,}5+2}{2}=1{,}75$ : la suite croît vers $2$. On a ainsi $u_0=0$, $u_1=1$, $u_2=1{,}5$, $u_3=1{,}75$, qui se rapprochent de $2$.

> **Conclusion.** La valeur de $u_2$ est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Le théorème de la limite monotone affirme que toute suite croissante et majorée converge vers un réel. De même, toute suite décroissante et minorée converge.

**Étape 2 — Répondre à la question.**
On suppose déjà la suite croissante. L'hypothèse supplémentaire qui garantit la convergence est donc l'existence d'un majorant : la suite doit être majorée.

**Étape 3 — Éliminer les distracteurs.**
A est l'opposé de ce qu'il faut : une suite croissante non majorée diverge vers $+\infty$. B est inutile pour une suite croissante (la minoration ne compense pas l'absence de majorant). D ne garantit rien. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « être majorée ».`,
    r`**Étape 1 — Calculer $u_{n+1}-u_n$.**
On a $u_{n+1}-u_n=\frac{u_n+2}{2}-u_n=\frac{u_n+2-2u_n}{2}=\frac{2-u_n}{2}$.

**Étape 2 — Utiliser l'encadrement.**
On a démontré par récurrence que $u_n\le 2$ pour tout $n$. Donc $2-u_n\ge 0$, et par suite $u_{n+1}-u_n\ge 0$.

**Étape 3 — Conclure.**
La suite est donc croissante. La réponse est positive. On vérifie sur les premiers termes : $u_0=0<u_1=1<u_2=1{,}5<u_3=1{,}75$.

> **Conclusion.** La réponse est « oui » : comme $u_{n+1}-u_n=\frac{2-u_n}{2}\ge 0$, la suite est croissante.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_1=\frac{0+2}{2}=1$ : vraie. B : $u_2=\frac{1+2}{2}=\frac32$ : vraie.

**Étape 2 — Vérifier C.**
C : on a $u_0=0\in[0\,;\,2]$. Si $u_n\in[0\,;\,2]$, alors $2\le u_n+2\le 4$, donc $1\le u_{n+1}\le 2$, et en particulier $u_{n+1}\in[0\,;\,2]$. Par récurrence, $0\le u_n\le 2$ pour tout $n$ : vraie.

**Étape 3 — Réfuter D.**
D : $u_1=1>u_0=0$, donc la suite n'est pas décroissante ; elle est croissante. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=1$ », la proposition B : « $u_2=\frac32$ » et la proposition C : « $0\le u_n\le 2$ pour tout $n\in\mathbb{N}$ ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
Le point fixe vérifie $f(x)=x$, soit $\frac{x}{2}+1=x$.

**Étape 2 — Résoudre.**
On soustrait $\frac{x}{2}$ des deux côtés : $1=x-\frac{x}{2}=\frac{x}{2}$. En multipliant par $2$, on obtient $x=2$.

**Étape 3 — Éliminer les distracteurs.**
Pour $x=0$, $f(0)=1\ne 0$. Pour $x=1$, $f(1)=1{,}5\ne 1$. Pour $x=3$, $f(3)=2{,}5\ne 3$. Seul $x=2$ convient, car $f(2)=1+1=2$. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Chercher le point fixe de $f$.**
La fonction est $f(x)=\frac{x+3}{2}$. Son point fixe vérifie $\frac{x+3}{2}=x$, donc $x+3=2x$ et $x=3$.

**Étape 2 — Justifier la convergence.**
On a $u_0=1$ et $u_1=2$, $u_2=2{,}5$, $u_3=2{,}75$. On montre par récurrence que $u_n\le 3$ : si $u_n\le 3$, alors $u_{n+1}=\frac{u_n+3}{2}\le 3$. De plus, $u_{n+1}-u_n=\frac{3-u_n}{2}\ge 0$, donc la suite est croissante et majorée par $3$ : elle converge.

**Étape 3 — Conclure.**
Sa limite $\ell$ vérifie $\ell=\frac{\ell+3}{2}$, donc $\ell=3$. La limite est donc $3$.

> **Conclusion.** La limite de $(u_n)$ est $\boxed{3}$.`,
    r`**Étape 1 — Relier la différence à $f$.**
On a $u_{n+1}-u_n=f(u_n)-u_n$. Pour tout $n$, l'hypothèse dit que $u_n\in[0\,;\,2]$, donc $f(u_n)-u_n\ge 0$.

**Étape 2 — Conclure sur la variation.**
Ainsi, $u_{n+1}-u_n\ge 0$ pour tout $n\in\mathbb{N}$ : la suite $(u_n)$ est croissante.

**Étape 3 — Éliminer les distracteurs.**
B serait le cas d'une différence négative, C celui d'une différence nulle pour tout $n$, et D n'est pas une conséquence du seul signe de $f(x)-x$. A est correcte. C'est l'étape 3 de la méthode d'étude.

> **Conclusion.** La bonne réponse est la proposition A : « la suite est croissante ».`,
    r`**Étape 1 — Calculer $u_{n+1}-u_n$.**
On a $u_{n+1}-u_n=\frac{u_n+2}{2}-u_n=\frac{2-u_n}{2}$.

**Étape 2 — Démontrer que $u_n\ge 2$.**
Initialisation : $u_0=3\ge 2$. Hérédité : si $u_n\ge 2$, alors $u_n+2\ge 4$, donc $u_{n+1}=\frac{u_n+2}{2}\ge 2$. Ainsi, $u_n\ge 2$ pour tout $n$.

**Étape 3 — Conclure.**
On en déduit $2-u_n\le 0$, donc $u_{n+1}-u_n\le 0$. La suite est décroissante. La réponse est positive. On vérifie $u_0=3>u_1=2{,}5>u_2=2{,}25$.

> **Conclusion.** La réponse est « oui » : comme $u_n\ge 2$, on a $u_{n+1}-u_n=\frac{2-u_n}{2}\le 0$, donc la suite est décroissante.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_1=\frac{1+3}{2}=2$ : vraie. B : $u_2=\frac{2+3}{2}=2{,}5$ : vraie.

**Étape 2 — Vérifier C.**
C : on a $u_0=1\le 3$. Si $u_n\le 3$, alors $\frac{u_n+3}{2}\le 3$, donc $u_{n+1}\le 3$ : la suite est majorée par $3$. De plus, $u_{n+1}-u_n=\frac{3-u_n}{2}\ge 0$, donc elle est croissante : vraie.

**Étape 3 — Réfuter D.**
D : la suite est croissante à partir de $u_0=1$, donc sa limite est supérieure ou égale à $1$ ; en résolvant $\ell=\frac{\ell+3}{2}$, on trouve $\ell=3$ et non $1$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=2$ », la proposition B : « $u_2=2{,}5$ » et la proposition C : « la suite est croissante et majorée par $3$ ».`,
    r`**Étape 1 — Chercher le point fixe.**
La fonction est $f(x)=\frac{x+6}{2}$. Son point fixe vérifie $\frac{x+6}{2}=x$, donc $x+6=2x$ et $x=6$.

**Étape 2 — Justifier la convergence.**
On a $u_0=4$, $u_1=5$, $u_2=5{,}5$. Si $u_n\le 6$, alors $u_{n+1}=\frac{u_n+6}{2}\le 6$, donc la suite est majorée par $6$. De plus, $u_{n+1}-u_n=\frac{6-u_n}{2}\ge 0$, donc elle est croissante et converge.

**Étape 3 — Conclure.**
Sa limite $\ell$ vérifie $\ell=\frac{\ell+6}{2}$, d'où $\ell=6$. La limite de $(u_n)$ est donc $6$.

> **Conclusion.** La limite de $(u_n)$ est $\boxed{6}$.`,
    r`**Étape 1 — Calculer les premiers termes et conjecturer.**
On a $u_0=1$, $u_1=\sqrt3\approx 1{,}732$, $u_2=\sqrt{2+\sqrt3}\approx 1{,}932$. La suite semble croissante et majorée par $2$.

**Étape 2 — Démontrer l'encadrement et la croissance.**
Par récurrence, $0\le u_n\le 2$ : si $0\le u_n\le 2$, alors $2\le 2+u_n\le 4$, donc $\sqrt2\le u_{n+1}\le 2$. De plus, pour $x\in[0\,;\,2]$, $\sqrt{2+x}\ge x$ car $2+x-x^2=(2-x)(1+x)\ge 0$. Donc $u_{n+1}\ge u_n$ : la suite est croissante et majorée par $2$.

**Étape 3 — Déterminer la limite.**
Elle converge donc vers $\ell\in[0\,;\,2]$ vérifiant $\ell=\sqrt{2+\ell}$, soit $\ell^2=2+\ell$, ou encore $(\ell-2)(\ell+1)=0$. Comme $\ell\ge 0$, on obtient $\ell=2$. La limite est donc $2$.

> **Conclusion.** La limite de $(u_n)$ est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser l'équation de la limite.**
Si $(u_n)$ converge vers $\ell>0$, alors $u_{n+1}\to\ell$ et $u_n^2\to\ell^2$. La relation $u_{n+1}=\frac{u_n^2+2}{2u_n}$ donne à la limite $\ell=\frac{\ell^2+2}{2\ell}$.

**Étape 2 — Résoudre.**
Comme $\ell>0$, on multiplie par $2\ell$ : $2\ell^2=\ell^2+2$, donc $\ell^2=2$. Les solutions sont $\ell=\sqrt2$ ou $\ell=-\sqrt2$. La limite est positive, donc $\ell=\sqrt2$.

**Étape 3 — Éliminer les distracteurs.**
B donnerait $2^2=4\ne 2$, C $1^2=1\ne 2$ et D $4^2=16\ne 2$. A est correcte. On vérifie sur les termes : $u_0=2$, $u_1=1{,}5$, $u_2\approx 1{,}4167$, qui se rapprochent de $\sqrt2\approx 1{,}4142$.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt2$ ».`,
    r`**Étape 1 — Initialiser la récurrence.**
On veut montrer que la suite est croissante, c'est-à-dire que $u_{n+1}\ge u_n$ pour tout $n\in\mathbb{N}$. L'hypothèse donne exactement $u_1\ge u_0$ : c'est l'initialisation.

**Étape 2 — Démontrer l'hérédité.**
Supposons que $u_{n+1}\ge u_n$ pour un certain $n$. Comme $f$ est croissante, on peut appliquer $f$ aux deux membres sans changer l'inégalité : $f(u_{n+1})\ge f(u_n)$, c'est-à-dire $u_{n+2}\ge u_{n+1}$.

**Étape 3 — Conclure.**
Par récurrence, $u_{n+1}\ge u_n$ pour tout $n$ : la suite est croissante. La réponse est positive. L'hypothèse d'intervalle stable par $f$ assure que tous les termes restent dans le domaine de définition de $f$.

> **Conclusion.** La réponse est « oui » : par récurrence, $u_1\ge u_0$ entraîne $u_{n+1}\ge u_n$ pour tout $n$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_1=\sqrt{2+u_0}=\sqrt2$ : vraie. B : on a $u_0=0\le 2$. Si $u_n\le 2$, alors $2+u_n\le 4$, donc $u_{n+1}=\sqrt{2+u_n}\le 2$. Par récurrence, $u_n\le 2$ pour tout $n$ : vraie.

**Étape 2 — Vérifier C.**
C : pour $x\in[0\,;\,2]$, on a $\sqrt{2+x}\ge x$ car $2+x-x^2=(2-x)(1+x)\ge 0$. Donc $u_{n+1}=\sqrt{2+u_n}\ge u_n$ : la suite est croissante : vraie.

**Étape 3 — Réfuter D.**
D : la suite est croissante et $u_0=0$, donc sa limite est supérieure ou égale à $u_1=\sqrt2>0$. Elle ne peut pas converger vers $0$. En fait, elle converge vers $2$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=\sqrt2$ », la proposition B : « $u_n\le 2$ pour tout $n\in\mathbb{N}$ » et la proposition C : « la suite $(u_n)$ est croissante ».`,
    r`**Étape 1 — Expliciter la suite.**
Pour $u_{n+1}=\frac{u_n+2}{2}$, le point fixe est $2$ et $u_0=0$. Donc $u_n=2+(0-2)\left(\frac12\right)^n=2-2\left(\frac12\right)^n=2-\left(\frac12\right)^{n-1}$ pour $n\ge 1$.

**Étape 2 — Résoudre l'inégalité.**
On cherche $2-u_n\le 10^{-3}$, soit $\left(\frac12\right)^{n-1}\le 10^{-3}$, ou encore $2^{n-1}\ge 1000$.

**Étape 3 — Trouver le plus petit rang.**
Or $2^9=512<1000$ et $2^{10}=1024\ge 1000$. Il faut donc $n-1\ge 10$, soit $n\ge 11$. Le plus petit entier convenable est $n=11$. On vérifie que $2-u_{11}=\frac{1}{1024}\approx 0{,}00098\le 0{,}001$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{11}$.`,
  ],
  "1re-suites-p10-s5": [
    r`**Étape 1 — Comprendre la boucle.**
L'algorithme part de $n=0$ et $u=1$. À chaque tour, $u$ est multiplié par $1{,}05$ et $n$ augmente de $1$. Après $k$ tours, on a donc $n=k$ et $u=1{,}05^k$. La boucle continue tant que $u<1{,}5$.

**Étape 2 — Comparer les puissances successives.**
On calcule $1{,}05^8\approx 1{,}4775<1{,}5$ et $1{,}05^9\approx 1{,}5513\ge 1{,}5$. Au bout de $8$ tours, la condition $u<1{,}5$ est encore vraie ; au bout de $9$ tours, elle est fausse.

**Étape 3 — Conclure.**
L'algorithme effectue donc $9$ tours et retourne $n=9$. On vérifie que $1{,}05^8<1{,}5\le 1{,}05^9$.

> **Conclusion.** L'appel [[seuil(1.5)]] renvoie $\boxed{9}$.`,
    r`**Étape 1 — Suivre l'évolution des variables.**
Après $k$ tours de boucle, $n=k$ et $u=1{,}05^k$. La boucle s'arrête dès que la condition $u<A$ devient fausse, c'est-à-dire dès que $u\ge A$.

**Étape 2 — Identifier le rang retourné.**
Le nombre $n$ retourné est donc le premier entier $n$ tel que $1{,}05^n\ge A$. Comme $n$ augmente de $1$ à chaque tour, il n'y a pas de rang plus petit qui conviendrait.

**Étape 3 — Éliminer les distracteurs.**
A décrit le contraire de la condition d'arrêt. C décrit la valeur de $u$ et non le rang. D n'a pas de lien avec le retour de la fonction. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « le plus petit entier $n$ tel que $1{,}05^n\ge A$ ».`,
    r`**Étape 1 — Examiner les valeurs initiales.**
L'algorithme commence par $n=0$ et $u=1$. La condition de la boucle est $u<A$, ce qui devient ici $1<1$.

**Étape 2 — Vérifier la condition.**
L'inégalité $1<1$ est fausse. La boucle n'est donc jamais exécutée et l'algorithme passe directement à l'instruction [[retourner n]].

**Étape 3 — Conclure.**
Il retourne la valeur initiale $n=0$. La réponse est positive. On vérifie que $1{,}05^0=1\ge A=1$ : le rang $0$ est bien le plus petit entier convenable.

> **Conclusion.** La réponse est « oui » : pour $A=1$, l'algorithme renvoie $n=0$.`,
    r`**Étape 1 — Vérifier le premier tour.**
Avec $A=1{,}05$, on a $u=1<A$ au départ, donc la boucle s'exécute au moins une fois. Après un tour, $u=1\times 1{,}05=1{,}05$ et $n=1$.

**Étape 2 — Vérifier l'arrêt.**
La condition $u<A$ devient $1{,}05<1{,}05$, qui est fausse. La boucle s'arrête donc après un seul tour.

**Étape 3 — Conclure.**
L'entier retourné est $n=1$. On vérifie que $1{,}05^0=1<1{,}05\le 1{,}05^1$.

> **Conclusion.** L'entier retourné est $\boxed{1}$.`,
    r`**Étape 1 — Lire l'initialisation.**
Dans l'algorithme de seuil du cours, les deux premières instructions sont $n\leftarrow 0$ et $u\leftarrow 1$.

**Étape 2 — Éliminer les distracteurs.**
B et D proposent $n=1$, ce qui donnerait un décalage d'un rang. B et C proposent $u=0$, ce qui ne correspond pas à $1{,}05^0=1$. Seule la proposition A donne $n=0$ et $u=1$.

**Étape 3 — Conclure.**
Les valeurs initiales sont donc $n=0$ et $u=1$. Cela garantit qu'après $k$ tours, $u=1{,}05^k$ et $n=k$.

> **Conclusion.** La bonne réponse est la proposition A : « $n=0$ et $u=1$ ».`,
    r`**Étape 1 — Comparer les puissances de $1{,}05$.**
On calcule $1{,}05^3=1{,}157625<1{,}2$ et $1{,}05^4=1{,}21550625\ge 1{,}2$.

**Étape 2 — En déduire le nombre de tours.**
Après $3$ tours, $u<1{,}2$, donc la boucle continue. Après $4$ tours, $u\ge 1{,}2$, donc la boucle s'arrête. Le rang retourné est $n=4$.

**Étape 3 — Conclure.**
L'appel [[seuil(1.2)]] renvoie donc $4$. On vérifie que $1{,}05^3<1{,}2\le 1{,}05^4$.

> **Conclusion.** L'appel [[seuil(1.2)]] renvoie $\boxed{4}$.`,
    r`**Étape 1 — Analyser la condition de la boucle.**
La boucle est de la forme « tant que $u<A$ faire ». Elle répète les instructions tant que la condition $u<A$ est vraie.

**Étape 2 — Déterminer l'état à la sortie.**
La boucle s'arrête exactement lorsque la condition $u<A$ devient fausse. La négation de $u<A$ est $u\ge A$.

**Étape 3 — Éliminer les distracteurs.**
A décrit la condition pour rester dans la boucle. B est un cas particulier qui n'est pas toujours réalisé : pour $A=2$, on sort avec $u\approx 2{,}0789>2$. D est absurde car $u$ reste positif. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $u\ge A$ ».`,
    r`**Étape 1 — Établir l'invariant.**
Après $k$ tours, on a $n=k$ et $u=1{,}05^k$. Cet invariant se démontre par récurrence sur le nombre de tours : il est vrai pour $k=0$, et chaque tour multiplie $u$ par $1{,}05$ et augmente $n$ de $1$.

**Étape 2 — Montrer la minimalité.**
L'algorithme s'arrête au premier tour pour lequel $u\ge A$, c'est-à-dire $1{,}05^n\ge A$. Avant ce tour, on avait $1{,}05^{n-1}<A$. Aucun entier plus petit que $n$ ne peut donc convenir, puisque la suite $1{,}05^k$ est croissante.

**Étape 3 — Conclure.**
L'algorithme renvoie bien le plus petit entier $n$ tel que $1{,}05^n\ge A$. La réponse est positive. Cette propriété repose sur la croissance de la suite géométrique $(1{,}05^n)$.

> **Conclusion.** La réponse est « oui » : l'algorithme renvoie le plus petit entier $n$ tel que $1{,}05^n\ge A$.`,
    r`**Étape 1 — Vérifier A et B.**
A : la première instruction est $n\leftarrow 0$ : vraie. B : la deuxième instruction est $u\leftarrow 1$ : vraie.

**Étape 2 — Vérifier C.**
C : dans la boucle, l'instruction $u\leftarrow u\times 1{,}05$ multiplie bien $u$ par $1{,}05$ à chaque tour : vraie.

**Étape 3 — Réfuter D.**
D : l'instruction $n\leftarrow n+1$ augmente $n$ de $1$ à chaque tour, elle ne le diminue pas. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n$ est initialisé à $0$ », la proposition B : « $u$ est initialisé à $1$ » et la proposition C : « à chaque tour, $u$ est multiplié par $1{,}05$ ».`,
    r`**Étape 1 — Calculer les premières puissances.**
On a $1{,}05^1=1{,}05<1{,}1$ et $1{,}05^2=1{,}1025\ge 1{,}1$.

**Étape 2 — En déduire le rang retourné.**
Après un tour, $u=1{,}05<1{,}1$ : la boucle continue. Après deux tours, $u=1{,}1025\ge 1{,}1$ : la boucle s'arrête. Le rang retourné est donc $n=2$.

**Étape 3 — Éliminer les distracteurs.**
Les valeurs $1$, $3$ et $4$ ne conviennent pas : au rang $1$, $u<1{,}1$, donc l'algorithme ne peut pas s'arrêter, et aux rangs $2$ et suivants, $2$ est le plus petit rang qui convient. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Encadrer $3$ par des puissances de $1{,}05$.**
On calcule $1{,}05^{22}\approx 2{,}9253<3$ et $1{,}05^{23}\approx 3{,}0715\ge 3$.

**Étape 2 — En déduire le rang.**
L'algorithme s'arrête au premier entier $n$ tel que $1{,}05^n\ge 3$. Les calculs précédents montrent que $n=22$ ne convient pas et que $n=23$ convient.

**Étape 3 — Conclure.**
Le nombre retourné est donc $n=23$. On peut vérifier que $1{,}05^{22}<3\le 1{,}05^{23}$, ce qui confirme que $23$ est bien le plus petit rang.

> **Conclusion.** L'entier retourné est $\boxed{23}$.`,
    r`**Étape 1 — Initialiser l'invariant.**
Avant tout tour, $n=0$ et $u=1$. Or $1=1{,}05^0$, donc $u=1{,}05^n$ et $n$ vaut bien le nombre de tours déjà effectués.

**Étape 2 — Vérifier la conservation.**
Si après $k$ tours on a $u=1{,}05^k$ et $n=k$, alors le tour suivant transforme $u$ en $u\times 1{,}05=1{,}05^{k+1}$ et $n$ en $k+1$. L'invariant est conservé.

**Étape 3 — Éliminer les distracteurs.**
B, C et D donnent des relations fausses dès le premier tour : pour $n=1$, on a $u=1{,}05$, qui n'est égal ni à $n$, ni à $1{,}05\times n$, ni à $1+n$. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $u=1{,}05^n$ et $n$ est le nombre de tours déjà effectués ».`,
    r`**Étape 1 — Comparer $1{,}05^{14}$ à $2$.**
On calcule $1{,}05^{14}\approx 1{,}9799<2$. Après $14$ tours, la condition $u<2$ est donc encore vraie : un quinzième tour est nécessaire.

**Étape 2 — Vérifier le arrêt après $15$ tours.**
On calcule $1{,}05^{15}\approx 2{,}0789\ge 2$. Après $15$ tours, la condition $u<2$ est fausse et la boucle s'arrête.

**Étape 3 — Conclure.**
L'algorithme effectue donc exactement $15$ tours de boucle et retourne $n=15$. La réponse est positive. On vérifie que $1{,}05^{14}<2\le 1{,}05^{15}$.

> **Conclusion.** La réponse est « oui » : pour $A=2$, l'algorithme effectue exactement $15$ tours de boucle.`,
    r`**Étape 1 — Vérifier A et B.**
A : le cours indique que pour $A=2$, l'algorithme renvoie $n=15$ : vraie. B : à la sortie, la condition $u<2$ est fausse, donc $u\ge 2$ : vraie.

**Étape 2 — Vérifier C.**
C : avant le dernier tour, on est après $14$ tours, donc $u=1{,}05^{14}\approx 1{,}9799<2$ : vraie. C'est précisément pour cela qu'un quinzième tour a lieu.

**Étape 3 — Réfuter D.**
D : à la sortie, $u=1{,}05^{15}\approx 2{,}0789$ et non $2$ exactement. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « à la sortie, $n=15$ », la proposition B : « à la sortie, $u\ge 2$ » et la proposition C : « avant le dernier tour, on a $u<2$ ».`,
    r`**Étape 1 — Identifier l'état final.**
Pour $A=2$, l'algorithme s'arrête au rang $n=15$. Après $15$ tours, la variable $u$ vaut donc $1{,}05^{15}$.

**Étape 2 — Calculer la valeur.**
On a $1{,}05^{15}\approx 2{,}078928\ldots$. En arrondissant à quatre décimales, on obtient $2{,}0789$.

**Étape 3 — Conclure.**
La valeur finale de $u$ est donc environ $2{,}0789$. On vérifie qu'elle est bien supérieure ou égale à $A=2$, et que la valeur précédente $1{,}05^{14}\approx 1{,}9799$ était inférieure à $2$.

> **Conclusion.** La valeur finale de $u$, arrondie à $10^{-4}$, est $\boxed{2{,}0789}$.`,
    r`**Étape 1 — Encadrer $10$ par des puissances de $1{,}05$.**
On calcule $1{,}05^{47}\approx 9{,}9060<10$ et $1{,}05^{48}\approx 10{,}4013\ge 10$.

**Étape 2 — En déduire le rang.**
L'algorithme s'arrête au premier entier $n$ tel que $1{,}05^n\ge 10$. Les deux encadrements montrent que $n=47$ ne convient pas et que $n=48$ convient.

**Étape 3 — Conclure.**
Le nombre retourné est donc $n=48$. On peut vérifier que $1{,}05^{47}<10\le 1{,}05^{48}$. Le seuil $A=10$ est plus grand que $A=2$, ce qui explique un nombre de tours plus élevé.

> **Conclusion.** L'entier retourné est $\boxed{48}$.`,
    r`**Étape 1 — Relier l'arrêt à la suite géométrique.**
Après $k$ tours, $u=1{,}05^k$. La boucle s'arrête dès que $1{,}05^k\ge 2$. Il faut donc montrer que la suite $(1{,}05^k)$ finit par dépasser $2$.

**Étape 2 — Utiliser la croissance de la suite.**
On a $1{,}05>1$, donc la suite $(1{,}05^k)$ est strictement croissante. De plus, elle n'est pas majorée : pour $q>1$, $q^k$ tend vers $+\infty$.

**Étape 3 — Éliminer les distracteurs.**
B est fausse car la suite croît au lieu de décroître. C est fausse car $1{,}05^k$ n'est pas constant. D est fausse car la suite $(n)$ n'est pas bornée. A est correcte : c'est la croissance non majorée qui garantit l'arrêt.

> **Conclusion.** La bonne réponse est la proposition A : « la suite $(1{,}05^n)$ est croissante et tend vers $+\infty$ ».`,
    r`**Étape 1 — Montrer que la suite dépasse tout seuil.**
Comme $1{,}05>1$, la suite géométrique $(1{,}05^n)$ est strictement croissante et tend vers $+\infty$. Pour tout réel $A>0$, il existe donc un entier $N$ tel que $1{,}05^N\ge A$.

**Étape 2 — En déduire l'arrêt de la boucle.**
Au bout d'au plus $N$ tours, la variable $u$ atteint une valeur supérieure ou égale à $A$, et la condition $u<A$ devient fausse. La boucle s'arrête donc.

**Étape 3 — Conclure.**
L'algorithme s'arrête pour tout $A>0$. La réponse est positive. Le cas $A=1$ est immédiat : la boucle ne s'exécute pas et l'algorithme renvoie $0$.

> **Conclusion.** La réponse est « oui » : pour tout $A>0$, la suite $(1{,}05^n)$ finit par dépasser $A$, donc l'algorithme s'arrête.`,
    r`**Étape 1 — Vérifier A et B.**
A : ici $u$ est multiplié par $0{,}95$ à chaque tour, donc $u=0{,}95^n$. Comme $0<0{,}95<1$, on a $0{,}95^n\to 0$, et la boucle s'arrête dès que $u\le A$ : vraie. B : la boucle continue tant que $u>A$ ; à la sortie, cette condition est fausse, donc $u\le A$ : vraie.

**Étape 2 — Vérifier C.**
C : pour $A=0{,}5$, on calcule $0{,}95^{13}\approx 0{,}5133>0{,}5$ et $0{,}95^{14}\approx 0{,}4877\le 0{,}5$. L'algorithme s'arrête donc après $14$ tours et renvoie $14$ : vraie.

**Étape 3 — Réfuter D.**
D : au rang $13$, $u\approx 0{,}5133>0{,}5$, donc la boucle n'est pas encore terminée. L'algorithme ne renvoie pas $13$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la suite $(0{,}95)^n$ tend vers $0$, donc la boucle s'arrête », la proposition B : « à la sortie, on a $u\le A$ » et la proposition C : « pour $A=0{,}5$, l'algorithme renvoie $14$ ».`,
    r`**Étape 1 — Identifier la suite des valeurs de $u$.**
Ici $u$ est initialisé à $2$ et multiplié par $1{,}05$ à chaque tour. Après $n$ tours, on a donc $u=2\times 1{,}05^n$. L'algorithme renvoie le premier entier $n$ tel que $2\times 1{,}05^n\ge 3$, soit $1{,}05^n\ge 1{,}5$.

**Étape 2 — Comparer les puissances de $1{,}05$.**
On calcule $1{,}05^8\approx 1{,}4775<1{,}5$ et $1{,}05^9\approx 1{,}5513\ge 1{,}5$. En multipliant par $2$ : $2\times 1{,}05^8\approx 2{,}9549<3$ et $2\times 1{,}05^9\approx 3{,}1027\ge 3$.

**Étape 3 — Conclure.**
Le premier rang convenable est donc $n=9$. L'algorithme effectue $9$ tours et retourne $9$. La valeur initiale $2$ plus élevée que $1$ conduit à un rang plus petit que pour l'algorithme du cours.

> **Conclusion.** L'entier retourné est $\boxed{9}$.`,
  ],
  "1re-suites-p10-s6": [
    r`**Étape 1 — Calculer chaque cube.**
On a $1^3=1$ et $2^3=8$.

**Étape 2 — Additionner.**
Donc $1^3+2^3=1+8=9$.

**Étape 3 — Vérifier avec la formule.**
Pour $n=2$, la formule donne $\left(\frac{2\times 3}{2}\right)^2=3^2=9$, ce qui confirme le calcul direct. On peut aussi observer que $1+2=3$ et que $3^2=9$ : la somme des deux premiers cubes est bien le carré de la somme des deux premiers entiers.

> **Conclusion.** La valeur de $1^3+2^3$ est $\boxed{9}$.`,
    r`**Étape 1 — Se souvenir de l'identité de Faulhaber.**
Le cours énonce que, pour tout entier $n\ge 1$, la somme des cubes des $n$ premiers entiers est le carré de la somme des $n$ premiers entiers : $\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$.

**Étape 2 — Éliminer les distracteurs.**
A donne le cube de la somme au lieu du carré. B oublie le carré du dénominateur et D est la formule de la somme des carrés $\sum_{k=1}^{n}k^2$, et non des cubes. C correspond exactement à la formule du cours.

**Étape 3 — Conclure.**
La bonne expression est donc $\left(\frac{n(n+1)}{2}\right)^2$. On peut la vérifier pour $n=2$ : $3^2=9=1+8$.

> **Conclusion.** La bonne réponse est la proposition C : « $\left(\frac{n(n+1)}{2}\right)^2$ ».`,
    r`**Étape 1 — Calculer la somme des cubes.**
Pour $n=3$, on a $\sum_{k=1}^{3}k^3=1^3+2^3+3^3=1+8+27=36$.

**Étape 2 — Calculer le membre de droite.**
La formule donne $\left(\frac{3\times 4}{2}\right)^2=\left(\frac{12}{2}\right)^2=6^2=36$.

**Étape 3 — Conclure.**
Les deux membres valent $36$, donc l'égalité est vraie pour $n=3$. La réponse est positive. On peut aussi vérifier que la somme des entiers $1+2+3=6$, dont le carré vaut $36$.

> **Conclusion.** La réponse est « oui » : pour $n=3$, $\sum_{k=1}^{3}k^3=36=\left(\frac{3\times 4}{2}\right)^2$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $n=4$, on a $\sum_{k=1}^{4}k^3=\left(\frac{4\times 5}{2}\right)^2$.

**Étape 2 — Calculer.**
On a $\frac{4\times 5}{2}=10$, donc la somme vaut $10^2=100$.

**Étape 3 — Vérifier directement.**
On peut aussi calculer $1^3+2^3+3^3+4^3=1+8+27+64=100$. Les deux méthodes donnent le même résultat. On vérifie ainsi que la somme des cubes jusqu'au rang $4$ est le carré de $1+2+3+4=10$.

> **Conclusion.** La valeur de la somme est $\boxed{100}$.`,
    r`**Étape 1 — Rappeler la formule.**
La somme des cubes vaut $\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$.

**Étape 2 — Interpréter cette formule.**
Or $\frac{n(n+1)}{2}=1+2+\cdots+n$ est la somme des $n$ premiers entiers. Donc la somme des cubes est le carré de la somme des $n$ premiers entiers.

**Étape 3 — Éliminer les distracteurs.**
B correspondrait à $n(n+1)$, qui est le double de la somme des entiers. C est la somme des carrés, et D ne correspond pas à la somme des entiers. A est correcte. Pour $n=2$, on vérifie $1^3+2^3=9=(1+2)^2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{n(n+1)}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $n=5$, on a $\sum_{k=1}^{5}k^3=\left(\frac{5\times 6}{2}\right)^2$.

**Étape 2 — Calculer.**
On a $\frac{5\times 6}{2}=15$, donc la somme vaut $15^2=225$.

**Étape 3 — Vérifier directement.**
On peut recalculer : $1+8+27+64+125=225$. Le résultat est cohérent avec la formule de Faulhaber. On vérifie aussi que $1+2+3+4+5=15$ et que $15^2=225$ : la somme des cinq premiers cubes est le carré de la somme des cinq premiers entiers.

> **Conclusion.** La valeur de la somme est $\boxed{225}$.`,
    r`**Étape 1 — Relier les deux membres.**
On sait que $\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$. Or $\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$.

**Étape 2 — Comparer.**
En élevant la somme $\sum_{k=1}^{n}k$ au carré, on obtient exactement $\left(\frac{n(n+1)}{2}\right)^2$, qui est égal à $\sum_{k=1}^{n}k^3$. L'égalité est donc vraie pour tout $n\ge 1$.

**Étape 3 — Éliminer les distracteurs et conclure.**
Elle n'est pas limitée à $n\le 3$, elle est encore vraie pour $n=4$ car $100=10^2$, et elle ne dépend pas de la parité de $n$. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « vraie pour tout $n\ge 1$ ».`,
    r`**Étape 1 — Calculer la somme des cubes.**
Pour $n=4$, la formule donne $\sum_{k=1}^{4}k^3=\left(\frac{4\times 5}{2}\right)^2=10^2=100$.

**Étape 2 — Comparer avec $10^2$.**
On a bien $\sum_{k=1}^{4}k^3=100$ et $10^2=100$. L'égalité est donc vérifiée.

**Étape 3 — Conclure.**
La réponse est positive. On peut aussi vérifier directement $1^3+2^3+3^3+4^3=1+8+27+64=100$.

> **Conclusion.** La réponse est « oui » : pour $n=4$, $\sum_{k=1}^{4}k^3=10^2$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\sum_{k=1}^{2}k^3=1+8=9$ : vraie. B : $\sum_{k=1}^{3}k^3=9+27=36$ : vraie.

**Étape 2 — Vérifier C.**
C : en ajoutant $4^3=64$ à $36$, on obtient $\sum_{k=1}^{4}k^3=100$ : vraie.

**Étape 3 — Réfuter D.**
D : la somme vaut $100$ et non $64$, qui est seulement $4^3$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{2}k^3=9$ », la proposition B : « $\sum_{k=1}^{3}k^3=36$ » et la proposition C : « $\sum_{k=1}^{4}k^3=100$ ».`,
    r`**Étape 1 — Exprimer la somme.**
On a $\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$. On cherche donc le plus petit entier $n\ge 1$ tel que $\left(\frac{n(n+1)}{2}\right)^2>1000$.

**Étape 2 — Tester les rangs utiles.**
Pour $n=7$, $\frac{7\times 8}{2}=28$, donc la somme vaut $28^2=784<1000$. Pour $n=8$, $\frac{8\times 9}{2}=36$, donc la somme vaut $36^2=1296>1000$.

**Étape 3 — Éliminer et conclure.**
Le rang $n=8$ est donc le premier à convenir. Les valeurs $7$, $9$ et $10$ sont soit trop petites, soit plus grandes que nécessaire. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Factoriser par $8$.**
On a $2^3+4^3+6^3+8^3+10^3=\sum_{k=1}^{5}(2k)^3=8\sum_{k=1}^{5}k^3$.

**Étape 2 — Calculer la somme des cubes.**
Or $\sum_{k=1}^{5}k^3=\left(\frac{5\times 6}{2}\right)^2=15^2=225$.

**Étape 3 — Conclure.**
En multipliant par $8$, on obtient $8\times 225=1800$. On peut vérifier directement : $8+64+216+512+1000=1800$. Plus généralement, la somme des cubes des $n$ premiers entiers pairs vaut $8\left(\frac{n(n+1)}{2}\right)^2=2n^2(n+1)^2$, ce qui redonne bien $2\times 25\times 36=1800$ pour $n=5$.

> **Conclusion.** La valeur de la somme est $\boxed{1800}$.`,
    r`**Étape 1 — Écrire l'hypothèse de récurrence.**
On suppose que $\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$. Alors $\sum_{k=1}^{n+1}k^3=\left(\frac{n(n+1)}{2}\right)^2+(n+1)^3$.

**Étape 2 — Factoriser.**
On met $\frac{(n+1)^2}{4}$ en facteur : $\left(\frac{n(n+1)}{2}\right)^2+(n+1)^3=\frac{(n+1)^2}{4}\left(n^2+4(n+1)\right)=\frac{(n+1)^2}{4}(n^2+4n+4)$.

**Étape 3 — Reconnaître un carré et éliminer.**
Or $n^2+4n+4=(n+2)^2$. Donc la somme vaut $\frac{(n+1)^2(n+2)^2}{4}$. A, B et C ne donnent pas cette expression. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{(n+1)^2(n+2)^2}{4}$ ».`,
    r`**Étape 1 — Calculer chaque cube impair.**
On a $1^3=1$, $3^3=27$ et $5^3=125$.

**Étape 2 — Additionner.**
Donc $1^3+3^3+5^3=1+27+125=153$.

**Étape 3 — Vérifier par une formule.**
Pour $n=3$, la formule des cubes impairs $n^2(2n^2-1)$ donne $9\times(18-1)=9\times 17=153$, ce qui confirme le résultat. On peut aussi vérifier que $1+3+5=9$ et que $9\times 17=153$.

> **Conclusion.** La réponse est « oui » : $1^3+3^3+5^3=153$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : c'est la formule de Faulhaber : vraie. B : $\sum_{k=1}^{n}(2k)^3=8\sum_{k=1}^{n}k^3=8\left(\frac{n(n+1)}{2}\right)^2=2n^2(n+1)^2$ : vraie. C : en retranchant les cubes pairs de la somme totale, on obtient $\sum_{k=1}^{n}(2k-1)^3=n^2(2n^2-1)$ : vraie.

**Étape 2 — Réfuter D.**
D : la somme des cubes est le carré de $\frac{n(n+1)}{2}$, pas son cube. Pour $n=2$, la somme vaut $9$ alors que $\left(\frac{2\times 3}{2}\right)^3=27$. D est fausse.

**Étape 3 — Conclure.**
Les formules vraies sont donc A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$ », la proposition B : « $\sum_{k=1}^{n}(2k)^3=2n^2(n+1)^2$ » et la proposition C : « $\sum_{k=1}^{n}(2k-1)^3=n^2(2n^2-1)$ ».`,
    r`**Étape 1 — Calculer les cubes.**
On a $1^3=1$, $3^3=27$, $5^3=125$ et $7^3=343$.

**Étape 2 — Additionner.**
Donc la somme vaut $1+27+125+343=496$.

**Étape 3 — Vérifier par la formule.**
Pour $n=4$, la formule des cubes impairs $n^2(2n^2-1)$ donne $16\times(32-1)=16\times 31=496$, ce qui confirme le calcul. On peut aussi vérifier que la somme des quatre premiers entiers impairs vaut $1+3+5+7=16$ et que $16\times 31=496$.

> **Conclusion.** La valeur de la somme est $\boxed{496}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $n=100$, on a $\sum_{k=1}^{100}k^3=\left(\frac{100\times 101}{2}\right)^2$.

**Étape 2 — Calculer la somme des entiers.**
On a $\frac{100\times 101}{2}=50\times 101=5050$. Donc la somme des cubes vaut $5050^2$.

**Étape 3 — Effectuer le carré.**
On calcule $5050^2=(5000+50)^2=25\,000\,000+500\,000+2500=25\,502\,500$.

> **Conclusion.** La valeur de la somme est $\boxed{25502500}$.`,
    r`**Étape 1 — Développer et télescoper.**
On a $\sum_{k=1}^{n}\left(k^3-(k-1)^3\right)=(1^3-0^3)+(2^3-1^3)+\cdots+(n^3-(n-1)^3)$.

**Étape 2 — Simplifier.**
Les termes intermédiaires s'annulent deux à deux : il reste $n^3-0^3=n^3$. La somme est donc égale à $n^3$.

**Étape 3 — Éliminer les distracteurs.**
A est la somme des cubes, C serait une puissance $4$ et D un carré. Aucune ne correspond au télescopage. B est correcte. On vérifie pour $n=2$ : $(1-0)+(8-1)=1+7=8=2^3$.

> **Conclusion.** La bonne réponse est la proposition B : « $n^3$ ».`,
    r`**Étape 1 — Exprimer les deux sommes.**
On a $\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$ et $\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$. Posons $T=\frac{n(n+1)}{2}>0$. L'équation devient $T^2=T$.

**Étape 2 — Résoudre.**
Comme $T>0$, $T^2=T$ équivaut à $T=1$. Or $T=\frac{n(n+1)}{2}=1$ donne $n(n+1)=2$, c'est-à-dire $n^2+n-2=0$, soit $(n-1)(n+2)=0$. La seule solution positive est $n=1$.

**Étape 3 — Conclure.**
Il n'existe donc aucun entier $n\ge 2$ vérifiant l'égalité. La réponse est négative. Pour $n\ge 2$, on a $T\ge 3$ et donc $T^2>T$.

> **Conclusion.** La réponse est « non » : la seule solution est $n=1$, il n'en existe aucune pour $n\ge 2$.`,
    r`**Étape 1 — Vérifier A.**
A : $\sum_{k=1}^{10}k^3=\left(\frac{10\times 11}{2}\right)^2=55^2=3025$ : vraie.

**Étape 2 — Vérifier B et C.**
B : $\sum_{k=1}^{10}(2k)^3=8\sum_{k=1}^{10}k^3=8\times 3025=24200$ : vraie. C : $\sum_{k=1}^{10}(2k-1)^3=n^2(2n^2-1)=100\times(200-1)=100\times 199=19900$ : vraie.

**Étape 3 — Réfuter D.**
D : la somme vaut $3025$ et non $550$, qui est seulement la somme des entiers $1+2+\cdots+10$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{10}k^3=3025$ », la proposition B : « $\sum_{k=1}^{10}(2k)^3=24200$ » et la proposition C : « $\sum_{k=1}^{10}(2k-1)^3=19900$ ».`,
    r`**Étape 1 — Écrire l'équation.**
On cherche $n\ge 1$ tel que $\left(\frac{n(n+1)}{2}\right)^2=44100$. Comme $\frac{n(n+1)}{2}>0$, on peut prendre la racine carrée positive : $\frac{n(n+1)}{2}=210$.

**Étape 2 — Résoudre.**
On obtient $n(n+1)=420$, soit $n^2+n-420=0$. Le discriminant vaut $\Delta=1+4\times 420=1681=41^2$. Les solutions sont $\frac{-1+41}{2}=20$ et $\frac{-1-41}{2}=-21$.

**Étape 3 — Conclure.**
Comme $n$ doit être un entier positif, la seule solution est $n=20$. On vérifie que $\frac{20\times 21}{2}=210$ et $210^2=44100$.

> **Conclusion.** L'entier cherché est $\boxed{20}$.`,
  ],
  "1re-suites-p11-s0": [
    r`**Étape 1 — Écrire le terme de rang $n+1$.**
On a $u_{n+1}=3(n+1)-5=3n+3-5=3n-2$.

**Étape 2 — Calculer la différence.**
En retranchant $u_n=3n-5$, on obtient
$$u_{n+1}-u_n=(3n-2)-(3n-5)=3n-2-3n+5=3.$$

**Étape 3 — Conclure.**
La différence est constante et vaut $3>0$ pour tout $n$, car les termes en $n$ s'éliminent dans la soustraction : la suite est strictement croissante. La valeur demandée est $3$.

> **Conclusion.** La différence vaut $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la définition de la croissance.**
Une suite $(u_n)$ est croissante lorsque $u_{n+1}-u_n\ge 0$ pour tout $n$.

**Étape 2 — Calculer la différence.**
Ici $u_n=n^2$, donc
$$u_{n+1}-u_n=(n+1)^2-n^2=(n^2+2n+1)-n^2=2n+1.$$

**Étape 3 — Conclure.**
Pour tout entier $n\ge 0$, on a $2n+1\ge 1>0$. La suite $(u_n)$ est donc strictement croissante, et en particulier croissante : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la différence des termes consécutifs.**
Pour $u_n=4-2n$, on a $u_{n+1}=4-2(n+1)=2-2n$. Ainsi
$$u_{n+1}-u_n=(2-2n)-(4-2n)=-2.$$

**Étape 2 — Interpréter le signe.**
La différence est constante et strictement négative : $u_{n+1}-u_n=-2<0$ pour tout $n$. La suite est donc strictement décroissante.

**Étape 3 — Éliminer les autres propositions.**
La suite n'est ni croissante (les termes diminuent), ni constante ($u_0=4$ et $u_1=2$), ni non monotone. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « décroissante ».`,
    r`**Étape 1 — Remplacer $n$ par $3$.**
La suite est définie pour $n\in\mathbb N$ par $u_n=\frac{n}{n+1}$. Pour $n=3$, on obtient $u_3=\frac{3}{3+1}$.

**Étape 2 — Calculer la valeur exacte.**
On a donc $u_3=\frac{3}{4}=0.75$. Le quotient de $3$ par $4$ donne bien le décimal fini $0,75$.

**Étape 3 — Conclure.**
La valeur de $u_3$ est $0,75$. On peut vérifier que le numérateur $3$ est strictement compris entre $0$ et le dénominateur $4$, ce qui donne bien un résultat compris entre $0$ et $1$.

> **Conclusion.** On a $u_3=\boxed{0.75}$.`,
    r`**Étape 1 — Rappeler le critère pour une suite positive.**
Si $u_n>0$ pour tout $n$, diviser les deux membres de l'inégalité par $u_n>0$ conserve le sens de l'inégalité : $u_{n+1}\ge u_n$ équivaut à $\frac{u_{n+1}}{u_n}\ge 1$.

**Étape 2 — Analyser les propositions.**
La proposition A caractérise une suite décroissante. La proposition B caractérise également la décroissance, car $u_{n+1}-u_n\le 0$. La proposition D caractérise une suite constante. Seule la proposition C traduit la croissance.

**Étape 3 — Conclure.**
Pour une suite à termes strictement positifs, la croissance équivaut à un quotient supérieur ou égal à $1$ pour tout $n$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{u_{n+1}}{u_n}\ge 1$ pour tout $n$ ».`,
    r`**Étape 1 — Calculer $u_3$ et $u_4$.**
Pour $u_n=2n^2+1$ : $u_3=2\times 3^2+1=18+1=19$ et $u_4=2\times 4^2+1=32+1=33$.

**Étape 2 — Calculer la différence.**
On retranche : $u_4-u_3=33-19=14$.

**Étape 3 — Vérifier par le calcul algébrique.**
On a $u_{n+1}-u_n=2(n+1)^2-2n^2=4n+2$. Pour $n=3$, cela donne $4\times 3+2=14$, ce qui confirme le résultat. Cette différence est positive pour tout $n\ge 0$, donc la suite est croissante.

> **Conclusion.** La différence vaut $\boxed{14}$.`,
    r`**Étape 1 — Justifier l'équivalence par division.**
Soit $n$ un entier tel que $u_n>0$. En divisant les deux membres de l'inégalité $u_{n+1}\ge u_n$ par le nombre strictement positif $u_n$, on obtient $\frac{u_{n+1}}{u_n}\ge 1$.

**Étape 2 — Montrer la réciproque.**
Si $\frac{u_{n+1}}{u_n}\ge 1$, alors en multipliant par $u_n>0$, on retrouve $u_{n+1}\ge u_n$. L'équivalence est donc vraie pour chaque rang $n$.

**Étape 3 — Conclure.**
Les deux conditions sont équivalentes pour tout $n$, donc pour la suite entière : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $u_0$ et $u_1$.**
Pour $u_n=\frac{2n+1}{n+2}$ : $u_0=\frac{2\times 0+1}{0+2}=\frac{1}{2}$ et $u_1=\frac{2\times 1+1}{1+2}=\frac{3}{3}=1$.

**Étape 2 — Calculer la différence.**
On obtient $u_1-u_0=1-\frac{1}{2}=\frac{1}{2}=0.5$.

**Étape 3 — Conclure.**
La différence demandée vaut $0,5$, ce qui montre que le premier terme augmente au passage de $n=0$ à $n=1$.

> **Conclusion.** On a $u_1-u_0=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer la différence des termes consécutifs.**
Pour $u_n=n^2-4n$ :
$$u_{n+1}-u_n=(n+1)^2-4(n+1)-(n^2-4n)=2n+1-4=2n-3.$$

**Étape 2 — Étudier le signe de $2n-3$.**
Pour $n=0$, la différence vaut $-3<0$ ; pour $n=1$, elle vaut $-1<0$ ; pour $n=2$, elle vaut $1>0$. La suite commence donc par décroître puis devient croissante.

**Étape 3 — Conclure.**
La suite n'est ni croissante ni décroissante sur $\mathbb N$ : elle est non monotone. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « non monotone ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $u_n=3n+1$, on a $u_{n+1}-u_n=3>0$ pour tout $n$ : la suite est strictement croissante. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $u_n=-n+5$, on a $u_{n+1}-u_n=-1<0$ : la suite est strictement décroissante. Vraie.
C : pour la suite constante $u_n=2$, on a $u_{n+1}-u_n=0$, qui est à la fois $\ge 0$ et $\le 0$ : elle est croissante et décroissante. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $u_{n+1}-u_n=0$ pour tout $n$, la suite est constante, donc à la fois croissante et décroissante. L'affirmation est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite définie par $u_n=3n+1$ est croissante. », la proposition B : « La suite définie par $u_n=-n+5$ est décroissante. » et la proposition C : « La suite constante définie par $u_n=2$ est à la fois croissante et décroissante. ».`,
    r`**Étape 1 — Calculer $u_{n+1}-u_n$.**
Pour $u_n=n^2-5n$ :
$$u_{n+1}-u_n=(n+1)^2-5(n+1)-(n^2-5n)=2n+1-5=2n-4.$$

**Étape 2 — Résoudre l'équation.**
On cherche $n\in\mathbb N$ tel que $2n-4=0$, soit $2n=4$, donc $n=2$.

**Étape 3 — Vérifier.**
On a $u_2=4-10=-6$ et $u_3=9-15=-6$, donc $u_3-u_2=0$. Le rang $n=2$ convient bien. Comme la différence $2n-4$ est négative pour $n<2$ et positive pour $n>2$, la suite décroît jusqu'au rang $2$ puis croît ensuite.

> **Conclusion.** La différence s'annule pour $n=\boxed{2}$.`,
    r`**Étape 1 — Utiliser le critère du quotient.**
Les termes de la suite sont strictement positifs pour $n\ge 0$. Calculons le quotient :
$$\frac{u_{n+1}}{u_n}=\frac{\frac{n+3}{n+2}}{\frac{n+2}{n+1}}=\frac{(n+3)(n+1)}{(n+2)^2}.$$

**Étape 2 — Comparer le quotient à $1$.**
Le numérateur vaut $(n+3)(n+1)=n^2+4n+3$ et le dénominateur vaut $(n+2)^2=n^2+4n+4$. Comme $n^2+4n+3<n^2+4n+4$, on a $\frac{u_{n+1}}{u_n}<1$ pour tout $n\ge 0$.

**Étape 3 — Conclure.**
Le quotient est inférieur à $1$, donc $u_{n+1}<u_n$ pour tout $n$ : la suite est strictement décroissante. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « décroissante ».`,
    r`**Étape 1 — Calculer les deux termes concernés.**
Pour $u_n=n^2+2n$ : $u_3=3^2+2\times 3=9+6=15$ et $u_4=4^2+2\times 4=16+8=24$.

**Étape 2 — Calculer la différence.**
On obtient $u_4-u_3=24-15=9$.

**Étape 3 — Vérifier.**
La différence générale vaut $u_{n+1}-u_n=(n+1)^2+2(n+1)-n^2-2n=2n+3$. Pour $n=3$, on retrouve $2\times 3+3=9$. Comme cette différence est positive, la suite est croissante.

> **Conclusion.** On a $u_4-u_3=\boxed{9}$.`,
    r`**Étape 1 — Relier la suite à la fonction.**
On a $u_n=f(n)$ avec $f(x)$ définie sur $[0\,;\,+\infty[$. Pour tout $n\ge 0$, les réels $n$ et $n+1$ appartiennent à cet intervalle et vérifient $n<n+1$.

**Étape 2 — Utiliser la décroissance de $f$.**
Comme $f$ est décroissante sur $[0\,;\,+\infty[$ et que $n<n+1$, on a $f(n)\ge f(n+1)$, c'est-à-dire $u_n\ge u_{n+1}$ pour tout $n\ge 0$.

**Étape 3 — Conclure.**
La suite $(u_n)$ est donc décroissante : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
A : pour $u_n>0$, $\frac{u_{n+1}}{u_n}\ge 1$ équivaut à $u_{n+1}\ge u_n$, donc la suite est croissante. Vraie.
B : si $\frac{u_{n+1}}{u_n}=1$, alors $u_{n+1}=u_n$ pour tout $n$ : la suite est constante. Vraie.
C : si $\frac{u_{n+1}}{u_n}>1$, alors $u_{n+1}>u_n$ pour tout $n$ : la suite est strictement croissante. Vraie.

**Étape 2 — Analyser la proposition D.**
D : le critère du quotient repose sur la division par $u_n$. Si $u_n<0$, diviser par un nombre négatif inverse le sens de l'inégalité et si $u_n=0$ la division est impossible. Le critère exige donc des termes strictement positifs. Fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\frac{u_{n+1}}{u_n}\ge 1$ pour tout $n$, alors $(u_n)$ est croissante. », la proposition B : « Si $\frac{u_{n+1}}{u_n}=1$ pour tout $n$, alors $(u_n)$ est constante. » et la proposition C : « Si $\frac{u_{n+1}}{u_n}>1$ pour tout $n$, alors $(u_n)$ est strictement croissante. ».`,
    r`**Étape 1 — Calculer la différence des termes consécutifs.**
Pour $u_n=(n-3)^2$ :
$$u_{n+1}-u_n=(n+1-3)^2-(n-3)^2=(n-2)^2-(n-3)^2.$$

**Étape 2 — Développer et réduire.**
On obtient $(n^2-4n+4)-(n^2-6n+9)=2n-5$. On résout alors $2n-5\ge 0$, soit $n\ge \frac{5}{2}=2.5$.

**Étape 3 — Conclure.**
Le plus petit entier $n$ vérifiant $n\ge 2,5$ est $n=3$. On peut vérifier : $u_3-u_2=0-1=-1<0$ tandis que $u_4-u_3=1-0=1\ge 0$.

> **Conclusion.** Le plus petit entier convenable est $n=\boxed{3}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
La suite $u_n=(-1)^n$ donne $u_0=1$, $u_1=-1$, $u_2=1$, $u_3=-1$. Les termes alternent entre $1$ et $-1$.

**Étape 2 — Étudier les différences.**
Pour $n$ pair, $u_{n+1}-u_n=-1-1=-2<0$ : la suite descend. Pour $n$ impair, $u_{n+1}-u_n=1-(-1)=2>0$ : la suite monte. La suite n'est donc ni croissante, ni décroissante, ni constante.

**Étape 3 — Conclure.**
On dit que la suite est non monotone. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « non monotone ».`,
    r`**Étape 1 — Montrer que constante implique croissante et décroissante.**
Si $(u_n)$ est constante, alors $u_{n+1}=u_n$ pour tout $n$, donc $u_{n+1}-u_n=0$. Cette différence est à la fois supérieure ou égale à $0$ et inférieure ou égale à $0$.

**Étape 2 — Montrer la réciproque.**
Si $(u_n)$ est à la fois croissante et décroissante, alors pour tout $n$ on a $u_{n+1}-u_n\ge 0$ et $u_{n+1}-u_n\le 0$. La différence est donc nulle : $u_{n+1}=u_n$ pour tout $n$, la suite est constante.

**Étape 3 — Conclure.**
L'équivalence est démontrée : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $u_0$ et $u_1$.**
Pour $u_n=\frac{3n+2}{n+4}$ : $u_0=\frac{2}{4}=\frac{1}{2}$ et $u_1=\frac{3+2}{1+4}=\frac{5}{5}=1$.

**Étape 2 — Calculer le rapport.**
Le rapport vaut $\frac{u_1}{u_0}=\frac{1}{\frac{1}{2}}=2$.

**Étape 3 — Interpréter.**
Tous les termes sont strictement positifs et, au moins pour ce premier pas, le quotient est supérieur à $1$ : la suite augmente de $n=0$ à $n=1$. Le rapport demandé vaut $2$.

> **Conclusion.** On a $\frac{u_1}{u_0}=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Une suite numérique associe à chaque entier $n$ d'un ensemble de la forme $\{n\in\mathbb N\mid n\ge n_0\}$ un nombre réel $u_n$ : c'est bien une fonction définie sur une partie de $\mathbb N$, à valeurs réelles. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : la définition d'une suite croissante est exactement $u_{n+1}-u_n\ge 0$ pour tout $n$. Vraie.
C : pour $u_n>0$, diviser $u_{n+1}\le u_n$ par $u_n>0$ donne $\frac{u_{n+1}}{u_n}\le 1$, et la réciproque s'obtient en multipliant par $u_n>0$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : une suite croissante peut être constante, par exemple $u_n=2$, ou seulement croissante sans être strictement. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une suite numérique est une fonction définie sur $\mathbb N$ ou sur une partie de $\mathbb N$, à valeurs réelles. », la proposition B : « Si $u_{n+1}-u_n\ge 0$ pour tout $n$, alors la suite $(u_n)$ est croissante. » et la proposition C : « Pour une suite à termes strictement positifs, si $\frac{u_{n+1}}{u_n}\le 1$ pour tout $n$, alors $(u_n)$ est décroissante. ».`,
  ],
  "1re-suites-p11-s1": [
    r`**Étape 1 — Utiliser la formule explicite.**
Pour une suite arithmétique de premier terme $u_0$ et de raison $r$, on a $u_n=u_0+nr$ pour tout $n\ge 0$.

**Étape 2 — Remplacer par les valeurs.**
Ici $u_0=3$ et $r=5$, donc
$$u_4=u_0+4r=3+4\times 5=3+20=23.$$

**Étape 3 — Vérifier pas à pas.**
On peut aussi calculer $u_1=8$, $u_2=13$, $u_3=18$ puis $u_4=23$ : on ajoute bien $5$ à chaque étape.

> **Conclusion.** On a $u_4=\boxed{23}$.`,
    r`**Étape 1 — Relier la raison au sens de variation.**
Pour une suite arithmétique de raison $r$, la différence entre deux termes consécutifs vaut $u_{n+1}-u_n=r$ pour tout $n$.

**Étape 2 — Étudier le signe de $r$.**
Ici $r=-2<0$, donc $u_{n+1}-u_n=-2<0$ pour tout $n$. Chaque terme est strictement inférieur au précédent.

**Étape 3 — Conclure.**
La suite est strictement décroissante, donc en particulier décroissante : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Choisir la formule adaptée au premier terme donné.**
La formule $u_n=u_p+(n-p)r$ appliquée à $p=1$ donne $u_n=u_1+(n-1)r$.

**Étape 2 — Remplacer $u_1=7$ et $r=4$.**
On obtient $u_n=7+(n-1)\times 4$. Pour vérifier, $n=1$ donne $u_1=7+0=7$ et $n=2$ donne $u_2=7+4=11$.

**Étape 3 — Éliminer les autres propositions.**
Avec $u_n=7n+4$, on trouverait $u_1=11\ne 7$. Avec $u_n=7+(n+1)\times 4$, on aurait $u_1=15\ne 7$. Avec $u_n=4+7(n-1)$, on aurait $u_1=4\ne 7$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n=7+(n-1)\times 4$ ».`,
    r`**Étape 1 — Utiliser la formule entre deux rangs.**
Pour une suite arithmétique, $u_n=u_p+(n-p)r$. Avec $p=5$ et $n=8$, on a $u_8=u_5+(8-5)r$.

**Étape 2 — Calculer.**
On obtient $u_8=17+3\times 3=17+9=26$.

**Étape 3 — Vérifier de proche en proche.**
On peut retrouver ce résultat en ajoutant trois fois la raison à partir de $u_5$ : $u_6=20$, $u_7=23$ et $u_8=26$. Le nombre de pas entre les rangs $5$ et $8$ est bien $8-5=3$.

> **Conclusion.** On a $u_8=\boxed{26}$.`,
    r`**Étape 1 — Calculer la différence entre deux termes consécutifs.**
On a $u_{n+1}=5-3(n+1)=5-3n-3=2-3n$, donc
$$u_{n+1}-u_n=(2-3n)-(5-3n)=-3.$$

**Étape 2 — Identifier la nature et la raison.**
La différence est constante et vaut $-3$, donc $(u_n)$ est arithmétique de raison $r=-3$. Comme $r<0$, elle est décroissante.

**Étape 3 — Éliminer les autres propositions.**
La raison n'est ni $5$ ni $3$, et la suite n'est pas géométrique car le quotient $\frac{u_{n+1}}{u_n}$ n'est pas constant. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(u_n)$ est arithmétique de raison $-3$. ».`,
    r`**Étape 1 — Appliquer la formule explicite.**
Pour une suite arithmétique de premier terme $u_0$ et de raison $r$, on a $u_n=u_0+nr$.

**Étape 2 — Remplacer $n$ par $7$.**
Avec $u_0=-5$ et $r=3$, on obtient
$$u_7=-5+7\times 3=-5+21=16.$$

**Étape 3 — Vérifier.**
Les premiers termes sont $-5$, $-2$, $1$, $4$, $7$, $10$, $13$ et $16$ : on ajoute bien $3$ à chaque étape. Le rang $7$ est atteint après $7$ ajouts de la raison au premier terme.

> **Conclusion.** On a $u_7=\boxed{16}$.`,
    r`**Étape 1 — Écrire la relation de récurrence.**
Une suite $(u_n)$ est arithmétique de raison $r$ si pour tout $n$, $u_{n+1}=u_n+r$, c'est-à-dire $u_{n+1}-u_n=r$.

**Étape 2 — Démontrer la formule par récurrence sur $n$.**
Pour $n=0$, $u_0=u_0+0\times r$. Si $u_n=u_0+nr$, alors $u_{n+1}=u_n+r=u_0+nr+r=u_0+(n+1)r$ : la propriété se transmet au rang suivant.

**Étape 3 — Conclure.**
La formule $u_n=u_0+nr$ est vraie pour tout entier $n\ge 0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une somme d'entiers consécutifs.**
La somme $1+2+\cdots+20$ est la somme des $20$ premiers entiers naturels non nuls : elle correspond à la formule $\sum_{k=1}^{n} k=\frac{n(n+1)}{2}$ avec $n=20$.

**Étape 2 — Calculer.**
On obtient
$$S=\frac{20\times 21}{2}=10\times 21=210.$$

**Étape 3 — Vérifier par un autre regroupement.**
On peut associer $1+20=21$, $2+19=21$, etc. Il y a $10$ paires, soit $10\times 21=210$.

> **Conclusion.** La somme vaut $\boxed{210}$.`,
    r`**Étape 1 — Exprimer la différence des termes consécutifs.**
On a $u_{n+1}=7-4(n+1)=7-4n-4=3-4n$. Donc
$$u_{n+1}-u_n=(3-4n)-(7-4n)=-4.$$

**Étape 2 — Identifier la raison.**
La différence entre deux termes consécutifs est constante et vaut $-4$ : la suite est arithmétique de raison $-4$.

**Étape 3 — Éliminer les autres propositions.**
$7$ est le premier terme, $4$ est l'opposé de la raison et $-4n$ n'est pas une constante : ce n'est pas une raison. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $u_n=4n-1$, on a $u_{n+1}-u_n=4(n+1)-1-(4n-1)=4$ pour tout $n$ : la suite est arithmétique de raison $4$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $u_n=an+b$, la différence vaut $u_{n+1}-u_n=a$, constante : la suite est arithmétique de raison $a$. Vraie.
C : pour une suite arithmétique, $u_{n+1}-u_n=r<0$ implique $u_{n+1}<u_n$ : la suite est décroissante. Vraie.

**Étape 3 — Analyser la proposition D.**
D : une suite arithmétique est constante si et seulement si sa raison est nulle. Avec $r=2\ne 0$, la suite n'est pas constante. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite définie par $u_n=4n-1$ est arithmétique de raison $4$. », la proposition B : « Toute suite de la forme $u_n=an+b$, avec $a$ et $b$ réels, est arithmétique. » et la proposition C : « Si $r<0$, une suite arithmétique de raison $r$ est décroissante. ».`,
    r`**Étape 1 — Utiliser la formule entre deux rangs.**
Pour une suite arithmétique de raison $r$, on a $u_n=u_p+(n-p)r$. En prenant $n=7$ et $p=2$ :
$$u_7=u_2+(7-2)r=11+5r.$$

**Étape 2 — Résoudre l'équation.**
Comme $u_7=31$, on obtient $11+5r=31$, donc $5r=20$ et $r=4$.

**Étape 3 — Vérifier.**
On peut reconstituer la suite : $u_2=11$, $u_3=15$, $u_4=19$, $u_5=23$, $u_6=27$ et $u_7=31$. La raison $4$ convient bien.

> **Conclusion.** La raison vaut $r=\boxed{4}$.`,
    r`**Étape 1 — Déterminer le nombre de termes.**
Les termes sont $3+4k$ pour $k=0,\ldots,n$. On résout $3+4k=43$, soit $4k=40$ et $k=10$. La somme comporte donc $n-p+1=10+1=11$ termes.

**Étape 2 — Appliquer la formule de la somme.**
La somme des $11$ termes vaut nombre de termes fois moyenne des extrêmes :
$$S=11\times\frac{3+43}{2}=11\times\frac{46}{2}=11\times 23=253.$$

**Étape 3 — Éliminer les autres propositions.**
$230$ correspondrait à $10$ termes, $275$ à $11\times 25$ et $506$ à l'oubli de la division par $2$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $253$ ».`,
    r`**Étape 1 — Utiliser la relation de récurrence.**
Pour une suite arithmétique de raison $r=0$, on a $u_{n+1}=u_n+0=u_n$ pour tout entier $n\ge 0$.

**Étape 2 — Conclure sur les termes.**
Ainsi $u_1=u_0$, puis $u_2=u_1=u_0$, et de proche en proche $u_n=u_0$ pour tout $n$. Tous les termes sont égaux au premier terme.

**Étape 3 — Vérifier avec la formule explicite.**
La formule $u_n=u_0+nr$ donne $u_n=u_0+n\times 0=u_0$ : on retrouve bien que la suite est constante. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $n$ dans la formule.**
La formule $\sum_{k=1}^{n} k=\frac{n(n+1)}{2}$ s'applique ici avec $n=12$, car la somme va de $k=1$ à $k=12$.

**Étape 2 — Calculer.**
On obtient
$$S=\frac{12\times 13}{2}=6\times 13=78.$$

**Étape 3 — Vérifier par un autre découpage.**
En associant $1+12=13$, $2+11=13$, etc., on forme $6$ paires de somme $13$, soit $6\times 13=78$. Le résultat est cohérent.

> **Conclusion.** La somme vaut $\boxed{78}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour une suite arithmétique, $u_n-u_p$ vaut $r$ multiplié par le nombre de pas $n-p$ : on a bien $u_n=u_p+(n-p)r$ pour tous entiers $n$ et $p$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : la somme de $n-p+1$ termes consécutifs d'une suite arithmétique vaut le nombre de termes multiplié par la moyenne des termes extrêmes $\frac{u_p+u_n}{2}$ : c'est la formule du cours. Vraie.
C : c'est la somme des $n$ premiers entiers naturels non nuls, égale à $\frac{n(n+1)}{2}$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $r>0$, alors $u_{n+1}-u_n=r>0$ et la suite est croissante, pas décroissante. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous entiers $n$ et $p$, $u_n=u_p+(n-p)r$. », la proposition B : « $\sum_{k=p}^{n} u_k=(n-p+1)\frac{u_p+u_n}{2}$. » et la proposition C : « Pour tout entier $n\ge 1$, $\sum_{k=1}^{n} k=\frac{n(n+1)}{2}$. ».`,
    r`**Étape 1 — Identifier les termes extrêmes et leur nombre.**
La suite $u_n=3n+2$ est arithmétique de raison $3$. Pour $n$ allant de $0$ à $10$, il y a $10-0+1=11$ termes. On a $u_0=2$ et $u_{10}=3\times 10+2=32$.

**Étape 2 — Appliquer la formule de la somme.**
La somme vaut nombre de termes fois moyenne des extrêmes :
$$S=11\times\frac{u_0+u_{10}}{2}=11\times\frac{2+32}{2}=11\times 17=187.$$

**Étape 3 — Vérifier par une autre formule.**
On peut aussi écrire $S=\sum_{k=0}^{10}(3k+2)=3\sum_{k=0}^{10}k+11\times 2=3\times 55+22=165+22=187$.

> **Conclusion.** La somme vaut $\boxed{187}$.`,
    r`**Étape 1 — Traduire l'intercalation en termes de suite.**
La liste commence par $2$ et se termine par $17$, et elle comporte $2+4=6$ termes consécutifs d'une suite arithmétique. Si l'on note $u_0=2$ le premier terme, alors $u_5=17$ est le sixième terme.

**Étape 2 — Utiliser la formule entre deux rangs.**
On a $u_5=u_0+(5-0)r$, donc $17=2+5r$. Ainsi $5r=15$ et $r=3$.

**Étape 3 — Vérifier la liste obtenue.**
Avec $r=3$, les termes sont $2$, $5$, $8$, $11$, $14$ et $17$ : on a bien intercalé quatre nombres entre $2$ et $17$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Relier à la somme connue.**
La somme $\sum_{k=0}^{n-1} k$ s'écrit $0+1+2+\cdots+(n-1)$. En retirant le terme nul, elle est égale à $1+2+\cdots+(n-1)$.

**Étape 2 — Appliquer la formule de la somme des entiers.**
Avec la formule $\sum_{k=1}^{m} k=\frac{m(m+1)}{2}$ prise pour $m=n-1$, on obtient
$$\sum_{k=0}^{n-1} k=\frac{(n-1)n}{2}=\frac{n(n-1)}{2}.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $n=4$, la somme vaut $0+1+2+3=6$, et la formule donne $\frac{4\times 3}{2}=6$. L'affirmation est vraie pour tout $n\ge 1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire l'équation.**
La suite est arithmétique de raison $2$ et de premier terme $u_0=1$, donc $u_n=1+2n$. On cherche $n\in\mathbb N$ tel que $u_n=99$.

**Étape 2 — Résoudre.**
On a $1+2n=99$, donc $2n=98$, soit $n=49$.

**Étape 3 — Vérifier.**
Pour $n=49$, on obtient $u_{49}=1+2\times 49=1+98=99$. Le rang trouvé est bien un entier naturel. Comme la suite est strictement croissante, ce rang est unique.

> **Conclusion.** On a $n=\boxed{49}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour une suite arithmétique de raison $-3$ et de premier terme $5$, on a $u_4=5+4\times(-3)=5-12=-7$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : les termes $2k+1$ pour $k=0,\ldots,4$ sont $1,3,5,7,9$. Leur somme vaut $5\times\frac{1+9}{2}=5\times 5=25$. Vraie.
C : pour $u_3-u_1=(3-1)r=2r$, on a $10-4=6=2r$, donc $r=3$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la somme vaut $(n+1)\frac{u_0+u_n}{2}$, qui n'est égale à $(n+1)u_0$ que si $r=0$. Elle n'est donc pas toujours égale à $(n+1)u_0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_0=5$ et $r=-3$, alors $u_4=-7$. », la proposition B : « $\sum_{k=0}^{4}(2k+1)=25$. » et la proposition C : « Si $(u_n)$ est arithmétique avec $u_1=4$ et $u_3=10$, alors $r=3$. ».`,
  ],
  "1re-suites-p11-s2": [
    r`**Étape 1 — Appliquer la formule explicite.**
Pour une suite géométrique de premier terme $u_0$ et de raison $q$, on a $u_n=u_0q^n$ pour tout $n\ge 0$.

**Étape 2 — Remplacer par les valeurs.**
Ici $u_0=2$ et $q=3$, donc
$$u_4=2\times 3^4=2\times 81=162.$$

**Étape 3 — Vérifier pas à pas.**
On peut aussi calculer $u_1=6$, $u_2=18$, $u_3=54$ puis $u_4=162$ : on multiplie bien par $3$ à chaque étape.

> **Conclusion.** On a $u_4=\boxed{162}$.`,
    r`**Étape 1 — Identifier la raison et le premier terme.**
La suite définie par $u_n=3\times 2^n$ est géométrique de premier terme $u_0=3$ et de raison $q=2$, donc $u_0>0$.

**Étape 2 — Utiliser le critère de variation.**
Pour une suite géométrique de premier terme strictement positif, la suite est croissante si $q>1$. Ici $q=2>1$.

**Étape 3 — Conclure.**
La suite $(u_n)$ est strictement croissante, donc en particulier croissante : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer le quotient de deux termes consécutifs.**
Pour $u_n=5\times 2^n$, on a $u_{n+1}=5\times 2^{n+1}$, donc
$$\frac{u_{n+1}}{u_n}=\frac{5\times 2^{n+1}}{5\times 2^n}=2.$$

**Étape 2 — Interpréter le quotient constant.**
Le quotient $\frac{u_{n+1}}{u_n}$ est constant et vaut $2$ pour tout $n$ : la suite est donc géométrique de raison $q=2$, et non arithmétique.

**Étape 3 — Éliminer les autres propositions.**
Le coefficient $5$ est le premier terme $u_0$, pas la raison. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $(u_n)$ est géométrique de raison $2$. ».`,
    r`**Étape 1 — Utiliser la formule entre deux rangs.**
Pour une suite géométrique, on a $u_n=u_pq^{n-p}$. Avec $p=1$ et $n=3$, on obtient $u_3=u_1q^{3-1}$.

**Étape 2 — Calculer.**
Ici $u_1=3$ et $q=4$, donc
$$u_3=3\times 4^2=3\times 16=48.$$

**Étape 3 — Vérifier.**
On peut calculer $u_2=3\times 4=12$, puis $u_3=12\times 4=48$. On retrouve bien le même résultat en multipliant deux fois par la raison.

> **Conclusion.** On a $u_3=\boxed{48}$.`,
    r`**Étape 1 — Rappeler le critère de variation.**
Pour une suite géométrique de premier terme $u_0>0$ : si $q>1$, elle est croissante ; si $q=1$, elle est constante ; si $0<q<1$, elle est décroissante.

**Étape 2 — Appliquer avec $q=\frac{1}{2}$.**
Ici $0<q=\frac{1}{2}<1$. On peut vérifier sur les premiers termes : $u_0=4$, $u_1=2$, $u_2=1$, $u_3=\frac{1}{2}$ : les termes diminuent.

**Étape 3 — Conclure.**
La suite est strictement décroissante. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « décroissante ».`,
    r`**Étape 1 — Identifier le premier terme et la raison.**
Ici $u_0=3$ et $q=2\ne 1$. La somme de $k=0$ à $n=4$ comporte $n+1=5$ termes et vaut $u_0\frac{1-q^{n+1}}{1-q}$.

**Étape 2 — Appliquer la formule.**
On obtient
$$S=3\times\frac{1-2^5}{1-2}=3\times\frac{1-32}{-1}=3\times 31=93.$$

**Étape 3 — Vérifier terme à terme.**
Les termes sont $3$, $6$, $12$, $24$ et $48$. Leur somme vaut $3+6+12+24+48=93$, ce qui confirme le calcul.

> **Conclusion.** La somme vaut $\boxed{93}$.`,
    r`**Étape 1 — Utiliser la relation de récurrence.**
Pour une suite géométrique de raison $q=1$, on a $u_{n+1}=q\,u_n=1\times u_n=u_n$ pour tout entier $n\ge 0$.

**Étape 2 — En déduire les termes.**
Ainsi $u_1=u_0$, puis $u_2=u_1=u_0$, et de proche en proche $u_{n+1}=u_n$ pour tout $n$ : tous les termes sont égaux au premier terme.

**Étape 3 — Conclure.**
La suite est constante (égale à $u_0>0$). L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître le cas $q=1$.**
La raison de la suite est $q=1$ : d'après le cours, la somme des termes du rang $p$ au rang $n$ vaut alors $(n-p+1)u_p$.

**Étape 2 — Compter les termes.**
De $k=0$ à $k=9$, il y a $9-0+1=10$ termes, tous égaux à $u_0=5$. On peut aussi écrire $\sum_{k=0}^{9}5=10\times 5$.

**Étape 3 — Conclure.**
La somme vaut $S=10\times 5=50$. Vérifier que la formule avec $q\ne 1$ ne s'applique pas ici, car elle aurait un dénominateur nul.

> **Conclusion.** La somme vaut $\boxed{50}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
A : pour $u_n=4\times 3^n$, le quotient vaut $\frac{u_{n+1}}{u_n}=3$ pour tout $n$ : la suite est géométrique de raison $3$. Vraie.
C : pour $u_n=-2\times 5^n$, le quotient vaut $5$ pour tout $n$ : la suite est géométrique de raison $5$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : si $u_0>0$ et $q<0$, les termes changent de signe à chaque rang : par exemple $u_0>0$ puis $u_1=qu_0<0$ puis $u_2=q^2u_0>0$. La suite alterne les signes et n'est pas monotone. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : avec $u_0>0$ et $q=\frac{1}{2}$, on a $0<q<1$, donc la suite est décroissante et non croissante. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite définie par $u_n=4\times 3^n$ est géométrique de raison $3$. », la proposition B : « Si $u_0>0$ et $q<0$, la suite géométrique $(u_n)$ n'est pas monotone. » et la proposition C : « La suite définie par $u_n=-2\times 5^n$ est géométrique de raison $5$. ».`,
    r`**Étape 1 — Appliquer la formule des carrés.**
La formule $\sum_{k=1}^{n} k^2=\frac{n(n+1)(2n+1)}{6}$ s'utilise avec $n=4$ pour la somme $1^2+2^2+3^2+4^2$.

**Étape 2 — Calculer.**
On obtient
$$S=\frac{4\times 5\times 9}{6}=\frac{180}{6}=30.$$

**Étape 3 — Vérifier directement.**
On a $1^2=1$, $2^2=4$, $3^2=9$ et $4^2=16$. Leur somme vaut $1+4+9+16=30$, ce qui confirme le résultat.

> **Conclusion.** La somme vaut $\boxed{30}$.`,
    r`**Étape 1 — Utiliser la formule des cubes.**
Pour tout entier $n\ge 1$, $\sum_{k=1}^{n} k^3=\left(\frac{n(n+1)}{2}\right)^2$. Ici $n=3$, donc
$$S=\left(\frac{3\times 4}{2}\right)^2=(6)^2=36.$$

**Étape 2 — Vérifier terme à terme.**
On a $1^3=1$, $2^3=8$ et $3^3=27$. La somme $1+8+27=36$ confirme le calcul.

**Étape 3 — Éliminer les autres propositions.**
$18$ est la moitié du résultat, $9$ est le carré de $3$, et $216=6^3$ est le cube de la somme $1+2+3$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $36$ ».`,
    r`**Étape 1 — Retenir la condition $q\ne 1$.**
Pour $q\ne 1$, la somme des puissances successives de $q$ de l'exposant $0$ à l'exposant $n$ vaut
$$\sum_{k=0}^{n} q^k=\frac{1-q^{n+1}}{1-q}.$$

**Étape 2 — Justifier par le produit.**
En multipliant $(1-q)\sum_{k=0}^{n}q^k$ et en développant, les termes s'annulent deux à deux et il reste $1-q^{n+1}$. Comme $q\ne 1$, on peut diviser par $1-q$.

**Étape 3 — Conclure.**
La formule est valable pour tout réel $q\ne 1$ et tout entier $n\ge 0$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître un télescopage.**
En posant $v_k=k^2$, le terme sommé est $v_{k+1}-v_k$ avec $p=1$ et $n=4$. La formule de télescopage donne $\sum_{k=1}^{4}(v_{k+1}-v_k)=v_5-v_1$.

**Étape 2 — Calculer les termes extrêmes.**
On a $v_5=5^2=25$ et $v_1=1^2=1$, donc
$$S=25-1=24.$$

**Étape 3 — Vérifier par le détail.**
Les termes sommés valent $(4-1)+(9-4)+(16-9)+(25-16)=3+5+7+9=24$. Les termes intermédiaires s'annulent bien.

> **Conclusion.** La somme vaut $\boxed{24}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Par linéarité, $\sum_{k=0}^{4}(2\times 3^k+5)=2\sum_{k=0}^{4}3^k+\sum_{k=0}^{4}5$. Or la somme de $5$ termes constants vaut $5\times 5$, donc l'égalité annoncée est vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : la somme de $3$ termes constants égaux à $c$, de $k=1$ à $k=3$, vaut $3c$. Vraie.
C : la somme de $u_k+v_k$ se sépare en somme des $u_k$ plus somme des $v_k$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : par linéarité, $\sum_{k=0}^{n}2u_k=2\sum_{k=0}^{n}u_k$, et non $2+\sum u_k$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{4}(2\times 3^k+5)=2\sum_{k=0}^{4}3^k+5\times 5$. », la proposition B : « Pour tout réel $c$, $\sum_{k=1}^{3} c=3c$. » et la proposition C : « $\sum_{k=0}^{n}(u_k+v_k)=\sum_{k=0}^{n}u_k+\sum_{k=0}^{n}v_k$. ».`,
    r`**Étape 1 — Repérer le premier terme de la somme.**
La somme va de $k=2$ à $k=5$, soit $5-2+1=4$ termes. Le premier terme sommé est $u_2=u_0q^2=2\times 3^2=18$.

**Étape 2 — Appliquer la formule.**
Pour $q\ne 1$, $\sum_{k=p}^{n}u_k=u_p\frac{1-q^{n-p+1}}{1-q}$. Ici
$$S=18\times\frac{1-3^4}{1-3}=18\times\frac{1-81}{-2}=18\times 40=720.$$

**Étape 3 — Vérifier par les termes.**
Les termes sont $18$, $54$, $162$ et $486$. Leur somme vaut $18+54+162+486=720$, ce qui confirme le résultat. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $720$ ».`,
    r`**Étape 1 — Appliquer la formule des cubes.**
Pour $n=4$, la formule donne
$$S=\sum_{k=1}^{4} k^3=\left(\frac{4\times 5}{2}\right)^2=10^2=100.$$

**Étape 2 — Vérifier directement.**
On a $1^3=1$, $2^3=8$, $3^3=27$ et $4^3=64$. La somme $1+8+27+64=100$ confirme le résultat.

**Étape 3 — Interpréter.**
La somme des cubes des $4$ premiers entiers est le carré de la somme $1+2+3+4=10$, ce qui illustre la formule du cours.

> **Conclusion.** La somme vaut $\boxed{100}$.`,
    r`**Étape 1 — Comparer $u_{n+1}$ et $u_n$.**
Pour une suite géométrique de raison $q$, on a $u_{n+1}=qu_n$. Si $u_0>0$ et $0<q<1$, alors $q^n>0$ pour tout $n$, donc $u_n=u_0q^n>0$.

**Étape 2 — Étudier la différence.**
On a $u_{n+1}-u_n=u_n(q-1)$. Or $u_n>0$ et $q-1<0$, donc $u_{n+1}-u_n<0$ pour tout $n$.

**Étape 3 — Conclure.**
Chaque terme est strictement inférieur au précédent : la suite est strictement décroissante. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Séparer la somme.**
Par linéarité, $S=\sum_{k=0}^{5}2^k+\sum_{k=0}^{5}3$. La première somme est géométrique de raison $2$ avec $6$ termes ; la seconde comporte $6$ termes constants égaux à $3$.

**Étape 2 — Calculer chaque partie.**
On a $\sum_{k=0}^{5}2^k=\frac{1-2^6}{1-2}=64-1=63$ et $\sum_{k=0}^{5}3=6\times 3=18$.

**Étape 3 — Additionner.**
On obtient $S=63+18=81$. Vérification : $(1+2+4+8+16+32)+6\times 3=63+18=81$.

> **Conclusion.** La somme vaut $\boxed{81}$.`,
    r`**Étape 1 — Reconnaître le télescopage.**
En posant $v_k=\frac{1}{k}$, le terme sommé est $v_{k+1}-v_k$. Pour $p=1$ et $n=10$, la formule donne
$$S=\sum_{k=1}^{10}\left(\frac{1}{k+1}-\frac{1}{k}\right)=v_{11}-v_1=\frac{1}{11}-1.$$

**Étape 2 — Calculer la différence.**
On a $\frac{1}{11}-1=\frac{1-11}{11}=-\frac{10}{11}$.

**Étape 3 — Vérifier sur les premiers termes.**
Les deux premiers termes valent $-\frac{1}{2}$ et $\frac{1}{6}$ ; les termes intermédiaires s'éliminent deux à deux et il reste bien $\frac{1}{11}-1$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{10}{11}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $u_n=2\times 3^{n-1}$, on a $u_1=2\times 3^0=2$ et $u_2=2\times 3^1=6$. La suite est géométrique de raison $3$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est la formule de la somme des puissances de $q$ pour $q\ne 1$ : $\sum_{k=0}^{n}q^k=\frac{1-q^{n+1}}{1-q}$. Vraie.
C : si $u_0>0$ et $q<0$, les termes alternent de signe, donc la suite n'est pas monotone. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la formule du cours est $\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2$, avec un exposant $2$ et non $3$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite définie pour $n\ge 1$ par $u_n=2\times 3^{n-1}$ vérifie $u_1=2$ et $u_2=6$. », la proposition B : « Pour $q\ne 1$, $\sum_{k=0}^{n} q^k=\frac{1-q^{n+1}}{1-q}$. » et la proposition C : « Si $u_0>0$ et $q<0$, la suite géométrique $(u_n)$ n'est pas monotone. ».`,
  ],
  "1re-suites-p11-s3": [
    r`**Étape 1 — Vérifier la croissance.**\nPour $u_n=3n+2$, on a $u_{n+1}-u_n=(3n+5)-(3n+2)=3>0$. La suite est donc strictement croissante.

**Étape 2 — Appliquer la propriété du cours.**\nUne suite croissante est minorée par son premier terme $u_0$. Ici, en remplaçant $n$ par $0$, on obtient $u_0=3\times 0+2=2$.

**Étape 3 — Vérifier la minoration.**\nPour tout $n\ge 0$, on a $3n\ge 0$, donc $u_n=3n+2\ge 2=u_0$. Le minorant annoncé est bien $2$.

> **Conclusion.** Le minorant $u_0$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Étudier la variation de la suite.**\nPour $u_n=5-2n$, on a $u_{n+1}-u_n=(5-2(n+1))-(5-2n)=-2<0$. La suite est donc strictement décroissante.

**Étape 2 — Utiliser la propriété du cours.**\nToute suite décroissante est majorée par son premier terme. Ici $u_0=5-2\times 0=5$, donc $u_n\le 5$ pour tout $n\in\mathbb N$.

**Étape 3 — Vérifier directement.**\nPour tout $n\ge 0$, on a $-2n\le 0$, donc $5-2n\le 5$. L'inégalité est bien vérifiée : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Analyser les suites polynomiales de degré impair ou pair.**\nPour $u_n=n^2$ et $u_n=n^3$, les termes deviennent aussi grands que l'on veut quand $n$ augmente : ces suites ne sont pas majorées. Pour $u_n=2n+1$, on a $2n+1\to+\infty$, donc pas de majorant non plus.

**Étape 2 — Étudier $u_n=-n^2+4$.**\nPour tout $n\ge 0$, on a $n^2\ge 0$, donc $-n^2\le 0$, puis $u_n=-n^2+4\le 4$. La suite est donc majorée par $4$.

**Étape 3 — Conclure.**\nLa suite $u_n=-n^2+4$ est la seule majorée parmi les quatre. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=-n^2+4$ ».`,
    r`**Étape 1 — Observer la décroissance de la suite.**\nPour $u_n=\frac{1}{n+1}$ et $n\ge 0$, le dénominateur $n+1$ est strictement croissant et positif, donc $u_n$ est strictement décroissant.

**Étape 2 — Comparer les termes à $u_0$.**\nLe plus grand terme est donc le premier : $u_0=\frac{1}{0+1}=1$. Pour tout $n\ge 0$, on a $n+1\ge 1$, d'où $\frac{1}{n+1}\le 1$.

**Étape 3 — Conclure.**\nLa valeur $1$ est un majorant et elle est atteinte au rang $n=0$ : c'est le maximum de la suite.

> **Conclusion.** Le maximum vaut $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition d'une suite bornée.**\nUne suite $(u_n)$ est bornée s'il existe deux réels $m$ et $M$ tels que $m\le u_n\le M$ pour tout $n$. Elle est dite majorée si un tel $M$ existe seul, et minorée si un tel $m$ existe seul.

**Étape 2 — Montrer l'équivalence avec la valeur absolue.**\nSi $m\le u_n\le M$ pour tout $n$, posons $K=\max(|m|,|M|)\ge 0$. Alors $-K\le m\le u_n\le M\le K$, donc $|u_n|\le K$. Réciproquement, si $|u_n|\le K$, alors $-K\le u_n\le K$.

**Étape 3 — Conclure.**\nLa caractérisation par l'existence de $K\ge 0$ avec $|u_n|\le K$ est la bonne. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe $K\ge 0$ tel que $|u_n|\le K$ pour tout $n$. ».`,
    r`**Étape 1 — Reconnaître une suite décroissante.**\nPour $u_n=4-n$, on a $u_{n+1}-u_n=(3-n)-(4-n)=-1<0$. La suite est strictement décroissante : chaque terme est plus petit que le précédent.

**Étape 2 — Utiliser le premier terme.**\nUne suite décroissante est majorée par son premier terme. Ici $u_0=4-0=4$, donc $u_n\le 4$ pour tout $n\in\mathbb N$.

**Étape 3 — Vérifier que c'est un maximum.**\nLa valeur $4$ est atteinte au rang $n=0$ et majore tous les termes : c'est donc le maximum de la suite.

> **Conclusion.** Le maximum vaut $\boxed{4}$.`,
    r`**Étape 1 — Traduire la croissance en inégalités.**\nSi $(u_n)$ est croissante, alors $u_{n+1}-u_n\ge 0$ pour tout $n$, c'est-à-dire $u_{n+1}\ge u_n$ pour tout $n$.

**Étape 2 — Descendre jusqu'au premier terme.**\nOn a $u_1\ge u_0$, puis $u_2\ge u_1\ge u_0$, et de proche en proche $u_n\ge u_0$ pour tout entier $n\ge 0$.

**Étape 3 — Conclure.**\nLe premier terme $u_0$ est donc un minorant de la suite : toute suite croissante est minorée par son premier terme. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la valeur absolue des termes.**\nPour $u_n=3(-1)^n$, on a $|u_n|=|3|\times|(-1)^n|=3\times 1=3$ pour tout $n\in\mathbb N$.

**Étape 2 — Montrer que $K=3$ convient.**\nOn a bien $|u_n|=3\le 3$ pour tout $n$. La suite est donc bornée et $K=3$ est un réel positif convenable.

**Étape 3 — Montrer que c'est le plus petit.**\nPour $n=0$, $u_0=3$, donc $|u_0|=3$. Tout réel $K<3$ ne vérifierait pas $|u_0|\le K$. Le plus petit $K$ possible est donc $3$.

> **Conclusion.** Le plus petit réel $K$ est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**\nPour $u_n=2n+1$ et $n\ge 0$, on a $2n\ge 0$, donc $u_n\ge 1$. La suite est minorée par $1$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : pour $u_n=-n+4$, on a $n\ge 0$, donc $-n\le 0$ et $u_n\le 4$. La suite est majorée par $4$. Vraie.\nC : pour $u_n=(-1)^n$, on a $|u_n|=1$ pour tout $n$, donc $|u_n|\le 1$ : la suite est bornée. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : pour $u_n=n^2$, les termes ne sont pas majorés, car $n^2$ devient plus grand que tout réel fixé lorsque $n$ augmente. La suite n'est pas bornée. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite définie par $u_n=2n+1$ est minorée par $1$. », la proposition B : « La suite définie par $u_n=-n+4$ est majorée par $4$. » et la proposition C : « La suite définie par $u_n=(-1)^n$ est bornée. ».`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**\nPour $u_n=n^2-4n+3$, on reconnaît le début du carré $(n-2)^2=n^2-4n+4$. Ainsi\n$$u_n=(n-2)^2-1.$$

**Étape 2 — Utiliser le signe du carré.**\nPour tout $n\in\mathbb N$, $(n-2)^2\ge 0$, donc $u_n\ge -1$, avec égalité lorsque $n=2$.

**Étape 3 — Conclure.**\nLa valeur $-1$ est un minorant et elle est atteinte au rang $n=2$ : c'est le minimum de la suite. On vérifie que $u_2=4-8+3=-1$.

> **Conclusion.** Le minimum vaut $\boxed{-1}$.`,
    r`**Étape 1 — Analyser $u_n=4-3n$ et $u_n=1-n^2$.**\nPour $u_n=4-3n$, on a $u_n\le 4$ pour tout $n\ge 0$ : la suite est majorée. Pour $u_n=1-n^2$, on a $n^2\ge 0$, donc $u_n\le 1$ : la suite est aussi majorée.

**Étape 2 — Analyser $u_n=-2^n$.**\nPour tout $n\ge 0$, $2^n>0$, donc $-2^n<0$ et en particulier $-2^n\le 0$ : la suite est majorée par $0$.

**Étape 3 — Montrer que $u_n=n^3-n$ n'est pas majorée.**\nPour $n\ge 2$, on a $n^3-n=n(n^2-1)\ge n\times\frac{n^2}{2}=\frac{n^3}{2}$, qui tend vers $+\infty$ quand $n$ augmente. Aucun réel ne majore cette suite. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $u_n=n^3-n$ ».`,
    r`**Étape 1 — Sens direct.**\nSi $(u_n)$ est bornée, il existe des réels $m$ et $M$ tels que $m\le u_n\le M$ pour tout $n$. Posons $K=\max(|m|,|M|)$. Alors $K\ge 0$ et $-K\le m\le u_n\le M\le K$, donc $|u_n|\le K$.

**Étape 2 — Sens réciproque.**\nSi $|u_n|\le K$ pour tout $n$ avec $K\ge 0$, alors $-K\le u_n\le K$ pour tout $n$. La suite est donc encadrée par $-K$ et $K$ : elle est bornée.

**Étape 3 — Conclure.**\nL'équivalence entre être bornée et l'existence d'un réel $K\ge 0$ tel que $|u_n|\le K$ pour tout $n$ est démontrée. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier le cas des rangs pairs.**\nSi $n$ est pair, $(-1)^n=1$, donc $u_n=1+\frac{1}{n}$. Pour les rangs pairs $n=2,4,6,\ldots$, la valeur $1+\frac{1}{n}$ est plus grande que $1$ et diminue quand $n$ augmente. Le plus grand terme pair est donc obtenu pour $n=2$ : $u_2=1+\frac{1}{2}=\frac{3}{2}$.

**Étape 2 — Étudier le cas des rangs impairs.**\nSi $n$ est impair, $(-1)^n=-1$, donc $u_n=1-\frac{1}{n}<1$. Ces termes sont tous strictement inférieurs à $1$, donc à $\frac{3}{2}$.

**Étape 3 — Conclure.**\nLe maximum de la suite est donc atteint pour $n=2$ et vaut $\frac{3}{2}=1.5$.

> **Conclusion.** Le maximum vaut $\boxed{1.5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**\nA : pour $n\ge 1$, $n\ge 1$, donc en passant à l'inverse $\frac{1}{n}\le 1$. La suite est majorée par $1$. Vraie.\nB : pour $n\ge 1$, $\frac{1}{n}>0$, donc $\frac{1}{n}\ge 0$. La suite est minorée par $0$. Vraie.

**Étape 2 — Vérifier la proposition C.**\nC : le majorant $1$ est atteint au rang $n=1$, car $u_1=\frac{1}{1}=1$. C'est donc le maximum. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : $\frac{1}{n}$ n'est jamais nul pour $n\ge 1$, donc la valeur $0$ n'est jamais atteinte. La suite n'a pas de minimum : $0$ est seulement un minorant (et même le plus grand). Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite est majorée par $1$. », la proposition B : « La suite est minorée par $0$. » et la proposition C : « Le maximum de la suite est $1$, atteint pour $n=1$. ».`,
    r`**Étape 1 — Distinguer majorant et maximum.**\nDire que $M$ majore $(u_n)$ signifie seulement que $u_n\le M$ pour tout $n$. Dire que $M$ est le maximum signifie en plus que la valeur $M$ est atteinte par un terme de la suite.

**Étape 2 — Donner un exemple où $M$ n'est pas atteint.**\nConsidérons $u_n=1-\frac{1}{n+1}$ pour $n\in\mathbb N$. Pour tout $n\ge 0$, $\frac{1}{n+1}>0$, donc $u_n<1$ : la suite est majorée par $M=1$. Pourtant aucun terme ne vaut $1$, car $1-u_n=\frac{1}{n+1}\ne 0$. La suite est croissante et n'a pas de maximum.

**Étape 3 — Conclure.**\nUn majorant n'est pas nécessairement atteint : $M$ n'est pas forcément le maximum. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $M$ peut ne pas être atteint, et la suite peut alors n'avoir pas de maximum. ».`,
    r`**Étape 1 — Utiliser le signe du carré.**\nPour $u_n=(n-3)^2$ et $n\in\mathbb N$, le carré d'un réel est toujours positif ou nul : $(n-3)^2\ge 0$ pour tout $n$.

**Étape 2 — Vérifier que la valeur est atteinte.**\nL'égalité $(n-3)^2=0$ équivaut à $n-3=0$, soit $n=3$, qui est bien un entier naturel. On a donc $u_3=0$.

**Étape 3 — Conclure.**\nLa valeur $0$ est un minorant de la suite et elle est atteinte au rang $n=3$ : c'est le minimum de la suite.

> **Conclusion.** Le minimum vaut $\boxed{0}$.`,
    r`**Étape 1 — Sens direct.**\nSi $M$ est le maximum de $(u_n)$, alors par définition $M$ est un majorant : $u_n\le M$ pour tout $n$. De plus, le maximum est une valeur atteinte, donc il existe un rang $n$ tel que $u_n=M$.

**Étape 2 — Sens réciproque.**\nSupposons que $M$ soit un majorant de la suite et qu'il existe un rang $n_0$ tel que $u_{n_0}=M$. Alors pour tout $n$, $u_n\le M$, et $M$ est une valeur de la suite : c'est donc son maximum.

**Étape 3 — Conclure.**\nLes deux conditions « majorant » et « atteint » caractérisent le maximum. L'équivalence est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**\nPour $u_n=n^2-6n+8$, on remarque que $(n-3)^2=n^2-6n+9$. Ainsi\n$$u_n=(n-3)^2-1.$$

**Étape 2 — Montrer la minoration.**\nPour tout $n\in\mathbb N$, $(n-3)^2\ge 0$, donc $u_n\ge -1$. La valeur $-1$ est un minorant de la suite.

**Étape 3 — Vérifier qu'il est atteint.**\nPour $n=3$, on a $u_3=(3-3)^2-1=-1$. Le minorant $-1$ est donc atteint au rang $n=3$ : c'est le minimum de la suite.

> **Conclusion.** Le minimum vaut $\boxed{-1}$.`,
    r`**Étape 1 — Étudier la croissance.**\nPour $u_n=\frac{n}{n+1}$ et $n\ge 0$,\n$$u_{n+1}-u_n=\frac{n+1}{n+2}-\frac{n}{n+1}=\frac{(n+1)^2-n(n+2)}{(n+1)(n+2)}=\frac{1}{(n+1)(n+2)}.$$\nCe quotient est strictement positif pour tout $n\ge 0$ : la suite est strictement croissante.

**Étape 2 — Montrer qu'elle est majorée par $1$.**\nPour tout $n\ge 0$, $n<n+1$, donc en divisant par $n+1>0$, $\frac{n}{n+1}<1$. La suite est majorée par $1$. Mais $1$ n'est jamais atteint, car $u_n=1$ équivaut à $n=n+1$, ce qui est impossible.

**Étape 3 — Conclure.**\nLa suite est croissante, majorée par $1$ sans que ce majorant soit atteint : elle n'a pas de maximum. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $(u_n)$ est croissante et majorée par $1$, mais le maximum n'est pas atteint. ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**\nA : si $(u_n)$ est croissante, alors $u_{n+1}\ge u_n$ pour tout $n$, donc par récurrence $u_n\ge u_0$ pour tout $n$ : la suite est minorée par $u_0$. Vraie.\nB : si $(u_n)$ est décroissante, alors $u_{n+1}\le u_n$ pour tout $n$, donc $u_n\le u_0$ pour tout $n$ : la suite est majorée par $u_0$. Vraie.

**Étape 2 — Vérifier la proposition C.**\nC : pour $u_n=(-1)^n$, on a $|u_n|=1$ pour tout $n$, donc $|u_n|\le 1$ : la suite est bornée (elle alterne entre $1$ et $-1$). Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : la suite $u_n=\frac{1}{n}$ pour $n\ge 1$ est bornée ($0<\frac{1}{n}\le 1$) mais n'a pas de minimum, car la valeur $0$ n'est jamais atteinte. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toute suite croissante est minorée par son premier terme. », la proposition B : « Toute suite décroissante est majorée par son premier terme. » et la proposition C : « La suite définie par $u_n=(-1)^n$ est bornée. ».`,
  ],
  "1re-suites-p11-s5": [
    r`**Étape 1 — Rappeler la formule d'une hausse.**\nAugmenter une quantité de $t\%$ revient à la multiplier par le coefficient $1+\frac{t}{100}$.

**Étape 2 — Remplacer $t$ par $15$.**\nOn obtient $1+\frac{15}{100}=1+0,15=1,15$.

**Étape 3 — Vérifier sur un exemple.**\nUn prix de $100$ euros augmenté de $15\%$ augmente de $15$ euros et passe à $115$ euros, ce qui correspond bien à $100\times 1,15=115$.

> **Conclusion.** Le coefficient vaut $\boxed{1.15}$.`,
    r`**Étape 1 — Appliquer la formule d'une baisse.**\nDiminuer une quantité de $t\%$ revient à la multiplier par $1-\frac{t}{100}$.

**Étape 2 — Calculer pour $t=20$.**\nOn obtient $1-\frac{20}{100}=1-0,20=0,80$.

**Étape 3 — Vérifier sur un exemple.**\nUn article de $100$ euros baisse de $20$ euros et coûte $80$ euros après la baisse, soit $100\times 0,8=80$. Le coefficient $0,8$ est correct : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier s'il s'agit d'une hausse ou d'une baisse.**\nUne hausse de $t\%$ se traduit par le coefficient $1+\frac{t}{100}$. Ici $t=5$.

**Étape 2 — Calculer le coefficient.**\nOn obtient $1+\frac{5}{100}=1+0,05=1,05$.

**Étape 3 — Éliminer les autres propositions.**\n$0,95$ correspond à une baisse de $5\%$, $5$ est le pourcentage lui-même et $1,5$ correspondrait à une hausse de $50\%$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1,05$ ».`,
    r`**Étape 1 — Utiliser la formule des intérêts composés.**\nPour un capital $C_0$ placé au taux $t\%$ par an, on a $C_n=C_0\left(1+\frac{t}{100}\right)^n$.

**Étape 2 — Remplacer par les valeurs.**\nIci $C_0=1\,000$, $t=10$ et $n=1$, donc\n$$C_1=1\,000\times\left(1+\frac{10}{100}\right)^1=1\,000\times 1,1=1\,100.$$

**Étape 3 — Vérifier.**\nLes intérêts de la première année valent $10\%$ de $1\,000$, soit $100$ euros. Le capital devient donc $1\,000+100=1\,100$ euros.

> **Conclusion.** On a $C_1=\boxed{1100}$.`,
    r`**Étape 1 — Comparer avec les définitions.**\nUne suite est arithmétique si $u_{n+1}=u_n+r$ et géométrique si $u_{n+1}=q\,u_n$. Ici l'expression $u_{n+1}=0,5u_n+3$ comporte à la fois un coefficient multiplicatif $0,5$ et un terme constant $3$.

**Étape 2 — Reconnaître la forme $u_{n+1}=au_n+b$.**\nLa relation s'écrit $u_{n+1}=au_n+b$ avec $a=0,5\ne 1$ et $b=3$ : c'est la forme d'une suite arithmético-géométrique.

**Étape 3 — Conclure.**\nCe n'est ni une suite arithmétique (la différence n'est pas constante) ni une suite géométrique (le quotient ne l'est pas). Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « arithmético-géométrique ».`,
    r`**Étape 1 — Traduire la hausse par un coefficient.**\nUne hausse de $25\%$ correspond au coefficient $1+\frac{25}{100}=1,25$.

**Étape 2 — Calculer le nouveau prix.**\nLe prix initial est $80$ euros, donc le prix après hausse vaut\n$$80\times 1,25=100.$$

**Étape 3 — Vérifier l'augmentation.**\nLa hausse vaut $25\%$ de $80$, soit $0,25\times 80=20$ euros. Le nouveau prix est $80+20=100$ euros, ce qui confirme le résultat.

> **Conclusion.** Le nouveau prix est $\boxed{100}$.`,
    r`**Étape 1 — Identifier le premier terme et la raison.**\nLa relation $C_n=C_0\left(1+\frac{t}{100}\right)^n$ s'écrit $C_n=C_0 q^n$ avec $q=1+\frac{t}{100}$. C'est la forme d'une suite géométrique de premier terme $C_0$ et de raison $q$.

**Étape 2 — Vérifier le quotient.**\nPour tout $n$, $C_{n+1}=C_0q^{n+1}=q\times C_0q^n=q\,C_n$. Le quotient $\frac{C_{n+1}}{C_n}$ est donc constant et vaut $1+\frac{t}{100}$ (car $C_0>0$).

**Étape 3 — Conclure.**\nLa suite des capitaux est géométrique de raison $1+\frac{t}{100}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**\nLa relation $u_{n+1}=0,5u_n+3$ est de la forme $u_{n+1}=au_n+b$ avec $a=0,5$ et $b=3$. Comme $a\ne 1$, le point fixe est donné par $\ell=\frac{b}{1-a}$.

**Étape 2 — Calculer.**\nOn obtient\n$$\ell=\frac{3}{1-0,5}=\frac{3}{0,5}=6.$$

**Étape 3 — Vérifier.**\nUn point fixe $\ell$ vérifie $\ell=a\ell+b$. Ici $0,5\times 6+3=3+3=6=\ell$ : la valeur $6$ convient bien.

> **Conclusion.** Le point fixe vaut $\ell=\boxed{6}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**\nA : une hausse de $12\%$ donne $1+\frac{12}{100}=1,12$. Vraie.\nB : une baisse de $8\%$ donne $1-\frac{8}{100}=0,92$. Vraie.\nC : une baisse de $30\%$ donne $1-\frac{30}{100}=0,70$. Vraie.

**Étape 2 — Analyser la proposition D.**\nD : une baisse de $50\%$ correspond à $1-\frac{50}{100}=0,5$, et non à $2$. Le coefficient $2$ correspondrait à une hausse de $100\%$. Fausse.

**Étape 3 — Conclure.**\nLes correspondances correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une hausse de $12\%$ correspond à $1,12$. », la proposition B : « Une baisse de $8\%$ correspond à $0,92$. » et la proposition C : « Une baisse de $30\%$ correspond à $0,70$. ».`,
    r`**Étape 1 — Écrire la relation au rang $0$.**\nLa suite vérifie $u_{n+1}=0,5u_n+3$ pour tout $n\ge 0$. En prenant $n=0$, on obtient $u_1=0,5u_0+3$.

**Étape 2 — Remplacer $u_0$ par $2$.**\nOn a donc\n$$u_1=0,5\times 2+3=1+3=4.$$

**Étape 3 — Conclure.**\nLe calcul donne $u_1=4$. On peut vérifier que cette valeur est cohérente avec la forme explicite $u_n=6+(u_0-6)\times 0,5^n$ : $u_1=6+(2-6)\times 0,5=6-2=4$.

> **Conclusion.** On a $u_1=\boxed{4}$.`,
    r`**Étape 1 — Rappeler la formule explicite.**\nPour $u_{n+1}=au_n+b$ avec $a\ne 1$, le point fixe est $\ell=\frac{b}{1-a}$ et la forme explicite est $u_n=\ell+(u_0-\ell)a^n$.

**Étape 2 — Remplacer les paramètres.**\nIci $a=0,5$, $b=3$, donc $\ell=6$. On obtient\n$$u_n=6+(u_0-6)\times 0,5^n.$$

**Étape 3 — Éliminer les autres propositions.**\nLa proposition A utilise $u_0+6$ au lieu de $u_0-6$ ; la proposition B utilise la raison $2^n$ au lieu de $0,5^n$ ; la proposition D utilise $\ell=3$ à tort. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=6+(u_0-6)\times 0,5^n$ ».`,
    r`**Étape 1 — Se placer dans le cas $|q|<1$.**\nSi $-1<q<1$, alors la suite géométrique $(q^n)$ a des termes qui deviennent arbitrairement proches de $0$ lorsque $n$ augmente : c'est un résultat d'ouverture du cours.

**Étape 2 — Illustrer avec un exemple.**\nPour $q=0,5$, les termes successifs sont $1$, $0,5$, $0,25$, $0,125$, etc., et se rapprochent de $0$. Pour $q=-0,5$, les termes alternent de signe mais tendent encore vers $0$.

**Étape 3 — Conclure.**\nSous la condition $|q|<1$, on a bien $q^n\to 0$ quand $n\to+\infty$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule des intérêts composés.**\nOn a $C_n=C_0\left(1+\frac{t}{100}\right)^n$ avec $C_0=2\,000$, $t=5$ et $n=2$.

**Étape 2 — Calculer.**\nOn obtient\n$$C_2=2\,000\times\left(1+\frac{5}{100}\right)^2=2\,000\times 1,05^2.$$\nOr $1,05^2=1,1025$, donc $C_2=2\,000\times 1,1025=2\,205$.

**Étape 3 — Vérifier année par année.**\nAprès un an, $C_1=2\,000\times 1,05=2\,100$. Après deux ans, $C_2=2\,100\times 1,05=2\,205$. Les intérêts de la deuxième année portent aussi sur les intérêts de la première.

> **Conclusion.** On a $C_2=\boxed{2205}$.`,
    r`**Étape 1 — Vérifier la proposition A.**\nPour $u_{n+1}=0,9u_n+2$, on a $a=0,9$ et $b=2$, donc $\ell=\frac{b}{1-a}=\frac{2}{1-0,9}=\frac{2}{0,1}=20$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : la forme explicite donne $u_n=\ell+(u_0-\ell)a^n=20+(1-20)\times 0,9^n=20-19\times 0,9^n$. Vraie.\nC : au rang $1$, $u_1=0,9\times 1+2=2,9$. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : on a $u_0=1$ et $u_1=2,9>1$, donc la suite augmente au moins au départ. Comme $u_n=20-19\times 0,9^n$ et que $0,9^n$ diminue, $u_n$ augmente vers $20$ : la suite est croissante, pas décroissante. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point fixe associé vérifie $\ell=20$. », la proposition B : « Pour tout $n\in\mathbb N$, $u_n=20-19\times 0,9^n$. » et la proposition C : « $u_1=2,9$. ».`,
    r`**Étape 1 — Identifier la raison.**\nLa suite $u_n=3\times 0,5^n$ est géométrique de raison $q=0,5$ et de premier terme $u_0=3$.

**Étape 2 — Utiliser la convergence des puissances.**\nComme $|q|=0,5<1$, on sait que $q^n\to 0$ lorsque $n\to+\infty$. En multipliant par $3$, on obtient $3\times 0,5^n\to 0$.

**Étape 3 — Éliminer les autres propositions.**\nLa suite est décroissante et positive, elle ne tend ni vers $3$ ni vers $+\infty$, et certainement pas vers $-\infty$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « elle tend vers $0$ ».`,
    r`**Étape 1 — Traduire la hausse de $20\%$.**\nUne hausse de $20\%$ correspond au coefficient $1+\frac{20}{100}=1,2$. Après cette hausse, le prix est $100\times 1,2=120$ euros.

**Étape 2 — Traduire la baisse de $20\%$.**\nUne baisse de $20\%$ correspond au coefficient $1-\frac{20}{100}=0,8$. Le prix final vaut donc\n$$120\times 0,8=96.$$

**Étape 3 — Interpréter.**\nLe coefficient global est $1,2\times 0,8=0,96$, inférieur à $1$ : le prix a globalement baissé de $4\%$ et vaut $96$ euros, et non $100$ euros.

> **Conclusion.** Le prix final est $\boxed{96}$.`,
    r`**Étape 1 — Énoncer le théorème.**\nLe cours indique que toute suite croissante et majorée est convergente. C'est le théorème de convergence monotone (admis en ouverture).

**Étape 2 — Expliquer l'idée.**\nLes termes de la suite augmentent sans dépasser le majorant $M$. Ils se rapprochent donc d'une limite finie qui est au plus égale à $M$, sans pouvoir partir vers $+\infty$.

**Étape 3 — Conclure.**\nL'affirmation « toute suite croissante et majorée converge » est exactement ce théorème. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $u_1$.**\nLa suite vérifie $u_0=2$ et $u_{n+1}=0,5u_n+3$. Pour $n=0$ : $u_1=0,5\times 2+3=1+3=4$.

**Étape 2 — Calculer $u_2$.**\nEn prenant $n=1$ : $u_2=0,5u_1+3=0,5\times 4+3=2+3=5$.

**Étape 3 — Vérifier par la forme explicite.**\nOn a $u_n=6+(2-6)\times 0,5^n=6-4\times 0,5^n$. Pour $n=2$ : $u_2=6-4\times 0,25=6-1=5$, ce qui confirme le calcul direct. La suite est croissante et tend vers le point fixe $\ell=6$ sans jamais l'atteindre.

> **Conclusion.** On a $u_2=\boxed{5}$.`,
    r`**Étape 1 — Rappeler le comportement de $q^n$.**\nSi $|q|<1$, alors $q^n\to 0$. Si $q>1$, alors $q^n\to+\infty$. Si $q=-1$ ou $|q|>1$ avec $q<0$, la suite $q^n$ n'a pas de limite.

**Étape 2 — Analyser chaque proposition.**\nA : $q=0,9$, donc $|q|<1$ et $0,9^n\to 0$. B : $q=-0,5$, donc $|q|<1$ et $(-0,5)^n\to 0$. C : $q=0,99$, donc $0,99^n\to 0$. D : $q=1,05>1$, donc $1,05^n\to+\infty$.

**Étape 3 — Conclure.**\nSeule la suite $u_n=1,05^n$ diverge vers $+\infty$. La proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $u_n=1,05^n$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**\nUne hausse de $20\%$ suivie d'une baisse de $20\%$ correspond au coefficient global $1,2\times 0,8=0,96$. Un prix de $100$ euros devient donc $96$ euros, et non $100$ euros. Fausse.

**Étape 2 — Vérifier les propositions B et C.**\nB : la suite $C_n=C_0q^n$ avec $q=1+\frac{t}{100}>1$ et $C_0>0$ est géométrique de raison $q>1$ et de premier terme positif : elle est strictement croissante. Vraie.\nC : pour $u_{n+1}=au_n+b$ avec $a\ne 1$, le point fixe vérifie $\ell=a\ell+b$, donc $\ell(1-a)=b$ et $\ell=\frac{b}{1-a}$. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : c'est le résultat d'ouverture sur les puissances : si $|q|<1$, alors $q^n\to 0$ quand $n\to+\infty$. Vraie. Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour $C_0>0$ et $t>0$, la suite $C_n=C_0\left(1+\frac{t}{100}\right)^n$ est croissante. », la proposition C : « Pour $u_{n+1}=au_n+b$ avec $a\ne 1$, le point fixe est $\ell=\frac{b}{1-a}$. » et la proposition D : « Si $|q|<1$, alors $q^n$ tend vers $0$ quand $n$ tend vers $+\infty$. ».`,
  ],
};
