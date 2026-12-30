import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-binomiale (Schéma de Bernoulli et loi binomiale). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-probabilites-p3-s0": [
    { title: r`Univers d'un lancer de dé`, prompt: r`On lance un dé équilibré à six faces et on lit le numéro obtenu. L'univers $\Omega$ de cette expérience est :`, type: "qcm", options: [r`$\{1;2;3;4;5;6\}$`, r`$\{0;1;2;3;4;5;6\}$`, r`$\{1;2;3;4;5\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Cardinal de l'événement « pair »`, prompt: r`On lance un dé équilibré à six faces et on note $A$ l'événement « obtenir un nombre pair ». Quel est le cardinal de $A$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Événement impossible`, prompt: r`Vrai ou faux : l'événement impossible d'une expérience aléatoire est noté $\Omega$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Multiples de $3$`, prompt: r`Dans un sac de $12$ boules numérotées de $1$ à $12$, on tire une boule au hasard. Soit $A$ l'événement « obtenir un multiple de $3$ ». Combien d'issues réalisent $A$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Vocabulaire des événements`, prompt: r`Parmi les affirmations suivantes sur les événements d'un univers $\Omega$, lesquelles sont vraies ?`, type: "multi", options: [r`L'événement certain est $\Omega$.`, r`L'événement impossible est $\varnothing$.`, r`Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$.`, r`L'événement $A\cup B$ signifie « $A$ et $B$ à la fois ».`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Événement contraire`, prompt: r`On lance un dé équilibré à six faces. Soit $A=\{2;4;6\}$ l'événement « obtenir un nombre pair ». Quel est l'événement contraire $\overline A$ ?`, type: "qcm", options: [r`$\{2;4;6\}$`, r`$\{1;3;5\}$`, r`$\{1;2;3;4;5;6\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Cardinal du contraire`, prompt: r`Dans une urne contenant $20$ boules numérotées de $1$ à $20$, on tire une boule. Soit $A$ l'événement « obtenir un nombre strictement supérieur à $14$ ». Combien d'issues réalisent $\overline A$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Réunion de deux événements`, prompt: r`Vrai ou faux : si $A$ et $B$ sont deux événements d'un même univers $\Omega$, alors $A\cup B$ signifie « $A$ ou $B$ ». Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Univers de deux lancers de pièce`, prompt: r`On lance deux fois une pièce équilibrée et on note chaque résultat par $P$ (pile) ou $F$ (face). Combien d'issues l'univers $\Omega$ contient-il ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Cardinaux et incompatibilité`, prompt: r`Dans un univers $\Omega$ de cardinal $10$, deux événements $A$ et $B$ vérifient $\operatorname{Card}(A)=4$, $\operatorname{Card}(B)=5$ et $\operatorname{Card}(A\cap B)=2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\operatorname{Card}(A\cup B)=7$.`, r`$A\cup B$ est réalisé si et seulement si $A$ ou $B$ est réalisé.`, r`$\overline A$ contient $6$ issues.`, r`$A$ et $B$ sont incompatibles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Signification de $A\cap B$`, prompt: r`On tire une carte d'un jeu de $32$ cartes. Soit $A$ l'événement « obtenir un cœur » et $B$ l'événement « obtenir une figure ». Que signifie l'événement $A\cap B$ ?`, type: "qcm", options: [r`obtenir un cœur ou une figure`, r`obtenir une figure qui n'est pas un cœur`, r`obtenir un cœur et une figure`, r`obtenir une carte qui n'est ni un cœur ni une figure`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Cardinal d'une réunion`, prompt: r`On lance un dé équilibré à six faces. Soit $A=\{2;4;6\}$ et $B=\{5;6\}$. Combien d'issues réalisent l'événement $A\cup B$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Incompatibilité`, prompt: r`Vrai ou faux : deux événements $A$ et $B$ sont incompatibles lorsque $A\cap B=\varnothing$, c'est-à-dire lorsqu'ils ne peuvent pas se réaliser en même temps. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Questionnaire binaire`, prompt: r`Un questionnaire comporte $6$ questions et, pour chacune, deux réponses possibles : oui ou non. Combien d'issues l'univers des réponses possibles contient-il ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 4 },
    { title: r`Réunion, intersection et contraire`, prompt: r`On lance un dé à six faces. Soit $A=\{1;3;5\}$ et $B=\{5;6\}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\overline A=\{2;4;6\}$.`, r`$A\cup B=\{1;3;5;6\}$.`, r`$A\cap B=\{5\}$.`, r`$A$ et $B$ sont incompatibles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Sommes extrêmes de deux dés`, prompt: r`On lance deux dés équilibrés et on note la somme des deux résultats. Soit $A$ l'événement « la somme vaut $2$ » et $B$ l'événement « la somme vaut $12$ ». Que peut-on dire de $A$ et $B$ ?`, type: "qcm", options: [r`ils sont égaux`, r`ils sont contraires`, r`$A\cap B=\Omega$`, r`ils sont incompatibles`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Anglais et espagnol`, prompt: r`Dans une classe de $30$ élèves, $18$ étudient l'anglais, $12$ étudient l'espagnol et $5$ étudient les deux langues. Combien d'élèves n'étudient ni l'anglais ni l'espagnol ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Événement et contraire`, prompt: r`Vrai ou faux : pour tout événement $A$ d'un univers $\Omega$, les événements $A$ et $\overline A$ sont incompatibles et leur réunion est $\Omega$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Multiples de $3$ et de $5$`, prompt: r`On choisit un entier au hasard entre $1$ et $100$. Soit $A$ l'événement « l'entier est divisible par $3$ » et $B$ l'événement « l'entier est divisible par $5$ ». Combien d'entiers réalisent $A\cap B$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
    { title: r`Synthèse sur les événements`, prompt: r`Parmi les affirmations suivantes sur les événements d'un univers $\Omega$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A\subset B$, alors $A\cap B=A$.`, r`$A\cup\overline A=\Omega$.`, r`$\overline{\overline A}=A$.`, r`$\overline{A\cup B}=\overline A\cup\overline B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-probabilites-p3-s1": [
    { title: r`Condition pour une loi de probabilité`, prompt: r`Pour qu'une application $P$ définie sur les événements de $\Omega$ soit une loi de probabilité, on doit avoir notamment :`, type: "qcm", options: [r`la somme des probabilités des issues de $\Omega$ vaut $0$`, r`la somme des probabilités des issues de $\Omega$ vaut $1$`, r`chaque événement de $\Omega$ a pour probabilité $1$`, r`la somme des probabilités des issues de $\Omega$ vaut $\operatorname{Card}(\Omega)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité du contraire`, prompt: r`Dans une expérience aléatoire, un événement $A$ vérifie $P(A)=0{,}35$. Que vaut $P(\overline A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.65 }, difficulty: 1 },
    { title: r`Probabilité de l'univers`, prompt: r`Vrai ou faux : dans toute loi de probabilité sur un univers fini $\Omega$, on a $P(\Omega)=1$ et $P(\varnothing)=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Quatrième probabilité manquante`, prompt: r`Une loi de probabilité est donnée sur $\Omega=\{\omega_1;\omega_2;\omega_3;\omega_4\}$ par $P(\omega_1)=0{,}2$, $P(\omega_2)=0{,}3$ et $P(\omega_3)=0{,}4$. Que vaut $P(\omega_4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 1 },
    { title: r`Propriétés d'une loi de probabilité`, prompt: r`Parmi les affirmations suivantes sur une loi de probabilité $P$ sur $\Omega$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout événement $A$, $0\le P(A)\le 1$.`, r`Pour tout événement $A$, $P(\overline A)=1-P(A)$.`, r`Si $A$ et $B$ sont incompatibles, alors $P(A\cup B)=P(A)+P(B)$.`, r`On a $P(\varnothing)=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Réunion d'événements incompatibles`, prompt: r`Deux événements $A$ et $B$ d'un même univers sont incompatibles, avec $P(A)=0{,}3$ et $P(B)=0{,}5$. Que vaut $P(A\cup B)$ ?`, type: "qcm", options: [r`$0{,}15$`, r`$0{,}2$`, r`$0{,}8$`, r`$0{,}65$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Complément d'une probabilité`, prompt: r`Un événement $B$ vérifie $P(B)=0{,}42$. Déterminer $P(\overline B)$.`, type: "numeric", answer: { type: "numeric", value: 0.58 }, difficulty: 2 },
    { title: r`Additivité systématique ?`, prompt: r`Vrai ou faux : pour tous événements $A$ et $B$ d'un même univers, on a $P(A\cup B)=P(A)+P(B)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Somme des probabilités`, prompt: r`Sur $\Omega=\{\omega_1;\omega_2;\omega_3;\omega_4\}$, une loi de probabilité vérifie $P(\omega_1)=0{,}1$, $P(\omega_2)=0{,}2$ et $P(\omega_3)=0{,}3$. Déterminer $P(\omega_4)$.`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Lire une loi donnée par un tableau`, prompt: r`Une variable aléatoire discrète est remplacée ici par la loi des issues $1$, $2$, $3$, $4$ d'un univers : $P(1)=0{,}1$, $P(2)=0{,}25$, $P(3)=0{,}15$ et $P(4)=0{,}5$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des quatre probabilités vaut $1$.`, r`La probabilité de $\{1;3\}$ vaut $0{,}25$.`, r`La probabilité de $\{2;4\}$ vaut $0{,}75$.`, r`La probabilité de $\{1;2\}$ vaut $0{,}5$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Troisième probabilité d'une partition`, prompt: r`Trois événements incompatibles $A$, $B$ et $C$ forment une partition de $\Omega$. On donne $P(A)=0{,}2$ et $P(B)=0{,}35$. Que vaut $P(C)$ ?`, type: "qcm", options: [r`$0{,}55$`, r`$0{,}45$`, r`$0{,}4$`, r`$0{,}35$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Probabilité qu'aucun ne se réalise`, prompt: r`Deux événements incompatibles $A$ et $B$ vérifient $P(A)=0{,}6$ et $P(B)=0{,}25$. Déterminer la probabilité que ni $A$ ni $B$ ne se réalise.`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 3 },
    { title: r`Encadrement de $P(A)$`, prompt: r`Vrai ou faux : pour tout événement $A$ d'un univers $\Omega$ muni d'une loi de probabilité $P$, on a $0\le P(A)\le 1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Loi proportionnelle`, prompt: r`Sur $\Omega=\{\omega_1;\omega_2;\omega_3\}$, une loi de probabilité vérifie $P(\omega_1)=x$, $P(\omega_2)=x$ et $P(\omega_3)=2x$. Déterminer $P(\omega_3)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Incompatibles et contraires`, prompt: r`Deux événements incompatibles $A$ et $B$ vérifient $P(A)=0{,}2$ et $P(B)=0{,}45$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A\cup B)=0{,}65$`, r`$P(\overline A)=0{,}8$`, r`$P(A\cap B)=0$`, r`$P(\overline{A\cup B})=0{,}45$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètre d'une loi proportionnelle`, prompt: r`Sur $\Omega=\{\omega_1;\omega_2;\omega_3;\omega_4\}$, une loi de probabilité vérifie $P(\omega_1)=2x$, $P(\omega_2)=x$, $P(\omega_3)=3x$ et $P(\omega_4)=4x$. Que vaut $P(\omega_4)$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}1$`, r`$0{,}2$`, r`$0{,}3$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Compléter une loi`, prompt: r`Une loi de probabilité sur $\Omega=\{\omega_1;\omega_2;\omega_3\}$ vérifie $P(\omega_1)=0{,}5$ et $P(\omega_2)=0{,}3$. Déterminer $P(\omega_3)$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 5 },
    { title: r`Somme d'un événement et de son contraire`, prompt: r`Vrai ou faux : pour tout événement $A$, $P(A)+P(\overline A)=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Paramètres liés dans une loi`, prompt: r`Deux événements incompatibles $A$ et $B$ vérifient $P(A)=2P(B)$ et $P(A\cup B)=0{,}6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A)=0{,}4$`, r`$P(B)=0{,}2$`, r`$P(\overline A)=0{,}6$`, r`$P(\overline B)=0{,}4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Loi sur cinq issues`, prompt: r`Sur $\Omega=\{\omega_1;\omega_2;\omega_3;\omega_4;\omega_5\}$, une loi de probabilité vérifie $P(\omega_1)=0{,}1$, $P(\omega_2)=0{,}15$, $P(\omega_3)=0{,}25$, $P(\omega_4)=3P(\omega_5)$. Déterminer $P(\omega_4)$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 6 },
  ],
  "tle-probabilites-p3-s2": [
    { title: r`Formule de la réunion`, prompt: r`Pour tous événements $A$ et $B$ d'un même univers, $P(A\cup B)$ vaut :`, type: "qcm", options: [r`$P(A)+P(B)$`, r`$P(A)+P(B)-P(A\cap B)$`, r`$P(A)\times P(B)$`, r`$1-P(A)-P(B)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul direct d'une réunion`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}2$. Déterminer $P(A\cup B)$.`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Formule de réunion`, prompt: r`Vrai ou faux : pour tous événements $A$ et $B$, on a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Réunion avec intersection`, prompt: r`On donne $P(A)=0{,}6$, $P(B)=0{,}3$ et $P(A\cap B)=0{,}1$. Que vaut $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Propriétés de la réunion`, prompt: r`Parmi les affirmations suivantes sur deux événements $A$ et $B$, lesquelles sont vraies ?`, type: "multi", options: [r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`, r`Si $A\cap B=\varnothing$, alors $P(A\cup B)=P(A)+P(B)$.`, r`Si $A\subset B$, alors $P(A)\le P(B)$.`, r`On a toujours $P(A\cup B)\le P(A)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Réunion de probabilités élevées`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}7$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}3$. Que vaut $P(A\cup B)$ ?`, type: "qcm", options: [r`$0{,}7$`, r`$0{,}8$`, r`$0{,}9$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Retrouver l'intersection`, prompt: r`On sait que $P(A\cup B)=0{,}8$, $P(A)=0{,}5$ et $P(B)=0{,}6$. Déterminer $P(A\cap B)$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Intersection isolée`, prompt: r`Vrai ou faux : pour tous événements $A$ et $B$, $P(A\cap B)=P(A)+P(B)-P(A\cup B)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Réunion pour des événements incompatibles`, prompt: r`Les événements $A$ et $B$ sont incompatibles, $P(A)=0{,}4$ et $P(A\cup B)=0{,}7$. Déterminer $P(B)$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 3 },
    { title: r`Exploiter la formule de réunion`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cup B)=0{,}7$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}2$`, r`$P(A\cap\overline B)=0{,}3$`, r`$P(B\cap\overline A)=0{,}2$`, r`$P(\overline{A\cup B})=0{,}4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intersection à partir de la réunion`, prompt: r`On donne $P(A)=0{,}6$, $P(B)=0{,}45$ et $P(A\cup B)=0{,}8$. Que vaut $P(A\cap B)$ ?`, type: "qcm", options: [r`$0{,}15$`, r`$0{,}2$`, r`$0{,}35$`, r`$0{,}25$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calcul d'une réunion`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A\cap B)=0{,}15$, $P(A)=0{,}55$ et $P(B)=0{,}4$. Déterminer $P(A\cup B)$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 3 },
    { title: r`Inclusion et réunion`, prompt: r`Vrai ou faux : si $A\subset B$, alors $P(A\cup B)=P(B)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Retrouver $P(B)$`, prompt: r`On sait que $P(A\cup B)=0{,}9$, $P(A)=0{,}6$ et $P(A\cap B)=0{,}2$. Déterminer $P(B)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Événements emboîtés`, prompt: r`Deux événements $A$ et $B$ vérifient $A\subset B$, $P(A)=0{,}3$ et $P(B)=0{,}7$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}3$`, r`$P(A\cup B)=0{,}7$`, r`$P(B\cap\overline A)=0{,}4$`, r`$P(A\cap\overline B)=0{,}3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intersection de deux événements fréquents`, prompt: r`On donne $P(A)=0{,}75$, $P(B)=0{,}6$ et $P(A\cup B)=0{,}9$. Que vaut $P(A\cap B)$ ?`, type: "qcm", options: [r`$0{,}45$`, r`$0{,}15$`, r`$0{,}35$`, r`$0{,}55$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Contraire d'une intersection`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}55$, $P(B)=0{,}4$ et $P(A\cup B)=0{,}75$. Déterminer $P(\overline{A\cap B})$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 5 },
    { title: r`Minorant de l'intersection`, prompt: r`Vrai ou faux : si $P(A)=0{,}7$ et $P(B)=0{,}6$, alors $P(A\cap B)\ge0{,}3$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Décomposition par rapport à $B$`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}8$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A\cup B)=0{,}9$`, r`$P(A\cap\overline B)=0{,}4$`, r`$P(\overline{A\cup B})=0{,}2$`, r`$P(B\cap\overline A)=0{,}1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Réunion des contraires`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}6$, $P(B)=0{,}5$ et $P(A\cup B)=0{,}8$. Déterminer $P(\overline A\cup\overline B)$.`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 6 },
  ],
  "tle-probabilites-p3-s3": [
    { title: r`Formule de l'équiprobabilité`, prompt: r`Lorsque toutes les issues d'un univers $\Omega$ sont équiprobables, la probabilité d'un événement $A$ est :`, type: "qcm", options: [r`$P(A)=\operatorname{Card}(\Omega)-\operatorname{Card}(A)$`, r`$P(A)=\dfrac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$`, r`$P(A)=\operatorname{Card}(A)\times\operatorname{Card}(\Omega)$`, r`$P(A)=\dfrac{1}{\operatorname{Card}(A)}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre pair sur un dé équilibré`, prompt: r`On lance un dé équilibré à six faces. Soit $A=\{2;4;6\}$ l'événement « obtenir un nombre pair ». Quelle est la probabilité $P(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Champ d'application de la formule`, prompt: r`Vrai ou faux : la formule $P(A)=\dfrac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$ est valable pour toute loi de probabilité sur $\Omega$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Tirer un roi`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Quelle est la probabilité d'obtenir un roi ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 1 },
    { title: r`Deux événements sur un dé équilibré`, prompt: r`On lance un dé équilibré à six faces. Soit $A=\{2;4;6\}$ et $B=\{1;2;3\}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A)=\dfrac12$`, r`$P(B)=\dfrac12$`, r`$P(A\cap B)=\dfrac13$`, r`$P(A\cup B)=\dfrac56$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Boule rouge dans une urne`, prompt: r`Une urne contient $3$ boules rouges et $5$ boules bleues, toutes indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité d'obtenir une boule rouge ?`, type: "qcm", options: [r`$\dfrac58$`, r`$\dfrac35$`, r`$\dfrac38$`, r`$\dfrac13$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme égale à $7$ avec deux dés`, prompt: r`On lance deux dés équilibrés à six faces. Combien d'issues du couple de résultats donnent une somme égale à $7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Dé truqué et équiprobabilité`, prompt: r`Vrai ou faux : pour un dé truqué vérifiant $P(1)=\dfrac12$ et $P(2)=P(3)=P(4)=P(5)=P(6)=\dfrac{1}{10}$, la probabilité d'obtenir un nombre pair vaut $\dfrac{\operatorname{Card}(\{2;4;6\})}{\operatorname{Card}(\Omega)}=\dfrac12$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Tirer un cœur`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Quelle est la probabilité d'obtenir un cœur ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Urne tricolore`, prompt: r`Une urne contient $2$ boules rouges, $3$ boules vertes et $5$ boules bleues, toutes indiscernables au toucher. On tire une boule au hasard. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La probabilité d'obtenir une boule rouge vaut $0{,}2$.`, r`La probabilité d'obtenir une boule verte vaut $0{,}3$.`, r`La probabilité de ne pas obtenir une boule bleue vaut $0{,}5$.`, r`La probabilité d'obtenir une boule bleue vaut $0{,}6$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme au moins égale à $10$`, prompt: r`On lance deux dés équilibrés à six faces. Quelle est la probabilité d'obtenir une somme supérieure ou égale à $10$ ?`, type: "qcm", options: [r`$\dfrac{1}{12}$`, r`$\dfrac{1}{9}$`, r`$\dfrac{5}{36}$`, r`$\dfrac{1}{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme égale à $5$`, prompt: r`On lance deux dés équilibrés à six faces. Quelle est la probabilité d'obtenir une somme égale à $5$, arrondie à $0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 0.11 }, difficulty: 3 },
    { title: r`Équiprobabilité et cardinal`, prompt: r`Vrai ou faux : dans un univers équiprobable de cardinal $12$, un événement formé de $3$ issues a pour probabilité $\dfrac14$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Boule qui n'est pas rouge`, prompt: r`Une urne contient $4$ boules rouges et $6$ boules noires, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité de ne pas obtenir une boule rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 4 },
    { title: r`Réunion sur un dé équilibré`, prompt: r`On lance un dé équilibré à six faces. Soit $A=\{1;2;3;4\}$ et $B=\{3;4;5;6\}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A)=\dfrac23$`, r`$P(B)=\dfrac23$`, r`$P(A\cap B)=\dfrac13$`, r`$P(A\cup B)=\dfrac56$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dé truqué : événement pair`, prompt: r`Un dé truqué vérifie $P(1)=\dfrac12$ et $P(2)=P(3)=P(4)=P(5)=P(6)=\dfrac{1}{10}$. Que vaut la probabilité d'obtenir un nombre pair ?`, type: "qcm", options: [r`$0{,}3$`, r`$0{,}5$`, r`$0{,}1$`, r`$0{,}6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Multiple de $3$ ou de $4$`, prompt: r`On choisit un entier au hasard entre $1$ et $20$, tous les choix étant équiprobables. Quelle est la probabilité d'obtenir un multiple de $3$ ou de $4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Limite de la formule du cardinal`, prompt: r`Vrai ou faux : avec le dé truqué $P(1)=\dfrac12$ et $P(2)=P(3)=P(4)=P(5)=P(6)=\dfrac{1}{10}$, la probabilité de l'événement $A=\{2;4;6\}$ reste égale à $\dfrac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}=\dfrac12$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Urne et complémentaire`, prompt: r`Une urne contient $3$ boules rouges, $4$ boules vertes et $5$ boules bleues, indiscernables au toucher. On tire une boule au hasard. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La probabilité d'obtenir une boule rouge vaut $\dfrac14$.`, r`La probabilité d'obtenir une boule bleue vaut $\dfrac{5}{12}$.`, r`La probabilité de ne pas obtenir une boule verte vaut $\dfrac23$.`, r`La probabilité d'obtenir une boule rouge ou verte vaut $\dfrac12$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme divisible par $3$`, prompt: r`On lance deux dés équilibrés à six faces. Quelle est la probabilité d'obtenir une somme divisible par $3$, arrondie à $0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 0.33 }, difficulty: 6 },
  ],
  "tle-probabilites-p3-s4": [
    { title: r`Définition de l'indépendance`, prompt: r`Deux événements $A$ et $B$ de probabilités non nulles sont indépendants lorsque :`, type: "qcm", options: [r`$A\cap B=\varnothing$`, r`$P(A\cap B)=P(A)\times P(B)$`, r`$P(A\cup B)=P(A)+P(B)$`, r`$P(A)+P(B)=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intersection d'événements indépendants`, prompt: r`Deux événements $A$ et $B$ sont indépendants, avec $P(A)=0{,}5$ et $P(B)=0{,}4$. Déterminer $P(A\cap B)$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Incompatibles ou indépendants ?`, prompt: r`Vrai ou faux : si $A$ et $B$ sont incompatibles avec $P(A)>0$ et $P(B)>0$, alors $A$ et $B$ sont indépendants. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Réunion d'événements indépendants`, prompt: r`Deux événements $A$ et $B$ sont indépendants, avec $P(A)=0{,}3$ et $P(B)=0{,}6$. Déterminer $P(A\cup B)$.`, type: "numeric", answer: { type: "numeric", value: 0.72 }, difficulty: 1 },
    { title: r`Propriétés de l'indépendance`, prompt: r`Parmi les affirmations suivantes sur deux événements $A$ et $B$ de probabilités non nulles, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$.`, r`Si $A$ et $B$ sont indépendants, alors $P(A\cup B)=P(A)+P(B)-P(A)P(B)$.`, r`Deux événements incompatibles de probabilités non nulles ne sont pas indépendants.`, r`Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit des probabilités`, prompt: r`Deux événements $A$ et $B$ sont indépendants avec $P(A)=0{,}6$ et $P(B)=0{,}5$. Que vaut $P(A\cap B)$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}1$`, r`$0{,}3$`, r`$0{,}8$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Réunion et indépendance`, prompt: r`Deux événements $A$ et $B$ sont indépendants, avec $P(A)=0{,}4$ et $P(B)=0{,}7$. Déterminer $P(A\cup B)$.`, type: "numeric", answer: { type: "numeric", value: 0.82 }, difficulty: 2 },
    { title: r`Indépendance et incompatibilité`, prompt: r`Vrai ou faux : si deux événements $A$ et $B$ sont indépendants, alors ils sont incompatibles. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Retrouver une probabilité`, prompt: r`Deux événements $A$ et $B$ sont indépendants, $P(A)=0{,}2$ et $P(A\cap B)=0{,}1$. Déterminer $P(B)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Exploiter l'indépendance`, prompt: r`Deux événements $A$ et $B$ sont indépendants, avec $P(A)=0{,}5$ et $P(B)=0{,}6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}3$`, r`$P(A\cup B)=0{,}8$`, r`$P(A\cap\overline B)=0{,}2$`, r`$P(\overline A\cap\overline B)=0{,}3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Indépendance et intersection connue`, prompt: r`Deux événements $A$ et $B$ sont indépendants, $P(A)=0{,}7$ et $P(A\cap B)=0{,}21$. Que vaut $P(B)$ ?`, type: "qcm", options: [r`$0{,}21$`, r`$0{,}49$`, r`$0{,}7$`, r`$0{,}3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Réunion sans hypothèse d'indépendance`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}6$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}25$. Déterminer $P(A\cup B)$.`, type: "numeric", answer: { type: "numeric", value: 0.85 }, difficulty: 3 },
    { title: r`Indépendance et complémentaire`, prompt: r`Vrai ou faux : si $A$ et $B$ sont indépendants, alors $P(A\cap\overline B)=P(A)\big(1-P(B)\big)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Ni l'un ni l'autre`, prompt: r`Deux événements $A$ et $B$ sont indépendants, avec $P(A)=0{,}5$ et $P(B)=0{,}4$. Déterminer $P(\overline A\cap\overline B)$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Compléments et indépendance`, prompt: r`Deux événements $A$ et $B$ sont indépendants, avec $P(A)=0{,}4$ et $P(B)=0{,}25$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}1$`, r`$P(A\cup B)=0{,}55$`, r`$P(A\cap\overline B)=0{,}3$`, r`$P(\overline A\cap B)=0{,}1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Réunion d'événements indépendants`, prompt: r`Deux événements $A$ et $B$ sont indépendants, avec $P(A)=0{,}3$ et $P(B)=0{,}8$. Que vaut $P(A\cup B)$ ?`, type: "qcm", options: [r`$0{,}86$`, r`$0{,}94$`, r`$0{,}24$`, r`$0{,}7$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Aucun des deux événements`, prompt: r`Deux événements $A$ et $B$ sont indépendants, avec $P(A)=0{,}25$ et $P(B)=0{,}4$. Déterminer $P(\overline A\cap\overline B)$.`, type: "numeric", answer: { type: "numeric", value: 0.45 }, difficulty: 5 },
    { title: r`Événement de probabilité nulle`, prompt: r`Vrai ou faux : si $P(A)=0$, alors $A$ et $B$ sont indépendants pour tout événement $B$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Tester l'indépendance`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}7$, $P(B)=0{,}6$ et $P(A\cup B)=0{,}88$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}42$`, r`$A$ et $B$ sont indépendants.`, r`$P(\overline A\cap\overline B)=0{,}12$`, r`$P(A\cap\overline B)=0{,}18$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Indépendance et réunion donnée`, prompt: r`Deux événements $A$ et $B$ sont indépendants, $P(A)=0{,}6$ et $P(A\cup B)=0{,}8$. Déterminer $P(B)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p4-s0": [
    { title: r`Définition d'une épreuve de Bernoulli`, prompt: r`Une épreuve de Bernoulli est une expérience aléatoire dont les probabilités des issues vérifient $0\le p\le1$ et qui possède :`, type: "qcm", options: [r`une infinité d'issues possibles`, r`exactement deux issues possibles`, r`exactement trois issues possibles`, r`une seule issue certaine`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité de l'échec`, prompt: r`Dans une épreuve de Bernoulli dont le succès a pour probabilité $p$, la probabilité de l'échec est :`, type: "qcm", options: [r`$p$`, r`$1+p$`, r`$1-p$`, r`$p^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Obtenir un $6$ avec un dé`, prompt: r`On lance un dé équilibré et on s'intéresse à l'issue « obtenir un $6$ ». Combien vaut la probabilité de cette issue, arrondie au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.17, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Vocabulaire de l'épreuve de Bernoulli`, prompt: r`Vrai ou faux : dans une épreuve de Bernoulli, les deux issues, de probabilités $p$ et $1-p$, sont appelées succès et échec. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Reconnaître une épreuve de Bernoulli`, prompt: r`Parmi les situations suivantes, laquelle ne correspond pas à une épreuve de Bernoulli, c'est-à-dire à une expérience à deux issues de probabilités $p$ et $1-p$ ?`, type: "qcm", options: [r`Lancer une pièce et observer Pile ou Face.`, r`Lancer un dé et observer si le résultat est pair ou impair.`, r`Interroger un patient et observer la présence ou l'absence d'une maladie.`, r`Tirer une boule dans une urne de quatre couleurs différentes et observer sa couleur.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Urne avec $3$ boules rouges et $7$ boules bleues`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues, toutes indiscernables au toucher. On tire une boule au hasard ; le succès est « obtenir une boule rouge ». Combien vaut la probabilité de succès ?`, type: "qcm", options: [r`$\frac{3}{10}$`, r`$\frac{7}{10}$`, r`$\frac{3}{7}$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Échec dans l'urne précédente`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire une boule au hasard ; le succès est « obtenir une boule rouge ». Combien vaut la probabilité de l'échec ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 2 },
    { title: r`Complémentaire pour $p=0{,}25$`, prompt: r`Vrai ou faux : si une épreuve de Bernoulli a une probabilité de succès $p=0{,}25$, alors la probabilité de l'échec est $0{,}75$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`QCM à cinq propositions`, prompt: r`Un questionnaire comporte $5$ réponses possibles dont une seule est correcte. On répond au hasard ; le succès est « choisir la bonne réponse ». Combien vaut la probabilité de succès ?`, type: "qcm", options: [r`$\frac{4}{5}$`, r`$\frac{1}{5}$`, r`$\frac{1}{4}$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés d'une épreuve de Bernoulli`, prompt: r`On considère une épreuve de Bernoulli de paramètre $p$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$0\le p\le1$.`, r`La probabilité de l'échec est $1-p$.`, r`Si $p=1$, l'échec est certain.`, r`Les deux issues sont appelées succès et échec.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Lancer un dé et viser un multiple de $3$`, prompt: r`On lance un dé équilibré et on appelle succès l'issue « obtenir un multiple de $3$ ». Combien vaut la probabilité de succès ?`, type: "qcm", options: [r`$\frac{1}{6}$`, r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$\frac{2}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Échec dans un QCM à quatre propositions`, prompt: r`Un questionnaire comporte $4$ réponses possibles dont une seule est correcte. On répond au hasard ; le succès est « choisir la bonne réponse ». Combien vaut la probabilité de l'échec ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Dé à six faces et épreuve de Bernoulli`, prompt: r`Vrai ou faux : lancer un dé à $6$ faces et s'intéresser au résultat exact obtenu est une épreuve de Bernoulli. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Épreuves de Bernoulli de paramètre $\frac12$`, prompt: r`Parmi les situations suivantes, lesquelles sont des épreuves de Bernoulli de paramètre $p=\frac12$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Lancer une pièce équilibrée et observer Pile.`, r`Tirer une carte dans un jeu de $32$ cartes et observer si c'est un cœur.`, r`Lancer un dé équilibré et observer si le résultat est pair.`, r`Tirer une boule dans une urne de deux boules rouges et deux boules bleues et observer si elle est rouge.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Test médical et probabilité d'échec`, prompt: r`Un test médical concerne une maladie dont la prévalence est $p=0{,}01$. On interroge un patient au hasard ; le succès est « le patient a la maladie ». Combien vaut la probabilité de l'échec ?`, type: "qcm", options: [r`$0{,}01$`, r`$1{,}01$`, r`$0{,}09$`, r`$0{,}99$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Retrouver le nombre de boules`, prompt: r`Une urne contient $4$ boules rouges et des boules bleues. On tire une boule au hasard ; le succès est « tirer une boule rouge » et sa probabilité d'échec vaut $\frac{3}{4}$. Combien de boules l'urne contient-elle au total ?`, type: "qcm", options: [r`$8$`, r`$16$`, r`$12$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Arrondi de $P(E)$ pour $P(S)=\frac37$`, prompt: r`Une épreuve de Bernoulli a pour succès $S$ de probabilité $P(S)=\frac{3}{7}$. Combien vaut $P(E)$, probabilité de l'échec, arrondie au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.57, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Urne avec $7$ boules rouges et $13$ boules bleues`, prompt: r`Une urne contient $7$ boules rouges et $13$ boules bleues. On tire une boule au hasard ; le succès est « tirer une boule rouge ». Combien vaut la probabilité de l'échec ?`, type: "numeric", answer: { type: "numeric", value: 0.65 }, difficulty: 5 },
    { title: r`Valeurs possibles du paramètre $p$`, prompt: r`Parmi les valeurs suivantes de $p$, lesquelles peuvent être le paramètre d'une épreuve de Bernoulli ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$p=0$`, r`$p=0{,}3$`, r`$p=1$`, r`$p=1{,}5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Dame dans un jeu de $32$ cartes`, prompt: r`Dans un jeu de $32$ cartes, on tire une carte au hasard ; le succès est « tirer une dame ». Combien vaut la probabilité de l'échec ?`, type: "numeric", answer: { type: "numeric", value: 0.875 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p4-s1": [
    { title: r`Loi de Bernoulli $\mathcal{B}(p)$`, prompt: r`Si $X$ suit la loi de Bernoulli de paramètre $p$, alors :`, type: "qcm", options: [r`$P(X=1)=1-p$ et $P(X=0)=p$`, r`$P(X=1)=p$ et $P(X=0)=1-p$`, r`$P(X=1)=p^2$ et $P(X=0)=1-p^2$`, r`$X$ prend les valeurs $0$, $1$ et $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance de $X\sim\mathcal{B}(p)$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi de Bernoulli de paramètre $p$. Combien vaut $E(X)$ ?`, type: "qcm", options: [r`$E(X)=p$`, r`$E(X)=1-p$`, r`$E(X)=p(1-p)$`, r`$E(X)=p^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer $E(X)$ pour $p=0{,}3$`, prompt: r`On a $X\sim\mathcal{B}(0{,}3)$. Combien vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Probabilité de succès pour $p=0{,}2$`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(0{,}2)$, alors $P(X=1)=0{,}2$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Probabilité de l'échec pour $p=0{,}35$`, prompt: r`On a $X\sim\mathcal{B}(0{,}35)$. Combien vaut $P(X=0)$ ?`, type: "qcm", options: [r`$0{,}35$`, r`$0{,}65$`, r`$0{,}1225$`, r`$1{,}35$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Variance d'une variable de Bernoulli`, prompt: r`Soit $X\sim\mathcal{B}(p)$. Quelle expression donne la variance $V(X)$ ?`, type: "qcm", options: [r`$p(1-p)$`, r`$p^2$`, r`$1-p$`, r`$\sqrt{p(1-p)}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance pour $p=\frac14$`, prompt: r`On a $X\sim\mathcal{B}\left(\frac14\right)$. Combien vaut $V(X)$ ? Donner la valeur décimale exacte.`, type: "numeric", answer: { type: "numeric", value: 0.1875 }, difficulty: 2 },
    { title: r`Variance pour $p=0{,}4$`, prompt: r`On a $X\sim\mathcal{B}(0{,}4)$. Combien vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.24 }, difficulty: 2 },
    { title: r`Écart type pour $p=0{,}6$`, prompt: r`On a $X\sim\mathcal{B}(0{,}6)$. Combien vaut l'écart type $\sigma(X)$ ?`, type: "qcm", options: [r`$\sqrt{0{,}24}$`, r`$0{,}24$`, r`$0{,}6$`, r`$0{,}4$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés de $X\sim\mathcal{B}(p)$`, prompt: r`Soit $X$ une variable aléatoire de loi $\mathcal{B}(p)$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$E(X)=p$`, r`$V(X)=p(1-p)$`, r`$P(X=0)=1-p$`, r`$E(X)=1-p$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Retrouver $p$ avec l'espérance`, prompt: r`Soit $X\sim\mathcal{B}(p)$ telle que $E(X)=0{,}28$. Combien vaut $p$ ?`, type: "qcm", options: [r`$0{,}28$`, r`$0{,}72$`, r`$0{,}2016$`, r`$0{,}14$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Variance pour $p=\frac13$`, prompt: r`On a $X\sim\mathcal{B}\left(\frac13\right)$. La variance s'écrit $V(X)=\frac{k}{9}$ où $k$ est un entier. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Variance pour $p=\frac12$`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}\left(\frac12\right)$, alors $V(X)=\frac14$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Écart type pour $p=0{,}2$`, prompt: r`On a $X\sim\mathcal{B}(0{,}2)$. Combien vaut l'écart type $\sigma(X)$ ?`, type: "qcm", options: [r`$0{,}16$`, r`$0{,}2$`, r`$0{,}4$`, r`$0{,}8$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Variance et valeurs de $X$`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $0<p<1$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$V(X)>0$`, r`$V(X)\ge0$`, r`$X$ ne prend que les valeurs $0$ et $1$`, r`$E(X)=p(1-p)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Retrouver $p$ avec la variance`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $p>0{,}5$ et $V(X)=0{,}24$. Combien vaut $p$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}6$`, r`$0{,}24$`, r`$0{,}76$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Variance pour $E(X)=0{,}35$`, prompt: r`Soit $X\sim\mathcal{B}(p)$ telle que $E(X)=0{,}35$. Combien vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2275 }, difficulty: 5 },
    { title: r`Variance égale à $0{,}3$`, prompt: r`Vrai ou faux : il existe $p\in[0\,;\,1]$ tel que, pour $X\sim\mathcal{B}(p)$, on ait $V(X)=0{,}3$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Encadrement de la variance`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $p\in[0\,;\,1]$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$V(X)\le\frac14$`, r`$V(X)=\frac14$ si et seulement si $p=\frac12$`, r`$E(X)=\frac12$ implique $V(X)=\frac14$`, r`$V(X)\ge\frac14$ pour tout $p\in[0\,;\,1]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Variance maximale`, prompt: r`Pour $X\sim\mathcal{B}(p)$ avec $p\in[0\,;\,1]$, combien vaut la variance maximale ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p4-s2": [
    { title: r`Définition de la variable indicatrice`, prompt: r`Pour un événement $A$ de probabilité $P(A)$, la variable indicatrice $I_A$ est définie par :`, type: "qcm", options: [r`$I_A$ prend la valeur $0$ si $A$ est réalisé et $1$ sinon.`, r`$I_A$ prend toujours la valeur $1$.`, r`$I_A$ prend la valeur $1$ si $A$ est réalisé et $0$ sinon.`, r`$I_A$ prend les valeurs $P(A)$ et $1-P(A)$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance de $I_A$ pour $P(A)=0{,}3$`, prompt: r`Soit $A$ un événement tel que $P(A)=0{,}3$. Combien vaut $E(I_A)$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$0{,}7$`, r`$1$`, r`$0{,}09$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer $E(I_A)$ pour $P(A)=0{,}42$`, prompt: r`On considère un événement $A$ de probabilité $P(A)=0{,}42$. Combien vaut $E(I_A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.42 }, difficulty: 1 },
    { title: r`Loi de la variable indicatrice`, prompt: r`Vrai ou faux : pour tout événement $A$, la variable $I_A$ suit la loi de Bernoulli de paramètre $P(A)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Probabilité $P(I_A=1)$`, prompt: r`Soit $A$ un événement de probabilité $P(A)$. Combien vaut $P(I_A=1)$ ?`, type: "qcm", options: [r`$1-P(A)$`, r`$P(A)$`, r`$P(A)^2$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Formule de l'espérance de $I_A$`, prompt: r`Pour un événement $A$ quelconque, combien vaut $E(I_A)$ ?`, type: "qcm", options: [r`$1-P(A)$`, r`$P(A)^2$`, r`$P(A)$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance de $I_A$ pour $P(A)=0{,}2$`, prompt: r`Soit $A$ un événement de probabilité $P(A)=0{,}2$. Combien vaut $V(I_A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 2 },
    { title: r`Espérance de l'indicatrice du complémentaire`, prompt: r`Soit $A$ un événement de probabilité $P(A)=0{,}7$. Combien vaut $E(I_{\overline{A}})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Somme des indicatrices de $A$ et de son complémentaire`, prompt: r`Pour tout événement $A$, la variable $I_A+I_{\overline{A}}$ est égale à :`, type: "qcm", options: [r`$0$`, r`$P(A)$`, r`$2$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de la variable indicatrice`, prompt: r`Soit $A$ un événement de probabilité $P(A)$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$I_A$ prend uniquement les valeurs $0$ et $1$.`, r`$E(I_A)=P(A)$.`, r`$V(I_A)=P(A)(1-P(A))$.`, r`$E(I_A)=1-P(A)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variance de $I_A$ pour $P(A)=0{,}25$`, prompt: r`Soit $A$ un événement tel que $P(A)=0{,}25$. Combien vaut $V(I_A)$ ?`, type: "qcm", options: [r`$0{,}25$`, r`$0{,}0625$`, r`$0{,}1875$`, r`$0{,}75$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Espérance d'une somme d'indicatrices`, prompt: r`Soient $A$ et $B$ deux événements disjoints tels que $P(A)=0{,}3$ et $P(B)=0{,}2$. Combien vaut $E(I_A+I_B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Indicatrice d'une réunion disjointe`, prompt: r`Vrai ou faux : si $A$ et $B$ sont deux événements disjoints, alors $I_{A\cup B}=I_A+I_B$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Indicatrice d'une intersection`, prompt: r`Pour deux événements $A$ et $B$, la variable $I_{A\cap B}$ est égale à :`, type: "qcm", options: [r`$I_A+I_B$`, r`$I_A\times I_B$`, r`$I_A-I_B$`, r`$1-I_A-I_B$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Identités avec les indicatrices`, prompt: r`Pour deux événements $A$ et $B$, parmi les égalités suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$I_{\overline{A}}=1-I_A$`, r`$I_{A\cap B}=I_A\times I_B$`, r`$I_{A\cup B}=I_A+I_B-I_{A\cap B}$`, r`$I_A^2=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Espérance de $I_A+I_B$ pour deux événements disjoints`, prompt: r`Soient $A$ et $B$ deux événements disjoints tels que $P(A)=0{,}4$ et $P(B)=0{,}3$. Combien vaut $E(I_A+I_B)$ ?`, type: "qcm", options: [r`$0{,}12$`, r`$0{,}4$`, r`$0{,}3$`, r`$0{,}7$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Espérance du produit de deux indicatrices`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}1$. Combien vaut $E(I_A\times I_B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 5 },
    { title: r`Carré d'une indicatrice`, prompt: r`Vrai ou faux : pour tout événement $A$, on a $I_A^2=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Propriétés des indicatrices et espérance`, prompt: r`Soient $A$ et $B$ deux événements. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$E(I_A+I_B)=P(A)+P(B)$`, r`$P(A\cup B)=E(I_A+I_B-I_{A\cap B})$`, r`$V(I_A)=P(A)(1-P(A))$`, r`$I_{A\cup B}=I_A+I_B$ pour tous événements $A$ et $B$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver $P(A)+P(B)$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A\cup B)=0{,}8$ et $P(A\cap B)=0{,}2$. Combien vaut $E(I_A+I_B)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p4-s3": [
    { title: r`Variance maximale d'une loi de Bernoulli`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $p\in[0\,;\,1]$. Combien vaut le maximum de $V(X)$ ?`, type: "qcm", options: [r`$1$`, r`$\frac12$`, r`$\frac14$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cas d'égalité $V(X)=\frac14$`, prompt: r`Soit $X\sim\mathcal{B}(p)$. L'égalité $V(X)=\frac14$ est obtenue si et seulement si :`, type: "qcm", options: [r`$p=0$`, r`$p=\frac12$`, r`$p=\frac14$`, r`$p=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Paramètre qui maximise la variance`, prompt: r`Quelle valeur de $p$ rend la variance de $X\sim\mathcal{B}(p)$ maximale ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Majoration de la variance`, prompt: r`Vrai ou faux : pour $X\sim\mathcal{B}(p)$ avec $p\in[0\,;\,1]$, on a toujours $V(X)\le\frac14$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dispersion maximale`, prompt: r`La dispersion d'une variable de Bernoulli $X\sim\mathcal{B}(p)$ est maximale lorsque :`, type: "qcm", options: [r`$p=0$`, r`$p=\frac14$`, r`$p=\frac12$`, r`$p=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Identifier le centre du carré`, prompt: r`Quel réel $a$ vérifie $p(1-p)=\frac14-(p-a)^2$ pour tout $p\in\mathbb{R}$ ?`, type: "qcm", options: [r`$a=\frac12$`, r`$a=\frac14$`, r`$a=1$`, r`$a=2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Écart à la variance maximale pour $p=0{,}2$`, prompt: r`Pour $X\sim\mathcal{B}(0{,}2)$, combien vaut $\frac14-V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.09 }, difficulty: 2 },
    { title: r`Écart à la variance maximale pour $p=\frac14$`, prompt: r`Pour $X\sim\mathcal{B}\left(\frac14\right)$, combien vaut $\frac14-V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 2 },
    { title: r`Forme canonique de $p(1-p)$`, prompt: r`Pour tout réel $p$, l'expression $p(1-p)$ est égale à :`, type: "qcm", options: [r`$\frac14+\left(p-\frac12\right)^2$`, r`$\frac14-\left(p-\frac12\right)^2$`, r`$\left(p-\frac12\right)^2-\frac14$`, r`$p^2-p+\frac14$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés de la variance maximale`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $p\in[0\,;\,1]$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$V(X)\le\frac14$`, r`$V(X)=\frac14$ si et seulement si $p=\frac12$`, r`$V(X)=0$ lorsque $p=0$ ou $p=1$`, r`$V(X)$ est maximale lorsque $p=0$ ou $p=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Comparer deux variances symétriques`, prompt: r`On considère $X\sim\mathcal{B}(0{,}3)$ et $Y\sim\mathcal{B}(0{,}7)$. Que peut-on dire de leurs variances ?`, type: "qcm", options: [r`$V(X)<V(Y)$`, r`$V(X)=V(Y)$`, r`$V(X)>V(Y)$`, r`On ne peut pas les comparer sans connaître les espérances.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Retrouver $p$ avec $V(X)=0{,}24$`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $p<\frac12$ et $V(X)=0{,}24$. Combien vaut $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Variance et paramètre complémentaire`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(p)$ et $Y\sim\mathcal{B}(1-p)$, alors $V(X)=V(Y)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Variance égale à $\frac14$`, prompt: r`Si $X\sim\mathcal{B}(p)$ vérifie $V(X)=\frac14$, alors :`, type: "qcm", options: [r`$p=0$`, r`$p=1$`, r`$p=\frac14$`, r`$p=\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Forme canonique et symétrie`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $p\in[0\,;\,1]$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$V(X)=\frac14-\left(p-\frac12\right)^2$`, r`$V(X)\le\frac14$`, r`La variance de la loi $\mathcal{B}(1-p)$ est égale à $V(X)$.`, r`$V(X)$ est minimale lorsque $p=\frac12$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre $V(X)=\frac{3}{16}$ avec $p>\frac12$`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $p>\frac12$ et $V(X)=\frac{3}{16}$. Combien vaut $p$ ?`, type: "qcm", options: [r`$\frac14$`, r`$\frac12$`, r`$\frac34$`, r`$\frac38$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Différence de deux variances`, prompt: r`On note $V_{0{,}4}$ la variance de la loi $\mathcal{B}(0{,}4)$ et $V_{0{,}1}$ celle de la loi $\mathcal{B}(0{,}1)$. Combien vaut $V_{0{,}4}-V_{0{,}1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 5 },
    { title: r`Variance maximale et paramètre`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(p)$ a une variance égale à $\frac14$, alors $p=\frac12$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Majoration et écart type maximal`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $p\in[0\,;\,1]$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$p(1-p)\le\frac14$`, r`$p(1-p)=\frac14$ si et seulement si $p=\frac12$`, r`L'écart type maximal de $X$ est $\frac12$.`, r`Pour tout $p\in[0\,;\,1]$, on a $V(X)\ge\frac14$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver $p$ avec $V(X)=0{,}16$`, prompt: r`Soit $X\sim\mathcal{B}(p)$ avec $p\in\left[0\,;\,\frac12\right]$ et $V(X)=0{,}16$. Combien vaut $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p5-s0": [
    { title: r`Définition du schéma de Bernoulli`, prompt: r`Un schéma de Bernoulli de paramètres $n$ et $p$ est :`, type: "qcm", options: [r`une seule épreuve de Bernoulli de paramètre $p$.`, r`la répétition de $n$ épreuves de Bernoulli identiques et indépendantes, de même probabilité de succès $p$.`, r`la répétition de $n$ épreuves dont la probabilité de succès change à chaque fois.`, r`$n$ épreuves de Bernoulli non indépendantes.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître un schéma de Bernoulli`, prompt: r`Parmi les situations suivantes, laquelle correspond à un schéma de Bernoulli de paramètres $n$ et $p$ ?`, type: "qcm", options: [r`On tire trois boules sans remise dans une urne.`, r`On lance une pièce jusqu'à obtenir Pile.`, r`On lance cinq fois de suite un dé équilibré, de façon indépendante, et on observe si l'on obtient un $6$.`, r`On interroge une seule personne.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Paramètre $n$ d'un schéma`, prompt: r`On lance $6$ fois de suite un dé équilibré, de façon indépendante, et on observe si l'on obtient un $6$. Combien vaut le paramètre $n$ du schéma de Bernoulli associé ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Épreuves identiques et indépendantes`, prompt: r`Vrai ou faux : dans un schéma de Bernoulli de paramètres $n$ et $p$, les $n$ épreuves sont identiques et indépendantes. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Identifier $n$ et $p$`, prompt: r`On répète $8$ fois de façon indépendante une épreuve de Bernoulli de paramètre $0{,}3$. Les paramètres du schéma de Bernoulli sont :`, type: "qcm", options: [r`$n=8$ et $p=0{,}3$`, r`$n=0{,}3$ et $p=8$`, r`$n=8$ et $p=0{,}7$`, r`$n=1$ et $p=0{,}3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Probabilité d'une suite précise`, prompt: r`Dans un schéma de Bernoulli de paramètres $n$ et $p$, combien vaut la probabilité d'une suite précise comportant $k$ succès et $n-k$ échecs ?`, type: "qcm", options: [r`$\binom{n}{k}p^k(1-p)^{n-k}$`, r`$p^k+(1-p)^{n-k}$`, r`$p^k(1-p)^{n-k}$`, r`$(1-p)^k p^{n-k}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Suite Pile-Pile-Face`, prompt: r`On lance $3$ fois une pièce équilibrée, de façon indépendante. Combien vaut la probabilité d'obtenir exactement la suite Pile-Pile-Face dans cet ordre ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 2 },
    { title: r`Rouge puis bleue avec remise`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire une boule, on la remet, puis on tire une seconde boule. Combien vaut la probabilité d'obtenir Rouge puis Bleue ?`, type: "numeric", answer: { type: "numeric", value: 0.24 }, difficulty: 2 },
    { title: r`Tirage sans remise`, prompt: r`On tire $3$ boules sans remise dans une urne. Pourquoi cette expérience ne correspond-elle pas à un schéma de Bernoulli ?`, type: "qcm", options: [r`Le nombre d'épreuves $n$ n'est pas fixé à l'avance.`, r`Les épreuves ne sont pas indépendantes, car la composition de l'urne change.`, r`Chaque épreuve a plus de deux issues.`, r`La probabilité de succès est nulle.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Caractéristiques d'un schéma de Bernoulli`, prompt: r`Parmi les affirmations suivantes, lesquelles caractérisent un schéma de Bernoulli de paramètres $n$ et $p$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Le nombre d'épreuves $n$ est fixé à l'avance.`, r`Les épreuves sont identiques.`, r`Les épreuves sont indépendantes.`, r`La probabilité de succès change à chaque épreuve.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité de la suite $S,S,E$`, prompt: r`On répète $3$ fois une épreuve de Bernoulli de paramètre $p=0{,}2$, de façon indépendante. Combien vaut la probabilité d'obtenir la suite $S,S,E$ ?`, type: "qcm", options: [r`$0{,}008$`, r`$0{,}032$`, r`$0{,}16$`, r`$0{,}04$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Suite $S,S,E,E$ pour $p=0{,}2$`, prompt: r`On répète $4$ fois une épreuve de Bernoulli de paramètre $p=0{,}2$, de façon indépendante. Combien vaut la probabilité d'obtenir la suite $S,S,E,E$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0256 }, difficulty: 3 },
    { title: r`Produit des probabilités`, prompt: r`Vrai ou faux : si $n=3$ et $p=0{,}4$, la probabilité d'une suite précise comportant deux succès et un échec vaut $0{,}4^2\times0{,}6$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Suite avec trois succès pour $p=\frac13$`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=5$ et $p=\frac13$, la probabilité d'une suite précise comportant trois succès et deux échecs est :`, type: "qcm", options: [r`$\left(\frac13\right)^2\left(\frac23\right)^3$`, r`$5\left(\frac13\right)^3\left(\frac23\right)^2$`, r`$\left(\frac13\right)^3\left(\frac23\right)^2$`, r`$\left(\frac13\right)^3+\left(\frac23\right)^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Situations qui sont des schémas de Bernoulli`, prompt: r`Parmi les situations suivantes, lesquelles sont des schémas de Bernoulli ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Lancer cinq fois de suite un dé équilibré, de façon indépendante, et observer si l'on obtient un $6$.`, r`Tirer quatre boules avec remise dans une urne et observer leur couleur.`, r`Lancer dix fois de suite une pièce équilibrée, de façon indépendante, et observer Pile.`, r`Tirer trois cartes sans remise dans un jeu et observer si c'est un cœur.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Suite Rouge-Rouge-Bleue avec remise`, prompt: r`On tire $3$ fois de suite avec remise une boule d'une urne contenant $4$ boules rouges et $6$ boules bleues. La probabilité d'obtenir la suite Rouge-Rouge-Bleue est :`, type: "qcm", options: [r`$\frac{8}{125}$`, r`$\frac{18}{125}$`, r`$\frac{27}{125}$`, r`$\frac{12}{125}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Suite avec deux succès pour $p=0{,}3$`, prompt: r`On répète $5$ fois une épreuve de Bernoulli de paramètre $p=0{,}3$, de façon indépendante. Combien vaut la probabilité d'une suite précise comportant deux succès et trois échecs ?`, type: "numeric", answer: { type: "numeric", value: 0.03087 }, difficulty: 5 },
    { title: r`Ordre des succès et des échecs`, prompt: r`Vrai ou faux : dans un schéma de Bernoulli, la probabilité d'une suite précise comportant $k$ succès dépend de l'ordre des succès et des échecs. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Propriétés d'une suite dans un schéma`, prompt: r`Dans un schéma de Bernoulli de paramètres $n$ et $p$, parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La probabilité d'une suite précise comportant $k$ succès vaut $p^k(1-p)^{n-k}$.`, r`Les épreuves sont indépendantes.`, r`Le nombre $n$ est fixé à l'avance.`, r`Deux suites différentes ayant le même nombre de succès peuvent avoir des probabilités différentes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Suite avec trois succès pour $p=0{,}25$`, prompt: r`On répète $4$ fois une épreuve de Bernoulli de paramètre $p=0{,}25$, de façon indépendante. Combien vaut la probabilité d'une suite précise comportant trois succès et un échec ?`, type: "numeric", answer: { type: "numeric", value: 0.01171875 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p5-s1": [
    { title: r`Variable $X$ dans un schéma de Bernoulli`, prompt: r`Dans un schéma de Bernoulli de paramètres $n$ et $p$, la variable aléatoire $X$ associée est :`, type: "qcm", options: [r`le nombre d'échecs obtenus.`, r`le nombre total de succès obtenus à l'issue des $n$ épreuves.`, r`la probabilité d'obtenir un succès.`, r`la valeur de $p$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Signification de la notation $\mathcal{B}(n\,;\,p)$`, prompt: r`On note $X\sim\mathcal{B}(n\,;\,p)$. Que signifient les paramètres $n$ et $p$ ?`, type: "qcm", options: [r`$n$ est la probabilité de succès et $p$ le nombre d'épreuves.`, r`$n$ est le nombre de succès et $p$ le nombre d'échecs.`, r`$n$ est le nombre d'épreuves et $p$ la probabilité de succès à chaque épreuve.`, r`$n$ est le nombre d'épreuves et $p$ le nombre total de succès.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $P(X=0)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}3)$. Combien vaut $P(X=0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.16807 }, difficulty: 1 },
    { title: r`Valeurs possibles de $X$`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(4\,;\,0{,}5)$, alors $X$ peut prendre les valeurs $0$, $1$, $2$, $3$ et $4$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Formule de la loi binomiale`, prompt: r`Soit $X\sim\mathcal{B}(n\,;\,p)$. Pour tout entier $k$ tel que $0\le k\le n$, combien vaut $P(X=k)$ ?`, type: "qcm", options: [r`$P(X=k)=p^k(1-p)^{n-k}$`, r`$P(X=k)=\binom{n}{k}p^{n-k}(1-p)^k$`, r`$P(X=k)=np^k(1-p)^{n-k}$`, r`$P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculer $P(X=2)$ pour $n=3$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}2)$. Combien vaut $P(X=2)$ ?`, type: "qcm", options: [r`$0{,}008$`, r`$0{,}096$`, r`$0{,}032$`, r`$0{,}48$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer $P(X=2)$ pour $n=4$ et $p=\frac12$`, prompt: r`Soit $X\sim\mathcal{B}\left(4\,;\,\frac12\right)$. Combien vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Calculer $P(X=1)$ pour $n=3$ et $p=\frac14$`, prompt: r`Soit $X\sim\mathcal{B}\left(3\,;\,\frac14\right)$. Combien vaut $P(X=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.421875 }, difficulty: 2 },
    { title: r`Probabilité de $n$ succès`, prompt: r`Soit $X\sim\mathcal{B}(n\,;\,p)$. Combien vaut $P(X=n)$ ?`, type: "qcm", options: [r`$p^n$`, r`$(1-p)^n$`, r`$np$`, r`$1-p^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés de la loi binomiale`, prompt: r`Soit $X\sim\mathcal{B}(n\,;\,p)$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$X$ prend les valeurs $0$, $1$, $\ldots$, $n$.`, r`$P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$ pour $0\le k\le n$.`, r`La somme des probabilités $P(X=0)+\cdots+P(X=n)$ vaut $1$.`, r`$P(X=n)=1-p^n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $P(X=1)$ pour $n=5$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}2)$. Combien vaut $P(X=1)$ ?`, type: "qcm", options: [r`$0{,}08192$`, r`$0{,}32768$`, r`$0{,}4096$`, r`$0{,}0064$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculer $P(X=3)$ pour $n=5$ et $p=\frac12$`, prompt: r`Soit $X\sim\mathcal{B}\left(5\,;\,\frac12\right)$. Combien vaut $P(X=3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 3 },
    { title: r`Probabilité de $n$ succès et formule`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(n\,;\,p)$, alors $P(X=n)=p^n$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Calculer $P(X=4)$ pour $n=4$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}3)$. Combien vaut $P(X=4)$ ?`, type: "qcm", options: [r`$0{,}2401$`, r`$0{,}0081$`, r`$0{,}3$`, r`$0{,}012$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Probabilités pour $n=3$ et $p=0{,}4$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}4)$. Parmi les égalités suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$P(X=0)=0{,}6^3$`, r`$P(X=3)=0{,}4^3$`, r`$P(X=2)=3\times0{,}4^2\times0{,}6$`, r`$P(X=1)=0{,}4\times0{,}6^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Calculer $P(X\ge1)$ pour $n=3$`, prompt: r`Soit $X\sim\mathcal{B}\left(3\,;\,\frac14\right)$. Combien vaut $P(X\ge1)$ ?`, type: "qcm", options: [r`$\frac{27}{64}$`, r`$\frac{9}{64}$`, r`$\frac{37}{64}$`, r`$\frac{1}{64}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Calculer $P(X\ge1)$ pour $n=4$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}2)$. Combien vaut $P(X\ge1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5904 }, difficulty: 5 },
    { title: r`Somme des probabilités`, prompt: r`Vrai ou faux : pour $X\sim\mathcal{B}(n\,;\,p)$, la somme des probabilités $P(X=k)$ pour $k=0,\ldots,n$ vaut $1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Loi binomiale $\mathcal{B}(2\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(2\,;\,0{,}5)$. Parmi les égalités suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$P(X=0)=\frac14$`, r`$P(X=1)=\frac12$`, r`$P(X=2)=\frac14$`, r`$P(X=0)+P(X=1)=\frac14$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Calculer $P(X=2)$ pour $n=4$ et $p=0{,}3$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}3)$. Combien vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2646 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p5-s2": [
    { title: r`Définition du coefficient binomial`, prompt: r`Pour $0\le k\le n$, le coefficient binomial $\binom{n}{k}$ est :`, type: "qcm", options: [r`le quotient $\frac{n}{k}$.`, r`le nombre de sous-ensembles de $k$ éléments choisis dans un ensemble de $n$ éléments.`, r`le nombre de sous-ensembles de $n$ éléments choisis dans un ensemble de $k$ éléments.`, r`la somme $n+k$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $\binom{n}{0}$`, prompt: r`Pour tout entier $n\ge0$, combien vaut $\binom{n}{0}$ ?`, type: "qcm", options: [r`$0$`, r`$n$`, r`$1$`, r`$n!$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $\binom{5}{2}$`, prompt: r`Combien vaut le coefficient binomial $\binom{5}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Coefficient binomial $\binom{n}{0}$`, prompt: r`Vrai ou faux : pour tout entier $n\ge0$, on a $\binom{n}{0}=1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Valeur de $\binom{n}{1}$`, prompt: r`Pour tout entier $n\ge1$, combien vaut $\binom{n}{1}$ ?`, type: "qcm", options: [r`$n$`, r`$1$`, r`$n-1$`, r`$\frac{n(n-1)}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Formule du coefficient binomial`, prompt: r`Pour $0\le k\le n$, le coefficient binomial $\binom{n}{k}$ se calcule par :`, type: "qcm", options: [r`$\binom{n}{k}=\frac{n!}{k!}$`, r`$\binom{n}{k}=\frac{(n-k)!}{n!k!}$`, r`$\binom{n}{k}=\frac{n!}{(n-k)!}$`, r`$\binom{n}{k}=\frac{n!}{k!(n-k)!}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculer $\binom{6}{3}$`, prompt: r`Combien vaut le coefficient binomial $\binom{6}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Calculer $\binom{7}{2}$`, prompt: r`Combien vaut le coefficient binomial $\binom{7}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 2 },
    { title: r`Symétrie du coefficient binomial`, prompt: r`Pour $0\le k\le n$, quelle égalité traduit la symétrie du coefficient binomial ?`, type: "qcm", options: [r`$\binom{n}{k}=\binom{k}{n}$`, r`$\binom{n}{k}=\binom{n}{n-k}$`, r`$\binom{n}{k}=\binom{n}{k-1}$`, r`$\binom{n}{k}=\frac{n}{k}\binom{n}{k}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeurs particulières du coefficient binomial`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour $n\ge2$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\binom{n}{0}=1$`, r`$\binom{n}{n}=1$`, r`$\binom{n}{1}=n$`, r`$\binom{n}{2}=n^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $\binom{8}{2}$`, prompt: r`Combien vaut le coefficient binomial $\binom{8}{2}$ ?`, type: "qcm", options: [r`$16$`, r`$56$`, r`$28$`, r`$36$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculer $\binom{10}{3}$`, prompt: r`Combien vaut le coefficient binomial $\binom{10}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 3 },
    { title: r`Égalité de symétrie`, prompt: r`Vrai ou faux : pour $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Calculer $\binom{6}{4}$`, prompt: r`Combien vaut le coefficient binomial $\binom{6}{4}$ ?`, type: "qcm", options: [r`$30$`, r`$15$`, r`$24$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Valeurs de coefficients binomiaux`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\binom{5}{2}=10$`, r`$\binom{5}{3}=10$`, r`$\binom{7}{0}=1$`, r`$\binom{7}{2}=14$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre $\binom{n}{2}=15$`, prompt: r`Combien vaut l'entier $n\ge2$ tel que $\binom{n}{2}=15$ ?`, type: "qcm", options: [r`$5$`, r`$7$`, r`$15$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Calculer $\binom{12}{2}$`, prompt: r`Combien vaut le coefficient binomial $\binom{12}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 66 }, difficulty: 5 },
    { title: r`Valeur de $\binom{8}{2}$`, prompt: r`Vrai ou faux : $\binom{8}{2}=56$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Coefficients égaux à $15$`, prompt: r`Parmi les coefficients suivants, lesquels sont égaux à $15$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\binom{6}{2}$`, r`$\binom{6}{4}$`, r`$\binom{15}{1}$`, r`$\binom{5}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Résoudre $\binom{n}{2}=28$`, prompt: r`Combien vaut l'entier $n\ge2$ tel que $\binom{n}{2}=28$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p6-s0": [
    { title: r`Espérance de $\mathcal{B}(20\,;\,0{,}3)$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(20\,;\,0{,}3)$. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$20$`, r`$6$`, r`$4{,}2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance de $\mathcal{B}(50\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(50\,;\,0{,}2)$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Variance d'une loi binomiale symétrique`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(10\,;\,0{,}5)$, alors $V(X)=2{,}5$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Variance de $\mathcal{B}(20\,;\,0{,}3)$`, prompt: r`Soit $X\sim\mathcal{B}(20\,;\,0{,}3)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 4.2 }, difficulty: 1 },
    { title: r`Formule de la variance`, prompt: r`Si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $V(X)$ est égal à :`, type: "qcm", options: [r`$np$`, r`$np(1-p)$`, r`$np^2$`, r`$n^2p(1-p)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Variance de $\mathcal{B}(100\,;\,0{,}35)$`, prompt: r`Soit $X\sim\mathcal{B}(100\,;\,0{,}35)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 22.75 }, difficulty: 2 },
    { title: r`Écart type de $\mathcal{B}(10\,;\,0{,}05)$`, prompt: r`Soit $X\sim\mathcal{B}(10\,;\,0{,}05)$. Quelle est la valeur arrondie à $10^{-3}$ de $\sigma(X)$ ?`, type: "qcm", options: [r`$0{,}5$`, r`$0{,}475$`, r`$0{,}689$`, r`$0{,}95$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majoration de l'espérance`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ avec $0\le p\le1$, alors $E(X)\le n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Variance de $\mathcal{B}(80\,;\,0{,}25)$`, prompt: r`Soit $X\sim\mathcal{B}(80\,;\,0{,}25)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Paramètres de $\mathcal{B}(20\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal{B}(20\,;\,0{,}4)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$E(X)=8$`, r`$V(X)=4{,}8$`, r`$\sigma(X)=\sqrt{4{,}8}$`, r`$V(X)=6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Retrouver la variance à partir de l'espérance`, prompt: r`Soit $X\sim\mathcal{B}(n\,;\,0{,}25)$ une variable aléatoire telle que $E(X)=12$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Retrouver le nombre d'épreuves`, prompt: r`Une variable aléatoire $X$ suit une loi binomiale $\mathcal{B}(n\,;\,p)$ telle que $E(X)=6$ et $V(X)=4{,}2$. Que vaut $n$ ?`, type: "qcm", options: [r`$6$`, r`$10$`, r`$14$`, r`$20$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Écart type et variance`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $\sigma(X)=np(1-p)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Variance de $\mathcal{B}(200\,;\,0{,}15)$`, prompt: r`Soit $X\sim\mathcal{B}(200\,;\,0{,}15)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 25.5 }, difficulty: 4 },
    { title: r`Espérance, variance et écart type`, prompt: r`Soit $X\sim\mathcal{B}(30\,;\,0{,}2)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$E(X)=6$`, r`$V(X)=4{,}8$`, r`$V(X)=\sigma(X)$`, r`$\sigma(X)=\sqrt{4{,}8}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Variance du nombre de pièces défectueuses`, prompt: r`Une machine produit des pièces défectueuses avec la probabilité $p=0{,}05$, de façon indépendante. On prélève $200$ pièces et on note $X$ le nombre de pièces défectueuses. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 9.5 }, difficulty: 4 },
    { title: r`Maximum de la variance`, prompt: r`Soit $n$ un entier naturel non nul fixé. Pour quelle valeur de $p\in[0\,;\,1]$ la variance $np(1-p)$ d'une loi binomiale $\mathcal{B}(n\,;\,p)$ est-elle maximale ?`, type: "qcm", options: [r`$p=0$`, r`$p=\frac12$`, r`$p=\frac34$`, r`$p=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Cas dégénérés`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ avec $p=0$ ou $p=1$, alors $V(X)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Variance du nombre d'échecs`, prompt: r`Soit $X\sim\mathcal{B}(50\,;\,0{,}4)$ le nombre de succès et $Y=50-X$ le nombre d'échecs. Que vaut $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 6 },
    { title: r`Propriétés de la variance binomiale`, prompt: r`Pour une variable aléatoire $X$ qui suit la loi binomiale $\mathcal{B}(n\,;\,p)$, parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$E(X)=np$`, r`À $n$ fixé, $V(X)$ est maximale pour $p=\frac12$.`, r`$V(X)\ge E(X)$ pour tout $p\in[0\,;\,1]$.`, r`Si $p=\frac12$, alors $V(X)=\frac n4$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p6-s1": [
    { title: r`Nombre moyen de succès`, prompt: r`On répète $n$ fois, de façon indépendante, une épreuve dont la probabilité de succès est $p$. Le nombre moyen de succès attendu est :`, type: "qcm", options: [r`$p$`, r`$np$`, r`$n$`, r`$np(1-p)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre moyen de six sur un dé`, prompt: r`On lance $60$ fois un dé équilibré à six faces et on note $X$ le nombre de fois où le résultat est $6$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Espérance d'une loi binomiale symétrique`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(100\,;\,0{,}5)$, alors $E(X)=50$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Variance de $\mathcal{B}(40\,;\,0{,}25)$`, prompt: r`Soit $X\sim\mathcal{B}(40\,;\,0{,}25)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 1 },
    { title: r`Interprétation de l'espérance`, prompt: r`Pour $X\sim\mathcal{B}(n\,;\,p)$, la quantité $E(X)=np$ s'interprète comme :`, type: "qcm", options: [r`le nombre moyen de succès sur un grand nombre de répétitions de l'expérience`, r`le nombre de succès le plus probable, car la moyenne coïnciderait avec le mode de la loi`, r`le nombre maximal de succès que l'on peut obtenir au cours des $n$ épreuves`, r`la probabilité d'obtenir exactement un succès au cours des $n$ épreuves`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance du nombre de tirs réussis`, prompt: r`Un tireur touche sa cible avec la probabilité $0{,}7$ à chaque tir, de façon indépendante. Il effectue $30$ tirs et on note $X$ le nombre de tirs réussis. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 6.3 }, difficulty: 2 },
    { title: r`Variance maximale`, prompt: r`Soit $n$ un entier strictement positif fixé. La variance $np(1-p)$ d'une loi binomiale $\mathcal{B}(n\,;\,p)$ est maximale lorsque :`, type: "qcm", options: [r`$p=0$`, r`$p=\frac14$`, r`$p=\frac12$`, r`$p=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Deux lois de même espérance`, prompt: r`Vrai ou faux : les lois binomiales $\mathcal{B}(10\,;\,0{,}5)$ et $\mathcal{B}(20\,;\,0{,}25)$ ont la même espérance. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Espérance d'une transformation affine`, prompt: r`Soit $X\sim\mathcal{B}(10\,;\,0{,}4)$ et $Y=3X+5$. Que vaut $E(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Paramètres de $\mathcal{B}(100\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(100\,;\,0{,}2)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$E(X)=20$`, r`$V(X)=16$`, r`$\sigma(X)=4$`, r`$\sigma(X)=256$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variances de deux lois complémentaires`, prompt: r`On considère deux lois binomiales de même paramètre $n=50$, l'une de paramètre $p=0{,}2$, l'autre de paramètre $p=0{,}8$. Quelle est la différence entre leurs variances ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Retrouver la variance`, prompt: r`Soit $X\sim\mathcal{B}(n\,;\,0{,}25)$ une variable aléatoire telle que $E(X)=10$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$30$`, r`$10$`, r`$2{,}5$`, r`$7{,}5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Écart type et espérance`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$ qui suit une loi binomiale, on a $\sigma(X)\le E(X)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Variance d'une transformation affine`, prompt: r`Soit $X\sim\mathcal{B}(10\,;\,0{,}5)$ et $Y=2X+3$. Que vaut $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Somme des variances des épreuves`, prompt: r`Soit $X\sim\mathcal{B}(n\,;\,p)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$E(X)=np$`, r`$\sigma(X)=np$`, r`$V(X)=np(1-p)$`, r`$V(X)$ est la somme des variances $p(1-p)$ des $n$ épreuves de Bernoulli indépendantes.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Retrouver le nombre d'épreuves`, prompt: r`Soit $X\sim\mathcal{B}(n\,;\,p)$ une variable aléatoire telle que $E(X)=12$ et $\sigma(X)=2$. Que vaut $n$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 4 },
    { title: r`Retrouver l'espérance`, prompt: r`Une variable aléatoire $X$ suit une loi binomiale $\mathcal{B}(n\,;\,0{,}4)$ de variance $V(X)=9{,}6$. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$12$`, r`$16$`, r`$24$`, r`$40$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Comparaison de la variance et de l'espérance`, prompt: r`Vrai ou faux : pour tout $X\sim\mathcal{B}(n\,;\,p)$ avec $0\le p\le1$, on a $V(X)\le E(X)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Variance d'un gain`, prompt: r`On répète $200$ fois une expérience indépendante dont la probabilité de succès est $0{,}05$, et on note $X$ le nombre de succès. Un jeu rapporte $Y=2X-5$ euros. Que vaut $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 38 }, difficulty: 6 },
    { title: r`QCM à réponses indépendantes`, prompt: r`Un questionnaire comporte $20$ questions. Pour chaque question, un élève répond au hasard, avec une probabilité de bonne réponse égale à $\frac15$, de façon indépendante. On note $X$ le nombre de bonnes réponses. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$E(X)=4$`, r`$V(X)=3{,}2$`, r`$\sigma(X)<1$`, r`$\sigma(X)\approx1{,}79$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p7-s0": [
    { title: r`Valeur isolée pour $\mathcal{B}(5\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}2)$. Que vaut $P(X=2)$ ?`, type: "qcm", options: [r`$0{,}04$`, r`$0{,}2048$`, r`$0{,}0512$`, r`$0{,}4096$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Trois lancers de pièce`, prompt: r`On lance trois fois une pièce équilibrée. On note $X$ le nombre de pile obtenus. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 1 },
    { title: r`Valeur hors des bornes`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(10\,;\,0{,}3)$, alors $P(X=11)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Quatre lancers de pièce`, prompt: r`On lance quatre fois une pièce équilibrée. On note $X$ le nombre de pile obtenus. Que vaut $P(X=4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 1 },
    { title: r`Valeur isolée pour $\mathcal{B}(6\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(6\,;\,0{,}5)$. Que vaut $P(X=3)$ ?`, type: "qcm", options: [r`$\frac18$`, r`$\frac{5}{32}$`, r`$\frac{3}{16}$`, r`$\frac{5}{16}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Valeur isolée pour $\mathcal{B}(4\,;\,0{,}25)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}25)$. Que vaut $P(X=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.421875 }, difficulty: 2 },
    { title: r`Aucun succès pour $\mathcal{B}(3\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}4)$. Que vaut $P(X=0)$ ?`, type: "qcm", options: [r`$0{,}6$`, r`$0{,}064$`, r`$0{,}216$`, r`$0{,}36$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Domaine de validité de la formule`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(n\,;\,p)$, alors $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$ pour tout entier naturel $k$, y compris lorsque $k>n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Quatre succès sur cinq épreuves`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}5)$. Que vaut $P(X=4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15625 }, difficulty: 3 },
    { title: r`Loi $\mathcal{B}(4\,;\,0{,}3)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}3)$. Parmi les probabilités suivantes, lesquelles sont exactes ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X=0)=0{,}2401$`, r`$P(X=1)=0{,}1029$`, r`$P(X=2)=0{,}2646$`, r`$P(X=4)=0{,}0081$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Valeur isolée pour $\mathcal{B}(6\,;\,0{,}5)$ au rang 2`, prompt: r`Soit $X\sim\mathcal{B}(6\,;\,0{,}5)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.234375 }, difficulty: 3 },
    { title: r`Valeur isolée pour $\mathcal{B}(4\,;\,\frac13)$`, prompt: r`Soit $X\sim\mathcal{B}\left(4\,;\,\frac13\right)$. Que vaut $P(X=2)$ ?`, type: "qcm", options: [r`$\frac{8}{27}$`, r`$\frac{4}{27}$`, r`$\frac29$`, r`$\frac{16}{81}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Symétrie de deux valeurs isolées`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(8\,;\,0{,}2)$, alors $P(X=3)=P(X=5)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Deux succès sur trois épreuves`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}2)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.096 }, difficulty: 4 },
    { title: r`Loi $\mathcal{B}(5\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X=0)=\frac1{32}$`, r`$P(X=5)=\frac1{32}$`, r`$P(X=2)=\frac5{16}$`, r`$P(X=3)=\frac18$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Trois succès sur quatre épreuves`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}4)$. Que vaut $P(X=3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1536 }, difficulty: 4 },
    { title: r`Cartes cœurs avec remise`, prompt: r`On tire successivement et avec remise $5$ cartes d'un jeu de $32$ cartes. On note $X$ le nombre de cœurs obtenus. Que vaut $P(X=2)$ ?`, type: "qcm", options: [r`$\frac{27}{256}$`, r`$\frac{27}{512}$`, r`$\frac{135}{512}$`, r`$\frac{45}{256}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Loi du nombre d'échecs`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors la variable $Y=n-X$ suit la loi binomiale $\mathcal{B}(n\,;\,1-p)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Quatre succès sur cinq épreuves de paramètre 0,6`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}6)$. Que vaut $P(X=4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2592 }, difficulty: 6 },
    { title: r`Loi $\mathcal{B}(3\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X=0)=\frac14$`, r`$P(X=1)=\frac38$`, r`$P(X=0)=\frac18$`, r`$P(X=0)+P(X=1)+P(X=2)+P(X=3)=1$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p7-s1": [
    { title: r`Au plus un succès pour $\mathcal{B}(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}5)$. Que vaut $P(X\le1)$ ?`, type: "qcm", options: [r`$\frac{1}{16}$`, r`$\frac{5}{16}$`, r`$\frac{4}{16}$`, r`$\frac{6}{16}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Au plus deux succès pour $\mathcal{B}(3\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}5)$. Que vaut $P(X\le2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.875 }, difficulty: 1 },
    { title: r`Cas particularisé de $X\le0$`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(5\,;\,0{,}2)$, alors $P(X\le0)=P(X=0)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Au plus un succès pour $\mathcal{B}(2\,;\,0{,}3)$`, prompt: r`Soit $X\sim\mathcal{B}(2\,;\,0{,}3)$. Que vaut $P(X\le1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.91 }, difficulty: 1 },
    { title: r`Au plus un succès pour $\mathcal{B}(3\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}5)$. Que vaut $P(X\le1)$ ?`, type: "qcm", options: [r`$\frac18$`, r`$\frac38$`, r`$\frac12$`, r`$\frac34$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Au plus un succès pour $\mathcal{B}(3\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}2)$. Que vaut $P(X\le1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.896 }, difficulty: 2 },
    { title: r`Au plus un succès pour $\mathcal{B}(5\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}2)$. Que vaut $P(X\le1)$ ?`, type: "qcm", options: [r`$0{,}4096$`, r`$0{,}32768$`, r`$0{,}73728$`, r`$0{,}67232$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Passage par l'événement contraire`, prompt: r`Vrai ou faux : pour tout $X\sim\mathcal{B}(n\,;\,p)$ et tout $k$, on a $P(X\le k)=1-P(X\ge k+1)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Au plus deux succès pour $\mathcal{B}(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}5)$. Que vaut $P(X\le2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6875 }, difficulty: 3 },
    { title: r`Fonction de répartition de $\mathcal{B}(3\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X\le3)=\frac78$`, r`$P(X\le0)=\frac18$`, r`$P(X\le1)=\frac12$`, r`$P(X\le2)=\frac78$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Médiane de $\mathcal{B}(5\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}5)$. Que vaut $P(X\le2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Cumul pour $\mathcal{B}(10\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(10\,;\,0{,}5)$. Que vaut $P(X\le5)$ ?`, type: "qcm", options: [r`$\frac{638}{512}$`, r`$\frac{319}{512}$`, r`$\frac12$`, r`$\frac5{16}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Cas $k=n$`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(n\,;\,p)$, alors $P(X\le n)=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Au plus trois succès pour $\mathcal{B}(6\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(6\,;\,0{,}5)$. Que vaut $P(X\le3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.65625 }, difficulty: 4 },
    { title: r`Fonction de répartition de $\mathcal{B}(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X\le3)=\frac{7}{8}$`, r`$P(X\le1)=\frac5{16}$`, r`$P(X\le2)=\frac{11}{16}$`, r`$P(X\le4)=1$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Au plus deux succès pour $\mathcal{B}(4\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}4)$. Que vaut $P(X\le2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8208 }, difficulty: 4 },
    { title: r`Au plus deux succès pour $\mathcal{B}(6\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(6\,;\,0{,}5)$. Que vaut $P(X\le2)$ ?`, type: "qcm", options: [r`$\frac{21}{64}$`, r`$\frac{5}{16}$`, r`$\frac{11}{64}$`, r`$\frac{11}{32}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Inégalité stricte et inégalité large`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(4\,;\,0{,}2)$, alors $P(X\le1)=P(X<1)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Au plus deux réussites sur quatre tirs`, prompt: r`Un tireur atteint sa cible avec la probabilité $0{,}8$ à chaque tir, de façon indépendante. Il effectue $4$ tirs et on note $X$ le nombre de tirs réussis. Que vaut $P(X\le2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1808 }, difficulty: 6 },
    { title: r`Fonction de répartition de $\mathcal{B}(5\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X\le5)=0$`, r`$P(X\le0)=\frac1{32}$`, r`$P(X\le1)=\frac3{16}$`, r`$P(X\le4)=\frac{31}{32}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p7-s2": [
    { title: r`Au moins un succès pour $\mathcal{B}(3\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}5)$. Que vaut $P(X\ge1)$ ?`, type: "qcm", options: [r`$\frac18$`, r`$\frac38$`, r`$\frac78$`, r`$\frac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Au moins un succès pour $\mathcal{B}(4\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}2)$. Que vaut $P(X\ge1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5904 }, difficulty: 1 },
    { title: r`Formule du complémentaire`, prompt: r`Vrai ou faux : pour tout $X\sim\mathcal{B}(n\,;\,p)$, on a $P(X\ge1)=1-P(X=0)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Au moins un succès pour $\mathcal{B}(2\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(2\,;\,0{,}5)$. Que vaut $P(X\ge1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Probabilité d'au moins un succès`, prompt: r`Si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $P(X\ge1)$ est égal à :`, type: "qcm", options: [r`$1-p^n$`, r`$1-(1-p)^n$`, r`$(1-p)^n$`, r`$np$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Au moins deux succès pour $\mathcal{B}(5\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}5)$. Que vaut $P(X\ge2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8125 }, difficulty: 2 },
    { title: r`Au moins trois succès pour $\mathcal{B}(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}5)$. Que vaut $P(X\ge3)$ ?`, type: "qcm", options: [r`$\frac{1}{16}$`, r`$\frac{4}{16}$`, r`$\frac{11}{16}$`, r`$\frac{5}{16}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Formule mal appliquée`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(5\,;\,0{,}3)$, alors $P(X\ge1)=0{,}7^5$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Au moins deux succès pour $\mathcal{B}(3\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}5)$. Que vaut $P(X\ge2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Queue supérieure de $\mathcal{B}(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X\ge1)=\frac{15}{16}$`, r`$P(X\ge2)=\frac{11}{16}$`, r`$P(X\ge3)=\frac1{16}$`, r`$P(X\ge4)=\frac1{16}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Au moins trois succès pour $\mathcal{B}(5\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}5)$. Que vaut $P(X\ge3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Au moins six succès pour $\mathcal{B}(10\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(10\,;\,0{,}5)$. Que vaut $P(X\ge6)$ ?`, type: "qcm", options: [r`$\frac{193}{1024}$`, r`$\frac{193}{512}$`, r`$\frac12$`, r`$\frac{319}{512}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Événement contraire et au moins un`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(4\,;\,0{,}2)$, alors $P(X\ge1)=1-0{,}8^4$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Au moins quatre succès pour $\mathcal{B}(6\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(6\,;\,0{,}5)$. Que vaut $P(X\ge4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.34375 }, difficulty: 4 },
    { title: r`Queue supérieure de $\mathcal{B}(3\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X\ge0)=0$`, r`$P(X\ge1)=\frac78$`, r`$P(X\ge2)=\frac12$`, r`$P(X\ge3)=\frac18$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Au moins trois succès pour $\mathcal{B}(4\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}4)$. Que vaut $P(X\ge3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1792 }, difficulty: 4 },
    { title: r`Au moins deux succès pour $\mathcal{B}(5\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}2)$. Que vaut $P(X\ge2)$ ?`, type: "qcm", options: [r`$0{,}26272$`, r`$0{,}73728$`, r`$0{,}08192$`, r`$0{,}4096$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Au moins $n$ succès`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(n\,;\,p)$, alors $P(X\ge n)=p^n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Au moins deux succès pour $\mathcal{B}(4\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}4)$. Que vaut $P(X\ge2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5248 }, difficulty: 6 },
    { title: r`Queue supérieure de $\mathcal{B}(5\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X\ge1)=\frac{31}{32}$`, r`$P(X\ge2)=\frac{13}{16}$`, r`$P(X\ge4)=\frac1{16}$`, r`$P(X\ge5)=\frac1{32}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p7-s3": [
    { title: r`Intervalle central pour $\mathcal{B}(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}5)$. Que vaut $P(1\le X\le3)$ ?`, type: "qcm", options: [r`$\frac18$`, r`$\frac34$`, r`$\frac78$`, r`$\frac{15}{16}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Intervalle $1\le X\le2$ pour $\mathcal{B}(3\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}5)$. Que vaut $P(1\le X\le2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Intervalle égal à tout l'ensemble des valeurs`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(5\,;\,0{,}2)$, alors $P(0\le X\le5)=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Intervalle $2\le X\le3$ pour $\mathcal{B}(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}5)$. Que vaut $P(2\le X\le3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 1 },
    { title: r`Intervalle $1\le X\le4$ pour $\mathcal{B}(5\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}2)$. Que vaut $P(1\le X\le4)$ ?`, type: "qcm", options: [r`$0{,}672$`, r`$0{,}32768$`, r`$0{,}4096$`, r`$0{,}73728$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intervalle $1\le X\le4$ pour $\mathcal{B}(5\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}5)$. Que vaut $P(1\le X\le4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.9375 }, difficulty: 2 },
    { title: r`Intervalle $1\le X\le2$ pour $\mathcal{B}(3\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(3\,;\,0{,}2)$. Que vaut $P(1\le X\le2)$ ?`, type: "qcm", options: [r`$0{,}384$`, r`$0{,}48$`, r`$0{,}104$`, r`$0{,}896$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intervalle sans les deux valeurs extrêmes`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(6\,;\,0{,}1)$, alors $P(1\le X\le5)=1-P(X=0)-P(X=6)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Intervalle $1\le X\le2$ pour $\mathcal{B}(4\,;\,0{,}3)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}3)$. Que vaut $P(1\le X\le2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6762 }, difficulty: 3 },
    { title: r`Intervalles pour $\mathcal{B}(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(1\le X\le3)=\frac78$`, r`$P(2\le X\le3)=\frac58$`, r`$P(0\le X\le4)=1$`, r`$P(1\le X\le2)=\frac38$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intervalle $1\le X\le3$ pour $\mathcal{B}(5\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}2)$. Que vaut $P(1\le X\le3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6656 }, difficulty: 3 },
    { title: r`Intervalle $1\le X\le2$ pour $\mathcal{B}(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}5)$. Que vaut $P(1\le X\le2)$ ?`, type: "qcm", options: [r`$\frac38$`, r`$\frac58$`, r`$\frac34$`, r`$\frac{11}{16}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Bonne borne inférieure dans la différence de cumuls`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(6\,;\,0{,}3)$, alors $P(2\le X\le5)=P(X\le5)-P(X\le2)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Intervalle $2\le X\le4$ pour $\mathcal{B}(6\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(6\,;\,0{,}5)$. Que vaut $P(2\le X\le4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.78125 }, difficulty: 4 },
    { title: r`Intervalles pour $\mathcal{B}(6\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal{B}(6\,;\,0{,}5)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(2\le X\le4)=\frac{25}{32}$`, r`$P(1\le X\le5)=\frac{31}{32}$`, r`$P(0\le X\le6)=1$`, r`$P(3\le X\le4)=\frac12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intervalle $1\le X\le3$ pour $\mathcal{B}(6\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal{B}(6\,;\,0{,}2)$. Que vaut $P(1\le X\le3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.720896 }, difficulty: 4 },
    { title: r`Intervalle $1\le X\le2$ pour $\mathcal{B}\left(4\,;\,\frac13\right)$`, prompt: r`Soit $X\sim\mathcal{B}\left(4\,;\,\frac13\right)$. Que vaut $P(1\le X\le2)$ ?`, type: "qcm", options: [r`$\frac{56}{81}$`, r`$\frac{32}{81}$`, r`$\frac89$`, r`$\frac{40}{81}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Différence de cumuls pour $\mathcal{B}(10\,;\,0{,}5)$`, prompt: r`Vrai ou faux : si $X\sim\mathcal{B}(10\,;\,0{,}5)$, alors $P(4\le X\le6)=P(X\le6)-P(X\le3)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Intervalle $2\le X\le4$ pour $\mathcal{B}(5\,;\,0{,}3)$`, prompt: r`Soit $X\sim\mathcal{B}(5\,;\,0{,}3)$. Que vaut $P(2\le X\le4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.46935 }, difficulty: 6 },
    { title: r`Intervalles pour $\mathcal{B}(4\,;\,0{,}3)$`, prompt: r`Soit $X\sim\mathcal{B}(4\,;\,0{,}3)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(1\le X\le2)=0{,}6762$`, r`$P(2\le X\le3)=0{,}3402$`, r`$P(0\le X\le4)=1$`, r`$P(X=4)=0{,}0121$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p8-s0": [
    { title: r`Ce que compte la variable X`, prompt: r`Dans un schéma de Bernoulli, la variable $X$ compte :`, type: "qcm", options: [r`le nombre total de succès parmi les $n$ épreuves`, r`le nombre d'échecs uniquement`, r`le rang du premier succès`, r`la probabilité de succès à chacune des $n$ épreuves`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance d'une loi binomiale`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire successivement $5$ boules avec remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Condition absente d'un schéma de Bernoulli`, prompt: r`Parmi ces conditions, laquelle n'est pas une condition d'un schéma de Bernoulli ?`, type: "qcm", options: [r`la répétition d'une même épreuve un nombre $n$ fixé à l'avance`, r`la probabilité de succès qui augmente à chaque épreuve`, r`deux issues par épreuve`, r`l'indépendance des épreuves`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Les quatre conditions d'un schéma de Bernoulli`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Un schéma de Bernoulli répète une même épreuve un nombre $n$ de fois fixé à l'avance.`, r`Chaque épreuve d'un schéma de Bernoulli n'a que deux issues possibles.`, r`Dans un schéma de Bernoulli, les épreuves sont indépendantes et la probabilité de succès est constante.`, r`Dans un schéma de Bernoulli, le nombre d'épreuves peut varier au cours de l'expérience.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité de succès à chaque tirage`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire successivement $5$ boules avec remise. Soit $X$ le nombre de boules rouges. Quelle est la probabilité $p$ de succès à chaque tirage ?`, type: "short", answer: { type: "short", accepted: ["0.3", "3/10"] }, difficulty: 2 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire successivement $5$ boules avec remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.05 }, difficulty: 2 },
    { title: r`Reconnaître les paramètres de la loi binomiale`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire successivement $5$ boules avec remise. Soit $X$ le nombre de boules rouges. Alors :`, type: "qcm", options: [r`$X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.7)$`, r`$X$ suit la loi binomiale $\mathcal{B}(3\,;\,0.5)$`, r`$X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.3)$`, r`$X$ suit la loi binomiale $\mathcal{B}(0.3\,;\,5)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Modélisation par une loi binomiale`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si les quatre conditions sont réunies et si $X$ compte le nombre total de succès, alors $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$.`, r`Dans un schéma de Bernoulli, la probabilité $p$ du succès est la même à chaque épreuve.`, r`Dans un schéma de Bernoulli, les épreuves sont indépendantes les unes des autres.`, r`Dans un schéma de Bernoulli, chaque épreuve peut avoir trois issues ou plus.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité d'obtenir zéro boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire successivement $5$ boules avec remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $P(X=0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.16807 }, difficulty: 3 },
    { title: r`Probabilité d'obtenir au moins une boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire successivement $5$ boules avec remise. Soit $X$ le nombre de boules rouges. Que vaut $P(X\ge1)$ ?`, type: "short", answer: { type: "short", accepted: ["0.83193"] }, difficulty: 3 },
    { title: r`Variance du nombre de Pile`, prompt: r`On lance $10$ fois une pièce équilibrée. Soit $X$ le nombre de Pile obtenus. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 3 },
    { title: r`Loi du nombre de Pile`, prompt: r`On lance $10$ fois une pièce équilibrée. Soit $X$ le nombre de Pile obtenus. Alors :`, type: "qcm", options: [r`$X$ suit $\mathcal{B}(10\,;\,0.5)$ et $E(X)=2.5$`, r`$X$ suit $\mathcal{B}(10\,;\,0.5)$ et $V(X)=5$`, r`$X$ suit $\mathcal{B}(0.5\,;\,10)$`, r`$X$ suit $\mathcal{B}(10\,;\,0.5)$ et $V(X)=2.5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés d'une loi binomiale`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Un schéma de Bernoulli nécessite que le nombre $n$ d'épreuves soit fixé à l'avance.`, r`Dans un schéma de Bernoulli, chaque épreuve a exactement deux issues.`, r`Si $X$ suit $\mathcal{B}(n\,;\,p)$, alors $E(X)=np$ et $V(X)=np(1-p)$.`, r`Si $X$ suit $\mathcal{B}(n\,;\,p)$, alors $X$ peut prendre la valeur $n+1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité d'obtenir exactement une boule rouge`, prompt: r`Une urne contient $2$ boules rouges et $8$ boules blanches. On tire successivement $4$ boules avec remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $P(X=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4096 }, difficulty: 4 },
    { title: r`Probabilité d'obtenir au moins une boule rouge`, prompt: r`Une urne contient $2$ boules rouges et $8$ boules blanches. On tire successivement $4$ boules avec remise. Soit $X$ le nombre de boules rouges. Que vaut $P(X\ge1)$ ?`, type: "short", answer: { type: "short", accepted: ["0.5904"] }, difficulty: 4 },
    { title: r`Loi du nombre de résultats pairs`, prompt: r`On lance $3$ fois un dé équilibré. Soit $X$ le nombre de fois où l'on obtient un nombre pair. Alors :`, type: "qcm", options: [r`$X$ suit $\mathcal{B}(3\,;\,0.5)$ et $P(X=2)=\frac38$`, r`$X$ suit $\mathcal{B}(3\,;\,0.5)$ et $P(X=2)=\frac14$`, r`$X$ suit $\mathcal{B}(2\,;\,0.5)$`, r`$X$ suit $\mathcal{B}(3\,;\,\frac16)$ et $P(X=2)=\frac{5}{72}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur le schéma de Bernoulli`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour un schéma de Bernoulli, la probabilité $p$ du succès est la même à chaque épreuve.`, r`Si $X$ suit $\mathcal{B}(n\,;\,p)$, alors $X$ prend ses valeurs dans $\{0\,;\,1\,;\,\ldots\,;\,n\}$.`, r`Si $X$ suit $\mathcal{B}(n\,;\,p)$, alors $P(X=0)=(1-p)^n$.`, r`Si $X$ suit $\mathcal{B}(n\,;\,p)$, alors $P(X\ge1)=np$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Probabilité d'obtenir exactement deux boules rouges`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire successivement $5$ boules avec remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3087 }, difficulty: 5 },
    { title: r`Probabilité d'obtenir exactement deux Pile`, prompt: r`On lance $5$ fois une pièce équilibrée. Soit $X$ le nombre de Pile obtenus. Quelle est la valeur de $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 6 },
    { title: r`Probabilité d'obtenir cinq boules rouges`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire successivement $5$ boules avec remise. Soit $X$ le nombre de boules rouges. Que vaut $P(X=5)$ ?`, type: "short", answer: { type: "short", accepted: ["0.00243"] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p8-s1": [
    { title: r`Probabilité conditionnelle après un tirage rouge`, prompt: r`On tire $3$ boules sans remise dans une urne contenant $3$ boules rouges et $7$ boules blanches. Que vaut $P_{R_1}(R_2)$ ?`, type: "qcm", options: [r`$\frac29$`, r`$\frac{3}{10}$`, r`$\frac13$`, r`$\frac{7}{9}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Probabilité du premier tirage`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Quelle est la valeur de $P(R_1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Pourquoi la loi binomiale ne s'applique pas`, prompt: r`Dans un tirage sans remise, pourquoi le nombre de boules rouges ne suit-il pas une loi binomiale ?`, type: "qcm", options: [r`Parce que le nombre de tirages n'est pas fixé à l'avance.`, r`Parce que la probabilité de succès change à chaque tirage et les tirages ne sont pas indépendants.`, r`Parce que chaque tirage a plus de deux issues possibles et que la loi binomiale exige exactement deux issues.`, r`Parce que l'urne ne contient que deux couleurs.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Tirage sans remise et indépendance`, prompt: r`Quelles affirmations sont vraies pour un tirage sans remise ?`, type: "multi", options: [r`La probabilité de succès change à chaque tirage.`, r`Les tirages ne sont pas indépendants.`, r`Le nombre de boules rouges tirées ne suit pas une loi binomiale.`, r`Les tirages sont indépendants car l'urne n'est pas modifiée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité conditionnelle après un tirage rouge`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $2$ boules sans remise. Quelle est la probabilité que la deuxième boule soit rouge sachant que la première est rouge ?`, type: "short", answer: { type: "short", accepted: ["2/9"] }, difficulty: 2 },
    { title: r`Probabilité de n'obtenir aucune boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $P(X=0)$, arrondie à $10^{-3}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.292 }, difficulty: 2 },
    { title: r`Valeur donnée par la loi binomiale`, prompt: r`Si $X$ suivait la loi binomiale $\mathcal{B}(3\,;\,0.3)$, quelle serait la valeur de $P(X=0)$ ?`, type: "qcm", options: [r`$\frac{7}{24}$`, r`$0.3^3$`, r`$0.7^3$`, r`$3\times0.7$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Comparaison avec la loi binomiale`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour un tirage sans remise, $P_{R_1}(R_2)=\frac29$ alors que $P(R_1)=\frac{3}{10}$.`, r`Dans un tirage sans remise, la probabilité de succès n'est pas constante.`, r`Dans un tirage sans remise, les tirages ne sont pas indépendants.`, r`Dans un tirage sans remise, le nombre de boules rouges suit une loi binomiale de paramètre $p=0.3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité d'obtenir exactement une boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $P(X=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.525 }, difficulty: 3 },
    { title: r`Probabilité d'obtenir exactement deux boules rouges`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur exacte de $P(X=2)$ sous forme de fraction irréductible ?`, type: "short", answer: { type: "short", accepted: ["7/40", "0.175"] }, difficulty: 3 },
    { title: r`Espérance dans un tirage sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.9 }, difficulty: 3 },
    { title: r`Probabilité exacte de n'obtenir aucune boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur exacte de $P(X=0)$ ?`, type: "qcm", options: [r`$0.343$`, r`$\frac{1}{3}$`, r`$\frac{7}{10}$`, r`$\frac{7}{24}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Espérance et linéarité`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans un tirage sans remise de $3$ boules, $E(X)=3\times0.3=0.9$ reste vrai par linéarité de l'espérance.`, r`Le fait que $E(X)=np$ reste vrai ne prouve pas que $X$ suit une loi binomiale.`, r`Pour un tirage sans remise, $P(X=0)=\frac{7}{24}$ alors que $0.7^3=0.343$.`, r`Pour un tirage sans remise, $X$ suit la loi binomiale $\mathcal{B}(3\,;\,0.3)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité d'obtenir au moins une boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $P(X\ge1)$, arrondie à $10^{-3}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.708 }, difficulty: 4 },
    { title: r`Probabilité du deuxième tirage`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $2$ boules sans remise. Quelle est la probabilité que la deuxième boule soit rouge ?`, type: "short", answer: { type: "short", accepted: ["0.3", "3/10"] }, difficulty: 4 },
    { title: r`Probabilité conditionnelle au troisième tirage`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Que vaut $P_{R_1\cap R_2}(R_3)$ ?`, type: "qcm", options: [r`$\frac{3}{10}$`, r`$\frac18$`, r`$\frac29$`, r`$\frac13$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Linéarité de l'espérance et indépendance`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans un tirage sans remise, la probabilité de succès change à chaque tirage.`, r`Dans un tirage sans remise, les tirages ne sont pas indépendants.`, r`La linéarité de l'espérance permet d'écrire $E(X)=np$ même sans indépendance.`, r`Si $E(X)=np$, alors $X$ suit nécessairement la loi binomiale $\mathcal{B}(n\,;\,p)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Probabilité d'obtenir trois boules rouges`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $P(X=3)$, arrondie à $10^{-4}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.0083 }, difficulty: 5 },
    { title: r`Tirage sans remise dans une autre urne`, prompt: r`Une urne contient $4$ boules rouges et $6$ boules blanches. On tire $3$ boules sans remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur de $P(X=0)$, arrondie à $10^{-3}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.167 }, difficulty: 6 },
    { title: r`Probabilité exacte d'obtenir une boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules blanches. On tire $3$ boules sans remise. Soit $X$ le nombre de boules rouges. Quelle est la valeur exacte de $P(X=1)$ sous forme de fraction irréductible ?`, type: "short", answer: { type: "short", accepted: ["21/40", "0.525"] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p8-s2": [
    { title: r`Pièce lancée jusqu'au premier Pile`, prompt: r`On lance une pièce équilibrée jusqu'à obtenir Pile pour la première fois. Soit $X$ le nombre de lancers nécessaires. La variable $X$ suit-elle une loi binomiale ?`, type: "qcm", options: [r`Non, car le nombre de lancers n'est pas fixé à l'avance.`, r`Oui, car chaque lancer a deux issues.`, r`Oui, car la pièce est équilibrée.`, r`Non, car la probabilité d'obtenir Pile change à chaque lancer et n'est jamais constante.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Probabilité d'obtenir Pile au premier lancer`, prompt: r`On lance une pièce équilibrée jusqu'à obtenir Pile pour la première fois. Soit $X$ le nombre de lancers nécessaires. Quelle est la probabilité que $X=1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Précision qui diminue à chaque tir`, prompt: r`Un tireur voit sa précision diminuer à chaque essai : la probabilité d'atteindre la cible vaut $0.8$ au premier tir, $0.6$ au deuxième et $0.4$ au troisième. Pour $X$ le nombre de cibles atteintes en $3$ tirs, on peut dire que :`, type: "qcm", options: [r`$X$ suit la loi binomiale $\mathcal{B}(3\,;\,0.8)$ car le premier tir est le plus important`, r`$X$ ne suit pas une loi binomiale car la probabilité de succès varie d'un tir à l'autre`, r`$X$ suit la loi binomiale $\mathcal{B}(3\,;\,0.6)$`, r`$X$ suit la loi binomiale $\mathcal{B}(3\,;\,0.4)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Situations qui ne relèvent pas d'un schéma de Bernoulli`, prompt: r`Quelles situations ne relèvent pas d'un schéma de Bernoulli ?`, type: "multi", options: [r`On lance une pièce jusqu'à obtenir Pile pour la première fois.`, r`Un tireur dont la précision diminue à chaque essai tire $3$ fois.`, r`On tire $3$ boules sans remise dans une urne.`, r`On lance $5$ fois un dé équilibré et on compte les $6$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Pile au deuxième lancer exactement`, prompt: r`On lance une pièce équilibrée jusqu'à obtenir Pile pour la première fois. Soit $X$ le nombre de lancers nécessaires. Quelle est la probabilité $P(X=2)$, c'est-à-dire d'obtenir Pile au deuxième lancer exactement (Face puis Pile) ?`, type: "short", answer: { type: "short", accepted: ["0.25", "1/4"] }, difficulty: 2 },
    { title: r`Premier 6 au troisième lancer`, prompt: r`On lance un dé équilibré jusqu'à obtenir un $6$ pour la première fois. Quelle est la probabilité d'obtenir un $6$ au troisième lancer exactement, arrondie à $10^{-3}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.116 }, difficulty: 2 },
    { title: r`Prélèvement assimilé à un tirage avec remise`, prompt: r`Un énoncé dit : « On prélève $50$ pièces dans une production très importante, assimilée à un tirage avec remise. » Soit $X$ le nombre de pièces défectueuses, avec $2\%$ de pièces défectueuses. Alors :`, type: "qcm", options: [r`On ne peut pas modéliser car on ne connaît pas la taille exacte de la production.`, r`$X$ suit la loi binomiale $\mathcal{B}(2\,;\,50)$`, r`$X$ suit la loi binomiale $\mathcal{B}(50\,;\,0.02)$`, r`$X$ suit la loi binomiale $\mathcal{B}(50\,;\,0.98)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Conditions de validité de la loi binomiale`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si le nombre d'épreuves n'est pas fixé à l'avance, la loi binomiale ne s'applique pas.`, r`Si la probabilité de succès varie d'une épreuve à l'autre, la loi binomiale de paramètre $p$ constant ne s'applique pas.`, r`Si les épreuves ne sont pas indépendantes, la loi binomiale ne s'applique pas.`, r`Si l'énoncé précise qu'un prélèvement est assimilé à un tirage avec remise, on ne peut pas utiliser la loi binomiale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Tireur : exactement deux cibles atteintes`, prompt: r`Un tireur a une probabilité $0.8$ d'atteindre la cible à chaque tir, et les tirs sont indépendants. Il tire $3$ fois. Quelle est la probabilité d'atteindre la cible exactement $2$ fois ?`, type: "numeric", answer: { type: "numeric", value: 0.384 }, difficulty: 3 },
    { title: r`Tireur : au moins une cible atteinte`, prompt: r`Un tireur a une probabilité $0.8$ d'atteindre la cible à chaque tir, et les tirs sont indépendants. Il tire $3$ fois. Quelle est la probabilité d'atteindre la cible au moins une fois ?`, type: "short", answer: { type: "short", accepted: ["0.992"] }, difficulty: 3 },
    { title: r`Plus de trois lancers`, prompt: r`On lance une pièce équilibrée jusqu'à obtenir Pile pour la première fois. Soit $X$ le nombre de lancers nécessaires. Quelle est la probabilité que $X$ soit strictement supérieur à $3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Phénomène contagieux`, prompt: r`Un phénomène contagieux fait que, si une personne est malade, la probabilité que son voisin le soit augmente. On interroge $5$ personnes d'un même foyer. Soit $X$ le nombre de personnes malades. Alors :`, type: "qcm", options: [r`$X$ suit la loi binomiale $\mathcal{B}(5\,;\,p)$ où $p$ est la probabilité qu'une personne soit malade`, r`$X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.5)$`, r`$X$ suit la loi binomiale $\mathcal{B}(1\,;\,p)$`, r`On ne peut pas modéliser $X$ par une loi binomiale car les réponses ne sont pas indépendantes`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Modélisation : que faire quand les conditions échouent`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'expérience « on lance une pièce jusqu'à obtenir Pile » ne relève pas d'un schéma de Bernoulli car le nombre d'essais n'est pas fixé.`, r`Si la probabilité de succès varie d'une épreuve à l'autre, on peut parfois utiliser un arbre pondéré à la place de la loi binomiale.`, r`Si les épreuves ne sont pas indépendantes, un calcul direct par arbre ou dénombrement reste possible.`, r`La loi binomiale s'applique dès que chaque épreuve a deux issues, même si $p$ varie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Tireur : atteindre la cible à chaque tir`, prompt: r`Un tireur a une probabilité $0.8$ d'atteindre la cible au premier tir, $0.6$ au deuxième et $0.4$ au troisième, les tirs étant indépendants. Quelle est la probabilité d'atteindre la cible à chaque tir ?`, type: "numeric", answer: { type: "numeric", value: 0.192 }, difficulty: 4 },
    { title: r`Premier 6 au deuxième lancer`, prompt: r`On lance un dé équilibré jusqu'à obtenir un $6$ pour la première fois. Quelle est la probabilité d'obtenir un $6$ au deuxième lancer exactement ?`, type: "short", answer: { type: "short", accepted: ["5/36"] }, difficulty: 4 },
    { title: r`Pièce lancée jusqu'au premier Pile`, prompt: r`On lance une pièce équilibrée jusqu'à obtenir Pile pour la première fois. Soit $X$ le nombre de lancers nécessaires. Que vaut $P(X=2)$ ?`, type: "qcm", options: [r`$\frac14$`, r`$\frac12$`, r`$\frac34$`, r`$\frac18$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Rédaction et modélisation`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si l'énoncé précise qu'un prélèvement est assimilé à un tirage avec remise, on modélise par une loi binomiale.`, r`Sans la précision d'un tirage avec remise, il ne faut pas inventer l'indépendance des prélèvements.`, r`Il faut toujours définir $X$ comme le nombre de succès parmi les $n$ épreuves.`, r`La loi binomiale s'applique même si le nombre d'épreuves n'est pas fixé à l'avance.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Tireur : exactement une cible atteinte`, prompt: r`Un tireur a une probabilité $0.8$ d'atteindre la cible au premier tir, $0.6$ au deuxième et $0.4$ au troisième, les tirs étant indépendants. Quelle est la probabilité d'atteindre la cible exactement une fois ?`, type: "numeric", answer: { type: "numeric", value: 0.296 }, difficulty: 5 },
    { title: r`Premier 6 au plus tard au troisième lancer`, prompt: r`On lance un dé équilibré jusqu'à obtenir un $6$ pour la première fois. Quelle est la probabilité d'obtenir un $6$ au plus tard au troisième lancer, arrondie à $10^{-3}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.421 }, difficulty: 6 },
    { title: r`Phénomène contagieux et loi binomiale`, prompt: r`Un phénomène contagieux fait que, si une personne est malade, la probabilité que son voisin le soit augmente. On interroge $5$ personnes d'un même foyer. Peut-on modéliser le nombre de personnes malades par une loi binomiale ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p8-s3": [
    { title: r`Phrase de conclusion du mémo`, prompt: r`Dans la rédaction type, quelle phrase introduit la conclusion ?`, type: "qcm", options: [r`$X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$.`, r`On répète $n$ fois une épreuve à deux issues (succès : …, de probabilité $p$) de façon identique.`, r`Ces épreuves sont identiques et indépendantes.`, r`La probabilité de succès vaut $p$ à chaque épreuve.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance d'une loi binomiale`, prompt: r`On répète $8$ fois une épreuve à deux issues de probabilité de succès $p=0.25$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Rôle du paramètre n`, prompt: r`Dans la phrase « On répète $n$ fois une épreuve à deux issues », que représente $n$ ?`, type: "qcm", options: [r`la probabilité de succès`, r`le nombre d'épreuves`, r`le nombre de succès`, r`le nombre d'issues`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Phrases du mémo de rédaction`, prompt: r`Quelles phrases font partie du mémo de rédaction pour justifier une loi binomiale ?`, type: "multi", options: [r`On répète $n$ fois une épreuve à deux issues (succès : …, de probabilité $p$).`, r`Ces épreuves sont identiques et indépendantes.`, r`$X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$.`, r`$X$ suit une loi binomiale car son espérance vaut $np$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Espérance d'une loi binomiale`, prompt: r`On répète $10$ fois une épreuve à deux issues de probabilité de succès $p=0.3$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $E(X)$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 2 },
    { title: r`Variance d'une loi binomiale`, prompt: r`On répète $6$ fois une épreuve à deux issues de probabilité de succès $p=0.5$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Reconnaître la loi binomiale`, prompt: r`On répète $12$ fois une épreuve à deux issues de probabilité de succès $p=0.25$, de façon indépendante. Soit $X$ le nombre de succès. Alors :`, type: "qcm", options: [r`$X$ suit $\mathcal{B}(12\,;\,0.75)$`, r`$X$ suit $\mathcal{B}(0.25\,;\,12)$`, r`$X$ suit $\mathcal{B}(12\,;\,0.25)$`, r`$X$ suit $\mathcal{B}(4\,;\,0.25)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Éléments de la rédaction`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans la rédaction, il faut préciser ce qu'est le succès et sa probabilité $p$.`, r`Dans la rédaction, il faut vérifier que les épreuves sont identiques et indépendantes.`, r`Dans la rédaction, il faut définir $X$ comme le nombre de succès.`, r`Il est inutile de définir $X$ si l'on connaît $n$ et $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité d'obtenir zéro succès`, prompt: r`On répète $5$ fois une épreuve à deux issues de probabilité de succès $p=0.4$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $P(X=0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.07776 }, difficulty: 3 },
    { title: r`Probabilité d'obtenir deux succès`, prompt: r`On répète $4$ fois une épreuve à deux issues de probabilité de succès $p=0.5$, de façon indépendante. Soit $X$ le nombre de succès. Que vaut $P(X=2)$ ?`, type: "short", answer: { type: "short", accepted: ["0.375", "3/8"] }, difficulty: 3 },
    { title: r`Probabilité d'obtenir exactement un succès`, prompt: r`On répète $5$ fois une épreuve à deux issues de probabilité de succès $p=0.4$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $P(X=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2592 }, difficulty: 3 },
    { title: r`Probabilité d'obtenir trois succès`, prompt: r`On répète $6$ fois une épreuve à deux issues de probabilité de succès $p=0.5$, de façon indépendante. Soit $X$ le nombre de succès. Que vaut $P(X=3)$ ?`, type: "qcm", options: [r`$\frac18$`, r`$\frac14$`, r`$\frac{5}{32}$`, r`$\frac{5}{16}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Les trois phrases du mémo`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La première phrase du mémo décrit la répétition de $n$ épreuves à deux issues.`, r`La deuxième phrase du mémo affirme que les épreuves sont identiques et indépendantes.`, r`La troisième phrase du mémo conclut que $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$.`, r`Le mémo de rédaction permet de se passer de vérifier les quatre conditions.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité d'obtenir au moins un succès`, prompt: r`On répète $4$ fois une épreuve à deux issues de probabilité de succès $p=0.25$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $P(X\ge1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.68359375 }, difficulty: 4 },
    { title: r`Probabilité d'obtenir exactement un succès`, prompt: r`On répète $3$ fois une épreuve à deux issues de probabilité de succès $p=0.2$, de façon indépendante. Soit $X$ le nombre de succès. Que vaut $P(X=1)$ ?`, type: "short", answer: { type: "short", accepted: ["0.384"] }, difficulty: 4 },
    { title: r`Probabilité d'obtenir zéro succès`, prompt: r`On répète $10$ fois une épreuve à deux issues de probabilité de succès $p=0.1$, de façon indépendante. Soit $X$ le nombre de succès. Que vaut $P(X=0)$ ?`, type: "qcm", options: [r`$0.9^{10}$`, r`$0.1^{10}$`, r`$10\times0.9$`, r`$1-0.9^{10}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Rôle des paramètres dans le mémo`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans le mémo, $n$ est le nombre d'épreuves et $p$ la probabilité de succès à une épreuve.`, r`Dans le mémo, $X$ compte le nombre de succès parmi les $n$ épreuves.`, r`La conclusion du mémo est que $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$.`, r`Dans le mémo, $p$ désigne le nombre de succès.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Probabilité d'obtenir exactement deux succès`, prompt: r`On répète $5$ fois une épreuve à deux issues de probabilité de succès $p=0.2$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2048 }, difficulty: 5 },
    { title: r`Probabilité d'obtenir exactement trois succès`, prompt: r`On répète $4$ fois une épreuve à deux issues de probabilité de succès $p=0.3$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $P(X=3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0756 }, difficulty: 6 },
    { title: r`Probabilité d'obtenir au moins un succès`, prompt: r`On répète $6$ fois une épreuve à deux issues de probabilité de succès $p=0.5$, de façon indépendante. Soit $X$ le nombre de succès. Que vaut $P(X\ge1)$ ?`, type: "short", answer: { type: "short", accepted: ["0.984375", "63/64"] }, difficulty: 6 },
  ],
  "tle-probabilites-p4-s0": [
    { title: r`Définition d'une épreuve de Bernoulli`, prompt: r`Une épreuve de Bernoulli est une épreuve aléatoire qui :`, type: "qcm", options: [r`possède exactement deux issues possibles.`, r`possède trois issues possibles.`, r`a toujours une probabilité de succès égale à $\frac12$.`, r`ne peut jamais échouer.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Probabilité de l'échec connaissant le paramètre`, prompt: r`Une épreuve de Bernoulli a une probabilité de succès $p=0{,}3$. Quelle est la probabilité de l'échec ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Probabilité de l'échec dans une épreuve de Bernoulli`, prompt: r`Dans une épreuve de Bernoulli de paramètre $p$, la probabilité de l'échec vaut-elle $1-p$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés des issues d'une épreuve de Bernoulli`, prompt: r`Soit une épreuve de Bernoulli de paramètre $p\in[0\,;\,1]$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'épreuve possède exactement deux issues.`, r`La probabilité du succès vaut $p$.`, r`La probabilité de l'échec vaut $1-p$.`, r`La probabilité de l'échec vaut $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Échec d'une épreuve de paramètre trois quarts`, prompt: r`Une épreuve de Bernoulli a une probabilité de succès $p=0{,}75$. Quelle est la probabilité de l'échec ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Paramètre d'une épreuve de Bernoulli avec un dé`, prompt: r`On lance un dé équilibré et on regarde si l'on obtient un $6$. Cette expérience est une épreuve de Bernoulli de paramètre :`, type: "qcm", options: [r`$p=\frac56$`, r`$p=\frac16$`, r`$p=6$`, r`$p=\frac12$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Probabilité de tirer une boule rouge`, prompt: r`On tire une boule dans une urne contenant $3$ boules rouges et $7$ boules bleues, indiscernables au toucher. On appelle succès l'événement « la boule tirée est rouge ». Quelle est la probabilité du succès ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Lancer d'une pièce équilibrée`, prompt: r`On lance une pièce équilibrée et on regarde si l'on obtient pile. La probabilité du succès est-elle égale à $\frac12$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Variable aléatoire d'une épreuve de Bernoulli`, prompt: r`Soit $X$ la variable aléatoire égale à $1$ en cas de succès et à $0$ en cas d'échec dans une épreuve de Bernoulli de paramètre $p$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$X$ suit la loi de Bernoulli $\mathcal B(1\,;\,p)$.`, r`$X$ prend ses valeurs dans $\{0\,;\,1\}$.`, r`$P(X=1)=p$.`, r`$P(X=0)=p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Échec d'une pièce truquée`, prompt: r`Une pièce est truquée : la probabilité d'obtenir pile vaut $p=0{,}65$. On lance la pièce une fois et on appelle succès l'obtention de pile. Quelle est la probabilité de l'échec ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 3 },
    { title: r`Paramètre d'une urne avec boules blanches et noires`, prompt: r`Une urne contient $5$ boules blanches et $15$ boules noires, indiscernables au toucher. On tire une boule et on appelle succès « obtenir une boule blanche ». Le paramètre $p$ de cette épreuve de Bernoulli est :`, type: "qcm", options: [r`$\frac34$`, r`$\frac15$`, r`$\frac14$`, r`$\frac45$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Succès connaissant la probabilité de l'échec`, prompt: r`Une épreuve de Bernoulli a une probabilité d'échec égale à $0{,}35$. Quelle est la probabilité de succès ?`, type: "numeric", answer: { type: "numeric", value: 0.65 }, difficulty: 3 },
    { title: r`Reconnaître des situations modélisées par une épreuve de Bernoulli`, prompt: r`Parmi les situations suivantes, lesquelles modélisent une épreuve de Bernoulli ?`, type: "multi", options: [r`Lancer une pièce équilibrée et regarder si l'on obtient pile.`, r`Tirer une boule dans une urne et regarder si elle est rouge.`, r`Prélever une pièce fabriquée et vérifier si elle est conforme.`, r`Lancer un dé équilibré et noter le numéro obtenu.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Épreuve à trois issues et épreuve de Bernoulli`, prompt: r`Une épreuve aléatoire possède trois issues $A$, $B$ et $C$ de probabilités respectives $\frac13$, $\frac13$ et $\frac13$. Peut-elle être une épreuve de Bernoulli ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Échec d'une épreuve de paramètre vingt-sept centièmes`, prompt: r`Dans une épreuve de Bernoulli, la probabilité de succès vaut $p=0{,}27$. Que vaut la probabilité de l'échec $1-p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.73 }, difficulty: 4 },
    { title: r`Probabilité de l'échec d'une variable de Bernoulli`, prompt: r`Soit $X$ la variable aléatoire égale à $1$ en cas de succès et à $0$ en cas d'échec d'une épreuve de Bernoulli de paramètre $p=\frac13$. Quelle est la probabilité $P(X=0)$ ?`, type: "qcm", options: [r`$\frac13$`, r`$0$`, r`$1$`, r`$\frac23$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Probabilité de ne pas tirer un as dans un jeu de cartes`, prompt: r`On tire une carte d'un jeu de $32$ cartes. On appelle succès « obtenir un as ». Sachant que le jeu contient $4$ as, quelle est la probabilité de l'échec ?`, type: "numeric", answer: { type: "numeric", value: 0.875 }, difficulty: 5 },
    { title: r`Loi de Bernoulli de paramètre un quart`, prompt: r`Soit $X$ la variable aléatoire d'une épreuve de Bernoulli de paramètre $p=\frac14$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$X$ prend la valeur $1$ avec la probabilité $\frac14$.`, r`$X$ prend la valeur $0$ avec la probabilité $\frac34$.`, r`$P(X=1)+P(X=0)=1$.`, r`$P(X=1)=\frac34$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Échec d'une épreuve de paramètre un tiers`, prompt: r`Dans une épreuve de Bernoulli de paramètre $p=\frac13$, la probabilité de l'échec est-elle égale à $\frac23$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Situation qui n'est pas une épreuve de Bernoulli`, prompt: r`Parmi les situations suivantes, laquelle ne peut pas être modélisée par une épreuve de Bernoulli ?`, type: "qcm", options: [r`Lancer une pièce et regarder si l'on obtient face.`, r`Tirer une boule et regarder sa couleur parmi rouge, bleue ou verte.`, r`Prélever une ampoule et vérifier si elle fonctionne.`, r`Lancer un dé et regarder si l'on obtient un 6.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-probabilites-p4-s1": [
    { title: r`Définition d'un schéma de Bernoulli`, prompt: r`Un schéma de Bernoulli de paramètres $n$ et $p$ est :`, type: "qcm", options: [r`la répétition de $n$ épreuves de Bernoulli identiques et indépendantes.`, r`la répétition de $n$ épreuves de Bernoulli dont la probabilité de succès change à chaque fois.`, r`la répétition d'une même épreuve jusqu'à l'obtention d'un premier succès.`, r`la répétition de $n$ épreuves de Bernoulli dépendantes les unes des autres.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Probabilité de la suite succès-succès pour deux épreuves`, prompt: r`On répète deux fois une épreuve de Bernoulli de paramètre $p=0{,}5$, de façon indépendante. Quelle est la probabilité d'obtenir la suite succès-succès ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Indépendance des épreuves dans un schéma de Bernoulli`, prompt: r`Dans un schéma de Bernoulli de paramètres $n$ et $p$, les épreuves sont-elles indépendantes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés d'un schéma de Bernoulli`, prompt: r`Soit un schéma de Bernoulli de paramètres $n$ et $p$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les $n$ épreuves sont identiques, avec la même probabilité de succès $p$.`, r`Les $n$ épreuves sont indépendantes les unes des autres.`, r`Une suite précise comportant $k$ succès et $n-k$ échecs a pour probabilité $p^k(1-p)^{n-k}$.`, r`Une suite précise comportant $k$ succès et $n-k$ échecs a pour probabilité $\binom nk p^k(1-p)^{n-k}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité d'une suite précise avec un succès et deux échecs`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=3$ et $p=0{,}2$, quelle est la probabilité d'obtenir la suite succès-échec-échec dans cet ordre ?`, type: "numeric", answer: { type: "numeric", value: 0.128 }, difficulty: 2 },
    { title: r`Suite rouge-rouge-bleu dans une urne avec remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire trois fois de suite une boule en la remettant dans l'urne après chaque tirage. La probabilité d'obtenir la suite rouge-rouge-bleu dans cet ordre est :`, type: "qcm", options: [r`$0{,}027$`, r`$0{,}063$`, r`$0{,}147$`, r`$0{,}343$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Probabilité d'exactement deux succès sur trois épreuves`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=3$ et $p=0{,}5$, quelle est la probabilité d'obtenir exactement deux succès ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Influence de l'ordre sur la probabilité d'une suite précise`, prompt: r`Dans un schéma de Bernoulli, la probabilité d'une suite précise comportant $k$ succès et $n-k$ échecs dépend-elle de l'ordre des succès et des échecs ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Analyse de l'exemple de l'urne avec remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire quatre fois de suite une boule en la remettant dans l'urne. Quelles affirmations sont vraies ?`, type: "multi", options: [r`C'est un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}3$.`, r`La probabilité d'obtenir la suite rouge-rouge-bleu-bleu dans cet ordre vaut $0{,}3^2\times0{,}7^2=0{,}0441$.`, r`La probabilité d'obtenir exactement deux boules rouges vaut $6\times0{,}0441=0{,}2646$.`, r`La probabilité d'obtenir exactement deux boules rouges vaut $0{,}0441$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité d'exactement un succès sur quatre épreuves`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}2$, quelle est la probabilité d'obtenir exactement un succès ?`, type: "numeric", answer: { type: "numeric", value: 0.4096 }, difficulty: 3 },
    { title: r`Probabilité d'exactement deux succès avec p égale zéro virgule trois`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}3$, la probabilité d'obtenir exactement deux succès est :`, type: "qcm", options: [r`$0{,}0081$`, r`$0{,}0441$`, r`$0{,}2646$`, r`$0{,}4116$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Probabilité d'exactement deux succès avec p égale un tiers`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=3$ et $p=\frac13$, quelle est la probabilité d'obtenir exactement deux succès ?`, type: "numeric", answer: { type: "numeric", value: 0.2222222222222222 }, difficulty: 3 },
    { title: r`Décompte des suites et probabilité pour cinq épreuves`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=5$ et $p=0{,}4$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Il existe $\binom52=10$ suites comportant exactement deux succès et trois échecs.`, r`La probabilité d'une suite précise comportant deux succès et trois échecs vaut $0{,}4^2\times0{,}6^3=0{,}03456$.`, r`La probabilité d'obtenir exactement deux succès vaut $10\times0{,}03456=0{,}3456$.`, r`La probabilité d'une suite précise comportant deux succès vaut $\binom52\times0{,}4^2\times0{,}6^3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité d'exactement deux succès sur trois avec p égale un demi`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=3$ et $p=\frac12$, la probabilité d'obtenir exactement deux succès est-elle égale à $\frac38$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Probabilité d'exactement trois succès sur cinq épreuves`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=5$ et $p=0{,}5$, quelle est la probabilité d'obtenir exactement trois succès ?`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 4 },
    { title: r`Probabilité d'aucun succès sur quatre épreuves`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}1$, la probabilité d'obtenir exactement zéro succès est :`, type: "qcm", options: [r`$0{,}0001$`, r`$0{,}0036$`, r`$0{,}2916$`, r`$0{,}6561$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Probabilité d'obtenir au moins un six en quatre lancers`, prompt: r`On lance quatre fois de suite un dé équilibré. Quelle est la probabilité d'obtenir au moins un $6$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5177469135802469 }, difficulty: 5 },
    { title: r`Événement au moins un succès sur quatre lancers de dé`, prompt: r`On lance quatre fois de suite un dé équilibré et on appelle succès l'obtention d'un $6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`C'est un schéma de Bernoulli de paramètres $n=4$ et $p=\frac16$.`, r`La probabilité de n'obtenir aucun $6$ vaut $\left(\frac56\right)^4=\frac{625}{1296}$.`, r`La probabilité d'obtenir au moins un $6$ vaut $1-\left(\frac56\right)^4=\frac{671}{1296}$.`, r`La probabilité d'obtenir au moins un $6$ vaut $\left(\frac56\right)^4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Probabilité d'exactement quatre succès sur six épreuves`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=6$ et $p=\frac12$, la probabilité d'obtenir exactement quatre succès est-elle égale à $\frac{15}{64}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Probabilité d'exactement deux succès sur cinq avec p égale zéro virgule deux`, prompt: r`On répète cinq fois de suite une épreuve de Bernoulli de paramètre $p=0{,}2$, de façon indépendante. La probabilité d'obtenir exactement deux succès est :`, type: "qcm", options: [r`$0{,}0512$`, r`$0{,}2048$`, r`$0{,}32768$`, r`$0{,}4096$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-probabilites-p4-s2": [
    { title: r`Probabilité d'une deuxième boule rouge sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues, indiscernables au toucher. On tire une première boule : elle est rouge. On tire ensuite une deuxième boule sans la remettre. Quelle est la probabilité que la deuxième boule soit rouge ?`, type: "qcm", options: [r`$\frac{3}{10}$`, r`$\frac{2}{9}$`, r`$\frac{1}{3}$`, r`$\frac{7}{9}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deuxième boule rouge dans une urne de quatre rouges et six bleues`, prompt: r`Une urne contient $4$ boules rouges et $6$ boules bleues. On tire une boule rouge, puis une deuxième boule sans remise. Quelle est la probabilité que la deuxième boule soit rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 1 },
    { title: r`Indépendance des tirages sans remise`, prompt: r`Après un tirage sans remise dans une urne, les épreuves sont-elles indépendantes, c'est-à-dire $P(A\cap B)=P(A)\times P(B)$ pour tous événements $A$ et $B$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Pourquoi un tirage sans remise n'est pas un schéma de Bernoulli`, prompt: r`Pourquoi un tirage sans remise dans une urne n'est-il pas un schéma de Bernoulli ? Quelles affirmations sont vraies ?`, type: "multi", options: [r`La probabilité de succès change après chaque tirage.`, r`Les tirages ne sont pas indépendants.`, r`La composition de l'urne est modifiée, donc les épreuves ne sont pas identiques.`, r`Les tirages sont indépendants et ont la même probabilité de succès à chaque étape.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité de deux boules rouges sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire deux boules successivement sans remise. Quelle est la probabilité d'obtenir deux boules rouges ?`, type: "numeric", answer: { type: "numeric", value: 0.06666666666666667 }, difficulty: 2 },
    { title: r`Probabilité réelle d'exactement deux boules rouges sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire $4$ boules simultanément. La probabilité d'obtenir exactement $2$ boules rouges est :`, type: "qcm", options: [r`$0{,}3$`, r`$0{,}2646$`, r`$0{,}0333$`, r`$0{,}0756$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre de tirages simultanés de quatre boules parmi dix`, prompt: r`Une urne contient $10$ boules. Combien y a-t-il de façons différentes de tirer simultanément $4$ boules ?`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 2 },
    { title: r`Comparaison du modèle binomial et du tirage sans remise`, prompt: r`Dans l'urne à $3$ boules rouges et $7$ boules bleues, le modèle binomial $\mathcal B(4\,;\,0{,}3)$ donne-t-il la même probabilité que le tirage sans remise pour obtenir exactement deux boules rouges ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Loi du nombre de boules rouges sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire $4$ boules simultanément et on note $X$ le nombre de boules rouges obtenues. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=2)=\frac{\binom32\binom72}{\binom{10}{4}}=0{,}3$.`, r`$P(X=3)=\frac{\binom33\binom71}{\binom{10}{4}}=\frac{1}{30}$.`, r`Le modèle binomial donnerait $P(X=3)=\binom43(0{,}3)^3(0{,}7)=0{,}0756$.`, r`Le tirage sans remise est un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité d'exactement trois boules rouges sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire $4$ boules simultanément. Quelle est la probabilité d'obtenir exactement $3$ boules rouges ?`, type: "numeric", answer: { type: "numeric", value: 0.03333333333333333 }, difficulty: 3 },
    { title: r`Modèle binomial pour exactement trois succès`, prompt: r`Dans le modèle binomial $\mathcal B(4\,;\,0{,}3)$, la probabilité d'obtenir exactement $3$ succès est :`, type: "qcm", options: [r`$0{,}0081$`, r`$0{,}0333$`, r`$0{,}0756$`, r`$0{,}4116$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Probabilité d'exactement une boule rouge sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire $4$ boules simultanément. Quelle est la probabilité d'obtenir exactement une boule rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Lancers de dé et événement au moins un six`, prompt: r`On lance trois fois de suite un dé équilibré et on appelle succès l'obtention d'un $6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les lancers sont identiques et indépendants : c'est un schéma de Bernoulli de paramètres $n=3$ et $p=\frac16$.`, r`La probabilité de n'obtenir aucun $6$ vaut $\left(\frac56\right)^3=\frac{125}{216}$.`, r`La probabilité d'obtenir au moins un $6$ vaut $1-\left(\frac56\right)^3=\frac{91}{216}$.`, r`La probabilité d'obtenir au moins un $6$ vaut $\left(\frac56\right)^3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Comparaison de la probabilité d'au moins un six avec un demi`, prompt: r`On lance quatre fois de suite un dé équilibré. La probabilité d'obtenir au moins un $6$ est-elle supérieure à $0{,}5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Probabilité de n'obtenir aucun six en quatre lancers`, prompt: r`On lance quatre fois de suite un dé équilibré. Quelle est la probabilité de n'obtenir aucun $6$ ?`, type: "numeric", answer: { type: "numeric", value: 0.48225308641975306 }, difficulty: 4 },
    { title: r`Probabilité d'obtenir quatre boules rouges sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire $4$ boules simultanément. La probabilité d'obtenir exactement $4$ boules rouges est :`, type: "qcm", options: [r`$\frac{1}{30}$`, r`$\frac{1}{210}$`, r`$\frac{3}{10}$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Probabilité de n'obtenir aucune boule rouge sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire $4$ boules simultanément. Quelle est la probabilité de n'obtenir aucune boule rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.16666666666666666 }, difficulty: 5 },
    { title: r`Loi complète du nombre de boules rouges sans remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire $4$ boules simultanément et on note $X$ le nombre de boules rouges. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Il y a $\binom{10}{4}=210$ tirages simultanés possibles.`, r`$P(X=0)=\frac{\binom74}{\binom{10}{4}}=\frac16$.`, r`$P(X=1)=\frac{\binom31\binom73}{\binom{10}{4}}=\frac12$.`, r`$P(X=2)=\frac16$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Modélisation exacte d'un tirage sans remise`, prompt: r`Un tirage sans remise dans une urne de $10$ boules peut-il être modélisé exactement par un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Situation qui n'est pas un schéma de Bernoulli`, prompt: r`Parmi les situations suivantes, laquelle ne peut pas être modélisée par un schéma de Bernoulli ?`, type: "qcm", options: [r`Les lancers successifs d'une pièce équilibrée.`, r`Les tirages successifs avec remise dans une urne.`, r`Les tirages successifs sans remise dans une urne de $10$ boules.`, r`Les quatre lancers d'un dé équilibré.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-probabilites-p4-s3": [
    { title: r`Condition qui n'appartient pas au schéma de Bernoulli`, prompt: r`Parmi les conditions suivantes, laquelle ne fait pas partie des quatre conditions à vérifier pour parler de schéma de Bernoulli ?`, type: "qcm", options: [r`Le nombre $n$ d'épreuves est fixé à l'avance.`, r`Chaque épreuve a exactement deux issues.`, r`Les épreuves sont indépendantes.`, r`Le nombre d'épreuves n'est pas fixé et l'on s'arrête au premier succès.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Nombre de conditions à vérifier pour un schéma de Bernoulli`, prompt: r`Combien de conditions faut-il vérifier pour reconnaître un schéma de Bernoulli de paramètres $n$ et $p$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Constance de la probabilité de succès`, prompt: r`Dans un schéma de Bernoulli, la probabilité de succès $p$ doit-elle être la même à chaque épreuve ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Conditions de base d'un schéma de Bernoulli`, prompt: r`Pour parler de schéma de Bernoulli, quelles conditions faut-il vérifier ?`, type: "multi", options: [r`Le nombre $n$ d'épreuves est fixé à l'avance.`, r`Chaque épreuve a exactement deux issues : succès ou échec.`, r`La probabilité de succès $p$ est la même à chaque épreuve.`, r`Les épreuves sont dépendantes les unes des autres.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Règle des dix fois pour approximer un tirage sans remise`, prompt: r`Pour approcher un tirage sans remise par des tirages indépendants, la taille $N$ de la population doit être au moins combien de fois supérieure à la taille $n$ de l'échantillon ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Condition manquante avec une pièce truquée`, prompt: r`On répète des lancers d'une pièce truquée dont la probabilité d'obtenir pile change à chaque lancer. Quelle condition n'est pas respectée pour parler de schéma de Bernoulli ?`, type: "qcm", options: [r`Le nombre $n$ d'épreuves fixé à l'avance.`, r`L'existence d'exactement deux issues par épreuve.`, r`La constance de la probabilité $p$ de succès à chaque épreuve.`, r`L'indépendance des épreuves.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rapport entre la population et l'échantillon`, prompt: r`Une population compte $N=1500$ individus et on prélève un échantillon de $n=100$ individus. Que vaut le rapport $\frac{N}{n}$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Approximation d'un tirage sans remise pour une grande population`, prompt: r`Peut-on approximer un tirage sans remise par des tirages indépendants lorsque la population est au moins dix fois plus grande que l'échantillon, c'est-à-dire $N\ge10n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Situations modélisables par un schéma de Bernoulli`, prompt: r`Parmi les situations suivantes, lesquelles peuvent être modélisées par un schéma de Bernoulli ?`, type: "multi", options: [r`Les lancers successifs d'un dé équilibré.`, r`Les tirages successifs avec remise dans une urne.`, r`Les tirages successifs sans remise dans une urne de $10$ boules pour $4$ tirages.`, r`Les lancers successifs d'une pièce équilibrée.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Rapport population sur échantillon pour quatre cent quatre-vingts`, prompt: r`Une population compte $N=480$ individus et l'échantillon compte $n=60$ individus. Que vaut le rapport $\frac{N}{n}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Répétition jusqu'au premier succès`, prompt: r`On répète une épreuve de Bernoulli jusqu'à l'obtention d'un premier succès. Pourquoi ne s'agit-il pas d'un schéma de Bernoulli ?`, type: "qcm", options: [r`Le nombre d'épreuves n'est pas fixé à l'avance.`, r`Il n'y a pas exactement deux issues possibles.`, r`Les épreuves ne sont pas indépendantes.`, r`La probabilité de succès change à chaque épreuve.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Taille minimale de population pour un échantillon de trente`, prompt: r`Pour un échantillon de taille $n=30$, quelle taille minimale $N$ de population permet de respecter la condition d'approximation $N\ge10n$ ?`, type: "numeric", answer: { type: "numeric", value: 300 }, difficulty: 3 },
    { title: r`Statut de l'approximation d'un tirage sans remise`, prompt: r`À propos de l'approximation d'un tirage sans remise par des tirages indépendants, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle est possible si la taille de la population est au moins dix fois supérieure à celle de l'échantillon.`, r`Il faut signaler qu'il s'agit d'une approximation.`, r`Un tirage sans remise n'est jamais exactement un schéma de Bernoulli.`, r`Un tirage sans remise est toujours exactement un schéma de Bernoulli.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Approximation pour cinq cents individus et quarante tirages`, prompt: r`Un tirage sans remise est effectué dans une population de $N=500$ individus pour un échantillon de $n=40$ individus. Peut-on l'approximer par des tirages indépendants selon la règle $N\ge10n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Rapport population sur échantillon pour cent vingt`, prompt: r`On prélève sans remise un échantillon de $n=12$ individus dans une population de $N=120$ individus. Que vaut le rapport $\frac{N}{n}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Situation qui est un schéma de Bernoulli`, prompt: r`Parmi les situations suivantes, laquelle est un schéma de Bernoulli ?`, type: "qcm", options: [r`Les tirages successifs sans remise dans une urne.`, r`La répétition d'une épreuve jusqu'à l'obtention d'un premier succès.`, r`Les tirages successifs avec remise dans une urne.`, r`Une épreuve aléatoire possédant trois issues.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Probabilité d'exactement deux boules rouges avec remise`, prompt: r`Une urne contient $3$ boules rouges et $7$ boules bleues. On tire $4$ fois de suite une boule en la remettant dans l'urne. Quelle est la probabilité d'obtenir exactement $2$ boules rouges ?`, type: "numeric", answer: { type: "numeric", value: 0.2646 }, difficulty: 5 },
    { title: r`Contrôle des conditions d'un schéma de Bernoulli`, prompt: r`Pour vérifier qu'une situation est un schéma de Bernoulli de paramètres $n$ et $p$, quelles conditions faut-il contrôler ?`, type: "multi", options: [r`Le nombre $n$ d'épreuves est fixé à l'avance.`, r`Chaque épreuve a exactement deux issues.`, r`Les épreuves sont indépendantes et la probabilité $p$ de succès reste constante.`, r`Le nombre d'épreuves peut varier au cours de l'expérience.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Nombre d'épreuves fixé à l'avance`, prompt: r`Si l'on répète une épreuve de Bernoulli jusqu'au premier succès, le nombre $n$ d'épreuves est-il fixé à l'avance ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Approximation pour quatre cents individus et cinquante tirages`, prompt: r`Un échantillon de $n=50$ individus est prélevé sans remise dans une population de $N=400$ individus. Peut-on approximer ce tirage par des tirages indépendants selon la règle du cours ?`, type: "qcm", options: [r`Oui, car la population est assez grande devant l'échantillon.`, r`Non, car $N<10n$ puisque $400<10\times50=500$.`, r`Oui, car $N\ge n$ puisque $400\ge50$.`, r`Non, car un échantillon ne peut jamais dépasser $10$ individus.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-probabilites-p5-s0": [
    { title: r`Valeurs prises par une variable binomiale`, prompt: r`Dans un schéma de Bernoulli comportant $n$ épreuves, $X$ désigne le nombre de succès obtenus. Quelles valeurs $X$ peut-elle prendre ?`, type: "qcm", options: [r`$\{1\,;\,2\,;\,\dots\,;\,n\}$`, r`$\{0\,;\,1\,;\,\dots\,;\,n\}$`, r`$\{0\,;\,1\,;\,\dots\,;\,n-1\}$`, r`$\{p\,;\,2p\,;\,\dots\,;\,np\}$ car les valeurs de $X$ sont proportionnelles à la probabilité de succès $p$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de valeurs possibles de $X$`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=12$ et $p=0{,}3$, on note $X$ le nombre de succès. Combien de valeurs distinctes la variable aléatoire $X$ peut-elle prendre ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Valeur nulle du nombre de succès`, prompt: r`Dans un schéma de Bernoulli, $X$ désigne le nombre de succès obtenus au cours des $n$ épreuves. La variable $X$ peut-elle prendre la valeur $0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Situations modélisées par un schéma de Bernoulli`, prompt: r`Parmi les situations suivantes, lesquelles définissent un schéma de Bernoulli ?`, type: "multi", options: [r`On lance $10$ fois une pièce équilibrée, de façon indépendante, et on compte les « pile »`, r`On tire $5$ boules successivement avec remise dans une urne et on compte les boules rouges`, r`On tire $5$ boules successivement sans remise dans une urne et on compte les boules rouges`, r`On lance $6$ fois un dé équilibré, de façon indépendante, et on compte les « six »`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Valeur maximale d'une variable binomiale`, prompt: r`On note $X$ le nombre de succès dans un schéma de Bernoulli de paramètres $n=8$ et $p=0{,}25$, donc $X\sim\mathcal B(8\,;\,0{,}25)$. Quelle est la valeur maximale que peut prendre $X$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Loi suivie par un nombre de bonnes réponses`, prompt: r`Un QCM comporte $5$ questions. Pour chacune, il y a $4$ réponses possibles dont une seule est correcte. Un élève répond au hasard, indépendamment à chaque question. Le nombre $X$ de bonnes réponses suit :`, type: "qcm", options: [r`$\mathcal B(5\,;\,0{,}25)$`, r`$\mathcal B(5\,;\,0{,}2)$`, r`$\mathcal B(4\,;\,0{,}25)$`, r`$\mathcal B(5\,;\,0{,}25)$ mais avec $n=20$ car il y a $20$ réponses possibles au total`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Probabilité de succès d'un tirage avec remise`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire avec remise $10$ fois de suite une boule, et on note $X$ le nombre de boules rouges obtenues. Que vaut le paramètre $p$ de la loi binomiale suivie par $X$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 2 },
    { title: r`Tirage sans remise et loi binomiale`, prompt: r`On tire $4$ cartes sans remise d'un jeu de $32$ cartes et on compte les rois obtenus. Le nombre de rois tirés suit-il une loi binomiale ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Conditions d'un schéma de Bernoulli`, prompt: r`Pour qu'une variable aléatoire $X$ égale au nombre de succès suive une loi binomiale $\mathcal B(n\,;\,p)$, quelles conditions doivent être réunies ?`, type: "multi", options: [r`L'expérience consiste en $n$ épreuves identiques`, r`Chaque épreuve a deux issues possibles, appelées succès et échec`, r`Les $n$ épreuves sont indépendantes les unes des autres`, r`La probabilité de succès change à chaque épreuve`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paramètre $n$ déduit du nombre de valeurs`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ une variable aléatoire prenant exactement $10$ valeurs distinctes. Que vaut $n$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Taille de l'échantillon déduite du nombre de valeurs`, prompt: r`On tire avec remise $n$ boules d'une urne contenant $7$ boules blanches et $3$ boules noires. On note $X$ le nombre de boules blanches tirées. La variable $X$ prend exactement $21$ valeurs distinctes. Que vaut $n$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Situation qui ne relève pas d'une loi binomiale`, prompt: r`Parmi les variables aléatoires suivantes, laquelle ne suit pas une loi binomiale ?`, type: "qcm", options: [r`Le nombre de « pile » obtenus en $20$ lancers indépendants d'une pièce équilibrée`, r`Le nombre de boules rouges obtenues en $5$ tirages avec remise dans une urne contenant $40\,\%$ de boules rouges`, r`Le nombre de rois obtenus en tirant $3$ cartes sans remise dans un jeu de $32$ cartes`, r`Le nombre de succès obtenus en répétant $12$ fois, de manière indépendante, une même épreuve ayant deux issues de probabilités $0{,}4$ et $0{,}6$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Cas particulier $p=0$`, prompt: r`Un schéma de Bernoulli comporte $n$ épreuves de paramètre $p=0$. La variable aléatoire $X$ égale au nombre de succès suit-elle encore une loi binomiale $\mathcal B(n\,;\,0)$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de la loi $\mathcal B(6\,;\,0{,}3)$`, prompt: r`Soit $X$ le nombre de succès dans un schéma de Bernoulli de paramètres $n=6$ et $p=0{,}3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$X$ prend ses valeurs dans $\{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$`, r`La loi de $X$ est notée $\mathcal B(6\,;\,0{,}3)$`, r`$P(X=7)=0$`, r`$X$ peut prendre la valeur $-1$ lorsque aucun succès n'est obtenu`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des paramètres d'une loi binomiale`, prompt: r`Dans une population, $12\,\%$ des individus présentent un caractère donné. On prélève au hasard $30$ individus de façon indépendante et on note $X$ le nombre d'individus présentant ce caractère. Que vaut $n+p$, où $n$ et $p$ sont les paramètres de la loi binomiale suivie par $X$ ?`, type: "numeric", answer: { type: "numeric", value: 30.12 }, difficulty: 4 },
    { title: r`Tirage sans remise et indépendance`, prompt: r`On tire successivement $5$ cartes sans remise d'un jeu de $32$ cartes et on note $X$ le nombre de cœurs obtenus. Pourquoi $X$ ne suit-il pas une loi binomiale ?`, type: "qcm", options: [r`Parce que chaque tirage n'a que deux issues`, r`Parce que la probabilité d'obtenir un cœur change d'un tirage à l'autre, les tirages n'étant pas indépendants`, r`Parce que $X$ peut dépasser $5$`, r`Parce qu'une loi binomiale exige que le nombre de tirages soit égal au nombre total de cartes du jeu, soit ici $32$, ce qui n'est pas le cas`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre de valeurs d'une loi binomiale`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$. Laquelle des affirmations suivantes est toujours vraie ?`, type: "qcm", options: [r`$X$ peut prendre exactement $n$ valeurs distinctes`, r`$X$ peut prendre exactement $n+1$ valeurs distinctes : $0,1,\dots,n$`, r`$X$ prend ses valeurs dans $[p\,;\,np]$`, r`$X$ ne suit une loi binomiale que si $p=\frac12$, car la formule des probabilités n'est simple que dans ce cas`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Cas particulier $p=1$`, prompt: r`Un schéma de Bernoulli de paramètres $n$ et $p$ vérifie $n\ge 1$ et $0\le p\le 1$. Si $p=1$, la variable $X$ égale au nombre de succès peut-elle prendre une valeur différente de $n$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Situations modélisables par une loi binomiale`, prompt: r`Parmi les situations suivantes, lesquelles peuvent être modélisées par une loi binomiale ?`, type: "multi", options: [r`On lance $8$ fois un dé équilibré, de façon indépendante, et on compte les résultats supérieurs ou égaux à $5$`, r`On tire $6$ boules avec remise d'une urne contenant $30\,\%$ de boules noires et on compte les boules noires`, r`On interroge $10$ personnes choisies indépendamment dans une grande population où $25\,\%$ des personnes sont favorables à un projet, et on compte les personnes favorables`, r`On tire $4$ boules sans remise d'une urne contenant $5$ boules noires et $5$ boules blanches et on compte les boules noires`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Produit $n\times p$ pour une loi binomiale`, prompt: r`Un sac contient $4$ jetons rouges et $6$ jetons bleus. On effectue $n$ tirages avec remise, de façon indépendante, et on note $X$ le nombre de jetons rouges obtenus. La variable $X$ prend exactement $13$ valeurs distinctes. Que vaut $n\times p$, où $p$ est la probabilité d'obtenir un jeton rouge ?`, type: "numeric", answer: { type: "numeric", value: 4.8 }, difficulty: 6 },
  ],
  "tle-probabilites-p5-s1": [
    { title: r`Formule de la loi binomiale`, prompt: r`Si $X\sim\mathcal B(n\,;\,p)$ et si $k$ est un entier tel que $0\le k\le n$, alors :`, type: "qcm", options: [r`$P(X=k)=\binom nk p^{n-k}(1-p)^k$`, r`$P(X=k)=\binom nk p^k(1-p)^{n-k}$`, r`$P(X=k)=\binom nk p^k$`, r`$P(X=k)=p^k(1-p)^{n-k}$, car le coefficient binomial ne sert qu'à compter les issues possibles et n'intervient pas dans la probabilité`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité d'exactement deux succès`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}3)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2646 }, difficulty: 1 },
    { title: r`Vérifier une probabilité ponctuelle`, prompt: r`Soit $X\sim\mathcal B(3\,;\,0{,}4)$. A-t-on $P(X=1)=0{,}432$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Cas des valeurs extrêmes de la loi binomiale`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$. Quelles égalités sont vraies pour tout entier $n\ge 1$ et tout réel $p$ de $[0\,;\,1]$ ?`, type: "multi", options: [r`$P(X=k)=\binom nk p^k(1-p)^{n-k}$ pour tout entier $k$ tel que $0\le k\le n$`, r`$P(X=0)=(1-p)^n$`, r`$P(X=n)=p^n$`, r`$P(X=k)=\binom nk p^k(1-p)^k$ pour tout entier $k$ tel que $0\le k\le n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Coefficient binomial dans une probabilité`, prompt: r`Dans le calcul de $P(X=2)$ pour $X\sim\mathcal B(5\,;\,0{,}4)$, quel coefficient binomial intervient devant $p^2(1-p)^3$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Probabilité d'un seul succès`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}2)$. Que vaut $P(X=1)$ ?`, type: "qcm", options: [r`$0{,}1024$`, r`$0{,}4096$`, r`$0{,}0256$`, r`$0{,}8$, car la probabilité d'obtenir exactement un succès se confond avec la probabilité d'un échec à l'épreuve suivante dans un schéma à quatre épreuves`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Trois succès sur quatre épreuves`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}6)$. Que vaut $P(X=3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3456 }, difficulty: 2 },
    { title: r`Oubli du coefficient binomial`, prompt: r`Soit $X\sim\mathcal B(3\,;\,0{,}3)$. A-t-on $P(X=2)=0{,}063$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Calculs de probabilités pour $\mathcal B(4\,;\,0{,}3)$`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}3)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=0)=0{,}2401$`, r`$P(X=4)=0{,}0081$`, r`$P(X=2)=0{,}2646$`, r`$P(X=1)=0{,}1029$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Deux succès sur cinq épreuves`, prompt: r`Soit $X\sim\mathcal B(5\,;\,0{,}6)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2304 }, difficulty: 3 },
    { title: r`Quatre succès sur six épreuves`, prompt: r`Soit $X\sim\mathcal B(6\,;\,0{,}3)$. Que vaut $P(X=4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.059535 }, difficulty: 3 },
    { title: r`Trois succès sur cinq épreuves`, prompt: r`Soit $X\sim\mathcal B(5\,;\,0{,}4)$. Que vaut $P(X=3)$ ?`, type: "qcm", options: [r`$0{,}02304$`, r`$0{,}064$`, r`$0{,}2304$`, r`$0{,}3456$, car on peut échanger les rôles de $p$ et de $1-p$ dans la formule sans en changer la valeur`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Comparaison de deux probabilités`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}6)$. A-t-on $P(X=2)=P(X=1)$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Calculs de probabilités pour $\mathcal B(5\,;\,0{,}6)$`, prompt: r`Soit $X\sim\mathcal B(5\,;\,0{,}6)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=0)=0{,}01024$`, r`$P(X=5)=0{,}07776$`, r`$P(X=4)=0{,}2592$`, r`$P(X=2)=0{,}03456$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Bonnes réponses à un QCM de cinq questions`, prompt: r`Un QCM comporte $5$ questions. Pour chacune, il y a $4$ réponses possibles dont une seule est correcte ; un élève répond au hasard, indépendamment à chaque question, avec une probabilité de succès $p=\frac14$. Quelle est la probabilité qu'il obtienne exactement $2$ bonnes réponses ?`, type: "numeric", answer: { type: "numeric", value: 0.263671875 }, difficulty: 4 },
    { title: r`Exactement deux bonnes réponses sur six`, prompt: r`Un élève répond au hasard à $6$ questions d'un QCM comportant chacune $5$ réponses possibles dont une seule est correcte, de façon indépendante, avec une probabilité de succès $p=\frac15$. Quelle est la probabilité qu'il obtienne exactement $2$ bonnes réponses ?`, type: "qcm", options: [r`$0{,}01536$ en échangeant les rôles de $p$ et de $1-p$ dans la formule, car la loi binomiale resterait inchangée si l'on remplaçait $p$ par $1-p$`, r`$0{,}016384$`, r`$0{,}393216$`, r`$0{,}24576$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Paramètres qui déterminent une loi binomiale`, prompt: r`La loi de probabilité d'une variable aléatoire $X\sim\mathcal B(n\,;\,p)$ est entièrement déterminée par :`, type: "qcm", options: [r`la donnée de $n$ et de $p$`, r`la seule donnée de $n$`, r`la seule donnée de $p$`, r`la seule donnée de l'espérance $np$, car deux schémas de Bernoulli ayant la même espérance ont nécessairement la même loi binomiale`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Probabilité de trois succès sur quatre`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}2)$. A-t-on $P(X=3)=0{,}0256$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Calculs de probabilités pour $\mathcal B(5\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal B(5\,;\,0{,}2)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=0)=0{,}32768$`, r`$P(X=1)=0{,}4096$`, r`$P(X=2)=0{,}2048$`, r`$P(X=3)=0{,}02048$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver le paramètre à partir de $P(X=0)$`, prompt: r`Soit $X\sim\mathcal B(3\,;\,p)$ avec $0<p<1$. On sait que $P(X=0)=0{,}343$. Que vaut $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 6 },
  ],
  "tle-probabilites-p5-s2": [
    { title: r`Formule lorsque $p=\frac12$`, prompt: r`Si $X\sim\mathcal B\left(n\,;\,\frac12\right)$ et si $k$ est un entier tel que $0\le k\le n$, alors :`, type: "qcm", options: [r`$P(X=k)=\frac{\binom nk}{n^2}$`, r`$P(X=k)=\frac{\binom nk}{2^n}$`, r`$P(X=k)=\frac{1}{2^n}$`, r`$P(X=k)=\binom nk\times\frac12$, car chaque issue a pour probabilité $\frac12$ et le coefficient binomial suffit à décrire les $n$ épreuves indépendantes`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité d'un succès pour $n=3$`, prompt: r`Soit $X\sim\mathcal B\left(3\,;\,\frac12\right)$. Que vaut $P(X=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 1 },
    { title: r`Vérifier une probabilité pour $n=4$`, prompt: r`Soit $X\sim\mathcal B\left(4\,;\,\frac12\right)$. A-t-on $P(X=2)=\frac38$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de la loi $\mathcal B\left(4\,;\,\frac12\right)$`, prompt: r`Soit $X\sim\mathcal B\left(4\,;\,\frac12\right)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=0)=\frac{1}{16}$`, r`$P(X=4)=\frac{1}{16}$`, r`$P(X=1)=\frac14$`, r`$P(X=3)=\frac{1}{16}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité du maximum pour $n=5$`, prompt: r`Soit $X\sim\mathcal B\left(5\,;\,\frac12\right)$. Que vaut $P(X=5)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.03125 }, difficulty: 2 },
    { title: r`Probabilité de deux succès sur quatre`, prompt: r`Soit $X\sim\mathcal B\left(4\,;\,\frac12\right)$. Que vaut $P(X=2)$ ?`, type: "qcm", options: [r`$\frac38$`, r`$\frac{1}{16}$`, r`$\frac34$`, r`$\frac{6}{8}$, car il y a $6$ issues favorables sur $8$ issues possibles dans ce schéma de Bernoulli`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Probabilité de deux succès sur cinq`, prompt: r`Soit $X\sim\mathcal B\left(5\,;\,\frac12\right)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 2 },
    { title: r`Symétrie de la loi binomiale équilibrée`, prompt: r`Soit $X\sim\mathcal B\left(6\,;\,\frac12\right)$. A-t-on $P(X=2)=P(X=4)$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la loi $\mathcal B\left(5\,;\,\frac12\right)$`, prompt: r`Soit $X\sim\mathcal B\left(5\,;\,\frac12\right)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=0)=\frac{1}{32}$`, r`$P(X=5)=\frac{1}{32}$`, r`$P(X=2)=\frac{5}{16}$`, r`$P(X=1)=\frac{1}{32}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité de deux succès sur six`, prompt: r`Soit $X\sim\mathcal B\left(6\,;\,\frac12\right)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.234375 }, difficulty: 3 },
    { title: r`Probabilité de six succès sur huit`, prompt: r`Soit $X\sim\mathcal B\left(8\,;\,\frac12\right)$. Que vaut $P(X=6)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.109375 }, difficulty: 3 },
    { title: r`Probabilité de cinq succès sur six`, prompt: r`Soit $X\sim\mathcal B\left(6\,;\,\frac12\right)$. Que vaut $P(X=5)$ ?`, type: "qcm", options: [r`$\frac{1}{64}$`, r`$\frac{3}{16}$`, r`$\frac{3}{32}$`, r`$\frac12$, car la loi est symétrique autour de $\frac n2$ et la probabilité devrait être partagée également entre les deux côtés du tableau`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Symétrie autour de $\frac n2$`, prompt: r`Soit $X\sim\mathcal B\left(10\,;\,\frac12\right)$. A-t-on $P(X=7)=P(X=4)$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Symétrie dans la loi $\mathcal B\left(8\,;\,\frac12\right)$`, prompt: r`Soit $X\sim\mathcal B\left(8\,;\,\frac12\right)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=4)=\frac{35}{128}$`, r`$P(X=3)=P(X=5)$`, r`$P(X=0)=P(X=8)$`, r`$P(X=1)=P(X=2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité de sept succès sur neuf`, prompt: r`Soit $X\sim\mathcal B\left(9\,;\,\frac12\right)$. Que vaut $P(X=7)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0703125 }, difficulty: 4 },
    { title: r`Sept bonnes réponses sur dix questions`, prompt: r`Un élève répond au hasard à $10$ questions d'un QCM comportant chacune $2$ réponses possibles dont une seule est correcte, de façon indépendante, avec une probabilité de succès $\frac12$. Quelle est la probabilité qu'il obtienne exactement $7$ bonnes réponses ?`, type: "qcm", options: [r`$\frac{1}{1024}$, car il n'y a qu'une seule façon d'obtenir sept bonnes réponses parmi dix questions, les trois autres réponses étant nécessairement fausses`, r`$\frac{120}{512}$`, r`$\frac{15}{64}$`, r`$\frac{15}{128}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Centre de symétrie de la loi binomiale équilibrée`, prompt: r`Soit $X\sim\mathcal B\left(n\,;\,\frac12\right)$. La loi de probabilité de $X$ est symétrique autour de :`, type: "qcm", options: [r`$n$`, r`$\frac n2$`, r`$\frac12$`, r`$\frac{n+1}{2}$, car il y a $n+1$ valeurs possibles et que la valeur centrale du tableau est la moyenne des indices extrêmes`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Vérifier une probabilité pour $n=6$`, prompt: r`Soit $X\sim\mathcal B\left(6\,;\,\frac12\right)$. A-t-on $P(X=5)=\frac{1}{32}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Propriétés de la loi $\mathcal B\left(10\,;\,\frac12\right)$`, prompt: r`Soit $X\sim\mathcal B\left(10\,;\,\frac12\right)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=7)=P(X=3)$`, r`$P(X=7)=\frac{15}{128}$`, r`$P(X=5)=\frac{63}{256}$`, r`$P(X=2)=\frac{15}{128}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Probabilité d'au moins six succès sur huit`, prompt: r`Soit $X\sim\mathcal B\left(8\,;\,\frac12\right)$. Que vaut $P(X\ge 6)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.14453125 }, difficulty: 6 },
  ],
  "tle-probabilites-p5-s3": [
    { title: r`Calcul de $P(X\ge a)$ par le complémentaire`, prompt: r`Si $X\sim\mathcal B(n\,;\,p)$ et si $a$ est un entier tel que $0\le a\le n$, alors $P(X\ge a)$ est égal à :`, type: "qcm", options: [r`$1-P(X\le a)$`, r`$1-P(X\le a-1)$`, r`$P(X\le a-1)$`, r`$1-P(X=a)$, car il suffit de retirer du total la seule valeur $a$ pour obtenir la probabilité d'obtenir au moins $a$ succès dans le schéma de Bernoulli`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité d'au moins un succès`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}3)$. Que vaut $P(X\ge 1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7599 }, difficulty: 1 },
    { title: r`Formule du complémentaire pour au moins un succès`, prompt: r`Soit $X\sim\mathcal B(3\,;\,0{,}4)$. A-t-on $P(X\ge 1)=1-0{,}6^3$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Formules des événements usuels`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ et deux entiers $a$ et $b$ tels que $0\le a\le b\le n$. Quelles formules sont vraies ?`, type: "multi", options: [r`$P(X\ge 1)=1-(1-p)^n$`, r`$P(X\ge a)=1-P(X\le a-1)$`, r`$P(a\le X\le b)=P(X\le b)-P(X\le a-1)$`, r`$P(a\le X\le b)=P(X\le b)-P(X\le a)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Tous les succès dans une série d'épreuves`, prompt: r`Un tireur réussit une épreuve avec la probabilité $0{,}8$. On répète $5$ fois cette épreuve de façon indépendante et on note $X$ le nombre de réussites. Que vaut $P(X=5)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.32768 }, difficulty: 2 },
    { title: r`Exactement deux bonnes réponses à un QCM`, prompt: r`Un QCM comporte $4$ questions. Pour chacune, il y a $5$ réponses possibles dont une seule est correcte ; un élève répond au hasard, indépendamment à chaque question, avec une probabilité de succès $p=\frac15$. Quelle est la probabilité qu'il obtienne exactement $2$ bonnes réponses ?`, type: "qcm", options: [r`$0{,}1536$`, r`$0{,}04$`, r`$0{,}32$`, r`$0{,}0256$, car il suffit de multiplier la probabilité de deux bonnes réponses par celle de deux mauvaises réponses, sans tenir compte de la position des bonnes réponses dans le questionnaire`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Probabilité d'au plus deux succès`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}4)$. Que vaut $P(X\le 2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8208 }, difficulty: 2 },
    { title: r`Probabilité d'au moins un succès sur six épreuves`, prompt: r`Soit $X\sim\mathcal B(6\,;\,0{,}3)$. A-t-on $P(X\ge 1)=1-0{,}7^6$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Événements usuels pour $\mathcal B(4\,;\,0{,}25)$`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}25)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=0)=0{,}31640625$`, r`$P(X\ge 1)=0{,}68359375$`, r`$P(X=1)=0{,}421875$`, r`$P(X\ge 2)=0{,}73828125$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité d'au moins cinq succès sur six`, prompt: r`Soit $X\sim\mathcal B(6\,;\,0{,}4)$. Que vaut $P(X\ge 5)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.04096 }, difficulty: 3 },
    { title: r`Probabilité d'au moins sept succès sur huit`, prompt: r`Soit $X\sim\mathcal B(8\,;\,0{,}7)$. Que vaut $P(X\ge 7)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25529833 }, difficulty: 3 },
    { title: r`Probabilité d'au plus un succès`, prompt: r`Soit $X\sim\mathcal B(5\,;\,0{,}6)$. Que vaut $P(X\le 1)$ ?`, type: "qcm", options: [r`$0{,}01024$`, r`$0{,}0768$`, r`$0{,}08704$`, r`$0{,}91296$, car il faut retirer à $1$ la probabilité d'obtenir au plus un succès pour trouver celle d'en obtenir au moins un, ce qui donne directement la probabilité demandée`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Confusion entre $P(X\ge 3)$ et son complémentaire`, prompt: r`Soit $X\sim\mathcal B(5\,;\,0{,}4)$. A-t-on $P(X\ge 3)=0{,}68256$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Événements usuels pour $\mathcal B(6\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal B(6\,;\,0{,}2)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X\ge 1)=0{,}737856$`, r`$P(X\le 2)=0{,}90112$`, r`$P(X\ge 3)=0{,}09888$`, r`$P(X\ge 2)=0{,}09888$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Au moins trois réussites sur quatre lancers`, prompt: r`Un basketteur réussit un lancer franc avec la probabilité $0{,}75$. Sur $4$ lancers identiques et indépendants, on note $X$ le nombre de réussites. Que vaut $P(X\ge 3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.73828125 }, difficulty: 4 },
    { title: r`Au moins un six en six lancers`, prompt: r`On lance un dé équilibré $6$ fois de suite, de façon indépendante, et on note $X$ le nombre de fois où l'on obtient un six. Quelle est la probabilité d'obtenir au moins une fois un six ?`, type: "qcm", options: [r`$\left(\frac56\right)^6$, car la probabilité de n'obtenir aucun six est $\left(\frac56\right)^6$ et c'est aussi celle d'en obtenir au moins un puisque les issues sont symétriques`, r`$\frac16$`, r`$1-\frac56$`, r`$1-\left(\frac56\right)^6$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Formule de la probabilité d'au moins un succès`, prompt: r`Pour $X\sim\mathcal B(n\,;\,p)$, la probabilité d'obtenir au moins un succès se calcule le plus simplement par :`, type: "qcm", options: [r`$1-p^n$`, r`$1-(1-p)^n$`, r`$(1-p)^n$`, r`$1-\binom n1 p(1-p)^{n-1}$, car il suffit de retirer du total la probabilité d'exactement un succès, le total valant $1$ dans toute loi de probabilité`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Confusion entre $P(X\ge 2)$ et $P(X\le 1)$`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}3)$. A-t-on $P(X\ge 2)=0{,}6517$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Événements usuels pour $\mathcal B(4\,;\,0{,}8)$`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}8)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=4)=0{,}4096$`, r`$P(X\ge 1)=0{,}9984$`, r`$P(X\ge 3)=0{,}8192$`, r`$P(X\ge 2)=0{,}8192$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Au moins une boule rouge en quatre tirages`, prompt: r`Une urne contient $3$ boules rouges et $5$ boules bleues. On effectue $4$ tirages avec remise, de façon indépendante, et on note $X$ le nombre de boules rouges obtenues. Quelle est la probabilité d'obtenir au moins une boule rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.847412109375 }, difficulty: 6 },
  ],
  "tle-probabilites-p6-s0": [
    { title: r`Espérance d'une loi binomiale`, prompt: r`Soit $X\sim\mathcal B(20\,;\,0,3)$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Formule de l'espérance`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(n\,;\,p)$, alors $E(X)=np$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X\sim\mathcal B(10\,;\,0,4)$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$2,4$`, r`$4$`, r`$0,24$`, r`$0,6$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Variance avec $p=0,2$`, prompt: r`Soit $X\sim\mathcal B(50\,;\,0,2)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Formule de l'écart type`, prompt: r`Si $X\sim\mathcal B(n\,;\,p)$, laquelle des expressions donne l'écart type $\sigma(X)$ ?`, type: "qcm", options: [r`$np(1-p)$`, r`$\sqrt{np(1-p)}$`, r`$np$`, r`$p(1-p)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Espérance avec $p=0,45$`, prompt: r`Soit $X\sim\mathcal B(200\,;\,0,45)$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 90 }, difficulty: 2 },
    { title: r`Vérifier une variance`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(12\,;\,0,25)$, alors $V(X)=2,25$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Écart type avec $p=0,5$`, prompt: r`Soit $X\sim\mathcal B(30\,;\,0,5)$. Que vaut $\sigma(X)$ ?`, type: "qcm", options: [r`$7,5$`, r`$15$`, r`$\sqrt{7,5}$`, r`$\sqrt{15}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance avec $p=0,16$`, prompt: r`Soit $X\sim\mathcal B(100\,;\,0,16)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 13.44 }, difficulty: 3 },
    { title: r`Espérance, variance et écart type`, prompt: r`Parmi les affirmations suivantes sur une loi binomiale $X\sim\mathcal B(n\,;\,p)$, lesquelles sont vraies ?`, type: "multi", options: [r`$V(X)=np(1-p)$.`, r`$\sigma(X)=np(1-p)$.`, r`Si $X\sim\mathcal B(10\,;\,0,5)$, alors $E(X)=5$.`, r`Si $X\sim\mathcal B(10\,;\,0,5)$, alors $V(X)=2,5$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Espérance avec une probabilité rationnelle`, prompt: r`Soit $X\sim\mathcal B(60\,;\,\frac{1}{3})$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Variance strictement positive`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(n\,;\,p)$, alors $V(X)=np(1-p)$ est toujours strictement positive.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Espérance et écart type`, prompt: r`Soit $X\sim\mathcal B(40\,;\,0,3)$. Quelle couple $(E(X)\,;\,\sigma(X))$ est correct ?`, type: "qcm", options: [r`$(0,12\,;\,\sqrt{8,4})$`, r`$(12\,;\,8,4)$`, r`$(12\,;\,\sqrt{12})$`, r`$(12\,;\,\sqrt{8,4})$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Variance avec $p=0,35$`, prompt: r`Soit $X\sim\mathcal B(100\,;\,0,35)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 22.75 }, difficulty: 4 },
    { title: r`Lois binomiales de variance $6$`, prompt: r`Parmi les variables aléatoires suivantes, lesquelles ont pour variance $6$ ?`, type: "multi", options: [r`$X\sim\mathcal B(12\,;\,0,5)$`, r`$X\sim\mathcal B(24\,;\,0,5)$`, r`$X\sim\mathcal B(10\,;\,0,6)$`, r`$X\sim\mathcal B(25\,;\,0,4)$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Variance avec $p=0,65$`, prompt: r`Soit $X\sim\mathcal B(80\,;\,0,65)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 18.2 }, difficulty: 4 },
    { title: r`Majoration de la variance`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(n\,;\,p)$, alors $V(X)\le \frac{n}{4}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Maximum de la variance`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ avec $n$ fixé. Pour quelle valeur de $p$ la variance $V(X)=np(1-p)$ est-elle maximale ?`, type: "qcm", options: [r`$p=0$`, r`$p=\frac{1}{4}$`, r`$p=\frac{1}{2}$`, r`$p=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Propriétés de $E(X)$, $V(X)$ et $\sigma(X)$`, prompt: r`Parmi les affirmations suivantes sur $X\sim\mathcal B(n\,;\,p)$, lesquelles sont vraies ?`, type: "multi", options: [r`$E(X)=np$.`, r`$V(X)=np(1-p)$.`, r`$\sigma(X)=np(1-p)$.`, r`$V(X)=0$ si $p=0$ ou $p=1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Retrouver $p$ à partir de $E(X)$ et $V(X)$`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ telle que $E(X)=12$ et $V(X)=3$. Que vaut $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 6 },
  ],
  "tle-probabilites-p6-s1": [
    { title: r`Nombre moyen de succès`, prompt: r`Soit $X\sim\mathcal B(80\,;\,0,2)$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Interpréter l'espérance`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(n\,;\,p)$, alors $E(X)=np$ représente le nombre moyen de succès.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Écart type de $\mathcal B(200\,;\,0,3)$`, prompt: r`Soit $X\sim\mathcal B(200\,;\,0,3)$. Que vaut $\sigma(X)$ ?`, type: "qcm", options: [r`$60$`, r`$42$`, r`$\sqrt{42}$`, r`$\sqrt{60}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Variance de $\mathcal B(400\,;\,0,5)$`, prompt: r`Soit $X\sim\mathcal B(400\,;\,0,5)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 1 },
    { title: r`Rôle de l'écart type`, prompt: r`Pour $X\sim\mathcal B(n\,;\,p)$, à quoi sert principalement l'écart type $\sigma(X)=\sqrt{np(1-p)}$ ?`, type: "qcm", options: [r`Il donne un ordre de grandeur de l'écart entre $X$ et son espérance $np$.`, r`Il est égal au nombre moyen de succès.`, r`Il mesure la probabilité d'obtenir exactement $np$ succès.`, r`Il est toujours égal à $\frac{n}{4}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance de $\mathcal B(50\,;\,0,2)$`, prompt: r`Soit $X\sim\mathcal B(50\,;\,0,2)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Dispersion maximale`, prompt: r`Vrai ou faux : pour $X\sim\mathcal B(n\,;\,p)$ avec $n$ fixé, la dispersion est maximale lorsque $p=\frac12$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Espérance d'une transformation affine`, prompt: r`Soit $X\sim\mathcal B(20\,;\,0,4)$ et $Y=3X-2$. Que vaut $E(Y)$ ?`, type: "qcm", options: [r`$24$`, r`$18$`, r`$20$`, r`$22$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Variance d'une transformation affine`, prompt: r`Soit $X\sim\mathcal B(20\,;\,0,4)$ et $Y=3X-2$. Que vaut $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 43.2 }, difficulty: 3 },
    { title: r`Effet d'une transformation affine`, prompt: r`Soit $X\sim\mathcal B(20\,;\,0,4)$ et $Y=3X-2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$E(Y)=3E(X)-2$.`, r`$V(Y)=3V(X)$.`, r`$\sigma(Y)=3\sigma(X)$.`, r`$E(Y)=3E(X)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Variance de la fréquence`, prompt: r`Soit $X\sim\mathcal B(100\,;\,0,3)$ et $F=\frac{X}{100}$. Que vaut $V(F)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0021 }, difficulty: 3 },
    { title: r`Variance de la fréquence empirique`, prompt: r`Vrai ou faux : si $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors $V(F_n)=\frac{p(1-p)}{n}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Interpréter $\mathcal B(50\,;\,0,2)$`, prompt: r`Soit $X\sim\mathcal B(50\,;\,0,2)$. Quelle interprétation de $E(X)$ et de $\sigma(X)$ est correcte ?`, type: "qcm", options: [r`En moyenne $2,8$ succès sur $50$ épreuves, avec des écarts typiques de l'ordre de $10$.`, r`En moyenne $10$ succès sur $50$ épreuves, avec des écarts typiques de l'ordre de $2,8$.`, r`En moyenne $25$ succès sur $50$ épreuves, avec des écarts typiques de l'ordre de $2,8$.`, r`En moyenne $10$ succès sur $50$ épreuves, avec des écarts typiques de l'ordre de $8$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Écart type de la fréquence`, prompt: r`Soit $X\sim\mathcal B(400\,;\,0,5)$ et $F=\frac{X}{400}$. Que vaut $\sigma(F)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 4 },
    { title: r`Propriétés de la fréquence`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$E(F_n)=p$.`, r`$V(F_n)=\frac{p(1-p)}{n}$.`, r`$\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$.`, r`La dispersion de $F_n$ augmente lorsque $n$ augmente.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Transformation affine et variance`, prompt: r`Soit $X\sim\mathcal B(n\,;\,0,4)$ telle que $E(X)=12$, et $Y=2X+5$. Que vaut $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 28.8 }, difficulty: 4 },
    { title: r`Écart type d'une transformation affine`, prompt: r`Vrai ou faux : si $X$ est une variable aléatoire et $Y=aX+b$ avec $a\ne 0$, alors $\sigma(Y)=|a|\sigma(X)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Majoration de $p(1-p)$`, prompt: r`Pour $X\sim\mathcal B(n\,;\,p)$, quelle inégalité sur $p(1-p)$ est vraie, et quand y a-t-il égalité ?`, type: "qcm", options: [r`$p(1-p)\ge\frac14$, avec égalité pour $p=0$.`, r`$p(1-p)\ge\frac14$, avec égalité pour $p=\frac12$.`, r`$p(1-p)\le\frac14$, avec égalité pour $p=\frac12$.`, r`$p(1-p)\le\frac14$, avec égalité pour $p=0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Taille de l'échantillon`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,0,4)$ et $F_n=\frac{X_n}{n}$. Quelle est la plus petite valeur entière de $n$ telle que $\sigma(F_n)\le 0,05$ ?`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 6 },
    { title: r`Synthèse sur l'interprétation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X\sim\mathcal B(20\,;\,0,4)$ et $Y=3X-2$, alors $V(Y)=9V(X)$.`, r`Si $X\sim\mathcal B(20\,;\,0,4)$ et $Y=3X-2$, alors $E(Y)=3E(X)-2$.`, r`Si $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors $E(F_n)=p$.`, r`Si $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors $V(F_n)=np(1-p)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-probabilites-p6-s2": [
    { title: r`Somme des variances`, prompt: r`Soit $X\sim\mathcal B(1\,;\,0,3)$ et $Y=1-X$. Que vaut $V(X)+V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.42 }, difficulty: 1 },
    { title: r`Condition d'additivité`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Variance de $X+Y$ lorsque $Y=1-X$`, prompt: r`Soit $X\sim\mathcal B(1\,;\,0,2)$ et $Y=1-X$. Que vaut $V(X+Y)$ ?`, type: "qcm", options: [r`$0$`, r`$0,16$`, r`$0,32$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance de $X+Y$`, prompt: r`Soit $X\sim\mathcal B(1\,;\,0,4)$ et $Y=1-X$. Que vaut $E(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Additivité mise en défaut`, prompt: r`Soit $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$. Laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$V(X+Y)=2p(1-p)$`, r`$V(X+Y)=0$`, r`$V(X+Y)=p(1-p)$`, r`$V(X+Y)=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des variances avec $p=0,6$`, prompt: r`Soit $X\sim\mathcal B(1\,;\,0,6)$ et $Y=1-X$. Que vaut $V(X)+V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.48 }, difficulty: 2 },
    { title: r`Vérifier l'additivité`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$ avec $0<p<1$, alors $V(X+Y)=V(X)+V(Y)$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Somme des variances avec $p=0,5$`, prompt: r`Soit $X\sim\mathcal B(1\,;\,0,5)$ et $Y=1-X$. Que vaut $V(X)+V(Y)$ ?`, type: "qcm", options: [r`$0$`, r`$0,25$`, r`$0,5$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Différence des variances`, prompt: r`Soit $X\sim\mathcal B(1\,;\,0,7)$ et $Y=1-X$. Que vaut $V(X)-V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Propriétés de $X$ et $Y=1-X$`, prompt: r`Soit $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$, avec $0<p<1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$X+Y=1$.`, r`$V(X+Y)=0$.`, r`$V(X)=V(Y)$.`, r`$X$ et $Y$ sont indépendantes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme des variances avec $p=0,35$`, prompt: r`Soit $X\sim\mathcal B(1\,;\,0,35)$ et $Y=1-X$. Que vaut $V(X)+V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.455 }, difficulty: 3 },
    { title: r`Toujours vraie ?`, prompt: r`Vrai ou faux : l'égalité $V(X+Y)=V(X)+V(Y)$ est vraie pour toutes variables aléatoires $X$ et $Y$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Pourquoi l'égalité échoue-t-elle ?`, prompt: r`On considère $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$ avec $0<p<1$. Pourquoi $V(X+Y)\ne V(X)+V(Y)$ ?`, type: "qcm", options: [r`Parce que $X$ et $Y$ ne sont pas indépendantes.`, r`Parce que $V(X+Y)=V(X)+V(Y)$ est toujours fausse.`, r`Parce que $X$ et $Y$ ne suivent pas la même loi.`, r`Parce que $V(1-X)=-V(X)$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Écart à l'additivité`, prompt: r`Soit $X\sim\mathcal B(1\,;\,0,2)$ et $Y=1-X$. Que vaut $V(X+Y)-\bigl(V(X)+V(Y)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.32 }, difficulty: 4 },
    { title: r`Additivité et indépendance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$.`, r`Si $X$ et $Y$ ne sont pas indépendantes, l'égalité peut être fausse.`, r`Pour $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$ avec $0<p<1$, $V(X+Y)<V(X)+V(Y)$.`, r`Pour $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$, $X$ et $Y$ sont indépendantes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Retrouver $p$`, prompt: r`Soit $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$, avec $p>0,5$. On sait que $V(X)+V(Y)=0,48$. Que vaut $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 4 },
    { title: r`Même variance, additivité en défaut`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$ avec $0<p<1$, alors $V(X)=V(Y)$ et pourtant $V(X+Y)\ne V(X)+V(Y)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Expression de $V(X)+V(Y)$`, prompt: r`Soit $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$ avec $0<p<1$. Quelle expression donne $V(X)+V(Y)$ ?`, type: "qcm", options: [r`$0$`, r`$p(1-p)$`, r`$1$`, r`$2p(1-p)$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Écart à l'additivité avec $p=0,8$`, prompt: r`Soit $X\sim\mathcal B(1\,;\,0,8)$ et $Y=1-X$. Que vaut $V(X)+V(Y)-V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.32 }, difficulty: 6 },
    { title: r`Bilan sur le contre-exemple`, prompt: r`Soit $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $0<p<1$, $V(X+Y)=0$.`, r`Pour $0<p<1$, $E(X+Y)=1$.`, r`$V(X)=p(1-p)$ et $V(Y)=p(1-p)$.`, r`$V(X-Y)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-binomiale-methodes-s0": [
    { title: r`Loi du nombre de 6 en six lancers`, prompt: r`On lance $6$ fois un dé équilibré et on note $X$ le nombre de fois où l'on obtient un $6$. Quelle loi suit $X$ ?`, type: "qcm", options: [r`$\mathcal B\left(6\,;\,\dfrac{1}{6}\right)$`, r`$\mathcal B\left(6\,;\,\dfrac{5}{6}\right)$`, r`$\mathcal B\left(1\,;\,\dfrac{1}{6}\right)$`, r`$\mathcal B\left(6\,;\,\dfrac{1}{2}\right)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Paramètre p d'une pièce truquée`, prompt: r`On lance $8$ fois une pièce truquée qui donne face avec la probabilité $0{,}3$. On note $X$ le nombre de faces obtenues. Quel est le paramètre $p$ de la loi binomiale suivie par $X$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Probabilité d'un échec`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=10$ et $p=0{,}25$, quelle est la probabilité d'un échec ?`, type: "short", answer: { type: "short", accepted: ["0.75"] }, difficulty: 1 },
    { title: r`Probabilité d'aucun succès`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{3}\right)$ avec $n\ge1$. Exprimer $P(X=0)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(2/3)^n", variable: "n" }, difficulty: 1 },
    { title: r`Tirage sans remise dans une urne`, prompt: r`Une urne contient $5$ boules rouges et $3$ boules blanches. On tire $3$ boules sans remise et on note le nombre de boules rouges obtenues. Peut-on modéliser ce nombre par une loi binomiale ?`, type: "qcm", options: [r`Oui, car chaque tirage n'a que deux issues et les tirages sont indépendants.`, r`Non, car la probabilité de succès change d'une épreuve à l'autre.`, r`Oui, de paramètres $n=3$ et $p=\dfrac{5}{7}$.`, r`Non, car il faudrait que $p=\dfrac{1}{2}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Espérance du nombre de pièces défectueuses`, prompt: r`Une machine produit des pièces défectueuses avec la probabilité $0{,}02$, indépendamment les unes des autres. On prélève $500$ pièces et on note $X$ le nombre de pièces défectueuses. Quelle est l'espérance $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Conditions d'un schéma de Bernoulli`, prompt: r`Quelles affirmations caractérisent un schéma de Bernoulli ?`, type: "multi", options: [r`Chaque épreuve élémentaire possède deux issues : le succès et l'échec.`, r`L'épreuve de Bernoulli est répétée $n$ fois dans des conditions identiques.`, r`Les épreuves sont indépendantes les unes des autres.`, r`Le nombre de succès est toujours égal à $np$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité d'un échec en fonction de p`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(n\,;\,p)$. Exprimer la probabilité d'un échec à une épreuve en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "1-p", variable: "p" }, difficulty: 2 },
    { title: r`Nombre de rois en quatre tirages avec remise`, prompt: r`On tire $4$ cartes successivement avec remise d'un jeu de $32$ cartes contenant $4$ rois. On note $X$ le nombre de rois obtenus. Quelle loi suit $X$ ?`, type: "qcm", options: [r`$\mathcal B\left(4\,;\,\dfrac{7}{8}\right)$`, r`$\mathcal B\left(32\,;\,\dfrac{1}{8}\right)$`, r`$\mathcal B\left(4\,;\,\dfrac{1}{8}\right)$`, r`$\mathcal B\left(4\,;\,\dfrac{1}{32}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Aucun 6 en cinq lancers`, prompt: r`On lance $5$ fois un dé équilibré et on note $X$ le nombre de $6$ obtenus. Quelle est la probabilité $P(X=0)$, arrondie à $10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.402, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(20\,;\,0{,}4)$. Quelle est la variance $V(X)$ ?`, type: "short", answer: { type: "short", accepted: ["4.8"] }, difficulty: 3 },
    { title: r`Espérance, variance et écart type`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}3)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=3$`, r`$V(X)=2{,}1$`, r`$\sigma(X)=2{,}1$`, r`$P(X=0)=0{,}7^{10}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Exactement deux gains en douze parties`, prompt: r`On joue $12$ fois à un jeu où la probabilité de gagner est $\dfrac{1}{3}$, de façon indépendante. On note $X$ le nombre de parties gagnées. Quelle est la probabilité $P(X=2)$ ?`, type: "qcm", options: [r`$0{,}023$`, r`$0{,}212$`, r`$0{,}191$`, r`$0{,}127$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Probabilité de trois succès`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(8\,;\,0{,}4)$. Quelle est la probabilité $P(X=3)$, arrondie à $10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.279, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Reconnaître un schéma de Bernoulli`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Tirer sans remise dans une urne dont la composition change à chaque tirage ne relève pas d'un schéma de Bernoulli.`, r`Dans un schéma de Bernoulli, la probabilité $p$ de succès peut changer d'une épreuve à l'autre.`, r`Si $X$ suit $\mathcal B(n\,;\,p)$, alors $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$ pour tout $k\in\{0,\dots,n\}$.`, r`Si $X$ compte le nombre d'échecs dans un schéma de Bernoulli de $n$ épreuves de paramètre $p$, alors $X$ suit $\mathcal B(n\,;\,1-p)$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Variance en fonction de n (p = 1/4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{4}\right)$ avec $n\ge1$. Exprimer la variance $V(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n/16", variable: "n" }, difficulty: 4 },
    { title: r`QCM : exactement cinq bonnes réponses`, prompt: r`Un QCM comporte $10$ questions, chacune avec $4$ choix dont un seul correct. Un élève répond au hasard, indépendamment pour chaque question. On note $X$ le nombre de bonnes réponses. Quelle est la probabilité $P(X=5)$ ?`, type: "qcm", options: [r`$0{,}0002$`, r`$0{,}0584$`, r`$0{,}146$`, r`$0{,}0779$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Nombre de lancers pour dépasser 0,99`, prompt: r`Combien de fois faut-il lancer un dé équilibré pour que la probabilité d'obtenir au moins un $6$ dépasse $0{,}99$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 5 },
    { title: r`Variance d'une transformation affine`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{5}\right)$ avec $n\ge1$, et $Y=2X+1$. Exprimer $V(Y)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "16*n/25", variable: "n" }, difficulty: 6 },
    { title: r`Espérance et variance d'une pièce truquée`, prompt: r`On lance $6$ fois une pièce truquée donnant face avec la probabilité $\dfrac{1}{3}$ et on note $X$ le nombre de faces obtenues. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$E(X)=2$ et $V(X)=\dfrac{4}{3}$`, r`$E(X)=\dfrac{1}{3}$ et $V(X)=\dfrac{2}{9}$`, r`$E(X)=2$ et $V(X)=\dfrac{2}{3}$`, r`$E(X)=4$ et $V(X)=\dfrac{4}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-binomiale-methodes-s1": [
    { title: r`Probabilité de deux succès pour B(5 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(5\,;\,0{,}3)$. Quelle est la valeur de $P(X=2)$ ?`, type: "qcm", options: [r`$0{,}0309$`, r`$0{,}1323$`, r`$0{,}3087$`, r`$0{,}441$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Probabilité de deux succès pour B(4 ; 0,5)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(4\,;\,0{,}5)$. Quelle est la valeur de $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 1 },
    { title: r`Probabilité d'aucun succès pour B(3 ; 0,2)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(3\,;\,0{,}2)$. Quelle est la valeur de $P(X=0)$ ?`, type: "short", answer: { type: "short", accepted: ["0.512"] }, difficulty: 1 },
    { title: r`Probabilité d'aucun succès pour B(n ; 1/2)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{2}\right)$ avec $n\ge1$. Exprimer $P(X=0)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(1/2)^n", variable: "n" }, difficulty: 1 },
    { title: r`Probabilité d'au moins un succès pour B(5 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(5\,;\,0{,}3)$. Quelle est la valeur de $P(X\ge1)$ ?`, type: "qcm", options: [r`$0{,}16807$`, r`$0{,}83193$`, r`$0{,}47178$`, r`$0{,}36015$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Probabilité d'au plus un succès pour B(5 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(5\,;\,0{,}3)$. Quelle est la valeur de $P(X\le1)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5282, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Formules de sommation et complément`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ et $q=1-p$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X\le k)=\sum_{j=0}^{k}\binom{n}{j}p^j q^{n-j}$`, r`$P(X\ge a)=1-\sum_{j=0}^{a-1}\binom{n}{j}p^j q^{n-j}$`, r`$P(a\le X\le b)=P(X\le b)-P(X\le a-1)$`, r`$P(X\ge a)=1-P(X\le a)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité d'aucun succès pour B(4 ; p)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(4\,;\,p)$. Exprimer $P(X=0)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "(1-p)^4", variable: "p" }, difficulty: 2 },
    { title: r`Probabilité d'au moins trois succès pour B(5 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(5\,;\,0{,}3)$. Quelle est la valeur de $P(X\ge3)$ ?`, type: "qcm", options: [r`$0{,}16308$`, r`$0{,}1323$`, r`$0{,}52822$`, r`$0{,}83692$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Probabilité de trois succès pour B(6 ; 0,4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(6\,;\,0{,}4)$. Quelle est la valeur de $P(X=3)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2765, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Probabilité d'au moins un succès pour B(4 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(4\,;\,0{,}3)$. Quelle est la valeur de $P(X\ge1)$ ?`, type: "short", answer: { type: "short", accepted: ["0.7599"] }, difficulty: 3 },
    { title: r`Vérifier les probabilités de B(5 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(5\,;\,0{,}3)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X=0)=0{,}16807$`, r`$P(X\ge1)=0{,}83193$`, r`$P(X\le1)=0{,}52822$`, r`$P(X\ge3)=0{,}83692$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité d'au moins deux succès pour B(8 ; 1/3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(8\,;\,\dfrac{1}{3}\right)$. Quelle est la valeur de $P(X\ge2)$, arrondie à $10^{-3}$ ?`, type: "qcm", options: [r`$0{,}195$`, r`$0{,}156$`, r`$0{,}039$`, r`$0{,}805$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Probabilité que X soit entre 2 et 4 pour B(10 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}3)$. Quelle est la valeur de $P(2\le X\le4)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7004, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Passage au complément et encadrements`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X\ge a)=1-P(X\le a-1)$`, r`$P(X<a)=1-P(X\ge a)$`, r`$P(X\ge1)=1-P(X=0)$`, r`$P(a\le X\le b)=P(X\le b)+P(X\le a-1)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité de quatre succès pour B(4 ; p)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(4\,;\,p)$. Exprimer $P(X=4)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p^4", variable: "p" }, difficulty: 4 },
    { title: r`QCM : au moins une bonne réponse en douze questions`, prompt: r`Un QCM comporte $12$ questions, chacune avec $4$ choix dont un seul correct. Un élève répond au hasard, indépendamment pour chaque question. On note $X$ le nombre de bonnes réponses. Quelle est la probabilité qu'il obtienne au moins une bonne réponse ?`, type: "qcm", options: [r`$0{,}0317$`, r`$0{,}8416$`, r`$0{,}9683$`, r`$0{,}75$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Probabilité d'au moins trois succès pour B(10 ; 0,2)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}2)$. Quelle est la valeur de $P(X\ge3)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3222, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Probabilité d'au moins un succès pour B(n ; 2/5)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{2}{5}\right)$ avec $n\ge1$. Exprimer $P(X\ge1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1-(3/5)^n", variable: "n" }, difficulty: 6 },
    { title: r`Au moins trois foyers ayant un chien parmi huit`, prompt: r`Dans une ville, $30\,\%$ des foyers possèdent un chien. On interroge $8$ foyers choisis au hasard, de façon indépendante, et on note $X$ le nombre de foyers ayant un chien. Quelle est la probabilité que $X\ge3$, arrondie à $10^{-3}$ ?`, type: "qcm", options: [r`$0{,}4482$`, r`$0{,}5518$`, r`$0{,}2965$`, r`$0{,}2541$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-binomiale-methodes-s2": [
    { title: r`Espérance de B(20 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(20\,;\,0{,}3)$. Quelle est la valeur de $E(X)$ ?`, type: "qcm", options: [r`$6$`, r`$0{,}3$`, r`$4{,}2$`, r`$20$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance de B(50 ; 0,4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(50\,;\,0{,}4)$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Variance de B(10 ; 0,5)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}5)$. Quelle est la valeur de $V(X)$ ?`, type: "short", answer: { type: "short", accepted: ["2.5"] }, difficulty: 1 },
    { title: r`Espérance de B(n ; 1/3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{3}\right)$. Exprimer $E(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n/3", variable: "n" }, difficulty: 1 },
    { title: r`Écart type de B(400 ; 0,02)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(400\,;\,0{,}02)$. Quelle est la valeur de l'écart type $\sigma(X)$ ?`, type: "qcm", options: [r`$7{,}84$`, r`$2{,}8$`, r`$8$`, r`$0{,}28$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Espérance de Y = 2X - 5`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}6)$ et $Y=2X-5$. Quelle est la valeur de $E(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Espérance, variance et transformation affine`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(n\,;\,p)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X)=np$`, r`$V(X)=np(1-p)$`, r`Pour tous réels $a$ et $b$, $V(aX+b)=a^2V(X)$.`, r`Pour tous réels $a$ et $b$, $E(aX+b)=aE(X)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Espérance de B(n ; 2/5)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{2}{5}\right)$. Exprimer $E(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2*n/5", variable: "n" }, difficulty: 2 },
    { title: r`Écart type de B(500 ; 0,02)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(500\,;\,0{,}02)$. Quelle est la valeur de l'écart type $\sigma(X)$, arrondie à $0{,}01$ ?`, type: "qcm", options: [r`$3{,}13$`, r`$9{,}8$`, r`$10$`, r`$0{,}14$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Écart type de B(100 ; 0,35)`, prompt: r`Soit $Y$ une variable aléatoire de loi binomiale $\mathcal B(100\,;\,0{,}35)$. Quelle est la valeur de $\sigma(Y)$, arrondie à $0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 4.77, tolerance: 0.01 }, difficulty: 3 },
    { title: r`Variance de Y = 3X + 1`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}4)$ et $Y=3X+1$. Quelle est la valeur de $V(Y)$ ?`, type: "short", answer: { type: "short", accepted: ["21.6"] }, difficulty: 3 },
    { title: r`Gain algébrique G = Y - 5`, prompt: r`Soit $Y$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}6)$ et $G=Y-5$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(Y)=6$`, r`$V(Y)=2{,}4$`, r`$E(G)=1$`, r`$V(G)=V(Y)-25$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variance maximale d'une loi binomiale`, prompt: r`Pour une loi binomiale $\mathcal B(n\,;\,p)$ avec $n$ fixé, la variance $V(X)=np(1-p)$ est maximale lorsque :`, type: "qcm", options: [r`$p=0$`, r`$p=1$`, r`$p=\dfrac{1}{2}$`, r`$p=\dfrac{1}{n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Gain moyen à un jeu de dés`, prompt: r`On lance $20$ fois un dé équilibré. Chaque résultat égal à $6$ rapporte $3$ euros ; les autres résultats ne rapportent rien. On paie $5$ euros pour jouer. Soit $G$ le gain algébrique du joueur. Quelle est la valeur de $E(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Identité p(1-p) et variance`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(n\,;\,p)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$p(1-p)=\dfrac{1}{4}-\left(p-\dfrac{1}{2}\right)^2$`, r`Pour $n$ fixé, $V(X)$ est maximale lorsque $p=\dfrac{1}{2}$.`, r`$V(2X+3)=4V(X)$`, r`$V(2X+3)=2V(X)+3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Variance de Y = 3X - 2`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{3}\right)$ et $Y=3X-2$. Exprimer $V(Y)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2*n", variable: "n" }, difficulty: 4 },
    { title: r`Coût moyen de retraitement d'un lot`, prompt: r`Une entreprise fabrique des pièces avec un taux de défaut de $2\,\%$, de façon indépendante. Sur un lot de $500$ pièces, chaque pièce défectueuse coûte $12$ euros de retraitement et le lot supporte un forfait fixe de $20$ euros. Soit $C$ le coût total de retraitement du lot. Quelle est la valeur de $E(C)$ ?`, type: "qcm", options: [r`$120$`, r`$10$`, r`$20$`, r`$140$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Variance de Y = -2X + 50`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(100\,;\,0{,}3)$ et $Y=-2X+50$. Quelle est la valeur de $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 84 }, difficulty: 5 },
    { title: r`Espérance et variance d'un QCM à 20 questions`, prompt: r`Un QCM comporte $20$ questions, chacune avec $5$ choix dont un seul correct. Un élève répond au hasard, indépendamment pour chaque question. On note $X$ le nombre de bonnes réponses. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$E(X)=4$ et $V(X)=3{,}2$`, r`$E(X)=0{,}2$ et $V(X)=0{,}16$`, r`$E(X)=4$ et $V(X)=1{,}6$`, r`$E(X)=5$ et $V(X)=3{,}2$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Variance de G = 4X - n`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{2}\right)$ et $G=4X-n$. Exprimer $V(G)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4*n", variable: "n" }, difficulty: 6 },
  ],
  "tle-binomiale-methodes-s3": [
    { title: r`Au moins une face en dix lancers`, prompt: r`On lance $10$ fois une pièce équilibrée et on note $X$ le nombre de faces obtenues. Quelle est la probabilité d'obtenir au moins une face ?`, type: "qcm", options: [r`$\dfrac{1\,023}{1\,024}$`, r`$\dfrac{1}{1\,024}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{10}{1\,024}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Aucun 6 en quatre lancers`, prompt: r`On lance $4$ fois un dé équilibré et on note $X$ le nombre de $6$ obtenus. Quelle est la probabilité $P(X=0)$, arrondie à $10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.482, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Trois faces en trois lancers`, prompt: r`On lance $3$ fois une pièce truquée donnant face avec la probabilité $0{,}6$, de façon indépendante. On note $X$ le nombre de faces obtenues. Quelle est la probabilité $P(X=3)$ ?`, type: "short", answer: { type: "short", accepted: ["0.216"] }, difficulty: 1 },
    { title: r`Probabilité d'au moins un succès pour B(n ; 1/4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{4}\right)$ avec $n\ge1$. Exprimer $P(X\ge1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1-(3/4)^n", variable: "n" }, difficulty: 1 },
    { title: r`Nombre de lancers pour dépasser 0,9`, prompt: r`Combien de fois faut-il lancer un dé équilibré pour que la probabilité d'obtenir au moins un $6$ dépasse $0{,}9$ ?`, type: "qcm", options: [r`$12$`, r`$13$`, r`$14$`, r`$26$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre de lancers pour atteindre 0,95`, prompt: r`Combien de fois faut-il lancer un dé équilibré pour que la probabilité d'obtenir au moins un $6$ atteigne $0{,}95$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 2 },
    { title: r`Les quatre points d'une résolution complète`, prompt: r`Quelles affirmations sont vraies pour rédiger une résolution complète sur la loi binomiale ?`, type: "multi", options: [r`Pour calculer $P(X\ge1)$, on passe par le complément $1-P(X=0)$.`, r`Pour $X\sim\mathcal B(n\,;\,p)$, on a $P(X\ge a)=1-P(X\le a-1)$.`, r`Avant tout calcul, on justifie que $X$ suit une loi binomiale par les quatre points du schéma de Bernoulli.`, r`Tirer sans remise dans une urne dont la composition change relève d'une loi binomiale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité d'aucun succès pour B(n ; 1/6)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{6}\right)$ avec $n\ge1$. Exprimer $P(X=0)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(5/6)^n", variable: "n" }, difficulty: 2 },
    { title: r`Gagner au moins une partie sur six`, prompt: r`Un joueur affronte $6$ fois de suite le même adversaire ; à chaque partie, la probabilité de gagner est $0{,}3$, indépendamment des autres parties. On note $X$ le nombre de parties gagnées. Quelle est la probabilité de gagner au moins une partie, arrondie à $10^{-3}$ ?`, type: "qcm", options: [r`$0{,}118$`, r`$0{,}882$`, r`$0{,}303$`, r`$0{,}999$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Au moins une boule rouge en quatre tirages`, prompt: r`Une urne contient $12$ boules dont $5$ rouges. On tire $4$ fois une boule avec remise et on note $X$ le nombre de boules rouges obtenues. Quelle est la probabilité $P(X\ge1)$, arrondie à $10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.884, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Au moins un succès pour B(8 ; 0,25)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(8\,;\,0{,}25)$. Quelle est la valeur de $P(X\ge1)$ ?`, type: "short", answer: { type: "short", accepted: ["0.8999"] }, difficulty: 3 },
    { title: r`Boules rouges avec remise : vérifier quatre affirmations`, prompt: r`Un sac contient $20\,\%$ de boules rouges. On tire $5$ boules avec remise et on note $X$ le nombre de boules rouges obtenues. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$X$ suit la loi binomiale $\mathcal B(5\,;\,0{,}2)$.`, r`$P(X=0)=0{,}8^5=0{,}32768$`, r`$P(X\ge1)\approx0{,}67232$`, r`$E(X)=20$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Au moins une bonne réponse en vingt questions`, prompt: r`Un QCM comporte $20$ questions, chacune avec $4$ choix dont un seul correct. Un élève répond au hasard, indépendamment pour chaque question. On note $X$ le nombre de bonnes réponses. Quelle est la probabilité qu'il obtienne au moins une bonne réponse ?`, type: "qcm", options: [r`$0{,}0032$`, r`$0{,}25$`, r`$0{,}9968$`, r`$0{,}976$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Au moins deux 6 en douze lancers`, prompt: r`On lance $12$ fois un dé équilibré et on note $X$ le nombre de $6$ obtenus. Quelle est la probabilité $P(X\ge2)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6187, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Rédaction d'une résolution complète`, prompt: r`Quelles affirmations sont vraies pour mener une résolution complète sur la loi binomiale ?`, type: "multi", options: [r`Pour $X\sim\mathcal B(n\,;\,p)$, on a $E(X)=np$ et $V(X)=np(1-p)$.`, r`Pour $X\sim\mathcal B(10\,;\,0{,}5)$, on a $P(X\ge1)=1-0{,}5^{10}$.`, r`Si $X\sim\mathcal B(n\,;\,p)$, alors $P(X\ge a)=1-P(X\le a)$.`, r`On conclut par une phrase en français précisant l'événement dont on a calculé la probabilité.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Probabilité d'au moins un succès pour B(n ; 1/5)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{5}\right)$ avec $n\ge1$. Exprimer $P(X\ge1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1-(4/5)^n", variable: "n" }, difficulty: 4 },
    { title: r`Au moins un appareil en panne parmi dix`, prompt: r`Un fabricant affirme que $90\,\%$ de ses appareils fonctionnent plus de $5$ ans. On teste $10$ appareils prélevés au hasard, de façon indépendante. On note $X$ le nombre d'appareils tombant en panne avant $5$ ans. Quelle est la probabilité $P(X\ge1)$ ?`, type: "qcm", options: [r`$0{,}3487$`, r`$0{,}3874$`, r`$0{,}9$`, r`$0{,}6513$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Nombre de lancers pour dépasser 0,99 (pièce truquée)`, prompt: r`Combien de fois faut-il lancer une pièce truquée donnant face avec la probabilité $\dfrac{1}{3}$ pour que la probabilité d'obtenir au moins un face dépasse $0{,}99$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Contrôle qualité : entre un et trois défauts`, prompt: r`Une entreprise produit des pièces dont $5\,\%$ sont défectueuses, indépendamment les unes des autres. On prélève $40$ pièces et on note $X$ le nombre de pièces défectueuses. Quelle est la probabilité $P(1\le X\le3)$, arrondie à $10^{-3}$ ?`, type: "qcm", options: [r`$0{,}733$`, r`$0{,}862$`, r`$0{,}872$`, r`$0{,}185$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Probabilité d'au moins une face pour B(n ; 1/2)`, prompt: r`Pour $n\ge1$, on lance $n$ fois une pièce équilibrée et on note $X_n$ le nombre de faces obtenues. Exprimer $P(X_n\ge1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1-(1/2)^n", variable: "n" }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s8": [
    { title: r`Formule de la loi binomiale`, prompt: r`Soit $X$ la variable aléatoire comptant le nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$. Pour $0\le k\le n$, la probabilité $P(X=k)$ est égale à :`, type: "qcm", options: [r`$\binom{n}{k}p^{n-k}(1-p)^{k}$`, r`$\binom{n}{k}p^{k}(1-p)^{n-k}$`, r`$np^{k}(1-p)^{n-k}$`, r`$\binom{k}{n}p^{k}(1-p)^{n-k}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul pour $\mathcal B(3\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal B(3\,;\,0{,}5)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 1 },
    { title: r`Cas de base $n=0$`, prompt: r`Vrai ou faux : pour $X_0\sim\mathcal B(0\,;\,p)$, on a $P(X_0=0)=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calcul pour $\mathcal B(4\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}2)$. Que vaut $P(X=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4096 }, difficulty: 1 },
    { title: r`Relation de récurrence entre $X_n$ et $X_{n+1}$`, prompt: r`Soit $X_n$ le nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$. Pour $0\le k\le n+1$, la probabilité $P(X_{n+1}=k)$ est égale à :`, type: "qcm", options: [r`$P(X_n=k)p+P(X_n=k-1)(1-p)$`, r`$P(X_n=k)+P(X_n=k-1)$`, r`$P(X_n=k)(1-p)+P(X_n=k+1)p$`, r`$P(X_n=k)(1-p)+P(X_n=k-1)p$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Relation de Pascal`, prompt: r`Quelle relation de Pascal permet de regrouper les deux termes dans la démonstration par récurrence de la loi binomiale ?`, type: "qcm", options: [r`$\binom{n+1}{k}=\binom{n}{k}+\binom{n}{k-1}$`, r`$\binom{n+1}{k}=\binom{n}{k}-\binom{n}{k-1}$`, r`$\binom{n+1}{k}=\binom{n}{k+1}+\binom{n}{k}$`, r`$\binom{n+1}{k}=\binom{n}{k}\binom{n}{k-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calcul pour $\mathcal B(5\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal B(5\,;\,0{,}4)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3456 }, difficulty: 2 },
    { title: r`Probabilité d'obtenir $n$ succès`, prompt: r`Vrai ou faux : pour $X\sim\mathcal B(n\,;\,p)$, on a $P(X=n)=p^n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Probabilité de $3$ succès`, prompt: r`Soit $X\sim\mathcal B(5\,;\,0{,}4)$. Que vaut $P(X=3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2304 }, difficulty: 3 },
    { title: r`Probabilités pour $\mathcal B(4\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}5)$. Lesquelles des égalités suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X=0)=\frac{1}{16}$`, r`$P(X=4)=\frac{1}{16}$`, r`$P(X=2)=\frac{3}{8}$`, r`$P(X=1)=\frac{1}{8}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Forme obtenue après Pascal`, prompt: r`Dans la démonstration par récurrence de la loi binomiale, après avoir utilisé la relation de Pascal, $P(X_{n+1}=k)$ s'écrit :`, type: "qcm", options: [r`$\binom{n+1}{k-1}p^{k}(1-p)^{n+1-k}$`, r`$\binom{n+1}{k}p^{k-1}(1-p)^{n+1-k}$`, r`$\binom{n+1}{k}p^{k}(1-p)^{n+1-k}$`, r`$\binom{n}{k}p^{k}(1-p)^{n+2-k}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calcul pour $\mathcal B(6\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal B(6\,;\,0{,}5)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.234375 }, difficulty: 3 },
    { title: r`Aucun succès`, prompt: r`Vrai ou faux : pour $X_{n+1}\sim\mathcal B(n+1\,;\,p)$, on a $P(X_{n+1}=0)=(1-p)^{n+1}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Calcul pour $\mathcal B(5\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal B(5\,;\,0{,}2)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2048 }, difficulty: 4 },
    { title: r`Probabilités pour $\mathcal B(3\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal B(3\,;\,0{,}4)$. Lesquelles des égalités suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X=0)=0{,}216$`, r`$P(X=1)=0{,}432$`, r`$P(X=2)=0{,}216$`, r`$P(X=3)=0{,}064$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Expression issue de la séparation des cas`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$. Pour $0\le k\le n+1$, laquelle des expressions suivantes est égale à $P(X_{n+1}=k)$ ?`, type: "qcm", options: [r`$\binom{n}{k}p^{k}(1-p)^{n-k}+\binom{n}{k-1}p^{k-1}(1-p)^{n+1-k}$`, r`$\binom{n}{k}p^{k}(1-p)^{n-k}+\binom{n}{k-1}p^{k}(1-p)^{n+1-k}$`, r`$\binom{n}{k}p^{k}(1-p)^{n+1-k}+\binom{n}{k-1}p^{k}(1-p)^{n+1-k}$`, r`$\binom{n}{k}p^{k}(1-p)^{n+1-k}+\binom{n}{k-1}p^{k-1}(1-p)^{n+2-k}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Schéma de Bernoulli au paramètre $0{,}1$`, prompt: r`Une épreuve de Bernoulli de paramètre $p=0{,}1$ est répétée $6$ fois de façon indépendante. Quelle est la probabilité d'obtenir exactement $2$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.098415 }, difficulty: 5 },
    { title: r`Origine de la relation de récurrence`, prompt: r`Vrai ou faux : dans la démonstration par récurrence de la loi binomiale, on écrit $P(X_{n+1}=k)=P(X_n=k)(1-p)+P(X_n=k-1)p$ en utilisant l'indépendance des épreuves. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Probabilité d'au moins $4$ succès`, prompt: r`Soit $X\sim\mathcal B(6\,;\,0{,}7)$. Que vaut $P(X\ge4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.74431 }, difficulty: 6 },
    { title: r`Propriétés de la récurrence`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ avec $0<p<1$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(X_{n+1}=0)=(1-p)P(X_n=0)$`, r`$P(X_{n+1}=n+1)=p\,P(X_n=n)$`, r`Pour tout $k\in\{0,\dots,n\}$, $P(X_{n+1}=k)$ se calcule uniquement à partir de $P(X_n=k)$.`, r`$P(X_{n+1}=n+1)=p^{n+1}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s9": [
    { title: r`Rapport entre deux probabilités consécutives`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ avec $0<p<1$. Pour $0\le k\le n-1$, le rapport $\frac{P(X=k+1)}{P(X=k)}$ est égal à :`, type: "qcm", options: [r`$\frac{k+1}{n-k}\cdot\frac{p}{1-p}$`, r`$\frac{n-k}{k+1}\cdot\frac{p}{1-p}$`, r`$\frac{n-k}{k+1}\cdot\frac{1-p}{p}$`, r`$\frac{n}{k+1}\cdot\frac{p}{1-p}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Mode de $\mathcal B(8\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal B(8\,;\,0{,}5)$. Quelle valeur de $k$ maximise $P(X=k)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Unicité du mode`, prompt: r`Vrai ou faux : pour $X\sim\mathcal B(n\,;\,p)$ avec $0<p<1$, la loi de $X$ admet toujours un unique mode. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Mode de $\mathcal B(9\,;\,1/3)$`, prompt: r`Soit $X\sim\mathcal B(9\,;\,\frac{1}{3})$. Quelle valeur de $k$ maximise $P(X=k)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Formule du mode`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ avec $0<p<1$. Le maximum de $P(X=k)$ est atteint en $k_0$ égal à :`, type: "qcm", options: [r`$\lfloor np\rfloor$`, r`$\lfloor (n+1)(1-p)\rfloor$`, r`$\lfloor (n+1)p\rfloor$`, r`$\lceil (n+1)p\rceil$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Condition de croissance`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ avec $0<p<1$. Pour $0\le k\le n-1$, on a $\frac{P(X=k+1)}{P(X=k)}>1$ si et seulement si :`, type: "qcm", options: [r`$k+1<(n+1)p$`, r`$k+1>(n+1)p$`, r`$k>(n+1)p$`, r`$k<np$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Mode de $\mathcal B(6\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal B(6\,;\,0{,}4)$. Quelle valeur de $k$ maximise $P(X=k)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Cas de deux modes`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(n\,;\,p)$ avec $0<p<1$ vérifie $(n+1)p=m$ où $m$ est un entier, alors les deux modes sont $m-1$ et $m$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Mode de $\mathcal B(4\,;\,1/4)$`, prompt: r`Soit $X\sim\mathcal B(4\,;\,\frac{1}{4})$. Quelle valeur de $k$ maximise $P(X=k)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Propriétés du mode`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour toute loi binomiale $\mathcal B(n\,;\,p)$ avec $0<p<1$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La suite $P(X=k)$ est croissante puis décroissante.`, r`Si $(n+1)p=3$, les modes sont $k=2$ et $k=3$.`, r`Le mode est la valeur de $k$ qui maximise $P(X=k)$.`, r`Si $(n+1)p=4{,}2$, le mode est $4$ et $P(X=5)>P(X=4)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Deux modes quand $(n+1)p$ est entier`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ avec $0<p<1$ et $(n+1)p=7$. Quelles valeurs de $k$ maximisent $P(X=k)$ ?`, type: "qcm", options: [r`$k=7$ seulement`, r`$k=3$ et $k=4$`, r`$k=7$ et $k=8$`, r`$k=6$ et $k=7$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus petit mode de $\mathcal B(11\,;\,1/3)$`, prompt: r`Soit $X\sim\mathcal B(11\,;\,\frac{1}{3})$. Quelle est la plus petite valeur de $k$ pour laquelle $P(X=k)$ atteint son maximum ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Mode pour $(n+1)p=2{,}3$`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(n\,;\,p)$ vérifie $(n+1)p=2{,}3$, alors le mode est $k=2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Mode de $\mathcal B(20\,;\,0{,}35)$`, prompt: r`Soit $X\sim\mathcal B(20\,;\,0{,}35)$. Quelle valeur de $k$ maximise $P(X=k)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Comparaison de probabilités pour $\mathcal B(10\,;\,0{,}3)$`, prompt: r`Soit $X\sim\mathcal B(10\,;\,0{,}3)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le mode est $k=3$.`, r`$P(X=3)>P(X=2)$.`, r`$P(X=4)>P(X=3)$.`, r`Pour tout entier $k$ tel que $0\le k\le2$, $P(X=k+1)>P(X=k)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Situation donnant deux modes`, prompt: r`Pour $X\sim\mathcal B(n\,;\,p)$ avec $0<p<1$, laquelle des situations suivantes donne deux modes distincts ?`, type: "qcm", options: [r`$(n+1)p=\frac{9}{2}$`, r`$(n+1)p=\frac{10}{3}$`, r`$(n+1)p=5$`, r`$(n+1)p=4{,}2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Retrouver $n$ à partir du mode`, prompt: r`Soit $X\sim\mathcal B(n\,;\,\frac{1}{3})$. Le mode de $X$ est $k_0=3$ et il est unique. Quelle est la plus petite valeur possible de l'entier $n$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Monotonie de la suite des probabilités`, prompt: r`Vrai ou faux : si $X\sim\mathcal B(n\,;\,p)$ avec $(n+1)p$ non entier et $k_0=\lfloor (n+1)p\rfloor$, alors $P(X=k)$ est strictement croissante pour $0\le k\le k_0$ et strictement décroissante pour $k_0\le k\le n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Premier $n$ donnant le mode $8$`, prompt: r`Soit $X\sim\mathcal B(n\,;\,0{,}45)$. Quelle est la plus petite valeur de $n$ pour laquelle le mode est $8$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 6 },
    { title: r`Quand $(n+1)p=6$`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ avec $0<p<1$ et $(n+1)p=6$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Les modes sont $k=5$ et $k=6$.`, r`$P(X=5)=P(X=6)$.`, r`$P(X=6)>P(X=7)$.`, r`$P(X=4)=P(X=5)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-binomiale-approf-problemes-s0": [
    { title: r`Nombre d'issues élémentaires pour n = 4`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=4$ et $p$, combien d'issues élémentaires (suites de succès S et d'échecs E) l'expérience comporte-t-elle ?`, type: "qcm", options: [r`$8$`, r`$16$`, r`$4$`, r`$24$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre d'issues réalisant X = 2 pour n = 5`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=5$ et $p$, combien d'issues élémentaires comportent exactement $2$ succès ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Probabilité de l'issue SEE`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=3$ et $p=0{,}5$, quelle est la probabilité d'une issue élémentaire comportant exactement un succès ?`, type: "short", answer: { type: "short", accepted: ["0.125"] }, difficulty: 1 },
    { title: r`Probabilité d'une issue à deux succès`, prompt: r`Dans un schéma de Bernoulli, une issue élémentaire comporte $2$ succès et $1$ échec. Exprimer sa probabilité en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p^2*(1-p)", variable: "p" }, difficulty: 1 },
    { title: r`Probabilité P(X = 1) pour B(4 ; 0,5)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(4\,;\,0{,}5)$. En décomposant l'événement $(X=1)$ en issues élémentaires, quelle est la valeur de $P(X=1)$ ?`, type: "qcm", options: [r`$0{,}0625$`, r`$0{,}25$`, r`$0{,}375$`, r`$0{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre d'issues réalisant X = 3 pour n = 6`, prompt: r`Dans un schéma de Bernoulli de paramètres $n=6$ et $p$, combien d'issues élémentaires comportent exactement $3$ succès ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Décomposition de l'événement (X = k)`, prompt: r`Dans un schéma de Bernoulli de paramètres $n$ et $p$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Une issue élémentaire est une suite de $n$ lettres S ou E.`, r`Deux issues élémentaires distinctes réalisant $(X=k)$ sont incompatibles.`, r`Par indépendance, une issue comportant $k$ succès a pour probabilité $p^k(1-p)^{n-k}$.`, r`Le nombre d'issues réalisant $(X=k)$ vaut $k!$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité d'une issue à un succès et trois échecs`, prompt: r`Dans un schéma de Bernoulli, une issue élémentaire comporte $1$ succès et $3$ échecs. Exprimer sa probabilité en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p*(1-p)^3", variable: "p" }, difficulty: 2 },
    { title: r`Expression de P(X = 1) pour n = 3`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(3\,;\,p)$. Quelle est l'expression de $P(X=1)$ en fonction de $p$ ?`, type: "qcm", options: [r`$3p(1-p)^2$`, r`$p(1-p)^2$`, r`$3p^2(1-p)$`, r`$p^3$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Probabilité P(X = 1) pour B(4 ; 0,2)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(4\,;\,0{,}2)$. Quelle est la valeur de $P(X=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4096 }, difficulty: 3 },
    { title: r`Probabilité P(X = 1) pour B(3 ; 0,5)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(3\,;\,0{,}5)$. Quelle est la valeur de $P(X=1)$ ?`, type: "short", answer: { type: "short", accepted: ["0.375"] }, difficulty: 3 },
    { title: r`Contrôle par la formule du binôme`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\sum_{k=0}^{n}P(X=k)=(p+1-p)^n=1$`, r`$\sum_{k=0}^{n}\binom{n}{k}p^k(1-p)^{n-k}=1$`, r`Pour $n=3$, $P(X=0)+P(X=1)+P(X=2)+P(X=3)=1$.`, r`La somme des probabilités vaut $np$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité P(X = 2) pour B(6 ; 1/3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(6\,;\,\dfrac{1}{3}\right)$. Quelle est la valeur exacte de $P(X=2)$ ?`, type: "qcm", options: [r`$\dfrac{16}{729}$`, r`$\dfrac{32}{243}$`, r`$\dfrac{80}{243}$`, r`$\dfrac{40}{243}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Probabilité P(X = 2) pour B(5 ; 1/4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(5\,;\,\dfrac{1}{4}\right)$. Quelle est la valeur de $P(X=2)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2637, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Compter les issues par les rangs des succès`, prompt: r`Dans la démonstration de la formule de la loi binomiale, quelles affirmations sont vraies ?`, type: "multi", options: [r`Le nombre d'issues réalisant $(X=k)$ est $\binom{n}{k}$.`, r`Choisir les rangs des $k$ succès parmi $n$ revient à choisir un ensemble de $k$ rangs, d'où $\binom{n}{k}$.`, r`Pour $n=3$, l'événement $(X=1)$ réunit $SEE$, $ESE$ et $EES$.`, r`Les issues $SEE$, $ESE$ et $EES$ ont des probabilités différentes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité d'une issue à deux succès et trois échecs`, prompt: r`Dans un schéma de Bernoulli, une issue élémentaire comporte $2$ succès et $3$ échecs. Exprimer sa probabilité en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p^2*(1-p)^3", variable: "p" }, difficulty: 4 },
    { title: r`Probabilité P(X = 3) pour B(7 ; 0,4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(7\,;\,0{,}4)$. Quelle est la valeur de $P(X=3)$, arrondie à $10^{-3}$ ?`, type: "qcm", options: [r`$0{,}008$`, r`$0{,}058$`, r`$0{,}194$`, r`$0{,}290$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Probabilité P(X = 2) pour B(10 ; 0,1)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}1)$. Quelle est la valeur de $P(X=2)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1937, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Nombre de succès pair pour B(4 ; 1/4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(4\,;\,\dfrac{1}{4}\right)$. Quelle est la probabilité que $X$ soit pair (c'est-à-dire $X=0$, $X=2$ ou $X=4$) ?`, type: "qcm", options: [r`$\dfrac{81}{256}$`, r`$\dfrac{27}{128}$`, r`$\dfrac{17}{32}$`, r`$\dfrac{1}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Expression de P(X = 1) pour B(3 ; p)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(3\,;\,p)$. Exprimer $P(X=1)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "3*p*(1-p)^2", variable: "p" }, difficulty: 6 },
  ],
  "tle-binomiale-approf-problemes-s1": [
    { title: r`Espérance de X = X1 + ... + Xn`, prompt: r`On écrit $X=X_1+\cdots+X_n$ où chaque $X_i$ suit une loi de Bernoulli de paramètre $p$. Quelle est la valeur de $E(X)$ ?`, type: "qcm", options: [r`$np$`, r`$p$`, r`$n$`, r`$np(1-p)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance du carré d'une variable de Bernoulli`, prompt: r`Soit $X_i$ une variable aléatoire de Bernoulli de paramètre $p=0{,}3$. Quelle est la valeur de $E(X_i^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Variance du carré d'une variable de Bernoulli`, prompt: r`Soit $X_i$ une variable aléatoire de Bernoulli de paramètre $p=0{,}4$. Quelle est la valeur de $V(X_i)$ ?`, type: "short", answer: { type: "short", accepted: ["0.24"] }, difficulty: 1 },
    { title: r`Espérance de B(n ; 1/3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{3}\right)$. Exprimer $E(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n/3", variable: "n" }, difficulty: 1 },
    { title: r`Identité de calcul pour k fois le coefficient binomial`, prompt: r`Dans le calcul direct de $E(X)$ pour $X\sim\mathcal B(n\,;\,p)$, laquelle de ces identités utilise-t-on pour $k\ge1$ ?`, type: "qcm", options: [r`$k\binom{n}{k}=\binom{n-1}{k-1}$`, r`$k\binom{n}{k}=n\binom{n-1}{k-1}$`, r`$k\binom{n}{k}=n\binom{n}{k-1}$`, r`$k\binom{n}{k}=(n-1)\binom{n-1}{k-1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calcul de E(X(X-1)) pour B(10 ; 0,2)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}2)$. Quelle est la valeur de $E(X(X-1))$ ?`, type: "numeric", answer: { type: "numeric", value: 3.6 }, difficulty: 2 },
    { title: r`Décomposition en variables de Bernoulli`, prompt: r`Soit $X=X_1+\cdots+X_n$ la somme de $n$ variables de Bernoulli indépendantes de même paramètre $p$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $i$, $X_i^2=X_i$ car $X_i$ prend les valeurs $0$ et $1$.`, r`$E(X_i)=p$ et $V(X_i)=p(1-p)$.`, r`$E(X)=E(X_1)+\cdots+E(X_n)=np$ par linéarité de l'espérance.`, r`$V(X)=V(X_1)\times\cdots\times V(X_n)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Variance de B(n ; 1/2)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{2}\right)$. Exprimer $V(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n/4", variable: "n" }, difficulty: 2 },
    { title: r`Formule de E(X(X-1)) par calcul direct`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(n\,;\,p)$ avec $n\ge2$. Quelle est l'expression de $E(X(X-1))$ ?`, type: "qcm", options: [r`$n(n-1)p^2$`, r`$n^2p^2$`, r`$n(n-1)p(1-p)$`, r`$np(1-p)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calcul de E(X^2) pour B(5 ; 0,4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(5\,;\,0{,}4)$. Quelle est la valeur de $E(X^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 5.2 }, difficulty: 3 },
    { title: r`Variance pour n = 1`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(1\,;\,0{,}7)$. Quelle est la valeur de $V(X)$ ?`, type: "short", answer: { type: "short", accepted: ["0.21"] }, difficulty: 3 },
    { title: r`Indépendance et additivité des variances`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La linéarité de l'espérance ne nécessite pas l'indépendance des variables.`, r`Si $X_1,\dots,X_n$ sont indépendantes, alors $V(X_1+\cdots+X_n)=V(X_1)+\cdots+V(X_n)$.`, r`Pour une variable de Bernoulli de paramètre $p$, $V(X_i)=p(1-p)$.`, r`L'additivité des variances reste vraie sans aucune hypothèse d'indépendance.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calcul de E(X^2) pour B(3 ; 0,5)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(3\,;\,0{,}5)$. Quelle est la valeur de $E(X^2)$ ?`, type: "qcm", options: [r`$0{,}75$`, r`$2{,}25$`, r`$1{,}5$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Calcul de E(X(X-1)) pour B(8 ; 0,25)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(8\,;\,0{,}25)$. Quelle est la valeur de $E(X(X-1))$ ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 4 },
    { title: r`Expression de E(X(X-1)) pour B(n ; 1/2)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{2}\right)$. Exprimer $E(X(X-1))$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)/4", variable: "n" }, difficulty: 4 },
    { title: r`Moment d'ordre deux et variance`, prompt: r`Soit $X$ une variable aléatoire admettant une espérance et une variance. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X^2)=E(X)^2$ pour toute variable aléatoire $X$.`, r`$E(X^2)=V(X)+E(X)^2$.`, r`$V(X)=E(X^2)-E(X)^2$.`, r`$E(X(X-1))=E(X^2)-E(X)$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Justification de la variance par calcul direct`, prompt: r`Dans la démonstration directe de $V(X)=np(1-p)$ pour $X\sim\mathcal B(n\,;\,p)$, quelle affirmation est correcte ?`, type: "qcm", options: [r`On obtient $E(X(X-1))=n^2p^2$, puis $V(X)=n^2p^2+np-n^2p^2=np$`, r`On obtient $E(X(X-1))=np(1-p)$, donc $V(X)=np(1-p)$`, r`On obtient $E(X(X-1))=n(n-1)p^2$, puis $V(X)=n(n-1)p^2+np-n^2p^2=np(1-p)$`, r`On obtient $E(X(X-1))=n(n-1)p(1-p)$, puis $V(X)=n(n-1)p(1-p)+np-n^2p^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Calcul de E(X^2) pour B(20 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(20\,;\,0{,}3)$. Quelle est la valeur de $E(X^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 40.2 }, difficulty: 5 },
    { title: r`Calcul de E((X-2)^2) pour B(10 ; 0,4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(10\,;\,0{,}4)$. Quelle est la valeur de $E\big((X-2)^2\big)$ ?`, type: "qcm", options: [r`$2{,}4$`, r`$6{,}4$`, r`$4{,}8$`, r`$18{,}4$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Variance de B(n ; 1/4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{4}\right)$. Exprimer $V(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n/16", variable: "n" }, difficulty: 6 },
  ],
  "tle-binomiale-approf-problemes-s2": [
    { title: r`Résolution de q^n <= alpha`, prompt: r`Soient $q\in]0\,;\,1[$ et $\alpha\in]0\,;\,1[$. À quelle condition sur l'entier $n$ a-t-on $q^n\le\alpha$ ?`, type: "qcm", options: [r`$n\ge\dfrac{\ln\alpha}{\ln q}$`, r`$n\le\dfrac{\ln\alpha}{\ln q}$`, r`$n\ge\dfrac{\ln q}{\ln\alpha}$`, r`$n\ge\alpha\ln q$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Majoration de Markov avec E(Y) = 6`, prompt: r`Soit $Y$ une variable aléatoire positive d'espérance $E(Y)=6$. Quelle est la majoration de $P(Y\ge10)$ donnée par l'inégalité de Markov ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Majoration de Markov avec E(Y) = 3`, prompt: r`Soit $Y$ une variable aléatoire positive d'espérance $E(Y)=3$. Quelle est la majoration de $P(Y\ge4)$ donnée par l'inégalité de Markov ?`, type: "short", answer: { type: "short", accepted: ["0.75"] }, difficulty: 1 },
    { title: r`Majoration pour une fréquence avec p = 1/2`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{2}\right)$ et $F=\dfrac{X}{n}$. En utilisant $P(\lvert F-p\rvert\ge\varepsilon)\le\dfrac{1}{4n\varepsilon^2}$ avec $\varepsilon=0{,}1$, exprimer la majoration obtenue en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "25/n", variable: "n" }, difficulty: 1 },
    { title: r`Énoncé de l'inégalité de Markov`, prompt: r`Soit $Y$ une variable aléatoire telle que $Y\ge0$ et $a>0$. Quelle inégalité est vraie ?`, type: "qcm", options: [r`$P(Y\ge a)\le\dfrac{a}{E(Y)}$`, r`$P(Y\ge a)\le\dfrac{E(Y)}{a}$`, r`$P(Y\ge a)\ge\dfrac{E(Y)}{a}$`, r`$P(Y\ge a)\le E(Y)\times a$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Majoration de Tchebychev pour B(100 ; 0,3)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(100\,;\,0{,}3)$. Quelle est la majoration de $P(\lvert X-30\rvert\ge10)$ donnée par l'inégalité $P(\lvert X-np\rvert\ge\delta)\le\dfrac{np(1-p)}{\delta^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.21 }, difficulty: 2 },
    { title: r`Markov, Tchebychev et p(1-p) <= 1/4`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $Y\ge0$ et $a>0$, $P(Y\ge a)\le\dfrac{E(Y)}{a}$.`, r`Pour $X\sim\mathcal B(n\,;\,p)$ et $\delta>0$, $P(\lvert X-np\rvert\ge\delta)\le\dfrac{np(1-p)}{\delta^2}$.`, r`Pour tout $p\in[0\,;\,1]$, $p(1-p)\le\dfrac{1}{4}$.`, r`Pour $F=\dfrac{X}{n}$, $P(\lvert F-p\rvert\ge\varepsilon)\le\dfrac{1}{4n\varepsilon}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Variance d'une loi binomiale B(n ; 1/4)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{4}\right)$. Exprimer $np(1-p)$, la variance de $X$, en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n/16", variable: "n" }, difficulty: 2 },
    { title: r`Seuil pour (1/2)^n <= 0,01`, prompt: r`Quel est le plus petit entier $n$ tel que $\left(\dfrac{1}{2}\right)^n\le0{,}01$ ?`, type: "qcm", options: [r`$6$`, r`$7$`, r`$5$`, r`$64$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Seuil pour 1 - (5/6)^n >= 0,95`, prompt: r`Quel est le plus petit entier $n$ tel que $1-\left(\dfrac{5}{6}\right)^n\ge0{,}95$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Majoration de Markov avec E(Y) = 2,5`, prompt: r`Soit $Y$ une variable aléatoire positive d'espérance $E(Y)=2{,}5$. Quelle est la majoration de $P(Y\ge10)$ donnée par l'inégalité de Markov ?`, type: "short", answer: { type: "short", accepted: ["0.25"] }, difficulty: 3 },
    { title: r`Résolution de q^n <= alpha`, prompt: r`Soient $q\in]0\,;\,1[$ et $\alpha\in]0\,;\,1[$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'inéquation $q^n\le\alpha$ équivaut à $n\ge\dfrac{\ln\alpha}{\ln q}$.`, r`Comme $\ln q<0$, diviser par $\ln q$ renverse l'inégalité.`, r`La suite $n\mapsto q^n$ est décroissante.`, r`L'inéquation $q^n\le\alpha$ équivaut à $n\le\dfrac{\ln\alpha}{\ln q}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Seuil avec epsilon = 0,1 et majoration 0,01`, prompt: r`Quel est le plus petit entier $n$ tel que $\dfrac{1}{4n\varepsilon^2}\le0{,}01$ pour $\varepsilon=0{,}1$ ?`, type: "qcm", options: [r`$250$`, r`$25$`, r`$100$`, r`$2\,500$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Majoration de Tchebychev pour B(200 ; 0,2)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(200\,;\,0{,}2)$. Quelle est la majoration de $P(\lvert X-40\rvert\ge10)$ donnée par l'inégalité $P(\lvert X-np\rvert\ge\delta)\le\dfrac{np(1-p)}{\delta^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.32 }, difficulty: 4 },
    { title: r`Majoration pour une fréquence avec epsilon = 0,05`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(n\,;\,p)$ et $F=\dfrac{X}{n}$. En utilisant l'inégalité $P(\lvert F-p\rvert\ge\varepsilon)\le\dfrac{1}{4n\varepsilon^2}$ avec $\varepsilon=0{,}05$, exprimer la majoration obtenue en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "100/n", variable: "n" }, difficulty: 4 },
    { title: r`Contrôle de la majoration uniforme en p`, prompt: r`Pour $F=\dfrac{X}{n}$ où $X\sim\mathcal B(n\,;\,p)$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $\varepsilon=0{,}05$, $\dfrac{1}{4n\varepsilon^2}=\dfrac{100}{n}$.`, r`La condition $\dfrac{100}{n}\le0{,}05$ donne $n\ge2\,000$.`, r`Pour $n\ge2\,000$, $P(\lvert F-p\rvert\ge0{,}05)\le0{,}05$ pour toute valeur de $p$.`, r`La majoration $\dfrac{1}{4n\varepsilon^2}$ dépend de $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Seuil pour (1/3)^n <= 0,001`, prompt: r`Quel est le plus petit entier $n$ tel que $\left(\dfrac{1}{3}\right)^n\le0{,}001$ ?`, type: "qcm", options: [r`$6$`, r`$8$`, r`$7$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Seuil pour 0,95^n <= 0,05`, prompt: r`Quel est le plus petit entier $n$ tel que $(0{,}95)^n\le0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 59 }, difficulty: 5 },
    { title: r`Taille d'échantillon pour epsilon = 0,02 et seuil 0,01`, prompt: r`On veut que $P(\lvert F-p\rvert\ge0{,}02)\le0{,}01$ pour toute valeur de $p$. Quel est le plus petit entier $n$ tel que la majoration $\dfrac{1}{4n\varepsilon^2}\le0{,}01$ avec $\varepsilon=0{,}02$ soit vérifiée ?`, type: "qcm", options: [r`$6\,250$`, r`$625$`, r`$62\,500$`, r`$250\,000$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Majoration pour B(n ; 1/2) avec epsilon = 1/4`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{2}\right)$ et $F=\dfrac{X}{n}$. En utilisant l'inégalité $P(\lvert F-p\rvert\ge\varepsilon)\le\dfrac{p(1-p)}{n\varepsilon^2}$ avec $\varepsilon=\dfrac{1}{4}$, exprimer la majoration obtenue en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4/n", variable: "n" }, difficulty: 6 },
  ],
  "tle-binomiale-approf-problemes-s3": [
    { title: r`Loi suivie par le nombre de pièces défectueuses`, prompt: r`Un atelier fabrique des pièces avec un taux de défaut $p=0{,}05$, les défauts étant indépendants. On prélève $40$ pièces et on note $X$ le nombre de pièces défectueuses. Quelle est la loi de $X$ ?`, type: "qcm", options: [r`$\mathcal B(40\,;\,0{,}05)$`, r`$\mathcal B(40\,;\,0{,}95)$`, r`$\mathcal B(0{,}05\,;\,40)$`, r`la loi de Bernoulli de paramètre $0{,}05$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance du nombre de pièces défectueuses`, prompt: r`Dans le contrôle qualité précédent, $X$ suit la loi binomiale $\mathcal B(40\,;\,0{,}05)$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Variance du nombre de pièces défectueuses`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(40\,;\,0{,}05)$. Quelle est la valeur exacte de $V(X)$ ?`, type: "short", answer: { type: "short", accepted: ["1.9"] }, difficulty: 1 },
    { title: r`Probabilité qu'aucune pièce ne soit défectueuse`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{20}\right)$. Exprimer $P(X=0)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(19/20)^n", variable: "n" }, difficulty: 1 },
    { title: r`Écart type du nombre de pièces défectueuses`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(40\,;\,0{,}05)$. Quelle est la valeur de l'écart type $\sigma(X)$, arrondie à $0{,}01$ ?`, type: "qcm", options: [r`$1{,}9$`, r`$1{,}38$`, r`$2$`, r`$0{,}95$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Probabilité d'aucune pièce défectueuse sur 40`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(40\,;\,0{,}05)$. Quelle est la valeur de $P(X=0)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1285, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Modélisation d'un contrôle qualité`, prompt: r`Un atelier fabrique des pièces avec un taux de défaut $p=0{,}05$, les défauts étant indépendants. On prélève $40$ pièces et on note $X$ le nombre de pièces défectueuses. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Chaque pièce prélevée donne une épreuve de Bernoulli à deux issues.`, r`Les $40$ épreuves sont identiques et indépendantes, donc $X\sim\mathcal B(40\,;\,0{,}05)$.`, r`$E(X)=2$ et $V(X)=1{,}9$.`, r`$P(X=0)=(0{,}05)^{40}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Variance d'une loi binomiale B(n ; 1/5)`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{5}\right)$. Exprimer $V(X)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4*n/25", variable: "n" }, difficulty: 2 },
    { title: r`Probabilité d'au plus deux pièces défectueuses`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(40\,;\,0{,}05)$. Quelle est la valeur de $P(X\le2)$, arrondie à $10^{-4}$ ?`, type: "qcm", options: [r`$0{,}1285$`, r`$0{,}3991$`, r`$0{,}6767$`, r`$0{,}8715$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Probabilité de détecter au moins un défaut`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(40\,;\,0{,}05)$. Quelle est la valeur de $P(X\ge1)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8715, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Majoration de Tchebychev avec delta = 2`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(40\,;\,0{,}05)$. Quelle est la majoration de $P(\lvert X-2\rvert\ge2)$ donnée par l'inégalité de Bienaymé-Tchebychev ?`, type: "short", answer: { type: "short", accepted: ["0.475"] }, difficulty: 3 },
    { title: r`Majorations et pièges du contrôle qualité`, prompt: r`À propos des majorations de probabilités dans un contrôle qualité, quelles affirmations sont vraies ?`, type: "multi", options: [r`Une majoration grossière n'est pas fausse pour autant.`, r`Pour un seuil, $n$ doit être un entier et on arrondit par excès.`, r`La majoration de Tchebychev exige l'indépendance, sans laquelle $V(X)\ne np(1-p)$.`, r`Une majoration de Tchebychev donne la valeur exacte de la probabilité.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur exacte de $P(\lvert X-2\rvert\ge3)$`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(40\,;\,0{,}05)$. Quelle est la valeur exacte de $P(\lvert X-2\rvert\ge3)$, arrondie à $10^{-3}$ ?`, type: "qcm", options: [r`$0{,}211$`, r`$0{,}323$`, r`$0{,}1285$`, r`$0{,}048$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Probabilité d'exactement une pièce défectueuse`, prompt: r`Un atelier a un taux de défaut $p=0{,}05$. On prélève $40$ pièces de façon indépendante et on note $X$ le nombre de pièces défectueuses. Quelle est la probabilité $P(X=1)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2706, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Probabilité de détecter au moins un défaut en fonction de n`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{20}\right)$. Exprimer $P(X\ge1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1-(19/20)^n", variable: "n" }, difficulty: 4 },
    { title: r`Comparaison de la majoration et de la valeur exacte`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(40\,;\,0{,}05)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(\lvert X-2\rvert\ge3)=P(X\ge5)$.`, r`La majoration de Tchebychev donne $P(\lvert X-2\rvert\ge3)\le\dfrac{1{,}9}{9}\approx0{,}211$.`, r`La valeur exacte $P(X\ge5)\approx0{,}048$ est inférieure à la majoration $0{,}211$.`, r`La majoration est fausse puisque $0{,}211\ne0{,}048$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Seuil de détection à 0,99 pour p = 0,05`, prompt: r`Un atelier a un taux de défaut $p=0{,}05$. Quel est le plus petit nombre de pièces $n$ à prélever pour que la probabilité de détecter au moins un défaut dépasse $0{,}99$ ?`, type: "qcm", options: [r`$90$`, r`$89$`, r`$100$`, r`$81$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Seuil de détection à 0,95 pour p = 0,04`, prompt: r`Un atelier a un taux de défaut $p=0{,}04$. Quel est le plus petit nombre de pièces $n$ à prélever pour que la probabilité de détecter au moins un défaut soit supérieure ou égale à $0{,}95$ ?`, type: "numeric", answer: { type: "numeric", value: 74 }, difficulty: 5 },
    { title: r`Probabilité d'au plus deux défauts sur 60 pièces`, prompt: r`Un atelier a un taux de défaut $p=0{,}05$ et on prélève $60$ pièces de façon indépendante. On note $X$ le nombre de pièces défectueuses. Quelle est la valeur de $P(X\le2)$, arrondie à $10^{-4}$ ?`, type: "qcm", options: [r`$0{,}1916$`, r`$0{,}6473$`, r`$0{,}4174$`, r`$0{,}2259$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Majoration de Tchebychev avec delta = 1`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B\left(n\,;\,\dfrac{1}{20}\right)$. En utilisant $P(\lvert X-np\rvert\ge\delta)\le\dfrac{np(1-p)}{\delta^2}$ avec $\delta=1$, exprimer la majoration obtenue en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "19*n/400", variable: "n" }, difficulty: 6 },
  ],
  "tle-probabilites-p11-s3": [
    { title: r`Espérance d'une loi binomiale`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B(10\,;\,0{,}3)$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Formule de la loi binomiale`, prompt: r`Soit $X$ une variable aléatoire suivant la loi binomiale $\mathcal B(n\,;\,p)$. Pour $k\in\{0\,;\,\dots\,;\,n\}$, $P(X=k)$ est égal à :`, type: "qcm", options: [r`$\binom nk p^{n-k}(1-p)^k$`, r`$\binom nk p^k(1-p)^{n-k}$`, r`$p^k(1-p)^{n-k}$`, r`$\binom nk p^k(1-p)^k$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance d'une loi binomiale générale`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal B(n\,;\,p)$, alors $E(X)=np$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Paramètres de $\mathcal B(5\,;\,0{,}2)$`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B(5\,;\,0{,}2)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(X)=1$`, r`$V(X)=0{,}8$`, r`$\sigma(X)=\sqrt{0{,}8}$`, r`$V(X)=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité de deux succès pour $p=\frac12$`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B\left(4\,;\,\dfrac12\right)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Variance d'une loi binomiale`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B(8\,;\,0{,}25)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Probabilité d'au moins un succès`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B\left(3\,;\,\dfrac12\right)$. Que vaut $P(X\ge 1)$ ?`, type: "qcm", options: [r`$\dfrac18$`, r`$\dfrac38$`, r`$\dfrac78$`, r`$\dfrac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Expression de $P(X\ge 1)$`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal B(n\,;\,p)$, alors $P(X\ge 1)=(1-p)^n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Symétrie pour $p=\frac12$`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B\left(6\,;\,\dfrac12\right)$. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$P(X=3)=\dfrac{5}{16}$`, r`$P(X=2)=P(X=4)$`, r`$P(X=6)=\dfrac{1}{64}$`, r`$P(X=0)=\dfrac{1}{12}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Écart type d'une loi binomiale`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B(25\,;\,0{,}2)$. Que vaut son écart type $\sigma(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Probabilité d'un intervalle de valeurs`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B\left(4\,;\,\dfrac12\right)$. Que vaut $P(1\le X\le 2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 3 },
    { title: r`Retrouver $n$ à partir de l'espérance`, prompt: r`La variable aléatoire $X$ suit une loi binomiale $\mathcal B(n\,;\,0{,}4)$ et vérifie $E(X)=12$. Que vaut $n$ ?`, type: "qcm", options: [r`$20$`, r`$18$`, r`$48$`, r`$30$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Symétrie de la loi binomiale pour $p=\frac12$`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal B\left(n\,;\,\dfrac12\right)$, alors pour tout entier $k$ tel que $0\le k\le n$, on a $P(X=k)=P(X=n-k)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Loi binomiale $\mathcal B\left(3\,;\,\frac12\right)$`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B\left(3\,;\,\dfrac12\right)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(X=0)=\dfrac18$`, r`$P(X\le 1)=\dfrac12$`, r`$P(X\ge 2)=\dfrac12$`, r`$P(X=2)=\dfrac18$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Au moins une victoire en quatre parties`, prompt: r`À un jeu, la probabilité de gagner une partie est $0{,}2$. On joue $4$ parties indépendantes et on note $X$ le nombre de victoires. Que vaut $P(X\ge 1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5904 }, difficulty: 4 },
    { title: r`Coefficient binomial et puissance de $2$`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B\left(10\,;\,\dfrac12\right)$. Que vaut $P(X=6)$ ?`, type: "qcm", options: [r`$\dfrac{105}{512}$`, r`$\dfrac{105}{256}$`, r`$\dfrac{21}{512}$`, r`$\dfrac{105}{1024}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Calcul d'une probabilité pour $p=\frac13$`, prompt: r`La variable aléatoire $X$ suit la loi binomiale $\mathcal B\left(6\,;\,\dfrac13\right)$. Que vaut $P(X=2)$ ?`, type: "qcm", options: [r`$\dfrac{20}{243}$`, r`$\dfrac{16}{729}$`, r`$\dfrac{80}{243}$`, r`$\dfrac{80}{81}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Formule d'un intervalle de valeurs`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal B(n\,;\,p)$ et si $0\le a\le b\le n$, alors $P(a\le X\le b)=P(X\le b)-P(X\le a)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Trois formules de la loi binomiale`, prompt: r`Soit $X$ une variable aléatoire suivant la loi binomiale $\mathcal B(n\,;\,p)$. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$P(X\ge a)=1-P(X\le a-1)$`, r`$P(X\ge 1)=1-(1-p)^n$`, r`$P(a\le X\le b)=P(X\le b)-P(X\le a-1)$`, r`$E(X)=np(1-p)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Nombre de lancers pour dépasser $0{,}9$`, prompt: r`On lance $n$ fois un dé équilibré, de façon indépendante. Pour quelle plus petite valeur de $n$ la probabilité d'obtenir au moins un $6$ est-elle supérieure à $0{,}9$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p11-s3": [
    { title: r`Espérance d'une loi de Bernoulli`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(0{,}3)$. Que vaut $100\times E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 1 },
    { title: r`Probabilité du succès d'une loi de Bernoulli`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(p)$. Que vaut $P(X=1)$ ?`, type: "qcm", options: [r`$1-p$`, r`$1$`, r`$p$`, r`$p(1-p)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance d'une loi de Bernoulli`, prompt: r`Vrai ou faux : si $X$ suit la loi de Bernoulli $\mathcal{B}(p)$, alors $E(X)=p$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Caractéristiques d'une loi de Bernoulli`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(p)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(X=0)=1-p$`, r`$P(X=1)=p$`, r`$E(X)=p$`, r`$V(X)=p^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Variance d'une loi de Bernoulli`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(0{,}7)$. Que vaut $100\times V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 2 },
    { title: r`Écart type d'une loi de Bernoulli`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(0{,}2)$. Que vaut $10\times\sigma(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Espérance d'une indicatrice`, prompt: r`Soit $A$ un événement de probabilité $P(A)=0{,}35$ et $I_A$ l'indicatrice de $A$. Que vaut $E(I_A)$ ?`, type: "qcm", options: [r`$0{,}65$`, r`$1$`, r`$0{,}2275$`, r`$0{,}35$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Loi d'une indicatrice`, prompt: r`Vrai ou faux : si $I_A$ est l'indicatrice d'un événement $A$, alors $I_A$ suit la loi de Bernoulli de paramètre $P(A)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Propriétés numériques d'une loi de Bernoulli`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(0{,}4)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(X)=0{,}4$`, r`$V(X)=0{,}24$`, r`$\sigma(X)=0{,}24$`, r`$P(X=1)=0{,}4$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Retrouver le paramètre à partir de la variance`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(p)$ telle que $V(X)=0{,}24$ et $p>0{,}5$. Que vaut $100p$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 3 },
    { title: r`Formule de la variance d'une loi de Bernoulli`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(p)$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$p(1-p)$`, r`$p^2$`, r`$1-p$`, r`$p^2(1-p)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Écart type d'une loi de Bernoulli`, prompt: r`Vrai ou faux : si $X$ suit la loi de Bernoulli $\mathcal{B}(p)$, alors $\sigma(X)=p(1-p)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Variance d'une indicatrice`, prompt: r`Soit $A$ un événement de probabilité $P(A)=0{,}25$ et $I_A$ son indicatrice. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(I_A)=0{,}25$`, r`$V(I_A)=0{,}1875$`, r`$I_A$ prend les valeurs $0$ et $1$`, r`$P(I_A=1)=0{,}75$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Variance d'une loi de Bernoulli peu probable`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(0{,}35)$. Que vaut $10000\times V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2275 }, difficulty: 4 },
    { title: r`Écart type d'une loi de Bernoulli à paramètre élevé`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(0{,}8)$. Que vaut $\sigma(X)$ ?`, type: "qcm", options: [r`$0{,}16$`, r`$0{,}4$`, r`$0{,}8$`, r`$0{,}2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Variance de l'indicatrice d'un événement`, prompt: r`Soit $A$ un événement de probabilité $P(A)=0{,}42$ et $I_A$ son indicatrice. Que vaut $10000\times V(I_A)$ ?`, type: "numeric", answer: { type: "numeric", value: 2436 }, difficulty: 4 },
    { title: r`Variance déduite de l'espérance`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(p)$ telle que $E(X)=0{,}3$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$0{,}7$`, r`$0{,}21$`, r`$0{,}09$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Valeurs prises par une variable de Bernoulli`, prompt: r`Vrai ou faux : une variable aléatoire de loi de Bernoulli $\mathcal{B}(p)$ ne prend que les valeurs $0$ et $1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Loi de Bernoulli équilibrée`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(0{,}5)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(X)=0{,}5$`, r`$V(X)=0{,}5$`, r`$\sigma(X)=0{,}5$`, r`$P(X=0)=0{,}5$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Maximum de la variance d'une loi de Bernoulli`, prompt: r`Soit $X$ une variable aléatoire de loi de Bernoulli $\mathcal{B}(p)$ avec $0<p<1$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$V(X)=E(X)$ pour tout $p$.`, r`$V(X)$ est minimale lorsque $p=0{,}5$.`, r`$V(X)=\bigl(E(X)\bigr)^2$ pour tout $p$.`, r`$V(X)$ est maximale lorsque $p=0{,}5$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p11-s4": [
    { title: r`Espérance d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(10\,;\,0{,}3)$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Formule de la loi binomiale`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(n\,;\,p)$. Pour tout entier $k$ compris entre $0$ et $n$, que vaut $P(X=k)$ ?`, type: "qcm", options: [r`$\binom{n}{k}p^k(1-p)^k$`, r`$\binom{n}{k}p^{n-k}(1-p)^k$`, r`$\binom{n}{k}p^k(1-p)^{n-k}$`, r`$p^k(1-p)^{n-k}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance d'une loi binomiale`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $E(X)=np$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Conditions d'un schéma de Bernoulli`, prompt: r`Une variable aléatoire $X$ suit une loi binomiale $\mathcal{B}(n\,;\,p)$ lorsque :`, type: "multi", options: [r`on répète $n$ épreuves de Bernoulli identiques et indépendantes`, r`chaque épreuve n'a que deux issues possibles, le succès et l'échec`, r`la probabilité de succès $p$ est la même à chaque épreuve`, r`les tirages sont effectués sans remise dans une urne`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(20\,;\,0{,}1)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.8 }, difficulty: 2 },
    { title: r`Probabilité d'exactement deux succès`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(5\,;\,0{,}2)$. Que vaut $10000\times P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 2048 }, difficulty: 2 },
    { title: r`Probabilité de trois succès sur quatre épreuves`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(4\,;\,0{,}5)$. Que vaut $P(X=3)$ ?`, type: "qcm", options: [r`$\frac{1}{16}$`, r`$\frac{1}{4}$`, r`$\frac{3}{8}$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Écart type d'une loi binomiale`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $\sigma(X)=np(1-p)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Indicateurs d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(10\,;\,0{,}2)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(X)=2$`, r`$V(X)=1{,}6$`, r`$\sigma(X)=1{,}6$`, r`$P(X=0)=0{,}8^{10}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Loi binomiale de paramètres $1$ et $p$`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(1\,;\,0{,}4)$. Que vaut $100\times V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 3 },
    { title: r`Probabilité d'au moins un succès`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(n\,;\,p)$. Que vaut $P(X\ge 1)$ ?`, type: "qcm", options: [r`$1-p^n$`, r`$(1-p)^n$`, r`$1-p$`, r`$1-(1-p)^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Probabilité d'au moins un succès`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $P(X\ge 1)=1-(1-p)^n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Probabilités cumulées pour trois épreuves`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(3\,;\,0{,}5)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(X=0)=\frac{1}{8}$`, r`$P(X\le 1)=\frac{1}{2}$`, r`$P(X\ge 2)=\frac{1}{2}$`, r`$P(X\ge 1)=\frac{1}{8}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Au moins un succès sur quatre épreuves`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(4\,;\,0{,}3)$. Que vaut $10000\times P(X\ge 1)$ ?`, type: "numeric", answer: { type: "numeric", value: 7599 }, difficulty: 4 },
    { title: r`Probabilité d'au plus un succès`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(3\,;\,0{,}4)$. Que vaut $P(X\le 1)$ ?`, type: "qcm", options: [r`$0{,}648$`, r`$0{,}216$`, r`$0{,}432$`, r`$0{,}352$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Au moins trois succès sur quatre épreuves`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(4\,;\,0{,}5)$. Que vaut $10000\times P(X\ge 3)$ ?`, type: "numeric", answer: { type: "numeric", value: 3125 }, difficulty: 4 },
    { title: r`Probabilité d'au moins cinq succès sur six épreuves`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(6\,;\,0{,}5)$. Que vaut $P(X\ge 5)$ ?`, type: "qcm", options: [r`$\frac{1}{64}$`, r`$\frac{6}{64}$`, r`$\frac{7}{64}$`, r`$\frac{57}{64}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Valeurs prises par une loi binomiale`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $X$ prend les valeurs $0,1,\ldots,n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Au moins deux succès sur quatre épreuves`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(4\,;\,0{,}5)$. Que vaut $10000\times P(X\ge 2)$ ?`, type: "numeric", answer: { type: "numeric", value: 6875 }, difficulty: 6 },
    { title: r`Reconnaître une probabilité binomiale`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal{B}(10\,;\,0{,}1)$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$E(X)=0{,}1$`, r`$P(X=0)=1-0{,}9^{10}$`, r`$P(X\ge 1)=1-0{,}9^{10}$`, r`$P(X\le 1)=1-0{,}9^{10}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-probabilites-p3-s0": [
    r`**Étape 1 — Identifier les issues possibles.**
Lancer un dé à six faces donne comme résultats les entiers de $1$ à $6$. L'univers est l'ensemble de toutes les issues de l'expérience.

**Étape 2 — Écrire l'univers.**
On a donc
$$\Omega=\{1;2;3;4;5;6\}.$$
L'issue $0$ n'existe pas sur un dé à six faces, et l'univers n'est jamais vide pour une expérience aléatoire.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B ajoute l'issue $0$, la proposition C oublie l'issue $6$ et la proposition D donne l'événement impossible.

> **Conclusion.** La bonne réponse est la proposition A : « $\{1;2;3;4;5;6\}$ ».`,
    r`**Étape 1 — Lister les issues de $A$.**
L'événement $A$ « obtenir un nombre pair » est formé des issues $2$, $4$ et $6$. Ainsi
$$A=\{2;4;6\}.$$

**Étape 2 — Compter les issues.**
L'ensemble $A$ contient trois éléments distincts, donc
$$\operatorname{Card}(A)=3.$$

**Étape 3 — Conclure.**
Parmi les six issues de $\Omega$, trois sont paires : le cardinal cherché est $3$. Les issues $1$, $3$ et $5$ forment l'événement contraire $\overline A$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la définition de l'événement impossible.**
L'événement impossible est l'événement qui ne peut jamais se réaliser : c'est l'ensemble vide $\varnothing$. À l'inverse, l'événement certain est l'univers $\Omega$ tout entier.

**Étape 2 — Comparer avec l'énoncé.**
L'énoncé affirme que l'événement impossible est noté $\Omega$. Or $\Omega$ contient toutes les issues possibles : c'est l'événement certain, qui se réalise à chaque expérience.

**Étape 3 — Conclure.**
L'événement impossible est $\varnothing$ et non $\Omega$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Lister les multiples de $3$ jusqu'à $12$.**
Les entiers de $1$ à $12$ divisibles par $3$ sont
$$3,\ 6,\ 9,\ 12.$$

**Étape 2 — Compter les issues favorables.**
L'événement $A$ s'écrit $A=\{3;6;9;12\}$. Il contient quatre issues, donc
$$\operatorname{Card}(A)=4.$$

**Étape 3 — Conclure.**
Quatre boules sur les douze permettent de réaliser $A$. Le nombre d'issues réalisant $A$ est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'univers $\Omega$ contient toutes les issues : il se réalise toujours, c'est l'événement certain. L'ensemble vide $\varnothing$ ne contient aucune issue : c'est l'événement impossible. Les propositions A et B sont vraies.

**Étape 2 — Vérifier la proposition C.**
Deux événements $A$ et $B$ sont incompatibles lorsque $A\cap B=\varnothing$, c'est-à-dire lorsqu'ils ne peuvent pas se réaliser simultanément. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'événement $A\cup B$ est réalisé dès que $A$ ou $B$ (ou les deux) est réalisé : c'est le « ou » inclusif. L'événement « $A$ et $B$ à la fois » est $A\cap B$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'événement certain est $\Omega$. », la proposition B : « L'événement impossible est $\varnothing$. » et la proposition C : « Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$. ».`,
    r`**Étape 1 — Définir l'événement contraire.**
L'événement contraire $\overline A$ est formé des issues de $\Omega$ qui n'appartiennent pas à $A$. Ici $\Omega=\{1;2;3;4;5;6\}$ et $A=\{2;4;6\}$.

**Étape 2 — Lister les issues restantes.**
Les issues de $\Omega$ absentes de $A$ sont $1$, $3$ et $5$. Ainsi
$$\overline A=\{1\;;\,3\;;\,5\}.$$

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A recopie $A$, la proposition C donne l'univers entier et la proposition D donne l'ensemble vide, ce qui ne peut pas être le contraire d'un événement non vide.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1;3;5\}$ ».`,
    r`**Étape 1 — Décrire $A$ puis son contraire.**
Les nombres strictement supérieurs à $14$ parmi $1$ à $20$ sont $15,16,17,18,19,20$. L'événement $\overline A$ est formé des nombres qui ne sont pas strictement supérieurs à $14$, c'est-à-dire les nombres inférieurs ou égaux à $14$.

**Étape 2 — Lister $\overline A$.**
On a donc
$$\overline A=\{1;2;\dots;14\}.$$

**Étape 3 — Conclure.**
Le cardinal cherché est $20-6=14$ : quatorze issues réalisent $\overline A$. On peut vérifier que $\operatorname{Card}(A)+\operatorname{Card}(\overline A)=6+14=20=\operatorname{Card}(\Omega)$.

> **Conclusion.** La valeur cherchée est $\boxed{14}$.`,
    r`**Étape 1 — Rappeler le sens du symbole $\cup$.**
Pour deux événements $A$ et $B$, la réunion $A\cup B$ est l'ensemble des issues qui appartiennent à $A$ ou à $B$. Elle est réalisée dès que l'un au moins des deux événements est réalisé.

**Étape 2 — Faire le lien avec le langage courant.**
L'énoncé traduit $A\cup B$ par « $A$ ou $B$ ». C'est exactement la signification de la réunion, le « ou » étant inclusif : l'issue peut appartenir aux deux événements à la fois.

**Étape 3 — Conclure.**
L'affirmation est vraie. Le « et » correspondrait, lui, à l'intersection $A\cap B$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Construire l'univers.**
Chaque lancer donne deux résultats possibles : $P$ ou $F$. Pour deux lancers successifs, une issue est un couple ordonné : premier résultat puis second résultat.

**Étape 2 — Lister les issues.**
On obtient
$$\Omega=\{(P;P);(P;F);(F;P);(F;F)\}.$$

**Étape 3 — Compter et conclure.**
Il y a $2$ choix pour le premier lancer et $2$ choix pour le second, soit $2\times2=4$ issues. Le cardinal de $\Omega$ est donc $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On a $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)-\operatorname{Card}(A\cap B)=4+5-2=7$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Par définition, $A\cup B$ est réalisé si et seulement si $A$ ou $B$ est réalisé : la proposition B est vraie. Le contraire $\overline A$ contient les issues de $\Omega$ qui ne sont pas dans $A$, soit $10-4=6$ issues : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Deux événements sont incompatibles lorsque $A\cap B=\varnothing$. Ici $\operatorname{Card}(A\cap B)=2\neq0$, donc $A$ et $B$ ne sont pas incompatibles : ils peuvent se réaliser en même temps. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Card}(A\cup B)=7$. », la proposition B : « $A\cup B$ est réalisé si et seulement si $A$ ou $B$ est réalisé. » et la proposition C : « $\overline A$ contient $6$ issues. ».`,
    r`**Étape 1 — Traduire l'intersection.**
L'événement $A\cap B$ est réalisé lorsque $A$ et $B$ sont réalisés simultanément. Ici, il faut donc que la carte tirée soit à la fois un cœur et une figure.

**Étape 2 — Écarter les autres propositions.**
La proposition A correspond à la réunion $A\cup B$ (« un cœur ou une figure »). La proposition B décrit $B\cap\overline A$ et la proposition D décrit $\overline{A\cup B}$.

**Étape 3 — Conclure et choisir.**
$A\cap B$ signifie « obtenir un cœur et une figure », ce qui correspond à la proposition C. Ce sont les figures de cœur du jeu.

> **Conclusion.** La bonne réponse est la proposition C : « obtenir un cœur et une figure ».`,
    r`**Étape 1 — Lister les issues de chaque événement.**
On a $A=\{2;4;6\}$ et $B=\{5;6\}$. La réunion $A\cup B$ rassemble les issues qui appartiennent à $A$ ou à $B$.

**Étape 2 — Écrire la réunion.**
En réunissant les deux listes et en ne répétant pas le $6$,
$$A\cup B=\{2;4;5;6\}.$$

**Étape 3 — Compter et vérifier.**
La réunion contient $4$ issues. On retrouve $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)-\operatorname{Card}(A\cap B)=3+2-1=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la définition.**
Deux événements $A$ et $B$ d'un même univers sont incompatibles lorsque aucun point de l'univers ne les réalise en même temps, c'est-à-dire lorsque $A\cap B=\varnothing$.

**Étape 2 — Interpréter en termes d'issues.**
Si $A\cap B=\varnothing$, il n'existe aucune issue appartenant à la fois à $A$ et à $B$. Une expérience ne peut donc pas réaliser simultanément $A$ et $B$.

**Étape 3 — Conclure.**
La définition donnée dans l'énoncé correspond bien à l'incompatibilité. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Analyser une question.**
Pour chaque question, il y a deux réponses possibles : oui ou non. Une issue de l'univers est donc une suite de $6$ réponses, par exemple « oui, non, oui, oui, non, non ».

**Étape 2 — Appliquer le principe multiplicatif.**
Il y a $2$ choix pour la première question, $2$ pour la deuxième, et ainsi de suite jusqu'à la sixième. Le nombre d'issues vaut donc
$$2\times2\times2\times2\times2\times2=2^6.$$

**Étape 3 — Calculer et conclure.**
On obtient $2^6=64$. L'univers contient donc $64$ issues.

> **Conclusion.** La valeur cherchée est $\boxed{64}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'univers est $\{1;2;3;4;5;6\}$ et $A=\{1;3;5\}$. Les issues qui ne sont pas dans $A$ sont $2$, $4$ et $6$, donc $\overline A=\{2;4;6\}$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La réunion $A\cup B=\{1;3;5\}\cup\{5;6\}=\{1;3;5;6\}$ : la proposition B est vraie. L'intersection $A\cap B=\{5\}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $A\cap B=\{5\}\neq\varnothing$, les événements $A$ et $B$ peuvent se réaliser en même temps (quand on obtient $5$). Ils ne sont donc pas incompatibles : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline A=\{2;4;6\}$. », la proposition B : « $A\cup B=\{1;3;5;6\}$. » et la proposition C : « $A\cap B=\{5\}$. ».`,
    r`**Étape 1 — Décrire les événements.**
La somme de deux dés varie de $2$ à $12$. L'événement $A$ « la somme vaut $2$ » est réalisé uniquement par le couple $(1;1)$, tandis que $B$ « la somme vaut $12$ » est réalisé uniquement par $(6;6)$.

**Étape 2 — Chercher l'intersection.**
Une même issue ne peut pas donner simultanément une somme égale à $2$ et une somme égale à $12$. Ainsi $A\cap B=\varnothing$.

**Étape 3 — Conclure et choisir.**
Comme $A\cap B=\varnothing$, les événements $A$ et $B$ sont incompatibles, ce qui correspond à la proposition D. Ils ne sont ni égaux, ni contraires, et $A\cap B$ n'est pas $\Omega$.

> **Conclusion.** La bonne réponse est la proposition D : « ils sont incompatibles ».`,
    r`**Étape 1 — Traduire les données en cardinaux.**
Notons $A$ l'ensemble des élèves qui étudient l'anglais et $B$ ceux qui étudient l'espagnol. On a $\operatorname{Card}(A)=18$, $\operatorname{Card}(B)=12$ et $\operatorname{Card}(A\cap B)=5$.

**Étape 2 — Calculer le cardinal de la réunion.**
Par la formule des cardinaux,
$$\operatorname{Card}(A\cup B)=18+12-5=25.$$
Ainsi $25$ élèves étudient au moins une des deux langues.

**Étape 3 — Calculer le nombre d'élèves restants.**
La classe compte $30$ élèves, donc le nombre d'élèves qui n'étudient ni l'une ni l'autre est
$$30-25=5.$$

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser la définition du contraire.**
Pour tout événement $A$, l'événement contraire $\overline A$ est constitué des issues de $\Omega$ qui n'appartiennent pas à $A$. Toute issue de $\Omega$ appartient donc soit à $A$, soit à $\overline A$, mais pas aux deux.

**Étape 2 — Traduire en termes d'ensembles.**
L'absence d'issue commune signifie $A\cap\overline A=\varnothing$ : les événements sont incompatibles. Le fait que toute issue soit dans l'un ou l'autre signifie $A\cup\overline A=\Omega$.

**Étape 3 — Conclure.**
Les deux propriétés annoncées sont vraies pour tout événement $A$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Caractériser $A\cap B$.**
Un entier est divisible par $3$ et par $5$ si et seulement s'il est divisible par leur produit $3\times5=15$, car $3$ et $5$ sont premiers entre eux. L'événement $A\cap B$ est donc formé des multiples de $15$ compris entre $1$ et $100$.

**Étape 2 — Lister les multiples de $15$.**
On a
$$15,\ 30,\ 45,\ 60,\ 75,\ 90.$$
Le multiple suivant, $105$, dépasse $100$.

**Étape 3 — Compter.**
Il y a $6$ entiers qui réalisent l'intersection $A\cap B$. Le cardinal cherché est donc $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $A\subset B$, tout élément de $A$ appartient à $B$, donc $A\cap B=A$ : la proposition A est vraie. Les événements $A$ et $\overline A$ sont disjoints et recouvrent $\Omega$, donc $A\cup\overline A=\Omega$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Le contraire du contraire de $A$ est l'ensemble des issues qui ne sont pas dans $\overline A$, c'est-à-dire celles qui sont dans $A$. Ainsi $\overline{\overline A}=A$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le contraire d'une réunion est l'intersection des contraires (règles de De Morgan) : $\overline{A\cup B}=\overline A\cap\overline B$, et non $\overline A\cup\overline B$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A\subset B$, alors $A\cap B=A$. », la proposition B : « $A\cup\overline A=\Omega$. » et la proposition C : « $\overline{\overline A}=A$. ».`,
  ],
  "tle-probabilites-p3-s1": [
    r`**Étape 1 — Rappeler les axiomes d'une loi de probabilité.**
Une loi de probabilité sur un univers fini $\Omega=\{\omega_1;\dots;\omega_m\}$ associe à chaque événement une probabilité telle que $P(\Omega)=1$, $P(\varnothing)=0$, et telle que la probabilité d'une réunion d'événements deux à deux incompatibles soit la somme de leurs probabilités.

**Étape 2 — Appliquer aux issues.**
Les issues $\omega_1,\dots,\omega_m$ sont deux à deux incompatibles et leur réunion est $\Omega$. La règle d'additivité donne donc
$$P(\omega_1)+P(\omega_2)+\dots+P(\omega_m)=P(\Omega)=1.$$

**Étape 3 — Choisir la proposition.**
La somme des probabilités des issues vaut $1$, ce qui est la proposition B. La proposition A donnerait une loi nulle, la proposition C confond probabilité d'un événement et événement certain, et la proposition D donnerait une somme supérieure à $1$ dès que $\Omega$ a plus d'une issue.

> **Conclusion.** La bonne réponse est la proposition B : « la somme des probabilités des issues de $\Omega$ vaut $1$ ».`,
    r`**Étape 1 — Utiliser la partition $\{A;\overline A\}$.**
Pour tout événement $A$, les événements $A$ et $\overline A$ sont incompatibles et leur réunion est l'univers $\Omega$. L'additivité donne donc
$$P(A)+P(\overline A)=P(\Omega)=1.$$

**Étape 2 — Isoler $P(\overline A)$.**
On en déduit la formule du cours
$$P(\overline A)=1-P(A).$$
Ici $P(A)=0{,}35$, donc $P(\overline A)=1-0{,}35$.

**Étape 3 — Calculer.**
On obtient
$$P(\overline A)=0{,}65.$$
On vérifie la cohérence : $0{,}35+0{,}65=1$ et les deux probabilités sont bien comprises entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}65}$.`,
    r`**Étape 1 — Vérifier $P(\Omega)=1$.**
L'événement certain $\Omega$ est réalisé par toutes les issues. La somme des probabilités de toutes les issues vaut $1$, donc $P(\Omega)=1$.

**Étape 2 — Vérifier $P(\varnothing)=0$.**
L'événement impossible $\varnothing$ ne contient aucune issue. Une somme vide est nulle, ou encore $\varnothing$ est le contraire de $\Omega$, donc
$$P(\varnothing)=1-P(\Omega)=1-1=0.$$

**Étape 3 — Conclure.**
Les deux égalités annoncées sont vraies pour toute loi de probabilité sur un univers fini. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire la condition de normalisation.**
Les issues $\omega_1$, $\omega_2$, $\omega_3$, $\omega_4$ sont deux à deux incompatibles et forment une partition de $\Omega$. Leur somme de probabilités doit donc être égale à $1$ :
$$P(\omega_1)+P(\omega_2)+P(\omega_3)+P(\omega_4)=1.$$

**Étape 2 — Remplacer les valeurs connues.**
On a
$$0{,}2+0{,}3+0{,}4+P(\omega_4)=1,$$
soit $0{,}9+P(\omega_4)=1$.

**Étape 3 — Résoudre.**
Ainsi $P(\omega_4)=1-0{,}9=0{,}1$. Cette valeur est comprise entre $0$ et $1$, donc la loi est bien valide.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Toute probabilité est comprise entre $0$ et $1$ : la proposition A est vraie. De plus $A$ et $\overline A$ sont incompatibles et de réunion $\Omega$, donc $P(A)+P(\overline A)=1$ et $P(\overline A)=1-P(A)$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $A$ et $B$ sont incompatibles, c'est-à-dire $A\cap B=\varnothing$, l'axiome d'additivité s'applique exactement : $P(A\cup B)=P(A)+P(B)$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'événement impossible est $\varnothing$ et sa probabilité vaut $0$, pas $1$ : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout événement $A$, $0\le P(A)\le 1$. », la proposition B : « Pour tout événement $A$, $P(\overline A)=1-P(A)$. » et la proposition C : « Si $A$ et $B$ sont incompatibles, alors $P(A\cup B)=P(A)+P(B)$. ».`,
    r`**Étape 1 — Vérifier l'incompatibilité.**
L'énoncé précise que $A$ et $B$ sont incompatibles, c'est-à-dire que $A\cap B=\varnothing$. On peut donc appliquer l'additivité sans retrancher d'intersection.

**Étape 2 — Appliquer l'additivité.**
On a
$$P(A\cup B)=P(A)+P(B)=0{,}3+0{,}5=0{,}8.$$

**Étape 3 — Choisir la proposition.**
Le résultat $0{,}8$ correspond à la proposition C. La proposition A correspondrait à un produit $0{,}3\times0{,}5$, la proposition B à la différence des probabilités et la proposition D à $1-0{,}35$. La valeur $0{,}8$ est bien dans $[0;1]$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}8$ ».`,
    r`**Étape 1 — Utiliser l'événement contraire.**
Les événements $B$ et $\overline B$ sont incompatibles et leur réunion vaut $\Omega$. L'additivité donne
$$P(B)+P(\overline B)=P(\Omega)=1.$$

**Étape 2 — Isoler $P(\overline B)$.**
On obtient $P(\overline B)=1-P(B)$. En remplaçant $P(B)$ par $0{,}42$ :
$$P(\overline B)=1-0{,}42=0{,}58.$$

**Étape 3 — Contrôler le résultat.**
La somme $0{,}42+0{,}58=1$ et $P(\overline B)$ est bien compris entre $0$ et $1$. Le résultat est cohérent avec le cours.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}58}$.`,
    r`**Étape 1 — Rappeler le cas d'égalité.**
L'égalité $P(A\cup B)=P(A)+P(B)$ est vraie lorsque $A$ et $B$ sont incompatibles, car alors $P(A\cap B)=0$.

**Étape 2 — Chercher un contre-exemple.**
Si $A$ et $B$ ne sont pas incompatibles, l'intersection est comptée deux fois dans la somme $P(A)+P(B)$. Par exemple, avec un dé équilibré, $A=\{2;4;6\}$ et $B=\{1;3;5\}$ sont incompatibles, mais si $B=\{4;5;6\}$ alors $P(A\cup B)=\dfrac46$ tandis que $P(A)+P(B)=\dfrac36+\dfrac36=1$.

**Étape 3 — Conclure.**
L'égalité n'est pas vraie pour tous les couples d'événements : elle nécessite l'incompatibilité. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Écrire la condition de somme égale à $1$.**
Les quatre issues sont deux à deux incompatibles et leur réunion est $\Omega$, donc
$$P(\omega_1)+P(\omega_2)+P(\omega_3)+P(\omega_4)=1.$$

**Étape 2 — Sommer les valeurs connues.**
On a
$$0{,}1+0{,}2+0{,}3+P(\omega_4)=1,$$
soit $0{,}6+P(\omega_4)=1$.

**Étape 3 — Résoudre et vérifier.**
On trouve $P(\omega_4)=1-0{,}6=0{,}4$. La valeur est dans $[0;1]$ et la somme $0{,}1+0{,}2+0{,}3+0{,}4$ vaut bien $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On additionne les quatre probabilités : $0{,}1+0{,}25+0{,}15+0{,}5=1$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
L'événement $\{1;3\}$ est la réunion des événements incompatibles $\{1\}$ et $\{3\}$, donc sa probabilité vaut $0{,}1+0{,}15=0{,}25$ : la proposition B est vraie. De même, $P(\{2;4\})=P(2)+P(4)=0{,}25+0{,}5=0{,}75$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On calcule $P(\{1;2\})=0{,}1+0{,}25=0{,}35$, et non $0{,}5$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme des quatre probabilités vaut $1$. », la proposition B : « La probabilité de $\{1;3\}$ vaut $0{,}25$. » et la proposition C : « La probabilité de $\{2;4\}$ vaut $0{,}75$. ».`,
    r`**Étape 1 — Utiliser la partition de $\Omega$.**
Les événements $A$, $B$ et $C$ sont deux à deux incompatibles et leur réunion est $\Omega$. L'additivité généralisée donne
$$P(A)+P(B)+P(C)=P(\Omega)=1.$$

**Étape 2 — Remplacer les données.**
On obtient
$$0{,}2+0{,}35+P(C)=1,$$
soit $0{,}55+P(C)=1$.

**Étape 3 — Résoudre et choisir.**
Ainsi $P(C)=1-0{,}55=0{,}45$, ce qui correspond à la proposition B. La proposition A oublie de retrancher $0{,}2$, la proposition C arrondit et la proposition D recopie $P(B)$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}45$ ».`,
    r`**Étape 1 — Traduire « ni $A$ ni $B$ ».**
L'événement « ni $A$ ni $B$ » est le contraire de la réunion $A\cup B$. Sa probabilité vaut donc
$$P(\overline{A\cup B})=1-P(A\cup B).$$

**Étape 2 — Calculer $P(A\cup B)$.**
Comme $A$ et $B$ sont incompatibles, l'additivité s'applique :
$$P(A\cup B)=P(A)+P(B)=0{,}6+0{,}25=0{,}85.$$

**Étape 3 — Calculer la probabilité demandée.**
On en déduit
$$P(\overline{A\cup B})=1-0{,}85=0{,}15.$$
La valeur est bien comprise entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}15}$.`,
    r`**Étape 1 — Utiliser l'axiome d'additivité.**
Si $A$ et $B$ sont incompatibles, $P(A\cup B)=P(A)+P(B)$. Comme $A\cup B$ est un événement, sa probabilité est comprise entre $0$ et $1$, et ses deux termes sont positifs.

**Étape 2 — Montrer l'encadrement.**
On a $P(A)\ge0$ par définition, et comme $P(B)\ge0$, $P(A)\le P(A)+P(B)=P(A\cup B)\le1$. Ainsi
$$0\le P(A)\le1.$$

**Étape 3 — Conclure.**
Ce raisonnement vaut pour tout événement $A$ : l'encadrement annoncé est une propriété générale des lois de probabilité. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire la somme des probabilités.**
Les trois issues sont deux à deux incompatibles et forment une partition de $\Omega$. Donc
$$P(\omega_1)+P(\omega_2)+P(\omega_3)=1.$$

**Étape 2 — Remplacer par les expressions en $x$.**
On obtient
$$x+x+2x=1,$$
soit $4x=1$.

**Étape 3 — Résoudre puis calculer $P(\omega_3)$.**
Ainsi $x=\dfrac14=0{,}25$. La probabilité demandée est $P(\omega_3)=2x=2\times0{,}25=0{,}5$. On vérifie que $0{,}25+0{,}25+0{,}5=1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Comme $A$ et $B$ sont incompatibles, $P(A\cup B)=P(A)+P(B)=0{,}2+0{,}45=0{,}65$ : la proposition A est vraie. De plus $P(\overline A)=1-P(A)=1-0{,}2=0{,}8$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
L'incompatibilité signifie $A\cap B=\varnothing$, donc $P(A\cap B)=P(\varnothing)=0$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $P(\overline{A\cup B})=1-P(A\cup B)=1-0{,}65=0{,}35$, et non $0{,}45$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cup B)=0{,}65$ », la proposition B : « $P(\overline A)=0{,}8$ » et la proposition C : « $P(A\cap B)=0$ ».`,
    r`**Étape 1 — Écrire la condition de normalisation.**
La somme des probabilités des quatre issues vaut $1$ :
$$2x+x+3x+4x=1.$$

**Étape 2 — Résoudre l'équation.**
On obtient $10x=1$, donc
$$x=\frac{1}{10}=0{,}1.$$

**Étape 3 — Calculer $P(\omega_4)$ et choisir.**
Comme $P(\omega_4)=4x$, on trouve $P(\omega_4)=4\times0{,}1=0{,}4$, ce qui correspond à la proposition A. La proposition B donne $x$, la proposition C donne $2x$ et la proposition D donne $3x$. On vérifie que $0{,}2+0{,}1+0{,}3+0{,}4=1$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}4$ ».`,
    r`**Étape 1 — Utiliser la somme égale à $1$.**
Les trois issues forment une partition de $\Omega$, donc
$$P(\omega_1)+P(\omega_2)+P(\omega_3)=1.$$

**Étape 2 — Remplacer les valeurs connues.**
On a
$$0{,}5+0{,}3+P(\omega_3)=1,$$
soit $0{,}8+P(\omega_3)=1$.

**Étape 3 — Calculer.**
On obtient $P(\omega_3)=1-0{,}8=0{,}2$. La valeur est dans $[0;1]$ et la somme des trois probabilités vaut bien $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}2}$.`,
    r`**Étape 1 — Utiliser le contraire.**
Pour tout événement $A$, les événements $A$ et $\overline A$ sont incompatibles et leur réunion est $\Omega$. L'additivité donne
$$P(A)+P(\overline A)=P(\Omega).$$

**Étape 2 — Remplacer $P(\Omega)$.**
Une loi de probabilité vérifie $P(\Omega)=1$, donc
$$P(A)+P(\overline A)=1.$$

**Étape 3 — Conclure.**
Cette égalité est vraie pour tout événement $A$ de l'univers. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Traduire la première relation.**
Les événements $A$ et $B$ sont incompatibles, donc $P(A\cup B)=P(A)+P(B)=0{,}6$. En utilisant $P(A)=2P(B)$, on obtient
$$2P(B)+P(B)=0{,}6.$$

**Étape 2 — Résoudre.**
Ainsi $3P(B)=0{,}6$, donc $P(B)=0{,}2$. On en déduit $P(A)=2\times0{,}2=0{,}4$. Les propositions A et B sont vraies.

**Étape 3 — Vérifier C et réfuter D.**
On a $P(\overline A)=1-0{,}4=0{,}6$ : la proposition C est vraie. En revanche $P(\overline B)=1-0{,}2=0{,}8$, et non $0{,}4$ : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A)=0{,}4$ », la proposition B : « $P(B)=0{,}2$ » et la proposition C : « $P(\overline A)=0{,}6$ ».`,
    r`**Étape 1 — Calculer la somme des trois premières probabilités.**
On a
$$P(\omega_1)+P(\omega_2)+P(\omega_3)=0{,}1+0{,}15+0{,}25=0{,}5.$$
La somme totale valant $1$, il reste
$$P(\omega_4)+P(\omega_5)=1-0{,}5=0{,}5.$$

**Étape 2 — Utiliser la relation donnée.**
Comme $P(\omega_4)=3P(\omega_5)$, on obtient
$$3P(\omega_5)+P(\omega_5)=0{,}5,$$
soit $4P(\omega_5)=0{,}5$ et $P(\omega_5)=0{,}125$.

**Étape 3 — Calculer $P(\omega_4)$.**
On en déduit
$$P(\omega_4)=3\times0{,}125=0{,}375.$$
On vérifie que $0{,}1+0{,}15+0{,}25+0{,}375+0{,}125=1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}375}$.`,
  ],
  "tle-probabilites-p3-s2": [
    r`**Étape 1 — Dénombrer les issues de la réunion.**
Dans le cas général, $A$ et $B$ peuvent avoir des issues communes. La somme $P(A)+P(B)$ compte donc deux fois la probabilité de l'intersection $A\cap B$.

**Étape 2 — Retrancher le surplus.**
Pour ne compter chaque issue qu'une seule fois, il faut retirer une fois $P(A\cap B)$ :
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A est le cas particulier où $A$ et $B$ sont incompatibles, la proposition C définirait l'indépendance et la proposition D ne correspond à aucune formule générale.

> **Conclusion.** La bonne réponse est la proposition B : « $P(A)+P(B)-P(A\cap B)$ ».`,
    r`**Étape 1 — Écrire la formule de réunion.**
Pour tous événements $A$ et $B$,
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Remplacer les données.**
On a $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}2$, donc
$$P(A\cup B)=0{,}5+0{,}4-0{,}2.$$

**Étape 3 — Calculer et contrôler.**
On trouve $P(A\cup B)=0{,}7$. La valeur est comprise entre $0$ et $1$ et elle est supérieure à $P(A)$ et à $P(B)$, ce qui est cohérent puisqu'une réunion contient chacun des deux événements.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}7}$.`,
    r`**Étape 1 — Démontrer la formule.**
On écrit $B=(A\cap B)\cup(\overline A\cap B)$, réunion d'événements incompatibles, donc $P(\overline A\cap B)=P(B)-P(A\cap B)$. Ensuite $A\cup B=A\cup(\overline A\cap B)$, réunion incompatible, d'où
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Reconnaître l'énoncé.**
La formule obtenue est exactement celle proposée dans l'énoncé, valable pour tous événements $A$ et $B$ d'un même univers.

**Étape 3 — Conclure.**
L'affirmation est vraie. Elle se généralise au cas où $A$ et $B$ sont incompatibles : alors $P(A\cap B)=0$ et on retrouve l'additivité.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule de réunion.**
On sait que
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Substituer les valeurs.**
Avec $P(A)=0{,}6$, $P(B)=0{,}3$ et $P(A\cap B)=0{,}1$, on obtient
$$P(A\cup B)=0{,}6+0{,}3-0{,}1=0{,}8.$$

**Étape 3 — Vérifier la cohérence.**
L'intersection a une probabilité inférieure à celle de $A$ et de $B$, et la réunion obtenue $0{,}8$ est bien supérieure à $0{,}6$ et $0{,}3$ tout en restant inférieure à $1$. Le résultat est valide.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}8}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La formule de réunion $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ est vraie pour tous événements $A$ et $B$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Si $A\cap B=\varnothing$, alors $P(A\cap B)=0$ et la formule donne $P(A\cup B)=P(A)+P(B)$ : la proposition B est vraie. Si $A\subset B$, les issues de $A$ sont parmi celles de $B$, donc $P(A)\le P(B)$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $A\subset A\cup B$, on a au contraire $P(A)\le P(A\cup B)$, et non l'inverse. Par exemple, avec $P(A)=0{,}3$ et $P(B)=0{,}4$ incompatibles, $P(A\cup B)=0{,}7>0{,}3$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. », la proposition B : « Si $A\cap B=\varnothing$, alors $P(A\cup B)=P(A)+P(B)$. » et la proposition C : « Si $A\subset B$, alors $P(A)\le P(B)$. ».`,
    r`**Étape 1 — Poser la formule.**
La formule de réunion s'écrit
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Calculer.**
Ici $P(A)=0{,}7$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}3$, donc
$$P(A\cup B)=0{,}7+0{,}5-0{,}3=0{,}9.$$

**Étape 3 — Choisir la proposition.**
Le résultat $0{,}9$ correspond à la proposition C. La proposition B oublie de retrancher l'intersection, la proposition A recopie $P(A)$ et la proposition D correspondrait à une réunion certaine, ce qui n'est pas le cas ici. La valeur obtenue reste inférieure à $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}9$ ».`,
    r`**Étape 1 — Isoler l'intersection.**
De la formule $P(A\cup B)=P(A)+P(B)-P(A\cap B)$, on tire
$$P(A\cap B)=P(A)+P(B)-P(A\cup B).$$

**Étape 2 — Remplacer les données.**
On a $P(A)=0{,}5$, $P(B)=0{,}6$ et $P(A\cup B)=0{,}8$, donc
$$P(A\cap B)=0{,}5+0{,}6-0{,}8.$$

**Étape 3 — Calculer.**
On obtient $P(A\cap B)=0{,}3$. Cette valeur est bien inférieure à $P(A)$ et à $P(B)$, et la réunion obtenue en reportant vaut $0{,}5+0{,}6-0{,}3=0{,}8$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}3}$.`,
    r`**Étape 1 — Écrire la formule de réunion.**
Pour tous événements $A$ et $B$,
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Réarranger.**
En transposant $P(A\cap B)$ et $P(A\cup B)$, on obtient
$$P(A\cap B)=P(A)+P(B)-P(A\cup B).$$

**Étape 3 — Conclure.**
Cette égalité est une simple transformation de la formule de réunion, valable pour tous événements $A$ et $B$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'incompatibilité.**
Comme $A\cap B=\varnothing$, on a $P(A\cap B)=0$. La formule de réunion se réduit donc à l'additivité :
$$P(A\cup B)=P(A)+P(B).$$

**Étape 2 — Isoler $P(B)$.**
On a $P(B)=P(A\cup B)-P(A)$.

**Étape 3 — Calculer.**
Avec $P(A\cup B)=0{,}7$ et $P(A)=0{,}4$,
$$P(B)=0{,}7-0{,}4=0{,}3.$$
La valeur est dans $[0;1]$ et $P(A)+P(B)=0{,}4+0{,}3=0{,}7$ redonne bien la réunion.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}3}$.`,
    r`**Étape 1 — Calculer l'intersection.**
La formule de réunion donne
$$P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}5+0{,}4-0{,}7=0{,}2.$$
La proposition A est vraie.

**Étape 2 — Calculer les différences.**
On a $P(A\cap\overline B)=P(A)-P(A\cap B)=0{,}5-0{,}2=0{,}3$ : la proposition B est vraie. De même $P(B\cap\overline A)=P(B)-P(A\cap B)=0{,}4-0{,}2=0{,}2$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le contraire de la réunion a pour probabilité
$$P(\overline{A\cup B})=1-P(A\cup B)=1-0{,}7=0{,}3,$$
et non $0{,}4$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}2$ », la proposition B : « $P(A\cap\overline B)=0{,}3$ » et la proposition C : « $P(B\cap\overline A)=0{,}2$ ».`,
    r`**Étape 1 — Écrire la formule.**
On a
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Isoler l'intersection.**
On en déduit
$$P(A\cap B)=P(A)+P(B)-P(A\cup B).$$

**Étape 3 — Calculer et choisir.**
Ici $P(A\cap B)=0{,}6+0{,}45-0{,}8=0{,}25$, ce qui correspond à la proposition D. La proposition A oublie $P(B)$, la proposition B correspond à $P(A)-P(B)$ et la proposition C à $P(A)+P(B)-1$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}25$ ».`,
    r`**Étape 1 — Appliquer la formule de réunion.**
Pour tous événements $A$ et $B$,
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Remplacer les valeurs.**
On a $P(A)=0{,}55$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}15$, donc
$$P(A\cup B)=0{,}55+0{,}4-0{,}15.$$

**Étape 3 — Calculer.**
On obtient $P(A\cup B)=0{,}8$. La valeur est inférieure à $1$, et l'intersection $0{,}15$ est bien inférieure à $P(A)$ et à $P(B)$, donc les données sont cohérentes.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}8}$.`,
    r`**Étape 1 — Utiliser l'inclusion.**
Si $A\subset B$, tout point de $A$ appartient à $B$, donc $A\cup B=B$.

**Étape 2 — Passer aux probabilités.**
En appliquant $P$ à l'égalité d'événements $A\cup B=B$, on obtient
$$P(A\cup B)=P(B).$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie. On peut aussi le voir avec la formule de réunion : si $A\subset B$, alors $A\cap B=A$ et $P(A\cup B)=P(A)+P(B)-P(A)=P(B)$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Isoler $P(B)$.**
La formule de réunion donne
$$P(A\cup B)=P(A)+P(B)-P(A\cap B),$$
donc
$$P(B)=P(A\cup B)-P(A)+P(A\cap B).$$

**Étape 2 — Remplacer les données.**
On a $P(A\cup B)=0{,}9$, $P(A)=0{,}6$ et $P(A\cap B)=0{,}2$, donc
$$P(B)=0{,}9-0{,}6+0{,}2.$$

**Étape 3 — Calculer et vérifier.**
On trouve $P(B)=0{,}5$. En reportant, $P(A)+P(B)-P(A\cap B)=0{,}6+0{,}5-0{,}2=0{,}9$, ce qui redonne bien la réunion.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $A\subset B$, alors $A\cap B=A$, donc $P(A\cap B)=P(A)=0{,}3$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
De même $A\cup B=B$, donc $P(A\cup B)=P(B)=0{,}7$ : la proposition B est vraie. Enfin $B\cap\overline A$ est la partie de $B$ qui n'est pas dans $A$, donc
$$P(B\cap\overline A)=P(B)-P(A\cap B)=0{,}7-0{,}3=0{,}4,$$
ce qui rend la proposition C vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $A\subset B$, on a $A\cap\overline B=\varnothing$, donc $P(A\cap\overline B)=0$ et non $0{,}3$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}3$ », la proposition B : « $P(A\cup B)=0{,}7$ » et la proposition C : « $P(B\cap\overline A)=0{,}4$ ».`,
    r`**Étape 1 — Écrire la formule.**
On a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 2 — Isoler l'intersection.**
Ainsi
$$P(A\cap B)=P(A)+P(B)-P(A\cup B).$$

**Étape 3 — Calculer et choisir.**
On obtient $P(A\cap B)=0{,}75+0{,}6-0{,}9=0{,}45$, ce qui correspond à la proposition A. La proposition B est $0{,}75-0{,}6$, la proposition C est $0{,}9-0{,}75+0{,}6$ et la proposition D est $1-0{,}45$. La valeur $0{,}45$ est bien inférieure à $P(A)$ et à $P(B)$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}45$ ».`,
    r`**Étape 1 — Calculer l'intersection.**
La formule de réunion donne
$$P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}55+0{,}4-0{,}75=0{,}2.$$

**Étape 2 — Passer au contraire.**
L'événement $\overline{A\cap B}$ est le contraire de $A\cap B$, donc sa probabilité vaut
$$P(\overline{A\cap B})=1-P(A\cap B).$$

**Étape 3 — Calculer.**
On trouve
$$P(\overline{A\cap B})=1-0{,}2=0{,}8.$$
On peut aussi écrire $\overline{A\cap B}=\overline A\cup\overline B$, ce qui donne le même résultat par la réunion des contraires.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}8}$.`,
    r`**Étape 1 — Encadrer la réunion.**
Toute probabilité est inférieure ou égale à $1$, donc
$$P(A\cup B)\le1.$$

**Étape 2 — Utiliser la formule de réunion.**
On a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. En remplaçant $P(A\cup B)$ par son majorant $1$, on obtient
$$P(A)+P(B)-P(A\cap B)\le1.$$

**Étape 3 — Isoler l'intersection.**
Ainsi $P(A\cap B)\ge P(A)+P(B)-1=0{,}7+0{,}6-1=0{,}3$. L'inégalité annoncée est donc vraie. On ne peut pas avoir $P(A\cap B)<0{,}3$, sinon la réunion dépasserait $1$, ce qui est impossible.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La formule de réunion donne $P(A\cup B)=0{,}8+0{,}5-0{,}4=0{,}9$ : la proposition A est vraie. Ensuite
$$P(A\cap\overline B)=P(A)-P(A\cap B)=0{,}8-0{,}4=0{,}4,$$
 donc la proposition B est vraie.

**Étape 2 — Vérifier la proposition D.**
De même,
$$P(B\cap\overline A)=P(B)-P(A\cap B)=0{,}5-0{,}4=0{,}1,$$
 donc la proposition D est vraie.

**Étape 3 — Réfuter la proposition C.**
Le contraire de la réunion a pour probabilité
$$P(\overline{A\cup B})=1-P(A\cup B)=1-0{,}9=0{,}1,$$
et non $0{,}2$. La proposition C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cup B)=0{,}9$ », la proposition B : « $P(A\cap\overline B)=0{,}4$ » et la proposition D : « $P(B\cap\overline A)=0{,}1$ ».`,
    r`**Étape 1 — Calculer l'intersection.**
La formule de réunion donne
$$P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}6+0{,}5-0{,}8=0{,}3.$$

**Étape 2 — Utiliser les lois de De Morgan.**
Le contraire de $A\cap B$ est la réunion des contraires :
$$\overline{A\cap B}=\overline A\cup\overline B.$$

**Étape 3 — Calculer.**
On en déduit
$$P(\overline A\cup\overline B)=P(\overline{A\cap B})=1-P(A\cap B)=1-0{,}3=0{,}7.$$
Le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}7}$.`,
  ],
  "tle-probabilites-p3-s3": [
    r`**Étape 1 — Rappeler l'hypothèse d'équiprobabilité.**
Si les $m$ issues de $\Omega$ ont la même probabilité, chacune vaut $\dfrac{1}{m}$ car la somme des probabilités vaut $1$.

**Étape 2 — Additionner les issues favorables.**
Un événement $A$ contenant $\operatorname{Card}(A)$ issues a donc pour probabilité
$$P(A)=\operatorname{Card}(A)\times\frac{1}{\operatorname{Card}(\Omega)}=\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}.$$

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A donne le cardinal du contraire, la proposition C multiplierait au lieu de diviser et la proposition D donnerait la probabilité d'une issue et non celle de $A$.

> **Conclusion.** La bonne réponse est la proposition B : « $P(A)=\dfrac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$ ».`,
    r`**Étape 1 — Identifier l'univers et l'événement.**
Le dé étant équilibré, les six issues sont équiprobables : $\operatorname{Card}(\Omega)=6$. L'événement $A$ « obtenir un nombre pair » est $A=\{2;4;6\}$, donc $\operatorname{Card}(A)=3$.

**Étape 2 — Appliquer la formule.**
On obtient
$$P(A)=\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}=\frac{3}{6}.$$

**Étape 3 — Simplifier.**
Ainsi $P(A)=\dfrac12=0{,}5$. On peut le vérifier en remarquant que trois issues sur six sont favorables, soit une chance sur deux.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Rappeler la condition nécessaire.**
La formule $P(A)=\dfrac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$ suppose que toutes les issues de $\Omega$ ont la même probabilité. Elle ne découle pas des axiomes généraux d'une loi de probabilité.

**Étape 2 — Donner un contre-exemple.**
On considère un dé truqué tel que $P(1)=\dfrac12$ et $P(2)=P(3)=P(4)=P(5)=P(6)=\dfrac{1}{10}$. Pour $A=\{2;4;6\}$, on a $P(A)=\dfrac{3}{10}$, alors que $\dfrac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}=\dfrac{3}{6}=\dfrac12$.

**Étape 3 — Conclure.**
La formule du cardinal ne s'applique pas à toute loi : elle exige l'équiprobabilité. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Compter les issues.**
Un jeu de $32$ cartes contient $4$ rois. Le tirage se faisant au hasard, les $32$ cartes sont équiprobables : $\operatorname{Card}(\Omega)=32$. L'événement $A$ « obtenir un roi » a pour cardinal $4$.

**Étape 2 — Appliquer la formule.**
On a
$$P(A)=\frac{4}{32}.$$

**Étape 3 — Simplifier et conclure.**
En divisant numérateur et dénominateur par $4$, on obtient $P(A)=\dfrac18=0{,}125$. Il y a bien une chance sur huit de tirer un roi.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}125}$.`,
    r`**Étape 1 — Vérifier l'équiprobabilité.**
Le dé est équilibré, donc $\operatorname{Card}(\Omega)=6$ et chaque issue a pour probabilité $\dfrac16$. On peut appliquer la formule du cardinal.

**Étape 2 — Vérifier les propositions A et B.**
L'événement $A=\{2;4;6\}$ contient $3$ issues, donc $P(A)=\dfrac36=\dfrac12$ : la proposition A est vraie. De même $B=\{1;2;3\}$ contient $3$ issues, donc $P(B)=\dfrac36=\dfrac12$ : la proposition B est vraie.

**Étape 3 — Vérifier C et D.**
L'intersection est $A\cap B=\{2\}$, de cardinal $1$, donc $P(A\cap B)=\dfrac16\neq\dfrac13$ : la proposition C est fausse. La réunion est $A\cup B=\{1;2;3;4;6\}$, de cardinal $5$, donc $P(A\cup B)=\dfrac56$ : la proposition D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A)=\dfrac12$ », la proposition B : « $P(B)=\dfrac12$ » et la proposition D : « $P(A\cup B)=\dfrac56$ ».`,
    r`**Étape 1 — Identifier l'univers et ses issues.**
Les boules sont indiscernables au toucher et le tirage se fait au hasard, donc les $8$ boules sont équiprobables. L'univers a pour cardinal $3+5=8$.

**Étape 2 — Compter les issues favorables.**
L'événement $R$ « obtenir une boule rouge » contient $3$ issues, donc
$$P(R)=\frac{3}{8}.$$

**Étape 3 — Choisir la proposition.**
Le résultat $\dfrac38$ correspond à la proposition C. La proposition A est la probabilité d'obtenir une boule bleue, la proposition B inverserait numérateur et dénominateur et la proposition D oublierait des boules.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac38$ ».`,
    r`**Étape 1 — Décrire une issue.**
Une issue est un couple ordonné $(i;j)$ où $i$ est le résultat du premier dé et $j$ celui du second. Chaque dé a $6$ faces, donc il y a $6\times6=36$ issues équiprobables.

**Étape 2 — Lister les couples de somme $7$.**
Les couples favorables sont
$$(1;6),\ (2;5),\ (3;4),\ (4;3),\ (5;2),\ (6;1).$$

**Étape 3 — Compter.**
Il y a $6$ couples favorables sur $36$. La probabilité correspondante vaudrait $\dfrac{6}{36}=\dfrac16$, mais la question demande le nombre d'issues favorables, qui est $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Calculer la probabilité de $A=\{2;4;6\}$.**
Les événements $\{2\}$, $\{4\}$ et $\{6\}$ sont incompatibles et ont chacun pour probabilité $\dfrac{1}{10}$. Donc
$$P(A)=P(2)+P(4)+P(6)=\frac{1}{10}+\frac{1}{10}+\frac{1}{10}=\frac{3}{10}.$$

**Étape 2 — Comparer au quotient des cardinaux.**
Le quotient $\dfrac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$ vaut $\dfrac{3}{6}=\dfrac12$.

**Étape 3 — Conclure.**
On a $\dfrac{3}{10}\neq\dfrac12$ : la formule du cardinal ne s'applique pas car le dé est truqué et les issues ne sont pas équiprobables. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Compter les issues.**
Un jeu de $32$ cartes contient $8$ cœurs (l'as, le roi, la dame, le valet et les quatre cartes numérotées de chaque couleur). Le tirage au hasard rend les $32$ cartes équiprobables.

**Étape 2 — Appliquer la formule.**
La probabilité d'obtenir un cœur vaut
$$P(C)=\frac{8}{32}.$$

**Étape 3 — Simplifier.**
On obtient $P(C)=\dfrac14=0{,}25$. On pouvait aussi remarquer que les quatre couleurs sont symétriques, donc chacune a une chance sur quatre.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'urne contient $2+3+5=10$ boules équiprobables. Donc $P(R)=\dfrac{2}{10}=0{,}2$ : la proposition A est vraie. De même $P(V)=\dfrac{3}{10}=0{,}3$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Ne pas obtenir une boule bleue signifie obtenir une boule rouge ou verte. Il y a $2+3=5$ boules concernées, donc
$$P(\overline B)=\frac{5}{10}=0{,}5.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La probabilité d'obtenir une boule bleue vaut $\dfrac{5}{10}=0{,}5$, et non $0{,}6$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La probabilité d'obtenir une boule rouge vaut $0{,}2$. », la proposition B : « La probabilité d'obtenir une boule verte vaut $0{,}3$. » et la proposition C : « La probabilité de ne pas obtenir une boule bleue vaut $0{,}5$. ».`,
    r`**Étape 1 — Compter les issues favorables.**
Il y a $36$ issues équiprobables. Une somme supérieure ou égale à $10$ s'obtient avec les couples
$$(4;6),\ (5;5),\ (5;6),\ (6;4),\ (6;5),\ (6;6),$$
soit $6$ issues favorables.

**Étape 2 — Appliquer la formule.**
La probabilité vaut
$$P(A)=\frac{6}{36}=\frac16.$$

**Étape 3 — Choisir la proposition.**
Le résultat $\dfrac16$ correspond à la proposition D. La proposition A correspondrait à $3$ issues, la proposition B à $4$ issues et la proposition C à $5$ issues.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac16$ ».`,
    r`**Étape 1 — Compter les issues favorables.**
Avec deux dés équilibrés, il y a $36$ issues équiprobables. Une somme égale à $5$ s'obtient avec
$$(1;4),\ (2;3),\ (3;2),\ (4;1),$$
soit $4$ issues favorables.

**Étape 2 — Calculer la probabilité exacte.**
On a donc
$$P(A)=\frac{4}{36}=\frac19.$$

**Étape 3 — Arrondir au centième.**
Or $\dfrac19\approx0{,}1111$. Le chiffre des centièmes est $1$ et le chiffre suivant est $1$, donc l'arrondi au centième est $0{,}11$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{0{,}11}$.`,
    r`**Étape 1 — Vérifier l'équiprobabilité.**
L'énoncé précise que l'univers est équiprobable et que $\operatorname{Card}(\Omega)=12$. Chaque issue a donc pour probabilité $\dfrac{1}{12}$.

**Étape 2 — Appliquer la formule.**
Un événement $A$ formé de $3$ issues a pour probabilité
$$P(A)=\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}=\frac{3}{12}.$$

**Étape 3 — Simplifier et conclure.**
En divisant par $3$, on obtient $P(A)=\dfrac14$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Décrire l'événement demandé.**
L'urne contient $4+6=10$ boules indiscernables au toucher, donc équiprobables. Ne pas obtenir une boule rouge signifie obtenir une boule noire. Il y a $6$ boules noires.

**Étape 2 — Appliquer la formule du cardinal.**
On a
$$P(\overline R)=\frac{6}{10}=0{,}6.$$

**Étape 3 — Vérifier par le contraire.**
On peut aussi calculer $P(R)=\dfrac{4}{10}=0{,}4$, puis $P(\overline R)=1-0{,}4=0{,}6$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}6}$.`,
    r`**Étape 1 — Vérifier l'équiprobabilité et les cardinaux.**
Le dé est équilibré, donc les $6$ issues sont équiprobables. Les événements $A=\{1;2;3;4\}$ et $B=\{3;4;5;6\}$ ont chacun $4$ issues.

**Étape 2 — Vérifier les propositions A, B et C.**
On a $P(A)=\dfrac46=\dfrac23$ : la proposition A est vraie. De même $P(B)=\dfrac46=\dfrac23$ : la proposition B est vraie. L'intersection $A\cap B=\{3;4\}$ contient $2$ issues, donc $P(A\cap B)=\dfrac26=\dfrac13$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La réunion $A\cup B=\{1;2;3;4;5;6\}=\Omega$ a pour probabilité $1$, et non $\dfrac56$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A)=\dfrac23$ », la proposition B : « $P(B)=\dfrac23$ » et la proposition C : « $P(A\cap B)=\dfrac13$ ».`,
    r`**Étape 1 — Additionner les issues paires.**
Les issues donnant un nombre pair sont $2$, $4$ et $6$. Leurs probabilités valent chacune $\dfrac{1}{10}$, donc
$$P(\text{pair})=P(2)+P(4)+P(6)=\frac{3}{10}=0{,}3.$$

**Étape 2 — Comparer aux autres propositions.**
La valeur $0{,}5$ serait le quotient des cardinaux, incorrect ici car le dé est truqué. La valeur $0{,}1$ est la probabilité d'une seule face et $0{,}6$ vaudrait pour l'événement contraire.

**Étape 3 — Choisir la proposition.**
La probabilité cherchée est $0{,}3$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}3$ ».`,
    r`**Étape 1 — Compter les multiples de $3$ et de $4$.**
Entre $1$ et $20$, les multiples de $3$ sont au nombre de $6$ et ceux de $4$ au nombre de $5$. Les multiples communs sont les multiples de $12$ : il y en a $1$ (le nombre $12$).

**Étape 2 — Appliquer la formule de réunion des cardinaux.**
Le nombre d'entiers multiples de $3$ ou de $4$ vaut
$$6+5-1=10.$$
L'univers contient $20$ entiers équiprobables.

**Étape 3 — Calculer la probabilité.**
Ainsi
$$P(A)=\frac{10}{20}=0{,}5.$$
On pouvait aussi lister les dix entiers favorables et constater qu'ils représentent la moitié de l'univers.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer directement la probabilité.**
Les événements $\{2\}$, $\{4\}$ et $\{6\}$ sont incompatibles et ont chacun pour probabilité $\dfrac{1}{10}$. Donc
$$P(A)=\frac{1}{10}+\frac{1}{10}+\frac{1}{10}=\frac{3}{10}.$$

**Étape 2 — Comparer avec la formule du cardinal.**
On a $\operatorname{Card}(A)=3$ et $\operatorname{Card}(\Omega)=6$, donc $\dfrac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}=\dfrac12$. Les issues ne sont pas équiprobables car $P(1)=\dfrac12\neq\dfrac{1}{10}$.

**Étape 3 — Conclure.**
La probabilité réelle est $\dfrac{3}{10}$, différente de $\dfrac12$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier l'équiprobabilité et les cardinaux.**
L'urne contient $3+4+5=12$ boules équiprobables. Donc $P(R)=\dfrac{3}{12}=\dfrac14$ : la proposition A est vraie. De même $P(B)=\dfrac{5}{12}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Ne pas obtenir une boule verte signifie obtenir une boule rouge ou bleue, soit $3+5=8$ boules. Ainsi
$$P(\overline V)=\frac{8}{12}=\frac23,$$
 donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Obtenir une boule rouge ou verte concerne $3+4=7$ boules, donc la probabilité vaut $\dfrac{7}{12}$ et non $\dfrac12$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La probabilité d'obtenir une boule rouge vaut $\dfrac14$. », la proposition B : « La probabilité d'obtenir une boule bleue vaut $\dfrac{5}{12}$. » et la proposition C : « La probabilité de ne pas obtenir une boule verte vaut $\dfrac23$. ».`,
    r`**Étape 1 — Identifier les sommes divisibles par $3$.**
Avec deux dés, la somme varie de $2$ à $12$. Les sommes divisibles par $3$ sont $3$, $6$, $9$ et $12$.

**Étape 2 — Compter les issues favorables.**
Le nombre de couples donnant ces sommes vaut respectivement $2$, $5$, $4$ et $1$. Il y a donc
$$2+5+4+1=12$$ issues favorables sur $36$ issues équiprobables.

**Étape 3 — Calculer et arrondir.**
Ainsi $P(A)=\dfrac{12}{36}=\dfrac13\approx0{,}3333$. Le chiffre des centièmes est $3$ et le chiffre suivant est $3$, donc l'arrondi au centième est $0{,}33$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{0{,}33}$.`,
  ],
  "tle-probabilites-p3-s4": [
    r`**Étape 1 — Distinguer indépendance et incompatibilité.**
Deux événements sont incompatibles lorsque $A\cap B=\varnothing$, donc $P(A\cap B)=0$. L'indépendance est une autre notion : elle traduit le fait que la réalisation de l'un ne modifie pas la probabilité de l'autre.

**Étape 2 — Écrire la définition.**
Deux événements $A$ et $B$ sont indépendants lorsque
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 3 — Choisir la proposition.**
La proposition B est la définition. La proposition A caractérise l'incompatibilité, la proposition C le cas où l'intersection est vide et la proposition D n'a pas de lien général avec l'indépendance.

> **Conclusion.** La bonne réponse est la proposition B : « $P(A\cap B)=P(A)\times P(B)$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Les événements $A$ et $B$ sont indépendants, donc
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 2 — Remplacer les valeurs.**
Avec $P(A)=0{,}5$ et $P(B)=0{,}4$, on obtient
$$P(A\cap B)=0{,}5\times0{,}4.$$

**Étape 3 — Calculer.**
On trouve $P(A\cap B)=0{,}2$. Cette valeur est bien inférieure à $P(A)$ et à $P(B)$, et elle est comprise entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}2}$.`,
    r`**Étape 1 — Calculer $P(A\cap B)$.**
Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$ et
$$P(A\cap B)=P(\varnothing)=0.$$

**Étape 2 — Comparer au produit des probabilités.**
Comme $P(A)>0$ et $P(B)>0$, leur produit est strictement positif :
$$P(A)\times P(B)>0.$$
Ainsi $P(A\cap B)=0\neq P(A)\times P(B)$.

**Étape 3 — Conclure.**
La condition d'indépendance n'est pas vérifiée : deux événements incompatibles de probabilités non nulles ne sont jamais indépendants. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer l'intersection.**
Les événements $A$ et $B$ sont indépendants, donc
$$P(A\cap B)=P(A)\times P(B)=0{,}3\times0{,}6=0{,}18.$$

**Étape 2 — Appliquer la formule de réunion.**
On sait que
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 3 — Calculer.**
En remplaçant, on obtient
$$P(A\cup B)=0{,}3+0{,}6-0{,}18=0{,}72.$$
La valeur est bien comprise entre $0$ et $1$, et elle est supérieure à $P(A)$ et à $P(B)$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}72}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est la définition même de l'indépendance : $A$ et $B$ sont indépendants si et seulement si $P(A\cap B)=P(A)P(B)$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
La formule de réunion donne $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Si $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)P(B)$, donc $P(A\cup B)=P(A)+P(B)-P(A)P(B)$ : la proposition B est vraie.

**Étape 3 — Vérifier C et réfuter D.**
Si $A$ et $B$ sont incompatibles de probabilités non nulles, alors $P(A\cap B)=0$ tandis que $P(A)P(B)>0$ : ils ne sont pas indépendants, proposition C vraie. Enfin, l'indépendance n'impose pas $P(A\cap B)=0$ : par exemple avec $P(A)=0{,}5$ et $P(B)=0{,}4$, on obtient $P(A\cap B)=0{,}2$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$. », la proposition B : « Si $A$ et $B$ sont indépendants, alors $P(A\cup B)=P(A)+P(B)-P(A)P(B)$. » et la proposition C : « Deux événements incompatibles de probabilités non nulles ne sont pas indépendants. ».`,
    r`**Étape 1 — Appliquer la définition.**
Les événements $A$ et $B$ sont indépendants, donc
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 2 — Remplacer.**
On a $P(A)=0{,}6$ et $P(B)=0{,}5$, donc
$$P(A\cap B)=0{,}6\times0{,}5=0{,}3.$$

**Étape 3 — Choisir la proposition.**
Le résultat $0{,}3$ correspond à la proposition C. La proposition A est la valeur de $0{,}5-0{,}3$, la proposition B est $0{,}6\times0{,}5$ mal recopié et la proposition D est la somme $0{,}6+0{,}5-0{,}3$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}3$ ».`,
    r`**Étape 1 — Calculer l'intersection.**
L'indépendance donne
$$P(A\cap B)=P(A)\times P(B)=0{,}4\times0{,}7=0{,}28.$$

**Étape 2 — Appliquer la formule de réunion.**
On obtient
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0{,}4+0{,}7-0{,}28.$$

**Étape 3 — Calculer.**
Ainsi $P(A\cup B)=1{,}1-0{,}28=0{,}82$. Le résultat est compris entre $0$ et $1$, et il est supérieur à $P(A)=0{,}4$ et à $P(B)=0{,}7$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}82}$.`,
    r`**Étape 1 — Rappeler le cas des événements incompatibles.**
Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$, donc $P(A\cap B)=0$. Deux événements incompatibles ne peuvent pas se réaliser en même temps.

**Étape 2 — Prendre un exemple d'événements indépendants.**
On lance un dé équilibré. Soit $A=\{2;4;6\}$ l'événement « pair » et $B=\{5;6\}$ l'événement « obtenir $5$ ou $6$ ». On a $P(A)=\dfrac12$, $P(B)=\dfrac13$ et $P(A\cap B)=P(\{6\})=\dfrac16=P(A)P(B)$. Les événements sont indépendants et pourtant $A\cap B=\{6\}\neq\varnothing$.

**Étape 3 — Conclure.**
Indépendants ne signifie pas incompatibles. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Comme $A$ et $B$ sont indépendants,
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 2 — Isoler $P(B)$.**
On a donc $P(B)=\dfrac{P(A\cap B)}{P(A)}$, ce qui est licite car $P(A)=0{,}2\neq0$.

**Étape 3 — Calculer.**
On obtient
$$P(B)=\frac{0{,}1}{0{,}2}=0{,}5.$$
On vérifie que $P(A)\times P(B)=0{,}2\times0{,}5=0{,}1=P(A\cap B)$. La valeur obtenue est bien comprise entre $0$ et $1$, et elle est cohérente avec l'hypothèse d'indépendance faite dans l'énoncé.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer l'intersection.**
L'indépendance de $A$ et $B$ donne $P(A\cap B)=0{,}5\times0{,}6=0{,}3$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La formule de réunion donne
$$P(A\cup B)=0{,}5+0{,}6-0{,}3=0{,}8,$$
 donc la proposition B est vraie. Ensuite $P(A\cap\overline B)=P(A)-P(A\cap B)=0{,}5-0{,}3=0{,}2$, donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Par la loi de De Morgan,
$$P(\overline A\cap\overline B)=P(\overline{A\cup B})=1-P(A\cup B)=1-0{,}8=0{,}2,$$
et non $0{,}3$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}3$ », la proposition B : « $P(A\cup B)=0{,}8$ » et la proposition C : « $P(A\cap\overline B)=0{,}2$ ».`,
    r`**Étape 1 — Écrire la relation d'indépendance.**
Les événements $A$ et $B$ sont indépendants, donc
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 2 — Isoler $P(B)$.**
On en déduit
$$P(B)=\frac{P(A\cap B)}{P(A)}.$$

**Étape 3 — Calculer et choisir.**
Avec $P(A)=0{,}7$ et $P(A\cap B)=0{,}21$,
$$P(B)=\frac{0{,}21}{0{,}7}=0{,}3.$$
La proposition D est correcte. La proposition A recopie l'intersection, la proposition B est $0{,}7^2$ et la proposition C recopie $P(A)$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}3$ ».`,
    r`**Étape 1 — Écrire la formule de réunion.**
Pour tous événements $A$ et $B$,
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Remplacer les données.**
On a $P(A)=0{,}6$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}25$, donc
$$P(A\cup B)=0{,}6+0{,}5-0{,}25.$$

**Étape 3 — Calculer.**
On obtient $P(A\cup B)=1{,}1-0{,}25=0{,}85$. La valeur est inférieure à $1$. On remarque que $P(A)P(B)=0{,}30\neq0{,}25$, donc les événements ne sont pas indépendants, mais la formule de réunion reste valable.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}85}$.`,
    r`**Étape 1 — Décomposer $A$.**
L'événement $A$ est la réunion disjointe de $A\cap B$ et de $A\cap\overline B$. Donc
$$P(A)=P(A\cap B)+P(A\cap\overline B).$$

**Étape 2 — Utiliser l'indépendance.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)P(B)$. En remplaçant,
$$P(A\cap\overline B)=P(A)-P(A)P(B)=P(A)\big(1-P(B)\big).$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie. On peut aussi remarquer que $\overline B$ est indépendant de $A$ lorsque $B$ l'est. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la réunion.**
Les événements $A$ et $B$ sont indépendants, donc $P(A\cap B)=0{,}5\times0{,}4=0{,}2$. La formule de réunion donne
$$P(A\cup B)=0{,}5+0{,}4-0{,}2=0{,}7.$$

**Étape 2 — Passer au complémentaire.**
Les événements $\overline A\cap\overline B$ et $A\cup B$ sont contraires, donc
$$P(\overline A\cap\overline B)=1-P(A\cup B).$$

**Étape 3 — Calculer.**
Ainsi
$$P(\overline A\cap\overline B)=1-0{,}7=0{,}3.$$
On vérifie que $P(\overline A)=0{,}5$ et $P(\overline B)=0{,}6$, et que le produit $0{,}5\times0{,}6$ vaut bien $0{,}3$ : les complémentaires sont eux aussi indépendants.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'indépendance donne $P(A\cap B)=0{,}4\times0{,}25=0{,}1$ : la proposition A est vraie. La formule de réunion donne alors
$$P(A\cup B)=0{,}4+0{,}25-0{,}1=0{,}55,$$
 donc la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a
$$P(A\cap\overline B)=P(A)-P(A\cap B)=0{,}4-0{,}1=0{,}3,$$
 donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
De même,
$$P(\overline A\cap B)=P(B)-P(A\cap B)=0{,}25-0{,}1=0{,}15,$$
et non $0{,}1$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}1$ », la proposition B : « $P(A\cup B)=0{,}55$ » et la proposition C : « $P(A\cap\overline B)=0{,}3$ ».`,
    r`**Étape 1 — Calculer l'intersection.**
Les événements $A$ et $B$ sont indépendants, donc
$$P(A\cap B)=P(A)\times P(B)=0{,}3\times0{,}8=0{,}24.$$

**Étape 2 — Appliquer la formule de réunion.**
On obtient
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0{,}3+0{,}8-0{,}24.$$

**Étape 3 — Calculer et choisir.**
Ainsi $P(A\cup B)=1{,}1-0{,}24=0{,}86$, ce qui correspond à la proposition A. La proposition B est $1-0{,}06$, la proposition C est l'intersection et la proposition D est $1-0{,}3$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}86$ ».`,
    r`**Étape 1 — Calculer la réunion.**
L'indépendance donne $P(A\cap B)=0{,}25\times0{,}4=0{,}1$. Donc
$$P(A\cup B)=0{,}25+0{,}4-0{,}1=0{,}55.$$

**Étape 2 — Utiliser le complémentaire.**
Les événements $\overline A\cap\overline B$ et $A\cup B$ sont contraires, donc
$$P(\overline A\cap\overline B)=1-P(A\cup B).$$

**Étape 3 — Calculer.**
On trouve
$$P(\overline A\cap\overline B)=1-0{,}55=0{,}45.$$
On peut vérifier autrement : $P(\overline A)=0{,}75$, $P(\overline B)=0{,}6$, et ces complémentaires sont indépendants, donc $P(\overline A\cap\overline B)=0{,}75\times0{,}6=0{,}45$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}45}$.`,
    r`**Étape 1 — Majorer l'intersection.**
L'événement $A\cap B$ est contenu dans $A$, donc
$$0\le P(A\cap B)\le P(A)=0.$$
Ainsi $P(A\cap B)=0$.

**Étape 2 — Comparer au produit.**
On a $P(A)\times P(B)=0\times P(B)=0$. Donc
$$P(A\cap B)=0=P(A)\times P(B).$$

**Étape 3 — Conclure.**
La condition d'indépendance est vérifiée pour tout événement $B$. L'affirmation est vraie. Un événement de probabilité nulle est indépendant de tout événement.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'intersection.**
La formule de réunion donne
$$P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}7+0{,}6-0{,}88=0{,}42.$$
La proposition A est vraie.

**Étape 2 — Tester l'indépendance.**
On calcule $P(A)\times P(B)=0{,}7\times0{,}6=0{,}42$. Comme $P(A\cap B)=P(A)P(B)$, les événements $A$ et $B$ sont indépendants : la proposition B est vraie.

**Étape 3 — Vérifier C et réfuter D.**
On a $P(\overline A\cap\overline B)=1-P(A\cup B)=1-0{,}88=0{,}12$ : la proposition C est vraie. Enfin $P(A\cap\overline B)=P(A)-P(A\cap B)=0{,}7-0{,}42=0{,}28$, et non $0{,}18$ : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}42$ », la proposition B : « $A$ et $B$ sont indépendants. » et la proposition C : « $P(\overline A\cap\overline B)=0{,}12$ ».`,
    r`**Étape 1 — Écrire la formule de réunion avec l'indépendance.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)P(B)=0{,}6P(B)$. La formule de réunion donne
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0{,}6+P(B)-0{,}6P(B).$$

**Étape 2 — Remplacer par la valeur connue.**
On a $P(A\cup B)=0{,}8$, donc
$$0{,}6+0{,}4P(B)=0{,}8.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $0{,}4P(B)=0{,}2$, soit $P(B)=0{,}5$. Vérification : $P(A\cap B)=0{,}6\times0{,}5=0{,}3$ et $P(A\cup B)=0{,}6+0{,}5-0{,}3=0{,}8$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
  ],
  "1re-variables-aleatoires-p4-s0": [
    r`**Étape 1 — Rappeler la définition.**
Une épreuve de Bernoulli est une expérience aléatoire qui possède exactement deux issues possibles, de probabilités respectives $p$ et $1-p$ : l'une appelée succès, l'autre appelée échec.
**Étape 2 — Analyser les propositions.**
A décrit une expérience avec une infinité d'issues, C avec trois issues et D une expérience certaine à une seule issue : aucune ne correspond à la définition, car il faut exactement deux issues de probabilités $p$ et $1-p$.
**Étape 3 — Conclure.**
Seule la proposition B donne les deux issues caractéristiques de l'épreuve de Bernoulli.

> **Conclusion.** La bonne réponse est la proposition B : « exactement deux issues possibles ».`,
    r`**Étape 1 — Utiliser le complémentaire.**
Dans une épreuve de Bernoulli de paramètre $p$, la somme des probabilités des deux issues vaut $1$.
**Étape 2 — Calculer.**
La probabilité de l'échec est donc $1-p$.
**Étape 3 — Éliminer les autres propositions.**
A donne la probabilité du succès, B dépasse $1$ dès que $p>0$ et D n'a pas de sens pour une probabilité d'échec. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1-p$ ».`,
    r`**Étape 1 — Identifier le succès.**
L'issue favorable est « obtenir un $6$ » sur un dé équilibré, qui comporte $6$ faces équiprobables.
**Étape 2 — Calculer la probabilité.**
La probabilité de succès est donc $p=\frac{1}{6}$.
**Étape 3 — Arrondir au centième.**
Comme $\frac{1}{6}\approx 0{,}1666$, le chiffre des centièmes est $6$ et le suivant est $6$, donc l'arrondi au centième est $0{,}17$.

> **Conclusion.** La réponse est $\boxed{0.17}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une épreuve de Bernoulli est une expérience aléatoire possédant exactement deux issues.
**Étape 2 — Nommer les issues.**
L'une est appelée succès (souvent notée $S$), de probabilité $p$ ; l'autre est appelée échec (souvent notée $E$ ou $\overline{S}$), de probabilité $1-p$.
**Étape 3 — Conclure.**
L'affirmation correspond exactement à cette terminologie : elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler le critère.**
Une épreuve de Bernoulli doit avoir exactement deux issues possibles, de probabilités $p$ et $1-p$.
**Étape 2 — Vérifier les situations.**
A a deux issues (Pile ou Face), B a deux issues (pair ou impair) et C a deux issues (présence ou absence de la maladie). Ce sont des épreuves de Bernoulli de paramètres respectifs $\frac12$, $\frac12$ et $p$.
**Étape 3 — Identifier le contre-exemple.**
D comporte quatre issues possibles (les quatre couleurs), donc ce n'est pas une épreuve de Bernoulli. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Tirer une boule dans une urne de quatre couleurs différentes et observer sa couleur. ».`,
    r`**Étape 1 — Compter les boules.**
L'urne contient $3$ boules rouges et $7$ boules bleues, soit $3+7=10$ boules au total.
**Étape 2 — Identifier les issues favorables.**
Le succès est « obtenir une boule rouge » : il y a $3$ boules favorables sur $10$ boules équiprobables.
**Étape 3 — Calculer et choisir.**
La probabilité de succès est donc $p=\frac{3}{10}$, ce qui correspond à la proposition A. B donne la probabilité de l'échec, C ne tient pas compte des boules bleues et D est arbitraire.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{3}{10}$ ».`,
    r`**Étape 1 — Identifier le succès et l'échec.**
Le succès est « tirer une boule rouge ». L'échec est donc « tirer une boule bleue ».
**Étape 2 — Compter les boules.**
L'urne contient $3+7=10$ boules, dont $7$ boules bleues.
**Étape 3 — Calculer.**
La probabilité de l'échec vaut $\frac{7}{10}=0{,}7$. On vérifie que $p=\frac{3}{10}=0{,}3$ et $p+(1-p)=0{,}3+0{,}7=1$. Le paramètre de l'épreuve est donc $p=0{,}3$ et la probabilité demandée, celle de l'échec, est bien $1-p=0{,}7$.

> **Conclusion.** La réponse est $\boxed{0.7}$.`,
    r`**Étape 1 — Appliquer la formule du complémentaire.**
Dans une épreuve de Bernoulli de paramètre $p$, la probabilité de l'échec est $1-p$.
**Étape 2 — Remplacer $p$.**
Pour $p=0{,}25$, on obtient $1-0{,}25=0{,}75$.
**Étape 3 — Conclure.**
La probabilité d'échec est bien $0{,}75$. On vérifie aussi que la somme des probabilités des deux issues vaut $p+(1-p)=0{,}25+0{,}75=1$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier l'issue favorable.**
Parmi les $5$ réponses possibles, une seule est correcte. Le succès est « choisir la bonne réponse ».
**Étape 2 — Calculer la probabilité.**
En supposant le choix au hasard et les $5$ réponses équiprobables, $p=\frac{1}{5}$.
**Étape 3 — Éliminer les autres propositions.**
A donne la probabilité de l'échec $\frac{4}{5}$, C correspond à $\frac{1}{4}$ et D est supérieur à $1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{5}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : le paramètre $p$ est une probabilité, donc $0\le p\le1$, vrai. B : la somme des probabilités des deux issues vaut $1$, donc la probabilité de l'échec est $1-p$, vrai.
**Étape 2 — Réfuter C.**
Si $p=1$, le succès est certain et la probabilité de l'échec vaut $0$ : l'échec n'est pas certain. C est fausse.
**Étape 3 — Vérifier D et conclure.**
D : par définition, les deux issues d'une épreuve de Bernoulli sont appelées succès et échec, vrai. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0\le p\le1$. », la proposition B : « La probabilité de l'échec est $1-p$. » et la proposition D : « Les deux issues sont appelées succès et échec. ».`,
    r`**Étape 1 — Lister les issues favorables.**
Les multiples de $3$ sur un dé à six faces sont $3$ et $6$, soit $2$ issues favorables.
**Étape 2 — Calculer la probabilité.**
Comme les $6$ faces sont équiprobables, $p=\frac{2}{6}=\frac{1}{3}$.
**Étape 3 — Choisir la proposition.**
La proposition C donne $\frac{1}{3}$. A est la probabilité d'un seul numéro, B vaudrait pour trois issues favorables et D pour quatre issues favorables.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{3}$ ».`,
    r`**Étape 1 — Identifier le succès.**
Le succès est « choisir la bonne réponse » parmi $4$ réponses, donc $p=\frac{1}{4}$.
**Étape 2 — Calculer l'échec.**
La probabilité de l'échec vaut $1-p=1-\frac{1}{4}=\frac{3}{4}$.
**Étape 3 — Écrire en décimal.**
On a $\frac{3}{4}=0{,}75$. La probabilité d'échec est donc $0{,}75$. On peut vérifier la cohérence : $p+(1-p)=\frac{1}{4}+\frac{3}{4}=1$, et le succès a bien pour probabilité $\frac{1}{4}$.

> **Conclusion.** La réponse est $\boxed{0.75}$.`,
    r`**Étape 1 — Compter les issues possibles.**
Lancer un dé et observer le résultat exact donne six issues possibles : $1$, $2$, $3$, $4$, $5$ et $6$.
**Étape 2 — Comparer à la définition.**
Une épreuve de Bernoulli ne comporte que deux issues possibles. Ici il y en a six, donc ce n'est pas une épreuve de Bernoulli.
**Étape 3 — Conclure.**
On pourrait en revanche s'intéresser à l'événement « obtenir un $6$ » face à son complémentaire pour obtenir une épreuve de Bernoulli de paramètre $\frac{1}{6}$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A, C et D.**
A : une pièce équilibrée donne Pile avec la probabilité $\frac{1}{2}$, vrai. C : un dé équilibré a $3$ faces paires sur $6$, donc $p=\frac{3}{6}=\frac{1}{2}$, vrai. D : l'urne contient $2$ boules rouges sur $4$, donc $p=\frac{2}{4}=\frac{1}{2}$, vrai.
**Étape 2 — Réfuter B.**
Un jeu de $32$ cartes contient $8$ cœurs, donc la probabilité de tirer un cœur est $\frac{8}{32}=\frac{1}{4}$, et non $\frac{1}{2}$. B est fausse.
**Étape 3 — Conclure.**
Les situations qui conviennent sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Lancer une pièce équilibrée et observer Pile. », la proposition C : « Lancer un dé équilibré et observer si le résultat est pair. » et la proposition D : « Tirer une boule dans une urne de deux boules rouges et deux boules bleues et observer si elle est rouge. ».`,
    r`**Étape 1 — Identifier le succès.**
Le succès est « le patient a la maladie », de probabilité $p=0{,}01$.
**Étape 2 — Calculer l'échec.**
L'échec est « le patient n'a pas la maladie », de probabilité $1-p=1-0{,}01=0{,}99$.
**Étape 3 — Choisir la proposition.**
La proposition D donne $0{,}99$. A est la probabilité du succès, B dépasse $1$ et C ne correspond pas au complémentaire.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}99$ ».`,
    r`**Étape 1 — Traduire la probabilité d'échec.**
Le succès est « tirer une boule rouge ». Sa probabilité d'échec vaut $\frac{3}{4}$, donc la probabilité de succès est $p=1-\frac{3}{4}=\frac{1}{4}$.
**Étape 2 — Utiliser le nombre de boules rouges.**
Si l'urne contient $n$ boules au total et $4$ boules rouges, alors $p=\frac{4}{n}$. On a donc $\frac{4}{n}=\frac{1}{4}$.
**Étape 3 — Résoudre.**
On obtient $n=4\times4=16$. La proposition B est correcte. On vérifie : avec $16$ boules dont $4$ rouges, la probabilité de succès vaut $\frac{4}{16}=\frac14$ et celle de l'échec vaut $1-\frac14=\frac34$.

> **Conclusion.** La bonne réponse est la proposition B : « $16$ ».`,
    r`**Étape 1 — Utiliser le complémentaire.**
Les deux issues sont le succès $S$ et son complémentaire $E$, donc $P(E)=1-P(S)$.
**Étape 2 — Calculer la valeur exacte.**
On a $P(E)=1-\frac{3}{7}=\frac{4}{7}$.
**Étape 3 — Arrondir au centième.**
Or $\frac{4}{7}\approx 0{,}5714$. Le chiffre des centièmes est $7$ et le suivant est $1$, donc l'arrondi au centième est $0{,}57$.

> **Conclusion.** La réponse est $\boxed{0.57}$.`,
    r`**Étape 1 — Identifier l'échec.**
Le succès est « tirer une boule rouge », donc l'échec est « tirer une boule bleue ».
**Étape 2 — Compter les boules.**
L'urne contient $7+13=20$ boules, dont $13$ boules bleues.
**Étape 3 — Calculer.**
La probabilité de l'échec vaut $\frac{13}{20}=0{,}65$. On vérifie aussi que $p=\frac{7}{20}=0{,}35$ et $1-p=0{,}65$. La somme des probabilités des deux issues est bien $0{,}35+0{,}65=1$, ce qui confirme le résultat.

> **Conclusion.** La réponse est $\boxed{0.65}$.`,
    r`**Étape 1 — Rappeler le domaine du paramètre.**
Le paramètre $p$ d'une épreuve de Bernoulli est une probabilité de succès, donc $0\le p\le1$.
**Étape 2 — Tester chaque valeur.**
$p=0$, $p=0{,}3$ et $p=1$ vérifient tous $0\le p\le1$ ; ce sont des paramètres possibles, les cas extrêmes étant inclus.
**Étape 3 — Réfuter la dernière valeur.**
$p=1{,}5$ est strictement supérieur à $1$, ce qui n'est pas une probabilité valide. Les valeurs possibles sont donc A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $p=0$ », la proposition B : « $p=0{,}3$ » et la proposition C : « $p=1$ ».`,
    r`**Étape 1 — Compter les issues.**
Un jeu de $32$ cartes contient $4$ dames. Le nombre total de cartes est $32$.
**Étape 2 — Calculer la probabilité du succès.**
La probabilité de tirer une dame est $p=\frac{4}{32}=\frac{1}{8}$.
**Étape 3 — Calculer celle de l'échec.**
On a $1-p=1-\frac{1}{8}=\frac{7}{8}=0{,}875$. La probabilité de l'échec est donc $0{,}875$. On peut contrôler que $p+(1-p)=\frac18+\frac78=1$ et que les $28$ cartes qui ne sont pas des dames donnent bien $\frac{28}{32}=\frac78$.

> **Conclusion.** La réponse est $\boxed{0.875}$.`,
  ],
  "1re-variables-aleatoires-p4-s1": [
    r`**Étape 1 — Relire la définition de la loi de Bernoulli.**
La variable $X\sim\mathcal{B}(p)$ prend la valeur $1$ en cas de succès, avec la probabilité $p$, et la valeur $0$ en cas d'échec, avec la probabilité $1-p$.
**Étape 2 — Traduire en égalités.**
On a donc $P(X=1)=p$ et $P(X=0)=1-p$, avec $0\le p\le1$.
**Étape 3 — Choisir la proposition.**
A échange les deux probabilités, C utilise des carrés et D ajoute une valeur impossible. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $P(X=1)=p$ et $P(X=0)=1-p$ ».`,
    r`**Étape 1 — Utiliser la définition de l'espérance.**
Pour une variable discrète prenant les valeurs $0$ et $1$, on a $E(X)=0\times P(X=0)+1\times P(X=1)$.
**Étape 2 — Remplacer les probabilités.**
Comme $P(X=1)=p$ et $P(X=0)=1-p$, on obtient $E(X)=0\times(1-p)+1\times p$.
**Étape 3 — Simplifier et choisir.**
Ainsi $E(X)=p$. La proposition A est correcte ; B donne $P(X=0)$, C donne la variance et D est une erreur de calcul.

> **Conclusion.** La bonne réponse est la proposition A : « $E(X)=p$ ».`,
    r`**Étape 1 — Identifier le paramètre.**
Pour $X\sim\mathcal{B}(p)$, on a $E(X)=p$. Ici le paramètre vaut $p=0{,}3$.
**Étape 2 — Appliquer la formule.**
On obtient directement $E(X)=p=0{,}3$.
**Étape 3 — Vérifier.**
Le calcul explicite donne $E(X)=0\times(1-0{,}3)+1\times0{,}3=0{,}3$. En répétant un grand nombre de fois l'épreuve, la valeur moyenne observée de la variable $X$ s'approche de cette espérance $E(X)=0{,}3$.

> **Conclusion.** La réponse est $\boxed{0.3}$.`,
    r`**Étape 1 — Identifier la loi.**
La variable $X$ suit la loi de Bernoulli de paramètre $p=0{,}2$.
**Étape 2 — Appliquer la définition.**
Pour une telle loi, la probabilité du succès est $P(X=1)=p$.
**Étape 3 — Conclure.**
On a donc $P(X=1)=0{,}2$, ce qui correspond exactement à l'affirmation proposée. On peut aussi vérifier que $P(X=0)=1-0{,}2=0{,}8$ et que la somme des deux probabilités vaut $0{,}8+0{,}2=1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier la valeur demandée.**
Pour $X\sim\mathcal{B}(0{,}35)$, la valeur $X=0$ correspond à l'échec.
**Étape 2 — Utiliser le complémentaire.**
On sait que $P(X=0)=1-p$ avec $p=0{,}35$.
**Étape 3 — Calculer.**
On obtient $P(X=0)=1-0{,}35=0{,}65$. La proposition B est correcte ; A est la probabilité du succès et C vaut $0{,}35^2$. On vérifie bien que $0{,}65+0{,}35=1$, ce qui confirme le complémentaire.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}65$ ».`,
    r`**Étape 1 — Calculer $E(X^2)$.**
Comme $X$ prend les valeurs $0$ et $1$, on a $X^2=X$, donc $E(X^2)=E(X)=p$.
**Étape 2 — Appliquer la formule de la variance.**
On sait que $V(X)=E(X^2)-\bigl(E(X)\bigr)^2$. Ainsi $V(X)=p-p^2$.
**Étape 3 — Factoriser et choisir.**
On obtient $V(X)=p(1-p)$, ce qui correspond à la proposition A. B est $E(X)^2$, C est $P(X=0)$ et D est l'écart type.

> **Conclusion.** La bonne réponse est la proposition A : « $p(1-p)$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)$. Ici $p=\frac14$.
**Étape 2 — Calculer.**
On obtient $V(X)=\frac14\left(1-\frac14\right)=\frac14\times\frac34=\frac{3}{16}$.
**Étape 3 — Écrire en décimal.**
Comme $\frac{3}{16}=0{,}1875$, la variance vaut exactement $0{,}1875$. On contrôle aussi que $0\le V(X)\le\frac14$, puisque $0{,}1875\le0{,}25$.

> **Conclusion.** La réponse est $\boxed{0.1875}$.`,
    r`**Étape 1 — Identifier le paramètre.**
La variable $X$ suit la loi de Bernoulli de paramètre $p=0{,}4$.
**Étape 2 — Appliquer la formule.**
Sa variance vaut $V(X)=p(1-p)$, soit $V(X)=0{,}4\times(1-0{,}4)$.
**Étape 3 — Calculer.**
On a $1-0{,}4=0{,}6$, puis $V(X)=0{,}4\times0{,}6=0{,}24$. On vérifie que $0\le V(X)\le\frac14$ et que l'écart type vaut $\sigma(X)=\sqrt{0{,}24}\approx0{,}49$. La variance mesure la dispersion autour de l'espérance $E(X)=0{,}4$.

> **Conclusion.** La réponse est $\boxed{0.24}$.`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal{B}(0{,}6)$, on a $V(X)=p(1-p)=0{,}6\times0{,}4=0{,}24$.
**Étape 2 — Prendre la racine carrée.**
L'écart type est défini par $\sigma(X)=\sqrt{V(X)}$, donc $\sigma(X)=\sqrt{0{,}24}$.
**Étape 3 — Choisir.**
La valeur exacte est $\sqrt{0{,}24}$, ce qui correspond à la proposition A. B est la variance, C le paramètre et D son complémentaire.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{0{,}24}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : par définition, $E(X)=0\times(1-p)+1\times p=p$, vrai. B : la variance vaut $V(X)=p(1-p)$, vrai.
**Étape 2 — Vérifier C et réfuter D.**
C : la valeur $0$ correspond à l'échec, donc $P(X=0)=1-p$, vrai. D : l'espérance vaut $p$ et non $1-p$ ; D est fausse (sauf cas particulier $p=\frac12$).
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=p$ », la proposition B : « $V(X)=p(1-p)$ » et la proposition C : « $P(X=0)=1-p$ ».`,
    r`**Étape 1 — Utiliser la formule de l'espérance.**
Pour $X\sim\mathcal{B}(p)$, on a $E(X)=p$.
**Étape 2 — Résoudre.**
L'égalité $E(X)=0{,}28$ donne directement $p=0{,}28$.
**Étape 3 — Choisir la proposition.**
La proposition A est correcte. B est $1-p$, C est $V(X)=0{,}28\times0{,}72=0{,}2016$ et D est la moitié de $p$. On vérifie que $p\in[0\,;\,1]$ et que $E(X)=p$ redonne bien $0{,}28$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}28$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal{B}\left(\frac13\right)$, on a $V(X)=p(1-p)$.
**Étape 2 — Calculer.**
On obtient $V(X)=\frac13\left(1-\frac13\right)=\frac13\times\frac23=\frac{2}{9}$.
**Étape 3 — Identifier $k$.**
Comme $V(X)=\frac{k}{9}$, on a $k=2$. On vérifie que $V(X)=\frac29\approx0{,}222$ et que $0\le V(X)\le\frac14$. L'écart type correspondant vaut alors $\sigma(X)=\frac{\sqrt2}{3}$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal{B}\left(\frac12\right)$, la variance vaut $V(X)=p(1-p)$.
**Étape 2 — Calculer.**
On obtient $V(X)=\frac12\times\left(1-\frac12\right)=\frac12\times\frac12=\frac14$.
**Étape 3 — Conclure.**
La variance est bien égale à $\frac14$. On peut aussi écrire $\sigma(X)=\sqrt{\frac14}=\frac12$, ce qui est la valeur maximale de l'écart type d'une variable de Bernoulli. L'affirmation proposée est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal{B}(0{,}2)$, on a $V(X)=0{,}2\times0{,}8=0{,}16$.
**Étape 2 — Prendre la racine carrée.**
L'écart type est $\sigma(X)=\sqrt{V(X)}=\sqrt{0{,}16}$.
**Étape 3 — Calculer et choisir.**
Comme $0{,}4^2=0{,}16$, on a $\sigma(X)=0{,}4$. La proposition C est correcte ; A est la variance, B le paramètre et D vaut $1-p$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}4$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $X\sim\mathcal{B}(p)$ avec $0<p<1$, on a $V(X)=p(1-p)$ avec $p>0$ et $1-p>0$, donc $V(X)>0$ : A est vraie.
**Étape 2 — Vérifier B et C.**
B : une variance est toujours positive ou nulle, donc $V(X)\ge0$, vrai. C : par définition, une variable de Bernoulli ne prend que les valeurs $0$ et $1$, vrai.
**Étape 3 — Réfuter D.**
D confond l'espérance et la variance : $E(X)=p$ et non $p(1-p)$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)>0$ », la proposition B : « $V(X)\ge0$ » et la proposition C : « $X$ ne prend que les valeurs $0$ et $1$ ».`,
    r`**Étape 1 — Écrire l'équation.**
Pour $X\sim\mathcal{B}(p)$, la variance vaut $V(X)=p(1-p)$. On résout donc $p(1-p)=0{,}24$.
**Étape 2 — Résoudre.**
Cela donne $p-p^2=0{,}24$, soit $p^2-p+0{,}24=0$. Les solutions sont $p=0{,}4$ et $p=0{,}6$, car $0{,}4\times0{,}6=0{,}24$ et $0{,}4+0{,}6=1$.
**Étape 3 — Utiliser la condition $p>0{,}5$.**
Seule la valeur $p=0{,}6$ convient. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}6$ ».`,
    r`**Étape 1 — Retrouver $p$.**
Pour $X\sim\mathcal{B}(p)$, on a $E(X)=p$. L'égalité $E(X)=0{,}35$ donne donc $p=0{,}35$.
**Étape 2 — Appliquer la formule de la variance.**
On a $V(X)=p(1-p)=0{,}35\times(1-0{,}35)$.
**Étape 3 — Calculer.**
On obtient $V(X)=0{,}35\times0{,}65=0{,}2275$. On vérifie que $p\in[0\,;\,1]$ et que $0{,}2275\le\frac14$. L'écart type correspondant vaut $\sqrt{0{,}2275}$.

> **Conclusion.** La réponse est $\boxed{0.2275}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)$.
**Étape 2 — Majorer la variance.**
On écrit $p(1-p)=\frac14-\left(p-\frac12\right)^2$. Comme un carré est positif ou nul, $V(X)\le\frac14=0{,}25$.
**Étape 3 — Conclure.**
La variance ne peut pas dépasser $0{,}25$ ; la valeur $0{,}3$ est donc impossible. On a bien $0{,}3>\frac14$, donc aucun paramètre $p\in[0\,;\,1]$ ne convient. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
On a $V(X)=p(1-p)=\frac14-\left(p-\frac12\right)^2$. Un carré étant positif ou nul, $V(X)\le\frac14$ : A est vraie. L'égalité $V(X)=\frac14$ équivaut à $p-\frac12=0$, soit $p=\frac12$ : B est vraie.
**Étape 2 — Vérifier C.**
Si $E(X)=\frac12$, alors $p=\frac12$, donc $V(X)=\frac12\left(1-\frac12\right)=\frac14$ : C est vraie.
**Étape 3 — Réfuter D.**
Pour $p=0$, on a $V(X)=0$, qui n'est pas supérieur ou égal à $\frac14$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)\le\frac14$ », la proposition B : « $V(X)=\frac14$ si et seulement si $p=\frac12$ » et la proposition C : « $E(X)=\frac12$ implique $V(X)=\frac14$ ».`,
    r`**Étape 1 — Écrire la variance.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)=\frac14-\left(p-\frac12\right)^2$.
**Étape 2 — Trouver le maximum.**
Le carré $\left(p-\frac12\right)^2$ est minimal, égal à $0$, lorsque $p=\frac12$. La variance est alors maximale.
**Étape 3 — Calculer ce maximum.**
On obtient $V(X)=\frac12\left(1-\frac12\right)=\frac14=0{,}25$. La variance maximale est donc $0{,}25$.

> **Conclusion.** La réponse est $\boxed{0.25}$.`,
  ],
  "1re-variables-aleatoires-p4-s2": [
    r`**Étape 1 — Rappeler la définition de l'indicatrice.**
Pour un événement $A$, la variable aléatoire $I_A$ vaut $1$ lorsque $A$ est réalisé et $0$ lorsque $A$ ne l'est pas.
**Étape 2 — Traduire les valeurs possibles.**
On écrit donc $I_A=1$ sur $A$ et $I_A=0$ sur $\overline{A}$, ce qui donne l'égalité $P(I_A=1)=P(A)$.
**Étape 3 — Choisir la proposition.**
A inverse les valeurs $0$ et $1$, B est constante et D confond la variable avec ses probabilités. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $I_A$ prend la valeur $1$ si $A$ est réalisé et $0$ sinon. ».`,
    r`**Étape 1 — Utiliser le lien entre indicatrice et Bernoulli.**
La variable $I_A$ suit la loi de Bernoulli de paramètre $P(A)$.
**Étape 2 — Appliquer la formule de l'espérance.**
Pour une variable de Bernoulli de paramètre $p$, on a $E(X)=p$. Ici $p=P(A)=0{,}3$.
**Étape 3 — Calculer et choisir.**
On obtient $E(I_A)=0{,}3$. La proposition A est correcte ; B vaut $1-P(A)$, C est la valeur maximale et D est $P(A)^2$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}3$ ».`,
    r`**Étape 1 — Identifier le paramètre.**
L'événement $A$ a pour probabilité $P(A)=0{,}42$, donc la variable $I_A$ suit la loi de Bernoulli de paramètre $0{,}42$.
**Étape 2 — Appliquer la propriété du cours.**
Pour tout événement $A$, on a $E(I_A)=P(A)$.
**Étape 3 — Calculer et vérifier.**
On obtient donc $E(I_A)=0{,}42$. Le calcul direct donne $0\times(1-0{,}42)+1\times0{,}42=0{,}42$, ce qui confirme le résultat.

> **Conclusion.** La réponse est $\boxed{0.42}$.`,
    r`**Étape 1 — Reconnaître une variable de Bernoulli.**
La variable $I_A$ ne prend que les valeurs $1$ et $0$, avec $P(I_A=1)=P(A)$ et $P(I_A=0)=1-P(A)$.
**Étape 2 — Identifier la loi.**
C'est exactement la définition d'une variable de Bernoulli de paramètre $p=P(A)$.
**Étape 3 — Conclure.**
Ainsi $I_A$ suit bien la loi $\mathcal{B}(P(A))$, et l'affirmation proposée est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Relier $I_A=1$ à la réalisation de $A$.**
Par définition, $I_A=1$ si et seulement si l'événement $A$ est réalisé.
**Étape 2 — En déduire la probabilité.**
Les événements $\{I_A=1\}$ et $A$ sont donc identiques, d'où $P(I_A=1)=P(A)$.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte ; A donne la probabilité de $I_A=0$, C est une erreur de calcul et D est la somme des deux probabilités.

> **Conclusion.** La bonne réponse est la proposition B : « $P(A)$ ».`,
    r`**Étape 1 — Écrire la loi de $I_A$.**
La variable $I_A$ vaut $1$ avec la probabilité $P(A)$ et $0$ avec la probabilité $1-P(A)$.
**Étape 2 — Calculer l'espérance.**
On a $E(I_A)=0\times(1-P(A))+1\times P(A)$.
**Étape 3 — Simplifier et choisir.**
On obtient $E(I_A)=P(A)$. La proposition C est correcte ; A est $1-P(A)$, B est $P(A)^2$ et D donnerait une espérance nulle, impossible si $P(A)>0$.

> **Conclusion.** La bonne réponse est la proposition C : « $P(A)$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
La variable $I_A$ suit la loi de Bernoulli de paramètre $p=P(A)=0{,}2$. Sa variance vaut donc $V(I_A)=p(1-p)$.
**Étape 2 — Calculer.**
On obtient $V(I_A)=0{,}2\times(1-0{,}2)=0{,}2\times0{,}8=0{,}16$.
**Étape 3 — Vérifier l'ordre de grandeur.**
La variance obtenue est bien comprise entre $0$ et $\frac14=0{,}25$, ce qui est cohérent. Le résultat est donc $0{,}16$.

> **Conclusion.** La réponse est $\boxed{0.16}$.`,
    r`**Étape 1 — Identifier l'événement complémentaire.**
La variable $I_{\overline{A}}$ vaut $1$ si et seulement si $A$ n'est pas réalisé.
**Étape 2 — Utiliser l'espérance de l'indicatrice.**
On sait que $E(I_{\overline{A}})=P(\overline{A})$, et $P(\overline{A})=1-P(A)$.
**Étape 3 — Calculer.**
Avec $P(A)=0{,}7$, on obtient $E(I_{\overline{A}})=1-0{,}7=0{,}3$. On peut aussi écrire $I_{\overline{A}}=1-I_A$, d'où $E(I_{\overline{A}})=1-E(I_A)=1-0{,}7=0{,}3$.

> **Conclusion.** La réponse est $\boxed{0.3}$.`,
    r`**Étape 1 — Examiner les valeurs possibles de la somme.**
Pour chaque issue, $A$ est réalisé ou ne l'est pas : la variable $I_A$ vaut donc soit $1$, soit $0$.
**Étape 2 — Calculer $I_A+I_{\overline{A}}$.**
Si $A$ est réalisé, alors $I_A=1$ et $I_{\overline{A}}=0$, donc la somme vaut $1$. Si $A$ n'est pas réalisé, alors $I_A=0$ et $I_{\overline{A}}=1$, donc la somme vaut encore $1$.
**Étape 3 — Conclure et choisir.**
Ainsi $I_A+I_{\overline{A}}=1$ pour toute issue. La proposition D est correcte ; A, B et C ne donnent pas cette constante.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : par définition, $I_A$ ne prend que les valeurs $0$ et $1$, donc l'affirmation est vraie. B : l'indicatrice suit la loi de Bernoulli de paramètre $P(A)$, dont l'espérance vaut $P(A)$, donc $E(I_A)=P(A)$ est vraie.
**Étape 2 — Vérifier C.**
C : la variance d'une variable de Bernoulli de paramètre $p=P(A)$ est $V(I_A)=P(A)(1-P(A))$, donc C est vraie.
**Étape 3 — Réfuter D.**
D : l'espérance vaut $P(A)$ et non $1-P(A)$ ; c'est l'espérance de l'indicatrice du complémentaire qui vaut $1-P(A)$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $I_A$ prend uniquement les valeurs $0$ et $1$. », la proposition B : « $E(I_A)=P(A)$. » et la proposition C : « $V(I_A)=P(A)(1-P(A))$. ».`,
    r`**Étape 1 — Utiliser la loi de Bernoulli.**
La variable $I_A$ suit la loi de Bernoulli de paramètre $p=P(A)=0{,}25$. Sa variance est $V(I_A)=p(1-p)$.
**Étape 2 — Calculer.**
On obtient $V(I_A)=0{,}25\times(1-0{,}25)=0{,}25\times0{,}75$.
**Étape 3 — Conclure et choisir.**
Comme $0{,}25\times0{,}75=0{,}1875$, la variance vaut $0{,}1875$. La proposition C est correcte ; A est le paramètre, B est $p^2=0{,}0625$ et D vaut $1-p$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}1875$ ».`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
Pour toutes variables aléatoires $I_A$ et $I_B$, on a $E(I_A+I_B)=E(I_A)+E(I_B)$.
**Étape 2 — Remplacer les espérances.**
Or $E(I_A)=P(A)=0{,}3$ et $E(I_B)=P(B)=0{,}2$.
**Étape 3 — Calculer et interpréter.**
On obtient $E(I_A+I_B)=0{,}3+0{,}2=0{,}5$. Comme $A$ et $B$ sont disjoints, on a aussi $I_A+I_B=I_{A\cup B}$ et $E(I_A+I_B)=P(A\cup B)=0{,}5$, ce qui est cohérent.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Analyser les valeurs de $I_{A\cup B}$.**
Si $A\cup B$ est réalisé, alors $A$ ou $B$ est réalisé. Comme $A$ et $B$ sont disjoints, ils ne peuvent pas l'être simultanément.
**Étape 2 — Comparer $I_{A\cup B}$ et $I_A+I_B$.**
Dans ce cas, exactement l'une des deux variables $I_A$ et $I_B$ vaut $1$, donc $I_A+I_B=1$. Si $A\cup B$ n'est pas réalisé, alors $I_A=I_B=0$ et $I_A+I_B=0$.
**Étape 3 — Conclure.**
Les deux variables prennent les mêmes valeurs dans tous les cas, donc $I_{A\cup B}=I_A+I_B$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Examiner les valeurs du produit.**
La variable $I_A\times I_B$ vaut $1$ si et seulement si $I_A=1$ et $I_B=1$, c'est-à-dire si $A$ et $B$ sont tous deux réalisés.
**Étape 2 — Reconnaître l'intersection.**
Les événements $A$ et $B$ sont tous deux réalisés exactement lorsque l'événement $A\cap B$ est réalisé.
**Étape 3 — Conclure et choisir.**
On a donc $I_{A\cap B}=I_A\times I_B$. La proposition B est correcte ; A correspond à une réunion, C ferait apparaître des valeurs négatives et D ne convient pas.

> **Conclusion.** La bonne réponse est la proposition B : « $I_A\times I_B$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : pour chaque issue, $I_{\overline{A}}=1-I_A$, car l'une des deux variables vaut $1$ et l'autre $0$ ; c'est vrai. B : le produit $I_A\times I_B$ vaut $1$ si et seulement si $A$ et $B$ sont réalisés, donc $I_{A\cap B}=I_A\times I_B$ ; c'est vrai.
**Étape 2 — Vérifier C.**
C : la formule du crible pour les indicatrices donne $I_{A\cup B}=I_A+I_B-I_{A\cap B}$. En effet, si $A$ et $B$ sont simultanément réalisés, $1+1-1=1$, sinon le calcul redonne le bon résultat. C est vraie.
**Étape 3 — Réfuter D.**
D : $I_A^2=I_A$, car $0^2=0$ et $1^2=1$. En particulier $I_A^2$ n'est pas identiquement nul. D est fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $I_{\overline{A}}=1-I_A$ », la proposition B : « $I_{A\cap B}=I_A\times I_B$ » et la proposition C : « $I_{A\cup B}=I_A+I_B-I_{A\cap B}$ ».`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
On a toujours $E(I_A+I_B)=E(I_A)+E(I_B)=P(A)+P(B)$.
**Étape 2 — Remplacer les données.**
Ici $P(A)=0{,}4$ et $P(B)=0{,}3$, donc $E(I_A+I_B)=0{,}4+0{,}3$.
**Étape 3 — Calculer et choisir.**
On obtient $E(I_A+I_B)=0{,}7$. La proposition D est correcte ; A est le produit $0{,}4\times0{,}3$, B et C oublient l'un des deux événements.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}7$ ».`,
    r`**Étape 1 — Transformer le produit d'indicatrices.**
Pour deux événements $A$ et $B$, on a $I_A\times I_B=I_{A\cap B}$.
**Étape 2 — Prendre l'espérance.**
On en déduit $E(I_A\times I_B)=E(I_{A\cap B})=P(A\cap B)$.
**Étape 3 — Utiliser la donnée et vérifier.**
L'énoncé donne $P(A\cap B)=0{,}1$, donc $E(I_A\times I_B)=0{,}1$. On vérifie que $P(A\cap B)\le P(A)$ et $P(A\cap B)\le P(B)$, soit $0{,}1\le0{,}5$ et $0{,}1\le0{,}4$, ce qui est cohérent.

> **Conclusion.** La réponse est $\boxed{0.1}$.`,
    r`**Étape 1 — Calculer $I_A^2$ selon les valeurs de $I_A$.**
Si $A$ n'est pas réalisé, alors $I_A=0$ et $I_A^2=0$. Si $A$ est réalisé, alors $I_A=1$ et $I_A^2=1$.
**Étape 2 — Comparer avec $I_A$.**
Dans les deux cas, on obtient $I_A^2=I_A$, et non $I_A^2=0$.
**Étape 3 — Conclure.**
L'égalité $I_A^2=0$ serait vraie seulement si $I_A$ était toujours nulle, ce qui n'est pas le cas en général. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la linéarité de l'espérance donne $E(I_A+I_B)=E(I_A)+E(I_B)=P(A)+P(B)$, vrai. B : on sait que $I_{A\cup B}=I_A+I_B-I_{A\cap B}$ ; en prenant l'espérance, on obtient $P(A\cup B)=E(I_A+I_B-I_{A\cap B})$, vrai.
**Étape 2 — Vérifier C.**
C : la variable $I_A$ suit la loi de Bernoulli de paramètre $P(A)$, donc sa variance vaut $V(I_A)=P(A)(1-P(A))$, vrai.
**Étape 3 — Réfuter D.**
D : l'égalité $I_{A\cup B}=I_A+I_B$ n'est pas vraie pour tous les événements. Par exemple, si $A=B$ est de probabilité non nulle, alors $I_{A\cup B}=I_A$ tandis que $I_A+I_B=2I_A$, ce qui diffère. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(I_A+I_B)=P(A)+P(B)$ », la proposition B : « $P(A\cup B)=E(I_A+I_B-I_{A\cap B})$ » et la proposition C : « $V(I_A)=P(A)(1-P(A))$ ».`,
    r`**Étape 1 — Utiliser la formule de la réunion.**
Pour deux événements $A$ et $B$, on a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.
**Étape 2 — Exprimer l'espérance demandée.**
Comme $E(I_A+I_B)=E(I_A)+E(I_B)=P(A)+P(B)$, la formule précédente donne $E(I_A+I_B)=P(A\cup B)+P(A\cap B)$.
**Étape 3 — Calculer.**
Avec $P(A\cup B)=0{,}8$ et $P(A\cap B)=0{,}2$, on obtient $E(I_A+I_B)=0{,}8+0{,}2=1$. On vérifie que $E(I_A+I_B)=P(A)+P(B)$ peut bien valoir $1$, ce qui est le cas lorsque $P(A)+P(B)=1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
  ],
  "1re-variables-aleatoires-p4-s3": [
    r`**Étape 1 — Écrire la variance.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)$.
**Étape 2 — Utiliser la forme canonique.**
On sait que $p(1-p)=\frac14-\left(p-\frac12\right)^2$. Comme un carré est positif ou nul, $\left(p-\frac12\right)^2\ge0$, donc $V(X)\le\frac14$.
**Étape 3 — Atteindre le maximum et choisir.**
L'égalité est obtenue pour $p=\frac12$. Le maximum de $V(X)$ vaut donc $\frac14$. La proposition C est correcte ; A et B sont trop grands et D est le minimum.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac14$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
On a $V(X)=p(1-p)=\frac14-\left(p-\frac12\right)^2$. L'égalité $V(X)=\frac14$ équivaut donc à $\left(p-\frac12\right)^2=0$.
**Étape 2 — Isoler $p$.**
Un carré est nul si et seulement si sa base est nulle : $p-\frac12=0$, soit $p=\frac12$.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte. Pour $p=0$ ou $p=1$, la variance vaut $0$, et pour $p=\frac14$, elle vaut $\frac{3}{16}$, qui est strictement inférieur à $\frac14$.

> **Conclusion.** La bonne réponse est la proposition B : « $p=\frac12$ ».`,
    r`**Étape 1 — Écrire la variance en fonction de $p$.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)=\frac14-\left(p-\frac12\right)^2$.
**Étape 2 — Chercher le maximum.**
Cette expression est maximale lorsque le carré $\left(p-\frac12\right)^2$ est minimal, c'est-à-dire lorsqu'il vaut $0$.
**Étape 3 — Conclure.**
On obtient $p-\frac12=0$, donc $p=\frac12$. Pour cette valeur, $V(X)=\frac12\times\frac12=\frac14$, qui est bien le maximum.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la formule de la variance.**
Pour $X\sim\mathcal{B}(p)$ avec $p\in[0\,;\,1]$, on a $V(X)=p(1-p)$.
**Étape 2 — Majorer.**
On écrit $V(X)=\frac14-\left(p-\frac12\right)^2$. Or $\left(p-\frac12\right)^2\ge0$ pour tout réel $p$.
**Étape 3 — Conclure.**
On en déduit $V(X)\le\frac14$. L'inégalité est donc toujours vraie, avec égalité lorsque $p=\frac12$. Pour $p=0$ ou $p=1$, la variance vaut $0$, ce qui est bien inférieur ou égal à $\frac14$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Relier dispersion et variance.**
La dispersion d'une variable aléatoire est mesurée par sa variance et son écart type. Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)$.
**Étape 2 — Localiser le maximum.**
La forme canonique $V(X)=\frac14-\left(p-\frac12\right)^2$ montre que la variance est maximale lorsque $p-\frac12=0$.
**Étape 3 — Conclure et choisir.**
On obtient $p=\frac12$, qui correspond à des issues équiprobables. La proposition C est correcte ; en $p=0$ ou $p=1$, la variance est nulle.

> **Conclusion.** La bonne réponse est la proposition C : « $p=\frac12$ ».`,
    r`**Étape 1 — Développer le membre de droite.**
On a $\frac14-(p-a)^2=\frac14-\left(p^2-2ap+a^2\right)=-p^2+2ap+\frac14-a^2$.
**Étape 2 — Comparer avec $p(1-p)$.**
Or $p(1-p)=-p^2+p$. En identifiant les coefficients de $p$, on doit avoir $2a=1$.
**Étape 3 — Résoudre et choisir.**
On obtient $a=\frac12$. On vérifie alors $\frac14-a^2=\frac14-\frac14=0$, ce qui correspond au terme constant de $p(1-p)$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $a=\frac12$ ».`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal{B}(0{,}2)$, on a $V(X)=p(1-p)=0{,}2\times0{,}8=0{,}16$.
**Étape 2 — Calculer l'écart demandé.**
On a $\frac14=0{,}25$, donc $\frac14-V(X)=0{,}25-0{,}16$.
**Étape 3 — Conclure et vérifier.**
On obtient $0{,}09$. On peut aussi écrire $\frac14-V(X)=\left(p-\frac12\right)^2=(0{,}2-0{,}5)^2=(-0{,}3)^2=0{,}09$, ce qui confirme le résultat.

> **Conclusion.** La réponse est $\boxed{0.09}$.`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal{B}\left(\frac14\right)$, on a $V(X)=p(1-p)=\frac14\times\frac34=\frac{3}{16}$.
**Étape 2 — Calculer l'écart demandé.**
Comme $\frac14=\frac{4}{16}$, on obtient $\frac14-V(X)=\frac{4}{16}-\frac{3}{16}=\frac{1}{16}$.
**Étape 3 — Écrire en décimal.**
On a $\frac{1}{16}=0{,}0625$. On vérifie avec la forme canonique : $\left(\frac14-\frac12\right)^2=\left(-\frac14\right)^2=\frac{1}{16}$.

> **Conclusion.** La réponse est $\boxed{0.0625}$.`,
    r`**Étape 1 — Développer le carré.**
On a $\left(p-\frac12\right)^2=p^2-p+\frac14$.
**Étape 2 — Calculer la différence.**
Ainsi $\frac14-\left(p-\frac12\right)^2=\frac14-\left(p^2-p+\frac14\right)=-p^2+p$.
**Étape 3 — Factoriser et choisir.**
On retrouve $-p^2+p=p(1-p)$. La proposition B est donc correcte ; A ajoute le carré au lieu de le retrancher, C a le signe inverse et D vaut $p^2-p+\frac14$, qui n'est pas $p(1-p)$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac14-\left(p-\frac12\right)^2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la forme canonique $V(X)=p(1-p)=\frac14-\left(p-\frac12\right)^2$ montre que $V(X)\le\frac14$, vrai. B : l'égalité $V(X)=\frac14$ impose $\left(p-\frac12\right)^2=0$, donc $p=\frac12$, vrai.
**Étape 2 — Vérifier C.**
C : si $p=0$, alors $V(X)=0\times1=0$ ; si $p=1$, alors $V(X)=1\times0=0$. C est vraie.
**Étape 3 — Réfuter D.**
D : en $p=0$ ou $p=1$, la variance vaut $0$, qui est le minimum et non le maximum. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)\le\frac14$ », la proposition B : « $V(X)=\frac14$ si et seulement si $p=\frac12$ » et la proposition C : « $V(X)=0$ lorsque $p=0$ ou $p=1$ ».`,
    r`**Étape 1 — Calculer $V(X)$.**
Pour $X\sim\mathcal{B}(0{,}3)$, on a $V(X)=0{,}3\times(1-0{,}3)=0{,}3\times0{,}7=0{,}21$.
**Étape 2 — Calculer $V(Y)$.**
Pour $Y\sim\mathcal{B}(0{,}7)$, on a $V(Y)=0{,}7\times(1-0{,}7)=0{,}7\times0{,}3=0{,}21$.
**Étape 3 — Comparer et choisir.**
On obtient $V(X)=V(Y)=0{,}21$. La proposition B est correcte. On pouvait aussi remarquer que $0{,}7=1-0{,}3$ et que $p(1-p)=(1-p)p$.

> **Conclusion.** La bonne réponse est la proposition B : « $V(X)=V(Y)$ ».`,
    r`**Étape 1 — Écrire l'équation.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)$. On résout donc $p(1-p)=0{,}24$, soit $p^2-p+0{,}24=0$.
**Étape 2 — Trouver les solutions.**
On vérifie que $0{,}4$ et $0{,}6$ sont solutions : $0{,}4(1-0{,}4)=0{,}4\times0{,}6=0{,}24$ et $0{,}6(1-0{,}6)=0{,}6\times0{,}4=0{,}24$. Ce sont les deux solutions car $p$ et $1-p$ ont la même variance.
**Étape 3 — Utiliser $p<\frac12$.**
Seule la valeur $p=0{,}4$ est inférieure à $\frac12$. Le paramètre cherché est donc $p=0{,}4$.

> **Conclusion.** La réponse est $\boxed{0.4}$.`,
    r`**Étape 1 — Calculer $V(X)$.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)$.
**Étape 2 — Calculer $V(Y)$.**
Pour $Y\sim\mathcal{B}(1-p)$, on a $V(Y)=(1-p)\bigl(1-(1-p)\bigr)=(1-p)p$.
**Étape 3 — Comparer.**
Comme la multiplication est commutative, $(1-p)p=p(1-p)$, donc $V(X)=V(Y)$. Les deux loi ont la même variance, même si leurs espérances diffèrent en général. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la forme canonique.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=\frac14-\left(p-\frac12\right)^2$.
**Étape 2 — Résoudre $V(X)=\frac14$.**
L'égalité $V(X)=\frac14$ donne $\left(p-\frac12\right)^2=0$, donc $p-\frac12=0$.
**Étape 3 — Conclure et choisir.**
On obtient $p=\frac12$. La proposition D est correcte ; en $p=0$ ou $p=1$ la variance est nulle, et en $p=\frac14$ elle vaut $\frac{3}{16}$.

> **Conclusion.** La bonne réponse est la proposition D : « $p=\frac12$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : on a $V(X)=p(1-p)=\frac14-\left(p-\frac12\right)^2$, vrai. B : un carré étant positif ou nul, $V(X)\le\frac14$, vrai.
**Étape 2 — Vérifier C.**
C : la variance de la loi $\mathcal{B}(1-p)$ vaut $(1-p)\bigl(1-(1-p)\bigr)=(1-p)p=p(1-p)=V(X)$, vrai.
**Étape 3 — Réfuter D.**
D : la forme canonique montre que $V(X)$ est maximale en $p=\frac12$, et non minimale. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)=\frac14-\left(p-\frac12\right)^2$ », la proposition B : « $V(X)\le\frac14$ » et la proposition C : « La variance de la loi $\mathcal{B}(1-p)$ est égale à $V(X)$. ».`,
    r`**Étape 1 — Écrire l'équation.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)=\frac{3}{16}$. Cela donne $p^2-p+\frac{3}{16}=0$.
**Étape 2 — Résoudre.**
Les nombres $\frac14$ et $\frac34$ ont pour somme $1$ et pour produit $\frac{3}{16}$, donc ce sont les deux solutions : $\frac14\left(1-\frac14\right)=\frac{3}{16}$ et $\frac34\left(1-\frac34\right)=\frac{3}{16}$.
**Étape 3 — Utiliser $p>\frac12$.**
Seule la valeur $p=\frac34$ est strictement supérieure à $\frac12$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac34$ ».`,
    r`**Étape 1 — Calculer $V_{0{,}4}$.**
Pour la loi $\mathcal{B}(0{,}4)$, on a $V_{0{,}4}=0{,}4\times(1-0{,}4)=0{,}4\times0{,}6=0{,}24$.
**Étape 2 — Calculer $V_{0{,}1}$.**
Pour la loi $\mathcal{B}(0{,}1)$, on a $V_{0{,}1}=0{,}1\times(1-0{,}1)=0{,}1\times0{,}9=0{,}09$.
**Étape 3 — Soustraire.**
On obtient $V_{0{,}4}-V_{0{,}1}=0{,}24-0{,}09=0{,}15$. On vérifie que $0{,}4$ est plus proche de $\frac12$ que $0{,}1$, donc sa variance est bien plus grande.

> **Conclusion.** La réponse est $\boxed{0.15}$.`,
    r`**Étape 1 — Écrire l'hypothèse.**
Si $X\sim\mathcal{B}(p)$ a une variance égale à $\frac14$, alors $p(1-p)=\frac14$.
**Étape 2 — Transformer l'égalité.**
On écrit $p(1-p)=\frac14-\left(p-\frac12\right)^2$. L'égalité $\frac14-\left(p-\frac12\right)^2=\frac14$ donne $\left(p-\frac12\right)^2=0$.
**Étape 3 — Conclure.**
On en déduit $p-\frac12=0$, donc $p=\frac12$. L'affirmation est vraie ; c'est aussi le cas d'égalité dans la propriété de variance maximale.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : on a $p(1-p)=\frac14-\left(p-\frac12\right)^2\le\frac14$, donc $p(1-p)\le\frac14$, vrai. B : l'égalité $p(1-p)=\frac14$ impose $\left(p-\frac12\right)^2=0$, donc $p=\frac12$, vrai.
**Étape 2 — Vérifier C.**
C : la variance est majorée par $\frac14$, donc l'écart type $\sigma(X)=\sqrt{p(1-p)}$ est majoré par $\sqrt{\frac14}=\frac12$. Cette valeur est atteinte pour $p=\frac12$ ; l'écart type maximal est bien $\frac12$, vrai.
**Étape 3 — Réfuter D.**
D : pour $p=0$ par exemple, $V(X)=0$, qui n'est pas supérieur ou égal à $\frac14$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $p(1-p)\le\frac14$ », la proposition B : « $p(1-p)=\frac14$ si et seulement si $p=\frac12$ » et la proposition C : « L'écart type maximal de $X$ est $\frac12$. ».`,
    r`**Étape 1 — Écrire l'équation.**
Pour $X\sim\mathcal{B}(p)$, on a $V(X)=p(1-p)$. On résout $p(1-p)=0{,}16$, soit $p^2-p+0{,}16=0$.
**Étape 2 — Trouver les solutions.**
On a $0{,}2(1-0{,}2)=0{,}2\times0{,}8=0{,}16$ et $0{,}8(1-0{,}8)=0{,}8\times0{,}2=0{,}16$. Les deux solutions sont donc $p=0{,}2$ et $p=0{,}8$.
**Étape 3 — Utiliser l'intervalle imposé.**
Comme $p\in\left[0\,;\,\frac12\right]$, seule la valeur $p=0{,}2$ convient.

> **Conclusion.** La réponse est $\boxed{0.2}$.`,
  ],
  "1re-variables-aleatoires-p5-s0": [
    r`**Étape 1 — Repérer la répétition.**
Un schéma de Bernoulli consiste à répéter une même épreuve de Bernoulli un nombre $n$ de fois.
**Étape 2 — Repérer les conditions.**
Les $n$ épreuves doivent être identiques, c'est-à-dire avoir la même probabilité de succès $p$, et indépendantes les unes des autres.
**Étape 3 — Choisir la proposition.**
La proposition B résume ces deux conditions. A ne répète pas l'épreuve, C autorise un paramètre variable et D supprime l'indépendance.

> **Conclusion.** La bonne réponse est la proposition B : « la répétition de $n$ épreuves de Bernoulli identiques et indépendantes, de même probabilité de succès $p$. ».`,
    r`**Étape 1 — Écarter les expériences sans répétition.**
A décrit des tirages sans remise, donc des épreuves qui ne sont pas indépendantes. B s'arrête au premier succès : le nombre d'épreuves n'est pas fixé à l'avance. D ne comporte qu'une seule épreuve.
**Étape 2 — Vérifier la situation C.**
Dans C, on répète $n=5$ fois la même épreuve de Bernoulli « obtenir un $6$ », avec $p=\frac16$, de façon indépendante. C'est donc un schéma de Bernoulli.
**Étape 3 — Conclure.**
La seule situation qui correspond à la définition est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « On lance cinq fois de suite un dé équilibré, de façon indépendante, et on observe si l'on obtient un $6$. ».`,
    r`**Étape 1 — Identifier l'épreuve répétée.**
On lance un dé équilibré et on observe si l'on obtient un $6$. C'est une épreuve de Bernoulli de paramètre $p=\frac16$.
**Étape 2 — Compter les répétitions.**
L'énoncé indique que l'on lance le dé $6$ fois de suite, de façon indépendante.
**Étape 3 — Conclure.**
Le nombre d'épreuves répétées est donc $n=6$. Le schéma a pour paramètres $n=6$ et $p=\frac16$.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Relire la définition.**
Un schéma de Bernoulli de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli identiques et indépendantes, avec la même probabilité de succès $p$.
**Étape 2 — Vérifier les termes de l'énoncé.**
L'énoncé parle bien de $n$ épreuves identiques et indépendantes. L'indépendance signifie que le résultat d'une épreuve ne modifie pas les probabilités des suivantes.
**Étape 3 — Conclure.**
L'affirmation correspond exactement à la définition : elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier le nombre d'épreuves.**
L'épreuve de Bernoulli est répétée $8$ fois, donc $n=8$.
**Étape 2 — Identifier la probabilité de succès.**
Chaque épreuve a pour paramètre $p=0{,}3$ et les répétitions sont indépendantes.
**Étape 3 — Choisir la proposition.**
Le schéma a donc pour paramètres $n=8$ et $p=0{,}3$ : la proposition A est correcte. B inverse les rôles, C et D donnent de mauvaises valeurs.

> **Conclusion.** La bonne réponse est la proposition A : « $n=8$ et $p=0{,}3$ ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Pour une suite précise de $n$ résultats, la probabilité est le produit des probabilités de chaque résultat, car les épreuves sont indépendantes.
**Étape 2 — Compter les facteurs.**
La suite comporte $k$ succès, chacun de probabilité $p$, et $n-k$ échecs, chacun de probabilité $1-p$.
**Étape 3 — Conclure et choisir.**
La probabilité vaut donc $p^k(1-p)^{n-k}$. La proposition C est correcte ; A compte le nombre de suites et non une suite précise, B additionne et D échange les rôles de $p$ et $1-p$.

> **Conclusion.** La bonne réponse est la proposition C : « $p^k(1-p)^{n-k}$ ».`,
    r`**Étape 1 — Identifier $n$ et $p$.**
On lance une pièce équilibrée $n=3$ fois, de façon indépendante, et le succès est « obtenir Pile », donc $p=\frac12$ et $1-p=\frac12$.
**Étape 2 — Appliquer la formule d'une suite précise.**
La suite Pile-Pile-Face comporte deux succès et un échec dans cet ordre, donc sa probabilité vaut $p^2(1-p)^1$.
**Étape 3 — Calculer.**
On obtient $\left(\frac12\right)^2\times\frac12=\frac18=0{,}125$. On peut aussi multiplier $\frac12\times\frac12\times\frac12$.

> **Conclusion.** La réponse est $\boxed{0.125}$.`,
    r`**Étape 1 — Préciser le protocole.**
L'urne contient $3$ boules rouges et $2$ boules bleues, soit $5$ boules au total. Comme on remet la boule après le premier tirage, les deux tirages sont indépendants et identiques.
**Étape 2 — Calculer chaque probabilité.**
La probabilité d'obtenir Rouge est $p=\frac35$ et celle d'obtenir Bleue est $1-p=\frac25$.
**Étape 3 — Multiplier.**
La probabilité d'obtenir Rouge puis Bleue vaut $\frac35\times\frac25=\frac{6}{25}=0{,}24$.

> **Conclusion.** La réponse est $\boxed{0.24}$.`,
    r`**Étape 1 — Analyser le tirage sans remise.**
On tire trois boules sans remise dans une urne. Le nombre d'épreuves est bien fixé ($n=3$), mais après chaque tirage la composition de l'urne change.
**Étape 2 — Vérifier l'indépendance.**
La probabilité d'obtenir une boule d'une couleur donnée au deuxième tirage dépend du résultat du premier. Les épreuves ne sont donc pas indépendantes.
**Étape 3 — Choisir la proposition.**
C'est l'absence d'indépendance qui empêche d'avoir un schéma de Bernoulli. La proposition B est correcte ; A, C et D ne décrivent pas la situation.

> **Conclusion.** La bonne réponse est la proposition B : « Les épreuves ne sont pas indépendantes, car la composition de l'urne change. ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : dans un schéma de Bernoulli, le nombre d'épreuves $n$ est fixé à l'avance, vrai. B : les épreuves sont identiques, donc ont la même probabilité de succès $p$, vrai. C : les épreuves sont indépendantes, vrai.
**Étape 2 — Réfuter D.**
D : dans un schéma de Bernoulli, la probabilité de succès $p$ est la même à chaque épreuve ; elle ne change pas. D est fausse.
**Étape 3 — Conclure.**
Les affirmations qui caractérisent un schéma de Bernoulli sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le nombre d'épreuves $n$ est fixé à l'avance. », la proposition B : « Les épreuves sont identiques. » et la proposition C : « Les épreuves sont indépendantes. ».`,
    r`**Étape 1 — Identifier les données.**
On répète $n=3$ fois une épreuve de Bernoulli de paramètre $p=0{,}2$. La suite $S,S,E$ comporte deux succès et un échec.
**Étape 2 — Appliquer la formule.**
Comme les épreuves sont indépendantes, la probabilité vaut $p^2(1-p)^1$.
**Étape 3 — Calculer et choisir.**
On obtient $0{,}2^2\times0{,}8=0{,}04\times0{,}8=0{,}032$. La proposition B est correcte ; A correspond à $0{,}2^3$ et C à $0{,}4^2$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}032$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$ épreuves indépendantes et $p=0{,}2$. La suite $S,S,E,E$ comporte deux succès et deux échecs.
**Étape 2 — Appliquer la formule d'une suite précise.**
Sa probabilité vaut $p^2(1-p)^2$, car il n'y a pas de coefficient binomial pour une suite précise.
**Étape 3 — Calculer.**
On obtient $0{,}2^2\times0{,}8^2=0{,}04\times0{,}64=0{,}0256$.

> **Conclusion.** La réponse est $\boxed{0.0256}$.`,
    r`**Étape 1 — Utiliser l'indépendance.**
Dans un schéma de Bernoulli, la probabilité d'une suite précise est le produit des probabilités de ses résultats.
**Étape 2 — Appliquer aux données.**
Pour $n=3$ et $p=0{,}4$, une suite précise avec deux succès et un échec a pour probabilité $p^2(1-p)$.
**Étape 3 — Conclure.**
On a bien $p^2(1-p)=0{,}4^2\times(1-0{,}4)=0{,}4^2\times0{,}6$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $n$, $p$ et $k$.**
On a $n=5$, $p=\frac13$, donc $1-p=\frac23$, et la suite considérée comporte $k=3$ succès et $2$ échecs.
**Étape 2 — Appliquer la formule d'une suite précise.**
La probabilité vaut $p^3(1-p)^2=\left(\frac13\right)^3\left(\frac23\right)^2$.
**Étape 3 — Choisir la proposition.**
La proposition C est correcte. A échange les exposants, B multiplie par $5$ comme s'il s'agissait de compter toutes les suites et D additionne au lieu de multiplier.

> **Conclusion.** La bonne réponse est la proposition C : « $\left(\frac13\right)^3\left(\frac23\right)^2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : on répète $5$ fois la même épreuve de Bernoulli « obtenir un $6$ », avec $p=\frac16$, de façon indépendante : c'est un schéma de Bernoulli, vrai. B : les tirages avec remise sont identiques et indépendants, donc forment un schéma de Bernoulli, vrai.
**Étape 2 — Vérifier C.**
C : on répète $10$ fois le lancer d'une pièce équilibrée, de façon indépendante, avec $p=\frac12$ : c'est un schéma de Bernoulli, vrai.
**Étape 3 — Réfuter D.**
D : un tirage sans remise modifie la composition du jeu à chaque tirage, donc les épreuves ne sont pas indépendantes. Ce n'est pas un schéma de Bernoulli. D est fausse. Les situations qui conviennent sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Lancer cinq fois de suite un dé équilibré, de façon indépendante, et observer si l'on obtient un $6$. », la proposition B : « Tirer quatre boules avec remise dans une urne et observer leur couleur. » et la proposition C : « Lancer dix fois de suite une pièce équilibrée, de façon indépendante, et observer Pile. ».`,
    r`**Étape 1 — Identifier les paramètres.**
L'urne contient $4$ rouges et $6$ bleues, soit $10$ boules. Comme on tire avec remise, chaque tirage est indépendant et la probabilité d'obtenir Rouge vaut $p=\frac{4}{10}=\frac25$, celle d'obtenir Bleue vaut $1-p=\frac{6}{10}=\frac35$.
**Étape 2 — Appliquer la formule.**
La suite Rouge-Rouge-Bleue comporte deux succès et un échec, donc sa probabilité vaut $\left(\frac25\right)^2\times\frac35$.
**Étape 3 — Calculer et choisir.**
On obtient $\frac{4}{25}\times\frac35=\frac{12}{125}$. La proposition D est correcte ; A correspond à trois boules rouges et C à trois boules bleues.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{12}{125}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=5$ épreuves indépendantes et $p=0{,}3$, donc $1-p=0{,}7$. La suite précise considérée comporte deux succès et trois échecs.
**Étape 2 — Appliquer la formule.**
Sa probabilité vaut $p^2(1-p)^3=0{,}3^2\times0{,}7^3$.
**Étape 3 — Calculer et vérifier.**
On obtient $0{,}09\times0{,}343=0{,}03087$. Cette valeur est bien comprise entre $0$ et $1$ ; on peut aussi l'écrire sous la forme fractionnaire $\frac{3087}{100000}$.

> **Conclusion.** La réponse est $\boxed{0.03087}$.`,
    r`**Étape 1 — Écrire la probabilité d'une suite.**
Dans un schéma de Bernoulli, une suite précise comportant $k$ succès et $n-k$ échecs a pour probabilité $p^k(1-p)^{n-k}$.
**Étape 2 — Analyser la dépendance à l'ordre.**
Cette expression fait intervenir le nombre $k$ de succès, mais pas leur position dans la suite. Deux suites qui ont le même nombre de succès ont donc la même probabilité, même si l'ordre diffère.
**Étape 3 — Conclure.**
La probabilité ne dépend pas de l'ordre des succès et des échecs. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : pour une suite précise avec $k$ succès dans un schéma de paramètres $n$ et $p$, la probabilité vaut $p^k(1-p)^{n-k}$, vrai. B : par définition du schéma de Bernoulli, les épreuves sont indépendantes, vrai.
**Étape 2 — Vérifier C.**
C : le nombre $n$ d'épreuves est fixé à l'avance dans un schéma de Bernoulli, vrai.
**Étape 3 — Réfuter D.**
D : deux suites ayant le même nombre de succès ont la même probabilité $p^k(1-p)^{n-k}$, car seule compte la multiplicité des succès et des échecs. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La probabilité d'une suite précise comportant $k$ succès vaut $p^k(1-p)^{n-k}$. », la proposition B : « Les épreuves sont indépendantes. » et la proposition C : « Le nombre $n$ est fixé à l'avance. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$, $p=0{,}25$ et $1-p=0{,}75$. La suite précise considérée comporte trois succès et un échec.
**Étape 2 — Appliquer la formule.**
Sa probabilité vaut $p^3(1-p)=0{,}25^3\times0{,}75$.
**Étape 3 — Calculer.**
On obtient $0{,}25^3=0{,}015625$, puis $0{,}015625\times0{,}75=0{,}01171875$. On peut vérifier que cette valeur est bien comprise entre $0$ et $1$.

> **Conclusion.** La réponse est $\boxed{0.01171875}$.`,
  ],
  "1re-variables-aleatoires-p5-s1": [
    r`**Étape 1 — Relire la définition de la loi binomiale.**
Dans un schéma de Bernoulli de paramètres $n$ et $p$, on répète $n$ épreuves identiques et indépendantes et on compte les succès.
**Étape 2 — Identifier la variable $X$.**
La variable aléatoire $X$ est le nombre total de succès obtenus à l'issue des $n$ épreuves.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte ; A compte les échecs, C et D ne sont pas des variables aléatoires de comptage.

> **Conclusion.** La bonne réponse est la proposition B : « le nombre total de succès obtenus à l'issue des $n$ épreuves. ».`,
    r`**Étape 1 — Identifier le nombre d'épreuves.**
Dans la notation $X\sim\mathcal{B}(n\,;\,p)$, le premier paramètre $n$ est le nombre d'épreuves de Bernoulli répétées.
**Étape 2 — Identifier la probabilité de succès.**
Le second paramètre $p$ est la probabilité de succès à chacune de ces $n$ épreuves.
**Étape 3 — Choisir la proposition.**
La proposition C est correcte. A inverse les rôles, B et D confondent $n$ ou $p$ avec un nombre de succès.

> **Conclusion.** La bonne réponse est la proposition C : « $n$ est le nombre d'épreuves et $p$ la probabilité de succès à chaque épreuve. ».`,
    r`**Étape 1 — Appliquer la formule de la loi binomiale.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}3)$, on a $P(X=0)=\binom50\times0{,}3^0\times(1-0{,}3)^5$.
**Étape 2 — Simplifier les facteurs.**
On sait que $\binom50=1$ et $0{,}3^0=1$, donc $P(X=0)=1\times1\times0{,}7^5$.
**Étape 3 — Calculer.**
On obtient $0{,}7^5=0{,}16807$. On vérifie que ce résultat est bien compris entre $0$ et $1$.

> **Conclusion.** La réponse est $\boxed{0.16807}$.`,
    r`**Étape 1 — Rappeler les valeurs possibles.**
Si $X\sim\mathcal{B}(n\,;\,p)$, alors $X$ est le nombre de succès obtenus en $n$ épreuves.
**Étape 2 — Compter les succès possibles.**
Le nombre de succès peut être $0$ (aucun succès), $1$, $2$, $3$ ou $4$ (tous les succès) lorsque $n=4$.
**Étape 3 — Conclure.**
Les valeurs possibles sont donc $0$, $1$, $2$, $3$ et $4$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la formule générale.**
Pour $X\sim\mathcal{B}(n\,;\,p)$ et $0\le k\le n$, la probabilité de $k$ succès vaut $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$.
**Étape 2 — Analyser les propositions.**
A oublie le coefficient binomial $\binom{n}{k}$, B échange les exposants de $p$ et de $1-p$, C remplace le coefficient binomial par $n$.
**Étape 3 — Choisir.**
La proposition D donne exactement la formule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}2)$ et $k=2$, on a $P(X=2)=\binom32\times0{,}2^2\times(1-0{,}2)^{3-2}$.
**Étape 2 — Calculer chaque facteur.**
On a $\binom32=3$, $0{,}2^2=0{,}04$ et $(0{,}8)^1=0{,}8$.
**Étape 3 — Multiplier et choisir.**
On obtient $P(X=2)=3\times0{,}04\times0{,}8=0{,}096$. La proposition B est correcte ; A est $0{,}2^3$, C oublie un succès et D est trop grand.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}096$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal{B}\left(4\,;\,\frac12\right)$ et $k=2$, on a $P(X=2)=\binom42\left(\frac12\right)^2\left(\frac12\right)^2$.
**Étape 2 — Calculer.**
On a $\binom42=6$ et $\left(\frac12\right)^4=\frac{1}{16}$, donc $P(X=2)=6\times\frac{1}{16}=\frac{6}{16}$.
**Étape 3 — Écrire en décimal.**
On obtient $\frac{6}{16}=\frac38=0{,}375$. On vérifie que cette probabilité est bien comprise entre $0$ et $1$.

> **Conclusion.** La réponse est $\boxed{0.375}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal{B}\left(3\,;\,\frac14\right)$ et $k=1$, on a $P(X=1)=\binom31\left(\frac14\right)^1\left(\frac34\right)^2$.
**Étape 2 — Calculer.**
On a $\binom31=3$, donc $P(X=1)=3\times\frac14\times\frac{9}{16}=\frac{27}{64}$.
**Étape 3 — Écrire en décimal.**
Comme $\frac{27}{64}=0{,}421875$, la probabilité vaut exactement $0{,}421875$. On vérifie que $0\le0{,}421875\le1$.

> **Conclusion.** La réponse est $\boxed{0.421875}$.`,
    r`**Étape 1 — Appliquer la formule avec $k=n$.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $P(X=n)=\binom{n}{n}p^n(1-p)^{n-n}$.
**Étape 2 — Simplifier.**
On sait que $\binom{n}{n}=1$ et $(1-p)^0=1$, donc $P(X=n)=p^n$.
**Étape 3 — Choisir la proposition.**
La proposition A est correcte ; B donne la probabilité de $X=0$, C est une espérance et D n'a pas de sens pour une probabilité.

> **Conclusion.** La bonne réponse est la proposition A : « $p^n$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : le nombre de succès dans $n$ épreuves peut être $0$, $1$, $\ldots$, $n$, vrai. B : c'est la formule de la loi binomiale $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$, vrai.
**Étape 2 — Vérifier C.**
C : la somme des probabilités de toutes les valeurs possibles de $X$ vaut $1$ ; on peut aussi le voir avec la formule du binôme $\sum_{k=0}^{n}\binom{n}{k}p^k(1-p)^{n-k}=(p+1-p)^n=1$. C est vraie.
**Étape 3 — Réfuter D.**
D : on a $P(X=n)=p^n$ et non $1-p^n$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X$ prend les valeurs $0$, $1$, $\ldots$, $n$. », la proposition B : « $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$ pour $0\le k\le n$. » et la proposition C : « La somme des probabilités $P(X=0)+\cdots+P(X=n)$ vaut $1$. ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}2)$ et $k=1$, on a $P(X=1)=\binom51\times0{,}2^1\times(1-0{,}2)^4$.
**Étape 2 — Calculer.**
On a $\binom51=5$, $0{,}2^1=0{,}2$ et $0{,}8^4=0{,}4096$. Ainsi $P(X=1)=5\times0{,}2\times0{,}4096=0{,}4096$.
**Étape 3 — Choisir la proposition.**
La proposition C est correcte ; A oublie un facteur, B correspond à $0{,}8^5$ et D à $0{,}2^?$ sans coefficient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}4096$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal{B}\left(5\,;\,\frac12\right)$ et $k=3$, on a $P(X=3)=\binom53\left(\frac12\right)^3\left(\frac12\right)^2$.
**Étape 2 — Calculer.**
On a $\binom53=10$ et $\left(\frac12\right)^5=\frac{1}{32}$, donc $P(X=3)=10\times\frac{1}{32}=\frac{10}{32}$.
**Étape 3 — Écrire en décimal.**
On obtient $\frac{10}{32}=\frac{5}{16}=0{,}3125$. On vérifie que $0\le0{,}3125\le1$.

> **Conclusion.** La réponse est $\boxed{0.3125}$.`,
    r`**Étape 1 — Appliquer la formule avec $k=n$.**
Si $X\sim\mathcal{B}(n\,;\,p)$, alors $P(X=n)=\binom{n}{n}p^n(1-p)^{n-n}$.
**Étape 2 — Simplifier.**
Comme $\binom{n}{n}=1$ et $(1-p)^0=1$, on obtient $P(X=n)=p^n$.
**Étape 3 — Conclure.**
Cela correspond à l'événement « obtenir $n$ succès en $n$ épreuves », de probabilité $p^n$. On vérifie aussi que $P(X=0)=(1-p)^n$, ce qui est cohérent avec le cas symétrique. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}3)$ et $k=4$, on a $P(X=4)=\binom44\times0{,}3^4\times(1-0{,}3)^{4-4}$.
**Étape 2 — Simplifier et calculer.**
On a $\binom44=1$ et $(0{,}7)^0=1$, donc $P(X=4)=0{,}3^4$. Or $0{,}3^2=0{,}09$ et $0{,}09^2=0{,}0081$.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte ; A est $0{,}7^4$ et C est le paramètre $p$ lui-même.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}0081$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $P(X=0)=\binom30\times0{,}4^0\times0{,}6^3=0{,}6^3$, vrai. B : $P(X=3)=\binom33\times0{,}4^3\times0{,}6^0=0{,}4^3$, vrai.
**Étape 2 — Vérifier C.**
C : $P(X=2)=\binom32\times0{,}4^2\times0{,}6^1=3\times0{,}4^2\times0{,}6$, vrai.
**Étape 3 — Réfuter D.**
D : $P(X=1)=\binom31\times0{,}4^1\times0{,}6^2=3\times0{,}4\times0{,}6^2$, et non $0{,}4\times0{,}6^2$. D est fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=0{,}6^3$ », la proposition B : « $P(X=3)=0{,}4^3$ » et la proposition C : « $P(X=2)=3\times0{,}4^2\times0{,}6$ ».`,
    r`**Étape 1 — Utiliser l'événement contraire.**
Pour $X\sim\mathcal{B}\left(3\,;\,\frac14\right)$, on a $P(X\ge1)=1-P(X=0)$.
**Étape 2 — Calculer $P(X=0)$.**
On a $P(X=0)=\binom30\left(\frac14\right)^0\left(\frac34\right)^3=\frac{27}{64}$.
**Étape 3 — Calculer et choisir.**
Ainsi $P(X\ge1)=1-\frac{27}{64}=\frac{37}{64}$. La proposition C est correcte ; A est $P(X=0)$, B et D ne correspondent pas au complémentaire.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{37}{64}$ ».`,
    r`**Étape 1 — Utiliser l'événement contraire.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}2)$, on a $P(X\ge1)=1-P(X=0)$.
**Étape 2 — Calculer $P(X=0)$.**
On a $P(X=0)=\binom40\times0{,}2^0\times0{,}8^4=0{,}8^4=0{,}4096$.
**Étape 3 — Calculer.**
On obtient $P(X\ge1)=1-0{,}4096=0{,}5904$. On vérifie que cette probabilité est bien comprise entre $0$ et $1$. On peut aussi additionner $P(X=1)+P(X=2)+P(X=3)+P(X=4)$, ce qui redonne le même résultat.

> **Conclusion.** La réponse est $\boxed{0.5904}$.`,
    r`**Étape 1 — Écrire toutes les valeurs possibles.**
Si $X\sim\mathcal{B}(n\,;\,p)$, alors $X$ peut prendre les valeurs $k=0,1,\ldots,n$.
**Étape 2 — Somme des probabilités.**
La somme $P(X=0)+P(X=1)+\cdots+P(X=n)$ représente la probabilité de l'événement certain « $X$ prend l'une de ses valeurs possibles ».
**Étape 3 — Conclure.**
Cette somme vaut donc $1$. On peut aussi le retrouver avec la formule du binôme : $\sum_{k=0}^{n}\binom{n}{k}p^k(1-p)^{n-k}=(p+1-p)^n=1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $P(X=0)$ et $P(X=2)$.**
Pour $X\sim\mathcal{B}(2\,;\,0{,}5)$, on a $P(X=0)=\binom20(0{,}5)^0(0{,}5)^2=\frac14$ et $P(X=2)=\binom22(0{,}5)^2(0{,}5)^0=\frac14$.
**Étape 2 — Calculer $P(X=1)$.**
On a $P(X=1)=\binom21(0{,}5)^1(0{,}5)^1=2\times\frac14=\frac12$.
**Étape 3 — Vérifier D et conclure.**
A, B et C sont vraies. Pour D, on a $P(X=0)+P(X=1)=\frac14+\frac12=\frac34$, qui est différent de $\frac14$. D est donc fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=\frac14$ », la proposition B : « $P(X=1)=\frac12$ » et la proposition C : « $P(X=2)=\frac14$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}3)$ et $k=2$, on a $P(X=2)=\binom42\times0{,}3^2\times(1-0{,}3)^{4-2}$.
**Étape 2 — Calculer chaque facteur.**
On a $\binom42=6$, $0{,}3^2=0{,}09$ et $0{,}7^2=0{,}49$.
**Étape 3 — Multiplier.**
On obtient $P(X=2)=6\times0{,}09\times0{,}49=0{,}54\times0{,}49=0{,}2646$. On vérifie que $0\le P(X=2)\le1$ et que la somme des probabilités de toutes les valeurs de $X$ vaut bien $1$.

> **Conclusion.** La réponse est $\boxed{0.2646}$.`,
  ],
  "1re-variables-aleatoires-p5-s2": [
    r`**Étape 1 — Rappeler la définition combinatoire.**
Le coefficient binomial $\binom{n}{k}$ compte le nombre de façons de choisir $k$ éléments parmi $n$, sans tenir compte de l'ordre.
**Étape 2 — Traduire en termes d'ensembles.**
Il s'agit donc du nombre de sous-ensembles de $k$ éléments contenus dans un ensemble de $n$ éléments.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte ; A est un quotient numérique, C inverse $k$ et $n$, et D est une somme sans rapport.

> **Conclusion.** La bonne réponse est la proposition B : « le nombre de sous-ensembles de $k$ éléments choisis dans un ensemble de $n$ éléments. ».`,
    r`**Étape 1 — Utiliser la définition combinatoire.**
Le nombre $\binom{n}{0}$ compte les sous-ensembles de $0$ élément choisis dans un ensemble de $n$ éléments.
**Étape 2 — Identifier l'unique possibilité.**
Il n'existe qu'un seul sous-ensemble ne contenant aucun élément : l'ensemble vide.
**Étape 3 — Conclure et choisir.**
On a donc $\binom{n}{0}=1$. La proposition C est correcte ; A donnerait $0$, B donne $n$ et D est la factorielle $n!$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Utiliser la formule ou la définition.**
On a $\binom52=\frac{5!}{2!(5-2)!}=\frac{5!}{2!\,3!}$.
**Étape 2 — Simplifier.**
En développant $5!=5\times4\times3!$, on obtient $\binom52=\frac{5\times4\times3!}{2\times1\times3!}=\frac{20}{2}=10$.
**Étape 3 — Vérifier avec la formule $\binom{n}{2}$.**
On peut aussi écrire $\binom52=\frac{5\times4}{2}=10$. Le nombre de paires parmi $5$ éléments est bien $10$.

> **Conclusion.** La réponse est $\boxed{10}$.`,
    r`**Étape 1 — Appliquer la formule générale.**
Pour $k=0$, on a $\binom{n}{0}=\frac{n!}{0!(n-0)!}=\frac{n!}{0!\,n!}$.
**Étape 2 — Utiliser la convention $0!=1$.**
Comme $0!=1$, l'expression devient $\binom{n}{0}=\frac{n!}{1\times n!}$.
**Étape 3 — Simplifier et conclure.**
On obtient $\binom{n}{0}=1$. Cela correspond aussi à l'unique sous-ensemble sans élément. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la définition.**
Le coefficient $\binom{n}{1}$ compte les sous-ensembles de $1$ élément choisis dans un ensemble de $n$ éléments.
**Étape 2 — Compter ces sous-ensembles.**
Un tel sous-ensemble est un singleton : il y en a exactement $n$, un pour chaque élément de l'ensemble.
**Étape 3 — Vérifier par la formule et choisir.**
On a aussi $\binom{n}{1}=\frac{n!}{1!(n-1)!}=n$. La proposition A est correcte ; B vaut pour $k=0$ ou $k=n$, C vaut $n-1$ et D est $\binom{n}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $n$ ».`,
    r`**Étape 1 — Écrire la formule générale.**
Pour $0\le k\le n$, le coefficient binomial est donné par $\binom{n}{k}=\frac{n!}{k!(n-k)!}$.
**Étape 2 — Analyser les autres propositions.**
A oublie le facteur $(n-k)!$ au dénominateur, B inverse le numérateur et le dénominateur, C oublie $k!$ au dénominateur.
**Étape 3 — Choisir.**
La proposition D reproduit exactement la formule correcte, avec la convention $0!=1$.

> **Conclusion.** La bonne réponse est la proposition D : « $\binom{n}{k}=\frac{n!}{k!(n-k)!}$ ».`,
    r`**Étape 1 — Appliquer la formule.**
On a $\binom63=\frac{6!}{3!(6-3)!}=\frac{6!}{3!\,3!}$.
**Étape 2 — Simplifier et calculer.**
En développant $6!=6\times5\times4\times3!$, on obtient $\binom63=\frac{6\times5\times4}{3\times2\times1}=\frac{120}{6}$.
**Étape 3 — Conclure.**
On obtient $\binom63=20$. On peut vérifier que $\binom63=\binom{6}{6-3}=\binom63$ et que ce nombre est bien entier.

> **Conclusion.** La réponse est $\boxed{20}$.`,
    r`**Étape 1 — Utiliser la formule $\binom{n}{2}$.**
Pour $n\ge2$, on a $\binom{n}{2}=\frac{n(n-1)}{2}$.
**Étape 2 — Remplacer $n$ par $7$.**
On obtient $\binom72=\frac{7\times6}{2}$.
**Étape 3 — Calculer et vérifier.**
Comme $7\times6=42$, on trouve $\binom72=\frac{42}{2}=21$. On peut aussi utiliser la formule factorielle $\frac{7!}{2!\,5!}=21$. Par symétrie, on a également $\binom72=\binom75=21$, ce qui confirme le résultat.

> **Conclusion.** La réponse est $\boxed{21}$.`,
    r`**Étape 1 — Interpréter la symétrie.**
Choisir $k$ éléments parmi $n$ revient à choisir les $n-k$ éléments que l'on ne retient pas.
**Étape 2 — Traduire en coefficient binomial.**
Le nombre de choix de $k$ éléments est $\binom{n}{k}$ et le nombre de choix des $n-k$ éléments exclus est $\binom{n}{n-k}$.
**Étape 3 — Conclure et choisir.**
Ces deux nombres sont égaux : $\binom{n}{k}=\binom{n}{n-k}$. La proposition B est correcte ; les autres égalités sont fausses en général.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom{n}{k}=\binom{n}{n-k}$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\binom{n}{0}=1$, vrai. B : $\binom{n}{n}=1$, vrai. C : $\binom{n}{1}=n$, vrai.
**Étape 2 — Réfuter D.**
D : la formule $\binom{n}{2}=\frac{n(n-1)}{2}$ montre que $\binom{n}{2}$ n'est pas $n^2$. Par exemple, pour $n=3$, $\binom32=3$ alors que $3^2=9$. D est fausse.
**Étape 3 — Conclure.**
Les égalités vraies pour $n\ge2$ sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{n}{0}=1$ », la proposition B : « $\binom{n}{n}=1$ » et la proposition C : « $\binom{n}{1}=n$ ».`,
    r`**Étape 1 — Utiliser la formule $\binom{n}{2}$.**
Pour $n\ge2$, on a $\binom{n}{2}=\frac{n(n-1)}{2}$. Ici $n=8$.
**Étape 2 — Calculer.**
On obtient $\binom82=\frac{8\times7}{2}=\frac{56}{2}=28$.
**Étape 3 — Choisir la proposition.**
La proposition C est correcte. A est $2\times8$, B est $8\times7$ sans division par $2$, et D ne correspond pas au calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $28$ ».`,
    r`**Étape 1 — Appliquer la formule.**
On a $\binom{10}{3}=\frac{10!}{3!(10-3)!}=\frac{10!}{3!\,7!}$.
**Étape 2 — Simplifier.**
En développant $10!=10\times9\times8\times7!$, on obtient $\binom{10}{3}=\frac{10\times9\times8}{3\times2\times1}$.
**Étape 3 — Calculer.**
Le numérateur vaut $10\times9\times8=720$ et le dénominateur vaut $6$, donc $\binom{10}{3}=\frac{720}{6}=120$.

> **Conclusion.** La réponse est $\boxed{120}$.`,
    r`**Étape 1 — Utiliser la formule.**
On a $\binom{n}{n-k}=\frac{n!}{(n-k)!(n-(n-k))!}=\frac{n!}{(n-k)!\,k!}$.
**Étape 2 — Comparer à $\binom{n}{k}$.**
Or $\binom{n}{k}=\frac{n!}{k!(n-k)!}$. Les deux expressions ont le même numérateur et le même dénominateur, à l'ordre des facteurs près.
**Étape 3 — Conclure.**
On a donc $\binom{n}{k}=\binom{n}{n-k}$ pour $0\le k\le n$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la symétrie.**
On sait que $\binom{n}{k}=\binom{n}{n-k}$. Pour $n=6$ et $k=4$, on a donc $\binom64=\binom{6}{6-4}=\binom62$.
**Étape 2 — Calculer $\binom62$.**
On obtient $\binom62=\frac{6\times5}{2}=\frac{30}{2}=15$.
**Étape 3 — Choisir la proposition.**
Ainsi $\binom64=15$. La proposition B est correcte ; A est $2\times15$, C vaut $4!$ et D est $\binom62$? Non, D vaut $6$.

> **Conclusion.** La bonne réponse est la proposition B : « $15$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\binom52=\frac{5\times4}{2}=10$, vrai. B : par symétrie, $\binom53=\binom{5}{5-3}=\binom52=10$, vrai.
**Étape 2 — Vérifier C.**
C : $\binom70=1$ par la valeur particulière $\binom{n}{0}=1$, vrai.
**Étape 3 — Réfuter D.**
D : $\binom72=\frac{7\times6}{2}=21$ et non $14$. D est fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{5}{2}=10$ », la proposition B : « $\binom{5}{3}=10$ » et la proposition C : « $\binom{7}{0}=1$ ».`,
    r`**Étape 1 — Écrire l'équation.**
Pour $n\ge2$, on a $\binom{n}{2}=\frac{n(n-1)}{2}$. L'équation $\binom{n}{2}=15$ devient donc $\frac{n(n-1)}{2}=15$.
**Étape 2 — Résoudre.**
Cela donne $n(n-1)=30$, soit $n^2-n-30=0$. Les solutions de cette équation sont $n=6$ et $n=-5$, car $6\times5=30$.
**Étape 3 — Utiliser $n\ge2$.**
On ne retient que la solution positive $n=6$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Utiliser la formule $\binom{n}{2}$.**
Pour $n=12$, on a $\binom{12}{2}=\frac{12\times(12-1)}{2}$.
**Étape 2 — Calculer.**
On obtient $\binom{12}{2}=\frac{12\times11}{2}=\frac{132}{2}=66$.
**Étape 3 — Vérifier.**
On peut aussi écrire $\binom{12}{2}=\frac{12!}{2!\,10!}=66$. Par symétrie, $\binom{12}{2}=\binom{12}{10}=66$. Le résultat est un entier compris entre $0$ et $12!$, ce qui est cohérent.

> **Conclusion.** La réponse est $\boxed{66}$.`,
    r`**Étape 1 — Appliquer la formule $\binom{n}{2}$.**
On a $\binom82=\frac{8\times7}{2}$.
**Étape 2 — Calculer.**
Le produit $8\times7$ vaut $56$, donc $\binom82=\frac{56}{2}=28$.
**Étape 3 — Comparer à l'affirmation.**
L'énoncé propose $56$, qui est le double du résultat correct. En effet, $\binom82=\binom86$ par symétrie et $2\times28=56$. On a donc $\binom82=28\neq56$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer A et B.**
A : $\binom62=\frac{6\times5}{2}=15$, vrai. B : par symétrie, $\binom64=\binom{6}{6-4}=\binom62=15$, vrai.
**Étape 2 — Calculer C.**
C : $\binom{15}{1}=15$ par la valeur particulière $\binom{n}{1}=n$, vrai.
**Étape 3 — Réfuter D.**
D : $\binom52=\frac{5\times4}{2}=10$ et non $15$. D est fausse. Les coefficients égaux à $15$ sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{6}{2}$ », la proposition B : « $\binom{6}{4}$ » et la proposition C : « $\binom{15}{1}$ ».`,
    r`**Étape 1 — Écrire l'équation.**
Pour $n\ge2$, on a $\binom{n}{2}=\frac{n(n-1)}{2}$. L'équation $\binom{n}{2}=28$ donne $\frac{n(n-1)}{2}=28$.
**Étape 2 — Résoudre.**
On obtient $n(n-1)=56$, soit $n^2-n-56=0$. Les solutions sont $n=8$ et $n=-7$, car $8\times7=56$.
**Étape 3 — Utiliser $n\ge2$.**
La seule solution qui convient est $n=8$. On vérifie que $\binom82=\frac{8\times7}{2}=28$.

> **Conclusion.** La réponse est $\boxed{8}$.`,
  ],
  "1re-variables-aleatoires-p6-s0": [
    r`**Étape 1 — Reconnaître les paramètres.**
La variable $X$ suit la loi binomiale de paramètres $n=20$ et $p=0{,}3$.

**Étape 2 — Appliquer la formule de l'espérance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $E(X)=np$. Donc
$$E(X)=20\times0{,}3=6.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A recopie $p$, la proposition B recopie $n$, et la proposition D donne la variance $np(1-p)=20\times0{,}3\times0{,}7=4{,}2$ et non l'espérance. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Identifier $n$ et $p$.**
On a $X\sim\mathcal{B}(n\,;\,p)$ avec $n=50$ et $p=0{,}2$.

**Étape 2 — Utiliser la formule $E(X)=np$.**
On obtient
$$E(X)=50\times0{,}2=10.$$

**Étape 3 — Conclure.**
En moyenne, sur $50$ épreuves indépendantes de probabilité de succès $0{,}2$, le nombre de succès vaut $10$. Cela ne signifie pas que $X$ vaut toujours $10$, mais que la moyenne théorique des résultats sur un grand nombre de répétitions de l'expérience se rapproche de $10$. La réponse est $10$.

> **Conclusion.** On obtient $\boxed{10}$.`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=10$ et $p=0{,}5$, donc $1-p=0{,}5$.

**Étape 2 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal{B}(10\,;\,0{,}5)$,
$$V(X)=np(1-p)=10\times0{,}5\times0{,}5=10\times0{,}25=2{,}5.$$

**Étape 3 — Conclure.**
La variance vaut bien $2{,}5$. On peut aussi noter que $\sigma(X)=\sqrt{2{,}5}\approx1{,}581$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Repérer les données.**
La loi est $\mathcal{B}(20\,;\,0{,}3)$, donc $n=20$ et $p=0{,}3$, d'où $1-p=0{,}7$.

**Étape 2 — Appliquer la formule.**
On a
$$V(X)=np(1-p)=20\times0{,}3\times0{,}7.$$
Comme $20\times0{,}3=6$, on obtient $V(X)=6\times0{,}7=4{,}2$.

**Étape 3 — Conclure.**
La variance cherchée est $4{,}2$. On peut vérifier que $\sigma(X)=\sqrt{4{,}2}\approx2{,}049$.

> **Conclusion.** On obtient $\boxed{4{,}2}$.`,
    r`**Étape 1 — Rappeler la formule du cours.**
Si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors
$$V(X)=np(1-p).$$
C'est la proposition B.

**Étape 2 — Écarter les autres propositions.**
La proposition A est l'expression de l'espérance $E(X)=np$. La proposition C omet le facteur $(1-p)$ et la proposition D ajoute un facteur $n$ en trop. Aucune ne donne la variance.

**Étape 3 — Conclure.**
La formule correcte est $V(X)=np(1-p)$.

> **Conclusion.** La bonne réponse est la proposition B : « $np(1-p)$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $X\sim\mathcal{B}(100\,;\,0{,}35)$, donc $n=100$, $p=0{,}35$ et $1-p=0{,}65$.

**Étape 2 — Calculer la variance.**
On obtient
$$V(X)=100\times0{,}35\times0{,}65.$$
Comme $35\times65=2275$, on a $0{,}35\times0{,}65=0{,}2275$, puis $V(X)=22{,}75$.

**Étape 3 — Conclure.**
La variance cherchée est $22{,}75$. On peut vérifier que l'espérance vaut $35$ et que l'écart type vaut $\sqrt{22{,}75}\approx4{,}77$.

> **Conclusion.** On obtient $\boxed{22{,}75}$.`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal{B}(10\,;\,0{,}05)$,
$$V(X)=10\times0{,}05\times0{,}95=0{,}5\times0{,}95=0{,}475.$$

**Étape 2 — Prendre la racine carrée.**
L'écart type est la racine carrée de la variance :
$$\sigma(X)=\sqrt{0{,}475}\approx0{,}689.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne l'espérance $E(X)=0{,}5$, la proposition B donne la variance $0{,}475$, et la proposition D donne $1-p=0{,}95$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}689$ ».`,
    r`**Étape 1 — Utiliser la formule de l'espérance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $E(X)=np$.

**Étape 2 — Utiliser l'encadrement de $p$.**
Comme $0\le p\le1$, on a $np\le n\times1=n$. Ainsi
$$E(X)=np\le n.$$
L'égalité $E(X)=n$ n'est atteinte que si $p=1$.

**Étape 3 — Conclure.**
L'espérance d'une loi binomiale ne dépasse jamais le nombre d'épreuves $n$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Repérer les paramètres.**
On a $n=80$, $p=0{,}25$ et $1-p=0{,}75$.

**Étape 2 — Calculer.**
On obtient
$$V(X)=np(1-p)=80\times0{,}25\times0{,}75=20\times0{,}75=15.$$
On peut aussi écrire $80\times\frac14\times\frac34=\frac{240}{16}=15$.

**Étape 3 — Conclure.**
La variance cherchée est $15$. L'écart type correspondant vaut $\sqrt{15}\approx3{,}873$. On peut vérifier la cohérence avec l'espérance : $E(X)=80\times0{,}25=20$, et la variance $15$ est bien inférieure à $E(X)$, comme le prévoit l'inégalité $V(X)=E(X)(1-p)\le E(X)$.

> **Conclusion.** On obtient $\boxed{15}$.`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $X\sim\mathcal{B}(20\,;\,0{,}4)$, on a
$$E(X)=20\times0{,}4=8,\qquad V(X)=20\times0{,}4\times0{,}6=4{,}8.$$
Les propositions A et B sont vraies.

**Étape 2 — Vérifier l'écart type.**
Par définition, $\sigma(X)=\sqrt{V(X)}=\sqrt{4{,}8}$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
La valeur $6$ serait $20\times0{,}4\times0{,}75$ ou encore $np$ pour $p=0{,}3$, et non la variance ici. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=8$ », la proposition B : « $V(X)=4{,}8$ » et la proposition C : « $\sigma(X)=\sqrt{4{,}8}$ ».`,
    r`**Étape 1 — Retrouver $n$ grâce à l'espérance.**
On sait que $E(X)=np=12$ avec $p=0{,}25$. Donc
$$n=\frac{12}{0{,}25}=48.$$

**Étape 2 — Calculer la variance.**
On a alors $1-p=0{,}75$, donc
$$V(X)=np(1-p)=48\times0{,}25\times0{,}75=12\times0{,}75=9.$$

**Étape 3 — Conclure.**
La variance cherchée est $9$, et l'écart type vaut $3$. On peut vérifier que $E(X)=48\times0{,}25=12$ est cohérent.

> **Conclusion.** On obtient $\boxed{9}$.`,
    r`**Étape 1 — Écrire les deux équations.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $np=6$ et $np(1-p)=4{,}2$.

**Étape 2 — Trouver $p$.**
En divisant la seconde égalité par la première, on obtient
$$1-p=\frac{4{,}2}{6}=0{,}7,\qquad\text{donc}\qquad p=0{,}3.$$

**Étape 3 — Trouver $n$.**
Comme $np=6$ et $p=0{,}3$, on a $n=\frac{6}{0{,}3}=20$. C'est la proposition D. Les valeurs $6$, $10$ et $14$ ne vérifient pas $n\times0{,}3=6$.

> **Conclusion.** La bonne réponse est la proposition D : « $20$ ».`,
    r`**Étape 1 — Rappeler les formules.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $V(X)=np(1-p)$ et
$$\sigma(X)=\sqrt{V(X)}=\sqrt{np(1-p)}.$$

**Étape 2 — Comparer avec l'énoncé.**
L'énoncé attribue à $\sigma(X)$ l'expression $np(1-p)$, qui est en fait la variance. L'écart type est sa racine carrée, et non la variance elle-même.

**Étape 3 — Conclure.**
L'égalité annoncée est fausse en général. Par exemple, pour $\mathcal{B}(10\,;\,0{,}5)$, la variance vaut $2{,}5$ et l'écart type vaut $\sqrt{2{,}5}\approx1{,}581$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $X\sim\mathcal{B}(200\,;\,0{,}15)$, donc $n=200$, $p=0{,}15$ et $1-p=0{,}85$.

**Étape 2 — Calculer la variance.**
On obtient
$$V(X)=200\times0{,}15\times0{,}85=30\times0{,}85=25{,}5.$$
On peut aussi écrire $0{,}15\times0{,}85=0{,}1275$, puis multiplier par $200$.

**Étape 3 — Conclure.**
La variance cherchée est $25{,}5$. L'espérance correspondante vaut $E(X)=30$.

> **Conclusion.** On obtient $\boxed{25{,}5}$.`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $X\sim\mathcal{B}(30\,;\,0{,}2)$, on a
$$E(X)=30\times0{,}2=6,\qquad V(X)=30\times0{,}2\times0{,}8=4{,}8.$$
Les propositions A et B sont vraies.

**Étape 2 — Vérifier l'écart type.**
On a $\sigma(X)=\sqrt{V(X)}=\sqrt{4{,}8}$ : la proposition D est vraie.

**Étape 3 — Écarter la proposition C.**
La variance $V(X)=4{,}8$ et l'écart type $\sigma(X)=\sqrt{4{,}8}\approx2{,}19$ sont deux nombres différents : ils ne sont pas égaux. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=6$ », la proposition B : « $V(X)=4{,}8$ » et la proposition D : « $\sigma(X)=\sqrt{4{,}8}$ ».`,
    r`**Étape 1 — Justifier la loi de $X$.**
On répète $200$ fois, de façon indépendante, une épreuve à deux issues : « la pièce est défectueuse » de probabilité $0{,}05$, ou non. Donc $X$ suit la loi binomiale $\mathcal{B}(200\,;\,0{,}05)$.

**Étape 2 — Calculer la variance.**
On a $n=200$, $p=0{,}05$ et $1-p=0{,}95$. Ainsi
$$V(X)=200\times0{,}05\times0{,}95=10\times0{,}95=9{,}5.$$

**Étape 3 — Conclure.**
La variance du nombre de pièces défectueuses vaut $9{,}5$. Son espérance vaut $10$ et son écart type $\sqrt{9{,}5}\approx3{,}082$.

> **Conclusion.** On obtient $\boxed{9{,}5}$.`,
    r`**Étape 1 — Étudier la fonction $f(p)=np(1-p)$.**
À $n$ fixé, $f(p)=n(p-p^2)$. La fonction $p\mapsto p(1-p)$ est une fonction du second degré dont le coefficient de $p^2$ est $-1<0$.

**Étape 2 — Trouver le sommet.**
Son sommet est atteint pour $p=\frac{-1}{2\times(-1)}=\frac12$, et la valeur maximale vaut $\frac n4$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
Pour $p=0$ et $p=1$, la variance vaut $0$, donc elle n'est pas maximale. Pour $p=\frac34$, la variance vaut $\frac{3n}{16}<\frac n4$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $p=\frac12$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a
$$V(X)=np(1-p).$$

**Étape 2 — Traiter les deux cas.**
Si $p=0$, alors $V(X)=n\times0\times1=0$. Si $p=1$, alors $1-p=0$ et $V(X)=n\times1\times0=0$. Dans les deux cas, la variable est constante : $X=0$ si $p=0$, et $X=n$ si $p=1$.

**Étape 3 — Conclure.**
La variance est bien nulle dans les deux cas dégénérés : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier la loi de $Y$.**
$X$ compte les succès de $50$ épreuves indépendantes de paramètre $p=0{,}4$. La variable $Y=50-X$ compte les échecs : c'est le nombre de succès si l'on échange succès et échec. Donc $Y$ suit la loi binomiale $\mathcal{B}(50\,;\,0{,}6)$.

**Étape 2 — Calculer la variance de $Y$.**
On a
$$V(Y)=50\times0{,}6\times0{,}4=30\times0{,}4=12.$$
On peut aussi utiliser $V(50-X)=V(X)=50\times0{,}4\times0{,}6=12$.

**Étape 3 — Conclure.**
La variance du nombre d'échecs vaut $12$.

> **Conclusion.** On obtient $\boxed{12}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
Pour toute loi binomiale $\mathcal{B}(n\,;\,p)$, on a $E(X)=np$ : A est vraie. Si $p=\frac12$, alors $V(X)=n\times\frac12\times\frac12=\frac n4$ : D est vraie.

**Étape 2 — Vérifier la proposition B.**
La variance $np(1-p)$ est une fonction du second degré en $p$, de coefficient $-n<0$. Elle atteint donc son maximum en $p=\frac12$, où elle vaut $\frac n4$. B est vraie.

**Étape 3 — Écarter la proposition C.**
On a $V(X)=E(X)\times(1-p)$. Comme $1-p\le1$, on a en réalité $V(X)\le E(X)$, et non $V(X)\ge E(X)$. Par exemple pour $p=0{,}9$, $E(X)=0{,}9n$ et $V(X)=0{,}09n$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=np$ », la proposition B : « À $n$ fixé, $V(X)$ est maximale pour $p=\frac12$. » et la proposition D : « Si $p=\frac12$, alors $V(X)=\frac n4$. ».`,
  ],
  "1re-variables-aleatoires-p6-s1": [
    r`**Étape 1 — Reconnaître la loi binomiale.**
Le nombre $X$ de succès suit la loi binomiale $\mathcal{B}(n\,;\,p)$. Chacune des $n$ épreuves apporte en moyenne $p$ succès.

**Étape 2 — Formule de l'espérance.**
On a donc $E(X)=np$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne l'espérance d'une seule épreuve de Bernoulli, la proposition C donne le nombre total d'épreuves, et la proposition D donne la variance, et non l'espérance. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $np$ ».`,
    r`**Étape 1 — Modéliser la situation.**
Chaque lancer est une épreuve de Bernoulli de succès « obtenir $6$ » de probabilité $p=\frac16$. Les $60$ lancers sont indépendants, donc $X$ suit la loi binomiale $\mathcal{B}(60\,;\,\frac16)$.

**Étape 2 — Calculer l'espérance.**
On obtient
$$E(X)=60\times\frac16=10.$$

**Étape 3 — Interpréter.**
Sur un grand nombre de séries de $60$ lancers, le nombre moyen de six par série serait proche de $10$. La réponse est $10$.

> **Conclusion.** On obtient $\boxed{10}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $X\sim\mathcal{B}(100\,;\,0{,}5)$, donc $n=100$ et $p=0{,}5$.

**Étape 2 — Appliquer la formule.**
L'espérance vaut
$$E(X)=np=100\times0{,}5=50.$$

**Étape 3 — Conclure.**
L'espérance est bien $50$. On peut aussi noter que la variance vaut $100\times0{,}5\times0{,}5=25$ et l'écart type $5$, ce qui situe les valeurs typiques de $X$ à environ $5$ unités de part et d'autre de $50$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Repérer les paramètres.**
On a $X\sim\mathcal{B}(40\,;\,0{,}25)$, donc $n=40$, $p=0{,}25$ et $1-p=0{,}75$.

**Étape 2 — Calculer la variance.**
On obtient
$$V(X)=np(1-p)=40\times0{,}25\times0{,}75=10\times0{,}75=7{,}5.$$

**Étape 3 — Conclure.**
La variance cherchée est $7{,}5$. On peut vérifier que l'espérance vaut $E(X)=10$ et que l'écart type vaut $\sqrt{7{,}5}\approx2{,}739$.

> **Conclusion.** On obtient $\boxed{7{,}5}$.`,
    r`**Étape 1 — Interpréter $np$.**
Sur une seule épreuve, la fréquence moyenne de succès est $p$. En répétant $n$ fois l'épreuve de façon indépendante, on attend donc en moyenne $n\times p$ succès : c'est la proposition A.

**Étape 2 — Écarter les autres propositions.**
La proposition B est fausse : $E(X)$ n'est pas nécessairement le résultat le plus probable. La proposition C confond espérance et maximum, qui vaut $n$. La proposition D confond espérance et probabilité d'un succès unique.

**Étape 3 — Conclure.**
La bonne interprétation est celle de la proposition A : $E(X)$ est le nombre moyen de succès attendu.

> **Conclusion.** La bonne réponse est la proposition A : « le nombre moyen de succès sur un grand nombre de répétitions de l'expérience ».`,
    r`**Étape 1 — Reconnaître une loi binomiale.**
Chaque tir est une épreuve de Bernoulli de paramètre $p=0{,}7$, et les $30$ tirs sont indépendants. Donc $X\sim\mathcal{B}(30\,;\,0{,}7)$.

**Étape 2 — Calculer la variance.**
On a $1-p=0{,}3$, donc
$$V(X)=30\times0{,}7\times0{,}3=21\times0{,}3=6{,}3.$$

**Étape 3 — Conclure.**
La variance du nombre de tirs réussis vaut $6{,}3$. L'espérance vaut $21$ et l'écart type $\sqrt{6{,}3}\approx2{,}51$.

> **Conclusion.** On obtient $\boxed{6{,}3}$.`,
    r`**Étape 1 — Étudier la fonction de $p$.**
Pour $f(p)=np(1-p)=n(p-p^2)$, la dérivée est $f'(p)=n(1-2p)$. Elle s'annule en $p=\frac12$, où $f$ atteint son maximum $\frac n4$.

**Étape 2 — Vérifier aux bornes.**
Pour $p=0$ et $p=1$, la variance vaut $0$. Pour $p=\frac14$, elle vaut $\frac{3n}{16}<\frac n4$. C'est la proposition C.

**Étape 3 — Interpréter.**
L'incertitude sur le nombre de succès est maximale lorsque succès et échec sont équiprobables. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $p=\frac12$ ».`,
    r`**Étape 1 — Calculer la première espérance.**
Pour $X_1\sim\mathcal{B}(10\,;\,0{,}5)$, on a $E(X_1)=10\times0{,}5=5$.

**Étape 2 — Calculer la seconde espérance.**
Pour $X_2\sim\mathcal{B}(20\,;\,0{,}25)$, on a $E(X_2)=20\times0{,}25=5$.

**Étape 3 — Conclure.**
Les deux espérances valent $5$ : l'affirmation est vraie. En revanche les variances diffèrent : $2{,}5$ pour la première et $3{,}75$ pour la seconde.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'espérance de $X$.**
Pour $X\sim\mathcal{B}(10\,;\,0{,}4)$, on a
$$E(X)=10\times0{,}4=4.$$

**Étape 2 — Utiliser la linéarité de l'espérance.**
Pour $Y=3X+5$, on a $E(Y)=3E(X)+5$. Donc
$$E(Y)=3\times4+5=12+5=17.$$

**Étape 3 — Conclure.**
L'espérance de $Y$ vaut $17$. On peut aussi remarquer que $Y$ prend ses valeurs entre $5$ et $35$, ce qui est cohérent.

> **Conclusion.** On obtient $\boxed{17}$.`,
    r`**Étape 1 — Calculer espérance et variance de $X$.**
Pour $X\sim\mathcal{B}(100\,;\,0{,}2)$, on a
$$E(X)=100\times0{,}2=20,\qquad V(X)=100\times0{,}2\times0{,}8=16.$$
Les propositions A et B sont vraies.

**Étape 2 — Calculer l'écart type.**
On a $\sigma(X)=\sqrt{V(X)}=\sqrt{16}=4$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
La valeur $256$ est le carré de la variance, soit $V(X)^2=16^2=256$, et non l'écart type. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=20$ », la proposition B : « $V(X)=16$ » et la proposition C : « $\sigma(X)=4$ ».`,
    r`**Étape 1 — Calculer la variance de la première loi.**
Pour $n=50$ et $p=0{,}2$, on a
$$V_1=50\times0{,}2\times0{,}8=10\times0{,}8=8.$$

**Étape 2 — Calculer la variance de la seconde loi.**
Pour $n=50$ et $p=0{,}8$, on a $1-p=0{,}2$, donc
$$V_2=50\times0{,}8\times0{,}2=40\times0{,}2=8.$$

**Étape 3 — Conclure.**
Les deux variances sont égales : leur différence vaut $0$. En effet $p(1-p)$ est symétrique en $p$ et $1-p$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Retrouver $n$.**
On sait que $E(X)=np=10$ avec $p=0{,}25$, donc
$$n=\frac{10}{0{,}25}=40.$$

**Étape 2 — Calculer la variance.**
On a $1-p=0{,}75$, donc
$$V(X)=np(1-p)=40\times0{,}25\times0{,}75=10\times0{,}75=7{,}5.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A correspondrait à $V(X)=np\times0{,}75$ avec $n=40$ et $p$ mal interprété, la proposition B recopie l'espérance, et la proposition C vaut $np\times0{,}25$ sans le facteur $n$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $7{,}5$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $n=1$ et $p=0{,}2$. Alors $E(X)=p=0{,}2$ et
$$\sigma(X)=\sqrt{p(1-p)}=\sqrt{0{,}2\times0{,}8}=\sqrt{0{,}16}=0{,}4.$$

**Étape 2 — Comparer.**
On a $\sigma(X)=0{,}4>0{,}2=E(X)$. L'inégalité $\sigma(X)\le E(X)$ est donc fausse en général.

**Étape 3 — Conclure.**
On peut en revanche affirmer $V(X)\le E(X)$, car $V(X)=np(1-p)\le np=E(X)$. Mais l'écart type, qui est une racine carrée, n'est pas toujours majoré par l'espérance. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la variance de $X$.**
Pour $X\sim\mathcal{B}(10\,;\,0{,}5)$,
$$V(X)=10\times0{,}5\times0{,}5=2{,}5.$$

**Étape 2 — Utiliser l'effet d'une transformation affine.**
On sait que $V(aX+b)=a^2V(X)$. Ici $a=2$ et $b=3$, donc
$$V(Y)=V(2X+3)=2^2\times V(X)=4\times2{,}5=10.$$

**Étape 3 — Conclure.**
La variance de $Y$ vaut $10$. L'ajout de la constante $3$ ne modifie pas la variance, car il ne change que la position et pas la dispersion.

> **Conclusion.** On obtient $\boxed{10}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour toute loi binomiale $\mathcal{B}(n\,;\,p)$, on a $E(X)=np$ et $V(X)=np(1-p)$ : A et C sont vraies.

**Étape 2 — Vérifier la proposition D.**
$X$ est la somme de $n$ variables de Bernoulli indépendantes $X_i$, chacune de variance $p(1-p)$. La variance de $X$ est la somme de ces $n$ variances, soit $n\times p(1-p)$ : D est vraie.

**Étape 3 — Écarter la proposition B.**
L'écart type est $\sigma(X)=\sqrt{np(1-p)}$, qui n'est pas égal à $np$ en général. Par exemple pour $n=4$ et $p=0{,}5$, $\sigma(X)=1$ alors que $np=2$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=np$ », la proposition C : « $V(X)=np(1-p)$ » et la proposition D : « $V(X)$ est la somme des variances $p(1-p)$ des $n$ épreuves de Bernoulli indépendantes. ».`,
    r`**Étape 1 — Écrire les deux relations.**
On a $np=12$ et $\sigma(X)=2$, donc $V(X)=\sigma(X)^2=4$. Or $V(X)=np(1-p)$, donc
$$12(1-p)=4.$$

**Étape 2 — Trouver $p$ puis $n$.**
On en déduit $1-p=\frac4{12}=\frac13$, donc $p=\frac23$. Puis $np=12$ donne
$$n=\frac{12}{2/3}=18.$$

**Étape 3 — Vérifier et conclure.**
On a bien $E(X)=18\times\frac23=12$ et $V(X)=12\times\frac13=4$, d'où $\sigma(X)=2$. Le nombre d'épreuves est $n=18$.

> **Conclusion.** On obtient $\boxed{18}$.`,
    r`**Étape 1 — Retrouver $n$.**
On a $V(X)=np(1-p)=n\times0{,}4\times0{,}6=0{,}24n$. Comme $V(X)=9{,}6$,
$$n=\frac{9{,}6}{0{,}24}=40.$$

**Étape 2 — Calculer l'espérance.**
On obtient
$$E(X)=np=40\times0{,}4=16.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A correspondrait à $n=30$, la proposition C à $n\times0{,}6$, et la proposition D recopie le nombre d'épreuves $n$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $16$ ».`,
    r`**Étape 1 — Exprimer la variance en fonction de l'espérance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $E(X)=np$ et
$$V(X)=np(1-p)=E(X)\times(1-p).$$

**Étape 2 — Utiliser $1-p\le1$.**
Comme $0\le p\le1$, on a $1-p\le1$. Puisque $E(X)\ge0$, multiplier par $1-p$ donne
$$V(X)=E(X)(1-p)\le E(X).$$

**Étape 3 — Conclure.**
L'inégalité $V(X)\le E(X)$ est vraie pour toute loi binomiale, avec égalité seulement si $p=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Justifier la loi de $X$.**
Les $200$ expériences sont identiques et indépendantes, chacune avec la probabilité de succès $0{,}05$. Donc $X\sim\mathcal{B}(200\,;\,0{,}05)$.

**Étape 2 — Calculer la variance de $X$.**
On a
$$V(X)=200\times0{,}05\times0{,}95=10\times0{,}95=9{,}5.$$

**Étape 3 — Appliquer l'effet de la transformation affine.**
Comme $Y=2X-5$, on a $V(Y)=2^2V(X)=4\times9{,}5=38$. La constante $-5$ ne change pas la variance.

> **Conclusion.** On obtient $\boxed{38}$.`,
    r`**Étape 1 — Identifier la loi et calculer ses paramètres.**
Les $20$ réponses sont indépendantes avec la probabilité de succès $p=\frac15$, donc $X\sim\mathcal{B}(20\,;\,\frac15)$. On a
$$E(X)=20\times\frac15=4,\qquad V(X)=20\times\frac15\times\frac45=3{,}2.$$
Les propositions A et B sont vraies.

**Étape 2 — Calculer l'écart type.**
On a $\sigma(X)=\sqrt{3{,}2}\approx1{,}789$. La proposition D est vraie.

**Étape 3 — Écarter la proposition C.**
Puisque $\sigma(X)\approx1{,}79>1$, l'inégalité $\sigma(X)<1$ est fausse. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=4$ », la proposition B : « $V(X)=3{,}2$ » et la proposition D : « $\sigma(X)\approx1{,}79$ ».`,
  ],
  "1re-variables-aleatoires-p7-s0": [
    r`**Étape 1 — Écrire la formule générale.**
Pour $X\sim\mathcal{B}(n\,;\,p)$ et $0\le k\le n$,
$$P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}.$$
Ici $n=5$, $p=0{,}2$, $1-p=0{,}8$ et $k=2$.

**Étape 2 — Calculer.**
On a $\binom52=10$, donc
$$P(X=2)=10\times0{,}2^2\times0{,}8^3=10\times0{,}04\times0{,}512=0{,}2048.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie le coefficient $\binom52$, la proposition C oublie un facteur $4$, et la proposition D correspondrait à $0{,}8^4$ ou à un autre calcul erroné. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}2048$ ».`,
    r`**Étape 1 — Reconnaître la loi.**
Les trois lancers sont indépendants, chacun donne pile avec la probabilité $p=\frac12$. Donc $X\sim\mathcal{B}(3\,;\,\frac12)$.

**Étape 2 — Appliquer la formule.**
Pour $k=2$,
$$P(X=2)=\binom32\left(\frac12\right)^2\left(\frac12\right)^1=3\times\frac18=\frac38=0{,}375.$$

**Étape 3 — Conclure.**
Les trois issues favorables sont Piles Pile Face, Pile Face Pile et Face Pile Pile. La probabilité cherchée vaut $0{,}375$.

> **Conclusion.** On obtient $\boxed{0{,}375}$.`,
    r`**Étape 1 — Identifier les valeurs possibles de $X$.**
Si $X\sim\mathcal{B}(10\,;\,0{,}3)$, alors $X$ compte un nombre de succès parmi $10$ épreuves. Ses valeurs possibles sont donc les entiers de $0$ à $10$.

**Étape 2 — Traiter la valeur $11$.**
La valeur $11$ est hors de l'intervalle des valeurs possibles. C'est un événement impossible, donc
$$P(X=11)=0.$$

**Étape 3 — Conclure.**
La probabilité annoncée est bien nulle : l'affirmation est vraie. De façon générale, $P(X=k)=0$ pour $k<0$ ou $k>n$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Modéliser.**
Quatre lancers indépendants d'une pièce équilibrée donnent $X\sim\mathcal{B}(4\,;\,\frac12)$. On demande la probabilité d'obtenir pile à chaque lancer.

**Étape 2 — Appliquer la formule.**
Pour $k=4$,
$$P(X=4)=\binom44\left(\frac12\right)^4\left(\frac12\right)^0=1\times\frac1{16}=\frac1{16}=0{,}0625.$$

**Étape 3 — Conclure.**
Une seule issue favorise quatre pile : Pile Pile Pile Pile, sur les $16$ issues équiprobables. La probabilité vaut $0{,}0625$.

> **Conclusion.** On obtient $\boxed{0{,}0625}$.`,
    r`**Étape 1 — Poser les paramètres.**
On a $X\sim\mathcal{B}(6\,;\,0{,}5)$, donc $p=1-p=\frac12$ et $k=3$. La formule donne
$$P(X=3)=\binom63\left(\frac12\right)^3\left(\frac12\right)^3=\frac{\binom63}{64}.$$

**Étape 2 — Calculer le coefficient binomial.**
On a $\binom63=\frac{6\times5\times4}{3\times2\times1}=20$. Donc
$$P(X=3)=\frac{20}{64}=\frac5{16}.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
Les valeurs $\frac18=\frac2{16}$, $\frac5{32}$ et $\frac3{16}$ ne correspondent pas au calcul. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac5{16}$ ».`,
    r`**Étape 1 — Poser les paramètres.**
On a $n=4$, $p=0{,}25$, $1-p=0{,}75$ et $k=1$. La formule donne
$$P(X=1)=\binom41\times0{,}25^1\times0{,}75^3.$$

**Étape 2 — Calculer.**
On a $\binom41=4$, $0{,}25\times4=1$ et $0{,}75^3=0{,}421875$. Donc
$$P(X=1)=1\times0{,}421875=0{,}421875.$$

**Étape 3 — Conclure.**
La probabilité cherchée vaut $0{,}421875$. On pouvait aussi écrire $\binom41\times\frac14\times\left(\frac34\right)^3=\frac{27}{64}$.

> **Conclusion.** On obtient $\boxed{0{,}421875}$.`,
    r`**Étape 1 — Écrire la formule pour $k=0$.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}4)$,
$$P(X=0)=\binom30\times0{,}4^0\times0{,}6^3.$$

**Étape 2 — Calculer.**
On a $\binom30=1$, $0{,}4^0=1$ et $0{,}6^3=0{,}216$. Donc
$$P(X=0)=0{,}216.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est $1-p$ et non sa puissance, la proposition B est $0{,}4^3=P(X=3)$, et la proposition D est $0{,}6^2$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}216$ ».`,
    r`**Étape 1 — Rappeler le domaine de la formule.**
La formule $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$ est valable pour $0\le k\le n$. Pour $k>n$, la valeur $k$ est hors des valeurs possibles de $X$.

**Étape 2 — Donner un contre-exemple.**
Prenons $n=3$, $p=0{,}5$ et $k=4$. On a $P(X=4)=0$, tandis que la formule donnerait un coefficient binomial $\binom34$ qui vaut $0$ selon la convention, ou qui n'est pas défini si l'on s'en tient aux factorielles usuelles.

**Étape 3 — Conclure.**
La formule n'est pas valable pour tout entier naturel $k$ sans restriction : il faut imposer $0\le k\le n$ et poser $P(X=k)=0$ sinon. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}5)$ et $k=4$,
$$P(X=4)=\binom54\left(\frac12\right)^4\left(\frac12\right)^1=\frac{\binom54}{32}.$$

**Étape 2 — Calculer.**
On a $\binom54=5$, donc
$$P(X=4)=\frac5{32}=0{,}15625.$$

**Étape 3 — Conclure.**
La probabilité d'obtenir exactement quatre pile sur cinq lancers est $0{,}15625$. On peut vérifier que $P(X=5)=\frac1{32}$, plus petit.

> **Conclusion.** On obtient $\boxed{0{,}15625}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $k=0$, $P(X=0)=\binom40\times0{,}3^0\times0{,}7^4=0{,}7^4$. Or $0{,}7^2=0{,}49$ et $0{,}49^2=0{,}2401$ : A est vraie.

**Étape 2 — Vérifier les propositions C et D.**
Pour $k=2$, $P(X=2)=\binom42\times0{,}3^2\times0{,}7^2=6\times0{,}09\times0{,}49=0{,}2646$ : C est vraie. Pour $k=4$, $P(X=4)=0{,}3^4=0{,}0081$ : D est vraie.

**Étape 3 — Écarter la proposition B.**
Pour $k=1$, $P(X=1)=\binom41\times0{,}3\times0{,}7^3=4\times0{,}3\times0{,}343=0{,}4116$, et non $0{,}1029=0{,}3\times0{,}343$, qui oublie le coefficient $4$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=0{,}2401$ », la proposition C : « $P(X=2)=0{,}2646$ » et la proposition D : « $P(X=4)=0{,}0081$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal{B}(6\,;\,0{,}5)$ et $k=2$,
$$P(X=2)=\binom62\left(\frac12\right)^2\left(\frac12\right)^4=\frac{\binom62}{64}.$$

**Étape 2 — Calculer.**
On a $\binom62=\frac{6\times5}{2}=15$, donc
$$P(X=2)=\frac{15}{64}=0{,}234375.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}234375$. On peut vérifier que $P(X=4)$ a la même valeur par symétrie, et que $P(X=3)=\frac{20}{64}$ est la valeur la plus probable.

> **Conclusion.** On obtient $\boxed{0{,}234375}$.`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal{B}(4\,;\,\frac13)$, on a $p=\frac13$ et $1-p=\frac23$. Pour $k=2$,
$$P(X=2)=\binom42\left(\frac13\right)^2\left(\frac23\right)^2=\binom42\times\frac19\times\frac49.$$

**Étape 2 — Calculer.**
On a $\binom42=6$, donc
$$P(X=2)=\frac{6\times1\times4}{81}=\frac{24}{81}=\frac8{27}.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B oublie un facteur $2$, la proposition C vaut $\frac69$ et correspondrait à un autre calcul, et la proposition D oublie le carré de $\frac23$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac8{27}$ ».`,
    r`**Étape 1 — Calculer $P(X=3)$.**
Pour $X\sim\mathcal{B}(8\,;\,0{,}2)$,
$$P(X=3)=\binom83\times0{,}2^3\times0{,}8^5.$$

**Étape 2 — Calculer $P(X=5)$.**
De même,
$$P(X=5)=\binom85\times0{,}2^5\times0{,}8^3.$$

**Étape 3 — Comparer.**
On a $\binom83=\binom85=56$, donc le rapport vaut
$$\frac{P(X=3)}{P(X=5)}=\frac{0{,}2^3\times0{,}8^5}{0{,}2^5\times0{,}8^3}=\left(\frac{0{,}8}{0{,}2}\right)^2=16\ne1.$$
Les deux probabilités ne sont pas égales : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}2)$ et $k=2$,
$$P(X=2)=\binom32\times0{,}2^2\times0{,}8^1.$$

**Étape 2 — Calculer.**
On a $\binom32=3$ et $0{,}2^2=0{,}04$, donc
$$P(X=2)=3\times0{,}04\times0{,}8=0{,}096.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}096$. On peut vérifier que $P(X=3)=0{,}008$ et que la somme de toutes les probabilités de la loi vaut $1$.

> **Conclusion.** On obtient $\boxed{0{,}096}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}5)$, $P(X=0)=\left(\frac12\right)^5=\frac1{32}$ : A est vraie. De même $P(X=5)=\left(\frac12\right)^5=\frac1{32}$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $P(X=2)=\binom52\left(\frac12\right)^5=\frac{10}{32}=\frac5{16}$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $P(X=3)=\binom53\left(\frac12\right)^5=\frac{10}{32}=\frac5{16}$, et non $\frac18=\frac2{16}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=\frac1{32}$ », la proposition B : « $P(X=5)=\frac1{32}$ » et la proposition C : « $P(X=2)=\frac5{16}$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}4)$ et $k=3$, on a $1-p=0{,}6$ et
$$P(X=3)=\binom43\times0{,}4^3\times0{,}6^1.$$

**Étape 2 — Calculer.**
On a $\binom43=4$ et $0{,}4^3=0{,}064$, donc
$$P(X=3)=4\times0{,}064\times0{,}6=0{,}1536.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}1536$. On peut vérifier que $P(X=4)=0{,}4^4=0{,}0256$, plus petit, ce qui est cohérent avec le fait que $p=0{,}4<\frac12$.

> **Conclusion.** On obtient $\boxed{0{,}1536}$.`,
    r`**Étape 1 — Justifier la loi de $X$.**
Les $5$ tirages sont identiques, avec remise et indépendants. À chaque tirage, la probabilité d'obtenir un cœur est $p=\frac8{32}=\frac14$. Donc $X\sim\mathcal{B}(5\,;\,\frac14)$.

**Étape 2 — Appliquer la formule.**
Pour $k=2$,
$$P(X=2)=\binom52\left(\frac14\right)^2\left(\frac34\right)^3=10\times\frac1{16}\times\frac{27}{64}=\frac{270}{1024}=\frac{135}{512}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie un facteur $2$, la proposition B divise par $2$ de trop, et la proposition D ne correspond pas au calcul. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{135}{512}$ ».`,
    r`**Étape 1 — Relier $Y$ aux échecs.**
La variable $X$ compte les succès parmi $n$ épreuves indépendantes de paramètre $p$. Donc $Y=n-X$ compte les échecs, c'est-à-dire les succès si l'on appelle « succès » le fait d'échouer.

**Étape 2 — Déterminer la loi de $Y$.**
Chaque épreuve a pour probabilité d'échec $1-p$, et les épreuves restent indépendantes. Donc
$$Y\sim\mathcal{B}(n\,;\,1-p).$$

**Étape 3 — Conclure.**
L'affirmation est vraie. On peut aussi vérifier que $P(Y=k)=P(X=n-k)=\binom nk(1-p)^k p^{n-k}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}6)$, on a $1-p=0{,}4$ et $k=4$. Donc
$$P(X=4)=\binom54\times0{,}6^4\times0{,}4^1.$$

**Étape 2 — Calculer.**
On a $\binom54=5$ et $0{,}6^4=0{,}1296$, donc
$$P(X=4)=5\times0{,}1296\times0{,}4=5\times0{,}05184=0{,}2592.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}2592$. On peut vérifier que $P(X=5)=0{,}6^5=0{,}07776$, plus petit.

> **Conclusion.** On obtient $\boxed{0{,}2592}$.`,
    r`**Étape 1 — Vérifier les propositions B et C.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}5)$, $P(X=1)=\binom31\left(\frac12\right)^3=\frac38$ : B est vraie. De même $P(X=0)=\left(\frac12\right)^3=\frac18$ : C est vraie.

**Étape 2 — Vérifier la proposition D.**
Les événements $X=0$, $X=1$, $X=2$ et $X=3$ forment une partition de l'univers, donc la somme de leurs probabilités vaut $1$. D est vraie.

**Étape 3 — Écarter la proposition A.**
On a $P(X=0)=\frac18$ et non $\frac14$. La proposition A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P(X=1)=\frac38$ », la proposition C : « $P(X=0)=\frac18$ » et la proposition D : « $P(X=0)+P(X=1)+P(X=2)+P(X=3)=1$ ».`,
  ],
  "1re-variables-aleatoires-p7-s1": [
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}5)$, on a
$$P(X\le1)=P(X=0)+P(X=1).$$
Les événements $X=0$ et $X=1$ sont incompatibles, donc on additionne leurs probabilités.

**Étape 2 — Calculer chaque terme.**
On a $P(X=0)=\frac1{16}$ et $P(X=1)=\binom41\times\frac1{16}=\frac4{16}$. Donc
$$P(X\le1)=\frac{1+4}{16}=\frac5{16}.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A est $P(X=0)$, la proposition C est $P(X=1)$, et la proposition D est $P(X\le2)-P(X=1)$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac5{16}$ ».`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}5)$, l'événement « $X\le2$ » est le contraire de « $X=3$ ». Donc
$$P(X\le2)=1-P(X=3).$$

**Étape 2 — Calculer.**
On a $P(X=3)=\left(\frac12\right)^3=\frac18=0{,}125$. Donc
$$P(X\le2)=1-\frac18=\frac78=0{,}875.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}875$. On peut aussi additionner $P(X=0)+P(X=1)+P(X=2)=\frac{1+3+3}{8}=\frac78$.

> **Conclusion.** On obtient $\boxed{0{,}875}$.`,
    r`**Étape 1 — Analyser l'événement $X\le0$.**
La variable $X$ prend ses valeurs dans $\{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\}$. Les entiers $k$ tels que $k\le0$ et $k\ge0$ se réduisent au seul entier $k=0$.

**Étape 2 — Traduire en probabilité.**
Donc
$$P(X\le0)=P(X=0)=\binom50\times0{,}2^0\times0{,}8^5=0{,}8^5=0{,}32768.$$
Il n'y a pas d'autre terme à ajouter dans la somme.

**Étape 3 — Conclure.**
L'égalité annoncée est vraie, et sa valeur commune est $0{,}32768$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Décomposer l'événement.**
Pour $X\sim\mathcal{B}(2\,;\,0{,}3)$,
$$P(X\le1)=P(X=0)+P(X=1).$$

**Étape 2 — Passer par le contraire.**
Comme $X$ ne prend que les valeurs $0$, $1$ et $2$, on a plus simplement
$$P(X\le1)=1-P(X=2).$$
Or $P(X=2)=0{,}3^2=0{,}09$. Donc $P(X\le1)=1-0{,}09=0{,}91$.

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}91$. On peut vérifier par le calcul direct : comme $1-p=0{,}7$, on a $P(X=0)=0{,}7^2=0{,}49$ et $P(X=1)=2\times0{,}3\times0{,}7=0{,}42$, donc $P(X\le1)=0{,}49+0{,}42=0{,}91$, ce qui confirme le résultat obtenu par le contraire.

> **Conclusion.** On obtient $\boxed{0{,}91}$.`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}5)$, on a
$$P(X\le1)=P(X=0)+P(X=1).$$

**Étape 2 — Calculer.**
Chaque terme vaut $P(X=0)=\frac1{8}$ et $P(X=1)=\frac3{8}$. Donc
$$P(X\le1)=\frac18+\frac38=\frac48=\frac12.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est $P(X=0)$, la proposition B est $P(X=1)$, et la proposition D est $1-P(X=0)=\frac78$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac12$ ».`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}2)$, on a $1-p=0{,}8$ et
$$P(X\le1)=P(X=0)+P(X=1).$$

**Étape 2 — Calculer chaque terme.**
On a $P(X=0)=0{,}8^3=0{,}512$ et
$$P(X=1)=\binom31\times0{,}2\times0{,}8^2=3\times0{,}2\times0{,}64=0{,}384.$$
Donc $P(X\le1)=0{,}512+0{,}384=0{,}896$.

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}896$. On peut aussi écrire $P(X\le1)=1-P(X\ge2)=1-(0{,}096+0{,}008)=0{,}896$.

> **Conclusion.** On obtient $\boxed{0{,}896}$.`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}2)$, on a $1-p=0{,}8$ et
$$P(X\le1)=P(X=0)+P(X=1).$$

**Étape 2 — Calculer les deux termes.**
On a $P(X=0)=0{,}8^5=0{,}32768$ et
$$P(X=1)=\binom51\times0{,}2\times0{,}8^4=5\times0{,}2\times0{,}4096=0{,}4096.$$
Donc $P(X\le1)=0{,}32768+0{,}4096=0{,}73728$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est $P(X=1)$, la proposition B est $P(X=0)$, et la proposition D ne correspond pas à la somme. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}73728$ ».`,
    r`**Étape 1 — Écrire l'événement contraire.**
L'événement « $X\le k$ » signifie que $X$ prend une valeur inférieure ou égale à $k$. Son contraire est « $X>k$ », c'est-à-dire « $X\ge k+1$ » puisque $X$ prend des valeurs entières.

**Étape 2 — Traduire en probabilité.**
Deux événements contraires ont des probabilités qui somment à $1$. Donc
$$P(X\le k)=1-P(X\ge k+1).$$

**Étape 3 — Conclure.**
L'égalité est vraie pour tout $k$ et tout $X\sim\mathcal{B}(n\,;\,p)$. Si $k\ge n$, le membre de droite vaut $1-0=1$ ; si $k<0$, les deux membres valent $0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la somme des trois termes.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}5)$,
$$P(X\le2)=P(X=0)+P(X=1)+P(X=2).$$
Chaque terme vaut $\frac{\binom4j}{16}$ pour $j=0,1,2$.

**Étape 2 — Additionner.**
On obtient
$$P(X\le2)=\frac{1+4+6}{16}=\frac{11}{16}=0{,}6875.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}6875$. On peut vérifier que $1-P(X\le2)=P(X\ge3)=\frac{4+1}{16}=\frac5{16}$.

> **Conclusion.** On obtient $\boxed{0{,}6875}$.`,
    r`**Étape 1 — Vérifier les propositions B, C et D.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}5)$, la loi est donnée par $P(X=j)=\frac{\binom3j}{8}$. Ainsi $P(X\le0)=\frac18$ : B est vraie. Puis $P(X\le1)=\frac{1+3}{8}=\frac12$ : C est vraie. Enfin $P(X\le2)=\frac{1+3+3}{8}=\frac78$ : D est vraie.

**Étape 2 — Écarter la proposition A.**
Comme $X$ prend ses valeurs entre $0$ et $3$, l'événement $X\le3$ est certain : $P(X\le3)=1$, et non $\frac78$. A est fausse.

**Étape 3 — Conclure.**
Seules les propositions B, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P(X\le0)=\frac18$ », la proposition C : « $P(X\le1)=\frac12$ » et la proposition D : « $P(X\le2)=\frac78$ ».`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}5)$,
$$P(X\le2)=P(X=0)+P(X=1)+P(X=2).$$
Chaque terme vaut $\frac{\binom5j}{32}$.

**Étape 2 — Calculer.**
On obtient
$$P(X\le2)=\frac{1+5+10}{32}=\frac{16}{32}=\frac12=0{,}5.$$

**Étape 3 — Interpréter.**
Pour une loi binomiale symétrique de paramètre impair, la moitié de la masse est située sous la médiane. La probabilité cherchée est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(10\,;\,0{,}5)$,
$$P(X\le5)=\frac1{1024}\sum_{j=0}^{5}\binom{10}{j}.$$
Les coefficients binomiaux pour $j=0$ à $5$ sont $1$, $10$, $45$, $120$, $210$ et $252$.

**Étape 2 — Additionner.**
La somme vaut $1+10+45+120+210+252=638$. Donc
$$P(X\le5)=\frac{638}{1024}=\frac{319}{512}.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A divise par $512$ sans simplifier le numérateur, la proposition C vaut $P(X\le4)$ environ, et la proposition D est trop petite. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{319}{512}$ ».`,
    r`**Étape 1 — Décrire l'événement $X\le n$.**
Si $X\sim\mathcal{B}(n\,;\,p)$, la variable $X$ compte le nombre de succès parmi $n$ épreuves. Elle ne peut donc jamais dépasser $n$.

**Étape 2 — Reconnaître un événement certain.**
L'événement « $X\le n$ » est donc toujours réalisé : c'est l'univers tout entier $\Omega$. Sa probabilité vaut
$$P(X\le n)=P(\Omega)=1.$$
On peut aussi le voir par la somme $\sum_{j=0}^{n}P(X=j)=1$.

**Étape 3 — Conclure.**
L'égalité est vraie pour toute loi binomiale.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(6\,;\,0{,}5)$,
$$P(X\le3)=\frac1{64}\sum_{j=0}^{3}\binom6j.$$

**Étape 2 — Calculer.**
Les coefficients binomiaux sont $1$, $6$, $15$ et $20$, de somme $42$. Donc
$$P(X\le3)=\frac{42}{64}=\frac{21}{32}=0{,}65625.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}65625$. Par symétrie de la loi $\mathcal{B}(6\,;\,0{,}5)$, on a aussi $P(X\ge3)=\frac{42}{64}=0{,}65625$, et $P(X=3)=\frac{20}{64}=0{,}3125$.

> **Conclusion.** On obtient $\boxed{0{,}65625}$.`,
    r`**Étape 1 — Vérifier les propositions B, C et D.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}5)$, on a $P(X\le1)=\frac{1+4}{16}=\frac5{16}$ : B est vraie. Puis $P(X\le2)=\frac{1+4+6}{16}=\frac{11}{16}$ : C est vraie. Enfin $P(X\le4)=1$, car $X\le4$ est toujours réalisé : D est vraie.

**Étape 2 — Écarter la proposition A.**
On a $P(X\le3)=1-P(X=4)=1-\frac1{16}=\frac{15}{16}$, et non $\frac78=\frac{14}{16}$. La proposition A est fausse.

**Étape 3 — Conclure.**
Seules les propositions B, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P(X\le1)=\frac5{16}$ », la proposition C : « $P(X\le2)=\frac{11}{16}$ » et la proposition D : « $P(X\le4)=1$ ».`,
    r`**Étape 1 — Préférer le contraire.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}4)$, on a $1-p=0{,}6$ et
$$P(X\le2)=1-P(X=3)-P(X=4).$$
En effet, les valeurs de $X$ sont $0$, $1$, $2$, $3$ et $4$.

**Étape 2 — Calculer les deux termes.**
On a
$$P(X=3)=\binom43\times0{,}4^3\times0{,}6=4\times0{,}064\times0{,}6=0{,}1536,$$
et $P(X=4)=0{,}4^4=0{,}0256$.

**Étape 3 — Conclure.**
Donc $P(X\le2)=1-0{,}1536-0{,}0256=0{,}8208$. La probabilité cherchée vaut $0{,}8208$.

> **Conclusion.** On obtient $\boxed{0{,}8208}$.`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(6\,;\,0{,}5)$,
$$P(X\le2)=\frac1{64}\left(\binom60+\binom61+\binom62\right).$$

**Étape 2 — Calculer.**
On a $\binom60=1$, $\binom61=6$ et $\binom62=15$, donc la somme vaut $22$ et
$$P(X\le2)=\frac{22}{64}=\frac{11}{32}.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A vaut $\frac{21}{64}$ et non $\frac{22}{64}$, la proposition B vaut $\frac{20}{64}$ ($P(X=3)$), et la proposition C est la moitié de la bonne valeur. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{11}{32}$ ».`,
    r`**Étape 1 — Comparer les événements.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}2)$, l'événement « $X\le1$ » signifie $X=0$ ou $X=1$. L'événement « $X<1$ » signifie $X=0$ uniquement.

**Étape 2 — Calculer les deux probabilités.**
On a $P(X=0)=0{,}8^4=0{,}4096$ et $P(X=1)=4\times0{,}2\times0{,}8^3=0{,}4096$. Donc
$$P(X\le1)=0{,}8192,\qquad P(X<1)=0{,}4096.$$

**Étape 3 — Conclure.**
Les deux probabilités sont différentes : l'événement $X<1$ est strictement plus petit que $X\le1$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Justifier la loi de $X$.**
Les $4$ tirs sont indépendants, chacun est réussi avec la probabilité $0{,}8$. Donc $X\sim\mathcal{B}(4\,;\,0{,}8)$.

**Étape 2 — Passer par le contraire.**
On a
$$P(X\le2)=1-P(X=3)-P(X=4).$$
Calculons :
$$P(X=3)=\binom43\times0{,}8^3\times0{,}2=4\times0{,}512\times0{,}2=0{,}4096,$$
et $P(X=4)=0{,}8^4=0{,}4096$.

**Étape 3 — Conclure.**
Donc $P(X\le2)=1-0{,}4096-0{,}4096=0{,}1808$. La probabilité cherchée vaut $0{,}1808$.

> **Conclusion.** On obtient $\boxed{0{,}1808}$.`,
    r`**Étape 1 — Vérifier les propositions B, C et D.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}5)$, on a $P(X\le0)=P(X=0)=\frac1{32}$ : B est vraie. Puis
$$P(X\le1)=\frac{1+5}{32}=\frac6{32}=\frac3{16}$$
donc C est vraie. Enfin $P(X\le4)=1-P(X=5)=1-\frac1{32}=\frac{31}{32}$ : D est vraie.

**Étape 2 — Écarter la proposition A.**
L'événement $X\le5$ est certain puisque $X$ prend ses valeurs entre $0$ et $5$. Donc $P(X\le5)=1$, et non $0$. A est fausse.

**Étape 3 — Conclure.**
Seules les propositions B, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P(X\le0)=\frac1{32}$ », la proposition C : « $P(X\le1)=\frac3{16}$ » et la proposition D : « $P(X\le4)=\frac{31}{32}$ ».`,
  ],
  "1re-variables-aleatoires-p7-s2": [
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}5)$, l'événement « $X\ge1$ » est le contraire de « $X=0$ ». Donc
$$P(X\ge1)=1-P(X=0).$$

**Étape 2 — Calculer.**
On a $P(X=0)=\left(\frac12\right)^3=\frac18$. Donc
$$P(X\ge1)=1-\frac18=\frac78.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est $P(X=0)$, la proposition B est $P(X=1)$, et la proposition D est $P(X=2)+P(X=3)$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac78$ ».`,
    r`**Étape 1 — Utiliser la formule du cours.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}2)$, on a
$$P(X\ge1)=1-P(X=0)=1-(1-p)^4.$$
Ici $1-p=0{,}8$.

**Étape 2 — Calculer.**
On a $0{,}8^4=0{,}4096$, donc
$$P(X\ge1)=1-0{,}4096=0{,}5904.$$

**Étape 3 — Conclure.**
La probabilité d'obtenir au moins un succès vaut $0{,}5904$. On peut vérifier que c'est cohérent avec une probabilité de succès faible sur seulement quatre épreuves.

> **Conclusion.** On obtient $\boxed{0{,}5904}$.`,
    r`**Étape 1 — Identifier l'événement contraire.**
L'événement « $X\ge1$ » signifie que $X$ prend une valeur supérieure ou égale à $1$. Son contraire est « $X<1$ », c'est-à-dire « $X=0$ » puisque $X$ prend des valeurs entières positives ou nulles.

**Étape 2 — Traduire en probabilité.**
Comme deux événements contraires ont des probabilités de somme $1$,
$$P(X\ge1)=1-P(X=0).$$

**Étape 3 — Conclure.**
L'égalité est vraie pour toute loi binomiale. De façon générale, il faut écrire $P(X\ge k)=1-P(X\le k-1)$, et en particulier $P(X\ge1)=1-P(X=0)$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(2\,;\,0{,}5)$,
$$P(X\ge1)=1-P(X=0).$$

**Étape 2 — Calculer.**
On a $P(X=0)=\left(\frac12\right)^2=\frac14$. Donc
$$P(X\ge1)=1-\frac14=\frac34=0{,}75.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}75$. On peut aussi vérifier directement que $P(X=1)=\frac12$ et $P(X=2)=\frac14$, de somme $\frac34$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Écrire l'événement contraire.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, l'événement « $X\ge1$ » est le contraire de « $X=0$ ».

**Étape 2 — Calculer $P(X=0)$.**
On a $P(X=0)=\binom n0p^0(1-p)^n=(1-p)^n$. Donc
$$P(X\ge1)=1-(1-p)^n.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A remplace $1-p$ par $p$, la proposition C est $P(X=0)$ elle-même, et la proposition D vaut l'espérance $E(X)=np$ et non une probabilité. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $1-(1-p)^n$ ».`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}5)$,
$$P(X\ge2)=1-P(X\le1)=1-P(X=0)-P(X=1).$$

**Étape 2 — Calculer les deux termes.**
On a $P(X=0)=\frac1{32}$ et $P(X=1)=\frac5{32}$. Donc
$$P(X\ge2)=1-\frac{1+5}{32}=1-\frac6{32}=\frac{26}{32}=\frac{13}{16}=0{,}8125.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}8125$. On peut vérifier que $P(X=2)=P(X=3)=\frac{10}{32}=\frac5{16}$ et que $P(X=0)+P(X=1)+P(X=2)=\frac{1+5+10}{32}=\frac12$, ce qui redonne bien le complémentaire.

> **Conclusion.** On obtient $\boxed{0{,}8125}$.`,
    r`**Étape 1 — Écrire directement la somme.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}5)$,
$$P(X\ge3)=P(X=3)+P(X=4).$$

**Étape 2 — Calculer.**
On a $P(X=3)=\frac{\binom43}{16}=\frac4{16}$ et $P(X=4)=\frac1{16}$. Donc
$$P(X\ge3)=\frac{4+1}{16}=\frac5{16}.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A est $P(X=4)$, la proposition B est $P(X=3)$, et la proposition C vaut $\frac{11}{16}$, qui est en fait $P(X\le2)$ et non $P(X\ge3)$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac5{16}$ ».`,
    r`**Étape 1 — Écrire la formule correcte.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}3)$, on a
$$P(X\ge1)=1-P(X=0)=1-0{,}7^5.$$

**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $0{,}7^5$, qui est en fait $P(X=0)$, la probabilité de n'obtenir aucun succès. Or $0{,}7^5\approx0{,}168$ alors que $P(X\ge1)\approx0{,}832$.

**Étape 3 — Conclure.**
L'égalité annoncée est fausse : il manque le $1-$ du passage au complémentaire.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}5)$,
$$P(X\ge2)=P(X=2)+P(X=3).$$

**Étape 2 — Calculer.**
On a $P(X=2)=\frac{\binom32}{8}=\frac38$ et $P(X=3)=\frac18$. Donc
$$P(X\ge2)=\frac38+\frac18=\frac48=\frac12=0{,}5.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}5$. On pouvait aussi passer par le contraire : $1-P(X\le1)=1-\frac12=\frac12$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}5)$, $P(X\ge1)=1-P(X=0)=1-\frac1{16}=\frac{15}{16}$ : A est vraie. Puis $P(X\ge2)=1-P(X=0)-P(X=1)=1-\frac{1+4}{16}=\frac{11}{16}$ : B est vraie.

**Étape 2 — Vérifier la proposition D.**
On a $P(X\ge4)=P(X=4)=\frac1{16}$ : D est vraie.

**Étape 3 — Écarter la proposition C.**
On a $P(X\ge3)=P(X=3)+P(X=4)=\frac{4+1}{16}=\frac5{16}$, et non $\frac1{16}$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X\ge1)=\frac{15}{16}$ », la proposition B : « $P(X\ge2)=\frac{11}{16}$ » et la proposition D : « $P(X\ge4)=\frac1{16}$ ».`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}5)$,
$$P(X\ge3)=P(X=3)+P(X=4)+P(X=5).$$

**Étape 2 — Calculer.**
On a $P(X=3)=\frac{10}{32}$, $P(X=4)=\frac5{32}$ et $P(X=5)=\frac1{32}$. Donc
$$P(X\ge3)=\frac{10+5+1}{32}=\frac{16}{32}=\frac12=0{,}5.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}5$. Par symétrie de la loi $\mathcal{B}(5\,;\,0{,}5)$, on a aussi $P(X\le2)=\frac12$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Utiliser la symétrie.**
Pour $X\sim\mathcal{B}(10\,;\,0{,}5)$ et $Y=10-X$, on a $Y\sim\mathcal{B}(10\,;\,0{,}5)$ et l'événement $X\ge6$ équivaut à $Y\le4$. Donc
$$P(X\ge6)=P(X\le4).$$

**Étape 2 — Calculer le cumul.**
On a
$$P(X\le4)=\frac{1+10+45+120+210}{1024}=\frac{386}{1024}=\frac{193}{512}.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie de simplifier par $2$, la proposition C correspondrait à $P(X\ge5)$ par symétrie partielle, et la proposition D est $P(X\le5)$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{193}{512}$ ».`,
    r`**Étape 1 — Identifier la formule.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}2)$, l'événement « $X\ge1$ » est le contraire de « $X=0$ ». Donc
$$P(X\ge1)=1-P(X=0).$$

**Étape 2 — Calculer $P(X=0)$.**
On a $P(X=0)=\binom40\times0{,}2^0\times0{,}8^4=0{,}8^4$. Ainsi
$$P(X\ge1)=1-0{,}8^4.$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie. Numériquement, $P(X\ge1)=1-0{,}4096=0{,}5904$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(6\,;\,0{,}5)$,
$$P(X\ge4)=1-P(X\le3).$$

**Étape 2 — Calculer.**
On a $P(X\le3)=\frac{1+6+15+20}{64}=\frac{42}{64}$, donc
$$P(X\ge4)=1-\frac{42}{64}=\frac{22}{64}=\frac{11}{32}=0{,}34375.$$
On peut aussi calculer directement $\frac{15+6+1}{64}=\frac{22}{64}$.

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}34375$.

> **Conclusion.** On obtient $\boxed{0{,}34375}$.`,
    r`**Étape 1 — Vérifier les propositions B et C.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}5)$, $P(X\ge1)=1-P(X=0)=1-\frac18=\frac78$ : B est vraie. Puis $P(X\ge2)=\frac{3+1}{8}=\frac12$ : C est vraie.

**Étape 2 — Vérifier la proposition D.**
On a $P(X\ge3)=P(X=3)=\frac18$ : D est vraie.

**Étape 3 — Écarter la proposition A.**
L'événement $X\ge0$ est toujours réalisé puisque $X$ prend ses valeurs dans $\{0\,;\,1\,;\,2\,;\,3\}$. Donc $P(X\ge0)=1$, et non $0$. A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P(X\ge1)=\frac78$ », la proposition C : « $P(X\ge2)=\frac12$ » et la proposition D : « $P(X\ge3)=\frac18$ ».`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}4)$, on a
$$P(X\ge3)=P(X=3)+P(X=4).$$

**Étape 2 — Calculer chaque terme.**
On a $P(X=3)=\binom43\times0{,}4^3\times0{,}6=4\times0{,}064\times0{,}6=0{,}1536$ et $P(X=4)=0{,}4^4=0{,}0256$.

**Étape 3 — Additionner.**
Donc $P(X\ge3)=0{,}1536+0{,}0256=0{,}1792$. On peut vérifier par le contraire : $P(X\le2)=1-0{,}1792=0{,}8208$, ce qui correspond à la somme $P(X=0)+P(X=1)+P(X=2)=0{,}1296+0{,}3456+0{,}3456$.

> **Conclusion.** On obtient $\boxed{0{,}1792}$.`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}2)$,
$$P(X\ge2)=1-P(X=0)-P(X=1).$$

**Étape 2 — Calculer les deux termes.**
On a $P(X=0)=0{,}8^5=0{,}32768$ et
$$P(X=1)=5\times0{,}2\times0{,}8^4=0{,}4096.$$
Leur somme vaut $0{,}73728$.

**Étape 3 — Conclure.**
Donc $P(X\ge2)=1-0{,}73728=0{,}26272$. C'est la proposition A. Les autres valeurs sont $P(X\le1)=0{,}73728$, $P(X=2)=0{,}08192$ et $P(X=1)=0{,}4096$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}26272$ ».`,
    r`**Étape 1 — Identifier l'événement $X\ge n$.**
La variable $X$ prend ses valeurs entre $0$ et $n$. L'événement « $X\ge n$ » signifie donc exactement « $X=n$ », c'est-à-dire que les $n$ épreuves sont des succès.

**Étape 2 — Calculer.**
Par la formule de la loi binomiale,
$$P(X\ge n)=P(X=n)=\binom nnp^n(1-p)^0=p^n.$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie pour tout $n\ge1$ et tout $p\in[0\,;\,1]$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}4)$, on a $1-p=0{,}6$ et
$$P(X\ge2)=1-P(X=0)-P(X=1).$$

**Étape 2 — Calculer les deux termes.**
On a $P(X=0)=0{,}6^4=0{,}1296$ et
$$P(X=1)=\binom41\times0{,}4\times0{,}6^3=4\times0{,}4\times0{,}216=0{,}3456.$$
Leur somme vaut $0{,}4752$.

**Étape 3 — Conclure.**
Donc $P(X\ge2)=1-0{,}4752=0{,}5248$.

> **Conclusion.** On obtient $\boxed{0{,}5248}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}5)$, $P(X\ge1)=1-P(X=0)=1-\frac1{32}=\frac{31}{32}$ : A est vraie. Puis $P(X\ge2)=1-\frac{1+5}{32}=\frac{26}{32}=\frac{13}{16}$ : B est vraie.

**Étape 2 — Vérifier la proposition D.**
On a $P(X\ge5)=P(X=5)=\frac1{32}$ : D est vraie.

**Étape 3 — Écarter la proposition C.**
On a $P(X\ge4)=P(X=4)+P(X=5)=\frac{5+1}{32}=\frac6{32}=\frac3{16}$, et non $\frac1{16}$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X\ge1)=\frac{31}{32}$ », la proposition B : « $P(X\ge2)=\frac{13}{16}$ » et la proposition D : « $P(X\ge5)=\frac1{32}$ ».`,
  ],
  "1re-variables-aleatoires-p7-s3": [
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}5)$, l'événement $1\le X\le3$ est le contraire de la réunion des événements $X=0$ et $X=4$. Donc
$$P(1\le X\le3)=1-P(X=0)-P(X=4).$$

**Étape 2 — Calculer les deux valeurs extrêmes.**
On a $P(X=0)=\left(\frac12\right)^4=\frac1{16}$ et $P(X=4)=\frac1{16}$. Donc
$$P(1\le X\le3)=1-\frac1{16}-\frac1{16}=\frac{14}{16}=\frac78.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est $P(X=0)$, la proposition B vaut $\frac34$ et la proposition D vaut $1-P(X=0)$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac78$ ».`,
    r`**Étape 1 — Décomposer l'intervalle.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}5)$, les seules valeurs possibles sont $0$, $1$, $2$ et $3$. L'intervalle $1\le X\le2$ correspond donc à
$$P(1\le X\le2)=P(X=1)+P(X=2).$$

**Étape 2 — Calculer chaque terme.**
Avec $p=1-p=\frac12$, on a $P(X=1)=\frac{\binom31}{8}=\frac38$ et $P(X=2)=\frac{\binom32}{8}=\frac38$. Donc
$$P(1\le X\le2)=\frac38+\frac38=\frac68=\frac34=0{,}75.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Identifier les valeurs possibles.**
Si $X\sim\mathcal{B}(5\,;\,0{,}2)$, la variable $X$ compte les succès obtenus au cours de $5$ épreuves indépendantes. Elle prend donc ses valeurs dans l'ensemble $\{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\}$.

**Étape 2 — Reconnaître un événement certain.**
L'événement $0\le X\le5$ est toujours réalisé, puisqu'il contient toutes les valeurs possibles de $X$. C'est l'univers tout entier, donc
$$P(0\le X\le5)=1.$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie. On peut aussi vérifier que la somme des probabilités de toutes les valeurs de $X$ vaut $1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}5)$, on a
$$P(2\le X\le3)=P(X=2)+P(X=3).$$
Chaque probabilité vaut $\frac{\binom4j}{16}$.

**Étape 2 — Calculer.**
On a $\binom42=6$ et $\binom43=4$, donc
$$P(2\le X\le3)=\frac{6+4}{16}=\frac{10}{16}=\frac58=0{,}625.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}625$. On peut vérifier que $P(X\le1)=\frac{1+4}{16}=\frac5{16}$, et que $\frac5{16}+\frac{10}{16}+\frac1{16}=1$.

> **Conclusion.** On obtient $\boxed{0{,}625}$.`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}2)$, l'intervalle $1\le X\le4$ contient toutes les valeurs de $X$ sauf $0$ et $5$. Donc
$$P(1\le X\le4)=1-P(X=0)-P(X=5).$$

**Étape 2 — Calculer.**
On a $P(X=0)=0{,}8^5=0{,}32768$ et $P(X=5)=0{,}2^5=0{,}00032$. Donc
$$P(1\le X\le4)=1-0{,}32768-0{,}00032=0{,}672.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B est $P(X=0)$, la proposition C est $P(X=1)$, et la proposition D est $P(X\le1)$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}672$ ».`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}5)$, l'intervalle $1\le X\le4$ exclut seulement les valeurs $0$ et $5$. Donc
$$P(1\le X\le4)=1-P(X=0)-P(X=5).$$

**Étape 2 — Calculer.**
On a $P(X=0)=\left(\frac12\right)^5=\frac1{32}$ et $P(X=5)=\frac1{32}$. Donc
$$P(1\le X\le4)=1-\frac1{32}-\frac1{32}=\frac{30}{32}=\frac{15}{16}=0{,}9375.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}9375$. On peut vérifier que $P(X\le0)+P(1\le X\le4)+P(X=5)=\frac1{32}+\frac{30}{32}+\frac1{32}=1$.

> **Conclusion.** On obtient $\boxed{0{,}9375}$.`,
    r`**Étape 1 — Calculer les deux termes.**
Pour $X\sim\mathcal{B}(3\,;\,0{,}2)$, on a $1-p=0{,}8$ et
$$P(1\le X\le2)=P(X=1)+P(X=2).$$
Or $P(X=1)=3\times0{,}2\times0{,}8^2=0{,}384$ et $P(X=2)=3\times0{,}2^2\times0{,}8=0{,}096$.

**Étape 2 — Additionner.**
On obtient
$$P(1\le X\le2)=0{,}384+0{,}096=0{,}48.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A est $P(X=1)$, la proposition C est $P(X=2)+P(X=3)=0{,}096+0{,}008$, et la proposition D est $P(X\le1)=0{,}512+0{,}384$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}48$ ».`,
    r`**Étape 1 — Décrire l'événement.**
Pour $X\sim\mathcal{B}(6\,;\,0{,}1)$, la variable $X$ prend ses valeurs dans $\{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. L'événement $1\le X\le5$ est le contraire de la réunion des événements incompatibles $X=0$ et $X=6$.

**Étape 2 — Traduire en probabilité.**
Deux événements contraires ont des probabilités de somme $1$, donc
$$P(1\le X\le5)=1-P(X=0)-P(X=6).$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie. Numériquement, $P(X=0)=0{,}9^6\approx0{,}5314$ et $P(X=6)=0{,}1^6=0{,}000001$, d'où $P(1\le X\le5)\approx0{,}4686$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer chaque terme.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}3)$, on a $1-p=0{,}7$ et
$$P(1\le X\le2)=P(X=1)+P(X=2).$$
Or $P(X=1)=4\times0{,}3\times0{,}7^3=4\times0{,}3\times0{,}343=0{,}4116$ et $P(X=2)=6\times0{,}3^2\times0{,}7^2=6\times0{,}09\times0{,}49=0{,}2646$.

**Étape 2 — Additionner.**
On obtient
$$P(1\le X\le2)=0{,}4116+0{,}2646=0{,}6762.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}6762$. On peut vérifier que $P(X=0)=0{,}7^4=0{,}2401$, que $P(X=3)=0{,}0756$ et que $P(X=4)=0{,}0081$ ; la somme totale vaut bien $1$.

> **Conclusion.** On obtient $\boxed{0{,}6762}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}5)$, on a $P(1\le X\le3)=1-\frac1{16}-\frac1{16}=\frac{14}{16}=\frac78$ : A est vraie. Puis $P(2\le X\le3)=\frac{6+4}{16}=\frac{10}{16}=\frac58$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
L'événement $0\le X\le4$ est toujours réalisé puisque $X$ prend ses valeurs entre $0$ et $4$. Donc $P(0\le X\le4)=1$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $P(1\le X\le2)=\frac{4+6}{16}=\frac{10}{16}=\frac58$, et non $\frac38$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(1\le X\le3)=\frac78$ », la proposition B : « $P(2\le X\le3)=\frac58$ » et la proposition C : « $P(0\le X\le4)=1$ ».`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}2)$, l'intervalle $1\le X\le3$ exclut les valeurs $0$, $4$ et $5$. Donc
$$P(1\le X\le3)=1-P(X=0)-P(X=4)-P(X=5).$$

**Étape 2 — Calculer les termes exclus.**
On a $P(X=0)=0{,}8^5=0{,}32768$, $P(X=4)=5\times0{,}2^4\times0{,}8=0{,}0064$ et $P(X=5)=0{,}2^5=0{,}00032$. Leur somme vaut $0{,}3344$.

**Étape 3 — Conclure.**
Donc $P(1\le X\le3)=1-0{,}3344=0{,}6656$. On peut vérifier directement : $P(X=1)=0{,}4096$, $P(X=2)=0{,}2048$ et $P(X=3)=0{,}0512$, de somme $0{,}6656$.

> **Conclusion.** On obtient $\boxed{0{,}6656}$.`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}5)$, on a
$$P(1\le X\le2)=P(X=1)+P(X=2).$$
Chaque probabilité vaut $\frac{\binom4j}{16}$.

**Étape 2 — Calculer.**
On a $\binom41=4$ et $\binom42=6$, donc
$$P(1\le X\le2)=\frac{4+6}{16}=\frac{10}{16}=\frac58.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A est $P(X=1)$, la proposition C est $P(1\le X\le3)$, et la proposition D est $P(X\le2)=\frac{11}{16}$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac58$ ».`,
    r`**Étape 1 — Rappeler la formule correcte.**
Pour $X\sim\mathcal{B}(n\,;\,p)$ et $0\le a\le b\le n$,
$$P(a\le X\le b)=P(X\le b)-P(X\le a-1).$$
Ici $a=2$ et $b=5$, donc la borne inférieure à retrancher est $a-1=1$.

**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $P(X\le5)-P(X\le2)$, ce qui correspondrait à $P(3\le X\le5)$ et non à $P(2\le X\le5)$ : la valeur $X=2$ serait exclue à tort.

**Étape 3 — Conclure.**
La formule exacte est $P(2\le X\le5)=P(X\le5)-P(X\le1)$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}(6\,;\,0{,}5)$, on a
$$P(2\le X\le4)=\frac1{64}\left(\binom62+\binom63+\binom64\right).$$

**Étape 2 — Calculer.**
Les coefficients binomiaux sont $\binom62=15$, $\binom63=20$ et $\binom64=15$. Donc
$$P(2\le X\le4)=\frac{15+20+15}{64}=\frac{50}{64}=\frac{25}{32}=0{,}78125.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}78125$. On peut vérifier par le contraire : $1-P(X\le1)-P(X\ge5)=1-\frac{1+6}{64}-\frac{6+1}{64}=\frac{50}{64}$.

> **Conclusion.** On obtient $\boxed{0{,}78125}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $X\sim\mathcal{B}(6\,;\,0{,}5)$, on a $P(2\le X\le4)=\frac{15+20+15}{64}=\frac{50}{64}=\frac{25}{32}$ : A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On a $P(1\le X\le5)=1-P(X=0)-P(X=6)=1-\frac2{64}=\frac{62}{64}=\frac{31}{32}$ : B est vraie. L'événement $0\le X\le6$ est certain, donc $P(0\le X\le6)=1$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $P(3\le X\le4)=\frac{20+15}{64}=\frac{35}{64}$, et non $\frac12=\frac{32}{64}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(2\le X\le4)=\frac{25}{32}$ », la proposition B : « $P(1\le X\le5)=\frac{31}{32}$ » et la proposition C : « $P(0\le X\le6)=1$ ».`,
    r`**Étape 1 — Additionner les trois termes.**
Pour $X\sim\mathcal{B}(6\,;\,0{,}2)$, on a $1-p=0{,}8$ et
$$P(1\le X\le3)=P(X=1)+P(X=2)+P(X=3).$$

**Étape 2 — Calculer chaque terme.**
On obtient $P(X=1)=6\times0{,}2\times0{,}8^5=0{,}393216$, puis $P(X=2)=15\times0{,}2^2\times0{,}8^4=0{,}24576$ et $P(X=3)=20\times0{,}2^3\times0{,}8^3=0{,}08192$.

**Étape 3 — Additionner et conclure.**
La somme vaut $0{,}393216+0{,}24576+0{,}08192=0{,}720896$. On peut vérifier que $P(X=0)=0{,}262144$ et que les termes restants totalisent $0{,}01696$, soit bien $1$ au total.

> **Conclusion.** On obtient $\boxed{0{,}720896}$.`,
    r`**Étape 1 — Écrire la somme.**
Pour $X\sim\mathcal{B}\left(4\,;\,\frac13\right)$, on a $p=\frac13$ et $1-p=\frac23$. Donc
$$P(1\le X\le2)=\binom41\times\frac13\times\left(\frac23\right)^3+\binom42\times\left(\frac13\right)^2\times\left(\frac23\right)^2.$$

**Étape 2 — Calculer chaque terme.**
Le premier vaut $4\times\frac13\times\frac8{27}=\frac{32}{81}$, le second vaut $6\times\frac19\times\frac49=\frac{24}{81}$. Donc
$$P(1\le X\le2)=\frac{32+24}{81}=\frac{56}{81}.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B est $P(X=1)$, la proposition D est $P(X=2)$, et la proposition C vaut $\frac{72}{81}$, qui ne correspond pas à la somme. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{56}{81}$ ».`,
    r`**Étape 1 — Rappeler la formule de l'intervalle.**
Pour $X\sim\mathcal{B}(n\,;\,p)$ et $0\le a\le b\le n$,
$$P(a\le X\le b)=P(X\le b)-P(X\le a-1).$$

**Étape 2 — Appliquer avec $a=4$ et $b=6$.**
On a $a-1=3$, donc
$$P(4\le X\le6)=P(X\le6)-P(X\le3).$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie. On peut vérifier avec les coefficients binomiaux : la différence vaut $\frac{210+252+210}{1024}=\frac{672}{1024}$, ce qui est bien $P(X=4)+P(X=5)+P(X=6)$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Passer par le contraire.**
Pour $X\sim\mathcal{B}(5\,;\,0{,}3)$, l'intervalle $2\le X\le4$ exclut les valeurs $0$, $1$ et $5$. Donc
$$P(2\le X\le4)=1-P(X=0)-P(X=1)-P(X=5).$$

**Étape 2 — Calculer les termes exclus.**
Avec $1-p=0{,}7$, on a $P(X=0)=0{,}7^5=0{,}16807$, $P(X=1)=5\times0{,}3\times0{,}7^4=0{,}36015$ et $P(X=5)=0{,}3^5=0{,}00243$. Leur somme vaut $0{,}53065$.

**Étape 3 — Conclure.**
Donc $P(2\le X\le4)=1-0{,}53065=0{,}46935$. On peut vérifier directement : $P(X=2)=0{,}3087$, $P(X=3)=0{,}1323$ et $P(X=4)=0{,}02835$, de somme $0{,}46935$.

> **Conclusion.** On obtient $\boxed{0{,}46935}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $X\sim\mathcal{B}(4\,;\,0{,}3)$, on a $P(1\le X\le2)=P(X=1)+P(X=2)=0{,}4116+0{,}2646=0{,}6762$ : A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On a $P(2\le X\le3)=P(X=2)+P(X=3)=0{,}2646+4\times0{,}3^3\times0{,}7=0{,}2646+0{,}0756=0{,}3402$ : B est vraie. L'événement $0\le X\le4$ est certain, donc $P(0\le X\le4)=1$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $P(X=4)=0{,}3^4=0{,}0081$, et non $0{,}0121$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(1\le X\le2)=0{,}6762$ », la proposition B : « $P(2\le X\le3)=0{,}3402$ » et la proposition C : « $P(0\le X\le4)=1$ ».`,
  ],
  "1re-variables-aleatoires-p8-s0": [
    r`**Étape 1 — Rappeler la définition.**
Dans un schéma de Bernoulli, on répète $n$ fois une épreuve à deux issues, et la variable $X$ compte le nombre total de succès parmi ces $n$ épreuves.

**Étape 2 — Conclure.**
C'est la proposition A : « le nombre total de succès parmi les $n$ épreuves ».

**Étape 3 — Éliminer les autres propositions.**
Le nombre d'échecs est $n-X$, ce n'est pas $X$ lui-même. Le rang du premier succès correspond à une expérience dont le nombre d'essais n'est pas fixé, ce qui ne relève pas d'un schéma de Bernoulli. La probabilité de succès $p$ est un paramètre de la loi, pas la variable aléatoire. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « le nombre total de succès parmi les $n$ épreuves ».`,
    r`**Étape 1 — Vérifier les conditions.**
L'urne est reconstituée après chaque tirage : les $5$ tirages sont indépendants et la probabilité d'obtenir une boule rouge vaut $p=\frac{3}{10}=0.3$ à chaque tirage. Donc $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.3)$.

**Étape 2 — Appliquer la formule de l'espérance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $E(X)=np$.

**Étape 3 — Calculer.**
On obtient $E(X)=5\times0.3=1.5$. L'espérance n'est pas nécessairement une valeur prise par $X$, qui ne peut valoir que $0$, $1$, $2$, $3$, $4$ ou $5$.

> **Conclusion.** La valeur est $\boxed{1.5}$.`,
    r`**Étape 1 — Rappeler les quatre conditions.**
Un schéma de Bernoulli vérifie : la répétition d'une même épreuve un nombre $n$ fixé à l'avance, deux issues par épreuve, l'indépendance des épreuves et la stabilité de la probabilité $p$ du succès.

**Étape 2 — Identifier la condition fausse.**
Une probabilité de succès qui augmente à chaque épreuve viole la condition de stabilité : $p$ doit rester constant. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est la condition de répétition. La proposition C est la condition « deux issues ». La proposition D est la condition d'indépendance. Ces trois propositions font partie des quatre conditions. Seule B n'en est pas une.

> **Conclusion.** La bonne réponse est la proposition B : « la probabilité de succès qui augmente à chaque épreuve ».`,
    r`**Étape 1 — Vérifier A et B.**
Un schéma de Bernoulli répète une même épreuve un nombre $n$ de fois fixé à l'avance : A est vraie. Chaque épreuve n'a que deux issues possibles, le succès et l'échec : B est vraie.

**Étape 2 — Vérifier C.**
Les épreuves sont indépendantes les unes des autres et la probabilité $p$ du succès est la même à chaque épreuve : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : le nombre d'épreuves $n$ doit être fixé à l'avance. Si l'on décide de s'arrêter au premier succès, par exemple, le nombre d'épreuves est aléatoire et la loi binomiale ne s'applique pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Un schéma de Bernoulli répète une même épreuve un nombre $n$ de fois fixé à l'avance. », B : « Chaque épreuve d'un schéma de Bernoulli n'a que deux issues possibles. » et C : « Dans un schéma de Bernoulli, les épreuves sont indépendantes et la probabilité de succès est constante. ».`,
    r`**Étape 1 — Identifier le succès.**
Le succès est l'événement « obtenir une boule rouge ». L'urne contient $3$ boules rouges sur $10$ boules au total.

**Étape 2 — Calculer la probabilité.**
Comme on remet la boule après chaque tirage, l'urne est reconstituée à l'identique : la probabilité de succès est $p=\frac{3}{10}=0.3$ à chaque tirage.

**Étape 3 — Vérifier la stabilité.**
La composition de l'urne ne change pas d'un tirage à l'autre, donc $p$ reste égal à $0.3$. C'est la condition de stabilité du schéma de Bernoulli.

> **Conclusion.** La valeur est « 0.3 » (soit $\frac{3}{10}$).`,
    r`**Étape 1 — Identifier la loi.**
Les $5$ tirages avec remise sont indépendants et la probabilité d'obtenir une boule rouge vaut $p=0.3$ à chaque tirage. Donc $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.3)$.

**Étape 2 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $V(X)=np(1-p)$.

**Étape 3 — Calculer.**
On obtient $V(X)=5\times0.3\times0.7=1.05$. La variance est bien positive, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{1.05}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On répète $5$ fois le tirage d'une boule avec remise : $n=5$. Le succès est « obtenir une boule rouge », de probabilité $p=\frac{3}{10}=0.3$.

**Étape 2 — Vérifier les conditions.**
Les tirages sont indépendants car l'urne est reconstituée, et $p$ est constant. Les quatre conditions sont réunies : $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.3)$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\mathcal{B}(5\,;\,0.7)$, confond la probabilité de succès avec celle de l'échec. La proposition B, $\mathcal{B}(3\,;\,0.5)$, utilise le nombre de boules rouges comme nombre d'épreuves. La proposition D, $\mathcal{B}(0.3\,;\,5)$, inverse les paramètres. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.3)$ ».`,
    r`**Étape 1 — Vérifier A.**
Si les quatre conditions sont réunies et si $X$ compte le nombre total de succès parmi les $n$ épreuves, alors $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ : A est vraie.

**Étape 2 — Vérifier B et C.**
La stabilité impose que $p$ soit la même à chaque épreuve : B est vraie. L'indépendance impose que les épreuves soient indépendantes les unes des autres : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : un schéma de Bernoulli exige exactement deux issues par épreuve, le succès et l'échec. Avec trois issues ou plus, on ne peut pas définir une variable « nombre de succès » relevant d'une loi binomiale.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si les quatre conditions sont réunies et si $X$ compte le nombre total de succès, alors $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. », B : « Dans un schéma de Bernoulli, la probabilité $p$ du succès est la même à chaque épreuve. » et C : « Dans un schéma de Bernoulli, les épreuves sont indépendantes les unes des autres. ».`,
    r`**Étape 1 — Identifier la loi.**
Les $5$ tirages avec remise sont indépendants et $p=0.3$ à chaque tirage. Donc $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.3)$.

**Étape 2 — Écrire la probabilité.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$. Pour $k=0$, on obtient $P(X=0)=\binom50\times0.3^0\times0.7^5=0.7^5$.

**Étape 3 — Calculer.**
On trouve $P(X=0)=0.16807$. C'est la probabilité de n'obtenir aucune boule rouge en $5$ tirages, c'est-à-dire d'obtenir $5$ boules blanches.

> **Conclusion.** La valeur est $\boxed{0.16807}$.`,
    r`**Étape 1 — Utiliser l'événement contraire.**
L'événement « obtenir au moins une boule rouge » est le contraire de « n'obtenir aucune boule rouge ». Donc $P(X\ge1)=1-P(X=0)$.

**Étape 2 — Calculer P(X=0).**
Comme $X$ suit $\mathcal{B}(5\,;\,0.3)$, on a $P(X=0)=0.7^5=0.16807$.

**Étape 3 — Conclure.**
On obtient $P(X\ge1)=1-0.16807=0.83193$. Le résultat est compris entre $0$ et $1$, et il est proche de $1$ car la probabilité de succès $0.3$ n'est pas très petite.

> **Conclusion.** La valeur est « 0.83193 ».`,
    r`**Étape 1 — Vérifier les conditions.**
La pièce est équilibrée et les lancers sont indépendants. À chaque lancer, la probabilité d'obtenir Pile vaut $p=0.5$. On répète $n=10$ fois l'épreuve : $X$ suit la loi binomiale $\mathcal{B}(10\,;\,0.5)$.

**Étape 2 — Appliquer la formule de la variance.**
On a $V(X)=np(1-p)$.

**Étape 3 — Calculer.**
On obtient $V(X)=10\times0.5\times0.5=2.5$. La variance est positive, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{2.5}$.`,
    r`**Étape 1 — Identifier la loi.**
Les $10$ lancers d'une pièce équilibrée sont indépendants et la probabilité d'obtenir Pile vaut $p=0.5$ à chaque lancer. Donc $X$ suit la loi binomiale $\mathcal{B}(10\,;\,0.5)$.

**Étape 2 — Calculer la variance.**
On a $V(X)=np(1-p)=10\times0.5\times0.5=2.5$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A attribue à $E(X)$ la valeur $2.5$, alors que $E(X)=10\times0.5=5$. La proposition B donne $V(X)=5$, ce qui est la valeur de $E(X)$ et non de la variance. La proposition C inverse les paramètres. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $X$ suit $\mathcal{B}(10\,;\,0.5)$ et $V(X)=2.5$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Le nombre $n$ d'épreuves doit être fixé à l'avance : A est vraie. Chaque épreuve a exactement deux issues, le succès et l'échec : B est vraie.

**Étape 2 — Vérifier C.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $E(X)=np$ et $V(X)=np(1-p)$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $X$ compte le nombre de succès parmi $n$ épreuves, donc $X$ prend ses valeurs dans $\{0\,;\,1\,;\,\ldots\,;\,n\}$. La valeur $n+1$ est impossible, car elle correspondrait à plus de succès que d'épreuves.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Un schéma de Bernoulli nécessite que le nombre $n$ d'épreuves soit fixé à l'avance. », B : « Dans un schéma de Bernoulli, chaque épreuve a exactement deux issues. » et C : « Si $X$ suit $\mathcal{B}(n\,;\,p)$, alors $E(X)=np$ et $V(X)=np(1-p)$. ».`,
    r`**Étape 1 — Identifier la loi.**
L'urne contient $2$ boules rouges sur $10$, donc $p=\frac{2}{10}=0.2$. Les $4$ tirages avec remise sont indépendants et $p$ est constant : $X$ suit la loi binomiale $\mathcal{B}(4\,;\,0.2)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=1)=\binom41\times0.2^1\times0.8^3=4\times0.2\times0.512$.

**Étape 3 — Calculer.**
On obtient $P(X=1)=0.4096$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.4096}$.`,
    r`**Étape 1 — Utiliser l'événement contraire.**
L'événement « obtenir au moins une boule rouge » est le contraire de « n'obtenir aucune boule rouge ». Donc $P(X\ge1)=1-P(X=0)$.

**Étape 2 — Calculer P(X=0).**
Comme $X$ suit $\mathcal{B}(4\,;\,0.2)$, on a $P(X=0)=0.8^4=0.4096$.

**Étape 3 — Conclure.**
On obtient $P(X\ge1)=1-0.4096=0.5904$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est « 0.5904 ».`,
    r`**Étape 1 — Identifier la loi.**
Le dé est équilibré : la probabilité d'obtenir un nombre pair vaut $p=\frac36=0.5$ à chaque lancer. Les $3$ lancers sont indépendants, donc $X$ suit la loi binomiale $\mathcal{B}(3\,;\,0.5)$.

**Étape 2 — Calculer P(X=2).**
On a $P(X=2)=\binom32\times0.5^2\times0.5^1=3\times0.125=0.375=\frac38$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B donne $\frac14$, qui ne correspond pas au calcul. La proposition C utilise $n=2$ au lieu de $n=3$. La proposition D utilise $p=\frac16$, probabilité d'obtenir un $6$ et non un nombre pair. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $X$ suit $\mathcal{B}(3\,;\,0.5)$ et $P(X=2)=\frac38$ ».`,
    r`**Étape 1 — Vérifier A.**
La stabilité de la probabilité de succès est l'une des quatre conditions d'un schéma de Bernoulli : $p$ est la même à chaque épreuve. A est vraie.

**Étape 2 — Vérifier B et C.**
$X$ compte le nombre de succès parmi $n$ épreuves, donc $X$ prend ses valeurs dans $\{0\,;\,1\,;\,\ldots\,;\,n\}$ : B est vraie. Pour $X\sim\mathcal{B}(n\,;\,p)$, $P(X=0)=\binom n0 p^0(1-p)^n=(1-p)^n$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $np$ est l'espérance $E(X)$ et non $P(X\ge1)$. Par exemple, pour $X\sim\mathcal{B}(5\,;\,0.3)$, on a $np=1.5$ et $P(X\ge1)=1-0.7^5\approx0.832$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour un schéma de Bernoulli, la probabilité $p$ du succès est la même à chaque épreuve. », B : « Si $X$ suit $\mathcal{B}(n\,;\,p)$, alors $X$ prend ses valeurs dans $\{0\,;\,1\,;\,\ldots\,;\,n\}$. » et C : « Si $X$ suit $\mathcal{B}(n\,;\,p)$, alors $P(X=0)=(1-p)^n$. ».`,
    r`**Étape 1 — Identifier la loi.**
Les $5$ tirages avec remise sont indépendants et $p=0.3$ à chaque tirage. Donc $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.3)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=2)=\binom52\times0.3^2\times0.7^3=10\times0.09\times0.343$.

**Étape 3 — Calculer.**
On obtient $P(X=2)=0.3087$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.3087}$.`,
    r`**Étape 1 — Identifier la loi.**
La pièce est équilibrée : $p=0.5$ à chaque lancer. Les $5$ lancers sont indépendants, donc $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.5)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=2)=\binom52\times0.5^2\times0.5^3=10\times0.5^5$.

**Étape 3 — Calculer.**
On obtient $P(X=2)=\frac{10}{32}=0.3125$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.3125}$.`,
    r`**Étape 1 — Identifier la loi.**
Les $5$ tirages avec remise sont indépendants et $p=0.3$ à chaque tirage. Donc $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.3)$.

**Étape 2 — Écrire la probabilité.**
Pour $k=5$, on a $P(X=5)=\binom55\times0.3^5\times0.7^0=0.3^5$.

**Étape 3 — Calculer.**
On obtient $P(X=5)=0.00243$. C'est la probabilité d'obtenir $5$ boules rouges en $5$ tirages, événement rare mais possible.

> **Conclusion.** La valeur est « 0.00243 ».`,
  ],
  "1re-variables-aleatoires-p8-s1": [
    r`**Étape 1 — Compter les boules restantes.**
L'urne contient au départ $3$ boules rouges et $7$ boules blanches, soit $10$ boules. Sachant que la première boule tirée est rouge et n'est pas remise, il reste $2$ boules rouges et $7$ boules blanches, soit $9$ boules.

**Étape 2 — Calculer la probabilité conditionnelle.**
La deuxième boule est tirée au hasard parmi ces $9$ boules : $P_{R_1}(R_2)=\frac29$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $\frac{3}{10}$, est $P(R_1)$ et non $P_{R_1}(R_2)$ : elle oublie que la première boule rouge n'a pas été remise. La proposition C, $\frac13$, ne correspond à aucun quotient correct. La proposition D, $\frac79$, est la probabilité d'obtenir une boule blanche sachant $R_1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac29$ ».`,
    r`**Étape 1 — Compter les boules.**
L'urne contient $3$ boules rouges et $7$ boules blanches, soit $10$ boules au total.

**Étape 2 — Calculer la probabilité.**
Au premier tirage, toutes les boules sont équiprobables : $P(R_1)=\frac{3}{10}=0.3$.

**Étape 3 — Interpréter.**
C'est la probabilité de succès au premier tirage. Elle servira de référence : au deuxième tirage sans remise, la probabilité conditionnelle $P_{R_1}(R_2)=\frac29$ est différente de $0.3$, ce qui montre que la probabilité de succès n'est pas constante.

> **Conclusion.** La valeur est $\boxed{0.3}$.`,
    r`**Étape 1 — Rappeler les conditions.**
Un schéma de Bernoulli exige un nombre $n$ d'épreuves fixé à l'avance, deux issues par épreuve, l'indépendance des épreuves et une probabilité de succès $p$ constante.

**Étape 2 — Identifier ce qui échoue.**
Dans un tirage sans remise, la boule tirée n'est pas remise : la composition de l'urne change, donc la probabilité de succès change à chaque tirage et les tirages ne sont pas indépendants. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse ici : le nombre de tirages est bien fixé à l'avance. La proposition C est fausse : chaque tirage a deux issues, rouge ou blanche. La proposition D est une simple description de l'urne, pas une raison. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que la probabilité de succès change à chaque tirage et les tirages ne sont pas indépendants. ».`,
    r`**Étape 1 — Vérifier A et B.**
Sans remise, la boule tirée n'est pas remise dans l'urne : la composition change, donc la probabilité de succès change à chaque tirage : A est vraie. Le résultat d'un tirage modifie les probabilités du suivant, donc les tirages ne sont pas indépendants : B est vraie.

**Étape 2 — Vérifier C.**
La loi binomiale exige une probabilité de succès constante et des épreuves indépendantes. Ces conditions ne sont pas réunies, donc $X$ ne suit pas une loi binomiale : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : l'urne est justement modifiée par le tirage, puisqu'on ne remet pas la boule. Les tirages ne sont donc pas indépendants.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La probabilité de succès change à chaque tirage. », B : « Les tirages ne sont pas indépendants. » et C : « Le nombre de boules rouges tirées ne suit pas une loi binomiale. ».`,
    r`**Étape 1 — Compter les boules restantes.**
L'urne contient $3$ boules rouges et $7$ boules blanches, soit $10$ boules. La première boule tirée est rouge et n'est pas remise : il reste donc $2$ boules rouges et $7$ boules blanches, soit $9$ boules.

**Étape 2 — Calculer la probabilité conditionnelle.**
La deuxième boule est tirée au hasard parmi ces $9$ boules restantes : $P_{R_1}(R_2)=\frac29$.

**Étape 3 — Comparer avec P(R1).**
On avait $P(R_1)=\frac{3}{10}=0.3$ et $\frac29\approx0.222$. Les deux probabilités sont différentes : la probabilité de succès n'est pas stable, donc la loi binomiale ne s'applique pas.

> **Conclusion.** La valeur est « 2/9 ».`,
    r`**Étape 1 — Compter les issues favorables.**
Obtenir $X=0$ signifie que les $3$ boules tirées sont blanches. L'urne contient $7$ boules blanches : le nombre de tirages favorables est $\binom{7}{3}=35$.

**Étape 2 — Compter toutes les issues.**
Le nombre total de tirages de $3$ boules parmi $10$ est $\binom{10}{3}=120$.

**Étape 3 — Calculer et arrondir.**
En équiprobabilité, $P(X=0)=\frac{35}{120}=\frac{7}{24}\approx0.292$ à $10^{-3}$ près. À comparer avec $0.7^3=0.343$, valeur que donnerait la loi binomiale $\mathcal{B}(3\,;\,0.3)$.

> **Conclusion.** La valeur est $\boxed{0.292}$.`,
    r`**Étape 1 — Appliquer la formule de la loi binomiale.**
Si $X$ suivait $\mathcal{B}(3\,;\,0.3)$, on aurait $P(X=0)=\binom30\times0.3^0\times0.7^3=0.7^3$. C'est la proposition C.

**Étape 2 — Calculer cette valeur.**
On obtient $0.7^3=0.343$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\frac{7}{24}$, est la valeur exacte dans le tirage sans remise, et non celle de la loi binomiale. La proposition B, $0.3^3$, est $P(X=3)$ dans le modèle binomial. La proposition D, $3\times0.7$, est $3(1-p)$ et ne correspond pas à une probabilité. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0.7^3$ ».`,
    r`**Étape 1 — Vérifier A.**
Sans remise, après un premier tirage rouge, il reste $2$ rouges sur $9$ boules : $P_{R_1}(R_2)=\frac29$, alors que $P(R_1)=\frac{3}{10}$. A est vraie.

**Étape 2 — Vérifier B et C.**
La composition de l'urne change à chaque tirage, donc la probabilité de succès n'est pas constante : B est vraie. Le résultat d'un tirage modifie les probabilités du suivant, donc les tirages ne sont pas indépendants : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la loi binomiale exige une probabilité de succès constante et des épreuves indépendantes, ce qui n'est pas le cas ici. Le calcul exact donne $P(X=0)=\frac{7}{24}\approx0.292$ et non $0.7^3=0.343$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour un tirage sans remise, $P_{R_1}(R_2)=\frac29$ alors que $P(R_1)=\frac{3}{10}$. », B : « Dans un tirage sans remise, la probabilité de succès n'est pas constante. » et C : « Dans un tirage sans remise, les tirages ne sont pas indépendants. ».`,
    r`**Étape 1 — Compter les issues favorables.**
Obtenir $X=1$ signifie tirer exactement une boule rouge et deux boules blanches. On choisit la boule rouge parmi $3$ et les deux blanches parmi $7$ : $\binom31\times\binom72=3\times21=63$.

**Étape 2 — Compter toutes les issues.**
Le nombre total de tirages de $3$ boules parmi $10$ est $\binom{10}{3}=120$.

**Étape 3 — Calculer.**
En équiprobabilité, $P(X=1)=\frac{63}{120}=0.525$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.525}$.`,
    r`**Étape 1 — Compter les issues favorables.**
Obtenir $X=2$ signifie tirer exactement deux boules rouges et une boule blanche. On choisit les deux rouges parmi $3$ et la blanche parmi $7$ : $\binom32\times\binom71=3\times7=21$.

**Étape 2 — Compter toutes les issues.**
Le nombre total de tirages de $3$ boules parmi $10$ est $\binom{10}{3}=120$.

**Étape 3 — Simplifier.**
On obtient $P(X=2)=\frac{21}{120}=\frac{7}{40}=0.175$. La fraction est irréductible car $7$ est premier et ne divise pas $40$.

> **Conclusion.** La valeur est « 7/40 » (soit $0.175$).`,
    r`**Étape 1 — Calculer la loi de X.**
Sans remise, on a $P(X=0)=\frac{7}{24}$, $P(X=1)=\frac{63}{120}=\frac{21}{40}$, $P(X=2)=\frac{7}{40}$ et $P(X=3)=\frac{1}{120}$.

**Étape 2 — Calculer l'espérance.**
On a $E(X)=0\times\frac{7}{24}+1\times\frac{21}{40}+2\times\frac{7}{40}+3\times\frac{1}{120}=\frac{63+42+3}{120}=\frac{108}{120}=0.9$.

**Étape 3 — Interpréter.**
On retrouve $E(X)=3\times0.3=0.9$ : la linéarité de l'espérance ne demande pas l'indépendance. Cela ne rend pas la loi binomiale valable pour autant.

> **Conclusion.** La valeur est $\boxed{0.9}$.`,
    r`**Étape 1 — Compter les issues favorables.**
Obtenir $X=0$ signifie que les $3$ boules tirées sont blanches. L'urne contient $7$ boules blanches : le nombre de tirages favorables est $\binom{7}{3}=35$.

**Étape 2 — Calculer la probabilité.**
Le nombre total de tirages de $3$ boules parmi $10$ est $\binom{10}{3}=120$, donc $P(X=0)=\frac{35}{120}=\frac{7}{24}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $0.343$, est $0.7^3$, valeur donnée par la loi binomiale $\mathcal{B}(3\,;\,0.3)$ qui ne s'applique pas. La proposition B, $\frac13$, ne correspond à aucun quotient correct. La proposition C, $\frac{7}{10}$, est la proportion de boules blanches dans l'urne. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{7}{24}$ ».`,
    r`**Étape 1 — Vérifier A.**
La linéarité de l'espérance ne demande pas l'indépendance : $E(X)=3\times0.3=0.9$ reste vrai pour le tirage sans remise. A est vraie.

**Étape 2 — Vérifier B et C.**
Le calcul exact de la loi donne $E(X)=0.9$, mais $P(X=0)=\frac{7}{24}\approx0.292$ diffère de $0.7^3=0.343$ : l'égalité $E(X)=np$ ne prouve pas que la loi est binomiale. B est vraie. Les deux valeurs de $P(X=0)$ diffèrent, ce qui confirme que la loi binomiale ne s'applique pas : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la probabilité de succès change à chaque tirage et les tirages ne sont pas indépendants, donc $X$ ne suit pas $\mathcal{B}(3\,;\,0.3)$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Dans un tirage sans remise de $3$ boules, $E(X)=3\times0.3=0.9$ reste vrai par linéarité de l'espérance. », B : « Le fait que $E(X)=np$ reste vrai ne prouve pas que $X$ suit une loi binomiale. » et C : « Pour un tirage sans remise, $P(X=0)=\frac{7}{24}$ alors que $0.7^3=0.343$. ».`,
    r`**Étape 1 — Utiliser l'événement contraire.**
L'événement « obtenir au moins une boule rouge » est le contraire de « n'obtenir aucune boule rouge ». Donc $P(X\ge1)=1-P(X=0)$.

**Étape 2 — Calculer P(X=0).**
Sans remise, on a $P(X=0)=\frac{\binom73}{\binom{10}3}=\frac{35}{120}=\frac{7}{24}$.

**Étape 3 — Calculer et arrondir.**
On obtient $P(X\ge1)=1-\frac{7}{24}=\frac{17}{24}\approx0.708$ à $10^{-3}$ près. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.708}$.`,
    r`**Étape 1 — Repérer les chemins favorables.**
La deuxième boule est rouge dans deux cas incompatibles : $R_1\cap R_2$ ou $B_1\cap R_2$.

**Étape 2 — Calculer chaque chemin.**
On a $P(R_1\cap R_2)=\frac{3}{10}\times\frac29=\frac{6}{90}$ et $P(B_1\cap R_2)=\frac{7}{10}\times\frac39=\frac{21}{90}$.

**Étape 3 — Additionner.**
Donc $P(R_2)=\frac{6}{90}+\frac{21}{90}=\frac{27}{90}=\frac{3}{10}=0.3$. On retrouve $P(R_2)=P(R_1)$ : c'est la symétrie des tirages sans remise.

> **Conclusion.** La valeur est « 0.3 » (soit $\frac{3}{10}$).`,
    r`**Étape 1 — Compter les boules restantes.**
L'urne contient $3$ boules rouges et $7$ boules blanches, soit $10$ boules. Sachant que les deux premières boules tirées sont rouges et ne sont pas remises, il reste $1$ boule rouge et $7$ boules blanches, soit $8$ boules.

**Étape 2 — Calculer la probabilité conditionnelle.**
La troisième boule est tirée au hasard parmi ces $8$ boules : $P_{R_1\cap R_2}(R_3)=\frac18$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\frac{3}{10}$, est $P(R_1)$ et oublie les deux tirages précédents. La proposition C, $\frac29$, est $P_{R_1}(R_2)$. La proposition D, $\frac13$, ne correspond à aucun quotient correct. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac18$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Sans remise, la composition de l'urne change à chaque tirage, donc la probabilité de succès change : A est vraie. Le résultat d'un tirage modifie les probabilités du suivant, donc les tirages ne sont pas indépendants : B est vraie.

**Étape 2 — Vérifier C.**
La linéarité de l'espérance s'applique à toute somme de variables aléatoires, sans hypothèse d'indépendance : on peut écrire $E(X)=np$ même sans indépendance. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : dans le tirage sans remise de l'urne à $3$ rouges et $7$ blanches, $E(X)=3\times0.3=0.9$ alors que $X$ ne suit pas la loi binomiale $\mathcal{B}(3\,;\,0.3)$, car $P(X=0)=\frac{7}{24}\neq0.7^3$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Dans un tirage sans remise, la probabilité de succès change à chaque tirage. », B : « Dans un tirage sans remise, les tirages ne sont pas indépendants. » et C : « La linéarité de l'espérance permet d'écrire $E(X)=np$ même sans indépendance. ».`,
    r`**Étape 1 — Compter les issues favorables.**
Obtenir $X=3$ signifie que les $3$ boules tirées sont rouges. L'urne contient $3$ boules rouges : il n'y a qu'un seul tirage favorable, $\binom33=1$.

**Étape 2 — Compter toutes les issues.**
Le nombre total de tirages de $3$ boules parmi $10$ est $\binom{10}{3}=120$.

**Étape 3 — Calculer et arrondir.**
On obtient $P(X=3)=\frac{1}{120}\approx0.0083$ à $10^{-4}$ près. À comparer avec $0.3^3=0.027$, valeur que donnerait la loi binomiale $\mathcal{B}(3\,;\,0.3)$.

> **Conclusion.** La valeur est $\boxed{0.0083}$.`,
    r`**Étape 1 — Compter les issues favorables.**
L'urne contient $4$ boules rouges et $6$ boules blanches, soit $10$ boules. Obtenir $X=0$ signifie tirer $3$ boules blanches : il y a $\binom63=20$ tirages favorables.

**Étape 2 — Compter toutes les issues.**
Le nombre total de tirages de $3$ boules parmi $10$ est $\binom{10}{3}=120$.

**Étape 3 — Calculer et arrondir.**
On obtient $P(X=0)=\frac{20}{120}=\frac16\approx0.167$ à $10^{-3}$ près. À comparer avec $0.6^3=0.216$, valeur que donnerait la loi binomiale $\mathcal{B}(3\,;\,0.4)$.

> **Conclusion.** La valeur est $\boxed{0.167}$.`,
    r`**Étape 1 — Compter les issues favorables.**
Obtenir $X=1$ signifie tirer exactement une boule rouge et deux boules blanches. On choisit la boule rouge parmi $3$ et les deux blanches parmi $7$ : $\binom31\times\binom72=3\times21=63$.

**Étape 2 — Compter toutes les issues.**
Le nombre total de tirages de $3$ boules parmi $10$ est $\binom{10}{3}=120$.

**Étape 3 — Simplifier.**
On obtient $P(X=1)=\frac{63}{120}=\frac{21}{40}=0.525$. La fraction est irréductible car $21$ et $40$ n'ont pas de diviseur commun autre que $1$.

> **Conclusion.** La valeur est « 21/40 » (soit $0.525$).`,
  ],
  "1re-variables-aleatoires-p8-s2": [
    r`**Étape 1 — Rappeler la première condition.**
Un schéma de Bernoulli exige qu'une même épreuve soit répétée un nombre $n$ de fois fixé à l'avance.

**Étape 2 — Analyser la situation.**
Ici, on s'arrête dès que Pile apparaît : le nombre de lancers dépend du hasard et n'est pas fixé à l'avance. La variable $X$ compte des essais et non des succès dans un nombre fixé d'épreuves. Ce n'est donc pas une loi binomiale. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B oublie la condition sur le nombre d'épreuves. La proposition C est fausse : le fait que la pièce soit équilibrée ne fixe pas le nombre de lancers. La proposition D est fausse : la probabilité d'obtenir Pile reste égale à $\frac12$ à chaque lancer. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Non, car le nombre de lancers n'est pas fixé à l'avance. ».`,
    r`**Étape 1 — Traduire l'événement.**
$X=1$ signifie que l'on obtient Pile dès le premier lancer.

**Étape 2 — Calculer la probabilité.**
La pièce est équilibrée : la probabilité d'obtenir Pile au premier lancer vaut $P(X=1)=\frac12=0.5$.

**Étape 3 — Interpréter.**
La variable $X$ compte le nombre de lancers nécessaires pour obtenir le premier Pile. Elle peut prendre les valeurs $1$, $2$, $3$, ... sans borne fixe : ce n'est pas une loi binomiale, mais le calcul de $P(X=1)$ reste immédiat.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la condition de stabilité.**
Dans un schéma de Bernoulli, la probabilité $p$ du succès est la même à chaque épreuve.

**Étape 2 — Analyser la situation.**
Ici, la probabilité d'atteindre la cible vaut $0.8$, puis $0.6$, puis $0.4$ : elle change à chaque tir. La condition de stabilité n'est pas respectée, donc $X$ ne suit pas une loi binomiale. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse car $p$ n'est pas constant. Les propositions C et D choisissent une valeur particulière de $p$, comme si la probabilité était constante, ce qui est faux. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $X$ ne suit pas une loi binomiale car la probabilité de succès varie d'un tir à l'autre ».`,
    r`**Étape 1 — Vérifier A.**
« On lance une pièce jusqu'à obtenir Pile pour la première fois » : le nombre de lancers n'est pas fixé à l'avance, donc ce n'est pas un schéma de Bernoulli. A est vraie.

**Étape 2 — Vérifier B et C.**
Un tireur dont la précision diminue à chaque essai a une probabilité de succès qui varie : la condition de stabilité échoue. B est vraie. Un tirage sans remise modifie la composition de l'urne : les tirages ne sont pas indépendants et $p$ change. C est vraie.

**Étape 3 — Éliminer D.**
« On lance $5$ fois un dé équilibré et on compte les $6$ » vérifie les quatre conditions : $n=5$ fixé, deux issues (obtenir $6$ ou non), lancers indépendants et $p=\frac16$ constant. C'est un schéma de Bernoulli. D ne convient pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On lance une pièce jusqu'à obtenir Pile pour la première fois. », B : « Un tireur dont la précision diminue à chaque essai tire $3$ fois. » et C : « On tire $3$ boules sans remise dans une urne. ».`,
    r`**Étape 1 — Traduire l'événement.**
Obtenir Pile au deuxième lancer exactement signifie obtenir Face au premier lancer, puis Pile au deuxième.

**Étape 2 — Calculer la probabilité.**
La pièce est équilibrée et les lancers sont indépendants : $P(\text{Face puis Pile})=\frac12\times\frac12=\frac14$.

**Étape 3 — Interpréter.**
On obtient $0.25$. La variable $X$ compte le nombre de lancers nécessaires : $P(X=2)=\frac14$. Le nombre de lancers n'étant pas fixé à l'avance, $X$ ne suit pas une loi binomiale.

> **Conclusion.** La valeur est « 0.25 » (soit $\frac14$).`,
    r`**Étape 1 — Traduire l'événement.**
Obtenir un $6$ au troisième lancer exactement signifie ne pas obtenir $6$ aux deux premiers lancers, puis obtenir $6$ au troisième.

**Étape 2 — Calculer la probabilité.**
À chaque lancer, la probabilité d'obtenir $6$ vaut $\frac16$ et celle de ne pas l'obtenir vaut $\frac56$. Les lancers sont indépendants : $P(X=3)=\left(\frac56\right)^2\times\frac16=\frac{25}{216}$.

**Étape 3 — Arrondir.**
On obtient $\frac{25}{216}\approx0.116$ à $10^{-3}$ près. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.116}$.`,
    r`**Étape 1 — Interpréter la précision de l'énoncé.**
La production est « très importante » et le prélèvement est « assimilé à un tirage avec remise » : les quatre conditions sont considérées comme satisfaites. On répète $n=50$ fois le prélèvement d'une pièce, avec deux issues (défectueuse ou non) et une probabilité $p=0.02$ constante.

**Étape 2 — Conclure.**
$X$ compte le nombre de pièces défectueuses : $X$ suit la loi binomiale $\mathcal{B}(50\,;\,0.02)$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : la précision de l'énoncé permet justement de modéliser. La proposition B inverse les paramètres. La proposition D utilise $0.98$, probabilité de pièce non défectueuse. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $X$ suit la loi binomiale $\mathcal{B}(50\,;\,0.02)$ ».`,
    r`**Étape 1 — Vérifier A.**
Si le nombre d'épreuves n'est pas fixé à l'avance, la première condition d'un schéma de Bernoulli n'est pas respectée : la loi binomiale ne s'applique pas. A est vraie.

**Étape 2 — Vérifier B et C.**
Si la probabilité de succès varie d'une épreuve à l'autre, la condition de stabilité échoue : B est vraie. Si les épreuves ne sont pas indépendantes, la condition d'indépendance échoue : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : quand l'énoncé précise qu'un prélèvement est assimilé à un tirage avec remise, les quatre conditions sont considérées comme satisfaites et on modélise par une loi binomiale.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si le nombre d'épreuves n'est pas fixé à l'avance, la loi binomiale ne s'applique pas. », B : « Si la probabilité de succès varie d'une épreuve à l'autre, la loi binomiale de paramètre $p$ constant ne s'applique pas. » et C : « Si les épreuves ne sont pas indépendantes, la loi binomiale ne s'applique pas. ».`,
    r`**Étape 1 — Vérifier les conditions.**
Les tirs sont indépendants et la probabilité d'atteindre la cible vaut $p=0.8$ à chaque tir. On répète $n=3$ fois l'épreuve : $X$ suit la loi binomiale $\mathcal{B}(3\,;\,0.8)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=2)=\binom32\times0.8^2\times0.2^1=3\times0.64\times0.2$.

**Étape 3 — Calculer.**
On obtient $P(X=2)=0.384$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.384}$.`,
    r`**Étape 1 — Utiliser l'événement contraire.**
L'événement « atteindre la cible au moins une fois » est le contraire de « manquer la cible à chaque tir ». Donc $P(X\ge1)=1-P(X=0)$.

**Étape 2 — Calculer P(X=0).**
Comme $X$ suit $\mathcal{B}(3\,;\,0.8)$, on a $P(X=0)=0.2^3=0.008$.

**Étape 3 — Conclure.**
On obtient $P(X\ge1)=1-0.008=0.992$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est « 0.992 ».`,
    r`**Étape 1 — Traduire l'événement.**
$X>3$ signifie que les trois premiers lancers n'ont pas donné Pile : on a donc obtenu Face aux trois premiers lancers.

**Étape 2 — Calculer la probabilité.**
La pièce est équilibrée et les lancers sont indépendants : $P(X>3)=\left(\frac12\right)^3=\frac18$.

**Étape 3 — Calculer.**
On obtient $\frac18=0.125$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.125}$.`,
    r`**Étape 1 — Rappeler la condition d'indépendance.**
Un schéma de Bernoulli exige que les résultats des épreuves soient indépendants les uns des autres.

**Étape 2 — Analyser la situation.**
Le phénomène est contagieux : si une personne est malade, la probabilité que son voisin le soit augmente. Les réponses des $5$ personnes ne sont donc pas indépendantes, et la loi binomiale ne s'applique pas. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
Les propositions A, B et C supposent toutes une loi binomiale, avec un paramètre $p$ constant ou une valeur particulière, ce qui est faux ici. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « On ne peut pas modéliser $X$ par une loi binomiale car les réponses ne sont pas indépendantes ».`,
    r`**Étape 1 — Vérifier A.**
« On lance une pièce jusqu'à obtenir Pile » : le nombre d'essais n'est pas fixé à l'avance, donc ce n'est pas un schéma de Bernoulli. A est vraie.

**Étape 2 — Vérifier B et C.**
Si la probabilité de succès varie d'une épreuve à l'autre, la loi binomiale ne s'applique pas, mais on peut parfois utiliser un arbre pondéré avec des poids conditionnels différents : B est vraie. Sans indépendance, un calcul direct par arbre ou dénombrement reste possible : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la loi binomiale exige que $p$ soit constant. Si $p$ varie d'une épreuve à l'autre, la condition de stabilité échoue.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'expérience « on lance une pièce jusqu'à obtenir Pile » ne relève pas d'un schéma de Bernoulli car le nombre d'essais n'est pas fixé. », B : « Si la probabilité de succès varie d'une épreuve à l'autre, on peut parfois utiliser un arbre pondéré à la place de la loi binomiale. » et C : « Si les épreuves ne sont pas indépendantes, un calcul direct par arbre ou dénombrement reste possible. ».`,
    r`**Étape 1 — Analyser les données.**
Les tirs sont indépendants, mais la probabilité d'atteindre la cible change à chaque tir : $0.8$, puis $0.6$, puis $0.4$. La loi binomiale ne s'applique pas, mais on peut multiplier les probabilités le long de l'arbre.

**Étape 2 — Écrire le produit.**
La probabilité d'atteindre la cible à chaque tir est $0.8\times0.6\times0.4$.

**Étape 3 — Calculer.**
On a $0.8\times0.6=0.48$, puis $0.48\times0.4=0.192$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.192}$.`,
    r`**Étape 1 — Traduire l'événement.**
Obtenir un $6$ au deuxième lancer exactement signifie ne pas obtenir $6$ au premier lancer, puis obtenir $6$ au deuxième.

**Étape 2 — Calculer la probabilité.**
À chaque lancer, la probabilité d'obtenir $6$ vaut $\frac16$ et celle de ne pas l'obtenir vaut $\frac56$. Les lancers sont indépendants : $P(X=2)=\frac56\times\frac16=\frac{5}{36}$.

**Étape 3 — Interpréter.**
La fraction $\frac{5}{36}$ est irréductible. Le nombre de lancers n'étant pas fixé à l'avance, $X$ ne suit pas une loi binomiale.

> **Conclusion.** La valeur est « 5/36 ».`,
    r`**Étape 1 — Traduire l'événement.**
$X=2$ signifie que l'on obtient Face au premier lancer, puis Pile au deuxième lancer.

**Étape 2 — Calculer la probabilité.**
La pièce est équilibrée et les lancers sont indépendants : $P(X=2)=\frac12\times\frac12=\frac14$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $\frac12$, est $P(X=1)$. La proposition C, $\frac34$, est la probabilité d'obtenir Pile en au plus deux lancers. La proposition D, $\frac18$, est $P(X=3)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac14$ ».`,
    r`**Étape 1 — Vérifier A.**
Quand l'énoncé précise qu'un prélèvement dans une production très importante est assimilé à un tirage avec remise, les quatre conditions sont considérées comme satisfaites : on modélise par une loi binomiale. A est vraie.

**Étape 2 — Vérifier B et C.**
Sans cette précision, il ne faut pas inventer l'indépendance des prélèvements : B est vraie. Il faut toujours définir $X$ précisément, par exemple « soit $X$ le nombre de succès parmi les $n$ épreuves » : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la loi binomiale exige que le nombre d'épreuves $n$ soit fixé à l'avance. Sinon, la variable ne compte pas des succès dans un nombre fixé d'épreuves.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si l'énoncé précise qu'un prélèvement est assimilé à un tirage avec remise, on modélise par une loi binomiale. », B : « Sans la précision d'un tirage avec remise, il ne faut pas inventer l'indépendance des prélèvements. » et C : « Il faut toujours définir $X$ comme le nombre de succès parmi les $n$ épreuves. ».`,
    r`**Étape 1 — Repérer les chemins favorables.**
Les tirs sont indépendants mais les probabilités varient : $0.8$, $0.6$, $0.4$ pour atteindre la cible, donc $0.2$, $0.4$, $0.6$ pour la manquer. Atteindre la cible exactement une fois correspond à trois chemins incompatibles.

**Étape 2 — Calculer chaque chemin.**
Premier tir seul : $0.8\times0.4\times0.6=0.192$. Deuxième tir seul : $0.2\times0.6\times0.6=0.072$. Troisième tir seul : $0.2\times0.4\times0.4=0.032$.

**Étape 3 — Additionner.**
On obtient $0.192+0.072+0.032=0.296$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.296}$.`,
    r`**Étape 1 — Utiliser l'événement contraire.**
Obtenir un $6$ au plus tard au troisième lancer est le contraire de ne pas obtenir $6$ aux trois premiers lancers. Donc $P(X\le3)=1-P(X>3)$.

**Étape 2 — Calculer P(X>3).**
Ne pas obtenir $6$ à un lancer a pour probabilité $\frac56$. Les lancers sont indépendants : $P(X>3)=\left(\frac56\right)^3=\frac{125}{216}$.

**Étape 3 — Calculer et arrondir.**
On obtient $P(X\le3)=1-\frac{125}{216}=\frac{91}{216}\approx0.421$ à $10^{-3}$ près.

> **Conclusion.** La valeur est $\boxed{0.421}$.`,
    r`**Étape 1 — Rappeler la condition d'indépendance.**
Un schéma de Bernoulli exige que les épreuves soient indépendantes les unes des autres.

**Étape 2 — Analyser la situation.**
Le phénomène est contagieux : si une personne est malade, la probabilité que son voisin le soit augmente. Les réponses des $5$ personnes d'un même foyer ne sont donc pas indépendantes.

**Étape 3 — Conclure.**
La condition d'indépendance n'est pas respectée : on ne peut pas modéliser le nombre de personnes malades par une loi binomiale. La réponse est donc « non ».

> **Conclusion.** La réponse est « non ».`,
  ],
  "1re-variables-aleatoires-p8-s3": [
    r`**Étape 1 — Rappeler le mémo de rédaction.**
Le mémo comporte trois phrases : « On répète $n$ fois une épreuve à deux issues (succès : …, de probabilité $p$). », « Ces épreuves sont identiques et indépendantes. » et « $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. ».

**Étape 2 — Identifier la phrase de conclusion.**
La phrase qui introduit la conclusion est la troisième : $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est la première phrase, qui décrit l'épreuve répétée. La proposition C est la deuxième phrase, qui justifie l'indépendance et l'identité des épreuves. La proposition D est un élément de la première phrase, pas la conclusion. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. ».`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $8$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.25$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(8\,;\,0.25)$.

**Étape 2 — Appliquer la formule de l'espérance.**
On a $E(X)=np$.

**Étape 3 — Calculer.**
On obtient $E(X)=8\times0.25=2$. Le résultat est cohérent avec $n=8$ épreuves de probabilité de succès $0.25$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Relire la phrase du mémo.**
La première phrase est : « On répète $n$ fois une épreuve à deux issues (succès : …, de probabilité $p$). ».

**Étape 2 — Identifier le rôle de n.**
Dans cette phrase, $n$ est le nombre de répétitions de l'épreuve, c'est-à-dire le nombre d'épreuves. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, la probabilité de succès, correspond à $p$ et non à $n$. La proposition C, le nombre de succès, est la valeur prise par la variable $X$. La proposition D, le nombre d'issues, vaut $2$ dans un schéma de Bernoulli. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « le nombre d'épreuves ».`,
    r`**Étape 1 — Vérifier A.**
La première phrase du mémo est « On répète $n$ fois une épreuve à deux issues (succès : …, de probabilité $p$). » : A est vraie.

**Étape 2 — Vérifier B et C.**
La deuxième phrase est « Ces épreuves sont identiques et indépendantes. » : B est vraie. La troisième phrase est « $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. » : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : l'espérance $E(X)=np$ ne permet pas de conclure que $X$ suit une loi binomiale. Par exemple, dans un tirage sans remise, $E(X)=np$ reste vrai alors que la loi n'est pas binomiale.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On répète $n$ fois une épreuve à deux issues (succès : …, de probabilité $p$). », B : « Ces épreuves sont identiques et indépendantes. » et C : « $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. ».`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $10$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.3$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(10\,;\,0.3)$.

**Étape 2 — Appliquer la formule de l'espérance.**
On a $E(X)=np$.

**Étape 3 — Calculer.**
On obtient $E(X)=10\times0.3=3$. L'espérance n'est pas nécessairement une valeur prise par $X$, mais elle vaut ici $3$.

> **Conclusion.** La valeur est « 3 ».`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $6$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.5$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(6\,;\,0.5)$.

**Étape 2 — Appliquer la formule de la variance.**
On a $V(X)=np(1-p)$.

**Étape 3 — Calculer.**
On obtient $V(X)=6\times0.5\times0.5=1.5$. La variance est positive, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{1.5}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On répète $n=12$ fois une épreuve à deux issues, de façon identique et indépendante, avec une probabilité de succès $p=0.25$. Donc $X$ suit la loi binomiale $\mathcal{B}(12\,;\,0.25)$. C'est la proposition C.

**Étape 2 — Vérifier l'espérance.**
On peut contrôler : $E(X)=12\times0.25=3$, ce qui est cohérent avec $12$ épreuves de probabilité de succès $0.25$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\mathcal{B}(12\,;\,0.75)$, confond $p$ avec $1-p$. La proposition B, $\mathcal{B}(0.25\,;\,12)$, inverse les paramètres. La proposition D, $\mathcal{B}(4\,;\,0.25)$, utilise $4$ comme nombre d'épreuves, ce qui est faux. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $X$ suit $\mathcal{B}(12\,;\,0.25)$ ».`,
    r`**Étape 1 — Vérifier A.**
La première phrase du mémo précise le succès et sa probabilité $p$ : il faut donc identifier ce qu'est le succès et donner $p$. A est vraie.

**Étape 2 — Vérifier B et C.**
La deuxième phrase affirme que les épreuves sont identiques et indépendantes : il faut donc vérifier ces deux points. B est vraie. La troisième phrase définit $X$ comme le nombre de succès : il faut toujours définir $X$. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : sans définition de $X$, on ne sait pas quelle variable suit la loi binomiale. Connaître $n$ et $p$ ne suffit pas, il faut préciser ce que $X$ compte.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Dans la rédaction, il faut préciser ce qu'est le succès et sa probabilité $p$. », B : « Dans la rédaction, il faut vérifier que les épreuves sont identiques et indépendantes. » et C : « Dans la rédaction, il faut définir $X$ comme le nombre de succès. ».`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $5$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.4$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.4)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=0)=\binom50\times0.4^0\times0.6^5=0.6^5$.

**Étape 3 — Calculer.**
On obtient $P(X=0)=0.07776$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.07776}$.`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $4$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.5$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(4\,;\,0.5)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=2)=\binom42\times0.5^2\times0.5^2=6\times0.5^4$.

**Étape 3 — Calculer.**
On obtient $P(X=2)=\frac{6}{16}=\frac38=0.375$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est « 0.375 » (soit $\frac38$).`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $5$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.4$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.4)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=1)=\binom51\times0.4^1\times0.6^4=5\times0.4\times0.1296$.

**Étape 3 — Calculer.**
On obtient $P(X=1)=0.2592$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.2592}$.`,
    r`**Étape 1 — Identifier la loi.**
On répète $6$ fois une épreuve à deux issues de probabilité de succès $p=0.5$, de façon identique et indépendante. Donc $X$ suit la loi binomiale $\mathcal{B}(6\,;\,0.5)$.

**Étape 2 — Calculer P(X=3).**
On a $P(X=3)=\binom63\times0.5^3\times0.5^3=20\times0.5^6=\frac{20}{64}=\frac{5}{16}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\frac18$, correspondrait à $\frac{8}{64}$. La proposition B, $\frac14$, correspondrait à $\frac{16}{64}$. La proposition C, $\frac{5}{32}$, correspondrait à $\frac{10}{64}$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{5}{16}$ ».`,
    r`**Étape 1 — Vérifier A.**
La première phrase du mémo décrit la répétition de $n$ épreuves à deux issues : A est vraie.

**Étape 2 — Vérifier B et C.**
La deuxième phrase affirme que les épreuves sont identiques et indépendantes : B est vraie. La troisième phrase conclut que $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : le mémo est justement la rédaction qui vérifie les quatre conditions (répétition, deux issues, indépendance, stabilité de $p$). Il ne dispense pas de les contrôler.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La première phrase du mémo décrit la répétition de $n$ épreuves à deux issues. », B : « La deuxième phrase du mémo affirme que les épreuves sont identiques et indépendantes. » et C : « La troisième phrase du mémo conclut que $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. ».`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $4$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.25$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(4\,;\,0.25)$.

**Étape 2 — Utiliser l'événement contraire.**
On a $P(X\ge1)=1-P(X=0)=1-0.75^4$.

**Étape 3 — Calculer.**
On obtient $0.75^4=0.31640625$, puis $P(X\ge1)=1-0.31640625=0.68359375$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.68359375}$.`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $3$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.2$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(3\,;\,0.2)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=1)=\binom31\times0.2^1\times0.8^2=3\times0.2\times0.64$.

**Étape 3 — Calculer.**
On obtient $P(X=1)=0.384$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est « 0.384 ».`,
    r`**Étape 1 — Identifier la loi.**
On répète $10$ fois une épreuve à deux issues de probabilité de succès $p=0.1$, de façon identique et indépendante. Donc $X$ suit la loi binomiale $\mathcal{B}(10\,;\,0.1)$.

**Étape 2 — Calculer P(X=0).**
On a $P(X=0)=\binom{10}0\times0.1^0\times0.9^{10}=0.9^{10}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $0.1^{10}$, est $P(X=10)$. La proposition C, $10\times0.9$, est $n(1-p)$ et non une probabilité. La proposition D, $1-0.9^{10}$, est $P(X\ge1)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0.9^{10}$ ».`,
    r`**Étape 1 — Vérifier A.**
Dans le mémo, $n$ est le nombre d'épreuves répétées et $p$ la probabilité de succès à une épreuve : A est vraie.

**Étape 2 — Vérifier B et C.**
$X$ compte le nombre de succès parmi les $n$ épreuves : B est vraie. La conclusion du mémo est que $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $p$ désigne la probabilité de succès à une épreuve, et non le nombre de succès. Le nombre de succès est la valeur prise par $X$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Dans le mémo, $n$ est le nombre d'épreuves et $p$ la probabilité de succès à une épreuve. », B : « Dans le mémo, $X$ compte le nombre de succès parmi les $n$ épreuves. » et C : « La conclusion du mémo est que $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. ».`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $5$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.2$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0.2)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=2)=\binom52\times0.2^2\times0.8^3=10\times0.04\times0.512$.

**Étape 3 — Calculer.**
On obtient $P(X=2)=0.2048$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.2048}$.`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $4$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.3$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(4\,;\,0.3)$.

**Étape 2 — Écrire la probabilité.**
On a $P(X=3)=\binom43\times0.3^3\times0.7^1=4\times0.027\times0.7$.

**Étape 3 — Calculer.**
On obtient $P(X=3)=0.0756$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.0756}$.`,
    r`**Étape 1 — Rédiger le mémo.**
On répète $6$ fois une épreuve à deux issues (succès : …, de probabilité $p=0.5$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(6\,;\,0.5)$.

**Étape 2 — Utiliser l'événement contraire.**
On a $P(X\ge1)=1-P(X=0)=1-0.5^6$.

**Étape 3 — Calculer.**
On obtient $P(X\ge1)=1-\frac{1}{64}=\frac{63}{64}=0.984375$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est « 0.984375 » (soit $\frac{63}{64}$).`,
  ],
  "tle-probabilites-p4-s0": [
    r`**Étape 1 — Rappeler la définition.**
Une épreuve aléatoire est une épreuve de Bernoulli lorsqu'elle n'a que deux issues possibles : le succès $S$, de probabilité $p\in[0\,;\,1]$, et l'échec, de probabilité $1-p$.

**Étape 2 — Identifier la proposition correcte.**
La caractéristique essentielle est l'existence d'exactement deux issues : la proposition A est la bonne.

**Étape 3 — Éliminer les distracteurs.**
B est faux puisqu'une épreuve de Bernoulli n'a que deux issues. C est faux : le paramètre $p$ peut être n'importe quel réel de $[0\,;\,1]$, pas seulement $\frac12$. D est faux : l'échec est une issue possible dès que $p<1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « possède exactement deux issues possibles. ».`,
    r`**Étape 1 — Utiliser les deux issues.**
Dans une épreuve de Bernoulli de paramètre $p$, les deux issues, succès et échec, sont disjointes et forment tout l'univers. La somme de leurs probabilités vaut donc $1$.

**Étape 2 — Calculer.**
La probabilité de l'échec est $1-p$. Ici $p=0{,}3$, donc la probabilité d'échec vaut $1-0{,}3=0{,}7$.

**Étape 3 — Vérifier.**
On a bien $0{,}3+0{,}7=1$, et les deux probabilités sont comprises entre $0$ et $1$ : le résultat est cohérent.

> **Conclusion.** La probabilité de l'échec vaut $\boxed{0.7}$.`,
    r`**Étape 1 — Identifier les deux issues.**
L'épreuve admet deux issues : le succès, de probabilité $p$, et l'échec, de probabilité $q$. Ces deux issues sont disjointes et exhaustives.

**Étape 2 — Écrire la relation.**
La somme des probabilités des deux issues vaut $1$, donc $p+q=1$, ce qui donne $q=1-p$.

**Étape 3 — Conclure.**
La probabilité de l'échec vaut bien $1-p$ : la réponse est « oui ». Par exemple, si $p=0{,}3$, alors la probabilité de l'échec vaut $0{,}7$.

> **Conclusion.** La probabilité de l'échec vaut $1-p$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Par définition, une épreuve de Bernoulli possède exactement deux issues, le succès et l'échec : A est vraie. Le paramètre $p$ est par définition la probabilité du succès : B est vraie.

**Étape 2 — Justifier C.**
Les deux issues sont disjointes et exhaustives, donc la somme de leurs probabilités vaut $1$. La probabilité de l'échec vaut donc $1-p$ : C est vraie.

**Étape 3 — Réfuter D.**
D affirme que la probabilité de l'échec vaut $p$, ce qui n'est vrai que si $p=1-p$, c'est-à-dire $p=\frac12$. En général, c'est faux. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'épreuve possède exactement deux issues. », B : « La probabilité du succès vaut $p$. » et C : « La probabilité de l'échec vaut $1-p$. ».`,
    r`**Étape 1 — Rappeler la formule de l'échec.**
Dans une épreuve de Bernoulli de paramètre $p$, la probabilité du succès vaut $p$ et celle de l'échec vaut $1-p$.

**Étape 2 — Calculer.**
Ici $p=0{,}75$, donc la probabilité de l'échec vaut $1-0{,}75=0{,}25$.

**Étape 3 — Contrôler.**
$0{,}75+0{,}25=1$ : la somme des probabilités des deux issues vaut bien $1$. De plus $0{,}25\in[0\,;\,1]$, c'est donc une probabilité valide.

> **Conclusion.** La probabilité de l'échec vaut $\boxed{0.25}$.`,
    r`**Étape 1 — Identifier les deux issues.**
En lançant un dé équilibré et en regardant si l'on obtient un $6$, les deux issues sont « obtenir un 6 » (succès) et « ne pas obtenir un 6 » (échec). C'est donc bien une épreuve de Bernoulli.

**Étape 2 — Calculer $p$.**
Le dé est équilibré : les $6$ faces sont équiprobables et une seule porte le numéro $6$. Donc $p=\frac16$.

**Étape 3 — Éliminer les distracteurs.**
$\frac56$ est la probabilité de l'échec, $6$ n'est pas une probabilité, $\frac12$ correspondrait à une pièce équilibrée. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $p=\frac16$ ».`,
    r`**Étape 1 — Compter les issues favorables et possibles.**
L'urne contient $3+7=10$ boules indiscernables au toucher. Il y a $3$ boules rouges, donc $3$ issues favorables sur $10$ issues équiprobables.

**Étape 2 — Calculer.**
La probabilité du succès vaut $p=\frac{3}{10}=0{,}3$.

**Étape 3 — Vérifier.**
La probabilité de l'échec (tirer une boule bleue) vaut $\frac{7}{10}=0{,}7$, et $0{,}3+0{,}7=1$. Le résultat est cohérent.

> **Conclusion.** La probabilité du succès vaut $\boxed{0.3}$.`,
    r`**Étape 1 — Identifier les deux issues.**
En lançant une pièce équilibrée et en regardant si l'on obtient pile, les deux issues sont « pile » (succès) et « face » (échec). C'est une épreuve de Bernoulli.

**Étape 2 — Calculer la probabilité du succès.**
La pièce est équilibrée : les deux issues sont équiprobables, donc $p=\frac12$.

**Étape 3 — Conclure.**
La probabilité du succès est bien égale à $\frac12$ : la réponse est « oui ». La probabilité de l'échec vaut aussi $1-\frac12=\frac12$.

> **Conclusion.** La probabilité du succès est bien égale à $\frac12$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Par définition, la variable aléatoire égale à $1$ en cas de succès et à $0$ en cas d'échec suit la loi de Bernoulli $\mathcal B(1\,;\,p)$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : $X$ ne prend que les valeurs $1$ et $0$, donc ses valeurs sont dans $\{0\,;\,1\}$ : B est vraie. C : l'événement $X=1$ est exactement le succès, de probabilité $p$ : C est vraie.

**Étape 3 — Réfuter D.**
L'événement $X=0$ est l'échec, de probabilité $1-p$, et non $p$ (sauf si $p=\frac12$). D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $X$ suit la loi de Bernoulli $\mathcal B(1\,;\,p)$. », B : « $X$ prend ses valeurs dans $\{0\,;\,1\}$. » et C : « $P(X=1)=p$. ».`,
    r`**Étape 1 — Identifier le succès et son paramètre.**
Le succès est « obtenir pile », de probabilité $p=0{,}65$. L'échec est donc « obtenir face ».

**Étape 2 — Calculer la probabilité de l'échec.**
Par la formule du cours, la probabilité de l'échec vaut $1-p=1-0{,}65=0{,}35$.

**Étape 3 — Vérifier.**
$0{,}65+0{,}35=1$ : la somme des probabilités des deux issues vaut bien $1$. Le résultat $0{,}35$ est cohérent.

> **Conclusion.** La probabilité de l'échec vaut $\boxed{0.35}$.`,
    r`**Étape 1 — Compter les boules.**
L'urne contient $5+15=20$ boules au total. Le succès « obtenir une boule blanche » correspond à $5$ issues favorables sur $20$ issues équiprobables.

**Étape 2 — Calculer et simplifier.**
$p=\frac{5}{20}=\frac{1}{4}$. La proposition C est donc la bonne.

**Étape 3 — Éliminer les distracteurs.**
$\frac34$ est la probabilité de l'échec (tirer une noire), $\frac15$ correspondrait à $4$ boules blanches sur $20$, $\frac45$ est la probabilité de l'échec écrit avec le mauvais numérateur. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac14$ ».`,
    r`**Étape 1 — Rappeler la relation entre succès et échec.**
Dans une épreuve de Bernoulli, les probabilités du succès $p$ et de l'échec $q$ vérifient $p+q=1$.

**Étape 2 — Calculer $p$.**
On connaît $q=0{,}35$, donc $p=1-q=1-0{,}35=0{,}65$.

**Étape 3 — Vérifier.**
$0{,}65+0{,}35=1$ : la somme vaut bien $1$ et $0{,}65$ est compris entre $0$ et $1$. Le résultat est cohérent.

> **Conclusion.** La probabilité de succès vaut $\boxed{0.65}$.`,
    r`**Étape 1 — Justifier A, B et C.**
A : lancer une pièce et regarder si l'on obtient pile donne exactement deux issues (pile ou face) : c'est une épreuve de Bernoulli. B : tirer une boule et regarder si elle est rouge donne deux issues (rouge ou non rouge) : c'est une épreuve de Bernoulli. C : vérifier si une pièce est conforme donne deux issues (conforme ou non conforme) : c'est une épreuve de Bernoulli. A, B et C sont vraies.

**Étape 2 — Réfuter D.**
Lancer un dé équilibré et noter le numéro obtenu donne $6$ issues possibles (1, 2, 3, 4, 5 ou 6) et non deux : ce n'est pas une épreuve de Bernoulli. D est fausse.

**Étape 3 — Conclure.**
Seules les situations A, B et C modélisent une épreuve de Bernoulli.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Lancer une pièce équilibrée et regarder si l'on obtient pile. », B : « Tirer une boule dans une urne et regarder si elle est rouge. » et C : « Prélever une pièce fabriquée et vérifier si elle est conforme. ».`,
    r`**Étape 1 — Rappeler la définition.**
Une épreuve de Bernoulli est une épreuve aléatoire qui n'a que deux issues possibles : le succès et l'échec.

**Étape 2 — Confronter l'énoncé à la définition.**
L'épreuve décrite possède trois issues $A$, $B$ et $C$, de probabilités respectives $\frac13$, $\frac13$ et $\frac13$. Il y a donc trois issues et non deux.

**Étape 3 — Conclure.**
Cette épreuve ne peut pas être une épreuve de Bernoulli : la réponse est « non ». On pourrait seulement regrouper deux issues en une seule pour obtenir une épreuve de Bernoulli, mais l'épreuve initiale à trois issues ne l'est pas.

> **Conclusion.** Une épreuve à trois issues ne peut pas être une épreuve de Bernoulli : la réponse est « non ».`,
    r`**Étape 1 — Rappeler la formule.**
Dans une épreuve de Bernoulli de paramètre $p$, la probabilité de l'échec vaut $1-p$.

**Étape 2 — Calculer.**
Ici le succès a pour probabilité $p=0{,}27$. Les deux issues, succès et échec, sont disjointes et exhaustives, donc la probabilité de l'échec vaut $1-p=1-0{,}27=0{,}73$.

**Étape 3 — Vérifier.**
$0{,}27+0{,}73=1$ : la somme des probabilités du succès et de l'échec vaut bien $1$. Le résultat $0{,}73$ est cohérent.

> **Conclusion.** La probabilité de l'échec vaut $1-p=\boxed{0.73}$.`,
    r`**Étape 1 — Interpréter $P(X=0)$.**
La variable $X$ vaut $1$ en cas de succès et $0$ en cas d'échec. L'événement $X=0$ est donc l'échec, dont la probabilité vaut $1-p$.

**Étape 2 — Calculer.**
Ici $p=\frac13$, donc $P(X=0)=1-\frac13=\frac23$.

**Étape 3 — Éliminer les distracteurs.**
$\frac13$ est $P(X=1)$, $0$ et $1$ ne correspondent à aucune probabilité d'échec pour ce paramètre. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac23$ ».`,
    r`**Étape 1 — Calculer la probabilité du succès.**
Le jeu contient $32$ cartes dont $4$ as. En tirant une carte au hasard, la probabilité d'obtenir un as vaut $p=\frac{4}{32}=\frac18=0{,}125$.

**Étape 2 — Calculer la probabilité de l'échec.**
L'échec est « ne pas obtenir un as ». Sa probabilité vaut $1-p=1-0{,}125=0{,}875$.

**Étape 3 — Vérifier autrement.**
Il y a $32-4=28$ cartes qui ne sont pas des as, donc la probabilité de l'échec vaut $\frac{28}{32}=\frac78=0{,}875$. Les deux méthodes concordent.

> **Conclusion.** La probabilité de l'échec vaut $\boxed{0.875}$.`,
    r`**Étape 1 — Justifier A et B.**
Dans une épreuve de Bernoulli de paramètre $p=\frac14$, la variable aléatoire $X$ égale à $1$ en cas de succès et à $0$ en cas d'échec suit la loi de Bernoulli $\mathcal B(1\,;\,\frac14)$. Son tableau de loi est donc $P(X=1)=\frac14$ et $P(X=0)=\frac34$. A : le succès a pour probabilité $p=\frac14$, donc $X$ prend la valeur $1$ avec la probabilité $\frac14$ : A est vraie. B : l'échec a pour probabilité $1-\frac14=\frac34$, donc $X$ prend la valeur $0$ avec la probabilité $\frac34$ : B est vraie.

**Étape 2 — Justifier C.**
$X$ ne prend que les valeurs $0$ et $1$, donc $P(X=1)+P(X=0)=\frac14+\frac34=1$ : C est vraie.

**Étape 3 — Réfuter D.**
$P(X=1)=p=\frac14$ et non $\frac34$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $X$ prend la valeur $1$ avec la probabilité $\frac14$. », B : « $X$ prend la valeur $0$ avec la probabilité $\frac34$. » et C : « $P(X=1)+P(X=0)=1$. ».`,
    r`**Étape 1 — Rappeler la formule de l'échec.**
Dans une épreuve de Bernoulli de paramètre $p$, la probabilité de l'échec vaut $1-p$.

**Étape 2 — Calculer.**
Ici $p=\frac13$, donc la probabilité de l'échec vaut $1-\frac13=\frac23$.

**Étape 3 — Conclure.**
La probabilité de l'échec est bien égale à $\frac23$ : la réponse est « oui ». On vérifie que $\frac13+\frac23=1$.

> **Conclusion.** La probabilité de l'échec vaut $1-\frac13=\frac23$ : la réponse est « oui ».`,
    r`**Étape 1 — Rappeler la définition.**
Une épreuve de Bernoulli possède exactement deux issues : un succès, de probabilité $p$, et un échec, de probabilité $1-p$. Toute situation à plus de deux issues ne peut pas être modélisée ainsi.

**Étape 2 — Analyser chaque situation.**
A : lancer une pièce et regarder si l'on obtient face donne deux issues (face ou non face), donc $p=\frac12$. C : vérifier si une ampoule fonctionne donne deux issues (elle fonctionne ou non). D : lancer un dé et regarder si l'on obtient un $6$ donne deux issues (6 ou non 6), avec $p=\frac16$. Ces trois situations sont des épreuves de Bernoulli.

**Étape 3 — Identifier la situation qui convient.**
B : regarder la couleur d'une boule parmi rouge, bleue ou verte donne trois issues possibles : ce n'est pas une épreuve de Bernoulli. La proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « Tirer une boule et regarder sa couleur parmi rouge, bleue ou verte. ».`,
  ],
  "tle-probabilites-p4-s1": [
    r`**Étape 1 — Rappeler la définition.**
Un schéma de Bernoulli de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli identiques (même probabilité de succès $p$) et indépendantes les unes des autres.

**Étape 2 — Identifier la proposition correcte.**
La proposition A reprend exactement ces deux exigences : épreuves identiques et indépendantes. C'est donc la bonne réponse.

**Étape 3 — Éliminer les distracteurs.**
B est fausse car le paramètre $p$ doit rester constant. C décrit une répétition jusqu'au premier succès, donc un nombre d'épreuves non fixé à l'avance. D est fausse car les épreuves d'un schéma de Bernoulli sont indépendantes. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « la répétition de $n$ épreuves de Bernoulli identiques et indépendantes. ».`,
    r`**Étape 1 — Écrire la probabilité d'une suite précise.**
Dans un schéma de Bernoulli de paramètres $n=2$ et $p=0{,}5$, une suite précise comportant $k=2$ succès et $n-k=0$ échec a pour probabilité $p^k(1-p)^{n-k}$.

**Étape 2 — Calculer.**
La suite succès-succès correspond à $k=2$, donc sa probabilité vaut $p^2=0{,}5^2=0{,}25$. Comme les deux épreuves sont indépendantes, on multiplie bien $0{,}5\times0{,}5$.

**Étape 3 — Vérifier.**
Il n'y a aucune épreuve d'échec dans cette suite, donc le facteur $(1-p)$ n'apparaît pas. La probabilité obtenue est comprise entre $0$ et $1$, elle est cohérente.

> **Conclusion.** La probabilité de la suite succès-succès vaut $\boxed{0.25}$.`,
    r`**Étape 1 — Rappeler la définition.**
Un schéma de Bernoulli de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli identiques et indépendantes. L'indépendance fait partie intégrante de la définition.

**Étape 2 — Interpréter l'indépendance.**
L'indépendance signifie que, pour tout choix d'issues $e_1$, $e_2$, ..., $e_n$, on a $P(e_1\cap e_2\cap\cdots\cap e_n)=P(e_1)\times P(e_2)\times\cdots\times P(e_n)$. Le résultat d'une épreuve n'influence pas celui des autres.

**Étape 3 — Conclure.**
Les épreuves sont bien indépendantes : la réponse est « oui ». C'est le cas par exemple lors de lancers successifs d'une pièce ou de tirages avec remise.

> **Conclusion.** Dans un schéma de Bernoulli, les épreuves sont bien indépendantes : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Par définition, un schéma de Bernoulli répète $n$ épreuves identiques, avec la même probabilité de succès $p$ : A est vraie. Ces $n$ épreuves sont de plus indépendantes : B est vraie.

**Étape 2 — Justifier C.**
Pour une suite précise comportant $k$ succès et $n-k$ échecs, l'indépendance permet de multiplier les probabilités : $p^k(1-p)^{n-k}$. C est vraie.

**Étape 3 — Réfuter D.**
Le coefficient $\binom nk$ compte le nombre de suites comportant $k$ succès ; il n'intervient pas dans la probabilité d'une suite précise, mais dans celle de l'événement « exactement $k$ succès ». D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les $n$ épreuves sont identiques, avec la même probabilité de succès $p$. », B : « Les $n$ épreuves sont indépendantes les unes des autres. » et C : « Une suite précise comportant $k$ succès et $n-k$ échecs a pour probabilité $p^k(1-p)^{n-k}$. ».`,
    r`**Étape 1 — Repérer les paramètres.**
On a $n=3$ épreuves indépendantes et $p=0{,}2$, donc $1-p=0{,}8$. La suite succès-échec-échec comporte $k=1$ succès et $n-k=2$ échecs.

**Étape 2 — Appliquer la formule.**
La probabilité d'une suite précise avec $k$ succès vaut $p^k(1-p)^{n-k}$, soit ici $0{,}2^1\times0{,}8^2=0{,}2\times0{,}64=0{,}128$.

**Étape 3 — Vérifier.**
On peut aussi multiplier directement les probabilités des trois épreuves : $0{,}2\times0{,}8\times0{,}8=0{,}128$. Le résultat est compris entre $0$ et $1$, il est cohérent.

> **Conclusion.** La probabilité de cette suite précise vaut $\boxed{0.128}$.`,
    r`**Étape 1 — Identifier le schéma de Bernoulli.**
L'urne est reconstituée à l'identique après chaque tirage : les trois tirages sont identiques et indépendants. Chaque tirage est une épreuve de Bernoulli de paramètre $p=\frac{3}{10}=0{,}3$ (succès : boule rouge).

**Étape 2 — Calculer la probabilité de la suite.**
La suite rouge-rouge-bleu comporte $2$ succès et $1$ échec, dans cet ordre. Sa probabilité vaut $0{,}3^2\times0{,}7=0{,}09\times0{,}7=0{,}063$.

**Étape 3 — Éliminer les distracteurs.**
$0{,}027$ est la probabilité de la suite rouge-rouge-rouge, $0{,}147$ vaut $3\times0{,}3\times0{,}7^2$ (une seule rouge), $0{,}343$ est la probabilité de trois bleues. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}063$ ».`,
    r`**Étape 1 — Compter les suites favorables.**
Dans un schéma de Bernoulli de paramètres $n=3$ et $p=0{,}5$, obtenir exactement deux succès correspond aux suites $SSE$, $SES$ et $ESS$. Il y en a $\binom32=3$.

**Étape 2 — Calculer la probabilité d'une suite.**
Chaque suite précise avec $2$ succès et $1$ échec a pour probabilité $p^2(1-p)=0{,}5^2\times0{,}5=0{,}125$.

**Étape 3 — Additionner.**
Les trois suites sont disjointes et ont la même probabilité, donc la probabilité cherchée vaut $3\times0{,}125=0{,}375$. On retrouve la formule $\binom32 p^2(1-p)=3\times0{,}125$.

> **Conclusion.** La probabilité d'obtenir exactement deux succès vaut $\boxed{0.375}$.`,
    r`**Étape 1 — Rappeler la formule d'une suite précise.**
Dans un schéma de Bernoulli de paramètres $n$ et $p$, une suite précise comportant $k$ succès et $n-k$ échecs a pour probabilité $p^k(1-p)^{n-k}$.

**Étape 2 — Justifier l'absence de dépendance à l'ordre.**
Cette formule ne fait intervenir que le nombre $k$ de succès et le nombre $n-k$ d'échecs : elle ne dépend pas de l'ordre dans lequel ils apparaissent. Par exemple, pour $n=3$ et $k=1$, les suites $SEE$, $ESE$ et $EES$ ont toutes la même probabilité $p(1-p)^2$.

**Étape 3 — Conclure.**
La probabilité d'une suite précise ne dépend pas de l'ordre : la réponse est « non ». C'est ce qui permet ensuite de multiplier par $\binom nk$ pour obtenir la probabilité d'exactement $k$ succès.

> **Conclusion.** La probabilité $p^k(1-p)^{n-k}$ d'une suite précise ne dépend pas de l'ordre : la réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
L'urne est reconstituée à l'identique après chaque tirage : les quatre tirages sont identiques et indépendants, avec $p=\frac{3}{10}=0{,}3$. C'est donc un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}3$ : A est vraie.

**Étape 2 — Justifier B.**
La suite rouge-rouge-bleu-bleu comporte $2$ succès et $2$ échecs, donc sa probabilité vaut $0{,}3^2\times0{,}7^2=0{,}09\times0{,}49=0{,}0441$ : B est vraie.

**Étape 3 — Justifier C et réfuter D.**
Il y a $\binom42=6$ suites comportant deux rouges et deux bleues, disjointes et de même probabilité $0{,}0441$. Donc la probabilité d'exactement deux rouges vaut $6\times0{,}0441=0{,}2646$ : C est vraie. D oublie le coefficient $6$ et donne la probabilité d'une seule suite : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « C'est un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}3$. », B : « La probabilité d'obtenir la suite rouge-rouge-bleu-bleu dans cet ordre vaut $0{,}3^2\times0{,}7^2=0{,}0441$. » et C : « La probabilité d'obtenir exactement deux boules rouges vaut $6\times0{,}0441=0{,}2646$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$ épreuves indépendantes de paramètre $p=0{,}2$, donc $1-p=0{,}8$. Obtenir exactement un succès, c'est choisir la position de ce succès parmi les $4$ épreuves : il y a $\binom41=4$ suites possibles.

**Étape 2 — Calculer la probabilité d'une suite.**
Chaque suite avec $1$ succès et $3$ échecs a pour probabilité $0{,}2\times0{,}8^3=0{,}2\times0{,}512=0{,}1024$.

**Étape 3 — Multiplier par le nombre de suites.**
La probabilité cherchée vaut $\binom41\times0{,}2\times0{,}8^3=4\times0{,}1024=0{,}4096$.

> **Conclusion.** La probabilité d'obtenir exactement un succès vaut $\boxed{0.4096}$.`,
    r`**Étape 1 — Compter les suites favorables.**
Dans un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}3$, obtenir exactement deux succès correspond à $\binom42=6$ suites, chacune avec $2$ succès et $2$ échecs.

**Étape 2 — Calculer la probabilité d'une suite.**
Chaque suite précise a pour probabilité $p^2(1-p)^2=0{,}3^2\times0{,}7^2=0{,}09\times0{,}49=0{,}0441$.

**Étape 3 — Conclure et éliminer.**
La probabilité cherchée vaut $6\times0{,}0441=0{,}2646$. $0{,}0081$ est $0{,}3^4$, $0{,}0441$ est la probabilité d'une seule suite, $0{,}4116$ vaut $4\times0{,}3\times0{,}7^3$ (exactement un succès). Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}2646$ ».`,
    r`**Étape 1 — Écrire la formule.**
Dans un schéma de Bernoulli de paramètres $n=3$ et $p=\frac13$, la probabilité d'exactement $k=2$ succès vaut $\binom32 p^2(1-p)^{3-2}$.

**Étape 2 — Calculer chaque facteur.**
On a $\binom32=3$, $p^2=\left(\frac13\right)^2=\frac19$ et $1-p=\frac23$. Donc la probabilité vaut $3\times\frac19\times\frac23=\frac{3\times1\times2}{9\times3}=\frac{6}{27}$.

**Étape 3 — Simplifier.**
$\frac{6}{27}=\frac29$. Le résultat est bien compris entre $0$ et $1$ : il y a $3$ suites favorables ($SSE$, $SES$, $ESS$), chacune de probabilité $\frac{2}{27}$, et $3\times\frac{2}{27}=\frac29$.

> **Conclusion.** La probabilité d'obtenir exactement deux succès vaut $\boxed{\frac{2}{9}}$.`,
    r`**Étape 1 — Justifier A.**
Parmi $5$ épreuves, choisir les $2$ positions des succès revient à choisir $2$ épreuves parmi $5$, soit $\binom52=10$ suites possibles : A est vraie.

**Étape 2 — Justifier B.**
Une suite précise avec $2$ succès et $3$ échecs a pour probabilité $p^2(1-p)^3=0{,}4^2\times0{,}6^3=0{,}16\times0{,}216=0{,}03456$ : B est vraie.

**Étape 3 — Justifier C et réfuter D.**
Les $10$ suites avec exactement deux succès sont disjointes et ont toutes la même probabilité $0{,}03456$. La probabilité d'exactement deux succès vaut donc $10\times0{,}03456=0{,}3456$ : C est vraie. D multiplie à tort la probabilité d'une suite précise par $\binom52$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Il existe $\binom52=10$ suites comportant exactement deux succès et trois échecs. », B : « La probabilité d'une suite précise comportant deux succès et trois échecs vaut $0{,}4^2\times0{,}6^3=0{,}03456$. » et C : « La probabilité d'obtenir exactement deux succès vaut $10\times0{,}03456=0{,}3456$. ».`,
    r`**Étape 1 — Écrire la formule.**
Dans un schéma de Bernoulli de paramètres $n=3$ et $p=\frac12$, la probabilité d'exactement $k=2$ succès vaut $\binom32 p^2(1-p)^{1}$.

**Étape 2 — Calculer.**
On a $\binom32=3$, $p^2=\frac14$ et $1-p=\frac12$, donc la probabilité vaut $3\times\frac14\times\frac12=\frac38$.

**Étape 3 — Conclure.**
La probabilité d'obtenir exactement deux succès est bien égale à $\frac38$ : la réponse est « oui ». On retrouve aussi les $3$ suites $SSE$, $SES$ et $ESS$, de probabilité $\frac18$ chacune.

> **Conclusion.** On a bien $\binom32\left(\frac12\right)^2\times\frac12=\frac38$ : la réponse est « oui ».`,
    r`**Étape 1 — Écrire la formule.**
Dans un schéma de Bernoulli de paramètres $n=5$ et $p=0{,}5$, la probabilité d'exactement $k=3$ succès vaut $\binom53 p^3(1-p)^{5-3}$.

**Étape 2 — Calculer.**
On a $\binom53=\binom52=10$, $p^3=0{,}5^3=0{,}125$ et $(1-p)^2=0{,}5^2=0{,}25$. Donc la probabilité vaut $10\times0{,}125\times0{,}25=10\times0{,}03125$.

**Étape 3 — Conclure.**
$10\times0{,}03125=0{,}3125$, soit $\frac{10}{32}=\frac{5}{16}$. Il y a bien $10$ suites favorables sur $2^5=32$ suites équiprobables.

> **Conclusion.** La probabilité d'obtenir exactement trois succès vaut $\boxed{0.3125}$.`,
    r`**Étape 1 — Interpréter « exactement zéro succès ».**
Obtenir exactement zéro succès signifie que les $4$ épreuves donnent toutes un échec. Il n'y a qu'une seule suite de ce type, donc le coefficient binomial vaut $\binom40=1$.

**Étape 2 — Calculer.**
La probabilité d'un échec vaut $1-p=1-0{,}1=0{,}9$. La probabilité d'obtenir $4$ échecs successifs vaut donc $0{,}9^4=0{,}6561$.

**Étape 3 — Éliminer les distracteurs.**
$0{,}0001$ est $0{,}1^4$ (quatre succès), $0{,}0036$ vaut $4\times0{,}1\times0{,}9^3$ (exactement un succès), $0{,}2916$ vaut $6\times0{,}1^2\times0{,}9^2$ (exactement deux succès). Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}6561$ ».`,
    r`**Étape 1 — Reconnaître un schéma de Bernoulli.**
Les quatre lancers d'un dé équilibré sont identiques et indépendants. Chaque lancer est une épreuve de Bernoulli de paramètre $p=\frac16$ (succès : obtenir un $6$). On a donc un schéma de Bernoulli de paramètres $n=4$ et $p=\frac16$.

**Étape 2 — Passer par le complémentaire.**
L'événement « obtenir au moins un $6$ » est le complémentaire de « n'obtenir aucun $6$ ». La probabilité de n'obtenir aucun $6$ vaut $\left(\frac56\right)^4=\frac{625}{1296}$.

**Étape 3 — Calculer.**
La probabilité cherchée vaut $1-\left(\frac56\right)^4=1-\frac{625}{1296}=\frac{1296-625}{1296}=\frac{671}{1296}$. C'est environ $0{,}518$.

> **Conclusion.** La probabilité d'obtenir au moins un $6$ vaut $\boxed{\frac{671}{1296}}$.`,
    r`**Étape 1 — Justifier A.**
Les quatre lancers d'un dé équilibré sont identiques et indépendants, avec $p=\frac16$ pour le succès « obtenir un $6$ ». C'est un schéma de Bernoulli de paramètres $n=4$ et $p=\frac16$ : A est vraie.

**Étape 2 — Justifier B.**
Ne pas obtenir de $6$ à un lancer a pour probabilité $\frac56$. Par indépendance, la probabilité de n'obtenir aucun $6$ en quatre lancers vaut $\left(\frac56\right)^4=\frac{625}{1296}$ : B est vraie.

**Étape 3 — Justifier C et réfuter D.**
L'événement « au moins un $6$ » est le complémentaire de « aucun $6$ », donc sa probabilité vaut $1-\left(\frac56\right)^4=\frac{671}{1296}$ : C est vraie. D donne la probabilité de l'événement contraire : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « C'est un schéma de Bernoulli de paramètres $n=4$ et $p=\frac16$. », B : « La probabilité de n'obtenir aucun $6$ vaut $\left(\frac56\right)^4=\frac{625}{1296}$. » et C : « La probabilité d'obtenir au moins un $6$ vaut $1-\left(\frac56\right)^4=\frac{671}{1296}$. ».`,
    r`**Étape 1 — Écrire la formule.**
Dans un schéma de Bernoulli de paramètres $n=6$ et $p=\frac12$, la probabilité d'exactement $k=4$ succès vaut $\binom64 p^4(1-p)^{6-4}$.

**Étape 2 — Calculer.**
On a $\binom64=\binom62=15$, $p^4=\frac{1}{16}$ et $(1-p)^2=\frac14$. La probabilité vaut donc $15\times\frac{1}{16}\times\frac14=\frac{15}{64}$.

**Étape 3 — Conclure.**
La probabilité d'obtenir exactement quatre succès est bien égale à $\frac{15}{64}$ : la réponse est « oui ». Il y a $15$ suites favorables sur $2^6=64$ suites équiprobables.

> **Conclusion.** On a bien $\binom64\left(\frac12\right)^4\left(\frac12\right)^2=\frac{15}{64}$ : la réponse est « oui ».`,
    r`**Étape 1 — Écrire la formule.**
On a un schéma de Bernoulli de paramètres $n=5$ et $p=0{,}2$, donc $1-p=0{,}8$. La probabilité d'exactement $k=2$ succès vaut $\binom52 p^2(1-p)^3$.

**Étape 2 — Calculer.**
On a $\binom52=10$, $p^2=0{,}2^2=0{,}04$ et $(1-p)^3=0{,}8^3=0{,}512$. La probabilité vaut donc $10\times0{,}04\times0{,}512=10\times0{,}02048=0{,}2048$.

**Étape 3 — Éliminer les distracteurs.**
$0{,}0512$ correspond à exactement trois succès, $0{,}32768=0{,}8^5$ à zéro succès, $0{,}4096$ à exactement un succès. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}2048$ ».`,
  ],
  "tle-probabilites-p4-s2": [
    r`**Étape 1 — Actualiser la composition de l'urne.**
Au départ, l'urne contient $3+7=10$ boules, dont $3$ rouges. Après avoir tiré une boule rouge sans la remettre, il reste $9$ boules dans l'urne, dont seulement $2$ rouges.

**Étape 2 — Calculer la probabilité conditionnelle.**
La deuxième boule est tirée parmi les $9$ boules restantes, et $2$ d'entre elles sont rouges. La probabilité cherchée vaut donc $\frac29$, et non $\frac{3}{10}$.

**Étape 3 — Éliminer les distracteurs.**
$\frac{3}{10}$ serait la probabilité d'une rouge si l'on remettait la boule ; $\frac13$ et $\frac79$ ne correspondent à aucun rapport entre boules rouges et boules restantes. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{2}{9}$ ».`,
    r`**Étape 1 — Actualiser l'urne.**
L'urne contient initialement $4+6=10$ boules, dont $4$ rouges. Comme on a tiré une boule rouge sans la remettre, il reste $9$ boules, dont $4-1=3$ rouges.

**Étape 2 — Calculer la probabilité.**
La deuxième boule est tirée au hasard parmi ces $9$ boules restantes, dont $3$ sont rouges. La probabilité que la deuxième boule soit rouge vaut donc $\frac39=\frac13$.

**Étape 3 — Vérifier.**
La probabilité a bien changé par rapport au premier tirage, où elle valait $\frac{4}{10}=\frac25$. C'est précisément le signe que les tirages sans remise ne sont pas indépendants.

> **Conclusion.** La probabilité que la deuxième boule soit rouge vaut $\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Rappeler ce qu'est l'indépendance.**
Deux épreuves sont indépendantes lorsque la probabilité du résultat de la seconde ne dépend pas du résultat de la première.

**Étape 2 — Montrer la dépendance.**
Dans une urne de $3$ rouges et $7$ bleues, la probabilité d'obtenir une rouge au premier tirage vaut $\frac{3}{10}$. Mais si la première boule tirée est rouge et n'est pas remise, la probabilité d'obtenir une rouge au deuxième tirage vaut $\frac29$, ce qui est différent de $\frac{3}{10}$.

**Étape 3 — Conclure.**
Le résultat du second tirage dépend de celui du premier : les épreuves ne sont pas indépendantes, la réponse est « non ». C'est pourquoi un tirage sans remise n'est pas un schéma de Bernoulli.

> **Conclusion.** Puisque $\frac29\ne\frac{3}{10}$, les tirages sans remise ne sont pas indépendants : la réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Sans remise, la composition de l'urne change après chaque tirage : le nombre de boules favorables et le nombre total de boules diminuent. La probabilité de succès n'est donc pas la même à chaque étape : A est vraie.

**Étape 2 — Justifier B et C.**
Le résultat d'un tirage modifie la composition de l'urne pour les tirages suivants, donc les tirages ne sont pas indépendants : B est vraie. Comme la composition change, les épreuves ne sont pas identiques (le paramètre $p$ varie) : C est vraie.

**Étape 3 — Réfuter D.**
D décrit précisément les conditions d'un schéma de Bernoulli (tirages avec remise), ce qui n'est pas le cas ici : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La probabilité de succès change après chaque tirage. », B : « Les tirages ne sont pas indépendants. » et C : « La composition de l'urne est modifiée, donc les épreuves ne sont pas identiques. ».`,
    r`**Étape 1 — Calculer la probabilité du premier tirage.**
L'urne contient $10$ boules dont $3$ rouges. La probabilité que la première boule tirée soit rouge vaut $\frac{3}{10}$.

**Étape 2 — Calculer la probabilité du second tirage.**
Après ce premier tirage sans remise, il reste $9$ boules dont $2$ rouges. La probabilité que la deuxième boule soit rouge, sachant que la première l'est, vaut $\frac29$.

**Étape 3 — Multiplier.**
Par la formule des probabilités composées, la probabilité d'obtenir deux boules rouges vaut $\frac{3}{10}\times\frac29=\frac{6}{90}=\frac{1}{15}$. On peut aussi écrire $\frac{\binom32}{\binom{10}{2}}=\frac{3}{45}=\frac{1}{15}$.

> **Conclusion.** La probabilité d'obtenir deux boules rouges vaut $\boxed{\frac{1}{15}}$.`,
    r`**Étape 1 — Compter les tirages favorables.**
Pour obtenir exactement $2$ boules rouges parmi les $4$ boules tirées, il faut choisir $2$ rouges parmi $3$ et $2$ bleues parmi $7$. Il y a donc $\binom32\times\binom72=3\times21=63$ tirages favorables.

**Étape 2 — Compter tous les tirages possibles.**
Un tirage simultané de $4$ boules parmi $10$ correspond à $\binom{10}{4}=210$ tirages équiprobables.

**Étape 3 — Calculer et éliminer.**
La probabilité vaut $\frac{63}{210}=0{,}3$. $0{,}2646$ est la valeur donnée par le modèle binomial $\mathcal B(4\,;\,0{,}3)$, qui ne s'applique pas ici ; $0{,}0333$ correspond à $X=3$ et $0{,}0756$ au modèle binomial pour $X=3$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}3$ ».`,
    r`**Étape 1 — Reconnaître un choix simultané.**
Tirer simultanément $4$ boules parmi $10$ revient à choisir un sous-ensemble de $4$ boules parmi $10$, sans tenir compte de l'ordre et sans remise.

**Étape 2 — Appliquer la formule du binôme.**
Le nombre de telles façons vaut $\binom{10}{4}=\frac{10\times9\times8\times7}{4\times3\times2\times1}$.

**Étape 3 — Calculer.**
$\binom{10}{4}=\frac{5040}{24}=210$. Il y a donc $210$ tirages simultanés possibles, ce qui correspond bien au nombre de sous-ensembles de $4$ éléments d'un ensemble de $10$ éléments.

> **Conclusion.** Le nombre de tirages simultanés possibles vaut $\boxed{210}$.`,
    r`**Étape 1 — Calculer la probabilité réelle.**
Pour le tirage sans remise de $4$ boules parmi $10$, la probabilité d'obtenir exactement $2$ rouges vaut $\frac{\binom32\binom72}{\binom{10}{4}}=\frac{63}{210}=0{,}3$.

**Étape 2 — Calculer la valeur du modèle binomial.**
Le modèle $\mathcal B(4\,;\,0{,}3)$ donnerait $\binom42(0{,}3)^2(0{,}7)^2=6\times0{,}0441=0{,}2646$.

**Étape 3 — Comparer.**
On a $0{,}3\ne0{,}2646$ : les deux modèles ne donnent pas la même probabilité. La réponse est « non ». Le modèle binomial suppose des tirages indépendants avec remise, ce qui n'est pas le cas ici.

> **Conclusion.** On a $0{,}3\ne0{,}2646$ : le modèle binomial ne donne pas la même probabilité que le tirage sans remise, la réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
$P(X=2)$ correspond à choisir $2$ rouges parmi $3$ et $2$ bleues parmi $7$ dans un tirage simultané de $4$ boules parmi $10$ : $P(X=2)=\frac{\binom32\binom72}{\binom{10}{4}}=\frac{63}{210}=0{,}3$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : $P(X=3)=\frac{\binom33\binom71}{\binom{10}{4}}=\frac{1\times7}{210}=\frac{1}{30}$ : B est vraie. C : le modèle binomial donne $\binom43(0{,}3)^3(0{,}7)=4\times0{,}027\times0{,}7=0{,}0756$ : C est vraie.

**Étape 3 — Réfuter D.**
Le tirage sans remise modifie la composition de l'urne à chaque tirage : les épreuves ne sont ni identiques ni indépendantes, ce n'est donc pas un schéma de Bernoulli. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P(X=2)=\frac{\binom32\binom72}{\binom{10}{4}}=0{,}3$. », B : « $P(X=3)=\frac{\binom33\binom71}{\binom{10}{4}}=\frac{1}{30}$. » et C : « Le modèle binomial donnerait $P(X=3)=\binom43(0{,}3)^3(0{,}7)=0{,}0756$. ».`,
    r`**Étape 1 — Compter les tirages favorables.**
Pour avoir exactement $3$ boules rouges parmi les $4$ boules tirées, il faut prendre les $3$ boules rouges et $1$ boule bleue parmi les $7$. Il y a $\binom33\times\binom71=1\times7=7$ tirages favorables.

**Étape 2 — Diviser par le nombre total de tirages.**
Le nombre total de tirages simultanés de $4$ boules parmi $10$ vaut $\binom{10}{4}=210$.

**Étape 3 — Calculer.**
La probabilité cherchée vaut $\frac{7}{210}=\frac{1}{30}$, soit environ $0{,}0333$. Ce résultat est bien différent de la valeur $0{,}0756$ que donnerait le modèle binomial.

> **Conclusion.** La probabilité d'obtenir exactement trois boules rouges vaut $\boxed{\frac{1}{30}}$.`,
    r`**Étape 1 — Écrire la formule binomiale.**
Dans le modèle $\mathcal B(4\,;\,0{,}3)$, la probabilité d'obtenir exactement $k=3$ succès vaut $\binom43 p^3(1-p)^{4-3}$ avec $p=0{,}3$.

**Étape 2 — Calculer.**
On a $\binom43=4$, $p^3=0{,}3^3=0{,}027$ et $1-p=0{,}7$. Donc la probabilité vaut $4\times0{,}027\times0{,}7=4\times0{,}0189=0{,}0756$.

**Étape 3 — Éliminer les distracteurs.**
$0{,}0081=0{,}3^4$ correspond à $4$ succès, $0{,}0333$ est la probabilité réelle sans remise pour $X=3$, $0{,}4116$ est la probabilité d'exactement $1$ succès. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}0756$ ».`,
    r`**Étape 1 — Compter les tirages favorables.**
Pour obtenir exactement $1$ boule rouge, il faut choisir $1$ rouge parmi $3$ et $3$ bleues parmi $7$. Il y a donc $\binom31\times\binom73=3\times35=105$ tirages favorables.

**Étape 2 — Diviser par le nombre total de tirages.**
Le nombre total de tirages simultanés de $4$ boules parmi $10$ vaut $\binom{10}{4}=210$.

**Étape 3 — Calculer.**
La probabilité vaut $\frac{105}{210}=\frac12=0{,}5$. On peut vérifier que la somme des probabilités pour $X=0$, $X=1$, $X=2$ et $X=3$ vaut bien $1$.

> **Conclusion.** La probabilité d'obtenir exactement une boule rouge vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Justifier A.**
Les lancers d'un dé équilibré sont identiques (même dé, même paramètre $p=\frac16$) et indépendants les uns des autres. C'est donc un schéma de Bernoulli de paramètres $n=3$ et $p=\frac16$ : A est vraie.

**Étape 2 — Justifier B.**
Ne pas obtenir de $6$ à un lancer a pour probabilité $\frac56$. Par indépendance, la probabilité de n'obtenir aucun $6$ en trois lancers vaut $\left(\frac56\right)^3=\frac{125}{216}$ : B est vraie.

**Étape 3 — Justifier C et réfuter D.**
L'événement « au moins un $6$ » est le complémentaire de « aucun $6$ », donc sa probabilité vaut $1-\left(\frac56\right)^3=1-\frac{125}{216}=\frac{91}{216}$ : C est vraie. D donne la probabilité de l'événement contraire : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les lancers sont identiques et indépendants : c'est un schéma de Bernoulli de paramètres $n=3$ et $p=\frac16$. », B : « La probabilité de n'obtenir aucun $6$ vaut $\left(\frac56\right)^3=\frac{125}{216}$. » et C : « La probabilité d'obtenir au moins un $6$ vaut $1-\left(\frac56\right)^3=\frac{91}{216}$. ».`,
    r`**Étape 1 — Passer par l'événement contraire.**
Pour un lancer d'un dé équilibré, la probabilité de ne pas obtenir de $6$ vaut $\frac56$. Les quatre lancers étant indépendants, la probabilité de n'obtenir aucun $6$ vaut $\left(\frac56\right)^4=\frac{625}{1296}$.

**Étape 2 — Calculer la probabilité demandée.**
La probabilité d'obtenir au moins un $6$ est donc $1-\left(\frac56\right)^4=1-\frac{625}{1296}=\frac{671}{1296}$.

**Étape 3 — Comparer à $0{,}5$.**
On a $\frac{671}{1296}\approx0{,}518$, et $0{,}518>0{,}5$. La probabilité d'obtenir au moins un $6$ est donc bien supérieure à $0{,}5$ : la réponse est « oui ».

> **Conclusion.** On a $1-\left(\frac56\right)^4=\frac{671}{1296}\approx0{,}518>0{,}5$ : la réponse est « oui ».`,
    r`**Étape 1 — Reconnaître un schéma de Bernoulli.**
Les quatre lancers d'un dé équilibré sont identiques et indépendants. Chaque lancer est une épreuve de Bernoulli de paramètre $p=\frac16$ (succès : obtenir un $6$).

**Étape 2 — Traduire l'événement.**
L'événement « n'obtenir aucun $6$ » signifie que les quatre lancers donnent tous un échec. Sa probabilité vaut $(1-p)^4$ avec $1-p=\frac56$.

**Étape 3 — Calculer.**
La probabilité cherchée vaut $\left(\frac56\right)^4=\frac{5^4}{6^4}=\frac{625}{1296}$. C'est environ $0{,}482$, valeur cohérente avec le fait que l'événement contraire a une probabilité d'environ $0{,}518$.

> **Conclusion.** La probabilité de n'obtenir aucun $6$ vaut $\boxed{\frac{625}{1296}}$.`,
    r`**Étape 1 — Analyser la situation.**
L'urne ne contient que $3$ boules rouges au total. Or on tire $4$ boules simultanément : il est donc impossible d'obtenir $4$ boules rouges, car il faudrait disposer d'au moins $4$ boules rouges.

**Étape 2 — Traduire avec les coefficients binomiaux.**
La formule donnerait $\frac{\binom34\binom70}{\binom{10}{4}}$, avec $\binom34=0$ puisqu'on ne peut pas choisir $3$ éléments parmi $4$. Le numérateur est donc nul.

**Étape 3 — Conclure et éliminer.**
La probabilité vaut $0$. $\frac{1}{30}$ correspond à $X=3$, $\frac{1}{210}$ à un tirage précis et $\frac{3}{10}$ à la proportion initiale de boules rouges. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Compter les tirages favorables.**
Obtenir aucune boule rouge signifie que les $4$ boules tirées sont toutes bleues. L'urne contient $7$ boules bleues : il faut donc choisir $4$ bleues parmi $7$, soit $\binom74=35$ tirages favorables.

**Étape 2 — Diviser par le nombre total de tirages.**
Le nombre total de tirages simultanés de $4$ boules parmi $10$ vaut $\binom{10}{4}=210$.

**Étape 3 — Calculer.**
La probabilité cherchée vaut $\frac{35}{210}=\frac16$. C'est cohérent avec le fait qu'il est assez rare de ne tirer que des bleues alors que l'urne contient $3$ rouges sur $10$ boules.

> **Conclusion.** La probabilité de n'obtenir aucune boule rouge vaut $\boxed{\frac{1}{6}}$.`,
    r`**Étape 1 — Justifier A.**
Un tirage simultané de $4$ boules parmi $10$ est un sous-ensemble de $4$ boules choisi parmi $10$ : il y a $\binom{10}{4}=210$ tirages possibles : A est vraie.

**Étape 2 — Justifier B et C.**
B : $P(X=0)=\frac{\binom30\binom74}{\binom{10}{4}}=\frac{1\times35}{210}=\frac16$ : B est vraie. C : $P(X=1)=\frac{\binom31\binom73}{\binom{10}{4}}=\frac{3\times35}{210}=\frac{105}{210}=\frac12$ : C est vraie.

**Étape 3 — Réfuter D.**
D'après le cours, $P(X=2)=\frac{\binom32\binom72}{\binom{10}{4}}=\frac{63}{210}=0{,}3$, et non $\frac16$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Il y a $\binom{10}{4}=210$ tirages simultanés possibles. », B : « $P(X=0)=\frac{\binom74}{\binom{10}{4}}=\frac16$. » et C : « $P(X=1)=\frac{\binom31\binom73}{\binom{10}{4}}=\frac12$. ».`,
    r`**Étape 1 — Rappeler les conditions du schéma de Bernoulli.**
Un schéma de Bernoulli de paramètres $n$ et $p$ exige la répétition de $n$ épreuves de Bernoulli identiques (même probabilité de succès $p$) et indépendantes.

**Étape 2 — Confronter le tirage sans remise à ces conditions.**
Dans un tirage sans remise, la composition de l'urne change après chaque tirage : la probabilité d'obtenir une boule rouge au deuxième tirage, sachant que la première était rouge, vaut $\frac29$ et non $\frac{3}{10}$. Les épreuves ne sont donc ni identiques ni indépendantes.

**Étape 3 — Conclure.**
Le tirage sans remise ne peut pas être modélisé exactement par un schéma de Bernoulli : la réponse est « non ». Le modèle binomial $\mathcal B(4\,;\,0{,}3)$ ne donne qu'une approximation, ici peu fidèle puisque $0{,}2646\ne0{,}3$ pour $X=2$.

> **Conclusion.** Puisque $\frac29\ne\frac{3}{10}$, le tirage sans remise n'est pas un schéma de Bernoulli : la réponse est « non ».`,
    r`**Étape 1 — Rappeler la définition.**
Un schéma de Bernoulli est la répétition d'épreuves de Bernoulli identiques (même probabilité de succès) et indépendantes.

**Étape 2 — Analyser les situations.**
A : les lancers successifs d'une pièce équilibrée sont identiques et indépendants : c'est un schéma de Bernoulli. B : les tirages avec remise reconstituent l'urne à l'identique, donc les tirages sont identiques et indépendants : c'est un schéma de Bernoulli. D : les lancers d'un dé équilibré sont identiques et indépendants : c'est un schéma de Bernoulli.

**Étape 3 — Identifier la situation qui convient.**
C : dans un tirage sans remise, la composition de l'urne change et la probabilité de succès varie d'un tirage à l'autre : les épreuves ne sont ni identiques ni indépendantes, ce n'est donc pas un schéma de Bernoulli. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « Les tirages successifs sans remise dans une urne de $10$ boules. ».`,
  ],
  "tle-probabilites-p4-s3": [
    r`**Étape 1 — Rappeler les quatre conditions.**
Pour parler de schéma de Bernoulli, il faut : un nombre $n$ fixé à l'avance d'épreuves ; exactement deux issues à chaque épreuve (succès ou échec) ; la même probabilité $p$ de succès à chaque épreuve ; l'indépendance des épreuves.

**Étape 2 — Identifier la proposition correcte.**
La proposition D affirme que le nombre d'épreuves n'est pas fixé et que l'on s'arrête au premier succès : c'est le contraire de la première condition. C'est donc la proposition qui ne fait pas partie des conditions.

**Étape 3 — Vérifier les autres propositions.**
A correspond au nombre $n$ fixé à l'avance, B à l'existence de deux issues, C à l'indépendance : ces trois propositions font bien partie des conditions. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Le nombre d'épreuves n'est pas fixé et l'on s'arrête au premier succès. ».`,
    r`**Étape 1 — Énumérer les conditions.**
Pour reconnaître un schéma de Bernoulli de paramètres $n$ et $p$, on vérifie quatre conditions : le nombre $n$ d'épreuves est fixé à l'avance ; chaque épreuve a exactement deux issues ; la probabilité $p$ de succès est la même à chaque épreuve ; les épreuves sont indépendantes.

**Étape 2 — Compter.**
Il y a donc exactement $4$ conditions à contrôler avant de pouvoir appliquer les formules du schéma de Bernoulli.

**Étape 3 — Vérifier.**
Si l'une de ces quatre conditions manque, on ne peut pas utiliser la loi binomiale : par exemple, un tirage sans remise échoue aux conditions d'identité et d'indépendance.

> **Conclusion.** Il faut vérifier $\boxed{4}$ conditions.`,
    r`**Étape 1 — Rappeler la troisième condition.**
Un schéma de Bernoulli de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli identiques : cela signifie que la probabilité de succès est la même à chaque épreuve.

**Étape 2 — Interpréter.**
Chaque épreuve a pour probabilité de succès $p$ et pour probabilité d'échec $1-p$, sans que ces valeurs changent d'une épreuve à l'autre. C'est le cas par exemple lorsqu'on lance toujours le même dé équilibré ou lorsqu'on tire avec remise dans la même urne.

**Étape 3 — Conclure.**
La probabilité de succès doit bien rester égale à $p$ à chaque épreuve : la réponse est « oui ». Si elle variait, les épreuves ne seraient pas identiques.

> **Conclusion.** Dans un schéma de Bernoulli de paramètres $n$ et $p$, la probabilité de succès reste égale à $p$ à chaque épreuve : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
La première condition d'un schéma de Bernoulli est que le nombre $n$ d'épreuves soit fixé à l'avance, avant l'expérience : A est vraie.

**Étape 2 — Justifier B et C.**
B : chaque épreuve est une épreuve de Bernoulli, donc elle possède exactement deux issues, le succès et l'échec : B est vraie. C : les épreuves sont identiques, donc la probabilité de succès $p$ est la même à chaque épreuve : C est vraie.

**Étape 3 — Réfuter D.**
La quatrième condition est l'indépendance des épreuves, et non leur dépendance. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le nombre $n$ d'épreuves est fixé à l'avance. », B : « Chaque épreuve a exactement deux issues : succès ou échec. » et C : « La probabilité de succès $p$ est la même à chaque épreuve. ».`,
    r`**Étape 1 — Rappeler la règle du cours.**
Lorsque la population est très grande devant l'échantillon, on peut approximer des tirages sans remise par des tirages indépendants. Le cours précise que la taille de la population doit être au moins dix fois supérieure à celle de l'échantillon.

**Étape 2 — Traduire la condition.**
Avec $N$ la taille de la population et $n$ la taille de l'échantillon, la condition s'écrit $N\ge10n$, soit $\frac{N}{n}\ge10$.

**Étape 3 — Conclure.**
Le facteur minimal est donc $10$. Il faut de plus signaler explicitement qu'il s'agit d'une approximation et non d'un schéma de Bernoulli exact.

> **Conclusion.** La population doit être au moins $\boxed{10}$ fois plus grande que l'échantillon.`,
    r`**Étape 1 — Identifier la condition en défaut.**
Dans un schéma de Bernoulli, les épreuves doivent être identiques : la probabilité de succès $p$ doit rester la même à chaque épreuve. Or ici, la probabilité d'obtenir pile change à chaque lancer.

**Étape 2 — Écarter les autres conditions.**
Il y a toujours exactement deux issues par lancer (pile ou face), le nombre de lancers peut être fixé à l'avance et les lancers peuvent rester indépendants. Ce n'est donc pas l'une de ces conditions qui pose problème.

**Étape 3 — Conclure et éliminer.**
La condition non respectée est la constance de la probabilité $p$ de succès : la proposition C est la bonne. A, B et D correspondent à des conditions qui, elles, peuvent être satisfaites ici.

> **Conclusion.** La bonne réponse est la proposition C : « La constance de la probabilité $p$ de succès à chaque épreuve. ».`,
    r`**Étape 1 — Identifier les données.**
La population compte $N=1500$ individus et l'échantillon compte $n=100$ individus. Le rapport demandé est le quotient de la taille de la population par la taille de l'échantillon.

**Étape 2 — Calculer.**
$$\frac{N}{n}=\frac{1500}{100}=15.$$

**Étape 3 — Interpréter.**
La population est $15$ fois plus grande que l'échantillon. Comme $15\ge10$, la condition $N\ge10n$ est respectée : on peut envisager d'approximer le tirage sans remise par des tirages indépendants.

> **Conclusion.** Le rapport vaut $\boxed{15}$.`,
    r`**Étape 1 — Rappeler la règle d'approximation.**
Un tirage sans remise n'est pas un schéma de Bernoulli, car les tirages ne sont ni identiques ni indépendants. Cependant, si la population est très grande devant l'échantillon, on peut approximer les tirages sans remise par des tirages indépendants.

**Étape 2 — Préciser le seuil.**
Le cours retient la condition $N\ge10n$, où $N$ est la taille de la population et $n$ celle de l'échantillon : la population doit être au moins dix fois plus grande que l'échantillon.

**Étape 3 — Conclure.**
Sous cette condition, l'approximation est possible : la réponse est « oui ». Il faut néanmoins signaler qu'il s'agit d'une approximation et non d'un schéma de Bernoulli exact.

> **Conclusion.** Si $N\ge10n$, on peut approximer le tirage sans remise par des tirages indépendants : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Les lancers successifs d'un dé équilibré sont identiques (même dé, même probabilité $p$ pour un événement donné), en nombre fixé à l'avance et indépendants : c'est un schéma de Bernoulli. A est vraie.

**Étape 2 — Justifier B et D.**
B : les tirages avec remise reconstituent l'urne à l'identique, donc les tirages sont identiques et indépendants : c'est un schéma de Bernoulli. D : les lancers successifs d'une pièce équilibrée sont identiques et indépendants : c'est aussi un schéma de Bernoulli. B et D sont vraies.

**Étape 3 — Réfuter C.**
Dans un tirage sans remise, la composition de l'urne change après chaque tirage : les épreuves ne sont ni identiques ni indépendantes. Ce n'est donc pas un schéma de Bernoulli. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les lancers successifs d'un dé équilibré. », B : « Les tirages successifs avec remise dans une urne. » et D : « Les lancers successifs d'une pièce équilibrée. ».`,
    r`**Étape 1 — Identifier les données.**
La population compte $N=480$ individus et l'échantillon compte $n=60$ individus. Le rapport cherché est $\frac{N}{n}$.

**Étape 2 — Calculer.**
$$\frac{N}{n}=\frac{480}{60}=8.$$

**Étape 3 — Interpréter.**
La population est $8$ fois plus grande que l'échantillon. Comme $8<10$, la condition $N\ge10n$ n'est pas respectée : l'approximation par des tirages indépendants n'est pas justifiée par la règle du cours.

> **Conclusion.** Le rapport vaut $\boxed{8}$.`,
    r`**Étape 1 — Rappeler la première condition.**
Un schéma de Bernoulli de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli identiques et indépendantes, où le nombre $n$ d'épreuves est fixé à l'avance.

**Étape 2 — Analyser la situation.**
Si l'on répète une épreuve jusqu'à l'obtention d'un premier succès, le nombre d'épreuves nécessaires est aléatoire : il peut être $1$, $2$, $3$, etc. Il n'est donc pas fixé à l'avance.

**Étape 3 — Conclure et éliminer.**
La condition qui manque est que le nombre d'épreuves soit fixé à l'avance : la proposition A est la bonne. Il y a bien deux issues et les épreuves peuvent être indépendantes et de même paramètre $p$ ; B, C et D ne sont pas les bonnes explications.

> **Conclusion.** La bonne réponse est la proposition A : « Le nombre d'épreuves n'est pas fixé à l'avance. ».`,
    r`**Étape 1 — Écrire la condition d'approximation.**
La condition du cours pour approximer un tirage sans remise par des tirages indépendants est $N\ge10n$, où $N$ est la taille de la population et $n$ celle de l'échantillon.

**Étape 2 — Remplacer $n$ par sa valeur.**
Ici $n=30$, donc la condition devient $N\ge10\times30=300$.

**Étape 3 — Conclure.**
La taille minimale de la population est donc $N=300$. Avec $N=300$ et $n=30$, on a bien $N\ge10n$ puisque $300=10\times30$.

> **Conclusion.** La taille minimale de la population vaut $\boxed{300}$.`,
    r`**Étape 1 — Justifier A.**
Lorsque la population est au moins dix fois plus grande que l'échantillon ($N\ge10n$), les tirages sans remise peuvent être approximés par des tirages indépendants : A est vraie.

**Étape 2 — Justifier B et C.**
B : les tirages sans remise restent des tirages sans remise ; l'indépendance n'est qu'approchée, il faut donc le signaler : B est vraie. C : un tirage sans remise modifie la composition de la population, les tirages ne sont donc jamais exactement identiques et indépendants : ce n'est jamais exactement un schéma de Bernoulli. C est vraie.

**Étape 3 — Réfuter D.**
D contredit le cours : un tirage sans remise n'est pas exactement un schéma de Bernoulli, l'approximation n'est valable que sous la condition $N\ge10n$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle est possible si la taille de la population est au moins dix fois supérieure à celle de l'échantillon. », B : « Il faut signaler qu'il s'agit d'une approximation. » et C : « Un tirage sans remise n'est jamais exactement un schéma de Bernoulli. ».`,
    r`**Étape 1 — Calculer le rapport.**
Ici la population compte $N=500$ individus et l'échantillon compte $n=40$ individus. Le rapport vaut $\frac{N}{n}=\frac{500}{40}=12{,}5$.

**Étape 2 — Comparer au seuil.**
La condition d'approximation est $N\ge10n$, soit $\frac{N}{n}\ge10$. Or $12{,}5\ge10$, donc la condition est respectée.

**Étape 3 — Conclure.**
Le tirage sans remise peut être approximé par des tirages indépendants : la réponse est « oui ». On pourra le signaler explicitement dans la rédaction.

> **Conclusion.** Comme $\frac{500}{40}=12{,}5\ge10$, l'approximation par des tirages indépendants est possible : la réponse est « oui ».`,
    r`**Étape 1 — Identifier les données.**
La population compte $N=120$ individus et l'échantillon compte $n=12$ individus. Le rapport demandé est $\frac{N}{n}$.

**Étape 2 — Calculer.**
$$\frac{N}{n}=\frac{120}{12}=10.$$

**Étape 3 — Interpréter.**
La population est exactement $10$ fois plus grande que l'échantillon. La condition $N\ge10n$ est donc respectée, à la limite du seuil : l'approximation par des tirages indépendants est justifiée.

> **Conclusion.** Le rapport vaut $\boxed{10}$.`,
    r`**Étape 1 — Rappeler les conditions.**
Un schéma de Bernoulli est la répétition d'un nombre $n$ fixé à l'avance d'épreuves de Bernoulli identiques (même probabilité de succès $p$) et indépendantes.

**Étape 2 — Analyser chaque situation.**
A : les tirages sans remise modifient la composition de l'urne, les épreuves ne sont ni identiques ni indépendantes : ce n'est pas un schéma de Bernoulli. B : si l'on répète jusqu'au premier succès, le nombre d'épreuves n'est pas fixé à l'avance : ce n'est pas un schéma de Bernoulli. D : une épreuve à trois issues ne peut pas être une épreuve de Bernoulli : ce n'est pas un schéma de Bernoulli.

**Étape 3 — Identifier la bonne situation.**
C : les tirages avec remise dans une urne reconstituent l'urne à l'identique à chaque fois. Les tirages sont identiques et indépendants, en nombre fixé à l'avance : c'est un schéma de Bernoulli. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « Les tirages successifs avec remise dans une urne. ».`,
    r`**Étape 1 — Vérifier le schéma de Bernoulli.**
L'urne est reconstituée à l'identique après chaque tirage : les $4$ tirages sont identiques et indépendants, avec $p=\frac{3}{10}=0{,}3$ pour le succès « obtenir une boule rouge ». C'est un schéma de Bernoulli de paramètres $n=4$ et $p=0{,}3$.

**Étape 2 — Appliquer la formule binomiale.**
La probabilité d'obtenir exactement $k=2$ succès vaut $\binom42 p^2(1-p)^2=6\times0{,}3^2\times0{,}7^2$.

**Étape 3 — Calculer.**
$6\times0{,}09\times0{,}49=6\times0{,}0441=0{,}2646$. On peut aussi compter les $6$ suites comportant deux rouges et deux bleues, chacune de probabilité $0{,}0441$.

> **Conclusion.** La probabilité d'obtenir exactement deux boules rouges vaut $\boxed{0.2646}$.`,
    r`**Étape 1 — Justifier A.**
La première condition est que le nombre $n$ d'épreuves soit fixé à l'avance, avant le début de l'expérience : A est vraie.

**Étape 2 — Justifier B et C.**
B : chaque épreuve doit avoir exactement deux issues, le succès et l'échec : B est vraie. C : les épreuves doivent être indépendantes et la probabilité $p$ de succès doit rester constante : C est vraie.

**Étape 3 — Réfuter D.**
Si le nombre d'épreuves peut varier au cours de l'expérience, la première condition n'est pas respectée : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le nombre $n$ d'épreuves est fixé à l'avance. », B : « Chaque épreuve a exactement deux issues. » et C : « Les épreuves sont indépendantes et la probabilité $p$ de succès reste constante. ».`,
    r`**Étape 1 — Rappeler la condition sur le nombre d'épreuves.**
Un schéma de Bernoulli de paramètres $n$ et $p$ comporte un nombre $n$ fixé à l'avance d'épreuves : on décide avant l'expérience du nombre total d'épreuves à réaliser.

**Étape 2 — Analyser la situation.**
Si l'on répète une épreuve jusqu'à l'obtention d'un premier succès, le nombre d'épreuves réalisées dépend du hasard : il peut être $1$, $2$, $3$, etc. Ce nombre n'est donc pas fixé à l'avance.

**Étape 3 — Conclure.**
Le nombre $n$ d'épreuves n'est pas fixé à l'avance : la réponse est « non ». On sort du cadre du schéma de Bernoulli, car la première des quatre conditions n'est pas vérifiée.

> **Conclusion.** Le nombre $n$ d'épreuves n'est pas fixé à l'avance : la réponse est « non ».`,
    r`**Étape 1 — Calculer le seuil.**
La règle du cours pour approximer un tirage sans remise par des tirages indépendants est $N\ge10n$. Ici $n=50$, donc $10n=10\times50=500$.

**Étape 2 — Comparer $N$ à $10n$.**
On a $N=400$ et $10n=500$, donc $N<10n$ puisque $400<500$. La condition d'approximation n'est pas respectée.

**Étape 3 — Conclure et éliminer.**
L'approximation n'est pas justifiée selon la règle du cours : la proposition B est la bonne. A est fausse car la population n'est pas assez grande, C confond la condition $N\ge10n$ avec la simple positivité $N\ge n$, D énonce une règle inventée.

> **Conclusion.** La bonne réponse est la proposition B : « Non, car $N<10n$ puisque $400<10\times50=500$. ».`,
  ],
  "tle-probabilites-p5-s0": [
    r`**Étape 1 — Rappeler la définition de $X$.**
Dans un schéma de Bernoulli de paramètres $n$ et $p$, on répète $n$ épreuves identiques et indépendantes, chacune n'ayant que deux issues. La variable $X$ compte le nombre de succès obtenus au cours de ces $n$ épreuves.

**Étape 2 — Déterminer les valeurs possibles.**
Le nombre de succès peut être nul si toutes les épreuves échouent, et il peut valoir $n$ si toutes les épreuves réussissent. Entre ces deux extrêmes, $X$ peut prendre toutes les valeurs entières de $0$ à $n$. Ainsi $X$ prend ses valeurs dans $\{0\,;\,1\,;\,\dots\,;\,n\}$.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A oublie la valeur $0$, la proposition C oublie la valeur $n$, et la proposition D confond les valeurs de $X$ avec des multiples de $p$.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\,;\,1\,;\,\dots\,;\,n\}$ ».`,
    r`**Étape 1 — Identifier les valeurs de $X$.**
Ici $n=12$ et $p=0{,}3$. La variable $X$ compte le nombre de succès parmi les $12$ épreuves : elle peut donc prendre toutes les valeurs entières comprises entre $0$ et $12$.

**Étape 2 — Dénombrer ces valeurs.**
Les valeurs possibles sont $0,1,2,\dots,12$. Il y en a $12+1=13$.

**Étape 3 — Vérifier.**
De façon générale, une variable binomiale $\mathcal B(n\,;\,p)$ prend $n+1$ valeurs distinctes. Avec $n=12$, on obtient bien $13$ valeurs.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Se référer à la définition.**
Dans un schéma de Bernoulli de paramètres $n$ et $p$, la variable $X$ égale au nombre de succès prend ses valeurs dans l'ensemble $\{0\,;\,1\,;\,\dots\,;\,n\}$.

**Étape 2 — Vérifier que $0$ appartient à cet ensemble.**
La valeur $0$ correspond au cas où aucune des $n$ épreuves ne donne de succès : toutes les épreuves donnent un échec. Cette éventualité fait partie des valeurs possibles de $X$.

**Étape 3 — Conclure.**
La variable $X$ peut donc prendre la valeur $0$. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Dans la proposition A, on répète $10$ fois une même expérience, de façon indépendante, avec deux issues : « pile » et « face ». C'est un schéma de Bernoulli, donc la proposition A est vraie. Dans la proposition B, les tirages sont effectués avec remise : les épreuves sont identiques et indépendantes, donc la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
Dans un tirage sans remise, la composition de l'urne change après chaque tirage : la probabilité d'obtenir une boule rouge n'est pas la même à chaque étape et les tirages ne sont pas indépendants. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
La proposition D répète $6$ fois un lancer de dé, de façon indépendante, en comptant l'issue « six ». Les épreuves sont identiques et n'ont que deux issues utiles, « six » et « pas six » : c'est un schéma de Bernoulli. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On lance $10$ fois une pièce équilibrée, de façon indépendante, et on compte les « pile » », la proposition B : « On tire $5$ boules successivement avec remise dans une urne et on compte les boules rouges » et la proposition D : « On lance $6$ fois un dé équilibré, de façon indépendante, et on compte les « six » ».`,
    r`**Étape 1 — Identifier $n$ et la variable $X$.**
Le schéma de Bernoulli comporte $n=8$ épreuves de paramètre $p=0{,}25$. La variable $X$ compte le nombre de succès parmi ces $8$ épreuves.

**Étape 2 — Déterminer la valeur maximale.**
Le nombre de succès ne peut pas dépasser le nombre d'épreuves. La plus grande valeur possible de $X$ est donc $n=8$, obtenue lorsque les $8$ épreuves donnent toutes un succès.

**Étape 3 — Vérifier.**
Les valeurs de $X$ sont $0,1,2,\dots,8$. La valeur maximale est bien $8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Identifier les épreuves de Bernoulli.**
Pour chaque question, l'élève répond au hasard parmi $4$ réponses dont une seule est correcte : la probabilité de succès est $p=\frac14=0{,}25$. Les réponses sont données indépendamment et l'expérience est répétée $n=5$ fois dans les mêmes conditions.

**Étape 2 — Reconnaître la loi.**
La variable $X$ compte le nombre de bonnes réponses parmi les $5$ questions. C'est donc le nombre de succès d'un schéma de Bernoulli de paramètres $n=5$ et $p=0{,}25$. Ainsi $X\sim\mathcal B(5\,;\,0{,}25)$.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B prend une probabilité de succès erronée, la proposition C un nombre d'épreuves erroné, et la proposition D confond le nombre de réponses possibles au total avec le nombre d'épreuves.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathcal B(5\,;\,0{,}25)$ ».`,
    r`**Étape 1 — Déterminer la probabilité de succès.**
L'urne contient $3$ boules rouges sur un total de $3+2=5$ boules. Comme on tire avec remise, la composition de l'urne reste identique à chaque tirage : la probabilité d'obtenir une boule rouge vaut donc $p=\frac35=0{,}6$ à chaque tirage.

**Étape 2 — Vérifier le schéma de Bernoulli.**
Les tirages sont effectués avec remise, donc de façon indépendante, et il n'y a que deux issues utiles : « boule rouge » et « boule non rouge ». Les conditions d'un schéma de Bernoulli sont réunies.

**Étape 3 — Conclure.**
La variable $X$ suit la loi binomiale $\mathcal B(10\,;\,0{,}6)$, donc le paramètre $p$ vaut $0{,}6$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}6}$.`,
    r`**Étape 1 — Examiner les conditions du tirage.**
On tire $4$ cartes sans remise dans un jeu de $32$ cartes. Il y a bien deux issues utiles pour chaque tirage, « roi » ou « pas roi », mais la probabilité d'obtenir un roi dépend du tirage précédent.

**Étape 2 — Montrer que les épreuves ne sont pas indépendantes.**
Au premier tirage, la probabilité d'obtenir un roi est $\frac{4}{32}$. S'il n'y a pas de roi au premier tirage, la probabilité d'en obtenir un au deuxième devient $\frac{4}{31}$, différente de la précédente. La probabilité de succès n'est donc pas constante et les tirages ne sont pas indépendants.

**Étape 3 — Conclure.**
Les conditions d'un schéma de Bernoulli ne sont pas réunies : le nombre de rois tirés ne suit pas une loi binomiale. La réponse est négative.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Un schéma de Bernoulli consiste à répéter $n$ fois la même expérience aléatoire, dans les mêmes conditions : la proposition A est vraie. Chaque épreuve doit avoir exactement deux issues, que l'on appelle succès et échec : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Les $n$ épreuves d'un schéma de Bernoulli sont indépendantes les unes des autres : le résultat de l'une n'influence pas celui des autres. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Dans un schéma de Bernoulli, la probabilité de succès est la même à chaque épreuve. Elle ne change pas au cours de l'expérience. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'expérience consiste en $n$ épreuves identiques », la proposition B : « Chaque épreuve a deux issues possibles, appelées succès et échec » et la proposition C : « Les $n$ épreuves sont indépendantes les unes des autres ».`,
    r`**Étape 1 — Rappeler le nombre de valeurs d'une loi binomiale.**
Si $X\sim\mathcal B(n\,;\,p)$, alors $X$ prend ses valeurs dans $\{0\,;\,1\,;\,\dots\,;\,n\}$. Il y a donc exactement $n+1$ valeurs distinctes possibles.

**Étape 2 — Écrire l'équation.**
Ici, $X$ prend exactement $10$ valeurs distinctes. On a donc $n+1=10$.

**Étape 3 — Résoudre et vérifier.**
On en déduit $n=10-1=9$. La variable $X$ prend alors les valeurs $0,1,\dots,9$, soit bien $10$ valeurs distinctes.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
Les tirages sont effectués avec remise, donc de façon indépendante et dans les mêmes conditions. À chaque tirage, la probabilité d'obtenir une boule blanche vaut $p=\frac{7}{10}=0{,}7$. La variable $X$, qui compte les boules blanches parmi les $n$ tirages, suit donc la loi binomiale $\mathcal B(n\,;\,0{,}7)$.

**Étape 2 — Utiliser le nombre de valeurs.**
Une variable aléatoire qui suit une loi binomiale de paramètre $n$ prend exactement $n+1$ valeurs distinctes, à savoir $0,1,\dots,n$.

**Étape 3 — Résoudre.**
Ici, $X$ prend exactement $21$ valeurs distinctes, donc $n+1=21$, ce qui donne $n=20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Dans la proposition A, on répète $20$ fois un lancer de pièce indépendant avec une probabilité de succès constante égale à $\frac12$ : la variable suit une loi binomiale, donc la proposition A est exclue. Dans la proposition B, les tirages sont avec remise, donc indépendants et de probabilité constante $0{,}4$ : la proposition B est également exclue.

**Étape 2 — Vérifier la proposition D.**
La proposition D répète $12$ fois, de manière indépendante, une même épreuve à deux issues de probabilités $0{,}4$ et $0{,}6$. C'est un schéma de Bernoulli, donc la variable suit une loi binomiale $\mathcal B(12\,;\,0{,}4)$ : la proposition D est exclue.

**Étape 3 — Conclure sur la proposition C.**
Dans la proposition C, les cartes sont tirées sans remise : les tirages ne sont pas indépendants et la probabilité d'obtenir un roi varie. La variable ne suit donc pas une loi binomiale. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Le nombre de rois obtenus en tirant $3$ cartes sans remise dans un jeu de $32$ cartes ».`,
    r`**Étape 1 — Vérifier que $p=0$ est autorisé.**
La définition de la loi binomiale $\mathcal B(n\,;\,p)$ exige $n\ge 1$ et $0\le p\le 1$. La valeur $p=0$ est donc bien autorisée : chaque épreuve de Bernoulli a une probabilité nulle de donner un succès.

**Étape 2 — Identifier la variable $X$.**
Lorsque $p=0$, chaque épreuve donne un échec avec la probabilité $1$. La variable $X$, qui compte le nombre de succès parmi les $n$ épreuves, vaut donc toujours $0$.

**Étape 3 — Conclure.**
La variable $X$ suit encore la loi binomiale $\mathcal B(n\,;\,0)$, pour laquelle $P(X=0)=1$ et $P(X=k)=0$ pour $k\ge 1$. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Ici $n=6$ et $p=0{,}3$. La variable $X$ compte le nombre de succès parmi $6$ épreuves : elle peut valoir $0,1,2,3,4,5$ ou $6$. Son ensemble de valeurs est donc $\{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Par définition, la loi de $X$ se note $\mathcal B(6\,;\,0{,}3)$ : la proposition B est vraie. La valeur $7$ n'appartient pas à l'ensemble des valeurs possibles de $X$, donc l'événement $X=7$ est impossible et $P(X=7)=0$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La variable $X$ est un nombre de succès : elle est toujours comprise entre $0$ et $6$. Elle ne peut pas prendre la valeur $-1$, même lorsque aucun succès n'est obtenu, car alors $X=0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X$ prend ses valeurs dans $\{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ », la proposition B : « La loi de $X$ est notée $\mathcal B(6\,;\,0{,}3)$ » et la proposition C : « $P(X=7)=0$ ».`,
    r`**Étape 1 — Identifier les paramètres $n$ et $p$.**
L'expérience consiste à prélever $30$ individus de façon indépendante : le nombre d'épreuves est donc $n=30$. La proportion d'individus présentant le caractère étudié est $12\,\%=0{,}12$, donc la probabilité de succès à chaque prélèvement est $p=0{,}12$.

**Étape 2 — Vérifier le schéma de Bernoulli.**
Les prélèvements sont indépendants et identiques, avec deux issues : l'individu présente le caractère ou ne le présente pas. La variable $X$ égale au nombre d'individus présentant le caractère suit donc $\mathcal B(30\,;\,0{,}12)$.

**Étape 3 — Calculer $n+p$.**
On obtient $n+p=30+0{,}12=30{,}12$.

> **Conclusion.** La valeur cherchée est $\boxed{30{,}12}$.`,
    r`**Étape 1 — Analyser le tirage sans remise.**
On tire $5$ cartes successivement sans remise d'un jeu de $32$ cartes. Au premier tirage, la probabilité d'obtenir un cœur vaut $\frac{8}{32}=\frac14$. Si le premier tirage n'est pas un cœur, il reste $8$ cœurs sur $31$ cartes au deuxième tirage, soit une probabilité $\frac{8}{31}$, différente de $\frac14$.

**Étape 2 — Identifier ce qui empêche la loi binomiale.**
La probabilité de succès n'est pas constante d'un tirage à l'autre et les tirages ne sont pas indépendants. Or un schéma de Bernoulli exige des épreuves identiques et indépendantes, avec un même paramètre $p$. C'est exactement ce qu'explique la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A est vraie mais ne suffit pas à définir une loi binomiale. La proposition C est fausse : avec $5$ tirages, $X$ ne peut pas dépasser $5$. La proposition D est fausse : le nombre de tirages n'a pas à égaler le nombre total de cartes, seul le tirage avec remise (ou assimilé) importe.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que la probabilité d'obtenir un cœur change d'un tirage à l'autre, les tirages n'étant pas indépendants ».`,
    r`**Étape 1 — Rappeler les valeurs d'une variable binomiale.**
Si $X\sim\mathcal B(n\,;\,p)$, alors $X$ compte le nombre de succès parmi $n$ épreuves : $X$ prend ses valeurs dans $\{0\,;\,1\,;\,\dots\,;\,n\}$. Il y a donc exactement $n+1$ valeurs distinctes, de $0$ à $n$.

**Étape 2 — Comparer avec les propositions A, B et C.**
La proposition B énonce exactement ce résultat : la variable $X$ y prend $n+1$ valeurs distinctes, et la proposition B est donc correcte. La proposition A est fausse, car elle annonce $n$ valeurs au lieu de $n+1$. La proposition C est fausse : les valeurs de $X$ sont des entiers de $0$ à $n$, et non tous les réels de l'intervalle $[p\,;\,np]$.

**Étape 3 — Réfuter la proposition D.**
La loi binomiale est définie pour tout $p$ tel que $0\le p\le 1$, et pas seulement pour $p=\frac12$. La proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $X$ peut prendre exactement $n+1$ valeurs distinctes : $0,1,\dots,n$ ».`,
    r`**Étape 1 — Interpréter la condition $p=1$.**
Si $p=1$, chaque épreuve de Bernoulli donne un succès avec la probabilité $1$, donc de façon certaine. Les $n$ épreuves du schéma donnent donc toutes un succès.

**Étape 2 — Déterminer la valeur de $X$.**
La variable $X$ compte le nombre de succès parmi les $n$ épreuves : on a donc $X=n$ de façon certaine. En particulier $P(X=n)=1$ et $P(X=k)=0$ pour tout entier $k$ différent de $n$.

**Étape 3 — Conclure.**
La variable $X$ ne peut prendre aucune valeur différente de $n$. La réponse est négative.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Dans la proposition A, on répète $8$ fois, de façon indépendante, le même lancer de dé équilibré. L'issue « résultat supérieur ou égal à $5$ » a pour probabilité $p=\frac{2}{6}=\frac13$, constante à chaque lancer, et son complément est « résultat strictement inférieur à $5$ ». C'est donc un schéma de Bernoulli de paramètres $n=8$ et $p=\frac13$ : la proposition A est vraie. Dans la proposition B, les tirages sont effectués avec remise : les épreuves sont identiques et indépendantes, avec une probabilité constante $p=0{,}3$ d'obtenir une boule noire. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Dans la proposition C, les $10$ personnes sont choisies indépendamment dans une population où la proportion de personnes favorables vaut $p=0{,}25$. Chaque réponse est une épreuve de Bernoulli de paramètre $0{,}25$, répétée $10$ fois de façon indépendante. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Dans la proposition D, les $4$ boules sont tirées sans remise : la composition de l'urne change après chaque tirage et la probabilité d'obtenir une boule noire n'est pas constante. Les tirages ne sont pas indépendants, donc la variable ne suit pas une loi binomiale. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On lance $8$ fois un dé équilibré, de façon indépendante, et on compte les résultats supérieurs ou égaux à $5$ », la proposition B : « On tire $6$ boules avec remise d'une urne contenant $30\,\%$ de boules noires et on compte les boules noires » et la proposition C : « On interroge $10$ personnes choisies indépendamment dans une grande population où $25\,\%$ des personnes sont favorables à un projet, et on compte les personnes favorables ».`,
    r`**Étape 1 — Déterminer $p$.**
Le sac contient $4+6=10$ jetons, dont $4$ jetons rouges. À chaque tirage avec remise, la probabilité d'obtenir un jeton rouge vaut $p=\frac{4}{10}=0{,}4$. Les tirages sont identiques et indépendants : la variable $X$ suit donc la loi binomiale $\mathcal B(n\,;\,0{,}4)$.

**Étape 2 — Déterminer $n$ à partir du nombre de valeurs.**
La variable $X$ prend les valeurs $0,1,\dots,n$, soit $n+1$ valeurs distinctes. Comme $X$ prend exactement $13$ valeurs distinctes, on a $n+1=13$, donc $n=12$.

**Étape 3 — Calculer $n\times p$.**
On obtient $n\times p=12\times 0{,}4=4{,}8$.

> **Conclusion.** La valeur cherchée est $\boxed{4{,}8}$.`,
  ],
  "tle-probabilites-p5-s1": [
    r`**Étape 1 — Énoncer le théorème.**
Si $X\sim\mathcal B(n\,;\,p)$, alors pour tout entier $k$ tel que $0\le k\le n$, on a $P(X=k)=\binom nk p^k(1-p)^{n-k}$.

**Étape 2 — Interpréter chaque facteur.**
Le coefficient $\binom nk$ compte les façons de choisir les $k$ épreuves qui donnent un succès parmi les $n$ épreuves. Pour chacune de ces configurations, l'indépendance donne $k$ facteurs $p$ et $n-k$ facteurs $1-p$, soit $p^k(1-p)^{n-k}$. La proposition B reproduit exactement cette formule.

**Étape 3 — Écarter les autres propositions.**
La proposition A échange les exposants de $p$ et de $1-p$. La proposition C oublie le facteur $(1-p)^{n-k}$. La proposition D omet le coefficient binomial $\binom nk$.

> **Conclusion.** La bonne réponse est la proposition B : « $P(X=k)=\binom nk p^k(1-p)^{n-k}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$ épreuves, $p=0{,}3$ et donc $1-p=0{,}7$. On cherche la probabilité de $k=2$ succès.

**Étape 2 — Appliquer la formule.**
La loi binomiale donne $P(X=2)=\binom42\times 0{,}3^2\times 0{,}7^2$. On calcule $\binom42=6$, $0{,}3^2=0{,}09$ et $0{,}7^2=0{,}49$.

**Étape 3 — Effectuer le produit.**
On obtient $P(X=2)=6\times 0{,}09\times 0{,}49=6\times 0{,}0441=0{,}2646$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}2646}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=3$, $p=0{,}4$ et $1-p=0{,}6$. On cherche $P(X=1)$, soit la probabilité d'exactement un succès.

**Étape 2 — Appliquer la formule.**
$P(X=1)=\binom31\times 0{,}4^1\times 0{,}6^2$. Or $\binom31=3$, $0{,}4^1=0{,}4$ et $0{,}6^2=0{,}36$.

**Étape 3 — Calculer et conclure.**
On obtient $P(X=1)=3\times 0{,}4\times 0{,}36=1{,}2\times 0{,}36=0{,}432$. L'égalité annoncée est vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est la formule du théorème : pour tout entier $k$ tel que $0\le k\le n$, $P(X=k)=\binom nk p^k(1-p)^{n-k}$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour $k=0$, la formule donne $P(X=0)=\binom n0 p^0(1-p)^n$. Comme $\binom n0=1$ et $p^0=1$, on obtient $P(X=0)=(1-p)^n$ : la proposition B est vraie. Pour $k=n$, elle donne $P(X=n)=\binom nn p^n(1-p)^0=p^n$, donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Dans la formule, l'exposant de $1-p$ vaut $n-k$ et non $k$. Par exemple, pour $n=2$, $p=0{,}5$ et $k=0$, la proposition D donnerait $1$ au lieu de $0{,}25$. Elle est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=k)=\binom nk p^k(1-p)^{n-k}$ pour tout entier $k$ tel que $0\le k\le n$ », la proposition B : « $P(X=0)=(1-p)^n$ » et la proposition C : « $P(X=n)=p^n$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal B(5\,;\,0{,}4)$ et $k=2$, la formule du théorème donne $P(X=2)=\binom52\times 0{,}4^2\times 0{,}6^3$. Le coefficient qui intervient devant $p^2(1-p)^3$ est donc $\binom52$.

**Étape 2 — Calculer le coefficient binomial.**
On a $\binom52=\frac{5\times 4}{2\times 1}=\frac{20}{2}=10$.

**Étape 3 — Vérifier.**
Le coefficient $\binom52$ compte les façons de choisir les $2$ épreuves qui donnent un succès parmi les $5$ épreuves. Il y en a bien $10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B(4\,;\,0{,}2)$ et $k=1$, on a $P(X=1)=\binom41\times 0{,}2^1\times 0{,}8^3$.

**Étape 2 — Effectuer les calculs.**
On a $\binom41=4$, $0{,}2^1=0{,}2$ et $0{,}8^3=0{,}512$. Donc $P(X=1)=4\times 0{,}2\times 0{,}512=0{,}8\times 0{,}512=0{,}4096$.

**Étape 3 — Choisir la proposition.**
La proposition B donne $0{,}4096$ : elle est correcte. La proposition A vaut $0{,}1024$, obtenu en oubliant le coefficient $4$. La proposition C vaut $0{,}0256$, obtenu en échangeant les exposants de $0{,}2$ et de $0{,}8$. La proposition D est fausse : elle confond la probabilité d'un succès avec celle d'un échec.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}4096$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$, $p=0{,}6$ et $1-p=0{,}4$. On cherche la probabilité de $k=3$ succès.

**Étape 2 — Appliquer la formule.**
$P(X=3)=\binom43\times 0{,}6^3\times 0{,}4^1$. On calcule $\binom43=4$ et $0{,}6^3=0{,}216$.

**Étape 3 — Effectuer le produit.**
On obtient $P(X=3)=4\times 0{,}216\times 0{,}4=0{,}864\times 0{,}4=0{,}3456$. Ce résultat est bien compris entre $0$ et $1$, comme toute probabilité.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}3456}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B(3\,;\,0{,}3)$ et $k=2$, on a $P(X=2)=\binom32\times 0{,}3^2\times 0{,}7^1$, avec $\binom32=3$.

**Étape 2 — Calculer la probabilité.**
On obtient $P(X=2)=3\times 0{,}09\times 0{,}7=0{,}27\times 0{,}7=0{,}189$.

**Étape 3 — Comparer et conclure.**
La valeur annoncée $0{,}063$ correspond à $0{,}3^2\times 0{,}7$, c'est-à-dire au calcul où l'on a oublié le coefficient binomial $3$. Comme $0{,}189\neq 0{,}063$, l'égalité est fausse.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal B(4\,;\,0{,}3)$, on a $1-p=0{,}7$. Pour $k=0$ : $P(X=0)=\binom40\times 0{,}3^0\times 0{,}7^4=0{,}2401$. La proposition A est vraie. Pour $k=4$ : $P(X=4)=\binom44\times 0{,}3^4\times 0{,}7^0=0{,}0081$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $k=2$ : $P(X=2)=\binom42\times 0{,}3^2\times 0{,}7^2=6\times 0{,}09\times 0{,}49=0{,}2646$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $k=1$ : $P(X=1)=\binom41\times 0{,}3\times 0{,}7^3=4\times 0{,}3\times 0{,}343=0{,}4116$. La valeur $0{,}1029$ annoncée correspond à $0{,}3\times 0{,}343$, c'est-à-dire au calcul sans le coefficient $4$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=0{,}2401$ », la proposition B : « $P(X=4)=0{,}0081$ » et la proposition C : « $P(X=2)=0{,}2646$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=5$, $p=0{,}6$ et $1-p=0{,}4$. On cherche la probabilité de $k=2$ succès.

**Étape 2 — Appliquer la formule.**
$P(X=2)=\binom52\times 0{,}6^2\times 0{,}4^3$. On calcule $\binom52=10$, $0{,}6^2=0{,}36$ et $0{,}4^3=0{,}064$.

**Étape 3 — Effectuer le produit.**
On obtient $P(X=2)=10\times 0{,}36\times 0{,}064=10\times 0{,}02304=0{,}2304$. On vérifie que ce résultat est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}2304}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=6$, $p=0{,}3$ et $1-p=0{,}7$. On cherche la probabilité de $k=4$ succès.

**Étape 2 — Appliquer la formule.**
$P(X=4)=\binom64\times 0{,}3^4\times 0{,}7^2$. Or $\binom64=\binom62=15$, $0{,}3^4=0{,}0081$ et $0{,}7^2=0{,}49$.

**Étape 3 — Effectuer le produit.**
On obtient $P(X=4)=15\times 0{,}0081\times 0{,}49=15\times 0{,}003969=0{,}059535$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}059535}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B(5\,;\,0{,}4)$ et $k=3$, on a $P(X=3)=\binom53\times 0{,}4^3\times 0{,}6^2$. On calcule $\binom53=10$, $0{,}4^3=0{,}064$ et $0{,}6^2=0{,}36$.

**Étape 2 — Calculer la probabilité.**
On obtient $P(X=3)=10\times 0{,}064\times 0{,}36=10\times 0{,}02304=0{,}2304$. La proposition C est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A vaut $0{,}02304$ : c'est le produit $0{,}064\times 0{,}36$ où le coefficient $10$ a été oublié. La proposition B ne correspond qu'au facteur $0{,}4^3$. La proposition D vaut $10\times 0{,}4^2\times 0{,}6^3$, qui est en fait $P(X=2)$ : échanger $p$ et $1-p$ change la probabilité.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}2304$ ».`,
    r`**Étape 1 — Calculer $P(X=2)$.**
Pour $X\sim\mathcal B(4\,;\,0{,}6)$, on a $1-p=0{,}4$ et $P(X=2)=\binom42\times 0{,}6^2\times 0{,}4^2=6\times 0{,}36\times 0{,}16=0{,}3456$.

**Étape 2 — Calculer $P(X=1)$.**
De même, $P(X=1)=\binom41\times 0{,}6^1\times 0{,}4^3=4\times 0{,}6\times 0{,}064=0{,}1536$.

**Étape 3 — Comparer.**
Comme $0{,}3456\neq 0{,}1536$, les deux probabilités ne sont pas égales. La réponse est négative.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal B(5\,;\,0{,}6)$, on a $1-p=0{,}4$. Pour $k=0$ : $P(X=0)=\binom50\times 0{,}6^0\times 0{,}4^5=0{,}01024$. La proposition A est vraie. Pour $k=5$ : $P(X=5)=\binom55\times 0{,}6^5\times 0{,}4^0=0{,}07776$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $k=4$ : $P(X=4)=\binom54\times 0{,}6^4\times 0{,}4=5\times 0{,}1296\times 0{,}4=0{,}2592$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $k=2$ : $P(X=2)=\binom52\times 0{,}6^2\times 0{,}4^3=10\times 0{,}36\times 0{,}064=0{,}2304$. La valeur $0{,}03456$ annoncée est $0{,}6^3\times 0{,}4^2$, obtenue sans le coefficient binomial $10$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=0{,}01024$ », la proposition B : « $P(X=5)=0{,}07776$ » et la proposition C : « $P(X=4)=0{,}2592$ ».`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
Pour chaque question, l'élève répond au hasard parmi $4$ réponses dont une seule est correcte : la probabilité de succès vaut $p=\frac14=0{,}25$. Les $5$ réponses sont indépendantes et identiques, donc $X$, nombre de bonnes réponses, suit la loi binomiale $\mathcal B(5\,;\,0{,}25)$.

**Étape 2 — Appliquer la formule.**
$P(X=2)=\binom52\times 0{,}25^2\times 0{,}75^3$. On a $\binom52=10$, $0{,}25^2=0{,}0625$ et $0{,}75^3=0{,}421875$.

**Étape 3 — Effectuer le produit.**
On obtient $P(X=2)=10\times 0{,}0625\times 0{,}421875=10\times 0{,}0263671875=0{,}263671875$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}263671875}$.`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
Pour chaque question, une seule des $5$ réponses est correcte : $p=\frac15=0{,}2$ et $1-p=0{,}8$. Les réponses sont indépendantes et identiques, donc le nombre $X$ de bonnes réponses suit la loi binomiale $\mathcal B(6\,;\,0{,}2)$.

**Étape 2 — Appliquer la formule.**
$P(X=2)=\binom62\times 0{,}2^2\times 0{,}8^4$. On calcule $\binom62=15$, $0{,}2^2=0{,}04$ et $0{,}8^4=0{,}4096$. Donc $P(X=2)=15\times 0{,}04\times 0{,}4096=15\times 0{,}016384=0{,}24576$.

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. La proposition A vaut $15\times 0{,}2^4\times 0{,}8^2=0{,}01536$, qui est $P(X=4)$ et non $P(X=2)$. La proposition B vaut $0{,}04\times 0{,}4096=0{,}016384$, obtenu en oubliant le coefficient $15$. La proposition C vaut $P(X=1)$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}24576$ ».`,
    r`**Étape 1 — Relire la formule de la loi binomiale.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $P(X=k)=\binom nk p^k(1-p)^{n-k}$ pour tout entier $k$ tel que $0\le k\le n$.

**Étape 2 — Identifier les paramètres nécessaires.**
Cette formule ne fait intervenir que le nombre d'épreuves $n$ et la probabilité de succès $p$ : la loi de $X$ est donc entièrement déterminée par la donnée de ces deux paramètres. La proposition A est correcte.

**Étape 3 — Réfuter les autres propositions.**
Connaître $n$ seul ne fixe pas $p$, et connaître $p$ seul ne fixe pas $n$ : les propositions B et C sont fausses. La proposition D est fausse aussi : deux schémas de même espérance $np$ peuvent avoir des lois différentes, par exemple $\mathcal B(4\,;\,0{,}5)$ et $\mathcal B(2\,;\,1)$ ont la même espérance $2$ sans avoir la même loi.

> **Conclusion.** La bonne réponse est la proposition A : « la donnée de $n$ et de $p$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B(4\,;\,0{,}2)$ et $k=3$, on a $P(X=3)=\binom43\times 0{,}2^3\times 0{,}8^1$. On calcule $\binom43=4$ et $0{,}2^3=0{,}008$.

**Étape 2 — Calculer la probabilité.**
On obtient $P(X=3)=4\times 0{,}008\times 0{,}8=0{,}032\times 0{,}8=0{,}0256$.

**Étape 3 — Conclure.**
La valeur trouvée coïncide avec celle de l'énoncé. L'égalité annoncée est donc vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal B(5\,;\,0{,}2)$, on a $1-p=0{,}8$. Pour $k=0$ : $P(X=0)=\binom50\times 0{,}2^0\times 0{,}8^5=0{,}32768$. La proposition A est vraie. Pour $k=1$ : $P(X=1)=\binom51\times 0{,}2\times 0{,}8^4=5\times 0{,}2\times 0{,}4096=0{,}4096$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $k=2$ : $P(X=2)=\binom52\times 0{,}2^2\times 0{,}8^3=10\times 0{,}04\times 0{,}512=0{,}2048$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $k=3$ : $P(X=3)=\binom53\times 0{,}2^3\times 0{,}8^2=10\times 0{,}008\times 0{,}64=0{,}0512$. La valeur $0{,}02048$ annoncée est fausse : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=0{,}32768$ », la proposition B : « $P(X=1)=0{,}4096$ » et la proposition C : « $P(X=2)=0{,}2048$ ».`,
    r`**Étape 1 — Écrire $P(X=0)$ en fonction de $p$.**
Pour $X\sim\mathcal B(3\,;\,p)$ et $k=0$, la formule donne $P(X=0)=\binom30\times p^0\times (1-p)^3=(1-p)^3$.

**Étape 2 — Résoudre l'équation.**
On sait que $P(X=0)=0{,}343$, donc $(1-p)^3=0{,}343$. Comme $0{,}7^3=0{,}343$, on obtient $1-p=0{,}7$, c'est-à-dire $p=0{,}3$.

**Étape 3 — Vérifier.**
La valeur $p=0{,}3$ vérifie bien $0<p<1$. De plus, $P(X=0)=0{,}7^3=0{,}343$, ce qui correspond à l'hypothèse.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}3}$.`,
  ],
  "tle-probabilites-p5-s2": [
    r`**Étape 1 — Remplacer $p$ par $\frac12$ dans la formule générale.**
Si $X\sim\mathcal B\left(n\,;\,\frac12\right)$, alors pour tout entier $k$ tel que $0\le k\le n$, $P(X=k)=\binom nk\left(\frac12\right)^k\left(1-\frac12\right)^{n-k}$.

**Étape 2 — Simplifier les puissances.**
Comme $1-\frac12=\frac12$, on obtient $P(X=k)=\binom nk\left(\frac12\right)^k\left(\frac12\right)^{n-k}=\binom nk\left(\frac12\right)^n=\frac{\binom nk}{2^n}$. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A divise par $n^2$ au lieu de $2^n$. La proposition C oublie le coefficient binomial $\binom nk$. La proposition D majore faussement la probabilité et oublie la puissance $n$ de $\frac12$.

> **Conclusion.** La bonne réponse est la proposition B : « $P(X=k)=\frac{\binom nk}{2^n}$ ».`,
    r`**Étape 1 — Appliquer la formule du cas $p=\frac12$.**
Pour $X\sim\mathcal B\left(3\,;\,\frac12\right)$ et $k=1$, on a $P(X=1)=\frac{\binom31}{2^3}$.

**Étape 2 — Calculer le coefficient et la puissance.**
On a $\binom31=3$ et $2^3=8$. Donc $P(X=1)=\frac38$.

**Étape 3 — Passer à l'écriture décimale.**
On obtient $P(X=1)=\frac38=0{,}375$. On pouvait aussi remarquer que les $2^3=8$ issues du schéma sont équiprobables et que $3$ d'entre elles donnent exactement un succès.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}375}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(4\,;\,\frac12\right)$ et $k=2$, on a $P(X=2)=\frac{\binom42}{2^4}$.

**Étape 2 — Calculer.**
On a $\binom42=6$ et $2^4=16$, donc $P(X=2)=\frac{6}{16}$.

**Étape 3 — Simplifier et conclure.**
En divisant le numérateur et le dénominateur par $2$, on obtient $P(X=2)=\frac38$. On peut aussi vérifier que $\frac38=0{,}375$ est bien une valeur comprise entre $0$ et $1$. L'égalité annoncée est vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal B\left(4\,;\,\frac12\right)$, on a $2^4=16$. Pour $k=0$ : $P(X=0)=\frac{\binom40}{16}=\frac{1}{16}$. La proposition A est vraie. Pour $k=4$ : $P(X=4)=\frac{\binom44}{16}=\frac{1}{16}$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $k=1$ : $P(X=1)=\frac{\binom41}{16}=\frac{4}{16}=\frac14$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $k=3$ : $P(X=3)=\frac{\binom43}{16}=\frac{4}{16}=\frac14$, et non $\frac{1}{16}$. La proposition D est fausse. On retrouve la symétrie $P(X=3)=P(X=1)$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=\frac{1}{16}$ », la proposition B : « $P(X=4)=\frac{1}{16}$ » et la proposition C : « $P(X=1)=\frac14$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(5\,;\,\frac12\right)$ et $k=5$, on a $P(X=5)=\frac{\binom55}{2^5}$.

**Étape 2 — Calculer.**
On a $\binom55=1$ et $2^5=32$, donc $P(X=5)=\frac{1}{32}$. Cela correspond au cas où les $5$ épreuves donnent toutes un succès : une seule issue favorable sur les $32$ issues équiprobables.

**Étape 3 — Écrire en décimal.**
On obtient $P(X=5)=\frac{1}{32}=0{,}03125$, soit environ $3{,}1\,\%$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}03125}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(4\,;\,\frac12\right)$ et $k=2$, on a $P(X=2)=\frac{\binom42}{2^4}=\frac{6}{16}$.

**Étape 2 — Simplifier.**
En divisant par $2$, on obtient $P(X=2)=\frac38$. La proposition A est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition B vaut $\frac{1}{16}$, qui est $P(X=0)$ ou $P(X=4)$. La proposition C vaut $\frac34$ et ne correspond à aucun calcul correct. La proposition D est fausse car un schéma de Bernoulli à $4$ épreuves comporte $2^4=16$ issues équiprobables, et non $8$ : il y en a $6$ favorables, ce qui donne bien $\frac{6}{16}=\frac38$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac38$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(5\,;\,\frac12\right)$ et $k=2$, on a $P(X=2)=\frac{\binom52}{2^5}$.

**Étape 2 — Calculer.**
On a $\binom52=10$ et $2^5=32$, donc $P(X=2)=\frac{10}{32}=\frac{5}{16}$. Le coefficient $\binom52=10$ compte les façons de choisir les $2$ épreuves qui donnent un succès parmi les $5$.

**Étape 3 — Écrire en décimal.**
On obtient $P(X=2)=\frac{5}{16}=0{,}3125$. Ce résultat est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}3125}$.`,
    r`**Étape 1 — Calculer $P(X=2)$.**
Pour $X\sim\mathcal B\left(6\,;\,\frac12\right)$, on a $P(X=2)=\frac{\binom62}{2^6}=\frac{15}{64}$.

**Étape 2 — Calculer $P(X=4)$.**
De même, $P(X=4)=\frac{\binom64}{2^6}=\frac{15}{64}$, car $\binom64=\binom62=15$.

**Étape 3 — Comparer et conclure.**
Les deux probabilités sont égales. On retrouve la symétrie de la loi binomiale pour $p=\frac12$ : $P(X=k)=P(X=n-k)$, ici avec $n=6$ et $k=2$, car $6-2=4$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal B\left(5\,;\,\frac12\right)$, on a $2^5=32$. Pour $k=0$ : $P(X=0)=\frac{\binom50}{32}=\frac{1}{32}$. La proposition A est vraie. Pour $k=5$ : $P(X=5)=\frac{\binom55}{32}=\frac{1}{32}$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $k=2$ : $P(X=2)=\frac{\binom52}{32}=\frac{10}{32}=\frac{5}{16}$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $k=1$ : $P(X=1)=\frac{\binom51}{32}=\frac{5}{32}$, et non $\frac{1}{32}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=\frac{1}{32}$ », la proposition B : « $P(X=5)=\frac{1}{32}$ » et la proposition C : « $P(X=2)=\frac{5}{16}$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(6\,;\,\frac12\right)$ et $k=2$, on a $P(X=2)=\frac{\binom62}{2^6}$.

**Étape 2 — Calculer le coefficient et la puissance.**
On a $\binom62=\frac{6\times 5}{2}=15$ et $2^6=64$. Donc $P(X=2)=\frac{15}{64}$. Le coefficient $15$ compte les choix des $2$ épreuves qui donnent un succès parmi les $6$.

**Étape 3 — Écrire en décimal.**
On obtient $P(X=2)=\frac{15}{64}=0{,}234375$. Cette valeur est bien comprise entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}234375}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(8\,;\,\frac12\right)$ et $k=6$, on a $P(X=6)=\frac{\binom86}{2^8}$.

**Étape 2 — Calculer.**
On a $\binom86=\binom82=\frac{8\times 7}{2}=28$ et $2^8=256$. Donc $P(X=6)=\frac{28}{256}=\frac{7}{64}$. Comme $6+2=8$, la symétrie donne aussi $P(X=6)=P(X=2)$.

**Étape 3 — Écrire en décimal.**
On obtient $P(X=6)=\frac{7}{64}=0{,}109375$. Ce résultat est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}109375}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(6\,;\,\frac12\right)$ et $k=5$, on a $P(X=5)=\frac{\binom65}{2^6}$.

**Étape 2 — Calculer.**
On a $\binom65=\binom61=6$ et $2^6=64$, donc $P(X=5)=\frac{6}{64}=\frac{3}{32}$. La proposition C est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A vaut $\frac{1}{64}$, qui est $P(X=0)$ ou $P(X=6)$. La proposition B vaut $\frac{3}{16}$, soit le double de la valeur correcte. La proposition D est fausse : la symétrie donne $P(X=5)=P(X=1)=\frac{3}{32}$, et non $\frac12$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{3}{32}$ ».`,
    r`**Étape 1 — Calculer $P(X=7)$.**
Pour $X\sim\mathcal B\left(10\,;\,\frac12\right)$, on a $P(X=7)=\frac{\binom{10}{7}}{2^{10}}$. Or $\binom{10}{7}=\binom{10}{3}=120$ et $2^{10}=1024$, donc $P(X=7)=\frac{120}{1024}=\frac{15}{128}$.

**Étape 2 — Calculer $P(X=4)$.**
De même, $P(X=4)=\frac{\binom{10}{4}}{1024}=\frac{210}{1024}=\frac{105}{512}$.

**Étape 3 — Comparer.**
La symétrie de la loi pour $p=\frac12$ donne $P(X=7)=P(X=10-7)=P(X=3)$, et non $P(X=4)$. Comme $\frac{15}{128}\neq\frac{105}{512}$, les deux probabilités ne sont pas égales.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $X\sim\mathcal B\left(8\,;\,\frac12\right)$, on a $2^8=256$ et $\binom84=70$, donc $P(X=4)=\frac{70}{256}=\frac{35}{128}$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On a $P(X=3)=\frac{\binom83}{256}=\frac{56}{256}$ et $P(X=5)=\frac{\binom85}{256}=\frac{56}{256}$, donc $P(X=3)=P(X=5)$ : la proposition B est vraie. De plus, $P(X=0)=\frac{1}{256}$ et $P(X=8)=\frac{1}{256}$, donc $P(X=0)=P(X=8)$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $P(X=1)=\frac{8}{256}$ et $P(X=2)=\frac{28}{256}$, donc $P(X=1)\neq P(X=2)$. La proposition D est fausse : les valeurs symétriques sont $1$ et $8-1=7$, ainsi que $2$ et $8-2=6$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=4)=\frac{35}{128}$ », la proposition B : « $P(X=3)=P(X=5)$ » et la proposition C : « $P(X=0)=P(X=8)$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(9\,;\,\frac12\right)$ et $k=7$, on a $P(X=7)=\frac{\binom97}{2^9}$.

**Étape 2 — Calculer.**
Par symétrie du coefficient binomial, $\binom97=\binom92=\frac{9\times 8}{2}=36$. De plus, $2^9=512$. Donc $P(X=7)=\frac{36}{512}=\frac{9}{128}$.

**Étape 3 — Écrire en décimal.**
On obtient $P(X=7)=\frac{9}{128}=0{,}0703125$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}0703125}$.`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
Pour chaque question, il y a $2$ réponses possibles dont une seule est correcte, donc la probabilité de succès vaut $\frac12$. Les réponses sont indépendantes et identiques : $X$, nombre de bonnes réponses, suit la loi binomiale $\mathcal B\left(10\,;\,\frac12\right)$.

**Étape 2 — Appliquer la formule.**
$P(X=7)=\frac{\binom{10}{7}}{2^{10}}$. On calcule $\binom{10}{7}=\binom{10}{3}=\frac{10\times 9\times 8}{6}=120$ et $2^{10}=1024$. Donc $P(X=7)=\frac{120}{1024}=\frac{15}{128}$. La proposition D est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A vaut $\frac{1}{1024}$ : elle oublie le coefficient binomial $120$ et ne compte qu'une seule configuration. La proposition B vaut $\frac{120}{512}$ et la proposition C vaut $\frac{15}{64}=\frac{120}{512}$ : toutes deux divisent par $512$ au lieu de $1024$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{15}{128}$ ».`,
    r`**Étape 1 — Utiliser la formule du cas $p=\frac12$.**
Pour $X\sim\mathcal B\left(n\,;\,\frac12\right)$ et tout entier $k$ tel que $0\le k\le n$, on a $P(X=k)=\frac{\binom nk}{2^n}$.

**Étape 2 — Exploiter la symétrie du coefficient binomial.**
Pour tout entier $k$ tel que $0\le k\le n$, on a $\binom nk=\binom{n}{n-k}$. Les deux valeurs $k$ et $n-k$ ont donc la même probabilité : $P(X=k)=P(X=n-k)$. Leur somme vaut $n$, donc leur milieu est $\frac n2$. La loi est symétrique autour de $\frac n2$. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : $n$ est la valeur maximale de $X$, pas le centre de symétrie. La proposition C confond le centre avec la probabilité $p=\frac12$. La proposition D est fausse elle aussi : par exemple, pour $n=4$, la loi est symétrique autour de $2$, et non de $\frac52$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac n2$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(6\,;\,\frac12\right)$ et $k=5$, on a $P(X=5)=\frac{\binom65}{2^6}$.

**Étape 2 — Calculer.**
On a $\binom65=\binom61=6$ et $2^6=64$, donc $P(X=5)=\frac{6}{64}=\frac{3}{32}$.

**Étape 3 — Comparer et conclure.**
La valeur annoncée est $\frac{1}{32}$, qui correspond à $P(X=0)$ ou à $P(X=6)$. Comme $\frac{3}{32}\neq\frac{1}{32}$, l'égalité est fausse.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $X\sim\mathcal B\left(10\,;\,\frac12\right)$, la symétrie donne $P(X=k)=P(X=10-k)$ pour tout entier $k$ tel que $0\le k\le 10$. Avec $k=7$, on obtient $P(X=7)=P(X=3)$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On a $P(X=7)=\frac{\binom{10}{7}}{2^{10}}=\frac{120}{1024}=\frac{15}{128}$. La proposition B est vraie. De plus, $P(X=5)=\frac{\binom{10}{5}}{1024}=\frac{252}{1024}=\frac{63}{256}$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $P(X=2)=\frac{\binom{10}{2}}{1024}=\frac{45}{1024}$, et non $\frac{15}{128}$. La proposition D est fausse : $\frac{15}{128}$ est la probabilité de $X=3$ ou de $X=7$, pas celle de $X=2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=7)=P(X=3)$ », la proposition B : « $P(X=7)=\frac{15}{128}$ » et la proposition C : « $P(X=5)=\frac{63}{256}$ ».`,
    r`**Étape 1 — Écrire la somme des trois probabilités.**
Pour $X\sim\mathcal B\left(8\,;\,\frac12\right)$, l'événement $X\ge 6$ est la réunion disjointe des événements $X=6$, $X=7$ et $X=8$. Donc $P(X\ge 6)=P(X=6)+P(X=7)+P(X=8)$.

**Étape 2 — Calculer chaque terme.**
Avec $2^8=256$, on a $\binom86=28$, $\binom87=8$ et $\binom88=1$. Donc $P(X\ge 6)=\frac{28+8+1}{256}=\frac{37}{256}$.

**Étape 3 — Écrire en décimal.**
On obtient $P(X\ge 6)=\frac{37}{256}=0{,}14453125$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}14453125}$.`,
  ],
  "tle-probabilites-p5-s3": [
    r`**Étape 1 — Passer à l'événement contraire.**
Pour $X\sim\mathcal B(n\,;\,p)$ et un entier $a$ tel que $0\le a\le n$, l'événement contraire de « $X\ge a$ » est « $X<a$ ». Comme $X$ ne prend que des valeurs entières, « $X<a$ » équivaut à « $X\le a-1$ ».

**Étape 2 — Écrire la probabilité.**
On a donc $P(X\ge a)=1-P(X<a)=1-P(X\le a-1)$. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $1-P(X\le a)=P(X\ge a+1)$, qui n'est pas la bonne probabilité. La proposition C est le complémentaire lui-même, et non la probabilité cherchée. La proposition D est fausse : il faut retirer toutes les valeurs inférieures à $a$, et pas seulement la valeur $a$.

> **Conclusion.** La bonne réponse est la proposition B : « $1-P(X\le a-1)$ ».`,
    r`**Étape 1 — Utiliser le complémentaire.**
Pour $X\sim\mathcal B(4\,;\,0{,}3)$, l'événement « $X\ge 1$ » est le contraire de « $X=0$ ». Donc $P(X\ge 1)=1-P(X=0)$.

**Étape 2 — Calculer $P(X=0)$.**
On a $P(X=0)=\binom40\times 0{,}3^0\times 0{,}7^4=0{,}7^4=0{,}2401$.

**Étape 3 — Conclure.**
On obtient $P(X\ge 1)=1-0{,}2401=0{,}7599$. Ce résultat est bien compris entre $0$ et $1$, et il est proche de $1$ car il est très probable d'obtenir au moins un succès.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}7599}$.`,
    r`**Étape 1 — Écrire le complémentaire.**
Pour $X\sim\mathcal B(3\,;\,0{,}4)$, l'événement « $X\ge 1$ » est le contraire de « $X=0$ ». On a donc $P(X\ge 1)=1-P(X=0)$.

**Étape 2 — Calculer $P(X=0)$.**
$P(X=0)=\binom30\times 0{,}4^0\times 0{,}6^3=0{,}6^3=0{,}216$. Ainsi $P(X\ge 1)=1-0{,}6^3=0{,}784$.

**Étape 3 — Conclure.**
La formule proposée dans l'énoncé est bien celle du complémentaire. L'égalité annoncée est vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal B(n\,;\,p)$, l'événement « $X\ge 1$ » est le contraire de « $X=0$ », et $P(X=0)=\binom n0 p^0(1-p)^n=(1-p)^n$. Donc $P(X\ge 1)=1-(1-p)^n$ : la proposition A est vraie. De même, le contraire de « $X\ge a$ » est « $X\le a-1$ », donc $P(X\ge a)=1-P(X\le a-1)$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $0\le a\le b\le n$, l'événement « $a\le X\le b$ » est réalisé lorsque $X\le b$ mais pas lorsque $X\le a-1$. Donc $P(a\le X\le b)=P(X\le b)-P(X\le a-1)$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Dans la proposition D, on retire $P(X\le a)$ au lieu de $P(X\le a-1)$ : la valeur $X=a$ est alors exclue à tort. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X\ge 1)=1-(1-p)^n$ », la proposition B : « $P(X\ge a)=1-P(X\le a-1)$ » et la proposition C : « $P(a\le X\le b)=P(X\le b)-P(X\le a-1)$ ».`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
Les $5$ épreuves sont identiques et indépendantes, avec une probabilité de succès $p=0{,}8$ : la variable $X$, nombre de réussites, suit donc la loi binomiale $\mathcal B(5\,;\,0{,}8)$.

**Étape 2 — Appliquer la formule pour $k=5$.**
On a $P(X=5)=\binom55\times 0{,}8^5\times 0{,}2^0$. Or $\binom55=1$ et $0{,}2^0=1$, donc $P(X=5)=0{,}8^5$.

**Étape 3 — Calculer.**
On obtient $P(X=5)=0{,}8^5=0{,}32768$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}32768}$.`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
Pour chaque question, une seule des $5$ réponses est correcte, donc $p=\frac15=0{,}2$ et $1-p=0{,}8$. Les réponses sont indépendantes et identiques : $X$, nombre de bonnes réponses, suit la loi binomiale $\mathcal B(4\,;\,0{,}2)$.

**Étape 2 — Appliquer la formule.**
$P(X=2)=\binom42\times 0{,}2^2\times 0{,}8^2$. On a $\binom42=6$, $0{,}2^2=0{,}04$ et $0{,}8^2=0{,}64$. Donc $P(X=2)=6\times 0{,}04\times 0{,}64=0{,}1536$. La proposition A est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition B vaut seulement $0{,}2^2$. La proposition C ne correspond à aucun calcul correct. La proposition D vaut $0{,}2^2\times 0{,}8^2=0{,}0256$ : c'est la probabilité d'une configuration précise, obtenue en oubliant le coefficient binomial $6$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}1536$ ».`,
    r`**Étape 1 — Décomposer l'événement.**
Pour $X\sim\mathcal B(4\,;\,0{,}4)$, l'événement « $X\le 2$ » est la réunion disjointe des événements $X=0$, $X=1$ et $X=2$. Donc $P(X\le 2)=P(X=0)+P(X=1)+P(X=2)$.

**Étape 2 — Calculer chaque probabilité.**
On a $p=0{,}4$ et $1-p=0{,}6$. Ainsi $P(X=0)=0{,}6^4=0{,}1296$, $P(X=1)=\binom41\times 0{,}4\times 0{,}6^3=4\times 0{,}4\times 0{,}216=0{,}3456$ et $P(X=2)=\binom42\times 0{,}4^2\times 0{,}6^2=6\times 0{,}16\times 0{,}36=0{,}3456$.

**Étape 3 — Additionner.**
On obtient $P(X\le 2)=0{,}1296+0{,}3456+0{,}3456=0{,}8208$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}8208}$.`,
    r`**Étape 1 — Utiliser le complémentaire.**
Pour $X\sim\mathcal B(6\,;\,0{,}3)$, l'événement « $X\ge 1$ » est le contraire de « $X=0$ ». Donc $P(X\ge 1)=1-P(X=0)$.

**Étape 2 — Calculer $P(X=0)$.**
On a $P(X=0)=\binom60\times 0{,}3^0\times 0{,}7^6=1\times 1\times 0{,}7^6=0{,}7^6$. Ainsi $P(X\ge 1)=1-0{,}7^6$.

**Étape 3 — Conclure.**
La formule proposée est exactement celle du complémentaire. L'égalité annoncée est vraie. On peut vérifier numériquement : $0{,}7^6=0{,}117649$, donc $P(X\ge 1)=0{,}882351$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $X\sim\mathcal B(4\,;\,0{,}25)$, on a $1-p=0{,}75$. Pour $k=0$ : $P(X=0)=\binom40\times 0{,}25^0\times 0{,}75^4=0{,}31640625$. La proposition A est vraie. Alors $P(X\ge 1)=1-P(X=0)=1-0{,}31640625=0{,}68359375$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $k=1$ : $P(X=1)=\binom41\times 0{,}25\times 0{,}75^3=4\times 0{,}25\times 0{,}421875=0{,}421875$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $P(X\ge 2)=1-P(X=0)-P(X=1)=1-0{,}31640625-0{,}421875=0{,}26171875$. La valeur $0{,}73828125$ annoncée est en fait $P(X\le 1)$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=0{,}31640625$ », la proposition B : « $P(X\ge 1)=0{,}68359375$ » et la proposition C : « $P(X=1)=0{,}421875$ ».`,
    r`**Étape 1 — Décomposer l'événement.**
Pour $X\sim\mathcal B(6\,;\,0{,}4)$, l'événement « $X\ge 5$ » est la réunion disjointe des événements $X=5$ et $X=6$. Donc $P(X\ge 5)=P(X=5)+P(X=6)$.

**Étape 2 — Calculer chaque terme.**
On a $P(X=5)=\binom65\times 0{,}4^5\times 0{,}6^1=6\times 0{,}01024\times 0{,}6=0{,}036864$ et $P(X=6)=\binom66\times 0{,}4^6=0{,}004096$.

**Étape 3 — Additionner.**
On obtient $P(X\ge 5)=0{,}036864+0{,}004096=0{,}04096$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}04096}$.`,
    r`**Étape 1 — Décomposer l'événement.**
Pour $X\sim\mathcal B(8\,;\,0{,}7)$, l'événement « $X\ge 7$ » est la réunion disjointe des événements $X=7$ et $X=8$. Donc $P(X\ge 7)=P(X=7)+P(X=8)$.

**Étape 2 — Calculer chaque terme.**
On a $1-p=0{,}3$. Ainsi $P(X=7)=\binom87\times 0{,}7^7\times 0{,}3=8\times 0{,}0823543\times 0{,}3=0{,}19765032$ et $P(X=8)=0{,}7^8=0{,}05764801$.

**Étape 3 — Additionner.**
On obtient $P(X\ge 7)=0{,}19765032+0{,}05764801=0{,}25529833$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25529833}$.`,
    r`**Étape 1 — Décomposer l'événement.**
Pour $X\sim\mathcal B(5\,;\,0{,}6)$, l'événement « $X\le 1$ » est la réunion disjointe des événements $X=0$ et $X=1$. Donc $P(X\le 1)=P(X=0)+P(X=1)$.

**Étape 2 — Calculer chaque terme.**
On a $1-p=0{,}4$. Ainsi $P(X=0)=0{,}4^5=0{,}01024$ et $P(X=1)=\binom51\times 0{,}6\times 0{,}4^4=5\times 0{,}6\times 0{,}0256=0{,}0768$. Donc $P(X\le 1)=0{,}01024+0{,}0768=0{,}08704$. La proposition C est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A vaut seulement $P(X=0)$ et la proposition B seulement $P(X=1)$. La proposition D vaut $1-0{,}08704=0{,}91296$, qui est $P(X\ge 2)$ et non $P(X\le 1)$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}08704$ ».`,
    r`**Étape 1 — Calculer $P(X\ge 3)$ par décomposition.**
Pour $X\sim\mathcal B(5\,;\,0{,}4)$, l'événement « $X\ge 3$ » est la réunion disjointe des événements $X=3$, $X=4$ et $X=5$. On a $1-p=0{,}6$, donc $P(X=3)=\binom53\times 0{,}4^3\times 0{,}6^2=10\times 0{,}064\times 0{,}36=0{,}2304$, $P(X=4)=\binom54\times 0{,}4^4\times 0{,}6=5\times 0{,}0256\times 0{,}6=0{,}0768$ et $P(X=5)=\binom55\times 0{,}4^5=0{,}01024$.

**Étape 2 — Additionner.**
On obtient $P(X\ge 3)=0{,}2304+0{,}0768+0{,}01024=0{,}31744$.

**Étape 3 — Comparer avec la valeur annoncée.**
La valeur $0{,}68256$ correspond à $1-0{,}31744$, c'est-à-dire à $P(X\le 2)$ et non à $P(X\ge 3)$. L'égalité est fausse.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $X\sim\mathcal B(6\,;\,0{,}2)$, on a $P(X\ge 1)=1-P(X=0)=1-0{,}8^6=1-0{,}262144=0{,}737856$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On calcule $P(X=0)=0{,}8^6=0{,}262144$, $P(X=1)=6\times 0{,}2\times 0{,}8^5=0{,}393216$ et $P(X=2)=15\times 0{,}04\times 0{,}8^4=0{,}24576$. Donc $P(X\le 2)=0{,}262144+0{,}393216+0{,}24576=0{,}90112$ : la proposition B est vraie. Par complémentaire, $P(X\ge 3)=1-P(X\le 2)=1-0{,}90112=0{,}09888$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $P(X\ge 2)=1-P(X=0)-P(X=1)=1-0{,}262144-0{,}393216=0{,}34464$, et non $0{,}09888$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X\ge 1)=0{,}737856$ », la proposition B : « $P(X\le 2)=0{,}90112$ » et la proposition C : « $P(X\ge 3)=0{,}09888$ ».`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
Les $4$ lancers sont identiques et indépendants, avec une probabilité de réussite $p=0{,}75$ : la variable $X$, nombre de réussites, suit la loi binomiale $\mathcal B(4\,;\,0{,}75)$.

**Étape 2 — Décomposer l'événement.**
L'événement « $X\ge 3$ » est la réunion disjointe des événements $X=3$ et $X=4$. Donc $P(X\ge 3)=P(X=3)+P(X=4)$.

**Étape 3 — Calculer.**
On a $1-p=0{,}25$, $P(X=3)=\binom43\times 0{,}75^3\times 0{,}25=4\times 0{,}421875\times 0{,}25=0{,}421875$ et $P(X=4)=0{,}75^4=0{,}31640625$. Donc $P(X\ge 3)=0{,}421875+0{,}31640625=0{,}73828125$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}73828125}$.`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
À chaque lancer, la probabilité d'obtenir un six vaut $p=\frac16$. Les $6$ lancers sont identiques et indépendants : $X$, nombre de six obtenus, suit la loi binomiale $\mathcal B\left(6\,;\,\frac16\right)$.

**Étape 2 — Passer par le complémentaire.**
L'événement « obtenir au moins un six » est le contraire de « n'obtenir aucun six », c'est-à-dire « $X=0$ ». Donc $P(X\ge 1)=1-P(X=0)$.

**Étape 3 — Calculer et choisir la proposition.**
On a $P(X=0)=\binom60\left(\frac16\right)^0\left(\frac56\right)^6=\left(\frac56\right)^6$. Donc $P(X\ge 1)=1-\left(\frac56\right)^6$, ce qui correspond à la proposition D. La proposition A donne $P(X=0)$, les propositions B et C donnent $\frac16$.

> **Conclusion.** La bonne réponse est la proposition D : « $1-\left(\frac56\right)^6$ ».`,
    r`**Étape 1 — Utiliser l'événement contraire.**
Pour $X\sim\mathcal B(n\,;\,p)$, l'événement « obtenir au moins un succès » est « $X\ge 1$ ». Son contraire est « $X=0$ », c'est-à-dire « aucun succès ». Donc $P(X\ge 1)=1-P(X=0)$.

**Étape 2 — Calculer $P(X=0)$.**
On a $P(X=0)=\binom n0 p^0(1-p)^n=(1-p)^n$. Ainsi $P(X\ge 1)=1-(1-p)^n$. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse, car c'est $1-p^n$ qui interviendrait pour la probabilité d'au moins un échec. La proposition C donne $P(X=0)$. La proposition D retire seulement $P(X=1)$ du total et donne donc $P(X\ge 2)$, pas $P(X\ge 1)$.

> **Conclusion.** La bonne réponse est la proposition B : « $1-(1-p)^n$ ».`,
    r`**Étape 1 — Passer au complémentaire.**
Pour $X\sim\mathcal B(4\,;\,0{,}3)$, l'événement « $X\ge 2$ » est le contraire de « $X\le 1$ ». Donc $P(X\ge 2)=1-P(X=0)-P(X=1)$.

**Étape 2 — Calculer $P(X=0)$ et $P(X=1)$.**
On a $1-p=0{,}7$, donc $P(X=0)=0{,}7^4=0{,}2401$ et $P(X=1)=\binom41\times 0{,}3\times 0{,}7^3=4\times 0{,}3\times 0{,}343=0{,}4116$. Alors $P(X\le 1)=0{,}2401+0{,}4116=0{,}6517$.

**Étape 3 — Conclure.**
On obtient $P(X\ge 2)=1-0{,}6517=0{,}3483$. La valeur $0{,}6517$ annoncée est celle de $P(X\le 1)$, pas celle de $P(X\ge 2)$. L'égalité est fausse.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $X\sim\mathcal B(4\,;\,0{,}8)$, on a $P(X=4)=\binom44\times 0{,}8^4\times 0{,}2^0=0{,}8^4=0{,}4096$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On a $P(X\ge 1)=1-P(X=0)=1-0{,}2^4=1-0{,}0016=0{,}9984$ : la proposition B est vraie. De plus, $P(X\ge 3)=P(X=3)+P(X=4)=\binom43\times 0{,}8^3\times 0{,}2+0{,}4096=4\times 0{,}512\times 0{,}2+0{,}4096=0{,}4096+0{,}4096=0{,}8192$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On calcule $P(X\ge 2)=1-P(X=0)-P(X=1)$. Or $P(X=1)=\binom41\times 0{,}8\times 0{,}2^3=4\times 0{,}8\times 0{,}008=0{,}0256$. Donc $P(X\ge 2)=1-0{,}0016-0{,}0256=0{,}9728$, et non $0{,}8192$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=4)=0{,}4096$ », la proposition B : « $P(X\ge 1)=0{,}9984$ » et la proposition C : « $P(X\ge 3)=0{,}8192$ ».`,
    r`**Étape 1 — Reconnaître la loi de $X$.**
L'urne contient $3+5=8$ boules, dont $3$ boules rouges. Comme les tirages sont effectués avec remise, la probabilité d'obtenir une boule rouge vaut $p=\frac38$ à chaque tirage, et les $4$ tirages sont indépendants. Donc $X\sim\mathcal B\left(4\,;\,\frac38\right)$.

**Étape 2 — Passer par le complémentaire.**
L'événement « obtenir au moins une boule rouge » est le contraire de « n'obtenir aucune boule rouge », c'est-à-dire « $X=0$ ». Donc $P(X\ge 1)=1-P(X=0)$.

**Étape 3 — Calculer.**
On a $P(X=0)=\left(\frac58\right)^4=\frac{625}{4096}$, donc $P(X\ge 1)=1-\frac{625}{4096}=\frac{3471}{4096}=0{,}847412109375$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}847412109375}$.`,
  ],
  "tle-probabilites-p6-s0": [
    r`**Étape 1 — Rappeler la formule de l'espérance.**
Pour $X\sim\mathcal B(n\,;\,p)$, on sait que $E(X)=np$. La formule s'applique ici avec $n=20$ répétitions indépendantes et $p=0,3$ probabilité de succès à chaque épreuve.

**Étape 2 — Effectuer le calcul.**
On obtient $E(X)=20\times 0,3=20\times\frac{3}{10}=2\times 3=6$.

**Étape 3 — Conclure.**
L'espérance vaut $6$. En moyenne, il y a $6$ succès sur $20$ épreuves.

> **Conclusion.** On a $E(X)=\boxed{6}$.`,
    r`**Étape 1 — Identifier la loi.**
La variable $X$ suit la loi binomiale de paramètres $n$ et $p$ : elle compte le nombre de succès lors de $n$ épreuves de Bernoulli indépendantes de probabilité de succès $p$.

**Étape 2 — Appliquer le théorème du cours.**
Le théorème énonce que si $X\sim\mathcal B(n\,;\,p)$, alors $E(X)=np$. On peut retrouver ce résultat en écrivant $X$ comme somme de $n$ variables de Bernoulli indépendantes, puis en utilisant la linéarité de l'espérance.

**Étape 3 — Conclure.**
La formule annoncée est exacte. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler la formule de la variance.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $V(X)=np(1-p)$. Ici $n=10$ et $p=0,4$, donc la probabilité d'échec vaut $1-p=0,6$.

**Étape 2 — Calculer.**
On obtient $V(X)=10\times 0,4\times 0,6=4\times 0,6=2,4$.

**Étape 3 — Choisir la proposition.**
La variance vaut $2,4$. Les valeurs $4$, $0,24$ et $0,6$ ne correspondent pas. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2,4$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $X\sim\mathcal B(50\,;\,0,2)$, donc $n=50$ et $p=0,2$. La probabilité d'échec est $1-p=0,8$.

**Étape 2 — Appliquer la formule.**
La variance d'une loi binomiale est $V(X)=np(1-p)$. On calcule d'abord $np=50\times 0,2=10$, puis on multiplie par $0,8$ :
$$V(X)=50\times 0,2\times 0,8=10\times 0,8=8.$$

**Étape 3 — Conclure.**
La variance vaut $8$, et l'écart type correspondant est $\sqrt 8=2\sqrt 2$.

> **Conclusion.** On a $V(X)=\boxed{8}$.`,
    r`**Étape 1 — Rappeler la définition de l'écart type.**
L'écart type $\sigma(X)$ est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}$.

**Étape 2 — Appliquer à la loi binomiale.**
Comme $V(X)=np(1-p)$, on obtient $\sigma(X)=\sqrt{np(1-p)}$. Les propositions $np(1-p)$ et $p(1-p)$ donnent la variance ou une partie seulement, et $np$ donne l'espérance.

**Étape 3 — Choisir la proposition.**
Seule la proposition B donne la bonne expression.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{np(1-p)}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $X\sim\mathcal B(200\,;\,0,45)$, donc $n=200$ épreuves indépendantes et $p=0,45$ probabilité de succès. La valeur de $p$ est inférieure à $1$, donc le modèle est bien valide.

**Étape 2 — Calculer l'espérance.**
La formule $E(X)=np$ donne
$$E(X)=200\times 0,45=200\times\frac{45}{100}=2\times 45=90.$$

**Étape 3 — Conclure.**
L'espérance vaut $90$ : en moyenne, $90$ des $200$ épreuves donnent un succès. La variance vaudrait $200\times 0,45\times 0,55$, mais elle n'est pas demandée ici.

> **Conclusion.** On a $E(X)=\boxed{90}$.`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal B(12\,;\,0,25)$, on a $n=12$ et $p=0,25$, donc $1-p=0,75$. La formule $V(X)=np(1-p)$ donne
$$V(X)=12\times 0,25\times(1-0,25)=12\times 0,25\times 0,75.$$

**Étape 2 — Effectuer le produit.**
Or $12\times 0,25=3$, donc $V(X)=3\times 0,75=2,25$. La valeur obtenue correspond exactement à celle de l'énoncé.

**Étape 3 — Conclure.**
L'affirmation est exacte. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer d'abord la variance.**
Pour $X\sim\mathcal B(30\,;\,0,5)$, on a $V(X)=30\times 0,5\times 0,5=30\times 0,25=7,5$.

**Étape 2 — Prendre la racine carrée.**
L'écart type vaut $\sigma(X)=\sqrt{V(X)}=\sqrt{7,5}$. Les valeurs $7,5$ et $15$ sont des variances ou des produits, pas des écarts types.

**Étape 3 — Choisir la proposition.**
Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{7,5}$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal B(100\,;\,0,16)$, on a $V(X)=np(1-p)$ avec $n=100$ et $p=0,16$. La probabilité d'échec vaut donc $1-p=0,84$.

**Étape 2 — Calculer.**
On regroupe $np=100\times 0,16=16$, puis on multiplie par $0,84$ :
$$V(X)=100\times 0,16\times 0,84=16\times 0,84=13,44.$$

**Étape 3 — Conclure.**
La variance vaut $13,44$, et l'écart type est $\sqrt{13,44}\approx 3,666$.

> **Conclusion.** On a $V(X)=\boxed{13.44}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : le théorème du cours énonce $V(X)=np(1-p)$ pour $X\sim\mathcal B(n\,;\,p)$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : l'écart type est la racine carrée de la variance, donc $\sigma(X)=\sqrt{np(1-p)}$ et non $np(1-p)$. Fausse. C : pour $X\sim\mathcal B(10\,;\,0,5)$, $E(X)=10\times 0,5=5$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $V(X)=10\times 0,5\times 0,5=10\times 0,25=2,5$. Vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)=np(1-p)$. », la proposition C : « Si $X\sim\mathcal B(10\,;\,0,5)$, alors $E(X)=5$. » et la proposition D : « Si $X\sim\mathcal B(10\,;\,0,5)$, alors $V(X)=2,5$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $X\sim\mathcal B(60\,;\,\frac{1}{3})$, donc $n=60$ épreuves indépendantes et $p=\frac{1}{3}$ est la probabilité de succès à chaque épreuve. On a bien $0\le p\le 1$.

**Étape 2 — Calculer l'espérance.**
La formule du cours $E(X)=np$ donne
$$E(X)=60\times\frac{1}{3}=\frac{60}{3}=20.$$
On peut aussi écrire $60\times\frac13=20$ en simplifiant $60$ par $3$.

**Étape 3 — Conclure.**
L'espérance vaut $20$ : en moyenne, on compte $20$ succès sur $60$ épreuves. La variance vaudrait $60\times\frac13\times\frac23=\frac{40}{3}$, mais elle n'est pas demandée.

> **Conclusion.** On a $E(X)=\boxed{20}$.`,
    r`**Étape 1 — Étudier le facteur $p(1-p)$.**
Pour $X\sim\mathcal B(n\,;\,p)$, la variance est $V(X)=np(1-p)$. Ce produit est positif si $0<p<1$, mais il s'annule lorsque $p=0$ ou $p=1$.

**Étape 2 — Donner un contre-exemple.**
Si $p=0$, alors $V(X)=n\times 0\times 1=0$. De même, si $p=1$, alors $V(X)=n\times 1\times 0=0$. La variance n'est donc pas toujours strictement positive.

**Étape 3 — Conclure.**
L'affirmation est fausse : la variance peut être nulle.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer l'espérance.**
Pour $X\sim\mathcal B(40\,;\,0,3)$, on a $E(X)=40\times 0,3=12$.

**Étape 2 — Calculer la variance puis l'écart type.**
La variance vaut $V(X)=40\times 0,3\times 0,7=12\times 0,7=8,4$. L'écart type est donc $\sigma(X)=\sqrt{V(X)}=\sqrt{8,4}$.

**Étape 3 — Choisir la proposition.**
Le couple correct est $(12\,;\,\sqrt{8,4})$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $(12\,;\,\sqrt{8,4})$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $X\sim\mathcal B(100\,;\,0,35)$, donc $n=100$ et $p=0,35$. La probabilité d'échec vaut $1-p=0,65$.

**Étape 2 — Calculer la variance.**
On applique $V(X)=np(1-p)$ en commençant par $np=100\times 0,35=35$ :
$$V(X)=100\times 0,35\times 0,65=35\times 0,65=22,75.$$

**Étape 3 — Conclure.**
La variance vaut $22,75$, et l'écart type correspondant est $\sqrt{22,75}\approx 4,77$.

> **Conclusion.** On a $V(X)=\boxed{22.75}$.`,
    r`**Étape 1 — Tester la proposition A.**
A : pour $\mathcal B(12\,;\,0,5)$, $V(X)=12\times 0,5\times 0,5=3\ne 6$.

**Étape 2 — Tester la proposition B.**
B : pour $\mathcal B(24\,;\,0,5)$, $V(X)=24\times 0,5\times 0,5=24\times 0,25=6$. Vraie.

**Étape 3 — Tester C et D.**
C : pour $\mathcal B(10\,;\,0,6)$, $V(X)=10\times 0,6\times 0,4=2,4\ne 6$. Fausse. D : pour $\mathcal B(25\,;\,0,4)$, $V(X)=25\times 0,4\times 0,6=10\times 0,6=6$. Vraie. Les lois de variance $6$ sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $X\sim\mathcal B(24\,;\,0,5)$ » et la proposition D : « $X\sim\mathcal B(25\,;\,0,4)$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B(80\,;\,0,65)$, on a $n=80$ et $p=0,65$. La probabilité d'échec vaut donc $1-p=0,35$ et
$$V(X)=80\times 0,65\times 0,35.$$

**Étape 2 — Calculer.**
On regroupe d'abord $80\times 0,65=52$, puis on multiplie par $0,35$ : $52\times 0,35=18,2$.

**Étape 3 — Conclure.**
La variance vaut $18,2$, et l'écart type est $\sqrt{18,2}\approx 4,27$.

> **Conclusion.** On a $V(X)=\boxed{18.2}$.`,
    r`**Étape 1 — Utiliser l'identité sur $p(1-p)$.**
Pour tout réel $p$, on a
$$p(1-p)=\frac14-\left(p-\frac12\right)^2\le \frac14,$$
car un carré est toujours positif ou nul.

**Étape 2 — Multiplier par $n$.**
Comme $n>0$, en multipliant par $n$ on obtient $np(1-p)\le \frac{n}{4}$. Or $V(X)=np(1-p)$, donc $V(X)\le\frac{n}{4}$.

**Étape 3 — Conclure.**
L'inégalité annoncée est vraie pour toute loi binomiale.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la variance en fonction de $p$.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $V(X)=np(1-p)=n\,p(1-p)$. À $n$ fixé, il faut maximiser $p(1-p)$.

**Étape 2 — Utiliser la forme canonique.**
On a $p(1-p)=\frac14-\left(p-\frac12\right)^2$. Cette expression est maximale lorsque le carré est nul, c'est-à-dire lorsque $p=\frac12$. Le maximum vaut alors $n\times\frac14=\frac{n}{4}$.

**Étape 3 — Choisir la proposition.**
La variance est maximale pour $p=\frac12$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $p=\frac{1}{2}$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : le cours donne $E(X)=np$ pour $X\sim\mathcal B(n\,;\,p)$. Vraie. B : le cours donne $V(X)=np(1-p)$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : l'écart type est la racine carrée de la variance, donc $\sigma(X)=\sqrt{np(1-p)}$ et non $np(1-p)$. Fausse.

**Étape 3 — Vérifier la proposition D.**
D : si $p=0$, alors $V(X)=n\times 0\times 1=0$ ; si $p=1$, alors $V(X)=n\times 1\times 0=0$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=np$. », la proposition B : « $V(X)=np(1-p)$. » et la proposition D : « $V(X)=0$ si $p=0$ ou $p=1$. ».`,
    r`**Étape 1 — Exprimer $V(X)$ avec $E(X)$.**
On sait que $E(X)=np=12$ et $V(X)=np(1-p)=3$. Comme $np=E(X)$, on a
$$V(X)=E(X)(1-p).$$

**Étape 2 — Résoudre en $p$.**
En remplaçant, $12(1-p)=3$, donc $1-p=\frac{3}{12}=\frac14$. Ainsi $p=1-\frac14=\frac34=0,75$.

**Étape 3 — Vérifier et conclure.**
On a alors $n=\frac{12}{0,75}=16$, entier, donc la loi $\mathcal B(16\,;\,0,75)$ convient bien. La valeur cherchée est $p=0,75$.

> **Conclusion.** On a $p=\boxed{0.75}$.`,
  ],
  "tle-probabilites-p6-s1": [
    r`**Étape 1 — Rappeler la formule de l'espérance.**
Pour $X\sim\mathcal B(n\,;\,p)$, l'espérance vaut $E(X)=np$. Ici le nombre d'épreuves est $n=80$ et la probabilité de succès à chaque épreuve est $p=0,2$.

**Étape 2 — Calculer.**
On obtient
$$E(X)=80\times 0,2=80\times\frac{2}{10}=16.$$
Le résultat est cohérent : il est compris entre $0$ et $n=80$.

**Étape 3 — Interpréter et conclure.**
En répétant un grand nombre de fois le schéma de Bernoulli, la moyenne des nombres de succès observés se rapproche de $16$ : sur $80$ épreuves, on observe en moyenne $16$ succès.

> **Conclusion.** On a $E(X)=\boxed{16}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour une loi binomiale $X\sim\mathcal B(n\,;\,p)$, le cours donne $E(X)=np$, où $n$ est le nombre d'épreuves et $p$ la probabilité de succès à chaque épreuve.

**Étape 2 — Interpréter le produit.**
Le produit $np$ s'obtient en répétant $n$ fois une épreuve dont la probabilité de succès est $p$ : en moyenne, le nombre de succès est $n$ multiplié par $p$.

**Étape 3 — Conclure.**
L'espérance $np$ est bien le nombre moyen de succès. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal B(200\,;\,0,3)$, on a
$$V(X)=200\times 0,3\times(1-0,3)=200\times 0,3\times 0,7=42.$$

**Étape 2 — Prendre la racine carrée.**
L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}=\sqrt{42}$. Les valeurs $60$ et $42$ sont respectivement l'espérance et la variance, et $\sqrt{60}$ ne correspond pas.

**Étape 3 — Choisir la proposition.**
Seule la proposition C donne $\sigma(X)=\sqrt{42}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{42}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $X\sim\mathcal B(400\,;\,0,5)$, donc $n=400$ et $p=0,5$. La probabilité d'échec vaut aussi $1-p=0,5$.

**Étape 2 — Appliquer la formule de la variance.**
La variance d'une loi binomiale est $np(1-p)$. Ainsi
$$V(X)=400\times 0,5\times 0,5=400\times 0,25=100.$$

**Étape 3 — Conclure.**
La variance vaut $100$, et l'écart type correspondant vaut $\sqrt{100}=10$.

> **Conclusion.** On a $V(X)=\boxed{100}$.`,
    r`**Étape 1 — Rappeler la définition de l'écart type.**
L'écart type d'une variable aléatoire est la racine carrée de sa variance. Pour $X\sim\mathcal B(n\,;\,p)$, il vaut $\sigma(X)=\sqrt{np(1-p)}$.

**Étape 2 — Interpréter cette grandeur.**
L'écart type mesure la dispersion autour de l'espérance $np$ : il donne un ordre de grandeur des écarts entre les valeurs observées de $X$ et le nombre moyen de succès $np$. Il n'est ni le nombre moyen de succès, ni une probabilité, ni une constante égale à $\frac n4$.

**Étape 3 — Choisir la proposition.**
Seule la proposition A décrit correctement ce rôle.

> **Conclusion.** La bonne réponse est la proposition A : « Il donne un ordre de grandeur de l'écart entre $X$ et son espérance $np$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $X\sim\mathcal B(50\,;\,0,2)$, donc $n=50$ et $p=0,2$. La probabilité d'échec vaut $1-p=0,8$.

**Étape 2 — Calculer la variance.**
On applique $V(X)=np(1-p)$ :
$$V(X)=50\times 0,2\times 0,8=10\times 0,8=8.$$
On peut vérifier que $E(X)=50\times 0,2=10$.

**Étape 3 — Conclure.**
La variance vaut $8$, et l'écart type vaut $\sqrt 8=2\sqrt 2\approx 2,828$.

> **Conclusion.** On a $V(X)=\boxed{8}$.`,
    r`**Étape 1 — Majorer le facteur commun.**
Pour $X\sim\mathcal B(n\,;\,p)$, la variance est $V(X)=n\,p(1-p)$. À $n$ fixé, étudier la dispersion revient à étudier $p(1-p)$.

**Étape 2 — Utiliser la forme canonique.**
On a
$$p(1-p)=\frac14-\left(p-\frac12\right)^2.$$
Comme un carré est positif ou nul, cette expression est maximale lorsque $p-\frac12=0$, c'est-à-dire $p=\frac12$.

**Étape 3 — Conclure.**
La dispersion est maximale quand succès et échec sont équiprobables. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'espérance de $X$.**
Pour $X\sim\mathcal B(20\,;\,0,4)$, on a $E(X)=20\times 0,4=8$.

**Étape 2 — Utiliser la linéarité de l'espérance.**
Pour $Y=3X-2$, on a $E(Y)=3E(X)-2$. En remplaçant : $E(Y)=3\times 8-2=24-2=22$.

**Étape 3 — Choisir la proposition.**
L'espérance de $Y$ vaut $22$. Les valeurs $24$, $18$ et $20$ ne conviennent pas : $24$ oublie la constante, $18$ et $20$ sont sans justification. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $22$ ».`,
    r`**Étape 1 — Calculer la variance de $X$.**
Pour $X\sim\mathcal B(20\,;\,0,4)$, on a
$$V(X)=20\times 0,4\times(1-0,4)=20\times 0,4\times 0,6=4,8.$$

**Étape 2 — Appliquer la formule de la variance affine.**
Si $Y=aX+b$, alors $V(Y)=a^2V(X)$ : la constante $b$ ne modifie pas la variance et le coefficient $a$ est élevé au carré. Ici $a=3$ et $b=-2$, donc
$$V(Y)=3^2\times V(X)=9\times 4,8=43,2.$$

**Étape 3 — Conclure.**
La variance de $Y$ vaut $43,2$, et non $3V(X)=14,4$.

> **Conclusion.** On a $V(Y)=\boxed{43.2}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
A : la constante $-2$ ne modifie pas la variance et le coefficient $3$ est élevé au carré, donc $V(Y)=9V(X)$. Vraie. D : la constante $-2$ ne modifie pas l'espérance, donc $E(Y)=3E(X)-2$ et non $3E(X)$. Fausse.

**Étape 2 — Vérifier les propositions B et C.**
B : $V(Y)=3V(X)$ est faux, car le coefficient multiplicateur est élevé au carré : $V(3X-2)=9V(X)$. Fausse. C : l'écart type est multiplié par $|a|$, donc $\sigma(Y)=3\sigma(X)$. Vraie.

**Étape 3 — Sélectionner les affirmations vraies.**
Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(Y)=3E(X)-2$. » et la proposition C : « $\sigma(Y)=3\sigma(X)$. ».`,
    r`**Étape 1 — Exprimer $F$ en fonction de $X$.**
On a $F=\frac{X}{100}=\frac{1}{100}X$. Pour une variable $X$ et un réel $a$, on sait que $V(aX)=a^2V(X)$.

**Étape 2 — Calculer la variance de $X$.**
Comme $X\sim\mathcal B(100\,;\,0,3)$,
$$V(X)=100\times 0,3\times 0,7=30\times 0,7=21.$$

**Étape 3 — Calculer $V(F)$ et conclure.**
Ainsi
$$V(F)=\left(\frac{1}{100}\right)^2V(X)=\frac{21}{10\,000}=0,0021.$$
On retrouve bien $\frac{p(1-p)}{n}=\frac{0,3\times 0,7}{100}=0,0021$.

> **Conclusion.** On a $V(F)=\boxed{0.0021}$.`,
    r`**Étape 1 — Rappeler la variance de $F_n$.**
On note $X_n$ le nombre de succès : $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}=\frac1n X_n$.

**Étape 2 — Utiliser la variance d'un multiple.**
Pour une variable $X$ et un réel $a$, $V(aX)=a^2V(X)$. Ici $a=\frac1n$ et $V(X_n)=np(1-p)$, donc
$$V(F_n)=\left(\frac1n\right)^2 np(1-p)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}.$$

**Étape 3 — Conclure.**
La formule annoncée est exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'espérance et l'écart type.**
Pour $X\sim\mathcal B(50\,;\,0,2)$, on a $E(X)=50\times 0,2=10$ et
$$V(X)=50\times 0,2\times 0,8=8, \qquad \sigma(X)=\sqrt 8\approx 2,828.$$

**Étape 2 — Interpréter les deux valeurs.**
En moyenne, on observe donc $10$ succès sur $50$ épreuves, avec des écarts typiques de l'ordre de $2,8$ par rapport à cette moyenne.

**Étape 3 — Écarter les autres propositions.**
Les propositions A et C attribuent la mauvaise espérance, et la proposition D confond variance $8$ et écart type. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « En moyenne $10$ succès sur $50$ épreuves, avec des écarts typiques de l'ordre de $2,8$. ».`,
    r`**Étape 1 — Exprimer $F$ comme multiple de $X$.**
On a $F=\frac{X}{400}=\frac{1}{400}X$, donc $\sigma(F)=\frac{1}{400}\sigma(X)$, car l'écart type est multiplié par la valeur absolue du coefficient.

**Étape 2 — Calculer l'écart type de $X$.**
Pour $X\sim\mathcal B(400\,;\,0,5)$, on a $V(X)=400\times 0,5\times 0,5=100$, donc $\sigma(X)=\sqrt{100}=10$.

**Étape 3 — Conclure.**
Ainsi $\sigma(F)=\frac{10}{400}=0,025$. On retrouve $\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0,25}{400}}=\sqrt{0,000625}=0,025$.

> **Conclusion.** On a $\sigma(F)=\boxed{0.025}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
A : $E(F_n)=E\left(\frac{X_n}{n}\right)=\frac{np}{n}=p$. Vraie. B : $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$. Vraie. C : l'écart type est la racine carrée de la variance, donc $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$. Vraie.

**Étape 2 — Vérifier la proposition D.**
D : la variance de $F_n$ vaut $\frac{p(1-p)}{n}$, qui diminue lorsque $n$ augmente, et non augmente. Fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(F_n)=p$. », la proposition B : « $V(F_n)=\frac{p(1-p)}{n}$. » et la proposition C : « $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$. ».`,
    r`**Étape 1 — Déterminer $n$.**
On a $X\sim\mathcal B(n\,;\,0,4)$ et $E(X)=np=n\times 0,4=12$. Donc $n=\frac{12}{0,4}=30$.

**Étape 2 — Calculer la variance de $X$.**
Ainsi $X\sim\mathcal B(30\,;\,0,4)$, de sorte que
$$V(X)=30\times 0,4\times 0,6=12\times 0,6=7,2.$$

**Étape 3 — Calculer $V(Y)$ et conclure.**
Pour $Y=2X+5$, la constante ne modifie pas la variance et le coefficient est élevé au carré : $V(Y)=2^2V(X)=4\times 7,2=28,8$.

> **Conclusion.** On a $V(Y)=\boxed{28.8}$.`,
    r`**Étape 1 — Utiliser la définition de l'écart type.**
On sait que $\sigma(Y)=\sqrt{V(Y)}$. Or pour $Y=aX+b$, la variance vaut $V(Y)=a^2V(X)$ : la constante $b$ disparaît et le coefficient $a$ est élevé au carré.

**Étape 2 — Prendre la racine carrée.**
On obtient
$$\sigma(Y)=\sqrt{a^2V(X)}=\sqrt{a^2}\,\sqrt{V(X)}=|a|\,\sigma(X),$$
car $\sqrt{a^2}=|a|$ pour tout réel $a$, et notamment si $a<0$.

**Étape 3 — Conclure.**
La formule $\sigma(Y)=|a|\sigma(X)$ est donc exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la forme canonique.**
Pour tout réel $p$, on développe
$$\left(p-\frac12\right)^2=p^2-p+\frac14,$$
d'où $p(1-p)=p-p^2=\frac14-\left(p-\frac12\right)^2$.

**Étape 2 — En déduire l'inégalité et le cas d'égalité.**
Un carré étant positif ou nul, on a $p(1-p)\le\frac14$. L'égalité se produit lorsque le carré est nul, c'est-à-dire lorsque $p=\frac12$. Elle n'a pas lieu pour $p=0$, où $p(1-p)=0$.

**Étape 3 — Choisir la proposition.**
Seule la proposition C énonce l'inégalité correcte et le bon cas d'égalité.

> **Conclusion.** La bonne réponse est la proposition C : « $p(1-p)\le\frac14$, avec égalité pour $p=\frac12$. ».`,
    r`**Étape 1 — Écrire l'écart type de $F_n$.**
Pour $X_n\sim\mathcal B(n\,;\,0,4)$, on a $F_n=\frac{X_n}{n}$ et
$$\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0,4\times 0,6}{n}}=\sqrt{\frac{0,24}{n}}.$$

**Étape 2 — Résoudre l'inégalité.**
On veut $\sqrt{\frac{0,24}{n}}\le 0,05$. Les deux membres étant positifs, on peut élever au carré : $\frac{0,24}{n}\le 0,0025$. Comme $n>0$, cela donne $n\ge\frac{0,24}{0,0025}=96$.

**Étape 3 — Identifier la plus petite valeur entière.**
La plus petite valeur entière convenant est $n=96$ ; pour cette valeur, $\sigma(F_n)=\sqrt{\frac{0,24}{96}}=0,05$.

> **Conclusion.** La valeur minimale est $n=\boxed{96}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $Y=3X-2$, alors $V(Y)=3^2V(X)=9V(X)$, car la constante ne modifie pas la variance. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $E(Y)=E(3X-2)=3E(X)-2$ par linéarité de l'espérance. Vraie. C : $E(F_n)=E\left(\frac{X_n}{n}\right)=\frac{np}{n}=p$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$, et non $np(1-p)$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $X\sim\mathcal B(20\,;\,0,4)$ et $Y=3X-2$, alors $V(Y)=9V(X)$. », la proposition B : « Si $X\sim\mathcal B(20\,;\,0,4)$ et $Y=3X-2$, alors $E(Y)=3E(X)-2$. » et la proposition C : « Si $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors $E(F_n)=p$. ».`,
  ],
  "tle-probabilites-p6-s2": [
    r`**Étape 1 — Calculer la variance de $X$.**
Pour $X\sim\mathcal B(1\,;\,0,3)$, on a $V(X)=p(1-p)=0,3\times 0,7=0,21$.

**Étape 2 — Calculer la variance de $Y$.**
Comme $Y=1-X=-X+1$, la constante ne modifie pas la variance et le coefficient $-1$ est élevé au carré : $V(Y)=(-1)^2V(X)=0,21$.

**Étape 3 — Additionner et conclure.**
Ainsi $V(X)+V(Y)=0,21+0,21=0,42$. On remarque que $X+Y=1$ est constante, donc $V(X+Y)=0$ : l'additivité est ici en défaut.

> **Conclusion.** On a $V(X)+V(Y)=\boxed{0.42}$.`,
    r`**Étape 1 — Énoncer la propriété du cours.**
La variance d'une somme de deux variables aléatoires indépendantes est la somme des variances : si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.

**Étape 2 — Identifier la condition essentielle.**
Cette additivité repose sur l'indépendance de $X$ et $Y$. En l'absence d'indépendance, elle peut être fausse, comme le montre le choix $Y=1-X$.

**Étape 3 — Conclure.**
L'affirmation énonce correctement la propriété valable sous l'hypothèse d'indépendance. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la relation entre $X$ et $Y$.**
On a $Y=1-X$, donc $X+Y=X+(1-X)=1$. La variable $X+Y$ est constante, égale à $1$.

**Étape 2 — Calculer sa variance.**
La variance d'une variable constante est nulle : $V(X+Y)=V(1)=0$. On peut vérifier que $V(X)=0,2\times 0,8=0,16$, donc $V(X)+V(Y)=0,32\ne 0$.

**Étape 3 — Choisir la proposition.**
La valeur obtenue est $0$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Exprimer $X+Y$.**
On a $Y=1-X$, donc $X+Y=X+1-X=1$. La variable $X+Y$ est donc constante et vaut toujours $1$, quelle que soit la valeur prise par $X$.

**Étape 2 — En déduire l'espérance.**
L'espérance d'une constante est égale à cette constante : $E(X+Y)=1$. On peut aussi vérifier que $E(X)=0,4$ et $E(Y)=1-0,4=0,6$, d'où $E(X)+E(Y)=0,4+0,6=1$ : la linéarité de l'espérance donne bien le même résultat.

**Étape 3 — Conclure.**
L'espérance de $X+Y$ vaut $1$. Contrairement à l'espérance, la variance n'est pas additive ici, puisque $X$ et $Y$ ne sont pas indépendantes.

> **Conclusion.** On a $E(X+Y)=\boxed{1}$.

> **Conclusion.** On a $E(X+Y)=\boxed{1}$.`,
    r`**Étape 1 — Exprimer $X+Y$.**
Pour $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$, on a $X+Y=1$ : la variable $X+Y$ est constante.

**Étape 2 — Calculer la variance de $X+Y$.**
Une variable constante a une variance nulle, donc $V(X+Y)=0$. En revanche, $V(X)=p(1-p)$ et $V(Y)=V(1-X)=V(X)=p(1-p)$, d'où $V(X)+V(Y)=2p(1-p)$, qui est strictement positif si $0<p<1$.

**Étape 3 — Choisir la proposition.**
La seule égalité vraie est $V(X+Y)=0$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $V(X+Y)=0$ ».`,
    r`**Étape 1 — Calculer $V(X)$.**
Pour $X\sim\mathcal B(1\,;\,0,6)$, on a $V(X)=p(1-p)=0,6\times 0,4=0,24$.

**Étape 2 — Calculer $V(Y)$.**
Comme $Y=1-X$, on a $V(Y)=V(-X+1)=(-1)^2V(X)=0,24$. La variance est inchangée lorsqu'on remplace $X$ par $1-X$.

**Étape 3 — Additionner et conclure.**
Ainsi $V(X)+V(Y)=0,24+0,24=0,48$. Or $X+Y=1$ est constante, donc $V(X+Y)=0$ : la somme des variances n'est pas la variance de la somme.

> **Conclusion.** On a $V(X)+V(Y)=\boxed{0.48}$.`,
    r`**Étape 1 — Calculer $V(X)$ et $V(Y)$.**
Pour $X\sim\mathcal B(1\,;\,p)$, on a $V(X)=p(1-p)$. Comme $Y=1-X$, on a $V(Y)=(-1)^2V(X)=p(1-p)$.

**Étape 2 — Calculer la variance de la somme.**
Or $X+Y=X+1-X=1$ est constante, donc $V(X+Y)=0$. Ainsi $V(X)+V(Y)=2p(1-p)$.

**Étape 3 — Comparer.**
Pour $0<p<1$, on a $p(1-p)>0$, donc $2p(1-p)>0=V(X+Y)$. L'égalité annoncée est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $V(X)$.**
Pour $X\sim\mathcal B(1\,;\,0,5)$, on a $V(X)=p(1-p)=0,5\times 0,5=0,25$.

**Étape 2 — Calculer $V(Y)$.**
Comme $Y=1-X$, la variance est inchangée par la transformation affine de coefficient $-1$ et de constante $1$ : $V(Y)=0,25$.

**Étape 3 — Choisir la proposition.**
On obtient $V(X)+V(Y)=0,25+0,25=0,5$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $0,5$ ».`,
    r`**Étape 1 — Calculer $V(X)$.**
Pour $X\sim\mathcal B(1\,;\,0,7)$, on a $V(X)=p(1-p)=0,7\times 0,3=0,21$.

**Étape 2 — Calculer $V(Y)$.**
On a $Y=1-X=-X+1$. La constante ne modifie pas la variance et le coefficient $-1$ est élevé au carré : $V(Y)=(-1)^2V(X)=0,21$.

**Étape 3 — Différencier et conclure.**
Ainsi $V(X)-V(Y)=0,21-0,21=0$. Les variables $X$ et $1-X$ ont toujours la même variance.

> **Conclusion.** On a $V(X)-V(Y)=\boxed{0}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : $Y=1-X$ donne $X+Y=X+1-X=1$. Vraie. B : $X+Y$ est constante, donc sa variance est nulle : $V(X+Y)=0$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : $V(X)=p(1-p)$ pour $X\sim\mathcal B(1\,;\,p)$. Comme $Y=1-X$, on a $V(Y)=(-1)^2V(X)=p(1-p)$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $Y$ est entièrement déterminée par $X$, donc $X$ et $Y$ ne sont pas indépendantes. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X+Y=1$. », la proposition B : « $V(X+Y)=0$. » et la proposition C : « $V(X)=V(Y)$. ».`,
    r`**Étape 1 — Calculer $V(X)$.**
Pour $X\sim\mathcal B(1\,;\,0,35)$, on a
$$V(X)=0,35\times(1-0,35)=0,35\times 0,65=0,2275.$$

**Étape 2 — Calculer $V(Y)$.**
Comme $Y=1-X$, la variance est inchangée : $V(Y)=V(X)=0,2275$. En effet, $V(1-X)=(-1)^2V(X)$.

**Étape 3 — Additionner et conclure.**
On obtient $V(X)+V(Y)=2\times 0,2275=0,455$. Pourtant $V(X+Y)=V(1)=0$ : l'égalité d'additivité n'est pas satisfaite.

> **Conclusion.** On a $V(X)+V(Y)=\boxed{0.455}$.`,
    r`**Étape 1 — Exhiber un contre-exemple.**
Prenons $X\sim\mathcal B(1\,;\,0,5)$ et $Y=1-X$. Alors $X+Y=1$ est constante, donc $V(X+Y)=0$.

**Étape 2 — Calculer séparément les variances.**
On a $V(X)=0,5\times 0,5=0,25$ et, comme $Y=1-X$, $V(Y)=0,25$. Ainsi $V(X)+V(Y)=0,25+0,25=0,5$.

**Étape 3 — Comparer et conclure.**
On a $V(X+Y)=0\ne 0,5=V(X)+V(Y)$. L'égalité n'est donc pas vraie pour toutes les variables : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Constater la dépendance.**
On a $Y=1-X$ : la valeur de $Y$ est entièrement déterminée par celle de $X$. Les variables $X$ et $Y$ ne sont donc pas indépendantes.

**Étape 2 — Vérifier l'échec de l'additivité.**
On sait que $V(X+Y)=V(1)=0$, tandis que $V(X)+V(Y)=p(1-p)+p(1-p)=2p(1-p)>0$ lorsque $0<p<1$. Ainsi $V(X+Y)\ne V(X)+V(Y)$.

**Étape 3 — Choisir la proposition.**
L'échec de l'égalité s'explique précisément par le manque d'indépendance. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $X$ et $Y$ ne sont pas indépendantes. ».`,
    r`**Étape 1 — Calculer $V(X)+V(Y)$.**
Pour $X\sim\mathcal B(1\,;\,0,2)$, on a $V(X)=0,2\times 0,8=0,16$. Comme $Y=1-X$, on a $V(Y)=0,16$, donc $V(X)+V(Y)=0,32$.

**Étape 2 — Calculer $V(X+Y)$.**
On a $X+Y=X+1-X=1$, donc $X+Y$ est constante et $V(X+Y)=0$.

**Étape 3 — Effectuer la différence et conclure.**
Ainsi $V(X+Y)-\bigl(V(X)+V(Y)\bigr)=0-0,32=-0,32$. L'écart est négatif : la variance de la somme est inférieure à la somme des variances.

> **Conclusion.** On obtient $\boxed{-0.32}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : c'est la propriété d'additivité de la variance pour deux variables indépendantes : $V(X+Y)=V(X)+V(Y)$. Vraie. B : si les variables ne sont pas indépendantes, l'égalité peut effectivement être fausse, comme avec $Y=1-X$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : pour $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$, on a $V(X+Y)=V(1)=0$ et $V(X)+V(Y)=2p(1-p)>0$ pour $0<p<1$. Donc $V(X+Y)<V(X)+V(Y)$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $Y=1-X$ est déterminée par $X$, donc les variables ne sont pas indépendantes. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$. », la proposition B : « Si $X$ et $Y$ ne sont pas indépendantes, l'égalité peut être fausse. » et la proposition C : « Pour $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$ avec $0<p<1$, $V(X+Y)<V(X)+V(Y)$. ».`,
    r`**Étape 1 — Exprimer la somme des variances.**
Pour $X\sim\mathcal B(1\,;\,p)$ et $Y=1-X$, on a $V(X)=p(1-p)$ et $V(Y)=p(1-p)$. Ainsi
$$V(X)+V(Y)=2p(1-p).$$

**Étape 2 — Écrire l'équation.**
L'énoncé donne $V(X)+V(Y)=0,48$, donc $2p(1-p)=0,48$, soit $p(1-p)=0,24$. Cela donne $p^2-p+0,24=0$.

**Étape 3 — Résoudre et sélectionner.**
Le discriminant vaut $1-4\times 0,24=0,04$, donc les solutions sont $p=\frac{1-0,2}{2}=0,4$ et $p=\frac{1+0,2}{2}=0,6$. Comme $p>0,5$, on retient $p=0,6$.

> **Conclusion.** On a $p=\boxed{0.6}$.`,
    r`**Étape 1 — Comparer $V(X)$ et $V(Y)$.**
Pour $X\sim\mathcal B(1\,;\,p)$, on a $V(X)=p(1-p)$. Comme $Y=1-X$, on a $V(Y)=(-1)^2V(X)=p(1-p)$ : les deux variances sont égales.

**Étape 2 — Calculer la variance de la somme.**
En revanche, $X+Y=X+1-X=1$ est constante, donc $V(X+Y)=0$. Or $V(X)+V(Y)=2p(1-p)$, qui est strictement positif lorsque $0<p<1$.

**Étape 3 — Conclure.**
On a bien $V(X)=V(Y)$ et pourtant $V(X+Y)\ne V(X)+V(Y)$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer chaque variance.**
Pour $X\sim\mathcal B(1\,;\,p)$, on a $V(X)=p(1-p)$. Comme $Y=1-X$, on a $V(Y)=p(1-p)$.

**Étape 2 — Additionner.**
On obtient $V(X)+V(Y)=p(1-p)+p(1-p)=2p(1-p)$. Comme $0<p<1$, cette quantité est strictement positive.

**Étape 3 — Choisir la proposition.**
L'expression $2p(1-p)$ correspond à la proposition D. Les valeurs $0$, $p(1-p)$ et $1$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition D : « $2p(1-p)$ ».`,
    r`**Étape 1 — Calculer $V(X)+V(Y)$.**
Pour $X\sim\mathcal B(1\,;\,0,8)$, on a $V(X)=0,8\times 0,2=0,16$. Comme $Y=1-X$, $V(Y)=0,16$, donc $V(X)+V(Y)=0,32$.

**Étape 2 — Calculer $V(X+Y)$.**
On a $X+Y=1$, donc $V(X+Y)=0$. La variance de la somme est nulle.

**Étape 3 — Différencier et conclure.**
Ainsi $V(X)+V(Y)-V(X+Y)=0,32-0=0,32$. L'écart positif mesure l'échec de l'additivité, dû à la dépendance entre $X$ et $Y$.

> **Conclusion.** On obtient $\boxed{0.32}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : $X+Y=1$ est constante, donc $V(X+Y)=0$. Vraie. B : l'espérance de la constante $1$ vaut $1$, donc $E(X+Y)=1$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : $X\sim\mathcal B(1\,;\,p)$ donne $V(X)=p(1-p)$. Comme $Y=1-X$, on a $V(Y)=(-1)^2V(X)=p(1-p)$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $X-Y=X-(1-X)=2X-1$, donc $V(X-Y)=2^2V(X)=4p(1-p)$. Pour $0<p<1$, ce nombre est strictement positif et non nul. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $0<p<1$, $V(X+Y)=0$. », la proposition B : « Pour $0<p<1$, $E(X+Y)=1$. » et la proposition C : « $V(X)=p(1-p)$ et $V(Y)=p(1-p)$. ».`,
  ],
  "tle-binomiale-methodes-s0": [
    r`**Étape 1 — Vérifier les quatre points du schéma de Bernoulli.**
Chaque lancer a deux issues : « obtenir un $6$ » (succès de probabilité $p=\frac{1}{6}$) et « ne pas obtenir de $6$ » (échec de probabilité $\frac{5}{6}$). L'épreuve est répétée $n=6$ fois, toujours dans les mêmes conditions, et les lancers sont indépendants.
**Étape 2 — Conclure et écarter les distracteurs.**
Le nombre de succès suit donc $\mathcal B\left(6\,;\,\frac{1}{6}\right)$, proposition A. La proposition B échange succès et échec ; la proposition C ne tient compte que d'un seul lancer ; la proposition D donne une probabilité sans rapport avec le dé.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathcal B\left(6\,;\,\dfrac{1}{6}\right)$ ».`,
    r`**Étape 1 — Identifier le succès.**
Le succès est l'issue « la pièce donne face », dont la probabilité vaut $0{,}3$. Le paramètre $p$ d'une loi binomiale est la probabilité du succès à chaque épreuve.
**Étape 2 — Lire les paramètres.**
L'épreuve est répétée $n=8$ fois de façon indépendante : $X$ suit $\mathcal B(8\,;\,0{,}3)$. Le paramètre $p$ est donc $0{,}3$. On vérifie que $0\le p\le1$.

> **Conclusion.** Le paramètre est $p=\boxed{0.3}$.`,
    r`**Étape 1 — Utiliser la formule de l'échec.**
À chaque épreuve de Bernoulli de paramètre $p$, il n'y a que deux issues : le succès, de probabilité $p$, et l'échec, de probabilité $1-p$. Les deux probabilités doivent avoir pour somme $1$.
**Étape 2 — Calculer.**
Ici $p=0{,}25$, donc la probabilité d'un échec vaut $1-0{,}25=0{,}75$. On vérifie que $0{,}25+0{,}75=1$ : la somme des probabilités des deux issues vaut bien $1$. Les paramètres $n=10$ et $p=0{,}25$ ne modifient pas cette probabilité, qui est la même à chaque épreuve du schéma de Bernoulli.

> **Conclusion.** La probabilité d'un échec est $\boxed{0{,}75}$, donc la réponse est « 0.75 ».`,
    r`**Étape 1 — Appliquer la formule de la loi binomiale.**
Pour $k=0$ : $P(X=0)=\binom{n}{0}\left(\frac{1}{3}\right)^0\left(1-\frac{1}{3}\right)^n$.
**Étape 2 — Simplifier.**
On sait que $\binom{n}{0}=1$ et que $\left(\frac{1}{3}\right)^0=1$, tandis que $1-\frac{1}{3}=\frac{2}{3}$. Ainsi $P(X=0)=\left(\frac{2}{3}\right)^n$.
**Étape 3 — Contrôler.**
Pour $n=2$, on obtient $\left(\frac{2}{3}\right)^2=\frac{4}{9}$ : ne faire aucun succès en deux épreuves a pour probabilité $\frac{2}{3}\times\frac{2}{3}=\frac{4}{9}$.

> **Conclusion.** On obtient $P(X=0)=\boxed{\left(\dfrac{2}{3}\right)^n}$, soit [code](2/3)^n[/code].`,
    r`**Étape 1 — Vérifier l'indépendance.**
Dans un tirage sans remise, la composition de l'urne change après chaque tirage : $P(R_1)=\frac{5}{8}$ mais $P(R_2\mid R_1)=\frac{4}{7}\ne\frac{5}{8}$. Les épreuves ne sont donc ni identiques ni indépendantes.
**Étape 2 — Écarter les distracteurs.**
La proposition A affirme à tort que les tirages sont indépendants ; la proposition C propose $p=\frac{5}{7}$, qui n'est même pas la probabilité d'un tirage donné ; la proposition D donne une condition arbitraire. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Non, car la probabilité de succès change d'une épreuve à l'autre. ».`,
    r`**Étape 1 — Justifier le modèle.**
Chaque pièce prélevée donne lieu à une épreuve de Bernoulli : elle est défectueuse (succès) avec la probabilité $p=0{,}02$, ou conforme avec la probabilité $0{,}98$. Les pièces sont indépendantes et il y a $n=500$ pièces prélevées : $X$ suit donc $\mathcal B(500\,;\,0{,}02)$.
**Étape 2 — Calculer l'espérance.**
Pour une loi binomiale, $E(X)=np=500\times0{,}02=10$. En moyenne, un lot de $500$ pièces contient $10$ pièces défectueuses. Il s'agit d'une valeur moyenne sur un grand nombre de lots, et non d'une valeur certaine pour un lot donné.

> **Conclusion.** L'espérance vaut $E(X)=\boxed{10}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : chaque épreuve de Bernoulli n'a que deux issues, le succès et l'échec : A est vraie. Pour B : l'épreuve est répétée $n$ fois dans des conditions identiques : B est vraie. Pour C : les épreuves sont indépendantes les unes des autres : C est vraie.
**Étape 2 — Vérifier la proposition D.**
$E(X)=np$ est une espérance, c'est-à-dire une valeur moyenne, et non une valeur certaine : le nombre de succès n'est pas toujours égal à $np$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Relier succès et échec.**
À chaque épreuve de Bernoulli de paramètre $p$, il y a deux issues : le succès de probabilité $p$ et l'échec de probabilité $1-p$. Les événements « succès » et « échec » sont contraires, donc la somme de leurs probabilités vaut $1$.
**Étape 2 — Conclure.**
La probabilité d'un échec est donc $1-p$. On vérifie que pour $p=0{,}3$, on obtient $0{,}7$, et que $0{,}3+0{,}7=1$. Pour $p=1$, la formule donne $0$ : l'échec est impossible, ce qui est cohérent. Pour $p=0$, elle donne $1$ : l'échec est certain.

> **Conclusion.** La probabilité d'un échec vaut $\boxed{1-p}$, soit [code]1-p[/code].`,
    r`**Étape 1 — Identifier le succès et sa probabilité.**
Le succès est « tirer un roi ». Le jeu compte $32$ cartes dont $4$ rois, et le tirage se fait avec remise, donc la composition du jeu reste identique : $p=\frac{4}{32}=\frac{1}{8}$ à chaque tirage.
**Étape 2 — Identifier n et conclure.**
On effectue $n=4$ tirages indépendants : $X\sim\mathcal B\left(4\,;\,\frac{1}{8}\right)$, proposition C. La proposition A donne la probabilité de l'échec ; la proposition B confond $n$ avec le nombre de cartes ; la proposition D donne $p=\frac{1}{32}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathcal B\left(4\,;\,\dfrac{1}{8}\right)$ ».`,
    r`**Étape 1 — Reconnaître la loi.**
Les $5$ lancers sont indépendants et identiques ; à chaque lancer, la probabilité de ne pas obtenir de $6$ est $\frac{5}{6}$. Donc $X\sim\mathcal B\left(5\,;\,\frac{1}{6}\right)$.
**Étape 2 — Calculer P(X=0).**
$P(X=0)=\left(\frac{5}{6}\right)^5=\frac{3\,125}{7\,776}\approx0{,}4019$.
**Étape 3 — Arrondir.**
À $10^{-3}$ près, on obtient $0{,}402$. On vérifie que ce nombre est cohérent : en cinq lancers, il est un peu plus probable de n'obtenir aucun $6$ que d'en obtenir au moins un.

> **Conclusion.** On obtient $P(X=0)\approx\boxed{0.402}$.`,
    r`**Étape 1 — Identifier les paramètres.**
$X$ suit la loi binomiale $\mathcal B(n\,;\,p)$ avec $n=20$ et $p=0{,}4$.
**Étape 2 — Appliquer la formule de la variance.**
$V(X)=np(1-p)=20\times0{,}4\times0{,}6$.
**Étape 3 — Calculer.**
$20\times0{,}4=8$ et $8\times0{,}6=4{,}8$. La variance vaut donc $4{,}8$ (et l'écart type vaut $\sqrt{4{,}8}\approx2{,}19$).

> **Conclusion.** La variance vaut $V(X)=\boxed{4{,}8}$, donc la réponse est « 4.8 ».`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
$E(X)=np=10\times0{,}3=3$ : la proposition A est vraie. $V(X)=np(1-p)=10\times0{,}3\times0{,}7=2{,}1$ : la proposition B est vraie.
**Étape 2 — Vérifier l'écart type.**
$\sigma(X)=\sqrt{V(X)}=\sqrt{2{,}1}\approx1{,}45\ne2{,}1$ : la proposition C est fausse, elle confond variance et écart type.
**Étape 3 — Vérifier P(X=0).**
$P(X=0)=\binom{10}{0}(0{,}3)^0(0{,}7)^{10}=0{,}7^{10}$ : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier la loi.**
Les $12$ parties sont indépendantes et identiques, avec succès « gagner » de probabilité $p=\frac{1}{3}$ : $X\sim\mathcal B\left(12\,;\,\frac{1}{3}\right)$.
**Étape 2 — Appliquer la formule.**
$P(X=2)=\binom{12}{2}\left(\frac{1}{3}\right)^2\left(\frac{2}{3}\right)^{10}=66\times\frac{1}{9}\times\frac{1\,024}{59\,049}=\frac{67\,584}{531\,441}\approx0{,}127$.
**Étape 3 — Écarter les distracteurs.**
La proposition A correspond à $12\times\left(\frac{1}{3}\right)^2\times\left(\frac{2}{3}\right)^{10}\approx0{,}023$ (coefficient binomial remplacé par $12$) ; la proposition B est $P(X=3)\approx0{,}212$ ; la proposition C correspond à l'exposant $9$ au lieu de $10$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}127$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal B(8\,;\,0{,}4)$ et $k=3$ : $P(X=3)=\binom{8}{3}(0{,}4)^3(0{,}6)^5$.
**Étape 2 — Calculer chaque facteur.**
$\binom{8}{3}=56$, $(0{,}4)^3=0{,}064$ et $(0{,}6)^5=0{,}077\,76$.
**Étape 3 — Multiplier et arrondir.**
$56\times0{,}064=3{,}584$ puis $3{,}584\times0{,}077\,76=0{,}278\,691\,84$. À $10^{-3}$ près, on obtient $0{,}279$.

> **Conclusion.** On obtient $P(X=3)\approx\boxed{0.279}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour A : sans remise, la probabilité de succès change à chaque tirage et les épreuves ne sont pas indépendantes, donc le schéma de Bernoulli n'est pas respecté : A est vraie. Pour C : c'est la formule de la loi binomiale, valable pour tout $k\in\{0,\dots,n\}$ : C est vraie.
**Étape 2 — Vérifier la proposition B.**
Dans un schéma de Bernoulli, la probabilité $p$ de succès est la même à chaque épreuve : B est fausse.
**Étape 3 — Vérifier la proposition D.**
Compter les échecs revient à échanger succès et échec : la probabilité d'un échec vaut $1-p$, donc $X$ suit $\mathcal B(n\,;\,1-p)$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{4}\right)$ : $V(X)=np(1-p)=n\times\frac{1}{4}\times\frac{3}{4}$.
**Étape 2 — Simplifier.**
$V(X)=\frac{3n}{16}$.
**Étape 3 — Contrôler.**
Pour $n=4$ : $V(X)=4\times\frac{1}{4}\times\frac{3}{4}=\frac{3}{4}$ et $\frac{3\times4}{16}=\frac{3}{4}$. Pour $n=8$ : $V(X)=\frac{3}{2}$ et $\frac{24}{16}=\frac{3}{2}$.

> **Conclusion.** On obtient $V(X)=\boxed{\dfrac{3n}{16}}$, soit [code]3*n/16[/code].`,
    r`**Étape 1 — Identifier la loi.**
Chaque question est une épreuve de Bernoulli indépendante de probabilité de succès $p=\frac{1}{4}$ (un seul choix correct sur quatre). Donc $X\sim\mathcal B\left(10\,;\,\frac{1}{4}\right)$.
**Étape 2 — Calculer P(X=5).**
$P(X=5)=\binom{10}{5}\left(\frac{1}{4}\right)^5\left(\frac{3}{4}\right)^5=\frac{252\times243}{4^{10}}=\frac{61\,236}{1\,048\,576}\approx0{,}0584$.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie le coefficient binomial ($\left(\frac{1}{4}\right)^5\left(\frac{3}{4}\right)^5\approx0{,}0002$) ; la proposition C est $P(X=4)\approx0{,}146$ ; la proposition D remplace l'exposant $5$ par $4$ sur $\frac{3}{4}$ ($\approx0{,}0779$). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}0584$ ».`,
    r`**Étape 1 — Exprimer la probabilité cherchée.**
Si $X_n$ est le nombre de $6$ obtenus en $n$ lancers, $X_n\sim\mathcal B\left(n\,;\,\frac{1}{6}\right)$ et $P(X_n\ge1)=1-P(X_n=0)=1-\left(\frac{5}{6}\right)^n$.
**Étape 2 — Résoudre l'inéquation.**
La condition $P(X_n\ge1)>0{,}99$ équivaut à $\left(\frac{5}{6}\right)^n<0{,}01$. Comme $\ln\frac{5}{6}<0$, on obtient $n>\frac{\ln0{,}01}{\ln(5/6)}\approx25{,}26$.
**Étape 3 — Prendre le plus petit entier.**
Le plus petit entier convenable est donc $n=26$. On vérifie : $\left(\frac{5}{6}\right)^{25}\approx0{,}0105>0{,}01$ et $\left(\frac{5}{6}\right)^{26}\approx0{,}0087<0{,}01$.

> **Conclusion.** Il faut lancer le dé au moins $\boxed{26}$ fois.`,
    r`**Étape 1 — Calculer la variance de X.**
$V(X)=np(1-p)=n\times\frac{1}{5}\times\frac{4}{5}=\frac{4n}{25}$.
**Étape 2 — Utiliser la variance d'une transformation affine.**
Pour $Y=2X+1$, on a $V(Y)=2^2\,V(X)=4V(X)=4\times\frac{4n}{25}=\frac{16n}{25}$.
**Étape 3 — Contrôler.**
Pour $n=5$ : $V(X)=5\times\frac{1}{5}\times\frac{4}{5}=\frac{4}{5}=0{,}8$ et $V(Y)=4\times0{,}8=3{,}2$, ce qui correspond à $\frac{16\times5}{25}=\frac{80}{25}=3{,}2$.

> **Conclusion.** On obtient $V(Y)=\boxed{\dfrac{16n}{25}}$, soit [code]16*n/25[/code].`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Ici $n=6$ et $p=\frac{1}{3}$. Donc $E(X)=np=6\times\frac{1}{3}=2$ et $V(X)=np(1-p)=6\times\frac{1}{3}\times\frac{2}{3}=\frac{4}{3}$.
**Étape 2 — Écarter les distracteurs.**
La proposition A donne bien $E(X)=2$ et $V(X)=\frac{4}{3}$ : elle est vraie. La proposition B inverse $E(X)$ et $p$ ; la proposition C oublie un facteur $\frac{2}{3}$ dans la variance ; la proposition D prend $E(X)=1-p$ au lieu de $np$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $E(X)=2$ et $V(X)=\dfrac{4}{3}$ ».`,
  ],
  "tle-binomiale-methodes-s1": [
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal B(5\,;\,0{,}3)$ et $k=2$ : $P(X=2)=\binom{5}{2}(0{,}3)^2(0{,}7)^3$.
**Étape 2 — Calculer chaque facteur.**
$\binom{5}{2}=10$, $(0{,}3)^2=0{,}09$ et $(0{,}7)^3=0{,}343$.
**Étape 3 — Multiplier et écarter les distracteurs.**
$10\times0{,}09\times0{,}343=0{,}9\times0{,}343=0{,}3087$, proposition C. La proposition A oublie le coefficient binomial ($0{,}09\times0{,}343\approx0{,}0309$) ; la proposition B utilise l'exposant $3$ pour $0{,}3$ ; la proposition D utilise l'exposant $2$ pour $0{,}7$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}3087$ ».`,
    r`**Étape 1 — Appliquer la formule de la loi binomiale.**
$P(X=2)=\binom{4}{2}(0{,}5)^2(0{,}5)^2$.
**Étape 2 — Calculer.**
$\binom{4}{2}=6$ et $(0{,}5)^2(0{,}5)^2=(0{,}5)^4=\frac{1}{16}$. Donc $P(X=2)=\frac{6}{16}=0{,}375$.
**Étape 3 — Contrôler.**
Pour $X\sim\mathcal B(4\,;\,0{,}5)$, les probabilités valent $\frac{1}{16},\frac{4}{16},\frac{6}{16},\frac{4}{16},\frac{1}{16}$ et leur somme vaut $1$. La valeur $0{,}375$ est cohérente.

> **Conclusion.** On obtient $P(X=2)=\boxed{0.375}$.`,
    r`**Étape 1 — Écrire la formule.**
$P(X=0)=\binom{3}{0}(0{,}2)^0(0{,}8)^3$.
**Étape 2 — Simplifier et calculer.**
Comme $\binom{3}{0}=1$ et $(0{,}2)^0=1$, il reste $P(X=0)=(0{,}8)^3=0{,}8\times0{,}8\times0{,}8=0{,}512$.
**Étape 3 — Contrôler.**
Obtenir zéro succès en trois épreuves signifie enchaîner trois échecs de probabilité $0{,}8$ : la probabilité est bien $(0{,}8)^3=0{,}512$.

> **Conclusion.** On obtient $P(X=0)=\boxed{0{,}512}$, donc la réponse est « 0.512 ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $k=0$ : $P(X=0)=\binom{n}{0}\left(\frac{1}{2}\right)^0\left(1-\frac{1}{2}\right)^n$.
**Étape 2 — Simplifier.**
On a $\binom{n}{0}=1$, $\left(\frac{1}{2}\right)^0=1$ et $1-\frac{1}{2}=\frac{1}{2}$, donc $P(X=0)=\left(\frac{1}{2}\right)^n$.
**Étape 3 — Contrôler.**
Pour $n=3$, on obtient $\left(\frac{1}{2}\right)^3=\frac{1}{8}=0{,}125$ : trois échecs consécutifs de probabilité $\frac{1}{2}$ ont bien pour probabilité $\frac{1}{8}$.

> **Conclusion.** On obtient $P(X=0)=\boxed{\left(\dfrac{1}{2}\right)^n}$, soit [code](1/2)^n[/code].`,
    r`**Étape 1 — Passer au complément.**
L'événement $(X\ge1)$ est le contraire de $(X=0)$. Donc $P(X\ge1)=1-P(X=0)=1-(0{,}7)^5$.
**Étape 2 — Calculer.**
$(0{,}7)^5=0{,}16807$, donc $P(X\ge1)=1-0{,}16807=0{,}83193$, proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $P(X=0)$ ; la proposition D est $P(X=1)=5\times0{,}3\times(0{,}7)^4=0{,}36015$ ; la proposition C est $1-P(X\le1)=P(X\ge2)$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}83193$ ».`,
    r`**Étape 1 — Décomposer l'événement.**
L'événement $(X\le1)$ est la réunion disjointe de $(X=0)$ et $(X=1)$ : $P(X\le1)=P(X=0)+P(X=1)$.
**Étape 2 — Calculer chaque terme.**
$P(X=0)=(0{,}7)^5=0{,}16807$ et $P(X=1)=\binom{5}{1}(0{,}3)(0{,}7)^4=5\times0{,}3\times0{,}2401=0{,}36015$.
**Étape 3 — Additionner et arrondir.**
$P(X\le1)=0{,}16807+0{,}36015=0{,}52822$, soit $0{,}5282$ à $10^{-4}$ près.

> **Conclusion.** On obtient $P(X\le1)\approx\boxed{0.5282}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : $P(X\le k)$ est la somme des probabilités $P(X=j)=\binom{n}{j}p^j q^{n-j}$ pour $j$ allant de $0$ à $k$ : A est vraie. Pour B : $(X\ge a)$ est le contraire de $(X\le a-1)$, donc $P(X\ge a)=1-P(X\le a-1)$, ce qui donne la formule par somme : B est vraie. Pour C : $(X\le b)$ est la réunion disjointe de $(X\le a-1)$ et de $(a\le X\le b)$, donc $P(a\le X\le b)=P(X\le b)-P(X\le a-1)$ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
Le contraire de $(X\ge a)$ est $(X\le a-1)$ et non $(X\le a)$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $k=0$ : $P(X=0)=\binom{4}{0}p^0(1-p)^4$.
**Étape 2 — Simplifier.**
Comme $\binom{4}{0}=1$ et $p^0=1$, on obtient $P(X=0)=(1-p)^4$.
**Étape 3 — Contrôler.**
Pour $p=0{,}2$, la formule donne $(0{,}8)^4=0{,}4096$. Directement, $P(X=0)=\binom{4}{0}(0{,}2)^0(0{,}8)^4=0{,}4096$. Les deux calculs concordent.

> **Conclusion.** On obtient $P(X=0)=\boxed{(1-p)^4}$, soit [code](1-p)^4[/code].`,
    r`**Étape 1 — Choisir la méthode.**
L'événement $(X\ge3)$ réunit $(X=3)$, $(X=4)$ et $(X=5)$ : on peut additionner ces trois probabilités ou passer au complément $1-P(X\le2)$.
**Étape 2 — Calculer par les cas directs.**
$P(X=3)=\binom{5}{3}(0{,}3)^3(0{,}7)^2=10\times0{,}027\times0{,}49=0{,}1323$ ; $P(X=4)=5\times0{,}0081\times0{,}7=0{,}02835$ ; $P(X=5)=0{,}00243$.
**Étape 3 — Additionner et écarter les distracteurs.**
$0{,}1323+0{,}02835+0{,}00243=0{,}16308$, proposition A. La proposition B est $P(X=3)$ seul ; la proposition C est $P(X\le1)$ ; la proposition D est $P(X\le2)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}16308$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal B(6\,;\,0{,}4)$ et $k=3$ : $P(X=3)=\binom{6}{3}(0{,}4)^3(0{,}6)^3$.
**Étape 2 — Calculer chaque facteur.**
$\binom{6}{3}=20$, $(0{,}4)^3=0{,}064$ et $(0{,}6)^3=0{,}216$.
**Étape 3 — Multiplier et arrondir.**
$20\times0{,}064=1{,}28$ puis $1{,}28\times0{,}216=0{,}27648$. À $10^{-4}$ près, on obtient $0{,}2765$.

> **Conclusion.** On obtient $P(X=3)\approx\boxed{0.2765}$.`,
    r`**Étape 1 — Passer au complément.**
Pour $X\sim\mathcal B(4\,;\,0{,}3)$, l'événement $(X\ge1)$ est le contraire de $(X=0)$, donc $P(X\ge1)=1-P(X=0)=1-(0{,}7)^4$.
**Étape 2 — Calculer.**
$(0{,}7)^4=0{,}7\times0{,}7\times0{,}7\times0{,}7=0{,}2401$, donc $P(X\ge1)=1-0{,}2401=0{,}7599$.
**Étape 3 — Contrôler.**
On vérifie que $0{,}7599$ est compris entre $0$ et $1$ et que $P(X=0)+P(X\ge1)=0{,}2401+0{,}7599=1$. Le complément est donc correctement calculé.

> **Conclusion.** On obtient $P(X\ge1)=\boxed{0{,}7599}$, donc la réponse est « 0.7599 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $P(X=0)=(0{,}7)^5=0{,}16807$ : A est vraie. Pour B : $P(X\ge1)=1-P(X=0)=1-0{,}16807=0{,}83193$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$P(X\le1)=P(X=0)+P(X=1)=0{,}16807+5\times0{,}3\times(0{,}7)^4=0{,}16807+0{,}36015=0{,}52822$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
$P(X\ge3)=0{,}16308$, donc $0{,}83692=1-0{,}16308=P(X\le2)$ et non $P(X\ge3)$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Passer au complément.**
L'événement $(X\ge2)$ est le contraire de $(X\le1)$, donc $P(X\ge2)=1-P(X=0)-P(X=1)$.
**Étape 2 — Calculer les deux termes.**
$P(X=0)=\left(\frac{2}{3}\right)^8=\frac{256}{6\,561}\approx0{,}0390$ et $P(X=1)=8\times\frac{1}{3}\times\left(\frac{2}{3}\right)^7=\frac{1\,024}{6\,561}\approx0{,}1561$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$P(X\ge2)=1-\frac{1\,280}{6\,561}=\frac{5\,281}{6\,561}\approx0{,}805$, proposition D. La proposition A est $P(X\le1)$ ; la proposition B est $P(X=1)$ ; la proposition C est $P(X=0)$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}805$ ».`,
    r`**Étape 1 — Traduire l'encadrement.**
Pour $X\sim\mathcal B(10\,;\,0{,}3)$, on a $P(2\le X\le4)=P(X=2)+P(X=3)+P(X=4)$, ou encore $P(X\le4)-P(X\le1)$.
**Étape 2 — Calculer chaque terme.**
$P(X=2)=45\times0{,}09\times(0{,}7)^8\approx0{,}23347$ ; $P(X=3)=120\times0{,}027\times(0{,}7)^7\approx0{,}26683$ ; $P(X=4)=210\times0{,}0081\times(0{,}7)^6\approx0{,}20012$.
**Étape 3 — Additionner et arrondir.**
$0{,}23347+0{,}26683+0{,}20012=0{,}70042$, soit $0{,}7004$ à $10^{-4}$ près. On vérifie que ce nombre est inférieur à $1$.

> **Conclusion.** On obtient $P(2\le X\le4)\approx\boxed{0.7004}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : l'événement $(X\ge a)$ est le contraire de $(X\le a-1)$, donc $P(X\ge a)=1-P(X\le a-1)$ : A est vraie. Pour B : $(X<a)$ et $(X\ge a)$ sont deux événements contraires, donc $P(X<a)=1-P(X\ge a)$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : $(X\ge1)$ est le contraire de $(X=0)$, donc $P(X\ge1)=1-P(X=0)$ : C est vraie. Pour D : $(X\le b)$ se partage en $(X\le a-1)$ et $(a\le X\le b)$, donc $P(a\le X\le b)=P(X\le b)-P(X\le a-1)$ et non une somme : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la formule pour k = 4.**
Pour $X\sim\mathcal B(4\,;\,p)$ : $P(X=4)=\binom{4}{4}p^4(1-p)^{4-4}$.
**Étape 2 — Simplifier.**
On sait que $\binom{4}{4}=1$ et $(1-p)^0=1$, donc $P(X=4)=p^4$.
**Étape 3 — Contrôler.**
Pour $p=0{,}5$, la formule donne $(0{,}5)^4=0{,}0625$ : obtenir quatre succès en quatre épreuves indépendantes a bien pour probabilité $0{,}5\times0{,}5\times0{,}5\times0{,}5=0{,}0625$.

> **Conclusion.** On obtient $P(X=4)=\boxed{p^4}$, soit [code]p^4[/code].`,
    r`**Étape 1 — Identifier la loi.**
Chaque question est une épreuve de Bernoulli indépendante de probabilité de succès $p=\frac{1}{4}$ (un seul choix correct sur quatre) et il y a $n=12$ questions : $X\sim\mathcal B\left(12\,;\,\frac{1}{4}\right)$.
**Étape 2 — Passer au complément.**
$P(X\ge1)=1-P(X=0)=1-\left(\frac{3}{4}\right)^{12}=1-\frac{531\,441}{16\,777\,216}\approx1-0{,}0317=0{,}9683$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $P(X=0)$ ; la proposition B est $P(X\ge2)$ ; la proposition D est la probabilité d'échec à une question. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}9683$ ».`,
    r`**Étape 1 — Passer au complément.**
Pour $X\sim\mathcal B(10\,;\,0{,}2)$ : $P(X\ge3)=1-P(X=0)-P(X=1)-P(X=2)$.
**Étape 2 — Calculer les trois termes.**
$P(X=0)=(0{,}8)^{10}\approx0{,}10737$ ; $P(X=1)=10\times0{,}2\times(0{,}8)^9\approx0{,}26844$ ; $P(X=2)=45\times0{,}04\times(0{,}8)^8\approx0{,}30199$.
**Étape 3 — Soustraire et arrondir.**
La somme des trois termes vaut $\approx0{,}67780$, donc $P(X\ge3)\approx1-0{,}67780=0{,}32220$, soit $0{,}3222$ à $10^{-4}$ près.

> **Conclusion.** On obtient $P(X\ge3)\approx\boxed{0.3222}$.`,
    r`**Étape 1 — Passer au complément.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{2}{5}\right)$, on a $P(X\ge1)=1-P(X=0)$.
**Étape 2 — Calculer P(X=0).**
$P(X=0)=\binom{n}{0}\left(\frac{2}{5}\right)^0\left(\frac{3}{5}\right)^n=\left(\frac{3}{5}\right)^n$.
**Étape 3 — Conclure et contrôler.**
Ainsi $P(X\ge1)=1-\left(\frac{3}{5}\right)^n$. Pour $n=1$, on obtient $1-\frac{3}{5}=\frac{2}{5}$, ce qui est bien la probabilité d'un succès à l'unique épreuve. Pour $n=2$, $1-\frac{9}{25}=\frac{16}{25}=0{,}64$, cohérent avec $1-(0{,}6)^2$.

> **Conclusion.** On obtient $P(X\ge1)=\boxed{1-\left(\dfrac{3}{5}\right)^n}$, soit [code]1-(3/5)^n[/code].`,
    r`**Étape 1 — Identifier la loi.**
Chaque foyer interrogé possède un chien avec la probabilité $p=0{,}3$, indépendamment des autres ; il y a $n=8$ foyers : $X\sim\mathcal B(8\,;\,0{,}3)$.
**Étape 2 — Passer au complément.**
$P(X\ge3)=1-P(X\le2)=1-P(X=0)-P(X=1)-P(X=2)$.
**Étape 3 — Calculer et écarter les distracteurs.**
$P(X=0)=(0{,}7)^8\approx0{,}0576$ ; $P(X=1)=8\times0{,}3\times(0{,}7)^7\approx0{,}1977$ ; $P(X=2)=28\times0{,}09\times(0{,}7)^6\approx0{,}2965$. Leur somme vaut $\approx0{,}5518$, donc $P(X\ge3)\approx0{,}4482$, proposition A. La proposition B est $P(X\le2)$, la proposition C est $P(X=2)$ et la proposition D est $P(X=3)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}4482$ ».`,
  ],
  "tle-binomiale-methodes-s2": [
    r`**Étape 1 — Appliquer la formule de l'espérance.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $E(X)=np$.
**Étape 2 — Calculer.**
Ici $n=20$ et $p=0{,}3$, donc $E(X)=20\times0{,}3=6$, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B est la valeur de $p$ ; la proposition C est la variance $V(X)=20\times0{,}3\times0{,}7=4{,}2$ ; la proposition D est le nombre d'épreuves $n$. Seule A donne l'espérance.

> **Conclusion.** La bonne réponse est la proposition A : « $6$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
$X$ suit la loi binomiale $\mathcal B(n\,;\,p)$ avec $n=50$ et $p=0{,}4$.
**Étape 2 — Appliquer la formule.**
$E(X)=np=50\times0{,}4=20$.
**Étape 3 — Contrôler.**
Sur un grand nombre de répétitions de l'expérience, le nombre moyen de succès est $20$, ce qui représente $40\,\%$ des $50$ épreuves, comme attendu puisque $p=0{,}4$.

> **Conclusion.** L'espérance vaut $E(X)=\boxed{20}$.`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal B(n\,;\,p)$ : $V(X)=np(1-p)$.
**Étape 2 — Calculer.**
Ici $n=10$ et $p=0{,}5$, donc $1-p=0{,}5$ et $V(X)=10\times0{,}5\times0{,}5=2{,}5$.
**Étape 3 — Contrôler.**
L'écart type vaut $\sqrt{2{,}5}\approx1{,}58$, du même ordre que le nombre moyen de succès $E(X)=5$, ce qui est cohérent.

> **Conclusion.** La variance vaut $V(X)=\boxed{2{,}5}$, donc la réponse est « 2.5 ».`,
    r`**Étape 1 — Appliquer la formule de l'espérance.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{3}\right)$ : $E(X)=np=n\times\frac{1}{3}$.
**Étape 2 — Simplifier.**
$E(X)=\frac{n}{3}$.
**Étape 3 — Contrôler.**
Pour $n=6$, on obtient $\frac{6}{3}=2$ succès en moyenne, ce qui est cohérent avec une proportion de succès égale à $\frac{1}{3}$ sur $6$ épreuves.

> **Conclusion.** On obtient $E(X)=\boxed{\dfrac{n}{3}}$, soit [code]n/3[/code].`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal B(400\,;\,0{,}02)$ : $V(X)=np(1-p)=400\times0{,}02\times0{,}98=7{,}84$.
**Étape 2 — Prendre la racine carrée.**
L'écart type est $\sigma(X)=\sqrt{V(X)}=\sqrt{7{,}84}=2{,}8$, proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A est la variance ; la proposition C est l'espérance $E(X)=400\times0{,}02=8$ ; la proposition D est $\frac{2{,}8}{10}$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2{,}8$ ».`,
    r`**Étape 1 — Calculer l'espérance de X.**
$X$ suit $\mathcal B(10\,;\,0{,}6)$, donc $E(X)=np=10\times0{,}6=6$ : en moyenne, on obtient $6$ succès sur $10$ épreuves.
**Étape 2 — Appliquer la linéarité de l'espérance.**
$E(Y)=E(2X-5)=2E(X)-5=2\times6-5=12-5=7$.
**Étape 3 — Contrôler.**
Doubler chaque succès revient à doubler l'espérance, et retirer $5$ abaisse le résultat de $5$ : $12-5=7$. La valeur obtenue est bien comprise entre $-5$ (si $X=0$) et $15$ (si $X=10$), les valeurs extrêmes possibles de $Y$.

> **Conclusion.** On obtient $E(Y)=\boxed{7}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : l'espérance d'une loi binomiale est $E(X)=np$ : A est vraie. Pour B : la variance vaut $V(X)=np(1-p)$ : B est vraie. Pour C : la variance est invariante par translation et multipliée par $a^2$ par dilatation, donc $V(aX+b)=a^2V(X)$ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
L'espérance est linéaire : $E(aX+b)=aE(X)+b$, et non $aE(X)$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la formule de l'espérance.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{2}{5}\right)$ : $E(X)=np=n\times\frac{2}{5}$.
**Étape 2 — Simplifier.**
$E(X)=\frac{2n}{5}$.
**Étape 3 — Contrôler.**
Pour $n=10$, on obtient $\frac{20}{5}=4$ succès en moyenne, ce qui correspond bien à $40\,\%$ de $10$ épreuves. Pour $n=5$, la formule donne $2$ succès en moyenne, soit $\frac{2}{5}$ de $5$. L'expression est cohérente avec la proportion de succès $p=\frac{2}{5}$.

> **Conclusion.** On obtient $E(X)=\boxed{\dfrac{2n}{5}}$, soit [code]2*n/5[/code].`,
    r`**Étape 1 — Calculer la variance.**
$V(X)=np(1-p)=500\times0{,}02\times0{,}98=10\times0{,}98=9{,}8$.
**Étape 2 — Prendre la racine carrée.**
$\sigma(X)=\sqrt{9{,}8}\approx3{,}1305$, soit $3{,}13$ à $0{,}01$ près, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B est la variance $9{,}8$ ; la proposition C est l'espérance $E(X)=10$ ; la proposition D est $\frac{\sigma(X)}{22}$ environ. Seule A donne l'écart type.

> **Conclusion.** La bonne réponse est la proposition A : « $3{,}13$ ».`,
    r`**Étape 1 — Calculer la variance.**
Pour $Y\sim\mathcal B(100\,;\,0{,}35)$ : $V(Y)=np(1-p)=100\times0{,}35\times0{,}65=35\times0{,}65=22{,}75$.
**Étape 2 — Prendre la racine carrée.**
$\sigma(Y)=\sqrt{V(Y)}=\sqrt{22{,}75}\approx4{,}7697$.
**Étape 3 — Arrondir et contrôler.**
À $0{,}01$ près, l'écart type vaut $4{,}77$. On vérifie que $4{,}77^2=22{,}7529\approx22{,}75$ et que $4{,}76^2=22{,}6576$ : l'arrondi $4{,}77$ est le bon. L'espérance vaut $100\times0{,}35=35$, l'écart type est bien plus petit.

> **Conclusion.** On obtient $\sigma(Y)\approx\boxed{4.77}$.`,
    r`**Étape 1 — Calculer la variance de X.**
Pour $X\sim\mathcal B(10\,;\,0{,}4)$ : $V(X)=10\times0{,}4\times0{,}6=2{,}4$.
**Étape 2 — Appliquer la formule de la variance d'une transformation affine.**
$V(Y)=V(3X+1)=3^2V(X)=9\times2{,}4=21{,}6$.
**Étape 3 — Contrôler.**
L'écart type de $X$ vaut $\sqrt{2{,}4}\approx1{,}55$ ; celui de $Y$ vaut $3\times1{,}55\approx4{,}65$, et $4{,}65^2\approx21{,}6$.

> **Conclusion.** On obtient $V(Y)=\boxed{21{,}6}$, donc la réponse est « 21.6 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $E(Y)=np=10\times0{,}6=6$ : A est vraie. Pour B : $V(Y)=10\times0{,}6\times0{,}4=2{,}4$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$E(G)=E(Y-5)=E(Y)-5=6-5=1$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
Soustraire une constante ne change pas la variance : $V(G)=V(Y-5)=V(Y)=2{,}4$, et non $V(Y)-25$ qui serait négatif, ce qui est impossible pour une variance. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Étudier p(1-p).**
On complète le carré : $p(1-p)=p-p^2=\frac{1}{4}-\left(p-\frac{1}{2}\right)^2$.
**Étape 2 — En déduire le maximum.**
Comme $\left(p-\frac{1}{2}\right)^2\ge0$, on a $p(1-p)\le\frac{1}{4}$, avec égalité si et seulement si $p=\frac{1}{2}$. Pour $n$ fixé, multiplier par $n>0$ ne change pas l'endroit où le maximum est atteint : $V(X)$ est maximale pour $p=\frac{1}{2}$, proposition C.
**Étape 3 — Écarter les distracteurs.**
Pour $p=0$ ou $p=1$, la variance est nulle : c'est un minimum. La proposition D ne correspond pas au maximum en général.

> **Conclusion.** La bonne réponse est la proposition C : « $p=\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Modéliser le nombre de 6.**
Les $20$ lancers sont indépendants et identiques ; à chaque lancer, la probabilité d'obtenir un $6$ est $\frac{1}{6}$. Donc $X\sim\mathcal B\left(20\,;\,\frac{1}{6}\right)$.
**Étape 2 — Calculer l'espérance de X.**
$E(X)=20\times\frac{1}{6}=\frac{10}{3}$.
**Étape 3 — Exprimer le gain et calculer son espérance.**
Le gain algébrique est $G=3X-5$ (trois euros par $6$, moins la mise de $5$ euros). Donc $E(G)=3E(X)-5=3\times\frac{10}{3}-5=10-5=5$.

> **Conclusion.** L'espérance du gain vaut $E(G)=\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : en développant $\left(p-\frac{1}{2}\right)^2=p^2-p+\frac{1}{4}$, on obtient $\frac{1}{4}-\left(p-\frac{1}{2}\right)^2=p-p^2=p(1-p)$ : A est vraie. Pour B : $V(X)=np(1-p)$ est maximale quand $p(1-p)$ l'est, c'est-à-dire pour $p=\frac{1}{2}$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
$V(2X+3)=2^2V(X)=4V(X)$ : C est vraie. La variance n'est pas linéaire et ajouter $3$ ne modifie pas la variance : $V(2X+3)=4V(X)\ne2V(X)+3$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer la variance de X.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{3}\right)$ : $V(X)=np(1-p)=n\times\frac{1}{3}\times\frac{2}{3}=\frac{2n}{9}$.
**Étape 2 — Appliquer la formule de la variance d'une transformation affine.**
$V(Y)=V(3X-2)=3^2V(X)=9\times\frac{2n}{9}=2n$.
**Étape 3 — Contrôler.**
Pour $n=3$ : $V(X)=\frac{2}{3}$ et $V(Y)=9\times\frac{2}{3}=6$, ce qui correspond à $2n=2\times3=6$.

> **Conclusion.** On obtient $V(Y)=\boxed{2n}$, soit [code]2*n[/code].`,
    r`**Étape 1 — Modéliser le nombre de pièces défectueuses.**
Chaque pièce est défectueuse avec la probabilité $p=0{,}02$, indépendamment des autres, et le lot compte $n=500$ pièces : $X\sim\mathcal B(500\,;\,0{,}02)$.
**Étape 2 — Calculer l'espérance de X.**
$E(X)=np=500\times0{,}02=10$ : en moyenne, $10$ pièces sont défectueuses par lot.
**Étape 3 — Exprimer le coût et écarter les distracteurs.**
Le coût total est $C=12X+20$, donc $E(C)=12E(X)+20=12\times10+20=140$, proposition D. La proposition A oublie le forfait fixe ; la proposition B est $E(X)$ ; la proposition C est le forfait seul. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $140$ ».`,
    r`**Étape 1 — Calculer la variance de X.**
Pour $X\sim\mathcal B(100\,;\,0{,}3)$ : $V(X)=np(1-p)=100\times0{,}3\times0{,}7=21$.
**Étape 2 — Appliquer la formule pour Y.**
$V(Y)=V(-2X+50)=(-2)^2V(X)=4\times21=84$.
**Étape 3 — Contrôler.**
Le signe de $-2$ n'influe pas sur la variance, qui ne dépend que du carré du coefficient. L'écart type de $Y$ vaut $\sqrt{84}\approx9{,}17$, soit $2$ fois l'écart type de $X$ ($\sqrt{21}\approx4{,}58$).

> **Conclusion.** On obtient $V(Y)=\boxed{84}$.`,
    r`**Étape 1 — Identifier la loi.**
Chaque question est une épreuve de Bernoulli indépendante de probabilité de succès $p=\frac{1}{5}$ (un seul choix correct sur cinq) et il y a $n=20$ questions : $X\sim\mathcal B\left(20\,;\,\frac{1}{5}\right)$.
**Étape 2 — Calculer espérance et variance.**
$E(X)=np=20\times\frac{1}{5}=4$ et $V(X)=np(1-p)=20\times\frac{1}{5}\times\frac{4}{5}=3{,}2$.
**Étape 3 — Écarter les distracteurs.**
La proposition A donne bien ces deux valeurs : elle est vraie. La proposition B confond espérance avec $p$ ; la proposition C divise la variance par $2$ ; la proposition D prend $E(X)=5$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $E(X)=4$ et $V(X)=3{,}2$ ».`,
    r`**Étape 1 — Calculer la variance de X.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{2}\right)$ : $V(X)=n\times\frac{1}{2}\times\frac{1}{2}=\frac{n}{4}$.
**Étape 2 — Appliquer la formule pour G.**
$V(G)=V(4X-n)=4^2V(X)=16\times\frac{n}{4}=4n$.
**Étape 3 — Contrôler.**
Pour $n=8$ : $V(X)=2$ et $V(G)=16\times2=32$, ce qui correspond à $4n=4\times8=32$. La valeur $4n$ est bien positive.

> **Conclusion.** On obtient $V(G)=\boxed{4n}$, soit [code]4*n[/code].`,
  ],
  "tle-binomiale-methodes-s3": [
    r`**Étape 1 — Identifier la loi.**
Les $10$ lancers sont identiques et indépendants, avec succès « obtenir face » de probabilité $p=\frac{1}{2}$ : $X\sim\mathcal B\left(10\,;\,\frac{1}{2}\right)$.
**Étape 2 — Passer au complément.**
$(X\ge1)$ est le contraire de $(X=0)$, donc $P(X\ge1)=1-P(X=0)=1-\left(\frac{1}{2}\right)^{10}=1-\frac{1}{1\,024}=\frac{1\,023}{1\,024}$, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B est $P(X=0)$ ; la proposition C est la probabilité d'une issue d'un seul lancer ; la proposition D est $10\times\frac{1}{1\,024}$, un calcul erroné. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1\,023}{1\,024}$ ».`,
    r`**Étape 1 — Justifier le modèle.**
Chaque lancer donne un succès « obtenir un $6$ » de probabilité $\frac{1}{6}$ ou un échec de probabilité $\frac{5}{6}$ ; les $4$ lancers sont identiques et indépendants, donc $X\sim\mathcal B\left(4\,;\,\frac{1}{6}\right)$.
**Étape 2 — Calculer P(X=0).**
$P(X=0)=\binom{4}{0}\left(\frac{1}{6}\right)^0\left(\frac{5}{6}\right)^4=\frac{625}{1\,296}\approx0{,}482\,25$.
**Étape 3 — Arrondir.**
À $10^{-3}$ près, on obtient $0{,}482$.

> **Conclusion.** On obtient $P(X=0)\approx\boxed{0.482}$.`,
    r`**Étape 1 — Identifier la loi.**
Les $3$ lancers sont indépendants et la probabilité d'obtenir face est $p=0{,}6$ à chaque lancer : $X\sim\mathcal B(3\,;\,0{,}6)$.
**Étape 2 — Calculer P(X=3).**
$P(X=3)=\binom{3}{3}(0{,}6)^3(0{,}4)^0=(0{,}6)^3=0{,}216$.
**Étape 3 — Contrôler.**
Obtenir trois faces signifie enchaîner trois fois face : $0{,}6\times0{,}6\times0{,}6=0{,}216$. Le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** On obtient $P(X=3)=\boxed{0{,}216}$, donc la réponse est « 0.216 ».`,
    r`**Étape 1 — Passer au complément.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{4}\right)$ : $P(X\ge1)=1-P(X=0)$.
**Étape 2 — Calculer P(X=0).**
$P(X=0)=\left(1-\frac{1}{4}\right)^n=\left(\frac{3}{4}\right)^n$.
**Étape 3 — Conclure et contrôler.**
Ainsi $P(X\ge1)=1-\left(\frac{3}{4}\right)^n$. Pour $n=1$, on obtient $1-\frac{3}{4}=\frac{1}{4}$, la probabilité d'un succès à l'unique épreuve. Pour $n=2$, $1-\frac{9}{16}=\frac{7}{16}=0{,}4375$.

> **Conclusion.** On obtient $P(X\ge1)=\boxed{1-\left(\dfrac{3}{4}\right)^n}$, soit [code]1-(3/4)^n[/code].`,
    r`**Étape 1 — Exprimer la probabilité.**
Si $X_n$ est le nombre de $6$ en $n$ lancers, $X_n\sim\mathcal B\left(n\,;\,\frac{1}{6}\right)$ et $P(X_n\ge1)=1-\left(\frac{5}{6}\right)^n$.
**Étape 2 — Résoudre l'inéquation.**
La condition $1-\left(\frac{5}{6}\right)^n>0{,}9$ équivaut à $\left(\frac{5}{6}\right)^n<0{,}1$. Comme $\ln\frac{5}{6}<0$, on obtient $n>\frac{\ln0{,}1}{\ln(5/6)}\approx12{,}63$.
**Étape 3 — Prendre le plus petit entier et écarter les distracteurs.**
Le plus petit entier strictement supérieur à $12{,}63$ est $n=13$, proposition B. On vérifie : $1-\left(\frac{5}{6}\right)^{12}\approx0{,}888<0{,}9$ et $1-\left(\frac{5}{6}\right)^{13}\approx0{,}907>0{,}9$. La proposition A arrondit par défaut, la proposition D correspond au seuil $0{,}99$.

> **Conclusion.** La bonne réponse est la proposition B : « $13$ ».`,
    r`**Étape 1 — Exprimer la probabilité.**
Si $X_n$ est le nombre de $6$ en $n$ lancers, $X_n\sim\mathcal B\left(n\,;\,\frac{1}{6}\right)$ et $P(X_n\ge1)=1-\left(\frac{5}{6}\right)^n$.
**Étape 2 — Résoudre l'inéquation.**
La condition $P(X_n\ge1)\ge0{,}95$ équivaut à $\left(\frac{5}{6}\right)^n\le0{,}05$. Comme $\ln\frac{5}{6}<0$, on obtient $n\ge\frac{\ln0{,}05}{\ln(5/6)}\approx16{,}43$.
**Étape 3 — Prendre le plus petit entier.**
Le plus petit entier convenable est donc $n=17$. On vérifie : $\left(\frac{5}{6}\right)^{16}\approx0{,}0541>0{,}05$ et $\left(\frac{5}{6}\right)^{17}\approx0{,}0451\le0{,}05$.

> **Conclusion.** Il faut lancer le dé au moins $\boxed{17}$ fois.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : $(X\ge1)$ est le contraire de $(X=0)$, donc $P(X\ge1)=1-P(X=0)$ : A est vraie. Pour B : $(X\ge a)$ est le contraire de $(X\le a-1)$, donc $P(X\ge a)=1-P(X\le a-1)$ : B est vraie. Pour C : justifier les quatre points du schéma de Bernoulli (deux issues, répétition, identité de $p$, indépendance) est la première étape de la rédaction : C est vraie.
**Étape 2 — Vérifier la proposition D.**
Sans remise, la probabilité de succès change à chaque tirage : le schéma de Bernoulli n'est pas respecté. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $k=0$ : $P(X=0)=\binom{n}{0}\left(\frac{1}{6}\right)^0\left(1-\frac{1}{6}\right)^n$.
**Étape 2 — Simplifier.**
On a $\binom{n}{0}=1$, $\left(\frac{1}{6}\right)^0=1$ et $1-\frac{1}{6}=\frac{5}{6}$, donc $P(X=0)=\left(\frac{5}{6}\right)^n$.
**Étape 3 — Contrôler.**
Pour $n=4$, on obtient $\left(\frac{5}{6}\right)^4=\frac{625}{1\,296}\approx0{,}482$ : aucun $6$ en quatre lancers a bien cette probabilité.

> **Conclusion.** On obtient $P(X=0)=\boxed{\left(\dfrac{5}{6}\right)^n}$, soit [code](5/6)^n[/code].`,
    r`**Étape 1 — Identifier la loi.**
Les $6$ parties sont indépendantes et identiques, avec succès « gagner » de probabilité $p=0{,}3$ : $X\sim\mathcal B(6\,;\,0{,}3)$.
**Étape 2 — Passer au complément.**
$P(X\ge1)=1-P(X=0)=1-(0{,}7)^6$.
**Étape 3 — Calculer et écarter les distracteurs.**
$(0{,}7)^6=0{,}117\,649$, donc $P(X\ge1)=1-0{,}117\,649=0{,}882\,351\approx0{,}882$, proposition B. La proposition A est $P(X=0)$ ; la proposition C est $P(X=1)=6\times0{,}3\times(0{,}7)^5\approx0{,}303$ ; la proposition D vient de $1-(0{,}3)^6$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}882$ ».`,
    r`**Étape 1 — Identifier la loi.**
Chaque tirage avec remise donne une boule rouge avec la probabilité $p=\frac{5}{12}$, indépendamment des autres ; il y a $n=4$ tirages : $X\sim\mathcal B\left(4\,;\,\frac{5}{12}\right)$.
**Étape 2 — Passer au complément.**
$P(X\ge1)=1-P(X=0)=1-\left(\frac{7}{12}\right)^4=1-\frac{2\,401}{20\,736}=\frac{18\,335}{20\,736}$.
**Étape 3 — Arrondir.**
$\frac{18\,335}{20\,736}\approx0{,}884\,21$, soit $0{,}884$ à $10^{-3}$ près.

> **Conclusion.** On obtient $P(X\ge1)\approx\boxed{0.884}$.`,
    r`**Étape 1 — Identifier la loi et passer au complément.**
$X$ suit la loi binomiale $\mathcal B(8\,;\,0{,}25)$. L'événement $(X\ge1)$ est le contraire de $(X=0)$, donc $P(X\ge1)=1-P(X=0)$.
**Étape 2 — Calculer P(X=0).**
$P(X=0)=\binom{8}{0}(0{,}25)^0(0{,}75)^8=(1-0{,}25)^8=(0{,}75)^8\approx0{,}100\,113$.
**Étape 3 — Soustraire et contrôler.**
$P(X\ge1)\approx1-0{,}100\,113=0{,}899\,887$, soit $0{,}8999$ à $10^{-4}$ près. On vérifie la cohérence : $0{,}100\,113+0{,}899\,887=1$ et le résultat est proche de $1$, car la probabilité d'obtenir au moins un succès en huit épreuves est grande.

> **Conclusion.** On obtient $P(X\ge1)\approx\boxed{0{,}8999}$, donc la réponse est « 0.8999 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : le tirage se fait avec remise, donc la probabilité de tirer une boule rouge reste $p=0{,}2$ à chaque tirage et les tirages sont indépendants : $X\sim\mathcal B(5\,;\,0{,}2)$, A est vraie. Pour B : $P(X=0)=\binom{5}{0}(0{,}2)^0(0{,}8)^5=0{,}32768$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : $P(X\ge1)=1-P(X=0)=1-0{,}32768=0{,}67232$ : C est vraie. Pour D : $E(X)=np=5\times0{,}2=1$, et non $20$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier la loi.**
Chaque question est une épreuve de Bernoulli indépendante de probabilité de succès $p=\frac{1}{4}$ (un seul choix correct sur quatre) et il y a $n=20$ questions : $X\sim\mathcal B\left(20\,;\,\frac{1}{4}\right)$.
**Étape 2 — Passer au complément.**
$P(X\ge1)=1-P(X=0)=1-\left(\frac{3}{4}\right)^{20}\approx1-0{,}003\,17=0{,}996\,83$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $P(X=0)$ ; la proposition B est $\frac{1}{4}$ ; la proposition D est $P(X\ge2)\approx0{,}976$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}9968$ ».`,
    r`**Étape 1 — Identifier la loi et passer au complément.**
$X\sim\mathcal B\left(12\,;\,\frac{1}{6}\right)$ et $P(X\ge2)=1-P(X=0)-P(X=1)$.
**Étape 2 — Calculer les deux termes.**
$P(X=0)=\left(\frac{5}{6}\right)^{12}\approx0{,}112\,157$ et $P(X=1)=12\times\frac{1}{6}\times\left(\frac{5}{6}\right)^{11}=2\times\left(\frac{5}{6}\right)^{11}\approx0{,}269\,176$.
**Étape 3 — Soustraire et arrondir.**
$P(X\ge2)\approx1-0{,}112\,157-0{,}269\,176=0{,}618\,667$, soit $0{,}6187$ à $10^{-4}$ près.

> **Conclusion.** On obtient $P(X\ge2)\approx\boxed{0.6187}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : ce sont les formules de l'espérance et de la variance d'une loi binomiale : A est vraie. Pour B : $(X\ge1)$ est le contraire de $(X=0)$ et $P(X=0)=\left(\frac{1}{2}\right)^{10}=0{,}5^{10}$, donc $P(X\ge1)=1-0{,}5^{10}$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : le contraire de $(X\ge a)$ est $(X\le a-1)$, donc $P(X\ge a)=1-P(X\le a-1)$ et non $1-P(X\le a)$ : C est fausse. Pour D : une résolution complète se termine par une phrase en français précisant l'événement, c'est la bonne pratique de rédaction : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Passer au complément.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{5}\right)$ : $P(X\ge1)=1-P(X=0)$.
**Étape 2 — Calculer P(X=0).**
$P(X=0)=\binom{n}{0}\left(\frac{1}{5}\right)^0\left(\frac{4}{5}\right)^n=\left(\frac{4}{5}\right)^n$.
**Étape 3 — Conclure et contrôler.**
Ainsi $P(X\ge1)=1-\left(\frac{4}{5}\right)^n$. Pour $n=1$, on obtient $1-\frac{4}{5}=\frac{1}{5}$, la probabilité d'un succès à l'unique épreuve. Pour $n=2$, $1-\frac{16}{25}=\frac{9}{25}=0{,}36$.

> **Conclusion.** On obtient $P(X\ge1)=\boxed{1-\left(\dfrac{4}{5}\right)^n}$, soit [code]1-(4/5)^n[/code].`,
    r`**Étape 1 — Identifier la loi.**
Chaque appareil tombe en panne avec la probabilité $p=0{,}1$ (puisque $90\,\%$ fonctionnent), indépendamment des autres, et on teste $n=10$ appareils : $X\sim\mathcal B(10\,;\,0{,}1)$.
**Étape 2 — Passer au complément.**
$P(X\ge1)=1-P(X=0)=1-(0{,}9)^{10}=1-0{,}348\,678\,44=0{,}651\,321\,56$.
**Étape 3 — Écarter les distracteurs.**
La proposition D donne $0{,}6513$ à $10^{-4}$ près : c'est la réponse. La proposition A est $P(X=0)$ ; la proposition B est $P(X=1)=10\times0{,}1\times(0{,}9)^9\approx0{,}3874$ ; la proposition C est la probabilité qu'un appareil fonctionne. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}6513$ ».`,
    r`**Étape 1 — Exprimer la probabilité.**
Si $X_n$ est le nombre de faces en $n$ lancers, $X_n\sim\mathcal B\left(n\,;\,\frac{1}{3}\right)$ et $P(X_n\ge1)=1-\left(\frac{2}{3}\right)^n$.
**Étape 2 — Résoudre l'inéquation.**
La condition $P(X_n\ge1)>0{,}99$ équivaut à $\left(\frac{2}{3}\right)^n<0{,}01$. Comme $\ln\frac{2}{3}<0$, on obtient $n>\frac{\ln0{,}01}{\ln(2/3)}\approx11{,}36$.
**Étape 3 — Prendre le plus petit entier.**
Le plus petit entier convenable est donc $n=12$. On vérifie : $\left(\frac{2}{3}\right)^{11}\approx0{,}0116>0{,}01$ et $\left(\frac{2}{3}\right)^{12}\approx0{,}0077<0{,}01$.

> **Conclusion.** Il faut lancer la pièce au moins $\boxed{12}$ fois.`,
    r`**Étape 1 — Identifier la loi et l'événement.**
Chaque pièce est défectueuse avec la probabilité $p=0{,}05$, indépendamment des autres, sur $n=40$ pièces : $X\sim\mathcal B(40\,;\,0{,}05)$. On cherche $P(1\le X\le3)=P(X=1)+P(X=2)+P(X=3)$.
**Étape 2 — Calculer chaque terme.**
$P(X=0)=(0{,}95)^{40}\approx0{,}128\,49$ ; $P(X=1)=40\times0{,}05\times(0{,}95)^{39}\approx0{,}270\,51$ ; $P(X=2)=780\times0{,}0025\times(0{,}95)^{38}\approx0{,}277\,62$ ; $P(X=3)=9\,880\times0{,}000\,125\times(0{,}95)^{37}\approx0{,}185\,08$.
**Étape 3 — Additionner et écarter les distracteurs.**
$0{,}270\,51+0{,}277\,62+0{,}185\,08=0{,}733\,21$, soit $0{,}733$ à $10^{-3}$ près, proposition A. La proposition B est $P(X\le3)\approx0{,}862$ ; la proposition C est $P(X\ge1)\approx0{,}872$ ; la proposition D est $P(X=3)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}733$ ».`,
    r`**Étape 1 — Identifier la loi.**
Les $n$ lancers sont indépendants et identiques, avec succès « obtenir face » de probabilité $p=\frac{1}{2}$ : $X_n\sim\mathcal B\left(n\,;\,\frac{1}{2}\right)$.
**Étape 2 — Passer au complément.**
$P(X_n\ge1)=1-P(X_n=0)=1-\left(1-\frac{1}{2}\right)^n=1-\left(\frac{1}{2}\right)^n$.
**Étape 3 — Contrôler.**
Pour $n=1$, on obtient $1-\frac{1}{2}=\frac{1}{2}$, ce qui est bien la probabilité d'obtenir face. Pour $n=3$, $1-\frac{1}{8}=\frac{7}{8}=0{,}875$. Quand $n$ augmente, $\left(\frac{1}{2}\right)^n$ tend vers $0$ et la probabilité tend vers $1$.

> **Conclusion.** On obtient $P(X_n\ge1)=\boxed{1-\left(\dfrac{1}{2}\right)^n}$, soit [code]1-(1/2)^n[/code].`,
  ],
  "tle-probabilites-p10-s8": [
    r`**Étape 1 — Énoncer la loi binomiale.**
Si $X$ compte les succès dans $n$ épreuves de Bernoulli indépendantes de paramètre $p$, alors pour tout entier $k$ compris entre $0$ et $n$,
$$P(X=k)=\binom{n}{k}p^{k}(1-p)^{n-k}.$$
En effet, il faut choisir les $k$ épreuves qui donnent un succès, ce qui se fait de $\binom{n}{k}$ façons, et chaque schéma précis a pour probabilité $p^{k}(1-p)^{n-k}$.

**Étape 2 — Repérer la proposition correcte.**
La proposition B, $\binom{n}{k}p^{k}(1-p)^{n-k}$, est exactement la formule de la loi binomiale.

**Étape 3 — Écarter les autres propositions.**
La proposition A échange les rôles de $p$ et de $1-p$ : elle donnerait la probabilité de $n-k$ succès. La proposition C omet le coefficient binomial $\binom{n}{k}$. La proposition D remplace ce coefficient par $n$ et utilise de plus un quotient $\binom{k}{n}$ qui n'a pas de sens ici.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom{n}{k}p^{k}(1-p)^{n-k}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=3$ et $p=0{,}5$, donc $1-p=0{,}5$. On cherche $P(X=2)$, avec $k=2$.

**Étape 2 — Appliquer la formule.**
La loi binomiale donne
$$P(X=2)=\binom{3}{2}(0{,}5)^2(0{,}5)^{3-2}=3\times(0{,}5)^2\times(0{,}5)^1.$$
On a $\binom{3}{2}=3$ et $(0{,}5)^2\times(0{,}5)=0{,}5^3=0{,}125$.

**Étape 3 — Calculer.**
Ainsi $P(X=2)=3\times0{,}125=0{,}375$. On peut vérifier que $P(X=2)=P(X=1)$ par symétrie lorsque $p=0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}375}$.`,
    r`**Étape 1 — Interpréter le cas $n=0$.**
Pour $n=0$, le schéma de Bernoulli ne comporte aucune épreuve. Le nombre de succès est donc nécessairement égal à $0$, de façon certaine.

**Étape 2 — Vérifier avec la formule.**
La formule de la loi binomiale donne
$$P(X_0=0)=\binom{0}{0}p^{0}(1-p)^{0}=1\times1\times1=1.$$
L'événement certain correspond bien à la valeur $1$.

**Étape 3 — Conclure.**
Le cas $n=0$ est le cas de base de la démonstration par récurrence de la loi binomiale : l'affirmation $P(X_0=0)=1$ est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=4$, $p=0{,}2$ et $1-p=0{,}8$. On cherche $P(X=1)$, donc $k=1$.

**Étape 2 — Écrire puis calculer chaque facteur.**
La formule donne
$$P(X=1)=\binom{4}{1}(0{,}2)^1(0{,}8)^{4-1}=4\times0{,}2\times0{,}8^3.$$
Or $0{,}8^2=0{,}64$ et $0{,}8^3=0{,}512$.

**Étape 3 — Effectuer le produit.**
On obtient $4\times0{,}2=0{,}8$, puis $0{,}8\times0{,}512=0{,}4096$. Donc $P(X=1)=0{,}4096$.

> **Conclusion.** On obtient $\boxed{0{,}4096}$.`,
    r`**Étape 1 — Séparer selon la $(n+1)$-ième épreuve.**
Pour avoir exactement $k$ succès à l'issue des $n+1$ épreuves, deux situations incompatibles sont possibles : soit les $n$ premières épreuves donnent $k$ succès et la dernière est un échec, soit elles donnent $k-1$ succès et la dernière est un succès.

**Étape 2 — Utiliser l'indépendance.**
La première situation a pour probabilité $P(X_n=k)(1-p)$, la seconde $P(X_n=k-1)p$. Comme les événements sont incompatibles, on les ajoute :
$$P(X_{n+1}=k)=P(X_n=k)(1-p)+P(X_n=k-1)p.$$

**Étape 3 — Écarter les autres propositions.**
La proposition A échange $p$ et $1-p$ dans les deux termes. La proposition B omet les facteurs $p$ et $1-p$. La proposition C fait intervenir $X_n=k+1$ au lieu de $X_n=k-1$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $P(X_n=k)(1-p)+P(X_n=k-1)p$ ».`,
    r`**Étape 1 — Énoncer la relation de Pascal.**
Pour tout $n\ge1$ et tout entier $k$ tel que $1\le k\le n$, on a
$$\binom{n+1}{k}=\binom{n}{k}+\binom{n}{k-1}.$$
Cette relation exprime qu'une partie de cardinal $k$ dans un ensemble à $n+1$ éléments contient ou ne contient pas le dernier élément.

**Étape 2 — Repérer la proposition correcte.**
La proposition A reproduit exactement cette relation, avec les conventions usuelles $\binom{n}{k}=0$ lorsque $k\notin\{0,\dots,n\}$.

**Étape 3 — Écarter les autres propositions.**
La proposition B comporte une soustraction au lieu d'une somme. La proposition C utilise $\binom{n}{k+1}$ au lieu de $\binom{n}{k-1}$, ce qui ne correspond pas à Pascal. La proposition D remplace la somme par un produit, ce qui est faux en général.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{n+1}{k}=\binom{n}{k}+\binom{n}{k-1}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=5$, $p=0{,}4$ et $1-p=0{,}6$. On cherche $P(X=2)$.

**Étape 2 — Calculer les trois facteurs.**
On a $\binom{5}{2}=10$, $p^2=0{,}4^2=0{,}16$ et $(1-p)^3=0{,}6^3=0{,}216$. La formule donne
$$P(X=2)=10\times0{,}16\times0{,}216.$$

**Étape 3 — Effectuer le produit.**
On calcule $0{,}16\times0{,}216=0{,}03456$, puis $10\times0{,}03456=0{,}3456$. Ainsi $P(X=2)=0{,}3456$.

> **Conclusion.** On obtient $\boxed{0{,}3456}$.`,
    r`**Étape 1 — Appliquer la formule pour $k=n$.**
Pour $X\sim\mathcal B(n\,;\,p)$, la formule donne avec $k=n$ :
$$P(X=n)=\binom{n}{n}p^{n}(1-p)^{n-n}.$$

**Étape 2 — Simplifier.**
On sait que $\binom{n}{n}=1$ et $(1-p)^0=1$. Par ailleurs $p^n$ reste inchangé. Ainsi
$$P(X=n)=1\times p^n\times1=p^n.$$

**Étape 3 — Interpréter.**
Obtenir $n$ succès signifie que toutes les épreuves sont des succès ; par indépendance, la probabilité est le produit de $n$ fois $p$, soit $p^n$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=5$, $p=0{,}4$ et $1-p=0{,}6$. On cherche $P(X=3)$, donc $k=3$.

**Étape 2 — Calculer les facteurs.**
On a $\binom{5}{3}=10$, $p^3=0{,}4^3=0{,}064$ et $(1-p)^2=0{,}6^2=0{,}36$. Donc
$$P(X=3)=10\times0{,}064\times0{,}36.$$

**Étape 3 — Effectuer le produit.**
On calcule $0{,}064\times0{,}36=0{,}02304$, puis $10\times0{,}02304=0{,}2304$. Ainsi $P(X=3)=0{,}2304$.

> **Conclusion.** On obtient $\boxed{0{,}2304}$.`,
    r`**Étape 1 — Écrire la loi pour $n=4$ et $p=0{,}5$.**
Pour $X\sim\mathcal B(4\,;\,0{,}5)$, on a $p=1-p=0{,}5$, donc $p^k(1-p)^{4-k}=0{,}5^4=\frac{1}{16}$ pour tout $k$. Ainsi $P(X=k)=\frac{\binom{4}{k}}{16}$.

**Étape 2 — Vérifier les propositions A, B et C.**
Pour $k=0$ : $P(X=0)=\frac{\binom{4}{0}}{16}=\frac{1}{16}$, la proposition A est vraie. Pour $k=4$ : $P(X=4)=\frac{\binom{4}{4}}{16}=\frac{1}{16}$, la proposition B est vraie. Pour $k=2$ : $P(X=2)=\frac{\binom{4}{2}}{16}=\frac{6}{16}=\frac{3}{8}$, la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Pour $k=1$ : $P(X=1)=\frac{\binom{4}{1}}{16}=\frac{4}{16}=\frac{1}{4}$, et non $\frac{1}{8}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=\frac{1}{16}$ », la proposition B : « $P(X=4)=\frac{1}{16}$ » et la proposition C : « $P(X=2)=\frac{3}{8}$ ».`,
    r`**Étape 1 — Remplacer les deux probabilités au rang $n$.**
Par hypothèse de récurrence, $P(X_n=k)=\binom{n}{k}p^k(1-p)^{n-k}$ et $P(X_n=k-1)=\binom{n}{k-1}p^{k-1}(1-p)^{n-(k-1)}$.

**Étape 2 — Multiplier par $(1-p)$ et par $p$.**
Le premier terme multiplié par $(1-p)$ vaut $\binom{n}{k}p^k(1-p)^{n+1-k}$. Le second multiplié par $p$ vaut $\binom{n}{k-1}p^{k}(1-p)^{n+1-k}$ car $n-(k-1)=n+1-k$.

**Étape 3 — Regrouper par Pascal.**
La somme s'écrit
$$\left[\binom{n}{k}+\binom{n}{k-1}\right]p^{k}(1-p)^{n+1-k}=\binom{n+1}{k}p^{k}(1-p)^{n+1-k}.$$
C'est la proposition C. La proposition A utilise le mauvais coefficient binomial, la proposition B le mauvais exposant de $p$ et la proposition D le mauvais exposant de $1-p$.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{n+1}{k}p^{k}(1-p)^{n+1-k}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=6$, $p=0{,}5$ et $1-p=0{,}5$. On cherche $P(X=2)$.

**Étape 2 — Écrire la formule.**
Comme $p=1-p=\frac{1}{2}$, chaque terme de probabilité élémentaire vaut $\left(\frac{1}{2}\right)^6=\frac{1}{64}$. Donc
$$P(X=2)=\binom{6}{2}\left(\frac{1}{2}\right)^6=\frac{15}{64}.$$

**Étape 3 — Passer à l'écriture décimale.**
On a $\binom{6}{2}=\frac{6\times5}{2}=15$, et $15/64=0{,}234375$, puisque $64\times0{,}234375=15$. Ainsi $P(X=2)=0{,}234375$.

> **Conclusion.** On obtient $\boxed{0{,}234375}$.`,
    r`**Étape 1 — Utiliser la séparation au rang $n+1$.**
Pour $k=0$, la formule de récurrence donne
$$P(X_{n+1}=0)=P(X_n=0)(1-p)+P(X_n=-1)p.$$
Or $P(X_n=-1)=0$, donc $P(X_{n+1}=0)=P(X_n=0)(1-p)$.

**Étape 2 — Résoudre la récurrence.**
En partant de $P(X_0=0)=1$, on obtient de proche en proche
$$P(X_{n+1}=0)=(1-p)^{n+1}.$$
On peut aussi appliquer directement la formule de la loi binomiale avec $k=0$.

**Étape 3 — Conclure.**
La probabilité d'obtenir aucun succès en $n+1$ épreuves indépendantes est le produit de $n+1$ échecs, chacun de probabilité $1-p$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=5$, $p=0{,}2$ et $1-p=0{,}8$. On cherche $P(X=2)$.

**Étape 2 — Calculer les facteurs.**
On a $\binom{5}{2}=10$, $p^2=0{,}2^2=0{,}04$ et $(1-p)^3=0{,}8^3=0{,}512$. Donc
$$P(X=2)=10\times0{,}04\times0{,}512.$$

**Étape 3 — Effectuer le produit.**
On a $0{,}04\times0{,}512=0{,}02048$, puis $10\times0{,}02048=0{,}2048$. Ainsi $P(X=2)=0{,}2048$.

> **Conclusion.** On obtient $\boxed{0{,}2048}$.`,
    r`**Étape 1 — Calculer $P(X=0)$ et $P(X=1)$.**
Pour $X\sim\mathcal B(3\,;\,0{,}4)$, on a $P(X=0)=0{,}6^3=0{,}216$, donc la proposition A est vraie. Ensuite,
$$P(X=1)=\binom{3}{1}\times0{,}4\times0{,}6^2=3\times0{,}4\times0{,}36=0{,}432,$$
donc la proposition B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
On calcule $P(X=2)=\binom{3}{2}\times0{,}4^2\times0{,}6=3\times0{,}16\times0{,}6=0{,}288$, et non $0{,}216$ : la proposition C est fausse. Enfin $P(X=3)=0{,}4^3=0{,}064$, donc la proposition D est vraie.

**Étape 3 — Contrôler la somme.**
On vérifie que $0{,}216+0{,}432+0{,}288+0{,}064=1$, ce qui confirme tous les calculs.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=0{,}216$ », la proposition B : « $P(X=1)=0{,}432$ » et la proposition D : « $P(X=3)=0{,}064$ ».`,
    r`**Étape 1 — Écrire la relation de récurrence.**
La séparation selon la dernière épreuve donne
$$P(X_{n+1}=k)=P(X_n=k)(1-p)+P(X_n=k-1)p.$$
En utilisant la formule de la loi binomiale au rang $n$ :
$$P(X_{n+1}=k)=\binom{n}{k}p^{k}(1-p)^{n-k}(1-p)+\binom{n}{k-1}p^{k-1}(1-p)^{n-(k-1)}p.$$

**Étape 2 — Simplifier les exposants.**
Le premier terme devient $\binom{n}{k}p^{k}(1-p)^{n+1-k}$ et le second devient $\binom{n}{k-1}p^{k}(1-p)^{n+1-k}$.

**Étape 3 — Comparer aux propositions.**
La somme de ces deux termes correspond à la proposition C. La proposition A omet le facteur $(1-p)$ dans le premier terme et un facteur $p$ dans le second. La proposition B omet $(1-p)$ dans le premier terme. La proposition D comporte $p^{k-1}$ et l'exposant $n+2-k$, qui sont incorrects.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{n}{k}p^{k}(1-p)^{n+1-k}+\binom{n}{k-1}p^{k}(1-p)^{n+1-k}$ ».`,
    r`**Étape 1 — Reconnaître une loi binomiale.**
On répète $n=6$ épreuves de Bernoulli indépendantes de paramètre $p=0{,}1$. Le nombre $X$ de succès suit donc la loi $\mathcal B(6\,;\,0{,}1)$. On cherche $P(X=2)$.

**Étape 2 — Appliquer la formule.**
On a $1-p=0{,}9$, donc
$$P(X=2)=\binom{6}{2}(0{,}1)^2(0{,}9)^4=15\times0{,}01\times0{,}6561.$$

**Étape 3 — Calculer.**
On a $0{,}9^2=0{,}81$, $0{,}9^4=0{,}6561$, puis $15\times0{,}01=0{,}15$ et $0{,}15\times0{,}6561=0{,}098415$. Donc $P(X=2)=0{,}098415$.

> **Conclusion.** On obtient $\boxed{0{,}098415}$.`,
    r`**Étape 1 — Conditionner par la dernière épreuve.**
On note $S_{n+1}$ l'événement « la $(n+1)$-ième épreuve est un succès », de probabilité $p$. Les deux événements $A=\{X_n=k\}\cap\overline{S_{n+1}}$ et $B=\{X_n=k-1\}\cap S_{n+1}$ sont incompatibles et leur réunion est $\{X_{n+1}=k\}$.

**Étape 2 — Utiliser l'indépendance.**
Par indépendance de la dernière épreuve avec les précédentes, $P(A)=P(X_n=k)(1-p)$ et $P(B)=P(X_n=k-1)p$. Donc
$$P(X_{n+1}=k)=P(X_n=k)(1-p)+P(X_n=k-1)p.$$

**Étape 3 — Conclure.**
C'est bien l'indépendance des épreuves qui permet de multiplier les probabilités, et l'incompatibilité des deux cas qui permet de les additionner. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer l'événement.**
Pour $X\sim\mathcal B(6\,;\,0{,}7)$, l'événement $X\ge4$ est la réunion disjointe des événements $X=4$, $X=5$ et $X=6$. Ainsi
$$P(X\ge4)=P(X=4)+P(X=5)+P(X=6).$$

**Étape 2 — Calculer chaque terme.**
On a $1-p=0{,}3$. Pour $k=4$ : $\binom{6}{4}\times0{,}7^4\times0{,}3^2=15\times0{,}2401\times0{,}09=0{,}324135$. Pour $k=5$ : $\binom{6}{5}\times0{,}7^5\times0{,}3=6\times0{,}16807\times0{,}3=0{,}302526$. Pour $k=6$ : $0{,}7^6=0{,}117649$.

**Étape 3 — Additionner.**
On obtient $0{,}324135+0{,}302526+0{,}117649=0{,}74431$. Donc $P(X\ge4)=0{,}74431$.

> **Conclusion.** On obtient $\boxed{0{,}74431}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $k=0$, la récurrence donne $P(X_{n+1}=0)=P(X_n=0)(1-p)+P(X_n=-1)p=P(X_n=0)(1-p)$, donc la proposition A est vraie. Pour $k=n+1$, elle donne $P(X_{n+1}=n+1)=P(X_n=n+1)(1-p)+P(X_n=n)p=P(X_n=n)p$, donc la proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
Pour $0\le k\le n$, la relation $P(X_{n+1}=k)=P(X_n=k)(1-p)+P(X_n=k-1)p$ fait intervenir deux valeurs de $X_n$ : $P(X_n=k)$ et $P(X_n=k-1)$. La proposition C est donc fausse.

**Étape 3 — Vérifier la proposition D.**
En appliquant la formule de la loi binomiale avec $k=n+1$, on obtient $P(X_{n+1}=n+1)=\binom{n+1}{n+1}p^{n+1}=p^{n+1}$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X_{n+1}=0)=(1-p)P(X_n=0)$ », la proposition B : « $P(X_{n+1}=n+1)=p\,P(X_n=n)$ » et la proposition D : « $P(X_{n+1}=n+1)=p^{n+1}$ ».`,
  ],
  "tle-probabilites-p10-s9": [
    r`**Étape 1 — Écrire les deux probabilités.**
Pour $0\le k\le n-1$, la formule de la loi binomiale donne
$$P(X=k)=\binom{n}{k}p^{k}(1-p)^{n-k},\qquad P(X=k+1)=\binom{n}{k+1}p^{k+1}(1-p)^{n-k-1}.$$

**Étape 2 — Former le rapport et simplifier.**
Le quotient vaut
$$\frac{P(X=k+1)}{P(X=k)}=\frac{\binom{n}{k+1}}{\binom{n}{k}}\cdot\frac{p}{1-p}.$$
Or $\frac{\binom{n}{k+1}}{\binom{n}{k}}=\frac{n-k}{k+1}$. Donc le rapport est $\frac{n-k}{k+1}\cdot\frac{p}{1-p}$.

**Étape 3 — Écarter les autres propositions.**
La proposition A inverse le quotient des coefficients binomiaux. La proposition C inverse le rapport $\frac{p}{1-p}$. La proposition D remplace $n-k$ par $n$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{n-k}{k+1}\cdot\frac{p}{1-p}$ ».`,
    r`**Étape 1 — Calculer $(n+1)p$.**
Ici $n=8$ et $p=0{,}5$, donc $(n+1)p=9\times0{,}5=4{,}5$. Comme ce nombre n'est pas entier, la loi admet un mode unique.

**Étape 2 — Appliquer la formule du mode.**
Le mode est $k_0=\lfloor (n+1)p\rfloor=\lfloor 4{,}5\rfloor=4$. En effet, le rapport $\frac{P(X=k+1)}{P(X=k)}$ est supérieur à $1$ si et seulement si $k+1<4{,}5$, c'est-à-dire $k\le3$ : la suite croît jusqu'à $k=4$ puis décroît.

**Étape 3 — Conclure.**
La valeur la plus probable du nombre de succès est donc $k=4$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Étudier le rapport des probabilités.**
Pour $0\le k\le n-1$, le rapport $\frac{P(X=k+1)}{P(X=k)}$ est supérieur à $1$ si et seulement si $k+1<(n+1)p$. Le plus souvent, il existe un unique entier $k_0$ tel que la suite croisse jusqu'à $k_0$ puis décroisse.

**Étape 2 — Examiner le cas où $(n+1)p$ est entier.**
Si $(n+1)p=m$ avec $m$ entier, alors pour $k=m-1$, on a $k+1=m=(n+1)p$, donc le rapport vaut exactement $1$. Ainsi $P(X=m)=P(X=m-1)$ : la loi admet deux modes $m-1$ et $m$.

**Étape 3 — Conclure.**
Le mode n'est donc pas toujours unique : il l'est lorsque $(n+1)p$ n'est pas entier, et il y en a deux lorsque $(n+1)p$ est un entier compris entre $1$ et $n$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $(n+1)p$.**
Ici $n=9$ et $p=\frac{1}{3}$, donc $(n+1)p=10\times\frac{1}{3}=\frac{10}{3}\approx3{,}33$. Ce nombre n'est pas entier, donc le mode est unique.

**Étape 2 — Prendre la partie entière.**
Le mode vaut $k_0=\lfloor (n+1)p\rfloor=\lfloor 3{,}33\ldots\rfloor=3$. Le rapport est supérieur à $1$ si et seulement si $k+1<\frac{10}{3}$, soit $k\le2$ : la suite croît jusqu'à $k=3$ puis décroît.

**Étape 3 — Conclure.**
La valeur la plus probable est donc $k=3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Utiliser le rapport des probabilités.**
Pour $0\le k\le n-1$, on a
$$\frac{P(X=k+1)}{P(X=k)}=\frac{n-k}{k+1}\cdot\frac{p}{1-p}.$$
Ce rapport est supérieur à $1$ si et seulement si $(n-k)p>(k+1)(1-p)$, ce qui donne après développement $np>k+1-p$, soit $k+1<(n+1)p$.

**Étape 2 — Localiser le maximum.**
La suite des probabilités croît tant que $k+1<(n+1)p$ et décroît ensuite. Le maximum est donc atteint en $k_0=\lfloor (n+1)p\rfloor$, la partie entière de $(n+1)p$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $\lfloor np\rfloor$, est décalée par rapport au bon seuil. La proposition B utilise $1-p$ au lieu de $p$. La proposition D, $\lceil (n+1)p\rceil$, donne l'entier supérieur et non inférieur. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\lfloor (n+1)p\rfloor$ ».`,
    r`**Étape 1 — Écrire le rapport.**
Pour $0\le k\le n-1$,
$$\frac{P(X=k+1)}{P(X=k)}=\frac{n-k}{k+1}\cdot\frac{p}{1-p}.$$
Comme $0<p<1$, tous les facteurs sont strictement positifs et ce rapport est supérieur à $1$ si et seulement si $(n-k)p>(k+1)(1-p)$.

**Étape 2 — Développer l'inégalité.**
On obtient $np-kp>k+1-p-kp$, soit $np>k+1-p$, c'est-à-dire $k+1<(n+1)p$. La proposition A est donc correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition B donne l'inégalité inverse, qui correspond à une décroissance. La proposition C déplace le terme $p$ et compare $k$ au lieu de $k+1$ au seuil $(n+1)p$. La proposition D utilise le seuil $np$ et oublie le décalage par $k+1$.

> **Conclusion.** La bonne réponse est la proposition A : « $k+1<(n+1)p$ ».`,
    r`**Étape 1 — Calculer $(n+1)p$.**
Ici $n=6$ et $p=0{,}4$, donc $(n+1)p=7\times0{,}4=2{,}8$. Ce nombre n'est pas entier.

**Étape 2 — Appliquer la formule du mode.**
Le mode est $k_0=\lfloor 2{,}8\rfloor=2$. En effet, le rapport est supérieur à $1$ si et seulement si $k+1<2{,}8$, soit $k\le1$ : la suite croît jusqu'à $k=2$ puis décroît.

**Étape 3 — Conclure.**
La valeur la plus probable est donc $k=2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Étudier le rapport au voisinage de $m$.**
Supposons $(n+1)p=m$ entier, avec $0<p<1$, donc $1\le m\le n$. Le rapport $\frac{P(X=k+1)}{P(X=k)}$ est supérieur à $1$ si et seulement si $k+1<m$ et inférieur à $1$ si et seulement si $k+1>m$.

**Étape 2 — Examiner le rang $k=m-1$.**
Pour $k=m-1$, on a $k+1=m=(n+1)p$, donc le rapport vaut exactement $1$. On en déduit $P(X=m)=P(X=m-1)$. Pour $k<m-1$ la suite croît et pour $k\ge m$ elle décroît.

**Étape 3 — Conclure.**
Les deux valeurs $m-1$ et $m$ donnent donc le même maximum, et aucune autre valeur ne l'atteint. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $(n+1)p$.**
Ici $n=4$ et $p=\frac{1}{4}$, donc $(n+1)p=5\times\frac{1}{4}=\frac{5}{4}=1{,}25$. Ce nombre n'est pas entier.

**Étape 2 — Appliquer la formule du mode.**
Le mode est $k_0=\lfloor 1{,}25\rfloor=1$. Le rapport est supérieur à $1$ si et seulement si $k+1<1{,}25$, soit $k\le0$ : on a $P(X=1)>P(X=0)$, puis $P(X=2)<P(X=1)$.

**Étape 3 — Conclure.**
La valeur la plus probable est donc $k=1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Le rapport $\frac{P(X=k+1)}{P(X=k)}$ est supérieur à $1$ pour $k+1<(n+1)p$ et inférieur à $1$ pour $k+1>(n+1)p$. La suite croît donc puis décroît : elle est unimodale. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Si $(n+1)p=3$ est entier, les deux modes sont $3-1=2$ et $3$ : la proposition B est vraie. Par définition, le mode est la valeur de $k$ qui maximise $P(X=k)$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Si $(n+1)p=4{,}2$, le mode est bien $k_0=\lfloor4{,}2\rfloor=4$. Mais pour $k=4$, on a $k+1=5>4{,}2$, donc le rapport $\frac{P(X=5)}{P(X=4)}$ est inférieur à $1$, soit $P(X=5)<P(X=4)$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite $P(X=k)$ est croissante puis décroissante. », la proposition B : « Si $(n+1)p=3$, les modes sont $k=2$ et $k=3$. » et la proposition C : « Le mode est la valeur de $k$ qui maximise $P(X=k)$. ».`,
    r`**Étape 1 — Utiliser le critère du rapport.**
Le rapport $\frac{P(X=k+1)}{P(X=k)}$ est supérieur à $1$ si et seulement si $k+1<(n+1)p$, égal à $1$ si $k+1=(n+1)p$, et inférieur à $1$ sinon. Ici $(n+1)p=7$ est un entier.

**Étape 2 — Localiser l'égalité.**
Pour $k=6$, on a $k+1=7=(n+1)p$, donc le rapport vaut $1$ et $P(X=7)=P(X=6)$. Pour $k<6$, le rapport est supérieur à $1$ : la suite croît jusqu'à $k=6$. Pour $k>6$, le rapport est inférieur à $1$ : la suite décroît à partir de $k=7$.

**Étape 3 — Conclure.**
Le maximum est donc atteint pour les deux valeurs $k=6$ et $k=7$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $k=6$ et $k=7$ ».`,
    r`**Étape 1 — Calculer $(n+1)p$.**
Ici $n=11$ et $p=\frac{1}{3}$, donc $(n+1)p=12\times\frac{1}{3}=4$. Ce nombre est entier : la loi admet deux modes consécutifs.

**Étape 2 — Déterminer ces deux modes.**
Les modes sont $4-1=3$ et $4$. En effet, pour $k=3$, on a $k+1=4=(n+1)p$, donc le rapport $\frac{P(X=4)}{P(X=3)}$ vaut $1$ : $P(X=4)=P(X=3)$, et la suite croît avant $k=3$ puis décroît après $k=4$.

**Étape 3 — Répondre à la question posée.**
La plus petite valeur de $k$ qui maximise $P(X=k)$ est donc $k=3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la formule du mode.**
Ici $(n+1)p=2{,}3$, qui n'est pas entier. Le mode est donc unique et vaut $k_0=\lfloor2{,}3\rfloor=2$.

**Étape 2 — Vérifier avec le rapport.**
Le rapport $\frac{P(X=k+1)}{P(X=k)}$ est supérieur à $1$ si et seulement si $k+1<2{,}3$, c'est-à-dire $k\le1$. La suite croît donc de $k=0$ à $k=2$, puis décroît à partir de $k=2$, car pour $k=2$ on a $k+1=3>2{,}3$.

**Étape 3 — Conclure.**
Le maximum est bien atteint en $k=2$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $(n+1)p$.**
Ici $n=20$ et $p=0{,}35$, donc $(n+1)p=21\times0{,}35=7{,}35$. Ce nombre n'est pas entier, donc le mode est unique.

**Étape 2 — Appliquer la formule.**
Le mode vaut $k_0=\lfloor7{,}35\rfloor=7$. Le rapport est supérieur à $1$ si et seulement si $k+1<7{,}35$, soit $k\le6$ : la suite croît jusqu'à $k=7$, puis pour $k=7$ on a $k+1=8>7{,}35$ et la suite décroît.

**Étape 3 — Conclure.**
La valeur la plus probable est donc $k=7$.

> **Conclusion.** On obtient $\boxed{7}$.`,
    r`**Étape 1 — Calculer $(n+1)p$.**
Ici $n=10$ et $p=0{,}3$, donc $(n+1)p=11\times0{,}3=3{,}3$. Le mode est $k_0=\lfloor3{,}3\rfloor=3$ : la proposition A est vraie.

**Étape 2 — Comparer les probabilités successives.**
Le rapport $\frac{P(X=k+1)}{P(X=k)}$ est supérieur à $1$ si et seulement si $k+1<3{,}3$. Pour $k=2$, on a $k+1=3<3{,}3$, donc $P(X=3)>P(X=2)$ : la proposition B est vraie. Pour $k=3$, on a $k+1=4>3{,}3$, donc $P(X=4)<P(X=3)$ : la proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour $k$ entier tel que $0\le k\le2$, on a $k+1\le3<3{,}3$, donc le rapport est strictement supérieur à $1$ et $P(X=k+1)>P(X=k)$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le mode est $k=3$. », la proposition B : « $P(X=3)>P(X=2)$. » et la proposition D : « Pour tout entier $k$ tel que $0\le k\le2$, $P(X=k+1)>P(X=k)$. ».`,
    r`**Étape 1 — Rappeler le critère.**
La loi binomiale admet deux modes distincts exactement lorsque $(n+1)p$ est un entier compris entre $1$ et $n$ : les deux modes sont alors $(n+1)p-1$ et $(n+1)p$.

**Étape 2 — Tester chaque situation.**
Pour la proposition A, $(n+1)p=\frac{9}{2}=4{,}5$ n'est pas entier : mode unique $k=4$. Pour la proposition B, $(n+1)p=\frac{10}{3}\approx3{,}33$ n'est pas entier : mode unique $k=3$. Pour la proposition D, $(n+1)p=4{,}2$ n'est pas entier : mode unique $k=4$.

**Étape 3 — Conclure pour la proposition C.**
Pour la proposition C, $(n+1)p=5$ est entier : les deux modes sont $4$ et $5$. C'est la seule situation donnant deux modes distincts.

> **Conclusion.** La bonne réponse est la proposition C : « $(n+1)p=5$ ».`,
    r`**Étape 1 — Traduire l'hypothèse sur le mode.**
Pour $X\sim\mathcal B(n\,;\,\frac{1}{3})$, on a $(n+1)p=\frac{n+1}{3}$. Le mode unique vaut $3$ si et seulement si $3<\frac{n+1}{3}<4$, c'est-à-dire $9<n+1<12$.

**Étape 2 — Encadrer $n$.**
La double inégalité donne $8<n<11$, donc $n\in\{9,10\}$. Les deux valeurs conviennent : pour $n=9$, $\frac{n+1}{3}=\frac{10}{3}$ et le mode est $3$ ; pour $n=10$, $\frac{n+1}{3}=\frac{11}{3}$ et le mode est encore $3$.

**Étape 3 — Chercher la plus petite valeur.**
Pour $n=8$, on a $\frac{n+1}{3}=3$, qui est entier : les modes sont $2$ et $3$, donc le mode n'est pas unique et égal à $3$. La plus petite valeur possible est donc $n=9$.

> **Conclusion.** On obtient $\boxed{9}$.`,
    r`**Étape 1 — Étudier le signe du rapport.**
Pour $0\le k\le n-1$, le rapport $\frac{P(X=k+1)}{P(X=k)}$ est supérieur à $1$ si et seulement si $k+1<(n+1)p$, et inférieur à $1$ si et seulement si $k+1>(n+1)p$.

**Étape 2 — Utiliser la partie entière.**
On suppose $(n+1)p$ non entier et on pose $k_0=\lfloor (n+1)p\rfloor$. Alors $k_0<(n+1)p<k_0+1$. Pour $0\le k\le k_0-1$, on a $k+1\le k_0<(n+1)p$, donc $P(X=k+1)>P(X=k)$. Pour $k_0\le k\le n-1$, on a $k+1\ge k_0+1>(n+1)p$, donc $P(X=k+1)<P(X=k)$.

**Étape 3 — Conclure.**
La suite est bien strictement croissante pour $0\le k\le k_0$ et strictement décroissante pour $k_0\le k\le n$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire la condition sur le mode.**
Pour $X\sim\mathcal B(n\,;\,0{,}45)$, on a $(n+1)p=0{,}45(n+1)$. Le mode vaut $8$ si et seulement si $8\le0{,}45(n+1)<9$, c'est-à-dire $\frac{8}{0{,}45}\le n+1<\frac{9}{0{,}45}$.

**Étape 2 — Calculer les bornes.**
On a $\frac{8}{0{,}45}=\frac{800}{45}=\frac{160}{9}\approx17{,}78$ et $\frac{9}{0{,}45}=20$. Donc $17{,}78\le n+1<20$, ce qui donne les entiers $n+1\in\{18,19\}$, soit $n\in\{17,18\}$.

**Étape 3 — Vérifier la plus petite valeur.**
Pour $n=17$, $(n+1)p=18\times0{,}45=8{,}1$, dont la partie entière est $8$ : le mode est bien $8$. Pour $n=16$, $(n+1)p=17\times0{,}45=7{,}65$ et le mode vaut $7$. La plus petite valeur est donc $n=17$.

> **Conclusion.** On obtient $\boxed{17}$.`,
    r`**Étape 1 — Utiliser l'étude générale du rapport.**
Quand $(n+1)p=6$ est entier, le rapport $\frac{P(X=k+1)}{P(X=k)}$ est supérieur à $1$ pour $k+1<6$, égal à $1$ pour $k+1=6$, et inférieur à $1$ pour $k+1>6$.

**Étape 2 — Identifier les deux modes.**
L'égalité du rapport pour $k=5$ donne $P(X=6)=P(X=5)$, et la suite croît avant $k=5$ puis décroît après $k=6$. Les deux modes sont donc $k=5$ et $k=6$, et $P(X=5)=P(X=6)$ : les propositions A et B sont vraies.

**Étape 3 — Vérifier les propositions C et D.**
Pour $k=6$, on a $k+1=7>6$, donc le rapport est inférieur à $1$ et $P(X=7)<P(X=6)$ : la proposition C est vraie. Pour $k=4$, on a $k+1=5<6$, donc $P(X=5)>P(X=4)$ et non l'égalité : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les modes sont $k=5$ et $k=6$. », la proposition B : « $P(X=5)=P(X=6)$. » et la proposition C : « $P(X=6)>P(X=7)$. ».`,
  ],
  "tle-binomiale-approf-problemes-s0": [
    r`**Étape 1 — Décrire une issue élémentaire.**
Une issue élémentaire est une suite de $n=4$ lettres, chacune valant S ou E. Il y a donc $2$ choix pour la première lettre, $2$ pour la deuxième, $2$ pour la troisième et $2$ pour la quatrième.
**Étape 2 — Calculer et écarter les distracteurs.**
Le nombre d'issues est $2^4=16$, proposition B. La proposition A est $2^3$ ; la proposition C est $n$ ; la proposition D est $4!$, qui serait le nombre de permutations de $4$ objets distincts. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $16$ ».`,
    r`**Étape 1 — Choisir les rangs des succès.**
Une issue comportant exactement $2$ succès est déterminée par le choix des $2$ rangs occupés par les succès parmi les $5$ rangs disponibles ; les autres rangs sont des échecs.
**Étape 2 — Calculer le coefficient binomial.**
Le nombre d'issues est $\binom{5}{2}=\dfrac{5\times4}{2}=10$.
**Étape 3 — Contrôler.**
On peut lister ces issues par la position des deux S : $(1,2)$, $(1,3)$, $(1,4)$, $(1,5)$, $(2,3)$, $(2,4)$, $(2,5)$, $(3,4)$, $(3,5)$, $(4,5)$, soit bien $10$ issues.

> **Conclusion.** Il y a $\boxed{10}$ issues comportant exactement $2$ succès.`,
    r`**Étape 1 — Identifier l'issue.**
Une issue comportant exactement un succès est par exemple $SEE$ : elle comporte un succès et deux échecs.
**Étape 2 — Calculer sa probabilité.**
Par indépendance, sa probabilité vaut $p(1-p)^2$. Ici $p=0{,}5$, donc $0{,}5\times(0{,}5)^2=(0{,}5)^3=0{,}125$.
**Étape 3 — Contrôler.**
Toutes les issues de l'univers pour $n=3$ ont la même probabilité $0{,}125$ et il y en a $2^3=8$ : la somme vaut $8\times0{,}125=1$, ce qui est cohérent.

> **Conclusion.** La probabilité vaut $\boxed{0{,}125}$, donc la réponse est « 0.125 ».`,
    r`**Étape 1 — Décomposer l'issue.**
L'issue comporte $2$ succès et $1$ échec : sa probabilité est le produit de $2$ facteurs $p$ et de $1$ facteur $1-p$.
**Étape 2 — Écrire la probabilité.**
Par indépendance des épreuves, la probabilité vaut $p\times p\times(1-p)=p^2(1-p)$.
**Étape 3 — Contrôler.**
Pour $p=0{,}5$, on obtient $(0{,}5)^2\times0{,}5=0{,}125$. Pour $p=0{,}3$, on obtient $0{,}09\times0{,}7=0{,}063$.

> **Conclusion.** La probabilité vaut $\boxed{p^2(1-p)}$, soit [code]p^2*(1-p)[/code].`,
    r`**Étape 1 — Dénombrer les issues réalisant (X = 1).**
L'événement $(X=1)$ réunit les issues comportant un seul succès : $SEE$, $ESE$ et $EES$, soit $\binom{4}{1}=4$ issues.
**Étape 2 — Calculer la probabilité de chacune.**
Pour $p=0{,}5$, chaque issue a pour probabilité $p(1-p)^3=(0{,}5)\times(0{,}5)^3=(0{,}5)^4=0{,}0625$.
**Étape 3 — Additionner et écarter les distracteurs.**
$P(X=1)=4\times0{,}0625=0{,}25$, proposition B. La proposition A est la probabilité d'une seule issue ; la proposition C est $P(X=2)=\binom{4}{2}(0{,}5)^4=0{,}375$ ; la proposition D est $p$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}25$ ».`,
    r`**Étape 1 — Choisir les rangs des succès.**
Une issue comportant exactement $3$ succès parmi $6$ épreuves est déterminée par le choix des $3$ rangs des succès parmi les $6$ rangs ; les $3$ autres rangs sont des échecs.
**Étape 2 — Calculer.**
Le nombre d'issues est $\binom{6}{3}=\dfrac{6\times5\times4}{3!}=\dfrac{120}{6}=20$.
**Étape 3 — Contrôler.**
On a $\binom{6}{3}=\binom{6}{3}$ par symétrie et $\binom{6}{0}+\cdots+\binom{6}{6}=2^6=64$ : $1+6+15+20+15+6+1=64$.

> **Conclusion.** Il y a $\boxed{20}$ issues comportant exactement $3$ succès.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : chaque issue élémentaire est une suite de $n$ lettres S ou E : A est vraie. Pour B : deux issues distinctes diffèrent par au moins une lettre, elles ne peuvent pas se réaliser simultanément : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : par indépendance, on multiplie les $k$ probabilités $p$ des succès et les $n-k$ probabilités $1-p$ des échecs, soit $p^k(1-p)^{n-k}$ : C est vraie. Pour D : le nombre d'issues est $\binom{n}{k}$, qui compte les choix des rangs des succès, et non $k!$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Décomposer l'issue.**
L'issue comporte $1$ succès et $3$ échecs : sa probabilité est le produit d'un facteur $p$ et de $3$ facteurs $1-p$.
**Étape 2 — Écrire la probabilité.**
Par indépendance des épreuves, la probabilité vaut $p\times(1-p)\times(1-p)\times(1-p)=p(1-p)^3$.
**Étape 3 — Contrôler.**
Pour $p=0{,}5$, on obtient $0{,}5\times(0{,}5)^3=0{,}0625$. Pour $p=0{,}2$, on obtient $0{,}2\times(0{,}8)^3=0{,}1024$.

> **Conclusion.** La probabilité vaut $\boxed{p(1-p)^3}$, soit [code]p*(1-p)^3[/code].`,
    r`**Étape 1 — Dénombrer les issues.**
Pour $n=3$, l'événement $(X=1)$ réunit $SEE$, $ESE$ et $EES$, soit $\binom{3}{1}=3$ issues.
**Étape 2 — Calculer la probabilité de chacune.**
Par indépendance, chaque issue comportant un succès et deux échecs a pour probabilité $p(1-p)^2$.
**Étape 3 — Additionner et écarter les distracteurs.**
$P(X=1)=3p(1-p)^2$, proposition A. La proposition B oublie le coefficient $\binom{3}{1}=3$ ; la proposition C est $P(X=2)=3p^2(1-p)$ ; la proposition D est $P(X=3)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $3p(1-p)^2$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal B(4\,;\,0{,}2)$ et $k=1$ : $P(X=1)=\binom{4}{1}(0{,}2)^1(0{,}8)^3$.
**Étape 2 — Calculer chaque facteur.**
$\binom{4}{1}=4$, $(0{,}2)^1=0{,}2$ et $(0{,}8)^3=0{,}512$.
**Étape 3 — Multiplier et contrôler.**
$P(X=1)=4\times0{,}2\times0{,}512=0{,}8\times0{,}512=0{,}4096$. On peut vérifier par les issues : il y a $4$ issues comportant un succès et trois échecs, chacune de probabilité $0{,}2\times(0{,}8)^3=0{,}1024$, et $4\times0{,}1024=0{,}4096$. Le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** On obtient $P(X=1)=\boxed{0.4096}$.`,
    r`**Étape 1 — Dénombrer les issues.**
Pour $X\sim\mathcal B(3\,;\,0{,}5)$, l'événement $(X=1)$ réunit $\binom{3}{1}=3$ issues, chacune de probabilité $p(1-p)^2$.
**Étape 2 — Calculer.**
$p(1-p)^2=0{,}5\times(0{,}5)^2=0{,}125$, donc $P(X=1)=3\times0{,}125=0{,}375$.
**Étape 3 — Contrôler.**
Pour $n=3$ et $p=0{,}5$, les probabilités sont $P(X=0)=0{,}125$, $P(X=1)=0{,}375$, $P(X=2)=0{,}375$ et $P(X=3)=0{,}125$ ; leur somme vaut $1$.

> **Conclusion.** On obtient $P(X=1)=\boxed{0{,}375}$, donc la réponse est « 0.375 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : en sommant la formule de la loi binomiale et en utilisant la formule du binôme, $\sum_{k=0}^{n}\binom{n}{k}p^k(1-p)^{n-k}=(p+1-p)^n=1$ : A est vraie. Pour B : c'est la même identité écrite avec les probabilités $P(X=k)$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : les événements $(X=0)$, $(X=1)$, $(X=2)$, $(X=3)$ partitionnent l'univers, la somme de leurs probabilités vaut donc $1$ : C est vraie. Pour D : la somme des probabilités vaut toujours $1$, tandis que $np$ est l'espérance $E(X)$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire la formule.**
$P(X=2)=\binom{6}{2}\left(\frac{1}{3}\right)^2\left(\frac{2}{3}\right)^4$.
**Étape 2 — Calculer.**
$\binom{6}{2}=15$, $\left(\frac{1}{3}\right)^2=\frac{1}{9}$ et $\left(\frac{2}{3}\right)^4=\frac{16}{81}$. Donc $P(X=2)=15\times\frac{1}{9}\times\frac{16}{81}=\frac{240}{729}=\frac{80}{243}$, proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $\frac{1}{9}\times\frac{16}{81}$, sans le coefficient binomial ; la proposition B utilise le coefficient $6$ au lieu de $15$ ; la proposition D utilise l'exposant $3$ sur $\frac{1}{3}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{80}{243}$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $X\sim\mathcal B\left(5\,;\,\frac{1}{4}\right)$ et $k=2$ : $P(X=2)=\binom{5}{2}\left(\frac{1}{4}\right)^2\left(\frac{3}{4}\right)^3$.
**Étape 2 — Calculer exactement.**
$\binom{5}{2}=10$, $\left(\frac{1}{4}\right)^2=\frac{1}{16}$ et $\left(\frac{3}{4}\right)^3=\frac{27}{64}$. Ainsi $P(X=2)=\frac{10\times27}{1\,024}=\frac{270}{1\,024}=\frac{135}{512}$.
**Étape 3 — Arrondir.**
$\frac{135}{512}=0{,}263\,671\,875$, soit $0{,}2637$ à $10^{-4}$ près.

> **Conclusion.** On obtient $P(X=2)\approx\boxed{0.2637}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : l'événement $(X=k)$ est la réunion des issues comportant $k$ succès, qui sont au nombre de $\binom{n}{k}$ : A est vraie. Pour B : une issue est entièrement déterminée par l'ensemble des rangs où se trouvent les succès, d'où le choix de $k$ rangs parmi $n$ : B est vraie. Pour C : pour $n=3$, les trois issues $SEE$, $ESE$ et $EES$ comportent un seul succès : C est vraie.
**Étape 2 — Vérifier la proposition D.**
Ces trois issues comportent chacune un succès et deux échecs, elles ont donc la même probabilité $p(1-p)^2$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Décomposer l'issue.**
L'issue comporte $2$ succès et $3$ échecs : sa probabilité est le produit de $2$ facteurs $p$ et de $3$ facteurs $1-p$.
**Étape 2 — Écrire la probabilité.**
Par indépendance des épreuves, la probabilité vaut $p\times p\times(1-p)\times(1-p)\times(1-p)=p^2(1-p)^3$.
**Étape 3 — Contrôler.**
Pour $p=0{,}5$, on obtient $(0{,}5)^5=0{,}03125$. Pour $p=0{,}2$, on obtient $0{,}04\times(0{,}8)^3=0{,}04\times0{,}512=0{,}02048$.

> **Conclusion.** La probabilité vaut $\boxed{p^2(1-p)^3}$, soit [code]p^2*(1-p)^3[/code].`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal B(7\,;\,0{,}4)$ et $k=3$ : $P(X=3)=\binom{7}{3}(0{,}4)^3(0{,}6)^4$.
**Étape 2 — Calculer.**
$\binom{7}{3}=35$, $(0{,}4)^3=0{,}064$ et $(0{,}6)^4=0{,}1296$. Donc $P(X=3)=35\times0{,}064\times0{,}1296=35\times0{,}008\,294\,4=0{,}290\,304$.
**Étape 3 — Arrondir et écarter les distracteurs.**
À $10^{-3}$ près, on obtient $0{,}290$, proposition D. La proposition C correspond à $P(X=4)$ ; la proposition B oublie le coefficient binomial ; la proposition A oublie à la fois le coefficient et l'exposant. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}290$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $X\sim\mathcal B(10\,;\,0{,}1)$ et $k=2$ : $P(X=2)=\binom{10}{2}(0{,}1)^2(0{,}9)^8$.
**Étape 2 — Calculer.**
$\binom{10}{2}=45$, $(0{,}1)^2=0{,}01$ et $(0{,}9)^8\approx0{,}430\,467$. Donc $P(X=2)\approx45\times0{,}01\times0{,}430\,467=0{,}45\times0{,}430\,467\approx0{,}193\,710$.
**Étape 3 — Arrondir.**
À $10^{-4}$ près, on obtient $0{,}1937$.

> **Conclusion.** On obtient $P(X=2)\approx\boxed{0.1937}$.`,
    r`**Étape 1 — Traduire « X pair ».**
Pour $X\sim\mathcal B\left(4\,;\,\frac{1}{4}\right)$, les valeurs paires possibles sont $X=0$, $X=2$ et $X=4$ : ces trois cas sont disjoints, donc $P(X\text{ pair})=P(X=0)+P(X=2)+P(X=4)$.
**Étape 2 — Calculer chaque terme.**
$P(X=0)=\left(\frac{3}{4}\right)^4=\frac{81}{256}$ ; $P(X=2)=\binom{4}{2}\left(\frac{1}{4}\right)^2\left(\frac{3}{4}\right)^2=6\times\frac{9}{256}=\frac{54}{256}=\frac{27}{128}$ ; $P(X=4)=\left(\frac{1}{4}\right)^4=\frac{1}{256}$.
**Étape 3 — Additionner et écarter les distracteurs.**
$\frac{81}{256}+\frac{54}{256}+\frac{1}{256}=\frac{136}{256}=\frac{17}{32}$, proposition C. La proposition A est $P(X=0)$ ; la proposition B est $P(X=2)$ ; la proposition D suppose à tort que les deux parités sont équiprobables. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{17}{32}$ ».`,
    r`**Étape 1 — Dénombrer les issues.**
L'événement $(X=1)$ est réalisé par les $\binom{3}{1}=3$ issues comportant un succès et deux échecs : $SEE$, $ESE$ et $EES$.
**Étape 2 — Calculer la probabilité de chacune.**
Chaque issue a pour probabilité $p(1-p)^2$ par indépendance des épreuves.
**Étape 3 — Conclure et contrôler.**
Ainsi $P(X=1)=3p(1-p)^2$. Pour $p=0{,}5$, on obtient $3\times0{,}5\times0{,}125=0{,}1875$, et pour $p=1$, on obtient $0$ (aucun échec possible).

> **Conclusion.** On obtient $P(X=1)=\boxed{3p(1-p)^2}$, soit [code]3*p*(1-p)^2[/code].`,
  ],
  "tle-binomiale-approf-problemes-s1": [
    r`**Étape 1 — Appliquer la linéarité de l'espérance.**
Pour $X=X_1+\cdots+X_n$, la linéarité de l'espérance donne $E(X)=E(X_1)+\cdots+E(X_n)$ sans hypothèse d'indépendance.
**Étape 2 — Calculer chaque terme.**
Chaque $X_i$ suit la loi de Bernoulli de paramètre $p$, donc $E(X_i)=p$. Ainsi $E(X)=n\times p=np$, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B est $E(X_i)$ ; la proposition C est le nombre d'épreuves $n$ ; la proposition D est la variance $V(X)=np(1-p)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $np$ ».`,
    r`**Étape 1 — Utiliser les valeurs prises par X_i.**
La variable $X_i$ de Bernoulli de paramètre $p$ prend la valeur $1$ avec la probabilité $p$ et la valeur $0$ avec la probabilité $1-p$.
**Étape 2 — Simplifier X_i au carré.**
Comme $1^2=1$ et $0^2=0$, on a $X_i^2=X_i$. Donc $E(X_i^2)=E(X_i)=p$.
**Étape 3 — Conclure pour p = 0,3.**
Avec $p=0{,}3$, on obtient $E(X_i^2)=0{,}3$. On peut aussi calculer directement : $E(X_i^2)=1^2\times0{,}3+0^2\times0{,}7=0{,}3$.

> **Conclusion.** On obtient $E(X_i^2)=\boxed{0.3}$.`,
    r`**Étape 1 — Calculer l'espérance.**
Pour $X_i$ de Bernoulli de paramètre $p=0{,}4$, on a $E(X_i)=p=0{,}4$ et $E(X_i^2)=E(X_i)=0{,}4$ puisque $X_i^2=X_i$.
**Étape 2 — Appliquer la formule de la variance.**
$V(X_i)=E(X_i^2)-E(X_i)^2=0{,}4-(0{,}4)^2=0{,}4-0{,}16=0{,}24$.
**Étape 3 — Contrôler.**
On retrouve la formule $V(X_i)=p(1-p)=0{,}4\times0{,}6=0{,}24$. La variance est bien positive et inférieure à $E(X_i)=0{,}4$.

> **Conclusion.** On obtient $V(X_i)=\boxed{0{,}24}$, donc la réponse est « 0.24 ».`,
    r`**Étape 1 — Décomposer X.**
On écrit $X=X_1+\cdots+X_n$ où les $X_i$ sont des variables de Bernoulli indépendantes de paramètre $p=\frac{1}{3}$.
**Étape 2 — Appliquer la linéarité de l'espérance.**
$E(X)=E(X_1)+\cdots+E(X_n)=n\times\frac{1}{3}=\frac{n}{3}$.
**Étape 3 — Contrôler.**
Pour $n=6$, la formule donne $\frac{6}{3}=2$ succès en moyenne, ce qui correspond à un tiers des $6$ épreuves. Pour $n=3$, on obtient $1$.

> **Conclusion.** On obtient $E(X)=\boxed{\dfrac{n}{3}}$, soit [code]n/3[/code].`,
    r`**Étape 1 — Écrire l'identité utilisée.**
Dans le calcul direct de $E(X)$, on transforme $k\binom{n}{k}$ pour $k\ge1$ grâce à l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$ : c'est la proposition B.
**Étape 2 — Vérifier sur un exemple.**
Pour $n=5$ et $k=2$ : $k\binom{n}{k}=2\times10=20$ et $n\binom{n-1}{k-1}=5\times\binom{4}{1}=5\times4=20$. L'égalité est vérifiée.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie le facteur $n$ ; la proposition C garde $\binom{n}{k-1}$ avec le mauvais coefficient ; la proposition D remplace $n$ par $n-1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $k\binom{n}{k}=n\binom{n-1}{k-1}$ ».`,
    r`**Étape 1 — Utiliser la formule de E(X(X-1)).**
Dans le calcul direct, on établit $E(X(X-1))=n(n-1)p^2$ pour $X\sim\mathcal B(n\,;\,p)$.
**Étape 2 — Calculer chaque facteur.**
Ici $n=10$ et $p=0{,}2$, donc $n(n-1)=10\times9=90$ et $p^2=0{,}04$.
**Étape 3 — Multiplier et contrôler.**
$E(X(X-1))=90\times0{,}04=3{,}6$. On peut vérifier que $E(X(X-1))\ge0$ et que $E(X(X-1))=E(X^2)-E(X)$ avec $E(X)=2$ et $V(X)=1{,}6$, soit $E(X^2)=5{,}6$ et $5{,}6-2=3{,}6$.

> **Conclusion.** On obtient $E(X(X-1))=\boxed{3.6}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : $X_i$ prend les valeurs $0$ et $1$, donc $X_i^2=X_i$ : A est vraie. Pour B : $E(X_i)=p$ et $V(X_i)=E(X_i^2)-E(X_i)^2=p-p^2=p(1-p)$ : B est vraie. Pour C : la linéarité de l'espérance donne $E(X)=nE(X_i)=np$ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
Les variances de variables indépendantes s'additionnent et ne se multiplient pas : $V(X)=V(X_1)+\cdots+V(X_n)=np(1-p)$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{2}\right)$ : $V(X)=np(1-p)$.
**Étape 2 — Calculer.**
$V(X)=n\times\frac{1}{2}\times\frac{1}{2}=\frac{n}{4}$.
**Étape 3 — Contrôler.**
Pour $n=4$, on obtient $V(X)=1$, ce qui correspond à $4\times0{,}25$. Pour $n=8$, $V(X)=2$ et l'écart type vaut $\sqrt{2}\approx1{,}41$, ce qui est cohérent avec $E(X)=4$.

> **Conclusion.** On obtient $V(X)=\boxed{\dfrac{n}{4}}$, soit [code]n/4[/code].`,
    r`**Étape 1 — Utiliser l'identité k(k-1)C(n,k).**
Pour $k\ge2$, on a $k(k-1)\binom{n}{k}=n(n-1)\binom{n-2}{k-2}$. En sommant sur $k$ et en appliquant la formule du binôme, on obtient $E(X(X-1))=n(n-1)p^2$ : c'est la proposition A.
**Étape 2 — Comparer les distracteurs.**
La proposition B est $E(X)^2=n^2p^2$ ; la proposition C mélange avec $p(1-p)$ ; la proposition D est la variance $V(X)=np(1-p)$. Seule A donne $E(X(X-1))$.

> **Conclusion.** La bonne réponse est la proposition A : « $n(n-1)p^2$ ».`,
    r`**Étape 1 — Calculer E(X) et V(X).**
Pour $X\sim\mathcal B(5\,;\,0{,}4)$ : $E(X)=np=5\times0{,}4=2$ et $V(X)=np(1-p)=5\times0{,}4\times0{,}6=1{,}2$.
**Étape 2 — Utiliser E(X^2) = V(X) + E(X)^2.**
$E(X^2)=1{,}2+2^2=1{,}2+4=5{,}2$.
**Étape 3 — Contrôler.**
On peut aussi écrire $E(X^2)=E(X(X-1))+E(X)=5\times4\times0{,}16+2=3{,}2+2=5{,}2$. Les deux méthodes concordent : le moment d'ordre deux est bien supérieur au carré de l'espérance $E(X)^2=4$, ce qui est cohérent avec une variance strictement positive.

> **Conclusion.** On obtient $E(X^2)=\boxed{5.2}$.`,
    r`**Étape 1 — Identifier la loi.**
Pour $n=1$, la loi binomiale $\mathcal B(1\,;\,0{,}7)$ est la loi de Bernoulli de paramètre $p=0{,}7$.
**Étape 2 — Appliquer la formule de la variance.**
$V(X)=np(1-p)=1\times0{,}7\times0{,}3=0{,}21$.
**Étape 3 — Contrôler.**
$E(X)=0{,}7$, $E(X^2)=0{,}7$ et $V(X)=0{,}7-(0{,}7)^2=0{,}7-0{,}49=0{,}21$. La variance est bien positive.

> **Conclusion.** On obtient $V(X)=\boxed{0{,}21}$, donc la réponse est « 0.21 ».`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
La linéarité de l'espérance $E(X+Y)=E(X)+E(Y)$ est vraie sans hypothèse d'indépendance : A est vraie. En revanche, l'additivité des variances exige l'indépendance : B est vraie et D est fausse.
**Étape 2 — Vérifier la proposition C.**
Pour $X_i$ de Bernoulli de paramètre $p$ : $E(X_i^2)=E(X_i)=p$ donc $V(X_i)=p-p^2=p(1-p)$ : C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer E(X) et V(X).**
Pour $X\sim\mathcal B(3\,;\,0{,}5)$ : $E(X)=3\times0{,}5=1{,}5$ et $V(X)=3\times0{,}5\times0{,}5=0{,}75$.
**Étape 2 — En déduire E(X^2).**
La relation $V(X)=E(X^2)-E(X)^2$ donne $E(X^2)=V(X)+E(X)^2=0{,}75+(1{,}5)^2=0{,}75+2{,}25=3$, proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $V(X)$ ; la proposition B est $E(X)^2$ ; la proposition C est $E(X)$. Seule D donne le moment d'ordre deux.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Utiliser la formule de E(X(X-1)).**
Pour $X\sim\mathcal B(n\,;\,p)$ : $E(X(X-1))=n(n-1)p^2$.
**Étape 2 — Calculer chaque facteur.**
Ici $n=8$ et $p=0{,}25$, donc $n(n-1)=8\times7=56$ et $p^2=0{,}0625$.
**Étape 3 — Multiplier et contrôler.**
$E(X(X-1))=56\times0{,}0625=3{,}5$. On vérifie : $E(X)=2$, $V(X)=8\times0{,}25\times0{,}75=1{,}5$, donc $E(X^2)=1{,}5+4=5{,}5$ et $E(X^2)-E(X)=5{,}5-2=3{,}5$.

> **Conclusion.** On obtient $E(X(X-1))=\boxed{3.5}$.`,
    r`**Étape 1 — Appliquer la formule du moment factoriel.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{2}\right)$, on sait que $E(X(X-1))=n(n-1)p^2$.
**Étape 2 — Remplacer p par 1/2.**
$E(X(X-1))=n(n-1)\times\left(\frac{1}{2}\right)^2=\frac{n(n-1)}{4}$.
**Étape 3 — Contrôler.**
Pour $n=2$, on obtient $\frac{2\times1}{4}=\frac{1}{2}$. Directement, $X\sim\mathcal B\left(2\,;\,\frac{1}{2}\right)$ : $E(X)=1$, $V(X)=\frac{1}{2}$, $E(X^2)=\frac{3}{2}$ et $E(X(X-1))=\frac{3}{2}-1=\frac{1}{2}$.

> **Conclusion.** On obtient $E(X(X-1))=\boxed{\dfrac{n(n-1)}{4}}$, soit [code]n*(n-1)/4[/code].`,
    r`**Étape 1 — Vérifier la proposition A.**
En général $E(X^2)\ne E(X)^2$ : par exemple pour $X\sim\mathcal B(1\,;\,0{,}5)$, $E(X^2)=0{,}5$ tandis que $E(X)^2=0{,}25$. A est fausse.
**Étape 2 — Vérifier les propositions B et C.**
Par définition de la variance, $V(X)=E(X^2)-E(X)^2$, ce qui équivaut à $E(X^2)=V(X)+E(X)^2$ : B et C sont vraies.
**Étape 3 — Vérifier la proposition D.**
En développant $X(X-1)=X^2-X$ et par linéarité de l'espérance, $E(X(X-1))=E(X^2)-E(X)$ : D est vraie.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Calculer E(X(X-1)).**
Par l'identité $k(k-1)\binom{n}{k}=n(n-1)\binom{n-2}{k-2}$ et la formule du binôme, on obtient $E(X(X-1))=n(n-1)p^2$.
**Étape 2 — Exprimer la variance.**
Comme $E(X^2)=E(X(X-1))+E(X)=n(n-1)p^2+np$ et $V(X)=E(X^2)-E(X)^2$, il vient $V(X)=n(n-1)p^2+np-n^2p^2=np(1-p)$. C'est la proposition C.
**Étape 3 — Écarter les distracteurs.**
A aboutit à $V(X)=np$ ; B obtient le mauvais moment factoriel ; D utilise $n(n-1)p(1-p)$ qui ne donne pas $np(1-p)$ en général. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « On obtient $E(X(X-1))=n(n-1)p^2$, puis $V(X)=n(n-1)p^2+np-n^2p^2=np(1-p)$ ».`,
    r`**Étape 1 — Calculer E(X) et V(X).**
Pour $X\sim\mathcal B(20\,;\,0{,}3)$ : $E(X)=20\times0{,}3=6$ et $V(X)=20\times0{,}3\times0{,}7=4{,}2$.
**Étape 2 — En déduire E(X^2).**
$E(X^2)=V(X)+E(X)^2=4{,}2+6^2=4{,}2+36=40{,}2$.
**Étape 3 — Contrôler.**
On a $E(X(X-1))=20\times19\times0{,}09=34{,}2$ et $E(X^2)=34{,}2+E(X)=34{,}2+6=40{,}2$. Les deux calculs donnent le même résultat.

> **Conclusion.** On obtient $E(X^2)=\boxed{40.2}$.`,
    r`**Étape 1 — Développer le carré.**
$(X-2)^2=X^2-4X+4$, donc par linéarité de l'espérance $E\big((X-2)^2\big)=E(X^2)-4E(X)+4$.
**Étape 2 — Calculer E(X) et E(X^2).**
Pour $X\sim\mathcal B(10\,;\,0{,}4)$ : $E(X)=4$, $V(X)=10\times0{,}4\times0{,}6=2{,}4$ et $E(X^2)=2{,}4+16=18{,}4$.
**Étape 3 — Conclure et écarter les distracteurs.**
$E\big((X-2)^2\big)=18{,}4-4\times4+4=18{,}4-16+4=6{,}4$, proposition B. La proposition A est $V(X)$ ; la proposition D est $E(X^2)$ ; la proposition C est $E(X^2)-4E(X)+2$, erreur sur le dernier terme. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $6{,}4$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{4}\right)$ : $V(X)=np(1-p)$.
**Étape 2 — Calculer.**
$V(X)=n\times\frac{1}{4}\times\frac{3}{4}=\frac{3n}{16}$.
**Étape 3 — Contrôler.**
Pour $n=16$, on obtient $V(X)=3$, ce qui correspond à $16\times\frac{1}{4}\times\frac{3}{4}=3$. Pour $n=4$, $V(X)=\frac{3}{4}=0{,}75$, cohérent avec $E(X)=1$.

> **Conclusion.** On obtient $V(X)=\boxed{\dfrac{3n}{16}}$, soit [code]3*n/16[/code].`,
  ],
  "tle-binomiale-approf-problemes-s2": [
    r`**Étape 1 — Traduire l'inéquation avec les logarithmes.**
Pour $0<q<1$ et $\alpha>0$, l'inéquation $q^n\le\alpha$ équivaut à $\ln(q^n)\le\ln\alpha$, soit $n\ln q\le\ln\alpha$ car la fonction $\ln$ est croissante sur $]0\,;\,+\infty[$.
**Étape 2 — Diviser par ln q.**
Comme $0<q<1$, on a $\ln q<0$ : diviser les deux membres par $\ln q$ renverse l'inégalité. On obtient $n\ge\dfrac{\ln\alpha}{\ln q}$, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B oublie le renversement de l'inégalité ; la proposition C inverse le quotient des logarithmes ; la proposition D ne fait pas intervenir de logarithme et donne une condition fausse en général. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $n\ge\dfrac{\ln\alpha}{\ln q}$ ».`,
    r`**Étape 1 — Identifier les données.**
On a une variable aléatoire $Y$ positive d'espérance $E(Y)=6$, et on veut majorer la probabilité de l'événement $(Y\ge10)$.
**Étape 2 — Appliquer l'inégalité de Markov.**
Pour $a=10>0$ et $Y\ge0$ : $P(Y\ge10)\le\dfrac{E(Y)}{10}=\dfrac{6}{10}=0{,}6$.
**Étape 3 — Conclure.**
La probabilité $P(Y\ge10)$ est donc majorée par $0{,}6$. Cette majoration est grossière mais ne demande que la connaissance de l'espérance $E(Y)$.

> **Conclusion.** On obtient $P(Y\ge10)\le\boxed{0.6}$.`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Pour une variable aléatoire $Y\ge0$ et $a=4>0$, l'inégalité de Markov donne $P(Y\ge4)\le\dfrac{E(Y)}{4}$.
**Étape 2 — Calculer la majoration.**
Avec $E(Y)=3$, on obtient $P(Y\ge4)\le\dfrac{3}{4}=0{,}75$ : la probabilité que $Y$ atteigne $4$ ne dépasse pas $0{,}75$.
**Étape 3 — Contrôler.**
La majoration vaut $0{,}75$, ce qui est bien compris entre $0$ et $1$. Si $Y$ ne prend que les valeurs $0$ et $4$, avec $E(Y)=3$, alors $P(Y=4)=\frac{3}{4}=0{,}75$ : la borne est atteignable.

> **Conclusion.** On obtient $P(Y\ge4)\le\boxed{0{,}75}$, donc la réponse est « 0.75 ».`,
    r`**Étape 1 — Remplacer les paramètres dans la majoration.**
Pour $p=\frac{1}{2}$ et $\varepsilon=0{,}1$ : $\dfrac{1}{4n\varepsilon^2}=\dfrac{1}{4n\times(0{,}1)^2}=\dfrac{1}{4n\times0{,}01}$.
**Étape 2 — Simplifier l'expression.**
Le dénominateur vaut $0{,}04n$, donc $\dfrac{1}{4n\varepsilon^2}=\dfrac{1}{0{,}04n}=\dfrac{25}{n}$.
**Étape 3 — Contrôler.**
Pour $n=50$, la majoration vaut $\frac{25}{50}=0{,}5$. Pour $n=100$, elle vaut $0{,}25$. Elle décroît bien vers $0$ quand $n$ augmente, et l'inégalité $P(\lvert F-p\rvert\ge0{,}1)\le\frac{25}{n}$ est cohérente.

> **Conclusion.** On obtient $P(\lvert F-p\rvert\ge0{,}1)\le\boxed{\dfrac{25}{n}}$, soit [code]25/n[/code].`,
    r`**Étape 1 — Énoncer l'inégalité de Markov.**
Pour une variable aléatoire $Y\ge0$ et un réel $a>0$, l'inégalité de Markov s'écrit $P(Y\ge a)\le\dfrac{E(Y)}{a}$ : c'est la proposition B.
**Étape 2 — Vérifier sur un exemple.**
Si $Y$ suit la loi binomiale $\mathcal B(10\,;\,0{,}2)$, alors $E(Y)=2$ et $P(Y\ge10)=(0{,}2)^{10}\approx1{,}02\times10^{-7}$, ce qui est bien inférieur à $\frac{2}{10}=0{,}2$.
**Étape 3 — Écarter les distracteurs.**
La proposition A inverse le quotient ; la proposition C donne une minoration alors que Markov fournit une majoration ; la proposition D multiplie par $a$ au lieu de diviser. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $P(Y\ge a)\le\dfrac{E(Y)}{a}$ ».`,
    r`**Étape 1 — Calculer la variance de X.**
Pour $X\sim\mathcal B(100\,;\,0{,}3)$ : $np(1-p)=100\times0{,}3\times0{,}7=21$.
**Étape 2 — Appliquer l'inégalité de Tchebychev.**
Ici $np=30$ et $\delta=10$, donc $P(\lvert X-30\rvert\ge10)\le\dfrac{21}{10^2}=\dfrac{21}{100}=0{,}21$.
**Étape 3 — Contrôler.**
La majoration $0{,}21$ est positive et inférieure à $1$, ce qui est cohérent avec une probabilité. Le calcul direct de $P(\lvert X-30\rvert\ge10)$ donnerait une valeur bien plus petite : la majoration est volontairement large.

> **Conclusion.** On obtient $P(\lvert X-30\rvert\ge10)\le\boxed{0.21}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : c'est l'inégalité de Markov pour $Y\ge0$ et $a>0$ : A est vraie. Pour B : c'est l'inégalité de Bienaymé-Tchebychev appliquée à $X\sim\mathcal B(n\,;\,p)$, de variance $np(1-p)$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : on a $p(1-p)=\frac{1}{4}-\left(p-\frac{1}{2}\right)^2\le\frac{1}{4}$ : C est vraie. Pour D : en divisant par $n^2$, $P(\lvert F-p\rvert\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}\le\frac{1}{4n\varepsilon^2}$ : il manque le carré à $\varepsilon$ dans la proposition D, qui est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire la variance de X.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $V(X)=np(1-p)$.
**Étape 2 — Remplacer p par 1/4.**
Avec $p=\frac{1}{4}$, on a $1-p=\frac{3}{4}$, donc $V(X)=n\times\frac{1}{4}\times\frac{3}{4}=\frac{3n}{16}$.
**Étape 3 — Contrôler.**
Pour $n=16$, on obtient $\frac{48}{16}=3$, ce qui correspond à $16\times\frac{1}{4}\times\frac{3}{4}=3$. Pour $n=4$, $V(X)=\frac{3}{4}=0{,}75$, cohérent avec $E(X)=1$.

> **Conclusion.** On obtient $V(X)=\boxed{\dfrac{3n}{16}}$, soit [code]3*n/16[/code].`,
    r`**Étape 1 — Résoudre l'inéquation avec les logarithmes.**
$\left(\frac{1}{2}\right)^n\le0{,}01$ équivaut à $n\ln\frac{1}{2}\le\ln0{,}01$. Comme $\ln\frac{1}{2}<0$, on obtient $n\ge\dfrac{\ln0{,}01}{\ln(1/2)}\approx\dfrac{-4{,}605}{-0{,}693}\approx6{,}64$.
**Étape 2 — Prendre le plus petit entier.**
Le plus petit entier supérieur ou égal à $6{,}64$ est $n=7$, proposition B.
**Étape 3 — Vérifier et écarter les distracteurs.**
$\left(\frac{1}{2}\right)^6=\frac{1}{64}=0{,}015\,625>0{,}01$ et $\left(\frac{1}{2}\right)^7=\frac{1}{128}\approx0{,}0078\le0{,}01$. La proposition A est trop petite, C encore plus, D est $2^6$ et provient d'une confusion. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Isoler la puissance.**
L'inéquation $1-\left(\frac{5}{6}\right)^n\ge0{,}95$ équivaut à $\left(\frac{5}{6}\right)^n\le0{,}05$.
**Étape 2 — Appliquer les logarithmes.**
Comme $0<\frac{5}{6}<1$, on a $\ln\frac{5}{6}<0$ et $n\ge\dfrac{\ln0{,}05}{\ln(5/6)}\approx\dfrac{-2{,}996}{-0{,}182}\approx16{,}43$.
**Étape 3 — Prendre le plus petit entier et vérifier.**
Le plus petit entier convenable est $n=17$. En effet, $\left(\frac{5}{6}\right)^{16}\approx0{,}054>0{,}05$ et $\left(\frac{5}{6}\right)^{17}\approx0{,}045\le0{,}05$.

> **Conclusion.** Il faut prendre $n=\boxed{17}$.`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Pour $Y\ge0$ et $a=10>0$ : $P(Y\ge10)\le\dfrac{E(Y)}{10}$.
**Étape 2 — Calculer.**
Avec $E(Y)=2{,}5$, on obtient $P(Y\ge10)\le\dfrac{2{,}5}{10}=0{,}25$.
**Étape 3 — Contrôler.**
La valeur $0{,}25$ est bien une probabilité. On note que la majoration est d'autant plus petite que $E(Y)$ est petit devant $a$ : c'est le comportement attendu de l'inégalité de Markov.

> **Conclusion.** On obtient $P(Y\ge10)\le\boxed{0{,}25}$, donc la réponse est « 0.25 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : en prenant le logarithme (croissant) de $q^n\le\alpha$, on obtient $n\ln q\le\ln\alpha$ : A est vraie. Pour B : comme $0<q<1$, $\ln q<0$, et diviser par un nombre négatif renverse l'inégalité : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : pour $0<q<1$, $q^{n+1}=q\times q^n<q^n$, la suite est bien décroissante : C est vraie. Pour D : après division par $\ln q<0$, l'inégalité est $n\ge\frac{\ln\alpha}{\ln q}$ et non $n\le\frac{\ln\alpha}{\ln q}$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Remplacer epsilon.**
Pour $\varepsilon=0{,}1$, on a $\varepsilon^2=0{,}01$ et $\dfrac{1}{4n\varepsilon^2}=\dfrac{1}{4n\times0{,}01}=\dfrac{25}{n}$.
**Étape 2 — Résoudre l'inéquation.**
La condition $\dfrac{25}{n}\le0{,}01$ équivaut à $n\ge\dfrac{25}{0{,}01}=2\,500$, proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie un facteur $10$ ; la proposition B oublie le facteur $4$ ; la proposition C correspond à $\varepsilon=0{,}5$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2\,500$ ».`,
    r`**Étape 1 — Calculer la variance de X.**
Pour $X\sim\mathcal B(200\,;\,0{,}2)$ : $np(1-p)=200\times0{,}2\times0{,}8=200\times0{,}16=32$.
**Étape 2 — Appliquer l'inégalité de Tchebychev.**
Ici $np=40$ et $\delta=10$, donc $P(\lvert X-40\rvert\ge10)\le\dfrac{32}{10^2}=\dfrac{32}{100}=0{,}32$.
**Étape 3 — Contrôler.**
La majoration $0{,}32$ est bien comprise entre $0$ et $1$. Elle s'améliore quand $\delta$ augmente, puisque le dénominateur $\delta^2$ croît.

> **Conclusion.** On obtient $P(\lvert X-40\rvert\ge10)\le\boxed{0.32}$.`,
    r`**Étape 1 — Remplacer epsilon dans la majoration.**
Pour $\varepsilon=0{,}05$, on a $\varepsilon^2=0{,}0025$ et $\dfrac{1}{4n\varepsilon^2}=\dfrac{1}{4n\times0{,}0025}=\dfrac{1}{0{,}01n}$.
**Étape 2 — Simplifier.**
$\dfrac{1}{0{,}01n}=\dfrac{100}{n}$.
**Étape 3 — Contrôler.**
Pour $n=2\,000$, la majoration vaut $\frac{100}{2\,000}=0{,}05$. Pour $n=4\,000$, elle vaut $0{,}025$. La majoration décroît bien vers $0$ lorsque $n$ augmente, ce qui traduit la loi des grands nombres.

> **Conclusion.** On obtient $P(\lvert F-p\rvert\ge0{,}05)\le\boxed{\dfrac{100}{n}}$, soit [code]100/n[/code].`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $\varepsilon=0{,}05$, $\varepsilon^2=0{,}0025$ et $4\varepsilon^2=0{,}01$, donc $\dfrac{1}{4n\varepsilon^2}=\dfrac{100}{n}$ : A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
La condition $\dfrac{100}{n}\le0{,}05$ équivaut à $n\ge\dfrac{100}{0{,}05}=2\,000$ : B est vraie. Alors, pour tout $p\in[0\,;\,1]$, $P(\lvert F-p\rvert\ge0{,}05)\le\frac{1}{4n\varepsilon^2}=\frac{100}{n}\le0{,}05$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
La majoration $\frac{1}{4n\varepsilon^2}$ utilise seulement $p(1-p)\le\frac{1}{4}$ et ne dépend pas de $p$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Résoudre l'inéquation avec les logarithmes.**
$\left(\frac{1}{3}\right)^n\le0{,}001$ équivaut à $n\ln\frac{1}{3}\le\ln0{,}001$. Comme $\ln\frac{1}{3}<0$, on obtient $n\ge\dfrac{\ln0{,}001}{\ln(1/3)}\approx\dfrac{-6{,}908}{-1{,}099}\approx6{,}29$.
**Étape 2 — Prendre le plus petit entier.**
Le plus petit entier convenable est $n=7$, proposition C.
**Étape 3 — Vérifier et écarter les distracteurs.**
$\left(\frac{1}{3}\right)^6=\frac{1}{729}\approx0{,}001\,37>0{,}001$ et $\left(\frac{1}{3}\right)^7=\frac{1}{2\,187}\approx0{,}000\,46\le0{,}001$. La proposition A est trop petite, la proposition B est un entier trop grand (ce n'est pas le plus petit), la proposition D est trop petite. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Passer au logarithme.**
Comme $0<0{,}95<1$, $\ln0{,}95<0$. L'inéquation $(0{,}95)^n\le0{,}05$ équivaut à $n\ln0{,}95\le\ln0{,}05$, donc $n\ge\dfrac{\ln0{,}05}{\ln0{,}95}$.
**Étape 2 — Calculer le quotient.**
$\ln0{,}05\approx-2{,}9957$ et $\ln0{,}95\approx-0{,}0513$, donc $\dfrac{\ln0{,}05}{\ln0{,}95}\approx58{,}4$.
**Étape 3 — Prendre le plus petit entier et vérifier.**
Le plus petit entier convenable est $n=59$. On vérifie : $(0{,}95)^{58}\approx0{,}0510>0{,}05$ et $(0{,}95)^{59}\approx0{,}0485\le0{,}05$.

> **Conclusion.** Le plus petit entier est $n=\boxed{59}$.`,
    r`**Étape 1 — Remplacer epsilon dans la majoration.**
Pour $\varepsilon=0{,}02$, on a $\varepsilon^2=0{,}0004$ et $\dfrac{1}{4n\varepsilon^2}=\dfrac{1}{4n\times0{,}0004}=\dfrac{1}{0{,}0016n}$.
**Étape 2 — Résoudre l'inéquation.**
$\dfrac{1}{0{,}0016n}=\dfrac{625}{n}$, donc $\dfrac{625}{n}\le0{,}01$ équivaut à $n\ge\dfrac{625}{0{,}01}=62\,500$, proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie un facteur $10$ ; la proposition B oublie deux facteurs $10$ ; la proposition D est le double de la bonne valeur. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $62\,500$ ».`,
    r`**Étape 1 — Remplacer p et epsilon dans la majoration.**
Pour $p=\frac{1}{2}$, on a $p(1-p)=\frac{1}{4}$. Pour $\varepsilon=\frac{1}{4}$, on a $\varepsilon^2=\frac{1}{16}$. Donc $\dfrac{p(1-p)}{n\varepsilon^2}=\dfrac{1/4}{n/16}$.
**Étape 2 — Simplifier.**
$\dfrac{1/4}{n/16}=\dfrac{1}{4}\times\dfrac{16}{n}=\dfrac{4}{n}$.
**Étape 3 — Contrôler.**
Pour $n=4$, la majoration vaut $1$ ; pour $n=40$, elle vaut $0{,}1$ ; pour $n=400$, elle vaut $0{,}01$. La majoration $\frac{4}{n}$ décroît bien vers $0$ quand $n$ augmente, ce qui est cohérent.

> **Conclusion.** On obtient $P\left(\lvert F-p\rvert\ge\frac{1}{4}\right)\le\boxed{\dfrac{4}{n}}$, soit [code]4/n[/code].`,
  ],
  "tle-binomiale-approf-problemes-s3": [
    r`**Étape 1 — Identifier les deux issues.**
Chaque pièce prélevée est soit défectueuse avec la probabilité $p=0{,}05$, soit conforme avec la probabilité $1-p=0{,}95$ : c'est une épreuve de Bernoulli.
**Étape 2 — Vérifier les hypothèses.**
Les défauts sont indépendants et les $40$ épreuves sont identiques : $X$ compte le nombre de succès « pièce défectueuse » parmi $n=40$ épreuves.
**Étape 3 — Conclure et écarter les distracteurs.**
Donc $X\sim\mathcal B(40\,;\,0{,}05)$, proposition A. La proposition B échange $p$ et $1-p$ ; la proposition C échange $n$ et $p$ ; la proposition D confond avec une seule épreuve de Bernoulli. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathcal B(40\,;\,0{,}05)$ ».`,
    r`**Étape 1 — Appliquer la formule de l'espérance.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $E(X)=np$.
**Étape 2 — Calculer.**
Ici $n=40$ et $p=0{,}05$, donc $E(X)=40\times0{,}05=2$ : en moyenne, un prélèvement de $40$ pièces contient $2$ pièces défectueuses.
**Étape 3 — Contrôler.**
Le taux de défaut est de $5\,\%$ ; $5\,\%$ de $40$ vaut $\frac{5}{100}\times40=2$, ce qui confirme le résultat.

> **Conclusion.** On obtient $E(X)=\boxed{2}$.`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $V(X)=np(1-p)$.
**Étape 2 — Calculer.**
Ici $n=40$ et $p=0{,}05$, donc $1-p=0{,}95$ et $V(X)=40\times0{,}05\times0{,}95=2\times0{,}95=1{,}9$.
**Étape 3 — Contrôler.**
L'écart type vaut $\sigma(X)=\sqrt{1{,}9}\approx1{,}38$, du même ordre que l'espérance $E(X)=2$ : la variance $1{,}9$ est cohérente avec une dispersion modérée du nombre de pièces défectueuses.

> **Conclusion.** On obtient $V(X)=\boxed{1{,}9}$, donc la réponse est « 1.9 ».`,
    r`**Étape 1 — Appliquer la formule pour k = 0.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{20}\right)$ : $P(X=0)=\binom{n}{0}\left(\frac{1}{20}\right)^0\left(1-\frac{1}{20}\right)^n$.
**Étape 2 — Simplifier.**
Comme $\binom{n}{0}=1$ et $\left(\frac{1}{20}\right)^0=1$, il reste $P(X=0)=\left(\frac{19}{20}\right)^n$.
**Étape 3 — Contrôler.**
Pour $n=40$, on obtient $\left(\frac{19}{20}\right)^{40}\approx0{,}1285$. Pour $n=1$, on obtient $\frac{19}{20}=0{,}95$, la probabilité qu'une pièce soit conforme.

> **Conclusion.** On obtient $P(X=0)=\boxed{\left(\dfrac{19}{20}\right)^n}$, soit [code](19/20)^n[/code].`,
    r`**Étape 1 — Calculer la variance.**
Pour $X\sim\mathcal B(40\,;\,0{,}05)$ : $V(X)=40\times0{,}05\times0{,}95=1{,}9$.
**Étape 2 — Prendre la racine carrée.**
$\sigma(X)=\sqrt{V(X)}=\sqrt{1{,}9}\approx1{,}378$, soit $1{,}38$ à $0{,}01$ près, proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A est la variance $1{,}9$ ; la proposition C est l'espérance $E(X)=2$ ; la proposition D est la probabilité qu'une pièce soit conforme. Seule B donne l'écart type.

> **Conclusion.** La bonne réponse est la proposition B : « $1{,}38$ ».`,
    r`**Étape 1 — Appliquer la formule pour k = 0.**
Pour $X\sim\mathcal B(40\,;\,0{,}05)$ : $P(X=0)=\binom{40}{0}(0{,}05)^0(0{,}95)^{40}=(0{,}95)^{40}$.
**Étape 2 — Calculer.**
$(0{,}95)^{40}\approx0{,}128\,512\,2$.
**Étape 3 — Arrondir et contrôler.**
À $10^{-4}$ près, on obtient $0{,}1285$. Ce résultat signifie qu'environ $12{,}85\,\%$ des lots de $40$ pièces ne contiennent aucune pièce défectueuse, ce qui est cohérent avec un taux de défaut de $5\,\%$.

> **Conclusion.** On obtient $P(X=0)\approx\boxed{0.1285}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : chaque pièce prélevée donne deux issues, défectueuse avec la probabilité $0{,}05$ ou conforme avec la probabilité $0{,}95$ : A est vraie. Pour B : les défauts étant indépendants, les $40$ épreuves sont identiques et indépendantes, donc $X$ suit la loi binomiale $\mathcal B(40\,;\,0{,}05)$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : $E(X)=40\times0{,}05=2$ et $V(X)=40\times0{,}05\times0{,}95=1{,}9$ : C est vraie. Pour D : $P(X=0)=\binom{40}{0}(0{,}05)^0(0{,}95)^{40}=(0{,}95)^{40}$ et non $(0{,}05)^{40}$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{5}\right)$ : $V(X)=np(1-p)$.
**Étape 2 — Calculer.**
$V(X)=n\times\frac{1}{5}\times\frac{4}{5}=\frac{4n}{25}$.
**Étape 3 — Contrôler.**
Pour $n=25$, on obtient $\frac{100}{25}=4$, ce qui correspond à $25\times0{,}2\times0{,}8=4$. Pour $n=5$, $V(X)=\frac{20}{25}=0{,}8$, cohérent avec $E(X)=1$.

> **Conclusion.** On obtient $V(X)=\boxed{\dfrac{4n}{25}}$, soit [code]4*n/25[/code].`,
    r`**Étape 1 — Décomposer l'événement.**
Pour $X\sim\mathcal B(40\,;\,0{,}05)$, l'événement $(X\le2)$ est la réunion disjointe de $(X=0)$, $(X=1)$ et $(X=2)$, donc $P(X\le2)=P(X=0)+P(X=1)+P(X=2)$.
**Étape 2 — Calculer chaque terme.**
$P(X=0)=(0{,}95)^{40}\approx0{,}128\,51$ ; $P(X=1)=40\times0{,}05\times(0{,}95)^{39}\approx0{,}270\,55$ ; $P(X=2)=780\times(0{,}05)^2\times(0{,}95)^{38}\approx0{,}277\,67$.
**Étape 3 — Additionner et écarter les distracteurs.**
$P(X\le2)\approx0{,}128\,51+0{,}270\,55+0{,}277\,67=0{,}676\,74$, soit $0{,}6767$ à $10^{-4}$ près, proposition C. La proposition A est $P(X=0)$ ; la proposition B est $P(X\le1)$ ; la proposition D est $P(X\ge1)$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}6767$ ».`,
    r`**Étape 1 — Passer au complément.**
L'événement $(X\ge1)$ est le contraire de $(X=0)$, donc $P(X\ge1)=1-P(X=0)=1-(0{,}95)^{40}$.
**Étape 2 — Calculer.**
$(0{,}95)^{40}\approx0{,}128\,512$, donc $P(X\ge1)\approx1-0{,}128\,512=0{,}871\,488$.
**Étape 3 — Arrondir et contrôler.**
À $10^{-4}$ près, on obtient $0{,}8715$. On vérifie que $P(X=0)+P(X\ge1)\approx0{,}1285+0{,}8715=1$ : la probabilité de détecter au moins un défaut dans un lot de $40$ pièces est d'environ $87{,}15\,\%$.

> **Conclusion.** On obtient $P(X\ge1)\approx\boxed{0.8715}$.`,
    r`**Étape 1 — Identifier les paramètres de la majoration.**
Pour $X\sim\mathcal B(40\,;\,0{,}05)$, on a $E(X)=2$ et $V(X)=40\times0{,}05\times0{,}95=1{,}9$.
**Étape 2 — Appliquer l'inégalité de Bienaymé-Tchebychev.**
Avec $\delta=2$ : $P(\lvert X-2\rvert\ge2)\le\dfrac{V(X)}{2^2}=\dfrac{1{,}9}{4}=0{,}475$.
**Étape 3 — Contrôler.**
La majoration $0{,}475$ est bien comprise entre $0$ et $1$. Le calcul exact donnerait $P(\lvert X-2\rvert\ge2)\approx0{,}267$, ce qui est inférieur à $0{,}475$ : la majoration est valide, mais grossière.

> **Conclusion.** On obtient $P(\lvert X-2\rvert\ge2)\le\boxed{0{,}475}$, donc la réponse est « 0.475 ».`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
Une majoration est une inégalité : elle reste vraie même si elle est très supérieure à la valeur exacte, donc A est vraie. Pour un seuil, on résout une inéquation en $n$ entier et on prend le plus petit entier convenable, c'est-à-dire l'arrondi par excès : B est vraie.
**Étape 2 — Vérifier les deux dernières propositions.**
L'inégalité de Tchebychev utilise $V(X)=np(1-p)$, qui n'est valable pour une somme de Bernoulli que sous l'hypothèse d'indépendance : C est vraie. Une majoration ne donne pas la valeur exacte (elle la borne seulement), donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Simplifier l'événement.**
Pour $X\in\{0\,;\,1\,;\,\dots\,;\,40\}$, l'inégalité $\lvert X-2\rvert\ge3$ équivaut à $X-2\ge3$ ou $X-2\le-3$, c'est-à-dire $X\ge5$ ou $X\le-1$. La seconde éventualité est impossible, donc $P(\lvert X-2\rvert\ge3)=P(X\ge5)$.
**Étape 2 — Passer au complément.**
$P(X\ge5)=1-P(X\le4)$. Avec $X\sim\mathcal B(40\,;\,0{,}05)$, on trouve $P(X\le4)\approx0{,}951\,97$, donc $P(X\ge5)\approx0{,}048\,03$.
**Étape 3 — Arrondir et écarter les distracteurs.**
À $10^{-3}$ près, on obtient $0{,}048$, proposition D. La proposition A est la majoration $\frac{1{,}9}{9}\approx0{,}211$ ; la proposition B est $P(X\ge3)$ ; la proposition C est $P(X=0)$. Seule D donne la valeur exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}048$ ».`,
    r`**Étape 1 — Identifier la loi et la formule.**
Le nombre de pièces défectueuses parmi $40$ pièces suit la loi binomiale $\mathcal B(40\,;\,0{,}05)$. Pour $k=1$ : $P(X=1)=\binom{40}{1}(0{,}05)^1(0{,}95)^{39}$.
**Étape 2 — Calculer chaque facteur.**
$\binom{40}{1}=40$ et $40\times0{,}05=2$, donc $P(X=1)=2\times(0{,}95)^{39}$. Or $(0{,}95)^{39}\approx0{,}135\,276$, d'où $P(X=1)\approx0{,}270\,552$.
**Étape 3 — Arrondir et contrôler.**
À $10^{-4}$ près, on obtient $0{,}2706$. On vérifie que $P(X=1)$ est inférieur à $1$ et du même ordre que $P(X=2)\approx0{,}2777$, ce qui est cohérent avec une loi binomiale d'espérance $E(X)=2$.

> **Conclusion.** On obtient $P(X=1)\approx\boxed{0.2706}$.`,
    r`**Étape 1 — Passer au complément.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{20}\right)$, l'événement $(X\ge1)$ est le contraire de $(X=0)$, donc $P(X\ge1)=1-P(X=0)$.
**Étape 2 — Calculer P(X=0).**
$P(X=0)=\binom{n}{0}\left(\frac{1}{20}\right)^0\left(\frac{19}{20}\right)^n=\left(\frac{19}{20}\right)^n$.
**Étape 3 — Conclure et contrôler.**
Ainsi $P(X\ge1)=1-\left(\frac{19}{20}\right)^n$. Pour $n=1$, on obtient $1-\frac{19}{20}=\frac{1}{20}=0{,}05$, la probabilité qu'une pièce soit défectueuse. Pour $n=40$, on retrouve $1-(0{,}95)^{40}\approx0{,}8715$.

> **Conclusion.** On obtient $P(X\ge1)=\boxed{1-\left(\dfrac{19}{20}\right)^n}$, soit [code]1-(19/20)^n[/code].`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $X$ entier compris entre $0$ et $40$, $\lvert X-2\rvert\ge3$ équivaut à $X\ge5$ (car $X\le-1$ est impossible). Donc $P(\lvert X-2\rvert\ge3)=P(X\ge5)$ : A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
Avec $V(X)=1{,}9$ et $\delta=3$, Tchebychev donne $P(\lvert X-2\rvert\ge3)\le\frac{1{,}9}{3^2}=\frac{1{,}9}{9}\approx0{,}211$ : B est vraie. Le calcul exact donne $P(X\ge5)\approx0{,}048<0{,}211$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
Une majoration n'a pas à être égale à la valeur exacte : $0{,}048\le0{,}211$ est précisément la forme d'une majoration valide. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Exprimer la probabilité cherchée.**
Soit $X_n\sim\mathcal B(n\,;\,0{,}05)$. La probabilité de détecter au moins un défaut vaut $P(X_n\ge1)=1-(0{,}95)^n$, et on veut qu'elle dépasse $0{,}99$.
**Étape 2 — Résoudre l'inéquation.**
La condition équivaut à $(0{,}95)^n<0{,}01$. Comme $\ln0{,}95<0$, on obtient $n>\dfrac{\ln0{,}01}{\ln0{,}95}\approx89{,}78$. Le plus petit entier strictement supérieur à $89{,}78$ est $n=90$, proposition A.
**Étape 3 — Vérifier et écarter les distracteurs.**
$1-(0{,}95)^{89}\approx0{,}9896<0{,}99$ et $1-(0{,}95)^{90}\approx0{,}9901>0{,}99$. La proposition B est l'arrondi par défaut $89$ ; la proposition C est un entier trop grand (ce n'est pas le plus petit) ; la proposition D est trop petite. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $90$ ».`,
    r`**Étape 1 — Exprimer la probabilité cherchée.**
Soit $X_n\sim\mathcal B(n\,;\,0{,}04)$. La probabilité de détecter au moins un défaut vaut $P(X_n\ge1)=1-(0{,}96)^n$, et on veut qu'elle soit supérieure ou égale à $0{,}95$.
**Étape 2 — Résoudre l'inéquation.**
La condition équivaut à $(0{,}96)^n\le0{,}05$. Comme $\ln0{,}96<0$, on obtient $n\ge\dfrac{\ln0{,}05}{\ln0{,}96}\approx\dfrac{-2{,}996}{-0{,}0408}\approx73{,}39$.
**Étape 3 — Prendre le plus petit entier et vérifier.**
Le plus petit entier convenable est $n=74$. En effet, $1-(0{,}96)^{73}\approx0{,}949<0{,}95$ et $1-(0{,}96)^{74}\approx0{,}951\ge0{,}95$.

> **Conclusion.** Il faut prélever au moins $n=\boxed{74}$ pièces.`,
    r`**Étape 1 — Identifier la loi.**
Pour $n=60$ pièces avec un taux de défaut $p=0{,}05$, les défauts étant indépendants, $X\sim\mathcal B(60\,;\,0{,}05)$. On cherche $P(X\le2)=P(X=0)+P(X=1)+P(X=2)$.
**Étape 2 — Calculer chaque terme.**
$P(X=0)=(0{,}95)^{60}\approx0{,}046\,07$ ; $P(X=1)=60\times0{,}05\times(0{,}95)^{59}\approx0{,}145\,46$ ; $P(X=2)=\binom{60}{2}(0{,}05)^2(0{,}95)^{58}=1\,770\times0{,}0025\times(0{,}95)^{58}\approx0{,}225\,88$.
**Étape 3 — Additionner et écarter les distracteurs.**
$P(X\le2)\approx0{,}046\,07+0{,}145\,46+0{,}225\,88=0{,}417\,41$, soit $0{,}4174$ à $10^{-4}$ près, proposition C. La proposition A est $P(X\le1)$ ; la proposition B est $P(X\le3)$ ; la proposition D est $P(X=2)$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}4174$ ».`,
    r`**Étape 1 — Calculer la variance de X.**
Pour $X\sim\mathcal B\left(n\,;\,\frac{1}{20}\right)$ : $V(X)=np(1-p)=n\times\frac{1}{20}\times\frac{19}{20}=\frac{19n}{400}$.
**Étape 2 — Appliquer l'inégalité de Tchebychev.**
Avec $\delta=1$ : $P(\lvert X-np\rvert\ge1)\le\dfrac{V(X)}{1^2}=\dfrac{19n}{400}$.
**Étape 3 — Contrôler.**
Pour $n=400$, la majoration vaut $\frac{19\times400}{400}=19$, valeur supérieure à $1$ : la majoration est alors triviale. Pour $n=20$, elle vaut $\frac{380}{400}=0{,}95$, ce qui est déjà informatif. L'expression $\frac{19n}{400}$ est bien cohérente avec le calcul de la variance.

> **Conclusion.** On obtient $P(\lvert X-np\rvert\ge1)\le\boxed{\dfrac{19n}{400}}$, soit [code]19*n/400[/code].`,
  ],
  "tle-probabilites-p11-s3": [
    r`**Étape 1 — Identifier les paramètres.** La loi binomiale $\mathcal B(n\,;\,p)$ a pour espérance $E(X)=np$. Ici $n=10$ et $p=0{,}3$.

**Étape 2 — Calculer.** On obtient $E(X)=10\times 0{,}3=3$.

**Étape 3 — Vérifier.** L'espérance d'une loi binomiale est le nombre moyen de succès sur $n$ épreuves, donc comprise entre $0$ et $10$. La valeur $3$ est cohérente ; de plus $V(X)=10\times 0{,}3\times 0{,}7=2{,}1>0$, ce qui confirme un modèle bien défini.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la formule de la loi binomiale.** Dans un schéma de Bernoulli de paramètres $n$ et $p$, la probabilité d'obtenir exactement $k$ succès est $P(X=k)=\binom nk p^k(1-p)^{n-k}$.

**Étape 2 — Choisir la proposition.** Cette expression correspond à la proposition B. Le coefficient $\binom nk$ compte les positions des $k$ succès, $p^k$ traduit les $k$ succès et $(1-p)^{n-k}$ les $n-k$ échecs.

**Étape 3 — Écarter les autres.** A échange les exposants de $p$ et $1-p$ ; C oublie le coefficient $\binom nk$ ; D utilise $(1-p)^k$ au lieu de $(1-p)^{n-k}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom nk p^k(1-p)^{n-k}$ ».`,
    r`**Étape 1 — Relier la loi binomiale aux lois de Bernoulli.** Si $X$ suit $\mathcal B(n\,;\,p)$, alors $X$ est la somme de $n$ variables de Bernoulli indépendantes de même paramètre $p$.

**Étape 2 — Utiliser la linéarité de l'espérance.** L'espérance d'une variable de Bernoulli de paramètre $p$ vaut $p$, donc $E(X)=n\times p=np$.

**Étape 3 — Conclure.** L'égalité $E(X)=np$ est vraie pour tout schéma de Bernoulli de paramètres $n$ et $p$. C'est la formule du cours.

> **Conclusion.** La réponse est « vrai » : si $X$ suit $\mathcal B(n\,;\,p)$, alors $E(X)=np$.`,
    r`**Étape 1 — Valider A.** L'espérance vaut $E(X)=np=5\times 0{,}2=1$. A est vraie.

**Étape 2 — Valider B et C.** La variance vaut $V(X)=np(1-p)=5\times 0{,}2\times 0{,}8=0{,}8$ : B est vraie. L'écart type est la racine carrée de la variance, donc $\sigma(X)=\sqrt{0{,}8}$ : C est vraie.

**Étape 3 — Réfuter D.** La proposition D annonce $V(X)=1$, c'est-à-dire confond la variance avec l'espérance. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=1$ », la proposition B : « $V(X)=0{,}8$ » et la proposition C : « $\sigma(X)=\sqrt{0{,}8}$ ».`,
    r`**Étape 1 — Appliquer la formule de la loi binomiale.** Pour $X\sim\mathcal B\left(4\,;\,\dfrac12\right)$, on a $P(X=2)=\binom42\left(\dfrac12\right)^2\left(\dfrac12\right)^{4-2}$.

**Étape 2 — Calculer.** Comme $\binom42=6$ et $\left(\dfrac12\right)^4=\dfrac{1}{16}$, on obtient $P(X=2)=\dfrac{6}{16}$.

**Étape 3 — Simplifier.** On a $P(X=2)=\dfrac{3}{8}=0{,}375$. Les quatre issues de même probabilité justifient le dénominateur $16$.

> **Conclusion.** La valeur cherchée est $\boxed{0.375}$.`,
    r`**Étape 1 — Identifier la formule de la variance.** Pour une loi binomiale $\mathcal B(n\,;\,p)$, on a $V(X)=np(1-p)$. Ici $n=8$ et $p=0{,}25$.

**Étape 2 — Calculer.** On obtient $V(X)=8\times 0{,}25\times(1-0{,}25)=2\times 0{,}75=1{,}5$.

**Étape 3 — Vérifier.** L'écart type correspondant vaut $\sqrt{1{,}5}\approx 1{,}22$, ce qui reste du même ordre que les valeurs $0$ à $8$ prises par $X$. Le calcul est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{1.5}$.`,
    r`**Étape 1 — Passer à l'événement contraire.** Pour tout $X$, on a $P(X\ge 1)=1-P(X=0)$.

**Étape 2 — Calculer $P(X=0)$.** Pour $X\sim\mathcal B\left(3\,;\,\dfrac12\right)$, la formule donne $P(X=0)=\binom30\left(\dfrac12\right)^0\left(\dfrac12\right)^3=\dfrac18$.

**Étape 3 — Conclure.** Donc $P(X\ge 1)=1-\dfrac18=\dfrac78$. La valeur $\dfrac18$ est $P(X=0)$, et les autres distracteurs ne correspondent pas au calcul. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac78$ ».`,
    r`**Étape 1 — Exprimer $P(X\ge 1)$ par le contraire.** L'événement $X\ge 1$ est le contraire de $X=0$, donc $P(X\ge 1)=1-P(X=0)$.

**Étape 2 — Utiliser la formule de la loi binomiale.** On a $P(X=0)=\binom n0 p^0(1-p)^n=(1-p)^n$. Ainsi $P(X\ge 1)=1-(1-p)^n$.

**Étape 3 — Réfuter l'énoncé.** L'énoncé donne $(1-p)^n$, qui est $P(X=0)$ et non $P(X\ge 1)$. Par exemple, pour $n=2$ et $p=0{,}5$, $P(X\ge 1)=0{,}75$ alors que $(1-p)^2=0{,}25$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $P(X\ge 1)=1-(1-p)^n$.`,
    r`**Étape 1 — Valider A.** Pour $X\sim\mathcal B\left(6\,;\,\dfrac12\right)$, $P(X=3)=\binom63\left(\dfrac12\right)^6=\dfrac{20}{64}=\dfrac{5}{16}$. A est vraie.

**Étape 2 — Valider B et C.** Pour $p=\dfrac12$, on a $P(X=k)=\dfrac{\binom nk}{2^n}$, donc $P(X=2)=\dfrac{15}{64}=P(X=4)$ par symétrie : B est vraie. Enfin $P(X=6)=\dfrac{\binom66}{64}=\dfrac{1}{64}$ : C est vraie.

**Étape 3 — Réfuter D.** On a $P(X=0)=\dfrac{1}{64}$ et non $\dfrac{1}{12}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=3)=\dfrac{5}{16}$ », la proposition B : « $P(X=2)=P(X=4)$ » et la proposition C : « $P(X=6)=\dfrac{1}{64}$ ».`,
    r`**Étape 1 — Calculer la variance.** Pour $X\sim\mathcal B(25\,;\,0{,}2)$, on a $V(X)=np(1-p)=25\times 0{,}2\times 0{,}8$.

**Étape 2 — Simplifier.** On obtient $25\times 0{,}2=5$, puis $5\times 0{,}8=4$, donc $V(X)=4$.

**Étape 3 — Prendre la racine carrée.** L'écart type vaut $\sigma(X)=\sqrt{V(X)}=\sqrt4=2$. Comme $V(X)=4>0$, il est bien défini et reste homogène à $X$, dont les valeurs sont comprises entre $0$ et $25$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Décomposer l'événement.** Pour $X\sim\mathcal B\left(4\,;\,\dfrac12\right)$, les événements $X=1$ et $X=2$ sont incompatibles, donc $P(1\le X\le 2)=P(X=1)+P(X=2)$.

**Étape 2 — Calculer chaque probabilité.** On a $P(X=1)=\dfrac{\binom41}{2^4}=\dfrac{4}{16}$ et $P(X=2)=\dfrac{\binom42}{2^4}=\dfrac{6}{16}$.

**Étape 3 — Additionner.** On obtient $P(1\le X\le 2)=\dfrac{4+6}{16}=\dfrac{10}{16}=\dfrac{5}{8}=0{,}625$.

> **Conclusion.** La valeur cherchée est $\boxed{0.625}$.`,
    r`**Étape 1 — Écrire la formule de l'espérance.** Pour $X\sim\mathcal B(n\,;\,p)$, on a $E(X)=np$. Ici $p=0{,}4$ et $E(X)=12$, donc $0{,}4\,n=12$.

**Étape 2 — Résoudre l'équation.** On divise par $0{,}4$ : $n=\dfrac{12}{0{,}4}=30$.

**Étape 3 — Vérifier.** Avec $n=30$ et $p=0{,}4$, on retrouve $E(X)=30\times 0{,}4=12$. La valeur $20$ donnerait $E(X)=8$, et $18$ ou $48$ ne conviennent pas. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $30$ ».`,
    r`**Étape 1 — Utiliser la formule pour $p=\dfrac12$.** Si $X\sim\mathcal B\left(n\,;\,\dfrac12\right)$, alors $P(X=k)=\binom nk\left(\dfrac12\right)^n=\dfrac{\binom nk}{2^n}$.

**Étape 2 — Appliquer la symétrie des coefficients binomiaux.** On sait que $\binom nk=\binom{n}{n-k}$. En remplaçant $k$ par $n-k$, on obtient $P(X=n-k)=\dfrac{\binom{n}{n-k}}{2^n}=\dfrac{\binom nk}{2^n}$.

**Étape 3 — Conclure.** Ainsi $P(X=k)=P(X=n-k)$ pour tout $0\le k\le n$. L'affirmation est vraie : la loi est symétrique autour de $n/2$.

> **Conclusion.** La réponse est « vrai » : pour $X\sim\mathcal B\left(n\,;\,\dfrac12\right)$, $P(X=k)=P(X=n-k)$.`,
    r`**Étape 1 — Valider A.** Pour $X\sim\mathcal B\left(3\,;\,\dfrac12\right)$, $P(X=0)=\dfrac{\binom30}{2^3}=\dfrac18$ : A est vraie.

**Étape 2 — Valider B et C.** On a $P(X\le 1)=P(X=0)+P(X=1)=\dfrac18+\dfrac38=\dfrac12$ : B est vraie. De même $P(X\ge 2)=P(X=2)+P(X=3)=\dfrac38+\dfrac18=\dfrac12$ : C est vraie.

**Étape 3 — Réfuter D.** On a $P(X=2)=\dfrac{\binom32}{8}=\dfrac38$, et non $\dfrac18$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=\dfrac18$ », la proposition B : « $P(X\le 1)=\dfrac12$ » et la proposition C : « $P(X\ge 2)=\dfrac12$ ».`,
    r`**Étape 1 — Reconnaître une loi binomiale.** Les $4$ parties sont indépendantes et la probabilité de victoire est constante, égale à $0{,}2$. Ainsi $X$ suit la loi binomiale $\mathcal B(4\,;\,0{,}2)$.

**Étape 2 — Passer au contraire.** On a $P(X\ge 1)=1-P(X=0)$. Or $P(X=0)=\binom40(0{,}2)^0(0{,}8)^4=(0{,}8)^4$.

**Étape 3 — Calculer.** On a $(0{,}8)^2=0{,}64$ et $(0{,}8)^4=0{,}64^2=0{,}4096$. Donc $P(X\ge 1)=1-0{,}4096=0{,}5904$.

> **Conclusion.** La valeur cherchée est $\boxed{0.5904}$.`,
    r`**Étape 1 — Appliquer la formule pour $p=\dfrac12$.** Pour $X\sim\mathcal B\left(10\,;\,\dfrac12\right)$, on a $P(X=6)=\dfrac{\binom{10}{6}}{2^{10}}$.

**Étape 2 — Calculer le coefficient binômial.** On a $\binom{10}{6}=\binom{10}{4}=\frac{10\times 9\times 8\times 7}{4\times 3\times 2\times 1}=210$.

**Étape 3 — Simplifier.** Ainsi $P(X=6)=\dfrac{210}{1024}=\dfrac{105}{512}$. La valeur $\dfrac{105}{256}$ est le double, $\dfrac{21}{512}$ omet un facteur $5$ et $\dfrac{105}{1024}$ omet de simplifier par $2$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{105}{512}$ ».`,
    r`**Étape 1 — Écrire la formule.** Pour $X\sim\mathcal B\left(6\,;\,\dfrac13\right)$ et $k=2$, on a $P(X=2)=\binom62\left(\dfrac13\right)^2\left(\dfrac23\right)^4$.

**Étape 2 — Calculer les facteurs.** On a $\binom62=15$, $\left(\dfrac13\right)^2=\dfrac19$ et $\left(\dfrac23\right)^4=\dfrac{16}{81}$. Donc $P(X=2)=\dfrac{15\times 16}{9\times 81}=\dfrac{240}{729}$.

**Étape 3 — Simplifier et choisir.** En divisant par $3$, on obtient $\dfrac{80}{243}$. Les autres valeurs correspondent à un oubli de puissance ou à un mauvais dénominateur. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{80}{243}$ ».`,
    r`**Étape 1 — Partir de la formule correcte.** Pour $0\le a\le b\le n$, on a $P(a\le X\le b)=P(X\le b)-P(X\le a-1)$ : on retire les valeurs strictement inférieures à $a$.

**Étape 2 — Comparer avec l'énoncé.** L'énoncé retire $P(X\le a)$, ce qui exclut aussi la valeur $a$. La formule proposée donnerait donc $P(a<X\le b)$ et non $P(a\le X\le b)$.

**Étape 3 — Donner un contre-exemple.** Pour $X\sim\mathcal B\left(2\,;\,\dfrac12\right)$ et $a=b=1$, on a $P(1\le X\le 1)=\dfrac12$, tandis que $P(X\le 1)-P(X\le 1)=0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $P(a\le X\le b)=P(X\le b)-P(X\le a-1)$.`,
    r`**Étape 1 — Valider A.** L'événement $X\ge a$ est le contraire de $X\le a-1$, donc $P(X\ge a)=1-P(X\le a-1)$ : A est vraie.

**Étape 2 — Valider B et C.** Pour $a=1$, $P(X\ge 1)=1-P(X=0)=1-(1-p)^n$ : B est vraie. Pour l'intervalle, $P(a\le X\le b)=P(X\le b)-P(X\le a-1)$ : C est vraie.

**Étape 3 — Réfuter D.** L'espérance vaut $E(X)=np$, tandis que $np(1-p)$ est la variance $V(X)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X\ge a)=1-P(X\le a-1)$ », la proposition B : « $P(X\ge 1)=1-(1-p)^n$ » et la proposition C : « $P(a\le X\le b)=P(X\le b)-P(X\le a-1)$ ».`,
    r`**Étape 1 — Modéliser la situation.** Les lancers sont indépendants et la probabilité d'obtenir un $6$ est $p=\dfrac16$ à chaque lancer. Le nombre $X$ de $6$ obtenus suit donc $\mathcal B\left(n\,;\,\dfrac16\right)$.

**Étape 2 — Traduire la condition.** On a $P(X\ge 1)=1-\left(\dfrac56\right)^n$. La condition $P(X\ge 1)>0{,}9$ équivaut à $\left(\dfrac56\right)^n<0{,}1$. En appliquant le logarithme, on obtient $n>\dfrac{\ln 0{,}1}{\ln(5/6)}\approx 12{,}63$.

**Étape 3 — Conclure et vérifier.** Le plus petit entier convenant est $n=13$. Pour $n=12$, $\left(\frac56\right)^{12}\approx 0{,}112$ donne $P(X\ge 1)\approx 0{,}888<0{,}9$ ; pour $n=13$, $P(X\ge 1)\approx 0{,}907>0{,}9$.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
  ],
  "1re-variables-aleatoires-p11-s3": [
    r`**Étape 1 — Identifier le paramètre.** La variable $X$ suit la loi de Bernoulli $\mathcal{B}(p)$ avec $p=0{,}3$.

**Étape 2 — Utiliser la formule de l'espérance.** Pour une loi de Bernoulli, $E(X)=p$. On a donc $E(X)=0{,}3$.

**Étape 3 — Multiplier par 100.** On obtient $100\times E(X)=100\times 0{,}3=30$. On vérifie directement : $0\times 0{,}7+1\times 0{,}3=0{,}3$.

> **Conclusion.** La valeur cherchée est $\boxed{30}$.`,
    r`**Étape 1 — Relire la définition.** Une variable de Bernoulli $\mathcal{B}(p)$ vaut $1$ en cas de succès, avec la probabilité $p$, et $0$ en cas d'échec, avec la probabilité $1-p$.

**Étape 2 — Identifier la probabilité demandée.** L'événement $X=1$ correspond au succès, donc $P(X=1)=p$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.** La valeur $1-p$ est $P(X=0)$, la valeur $1$ est la somme des deux probabilités, et $p(1-p)$ est la variance $V(X)$ et non une probabilité de la loi.

> **Conclusion.** La bonne réponse est la proposition C : « $p$ ».`,
    r`**Étape 1 — Écrire la loi de $X$.** La variable $X$ prend la valeur $1$ avec la probabilité $p$ et la valeur $0$ avec la probabilité $1-p$.

**Étape 2 — Calculer l'espérance.** Par définition, $E(X)=1\times p+0\times (1-p)=p$. Le second terme est nul, donc seule la probabilité de succès intervient.

**Étape 3 — Conclure.** L'égalité $E(X)=p$ est vraie pour toute loi de Bernoulli $\mathcal{B}(p)$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $X$ suit la loi de Bernoulli $\mathcal{B}(p)$, alors $E(X)=p$.`,
    r`**Étape 1 — Valider A et B.** Une variable de Bernoulli $\mathcal{B}(p)$ vaut $1$ avec la probabilité $p$ et $0$ avec la probabilité $1-p$. Donc $P(X=0)=1-p$ et $P(X=1)=p$ : A et B sont vraies.

**Étape 2 — Valider C.** L'espérance vaut $E(X)=1\times p+0\times (1-p)=p$ : C est vraie.

**Étape 3 — Réfuter D.** La variance vaut $V(X)=p(1-p)$ et non $p^2$. Par exemple, avec $p=0{,}5$, on obtient $V(X)=0{,}25$ alors que $p^2=0{,}25$ par coïncidence seulement ; avec $p=0{,}2$, $V(X)=0{,}16$ et $p^2=0{,}04$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=1-p$ », la proposition B : « $P(X=1)=p$ » et la proposition C : « $E(X)=p$ ».`,
    r`**Étape 1 — Identifier le paramètre.** La variable $X$ suit la loi de Bernoulli $\mathcal{B}(p)$ avec $p=0{,}7$.

**Étape 2 — Appliquer la formule de la variance.** Pour une loi de Bernoulli, $V(X)=p(1-p)=0{,}7\times(1-0{,}7)=0{,}7\times 0{,}3=0{,}21$.

**Étape 3 — Multiplier par 100.** On obtient $100\times V(X)=100\times 0{,}21=21$. On peut vérifier que $E(X^2)=E(X)=0{,}7$ et $V(X)=0{,}7-0{,}7^2=0{,}21$.

> **Conclusion.** La valeur cherchée est $\boxed{21}$.`,
    r`**Étape 1 — Calculer la variance.** Pour $X$ de loi $\mathcal{B}(0{,}2)$, on a $V(X)=p(1-p)=0{,}2\times 0{,}8=0{,}16$.

**Étape 2 — Prendre la racine carrée.** L'écart type est $\sigma(X)=\sqrt{V(X)}=\sqrt{0{,}16}=0{,}4$. C'est bien un nombre positif.

**Étape 3 — Multiplier par 10.** On obtient $10\times\sigma(X)=10\times 0{,}4=4$. La variance $0{,}16$ ne doit pas être confondue avec l'écart type.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Reconnaître la loi de l'indicatrice.** L'indicatrice $I_A$ vaut $1$ si $A$ est réalisé et $0$ sinon. Elle suit donc la loi de Bernoulli de paramètre $P(A)=0{,}35$.

**Étape 2 — Appliquer la formule de l'espérance.** Pour une loi de Bernoulli, l'espérance est égale au paramètre : $E(I_A)=P(A)=0{,}35$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}35$ correspond à la proposition D. La valeur $0{,}65$ est $P(I_A=0)$, et $0{,}2275$ est la variance $V(I_A)=0{,}35\times 0{,}65$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}35$ ».`,
    r`**Étape 1 — Décrire l'indicatrice.** Pour un événement $A$, l'indicatrice $I_A$ prend la valeur $1$ lorsque $A$ est réalisé et la valeur $0$ lorsque $A$ ne l'est pas.

**Étape 2 — Identifier les probabilités.** On a $P(I_A=1)=P(A)$ et $P(I_A=0)=P(\overline{A})=1-P(A)$. C'est exactement la définition d'une loi de Bernoulli de paramètre $P(A)$.

**Étape 3 — Conclure.** Toute indicatrice suit une loi de Bernoulli dont le paramètre est la probabilité de l'événement. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : l'indicatrice $I_A$ suit la loi de Bernoulli de paramètre $P(A)$.`,
    r`**Étape 1 — Valider A, B et D.** Pour $X$ de loi $\mathcal{B}(0{,}4)$, on a $E(X)=p=0{,}4$ : A est vraie. La variance vaut $V(X)=0{,}4\times 0{,}6=0{,}24$ : B est vraie. Enfin $P(X=1)=p=0{,}4$ : D est vraie.

**Étape 2 — Réfuter C.** L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{0{,}24}\approx 0{,}49$, et non $0{,}24$. La proposition C confond variance et écart type. C est fausse.

**Étape 3 — Conclure.** Les affirmations A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=0{,}4$ », la proposition B : « $V(X)=0{,}24$ » et la proposition D : « $P(X=1)=0{,}4$ ».`,
    r`**Étape 1 — Écrire la variance en fonction de $p$.** Pour $X$ de loi $\mathcal{B}(p)$, on a $V(X)=p(1-p)=p-p^2$.

**Étape 2 — Résoudre l'équation.** L'énoncé $V(X)=0{,}24$ donne $p-p^2=0{,}24$, soit $p^2-p+0{,}24=0$. Le discriminant vaut $\Delta=1-4\times 0{,}24=0{,}04$, donc $\sqrt{\Delta}=0{,}2$.

**Étape 3 — Choisir la solution adaptée.** Les solutions sont $p=\frac{1-0{,}2}{2}=0{,}4$ et $p=\frac{1+0{,}2}{2}=0{,}6$. Comme $p>0{,}5$, on retient $p=0{,}6$, d'où $100p=60$.

> **Conclusion.** La valeur cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Rappeler la loi.** $X$ vaut $1$ avec la probabilité $p$ et $0$ avec la probabilité $1-p$. Son espérance est $E(X)=p$.

**Étape 2 — Calculer la variance par König-Huygens.** On a $E(X^2)=1^2\times p+0^2\times(1-p)=p$. Donc $V(X)=E(X^2)-\bigl(E(X)\bigr)^2=p-p^2$.

**Étape 3 — Factoriser et choisir.** On obtient $V(X)=p(1-p)$, ce qui correspond à la proposition A. Les autres propositions ne coïncident pas avec cette expression pour tout $p$.

> **Conclusion.** La bonne réponse est la proposition A : « $p(1-p)$ ».`,
    r`**Étape 1 — Rappeler la variance.** Pour $X$ de loi $\mathcal{B}(p)$, on a $V(X)=p(1-p)$.

**Étape 2 — Passer à l'écart type.** Par définition, $\sigma(X)=\sqrt{V(X)}=\sqrt{p(1-p)}$. L'écart type est la racine carrée de la variance, et non la variance elle-même.

**Étape 3 — Conclure.** L'énoncé propose $\sigma(X)=p(1-p)$, ce qui reviendrait à écrire $\sqrt{V(X)}=V(X)$ : c'est faux dès que $0<p<1$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $\sigma(X)=\sqrt{p(1-p)}$ et non $p(1-p)$.`,
    r`**Étape 1 — Valider A et C.** L'indicatrice $I_A$ suit la loi de Bernoulli de paramètre $P(A)=0{,}25$, donc $E(I_A)=0{,}25$ : A est vraie. Par définition, $I_A$ vaut $1$ si $A$ est réalisé et $0$ sinon : C est vraie.

**Étape 2 — Valider B.** La variance d'une loi de Bernoulli de paramètre $p$ vaut $p(1-p)$. Ici $V(I_A)=0{,}25\times 0{,}75=0{,}1875$ : B est vraie.

**Étape 3 — Réfuter D.** On a $P(I_A=1)=P(A)=0{,}25$, et non $0{,}75$. La valeur $0{,}75$ est $P(I_A=0)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(I_A)=0{,}25$ », la proposition B : « $V(I_A)=0{,}1875$ » et la proposition C : « $I_A$ prend les valeurs $0$ et $1$ ».`,
    r`**Étape 1 — Identifier le paramètre.** La variable $X$ suit la loi de Bernoulli $\mathcal{B}(p)$ avec $p=0{,}35$.

**Étape 2 — Calculer la variance.** On a $V(X)=p(1-p)=0{,}35\times(1-0{,}35)=0{,}35\times 0{,}65$. Le produit vaut $0{,}2275$.

**Étape 3 — Multiplier par 10000.** On obtient $10000\times V(X)=10000\times 0{,}2275=2275$. On vérifie que $0{,}35\times 0{,}65$ se calcule aussi comme $35\times 65\times 10^{-4}=2275\times 10^{-4}$.

> **Conclusion.** La valeur cherchée est $\boxed{2275}$.`,
    r`**Étape 1 — Calculer la variance.** Pour $X$ de loi $\mathcal{B}(0{,}8)$, on a $V(X)=p(1-p)=0{,}8\times 0{,}2=0{,}16$.

**Étape 2 — Prendre la racine carrée.** L'écart type vaut $\sigma(X)=\sqrt{V(X)}=\sqrt{0{,}16}=0{,}4$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}4$ correspond à la proposition B. La valeur $0{,}16$ est la variance, et $0{,}2$ est $1-p$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}4$ ».`,
    r`**Étape 1 — Reconnaître la loi de $I_A$.** L'indicatrice $I_A$ vaut $1$ avec la probabilité $P(A)=0{,}42$ et $0$ avec la probabilité $1-0{,}42=0{,}58$. Elle suit donc la loi de Bernoulli $\mathcal{B}(0{,}42)$.

**Étape 2 — Calculer sa variance.** On a $V(I_A)=p(1-p)=0{,}42\times 0{,}58$. Le produit vaut $0{,}2436$.

**Étape 3 — Multiplier par 10000.** On obtient $10000\times V(I_A)=10000\times 0{,}2436=2436$. On peut vérifier que $E(I_A)=0{,}42$ et $E(I_A^2)=0{,}42$, d'où $V(I_A)=0{,}42-0{,}42^2=0{,}2436$.

> **Conclusion.** La valeur cherchée est $\boxed{2436}$.`,
    r`**Étape 1 — Retrouver le paramètre.** Pour $X$ de loi $\mathcal{B}(p)$, on a $E(X)=p$. L'énoncé $E(X)=0{,}3$ donne donc $p=0{,}3$.

**Étape 2 — Calculer la variance.** On utilise $V(X)=p(1-p)=0{,}3\times(1-0{,}3)=0{,}3\times 0{,}7=0{,}21$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}21$ correspond à la proposition C. La valeur $0{,}3$ est l'espérance $E(X)$, $0{,}7$ est $1-p$, et $0{,}09$ serait $p^2$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}21$ ».`,
    r`**Étape 1 — Relire la définition.** Une variable aléatoire $X$ suit la loi de Bernoulli de paramètre $p$ lorsqu'elle ne prend que deux valeurs : $1$ (succès) avec la probabilité $p$, et $0$ (échec) avec la probabilité $1-p$.

**Étape 2 — Vérifier la somme des probabilités.** On a bien $p+(1-p)=1$, et les deux probabilités sont comprises entre $0$ et $1$ lorsque $0\le p\le 1$.

**Étape 3 — Conclure.** Les seules valeurs prises par $X$ sont donc $0$ et $1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : une variable de loi de Bernoulli $\mathcal{B}(p)$ ne prend que les valeurs $0$ et $1$.`,
    r`**Étape 1 — Valider A.** Pour $X$ de loi $\mathcal{B}(0{,}5)$, on a $E(X)=p=0{,}5$ : A est vraie.

**Étape 2 — Valider C et D.** La variance vaut $V(X)=0{,}5\times 0{,}5=0{,}25$, donc $\sigma(X)=\sqrt{0{,}25}=0{,}5$ : C est vraie. Enfin $P(X=0)=1-p=0{,}5$ : D est vraie.

**Étape 3 — Réfuter B.** La variance est $V(X)=0{,}25$, et non $0{,}5$. La proposition B confond la variance avec l'écart type. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=0{,}5$ », la proposition C : « $\sigma(X)=0{,}5$ » et la proposition D : « $P(X=0)=0{,}5$ ».`,
    r`**Étape 1 — Étudier la variance en fonction de $p$.** Pour $X$ de loi $\mathcal{B}(p)$, on a $V(X)=p(1-p)=p-p^2$. Cette expression est une fonction du second degré en $p$.

**Étape 2 — Chercher son extremum.** La fonction $p\mapsto p-p^2$ atteint son maximum au milieu des racines $0$ et $1$, c'est-à-dire en $p=\frac{1}{2}=0{,}5$. Sa valeur maximale est $0{,}5\times 0{,}5=0{,}25$.

**Étape 3 — Écarter les autres propositions.** Pour $p\ne 0{,}5$, on a $V(X)\ne E(X)$ et $V(X)\ne \bigl(E(X)\bigr)^2$ en général. La variance est maximale, et non minimale, en $p=0{,}5$. Seule la proposition D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $V(X)$ est maximale lorsque $p=0{,}5$. ».`,
  ],
  "1re-variables-aleatoires-p11-s4": [
    r`**Étape 1 — Identifier les paramètres.** La variable $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ avec $n=10$ et $p=0{,}3$.

**Étape 2 — Appliquer la formule de l'espérance.** Pour une loi binomiale, $E(X)=np$. On obtient $E(X)=10\times 0{,}3=3$.

**Étape 3 — Interpréter.** En répétant l'expérience $10$ fois, le nombre moyen de succès est $3$. Cette valeur est bien comprise entre $0$ et $n=10$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la situation.** Dans un schéma de $n$ épreuves de Bernoulli identiques et indépendantes de paramètre $p$, $X$ compte le nombre de succès et $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$.

**Étape 2 — Reconnaître la bonne formule.** Le coefficient binomial $\binom{n}{k}$ compte les positions des $k$ succès, $p^k$ est la probabilité de ces succès et $(1-p)^{n-k}$ celle des $n-k$ échecs. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.** La proposition A donne le même exposant $k$ aux deux facteurs, la proposition B échange les exposants de $p$ et de $1-p$, et la proposition D oublie le coefficient binomial $\binom{n}{k}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{n}{k}p^k(1-p)^{n-k}$ ».`,
    r`**Étape 1 — Interpréter $X$.** La variable $X$ compte le nombre de succès parmi $n$ épreuves de Bernoulli identiques et indépendantes, chacune de probabilité de succès $p$.

**Étape 2 — Calculer l'espérance.** L'espérance d'une loi binomiale est le produit du nombre d'épreuves par la probabilité de succès : $E(X)=np$. On peut aussi l'obtenir comme somme de $n$ espérances de Bernoulli, chacune égale à $p$.

**Étape 3 — Conclure.** La formule $E(X)=np$ est vraie pour tous $n\ge 1$ et $0\le p\le 1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $E(X)=np$.`,
    r`**Étape 1 — Valider A, B et C.** Une loi binomiale $\mathcal{B}(n\,;\,p)$ modélise le nombre de succès dans la répétition de $n$ épreuves de Bernoulli identiques et indépendantes : A est vraie. Chaque épreuve de Bernoulli n'a que deux issues, succès ou échec : B est vraie. Le paramètre $p$ est la probabilité de succès, identique à chaque épreuve : C est vraie.

**Étape 2 — Réfuter D.** Des tirages sans remise modifient la composition de l'urne après chaque tirage : les épreuves ne sont ni identiques ni indépendantes. Ils ne relèvent donc pas d'un schéma de Bernoulli. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « on répète $n$ épreuves de Bernoulli identiques et indépendantes », la proposition B : « chaque épreuve n'a que deux issues possibles, le succès et l'échec » et la proposition C : « la probabilité de succès $p$ est la même à chaque épreuve ».`,
    r`**Étape 1 — Identifier les paramètres.** La variable $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ avec $n=20$ et $p=0{,}1$.

**Étape 2 — Appliquer la formule de la variance.** Pour une loi binomiale, $V(X)=np(1-p)$. On obtient $V(X)=20\times 0{,}1\times 0{,}9=2\times 0{,}9=1{,}8$.

**Étape 3 — Vérifier.** L'écart type vaut $\sigma(X)=\sqrt{1{,}8}\approx 1{,}34$, qui est bien inférieur à l'espérance $E(X)=np=2$.

> **Conclusion.** La valeur cherchée est $\boxed{1.8}$.`,
    r`**Étape 1 — Identifier les paramètres.** On a $n=5$ épreuves, $p=0{,}2$ et $k=2$ succès.

**Étape 2 — Appliquer la formule binomiale.** On obtient $P(X=2)=\binom{5}{2}\times 0{,}2^2\times 0{,}8^{5-2}$. Or $\binom{5}{2}=10$, donc $P(X=2)=10\times 0{,}04\times 0{,}8^3$.

**Étape 3 — Calculer.** Comme $0{,}8^3=0{,}512$, on a $P(X=2)=10\times 0{,}04\times 0{,}512=10\times 0{,}02048=0{,}2048$. Ainsi $10000\times P(X=2)=10000\times 0{,}2048=2048$.

> **Conclusion.** La valeur cherchée est $\boxed{2048}$.`,
    r`**Étape 1 — Identifier les paramètres.** On a $n=4$ épreuves, $p=0{,}5$ et $k=3$ succès.

**Étape 2 — Appliquer la formule binomiale.** On obtient $P(X=3)=\binom{4}{3}\times 0{,}5^3\times 0{,}5^{4-3}$. Or $\binom{4}{3}=4$, donc $P(X=3)=4\times 0{,}5^4$.

**Étape 3 — Calculer et choisir.** Comme $0{,}5^4=\frac{1}{16}$, on a $P(X=3)=\frac{4}{16}=\frac{1}{4}$. Cela correspond à la proposition B. La valeur $\frac{1}{16}$ serait la probabilité d'une issue dans un ordre fixé, sans le coefficient $4$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{4}$ ».`,
    r`**Étape 1 — Rappeler la variance.** Pour $X$ de loi binomiale $\mathcal{B}(n\,;\,p)$, la variance vaut $V(X)=np(1-p)$.

**Étape 2 — Passer à l'écart type.** L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}=\sqrt{np(1-p)}$. La formule proposée dans l'énoncé omet la racine carrée.

**Étape 3 — Conclure.** Par exemple, avec $n=10$ et $p=0{,}5$, on a $V(X)=2{,}5$ et $\sigma(X)=\sqrt{2{,}5}\approx 1{,}58$, qui n'est pas égal à $np(1-p)=2{,}5$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $\sigma(X)=\sqrt{np(1-p)}$ et non $np(1-p)$.`,
    r`**Étape 1 — Valider A et B.** Pour $X$ de loi $\mathcal{B}(10\,;\,0{,}2)$, on a $E(X)=np=10\times 0{,}2=2$ : A est vraie. La variance vaut $V(X)=np(1-p)=10\times 0{,}2\times 0{,}8=1{,}6$ : B est vraie.

**Étape 2 — Valider D.** Avoir $X=0$ signifie qu'aucune des $10$ épreuves n'est un succès. Chaque épreuve échoue avec la probabilité $0{,}8$, donc $P(X=0)=0{,}8^{10}$ : D est vraie.

**Étape 3 — Réfuter C.** L'écart type est $\sigma(X)=\sqrt{1{,}6}\approx 1{,}26$, et non $1{,}6$. La proposition C confond variance et écart type. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=2$ », la proposition B : « $V(X)=1{,}6$ » et la proposition D : « $P(X=0)=0{,}8^{10}$ ».`,
    r`**Étape 1 — Relier $\mathcal{B}(1\,;\,p)$ à la loi de Bernoulli.** Lorsque $n=1$, la loi binomiale $\mathcal{B}(1\,;\,p)$ n'est autre que la loi de Bernoulli $\mathcal{B}(p)$ : $X$ vaut $1$ avec la probabilité $p$ et $0$ avec la probabilité $1-p$.

**Étape 2 — Calculer la variance.** Pour $X$ de loi $\mathcal{B}(1\,;\,0{,}4)$, on a $V(X)=np(1-p)=1\times 0{,}4\times 0{,}6=0{,}24$.

**Étape 3 — Multiplier par 100.** On obtient $100\times V(X)=100\times 0{,}24=24$. On peut vérifier que $E(X)=0{,}4$ et $E(X^2)=0{,}4$, donc $V(X)=0{,}4-0{,}4^2=0{,}24$.

> **Conclusion.** La valeur cherchée est $\boxed{24}$.`,
    r`**Étape 1 — Passer par l'événement contraire.** L'événement $X\ge 1$ signifie qu'il y a au moins un succès. Son contraire est $X=0$ : aucun succès en $n$ épreuves.

**Étape 2 — Calculer $P(X=0)$.** Chaque épreuve échoue avec la probabilité $1-p$, et les épreuves sont indépendantes, donc $P(X=0)=(1-p)^n$.

**Étape 3 — Conclure et choisir.** On en déduit $P(X\ge 1)=1-P(X=0)=1-(1-p)^n$, ce qui correspond à la proposition D. La proposition B est $P(X=0)$, et les propositions A et C ne correspondent à aucune situation correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $1-(1-p)^n$ ».`,
    r`**Étape 1 — Passer au contraire.** L'événement « $X\ge 1$ » signifie qu'au moins une des $n$ épreuves est un succès. Son contraire est « $X=0$ » : toutes les épreuves sont des échecs.

**Étape 2 — Calculer la probabilité du contraire.** À chaque épreuve, la probabilité d'échec est $1-p$. Les épreuves étant indépendantes, la probabilité d'échouer $n$ fois vaut $(1-p)^n$.

**Étape 3 — Conclure.** On a donc $P(X\ge 1)=1-(1-p)^n$. L'affirmation est vraie pour tout entier $n\ge 1$ et toute probabilité $p$.

> **Conclusion.** La réponse est « vrai » : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $P(X\ge 1)=1-(1-p)^n$.`,
    r`**Étape 1 — Calculer les probabilités élémentaires.** Pour $\mathcal{B}(3\,;\,0{,}5)$, on a $P(X=k)=\binom{3}{k}\times\left(\frac12\right)^3$. Donc $P(X=0)=\frac18$, $P(X=1)=\frac38$, $P(X=2)=\frac38$ et $P(X=3)=\frac18$.

**Étape 2 — Valider A, B et C.** On lit $P(X=0)=\frac18$ : A est vraie. Puis $P(X\le 1)=P(X=0)+P(X=1)=\frac18+\frac38=\frac48=\frac12$ : B est vraie. Enfin $P(X\ge 2)=P(X=2)+P(X=3)=\frac38+\frac18=\frac12$ : C est vraie.

**Étape 3 — Réfuter D.** On a $P(X\ge 1)=1-P(X=0)=1-\frac18=\frac78$, et non $\frac18$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=\frac{1}{8}$ », la proposition B : « $P(X\le 1)=\frac{1}{2}$ » et la proposition C : « $P(X\ge 2)=\frac{1}{2}$ ».`,
    r`**Étape 1 — Passer au contraire.** La probabilité qu'il y ait au moins un succès est $P(X\ge 1)=1-P(X=0)$. Or $P(X=0)=(1-p)^n$.

**Étape 2 — Calculer.** Ici $n=4$ et $p=0{,}3$, donc $P(X\ge 1)=1-(1-0{,}3)^4=1-0{,}7^4$. Comme $0{,}7^2=0{,}49$, on a $0{,}7^4=0{,}49^2=0{,}2401$.

**Étape 3 — Multiplier par 10000.** On obtient $P(X\ge 1)=1-0{,}2401=0{,}7599$, puis $10000\times P(X\ge 1)=10000\times 0{,}7599=7599$.

> **Conclusion.** La valeur cherchée est $\boxed{7599}$.`,
    r`**Étape 1 — Écrire la formule de la probabilité cumulée.** Pour $X$ de loi $\mathcal{B}(3\,;\,0{,}4)$, on a $P(X\le 1)=P(X=0)+P(X=1)$.

**Étape 2 — Calculer $P(X=0)$ et $P(X=1)$.** On obtient $P(X=0)=\binom{3}{0}\times 0{,}4^0\times 0{,}6^3=0{,}216$. Puis $P(X=1)=\binom{3}{1}\times 0{,}4\times 0{,}6^2=3\times 0{,}4\times 0{,}36=0{,}432$.

**Étape 3 — Additionner et choisir.** Donc $P(X\le 1)=0{,}216+0{,}432=0{,}648$, ce qui correspond à la proposition A. Les valeurs $0{,}216$ et $0{,}432$ sont les probabilités de $X=0$ et $X=1$ séparément.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}648$ ».`,
    r`**Étape 1 — Utiliser la formule des probabilités cumulées.** Pour $X$ de loi $\mathcal{B}(4\,;\,0{,}5)$, on a $P(X\ge 3)=1-P(X\le 2)=P(X=3)+P(X=4)$.

**Étape 2 — Calculer.** Avec $p=\frac12$, on a $P(X=3)=\binom{4}{3}\times\left(\frac12\right)^4=\frac{4}{16}$ et $P(X=4)=\binom{4}{4}\times\left(\frac12\right)^4=\frac{1}{16}$.

**Étape 3 — Multiplier par 10000.** Donc $P(X\ge 3)=\frac{4}{16}+\frac{1}{16}=\frac{5}{16}=0{,}3125$, puis $10000\times P(X\ge 3)=10000\times 0{,}3125=3125$.

> **Conclusion.** La valeur cherchée est $\boxed{3125}$.`,
    r`**Étape 1 — Écrire la formule cumulée.** Pour $X$ de loi $\mathcal{B}(6\,;\,0{,}5)$, on a $P(X\ge 5)=P(X=5)+P(X=6)$.

**Étape 2 — Calculer chaque terme.** Avec $p=\frac12$, on a $P(X=5)=\binom{6}{5}\times\left(\frac12\right)^6=\frac{6}{64}$ et $P(X=6)=\binom{6}{6}\times\left(\frac12\right)^6=\frac{1}{64}$.

**Étape 3 — Additionner et choisir.** On obtient $P(X\ge 5)=\frac{6}{64}+\frac{1}{64}=\frac{7}{64}$, ce qui correspond à la proposition C. La valeur $\frac{57}{64}$ est $P(X\le 4)$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{7}{64}$ ».`,
    r`**Étape 1 — Interpréter les valeurs prises.** La variable $X$ compte le nombre de succès obtenus au cours des $n$ épreuves.

**Étape 2 — Bornes du nombre de succès.** Le nombre de succès est un entier compris entre $0$ (aucun succès) et $n$ (tous les succès). Toutes les valeurs intermédiaires sont possibles.

**Étape 3 — Conclure.** Ainsi $X$ prend exactement les valeurs $0,1,\ldots,n$, et pour chacune $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $X$ prend les valeurs $0,1,\ldots,n$.`,
    r`**Étape 1 — Écrire la formule cumulée.** Pour $X$ de loi $\mathcal{B}(4\,;\,0{,}5)$, on a $P(X\ge 2)=1-P(X\le 1)=1-P(X=0)-P(X=1)$.

**Étape 2 — Calculer les termes.** Avec $p=\frac12$, on a $P(X=0)=\left(\frac12\right)^4=\frac{1}{16}$ et $P(X=1)=\binom{4}{1}\times\left(\frac12\right)^4=\frac{4}{16}$.

**Étape 3 — Multiplier par 10000.** Donc $P(X\ge 2)=1-\frac{1}{16}-\frac{4}{16}=\frac{11}{16}=0{,}6875$, puis $10000\times P(X\ge 2)=10000\times 0{,}6875=6875$.

> **Conclusion.** La valeur cherchée est $\boxed{6875}$.`,
    r`**Étape 1 — Calculer l'espérance et $P(X=0)$.** Pour $X$ de loi $\mathcal{B}(10\,;\,0{,}1)$, on a $E(X)=np=10\times 0{,}1=1$, et non $0{,}1$. De plus $P(X=0)=(1-p)^{10}=0{,}9^{10}$. Les propositions A et B sont donc fausses.

**Étape 2 — Valider C.** L'événement contraire de $X\ge 1$ est $X=0$, donc $P(X\ge 1)=1-P(X=0)=1-0{,}9^{10}$. La proposition C est vraie.

**Étape 3 — Réfuter D.** La probabilité $P(X\le 1)$ vaut $P(X=0)+P(X=1)=0{,}9^{10}+10\times 0{,}1\times 0{,}9^9$, différent de $1-0{,}9^{10}$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $P(X\ge 1)=1-0{,}9^{10}$ ».`,
  ],
};
