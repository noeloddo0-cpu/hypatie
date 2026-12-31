import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-sommes-va (Sommes de variables aléatoires). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-probabilites-p3-s5": [
    { title: r`Définition de l'espérance`, prompt: r`Si une variable aléatoire $X$ prend les valeurs $x_1,\dots,x_r$, son espérance est :`, type: "qcm", options: [r`$E(X)=\sum_{i=1}^{r} P(X=x_i)$`, r`$E(X)=\sum_{i=1}^{r} x_i\,P(X=x_i)$`, r`$E(X)=\sum_{i=1}^{r} x_i^2\,P(X=x_i)$`, r`$E(X)=\dfrac{1}{r}\sum_{i=1}^{r} x_i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance d'une variable à trois valeurs`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$ et $2$ avec $P(X=0)=0{,}2$, $P(X=1)=0{,}5$ et $P(X=2)=0{,}3$. Déterminer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.1 }, difficulty: 1 },
    { title: r`Somme des probabilités d'une loi`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$ prenant les valeurs $x_1,\dots,x_r$, on a $\sum_{i=1}^{r} P(X=x_i)=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Espérance d'une loi donnée`, prompt: r`Une variable aléatoire $X$ vérifie $P(X=1)=0{,}3$, $P(X=2)=0{,}2$ et $P(X=3)=0{,}5$. Déterminer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 2.2 }, difficulty: 1 },
    { title: r`Définitions autour d'une variable`, prompt: r`Parmi les affirmations suivantes sur une variable aléatoire $X$, lesquelles sont vraies ?`, type: "multi", options: [r`$E(X)$ est la moyenne pondérée des valeurs de $X$ par leurs probabilités.`, r`$V(X)=E\big((X-E(X))^2\big)$ est un nombre positif ou nul.`, r`L'écart type vérifie $\sigma(X)=\sqrt{V(X)}$.`, r`La variance $V(X)$ peut être strictement négative.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Espérance d'une variable à trois valeurs`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$ et $2$ avec $P(X=0)=0{,}1$, $P(X=1)=0{,}3$ et $P(X=2)=0{,}6$. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$1$`, r`$1{,}2$`, r`$1{,}5$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance par la définition`, prompt: r`Une variable aléatoire $X$ prend les valeurs $1$ et $3$ avec $P(X=1)=0{,}2$ et $P(X=3)=0{,}8$. Déterminer $V(X)$ par la définition $V(X)=E\big((X-E(X))^2\big)$.`, type: "numeric", answer: { type: "numeric", value: 0.64 }, difficulty: 2 },
    { title: r`Signe de la variance`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $V(X)\ge0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Espérance d'une variable à trois valeurs`, prompt: r`Une variable aléatoire $X$ vérifie $P(X=0)=0{,}2$, $P(X=1)=0{,}3$ et $P(X=2)=0{,}5$. Déterminer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.3 }, difficulty: 3 },
    { title: r`Espérance, variance et écart type`, prompt: r`Une variable aléatoire $X$ prend les valeurs $-1$, $0$ et $1$ avec $P(X=-1)=0{,}2$, $P(X=0)=0{,}5$ et $P(X=1)=0{,}3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=0{,}1$`, r`$V(X)=0{,}49$`, r`$\sigma(X)=0{,}7$`, r`$V(X)=0{,}7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Espérance d'une variable à quatre valeurs`, prompt: r`Une variable aléatoire $X$ vérifie $P(X=1)=0{,}1$, $P(X=2)=0{,}2$, $P(X=3)=0{,}3$ et $P(X=4)=0{,}4$. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$2{,}5$`, r`$2{,}8$`, r`$3{,}2$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Espérance d'une variable à quatre valeurs`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$, $2$ et $3$ avec $P(X=0)=0{,}1$, $P(X=1)=0{,}2$, $P(X=2)=0{,}3$ et $P(X=3)=0{,}4$. Déterminer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Lien entre écart type et variance`, prompt: r`Vrai ou faux : l'écart type d'une variable aléatoire $X$ est défini par $\sigma(X)=\sqrt{V(X)}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Variance d'une variable centrée`, prompt: r`Une variable aléatoire $X$ prend les valeurs $-2$, $0$ et $2$ avec $P(X=-2)=0{,}25$, $P(X=0)=0{,}5$ et $P(X=2)=0{,}25$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Calculs complets sur une loi`, prompt: r`Une variable aléatoire $X$ vérifie $P(X=0)=0{,}4$, $P(X=1)=0{,}1$ et $P(X=2)=0{,}5$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=1{,}1$`, r`$E(X^2)=2{,}1$`, r`$V(X)=0{,}89$`, r`$\sigma(X)=0{,}89$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Espérance d'un gain`, prompt: r`Un jeu rapporte $20$ euros avec la probabilité $0{,}1$ et fait perdre $5$ euros avec la probabilité $0{,}9$. Quelle est l'espérance du gain ?`, type: "qcm", options: [r`$-2{,}5$`, r`$2{,}5$`, r`$1{,}5$`, r`$-1{,}5$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Variance d'une variable à trois valeurs`, prompt: r`Une variable aléatoire $X$ prend les valeurs $-1$, $0$ et $1$ avec $P(X=-1)=0{,}3$, $P(X=0)=0{,}2$ et $P(X=1)=0{,}5$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 0.76 }, difficulty: 5 },
    { title: r`Espérance de signe constant`, prompt: r`Vrai ou faux : si une variable aléatoire $X$ prend uniquement des valeurs strictement positives, alors $E(X)>0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Loi, espérance et variance`, prompt: r`Une variable aléatoire $X$ prend les valeurs $1$, $2$ et $4$ avec $P(X=1)=0{,}2$, $P(X=2)=0{,}5$ et $P(X=4)=0{,}3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=2{,}4$`, r`$E(X^2)=7$`, r`$V(X)=1{,}24$`, r`$\sigma(X)=1{,}24$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Espérance d'un gain`, prompt: r`Un jeu rapporte $18$ euros avec la probabilité $\dfrac16$ et fait perdre $3$ euros avec la probabilité $\dfrac56$. Déterminer l'espérance du gain.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
  ],
  "tle-probabilites-p3-s6": [
    { title: r`Formule de Koenig`, prompt: r`Pour une variable aléatoire $X$, la formule de Koenig donne :`, type: "qcm", options: [r`$V(X)=E(X^2)+\big(E(X)\big)^2$`, r`$V(X)=E(X^2)-\big(E(X)\big)^2$`, r`$V(X)=\big(E(X^2)-E(X)\big)^2$`, r`$V(X)=\big(E(X)\big)^2-E(X^2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Variance à partir de $E(X)$ et $E(X^2)$`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=2$ et $E(X^2)=5$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Énoncé de la formule de Koenig`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $V(X)=E(X^2)-\big(E(X)\big)^2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Retrouver $E(X^2)$`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=3$ et $V(X)=4$. Déterminer $E(X^2)$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Propriétés de $E(X^2)$ et de la variance`, prompt: r`Parmi les affirmations suivantes sur une variable aléatoire $X$, lesquelles sont vraies ?`, type: "multi", options: [r`$V(X)=E(X^2)-\big(E(X)\big)^2$.`, r`$V(X)\ge0$.`, r`$E(X^2)\ge\big(E(X)\big)^2$.`, r`$V(X)=E(X^2)+\big(E(X)\big)^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Appliquer Koenig`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=1{,}5$ et $E(X^2)=3{,}25$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$0{,}5$`, r`$1{,}75$`, r`$1$`, r`$2{,}25$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Retrouver $E(X^2)$ par Koenig`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=4$ et $V(X)=7$. Déterminer $E(X^2)$.`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 2 },
    { title: r`Égalité $E(X^2)=(E(X))^2$ ?`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $E(X^2)=\big(E(X)\big)^2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Variance d'une loi à trois valeurs`, prompt: r`Une variable aléatoire $X$ vérifie $P(X=0)=0{,}2$, $P(X=1)=0{,}3$ et $P(X=2)=0{,}5$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 0.61 }, difficulty: 3 },
    { title: r`Variance et écart type`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=2$ et $E(X^2)=5$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(X)=1$`, r`$\sigma(X)=1$`, r`$E(X^2)\ge\big(E(X)\big)^2$`, r`$V(X)=5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variance par Koenig`, prompt: r`Une variable aléatoire $X$ vérifie $P(X=1)=0{,}2$, $P(X=2)=0{,}5$ et $P(X=4)=0{,}3$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$1$`, r`$2{,}4$`, r`$7$`, r`$1{,}24$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Variance à partir des moments`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=1{,}2$ et $E(X^2)=2{,}44$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Formule réarrangée`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $E(X^2)=\big(E(X)\big)^2+V(X)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Variance d'une loi à trois valeurs`, prompt: r`Une variable aléatoire $X$ vérifie $P(X=0)=0{,}1$, $P(X=2)=0{,}3$ et $P(X=4)=0{,}6$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.8 }, difficulty: 4 },
    { title: r`Calculs de moments et de variance`, prompt: r`Une variable aléatoire $X$ vérifie $P(X=1)=0{,}4$ et $P(X=3)=0{,}6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=2{,}2$`, r`$E(X^2)=5{,}8$`, r`$V(X)=0{,}96$`, r`$\sigma(X)=0{,}96$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Écart type par Koenig`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=2{,}5$ et $E(X^2)=7{,}25$. Que vaut l'écart type $\sigma(X)$ ?`, type: "qcm", options: [r`$1$`, r`$1{,}25$`, r`$0{,}25$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Variance d'une loi à trois valeurs`, prompt: r`Une variable aléatoire $X$ prend les valeurs $-2$, $1$ et $3$ avec $P(X=-2)=0{,}2$, $P(X=1)=0{,}5$ et $P(X=3)=0{,}3$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Inégalité des moments`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $E(X^2)\ge\big(E(X)\big)^2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Variance et écart type`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=4$ et $E(X^2)=20$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(X)=4$`, r`$\sigma(X)=2$`, r`$E(X^2)-\big(E(X)\big)^2=4$`, r`$V(X)=20$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Variance d'une loi à trois valeurs`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $2$ et $5$ avec $P(X=0)=0{,}2$, $P(X=2)=0{,}3$ et $P(X=5)=0{,}5$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 4.09 }, difficulty: 6 },
  ],
  "tle-probabilites-p3-s7": [
    { title: r`Espérance d'une transformation affine`, prompt: r`Pour une variable aléatoire $X$ et des réels $a$ et $b$, l'espérance $E(aX+b)$ vaut :`, type: "qcm", options: [r`$aE(X)$`, r`$aE(X)+b$`, r`$aE(X)-b$`, r`$E(X)+b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance d'une somme`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $E(X)=3$ et $E(Y)=4$. Déterminer $E(X+Y)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Linéarité de l'espérance`, prompt: r`Vrai ou faux : pour toutes variables aléatoires $X$ et $Y$, on a $E(X+Y)=E(X)+E(Y)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Appliquer $E(aX+b)$`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=2$. Déterminer $E(3X-1)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Propriétés d'une transformation affine`, prompt: r`Parmi les affirmations suivantes sur une variable aléatoire $X$ et des réels $a$ et $b$, lesquelles sont vraies ?`, type: "multi", options: [r`$E(aX+b)=aE(X)+b$`, r`$V(aX+b)=a^2V(X)$`, r`$\sigma(aX+b)=\lvert a\rvert\,\sigma(X)$`, r`$V(-X)=-V(X)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Espérance d'une transformation affine`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=4$. Que vaut $E(2X+3)$ ?`, type: "qcm", options: [r`$7$`, r`$8$`, r`$11$`, r`$14$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance d'une transformation affine`, prompt: r`Une variable aléatoire $X$ vérifie $V(X)=5$. Déterminer $V(3X-2)$.`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 2 },
    { title: r`Effet du signe sur la variance`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $V(-X)=V(X)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Espérance d'une somme`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $E(X)=1{,}5$ et $E(Y)=0{,}5$. Déterminer $E(X+Y)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Transformation affine complète`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=4$, $V(X)=2$ et $\sigma(X)=\sqrt2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(3X-1)=11$`, r`$V(3X-1)=18$`, r`$\sigma(3X-1)=3\sqrt2$`, r`$V(-X)=-2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variance après transformation`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=5$ et $V(X)=4$. On pose $Y=-2X+3$. Que vaut $V(Y)$ ?`, type: "qcm", options: [r`$-16$`, r`$8$`, r`$4$`, r`$16$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Écart type après transformation`, prompt: r`Une variable aléatoire $X$ vérifie $\sigma(X)=2$. On pose $Y=5X-1$. Déterminer $\sigma(Y)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Variance et coefficient $a$`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$ et tout réel $a$, on a $V(aX+b)=a^2V(X)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Espérance d'une combinaison linéaire`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $E(X)=2$ et $E(Y)=5$. Déterminer $E(2X+3Y)$.`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 4 },
    { title: r`Combinaisons linéaires`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $E(X)=2$ et $E(Y)=1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X+Y)=3$`, r`$E(X-Y)=1$`, r`$E(3X+2)=8$`, r`$E(2X-Y)=5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Espérance d'une transformation affine`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=3$. On pose $Y=-3X+2$. Que vaut $E(Y)$ ?`, type: "qcm", options: [r`$-7$`, r`$7$`, r`$-9$`, r`$11$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Écart type après transformation`, prompt: r`Une variable aléatoire $X$ vérifie $V(X)=2$. On pose $Y=-2X+5$. Déterminer $\sigma(Y)$, arrondi à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 2.83 }, difficulty: 5 },
    { title: r`Signe du coefficient $a$`, prompt: r`Vrai ou faux : si $a<0$, alors $\sigma(aX+b)=a\,\sigma(X)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Transformation affine et dispersion`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=2$ et $V(X)=5$. On pose $Y=-3X+4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(Y)=-2$`, r`$V(Y)=45$`, r`$\sigma(Y)=3\sqrt5$`, r`$V(Y)=-45$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Espérance d'une combinaison affine`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $E(X)=1{,}5$ et $E(Y)=-0{,}5$. Déterminer $E(2X-3Y+4)$.`, type: "numeric", answer: { type: "numeric", value: 8.5 }, difficulty: 6 },
  ],
  "tle-probabilites-p3-s8": [
    { title: r`Variance d'une somme de variables indépendantes`, prompt: r`Si deux variables aléatoires $X$ et $Y$ sont indépendantes, alors $V(X+Y)$ vaut :`, type: "qcm", options: [r`$V(X)\times V(Y)$`, r`$V(X)+V(Y)$`, r`$V(X)-V(Y)$`, r`$\sqrt{V(X)+V(Y)}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Variance de la somme`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $V(X)=3$ et $V(Y)=5$. Déterminer $V(X+Y)$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Additivité sans condition ?`, prompt: r`Vrai ou faux : pour toutes variables aléatoires $X$ et $Y$, on a $V(X+Y)=V(X)+V(Y)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Variance de la somme à partir des écarts types`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $\sigma(X)=2$ et $\sigma(Y)=3$. Déterminer $V(X+Y)$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Propriétés de deux variables indépendantes`, prompt: r`Parmi les affirmations suivantes sur deux variables aléatoires $X$ et $Y$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $P(X=x \text{ et } Y=y)=P(X=x)P(Y=y)$.`, r`Si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$.`, r`Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`, r`Si $X$ et $Y$ sont indépendantes, alors $E(X+Y)=E(X)E(Y)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Variance de la somme`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $V(X)=4$ et $V(Y)=6$. Que vaut $V(X+Y)$ ?`, type: "qcm", options: [r`$24$`, r`$2$`, r`$10$`, r`$46$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Espérance d'un produit`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $E(X)=2$ et $E(Y)=5$. Déterminer $E(XY)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Produit des espérances`, prompt: r`Vrai ou faux : pour toutes variables aléatoires $X$ et $Y$, on a $E(XY)=E(X)E(Y)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Variance de la somme`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $V(X)=2$ et $V(Y)=7$. Déterminer $V(X+Y)$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Espérances et variances`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $E(X)=3$, $E(Y)=4$, $V(X)=1$ et $V(Y)=2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X+Y)=7$`, r`$V(X+Y)=3$`, r`$E(XY)=12$`, r`$V(X+Y)=5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variance d'une combinaison linéaire`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $V(X)=5$ et $V(Y)=3$. Que vaut $V(2X-Y)$ ?`, type: "qcm", options: [r`$8$`, r`$2$`, r`$17$`, r`$23$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Variance d'une combinaison linéaire`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $V(X)=4$ et $V(Y)=5$. Déterminer $V(3X+2Y)$.`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 3 },
    { title: r`Espérance d'un produit`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Variance de la différence`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $V(X)=6$ et $V(Y)=4$. Déterminer $V(X-Y)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Combinaisons linéaires et variance`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $V(X)=2$ et $V(Y)=3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(X+Y)=5$`, r`$V(X-Y)=5$`, r`$V(2X+Y)=11$`, r`$V(2X+Y)=7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Contre-exemple à l'additivité`, prompt: r`Soit $X$ une variable de Bernoulli de paramètre $p=0{,}3$ et $Y=1-X$. Que vaut $V(X+Y)$ ?`, type: "qcm", options: [r`$0$`, r`$0{,}42$`, r`$0{,}21$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Écart type d'une somme`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $V(X)=3$ et $V(Y)=4$. Déterminer $\sigma(X+Y)$, arrondi à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 2.65 }, difficulty: 5 },
    { title: r`Additivité sans indépendance`, prompt: r`Vrai ou faux : si $X$ suit une loi de Bernoulli de paramètre $p\in\,]0\,;\,1[$ et si $Y=1-X$, alors $V(X+Y)=V(X)+V(Y)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Espérances, variances et indépendance`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $E(X)=2$, $E(Y)=3$, $V(X)=4$ et $V(Y)=5$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(2X+3Y)=13$`, r`$V(2X+3Y)=61$`, r`$E(XY)=6$`, r`$E(XY)=E(X)+E(Y)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Variance d'une transformation affine`, prompt: r`Deux variables aléatoires indépendantes $X$ et $Y$ vérifient $V(X)=2$ et $V(Y)=3$. On pose $Z=3X-2Y+4$. Déterminer $V(Z)$.`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 6 },
  ],
  "tle-probabilites-p3-s9": [
    { title: r`Espérance d'une variable de Bernoulli`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p$. Son espérance $E(X)$ vaut :`, type: "qcm", options: [r`$1-p$`, r`$p$`, r`$p(1-p)$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance d'une Bernoulli`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}3$. Déterminer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Variance d'une Bernoulli`, prompt: r`Vrai ou faux : si $X$ suit la loi de Bernoulli de paramètre $p$, alors $V(X)=p(1-p)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Variance d'une Bernoulli`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}7$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 0.21 }, difficulty: 1 },
    { title: r`Propriétés d'une variable de Bernoulli`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=p$`, r`$V(X)=p(1-p)$`, r`$X^2=X$ donc $E(X^2)=p$`, r`$E(X)=1-p$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Variance d'une Bernoulli`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}4$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}2$`, r`$0{,}24$`, r`$0{,}16$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance d'une Bernoulli`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}8$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 2 },
    { title: r`Moment d'ordre $2$`, prompt: r`Vrai ou faux : si $X$ suit la loi de Bernoulli de paramètre $p$, alors $E(X^2)=p$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Calcul de $E(X^2)$`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}6$. Déterminer $E(X^2)$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Loi de Bernoulli de paramètre $0{,}25$`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}25$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=0{,}25$`, r`$V(X)=0{,}1875$`, r`$P(X=0)=0{,}75$`, r`$E(X^2)=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variance d'une indicatrice`, prompt: r`On lance un dé équilibré à six faces et on pose $X=1$ si l'on obtient $6$, $X=0$ sinon. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$\dfrac16$`, r`$\dfrac56$`, r`$\dfrac{1}{36}$`, r`$\dfrac{5}{36}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Variance d'une indicatrice`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}35$. Déterminer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 0.2275 }, difficulty: 3 },
    { title: r`Écart type d'une Bernoulli`, prompt: r`Vrai ou faux : si $X$ suit la loi de Bernoulli de paramètre $p$, alors $\sigma(X)=\sqrt{p(1-p)}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Transformation affine d'une Bernoulli`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}4$. Déterminer $E(3X+1)$.`, type: "numeric", answer: { type: "numeric", value: 2.2 }, difficulty: 4 },
    { title: r`Espérance, variance et moment`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=0{,}6$`, r`$V(X)=0{,}24$`, r`$E(X^2)=0{,}6$`, r`$V(X)=0{,}6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Espérance d'un gain`, prompt: r`Un jeu rapporte $10$ euros avec la probabilité $0{,}2$ et fait perdre $2$ euros avec la probabilité $0{,}8$. Quelle est l'espérance du gain ?`, type: "qcm", options: [r`$0{,}4$`, r`$2$`, r`$1{,}6$`, r`$-0{,}4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Variance d'une transformation affine`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}3$. Déterminer $V(2X+1)$.`, type: "numeric", answer: { type: "numeric", value: 0.84 }, difficulty: 5 },
    { title: r`Variance pour $p=0{,}5$`, prompt: r`Vrai ou faux : si $X$ suit la loi de Bernoulli de paramètre $p=0{,}5$, alors $V(X)=0{,}5$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Propriétés pour $p=0{,}7$`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=0{,}7$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=0{,}7$`, r`$V(X)=0{,}21$`, r`$E(X^2)=0{,}7$`, r`$V(2X)=0{,}42$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Écart type à partir de l'espérance`, prompt: r`Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p=E(X)=0{,}35$. Déterminer $\sigma(X)$, arrondi à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 0.48 }, difficulty: 6 },
  ],
  "tle-sommes-va-somme-s0": [
    { title: r`Probabilité d'une somme avec indépendance`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes définies par $P(X=1)=\frac{1}{3}$, $P(X=2)=\frac{2}{3}$, $P(Y=1)=\frac{1}{4}$ et $P(Y=2)=\frac{3}{4}$. Quelle est la valeur de $P(X+Y=3)$ ?`, type: "qcm", options: [r`$\frac{1}{4}$`, r`$\frac{1}{6}$`, r`$\frac{5}{12}$`, r`$\frac{1}{12}$, car $P(X=1)P(Y=1)=\frac{1}{12}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Tirage indépendant dans deux urnes`, prompt: r`L'urne A contient cinq jetons indiscernables numérotés $0,0,2,2,2$ et l'urne B cinq jetons numérotés $1,1,1,1,3$. On tire au hasard un jeton dans l'urne A, puis un jeton dans l'urne B, de façon indépendante. Soit $X$ le numéro tiré dans A et $Y$ le numéro tiré dans B. Donner la valeur exacte de $P(X+Y=3)$.`, type: "numeric", answer: { type: "numeric", value: 0.56 }, difficulty: 1 },
    { title: r`Reconnaître l'indépendance par factorisation`, prompt: r`Compléter la phrase suivante par un seul mot : « Si, pour tous $i$ et $j$, $P\big((X=x_i)\cap(Y=y_j)\big)=P(X=x_i)\,P(Y=y_j)$, alors les variables aléatoires $X$ et $Y$ sont ... ».`, type: "short", answer: { type: "short", accepted: ["indépendantes"] }, difficulty: 1 },
    { title: r`Probabilité d'une somme en fonction de p`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $P(X=0)=p$, $P(X=2)=1-p$, $P(Y=0)=\frac{1}{4}$ et $P(Y=2)=\frac{3}{4}$, où $p\in[0;1]$. Exprimer $P(X+Y=2)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "(2*p+1)/4", variable: "p" }, difficulty: 1 },
    { title: r`Loi d'un couple non indépendant`, prompt: r`Deux variables aléatoires $X$ et $Y$ sont définies sur le même univers et vérifient $P(X=-1,Y=0)=0{,}1$, $P(X=-1,Y=1)=0{,}2$, $P(X=0,Y=0)=0{,}3$, $P(X=0,Y=1)=0{,}1$, $P(X=1,Y=0)=0{,}2$ et $P(X=1,Y=1)=0{,}1$. Quelle est la valeur de $P(X+Y=1)$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$0{,}2$`, r`$0{,}4$, car $P(Y=1)=0{,}4$`, r`$0{,}5$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés de la somme de deux variables`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires définies sur un même univers probabilisé fini $\Omega$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $\omega\in\Omega$, $(X+Y)(\omega)=X(\omega)+Y(\omega)$.`, r`Si $X$ et $Y$ sont indépendantes, alors $P(X+Y=k)=\sum_{x_i+y_j=k}P(X=x_i)P(Y=y_j)$.`, r`Les valeurs prises par $X+Y$ sont parmi les nombres $x_i+y_j$.`, r`Si $X$ et $Y$ ne sont pas indépendantes, la variable $X+Y$ n'admet pas de loi.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Trouver le paramètre p d'une loi`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $P(X=-1)=0{,}2$, $P(X=0)=0{,}5$, $P(X=1)=0{,}3$, $P(Y=0)=p$ et $P(Y=2)=1-p$, où $p\in[0;1]$. On sait que $P(X+Y=2)=0{,}45$. Quelle est la valeur de $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 2 },
    { title: r`Somme de deux variables de même loi`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes de même loi, avec $P(X=1)=\frac{1}{3}$ et $P(X=2)=\frac{2}{3}$. Quelle est la valeur de $P(X+Y=3)$ ?`, type: "qcm", options: [r`$\frac{2}{9}$`, r`$\frac{4}{9}$`, r`$\frac{1}{3}$`, r`$\frac{5}{9}$, en prenant le complément à $1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Tirage sans remise et somme égale à 4`, prompt: r`Un sac contient quatre jetons portant les numéros $1$, $2$, $2$ et $3$ (les deux jetons numérotés $2$ sont distincts et indiscernables au toucher). On tire successivement deux jetons sans remise. Soit $X$ le numéro du premier jeton tiré et $Y$ celui du second. Quelle est la probabilité que $X+Y=4$ ?`, type: "qcm", options: [r`$\frac{3}{8}$, en supposant $X$ et $Y$ indépendantes`, r`$\frac{1}{6}$`, r`$\frac{1}{2}$`, r`$\frac{1}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Probabilité d'une somme supérieure ou égale à 4`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes. La variable $X$ suit la loi uniforme sur $\{1;2;3;4\}$ et $Y$ prend les valeurs $0$ et $2$ avec $P(Y=0)=1-p$ et $P(Y=2)=p$, où $p\in[0;1]$. Exprimer $P(X+Y\ge 4)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "(1+2*p)/4", variable: "p" }, difficulty: 3 },
    { title: r`Espérance de la somme calculée par sa loi`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $P(X=-1)=0{,}3$, $P(X=1)=0{,}7$, $P(Y=0)=0{,}4$ et $P(Y=2)=0{,}6$. Calculer l'espérance $E(X+Y)$ en établissant d'abord la loi de $X+Y$.`, type: "numeric", answer: { type: "numeric", value: 1.6 }, difficulty: 3 },
    { title: r`Vérifier quatre affirmations sur la loi de X+Y`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes avec $P(X=1)=\frac{1}{3}$, $P(X=2)=\frac{2}{3}$, $P(Y=1)=\frac{1}{4}$ et $P(Y=3)=\frac{3}{4}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X+Y=4)=\frac{1}{4}$`, r`$P(X+Y=3)=\frac{1}{3}$`, r`$P(X+Y=5)=\frac{1}{2}$`, r`$P(X+Y\ge 4)=\frac{3}{4}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Somme de deux tirages avec remise`, prompt: r`Un sac contient six jetons indiscernables au toucher numérotés $1$, $1$, $2$, $2$, $2$, $3$. On tire un jeton au hasard, on note son numéro $X$, on le remet dans le sac, puis on tire à nouveau un jeton au hasard et on note son numéro $Y$. Quelle est la probabilité que $X+Y=4$ ?`, type: "qcm", options: [r`$\frac{13}{36}$`, r`$\frac{1}{4}$`, r`$\frac{1}{9}$`, r`$\frac{1}{18}$, car il faut que l'un des numéros soit $1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Espérance du gain d'un jeu avec deux dés à 4 faces`, prompt: r`On lance deux dés tétraédriques équilibrés dont les faces sont numérotées $1$, $2$, $3$ et $4$, de façon indépendante. Soient $X$ et $Y$ les numéros obtenus. Un joueur gagne $2$ € si $X+Y=5$, perd $1$ € si $X+Y=2$ ou $X+Y=8$, et ne gagne rien dans les autres cas. Quelle est l'espérance de son gain, en euros ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 4 },
    { title: r`Loi de la somme de deux dés à n faces`, prompt: r`Soit $n\ge 2$ un entier. On lance deux dés équilibrés à $n$ faces numérotées de $1$ à $n$, de façon indépendante. On note $X$ et $Y$ les numéros obtenus. Exprimer $P(X+Y=n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(n-1)/n^2", variable: "n" }, difficulty: 4 },
    { title: r`Affirmations sur une somme de deux lois non uniformes`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $X$ suit la loi uniforme sur $\{0;1;2\}$, $P(Y=0)=\frac{1}{2}$, $P(Y=1)=\frac{1}{3}$ et $P(Y=2)=\frac{1}{6}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X+Y=1)=\frac{1}{6}$`, r`$P(X+Y=2)=\frac{1}{3}$`, r`$P(X+Y\le 2)=\frac{2}{3}$`, r`$P(X+Y=4)=\frac{1}{18}$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Paramètre rendant deux variables indépendantes`, prompt: r`Soit $a\in\left[0;\frac{1}{2}\right]$. Deux variables aléatoires $X$ et $Y$ définies sur le même univers vérifient $P(X=0,Y=0)=\frac{1}{6}$, $P(X=0,Y=1)=\frac{1}{3}$, $P(X=1,Y=0)=a$ et $P(X=1,Y=1)=\frac{1}{2}-a$. Pour quelle valeur de $a$ les variables $X$ et $Y$ sont-elles indépendantes ?`, type: "qcm", options: [r`Aucune valeur, car la somme des quatre probabilités dépend de $a$`, r`$a=\frac{1}{4}$`, r`$a=\frac{1}{3}$, pour que $Y$ suive une loi uniforme`, r`$a=\frac{1}{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Mise d'un jeu équitable avec deux dés`, prompt: r`Un joueur paie une mise de $m$ euros, puis lance deux dés équilibrés à six faces, supposés indépendants. Il reçoit $12$ € si la somme des deux dés vaut $7$, $6$ € si elle vaut $4$ ou $10$, et rien sinon. Le jeu est équitable lorsque l'espérance de son gain net (somme reçue moins mise) est nulle. Quelle est la mise $m$ qui rend le jeu équitable ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Probabilité d'une somme égale à 1 dans une urne`, prompt: r`Une urne contient $n$ boules rouges et $3$ boules blanches ($n\ge 1$), indiscernables au toucher. On tire une boule au hasard ; on note $X=1$ si elle est rouge et $X=0$ si elle est blanche. On remet la boule dans l'urne, puis on tire à nouveau une boule au hasard, indépendamment du premier tirage ; on note $Y=1$ si elle est rouge et $Y=0$ si elle est blanche. Exprimer $P(X+Y=1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "6*n/(n+3)^2", variable: "n" }, difficulty: 6 },
    { title: r`La somme de deux lois uniformes est-elle uniforme ?`, prompt: r`Vrai ou faux ? « Si $X$ et $Y$ sont deux variables aléatoires indépendantes qui suivent toutes les deux la loi uniforme sur $\{1;2;3\}$, alors $X+Y$ suit la loi uniforme sur $\{2;3;4;5;6\}$. » Répondre « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 6 },
  ],
  "tle-sommes-va-somme-s1": [
    { title: r`Espérance de 2X+5`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=3$. Que vaut $E(2X+5)$ ?`, type: "qcm", options: [r`$6$`, r`$11$`, r`$13$`, r`$16$, en calculant $2\times(3+5)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance de la somme sans indépendance`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur un même univers, avec $E(X)=4{,}5$ et $E(Y)=-1{,}2$. Elles ne sont pas supposées indépendantes. Que vaut $E(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 3.3, tolerance: 0.01 }, difficulty: 1 },
    { title: r`Indépendance nécessaire pour la linéarité ?`, prompt: r`L'égalité $E(X+Y)=E(X)+E(Y)$ exige-t-elle que les variables aléatoires $X$ et $Y$ soient indépendantes ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Espérance de 5X-2 en fonction de m`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=m$. Exprimer $E(5X-2)$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "5*m-2", variable: "m" }, difficulty: 1 },
    { title: r`Espérance de 3X-2Y+1`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur un même univers avec $E(X)=2$ et $E(Y)=5$. Que vaut $E(3X-2Y+1)$ ?`, type: "qcm", options: [r`$17$, en ajoutant $2E(Y)$ au lieu de le retrancher`, r`$-4$`, r`$-3$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des espérances de deux jeux`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur un même univers, non supposées indépendantes. $X$ prend les valeurs $-2$, $1$ et $5$ avec les probabilités respectives $0{,}3$, $0{,}5$ et $0{,}2$. $Y$ prend les valeurs $0$ et $4$ avec les probabilités respectives $0{,}7$ et $0{,}3$. Que vaut $E(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 2.1, tolerance: 0.01 }, difficulty: 2 },
    { title: r`Vrai ou faux sur la linéarité`, prompt: r`Parmi les quatre affirmations suivantes, quelles sont celles qui sont vraies ?`, type: "multi", options: [r`Pour toutes variables aléatoires $X$ et $Y$ définies sur un même univers, $E(X+Y)=E(X)+E(Y)$.`, r`L'égalité $E(X+Y)=E(X)+E(Y)$ n'est vraie que si $X$ et $Y$ sont indépendantes.`, r`Pour toute variable aléatoire $X$ et tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$.`, r`Pour toute variable aléatoire $X$, $E(X^2)=(E(X))^2$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Espérance de 4X-Y en fonction de m`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur un même univers telles que $E(X)=2m$ et $E(Y)=m$, où $m$ est un réel. Exprimer $E(4X-Y)$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "7*m", variable: "m" }, difficulty: 2 },
    { title: r`Probabilités marginales dans la démonstration`, prompt: r`Dans la démonstration de la linéarité de l'espérance, on note $x_1,\ldots,x_r$ les valeurs de $X$, $y_1,\ldots,y_s$ celles de $Y$, $p_{ij}=P\big((X=x_i)\cap(Y=y_j)\big)$, $p_i=P(X=x_i)$ et $q_j=P(Y=y_j)$. Quelle égalité est toujours vraie, sans hypothèse d'indépendance ?`, type: "qcm", options: [r`$\sum_{i=1}^{r} p_{ij}=p_i$ pour tout $j$`, r`$\sum_{j=1}^{s} p_{ij}=p_i$ pour tout $i$`, r`$\sum_{j=1}^{s} p_{ij}=q_j$ pour tout $i$`, r`$p_{ij}=p_i\times q_j$ pour tous $i$ et $j$, car les événements $(X=x_i)$ et $(Y=y_j)$ sont indépendants`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Gain net d'une combinaison de deux jeux`, prompt: r`Un joueur encaisse $2X$, paie $3Y$ puis reçoit un bonus fixe de $4$ euros. Les variables aléatoires $X$ et $Y$ sont définies sur un même univers, ne sont pas supposées indépendantes, et vérifient $E(X)=2{,}4$ et $E(Y)=1{,}6$. Son gain net est $Z=2X-3Y+4$. Que vaut $E(Z)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Espérance de aX+3 avec une loi explicite`, prompt: r`Soit $X$ une variable aléatoire qui prend les valeurs $0$, $2$ et $6$ avec les probabilités respectives $0{,}5$, $0{,}25$ et $0{,}25$. Soit $a$ un réel. Exprimer $E(aX+3)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "2*a+3", variable: "a" }, difficulty: 3 },
    { title: r`Propriétés de l'espérance d'une combinaison`, prompt: r`Parmi les affirmations suivantes, quelles sont celles qui sont vraies pour toutes variables aléatoires $X$ et $Y$ définies sur un même univers et tous réels $a$, $b$ et $c$ ?`, type: "multi", options: [r`$E(aX+bY+c)=aE(X)+bE(Y)+c$`, r`$E(X-Y)=E(X)-E(Y)$`, r`$E(XY)=E(X)\times E(Y)$`, r`$E(3X-5)=3E(X)-5$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Calculer E(5X-2Y) sans indépendance`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur un même univers. On sait que $E(X)=2$ et que $E(3X+Y)=11$. Que vaut $E(5X-2Y)$ ?`, type: "qcm", options: [r`$0$`, r`$10$`, r`$-5$`, r`On ne peut pas la déterminer sans supposer $X$ et $Y$ indépendantes`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Déterminer m par linéarité`, prompt: r`Soit $m$ un réel. Deux variables aléatoires $X$ et $Y$ définies sur un même univers vérifient $E(X)=m$, $E(Y)=2m+2$ et $E(3X-Y)=5$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Espérance de 2X+3 en fonction de p`, prompt: r`Soit $p$ un réel de $[0\,;\,0{,}5]$. Une variable aléatoire $X$ prend les valeurs $-1$, $0$ et $2$ avec les probabilités respectives $p$, $0{,}5$ et $0{,}5-p$. Exprimer $E(2X+3)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "5-6*p", variable: "p" }, difficulty: 4 },
    { title: r`Pièges de la linéarité`, prompt: r`Parmi les affirmations suivantes, quelles sont celles qui sont vraies ?`, type: "multi", options: [r`Pour toutes variables aléatoires $X$ et $Y$, $E(XY)=E(X)E(Y)$.`, r`Si $X$ et $Y$ sont définies sur un même univers, $E(X+Y)=E(X)+E(Y)$ même lorsqu'elles ne sont pas indépendantes.`, r`Si $E(X)=0$, alors $E(4-3X)=4$.`, r`L'espérance d'une variable aléatoire est toujours l'une des valeurs qu'elle peut prendre.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Déterminer E(4X+5Y) par un système`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur un même univers telles que $E(X+Y)=7$ et $E(2X-3Y)=-1$. Que vaut $E(4X+5Y)$ ?`, type: "qcm", options: [r`$23$`, r`$35$`, r`$43$, en prenant $E(X)=7$ et $E(Y)=3$`, r`$31$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Espérance à partir d'une loi jointe`, prompt: r`Un couple de variables aléatoires $(X,Y)$ vérifie $P(X=-2,Y=1)=0{,}10$, $P(X=-2,Y=3)=0{,}15$, $P(X=0,Y=1)=0{,}20$, $P(X=0,Y=3)=0{,}10$, $P(X=4,Y=1)=0{,}10$ et $P(X=4,Y=3)=0{,}35$. Que vaut $E(3X-2Y+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Gain total de deux jeux : espérance positive ?`, prompt: r`Un joueur participe à deux jeux définis sur un même univers, sans hypothèse d'indépendance. Au jeu A, son gain $X$ vaut $20$ euros avec la probabilité $0{,}1$ et $-5$ euros avec la probabilité $0{,}9$. Au jeu B, son gain $Y$ vaut $10$ euros avec la probabilité $0{,}4$ et $-2$ euros avec la probabilité $0{,}6$. Il joue une fois à chaque jeu et son gain total est $X+Y$. L'espérance de son gain total est-elle strictement positive ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Déterminer E(X+Y) avec un paramètre`, prompt: r`Soit $a$ un réel. Deux variables aléatoires $X$ et $Y$ définies sur un même univers vérifient $E(X)=a+1$, $E(Y)=2a-3$ et $E(2X-3Y)=4$. Que vaut $E(X+Y)$ ?`, type: "qcm", options: [r`$\dfrac{13}{4}$`, r`$\dfrac{7}{4}$, qui est la valeur du paramètre $a$ et non celle de $E(X+Y)$`, r`$\dfrac{5}{4}$`, r`$-\dfrac{1}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-sommes-va-somme-s2": [
    { title: r`Linéarité de l'espérance pour une combinaison de deux variables`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur un même univers, avec $E(X)=4$ et $E(Y)=5$. Que vaut $E(3X-2Y)$ ?`, type: "qcm", options: [r`$12$`, r`$2$`, r`$22$`, r`$9$, car on additionne simplement $E(X)$ et $E(Y)$ sans tenir compte des coefficients`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance d'une somme de cinq variables`, prompt: r`Cinq variables aléatoires $X_1, X_2, X_3, X_4, X_5$ définies sur un même univers ont toutes pour espérance $2{,}7$. On pose $S_5=X_1+X_2+X_3+X_4+X_5$. Que vaut $E(S_5)$ ?`, type: "numeric", answer: { type: "numeric", value: 13.5 }, difficulty: 1 },
    { title: r`Espérance de la somme de n variables de même espérance`, prompt: r`Soit $n$ un entier tel que $n\ge 1$. On considère $n$ variables aléatoires $X_1,\ldots,X_n$ définies sur un même univers, toutes d'espérance $5$. On pose $S_n=X_1+\cdots+X_n$. Exprimer $E(S_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "5*n", variable: "n" }, difficulty: 1 },
    { title: r`Espérance de la moyenne de 25 variables`, prompt: r`Vingt-cinq variables aléatoires définies sur un même univers ont toutes pour espérance $7$. On pose $S_{25}=X_1+\cdots+X_{25}$ et $M_{25}=\dfrac{S_{25}}{25}$. Que vaut $E(M_{25})$ ?`, type: "qcm", options: [r`$175$`, r`$\dfrac{7}{25}$`, r`$25$`, r`$7$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Rôle de l'indépendance dans l'additivité des espérances`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur un même univers. Quelle propriété de l'espérance justifie l'égalité $E(X+Y)=E(X)+E(Y)$ sans aucune hypothèse d'indépendance ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["linéarité"] }, difficulty: 2 },
    { title: r`Nombre moyen de réussites à un questionnaire`, prompt: r`Un questionnaire comporte $20$ questions. Pour chaque question $i$, comprise entre $1$ et $20$, on note $B_i$ la variable aléatoire qui vaut $1$ si la réponse est réussie et $0$ sinon ; on donne $P(B_i=1)=0{,}85$. Les variables $B_i$ ne sont pas supposées indépendantes. On pose $X=B_1+\cdots+B_{20}$, le nombre total de réussites. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 2 },
    { title: r`Rémunération d'un livreur : partie fixe et commissions`, prompt: r`Chaque jour, un livreur reçoit une prime fixe de $15$ euros et $3$ euros par livraison effectuée. Soit $X$ le nombre de livraisons d'une journée, avec $E(X)=12$. Son salaire journalier est $Y=3X+15$. Que vaut $E(Y)$ ?`, type: "qcm", options: [r`$51$`, r`$36$`, r`$81$`, r`$30$, car on ajoute simplement $15$ et $3$ à $E(X)$ sans multiplier par $3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Linéarité, indépendance et moyenne`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur un même univers, et $X_1,\ldots,X_n$ ($n\ge 1$) des variables aléatoires de même espérance $\mu$. On pose $S_n=X_1+\cdots+X_n$ et $M_n=\dfrac{S_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(aX+bY)=aE(X)+bE(Y)$ pour tous réels $a,b$, sans indépendance.`, r`L'égalité $E(X+Y)=E(X)+E(Y)$ exige l'indépendance de $X$ et $Y$.`, r`Si $E(X_i)=\mu$ pour tout $i$, alors $E(M_n)=\mu$.`, r`$E(S_n)=n\mu$ exige que les $X_i$ suivent la même loi.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Espérance d'un coût mensuel combinaison de trois variables`, prompt: r`Dans une usine, le coût mensuel, en milliers d'euros, s'écrit $C=3X-2Y+5Z$, où $X$, $Y$ et $Z$ sont des variables aléatoires définies sur un même univers avec $E(X)=4$, $E(Y)=-3$ et $E(Z)=0{,}8$. Ces variables ne sont pas indépendantes. Calculer $E(C)$.`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 3 },
    { title: r`Formule de linéarité valable sans indépendance`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires définies sur un même univers, $a_1,\ldots,a_n$ des réels, $S_n=X_1+\cdots+X_n$ et $M_n=\dfrac{S_n}{n}$. Quelle égalité est vraie sans aucune hypothèse d'indépendance ni de loi identique ?`, type: "qcm", options: [r`$E(X_1+\cdots+X_n)=n\bigl(E(X_1)+\cdots+E(X_n)\bigr)$`, r`$E(a_1X_1+\cdots+a_nX_n)=a_1E(X_1)+\cdots+a_nE(X_n)$ seulement si les $X_i$ sont indépendantes`, r`$E(a_1X_1+\cdots+a_nX_n)=a_1E(X_1)+\cdots+a_nE(X_n)$`, r`$E(M_n)=E(X_1)+\cdots+E(X_n)$, car diviser chaque $X_i$ par $n$ ne modifie pas son espérance`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Déterminer une espérance inconnue par linéarité`, prompt: r`Soit $X$, $Y$ et $Z$ trois variables aléatoires définies sur un même univers, avec $E(X)=4$, $E(Y)=-2$, $E(Z)=3$ et $E(aX+3Y-Z)=10$, où $a$ est un réel. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4.75 }, difficulty: 3 },
    { title: r`Gain total et moyenne sur n parties`, prompt: r`Un jeu comporte $n$ parties ($n\ge 1$). Pour chaque partie $i$, le gain aléatoire $G_i$ a pour espérance $2$ euros. On pose $G=G_1+\cdots+G_n$ pour le gain total et $M=\dfrac{G}{n}$ pour le gain moyen. Les parties ne sont pas nécessairement indépendantes. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(G)=2n$ pour tout $n\ge 1$, même sans indépendance.`, r`Pour tout réel $a$, $E(aG)=2an$.`, r`Sans indépendance des parties, la linéarité ne permet pas de calculer $E(G)$.`, r`$E(M)=2$ pour tout $n\ge 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Seuil de probabilité pour un jeu équitable`, prompt: r`Un joueur effectue $n$ tirs ($n\ge 1$), chacun donnant un succès avec la probabilité $p\in\,]0\,;\,1[$. Chaque succès rapporte $5$ points et chaque tir coûte $2$ points. On note $X$ le nombre total de succès et $Y=5X-2n$ le gain total. Pour quelle condition l'espérance de $Y$ est-elle strictement positive pour tout $n\ge 1$ ?`, type: "qcm", options: [r`$p>0{,}5$`, r`$p>0{,}8$`, r`$p>0{,}4$, et il faut de plus que $n$ soit assez grand pour que $5np$ dépasse $2n$`, r`$p>0{,}4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Moyenne d'une population formée de deux groupes`, prompt: r`On dispose de $20$ variables aléatoires $X_1,\ldots,X_{20}$ d'espérance $4$ et de $30$ variables aléatoires $Y_1,\ldots,Y_{30}$ d'espérance $10$, toutes définies sur un même univers. On note $M$ la moyenne des $50$ variables : $M=\dfrac{X_1+\cdots+X_{20}+Y_1+\cdots+Y_{30}}{50}$. Que vaut $E(M)$ ?`, type: "qcm", options: [r`$7{,}6$`, r`$6{,}4$, car on pondère par l'effectif de l'autre groupe`, r`$14$`, r`$7$, car on fait la moyenne simple de $4$ et de $10$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Moyenne d'un échantillon avec une variable d'espérance différente`, prompt: r`Soit $n$ un entier tel que $n\ge 2$. On considère $n-1$ variables aléatoires $X_1,\ldots,X_{n-1}$ d'espérance $4$ et une variable aléatoire $X_n$ d'espérance $10$, toutes définies sur un même univers. On pose $M_n=\dfrac{X_1+\cdots+X_n}{n}$. Exprimer $E(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4+6/n", variable: "n" }, difficulty: 4 },
    { title: r`Propriétés de la moyenne d'un échantillon`, prompt: r`Soit $n$ un entier ($n\ge 1$) et $X_1,\ldots,X_n$ des variables aléatoires définies sur un même univers, de même espérance $\mu$. On pose $S_n=X_1+\cdots+X_n$ et $M_n=\dfrac{S_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(M_n)=\mu$ pour tout $n\ge 1$, sans hypothèse d'indépendance.`, r`$E(S_n)=\mu$, car les espérances s'additionnent sans être multipliées par $n$.`, r`Pour $n\ge 2$, remplacer $X_1$ par $X_1+c$ augmente $E(M_n)$ de $c$.`, r`$E(M_n)$ ne dépend que de $\mu$, pas de la loi des $X_i$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Tirage sans remise : nombre moyen de boules rouges`, prompt: r`Une urne contient $6$ boules rouges et $4$ boules bleues, indiscernables au toucher. On tire simultanément $3$ boules de l'urne. On note $X$ le nombre de boules rouges obtenues. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.8 }, difficulty: 5 },
    { title: r`Additivité des espérances et variables dépendantes`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $p$ avec $0<p<1$, et $Y=1-X$. L'égalité $E(X+Y)=E(X)+E(Y)$ permet-elle de conclure que $X$ et $Y$ sont indépendantes ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Moyenne de Bernoulli de paramètres différents`, prompt: r`Soit $n$ un entier tel que $n\ge 1$. Pour chaque entier $i$ compris entre $1$ et $n$, la variable $B_i$ suit une loi de Bernoulli de paramètre $\dfrac{i}{2n}$ ; les variables $B_i$ ne sont pas supposées indépendantes. On pose $S_n=B_1+\cdots+B_n$ et $M_n=\dfrac{S_n}{n}$. Exprimer $E(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(n+1)/(4*n)", variable: "n" }, difficulty: 6 },
    { title: r`Bénéfice espéré d'un jeu à mise croissante`, prompt: r`Un joueur participe à $n$ parties ($n\ge 1$). À la partie $i$, il mise $i$ euros et reçoit un gain aléatoire $X_i$ euros d'espérance $2$. Les variables $X_1,\ldots,X_n$ sont définies sur un même univers et ne sont pas nécessairement indépendantes. Son bénéfice total est $B_n=\displaystyle\sum_{i=1}^{n}(X_i-i)$. Exprimer $E(B_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(3-n)/2", variable: "n" }, difficulty: 6 },
  ],
  "tle-sommes-va-somme-s3": [
    { title: r`Espérance d'une indicatrice`, prompt: r`Soit $A$ un événement de probabilité $P(A)=0{,}35$ et $I_A$ la variable aléatoire qui vaut $1$ si $A$ est réalisé et $0$ sinon. Que vaut $E(I_A)$ ?`, type: "qcm", options: [r`$0{,}35$`, r`$0{,}65$`, r`$1$`, r`$0{,}35$, uniquement si $A$ est indépendant de lui-même`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance d'une somme de trois indicatrices`, prompt: r`Soient $A$, $B$ et $C$ trois événements de probabilités respectives $0{,}2$, $0{,}45$ et $0{,}15$. On pose $X=I_A+I_B+I_C$. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Linéarité de l'espérance sans indépendance`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires définies sur le même univers, non supposées indépendantes. L'égalité $E(X+Y)=E(X)+E(Y)$ est-elle toujours vraie ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Espérance d'une somme d'indicatrices en fonction de p`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=p$ et $P(B)=2p$, où $p$ est un réel. On pose $X=I_A+I_B$. Exprimer $E(X)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "3*p", variable: "p" }, difficulty: 1 },
    { title: r`Espérance d'une somme de quatre indicatrices`, prompt: r`Soient $A$, $B$, $C$ et $D$ quatre événements de probabilités respectives $0{,}1$, $0{,}2$, $0{,}3$ et $0{,}4$. On pose $X=I_A+I_B+I_C+I_D$. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$0{,}24$`, r`$0{,}5$`, r`$1$`, r`$1$, à condition que les quatre événements soient deux à deux indépendants`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre moyen de pièces défectueuses dans une livraison`, prompt: r`Une livraison contient $40$ pièces d'un atelier $A$, $50$ d'un atelier $B$ et $10$ d'un atelier $C$. Les taux de défaut sont respectivement $1\,\%$, $4\,\%$ et $2\,\%$. On note $X$ le nombre de pièces défectueuses de la livraison. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 2.6 }, difficulty: 2 },
    { title: r`Linéarité de l'espérance et pièges`, prompt: r`À propos de l'espérance de sommes et de combinaisons de variables aléatoires, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour toutes variables aléatoires $X$ et $Y$ définies sur le même univers, $E(X+Y)=E(X)+E(Y)$.`, r`Pour que $E(X+Y)=E(X)+E(Y)$, il faut que $X$ et $Y$ soient indépendantes.`, r`Pour tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$.`, r`Sans aucune hypothèse, on peut toujours écrire $E(XY)=E(X)E(Y)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Espérance d'une transformation affine`, prompt: r`Soit $X$ une variable aléatoire d'espérance $E(X)=m$. On pose $Y=2X+3$. Exprimer $E(Y)$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "2*m+3", variable: "m" }, difficulty: 2 },
    { title: r`Calculer $E(X^2)$ et non $E(X)^2$`, prompt: r`Soit $X$ une variable aléatoire qui prend les valeurs $-1$ et $1$, chacune avec la probabilité $\frac{1}{2}$. Que vaut $E(X^2)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\frac{1}{4}$`, r`On ne peut pas la calculer sans connaître la loi de $X^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre moyen d'as dans un tirage sans remise`, prompt: r`On tire simultanément $3$ cartes d'un jeu de $32$ cartes contenant $4$ as. On note $X$ le nombre d'as obtenus. En écrivant $X$ comme une somme d'indicatrices, calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 3 },
    { title: r`Propriété permettant d'écrire E(X) = np`, prompt: r`Soient $A_1,\ldots,A_n$ des événements de même probabilité $p$, non supposés indépendants, et $X=I_{A_1}+\cdots+I_{A_n}$. Quelle propriété de l'espérance permet d'affirmer directement que $E(X)=np$ ? Répondre en un mot.`, type: "short", answer: { type: "short", accepted: ["linéarité"] }, difficulty: 3 },
    { title: r`Gain moyen total sur n manches`, prompt: r`À chaque manche d'un jeu, on lance un dé équilibré à six faces : on gagne $4$ euros si l'on obtient un $6$, et on perd $1$ euro sinon. On joue $n$ manches, sans hypothèse d'indépendance entre les manches. On note $G$ le gain total. Exprimer $E(G)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "-n/6", variable: "n" }, difficulty: 3 },
    { title: r`Espérance d'un polynôme du second degré en X`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=2$ et $E(X^2)=9$. Que vaut $E(X^2-2X+4)$ ?`, type: "qcm", options: [r`$17$`, r`$4$`, r`$5$`, r`$9$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Espérance malgré des intersections connues`, prompt: r`Trois événements $A$, $B$ et $C$ vérifient $P(A)=0{,}4$, $P(B)=0{,}5$, $P(C)=0{,}3$, $P(A\cap B)=0{,}2$, $P(A\cap C)=0{,}15$, $P(B\cap C)=0{,}1$ et $P(A\cap B\cap C)=0{,}05$. On note $X=I_A+I_B+I_C$. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 4 },
    { title: r`Espérance d'un nombre d'événements réalisés`, prompt: r`Soient $A_1,\ldots,A_n$ des événements et $X=I_{A_1}+\cdots+I_{A_n}$ le nombre d'événements réalisés. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=\sum_{k=1}^{n}P(A_k)$ sans aucune hypothèse d'indépendance.`, r`$E(X)$ est toujours comprise entre $0$ et $n$.`, r`$E(X)$ peut dépasser $n$ si les événements sont très dépendants.`, r`Si $P(A_k)=p$ pour tout $k$, alors $E(X)=np$, même sans indépendance.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Espérance d'un dé truqué en fonction de a`, prompt: r`Un dé truqué à six faces est tel que la face $6$ a pour probabilité $a$ et chacune des cinq autres faces a la même probabilité $\frac{1-a}{5}$, où $0\le a\le 1$. On note $X$ le numéro obtenu. Exprimer $E(X)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "3+3*a", variable: "a" }, difficulty: 4 },
    { title: r`Que dire d'une variable d'espérance nulle ?`, prompt: r`Soit $X$ une variable aléatoire réelle telle que $E(X)=0$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$X$ prend la valeur $0$ avec la probabilité $1$`, r`$E(X^2)=0$`, r`Soit $X$ est nulle avec la probabilité $1$, soit $X$ prend à la fois des valeurs strictement positives et des valeurs strictement négatives`, r`$E\left(\frac{1}{X}\right)=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Espérance de la somme de trois numéros tirés`, prompt: r`Un sac contient dix jetons numérotés de $1$ à $10$. On tire simultanément trois jetons au hasard et on note $X$ la somme des trois numéros obtenus. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 16.5 }, difficulty: 5 },
    { title: r`Nombre minimal de tirages pour une espérance donnée`, prompt: r`Une urne contient $5$ boules rouges, $4$ boules bleues et $3$ boules vertes, indiscernables au toucher. On tire $n$ fois une boule avec remise et on note $G$ le gain total : $2$ euros par boule rouge, $1$ euro par boule bleue et $-1$ euro par boule verte. Quelle est la plus petite valeur de $n$ telle que $E(G)\ge 5$ ?`, type: "qcm", options: [r`$5$`, r`$6$`, r`$7$`, r`$12$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Pièces défectueuses issues de deux machines`, prompt: r`Dans un grand stock de pièces, $60\,\%$ proviennent d'une machine $A$, dont le taux de défaut est $2\,\%$, et $40\,\%$ d'une machine $B$, dont le taux de défaut est $5\,\%$. On prélève $50$ pièces au hasard, assimilé à un tirage avec remise, et on note $X$ le nombre de pièces défectueuses. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour chaque pièce prélevée, la probabilité d'être défectueuse est $0{,}6\times 0{,}02+0{,}4\times 0{,}05=0{,}032$.`, r`$E(X)=50\times 0{,}032=1{,}6$.`, r`$E(X)=50\times 0{,}02+50\times 0{,}05=3{,}5$.`, r`$E(X)=60\times 0{,}02+40\times 0{,}05=3{,}2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "tle-sommes-va-variance-s0": [
    { title: r`Variance après la transformation 3X+2`, prompt: r`Soit $X$ une variable aléatoire telle que $V(X)=5$. Que vaut la variance de la variable $Y=3X+2$ ?`, type: "qcm", options: [r`$15$`, r`$17$`, r`$45$`, r`$47$, car la constante $2$ s'ajoute à la variance`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Écart type de 5-3X`, prompt: r`Soit $X$ une variable aléatoire telle que $\sigma(X)=2$. On pose $Y=5-3X$. Que vaut l'écart type $\sigma(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Variance de -X+5`, prompt: r`On sait que $V(X)=7$. Que vaut $V(-X+5)$ ?`, type: "short", answer: { type: "short", accepted: ["7"] }, difficulty: 1 },
    { title: r`Variance de 4X-3 en fonction de V(X)`, prompt: r`On note $x=V(X)$ la variance d'une variable aléatoire $X$. Exprimer la variance de $Y=4X-3$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "16*x", variable: "x" }, difficulty: 1 },
    { title: r`Écart type de -2X+7`, prompt: r`Soit $X$ une variable aléatoire telle que $\sigma(X)=3$. On pose $Y=-2X+7$. Quel est l'écart type de $Y$ ?`, type: "qcm", options: [r`$-6$, car multiplier par $-2$ multiplie l'écart type par $-2$`, r`$6$`, r`$12$`, r`$13$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Écart type après multiplication par 2,5`, prompt: r`Soit $X$ une variable aléatoire telle que $\sigma(X)=0{,}4$. On pose $Y=2{,}5X+1{,}2$. Que vaut $\sigma(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Effets d'une transformation affine sur la dispersion`, prompt: r`Quelles affirmations sont vraies pour toute variable aléatoire $X$ ?`, type: "multi", options: [r`$V(X+3)=V(X)$`, r`$V(-X)=V(X)$`, r`$V(2X)=2V(X)$`, r`$\sigma(2X)=2\sigma(X)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Écart type de -3X+8 en fonction de x`, prompt: r`On note $x=\sigma(X)$ l'écart type d'une variable aléatoire $X$. Exprimer l'écart type de $Y=-3X+8$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x", variable: "x" }, difficulty: 2 },
    { title: r`Espérance et variance de 2X+1`, prompt: r`On donne $E(X)=2$ et $V(X)=3$. On pose $Y=2X+1$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$E(Y)=5$ et $V(Y)=12$`, r`$E(Y)=5$ et $V(Y)=7$`, r`$E(Y)=4$ et $V(Y)=12$`, r`$E(Y)=5$ et $V(Y)=6$, car $V(2X+1)=2V(X)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Retrouver une variance à partir de V(3X-1)`, prompt: r`On sait que $V(3X-1)=45$. On pose $Y=-2X+4$. Que vaut $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Écart type de -2X+1 connaissant celui de 4X+3`, prompt: r`On sait que $\sigma(4X+3)=10$. Que vaut $\sigma(-2X+1)$ ?`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 3 },
    { title: r`Propriétés de Y=-3X+2`, prompt: r`Soit $X$ une variable aléatoire non constante. On pose $Y=-3X+2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(Y)=9V(X)$`, r`$\sigma(Y)=-3\sigma(X)$`, r`$V(Y+3)=V(Y)$`, r`$\sigma(Y)=3\sigma(X)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Espérance et écart type de -2X+5`, prompt: r`On sait que $\sigma(3X-2)=12$ et que $E(X)=1$. On pose $Y=-2X+5$. Que valent $E(Y)$ et $\sigma(Y)$ ?`, type: "qcm", options: [r`$E(Y)=3$ et $\sigma(Y)=16$`, r`$E(Y)=-2$ et $\sigma(Y)=8$`, r`$E(Y)=3$ et $\sigma(Y)=-8$, car multiplier par $-2$ rend l'écart type négatif`, r`$E(Y)=3$ et $\sigma(Y)=8$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Variance de -2X+7 à partir de l'écart type de 5X-3`, prompt: r`On sait que $\sigma(5X-3)=15$. On pose $Y=-2X+7$. Que vaut $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 4 },
    { title: r`Variance de Z=5(-2X+3)-1 en fonction de x`, prompt: r`On note $x=V(X)$ la variance d'une variable aléatoire $X$. On pose $Y=-2X+3$ puis $Z=5Y-1$. Exprimer $V(Z)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "100*x", variable: "x" }, difficulty: 4 },
    { title: r`Deux transformations affines de X`, prompt: r`Soit $X$ une variable aléatoire. On pose $Y=-2X+1$ et $Z=3X-4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(Y)=4V(X)$`, r`$V(Z)=9V(X)$`, r`$\sigma(Y)+\sigma(Z)=5\sigma(X)$`, r`$V(Y+Z)=13V(X)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Retrouver a et b avec variance et espérance`, prompt: r`Une variable $X$ vérifie $V(X)=2$ et $E(X)=3$. On pose $Y=aX+b$ où $a$ et $b$ sont des réels. On sait que $V(Y)=8$ et $E(Y)=5$. Quels couples $(a\,;b)$ sont possibles ?`, type: "qcm", options: [r`$(2\,;-1)$ uniquement, car $a^2=4$ impose $a=2$`, r`$(4\,;-7)$ et $(-4\,;17)$`, r`$(2\,;-1)$ et $(-2\,;11)$`, r`$(-2\,;11)$ uniquement`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Déterminer le paramètre m`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=2$ et $V(X)=5$. On pose $Y=(m-2)X+3$ où $m$ est un réel. On sait que $V(Y)=45$ et $E(Y)=-3$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Variance de la différence (3X+2)-(2X-5)`, prompt: r`On note $x=V(X)$ la variance d'une variable aléatoire $X$. On pose $Y=3X+2$ et $Z=2X-5$. Exprimer $V(Y-Z)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x", variable: "x" }, difficulty: 6 },
    { title: r`Synthèse : espérance et variance de -X+4`, prompt: r`On sait que $E(2X+3)=10$ et que $V(2X+3)=20$. On pose $Y=-X+4$. Que valent $E(Y)$ et $V(Y)$ ?`, type: "qcm", options: [r`$E(Y)=0{,}5$ et $V(Y)=20$`, r`$E(Y)=-7$ et $V(Y)=5$`, r`$E(Y)=0{,}5$ et $V(Y)=-5$`, r`$E(Y)=0{,}5$ et $V(Y)=5$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-sommes-va-variance-s1": [
    { title: r`Variance de la somme de deux variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=4$ et $V(Y)=5$. Quelle est la valeur de $V(X+Y)$ ?`, type: "qcm", options: [r`$41$`, r`$9$`, r`$1$`, r`$20$, car on multiplie les variances`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Variance de 2X + 3Y pour des variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=3$ et $V(Y)=2$. Calculer $V(2X+3Y)$.`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 1 },
    { title: r`Écart type de la somme de deux variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $\sigma(X)=3$ et $\sigma(Y)=4$. Quelle est la valeur de $\sigma(X+Y)$ ?`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 1 },
    { title: r`Reconnaître le bon écart type de la somme`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $\sigma(X)=6$ et $\sigma(Y)=8$. Quelle est la valeur de $\sigma(X+Y)$ ?`, type: "qcm", options: [r`$14$, car les écarts types s'additionnent`, r`$\sqrt{14}$`, r`$7$`, r`$10$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Variance de aX + Y en fonction du réel a`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=2$ et $V(Y)=5$. Exprimer $V(aX+Y)$ en fonction du réel $a$.`, type: "expression", answer: { type: "expression", expected: "2*a^2+5", variable: "a" }, difficulty: 2 },
    { title: r`Variance de la différence de deux variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=5$ et $V(Y)=11$. Calculer $V(X-Y)$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Vraies et fausses affirmations sur la variance d'une somme`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $V(X-Y)=V(X)+V(Y)$.`, r`Si $X$ et $Y$ sont indépendantes, alors $\sigma(X+Y)=\sigma(X)+\sigma(Y)$.`, r`Pour tous réels $a$ et $b$, si $X$ et $Y$ sont indépendantes, alors $V(aX+bY)=a^2V(X)+b^2V(Y)$.`, r`Si $Y=X$, alors $V(X+Y)=2V(X)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Variance de 2X - Y pour des variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=3$ et $V(Y)=4$. On pose $U=2X-Y$. Quelle est la valeur de $V(U)$ ?`, type: "qcm", options: [r`$16$`, r`$10$`, r`$8$`, r`$12$, car on oublie la variance de $Y$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance de X + Y en fonction de l'écart type a`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $\sigma(X)=3$ et $\sigma(Y)=a$, où $a$ est un réel strictement positif. Exprimer $V(X+Y)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a^2+9", variable: "a" }, difficulty: 3 },
    { title: r`Retrouver la variance de Y à partir de celle de 2X + Y`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=4$ et $V(2X+Y)=33$. Déterminer la variance $V(Y)$.`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Additivité mise en défaut lorsque Y = X`, prompt: r`Soit $X$ une variable aléatoire telle que $V(X)=5$. On pose $Y=X$. Quelle est la valeur de $V(X+Y)$ ?`, type: "qcm", options: [r`$10$, car $V(X+Y)=V(X)+V(Y)$ avec $V(Y)=V(X)$`, r`$5$`, r`$20$`, r`$25$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Variance de X + Y lorsque Y = -X`, prompt: r`Soit $X$ une variable aléatoire telle que $V(X)=7$, et on pose $Y=-X$. Quelle est la valeur de $V(X+Y)$ ?`, type: "short", answer: { type: "short", accepted: ["0", "zero"] }, difficulty: 3 },
    { title: r`Variance de X1 + 2X2 - X3 pour trois variables indépendantes`, prompt: r`Soit $X_1$, $X_2$ et $X_3$ trois variables aléatoires indépendantes telles que $V(X_1)=4$, $V(X_2)=6$ et $V(X_3)=10$. On pose $T=X_1+2X_2-X_3$. Quelle est la valeur de $V(T)$ ?`, type: "qcm", options: [r`$26$, en remplaçant $2^2$ par $2$`, r`$38$`, r`$20$`, r`$18$, en soustrayant $V(X_3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Variance de 2X - 3Y + 4 avec des espérances données`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=1$, $V(X)=3$, $E(Y)=2$ et $V(Y)=5$. On pose $Z=2X-3Y+4$. Calculer $V(Z)$.`, type: "numeric", answer: { type: "numeric", value: 57 }, difficulty: 4 },
    { title: r`Variance de la moyenne (X + Y)/2 de deux variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes de même variance $v$, avec $v>0$. On pose $M=\dfrac{X+Y}{2}$. Exprimer $V(M)$ en fonction de $v$.`, type: "expression", answer: { type: "expression", expected: "v/2", variable: "v" }, difficulty: 4 },
    { title: r`Variance de 2X - Y lorsque V(X) = a et V(Y) = 2a`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=a$ et $V(Y)=2a$, où $a$ est un réel strictement positif. Exprimer $V(2X-Y)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "6*a", variable: "a" }, difficulty: 4 },
    { title: r`Nombre de capteurs pour que la variance de la moyenne soit au plus 1`, prompt: r`On dispose de $n$ variables aléatoires indépendantes $X_1,\ldots,X_n$ de même variance $V(X_i)=12$. On pose $M_n=\dfrac{X_1+\cdots+X_n}{n}$. Quelle est la plus petite valeur de l'entier $n$ telle que $V(M_n)\le 1$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Formule de Koenig, indépendance et égalité des variances`, prompt: r`Parmi les affirmations suivantes sur deux variables aléatoires $X$ et $Y$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour deux variables indépendantes $X$ et $Y$, on a $E(XY)=E(X)E(Y)$.`, r`La formule de Koenig s'écrit $V(X)=E(X^2)-\big(E(X)\big)^2$.`, r`Si $X$ et $Y$ ne sont pas indépendantes, alors $V(X+Y)=V(X)+V(Y)$ est toujours fausse.`, r`Si $Y=-X$ avec $V(X)>0$, alors $V(X+Y)=V(X)+V(Y)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Comparer les variances de S = X + Y et de D = X - Y`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=V(Y)$, avec $V(X)>0$. On pose $S=X+Y$ et $D=X-Y$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$V(S)=V(D)$`, r`$V(S)=2V(D)$`, r`$V(S)=4V(X)$`, r`$V(S)-V(D)=2V(X)$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Variance et écart type de S = X + 2Y`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=4$ et $V(Y)=1$. On pose $S=X+2Y$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(S)=8$.`, r`$\sigma(S)=2\sqrt{2}$.`, r`En posant $Y'=-Y$, on a $V(X+2Y')=8$.`, r`$V(S)=V(2X+Y)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-sommes-va-variance-s2": [
    { title: r`Variance de la somme de deux variables indépendantes`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=3$ et $V(Y)=5$. Quelle est la valeur de $V(X+Y)$ ?`, type: "qcm", options: [r`$15$`, r`$8$`, r`$\sqrt{8}$`, r`On ne peut pas la calculer sans connaître les espérances de $X$ et $Y$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Écart type de la somme de deux variables indépendantes`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=9$ et $V(Y)=16$. Donner l'écart type $\sigma(X+Y)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Variance d'une différence de variables indépendantes`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=4$ et $V(Y)=9$. Que vaut $V(X-Y)$ ?`, type: "short", answer: { type: "short", accepted: ["13"] }, difficulty: 1 },
    { title: r`Variance de $aX+Y$ en fonction de $a$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=2$ et $V(Y)=3$. Exprimer $V(aX+Y)$ en fonction du réel $a$.`, type: "expression", answer: { type: "expression", expected: "2*a^2+3", variable: "a" }, difficulty: 1 },
    { title: r`Variance de la combinaison $2X+3Y$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=3$ et $V(Y)=5$. Calculer $V(2X+3Y)$.`, type: "numeric", answer: { type: "numeric", value: 57 }, difficulty: 2 },
    { title: r`Propriétés de la variance et de l'écart type d'une somme`, prompt: r`À propos de la variance et de l'écart type de sommes de variables aléatoires, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`, r`Si $X$ et $Y$ sont indépendantes, alors $\sigma(X+Y)=\sigma(X)+\sigma(Y)$.`, r`Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$.`, r`Si $X$ et $Y$ sont indépendantes, alors $V(X-Y)=V(X)-V(Y)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Écart type de la somme de $n$ variables de même loi`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même loi, de variance $\sigma^2$ (avec $\sigma>0$). Quelle est la valeur de l'écart type de $S=X_1+\cdots+X_n$ ?`, type: "qcm", options: [r`$n\sigma$`, r`$n\sigma^2$`, r`$\sqrt{n}\,\sigma$`, r`$\dfrac{\sigma}{\sqrt{n}}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance de $3X-2Y+Z$ pour trois variables indépendantes`, prompt: r`Soient $X$, $Y$ et $Z$ trois variables aléatoires indépendantes telles que $V(X)=2$, $V(Y)=5$ et $V(Z)=3$. Calculer $V(3X-2Y+Z)$.`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 2 },
    { title: r`L'écart type d'une somme est-il additif ?`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes. L'écart type de $X+Y$ est-il toujours égal à $\sigma(X)+\sigma(Y)$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Variance du double d'une somme de variables indépendantes`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même variance égale à $5$ (avec $n\ge 1$). On pose $S=X_1+\cdots+X_n$. Exprimer $V(2S)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "20*n", variable: "n" }, difficulty: 3 },
    { title: r`Déterminer le nombre de variables connaissant la variance de la somme`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même loi, d'espérance $5$ et de variance $3$. On pose $S=X_1+\cdots+X_n$. On sait que $V(S)=48$. Quelle est la valeur de $n$ ?`, type: "qcm", options: [r`$16$`, r`$4$`, r`$144$`, r`Il faudrait aussi connaître d'autres données, comme la loi des variables $X_i$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Écart type de $2X-Y+3Z$ pour trois variables indépendantes`, prompt: r`Soient $X$, $Y$ et $Z$ trois variables aléatoires indépendantes telles que $V(X)=4$, $V(Y)=9$ et $V(Z)=16$. Calculer l'écart type $\sigma(2X-Y+3Z)$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Variance de la moyenne de $n$ variables indépendantes`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même variance égale à $5$ (avec $n\ge 1$). On pose $S=X_1+\cdots+X_n$ et $M=\dfrac{S}{n}$. Exprimer $V(M)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "5/n", variable: "n" }, difficulty: 4 },
    { title: r`Indépendance et variance d'une somme : vrai ou faux`, prompt: r`À propos de la variance d'une somme de variables aléatoires, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $V(X-Y)=V(X)+V(Y)$.`, r`Si $X$ et $Y$ sont indépendantes et ont pour variance $4$, alors $V(X+Y)=8$.`, r`Si $X$ et $Y$ ne sont pas indépendantes, on a toujours $V(X+Y)=V(X)+V(Y)$.`, r`Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Écart type du gain total sur 49 parties indépendantes`, prompt: r`Un joueur participe à $49$ parties indépendantes. À chaque partie, son gain a pour espérance $2$ euros et pour variance $9$ (en euros au carré). On note $S$ le gain total. Quelle est la valeur de l'écart type de $S$, en euros ?`, type: "qcm", options: [r`$7$ euros`, r`$147$ euros`, r`$9$ euros`, r`$21$ euros`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre de variables pour diviser l'écart type par dix`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même loi, d'écart type $\sigma>0$. On pose $M=\dfrac{X_1+\cdots+X_n}{n}$. Pour quelle valeur de $n$ l'écart type de $M$ est-il égal à $\dfrac{\sigma}{10}$ ?`, type: "qcm", options: [r`$10$`, r`$100$`, r`$1000$`, r`Aucune valeur de $n$ ne convient, car $\sigma(M)$ augmente avec $n$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Variance de $Z+T$ où $Z=2X-Y$ et $T=X+3Y$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=4$ et $V(Y)=9$. On pose $Z=2X-Y$ et $T=X+3Y$. Quelle est la valeur de $V(Z+T)$ ?`, type: "qcm", options: [r`$72$`, r`$110$`, r`$25$`, r`$85$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Retrouver la variance de $X$ à partir de celle de $X+Y$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes de même variance $\sigma^2$. On donne $\sigma(X+Y)=6$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 5 },
    { title: r`Variance de $2S-3X_1$ en fonction du nombre de variables`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même variance égale à $4$ (avec $n\ge 1$), et $S=X_1+\cdots+X_n$. Exprimer $V(2S-3X_1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "16*n-12", variable: "n" }, difficulty: 6 },
    { title: r`Synthèse : variance et écart type d'une somme de $n$ variables`, prompt: r`À propos de la variance et de l'écart type d'une somme de $n$ variables aléatoires indépendantes, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $X_1,\ldots,X_n$ sont indépendantes, alors $\sigma(X_1+\cdots+X_n)=\sqrt{\sigma(X_1)^2+\cdots+\sigma(X_n)^2}$.`, r`La démonstration de $V(X_1+\cdots+X_n)=V(X_1)+\cdots+V(X_n)$ se fait par récurrence : la somme partielle $X_1+\cdots+X_k$ est indépendante de $X_{k+1}$.`, r`Si $X$ et $Y$ sont indépendantes et ont même variance $\sigma^2$, alors $V(X-Y)=2\sigma^2$.`, r`Si $X_1,\ldots,X_n$ sont indépendantes et ont même variance $\sigma^2$, alors $\sigma(X_1+\cdots+X_n)=n\sigma$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-sommes-va-variance-s3": [
    { title: r`Variance d'une variable de Bernoulli`, prompt: r`Soit $B$ une variable aléatoire de Bernoulli de paramètre $p \in\, ]0\,;\,1[$. Quelle est la valeur de la variance $V(B)$ ?`, type: "qcm", options: [r`$p^2$`, r`$p(1-p)$`, r`$p$`, r`$1-p$, car $V(B)=1-E(B)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(40\,;\,0{,}3)$. Calculer la variance $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 8.4 }, difficulty: 1 },
    { title: r`Écart type d'une loi binomiale symétrique`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(16\,;\,0{,}5)$. Calculer l'écart type $\sigma(X)$.`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Variance d'une loi binomiale en fonction de n`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(n\,;\,0{,}3)$, où $n$ est un entier naturel non nul. Exprimer la variance $V(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "0.21*n", variable: "n" }, difficulty: 1 },
    { title: r`Écart type arrondi d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(50\,;\,0{,}4)$. Calculer l'écart type $\sigma(X)$ et donner sa valeur arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 3.46, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Variance d'une transformation affine`, prompt: r`Soit $X$ une variable aléatoire telle que $V(X)=4{,}8$. On pose $Y=3X-5$. Quelle est la variance $V(Y)$ ?`, type: "qcm", options: [r`$43{,}2$`, r`$14{,}4$`, r`$38{,}2$`, r`$14{,}4-5=9{,}4$, car on multiplie la variance par $3$ puis on retranche $5$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés de la variance d'une somme`, prompt: r`À propos de la variance de sommes de variables aléatoires, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$`, r`Si $X$ et $Y$ sont indépendantes, alors $V(X-Y)=V(X)+V(Y)$`, r`Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)+b$`, r`Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Paramètre qui maximise la variance`, prompt: r`Pour une loi binomiale $\mathcal{B}(n\,;\,p)$ avec $p \in\, ]0\,;\,1[$, pour quelle valeur de $p$ la variance est-elle maximale ?`, type: "short", answer: { type: "short", accepted: ["1/2", "0,5"] }, difficulty: 2 },
    { title: r`Retrouver p à partir de l'espérance et de la variance`, prompt: r`Soit $X$ une variable aléatoire qui suit une loi binomiale $\mathcal{B}(n\,;\,p)$. On sait que $E(X)=15$ et $V(X)=6$. Calculer $p$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Variance de X + X pour une variable binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(20\,;\,0{,}3)$. Que vaut la variance $V(X+X)$ ?`, type: "qcm", options: [r`$16{,}8$`, r`$8{,}4$, en appliquant $V(X+X)=V(X)+V(X)$`, r`$4{,}2$`, r`$12$, en confondant variance et espérance de $X+X$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Variance de la différence de deux lois binomiales`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $X \sim \mathcal{B}(10\,;\,p)$ et $Y \sim \mathcal{B}(20\,;\,p)$, avec $p \in\, ]0\,;\,1[$. Exprimer $V(X-Y)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "30*p*(1-p)", variable: "p" }, difficulty: 3 },
    { title: r`Lecture de la formule de la variance binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(n\,;\,p)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'écart type de $X$ est proportionnel à $n$ quand $p$ est fixé`, r`$X$ est la somme de $n$ variables de Bernoulli indépendantes de paramètre $p$`, r`La variance de $X$ est maximale pour $p=\frac{1}{2}$`, r`$p(1-p)=\frac{1}{4}-\left(p-\frac{1}{2}\right)^2 \le \frac{1}{4}$ pour tout $p \in [0\,;\,1]$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Paramètre inconnu et variance donnée`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(200\,;\,p)$, avec $p \in\, ]0{,}5\,;\,1[$. On sait que $V(X)=42$. Calculer $p$.`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 4 },
    { title: r`Loi du nombre d'échecs`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(50\,;\,0{,}2)$. On pose $Y=50-X$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$Y$ suit $\mathcal{B}(50\,;\,0{,}8)$ et $V(Y)=40$`, r`$Y$ ne suit pas une loi binomiale, car $Y=50-X$ n'est pas une somme de variables de Bernoulli`, r`$Y$ suit $\mathcal{B}(50\,;\,0{,}8)$ et $V(Y)=8$`, r`$Y$ suit $\mathcal{B}(50\,;\,0{,}2)$ et $V(Y)=16$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Variance de la fréquence de succès`, prompt: r`On répète $n$ fois, de façon indépendante, une expérience dont la probabilité de succès est $p=0{,}3$. On note $X$ le nombre de succès et $Y=\frac{X}{n}$ la fréquence des succès. Exprimer $V(Y)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "0.21/n", variable: "n" }, difficulty: 4 },
    { title: r`Variance et écart type dans un atelier`, prompt: r`Un atelier produit $n$ pièces. Chaque pièce est défectueuse avec la probabilité $p$, indépendamment des autres, et on note $X$ le nombre de pièces défectueuses. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $n=200$ et $p=0{,}05$, alors $V(X)=9{,}5$`, r`Si on divise $X$ par $10$, la variance est elle aussi divisée par $10$`, r`Pour $n=200$ et $p=0{,}05$, on a $\sigma(X)=\sqrt{9{,}5}\approx 3{,}08$ pièce`, r`La variance $V(X)$ s'exprime en pièces au carré, tandis que l'écart type $\sigma(X)$ s'exprime en pièces`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Tirage sans remise : variance de la différence`, prompt: r`Une urne contient $2$ boules rouges et $4$ boules blanches, indiscernables au toucher. On tire simultanément $3$ boules de l'urne. On note $X$ le nombre de boules rouges tirées et $Y$ le nombre de boules blanches tirées. Calculer la variance $V(X-Y)$.`, type: "numeric", answer: { type: "numeric", value: 1.6 }, difficulty: 5 },
    { title: r`Somme et différence de deux lois binomiales`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $X \sim \mathcal{B}(20\,;\,0{,}3)$ et $Y \sim \mathcal{B}(30\,;\,0{,}2)$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$V(X+Y)=9$ et $V(X-Y)=0{,}6$, car on soustrait les variances`, r`$V(X+Y)=V(X-Y)=9$ et $\sigma(X+Y)=3$`, r`$V(X+Y)=9$ et $\sigma(X-Y)=9$`, r`$X+Y$ suit une loi binomiale de paramètre $0{,}5$, donc $V(X+Y)=9$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Premier entier n où l'écart type dépasse 4`, prompt: r`Soit $X_n$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(n\,;\,\frac{1}{3})$, où $n$ est un entier naturel non nul. Quelle est la plus petite valeur de $n$ pour laquelle $\sigma(X_n)>4$ ?`, type: "qcm", options: [r`$49$`, r`$19$`, r`$72$`, r`$73$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Variance d'une somme de deux binomiales de même n`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $X \sim \mathcal{B}(n\,;\,\frac{1}{3})$ et $Y \sim \mathcal{B}(n\,;\,\frac{1}{2})$, où $n$ est un entier naturel non nul. Exprimer $V(X+Y)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "17*n/36", variable: "n" }, difficulty: 6 },
  ],
  "tle-sommes-va-echantillon-s0": [
    { title: r`Reconnaître un échantillon aléatoire`, prompt: r`Parmi les quatre situations suivantes, laquelle produit un échantillon aléatoire de taille $n$ d'une loi de probabilité ?`, type: "qcm", options: [r`On tire simultanément $3$ boules d'une urne qui contient $10$ boules numérotées et on relève les trois numéros obtenus.`, r`On lance $5$ fois de suite, de façon indépendante, un même dé équilibré et on note chaque résultat.`, r`On tire successivement $4$ cartes sans remise d'un jeu de $32$ cartes et on note la valeur de chacune.`, r`On choisit $6$ élèves au hasard, sans remise, parmi les $30$ élèves d'une classe, et on note leur taille.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance d'un dé équilibré à dix faces`, prompt: r`On lance $n$ fois de suite, de façon indépendante, un dé équilibré à dix faces numérotées de $1$ à $10$. Pour tout $i$ compris entre $1$ et $n$, on note $X_i$ le numéro obtenu au $i$-ième lancer. Que vaut $E(X_1)$ ?`, type: "numeric", answer: { type: "numeric", value: 5.5 }, difficulty: 1 },
    { title: r`Variance d'un dé équilibré à quatre faces`, prompt: r`On lance $n$ fois de suite, de façon indépendante, un dé équilibré à quatre faces numérotées $1$, $2$, $3$ et $4$, et on note $X_i$ le numéro obtenu au $i$-ième lancer. Quelle est la valeur de $V(X_1)$ ?`, type: "qcm", options: [r`$\dfrac{15}{2}$, car $E(X_1^2)=\dfrac{15}{2}$`, r`$\dfrac{25}{4}$, soit le carré de l'espérance`, r`$\dfrac{5}{4}$`, r`$\dfrac{5}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Indépendance d'un tirage sans remise`, prompt: r`On tire successivement, sans remise, plusieurs boules d'une urne contenant un nombre fini de boules, et on note $X_i$ le numéro de la boule obtenue au $i$-ième tirage. Les variables $X_1, X_2, \ldots$ sont-elles indépendantes ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Variance du nombre de piles sur un lancer`, prompt: r`On lance $n$ fois de suite une pièce équilibrée, de façon indépendante. Pour tout $i$ compris entre $1$ et $n$, on note $X_i$ la variable égale à $1$ si le $i$-ième lancer donne pile et à $0$ sinon. Que vaut $V(X_1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Variance d'un tirage avec remise dans une urne`, prompt: r`Une urne contient quatre boules : trois portent le numéro $2$ et une porte le numéro $6$. On tire une boule au hasard, on note son numéro, puis on la remet dans l'urne. On répète cette expérience $n$ fois de façon indépendante et on note $X_i$ le numéro obtenu au $i$-ième tirage. Calculer $V(X_1)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Variables aléatoires et valeurs observées`, prompt: r`On s'apprête à lancer $n$ fois un dé équilibré. Pour tout $i$, $X_i$ désigne le numéro du $i$-ième lancer et $x_i$ la valeur effectivement obtenue après l'expérience. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Avant le tirage, les valeurs $x_1,\ldots,x_n$ sont aléatoires, puis elles deviennent des nombres fixes une fois l'expérience réalisée.`, r`Les variables $X_1,\ldots,X_n$ sont des nombres fixes une fois l'expérience réalisée.`, r`Les valeurs observées $x_1,\ldots,x_n$ sont des variables aléatoires de même loi que $X_1$.`, r`Avant l'expérience, les variables $X_1,\ldots,X_n$ sont aléatoires ; après, les valeurs observées $x_1,\ldots,x_n$ sont des nombres fixes.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Espérance d'un dé équilibré à n faces`, prompt: r`Un dé équilibré possède $n$ faces numérotées de $1$ à $n$, où $n$ est un entier supérieur ou égal à $2$. On lance ce dé de façon indépendante et on note $X_i$ le numéro obtenu au $i$-ième lancer. Exprimer $E(X_1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(n+1)/2", variable: "n" }, difficulty: 2 },
    { title: r`Propriétés des variables d'un échantillon`, prompt: r`Soit $X_1,\ldots,X_n$ un échantillon de taille $n$ d'une loi de probabilité d'espérance $\mu$ et de variance $\sigma^2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $n$ est grand, $E(X_1)$ peut être différent de $E(X_n)$.`, r`$V(X_1)=V(X_2)=\sigma^2$.`, r`$X_1$ et $X_2$ sont indépendantes.`, r`$X_1$ et $X_2$ suivent la même loi de probabilité.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Variance d'un dé équilibré à huit faces`, prompt: r`On lance $n$ fois de suite, de façon indépendante, un dé équilibré à huit faces numérotées de $1$ à $8$, et on note $X_i$ le numéro obtenu au $i$-ième lancer. Quelle est la valeur de $V(X_1)$ ?`, type: "qcm", options: [r`$\dfrac{21}{4}$`, r`$\dfrac{51}{2}$, qui est la valeur de $E(X_1^2)$`, r`$\dfrac{27}{4}$`, r`$\dfrac{81}{4}$, qui est le carré de $E(X_1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Variance d'une loi de Bernoulli en fonction de p`, prompt: r`Une expérience aléatoire réussit avec la probabilité $p$, où $p$ est un réel tel que $0<p<1$. On répète cette expérience $n$ fois de façon indépendante et, pour tout $i$ compris entre $1$ et $n$, on note $X_i$ la variable égale à $1$ si la $i$-ième expérience réussit et à $0$ sinon. Exprimer $V(X_1)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p*(1-p)", variable: "p" }, difficulty: 3 },
    { title: r`Variance de X_1 dans un échantillon de taille 20`, prompt: r`Soit $X_1,\ldots,X_{20}$ un échantillon de taille $20$ d'une loi de probabilité de variance $5$. Que vaut $V(X_1)$ ?`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les échantillons et les tirages`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Deux échantillons de même taille issus de la même loi donnent toujours les mêmes valeurs observées.`, r`Dans un échantillon de taille $n$, les variables $X_1$ et $X_n$ sont indépendantes.`, r`La variance $V(X_i)$ dépend de l'indice $i$.`, r`Un tirage successif avec remise donne des variables indépendantes et de même loi.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Variance de la loi uniforme sur les entiers de 1 à n`, prompt: r`Soit $n$ un entier supérieur ou égal à $2$. Un dé équilibré possède $n$ faces numérotées de $1$ à $n$ ; on le lance $n$ fois de suite de façon indépendante et on note $X_i$ le numéro obtenu au $i$-ième lancer. Exprimer $V(X_1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(n^2-1)/12", variable: "n" }, difficulty: 4 },
    { title: r`Variance d'un dé pipé à trois faces`, prompt: r`Un dé spécial possède trois faces numérotées $-1$, $2$ et $5$. Il est pipé de telle sorte qu'en un lancer, la probabilité d'obtenir $-1$ vaut $\dfrac{1}{4}$, celle d'obtenir $2$ vaut $\dfrac{1}{2}$ et celle d'obtenir $5$ vaut $\dfrac{1}{4}$. On lance ce dé $n$ fois de suite de façon indépendante et on note $X_i$ le numéro obtenu au $i$-ième lancer. Calculer $V(X_1)$.`, type: "numeric", answer: { type: "numeric", value: 4.5 }, difficulty: 4 },
    { title: r`Loi de X_2 lors d'un tirage sans remise`, prompt: r`Une urne contient deux boules rouges et trois boules bleues, indiscernables au toucher. On tire successivement deux boules sans remise. On note $X_1=1$ si la première boule est rouge et $X_1=0$ sinon ; de même, $X_2=1$ si la deuxième boule est rouge et $X_2=0$ sinon. Quelles sont l'espérance et la variance de $X_2$ ?`, type: "qcm", options: [r`$E(X_2)=\dfrac{2}{5}$ et $V(X_2)=\dfrac{6}{25}$`, r`$E(X_2)=\dfrac{1}{4}$ et $V(X_2)=\dfrac{3}{16}$, car le second tirage se fait après avoir retiré une boule rouge`, r`$E(X_2)=\dfrac{2}{5}$ et $V(X_2)=\dfrac{4}{25}$`, r`$E(X_2)=\dfrac{1}{2}$ et $V(X_2)=\dfrac{1}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Déterminer n pour une variance donnée`, prompt: r`Une roue est partagée en $n+1$ secteurs angulairement égaux, où $n$ est un entier naturel non nul : un secteur porte le numéro $0$ et les $n$ autres secteurs portent le numéro $1$. On fait tourner la roue et on note $X$ le numéro obtenu. Déterminer l'entier $n$ tel que $V(X)=\dfrac{2}{9}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Vrai ou faux sur les lancers répétés d'un dé équilibré`, prompt: r`On lance $n$ fois de suite un dé équilibré à six faces, de façon indépendante, et on note $X_i$ le numéro obtenu au $i$-ième lancer. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(X_1)=\dfrac{35}{12}n$.`, r`$E(X_n)=3{,}5$.`, r`$X_1$ et $X_2$ sont indépendantes.`, r`$X_1$ et $X_n$ n'ont pas la même loi de probabilité.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 5 },
    { title: r`Variance du gain dans un jeu de tirage avec remise`, prompt: r`Une urne contient cinq boules : trois portent le numéro $1$ et deux portent le numéro $4$. À chaque partie, on tire une boule au hasard, on la remet dans l'urne, puis on recommence : les parties sont indépendantes. Le joueur gagne $2$ € si la boule porte le numéro $4$ et perd $1$ € si elle porte le numéro $1$. On note $G_i$ le gain, éventuellement négatif, du $i$-ième tirage. Quelle est la variance de $G_1$ ?`, type: "qcm", options: [r`$\dfrac{121}{25}$, soit le carré de $E(G_1^2)$`, r`$\dfrac{54}{25}$`, r`$\dfrac{24}{5}$`, r`$\dfrac{11}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Variance d'une indicatrice en fonction de n`, prompt: r`Une urne contient deux boules rouges et $n$ boules blanches, où $n$ est un entier naturel non nul. On tire une boule au hasard, on note sa couleur, puis on la remet dans l'urne. On répète cette expérience $n$ fois de façon indépendante et, pour tout $i$ compris entre $1$ et $n$, on note $X_i$ la variable égale à $1$ si la $i$-ième boule tirée est rouge et à $0$ sinon. Exprimer $V(X_1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2*n/(n+2)^2", variable: "n" }, difficulty: 6 },
  ],
  "tle-sommes-va-echantillon-s1": [
    { title: r`Espérance de la somme sans indépendance`, prompt: r`On considère $n$ variables aléatoires $X_1,\ldots,X_n$ d'espérance $\mu$ et l'on pose $S_n=X_1+\cdots+X_n$. Sans faire d'hypothèse d'indépendance, que vaut $E(S_n)$ ?`, type: "qcm", options: [r`$\mu$`, r`$n^2\mu$`, r`$\dfrac{\mu}{n}$`, r`$n\mu$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Variance d'une somme de 15 variables indépendantes`, prompt: r`On considère $15$ variables aléatoires indépendantes $X_1,\ldots,X_{15}$, toutes de variance $6$. On pose $S_{15}=X_1+\cdots+X_{15}$. Quelle est la variance $V(S_{15})$ ?`, type: "numeric", answer: { type: "numeric", value: 90 }, difficulty: 1 },
    { title: r`La linéarité de l'espérance exige-t-elle l'indépendance ?`, prompt: r`La linéarité de l'espérance, qui affirme que $E(X+Y)=E(X)+E(Y)$, exige-t-elle que les variables aléatoires $X$ et $Y$ soient indépendantes ? Répondre par « oui » ou « non » (le mot « faux » est aussi accepté).`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 1 },
    { title: r`Espérance de S_x en fonction de la taille x`, prompt: r`On considère $x$ variables aléatoires $X_1,\ldots,X_x$ indépendantes, de même loi, chacune d'espérance $7$, où $x$ est un entier strictement positif. On pose $S_x=X_1+\cdots+X_x$. Exprimer l'espérance $E(S_x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "7*x", variable: "x" }, difficulty: 1 },
    { title: r`Rapport des écarts types quand la taille est multipliée par 9`, prompt: r`On note $S_n$ la somme de $n$ variables aléatoires indépendantes de même loi, d'écart type $\sigma>0$. Quel est le rapport $\dfrac{\sigma(S_{9n})}{\sigma(S_n)}$ ?`, type: "qcm", options: [r`$3$`, r`$9$`, r`$81$`, r`$\sqrt{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Espérance et variance de S_n : affirmations vraies ou fausses`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires d'espérance $\mu$ et de variance $\sigma^2$, et $S_n=X_1+\cdots+X_n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(S_n)=n\mu$ sans hypothèse d'indépendance.`, r`Si les $X_i$ sont indépendantes, alors $V(S_n)=n\sigma^2$.`, r`Sans indépendance, on a toujours $V(S_n)=n\sigma^2$.`, r`Si les $X_i$ sont indépendantes, alors $\sigma(S_n)=\sqrt{n}\,\sigma$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Écart type du nombre de piles en 100 lancers`, prompt: r`On lance $100$ fois de suite une pièce équilibrée et l'on note $S_{100}$ le nombre de fois où l'on obtient « pile ». Quelle est la valeur exacte de l'écart type $\sigma(S_{100})$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Écart type de S_x en fonction de x`, prompt: r`Une variable aléatoire $X$ a pour variance $4$. Pour un entier $x\ge 1$, on considère $x$ variables aléatoires $X_1,\ldots,X_x$ indépendantes, de même loi que $X$, et l'on pose $S_x=X_1+\cdots+X_x$. Exprimer l'écart type $\sigma(S_x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*sqrt(x)", variable: "x" }, difficulty: 2 },
    { title: r`Égalité correcte pour l'écart type de la somme`, prompt: r`Un élève affirme que pour $n$ variables aléatoires indépendantes de même écart type $\sigma$, l'écart type de leur somme $S_n$ vaut $n\sigma$. Quelle égalité correcte contredit son affirmation ?`, type: "qcm", options: [r`$\sigma(S_n)=n\sigma$`, r`$V(S_n)=n^2\sigma^2$`, r`$V(S_n)=n\sigma^2$`, r`$\sigma(S_n)=\dfrac{\sigma}{\sqrt{n}}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Condition pour affirmer que V(S_n) = n sigma au carré`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires de variance $\sigma^2>0$ et $S_n=X_1+\cdots+X_n$. Pour pouvoir affirmer que $V(S_n)=n\sigma^2$, on suppose que les variables $X_i$ sont mutuellement ... Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["indépendantes", "indépendante", "indépendance"] }, difficulty: 3 },
    { title: r`Calculs d'espérances et de variances avec X et Y indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=3$, $V(X)=2$, $E(Y)=1$ et $V(Y)=5$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X+Y)=4$`, r`$V(X+Y)=3$`, r`$E(X-Y)=2$`, r`$V(X-Y)=7$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Variance du nombre de boules rouges en x tirages`, prompt: r`Une urne contient $1$ boule rouge et $2$ boules blanches. On tire $x$ fois de suite avec remise, de façon indépendante, et l'on note $S_x$ le nombre de boules rouges obtenues. Exprimer la variance $V(S_x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*x/9", variable: "x" }, difficulty: 3 },
    { title: r`Reconnaître l'affirmation vraie sur la somme S_n`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires d'espérance $\mu$ et de variance $\sigma^2$, et $S_n=X_1+\cdots+X_n$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Sans hypothèse d'indépendance, rien ne garantit que $V(S_n)=n\sigma^2$.`, r`Si les $X_i$ sont indépendantes, alors $\sigma(S_n)=n\sigma$.`, r`Si l'on multiplie $n$ par $4$, alors $V(S_n)$ est multipliée par $2$ pour des variables indépendantes.`, r`L'égalité $E(S_n)=n\mu$ n'est vraie que si les $X_i$ sont indépendantes.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Retrouver la taille n à partir de l'écart type de S_n`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même loi, d'espérance $12$ et d'écart type $2$. On note $S_n=X_1+\cdots+X_n$. On sait que $\sigma(S_n)=10$. Déterminer la valeur de $n$.`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 4 },
    { title: r`Écart type d'une durée totale comportant une pause fixe`, prompt: r`Un automobiliste effectue $x$ étapes, où $x$ est un entier strictement positif. Les durées des étapes, exprimées en heures, sont des variables aléatoires indépendantes, d'espérance $2$ et de variance $0{,}25$. L'automobiliste s'arrête en outre exactement $3$ heures. On note $T$ la durée totale du trajet, pause comprise. Exprimer l'écart type $\sigma(T)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "sqrt(x)/2", variable: "x" }, difficulty: 4 },
    { title: r`Gain total de 100 parties indépendantes`, prompt: r`Un joueur participe à $100$ parties indépendantes. Lors de chaque partie $i$, son gain $G_i$ est une variable aléatoire d'espérance $3$ et de variance $16$. On note $G=G_1+\cdots+G_{100}$ le gain total. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\sigma(G)=1\,600$`, r`$E(G)=300$`, r`$V(G)=1\,600$`, r`$\sigma(G)=40$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Différence de deux sommes partielles S_2n moins S_n`, prompt: r`Soit $X_1,X_2,\ldots$ des variables aléatoires indépendantes, toutes d'espérance $4$ et de variance $3$. Pour $n\ge 1$, on pose $S_n=X_1+\cdots+X_n$ et $D_n=S_{2n}-S_n$. Que valent $E(D_n)$ et $V(D_n)$ ?`, type: "qcm", options: [r`$E(D_n)=0$ et $V(D_n)=3n$`, r`$E(D_n)=4n$ et $V(D_n)=6n$`, r`$E(D_n)=8n$ et $V(D_n)=6n$`, r`$E(D_n)=4n$ et $V(D_n)=3n$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Écart type de S_n connaissant son espérance`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même loi, d'espérance $4{,}5$ et de variance $2{,}5$. On note $S_n=X_1+\cdots+X_n$. On sait que $E(S_n)=180$. Quelle est la valeur de $\sigma(S_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Recette totale de 200 livraisons indépendantes`, prompt: r`Un livreur effectue $200$ livraisons indépendantes. Pour chaque livraison, sa recette est une variable aléatoire d'espérance $12$ euros et d'écart type $5$ euros. On note $C$ la recette totale des $200$ livraisons. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$E(C)=2\,400$ et $\sigma(C)=1\,000$`, r`$E(C)=2\,400$ et $\sigma(C)=50\sqrt{2}\approx 70{,}7$`, r`$E(C)=24\,000$ et $\sigma(C)\approx 70{,}7$`, r`$E(C)=2\,400$ et $\sigma(C)=5\,000$, car on additionne les $200$ variances`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Plus petit entier n tel que l'écart type de S_n atteigne 5`, prompt: r`On lance $n$ fois de suite un dé équilibré à quatre faces numérotées $1$, $2$, $3$ et $4$, et l'on note $S_n$ la somme des $n$ résultats obtenus. Déterminer le plus petit entier $n$ tel que $\sigma(S_n)\ge 5$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
  ],
  "tle-sommes-va-echantillon-s2": [
    { title: r`Définition de la moyenne d'un échantillon`, prompt: r`On considère $n$ variables aléatoires $X_1, \ldots, X_n$ et on note $S_n = X_1 + \cdots + X_n$ leur somme. Par définition, la moyenne $M_n$ de l'échantillon est :`, type: "qcm", options: [r`$M_n = n\,S_n$, car on répète $n$ fois la somme des $X_i$`, r`$M_n = \dfrac{S_n}{n}$`, r`$M_n = \dfrac{S_n}{\sqrt{n}}$`, r`$M_n = \dfrac{n}{S_n}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer la moyenne d'un échantillon de taille 4`, prompt: r`Un échantillon de taille $4$ est constitué des valeurs $12$ ; $15$ ; $9$ et $20$. Calculer la moyenne $M_4$ de cet échantillon.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 1 },
    { title: r`Espérance de la moyenne d'un échantillon de taille 25`, prompt: r`Chaque variable $X_i$ d'un échantillon de taille $n = 25$ a pour espérance $\mu = 8$. Quelle est la valeur de $E(M_{25})$ ?`, type: "qcm", options: [r`$0{,}32$`, r`$40$`, r`$8$`, r`$1{,}6$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Écart type de M_n en fonction de n`, prompt: r`Chaque variable $X_i$ d'un échantillon de taille $n$ a pour écart type $\sigma = 4$. Exprimer l'écart type $\sigma(M_n)$ de la moyenne $M_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4/sqrt(n)", variable: "n" }, difficulty: 1 },
    { title: r`De la variance des X_i à l'écart type de M_16`, prompt: r`Chaque variable $X_i$ d'un échantillon de taille $n = 16$ a pour variance $V(X_i) = 25$. Calculer l'écart type $\sigma(M_{16})$ de la moyenne de cet échantillon.`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 2 },
    { title: r`Espérance et écart type de M_25`, prompt: r`Chaque variable $X_i$ d'un échantillon de taille $n = 25$ a pour espérance $\mu = 10$ et pour écart type $\sigma = 2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$E(M_{25}) = 10$ et $\sigma(M_{25}) = 0{,}4$`, r`$E(M_{25}) = 0{,}4$ et $\sigma(M_{25}) = 10$`, r`$E(M_{25}) = 10$ et $\sigma(M_{25}) = 0{,}08$`, r`$E(M_{25}) = 10$ et $\sigma(M_{25}) = 2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Formules générales pour la moyenne d'un échantillon`, prompt: r`Soit $X_1, \ldots, X_n$ des variables aléatoires indépendantes de même loi, d'espérance $\mu$ et d'écart type $\sigma$, et $M_n = \dfrac{S_n}{n}$ leur moyenne. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(M_n) = \mu$`, r`$V(M_n) = \dfrac{\sigma^2}{n}$`, r`$\sigma(M_n) = \dfrac{\sigma}{n}$`, r`$M_n$ a la même espérance que chaque variable $X_i$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Variance de M_5 en fonction de la variance x`, prompt: r`Chaque variable $X_i$ d'un échantillon de taille $n = 5$ a pour variance $V(X_i) = x$, où $x > 0$. Exprimer la variance $V(M_5)$ de la moyenne de l'échantillon en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x/5", variable: "x" }, difficulty: 2 },
    { title: r`Retrouver l'écart type des X_i à partir de V(M_16)`, prompt: r`Soit $X_1, \ldots, X_{16}$ des variables aléatoires indépendantes de même loi, d'écart type $\sigma > 0$, et $M_{16} = \dfrac{1}{16}\sum_{i=1}^{16} X_i$. On sait que $V(M_{16}) = 2{,}25$. Quelle est la valeur de $\sigma$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Multiplier n pour diviser l'écart type de M_n par 3`, prompt: r`On dispose d'un échantillon de taille $n$ et on souhaite que l'écart type de la moyenne $M_n$ soit divisé par $3$, pour la même loi des $X_i$. Par quel nombre faut-il multiplier la taille de l'échantillon ?`, type: "qcm", options: [r`$3$`, r`$6$`, r`$9$`, r`$27$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Effet d'un quadruplement de la taille de l'échantillon`, prompt: r`Vrai ou faux : si l'on multiplie la taille $n$ de l'échantillon par $4$, alors l'écart type $\sigma(M_n)$ de la moyenne est divisé par $4$. Répondre « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Vérifier quatre valeurs pour un échantillon de taille 36`, prompt: r`On considère $36$ variables aléatoires indépendantes de même loi, d'espérance $\mu = 5$ et d'écart type $\sigma = 3$, et on note $M_{36}$ leur moyenne. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(M_{36}) = \dfrac{5}{36}$`, r`$E(M_{36}) = 5$`, r`$V(M_{36}) = \dfrac{1}{4}$`, r`$\sigma(M_{36}) = \dfrac{1}{2}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Choisir n pour obtenir un écart type imposé`, prompt: r`Soit $X_1, \ldots, X_n$ des variables aléatoires indépendantes, chacune de variance $12$, et $M_n$ leur moyenne. Quelle valeur de $n$ faut-il choisir pour que $\sigma(M_n) = 0{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 4 },
    { title: r`Écart type de M_36 en fonction de l'écart type a`, prompt: r`Chaque variable $X_i$ d'un échantillon de taille $n = 36$ a pour écart type $a$, où $a > 0$. Exprimer l'écart type $\sigma(M_{36})$ de la moyenne de l'échantillon en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a/6", variable: "a" }, difficulty: 4 },
    { title: r`Effet de la taille de l'échantillon sur M_n`, prompt: r`Soit $X_1, \ldots, X_n$ des variables aléatoires indépendantes de même loi, d'espérance $\mu$ et d'écart type $\sigma > 0$, et $M_n$ leur moyenne. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(M_n)$ ne dépend pas de $n$.`, r`Si l'on multiplie $n$ par $4$, alors $\sigma(M_n)$ est divisée par $4$.`, r`Si l'on multiplie $n$ par $9$, alors $V(M_n)$ est divisée par $9$.`, r`Pour tout $n \ge 1$, on a $V(M_n) \le V(X_1)$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Écart type de la moyenne de 20 tirages dans une urne`, prompt: r`Une urne contient quatre jetons numérotés $1$, $2$, $3$ et $4$. On tire $n = 20$ fois de suite un jeton avec remise, de façon indépendante, et on note $M_{20}$ la moyenne des $20$ numéros obtenus. Calculer l'écart type $\sigma(M_{20})$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Écart type de M_25 en fonction de x`, prompt: r`Chaque variable $X_i$ d'un échantillon de taille $n = 25$ a pour variance $V(X_i) = 9x^2$, où $x > 0$. Exprimer l'écart type $\sigma(M_{25})$ de la moyenne de l'échantillon en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x/5", variable: "x" }, difficulty: 5 },
    { title: r`Rapport des tailles d'échantillon pour deux précisions`, prompt: r`Soit $X_1, \ldots, X_n$ des variables aléatoires indépendantes de même loi, de variance $\sigma^2 = 25$, et $M_n$ leur moyenne. On note $n_0$ le plus petit entier tel que $\sigma(M_{n_0}) \le 1$, et $n_1$ le plus petit entier tel que $\sigma(M_{n_1}) \le 0{,}5$. Quelle est la valeur du rapport $\dfrac{n_1}{n_0}$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$8$`, r`$16$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Écart type de la moyenne de 420 lancers d'un dé équilibré`, prompt: r`On lance $n = 420$ fois un dé équilibré à six faces numérotées de $1$ à $6$, de façon indépendante, et on note $M_{420}$ la moyenne des résultats. Pour un lancer, la variance vaut $\dfrac{35}{12}$. Quelle est la valeur exacte de $\sigma(M_{420})$ ?`, type: "qcm", options: [r`$\dfrac{1}{12}$`, r`$\dfrac{1}{144}$`, r`$\dfrac{\sqrt{105}}{6}$`, r`$\dfrac{\sqrt{105}}{2520}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Plus petite taille d'échantillon pour un écart type donné`, prompt: r`Chaque variable $X_i$ d'un échantillon a pour variance $V(X_i) = 144$. On note $M_n$ la moyenne d'un échantillon de taille $n$. Quelle est la plus petite valeur entière de $n$ telle que $\sigma(M_n) \le 0{,}25$ ?`, type: "short", answer: { type: "short", accepted: ["2304", "2 304"] }, difficulty: 6 },
  ],
  "tle-sommes-va-echantillon-s3": [
    { title: r`Espérance de la fréquence observée`, prompt: r`On répète $n$ fois, de façon indépendante, une expérience dans laquelle un événement $A$ a pour probabilité $p = 0{,}35$. On note $F_n$ la fréquence observée de $A$ sur ces $n$ répétitions. Quelle est la valeur de $E(F_n)$ ?`, type: "qcm", options: [r`$0{,}35 \times n$`, r`$\dfrac{0{,}35}{n}$`, r`$0{,}35$`, r`$0{,}65$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Écart type de la fréquence pour 100 essais`, prompt: r`Pour un événement $A$ de probabilité $p = 0{,}36$, on note $F_{100}$ la fréquence observée de $A$ sur $100$ répétitions indépendantes. Calculer l'écart type $\sigma(F_{100})$.`, type: "numeric", answer: { type: "numeric", value: 0.048, tolerance: 0.000001 }, difficulty: 1 },
    { title: r`Effet d'une multiplication de la taille par 100`, prompt: r`On note $\sigma(F_n)$ l'écart type de la fréquence observée d'un événement de probabilité $p$ fixée, sur $n$ répétitions indépendantes. Si l'on multiplie la taille $n$ par $100$, par quel nombre l'écart type $\sigma(F_n)$ est-il divisé ?`, type: "short", answer: { type: "short", accepted: ["10", "dix"] }, difficulty: 1 },
    { title: r`Variance de la fréquence en fonction de n`, prompt: r`Un événement $A$ a pour probabilité $p = 0{,}2$. On répète $n$ fois l'expérience de façon indépendante et on note $F_n$ la fréquence observée de $A$. Exprimer la variance $V(F_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "0.16/n", variable: "n" }, difficulty: 1 },
    { title: r`Espérance du nombre de réalisations`, prompt: r`On répète $60$ fois, de façon indépendante, une expérience dans laquelle un événement $A$ a pour probabilité $p = 0{,}3$. On note $S_{60}$ le nombre de réalisations de $A$. Quelle est la valeur de $E(S_{60})$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$18$`, r`$\dfrac{0{,}3}{60}$`, r`$0{,}18$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Variance de la moyenne de 125 tirages`, prompt: r`Une urne contient quatre boules numérotées $1$, $2$, $3$ et $4$, indiscernables au toucher. On tire $125$ fois une boule avec remise et on note $M_{125}$ la moyenne des numéros obtenus. Calculer la variance $V(M_{125})$.`, type: "numeric", answer: { type: "numeric", value: 0.01, tolerance: 0.000001 }, difficulty: 2 },
    { title: r`Variance de la moyenne quand la variance vaut 4`, prompt: r`Soit $X_1,\ldots,X_{25}$ des variables aléatoires indépendantes de même loi, d'espérance $\mu$ et de variance $\sigma^2 = 4$. On note $M_{25} = \frac{X_1 + \cdots + X_{25}}{25}$ leur moyenne. Quelle est la valeur de $V(M_{25})$ ?`, type: "qcm", options: [r`$4$`, r`$\frac{4}{625}$`, r`$\frac{4}{5}$`, r`$\frac{4}{25}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Formules pour la somme et la moyenne de 36 variables`, prompt: r`Soit $X_1,\ldots,X_{36}$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu = 2$ et de variance $\sigma^2 = 9$. On pose $S_{36} = X_1 + \cdots + X_{36}$ et $M_{36} = \frac{S_{36}}{36}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(S_{36}) = 72$`, r`$V(S_{36}) = 9$`, r`$\sigma(M_{36}) = \frac{1}{2}$`, r`$V(M_{36}) = \frac{1}{4}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Écart type d'une somme de 50 nombres tirés de 1 à 5`, prompt: r`On tire $50$ nombres au hasard, indépendamment et avec remise, dans l'ensemble $\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$, chaque nombre étant équiprobable. On note $S_{50}$ la somme des nombres tirés. Calculer l'écart type $\sigma(S_{50})$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Facteur à appliquer à n pour diviser l'écart type par 5`, prompt: r`Soit $F_n$ la fréquence observée d'un événement de probabilité $p$ sur $n$ répétitions indépendantes. Par quel nombre faut-il multiplier la taille $n$ pour que l'écart type $\sigma(F_n)$ soit divisé par $5$ ?`, type: "short", answer: { type: "short", accepted: ["25", "vingt-cinq"] }, difficulty: 3 },
    { title: r`Taille minimale pour un écart type inférieur à 0,01`, prompt: r`Un événement $A$ a pour probabilité $p = 0{,}25$. On note $F_n$ la fréquence observée de $A$ sur $n$ répétitions indépendantes. Quelle est la plus petite valeur de l'entier $n$ telle que $\sigma(F_n) \le 0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 1875 }, difficulty: 3 },
    { title: r`Effet d'une multiplication de n par 4 sur l'écart type`, prompt: r`Soit $F_n$ la fréquence observée d'un événement de probabilité $p \in ]0\,;\,1[$ sur $n$ répétitions indépendantes. Lorsque l'on remplace la taille $n$ par $4n$, que devient l'écart type $\sigma(F_n)$ ?`, type: "qcm", options: [r`$\sigma(F_n)$ est divisé par $2$`, r`$\sigma(F_n)$ est divisé par $4$`, r`$\sigma(F_n)$ est divisé par $16$`, r`$\sigma(F_n)$ est multiplié par $4$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Écart type de la moyenne en fonction de n`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu = 7$ et de variance $\sigma^2 = 4$. On pose $M_n = \frac{X_1 + \cdots + X_n}{n}$. Exprimer l'écart type $\sigma(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2/sqrt(n)", variable: "n" }, difficulty: 4 },
    { title: r`Nombre de lancers pour un écart type de la moyenne inférieur à 0,1`, prompt: r`On lance $n$ fois un dé équilibré à six faces et on note $M_n$ la moyenne des $n$ résultats obtenus. Quelle est la plus petite valeur de l'entier $n$ telle que $\sigma(M_n) \le 0{,}1$ ?`, type: "numeric", answer: { type: "numeric", value: 292 }, difficulty: 4 },
    { title: r`Propriétés de la fréquence observée`, prompt: r`Dans une expérience où un événement $A$ a pour probabilité $p$, on répète $n$ fois l'expérience de façon indépendante et on note $S_n$ le nombre de réalisations de $A$ et $F_n = \frac{S_n}{n}$ la fréquence observée. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$S_n$ compte le nombre de réalisations de $A$ et $E(S_n) = np$.`, r`Lorsque $n$ est multiplié par $4$, l'écart type $\sigma(F_n)$ est divisé par $2$.`, r`Lorsque $n$ est multiplié par $4$, la variance $V(F_n)$ est divisée par $2$.`, r`$F_n$ prend ses valeurs dans $[0\,;\,1]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Tirage sans remise et additivité de la variance`, prompt: r`Une urne contient $N$ boules dont une proportion $p$ de boules rouges. On tire $n$ boules sans remise ($2 \le n \le N$) et on note $S_n$ le nombre de boules rouges obtenues. Pourquoi la formule $V(S_n) = n\,p(1-p)$ ne s'applique-t-elle pas ici ?`, type: "qcm", options: [r`Les tirages sont indépendants, mais les variables aléatoires n'ont pas la même espérance, ce qui empêche d'additionner les variances.`, r`Sans remise, les tirages ne sont pas indépendants : la variance de la somme n'est pas la somme des variances.`, r`La formule reste valable, car chaque boule tirée a une probabilité $p$ d'être rouge.`, r`Il faudrait remplacer $p(1-p)$ par $p^2$, car le nombre de boules rouges diminue à chaque tirage.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Lancers de dé : somme et moyenne pour 12 lancers`, prompt: r`On lance $12$ fois un dé équilibré à six faces et on note $S_{12}$ la somme des résultats obtenus et $M_{12} = \frac{S_{12}}{12}$ leur moyenne. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(S_{12}) = 42$`, r`$V(S_{12}) = 35$`, r`$\sigma(M_{12}) = \frac{\sqrt{35}}{12}$`, r`$V(M_{12}) = \frac{35}{12}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Écart type de la somme en fonction de n`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu = 3$ et de variance $\sigma^2 = 5$. On pose $S_n = X_1 + \cdots + X_n$. Exprimer l'écart type $\sigma(S_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "sqrt(5*n)", variable: "n" }, difficulty: 5 },
    { title: r`Urne et 80 tirages avec remise : quelle affirmation est vraie`, prompt: r`Une urne contient $20$ boules dont $5$ boules rouges. On tire $80$ fois une boule avec remise et on note $S_{80}$ le nombre de boules rouges obtenues et $F_{80} = \frac{S_{80}}{80}$ leur fréquence. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$\sigma(F_{80}) = \dfrac{\sqrt{15}}{80}$`, r`$V(S_{80}) = \dfrac{3}{16}$`, r`$V(F_{80}) = \dfrac{3}{16}$`, r`$E(S_{80}) = \dfrac{1}{4}$, car chaque tirage a une probabilité $\dfrac{1}{4}$ d'être rouge`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Variance d'une moyenne centrée et réduite`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu = 10$ et de variance $\sigma^2 = 9$. On pose $M_n = \frac{X_1 + \cdots + X_n}{n}$ puis $T_n = \frac{M_n - 10}{3}$. Exprimer la variance $V(T_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/n", variable: "n" }, difficulty: 6 },
  ],
  "tle-sommes-va-methodes-s0": [
    { title: r`Variance d'une indicatrice`, prompt: r`On lance un dé équilibré à six faces et on note $A$ l'événement « obtenir un multiple de $3$ ». Soit $I_A$ l'indicatrice de $A$, égale à $1$ si $A$ est réalisé et à $0$ sinon. Que vaut la variance $V(I_A)$ ?`, type: "qcm", options: [r`$\frac{1}{3}$`, r`$\frac{2}{3}$`, r`$\frac{2}{9}$`, r`$\frac{1}{9}$, car $V(I_A)=p^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance d'un nombre de bonnes réponses`, prompt: r`Un questionnaire comporte $25$ questions. Pour chaque question, un élève a une probabilité $0{,}4$ de répondre correctement, indépendamment des autres questions. Pour $k$ allant de $1$ à $25$, on note $I_k$ la variable égale à $1$ si la question $k$ est réussie et à $0$ sinon, et $X=I_1+\cdots+I_{25}$ le nombre total de bonnes réponses. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X$ le nombre de succès obtenus en répétant $30$ fois, de façon identique et indépendante, une expérience dont la probabilité de succès est $0{,}2$. Ainsi $X$ suit la loi binomiale $\mathcal{B}(30\,;\,0{,}2)$. Quelle est la valeur de $V(X)$ ? Donner un nombre décimal.`, type: "short", answer: { type: "short", accepted: ["4,8"] }, difficulty: 1 },
    { title: r`Variance en fonction du nombre d'épreuves`, prompt: r`On répète $n$ fois, de façon identique et indépendante, une expérience dont la probabilité de succès est $p=\frac{1}{4}$. Soit $X$ le nombre total de succès. Exprimer la variance $V(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n/16", variable: "n" }, difficulty: 1 },
    { title: r`Modéliser des tirages avec remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues, indiscernables au toucher. On tire une boule, on note sa couleur, puis on la remet dans l'urne. On répète cette opération $20$ fois. Soit $X$ le nombre de boules rouges tirées. Quelle proposition est vraie ?`, type: "qcm", options: [r`$X$ suit $\mathcal{B}(20\,;\,0{,}3)$ et $E(X)=6$`, r`$X$ suit $\mathcal{B}(20\,;\,0{,}7)$ et $E(X)=14$`, r`$X$ suit $\mathcal{B}(20\,;\,0{,}3)$ et $E(X)=4{,}2$`, r`$X$ suit la loi de Bernoulli de paramètre $0{,}3$ et $E(X)=0{,}3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance du nombre de boules rouges`, prompt: r`Une urne contient $1$ boule rouge et $2$ boules vertes. On tire une boule avec remise, $18$ fois de suite. Soit $X$ le nombre de boules rouges obtenues. Calculer la variance $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Propriétés d'une somme de Bernoulli indépendantes`, prompt: r`On répète $n$ fois, de façon indépendante, une même expérience de Bernoulli dont la probabilité de succès est $p\in\,]0\,;\,1[$. On note $X$ le nombre total de succès. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$.`, r`$E(X)=np(1-p)$.`, r`$V(X)=np(1-p)$.`, r`$\sigma(X)=\sqrt{np(1-p)}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Variance d'une somme de 20 indicatrices`, prompt: r`On considère $X=I_1+I_2+\cdots+I_{20}$, où $I_1,\ldots,I_{20}$ sont des variables de Bernoulli indépendantes de même paramètre $p$, avec $0<p<1$. Exprimer la variance $V(X)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "20*p*(1-p)", variable: "p" }, difficulty: 2 },
    { title: r`Pièces défectueuses dans un lot`, prompt: r`Dans un atelier, chaque pièce produite est défectueuse avec la probabilité $0{,}05$, indépendamment des autres. On prélève $40$ pièces et on note $X$ le nombre de pièces défectueuses. Quelle proposition est vraie ?`, type: "qcm", options: [r`$X$ suit la loi binomiale $\mathcal{B}(40\,;\,0{,}95)$, car $0{,}95$ est la probabilité qu'une pièce soit conforme.`, r`$E(X)=0{,}05$.`, r`$V(X)=2$.`, r`$E(X)=2$ et $V(X)=1{,}9$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Écart type d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(50\,;\,0{,}2)$. Calculer l'écart type $\sigma(X)$ et donner sa valeur arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 2.83, tolerance: 0.005 }, difficulty: 3 },
    { title: r`QCM à cinq choix : espérance, variance, écart type`, prompt: r`Un questionnaire comporte $10$ questions à choix multiples. Chaque question propose $5$ réponses possibles, dont une seule est correcte. Un élève répond au hasard à chaque question, indépendamment des autres. On note $X$ le nombre de bonnes réponses. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$X$ suit la loi binomiale $\mathcal{B}(10\,;\,0{,}2)$.`, r`$E(X)=2$.`, r`$V(X)=1{,}6$.`, r`$\sigma(X)=1{,}6$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variance avec paramètre variable`, prompt: r`Soit $x$ un réel tel que $0<x<1$. On répète $15$ fois, de façon identique et indépendante, une expérience dont la probabilité de succès est $x$. On note $X$ le nombre total de succès. Exprimer la variance $V(X)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "15*x*(1-x)", variable: "x" }, difficulty: 3 },
    { title: r`Tirage sans remise : une somme d'indicatrices indépendantes ?`, prompt: r`Une urne contient $2$ boules rouges et $8$ boules blanches, indiscernables au toucher. On tire simultanément $3$ boules au hasard et on note $X$ le nombre de boules rouges obtenues. Peut-on écrire $X$ comme une somme de $3$ variables de Bernoulli indépendantes de paramètre $0{,}2$ ?`, type: "qcm", options: [r`Oui, car chaque boule tirée a une probabilité $0{,}2$ d'être rouge et $X$ suit donc $\mathcal{B}(3\,;\,0{,}2)$.`, r`Non, car les trois tirages ne sont pas indépendants : $X$ ne suit pas une loi binomiale.`, r`Oui, car les trois indicatrices sont indépendantes et ont pour paramètre $0{,}2$.`, r`Non, car $X$ ne peut prendre que les valeurs $0$ et $1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Retrouver le paramètre à partir de l'espérance et de la variance`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(n\,;\,p)$, avec $n\ge1$ entier et $0<p<1$. On sait que $E(X)=12$ et $V(X)=9$. Déterminer la valeur de $p$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Comparer variance et espérance d'une somme`, prompt: r`Soit $x$ un réel tel que $0<x<1$. On considère $X=I_1+\cdots+I_{10}$, somme de $10$ variables de Bernoulli indépendantes de même paramètre $x$. Exprimer $V(X)-E(X)$ en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "-10*x^2", variable: "x" }, difficulty: 4 },
    { title: r`Situations modélisables par une somme de Bernoulli indépendantes`, prompt: r`Dans lesquelles de ces situations la variable $X$ peut-elle s'écrire comme une somme de variables de Bernoulli indépendantes et de même paramètre ?`, type: "multi", options: [r`On lance $20$ fois un dé équilibré et $X$ compte le nombre de fois où l'on obtient un $6$.`, r`On tire simultanément $5$ cartes d'un jeu de $32$ cartes et $X$ compte le nombre d'as obtenus.`, r`On lance $15$ fois une pièce truquée qui donne « pile » avec la probabilité $0{,}7$, et $X$ compte le nombre de « pile ».`, r`Chaque jour, un magasin reçoit au moins un client avec la probabilité $0{,}3$, indépendamment des autres jours ; sur $10$ jours, $X$ compte les jours avec au moins un client.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Deux stratégies au QCM : comparer espérance et variance`, prompt: r`Un QCM comporte $12$ questions offrant chacune $4$ réponses possibles, dont une seule est correcte. Un élève utilise l'une des deux stratégies suivantes. Stratégie 1 : il répond au hasard à chaque question. Stratégie 2 : pour chaque question, il élimine d'abord une réponse qu'il sait fausse, puis choisit au hasard parmi les trois réponses restantes. Dans les deux cas, ses choix sont indépendants d'une question à l'autre. On note $X_1$ et $X_2$ les nombres de bonnes réponses obtenus avec les stratégies 1 et 2. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'espérance augmente et la variance diminue.`, r`L'espérance augmente et la variance augmente.`, r`L'espérance reste la même et la variance augmente.`, r`L'espérance augmente de $1$ et la variance est divisée par $2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Retrouver une probabilité à partir de la variance`, prompt: r`On lance $100$ fois une pièce truquée, de façon indépendante. À chaque lancer, la probabilité d'obtenir « face » est $p$, avec $0<p<1$. Soit $X$ le nombre de « face » obtenus. On sait que $V(X)=21$. Déterminer $p$, sachant que $p<0{,}5$.`, type: "short", answer: { type: "short", accepted: ["0,3"] }, difficulty: 5 },
    { title: r`Gain total à une loterie : espérance et variance`, prompt: r`Un joueur participe à $50$ parties indépendantes d'une loterie. À chaque partie, il gagne $2$ euros avec la probabilité $0{,}1$ et ne gagne rien avec la probabilité $0{,}9$. On note $X$ le nombre de parties gagnées et $G=2X$ le gain total, en euros. Quelle proposition est vraie ?`, type: "qcm", options: [r`$E(G)=10$ et $V(G)=18$, donc $\sigma(G)\approx4{,}24$.`, r`$E(G)=10$ et $V(G)=9$.`, r`$E(G)=5$ et $V(G)=4{,}5$.`, r`$E(G)=20$ et $V(G)=36$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Nombre de lancers pour un écart type minimal`, prompt: r`On lance $n$ fois un dé équilibré, de façon indépendante, et on note $X$ le nombre de fois où l'on obtient la face $1$. Quelle est la plus petite valeur de l'entier $n$ telle que l'écart type $\sigma(X)$ soit supérieur ou égal à $3$ ?`, type: "numeric", answer: { type: "numeric", value: 65 }, difficulty: 6 },
  ],
  "tle-sommes-va-methodes-s1": [
    { title: r`Espérance d'une somme de deux variables`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires définies sur un même univers, avec $E(X)=4$ et $E(Y)=7$. Quelle est la valeur de $E(X+Y)$ ?`, type: "qcm", options: [r`$11$, mais seulement si $X$ et $Y$ sont indépendantes`, r`$28$`, r`$11$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance d'une transformation affine`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=2{,}5$. Calculer $E(4X-3)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Indépendance et linéarité de l'espérance`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires non indépendantes. Que peut-on affirmer sur $E(X+Y)$ ?`, type: "qcm", options: [r`Elle vaut toujours $E(X)+E(Y)$, même sans indépendance.`, r`Elle vaut $E(X)+E(Y)$ uniquement lorsque $X$ et $Y$ sont indépendantes.`, r`Elle vaut toujours $E(X)\times E(Y)$.`, r`On ne peut pas la déterminer sans connaître la loi du couple $(X;Y)$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance d'une indicatrice`, prompt: r`Une urne contient $12$ boules rouges et $8$ boules bleues, indiscernables au toucher. On tire une boule au hasard et on note $I$ l'indicatrice de l'événement « la boule tirée est rouge ». Que vaut $E(I)$ ?`, type: "short", answer: { type: "short", accepted: ["0,6", "3/5"] }, difficulty: 1 },
    { title: r`Linéarité sur une combinaison de trois variables`, prompt: r`Soient $X$, $Y$ et $Z$ trois variables aléatoires telles que $E(X)=3$, $E(Y)=-1$ et $E(Z)=5$. Calculer $E(2X-Y+3Z)$.`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 2 },
    { title: r`Égalités toujours vraies avec l'espérance`, prompt: r`Quelles égalités sont vraies pour toutes variables aléatoires $X$, $Y$ et $Z$ définies sur un même univers ?`, type: "multi", options: [r`$E(2X-Y)=2E(X)-E(Y)$`, r`$E(XYZ)=E(X)E(Y)E(Z)$`, r`$E(3-X+2Z)=3-E(X)+2E(Z)$`, r`$E\left(\frac{X+Y}{2}\right)=\frac{E(X)+E(Y)}{2}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Espérance d'une indicatrice de probabilité 0,35`, prompt: r`Soit $I$ l'indicatrice d'un événement $A$ de probabilité $P(A)=0{,}35$. Que vaut $E(I)$ ?`, type: "qcm", options: [r`$0$, car $I$ ne prend que les valeurs $0$ et $1$`, r`$0,5$, car les valeurs $0$ et $1$ seraient équiprobables`, r`$1$`, r`$0,35$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Somme des faces de trois dés`, prompt: r`On lance trois dés équilibrés à six faces et on note $S$ la somme des trois numéros obtenus. Calculer $E(S)$.`, type: "numeric", answer: { type: "numeric", value: 10.5 }, difficulty: 2 },
    { title: r`Espérance d'un gain défini par une affine`, prompt: r`Soit $X$ une variable aléatoire d'espérance $E(X)=x$. On pose $Y=10-4X$. Exprimer $E(Y)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "10-4*x", variable: "x" }, difficulty: 3 },
    { title: r`Hypothèse inutile pour additionner les espérances`, prompt: r`On écrit $X=X_1+X_2+\cdots+X_n$, puis on calcule $E(X)$ en additionnant les espérances $E(X_k)$. Quelle hypothèse sur les variables $X_1,\ldots,X_n$ serait inutile ici ? Répondre en un mot.`, type: "short", answer: { type: "short", accepted: ["indépendance"] }, difficulty: 3 },
    { title: r`Lettres placées au hasard dans les enveloppes`, prompt: r`Un secrétaire place au hasard $n$ lettres dans $n$ enveloppes déjà adressées ($n\ge 1$). Soit $X$ le nombre de lettres mises dans la bonne enveloppe. Quelle est la valeur de $E(X)$ ?`, type: "qcm", options: [r`$0$ pour tout $n\ge 2$`, r`$1$ pour tout $n\ge 1$`, r`$\frac{1}{n}$ pour tout $n\ge 1$`, r`On ne peut pas la calculer, car les indicatrices ne sont pas indépendantes.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Espérance d'une indicatrice en fonction de l'effectif`, prompt: r`Une roue de loterie comporte $x$ secteurs gagnants et $10$ secteurs perdants, tous équiprobables, où $x$ est un entier compris entre $1$ et $10$. Soit $X$ la variable aléatoire égale à $1$ si la roue s'arrête sur un secteur gagnant et à $0$ sinon. Exprimer $E(X)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x/(x+10)", variable: "x" }, difficulty: 3 },
    { title: r`Boules numérotées et cases numérotées`, prompt: r`On répartit au hasard $n$ boules numérotées $1,\ldots,n$ dans $n$ cases numérotées $1,\ldots,n$, une boule par case. Pour chaque $k$, $I_k$ est l'indicatrice de l'événement « la boule $k$ est dans la case $k$ ». Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(I_k)=\frac{1}{n}$ pour tout $k$.`, r`$E(I_1+\cdots+I_n)=n$`, r`Les variables $I_k$ ne sont pas indépendantes, mais $E(I_1+\cdots+I_n)=E(I_1)+\cdots+E(I_n)$.`, r`$E(I_1+\cdots+I_n)=1$ pour tout $n\ge 1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Cinq urnes aux compositions différentes`, prompt: r`On dispose de cinq urnes. Pour $k$ allant de $1$ à $5$, l'urne numéro $k$ contient $k$ boules rouges et $10-k$ boules blanches. On tire une boule au hasard dans chaque urne et on note $X$ le nombre de boules rouges obtenues. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Espérance d'une somme de variables non identiquement distribuées`, prompt: r`Soit $n\ge 2$ un entier. On considère $n$ variables aléatoires $X_1,\ldots,X_n$ telles que $E(X_k)=\frac{k}{n}$ pour tout $k$ compris entre $1$ et $n$. Exprimer $E(X_1+\cdots+X_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(n+1)/2", variable: "n" }, difficulty: 4 },
    { title: r`Gain moyen au jeu de cartes`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. On gagne $5$ euros si la carte est un as, $2$ euros si c'est un roi, et on perd $3$ euros dans tous les autres cas. Soit $G$ le gain obtenu. Que vaut $E(G)$ ?`, type: "qcm", options: [r`$-\frac{11}{8}$`, r`$\frac{7}{8}$`, r`$-3$`, r`$\frac{11}{8}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des dés et nombre de six`, prompt: r`On lance $20$ dés équilibrés à six faces. On note $X$ la somme des numéros obtenus et $Y$ le nombre de dés affichant un $6$. Calculer $E(X-3Y)$.`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 5 },
    { title: r`Linéarité dans deux situations de dénombrement`, prompt: r`Situation 1 : un sac contient $n$ jetons dont $3$ rouges et $n-3$ blancs ($n\ge 4$) ; on tire simultanément $3$ jetons et $X$ est le nombre de jetons rouges obtenus. Situation 2 : on lance $n$ dés équilibrés à six faces et $X$ est le nombre de dés affichant un $6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans la situation 1, $E(X)=\frac{9}{n}$.`, r`Dans la situation 2, $E(X)=\frac{n}{6}$.`, r`Dans la situation 2, l'égalité $E(X)=\frac{n}{6}$ exige que les lancers soient indépendants.`, r`Dans la situation 1, on peut écrire $X=I_1+I_2+I_3$ où $I_j$ est l'indicatrice « le $j$-ième jeton tiré est rouge ».`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Étages sans descente dans un ascenseur`, prompt: r`Un ascenseur dessert $n$ étages ($n\ge 2$). Il part du rez-de-chaussée avec $n$ personnes ; chaque personne descend à un étage choisi au hasard, indépendamment des autres. Soit $X$ le nombre d'étages où personne ne descend. Exprimer $E(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*((n-1)/n)^n", variable: "n" }, difficulty: 6 },
    { title: r`Cases dont le numéro est dépassé par le nombre placé`, prompt: r`On dispose au hasard les nombres $1,2,\ldots,n$ dans $n$ cases numérotées $1,\ldots,n$, un nombre par case ($n\ge 2$). Soit $X$ le nombre de cases pour lesquelles le nombre placé dépasse le numéro de la case. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$\frac{n-1}{2}$`, r`$\frac{n}{2}$`, r`$\frac{1}{n}$`, r`$n-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-sommes-va-methodes-s2": [
    { title: r`Variance de 3X - 2Y`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=4$ et $V(Y)=5$. Quelle est la valeur de $V(3X-2Y)$ ?`, type: "qcm", options: [r`$16$`, r`$22$`, r`$56$`, r`$46$, en oubliant de mettre le coefficient $-2$ au carré`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Variance de 2X + Y`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=6$ et $V(Y)=2$. Quelle est la valeur de $V(2X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 1 },
    { title: r`Variance d'une somme de trois variables iid`, prompt: r`Soient $X_1$, $X_2$ et $X_3$ trois variables aléatoires indépendantes et de même loi, avec $V(X_1)=7$. Quelle est la valeur de $V(X_1+X_2+X_3)$ ?`, type: "short", answer: { type: "short", accepted: ["21"] }, difficulty: 1 },
    { title: r`Variance de aX + Y en fonction de a`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=3$ et $V(Y)=5$. Exprimer la variance de $aX+Y$, où $a$ est un réel, en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "3*a^2+5", variable: "a" }, difficulty: 1 },
    { title: r`Égalités vraies pour deux variables indépendantes`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes admettant une variance. Laquelle des quatre égalités suivantes est toujours vraie ?`, type: "qcm", options: [r`$\sigma(X+Y)=\sigma(X)+\sigma(Y)$, car les écarts types s'additionnent`, r`$V(X-Y)=V(X)-V(Y)$`, r`$V(2X+Y)=2V(X)+V(Y)$`, r`$\sigma(X+Y)=\sqrt{\sigma(X)^2+\sigma(Y)^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Variance d'un gain total sur 50 parties`, prompt: r`Un joueur participe à $50$ parties indépendantes d'un jeu. À chaque partie, son gain $X_i$ est une variable aléatoire de variance $12$ (en euros au carré). Le gain total est $S=X_1+\cdots+X_{50}$. Quelle est la variance de $S$ ?`, type: "numeric", answer: { type: "numeric", value: 600 }, difficulty: 2 },
    { title: r`Variance de 4X - Y + 3`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=2$ et $V(Y)=8$. On pose $Z=4X-Y+3$. Quelle est la valeur de $V(Z)$ ?`, type: "qcm", options: [r`$40$`, r`$24$`, r`$16$`, r`$43$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance d'une combinaison de trois variables iid`, prompt: r`Soient $X_1$, $X_2$ et $X_3$ trois variables aléatoires indépendantes et de même loi, de variance $v$ (où $v>0$). Exprimer la variance de $2X_1-X_2+3X_3$ en fonction de $v$.`, type: "expression", answer: { type: "expression", expected: "14*v", variable: "v" }, difficulty: 2 },
    { title: r`Situations où l'on peut additionner les variances`, prompt: r`Dans lesquelles des situations suivantes peut-on affirmer que les variables aléatoires considérées sont indépendantes, ce qui permet d'additionner leurs variances ?`, type: "multi", options: [r`Deux tirages successifs avec remise dans une même urne.`, r`Deux tirages successifs sans remise dans une même urne.`, r`Les répétitions indépendantes d'une même expérience.`, r`Les erreurs de mesure de deux appareils dont les sources d'erreur sont indépendantes.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Variance de la moyenne de 50 variables`, prompt: r`Soient $X_1,\ldots,X_{50}$ des variables aléatoires indépendantes, de même variance $8$. On pose $M=\dfrac{X_1+\cdots+X_{50}}{50}$. Quelle est la variance de $M$ ?`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 3 },
    { title: r`Écart type de la moyenne de 100 mesures`, prompt: r`Pour estimer une longueur, un technicien effectue $100$ mesures indépendantes. Chaque mesure a pour espérance la longueur réelle et pour écart type $2$ cm. Il retient la moyenne $M$ de ses $100$ mesures. Quel est l'écart type de $M$, en cm ?`, type: "qcm", options: [r`$0{,}04$, c'est la variance de $M$ : on a oublié de prendre la racine carrée`, r`$0{,}2$`, r`$2$, car faire la moyenne ne change pas l'écart type`, r`$20$, car on a multiplié par $\sqrt{100}$ au lieu de diviser`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Écart type du coût total de 100 contrats`, prompt: r`Un assureur couvre $100$ contrats indépendants. Le coût $X_i$ du $i$-ième contrat, en euros, a pour espérance $120$ et pour écart type $250$. Soit $S=X_1+\cdots+X_{100}$ le coût total. Quelle est l'écart type de $S$, en euros ?`, type: "numeric", answer: { type: "numeric", value: 2500 }, difficulty: 3 },
    { title: r`Variance de M + D pour deux variables indépendantes`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=v$ et $V(Y)=2v$, avec $v>0$. On pose $M=\dfrac{X+Y}{2}$ et $D=X-Y$. Exprimer la variance de $M+D$ en fonction de $v$.`, type: "expression", answer: { type: "expression", expected: "11*v/4", variable: "v" }, difficulty: 4 },
    { title: r`Rang minimal pour un écart type supérieur à 10`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires indépendantes et de même loi, avec $\sigma(X_i)=3$ pour tout $i$. On pose $S_n=X_1+\cdots+X_n$. Quelle est la plus petite valeur de l'entier $n$ telle que $\sigma(S_n)>10$ ?`, type: "short", answer: { type: "short", accepted: ["12"] }, difficulty: 4 },
    { title: r`Comparer V(X+Y) et V(X-Y)`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes de même variance $V$ (avec $V>0$). On pose $S=X+Y$ et $D=X-Y$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$V(S)=0$, car $E(X-Y)=0$ lorsque $X$ et $Y$ ont la même loi`, r`$V(S)=V(D)=2V$`, r`$V(S)=2V$ et $V(D)=0$`, r`$V(S)=4V$, car $S$ est la somme de deux variables`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Propriétés de la variance d'une somme`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires indépendantes admettant une variance. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(X_1+\cdots+X_n)=V(X_1)+\cdots+V(X_n)$`, r`Si de plus les variables sont de même loi, alors $V(X_1+\cdots+X_n)=nV(X_1)$.`, r`Pour tous réels $a_1,\ldots,a_n$, $V(a_1X_1+\cdots+a_nX_n)=a_1V(X_1)+\cdots+a_nV(X_n)$.`, r`$\sigma(X_1+\cdots+X_n)=\sqrt{V(X_1)+\cdots+V(X_n)}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Variance de la somme de douze dés`, prompt: r`On lance $12$ dés cubiques équilibrés, de façon indépendante. Pour chaque dé $i$, on note $X_i$ le numéro obtenu. Soit $S=X_1+\cdots+X_{12}$ la somme des numéros. Quelle est la variance de $S$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 5 },
    { title: r`Variance de S = X + Y et de D = 2X - Y`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=4$ et $V(Y)=9$. On pose $S=X+Y$ et $D=2X-Y$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(S)=13$`, r`$V(D)=25$`, r`$V(S+D)=V(S)+V(D)=38$, car $S$ et $D$ sont des combinaisons linéaires de $X$ et $Y$.`, r`$\sigma(D)=5$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Coefficient minimisant la variance d'une combinaison`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=1$ et $V(Y)=4$. Pour un réel $a$, on pose $Z=aX+(1-a)Y$. Quelle valeur de $a$ rend la variance de $Z$ minimale ?`, type: "qcm", options: [r`$\dfrac{1}{2}$`, r`$\dfrac{1}{5}$`, r`$\dfrac{4}{3}$`, r`$\dfrac{4}{5}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Variance de 3S - X1 pour quatre variables iid`, prompt: r`Soient $X_1$, $X_2$, $X_3$ et $X_4$ quatre variables aléatoires indépendantes et de même loi, de variance $x$ (avec $x>0$). On pose $S=X_1+X_2+X_3+X_4$ puis $T=3S-X_1$. Exprimer la variance de $T$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "31*x", variable: "x" }, difficulty: 6 },
  ],
  "tle-sommes-va-methodes-s3": [
    { title: r`Modéliser un nombre de « 6 » par une loi binomiale`, prompt: r`On lance $50$ fois un dé équilibré, de façon indépendante. On note $X$ le nombre de fois où le « 6 » apparaît. Quelle affirmation est exacte ?`, type: "qcm", options: [r`$X$ suit la loi uniforme sur $\{0\,;\,1\,;\,\ldots\,;\,50\}$`, r`$X$ suit la loi binomiale $\mathcal{B}\left(50\,;\,\frac{5}{6}\right)$`, r`$X$ suit la loi binomiale $\mathcal{B}\left(50\,;\,\frac{1}{6}\right)$`, r`$X$ suit la loi binomiale $\mathcal{B}\left(50\,;\,\frac{1}{6}\right)$ et $E(X)=50\times\frac{5}{6}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance d'une combinaison linéaire`, prompt: r`Deux variables aléatoires $X$ et $Y$, non nécessairement indépendantes, vérifient $E(X)=7$ et $E(Y)=4$. Calculer $E(2X+3Y-5)$.`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 1 },
    { title: r`Écart type et racine carrée de la variance`, prompt: r`Une variable aléatoire $X$ vérifie $V(X)=16$. Quelle est la valeur de son écart type $\sigma(X)$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 1 },
    { title: r`Variance d'une transformation affine`, prompt: r`Soit $X$ une variable aléatoire de variance $V(X)=4$. Exprimer $V(aX+3)$ en fonction du réel $a$.`, type: "expression", answer: { type: "expression", expected: "4*a^2", variable: "a" }, difficulty: 1 },
    { title: r`Écart type de la somme de deux variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=5$ et $V(Y)=3$. Quelle est la valeur exacte de $\sigma(X+Y)$ ?`, type: "qcm", options: [r`$8$`, r`$2\sqrt{2}$`, r`$\sqrt{5}+\sqrt{3}$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Écart type d'une recette proportionnelle au nombre de clients`, prompt: r`Le nombre $X$ de clients d'un magasin en une heure a pour espérance $E(X)=12$ et pour écart type $\sigma(X)=3$. Chaque client dépense $2$ euros, de sorte que la recette horaire est $R=2X$ (en euros). Calculer l'écart type $\sigma(R)$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Propriétés vraies et fausses de la variance`, prompt: r`À propos de l'espérance et de la variance de sommes de variables aléatoires, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$.`, r`Pour toutes variables aléatoires $X$ et $Y$, $V(X+Y)=V(X)+V(Y)$.`, r`Si $X_1,\ldots,X_n$ sont indépendantes et de même loi, alors $V(X_1+\cdots+X_n)=n^2V(X_1)$.`, r`Pour tous réels $a$ et $b$, $\sigma(aX+b)=\lvert a\rvert\,\sigma(X)$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Espérance d'une transformation affine`, prompt: r`Soit $X$ une variable aléatoire d'espérance $E(X)=7$. Exprimer $E(aX+5)$ en fonction du réel $a$.`, type: "expression", answer: { type: "expression", expected: "7*a+5", variable: "a" }, difficulty: 2 },
    { title: r`Écart type de la fréquence de « face »`, prompt: r`On lance $400$ fois une pièce équilibrée, de façon indépendante. On note $X$ le nombre de « face » obtenus et $F=\frac{X}{400}$ la fréquence de « face ». Calculer l'écart type $\sigma(F)$.`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 3 },
    { title: r`Interpréter une espérance et un écart type`, prompt: r`Dans un lot de $500$ pièces, on note $X$ le nombre de pièces défectueuses. Une étude statistique donne $E(X)=12{,}5$ et $\sigma(X)\approx3{,}5$. Quelle phrase interprète correctement ces deux valeurs ?`, type: "qcm", options: [r`En moyenne, un lot contient $12{,}5$ pièces défectueuses, avec une dispersion typique d'environ $3{,}5$ pièces.`, r`En moyenne, un lot contient $3{,}5$ pièces défectueuses, avec une dispersion typique d'environ $12{,}5$ pièces autour de cette moyenne.`, r`Chaque lot contient exactement $12{,}5$ pièces défectueuses.`, r`La variance du nombre de pièces défectueuses vaut environ $3{,}5$ pièces au carré et l'écart type vaut $12{,}5$ pièces.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Écart type d'un nombre de « 6 » sur 360 lancers`, prompt: r`On lance $360$ fois un dé équilibré, de façon indépendante. On note $X$ le nombre de « 6 » obtenus. Calculer $\sigma(X)$ et donner l'arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 7.07, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Additivité des variances et indépendance`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $V(X)=3$, $V(Y)=5$ et $V(X+Y)=4$. L'égalité $V(X+Y)=V(X)+V(Y)$ est-elle vérifiée ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Retrouver l'écart type à partir de l'espérance`, prompt: r`On répète $100$ fois une même expérience de Bernoulli, de façon indépendante, et on note $X$ le nombre de succès. On sait que $E(X)=40$. Quelle est la valeur exacte de $\sigma(X)$ ?`, type: "qcm", options: [r`$24$`, r`$\sqrt{40}$`, r`$20$`, r`$2\sqrt{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Variance d'une loi binomiale de paramètre variable`, prompt: r`Soit $x$ un réel de l'intervalle $[0\,;\,1]$. On considère une variable aléatoire $X$ qui suit la loi binomiale $\mathcal{B}(50\,;\,x)$. Exprimer la variance $V(X)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "50*x*(1-x)", variable: "x" }, difficulty: 4 },
    { title: r`Les règles d'une rédaction rigoureuse`, prompt: r`À propos de la rédaction d'une réponse sur une somme de variables aléatoires, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour additionner les variances de deux variables, il faut avoir vérifié qu'elles sont indépendantes.`, r`La variance d'une somme de variables aléatoires indépendantes est égale à la somme de leurs variances.`, r`La linéarité de l'espérance exige que les variables aléatoires soient indépendantes.`, r`Une réponse complète se termine par une phrase qui interprète la moyenne et la dispersion typique dans le contexte de l'énoncé.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Variance du nombre de cadeaux bien reçus`, prompt: r`Lors d'un échange de cadeaux, $10$ personnes déposent chacune un cadeau, puis les cadeaux sont redistribués au hasard : chaque personne reçoit un seul cadeau et toutes les attributions possibles sont équiprobables. On note $X$ le nombre de personnes qui reçoivent leur propre cadeau. Montrer que $E(X)=1$, puis calculer $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Variance de la somme et de la moyenne de n variables`, prompt: r`Soit $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même espérance $m$ et de même variance $v>0$. On pose $S=X_1+\cdots+X_n$ et $M=\frac{S}{n}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$V(S)=n^2v$ et $V(M)=v$`, r`$V(S)=nv$ et $V(M)=\dfrac{v}{n}$`, r`$V(S)=nv$ et $V(M)=\dfrac{v}{n^2}$`, r`$V(S)=\sqrt{n}\,v$ et $V(M)=\dfrac{v}{\sqrt{n}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Variance d'une somme de deux compteurs non indépendants`, prompt: r`Soit $x$ un entier naturel non nul. On lance $x$ fois un dé équilibré, de façon indépendante. On note $X$ le nombre de « 6 » obtenus et $Y$ le nombre de « 5 » obtenus. Exprimer $V(X+Y)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*x/9", variable: "x" }, difficulty: 5 },
    { title: r`Écart type du nombre de faces et de la fréquence`, prompt: r`On lance $250$ fois une pièce truquée donnant « face » avec la probabilité $p=0{,}36$, de façon indépendante. On note $X$ le nombre de « face » et $F=\frac{X}{250}$ la fréquence de « face ». Quelle affirmation est vraie ?`, type: "qcm", options: [r`$\sigma(X)\approx 57{,}6$ faces et $\sigma(F)\approx 0{,}030$`, r`$\sigma(X)\approx 7{,}59$ faces et $\sigma(F)\approx 0{,}0009$`, r`$\sigma(X)\approx 7{,}59$ faces et $\sigma(F)\approx 0{,}030$`, r`$\sigma(X)\approx 15{,}18$ faces et $\sigma(F)\approx 0{,}061$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur un contrôle de pièces défectueuses`, prompt: r`Dans une usine, chaque pièce produite est défectueuse avec la probabilité $0{,}05$, indépendamment des autres. On prélève $200$ pièces et on note $X$ le nombre de pièces défectueuses. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$X$ suit la loi binomiale $\mathcal{B}(200\,;\,0{,}05)$.`, r`$\sigma(X)=9{,}5$ pièces, donc la dispersion typique autour de la moyenne est d'environ $9{,}5$ pièces.`, r`$V(X)=9{,}5$ pièces au carré et $\sigma(X)=\sqrt{9{,}5}\approx3{,}08$ pièces.`, r`En moyenne, un lot de $200$ pièces contient $10$ pièces défectueuses, avec une dispersion typique d'environ $3{,}1$ pièces autour de cette moyenne.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s3": [
    { title: r`Espérance d'une variable à trois valeurs`, prompt: r`Soit $X$ la variable aléatoire qui prend les valeurs $0$, $1$ et $2$ avec les probabilités respectives $0,2$, $0,5$ et $0,3$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.1 }, difficulty: 1 },
    { title: r`Linéarité de l'espérance sans indépendance`, prompt: r`Vrai ou faux : pour deux variables aléatoires $X$ et $Y$ définies sur le même univers, on a $E(X+Y)=E(X)+E(Y)$ même si $X$ et $Y$ ne sont pas indépendantes.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Calculer $E(X+Y)$ avec $E(X)=3$ et $E(Y)=5$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires telles que $E(X)=3$ et $E(Y)=5$. Que vaut $E(X+Y)$ ?`, type: "qcm", options: [r`$15$`, r`$2$`, r`$8$`, r`$-2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $E(4X)$ avec $E(X)=2,5$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=2,5$. Que vaut $E(4X)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Calculer $E(3X+1)$ avec $E(X)=2$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=2$. Que vaut $E(3X+1)$ ?`, type: "qcm", options: [r`$6$`, r`$7$`, r`$3$`, r`$16$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer $E(X-Y)$ avec $E(X)=1,5$ et $E(Y)=2,5$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires telles que $E(X)=1,5$ et $E(Y)=2,5$. Que vaut $E(X-Y)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Linéarité avec coefficients $2$ et $3$`, prompt: r`Vrai ou faux : pour toutes variables aléatoires $X$ et $Y$, on a $E(2X+3Y)=2E(X)+3E(Y)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Espérance d'une loi binomiale $n=8$, $p=0,25$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=8$ et $p=0,25$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Affirmations vraies sur la linéarité de l'espérance`, prompt: r`Parmi les affirmations suivantes sur l'espérance, lesquelles sont vraies ?`, type: "multi", options: [r`$E(cX)=cE(X)$ pour tout réel $c$.`, r`$E(X+Y)=E(X)+E(Y)$ pour toutes variables $X$ et $Y$.`, r`$E(XY)=E(X)E(Y)$ pour toutes variables $X$ et $Y$.`, r`$E(X-Y)=E(X)-E(Y)$ pour toutes variables $X$ et $Y$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Espérance d'une loi binomiale $n=20$, $p=0,3$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=20$ et $p=0,3$. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$0,3$`, r`$3$`, r`$6$`, r`$60$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Gain net d'un joueur qui mise $2$ euros sur un dé`, prompt: r`On lance un dé équilibré à six faces et on note $X$ le numéro obtenu. Un joueur mise $2$ euros puis reçoit $X$ euros : son gain net est $G=X-2$. Que vaut $E(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Espérance de la loi binomiale $n=20$, $p=0,2$`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale de paramètres $n=20$ et $p=0,2$, alors $E(X)=4$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Gain moyen d'une loterie à deux gains`, prompt: r`Une urne contient $3$ boules rouges et $5$ boules blanches. On tire une boule au hasard : une boule rouge rapporte $10$ euros, une boule blanche fait perdre $4$ euros. On note $G$ le gain algébrique. Que vaut $E(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 4 },
    { title: r`Propriétés générales de la linéarité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour toutes variables aléatoires $X$ et $Y$ et tous réels $a$ et $b$ ?`, type: "multi", options: [r`$E(X-Y)=E(X)-E(Y)$`, r`$E(X_1+\cdots+X_n)=E(X_1)+\cdots+E(X_n)$`, r`$E(aX+b)=aE(X)+b$`, r`$E(X^2)=(E(X))^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Gain net espéré d'un billet de loterie`, prompt: r`Un billet de loterie rapporte $0$ euro avec la probabilité $0,9$, $100$ euros avec la probabilité $0,08$ et $1000$ euros avec la probabilité $0,02$. Il coûte $30$ euros. Si $G$ désigne le gain net, que vaut $E(G)$ ?`, type: "qcm", options: [r`$28$`, r`$30$`, r`$2$`, r`$-2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre moyen de six obtenus avec dix dés`, prompt: r`On lance $10$ dés équilibrés à six faces et on note $X$ le nombre de dés ayant donné la face $6$. Donner $E(X)$ arrondi à $10^{-4}$.`, type: "numeric", answer: { type: "numeric", value: 1.6667 }, difficulty: 4 },
    { title: r`Linéarité et variables non indépendantes`, prompt: r`Vrai ou faux : si deux variables aléatoires $X$ et $Y$ ne sont pas indépendantes, alors $E(X+Y)\ne E(X)+E(Y)$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 5 },
    { title: r`Somme moyenne de trois jetons tirés parmi cinq`, prompt: r`Un sac contient cinq jetons numérotés $1$, $2$, $3$, $4$ et $5$. On tire simultanément trois jetons et on note $X$ la somme des trois numéros obtenus. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Espérance de la somme de $n$ dés`, prompt: r`On lance $n$ dés équilibrés à six faces et on note $S$ la somme des $n$ numéros obtenus. Que vaut $E(S)$ ?`, type: "qcm", options: [r`$\frac{7n}{2}$`, r`$3n$`, r`$\frac{7}{2}+n$`, r`$6n$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Synthèse sur la linéarité de l'espérance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$E(X+Y)=E(X)+E(Y)$ pour toutes variables $X$ et $Y$.`, r`$E(5X-2)=5E(X)-2$ pour toute variable $X$.`, r`Si $X$ suit la loi binomiale de paramètres $n=30$ et $p=0,4$, alors $E(X)=12$.`, r`$E(X^2)=(E(X))^2$ pour toute variable $X$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s4": [
    { title: r`Calculer $V(X+Y)$ pour $V(X)=4$ et $V(Y)=5$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=4$ et $V(Y)=5$. Que vaut $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Variance d'une somme de variables indépendantes`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Calculer $V(3X)$ pour $V(X)=2$`, prompt: r`Soit $X$ une variable aléatoire telle que $V(X)=2$. Que vaut $V(3X)$ ?`, type: "qcm", options: [r`$6$`, r`$9$`, r`$18$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $V(X+Y)$ pour $V(X)=2,5$ et $V(Y)=1,5$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=2,5$ et $V(Y)=1,5$. Que vaut $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Variance d'une loi binomiale $n=10$, $p=0,3$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=10$ et $p=0,3$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$3$`, r`$2,1$`, r`$0,21$`, r`$7$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Écart type de $X+Y$ pour $V(X)=3$ et $V(Y)=4$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=3$ et $V(Y)=4$. Donner $\sigma(X+Y)$ arrondi à $10^{-4}$.`, type: "numeric", answer: { type: "numeric", value: 2.6458 }, difficulty: 2 },
    { title: r`Espérance du produit de variables indépendantes`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Variance d'une loi binomiale $n=50$, $p=0,2$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=50$ et $p=0,2$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Propriétés vraies de la variance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$.`, r`$V(2X)=4V(X)$ pour toute variable $X$.`, r`$V(X+3)=V(X)$ pour toute variable $X$.`, r`Si $X$ et $Y$ sont indépendantes, $V(X-Y)=V(X)-V(Y)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $V(2X-Y)$ pour $V(X)=3$ et $V(Y)=5$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=3$ et $V(Y)=5$. Que vaut $V(2X-Y)$ ?`, type: "qcm", options: [r`$7$`, r`$2$`, r`$12$`, r`$17$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer $V(3X-2Y)$ pour $V(X)=4$ et $V(Y)=1$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=4$ et $V(Y)=1$. Que vaut $V(3X-2Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 3 },
    { title: r`Variance d'une loi binomiale $n=20$, $p=0,5$`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale de paramètres $n=20$ et $p=0,5$, alors $V(X)=5$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Variance du nombre de bonnes réponses à un QCM`, prompt: r`Un QCM comporte $20$ questions. Pour chaque question, un élève répond au hasard : la probabilité de donner la bonne réponse est $\frac15$, et les réponses aux différentes questions sont indépendantes. Soit $X$ le nombre de bonnes réponses. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 3.2 }, difficulty: 4 },
    { title: r`Variance d'une somme et écart type`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$V(aX+b)=a^2V(X)$ pour tous réels $a$ et $b$.`, r`Si $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$.`, r`Si $X$ et $Y$ sont indépendantes, $\sigma(X+Y)=\sigma(X)+\sigma(Y)$.`, r`Si $X$ suit la loi binomiale de paramètres $n$ et $p$, $V(X)=np(1-p)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Calculer $V(X+2Y)$ pour $V(X)=5$ et $V(Y)=3$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=5$ et $V(Y)=3$. Que vaut $V(X+2Y)$ ?`, type: "qcm", options: [r`$17$`, r`$11$`, r`$8$`, r`$23$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Variance du nombre de six avec vingt dés`, prompt: r`On lance $20$ dés équilibrés à six faces et on note $X$ le nombre de dés ayant donné la face $6$. Donner $V(X)$ arrondi à $10^{-4}$.`, type: "numeric", answer: { type: "numeric", value: 2.7778 }, difficulty: 4 },
    { title: r`Additivité de la variance sans indépendance`, prompt: r`Vrai ou faux : si deux variables aléatoires $X$ et $Y$ ne sont pas indépendantes, on a toujours $V(X+Y)=V(X)+V(Y)$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 5 },
    { title: r`Variance de $2S-5$ pour une somme de dix variables`, prompt: r`On considère $10$ variables aléatoires indépendantes et de même loi, d'espérance $2$ et de variance $3$. On pose $S=X_1+\cdots+X_{10}$ et $T=2S-5$. Que vaut $V(T)$ ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 5 },
    { title: r`Calculer la variance d'une variable à trois valeurs`, prompt: r`Soit $X$ la variable qui prend les valeurs $1$, $2$ et $3$ avec les probabilités respectives $0,2$, $0,5$ et $0,3$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$0,7$`, r`$2,1$`, r`$0,49$`, r`$4,9$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur la variance d'une somme`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, $V(X-Y)=V(X)+V(Y)$.`, r`Si $X$ suit la loi binomiale de paramètres $n$ et $p$, $\sigma(X)=\sqrt{np(1-p)}$.`, r`$V(2X+1)=4V(X)$ pour toute variable $X$.`, r`$V(X+Y)=V(X)+V(Y)$ pour toutes variables $X$ et $Y$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s5": [
    { title: r`Variance d'une variable de Bernoulli de paramètre $\frac12$`, prompt: r`Soit $X$ une variable aléatoire qui prend les valeurs $0$ et $1$ avec la probabilité $\frac12$ chacune. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Nature de la somme $X+(1-X)$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Vrai ou faux : la variable $X+Y$ est constante.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Calculer $V(X)+V(Y)$ pour $Y=1-X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Que vaut $V(X)+V(Y)$ ?`, type: "qcm", options: [r`$0,25$`, r`$0,5$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $V(X+Y)$ pour $Y=1-X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Que vaut $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Indépendance de $X$ et de $Y=1-X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Pourquoi $X$ et $Y$ ne sont-elles pas indépendantes ?`, type: "qcm", options: [r`Oui, elles sont indépendantes car $X$ et $Y$ ont la même espérance.`, r`Oui, elles sont indépendantes car $E(XY)=E(X)E(Y)=\frac14$.`, r`Non, car $P(X=1 \text{ et } Y=1)=0\ne P(X=1)P(Y=1)=\frac14$.`, r`Non, car $E(X+Y)=0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $V(X+Y)$ lorsque $Y=X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=X$. Que vaut $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Additivité de la variance sans indépendance`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont dépendantes avec $V(X)=V(Y)=\frac14$, alors nécessairement $V(X+Y)=\frac12$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Calculer $E(X+Y)$ pour $Y=1-X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Que vaut $E(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Affirmations vraies pour $X$ et $Y=1-X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$V(X)=\frac14$`, r`$V(Y)=\frac14$`, r`$V(X+Y)=0$`, r`$V(X+Y)=\frac12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $V(2X+3Y)$ pour $Y=1-X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Que vaut $V(2X+3Y)$ ?`, type: "qcm", options: [r`$1$`, r`$0,5$`, r`$2,25$`, r`$0,25$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer $V(X-Y)$ pour $Y=1-X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Que vaut $V(X-Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Réciproque de l'additivité de la variance`, prompt: r`Vrai ou faux : pour toutes variables aléatoires $X$ et $Y$, on a $V(X+Y)=V(X)+V(Y)$ si et seulement si $X$ et $Y$ sont indépendantes.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Calculer $V(3X-Y)$ pour $Y=1-X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Que vaut $V(3X-Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Propriétés vraies de la variance d'une somme`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`, r`Il existe des variables dépendantes $X$ et $Y$ telles que $V(X+Y)\ne V(X)+V(Y)$.`, r`Si $X$ suit la loi de Bernoulli de paramètre $\frac12$ et $Y=1-X$, alors $V(X+Y)=\frac12$.`, r`$V(X+Y)=V(X)+V(Y)+2E(XY)-2E(X)E(Y)$ pour toutes variables $X$ et $Y$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Écart $V(X+Y)-V(X)-V(Y)$ lorsque $Y=X$`, prompt: r`Soit $X$ une variable aléatoire de Bernoulli de paramètre $\frac12$ et $Y=X$. Que vaut $V(X+Y)-V(X)-V(Y)$ ?`, type: "qcm", options: [r`$0,5$`, r`$0$`, r`$0,25$`, r`$-0,5$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Variance de $X+X^2$ pour une variable à trois valeurs`, prompt: r`Soit $X$ une variable aléatoire qui prend les valeurs $-1$, $0$ et $1$ avec la probabilité $\frac13$ chacune, et $Y=X^2$. Donner $V(X+Y)$ arrondi à $10^{-4}$.`, type: "numeric", answer: { type: "numeric", value: 0.8889 }, difficulty: 4 },
    { title: r`Linéarité de l'espérance pour $X$ et $Y=1-X$`, prompt: r`Vrai ou faux : si $X$ suit la loi de Bernoulli de paramètre $\frac12$ et $Y=1-X$, alors $E(X+Y)=E(X)+E(Y)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Retrouver $E(XY)-E(X)E(Y)$ à partir des variances`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires telles que $V(X)=4$, $V(Y)=1$ et $V(X+Y)=3$. Que vaut $E(XY)-E(X)E(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Calculer $V(X+Y)$ lorsque $Y=2X+1$`, prompt: r`Soit $X$ une variable aléatoire telle que $V(X)=3$ et $Y=2X+1$. Que vaut $V(X+Y)$ ?`, type: "qcm", options: [r`$12$`, r`$27$`, r`$15$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Synthèse sur l'indépendance et la variance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`, r`Si $X$ suit la loi de Bernoulli de paramètre $\frac12$ et $Y=1-X$, alors $V(X+Y)=0$.`, r`$E(X+Y)=E(X)+E(Y)$ pour toutes variables $X$ et $Y$.`, r`Si $X$ suit la loi de Bernoulli de paramètre $\frac12$ et $Y=1-X$, alors $V(X+Y)=V(X)+V(Y)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-sommes-va-independance-s0": [
    { title: r`Définition de l'indépendance`, prompt: r`Deux variables aléatoires $X$ et $Y$ sont indépendantes lorsque, pour toutes valeurs $x$ et $y$ :`, type: "qcm", options: [r`$P\big((X=x)\cap(Y=y)\big) = P(X=x) + P(Y=y)$ pour toutes valeurs de $x$ et $y$`, r`$P\big((X=x)\cap(Y=y)\big) = P(X=x)\,P(Y=y)$ pour toutes valeurs de $x$ et $y$`, r`$P(X=x) = P(Y=y)$ pour toutes valeurs de $x$ et $y$`, r`$P\big((X=x)\cup(Y=y)\big) = P(X=x)\,P(Y=y)$ pour toutes valeurs de $x$ et $y$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance du produit de deux variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $P(X=1)=\frac{1}{3}$, $P(X=3)=\frac{2}{3}$, $P(Y=0)=\frac{1}{4}$ et $P(Y=4)=\frac{3}{4}$. Calculer $E(XY)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Espérance de XY avec deux espérances données`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes d'espérance finie, avec $E(X)=-2$ et $E(Y)=5$. Que vaut $E(XY)$ ?`, type: "short", answer: { type: "short", accepted: ["-10"] }, difficulty: 1 },
    { title: r`Espérance de XY en fonction d'un paramètre a`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=a+1$ et $E(Y)=3$, où $a$ est un réel. Exprimer $E(XY)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "3*a+3", variable: "a" }, difficulty: 1 },
    { title: r`Reconnaître l'indépendance à partir d'une loi conjointe`, prompt: r`On donne les probabilités conjointes d'un couple $(X,Y)$ : $P(X=1,Y=1)=\frac{1}{6}$, $P(X=1,Y=3)=\frac{1}{3}$, $P(X=2,Y=1)=\frac{1}{4}$ et $P(X=2,Y=3)=\frac{1}{4}$. Que peut-on affirmer ?`, type: "qcm", options: [r`$X$ et $Y$ ne sont pas indépendantes`, r`$X$ et $Y$ sont indépendantes, car $P(X=1,Y=1)=P(X=1)P(Y=1)$`, r`$X$ et $Y$ sont indépendantes, car la somme des quatre probabilités vaut $1$`, r`On ne peut pas conclure sans connaître les espérances de $X$ et de $Y$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Espérance de XY par deux méthodes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $P(X=-2)=\frac{1}{3}$, $P(X=2)=\frac{2}{3}$, $P(Y=0)=\frac{1}{2}$ et $P(Y=6)=\frac{1}{2}$. Calculer $E(XY)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Propriétés vraies ou fausses sur l'indépendance`, prompt: r`À propos de deux variables aléatoires $X$ et $Y$ admettant une espérance, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $P\big((X\in A)\cap(Y\in B)\big)=P(X\in A)\,P(Y\in B)$ pour toutes parties $A$ et $B$ de valeurs possibles.`, r`Si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)\,E(Y)$.`, r`L'égalité $E(XY)=E(X)\,E(Y)$ est toujours vraie, même sans indépendance.`, r`Si $X$ et $Y$ ne sont pas indépendantes, alors $E(XY)\ne E(X)\,E(Y)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Espérance de XY en fonction de a pour deux lois simples`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes. La variable $X$ prend les valeurs $-1$ et $1$ avec $P(X=1)=a$ et $P(X=-1)=1-a$, où $0<a<1$. La variable $Y$ prend les valeurs $1$ et $3$ avec $P(Y=1)=P(Y=3)=\frac{1}{2}$. Exprimer $E(XY)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "4*a-2", variable: "a" }, difficulty: 2 },
    { title: r`Indépendance et égalité des espérances : le piège de Y = X²`, prompt: r`Soit $X$ une variable aléatoire suivant la loi uniforme sur $\{-1\,;\,0\,;\,1\}$ et soit $Y=X^2$. Que peut-on affirmer ?`, type: "qcm", options: [r`$X$ et $Y$ sont indépendantes, car $E(XY)=E(X)\,E(Y)$`, r`$X$ et $Y$ sont indépendantes, car $Y$ est entièrement déterminée par $X$`, r`$X$ et $Y$ ne sont pas indépendantes, bien que $E(XY)=E(X)\,E(Y)$`, r`$X$ et $Y$ ne sont pas indépendantes et $E(XY)\ne E(X)\,E(Y)$, car $Y$ dépend de $X$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculer E(XY) à partir d'une loi conjointe`, prompt: r`On donne la loi conjointe d'un couple $(X,Y)$ : $P(X=1,Y=-1)=\frac{1}{6}$, $P(X=1,Y=2)=\frac{1}{12}$, $P(X=4,Y=-1)=\frac{1}{3}$ et $P(X=4,Y=2)=\frac{5}{12}$. Calculer $E(XY)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Y = 2X : indépendance ou non ?`, prompt: r`Soit $X$ une variable aléatoire telle que $P(X=1)=P(X=2)=\frac{1}{2}$, et soit $Y=2X$. Les variables $X$ et $Y$ sont-elles indépendantes ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Loi conjointe d'un couple (X,Y) : quatre affirmations`, prompt: r`On donne la loi conjointe d'un couple $(X,Y)$ : $P(X=0,Y=0)=\frac{1}{2}$, $P(X=0,Y=1)=\frac{1}{6}$, $P(X=1,Y=0)=\frac{1}{6}$ et $P(X=1,Y=1)=\frac{1}{6}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=1)=\frac{1}{3}$ et $P(Y=1)=\frac{1}{3}$.`, r`$X$ et $Y$ sont indépendantes.`, r`$E(XY)=\frac{1}{6}$.`, r`$E(X)\,E(Y)=\frac{1}{6}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Espérance de XY pour deux variables à valeurs dans {-1 ; 1}`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes à valeurs dans $\{-1\,;\,1\}$, telles que $P(X=1)=p$ et $P(Y=1)=q$, avec $0<p<1$ et $0<q<1$. Quelle est la valeur de $E(XY)$ ?`, type: "qcm", options: [r`$4pq$`, r`$2pq-p-q$`, r`$4pq-2p-2q-1$`, r`$4pq-2p-2q+1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Espérance de XY avec une valeur paramétrique a`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes. La variable $X$ prend les valeurs $1$, $2$ et $4$ avec les probabilités respectives $\frac{1}{2}$, $\frac{1}{4}$ et $\frac{1}{4}$. La variable $Y$ prend les valeurs $-1$ et $a$ avec $P(Y=-1)=\frac{1}{3}$ et $P(Y=a)=\frac{2}{3}$, où $a$ est un réel. Exprimer $E(XY)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "(4*a-2)/3", variable: "a" }, difficulty: 4 },
    { title: r`Calculs d'espérances avec deux variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=2$ et $E(Y)=3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(2XY)=12$`, r`$E(X^2Y)=3E(X^2)$`, r`$E(XY+1)=7$`, r`$E\big((X+Y)^2\big)=E(X^2)+E(Y^2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Espérance du carré d'une somme de variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=2$, $E(Y)=3$, $E(X^2)=6$ et $E(Y^2)=12$. Calculer $E\big((X+Y)^2\big)$.`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
    { title: r`Le produit XY de deux variables indépendantes est-il indépendant de X ?`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes prenant chacune les valeurs $-1$ et $1$ avec la probabilité $\frac{1}{2}$ pour chacune. On pose $Z=XY$. Que peut-on affirmer ?`, type: "qcm", options: [r`$Z$ n'est pas indépendante de $X$, car $Z$ dépend des valeurs de $X$ et de $Y$`, r`$Z$ est indépendante de $X$`, r`$Z$ n'est pas indépendante de $X$, car $E(Z)=E(X)E(Y)=0$`, r`On ne peut pas savoir sans connaître la loi conjointe du couple $(X,Y)$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Tirage sans remise : espérance du produit des deux numéros`, prompt: r`Une urne contient cinq boules numérotées $1$, $2$, $3$, $4$ et $5$. On tire successivement deux boules sans remise et on note $X$ puis $Y$ les numéros obtenus. Calculer $E(XY)$.`, type: "numeric", answer: { type: "numeric", value: 8.5 }, difficulty: 5 },
    { title: r`Espérance de XY pour deux lois uniformes sur {1 ; ... ; n}`, prompt: r`Soit $n$ un entier naturel non nul. Deux variables aléatoires $X$ et $Y$ indépendantes suivent chacune la loi uniforme sur $\{1\,;\,2\,;\,\ldots\,;\,n\}$. Exprimer $E(XY)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(n+1)^2/4", variable: "n" }, difficulty: 6 },
    { title: r`Deux dés : indépendance de X et de X+Y et espérance de leur produit`, prompt: r`On lance deux dés équilibrés à six faces, de façon indépendante. On note $D_1$ et $D_2$ les numéros obtenus, puis $X=D_1$ et $Y=D_1+D_2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$X$ et $Y$ sont indépendantes et $E(XY)=\frac{49}{2}$`, r`$X$ et $Y$ ne sont pas indépendantes et $E(XY)=\frac{329}{12}$`, r`$X$ et $Y$ ne sont pas indépendantes et $E(XY)=\frac{49}{2}$`, r`$X$ et $Y$ sont indépendantes, car $D_1$ et $D_2$ le sont, et $E(XY)=\frac{329}{12}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-sommes-va-independance-s1": [
    { title: r`Covariance à partir de E(XY)`, prompt: r`On considère deux variables aléatoires $X$ et $Y$ telles que $E(XY)=7$, $E(X)=2$ et $E(Y)=3$. Que vaut $\operatorname{Cov}(X,Y)$ ?`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$13$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Variance d'une somme de variables indépendantes`, prompt: r`Les variables aléatoires $X$ et $Y$ sont indépendantes et vérifient $V(X)=3$ et $V(Y)=5$. Que vaut $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Signe de la covariance`, prompt: r`Lorsque deux variables aléatoires $X$ et $Y$ ont tendance à varier dans le même sens, la covariance $\operatorname{Cov}(X,Y)$ est de signe ... (répondre par « positif » ou « négatif »).`, type: "short", answer: { type: "short", accepted: ["positif", "positive"] }, difficulty: 1 },
    { title: r`Covariance de transformées affines`, prompt: r`On pose $c=\operatorname{Cov}(X,Y)$. Exprimer $\operatorname{Cov}(2X+1,\,5Y-3)$ en fonction de $c$.`, type: "expression", answer: { type: "expression", expected: "10*c", variable: "c" }, difficulty: 1 },
    { title: r`Variance de X+Y avec covariance négative`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $V(X)=4$, $V(Y)=9$ et $\operatorname{Cov}(X,Y)=-2$. Que vaut $V(X+Y)$ ?`, type: "qcm", options: [r`$17$`, r`$5$`, r`$9$`, r`$13$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Covariance de deux indicateurs`, prompt: r`Deux indicateurs $X$ et $Y$ vérifient $P(X=1)=0{,}6$, $P(Y=1)=0{,}5$ et $P(X=1,Y=1)=0{,}4$. Que vaut $\operatorname{Cov}(X,Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 2 },
    { title: r`Propriétés de la covariance`, prompt: r`À propos de la covariance de variables aléatoires, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\operatorname{Cov}(X,X)=V(X)$`, r`$\operatorname{Cov}(2X,3Y)=6\operatorname{Cov}(X,Y)$`, r`La covariance ne dépend pas des unités choisies.`, r`$\operatorname{Cov}(X+Y,Z)=\operatorname{Cov}(X,Z)+\operatorname{Cov}(Y,Z)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Variance d'une somme indépendante paramétrée`, prompt: r`Les variables aléatoires $X$ et $Y$ sont indépendantes. On pose $v=V(X)$ et l'on suppose que $V(Y)=3v$. Exprimer $V(X+Y)$ en fonction de $v$.`, type: "expression", answer: { type: "expression", expected: "4*v", variable: "v" }, difficulty: 2 },
    { title: r`Variance d'une somme d'indicateurs dépendants`, prompt: r`Deux indicateurs $X$ et $Y$ vérifient $P(X=1)=0{,}4$, $P(Y=1)=0{,}5$ et $P(X=1,Y=1)=0{,}1$. Que vaut $V(X+Y)$ ?`, type: "qcm", options: [r`$0{,}49$`, r`$0{,}69$`, r`$0{,}09$`, r`$0{,}29$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Variance d'une somme de trois variables`, prompt: r`Trois variables aléatoires $X_1$, $X_2$, $X_3$ vérifient $V(X_1)=2$, $V(X_2)=3$, $V(X_3)=4$, $\operatorname{Cov}(X_1,X_2)=1$, $\operatorname{Cov}(X_1,X_3)=-0{,}5$ et $\operatorname{Cov}(X_2,X_3)=0{,}5$. Que vaut $V(X_1+X_2+X_3)$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Effet d'un changement d'unités sur la covariance`, prompt: r`Les variables aléatoires $X$ et $Y$ sont exprimées en euros et vérifient $\operatorname{Cov}(X,Y)=-6$. On les convertit en centimes en posant $X'=100X$ et $Y'=100Y$. Que vaut $\operatorname{Cov}(X',Y')$ ?`, type: "qcm", options: [r`$-60000$`, r`$-600$`, r`$-6000000$`, r`$-6$, car un changement d'unité ne modifie pas la covariance`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Indépendance, covariance et variance d'une différence`, prompt: r`À propos de la variance d'une somme ou d'une différence, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`, r`Si $\operatorname{Cov}(X,Y)=0$, alors $X$ et $Y$ sont indépendantes.`, r`Pour toutes variables $X$ et $Y$, $V(X-Y)=V(X)+V(Y)-2\operatorname{Cov}(X,Y)$.`, r`Pour toutes variables $X$ et $Y$, $V(X+Y)=V(X)+V(Y)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Somme de deux variances de combinaisons`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires telles que $V(X)=V(Y)=5$ et $\operatorname{Cov}(X,Y)=2$. Que vaut $V(X+Y)+V(X-Y)$ ?`, type: "qcm", options: [r`$28$`, r`$20$`, r`$10$, soit $V(X)+V(Y)$`, r`$24$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Covariance de deux combinaisons linéaires`, prompt: r`On pose $a=V(X)$, et l'on suppose que $V(Y)=3a$ et $\operatorname{Cov}(X,Y)=a$. Exprimer $\operatorname{Cov}(2X+Y,\,X-2Y)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "-7*a", variable: "a" }, difficulty: 4 },
    { title: r`Réciproque fausse de la nullité de la covariance`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $\operatorname{Cov}(X,Y)=0$. Peut-on en déduire que $X$ et $Y$ sont indépendantes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Covariance de X et de son carré`, prompt: r`On choisit au hasard, de façon équiprobable, un nombre $X$ dans l'ensemble $\{1\,;\,2\,;\,3\,;\,4\}$ et l'on pose $Y=X^2$. Que vaut $\operatorname{Cov}(X,Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 6.25 }, difficulty: 4 },
    { title: r`Compensation des termes croisés`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires telles que $V(X)=V(Y)=1$ et $\operatorname{Cov}(X,Y)=\rho$. Que vaut $V(2X+Y)+V(X-2Y)$ ?`, type: "qcm", options: [r`$10$`, r`$10+8\rho$`, r`$10-8\rho$`, r`$8$, car les termes en $\rho$ s'annulent`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Covariance de X+Y et X-Y`, prompt: r`À propos de la covariance et de la variance, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\operatorname{Cov}(X+Y,X-Y)=V(X)-V(Y)$ pour toutes variables $X$ et $Y$.`, r`$V(3X)=3V(X)$ pour toute variable aléatoire $X$.`, r`$\operatorname{Cov}(2X+3,\,4Y-1)=8\operatorname{Cov}(X,Y)$.`, r`Si $X$ et $Y$ sont indépendantes, alors $V(X-Y)=V(X)+V(Y)$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Variance de la somme de trois indicateurs`, prompt: r`Trois indicateurs $X_1$, $X_2$, $X_3$ vérifient $P(X_i=1)=\frac{1}{2}$ pour tout $i$ et $P(X_i=1,X_j=1)=\frac{1}{3}$ pour tous $i\ne j$. On pose $S=X_1+X_2+X_3$. Que vaut $V(S)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 6 },
    { title: r`Variance d'une somme de n variables corrélées`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires telles que $V(X_i)=4$ pour tout $i$ et $\operatorname{Cov}(X_i,X_j)=1$ pour tous $i\ne j$. On pose $S_n=X_1+\cdots+X_n$. Exprimer $V(S_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n^2+3*n", variable: "n" }, difficulty: 6 },
  ],
  "tle-sommes-va-independance-s2": [
    { title: r`Coefficient de corrélation à partir de la covariance`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $\operatorname{Cov}(X,Y)=-3$, $\sigma(X)=2$ et $\sigma(Y)=3$. Calculer le coefficient de corrélation linéaire $\rho(X,Y)$.`, type: "numeric", answer: { type: "numeric", value: -0.5, tolerance: 0.0001 }, difficulty: 1 },
    { title: r`Propriétés du coefficient de corrélation`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires telles que $\sigma(X)>0$ et $\sigma(Y)>0$. Quelle affirmation est exacte ?`, type: "qcm", options: [r`$\rho(X,Y)$ est un nombre sans unité, compris entre $-1$ et $1$.`, r`$\rho(X,Y)$ est toujours du signe opposé à celui de $\operatorname{Cov}(X,Y)$, d'après l'inégalité de Cauchy-Schwarz.`, r`$\rho(X,Y)=0$ prouve que $X$ et $Y$ sont indépendantes.`, r`$\rho(X,Y)=-1$ correspond à $Y=aX+b$ avec $a>0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Corrélation d'une fonction affine décroissante`, prompt: r`Soit $X$ une variable aléatoire telle que $\sigma(X)>0$ et $Y=-3X+5$. Que vaut le coefficient de corrélation linéaire $\rho(X,Y)$ ?`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 1 },
    { title: r`Covariance de deux indicateurs sans remise`, prompt: r`Une urne contient $5$ boules dont $2$ rouges. On tire successivement deux boules sans remise. Pour $i=1,2$, on note $X_i$ la variable qui vaut $1$ si la $i$-ième boule tirée est rouge et $0$ sinon. Calculer $\operatorname{Cov}(X_1,X_2)$.`, type: "numeric", answer: { type: "numeric", value: -0.06, tolerance: 0.0001 }, difficulty: 1 },
    { title: r`Covariance après transformation affine`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires telles que $\operatorname{Cov}(X,Y)=c$, où $c$ est un réel. Exprimer $\operatorname{Cov}(2X+3,\,-4Y+1)$ en fonction de $c$.`, type: "expression", answer: { type: "expression", expected: "-8*c", variable: "c" }, difficulty: 2 },
    { title: r`Corrélation à partir de la variance d'une somme`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $V(X)=4$, $V(Y)=25$ et $V(X+Y)=21$. Calculer $\rho(X,Y)$.`, type: "numeric", answer: { type: "numeric", value: -0.4, tolerance: 0.0001 }, difficulty: 2 },
    { title: r`Tirages sans remise : covariance et variance`, prompt: r`Une urne contient $N$ boules dont $K$ rouges, avec $0<K<N$. On tire $m$ boules sans remise ($2\le m\le N$). Pour $i$ allant de $1$ à $m$, $X_i$ vaut $1$ si la $i$-ième boule est rouge et $0$ sinon, et $S_m=X_1+\cdots+X_m$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $i\ne j$, $\operatorname{Cov}(X_i,X_j)<0$.`, r`Les variables $X_1$ et $X_2$ sont indépendantes.`, r`$V(S_m)=mp(1-p)\dfrac{N-m}{N-1}$ avec $p=\dfrac{K}{N}$.`, r`Si $m=N$, alors $V(S_N)=0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Probabilité que deux tirages soient rouges`, prompt: r`Une urne contient $20$ boules dont $8$ rouges. On tire deux boules successivement et sans remise. Pour $i=1,2$, $X_i$ vaut $1$ si la $i$-ième boule est rouge et $0$ sinon. Quelle est la valeur de $P\big((X_1=1)\cap(X_2=1)\big)$ ?`, type: "qcm", options: [r`$\dfrac{4}{25}$`, r`$\dfrac{14}{95}$`, r`$\dfrac{2}{5}$`, r`$\dfrac{7}{19}$, car il reste $7$ boules rouges sur $19$ boules`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Variance du nombre de rouges tirées`, prompt: r`Une urne contient $10$ boules dont $4$ rouges. On tire $4$ boules sans remise et on note $S_4$ le nombre de boules rouges obtenues. Calculer $V(S_4)$.`, type: "numeric", answer: { type: "numeric", value: 0.64, tolerance: 0.0001 }, difficulty: 3 },
    { title: r`Variance de S_m en fonction de m`, prompt: r`Une urne contient $5$ boules dont $2$ rouges. On tire $m$ boules sans remise ($1\le m\le 5$) et on note $S_m$ le nombre de boules rouges obtenues. Exprimer $V(S_m)$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "3*m*(5-m)/50", variable: "m" }, difficulty: 3 },
    { title: r`Un coefficient nul implique-t-il l'indépendance ?`, prompt: r`Un statisticien observe que deux variables aléatoires $X$ et $Y$, non constantes, vérifient $\rho(X,Y)=0$. Peut-on en déduire que $X$ et $Y$ sont indépendantes ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Corrélation avec une variable constante`, prompt: r`Soit $X$ la variable aléatoire constante égale à $3$ et $Y$ une variable aléatoire telle que $\sigma(Y)>0$. Que peut-on dire de $\rho(X,Y)$ ?`, type: "qcm", options: [r`$\rho(X,Y)=0$, car une variable constante n'a aucune liaison linéaire avec $Y$`, r`$\rho(X,Y)=-1$, car $X$ ne varie pas`, r`$\rho(X,Y)=1$, car $Y=aX+b$ avec $a=0$`, r`$\rho(X,Y)$ n'est pas défini, car $\sigma(X)=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Corrélation de deux indicateurs d'une urne`, prompt: r`Une urne contient $9$ boules dont $4$ rouges. On tire deux boules successivement et sans remise. Pour $i=1,2$, on note $X_i$ la variable qui vaut $1$ si la $i$-ième boule tirée est rouge et $0$ sinon. Calculer $\rho(X_1,X_2)$.`, type: "numeric", answer: { type: "numeric", value: -0.125, tolerance: 0.0001 }, difficulty: 4 },
    { title: r`Covariance sans remise avec une urne équilibrée`, prompt: r`Une urne contient $n$ boules, où $n$ est un entier pair supérieur ou égal à $2$, dont la moitié sont rouges. On tire deux boules successivement et sans remise. Pour $i=1,2$, $X_i$ vaut $1$ si la $i$-ième boule est rouge et $0$ sinon. Exprimer $\operatorname{Cov}(X_1,X_2)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "-1/(4*(n-1))", variable: "n" }, difficulty: 4 },
    { title: r`Interprétation et propriétés de rho`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires telles que $\sigma(X)>0$ et $\sigma(Y)>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $\rho(X,Y)=0$.`, r`Si $\rho(X,Y)=0$, alors $X$ et $Y$ sont indépendantes.`, r`Si $\rho(X,Y)=-1$, alors il existe $a<0$ et $b$ tels que $Y=aX+b$.`, r`On a toujours $\lvert\rho(X,Y)\rvert\le 1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Formule de la variance sans remise`, prompt: r`Une urne contient $N$ boules dont $K$ rouges. On tire $m$ boules sans remise ($2\le m\le N$) et on note $S_m$ le nombre de boules rouges tirées. On pose $p=\dfrac{K}{N}$. Quelle expression donne $V(S_m)$ ?`, type: "qcm", options: [r`$mp(1-p)$`, r`$mp(1-p)\dfrac{N-m}{N}$`, r`$mp(1-p)\dfrac{N-m}{N-1}$`, r`$mp(1-p)\dfrac{N-m}{N}$, car il y a $N$ boules au départ`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Corrélation après changements d'échelle`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires telles que $\sigma(X)>0$, $\sigma(Y)>0$ et $\rho(X,Y)=r$. Exprimer $\rho(3X+2,\,-2Y+1)$ en fonction de $r$.`, type: "expression", answer: { type: "expression", expected: "-r", variable: "r" }, difficulty: 5 },
    { title: r`Corrélation entre X+Y et X-Y`, prompt: r`Soit $X$ une variable aléatoire uniforme sur $\{-2,-1,0,1,2\}$ et $Y=X^2$. Que vaut le coefficient de corrélation linéaire $\rho(X+Y,\,X-Y)$ ?`, type: "qcm", options: [r`$-\dfrac{1}{6}$`, r`$0$`, r`$\dfrac{1}{6}$`, r`$-\dfrac{4}{5}$, en oubliant de diviser par les écarts types`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Corrélation entre le nombre de rouges et le premier tirage`, prompt: r`Une urne contient $10$ boules dont $6$ rouges. On tire deux boules successivement et sans remise. On note $X$ le nombre de boules rouges obtenues et $Y$ la variable qui vaut $1$ si la première boule tirée est rouge et $0$ sinon. Calculer $\rho(X,Y)$.`, type: "qcm", options: [r`$\dfrac{1}{2}$`, r`$\dfrac{3}{4}$`, r`$\sqrt{\dfrac{2}{3}}$`, r`$\dfrac{2}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse sur les tirages sans remise`, prompt: r`Une urne contient $N$ boules dont $K$ rouges, avec $0<K<N$. On tire $m$ boules sans remise ($2\le m\le N$). On note $S_m$ le nombre de boules rouges tirées, $p=\dfrac{K}{N}$, et pour $i$ allant de $1$ à $m$, $X_i$ vaut $1$ si la $i$-ième boule est rouge et $0$ sinon. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$S_m$ suit une loi binomiale de paramètres $m$ et $p$.`, r`Pour $i\ne j$, $\operatorname{Cov}(X_i,X_j)=-\dfrac{p(1-p)}{N-1}$.`, r`Pour $2\le m\le N$, on a $V(S_m)<mp(1-p)$.`, r`Si $m=N$, alors $S_N=K$ avec probabilité $1$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "tle-sommes-va-independance-s3": [
    { title: r`Covariance de X et de X² pour une loi uniforme`, prompt: r`Soit $X$ une variable aléatoire de loi uniforme sur $\{-2\,;\,-1\,;\,0\,;\,1\,;\,2\}$, et on pose $Y=X^2$. Quelle est la valeur de $\operatorname{Cov}(X,Y)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{2}$`, r`$-1$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Variance de la somme lorsque Y = X`, prompt: r`Soit $X$ une variable aléatoire de variance $V(X)=3$ et $Y=X$. Quelle est la valeur de $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Contraposée : E(XY) différente de E(X)E(Y)`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires telles que $E(XY)\ne E(X)E(Y)$. Les variables $X$ et $Y$ sont-elles indépendantes ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Variance de X + Y en fonction de v lorsque Y = X`, prompt: r`Soit $X$ une variable aléatoire de variance $V(X)=v$, avec $v>0$, et $Y=X$. Exprimer $V(X+Y)$ en fonction de $v$.`, type: "expression", answer: { type: "expression", expected: "4*v", variable: "v" }, difficulty: 1 },
    { title: r`Variance d'une somme d'indicateurs corrélés négativement`, prompt: r`Deux variables aléatoires $X$ et $Y$ à valeurs dans $\{0\,;\,1\}$ ont pour loi jointe : $P(X=0,Y=0)=\frac{1}{10}$, $P(X=0,Y=1)=\frac{4}{10}$, $P(X=1,Y=0)=\frac{4}{10}$ et $P(X=1,Y=1)=\frac{1}{10}$. Quelle est la valeur de $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Variance d'une somme de variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=2$, $E(Y)=3$, $V(X)=4$ et $V(Y)=5$. Quelle est la valeur de $V(X+Y)$ ?`, type: "qcm", options: [r`$3$`, r`$9$`, r`$13$`, r`$21$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Indépendance, covariance nulle et linéarité de l'espérance`, prompt: r`À propos de deux variables aléatoires $X$ et $Y$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$.`, r`Si $\operatorname{Cov}(X,Y)=0$, alors $X$ et $Y$ sont indépendantes.`, r`Si $E(XY)\ne E(X)E(Y)$, alors $X$ et $Y$ ne sont pas indépendantes.`, r`L'égalité $E(X+Y)=E(X)+E(Y)$ reste vraie lorsque $Y=X$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Covariance de deux indicateurs en fonction du paramètre a`, prompt: r`Soit $a$ un réel tel que $0\le a\le \frac{1}{2}$. Deux variables aléatoires $X$ et $Y$ à valeurs dans $\{0\,;\,1\}$ vérifient $P(X=1)=P(Y=1)=\frac{1}{2}$ et $P(X=1,Y=1)=a$. Exprimer $\operatorname{Cov}(X,Y)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a-1/4", variable: "a" }, difficulty: 2 },
    { title: r`Tirage sans remise : variance du nombre de boules rouges`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules bleues indiscernables au toucher. On tire successivement deux boules sans remise. On note $X$ la variable égale à $1$ si la première boule est rouge et $0$ sinon, et $Y$ la variable égale à $1$ si la deuxième boule est rouge et $0$ sinon. Quelle est la valeur de $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.36 }, difficulty: 3 },
    { title: r`Que dire de V(X+Y) lorsque Y = X et V(X) > 0`, prompt: r`Soit $X$ une variable aléatoire de variance $V(X)>0$ et $Y=X$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$V(X+Y)=2V(X)$`, r`$V(X+Y)=0$, car $X$ et $Y$ sont liées`, r`$V(X+Y)=V(X)+V(Y)$`, r`$V(X+Y)=4V(X)$, strictement supérieure à $V(X)+V(Y)=2V(X)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Variables dépendantes mais non corrélées : le cas $Y=\lvert X\rvert$`, prompt: r`Soit $X$ une variable aléatoire de loi uniforme sur $\{-1\,;\,0\,;\,1\}$ et $Y=\lvert X\rvert$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$X$ et $Y$ sont indépendantes.`, r`$\operatorname{Cov}(X,Y)=0$.`, r`$E(XY)=E(X)E(Y)$.`, r`$X$ et $Y$ sont dépendantes et non corrélées.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Variance d'une somme de trois variables en fonction de c`, prompt: r`Trois variables aléatoires $X_1$, $X_2$ et $X_3$ ont toutes pour variance $1$, et pour tous indices $i\ne j$, $\operatorname{Cov}(X_i,X_j)=c$. Exprimer $V(X_1+X_2+X_3)$ en fonction de $c$.`, type: "expression", answer: { type: "expression", expected: "3+6*c", variable: "c" }, difficulty: 3 },
    { title: r`Variance de X + Y lorsque Y = 2X - 1`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=1$ et $V(X)=2$. On pose $Y=2X-1$. Quelle est la valeur de $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 4 },
    { title: r`Implications entre indépendance, E(XY) et variance de la somme`, prompt: r`On considère deux variables aléatoires $X$ et $Y$. On note $P$ la proposition « $X$ et $Y$ sont indépendantes », $Q$ la proposition « $E(XY)=E(X)E(Y)$ » et $R$ la proposition « $V(X+Y)=V(X)+V(Y)$ ». Laquelle des quatre affirmations suivantes est fausse ?`, type: "qcm", options: [r`$P\Rightarrow Q$`, r`$P\Rightarrow R$`, r`$Q\Rightarrow P$`, r`$Q\Leftrightarrow R$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Repérer les affirmations vraies sur la dépendance`, prompt: r`Parmi les affirmations suivantes concernant deux variables aléatoires $X$ et $Y$, lesquelles sont vraies ?`, type: "multi", options: [r`L'égalité $E(XY)=E(X)E(Y)$ est vraie pour toutes variables aléatoires $X$ et $Y$.`, r`Si $X$ et $Y$ sont dépendantes, il est possible que $V(X+Y)=V(X)+V(Y)$.`, r`Une corrélation entre $X$ et $Y$ prouve que $X$ cause $Y$.`, r`Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Valeur du paramètre a rendant deux indicateurs non corrélés`, prompt: r`Deux variables aléatoires $X$ et $Y$ à valeurs dans $\{0\,;\,1\}$ vérifient $P(X=1)=\frac{1}{3}$, $P(Y=1)=\frac{1}{2}$ et $P(X=1,Y=1)=a$, où $a$ est un réel. Pour quelle valeur de $a$ a-t-on $V(X+Y)=V(X)+V(Y)$ ? Donner la valeur exacte.`, type: "short", answer: { type: "short", accepted: ["1/6"] }, difficulty: 4 },
    { title: r`Variance d'une somme de dix variables corrélées deux à deux`, prompt: r`On considère $10$ variables aléatoires $X_1,\ldots,X_{10}$ telles que $V(X_i)=2$ pour tout $i$ et $\operatorname{Cov}(X_i,X_j)=-0{,}1$ pour tous $i\ne j$. Quelle est la valeur de $V(X_1+\cdots+X_{10})$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 5 },
    { title: r`Somme et différence : V(S) + V(D)`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires telles que $E(X)=E(Y)=0$ et $V(X)=V(Y)=1$. On pose $S=X+Y$ et $D=X-Y$. Quelle est la valeur de $V(S)+V(D)$ ?`, type: "qcm", options: [r`$4$`, r`$2$`, r`$2+4\operatorname{Cov}(X,Y)$`, r`$4+4\operatorname{Cov}(X,Y)$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Variance de la moyenne de n variables indépendantes`, prompt: r`On considère $n$ variables aléatoires $X_1,\ldots,X_n$ indépendantes, de même variance $2$, et on pose $M=\frac{X_1+\cdots+X_n}{n}$. Exprimer $V(M)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2/n", variable: "n" }, difficulty: 6 },
    { title: r`Covariance négative et indépendance de deux variables`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires telles que $E(X)=E(Y)=0$, $V(X)=V(Y)=2$ et $\operatorname{Cov}(X,Y)=-1$. On pose $S=X+Y$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$V(S)=2$ et $X$, $Y$ sont indépendantes`, r`$V(S)=2$ et $X$, $Y$ ne sont pas indépendantes`, r`$V(S)=6$ et $X$, $Y$ ne sont pas indépendantes`, r`$V(S)=2$ et on ne peut pas savoir si $X$ et $Y$ sont indépendantes`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-probabilites-p11-s2": [
    { title: r`Tirage d'une boule rouge`, prompt: r`Un sac contient $20$ boules indiscernables au toucher, dont $8$ rouges et $12$ bleues. On tire une boule au hasard. Quelle est la probabilité d'obtenir une boule rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Probabilité de l'événement contraire`, prompt: r`On donne $P(A)=0{,}35$. Que vaut $P(\overline A)$ ?`, type: "qcm", options: [r`$0{,}35$`, r`$0{,}55$`, r`$0{,}65$`, r`$0{,}45$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Variance d'une loi de Bernoulli`, prompt: r`Vrai ou faux : si $X$ suit une loi de Bernoulli de paramètre $p$, alors $V(X)=p(1-p)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Formules de base des probabilités`, prompt: r`Lesquelles des formules suivantes sont vraies ?`, type: "multi", options: [r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$`, r`$P(\overline A)=1-P(A)$`, r`Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$.`, r`En cas d'équiprobabilité, $P(A)=\operatorname{Card}(A)\times\operatorname{Card}(\Omega)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Espérance d'une loi de Bernoulli`, prompt: r`La variable aléatoire $X$ suit une loi de Bernoulli de paramètre $p=0{,}3$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Probabilité d'une réunion`, prompt: r`On donne $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}2$. Que vaut $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 2 },
    { title: r`Espérance d'une variable affine`, prompt: r`On donne $E(X)=1{,}5$. Que vaut $E(2X+3)$ ?`, type: "qcm", options: [r`$3$`, r`$6$`, r`$4{,}5$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Variance et multiplication par $2$`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $V(2X)=2V(X)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Deux variables indépendantes`, prompt: r`Les variables aléatoires $X$ et $Y$ sont indépendantes, avec $E(X)=2$, $E(Y)=3$, $V(X)=1$ et $V(Y)=4$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(X+Y)=5$`, r`$V(X+Y)=5$`, r`$E(XY)=6$`, r`$V(2X)=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variance par la formule $E(X^2)-(E(X))^2$`, prompt: r`Une variable aléatoire $X$ prend les valeurs $-1$, $0$ et $2$ avec respectivement les probabilités $0{,}2$, $0{,}5$ et $0{,}3$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.24 }, difficulty: 3 },
    { title: r`Variance d'une combinaison linéaire`, prompt: r`Les variables aléatoires $X$ et $Y$ sont indépendantes, avec $V(X)=3$ et $V(Y)=5$. Que vaut $V(2X-Y+4)$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Écart type à partir de la variance`, prompt: r`Une variable aléatoire $X$ vérifie $V(X)=0{,}36$. Que vaut son écart type $\sigma(X)$ ?`, type: "qcm", options: [r`$0{,}36$`, r`$0{,}18$`, r`$0{,}6$`, r`$0{,}06$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Variance de la somme de variables indépendantes`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Paramètres d'une loi de Bernoulli`, prompt: r`La variable aléatoire $X$ suit une loi de Bernoulli de paramètre $p=0{,}4$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(X)=0{,}4$`, r`$V(X)=0{,}24$`, r`$E(X^2)=0{,}4$`, r`$V(X)=0{,}4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Variance d'une variable affine`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=2$ et $V(X)=5$. On pose $Y=3X-1$. Que vaut $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 4 },
    { title: r`Espérance du carré d'une somme`, prompt: r`Les variables aléatoires $X$ et $Y$ sont indépendantes, avec $E(X)=3$, $E(Y)=-1$, $E(X^2)=11$ et $E(Y^2)=5$. Que vaut $E((X+Y)^2)$ ?`, type: "qcm", options: [r`$16$`, r`$13$`, r`$4$`, r`$10$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Variance de $3X-2Y+5$`, prompt: r`Les variables aléatoires $X$ et $Y$ sont indépendantes, avec $V(X)=2$ et $V(Y)=3$. Que vaut $V(3X-2Y+5)$ ?`, type: "qcm", options: [r`$30$`, r`$12$`, r`$18$`, r`$42$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Variance de la somme sans indépendance`, prompt: r`Vrai ou faux : pour toutes variables aléatoires $X$ et $Y$, on a $V(X+Y)=V(X)+V(Y)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Propriétés de l'espérance et de la variance`, prompt: r`Lesquelles des égalités suivantes sont vraies pour toute variable aléatoire $X$ et tous réels $a$ et $b$ ?`, type: "multi", options: [r`$E(aX+b)=aE(X)+b$`, r`$V(aX+b)=a^2V(X)$`, r`$\sigma(X)=\sqrt{V(X)}$`, r`$V(X)=E(X^2)+(E(X))^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Variance d'un gain aléatoire`, prompt: r`Un jeu rapporte $10$ euros avec la probabilité $0{,}2$, fait perdre $5$ euros avec la probabilité $0{,}5$, et ne rapporte rien avec la probabilité $0{,}3$. Que vaut la variance du gain $X$ ?`, type: "numeric", answer: { type: "numeric", value: 32.25 }, difficulty: 6 },
  ],
  "tle-sommes-va-formulaire-sommes-s0": [
    { title: r`Linéarité appliquée à 2X+5`, prompt: r`On considère une variable aléatoire $X$ telle que $E(X)=3$. Que vaut $E(2X+5)$ ?`, type: "qcm", options: [r`$11$`, r`$6$`, r`$16$`, r`On ne peut pas conclure sans connaître la loi de $X$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance de 2X-3Y+4`, prompt: r`On donne $E(X)=5$ et $E(Y)=2$. Calculer $E(2X-3Y+4)$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Espérance d'une variable constante`, prompt: r`On note $X$ la variable aléatoire constante égale à $-3$, c'est-à-dire qui prend la valeur $-3$ avec la probabilité $1$. Que vaut $E(X)$ ?`, type: "short", answer: { type: "short", accepted: ["-3"] }, difficulty: 1 },
    { title: r`Expression de E(3X+a)`, prompt: r`On sait que $E(X)=4$. Exprimer $E(3X+a)$ en fonction du réel $a$.`, type: "expression", answer: { type: "expression", expected: "a+12", variable: "a" }, difficulty: 1 },
    { title: r`Égalité toujours vraie par linéarité`, prompt: r`Pour toutes variables aléatoires $X$ et $Y$ admettant une espérance, laquelle de ces égalités est toujours vraie ?`, type: "qcm", options: [r`$E(XY)=E(X)\,E(Y)$`, r`$E(X+Y)=E(X)+E(Y)$`, r`$E(X^2)=\big(E(X)\big)^2$`, r`$E(X-Y)=E(X)+E(Y)$, car $E(-Y)=E(Y)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Espérance de la somme de trois variables`, prompt: r`Un échantillon est formé de trois variables aléatoires $X_1$, $X_2$ et $X_3$ de même espérance $6$. On pose $S=X_1+X_2+X_3$. Calculer $E(S)$.`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 2 },
    { title: r`Vraies affirmations sur la linéarité`, prompt: r`À propos de la linéarité de l'espérance, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tous réels $a$ et $b$ et toute variable aléatoire $X$ d'espérance finie, $E(aX+b)=aE(X)+b$.`, r`Pour toutes variables aléatoires $X$ et $Y$ d'espérance finie, $E(X-Y)=E(X)-E(Y)$.`, r`Pour que $E(X+Y)=E(X)+E(Y)$ soit vraie, il faut que $X$ et $Y$ soient indépendantes.`, r`Pour toute constante réelle $c$, $E(c)=c$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Expression de E(aX-2Y+1)`, prompt: r`On donne $E(X)=2$ et $E(Y)=5$. Exprimer $E(aX-2Y+1)$ en fonction du réel $a$.`, type: "expression", answer: { type: "expression", expected: "2*a-9", variable: "a" }, difficulty: 2 },
    { title: r`Espérance de la moyenne d'un échantillon`, prompt: r`On considère $12$ variables aléatoires $X_1,\ldots,X_{12}$ d'espérance commune $\mu=7$ et on pose $M=\frac{X_1+\cdots+X_{12}}{12}$. Que vaut $E(M)$ ?`, type: "qcm", options: [r`$84$`, r`$\frac{7}{12}$`, r`$7$`, r`Cela dépend de la loi des variables $X_i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Combinaison linéaire de quatre variables`, prompt: r`On considère quatre variables aléatoires $X_1$, $X_2$, $X_3$ et $X_4$ d'espérances respectives $2$, $-1$, $3$ et $5$. Calculer $E(2X_1-X_2+3X_3-2X_4)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Nommer la propriété de l'espérance`, prompt: r`Quelle propriété de l'espérance permet d'affirmer que $E(X+Y)=E(X)+E(Y)$ pour toutes variables aléatoires $X$ et $Y$ d'espérance finie, sans supposer qu'elles sont indépendantes ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["linéarité", "linéarité de l'espérance", "la linéarité de l'espérance"] }, difficulty: 3 },
    { title: r`Expression de E(aX-aY+1)`, prompt: r`On donne $E(X)=3$ et $E(Y)=-2$. Exprimer $E(aX-aY+1)$ en fonction du réel $a$.`, type: "expression", answer: { type: "expression", expected: "5*a+1", variable: "a" }, difficulty: 3 },
    { title: r`Retrouver E(3X-2Y) à partir de deux sommes`, prompt: r`Deux variables aléatoires $X$ et $Y$ vérifient $E(X+Y)=6$ et $E(X-Y)=2$. Que vaut $E(3X-2Y)$ ?`, type: "qcm", options: [r`$4$`, r`$14$`, r`$16$`, r`$8$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Gain net moyen sur quinze parties`, prompt: r`À un stand de foire, chaque partie coûte $1{,}50$ € au joueur et lui rapporte en moyenne $2{,}40$ €. Un joueur enchaîne $15$ parties ; on note $G$ son gain net total (recettes moins mises). Calculer $E(G)$.`, type: "numeric", answer: { type: "numeric", value: 13.5 }, difficulty: 4 },
    { title: r`Signes et indépendance dans la linéarité`, prompt: r`Pour toutes variables aléatoires $X$ et $Y$ d'espérance finie, quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X-Y)=E(X)-E(Y)$, sans hypothèse d'indépendance.`, r`Si $X$ et $Y$ ne sont pas indépendantes, alors $E(X+Y)$ n'est pas nécessairement égale à $E(X)+E(Y)$.`, r`$E(-3X+4)=-3E(X)+4$.`, r`$E(2X+3Y-1)=2E(X)+3E(Y)-1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Expression de E(3S_n-2n+1)`, prompt: r`Pour tout entier $n\ge 1$, on considère $n$ variables aléatoires $X_1,\ldots,X_n$ d'espérance $5$ et on pose $S_n=X_1+\cdots+X_n$. Exprimer $E(3S_n-2n+1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "13*n+1", variable: "n" }, difficulty: 4 },
    { title: r`Espérance d'une somme pondérée nulle`, prompt: r`Pour un entier $n\ge 2$, on considère $n$ variables aléatoires $X_1,\ldots,X_n$ d'espérance $\mu$ et on pose $T=\sum_{i=1}^{n}(n+1-2i)X_i$. Que vaut $E(T)$ ?`, type: "qcm", options: [r`$n\mu$`, r`$\mu$`, r`$0$`, r`$(n+1)\mu$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Somme pondérée par les nombres impairs`, prompt: r`On considère $20$ variables aléatoires $X_1,\ldots,X_{20}$ d'espérance $3$ et on pose $T=\sum_{i=1}^{20}(2i-1)X_i$. Calculer $E(T)$.`, type: "numeric", answer: { type: "numeric", value: 1200 }, difficulty: 5 },
    { title: r`Bénéfice et chiffre d'affaires majoré`, prompt: r`Un site de vente en ligne réalise $n$ ventes. On note $X_i$ le montant de la $i$-ème vente, d'espérance $12$, $S_n=X_1+\cdots+X_n$ le chiffre d'affaires et $M_n=\frac{S_n}{n}$ le montant moyen par vente ; les ventes ne sont pas indépendantes. Le gestionnaire considère le bénéfice $B=5M_n-2$ et le chiffre d'affaires majoré $C=S_n+100$. Que vaut $E(C-B)$ ?`, type: "qcm", options: [r`$12n+42$`, r`$12n+58$`, r`$12n-42$`, r`On ne peut pas conclure sans supposer les ventes indépendantes`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Synthèse sur S_n et M_n`, prompt: r`Pour tout entier $n\ge 2$, on considère $n$ variables aléatoires $X_1,\ldots,X_n$ d'espérance $4$ et on pose $S_n=X_1+\cdots+X_n$ et $M_n=\frac{S_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(M_n)=4n$.`, r`$E(S_n)=4n$.`, r`$E(2S_n-3n)=8n-3$.`, r`$E(S_n-nM_n)=0$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 6 },
  ],
  "tle-sommes-va-formulaire-sommes-s1": [
    { title: r`Variance d'une transformation affine`, prompt: r`Soit $X$ une variable aléatoire telle que $V(X)=5$. Que vaut $V(3X+2)$ ?`, type: "qcm", options: [r`$15$`, r`$45$`, r`$47$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Écart type de 2X - 1`, prompt: r`Soit $X$ une variable aléatoire telle que $\sigma(X)=3$. Que vaut $\sigma(2X-1)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Écart type de 3 - X`, prompt: r`Soit $X$ une variable aléatoire telle que $\sigma(X)=4$. Que vaut $\sigma(3-X)$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 1 },
    { title: r`Écart type de -4X + 7 en fonction de x`, prompt: r`Soit $X$ une variable aléatoire d'écart type $\sigma(X)=x$, où $x>0$. Exprimer $\sigma(-4X+7)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "4*x", variable: "x" }, difficulty: 1 },
    { title: r`Variance de 2X - 3 connaissant l'écart type`, prompt: r`Soit $X$ une variable aléatoire telle que $\sigma(X)=5$. Que vaut $V(2X-3)$ ?`, type: "qcm", options: [r`$49$`, r`$97$`, r`$100$`, r`$50$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Écart type de la somme de deux variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $\sigma(X)=3$ et $\sigma(Y)=4$. Que vaut $\sigma(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Propriétés de la variance et de l'écart type`, prompt: r`Pour toute variable aléatoire $X$ et tous réels $a$ et $b$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(aX+b)=a^2V(X)$`, r`$V(X+b)=V(X)$`, r`$\sigma(aX+b)=a\,\sigma(X)$`, r`$V(-X)=V(X)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Variance de X - Y en fonction de x`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $\sigma(X)=x$, avec $x>0$, et $\sigma(Y)=3$. Exprimer $V(X-Y)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2+9", variable: "x" }, difficulty: 2 },
    { title: r`Écart type de la somme de trois variables iid`, prompt: r`Soient $X_1$, $X_2$ et $X_3$ trois variables aléatoires indépendantes et de même loi, d'écart type $\sigma=2$. On pose $S=X_1+X_2+X_3$. Que vaut $\sigma(S)$ ?`, type: "qcm", options: [r`$6$`, r`$12$`, r`$2\sqrt{3}$`, r`$4\sqrt{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Variance de 3X - 2Y + 5`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=2$ et $V(Y)=6$. Que vaut $V(3X-2Y+5)$ ?`, type: "numeric", answer: { type: "numeric", value: 42 }, difficulty: 3 },
    { title: r`Additivité des variances sans indépendance`, prompt: r`Deux variables aléatoires $X$ et $Y$ ne sont pas indépendantes. Peuvent-elles tout de même vérifier $V(X+Y)=V(X)+V(Y)$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Écart type de 3X - 4Y pour deux variables de même loi`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes de même loi, telles que $\sigma(X)=x$, avec $x>0$. Exprimer $\sigma(3X-4Y)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "5*x", variable: "x" }, difficulty: 3 },
    { title: r`Écart type d'une somme de dix variables iid`, prompt: r`Soient $X_1,\ldots,X_{10}$ dix variables aléatoires indépendantes et de même loi, de variance $3$. On pose $S=X_1+\cdots+X_{10}$. Que vaut $\sigma(S)$ ?`, type: "qcm", options: [r`$30$`, r`$10\sqrt{3}$`, r`$3\sqrt{10}$`, r`$\sqrt{30}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Écart type de 2X + 3Y - Z`, prompt: r`Soit $X$, $Y$ et $Z$ trois variables aléatoires indépendantes de variances respectives $V(X)=1$, $V(Y)=4$ et $V(Z)=9$. On pose $T=2X+3Y-Z$. Que vaut $\sigma(T)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Égalités vraies pour X et Y indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(2X+3Y)=4V(X)+9V(Y)$`, r`$V(X-Y)=V(X)-V(Y)$`, r`$\sigma(X-Y)=\sqrt{\sigma(X)^2+\sigma(Y)^2}$`, r`$\sigma(2X-Y)=2\sigma(X)-\sigma(Y)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Écart type de la somme de n variables iid`, prompt: r`Soit $n$ un entier tel que $n\ge 1$, et $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même loi, d'écart type $3$. On pose $S_n=X_1+\cdots+X_n$. Exprimer $\sigma(S_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*sqrt(n)", variable: "n" }, difficulty: 4 },
    { title: r`Somme et différence de deux variables iid`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes de même loi, de variance $V>0$. On pose $S=X+Y$ et $D=X-Y$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$V(S)=2V$ et $V(D)=0$`, r`$\sigma(S)=\sigma(D)$`, r`$V(S+D)=2V$`, r`$V(S-D)=V$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Variance et écart type de $S_n$ pour des variables iid`, prompt: r`Soient $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même loi, de variance $\sigma^2$ (avec $\sigma>0$). On pose $S_n=X_1+\cdots+X_n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(S_n)=n\sigma^2$`, r`$\sigma(S_n)=n\sigma$`, r`$\sigma(S_n)=\sqrt{n}\,\sigma$`, r`$\sigma(S_{4n})=2\,\sigma(S_n)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Variance de la somme de douze lancers de dé`, prompt: r`On lance $12$ fois un dé équilibré à six faces et on note $S$ la somme des numéros obtenus. Les lancers sont indépendants. Que vaut $V(S)$ ?`, type: "qcm", options: [r`$35$`, r`$\dfrac{35}{12}$`, r`$420$`, r`$\sqrt{35}$, car on prend la racine carrée de la variance`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Nombre minimal de variables pour un écart type donné`, prompt: r`Soit $n\ge 1$ et $X_1,\ldots,X_n$ des variables aléatoires indépendantes, de même loi, de variance $2$. On pose $S_n=X_1+\cdots+X_n$. Quel est le plus petit entier $n$ tel que $\sigma(S_n)\ge 10$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 6 },
  ],
  "tle-sommes-va-formulaire-sommes-s2": [
    { title: r`Écart type de la moyenne d'un échantillon`, prompt: r`On considère un échantillon de taille $n=25$ formé de variables aléatoires indépendantes, de même loi, d'espérance $\mu=12$ et d'écart type $\sigma=2$. On note $M_{25}$ la moyenne de cet échantillon. Quelle est la valeur de l'écart type $\sigma(M_{25})$ ?`, type: "qcm", options: [r`$0{,}08$`, r`$0{,}4$`, r`$2$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance de la somme de 30 variables`, prompt: r`Soit $X_1, \ldots, X_{30}$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu=7$. On pose $S_{30}=X_1+\cdots+X_{30}$. Calculer $E(S_{30})$.`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 1 },
    { title: r`Effet de la taille sur l'écart type de la moyenne`, prompt: r`On note $M_n$ la moyenne d'un échantillon de taille $n$ et $M_{4n}$ la moyenne d'un échantillon de taille $4n$ issu de la même population. Par quel nombre l'écart type de la moyenne est-il divisé lorsqu'on passe de $M_n$ à $M_{4n}$ ?`, type: "short", answer: { type: "short", accepted: ["2", "2 fois", "par 2"] }, difficulty: 1 },
    { title: r`Variance de la moyenne en fonction de n`, prompt: r`Soit $X_1, \ldots, X_n$ un échantillon de taille $n$ de variables aléatoires indépendantes de même loi, de variance $\sigma^2=9$. On pose $M_n=\frac{X_1+\cdots+X_n}{n}$. Exprimer $V(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "9/n", variable: "n" }, difficulty: 1 },
    { title: r`Effet de la taille sur la variance de la moyenne`, prompt: r`On dispose d'un échantillon de taille $n$ de variables indépendantes de même loi, d'espérance $\mu$ et de variance $\sigma^2$. On multiplie la taille de l'échantillon par $9$ : les $9n$ nouvelles variables ont toujours pour espérance $\mu$ et pour variance $\sigma^2$. Que devient la variance $V(M_n)$ de la moyenne ?`, type: "qcm", options: [r`Elle est multipliée par $3$`, r`Elle est divisée par $3$`, r`Elle est divisée par $9$`, r`Elle est multipliée par $9$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Écart type de la fréquence empirique pour 25 répétitions`, prompt: r`On répète $n=25$ fois de façon indépendante une expérience dont le succès a pour probabilité $p=0{,}5$. On note $F_{25}$ la fréquence empirique du succès. Quelle est la valeur exacte de l'écart type $\sigma(F_{25})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 2 },
    { title: r`Formules d'espérance et de variance d'un échantillon`, prompt: r`Soit $X_1, \ldots, X_n$ un échantillon de taille $n$ de variables indépendantes de même loi, d'espérance $\mu$ et de variance $\sigma^2$. On pose $S_n=X_1+\cdots+X_n$ et $M_n=\frac{S_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(M_n)=\mu$`, r`$V(M_n)=\frac{\sigma^2}{n}$`, r`$\sigma(S_n)=n\sigma$`, r`$E(S_n)=n\mu$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Variance de la fréquence empirique en fonction de n`, prompt: r`On répète $n$ fois de façon indépendante une expérience dont le succès a pour probabilité $p=0{,}3$. On note $F_n$ la fréquence empirique du succès. Exprimer $V(F_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "0.21/n", variable: "n" }, difficulty: 2 },
    { title: r`Retrouver l'écart type de la population`, prompt: r`Un échantillon de taille $n=36$ est formé de variables aléatoires indépendantes de même loi, d'espérance $\mu$ et d'écart type $\sigma$. On sait que l'écart type de la moyenne vaut $\sigma(M_{36})=0{,}5$. Quelle est la valeur de $\sigma$ ?`, type: "qcm", options: [r`$18$`, r`$\frac{1}{12}$`, r`$6$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Taille nécessaire pour un écart type de fréquence donné`, prompt: r`On note $F_n$ la fréquence empirique d'un événement de probabilité $p=0{,}6$ dans un échantillon de taille $n$. Quelle est la valeur de $n$ pour laquelle $\sigma(F_n)=0{,}02$ ?`, type: "numeric", answer: { type: "numeric", value: 600 }, difficulty: 3 },
    { title: r`Multiplier la taille pour diviser l'écart type par 3`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ et $M_{kn}$ la moyenne d'un échantillon de taille $kn$ issu de la même population, où $k$ est un entier strictement positif. Par quel nombre faut-il multiplier $n$ pour que l'écart type de la moyenne soit divisé par $3$ ?`, type: "short", answer: { type: "short", accepted: ["9", "9 fois", "par 9"] }, difficulty: 3 },
    { title: r`Écart entre variance de la somme et variance de la moyenne`, prompt: r`Soit $X_1, \ldots, X_n$ des variables aléatoires indépendantes de même loi, de variance $\sigma^2=2$, avec $n\ge 1$. On pose $S_n=X_1+\cdots+X_n$ et $M_n=\frac{S_n}{n}$. Exprimer $V(S_n)-V(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2*n-2/n", variable: "n" }, difficulty: 3 },
    { title: r`Retrouver l'écart type à partir de ceux de S_n et M_n`, prompt: r`Un échantillon de taille $n$ est constitué de variables aléatoires indépendantes de même loi, d'espérance $\mu$ et d'écart type $\sigma>0$. On sait que $\sigma(S_n)=10$ et $\sigma(M_n)=0{,}4$. Quelle est la valeur de $\sigma$ ?`, type: "qcm", options: [r`$2$`, r`$2{,}5$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Variance de la somme de 180 lancers d'un dé`, prompt: r`On lance $180$ fois un dé équilibré à six faces, de façon indépendante. Pour $i$ allant de $1$ à $180$, on note $X_i$ le résultat du $i$-ième lancer et $S_{180}=X_1+\cdots+X_{180}$. Calculer la variance $V(S_{180})$.`, type: "numeric", answer: { type: "numeric", value: 525 }, difficulty: 4 },
    { title: r`Effets d'une multiplication de la taille par 4`, prompt: r`Soit $X_1, \ldots, X_n$ un échantillon de taille $n$ ($n\ge 1$) de variables indépendantes de même loi, d'espérance $\mu$ et de variance $\sigma^2>0$. On note $S_n$ leur somme et $M_n$ leur moyenne. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Lorsque la taille de l'échantillon est multipliée par $4$, $\sigma(M_n)$ est divisée par $2$.`, r`Lorsque la taille de l'échantillon est multipliée par $4$, $V(S_n)$ est multipliée par $4$.`, r`L'espérance $E(M_n)$ dépend de la taille $n$ de l'échantillon.`, r`Pour tout $n\ge 1$, on a $V(M_n)\le V(S_n)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Écart entre les écarts types de la somme et de la moyenne`, prompt: r`Soit $X_1, \ldots, X_n$ un échantillon de taille $n\ge 1$ de variables aléatoires indépendantes de même loi, de variance $\sigma^2=9$. On pose $S_n=X_1+\cdots+X_n$ et $M_n=\frac{S_n}{n}$. Exprimer $\sigma(S_n)-\sigma(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*sqrt(n)-3/sqrt(n)", variable: "n" }, difficulty: 4 },
    { title: r`Comparer les écarts types de deux moyennes`, prompt: r`Deux échantillons indépendants sont prélevés dans une même population d'écart type $\sigma>0$. Le premier est de taille $16$, le second de taille $25$. On note $M_{16}$ et $M_{25}$ les moyennes respectives de ces deux échantillons. Quelle est la valeur du rapport $\dfrac{\sigma(M_{25})}{\sigma(M_{16})}$ ?`, type: "qcm", options: [r`$\dfrac{5}{4}$`, r`$\dfrac{25}{16}$`, r`$\dfrac{16}{25}$`, r`$\dfrac{4}{5}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Taille minimale pour un écart type de fréquence au plus 0,01`, prompt: r`On note $F_n$ la fréquence empirique d'un événement de probabilité $p=0{,}5$ dans un échantillon de taille $n$. Quelle est la plus petite valeur de l'entier $n$ telle que $\sigma(F_n)\le 0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 2500 }, difficulty: 5 },
    { title: r`Taille d'un échantillon pour un écart type de fréquence donné`, prompt: r`Une urne contient $60\,\%$ de boules blanches. On effectue $n$ tirages indépendants avec remise et on note $F_n$ la fréquence empirique des boules blanches tirées. On sait que $\sigma(F_n)=0{,}05$. Quelle est la valeur de $n$ ?`, type: "qcm", options: [r`$96$`, r`$4{,}8$`, r`$24$`, r`$240$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Synthèse sur un échantillon de taille 64`, prompt: r`On prélève de façon indépendante un échantillon de taille $n=64$ dans une population d'espérance $\mu=50$ et d'écart type $\sigma=12$. On note $S_{64}=X_1+\cdots+X_{64}$ la somme des valeurs de l'échantillon et $M_{64}=\frac{S_{64}}{64}$ leur moyenne. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(S_{64})=3200$`, r`$\sigma(M_{64})=1{,}5$`, r`$V(S_{64})=144$`, r`$V(M_{64})=2{,}25$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-sommes-va-formulaire-sommes-s3": [
    { title: r`Variance d'une variable de Bernoulli`, prompt: r`Soit $B$ une variable aléatoire de Bernoulli de paramètre $p=0{,}35$. Quelle est la valeur de la variance $V(B)$ ?`, type: "qcm", options: [r`$0{,}35$`, r`$0{,}65$`, r`$0{,}2275$`, r`$0{,}1225$, obtenu en calculant $p^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(40\,;\,0{,}25)$. Quelle est son espérance $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Écart type d'une variable de Bernoulli`, prompt: r`Soit $B$ une variable aléatoire de Bernoulli de paramètre $p=0{,}2$. Donner la valeur exacte de l'écart type $\sigma(B)$, sous forme décimale exacte ou de fraction irréductible.`, type: "short", answer: { type: "short", accepted: ["0,4", "2/5"] }, difficulty: 1 },
    { title: r`Variance de Bernoulli en fonction du paramètre`, prompt: r`Soit $B$ une variable aléatoire de Bernoulli de paramètre $p$, avec $p\in[0\,;\,1]$. Exprimer la variance $V(B)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p*(1-p)", variable: "p" }, difficulty: 1 },
    { title: r`Somme de deux lois binomiales de même paramètre`, prompt: r`Soient $X\sim\mathcal{B}(12\,;\,0{,}3)$ et $Y\sim\mathcal{B}(8\,;\,0{,}3)$ deux variables aléatoires indépendantes. Quelle est la loi de la somme $X+Y$ ?`, type: "qcm", options: [r`$\mathcal{B}(20\,;\,0{,}3)$`, r`$\mathcal{B}(20\,;\,0{,}09)$`, r`$\mathcal{B}(20\,;\,0{,}6)$`, r`On ne peut pas conclure sans préciser les épreuves, car la somme de deux variables binomiales n'est pas toujours binomiale.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(50\,;\,0{,}4)$. Quelle est la valeur de sa variance $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Formules de Bernoulli et de la loi binomiale`, prompt: r`À propos des variables de Bernoulli et de la loi binomiale, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour une variable de Bernoulli $B$ de paramètre $p$, on a $E(B)=p$ et $V(B)=p(1-p)$.`, r`Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $\sigma(X)=np(1-p)$.`, r`Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $E(X)=np$.`, r`Pour une variable de Bernoulli $B$ de paramètre $p$, on a $\sigma(B)=\sqrt{p(1-p)}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Variance d'un nombre de succès en fonction de p`, prompt: r`On répète $20$ fois, de façon indépendante, une même épreuve de Bernoulli de paramètre $p$, avec $p\in[0\,;\,1]$. On note $X$ le nombre de succès obtenus. Exprimer la variance $V(X)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "20*p*(1-p)", variable: "p" }, difficulty: 2 },
    { title: r`Maximum de la variance d'une variable de Bernoulli`, prompt: r`Soit $B$ une variable de Bernoulli de paramètre $p\in[0\,;\,1]$. Quelle affirmation concernant $V(B)=p(1-p)$ est vraie ?`, type: "qcm", options: [r`La variance est maximale pour $p=\frac{1}{4}$, et ce maximum vaut $\frac{1}{2}$`, r`La variance est maximale pour $p=\frac{1}{2}$, et ce maximum vaut $\frac{1}{2}$`, r`La variance est minimale pour $p=\frac{1}{2}$, et ce minimum vaut $\frac{1}{4}$`, r`La variance est maximale pour $p=\frac{1}{2}$, et ce maximum vaut $\frac{1}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de la variance d'une somme`, prompt: r`Quelles affirmations sur la variance et l'écart type sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`, r`Pour tous réels $a$ et $b$ et toute variable aléatoire $X$, on a $V(aX+b)=a^2V(X)$.`, r`Si $X$ et $Y$ sont indépendantes, alors $\sigma(X+Y)=\sigma(X)+\sigma(Y)$.`, r`Pour toutes variables aléatoires $X$ et $Y$, on a $V(X+Y)=V(X)+V(Y)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Linéarité de l'espérance sans indépendance`, prompt: r`Un joueur participe à trois épreuves. Ses gains éventuels $G_1$, $G_2$ et $G_3$, exprimés en euros, ne sont pas supposés indépendants et ont pour espérances respectives $12$, $7$ et $18$. Le joueur paie une inscription de $15$ euros. On note $G=G_1+G_2+G_3-15$ son gain net. Quelle est l'espérance $E(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 3 },
    { title: r`Variance de la moyenne d'un échantillon`, prompt: r`On prélève $n=36$ variables aléatoires indépendantes $X_1,\ldots,X_{36}$ de même variance $\sigma^2=9$, et on note $M_{36}=\frac{X_1+\cdots+X_{36}}{36}$ leur moyenne. Quelle est la variance $V(M_{36})$ ?`, type: "qcm", options: [r`$9$, car la variance ne change pas lorsqu'on fait une moyenne.`, r`$\frac{1}{4}$`, r`$324$`, r`$\frac{1}{2}$, en divisant l'écart type $3$ par $6$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Variance d'une combinaison linéaire de deux binomiales`, prompt: r`On considère deux variables aléatoires indépendantes $X\sim\mathcal{B}(5\,;\,p)$ et $Y\sim\mathcal{B}(3\,;\,p)$, où $p\in[0\,;\,1]$. Exprimer la variance de $2X+Y$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "23*p*(1-p)", variable: "p" }, difficulty: 4 },
    { title: r`Retrouver les paramètres n et p d'une loi binomiale`, prompt: r`Une variable aléatoire $X$ suit une loi binomiale $\mathcal{B}(n\,;\,p)$ avec $n\ge1$ et $p\in[0\,;\,1]$. On sait que $E(X)=18$ et $V(X)=4{,}5$. Quels sont les paramètres $n$ et $p$ ?`, type: "qcm", options: [r`$n=72$ et $p=\frac{1}{4}$, en confondant $p$ avec le rapport $\frac{V(X)}{E(X)}$`, r`$n=24$ et $p=\frac{1}{4}$`, r`$n=24$ et $p=\frac{3}{4}$`, r`$n=18$ et $p=\frac{3}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Stabilité de la loi binomiale et hypothèses`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X\sim\mathcal{B}(10\,;\,0{,}2)$ et $Y\sim\mathcal{B}(15\,;\,0{,}2)$ sont indépendantes, alors $X+Y\sim\mathcal{B}(25\,;\,0{,}2)$.`, r`Si $X\sim\mathcal{B}(10\,;\,0{,}2)$ et $Y\sim\mathcal{B}(15\,;\,0{,}3)$ sont indépendantes, alors $X+Y\sim\mathcal{B}(25\,;\,0{,}5)$.`, r`Si $X\sim\mathcal{B}(10\,;\,0{,}2)$ et $Y\sim\mathcal{B}(15\,;\,0{,}2)$ ne sont pas indépendantes, alors $X+Y$ ne suit pas nécessairement une loi binomiale.`, r`Si $X\sim\mathcal{B}(10\,;\,0{,}2)$ et $Y\sim\mathcal{B}(15\,;\,0{,}2)$ sont indépendantes, alors $E(X+Y)=5$ et $V(X+Y)=4$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Seuil sur la variance d'une loi binomiale`, prompt: r`On considère $X\sim\mathcal{B}(100\,;\,p)$ avec $p\in[0\,;\,1]$. Pour quelles valeurs de $p$ a-t-on $V(X)\ge 24$ ?`, type: "qcm", options: [r`$p\in[0{,}4\,;\,0{,}6]$`, r`$p\in[0{,}5\,;\,0{,}6]$`, r`$p\in[0\,;\,0{,}4]\cup[0{,}6\,;\,1]$`, r`Aucune valeur, car $V(X)\le 100\times\frac{1}{4}=25$ et la valeur $24$ ne serait jamais atteinte exactement.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Variance d'une différence coefficientée de binomiales`, prompt: r`On considère deux variables aléatoires indépendantes $X\sim\mathcal{B}(12\,;\,p)$ et $Y\sim\mathcal{B}(8\,;\,p)$, avec $p\in[0\,;\,1]$. On pose $Z=3X-2Y$. Exprimer la variance $V(Z)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "140*p*(1-p)", variable: "p" }, difficulty: 5 },
    { title: r`Taille d'échantillon pour un écart type de fréquence`, prompt: r`On considère $X\sim\mathcal{B}(n\,;\,0{,}5)$ avec $n\ge1$, et on note $F=\frac{X}{n}$ la fréquence des succès. Quelle est la plus petite valeur de l'entier $n$ telle que l'écart type de $F$ soit inférieur ou égal à $0{,}05$ ?`, type: "short", answer: { type: "short", accepted: ["100"] }, difficulty: 5 },
    { title: r`Production défectueuse et moyenne de lots`, prompt: r`Une usine fabrique des pièces. La machine A produit $40$ pièces et la machine B en produit $60$. Chaque pièce est défectueuse avec la probabilité $0{,}05$, indépendamment des autres. On note $X_A$ et $X_B$ les nombres de pièces défectueuses produites par A et B, et $X=X_A+X_B$ le nombre total de pièces défectueuses. On considère ensuite $25$ productions indépendantes identiques à celle-ci, et on note $M$ la moyenne des $25$ nombres de pièces défectueuses par production. Calculer $V(M)$.`, type: "numeric", answer: { type: "numeric", value: 0.19 }, difficulty: 6 },
    { title: r`Gain à un jeu de dés et moyenne sur cent parties`, prompt: r`Dans un jeu, un joueur lance $25$ fois un dé truqué pour lequel la probabilité d'obtenir un $6$ est $p$, les lancers étant indépendants. On note $X$ le nombre de $6$ obtenus. On sait que $E(X)=5$. Le joueur reçoit $2$ euros par $6$ obtenu et paie $1$ euro par lancer ; son gain est donc $G=2X-25$. Il joue ensuite $100$ parties indépendantes identiques à celle-ci, et on note $M$ la moyenne de ses $100$ gains. Calculer $V(M)$.`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-probabilites-p3-s5": [
    r`**Étape 1 — Rappeler le rôle des probabilités.**
La loi de $X$ donne les probabilités $P(X=x_i)$ pour chaque valeur $x_i$. L'espérance est la moyenne des valeurs de $X$, chacune étant pondérée par sa probabilité.

**Étape 2 — Écrire la formule.**
On a donc
$$E(X)=\sum_{i=1}^{r} x_i\,P(X=x_i).$$

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A ferait la somme des probabilités, qui vaut $1$, la proposition C donnerait $E(X^2)$ et la proposition D ferait une moyenne simple sans tenir compte des probabilités.

> **Conclusion.** La bonne réponse est la proposition B : « $E(X)=\sum_{i=1}^{r} x_i\,P(X=x_i)$ ».`,
    r`**Étape 1 — Appliquer la formule de l'espérance.**
On a
$$E(X)=0\times P(X=0)+1\times P(X=1)+2\times P(X=2).$$

**Étape 2 — Remplacer les probabilités.**
Avec les données de l'énoncé,
$$E(X)=0\times0{,}2+1\times0{,}5+2\times0{,}3.$$

**Étape 3 — Calculer.**
On obtient $E(X)=0+0{,}5+0{,}6=1{,}1$. L'espérance est bien comprise entre la plus petite valeur $0$ et la plus grande valeur $2$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}1}$.`,
    r`**Étape 1 — Interpréter la somme.**
Les événements $\{X=x_1\},\dots,\{X=x_r\}$ sont deux à deux incompatibles, car $X$ ne peut prendre qu'une seule valeur à la fois. Leur réunion est l'univers tout entier, puisque $X$ prend toujours l'une des valeurs $x_1,\dots,x_r$.

**Étape 2 — Additionner les probabilités.**
Par additivité,
$$P(X=x_1)+\dots+P(X=x_r)=P(\Omega)=1.$$

**Étape 3 — Conclure.**
La somme des probabilités de la loi de $X$ vaut bien $1$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire le calcul de l'espérance.**
La formule donne
$$E(X)=1\times P(X=1)+2\times P(X=2)+3\times P(X=3).$$

**Étape 2 — Remplacer les valeurs.**
On a $P(X=1)=0{,}3$, $P(X=2)=0{,}2$ et $P(X=3)=0{,}5$, donc
$$E(X)=1\times0{,}3+2\times0{,}2+3\times0{,}5.$$

**Étape 3 — Calculer.**
On obtient $E(X)=0{,}3+0{,}4+1{,}5=2{,}2$. La valeur est comprise entre $1$ et $3$, ce qui est cohérent avec la définition d'une moyenne pondérée.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'espérance est la somme des produits $x_i\,P(X=x_i)$ : c'est bien la moyenne des valeurs de $X$ pondérée par leurs probabilités. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La variance est définie par $V(X)=E\big((X-E(X))^2\big)$. C'est l'espérance d'une quantité positive ou nulle, donc $V(X)\ge0$ : la proposition B est vraie. L'écart type est par définition $\sigma(X)=\sqrt{V(X)}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $V(X)$ est une espérance de carrés, elle ne peut pas être strictement négative. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)$ est la moyenne pondérée des valeurs de $X$ par leurs probabilités. », la proposition B : « $V(X)=E\big((X-E(X))^2\big)$ est un nombre positif ou nul. » et la proposition C : « L'écart type vérifie $\sigma(X)=\sqrt{V(X)}$. ».`,
    r`**Étape 1 — Poser le calcul.**
L'espérance vaut
$$E(X)=0\times P(X=0)+1\times P(X=1)+2\times P(X=2).$$

**Étape 2 — Remplacer les données.**
On a $P(X=0)=0{,}1$, $P(X=1)=0{,}3$ et $P(X=2)=0{,}6$, donc
$$E(X)=0\times0{,}1+1\times0{,}3+2\times0{,}6.$$

**Étape 3 — Calculer et choisir.**
On obtient $E(X)=0+0{,}3+1{,}2=1{,}5$, ce qui correspond à la proposition C. La proposition A est la valeur $1$ et la proposition B est $1{,}2$, obtenue en oubliant $P(X=0)$.

> **Conclusion.** La bonne réponse est la proposition C : « $1{,}5$ ».`,
    r`**Étape 1 — Calculer l'espérance.**
On a
$$E(X)=1\times0{,}2+3\times0{,}8=0{,}2+2{,}4=2{,}6.$$

**Étape 2 — Calculer les écarts au carré.**
Les écarts sont $1-2{,}6=-1{,}6$ et $3-2{,}6=0{,}4$. Leurs carrés valent $2{,}56$ et $0{,}16$.

**Étape 3 — Appliquer la définition de la variance.**
On obtient
$$V(X)=2{,}56\times0{,}2+0{,}16\times0{,}8=0{,}512+0{,}128=0{,}64.$$
La variance est bien positive. L'écart type vaudrait $\sqrt{0{,}64}=0{,}8$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}64}$.`,
    r`**Étape 1 — Utiliser la définition.**
Par définition,
$$V(X)=E\big((X-E(X))^2\big).$$

**Étape 2 — Étudier le signe.**
Pour chaque issue, $(X-E(X))^2\ge0$. Les probabilités sont positives ou nulles, donc la somme $\sum_i (x_i-E(X))^2P(X=x_i)$ est une somme de termes positifs ou nuls.

**Étape 3 — Conclure.**
Ainsi $V(X)\ge0$. La variance ne peut être négative ; elle mesure la dispersion autour de l'espérance. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire la formule.**
On a
$$E(X)=0\times0{,}2+1\times0{,}3+2\times0{,}5.$$

**Étape 2 — Effectuer les produits.**
Les termes valent respectivement $0$, $0{,}3$ et $1$, donc
$$E(X)=0+0{,}3+1=1{,}3.$$

**Étape 3 — Contrôler.**
La valeur $1{,}3$ est bien comprise entre $0$ et $2$, les valeurs extrêmes de $X$. La somme des probabilités $0{,}2+0{,}3+0{,}5$ vaut $1$, donc la loi est valide.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}3}$.`,
    r`**Étape 1 — Calculer l'espérance.**
On a
$$E(X)=-1\times0{,}2+0\times0{,}5+1\times0{,}3=-0{,}2+0{,}3=0{,}1.$$
La proposition A est vraie.

**Étape 2 — Calculer la variance.**
Les écarts à l'espérance sont $-1-0{,}1=-1{,}1$, $0-0{,}1=-0{,}1$ et $1-0{,}1=0{,}9$. Donc
$$V(X)=(-1{,}1)^2\times0{,}2+(-0{,}1)^2\times0{,}5+0{,}9^2\times0{,}3=0{,}242+0{,}005+0{,}243=0{,}49.$$
La proposition B est vraie.

**Étape 3 — Écart type et proposition D.**
On a $\sigma(X)=\sqrt{0{,}49}=0{,}7$ : la proposition C est vraie. La proposition D confond variance et écart type en annonçant $V(X)=0{,}7$ : elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=0{,}1$ », la proposition B : « $V(X)=0{,}49$ » et la proposition C : « $\sigma(X)=0{,}7$ ».`,
    r`**Étape 1 — Poser le calcul.**
L'espérance vaut
$$E(X)=1\times0{,}1+2\times0{,}2+3\times0{,}3+4\times0{,}4.$$

**Étape 2 — Effectuer les produits.**
On obtient
$$E(X)=0{,}1+0{,}4+0{,}9+1{,}6.$$

**Étape 3 — Calculer et choisir.**
La somme vaut $3$, ce qui correspond à la proposition D. La proposition A donnerait $2{,}5$, la proposition B $2{,}8$ et la proposition C $3{,}2$. Le résultat $3$ est bien compris entre $1$ et $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Écrire la formule de l'espérance.**
On a
$$E(X)=0\times0{,}1+1\times0{,}2+2\times0{,}3+3\times0{,}4.$$

**Étape 2 — Calculer terme à terme.**
Les produits valent $0$, $0{,}2$, $0{,}6$ et $1{,}2$.

**Étape 3 — Additionner.**
On obtient
$$E(X)=0+0{,}2+0{,}6+1{,}2=2.$$
La valeur $2$ est bien comprise entre $0$ et $3$, et la somme des probabilités vaut $0{,}1+0{,}2+0{,}3+0{,}4=1$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la définition de l'écart type.**
L'écart type d'une variable aléatoire $X$ mesure la dispersion autour de l'espérance, dans la même unité que $X$. Il est défini à partir de la variance.

**Étape 2 — Écrire la relation.**
On a
$$\sigma(X)=\sqrt{V(X)}.$$
La variance est positive ou nulle, donc la racine carrée est bien définie.

**Étape 3 — Conclure.**
L'égalité annoncée est la définition même de l'écart type. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'espérance.**
La loi est symétrique autour de $0$, donc
$$E(X)=-2\times0{,}25+0\times0{,}5+2\times0{,}25=-0{,}5+0{,}5=0.$$

**Étape 2 — Appliquer la définition de la variance.**
Comme $E(X)=0$, on a $V(X)=E(X^2)$. Or
$$E(X^2)=(-2)^2\times0{,}25+0^2\times0{,}5+2^2\times0{,}25=4\times0{,}25+4\times0{,}25=2.$$

**Étape 3 — Conclure.**
Ainsi $V(X)=2$. L'écart type vaut $\sqrt2$, mais c'est bien la variance qui est demandée.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $E(X)$ et $E(X^2)$.**
On a
$$E(X)=0\times0{,}4+1\times0{,}1+2\times0{,}5=0{,}1+1=1{,}1,$$
et
$$E(X^2)=0^2\times0{,}4+1^2\times0{,}1+2^2\times0{,}5=0{,}1+2=2{,}1.$$
Les propositions A et B sont vraies.

**Étape 2 — Calculer la variance.**
Par la définition ou par la formule de Koenig,
$$V(X)=E(X^2)-\big(E(X)\big)^2=2{,}1-1{,}1^2=2{,}1-1{,}21=0{,}89.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'écart type vaut $\sigma(X)=\sqrt{0{,}89}\approx0{,}943$, et non $0{,}89$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=1{,}1$ », la proposition B : « $E(X^2)=2{,}1$ » et la proposition C : « $V(X)=0{,}89$ ».`,
    r`**Étape 1 — Identifier les gains et leurs probabilités.**
La variable aléatoire $G$ prend la valeur $20$ avec la probabilité $0{,}1$ et la valeur $-5$ avec la probabilité $0{,}9$.

**Étape 2 — Appliquer la formule de l'espérance.**
On obtient
$$E(G)=20\times0{,}1+(-5)\times0{,}9=2-4{,}5.$$

**Étape 3 — Calculer et choisir.**
Ainsi $E(G)=-2{,}5$, ce qui correspond à la proposition A. L'espérance étant négative, le jeu est défavorable au joueur, qui perd en moyenne $2{,}50$ euros par partie. La proposition B omet le signe négatif de la perte.

> **Conclusion.** La bonne réponse est la proposition A : « $-2{,}5$ ».`,
    r`**Étape 1 — Calculer l'espérance.**
On a
$$E(X)=-1\times0{,}3+0\times0{,}2+1\times0{,}5=-0{,}3+0{,}5=0{,}2.$$

**Étape 2 — Calculer $E(X^2)$.**
Comme $(-1)^2=1$ et $1^2=1$,
$$E(X^2)=1\times0{,}3+0\times0{,}2+1\times0{,}5=0{,}8.$$

**Étape 3 — Calculer la variance.**
On obtient
$$V(X)=E(X^2)-\big(E(X)\big)^2=0{,}8-0{,}2^2=0{,}8-0{,}04=0{,}76.$$
La variance est positive, ce qui est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}76}$.`,
    r`**Étape 1 — Écrire l'espérance.**
Si $X$ prend les valeurs $x_1,\dots,x_r$ toutes strictement positives, alors
$$E(X)=\sum_{i=1}^{r} x_i\,P(X=x_i).$$

**Étape 2 — Étudier les termes.**
Chaque produit $x_iP(X=x_i)$ est positif ou nul car $x_i>0$ et $P(X=x_i)\ge0$. De plus, la somme des probabilités vaut $1$, donc au moins une probabilité est strictement positive. Le terme correspondant est alors strictement positif.

**Étape 3 — Conclure.**
Une somme de termes positifs ou nuls dont l'un est strictement positif est strictement positive : $E(X)>0$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $E(X)$.**
On a
$$E(X)=1\times0{,}2+2\times0{,}5+4\times0{,}3=0{,}2+1+1{,}2=2{,}4.$$
La proposition A est vraie.

**Étape 2 — Calculer $E(X^2)$.**
On obtient
$$E(X^2)=1^2\times0{,}2+2^2\times0{,}5+4^2\times0{,}3=0{,}2+2+4{,}8=7.$$
La proposition B est vraie.

**Étape 3 — Calculer $V(X)$ et $\sigma(X)$.**
Ainsi
$$V(X)=E(X^2)-\big(E(X)\big)^2=7-2{,}4^2=7-5{,}76=1{,}24.$$
La proposition C est vraie. En revanche $\sigma(X)=\sqrt{1{,}24}\approx1{,}114$, et non $1{,}24$ : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=2{,}4$ », la proposition B : « $E(X^2)=7$ » et la proposition C : « $V(X)=1{,}24$ ».`,
    r`**Étape 1 — Identifier les valeurs et les probabilités.**
Le gain $G$ vaut $18$ avec la probabilité $\dfrac16$ et $-3$ avec la probabilité $\dfrac56$.

**Étape 2 — Calculer l'espérance.**
On obtient
$$E(G)=18\times\frac16+(-3)\times\frac56=3-\frac{15}{6}.$$

**Étape 3 — Simplifier.**
Or $\dfrac{15}{6}=2{,}5$, donc
$$E(G)=3-2{,}5=0{,}5.$$
L'espérance est positive : le jeu est légèrement favorable au joueur, avec un gain moyen de $0{,}50$ euro par partie.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
  ],
  "tle-probabilites-p3-s6": [
    r`**Étape 1 — Développer la définition de la variance.**
On a $V(X)=E\big((X-E(X))^2\big)$. En développant le carré,
$$(X-E(X))^2=X^2-2E(X)X+\big(E(X)\big)^2.$$

**Étape 2 — Prendre l'espérance.**
Par linéarité de l'espérance,
$$V(X)=E(X^2)-2E(X)E(X)+\big(E(X)\big)^2=E(X^2)-\big(E(X)\big)^2.$$

**Étape 3 — Choisir la proposition.**
La proposition B est la formule de Koenig. La proposition A ajoute le carré de l'espérance au lieu de le retrancher, les propositions C et D sont des erreurs de signe ou de parenthèses.

> **Conclusion.** La bonne réponse est la proposition B : « $V(X)=E(X^2)-\big(E(X)\big)^2$ ».`,
    r`**Étape 1 — Écrire la formule de Koenig.**
Pour toute variable aléatoire $X$,
$$V(X)=E(X^2)-\big(E(X)\big)^2.$$

**Étape 2 — Remplacer les données.**
On a $E(X)=2$ et $E(X^2)=5$, donc
$$V(X)=5-2^2=5-4.$$

**Étape 3 — Calculer.**
On obtient $V(X)=1$. La variance est bien positive, et l'écart type vaudrait $\sqrt1=1$. On peut vérifier la cohérence du résultat avec la formule réarrangée $E(X^2)=V(X)+\big(E(X)\big)^2=1+2^2=5$, qui redonne bien la donnée initiale.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la démonstration.**
En développant $(X-E(X))^2$ et en prenant l'espérance, on obtient
$$V(X)=E(X^2)-2E(X)E(X)+\big(E(X)\big)^2=E(X^2)-\big(E(X)\big)^2.$$

**Étape 2 — Reconnaître la formule.**
L'égalité $V(X)=E(X^2)-\big(E(X)\big)^2$ est exactement la formule de Koenig énoncée dans la question.

**Étape 3 — Conclure.**
Elle est valable pour toute variable aléatoire $X$ d'espérance et de variance finies. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Isoler $E(X^2)$.**
La formule de Koenig s'écrit
$$V(X)=E(X^2)-\big(E(X)\big)^2.$$
Donc
$$E(X^2)=V(X)+\big(E(X)\big)^2.$$

**Étape 2 — Remplacer les valeurs.**
Avec $E(X)=3$ et $V(X)=4$, on obtient
$$E(X^2)=4+3^2=4+9.$$

**Étape 3 — Calculer.**
Ainsi $E(X^2)=13$. On vérifie que $E(X^2)\ge(E(X))^2$, ce qui est cohérent avec le signe positif de la variance.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La formule de Koenig $V(X)=E(X^2)-\big(E(X)\big)^2$ est vraie pour toute variable aléatoire $X$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La variance est l'espérance d'un carré, donc $V(X)\ge0$ : la proposition B est vraie. En réarrangeant la formule de Koenig, $E(X^2)=V(X)+\big(E(X)\big)^2\ge\big(E(X)\big)^2$, donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D ajoute les deux termes au lieu de retrancher le carré de l'espérance : elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)=E(X^2)-\big(E(X)\big)^2$. », la proposition B : « $V(X)\ge0$. » et la proposition C : « $E(X^2)\ge\big(E(X)\big)^2$. ».`,
    r`**Étape 1 — Appliquer la formule de Koenig.**
On a
$$V(X)=E(X^2)-\big(E(X)\big)^2.$$

**Étape 2 — Remplacer les données.**
Ici $E(X)=1{,}5$ et $E(X^2)=3{,}25$, donc
$$V(X)=3{,}25-1{,}5^2=3{,}25-2{,}25.$$

**Étape 3 — Calculer et choisir.**
On obtient $V(X)=1$, ce qui correspond à la proposition C. La proposition A est $E(X^2)-E(X)$, la proposition B est $E(X^2)-E(X)^2+0{,}75$ et la proposition D est le carré de l'espérance.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Écrire la formule réarrangée.**
De $V(X)=E(X^2)-\big(E(X)\big)^2$, on tire
$$E(X^2)=V(X)+\big(E(X)\big)^2.$$

**Étape 2 — Remplacer.**
On a $E(X)=4$ et $V(X)=7$, donc
$$E(X^2)=7+4^2=7+16.$$

**Étape 3 — Calculer et vérifier.**
On obtient $E(X^2)=23$. On vérifie que la variance reconstituée vaut $23-16=7$, ce qui redonne bien la donnée initiale. Comme $E(X^2)\ge\big(E(X)\big)^2$, le résultat $23\ge16$ est cohérent avec le signe positif de la variance.

> **Conclusion.** La valeur cherchée est $\boxed{23}$.`,
    r`**Étape 1 — Utiliser la formule de Koenig.**
Pour toute variable aléatoire $X$,
$$V(X)=E(X^2)-\big(E(X)\big)^2.$$

**Étape 2 — Étudier la différence.**
La variance est positive ou nulle, donc
$$E(X^2)-\big(E(X)\big)^2\ge0.$$
Ainsi $E(X^2)\ge\big(E(X)\big)^2$, avec égalité seulement lorsque la variance est nulle.

**Étape 3 — Conclure avec un exemple.**
Par exemple, pour $X$ prenant les valeurs $0$ et $2$ avec probabilités $0{,}5$ et $0{,}5$, on a $E(X)=1$, $E(X^2)=2$ et $(E(X))^2=1\neq2$. L'égalité annoncée pour toute variable $X$ est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer $E(X)$.**
On a
$$E(X)=0\times0{,}2+1\times0{,}3+2\times0{,}5=0{,}3+1=1{,}3.$$

**Étape 2 — Calculer $E(X^2)$.**
On obtient
$$E(X^2)=0^2\times0{,}2+1^2\times0{,}3+2^2\times0{,}5=0{,}3+2=2{,}3.$$

**Étape 3 — Appliquer Koenig.**
Ainsi
$$V(X)=E(X^2)-\big(E(X)\big)^2=2{,}3-1{,}3^2=2{,}3-1{,}69=0{,}61.$$
La variance est positive ; l'écart type vaut $\sqrt{0{,}61}\approx0{,}781$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}61}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La formule de Koenig donne
$$V(X)=5-2^2=5-4=1.$$
La proposition A est vraie. L'écart type vaut $\sigma(X)=\sqrt{V(X)}=\sqrt1=1$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $E(X^2)=5$ et $\big(E(X)\big)^2=4$, donc $E(X^2)\ge\big(E(X)\big)^2$. C'est une conséquence générale de $V(X)\ge0$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D annonce $V(X)=5$, ce qui confond $V(X)$ et $E(X^2)$. Or $V(X)=1$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)=1$ », la proposition B : « $\sigma(X)=1$ » et la proposition C : « $E(X^2)\ge\big(E(X)\big)^2$ ».`,
    r`**Étape 1 — Calculer $E(X)$.**
On a
$$E(X)=1\times0{,}2+2\times0{,}5+4\times0{,}3=0{,}2+1+1{,}2=2{,}4.$$

**Étape 2 — Calculer $E(X^2)$.**
On obtient
$$E(X^2)=1^2\times0{,}2+2^2\times0{,}5+4^2\times0{,}3=0{,}2+2+4{,}8=7.$$

**Étape 3 — Appliquer Koenig et choisir.**
Ainsi
$$V(X)=7-2{,}4^2=7-5{,}76=1{,}24,$$
ce qui correspond à la proposition D. La proposition A est $V(X)$ arrondie, la proposition B est $E(X)$ et la proposition C est $E(X^2)$.

> **Conclusion.** La bonne réponse est la proposition D : « $1{,}24$ ».`,
    r`**Étape 1 — Écrire la formule de Koenig.**
On a
$$V(X)=E(X^2)-\big(E(X)\big)^2.$$

**Étape 2 — Remplacer les valeurs.**
Ici $E(X)=1{,}2$ et $E(X^2)=2{,}44$, donc
$$V(X)=2{,}44-1{,}2^2=2{,}44-1{,}44.$$

**Étape 3 — Calculer.**
On obtient $V(X)=1$. La variance est positive et l'écart type vaut $\sqrt1=1$. On peut contrôler le calcul avec la formule réarrangée $E(X^2)=V(X)+\big(E(X)\big)^2=1+1{,}2^2=1+1{,}44=2{,}44$, ce qui redonne bien la donnée de l'énoncé.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Partir de la formule de Koenig.**
Pour toute variable aléatoire $X$,
$$V(X)=E(X^2)-\big(E(X)\big)^2.$$

**Étape 2 — Isoler $E(X^2)$.**
En ajoutant $\big(E(X)\big)^2$ aux deux membres, on obtient
$$E(X^2)=\big(E(X)\big)^2+V(X).$$

**Étape 3 — Conclure.**
L'égalité annoncée est donc vraie pour toute variable aléatoire $X$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $E(X)$.**
On a
$$E(X)=0\times0{,}1+2\times0{,}3+4\times0{,}6=0+0{,}6+2{,}4=3.$$

**Étape 2 — Calculer $E(X^2)$.**
On obtient
$$E(X^2)=0^2\times0{,}1+2^2\times0{,}3+4^2\times0{,}6=0+1{,}2+9{,}6=10{,}8.$$

**Étape 3 — Appliquer Koenig.**
Ainsi
$$V(X)=10{,}8-3^2=10{,}8-9=1{,}8.$$
La variance est positive et l'écart type vaut $\sqrt{1{,}8}\approx1{,}342$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}8}$.`,
    r`**Étape 1 — Calculer $E(X)$ et $E(X^2)$.**
On a
$$E(X)=1\times0{,}4+3\times0{,}6=0{,}4+1{,}8=2{,}2,$$
et
$$E(X^2)=1^2\times0{,}4+3^2\times0{,}6=0{,}4+5{,}4=5{,}8.$$
Les propositions A et B sont vraies.

**Étape 2 — Calculer la variance.**
La formule de Koenig donne
$$V(X)=5{,}8-2{,}2^2=5{,}8-4{,}84=0{,}96.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'écart type vaut $\sigma(X)=\sqrt{0{,}96}\approx0{,}980$, et non $0{,}96$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=2{,}2$ », la proposition B : « $E(X^2)=5{,}8$ » et la proposition C : « $V(X)=0{,}96$ ».`,
    r`**Étape 1 — Calculer la variance.**
La formule de Koenig donne
$$V(X)=E(X^2)-\big(E(X)\big)^2=7{,}25-2{,}5^2=7{,}25-6{,}25=1.$$

**Étape 2 — Calculer l'écart type.**
On a
$$\sigma(X)=\sqrt{V(X)}=\sqrt1=1.$$

**Étape 3 — Choisir la proposition.**
L'écart type vaut $1$, ce qui correspond à la proposition A. La proposition B est $1{,}25$, la proposition C est $0{,}25$ et la proposition D est $2$ ; aucune ne correspond à $\sqrt{V(X)}$.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Calculer $E(X)$.**
On a
$$E(X)=-2\times0{,}2+1\times0{,}5+3\times0{,}3=-0{,}4+0{,}5+0{,}9=1.$$

**Étape 2 — Calculer $E(X^2)$.**
On obtient
$$E(X^2)=(-2)^2\times0{,}2+1^2\times0{,}5+3^2\times0{,}3=0{,}8+0{,}5+2{,}7=4.$$

**Étape 3 — Appliquer Koenig.**
Ainsi
$$V(X)=4-1^2=4-1=3.$$
La variance vaut $3$ et l'écart type $\sqrt3\approx1{,}732$. On peut vérifier que $E(X^2)=V(X)+\big(E(X)\big)^2=3+1^2=4$, ce qui redonne bien le calcul précédent de $E(X^2)$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la formule de Koenig.**
Pour toute variable aléatoire $X$,
$$V(X)=E(X^2)-\big(E(X)\big)^2.$$

**Étape 2 — Utiliser le signe de la variance.**
La variance est l'espérance du carré $(X-E(X))^2$, donc $V(X)\ge0$. On en déduit
$$E(X^2)-\big(E(X)\big)^2\ge0.$$

**Étape 3 — Conclure.**
Ainsi $E(X^2)\ge\big(E(X)\big)^2$. L'inégalité annoncée est vraie pour toute variable aléatoire $X$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la variance.**
La formule de Koenig donne
$$V(X)=20-4^2=20-16=4.$$
La proposition A est vraie.

**Étape 2 — Calculer l'écart type.**
Comme $\sigma(X)=\sqrt{V(X)}$, on obtient $\sigma(X)=\sqrt4=2$ : la proposition B est vraie. La proposition C reproduit le calcul $E(X^2)-\big(E(X)\big)^2=20-16=4$, donc elle est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D confond la variance avec $E(X^2)$ : elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)=4$ », la proposition B : « $\sigma(X)=2$ » et la proposition C : « $E(X^2)-\big(E(X)\big)^2=4$ ».`,
    r`**Étape 1 — Calculer $E(X)$.**
On a
$$E(X)=0\times0{,}2+2\times0{,}3+5\times0{,}5=0+0{,}6+2{,}5=3{,}1.$$

**Étape 2 — Calculer $E(X^2)$.**
On obtient
$$E(X^2)=0^2\times0{,}2+2^2\times0{,}3+5^2\times0{,}5=0+1{,}2+12{,}5=13{,}7.$$

**Étape 3 — Appliquer Koenig.**
Ainsi
$$V(X)=13{,}7-3{,}1^2=13{,}7-9{,}61=4{,}09.$$
La variance est positive et l'écart type vaut $\sqrt{4{,}09}\approx2{,}022$.

> **Conclusion.** La valeur cherchée est $\boxed{4{,}09}$.`,
  ],
  "tle-probabilites-p3-s7": [
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
Pour tous réels $a$ et $b$, l'espérance vérifie
$$E(aX+b)=aE(X)+b.$$

**Étape 2 — Justifier la formule.**
La constante $b$ s'ajoute à chaque valeur de $aX$, et la somme des probabilités vaut $1$, donc l'espérance de $b$ est $b$. Le coefficient $a$ factorise ensuite dans la somme définissant l'espérance.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A oublie la constante $b$, la proposition C retranche $b$ au lieu de l'ajouter et la proposition D oublie le coefficient $a$.

> **Conclusion.** La bonne réponse est la proposition B : « $aE(X)+b$ ».`,
    r`**Étape 1 — Rappeler la linéarité.**
Pour toutes variables aléatoires $X$ et $Y$,
$$E(X+Y)=E(X)+E(Y).$$

**Étape 2 — Remplacer les valeurs.**
On a $E(X)=3$ et $E(Y)=4$, donc
$$E(X+Y)=3+4.$$

**Étape 3 — Calculer.**
On obtient $E(X+Y)=7$. L'espérance de la somme est la somme des espérances, sans qu'aucune hypothèse d'indépendance ne soit nécessaire. Le résultat est cohérent avec la linéarité de l'espérance, qui s'applique à toute combinaison linéaire de variables aléatoires définies sur le même univers.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Écrire la définition de l'espérance.**
Si $X$ et $Y$ sont définies sur le même univers, alors
$$E(X+Y)=\sum_{\omega} \big(X(\omega)+Y(\omega)\big)P(\{\omega\}).$$

**Étape 2 — Séparer la somme.**
En répartissant la somme sur les deux termes,
$$E(X+Y)=\sum_{\omega} X(\omega)P(\{\omega\})+\sum_{\omega} Y(\omega)P(\{\omega\})=E(X)+E(Y).$$

**Étape 3 — Conclure.**
La linéarité de l'espérance est vraie pour toutes variables aléatoires $X$ et $Y$ définies sur le même univers, qu'elles soient indépendantes ou non. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule affine.**
On sait que
$$E(aX+b)=aE(X)+b.$$

**Étape 2 — Remplacer $a$, $b$ et $E(X)$.**
Ici $a=3$, $b=-1$ et $E(X)=2$, donc
$$E(3X-1)=3\times2-1.$$

**Étape 3 — Calculer.**
On obtient $E(3X-1)=6-1=5$. La valeur est cohérente avec la valeur moyenne $2$ de $X$, multipliée par $3$ puis diminuée de $1$. On peut aussi écrire $E(3X-1)=3E(X)+E(-1)=3\times2-1=5$, ce qui illustre la linéarité de l'espérance.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La linéarité de l'espérance donne $E(aX+b)=aE(X)+b$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
En développant la définition, $V(aX+b)=a^2V(X)$ : le coefficient $a$ est au carré et la constante $b$ ne joue aucun rôle. La proposition B est vraie. En prenant la racine carrée, $\sigma(aX+b)=\sqrt{a^2V(X)}=\lvert a\rvert\,\sigma(X)$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $a=-1$, la formule donne $V(-X)=(-1)^2V(X)=V(X)$, et non $-V(X)$. Changer le signe ne change pas la dispersion : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(aX+b)=aE(X)+b$ », la proposition B : « $V(aX+b)=a^2V(X)$ » et la proposition C : « $\sigma(aX+b)=\lvert a\rvert\,\sigma(X)$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour tous réels $a$ et $b$,
$$E(aX+b)=aE(X)+b.$$

**Étape 2 — Remplacer les valeurs.**
Ici $a=2$, $b=3$ et $E(X)=4$, donc
$$E(2X+3)=2\times4+3.$$

**Étape 3 — Calculer et choisir.**
On obtient $E(2X+3)=8+3=11$, ce qui correspond à la proposition C. La proposition A est $4+3$, la proposition B est $2\times4$ et la proposition D est $2\times(4+3)$.

> **Conclusion.** La bonne réponse est la proposition C : « $11$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour tous réels $a$ et $b$,
$$V(aX+b)=a^2V(X).$$

**Étape 2 — Identifier $a$ et $b$.**
Ici $a=3$ et $b=-2$. La constante $-2$ n'intervient pas dans la variance, seul le coefficient $3$ compte, élevé au carré.

**Étape 3 — Calculer.**
On obtient
$$V(3X-2)=3^2\times V(X)=9\times5=45.$$
La variance est bien positive et a été multipliée par $9$.

> **Conclusion.** La valeur cherchée est $\boxed{45}$.`,
    r`**Étape 1 — Utiliser la transformation affine.**
On écrit $-X=(-1)X+0$. La formule $V(aX+b)=a^2V(X)$ donne
$$V(-X)=(-1)^2V(X)=1\times V(X).$$

**Étape 2 — Interpréter.**
Changer le signe de toutes les valeurs de $X$ ne modifie pas les écarts à la moyenne : les écarts sont simplement changés en leurs opposés, donc leurs carrés restent identiques. La dispersion est inchangée.

**Étape 3 — Conclure.**
On a bien $V(-X)=V(X)$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la linéarité.**
Pour toutes variables aléatoires $X$ et $Y$,
$$E(X+Y)=E(X)+E(Y).$$

**Étape 2 — Remplacer les données.**
On a $E(X)=1{,}5$ et $E(Y)=0{,}5$, donc
$$E(X+Y)=1{,}5+0{,}5.$$

**Étape 3 — Calculer.**
On obtient $E(X+Y)=2$. La moyenne de la somme est bien la somme des moyennes, sans condition d'indépendance. On peut vérifier que $E(X)+E(Y)=1{,}5+0{,}5=2$, ce qui redonne exactement le résultat demandé.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
On a $E(3X-1)=3E(X)-1=3\times4-1=11$ : la proposition A est vraie. Ensuite $V(3X-1)=3^2V(X)=9\times2=18$ : la proposition B est vraie. Enfin $\sigma(3X-1)=\sqrt{18}=3\sqrt2$, ce qui est aussi $\lvert3\rvert\sigma(X)$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La formule donne $V(-X)=(-1)^2V(X)=V(X)=2$, et non $-2$. Une variance ne peut pas être négative. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(3X-1)=11$ », la proposition B : « $V(3X-1)=18$ » et la proposition C : « $\sigma(3X-1)=3\sqrt2$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $Y=-2X+3$, on a
$$V(Y)=V(-2X+3)=(-2)^2V(X).$$

**Étape 2 — Remplacer $V(X)$.**
Comme $V(X)=4$,
$$V(Y)=4\times4=16.$$

**Étape 3 — Choisir la proposition.**
On obtient $V(Y)=16$, ce qui correspond à la proposition D. La proposition A est négative, ce qui est impossible pour une variance ; la proposition B oublie le carré ; la proposition C recopie $V(X)$ sans tenir compte du coefficient.

> **Conclusion.** La bonne réponse est la proposition D : « $16$ ».`,
    r`**Étape 1 — Utiliser l'écart type d'une transformation affine.**
Pour tous réels $a$ et $b$,
$$\sigma(aX+b)=\lvert a\rvert\,\sigma(X).$$

**Étape 2 — Identifier $a$.**
Ici $Y=5X-1$, donc $a=5$ et $b=-1$. La constante $-1$ ne modifie pas l'écart type, tandis que le coefficient $5$ le multiplie par $\lvert5\rvert=5$.

**Étape 3 — Calculer.**
On obtient
$$\sigma(Y)=5\times\sigma(X)=5\times2=10.$$
On peut vérifier que $V(Y)=25\times4=100$, donc $\sigma(Y)=\sqrt{100}=10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour toute variable aléatoire $X$ et tous réels $a$ et $b$,
$$V(aX+b)=a^2V(X).$$

**Étape 2 — Justifier.**
On a $aX+b-E(aX+b)=a\big(X-E(X)\big)$. En élevant au carré et en prenant l'espérance, on obtient $a^2E\big((X-E(X))^2\big)=a^2V(X)$.

**Étape 3 — Conclure.**
La constante $b$ disparaît et le coefficient $a$ est élevé au carré. La formule annoncée est donc vraie. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
Pour tous réels $a$ et $b$ et toutes variables $X$ et $Y$,
$$E(aX+bY)=aE(X)+bE(Y).$$

**Étape 2 — Remplacer les données.**
Avec $E(X)=2$ et $E(Y)=5$,
$$E(2X+3Y)=2\times2+3\times5.$$

**Étape 3 — Calculer.**
On obtient $E(2X+3Y)=4+15=19$. La linéarité permet de traiter chaque terme séparément, sans hypothèse d'indépendance.

> **Conclusion.** La valeur cherchée est $\boxed{19}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La linéarité donne $E(X+Y)=E(X)+E(Y)=2+1=3$ : la proposition A est vraie. De même $E(X-Y)=E(X)-E(Y)=2-1=1$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a
$$E(3X+2)=3E(X)+2=3\times2+2=8,$$
 donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On calcule $E(2X-Y)=2E(X)-E(Y)=2\times2-1=3$, et non $5$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X+Y)=3$ », la proposition B : « $E(X-Y)=1$ » et la proposition C : « $E(3X+2)=8$ ».`,
    r`**Étape 1 — Écrire la formule affine.**
Pour tous réels $a$ et $b$,
$$E(aX+b)=aE(X)+b.$$

**Étape 2 — Remplacer les valeurs.**
Ici $a=-3$, $b=2$ et $E(X)=3$, donc
$$E(Y)=E(-3X+2)=-3\times3+2.$$

**Étape 3 — Calculer et choisir.**
On obtient $E(Y)=-9+2=-7$, ce qui correspond à la proposition A. La proposition B oublie le signe négatif, la proposition C oublie la constante $2$ et la proposition D ajoute $2$ au lieu de le retrancher après multiplication.

> **Conclusion.** La bonne réponse est la proposition A : « $-7$ ».`,
    r`**Étape 1 — Calculer la variance de $Y$.**
On a $Y=-2X+5$, donc
$$V(Y)=(-2)^2V(X)=4\times2=8.$$

**Étape 2 — Passer à l'écart type.**
L'écart type est la racine carrée de la variance :
$$\sigma(Y)=\sqrt{V(Y)}=\sqrt8=2\sqrt2.$$

**Étape 3 — Arrondir.**
Or $\sqrt2\approx1{,}4142$, donc $\sigma(Y)\approx2{,}8284$. Le chiffre des centièmes est $2$ et le chiffre suivant est $8$, donc l'arrondi au centième est $2{,}83$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{2{,}83}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
Pour tous réels $a$ et $b$,
$$\sigma(aX+b)=\lvert a\rvert\,\sigma(X).$$

**Étape 2 — Appliquer avec $a<0$.**
Si $a<0$, alors $\lvert a\rvert=-a$, donc
$$\sigma(aX+b)=-a\,\sigma(X).$$
L'écart type est toujours positif ou nul, alors que $a\sigma(X)$ serait négatif ou nul.

**Étape 3 — Conclure.**
La formule annoncée sans valeur absolue est fausse lorsque $a<0$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
On a $E(Y)=-3E(X)+4=-3\times2+4=-2$ : la proposition A est vraie. Pour la variance, $V(Y)=(-3)^2V(X)=9\times5=45$ : la proposition B est vraie. Enfin $\sigma(Y)=\sqrt{45}=\sqrt{9\times5}=3\sqrt5$, donc la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
Une variance est toujours positive ou nulle : $V(Y)=-45$ est impossible. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(Y)=-2$ », la proposition B : « $V(Y)=45$ » et la proposition C : « $\sigma(Y)=3\sqrt5$ ».`,
    r`**Étape 1 — Utiliser la linéarité.**
Pour tous réels $a$ et $b$,
$$E(aX+bY+c)=aE(X)+bE(Y)+c.$$

**Étape 2 — Remplacer les données.**
Ici $a=2$, $b=-3$, $c=4$, $E(X)=1{,}5$ et $E(Y)=-0{,}5$. Donc
$$E(2X-3Y+4)=2\times1{,}5-3\times(-0{,}5)+4.$$

**Étape 3 — Calculer.**
On obtient $3+1{,}5+4=8{,}5$. Le signe moins devant $3Y$ transforme bien $-3\times(-0{,}5)$ en $+1{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{8{,}5}$.`,
  ],
  "tle-probabilites-p3-s8": [
    r`**Étape 1 — Rappeler la formule d'additivité.**
Lorsque $X$ et $Y$ sont indépendantes, la variance de la somme est la somme des variances :
$$V(X+Y)=V(X)+V(Y).$$

**Étape 2 — Justifier brièvement.**
En développant $V(X+Y)=E\big((X+Y)^2\big)-\big(E(X+Y)\big)^2$, le terme croisé fait intervenir $E(XY)$. L'indépendance donne $E(XY)=E(X)E(Y)$, ce qui annule ce terme croisé.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A correspondrait à une multiplication des variances, la proposition C à une différence et la proposition D à l'écart type de la somme.

> **Conclusion.** La bonne réponse est la proposition B : « $V(X)+V(Y)$ ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Les variables $X$ et $Y$ sont indépendantes, donc
$$V(X+Y)=V(X)+V(Y).$$

**Étape 2 — Remplacer les données.**
On a $V(X)=3$ et $V(Y)=5$, d'où
$$V(X+Y)=3+5.$$

**Étape 3 — Calculer.**
On obtient $V(X+Y)=8$. La variance de la somme est bien supérieure à chacune des variances, ce qui est cohérent avec l'additivité. On peut en déduire l'écart type de la somme : $\sigma(X+Y)=\sqrt8=2\sqrt2$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler le contre-exemple du cours.**
Soit $X$ une variable de Bernoulli de paramètre $p\in\,]0\,;\,1[$ et $Y=1-X$. Alors $X+Y=1$, donc $V(X+Y)=V(1)=0$.

**Étape 2 — Calculer la somme des variances.**
On sait que $V(X)=p(1-p)$ et que $Y$ suit aussi une loi de Bernoulli de paramètre $1-p$, donc $V(Y)=p(1-p)$. Ainsi
$$V(X)+V(Y)=2p(1-p)>0.$$

**Étape 3 — Conclure.**
On obtient $V(X+Y)=0\neq V(X)+V(Y)$ : l'additivité des variances n'est pas vraie pour toutes les variables, elle nécessite l'indépendance. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les variances.**
On sait que $V(X)=\big(\sigma(X)\big)^2=2^2=4$ et $V(Y)=\big(\sigma(Y)\big)^2=3^2=9$.

**Étape 2 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes,
$$V(X+Y)=V(X)+V(Y)=4+9.$$

**Étape 3 — Calculer.**
On obtient $V(X+Y)=13$. On peut en déduire l'écart type de la somme : $\sigma(X+Y)=\sqrt{13}$, qui n'est pas égal à $\sigma(X)+\sigma(Y)=5$.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est la définition de l'indépendance de deux variables aléatoires : pour tous réels $x$ et $y$, $P(X=x \text{ et } Y=y)=P(X=x)P(Y=y)$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
L'indépendance entraîne $E(XY)=E(X)E(Y)$ : la proposition B est vraie. Elle entraîne aussi $V(X+Y)=V(X)+V(Y)$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'espérance d'une somme est toujours la somme des espérances : $E(X+Y)=E(X)+E(Y)$, et non $E(X)E(Y)$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $X$ et $Y$ sont indépendantes, alors $P(X=x \text{ et } Y=y)=P(X=x)P(Y=y)$. », la proposition B : « Si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$. » et la proposition C : « Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$. ».`,
    r`**Étape 1 — Appliquer l'additivité des variances.**
Les variables $X$ et $Y$ sont indépendantes, donc
$$V(X+Y)=V(X)+V(Y).$$

**Étape 2 — Remplacer les valeurs.**
On obtient
$$V(X+Y)=4+6=10.$$

**Étape 3 — Choisir la proposition.**
Le résultat $10$ correspond à la proposition C. La proposition A est le produit $4\times6$, la proposition B est la différence $6-4$ et la proposition D est une somme mal calculée. La variance de la somme est bien supérieure à chaque variance.

> **Conclusion.** La bonne réponse est la proposition C : « $10$ ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Pour deux variables indépendantes $X$ et $Y$,
$$E(XY)=E(X)E(Y).$$

**Étape 2 — Remplacer les valeurs.**
On a $E(X)=2$ et $E(Y)=5$, donc
$$E(XY)=2\times5.$$

**Étape 3 — Calculer.**
On obtient $E(XY)=10$. L'espérance du produit est le produit des espérances, propriété caractéristique de l'indépendance. On peut vérifier que le résultat est compatible avec les valeurs moyennes $2$ et $5$ des deux variables.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
La propriété $E(XY)=E(X)E(Y)$ est vraie lorsque $X$ et $Y$ sont indépendantes, mais elle n'est pas vraie pour toutes les variables.

**Étape 2 — Construire un exemple simple.**
Soit $X$ une variable de Bernoulli de paramètre $p\in\,]0\,;\,1[$ et $Y=1-X$. Alors $XY=X(1-X)=0$ car $X^2=X$, donc $E(XY)=0$. Or $E(X)=p$ et $E(Y)=1-p$, donc $E(X)E(Y)=p(1-p)>0$.

**Étape 3 — Conclure.**
Ainsi $E(XY)\neq E(X)E(Y)$ dans cet exemple : l'égalité n'est pas générale, elle nécessite l'indépendance. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Les variables $X$ et $Y$ sont indépendantes, donc
$$V(X+Y)=V(X)+V(Y).$$

**Étape 2 — Remplacer les données.**
On a $V(X)=2$ et $V(Y)=7$, d'où
$$V(X+Y)=2+7.$$

**Étape 3 — Calculer.**
On obtient $V(X+Y)=9$. On peut en déduire que $\sigma(X+Y)=\sqrt9=3$. L'écart type de la somme n'est pas la somme des écarts types, mais le calcul de la variance reste additif.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La linéarité donne $E(X+Y)=E(X)+E(Y)=3+4=7$ : la proposition A est vraie. L'indépendance donne $V(X+Y)=V(X)+V(Y)=1+2=3$ : la proposition B est vraie. Enfin $E(XY)=E(X)E(Y)=3\times4=12$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La proposition D annonce $V(X+Y)=5$, ce qui additionnerait $E(X)$ et $V(Y)$ ou plusieurs grandeurs sans rapport. La variance de la somme vaut $3$, donc la proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X+Y)=7$ », la proposition B : « $V(X+Y)=3$ » et la proposition C : « $E(XY)=12$ ».`,
    r`**Étape 1 — Décomposer la combinaison linéaire.**
Les variables $X$ et $Y$ sont indépendantes, donc $2X$ et $-Y$ le sont aussi. On a
$$V(2X-Y)=V(2X)+V(-Y).$$

**Étape 2 — Appliquer la transformation affine.**
On sait que $V(2X)=2^2V(X)=4\times5=20$ et que $V(-Y)=(-1)^2V(Y)=3$.

**Étape 3 — Additionner et choisir.**
Ainsi $V(2X-Y)=20+3=23$, ce qui correspond à la proposition D. La proposition A est $5+3$, la proposition B est $5-3$ et la proposition C oublie le carré du coefficient $2$.

> **Conclusion.** La bonne réponse est la proposition D : « $23$ ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes, les variables $3X$ et $2Y$ sont indépendantes et
$$V(3X+2Y)=V(3X)+V(2Y).$$

**Étape 2 — Appliquer la transformation affine.**
On a $V(3X)=3^2V(X)=9\times4=36$ et $V(2Y)=2^2V(Y)=4\times5=20$.

**Étape 3 — Additionner.**
On obtient
$$V(3X+2Y)=36+20=56.$$
La variance de la somme est bien la somme des variances des deux termes, grâce à l'indépendance.

> **Conclusion.** La valeur cherchée est $\boxed{56}$.`,
    r`**Étape 1 — Rappeler le résultat du cours.**
Lorsque $X$ et $Y$ sont indépendantes, la définition de l'indépendance donne $P(X=x \text{ et } Y=y)=P(X=x)P(Y=y)$ pour tous réels $x$ et $y$.

**Étape 2 — En déduire l'espérance du produit.**
En reportant dans $E(XY)=\sum_{x,y}xy\,P(X=x)P(Y=y)$ et en séparant les sommes, on obtient
$$E(XY)=\left(\sum_x xP(X=x)\right)\left(\sum_y yP(Y=y)\right)=E(X)E(Y).$$

**Étape 3 — Conclure.**
L'égalité $E(XY)=E(X)E(Y)$ est donc vraie pour deux variables indépendantes. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'indépendance pour la différence.**
Si $X$ et $Y$ sont indépendantes, alors $X$ et $-Y$ sont indépendantes, donc
$$V(X-Y)=V(X)+V(-Y).$$

**Étape 2 — Calculer.**
On a $V(X)=6$ et $V(-Y)=(-1)^2V(Y)=V(Y)=4$. Ainsi
$$V(X-Y)=6+4=10.$$

**Étape 3 — Interpréter.**
La variance d'une différence est la somme des variances, et non leur différence : le signe moins disparaît lorsqu'on élève le coefficient au carré. Le résultat est bien positif.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'indépendance donne $V(X+Y)=V(X)+V(Y)=2+3=5$ : la proposition A est vraie. De même, $X$ et $-Y$ sont indépendantes et $V(-Y)=V(Y)$, donc $V(X-Y)=2+3=5$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a
$$V(2X+Y)=V(2X)+V(Y)=4V(X)+V(Y)=4\times2+3=11,$$
 donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D annonce $V(2X+Y)=7$, ce qui reviendrait à $2V(X)+V(Y)=4+3$, sans élever le coefficient $2$ au carré. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X+Y)=5$ », la proposition B : « $V(X-Y)=5$ » et la proposition C : « $V(2X+Y)=11$ ».`,
    r`**Étape 1 — Calculer $X+Y$.**
Comme $Y=1-X$, on a
$$X+Y=X+1-X=1.$$

**Étape 2 — Calculer la variance.**
La variable $X+Y$ est constante égale à $1$, donc sa variance est nulle :
$$V(X+Y)=V(1)=0.$$

**Étape 3 — Choisir la proposition.**
Le résultat $0$ correspond à la proposition A. La proposition B est $V(X)+V(Y)=0{,}21+0{,}21=0{,}42$, la proposition C est $V(X)=0{,}3\times0{,}7=0{,}21$ et la proposition D est la valeur de la constante. Ici $X$ et $Y$ ne sont pas indépendantes et l'additivité des variances échoue.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Calculer la variance de la somme.**
Les variables $X$ et $Y$ sont indépendantes, donc
$$V(X+Y)=V(X)+V(Y)=3+4=7.$$

**Étape 2 — Passer à l'écart type.**
On a
$$\sigma(X+Y)=\sqrt{V(X+Y)}=\sqrt7.$$

**Étape 3 — Arrondir.**
Or $\sqrt7\approx2{,}6458$. Le chiffre des centièmes est $4$ et le chiffre suivant est $5$, donc l'arrondi au centième est $2{,}65$. On remarque que $\sigma(X)+\sigma(Y)=\sqrt3+2\neq\sqrt7$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{2{,}65}$.`,
    r`**Étape 1 — Calculer les variances séparément.**
La variable $X$ suit une loi de Bernoulli de paramètre $p$, donc $V(X)=p(1-p)$. Comme $Y=1-X$ suit une loi de Bernoulli de paramètre $1-p$, on a $V(Y)=p(1-p)$ également.

**Étape 2 — Calculer $V(X+Y)$.**
Or $X+Y=1$, donc $V(X+Y)=0$.

**Étape 3 — Comparer.**
Alors que $V(X)+V(Y)=2p(1-p)>0$ pour $p\in\,]0\,;\,1[$, on a $V(X+Y)=0$. L'additivité des variances est donc fausse ici, car $X$ et $Y$ ne sont pas indépendantes. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La linéarité donne $E(2X+3Y)=2E(X)+3E(Y)=2\times2+3\times3=4+9=13$ : la proposition A est vraie. Avec l'indépendance,
$$V(2X+3Y)=V(2X)+V(3Y)=4V(X)+9V(Y)=4\times4+9\times5=16+45=61,$$
 donc la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
L'indépendance entraîne $E(XY)=E(X)E(Y)=2\times3=6$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D confond produit et somme des espérances : $E(X)+E(Y)=5$, alors que $E(XY)=6$. Elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(2X+3Y)=13$ », la proposition B : « $V(2X+3Y)=61$ » et la proposition C : « $E(XY)=6$ ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Les variables $X$ et $Y$ sont indépendantes, donc $3X$ et $-2Y$ sont indépendantes et
$$V(3X-2Y)=V(3X)+V(-2Y).$$

**Étape 2 — Calculer chaque variance.**
On a
$$V(3X)=3^2V(X)=9\times2=18,$$
et
$$V(-2Y)=(-2)^2V(Y)=4\times3=12.$$

**Étape 3 — Additionner et tenir compte de la constante.**
Ainsi $V(3X-2Y)=18+12=30$. La constante $+4$ ne modifie pas la variance : $V(Z)=30$.

> **Conclusion.** La valeur cherchée est $\boxed{30}$.`,
  ],
  "tle-probabilites-p3-s9": [
    r`**Étape 1 — Rappeler la loi de Bernoulli.**
Une variable $X$ suit la loi de Bernoulli de paramètre $p$ lorsque $X$ prend les valeurs $0$ et $1$ avec
$$P(X=1)=p,\qquad P(X=0)=1-p.$$

**Étape 2 — Calculer l'espérance.**
Par définition,
$$E(X)=0\times P(X=0)+1\times P(X=1)=0\times(1-p)+1\times p=p.$$

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A donne $P(X=0)$, la proposition C donne la variance $p(1-p)$ et la proposition D est la somme des probabilités.

> **Conclusion.** La bonne réponse est la proposition B : « $p$ ».`,
    r`**Étape 1 — Identifier le paramètre.**
La variable $X$ suit la loi de Bernoulli de paramètre $p=0{,}3$. Elle vaut $1$ avec la probabilité $0{,}3$ et $0$ avec la probabilité $0{,}7$.

**Étape 2 — Appliquer la formule de l'espérance.**
Pour une variable de Bernoulli, $E(X)=p$. Donc
$$E(X)=0\times0{,}7+1\times0{,}3=0{,}3.$$

**Étape 3 — Conclure.**
L'espérance vaut $0{,}3$. Comme $0{,}3$ est compris entre $0$ et $1$, le résultat est cohérent avec les valeurs possibles de $X$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}3}$.`,
    r`**Étape 1 — Utiliser $X^2=X$.**
La variable $X$ ne prend que les valeurs $0$ et $1$. Pour ces deux valeurs, $0^2=0$ et $1^2=1$, donc $X^2=X$ toujours.

**Étape 2 — Calculer $E(X^2)$ puis la variance.**
On en déduit $E(X^2)=E(X)=p$. La formule de Koenig donne alors
$$V(X)=E(X^2)-\big(E(X)\big)^2=p-p^2=p(1-p).$$

**Étape 3 — Conclure.**
La variance d'une variable de Bernoulli de paramètre $p$ vaut bien $p(1-p)$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier le paramètre.**
La variable $X$ suit la loi de Bernoulli de paramètre $p=0{,}7$.

**Étape 2 — Appliquer la formule de la variance.**
On sait que $V(X)=p(1-p)$. Donc
$$V(X)=0{,}7\times(1-0{,}7)=0{,}7\times0{,}3.$$

**Étape 3 — Calculer.**
On obtient $V(X)=0{,}21$. La variance est positive et l'écart type vaut $\sqrt{0{,}21}\approx0{,}458$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}21}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour $X$ de Bernoulli de paramètre $p$, on a $P(X=1)=p$ et $P(X=0)=1-p$, donc $E(X)=p$ : la proposition A est vraie. Comme $X$ ne prend que les valeurs $0$ et $1$, on a $X^2=X$, donc $E(X^2)=E(X)=p$ : la proposition C est vraie.

**Étape 2 — Vérifier la proposition B.**
La formule de Koenig donne
$$V(X)=E(X^2)-\big(E(X)\big)^2=p-p^2=p(1-p),$$
 donc la proposition B est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $E(X)=p$, et non $1-p$, qui est la valeur de $P(X=0)$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=p$ », la proposition B : « $V(X)=p(1-p)$ » et la proposition C : « $X^2=X$ donc $E(X^2)=p$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour une variable de Bernoulli de paramètre $p$,
$$V(X)=p(1-p).$$

**Étape 2 — Remplacer $p$ par $0{,}4$.**
On obtient
$$V(X)=0{,}4\times(1-0{,}4)=0{,}4\times0{,}6.$$

**Étape 3 — Calculer et choisir.**
Ainsi $V(X)=0{,}24$, ce qui correspond à la proposition C. La proposition A recopie $p$, la proposition B est $p-0{,}2$ et la proposition D est $p^2$, qui interviendrait dans $(E(X))^2$ et non dans $p(1-p)$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}24$ ».`,
    r`**Étape 1 — Écrire la formule.**
Si $X$ suit la loi de Bernoulli de paramètre $p$, alors
$$V(X)=p(1-p).$$

**Étape 2 — Remplacer $p$ par $0{,}8$.**
On a
$$V(X)=0{,}8\times(1-0{,}8)=0{,}8\times0{,}2.$$

**Étape 3 — Calculer.**
On obtient $V(X)=0{,}16$. La variance est positive et l'écart type vaut $\sqrt{0{,}16}=0{,}4$. On peut vérifier avec la formule de Koenig : $E(X)=0{,}8$, $E(X^2)=0{,}8$, donc $V(X)=0{,}8-0{,}8^2=0{,}8-0{,}64=0{,}16$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}16}$.`,
    r`**Étape 1 — Exploiter les valeurs de $X$.**
La variable $X$ prend les valeurs $0$ et $1$. Pour ces deux valeurs, $X^2=X$ : en effet $0^2=0$ et $1^2=1$.

**Étape 2 — Prendre l'espérance.**
En appliquant l'espérance à l'égalité $X^2=X$, on obtient
$$E(X^2)=E(X).$$

**Étape 3 — Conclure.**
Comme $E(X)=p$, on a $E(X^2)=p$. L'affirmation est vraie. Cette propriété permet aussi de retrouver la variance $V(X)=p-p^2$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Rappeler la propriété.**
Pour une variable de Bernoulli de paramètre $p$, on a $X^2=X$, donc
$$E(X^2)=E(X)=p.$$

**Étape 2 — Remplacer $p$ par $0{,}6$.**
On obtient
$$E(X^2)=0{,}6.$$

**Étape 3 — Vérifier par le calcul direct.**
On peut aussi écrire $E(X^2)=0^2\times0{,}4+1^2\times0{,}6=0{,}6$. La valeur est bien comprise entre $0$ et $1$. Comme $X^2=X$, on a bien $E(X^2)=E(X)=p$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}6}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour $p=0{,}25$, on a $E(X)=p=0{,}25$ : la proposition A est vraie. De plus $P(X=0)=1-p=1-0{,}25=0{,}75$ : la proposition C est vraie.

**Étape 2 — Vérifier la proposition B.**
La variance vaut
$$V(X)=p(1-p)=0{,}25\times0{,}75=0{,}1875,$$
 donc la proposition B est vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $X^2=X$, on a $E(X^2)=E(X)=0{,}25$, et non $1$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=0{,}25$ », la proposition B : « $V(X)=0{,}1875$ » et la proposition C : « $P(X=0)=0{,}75$ ».`,
    r`**Étape 1 — Reconnaître une variable de Bernoulli.**
La variable $X$ vaut $1$ lorsque le dé donne $6$, ce qui a pour probabilité $\dfrac16$, et $0$ sinon. Donc $X$ suit la loi de Bernoulli de paramètre $p=\dfrac16$.

**Étape 2 — Appliquer la formule de la variance.**
On obtient
$$V(X)=p(1-p)=\frac16\times\left(1-\frac16\right)=\frac16\times\frac56.$$

**Étape 3 — Calculer et choisir.**
Ainsi $V(X)=\dfrac{5}{36}$, ce qui correspond à la proposition D. La proposition A est $p$, la proposition B est $1-p$ et la proposition C est $p^2$.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{5}{36}$ ».`,
    r`**Étape 1 — Identifier $p$.**
La variable $X$ suit la loi de Bernoulli de paramètre $p=0{,}35$. On a donc $1-p=0{,}65$.

**Étape 2 — Appliquer la formule.**
La variance vaut
$$V(X)=p(1-p)=0{,}35\times0{,}65.$$

**Étape 3 — Calculer.**
On obtient
$$V(X)=0{,}2275.$$
La valeur est positive et inférieure à $0{,}25$, le maximum de $p(1-p)$ atteint pour $p=0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}2275}$.`,
    r`**Étape 1 — Rappeler la variance.**
Si $X$ suit la loi de Bernoulli de paramètre $p$, alors
$$V(X)=p(1-p).$$

**Étape 2 — Passer à l'écart type.**
L'écart type est la racine carrée de la variance :
$$\sigma(X)=\sqrt{V(X)}=\sqrt{p(1-p)}.$$

**Étape 3 — Conclure.**
La quantité $p(1-p)$ est positive ou nulle pour $p\in[0;1]$, donc la racine carrée est bien définie. L'égalité annoncée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $E(X)$.**
La variable $X$ suit la loi de Bernoulli de paramètre $p=0{,}4$, donc
$$E(X)=p=0{,}4.$$

**Étape 2 — Appliquer la linéarité de l'espérance.**
On sait que $E(3X+1)=3E(X)+1$. Donc
$$E(3X+1)=3\times0{,}4+1.$$

**Étape 3 — Calculer.**
On obtient $E(3X+1)=1{,}2+1=2{,}2$. La constante $1$ s'ajoute bien après la multiplication par $3$.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}2}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour $p=0{,}6$, on a $E(X)=p=0{,}6$ : la proposition A est vraie. Comme $X^2=X$, on a $E(X^2)=p=0{,}6$ : la proposition C est vraie.

**Étape 2 — Vérifier la proposition B.**
La variance vaut
$$V(X)=p(1-p)=0{,}6\times0{,}4=0{,}24,$$
 donc la proposition B est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D confond la variance avec l'espérance : $V(X)=0{,}24$ et non $0{,}6$. Elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=0{,}6$ », la proposition B : « $V(X)=0{,}24$ » et la proposition C : « $E(X^2)=0{,}6$ ».`,
    r`**Étape 1 — Identifier la variable aléatoire du gain.**
Le gain $G$ prend la valeur $10$ avec la probabilité $0{,}2$ et la valeur $-2$ avec la probabilité $0{,}8$.

**Étape 2 — Appliquer la formule de l'espérance.**
On obtient
$$E(G)=10\times0{,}2+(-2)\times0{,}8=2-1{,}6.$$

**Étape 3 — Calculer et choisir.**
Ainsi $E(G)=0{,}4$, ce qui correspond à la proposition A. L'espérance est positive : le jeu est favorable au joueur, avec un gain moyen de $0{,}40$ euro par partie. La proposition C oublie le signe négatif de la perte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}4$ ».`,
    r`**Étape 1 — Calculer la variance de $X$.**
Pour $p=0{,}3$,
$$V(X)=p(1-p)=0{,}3\times0{,}7=0{,}21.$$

**Étape 2 — Utiliser la transformation affine.**
On sait que $V(2X+1)=2^2V(X)=4V(X)$. La constante $1$ ne modifie pas la variance.

**Étape 3 — Calculer.**
Ainsi
$$V(2X+1)=4\times0{,}21=0{,}84.$$
On peut vérifier que l'écart type correspondant vaut $\sqrt{0{,}84}\approx0{,}916$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}84}$.`,
    r`**Étape 1 — Calculer la variance pour $p=0{,}5$.**
La formule donne
$$V(X)=p(1-p)=0{,}5\times(1-0{,}5)=0{,}5\times0{,}5=0{,}25.$$

**Étape 2 — Comparer à l'affirmation.**
L'énoncé annonce $V(X)=0{,}5$, ce qui confond la variance avec le paramètre $p$ ou avec l'espérance $E(X)=0{,}5$.

**Étape 3 — Conclure.**
La variance vaut $0{,}25$ et l'écart type vaut $0{,}5$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour $p=0{,}7$, on a $E(X)=p=0{,}7$ : la proposition A est vraie. Comme $X^2=X$, on a $E(X^2)=E(X)=0{,}7$ : la proposition C est vraie.

**Étape 2 — Vérifier la proposition B.**
La variance vaut
$$V(X)=p(1-p)=0{,}7\times0{,}3=0{,}21,$$
 donc la proposition B est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $V(2X)=2^2V(X)=4\times0{,}21=0{,}84$, et non $0{,}42$ qui serait $2V(X)$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=0{,}7$ », la proposition B : « $V(X)=0{,}21$ » et la proposition C : « $E(X^2)=0{,}7$ ».`,
    r`**Étape 1 — Calculer la variance.**
La variable $X$ suit la loi de Bernoulli de paramètre $p=0{,}35$. Donc
$$V(X)=p(1-p)=0{,}35\times0{,}65=0{,}2275.$$

**Étape 2 — Calculer l'écart type.**
On a
$$\sigma(X)=\sqrt{V(X)}=\sqrt{0{,}2275}.$$

**Étape 3 — Arrondir.**
Or $\sqrt{0{,}2275}\approx0{,}47697$. Le chiffre des centièmes est $7$ et le chiffre suivant est $6$, donc l'arrondi au centième est $0{,}48$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{0{,}48}$.`,
  ],
  "tle-sommes-va-somme-s0": [
    r`**Étape 1 — Repérer les couples donnant la somme $3$.**
Comme $X$ prend les valeurs $1$ et $2$ et $Y$ les valeurs $1$ et $2$, on a $X+Y=3$ exactement lorsque $(X,Y)=(1,2)$ ou $(X,Y)=(2,1)$.

**Étape 2 — Factoriser grâce à l'indépendance.**
Les deux événements sont disjoints et $X$ et $Y$ sont indépendantes, donc
$$P(X+Y=3)=P(X=1)P(Y=2)+P(X=2)P(Y=1)=\frac{1}{3}\times\frac{3}{4}+\frac{2}{3}\times\frac{1}{4}=\frac{1}{4}+\frac{1}{6}=\frac{5}{12}.$$

**Étape 3 — Écarter les distracteurs.**
A vaut $\frac{1}{4}=P(X=1)P(Y=2)$, un seul couple oublié ; B vaut $\frac{1}{6}=P(X=2)P(Y=1)$ ; D est $P(X+Y=2)$ et non $P(X+Y=3)$. Seule C donne le bon total.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{5}{12}$ ».`,
    r`**Étape 1 — Donner la loi de $X$ et celle de $Y$.**
Dans l'urne A, $2$ jetons sur $5$ portent le numéro $0$ et $3$ sur $5$ le numéro $2$, donc $P(X=0)=\frac{2}{5}$ et $P(X=2)=\frac{3}{5}$. Dans l'urne B, $4$ jetons sur $5$ portent le numéro $1$ et $1$ sur $5$ le numéro $3$, donc $P(Y=1)=\frac{4}{5}$ et $P(Y=3)=\frac{1}{5}$.

**Étape 2 — Repérer les couples favorables.**
La somme vaut $3$ pour $(X,Y)=(0,3)$ et pour $(X,Y)=(2,1)$. Les tirages étant indépendants, on peut multiplier les probabilités :
$$P(X+Y=3)=\frac{2}{5}\times\frac{1}{5}+\frac{3}{5}\times\frac{4}{5}=\frac{2}{25}+\frac{12}{25}=\frac{14}{25}=0{,}56.$$

**Étape 3 — Vérifier.**
$P(X+Y=3)=\frac{14}{25}=0{,}56$ est bien compris entre $0$ et $1$.

> **Conclusion.** On obtient $P(X+Y=3)=\boxed{0{,}56}$.`,
    r`**Étape 1 — Reconnaître la formule du cours.**
Pour tous $i$ et $j$, la probabilité de l'intersection $\big((X=x_i)\cap(Y=y_j)\big)$ est égale au produit des probabilités $P(X=x_i)$ et $P(Y=y_j)$.

**Étape 2 — Conclure sur le vocabulaire.**
C'est exactement la définition de deux variables aléatoires indépendantes : l'indépendance se traduit par la factorisation $P\big((X=x_i)\cap(Y=y_j)\big)=P(X=x_i)\,P(Y=y_j)$ pour tous $i$ et $j$. Le mot attendu est donc l'adjectif qualifiant les deux variables.

> **Conclusion.** Les variables aléatoires $X$ et $Y$ sont « indépendantes ».`,
    r`**Étape 1 — Repérer les couples qui donnent la somme $2$.**
Les valeurs possibles sont $X\in\{0;2\}$ et $Y\in\{0;2\}$. On a $X+Y=2$ pour $(X,Y)=(0,2)$ et pour $(X,Y)=(2,0)$, et seulement pour ces deux couples.

**Étape 2 — Factoriser puis réduire.**
Par indépendance de $X$ et $Y$ :
$$P(X+Y=2)=P(X=0)P(Y=2)+P(X=2)P(Y=0)=p\times\frac{3}{4}+(1-p)\times\frac{1}{4}=\frac{3p+1-p}{4}=\frac{2p+1}{4}.$$

**Étape 3 — Contrôler sur deux valeurs de $p$.**
Si $p=0$, alors $X=2$ toujours et $P(X+Y=2)=P(Y=0)=\frac{1}{4}$, ce que donne $\frac{2\times0+1}{4}=\frac{1}{4}$. Si $p=1$, alors $P(X+Y=2)=P(Y=2)=\frac{3}{4}$, ce que donne $\frac{2\times1+1}{4}=\frac{3}{4}$. La formule est cohérente.

> **Conclusion.** On obtient $P(X+Y=2)=\boxed{\frac{2p+1}{4}}$, soit [code](2*p+1)/4[/code].`,
    r`**Étape 1 — Appliquer la formule générale.**
La probabilité de $X+Y=1$ s'obtient en sommant les probabilités conjointes de tous les couples $(x,y)$ tels que $x+y=1$. Puisque $X\in\{-1;0;1\}$ et $Y\in\{0;1\}$, les seuls couples possibles sont $(0,1)$ et $(1,0)$.

**Étape 2 — Additionner les probabilités conjointes.**
Ainsi, $P(X+Y=1)=P(X=0,Y=1)+P(X=1,Y=0)=0{,}1+0{,}2=0{,}3$.

**Étape 3 — Écarter les distracteurs.**
B vaut $0{,}2=P(X=1,Y=0)$ : un seul couple est compté. C est faux car $X$ et $Y$ ne sont pas indépendantes ici : on ne peut pas remplacer $P(X=0,Y=1)+P(X=1,Y=0)$ par $P(Y=1)$. D vaut $0{,}5=P(X+Y=0)=P(X=-1,Y=1)+P(X=0,Y=0)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}3$ ».`,
    r`**Étape 1 — Vérifier la définition et les valeurs prises.**
Par définition, pour tout $\omega\in\Omega$, $(X+Y)(\omega)=X(\omega)+Y(\omega)$ : la proposition A est vraie. Si $X$ prend les valeurs $x_i$ et $Y$ les valeurs $y_j$, alors $X+Y$ ne peut prendre que les nombres $x_i+y_j$ : la proposition C est vraie.

**Étape 2 — Utiliser l'indépendance pour la proposition B.**
Lorsque $X$ et $Y$ sont indépendantes, $P\big((X=x_i)\cap(Y=y_j)\big)=P(X=x_i)P(Y=y_j)$. En regroupant les couples tels que $x_i+y_j=k$, on obtient $P(X+Y=k)=\sum_{x_i+y_j=k}P(X=x_i)P(Y=y_j)$ : la proposition B est vraie.

**Étape 3 — Étudier le cas général.**
Même lorsque $X$ et $Y$ ne sont pas indépendantes, $X+Y$ possède une loi, donnée par la formule générale $P(X+Y=k)=\sum_{x_i+y_j=k}P\big((X=x_i)\cap(Y=y_j)\big)$. La proposition D est donc fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Repérer les couples donnant la somme $2$.**
On a $X\in\{-1;0;1\}$ et $Y\in\{0;2\}$. Les couples possibles sont $(-1,0)$, $(-1,1)$ exclu, $(0,0)$, $(0,2)$, $(1,0)$ et $(1,2)$ : la somme vaut $2$ uniquement pour $(X,Y)=(0,2)$.

**Étape 2 — Écrire puis résoudre l'équation.**
Comme $X$ et $Y$ sont indépendantes, $P(X+Y=2)=P(X=0)P(Y=2)=0{,}5\times(1-p)$. L'énoncé donne $0{,}5(1-p)=0{,}45$, donc $1-p=\frac{0{,}45}{0{,}5}=0{,}9$, d'où $p=0{,}1$.

**Étape 3 — Vérifier.**
Pour $p=0{,}1$, on a $P(Y=2)=0{,}9$ et $P(X+Y=2)=0{,}5\times0{,}9=0{,}45$, ce qui correspond bien à l'énoncé.

> **Conclusion.** On obtient $p=\boxed{0{,}1}$.`,
    r`**Étape 1 — Identifier les couples favorables.**
Comme $Y$ suit la même loi que $X$, on a $P(Y=1)=\frac{1}{3}$ et $P(Y=2)=\frac{2}{3}$. La somme $X+Y$ vaut $3$ pour les couples $(1,2)$ et $(2,1)$.

**Étape 2 — Calculer avec l'indépendance.**
Les deux couples sont disjoints et $X$ et $Y$ sont indépendantes, donc
$$P(X+Y=3)=\frac{1}{3}\times\frac{2}{3}+\frac{2}{3}\times\frac{1}{3}=\frac{2}{9}+\frac{2}{9}=\frac{4}{9}.$$

**Étape 3 — Écarter les distracteurs.**
A vaut $\frac{2}{9}$, obtenu en ne comptant qu'un seul couple ; C vaut $\frac{1}{3}=\frac{3}{9}$, mauvais dénombrement ; D vaut $\frac{5}{9}=1-\frac{4}{9}=P(X+Y\ne3)$, c'est le complément et non la probabilité demandée. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{4}{9}$ ».`,
    r`**Étape 1 — Dénombrer les tirages ordonnés.**
Les quatre jetons sont distincts : il y a $4\times3=12$ tirages ordonnés équiprobables. En particulier, $P(X=2)=\frac{2}{4}$ puis, le jeton $2$ tiré n'étant pas remis, $P(Y=2\mid X=2)=\frac{1}{3}$, donc $P(X=2,Y=2)=\frac{2}{4}\times\frac{1}{3}=\frac{1}{6}=\frac{2}{12}$.

**Étape 2 — Additionner les couples favorables.**
$X+Y=4$ pour $(1,3)$, $(3,1)$ et $(2,2)$. On a $P(X=1,Y=3)=\frac{1}{4}\times\frac{1}{3}=\frac{1}{12}$, de même $P(X=3,Y=1)=\frac{1}{12}$, et $P(X=2,Y=2)=\frac{2}{12}$. D'où
$$P(X+Y=4)=\frac{1}{12}+\frac{1}{12}+\frac{2}{12}=\frac{4}{12}=\frac{1}{3}.$$

**Étape 3 — Écarter les distracteurs.**
A $\frac{3}{8}$ suppose à tort l'indépendance : les tirages sont sans remise. B $\frac{1}{6}=\frac{2}{12}$ oublie le couple $(2,2)$. C $\frac{1}{2}$ est un dénombrement trop large. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{3}$ ».`,
    r`**Étape 1 — Décomposer l'événement selon les valeurs de $Y$.**
Comme $Y$ vaut $0$ ou $2$, on sépare deux cas disjoints. Si $Y=0$, alors $X+Y\ge4$ équivaut à $X\ge4$, donc $X=4$ : la probabilité vaut $P(X=4)P(Y=0)=\frac{1}{4}(1-p)$. Si $Y=2$, alors $X+Y\ge4$ équivaut à $X\ge2$, donc $X\in\{2;3;4\}$ : la probabilité vaut $\frac{3}{4}p$.

**Étape 2 — Additionner et réduire.**
Par indépendance et en sommant les deux cas :
$$P(X+Y\ge4)=\frac{1}{4}(1-p)+\frac{3}{4}p=\frac{1-p+3p}{4}=\frac{1+2p}{4}.$$

**Étape 3 — Contrôler aux bornes.**
Pour $p=0$, $Y=0$ et $P(X+Y\ge4)=P(X=4)=\frac{1}{4}$, ce que donne $\frac{1+0}{4}$. Pour $p=1$, $Y=2$ et $P(X+Y\ge4)=P(X\ge2)=\frac{3}{4}$, ce que donne $\frac{1+2}{4}$. La formule est cohérente.

> **Conclusion.** On obtient $P(X+Y\ge4)=\boxed{\frac{1+2p}{4}}$, soit [code](1+2*p)/4[/code].`,
    r`**Étape 1 — Lister les couples et calculer leurs probabilités.**
$X$ et $Y$ sont indépendantes, donc chaque couple $(x,y)$ a pour probabilité $P(X=x)P(Y=y)$. On obtient $P(X=-1,Y=0)=0{,}3\times0{,}4=0{,}12$, $P(X=-1,Y=2)=0{,}3\times0{,}6=0{,}18$, $P(X=1,Y=0)=0{,}7\times0{,}4=0{,}28$ et $P(X=1,Y=2)=0{,}7\times0{,}6=0{,}42$.

**Étape 2 — Regrouper par valeur de la somme.**
Les sommes correspondantes sont $0-1=-1$, $2-1=1$, $1+0=1$ et $1+2=3$. En regroupant les issues qui donnent la même somme : $P(X+Y=-1)=0{,}12$, $P(X+Y=1)=0{,}18+0{,}28=0{,}46$ et $P(X+Y=3)=0{,}42$. La somme des probabilités vaut $0{,}12+0{,}46+0{,}42=1$.

**Étape 3 — Calculer l'espérance.**
$$E(X+Y)=-1\times0{,}12+1\times0{,}46+3\times0{,}42=-0{,}12+0{,}46+1{,}26=1{,}6.$$

> **Conclusion.** On obtient $E(X+Y)=\boxed{1{,}6}$.`,
    r`**Étape 1 — Calculer les probabilités de la somme.**
Par indépendance, chaque couple $(x,y)$ a pour probabilité $P(X=x)P(Y=y)$. Les sommes possibles sont $2$ (couple $(1,1)$), $3$ (couple $(2,1)$), $4$ (couple $(1,3)$) et $5$ (couple $(2,3)$). Ainsi $P(X+Y=2)=\frac{1}{3}\times\frac{1}{4}=\frac{1}{12}$, $P(X+Y=3)=\frac{2}{3}\times\frac{1}{4}=\frac{1}{6}$, $P(X+Y=4)=\frac{1}{3}\times\frac{3}{4}=\frac{1}{4}$ et $P(X+Y=5)=\frac{2}{3}\times\frac{3}{4}=\frac{1}{2}$.

**Étape 2 — Confronter chaque affirmation aux résultats.**
A : $P(X+Y=4)=\frac{1}{4}$ est vraie. B : $P(X+Y=3)=\frac{1}{6}\ne\frac{1}{3}$ est fausse. C : $P(X+Y=5)=\frac{1}{2}$ est vraie. D : comme les événements $X+Y=4$ et $X+Y=5$ sont disjoints, $P(X+Y\ge4)=\frac{1}{4}+\frac{1}{2}=\frac{3}{4}$, donc D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Déterminer la loi de $X$ et celle de $Y$.**
Le sac contient six jetons, dont deux numérotés $1$, trois numérotés $2$ et un numéro $3$. Comme on remet le jeton, les deux tirages sont indépendants et de même loi : $P(X=1)=\frac{2}{6}=\frac{1}{3}$, $P(X=2)=\frac{3}{6}=\frac{1}{2}$ et $P(X=3)=\frac{1}{6}$.

**Étape 2 — Repérer les couples donnant la somme $4$.**
On a $X+Y=4$ pour $(1,3)$, $(3,1)$ et $(2,2)$. Par indépendance :
$$P(X+Y=4)=\frac{1}{3}\times\frac{1}{6}+\frac{1}{6}\times\frac{1}{3}+\frac{1}{2}\times\frac{1}{2}=\frac{1}{18}+\frac{1}{18}+\frac{1}{4}=\frac{2+2+9}{36}=\frac{13}{36}.$$

**Étape 3 — Écarter les distracteurs.**
B $\frac{1}{4}$ correspond au seul couple $(2,2)$ ; C $\frac{1}{9}$ aux seuls couples $(1,3)$ et $(3,1)$ ; D $\frac{1}{18}$ à un seul couple. Aucune de ces valeurs ne tient compte des trois couples à la fois. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{13}{36}$ ».`,
    r`**Étape 1 — Calculer les probabilités des trois gains.**
Les deux dés à quatre faces donnent $4\times4=16$ couples équiprobables. La somme vaut $5$ pour $(1,4)$, $(2,3)$, $(3,2)$ et $(4,1)$ : $P(X+Y=5)=\frac{4}{16}=\frac{1}{4}$. Elle vaut $2$ pour $(1,1)$ et $8$ pour $(4,4)$ : $P(X+Y=2\text{ ou }8)=\frac{2}{16}=\frac{1}{8}$. Les autres couples, au nombre de $16-4-2=10$, donnent un gain nul.

**Étape 2 — Écrire la loi du gain et son espérance.**
Le gain $G$ vaut $2$ avec la probabilité $\frac{1}{4}$, $-1$ avec la probabilité $\frac{1}{8}$ et $0$ avec la probabilité $\frac{5}{8}$. Donc
$$E(G)=2\times\frac{1}{4}+(-1)\times\frac{1}{8}+0\times\frac{5}{8}=\frac{1}{2}-\frac{1}{8}=\frac{3}{8}=0{,}375.$$

> **Conclusion.** L'espérance du gain vaut $\boxed{0{,}375}$ euro.`,
    r`**Étape 1 — Dénombrer les issues équiprobables.**
Les deux dés sont équilibrés et indépendants : il y a $n^2$ couples $(x,y)$ avec $1\le x\le n$ et $1\le y\le n$, tous de même probabilité $\frac{1}{n^2}$.

**Étape 2 — Compter les couples favorables.**
On cherche $x+y=n$, soit $y=n-x$. Pour $x$ compris entre $1$ et $n$, l'entier $n-x$ appartient à $\{1;\ldots;n\}$ si et seulement si $1\le x\le n-1$. Il y a donc exactement $n-1$ couples favorables.

**Étape 3 — Conclure et contrôler.**
Comme les $n^2$ couples sont équiprobables, $P(X+Y=n)=\frac{n-1}{n^2}$. Pour $n=2$ on trouve $\frac{1}{4}$ (seul le couple $(1,1)$ donne $2$) ; pour $n=6$ on trouve $\frac{5}{36}$, ce qui correspond aux couples $(1,5)$, $(2,4)$, $(3,3)$, $(4,2)$ et $(5,1)$.

> **Conclusion.** On obtient $P(X+Y=n)=\boxed{\frac{n-1}{n^2}}$, soit [code](n-1)/n^2[/code].`,
    r`**Étape 1 — Établir la loi de $X+Y$.**
$X$ est uniforme sur $\{0;1;2\}$ et $Y$ vaut $0$, $1$ ou $2$ avec les probabilités $\frac{1}{2}$, $\frac{1}{3}$, $\frac{1}{6}$. Par indépendance, on regroupe les couples de même somme :
$P(S=0)=\frac{1}{3}\times\frac{1}{2}=\frac{1}{6}$ ; $P(S=1)=\frac{1}{3}\times\frac{1}{3}+\frac{1}{3}\times\frac{1}{2}=\frac{5}{18}$ ; $P(S=2)=\frac{1}{3}\times\frac{1}{6}+\frac{1}{3}\times\frac{1}{3}+\frac{1}{3}\times\frac{1}{2}=\frac{1}{3}$ ; $P(S=3)=\frac{1}{3}\times\frac{1}{6}+\frac{1}{3}\times\frac{1}{3}=\frac{1}{6}$ ; $P(S=4)=\frac{1}{3}\times\frac{1}{6}=\frac{1}{18}$.

**Étape 2 — Vérifier les propositions A et B.**
$P(X+Y=1)=\frac{5}{18}\ne\frac{1}{6}$ : A est fausse. $P(X+Y=2)=\frac{1}{3}$ : B est vraie.

**Étape 3 — Vérifier les propositions C et D.**
$P(X+Y\le2)=\frac{1}{6}+\frac{5}{18}+\frac{1}{3}=\frac{3+5+6}{18}=\frac{7}{9}\ne\frac{2}{3}$ : C est fausse. $P(X+Y=4)=\frac{1}{18}$ : D est vraie. On contrôle au passage que la somme des cinq probabilités vaut $\frac{3+5+6+3+1}{18}=1$.

> **Conclusion.** La proposition B est vraie et la proposition D est vraie ; la proposition A est fausse et la proposition C est fausse.`,
    r`**Étape 1 — Calculer les lois marginales.**
La somme des quatre probabilités vaut $\frac{1}{6}+\frac{1}{3}+a+\left(\frac{1}{2}-a\right)=1$, elle ne dépend pas de $a$. Pour $X$ : $P(X=0)=\frac{1}{6}+\frac{1}{3}=\frac{1}{2}$ et $P(X=1)=\frac{1}{2}$. Pour $Y$ : $P(Y=0)=\frac{1}{6}+a$ et $P(Y=1)=\frac{1}{3}+\frac{1}{2}-a=\frac{5}{6}-a$.

**Étape 2 — Écrire la condition d'indépendance.**
L'indépendance exige en particulier $P(X=0,Y=0)=P(X=0)P(Y=0)$, soit $\frac{1}{6}=\frac{1}{2}\left(\frac{1}{6}+a\right)$. Donc $\frac{1}{6}+a=\frac{1}{3}$, d'où $a=\frac{1}{6}$.

**Étape 3 — Vérifier que cette valeur convient.**
Pour $a=\frac{1}{6}$, on a $P(Y=0)=\frac{1}{3}$ et $P(Y=1)=\frac{2}{3}$. Les quatre produits valent alors $\frac{1}{2}\times\frac{1}{3}=\frac{1}{6}$, $\frac{1}{2}\times\frac{2}{3}=\frac{1}{3}$, $\frac{1}{2}\times\frac{1}{3}=\frac{1}{6}$ et $\frac{1}{2}\times\frac{2}{3}=\frac{1}{3}$ : ils coïncident avec les quatre probabilités conjointes. A est fausse car la somme vaut $1$ pour tout $a$ ; C est fausse car $a=\frac{1}{3}$ donne $P(Y=0)=\frac{1}{2}$ mais $P(X=0)P(Y=0)=\frac{1}{4}\ne\frac{1}{6}$ ; B ne vérifie pas la condition.

> **Conclusion.** La bonne réponse est la proposition D : « $a=\frac{1}{6}$ ».`,
    r`**Étape 1 — Calculer les probabilités des sommes qui rapportent.**
Les deux dés donnent $36$ couples équiprobables. La somme vaut $7$ pour les six couples $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$ et $(6,1)$, donc $P(X+Y=7)=\frac{6}{36}=\frac{1}{6}$. La somme vaut $4$ pour $(1,3)$, $(2,2)$, $(3,1)$ et vaut $10$ pour $(4,6)$, $(5,5)$, $(6,4)$ : ces six couples donnent $P(X+Y=4\text{ ou }10)=\frac{6}{36}=\frac{1}{6}$. Les $36-6-6=24$ autres couples ne rapportent rien.

**Étape 2 — Calculer l'espérance des recettes.**
Soit $R$ la somme reçue. Alors
$$E(R)=12\times\frac{6}{36}+6\times\frac{6}{36}+0\times\frac{24}{36}=\frac{72}{36}+\frac{36}{36}=3.$$

**Étape 3 — Traduire l'équité.**
Le gain net vaut $R-m$, son espérance est $E(R)-m=3-m$. Le jeu est équitable lorsque $3-m=0$, c'est-à-dire $m=3$.

> **Conclusion.** La mise qui rend le jeu équitable est $\boxed{3}$ euros.`,
    r`**Étape 1 — Donner la loi de $X$ et celle de $Y$.**
L'urne contient $n+3$ boules dont $n$ rouges, donc $P(X=1)=\frac{n}{n+3}$ et $P(X=0)=\frac{3}{n+3}$. Comme on remet la boule, le second tirage est indépendant du premier et suit la même loi : $P(Y=1)=\frac{n}{n+3}$ et $P(Y=0)=\frac{3}{n+3}$.

**Étape 2 — Traduire l'événement $X+Y=1$.**
La somme vaut $1$ exactement lorsque $(X,Y)=(1,0)$ ou $(X,Y)=(0,1)$. Par indépendance :
$$P(X+Y=1)=\frac{n}{n+3}\times\frac{3}{n+3}+\frac{3}{n+3}\times\frac{n}{n+3}=\frac{6n}{(n+3)^2}.$$

**Étape 3 — Contrôler sur deux valeurs de $n$.**
Pour $n=1$, il y a une boule rouge et trois blanches : $P(X+Y=1)=2\times\frac{1}{4}\times\frac{3}{4}=\frac{3}{8}$, ce que donne $\frac{6}{16}=\frac{3}{8}$. Pour $n=3$, deux boules rouges et deux blanches donnent $P(X+Y=1)=\frac{1}{2}$, ce que donne $\frac{18}{36}=\frac{1}{2}$.

> **Conclusion.** On obtient $P(X+Y=1)=\boxed{\frac{6n}{(n+3)^2}}$, soit [code]6*n/(n+3)^2[/code].`,
    r`**Étape 1 — Dénombrer les issues.**
$X$ et $Y$ suivent la loi uniforme sur $\{1;2;3\}$ et sont indépendantes : les neuf couples $(x,y)$ sont équiprobables, chacun de probabilité $\frac{1}{9}$.

**Étape 2 — Établir la loi de $X+Y$.**
En regroupant les couples par somme : $X+Y=2$ pour $(1,1)$, soit $\frac{1}{9}$ ; $X+Y=3$ pour $(1,2)$ et $(2,1)$, soit $\frac{2}{9}$ ; $X+Y=4$ pour $(1,3)$, $(2,2)$ et $(3,1)$, soit $\frac{3}{9}=\frac{1}{3}$ ; $X+Y=5$ pour $(2,3)$ et $(3,2)$, soit $\frac{2}{9}$ ; $X+Y=6$ pour $(3,3)$, soit $\frac{1}{9}$.

**Étape 3 — Comparer avec une loi uniforme.**
Si $X+Y$ suivait la loi uniforme sur $\{2;3;4;5;6\}$, chacune des cinq valeurs aurait la probabilité $\frac{1}{5}$. Or ici $P(X+Y=4)=\frac{1}{3}\ne\frac{1}{5}$ et $P(X+Y=2)=\frac{1}{9}\ne\frac{1}{5}$ : la loi n'est pas uniforme.

> **Conclusion.** La proposition est « faux » : la somme de deux variables uniformes indépendantes n'est pas uniforme.`,
  ],
  "tle-sommes-va-somme-s1": [
    r`**Étape 1 — Reconnaître une transformation affine.**
La variable $2X+5$ s'écrit $aX+b$ avec $a=2$ et $b=5$. La linéarité de l'espérance donne, pour tous réels $a$ et $b$,
$$E(aX+b)=aE(X)+b.$$

**Étape 2 — Appliquer la formule.**
Ici $E(X)=3$, donc
$$E(2X+5)=2\times E(X)+5=2\times 3+5=11.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A vaut $2\times 3=6$ : elle oublie d'ajouter $b$. La proposition C vaut $2\times 5+3=13$ : les rôles de $E(X)$ et de $b$ sont inversés. La proposition D calcule $2\times(3+5)=16$ : elle applique le facteur $2$ aussi au $+5$. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $11$ ».`,
    r`**Étape 1 — Énoncer la propriété utilisée.**
Pour toutes variables aléatoires $X$ et $Y$ définies sur un même univers,
$$E(X+Y)=E(X)+E(Y),$$
sans aucune hypothèse d'indépendance.

**Étape 2 — Remplacer par les valeurs données.**
On sait que $E(X)=4{,}5$ et $E(Y)=-1{,}2$, donc
$$E(X+Y)=4{,}5+(-1{,}2)=4{,}5-1{,}2=3{,}3.$$

**Étape 3 — Contrôler le signe.**
Comme $E(Y)$ est négatif, l'espérance de la somme est inférieure à $E(X)$ : $3{,}3<4{,}5$, ce qui est bien cohérent.

> **Conclusion.** On obtient $E(X+Y)=\boxed{3{,}3}$.`,
    r`**Étape 1 — Rappeler le théorème de linéarité.**
Pour toutes variables aléatoires $X$ et $Y$ définies sur un même univers, l'égalité
$$E(X+Y)=E(X)+E(Y)$$
est vraie sans aucune hypothèse d'indépendance.

**Étape 2 — Comprendre pourquoi l'indépendance est inutile.**
Dans la démonstration, on regroupe les issues selon les valeurs de $X$ et de $Y$ : $p_i=\sum_{j=1}^{s}p_{ij}$ et $q_j=\sum_{i=1}^{r}p_{ij}$. Ces relations traduisent seulement le découpage de l'univers, et non que $p_{ij}=p_iq_j$.

**Étape 3 — Conclure.**
L'indépendance ne servirait qu'à écrire $p_{ij}=p_iq_j$, ce qui n'est jamais utilisé ici. La réponse est donc « non ».

> **Conclusion.** La réponse est « non » : l'indépendance n'est pas nécessaire pour appliquer la linéarité de l'espérance.`,
    r`**Étape 1 — Identifier la transformation affine.**
On demande l'espérance de $5X-2$, de la forme $aX+b$ avec $a=5$ et $b=-2$.

**Étape 2 — Appliquer la linéarité.**
Pour tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$. Donc
$$E(5X-2)=5E(X)-2=5m-2.$$

**Étape 3 — Vérifier sur un exemple.**
Si $m=3$, alors $E(X)=3$ et $E(5X-2)=5\times3-2=13$, ce que redonne la formule $5m-2=5\times3-2=13$.

> **Conclusion.** On obtient $E(5X-2)=\boxed{5m-2}$, soit [code]5*m-2[/code].`,
    r`**Étape 1 — Écrire la formule générale.**
Pour tous réels $a$, $b$ et $c$,
$$E(aX+bY+c)=aE(X)+bE(Y)+c.$$

**Étape 2 — Remplacer $a$, $b$ et $c$.**
Ici $a=3$, $b=-2$ et $c=1$, donc
$$E(3X-2Y+1)=3E(X)-2E(Y)+1=3\times2-2\times5+1=6-10+1=-3.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A ajoute $2E(Y)$ au lieu de le retrancher : elle donne $6+10+1=17$. La proposition B oublie le $+1$ : elle donne $6-10=-4$. La proposition D calcule $(3-2)(2+5)=7$, en multipliant les écarts des coefficients et des espérances. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $-3$ ».`,
    r`**Étape 1 — Calculer $E(X)$.**
Par définition, $E(X)$ est la somme des valeurs pondérées par leurs probabilités :
$$E(X)=-2\times0{,}3+1\times0{,}5+5\times0{,}2=-0{,}6+0{,}5+1=0{,}9.$$

**Étape 2 — Calculer $E(Y)$.**
De même,
$$E(Y)=0\times0{,}7+4\times0{,}3=1{,}2.$$

**Étape 3 — Utiliser la linéarité.**
L'égalité $E(X+Y)=E(X)+E(Y)$ ne demande pas l'indépendance, donc
$$E(X+Y)=0{,}9+1{,}2=2{,}1.$$

**Étape 4 — Contrôler la cohérence.**
Les valeurs possibles de $X+Y$ sont comprises entre $-2$ et $9$, et $2{,}1$ appartient bien à cet intervalle.

> **Conclusion.** On obtient $E(X+Y)=\boxed{2{,}1}$.`,
    r`**Étape 1 — Examiner les propositions A et B.**
Le théorème de linéarité affirme que $E(X+Y)=E(X)+E(Y)$ pour toutes variables aléatoires définies sur un même univers, sans condition d'indépendance. La proposition A est vraie et la proposition B est fausse.

**Étape 2 — Examiner la proposition C.**
Pour tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$. La proposition C est donc vraie.

**Étape 3 — Réfuter la proposition D.**
L'espérance n'est pas multiplicative. Par exemple, si $X$ prend les valeurs $-1$ et $1$ avec la probabilité $1/2$ chacune, alors $E(X)=0$ donc $(E(X))^2=0$, tandis que $E(X^2)=1$. La proposition D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Développer par linéarité.**
Pour tous réels $a$ et $b$, $E(aX+bY)=aE(X)+bE(Y)$. Avec $a=4$ et $b=-1$,
$$E(4X-Y)=4E(X)-E(Y).$$

**Étape 2 — Remplacer $E(X)$ et $E(Y)$.**
Comme $E(X)=2m$ et $E(Y)=m$,
$$E(4X-Y)=4\times2m-m=8m-m=7m.$$

**Étape 3 — Vérifier pour $m=3$.**
Alors $E(X)=6$ et $E(Y)=3$, d'où $E(4X-Y)=4\times6-3=21=7\times3$.

**Étape 4 — Contrôler pour $m=0$.**
Si $m=0$, alors $E(X)=E(Y)=0$ et $E(4X-Y)=0$, ce que confirme bien la formule $7m=0$.

> **Conclusion.** On obtient $E(4X-Y)=\boxed{7m}$, soit [code]7*m[/code].`,
    r`**Étape 1 — Interpréter $p_{ij}$.**
$p_{ij}$ est la probabilité de l'événement $(X=x_i)\cap(Y=y_j)$. Pour $i$ fixé, les événements obtenus quand $j$ varie sont incompatibles et leur réunion est l'événement $(X=x_i)$.

**Étape 2 — Sommer les probabilités.**
En ajoutant ces probabilités, on obtient donc
$$\sum_{j=1}^{s}p_{ij}=P(X=x_i)=p_i,$$
ce qui est la proposition B. De même, en fixant $j$, on trouve $\sum_{i=1}^{r}p_{ij}=q_j$.

**Étape 3 — Écarter les distracteurs.**
La proposition A inverse les rôles des deux sommes. La proposition C attribue la somme à $q_j$ au lieu de $p_i$. La proposition D n'est vraie que si $X$ et $Y$ sont indépendantes, hypothèse qui n'est jamais faite dans la démonstration.

> **Conclusion.** La bonne réponse est la proposition B : « $\sum_{j=1}^{s} p_{ij}=p_i$ pour tout $i$ ».`,
    r`**Étape 1 — Décomposer l'expression.**
La linéarité donne, pour tous réels $a$, $b$ et $c$,
$$E(aX+bY+c)=aE(X)+bE(Y)+c.$$
Ici $a=2$, $b=-3$ et $c=4$.

**Étape 2 — Calculer chaque terme.**
On a $2E(X)=2\times2{,}4=4{,}8$ et $3E(Y)=3\times1{,}6=4{,}8$. Donc
$$E(Z)=2E(X)-3E(Y)+4=4{,}8-4{,}8+4=4.$$

**Étape 3 — Justifier l'absence d'indépendance.**
Les deux jeux ne sont pas supposés indépendants, mais la linéarité de l'espérance ne requiert aucune hypothèse sur la loi du couple $(X,Y)$.

> **Conclusion.** On obtient $E(Z)=\boxed{4}$.`,
    r`**Étape 1 — Calculer $E(X)$.**
$$E(X)=0\times0{,}5+2\times0{,}25+6\times0{,}25=0+0{,}5+1{,}5=2.$$

**Étape 2 — Appliquer la linéarité.**
Pour tout réel $a$, $E(aX+3)=aE(X)+3$. Comme $E(X)=2$,
$$E(aX+3)=2a+3.$$

**Étape 3 — Contrôler pour $a=4$.**
La variable $4X+3$ prend les valeurs $3$, $11$ et $27$ avec les probabilités $0{,}5$, $0{,}25$ et $0{,}25$. Son espérance vaut $1{,}5+2{,}75+6{,}75=11$, ce qui correspond à $2\times4+3=11$.

> **Conclusion.** On obtient $E(aX+3)=\boxed{2a+3}$, soit [code]2*a+3[/code].`,
    r`**Étape 1 — Vérifier les propositions A, B et D.**
La formule $E(aX+bY+c)=aE(X)+bE(Y)+c$ est la linéarité généralisée : A est vraie. En prenant $a=1$, $b=-1$ et $c=0$, on obtient $E(X-Y)=E(X)-E(Y)$ : B est vraie. En prenant $a=3$ et $b=-5$, on obtient $E(3X-5)=3E(X)-5$ : D est vraie.

**Étape 2 — Réfuter la proposition C.**
L'égalité $E(XY)=E(X)E(Y)$ n'est pas vraie en général ; elle vaut lorsque $X$ et $Y$ sont indépendantes. Contre-exemple : $X$ et $Y$ prennent la valeur $-1$ ou $1$ avec la probabilité $1/2$, et $Y=X$. Alors $E(X)=E(Y)=0$ donc $E(X)E(Y)=0$, mais $E(XY)=E(X^2)=1$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Déterminer $E(Y)$.**
Par linéarité, $E(3X+Y)=3E(X)+E(Y)$. On sait que $E(X)=2$ et que $E(3X+Y)=11$, donc
$$3\times2+E(Y)=11, \quad\text{soit}\quad E(Y)=11-6=5.$$

**Étape 2 — Calculer $E(5X-2Y)$.**
Toujours par linéarité,
$$E(5X-2Y)=5E(X)-2E(Y)=5\times2-2\times5=10-10=0.$$

**Étape 3 — Écarter les distracteurs.**
La proposition B vaut $5E(X)=10$ : elle oublie le terme $-2E(Y)$. La proposition C vaut $5E(X)-3E(Y)=10-15=-5$ : elle utilise le coefficient $3$ de l'énoncé à la place de $2$. La proposition D est fausse : la linéarité ne demande aucune indépendance et ne nécessite pas la loi conjointe.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Traduire l'hypothèse par linéarité.**
Pour tous réels $a$ et $b$, $E(aX+bY)=aE(X)+bE(Y)$. Ici
$$E(3X-Y)=3E(X)-E(Y).$$

**Étape 2 — Remplacer $E(X)$ et $E(Y)$.**
On obtient
$$E(3X-Y)=3m-(2m+2)=3m-2m-2=m-2.$$

**Étape 3 — Résoudre et vérifier.**
L'énoncé donne $E(3X-Y)=5$, donc $m-2=5$, soit $m=7$. Vérification : $E(X)=7$, $E(Y)=2\times7+2=16$, et $3\times7-16=21-16=5$.

**Étape 4 — Contrôler l'unicité.**
Si $m=0$, alors $E(X)=0$ et $E(Y)=2$, donc $E(3X-Y)=-2$, qui est différent de $5$. La solution $m=7$ est bien la seule qui convienne.

> **Conclusion.** On obtient $m=\boxed{7}$.`,
    r`**Étape 1 — Vérifier la loi de probabilité.**
La somme des probabilités vaut $p+0{,}5+(0{,}5-p)=1$ : la loi est bien définie.

**Étape 2 — Calculer $E(X)$ en fonction de $p$.**
$$E(X)=-1\times p+0\times0{,}5+2\times(0{,}5-p)=-p+1-2p=1-3p.$$

**Étape 3 — Appliquer la linéarité.**
$$E(2X+3)=2E(X)+3=2(1-3p)+3=2-6p+3=5-6p.$$

**Étape 4 — Contrôler aux bornes.**
Pour $p=0$, $E(X)=1$ et $E(2X+3)=5$. Pour $p=0{,}5$, $E(X)=-0{,}5$ et $E(2X+3)=2$, ce qui correspond bien à $5-6\times0{,}5=2$.

> **Conclusion.** On obtient $E(2X+3)=\boxed{5-6p}$, soit [code]5-6*p[/code].`,
    r`**Étape 1 — Vérifier les propositions B et C.**
La proposition B est le théorème de linéarité : $E(X+Y)=E(X)+E(Y)$ pour toutes variables aléatoires définies sur un même univers, sans hypothèse d'indépendance. Elle est vraie. Pour C, on utilise $E(4-3X)=4-3E(X)$ ; si $E(X)=0$, on obtient bien $4$. Elle est vraie.

**Étape 2 — Réfuter les propositions A et D.**
L'égalité $E(XY)=E(X)E(Y)$ est fausse en général. Contre-exemple : $X$ et $Y$ prennent la valeur $-1$ ou $1$ avec la probabilité $1/2$, et $Y=X$. Alors $E(X)=E(Y)=0$ donc $E(X)E(Y)=0$, mais $E(XY)=E(X^2)=1$. La proposition A est fausse. Enfin, si $X$ prend les valeurs $0$ et $10$ avec la probabilité $1/2$, alors $E(X)=5$, qui n'est pas une valeur prise par $X$. La proposition D est fausse.

> **Conclusion.** La proposition B est vraie et la proposition C est vraie ; la proposition A est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Traduire l'énoncé en équations.**
Posons $u=E(X)$ et $v=E(Y)$. La linéarité donne $E(X+Y)=u+v$ et $E(2X-3Y)=2u-3v$. L'énoncé se traduit donc par $u+v=7$ et $2u-3v=-1$.

**Étape 2 — Résoudre le système.**
De $u=7-v$, on tire $2(7-v)-3v=-1$, soit $14-5v=-1$, donc $v=3$ puis $u=4$. Ainsi $E(X)=4$ et $E(Y)=3$.

**Étape 3 — Calculer $E(4X+5Y)$.**
$$E(4X+5Y)=4\times4+5\times3=16+15=31.$$

**Étape 4 — Écarter les distracteurs.**
On vérifie $u+v=7$ et $2u-3v=8-9=-1$. La proposition A correspond à $u=2$, $v=3$ (somme $5$) ; B à $u=5$, $v=3$ ($2u-3v=1$) ; C à $u=7$, $v=3$ (somme $10$). Seule D donne $31$.

> **Conclusion.** La bonne réponse est la proposition D : « $31$ ».`,
    r`**Étape 1 — Loi marginale de $X$.**
On additionne les probabilités pour une même valeur de $X$ :
$$P(X=-2)=0{,}10+0{,}15=0{,}25,\quad P(X=0)=0{,}20+0{,}10=0{,}30,\quad P(X=4)=0{,}10+0{,}35=0{,}45.$$
On vérifie $0{,}25+0{,}30+0{,}45=1$, puis
$$E(X)=-2\times0{,}25+0\times0{,}30+4\times0{,}45=-0{,}5+1{,}8=1{,}3.$$

**Étape 2 — Loi marginale de $Y$.**
$P(Y=1)=0{,}10+0{,}20+0{,}10=0{,}40$ et $P(Y=3)=0{,}15+0{,}10+0{,}35=0{,}60$, donc
$$E(Y)=1\times0{,}40+3\times0{,}60=0{,}40+1{,}80=2{,}2.$$

**Étape 3 — Appliquer la linéarité.**
$$E(3X-2Y+1)=3\times1{,}3-2\times2{,}2+1=3{,}9-4{,}4+1=0{,}5.$$

> **Conclusion.** On obtient $E(3X-2Y+1)=\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer $E(X)$.**
La loi de $X$ donne
$$E(X)=20\times0{,}1+(-5)\times0{,}9=2-4{,}5=-2{,}5.$$

**Étape 2 — Calculer $E(Y)$.**
De même,
$$E(Y)=10\times0{,}4+(-2)\times0{,}6=4-1{,}2=2{,}8.$$

**Étape 3 — Utiliser la linéarité.**
Le gain total est $X+Y$ et les deux jeux ne sont pas supposés indépendants, ce qui est sans importance :
$$E(X+Y)=E(X)+E(Y)=-2{,}5+2{,}8=0{,}3.$$

**Étape 4 — Répondre à la question.**
Comme $0{,}3>0$, l'espérance du gain total est strictement positive : la réponse est « oui ».

> **Conclusion.** La réponse est « oui » : l'espérance du gain total vaut $0{,}3$, strictement positive.`,
    r`**Étape 1 — Traduire l'hypothèse par linéarité.**
Pour tous réels $a$ et $b$, $E(aX+bY)=aE(X)+bE(Y)$. Avec $a=2$ et $b=-3$,
$$E(2X-3Y)=2E(X)-3E(Y)=2(a+1)-3(2a-3).$$

**Étape 2 — Développer et résoudre.**
$$2(a+1)-3(2a-3)=2a+2-6a+9=11-4a.$$
L'énoncé donne $11-4a=4$, donc $4a=7$ et $a=\dfrac{7}{4}$.

**Étape 3 — Calculer $E(X+Y)$.**
On a $E(X)=a+1=\dfrac{11}{4}$ et $E(Y)=2a-3=\dfrac{14}{4}-3=\dfrac{1}{2}$. Donc
$$E(X+Y)=E(X)+E(Y)=\dfrac{11}{4}+\dfrac{2}{4}=\dfrac{13}{4}.$$

**Étape 4 — Vérifier et écarter les distracteurs.**
On contrôle $2\times\dfrac{11}{4}-3\times\dfrac{1}{2}=\dfrac{22}{4}-\dfrac{6}{4}=4$. La proposition B est la valeur de $a$, pas celle de $E(X+Y)$ ; C et D ne correspondent à aucun calcul correct.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{13}{4}$ ».`,
  ],
  "tle-sommes-va-somme-s2": [
    r`**Étape 1 — Appliquer la linéarité de l'espérance.**
Pour tous réels $a$ et $b$, $E(aX+bY)=aE(X)+bE(Y)$, sans condition d'indépendance. Ici $a=3$ et $b=-2$, donc
$$E(3X-2Y)=3E(X)-2E(Y)=3\times4-2\times5=12-10=2.$$

**Étape 2 — Écarter les distracteurs.**
La proposition A vaut $3E(X)=12$ : le second terme a été oublié. La proposition C vaut $3E(X)+2E(Y)=12+10=22$ : le signe de $-2Y$ a été perdu. La proposition D vaut $E(X)+E(Y)=4+5=9$ : les coefficients $3$ et $-2$ n'ont pas été appliqués. Seule la proposition B donne $2$.

**Étape 3 — Vérifier.**
On a bien $3\times4-2\times5=12-10=2$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Énoncer la formule de l'espérance d'une somme.**
Par linéarité, $E(X_1+\cdots+X_5)=E(X_1)+\cdots+E(X_5)$, même si les variables ne sont pas indépendantes et même si leurs lois diffèrent.

**Étape 2 — Calculer.**
Chaque terme vaut $2{,}7$, donc
$$E(S_5)=5\times2{,}7=13{,}5.$$
On peut aussi appliquer directement la formule du cours $E(S_n)=n\mu$ avec $n=5$ et $\mu=2{,}7$.

**Étape 3 — Contrôler.**
$5\times2=10$ et $5\times0{,}7=3{,}5$, d'où $10+3{,}5=13{,}5$, ce qui confirme le résultat.

> **Conclusion.** On obtient $E(S_5)=\boxed{13{,}5}$.`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
On a $E(S_n)=E(X_1)+\cdots+E(X_n)$ : l'espérance d'une somme est la somme des espérances, sans hypothèse d'indépendance ni de loi commune.

**Étape 2 — Remplacer chaque espérance.**
Les $n$ variables ont toutes pour espérance $5$, donc la somme comporte $n$ termes égaux à $5$ :
$$E(S_n)=5+5+\cdots+5=5n.$$

**Étape 3 — Vérifier sur un cas particulier.**
Pour $n=3$, la formule donne $E(S_3)=5\times3=15$, ce qui correspond bien à $5+5+5=15$. La formule $E(S_n)=n\mu$ est ainsi retrouvée avec $\mu=5$.

> **Conclusion.** On obtient $E(S_n)=\boxed{5n}$, soit [code]5*n[/code].`,
    r`**Étape 1 — Calculer l'espérance de la somme.**
Les $25$ variables ont la même espérance $\mu=7$. Par linéarité, $E(S_{25})=25\times7=175$.

**Étape 2 — Tenir compte de la division par 25.**
Pour tout réel $a$, $E(aX)=aE(X)$. En particulier, diviser par $25$ revient à multiplier par $\frac{1}{25}$ :
$$E(M_{25})=E\left(\frac{S_{25}}{25}\right)=\frac{1}{25}E(S_{25})=\frac{175}{25}=7.$$

**Étape 3 — Écarter les distracteurs et interpréter.**
La proposition A est $E(S_{25})$ et non $E(M_{25})$. Les propositions B et C proviennent d'une mauvaise division. On retrouve le résultat général $E(M_n)=\mu$ : la moyenne conserve l'espérance.

> **Conclusion.** La bonne réponse est la proposition D : « $7$ ».`,
    r`**Étape 1 — Identifier la règle utilisée.**
L'égalité $E(X+Y)=E(X)+E(Y)$ est un cas particulier de l'additivité de l'espérance, appelée linéarité de l'espérance. Elle ne demande ni indépendance ni loi identique pour $X$ et $Y$.

**Étape 2 — Justifier par un exemple de dépendance.**
Si $X$ suit une loi de Bernoulli de paramètre $p\in\,]0\,;\,1[$ et $Y=1-X$, alors $X$ et $Y$ sont dépendantes, mais $E(X+Y)=E(1)=1$ et $E(X)+E(Y)=p+(1-p)=1$.

**Étape 3 — Conclure sur le mot attendu.**
La propriété qui justifie l'égalité sans hypothèse supplémentaire est donc la linéarité de l'espérance.

> **Conclusion.** La propriété demandée est la « linéarité » de l'espérance.`,
    r`**Étape 1 — Reconnaître des variables de Bernoulli.**
Pour chaque question $i$, $B_i$ prend les valeurs $1$ et $0$ avec $P(B_i=1)=0{,}85$. C'est donc une variable de Bernoulli de paramètre $0{,}85$, dont l'espérance vaut $E(B_i)=0{,}85$.

**Étape 2 — Appliquer la linéarité.**
Comme $X=B_1+\cdots+B_{20}$, la linéarité donne, sans utiliser l'indépendance,
$$E(X)=E(B_1)+\cdots+E(B_{20})=20\times0{,}85=17.$$

**Étape 3 — Contrôler.**
$20\times0{,}85=20\times\dfrac{85}{100}=17$. L'espérance du nombre total de réussites est bien $17$.

> **Conclusion.** On obtient $E(X)=\boxed{17}$.`,
    r`**Étape 1 — Décomposer le salaire.**
Le salaire est la combinaison affine $Y=3X+15$ : chaque livraison rapporte $3$ euros et la prime fixe ajoute $15$ euros.

**Étape 2 — Appliquer la linéarité.**
Pour tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$. Ainsi
$$E(Y)=3E(X)+15=3\times12+15=36+15=51.$$

**Étape 3 — Écarter les distracteurs.**
La proposition B oublie la prime fixe : $3\times12=36$. La proposition C multiplie aussi la prime par $3$ : $3\times(12+15)=81$. La proposition D additionne $12+15+3=30$ sans coefficient. Seule la proposition A donne $51$.

> **Conclusion.** La bonne réponse est la proposition A : « $51$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La linéarité $E(aX+bY)=aE(X)+bE(Y)$ est vraie pour tous réels $a,b$ et toutes variables définies sur un même univers, sans indépendance : A est vraie. L'indépendance n'est jamais requise pour additionner des espérances : B est fausse.

**Étape 2 — Vérifier les propositions C et D.**
Si $E(X_i)=\mu$ pour tout $i$, alors $E(S_n)=n\mu$ par linéarité, puis $E(M_n)=\frac{1}{n}E(S_n)=\frac{n\mu}{n}=\mu$ : C est vraie. La formule $E(S_n)=n\mu$ ne demande ni indépendance ni loi identique : D est fausse.

> **Conclusion.** La proposition A est vraie (« $E(aX+bY)=aE(X)+bE(Y)$ pour tous réels $a,b$, sans indépendance ») et la proposition C est vraie (« Si $E(X_i)=\mu$ pour tout $i$, alors $E(M_n)=\mu$ ») ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la linéarité généralisée.**
Pour des réels $a_1,\ldots,a_n$ et des variables $X_1,\ldots,X_n$ définies sur un même univers, $E\left(\sum a_iX_i\right)=\sum a_iE(X_i)$, sans hypothèse d'indépendance. Ici
$$E(C)=3E(X)-2E(Y)+5E(Z).$$

**Étape 2 — Remplacer et calculer.**
$E(C)=3\times4-2\times(-3)+5\times0{,}8=12+6+4=22$.

**Étape 3 — Contrôler les signes.**
Le terme $-2Y$ donne $-2\times(-3)=+6$, et non $-6$. Le coût espéré est donc $22$ milliers d'euros.

> **Conclusion.** On obtient $E(C)=\boxed{22}$.`,
    r`**Étape 1 — Énoncer la propriété correcte.**
Par récurrence à partir de $E(aX+bY)=aE(X)+bE(Y)$, on obtient $E(a_1X_1+\cdots+a_nX_n)=a_1E(X_1)+\cdots+a_nE(X_n)$ pour toutes variables définies sur un même univers : c'est la proposition C.

**Étape 2 — Écarter A et B.**
A multiplie par $n$ la somme des espérances : lorsque $E(X_i)=\mu$, elle donnerait $n^2\mu$ au lieu de $n\mu$. B ajoute une condition d'indépendance inutile, car la linéarité ne l'exige pas.

**Étape 3 — Écarter D.**
D oublie la division par $n$ : en réalité $E(M_n)=\frac{1}{n}\bigl(E(X_1)+\cdots+E(X_n)\bigr)$. De plus, diviser $X_i$ par $n$ divise son espérance par $n$.

> **Conclusion.** La bonne réponse est la proposition C : « $E(a_1X_1+\cdots+a_nX_n)=a_1E(X_1)+\cdots+a_nE(X_n)$ ».`,
    r`**Étape 1 — Développer l'espérance par linéarité.**
La linéarité s'applique à une combinaison de trois variables définies sur un même univers, sans hypothèse d'indépendance :
$$E(aX+3Y-Z)=aE(X)+3E(Y)-E(Z).$$

**Étape 2 — Remplacer par les valeurs connues.**
En utilisant $E(X)=4$, $E(Y)=-2$ et $E(Z)=3$, on obtient
$$a\times4+3\times(-2)-3=4a-6-3=4a-9.$$

**Étape 3 — Résoudre l'équation.**
L'égalité $E(aX+3Y-Z)=10$ s'écrit donc $4a-9=10$, soit $4a=19$. Ainsi $a=\frac{19}{4}=4{,}75$.

**Étape 4 — Vérifier.**
Pour $a=\frac{19}{4}$, on trouve $4\times\frac{19}{4}+3\times(-2)-3=19-6-3=10$. La valeur trouvée convient bien.

> **Conclusion.** On obtient $a=\boxed{4{,}75}$.`,
    r`**Étape 1 — Calculer $E(G)$.**
Par linéarité, $E(G)=E(G_1)+\cdots+E(G_n)=2+\cdots+2=2n$ : A est vraie et C est fausse, car aucune indépendance n'est nécessaire.

**Étape 2 — Étudier $E(aG)$ et $E(M)$.**
Pour tout réel $a$, $E(aG)=aE(G)=2an$ : B est vraie. Ensuite $E(M)=E\left(\frac{G}{n}\right)=\frac{1}{n}E(G)=\frac{2n}{n}=2$ : D est vraie.

**Étape 3 — Contrôler avec $n=5$.**
$E(G)=5\times2=10$ et $E(M)=E\left(\frac{G}{5}\right)=\frac{10}{5}=2$, ce qui confirme les formules.

> **Conclusion.** La proposition A est vraie (« $E(G)=2n$ pour tout $n\ge 1$, même sans indépendance »), la proposition B est vraie (« Pour tout réel $a$, $E(aG)=2an$ ») et la proposition D est vraie (« $E(M)=2$ pour tout $n\ge 1$ ») ; la proposition C est fausse.`,
    r`**Étape 1 — Exprimer $E(Y)$.**
Chaque tir donne une variable de Bernoulli de paramètre $p$, d'espérance $p$, donc $E(X)=np$ par linéarité. Ainsi $E(Y)=5E(X)-2n=5np-2n=n(5p-2)$.

**Étape 2 — Étudier le signe.**
Comme $n\ge 1$, $E(Y)>0$ équivaut à $5p-2>0$, soit $p>\frac{2}{5}=0{,}4$. Le facteur $n$ ne change pas le signe.

**Étape 3 — Écarter les distracteurs.**
A et B donnent des seuils trop élevés. C a le bon seuil mais sa condition supplémentaire sur $n$ est inutile : lorsque $p>0{,}4$, $n(5p-2)>0$ pour tout $n\ge 1$.

> **Conclusion.** La bonne réponse est la proposition D : « $p>0{,}4$ ».`,
    r`**Étape 1 — Calculer l'espérance de chaque somme.**
Les $20$ variables $X_i$ ont pour espérance $4$, donc $E(X_1+\cdots+X_{20})=20\times4=80$. Les $30$ variables $Y_j$ ont pour espérance $10$, donc $E(Y_1+\cdots+Y_{30})=30\times10=300$.

**Étape 2 — Additionner puis diviser par $50$.**
La linéarité donne $E(X_1+\cdots+X_{20}+Y_1+\cdots+Y_{30})=80+300=380$, puis
$$E(M)=\frac{380}{50}=7{,}6.$$

**Étape 3 — Écarter les distracteurs.**
B inverse les effectifs : $\frac{30\times4+20\times10}{50}=6{,}4$. C additionne les espérances sans pondérer : $4+10=14$. D fait la moyenne simple $\frac{4+10}{2}=7$, sans tenir compte des $20$ et $30$ variables.

> **Conclusion.** La bonne réponse est la proposition A : « $7{,}6$ ».`,
    r`**Étape 1 — Calculer l'espérance de la somme.**
Les $n-1$ premières variables apportent $(n-1)\times4$ et la dernière apporte $10$, donc
$$E(X_1+\cdots+X_n)=4(n-1)+10=4n-4+10=4n+6.$$

**Étape 2 — Diviser par $n$.**
$E(M_n)=\frac{1}{n}E(X_1+\cdots+X_n)=\frac{4n+6}{n}=4+\frac{6}{n}$.

**Étape 3 — Vérifier pour $n=2$.**
La formule donne $4+\frac{6}{2}=7$, ce qui correspond à $\frac{4+10}{2}=7$. Le résultat est cohérent.

> **Conclusion.** On obtient $E(M_n)=\boxed{4+\dfrac{6}{n}}$, soit [code]4+6/n[/code].`,
    r`**Étape 1 — Vérifier A et B.**
Par linéarité, $E(S_n)=E(X_1)+\cdots+E(X_n)=n\mu$, sans indépendance : B est fausse. Alors $E(M_n)=\frac{1}{n}E(S_n)=\frac{n\mu}{n}=\mu$ : A est vraie.

**Étape 2 — Vérifier C.**
Si $X_1$ devient $X_1+c$, alors $S_n$ devient $S_n+c$ et $E(M_n)$ devient $\mu+\frac{c}{n}$, et non $\mu+c$ : C est fausse pour $n\ge 2$.

**Étape 3 — Vérifier D.**
Le calcul $E(M_n)=\frac{1}{n}\times n\mu=\mu$ n'utilise que l'espérance commune $\mu$, jamais la loi des variables : D est vraie.

> **Conclusion.** La proposition A est vraie (« $E(M_n)=\mu$ pour tout $n\ge 1$, sans hypothèse d'indépendance ») et la proposition D est vraie (« $E(M_n)$ ne dépend que de $\mu$, pas de la loi des $X_i$ ») ; la proposition B est fausse et la proposition C est fausse.`,
    r`**Étape 1 — Décomposer $X$ en indicatrices.**
Numérotons fictivement les trois boules tirées de $1$ à $3$ et posons $I_k=1$ si la $k$-ième boule est rouge, $0$ sinon. Alors $X=I_1+I_2+I_3$, même si les $I_k$ ne sont pas indépendantes.

**Étape 2 — Calculer chaque espérance.**
$P(I_1=1)=\frac{6}{10}=\frac{3}{5}$. Pour la deuxième boule,
$$P(I_2=1)=\frac{6}{10}\times\frac{5}{9}+\frac{4}{10}\times\frac{6}{9}=\frac{54}{90}=\frac{3}{5}.$$
Par symétrie, $P(I_3=1)=\frac{3}{5}$ aussi. Donc $E(I_k)=\frac{3}{5}$ pour $k=1,2,3$.

**Étape 3 — Conclure par linéarité.**
$E(X)=\frac{3}{5}+\frac{3}{5}+\frac{3}{5}=\frac{9}{5}=1{,}8$.

> **Conclusion.** On obtient $E(X)=\boxed{1{,}8}$.`,
    r`**Étape 1 — Vérifier l'égalité des espérances.**
$X$ suit une loi de Bernoulli de paramètre $p$, donc $E(X)=p$. Comme $Y=1-X$, on a $E(Y)=1-p$, et $E(X+Y)=E(1)=1$. Or $E(X)+E(Y)=p+(1-p)=1$ : l'égalité est bien vérifiée.

**Étape 2 — Montrer que $X$ et $Y$ ne sont pas indépendantes.**
On a $P(X=1 \text{ et } Y=1)=P(X=1 \text{ et } X=0)=0$, car $X$ ne peut valoir simultanément $0$ et $1$. En revanche, $P(X=1)P(Y=1)=p(1-p)>0$ puisque $0<p<1$. Donc $P(X=1 \text{ et } Y=1)\ne P(X=1)P(Y=1)$ : les variables $X$ et $Y$ sont dépendantes.

**Étape 3 — Répondre à la question.**
L'égalité $E(X+Y)=E(X)+E(Y)$ ne renseigne pas sur l'indépendance : ici elle est vraie alors que $X$ et $Y$ sont dépendantes.

> **Conclusion.** La réponse est « non » : l'additivité des espérances ne permet pas de conclure à l'indépendance.`,
    r`**Étape 1 — Calculer l'espérance de chaque $B_i$.**
$B_i$ suit une loi de Bernoulli de paramètre $\frac{i}{2n}$, donc $E(B_i)=\frac{i}{2n}$.

**Étape 2 — Sommer les espérances.**
Par linéarité, sans indépendance,
$$E(S_n)=\sum_{i=1}^{n}\frac{i}{2n}=\frac{1}{2n}\times\frac{n(n+1)}{2}=\frac{n+1}{4}.$$

**Étape 3 — Diviser par $n$.**
$E(M_n)=\frac{1}{n}E(S_n)=\frac{n+1}{4n}=\frac{1}{4}+\frac{1}{4n}$.

**Étape 4 — Vérifier pour $n=2$.**
Les paramètres sont $\frac{1}{4}$ et $\frac{1}{2}$, donc $E(S_2)=\frac{3}{4}$ et $E(M_2)=\frac{3}{8}$. La formule donne $\frac{2+1}{4\times2}=\frac{3}{8}$, ce qui est cohérent.

> **Conclusion.** On obtient $E(M_n)=\boxed{\dfrac{n+1}{4n}}$, soit [code](n+1)/(4*n)[/code].`,
    r`**Étape 1 — Séparer les gains et les mises.**
Par linéarité, $E(B_n)=E(X_1)+\cdots+E(X_n)-(1+2+\cdots+n)$.

**Étape 2 — Calculer chaque somme.**
Chaque $E(X_i)$ vaut $2$, donc la somme des gains espérés vaut $2n$. La somme des $n$ premiers entiers vaut $1+2+\cdots+n=\frac{n(n+1)}{2}$. Ainsi
$$E(B_n)=2n-\frac{n(n+1)}{2}=\frac{4n-n^2-n}{2}=\frac{n(3-n)}{2}.$$

**Étape 3 — Vérifier pour $n=3$.**
$E(B_3)=6-(1+2+3)=0$, et la formule donne $\frac{3(3-3)}{2}=0$. Le jeu est favorable pour $n=1$ ou $n=2$, équitable pour $n=3$, défavorable pour $n\ge 4$.

> **Conclusion.** On obtient $E(B_n)=\boxed{\dfrac{n(3-n)}{2}}$, soit [code]n*(3-n)/2[/code].`,
  ],
  "tle-sommes-va-somme-s3": [
    r`**Étape 1 — Reconnaître une variable de Bernoulli.**
L'indicatrice $I_A$ prend la valeur $1$ avec la probabilité $P(A)=0{,}35$ et la valeur $0$ avec la probabilité $1-P(A)=0{,}65$. C'est donc une variable de Bernoulli de paramètre $P(A)$.

**Étape 2 — Utiliser la formule du cours.**
Pour tout événement $A$, $E(I_A)=P(A)$. Ici,
$$E(I_A)=0{,}35\times 1+0{,}65\times 0=0{,}35.$$

**Étape 3 — Écarter les distracteurs.**
B confond $P(A)$ avec $P(\overline{A})$. C est la valeur maximale de $I_A$, pas sa moyenne. D est absurde : un événement n'a pas besoin d'être indépendant de lui-même pour que son indicatrice ait une espérance.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}35$ ».`,
    r`**Étape 1 — Appliquer la linéarité de l'espérance.**
L'espérance d'une somme est la somme des espérances, sans aucune condition d'indépendance :
$$E(X)=E(I_A)+E(I_B)+E(I_C).$$

**Étape 2 — Remplacer chaque terme.**
Pour un événement $A$, $E(I_A)=P(A)$. Ainsi,
$$E(X)=P(A)+P(B)+P(C)=0{,}2+0{,}45+0{,}15=0{,}8.$$

**Étape 3 — Contrôler le résultat.**
La variable $X$ prend ses valeurs dans $\{0\,;\,1\,;\,2\,;\,3\}$, donc son espérance doit être comprise entre $0$ et $3$. La valeur trouvée, $0{,}8$, est bien dans cet intervalle.

> **Conclusion.** On obtient $E(X)=\boxed{0{,}8}$.`,
    r`**Étape 1 — Rappeler la règle de linéarité.**
L'espérance est linéaire : pour toutes variables aléatoires $X$ et $Y$ définies sur le même univers,
$$E(X+Y)=E(X)+E(Y).$$

**Étape 2 — Identifier l'hypothèse inutile.**
Cette égalité ne demande aucune hypothèse d'indépendance : elle résulte uniquement de la linéarité de l'espérance. L'indépendance n'intervient que pour les produits, par exemple $E(XY)=E(X)E(Y)$.

**Étape 3 — Conclure.**
Même si $X$ et $Y$ ne sont pas indépendantes, l'égalité $E(X+Y)=E(X)+E(Y)$ reste vraie.

> **Conclusion.** L'égalité est toujours vraie : la réponse est « oui ».`,
    r`**Étape 1 — Décomposer l'espérance.**
Par linéarité de l'espérance,
$$E(X)=E(I_A)+E(I_B).$$

**Étape 2 — Exprimer chaque terme en fonction de $p$.**
L'indicatrice d'un événement a pour espérance la probabilité de cet événement : $E(I_A)=P(A)=p$ et $E(I_B)=P(B)=2p$. Donc
$$E(X)=p+2p=3p.$$

**Étape 3 — Contrôler sur un exemple.**
Si $p=0{,}1$, alors $E(X)=0{,}3$. Directement, $E(X)=0{,}1+0{,}2=0{,}3$, ce qui confirme la formule.

> **Conclusion.** On obtient $E(X)=\boxed{3p}$, soit [code]3*p[/code].`,
    r`**Étape 1 — Utiliser la linéarité.**
Quelle que soit la dépendance entre les événements,
$$E(X)=E(I_A)+E(I_B)+E(I_C)+E(I_D).$$

**Étape 2 — Calculer la somme.**
Chaque indicatrice a pour espérance la probabilité de l'événement associé :
$$E(X)=0{,}1+0{,}2+0{,}3+0{,}4=1.$$

**Étape 3 — Écarter les distracteurs.**
A est le produit des quatre probabilités, qui n'a rien à voir avec une espérance. B est la somme des deux premières probabilités seulement. D ajoute une condition d'indépendance inutile : la linéarité de l'espérance est toujours vraie. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Écrire X comme une somme d'indicatrices.**
Pour chaque pièce $k$ de la livraison, notons $I_k$ l'indicatrice de l'événement « la pièce $k$ est défectueuse ». Alors $X=I_1+\cdots+I_{100}$.

**Étape 2 — Utiliser la linéarité de l'espérance.**
Sans aucune hypothèse d'indépendance,
$$E(X)=\sum_{k=1}^{100}E(I_k)=\sum_{k=1}^{100}P(D_k).$$
Les $40$ pièces de $A$ contribuent pour $40\times 0{,}01=0{,}4$, les $50$ pièces de $B$ pour $50\times 0{,}04=2$ et les $10$ pièces de $C$ pour $10\times 0{,}02=0{,}2$.

**Étape 3 — Additionner et contrôler.**
$$E(X)=40\times 0{,}01+50\times 0{,}04+10\times 0{,}02=0{,}4+2+0{,}2=2{,}6.$$
Le résultat est bien compris entre $0$ et $100$.

> **Conclusion.** On obtient $E(X)=\boxed{2{,}6}$.`,
    r`**Étape 1 — Analyser les propositions A et B.**
L'espérance d'une somme est toujours la somme des espérances : $E(X+Y)=E(X)+E(Y)$, sans condition d'indépendance. La proposition A est donc vraie. La proposition B est fausse : l'indépendance n'est jamais nécessaire pour la linéarité.

**Étape 2 — Analyser les propositions C et D.**
Par linéarité, $E(aX+b)=aE(X)+b$, car $aX+b$ est une combinaison linéaire de $X$ et de la constante $1$, d'espérance $1$. La proposition C est vraie. En revanche, $E(XY)=E(X)E(Y)$ n'est vrai qu'avec une hypothèse d'indépendance : la proposition D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A et C.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la linéarité à la transformation affine.**
Pour tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$. Ici $a=2$ et $b=3$, donc
$$E(Y)=E(2X+3)=2E(X)+3.$$

**Étape 2 — Remplacer $E(X)$ par $m$.**
On obtient
$$E(Y)=2m+3.$$

**Étape 3 — Contrôler et éviter l'erreur classique.**
Si $m=5$, alors $E(Y)=2\times 5+3=13$. L'erreur à éviter est d'oublier la constante $b=3$ en écrivant $2m$, ou de la multiplier par $2$ en écrivant $2m+6$.

> **Conclusion.** On obtient $E(Y)=\boxed{2m+3}$, soit [code]2*m+3[/code].`,
    r`**Étape 1 — Reconnaître que $X^2$ est constante.**
Pour $X=-1$, on a $X^2=(-1)^2=1$ ; pour $X=1$, on a $X^2=1^2=1$. Ainsi $X^2$ prend la valeur $1$ avec la probabilité $1$ : c'est la variable constante égale à $1$.

**Étape 2 — Calculer son espérance.**
$$E(X^2)=1\times\frac{1}{2}+1\times\frac{1}{2}=1.$$

**Étape 3 — Comparer et écarter les distracteurs.**
On a $E(X)=(-1)\times\frac{1}{2}+1\times\frac{1}{2}=0$, donc $E(X)^2=0$. A confond $E(X^2)$ avec $E(X)^2$ ; C est la valeur de $P(X=1)^2$ ; D est faux car la loi de $X^2$ se déduit immédiatement de celle de $X$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Numéroter les cartes tirées.**
Imaginons un tirage successif sans remise de trois cartes et notons $A_k$ l'événement « la $k$-ième carte tirée est un as », pour $k=1,2,3$. Alors $X=I_{A_1}+I_{A_2}+I_{A_3}$.

**Étape 2 — Calculer chaque probabilité.**
Par symétrie, la $k$-ième carte tirée a la même chance d'être un as que n'importe quelle carte du jeu : $P(A_k)=\frac{4}{32}=\frac{1}{8}$. La linéarité donne donc, sans indépendance (les tirages ne sont pas indépendants),
$$E(X)=P(A_1)+P(A_2)+P(A_3)=3\times\frac{1}{8}=\frac{3}{8}=0{,}375.$$

**Étape 3 — Contrôler.**
$X$ prend ses valeurs entre $0$ et $3$, et $0{,}375$ est bien dans cet intervalle. Cela signifie qu'en moyenne, sur trois cartes tirées, on obtient un peu moins de la moitié d'un as.

> **Conclusion.** On obtient $E(X)=\boxed{0{,}375}$.`,
    r`**Étape 1 — Décomposer l'espérance de $X$.**
On écrit
$$E(X)=E(I_{A_1})+\cdots+E(I_{A_n}),$$
car l'espérance d'une somme est la somme des espérances : c'est la linéarité de l'espérance.

**Étape 2 — Calculer chaque terme.**
Pour chaque événement $A_k$, $E(I_{A_k})=P(A_k)=p$. Ainsi
$$E(X)=\underbrace{p+\cdots+p}_{n\text{ termes}}=np.$$

**Étape 3 — Vérifier le rôle de l'hypothèse.**
Aucune hypothèse d'indépendance n'est utilisée : seule la linéarité intervient. L'indépendance ne serait utile que pour calculer $E(X^2)$ ou $E(XY)$.

> **Conclusion.** La propriété utilisée est la linéarité de l'espérance : la réponse est « linéarité ».`,
    r`**Étape 1 — Écrire le gain total comme une somme.**
Notons $G_k$ le gain de la $k$-ième manche et $A_k$ l'événement « on obtient un $6$ à la $k$-ième manche ». Alors $G_k=4I_{A_k}-1$, donc $G=G_1+\cdots+G_n$.

**Étape 2 — Calculer l'espérance d'une manche.**
Comme $P(A_k)=\frac{1}{6}$,
$$E(G_k)=4P(A_k)-1=4\times\frac{1}{6}-1=\frac{2}{3}-1=-\frac{1}{6}.$$

**Étape 3 — Utiliser la linéarité.**
Chaque manche a la même espérance, donc
$$E(G)=E(G_1)+\cdots+E(G_n)=n\times\left(-\frac{1}{6}\right)=-\frac{n}{6}.$$
Le résultat est cohérent : le jeu est défavorable au joueur, son gain moyen est négatif et proportionnel au nombre de manches.

> **Conclusion.** On obtient $E(G)=\boxed{-\frac{n}{6}}$, soit [code]-n/6[/code].`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
Pour tous réels $a$, $b$, $c$, $E(aX^2+bX+c)=aE(X^2)+bE(X)+c$. Ici $a=1$, $b=-2$ et $c=4$, donc
$$E(X^2-2X+4)=E(X^2)-2E(X)+4.$$

**Étape 2 — Remplacer par les valeurs données.**
$$E(X^2-2X+4)=9-2\times 2+4=9-4+4=9.$$

**Étape 3 — Écarter les distracteurs.**
A vient d'une erreur de signe : $9+2\times 2+4=17$. B vient de la confusion $E(X^2)=E(X)^2=4$, qui donnerait $4-4+4=4$. C oublie la constante $+4$ dans $9-4$. Seule la valeur $9$ est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $9$ ».`,
    r`**Étape 1 — Écrire l'espérance de $X$.**
Par linéarité de l'espérance,
$$E(X)=E(I_A)+E(I_B)+E(I_C)=P(A)+P(B)+P(C).$$

**Étape 2 — Calculer.**
$$E(X)=0{,}4+0{,}5+0{,}3=1{,}2.$$

**Étape 3 — Comprendre pourquoi les intersections sont inutiles.**
Les données $P(A\cap B)$, $P(A\cap C)$, $P(B\cap C)$ et $P(A\cap B\cap C)$ décrivent les événements simultanés ; elles servent à calculer $P(X=2)$ ou $P(X=3)$, donc la loi de $X$. Mais l'espérance d'une somme d'indicatrices ne dépend que des probabilités individuelles : aucune hypothèse d'indépendance n'est nécessaire, et les intersections sont des données superflues. On peut vérifier la cohérence : $P(A\cup B\cup C)=1{,}2-0{,}45+0{,}05=0{,}8\le 1$.

> **Conclusion.** On obtient $E(X)=\boxed{1{,}2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$X=I_{A_1}+\cdots+I_{A_n}$ et, par linéarité, $E(X)=E(I_{A_1})+\cdots+E(I_{A_n})=P(A_1)+\cdots+P(A_n)$, soit $E(X)=\sum_{k=1}^{n}P(A_k)$. Aucune indépendance n'est nécessaire : A est vraie.

**Étape 2 — Vérifier B et D.**
Pour tout $\omega$, $X(\omega)$ est un nombre d'événements réalisés parmi $n$, donc $0\le X\le n$. L'espérance conserve ces inégalités : $0\le E(X)\le n$. B est vraie. Si $P(A_k)=p$ pour tout $k$, la formule de A donne $E(X)=np$, même sans indépendance : D est vraie.

**Étape 3 — Réfuter C.**
Comme $E(X)\le n$ toujours, $E(X)$ ne peut jamais dépasser $n$, même avec une forte dépendance : C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire $X$ avec des indicatrices.**
Pour $k$ de $1$ à $6$, soit $A_k$ l'événement « le dé montre la face $k$ ». Alors $X=1I_{A_1}+2I_{A_2}+\cdots+6I_{A_6}$ et, par linéarité,
$$E(X)=\sum_{k=1}^{6}k\,P(A_k).$$

**Étape 2 — Remplacer les probabilités.**
Pour $k=1,\ldots,5$, $P(A_k)=\frac{1-a}{5}$, et $P(A_6)=a$. Donc
$$E(X)=(1+2+3+4+5)\times\frac{1-a}{5}+6a=15\times\frac{1-a}{5}+6a.$$

**Étape 3 — Simplifier et contrôler.**
$$E(X)=3(1-a)+6a=3+3a.$$
Pour $a=\frac{1}{6}$, le dé est équilibré et $E(X)=3+0{,}5=3{,}5$, ce qui est bien l'espérance d'un dé équilibré. Pour $a=1$, on obtient $6$, ce qui est cohérent.

> **Conclusion.** On obtient $E(X)=\boxed{3+3a}$, soit [code]3+3*a[/code].`,
    r`**Étape 1 — Tester A et B.**
Si $X$ vaut $-1$ ou $1$ avec la probabilité $\frac{1}{2}$ chacune, alors $E(X)=0$, mais $X$ n'est jamais nulle et $E(X^2)=1$ : A et B sont fausses.

**Étape 2 — Justifier C.**
Si $X\ge 0$ et $E(X)=0$, alors $X=0$ presque sûrement ; de même si $X\le 0$. Sinon, $X$ prend des valeurs strictement positives et des valeurs strictement négatives avec des probabilités non nulles : C est vraie.

**Étape 3 — Réfuter D.**
$\frac{1}{X}$ n'est pas définie quand $X=0$, et $E\left(\frac{1}{X}\right)\ne\frac{1}{E(X)}$ en général : D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « Soit $X$ est nulle avec la probabilité $1$, soit $X$ prend à la fois des valeurs strictement positives et des valeurs strictement négatives ».`,
    r`**Étape 1 — Écrire la somme avec des indicatrices.**
Pour $k$ de $1$ à $10$, notons $A_k$ l'événement « le jeton numéro $k$ fait partie des trois jetons tirés ». Alors
$$X=\sum_{k=1}^{10}k\,I_{A_k}.$$

**Étape 2 — Calculer chaque probabilité.**
Les trois jetons tirés forment une partie de $3$ éléments parmi $10$, et chaque jeton a la même chance d'en faire partie. Ainsi, pour tout $k$,
$$P(A_k)=\frac{3}{10}.$$

**Étape 3 — Utiliser la linéarité et calculer.**
$$E(X)=\sum_{k=1}^{10}k\times\frac{3}{10}=\frac{3}{10}\times(1+2+\cdots+10)=\frac{3}{10}\times 55=16{,}5.$$
Le tirage étant sans remise, les événements $A_k$ ne sont pas indépendants, mais la linéarité reste valable. Le résultat est bien compris entre la plus petite somme possible $1+2+3=6$ et la plus grande $8+9+10=27$.

> **Conclusion.** On obtient $E(X)=\boxed{16{,}5}$.`,
    r`**Étape 1 — Décomposer le gain d'un tirage.**
Notons $R$, $B$, $V$ les événements « tirer une boule rouge », « bleue », « verte ». Le gain d'un tirage est $G_1=2I_R+I_B-I_V$, avec
$$P(R)=\frac{5}{12},\qquad P(B)=\frac{4}{12},\qquad P(V)=\frac{3}{12}.$$

**Étape 2 — Calculer l'espérance d'un tirage.**
Par linéarité,
$$E(G_1)=2\times\frac{5}{12}+\frac{4}{12}-\frac{3}{12}=\frac{11}{12}.$$

**Étape 3 — Passer aux $n$ tirages.**
Comme $G=G_1+\cdots+G_n$, on a $E(G)=\frac{11n}{12}$. Or
$$\frac{11n}{12}\ge 5\iff n\ge\frac{60}{11}\approx 5{,}45.$$
La plus petite valeur entière convenable est donc $n=6$ (pour $n=5$, $E(G)=\frac{55}{12}\approx 4{,}58<5$).

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Probabilité de défaut d'une pièce.**
Une pièce vient de $A$ avec la probabilité $0{,}6$, de $B$ avec $0{,}4$. Par la formule des probabilités totales,
$$p=0{,}6\times 0{,}02+0{,}4\times 0{,}05=0{,}012+0{,}02=0{,}032.$$
La proposition A est vraie.

**Étape 2 — Espérance de $X$.**
Si $I_k$ est l'indicatrice de « la pièce $k$ est défectueuse », alors $X=I_1+\cdots+I_{50}$ et, par linéarité,
$$E(X)=50\times 0{,}032=1{,}6.$$
La proposition B est vraie.

**Étape 3 — Réfuter C et D.**
C applique chaque taux aux $50$ pièces sans tenir compte des proportions $60\,\%$ et $40\,\%$. D calcule l'espérance pour un lot de $100$ pièces. C et D sont donc fausses.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
  ],
  "tle-sommes-va-variance-s0": [
    r`**Étape 1 — Identifier la transformation affine.**
On a $Y=aX+b$ avec $a=3$ et $b=2$. D'après le cours, $V(aX+b)=a^2V(X)$ : la constante $b$ n'a aucune influence sur la variance.

**Étape 2 — Calculer la variance de $Y$.**
$$V(Y)=3^2\times V(X)=9\times 5=45.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A oublie d'élever $a$ au carré ($3\times5=15$). La proposition B applique la formule erronée $aV(X)+b=17$. La proposition D ajoute $b$ à la variance au lieu de l'ignorer. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $45$ ».`,
    r`**Étape 1 — Écrire l'écart type d'une transformation affine.**
Pour tous réels $a$ et $b$, on a $\sigma(aX+b)=\lvert a\rvert\sigma(X)$. Ici $Y=-3X+5$, donc $a=-3$ et $b=5$.

**Étape 2 — Calculer l'écart type de $Y$.**
$$\sigma(Y)=\lvert -3\rvert\times\sigma(X)=3\times2=6.$$

**Étape 3 — Vérifier par la variance.**
On a $V(X)=2^2=4$, donc $V(Y)=(-3)^2\times4=36$, puis $\sigma(Y)=\sqrt{36}=6$. On retrouve bien le même résultat : la constante $5$ et le signe négatif ne modifient pas l'écart type.

> **Conclusion.** On obtient $\sigma(Y)=\boxed{6}$.`,
    r`**Étape 1 — Reconnaître deux transformations.**
La variable $-X+5$ s'obtient en multipliant $X$ par $a=-1$, puis en ajoutant $b=5$. La formule $V(aX+b)=a^2V(X)$ s'applique donc avec $a=-1$ et $b=5$.

**Étape 2 — Calculer la variance.**
$$V(-X+5)=(-1)^2\times V(X)=1\times7=7.$$

**Étape 3 — Interpréter le résultat.**
Changer le signe ne modifie pas la variance, car $(-1)^2=1$, et ajouter $5$ ne la modifie pas davantage : la dispersion des valeurs autour de la moyenne reste exactement la même. La variance de $-X+5$ est donc égale à celle de $X$.

> **Conclusion.** La variance vaut « 7 ».`,
    r`**Étape 1 — Appliquer la formule du cours.**
Pour $Y=4X-3$, on a $a=4$ et $b=-3$. La constante $-3$ ne joue aucun rôle dans la variance, donc $V(Y)=a^2V(X)=4^2\times x$.

**Étape 2 — Simplifier l'expression.**
$$V(Y)=16x.$$

**Étape 3 — Contrôler sur un exemple.**
Si $x=2$, alors $V(4X-3)=16\times2=32$. On retrouve bien $4^2\times V(X)=16\times2=32$, sans intervention de la constante $-3$.

> **Conclusion.** On obtient $V(4X-3)=\boxed{16x}$, soit [code]16*x[/code].`,
    r`**Étape 1 — Rappeler la formule de l'écart type.**
Pour $Y=aX+b$, on a $\sigma(Y)=\lvert a\rvert\sigma(X)$. Ici $a=-2$ et $b=7$, donc $\sigma(Y)=2\sigma(X)$ : le signe de $a$ disparaît et la constante $7$ ne change rien.

**Étape 2 — Calculer l'écart type de $Y$.**
$$\sigma(Y)=\lvert -2\rvert\times3=2\times3=6.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A est fausse car un écart type est toujours positif ou nul : le signe de $a$ disparaît avec la valeur absolue. La proposition C multiplie par $4$ au lieu de $2$, ce qui correspond à la variance et non à l'écart type. La proposition D ajoute $7$ à $2\times3$, or la constante ne modifie pas l'écart type.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Repérer les coefficients.**
La variable $Y$ s'écrit $aX+b$ avec $a=2{,}5$ et $b=1{,}2$. D'après le cours, $\sigma(aX+b)=\lvert a\rvert\sigma(X)$, et la constante $b=1{,}2$ ne joue aucun rôle dans la dispersion.

**Étape 2 — Calculer l'écart type.**
$$\sigma(Y)=2{,}5\times0{,}4=1.$$

**Étape 3 — Vérifier par la variance.**
On a $V(X)=0{,}4^2=0{,}16$, donc $V(Y)=2{,}5^2\times0{,}16=6{,}25\times0{,}16=1$, d'où $\sigma(Y)=\sqrt{1}=1$. Les deux méthodes donnent bien le même résultat.

> **Conclusion.** On obtient $\sigma(Y)=\boxed{1}$.`,
    r`**Étape 1 — Utiliser $V(aX+b)=a^2V(X)$.**
Pour A : $V(X+3)=1^2\times V(X)=V(X)$, donc A est vraie. Pour B : $V(-X)=(-1)^2V(X)=V(X)$, donc B est vraie. Pour C : $V(2X)=2^2V(X)=4V(X)$, qui n'est pas égal à $2V(X)$ en général : C est fausse.

**Étape 2 — Utiliser $\sigma(aX+b)=\lvert a\rvert\sigma(X)$.**
Pour D : $\sigma(2X)=\lvert 2\rvert\sigma(X)=2\sigma(X)$, donc D est vraie. Ainsi, ajouter une constante ou changer le signe conserve la dispersion, tandis que multiplier par $2$ multiplie la variance par $4$ et l'écart type par $2$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Appliquer la formule de l'écart type.**
Pour $Y=-3X+8$, on a $a=-3$ et $b=8$. La constante $8$ ne modifie pas l'écart type et le signe disparaît avec la valeur absolue : $\sigma(Y)=\lvert -3\rvert\sigma(X)=3x$.

**Étape 2 — Simplifier et vérifier.**
On obtient $\sigma(Y)=3x$. Si $x=5$, alors $\sigma(Y)=15$ ; en effet $\sigma(X)=5$ donne $\sigma(-3X+8)=3\times5=15$. La valeur absolue est indispensable pour que l'écart type reste positif ou nul.

> **Conclusion.** On obtient $\sigma(-3X+8)=\boxed{3x}$, soit [code]3*x[/code].`,
    r`**Étape 1 — Calculer l'espérance de $Y$.**
Par linéarité de l'espérance, $E(aX+b)=aE(X)+b$, donc $E(Y)=2\times2+1=5$.

**Étape 2 — Calculer la variance de $Y$.**
On a $V(aX+b)=a^2V(X)$, donc $V(Y)=2^2\times V(X)=4\times3=12$. La constante $1$ ne change pas la variance.

**Étape 3 — Écarter les distracteurs.**
La proposition B utilise la formule erronée $V(Y)=aV(X)+b=7$. La proposition C omet le $+1$ dans le calcul de l'espérance. La proposition D oublie d'élever $a$ au carré et écrit $V(Y)=2V(X)=6$. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $E(Y)=5$ et $V(Y)=12$ ».`,
    r`**Étape 1 — Exprimer $V(3X-1)$ en fonction de $V(X)$.**
Comme $V(aX+b)=a^2V(X)$ et que la constante $-1$ n'a pas d'effet sur la variance, on a $V(3X-1)=9V(X)$.

**Étape 2 — En déduire $V(X)$.**
$$9V(X)=45 \quad\text{donc}\quad V(X)=\frac{45}{9}=5.$$

**Étape 3 — Calculer $V(Y)$.**
Pour $Y=-2X+4$, on a $V(Y)=(-2)^2V(X)=4\times5=20$. La constante $4$ ne change pas la variance.

**Étape 4 — Vérifier.**
Avec $V(X)=5$, on retrouve $V(3X-1)=9\times5=45$, ce qui confirme bien la donnée de l'énoncé.

> **Conclusion.** On obtient $V(Y)=\boxed{20}$.`,
    r`**Étape 1 — Trouver $\sigma(X)$.**
La constante $3$ ne modifie pas l'écart type et $\lvert 4\rvert=4$, donc $\sigma(4X+3)=4\sigma(X)$. Ainsi $4\sigma(X)=10$, d'où $\sigma(X)=2{,}5$.

**Étape 2 — Calculer $\sigma(-2X+1)$.**
On a $\sigma(-2X+1)=\lvert -2\rvert\sigma(X)=2\times2{,}5=5$. La constante $1$ ne joue aucun rôle dans l'écart type.

**Étape 3 — Vérifier.**
$\sigma(4X+3)=4\times2{,}5=10$ et $\sigma(-2X+1)=2\times2{,}5=5$ : les deux données sont bien cohérentes.

> **Conclusion.** La réponse est « 5 ».`,
    r`**Étape 1 — Calculer la variance de $Y$.**
On a $V(Y)=(-3)^2V(X)=9V(X)$ : la proposition A est vraie. Ajouter $3$ à $Y$ ne change pas sa variance, donc $V(Y+3)=V(Y)$ : la proposition C est vraie.

**Étape 2 — Calculer l'écart type de $Y$.**
On a $\sigma(Y)=\lvert -3\rvert\sigma(X)=3\sigma(X)$ : la proposition D est vraie. Comme $X$ n'est pas constante, $\sigma(X)>0$ et $-3\sigma(X)<0$, ce qui est impossible pour un écart type : la proposition B est fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Déterminer $\sigma(X)$.**
On a $\sigma(3X-2)=\lvert 3\rvert\sigma(X)=3\sigma(X)=12$, donc $\sigma(X)=4$.

**Étape 2 — Calculer l'espérance de $Y$.**
$E(Y)=E(-2X+5)=-2E(X)+5=-2\times1+5=3$.

**Étape 3 — Calculer l'écart type de $Y$.**
$\sigma(Y)=\lvert -2\rvert\sigma(X)=2\times4=8$. La constante $5$ ne change pas l'écart type et le signe négatif disparaît.

**Étape 4 — Écarter les distracteurs.**
La proposition A multiplie $\sigma(X)$ par $2^2=4$ au lieu de $2$. La proposition B oublie d'ajouter $5$ dans l'espérance. La proposition C donne un écart type négatif, ce qui est impossible. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $E(Y)=3$ et $\sigma(Y)=8$ ».`,
    r`**Étape 1 — Trouver $\sigma(X)$.**
On a $\sigma(5X-3)=\lvert 5\rvert\sigma(X)=5\sigma(X)=15$, donc $\sigma(X)=\frac{15}{5}=3$. La constante $-3$ ne modifie pas l'écart type.

**Étape 2 — Passer à la variance de $X$.**
La variance est le carré de l'écart type : $V(X)=\sigma(X)^2=3^2=9$.

**Étape 3 — Calculer la variance de $Y$.**
$V(Y)=V(-2X+7)=(-2)^2V(X)=4\times9=36$. La constante $7$ ne modifie pas la variance.

**Étape 4 — Vérifier.**
Avec $V(X)=9$, on a $V(5X-3)=25\times9=225$, donc $\sigma(5X-3)=\sqrt{225}=15$, ce qui redonne bien la donnée initiale.

> **Conclusion.** On obtient $V(Y)=\boxed{36}$.`,
    r`**Étape 1 — Calculer la variance de $Y$.**
On a $Y=-2X+3$, donc $V(Y)=(-2)^2V(X)=4x$.

**Étape 2 — Calculer la variance de $Z$.**
On a $Z=5Y-1$, donc $V(Z)=5^2V(Y)=25\times4x=100x$.

**Étape 3 — Contrôler.**
Si $x=1$, alors $V(Y)=4$ et $V(Z)=25\times4=100$. On peut aussi écrire directement $Z=5(-2X+3)-1=-10X+14$, d'où $V(Z)=(-10)^2V(X)=100x$. Le facteur $25$ vient bien de la multiplication par $5$, et le $-1$ n'influence pas la variance.

> **Conclusion.** On obtient $V(Z)=\boxed{100x}$, soit [code]100*x[/code].`,
    r`**Étape 1 — Calculer variances et écarts types.**
$V(Y)=(-2)^2V(X)=4V(X)$ : la proposition A est vraie. $V(Z)=3^2V(X)=9V(X)$ : la proposition B est vraie. De plus $\sigma(Y)=2\sigma(X)$ et $\sigma(Z)=3\sigma(X)$, donc $\sigma(Y)+\sigma(Z)=5\sigma(X)$ : la proposition C est vraie.

**Étape 2 — Étudier $Y+Z$.**
$Y+Z=(-2X+1)+(3X-4)=X-3$. Donc $V(Y+Z)=V(X-3)=V(X)$, et non $13V(X)$ : la proposition D est fausse. On ne peut pas additionner les variances de $Y$ et $Z$ ici.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Utiliser la variance de $Y$.**
$V(Y)=a^2V(X)=2a^2=8$, donc $a^2=4$, d'où $a=2$ ou $a=-2$.

**Étape 2 — Utiliser l'espérance de $Y$.**
$E(Y)=aE(X)+b=3a+b=5$, donc $b=5-3a$.

**Étape 3 — Traiter les deux cas.**
Si $a=2$, alors $b=5-6=-1$, ce qui donne le couple $(2\,;-1)$. Si $a=-2$, alors $b=5+6=11$, ce qui donne le couple $(-2\,;11)$.

**Étape 4 — Écarter les distracteurs.**
La proposition A oublie la solution $a=-2$. La proposition B utilise $a^2=16$ au lieu de $4$. La proposition D oublie $a=2$. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $(2\,;-1)$ et $(-2\,;11)$ ».`,
    r`**Étape 1 — Exploiter la variance de $Y$.**
$V(Y)=(m-2)^2V(X)=5(m-2)^2=45$, donc $(m-2)^2=9$, d'où $m-2=3$ ou $m-2=-3$, c'est-à-dire $m=5$ ou $m=-1$.

**Étape 2 — Exploiter l'espérance de $Y$.**
$E(Y)=(m-2)E(X)+3=2(m-2)+3=-3$, donc $2(m-2)=-6$ et $m-2=-3$, soit $m=-1$.

**Étape 3 — Vérifier.**
Pour $m=-1$, on a $Y=-3X+3$ : $V(Y)=(-3)^2\times5=45$ et $E(Y)=-3\times2+3=-3$. Le cas $m=5$ donnerait $E(Y)=3\times2+3=9$, qui est exclu.

> **Conclusion.** On obtient $m=\boxed{-1}$.`,
    r`**Étape 1 — Simplifier $Y-Z$.**
$Y-Z=(3X+2)-(2X-5)=3X+2-2X+5=X+7$.

**Étape 2 — Calculer la variance de $X+7$.**
$V(X+7)=1^2\times V(X)=x$ : ajouter $7$ ne change pas la variance.

**Étape 3 — Contrôler et éviter l'erreur classique.**
Si $x=4$, alors $V(Y)=9\times4=36$ et $V(Z)=4\times4=16$. On ne peut pas écrire $V(Y-Z)=36-16=20$ : la variance ne se soustrait pas. Le calcul direct donne $Y-Z=X+7$, donc $V(Y-Z)=4=x$, ce qui est correct.

> **Conclusion.** On obtient $V(Y-Z)=\boxed{x}$, soit [code]x[/code].`,
    r`**Étape 1 — Retrouver $E(X)$.**
$E(2X+3)=2E(X)+3=10$, donc $2E(X)=7$ et $E(X)=3{,}5$.

**Étape 2 — Retrouver $V(X)$.**
$V(2X+3)=2^2V(X)=4V(X)=20$, donc $V(X)=5$.

**Étape 3 — Calculer l'espérance et la variance de $Y$.**
$E(Y)=E(-X+4)=-3{,}5+4=0{,}5$. $V(Y)=(-1)^2V(X)=5$, car ajouter $4$ et changer le signe ne modifient pas la variance.

**Étape 4 — Écarter les distracteurs.**
La proposition A confond $V(Y)$ avec $V(2X+3)$. La proposition B oublie le $+4$ dans l'espérance. La proposition C donne une variance négative, ce qui est impossible. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $E(Y)=0{,}5$ et $V(Y)=5$ ».`,
  ],
  "tle-sommes-va-variance-s1": [
    r`**Étape 1 — Identifier la règle du cours.**
Les variables $X$ et $Y$ sont indépendantes : on peut donc additionner leurs variances.
**Étape 2 — Appliquer la formule.**
$$V(X+Y)=V(X)+V(Y)=4+5=9.$$
**Étape 3 — Écarter les distracteurs.**
La proposition A vient de l'erreur $4^2+5^2=41$ ; la proposition C est la différence $5-4=1$ ; la proposition D est un produit de variances, sans rapport avec la formule.

> **Conclusion.** La bonne réponse est la proposition B : « $9$ ».`,
    r`**Étape 1 — Rappeler la formule générale.**
Pour $X$ et $Y$ indépendantes et pour tous réels $a$ et $b$, on a $V(aX+bY)=a^2V(X)+b^2V(Y)$. Les coefficients sont élevés au carré et les variances s'additionnent.
**Étape 2 — Appliquer avec $a=2$ et $b=3$.**
$$V(2X+3Y)=2^2\times V(X)+3^2\times V(Y)=4\times3+9\times2=12+18=30.$$
**Étape 3 — Vérifier.**
On ne remplace pas $a$ par $a^2$ : le calcul $2\times3+3\times2=12$, qui oublie les carrés, serait faux. Le résultat est bien $30$, un nombre positif cohérent avec une variance.

> **Conclusion.** On obtient $V(2X+3Y)=\boxed{30}$.`,
    r`**Étape 1 — Passer aux variances.**
Par définition de l'écart type, $V(X)=\sigma(X)^2=3^2=9$ et $V(Y)=\sigma(Y)^2=4^2=16$.
**Étape 2 — Additionner les variances.**
Comme $X$ et $Y$ sont indépendantes,
$$V(X+Y)=V(X)+V(Y)=9+16=25.$$
**Étape 3 — Revenir à l'écart type.**
$\sigma(X+Y)=\sqrt{V(X+Y)}=\sqrt{25}=5$. On remarque que $\sigma(X)+\sigma(Y)=3+4=7\ne5$ : les écarts types ne s'additionnent pas.

> **Conclusion.** La réponse est « 5 » : $\sigma(X+Y)=\sqrt{25}=5$.`,
    r`**Étape 1 — Calculer les variances.**
On a $V(X)=6^2=36$ et $V(Y)=8^2=64$.
**Étape 2 — Additionner puis prendre la racine carrée.**
Les variables étant indépendantes :
$$V(X+Y)=36+64=100 \qquad\text{et}\qquad \sigma(X+Y)=\sqrt{100}=10.$$
**Étape 3 — Éliminer les distracteurs.**
A additionne les écarts types ($6+8=14$), ce qui est faux ; B confond $\sqrt{\sigma(X)+\sigma(Y)}=\sqrt{14}$ avec $\sqrt{V(X)+V(Y)}$ ; C est la moyenne de $6$ et $8$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $10$ ».`,
    r`**Étape 1 — Utiliser l'additivité de la variance.**
$X$ et $Y$ sont indépendantes, donc pour tous réels $a$ et $b$ : $V(aX+bY)=a^2V(X)+b^2V(Y)$. Ici $b=1$.
**Étape 2 — Remplacer les valeurs connues.**
$$V(aX+Y)=a^2\times V(X)+1^2\times V(Y)=2a^2+5.$$
Le coefficient $b=1$ de $Y$ ne modifie pas $V(Y)$, car $1^2=1$.
**Étape 3 — Contrôle.**
Pour $a=2$, on obtient $2\times4+5=13$ : c'est bien $V(2X+Y)=4\times2+5=13$. Pour $a=0$, on retrouve $V(Y)=5$, ce qui est cohérent.

> **Conclusion.** On obtient $V(aX+Y)=\boxed{2a^2+5}$, soit [code]2*a^2+5[/code].`,
    r`**Étape 1 — Se ramener à $aX+bY$.**
On écrit $X-Y=1\times X+(-1)\times Y$, avec $a=1$ et $b=-1$. Les variables $X$ et $Y$ sont indépendantes.
**Étape 2 — Appliquer la formule.**
$$V(X-Y)=V(X)+(-1)^2V(Y)=V(X)+V(Y)=5+11=16.$$
Le signe « moins » disparaît lorsqu'on l'élève au carré : la variance d'une différence s'additionne, exactement comme celle d'une somme.
**Étape 3 — Vérifier.**
On ne calcule pas $5-11=-6$, qui serait de plus négatif et donc impossible pour une variance.

> **Conclusion.** On obtient $V(X-Y)=\boxed{16}$.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : $V(X-Y)=V(X)+(-1)^2V(Y)=V(X)+V(Y)$ quand $X$ et $Y$ sont indépendantes. C est la formule générale d'additivité donnée par le cours : elle est vraie.
**Étape 2 — Vérifier B et D.**
B est fausse : avec $\sigma(X)=3$ et $\sigma(Y)=4$, on a $\sigma(X+Y)=5\ne7=\sigma(X)+\sigma(Y)$. D est fausse : si $Y=X$, alors $X+Y=2X$ et $V(2X)=2^2V(X)=4V(X)$, et non $2V(X)$.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la formule $V(aX+bY)=a^2V(X)+b^2V(Y)$.**
Ici $a=2$ et $b=-1$, donc $a^2=4$ et $b^2=1$.
**Étape 2 — Calculer.**
$$V(2X-Y)=4V(X)+1V(Y)=4\times3+4=12+4=16.$$
**Étape 3 — Écarter les distracteurs.**
B correspond à l'oubli du carré ($2V(X)+V(Y)=6+4=10$) ; C à $4V(X)-V(Y)=12-4=8$, en soustrayant $V(Y)$ à tort ; D correspond à l'oubli de $V(Y)$. Seule la proposition A donne $16$.

> **Conclusion.** La bonne réponse est la proposition A : « $16$ ».`,
    r`**Étape 1 — Exprimer chaque variance.**
$V(X)=\sigma(X)^2=9$ et $V(Y)=\sigma(Y)^2=a^2$.
**Étape 2 — Additionner les variances.**
Comme $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)=9+a^2$.
**Étape 3 — Contrôle.**
Pour $a=4$, $V(X+Y)=9+16=25$ et $\sigma(X+Y)=\sqrt{25}=5$. On vérifie que $\sigma(X)+\sigma(Y)=3+4=7\ne5$ : l'écart type ne s'additionne pas, mais les variances oui.

> **Conclusion.** On obtient $V(X+Y)=\boxed{a^2+9}$, soit [code]a^2+9[/code].`,
    r`**Étape 1 — Isoler la variance inconnue dans la formule.**
Pour $X$ et $Y$ indépendantes et tous réels $a$, $b$ : $V(aX+bY)=a^2V(X)+b^2V(Y)$. Avec $a=2$ et $b=1$,
$$V(2X+Y)=2^2V(X)+1^2V(Y)=4\times4+V(Y)=16+V(Y).$$
**Étape 2 — Résoudre l'équation.**
On sait que $V(2X+Y)=33$, donc $16+V(Y)=33$, d'où $V(Y)=33-16=17$.
**Étape 3 — Contrôler.**
$V(Y)=17>0$ est cohérent avec une variance. On vérifie : $V(2X+Y)=4\times4+17=16+17=33$. L'erreur à éviter est de calculer $2\times4+V(Y)$ en oubliant le carré du coefficient $2$.

> **Conclusion.** On obtient $V(Y)=\boxed{17}$.`,
    r`**Étape 1 — Ne pas appliquer l'additivité sans indépendance.**
Ici $Y=X$ : les variables $X$ et $Y$ ne sont pas indépendantes. L'égalité $V(X+Y)=V(X)+V(Y)$ est donc interdite.
**Étape 2 — Calculer directement.**
Comme $Y=X$, on a $X+Y=2X$. Or $V(aX)=a^2V(X)$ pour tout réel $a$, donc
$$V(X+Y)=V(2X)=2^2V(X)=4\times5=20.$$
**Étape 3 — Éliminer les distracteurs.**
A provient de l'additivité abusive ($5+5=10$) ; B est $V(X)$ ; D correspondrait à $V(5X)$ ou à $(V(X))^2$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $20$ ».`,
    r`**Étape 1 — Simplifier la somme.**
Pour tout résultat de $X$, on a $X+Y=X+(-X)=0$. La variable $X+Y$ est donc constante, égale à $0$.
**Étape 2 — Calculer sa variance.**
Une variable constante prend une seule valeur, ici $0$ : sa moyenne vaut $E(X+Y)=0$ et $V(X+Y)=E\big((X+Y)^2\big)-\big(E(X+Y)\big)^2=0-0=0$.
**Étape 3 — Comparer avec l'additivité.**
On ne peut pas écrire $V(X+Y)=V(X)+V(Y)=14$ : les variables $X$ et $Y=-X$ sont fortement dépendantes. On vérifie bien que $V(X)+V(Y)=7+7=14\ne0$.

> **Conclusion.** On obtient $V(X+Y)=$ « 0 », car $X+Y$ est la variable constante nulle.`,
    r`**Étape 1 — Étendre l'additivité à trois variables indépendantes.**
En appliquant la règle deux fois, $V(aX_1+bX_2+cX_3)=a^2V(X_1)+b^2V(X_2)+c^2V(X_3)$. Ici $a=1$, $b=2$ et $c=-1$.
**Étape 2 — Calculer.**
$$V(T)=1^2\times4+2^2\times6+(-1)^2\times10=4+24+10=38.$$
**Étape 3 — Écarter les distracteurs.**
A oublie le carré ($4+2\times6+10=26$) ; C oublie les coefficients ($4+6+10=20$) ; D soustrait $V(X_3)$ à cause du signe moins ($4+24-10=18$). Seule la proposition B donne $38$.

> **Conclusion.** La bonne réponse est la proposition B : « $38$ ».`,
    r`**Étape 1 — Regrouper la constante avec $2X-3Y$.**
L'ajout d'une constante ne change pas la variance : $V(Z)=V(2X-3Y+4)=V(2X-3Y)$. Les espérances $E(X)$ et $E(Y)$ ne servent pas ici.
**Étape 2 — Calculer la variance de $2X-3Y$.**
$X$ et $Y$ sont indépendantes, donc
$$V(2X-3Y)=2^2V(X)+(-3)^2V(Y)=4\times3+9\times5=12+45=57.$$
**Étape 3 — Vérifier.**
Le signe « moins » de $-3Y$ disparaît au carré : $(-3)^2=9$. On obtient bien $V(Z)=57$, un résultat positif.

> **Conclusion.** On obtient $V(Z)=\boxed{57}$.`,
    r`**Étape 1 — Utiliser $V(aS)=a^2V(S)$.**
On écrit $M=\dfrac{1}{2}(X+Y)$. Pour tout réel $a$ et toute variable $S$, $V(aS)=a^2V(S)$, donc
$$V(M)=\left(\frac{1}{2}\right)^2V(X+Y)=\frac{1}{4}V(X+Y).$$
**Étape 2 — Additionner les variances.**
$X$ et $Y$ sont indépendantes et $V(X)=V(Y)=v$, donc $V(X+Y)=v+v=2v$.
**Étape 3 — Conclure.**
$V(M)=\dfrac{1}{4}\times2v=\dfrac{v}{2}$. La moyenne de deux variables réduit bien la variance de moitié.

> **Conclusion.** On obtient $V(M)=\boxed{\dfrac{v}{2}}$, soit [code]v/2[/code].`,
    r`**Étape 1 — Appliquer la formule générale.**
$X$ et $Y$ étant indépendantes, $V(2X-Y)=V(2X)+V(-Y)=2^2V(X)+(-1)^2V(Y)=4V(X)+V(Y)$.
**Étape 2 — Remplacer $V(X)$ et $V(Y)$ par leurs expressions.**
Comme $V(X)=a$ et $V(Y)=2a$, on obtient
$$V(2X-Y)=4\times a+2a=6a.$$
**Étape 3 — Contrôle.**
Pour $a=3$, on obtient $6\times3=18$. En effet $V(X)=3$, $V(Y)=6$ et $V(2X-Y)=4\times3+6=18$. Le résultat est homogène : si la variance de départ double, la variance cherchée double aussi.

> **Conclusion.** On obtient $V(2X-Y)=\boxed{6a}$, soit [code]6*a[/code].`,
    r`**Étape 1 — Exprimer la variance de la somme.**
Les variables $X_i$ sont indépendantes et ont toutes la variance $12$. En appliquant l'additivité $n-1$ fois :
$$V(X_1+\cdots+X_n)=V(X_1)+\cdots+V(X_n)=12n.$$
**Étape 2 — Exprimer la variance de la moyenne.**
Comme $M_n=\dfrac{1}{n}(X_1+\cdots+X_n)$, on a
$$V(M_n)=\left(\frac{1}{n}\right)^2\times12n=\frac{12}{n}.$$
**Étape 3 — Résoudre l'inégalité.**
$V(M_n)\le 1$ équivaut à $\dfrac{12}{n}\le 1$, donc $n\ge 12$ (car $n>0$). La plus petite valeur entière est $n=12$. Pour $n=11$, on a $V(M_{11})=\frac{12}{11}>1$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{12}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le résultat admis pour deux variables indépendantes, qui annule le terme croisé $2\big(E(XY)-E(X)E(Y)\big)$ dans la démonstration. B est vraie : la formule de Koenig est $V(X)=E(X^2)-\big(E(X)\big)^2$.
**Étape 2 — Vérifier C.**
C est fausse : sans indépendance, l'égalité peut encore être vraie. Exemple : $X$ uniforme sur $\{-1\,;\,0\,;\,1\}$ et $Y=X^2$. Alors $E(X)=0$, $E(Y)=\frac{2}{3}$ et $E(XY)=E(X^3)=0=E(X)E(Y)$, donc $V(X+Y)=V(X)+V(Y)$.
**Étape 3 — Vérifier D.**
D est fausse : si $Y=-X$, alors $X+Y=0$ et $V(X+Y)=0$, tandis que $V(X)+V(Y)=2V(X)>0$.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer $V(S)$.**
Comme $X$ et $Y$ sont indépendantes et $V(X)=V(Y)$, on a $V(S)=V(X)+V(Y)=2V(X)$.
**Étape 2 — Calculer $V(D)$.**
De même, $V(D)=V(X)+(-1)^2V(Y)=V(X)+V(Y)=2V(X)$. Ainsi $V(S)=V(D)$ : l'affirmation A est vraie.
**Étape 3 — Écarter les distracteurs.**
B est fausse car $2V(D)=4V(X)\ne2V(X)$ (car $V(X)>0$). C est fausse car $V(S)=2V(X)\ne4V(X)$. D est fausse car $V(S)-V(D)=2V(X)-2V(X)=0$.

> **Conclusion.** La bonne réponse est la proposition A : « $V(S)=V(D)$ ».`,
    r`**Étape 1 — Calculer $V(S)$ et $\sigma(S)$.**
$X$ et $Y$ étant indépendantes, $V(S)=V(X)+2^2V(Y)=4+4\times1=8$ : A est vraie. Alors $\sigma(S)=\sqrt{V(S)}=\sqrt{8}=2\sqrt{2}$ : B est vraie.
**Étape 2 — Vérifier C.**
$Y'=-Y$ et $Y$ ont la même variance $V(Y')=(-1)^2V(Y)=1$. Donc $V(X+2Y')=V(X)+4V(Y')=4+4=8$ : C est vraie.
**Étape 3 — Vérifier D.**
$V(2X+Y)=2^2V(X)+V(Y)=4\times4+1=17\ne8$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
  ],
  "tle-sommes-va-variance-s2": [
    r`**Étape 1 — Reconnaître l'additivité des variances.**
$X$ et $Y$ sont indépendantes, donc la variance de leur somme est la somme de leurs variances :
$$V(X+Y)=V(X)+V(Y)=3+5=8.$$

**Étape 2 — Écarter les autres propositions.**
La proposition A ($15$) correspond au produit $3\times5$, qui n'a pas lieu d'être ici. La proposition C ($\sqrt{8}$) est l'écart type $\sigma(X+Y)=\sqrt{8}$, et non la variance. La proposition D est fausse : l'espérance n'intervient pas dans cette formule, seule l'indépendance compte.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Additionner les variances.**
$X$ et $Y$ sont indépendantes, donc
$$V(X+Y)=V(X)+V(Y)=9+16=25.$$

**Étape 2 — Prendre la racine carrée pour obtenir l'écart type.**
Par définition, l'écart type est la racine carrée de la variance :
$$\sigma(X+Y)=\sqrt{V(X+Y)}=\sqrt{25}=5.$$

**Étape 3 — Vérification.**
On a $\sigma(X)=3$ et $\sigma(Y)=4$, car $3^2=9$ et $4^2=16$. L'écart type de la somme vaut $5$, et non $3+4=7$ : les écarts types ne s'additionnent pas.

> **Conclusion.** L'écart type de $X+Y$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Se ramener à une somme de variables indépendantes.**
On écrit $X-Y=X+(-Y)$. La variable $-Y$ est indépendante de $X$, puisque $Y$ l'est.

**Étape 2 — Appliquer les formules.**
Pour tout réel $a$, $V(aY)=a^2V(Y)$. Avec $a=-1$ :
$$V(-Y)=(-1)^2\times9=9.$$
Puis, par additivité des variances,
$$V(X-Y)=V(X)+V(-Y)=4+9=13.$$

**Étape 3 — Éviter l'erreur classique.**
On ne soustrait pas les variances : $4-9$ donnerait un nombre négatif, impossible pour une variance. L'indépendance permet d'additionner les variances, même dans une différence.

> **Conclusion.** La réponse est « 13 ».`,
    r`**Étape 1 — Décomposer la combinaison linéaire.**
La variable $aX+Y$ s'écrit $aX+1\times Y$, où $a$ est un réel fixé. Comme $X$ et $Y$ sont indépendantes, les variables $aX$ et $Y$ le sont aussi.

**Étape 2 — Appliquer la formule $V(aX+bY)=a^2V(X)+b^2V(Y)$.**
Ici les coefficients sont $a$ et $1$, donc
$$V(aX+Y)=a^2V(X)+1^2V(Y)=2a^2+3.$$

**Étape 3 — Contrôler sur un exemple.**
Pour $a=2$, la formule donne $V(2X+Y)=2\times2^2+3=11$. Directement : $V(2X+Y)=4V(X)+V(Y)=4\times2+3=11$, ce qui est cohérent.

> **Conclusion.** On obtient $V(aX+Y)=\boxed{2a^2+3}$, soit [code]2*a^2+3[/code].`,
    r`**Étape 1 — Utiliser la formule des combinaisons linéaires.**
$X$ et $Y$ sont indépendantes, donc $2X$ et $3Y$ le sont aussi, et
$$V(2X+3Y)=V(2X)+V(3Y).$$

**Étape 2 — Mettre chaque coefficient au carré.**
Pour tout réel $a$, $V(aX)=a^2V(X)$. Ainsi
$$V(2X)=2^2\times3=4\times3=12,\qquad V(3Y)=3^2\times5=9\times5=45.$$

**Étape 3 — Additionner et conclure.**
$$V(2X+3Y)=12+45=57.$$

**Étape 4 — Vérification.**
On retrouve bien $V(2X+3Y)=2^2V(X)+3^2V(Y)=4\times3+9\times5=12+45=57$.

> **Conclusion.** On obtient $V(2X+3Y)=\boxed{57}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
L'additivité des variances pour des variables indépendantes est le théorème du cours : $V(X+Y)=V(X)+V(Y)$, donc A est vraie. Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$ : l'ajout de $b$ ne change pas la variance et $a$ est élevé au carré, donc C est vraie.

**Étape 2 — Éliminer les propositions B et D.**
Les écarts types ne s'additionnent pas : $\sigma(X+Y)=\sqrt{\sigma(X)^2+\sigma(Y)^2}$, qui est strictement inférieur à $\sigma(X)+\sigma(Y)$ dès que $\sigma(X)$ et $\sigma(Y)$ sont non nuls. B est fausse. Enfin $V(X-Y)=V(X+(-Y))=V(X)+(-1)^2V(Y)=V(X)+V(Y)$, donc D est fausse : les variances s'additionnent aussi dans une différence.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer la variance de la somme.**
Les variables $X_1,\ldots,X_n$ sont indépendantes et ont toutes la même variance $\sigma^2$. Par additivité :
$$V(S)=V(X_1)+\cdots+V(X_n)=n\sigma^2.$$

**Étape 2 — Passer à l'écart type.**
L'écart type est la racine carrée de la variance :
$$\sigma(S)=\sqrt{V(S)}=\sqrt{n\sigma^2}=\sqrt{n}\,\sigma,$$
car $\sigma>0$. C'est la proposition C.

**Étape 3 — Écarter les distracteurs.**
La proposition A ($n\sigma$) multiplie l'écart type par $n$ au lieu de $\sqrt{n}$. La proposition B ($n\sigma^2$) est la variance, pas l'écart type. La proposition D ($\dfrac{\sigma}{\sqrt{n}}$) est l'écart type de la moyenne $S/n$, pas celui de la somme.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{n}\,\sigma$ ».`,
    r`**Étape 1 — Appliquer la formule générale.**
Pour des variables indépendantes et des réels $a_1,a_2,a_3$ :
$$V(a_1X+a_2Y+a_3Z)=a_1^2V(X)+a_2^2V(Y)+a_3^2V(Z).$$
Ici $a_1=3$, $a_2=-2$ et $a_3=1$.

**Étape 2 — Élever chaque coefficient au carré.**
$3^2=9$, $(-2)^2=4$ et $1^2=1$ : le signe moins disparaît une fois élevé au carré.

**Étape 3 — Calculer.**
$$V(3X-2Y+Z)=9\times2+4\times5+1\times3=18+20+3=41.$$

**Étape 4 — Vérification.**
Les trois termes sont bien additionnés, y compris celui de $-2Y$, car $V(-2Y)=(-2)^2V(Y)=4V(Y)=20$.

> **Conclusion.** On obtient $V(3X-2Y+Z)=\boxed{41}$.`,
    r`**Étape 1 — Rappeler la bonne formule.**
Si $X$ et $Y$ sont indépendantes, alors $\sigma(X+Y)=\sqrt{\sigma(X)^2+\sigma(Y)^2}$. Ce n'est pas la somme $\sigma(X)+\sigma(Y)$.

**Étape 2 — Donner un contre-exemple.**
Prenons $X$ et $Y$ indépendantes avec $V(X)=9$ et $V(Y)=16$. Alors $\sigma(X)=3$, $\sigma(Y)=4$, donc $\sigma(X)+\sigma(Y)=7$. Mais
$$\sigma(X+Y)=\sqrt{9+16}=\sqrt{25}=5,$$
et $5\neq7$. L'égalité annoncée est donc fausse en général.

**Étape 3 — Interpréter le résultat.**
On combine les variances en les additionnant, puis on prend la racine carrée à la fin : ce sont les carrés des écarts types qui s'additionnent, un peu comme les carrés des côtés d'un triangle rectangle.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Variance de la somme $S$.**
Les variables $X_1,\ldots,X_n$ sont indépendantes et ont toutes pour variance $5$, donc
$$V(S)=V(X_1)+\cdots+V(X_n)=5n.$$

**Étape 2 — Variance du double de $S$.**
Pour tout réel $a$, $V(aS)=a^2V(S)$. Avec $a=2$ :
$$V(2S)=2^2\times V(S)=4\times5n=20n.$$

**Étape 3 — Contrôler pour $n=3$.**
Pour trois variables, $V(S)=15$ et $V(2S)=4\times15=60$ ; la formule donne $20\times3=60$, ce qui est cohérent.

> **Conclusion.** On obtient $V(2S)=\boxed{20n}$, soit [code]20*n[/code].`,
    r`**Étape 1 — Exprimer la variance de $S$.**
Les variables $X_1,\ldots,X_n$ sont indépendantes et ont toutes la même variance $3$, donc
$$V(S)=V(X_1)+\cdots+V(X_n)=3n.$$

**Étape 2 — Résoudre l'équation.**
On sait que $V(S)=48$, donc $3n=48$, d'où $n=\dfrac{48}{3}=16$. C'est la proposition A. L'espérance $5$ n'intervient pas dans le calcul.

**Étape 3 — Écarter les distracteurs.**
La proposition B ($4$) vient d'une confusion entre variance et écart type, car $\sqrt{16}=4$. La proposition C ($144$) correspond à $48\times3$, une multiplication au lieu d'une division. La proposition D est fausse : la variance $3$ de chaque variable suffit pour déterminer $n$.

> **Conclusion.** La bonne réponse est la proposition A : « $16$ ».`,
    r`**Étape 1 — Écrire la formule générale.**
$X$, $Y$ et $Z$ sont indépendantes, donc
$$V(2X-Y+3Z)=2^2V(X)+(-1)^2V(Y)+3^2V(Z).$$

**Étape 2 — Calculer la variance.**
$$V(2X-Y+3Z)=4\times4+1\times9+9\times16=16+9+144=169.$$

**Étape 3 — Passer à l'écart type.**
$$\sigma(2X-Y+3Z)=\sqrt{V(2X-Y+3Z)}=\sqrt{169}=13.$$

**Étape 4 — Vérification.**
On reconnaît $169=13^2$, donc la racine carrée est exactement $13$. Les coefficients $-1$ et $3$ ont bien été élevés au carré avant de multiplier les variances.

> **Conclusion.** On obtient $\sigma(2X-Y+3Z)=\boxed{13}$.`,
    r`**Étape 1 — Variance de la somme $S$.**
Les variables $X_1,\ldots,X_n$ sont indépendantes et ont toutes pour variance $5$, donc
$$V(S)=V(X_1)+\cdots+V(X_n)=5n.$$

**Étape 2 — Exprimer $M$ comme multiple de $S$.**
On a $M=\dfrac{S}{n}=\dfrac{1}{n}S$. Pour tout réel $a$, $V(aS)=a^2V(S)$, donc
$$V(M)=\left(\dfrac{1}{n}\right)^2V(S)=\dfrac{1}{n^2}\times5n=\dfrac{5n}{n^2}=\dfrac{5}{n}.$$

**Étape 3 — Contrôler pour $n=5$.**
Pour $n=5$, $V(S)=25$ et $V(M)=\dfrac{25}{25}=1$ ; la formule donne $\dfrac{5}{5}=1$, ce qui est cohérent. Quand $n$ grandit, la variance de la moyenne diminue.

> **Conclusion.** On obtient $V(M)=\boxed{\dfrac{5}{n}}$, soit [code]5/n[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Comme $-Y$ a la même variance que $Y$ et que $X$ est indépendante de $-Y$ :
$$V(X-Y)=V(X+(-Y))=V(X)+(-1)^2V(Y)=V(X)+V(Y),$$
donc A est vraie. Si $V(X)=V(Y)=4$, alors $V(X+Y)=4+4=8$ : B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
L'égalité $V(X+Y)=V(X)+V(Y)$ n'est pas vraie pour des variables quelconques : elle nécessite l'indépendance. C est fausse. Enfin, pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$, donc D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer la variance du gain total.**
Les $49$ parties sont indépendantes et chaque gain $X_i$ a pour variance $9$. Donc
$$V(S)=V(X_1)+\cdots+V(X_{49})=49\times9=441.$$

**Étape 2 — Prendre la racine carrée.**
$$\sigma(S)=\sqrt{441}=21.$$
L'écart type du gain total vaut donc $21$ euros, proposition D.

**Étape 3 — Écarter les distracteurs.**
La proposition B ($147$) multiplie l'écart type par $49$ au lieu de $\sqrt{49}=7$ : c'est l'erreur classique. La proposition A ($7$) est seulement $\sqrt{49}$, et la proposition C ($9$) est la variance d'une seule partie. L'espérance $2$ euros ne sert pas au calcul de l'écart type.

> **Conclusion.** La bonne réponse est la proposition D : « $21$ euros ».`,
    r`**Étape 1 — Écart type de la somme.**
Les variables sont indépendantes et ont le même écart type $\sigma$, donc
$$\sigma(X_1+\cdots+X_n)=\sqrt{n}\,\sigma.$$

**Étape 2 — Écart type de la moyenne.**
Comme $M=\dfrac{1}{n}(X_1+\cdots+X_n)$ et que l'écart type est multiplié par la valeur absolue du coefficient :
$$\sigma(M)=\dfrac{\sqrt{n}\,\sigma}{n}=\dfrac{\sigma}{\sqrt{n}}.$$

**Étape 3 — Résoudre et écarter les distracteurs.**
On veut $\dfrac{\sigma}{\sqrt{n}}=\dfrac{\sigma}{10}$. Comme $\sigma>0$, on obtient $\sqrt{n}=10$, soit $n=100$ : proposition B. La proposition D est fausse car $\sigma(M)$ diminue quand $n$ augmente ; les valeurs $10$ et $1000$ des propositions A et C ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $100$ ».`,
    r`**Étape 1 — Simplifier $Z+T$.**
$Z+T=(2X-Y)+(X+3Y)=3X+2Y$. C'est une combinaison linéaire de $X$ et $Y$, qui sont indépendantes.

**Étape 2 — Calculer la variance.**
$$V(Z+T)=V(3X+2Y)=3^2V(X)+2^2V(Y)=9\times4+4\times9=36+36=72.$$

**Étape 3 — Expliquer le piège des distracteurs.**
Les variables $Z$ et $T$ ne sont pas indépendantes, car elles dépendent toutes deux de $X$ et de $Y$ : on ne peut pas écrire $V(Z+T)=V(Z)+V(T)$. Ce calcul erroné donnerait $V(Z)=16+9=25$, $V(T)=4+81=85$, puis $25+85=110$, qui est la proposition B. Les propositions C et D sont justement $V(Z)$ et $V(T)$.

> **Conclusion.** La bonne réponse est la proposition A : « $72$ ».`,
    r`**Étape 1 — Exprimer la variance de $X+Y$.**
$X$ et $Y$ sont indépendantes et ont la même variance $\sigma^2$, donc
$$V(X+Y)=V(X)+V(Y)=2\sigma^2.$$

**Étape 2 — Utiliser l'écart type donné.**
L'écart type de $X+Y$ vaut $6$, donc sa variance vaut $6^2=36$. On a ainsi
$$2\sigma^2=36,\qquad \sigma^2=\dfrac{36}{2}=18.$$

**Étape 3 — Conclure pour $V(X)$.**
Comme $V(X)=\sigma^2$, on obtient $V(X)=18$ et $\sigma(X)=\sqrt{18}=3\sqrt{2}$.

**Étape 4 — Vérification.**
$V(X)+V(Y)=18+18=36$ et $\sqrt{36}=6$, ce qui correspond bien à l'écart type donné.

> **Conclusion.** On obtient $V(X)=\boxed{18}$.`,
    r`**Étape 1 — Développer la combinaison linéaire.**
On a $2S=2X_1+2X_2+\cdots+2X_n$, donc
$$2S-3X_1=(2-3)X_1+2X_2+\cdots+2X_n=-X_1+2X_2+\cdots+2X_n.$$

**Étape 2 — Appliquer la formule générale.**
Les variables $X_i$ sont indépendantes et ont toutes pour variance $4$ :
$$V(2S-3X_1)=(-1)^2V(X_1)+\sum_{i=2}^{n}2^2V(X_i)=4+4\times4\times(n-1).$$

**Étape 3 — Simplifier.**
$$V(2S-3X_1)=4+16(n-1)=16n-12.$$

**Étape 4 — Contrôler pour $n=1$ et $n=2$.**
Pour $n=1$, $2S-3X_1=-X_1$ et $V=4$, ce que donne $16-12=4$. Pour $n=2$, $V(-X_1+2X_2)=4+16=20$, et $32-12=20$.

> **Conclusion.** On obtient $V(2S-3X_1)=\boxed{16n-12}$, soit [code]16*n-12[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La formule $\sigma(X_1+\cdots+X_n)=\sqrt{\sigma(X_1)^2+\cdots+\sigma(X_n)^2}$ est celle du cours pour des variables indépendantes : A est vraie. La démonstration par récurrence repose sur le fait que la somme partielle $X_1+\cdots+X_k$ est indépendante de $X_{k+1}$, ce qui permet d'appliquer l'additivité des variances à chaque étape : B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
Si $X$ et $Y$ sont indépendantes et ont même variance $\sigma^2$ :
$$V(X-Y)=V(X)+(-1)^2V(Y)=2\sigma^2,$$
donc C est vraie. En revanche, pour $n$ variables indépendantes de variance $\sigma^2$ :
$$V(X_1+\cdots+X_n)=n\sigma^2,\qquad \sigma(X_1+\cdots+X_n)=\sqrt{n}\,\sigma\neq n\sigma,$$
donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
  ],
  "tle-sommes-va-variance-s3": [
    r`**Étape 1 — Exprimer $E(B)$ et $E(B^2)$.**
Pour une variable de Bernoulli de paramètre $p$, on a $E(B)=p$. De plus, $B$ ne prend que les valeurs $0$ et $1$, donc $B^2=B$ : ainsi $E(B^2)=E(B)=p$.

**Étape 2 — Appliquer la formule de la variance.**
$$V(B)=E(B^2)-E(B)^2=p-p^2=p(1-p).$$

**Étape 3 — Écarter les distracteurs.**
A donne $p^2=E(B)^2$ ; C donne $E(B)$ en oubliant de retrancher $p^2$ ; D propose $1-E(B)=1-p$, qui n'est pas la variance (pour $p=0{,}5$, on obtient $0{,}5$ au lieu de $0{,}25$).

> **Conclusion.** La bonne réponse est la proposition B : « $p(1-p)$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
$X$ suit la loi binomiale de paramètres $n=40$ et $p=0{,}3$, donc $1-p=0{,}7$.

**Étape 2 — Appliquer la formule de la variance.**
Pour $X \sim \mathcal{B}(n\,;\,p)$, on sait que $V(X)=np(1-p)$. Ici :
$$V(X)=40 \times 0{,}3 \times 0{,}7=40 \times 0{,}21=8{,}4.$$

**Étape 3 — Vérifier.**
L'espérance vaut $E(X)=40 \times 0{,}3=12$ et $0{,}3 \times 0{,}7=0{,}21$ : le produit donne bien $8{,}4$, une valeur positive inférieure à $np=12$, ce qui est cohérent.

> **Conclusion.** La variance est $\boxed{8{,}4}$.`,
    r`**Étape 1 — Calculer la variance.**
$X$ suit la loi binomiale $\mathcal{B}(16\,;\,0{,}5)$, donc $V(X)=np(1-p)=16 \times 0{,}5 \times 0{,}5=16 \times 0{,}25=4$.

**Étape 2 — Passer de la variance à l'écart type.**
L'écart type est la racine carrée de la variance :
$$\sigma(X)=\sqrt{V(X)}=\sqrt{4}=2.$$

**Étape 3 — Vérifier.**
On a bien $\sigma(X)^2=2^2=4=V(X)$. Attention, il ne faut pas additionner les écarts types des $16$ épreuves : c'est la variance qui est additive pour des variables indépendantes.

> **Conclusion.** L'écart type vaut $\boxed{2}$, donc la réponse est « 2 ».`,
    r`**Étape 1 — Identifier les paramètres.**
$X$ suit la loi binomiale de paramètres $n$ et $p=0{,}3$, donc $1-p=0{,}7$.

**Étape 2 — Appliquer la formule de la variance.**
Pour $X \sim \mathcal{B}(n\,;\,p)$, on a $V(X)=np(1-p)$. Ici :
$$V(X)=n \times 0{,}3 \times 0{,}7=n \times 0{,}21=0{,}21n.$$

**Étape 3 — Contrôler sur un exemple.**
Pour $n=10$, la formule donne $V(X)=2{,}1$, ce qui correspond bien à $10 \times 0{,}3 \times 0{,}7=2{,}1$. La variance est proportionnelle au nombre d'essais $n$.

> **Conclusion.** On obtient $V(X)=\boxed{0{,}21n}$, soit [code]0.21*n[/code].`,
    r`**Étape 1 — Calculer la variance.**
$X$ suit la loi binomiale $\mathcal{B}(50\,;\,0{,}4)$, donc
$$V(X)=np(1-p)=50 \times 0{,}4 \times 0{,}6=50 \times 0{,}24=12.$$

**Étape 2 — Calculer l'écart type exact.**
L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{12}=2\sqrt{3}$. Or $\sqrt{3} \approx 1{,}732$, donc $\sigma(X) \approx 2 \times 1{,}732=3{,}464$.

**Étape 3 — Arrondir au centième.**
Le chiffre des millièmes est $4$, donc on arrondit par défaut : $\sigma(X) \approx 3{,}46$.

> **Conclusion.** L'écart type arrondi au centième est $\boxed{3{,}46}$.`,
    r`**Étape 1 — Rappeler la règle de transformation affine.**
Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$ : multiplier $X$ par $a$ multiplie la variance par $a^2$, et ajouter $b$ ne change pas la variance.

**Étape 2 — Appliquer avec $a=3$ et $b=-5$.**
Ici $a=3$ et $b=-5$, donc
$$V(Y)=V(3X-5)=3^2 \times V(X)=9 \times 4{,}8=43{,}2.$$

**Étape 3 — Écarter les distracteurs.**
B oublie d'élever $3$ au carré ($3 \times 4{,}8=14{,}4$) ; C retranche en plus $5$ ; D cumule les deux erreurs ($14{,}4-5=9{,}4$). Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $43{,}2$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$ : A est vraie. Comme $V(-Y)=(-1)^2V(Y)=V(Y)$, on a aussi $V(X-Y)=V(X)+V(-Y)=V(X)+V(Y)$ : B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
Ajouter une constante $b$ ne change pas la variance, et $V(aX)=a^2V(X)$, donc $V(aX+b)=a^2V(X)$ : D est vraie et C est fausse (le terme $+b$ est en trop).

> **Conclusion.** La proposition A est vraie (« Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$ »), la proposition B est vraie (« Si $X$ et $Y$ sont indépendantes, alors $V(X-Y)=V(X)+V(Y)$ ») et la proposition D est vraie (« Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$ ») ; la proposition C est fausse.`,
    r`**Étape 1 — Exprimer la variance en fonction de p.**
Pour $X \sim \mathcal{B}(n\,;\,p)$, la variance vaut $V(X)=np(1-p)$. À $n$ fixé, elle est maximale quand $p(1-p)$ l'est. Or
$$p(1-p)=p-p^2=\frac{1}{4}-\left(p-\frac{1}{2}\right)^2.$$

**Étape 2 — Conclure.**
Le carré $\left(p-\frac{1}{2}\right)^2$ est positif ou nul, et il est nul si et seulement si $p=\frac{1}{2}$. La variance est donc maximale pour $p=\frac{1}{2}$, et cette valeur maximale vaut $\frac{n}{4}$.

> **Conclusion.** La variance est maximale pour $p=\frac{1}{2}$, soit la réponse « 1/2 ».`,
    r`**Étape 1 — Traduire les données.**
Pour $X \sim \mathcal{B}(n\,;\,p)$, on a $E(X)=np$ et $V(X)=np(1-p)$. Les données donnent donc
$$np=15 \qquad\text{et}\qquad np(1-p)=6.$$

**Étape 2 — Éliminer n.**
En remplaçant $np$ par $15$ dans la seconde égalité :
$$15(1-p)=6, \qquad\text{donc}\qquad 1-p=\frac{6}{15}=0{,}4.$$
Ainsi $p=1-0{,}4=0{,}6$.

**Étape 3 — Vérifier.**
On en déduit $n=\frac{15}{0{,}6}=25$. Pour $n=25$ et $p=0{,}6$, on a bien $E(X)=25 \times 0{,}6=15$ et $V(X)=25 \times 0{,}6 \times 0{,}4=6$.

> **Conclusion.** On obtient $\boxed{0{,}6}$.`,
    r`**Étape 1 — Calculer la variance de X.**
$X$ suit $\mathcal{B}(20\,;\,0{,}3)$, donc $V(X)=np(1-p)=20 \times 0{,}3 \times 0{,}7=4{,}2$.

**Étape 2 — Calculer $V(X+X)$.**
On a $X+X=2X$, donc, par la formule $V(aX)=a^2V(X)$ valable pour tout réel $a$ :
$$V(X+X)=V(2X)=2^2 \times V(X)=4 \times 4{,}2=16{,}8.$$

**Étape 3 — Écarter les distracteurs.**
B applique à tort l'additivité de la variance à deux variables qui ne sont pas indépendantes (ici $X$ et $X$ sont égales) ; C oublie de multiplier par $4$ ; D confond variance et espérance ($E(X+X)=2 \times 6=12$). Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $16{,}8$ ».`,
    r`**Étape 1 — Calculer la variance de chaque variable.**
Pour $X \sim \mathcal{B}(10\,;\,p)$ : $V(X)=10p(1-p)$. Pour $Y \sim \mathcal{B}(20\,;\,p)$ : $V(Y)=20p(1-p)$.

**Étape 2 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes, $V(X-Y)=V(X)+V(-Y)=V(X)+V(Y)$, car $V(-Y)=(-1)^2V(Y)=V(Y)$. On additionne les variances, on ne les soustrait pas.

**Étape 3 — Factoriser.**
$$V(X-Y)=10p(1-p)+20p(1-p)=30p(1-p)=30p-30p^2.$$

> **Conclusion.** On obtient $V(X-Y)=\boxed{30p(1-p)}$, soit [code]30*p*(1-p)[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $X \sim \mathcal{B}(n\,;\,p)$, $X$ est la somme de $n$ variables de Bernoulli indépendantes de paramètre $p$ : B est vraie. Or $\sigma(X)=\sqrt{np(1-p)}=\sqrt{n}\sqrt{p(1-p)}$ est proportionnel à $\sqrt{n}$, pas à $n$, quand $p$ est fixé : A est fausse.

**Étape 2 — Vérifier C et D.**
On a $p(1-p)=\frac{1}{4}-\left(p-\frac{1}{2}\right)^2 \le \frac{1}{4}$, avec égalité si $p=\frac{1}{2}$ : la variance est donc maximale en $p=\frac{1}{2}$. C et D sont vraies.

> **Conclusion.** La proposition B est vraie (« $X$ est la somme de $n$ variables de Bernoulli indépendantes de paramètre $p$ »), la proposition C est vraie (« La variance de $X$ est maximale pour $p=\frac{1}{2}$ ») et la proposition D est vraie (« $p(1-p)=\frac{1}{4}-\left(p-\frac{1}{2}\right)^2 \le \frac{1}{4}$ pour tout $p \in [0\,;\,1]$ ») ; la proposition A est fausse.`,
    r`**Étape 1 — Écrire l'équation.**
Pour $X \sim \mathcal{B}(200\,;\,p)$, on a $V(X)=200p(1-p)$. La condition $V(X)=42$ donne
$$200p(1-p)=42, \qquad\text{soit}\qquad p(1-p)=0{,}21.$$

**Étape 2 — Résoudre l'équation du second degré.**
On développe : $p-p^2=0{,}21$, c'est-à-dire $p^2-p+0{,}21=0$. Le discriminant vaut
$$\Delta=(-1)^2-4 \times 1 \times 0{,}21=1-0{,}84=0{,}16, \qquad \sqrt{\Delta}=0{,}4.$$
Les solutions sont $p=\frac{1-0{,}4}{2}=0{,}3$ et $p=\frac{1+0{,}4}{2}=0{,}7$.

**Étape 3 — Choisir la solution compatible.**
Comme $p \in\, ]0{,}5\,;\,1[$, on retient $p=0{,}7$. Vérification : $200 \times 0{,}7 \times 0{,}3=42$.

> **Conclusion.** On obtient $\boxed{0{,}7}$.`,
    r`**Étape 1 — Écrire X comme une somme de Bernoulli.**
$X \sim \mathcal{B}(50\,;\,0{,}2)$ s'écrit $X=B_1+\cdots+B_{50}$, où les $B_i$ sont indépendantes et valent $1$ avec la probabilité $0{,}2$. Alors $Y=50-X=(1-B_1)+\cdots+(1-B_{50})$.

**Étape 2 — Reconnaître la loi de Y.**
Chaque $1-B_i$ suit une loi de Bernoulli de paramètre $1-0{,}2=0{,}8$, et ces variables restent indépendantes. Donc $Y \sim \mathcal{B}(50\,;\,0{,}8)$.

**Étape 3 — Calculer la variance et écarter les distracteurs.**
$V(Y)=50 \times 0{,}8 \times 0{,}2=8$. A oublie le facteur $1-0{,}8$ et donne $50 \times 0{,}8=40$ ; B est fausse car $Y$ est bien une somme de Bernoulli indépendantes ; D se trompe sur le paramètre. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $Y$ suit $\mathcal{B}(50\,;\,0{,}8)$ et $V(Y)=8$ ».`,
    r`**Étape 1 — Loi de X.**
Répéter $n$ fois une expérience de probabilité de succès $p=0{,}3$ de façon indépendante : le nombre de succès $X$ suit la loi binomiale $\mathcal{B}(n\,;\,0{,}3)$. Donc
$$V(X)=n \times 0{,}3 \times 0{,}7=0{,}21n.$$

**Étape 2 — Utiliser la propriété $V(aX)=a^2V(X)$.**
La fréquence est $Y=\frac{X}{n}=\frac{1}{n}X$. Ainsi :
$$V(Y)=V\left(\frac{1}{n}X\right)=\left(\frac{1}{n}\right)^2 V(X)=\frac{1}{n^2} \times 0{,}21n=\frac{0{,}21}{n}.$$

**Étape 3 — Contrôler.**
Pour $n=100$, $V(Y)=\frac{0{,}21}{100}=0{,}0021$ : la dispersion de la fréquence diminue quand $n$ augmente, ce qui est cohérent.

> **Conclusion.** On obtient $V(Y)=\boxed{\frac{0{,}21}{n}}$, soit [code]0.21/n[/code].`,
    r`**Étape 1 — Calculer variance et écart type.**
Pour $n=200$ et $p=0{,}05$ : $V(X)=200 \times 0{,}05 \times 0{,}95=9{,}5$ et $\sigma(X)=\sqrt{9{,}5}\approx 3{,}08$. A et C sont vraies.

**Étape 2 — Unités et division par 10.**
$X$ compte des pièces : $\sigma(X)$ s'exprime en pièces et $V(X)=\sigma(X)^2$ en pièces au carré, donc D est vraie. Si $Y=\frac{X}{10}$, alors $V(Y)=\left(\frac{1}{10}\right)^2V(X)=\frac{V(X)}{100}$ : la variance est divisée par $100$, pas par $10$, donc B est fausse.

> **Conclusion.** La proposition A est vraie (« Si $n=200$ et $p=0{,}05$, alors $V(X)=9{,}5$ »), la proposition C est vraie (« Pour $n=200$ et $p=0{,}05$, on a $\sigma(X)=\sqrt{9{,}5}\approx 3{,}08$ pièce ») et la proposition D est vraie (« La variance $V(X)$ s'exprime en pièces au carré, tandis que l'écart type $\sigma(X)$ s'exprime en pièces ») ; la proposition B est fausse.`,
    r`**Étape 1 — Relier X et Y.**
Chaque boule tirée est rouge ou blanche, donc $X+Y=3$, soit $Y=3-X$. Alors $X-Y=2X-3$ et
$$V(X-Y)=V(2X-3)=2^2V(X)=4V(X).$$

**Étape 2 — Déterminer la loi de X.**
Parmi les $\binom{6}{3}=20$ tirages équiprobables, $X$ peut valoir $0$, $1$ ou $2$ :
$$P(X=0)=\frac{\binom{4}{3}}{20}=\frac{1}{5},\quad P(X=1)=\frac{\binom{2}{1}\binom{4}{2}}{20}=\frac{3}{5},\quad P(X=2)=\frac{\binom{4}{1}}{20}=\frac{1}{5}.$$
Ainsi $E(X)=1$ et $E(X^2)=\frac{3}{5}+4 \times \frac{1}{5}=\frac{7}{5}=1{,}4$, donc $V(X)=1{,}4-1^2=0{,}4$.

**Étape 3 — Conclure et vérifier.**
$V(X-Y)=4 \times 0{,}4=1{,}6$. On contrôle avec $D=X-Y=2X-3$, qui vaut $-3$, $-1$, $1$ avec les probabilités $\frac{1}{5}$, $\frac{3}{5}$, $\frac{1}{5}$ : $E(D^2)=\frac{9}{5}+\frac{3}{5}+\frac{1}{5}=2{,}6$ et $E(D)=-1$, d'où $V(D)=2{,}6-1=1{,}6$.

> **Conclusion.** On obtient $V(X-Y)=\boxed{1{,}6}$.`,
    r`**Étape 1 — Calculer les variances de X et de Y.**
$V(X)=20 \times 0{,}3 \times 0{,}7=4{,}2$ et $V(Y)=30 \times 0{,}2 \times 0{,}8=4{,}8$.

**Étape 2 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes :
$$V(X+Y)=V(X-Y)=V(X)+V(Y)=4{,}2+4{,}8=9.$$
D'où $\sigma(X+Y)=\sqrt{9}=3$.

**Étape 3 — Écarter les distracteurs.**
A soustrait les variances ($4{,}2-4{,}8=-0{,}6$) au lieu de les additionner ; C confond $\sigma(X-Y)$ avec $V(X-Y)$ ; D est fausse car $X+Y$ est une somme de $50$ variables de Bernoulli indépendantes qui n'ont pas toutes le même paramètre ($0{,}3$ ou $0{,}2$) : $X+Y$ ne suit pas une loi binomiale. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $V(X+Y)=V(X-Y)=9$ et $\sigma(X+Y)=3$ ».`,
    r`**Étape 1 — Exprimer la variance et l'écart type.**
$X_n \sim \mathcal{B}(n\,;\,\frac{1}{3})$, donc
$$V(X_n)=n \times \frac{1}{3} \times \frac{2}{3}=\frac{2n}{9} \qquad\text{et}\qquad \sigma(X_n)=\sqrt{\frac{2n}{9}}.$$

**Étape 2 — Résoudre l'inéquation.**
Comme la fonction racine carrée est croissante sur $[0\,;\,+\infty[$ :
$$\sigma(X_n)>4 \iff \frac{2n}{9}>16 \iff 2n>144 \iff n>72.$$

**Étape 3 — Conclure et écarter les distracteurs.**
Le plus petit entier strictement supérieur à $72$ est $73$. Pour $n=72$, $\sigma(X_{72})=4$ exactement, donc $72$ ne convient pas (C) ; $49$ vient de l'inéquation $\frac{n}{3}>16$, qui oublie le facteur $\frac{2}{3}$ (A) ; $19$ vient de $V(X_n)>4$ au lieu de $\sigma(X_n)>4$ (B). Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $73$ ».`,
    r`**Étape 1 — Calculer la variance de chaque variable.**
$X \sim \mathcal{B}(n\,;\,\frac{1}{3})$ donne $V(X)=n \times \frac{1}{3} \times \frac{2}{3}=\frac{2n}{9}$. De même, $Y \sim \mathcal{B}(n\,;\,\frac{1}{2})$ donne $V(Y)=n \times \frac{1}{2} \times \frac{1}{2}=\frac{n}{4}$.

**Étape 2 — Additionner les variances.**
$X$ et $Y$ sont indépendantes, donc
$$V(X+Y)=V(X)+V(Y)=\frac{2n}{9}+\frac{n}{4}=\frac{8n+9n}{36}=\frac{17n}{36}.$$

**Étape 3 — Contrôler.**
Pour $n=36$, on obtient $V(X)=8$, $V(Y)=9$ et $V(X+Y)=17$, ce que confirme la formule $\frac{17 \times 36}{36}=17$.

> **Conclusion.** On obtient $V(X+Y)=\boxed{\frac{17}{36}n}$, soit [code]17*n/36[/code].`,
  ],
  "tle-sommes-va-echantillon-s0": [
    r`**Étape 1 — Rappeler la définition d'un échantillon.**
Un échantillon de taille $n$ est une famille $X_1,\ldots,X_n$ de variables aléatoires indépendantes et de même loi.

**Étape 2 — Analyser chaque protocole.**
Dans A, les boules sont tirées simultanément ; dans C et D, les cartes ou les élèves sont choisis sans remise. Dans ces trois cas, le résultat d'un tirage modifie les probabilités des suivants : les variables ne sont pas indépendantes.

**Étape 3 — Conclure.**
Dans B, on répète $5$ fois le lancer d'un même dé équilibré, de façon indépendante : les variables sont indépendantes et de même loi uniforme sur $\{1,\ldots,6\}$. C'est un échantillon de taille $5$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « On lance $5$ fois de suite, de façon indépendante, un même dé équilibré et on note chaque résultat. »`,
    r`**Étape 1 — Identifier la loi commune.**
Chaque lancer est indépendant et le dé est équilibré : $X_1,\ldots,X_n$ forment un échantillon de la loi uniforme sur $\{1,2,\ldots,10\}$. En particulier $X_1$ prend chaque valeur $1,\ldots,10$ avec la probabilité $\dfrac{1}{10}$.

**Étape 2 — Calculer l'espérance.**
Par définition de l'espérance,
$$E(X_1)=\frac{1+2+3+\cdots+10}{10}=\frac{55}{10}=\frac{11}{2}=5{,}5.$$
On peut aussi remarquer que la moyenne des valeurs extrêmes $1$ et $10$ donne $\dfrac{1+10}{2}=5{,}5$.

**Étape 3 — Conclure.**
Comme toutes les variables de l'échantillon ont la même loi, $E(X_i)=5{,}5$ pour tout $i$.

> **Conclusion.** On obtient $E(X_1)=\boxed{5{,}5}$.`,
    r`**Étape 1 — Calculer l'espérance.**
Le dé est équilibré : $X_1$ prend les valeurs $1,2,3,4$ avec la probabilité $\dfrac{1}{4}$. Ainsi
$$E(X_1)=\frac{1+2+3+4}{4}=\frac{10}{4}=\frac{5}{2}.$$

**Étape 2 — Calculer le moment d'ordre 2.**
$$E(X_1^2)=\frac{1^2+2^2+3^2+4^2}{4}=\frac{1+4+9+16}{4}=\frac{30}{4}=\frac{15}{2}.$$

**Étape 3 — Appliquer la formule de la variance et écarter les distracteurs.**
$$V(X_1)=E(X_1^2)-E(X_1)^2=\frac{15}{2}-\left(\frac{5}{2}\right)^2=\frac{30}{4}-\frac{25}{4}=\frac{5}{4}.$$
A propose $E(X_1^2)=\dfrac{15}{2}$, B propose $E(X_1)^2=\dfrac{25}{4}$ et D propose $E(X_1^2)-E(X_1)=\dfrac{5}{2}$ (oubli du carré).

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{5}{4}$ ».`,
    r`**Étape 1 — Rappeler la définition d'un échantillon.**
Un échantillon de taille $n$ est une famille de variables aléatoires indépendantes et de même loi : le résultat d'un tirage ne doit pas modifier les probabilités des tirages suivants.

**Étape 2 — Étudier un tirage sans remise.**
Prenons une urne contenant $3$ boules rouges et $2$ boules bleues. Au premier tirage, $P(X_1=\text{rouge})=\dfrac{3}{5}$. Si la première boule est rouge et qu'on ne la remet pas, il reste $4$ boules dont $2$ rouges : $P(X_2=\text{rouge})=\dfrac{2}{4}=\dfrac{1}{2}$.

**Étape 3 — Conclure.**
La probabilité de tirer une boule rouge au deuxième tirage dépend du premier résultat : $X_1$ et $X_2$ ne sont pas indépendantes.

> **Conclusion.** La réponse est « non » : un tirage sans remise dans une population finie ne donne pas des variables indépendantes.`,
    r`**Étape 1 — Identifier la loi de $X_1$.**
La pièce est équilibrée : $P(X_1=1)=\dfrac{1}{2}$ et $P(X_1=0)=\dfrac{1}{2}$. Comme les lancers sont indépendants et identiques, $X_1,\ldots,X_n$ forment un échantillon de cette loi.

**Étape 2 — Calculer l'espérance.**
$$E(X_1)=0\times\frac{1}{2}+1\times\frac{1}{2}=\frac{1}{2}.$$

**Étape 3 — Calculer la variance.**
Comme $X_1$ ne prend que les valeurs $0$ et $1$, on a $X_1^2=X_1$, donc $E(X_1^2)=E(X_1)=\dfrac{1}{2}$. Ainsi
$$V(X_1)=E(X_1^2)-E(X_1)^2=\frac{1}{2}-\left(\frac{1}{2}\right)^2=\frac{1}{2}-\frac{1}{4}=\frac{1}{4}=0{,}25.$$

**Étape 4 — Vérifier.**
On retrouve la variance d'une loi de Bernoulli de paramètre $p=\dfrac{1}{2}$ : $p(1-p)=\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{1}{4}$.

> **Conclusion.** On obtient $V(X_1)=\boxed{0{,}25}$.`,
    r`**Étape 1 — Décrire la loi de $X_1$.**
L'urne contient $4$ boules : $3$ portent le numéro $2$ et $1$ porte le numéro $6$. Le tirage se fait avec remise, donc chaque tirage est indépendant et suit la même loi :
$$P(X_1=2)=\frac{3}{4}, \qquad P(X_1=6)=\frac{1}{4}.$$

**Étape 2 — Calculer l'espérance et le moment d'ordre 2.**
$$E(X_1)=2\times\frac{3}{4}+6\times\frac{1}{4}=\frac{6}{4}+\frac{6}{4}=3.$$
$$E(X_1^2)=2^2\times\frac{3}{4}+6^2\times\frac{1}{4}=\frac{12}{4}+\frac{36}{4}=12.$$

**Étape 3 — Calculer la variance.**
$$V(X_1)=E(X_1^2)-E(X_1)^2=12-3^2=12-9=3.$$

**Étape 4 — Vérifier.**
Les valeurs $2$ et $6$ sont à distance $1$ de la moyenne $3$ pour la première (probabilité $\dfrac34$) et à distance $3$ pour la seconde (probabilité $\dfrac14$) : $V(X_1)=1^2\times\dfrac34+3^2\times\dfrac14=\dfrac34+\dfrac94=3$.

> **Conclusion.** On obtient $V(X_1)=\boxed{3}$.`,
    r`**Étape 1 — Distinguer variables et valeurs observées.**
Avant l'expérience, les résultats sont inconnus : $X_1,\ldots,X_n$ sont des variables aléatoires. Après l'expérience, les valeurs $x_1,\ldots,x_n$ obtenues sont des nombres fixés par le hasard.

**Étape 2 — Analyser les propositions.**
A est fausse : ce sont les variables $X_i$ qui sont aléatoires avant l'expérience, pas les valeurs $x_i$. B est fausse : $X_i$ reste une variable aléatoire, ce sont les valeurs observées qui sont fixes. C est fausse : $x_1,\ldots,x_n$ sont des nombres, pas des variables aléatoires. D est vraie : elle distingue les variables aléatoires des valeurs observées, fixes après l'expérience.

> **Conclusion.** La bonne réponse est la proposition D : « Avant l'expérience, les variables $X_1,\ldots,X_n$ sont aléatoires ; après, les valeurs observées $x_1,\ldots,x_n$ sont des nombres fixes. »`,
    r`**Étape 1 — Identifier la loi de $X_1$.**
Le dé est équilibré et possède $n$ faces numérotées de $1$ à $n$ : $X_1$ prend chaque valeur $k\in\{1,\ldots,n\}$ avec la probabilité $\dfrac{1}{n}$. Les lancers étant indépendants et identiques, $X_1,\ldots,X_n$ forment un échantillon de cette loi.

**Étape 2 — Calculer l'espérance.**
Par définition,
$$E(X_1)=\sum_{k=1}^{n} k\times\frac{1}{n}=\frac{1}{n}\times\frac{n(n+1)}{2}=\frac{n+1}{2}.$$
On peut aussi regrouper les termes extrêmes : $1+n=2+(n-1)=\cdots=n+1$, ce qui donne $n$ paires de somme $n+1$, donc une moyenne de $\dfrac{n+1}{2}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=6$, on retrouve $\dfrac{6+1}{2}=3{,}5$, l'espérance bien connue d'un dé équilibré à six faces.

> **Conclusion.** On obtient $E(X_1)=\boxed{\dfrac{n+1}{2}}$, soit [code](n+1)/2[/code].`,
    r`**Étape 1 — Utiliser la définition d'un échantillon.**
$X_1,\ldots,X_n$ sont indépendantes et de même loi. Elles ont donc toutes la même espérance $\mu$ et la même variance $\sigma^2$, et en particulier $X_1$ et $X_2$ suivent la même loi.

**Étape 2 — Examiner chaque proposition.**
A est fausse : toutes les variables de l'échantillon ont la même espérance $E(X_i)=\mu$, donc $E(X_1)=E(X_n)=\mu$. B est vraie : $V(X_1)=V(X_2)=\sigma^2$. C est vraie : deux variables d'un échantillon sont indépendantes par définition. D est vraie : elles ont la même loi de probabilité.

**Étape 3 — Conclure.**
Les propositions B, C et D sont vraies ; seule A est fausse.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Calculer l'espérance.**
Le dé est équilibré, donc $X_1$ prend chaque valeur $1,\ldots,8$ avec la probabilité $\dfrac{1}{8}$ :
$$E(X_1)=\frac{1+2+\cdots+8}{8}=\frac{36}{8}=\frac{9}{2}=4{,}5.$$

**Étape 2 — Calculer $E(X_1^2)$.**
$$E(X_1^2)=\frac{1^2+2^2+\cdots+8^2}{8}=\frac{204}{8}=\frac{51}{2}=25{,}5.$$
En effet, $1+4+9+16+25+36+49+64=204$.

**Étape 3 — Calculer la variance et écarter les distracteurs.**
$$V(X_1)=E(X_1^2)-E(X_1)^2=\frac{51}{2}-\left(\frac{9}{2}\right)^2=\frac{102}{4}-\frac{81}{4}=\frac{21}{4}=5{,}25.$$
B propose $E(X_1^2)=\dfrac{51}{2}$, C propose $\dfrac{27}{4}$ (erreur de calcul) et D propose $E(X_1)^2=\dfrac{81}{4}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{21}{4}$ ».`,
    r`**Étape 1 — Identifier la loi de $X_1$.**
Pour une expérience, $X_1$ vaut $1$ avec la probabilité $p$ et $0$ avec la probabilité $1-p$. Les expériences sont indépendantes et identiques : $X_1,\ldots,X_n$ forment un échantillon de cette loi.

**Étape 2 — Calculer l'espérance.**
$$E(X_1)=0\times(1-p)+1\times p=p.$$

**Étape 3 — Calculer la variance.**
Comme $X_1$ ne prend que les valeurs $0$ et $1$, on a $X_1^2=X_1$, donc $E(X_1^2)=E(X_1)=p$. Ainsi
$$V(X_1)=E(X_1^2)-E(X_1)^2=p-p^2=p(1-p).$$

**Étape 4 — Vérifier.**
Pour $p=\dfrac{1}{2}$, on obtient $\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{1}{4}$ ; pour $p=0$ ou $p=1$, la variable est constante et la variance est bien nulle.

> **Conclusion.** On obtient $V(X_1)=\boxed{p(1-p)}$, soit [code]p*(1-p)[/code].`,
    r`**Étape 1 — Relire la définition d'un échantillon.**
$X_1,\ldots,X_{20}$ est un échantillon de taille $20$ : ces variables sont indépendantes et suivent toutes la même loi. La taille $20$ de l'échantillon intervient dans le nombre de variables, pas dans la loi de chacune d'elles.

**Étape 2 — Appliquer la propriété du cours.**
Si la loi commune a pour variance $\sigma^2$, alors $V(X_i)=\sigma^2$ pour tout indice $i$. Ici $\sigma^2=5$, donc en particulier $V(X_1)=5$, et de même $V(X_2)=\cdots=V(X_{20})=5$.

**Étape 3 — Éviter le piège.**
Multiplier par $20$ reviendrait à calculer la variance de la somme $X_1+\cdots+X_{20}$, ce qui n'est pas demandé : on demande la variance d'une seule variable de l'échantillon.

> **Conclusion.** On obtient $V(X_1)=\boxed{5}$, donc la réponse est « 5 ».`,
    r`**Étape 1 — Analyser les propositions A et B.**
A est fausse : deux échantillons issus de la même loi peuvent donner des valeurs observées très différentes, puisque le hasard intervient à chaque tirage. B est vraie : dans un échantillon de taille $n$, les variables $X_1$ et $X_n$ sont indépendantes, comme toute paire de variables de l'échantillon.

**Étape 2 — Analyser les propositions C et D.**
C est fausse : toutes les variables $X_i$ ont la même variance $V(X_i)=\sigma^2$, indépendante de l'indice $i$. D est vraie : un tirage successif avec remise se fait dans des conditions identiques et indépendantes, donc les variables obtenues sont indépendantes et de même loi : elles forment un échantillon.

**Étape 3 — Conclure.**
Seules les propositions B et D sont vraies.

> **Conclusion.** La proposition B est vraie et la proposition D est vraie ; les propositions A et C sont fausses.`,
    r`**Étape 1 — Calculer l'espérance.**
$X_1$ suit la loi uniforme sur $\{1,\ldots,n\}$. En regroupant les termes extrêmes,
$$E(X_1)=\frac{1}{n}\times\frac{n(n+1)}{2}=\frac{n+1}{2}.$$

**Étape 2 — Calculer $E(X_1^2)$.**
On utilise la formule $1^2+2^2+\cdots+n^2=\dfrac{n(n+1)(2n+1)}{6}$ (démontrable par récurrence) :
$$E(X_1^2)=\frac{1}{n}\times\frac{n(n+1)(2n+1)}{6}=\frac{(n+1)(2n+1)}{6}.$$

**Étape 3 — Calculer la variance.**
$$V(X_1)=E(X_1^2)-E(X_1)^2=\frac{(n+1)(2n+1)}{6}-\frac{(n+1)^2}{4}.$$
En réduisant au dénominateur $12$ :
$$V(X_1)=\frac{2(n+1)(2n+1)-3(n+1)^2}{12}=\frac{(n+1)(4n+2-3n-3)}{12}=\frac{(n+1)(n-1)}{12}=\frac{n^2-1}{12}.$$

**Étape 4 — Vérifier.**
Pour $n=4$ : $\dfrac{16-1}{12}=\dfrac{5}{4}$ ; pour $n=6$ : $\dfrac{35}{12}$, ce qui correspond bien au dé équilibré à six faces.

> **Conclusion.** On obtient $V(X_1)=\boxed{\dfrac{n^2-1}{12}}$, soit [code](n^2-1)/12[/code].`,
    r`**Étape 1 — Écrire la loi de $X_1$.**
Les trois faces portent les numéros $-1$, $2$ et $5$ avec des probabilités différentes :
$$P(X_1=-1)=\frac{1}{4}, \qquad P(X_1=2)=\frac{1}{2}, \qquad P(X_1=5)=\frac{1}{4}.$$
La somme vaut bien $1$. Les lancers étant indépendants et identiques, $X_1,\ldots,X_n$ forment un échantillon.

**Étape 2 — Calculer l'espérance.**
$$E(X_1)=-1\times\frac{1}{4}+2\times\frac{1}{2}+5\times\frac{1}{4}=\frac{-1+4+5}{4}=\frac{8}{4}=2.$$

**Étape 3 — Calculer le moment d'ordre 2.**
$$E(X_1^2)=(-1)^2\times\frac{1}{4}+2^2\times\frac{1}{2}+5^2\times\frac{1}{4}=\frac{1+8+25}{4}=\frac{34}{4}=\frac{17}{2}=8{,}5.$$

**Étape 4 — Calculer la variance.**
$$V(X_1)=E(X_1^2)-E(X_1)^2=\frac{17}{2}-2^2=\frac{17}{2}-4=\frac{9}{2}=4{,}5.$$

> **Conclusion.** On obtient $V(X_1)=\boxed{4{,}5}$.`,
    r`**Étape 1 — Calculer la loi de $X_2$.**
Si la première boule est rouge (probabilité $\dfrac{2}{5}$), il reste $1$ rouge sur $4$ boules ; sinon (probabilité $\dfrac{3}{5}$), il en reste $2$. Par les probabilités totales :
$$P(X_2=1)=\frac{2}{5}\times\frac{1}{4}+\frac{3}{5}\times\frac{2}{4}=\frac{2}{20}+\frac{6}{20}=\frac{2}{5}.$$

**Étape 2 — Calculer l'espérance et la variance.**
$X_2$ suit une loi de Bernoulli de paramètre $\dfrac{2}{5}$ :
$$E(X_2)=\frac{2}{5}, \qquad V(X_2)=\frac{2}{5}\left(1-\frac{2}{5}\right)=\frac{2}{5}\times\frac{3}{5}=\frac{6}{25}.$$

**Étape 3 — Écarter les distracteurs.**
B confond avec la probabilité sachant $X_1=1$ ($\dfrac{1}{4}$ ; $\dfrac{3}{16}$). C donne $E(X_2)^2=\dfrac{4}{25}$ et non $E(X_2)(1-E(X_2))$. D croit que $P(X_2=1)=\dfrac{1}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $E(X_2)=\dfrac{2}{5}$ et $V(X_2)=\dfrac{6}{25}$ ».`,
    r`**Étape 1 — Déterminer la loi de $X$.**
La roue est partagée en $n+1$ secteurs égaux : un secteur porte $0$ et $n$ secteurs portent $1$. Donc
$$P(X=1)=\frac{n}{n+1}, \qquad P(X=0)=\frac{1}{n+1}.$$

**Étape 2 — Exprimer la variance en fonction de $n$.**
$X$ suit une loi de Bernoulli de paramètre $p=\dfrac{n}{n+1}$, donc
$$V(X)=p(1-p)=\frac{n}{n+1}\times\frac{1}{n+1}=\frac{n}{(n+1)^2}.$$

**Étape 3 — Résoudre l'équation $V(X)=\dfrac{2}{9}$.**
$$\frac{n}{(n+1)^2}=\frac{2}{9}\iff 9n=2(n+1)^2\iff 2n^2-5n+2=0.$$
Le discriminant vaut $\Delta=(-5)^2-4\times2\times2=25-16=9$, donc les solutions sont $n=\dfrac{5-3}{4}=\dfrac{1}{2}$ et $n=\dfrac{5+3}{4}=2$. Comme $n$ est un entier naturel non nul, la seule solution est $n=2$.

**Étape 4 — Vérifier.**
Pour $n=2$ : $p=\dfrac{2}{3}$ et $V(X)=\dfrac{2}{3}\times\dfrac{1}{3}=\dfrac{2}{9}$.

> **Conclusion.** L'entier cherché est $\boxed{2}$.`,
    r`**Étape 1 — Identifier la loi commune.**
Le dé est équilibré et les lancers sont indépendants : $X_1,\ldots,X_n$ forment un échantillon de la loi uniforme sur $\{1,\ldots,6\}$. Chaque $X_i$ a donc la même espérance $E(X_i)=3{,}5$ et la même variance $V(X_i)=\dfrac{35}{12}$.

**Étape 2 — Examiner chaque proposition.**
A est fausse : la variance de $X_1$ est $\dfrac{35}{12}$, elle ne dépend pas de $n$ (la somme $X_1+\cdots+X_n$ aurait une autre variance). B est vraie : $E(X_n)=3{,}5$. C est vraie : les lancers sont indépendants. D est fausse : toutes les variables de l'échantillon suivent la même loi, donc $X_1$ et $X_n$ ont la même loi.

**Étape 3 — Conclure.**
Seules B et C sont vraies.

> **Conclusion.** La proposition B est vraie et la proposition C est vraie ; les propositions A et D sont fausses.`,
    r`**Étape 1 — Modéliser le gain.**
L'urne contient $5$ boules dont $2$ portent le numéro $4$ : le gain $G_1$ vaut $2$ avec la probabilité $\dfrac{2}{5}$ et $-1$ avec la probabilité $\dfrac{3}{5}$.

**Étape 2 — Calculer l'espérance et le moment d'ordre 2.**
$$E(G_1)=2\times\frac{2}{5}+(-1)\times\frac{3}{5}=\frac{4-3}{5}=\frac{1}{5}, \qquad E(G_1^2)=2^2\times\frac{2}{5}+(-1)^2\times\frac{3}{5}=\frac{11}{5}.$$

**Étape 3 — Calculer la variance et écarter les distracteurs.**
$$V(G_1)=E(G_1^2)-E(G_1)^2=\frac{11}{5}-\left(\frac{1}{5}\right)^2=\frac{55}{25}-\frac{1}{25}=\frac{54}{25}.$$
A est $\left(\dfrac{11}{5}\right)^2=\dfrac{121}{25}$, C est $\dfrac{11}{5}-\dfrac{1}{5}=\dfrac{24}{5}$ (oubli du carré) et D est $E(G_1^2)=\dfrac{11}{5}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{54}{25}$ ».`,
    r`**Étape 1 — Déterminer la loi de $X_1$.**
L'urne contient $2$ boules rouges et $n$ boules blanches, soit $n+2$ boules au total. Le tirage se fait avec remise : les tirages sont indépendants et identiques. Donc
$$P(X_1=1)=\frac{2}{n+2}, \qquad P(X_1=0)=\frac{n}{n+2}.$$

**Étape 2 — Calculer l'espérance et la variance.**
$X_1$ suit une loi de Bernoulli de paramètre $p=\dfrac{2}{n+2}$. Son espérance vaut $E(X_1)=p$ et, comme $X_1^2=X_1$, on a $E(X_1^2)=p$. Ainsi
$$V(X_1)=p-p^2=p(1-p)=\frac{2}{n+2}\left(1-\frac{2}{n+2}\right)=\frac{2}{n+2}\times\frac{n}{n+2}.$$

**Étape 3 — Simplifier et vérifier.**
$$V(X_1)=\frac{2n}{(n+2)^2}.$$
Pour $n=2$ : $p=\dfrac{1}{2}$ et $V(X_1)=\dfrac{4}{16}=\dfrac{1}{4}$, ce qui est cohérent.

> **Conclusion.** On obtient $V(X_1)=\boxed{\dfrac{2n}{(n+2)^2}}$, soit [code]2*n/(n+2)^2[/code].`,
  ],
  "tle-sommes-va-echantillon-s1": [
    r`**Étape 1 — Appliquer la linéarité de l'espérance.**
Pour $S_n=X_1+\cdots+X_n$, la linéarité de l'espérance donne, sans aucune hypothèse d'indépendance :
$$E(S_n)=\sum_{i=1}^{n}E(X_i)=\mu+\mu+\cdots+\mu=n\mu.$$

**Étape 2 — Écarter les distracteurs.**
La proposition A ($\mu$) oublie de multiplier par le nombre de termes ; la proposition B ($n^2\mu$) compte $n^2$ termes au lieu de $n$ ; la proposition C ($\dfrac{\mu}{n}$) divise par $n$ au lieu de multiplier. La proposition D ($n\mu$) est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $n\mu$ ».`,
    r`**Étape 1 — Reconnaître une somme de variables indépendantes.**
Les variables $X_1,\ldots,X_{15}$ sont indépendantes et ont toutes la même variance $6$. On peut donc appliquer l'additivité de la variance :
$$V(S_{15})=V(X_1)+V(X_2)+\cdots+V(X_{15})=15\times 6=90.$$

**Étape 2 — Contrôler le résultat.**
La variance d'une somme de variables indépendantes croît proportionnellement à la taille $n$ de l'échantillon : ici $n=15$ et la variance de chaque terme vaut $6$, d'où $V(S_{15})=90$. L'espérance n'intervient pas dans ce calcul.

> **Conclusion.** On obtient $V(S_{15})=\boxed{90}$.`,
    r`**Étape 1 — Rappeler le domaine de validité de la linéarité.**
La linéarité de l'espérance est une propriété générale : pour toutes variables aléatoires $X$ et $Y$ définies sur le même univers, $E(X+Y)=E(X)+E(Y)$, qu'elles soient indépendantes ou non.

**Étape 2 — Illustrer par un cas de dépendance.**
Si $Y=X$ et $E(X)=1$, alors $E(X+Y)=E(2X)=2$ et $E(X)+E(Y)=1+1=2$ : l'égalité subsiste bien que $X$ et $Y$ soient parfaitement dépendantes. L'indépendance est utile pour additionner les variances, pas les espérances.

**Étape 3 — Répondre.**
La linéarité de l'espérance n'exige donc pas l'indépendance.

> **Conclusion.** La linéarité de l'espérance n'exige pas l'indépendance : la réponse est « non ».`,
    r`**Étape 1 — Écrire la somme de l'échantillon.**
On a $S_x=X_1+\cdots+X_x$, somme de $x$ variables aléatoires indépendantes, toutes d'espérance $\mu=7$.

**Étape 2 — Appliquer la linéarité de l'espérance.**
La linéarité de l'espérance reste vraie sans hypothèse d'indépendance :
$$E(S_x)=\sum_{i=1}^{x}E(X_i)=7+7+\cdots+7=x\times 7=7x.$$

**Étape 3 — Contrôler.**
Pour $x=10$ variables, on obtient $E(S_{10})=70$, ce qui est bien $7\times 10$.

> **Conclusion.** On obtient $E(S_x)=\boxed{7x}$, soit [code]7*x[/code].`,
    r`**Étape 1 — Écrire l'écart type d'une somme de $n$ variables.**
Pour $n$ variables indépendantes de même écart type $\sigma$, l'additivité des variances donne $V(S_n)=n\sigma^2$, donc
$$\sigma(S_n)=\sqrt{V(S_n)}=\sqrt{n\sigma^2}=\sqrt{n}\,\sigma.$$

**Étape 2 — Calculer le rapport demandé.**
En remplaçant $n$ par $9n$ :
$$\frac{\sigma(S_{9n})}{\sigma(S_n)}=\frac{\sqrt{9n}\,\sigma}{\sqrt{n}\,\sigma}=\sqrt{9}=3.$$

**Étape 3 — Écarter les distracteurs.**
La proposition B ($9$) est le facteur appliqué à $n$ et non à l'écart type ; la proposition C ($81$) serait le facteur de la variance si l'on remplaçait $n$ par $81n$ ; la proposition D ($\sqrt{3}$) ne correspond à rien ici. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Vérifier les propositions sur l'espérance.**
La linéarité de l'espérance ne demande aucune indépendance : $E(S_n)=E(X_1)+\cdots+E(X_n)=n\mu$. La proposition A est vraie ; la proposition D est fausse.

**Étape 2 — Vérifier les propositions sur la variance.**
L'additivité de la variance s'applique lorsque les variables sont indépendantes : $V(S_n)=n\sigma^2$ et $\sigma(S_n)=\sqrt{n\sigma^2}=\sqrt{n}\,\sigma$. La proposition B est vraie.

**Étape 3 — Analyser la proposition C.**
Sans indépendance, la variance de la somme n'est pas forcément $n\sigma^2$ : si par exemple $X_2=X_1$ avec $\sigma^2>0$, alors $S_2=2X_1$ et $V(S_2)=4\sigma^2\ne 2\sigma^2$. La proposition C est donc fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Modéliser chaque lancer.**
Pour $i$ allant de $1$ à $100$, on note $X_i=1$ si le $i$-e lancer donne « pile » et $X_i=0$ sinon. Les variables $X_i$ sont indépendantes et suivent la loi de Bernoulli de paramètre $p=\frac{1}{2}$, donc $E(X_i)=\frac{1}{2}$ et
$$V(X_i)=p(1-p)=\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}.$$

**Étape 2 — Calculer la variance puis l'écart type de la somme.**
Comme $S_{100}=X_1+\cdots+X_{100}$ et que les $X_i$ sont indépendantes :
$$V(S_{100})=100\times\frac{1}{4}=25,\qquad \sigma(S_{100})=\sqrt{25}=5.$$

> **Conclusion.** L'écart type vaut $\sigma(S_{100})=\boxed{5}$.`,
    r`**Étape 1 — Écrire la variance de la somme.**
La variable $X$ a pour variance $4$, donc chaque $X_i$ a pour variance $4$. Les variables $X_i$ étant indépendantes, l'additivité de la variance donne :
$$V(S_x)=V(X_1)+\cdots+V(X_x)=x\times 4=4x.$$

**Étape 2 — Passer à l'écart type.**
Par définition, $\sigma(S_x)=\sqrt{V(S_x)}=\sqrt{4x}=\sqrt{4}\times\sqrt{x}=2\sqrt{x}$ (pour $x>0$).

**Étape 3 — Contrôler.**
Pour $x=9$ variables, $V(S_9)=36$ et $\sigma(S_9)=6=2\sqrt{9}$ : la formule est cohérente.

> **Conclusion.** On obtient $\sigma(S_x)=\boxed{2\sqrt{x}}$, soit [code]2*sqrt(x)[/code].`,
    r`**Étape 1 — Énoncer les formules correctes.**
Pour des variables indépendantes de même écart type $\sigma$, l'additivité de la variance donne
$$V(S_n)=V(X_1)+\cdots+V(X_n)=n\sigma^2.$$
On en déduit $\sigma(S_n)=\sqrt{n\sigma^2}=\sqrt{n}\,\sigma$.

**Étape 2 — Confronter aux propositions.**
La proposition C ($V(S_n)=n\sigma^2$) est exactement la formule de l'étape 1 : elle est vraie. La proposition A ($\sigma(S_n)=n\sigma$) oublie la racine carrée ; la proposition B ($V(S_n)=n^2\sigma^2$) confond avec la variance de $nX_1$ ; la proposition D ($\sigma(S_n)=\dfrac{\sigma}{\sqrt{n}}$) divise par $\sqrt{n}$ au lieu de multiplier.

> **Conclusion.** La bonne réponse est la proposition C : « $V(S_n)=n\sigma^2$ ».`,
    r`**Étape 1 — Distinguer espérance et variance.**
L'égalité $E(S_n)=n\mu$ découle de la linéarité de l'espérance et reste vraie quelles que soient les dépendances entre les variables. En revanche, $V(S_n)=V(X_1)+\cdots+V(X_n)$ n'est vraie en général que si les variables sont indépendantes.

**Étape 2 — Justifier par un contre-exemple.**
Sans indépendance, l'égalité $V(S_n)=n\sigma^2$ peut échouer : avec $X_2=X_1$, on a $S_2=2X_1$ donc $V(S_2)=4V(X_1)=4\sigma^2$, différent de $2\sigma^2$.

**Étape 3 — Conclure.**
C'est donc l'indépendance des variables $X_i$ qui permet d'affirmer que $V(S_n)=n\sigma^2$.

> **Conclusion.** Pour affirmer que $V(S_n)=n\sigma^2$, on suppose que les variables $X_i$ sont « indépendantes ».`,
    r`**Étape 1 — Calculer les espérances.**
Par linéarité de l'espérance :
$$E(X+Y)=E(X)+E(Y)=3+1=4,\qquad E(X-Y)=E(X)-E(Y)=3-1=2.$$
Les propositions A et C sont vraies.

**Étape 2 — Calculer les variances.**
Les variables $X$ et $Y$ sont indépendantes, donc les variances s'additionnent, y compris avec le signe moins car $V(-Y)=V(Y)$ :
$$V(X+Y)=V(X)+V(Y)=2+5=7,\qquad V(X-Y)=V(X)+V(Y)=2+5=7.$$
La proposition D est vraie ; la proposition B, qui annonce $V(X+Y)=3$, est fausse : elle soustrait les variances au lieu de les additionner.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Identifier la loi de chaque tirage.**
À chaque tirage, la boule rouge est obtenue avec la probabilité $p=\frac{1}{3}$. La variable $X_i$, qui vaut $1$ si le $i$-e tirage donne une boule rouge et $0$ sinon, suit donc une loi de Bernoulli de paramètre $p=\frac{1}{3}$. Sa variance vaut :
$$V(X_i)=p(1-p)=\frac{1}{3}\times\frac{2}{3}=\frac{2}{9}.$$

**Étape 2 — Additionner les variances.**
Comme les $x$ tirages sont indépendants, $S_x=X_1+\cdots+X_x$ vérifie :
$$V(S_x)=V(X_1)+\cdots+V(X_x)=x\times\frac{2}{9}=\frac{2x}{9}.$$

> **Conclusion.** On obtient $V(S_x)=\boxed{\dfrac{2x}{9}}$, soit [code]2*x/9[/code].`,
    r`**Étape 1 — Analyser les affirmations sur l'espérance.**
La linéarité de l'espérance donne $E(S_n)=n\mu$ sans aucune indépendance : la proposition D est fausse.
L'additivité de la variance exige l'indépendance : sans elle, des dépendances entre les variables peuvent modifier la variance de la somme, et $V(S_n)$ n'est pas nécessairement égale à $n\sigma^2$. La proposition A est vraie.

**Étape 2 — Vérifier les deux autres propositions.**
Sous l'hypothèse d'indépendance, $\sigma(S_n)=\sqrt{n\sigma^2}=\sqrt{n}\,\sigma$, et non $n\sigma$ : la proposition B est fausse. Si $n$ est multiplié par $4$, alors $V(S_n)=n\sigma^2$ est multipliée par $4$ (et l'écart type par $\sqrt{4}=2$) : la proposition C est fausse, elle confond variance et écart type.

> **Conclusion.** La bonne réponse est la proposition A : « Sans hypothèse d'indépendance, rien ne garantit que $V(S_n)=n\sigma^2$. »`,
    r`**Étape 1 — Exprimer l'écart type de la somme en fonction de $n$.**
Les variables $X_i$ sont indépendantes et ont toutes pour écart type $\sigma=2$, donc pour variance $\sigma^2=4$. L'additivité de la variance donne $V(S_n)=n\sigma^2=4n$, puis
$$\sigma(S_n)=\sqrt{V(S_n)}=\sqrt{4n}=2\sqrt{n}.$$

**Étape 2 — Résoudre l'équation.**
On sait que $\sigma(S_n)=10$, donc $2\sqrt{n}=10$, soit $\sqrt{n}=5$, puis $n=5^2=25$.

**Étape 3 — Vérifier.**
Pour $n=25$ : $V(S_{25})=25\times 4=100$ et $\sigma(S_{25})=\sqrt{100}=10$, ce qui correspond bien à l'énoncé.

> **Conclusion.** On obtient $n=\boxed{25}$.`,
    r`**Étape 1 — Traiter la pause constante.**
La durée totale s'écrit $T=X_1+\cdots+X_x+3=S_x+3$. Ajouter la constante $3$ à une variable aléatoire ne change pas sa variance : $V(T)=V(S_x+3)=V(S_x)$.

**Étape 2 — Calculer la variance puis l'écart type.**
Les $X_i$ sont indépendantes, chacune de variance $0{,}25$, donc :
$$V(T)=V(S_x)=x\times 0{,}25=\frac{x}{4},\qquad \sigma(T)=\sqrt{\frac{x}{4}}=\frac{\sqrt{x}}{2}.$$

**Étape 3 — Contrôler.**
Pour $x=16$ étapes, $V(S_{16})=4$ et $\sigma(T)=2$, ce qui correspond à $\frac{\sqrt{16}}{2}=2$.

> **Conclusion.** On obtient $\sigma(T)=\boxed{\dfrac{\sqrt{x}}{2}}$, soit [code]sqrt(x)/2[/code].`,
    r`**Étape 1 — Calculer l'espérance et la variance du gain total.**
Le gain total $G=G_1+\cdots+G_{100}$ est une somme de $100$ variables indépendantes, toutes d'espérance $3$ et de variance $16$. Par linéarité de l'espérance :
$$E(G)=100\times 3=300.$$
Par additivité de la variance, puisque les parties sont indépendantes :
$$V(G)=100\times 16=1\,600.$$
Les propositions B et C sont vraies.

**Étape 2 — Calculer l'écart type et conclure.**
On a $\sigma(G)=\sqrt{V(G)}=\sqrt{1\,600}=40$. La proposition D est vraie ; la proposition A, qui donne la valeur de la variance $1\,600$ pour l'écart type, est fausse.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Réécrire $D_n$ comme une somme de variables indépendantes.**
On a $S_{2n}=S_n+(X_{n+1}+\cdots+X_{2n})$. En retranchant $S_n$ :
$$D_n=S_{2n}-S_n=X_{n+1}+X_{n+2}+\cdots+X_{2n}.$$
$D_n$ est donc la somme de $n$ variables aléatoires indépendantes, chacune d'espérance $4$ et de variance $3$.

**Étape 2 — Calculer l'espérance et la variance de $D_n$.**
Par linéarité de l'espérance : $E(D_n)=n\times 4=4n$. Comme les $n$ termes sont indépendants, l'additivité de la variance donne :
$$V(D_n)=n\times 3=3n.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A ($E(D_n)=0$) est fausse car $E(S_{2n})-E(S_n)=8n-4n=4n$ ; la proposition B ($V(D_n)=6n$) compte à tort $2n$ variables ; la proposition C ($E(D_n)=8n$) est l'espérance de $S_{2n}$, pas celle de $D_n$.

> **Conclusion.** La bonne réponse est la proposition D : « $E(D_n)=4n$ et $V(D_n)=3n$ ».`,
    r`**Étape 1 — Déterminer la taille $n$ de l'échantillon.**
La linéarité de l'espérance donne $E(S_n)=n\mu=n\times 4{,}5$. Comme $E(S_n)=180$ :
$$n=\frac{180}{4{,}5}=40.$$
L'échantillon comporte donc $40$ variables.

**Étape 2 — Calculer la variance puis l'écart type de $S_n$.**
Les variables $X_i$ sont indépendantes et ont pour variance $\sigma^2=2{,}5$, donc :
$$V(S_n)=n\sigma^2=40\times 2{,}5=100,\qquad \sigma(S_n)=\sqrt{V(S_n)}=\sqrt{100}=10.$$

> **Conclusion.** On obtient $\sigma(S_n)=\boxed{10}$.`,
    r`**Étape 1 — Calculer l'espérance de la recette totale.**
La recette totale est $C=C_1+\cdots+C_{200}$, avec $E(C_i)=12$. Par linéarité de l'espérance :
$$E(C)=200\times 12=2\,400.$$

**Étape 2 — Calculer la variance et l'écart type.**
Les livraisons sont indépendantes et chaque $C_i$ a pour variance $\sigma_i^2=5^2=25$. L'additivité de la variance donne :
$$V(C)=200\times 25=5\,000,\qquad \sigma(C)=\sqrt{5\,000}=50\sqrt{2}\approx 70{,}7.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A confond $\sigma(C)$ avec la variance $5\,000$ ; la proposition C donne une espérance $24\,000$ dix fois trop grande ; la proposition D prend la variance $5\,000$ pour l'écart type. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $E(C)=2\,400$ et $\sigma(C)=50\sqrt{2}\approx 70{,}7$ ».`,
    r`**Étape 1 — Calculer l'espérance et la variance d'un lancer.**
Le dé est équilibré : chaque face $1,2,3,4$ a pour probabilité $\frac{1}{4}$. On obtient
$$E(X)=\frac{1+2+3+4}{4}=2{,}5,\qquad E(X^2)=\frac{1+4+9+16}{4}=7{,}5,$$
puis $V(X)=E(X^2)-E(X)^2=7{,}5-6{,}25=1{,}25=\frac{5}{4}$.

**Étape 2 — Écrire l'écart type de $S_n$.**
Les $n$ lancers sont indépendants, donc $V(S_n)=n\times\frac{5}{4}=\frac{5n}{4}$ et
$$\sigma(S_n)=\sqrt{\frac{5n}{4}}=\frac{\sqrt{5n}}{2}.$$

**Étape 3 — Résoudre l'inégalité.**
On veut $\sigma(S_n)\ge 5$, soit $\frac{\sqrt{5n}}{2}\ge 5$, puis $\sqrt{5n}\ge 10$, $5n\ge 100$ et $n\ge 20$. Le plus petit entier convenable est donc $n=20$ : pour $n=19$, $\sigma(S_{19})\approx 4{,}87<5$, tandis que $\sigma(S_{20})=5$.

> **Conclusion.** Le plus petit entier $n$ tel que $\sigma(S_n)\ge 5$ est $\boxed{20}$.`,
  ],
  "tle-sommes-va-echantillon-s2": [
    r`**Étape 1 — Rappeler la définition.**
La moyenne de l'échantillon est la moyenne des $n$ variables : on additionne les $X_i$ puis on divise par le nombre de termes. Avec $S_n = X_1 + \cdots + X_n$, on a donc $M_n = \dfrac{S_n}{n} = \dfrac{1}{n}\sum_{i=1}^{n} X_i$.

**Étape 2 — Écarter les autres propositions.**
La proposition A multiplie la somme par $n$ au lieu de la diviser. La proposition C divise par $\sqrt{n}$ : cette quantité $\dfrac{S_n}{\sqrt{n}}$ n'est pas la moyenne, c'est dans l'écart type $\sigma(M_n)$ que $\sqrt{n}$ intervient. La proposition D inverse le quotient et divise $n$ par la somme.

**Étape 3 — Vérifier sur un exemple.**
Pour $n = 2$, $X_1 = 4$ et $X_2 = 6$, on a $S_2 = 10$ et $M_2 = \dfrac{10}{2} = 5$, la moyenne des deux valeurs. La proposition B est bien la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $M_n = \dfrac{S_n}{n}$ ».`,
    r`**Étape 1 — Calculer la somme des valeurs.**
On commence par additionner les $4$ valeurs de l'échantillon :
$$S_4 = 12 + 15 + 9 + 20 = 56.$$

**Étape 2 — Diviser par la taille de l'échantillon.**
Par définition, $M_4 = \dfrac{S_4}{4}$, donc
$$M_4 = \frac{56}{4} = 14.$$

**Étape 3 — Vérifier.**
On contrôle que $14 \times 4 = 56$ : la moyenne vaut bien $14$. Elle est de plus comprise entre la plus petite valeur ($9$) et la plus grande ($20$), ce qui est cohérent.

> **Conclusion.** La moyenne de cet échantillon est $M_4 = \boxed{14}$.`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
On sait que $M_n = \dfrac{1}{n}S_n$, donc
$$E(M_n) = \frac{1}{n}E(S_n) = \frac{1}{n}\times n\mu = \mu.$$
Ici $\mu = 8$ et $n = 25$, donc $E(M_{25}) = 8$.

**Étape 2 — Écarter les autres propositions.**
La proposition A donne $0{,}32 = \dfrac{8}{25}$ : c'est $\dfrac{\mu}{n}$, on a divisé l'espérance par $n$ à tort. La proposition D donne $1{,}6 = \dfrac{8}{5} = \dfrac{\mu}{\sqrt{25}}$ : c'est la formule de l'écart type $\sigma(M_n)$ qui fait intervenir $\sqrt{n}$, pas celle de l'espérance. La proposition B donne $40 = 8 \times 5$ : multiplier par $\sqrt{n}$ n'a aucun sens ici.

**Étape 3 — Interpréter.**
La moyenne d'un échantillon est centrée sur $\mu$ : son espérance ne dépend pas de $n$ et reste égale à $8$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Rappeler la variance de la moyenne.**
Chaque $X_i$ a pour écart type $\sigma = 4$, donc pour variance $\sigma^2 = 16$. Comme $M_n = \dfrac{1}{n}S_n$, la variance de $M_n$ vaut
$$V(M_n) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n} = \frac{16}{n}.$$

**Étape 2 — Passer à l'écart type.**
L'écart type est la racine carrée de la variance :
$$\sigma(M_n) = \sqrt{\frac{16}{n}} = \frac{\sqrt{16}}{\sqrt{n}} = \frac{4}{\sqrt{n}}.$$

**Étape 3 — Vérifier.**
Pour $n = 16$, on obtient $\dfrac{4}{4} = 1$. En effet $V(M_{16}) = \dfrac{16}{16} = 1$, d'où $\sigma(M_{16}) = 1$ : le calcul est cohérent.

> **Conclusion.** On obtient $\sigma(M_n) = \boxed{\dfrac{4}{\sqrt{n}}}$, soit [code]4/sqrt(n)[/code].`,
    r`**Étape 1 — Exprimer l'écart type des $X_i$.**
La variance de chaque $X_i$ vaut $25$, donc son écart type vaut
$$\sigma = \sqrt{25} = 5.$$

**Étape 2 — Calculer la variance de $M_{16}$.**
Pour un échantillon de taille $n = 16$, la formule $V(M_n) = \dfrac{\sigma^2}{n}$ donne
$$V(M_{16}) = \frac{25}{16}.$$

**Étape 3 — Prendre la racine carrée.**
On en déduit
$$\sigma(M_{16}) = \sqrt{\frac{25}{16}} = \frac{5}{4} = 1{,}25.$$
On retrouve bien la formule directe $\sigma(M_{16}) = \dfrac{\sigma}{\sqrt{16}} = \dfrac{5}{4}$.

> **Conclusion.** L'écart type de la moyenne est $\sigma(M_{16}) = \boxed{1{,}25}$.`,
    r`**Étape 1 — Calculer l'espérance de $M_{25}$.**
La moyenne $M_n$ a la même espérance que chaque $X_i$ : $E(M_n) = \mu$. Ici $\mu = 10$, donc $E(M_{25}) = 10$.

**Étape 2 — Calculer l'écart type de $M_{25}$.**
La formule $\sigma(M_n) = \dfrac{\sigma}{\sqrt{n}}$ donne
$$\sigma(M_{25}) = \frac{2}{\sqrt{25}} = \frac{2}{5} = 0{,}4.$$
L'affirmation A est donc vraie.

**Étape 3 — Écarter les autres propositions.**
La proposition B inverse espérance et écart type. La proposition C divise $\sigma$ par $n$ au lieu de $\sqrt{n}$ : $\dfrac{2}{25} = 0{,}08$. La proposition D oublie de diviser par $\sqrt{25}$ : l'écart type de $M_{25}$ n'est pas resté égal à $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $E(M_{25}) = 10$ et $\sigma(M_{25}) = 0{,}4$ ».`,
    r`**Étape 1 — Vérifier les propositions A, B et D.**
Comme $M_n = \dfrac{1}{n}S_n$ et $E(S_n) = n\mu$, on obtient $E(M_n) = \dfrac{n\mu}{n} = \mu$ : A est vraie. Pour la variance, $V(M_n) = \left(\dfrac{1}{n}\right)^2 V(S_n) = \dfrac{n\sigma^2}{n^2} = \dfrac{\sigma^2}{n}$ : B est vraie. L'espérance de $M_n$ est $\mu$, comme celle de chaque $X_i$ : D est vraie.

**Étape 2 — Écarter la proposition C.**
On a $\sigma(M_n) = \sqrt{V(M_n)} = \sqrt{\dfrac{\sigma^2}{n}} = \dfrac{\sigma}{\sqrt{n}}$, et non $\dfrac{\sigma}{n}$. La variance est divisée par $n$ mais l'écart type l'est par $\sqrt{n}$ : C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Exprimer la variance de la somme.**
Les $5$ variables $X_i$ sont indépendantes et ont toutes pour variance $x$, donc
$$V(S_5) = V(X_1) + \cdots + V(X_5) = 5x.$$

**Étape 2 — Appliquer la transformation affine.**
On sait que $M_5 = \dfrac{1}{5}S_5$. La formule $V(aS) = a^2V(S)$ avec $a = \dfrac{1}{5}$ donne
$$V(M_5) = \left(\frac{1}{5}\right)^2 V(S_5) = \frac{1}{25}\times 5x = \frac{x}{5}.$$

**Étape 3 — Vérifier.**
On retrouve la formule générale $V(M_n) = \dfrac{\sigma^2}{n}$ avec $\sigma^2 = x$ et $n = 5$. Pour $x = 10$, on obtient $V(M_5) = 2$.

> **Conclusion.** On obtient $V(M_5) = \boxed{\dfrac{x}{5}}$, soit [code]x/5[/code].`,
    r`**Étape 1 — Écrire la formule de la variance de $M_{16}$.**
Pour un échantillon de taille $n = 16$, on a
$$V(M_{16}) = \frac{\sigma^2}{16}.$$

**Étape 2 — Résoudre en $\sigma^2$.**
L'énoncé donne $V(M_{16}) = 2{,}25$, donc
$$\frac{\sigma^2}{16} = 2{,}25 \iff \sigma^2 = 16 \times 2{,}25 = 36.$$

**Étape 3 — Trouver $\sigma$ et vérifier.**
Un écart type est positif, donc $\sigma = \sqrt{36} = 6$. On vérifie : $\dfrac{\sigma^2}{16} = \dfrac{36}{16} = 2{,}25$, ce qui correspond bien à l'énoncé.

> **Conclusion.** L'écart type de chaque $X_i$ est $\sigma = \boxed{6}$.`,
    r`**Étape 1 — Écrire l'écart type de la moyenne.**
Pour un échantillon de taille $n$, $\sigma(M_n) = \dfrac{\sigma}{\sqrt{n}}$. Si l'on remplace $n$ par $kn$, où $k$ est le nombre cherché, alors
$$\sigma(M_{kn}) = \frac{\sigma}{\sqrt{kn}} = \frac{1}{\sqrt{k}}\times\frac{\sigma}{\sqrt{n}}.$$

**Étape 2 — Résoudre l'équation.**
On veut diviser l'écart type par $3$, c'est-à-dire $\dfrac{1}{\sqrt{k}} = \dfrac{1}{3}$. Donc $\sqrt{k} = 3$ et $k = 9$.

**Étape 3 — Vérifier et écarter les distracteurs.**
Avec $k = 9$ : $\sigma(M_{9n}) = \dfrac{\sigma}{3\sqrt{n}} = \dfrac{1}{3}\sigma(M_n)$. La proposition A ($3$) confond avec la formule $\dfrac{\sigma}{n}$ ; les propositions B ($6$) et D ($27$) ne donnent pas le bon facteur.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Écrire l'écart type après multiplication par $4$.**
Si la taille devient $4n$, alors
$$\sigma(M_{4n}) = \frac{\sigma}{\sqrt{4n}} = \frac{\sigma}{2\sqrt{n}} = \frac{1}{2}\times\frac{\sigma}{\sqrt{n}} = \frac{1}{2}\sigma(M_n).$$

**Étape 2 — Conclure sur le facteur de division.**
L'écart type est donc divisé par $2$ et non par $4$. Pour le diviser par $4$, il faudrait multiplier $n$ par $4^2 = 16$, car $\sqrt{16} = 4$.

**Étape 3 — Vérifier sur un exemple.**
Si $\sigma = 8$ et $n = 25$, alors $\sigma(M_{25}) = \dfrac{8}{5} = 1{,}6$ et $\sigma(M_{100}) = \dfrac{8}{10} = 0{,}8 = \dfrac{1{,}6}{2}$ : on divise bien par $2$.

> **Conclusion.** L'affirmation est donc « faux » : l'écart type est divisé par $2$, pas par $4$.`,
    r`**Étape 1 — Calculer l'espérance.**
Pour tout $n$, $E(M_n) = \mu$. Ici $\mu = 5$, donc $E(M_{36}) = 5$ : la proposition A est fausse (elle divise $\mu$ par $36$) et la proposition B est vraie.

**Étape 2 — Calculer la variance.**
Avec $\sigma^2 = 9$ et $n = 36$ :
$$V(M_{36}) = \frac{\sigma^2}{n} = \frac{9}{36} = \frac{1}{4}.$$
La proposition C est vraie.

**Étape 3 — Calculer l'écart type.**
On prend la racine carrée : $\sigma(M_{36}) = \sqrt{\dfrac{1}{4}} = \dfrac{1}{2}$, ou directement $\dfrac{\sigma}{\sqrt{36}} = \dfrac{3}{6} = \dfrac{1}{2}$. La proposition D est vraie.

> **Conclusion.** La proposition A est fausse, la proposition B est vraie, la proposition C est vraie et la proposition D est vraie.`,
    r`**Étape 1 — Exprimer la variance de $M_n$.**
Chaque $X_i$ a pour variance $12$, donc $\sigma^2 = 12$ et
$$V(M_n) = \frac{12}{n}, \qquad \sigma(M_n) = \sqrt{\frac{12}{n}}.$$

**Étape 2 — Élever au carré.**
On veut $\sigma(M_n) = 0{,}5$, donc $V(M_n) = 0{,}5^2 = 0{,}25$ :
$$\frac{12}{n} = 0{,}25 \iff n = \frac{12}{0{,}25} = 48.$$

**Étape 3 — Vérifier.**
Pour $n = 48$ : $V(M_{48}) = \dfrac{12}{48} = \dfrac{1}{4}$ et $\sigma(M_{48}) = \sqrt{\dfrac{1}{4}} = 0{,}5$. La valeur $n = 48$ convient.

> **Conclusion.** Il faut choisir $n = \boxed{48}$.`,
    r`**Étape 1 — Rappeler la formule de l'écart type.**
Pour un échantillon de taille $n$, l'écart type de la moyenne vaut $\sigma(M_n) = \dfrac{\sigma}{\sqrt{n}}$, où $\sigma$ est l'écart type de chaque $X_i$.

**Étape 2 — Remplacer par les valeurs.**
Ici $\sigma = a$ et $n = 36$, donc
$$\sigma(M_{36}) = \frac{a}{\sqrt{36}} = \frac{a}{6}.$$

**Étape 3 — Contrôler par la variance.**
On a $V(M_{36}) = \dfrac{a^2}{36}$, donc $\sigma(M_{36}) = \sqrt{\dfrac{a^2}{36}} = \dfrac{a}{6}$ car $a > 0$. Pour $a = 12$, on obtient $2$ et en effet $V(M_{36}) = \dfrac{144}{36} = 4$, d'écart type $2$.

> **Conclusion.** On obtient $\sigma(M_{36}) = \boxed{\dfrac{a}{6}}$, soit [code]a/6[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $E(M_n) = \mu$ pour tout $n$ : l'espérance ne dépend pas de $n$, la proposition A est vraie. Si la taille devient $4n$, $\sigma(M_{4n}) = \dfrac{\sigma}{\sqrt{4n}} = \dfrac{\sigma}{2\sqrt{n}} = \dfrac{1}{2}\sigma(M_n)$ : l'écart type est divisé par $2$ et non par $4$, la proposition B est fausse.

**Étape 2 — Vérifier les propositions C et D.**
Si la taille devient $9n$, $V(M_{9n}) = \dfrac{\sigma^2}{9n} = \dfrac{1}{9}V(M_n)$ : la proposition C est vraie. Enfin, pour $n \ge 1$, $V(M_n) = \dfrac{\sigma^2}{n} \le \sigma^2 = V(X_1)$ : la proposition D est vraie.

**Étape 3 — Interpréter.**
La variance diminue quand $n$ augmente, sans jamais dépasser celle d'un seul $X_i$.

> **Conclusion.** La proposition A est vraie, la proposition B est fausse, la proposition C est vraie et la proposition D est vraie.`,
    r`**Étape 1 — Étudier un seul tirage.**
Soit $X$ le numéro obtenu en un tirage. Chaque numéro a la probabilité $\dfrac{1}{4}$, donc
$$E(X) = \frac{1+2+3+4}{4} = 2{,}5, \qquad E(X^2) = \frac{1+4+9+16}{4} = 7{,}5.$$

**Étape 2 — Calculer la variance d'un tirage.**
La formule $V(X) = E(X^2) - E(X)^2$ donne
$$V(X) = 7{,}5 - 2{,}5^2 = 7{,}5 - 6{,}25 = 1{,}25 = \frac{5}{4}.$$

**Étape 3 — Passer à la moyenne $M_{20}$.**
Comme $n = 20$, $V(M_{20}) = \dfrac{5/4}{20} = \dfrac{5}{80} = \dfrac{1}{16}$, donc
$$\sigma(M_{20}) = \sqrt{\frac{1}{16}} = \frac{1}{4} = 0{,}25.$$

> **Conclusion.** L'écart type de la moyenne des $20$ tirages est $\sigma(M_{20}) = \boxed{0{,}25}$.`,
    r`**Étape 1 — Calculer l'écart type de chaque $X_i$.**
La variance vaut $9x^2$ avec $x > 0$, donc l'écart type est
$$\sigma = \sqrt{9x^2} = 3x$$
(car $x > 0$, on a $\sqrt{x^2} = x$).

**Étape 2 — Appliquer la formule de l'écart type de la moyenne.**
Pour $n = 25$,
$$\sigma(M_{25}) = \frac{\sigma}{\sqrt{25}} = \frac{3x}{5}.$$

**Étape 3 — Vérifier par la variance.**
$V(M_{25}) = \dfrac{9x^2}{25}$, donc $\sigma(M_{25}) = \sqrt{\dfrac{9x^2}{25}} = \dfrac{3x}{5}$. Pour $x = 5$ : $V(M_{25}) = \dfrac{225}{25} = 9$, d'écart type $3 = \dfrac{3\times5}{5}$.

> **Conclusion.** On obtient $\sigma(M_{25}) = \boxed{\dfrac{3x}{5}}$, soit [code]3*x/5[/code].`,
    r`**Étape 1 — Trouver $n_0$.**
On a $\sigma = \sqrt{25} = 5$ et $\sigma(M_n) = \dfrac{5}{\sqrt{n}}$. La condition $\sigma(M_n) \le 1$ équivaut à $\sqrt{n} \ge 5$, donc $n \ge 25$ : le plus petit entier est $n_0 = 25$.

**Étape 2 — Trouver $n_1$.**
La condition $\sigma(M_n) \le 0{,}5$ équivaut à $\dfrac{5}{\sqrt{n}} \le \dfrac{1}{2}$, soit $\sqrt{n} \ge 10$, donc $n \ge 100$ et $n_1 = 100$.

**Étape 3 — Calculer le rapport et écarter les distracteurs.**
Ainsi $\dfrac{n_1}{n_0} = \dfrac{100}{25} = 4$, proposition B. La proposition A ($2$) oublierait que diviser l'écart type par $2$ demande de multiplier $n$ par $4$ ; les propositions C ($8$) et D ($16$) ne correspondent à aucun calcul correct.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Calculer la variance de $M_{420}$.**
Pour un lancer, $\sigma^2 = \dfrac{35}{12}$. Avec $n = 420$,
$$V(M_{420}) = \frac{\sigma^2}{n} = \frac{35}{12 \times 420} = \frac{35}{5040} = \frac{1}{144},$$
car $5040 = 35 \times 144$.

**Étape 2 — Prendre la racine carrée.**
$$\sigma(M_{420}) = \sqrt{\frac{1}{144}} = \frac{1}{12}.$$
C'est bien la valeur proposée en A.

**Étape 3 — Écarter les autres propositions.**
La proposition B ($\dfrac{1}{144}$) est la variance $V(M_{420})$, on a oublié la racine carrée. La proposition C ($\dfrac{\sqrt{105}}{6}$) est l'écart type d'un seul lancer, $\sqrt{\dfrac{35}{12}}$, on a oublié de diviser par $\sqrt{420}$. La proposition D ($\dfrac{\sqrt{105}}{2520}$) divise par $420$ au lieu de $\sqrt{420}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{12}$ ».`,
    r`**Étape 1 — Exprimer l'écart type de $M_n$.**
La variance de chaque $X_i$ vaut $144$, donc son écart type est $\sigma = \sqrt{144} = 12$. Ainsi
$$\sigma(M_n) = \frac{\sigma}{\sqrt{n}} = \frac{12}{\sqrt{n}}.$$

**Étape 2 — Résoudre l'inégalité.**
On veut $\dfrac{12}{\sqrt{n}} \le 0{,}25$, c'est-à-dire $\sqrt{n} \ge \dfrac{12}{0{,}25} = 48$. Comme $n > 0$, cela équivaut à $n \ge 48^2 = 2304$.

**Étape 3 — Vérifier.**
Pour $n = 2304$, $\sigma(M_{2304}) = \dfrac{12}{48} = 0{,}25$, donc l'inégalité est bien vérifiée. Pour $n = 2303$, on a $\sqrt{2303} < 48$ et $\sigma(M_{2303}) > 0{,}25$. La plus petite valeur entière est donc $2304$.

> **Conclusion.** La plus petite taille d'échantillon qui convient est $n = \boxed{2304}$, soit la réponse « 2304 ».`,
  ],
  "tle-sommes-va-echantillon-s3": [
    r`**Étape 1 — Modéliser la fréquence observée.**
Pour chaque répétition, $X_i$ est l'indicatrice de $A$ : elle vaut $1$ si $A$ est réalisé et $0$ sinon. Les répétitions étant indépendantes, les $X_i$ forment un échantillon de variables de Bernoulli de paramètre $p = 0{,}35$, et $F_n = \frac{S_n}{n}$ avec $S_n = X_1 + \cdots + X_n$.

**Étape 2 — Appliquer la formule du cours.**
La fréquence observée est centrée sur la probabilité $p$ :
$$E(F_n) = p = 0{,}35.$$
Cette espérance ne dépend pas de la taille $n$ de l'échantillon.

**Étape 3 — Écarter les distracteurs.**
La proposition A vaut $n\,p = E(S_n)$, l'espérance du nombre de réalisations. La proposition B divise $p$ par $n$. La proposition D vaut $1 - p = 0{,}65$, la probabilité de non-réalisation de $A$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}35$ ».`,
    r`**Étape 1 — Calculer la variance de la fréquence.**
Pour une répétition, la probabilité de $A$ est $p = 0{,}36$, donc $p(1-p) = 0{,}36 \times 0{,}64 = 0{,}2304$. Avec $n = 100$ répétitions indépendantes :
$$V(F_{100}) = \frac{p(1-p)}{n} = \frac{0{,}2304}{100} = 0{,}002304.$$

**Étape 2 — Prendre la racine carrée.**
L'écart type est la racine carrée de la variance :
$$\sigma(F_{100}) = \sqrt{0{,}002304} = 0{,}048,$$
car $0{,}048^2 = 0{,}002304$.

**Étape 3 — Interpréter le résultat.**
La fréquence observée sur $100$ essais est centrée sur $p = 0{,}36$ avec un écart type de $0{,}048$, soit environ $4{,}8$ points de pourcentage autour de $p$.

> **Conclusion.** On obtient $\sigma(F_{100}) = \boxed{0{,}048}$.`,
    r`**Étape 1 — Écrire la formule de l'écart type.**
Pour $n$ répétitions indépendantes d'une expérience où $A$ a pour probabilité $p$, on a :
$$\sigma(F_n) = \sqrt{\frac{p(1-p)}{n}}.$$

**Étape 2 — Remplacer $n$ par $100n$.**
Après multiplication de la taille par $100$, le nouvel écart type vaut :
$$\sigma(F_{100n}) = \sqrt{\frac{p(1-p)}{100n}} = \frac{1}{\sqrt{100}}\sqrt{\frac{p(1-p)}{n}} = \frac{1}{10}\,\sigma(F_n).$$
L'écart type est donc divisé par $10$, et non par $100$.

**Étape 3 — Vérifier sur un exemple.**
Pour $p = 0{,}2$ et $n = 9$, $\sigma(F_9) = \frac{0{,}4}{3}$ ; pour $900$ essais, $\sigma(F_{900}) = \frac{0{,}4}{30} = \frac{1}{10}\,\sigma(F_9)$.

> **Conclusion.** L'écart type est divisé par « 10 ».`,
    r`**Étape 1 — Calculer $p(1-p)$.**
Avec $p = 0{,}2$, on a $1 - p = 0{,}8$, donc :
$$p(1-p) = 0{,}2 \times 0{,}8 = 0{,}16.$$

**Étape 2 — Appliquer la formule de la variance.**
La fréquence observée $F_n = \frac{S_n}{n}$ vérifie $V(F_n) = \frac{p(1-p)}{n}$. En remplaçant $p(1-p)$ par $0{,}16$ :
$$V(F_n) = \frac{0{,}16}{n}.$$

**Étape 3 — Contrôler sur une valeur de $n$.**
Pour $n = 100$, la formule donne $V(F_{100}) = 0{,}0016$, donc $\sigma(F_{100}) = 0{,}04$. C'est cohérent avec $\sigma(F_{100}) = \sqrt{\frac{0{,}2 \times 0{,}8}{100}} = \frac{0{,}4}{10} = 0{,}04$.

> **Conclusion.** On obtient $V(F_n) = \boxed{\dfrac{0{,}16}{n}}$, soit [code]0.16/n[/code].`,
    r`**Étape 1 — Reconnaître la somme de Bernoulli.**
Chaque réalisation de $A$ est une variable de Bernoulli de paramètre $p = 0{,}3$ : son espérance vaut $E(X_1) = p = 0{,}3$. Le nombre total de réalisations sur $60$ répétitions indépendantes est la somme $S_{60} = X_1 + \cdots + X_{60}$.

**Étape 2 — Utiliser l'espérance d'une somme.**
Par linéarité de l'espérance, $E(S_n) = n\,E(X_1) = n\,p$. Ici :
$$E(S_{60}) = 60 \times 0{,}3 = 18.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A est $E(X_1) = p$, l'espérance d'une seule indicatrice. La proposition C est $\frac{p}{n}$, et la proposition D est le produit $0{,}3 \times 0{,}6$, sans justification. Seule la proposition B donne $n\,p$.

> **Conclusion.** La bonne réponse est la proposition B : « $18$ ».`,
    r`**Étape 1 — Déterminer l'espérance de $X_1$.**
Soit $X_1$ le numéro de la boule tirée au premier tirage. Les quatre numéros sont équiprobables :
$$\mu = E(X_1) = \frac{1 + 2 + 3 + 4}{4} = \frac{10}{4} = 2{,}5.$$

**Étape 2 — Calculer la variance de $X_1$.**
On a $E(X_1^2) = \frac{1^2 + 2^2 + 3^2 + 4^2}{4} = \frac{30}{4} = 7{,}5$, donc :
$$\sigma^2 = V(X_1) = E(X_1^2) - \mu^2 = 7{,}5 - 2{,}5^2 = 7{,}5 - 6{,}25 = 1{,}25.$$

**Étape 3 — Appliquer la formule de la moyenne.**
Les tirages étant effectués avec remise, les variables sont indépendantes et de même loi. Ainsi :
$$V(M_{125}) = \frac{\sigma^2}{125} = \frac{1{,}25}{125} = 0{,}01.$$

> **Conclusion.** On obtient $V(M_{125}) = \boxed{0{,}01}$.`,
    r`**Étape 1 — Identifier la formule à utiliser.**
Pour des variables indépendantes et de même loi, la variance de la moyenne $M_n = \frac{S_n}{n}$ est $V(M_n) = \frac{\sigma^2}{n}$, où $\sigma^2$ est la variance d'une variable $X_1$ (et non son écart type).

**Étape 2 — Calculer $V(M_{25})$.**
Ici $\sigma^2 = 4$ et $n = 25$ :
$$V(M_{25}) = \frac{4}{25} = 0{,}16.$$
On peut vérifier que $\sigma(M_{25}) = \frac{\sqrt{4}}{\sqrt{25}} = \frac{2}{5} = 0{,}4$.

**Étape 3 — Écarter les distracteurs.**
La proposition A est $V(X_1) = \sigma^2$, pas la variance de la moyenne. La proposition B est $\frac{\sigma^2}{n^2}$, une erreur fréquente où l'on divise deux fois par $n$. La proposition C est $\frac{\sigma^2}{\sqrt{n}}$, qui mélange écart type et variance. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{4}{25}$ ».`,
    r`**Étape 1 — Étudier la somme $S_{36}$.**
Par linéarité de l'espérance, $E(S_{36}) = 36\,\mu = 36 \times 2 = 72$ : la proposition A est vraie. Pour la variance, l'indépendance permet d'additionner : $V(S_{36}) = 36\,\sigma^2 = 36 \times 9 = 324$. La proposition B, qui donne $9$, est fausse.

**Étape 2 — Étudier la moyenne $M_{36}$.**
On sait que $V(M_n) = \frac{\sigma^2}{n}$, donc $V(M_{36}) = \frac{9}{36} = \frac{1}{4}$ : la proposition D est vraie. L'écart type vaut $\sigma(M_{36}) = \sqrt{\frac{1}{4}} = \frac{1}{2}$ (ou $\frac{\sigma}{\sqrt{n}} = \frac{3}{6}$) : la proposition C est vraie.

**Étape 3 — Conclure.**
La proposition B est la seule fausse : elle confond $\sigma^2 = 9$ avec $V(S_{36}) = 324$.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Trouver la loi de chaque tirage.**
Notons $X_1$ le premier nombre tiré. Les cinq valeurs $1$, $2$, $3$, $4$, $5$ sont équiprobables, donc :
$$\mu = E(X_1) = \frac{1+2+3+4+5}{5} = 3.$$

**Étape 2 — Calculer la variance de $X_1$.**
On a $E(X_1^2) = \frac{1^2+2^2+3^2+4^2+5^2}{5} = \frac{55}{5} = 11$, d'où :
$$\sigma^2 = V(X_1) = 11 - 3^2 = 2.$$

**Étape 3 — Écart type de la somme.**
Les tirages étant indépendants, $V(S_{50}) = 50\,\sigma^2 = 50 \times 2 = 100$ (on additionne les variances, pas les écarts types). Ainsi :
$$\sigma(S_{50}) = \sqrt{100} = 10.$$

> **Conclusion.** On obtient $\sigma(S_{50}) = \boxed{10}$.`,
    r`**Étape 1 — Écrire l'écart type en fonction de la taille.**
Pour une probabilité $p$ fixée, l'écart type de la fréquence observée sur $n$ essais indépendants est :
$$\sigma(F_n) = \sqrt{\frac{p(1-p)}{n}} = \frac{\sqrt{p(1-p)}}{\sqrt{n}}.$$

**Étape 2 — Traduire la condition.**
Si la taille devient $kn$, alors :
$$\sigma(F_{kn}) = \frac{\sqrt{p(1-p)}}{\sqrt{k}\,\sqrt{n}} = \frac{\sigma(F_n)}{\sqrt{k}}.$$
Pour que l'écart type soit divisé par $5$, il faut donc $\sqrt{k} = 5$, c'est-à-dire $k = 25$.

**Étape 3 — Vérifier.**
En multipliant $n$ par $25$, on divise bien $\sigma(F_n)$ par $\sqrt{25} = 5$ : la variance, elle, est divisée par $25$.

> **Conclusion.** Il faut multiplier la taille $n$ par « 25 ».`,
    r`**Étape 1 — Exprimer la variance de $F_n$.**
Avec $p = 0{,}25$, on a $p(1-p) = 0{,}25 \times 0{,}75 = 0{,}1875$. Donc :
$$V(F_n) = \frac{0{,}1875}{n} \qquad\text{et}\qquad \sigma(F_n) = \sqrt{\frac{0{,}1875}{n}}.$$

**Étape 2 — Résoudre l'inégalité.**
Comme les deux membres sont positifs, $\sigma(F_n) \le 0{,}01$ équivaut à :
$$\frac{0{,}1875}{n} \le 0{,}01^2 = 0{,}0001, \qquad\text{soit}\qquad n \ge \frac{0{,}1875}{0{,}0001} = 1875.$$

**Étape 3 — Vérifier la minimalité.**
Pour $n = 1875$, $V(F_{1875}) = 0{,}0001$ et $\sigma(F_{1875}) = 0{,}01$. Pour $n = 1874$, le quotient $0{,}1875/1874$ est strictement supérieur à $0{,}0001$, donc l'inégalité échoue. La plus petite valeur est bien $1875$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{1875}$.`,
    r`**Étape 1 — Rappeler la formule.**
La fréquence observée $F_n$ vérifie :
$$\sigma(F_n) = \sqrt{\frac{p(1-p)}{n}}.$$

**Étape 2 — Remplacer $n$ par $4n$.**
$$\sigma(F_{4n}) = \sqrt{\frac{p(1-p)}{4n}} = \frac{1}{\sqrt{4}}\sqrt{\frac{p(1-p)}{n}} = \frac{1}{2}\,\sigma(F_n).$$
L'écart type est donc divisé par $2$ lorsque la taille est multipliée par $4$.

**Étape 3 — Écarter les distracteurs.**
La proposition B divise par $4$ : c'est la variance qui est divisée par $4$, pas l'écart type. La proposition C divise par $16 = 4^2$, et la proposition D multiplie l'écart type par $4$ alors que la dispersion diminue quand $n$ augmente. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\sigma(F_n)$ est divisé par $2$ ».`,
    r`**Étape 1 — Calculer l'écart type de $X_1$.**
La variance d'une variable $X_1$ est $\sigma^2 = 4$, donc son écart type est $\sigma = \sqrt{4} = 2$.

**Étape 2 — Appliquer la formule de la moyenne.**
Pour des variables indépendantes et de même loi :
$$V(M_n) = \frac{\sigma^2}{n} = \frac{4}{n}, \qquad\text{donc}\qquad \sigma(M_n) = \sqrt{\frac{4}{n}} = \frac{2}{\sqrt{n}}.$$
On peut aussi écrire directement $\sigma(M_n) = \frac{\sigma}{\sqrt{n}} = \frac{2}{\sqrt{n}}$.

**Étape 3 — Contrôler pour $n = 16$.**
La formule donne $\sigma(M_{16}) = \frac{2}{\sqrt{16}} = \frac{2}{4} = \frac{1}{2}$. Avec la formule directe $\frac{\sigma}{\sqrt{n}}$, on retrouve $\frac{2}{4} = \frac{1}{2}$ : le résultat est cohérent.

> **Conclusion.** On obtient $\sigma(M_n) = \boxed{\frac{2}{\sqrt{n}}}$, soit [code]2/sqrt(n)[/code].`,
    r`**Étape 1 — Calculer la variance d'un lancer.**
Soit $X$ le résultat d'un lancer. On a $\mu = E(X) = \frac{1+2+3+4+5+6}{6} = \frac{7}{2}$ et :
$$E(X^2) = \frac{1+4+9+16+25+36}{6} = \frac{91}{6}, \qquad \sigma^2 = \frac{91}{6} - \left(\frac{7}{2}\right)^2 = \frac{35}{12}.$$

**Étape 2 — Écrire l'écart type de la moyenne.**
Les lancers sont indépendants et de même loi :
$$\sigma(M_n) = \frac{\sigma}{\sqrt{n}} = \sqrt{\frac{35}{12n}}.$$
En élevant au carré, $\sigma(M_n) \le 0{,}1$ équivaut à $\frac{35}{12n} \le 0{,}01$, soit $n \ge \frac{35}{0{,}12} \approx 291{,}67$.

**Étape 3 — Déterminer l'entier minimal.**
Comme $n$ est entier, $n \ge 292$. Pour $n = 292$, $\frac{35}{3504} \approx 0{,}00999 \le 0{,}01$ ; pour $n = 291$, $\frac{35}{3492} \approx 0{,}01002 > 0{,}01$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{292}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$S_n = X_1 + \cdots + X_n$, où chaque $X_i$ est l'indicatrice de $A$ de paramètre $p$. Donc $S_n$ compte les réalisations de $A$ et, par linéarité, $E(S_n) = n\,p$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
$V(F_n) = \frac{p(1-p)}{n}$ et $\sigma(F_n) = \sqrt{\frac{p(1-p)}{n}}$. En remplaçant $n$ par $4n$ :
$$V(F_{4n}) = \frac{p(1-p)}{4n} = \frac{1}{4}V(F_n), \qquad \sigma(F_{4n}) = \frac{1}{2}\sigma(F_n).$$
La variance est divisée par $4$ (C fausse) et l'écart type par $2$ (B vraie).

**Étape 3 — Vérifier la proposition D.**
$S_n$ est un entier compris entre $0$ et $n$, donc $F_n = \frac{S_n}{n}$ vérifie $0 \le F_n \le 1$ : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Étudier les indicatrices.**
Pour chaque tirage $i$, $Y_i$ est l'indicatrice « la boule est rouge ». Chaque tirage a marginalement la probabilité $p$, donc $E(Y_i) = p$ et $E(S_n) = n\,p$. Mais sans remise, les tirages ne sont pas indépendants : un tirage modifie l'urne pour les suivants.

**Étape 2 — Justifier l'échec de la formule.**
La propriété $V(Y_1 + \cdots + Y_n) = V(Y_1) + \cdots + V(Y_n)$ exige l'indépendance. Ici elle échoue, donc $V(S_n) \ne n\,p(1-p)$.

**Étape 3 — Écarter les distracteurs.**
A est fausse : les tirages ne sont pas indépendants. C est fausse : l'espérance ne fixe pas la variance d'une somme. D est fausse : $p(1-p)$ est la variance d'une indicatrice, pas $p^2$.

> **Conclusion.** La bonne réponse est la proposition B : « Sans remise, les tirages ne sont pas indépendants : la variance de la somme n'est pas la somme des variances. »`,
    r`**Étape 1 — Calculer l'espérance et la variance d'un lancer.**
Soit $X$ le résultat d'un lancer. Les six faces sont équiprobables : $\mu = \frac{1+2+3+4+5+6}{6} = \frac{7}{2}$. $E(X^2) = \frac{91}{6}$, donc :
$$\sigma^2 = V(X) = \frac{91}{6} - \left(\frac{7}{2}\right)^2 = \frac{91}{6} - \frac{49}{4} = \frac{35}{12}.$$

**Étape 2 — Vérifier les propositions A et B.**
Pour la somme : $E(S_{12}) = 12 \times \frac{7}{2} = 42$ (A vraie) et $V(S_{12}) = 12 \times \frac{35}{12} = 35$ (B vraie).

**Étape 3 — Vérifier les propositions C et D.**
Pour la moyenne : $V(M_{12}) = \frac{\sigma^2}{12} = \frac{35}{144}$, et non $\frac{35}{12}$ : D est fausse. L'écart type vaut $\sigma(M_{12}) = \sqrt{\frac{35}{144}} = \frac{\sqrt{35}}{12}$ : C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer la variance de la somme.**
Les variables $X_i$ sont indépendantes et ont toutes pour variance $\sigma^2 = 5$. Les variances s'additionnent :
$$V(S_n) = V(X_1) + \cdots + V(X_n) = n\,\sigma^2 = 5n.$$

**Étape 2 — Passer à l'écart type.**
L'écart type est la racine carrée de la variance :
$$\sigma(S_n) = \sqrt{V(S_n)} = \sqrt{5n}.$$
On retrouve aussi la formule $\sigma(S_n) = \sqrt{n}\,\sigma = \sqrt{n}\,\sqrt{5} = \sqrt{5n}$.

**Étape 3 — Contrôler pour $n = 20$.**
La formule donne $\sigma(S_{20}) = \sqrt{5 \times 20} = \sqrt{100} = 10$. Par l'autre écriture, $\sqrt{20} \times \sqrt{5} = \sqrt{100} = 10$ : le résultat est cohérent. Attention, on n'additionne pas les écarts types.

> **Conclusion.** On obtient $\sigma(S_n) = \boxed{\sqrt{5n}}$, soit [code]sqrt(5*n)[/code].`,
    r`**Étape 1 — Identifier le paramètre $p$.**
L'urne contient $5$ boules rouges sur $20$, donc $p = \frac{5}{20} = \frac{1}{4}$. Ainsi $p(1-p) = \frac{1}{4} \times \frac{3}{4} = \frac{3}{16}$. Les tirages sont indépendants (avec remise).

**Étape 2 — Écarter les propositions B, C et D.**
On a $E(S_{80}) = 80 \times \frac{1}{4} = 20 \ne \frac{1}{4}$ : D est fausse. De plus $V(S_{80}) = 80 \times \frac{3}{16} = 15 \ne \frac{3}{16}$ : B est fausse. Enfin $V(F_{80}) = \frac{p(1-p)}{80} = \frac{3}{16 \times 80} = \frac{3}{1280}$, et non $\frac{3}{16}$ : C est fausse.

**Étape 3 — Vérifier la proposition A.**
On a $\sigma(F_{80}) = \sqrt{\frac{3}{1280}}$. Or $\frac{3}{1280} = \frac{15}{6400} = \left(\frac{\sqrt{15}}{80}\right)^2$, donc $\sigma(F_{80}) = \frac{\sqrt{15}}{80}$ : A est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $\sigma(F_{80}) = \dfrac{\sqrt{15}}{80}$ ».`,
    r`**Étape 1 — Variance de la moyenne $M_n$.**
Les variables $X_i$ sont indépendantes, d'espérance $\mu = 10$ et de variance $\sigma^2 = 9$. Donc $V(M_n) = \frac{\sigma^2}{n} = \frac{9}{n}$, et $E(M_n) = 10$.

**Étape 2 — Centrer la moyenne.**
Soustraire la constante $10$ ne change pas la variance : $V(M_n - 10) = V(M_n) = \frac{9}{n}$.

**Étape 3 — Diviser par $3$.**
Multiplier une variable par $\frac{1}{3}$ multiplie sa variance par $\left(\frac{1}{3}\right)^2 = \frac{1}{9}$. Ainsi :
$$V(T_n) = \left(\frac{1}{3}\right)^2 V(M_n - 10) = \frac{1}{9} \times \frac{9}{n} = \frac{1}{n}.$$
Remarque : $T_n$ est la moyenne centrée réduite, sa variance ne dépend pas de $\sigma^2$.

> **Conclusion.** On obtient $V(T_n) = \boxed{\dfrac{1}{n}}$, soit [code]1/n[/code].`,
  ],
  "tle-sommes-va-methodes-s0": [
    r`**Étape 1 — Identifier la loi de l'indicatrice.**
Les multiples de $3$ sur un dé sont $3$ et $6$, soit $2$ issues sur $6$. Ainsi $p=P(A)=\frac{2}{6}=\frac{1}{3}$. L'indicatrice $I_A$ suit donc la loi de Bernoulli de paramètre $p=\frac{1}{3}$.
**Étape 2 — Appliquer la formule de la variance.**
Pour une variable de Bernoulli de paramètre $p$, $V(I_A)=p(1-p)$. Ici :
$$V(I_A)=\frac{1}{3}\times\left(1-\frac{1}{3}\right)=\frac{1}{3}\times\frac{2}{3}=\frac{2}{9}.$$
**Étape 3 — Écarter les distracteurs.**
$\frac{1}{3}$ est l'espérance $E(I_A)=p$ ; $\frac{2}{3}$ est $1-p$ ; $\frac{1}{9}$ est $p^2$, qui n'est pas la formule de la variance. La proposition D est donc fausse elle aussi.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{2}{9}$ ».`,
    r`**Étape 1 — Reconnaître des variables de Bernoulli.**
Pour chaque question $k$, $I_k$ vaut $1$ en cas de réussite et $0$ sinon : c'est une variable de Bernoulli de paramètre $p=0{,}4$. Donc $E(I_k)=p=0{,}4$.
**Étape 2 — Utiliser la linéarité de l'espérance.**
$X$ est la somme des $25$ indicatrices $I_k$, donc
$$E(X)=\sum_{k=1}^{25} E(I_k)=25\times0{,}4=10.$$
On peut aussi reconnaître $X\sim\mathcal{B}(25\,;\,0{,}4)$ et écrire $E(X)=np=25\times0{,}4=10$.
**Étape 3 — Vérifier.**
La variance vaut $V(X)=25\times0{,}4\times0{,}6=6$ ; l'espérance $10$ est bien comprise entre $0$ et $25$.

> **Conclusion.** En moyenne, l'élève obtient $E(X)=\boxed{10}$ bonnes réponses.`,
    r`**Étape 1 — Identifier les paramètres.**
On reconnaît un schéma de $n=30$ épreuves de Bernoulli indépendantes de paramètre $p=0{,}2$ : $X$ suit la loi binomiale $\mathcal{B}(30\,;\,0{,}2)$.
**Étape 2 — Appliquer la formule $V(X)=np(1-p)$.**
$$V(X)=30\times0{,}2\times(1-0{,}2)=30\times0{,}2\times0{,}8=6\times0{,}8=4{,}8.$$
**Étape 3 — Vérifier.**
L'espérance vaut $E(X)=np=6$ ; la variance $4{,}8$ est bien positive et inférieure à $E(X)$, ce qui est cohérent car $1-p<1$.

> **Conclusion.** La variance de $X$ vaut $V(X)=\boxed{4{,}8}$, soit la réponse « 4,8 ».`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
Les $n$ épreuves sont identiques, indépendantes, de paramètre $p=\frac{1}{4}$ : $X$ suit la loi binomiale $\mathcal{B}\left(n\,;\,\frac{1}{4}\right)$.
**Étape 2 — Calculer la variance.**
$$V(X)=n\,p(1-p)=n\times\frac{1}{4}\times\frac{3}{4}=\frac{3n}{16}.$$
**Étape 3 — Contrôler sur un exemple.**
Pour $n=16$, la formule donne $\frac{3\times16}{16}=3$. Directement : $V(X)=16\times\frac{1}{4}\times\frac{3}{4}=4\times\frac{3}{4}=3$. Les deux calculs concordent.

> **Conclusion.** On obtient $V(X)=\boxed{\frac{3n}{16}}$, soit [code]3*n/16[/code].`,
    r`**Étape 1 — Justifier la loi de $X$.**
Chaque tirage est une épreuve à deux issues : « boule rouge » (succès) de probabilité $p=\frac{3}{10}=0{,}3$, et « boule bleue ». La boule est remise après chaque tirage : les $20$ tirages sont donc identiques et indépendants. Ainsi $X$, nombre de succès, suit la loi binomiale $\mathcal{B}(20\,;\,0{,}3)$.
**Étape 2 — Calculer l'espérance.**
$$E(X)=n\,p=20\times0{,}3=6.$$
**Étape 3 — Écarter les distracteurs.**
B confond rouges et bleues ($p=0{,}7$) ; C donne $V(X)=20\times0{,}3\times0{,}7=4{,}2$ à la place de l'espérance ; D omet que l'on répète $20$ fois l'épreuve. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $X$ suit $\mathcal{B}(20\,;\,0{,}3)$ et $E(X)=6$ ».`,
    r`**Étape 1 — Identifier une loi binomiale.**
À chaque tirage, la probabilité d'obtenir une boule rouge est $p=\frac{1}{3}$. Comme on remet la boule à chaque fois, les $18$ tirages sont indépendants et identiques : $X$ suit la loi binomiale $\mathcal{B}\left(18\,;\,\frac{1}{3}\right)$.
**Étape 2 — Calculer la variance.**
$$V(X)=n\,p(1-p)=18\times\frac{1}{3}\times\frac{2}{3}=6\times\frac{2}{3}=4.$$
**Étape 3 — Vérifier.**
L'espérance vaut $E(X)=18\times\frac{1}{3}=6$, et $V(X)=4$ est bien un nombre positif. On contrôle aussi le calcul directement : $18\times\frac{1}{3}\times\frac{2}{3}=18\times\frac{2}{9}=4$.

> **Conclusion.** La variance vaut $V(X)=\boxed{4}$.`,
    r`**Étape 1 — Reconnaître la situation.**
En notant $I_k$ l'indicatrice du succès à l'épreuve $k$, on a $X=I_1+\cdots+I_n$ où les $I_k$ sont des variables de Bernoulli indépendantes de même paramètre $p$. Les $n$ épreuves sont identiques et indépendantes : $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. La proposition A est vraie.
**Étape 2 — Retrouver espérance et variance.**
Par linéarité de l'espérance, $E(X)=\sum_{k=1}^n E(I_k)=np$. Pour la variance, l'indépendance permet d'additionner les variances : $V(X)=n\times p(1-p)=np(1-p)$. Donc B est fausse (elle confond $E(X)$ et $V(X)$) et C est vraie.
**Étape 3 — Contrôler l'écart type.**
L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}=\sqrt{np(1-p)}$. La proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Calculer la variance de chaque indicatrice.**
Pour $k$ allant de $1$ à $20$, $I_k$ suit une loi de Bernoulli de paramètre $p$, donc $V(I_k)=p(1-p)$.
**Étape 2 — Additionner les variances.**
Les variables $I_k$ sont indépendantes : la variance d'une somme de variables indépendantes est la somme des variances. Ainsi
$$V(X)=\sum_{k=1}^{20}V(I_k)=20\times p(1-p).$$
**Étape 3 — Contrôler pour une valeur de $p$.**
Pour $p=0{,}5$, la formule donne $20\times0{,}5\times0{,}5=5$. Or $X\sim\mathcal{B}(20\,;\,0{,}5)$ et $V(X)=np(1-p)=20\times0{,}5\times0{,}5=5$. C'est cohérent.

> **Conclusion.** On obtient $V(X)=\boxed{20p(1-p)}$, soit [code]20*p*(1-p)[/code].`,
    r`**Étape 1 — Modéliser la situation.**
Pour chaque pièce prélevée, l'épreuve a deux issues : « défectueuse » (succès) de probabilité $p=0{,}05$ et « conforme ». Les $40$ pièces sont indépendantes et suivent la même épreuve de Bernoulli : $X$ suit donc la loi binomiale $\mathcal{B}(40\,;\,0{,}05)$. La proposition A est fausse : le paramètre est la probabilité d'être défectueuse, pas celle d'être conforme.
**Étape 2 — Calculer l'espérance et la variance.**
$$E(X)=np=40\times0{,}05=2,\qquad V(X)=np(1-p)=40\times0{,}05\times0{,}95=1{,}9.$$
Ainsi B est fausse (elle donne $p$ au lieu de $E(X)$), C est fausse (elle donne $E(X)$ à la place de $V(X)$) et D est vraie.
**Étape 3 — Vérifier.**
On contrôle $V(X)=E(X)\times(1-p)=2\times0{,}95=1{,}9$ : le résultat est cohérent.

> **Conclusion.** La bonne réponse est la proposition D : « $E(X)=2$ et $V(X)=1{,}9$ ».`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$ avec $n=50$ et $p=0{,}2$ :
$$V(X)=np(1-p)=50\times0{,}2\times0{,}8=10\times0{,}8=8.$$
**Étape 2 — Prendre la racine carrée.**
L'écart type est $\sigma(X)=\sqrt{V(X)}=\sqrt{8}=2\sqrt{2}$.
**Étape 3 — Donner l'arrondi demandé.**
On a $\sqrt{8}\approx2{,}828427$, donc $\sigma(X)\approx2{,}83$ au centième (la troisième décimale est $8$, donc on arrondit au centième supérieur).

> **Conclusion.** L'écart type vaut $\sigma(X)\approx\boxed{2{,}83}$.`,
    r`**Étape 1 — Justifier la loi de $X$.**
Pour chaque question, la probabilité de bonne réponse est $p=\frac{1}{5}=0{,}2$. Les $10$ réponses sont données au hasard et de façon indépendante : les épreuves sont identiques et indépendantes. Donc $X$ suit la loi binomiale $\mathcal{B}(10\,;\,0{,}2)$ : la proposition A est vraie.
**Étape 2 — Calculer l'espérance.**
$$E(X)=np=10\times0{,}2=2.$$
La proposition B est vraie.
**Étape 3 — Calculer variance et écart type.**
$$V(X)=np(1-p)=10\times0{,}2\times0{,}8=1{,}6.$$
La proposition C est vraie. L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{1{,}6}\approx1{,}26$, et non $1{,}6$ : la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Reconnaître un schéma de Bernoulli.**
Chaque épreuve est une expérience de Bernoulli de paramètre $x$, et les $15$ épreuves sont identiques et indépendantes. Ainsi $X$ suit la loi binomiale $\mathcal{B}(15\,;\,x)$.
**Étape 2 — Écrire la variance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $V(X)=np(1-p)$. Ici $n=15$ et $p=x$ :
$$V(X)=15\times x\times(1-x).$$
**Étape 3 — Contrôler.**
Pour $x=\frac{1}{3}$, la formule donne $15\times\frac{1}{3}\times\frac{2}{3}=5\times\frac{2}{3}=\frac{10}{3}$. Directement, $V(X)=15\times\frac{1}{3}\times\left(1-\frac{1}{3}\right)=\frac{10}{3}$. Pour $x=\frac{1}{2}$, on obtient $15\times\frac{1}{4}=3{,}75$. C'est cohérent.

> **Conclusion.** On obtient $V(X)=\boxed{15x(1-x)}$, soit [code]15*x*(1-x)[/code].`,
    r`**Étape 1 — Décrire les tirages.**
On peut voir le tirage simultané de $3$ boules comme $3$ tirages successifs sans remise. Pour le premier tirage, la probabilité d'obtenir une boule rouge est $\frac{2}{10}=0{,}2$. Mais si la première boule tirée est rouge, il ne reste que $1$ rouge sur $9$ boules : la probabilité conditionnelle devient $\frac{1}{9}\ne0{,}2$. Les tirages ne sont donc pas indépendants.
**Étape 2 — Conclure sur l'écriture en somme.**
Certes $X=I_1+I_2+I_3$ où $I_k$ indique que la $k$-ième boule tirée est rouge, mais ces indicatrices ne sont pas indépendantes et n'ont pas toutes pour paramètre $0{,}2$. On ne peut donc pas écrire $X$ comme une somme de variables de Bernoulli indépendantes de paramètre $0{,}2$ : $X$ ne suit pas la loi binomiale $\mathcal{B}(3\,;\,0{,}2)$.
**Étape 3 — Écarter les distracteurs.**
A et C supposent à tort l'indépendance ou l'égalité des paramètres ; D est faux car $X$ peut valoir $0$, $1$ ou $2$ (il n'y a que $2$ boules rouges dans l'urne).

> **Conclusion.** La bonne réponse est la proposition B : « Non, car les trois tirages ne sont pas indépendants : $X$ ne suit pas une loi binomiale. »`,
    r`**Étape 1 — Écrire le système.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $E(X)=np$ et $V(X)=np(1-p)$. Les données donnent donc
$$np=12\qquad\text{et}\qquad np(1-p)=9.$$
**Étape 2 — Résoudre en divisant les deux égalités.**
Comme $np=12\ne0$, on divise la seconde égalité par la première :
$$\frac{np(1-p)}{np}=1-p=\frac{9}{12}=\frac{3}{4}.$$
Donc $p=1-\frac{3}{4}=\frac{1}{4}=0{,}25$.
**Étape 3 — Retrouver $n$ et vérifier.**
L'égalité $np=12$ donne $n=12\times4=48$. Alors $V(X)=48\times\frac{1}{4}\times\frac{3}{4}=48\times\frac{3}{16}=9$ : les données sont bien vérifiées.

> **Conclusion.** La probabilité vaut $p=\boxed{0{,}25}$.`,
    r`**Étape 1 — Calculer l'espérance.**
Chaque indicatrice $I_k$ a pour espérance $E(I_k)=x$. Par linéarité de l'espérance,
$$E(X)=10x.$$
**Étape 2 — Calculer la variance.**
Les indicatrices sont indépendantes et de même paramètre $x$, donc $X$ suit la loi binomiale $\mathcal{B}(10\,;\,x)$ et
$$V(X)=10x(1-x)=10x-10x^2.$$
**Étape 3 — Former la différence.**
$$V(X)-E(X)=(10x-10x^2)-10x=-10x^2.$$
On pouvait aussi écrire $V(X)-E(X)=np(1-p)-np=-np^2$ avec $n=10$ et $p=x$, ce qui redonne $-10x^2$. Pour $x=0{,}1$, on obtient $V(X)=0{,}9$ et $E(X)=1$, donc $V(X)-E(X)=-0{,}1=-10\times0{,}1^2$.

> **Conclusion.** On obtient $V(X)-E(X)=\boxed{-10x^2}$, soit [code]-10*x^2[/code].`,
    r`**Étape 1 — Analyser les situations A et C.**
En A, chaque lancer est une épreuve de Bernoulli de paramètre $\frac{1}{6}$ (obtenir $6$ ou non), et les $20$ lancers sont indépendants et identiques : $X$ est la somme de $20$ indicatrices de Bernoulli indépendantes de paramètre $\frac{1}{6}$. A convient. En C, chaque lancer est une épreuve de Bernoulli de paramètre $0{,}7$ ; les $15$ lancers sont indépendants et identiques : C convient aussi.
**Étape 2 — Analyser les situations B et D.**
En B, les $5$ cartes sont tirées sans remise : la probabilité d'obtenir un as au deuxième tirage dépend du résultat du premier, donc les indicatrices ne sont pas indépendantes. B ne convient pas. En D, chaque jour est une épreuve de Bernoulli de paramètre $0{,}3$ et les jours sont indépendants : $X$ est la somme de $10$ indicatrices indépendantes de paramètre $0{,}3$. D convient.
**Étape 3 — Conclure.**
Les situations A, C et D donnent bien une somme de variables de Bernoulli indépendantes de même paramètre ; seule B ne le permet pas.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Stratégie 1 : identifier la loi de $X_1$.**
À chaque question, la probabilité de bonne réponse est $p_1=\frac{1}{4}$, les $12$ choix étant indépendants : $X_1$ suit la loi binomiale $\mathcal{B}\left(12\,;\,\frac{1}{4}\right)$. Ainsi
$$E(X_1)=12\times\frac{1}{4}=3,\qquad V(X_1)=12\times\frac{1}{4}\times\frac{3}{4}=\frac{9}{4}=2{,}25.$$
**Étape 2 — Stratégie 2 : identifier la loi de $X_2$.**
Après élimination d'une réponse fausse, il reste $3$ réponses dont une seule est correcte : la probabilité de succès est $p_2=\frac{1}{3}$. Donc $X_2$ suit $\mathcal{B}\left(12\,;\,\frac{1}{3}\right)$ et
$$E(X_2)=12\times\frac{1}{3}=4,\qquad V(X_2)=12\times\frac{1}{3}\times\frac{2}{3}=\frac{8}{3}\approx2{,}67.$$
**Étape 3 — Comparer.**
$E(X_1)=3<E(X_2)=4$ : l'espérance augmente de $1$. De plus $V(X_2)=\frac{8}{3}>2{,}25=V(X_1)$ : la variance augmente aussi, elle n'est pas divisée par $2$. Seule la proposition B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « L'espérance augmente et la variance augmente. »`,
    r`**Étape 1 — Écrire la variance en fonction de $p$.**
Les $100$ lancers sont indépendants et identiques, de probabilité de succès $p$ : $X$ suit la loi binomiale $\mathcal{B}(100\,;\,p)$. Donc
$$V(X)=100\,p(1-p).$$
**Étape 2 — Résoudre l'équation.**
La condition $V(X)=21$ donne $100p(1-p)=21$, soit $p-p^2=0{,}21$, ou encore
$$p^2-p+0{,}21=0.$$
Le discriminant est $\Delta=(-1)^2-4\times1\times0{,}21=1-0{,}84=0{,}16$, de racine carrée $0{,}4$. Les solutions sont
$$p_1=\frac{1-0{,}4}{2}=0{,}3\qquad\text{et}\qquad p_2=\frac{1+0{,}4}{2}=0{,}7.$$
**Étape 3 — Choisir la solution compatible.**
Comme $p<0{,}5$, on retient $p=0{,}3$. Vérification : $100\times0{,}3\times0{,}7=21$.

> **Conclusion.** La probabilité vaut $p=\boxed{0{,}3}$, soit la réponse « 0,3 ».`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
Les $50$ parties sont indépendantes et identiques ; à chaque partie, la probabilité de gain est $0{,}1$. Donc $X$ suit la loi binomiale $\mathcal{B}(50\,;\,0{,}1)$.
**Étape 2 — Calculer l'espérance et la variance de $X$.**
$$E(X)=50\times0{,}1=5,\qquad V(X)=50\times0{,}1\times0{,}9=4{,}5.$$
**Étape 3 — Passer au gain $G=2X$.**
L'espérance est linéaire : $E(G)=2E(X)=10$. Pour la variance, multiplier par $2$ multiplie la variance par $2^2=4$ : $V(G)=4V(X)=4\times4{,}5=18$. L'écart type vaut $\sigma(G)=\sqrt{18}\approx4{,}24$.
**Étape 4 — Écarter les distracteurs.**
B oublie le carré dans $V(G)=2^2V(X)$ et écrit $2V(X)=9$ ; C confond $G$ et $X$ ; D double à tort l'espérance de $X$ et multiplie la variance par $8$.

> **Conclusion.** La bonne réponse est la proposition A : « $E(G)=10$ et $V(G)=18$, donc $\sigma(G)\approx4{,}24$. »`,
    r`**Étape 1 — Exprimer la variance en fonction de $n$.**
Chaque lancer est une épreuve de Bernoulli de paramètre $p=\frac{1}{6}$ (obtenir $1$ ou non), et les lancers sont indépendants et identiques : $X$ suit la loi binomiale $\mathcal{B}\left(n\,;\,\frac{1}{6}\right)$. Donc
$$V(X)=n\times\frac{1}{6}\times\frac{5}{6}=\frac{5n}{36}.$$
**Étape 2 — Traduire la condition sur l'écart type.**
L'écart type vaut $\sigma(X)=\sqrt{\dfrac{5n}{36}}=\dfrac{\sqrt{5n}}{6}$. La condition $\sigma(X)\ge3$ équivaut à
$$\frac{\sqrt{5n}}{6}\ge3\iff\sqrt{5n}\ge18\iff5n\ge324\iff n\ge64{,}8.$$
**Étape 3 — Déterminer le plus petit entier et vérifier.**
Le plus petit entier $n$ vérifiant $n\ge64{,}8$ est $n=65$. Vérification : pour $n=65$, $V(X)=\frac{325}{36}\approx9{,}028$ et $\sigma(X)\approx3{,}005\ge3$ ; pour $n=64$, $V(X)=\frac{320}{36}\approx8{,}889$ et $\sigma(X)\approx2{,}981<3$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{65}$.`,
  ],
  "tle-sommes-va-methodes-s1": [
    r`**Étape 1 — Identifier la règle.**
Pour toutes variables aléatoires $X$ et $Y$ définies sur un même univers, la linéarité de l'espérance donne $E(X+Y)=E(X)+E(Y)$, sans aucune condition d'indépendance.

**Étape 2 — Calculer.**
On obtient $E(X+Y)=4+7=11$.

**Étape 3 — Éliminer les autres propositions.**
A ajoute une condition d'indépendance qui n'existe pas ; B donne le produit $4\times 7=28$, qui n'intervient pas dans une somme ; D donne la différence $7-4=3$. La proposition C est donc la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $11$ ».`,
    r`**Étape 1 — Écrire la relation affine.**
Pour tous réels $a$ et $b$, on a $E(aX+b)=aE(X)+b$. Ici $a=4$ et $b=-3$, donc $E(4X-3)=4E(X)-3$.

**Étape 2 — Remplacer l'espérance de $X$.**
On sait que $E(X)=2{,}5$, d'où
$$E(4X-3)=4\times 2{,}5-3=10-3=7.$$

**Étape 3 — Vérifier la cohérence.**
Si $X$ prend des valeurs proches de $2{,}5$, alors $4X-3$ prend des valeurs proches de $7$ : le résultat est cohérent avec les valeurs possibles de la variable.

> **Conclusion.** On obtient $E(4X-3)=\boxed{7}$.`,
    r`**Étape 1 — Rappeler la propriété.**
La linéarité de l'espérance affirme que $E(X+Y)=E(X)+E(Y)$ pour toutes variables aléatoires $X$ et $Y$ définies sur le même univers. Cette égalité ne demande aucune hypothèse d'indépendance.

**Étape 2 — Analyser les propositions.**
A est exactement l'énoncé de la propriété : elle est vraie. B ajoute une condition d'indépendance qui n'est pas nécessaire. C remplace la somme par un produit, ce qui n'est pas la règle. D prétend qu'il faut connaître la loi du couple, alors que les espérances de $X$ et de $Y$ suffisent.

**Étape 3 — Conclure.**
Même lorsque $X$ et $Y$ ne sont pas indépendantes, on a bien $E(X+Y)=E(X)+E(Y)$.

> **Conclusion.** La bonne réponse est la proposition A : « Elle vaut toujours $E(X)+E(Y)$, même sans indépendance. »`,
    r`**Étape 1 — Reconnaître une indicatrice.**
L'urne contient $12+8=20$ boules. La variable $I$ vaut $1$ si la boule est rouge et $0$ sinon : c'est l'indicatrice de l'événement $A$ « la boule tirée est rouge ».

**Étape 2 — Calculer l'espérance.**
Pour une indicatrice, $E(I)=P(A)$. Ici $P(A)=\frac{12}{20}=0{,}6$, donc $E(I)=0{,}6$.

**Étape 3 — Contrôler.**
$E(I)$ est une moyenne pondérée de $0$ et de $1$ : elle doit être comprise entre $0$ et $1$. La valeur $0{,}6$ est bien dans cet intervalle.

> **Conclusion.** On obtient $E(I)=\boxed{0{,}6}$, et la réponse attendue est « 0,6 ».`,
    r`**Étape 1 — Développer avec la linéarité.**
Pour tous réels $a$, $b$, $c$ et toutes variables aléatoires $X$, $Y$, $Z$, on peut additionner terme à terme les espérances : $E(2X-Y+3Z)=2E(X)-E(Y)+3E(Z)$.

**Étape 2 — Remplacer les valeurs.**
Avec $E(X)=3$, $E(Y)=-1$ et $E(Z)=5$ :
$$E(2X-Y+3Z)=2\times 3-(-1)+3\times 5=6+1+15=22.$$

**Étape 3 — Contrôler le signe.**
Le terme $-Y$ devient $-E(Y)=-(-1)=+1$ : l'erreur classique serait d'écrire $-1$ et de trouver $20$. Le résultat exact est bien $22$.

> **Conclusion.** On obtient $E(2X-Y+3Z)=\boxed{22}$.`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
Pour tous réels $a$, $b$ et toutes variables $X$ et $Y$, on a $E(aX+bY)=aE(X)+bE(Y)$ et $E(X+c)=E(X)+c$. Ainsi $E(2X-Y)=2E(X)-E(Y)$ : la proposition A est vraie.

**Étape 2 — Traiter la constante et la division.**
$E(3-X+2Z)=3-E(X)+2E(Z)$ : la proposition C est vraie. De même, $E\left(\frac{X+Y}{2}\right)=\frac{1}{2}E(X+Y)=\frac{E(X)+E(Y)}{2}$ : la proposition D est vraie.

**Étape 3 — Écarter la proposition B.**
Rien ne permet d'affirmer que $E(XYZ)=E(X)E(Y)E(Z)$ : cette égalité est fausse en général, la linéarité ne concernant que les sommes et les combinaisons affines. La proposition B est donc fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Relier l'indicatrice à la probabilité.**
$I$ vaut $1$ si l'événement $A$ est réalisé et $0$ sinon. Son espérance vaut donc $E(I)=1\times P(A)+0\times P(\bar A)=P(A)$.

**Étape 2 — Calculer.**
Comme $P(A)=0{,}35$, on obtient $E(I)=0{,}35$.

**Étape 3 — Éliminer les autres propositions.**
A confond espérance et valeur minimale ; B suppose $A$ et son contraire équiprobables, ce qui donnerait $P(A)=0{,}5$ et non $0{,}35$ ; C confond espérance et valeur maximale. La proposition D est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $0,35$ ».`,
    r`**Étape 1 — Décomposer la somme.**
Notons $D_1$, $D_2$ et $D_3$ les numéros obtenus par les trois dés. Alors $S=D_1+D_2+D_3$.

**Étape 2 — Calculer l'espérance de chaque dé.**
Un dé équilibré prend les valeurs $1,2,3,4,5,6$ avec la probabilité $\frac{1}{6}$ chacune, donc
$$E(D_i)=\frac{1+2+3+4+5+6}{6}=\frac{21}{6}=3{,}5.$$

**Étape 3 — Additionner les trois espérances.**
Par linéarité, sans se préoccuper de l'indépendance, $E(S)=E(D_1)+E(D_2)+E(D_3)=3\times 3{,}5=10{,}5$. C'est cohérent : $S$ varie de $3$ à $18$, valeurs de milieu $10{,}5$.

> **Conclusion.** On obtient $E(S)=\boxed{10{,}5}$.`,
    r`**Étape 1 — Appliquer la linéarité à l'expression de $Y$.**
On écrit $Y=10-4X=10+(-4)X$. Pour tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$, donc ici $E(Y)=-4E(X)+10$, sans aucune condition d'indépendance.

**Étape 2 — Remplacer $E(X)$ par $x$.**
On obtient $E(Y)=10-4x$.

**Étape 3 — Contrôler sur un exemple.**
Si $x=2$, la formule donne $10-8=2$. En effet, avec $E(X)=2$, on a $E(10-4X)=10-4\times 2=2$ : le calcul est cohérent.

> **Conclusion.** On obtient $E(Y)=\boxed{10-4x}$, soit [code]10-4*x[/code].`,
    r`**Étape 1 — Énoncer la propriété de linéarité.**
Si $X=X_1+\cdots+X_n$, alors $E(X)=E(X_1)+\cdots+E(X_n)$ pour toutes variables aléatoires $X_1,\dots,X_n$ définies sur un même univers. Aucune hypothèse d'indépendance n'est nécessaire.

**Étape 2 — Repérer l'hypothèse inutile dans la méthode.**
La méthode pratique consiste à nommer les variables élémentaires, à vérifier que leur somme redonne $X$, à calculer chaque espérance séparément, puis à additionner. L'indépendance n'intervient à aucune de ces étapes.

**Étape 3 — Illustrer par un exemple.**
Dans un échange de cadeaux, les indicatrices ne sont pas indépendantes et pourtant $E(X)=n\times\frac{1}{n}=1$.

> **Conclusion.** L'hypothèse inutile pour additionner les espérances est l'« indépendance ».`,
    r`**Étape 1 — Nommer les variables élémentaires.**
Pour chaque lettre $k$ allant de $1$ à $n$, notons $I_k$ l'indicatrice de l'événement « la lettre $k$ est dans la bonne enveloppe ». Le nombre de lettres bien placées s'écrit $X=I_1+\cdots+I_n$.

**Étape 2 — Calculer l'espérance de chaque indicatrice.**
Chaque lettre est placée au hasard dans l'une des $n$ enveloppes, donc $P(I_k=1)=\frac{1}{n}$ et $E(I_k)=\frac{1}{n}$.

**Étape 3 — Additionner et écarter les distracteurs.**
Par linéarité, $E(X)=E(I_1)+\cdots+E(I_n)=n\times\frac{1}{n}=1$, pour tout $n\ge 1$. Les indicatrices ne sont pas indépendantes, mais cela n'intervient pas dans ce calcul. Les propositions A, C et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ pour tout $n\ge 1$ ».`,
    r`**Étape 1 — Identifier la loi de $X$.**
La roue comporte $x+10$ secteurs équiprobables, dont $x$ gagnants. La variable $X$ vaut $1$ sur les $x$ secteurs gagnants et $0$ sur les $10$ autres : c'est l'indicatrice de l'événement « la roue s'arrête sur un secteur gagnant ».

**Étape 2 — Calculer l'espérance.**
Pour une indicatrice, $E(X)=P(X=1)$. Ici $P(X=1)=\frac{x}{x+10}$, donc
$$E(X)=\frac{x}{x+10}.$$

**Étape 3 — Contrôler.**
Pour $x=10$, la formule donne $\frac{10}{20}=\frac{1}{2}$ ; pour $x=1$, elle donne $\frac{1}{11}$. Ces valeurs sont bien comprises entre $0$ et $1$, comme toute espérance d'une indicatrice.

> **Conclusion.** On obtient $E(X)=\boxed{\dfrac{x}{x+10}}$, soit [code]x/(x+10)[/code].`,
    r`**Étape 1 — Étudier chaque indicatrice.**
La boule $k$ est placée au hasard dans l'une des $n$ cases : $P(I_k=1)=\frac{1}{n}$, donc $E(I_k)=\frac{1}{n}$ pour tout $k$. La proposition A est vraie.

**Étape 2 — Utiliser la linéarité.**
La variable $X=I_1+\cdots+I_n$ compte les boules placées dans la case portant leur numéro. Par linéarité, $E(X)=E(I_1)+\cdots+E(I_n)=n\times\frac{1}{n}=1$ : la proposition D est vraie et la proposition B est fausse.

**Étape 3 — Discuter l'indépendance.**
Connaître la position d'une boule modifie les probabilités pour les autres : les variables $I_k$ ne sont pas indépendantes. L'égalité de l'étape 2 reste pourtant valide, donc la proposition C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Décomposer $X$ en indicatrices.**
Pour $k$ allant de $1$ à $5$, notons $I_k$ l'indicatrice de l'événement « la boule tirée dans l'urne $k$ est rouge ». Alors $X=I_1+I_2+I_3+I_4+I_5$.

**Étape 2 — Calculer chaque espérance.**
L'urne $k$ contient $10$ boules dont $k$ rouges, donc $E(I_k)=P(I_k=1)=\frac{k}{10}$.

**Étape 3 — Additionner par linéarité.**
$$E(X)=\sum_{k=1}^{5}\frac{k}{10}=\frac{1+2+3+4+5}{10}=\frac{15}{10}=1{,}5.$$
Les espérances s'additionnent sans aucune condition d'indépendance. Le résultat est cohérent : $X$ prend des valeurs entre $0$ et $5$.

> **Conclusion.** On obtient $E(X)=\boxed{1{,}5}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
La somme $X=X_1+\cdots+X_n$ donne $E(X)=E(X_1)+\cdots+E(X_n)$, sans condition d'indépendance.

**Étape 2 — Remplacer chaque espérance.**
On sait que $E(X_k)=\frac{k}{n}$ pour tout $k$ de $1$ à $n$, donc
$$E(X)=\frac{1}{n}+\frac{2}{n}+\cdots+\frac{n}{n}=\frac{1+2+\cdots+n}{n}.$$

**Étape 3 — Calculer la somme des entiers.**
On sait que $1+2+\cdots+n=\frac{n(n+1)}{2}$. Ainsi
$$E(X)=\frac{1}{n}\times\frac{n(n+1)}{2}=\frac{n+1}{2}.$$

**Étape 4 — Contrôler pour $n=3$.**
On obtient $\frac{1}{3}+\frac{2}{3}+\frac{3}{3}=2$, et la formule donne $\frac{3+1}{2}=2$. C'est cohérent.

> **Conclusion.** On obtient $E(X)=\boxed{\dfrac{n+1}{2}}$, soit [code](n+1)/2[/code].`,
    r`**Étape 1 — Repérer les trois cas.**
Le jeu contient $4$ as, $4$ rois et $32-8=24$ autres cartes. Notons $I_A$, $I_R$, $I_O$ les indicatrices de « la carte est un as », « c'est un roi », « c'est une autre carte ».

**Étape 2 — Écrire le gain.**
$G=5I_A+2I_R-3I_O$, donc par linéarité $E(G)=5E(I_A)+2E(I_R)-3E(I_O)$.

**Étape 3 — Calculer.**
$E(I_A)=\frac{4}{32}$, $E(I_R)=\frac{4}{32}$ et $E(I_O)=\frac{24}{32}$, d'où
$$E(G)=\frac{20+8-72}{32}=-\frac{44}{32}=-\frac{11}{8}.$$
Les distracteurs $\frac{7}{8}$ (oubli des autres cartes), $-3$ et $\frac{11}{8}$ (erreur de signe) sont faux ; le gain moyen est négatif.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{11}{8}$ ».`,
    r`**Étape 1 — Décomposer la somme et le comptage.**
Notons $D_1,\dots,D_{20}$ les numéros des dés. Alors $X=D_1+\cdots+D_{20}$. Pour chaque dé $k$, notons $I_k$ l'indicatrice « le dé $k$ affiche un $6$ », de sorte que $Y=I_1+\cdots+I_{20}$ et $X-3Y=\sum_{k=1}^{20}(D_k-3I_k)$.

**Étape 2 — Calculer les espérances.**
Un dé équilibré a pour espérance $\frac{1+2+3+4+5+6}{6}=3{,}5$, donc $E(X)=20\times 3{,}5=70$. Pour chaque dé, $E(I_k)=\frac{1}{6}$, donc $E(Y)=20\times\frac{1}{6}=\frac{10}{3}$.

**Étape 3 — Conclure par linéarité.**
$$E(X-3Y)=E(X)-3E(Y)=70-3\times\frac{10}{3}=70-10=60.$$
Le résultat est cohérent : $X$ vaut en moyenne $70$ et $3Y$ vaut en moyenne $10$.

> **Conclusion.** On obtient $E(X-3Y)=\boxed{60}$.`,
    r`**Étape 1 — Traiter la situation 1.**
Notons $I_j$ l'indicatrice « le $j$-ième jeton tiré est rouge », pour $j=1,2,3$. Alors $X=I_1+I_2+I_3$. Par symétrie, chaque jeton tiré a la probabilité $\frac{3}{n}$ d'être rouge, donc $E(I_j)=\frac{3}{n}$ et $E(X)=3\times\frac{3}{n}=\frac{9}{n}$. Les propositions A et D sont vraies.

**Étape 2 — Traiter la situation 2.**
Notons $J_k$ l'indicatrice « le dé $k$ affiche un $6$ ». Alors $X=J_1+\cdots+J_n$ et $E(J_k)=\frac{1}{6}$, d'où $E(X)=\frac{n}{6}$. La proposition B est vraie.

**Étape 3 — Écarter la proposition C.**
L'égalité $E(X)=\frac{n}{6}$ résulte seulement de la linéarité : elle reste vraie même si les lancers ne sont pas indépendants. La proposition C est donc fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Décomposer $X$ en indicatrices.**
Pour chaque étage $k$ de $1$ à $n$, notons $I_k$ l'indicatrice de l'événement « personne ne descend à l'étage $k$ ». Alors $X=I_1+\cdots+I_n$.

**Étape 2 — Calculer $P(I_k=1)$.**
Une personne donnée descend à l'étage $k$ avec la probabilité $\frac{1}{n}$, donc n'y descend pas avec la probabilité $\frac{n-1}{n}$. Les $n$ personnes choisissant leur étage indépendamment, $P(I_k=1)=\left(\frac{n-1}{n}\right)^n$, donc $E(I_k)=\left(\frac{n-1}{n}\right)^n$.

**Étape 3 — Additionner par linéarité.**
Les $n$ indicatrices ont la même espérance, donc
$$E(X)=n\left(\frac{n-1}{n}\right)^n.$$
Pour $n=2$, la formule donne $2\times\left(\frac{1}{2}\right)^2=\frac{1}{2}$ : sur les quatre répartitions équiprobables, deux laissent un étage vide.

> **Conclusion.** On obtient $E(X)=\boxed{n\left(\dfrac{n-1}{n}\right)^n}$, soit [code]n*((n-1)/n)^n[/code].`,
    r`**Étape 1 — Nommer les indicatrices.**
Pour chaque case $k$ de $1$ à $n$, notons $I_k$ l'indicatrice de l'événement « le nombre placé dans la case $k$ est strictement supérieur à $k$ ». Alors $X=I_1+\cdots+I_n$.

**Étape 2 — Calculer $E(I_k)$.**
Parmi les nombres $1,\ldots,n$, exactement $n-k$ sont strictement supérieurs à $k$. Le nombre placé dans la case $k$ est uniformément réparti parmi les $n$ nombres, donc $P(I_k=1)=\frac{n-k}{n}$ et $E(I_k)=\frac{n-k}{n}$.

**Étape 3 — Additionner par linéarité.**
$$E(X)=\sum_{k=1}^{n}\frac{n-k}{n}=\frac{(n-1)+(n-2)+\cdots+1+0}{n}=\frac{n(n-1)}{2n}=\frac{n-1}{2}.$$
Pour $n=2$, on obtient $\frac{1}{2}$ : les deux permutations donnent $X=0$ puis $X=1$. Les propositions B, C et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{n-1}{2}$ ».`,
  ],
  "tle-sommes-va-methodes-s2": [
    r`**Étape 1 — Vérifier l'indépendance et appliquer la formule.**
Les variables $X$ et $Y$ sont indépendantes, donc l'additivité de la variance s'applique :
$$V(3X-2Y)=3^2\,V(X)+(-2)^2\,V(Y).$$
**Étape 2 — Calculer.**
$$V(3X-2Y)=9\times4+4\times5=36+20=56.$$
**Étape 3 — Écarter les distracteurs.**
La proposition A ($16$) vient de l'erreur de signe $36-20$ ; la proposition B ($22$) oublie d'élever les coefficients au carré ($12+10$) ; la proposition D ($46$) oublie seulement le carré de $-2$ ($36+10$). La proposition C donne bien $56$.

> **Conclusion.** La bonne réponse est la proposition C : « $56$ ».`,
    r`**Étape 1 — Appliquer l'additivité de la variance.**
Comme $X$ et $Y$ sont indépendantes et que $2X+Y$ est une combinaison linéaire de ces deux variables :
$$V(2X+Y)=2^2\,V(X)+1^2\,V(Y).$$
**Étape 2 — Effectuer le calcul.**
On obtient
$$V(2X+Y)=4\times6+1\times2=24+2=26.$$
**Étape 3 — Vérifier la cohérence.**
La variance est un nombre positif, et $V(2X+Y)$ est ici supérieure à $V(X)$ car le coefficient $2$ est élevé au carré. Aucune racine carrée n'est demandée : il s'agit bien de la variance, pas de l'écart type.

> **Conclusion.** On obtient $V(2X+Y)=\boxed{26}$.`,
    r`**Étape 1 — Justifier l'additivité.**
Les variables $X_1$, $X_2$ et $X_3$ sont indépendantes : les variances s'additionnent donc
$$V(X_1+X_2+X_3)=V(X_1)+V(X_2)+V(X_3).$$
**Étape 2 — Utiliser l'identité de loi.**
Comme les trois variables ont la même loi, elles ont la même variance : $V(X_1)=V(X_2)=V(X_3)=7$. Ainsi
$$V(X_1+X_2+X_3)=3\times7=21.$$
**Étape 3 — Contrôler.**
On applique bien la formule $V(X_1+\cdots+X_n)=nV(X_1)$ pour des variables indépendantes et identiquement distribuées, avec ici $n=3$. La réponse est bien un nombre entier positif.

> **Conclusion.** La variance de la somme vaut « 21 ».`,
    r`**Étape 1 — Appliquer la formule avec des coefficients réels.**
Les variables $X$ et $Y$ sont indépendantes. Pour tout réel $a$, la variance de la combinaison linéaire $aX+Y$ est
$$V(aX+Y)=a^2\,V(X)+1^2\,V(Y).$$
**Étape 2 — Remplacer les variances connues.**
Avec $V(X)=3$ et $V(Y)=5$, on obtient
$$V(aX+Y)=3a^2+5.$$
**Étape 3 — Vérifier sur un cas particulier.**
Pour $a=2$, la formule donne $3\times4+5=17$. Directement, $V(2X+Y)=4\times3+5=12+5=17$ : les deux calculs concordent.

> **Conclusion.** On obtient $V(aX+Y)=\boxed{3a^2+5}$, soit [code]3*a^2+5[/code].`,
    r`**Étape 1 — Traduire l'écart type en variance.**
Par définition, $\sigma(X+Y)=\sqrt{V(X+Y)}$. Comme $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)=\sigma(X)^2+\sigma(Y)^2$, d'où
$$\sigma(X+Y)=\sqrt{\sigma(X)^2+\sigma(Y)^2}.$$
La proposition D est donc vraie.
**Étape 2 — Écarter les distracteurs.**
La proposition A est fausse : les écarts types ne s'additionnent jamais, seule la variance s'additionne pour des variables indépendantes. La proposition B est fausse car $V(X-Y)=V(X)+(-1)^2V(Y)=V(X)+V(Y)$. La proposition C est fausse car $V(2X+Y)=2^2V(X)+V(Y)=4V(X)+V(Y)$.
**Étape 3 — Contrôler par un exemple.**
Avec $V(X)=9$ et $V(Y)=16$, on a $\sigma(X+Y)=\sqrt{25}=5$, alors que $\sigma(X)+\sigma(Y)=3+4=7$ : A est bien fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $\sigma(X+Y)=\sqrt{\sigma(X)^2+\sigma(Y)^2}$ ».`,
    r`**Étape 1 — Justifier l'indépendance.**
Les $50$ parties sont indépendantes : les variables $X_1,\ldots,X_{50}$ sont indépendantes et admettent toutes la variance $12$. L'additivité de la variance s'applique donc :
$$V(S)=V(X_1)+\cdots+V(X_{50}).$$
**Étape 2 — Additionner les variances.**
Chaque terme vaut $12$ et il y a $50$ termes :
$$V(S)=50\times12=600.$$
**Étape 3 — Ne pas confondre avec l'écart type.**
L'écart type du gain total serait $\sigma(S)=\sqrt{600}\approx24{,}49$ euros, mais la question porte sur la variance, qui vaut bien $600$ euros au carré. Les $50$ termes sont simplement additionnés, sans coefficient supplémentaire.

> **Conclusion.** La variance du gain total est $\boxed{600}$.`,
    r`**Étape 1 — Écarter la constante.**
Ajouter la constante $3$ ne modifie pas la variance : $V(Z)=V(4X-Y+3)=V(4X-Y)$, car la constante translate les valeurs sans changer la dispersion.
**Étape 2 — Appliquer l'additivité.**
Les variables $X$ et $Y$ sont indépendantes, donc
$$V(4X-Y)=4^2\,V(X)+(-1)^2\,V(Y)=16\times2+1\times8=32+8=40.$$
**Étape 3 — Écarter les distracteurs.**
La proposition B ($24$) correspond à l'erreur de signe $32-8$ ; la proposition C ($16$) oublie d'élever les coefficients au carré ($4\times2+8=16$) ; la proposition D ($43$) ajoute la constante $3$ à la variance. Seule la proposition A donne $40$.

> **Conclusion.** La bonne réponse est la proposition A : « $40$ ».`,
    r`**Étape 1 — Justifier les deux propriétés utilisées.**
Les variables $X_1$, $X_2$ et $X_3$ sont indépendantes : la variance de leur combinaison linéaire est la somme des variances pondérées par les carrés des coefficients. De plus, elles ont la même loi, donc la même variance $v$.
**Étape 2 — Calculer.**
$$V(2X_1-X_2+3X_3)=2^2v+(-1)^2v+3^2v=4v+v+9v=14v.$$
**Étape 3 — Contrôler avec une valeur de $v$.**
Pour $v=1$, on trouve $14$. Si $V(X_i)=1$, alors $V(2X_1-X_2+3X_3)=4+1+9=14$, ce qui est cohérent avec la formule $14v$.

> **Conclusion.** On obtient $V(2X_1-X_2+3X_3)=\boxed{14v}$, soit [code]14*v[/code].`,
    r`**Étape 1 — Analyser le tirage avec remise.**
Avec remise, l'urne retrouve sa composition initiale après chaque tirage : le second résultat ne dépend pas du premier, donc les deux tirages sont indépendants. La proposition A est vraie.
**Étape 2 — Analyser le tirage sans remise.**
Sans remise, la composition de l'urne change après le premier tirage : la probabilité du second résultat dépend du premier, donc les tirages ne sont pas indépendants. La proposition B est fausse.
**Étape 3 — Conclure pour C et D.**
Des répétitions indépendantes d'une même expérience fournissent des variables indépendantes : C est vraie. Des erreurs issues de sources indépendantes sont modélisées par des variables indépendantes : D est vraie. Dans ces cas, $V(X+Y)=V(X)+V(Y)$.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Appliquer l'additivité à la somme.**
Comme les variables sont indépendantes et de même variance, la somme $S=X_1+\cdots+X_{50}$ vérifie
$$V(S)=50\times8=400.$$
**Étape 2 — Diviser par 50.**
La moyenne s'écrit $M=\dfrac{1}{50}S$. La variance est multipliée par le carré du coefficient :
$$V(M)=\left(\frac{1}{50}\right)^2V(S)=\frac{400}{2500}=0{,}16.$$
**Étape 3 — Contrôler par une autre méthode.**
On peut aussi écrire $M=\dfrac{X_1}{50}+\cdots+\dfrac{X_{50}}{50}$ : chaque terme a pour variance $\dfrac{8}{2500}$, donc $V(M)=50\times\dfrac{8}{2500}=\dfrac{8}{50}=0{,}16$. Les deux calculs concordent.

> **Conclusion.** La variance de la moyenne vaut $\boxed{0{,}16}$.`,
    r`**Étape 1 — Calculer la variance de la moyenne.**
Les mesures $X_1,\ldots,X_{100}$ sont indépendantes et ont pour variance $2^2=4$. La somme $S$ a donc pour variance $100\times4=400$. Comme $M=\dfrac{S}{100}$ :
$$V(M)=\frac{400}{100^2}=\frac{400}{10\,000}=0{,}04.$$
**Étape 2 — Prendre la racine carrée.**
L'écart type est la racine carrée de la variance :
$$\sigma(M)=\sqrt{0{,}04}=0{,}2.$$
**Étape 3 — Écarter les distracteurs.**
La proposition A donne la variance $0{,}04$ et non l'écart type ; la proposition C oublie que la moyenne réduit la dispersion ; la proposition D multiplie l'écart type par $10$ au lieu de le diviser par $10$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}2$ ».`,
    r`**Étape 1 — Calculer la variance d'un contrat.**
L'écart type de $X_i$ vaut $250$, donc sa variance est le carré :
$$V(X_i)=250^2=62\,500.$$
**Étape 2 — Appliquer l'additivité à la somme.**
Les $100$ contrats sont indépendants, donc
$$V(S)=100\times62\,500=6\,250\,000.$$
**Étape 3 — Revenir à l'écart type.**
On prend la racine carrée en dernier :
$$\sigma(S)=\sqrt{6\,250\,000}=2500.$$
On vérifie que $\sqrt{6\,250\,000}=\sqrt{2500^2}=2500$. L'espérance $E(S)=100\times120=12\,000$ euros n'intervient pas dans le calcul de l'écart type.

> **Conclusion.** L'écart type du coût total vaut $\boxed{2500}$ euros.`,
    r`**Étape 1 — Réécrire $M+D$ comme combinaison linéaire de $X$ et $Y$.**
On a
$$M+D=\frac{X+Y}{2}+X-Y=\frac{3}{2}X-\frac{1}{2}Y.$$
Il ne faut pas additionner $V(M)$ et $V(D)$ : les variables $M$ et $D$ ne sont pas indépendantes, car elles dépendent toutes deux de $X$ et de $Y$.
**Étape 2 — Appliquer l'additivité avec $X$ et $Y$, qui sont indépendantes.**
$$V(M+D)=\left(\frac{3}{2}\right)^2V(X)+\left(-\frac{1}{2}\right)^2V(Y)=\frac{9}{4}v+\frac{1}{4}\times2v.$$
**Étape 3 — Réduire.**
$$V(M+D)=\frac{9}{4}v+\frac{1}{2}v=\frac{9}{4}v+\frac{2}{4}v=\frac{11}{4}v.$$
Pour $v=4$, on obtient $11$ : en effet $V(X)=4$ et $V(Y)=8$, donc $V(M+D)=\frac{9}{4}\times4+\frac{1}{4}\times8=9+2=11$.

> **Conclusion.** On obtient $V(M+D)=\boxed{\dfrac{11v}{4}}$, soit [code]11*v/4[/code].`,
    r`**Étape 1 — Exprimer la variance de $S_n$.**
Les variables sont indépendantes et de même variance $V(X_i)=\sigma(X_i)^2=3^2=9$. Donc
$$V(S_n)=n\times9=9n.$$
**Étape 2 — Exprimer puis encadrer l'écart type.**
On prend la racine carrée à la fin : $\sigma(S_n)=\sqrt{9n}=3\sqrt{n}$. La condition $\sigma(S_n)>10$ équivaut à
$$3\sqrt{n}>10 \iff \sqrt{n}>\frac{10}{3} \iff n>\frac{100}{9}\approx11{,}11.$$
**Étape 3 — Vérifier les entiers voisins.**
Pour $n=11$, $\sigma(S_{11})=3\sqrt{11}\approx9{,}95<10$ : la condition n'est pas atteinte. Pour $n=12$, $\sigma(S_{12})=3\sqrt{12}\approx10{,}39>10$ : elle est atteinte. Le plus petit entier convenable est donc $12$.

> **Conclusion.** La plus petite valeur de $n$ est « 12 ».`,
    r`**Étape 1 — Calculer $V(S)$.**
Comme $X$ et $Y$ sont indépendantes et de même variance $V$ :
$$V(S)=V(X+Y)=V(X)+V(Y)=V+V=2V.$$
**Étape 2 — Calculer $V(D)$.**
Le signe moins disparaît dans la variance, car $(-1)^2=1$ :
$$V(D)=V(X-Y)=V(X)+(-1)^2V(Y)=V+V=2V.$$
Ainsi $V(S)=V(D)=2V$ : la proposition B est vraie.
**Étape 3 — Écarter les distracteurs.**
A confond espérance et variance : $E(X-Y)=0$ n'entraîne pas $V(X-Y)=0$. C est fausse puisque $V(D)=2V\ne0$. D est fausse : $V(S)=2V$ et non $4V$, le coefficient $1$ étant élevé au carré.

> **Conclusion.** La bonne réponse est la proposition B : « $V(S)=V(D)=2V$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Les variables $X_1,\ldots,X_n$ sont indépendantes, donc la variance de leur somme est la somme des variances : la proposition A est vraie. Si elles sont de plus de même loi, elles ont la même variance et $V(X_1+\cdots+X_n)=nV(X_1)$ : la proposition B est vraie.
**Étape 2 — Vérifier C.**
La formule correcte fait intervenir les carrés des coefficients :
$$V(a_1X_1+\cdots+a_nX_n)=a_1^2V(X_1)+\cdots+a_n^2V(X_n).$$
Sans les carrés, l'égalité est fausse dès qu'un coefficient vaut $2$ par exemple. La proposition C est donc fausse.
**Étape 3 — Vérifier D.**
L'écart type est la racine carrée de la variance : $\sigma(X_1+\cdots+X_n)=\sqrt{V(X_1)+\cdots+V(X_n)}$. La proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer l'espérance d'un dé.**
Pour un dé cubique équilibré, $X_i$ prend les valeurs $1,2,3,4,5,6$ chacune avec probabilité $\frac{1}{6}$. Donc
$$E(X_i)=\frac{1+2+3+4+5+6}{6}=\frac{21}{6}=3{,}5.$$
**Étape 2 — Calculer le moment d'ordre 2 puis la variance.**
$$E(X_i^2)=\frac{1+4+9+16+25+36}{6}=\frac{91}{6}.$$
D'après la formule de König,
$$V(X_i)=E(X_i^2)-E(X_i)^2=\frac{91}{6}-\left(\frac{7}{2}\right)^2=\frac{91}{6}-\frac{49}{4}=\frac{182-147}{12}=\frac{35}{12}.$$
**Étape 3 — Additionner pour les douze dés.**
Les lancers sont indépendants et les dés ont la même variance :
$$V(S)=12\times\frac{35}{12}=35.$$

> **Conclusion.** La variance de la somme vaut $\boxed{35}$.`,
    r`**Étape 1 — Calculer $V(S)$ et $V(D)$.**
Les variables $X$ et $Y$ sont indépendantes :
$$V(S)=V(X)+V(Y)=4+9=13,$$
$$V(D)=V(2X-Y)=4V(X)+V(Y)=4\times4+9=25.$$
Les propositions A et B sont vraies. De plus $\sigma(D)=\sqrt{V(D)}=\sqrt{25}=5$ : la proposition D est vraie.
**Étape 2 — Étudier $S+D$.**
On a $S+D=(X+Y)+(2X-Y)=3X$. Donc
$$V(S+D)=V(3X)=3^2\times V(X)=9\times4=36.$$
Or $V(S)+V(D)=13+25=38$, donc la proposition C est fausse.
**Étape 3 — Comprendre l'erreur de C.**
$S$ et $D$ ne sont pas indépendantes : elles dépendent toutes deux de $X$ et de $Y$. On ne peut donc pas leur appliquer l'additivité de la variance ; il faut d'abord simplifier $S+D$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Exprimer $V(Z)$ en fonction de $a$.**
Comme $X$ et $Y$ sont indépendantes :
$$V(Z)=a^2V(X)+(1-a)^2V(Y)=a^2+4(1-a)^2.$$
**Étape 2 — Développer et réduire.**
$$V(Z)=a^2+4(1-2a+a^2)=5a^2-8a+4.$$
Ainsi $V(Z)$ est un polynôme du second degré en $a$, de la forme $\alpha a^2+\beta a+\gamma$ avec $\alpha=5$ et $\beta=-8$.
**Étape 3 — Déterminer le sommet de la parabole.**
Comme $\alpha=5>0$, cette fonction atteint son minimum en $a=-\dfrac{\beta}{2\alpha}=\dfrac{8}{10}=\dfrac{4}{5}$. Pour cette valeur, $V(Z)=5\times\dfrac{16}{25}-8\times\dfrac{4}{5}+4=\dfrac{16}{5}-\dfrac{32}{5}+\dfrac{20}{5}=\dfrac{4}{5}>0$, ce qui est cohérent.
**Étape 4 — Écarter les distracteurs.**
Les valeurs $\frac{1}{2}$, $\frac{1}{5}$ et $\frac{4}{3}$ ne coïncident pas avec le sommet calculé : seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{4}{5}$ ».`,
    r`**Étape 1 — Réécrire $T$ en fonction des variables indépendantes.**
Il ne faut pas appliquer l'additivité à $T=3S-X_1$, car $S$ et $X_1$ ne sont pas indépendantes : $X_1$ figure dans $S$. On développe :
$$T=3(X_1+X_2+X_3+X_4)-X_1=2X_1+3X_2+3X_3+3X_4.$$
**Étape 2 — Appliquer l'additivité de la variance.**
Les variables $X_1,\ldots,X_4$ sont indépendantes et ont toutes pour variance $x$ :
$$V(T)=2^2x+3^2x+3^2x+3^2x=4x+9x+9x+9x=31x.$$
**Étape 3 — Contrôler pour une valeur de $x$.**
Pour $x=1$, on obtient $31$. En effet $V(2X_1)=4$, $V(3X_2)=V(3X_3)=V(3X_4)=9$ et $4+9+9+9=31$, ce qui correspond bien à $31x$.

> **Conclusion.** On obtient $V(T)=\boxed{31x}$, soit [code]31*x[/code].`,
  ],
  "tle-sommes-va-methodes-s3": [
    r`**Étape 1 — Modéliser la situation.**
Chaque lancer est une épreuve de Bernoulli : succès « obtenir un 6 » de probabilité $p=\frac{1}{6}$, échec de probabilité $\frac{5}{6}$. Les $50$ lancers sont indépendants et identiques et $X$ compte les succès : $X$ suit donc la loi binomiale $\mathcal{B}\left(50\,;\,\frac{1}{6}\right)$.
**Étape 2 — Écarter les distracteurs.**
A décrit une loi uniforme, fausse car le nombre de 6 n'est pas également réparti entre $0$ et $50$. B utilise $p=\frac{5}{6}$, la probabilité de ne pas obtenir 6. D donne $E(X)=50\times\frac{5}{6}$ alors que $E(X)=np=50\times\frac{1}{6}$.
**Étape 3 — Vérifier le paramètre.**
Dans une loi binomiale, $p$ est la probabilité du succès, ici celle d'obtenir un 6, soit $\frac{1}{6}$.

> **Conclusion.** La bonne réponse est la proposition C : « $X$ suit la loi binomiale $\mathcal{B}\left(50\,;\,\frac{1}{6}\right)$ ».`,
    r`**Étape 1 — Citer la linéarité de l'espérance.**
Pour tous réels $a$, $b$ et $c$, $E(aX+bY+c)=aE(X)+bE(Y)+c$. Cette propriété ne demande aucune hypothèse d'indépendance.
**Étape 2 — Calculer.**
$$E(2X+3Y-5)=2E(X)+3E(Y)-5=2\times7+3\times4-5=14+12-5=21.$$
**Étape 3 — Vérifier.**
On peut regrouper : $2\times7=14$, $3\times4=12$, puis $14+12=26$ et $26-5=21$. Le résultat est cohérent. Si $X$ et $Y$ sont des gains en euros, l'espérance obtenue s'exprime aussi en euros.

> **Conclusion.** On obtient $E(2X+3Y-5)=\boxed{21}$.`,
    r`**Étape 1 — Rappeler la définition de l'écart type.**
L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}$. Il s'exprime dans la même unité que $X$, contrairement à la variance qui s'exprime en unités au carré.
**Étape 2 — Calculer.**
$$\sigma(X)=\sqrt{16}=4.$$
**Étape 3 — Contrôler.**
On vérifie que $4^2=16$, donc $\sigma(X)^2=V(X)$. La valeur est bien $4$.

> **Conclusion.** La réponse est « 4 » : on a $\sigma(X)=\boxed{4}$.`,
    r`**Étape 1 — Rappeler la variance d'une transformation affine.**
Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$ : la variance n'est pas linéaire, seul le coefficient $a$ est élevé au carré et la constante $b$ ne joue aucun rôle.
**Étape 2 — Appliquer la formule.**
Ici $b=3$ et $V(X)=4$, donc
$$V(aX+3)=a^2\times V(X)=4a^2.$$
**Étape 3 — Contrôler sur un exemple.**
Pour $a=2$, la formule donne $4\times2^2=16$. En effet $V(2X+3)=2^2\times4=16$. L'expression est cohérente.

> **Conclusion.** On obtient $V(aX+3)=\boxed{4a^2}$, soit [code]4*a^2[/code].`,
    r`**Étape 1 — Utiliser l'indépendance pour la variance.**
Comme $X$ et $Y$ sont indépendantes, les variances s'ajoutent : $V(X+Y)=V(X)+V(Y)=5+3=8$.
**Étape 2 — Passer à l'écart type.**
L'écart type est la racine carrée de la variance : $\sigma(X+Y)=\sqrt{8}=\sqrt{4\times2}=2\sqrt{2}$.
**Étape 3 — Écarter les distracteurs.**
A est la variance $V(X+Y)$ et non l'écart type. C additionne les écarts types $\sigma(X)+\sigma(Y)=\sqrt{5}+\sqrt{3}$, ce qui est faux. D est la différence des variances $V(X)-V(Y)=2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2\sqrt{2}$ ».`,
    r`**Étape 1 — Calculer la variance de $R$.**
Pour tout réel $a$, $V(aX)=a^2V(X)$. Ici $a=2$ et $V(X)=\sigma(X)^2=3^2=9$, donc $V(R)=2^2\times9=36$.
**Étape 2 — En déduire l'écart type.**
$\sigma(R)=\sqrt{V(R)}=\sqrt{36}=6$. On retrouve aussi $\sigma(aX)=\lvert a\rvert\,\sigma(X)=2\times3=6$.
**Étape 3 — Donner l'unité.**
$R$ est exprimée en euros, donc $\sigma(R)=6$ euros : la recette horaire s'écarte typiquement de $6$ euros autour de son espérance $E(R)=2\times12=24$ euros.

> **Conclusion.** On obtient $\sigma(R)=\boxed{6}$ euros.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
La variance d'une transformation affine est $V(aX+b)=a^2V(X)$ : A est vraie. En prenant la racine carrée, $\sigma(aX+b)=\sqrt{a^2V(X)}=\lvert a\rvert\,\sigma(X)$ : D est vraie.
**Étape 2 — Vérifier les propositions B et C.**
L'additivité $V(X+Y)=V(X)+V(Y)$ exige l'indépendance de $X$ et $Y$ : B est fausse sans cette hypothèse. Pour $n$ variables indépendantes de même variance $V(X_1)$, on a $V(X_1+\cdots+X_n)=nV(X_1)$ et non $n^2V(X_1)$ : C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition D est vraie ; la proposition B est fausse et la proposition C est fausse.`,
    r`**Étape 1 — Citer la linéarité de l'espérance.**
Pour tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$ : l'espérance est linéaire, contrairement à la variance.
**Étape 2 — Appliquer la formule.**
Avec $E(X)=7$ et $b=5$ :
$$E(aX+5)=a\times E(X)+5=7a+5.$$
**Étape 3 — Contrôler sur un exemple.**
Pour $a=3$, la formule donne $7\times3+5=26$. En effet $E(3X+5)=3\times7+5=26$. L'expression est cohérente.

> **Conclusion.** On obtient $E(aX+5)=\boxed{7a+5}$, soit [code]7*a+5[/code].`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
$X$ compte les succès « face » dans $400$ épreuves de Bernoulli indépendantes de paramètre $p=\frac{1}{2}$ : $X$ suit $\mathcal{B}\left(400\,;\,\frac{1}{2}\right)$.
**Étape 2 — Calculer la variance de $F$.**
On a $F=\frac{1}{400}X$, donc $V(F)=\left(\frac{1}{400}\right)^2V(X)$. Or $V(X)=np(1-p)=400\times\frac{1}{2}\times\frac{1}{2}=100$, d'où
$$V(F)=\frac{100}{400^2}=\frac{1}{1600}.$$
**Étape 3 — Prendre la racine carrée.**
$$\sigma(F)=\sqrt{\frac{1}{1600}}=\frac{1}{40}=0{,}025.$$
C'est un écart type en proportion, soit $2{,}5$ points de pourcentage.

> **Conclusion.** On obtient $\sigma(F)=\boxed{0{,}025}$.`,
    r`**Étape 1 — Identifier le rôle de chaque paramètre.**
$E(X)=12{,}5$ est la moyenne : sur un grand nombre de lots, il y a en moyenne $12{,}5$ pièces défectueuses par lot. $\sigma(X)\approx3{,}5$ est l'écart type : il mesure la dispersion typique autour de cette moyenne, dans l'unité de $X$, soit en pièces.
**Étape 2 — Analyser les propositions.**
A associe correctement moyenne et dispersion : elle est vraie. B inverse les deux rôles. C est fausse : $E(X)$ n'est pas une valeur certaine, $X$ reste aléatoire. D confond variance et écart type : $V(X)=\sigma(X)^2\approx12{,}25$ pièces au carré.
**Étape 3 — Conclure.**
Seule la proposition A donne une interprétation correcte et complète.

> **Conclusion.** La bonne réponse est la proposition A : « En moyenne, un lot contient $12{,}5$ pièces défectueuses, avec une dispersion typique d'environ $3{,}5$ pièces. »`,
    r`**Étape 1 — Justifier la loi de $X$.**
$X$ compte les succès « obtenir un 6 », de probabilité $p=\frac{1}{6}$, dans $360$ épreuves de Bernoulli indépendantes et identiques : $X$ suit $\mathcal{B}\left(360\,;\,\frac{1}{6}\right)$.
**Étape 2 — Calculer la variance.**
$$V(X)=np(1-p)=360\times\frac{1}{6}\times\frac{5}{6}=60\times\frac{5}{6}=50.$$
**Étape 3 — Calculer l'écart type et arrondir.**
$$\sigma(X)=\sqrt{50}=5\sqrt{2}\approx7{,}071.$$
L'écart type s'exprime en nombre de 6, comme $X$. L'arrondi au centième est $7{,}07$. En moyenne, on obtient $60$ six, avec une dispersion typique d'environ $7$ unités.

> **Conclusion.** On obtient $\sigma(X)=5\sqrt{2}\approx\boxed{7{,}07}$.`,
    r`**Étape 1 — Calculer la somme des variances.**
On a $V(X)+V(Y)=3+5=8$.
**Étape 2 — Comparer avec la variance de la somme.**
L'énoncé donne $V(X+Y)=4$. Or $4\ne8$, donc l'égalité $V(X+Y)=V(X)+V(Y)$ n'est pas vérifiée.
**Étape 3 — Interpréter.**
L'additivité $V(X+Y)=V(X)+V(Y)$ n'est vraie que si $X$ et $Y$ sont indépendantes (ou non corrélées). Ici, comme $4\ne8$, les deux variables ne sont pas indépendantes : on ne peut pas additionner les variances.

> **Conclusion.** L'égalité n'est pas vérifiée, la réponse est « non ».`,
    r`**Étape 1 — Retrouver le paramètre $p$.**
$X$ suit la loi binomiale $\mathcal{B}(100\,;\,p)$ et $E(X)=np=100p=40$, donc $p=\frac{40}{100}=0{,}4$.
**Étape 2 — Calculer la variance.**
$$V(X)=np(1-p)=100\times0{,}4\times0{,}6=24.$$
**Étape 3 — Calculer l'écart type.**
$$\sigma(X)=\sqrt{24}=\sqrt{4\times6}=2\sqrt{6}.$$
**Étape 4 — Écarter les distracteurs.**
A est la variance $24$ ; B est $\sqrt{E(X)}$, sans lien avec la formule ; C correspond à $100\times0{,}4\times0{,}5$ en prenant $1-p=0{,}5$ à tort. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $2\sqrt{6}$ ».`,
    r`**Étape 1 — Identifier les paramètres de la loi binomiale.**
$X$ suit $\mathcal{B}(n\,;\,p)$ avec $n=50$ épreuves et $p=x$ la probabilité de succès. La probabilité d'échec est $1-p=1-x$.
**Étape 2 — Appliquer la formule de la variance.**
Pour une loi binomiale, $V(X)=np(1-p)$. Ici
$$V(X)=50\times x\times(1-x)=50x(1-x).$$
**Étape 3 — Contrôler sur un exemple.**
Pour $x=0{,}2$, la formule donne $50\times0{,}2\times0{,}8=8$. Or $\mathcal{B}(50\,;\,0{,}2)$ a pour variance $50\times0{,}2\times0{,}8=8$. Le contrôle est correct.

> **Conclusion.** On obtient $V(X)=\boxed{50x(1-x)}$, soit [code]50*x*(1-x)[/code].`,
    r`**Étape 1 — Examiner les propositions A et B.**
L'additivité $V(X+Y)=V(X)+V(Y)$ n'est vraie que pour des variables indépendantes : il faut donc le vérifier avant de l'utiliser, A est vraie. Sous cette hypothèse, la variance d'une somme est bien la somme des variances, B est vraie.
**Étape 2 — Examiner les propositions C et D.**
La linéarité $E(X+Y)=E(X)+E(Y)$ est vraie pour toutes variables aléatoires, sans hypothèse d'indépendance : C est fausse. Une rédaction complète suit quatre étapes (modéliser, espérance, variance, interpréter) et se termine par une phrase replaçant moyenne et dispersion dans le contexte : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire $X$ comme une somme d'indicatrices.**
Pour $1\le i\le10$, $I_i$ indique que la personne $i$ reçoit son propre cadeau. Alors $X=I_1+\cdots+I_{10}$. Chaque cadeau est attribué au hasard, donc $P(I_i=1)=\frac{1}{10}$ et $E(I_i)=\frac{1}{10}$. Par linéarité, $E(X)=10\times\frac{1}{10}=1$.
**Étape 2 — Calculer $E(X^2)$ sans supposer l'indépendance.**
On a $X^2=\sum_{i=1}^{10}I_i+2\sum_{i<j}I_iI_j$. Pour $i\ne j$, $P(I_i=1\cap I_j=1)=\frac{1}{10\times9}=\frac{1}{90}$. Il y a $\binom{10}{2}=45$ paires, donc
$$E(X^2)=10\times\frac{1}{10}+2\times45\times\frac{1}{90}=1+1=2.$$
**Étape 3 — En déduire la variance.**
$V(X)=E(X^2)-E(X)^2=2-1=1$. Les indicatrices ne sont pas indépendantes : on ne peut pas additionner leurs variances.

> **Conclusion.** On obtient $E(X)=1$ et $V(X)=\boxed{1}$.`,
    r`**Étape 1 — Calculer la variance de $S$.**
Les variables $X_i$ sont indépendantes et ont toutes pour variance $v$, donc les variances s'ajoutent :
$$V(S)=V(X_1)+\cdots+V(X_n)=nv.$$
**Étape 2 — Calculer la variance de la moyenne $M$.**
On a $M=\frac{1}{n}S$, donc $V(M)=\left(\frac{1}{n}\right)^2V(S)=\frac{1}{n^2}\times nv=\frac{v}{n}$.
**Étape 3 — Écarter les distracteurs.**
A applique à tort $V(nX)=n^2V(X)$ à une somme de variables distinctes. C divise par $n^2$ sans tenir compte du facteur $n$ de $V(S)$. D remplace la variance par l'écart type ($\sigma(S)=\sqrt{nv}$). Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $V(S)=nv$ et $V(M)=\dfrac{v}{n}$ ».`,
    r`**Étape 1 — Reconnaître une variable binomiale.**
Dans un même lancer, les événements « obtenir 6 » et « obtenir 5 » sont disjoints : $X+Y$ compte les lancers qui donnent un 5 ou un 6. À chaque lancer, cette épreuve de Bernoulli a pour probabilité de succès $p=\frac{2}{6}=\frac{1}{3}$. Les $x$ lancers sont indépendants, donc $X+Y$ suit $\mathcal{B}\left(x\,;\,\frac{1}{3}\right)$.
**Étape 2 — Calculer la variance.**
$$V(X+Y)=x\times\frac{1}{3}\times\frac{2}{3}=\frac{2x}{9}.$$
**Étape 3 — Mettre en garde.**
$X$ et $Y$ ne sont pas indépendantes (si $X=x$, alors $Y=0$) : on ne peut pas écrire $V(X+Y)=V(X)+V(Y)$. D'ailleurs $V(X)=V(Y)=\frac{5x}{36}$ donnerait $\frac{5x}{18}\ne\frac{2x}{9}$.

> **Conclusion.** On obtient $V(X+Y)=\boxed{\frac{2x}{9}}$, soit [code]2*x/9[/code].`,
    r`**Étape 1 — Modéliser.**
$X$ compte les succès « face » dans $250$ épreuves de Bernoulli indépendantes de paramètre $p=0{,}36$ : $X$ suit $\mathcal{B}(250\,;\,0{,}36)$. Ainsi $E(X)=250\times0{,}36=90$ et $V(X)=250\times0{,}36\times0{,}64=57{,}6$.
**Étape 2 — Écart type de $X$.**
$$\sigma(X)=\sqrt{57{,}6}\approx7{,}59,$$
exprimé en nombre de faces.
**Étape 3 — Écart type de $F$.**
$F=\frac{X}{250}$, donc $V(F)=\frac{57{,}6}{250^2}=0{,}0009216$ et
$$\sigma(F)=\sqrt{0{,}0009216}\approx0{,}030.$$
**Étape 4 — Écarter les distracteurs.**
A donne la variance de $X$, pas son écart type ; B donne la variance de $F$ ; D double les deux écarts types. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\sigma(X)\approx 7{,}59$ faces et $\sigma(F)\approx 0{,}030$ ».`,
    r`**Étape 1 — Modéliser et calculer l'espérance.**
Les $200$ pièces sont prélevées de façon indépendante, chacune défectueuse avec la probabilité $p=0{,}05$ : $X$ suit $\mathcal{B}(200\,;\,0{,}05)$, A est vraie. On a $E(X)=200\times0{,}05=10$ pièces.
**Étape 2 — Calculer variance et écart type.**
$$V(X)=np(1-p)=200\times0{,}05\times0{,}95=9{,}5,$$
en pièces au carré, donc $\sigma(X)=\sqrt{9{,}5}\approx3{,}08$ pièces : C est vraie.
**Étape 3 — Interpréter et écarter B.**
En moyenne, un lot contient $10$ pièces défectueuses, avec une dispersion typique d'environ $3{,}1$ pièces : D est vraie. B confond variance et écart type (elle annonce $9{,}5$ pièces au lieu de $3{,}08$).

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
  ],
  "1re-variables-aleatoires-p10-s3": [
    r`**Étape 1 — Écrire la formule de l'espérance.**
Pour une variable $X$ prenant les valeurs $x_i$ avec les probabilités $p_i$, on a $E(X)=\sum_i x_i p_i$.

**Étape 2 — Appliquer à la variable donnée.**
On obtient
$$E(X)=0\times 0,2+1\times 0,5+2\times 0,3=0+0,5+0,6=1,1.$$

**Étape 3 — Contrôler.**
Les probabilités sommes à $0,2+0,5+0,3=1$, et $1,1$ est bien compris entre la plus petite valeur $0$ et la plus grande valeur $2$.

> **Conclusion.** On a $E(X)=\boxed{1.1}$.`,
    r`**Étape 1 — Rappeler la propriété de linéarité.**
Pour deux variables aléatoires $X$ et $Y$ définies sur le même univers fini, on a toujours $E(X+Y)=E(X)+E(Y)$.

**Étape 2 — Justifier l'absence d'hypothèse d'indépendance.**
La démonstration regroupe les issues selon les couples de valeurs prises par $(X,Y)$ et utilise seulement $P(X=x_i)=\sum_j p_{ij}$ et $P(Y=y_j)=\sum_i p_{ij}$ : aucune hypothèse d'indépendance n'intervient.

**Étape 3 — Conclure.**
L'égalité est donc vraie même lorsque $X$ et $Y$ sont dépendantes. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la linéarité.**
Pour toutes variables aléatoires $X$ et $Y$, $E(X+Y)=E(X)+E(Y)$.

**Étape 2 — Remplacer par les valeurs.**
On obtient
$$E(X+Y)=3+5=8.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $15$ est le produit $E(X)E(Y)$, $2$ est la différence $E(Y)-E(X)$ et $-2$ est $E(X)-E(Y)$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Utiliser $E(cX)=cE(X)$.**
Pour tout réel $c$ et toute variable aléatoire $X$, on a $E(cX)=cE(X)$.

**Étape 2 — Appliquer avec $c=4$.**
On obtient
$$E(4X)=4\times E(X)=4\times 2,5=10.$$

**Étape 3 — Vérifier sur un exemple.**
Si $X$ prend les valeurs $1$ et $4$ avec la probabilité $\frac12$ chacune, alors $E(X)=2,5$ et $4X$ prend les valeurs $4$ et $16$, d'espérance $\frac{4+16}{2}=10$.

> **Conclusion.** On a $E(4X)=\boxed{10}$.`,
    r`**Étape 1 — Appliquer $E(aX+b)=aE(X)+b$.**
Par linéarité, $E(3X+1)=3E(X)+E(1)=3E(X)+1$.

**Étape 2 — Remplacer par $E(X)=2$.**
On obtient
$$E(3X+1)=3\times 2+1=6+1=7.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $6$ oublie la constante $1$, $3$ est $E(X)+1$ et $16$ serait $E(16X)$ ou une erreur de produit. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Écrire $X-Y$ comme somme.**
On a $X-Y=X+(-Y)$. Par linéarité, $E(X-Y)=E(X)+E(-Y)=E(X)-E(Y)$.

**Étape 2 — Remplacer par les valeurs.**
On obtient
$$E(X-Y)=1,5-2,5=-1.$$

**Étape 3 — Interpréter.**
Le résultat est négatif car en moyenne $Y$ dépasse $X$ de $1$. Il n'est pas nécessaire de connaître les lois de $X$ et $Y$ ni de savoir si elles sont indépendantes. On peut aussi écrire $E(X-Y)=E(X)+E(-Y)$ et utiliser $E(-Y)=-E(Y)$.

> **Conclusion.** On a $E(X-Y)=\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la linéarité.**
Pour toutes variables $X$ et $Y$ et tous réels $a$ et $b$, $E(aX+bY)=aE(X)+bE(Y)$.

**Étape 2 — Appliquer avec $a=2$ et $b=3$.**
On obtient
$$E(2X+3Y)=2E(X)+3E(Y).$$

**Étape 3 — Conclure.**
Cette égalité est une conséquence directe de $E(cX)=cE(X)$ et de $E(X+Y)=E(X)+E(Y)$ ; elle ne demande aucune hypothèse d'indépendance. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître la loi binomiale.**
Si $X$ suit la loi binomiale de paramètres $n$ et $p$, son espérance vaut $E(X)=np$.

**Étape 2 — Appliquer avec $n=8$ et $p=0,25$.**
On obtient
$$E(X)=8\times 0,25=2.$$

**Étape 3 — Retrouver par la linéarité.**
En écrivant $X=X_1+\cdots+X_8$ où $X_i$ vaut $1$ en cas de succès avec la probabilité $0,25$, on a $E(X_i)=0,25$ et $E(X)=8\times 0,25=2$, ce qui confirme le résultat.

> **Conclusion.** On a $E(X)=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour tout réel $c$, $E(cX)=\sum_i cx_i p_i=c\sum_i x_i p_i=cE(X)$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : la linéarité $E(X+Y)=E(X)+E(Y)$ est vraie pour toutes variables $X$ et $Y$. Vraie.
D : $E(X-Y)=E(X-Y)=E(X)+E(-Y)=E(X)-E(Y)$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : avec $X=Y$ prenant les valeurs $0$ et $1$ avec la probabilité $\frac12$, on a $E(XY)=E(X)=\frac12$ alors que $E(X)E(Y)=\frac14$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(cX)=cE(X)$ pour tout réel $c$. », la proposition B : « $E(X+Y)=E(X)+E(Y)$ pour toutes variables $X$ et $Y$. » et la proposition D : « $E(X-Y)=E(X)-E(Y)$ pour toutes variables $X$ et $Y$. ».`,
    r`**Étape 1 — Reconnaître la loi binomiale.**
Une variable $X$ qui suit la loi binomiale de paramètres $n$ et $p$ a pour espérance $E(X)=np$.

**Étape 2 — Appliquer.**
Avec $n=20$ et $p=0,3$,
$$E(X)=20\times 0,3=6.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,3$ est le paramètre $p$, $3$ est $20\times 0,15$ et $60$ est $20\times 3$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Calculer $E(X)$.**
Le dé étant équilibré, chaque face a pour probabilité $\frac16$. Donc
$$E(X)=\frac{1+2+3+4+5+6}{6}=\frac{21}{6}=3,5.$$

**Étape 2 — Exprimer le gain net.**
Le gain net est $G=X-2$. Par linéarité,

$$E(G)=E(X)-2=3,5-2=1,5.$$

**Étape 3 — Interpréter.**
En moyenne, le joueur gagne $1,5$ euro par partie. Comme $E(G)>0$, le jeu est favorable au joueur, ce qui est cohérent avec une mise de $2$ euros inférieure à l'espérance $3,5$ du numéro obtenu.

> **Conclusion.** On a $E(G)=\boxed{1.5}$.`,
    r`**Étape 1 — Rappeler l'espérance d'une loi binomiale.**
Si $X\sim\mathcal{B}(n,p)$, alors $E(X)=np$, résultat obtenu par linéarité en décomposant $X$ en somme d'indicateurs de succès.

**Étape 2 — Appliquer avec $n=20$ et $p=0,2$.**
On obtient
$$E(X)=20\times 0,2=4.$$

**Étape 3 — Conclure.**
La valeur annoncée $4$ est exactement celle obtenue. On peut aussi retrouver ce résultat par linéarité : $X$ est la somme de $20$ variables de Bernoulli de paramètre $0,2$, chacune d'espérance $0,2$, donc $E(X)=20\times 0,2=4$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Déterminer la loi du gain.**
Il y a $3$ boules rouges sur $8$, donc $P(G=10)=\frac38$. Il y a $5$ boules blanches sur $8$, donc $P(G=-4)=\frac58$.

**Étape 2 — Calculer l'espérance.**
On obtient
$$E(G)=10\times\frac38+(-4)\times\frac58=\frac{30}{8}-\frac{20}{8}=\frac{10}{8}=1,25.$$

**Étape 3 — Vérifier.**
Les probabilités sommes à $\frac38+\frac58=1$ et la valeur $1,25$ est comprise entre $-4$ et $10$. Comme $E(G)>0$, le jeu est favorable au joueur.

> **Conclusion.** On a $E(G)=\boxed{1.25}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $E(X-Y)=E(X+(-Y))=E(X)+E(-Y)=E(X)-E(Y)$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : la linéarité s'étend par récurrence à $n$ variables : $E(X_1+\cdots+X_n)=E(X_1)+\cdots+E(X_n)$. Vraie.
C : $E(aX+b)=aE(X)+b$ par linéarité et $E(b)=b$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $X$ prend les valeurs $0$ et $2$ avec la probabilité $\frac12$ chacune, alors $E(X)=1$, $E(X^2)=2$ et $(E(X))^2=1\ne 2$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X-Y)=E(X)-E(Y)$ », la proposition B : « $E(X_1+\cdots+X_n)=E(X_1)+\cdots+E(X_n)$ » et la proposition C : « $E(aX+b)=aE(X)+b$ ».`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Soit $X$ le gain brut du billet. On a
$$E(X)=0\times 0,9+100\times 0,08+1000\times 0,02=0+8+20=28.$$

**Étape 2 — Passer au gain net.**
Le gain net est $G=X-30$. Par linéarité,

$$E(G)=E(X)-30=28-30=-2.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $28$ est l'espérance du gain brut, $30$ est le prix du billet et $2$ est l'opposé du résultat. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $-2$ ».`,
    r`**Étape 1 — Écrire $X$ comme une somme d'indicateurs.**
Pour chaque dé $i$ de $1$ à $10$, soit $X_i$ la variable qui vaut $1$ si le dé $i$ donne $6$ et $0$ sinon. Alors $X=X_1+\cdots+X_{10}$.

**Étape 2 — Calculer $E(X_i)$.**
Chaque dé est équilibré, donc $P(X_i=1)=\frac16$ et $E(X_i)=\frac16$.

**Étape 3 — Appliquer la linéarité.**
On obtient
$$E(X)=\sum_{i=1}^{10}E(X_i)=10\times\frac16=\frac53\approx 1,6667.$$
Les variables $X_i$ ne sont pas indépendantes, ce qui n'a aucune importance pour la linéarité.

> **Conclusion.** On a $E(X)\approx\boxed{1.6667}$.`,
    r`**Étape 1 — Rappeler le domaine de validité de la linéarité.**
L'égalité $E(X+Y)=E(X)+E(Y)$ est vraie pour toutes variables aléatoires $X$ et $Y$ définies sur le même univers, sans aucune hypothèse d'indépendance.

**Étape 2 — Construire un contre-exemple.**
Prenons $X$ qui vaut $0$ ou $1$ avec la probabilité $\frac12$ et $Y=1-X$. Alors $E(X)=E(Y)=\frac12$ et $X+Y=1$, donc $E(X+Y)=1=\frac12+\frac12$.

**Étape 3 — Conclure.**
La non-indépendance n'empêche donc pas la linéarité : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Exprimer $X$ à l'aide d'indicateurs.**
Pour $i$ de $1$ à $5$, soit $X_i$ la variable qui vaut $i$ si le jeton $i$ est tiré et $0$ sinon. Alors $X=X_1+\cdots+X_5$.

**Étape 2 — Calculer $E(X_i)$.**
Dans un tirage simultané de $3$ jetons parmi $5$, chaque jeton a la probabilité $\frac35$ d'être tiré. Donc $E(X_i)=i\times\frac35$.

**Étape 3 — Appliquer la linéarité.**
On obtient
$$E(X)=\sum_{i=1}^{5}i\times\frac35=\frac35\times(1+2+3+4+5)=\frac35\times 15=9.$$
On peut vérifier que l'espérance de la somme est aussi $\frac35$ de la somme totale $\frac{1+2+3+4+5}{1}=15$.

> **Conclusion.** On a $E(X)=\boxed{9}$.`,
    r`**Étape 1 — Décomposer la somme.**
Notons $D_i$ le numéro obtenu au dé $i$. Alors $S=D_1+\cdots+D_n$.

**Étape 2 — Calculer $E(D_i)$.**
Chaque dé est équilibré, donc
$$E(D_i)=\frac{1+2+3+4+5+6}{6}=\frac{21}{6}=\frac72.$$

**Étape 3 — Appliquer la linéarité.**
On obtient
$$E(S)=\sum_{i=1}^{n}E(D_i)=n\times\frac72=\frac{7n}{2}.$$
La valeur $3n$ serait l'espérance d'un dé à faces $1$ à $6$ centré à tort en $3$, $\frac72+n$ omet la distributivité et $6n$ est le maximum possible. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{7n}{2}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : la linéarité $E(X+Y)=E(X)+E(Y)$ est vraie pour toutes variables $X$ et $Y$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $E(5X-2)=5E(X)-E(2)=5E(X)-2$. Vraie.
C : pour $X\sim\mathcal{B}(30\,;\,0,4)$, $E(X)=30\times 0,4=12$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : avec $X$ prenant les valeurs $0$ et $2$ avec la probabilité $\frac12$ chacune, $E(X)=1$ et $E(X^2)=2\ne 1$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X+Y)=E(X)+E(Y)$ pour toutes variables $X$ et $Y$. », la proposition B : « $E(5X-2)=5E(X)-2$ pour toute variable $X$. » et la proposition C : « Si $X$ suit la loi binomiale de paramètres $n=30$ et $p=0,4$, alors $E(X)=12$. ».`,
  ],
  "1re-variables-aleatoires-p10-s4": [
    r`**Étape 1 — Rappeler le théorème d'additivité.**
Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.

**Étape 2 — Appliquer.**
On obtient
$$V(X+Y)=4+5=9.$$

**Étape 3 — Contrôler.**
La variance est toujours positive ou nulle : $9>0$ est cohérent. De plus $\sigma(X)=\sqrt{4}=2$ et $\sigma(Y)=\sqrt{5}$, et $\sigma(X+Y)=\sqrt{9}=3$, ce qui vérifie $\sigma(X+Y)^2=\sigma(X)^2+\sigma(Y)^2$.

> **Conclusion.** On a $V(X+Y)=\boxed{9}$.`,
    r`**Étape 1 — Développer la variance de la somme.**
Par la formule de König-Huygens, $V(X+Y)=E\bigl((X+Y)^2\bigr)-\bigl(E(X+Y)\bigr)^2=E(X^2)+2E(XY)+E(Y^2)-\bigl(E(X)+E(Y)\bigr)^2$.

**Étape 2 — Utiliser l'indépendance.**
Pour des variables indépendantes, $E(XY)=E(X)E(Y)$, donc les termes croisés s'annulent : $2E(XY)-2E(X)E(Y)=0$.

**Étape 3 — Conclure.**
Il reste $V(X+Y)=\bigl(E(X^2)-E(X)^2\bigr)+\bigl(E(Y^2)-E(Y)^2\bigr)=V(X)+V(Y)$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser $V(aX)=a^2V(X)$.**
Pour tout réel $a$ et toute variable aléatoire $X$, on a $V(aX)=a^2V(X)$.

**Étape 2 — Appliquer avec $a=3$.**
On obtient
$$V(3X)=3^2V(X)=9\times 2=18.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $6$ correspond à $3V(X)$ et non à $9V(X)$, $9$ est $3^2$, et $2$ est $V(X)$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $18$ ».`,
    r`**Étape 1 — Rappeler l'additivité pour des variables indépendantes.**
Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.

**Étape 2 — Calculer.**
On obtient
$$V(X+Y)=2,5+1,5=4.$$

**Étape 3 — Interpréter.**
Les variances s'ajoutent alors que les écarts types ne s'ajoutent pas : $\sigma(X)=\sqrt{2,5}$ et $\sigma(Y)=\sqrt{1,5}$ donnent $\sqrt{2,5}+\sqrt{1,5}\approx 2,81$, tandis que $\sigma(X+Y)=\sqrt{4}=2$.

> **Conclusion.** On a $V(X+Y)=\boxed{4}$.`,
    r`**Étape 1 — Reconnaître la loi binomiale.**
Si $X$ suit la loi binomiale de paramètres $n$ et $p$, alors $V(X)=np(1-p)$.

**Étape 2 — Appliquer avec $n=10$ et $p=0,3$.**
On obtient
$$V(X)=10\times 0,3\times 0,7=2,1.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $3$ est l'espérance $np$, $0,21$ omet le facteur $10$ et $7$ est $10\times 0,7$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $2,1$ ».`,
    r`**Étape 1 — Calculer la variance de la somme.**
Comme $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)=3+4=7$.

**Étape 2 — Passer à l'écart type.**
L'écart type est la racine carrée de la variance :
$$\sigma(X+Y)=\sqrt{7}\approx 2,6458.$$

**Étape 3 — Vérifier.**
On a bien $\sigma(X+Y)^2=7=V(X)+V(Y)$. L'arrondi à $10^{-4}$ de $\sqrt{7}=2,645751\ldots$ est $2,6458$.

> **Conclusion.** On a $\sigma(X+Y)\approx\boxed{2.6458}$.`,
    r`**Étape 1 — Écrire la définition de l'espérance du produit.**
Si $X$ et $Y$ sont indépendantes, $P(X=x_i \text{ et } Y=y_j)=P(X=x_i)P(Y=y_j)$ pour toutes valeurs $x_i$ et $y_j$.

**Étape 2 — Calculer $E(XY)$.**
On obtient
$$E(XY)=\sum_{i,j}x_iy_jP(X=x_i)P(Y=y_j)=\left(\sum_i x_iP(X=x_i)\right)\left(\sum_j y_jP(Y=y_j)\right)=E(X)E(Y).$$

**Étape 3 — Conclure.**
L'égalité $E(XY)=E(X)E(Y)$ est vraie pour des variables indépendantes. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître la loi binomiale.**
Une variable $X$ qui suit la loi binomiale de paramètres $n$ et $p$ a pour variance $V(X)=np(1-p)$.

**Étape 2 — Appliquer.**
Avec $n=50$ et $p=0,2$,
$$V(X)=50\times 0,2\times 0,8=8.$$

**Étape 3 — Vérifier la cohérence.**
On a $E(X)=50\times 0,2=10$ et $V(X)=8>0$. L'écart type vaut $\sigma(X)=\sqrt{8}\approx 2,83$, ce qui est plausible pour un nombre de succès compris entre $0$ et $50$.

> **Conclusion.** On a $V(X)=\boxed{8}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : c'est le théorème d'additivité de la variance pour des variables indépendantes. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $V(2X)=2^2V(X)=4V(X)$. Vraie.
C : ajouter une constante ne change pas la variance : $V(X+3)=V(X)$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $V(X-Y)=V(X)+(-1)^2V(Y)=V(X)+V(Y)$ et non $V(X)-V(Y)$. Avec $X$ et $Y$ indépendantes de variance $\frac14$, on obtient $V(X-Y)=\frac12\ne 0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$. », la proposition B : « $V(2X)=4V(X)$ pour toute variable $X$. » et la proposition C : « $V(X+3)=V(X)$ pour toute variable $X$. ».`,
    r`**Étape 1 — Utiliser les propriétés de la variance.**
Pour des variables indépendantes $X$ et $Y$ et des réels $a$ et $b$, $V(aX+bY)=a^2V(X)+b^2V(Y)$.

**Étape 2 — Appliquer avec $a=2$ et $b=-1$.**
On obtient
$$V(2X-Y)=2^2V(X)+(-1)^2V(Y)=4\times 3+5=12+5=17.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $7$ est $4+3$ ou $2+5$, $2$ est $5-3$ et $12$ est $4V(X)$ seul. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $17$ ».`,
    r`**Étape 1 — Se ramener à une somme de variables indépendantes.**
Les variables $3X$ et $-2Y$ sont indépendantes car $X$ et $Y$ le sont. Donc $V(3X-2Y)=V(3X)+V(-2Y)$.

**Étape 2 — Calculer chaque terme.**
On a $V(3X)=9V(X)=9\times 4=36$ et $V(-2Y)=4V(Y)=4\times 1=4$.

**Étape 3 — Additionner.**
On obtient
$$V(3X-2Y)=36+4=40.$$
Le signe moins ne joue aucun rôle grâce au carré dans $V(aX)=a^2V(X)$.

> **Conclusion.** On a $V(3X-2Y)=\boxed{40}$.`,
    r`**Étape 1 — Appliquer la formule de la variance binomiale.**
Pour $X\sim\mathcal{B}(n,p)$, on a $V(X)=np(1-p)$.

**Étape 2 — Calculer avec $n=20$ et $p=0,5$.**
On obtient
$$V(X)=20\times 0,5\times 0,5=5.$$

**Étape 3 — Conclure.**
La valeur annoncée est bien $5$ : l'affirmation est vraie. On peut aussi remarquer que $p(1-p)=0,25$ et $20\times 0,25=5$. L'espérance vaut $E(X)=20\times 0,5=10$, et l'écart type est $\sigma(X)=\sqrt{5}\approx 2,24$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier la loi de $X$.**
Chaque question est une épreuve de Bernoulli de paramètre $p=\frac15$, et les $20$ épreuves sont indépendantes. Donc $X$ suit la loi binomiale de paramètres $n=20$ et $p=\frac15$.

**Étape 2 — Appliquer la formule de la variance.**
On obtient
$$V(X)=np(1-p)=20\times\frac15\times\frac45=\frac{16}{5}=3,2.$$

**Étape 3 — Vérifier.**
L'espérance vaut $E(X)=20\times\frac15=4$ et la variance $3,2$ est positive. L'écart type vaut $\sigma(X)=\sqrt{3,2}\approx 1,79$.

> **Conclusion.** On a $V(X)=\boxed{3.2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $V(aX+b)=a^2V(X)$ pour tous réels $a$ et $b$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : c'est le théorème d'additivité pour des variables indépendantes. Vraie.
D : $V(X)=np(1-p)$ pour une loi binomiale. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : les écarts types ne s'ajoutent pas, ce sont les variances qui s'ajoutent. Avec $X$ et $Y$ indépendantes de variance $\frac14$, $\sigma(X+Y)=\sqrt{0,5}\approx 0,707$ alors que $\sigma(X)+\sigma(Y)=1$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(aX+b)=a^2V(X)$ pour tous réels $a$ et $b$. », la proposition B : « Si $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$. » et la proposition D : « Si $X$ suit la loi binomiale de paramètres $n$ et $p$, $V(X)=np(1-p)$. ».`,
    r`**Étape 1 — Utiliser l'additivité.**
Les variables $X$ et $2Y$ sont indépendantes, donc $V(X+2Y)=V(X)+V(2Y)$.

**Étape 2 — Calculer $V(2Y)$.**
On a $V(2Y)=2^2V(Y)=4\times 3=12$.

**Étape 3 — Conclure.**
On obtient
$$V(X+2Y)=5+12=17.$$
La valeur $11$ viendrait de $V(X)+2V(Y)$, $8$ de $V(X)+V(Y)$ et $23$ d'une addition avec $2V(X)$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $17$ ».`,
    r`**Étape 1 — Reconnaître la loi binomiale.**
Chaque dé donne la face $6$ avec la probabilité $\frac16$, indépendamment des autres. Le nombre $X$ de six obtenus suit donc la loi binomiale de paramètres $n=20$ et $p=\frac16$.

**Étape 2 — Appliquer la formule.**
On obtient
$$V(X)=np(1-p)=20\times\frac16\times\frac56=\frac{100}{36}=\frac{25}{9}\approx 2,7778.$$

**Étape 3 — Vérifier.**
L'espérance vaut $E(X)=\frac{20}{6}\approx 3,33$, du même ordre que l'écart type $\sigma(X)=\frac53\approx 1,67$. L'arrondi de $2,7777\ldots$ à $10^{-4}$ est $2,7778$.

> **Conclusion.** On a $V(X)\approx\boxed{2.7778}$.`,
    r`**Étape 1 — Rappeler l'hypothèse du théorème.**
L'égalité $V(X+Y)=V(X)+V(Y)$ n'est vraie en général que si $X$ et $Y$ sont indépendantes.

**Étape 2 — Construire un contre-exemple.**
Soit $X$ qui vaut $0$ ou $1$ avec la probabilité $\frac12$ et $Y=1-X$. Alors $V(X)=V(Y)=\frac14$ et $X+Y=1$ est constante, donc $V(X+Y)=0$.

**Étape 3 — Conclure.**
On a $0\ne\frac14+\frac14=\frac12$ : sans indépendance, la variance ne s'ajoute pas. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la variance de $S$.**
Les variables $X_i$ sont indépendantes et de variance $3$, donc
$$V(S)=V(X_1+\cdots+X_{10})=10\times 3=30.$$

**Étape 2 — Passer à $T=2S-5$.**
La variance est invariante par translation et $V(aS)=a^2V(S)$, donc
$$V(T)=V(2S-5)=2^2V(S)=4\times 30=120.$$

**Étape 3 — Vérifier.**
La constante $-5$ ne modifie pas la variance ; on aurait aussi pu écrire $V(T)=V(2S)=4V(S)=120$.

> **Conclusion.** On a $V(T)=\boxed{120}$.`,
    r`**Étape 1 — Calculer $E(X)$.**
On a $E(X)=1\times 0,2+2\times 0,5+3\times 0,3=0,2+1+0,9=2,1$.

**Étape 2 — Calculer $E(X^2)$.**
On a $E(X^2)=1^2\times 0,2+2^2\times 0,5+3^2\times 0,3=0,2+2+2,7=4,9$.

**Étape 3 — Appliquer la formule de König-Huygens.**
On obtient
$$V(X)=E(X^2)-\bigl(E(X)\bigr)^2=4,9-2,1^2=4,9-4,41=0,49.$$
Seule la proposition C correspond ; $0,7$ est l'écart type $\sigma(X)=\sqrt{0,49}$.

> **Conclusion.** La bonne réponse est la proposition C : « $0,49$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $V(X-Y)=V(X)+(-1)^2V(Y)=V(X)+V(Y)$ pour $X$ et $Y$ indépendantes. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $X\sim\mathcal{B}(n,p)$, $V(X)=np(1-p)$, donc $\sigma(X)=\sqrt{np(1-p)}$. Vraie.
C : $V(2X+1)=V(2X)=2^2V(X)=4V(X)$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : l'additivité de la variance exige l'indépendance ; avec $X$ et $Y=1-X$ où $V(X)=\frac14$, on a $V(X+Y)=V(1)=0\ne\frac12$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $X$ et $Y$ sont indépendantes, $V(X-Y)=V(X)+V(Y)$. », la proposition B : « Si $X$ suit la loi binomiale de paramètres $n$ et $p$, $\sigma(X)=\sqrt{np(1-p)}$. » et la proposition C : « $V(2X+1)=4V(X)$ pour toute variable $X$. ».`,
  ],
  "1re-variables-aleatoires-p10-s5": [
    r`**Étape 1 — Calculer $E(X)$.**
La variable $X$ vaut $0$ ou $1$ avec la probabilité $\frac12$ chacune, donc $E(X)=\frac12$.

**Étape 2 — Calculer $E(X^2)$.**
Comme $X^2=X$ (car $0^2=0$ et $1^2=1$), on a $E(X^2)=E(X)=\frac12$. On peut aussi retenir la formule $V(X)=p(1-p)$ pour une variable de Bernoulli de paramètre $p$.

**Étape 3 — Appliquer la formule de König-Huygens.**
On obtient
$$V(X)=E(X^2)-\bigl(E(X)\bigr)^2=\frac12-\frac14=\frac14=0,25.$$
On retrouve bien $p(1-p)=\frac12\times\frac12=\frac14$.

> **Conclusion.** On a $V(X)=\boxed{0.25}$.`,
    r`**Étape 1 — Exprimer $X+Y$.**
Par définition $Y=1-X$, donc $X+Y=X+(1-X)=1$ pour toutes les issues.

**Étape 2 — Interpréter.**
La variable $X+Y$ prend donc toujours la valeur $1$ : elle est constante (égale à $1$), et son espérance vaut $1$.

**Étape 3 — Conclure.**
Une variable constante a une variance nulle : $V(X+Y)=V(1)=0$. L'affirmation est vraie. On vérifie au passage que $V(X)+V(Y)=\frac12\ne 0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $V(X)$ et $V(Y)$.**
On a $V(X)=\frac14$. Comme $Y=1-X$, on a $V(Y)=V(1-X)=(-1)^2V(X)=\frac14$.

**Étape 2 — Additionner.**
On obtient
$$V(X)+V(Y)=\frac14+\frac14=\frac12=0,5.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,25$ est la variance de chaque variable, $1$ est $V(2X)$ et $0$ est la variance de $X+Y$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $0,5$ ».`,
    r`**Étape 1 — Identifier $X+Y$.**
Comme $Y=1-X$, on a $X+Y=1$ pour toutes les issues : la variable $X+Y$ est constante.

**Étape 2 — Calculer sa variance.**
Une variable constante a une variance nulle, donc
$$V(X+Y)=V(1)=0.$$

**Étape 3 — Comparer à $V(X)+V(Y)$.**
On a pourtant $V(X)=V(Y)=\frac14$, donc $V(X)+V(Y)=\frac12\ne 0$. C'est le contre-exemple du cours : sans indépendance, la variance ne s'ajoute pas.

> **Conclusion.** On a $V(X+Y)=\boxed{0}$.`,
    r`**Étape 1 — Calculer $P(X=1 \text{ et } Y=1)$.**
Si $X=1$, alors $Y=1-X=0$. Les événements $X=1$ et $Y=1$ ne peuvent pas se réaliser ensemble, donc $P(X=1 \text{ et } Y=1)=0$.

**Étape 2 — Calculer $P(X=1)P(Y=1)$.**
On a $P(X=1)=\frac12$ et $P(Y=1)=P(X=0)=\frac12$, donc $P(X=1)P(Y=1)=\frac12\times\frac12=\frac14$.

**Étape 3 — Comparer et éliminer les autres propositions.**
Comme $0\ne\frac14$, les variables $X$ et $Y$ ne sont pas indépendantes. De plus $E(X+Y)=E(1)=1\ne 0$ et $E(XY)=E(0)=0\ne\frac14$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « Non, car $P(X=1 \text{ et } Y=1)=0\ne P(X=1)P(Y=1)=\frac14$. ».`,
    r`**Étape 1 — Écrire $X+Y$.**
Comme $Y=X$, on a $X+Y=2X$.

**Étape 2 — Calculer la variance.**
On utilise $V(aX)=a^2V(X)$ avec $a=2$ et $V(X)=\frac14$ :
$$V(X+Y)=V(2X)=4\times\frac14=1.$$

**Étape 3 — Comparer à $V(X)+V(Y)$.**
On a $V(X)+V(Y)=\frac14+\frac14=\frac12\ne 1$ : les variables $Y=X$ et $X$ sont dépendantes et la variance de la somme n'est pas la somme des variances. On peut aussi vérifier que $X+Y$ prend les valeurs $0$ et $2$ avec la probabilité $\frac12$ chacune, d'espérance $1$ et de variance $\frac12(0-1)^2+\frac12(2-1)^2=1$.

> **Conclusion.** On a $V(X+Y)=\boxed{1}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
L'énoncé suppose $X$ et $Y$ dépendantes avec $V(X)=V(Y)=\frac14$, et il faudrait que $V(X+Y)$ vaille toujours $\frac12$.

**Étape 2 — Construire un contre-exemple.**
Prenons $X$ de Bernoulli de paramètre $\frac12$ et $Y=1-X$. Alors $V(X)=V(Y)=\frac14$ et $X+Y=1$ est constante, donc $V(X+Y)=0$.

**Étape 3 — Conclure.**
On obtient $0\ne\frac12$ : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Exprimer $X+Y$.**
Comme $Y=1-X$, on a $X+Y=1$ pour toutes les issues.

**Étape 2 — Prendre l'espérance.**
L'espérance d'une constante vaut la constante elle-même :
$$E(X+Y)=E(1)=1.$$

**Étape 3 — Vérifier par linéarité.**
On a aussi $E(X)=\frac12$ et $E(Y)=E(1-X)=1-\frac12=\frac12$, donc $E(X)+E(Y)=1$. La linéarité de l'espérance reste vraie, contrairement à l'additivité de la variance.

> **Conclusion.** On a $E(X+Y)=\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $X$ suit la loi de Bernoulli de paramètre $\frac12$, donc $V(X)=\frac12(1-\frac12)=\frac14$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $Y=1-X$ a la même variance que $X$, soit $\frac14$. Vraie.
C : $X+Y=1$ est constante, donc $V(X+Y)=0$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $V(X)+V(Y)=\frac14+\frac14=\frac12\ne 0=V(X+Y)$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)=\frac14$ », la proposition B : « $V(Y)=\frac14$ » et la proposition C : « $V(X+Y)=0$ ».`,
    r`**Étape 1 — Remplacer $Y$ par $1-X$.**
On a $2X+3Y=2X+3(1-X)=2X+3-3X=3-X$.

**Étape 2 — Calculer la variance.**
La variance est invariante par translation et $V(-X)=V(X)$, donc
$$V(2X+3Y)=V(3-X)=V(X)=\frac14=0,25.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $1$ est $V(X+Y)$ ou $V(X-Y)$, $0,5$ est $V(X)+V(Y)$ et $2,25$ est $3^2V(X)$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $0,25$ ».`,
    r`**Étape 1 — Remplacer $Y$ par $1-X$.**
On a $X-Y=X-(1-X)=2X-1$.

**Étape 2 — Calculer la variance.**
On utilise $V(aX+b)=a^2V(X)$ avec $a=2$ et $b=-1$ :
$$V(X-Y)=V(2X-1)=4V(X)=4\times\frac14=1.$$

**Étape 3 — Interpréter.**
L'écart type vaut $\sigma(X-Y)=1$. On remarque que $V(X-Y)=1$ alors que $V(X)+V(Y)=\frac12$ : comme pour la somme, l'additivité de la variance exige l'indépendance. Le résultat est cohérent avec $X-Y=2X-1$, qui vaut $-1$ ou $1$ avec la probabilité $\frac12$.

> **Conclusion.** On a $V(X-Y)=\boxed{1}$.`,
    r`**Étape 1 — Analyser le sens direct.**
Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$ : c'est le théorème du cours.

**Étape 2 — Chercher un contre-exemple à la réciproque.**
Prenons $X$ qui prend les valeurs $-1$, $0$ et $1$ avec la probabilité $\frac13$ chacune, et $Y=X^2$. Alors $E(X)=0$ et $E(XY)=E(X^3)=0=E(X)E(Y)$, donc $V(X+Y)=V(X)+V(Y)$.

**Étape 3 — Montrer que $X$ et $Y$ sont dépendantes.**
La valeur de $Y$ est entièrement déterminée par celle de $X$ : $P(Y=1 \text{ et } X=0)=0\ne P(Y=1)P(X=0)=\frac23\times\frac13$. Elles sont dépendantes. L'équivalence est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Remplacer $Y$ par $1-X$.**
On a $3X-Y=3X-(1-X)=4X-1$.

**Étape 2 — Calculer la variance.**
La variance est invariante par translation, donc
$$V(3X-Y)=V(4X-1)=4^2V(X)=16\times\frac14=4.$$

**Étape 3 — Contrôler.**
L'écart type vaut $\sigma(3X-Y)=2$. On peut aussi écrire $V(3X-Y)=V(3X)+V(-Y)+2\times\text{termes croisés}$ : l'absence d'indépendance modifie le résultat par rapport à $9V(X)+V(Y)=2,5$.

> **Conclusion.** On a $V(3X-Y)=\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$ d'après le théorème. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : avec $X$ de Bernoulli de paramètre $\frac12$ et $Y=1-X$, on a $V(X+Y)=0\ne\frac14+\frac14=\frac12$. Vraie.
D : en développant, $V(X+Y)=E(X^2)+2E(XY)+E(Y^2)-\bigl(E(X)+E(Y)\bigr)^2=V(X)+V(Y)+2E(XY)-2E(X)E(Y)$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : pour $Y=1-X$, $X+Y=1$ est constante, donc $V(X+Y)=0$ et non $\frac12$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$. », la proposition B : « Il existe des variables dépendantes $X$ et $Y$ telles que $V(X+Y)\ne V(X)+V(Y)$. » et la proposition D : « $V(X+Y)=V(X)+V(Y)+2E(XY)-2E(X)E(Y)$ pour toutes variables $X$ et $Y$. ».`,
    r`**Étape 1 — Calculer $V(X+Y)$ pour $Y=X$.**
On a $X+Y=2X$, donc $V(X+Y)=V(2X)=4V(X)=4\times\frac14=1$.

**Étape 2 — Calculer $V(X)+V(Y)$.**
On a $V(X)+V(Y)=\frac14+\frac14=\frac12$.

**Étape 3 — Faire la différence.**
On obtient
$$V(X+Y)-V(X)-V(Y)=1-\frac12=\frac12=0,5.$$
Cette différence non nulle traduit la dépendance entre $X$ et $Y$ : si elles étaient indépendantes, elle vaudrait $0$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $0,5$ ».`,
    r`**Étape 1 — Calculer $V(X)$.**
La variable $X$ est uniforme sur $\{-1,0,1\}$. On a $E(X)=0$ et $E(X^2)=\frac{1+0+1}{3}=\frac23$, donc $V(X)=\frac23$.

**Étape 2 — Calculer $V(Y)$ pour $Y=X^2$.**
La variable $Y$ vaut $1$ avec la probabilité $\frac23$ et $0$ avec la probabilité $\frac13$. Donc $E(Y)=\frac23$ et $E(Y^2)=E(Y)=\frac23$, d'où $V(Y)=\frac23-\frac49=\frac29$.

**Étape 3 — Calculer $V(X+Y)$.**
On a $E(XY)=E(X^3)=\frac{-1+0+1}{3}=0=E(X)E(Y)$. Ainsi
$$V(X+Y)=V(X)+V(Y)=\frac23+\frac29=\frac89\approx 0,8889.$$

> **Conclusion.** On a $V(X+Y)\approx\boxed{0.8889}$.`,
    r`**Étape 1 — Calculer $E(X+Y)$.**
Comme $Y=1-X$, on a $X+Y=1$ pour toutes les issues, donc $E(X+Y)=E(1)=1$.

**Étape 2 — Calculer $E(X)+E(Y)$.**
On a $E(X)=\frac12$ et $E(Y)=E(1-X)=1-\frac12=\frac12$, donc $E(X)+E(Y)=1$.

**Étape 3 — Conclure.**
Les deux membres sont égaux à $1$ : la linéarité de l'espérance fonctionne même sans indépendance, alors que l'additivité de la variance échoue pour ce même couple. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Développer $V(X+Y)$.**
Pour toutes variables $X$ et $Y$, $V(X+Y)=V(X)+V(Y)+2\bigl(E(XY)-E(X)E(Y)\bigr)$.

**Étape 2 — Remplacer par les valeurs.**
On obtient $3=4+1+2\bigl(E(XY)-E(X)E(Y)\bigr)$, soit $3=5+2\bigl(E(XY)-E(X)E(Y)\bigr)$.

**Étape 3 — Résoudre.**
On en déduit $2\bigl(E(XY)-E(X)E(Y)\bigr)=-2$, donc
$$E(XY)-E(X)E(Y)=-1.$$
Cette quantité négative traduit une dépendance entre $X$ et $Y$.

> **Conclusion.** On a $E(XY)-E(X)E(Y)=\boxed{-1}$.`,
    r`**Étape 1 — Exprimer $X+Y$.**
Comme $Y=2X+1$, on a $X+Y=X+2X+1=3X+1$.

**Étape 2 — Calculer la variance.**
La variance est invariante par translation et $V(aX)=a^2V(X)$ :
$$V(X+Y)=V(3X+1)=9V(X)=9\times 3=27.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $12$ est $V(X)+V(Y)=3+9$, $15$ est $3+4\times 3$ et $9$ est $V(Y)=4V(X)$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $27$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'additivité de la variance pour des variables indépendantes est le théorème du cours. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $Y=1-X$, $X+Y=1$ est constante, donc $V(X+Y)=0$. Vraie.
C : la linéarité $E(X+Y)=E(X)+E(Y)$ est vraie pour toutes variables $X$ et $Y$, sans hypothèse d'indépendance. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $V(X)=V(Y)=\frac14$, donc $V(X)+V(Y)=\frac12$, alors que $V(X+Y)=0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$. », la proposition B : « Si $X$ suit la loi de Bernoulli de paramètre $\frac12$ et $Y=1-X$, alors $V(X+Y)=0$. » et la proposition C : « $E(X+Y)=E(X)+E(Y)$ pour toutes variables $X$ et $Y$. ».`,
  ],
  "tle-sommes-va-independance-s0": [
    r`**Étape 1 — Rappeler la définition.**
Deux variables aléatoires $X$ et $Y$ sont indépendantes lorsque, pour toutes valeurs $x$ et $y$ possibles,
$$P\big((X=x)\cap(Y=y)\big) = P(X=x)\,P(Y=y).$$
On multiplie donc les probabilités des événements $\{X=x\}$ et $\{Y=y\}$ pour obtenir celle de leur intersection.

**Étape 2 — Écarter les distracteurs.**
La proposition A remplace le produit par une somme, ce qui est faux en général. La proposition C confond indépendance et égalité des lois. La proposition D utilise la réunion $\cup$ au lieu de l'intersection $\cap$.

**Étape 3 — Conclure.**
Seule la proposition B traduit exactement la définition du cours.

> **Conclusion.** La bonne réponse est la proposition B : « $P\big((X=x)\cap(Y=y)\big) = P(X=x)\,P(Y=y)$ pour toutes valeurs de $x$ et $y$ ».`,
    r`**Étape 1 — Calculer l'espérance de X.**
Par définition, $E(X) = 1\times\frac{1}{3} + 3\times\frac{2}{3} = \frac{1}{3} + 2 = \frac{7}{3}$.

**Étape 2 — Calculer l'espérance de Y.**
De même, $E(Y) = 0\times\frac{1}{4} + 4\times\frac{3}{4} = 3$.

**Étape 3 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes et admettent une espérance, on a
$$E(XY) = E(X)\,E(Y) = \frac{7}{3}\times 3 = 7.$$

**Étape 4 — Vérifier par la loi de XY.**
Le produit $XY$ vaut $0$ avec la probabilité $\frac{1}{4}$ (lorsque $Y=0$), $4$ avec la probabilité $\frac{1}{3}\times\frac{3}{4}=\frac{1}{4}$ et $12$ avec la probabilité $\frac{2}{3}\times\frac{3}{4}=\frac{1}{2}$. Ainsi $E(XY) = 4\times\frac{1}{4} + 12\times\frac{1}{2} = 1 + 6 = 7$.

> **Conclusion.** On obtient $E(XY) = \boxed{7}$.`,
    r`**Étape 1 — Identifier la propriété utilisée.**
Les variables $X$ et $Y$ sont indépendantes et possèdent une espérance. La propriété du cours affirme alors que $XY$ admet une espérance et que
$$E(XY) = E(X)\,E(Y).$$

**Étape 2 — Effectuer le calcul.**
On remplace par les valeurs données : $E(XY) = (-2)\times 5 = -10$.

**Étape 3 — Contrôler le signe.**
Le produit d'une espérance négative et d'une espérance positive est négatif : le résultat $-10$ est cohérent. Sans l'hypothèse d'indépendance, on ne pourrait pas utiliser cette formule.

> **Conclusion.** Ainsi $E(XY)=\boxed{-10}$, et la réponse attendue est « -10 ».`,
    r`**Étape 1 — Appliquer la propriété d'indépendance.**
Les variables $X$ et $Y$ sont indépendantes et admettent une espérance, donc $E(XY) = E(X)\,E(Y)$.

**Étape 2 — Remplacer et développer.**
On obtient
$$E(XY) = (a+1)\times 3 = 3a+3.$$

**Étape 3 — Vérifier sur deux exemples.**
Pour $a=2$, on a $E(X)=3$, donc $E(XY)=3\times 3=9$. La formule donne $3\times 2+3=9$, ce qui est cohérent. Pour $a=-1$, $E(X)=0$ et $E(XY)=0$, ce que confirme $3\times(-1)+3=0$.

> **Conclusion.** On obtient $E(XY)=\boxed{3a+3}$, soit [code]3*a+3[/code].`,
    r`**Étape 1 — Calculer les lois marginales.**
Pour $X$ : $P(X=1)=\frac{1}{6}+\frac{1}{3}=\frac{1}{2}$ et $P(X=2)=\frac{1}{4}+\frac{1}{4}=\frac{1}{2}$. Pour $Y$ : $P(Y=1)=\frac{1}{6}+\frac{1}{4}=\frac{5}{12}$ et $P(Y=3)=\frac{1}{3}+\frac{1}{4}=\frac{7}{12}$.

**Étape 2 — Tester la définition.**
On compare $P(X=1,Y=1)$ et $P(X=1)P(Y=1)$ :
$$P(X=1,Y=1)=\frac{1}{6}=\frac{4}{24} \quad\text{et}\quad P(X=1)P(Y=1)=\frac{1}{2}\times\frac{5}{12}=\frac{5}{24}.$$
Les deux valeurs diffèrent, donc $X$ et $Y$ ne sont pas indépendantes.

**Étape 3 — Écarter les distracteurs.**
B est fausse car l'égalité annoncée n'a pas lieu ; C confond somme des probabilités égale à $1$ et indépendance ; D est fausse car la définition ne fait pas intervenir les espérances.

> **Conclusion.** La bonne réponse est la proposition A : « $X$ et $Y$ ne sont pas indépendantes ».`,
    r`**Étape 1 — Calculer les espérances.**
$E(X) = -2\times\frac{1}{3} + 2\times\frac{2}{3} = -\frac{2}{3} + \frac{4}{3} = \frac{2}{3}$ et $E(Y) = 0\times\frac{1}{2} + 6\times\frac{1}{2} = 3$.

**Étape 2 — Appliquer la propriété.**
Comme $X$ et $Y$ sont indépendantes, $E(XY) = E(X)\,E(Y) = \frac{2}{3}\times 3 = 2$.

**Étape 3 — Vérifier directement.**
Le produit $XY$ prend les valeurs $0$ (si $Y=0$, probabilité $\frac{1}{2}$), $-12$ (probabilité $\frac{1}{3}\times\frac{1}{2}=\frac{1}{6}$) et $12$ (probabilité $\frac{2}{3}\times\frac{1}{2}=\frac{1}{3}$). Ainsi
$$E(XY) = 0\times\frac{1}{2} - 12\times\frac{1}{6} + 12\times\frac{1}{3} = -2 + 4 = 2.$$

> **Conclusion.** On obtient $E(XY) = \boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
La définition équivaut à $P\big((X\in A)\cap(Y\in B)\big)=P(X\in A)\,P(Y\in B)$ pour toutes parties $A$ et $B$ : A est vraie. Si de plus $X$ et $Y$ ont une espérance, le cours donne $E(XY)=E(X)\,E(Y)$ : B est vraie.

**Étape 2 — Chercher un contre-exemple pour C et D.**
On donne à $(X,Y)$ les trois couples $(-1,0)$, $(1,0)$ et $(0,1)$, équiprobables. Alors $E(X)=0$, $E(Y)=\frac{1}{3}$ et $XY=0$ toujours, donc $E(XY)=0=E(X)\,E(Y)$. Pourtant $P(X=0,Y=1)=\frac{1}{3}$ alors que $P(X=0)P(Y=1)=\frac{1}{3}\times\frac{1}{3}=\frac{1}{9}$ : $X$ et $Y$ ne sont pas indépendantes.

**Étape 3 — Conclure.**
Ainsi $E(XY)=E(X)E(Y)$ peut être vraie sans indépendance, et n'est pas toujours vraie : C et D sont fausses.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer E(X).**
$E(X) = (-1)\times(1-a) + 1\times a = -1 + a + a = 2a-1$.

**Étape 2 — Calculer E(Y).**
$E(Y) = 1\times\frac{1}{2} + 3\times\frac{1}{2} = 2$.

**Étape 3 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes,
$$E(XY) = E(X)\,E(Y) = (2a-1)\times 2 = 4a-2.$$

**Étape 4 — Vérifier pour deux valeurs de a.**
Pour $a=\frac{1}{2}$, $E(X)=0$ et $E(XY)=0$, ce que donne $4\times\frac{1}{2}-2=0$. Pour $a=1$ (cas limite), $X$ vaut $1$ avec la probabilité $1$, donc $E(XY)=E(Y)=2$, et $4\times 1-2=2$.

> **Conclusion.** On obtient $E(XY)=\boxed{4a-2}$, soit [code]4*a-2[/code].`,
    r`**Étape 1 — Déterminer les lois de X et de Y.**
$X$ est uniforme sur $\{-1\,;\,0\,;\,1\}$. Comme $Y=X^2$, $Y$ vaut $0$ lorsque $X=0$ (probabilité $\frac{1}{3}$) et $1$ lorsque $X=\pm 1$ (probabilité $\frac{2}{3}$).

**Étape 2 — Tester l'indépendance.**
On a $P(X=0,Y=1)=0$, car $X=0$ impose $Y=0$. En revanche,
$$P(X=0)\,P(Y=1)=\frac{1}{3}\times\frac{2}{3}=\frac{2}{9}\ne 0.$$
Donc $X$ et $Y$ ne sont pas indépendantes ; B est fausse.

**Étape 3 — Calculer les espérances.**
$E(X)=\frac{-1+0+1}{3}=0$ et $E(Y)=0\times\frac{1}{3}+1\times\frac{2}{3}=\frac{2}{3}$, donc $E(X)\,E(Y)=0$. Par ailleurs $E(XY)=E(X^3)=\frac{-1+0+1}{3}=0$.

**Étape 4 — Conclure.**
L'égalité $E(XY)=E(X)\,E(Y)$ est vraie ici sans indépendance : A et D sont fausses. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $X$ et $Y$ ne sont pas indépendantes, bien que $E(XY)=E(X)\,E(Y)$ ».`,
    r`**Étape 1 — Dresser la loi du produit XY.**
Le produit $XY$ prend les valeurs suivantes :
- $-1$, avec la probabilité $\frac{1}{6}$ (cas $X=1$, $Y=-1$) ;
- $2$, avec la probabilité $\frac{1}{12}$ (cas $X=1$, $Y=2$) ;
- $-4$, avec la probabilité $\frac{1}{3}$ (cas $X=4$, $Y=-1$) ;
- $8$, avec la probabilité $\frac{5}{12}$ (cas $X=4$, $Y=2$).

**Étape 2 — Calculer l'espérance.**
$$E(XY) = (-1)\times\frac{1}{6} + 2\times\frac{1}{12} + (-4)\times\frac{1}{3} + 8\times\frac{5}{12}.$$
$$E(XY) = -\frac{1}{6} + \frac{1}{6} - \frac{4}{3} + \frac{10}{3} = 2.$$

**Étape 3 — Vérifier que la loi est complète.**
La somme des probabilités vaut $\frac{1}{6}+\frac{1}{12}+\frac{1}{3}+\frac{5}{12}=1$. Les variables ne sont pas indépendantes : $P(X=1)P(Y=-1)=\frac{1}{4}\times\frac{1}{2}=\frac{1}{8}\ne\frac{1}{6}$. On ne pouvait donc pas utiliser $E(X)E(Y)$.

> **Conclusion.** On obtient $E(XY) = \boxed{2}$.`,
    r`**Étape 1 — Déterminer la loi de Y.**
Comme $Y=2X$, on a $P(Y=2)=P(X=1)=\frac{1}{2}$ et $P(Y=4)=P(X=2)=\frac{1}{2}$.

**Étape 2 — Tester l'indépendance sur un événement.**
Considérons les événements $\{X=1\}$ et $\{Y=2\}$. D'une part, $X=1$ entraîne $Y=2$, donc
$$P(X=1,Y=2)=P(X=1)=\frac{1}{2}.$$
D'autre part,
$$P(X=1)\,P(Y=2)=\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}.$$
Comme $\frac{1}{2}\ne\frac{1}{4}$, la définition de l'indépendance n'est pas vérifiée.

**Étape 3 — Interpréter.**
Connaître $X$ détermine complètement $Y$ : les deux variables sont liées, elles ne sont pas indépendantes.

> **Conclusion.** Les variables $X$ et $Y$ ne sont pas indépendantes : la réponse est « non ».`,
    r`**Étape 1 — Calculer les lois marginales.**
$P(X=1)=\frac{1}{6}+\frac{1}{6}=\frac{1}{3}$, donc $P(X=0)=\frac{2}{3}$. De même $P(Y=1)=\frac{1}{6}+\frac{1}{6}=\frac{1}{3}$ et $P(Y=0)=\frac{2}{3}$. La proposition A est vraie.

**Étape 2 — Tester l'indépendance.**
$P(X=0,Y=0)=\frac{1}{2}$, tandis que $P(X=0)\,P(Y=0)=\frac{2}{3}\times\frac{2}{3}=\frac{4}{9}$. Comme $\frac{1}{2}\ne\frac{4}{9}$, les variables $X$ et $Y$ ne sont pas indépendantes : B est fausse.

**Étape 3 — Calculer les espérances.**
Le produit $XY$ vaut $1$ seulement lorsque $X=1$ et $Y=1$, donc $E(XY)=1\times\frac{1}{6}=\frac{1}{6}$ : C est vraie. Enfin $E(X)=\frac{1}{3}$ et $E(Y)=\frac{1}{3}$, donc $E(X)\,E(Y)=\frac{1}{9}\ne\frac{1}{6}$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer E(X) et E(Y).**
Comme $X$ prend les valeurs $-1$ et $1$ avec $P(X=-1)=1-p$,
$$E(X)=(-1)\times(1-p)+1\times p = 2p-1.$$
De même, $E(Y)=(-1)\times(1-q)+1\times q = 2q-1$.

**Étape 2 — Utiliser l'indépendance.**
Les variables $X$ et $Y$ sont indépendantes, donc
$$E(XY)=E(X)\,E(Y)=(2p-1)(2q-1).$$

**Étape 3 — Développer et vérifier.**
$(2p-1)(2q-1)=4pq-2p-2q+1$, ce qui correspond à la proposition D. Pour $p=q=\frac{1}{2}$, on obtient $1-1-1+1=0$, cohérent avec $E(X)=E(Y)=0$. Les propositions A, B et C sont trois développements erronés.

> **Conclusion.** La bonne réponse est la proposition D : « $4pq-2p-2q+1$ ».`,
    r`**Étape 1 — Calculer E(X).**
$$E(X)=1\times\frac{1}{2}+2\times\frac{1}{4}+4\times\frac{1}{4}=\frac{1}{2}+\frac{1}{2}+1=2.$$

**Étape 2 — Calculer E(Y) en fonction de a.**
$$E(Y)=(-1)\times\frac{1}{3}+a\times\frac{2}{3}=\frac{2a-1}{3}.$$

**Étape 3 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes,
$$E(XY)=E(X)\,E(Y)=2\times\frac{2a-1}{3}=\frac{4a-2}{3}.$$

**Étape 4 — Vérifier pour deux valeurs de a.**
Pour $a=2$, $E(Y)=\frac{-1+4}{3}=1$ et $E(XY)=2$ ; la formule donne $\frac{8-2}{3}=2$. Pour $a=\frac{1}{2}$, $E(Y)=0$ et la formule donne bien $0$.

> **Conclusion.** On obtient $E(XY)=\boxed{\frac{4a-2}{3}}$, soit [code](4*a-2)/3[/code].`,
    r`**Étape 1 — Calculer E(XY).**
$X$ et $Y$ sont indépendantes, donc $E(XY)=E(X)\,E(Y)=2\times 3=6$.

**Étape 2 — Vérifier A et C.**
Par linéarité de l'espérance, $E(2XY)=2E(XY)=2\times 6=12$ : A est vraie. De même, $E(XY+1)=E(XY)+1=6+1=7$ : C est vraie.

**Étape 3 — Vérifier B.**
La variable $X^2$ est une fonction de $X$. Pour toutes parties $A$ et $B$ de valeurs possibles, $\{X^2\in A\}$ est de la forme $\{X\in A'\}$, donc l'indépendance de $X$ et $Y$ entraîne celle de $X^2$ et $Y$. Ainsi $E(X^2Y)=E(X^2)\,E(Y)=3E(X^2)$ : B est vraie.

**Étape 4 — Réfuter D.**
$(X+Y)^2=X^2+2XY+Y^2$, donc $E\big((X+Y)^2\big)=E(X^2)+2E(XY)+E(Y^2)=E(X^2)+E(Y^2)+12$, qui diffère toujours de $E(X^2)+E(Y^2)$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Développer le carré.**
Pour tous réels $X$ et $Y$, $(X+Y)^2=X^2+2XY+Y^2$.

**Étape 2 — Calculer E(XY).**
$X$ et $Y$ sont indépendantes, donc $E(XY)=E(X)\,E(Y)=2\times 3=6$.

**Étape 3 — Appliquer la linéarité de l'espérance.**
$$E\big((X+Y)^2\big)=E(X^2)+2E(XY)+E(Y^2)=6+2\times 6+12=30.$$

**Étape 4 — Contrôler.**
On peut aussi écrire $E\big((X+Y)^2\big)=E(X^2)+E(Y^2)+2E(X)E(Y)=6+12+12=30$. Le terme croisé $2E(X)E(Y)=12$ ne doit pas être oublié : l'oublier donnerait $18$, qui est faux ici.

> **Conclusion.** On obtient $E\big((X+Y)^2\big)=\boxed{30}$.`,
    r`**Étape 1 — Déterminer la loi du couple (Z,X).**
Les quatre couples $(X,Y)$ sont équiprobables (probabilité $\frac{1}{4}$). Comme $Z=XY$ : $(X,Y)=(1,1)$ donne $(Z,X)=(1,1)$ ; $(-1,-1)$ donne $(1,-1)$ ; $(1,-1)$ donne $(-1,1)$ ; $(-1,1)$ donne $(-1,-1)$.

**Étape 2 — Comparer les probabilités.**
$Z$ et $X$ sont donc uniformes sur $\{-1\,;\,1\}$. Pour tous $z,x\in\{-1\,;\,1\}$, les quatre cas donnent $P(Z=z,X=x)=\frac{1}{4}=P(Z=z)\,P(X=x)$. Par exemple,
$$P(Z=1,X=1)=P(X=1,Y=1)=\frac{1}{4}=\frac{1}{2}\times\frac{1}{2}=P(Z=1)\,P(X=1).$$

**Étape 3 — Écarter les distracteurs.**
La définition est vérifiée : $Z$ est indépendante de $X$, proposition B. A et C sont fausses d'après les calculs. D est fausse : l'indépendance de $X$ et $Y$ et les lois marginales fixent la loi du couple.

> **Conclusion.** La bonne réponse est la proposition B : « $Z$ est indépendante de $X$ ».`,
    r`**Étape 1 — Décrire l'univers.**
Il y a $5\times 4=20$ tirages ordonnés $(i,j)$ deux à deux distincts, tous équiprobables, chacun de probabilité $\frac{1}{20}$.

**Étape 2 — Calculer E(XY) par sommation.**
$$E(XY)=\frac{1}{20}\sum_{i\ne j} ij.$$
Or $\sum_{i\ne j} ij = \left(\sum_{i=1}^{5} i\right)^2 - \sum_{i=1}^{5} i^2 = 15^2 - 55 = 225 - 55 = 170$.

**Étape 3 — Conclure et vérifier.**
Ainsi $E(XY)=\frac{170}{20}=8{,}5$. On vérifie que $X$ et $Y$ ne sont pas indépendantes : $E(X)=E(Y)=3$, donc $E(X)E(Y)=9\ne 8{,}5$. D'ailleurs $P(X=1,Y=1)=0$ alors que $P(X=1)P(Y=1)=\frac{1}{25}$.

> **Conclusion.** On obtient $E(XY)=\boxed{8.5}$.`,
    r`**Étape 1 — Calculer E(X).**
$X$ prend chacune des $n$ valeurs $1,2,\ldots,n$ avec la probabilité $\frac{1}{n}$, donc
$$E(X)=\frac{1}{n}\times\frac{n(n+1)}{2}=\frac{n+1}{2}.$$
La variable $Y$ suit la même loi, donc $E(Y)=\frac{n+1}{2}$.

**Étape 2 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes,
$$E(XY)=E(X)\,E(Y)=\left(\frac{n+1}{2}\right)^2=\frac{(n+1)^2}{4}.$$

**Étape 3 — Vérifier pour n = 3.**
Pour $n=3$, $X$ et $Y$ sont uniformes sur $\{1\,;\,2\,;\,3\}$, d'espérance $2$, donc $E(XY)=4$. La formule donne $\frac{(3+1)^2}{4}=\frac{16}{4}=4$, ce qui est cohérent.

> **Conclusion.** On obtient $E(XY)=\boxed{\frac{(n+1)^2}{4}}$, soit [code](n+1)^2/4[/code].`,
    r`**Étape 1 — Étudier l'indépendance de X et Y.**
Si $X=6$, alors $Y=D_1+D_2=6+D_2\ge 7$, donc $P(X=6,Y=2)=0$. Or $P(X=6)=\frac{1}{6}$ et $P(Y=2)=P(D_1=1,D_2=1)=\frac{1}{36}$, d'où $P(X=6)P(Y=2)=\frac{1}{216}\ne 0$. Ainsi $X$ et $Y$ ne sont pas indépendantes.

**Étape 2 — Calculer E(XY).**
On écrit $XY=D_1(D_1+D_2)=D_1^2+D_1D_2$. Les dés sont indépendants, donc $E(D_1D_2)=E(D_1)E(D_2)=\frac{7}{2}\times\frac{7}{2}=\frac{49}{4}$. De plus $E(D_1^2)=\frac{1+4+9+16+25+36}{6}=\frac{91}{6}$.

**Étape 3 — Additionner et comparer.**
$$E(XY)=\frac{91}{6}+\frac{49}{4}=\frac{182}{12}+\frac{147}{12}=\frac{329}{12}.$$
On remarque que $E(X)E(Y)=\frac{7}{2}\times 7=\frac{294}{12}\ne\frac{329}{12}$ : les propositions A, C et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $X$ et $Y$ ne sont pas indépendantes et $E(XY)=\frac{329}{12}$ ».`,
  ],
  "tle-sommes-va-independance-s1": [
    r`**Étape 1 — Rappeler la formule de la covariance.**
Pour toutes variables aléatoires $X$ et $Y$, $\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.

**Étape 2 — Remplacer par les valeurs données.**
On a $E(X)E(Y)=2\times3=6$, donc $\operatorname{Cov}(X,Y)=7-6=1$. La proposition B est donc la bonne.

**Étape 3 — Écarter les distracteurs.**
La proposition A ($-1$) inverse l'ordre de la soustraction ; la proposition C ($13$) additionne $7$ et $6$ ; la proposition D ($6$) donne seulement le produit $E(X)E(Y)$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes, $\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=0$.

**Étape 2 — Appliquer la formule de la variance d'une somme.**
Pour toutes variables aléatoires, $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$. Ici le terme de covariance est nul, donc $V(X+Y)=V(X)+V(Y)=3+5$.

**Étape 3 — Conclure.**
On obtient $V(X+Y)=8$ : pour deux variables indépendantes, les variances s'additionnent, contrairement aux espérances qui s'additionnent toujours.

> **Conclusion.** On a $V(X+Y)=\boxed{8}$.`,
    r`**Étape 1 — Interpréter le signe de la covariance.**
La covariance $\operatorname{Cov}(X,Y)=E\big((X-E(X))(Y-E(Y))\big)$ mesure le sens de variation conjoint de $X$ et $Y$ : quand les deux variables ont tendance à varier dans le même sens, les écarts $X-E(X)$ et $Y-E(Y)$ sont le plus souvent de même signe.

**Étape 2 — En déduire le signe.**
Leur produit est alors positif en moyenne, donc $\operatorname{Cov}(X,Y)>0$ : la covariance est de signe positif.

**Étape 3 — Préciser le cas contraire.**
Si les variables varient en sens contraire, le produit est négatif en moyenne et la covariance est négative. La covariance dépend des unités choisies, mais son signe, lui, est conservé.

> **Conclusion.** La covariance est de signe « positif ».`,
    r`**Étape 1 — Appliquer la formule des transformations affines.**
Pour tous réels $a$, $b$, $c$, $d$, $\operatorname{Cov}(aX+b,cY+d)=ac\,\operatorname{Cov}(X,Y)$. Ici $a=2$, $b=1$, $c=5$ et $d=-3$.

**Étape 2 — Calculer le coefficient.**
Le coefficient vaut $a\times c=2\times5=10$. Les constantes $b$ et $d$ n'interviennent pas, car ajouter une constante ne change pas les écarts à la moyenne.

**Étape 3 — Conclure.**
Ainsi $\operatorname{Cov}(2X+1,\,5Y-3)=10\,\operatorname{Cov}(X,Y)=10c$.

> **Conclusion.** On obtient $\boxed{10c}$, soit [code]10*c[/code].`,
    r`**Étape 1 — Écrire la formule de $V(X+Y)$.**
Pour toutes variables aléatoires $X$ et $Y$, $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.

**Étape 2 — Remplacer par les valeurs.**
On obtient $V(X+Y)=4+9+2\times(-2)=13-4=9$. La proposition C est donc vraie.

**Étape 3 — Écarter les distracteurs.**
La proposition A ($17$) correspond à $4+9+4$, soit un changement de signe de la covariance ; la proposition D ($13$) oublie le terme $2\operatorname{Cov}(X,Y)$ ; la proposition B ($5$) soustrait les variances au lieu de les ajouter.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Calculer les espérances.**
Un indicateur ne prend que les valeurs $0$ et $1$, donc $E(X)=P(X=1)=0{,}6$ et $E(Y)=P(Y=1)=0{,}5$. De plus, $XY$ vaut $1$ exactement lorsque $X=1$ et $Y=1$, donc $E(XY)=P(X=1,Y=1)=0{,}4$.

**Étape 2 — Appliquer la formule de la covariance.**
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=0{,}4-0{,}6\times0{,}5=0{,}4-0{,}3=0{,}1$.

**Étape 3 — Interpréter le résultat.**
La covariance est positive : les deux indicateurs ont tendance à se produire ensemble, puisque $0{,}4>0{,}3$.

> **Conclusion.** On obtient $\operatorname{Cov}(X,Y)=\boxed{0{,}1}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
En développant, $\operatorname{Cov}(X,X)=E(X^2)-E(X)^2=V(X)$ : A est vraie. La covariance est linéaire en chaque variable, donc $\operatorname{Cov}(X+Y,Z)=\operatorname{Cov}(X,Z)+\operatorname{Cov}(Y,Z)$ : D est vraie.

**Étape 2 — Vérifier la proposition B.**
La formule des transformations affines donne $\operatorname{Cov}(2X,3Y)=6\operatorname{Cov}(X,Y)$ : B est vraie.

**Étape 3 — Réfuter la proposition C.**
La covariance dépend des unités : en passant des mètres aux centimètres, elle est multipliée par $10000$. C est fausse.

> **Conclusion.** La proposition A est vraie (« $\operatorname{Cov}(X,X)=V(X)$ »), la proposition B est vraie (« $\operatorname{Cov}(2X,3Y)=6\operatorname{Cov}(X,Y)$ ») et la proposition D est vraie (« $\operatorname{Cov}(X+Y,Z)=\operatorname{Cov}(X,Z)+\operatorname{Cov}(Y,Z)$ ») ; la proposition C est fausse.`,
    r`**Étape 1 — Utiliser l'indépendance.**
Comme $X$ et $Y$ sont indépendantes, $\operatorname{Cov}(X,Y)=0$. La formule de la variance d'une somme donne donc $V(X+Y)=V(X)+V(Y)$.

**Étape 2 — Remplacer $V(Y)$ par $3v$.**
On obtient $V(X+Y)=v+3v=4v$.

**Étape 3 — Contrôler sur un exemple.**
Si $v=2$, alors $V(X)=2$ et $V(Y)=6$, donc $V(X+Y)=8$, ce qui correspond bien à $4v=8$.

> **Conclusion.** On obtient $V(X+Y)=\boxed{4v}$, soit [code]4*v[/code].`,
    r`**Étape 1 — Calculer espérances et variances de $X$ et $Y$.**
Pour un indicateur de paramètre $p$, l'espérance vaut $p$ et la variance $p(1-p)$. Ainsi $E(X)=0{,}4$, $V(X)=0{,}4\times0{,}6=0{,}24$, $E(Y)=0{,}5$ et $V(Y)=0{,}5\times0{,}5=0{,}25$.

**Étape 2 — Calculer la covariance.**
$E(XY)=P(X=1,Y=1)=0{,}1$, donc $\operatorname{Cov}(X,Y)=0{,}1-0{,}4\times0{,}5=0{,}1-0{,}2=-0{,}1$.

**Étape 3 — Appliquer la formule de la variance d'une somme.**
$V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)=0{,}24+0{,}25-0{,}2=0{,}29$, proposition D. La proposition A oublie la covariance, la proposition B change son signe et la proposition C retranche $0{,}4$ au lieu de retrancher $0{,}2$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}29$ ».`,
    r`**Étape 1 — Écrire la formule générale pour trois variables.**
$V(X_1+X_2+X_3)=V(X_1)+V(X_2)+V(X_3)+2\big(\operatorname{Cov}(X_1,X_2)+\operatorname{Cov}(X_1,X_3)+\operatorname{Cov}(X_2,X_3)\big)$.

**Étape 2 — Calculer la somme des variances.**
$V(X_1)+V(X_2)+V(X_3)=2+3+4=9$.

**Étape 3 — Calculer la somme des covariances.**
$\operatorname{Cov}(X_1,X_2)+\operatorname{Cov}(X_1,X_3)+\operatorname{Cov}(X_2,X_3)=1-0{,}5+0{,}5=1$.

**Étape 4 — Conclure.**
Ainsi $V(X_1+X_2+X_3)=9+2\times1=11$.

> **Conclusion.** On obtient $V(X_1+X_2+X_3)=\boxed{11}$.`,
    r`**Étape 1 — Appliquer la formule des transformations affines.**
Pour tous réels $a$ et $c$, $\operatorname{Cov}(aX,cY)=ac\,\operatorname{Cov}(X,Y)$. Ici $a=100$ et $c=100$, donc $\operatorname{Cov}(X',Y')=100\times100\,\operatorname{Cov}(X,Y)$.

**Étape 2 — Calculer.**
$\operatorname{Cov}(X',Y')=10000\times(-6)=-60000$.

**Étape 3 — Écarter les distracteurs.**
La proposition B multiplie seulement par $100$ ; la proposition C multiplie par $10^6$ ; la proposition D oublie que la covariance dépend des unités choisies. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « $-60000$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $X$ et $Y$ sont indépendantes, alors $\operatorname{Cov}(X,Y)=0$, donc $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)=V(X)+V(Y)$ : A est vraie.

**Étape 2 — Vérifier la proposition C.**
On écrit $X-Y=X+(-Y)$ et $\operatorname{Cov}(X,-Y)=-\operatorname{Cov}(X,Y)$, d'où $V(X-Y)=V(X)+V(Y)-2\operatorname{Cov}(X,Y)$ : C est vraie.

**Étape 3 — Réfuter B et D.**
La nullité de la covariance n'entraîne pas l'indépendance : B est fausse. Enfin $V(X+Y)=V(X)+V(Y)$ n'est vrai que si $\operatorname{Cov}(X,Y)=0$ : D est fausse en général.

> **Conclusion.** La proposition A est vraie (« $V(X+Y)=V(X)+V(Y)$ ») et la proposition C est vraie (« $V(X-Y)=V(X)+V(Y)-2\operatorname{Cov}(X,Y)$ ») ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer $V(X+Y)$.**
$V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)=5+5+2\times2=14$.

**Étape 2 — Calculer $V(X-Y)$.**
Comme $\operatorname{Cov}(X,-Y)=-\operatorname{Cov}(X,Y)=-2$, on a $V(X-Y)=V(X)+V(Y)-2\operatorname{Cov}(X,Y)=5+5-4=6$.

**Étape 3 — Additionner et écarter les distracteurs.**
$V(X+Y)+V(X-Y)=14+6=20$, proposition B. La proposition A ($28$) ajoute le terme croisé au lieu de le retrancher dans le second calcul ; la proposition C ($10$) donne $V(X)+V(Y)$ ; la proposition D ($24$) compte mal le terme croisé.

> **Conclusion.** La bonne réponse est la proposition B : « $20$ ».`,
    r`**Étape 1 — Développer par bilinéarité.**
$\operatorname{Cov}(2X+Y,\,X-2Y)=2\operatorname{Cov}(X,X)-4\operatorname{Cov}(X,Y)+\operatorname{Cov}(Y,X)-2\operatorname{Cov}(Y,Y)$.

**Étape 2 — Utiliser la symétrie et les valeurs données.**
On sait que $\operatorname{Cov}(X,X)=V(X)=a$, $\operatorname{Cov}(Y,Y)=V(Y)=3a$ et $\operatorname{Cov}(X,Y)=\operatorname{Cov}(Y,X)=a$. En remplaçant : $2a-4a+a-2\times3a$.

**Étape 3 — Réduire.**
$2a-4a+a-6a=-7a$.

**Étape 4 — Contrôler.**
Pour $a=1$, les termes valent $2-4+1-6=-7$, ce qui confirme le coefficient.

> **Conclusion.** On obtient $\operatorname{Cov}(2X+Y,\,X-2Y)=\boxed{-7a}$, soit [code]-7*a[/code].`,
    r`**Étape 1 — Rappeler ce que l'indépendance implique.**
Si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$, donc $\operatorname{Cov}(X,Y)=0$. L'implication directe est vraie.

**Étape 2 — Chercher un contre-exemple à la réciproque.**
Soit $X$ uniforme sur $\{-1\,;\,0\,;\,1\}$ et $Y=X^2$. Les variables sont dépendantes, car $Y$ est déterminée par $X$. Pourtant $E(X)=0$ et $E(XY)=E(X^3)=0$, donc $\operatorname{Cov}(X,Y)=0$.

**Étape 3 — Conclure.**
Une covariance nulle n'entraîne pas l'indépendance : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer les espérances de $X$, $X^2$ et $X^3$.**
Chaque valeur a pour probabilité $\frac{1}{4}$. Ainsi $E(X)=\frac{1+2+3+4}{4}=\frac{5}{2}$, $E(X^2)=\frac{1+4+9+16}{4}=\frac{15}{2}$ et $E(X^3)=\frac{1+8+27+64}{4}=25$.

**Étape 2 — Exprimer $E(XY)$.**
Comme $Y=X^2$, on a $XY=X^3$, donc $E(XY)=E(X^3)=25$.

**Étape 3 — Appliquer la formule de la covariance.**
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=25-\frac{5}{2}\times\frac{15}{2}=25-\frac{75}{4}=\frac{25}{4}=6{,}25$.

**Étape 4 — Vérifier.**
La covariance est positive : quand $X$ augmente, $X^2$ augmente aussi.

> **Conclusion.** On obtient $\operatorname{Cov}(X,X^2)=\boxed{6{,}25}$.`,
    r`**Étape 1 — Calculer $V(2X+Y)$.**
$V(2X+Y)=4V(X)+V(Y)+4\operatorname{Cov}(X,Y)=4+1+4\rho=5+4\rho$.

**Étape 2 — Calculer $V(X-2Y)$.**
$V(X-2Y)=V(X)+4V(Y)-4\operatorname{Cov}(X,Y)=1+4-4\rho=5-4\rho$.

**Étape 3 — Additionner.**
$V(2X+Y)+V(X-2Y)=(5+4\rho)+(5-4\rho)=10$, proposition A : les termes en $\rho$ s'annulent. Les propositions B et C oublient que l'un des deux termes croisés est négatif ; la proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Par bilinéarité, $\operatorname{Cov}(X+Y,X-Y)=V(X)-\operatorname{Cov}(X,Y)+\operatorname{Cov}(Y,X)-V(Y)=V(X)-V(Y)$ : A est vraie.

**Étape 2 — Vérifier C et D.**
$\operatorname{Cov}(2X+3,4Y-1)=2\times4\,\operatorname{Cov}(X,Y)=8\operatorname{Cov}(X,Y)$ : C est vraie. Si $X$ et $Y$ sont indépendantes, $\operatorname{Cov}(X,Y)=0$ et $V(X-Y)=V(X)+V(Y)$ : D est vraie.

**Étape 3 — Réfuter B.**
On a $V(3X)=3^2V(X)=9V(X)$, et non $3V(X)$ : B est fausse.

> **Conclusion.** La proposition A est vraie (« $\operatorname{Cov}(X+Y,X-Y)=V(X)-V(Y)$ »), la proposition C est vraie (« $\operatorname{Cov}(2X+3,4Y-1)=8\operatorname{Cov}(X,Y)$ ») et la proposition D est vraie (« $V(X-Y)=V(X)+V(Y)$ ») ; la proposition B est fausse.`,
    r`**Étape 1 — Calculer la variance de chaque indicateur.**
Pour tout $i$, $E(X_i)=P(X_i=1)=\frac{1}{2}$ et $V(X_i)=\frac{1}{2}\left(1-\frac{1}{2}\right)=\frac{1}{4}$.

**Étape 2 — Calculer chaque covariance.**
Pour $i\ne j$, $E(X_iX_j)=P(X_i=1,X_j=1)=\frac{1}{3}$, donc $\operatorname{Cov}(X_i,X_j)=\frac{1}{3}-\frac{1}{2}\times\frac{1}{2}=\frac{1}{12}$.

**Étape 3 — Appliquer la formule générale.**
$V(S)=V(X_1)+V(X_2)+V(X_3)+2\sum_{1\le i<j\le 3}\operatorname{Cov}(X_i,X_j)=\frac{3}{4}+2\times3\times\frac{1}{12}=\frac{3}{4}+\frac{1}{2}=\frac{5}{4}$.

> **Conclusion.** On obtient $V(S)=\boxed{1{,}25}$.`,
    r`**Étape 1 — Écrire la formule générale.**
$V(S_n)=\sum_{i=1}^{n}V(X_i)+2\sum_{1\le i<j\le n}\operatorname{Cov}(X_i,X_j)$.

**Étape 2 — Compter les termes.**
Il y a $n$ variances, chacune égale à $4$, donc $\sum_{i=1}^{n}V(X_i)=4n$. Il y a $\frac{n(n-1)}{2}$ paires $\{i\,;\,j\}$ avec $i<j$, chacune de covariance $1$, donc le second terme vaut $2\times\frac{n(n-1)}{2}=n(n-1)$.

**Étape 3 — Simplifier.**
$V(S_n)=4n+n(n-1)=4n+n^2-n=n^2+3n$.

**Étape 4 — Contrôler pour $n=2$.**
La formule donne $4+6=10$ ; directement, $V(X_1+X_2)=4+4+2\times1=10$. Cela confirme le résultat.

> **Conclusion.** On obtient $V(S_n)=\boxed{n^2+3n}$, soit [code]n^2+3*n[/code].`,
  ],
  "tle-sommes-va-independance-s2": [
    r`**Étape 1 — Rappeler la définition du coefficient de corrélation.**
Lorsque $\sigma(X)>0$ et $\sigma(Y)>0$, le coefficient de corrélation linéaire de $X$ et $Y$ est
$$\rho(X,Y)=\frac{\operatorname{Cov}(X,Y)}{\sigma(X)\,\sigma(Y)}.$$

**Étape 2 — Appliquer la formule.**
Ici $\operatorname{Cov}(X,Y)=-3$, $\sigma(X)=2$ et $\sigma(Y)=3$, donc
$$\rho(X,Y)=\frac{-3}{2\times3}=-\frac{1}{2}=-0{,}5.$$

**Étape 3 — Contrôler le résultat.**
Le résultat est bien compris entre $-1$ et $1$ et son signe est négatif, comme celui de la covariance : la liaison linéaire entre $X$ et $Y$ est donc de sens contraire.

> **Conclusion.** On obtient $\rho(X,Y)=\boxed{-0{,}5}$.`,
    r`**Étape 1 — Énoncer les propriétés de $\rho$.**
Le coefficient de corrélation linéaire $\rho(X,Y)$ est un nombre sans unité, compris entre $-1$ et $1$ (inégalité de Cauchy-Schwarz), et son signe est celui de la covariance. La proposition A est donc exacte.

**Étape 2 — Écarter la proposition B.**
Le coefficient a le même signe que la covariance, et non le signe opposé : B est fausse.

**Étape 3 — Écarter les propositions C et D.**
Un coefficient nul signifie seulement qu'il n'y a pas de liaison linéaire : cela n'implique pas l'indépendance, donc C est fausse. Enfin $\rho=1$ correspond à $Y=aX+b$ avec $a>0$, tandis que $\rho=-1$ correspond à $a<0$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\rho(X,Y)$ est un nombre sans unité, compris entre $-1$ et $1$. »`,
    r`**Étape 1 — Identifier une fonction affine de $X$.**
On a $Y=aX+b$ avec $a=-3$ et $b=5$. Comme $a<0$, la transformation est affine décroissante.

**Étape 2 — Calculer la covariance et l'écart type.**
Par linéarité de la covariance, $\operatorname{Cov}(X,Y)=-3\,V(X)$, et $\sigma(Y)=\lvert a\rvert\,\sigma(X)=3\,\sigma(X)$.

**Étape 3 — Former le quotient.**
Ainsi
$$\rho(X,Y)=\frac{-3\,V(X)}{\sigma(X)\times 3\,\sigma(X)}=-\frac{3\,\sigma(X)^2}{3\,\sigma(X)^2}=-1.$$
On retrouve le cas $\rho=-1$, caractéristique d'une relation affine décroissante.

> **Conclusion.** La réponse est « -1 » : en effet $\rho(X,Y)=\boxed{-1}$.`,
    r`**Étape 1 — Reconnaître un tirage sans remise.**
L'urne contient $N=5$ boules dont $K=2$ rouges, donc $p=\frac{K}{N}=\frac{2}{5}$. Les variables $X_1$ et $X_2$ suivent la loi de Bernoulli de paramètre $p$.

**Étape 2 — Appliquer la formule de la covariance.**
Pour $i\ne j$, $\operatorname{Cov}(X_i,X_j)=-\frac{p(1-p)}{N-1}$. Ici $p(1-p)=\frac{2}{5}\times\frac{3}{5}=\frac{6}{25}$ et $N-1=4$, donc
$$\operatorname{Cov}(X_1,X_2)=-\frac{6/25}{4}=-\frac{6}{100}=-0{,}06.$$

**Étape 3 — Interpréter le signe.**
La covariance est négative : le tirage d'une boule rouge diminue la probabilité que la suivante soit rouge elle aussi.

> **Conclusion.** On obtient $\operatorname{Cov}(X_1,X_2)=\boxed{-0{,}06}$.`,
    r`**Étape 1 — Utiliser la bilinéarité de la covariance.**
Pour tous réels $a$, $b$ et toute variable $Y$, $\operatorname{Cov}(aX+b,Y)=a\,\operatorname{Cov}(X,Y)$. Les constantes additives disparaissent dans la covariance.

**Étape 2 — Développer le calcul.**
On écrit $\operatorname{Cov}(2X+3,\,-4Y+1)=2\times(-4)\,\operatorname{Cov}(X,Y)+2\times\operatorname{Cov}(X,1)+3\times\operatorname{Cov}(1,-4Y)$. Or $\operatorname{Cov}(X,1)=\operatorname{Cov}(1,Y)=0$, donc
$$\operatorname{Cov}(2X+3,\,-4Y+1)=-8\,\operatorname{Cov}(X,Y)=-8c.$$

**Étape 3 — Contrôler sur un exemple.**
Si $\operatorname{Cov}(X,Y)=1$, alors $2X$ et $-4Y$ ont une covariance égale à $-8$, ce qui est cohérent avec $c=1$.

> **Conclusion.** On obtient $\operatorname{Cov}(2X+3,\,-4Y+1)=\boxed{-8c}$, soit [code]-8*c[/code].`,
    r`**Étape 1 — Exprimer la variance d'une somme.**
Pour toutes variables aléatoires $X$ et $Y$, on a $V(X+Y)=V(X)+V(Y)+2\,\operatorname{Cov}(X,Y)$.

**Étape 2 — Isoler la covariance.**
On a $21=4+25+2\,\operatorname{Cov}(X,Y)$, donc $2\,\operatorname{Cov}(X,Y)=21-29=-8$, soit $\operatorname{Cov}(X,Y)=-4$.

**Étape 3 — Calculer le coefficient de corrélation.**
Les écarts types sont $\sigma(X)=\sqrt{4}=2$ et $\sigma(Y)=\sqrt{25}=5$. Ainsi
$$\rho(X,Y)=\frac{-4}{2\times5}=-\frac{2}{5}=-0{,}4.$$
Le résultat est bien compris entre $-1$ et $1$ et son signe est négatif.

> **Conclusion.** On obtient $\rho(X,Y)=\boxed{-0{,}4}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $i\ne j$, on a $\operatorname{Cov}(X_i,X_j)=-\frac{p(1-p)}{N-1}$ avec $p=\frac{K}{N}$. Comme $0<K<N$, on a $0<p<1$, donc $p(1-p)>0$ et la covariance est strictement négative : A est vraie. Une covariance non nulle interdit l'indépendance, donc $X_1$ et $X_2$ ne sont pas indépendantes : B est fausse.

**Étape 2 — Vérifier la proposition C.**
En sommant les variances et les covariances, $V(S_m)=mp(1-p)+2\binom{m}{2}\left(-\frac{p(1-p)}{N-1}\right)=mp(1-p)\frac{N-m}{N-1}$ : C est vraie.

**Étape 3 — Vérifier la proposition D.**
Si $m=N$, le facteur $\frac{N-m}{N-1}$ est nul. On tire alors toutes les boules, donc $S_N=K$ de façon certaine et $V(S_N)=0$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Traduire l'événement.**
L'événement $(X_1=1)\cap(X_2=1)$ signifie que les deux boules tirées sont rouges.

**Étape 2 — Utiliser la formule du cours.**
Pour $i\ne j$, $P\big((X_i=1)\cap(X_j=1)\big)=\frac{K(K-1)}{N(N-1)}$. Ici $N=20$ et $K=8$, donc
$$P\big((X_1=1)\cap(X_2=1)\big)=\frac{8\times7}{20\times19}=\frac{56}{380}=\frac{14}{95}.$$

**Étape 3 — Écarter les distracteurs.**
A est obtenu en remettant la boule : $\left(\frac{2}{5}\right)^2=\frac{4}{25}$. C est la probabilité qu'un seul tirage soit rouge, $\frac{2}{5}$. D est la probabilité conditionnelle que le second tirage soit rouge sachant que le premier l'est, $\frac{7}{19}$, et non la probabilité des deux.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{14}{95}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $N=10$, $K=4$ et $m=4$. La probabilité qu'une boule tirée soit rouge vaut $p=\frac{K}{N}=\frac{4}{10}=\frac{2}{5}$.

**Étape 2 — Appliquer la formule de la variance.**
Pour un tirage sans remise,
$$V(S_m)=mp(1-p)\frac{N-m}{N-1}.$$
Ici $p(1-p)=\frac{2}{5}\times\frac{3}{5}=\frac{6}{25}$, donc
$$V(S_4)=4\times\frac{6}{25}\times\frac{10-4}{10-1}=\frac{24}{25}\times\frac{6}{9}=\frac{24}{25}\times\frac{2}{3}=\frac{16}{25}=0{,}64.$$

**Étape 3 — Comparer au tirage avec remise.**
Avec remise, la variance vaudrait $4\times\frac{6}{25}=\frac{24}{25}=0{,}96$. Sans remise, elle est plus petite, car le facteur $\frac{N-m}{N-1}=\frac{2}{3}$ est inférieur à $1$.

> **Conclusion.** On obtient $V(S_4)=\boxed{0{,}64}$.`,
    r`**Étape 1 — Reconnaître le cadre.**
Il s'agit d'un tirage sans remise dans une urne de $N=5$ boules dont $K=2$ rouges, avec $m$ tirages. On a $p=\frac{K}{N}=\frac{2}{5}$.

**Étape 2 — Appliquer puis simplifier la formule.**
La formule du cours donne
$$V(S_m)=mp(1-p)\frac{N-m}{N-1}=m\times\frac{2}{5}\times\frac{3}{5}\times\frac{5-m}{4}=\frac{6m(5-m)}{100}=\frac{3m(5-m)}{50}.$$

**Étape 3 — Contrôler aux bornes.**
Pour $m=1$, on obtient $\frac{3\times1\times4}{50}=\frac{12}{50}=0{,}24$, qui est bien $p(1-p)=\frac{6}{25}$. Pour $m=5$, on obtient $0$, ce qui est cohérent puisque toutes les boules sont tirées.

> **Conclusion.** On obtient $V(S_m)=\boxed{\dfrac{3m(5-m)}{50}}$, soit [code]3*m*(5-m)/50[/code].`,
    r`**Étape 1 — Rappeler ce que signifie $\rho(X,Y)=0$.**
Comme $\sigma(X)>0$ et $\sigma(Y)>0$, $\rho(X,Y)=0$ équivaut à $\operatorname{Cov}(X,Y)=0$. Cela signifie seulement qu'il n'y a pas de liaison linéaire entre $X$ et $Y$, et non que les variables sont indépendantes.

**Étape 2 — Construire un contre-exemple.**
Soit $X$ uniforme sur $\{-2,-1,0,1,2\}$ et $Y=X^2$. Alors $E(X)=0$, $E(Y)=\frac{4+1+0+1+4}{5}=2$ et $E(XY)=E(X^3)=\frac{-8-1+0+1+8}{5}=0$. Ainsi $\operatorname{Cov}(X,Y)=0-0\times2=0$, donc $\rho(X,Y)=0$ puisque $\sigma(X)>0$ et $\sigma(Y)>0$.

**Étape 3 — Conclure.**
Pourtant $Y=X^2$ est entièrement déterminée par $X$ : les variables sont dépendantes, mais leur dépendance n'est pas affine. La réponse est donc négative.

> **Conclusion.** La réponse est « non » : un coefficient nul exclut seulement une liaison linéaire.`,
    r`**Étape 1 — Vérifier les hypothèses de la définition.**
Le coefficient $\rho(X,Y)$ n'est défini que si $\sigma(X)>0$ et $\sigma(Y)>0$. Or $X$ est constante égale à $3$, donc $V(X)=0$ et $\sigma(X)=0$.

**Étape 2 — Conclure sur la définition.**
Le quotient $\frac{\operatorname{Cov}(X,Y)}{\sigma(X)\sigma(Y)}$ serait une division par zéro : il n'a aucun sens. La proposition D est donc exacte.

**Étape 3 — Écarter les autres propositions.**
Affirmer $\rho(X,Y)=0$ (A) ou $\rho(X,Y)=\pm1$ (B, C) suppose que $\rho$ est défini, ce qui est faux ici. De plus $\rho=-1$ correspondrait à $a<0$ et $\rho=1$ à $a>0$, pas à $a=0$.

> **Conclusion.** La bonne réponse est la proposition D : « $\rho(X,Y)$ n'est pas défini, car $\sigma(X)=0$ ».`,
    r`**Étape 1 — Calculer la covariance des indicateurs.**
L'urne contient $N=9$ boules dont $K=4$ rouges, donc $p=\frac{4}{9}$ et $p(1-p)=\frac{4}{9}\times\frac{5}{9}=\frac{20}{81}$. Pour $i\ne j$,
$$\operatorname{Cov}(X_1,X_2)=-\frac{p(1-p)}{N-1}=-\frac{20/81}{8}=-\frac{5}{162}.$$

**Étape 2 — Calculer les écarts types.**
Chaque $X_i$ suit une loi de Bernoulli de paramètre $p=\frac{4}{9}$, donc $V(X_i)=p(1-p)=\frac{20}{81}$ et $\sigma(X_1)=\sigma(X_2)=\sqrt{\frac{20}{81}}$. Ainsi $\sigma(X_1)\sigma(X_2)=\frac{20}{81}=\frac{40}{162}$.

**Étape 3 — Former le quotient.**
$$\rho(X_1,X_2)=\frac{-5/162}{40/162}=-\frac{5}{40}=-\frac{1}{8}=-0{,}125.$$
Plus généralement, $\rho(X_i,X_j)=-\frac{1}{N-1}=-\frac{1}{8}$ : la corrélation ne dépend pas de $K$.

> **Conclusion.** On obtient $\rho(X_1,X_2)=\boxed{-0{,}125}$.`,
    r`**Étape 1 — Identifier la proportion de rouges.**
La moitié des $n$ boules sont rouges, donc $p=\frac{1}{2}$ et $p(1-p)=\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$.

**Étape 2 — Appliquer la formule de la covariance.**
Pour $i\ne j$, $\operatorname{Cov}(X_i,X_j)=-\frac{p(1-p)}{N-1}$ avec ici $N=n$. On obtient donc
$$\operatorname{Cov}(X_1,X_2)=-\frac{1/4}{n-1}=-\frac{1}{4(n-1)}.$$

**Étape 3 — Contrôler pour $n=6$.**
Pour $n=6$, la formule donne $-\frac{1}{4\times5}=-\frac{1}{20}$. Or $p(1-p)=\frac{1}{4}$ et $\operatorname{Cov}(X_1,X_2)=-\frac{1/4}{5}=-\frac{1}{20}$ : le calcul est cohérent. La covariance est bien négative pour tout $n\ge2$.

> **Conclusion.** On obtient $\operatorname{Cov}(X_1,X_2)=\boxed{-\dfrac{1}{4(n-1)}}$, soit [code]-1/(4*(n-1))[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $X$ et $Y$ sont indépendantes, alors $\operatorname{Cov}(X,Y)=0$, donc $\rho(X,Y)=0$ puisque $\sigma(X)\sigma(Y)>0$ : A est vraie. La réciproque est fausse : avec $X$ uniforme sur $\{-3,-2,-1,0,1,2,3\}$ et $Y=X^2$, on a $\operatorname{Cov}(X,Y)=0$ et $\rho(X,Y)=0$, pourtant $Y$ dépend de $X$. B est fausse.

**Étape 2 — Vérifier les propositions C et D.**
L'égalité $\rho(X,Y)=-1$ correspond au cas où les points sont alignés sur une droite $Y=aX+b$ de pente $a<0$ : C est vraie. Enfin, l'inégalité de Cauchy-Schwarz donne $\lvert\rho(X,Y)\rvert\le1$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Rappeler la formule de $V(S_m)$.**
Pour un tirage sans remise de $m$ boules parmi $N$ dont $K$ rouges, avec $p=\frac{K}{N}$, chaque $X_i$ suit une loi de Bernoulli de paramètre $p$ et pour $i\ne j$, $\operatorname{Cov}(X_i,X_j)=-\frac{p(1-p)}{N-1}$.

**Étape 2 — Sommer variances et covariances.**
$$V(S_m)=mp(1-p)+2\binom{m}{2}\left(-\frac{p(1-p)}{N-1}\right)=mp(1-p)\left(1-\frac{m-1}{N-1}\right)=mp(1-p)\frac{N-m}{N-1}.$$

**Étape 3 — Écarter les autres propositions.**
A est la variance dans le cas d'un tirage avec remise. B et D divisent par $N$ au lieu de $N-1$ : seul le dénominateur $N-1$ est correct. De plus $\frac{N-m}{N-1}\le1$, donc $V(S_m)\le mp(1-p)$, et non l'inverse.

> **Conclusion.** La bonne réponse est la proposition C : « $mp(1-p)\dfrac{N-m}{N-1}$ ».`,
    r`**Étape 1 — Calculer la covariance.**
Par bilinéarité de la covariance, les constantes additives disparaissent :
$$\operatorname{Cov}(3X+2,\,-2Y+1)=3\times(-2)\,\operatorname{Cov}(X,Y)=-6\,\operatorname{Cov}(X,Y).$$

**Étape 2 — Calculer les écarts types.**
On a $\sigma(3X+2)=\lvert3\rvert\,\sigma(X)=3\,\sigma(X)$ et $\sigma(-2Y+1)=\lvert-2\rvert\,\sigma(Y)=2\,\sigma(Y)$. Ces deux écarts types sont strictement positifs.

**Étape 3 — Former le quotient.**
$$\rho(3X+2,-2Y+1)=\frac{-6\,\operatorname{Cov}(X,Y)}{3\,\sigma(X)\times2\,\sigma(Y)}=-\frac{\operatorname{Cov}(X,Y)}{\sigma(X)\,\sigma(Y)}=-\rho(X,Y)=-r.$$
Le coefficient garde la même valeur absolue, mais son signe change à cause du coefficient $-2$.

> **Conclusion.** On obtient $\rho(3X+2,\,-2Y+1)=\boxed{-r}$, soit [code]-r[/code].`,
    r`**Étape 1 — Calculer les moments de $X$ et de $Y$.**
$X$ est uniforme sur $\{-2,-1,0,1,2\}$, donc $E(X)=0$ et $E(X^2)=\frac{4+1+0+1+4}{5}=2$, d'où $V(X)=2$. La loi de $X$ étant symétrique, $E(X^3)=0$, d'où $\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=0$. Enfin $E(Y)=2$ et $E(Y^2)=E(X^4)=\frac{16+1+0+1+16}{5}=\frac{34}{5}$, donc $V(Y)=\frac{34}{5}-4=\frac{14}{5}$.

**Étape 2 — Calculer la covariance de $X+Y$ et $X-Y$.**
Par bilinéarité, $\operatorname{Cov}(X+Y,X-Y)=V(X)-\operatorname{Cov}(X,Y)+\operatorname{Cov}(X,Y)-V(Y)=V(X)-V(Y)=2-\frac{14}{5}=-\frac{4}{5}$.

**Étape 3 — Calculer les variances puis le coefficient.**
Comme $\operatorname{Cov}(X,Y)=0$, on a $V(X+Y)=V(X-Y)=V(X)+V(Y)=\frac{24}{5}$. Ainsi $\sigma(X+Y)\sigma(X-Y)=\frac{24}{5}$ et
$$\rho(X+Y,X-Y)=\frac{-4/5}{24/5}=-\frac{1}{6}.$$

> **Conclusion.** La bonne réponse est la proposition A : « $-\dfrac{1}{6}$ ».`,
    r`**Étape 1 — Modéliser avec deux indicateurs.**
Pour $i=1,2$, soit $X_i$ l'indicateur « la $i$-ième boule est rouge ». Alors $X=X_1+X_2$ et $Y=X_1$. Ici $N=10$, $K=6$, donc $p=\frac{3}{5}$ et $p(1-p)=\frac{6}{25}$.

**Étape 2 — Calculer variances et covariance.**
On a $V(X_1)=V(X_2)=\frac{6}{25}$ et $\operatorname{Cov}(X_1,X_2)=-\frac{p(1-p)}{N-1}=-\frac{6}{225}=-\frac{2}{75}$. Donc $V(X)=\frac{12}{25}-\frac{4}{75}=\frac{32}{75}$ et $V(Y)=V(X_1)=\frac{6}{25}=\frac{18}{75}$. Enfin
$$\operatorname{Cov}(X,Y)=\operatorname{Cov}(X_1+X_2,X_1)=V(X_1)+\operatorname{Cov}(X_2,X_1)=\frac{18}{75}-\frac{2}{75}=\frac{16}{75}.$$

**Étape 3 — Former le coefficient de corrélation.**
$$\rho(X,Y)=\frac{16/75}{\sqrt{(32/75)\times(18/75)}}=\frac{16/75}{24/75}=\frac{2}{3}.$$

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{2}{3}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $S_m$ suivait une loi binomiale, les tirages seraient indépendants. Or pour $i\ne j$, $\operatorname{Cov}(X_i,X_j)=-\frac{p(1-p)}{N-1}<0$, donc $X_1$ et $X_2$ ne sont pas indépendantes. A est fausse.

**Étape 2 — Vérifier la proposition B.**
On a $P\big((X_i=1)\cap(X_j=1)\big)=\frac{K(K-1)}{N(N-1)}$, d'où $\operatorname{Cov}(X_i,X_j)=\frac{K(K-1)}{N(N-1)}-\frac{K^2}{N^2}=-\frac{p(1-p)}{N-1}$. B est vraie.

**Étape 3 — Vérifier les propositions C et D.**
La formule $V(S_m)=mp(1-p)\frac{N-m}{N-1}$ donne, pour $2\le m\le N$, un facteur $\frac{N-m}{N-1}<1$, donc $V(S_m)<mp(1-p)$ : C est vraie. Si $m=N$, toutes les boules sont tirées : $S_N=K$ avec probabilité $1$ et $V(S_N)=0$ : D est vraie.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
  ],
  "tle-sommes-va-independance-s3": [
    r`**Étape 1 — Calculer les espérances de $X$ et de $Y$.**
$X$ suit la loi uniforme sur cinq valeurs : chaque valeur a pour probabilité $\frac{1}{5}$. On a $E(X)=\frac{-2-1+0+1+2}{5}=0$ et $E(Y)=E(X^2)=\frac{4+1+0+1+4}{5}=2$.
**Étape 2 — Calculer $E(XY)$.**
Comme $Y=X^2$, on a $XY=X^3$. Les valeurs de $X^3$ sont $-8$, $-1$, $0$, $1$ et $8$, de somme nulle, donc $E(XY)=\frac{-8-1+0+1+8}{5}=0$.
**Étape 3 — En déduire la covariance et écarter les distracteurs.**
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=0-0\times2=0$. La proposition D vaut $2=E(Y)$ et non la covariance ; B et C ne correspondent à aucun calcul correct. Notons que $Y=X^2$ dépend de $X$ : covariance nulle ne signifie pas indépendance.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Exprimer $X+Y$.**
Comme $Y=X$, on a $X+Y=2X$. La somme n'est donc pas une somme de deux variables indépendantes : $X$ et $Y$ sont parfaitement liées.
**Étape 2 — Utiliser la variance d'un multiple.**
Pour tout réel $a$, $V(aX)=a^2V(X)$. Ici $V(X+Y)=V(2X)=2^2V(X)=4\times3=12$.
**Étape 3 — Contrôler par la formule de la covariance.**
$\operatorname{Cov}(X,Y)=\operatorname{Cov}(X,X)=V(X)=3$, donc $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)=3+3+2\times3=12$. L'additivité $V(X)+V(Y)=6$ serait fausse ici : les variables sont dépendantes.

> **Conclusion.** On obtient $V(X+Y)=\boxed{12}$.`,
    r`**Étape 1 — Rappeler la propriété vraie.**
Si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$. C'est la propriété d'indépendance du cours : la covariance est alors nulle.
**Étape 2 — Raisonner par contraposée.**
La contraposée de « indépendantes $\Rightarrow$ $E(XY)=E(X)E(Y)$ » est « $E(XY)\ne E(X)E(Y)$ $\Rightarrow$ non indépendantes ». L'énoncé donne précisément l'hypothèse $E(XY)\ne E(X)E(Y)$.
**Étape 3 — Conclure.**
On en déduit que $X$ et $Y$ ne peuvent pas être indépendantes : elles sont dépendantes. Attention, la réciproque est fausse : $E(XY)=E(X)E(Y)$ n'entraîne pas l'indépendance.

> **Conclusion.** La réponse est « non » : les variables $X$ et $Y$ ne sont pas indépendantes.`,
    r`**Étape 1 — Se ramener à une seule variable.**
Puisque $Y=X$, on a $X+Y=2X$. Comme $v=V(X)>0$, la variable $X$ n'est pas constante et $X$ et $Y$ sont dépendantes.
**Étape 2 — Calculer la variance.**
La variance est homogène de degré $2$ : $V(aX)=a^2V(X)$. Avec $a=2$, $V(X+Y)=V(2X)=2^2V(X)=4v$.
**Étape 3 — Vérifier par la formule générale.**
$\operatorname{Cov}(X,Y)=\operatorname{Cov}(X,X)=V(X)=v$, donc $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)=v+v+2v=4v$. L'égalité $V(X+Y)=V(X)+V(Y)=2v$ serait fausse : l'additivité exige l'indépendance.

> **Conclusion.** On obtient $V(X+Y)=\boxed{4v}$, soit [code]4*v[/code].`,
    r`**Étape 1 — Déterminer les lois marginales.**
En sommant la loi jointe, $P(X=1)=\frac{4}{10}+\frac{1}{10}=\frac{1}{2}$ et de même $P(Y=1)=\frac{1}{2}$. Donc $X$ et $Y$ suivent la loi de Bernoulli de paramètre $\frac{1}{2}$ : $E(X)=E(Y)=\frac{1}{2}$ et $V(X)=V(Y)=\frac{1}{4}$.
**Étape 2 — Calculer la covariance.**
$XY$ vaut $1$ seulement si $X=Y=1$, donc $E(XY)=\frac{1}{10}$. Ainsi $\operatorname{Cov}(X,Y)=\frac{1}{10}-\frac{1}{4}=-\frac{3}{20}$.
**Étape 3 — Calculer la variance de la somme.**
$V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)=\frac{1}{4}+\frac{1}{4}-\frac{3}{10}=\frac{1}{5}=0{,}2$. On a bien $0{,}2<0{,}5=V(X)+V(Y)$ : la corrélation négative diminue la variance de la somme.

> **Conclusion.** On obtient $V(X+Y)=\boxed{0{,}2}$.`,
    r`**Étape 1 — Traduire l'indépendance.**
Comme $X$ et $Y$ sont indépendantes, $\operatorname{Cov}(X,Y)=0$ (et $E(XY)=E(X)E(Y)=6$, mais ce produit n'intervient pas dans la variance).
**Étape 2 — Appliquer l'additivité de la variance.**
Pour des variables indépendantes, $V(X+Y)=V(X)+V(Y)=4+5=9$.
**Étape 3 — Écarter les distracteurs.**
La proposition D, $21$, vient de $V(X)+V(Y)+2E(X)E(Y)=4+5+12$ : la covariance a été remplacée par le produit des espérances. La proposition C, $13$, mélange $4+5+2\times2$. La proposition A, $3$, ne correspond à aucune formule correcte. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $9$ ».`,
    r`**Étape 1 — Vérifier A et C.**
L'indépendance entraîne $E(XY)=E(X)E(Y)$ : A est vraie. La contraposée est « si $E(XY)\ne E(X)E(Y)$, alors $X$ et $Y$ ne sont pas indépendantes » : C est vraie.
**Étape 2 — Vérifier B.**
B est fausse : $\operatorname{Cov}(X,Y)=0$ n'entraîne pas l'indépendance. Par exemple, avec $X$ uniforme sur $\{-1\,;\,0\,;\,1\}$ et $Y=\lvert X\rvert$, on calcule $E(X)=0$, $E(Y)=\frac{2}{3}$ et $E(XY)=0$, donc $\operatorname{Cov}(X,Y)=0$, alors que $Y$ dépend de $X$.
**Étape 3 — Vérifier D.**
L'espérance est toujours linéaire : $E(X+Y)=E(X)+E(Y)$. Avec $Y=X$, cela donne $E(2X)=2E(X)=E(X)+E(X)$ : D est vraie, même si $X$ et $Y$ sont dépendantes.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Calculer les espérances.**
$X$ et $Y$ sont des indicateurs : $P(X=1)=P(Y=1)=\frac{1}{2}$, donc $E(X)=E(Y)=\frac{1}{2}$.
**Étape 2 — Calculer $E(XY)$.**
Le produit $XY$ vaut $1$ si et seulement si $X=1$ et $Y=1$, donc $E(XY)=P(X=1,Y=1)=a$.
**Étape 3 — En déduire la covariance.**
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=a-\frac{1}{2}\times\frac{1}{2}=a-\frac{1}{4}$. On vérifie les cas limites : pour $a=\frac{1}{4}$, la covariance est nulle ; pour $a=0$, $\operatorname{Cov}(X,Y)=-\frac{1}{4}$.

> **Conclusion.** On obtient $\operatorname{Cov}(X,Y)=\boxed{a-\frac{1}{4}}$, soit [code]a-1/4[/code].`,
    r`**Étape 1 — Déterminer les lois de $X$ et $Y$.**
$P(X=1)=\frac{2}{5}$. Pour la deuxième boule, $P(Y=1)=\frac{2}{5}\times\frac{1}{4}+\frac{3}{5}\times\frac{2}{4}=\frac{1}{10}+\frac{3}{10}=\frac{2}{5}$. Donc $X$ et $Y$ sont des indicateurs de paramètre $\frac{2}{5}$ : $V(X)=V(Y)=\frac{2}{5}\times\frac{3}{5}=\frac{6}{25}$.
**Étape 2 — Calculer la covariance.**
$P(X=1,Y=1)=\frac{2}{5}\times\frac{1}{4}=\frac{1}{10}$, donc $E(XY)=\frac{1}{10}$ et $\operatorname{Cov}(X,Y)=\frac{1}{10}-\frac{2}{5}\times\frac{2}{5}=\frac{1}{10}-\frac{4}{25}=-\frac{3}{50}$.
**Étape 3 — Calculer la variance de la somme.**
$V(X+Y)=\frac{6}{25}+\frac{6}{25}+2\times\left(-\frac{3}{50}\right)=\frac{12}{25}-\frac{3}{25}=\frac{9}{25}=0{,}36$. On contrôle : $E(X+Y)=\frac{4}{5}$ et $E((X+Y)^2)=1$, d'où $V(X+Y)=1-\frac{16}{25}=\frac{9}{25}$.

> **Conclusion.** On obtient $V(X+Y)=\boxed{0{,}36}$.`,
    r`**Étape 1 — Exprimer $X+Y$.**
Comme $Y=X$, on a $X+Y=2X$, donc $V(X+Y)=V(2X)=4V(X)$.
**Étape 2 — Comparer à $V(X)+V(Y)$.**
$V(Y)=V(X)$, donc $V(X)+V(Y)=2V(X)$. Comme $V(X)>0$, on a $4V(X)>2V(X)$ : la variance de la somme dépasse la somme des variances.
**Étape 3 — Écarter les distracteurs.**
A oublie le carré dans $V(2X)$ ; B est faux car $2X$ n'est pas constante puisque $V(X)>0$ ; C applique l'additivité à des variables dépendantes et confond linéarité de l'espérance et additivité de la variance. Par ailleurs $\operatorname{Cov}(X,Y)=V(X)>0$, donc $V(X+Y)=V(X)+V(X)+2V(X)=4V(X)$.

> **Conclusion.** La bonne réponse est la proposition D : « $V(X+Y)=4V(X)$, strictement supérieure à $V(X)+V(Y)=2V(X)$ ».`,
    r`**Étape 1 — Calculer les espérances et la covariance.**
$X$ est uniforme sur trois valeurs : $E(X)=\frac{-1+0+1}{3}=0$. Les valeurs de $Y=\lvert X\rvert$ sont $1$, $0$, $1$, donc $E(Y)=\frac{2}{3}$. Enfin $XY=X\lvert X\rvert$ vaut $-1$, $0$, $1$, donc $E(XY)=0$ et $\operatorname{Cov}(X,Y)=0-0\times\frac{2}{3}=0$.
**Étape 2 — Vérifier B, C et D.**
On a bien $\operatorname{Cov}(X,Y)=0$ (B vraie) et $E(XY)=0=E(X)E(Y)$ (C vraie) : les variables sont non corrélées.
**Étape 3 — Montrer la dépendance et conclure sur A.**
$P(X=0,Y=0)=\frac{1}{3}$ alors que $P(X=0)P(Y=0)=\frac{1}{3}\times\frac{1}{3}=\frac{1}{9}$ : ces probabilités diffèrent, donc $X$ et $Y$ ne sont pas indépendantes. D est vraie et A est fausse.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Écrire la formule pour trois variables.**
$V(X_1+X_2+X_3)=V(X_1)+V(X_2)+V(X_3)+2\operatorname{Cov}(X_1,X_2)+2\operatorname{Cov}(X_1,X_3)+2\operatorname{Cov}(X_2,X_3)$.
**Étape 2 — Remplacer par les valeurs.**
Chaque variance vaut $1$ et chaque covariance vaut $c$. Il y a trois paires : $\{X_1,X_2\}$, $\{X_1,X_3\}$ et $\{X_2,X_3\}$. D'où $V(X_1+X_2+X_3)=1+1+1+2(c+c+c)=3+6c$.
**Étape 3 — Contrôler sur deux cas.**
Si $c=0$ (variables deux à deux non corrélées), on retrouve $V=3$. Si $c=\frac{1}{2}$, alors $V=6$ : les covariances positives augmentent la variance de la somme.

> **Conclusion.** On obtient $V(X_1+X_2+X_3)=\boxed{3+6c}$, soit [code]3+6*c[/code].`,
    r`**Étape 1 — Exprimer la somme.**
$X+Y=X+(2X-1)=3X-1$. La variance est invariante par translation, donc $V(X+Y)=V(3X-1)=V(3X)=3^2V(X)=9\times2=18$.
**Étape 2 — Contrôler par la covariance.**
On a $E(X^2)=V(X)+E(X)^2=2+1=3$, $E(Y)=2\times1-1=1$ et $E(XY)=E(2X^2-X)=2\times3-1=5$. Donc $\operatorname{Cov}(X,Y)=5-1\times1=4$.
**Étape 3 — Retrouver le résultat avec la formule générale.**
$V(Y)=4V(X)=8$, d'où $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)=2+8+2\times4=18$.

> **Conclusion.** On obtient $V(X+Y)=\boxed{18}$.`,
    r`**Étape 1 — Vérifier les implications partant de P.**
Si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$ : $P\Rightarrow Q$ est vraie (proposition A). Dans ce cas $\operatorname{Cov}(X,Y)=0$, donc $V(X+Y)=V(X)+V(Y)$ : $P\Rightarrow R$ est vraie (proposition B).
**Étape 2 — Vérifier l'équivalence D.**
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$, donc $Q$ équivaut à $\operatorname{Cov}(X,Y)=0$. Or $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$, donc $R$ équivaut aussi à $\operatorname{Cov}(X,Y)=0$. Ainsi $Q\Leftrightarrow R$ est vraie (proposition D).
**Étape 3 — Montrer que C est fausse.**
$Q\Rightarrow P$ est fausse : avec $X$ uniforme sur $\{-1\,;\,0\,;\,1\}$ et $Y=X^2$, on a $E(X)=0$, $E(Y)=\frac{2}{3}$ et $E(XY)=0=E(X)E(Y)$, pourtant $Y$ dépend de $X$.

> **Conclusion.** La bonne réponse est la proposition C : « $Q\Rightarrow P$ ».`,
    r`**Étape 1 — Analyser A et D.**
A est fausse : $E(XY)=E(X)E(Y)$ n'est vraie en général que si $X$ et $Y$ sont indépendantes. Par exemple, si $Y=X$ et $X$ suit la loi de Bernoulli de paramètre $\frac{1}{2}$, alors $E(XY)=E(X^2)=\frac{1}{2}$ tandis que $E(X)E(Y)=\frac{1}{4}$. D est vraie : l'indépendance entraîne $\operatorname{Cov}(X,Y)=0$, donc $V(X+Y)=V(X)+V(Y)$.
**Étape 2 — Analyser B.**
B est vraie : avec $X$ uniforme sur $\{-1\,;\,0\,;\,1\}$ et $Y=\lvert X\rvert$, on a $\operatorname{Cov}(X,Y)=0$ et pourtant $X$ et $Y$ sont dépendantes ; alors $V(X+Y)=V(X)+V(Y)$.
**Étape 3 — Analyser C.**
C est fausse : une corrélation, même forte, ne prouve pas la causalité ; elle signale seulement une liaison statistique.

> **Conclusion.** La proposition B est vraie et la proposition D est vraie ; la proposition A est fausse et la proposition C est fausse.`,
    r`**Étape 1 — Traduire la condition sur les variances.**
On sait que $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$. L'égalité $V(X+Y)=V(X)+V(Y)$ équivaut donc à $\operatorname{Cov}(X,Y)=0$, c'est-à-dire $E(XY)=E(X)E(Y)$.
**Étape 2 — Calculer les espérances.**
$X$ et $Y$ sont des indicateurs : $E(X)=P(X=1)=\frac{1}{3}$, $E(Y)=P(Y=1)=\frac{1}{2}$ et $E(XY)=P(X=1,Y=1)=a$. Ainsi $E(X)E(Y)=\frac{1}{3}\times\frac{1}{2}=\frac{1}{6}$.
**Étape 3 — Résoudre et vérifier.**
La condition $E(XY)=E(X)E(Y)$ donne $a=\frac{1}{6}$. Cette valeur est compatible avec la loi jointe ($0\le\frac{1}{6}\le\frac{1}{3}$) ; elle correspond même au cas où $X$ et $Y$ sont indépendantes.

> **Conclusion.** La valeur cherchée est « 1/6 », c'est-à-dire $\boxed{\frac{1}{6}}$.`,
    r`**Étape 1 — Écrire la formule pour dix variables.**
$V(X_1+\cdots+X_{10})=\sum_{i=1}^{10}V(X_i)+2\sum_{1\le i<j\le 10}\operatorname{Cov}(X_i,X_j)$.
**Étape 2 — Compter les paires.**
Il y a $10$ variances égales à $2$, donc $\sum V(X_i)=20$. Le nombre de paires $\{i,j\}$ avec $i<j$ est $\binom{10}{2}=\frac{10\times9}{2}=45$, et chaque covariance vaut $-0{,}1$.
**Étape 3 — Calculer.**
$V(X_1+\cdots+X_{10})=20+2\times45\times(-0{,}1)=20-9=11$. La covariance négative entre les variables réduit nettement la variance de la somme, qui est inférieure à $20$.

> **Conclusion.** On obtient $V(X_1+\cdots+X_{10})=\boxed{11}$.`,
    r`**Étape 1 — Utiliser la nullité des espérances.**
$E(S)=E(X)+E(Y)=0$ et $E(D)=E(X)-E(Y)=0$. Donc $V(S)=E(S^2)$ et $V(D)=E(D^2)$.
**Étape 2 — Calculer la somme des carrés.**
$S^2+D^2=(X+Y)^2+(X-Y)^2=2X^2+2Y^2$. Ainsi $V(S)+V(D)=2E(X^2)+2E(Y^2)$.
**Étape 3 — Conclure.**
Comme $E(X)=E(Y)=0$, on a $E(X^2)=V(X)=1$ et $E(Y^2)=V(Y)=1$, d'où $V(S)+V(D)=2\times1+2\times1=4$. Les termes en $\operatorname{Cov}(X,Y)$ s'annulent : les propositions C et D sont fausses, et B oublie la moitié des termes.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Variance de la somme.**
Les variables $X_1,\ldots,X_n$ sont indépendantes et ont toutes pour variance $2$, donc $V(X_1+\cdots+X_n)=V(X_1)+\cdots+V(X_n)=2n$.
**Étape 2 — Passer à la moyenne.**
$M=\frac{1}{n}(X_1+\cdots+X_n)$. Pour tout réel $a$, $V(aZ)=a^2V(Z)$ ; avec $a=\frac{1}{n}$, on obtient $V(M)=\frac{1}{n^2}\times2n=\frac{2}{n}$.
**Étape 3 — Contrôler sur un exemple.**
Pour $n=2$, $M=\frac{X_1+X_2}{2}$ et $V(M)=\frac{1}{4}(2+2)=1$, ce qui est bien $\frac{2}{2}=1$. La variance de la moyenne diminue quand le nombre de variables augmente.

> **Conclusion.** On obtient $V(M)=\boxed{\dfrac{2}{n}}$, soit [code]2/n[/code].`,
    r`**Étape 1 — Calculer la variance de la somme.**
$V(S)=V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)=2+2+2\times(-1)=2$. La proposition C est donc fausse.
**Étape 2 — Utiliser la contraposée.**
$E(XY)=\operatorname{Cov}(X,Y)+E(X)E(Y)=-1+0\times0=-1$, tandis que $E(X)E(Y)=0$. Donc $E(XY)\ne E(X)E(Y)$ : d'après la contraposée, $X$ et $Y$ ne sont pas indépendantes.
**Étape 3 — Écarter les autres propositions.**
A est fausse car les variables sont dépendantes. D est fausse car la contraposée permet de trancher : on sait qu'elles ne sont pas indépendantes. Seule B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $V(S)=2$ et $X$, $Y$ ne sont pas indépendantes ».
`,
  ],
  "tle-probabilites-p11-s2": [
    r`**Étape 1 — Vérifier l'équiprobabilité.** Les $20$ boules sont indiscernables au toucher : chaque boule a la même probabilité d'être tirée. On applique donc $P(A)=\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$.

**Étape 2 — Identifier les cardinalités.** L'univers $\Omega$ contient les $20$ boules et l'événement $A$ « obtenir une boule rouge » est réalisé par $8$ boules rouges. Ainsi $P(A)=\frac{8}{20}$.

**Étape 3 — Simplifier.** On obtient $P(A)=\frac{2}{5}=0{,}4$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{0.4}$.`,
    r`**Étape 1 — Utiliser la formule du contraire.** Pour tout événement $A$, on a $P(\overline A)=1-P(A)$.

**Étape 2 — Calculer.** Avec $P(A)=0{,}35$, on obtient $P(\overline A)=1-0{,}35=0{,}65$.

**Étape 3 — Écarter les distracteurs.** La valeur $0{,}35$ est $P(A)$ elle-même ; $0{,}55$ et $0{,}45$ ne correspondent pas à $1-0{,}35$. La proposition C donne bien $0{,}65$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}65$ ».`,
    r`**Étape 1 — Rappeler la loi de Bernoulli.** Si $X$ suit une loi de Bernoulli de paramètre $p$, alors $X$ vaut $1$ avec la probabilité $p$ et $0$ avec la probabilité $1-p$.

**Étape 2 — Calculer les moments.** On a $E(X)=p$ et $E(X^2)=1^2\times p+0^2\times(1-p)=p$. Donc $V(X)=E(X^2)-(E(X))^2=p-p^2$.

**Étape 3 — Factoriser.** On obtient $V(X)=p(1-p)$. L'égalité annoncée est donc vraie.

> **Conclusion.** La réponse est « vrai » : si $X$ suit une loi de Bernoulli de paramètre $p$, alors $V(X)=p(1-p)$.`,
    r`**Étape 1 — Valider A et B.** La formule de la réunion est $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ : A est vraie. La probabilité du contraire est $P(\overline A)=1-P(A)$ : B est vraie.

**Étape 2 — Valider C.** Si $A$ et $B$ sont indépendants, alors par définition $P(A\cap B)=P(A)P(B)$ : C est vraie.

**Étape 3 — Réfuter D.** En situation d'équiprobabilité, on divise par le nombre total d'issues : $P(A)=\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$, et non par un produit. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ », la proposition B : « $P(\overline A)=1-P(A)$ » et la proposition C : « Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$. ».`,
    r`**Étape 1 — Rappeler la loi de Bernoulli.** La variable $X$ vaut $1$ avec la probabilité $p=0{,}3$ et $0$ avec la probabilité $1-p=0{,}7$.

**Étape 2 — Calculer l'espérance.** Par définition, $E(X)=0\times(1-p)+1\times p=0\times 0{,}7+1\times 0{,}3=0{,}3$.

**Étape 3 — Conclure.** On retrouve la formule du cours $E(X)=p$. De plus, les probabilités des deux issues vérifient bien $1-p+p=0{,}7+0{,}3=1$ et les calculs redonnent $E(X)=0{,}3$.

> **Conclusion.** La valeur cherchée est $\boxed{0.3}$.`,
    r`**Étape 1 — Appliquer la formule de la réunion.** Pour deux événements $A$ et $B$, on a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 2 — Remplacer les valeurs.** On obtient $P(A\cup B)=0{,}5+0{,}4-0{,}2=0{,}9-0{,}2=0{,}7$.

**Étape 3 — Vérifier la cohérence.** Le résultat $0{,}7$ est supérieur ou égal à $P(A)=0{,}5$ et à $P(B)=0{,}4$, et inférieur ou égal à $1$. C'est cohérent avec les propriétés d'une probabilité.

> **Conclusion.** La valeur cherchée est $\boxed{0.7}$.`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.** Pour tous réels $a$ et $b$, on a $E(aX+b)=aE(X)+b$.

**Étape 2 — Calculer.** Avec $a=2$, $b=3$ et $E(X)=1{,}5$, on obtient $E(2X+3)=2\times 1{,}5+3=3+3=6$.

**Étape 3 — Écarter les distracteurs.** La valeur $3$ oublie la multiplication par $2$, $4{,}5$ multiplie $E(X)$ par $3$ et $9$ double la somme $E(X)+3$. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Rappeler l'effet d'une multiplication.** Pour une variable aléatoire $X$ et un réel $a$, on a $V(aX)=a^2V(X)$.

**Étape 2 — Appliquer à $a=2$.** On obtient $V(2X)=2^2V(X)=4V(X)$, et non $2V(X)$.

**Étape 3 — Donner un contre-exemple.** Si $X$ suit une loi de Bernoulli de paramètre $0{,}5$, alors $V(X)=0{,}25$ et $V(2X)=4\times 0{,}25=1$, ce qui est différent de $2\times 0{,}25=0{,}5$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : on a $V(2X)=4V(X)$.`,
    r`**Étape 1 — Valider A.** L'espérance est linéaire : $E(X+Y)=E(X)+E(Y)=2+3=5$. A est vraie.

**Étape 2 — Valider B et C.** Comme $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)=1+4=5$ : B est vraie. De même, l'indépendance donne $E(XY)=E(X)E(Y)=2\times 3=6$ : C est vraie.

**Étape 3 — Réfuter D.** On a $V(2X)=2^2V(X)=4\times 1=4$, et non $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X+Y)=5$ », la proposition B : « $V(X+Y)=5$ » et la proposition C : « $E(XY)=6$ ».`,
    r`**Étape 1 — Calculer l'espérance.** Avec les valeurs $-1$, $0$, $2$ de probabilités $0{,}2$, $0{,}5$, $0{,}3$ :
$$E(X)=(-1)\times 0{,}2+0\times 0{,}5+2\times 0{,}3=-0{,}2+0{,}6=0{,}4.$$

**Étape 2 — Calculer $E(X^2)$.** On a $E(X^2)=(-1)^2\times 0{,}2+0^2\times 0{,}5+2^2\times 0{,}3=0{,}2+1{,}2=1{,}4$.

**Étape 3 — Appliquer la formule de la variance.** On obtient $V(X)=E(X^2)-(E(X))^2=1{,}4-0{,}4^2=1{,}4-0{,}16=1{,}24$.

> **Conclusion.** La valeur cherchée est $\boxed{1.24}$.`,
    r`**Étape 1 — Utiliser la variance d'une combinaison linéaire.** Pour $X$ et $Y$ indépendantes et des réels $a,b,c$, on a $V(aX+bY+c)=a^2V(X)+b^2V(Y)$. Le réel $b=-1$ pour le terme $-Y$.

**Étape 2 — Calculer.** Avec $a=2$, $b=-1$, $V(X)=3$ et $V(Y)=5$ :
$$V(2X-Y+4)=2^2\times 3+(-1)^2\times 5=4\times 3+5=17.$$

**Étape 3 — Justifier le rôle de la constante.** Ajouter $4$ revient à décaler la variable sans modifier sa dispersion : $V(2X-Y+4)=V(2X-Y)$. Le résultat $17$ est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{17}$.`,
    r`**Étape 1 — Rappeler la définition de l'écart type.** L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}$.

**Étape 2 — Calculer.** Avec $V(X)=0{,}36$, on obtient $\sigma(X)=\sqrt{0{,}36}=0{,}6$.

**Étape 3 — Écarter les distracteurs.** La valeur $0{,}36$ est la variance ; $0{,}18$ est la moitié de la variance ; $0{,}06$ ne correspond pas à une racine carrée. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}6$ ».`,
    r`**Étape 1 — Écrire la variance de la somme.** En général, $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.

**Étape 2 — Utiliser l'indépendance.** Si $X$ et $Y$ sont indépendantes, leur covariance est nulle, donc $V(X+Y)=V(X)+V(Y)$.

**Étape 3 — Conclure.** L'égalité annoncée est vraie, mais elle utilise bien l'hypothèse d'indépendance. Sans cette hypothèse, elle peut être fausse.

> **Conclusion.** La réponse est « vrai » : si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`,
    r`**Étape 1 — Valider A.** Pour une loi de Bernoulli de paramètre $p$, $E(X)=p=0{,}4$. A est vraie.

**Étape 2 — Valider B.** On a $V(X)=p(1-p)=0{,}4\times 0{,}6=0{,}24$. B est vraie.

**Étape 3 — Valider C et réfuter D.** Comme $X$ prend les valeurs $0$ et $1$, on a $X^2=X$, donc $E(X^2)=E(X)=0{,}4$ : C est vraie. La proposition D est fausse car $V(X)=0{,}24$ et non $0{,}4$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=0{,}4$ », la proposition B : « $V(X)=0{,}24$ » et la proposition C : « $E(X^2)=0{,}4$ ».`,
    r`**Étape 1 — Identifier la transformation affine.** On pose $Y=3X-1$, de la forme $aX+b$ avec $a=3$ et $b=-1$.

**Étape 2 — Appliquer la formule.** Pour une variable affine, $V(aX+b)=a^2V(X)$. Ainsi $V(Y)=3^2\times V(X)=9\times 5$.

**Étape 3 — Conclure.** On obtient $V(Y)=45$. L'ajout de la constante $-1$ ne modifie pas la variance ; seule la multiplication par $3$ intervient, au carré.

> **Conclusion.** La valeur cherchée est $\boxed{45}$.`,
    r`**Étape 1 — Développer le carré.** On a $(X+Y)^2=X^2+2XY+Y^2$. Par linéarité de l'espérance, $E((X+Y)^2)=E(X^2)+2E(XY)+E(Y^2)$.

**Étape 2 — Utiliser l'indépendance.** Comme $X$ et $Y$ sont indépendantes, $E(XY)=E(X)E(Y)=3\times(-1)=-3$.

**Étape 3 — Calculer.** On obtient $E((X+Y)^2)=11+2\times(-3)+5=11-6+5=10$. La valeur $16$ oublierait le terme croisé $2E(XY)$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $10$ ».`,
    r`**Étape 1 — Rappeler la formule pour des variables indépendantes.** Si $X$ et $Y$ sont indépendantes, alors $V(aX+bY+c)=a^2V(X)+b^2V(Y)$.

**Étape 2 — Appliquer avec $a=3$ et $b=-2$.** La constante $5$ ne modifie pas la variance, donc $V(3X-2Y+5)=3^2V(X)+(-2)^2V(Y)$.

**Étape 3 — Calculer.** On obtient $9\times 2+4\times 3=18+12=30$. La valeur $18$ oublierait le terme en $Y$, et $12$ ou $42$ ne correspondent pas au calcul. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $30$ ».`,
    r`**Étape 1 — Écrire la formule générale.** Pour toutes variables aléatoires $X$ et $Y$, on a $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.

**Étape 2 — Utiliser un contre-exemple.** Prenons $Y=X$. Alors $V(X+Y)=V(2X)=4V(X)$, tandis que $V(X)+V(Y)=2V(X)$. Ces deux valeurs diffèrent dès que $V(X)>0$.

**Étape 3 — Conclure.** L'égalité $V(X+Y)=V(X)+V(Y)$ n'est donc pas vraie en général : elle nécessite l'indépendance de $X$ et $Y$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : en général $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.`,
    r`**Étape 1 — Valider A et B.** L'espérance est affine : $E(aX+b)=aE(X)+b$ : A est vraie. La variance est multipliée par $a^2$ et la constante ne l'affecte pas : $V(aX+b)=a^2V(X)$ : B est vraie.

**Étape 2 — Valider C.** Par définition, l'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}$ : C est vraie.

**Étape 3 — Réfuter D.** La formule correcte est $V(X)=E(X^2)-(E(X))^2$, avec un signe moins et non un signe plus. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(aX+b)=aE(X)+b$ », la proposition B : « $V(aX+b)=a^2V(X)$ » et la proposition C : « $\sigma(X)=\sqrt{V(X)}$ ».`,
    r`**Étape 1 — Calculer l'espérance.** Les valeurs de $X$ sont $10$, $-5$ et $0$, de probabilités $0{,}2$, $0{,}5$ et $0{,}3$. Donc
$$E(X)=10\times 0{,}2+(-5)\times 0{,}5+0\times 0{,}3=2-2{,}5=-0{,}5.$$

**Étape 2 — Calculer $E(X^2)$.** On a $E(X^2)=10^2\times 0{,}2+(-5)^2\times 0{,}5+0^2\times 0{,}3=20+12{,}5=32{,}5$.

**Étape 3 — Appliquer la formule de la variance.** On obtient $V(X)=E(X^2)-(E(X))^2=32{,}5-(-0{,}5)^2=32{,}5-0{,}25=32{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{32.25}$.`,
  ],
  "tle-sommes-va-formulaire-sommes-s0": [
    r`**Étape 1 — Appliquer la linéarité de l'espérance.**
Pour tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$. Ici $a=2$ et $b=5$, donc $E(2X+5)=2E(X)+5$.
**Étape 2 — Remplacer et calculer.**
On sait que $E(X)=3$, donc $E(2X+5)=2\times3+5=6+5=11$.
**Étape 3 — Écarter les distracteurs.**
La proposition B oublie la constante $5$ et donne seulement $2\times3=6$. La proposition C ajoute $5$ avant de multiplier : $2\times(3+5)=16$. La proposition D est fausse, car la linéarité de l'espérance s'applique sans connaître la loi de $X$.

> **Conclusion.** La bonne réponse est la proposition A : « $11$ ».`,
    r`**Étape 1 — Décomposer avec la linéarité.**
Pour tous réels $a$, $b$ et $c$, $E(aX+bY+c)=aE(X)+bE(Y)+c$, sans aucune hypothèse d'indépendance sur $X$ et $Y$. Avec $a=2$, $b=-3$ et $c=4$ :
$$E(2X-3Y+4)=2E(X)-3E(Y)+4.$$
**Étape 2 — Effectuer le calcul.**
On remplace $E(X)=5$ et $E(Y)=2$ : $2\times5-3\times2+4=10-6+4=8$.
**Étape 3 — Contrôler le signe.**
Le terme $-3Y$ donne $-3E(Y)=-3\times2=-6$ et non $+6$. Le résultat $8$ est donc le bon.

> **Conclusion.** On obtient $E(2X-3Y+4)=\boxed{8}$.`,
    r`**Étape 1 — Reconnaître une variable constante.**
La variable $X$ prend la valeur $-3$ avec la probabilité $1$ : c'est la variable constante égale à $-3$. On note $c=-3$.
**Étape 2 — Appliquer la règle $E(c)=c$.**
Pour toute constante réelle $c$, $E(c)=c$. On obtient donc $E(X)=-3$. Cette règle est le cas particulier $a=0$ de l'égalité $E(aX+b)=aE(X)+b$.
**Étape 3 — Vérifier avec la définition.**
Par définition, $E(X)=\sum_i p_i x_i=1\times(-3)=-3$, ce qui confirme le résultat.

> **Conclusion.** La réponse est « -3 » : $E(X)=\boxed{-3}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
La lettre $a$ désigne un réel fixé, donc une constante : $E(3X+a)=3E(X)+a$.
**Étape 2 — Remplacer $E(X)$ par $4$.**
On obtient $E(3X+a)=3\times4+a=12+a$, ce qui s'écrit aussi $a+12$.
**Étape 3 — Contrôler sur un exemple.**
Pour $a=2$, la formule donne $12+2=14$. Si $X$ est la variable constante égale à $4$, alors $3X+2=14$ et $E(3X+2)=14$, ce qui confirme le calcul.

> **Conclusion.** On obtient $E(3X+a)=\boxed{a+12}$, soit [code]a+12[/code].`,
    r`**Étape 1 — Énoncer la propriété de linéarité.**
Pour toutes variables aléatoires $X$ et $Y$ admettant une espérance, $E(X+Y)=E(X)+E(Y)$, sans aucune hypothèse d'indépendance : la proposition B est vraie.
**Étape 2 — Écarter les propositions A et C.**
L'égalité $E(XY)=E(X)E(Y)$ n'est vraie en général que si $X$ et $Y$ sont indépendantes. De même, $E(X^2)=E(X)^2$ est fausse en général : si $X$ vaut $0$ ou $2$ avec la probabilité $1/2$, alors $E(X^2)=2$ tandis que $E(X)^2=1$.
**Étape 3 — Écarter la proposition D.**
On a $E(-Y)=-E(Y)$ et non $E(Y)$, donc $E(X-Y)=E(X)-E(Y)$, ce qui contredit la formule donnée en D.

> **Conclusion.** La bonne réponse est la proposition B : « $E(X+Y)=E(X)+E(Y)$ ».`,
    r`**Étape 1 — Appliquer la linéarité à trois variables.**
L'espérance d'une somme est la somme des espérances, sans hypothèse d'indépendance : $E(S)=E(X_1)+E(X_2)+E(X_3)$.
**Étape 2 — Remplacer et calculer.**
Les trois variables ont la même espérance $6$, donc $E(S)=6+6+6=18$, ce qui s'écrit aussi $E(S)=3\times6=18$.
**Étape 3 — Interpréter.**
On retrouve la formule de l'échantillon : pour $n=3$ variables de même espérance $\mu=6$, on a $E(S_n)=n\mu=18$.

> **Conclusion.** On obtient $E(S)=\boxed{18}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et D.**
Pour tous réels $a$, $b$ et toute variable aléatoire $X$ d'espérance finie, $E(aX+b)=aE(X)+b$ : A est vraie. De même, $E(X-Y)=E(X)+E(-Y)=E(X)-E(Y)$ : B est vraie. L'espérance d'une constante $c$ est $c$ : D est vraie.
**Étape 2 — Écarter la proposition C.**
La linéarité $E(X+Y)=E(X)+E(Y)$ est vraie pour toutes variables aléatoires d'espérance finie, indépendantes ou non. L'indépendance n'est donc pas une condition nécessaire : C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Développer par linéarité.**
Pour tout réel $a$ et toutes variables $X$, $Y$ d'espérance finie : $E(aX-2Y+1)=aE(X)-2E(Y)+1$.
**Étape 2 — Remplacer $E(X)=2$ et $E(Y)=5$.**
$$E(aX-2Y+1)=a\times2-2\times5+1=2a-10+1=2a-9.$$
**Étape 3 — Contrôler pour $a=3$.**
La formule donne $2\times3-9=-3$. Directement : $E(3X-2Y+1)=3\times2-2\times5+1=6-10+1=-3$. C'est cohérent.

> **Conclusion.** On obtient $E(aX-2Y+1)=\boxed{2a-9}$, soit [code]2*a-9[/code].`,
    r`**Étape 1 — Calculer l'espérance de la somme.**
Par linéarité, $E(X_1+\cdots+X_{12})=E(X_1)+\cdots+E(X_{12})=12\times7=84$.
**Étape 2 — Passer à la moyenne.**
Comme $M=\frac{1}{12}(X_1+\cdots+X_{12})$, la linéarité donne $E(M)=\frac{1}{12}\times84=7$. On retrouve $E(M)=\mu=7$, proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A est l'espérance de la somme, pas celle de la moyenne. La proposition B divise $\mu$ par $12$. La proposition D est fausse : la linéarité ne demande aucune hypothèse sur la loi des variables.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Utiliser la linéarité généralisée.**
Pour des coefficients réels fixés, $E(a_1X_1+\cdots+a_4X_4)=a_1E(X_1)+\cdots+a_4E(X_4)$. Ici :
$$E(2X_1-X_2+3X_3-2X_4)=2E(X_1)-E(X_2)+3E(X_3)-2E(X_4).$$
**Étape 2 — Remplacer par les espérances données.**
On obtient $2\times2-(-1)+3\times3-2\times5=4+1+9-10$.
**Étape 3 — Calculer et vérifier.**
$4+1=5$, puis $5+9=14$ et $14-10=4$. Attention au signe de $-E(X_2)$ : comme $E(X_2)=-1$, ce terme vaut $+1$.

> **Conclusion.** On obtient $E(2X_1-X_2+3X_3-2X_4)=\boxed{4}$.`,
    r`**Étape 1 — Reconnaître la propriété utilisée.**
L'égalité $E(X+Y)=E(X)+E(Y)$ est l'une des deux règles de la linéarité de l'espérance, avec $E(aX)=aE(X)$ pour tout réel $a$.
**Étape 2 — Justifier l'absence d'hypothèse d'indépendance.**
La linéarité est vraie pour toutes variables aléatoires admettant une espérance, qu'elles soient indépendantes ou non. L'indépendance intervient pour le produit $E(XY)=E(X)E(Y)$ ou pour la variance, pas pour l'espérance d'une somme.
**Étape 3 — Conclure.**
La propriété demandée est donc la linéarité de l'espérance.

> **Conclusion.** La réponse est « linéarité » : on écrit $E(X+Y)=E(X)+E(Y)$ par linéarité de l'espérance.`,
    r`**Étape 1 — Développer par linéarité.**
Pour tout réel $a$, l'espérance est linéaire et ne demande aucune hypothèse d'indépendance entre $X$ et $Y$ : $E(aX-aY+1)=aE(X)-aE(Y)+1$, car $1$ est une constante d'espérance $1$.
**Étape 2 — Remplacer $E(X)=3$ et $E(Y)=-2$.**
$$E(aX-aY+1)=a\times3-a\times(-2)+1=3a+2a+1=5a+1.$$
**Étape 3 — Contrôler pour $a=2$.**
La formule donne $5\times2+1=11$. Directement : $E(2X-2Y+1)=2\times3-2\times(-2)+1=6+4+1=11$. C'est cohérent.

> **Conclusion.** On obtient $E(aX-aY+1)=\boxed{5a+1}$, soit [code]5*a+1[/code].`,
    r`**Étape 1 — Traduire les données avec la linéarité.**
On sait que $E(X+Y)=E(X)+E(Y)=6$ et que $E(X-Y)=E(X)-E(Y)=2$.
**Étape 2 — Déterminer $E(X)$ et $E(Y)$.**
En additionnant les deux égalités : $2E(X)=8$, donc $E(X)=4$. En soustrayant : $2E(Y)=4$, donc $E(Y)=2$.
**Étape 3 — Calculer $E(3X-2Y)$ et écarter les distracteurs.**
$E(3X-2Y)=3E(X)-2E(Y)=3\times4-2\times2=12-4=8$, proposition D. La proposition A est $E(X)$ seul ; la proposition C correspond à l'erreur de signe $3\times4+2\times2=16$ ; la proposition B remplace $E(X)$ par $E(X+Y)=6$, ce qui donne $3\times6-2\times2=14$.

> **Conclusion.** La bonne réponse est la proposition D : « $8$ ».`,
    r`**Étape 1 — Définir le gain net d'une partie.**
Pour une partie, le gain net vaut $R-1{,}50$, où $R$ est le gain brut. Par linéarité, $E(R-1{,}50)=E(R)-1{,}50=2{,}40-1{,}50=0{,}90$ euro.
**Étape 2 — Somme sur quinze parties.**
Le gain net total est $G=Y_1+\cdots+Y_{15}$, où chaque $Y_i$ a pour espérance $0{,}90$. Par linéarité, $E(G)=15\times0{,}90=13{,}5$ euros.
**Étape 3 — Contrôler.**
Les recettes moyennes totales valent $15\times2{,}40=36$ euros et les mises $15\times1{,}50=22{,}50$ euros. Leur différence est $36-22{,}50=13{,}50$ euros, ce qui confirme le résultat.

> **Conclusion.** Le gain net moyen est $E(G)=\boxed{13{,}5}$ euros.`,
    r`**Étape 1 — Vérifier les propositions A, C et D.**
Pour toutes variables $X$ et $Y$ d'espérance finie, $E(X-Y)=E(X)-E(Y)$ sans hypothèse d'indépendance : A est vraie. On a $E(-3X+4)=-3E(X)+4$ : C est vraie. Enfin $E(2X+3Y-1)=2E(X)+3E(Y)-1$ : D est vraie.
**Étape 2 — Écarter la proposition B.**
La linéarité assure que $E(X+Y)=E(X)+E(Y)$ même lorsque $X$ et $Y$ ne sont pas indépendantes. Le manque d'indépendance ne change donc rien à cette égalité : B est fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Calculer $E(S_n)$.**
Les $n$ variables ont pour espérance $5$, donc par linéarité $E(S_n)=5n$.
**Étape 2 — Appliquer la linéarité à $3S_n-2n+1$.**
Pour $n$ fixé, $2n-1$ est une constante. Ainsi $E(3S_n-2n+1)=3E(S_n)-2n+1=3\times5n-2n+1$.
**Étape 3 — Réduire l'expression.**
$3\times5n-2n+1=15n-2n+1=13n+1$. Pour $n=2$ : $13\times2+1=27$ ; en effet $E(S_2)=10$ et $3\times10-4+1=27$.

> **Conclusion.** On obtient $E(3S_n-2n+1)=\boxed{13n+1}$, soit [code]13*n+1[/code].`,
    r`**Étape 1 — Appliquer la linéarité généralisée.**
Les coefficients $a_i=n+1-2i$ sont des constantes fixées, donc $E(T)=\sum_{i=1}^{n}(n+1-2i)E(X_i)=\mu\sum_{i=1}^{n}(n+1-2i)$.
**Étape 2 — Calculer la somme des coefficients.**
$$\sum_{i=1}^{n}(n+1-2i)=n(n+1)-2\sum_{i=1}^{n}i=n(n+1)-2\times\frac{n(n+1)}{2}=0.$$
**Étape 3 — Conclure et écarter les distracteurs.**
Ainsi $E(T)=\mu\times0=0$, proposition C. Les coefficients se compensent deux à deux : le premier vaut $n-1$, le dernier $1-n$. Les propositions A, B et D supposent à tort que la somme des coefficients vaut $n$, $1$ ou $n+1$.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Appliquer la linéarité.**
Les coefficients $2i-1$ sont fixés et les $X_i$ ont tous pour espérance $3$ :
$$E(T)=\sum_{i=1}^{20}(2i-1)E(X_i)=3\sum_{i=1}^{20}(2i-1).$$
**Étape 2 — Calculer la somme des nombres impairs.**
$$\sum_{i=1}^{20}(2i-1)=2\sum_{i=1}^{20}i-20=2\times\frac{20\times21}{2}-20=420-20=400=20^2.$$
**Étape 3 — Multiplier par $3$ et vérifier.**
$E(T)=3\times400=1200$. On contrôle avec la formule de la somme des $n$ premiers impairs, égale à $n^2$ : pour $n=20$, elle vaut bien $400$.

> **Conclusion.** On obtient $E(T)=\boxed{1200}$.`,
    r`**Étape 1 — Calculer $E(S_n)$ et $E(M_n)$.**
Par linéarité, $E(S_n)=E(X_1)+\cdots+E(X_n)=12n$, sans hypothèse d'indépendance. Comme $M_n=\frac{S_n}{n}$, on obtient $E(M_n)=\frac{12n}{n}=12$.
**Étape 2 — Calculer $E(B)$ et $E(C)$.**
$E(B)=5E(M_n)-2=5\times12-2=58$ et $E(C)=E(S_n)+100=12n+100$.
**Étape 3 — Calculer $E(C-B)$ et écarter les distracteurs.**
$E(C-B)=E(C)-E(B)=12n+100-58=12n+42$, proposition A. La proposition B additionne $58$ au lieu de le soustraire ; la proposition C oublie le $100$ et change le signe ; la proposition D est fausse car la linéarité ne demande pas l'indépendance des ventes.

> **Conclusion.** La bonne réponse est la proposition A : « $12n+42$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Par linéarité, $E(S_n)=E(X_1)+\cdots+E(X_n)=4n$ : B est vraie. Comme $M_n=\frac{S_n}{n}$, on a $E(M_n)=\frac{4n}{n}=4$, et non $4n$ : A est fausse.
**Étape 2 — Vérifier les propositions C et D.**
$E(2S_n-3n)=2E(S_n)-3n=2\times4n-3n=8n-3n=5n$, ce qui diffère de $8n-3$ pour tout $n\ge2$ : C est fausse. Enfin $S_n-nM_n=0$ pour toute réalisation, donc $E(S_n-nM_n)=0$ ; on le retrouve par linéarité : $E(S_n)-nE(M_n)=4n-4n=0$ : D est vraie.

> **Conclusion.** La proposition B est vraie et la proposition D est vraie ; les propositions A et C sont fausses.`,
  ],
  "tle-sommes-va-formulaire-sommes-s1": [
    r`**Étape 1 — Identifier la formule à appliquer.**
Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$ : la variance est multipliée par $a^2$ et l'ajout de $b$ ne la change pas.

**Étape 2 — Appliquer avec $a=3$ et $b=2$.**
$$V(3X+2)=3^2\,V(X)=9\times 5=45.$$

**Étape 3 — Écarter les distracteurs.**
A donne $3\times5=15$ (oubli du carré) ; C donne $45+2=47$ (ajout de $b$) ; D donne $3^2=9$ sans multiplier par $V(X)$. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $45$ ».`,
    r`**Étape 1 — Énoncer la formule de l'écart type.**
Pour tous réels $a$ et $b$, $\sigma(aX+b)=\lvert a\rvert\,\sigma(X)$.

**Étape 2 — Appliquer avec $a=2$ et $b=-1$.**
$$\sigma(2X-1)=\lvert 2\rvert\times\sigma(X)=2\times3=6.$$
Le décalage $-1$ ne modifie pas l'écart type : il translate la distribution sans l'étaler.

**Étape 3 — Vérifier par la variance.**
On a $V(X)=3^2=9$, donc $V(2X-1)=2^2\times9=36$, et $\sigma(2X-1)=\sqrt{36}=6$.

> **Conclusion.** On obtient $\boxed{6}$.`,
    r`**Étape 1 — Reconnaître une transformation affine.**
La variable $3-X$ s'écrit $aX+b$ avec $a=-1$ et $b=3$.

**Étape 2 — Appliquer la formule $\sigma(aX+b)=\lvert a\rvert\,\sigma(X)$.**
$$\sigma(3-X)=\lvert -1\rvert\times\sigma(X)=1\times4=4.$$
Le changement de signe ne change pas l'écart type, pas plus que l'ajout de $3$.

**Étape 3 — Contrôler avec la variance.**
$V(X)=4^2=16$, donc $V(3-X)=(-1)^2\times16=16$ et $\sigma(3-X)=\sqrt{16}=4$.

> **Conclusion.** La réponse est « 4 ».`,
    r`**Étape 1 — Appliquer la formule de l'écart type.**
Pour tous réels $a$ et $b$, $\sigma(aX+b)=\lvert a\rvert\,\sigma(X)$. Ici $a=-4$ et $b=7$.

**Étape 2 — Calculer.**
$$\sigma(-4X+7)=\lvert -4\rvert\,\sigma(X)=4x.$$
Comme $x>0$, le résultat s'écrit simplement $4x$ ; le signe de $a$ et le décalage $b$ n'ont aucun effet.

**Étape 3 — Vérifier par la variance.**
$V(X)=x^2$, donc $V(-4X+7)=(-4)^2x^2=16x^2$, puis $\sigma(-4X+7)=\sqrt{16x^2}=4x$ car $x>0$.

> **Conclusion.** On obtient $\sigma(-4X+7)=\boxed{4x}$, soit [code]4*x[/code].`,
    r`**Étape 1 — Passer de l'écart type à la variance.**
On sait que $V(X)=\sigma(X)^2$, donc $V(X)=5^2=25$.

**Étape 2 — Appliquer $V(aX+b)=a^2V(X)$.**
Avec $a=2$ et $b=-3$ :
$$V(2X-3)=2^2\times V(X)=4\times25=100.$$
Le terme $-3$ ne joue aucun rôle dans la variance.

**Étape 3 — Écarter les distracteurs.**
A vaut $(2\times5-3)^2=49$ : c'est le carré de l'écart type transformé, pas la variance de $2X-3$. B vaut $4\times25-3=97$ : on a retranché $b$. D vaut $2\times25=50$ : on a oublié le carré de $a$. Seule C donne $100$.

> **Conclusion.** La bonne réponse est la proposition C : « $100$ ».`,
    r`**Étape 1 — Calculer les variances.**
$V(X)=\sigma(X)^2=3^2=9$ et $V(Y)=\sigma(Y)^2=4^2=16$.

**Étape 2 — Additionner les variances.**
Comme $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)=9+16=25$.

**Étape 3 — Revenir à l'écart type.**
$$\sigma(X+Y)=\sqrt{V(X+Y)}=\sqrt{25}=5.$$
Attention au piège : $\sigma(X)+\sigma(Y)=3+4=7$, mais les écarts types ne s'additionnent pas ; on additionne les variances avant de prendre la racine carrée.

> **Conclusion.** On obtient $\sigma(X+Y)=\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$ : A est vraie. En prenant $a=1$, on obtient $V(X+b)=V(X)$ : ajouter une constante ne change pas la variance, B est vraie.

**Étape 2 — Vérifier la proposition C.**
La bonne formule est $\sigma(aX+b)=\lvert a\rvert\,\sigma(X)$. Si $a<0$, $a\,\sigma(X)$ est négatif, ce qui ne peut pas être un écart type : C est fausse.

**Étape 3 — Vérifier la proposition D.**
$V(-X)=V(-1\times X+0)=(-1)^2V(X)=V(X)$ : D est vraie. Changer le signe ne modifie ni la variance ni l'écart type.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Exprimer les variances.**
$V(X)=\sigma(X)^2=x^2$ et $V(Y)=\sigma(Y)^2=3^2=9$.

**Étape 2 — Utiliser la formule de $V(X-Y)$.**
Comme $X$ et $Y$ sont indépendantes, $V(X-Y)=V(X)+V(Y)$ : le signe moins ne crée pas de soustraction, car $(-1)^2=1$.

**Étape 3 — Conclure.**
$$V(X-Y)=x^2+9.$$
On peut vérifier avec $x=4$ : $V(X-Y)=16+9=25$, ce qui est cohérent car $\sigma(X-Y)=\sqrt{16+9}=5$.

> **Conclusion.** On obtient $V(X-Y)=\boxed{x^2+9}$, soit [code]x^2+9[/code].`,
    r`**Étape 1 — Additionner les variances.**
Chaque $X_i$ a pour variance $\sigma^2=2^2=4$. Les variables étant indépendantes :
$$V(S)=V(X_1)+V(X_2)+V(X_3)=3\times4=12.$$

**Étape 2 — Prendre la racine carrée.**
$$\sigma(S)=\sqrt{V(S)}=\sqrt{12}=\sqrt{4\times3}=2\sqrt{3}.$$

**Étape 3 — Écarter les distracteurs.**
A est $\sigma(X_1)+\sigma(X_2)+\sigma(X_3)=2+2+2=6$ : les écarts types ne s'additionnent pas. B est la variance $12$, et non l'écart type. D serait obtenu en écrivant $\sigma(S)=\sqrt{3}\,\sigma^2$ par erreur. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2\sqrt{3}$ ».`,
    r`**Étape 1 — Utiliser l'indépendance pour séparer les variances.**
Pour $X$ et $Y$ indépendantes et tous réels $a$, $b$ : $V(aX+bY)=a^2V(X)+b^2V(Y)$.

**Étape 2 — Appliquer avec $a=3$ et $b=-2$.**
Les carrés font disparaître les signes : $3^2=9$ et $(-2)^2=4$.
$$V(3X-2Y)=9\times2+4\times6=18+24=42.$$

**Étape 3 — Tenir compte de la constante.**
Ajouter $5$ ne modifie pas la variance : $V(3X-2Y+5)=V(3X-2Y)=42$.

> **Conclusion.** On obtient $V(3X-2Y+5)=\boxed{42}$.`,
    r`**Étape 1 — Rappeler la formule générale.**
Sans hypothèse d'indépendance, $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$. L'égalité $V(X+Y)=V(X)+V(Y)$ équivaut donc à $\operatorname{Cov}(X,Y)=0$.

**Étape 2 — Répondre à la question posée.**
L'absence d'indépendance n'empêche pas la covariance d'être nulle : l'additivité n'est pas garantie, mais elle peut avoir lieu. La réponse est donc « oui ».

**Étape 3 — Exemple de contrôle.**
On peut prendre $X$ uniforme sur $\{-1\,;\,0\,;\,1\}$ et $Y=X^2$ : ces variables ne sont pas indépendantes, pourtant $\operatorname{Cov}(X,Y)=0$ et $V(X+Y)=V(X)+V(Y)$.

> **Conclusion.** La réponse est « oui » : deux variables non indépendantes peuvent vérifier $V(X+Y)=V(X)+V(Y)$.`,
    r`**Étape 1 — Calculer la variance de $3X-4Y$.**
Comme $X$ et $Y$ ont la même loi, $V(X)=V(Y)=x^2$. L'indépendance donne :
$$V(3X-4Y)=3^2V(X)+(-4)^2V(Y)=9x^2+16x^2=25x^2.$$

**Étape 2 — Prendre la racine carrée.**
$$\sigma(3X-4Y)=\sqrt{25x^2}=5x,$$
car $x>0$. Le signe moins du coefficient $-4$ disparaît grâce au carré.

**Étape 3 — Contrôler.**
Avec $x=2$, on obtient $\sigma(3X-4Y)=10$, ce qui correspond bien à $\sqrt{9\times4+16\times4}=\sqrt{100}=10$.

> **Conclusion.** On obtient $\sigma(3X-4Y)=\boxed{5x}$, soit [code]5*x[/code].`,
    r`**Étape 1 — Calculer la variance de la somme.**
Les variables sont indépendantes et de même variance $\sigma^2=3$, donc :
$$V(S)=V(X_1)+\cdots+V(X_{10})=10\times3=30.$$

**Étape 2 — En déduire l'écart type.**
$$\sigma(S)=\sqrt{V(S)}=\sqrt{30}.$$

**Étape 3 — Écarter les distracteurs.**
A est la variance $V(S)=30$ et non l'écart type. B est la somme des écarts types : $10\times\sqrt{3}=10\sqrt{3}$, or les écarts types ne s'additionnent pas. C vaut $\sqrt{9\times10}=\sqrt{90}$, obtenu en remplaçant $\sigma^2=3$ par $3^2=9$ sous la racine. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{30}$ ».`,
    r`**Étape 1 — Calculer la variance de $T$.**
Les trois variables sont indépendantes, donc les variances des termes s'additionnent :
$$V(T)=2^2V(X)+3^2V(Y)+(-1)^2V(Z)=4\times1+9\times4+1\times9.$$
Ainsi $V(T)=4+36+9=49$.

**Étape 2 — Prendre la racine carrée.**
$$\sigma(T)=\sqrt{V(T)}=\sqrt{49}=7.$$

**Étape 3 — Contrôler les signes.**
Le signe moins devant $Z$ n'a pas d'effet car $(-1)^2=1$ : la variance de $-Z$ est égale à celle de $Z$. Les écarts types ne s'additionnent pas : $2\times1+3\times2+3=11$ ne serait pas la bonne réponse.

> **Conclusion.** On obtient $\sigma(T)=\boxed{7}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X$ et $Y$ indépendantes, $V(aX+bY)=a^2V(X)+b^2V(Y)$. Avec $a=2$ et $b=3$ : $V(2X+3Y)=4V(X)+9V(Y)$, A est vraie. Pour $X-Y$, le coefficient de $Y$ est $-1$ et $(-1)^2=1$, donc $V(X-Y)=V(X)+V(Y)$ : B est fausse.

**Étape 2 — Vérifier la proposition C.**
$V(X-Y)=V(X)+V(Y)=\sigma(X)^2+\sigma(Y)^2$, donc en prenant la racine carrée : $\sigma(X-Y)=\sqrt{\sigma(X)^2+\sigma(Y)^2}$. C est vraie.

**Étape 3 — Vérifier la proposition D.**
$V(2X-Y)=4V(X)+V(Y)$, d'où $\sigma(2X-Y)=\sqrt{4\sigma(X)^2+\sigma(Y)^2}$. Les écarts types ne se combinent pas linéairement : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer la variance de $S_n$.**
Chaque variable a pour variance $\sigma^2=3^2=9$. Les variables étant indépendantes et de même loi :
$$V(S_n)=V(X_1)+\cdots+V(X_n)=n\times9=9n.$$

**Étape 2 — En déduire l'écart type.**
Pour $n\ge1$, $9n\ge0$, donc :
$$\sigma(S_n)=\sqrt{V(S_n)}=\sqrt{9n}=3\sqrt{n}.$$

**Étape 3 — Contrôler sur un cas.**
Pour $n=4$, la formule donne $\sigma(S_4)=3\sqrt{4}=6$. En effet $V(S_4)=4\times9=36$ et $\sqrt{36}=6$. Attention, on n'a pas $\sigma(S_n)=n\sigma=3n$ : l'écart type croît comme $\sqrt{n}$.

> **Conclusion.** On obtient $\sigma(S_n)=\boxed{3\sqrt{n}}$, soit [code]3*sqrt(n)[/code].`,
    r`**Étape 1 — Calculer les variances de $S$ et de $D$.**
Comme $X$ et $Y$ sont indépendantes et de même variance $V$ :
$$V(S)=V(X+Y)=V(X)+V(Y)=2V,$$
$$V(D)=V(X-Y)=V(X)+V(Y)=2V.$$
Donc $V(D)\ne0$ : la proposition A est fausse.

**Étape 2 — Comparer les écarts types.**
$\sigma(S)=\sqrt{2V}$ et $\sigma(D)=\sqrt{2V}$ : les deux écarts types sont égaux, la proposition B est vraie.

**Étape 3 — Écarter C et D.**
On a $S+D=(X+Y)+(X-Y)=2X$, donc $V(S+D)=2^2V=4V\ne2V$ : C est fausse. De même $S-D=2Y$, donc $V(S-D)=4V\ne V$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $\sigma(S)=\sigma(D)$ ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Les variables sont indépendantes et de même variance $\sigma^2$, donc $V(S_n)=n\sigma^2$ : A est vraie. En prenant la racine carrée, $\sigma(S_n)=\sqrt{n\sigma^2}=\sqrt{n}\,\sigma$ puisque $\sigma>0$ : C est vraie et B est fausse (on ne multiplie pas par $n$).

**Étape 2 — Vérifier la proposition D.**
En remplaçant $n$ par $4n$ : $\sigma(S_{4n})=\sqrt{4n}\,\sigma=2\sqrt{n}\,\sigma=2\,\sigma(S_n)$. Donc D est vraie : quadrupler le nombre de termes double l'écart type.

**Étape 3 — Récapituler.**
Les propositions A, C et D sont vraies ; la proposition B est fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Variance d'un seul lancer.**
Soit $X$ le numéro obtenu. $X$ prend les valeurs $1,\ldots,6$ chacune avec la probabilité $\frac16$. On a $E(X)=\frac{1+2+\cdots+6}{6}=\frac{21}{6}=\frac72$ et
$$E(X^2)=\frac{1+4+9+16+25+36}{6}=\frac{91}{6}.$$
Donc $V(X)=\frac{91}{6}-\left(\frac72\right)^2=\frac{91}{6}-\frac{49}{4}=\frac{182-147}{12}=\frac{35}{12}$.

**Étape 2 — Variance de la somme.**
Les $12$ lancers sont indépendants et de même loi :
$$V(S)=12\times V(X)=12\times\frac{35}{12}=35.$$

**Étape 3 — Écarter les distracteurs.**
B est la variance d'un seul lancer ; C est $12\times35$, calculé avec $V(X)=35$ ; D est l'écart type $\sigma(S)=\sqrt{35}$ et non la variance. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $35$ ».`,
    r`**Étape 1 — Exprimer $\sigma(S_n)$ en fonction de $n$.**
Les variables sont indépendantes et de même variance $2$, donc $V(S_n)=2n$, puis $\sigma(S_n)=\sqrt{2n}$ (car $n\ge1$).

**Étape 2 — Résoudre l'inéquation $\sigma(S_n)\ge10$.**
La fonction racine carrée étant croissante sur $[0\,;\,+\infty[$ :
$$\sqrt{2n}\ge10\iff 2n\ge10^2\iff 2n\ge100\iff n\ge50.$$

**Étape 3 — Vérifier le seuil.**
Pour $n=50$ : $V(S_{50})=100$ et $\sigma(S_{50})=\sqrt{100}=10\ge10$, donc $50$ convient. Pour $n=49$ : $\sigma(S_{49})=\sqrt{98}\approx9{,}9<10$, donc $49$ ne convient pas.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{50}$.`,
  ],
  "tle-sommes-va-formulaire-sommes-s2": [
    r`**Étape 1 — Identifier les données.**
On a un échantillon de taille $n=25$ et d'écart type $\sigma=2$. La moyenne est $M_{25}=\frac{S_{25}}{25}$.

**Étape 2 — Appliquer la formule de l'écart type de la moyenne.**
Pour un échantillon de taille $n$, $\sigma(M_n)=\frac{\sigma}{\sqrt{n}}$. Ici,
$$\sigma(M_{25})=\frac{2}{\sqrt{25}}=\frac{2}{5}=0{,}4.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A ($0{,}08$) divise par $25$ au lieu de $\sqrt{25}$ ; la proposition C oublie la division par $\sqrt{n}$ ; la proposition D ($10$) multiplie par $\sqrt{25}$ au lieu de diviser.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}4$ ».`,
    r`**Étape 1 — Repérer la somme et sa taille.**
La somme $S_{30}=X_1+\cdots+X_{30}$ regroupe $n=30$ variables indépendantes de même loi, chacune d'espérance $\mu=7$.

**Étape 2 — Utiliser la linéarité de l'espérance.**
L'espérance d'une somme est la somme des espérances, soit ici $E(S_n)=n\mu$. Donc
$$E(S_{30})=30\times 7=210.$$

**Étape 3 — Vérifier la cohérence.**
Une somme de $30$ variables de moyenne $7$ a une espérance nettement plus grande que $7$, comme le confirme le résultat $210$.

> **Conclusion.** On obtient $E(S_{30})=\boxed{210}$.`,
    r`**Étape 1 — Écrire la formule pour chaque taille.**
Pour un échantillon de taille $n$, $\sigma(M_n)=\frac{\sigma}{\sqrt{n}}$ ; pour l'échantillon de taille $4n$,
$$\sigma(M_{4n})=\frac{\sigma}{\sqrt{4n}}=\frac{\sigma}{2\sqrt{n}}.$$

**Étape 2 — Comparer les deux écarts types.**
On reconnaît $\sigma(M_{4n})=\frac{1}{2}\times\frac{\sigma}{\sqrt{n}}=\frac{\sigma(M_n)}{2}$. L'écart type est donc divisé par $2$ lorsque la taille est multipliée par $4$.

**Étape 3 — Vérifier sur un exemple.**
Avec $\sigma=6$ et $n=9$ : $\sigma(M_9)=\frac{6}{3}=2$ et $\sigma(M_{36})=\frac{6}{6}=1=2\div 2$. La division par $2$ est confirmée.

> **Conclusion.** L'écart type de la moyenne est divisé par « 2 ».`,
    r`**Étape 1 — Rappeler la variance de la moyenne.**
Pour un échantillon de taille $n$ de variance $\sigma^2$, on a $V(S_n)=n\sigma^2$ puis
$$V(M_n)=\frac{1}{n^2}V(S_n)=\frac{\sigma^2}{n}.$$

**Étape 2 — Remplacer la variance de la population.**
Ici $\sigma^2=9$, donc pour tout entier $n\ge 1$,
$$V(M_n)=\frac{9}{n}.$$

**Étape 3 — Contrôler sur une valeur particulière.**
Pour $n=3$, la formule donne $V(M_3)=3$, ce qui correspond à $\frac{\sigma^2}{n}=\frac{9}{3}=3$ : le résultat est cohérent.

> **Conclusion.** On obtient $V(M_n)=\boxed{\dfrac{9}{n}}$, soit [code]9/n[/code].`,
    r`**Étape 1 — Relier la variance de la moyenne à la taille.**
Pour un échantillon de taille $N$, on sait que $V(M_N)=\frac{\sigma^2}{N}$. En particulier, $V(M_n)=\frac{\sigma^2}{n}$.

**Étape 2 — Calculer la nouvelle variance.**
Après multiplication de la taille par $9$, la taille devient $9n$ et la variance de la population reste $\sigma^2$ :
$$V(M_{9n})=\frac{\sigma^2}{9n}=\frac{1}{9}\times\frac{\sigma^2}{n}=\frac{V(M_n)}{9}.$$
La variance est donc divisée par $9$.

**Étape 3 — Écarter les distracteurs.**
Les propositions A et B ($3$) confondent la division de la variance par $9$ avec celle de l'écart type par $\sqrt{9}=3$ ; la proposition D ($9$) traduit une multiplication, contraire à l'effet d'une hausse de $n$.

> **Conclusion.** La bonne réponse est la proposition C : « Elle est divisée par $9$ ».`,
    r`**Étape 1 — Identifier le modèle de la fréquence.**
Ici $n=25$ expériences indépendantes, chacune avec $p=0{,}5$ : la fréquence empirique $F_{25}=\frac{S_{25}}{25}$ vérifie
$$E(F_{25})=p=0{,}5,\qquad V(F_{25})=\frac{p(1-p)}{n}.$$

**Étape 2 — Calculer la variance puis l'écart type.**
$$V(F_{25})=\frac{0{,}5\times 0{,}5}{25}=\frac{0{,}25}{25}=0{,}01.$$
Comme la variance vaut $0{,}01$, l'écart type vaut $\sigma(F_{25})=\sqrt{0{,}01}=0{,}1$.

**Étape 3 — Vérifier.**
On a bien $0{,}1^2=0{,}01$ et un écart type est toujours positif : la valeur obtenue est exacte.

> **Conclusion.** On obtient $\sigma(F_{25})=\boxed{0{,}1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Par définition $M_n=\frac{S_n}{n}$. D'après les formules du cours, $E(M_n)=\frac{1}{n}E(S_n)=\frac{n\mu}{n}=\mu$ : A est vraie. De même, $V(M_n)=\frac{1}{n^2}V(S_n)=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}{n}$ : B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
On a $V(S_n)=n\sigma^2$, donc $\sigma(S_n)=\sqrt{n\sigma^2}=\sqrt{n}\,\sigma$ et non $n\sigma$ : C est fausse. Enfin $E(S_n)=E(X_1)+\cdots+E(X_n)=n\mu$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer $p(1-p)$.**
La fréquence empirique $F_n$ d'un événement de probabilité $p$ dans un échantillon de taille $n$ vérifie $V(F_n)=\frac{p(1-p)}{n}$. Ici $p=0{,}3$, donc
$$p(1-p)=0{,}3\times 0{,}7=0{,}21.$$

**Étape 2 — Diviser par la taille.**
On obtient donc, pour tout entier $n\ge 1$,
$$V(F_n)=\frac{0{,}21}{n}.$$

**Étape 3 — Contrôler sur un exemple.**
Pour $n=21$, la formule donne $V(F_{21})=0{,}01$, ce qui est bien $\frac{0{,}21}{21}$. Le résultat est cohérent et positif, comme toute variance.

> **Conclusion.** On obtient $V(F_n)=\boxed{\dfrac{0{,}21}{n}}$, soit [code]0.21/n[/code].`,
    r`**Étape 1 — Isoler l'écart type cherché.**
Pour un échantillon de taille $n=36$, on a $\sigma(M_{36})=\frac{\sigma}{\sqrt{36}}=\frac{\sigma}{6}$. L'énoncé donne $\sigma(M_{36})=0{,}5$, donc $\frac{\sigma}{6}=0{,}5$.

**Étape 2 — Calculer σ.**
En multipliant par $6$ : $\sigma=0{,}5\times 6=3$.

**Étape 3 — Vérifier et écarter les distracteurs.**
On contrôle $\sigma(M_{36})=\frac{3}{6}=0{,}5$. La proposition A ($18$) multiplie par $36$ au lieu de $6$ ; B ($\frac{1}{12}$) divise par $6$ ; C ($6$) confond $\sqrt{36}$ avec $\sigma$.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Exprimer la variance de la fréquence.**
Pour $p=0{,}6$, on a $p(1-p)=0{,}6\times 0{,}4=0{,}24$, donc
$$V(F_n)=\frac{0{,}24}{n}.$$

**Étape 2 — Traduire la condition sur l'écart type.**
$\sigma(F_n)=0{,}02$ équivaut à $V(F_n)=0{,}02^2=0{,}0004$. On résout donc
$$\frac{0{,}24}{n}=0{,}0004 \iff n=\frac{0{,}24}{0{,}0004}=\frac{2400}{4}=600.$$

**Étape 3 — Vérifier.**
Pour $n=600$, $\frac{0{,}24}{600}=0{,}0004$ et $\sqrt{0{,}0004}=0{,}02$. La valeur $n=600$ convient.

> **Conclusion.** On obtient $n=\boxed{600}$.`,
    r`**Étape 1 — Écrire l'écart type après multiplication de la taille.**
Pour un échantillon de taille $n$, $\sigma(M_n)=\frac{\sigma}{\sqrt{n}}$. Pour une taille $kn$,
$$\sigma(M_{kn})=\frac{\sigma}{\sqrt{kn}}=\frac{\sigma}{\sqrt{k}\sqrt{n}}=\frac{\sigma(M_n)}{\sqrt{k}}.$$
L'écart type est donc divisé par $\sqrt{k}$.

**Étape 2 — Résoudre l'équation.**
On veut une division par $3$, c'est-à-dire $\sqrt{k}=3$, d'où $k=3^2=9$. Il faut donc multiplier $n$ par $9$.

**Étape 3 — Vérifier.**
Avec $k=9$ : $\sqrt{9n}=3\sqrt{n}$, donc $\sigma(M_{9n})=\frac{\sigma}{3\sqrt{n}}=\frac{1}{3}\sigma(M_n)$. L'écart type est bien divisé par $3$.

> **Conclusion.** Il faut multiplier $n$ par « 9 ».`,
    r`**Étape 1 — Calculer la variance de la somme.**
Pour $n$ variables indépendantes de variance $\sigma^2=2$, on a $V(S_n)=n\sigma^2=2n$.

**Étape 2 — Calculer la variance de la moyenne.**
Comme $M_n=\frac{S_n}{n}$, on a $V(M_n)=\frac{1}{n^2}V(S_n)=\frac{2n}{n^2}=\frac{2}{n}$.

**Étape 3 — Soustraire.**
Ainsi, pour tout $n\ge 1$,
$$V(S_n)-V(M_n)=2n-\frac{2}{n}.$$

**Étape 4 — Contrôler sur un exemple.**
Pour $n=2$ : $V(S_2)=4$ et $V(M_2)=\frac{2}{2}=1$, la différence vaut $3$ ; or $2\times 2-\frac{2}{2}=4-1=3$. Le résultat est cohérent.

> **Conclusion.** On obtient $V(S_n)-V(M_n)=\boxed{2n-\dfrac{2}{n}}$, soit [code]2*n-2/n[/code].`,
    r`**Étape 1 — Relier les deux écarts types.**
Pour un échantillon de taille $n$, $\sigma(S_n)=\sqrt{n}\,\sigma$ et $\sigma(M_n)=\frac{\sigma}{\sqrt{n}}$. Leur rapport vaut
$$\frac{\sigma(S_n)}{\sigma(M_n)}=\frac{\sqrt{n}\,\sigma}{\sigma/\sqrt{n}}=n.$$
Ici $n=\frac{10}{0{,}4}=25$.

**Étape 2 — Retrouver σ.**
On a $\sigma(S_{25})=\sqrt{25}\,\sigma=5\sigma=10$, donc $\sigma=2$. On vérifie avec la moyenne : $\sigma(M_{25})=\frac{2}{5}=0{,}4$.

**Étape 3 — Écarter les distracteurs.**
La proposition B ($2{,}5$) est obtenue en divisant $10$ par $4$ ; C ($4$) et D ($5$) ne satisfont pas les deux égalités à la fois. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Calculer la variance d'un lancer.**
Pour un dé équilibré, $E(X_i)=\frac{1+2+3+4+5+6}{6}=3{,}5$ et $E(X_i^2)=\frac{1+4+9+16+25+36}{6}=\frac{91}{6}$. Donc
$$V(X_i)=E(X_i^2)-E(X_i)^2=\frac{91}{6}-\frac{49}{4}=\frac{182-147}{12}=\frac{35}{12}.$$

**Étape 2 — Multiplier par la taille de l'échantillon.**
Les lancers sont indépendants et de même loi : $V(S_{180})=180\,V(X_i)=180\times\frac{35}{12}=15\times 35=525$.

**Étape 3 — Vérifier.**
$180\div 12=15$ et $15\times 35=525$, donc $V(S_{180})=525$. L'écart type correspondant vaut $\sqrt{525}\approx 22{,}9$.

> **Conclusion.** On obtient $V(S_{180})=\boxed{525}$.`,
    r`**Étape 1 — Étudier les propositions A et B.**
Si la taille devient $4n$, alors $\sigma(M_{4n})=\frac{\sigma}{\sqrt{4n}}=\frac{\sigma}{2\sqrt{n}}=\frac{1}{2}\sigma(M_n)$ : A est vraie. De même $V(S_{4n})=4n\sigma^2=4V(S_n)$ : B est vraie.

**Étape 2 — Étudier la proposition C.**
$E(M_n)=\frac{1}{n}E(S_n)=\frac{n\mu}{n}=\mu$ : l'espérance de $M_n$ ne dépend pas de $n$. C est fausse.

**Étape 3 — Étudier la proposition D.**
$V(M_n)=\frac{\sigma^2}{n}$ et $V(S_n)=n\sigma^2$. Pour $n\ge 1$, $n^2\ge 1$ donc $\frac{\sigma^2}{n}\le n\sigma^2$, c'est-à-dire $V(M_n)\le V(S_n)$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer l'écart type de la somme.**
Ici $\sigma^2=9$, donc $\sigma=3$. Comme $V(S_n)=n\sigma^2=9n$, on a $\sigma(S_n)=\sqrt{9n}=3\sqrt{n}$.

**Étape 2 — Calculer l'écart type de la moyenne.**
$V(M_n)=\frac{\sigma^2}{n}=\frac{9}{n}$, donc $\sigma(M_n)=\frac{3}{\sqrt{n}}$.

**Étape 3 — Soustraire les deux expressions.**
Pour tout $n\ge 1$,
$$\sigma(S_n)-\sigma(M_n)=3\sqrt{n}-\frac{3}{\sqrt{n}}.$$

**Étape 4 — Contrôler.**
Pour $n=4$ : $\sigma(S_4)=3\times 2=6$ et $\sigma(M_4)=\frac{3}{2}$, la différence vaut $4{,}5$ ; l'expression donne $3\times 2-\frac{3}{2}=6-1{,}5=4{,}5$. C'est cohérent.

> **Conclusion.** On obtient $\sigma(S_n)-\sigma(M_n)=\boxed{3\sqrt{n}-\dfrac{3}{\sqrt{n}}}$, soit [code]3*sqrt(n)-3/sqrt(n)[/code].`,
    r`**Étape 1 — Exprimer chaque écart type.**
La population a pour écart type $\sigma$. Pour le premier échantillon, $\sigma(M_{16})=\frac{\sigma}{\sqrt{16}}=\frac{\sigma}{4}$. Pour le second, $\sigma(M_{25})=\frac{\sigma}{\sqrt{25}}=\frac{\sigma}{5}$.

**Étape 2 — Calculer le rapport.**
$$\frac{\sigma(M_{25})}{\sigma(M_{16})}=\frac{\sigma/5}{\sigma/4}=\frac{4}{5}.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A ($\frac{5}{4}$) inverse le rapport ; les propositions B et C comparent $25$ et $16$ sans passer par les racines carrées. Seule D donne le quotient correct.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{4}{5}$ ».`,
    r`**Étape 1 — Exprimer l'écart type de la fréquence.**
Pour $p=0{,}5$, on a $p(1-p)=0{,}25$ et
$$\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}25}{n}}.$$

**Étape 2 — Élever au carré et résoudre.**
La condition $\sigma(F_n)\le 0{,}01$ équivaut, puisque les quantités sont positives, à
$$\frac{0{,}25}{n}\le 0{,}01^2=0{,}0001 \iff n\ge \frac{0{,}25}{0{,}0001}=2500.$$

**Étape 3 — Conclure sur le plus petit entier.**
Le plus petit entier $n$ vérifiant cette inégalité est $n=2500$. Pour $n=2500$, $\sigma(F_{2500})=\sqrt{0{,}0001}=0{,}01$, l'inégalité est bien vérifiée.

> **Conclusion.** La plus petite valeur est $n=\boxed{2500}$.`,
    r`**Étape 1 — Exprimer l'écart type de la fréquence.**
Ici $p=0{,}6$, donc $p(1-p)=0{,}6\times 0{,}4=0{,}24$ et
$$\sigma(F_n)=\sqrt{\frac{0{,}24}{n}}.$$

**Étape 2 — Résoudre l'équation.**
$\sigma(F_n)=0{,}05$ équivaut à $\frac{0{,}24}{n}=0{,}05^2=0{,}0025$, d'où
$$n=\frac{0{,}24}{0{,}0025}=\frac{2400}{25}=96.$$

**Étape 3 — Vérifier et écarter les distracteurs.**
Pour $n=96$, $\frac{0{,}24}{96}=0{,}0025$ et $\sqrt{0{,}0025}=0{,}05$. La proposition B ($4{,}8$) oublie d'élever $0{,}05$ au carré ; C ($24$) et D ($240$) ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition A : « $96$ ».`,
    r`**Étape 1 — Calculer l'espérance de la somme.**
Avec $n=64$ et $\mu=50$, $E(S_{64})=n\mu=64\times 50=3200$ : A est vraie.

**Étape 2 — Calculer l'écart type et la variance de la moyenne.**
$\sigma(M_{64})=\frac{\sigma}{\sqrt{64}}=\frac{12}{8}=1{,}5$ : B est vraie. De plus $V(M_{64})=\sigma(M_{64})^2=1{,}5^2=2{,}25$ : D est vraie.

**Étape 3 — Calculer la variance de la somme.**
$V(S_{64})=n\sigma^2=64\times 144=9216$, et non $144$ (qui est seulement $\sigma^2$). La proposition C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
  ],
  "tle-sommes-va-formulaire-sommes-s3": [
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour une variable de Bernoulli $B$ de paramètre $p$, on a $V(B)=p(1-p)$.
**Étape 2 — Calculer.**
Avec $p=0{,}35$, on obtient $V(B)=0{,}35\times(1-0{,}35)=0{,}35\times0{,}65=0{,}2275$.
**Étape 3 — Écarter les distracteurs.**
La proposition A donne $p$, c'est-à-dire l'espérance $E(B)$ ; la proposition B donne $1-p$ ; la proposition D calcule $p^2=0{,}1225$ au lieu de $p(1-p)$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}2275$ ».`,
    r`**Étape 1 — Reconnaître une somme de variables de Bernoulli.**
Si $X\sim\mathcal{B}(n\,;\,p)$, alors $X$ est la somme de $n$ variables de Bernoulli indépendantes de paramètre $p$, et son espérance vaut $E(X)=np$. Ici $n=40$ et $p=0{,}25$.
**Étape 2 — Calculer l'espérance.**
On obtient $E(X)=40\times0{,}25=40\times\frac{1}{4}=10$.
**Étape 3 — Vérifier.**
Chaque épreuve apporte en moyenne $0{,}25$ succès ; pour $40$ épreuves, cela fait bien $40\times0{,}25=10$ succès en moyenne.

> **Conclusion.** L'espérance est $\boxed{10}$.`,
    r`**Étape 1 — Calculer la variance.**
Pour $B$ de Bernoulli de paramètre $p=0{,}2$, on a $V(B)=p(1-p)=0{,}2\times0{,}8=0{,}16$.
**Étape 2 — Prendre la racine carrée.**
L'écart type est $\sigma(B)=\sqrt{V(B)}=\sqrt{0{,}16}=0{,}4$, car $0{,}4^2=0{,}16$. On peut aussi écrire $0{,}2\times0{,}8=\frac{2}{10}\times\frac{8}{10}=\frac{16}{100}$, dont la racine carrée vaut $\frac{4}{10}=\frac{2}{5}$.
**Étape 3 — Contrôler.**
L'écart type est bien positif et $0{,}4^2=0{,}16$ redonne la variance.

> **Conclusion.** La réponse est « 0,4 » (soit $\frac{2}{5}$).`,
    r`**Étape 1 — Énoncer la formule.**
Une variable de Bernoulli $B$ prend les valeurs $1$ et $0$ avec les probabilités $p$ et $1-p$. Sa variance vaut $V(B)=p(1-p)$.
**Étape 2 — Traduire pour le correcteur automatique.**
L'expression attendue en fonction de $p$ est le produit de $p$ par $1-p$, que l'on écrit avec une multiplication explicite : $p\times(1-p)$.
**Étape 3 — Vérifier sur un cas particulier.**
Pour $p=0{,}5$, la formule donne $0{,}5\times0{,}5=0{,}25$, ce qui est bien le maximum $p(1-p)\le\frac{1}{4}$.

> **Conclusion.** On obtient $V(B)=\boxed{p(1-p)}$, soit [code]p*(1-p)[/code].`,
    r`**Étape 1 — Vérifier les hypothèses de stabilité.**
$X$ est la somme de $12$ variables de Bernoulli indépendantes de paramètre $0{,}3$, et $Y$ celle de $8$ variables de même paramètre. Comme $X$ et $Y$ sont indépendantes, les $20$ variables sont mutuellement indépendantes.
**Étape 2 — Appliquer la stabilité.**
La somme de $n$ et $m$ variables de Bernoulli indépendantes de même paramètre $p$ suit $\mathcal{B}(n+m\,;\,p)$. Ainsi $X+Y\sim\mathcal{B}(12+8\,;\,0{,}3)=\mathcal{B}(20\,;\,0{,}3)$ : proposition A.
**Étape 3 — Écarter les distracteurs et contrôler.**
B multiplie les paramètres ($0{,}3^2=0{,}09$), C les additionne ($0{,}6$) et D oublie que les hypothèses sont réunies. De plus $E(X+Y)=3{,}6+2{,}4=6$ et $V(X+Y)=2{,}52+1{,}68=4{,}2=20\times0{,}3\times0{,}7$.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathcal{B}(20\,;\,0{,}3)$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
$X\sim\mathcal{B}(n\,;\,p)$ avec $n=50$ et $p=0{,}4$, donc $1-p=0{,}6$.
**Étape 2 — Appliquer la formule de la variance.**
On obtient $V(X)=np(1-p)=50\times0{,}4\times0{,}6=50\times0{,}24=12$.
**Étape 3 — Éviter les pièges.**
Oublier le facteur $1-p$ donnerait $np=20$, qui est l'espérance et non la variance. L'écart type, lui, vaut $\sqrt{12}\approx3{,}46$, et non $12$.

> **Conclusion.** La variance est $\boxed{12}$.`,
    r`**Étape 1 — Vérifier les propositions A, C et D.**
Pour une variable de Bernoulli $B$ de paramètre $p$, le cours donne $E(B)=p$, $V(B)=p(1-p)$ et $\sigma(B)=\sqrt{p(1-p)}$ : A et D sont vraies. Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $E(X)=np$ : C est vraie.
**Étape 2 — Réfuter la proposition B.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, la variance vaut $V(X)=np(1-p)$ et l'écart type est sa racine carrée : $\sigma(X)=\sqrt{np(1-p)}$. La proposition B confond écart type et variance, donc elle est fausse.
**Étape 3 — Contrôler sur un exemple.**
Pour $n=10$ et $p=0{,}5$, on a $E(X)=5$, $V(X)=2{,}5$ et $\sigma(X)=\sqrt{2{,}5}\approx1{,}58$, différent de $np(1-p)=2{,}5$.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Reconnaître la loi de X.**
On répète $n=20$ épreuves de Bernoulli identiques et indépendantes de paramètre $p$ ; le nombre de succès $X$ suit donc la loi binomiale $\mathcal{B}(20\,;\,p)$.
**Étape 2 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $V(X)=np(1-p)$. Ici $V(X)=20p(1-p)$, que l'on peut aussi développer en $20p-20p^2$.
**Étape 3 — Vérifier.**
Pour $p=\frac{1}{2}$, la formule donne $20\times\frac{1}{2}\times\frac{1}{2}=5$. Pour $p=0$ ou $p=1$, la variance est nulle, ce qui est cohérent.

> **Conclusion.** On obtient $V(X)=\boxed{20p(1-p)}$, soit [code]20*p*(1-p)[/code].`,
    r`**Étape 1 — Étudier la variance.**
Pour $p\in[0\,;\,1]$, on a $p(1-p)=p-p^2=\frac{1}{4}-\left(p-\frac{1}{2}\right)^2$. Comme un carré est positif ou nul, $p(1-p)\le\frac{1}{4}$, avec égalité si et seulement si $p=\frac{1}{2}$.
**Étape 2 — Conclure sur le maximum.**
La variance est donc maximale pour $p=\frac{1}{2}$, et ce maximum vaut $\frac{1}{4}$ : proposition D.
**Étape 3 — Écarter les distracteurs.**
A est fausse : pour $p=\frac{1}{4}$, $p(1-p)=\frac{3}{16}$, pas $\frac{1}{2}$. B est fausse : le maximum vaut $\frac{1}{4}$, pas $\frac{1}{2}$. C est fausse : le minimum est $0$, atteint pour $p=0$ ou $p=1$.

> **Conclusion.** La bonne réponse est la proposition D : « La variance est maximale pour $p=\frac{1}{2}$, et ce maximum vaut $\frac{1}{4}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $X$ et $Y$ sont indépendantes, les variances s'additionnent : $V(X+Y)=V(X)+V(Y)$, donc A est vraie. Pour tous réels $a$ et $b$, la variance ignore la translation et multiplie par $a^2$ : $V(aX+b)=a^2V(X)$, donc B est vraie.
**Étape 2 — Réfuter C.**
Si $X$ et $Y$ sont indépendantes et valent $1$ avec probabilité $\frac{1}{2}$, alors $X+Y\sim\mathcal{B}(2\,;\,0{,}5)$, donc $\sigma(X+Y)=\sqrt{0{,}5}\approx0{,}707$, tandis que $\sigma(X)+\sigma(Y)=0{,}5+0{,}5=1$. C est fausse.
**Étape 3 — Réfuter D.**
Sans indépendance, $V(X+Y)$ n'est pas forcément $V(X)+V(Y)$. Avec $X=Y$ de Bernoulli de paramètre $\frac{1}{2}$, $V(X+Y)=V(2X)=4\times0{,}25=1$ alors que $V(X)+V(Y)=0{,}5$. D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
L'espérance d'une somme est toujours la somme des espérances, même lorsque les variables ne sont pas indépendantes : $E(G_1+G_2+G_3)=E(G_1)+E(G_2)+E(G_3)$. De plus, $E(G_1+G_2+G_3-15)=E(G_1+G_2+G_3)-15$.
**Étape 2 — Calculer.**
On obtient $E(G)=12+7+18-15=37-15=22$.
**Étape 3 — Préciser le rôle de l'indépendance.**
Le calcul de l'espérance ne nécessite aucune indépendance. En revanche, calculer $V(G)$ demanderait des hypothèses supplémentaires. Le gain net moyen est bien $22$ euros.

> **Conclusion.** L'espérance du gain net est $\boxed{22}$.`,
    r`**Étape 1 — Calculer la variance de la somme.**
Les variables $X_i$ sont indépendantes et ont toutes pour variance $9$, donc les variances s'additionnent : $V(X_1+\cdots+X_{36})=36\times9=324$.
**Étape 2 — Diviser par n au carré.**
Comme $M_{36}=\frac{1}{36}(X_1+\cdots+X_{36})$, on a $V(M_{36})=\left(\frac{1}{36}\right)^2\times324=\frac{324}{1296}=\frac{1}{4}$. On retrouve la formule $V(M_n)=\frac{\sigma^2}{n}=\frac{9}{36}=\frac{1}{4}$ : proposition B.
**Étape 3 — Écarter les distracteurs.**
A oublie la division par $n$ dans la variance. C donne la variance de la somme $324$ et non celle de la moyenne. D confond variance et écart type : $\sigma(M_{36})=\frac{3}{\sqrt{36}}=\frac{1}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{4}$ ».`,
    r`**Étape 1 — Calculer les variances de X et de Y.**
$X\sim\mathcal{B}(5\,;\,p)$ donne $V(X)=5p(1-p)$ et $Y\sim\mathcal{B}(3\,;\,p)$ donne $V(Y)=3p(1-p)$.
**Étape 2 — Utiliser l'indépendance et le coefficient 2.**
Comme $X$ et $Y$ sont indépendantes, $V(2X+Y)=V(2X)+V(Y)=2^2V(X)+V(Y)$. Ainsi $V(2X+Y)=4\times5p(1-p)+3p(1-p)=20p(1-p)+3p(1-p)=23p(1-p)$.
**Étape 3 — Vérifier sur un cas particulier.**
Pour $p=\frac{1}{2}$, on obtient $V(X)=\frac{5}{4}$ et $V(Y)=\frac{3}{4}$, donc $V(2X+Y)=4\times\frac{5}{4}+\frac{3}{4}=\frac{23}{4}$, ce qui correspond à $23\times\frac{1}{4}$.

> **Conclusion.** On obtient $V(2X+Y)=\boxed{23p(1-p)}$, soit [code]23*p*(1-p)[/code].`,
    r`**Étape 1 — Exploiter le rapport variance sur espérance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$ avec $np\ne0$, on a $\frac{V(X)}{E(X)}=\frac{np(1-p)}{np}=1-p$. Ici $\frac{V(X)}{E(X)}=\frac{4{,}5}{18}=\frac{1}{4}$, donc $1-p=\frac{1}{4}$ et $p=\frac{3}{4}$.
**Étape 2 — Déterminer n.**
De $E(X)=np=18$, on tire $n=\frac{18}{p}=\frac{18}{3/4}=18\times\frac{4}{3}=24$. Vérification : $V(X)=24\times\frac{3}{4}\times\frac{1}{4}=\frac{72}{16}=4{,}5$.
**Étape 3 — Écarter les distracteurs.**
A confond $p$ avec $1-p=\frac{V(X)}{E(X)}$ et trouve $n=72$. B donne $E(X)=24\times\frac{1}{4}=6$. D prend $n=E(X)=18$, ce qui donne $E(X)=18\times\frac{3}{4}=13{,}5$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $n=24$ et $p=\frac{3}{4}$ ».`,
    r`**Étape 1 — Vérifier A.**
$X$ et $Y$ sont indépendantes, de même paramètre $p=0{,}2$. La stabilité donne $X+Y\sim\mathcal{B}(10+15\,;\,0{,}2)=\mathcal{B}(25\,;\,0{,}2)$ : A est vraie.
**Étape 2 — Réfuter B.**
Les paramètres diffèrent ($0{,}2$ et $0{,}3$), donc la stabilité ne s'applique pas. D'ailleurs $E(X+Y)=2+4{,}5=6{,}5\ne25\times0{,}5=12{,}5$. B est fausse.
**Étape 3 — Vérifier C et D.**
Sans indépendance, $X+Y$ ne suit pas nécessairement une loi binomiale : C est vraie. Par indépendance, $V(X+Y)=1{,}6+2{,}4=4$ et $E(X+Y)=2+3=5$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Exprimer la variance.**
Pour $X\sim\mathcal{B}(100\,;\,p)$, on a $V(X)=100p(1-p)$. La condition $V(X)\ge24$ équivaut à $p(1-p)\ge\frac{24}{100}=\frac{6}{25}=0{,}24$.
**Étape 2 — Résoudre l'inéquation.**
On a $p(1-p)\ge0{,}24\iff p^2-p+0{,}24\le0$. Le discriminant est $\Delta=1-4\times0{,}24=0{,}04$, de racine carrée $0{,}2$. Les racines sont $\frac{1-0{,}2}{2}=0{,}4$ et $\frac{1+0{,}2}{2}=0{,}6$. Le trinôme est négatif ou nul entre ses racines, donc $p\in[0{,}4\,;\,0{,}6]$ : proposition A.
**Étape 3 — Écarter les distracteurs.**
B oublie la partie $[0{,}4\,;\,0{,}5[$, C donne l'extérieur de l'intervalle, D est faux car $p=0{,}4$ donne exactement $V(X)=100\times0{,}4\times0{,}6=24$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $p\in[0{,}4\,;\,0{,}6]$ ».`,
    r`**Étape 1 — Calculer les variances de X et de Y.**
$X\sim\mathcal{B}(12\,;\,p)$ donne $V(X)=12p(1-p)$ et $Y\sim\mathcal{B}(8\,;\,p)$ donne $V(Y)=8p(1-p)$.
**Étape 2 — Tenir compte du signe moins et des coefficients.**
Comme $X$ et $Y$ sont indépendantes, $V(3X-2Y)=V(3X)+V(2Y)=3^2V(X)+2^2V(Y)$ ; le signe moins disparaît en élevant au carré. Donc $V(Z)=9\times12p(1-p)+4\times8p(1-p)=108p(1-p)+32p(1-p)=140p(1-p)$.
**Étape 3 — Vérifier.**
Pour $p=\frac{1}{2}$, on a $V(X)=3$, $V(Y)=2$ et $V(Z)=9\times3+4\times2=35$, ce qui égale $140\times\frac{1}{4}$.

> **Conclusion.** On obtient $V(Z)=\boxed{140p(1-p)}$, soit [code]140*p*(1-p)[/code].`,
    r`**Étape 1 — Calculer la variance de X.**
Pour $X\sim\mathcal{B}(n\,;\,0{,}5)$, on a $V(X)=n\times0{,}5\times0{,}5=\frac{n}{4}$.
**Étape 2 — Calculer la variance et l'écart type de la fréquence.**
Comme $F=\frac{X}{n}$, on a $V(F)=\frac{V(X)}{n^2}=\frac{n}{4n^2}=\frac{1}{4n}$, puis $\sigma(F)=\sqrt{\frac{1}{4n}}=\frac{1}{2\sqrt{n}}$.
**Étape 3 — Résoudre l'inégalité.**
On veut $\frac{1}{2\sqrt{n}}\le0{,}05=\frac{1}{20}$, soit $2\sqrt{n}\ge20$, donc $\sqrt{n}\ge10$ et $n\ge100$. La plus petite valeur entière est $n=100$ : en effet $\sigma(F)=\frac{1}{2\times10}=0{,}05$ pour $n=100$, et $\sigma(F)>0{,}05$ pour $n=99$.

> **Conclusion.** La réponse est « 100 ».`,
    r`**Étape 1 — Identifier les lois et utiliser la stabilité.**
$X_A$ est la somme de $40$ variables de Bernoulli indépendantes de paramètre $0{,}05$, donc $X_A\sim\mathcal{B}(40\,;\,0{,}05)$. De même $X_B\sim\mathcal{B}(60\,;\,0{,}05)$. Comme les productions des deux machines sont indépendantes, la stabilité donne $X=X_A+X_B\sim\mathcal{B}(40+60\,;\,0{,}05)=\mathcal{B}(100\,;\,0{,}05)$.
**Étape 2 — Calculer la variance de X.**
On obtient $V(X)=100\times0{,}05\times0{,}95=100\times0{,}0475=4{,}75$.
**Étape 3 — Passer à la moyenne de 25 productions.**
Les $25$ productions sont indépendantes et ont la même variance $4{,}75$. La variance de leur moyenne $M$ vaut donc $V(M)=\frac{V(X)}{25}=\frac{4{,}75}{25}=0{,}19$. On vérifie que $0{,}19\times25=4{,}75$.

> **Conclusion.** La variance de la moyenne est $\boxed{0.19}$.`,
    r`**Étape 1 — Déterminer p.**
$X$ compte le nombre de $6$ en $25$ lancers indépendants, donc $X\sim\mathcal{B}(25\,;\,p)$ et $E(X)=25p$. Comme $E(X)=5$, on obtient $p=\frac{5}{25}=0{,}2$.
**Étape 2 — Calculer la variance de X puis celle de G.**
On a $V(X)=25\times0{,}2\times0{,}8=25\times0{,}16=4$. Le gain est $G=2X-25$ : l'ajout d'une constante ne change pas la variance et le coefficient $2$ est élevé au carré, donc $V(G)=2^2V(X)=4\times4=16$.
**Étape 3 — Calculer la variance de la moyenne de 100 parties.**
Les $100$ gains sont indépendants et de même variance $16$. Ainsi $V(M)=\frac{V(G)}{100}=\frac{16}{100}=0{,}16$. On vérifie que $0{,}16\times100=16$.

> **Conclusion.** La variance de la moyenne des gains est $\boxed{0.16}$.`,
  ],
};
