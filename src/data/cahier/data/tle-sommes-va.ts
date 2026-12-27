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
};
