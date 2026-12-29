import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — exp-equations-polynomes (Équations du second degré et polynômes dans $\mathbb{C}$). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "exp-complexes-algebrique-p6-s0": [
    { title: r`Discriminant d'un trinôme`, prompt: r`Pour l'équation $az^2+bz+c=0$ avec $a,b,c$ réels et $a\neq0$, le discriminant $\Delta$ vaut :`, type: "qcm", options: [r`$b^2+4ac$`, r`$b^2-4ac$`, r`$-b^2-4ac$`, r`$4ac-b^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul direct du discriminant`, prompt: r`Déterminer le discriminant $\Delta$ de l'équation $z^2-3z+2=0$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Cas du discriminant négatif`, prompt: r`Vrai ou faux : si le discriminant $\Delta$ de $az^2+bz+c=0$ est strictement négatif, alors l'équation n'admet aucune solution dans $\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Calcul direct du discriminant`, prompt: r`Déterminer le discriminant $\Delta$ de l'équation $2z^2+5z-3=0$.`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 1 },
    { title: r`Équation $z^2+4=0$`, prompt: r`On considère l'équation $z^2+4=0$ dans $\mathbb{C}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le discriminant vaut $-16$.`, r`Les solutions sont $2i$ et $-2i$.`, r`Les solutions sont des nombres complexes conjugués non réels.`, r`L'équation n'a aucune solution dans $\mathbb{C}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résoudre une équation du second degré`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+2z+5=0$ ?`, type: "qcm", options: [r`$1\pm2i$`, r`$-1\pm4i$`, r`$-1\pm2i$`, r`$-2\pm4i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie réelle commune des solutions`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $2z^2+3z+4=0$, puis donner la partie réelle commune des deux solutions.`, type: "numeric", answer: { type: "numeric", value: -0.75 }, difficulty: 2 },
    { title: r`Solutions conjuguées`, prompt: r`Vrai ou faux : l'équation $z^2+4z+8=0$ admet deux solutions complexes conjuguées non réelles. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie imaginaire positive`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-6z+10=0$, puis donner la partie imaginaire de la solution dont la partie imaginaire est positive.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Discriminant et solutions d'un trinôme`, prompt: r`On considère l'équation $z^2-2z+3=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=-8$`, r`Les solutions sont $1-i\sqrt2$ et $1+i\sqrt2$.`, r`Les solutions sont conjuguées.`, r`Les solutions sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résoudre avec $\Delta<0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $3z^2+2z+1=0$ ?`, type: "qcm", options: [r`$\frac{-1\pm i\sqrt2}{3}$`, r`$\frac{1\pm i\sqrt2}{3}$`, r`$\frac{-1\pm 2i\sqrt2}{3}$`, r`$\frac{-2\pm i\sqrt2}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Module au carré des solutions`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $4z^2-4z+5=0$, puis déterminer le module au carré de l'une de ses solutions.`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 3 },
    { title: r`Cas du discriminant nul`, prompt: r`Vrai ou faux : si $\Delta=0$ pour l'équation $az^2+bz+c=0$ avec $a\neq0$, alors l'équation admet une solution réelle double égale à $-\frac{b}{2a}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Module au carré des solutions`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $2z^2+6z+5=0$, puis déterminer le module au carré de l'une de ses solutions.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 4 },
    { title: r`Solutions d'un trinôme à coefficients réels`, prompt: r`On considère l'équation $2z^2+2z+3=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=-20$`, r`Les solutions sont $\frac{-1+i\sqrt5}{2}$ et $\frac{-1-i\sqrt5}{2}$.`, r`La somme des parties réelles des deux solutions vaut $-1$.`, r`Les solutions sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètre et racine double`, prompt: r`Pour quelle valeur strictement positive de $m$ l'équation $z^2+mz+4=0$ admet-elle une solution réelle double ?`, type: "qcm", options: [r`$2$`, r`$8$`, r`$16$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Paramètre et racine double`, prompt: r`Déterminer le réel $m$ pour que l'équation $(m+1)z^2+2z+1=0$ admette une racine double.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Signe de $ac$ lorsque $\Delta<0$`, prompt: r`Vrai ou faux : si $a,b,c$ sont réels avec $a\neq0$ et si $\Delta=b^2-4ac<0$, alors $ac>0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Équation avec coefficient dominant négatif`, prompt: r`On considère l'équation $-3z^2+6z-7=0$ dans $\mathbb{C}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=-48$`, r`Les solutions sont $1+\frac{2i\sqrt3}{3}$ et $1-\frac{2i\sqrt3}{3}$.`, r`Les solutions sont conjuguées.`, r`La partie réelle de chaque solution vaut $-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des modules au carré`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-2z+10=0$, puis déterminer la somme des modules au carré des deux solutions.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p6-s1": [
    { title: r`Somme et produit des racines`, prompt: r`Soient $z_1$ et $z_2$ les racines complexes de $az^2+bz+c=0$ avec $a,b,c$ réels et $a\neq0$. Quelles sont les formules de la somme et du produit ?`, type: "qcm", options: [r`$z_1+z_2=-\frac{b}{a}$ et $z_1z_2=\frac{c}{a}$`, r`$z_1+z_2=\frac{b}{a}$ et $z_1z_2=\frac{c}{a}$`, r`$z_1+z_2=-\frac{b}{a}$ et $z_1z_2=-\frac{c}{a}$`, r`$z_1+z_2=-\frac{c}{a}$ et $z_1z_2=-\frac{b}{a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des racines`, prompt: r`Déterminer la somme des racines de l'équation $2z^2-5z+3=0$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 1 },
    { title: r`Produit des racines`, prompt: r`Vrai ou faux : si $z_1$ et $z_2$ sont les racines de $az^2+bz+c=0$ avec $a\neq0$, alors $z_1z_2=\frac{c}{a}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Produit des racines`, prompt: r`Déterminer le produit des racines de l'équation $z^2+4z-21=0$.`, type: "numeric", answer: { type: "numeric", value: -21 }, difficulty: 1 },
    { title: r`Somme, produit et factorisation`, prompt: r`On note $z_1$ et $z_2$ les racines de l'équation $2z^2+3z-5=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des racines vaut $-\frac32$.`, r`Le produit des racines vaut $-\frac52$.`, r`La factorisation est $2(z-z_1)(z-z_2)$.`, r`La somme des racines vaut $\frac32$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Retrouver deux nombres`, prompt: r`Deux nombres complexes $z_1$ et $z_2$ vérifient $z_1+z_2=3$ et $z_1z_2=2$. Quels sont ces nombres ?`, type: "qcm", options: [r`$\{0\,;\,3\}$`, r`$\{1\,;\,2\}$`, r`$\{-1\,;\,-2\}$`, r`$\{1\,;\,3\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Produit des racines`, prompt: r`Déterminer le produit des racines de l'équation $2z^2+5z+6=0$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Factorisation d'un trinôme`, prompt: r`Vrai ou faux : si $z_1$ et $z_2$ sont les racines de $az^2+bz+c=0$, alors pour tout $z\in\mathbb{C}$, $az^2+bz+c=a(z-z_1)(z-z_2)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Retrouver la seconde racine`, prompt: r`L'une des racines de l'équation $z^2-8z+15=0$ est $3$. Déterminer l'autre racine.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Racines d'un trinôme`, prompt: r`On note $z_1$ et $z_2$ les racines de l'équation $z^2-2z+5=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des racines vaut $2$.`, r`Le produit des racines vaut $5$.`, r`Les racines sont conjuguées.`, r`La somme des racines vaut $-2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation à partir des racines`, prompt: r`Quelle équation du second degré à coefficient dominant $1$ admet pour racines $2+i$ et $2-i$ ?`, type: "qcm", options: [r`$z^2+4z+5=0$`, r`$z^2-4z-5=0$`, r`$z^2-4z+5=0$`, r`$z^2+4z-5=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre et racine connue`, prompt: r`L'équation $z^2-6z+m=0$, où $m$ est réel, admet $3+2i$ pour racine. Déterminer $m$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Cas où le terme constant est nul`, prompt: r`Vrai ou faux : si $c=0$ dans l'équation $az^2+bz+c=0$ avec $a\neq0$, alors $0$ est racine de cette équation. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Déterminer le coefficient $b$`, prompt: r`L'équation $2z^2+bz-8=0$, où $b$ est réel, admet $2$ pour racine. Déterminer $b$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Racines d'un trinôme`, prompt: r`On note $z_1$ et $z_2$ les racines de l'équation $3z^2+6z+12=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des racines vaut $-2$.`, r`Le produit des racines vaut $4$.`, r`Les racines sont $-1-i\sqrt3$ et $-1+i\sqrt3$.`, r`Les racines sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètre et produit imposé`, prompt: r`Pour quelle valeur de $m$ le trinôme $2z^2+4z+m$ admet-il deux racines dont le produit vaut $3$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$12$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des carrés des racines`, prompt: r`Soient $z_1$ et $z_2$ les racines de l'équation $z^2-6z+10=0$. Déterminer $z_1^2+z_2^2$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 5 },
    { title: r`Somme et produit donnés`, prompt: r`Vrai ou faux : s'il existe deux nombres complexes $z_1$ et $z_2$ tels que $z_1+z_2=4$ et $z_1z_2=5$, alors $z_1$ et $z_2$ sont réels. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Somme, produit et carrés`, prompt: r`On note $z_1$ et $z_2$ les racines de l'équation $z^2-4z+7=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z_1+z_2=4$`, r`$z_1z_2=7$`, r`$z_1^2+z_2^2=2$`, r`La factorisation est $z^2-4z+7=(z-2-\sqrt3)(z-2+\sqrt3)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Produit de racines translatées`, prompt: r`Soient $z_1$ et $z_2$ les racines de l'équation $2z^2-6z+3=0$. Déterminer $(z_1+1)(z_2+1)$.`, type: "numeric", answer: { type: "numeric", value: 5.5 }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p6-s2": [
    { title: r`Résoudre $z^2+1=0$ dans $\mathbb{C}$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+1=0$ ?`, type: "qcm", options: [r`$1$ et $-1$`, r`$i$ et $-i$`, r`aucune solution`, r`$0$ uniquement`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^2+1=0$`, prompt: r`Combien de solutions l'équation $z^2+1=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Comparaison dans $\mathbb{C}$`, prompt: r`Vrai ou faux : on peut affirmer que $z^2+1>0$ pour tout $z\in\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Résoudre $z^2+9=0$`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2+9=0$, puis donner la partie imaginaire de la solution dont la partie imaginaire est positive.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Solutions et comparaison`, prompt: r`À propos de l'équation $z^2+1=0$ et de l'écriture $z^2+1>0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans $\mathbb{C}$, l'équation $z^2+1=0$ admet deux solutions.`, r`Les solutions de $z^2+1=0$ sont $i$ et $-i$.`, r`L'écriture $z^2+1>0$ n'a pas de sens pour $z\in\mathbb{C}$ non réel.`, r`Pour tout $z\in\mathbb{C}$, on peut comparer $z^2+1$ à $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Équation à coefficients complexes`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-4iz-4=0$ ?`, type: "qcm", options: [r`$-2i$ (racine double)`, r`$2i$ et $-2i$`, r`$2i$ (racine double)`, r`aucune solution`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Trouver le terme constant`, prompt: r`Déterminer le réel $c$ tel que l'équation $z^2-4iz+c=0$ admette $2i$ pour racine double.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Racines conjuguées à coefficients réels`, prompt: r`Vrai ou faux : si $a,b,c$ sont réels avec $a\neq0$, les racines non réelles de $az^2+bz+c=0$ sont conjuguées l'une de l'autre. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Racines distinctes ou racine double`, prompt: r`Combien de racines distinctes l'équation $z^2+2iz-1=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Racines non conjuguées`, prompt: r`On considère l'équation $z^2+4iz-5=0$ dans $\mathbb{C}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions sont $1-2i$ et $-1-2i$.`, r`Les solutions ne sont pas conjuguées.`, r`Le discriminant vaut $4$.`, r`Les solutions sont conjuguées.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Repérer une racine double non réelle`, prompt: r`Parmi les équations suivantes, laquelle admet une racine double non réelle dont le conjugué n'est pas racine ?`, type: "qcm", options: [r`$z^2+4iz-4=0$`, r`$z^2+1=0$`, r`$z^2-4z+5=0$`, r`$z^2+9=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Produit des parties imaginaires`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-2z+2=0$, puis déterminer le produit des parties imaginaires des deux solutions.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Conjugaison et coefficients complexes`, prompt: r`Vrai ou faux : lorsque $a,b,c$ sont des nombres complexes non nécessairement réels, les racines non réelles de $az^2+bz+c=0$ sont toujours conjuguées l'une de l'autre. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Trouver le terme constant`, prompt: r`Déterminer le réel $c$ tel que l'équation $z^2-6iz+c=0$ admette une racine double.`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 4 },
    { title: r`Racines d'un trinôme à coefficients réels`, prompt: r`On considère l'équation $z^2+2z+2=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le discriminant vaut $-4$.`, r`Les solutions sont $-1-i$ et $-1+i$.`, r`Les solutions sont conjuguées.`, r`Les solutions sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Statut de l'inégalité dans $\mathbb{C}$`, prompt: r`Que penser de l'affirmation « pour tout $z\in\mathbb{C}$, $z^2+1>0$ » ?`, type: "qcm", options: [r`elle est vraie car $z^2\ge0$ pour tout $z\in\mathbb{C}$`, r`elle est vraie car $z^2+1$ est réel pour tout $z\in\mathbb{C}$`, r`elle est fausse uniquement parce que $i$ annule $z^2+1$`, r`elle est fausse car la relation $>$ n'est pas définie sur $\mathbb{C}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des modules au carré`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-3z+3+i=0$, puis déterminer la somme des modules au carré des deux solutions.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Racine double et conjugué`, prompt: r`Vrai ou faux : l'équation $z^2+2iz-1=0$ admet pour racine double $-i$, tandis que son conjugué $i$ n'est pas racine. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Synthèse sur les racines conjuguées`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si les coefficients de $az^2+bz+c=0$ sont réels, ses racines non réelles sont conjuguées.`, r`Avec des coefficients complexes, deux racines non réelles peuvent ne pas être conjuguées.`, r`L'équation $z^2+2iz-1=0$ a pour racine double $-i$.`, r`L'équation $z^2+2iz-1=0$ a pour racines $-i$ et $i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des carrés des modules`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-(3+i)z+2+2i=0$, puis déterminer la somme des carrés des modules des deux solutions.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p7-s0": [
    { title: r`Définition d'une racine carrée`, prompt: r`Soit $\alpha\in\mathbb{C}$. Qu'appelle-t-on racine carrée de $\alpha$ ?`, type: "qcm", options: [r`tout nombre complexe $z$ tel que $z^2=\alpha$`, r`tout nombre complexe $z$ tel que $z=\alpha^2$`, r`tout nombre complexe $z$ tel que $\lvert z\rvert=\alpha$`, r`tout nombre complexe $z$ tel que $z+\alpha=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie réelle d'un carré`, prompt: r`On pose $z=1+2i$. Quelle est la partie réelle de $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Vérifier une racine carrée`, prompt: r`Le nombre $z=1+i$ est-il une racine carrée de $2i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Partie imaginaire d'un carré`, prompt: r`On pose $z=-1+2i$. Quelle est la partie imaginaire de $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Reconnaître une racine carrée`, prompt: r`Lequel de ces nombres complexes est une racine carrée de $-3+4i$ ?`, type: "qcm", options: [r`$-1+2i$`, r`$1+2i$`, r`$2+i$`, r`$2-i$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Retrouver $\alpha$ à partir d'une racine`, prompt: r`Le nombre $z=3-i$ est une racine carrée d'un nombre complexe $\alpha$. Quelle est la partie imaginaire de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Calculer un carré`, prompt: r`Que vaut $(2+i)^2$ ?`, type: "qcm", options: [r`$5+4i$`, r`$3-4i$`, r`$3+4i$`, r`$5-4i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racine carrée et opposé`, prompt: r`Si $z$ est une racine carrée de $\alpha$, alors $-z$ est aussi une racine carrée de $\alpha$. Vrai ou faux ? Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie réelle de $\alpha$`, prompt: r`Le nombre $z=2+2i$ est une racine carrée de $\alpha$. Quelle est la partie réelle de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Carré d'un complexe avec racine`, prompt: r`On pose $z=1+i\sqrt3$. Quelle est la partie réelle de $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Racine carrée opposée`, prompt: r`Le nombre $z=1+2i$ est une racine carrée de $\alpha$. Quelle est la partie imaginaire de l'autre racine carrée de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Identifier une racine carrée`, prompt: r`Lequel de ces nombres complexes est une racine carrée de $-5-12i$ ?`, type: "qcm", options: [r`$2+3i$`, r`$-2-3i$`, r`$3-2i$`, r`$2-3i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle de $\alpha$`, prompt: r`Le nombre $z=2-3i$ est une racine carrée de $\alpha$. Quelle est la partie réelle de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
    { title: r`Nombre de racines carrées`, prompt: r`L'équation $z^2=\alpha$ peut-elle admettre plus de deux solutions dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Propriétés de la définition`, prompt: r`Lesquelles de ces affirmations sur les racines carrées sont vraies ?`, type: "multi", options: [r`$z$ est une racine carrée de $\alpha$ si et seulement si $z^2=\alpha$.`, r`Si $z$ est une racine carrée de $\alpha$, alors $-z$ en est aussi une.`, r`L'équation $z^2=0$ admet $z=0$ pour unique solution.`, r`Si $z$ est une racine carrée de $\alpha$, alors $\lvert z\rvert^2=\alpha$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Carré d'un quotient`, prompt: r`On pose $z=\dfrac{3+4i}{5}$. Quelle est la partie imaginaire de $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 4 },
    { title: r`Racine carrée de $7-24i$`, prompt: r`Lequel de ces nombres complexes est une racine carrée de $7-24i$ ?`, type: "qcm", options: [r`$4+3i$`, r`$3-4i$`, r`$-4-3i$`, r`$4-3i$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Simplifier un carré`, prompt: r`On pose $z=\dfrac{(1+i)^2}{2}$. Quelle est la partie imaginaire de $z$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Vérifier une racine carrée`, prompt: r`Le nombre $z=2+3i$ est-il une racine carrée de $-5+12i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Égalité des carrés`, prompt: r`Lesquelles de ces affirmations sur les racines carrées sont vraies ?`, type: "multi", options: [r`Si $z$ et $z'$ vérifient $z^2=z'^2$, alors $z=z'$ ou $z=-z'$.`, r`Pour $\alpha=0$, l'équation $z^2=\alpha$ admet une seule solution.`, r`Un nombre complexe $\alpha$ peut posséder trois racines carrées distinctes.`, r`Si $z$ est une racine carrée de $\alpha$, alors $(-z)^2=\alpha$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p7-s1": [
    { title: r`Cas $\alpha=0$`, prompt: r`Si $\alpha=0$, l'équation $z^2=\alpha$ admet :`, type: "qcm", options: [r`une unique solution $z=0$`, r`deux solutions opposées`, r`aucune solution`, r`une infinité de solutions`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire de l'unique solution`, prompt: r`L'équation $z^2=0$ admet une unique solution. Quelle est sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Deux solutions pour $z^2=5$`, prompt: r`L'équation $z^2=5$ admet-elle exactement deux solutions distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre de racines carrées de $4+3i$`, prompt: r`Combien de racines carrées distinctes le nombre complexe $4+3i$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Solutions à partir d'une racine connue`, prompt: r`On suppose $\alpha\neq0$ et $z_0$ racine carrée de $\alpha$. Les solutions de $z^2=\alpha$ sont :`, type: "qcm", options: [r`$z_0$ seulement`, r`$z_0$ et $-z_0$`, r`$z_0$ et $z_0^2$`, r`$-z_0$ seulement`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre de solutions de $z^2=-7$`, prompt: r`Combien de solutions distinctes l'équation $z^2=-7$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équation $(z-1)^2=0$`, prompt: r`Combien de solutions l'équation $(z-1)^2=0$ admet-elle dans $\mathbb{C}$ ?`, type: "qcm", options: [r`aucune solution`, r`deux solutions distinctes $1$ et $-1$`, r`une seule solution $z=1$`, r`une infinité de solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racine carrée opposée`, prompt: r`Le nombre $1+2i$ est une racine carrée de $\alpha=-3+4i$. Quelle est la partie réelle de l'autre racine carrée de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Même carré non nul`, prompt: r`Soient $z$ et $z'$ deux nombres complexes distincts. Peuvent-ils avoir le même carré non nul ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Racines carrées de $0$`, prompt: r`Combien de racines carrées distinctes le nombre complexe $0$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Somme des racines carrées`, prompt: r`Le nombre $2-i$ est une racine carrée de $3-4i$. Quelle est la somme des deux racines carrées de $3-4i$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Lien entre les deux solutions`, prompt: r`Pour $\alpha\neq0$, les deux solutions de $z^2=\alpha$ sont :`, type: "qcm", options: [r`inverses l'une de l'autre`, r`égales`, r`conjuguées l'une de l'autre`, r`opposées l'une de l'autre`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Produit des racines carrées`, prompt: r`Le nombre $3i$ est une racine carrée de $\alpha=-9$. Quel est le produit des deux racines carrées de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Solutions distinctes de $z^2=0$`, prompt: r`L'équation $z^2=0$ admet-elle deux solutions distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Nombre de solutions de $z^2=2i$`, prompt: r`Combien de solutions distinctes l'équation $z^2=2i$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Équation factorisée`, prompt: r`Soit $\alpha\neq0$ et $z_0$ une racine carrée de $\alpha$. L'équation $z^2=\alpha$ équivaut à :`, type: "qcm", options: [r`$z=z_0$`, r`$z=-z_0$`, r`$(z-z_0)(z+z_0)=0$`, r`$z^2+z_0^2=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Partie imaginaire de la racine opposée`, prompt: r`Le nombre $-1+3i$ est une racine carrée de $\alpha=-8-6i$. Quelle est la partie imaginaire de l'autre racine carrée de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Équation $(z+2i)^2=0$`, prompt: r`Combien de solutions distinctes l'équation $(z+2i)^2=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Théorème du nombre de racines`, prompt: r`Lesquelles de ces affirmations sur l'équation $z^2=\alpha$ sont vraies ?`, type: "multi", options: [r`Si $\alpha=0$, l'équation $z^2=\alpha$ admet une unique solution.`, r`Si $\alpha\neq0$, l'équation $z^2=\alpha$ admet exactement deux solutions distinctes.`, r`Pour $\alpha\neq0$, les deux solutions de $z^2=\alpha$ sont opposées.`, r`Pour tout $\alpha\in\mathbb{C}$, l'équation $z^2=\alpha$ admet exactement deux solutions distinctes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Justification de l'opposition`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $z_0$ est une racine carrée de $\alpha$, alors $-z_0$ en est aussi une.`, r`Si $z_0\neq0$, alors $z_0$ et $-z_0$ sont deux nombres distincts.`, r`On a l'identité $z^2-z_0^2=(z-z_0)(z+z_0)$.`, r`L'équation $z^2=0$ admet deux solutions opposées et distinctes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p7-s2": [
    { title: r`Développement de $z^2$`, prompt: r`Pour $z=x+iy$ avec $x,y\in\mathbb{R}$, à quoi est égal $z^2$ ?`, type: "qcm", options: [r`$(x^2-y^2)+2ixy$`, r`$(x^2+y^2)+2ixy$`, r`$(x^2-y^2)+ixy$`, r`$(x+y)^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module de $7+24i$`, prompt: r`On cherche $z=x+iy$ tel que $z^2=7+24i$. Que vaut $x^2+y^2=|\alpha|$ pour $\alpha=7+24i$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Formule de $x^2$`, prompt: r`Pour $\alpha=7+24i$, a-t-on $x^2=\dfrac{|\alpha|+a}{2}$ avec $a=7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calcul de $x^2$ pour $3+4i$`, prompt: r`Pour $\alpha=3+4i$, que vaut $x^2=\dfrac{|\alpha|+a}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Système vérifié par $z$`, prompt: r`Pour $\alpha=a+ib$ et $z=x+iy$ tel que $z^2=\alpha$, quel système vérifient $x$ et $y$ ?`, type: "qcm", options: [r`$x^2+y^2=a$ et $2xy=b$`, r`$x^2-y^2=a$ et $2xy=b$`, r`$x^2-y^2=a$ et $xy=b$`, r`$x^2+y^2=a$ et $xy=b$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calcul de $y^2$ pour $-5+12i$`, prompt: r`Pour $\alpha=-5+12i$, que vaut $y^2=\dfrac{|\alpha|-a}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Racines carrées de $3+4i$`, prompt: r`Quelles sont les racines carrées de $3+4i$ ?`, type: "qcm", options: [r`$2-i$ et $-2+i$`, r`$1+2i$ et $-1-2i$`, r`$2+i$ et $-2-i$`, r`$4+i$ et $-4-i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racine carrée de $-2i$`, prompt: r`Les racines carrées de $\alpha=-2i$ sont de la forme $\pm(x+iy)$ avec $x>0$. Que vaut $x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Signes pour $1-i\sqrt3$`, prompt: r`Pour $\alpha=1-i\sqrt3$, les parties réelles et imaginaires d'une racine carrée ont-elles le même signe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Calcul de $x^2$ pour $1-i\sqrt3$`, prompt: r`Pour $\alpha=1-i\sqrt3$, que vaut $x^2=\dfrac{|\alpha|+a}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Partie imaginaire de la racine de $-5+12i$`, prompt: r`On choisit la racine carrée de $-5+12i$ dont la partie réelle est positive. Que vaut sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Signe des coordonnées quand $b>0$`, prompt: r`Pour $\alpha=a+ib$ avec $b>0$ et $z=x+iy$ racine carrée de $\alpha$, que peut-on dire de $x$ et $y$ ?`, type: "qcm", options: [r`$x>0$ et $y<0$`, r`$x$ et $y$ sont de signes opposés`, r`$x<0$ et $y>0$`, r`$x$ et $y$ ont le même signe`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie imaginaire de la racine de $7-24i$`, prompt: r`On choisit la racine carrée de $7-24i$ dont la partie réelle est positive. Que vaut sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Vérifier une racine carrée`, prompt: r`Le nombre $2+3i$ est-il une racine carrée de $-5+12i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calcul de $y^2$ pour $1-i\sqrt3$`, prompt: r`Pour $\alpha=1-i\sqrt3$, que vaut $y^2=\dfrac{|\alpha|-a}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Couple $(x;y)$ pour $3+4i$`, prompt: r`Parmi ces couples $(x;y)$, lequel correspond à une racine carrée de $3+4i$ ?`, type: "qcm", options: [r`$(-2;1)$`, r`$(2;-1)$`, r`$(1;2)$`, r`$(2;1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Partie imaginaire de la racine de $8-6i$`, prompt: r`On choisit la racine carrée de $8-6i$ dont la partie réelle est positive. Que vaut sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Partie imaginaire de la racine de $-7+24i$`, prompt: r`On choisit la racine carrée de $-7+24i$ dont la partie réelle est positive. Que vaut sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Formules de la méthode algébrique`, prompt: r`Lesquelles de ces affirmations sur la méthode algébrique sont vraies ?`, type: "multi", options: [r`Si $z=x+iy$, alors $z^2=(x^2-y^2)+2ixy$.`, r`Pour $z^2=\alpha$, on a $x^2+y^2=|\alpha|$.`, r`Si $b<0$, alors $x$ et $y$ ont le même signe.`, r`On a $x^2=\dfrac{|\alpha|+a}{2}$ et $y^2=\dfrac{|\alpha|-a}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Cas particuliers et signes`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $b<0$, alors $x$ et $y$ sont de signes opposés.`, r`Si $b=0$ et $a>0$, les racines carrées de $a$ sont $\pm\sqrt a$.`, r`Si $b=0$ et $a<0$, les racines carrées de $a$ sont $\pm i\sqrt{-a}$.`, r`Pour tout $\alpha\neq0$, on a $x^2>0$ et $y^2>0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p7-s3": [
    { title: r`Racines carrées de $4$`, prompt: r`Quelles sont les racines carrées du réel $4$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$2$ et $-2$`, r`$2$ seulement`, r`$2i$ et $-2i$`, r`$4$ et $-4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire de la racine de $9$`, prompt: r`Quelle est la partie imaginaire de la racine carrée positive du réel $9$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Vérifier une racine carrée`, prompt: r`Le nombre $3i$ est-il une racine carrée de $-9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre de racines carrées de $16$`, prompt: r`Combien de racines carrées distinctes le réel $16$ possède-t-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Racines carrées de $-9$`, prompt: r`Quelles sont les racines carrées du réel $-9$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$3$ et $-3$`, r`$3i$ et $-3i$`, r`$9i$ et $-9i$`, r`$i\sqrt3$ et $-i\sqrt3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Racine carrée de $-16$`, prompt: r`Quelle est la partie imaginaire de la racine carrée de $-16$ dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Solutions de $z^2=-7$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2=-7$ ?`, type: "qcm", options: [r`$\sqrt7$ et $-\sqrt7$`, r`$7i$ et $-7i$`, r`$i\sqrt7$ et $-i\sqrt7$`, r`$\sqrt{-7}$ seulement`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racines carrées de $0$`, prompt: r`Combien de racines carrées distinctes le réel $0$ possède-t-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Racines carrées de $-5$`, prompt: r`Les racines carrées du réel $-5$ sont-elles des nombres réels ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Partie réelle des racines de $-25$`, prompt: r`Quelle est la partie réelle des racines carrées du réel $-25$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Racine carrée de $-49$`, prompt: r`Quelle est la partie imaginaire de la racine carrée de $-49$ dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Cas d'un réel positif`, prompt: r`Pour $\alpha>0$, quelles sont les racines carrées de $\alpha$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$i\sqrt\alpha$ et $-i\sqrt\alpha$`, r`$\alpha$ et $-\alpha$`, r`$\alpha^2$ et $-\alpha^2$`, r`$\sqrt\alpha$ et $-\sqrt\alpha$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Carré d'un imaginaire pur`, prompt: r`On pose $z=i\sqrt{11}$. Que vaut $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: -11 }, difficulty: 4 },
    { title: r`Solutions réelles de $z^2=-1$`, prompt: r`L'équation $z^2=-1$ admet-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Racine carrée de $-36$`, prompt: r`Quelle est la partie réelle de la racine carrée de $-36$ dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Cas d'un réel négatif`, prompt: r`Pour $\alpha<0$, quelles sont les racines carrées de $\alpha$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$i\sqrt{-\alpha}$ et $-i\sqrt{-\alpha}$`, r`$\sqrt{-\alpha}$ et $-\sqrt{-\alpha}$`, r`$i\sqrt{\alpha}$ et $-i\sqrt{\alpha}$`, r`$\alpha$ et $-\alpha$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Racine carrée de $-100$`, prompt: r`Quelle est la partie imaginaire de la racine carrée de $-100$ dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Carré de $\sqrt5$`, prompt: r`On pose $z=\sqrt5$. Que vaut $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Racines carrées des réels`, prompt: r`Lesquelles de ces affirmations sur les racines carrées des réels sont vraies ?`, type: "multi", options: [r`Pour $\alpha>0$, les racines carrées de $\alpha$ sont $\pm\sqrt\alpha$.`, r`Pour $\alpha<0$, les racines carrées de $\alpha$ sont $\pm i\sqrt{-\alpha}$.`, r`Le nombre $0$ possède une seule racine carrée, $0$.`, r`Tout réel négatif possède deux racines carrées réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Réels et racines carrées`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$-4$ n'admet aucune racine carrée réelle.`, r`Le nombre $9$ possède une seule racine carrée dans $\mathbb{C}$.`, r`Les racines carrées de $-9$ sont $3i$ et $-3i$.`, r`Pour $\alpha<0$, on a $(i\sqrt{-\alpha})^2=\alpha$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p8-s0": [
    { title: r`Formule du discriminant`, prompt: r`Pour $a\neq0$ et $a,b,c\in\mathbb{C}$, le discriminant de l'équation $az^2+bz+c=0$ est :`, type: "qcm", options: [r`$\Delta=b^2-4ac$`, r`$\Delta=b^2+4ac$`, r`$\Delta=-b^2-4ac$`, r`$\Delta=4ac-b^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Discriminant de $z^2-2z+2=0$`, prompt: r`Quel est le discriminant de l'équation $z^2-2z+2=0$ dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Deux solutions si $\Delta\neq0$`, prompt: r`Si $\Delta\neq0$, l'équation $az^2+bz+c=0$ ($a\neq0$) admet-elle exactement deux solutions distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Résolution de $z^2-2z+2=0$`, prompt: r`L'équation $z^2-2z+2=0$ admet deux solutions dans $\mathbb{C}$. Quelle est la partie imaginaire de celle dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Cas $\Delta=0$`, prompt: r`Si $\Delta=0$, l'équation $az^2+bz+c=0$ ($a\neq0$) admet :`, type: "qcm", options: [r`aucune solution`, r`une solution double $z_0=-\dfrac{b}{2a}$`, r`deux solutions distinctes`, r`une solution double $z_0=\dfrac{b}{2a}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Discriminant de $z^2+z+1=0$`, prompt: r`Quel est le discriminant de l'équation $z^2+z+1=0$ dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Solutions de $z^2+z+1=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+z+1=0$ ?`, type: "qcm", options: [r`$\dfrac{1\pm i\sqrt3}{2}$`, r`$\dfrac{-1\pm\sqrt3}{2}$`, r`$\dfrac{-1\pm i\sqrt3}{2}$`, r`$\dfrac{1\pm i}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résolution de $z^2+2z+5=0$`, prompt: r`L'équation $z^2+2z+5=0$ admet deux solutions dans $\mathbb{C}$. Quelle est la partie imaginaire de celle dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Discriminant non réel`, prompt: r`Le discriminant $\Delta$ d'une équation du second degré à coefficients complexes peut-il être un nombre complexe non réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Partie réelle d'une solution`, prompt: r`L'équation $z^2+z+1=0$ a deux solutions conjuguées dans $\mathbb{C}$. Quelle est la partie réelle de celle dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Résolution de $z^2-4z+5=0$`, prompt: r`L'équation $z^2-4z+5=0$ admet deux solutions dans $\mathbb{C}$. Quelle est la partie imaginaire de celle dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Solutions de $z^2-2z+4=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-2z+4=0$ ?`, type: "qcm", options: [r`$1\pm2i$`, r`$-1\pm i\sqrt3$`, r`$2\pm i\sqrt3$`, r`$1\pm i\sqrt3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Équation à coefficient complexe`, prompt: r`L'équation $z^2-(1+i)z+i=0$ admet une unique solution non réelle. Quelle est sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Solutions distinctes pour $z^2-2iz-1=0$`, prompt: r`L'équation $z^2-2iz-1=0$ admet-elle deux solutions distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Solution double de $z^2-2iz-1=0$`, prompt: r`Quelle est la partie imaginaire de l'unique solution de l'équation $z^2-2iz-1=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Formules des solutions`, prompt: r`Soit $\Delta=b^2-4ac$ et $\delta$ une racine carrée de $\Delta$. Les solutions de $az^2+bz+c=0$ ($a\neq0$) sont :`, type: "qcm", options: [r`$\dfrac{-b\pm\delta}{2a}$`, r`$\dfrac{b\pm\delta}{2a}$`, r`$\dfrac{-b\pm\delta}{2}$`, r`$\dfrac{-b\pm\delta}{a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Équation $z^2-(2+2i)z+4i=0$`, prompt: r`L'équation $z^2-(2+2i)z+4i=0$ admet une solution non réelle. Quelle est sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Équation $z^2-(2+i)z+(1+i)=0$`, prompt: r`L'équation $z^2-(2+i)z+(1+i)=0$ admet une solution non réelle. Quelle est sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Théorème de résolution`, prompt: r`Lesquelles de ces affirmations sur la résolution dans $\mathbb{C}$ sont vraies ?`, type: "multi", options: [r`Dans $\mathbb{C}$, le discriminant $\Delta=b^2-4ac$ peut être négatif ou non réel.`, r`Si $\Delta=0$, l'équation $az^2+bz+c=0$ admet une solution double $z_0=-\dfrac{b}{2a}$.`, r`Si $\Delta\neq0$, les solutions $\dfrac{-b\pm\delta}{2a}$ sont confondues.`, r`Si $\delta$ est une racine carrée de $\Delta$, alors $-\delta$ en est aussi une.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Exemple $z^2-2z+2=0$`, prompt: r`Lesquelles de ces affirmations concernant l'équation $z^2-2z+2=0$ sont vraies ?`, type: "multi", options: [r`Son discriminant vaut $\Delta=-4$.`, r`Elle n'admet aucune solution dans $\mathbb{C}$.`, r`Ses solutions dans $\mathbb{C}$ sont $1+i$ et $1-i$.`, r`La somme de ses solutions vaut $2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p8-s1": [
    { title: r`Somme et produit des solutions`, prompt: r`Si $z_1$ et $z_2$ sont les solutions de $az^2+bz+c=0$ ($a\neq0$), alors :`, type: "qcm", options: [r`$z_1+z_2=-\dfrac ba$ et $z_1z_2=\dfrac ca$`, r`$z_1+z_2=\dfrac ba$ et $z_1z_2=-\dfrac ca$`, r`$z_1+z_2=-\dfrac ca$ et $z_1z_2=\dfrac ba$`, r`$z_1+z_2=-\dfrac ba$ et $z_1z_2=-\dfrac ca$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des solutions de $z^2-5z+6=0$`, prompt: r`L'équation $z^2-5z+6=0$ a pour solutions $2$ et $3$. Que vaut la somme de ces solutions ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Vérifier une solution`, prompt: r`Le nombre $2$ est-il solution de l'équation $z^2-(3+i)z+(2+2i)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Produit des solutions de $z^2-4z+3=0$`, prompt: r`Quel est le produit des solutions de l'équation $z^2-4z+3=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Forme factorisée`, prompt: r`Si $z_1$ et $z_2$ sont les racines de $az^2+bz+c$ ($a\neq0$), alors $az^2+bz+c$ est égal à :`, type: "qcm", options: [r`$a(z+z_1)(z+z_2)$`, r`$a(z-z_1)(z-z_2)$`, r`$(z-z_1)(z-z_2)$`, r`$a(z-z_1)+a(z-z_2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Autre solution de $z^2-(3+i)z+(2+2i)=0$`, prompt: r`L'équation $z^2-(3+i)z+(2+2i)=0$ admet $z_1=2$ pour solution. Quelle est la partie imaginaire de l'autre solution $z_2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Factorisation de $z^2-5z+6$`, prompt: r`Les solutions de $z^2-5z+6=0$ sont $2$ et $3$. Quelle est la forme factorisée de $z^2-5z+6$ ?`, type: "qcm", options: [r`$(z+2)(z+3)$`, r`$(z-2)(z+3)$`, r`$(z-2)(z-3)$`, r`$(z+2)(z-3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Solution double de $z^2-2(1+i)z+2i=0$`, prompt: r`L'équation $z^2-2(1+i)z+2i=0$ a un discriminant nul. Quelle est la partie imaginaire de sa solution double ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Factorisation par un carré`, prompt: r`Le nombre $i$ est solution double de $z^2-2iz-1=0$. A-t-on $z^2-2iz-1=(z-i)^2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Produit des solutions de $z^2-(3+i)z+(2+2i)=0$`, prompt: r`Quelle est la partie imaginaire du produit des solutions de l'équation $z^2-(3+i)z+(2+2i)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Somme des solutions de $2z^2-6z+4=0$`, prompt: r`Quelle est la somme des solutions de l'équation $2z^2-6z+4=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Factorisation de $2z^2-6z+4$`, prompt: r`Les solutions de $2z^2-6z+4=0$ sont $1$ et $2$. Quelle est la forme factorisée de $2z^2-6z+4$ ?`, type: "qcm", options: [r`$(z-1)(z-2)$`, r`$2(z+1)(z+2)$`, r`$2(z-1)(z+2)$`, r`$2(z-1)(z-2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle du produit`, prompt: r`Quelle est la partie réelle du produit des solutions de l'équation $z^2-2(1+i)z+2i=0$, comptées avec multiplicité ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Produit des solutions de $z^2-5z+6=0$`, prompt: r`Le produit des solutions de l'équation $z^2-5z+6=0$ vaut-il $6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Autre solution de $z^2-(4-i)z+(3-i)=0$`, prompt: r`L'équation $z^2-(4-i)z+(3-i)=0$ admet $z_1=1$ pour solution. Quelle est la partie imaginaire de l'autre solution $z_2$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Factorisation de $z^2-(3+i)z+(2+2i)$`, prompt: r`Quelle est la forme factorisée de $z^2-(3+i)z+(2+2i)$ ?`, type: "qcm", options: [r`$(z-2)(z-1-i)$`, r`$(z+2)(z+1+i)$`, r`$(z-2)(z-1+i)$`, r`$(z-2)(z+1-i)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Partie imaginaire de la somme`, prompt: r`Quelle est la partie imaginaire de la somme des solutions de l'équation $3z^2-3(2+i)z+3(1+i)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Produit de solutions conjuguées`, prompt: r`L'équation $z^2-2z+5=0$ a pour solutions $1+2i$ et $1-2i$. Que vaut leur produit ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Relations entre racines et coefficients`, prompt: r`Lesquelles de ces affirmations sur les racines de $az^2+bz+c=0$ ($a\neq0$) sont vraies ?`, type: "multi", options: [r`On a $z_1+z_2=-\dfrac ba$.`, r`On a $z_1z_2=\dfrac ca$.`, r`On a $az^2+bz+c=a(z-z_1)(z-z_2)$.`, r`On a toujours $z_1z_2=-\dfrac ca$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Exemple $z^2-(3+i)z+(2+2i)=0$`, prompt: r`Lesquelles de ces affirmations concernant $z^2-(3+i)z+(2+2i)=0$ sont vraies ?`, type: "multi", options: [r`Ses solutions sont $2$ et $1+i$.`, r`La somme de ses solutions vaut $3+i$ et leur produit vaut $2+2i$.`, r`On a $z^2-(3+i)z+(2+2i)=(z-2)(z-1+i)$.`, r`On a $z^2-(3+i)z+(2+2i)=(z-2)(z-1-i)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p8-s2": [
    { title: r`Solutions de $z^4=1$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^4=1$ ?`, type: "qcm", options: [r`$1$, $-1$, $i$ et $-i$`, r`$1$ et $i$`, r`$1$ et $-1$`, r`$1$, $-1$ et $i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^4=1$`, prompt: r`Combien de solutions distinctes l'équation $z^4=1$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Vérifier $i$ solution`, prompt: r`Le nombre $i$ est-il solution de l'équation $z^4=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^3=8$`, prompt: r`Combien de solutions distinctes l'équation $z^3=8$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Factorisation de $z^4-1$`, prompt: r`Comment factorise-t-on le polynôme $z^4-1$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$(z^2-1)(z^2-1)$`, r`$(z^2-1)(z^2+1)$`, r`$(z^2+1)^2$`, r`$(z-1)^4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre de solutions de $z^4+z^2+1=0$`, prompt: r`Combien de solutions distinctes l'équation $z^4+z^2+1=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Factorisation de $z^4+z^2+1$`, prompt: r`Comment factorise-t-on $z^4+z^2+1$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$(z^2+z+1)^2$`, r`$(z^2+1)(z^2+1)$`, r`$(z^2+z+1)(z^2-z+1)$`, r`$(z^2+1)(z^2-1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Plus grande solution de $z^4-5z^2+4=0$`, prompt: r`Quelle est la plus grande solution réelle de l'équation $z^4-5z^2+4=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Vérifier $j^2+j+1=0$`, prompt: r`Le nombre $j=\dfrac{-1+i\sqrt3}{2}$ vérifie-t-il $j^2+j+1=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Solutions réelles de $z^4+2z^2+1=0$`, prompt: r`Combien de solutions réelles l'équation $z^4+2z^2+1=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Solutions réelles de $z^4-5z^2+4=0$`, prompt: r`Combien de solutions réelles distinctes l'équation $z^4-5z^2+4=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Solutions de $z^4=16$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^4=16$ ?`, type: "qcm", options: [r`$2$ et $-2$`, r`$2$, $-2$ et $2i$`, r`$4$, $-4$, $4i$ et $-4i$`, r`$2$, $-2$, $2i$ et $-2i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle d'une solution de $z^3=8$`, prompt: r`L'équation $z^3=8$ admet une solution non réelle dont la partie imaginaire est positive. Quelle est sa partie réelle ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Solutions réelles de $z^4+z^2+1=0$`, prompt: r`L'équation $z^4+z^2+1=0$ admet-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Solutions distinctes de $z^4-2z^2+1=0$`, prompt: r`Combien de solutions distinctes l'équation $z^4-2z^2+1=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Solutions de $z^3+1=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^3+1=0$ ?`, type: "qcm", options: [r`$1$, $\dfrac{-1+i\sqrt3}{2}$ et $\dfrac{-1-i\sqrt3}{2}$`, r`$-1$, $\dfrac{-1+i\sqrt3}{2}$ et $\dfrac{-1-i\sqrt3}{2}$`, r`$-1$, $1$ et $0$`, r`$-1$, $\dfrac{1+i\sqrt3}{2}$ et $\dfrac{1-i\sqrt3}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des solutions de $z^6=1$`, prompt: r`L'équation $z^6=1$ admet six solutions dans $\mathbb{C}$. Quelle est la somme de ces six solutions ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Somme des solutions de $z^4+z^2+1=0$`, prompt: r`Quelle est la somme des quatre solutions de l'équation $z^4+z^2+1=0$ dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Équations de degré supérieur`, prompt: r`Lesquelles de ces affirmations sur les équations de degré supérieur sont vraies ?`, type: "multi", options: [r`On a $z^4-1=(z-1)(z+1)(z-i)(z+i)$.`, r`Les solutions de $z^4=1$ sont $1$, $-1$, $i$ et $-i$.`, r`On a $z^4+z^2+1=(z^2+z+1)(z^2-z+1)$.`, r`L'équation $z^4-1=0$ admet exactement deux solutions dans $\mathbb{C}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Changement de variable $t=z^2$`, prompt: r`Lesquelles de ces affirmations concernant $z^4-5z^2+4=0$ et $z^4+2z^2+1=0$ sont vraies ?`, type: "multi", options: [r`En posant $t=z^2$, l'équation $z^4-5z^2+4=0$ devient $t^2-5t+4=0$.`, r`L'équation $z^4-5z^2+4=0$ admet exactement deux solutions dans $\mathbb{C}$.`, r`Les solutions de $z^4-5z^2+4=0$ sont $1$, $-1$, $2$ et $-2$.`, r`L'équation $z^4+2z^2+1=0$ équivaut à $(z^2+1)^2=0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p8-s3": [
    { title: r`Nombre de racines d'un polynôme`, prompt: r`Un polynôme de degré $n\geq1$ à coefficients complexes admet dans $\mathbb{C}$ :`, type: "qcm", options: [r`au plus $n$ racines distinctes`, r`exactement $n$ racines distinctes`, r`au moins $n$ racines distinctes`, r`au plus $n+1$ racines distinctes`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Maximum pour un degré $5$`, prompt: r`Quel est le nombre maximal de racines distinctes d'un polynôme de degré $5$ dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Trois racines pour un degré $2$`, prompt: r`Un polynôme non nul de degré $2$ peut-il admettre trois racines distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Racines de $z^3-z$`, prompt: r`Combien de racines distinctes le polynôme $z^3-z$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Racines de $z^2-1$`, prompt: r`Le polynôme $z^2-1$ admet dans $\mathbb{C}$ :`, type: "qcm", options: [r`une seule racine`, r`deux racines distinctes $1$ et $-1$`, r`trois racines distinctes`, r`aucune racine`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Maximum pour un degré $4$`, prompt: r`Un polynôme non nul de degré $4$ admet au plus combien de racines distinctes dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Trinôme nul`, prompt: r`Si un trinôme $az^2+bz+c$ ($a,b,c\in\mathbb{C}$) s'annule en trois nombres complexes distincts, alors :`, type: "qcm", options: [r`$a=0$ seulement`, r`$b=c=0$ et $a\neq0$`, r`$a=b=c=0$`, r`le trinôme a une racine double`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racines distinctes de $(z-1)^2(z-2)$`, prompt: r`Combien de racines distinctes le polynôme $(z-1)^2(z-2)$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Vérifier une racine`, prompt: r`Le nombre $i$ est-il racine du polynôme $z^2-iz$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Racines distinctes de $(z^2+1)(z-1)^2$`, prompt: r`Combien de racines distinctes le polynôme $(z^2+1)(z-1)^2$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Racines distinctes de $(z-2)(z-i)(z+1)$`, prompt: r`Combien de racines distinctes le polynôme $(z-2)(z-i)(z+1)$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Racines de $z^2-iz$`, prompt: r`Le polynôme $z^2-iz$ admet pour racines dans $\mathbb{C}$ :`, type: "qcm", options: [r`$i$ et $-i$`, r`$0$ et $-i$`, r`$1$ et $i$`, r`$0$ et $i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Racines distinctes de $(z-i)^3$`, prompt: r`Combien de racines distinctes le polynôme $(z-i)^3$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Racines conjuguées`, prompt: r`Soit $P$ un polynôme à coefficients complexes de degré $n\geq1$. Les racines de $P$ sont-elles toujours conjuguées deux à deux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Trois racines imposent $a=0$`, prompt: r`Un trinôme $az^2+bz+c$ à coefficients complexes s'annule en $1$, $i$ et $-1$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Racines distinctes de $z^3-1$`, prompt: r`Combien de racines distinctes le polynôme $z^3-1$ admet-il dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$3$`, r`$1$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Racines distinctes de $2z^2-2(1+i)z+2i$`, prompt: r`Combien de racines distinctes le polynôme $2z^2-2(1+i)z+2i$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Racines distinctes de $z^4+2z^2+1$`, prompt: r`Combien de racines distinctes le polynôme $z^4+2z^2+1$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Théorème du nombre de racines`, prompt: r`Lesquelles de ces affirmations sur le nombre de racines d'un polynôme sont vraies ?`, type: "multi", options: [r`Un polynôme de degré $n\geq1$ à coefficients complexes admet au plus $n$ racines distinctes dans $\mathbb{C}$.`, r`Si $az^2+bz+c$ s'annule en trois nombres complexes distincts, alors $a=b=c=0$.`, r`Le polynôme $(z-1)^2(z-2)$ admet deux racines distinctes dans $\mathbb{C}$.`, r`Tout polynôme de degré $3$ admet exactement trois racines distinctes dans $\mathbb{C}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Conséquences du théorème`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Le polynôme $z^2-1$ admet au plus deux racines distinctes dans $\mathbb{C}$.`, r`Un polynôme non nul de degré $2$ peut s'annuler en trois nombres complexes distincts.`, r`Le polynôme $z^3-1$ admet trois racines distinctes dans $\mathbb{C}$.`, r`Une racine d'un polynôme à coefficients complexes n'a pas nécessairement son conjugué pour racine.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-equations-polynomes-methodes-s0": [
    { title: r`Discriminant de $z^2-4z+1=0$`, prompt: r`Quel est le discriminant de l'équation $z^2-4z+1=0$ ?`, type: "qcm", options: [r`$12$`, r`$-12$`, r`$8$`, r`$16$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grande racine de $z^2+2z-3=0$`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2+2z-3=0$ et donner sa plus grande racine réelle.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Solutions complexes lorsque $\Delta<0$`, prompt: r`Vrai ou faux : si $\Delta<0$ pour une équation du second degré à coefficients réels, elle n'a aucune solution réelle mais possède deux solutions conjuguées non réelles dans $\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Résolution de $z^2+4=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+4=0$ ?`, type: "qcm", options: [r`$2i$ et $-2i$`, r`$4i$ et $-4i$`, r`$2$ et $-2$`, r`$2i$ uniquement`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Discriminant de $2z^2-3z+5=0$`, prompt: r`Quel est le discriminant de l'équation $2z^2-3z+5=0$ ?`, type: "qcm", options: [r`$-31$`, r`$31$`, r`$-9$`, r`$41$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre de solutions de $z^2-6z+9=0$`, prompt: r`Combien l'équation $z^2-6z+9=0$ possède-t-elle de solutions distinctes dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Résolution de $z^2-2z+5=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-2z+5=0$ ?`, type: "qcm", options: [r`$1\pm2i$`, r`$-1\pm2i$`, r`$2\pm i$`, r`$1\pm i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus grande racine de $z^2-5z+6=0$`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-5z+6=0$ et donner sa plus grande racine réelle.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Résolution de $z^2+2z+10=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+2z+10=0$ ?`, type: "qcm", options: [r`$-1\pm3i$`, r`$1\pm3i$`, r`$-1\pm i\sqrt{10}$`, r`$-1\pm9i$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Produit des racines de $2z^2-7z+3=0$`, prompt: r`Sans résoudre, calculer le produit des racines de l'équation $2z^2-7z+3=0$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Équations à racines non réelles conjuguées`, prompt: r`Parmi les équations suivantes, lesquelles possèdent deux solutions non réelles conjuguées dans $\mathbb{C}$ ?`, type: "multi", options: [r`$z^2+9=0$`, r`$z^2-4z+7=0$`, r`$z^2-4z+3=0$`, r`$z^2+4z+5=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Résolution de $z^2-z+1=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-z+1=0$ ?`, type: "qcm", options: [r`$\dfrac{1\pm i\sqrt3}{2}$`, r`$\dfrac{-1\pm i\sqrt3}{2}$`, r`$\dfrac{1\pm i\sqrt3}{4}$`, r`$\dfrac12\pm i\sqrt3$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Résolution de $4z^2-4z+5=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $4z^2-4z+5=0$ ?`, type: "qcm", options: [r`$\dfrac12\pm i$`, r`$1\pm2i$`, r`$-\dfrac12\pm i$`, r`$\dfrac12\pm2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des carrés des racines de $z^2-3z+5=0$`, prompt: r`Soit $z_1$ et $z_2$ les racines dans $\mathbb{C}$ de $z^2-3z+5=0$. Calculer $z_1^2+z_2^2$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Étude de $z^2+2z+5=0$`, prompt: r`Parmi les affirmations suivantes sur l'équation $z^2+2z+5=0$, lesquelles sont vraies ?`, type: "multi", options: [r`Son discriminant vaut $-16$.`, r`Ses solutions dans $\mathbb{C}$ sont $-1+2i$ et $-1-2i$.`, r`$z^2+2z+5=(z+1-2i)(z+1+2i)$.`, r`La somme de ses racines vaut $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation ayant pour racines $2\pm i$`, prompt: r`Quelle équation du second degré, à coefficients réels et de coefficient dominant $1$, admet pour racines $2+i$ et $2-i$ ?`, type: "qcm", options: [r`$z^2-4z+5=0$`, r`$z^2+4z+5=0$`, r`$z^2-4z-5=0$`, r`$z^2-5z+4=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Module des racines de $z^2-2z+4=0$`, prompt: r`Pour l'équation $z^2-2z+4=0$, calculer le module de chacune de ses racines dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Racine double avec un paramètre`, prompt: r`Pour quelle valeur de $m$ réel l'équation $z^2+mz+4=0$ admet-elle une racine double dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$m=4$ uniquement`, r`$m=\pm4$`, r`$m=2$ uniquement`, r`$m=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Bilan sur le second degré à coefficients réels`, prompt: r`Pour $az^2+bz+c=0$ avec $a,b,c\in\mathbb{R}$ et $a\ne0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\Delta>0$, l'équation possède deux racines réelles distinctes.`, r`Si $\Delta=0$, l'équation possède une racine double égale à $-\dfrac{b}{2a}$.`, r`Si $\Delta<0$, l'équation possède deux racines conjuguées non réelles.`, r`La somme des racines vaut toujours $\dfrac{b}{a}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des cubes des racines de $z^2-2z+4=0$`, prompt: r`Soit $z_1$ et $z_2$ les racines dans $\mathbb{C}$ de $z^2-2z+4=0$. Calculer $z_1^3+z_2^3$.`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 6 },
  ],
  "exp-equations-polynomes-methodes-s1": [
    { title: r`Résolution de $z^2=-9$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2=-9$ ?`, type: "qcm", options: [r`$3i$ et $-3i$`, r`$9i$ et $-9i$`, r`$3$ et $-3$`, r`$3i$ uniquement`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie réelle d'une racine carrée de $3+4i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=3+4i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Solutions de $z^2=5$`, prompt: r`Vrai ou faux : l'équation $z^2=5$ admet exactement deux solutions dans $\mathbb{C}$, qui sont $\sqrt5$ et $-\sqrt5$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Racines carrées de $-16$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $-16$ ?`, type: "qcm", options: [r`$4i$ et $-4i$`, r`$16i$ et $-16i$`, r`$4$ et $-4$`, r`$2i$ et $-2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Racines carrées de $5-12i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=5-12i$ ?`, type: "qcm", options: [r`$\pm(3+2i)$`, r`$\pm(3-2i)$`, r`$\pm(2-3i)$`, r`$\pm(2+3i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie imaginaire d'une racine carrée de $-3+4i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=-3+4i$ avec $y>0$. Calculer $y$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Racines carrées de $7+24i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=7+24i$ ?`, type: "qcm", options: [r`$\pm(4+3i)$`, r`$\pm(4-3i)$`, r`$\pm(3+4i)$`, r`$\pm(3-4i)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Module au carré d'une racine carrée`, prompt: r`Soit $z$ une racine carrée dans $\mathbb{C}$ du nombre $\alpha=5-12i$. Calculer $\lvert z\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Racines carrées de $-7+24i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=-7+24i$ ?`, type: "qcm", options: [r`$\pm(3+4i)$`, r`$\pm(3-4i)$`, r`$\pm(4+3i)$`, r`$\pm(4-3i)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Partie imaginaire d'une racine carrée de $15-8i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=15-8i$ avec $x>0$. Calculer $y$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Propriétés des racines carrées`, prompt: r`Soit $\alpha$ un nombre complexe non nul. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\alpha$ admet exactement deux racines carrées dans $\mathbb{C}$, opposées l'une de l'autre.`, r`Si $\alpha>0$ est réel, ses racines carrées sont $\pm\sqrt{\alpha}$.`, r`Si $\alpha<0$ est réel, ses racines carrées sont $\pm i\sqrt{-\alpha}$.`, r`Les racines carrées de $3+4i$ sont $2-i$ et $-2+i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Racines carrées de $-5+12i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=-5+12i$ ?`, type: "qcm", options: [r`$\pm(2+3i)$`, r`$\pm(2-3i)$`, r`$\pm(3+2i)$`, r`$\pm(3-2i)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Racines carrées de $-15+8i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=-15+8i$ ?`, type: "qcm", options: [r`$\pm(1+4i)$`, r`$\pm(1-4i)$`, r`$\pm(4+i)$`, r`$\pm(4-i)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Partie réelle d'une racine carrée de $9-40i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=9-40i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Étude de $z^2=3-4i$`, prompt: r`Parmi les affirmations suivantes sur l'équation $z^2=3-4i$, lesquelles sont vraies ?`, type: "multi", options: [r`Ses solutions dans $\mathbb{C}$ sont $2-i$ et $-2+i$.`, r`La somme de ses deux solutions vaut $0$.`, r`Le produit de ses deux solutions vaut $-3+4i$.`, r`Chaque solution a pour module $5$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résolution de $z^2=2i$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2=2i$ ?`, type: "qcm", options: [r`$1+i$ et $-1-i$`, r`$1-i$ et $-1+i$`, r`$1+i$ et $1-i$`, r`$2i$ et $-2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Module au carré d'une racine carrée de $-8+6i$`, prompt: r`Soit $z$ une racine carrée dans $\mathbb{C}$ du nombre $\alpha=-8+6i$. Calculer $\lvert z\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Résolution de $z^2=-4i$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2=-4i$ ?`, type: "qcm", options: [r`$\sqrt2-i\sqrt2$ et $-\sqrt2+i\sqrt2$`, r`$\sqrt2+i\sqrt2$ et $-\sqrt2-i\sqrt2$`, r`$1-i$ et $-1+i$`, r`$2-2i$ et $-2+2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Méthode algébrique des racines carrées`, prompt: r`Soit $\alpha=a+ib$ non nul et $z=x+iy$ une racine carrée de $\alpha$. Quelles égalités ou propriétés sont vraies ?`, type: "multi", options: [r`$x^2+y^2=\lvert\alpha\rvert$`, r`$x^2=\dfrac{\lvert\alpha\rvert+a}{2}$`, r`$y^2=\dfrac{\lvert\alpha\rvert-a}{2}$`, r`$xy$ est toujours strictement positif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des modules au carré`, prompt: r`Soit $z_1$ et $z_2$ les deux solutions dans $\mathbb{C}$ de l'équation $z^2=7+24i$. Calculer $\lvert z_1\rvert^2+\lvert z_2\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 6 },
  ],
  "exp-equations-polynomes-methodes-s2": [
    { title: r`Factorisation de $z^2-5z+6$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^2-5z+6$ ?`, type: "qcm", options: [r`$(z-2)(z-3)$`, r`$(z+2)(z+3)$`, r`$(z-1)(z-6)$`, r`$(z-2)(z+3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Racine et divisibilité`, prompt: r`Vrai ou faux : si $2$ est racine d'un polynôme $P$, alors $P(z)$ est divisible par $z-2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Factorisation de $z^2+1$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^2+1$ ?`, type: "qcm", options: [r`$(z-i)(z+i)$`, r`$(z-1)(z+1)$`, r`$(z-i)^2$`, r`$(z+i)^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grande racine de $z^3-4z=0$`, prompt: r`Quelle est la plus grande racine réelle de l'équation $z^3-4z=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Factorisation de $2z^2-3z+1$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $2z^2-3z+1$ ?`, type: "qcm", options: [r`$(z-1)(2z-1)$`, r`$(z+1)(2z-1)$`, r`$(2z+1)(z-1)$`, r`$(z-1)(z-2)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus grande racine de $z^3-2z^2-z+2=0$`, prompt: r`Quelle est la plus grande racine réelle de l'équation $z^3-2z^2-z+2=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Factorisation de $z^3-8$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^3-8$ ?`, type: "qcm", options: [r`$(z-2)(z^2+2z+4)$`, r`$(z-2)(z^2-2z+4)$`, r`$(z+2)(z^2-2z+4)$`, r`$(z-2)^3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme des racines de $z^3-6z^2+11z-6=0$`, prompt: r`Quelle est la somme des racines dans $\mathbb{C}$ de l'équation $z^3-6z^2+11z-6=0$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Résolution de $z^3=1$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^3=1$ ?`, type: "qcm", options: [r`$1$ et $\dfrac{-1\pm i\sqrt3}{2}$`, r`$1$ et $\dfrac{1\pm i\sqrt3}{2}$`, r`$1$ uniquement`, r`$-1$ et $\pm i$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de racines de $z^4-1=0$`, prompt: r`Combien l'équation $z^4-1=0$ possède-t-elle de racines distinctes dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Étude de $z^3+8$`, prompt: r`Parmi les affirmations suivantes sur le polynôme $P(z)=z^3+8$, lesquelles sont vraies ?`, type: "multi", options: [r`$P(z)=(z+2)(z^2-2z+4)$.`, r`$-2$ est racine de $P$.`, r`Les racines non réelles de $P$ sont $1+i\sqrt3$ et $1-i\sqrt3$.`, r`$P$ admet une racine double.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résolution de $z^3-3z-2=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^3-3z-2=0$ ?`, type: "qcm", options: [r`$-1$ et $2$`, r`$1$ et $-2$`, r`$-1$ uniquement`, r`$2$ uniquement`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Factorisation de $z^4-1$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^4-1$ ?`, type: "qcm", options: [r`$(z-1)(z+1)(z-i)(z+i)$`, r`$(z-1)^2(z+1)^2$`, r`$(z-1)(z+1)(z^2+1)^2$`, r`$(z^4-1)$ ne se factorise pas`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Racine réelle de $z^3-4z^2+6z-4$`, prompt: r`Le nombre $1+i$ est racine du polynôme $P(z)=z^3-4z^2+6z-4$. Quelle est l'unique racine réelle de $P$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Étude de $z^3-27$`, prompt: r`Parmi les affirmations suivantes sur le polynôme $P(z)=z^3-27$, lesquelles sont vraies ?`, type: "multi", options: [r`$3$ est racine de $P$.`, r`$P(z)=(z-3)(z^2+3z+9)$.`, r`Les racines non réelles de $P$ sont $\dfrac{-3+3i\sqrt3}{2}$ et $\dfrac{-3-3i\sqrt3}{2}$.`, r`$P$ admet une racine double.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Factorisation de $z^4+4$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^4+4$ en deux trinômes du second degré à coefficients réels ?`, type: "qcm", options: [r`$(z^2+2z+2)(z^2-2z+2)$`, r`$(z^2+2)(z^2+2)$`, r`$(z^2+2z+4)(z^2-2z+4)$`, r`$(z^2+4)(z^2+1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Produit des deux autres racines`, prompt: r`On considère $P(z)=z^3-6z^2+11z-6$. Sachant que $1$ est racine de $P$, calculer le produit des deux autres racines.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Factorisation de $z^4-5z^2+4$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^4-5z^2+4$ ?`, type: "qcm", options: [r`$(z-1)(z+1)(z-2)(z+2)$`, r`$(z-1)^2(z-2)^2$`, r`$(z^2-1)(z^2+4)$`, r`$(z-1)(z+1)(z^2+4)$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Étude complète de $z^4+4$`, prompt: r`Parmi les affirmations suivantes sur le polynôme $P(z)=z^4+4$, lesquelles sont vraies ?`, type: "multi", options: [r`$P(z)=(z^2+2z+2)(z^2-2z+2)$.`, r`Les racines de $P$ sont $1+i$, $1-i$, $-1+i$ et $-1-i$.`, r`$P$ admet exactement deux racines réelles.`, r`La somme des racines de $P$ vaut $0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Nombre de racines distinctes de $z^4-2z^3+2z^2-2z+1$`, prompt: r`Combien l'équation $z^4-2z^3+2z^2-2z+1=0$ possède-t-elle de racines distinctes dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p10-s7": [
    { title: r`Racines de $z^2+1=0$`, prompt: r`Les solutions dans $\mathbb C$ de l'équation $z^2+1=0$ sont :`, type: "qcm", options: [r`$\{i\}$`, r`$\{-i\}$`, r`$\{i,-i\}$`, r`$\{1,-1\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme des racines`, prompt: r`L'équation $z^2-2z+2=0$ admet deux solutions dans $\mathbb C$. Calculer leur somme.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Formule des racines dans $\mathbb C$`, prompt: r`Pour $a\ne0$, si $\delta^2=\Delta=b^2-4ac$, les racines de $az^2+bz+c=0$ sont :`, type: "qcm", options: [r`$\frac{-b\pm\delta}{2a}$`, r`$\frac{b\pm\delta}{2a}$`, r`$\frac{-b\pm\delta}{a}$`, r`$\frac{-b\pm\delta^2}{2a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Factorisation de $z^2+1$`, prompt: r`Vrai ou faux : dans $\mathbb C$, le polynôme $z^2+1$ se factorise en $(z-i)(z+i)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Module des racines de $z^2+4=0$`, prompt: r`L'équation $z^2+4=0$ admet deux solutions dans $\mathbb C$. Calculer le module de chacune d'elles.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Factorisation de $z^2+2z+2$`, prompt: r`La forme factorisée dans $\mathbb C$ du polynôme $z^2+2z+2$ est :`, type: "qcm", options: [r`$(z-1-i)(z-1+i)$`, r`$(z+1-i)(z+1+i)$`, r`$(z+1-i)(z-1+i)$`, r`$(z+1)^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des carrés des racines`, prompt: r`Les solutions de $z^2+z+1=0$ sont $z_1$ et $z_2$. Calculer $z_1^2+z_2^2$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Nombre de racines de $z^3=8$`, prompt: r`Dans $\mathbb C$, l'équation $z^3=8$ admet :`, type: "qcm", options: [r`$3$ solutions`, r`$2$ solutions`, r`$1$ solution`, r`$6$ solutions`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Théorème de d'Alembert-Gauss`, prompt: r`Vrai ou faux : dans $\mathbb C$, tout polynôme de degré au moins $1$ admet au moins une racine. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Somme des racines de $z^4+4=0$`, prompt: r`Le polynôme $z^4+4$ admet quatre racines dans $\mathbb C$. Calculer la somme de ces racines.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Racines de $z^3=8$`, prompt: r`Les solutions dans $\mathbb C$ de l'équation $z^3=8$ sont :`, type: "qcm", options: [r`$2$, $-1+i\sqrt3$ et $-1-i\sqrt3$`, r`$2$, $1+i\sqrt3$ et $1-i\sqrt3$`, r`$-2$, $1+i\sqrt3$ et $1-i\sqrt3$`, r`$2$, $1+i$ et $1-i$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme des modules des racines`, prompt: r`Les solutions de $z^3=8$ sont $z_1$, $z_2$ et $z_3$. Calculer $|z_1|+|z_2|+|z_3|$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Racines de $z^4+4=0$`, prompt: r`Les solutions dans $\mathbb C$ de l'équation $z^4+4=0$ sont :`, type: "qcm", options: [r`$i$, $-i$, $1$ et $-1$`, r`$1+i$, $1-i$, $2+i$ et $2-i$`, r`$-1+i$ et $-1-i$ seulement`, r`$1+i$, $1-i$, $-1+i$ et $-1-i$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Formule et factorisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $a\ne0$, si $\delta^2=\Delta=b^2-4ac$, les racines de $az^2+bz+c$ sont $\frac{-b\pm\delta}{2a}$.`, r`Pour $a\ne0$, si $z_1$ et $z_2$ sont les racines de $az^2+bz+c$, alors $az^2+bz+c=a(z-z_1)(z-z_2)$.`, r`Le polynôme $z^2+1$ n'admet aucune racine dans $\mathbb C$.`, r`$z^3-8=(z-2)(z^2+2z+4)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Étude de $z^3-8$`, prompt: r`Parmi les affirmations suivantes sur le polynôme $z^3-8$, lesquelles sont vraies ?`, type: "multi", options: [r`$z^3-8=(z-2)(z^2+2z+4)$.`, r`$2$ est racine du polynôme $z^3-8$.`, r`Les solutions de $z^2+2z+4=0$ sont $-1+i\sqrt3$ et $-1-i\sqrt3$.`, r`Le polynôme $z^3-8$ admet une seule racine dans $\mathbb C$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Factorisation de $z^4+4$`, prompt: r`On factorise $z^4+4$ sous la forme $(z^2+az+b)(z^2-az+b)$. Le couple $(a,b)$ est :`, type: "qcm", options: [r`$(2,4)$`, r`$(1,2)$`, r`$(2,2)$`, r`$(4,2)$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Racine double et module`, prompt: r`Soit $a$ un nombre complexe. Le polynôme $z^2-2(1+i)z+a$ admet une racine double dans $\mathbb C$. Calculer $|a|$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Somme des inverses des racines`, prompt: r`On considère le polynôme $P(z)=z^3-8$. La somme des inverses des deux racines non réelles de $P$ vaut :`, type: "qcm", options: [r`$\frac12$`, r`$-\frac12$`, r`$\frac14$`, r`$-\frac14$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Conjugué d'une racine`, prompt: r`Vrai ou faux : si un polynôme à coefficients complexes admet une racine $z_0$, alors $\overline{z_0}$ est aussi racine de ce polynôme. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 6 },
    { title: r`Synthèse sur les équations et factorisations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $a\ne0$, si $\delta^2=\Delta=b^2-4ac$, les racines de $az^2+bz+c$ sont $\frac{-b\pm\delta}{2a}$.`, r`$z^3-8=(z-2)(z^2+2z+4)$ et les racines de $z^2+2z+4$ sont $-1\pm i\sqrt3$.`, r`$z^4+4=(z+1-i)(z+1+i)(z-1-i)(z-1+i)$.`, r`Tout polynôme de degré $3$ à coefficients complexes admet trois racines réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p11-s3": [
    { title: r`Discriminant de $z^2-3z+2$`, prompt: r`Quel est le discriminant de l'équation $z^2-3z+2=0$ ?`, type: "qcm", options: [r`$-1$`, r`$9$`, r`$1$`, r`$17$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus grande racine de $z^2-5z+6=0$`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-5z+6=0$ et donner sa plus grande racine réelle.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Racines conjuguées lorsque $\Delta<0$`, prompt: r`Vrai ou faux : si $\Delta<0$ pour une équation du second degré à coefficients réels, ses deux solutions dans $\mathbb{C}$ sont conjuguées. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Résolution de $z^2+1=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+1=0$ ?`, type: "qcm", options: [r`$1$ et $-1$`, r`$i$ et $-i$`, r`$0$`, r`$i$ uniquement`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des racines de $z^2-4z+1=0$`, prompt: r`Sans résoudre, calculer la somme des racines de l'équation $z^2-4z+1=0$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Discriminant de $z^2+2z+5$`, prompt: r`Quel est le discriminant de l'équation $z^2+2z+5=0$ ?`, type: "qcm", options: [r`$-16$`, r`$16$`, r`$-4$`, r`$24$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Produit des racines de $2z^2-3z+1=0$`, prompt: r`Sans résoudre, calculer le produit des racines de l'équation $2z^2-3z+1=0$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Racines de $z^2-2z+2=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-2z+2=0$ ?`, type: "qcm", options: [r`$-1\pm i$`, r`$\pm i$`, r`$1\pm i$`, r`$2\pm i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Équations à racines non réelles`, prompt: r`Parmi les équations suivantes, lesquelles possèdent deux solutions non réelles conjuguées dans $\mathbb{C}$ ?`, type: "multi", options: [r`$z^2+1=0$`, r`$z^2-2z+2=0$`, r`$z^2-4=0$`, r`$z^2+2z+5=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Racine double de $z^2-6z+9=0$`, prompt: r`Quelle est la racine double de l'équation $z^2-6z+9=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Somme des carrés des racines de $z^2-2z+4=0$`, prompt: r`Soit $z_1$ et $z_2$ les racines dans $\mathbb{C}$ de $z^2-2z+4=0$. Calculer $z_1^2+z_2^2$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Résolution de $z^2-2z+4=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-2z+4=0$ ?`, type: "qcm", options: [r`$-1\pm i\sqrt3$`, r`$1\pm i\sqrt3$`, r`$2\pm i\sqrt3$`, r`$1\pm2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés quand $\Delta<0$`, prompt: r`Soit $az^2+bz+c=0$ une équation du second degré à coefficients réels, avec $a\ne0$ et $\Delta<0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle possède deux racines conjuguées non réelles.`, r`La somme des racines vaut $-\dfrac{b}{a}$.`, r`Le produit des racines vaut $\dfrac{c}{a}$.`, r`Ses deux racines sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Module au carré des racines de $z^2-4z+5=0$`, prompt: r`Pour l'équation $z^2-4z+5=0$, calculer le module au carré de chacune de ses racines dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Reconnaître une racine double`, prompt: r`Parmi les équations suivantes, laquelle possède une racine double dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$z^2-4=0$`, r`$z^2+4=0$`, r`$z^2-2z+4=0$`, r`$z^2-4z+4=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Module des racines de $z^2-2z+4=0$`, prompt: r`Pour l'équation $z^2-2z+4=0$, calculer le module de chacune de ses racines dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Factorisation de $z^2-2z+2$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^2-2z+2$ ?`, type: "qcm", options: [r`$(z+1-i)(z+1+i)$`, r`$(z-i)(z+i)$`, r`$(z-1-i)(z-1+i)$`, r`$(z-1-i)^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Somme des cubes des racines de $z^2-2z+4=0$`, prompt: r`Soit $z_1$ et $z_2$ les racines dans $\mathbb{C}$ de $z^2-2z+4=0$. Calculer $z_1^3+z_2^3$.`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 5 },
    { title: r`Bilan sur le second degré réel`, prompt: r`Parmi les affirmations suivantes sur $az^2+bz+c=0$ avec $a,b,c\in\mathbb{R}$ et $a\ne0$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\Delta>0$, l'équation possède deux racines réelles distinctes.`, r`Si $\Delta=0$, l'équation possède une racine double égale à $-\dfrac{b}{2a}$.`, r`Si $\Delta<0$, l'équation possède deux racines conjuguées non réelles.`, r`Pour tout $\Delta$, la somme des racines vaut $\dfrac{b}{a}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des racines de $2z^2+3z-5=0$`, prompt: r`Quelle est la somme des racines de l'équation $2z^2+3z-5=0$ ?`, type: "qcm", options: [r`$\dfrac32$`, r`$\dfrac52$`, r`$-\dfrac52$`, r`$-\dfrac32$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p11-s4": [
    { title: r`Racines carrées de $-4$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=-4$ ?`, type: "qcm", options: [r`$\pm2$`, r`$\pm2i$`, r`$2i$ uniquement`, r`$\pm4i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle d'une racine de $3+4i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=3+4i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Nombre de racines carrées`, prompt: r`Vrai ou faux : tout nombre complexe non nul $\alpha$ admet exactement deux racines carrées dans $\mathbb{C}$, opposées l'une de l'autre. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Formule pour $x^2$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=a+ib$ non nul. Quelle est l'expression de $x^2$ ?`, type: "qcm", options: [r`$\dfrac{\lvert\alpha\rvert-a}{2}$`, r`$\lvert\alpha\rvert+a$`, r`$\dfrac{\lvert\alpha\rvert+a}{2}$`, r`$\dfrac{\lvert\alpha\rvert}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Partie imaginaire d'une racine de $8+6i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=8+6i$ avec $x>0$. Calculer $y$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Racines carrées de $5-12i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=5-12i$ ?`, type: "qcm", options: [r`$\pm(3+2i)$`, r`$\pm(3-2i)$`, r`$\pm(2-3i)$`, r`$\pm(2+3i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie imaginaire d'une racine de $-3+4i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=-3+4i$ avec $y>0$. Calculer $y$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Racines carrées de $-5+12i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=-5+12i$ ?`, type: "qcm", options: [r`$\pm(3+2i)$`, r`$\pm(3-2i)$`, r`$\pm(2+3i)$`, r`$\pm(2-3i)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés des racines carrées`, prompt: r`Parmi les affirmations suivantes sur les racines carrées d'un complexe non nul $\alpha$, lesquelles sont vraies ?`, type: "multi", options: [r`Les deux racines carrées de $\alpha$ sont opposées.`, r`Si $z$ est racine carrée de $\alpha$, alors $-z$ l'est aussi.`, r`Si $\alpha<0$, ses racines carrées sont $\pm i\sqrt{-\alpha}$.`, r`Si $\alpha>0$, ses racines carrées sont $\pm i\sqrt{\alpha}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Partie réelle d'une racine de $7+24i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=7+24i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Partie réelle d'une racine de $-7+24i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=-7+24i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Reconnaître une racine carrée de $15+8i$`, prompt: r`Lequel des nombres suivants est une racine carrée de $\alpha=15+8i$ ?`, type: "qcm", options: [r`$4-i$`, r`$1+4i$`, r`$4+i$`, r`$3+2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Formules des parties réelle et imaginaire`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=a+ib$ non nul. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$x^2=\dfrac{\lvert\alpha\rvert+a}{2}$`, r`$y^2=\dfrac{\lvert\alpha\rvert-a}{2}$`, r`Le signe de $xy$ est celui de $b$.`, r`Le signe de $xy$ est celui de $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Partie réelle d'une racine de $-15+8i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=-15+8i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Repérer une affirmation fausse`, prompt: r`Parmi les affirmations suivantes sur les racines carrées d'un nombre complexe non nul $\alpha$, laquelle est fausse ?`, type: "qcm", options: [r`Les deux racines carrées de $\alpha$ ont une somme nulle.`, r`Si $\alpha>0$, ses racines carrées sont $\pm\sqrt{\alpha}$.`, r`Si $\alpha<0$, ses racines carrées sont $\pm i\sqrt{-\alpha}$.`, r`Pour tout $\alpha$ non réel, ses deux racines carrées sont conjuguées.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Partie réelle d'une racine de $9-40i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=9-40i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Choix d'une racine lorsque $b>0$`, prompt: r`Soit $\alpha=a+ib$ non nul avec $b>0$, et $z=x+iy$ une de ses racines carrées. Comment reconnaître la racine dont les parties réelle et imaginaire sont de même signe ?`, type: "qcm", options: [r`Elle vérifie $xy>0$.`, r`Elle vérifie $xy<0$.`, r`Elle vérifie $x>0$ uniquement.`, r`Elle vérifie $y<0$ uniquement.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Partie imaginaire d'une racine de $3-4i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=3-4i$ avec $x>0$. Calculer $y$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Relations entre $x$, $y$ et $\alpha$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=a+ib$ non nul. Quelles égalités sont vraies ?`, type: "multi", options: [r`$x^2+y^2=\lvert\alpha\rvert$`, r`$x^2-y^2=a$`, r`$2xy=b$`, r`$x^2+y^2=a$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Racines carrées de $-8+6i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=-8+6i$ ?`, type: "qcm", options: [r`$\pm(3+i)$`, r`$\pm(3-i)$`, r`$\pm(1-3i)$`, r`$\pm(1+3i)$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p11-s5": [
    { title: r`Somme des racines de $z^2-(3+2i)z+(1-i)=0$`, prompt: r`Sans résoudre, calculer la somme des racines dans $\mathbb{C}$ de l'équation $z^2-(3+2i)z+(1-i)=0$.`, type: "qcm", options: [r`$-3-2i$`, r`$3+2i$`, r`$2+3i$`, r`$3-2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie imaginaire du produit des racines`, prompt: r`Pour l'équation $2z^2+(1-i)z+3i=0$, calculer la partie imaginaire du produit de ses deux racines dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Racine double lorsque $\Delta=0$`, prompt: r`Vrai ou faux : pour $az^2+bz+c=0$ avec $a\ne0$, si $\Delta=b^2-4ac=0$, alors l'équation possède une racine double égale à $-\dfrac{b}{2a}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Racine double de $z^2-2iz-1=0$`, prompt: r`Quelle est la racine double dans $\mathbb{C}$ de l'équation $z^2-2iz-1=0$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Racine réelle de $z^2-(1+i)z+i=0$`, prompt: r`Donner la racine réelle de l'équation $z^2-(1+i)z+i=0$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Discriminant de $z^2-iz+2=0$`, prompt: r`Quel est le discriminant dans $\mathbb{C}$ de l'équation $z^2-iz+2=0$ ?`, type: "qcm", options: [r`$-9$`, r`$9$`, r`$-7$`, r`$7$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Partie imaginaire du produit des racines`, prompt: r`Pour l'équation $(1+i)z^2-2z+(3-i)=0$, calculer la partie imaginaire du produit de ses deux racines dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Racines de $z^2-(2+i)z+2i=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-(2+i)z+2i=0$ ?`, type: "qcm", options: [r`$2$ et $-i$`, r`$-2$ et $i$`, r`$2$ et $i$`, r`$1$ et $2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Relations de Viète à coefficients complexes`, prompt: r`Pour $az^2+bz+c=0$ avec $a,b,c\in\mathbb{C}$ et $a\ne0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des racines vaut $-\dfrac{b}{a}$.`, r`Le produit des racines vaut $\dfrac{c}{a}$.`, r`On peut factoriser $az^2+bz+c=a(z-z_1)(z-z_2)$.`, r`Si $\Delta=0$, les deux racines sont distinctes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Module de la racine non réelle de $z^2-(2+i)z+2i=0$`, prompt: r`L'équation $z^2-(2+i)z+2i=0$ a pour racines $2$ et $i$. Calculer le module de la racine non réelle.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Racine de partie réelle $2$ dans $z^2-3z+3+i=0$`, prompt: r`L'équation $z^2-3z+3+i=0$ a pour racines $1+i$ et $2-i$. Donner la partie imaginaire de la racine dont la partie réelle vaut $2$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Résolution de $z^2-z+1+i=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-z+1+i=0$ ?`, type: "qcm", options: [r`$1+i$ et $-i$`, r`$1-i$ et $i$`, r`$1-i$ et $-i$`, r`$1+i$ et $i$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Racines carrées de $-3-4i$`, prompt: r`Parmi les nombres suivants, lesquels vérifient $\delta^2=-3-4i$ ?`, type: "multi", options: [r`$1-2i$`, r`$-1+2i$`, r`$1+2i$`, r`$-1-2i$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Somme des modules au carré`, prompt: r`L'équation $z^2-z+1+i=0$ a pour racines $1-i$ et $i$. Calculer la somme des carrés de leurs modules.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Factorisation de $z^2-(2+i)z+2i$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^2-(2+i)z+2i$ ?`, type: "qcm", options: [r`$(z+2)(z-i)$`, r`$(z-2)(z+i)$`, r`$(z-2i)(z-1)$`, r`$(z-2)(z-i)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Écart entre les racines de $z^2-(3+i)z+2+2i=0$`, prompt: r`L'équation $z^2-(3+i)z+2+2i=0$ a pour racines $2$ et $1+i$. Calculer $\lvert z_1-z_2\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Racine carrée du discriminant $-2i$`, prompt: r`Le discriminant de l'équation $z^2-(3+i)z+2+2i=0$ vaut $\Delta=-2i$. Lequel des nombres suivants vérifie $\delta^2=\Delta$ ?`, type: "qcm", options: [r`$1+i$`, r`$1-i$`, r`$-1-i$`, r`$2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Racine de partie réelle $1$ dans $z^2-(1+3i)z-2+2i=0$`, prompt: r`L'équation $z^2-(1+3i)z+(-2+2i)=0$ a pour racines $1+i$ et $2i$. Donner la partie imaginaire de la racine dont la partie réelle vaut $1$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Équation $z^2-(2+i)z+2i=0$`, prompt: r`Parmi les affirmations suivantes sur l'équation $z^2-(2+i)z+2i=0$, lesquelles sont vraies ?`, type: "multi", options: [r`Son discriminant vaut $3-4i$.`, r`Ses racines sont $2$ et $i$.`, r`Elle se factorise en $(z-2)(z-i)$.`, r`Le produit de ses racines vaut $2+i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Formule des racines à coefficients complexes`, prompt: r`Soit $az^2+bz+c=0$ avec $a,b,c\in\mathbb{C}$, $a\ne0$, et $\Delta=b^2-4ac$. Si $\delta$ est une racine carrée de $\Delta$, quelles sont les solutions ?`, type: "qcm", options: [r`$\dfrac{b\pm\delta}{2a}$`, r`$\dfrac{-b\pm\delta}{a}$`, r`$\dfrac{-b\pm\delta^2}{2a}$`, r`$\dfrac{-b\pm\delta}{2a}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "exp-complexes-algebrique-p6-s0": [
    r`**Étape 1 — Identifier les coefficients.**
L'équation $az^2+bz+c=0$ est un trinôme du second degré avec $a\neq0$ et $a,b,c$ réels. Son discriminant est défini par $\Delta=b^2-4ac$.

**Étape 2 — Retenir la formule.**
Le terme $b^2$ est le carré du coefficient de $z$ et $4ac$ est le produit de $4$ par les coefficients de $z^2$ et du terme constant. On retranche ce produit.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A additionne au lieu de retrancher, la proposition C change le signe de $b^2$ et la proposition D est l'opposé du discriminant.

> **Conclusion.** La bonne réponse est la proposition B : « $b^2-4ac$ ».`,
    r`**Étape 1 — Identifier $a$, $b$ et $c$.**
Pour $z^2-3z+2=0$, on a $a=1$, $b=-3$ et $c=2$.

**Étape 2 — Appliquer la formule.**
On obtient
$$\Delta=b^2-4ac=(-3)^2-4\times1\times2=9-8=1.$$

**Étape 3 — Conclure.**
Le discriminant vaut $1$, qui est strictement positif : l'équation admet donc deux solutions réelles distinctes, à savoir $\frac{3-1}{2}=1$ et $\frac{3+1}{2}=2$. On peut vérifier que $(z-1)(z-2)=z^2-3z+2$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Lorsque $a,b,c$ sont réels, $a\neq0$ et $\Delta<0$, l'équation $az^2+bz+c=0$ admet deux solutions complexes conjuguées non réelles :
$$z_1=\frac{-b-i\sqrt{-\Delta}}{2a},\qquad z_2=\frac{-b+i\sqrt{-\Delta}}{2a}.$$

**Étape 2 — Réfuter l'affirmation.**
Ces solutions existent dans $\mathbb{C}$ car $-\Delta>0$ permet de calculer $\sqrt{-\Delta}$, puis on multiplie par $i$. Par exemple, $z^2+1=0$ a pour solutions $i$ et $-i$.

**Étape 3 — Conclure.**
Une équation de ce type admet donc des solutions dans $\mathbb{C}$, contrairement à ce qu'affirme l'énoncé. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2z^2+5z-3=0$, on a $a=2$, $b=5$ et $c=-3$.

**Étape 2 — Calculer le discriminant.**
On a
$$\Delta=b^2-4ac=5^2-4\times2\times(-3)=25+24=49.$$
Le signe moins de $c$ transforme le produit en addition.

**Étape 3 — Conclure.**
Le discriminant vaut $49$. On peut vérifier que $\sqrt{49}=7$ et que les racines sont $\frac{-5\pm7}{4}$, soit $\frac12$ et $-3$.

> **Conclusion.** La valeur cherchée est $\boxed{49}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+4=0$, on a $a=1$, $b=0$ et $c=4$, donc
$$\Delta=0^2-4\times1\times4=-16.$$
La proposition A est vraie.

**Étape 2 — Résoudre l'équation.**
Comme $\Delta<0$, les solutions sont
$$z=\frac{0\pm i\sqrt{16}}{2}=\pm2i.$$
La proposition B est vraie. Les nombres $2i$ et $-2i$ sont conjugués et non réels : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'équation admet bien deux solutions dans $\mathbb{C}$, donc la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le discriminant vaut $-16$. », la proposition B : « Les solutions sont $2i$ et $-2i$. » et la proposition C : « Les solutions sont des nombres complexes conjugués non réels. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+2z+5=0$, on a $a=1$, $b=2$ et $c=5$, donc
$$\Delta=2^2-4\times1\times5=4-20=-16<0.$$

**Étape 2 — Appliquer la formule des solutions.**
Comme $\Delta<0$,
$$z=\frac{-2\pm i\sqrt{16}}{2}=\frac{-2\pm4i}{2}=-1\pm2i.$$
Les solutions sont donc $-1-2i$ et $-1+2i$.

**Étape 3 — Choisir la proposition.**
La solution proposée en C est $-1\pm2i$. La proposition A a une partie réelle fausse, la proposition B oublie la division par $2$ et la proposition D ne divise ni $-2$ ni $4$ par $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $-1\pm2i$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2z^2+3z+4=0$, on a $a=2$, $b=3$, $c=4$, donc
$$\Delta=3^2-4\times2\times4=9-32=-23<0.$$

**Étape 2 — Écrire les solutions.**
On a alors
$$z=\frac{-3\pm i\sqrt{23}}{2\times2}=\frac{-3\pm i\sqrt{23}}{4}.$$
Les deux solutions sont $\frac{-3-i\sqrt{23}}{4}$ et $\frac{-3+i\sqrt{23}}{4}$.

**Étape 3 — Lire la partie réelle.**
Dans les deux cas, la partie réelle vaut $-\frac34=-0{,}75$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}75}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+4z+8=0$, on a $a=1$, $b=4$ et $c=8$, donc
$$\Delta=4^2-4\times1\times8=16-32=-16<0.$$

**Étape 2 — Déterminer les solutions.**
Comme le discriminant est strictement négatif et les coefficients sont réels,
$$z=\frac{-4\pm i\sqrt{16}}{2}=\frac{-4\pm4i}{2}=-2\pm2i.$$
Les deux solutions sont $-2-2i$ et $-2+2i$.

**Étape 3 — Conclure.**
Elles sont conjuguées l'une de l'autre et ne sont pas réelles. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-6z+10=0$, on a $a=1$, $b=-6$, $c=10$, donc
$$\Delta=(-6)^2-4\times1\times10=36-40=-4<0.$$

**Étape 2 — Résoudre l'équation.**
On obtient
$$z=\frac{6\pm i\sqrt4}{2}=\frac{6\pm2i}{2}=3\pm i.$$
Les solutions sont $3-i$ et $3+i$.

**Étape 3 — Lire la partie imaginaire.**
La solution dont la partie imaginaire est positive est $3+i$, de partie imaginaire $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2z+3=0$, on a $\Delta=(-2)^2-4\times1\times3=4-12=-8$. La proposition A est vraie.

**Étape 2 — Résoudre.**
Comme $\Delta<0$,
$$z=\frac{2\pm i\sqrt8}{2}=\frac{2\pm2i\sqrt2}{2}=1\pm i\sqrt2.$$
La proposition B est vraie. Ces deux nombres sont conjugués : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Les solutions ont une partie imaginaire non nulle, donc elles ne sont pas réelles : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta=-8$ », la proposition B : « Les solutions sont $1-i\sqrt2$ et $1+i\sqrt2$. » et la proposition C : « Les solutions sont conjuguées. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $3z^2+2z+1=0$, on a $a=3$, $b=2$, $c=1$, donc
$$\Delta=2^2-4\times3\times1=4-12=-8<0.$$

**Étape 2 — Appliquer la formule.**
Ainsi
$$z=\frac{-2\pm i\sqrt8}{2\times3}=\frac{-2\pm2i\sqrt2}{6}=\frac{-1\pm i\sqrt2}{3}.$$
Les solutions sont $\frac{-1-i\sqrt2}{3}$ et $\frac{-1+i\sqrt2}{3}$.

**Étape 3 — Choisir la proposition.**
La proposition A donne exactement $\frac{-1\pm i\sqrt2}{3}$. La proposition B a un signe faux sur la partie réelle, la proposition C oublie de simplifier le facteur $2$ et la proposition D a un numérateur faux.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{-1\pm i\sqrt2}{3}$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $4z^2-4z+5=0$, on a $a=4$, $b=-4$, $c=5$, donc
$$\Delta=(-4)^2-4\times4\times5=16-80=-64<0.$$

**Étape 2 — Résoudre.**
On obtient
$$z=\frac{4\pm i\sqrt{64}}{2\times4}=\frac{4\pm8i}{8}=\frac12\pm i.$$
Les solutions sont $\frac12-i$ et $\frac12+i$.

**Étape 3 — Calculer le module au carré.**
Pour $z=\frac12+i$, on a
$$\lvert z\rvert^2=\left(\frac12\right)^2+1^2=\frac14+1=\frac54=1{,}25.$$
Le calcul donne le même résultat pour la solution conjuguée.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}25}$.`,
    r`**Étape 1 — Utiliser la forme canonique.**
Lorsque $\Delta=0$, le trinôme s'écrit
$$az^2+bz+c=a\left(z+\frac{b}{2a}\right)^2.$$
Comme $a\neq0$, l'équation équivaut à $\left(z+\frac{b}{2a}\right)^2=0$.

**Étape 2 — Résoudre.**
Le seul nombre complexe dont le carré est nul est $0$, donc
$$z+\frac{b}{2a}=0,\qquad z=-\frac{b}{2a}.$$
Cette solution est réelle car $a$ et $b$ sont réels.

**Étape 3 — Conclure.**
L'équation admet bien une solution réelle double égale à $-\frac{b}{2a}$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2z^2+6z+5=0$, on a $a=2$, $b=6$, $c=5$, donc
$$\Delta=6^2-4\times2\times5=36-40=-4<0.$$

  **Étape 2 — Résoudre.**
  On a
  $$z=\frac{-6\pm i\sqrt4}{2\times2}=\frac{-6\pm2i}{4}=-\frac32\pm\frac12 i.$$

  **Étape 3 — Calculer le module au carré.**
  Pour $z=-\frac32+\frac12 i$,
  $$\lvert z\rvert^2=\left(-\frac32\right)^2+\left(\frac12\right)^2=\frac94+\frac14=\frac{10}{4}=2{,}5.$$
  La solution conjuguée donne le même module au carré.

  > **Conclusion.** La valeur cherchée est $\boxed{2{,}5}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2z^2+2z+3=0$, on a $a=2$, $b=2$, $c=3$, donc
$$\Delta=2^2-4\times2\times3=4-24=-20.$$
La proposition A est vraie.

**Étape 2 — Résoudre.**
Comme $\Delta<0$,
$$z=\frac{-2\pm i\sqrt{20}}{4}=\frac{-2\pm2i\sqrt5}{4}=\frac{-1\pm i\sqrt5}{2}.$$
La proposition B est vraie. Chaque solution a pour partie réelle $-\frac12$, donc la somme des deux parties réelles vaut $-1$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La partie imaginaire n'est pas nulle, donc les solutions ne sont pas réelles : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta=-20$ », la proposition B : « Les solutions sont $\frac{-1+i\sqrt5}{2}$ et $\frac{-1-i\sqrt5}{2}$. » et la proposition C : « La somme des parties réelles des deux solutions vaut $-1$. ».`,
    r`**Étape 1 — Écrire la condition de racine double.**
Pour $z^2+mz+4=0$, on a $a=1$, $b=m$, $c=4$, donc
$$\Delta=m^2-4\times1\times4=m^2-16.$$
Une racine double apparaît si et seulement si $\Delta=0$, soit $m^2=16$. Les solutions sont $m=4$ et $m=-4$.

**Étape 2 — Tenir compte de la condition.**
L'énoncé impose $m>0$, donc la seule valeur convenable est $m=4$. Pour $m=4$, l'équation est $z^2+4z+4=0$, soit $(z+2)^2=0$, de racine double $-2$.

**Étape 3 — Choisir la proposition.**
La valeur $4$ correspond à la proposition D. Les propositions A, B et C ne donnent pas un discriminant nul.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Écrire le discriminant.**
Pour $(m+1)z^2+2z+1=0$, il faut d'abord $m+1\neq0$. Le discriminant vaut
$$\Delta=2^2-4(m+1)\times1=4-4m-4=-4m.$$

**Étape 2 — Imposer la racine double.**
Il y a une racine double si et seulement si $\Delta=0$, donc $-4m=0$, soit $m=0$. Cette valeur vérifie bien $m+1=1\neq0$.

**Étape 3 — Vérifier.**
Pour $m=0$, l'équation devient $z^2+2z+1=0$, c'est-à-dire $(z+1)^2=0$, de racine double $-1$. La valeur trouvée est donc $m=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 —Utiliser l'hypothèse $\Delta<0$.**
On suppose $a,b,c$ réels, $a\neq0$ et
$$b^2-4ac<0.$$
Cette inégalité équivaut à $b^2<4ac$.

**Étape 2 — En déduire le signe de $ac$.**
Comme $b^2\ge0$, on a $4ac>b^2\ge0$, donc $4ac>0$ et en divisant par $4>0$, $ac>0$. Ainsi $a$ et $c$ sont de même signe.

**Étape 3 — Conclure.**
L'inégalité $ac>0$ est donc bien une conséquence de $\Delta<0$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $-3z^2+6z-7=0$, on a $a=-3$, $b=6$, $c=-7$, donc
$$\Delta=6^2-4\times(-3)\times(-7)=36-84=-48.$$
La proposition A est vraie.

**Étape 2 — Résoudre.**
Comme $\Delta<0$,
$$z=\frac{-6\pm i\sqrt{48}}{2\times(-3)}=\frac{-6\pm4i\sqrt3}{-6}=1\mp\frac{2i\sqrt3}{3}.$$
L'ensemble des deux solutions est donc
$$\left\{1-\frac{2i\sqrt3}{3}\,;\,1+\frac{2i\sqrt3}{3}\right\}.$$
La proposition B est vraie et ces solutions sont conjuguées : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La partie réelle de chaque solution vaut $1$, et non $-1$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta=-48$ », la proposition B : « Les solutions sont $1+\frac{2i\sqrt3}{3}$ et $1-\frac{2i\sqrt3}{3}$. » et la proposition C : « Les solutions sont conjuguées. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2z+10=0$, on a $a=1$, $b=-2$, $c=10$, donc
$$\Delta=(-2)^2-4\times1\times10=4-40=-36<0.$$

**Étape 2 — Résoudre.**
On obtient
$$z=\frac{2\pm i\sqrt{36}}{2}=\frac{2\pm6i}{2}=1\pm3i.$$
Les solutions sont $z_1=1-3i$ et $z_2=1+3i$.

**Étape 3 — Calculer la somme des modules au carré.**
On a
$$\lvert z_1\rvert^2=1^2+(-3)^2=10,\qquad \lvert z_2\rvert^2=1^2+3^2=10.$$
Leur somme vaut donc $10+10=20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
  ],
  "exp-complexes-algebrique-p6-s1": [
    r`**Étape 1 — Écrire la factorisation.**
Lorsque $z_1$ et $z_2$ sont les racines de $az^2+bz+c=0$, le trinôme se factorise sous la forme
$$az^2+bz+c=a(z-z_1)(z-z_2).$$

**Étape 2 — Développer et identifier.**
En développant,
$$a(z-z_1)(z-z_2)=az^2-a(z_1+z_2)z+az_1z_2.$$
En identifiant les coefficients avec $az^2+bz+c$, on obtient
$$-a(z_1+z_2)=b\qquad\text{et}\qquad az_1z_2=c.$$

**Étape 3 — Choisir la proposition.**
Comme $a\neq0$, on en déduit $z_1+z_2=-\frac{b}{a}$ et $z_1z_2=\frac{c}{a}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $z_1+z_2=-\frac{b}{a}$ et $z_1z_2=\frac{c}{a}$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2z^2-5z+3=0$, on a $a=2$, $b=-5$ et $c=3$.

**Étape 2 — Appliquer la formule de la somme.**
La somme des racines vaut
$$z_1+z_2=-\frac{b}{a}=-\frac{-5}{2}=\frac52=2{,}5.$$

**Étape 3 — Vérifier.**
Les racines sont $1$ et $\frac32$ : leur somme vaut bien $1+\frac32=\frac52$. Le résultat est cohérent. On peut aussi vérifier le produit : $1\times\frac32=\frac32=\frac{c}{a}$.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}5}$.`,
    r`**Étape 1 — Développer la factorisation.**
Si $z_1$ et $z_2$ sont les racines de $az^2+bz+c=0$, alors
$$az^2+bz+c=a(z-z_1)(z-z_2)=az^2-a(z_1+z_2)z+az_1z_2.$$

**Étape 2 — Identifier le terme constant.**
En comparant les termes constants, on obtient $c=az_1z_2$.

**Étape 3 — Diviser par $a$.**
Comme $a\neq0$, on obtient $z_1z_2=\frac{c}{a}$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $z^2+4z-21=0$, on a $a=1$, $b=4$ et $c=-21$.

**Étape 2 — Appliquer la formule du produit.**
Le produit des racines vaut
$$z_1z_2=\frac{c}{a}=\frac{-21}{1}=-21.$$

**Étape 3 — Vérifier.**
Les racines sont $3$ et $-7$, car $(z-3)(z+7)=z^2+4z-21$, et $3\times(-7)=-21$. On vérifie aussi la somme : $3+(-7)=-4=-\frac{b}{a}$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{-21}$.`,
    r`**Étape 1 — Calculer la somme et le produit.**
Pour $2z^2+3z-5=0$, on a $a=2$, $b=3$, $c=-5$, donc
$$z_1+z_2=-\frac{3}{2},\qquad z_1z_2=\frac{-5}{2}=-\frac52.$$
Les propositions A et B sont vraies.

**Étape 2 — Vérifier la factorisation.**
Pour toute équation du second degré de racines $z_1,z_2$ et de coefficient dominant $a=2$, on a $2z^2+3z-5=2(z-z_1)(z-z_2)$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La somme vaut $-\frac32$, et non $\frac32$ : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme des racines vaut $-\frac32$. », la proposition B : « Le produit des racines vaut $-\frac52$. » et la proposition C : « La factorisation est $2(z-z_1)(z-z_2)$. ».`,
    r`**Étape 1 — Construire l'équation.**
Si $z_1+z_2=3$ et $z_1z_2=2$, alors $z_1$ et $z_2$ sont les racines de
$$z^2-3z+2=0.$$

**Étape 2 — Résoudre.**
Le discriminant vaut $\Delta=(-3)^2-4\times1\times2=9-8=1$, donc
$$z=\frac{3\pm1}{2}.$$
On obtient $z=1$ ou $z=2$. Les nombres cherchés sont donc $1$ et $2$.

**Étape 3 — Choisir la proposition.**
L'ensemble $\{1\,;\,2\}$ correspond à la proposition B. Les autres ensembles ont une somme ou un produit différents de $3$ et $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1\,;\,2\}$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2z^2+5z+6=0$, on a $a=2$, $b=5$ et $c=6$.

**Étape 2 — Appliquer la formule du produit.**
Le produit des racines vaut
$$z_1z_2=\frac{c}{a}=\frac{6}{2}=3.$$

**Étape 3 — Vérifier.**
Le discriminant est $\Delta=25-48=-23<0$ : les racines sont complexes conjuguées, de somme $-\frac52$ et de produit $3$. Le résultat $3$ est bien réel et positif.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer le second membre.**
On développe
$$a(z-z_1)(z-z_2)=a\big(z^2-(z_1+z_2)z+z_1z_2\big).$$

**Étape 2 — Utiliser somme et produit.**
Or $z_1+z_2=-\frac{b}{a}$ et $z_1z_2=\frac{c}{a}$. En remplaçant,
$$a(z-z_1)(z-z_2)=a\left(z^2+\frac{b}{a}z+\frac{c}{a}\right)=az^2+bz+c.$$

**Étape 3 — Conclure.**
L'égalité est vraie pour tout $z\in\mathbb{C}$, y compris lorsque les racines sont complexes conjuguées. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la somme des racines.**
Pour $z^2-8z+15=0$, la somme des racines vaut
$$z_1+z_2=-\frac{-8}{1}=8.$$

**Étape 2 — Calculer l'autre racine.**
L'une des racines est $3$, donc l'autre vaut
$$z_2=8-3=5.$$

**Étape 3 — Vérifier.**
Le produit vaut $3\times5=15=\frac{c}{a}$. On peut aussi vérifier la somme : $3+5=8=-\frac{b}{a}$. L'autre racine est bien $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer somme et produit.**
Pour $z^2-2z+5=0$, on a $z_1+z_2=-\frac{-2}{1}=2$ et $z_1z_2=\frac51=5$. Les propositions A et B sont vraies.

**Étape 2 — Déterminer les racines.**
Le discriminant vaut $\Delta=4-20=-16<0$, donc
$$z=\frac{2\pm i\sqrt{16}}{2}=1\pm2i.$$
Les deux racines sont $1-2i$ et $1+2i$ : elles sont conjuguées, donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La somme vaut $2$, et non $-2$ : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme des racines vaut $2$. », la proposition B : « Le produit des racines vaut $5$. » et la proposition C : « Les racines sont conjuguées. ».`,
    r`**Étape 1 — Calculer somme et produit.**
Si les racines sont $z_1=2+i$ et $z_2=2-i$, alors
$$z_1+z_2=4,\qquad z_1z_2=(2+i)(2-i)=4+1=5.$$

**Étape 2 — Construire l'équation.**
Avec un coefficient dominant égal à $1$, l'équation est
$$z^2-(z_1+z_2)z+z_1z_2=0,$$
soit
$$z^2-4z+5=0.$$

**Étape 3 — Choisir la proposition.**
La proposition C correspond à $z^2-4z+5=0$. La proposition A a un signe faux sur $b$, la proposition B a un terme constant faux et la proposition D a deux signes faux.

> **Conclusion.** La bonne réponse est la proposition C : « $z^2-4z+5=0$ ».`,
    r`**Étape 1 — Identifier l'autre racine.**
L'équation $z^2-6z+m=0$ est à coefficients réels. Comme $3+2i$ est une racine non réelle, l'autre racine est son conjuguée $3-2i$.

**Étape 2 — Utiliser le produit des racines.**
Le produit des racines vaut
$$z_1z_2=(3+2i)(3-2i)=3^2+2^2=9+4=13.$$

**Étape 3 — Identifier $m$.**
Or $z_1z_2=\frac{c}{a}=\frac{m}{1}=m$. Donc $m=13$. On vérifie que la somme vaut $6$, ce qui correspond bien à $-\frac{b}{a}=6$.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Factoriser par $z$.**
Si $c=0$, l'équation $az^2+bz+c=0$ devient
$$az^2+bz=0.$$
On peut factoriser par $z$ :
$$z(az+b)=0.$$

**Étape 2 — Résoudre.**
Un produit de nombres complexes est nul si et seulement si l'un de ses facteurs est nul. Donc $z=0$ ou $az+b=0$.

**Étape 3 — Conclure.**
En particulier, $z=0$ est toujours solution lorsque $c=0$. Il ne faut jamais diviser l'équation par $z$, car on perdrait cette solution. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser le produit des racines.**
Pour $2z^2+bz-8=0$, le produit des racines vaut
$$z_1z_2=\frac{c}{a}=\frac{-8}{2}=-4.$$

**Étape 2 — Trouver l'autre racine.**
L'une des racines est $z_1=2$, donc
$$2z_2=-4,\qquad z_2=-2.$$

**Étape 3 — Utiliser la somme.**
La somme vaut $z_1+z_2=2+(-2)=0$. Or elle vaut aussi $-\frac{b}{a}=-\frac{b}{2}$. Ainsi $-\frac{b}{2}=0$, donc $b=0$. L'équation est $2z^2-8=0$, de racines $2$ et $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer somme et produit.**
Pour $3z^2+6z+12=0$, on a
$$z_1+z_2=-\frac{6}{3}=-2,\qquad z_1z_2=\frac{12}{3}=4.$$
Les propositions A et B sont vraies.

**Étape 2 — Déterminer les racines.**
Le discriminant vaut $\Delta=6^2-4\times3\times12=36-144=-108<0$. Donc
$$z=\frac{-6\pm i\sqrt{108}}{6}=\frac{-6\pm6i\sqrt3}{6}=-1\pm i\sqrt3.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Les racines ont une partie imaginaire non nulle, donc elles ne sont pas réelles : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme des racines vaut $-2$. », la proposition B : « Le produit des racines vaut $4$. » et la proposition C : « Les racines sont $-1-i\sqrt3$ et $-1+i\sqrt3$. ».`,
    r`**Étape 1 — Écrire la condition sur le produit.**
Pour $2z^2+4z+m=0$, le produit des racines vaut
$$z_1z_2=\frac{c}{a}=\frac{m}{2}.$$

**Étape 2 — Imposer la valeur du produit.**
On veut $z_1z_2=3$, donc
$$\frac{m}{2}=3,\qquad m=6.$$

  **Étape 3 — Vérifier.**
  Pour $m=6$, l'équation est $2z^2+4z+6=0$, soit $z^2+2z+3=0$. Son discriminant vaut $4-12=-8<0$ : elle admet bien deux racines complexes conjuguées, de produit $\frac62=3$. La proposition D est correcte.

  > **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Calculer somme et produit.**
Pour $z^2-6z+10=0$, on a
$$z_1+z_2=6,\qquad z_1z_2=10.$$

**Étape 2 — Exprimer la somme des carrés.**
On utilise l'identité
$$z_1^2+z_2^2=(z_1+z_2)^2-2z_1z_2.$$

**Étape 3 — Calculer.**
On obtient
$$z_1^2+z_2^2=6^2-2\times10=36-20=16.$$
On peut vérifier avec les racines $3\pm i$, dont les carrés ont pour somme $(3+i)^2+(3-i)^2=(8+6i)+(8-6i)=16$.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
    r`**Étape 1 — Construire l'équation.**
Si $z_1+z_2=4$ et $z_1z_2=5$, alors $z_1$ et $z_2$ sont les racines de
$$z^2-4z+5=0.$$

**Étape 2 — Résoudre.**
Le discriminant vaut $\Delta=(-4)^2-4\times1\times5=16-20=-4<0$. Les racines sont donc
$$z=\frac{4\pm i\sqrt4}{2}=\frac{4\pm2i}{2}=2\pm i.$$

**Étape 3 — Conclure.**
Les nombres $z_1$ et $z_2$ sont $2+i$ et $2-i$ : ils ne sont pas réels. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer somme et produit.**
Pour $z^2-4z+7=0$, on a $z_1+z_2=4$ et $z_1z_2=7$. Les propositions A et B sont vraies.

**Étape 2 — Calculer $z_1^2+z_2^2$.**
On a
$$z_1^2+z_2^2=(z_1+z_2)^2-2z_1z_2=4^2-2\times7=16-14=2.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le discriminant vaut $\Delta=16-28=-12<0$. Les racines sont $2\pm i\sqrt3$, et la factorisation est
$$z^2-4z+7=(z-2-i\sqrt3)(z-2+i\sqrt3).$$
La proposition D omet le facteur $i$ : elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z_1+z_2=4$ », la proposition B : « $z_1z_2=7$ » et la proposition C : « $z_1^2+z_2^2=2$ ».`,
    r`**Étape 1 — Calculer somme et produit.**
Pour $2z^2-6z+3=0$, on a $a=2$, $b=-6$, $c=3$, donc
$$z_1+z_2=-\frac{-6}{2}=3,\qquad z_1z_2=\frac32.$$

**Étape 2 — Développer le produit demandé.**
On a
$$(z_1+1)(z_2+1)=z_1z_2+z_1+z_2+1.$$

**Étape 3 — Calculer.**
En remplaçant,
$$(z_1+1)(z_2+1)=\frac32+3+1=\frac32+4=\frac{11}{2}=5{,}5.$$
Le résultat est bien réel, comme attendu pour deux racines conjuguées.

> **Conclusion.** La valeur cherchée est $\boxed{5{,}5}$.`,
  ],
  "exp-complexes-algebrique-p6-s2": [
    r`**Étape 1 — Isoler $z^2$.**
L'équation $z^2+1=0$ équivaut à $z^2=-1$.

**Étape 2 — Utiliser la définition de $i$.**
Par définition, $i^2=-1$. Donc $z=i$ est solution. De même, $(-i)^2=i^2=-1$, donc $z=-i$ est aussi solution.

**Étape 3 — Choisir la proposition.**
Les solutions dans $\mathbb{C}$ sont $i$ et $-i$, ce qui correspond à la proposition B. La proposition A donne les solutions de $z^2-1=0$ et la proposition C est fausse dans $\mathbb{C}$.

> **Conclusion.** La bonne réponse est la proposition B : « $i$ et $-i$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
Comme $z^2=-1$ et $i^2=-1$, les nombres $i$ et $-i$ sont solutions de $z^2+1=0$.

**Étape 2 — Vérifier qu'il n'y en a pas d'autres.**
Une équation du second degré de coefficient dominant non nul admet au plus deux racines dans $\mathbb{C}$. Ici, $i$ et $-i$ sont deux racines distinctes.

**Étape 3 — Compter.**
L'équation admet donc exactement deux solutions dans $\mathbb{C}$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler l'ordre dans $\mathbb{R}$.**
Dans $\mathbb{R}$, la relation $x>0$ a un sens et permet de comparer deux nombres réels. Dans $\mathbb{C}$, il n'existe pas d'ordre total compatible avec l'addition et la multiplication.

**Étape 2 — Examiner l'écriture proposée.**
Pour $z=i$, on a $z^2+1=-1+1=0$, qui n'est pas strictement positif. Pour $z=1+i$, $z^2+1=(1+2i-1)+1=1+2i$, qui n'est pas un nombre réel et ne peut pas être comparé à $0$.

**Étape 3 — Conclure.**
L'affirmation « $z^2+1>0$ pour tout $z\in\mathbb{C}$ » n'a aucun sens. Elle est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Isoler $z^2$.**
L'équation $z^2+9=0$ donne $z^2=-9$.

**Étape 2 — Résoudre dans $\mathbb{C}$.**
Or $(3i)^2=9i^2=-9$ et $(-3i)^2=9i^2=-9$. Les deux nombres $3i$ et $-3i$ sont donc solutions de l'équation. De plus, une équation du second degré admet au plus deux racines dans $\mathbb{C}$ : il n'y en a pas d'autres.

**Étape 3 — Lire la partie imaginaire.**
La solution dont la partie imaginaire est positive est $3i=0+3i$, de partie imaginaire $3$. On vérifie que $(-3i)^2+9=-9+9=0$. La valeur demandée est donc $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.**
L'équation $z^2+1=0$ équivaut à $z^2=-1$. Ses solutions sont $i$ et $-i$, qui sont deux nombres distincts : les propositions A et B sont vraies.

**Étape 2 — Vérifier C.**
Pour un nombre complexe non réel, l'écriture $z^2+1>0$ n'a pas de sens, car il n'y a pas de relation d'ordre sur $\mathbb{C}$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
On ne peut pas comparer $z^2+1$ à $0$ pour tout $z\in\mathbb{C}$ : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans $\mathbb{C}$, l'équation $z^2+1=0$ admet deux solutions. », la proposition B : « Les solutions de $z^2+1=0$ sont $i$ et $-i$. » et la proposition C : « L'écriture $z^2+1>0$ n'a pas de sens pour $z\in\mathbb{C}$ non réel. ».`,
    r`**Étape 1 — Reconnaître un carré.**
On cherche à écrire $z^2-4iz-4$ comme le carré d'une expression. Or
$$(z-2i)^2=z^2-4iz+(2i)^2=z^2-4iz-4.$$

**Étape 2 — Résoudre.**
L'équation $z^2-4iz-4=0$ devient donc
$$(z-2i)^2=0.$$
Le seul nombre complexe de carré nul est $0$, donc $z-2i=0$ et $z=2i$.

**Étape 3 — Choisir la proposition.**
La racine $2i$ est double : la proposition C est correcte. La proposition A donne $-2i$, la proposition B donne les racines de $z^2+4=0$ et la proposition D est fausse car $2i$ est bien solution.

> **Conclusion.** La bonne réponse est la proposition C : « $2i$ (racine double) ».`,
    r`**Étape 1 — Écrire la condition de racine double.**
Pour que $2i$ soit racine double de $z^2-4iz+c=0$, le trinôme doit s'écrire
$$(z-2i)^2.$$

**Étape 2 — Développer.**
On a
$$(z-2i)^2=z^2-4iz+(2i)^2=z^2-4iz-4.$$
En identifiant avec $z^2-4iz+c$, on obtient $c=-4$.

**Étape 3 — Vérifier.**
Pour $c=-4$, l'équation est bien $(z-2i)^2=0$, de racine double $2i$. La valeur $c=-4$ convient.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Utiliser le discriminant.**
Pour $az^2+bz+c=0$ avec $a,b,c$ réels et $a\neq0$, le discriminant $\Delta=b^2-4ac$ est réel.

**Étape 2 — Examiner le cas $\Delta<0$.**
Lorsque $\Delta<0$, les solutions sont
$$z_1=\frac{-b-i\sqrt{-\Delta}}{2a},\qquad z_2=\frac{-b+i\sqrt{-\Delta}}{2a}.$$
Les parties réelles sont égales et les parties imaginaires sont opposées : $z_2=\overline{z_1}$.

**Étape 3 — Conclure.**
Les racines non réelles sont donc conjuguées deux à deux. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître un carré.**
On a
$$(z+i)^2=z^2+2iz+i^2=z^2+2iz-1.$$
L'équation $z^2+2iz-1=0$ équivaut donc à $(z+i)^2=0$.

**Étape 2 — Résoudre.**
Le seul nombre complexe de carré nul est $0$, donc $z+i=0$, soit $z=-i$. Cette racine est double.

**Étape 3 — Compter les racines distinctes.**
Il n'y a qu'une seule racine distincte, $-i$. Le nombre demandé est donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+4iz-5=0$, on a $a=1$, $b=4i$, $c=-5$, donc
$$\Delta=(4i)^2-4\times1\times(-5)=-16+20=4.$$
La proposition C est vraie.

**Étape 2 — Calculer les solutions.**
On a $\sqrt{\Delta}=2$, donc
$$z=\frac{-4i\pm2}{2}=-2i\pm1.$$
Les solutions sont $1-2i$ et $-1-2i$ : la proposition A est vraie.

**Étape 3 — Étudier la conjugaison.**
Le conjugué de $1-2i$ est $1+2i$, qui n'est pas racine ; de même le conjugué de $-1-2i$ est $-1+2i$, qui n'est pas racine. Les solutions ne sont pas conjuguées : la proposition B est vraie et la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les solutions sont $1-2i$ et $-1-2i$. », la proposition B : « Les solutions ne sont pas conjuguées. » et la proposition C : « Le discriminant vaut $4$. ».`,
    r`**Étape 1 — Examiner la proposition A.**
On a
$$(z+2i)^2=z^2+4iz+(2i)^2=z^2+4iz-4.$$
Donc $z^2+4iz-4=0$ équivaut à $(z+2i)^2=0$ : la racine $-2i$ est double. Son conjugué $2i$ n'est pas racine, car en remplaçant $z=2i$, on obtient $(2i+2i)^2=(4i)^2=-16\neq0$. La proposition A est correcte.

**Étape 2 — Réfuter les autres propositions.**
Pour $z^2+1=0$, les racines $i$ et $-i$ sont conjuguées. Pour $z^2-4z+5=0$, les racines $2\pm i$ sont conjuguées. Pour $z^2+9=0$, les racines $3i$ et $-3i$ sont conjuguées. Aucune de ces équations ne fournit le contre-exemple demandé.

**Étape 3 — Conclure.**
La seule équation qui convient est celle de la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $z^2+4iz-4=0$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2z+2=0$, on a $\Delta=(-2)^2-4\times1\times2=4-8=-4<0$.

**Étape 2 — Résoudre.**
Les solutions sont
$$z=\frac{2\pm i\sqrt4}{2}=\frac{2\pm2i}{2}=1\pm i.$$
Les parties imaginaires sont donc $1$ pour $1+i$ et $-1$ pour $1-i$.

**Étape 3 — Calculer le produit.**
Le produit des parties imaginaires vaut
$$1\times(-1)=-1.$$
On peut vérifier que la somme des racines vaut $(1+i)+(1-i)=2=-\frac{-2}{1}$ et que leur produit vaut $(1+i)(1-i)=1^2+1^2=2$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons l'équation $z^2+2iz-1=0$. On remarque que
$$(z+i)^2=z^2+2iz-1.$$
L'équation équivaut donc à $(z+i)^2=0$, dont la racine est $z=-i$, double.

**Étape 2 — Vérifier le conjugué.**
Le conjugué de $-i$ est $i$. En remplaçant $z=i$ dans le trinôme,
$$i^2+2i\times i-1=-1-2-1=-4\neq0.$$
Ainsi $i$ n'est pas racine.

**Étape 3 — Conclure.**
Avec des coefficients complexes, les racines non réelles ne sont donc pas toujours conjuguées. L'affirmation générale est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Écrire la condition de racine double.**
Pour que $z^2-6iz+c=0$ admette une racine double, le trinôme doit être le carré d'une expression de la forme $(z-3i)^2$.

**Étape 2 — Développer.**
On a
$$(z-3i)^2=z^2-6iz+(3i)^2=z^2-6iz-9.$$

**Étape 3 — Identifier.**
En comparant avec $z^2-6iz+c$, on obtient $c=-9$. Pour cette valeur, l'équation est $(z-3i)^2=0$, de racine double $3i$.

> **Conclusion.** La valeur cherchée est $\boxed{-9}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+2z+2=0$, on a $\Delta=2^2-4\times1\times2=4-8=-4$. La proposition A est vraie.

**Étape 2 — Déterminer les solutions.**
On obtient
$$z=\frac{-2\pm i\sqrt4}{2}=\frac{-2\pm2i}{2}=-1\pm i.$$
Les solutions sont $-1-i$ et $-1+i$ : la proposition B est vraie. Elles sont conjuguées, donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Les solutions ont une partie imaginaire non nulle : elles ne sont pas réelles. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le discriminant vaut $-4$. », la proposition B : « Les solutions sont $-1-i$ et $-1+i$. » et la proposition C : « Les solutions sont conjuguées. ».`,
    r`**Étape 1 — Analyser le sens de l'inégalité.**
L'écriture $Z>0$ n'a de sens que pour un nombre réel $Z$. Dans $\mathbb{C}$, on ne dispose pas d'une relation d'ordre compatible avec les opérations : on ne peut donc pas écrire $z^2+1>0$ pour un complexe $z$ quelconque.

**Étape 2 — Illustrer par des exemples.**
Pour $z=i$, on a $z^2+1=0$. Pour $z=1+i$, on a $z^2+1=1+2i$, qui n'est pas réel et ne peut pas être comparé à $0$. Pour $z=0$, on a $z^2+1=1>0$, mais cela ne suffit pas pour une affirmation universelle.

**Étape 3 — Choisir la proposition.**
L'affirmation est fausse parce que la relation $>$ n'est pas définie sur $\mathbb{C}$, ce qui correspond à la proposition D. La proposition C ne donne qu'un cas particulier et les propositions A et B reposent sur une confusion avec $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition D : « elle est fausse car la relation $>$ n'est pas définie sur $\mathbb{C}$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-3z+3+i=0$, on a $a=1$, $b=-3$, $c=3+i$, donc
$$\Delta=(-3)^2-4\times1\times(3+i)=9-12-4i=-3-4i.$$

**Étape 2 — Trouver une racine carrée de $\Delta$.**
On remarque que
$$(1-2i)^2=1-4i+4i^2=1-4i-4=-3-4i.$$
On peut donc utiliser $\sqrt{\Delta}=1-2i$. Les solutions sont
$$z=\frac{3\pm(1-2i)}{2}.$$
Ainsi $z_1=\frac{4-2i}{2}=2-i$ et $z_2=\frac{2+2i}{2}=1+i$.

**Étape 3 — Calculer la somme des modules au carré.**
On a
$$\lvert z_1\rvert^2=2^2+(-1)^2=5,\qquad \lvert z_2\rvert^2=1^2+1^2=2.$$
La somme vaut $5+2=7$. On vérifie que les solutions ne sont pas conjuguées : le conjugué de $1+i$ est $1-i$, qui n'est pas l'autre solution.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Reconnaître un carré.**
On a
$$(z+i)^2=z^2+2iz+i^2=z^2+2iz-1.$$
L'équation $z^2+2iz-1=0$ équivaut donc à $(z+i)^2=0$, d'où $z=-i$, racine double.

**Étape 2 — Tester le conjugué.**
Le conjugué de $-i$ est $i$. En remplaçant dans le premier membre,
$$i^2+2i\times i-1=-1-2-1=-4\neq0.$$
Le nombre $i$ n'est donc pas racine.

**Étape 3 — Conclure.**
On a bien une racine double non réelle $-i$ dont le conjugué $i$ n'est pas racine. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Lorsque $a,b,c$ sont réels, le discriminant est réel ; si $\Delta<0$, les racines sont conjuguées. La proposition A est vraie. En revanche, avec des coefficients complexes, l'équation $z^2+4iz-5=0$ a pour racines $1-2i$ et $-1-2i$, qui ne sont pas conjuguées : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a
$$(z+i)^2=z^2+2iz-1,$$
donc $z^2+2iz-1=0$ équivaut à $(z+i)^2=0$ : la racine $-i$ est double. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'équation $(z+i)^2=0$ n'a qu'une seule racine, $-i$. Le nombre $i$ ne vérifie pas l'équation, car $i^2+2i\times i-1=-4\neq0$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si les coefficients de $az^2+bz+c=0$ sont réels, ses racines non réelles sont conjuguées. », la proposition B : « Avec des coefficients complexes, deux racines non réelles peuvent ne pas être conjuguées. » et la proposition C : « L'équation $z^2+2iz-1=0$ a pour racine double $-i$. ».`,
    r`**Étape 1 — Chercher une factorisation.**
On remarque que $2$ est racine : $2^2-(3+i)\times2+2+2i=4-6-2i+2+2i=0$. On peut donc factoriser par $(z-2)$ et écrire
$$z^2-(3+i)z+2+2i=(z-2)(z-(1+i)).$$
En développant le second membre, on retrouve bien $(z-2)(z-1-i)=z^2-(3+i)z+2+2i$.

**Étape 2 — Identifier les solutions.**
Les solutions sont donc $z_1=2$ et $z_2=1+i$. Le conjugué de $1+i$ est $1-i$, qui n'est pas l'autre racine : les racines ne sont pas conjuguées.

**Étape 3 — Calculer la somme demandée.**
On a
$$\lvert z_1\rvert^2=2^2=4,\qquad \lvert z_2\rvert^2=1^2+1^2=2,$$
donc la somme des carrés des modules vaut $4+2=6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
  ],
  "exp-complexes-algebrique-p7-s0": [
    r`**Étape 1 — Rappeler la définition.**
Soit $\alpha\in\mathbb{C}$. Un nombre complexe $z$ est une racine carrée de $\alpha$ lorsque $z^2=\alpha$.

**Étape 2 — Éliminer les distracteurs.**
B confond racine carrée et carré ($z=\alpha^2$), C écrit une égalité entre un module réel positif et le complexe $\alpha$, D traduit $z+\alpha=0$ soit $z=-\alpha$. Seule A donne la bonne définition.

> **Conclusion.** La bonne réponse est la proposition A : « tout nombre complexe $z$ tel que $z^2=\alpha$ ».`,
    r`**Étape 1 — Développer le carré.**
Pour $z=1+2i$,
$$z^2=(1+2i)^2=1^2+2\times1\times2i+(2i)^2=1+4i-4.$$

**Étape 2 — Réduire et lire la partie réelle.**
On obtient $z^2=-3+4i$. Sa partie réelle est donc $-3$ et sa partie imaginaire vaut $4$.

**Étape 3 — Contrôler.**
En utilisant $(a+bi)^2=a^2-b^2+2abi$ avec $a=1$ et $b=2$, on retrouve $1-4+4i=-3+4i$. La partie réelle demandée est bien $-3$.

> **Conclusion.** La partie réelle de $z^2$ vaut $\boxed{-3}$.`,
    r`**Étape 1 — Calculer le carré de $z=1+i$.**
$$(1+i)^2=1^2+2i+i^2=1+2i-1=2i.$$

**Étape 2 — Conclure.**
On obtient $z^2=2i$. Par définition, $z$ est donc bien une racine carrée de $2i$. La réponse est oui.

**Étape 3 — Contrôler le calcul.**
Le terme $i^2$ vaut $-1$ : les parties réelles $1$ et $-1$ s'annulent, et il reste $2i$. On a bien $(1+i)^2=2i$, donc $1+i$ est une racine carrée de $2i$.

> **Conclusion.** La réponse est : oui, $1+i$ est une racine carrée de $2i$.`,
    r`**Étape 1 — Développer le carré de $z=-1+2i$.**
$$z^2=(-1)^2+2\times(-1)\times2i+(2i)^2=1-4i-4.$$

**Étape 2 — Réduire.**
On obtient $z^2=-3-4i$. Sa partie imaginaire est le coefficient de $i$, soit $-4$.

**Étape 3 — Vérifier.**
Avec $(a+bi)^2=a^2-b^2+2abi$, $a=-1$ et $b=2$ donnent $(-1)^2-2^2+2\times(-1)\times2i=1-4-4i=-3-4i$, ce qui confirme le calcul. La partie imaginaire vaut bien $-4$.

> **Conclusion.** La partie imaginaire de $z^2$ vaut $\boxed{-4}$.`,
    r`**Étape 1 — Tester les deux premiers nombres.**
Pour $z_1=-1+2i$ : $z_1^2=1-4i-4=-3-4i$.
Pour $z_2=1+2i$ : $z_2^2=1+4i-4=-3+4i$.

**Étape 2 — Tester les deux autres.**
Pour $z_3=2+i$ : $z_3^2=4+4i-1=3+4i$.
Pour $z_4=2-i$ : $z_4^2=4-4i-1=3-4i$.

**Étape 3 — Conclure.**
Seul $1+2i$ a pour carré $-3+4i$ : c'est la racine carrée cherchée. Les trois autres donnent $-3-4i$, $3+4i$ ou $3-4i$, et non $\alpha$.

> **Conclusion.** La bonne réponse est la proposition B : « $1+2i$ ».`,
    r`**Étape 1 — Écrire $\alpha=z^2$.**
Si $z=3-i$ est une racine carrée de $\alpha$, alors
$$\alpha=(3-i)^2=3^2-2\times3\times i+i^2=9-6i-1.$$

**Étape 2 — Réduire et lire.**
On obtient $\alpha=8-6i$. La partie imaginaire de $\alpha$ est donc $-6$.

**Étape 3 — Vérifier.**
On a bien $(3-i)^2=9-6i+(-i)^2=9-6i-1=8-6i$ : le calcul est cohérent et la partie imaginaire vaut $-6$.

> **Conclusion.** La partie imaginaire de $\alpha$ vaut $\boxed{-6}$.`,
    r`**Étape 1 — Utiliser l'identité remarquable.**
$$(2+i)^2=2^2+2\times2\times i+i^2=4+4i-1.$$

**Étape 2 — Réduire.**
On obtient $(2+i)^2=3+4i$.

**Étape 3 — Éliminer les distracteurs.**
On utilise $(a+bi)^2=a^2-b^2+2abi$ : ici $a=2$, $b=1$, d'où $4-1+4i=3+4i$. A et D se trompent sur la partie réelle ou imaginaire, B a un signe faux sur $4i$. Seule C donne $3+4i$.

> **Conclusion.** La bonne réponse est la proposition C : « $3+4i$ ».`,
    r`**Étape 1 — Calculer le carré de $-z$.**
Soit $z$ une racine carrée de $\alpha$, c'est-à-dire $z^2=\alpha$. Alors
$$(-z)^2=(-1)^2z^2=z^2=\alpha.$$

**Étape 2 — Interpréter.**
Le carré de $-z$ vaut $\alpha$ : par définition, $-z$ est donc aussi une racine carrée de $\alpha$ (c'est d'ailleurs la même chose que $z$ lorsque $z=0$).

**Étape 3 — Répondre.**
L'affirmation est vraie.

> **Conclusion.** La réponse est : vrai, si $z^2=\alpha$, alors $(-z)^2=\alpha$.`,
    r`**Étape 1 — Calculer $z^2$ pour $z=2+2i$.**
$$z^2=2^2+2\times2\times2i+(2i)^2=4+8i-4.$$

**Étape 2 — Réduire.**
On obtient $z^2=0+8i=8i$. La partie réelle de $\alpha=z^2$ est donc $0$.

**Étape 3 — Conclure et contrôler.**
$2+2i$ est bien une racine carrée de $8i$ : en effet $(2+2i)^2=4+8i-4=8i$. La partie réelle de $\alpha$ est nulle, sa partie imaginaire vaut $8$.

> **Conclusion.** La partie réelle de $\alpha$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Développer le carré.**
Pour $z=1+i\sqrt3$,
$$z^2=1^2+2\times1\times i\sqrt3+(i\sqrt3)^2=1+2i\sqrt3-3.$$

**Étape 2 — Réduire et lire la partie réelle.**
On obtient $z^2=-2+2i\sqrt3$. La partie réelle est le terme sans $i$, soit $-2$.

**Étape 3 — Contrôler.**
On a utilisé $(i\sqrt3)^2=3i^2=-3$ et $2\times1\times i\sqrt3=2i\sqrt3$. Le carré vaut donc bien $-2+2i\sqrt3$ et sa partie réelle est $-2$.

> **Conclusion.** La partie réelle de $z^2$ vaut $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier que $z=1+2i$ convient.**
$$(1+2i)^2=1+4i-4=-3+4i.$$
Donc $\alpha=-3+4i$.

**Étape 2 — Déterminer l'autre racine carrée.**
Si $z$ est une racine carrée de $\alpha$, alors $(-z)^2=\alpha$. L'autre racine carrée est donc $-z=-1-2i$.

**Étape 3 — Lire la partie imaginaire.**
L'autre racine carrée est $-1-2i$, de partie imaginaire $-2$. On peut contrôler que $(-1-2i)^2=1+4i-4=-3+4i$.

> **Conclusion.** La partie imaginaire de l'autre racine carrée vaut $\boxed{-2}$.`,
    r`**Étape 1 — Tester $2+3i$ et $-2-3i$.**
$(2+3i)^2=4+12i-9=-5+12i$, et $(-2-3i)^2=(2+3i)^2=-5+12i$.

**Étape 2 — Tester $3-2i$.**
$(3-2i)^2=9-12i-4=5-12i\neq-5-12i$.

**Étape 3 — Tester $2-3i$.**
$(2-3i)^2=4-12i-9=-5-12i$. C'est bien le nombre $\alpha$ : $2-3i$ est la racine carrée cherchée. Les nombres $2+3i$ et $-2-3i$ donnent $-5+12i$, l'opposé de $\alpha$, et $3-2i$ donne $5-12i$.

> **Conclusion.** La bonne réponse est la proposition D : « $2-3i$ ».`,
    r`**Étape 1 — Écrire $\alpha=z^2$.**
Si $z=2-3i$ est une racine carrée de $\alpha$, alors
$$\alpha=(2-3i)^2=2^2-2\times2\times3i+(3i)^2=4-12i-9.$$

**Étape 2 — Réduire.**
On obtient $\alpha=-5-12i$. Sa partie réelle vaut donc $-5$.

**Étape 3 — Vérifier.**
En développant directement, $(2-3i)^2=4-12i+9i^2=4-12i-9=-5-12i$, ce qui est cohérent avec le calcul. La partie réelle de $\alpha$ est bien $-5$.

> **Conclusion.** La partie réelle de $\alpha$ vaut $\boxed{-5}$.`,
    r`**Étape 1 — Supposer l'existence de deux racines.**
Si $z$ est une racine carrée de $\alpha$, alors $z^2=\alpha$. Soit $z'$ une autre racine carrée de $\alpha$ : $z'^2=\alpha$.

**Étape 2 — Factoriser la différence.**
On a $z'^2-z^2=0$, soit
$$(z'-z)(z'+z)=0.$$
Dans $\mathbb{C}$, un produit est nul si et seulement si l'un des facteurs est nul, donc $z'=z$ ou $z'=-z$.

**Étape 3 — Conclure.**
Toute racine carrée de $\alpha$ est donc égale à $z$ ou à $-z$ : il y a au plus deux racines carrées distinctes. La réponse est non.

> **Conclusion.** La réponse est : non, un nombre complexe ne peut pas avoir plus de deux racines carrées.`,
    r`**Étape 1 — Vérifier A et B.**
La définition dit que $z$ est une racine carrée de $\alpha$ si et seulement si $z^2=\alpha$ : A est vraie. Si $z^2=\alpha$, alors $(-z)^2=z^2=\alpha$, donc $-z$ est aussi une racine carrée de $\alpha$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
L'équation $z^2=0$ équivaut à $z\times z=0$, donc $z=0$ : C est vraie. En revanche, $\lvert z\rvert^2$ est un réel positif égal à $\lvert\alpha\rvert$ et non à $\alpha$ en général : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $z$ est une racine carrée de $\alpha$ si et seulement si $z^2=\alpha$. », la proposition B : « Si $z$ est une racine carrée de $\alpha$, alors $-z$ en est aussi une. » et la proposition C : « L'équation $z^2=0$ admet $z=0$ pour unique solution. ».`,
    r`**Étape 1 — Calculer le carré du numérateur.**
$$(3+4i)^2=3^2+2\times3\times4i+(4i)^2=9+24i-16=-7+24i.$$

**Étape 2 — Diviser par $5^2=25$.**
Comme $z=\dfrac{3+4i}{5}$,
$$z^2=\frac{(3+4i)^2}{25}=\frac{-7+24i}{25}=-\frac7{25}+\frac{24}{25}i.$$

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire vaut $\dfrac{24}{25}=0{,}96$. La partie réelle vaut $-\dfrac7{25}=-0{,}28$.

> **Conclusion.** La partie imaginaire de $z^2$ vaut $\boxed{0.96}$.`,
    r`**Étape 1 — Tester $4+3i$ et $-4-3i$.**
$(4+3i)^2=16+24i-9=7+24i$ et $(-4-3i)^2=(4+3i)^2=7+24i$.

**Étape 2 — Tester $3-4i$.**
$(3-4i)^2=9-24i-16=-7-24i$, ce qui ne convient pas.

**Étape 3 — Tester $4-3i$.**
$(4-3i)^2=16-24i+9i^2=16-24i-9=7-24i$. C'est bien $\alpha$ : $4-3i$ est la racine carrée cherchée, les autres candidats donnant $7+24i$ ou $-7-24i$.

> **Conclusion.** La bonne réponse est la proposition D : « $4-3i$ ».`,
    r`**Étape 1 — Calculer $(1+i)^2$.**
$$(1+i)^2=1+2i+i^2=1+2i-1=2i.$$

**Étape 2 — Diviser par $2$.**
On obtient
$$z=\frac{(1+i)^2}{2}=\frac{2i}{2}=i.$$

**Étape 3 — Lire la partie imaginaire.**
Le nombre $z=i$ a pour partie réelle $0$ et pour partie imaginaire $1$. On peut contrôler que $(1+i)^2=2i$ et que $\dfrac{2i}{2}=i$. Le nombre $z$ est donc un imaginaire pur de partie imaginaire positive.

> **Conclusion.** La partie imaginaire de $z$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Développer $(2+3i)^2$.**
$$(2+3i)^2=2^2+2\times2\times3i+(3i)^2=4+12i-9.$$

**Étape 2 — Réduire et conclure.**
On obtient $(2+3i)^2=-5+12i$. Par définition, $2+3i$ est donc une racine carrée de $-5+12i$. La réponse est oui.

**Étape 3 — Contrôler le calcul.**
On a bien $(3i)^2=9i^2=-9$ et $2\times2\times3i=12i$, d'où $4+12i-9=-5+12i$. Le calcul est exact. On peut aussi vérifier que la partie réelle $-5$ et la partie imaginaire $12$ correspondent bien à $2abi=12i$ avec $a=2$ et $b=3$.

> **Conclusion.** La réponse est : oui, $2+3i$ est une racine carrée de $-5+12i$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $z^2=z'^2$, alors $z^2-z'^2=(z-z')(z+z')=0$, donc $z=z'$ ou $z=-z'$ : A est vraie. Pour $\alpha=0$, $z^2=0$ donne $z=0$, solution unique : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
Si $z$ est une racine carrée de $\alpha$, toute racine carrée $z'$ vérifie $z'=z$ ou $z'=-z$ : il y a au plus deux racines distinctes, donc jamais trois. C est fausse. Enfin $(-z)^2=z^2=\alpha$ : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Si $z$ et $z'$ vérifient $z^2=z'^2$, alors $z=z'$ ou $z=-z'$. », la proposition B : « Pour $\alpha=0$, l'équation $z^2=\alpha$ admet une seule solution. » et la proposition D : « Si $z$ est une racine carrée de $\alpha$, alors $(-z)^2=\alpha$. ».`,
  ],
  "exp-complexes-algebrique-p7-s1": [
    r`**Étape 1 — Traiter le cas $\alpha=0$.**
L'équation $z^2=0$ s'écrit $z\times z=0$. Dans $\mathbb{C}$, un produit est nul si et seulement si l'un de ses facteurs est nul, donc $z=0$.

**Étape 2 — Éliminer les distracteurs.**
L'unique solution est $z=0$ : il n'y a ni deux solutions opposées (B), ni absence de solution (C), ni infinité de solutions (D). Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « une unique solution $z=0$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$z^2=0$ équivaut à $z\times z=0$, donc $z=0$. L'unique solution est le nombre complexe $z=0=0+0i$.

**Étape 2 — Lire la partie imaginaire.**
La partie imaginaire de $z=0+0i$ est le coefficient de $i$, soit $0$.

**Étape 3 — Contrôler.**
On a bien $0^2=0$ et la partie réelle comme la partie imaginaire de l'unique solution sont nulles.

> **Conclusion.** La partie imaginaire de l'unique solution vaut $\boxed{0}$.`,
    r`**Étape 1 — Appliquer le théorème.**
Ici $\alpha=5\neq0$. Le théorème du nombre de racines carrées affirme que l'équation $z^2=5$ admet exactement deux solutions, opposées l'une de l'autre.

**Étape 2 — Les expliciter.**
Ces deux solutions sont $z=\sqrt5$ et $z=-\sqrt5$, car $(\sqrt5)^2=5$ et $(-\sqrt5)^2=5$.

**Étape 3 — Conclure.**
Il y a bien exactement deux solutions distinctes ; la réponse est oui.

> **Conclusion.** La réponse est : oui, l'équation $z^2=5$ admet exactement deux solutions.`,
    r`**Étape 1 — Reconnaître un complexe non nul.**
Le nombre $\alpha=4+3i$ est non nul : sa partie réelle vaut $4$ et sa partie imaginaire $3$, elles ne sont pas toutes deux nulles.

**Étape 2 — Appliquer le théorème.**
Pour $\alpha\neq0$, l'équation $z^2=\alpha$ admet exactement deux solutions distinctes, opposées l'une de l'autre. Donc $\alpha=4+3i$ possède deux racines carrées distinctes.

**Étape 3 — Expliciter pour vérifier.**
En cherchant $z=x+iy$, on résout $x^2-y^2=4$ et $2xy=3$, qui donnent deux couples $(x;y)$ opposés, donc deux racines distinctes.

> **Conclusion.** Le nombre $4+3i$ possède $\boxed{2}$ racines carrées distinctes.`,
    r`**Étape 1 — Utiliser l'existence d'une racine.**
On sait que $z_0^2=\alpha$ avec $\alpha\neq0$, donc $z_0\neq0$.

**Étape 2 — Résoudre l'équation.**
$$z^2=\alpha \iff z^2-z_0^2=0 \iff (z-z_0)(z+z_0)=0.$$
Un produit est nul si et seulement si l'un des facteurs est nul, donc $z=z_0$ ou $z=-z_0$.

**Étape 3 — Éliminer les distracteurs.**
A et D n'oublient qu'une seule solution, C confond racine et carré. Seule B donne les deux solutions attendues.

> **Conclusion.** La bonne réponse est la proposition B : « $z_0$ et $-z_0$ ».`,
    r`**Étape 1 — Vérifier que $\alpha\neq0$.**
Ici $\alpha=-7$, qui est un nombre réel non nul.

**Étape 2 — Appliquer le théorème.**
Pour tout $\alpha\neq0$, l'équation $z^2=\alpha$ admet exactement deux solutions distinctes, opposées l'une de l'autre. Donc $z^2=-7$ admet deux solutions.

**Étape 3 — Les expliciter.**
Ce sont $z=i\sqrt7$ et $z=-i\sqrt7$, car $(i\sqrt7)^2=7i^2=-7$. Leur nombre est bien $2$.

> **Conclusion.** L'équation $z^2=-7$ admet $\boxed{2}$ solutions distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Développer l'équation.**
$$(z-1)^2=0 \iff (z-1)(z-1)=0.$$

**Étape 2 — Résoudre.**
Dans $\mathbb{C}$, un produit est nul si et seulement si l'un des facteurs est nul, donc $z-1=0$, soit $z=1$.

**Étape 3 — Éliminer les distracteurs.**
A affirme à tort qu'il n'y a aucune solution, B invente une seconde solution distincte, D annonce une infinité de solutions. Seule C est exacte : $1$ est une solution double.

> **Conclusion.** La bonne réponse est la proposition C : « une seule solution $z=1$ ».`,
    r`**Étape 1 — Identifier $\alpha$.**
Si $1+2i$ est une racine carrée de $\alpha$, alors
$$\alpha=(1+2i)^2=1+4i+4i^2=1+4i-4=-3+4i.$$

**Étape 2 — Déterminer l'autre racine.**
Les deux racines carrées de $\alpha\neq0$ sont opposées, donc l'autre racine carrée est $-(1+2i)=-1-2i$.

**Étape 3 — Lire la partie réelle.**
L'autre racine carrée $-1-2i$ a pour partie réelle $-1$. On peut contrôler que $(-1-2i)^2=1+4i-4=-3+4i$.

> **Conclusion.** La partie réelle de l'autre racine carrée vaut $\boxed{-1}$.`,
    r`**Étape 1 — Traduire la question.**
On cherche deux nombres complexes distincts $z$ et $z'$ tels que $z^2=z'^2=\alpha\neq0$.

**Étape 2 — Factoriser la différence.**
$$z^2-z'^2=0 \iff (z-z')(z+z')=0.$$
Comme $z\neq z'$, on a $z-z'\neq0$, donc $z+z'=0$, c'est-à-dire $z'=-z$.

**Étape 3 — Donner un exemple.**
Pour $z=1+i$ et $z'=-1-i$, on a $z'^2=z^2=2i\neq0$. La réponse est oui.

> **Conclusion.** La réponse est : oui, deux nombres complexes distincts peuvent avoir le même carré non nul.`,
    r`**Étape 1 — Résoudre l'équation $z^2=0$.**
$z^2=0$ équivaut à $z\times z=0$, donc $z=0$.

**Étape 2 — Compter les racines distinctes.**
Il n'y a qu'une seule solution, le nombre $0$. Les deux facteurs égaux donnent la même racine $0$ : on parle de racine double.

**Étape 3 — Comparer avec le cas non nul.**
Pour $\alpha\neq0$, il y a exactement deux racines distinctes ; pour $\alpha=0$, une seule. Soit $1$ racine distincte.

> **Conclusion.** Le nombre $0$ possède $\boxed{1}$ racine carrée distincte.`,
    r`**Étape 1 — Utiliser l'opposition des racines.**
Le nombre $\alpha=3-4i$ est non nul. Puisque $z_0=2-i$ est une racine carrée de $\alpha$, les deux racines carrées de $\alpha$ sont $z_0=2-i$ et $-z_0=-2+i$.

**Étape 2 — Calculer la somme.**
$$(2-i)+(-2+i)=0.$$
Les parties réelles s'annulent ($2-2=0$) et les parties imaginaires aussi ($-1+1=0$).

**Étape 3 — Contrôler.**
Le produit vaut $(2-i)(-2+i)=-3+4i=-\alpha$, ce qui confirme que les racines sont bien opposées. Leur somme est nulle.

> **Conclusion.** La somme des deux racines carrées de $3-4i$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Partir d'une racine.**
Soit $z_0$ une racine carrée de $\alpha$ : $z_0^2=\alpha$. Alors $(-z_0)^2=z_0^2=\alpha$, donc $-z_0$ est aussi une racine carrée.

**Étape 2 — Montrer qu'il n'y en a pas d'autre.**
$$z^2=\alpha \iff (z-z_0)(z+z_0)=0 \iff z=z_0 \text{ ou } z=-z_0.$$
Les deux solutions sont donc $z_0$ et $-z_0$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C (inverses, égales, conjuguées) ne décrivent pas le lien entre $z_0$ et $-z_0$. Les deux solutions sont opposées : réponse D.

> **Conclusion.** La bonne réponse est la proposition D : « opposées l'une de l'autre ».`,
    r`**Étape 1 — Calculer $\alpha$.**
Si $3i$ est une racine carrée de $\alpha$, alors
$$\alpha=(3i)^2=9i^2=-9.$$

**Étape 2 — Écrire les deux racines.**
Les racines carrées de $\alpha=-9$ sont $z_0=3i$ et $-z_0=-3i$. Elles sont opposées car $3i\neq0$.

**Étape 3 — Calculer le produit.**
$$(3i)\times(-3i)=-9i^2=-9\times(-1)=9.$$
On retrouve bien le produit $-\alpha=9$, ce qui confirme le résultat.

> **Conclusion.** Le produit des deux racines carrées de $\alpha$ vaut $\boxed{9}$.`,
    r`**Étape 1 — Résoudre $z^2=0$.**
L'équation $z^2=0$ équivaut à $z\times z=0$. Dans $\mathbb{C}$, cela impose $z=0$.

**Étape 2 — Compter les solutions distinctes.**
Il n'y a qu'une seule solution, $z=0$. Les deux facteurs donnent le même nombre : la racine est double, pas distincte.

**Étape 3 — Conclure.**
L'équation $z^2=0$ n'admet pas deux solutions distinctes ; la réponse est non.

> **Conclusion.** La réponse est : non, $z^2=0$ admet une seule solution distincte, $z=0$.`,
    r`**Étape 1 — Vérifier que $\alpha\neq0$.**
Ici $\alpha=2i$. Sa partie réelle est $0$ et sa partie imaginaire vaut $2$, donc $\alpha\neq0$.

**Étape 2 — Appliquer le théorème.**
Pour $\alpha\neq0$, l'équation $z^2=\alpha$ admet exactement deux solutions distinctes, opposées. Donc $z^2=2i$ admet deux solutions.

**Étape 3 — Les expliciter pour contrôler.**
On obtient $z=1+i$ et $z=-1-i$, car $(1+i)^2=1+2i-1=2i$.

> **Conclusion.** L'équation $z^2=2i$ admet $\boxed{2}$ solutions distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Utiliser $z_0^2=\alpha$.**
L'équation $z^2=\alpha$ s'écrit $z^2=z_0^2$, soit en passant tout dans le membre de gauche $z^2-z_0^2=0$.

**Étape 2 — Factoriser.**
On reconnaît une différence de deux carrés :
$$z^2-z_0^2=(z-z_0)(z+z_0).$$
L'équation équivaut donc à $(z-z_0)(z+z_0)=0$.

**Étape 3 — Éliminer les distracteurs.**
A et B ne gardent qu'une solution, D donne $z^2=-z_0^2$ qui n'est pas l'équation initiale. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(z-z_0)(z+z_0)=0$ ».`,
    r`**Étape 1 — Calculer $\alpha$.**
Si $-1+3i$ est une racine carrée de $\alpha$, alors
$$\alpha=(-1+3i)^2=1-6i+(3i)^2=1-6i-9=-8-6i.$$

**Étape 2 — Déterminer l'autre racine.**
Les deux racines carrées de $\alpha\neq0$ sont opposées : l'autre racine carrée est $-(-1+3i)=1-3i$.

**Étape 3 — Lire la partie imaginaire.**
Le nombre $1-3i$ a pour partie imaginaire $-3$. On contrôle que $(1-3i)^2=1-6i-9=-8-6i$.

> **Conclusion.** La partie imaginaire de l'autre racine carrée vaut $\boxed{-3}$.`,
    r`**Étape 1 — Isoler le carré.**
L'équation $(z+2i)^2=0$ équivaut à $(z+2i)(z+2i)=0$, donc $z+2i=0$.

**Étape 2 — Résoudre.**
On obtient $z=-2i$. C'est une solution double, car le facteur $z+2i$ est répété deux fois.

**Étape 3 — Compter les solutions distinctes.**
Même si la racine est double, il n'y a qu'un seul nombre solution : $z=-2i$. Soit $1$ solution distincte.

> **Conclusion.** L'équation $(z+2i)^2=0$ admet $\boxed{1}$ solution distincte dans $\mathbb{C}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
Pour $\alpha=0$, $z^2=0$ donne $z=0$ : une unique solution, A est vraie. Pour $\alpha\neq0$, le théorème donne exactement deux solutions distinctes, opposées l'une de l'autre : B et C sont vraies.

**Étape 2 — Réfuter D.**
D est fausse car $\alpha=0$ ne donne qu'une seule solution, et non deux solutions distinctes. C'est précisément une exception au cas général $\alpha\neq0$.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\alpha=0$, l'équation $z^2=\alpha$ admet une unique solution. », la proposition B : « Si $\alpha\neq0$, l'équation $z^2=\alpha$ admet exactement deux solutions distinctes. » et la proposition C : « Pour $\alpha\neq0$, les deux solutions de $z^2=\alpha$ sont opposées. ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $z_0$ est une racine carrée de $\alpha$, alors $z_0^2=\alpha$ et $(-z_0)^2=z_0^2=\alpha$, donc $-z_0$ est aussi racine carrée : A est vraie. Si $z_0\neq0$, alors $z_0\neq-z_0$ (sinon $2z_0=0$) : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
On reconnaît une différence de carrés : $z^2-z_0^2=(z-z_0)(z+z_0)$ : C est vraie. Pour $\alpha=0$, $z^2=0$ n'admet que $z=0$, solution double et non deux solutions opposées distinctes : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Si $z_0$ est une racine carrée de $\alpha$, alors $-z_0$ en est aussi une. », la proposition B : « Si $z_0\neq0$, alors $z_0$ et $-z_0$ sont deux nombres distincts. » et la proposition C : « On a l'identité $z^2-z_0^2=(z-z_0)(z+z_0)$. ».`,
  ],
  "exp-complexes-algebrique-p7-s2": [
    r`**Étape 1 — Développer $(x+iy)^2$.**
Pour $z=x+iy$ avec $x,y\in\mathbb{R}$,
$$z^2=x^2+2ixy+(iy)^2=x^2+2ixy-y^2.$$

**Étape 2 — Regrouper partie réelle et partie imaginaire.**
On obtient $z^2=(x^2-y^2)+2ixy$. La partie réelle est $x^2-y^2$ et la partie imaginaire est $2xy$.

**Étape 3 — Éliminer les distracteurs.**
B utilise $x^2+y^2$ (qui est $|z|^2$), C oublie le facteur $2$ dans $2xy$ et D développe $(x+y)^2$ sans tenir compte de $i$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(x^2-y^2)+2ixy$ ».`,
    r`**Étape 1 — Écrire $\alpha=7+24i$.**
On a $a=7$ et $b=24$, donc $|\alpha|=\sqrt{a^2+b^2}=\sqrt{49+576}=\sqrt{625}=25$.

**Étape 2 — Utiliser le module de $z^2$.**
Si $z^2=\alpha$, alors $|z|^2=|z^2|=|\alpha|$. Or pour $z=x+iy$, $|z|^2=x^2+y^2$.

**Étape 3 — Conclure.**
Ainsi $x^2+y^2=|\alpha|=25$. On contrôle que $7^2+24^2=49+576=625=25^2$, donc le module vaut bien $25$. C'est la relation qui permet ensuite d'obtenir $x^2$ et $y^2$.

> **Conclusion.** On a $x^2+y^2=\boxed{25}$.`,
    r`**Étape 1 — Obtenir $x^2$ et $y^2$.**
Pour $\alpha=a+ib$ et $z=x+iy$ avec $z^2=\alpha$, on a $x^2-y^2=a$ et $x^2+y^2=|\alpha|$. En additionnant : $2x^2=|\alpha|+a$, donc $x^2=\dfrac{|\alpha|+a}{2}$. En retranchant : $y^2=\dfrac{|\alpha|-a}{2}$.

**Étape 2 — Appliquer à $\alpha=7+24i$.**
Ici $a=7$, $b=24$ et $|\alpha|=25$. Donc $x^2=\dfrac{25+7}{2}=16$.

**Étape 3 — Conclure.**
La formule $x^2=\dfrac{|\alpha|+a}{2}$ s'applique bien. La réponse est oui.

> **Conclusion.** La réponse est : oui, on a bien $x^2=\dfrac{|\alpha|+a}{2}$ pour $\alpha=7+24i$.`,
    r`**Étape 1 — Calculer $|\alpha|$.**
Pour $\alpha=3+4i$, on a $a=3$ et $b=4$, donc
$$|\alpha|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5.$$

**Étape 2 — Appliquer la formule de $x^2$.**
$$x^2=\frac{|\alpha|+a}{2}=\frac{5+3}{2}=\frac84=4.$$

**Étape 3 — Contrôler.**
On a aussi $y^2=\dfrac{5-3}{2}=1$. Alors $x^2-y^2=4-1=3=a$, ce qui est cohérent. La racine cherchée est $2+i$ ou $-2-i$.

> **Conclusion.** On a $x^2=\boxed{4}$.`,
    r`**Étape 1 — Développer $z^2$.**
Pour $z=x+iy$, $z^2=(x^2-y^2)+2ixy$. Pour $\alpha=a+ib$, l'égalité $z^2=\alpha$ donne, en identifiant parties réelle et imaginaire :
$$x^2-y^2=a \quad\text{et}\quad 2xy=b.$$

**Étape 2 — Éliminer les distracteurs.**
A écrit $x^2+y^2$ au lieu de $x^2-y^2$, C oublie le facteur $2$ dans $2xy=b$, D combine les deux erreurs. Seul B est le bon système.

> **Conclusion.** La bonne réponse est la proposition B : « $x^2-y^2=a$ et $2xy=b$ ».`,
    r`**Étape 1 — Calculer $|\alpha|$.**
Pour $\alpha=-5+12i$, on a $a=-5$ et $b=12$, donc
$$|\alpha|=\sqrt{(-5)^2+12^2}=\sqrt{25+144}=\sqrt{169}=13.$$

**Étape 2 — Appliquer la formule de $y^2$.**
$$y^2=\frac{|\alpha|-a}{2}=\frac{13-(-5)}{2}=\frac{18}{2}=9.$$

**Étape 3 — Contrôler.**
On a aussi $x^2=\dfrac{13+(-5)}{2}=4$, donc $y^2-x^2=9-4=5=-a$, ce qui est cohérent. De plus $x^2+y^2=4+9=13=|\alpha|$ : les deux relations sont vérifiées.

> **Conclusion.** On a $y^2=\boxed{9}$.`,
    r`**Étape 1 — Calculer $x^2$ et $y^2$.**
Pour $\alpha=3+4i$, $|\alpha|=\sqrt{9+16}=5$. Donc
$$x^2=\frac{5+3}{2}=4,\qquad y^2=\frac{5-3}{2}=1.$$
Ainsi $x=\pm2$ et $y=\pm1$.

**Étape 2 — Utiliser le signe de $b$.**
Ici $b=4>0$, donc $2xy=b>0$ : $x$ et $y$ ont le même signe. On garde $(x;y)=(2;1)$ ou $(-2;-1)$.

**Étape 3 — Conclure.**
Les racines carrées de $3+4i$ sont $2+i$ et $-2-i$, car $(2+i)^2=4+4i-1=3+4i$.

> **Conclusion.** La bonne réponse est la proposition C : « $2+i$ et $-2-i$ ».`,
    r`**Étape 1 — Calculer $|\alpha|$ et $x^2,y^2$.**
Pour $\alpha=-2i$, on a $a=0$, $b=-2$ et $|\alpha|=2$. Donc
$$x^2=\frac{|\alpha|+a}{2}=\frac{2+0}{2}=1,\qquad y^2=\frac{|\alpha|-a}{2}=1.$$

**Étape 2 — Choisir le signe avec $b<0$.**
Comme $b=-2<0$, on a $2xy<0$ : $x$ et $y$ sont de signes opposés. Avec $x>0$, on prend $x=1$ et $y=-1$, d'où $z=1-i$.

**Étape 3 — Contrôler.**
$(1-i)^2=1-2i+i^2=1-2i-1=-2i$. Les deux racines sont $1-i$ et $-1+i$. Donc $x=1$.

> **Conclusion.** On a $x=\boxed{1}$.`,
    r`**Étape 1 — Calculer $|\alpha|$.**
Pour $\alpha=1-i\sqrt3$, on a $a=1$, $b=-\sqrt3$ et
$$|\alpha|=\sqrt{1^2+(-\sqrt3)^2}=\sqrt{1+3}=2.$$

**Étape 2 — Déterminer les signes.**
Ici $b=-\sqrt3<0$, donc $2xy=b<0$ : $x$ et $y$ sont de signes opposés. Une racine carrée s'écrit par exemple $z=\dfrac{\sqrt6}{2}-i\dfrac{\sqrt2}{2}$.

**Étape 3 — Conclure.**
Les parties réelles et imaginaires d'une racine carrée n'ont pas le même signe. La réponse est non.

> **Conclusion.** La réponse est : non, pour $\alpha=1-i\sqrt3$, $x$ et $y$ sont de signes opposés.`,
    r`**Étape 1 — Calculer $|\alpha|$.**
Pour $\alpha=1-i\sqrt3$, on a $a=1$, $b=-\sqrt3$, donc
$$|\alpha|=\sqrt{1+3}=2.$$

**Étape 2 — Appliquer la formule de $x^2$.**
$$x^2=\frac{|\alpha|+a}{2}=\frac{2+1}{2}=\frac32=1{,}5.$$

**Étape 3 — Contrôler.**
On a aussi $y^2=\dfrac{2-1}{2}=\dfrac12$, donc $x^2-y^2=\dfrac32-\dfrac12=1=a$ et $x^2+y^2=2=|\alpha|$. C'est cohérent avec la définition $x^2+y^2=|\alpha|$ utilisée dans la méthode.

> **Conclusion.** On a $x^2=\boxed{1.5}$.`,
    r`**Étape 1 — Calculer $|\alpha|$ et les carrés.**
Pour $\alpha=-5+12i$, $|\alpha|=\sqrt{25+144}=13$. Donc
$$x^2=\frac{13+(-5)}{2}=4,\qquad y^2=\frac{13-(-5)}{2}=9.$$
Ainsi $x=\pm2$ et $y=\pm3$.

**Étape 2 — Choisir les signes.**
Ici $b=12>0$, donc $x$ et $y$ ont le même signe. Avec $x>0$, on prend $x=2$ et $y=3$.

**Étape 3 — Contrôler.**
$(2+3i)^2=4+12i+9i^2=4+12i-9=-5+12i$. La racine carrée cherchée est $2+3i$, de partie imaginaire $3$.

> **Conclusion.** La partie imaginaire de la racine carrée avec $x>0$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Revenir au système.**
Pour $z=x+iy$ racine carrée de $\alpha=a+ib$, on a $2xy=b$.

**Étape 2 — Étudier le signe quand $b>0$.**
Si $b>0$, alors $2xy>0$, donc le produit $xy$ est strictement positif. Cela signifie que $x$ et $y$ ont le même signe (tous deux positifs ou tous deux négatifs).

**Étape 3 — Éliminer les distracteurs.**
A et C imposent des signes opposés ou un signe précis non justifié, B décrit le cas $b<0$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x$ et $y$ ont le même signe ».`,
    r`**Étape 1 — Calculer $|\alpha|$ et les carrés.**
Pour $\alpha=7-24i$, $a=7$, $b=-24$ et $|\alpha|=\sqrt{49+576}=\sqrt{625}=25$. Donc
$$x^2=\frac{25+7}{2}=16,\qquad y^2=\frac{25-7}{2}=9.$$
Ainsi $x=\pm4$ et $y=\pm3$.

**Étape 2 — Choisir les signes.**
Ici $b=-24<0$, donc $2xy<0$ : $x$ et $y$ sont de signes opposés. Avec $x>0$, on prend $x=4$ et $y=-3$.

**Étape 3 — Contrôler.**
$(4-3i)^2=16-24i+9i^2=16-24i-9=7-24i$. Donc $y=-3$.

> **Conclusion.** La partie imaginaire de la racine carrée avec $x>0$ vaut $\boxed{-3}$.`,
    r`**Étape 1 — Calculer $|\alpha|$ et les carrés.**
Pour $\alpha=-5+12i$, $a=-5$, $b=12$ et $|\alpha|=\sqrt{25+144}=13$. Donc
$$x^2=\frac{13-5}{2}=4,\qquad y^2=\frac{13+5}{2}=9.$$
Ainsi $x=\pm2$ et $y=\pm3$.

**Étape 2 — Choisir les signes.**
Comme $b=12>0$, $x$ et $y$ ont le même signe. Les racines carrées sont donc $2+3i$ et $-2-3i$.

**Étape 3 — Conclure.**
Le nombre $2+3i$ est bien l'une des racines carrées de $-5+12i$. La réponse est oui.

> **Conclusion.** La réponse est : oui, $2+3i$ est une racine carrée de $-5+12i$.`,
    r`**Étape 1 — Calculer $|\alpha|$.**
Pour $\alpha=1-i\sqrt3$, on a $a=1$, $b=-\sqrt3$ et
$$|\alpha|=\sqrt{1^2+3}=2.$$

**Étape 2 — Appliquer la formule de $y^2$.**
$$y^2=\frac{|\alpha|-a}{2}=\frac{2-1}{2}=\frac12=0{,}5.$$

**Étape 3 — Contrôler.**
On a aussi $x^2=\dfrac{2+1}{2}=\dfrac32$, donc $x^2-y^2=\dfrac32-\dfrac12=1=a$ et $x^2+y^2=2=|\alpha|$. Les deux relations sont bien vérifiées.

> **Conclusion.** On a $y^2=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer $x^2$ et $y^2$.**
Pour $\alpha=3+4i$, $|\alpha|=5$, donc $x^2=\dfrac{5+3}{2}=4$ et $y^2=\dfrac{5-3}{2}=1$. Ainsi $x=\pm2$ et $y=\pm1$.

**Étape 2 — Imposer le signe de $2xy$.**
Ici $b=4>0$, donc $2xy=4>0$ : $x$ et $y$ ont le même signe. Les seuls couples possibles sont $(2;1)$ et $(-2;-1)$.

**Étape 3 — Éliminer les distracteurs.**
$(-2;1)$ et $(2;-1)$ donnent $2xy=-4\neq4$, et $(1;2)$ donne $x^2-y^2=1-4=-3\neq3$. Seul D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(2;1)$ ».`,
    r`**Étape 1 — Calculer $|\alpha|$ et les carrés.**
Pour $\alpha=8-6i$, $a=8$, $b=-6$ et $|\alpha|=\sqrt{64+36}=10$. Donc
$$x^2=\frac{10+8}{2}=9,\qquad y^2=\frac{10-8}{2}=1.$$
Ainsi $x=\pm3$ et $y=\pm1$.

**Étape 2 — Choisir les signes.**
Comme $b=-6<0$, on a $2xy<0$ : $x$ et $y$ sont de signes opposés. Avec $x>0$, on prend $x=3$ et $y=-1$.

**Étape 3 — Contrôler.**
$(3-i)^2=9-6i+i^2=9-6i-1=8-6i$. La racine carrée avec $x>0$ est $3-i$.

> **Conclusion.** La partie imaginaire de cette racine carrée vaut $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $|\alpha|$ et les carrés.**
Pour $\alpha=-7+24i$, $a=-7$, $b=24$ et $|\alpha|=\sqrt{49+576}=25$. Donc
$$x^2=\frac{25-7}{2}=9,\qquad y^2=\frac{25+7}{2}=16.$$
Ainsi $x=\pm3$ et $y=\pm4$.

**Étape 2 — Choisir les signes.**
Ici $b=24>0$, donc $x$ et $y$ ont le même signe. Avec $x>0$, on prend $x=3$ et $y=4$.

**Étape 3 — Contrôler.**
$(3+4i)^2=9+24i+16i^2=9+24i-16=-7+24i$. La racine carrée avec $x>0$ est $3+4i$.

> **Conclusion.** Sa partie imaginaire vaut $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
En développant $(x+iy)^2=x^2-y^2+2ixy$, A est vraie. Si $z^2=\alpha$, alors $|z|^2=|z^2|=|\alpha|$, et $|z|^2=x^2+y^2$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
Si $b<0$, alors $2xy=b<0$, donc $x$ et $y$ sont de signes opposés : C est fausse. En additionnant $x^2-y^2=a$ et $x^2+y^2=|\alpha|$ on trouve $x^2=\dfrac{|\alpha|+a}{2}$, et en retranchant $y^2=\dfrac{|\alpha|-a}{2}$ : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Si $z=x+iy$, alors $z^2=(x^2-y^2)+2ixy$. », la proposition B : « Pour $z^2=\alpha$, on a $x^2+y^2=|\alpha|$. » et la proposition D : « On a $x^2=\dfrac{|\alpha|+a}{2}$ et $y^2=\dfrac{|\alpha|-a}{2}$. ».`,
    r`**Étape 1 — Vérifier A, B et C.**
Si $b<0$, alors $2xy=b<0$, donc $x$ et $y$ sont de signes opposés : A est vraie. Si $b=0$ et $a>0$, $\alpha=a$ est réel positif et $(\pm\sqrt a)^2=a$ : B est vraie. Si $b=0$ et $a<0$, $\alpha=a$ est réel négatif et $(\pm i\sqrt{-a})^2=-(-a)=a$ : C est vraie.

**Étape 2 — Réfuter D.**
Prenons $\alpha=4$ : alors $y^2=\dfrac{|\alpha|-a}{2}=\dfrac{4-4}{2}=0$. Donc $y^2$ n'est pas toujours strictement positif ; de même $x^2=0$ pour $\alpha=-9$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Si $b<0$, alors $x$ et $y$ sont de signes opposés. », la proposition B : « Si $b=0$ et $a>0$, les racines carrées de $a$ sont $\pm\sqrt a$. » et la proposition C : « Si $b=0$ et $a<0$, les racines carrées de $a$ sont $\pm i\sqrt{-a}$. ».`,
  ],
  "exp-complexes-algebrique-p7-s3": [
    r`**Étape 1 — Appliquer la règle pour $\alpha>0$.**
Le réel $4$ est strictement positif. Ses racines carrées dans $\mathbb{C}$ sont les nombres $z$ tels que $z^2=4$.

**Étape 2 — Résoudre.**
$$z^2=4 \iff z^2-4=0 \iff (z-2)(z+2)=0,$$
donc $z=2$ ou $z=-2$. Les racines carrées de $4$ sont donc $2$ et $-2$.

**Étape 3 — Éliminer les distracteurs.**
B oublie la racine négative, C donne les racines de $-4$ et D confond racine carrée et carré. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ et $-2$ ».`,
    r`**Étape 1 — Identifier la racine carrée positive de $9$.**
Comme $9>0$, ses racines carrées réelles sont $\sqrt9=3$ et $-3$. La racine carrée positive est $z=3$.

**Étape 2 — Écrire sous forme algébrique.**
Le nombre réel $z=3$ s'écrit $z=3+0i$ : sa partie réelle vaut $3$ et son coefficient de $i$ est nul.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $z=3$ est donc $0$. On contrôle que $3^2=9$.

> **Conclusion.** La partie imaginaire de la racine carrée positive de $9$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Élever $3i$ au carré.**
$$(3i)^2=3^2\times i^2=9\times(-1)=-9.$$

**Étape 2 — Conclure par la définition.**
Le carré de $3i$ vaut $-9$ : par définition, $3i$ est donc une racine carrée de $-9$. L'autre racine carrée est $-3i$.

**Étape 3 — Répondre.**
L'affirmation est vraie ; la réponse est oui. On peut aussi vérifier que $(-3i)^2=9i^2=-9$ : les deux racines carrées de $-9$ sont bien $3i$ et $-3i$.

> **Conclusion.** La réponse est : oui, $3i$ est une racine carrée de $-9$.`,
    r`**Étape 1 — Utiliser le cas $\alpha>0$.**
Le réel $16$ est strictement positif. Pour $\alpha>0$, les deux racines carrées de $\alpha$ sont $\sqrt\alpha$ et $-\sqrt\alpha$.

**Étape 2 — Les expliciter.**
Ici $\sqrt{16}=4$, donc les racines carrées de $16$ sont $4$ et $-4$.

**Étape 3 — Compter.**
Il y a exactement deux racines carrées distinctes, $4$ et $-4$, car $4\neq-4$.

> **Conclusion.** Le réel $16$ possède $\boxed{2}$ racines carrées distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Utiliser le cas $\alpha<0$.**
Le réel $-9$ est strictement négatif. Pour $\alpha<0$, les racines carrées de $\alpha$ sont $i\sqrt{-\alpha}$ et $-i\sqrt{-\alpha}$.

**Étape 2 — Calculer.**
Ici $-\alpha=9$ et $\sqrt9=3$, donc les racines carrées de $-9$ sont $3i$ et $-3i$.

**Étape 3 — Éliminer les distracteurs.**
A donne les racines de $9$, C oublie la racine de $9$ et écrit $9i$, D utilise $\sqrt3$ au lieu de $3$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $3i$ et $-3i$ ».`,
    r`**Étape 1 — Utiliser le cas $\alpha<0$.**
Pour $\alpha=-16<0$, les racines carrées sont $i\sqrt{16}$ et $-i\sqrt{16}$, c'est-à-dire $4i$ et $-4i$.

**Étape 2 — Choisir la racine demandée.**
La racine carrée dont la partie imaginaire est positive est $z=4i$, car sa partie imaginaire vaut $4>0$.

**Étape 3 — Contrôler.**
$(4i)^2=16i^2=-16$. La partie imaginaire demandée vaut donc $4$.

> **Conclusion.** La partie imaginaire de cette racine carrée vaut $\boxed{4}$.`,
    r`**Étape 1 — Écrire l'équation.**
Résoudre $z^2=-7$ revient à chercher les racines carrées du réel négatif $-7$.

**Étape 2 — Appliquer la règle.**
Pour $\alpha=-7<0$, les racines carrées sont $i\sqrt7$ et $-i\sqrt7$, car $(i\sqrt7)^2=7i^2=-7$.

**Étape 3 — Éliminer les distracteurs.**
A donne les racines de $7$, B utilise $7$ au lieu de $\sqrt7$ et D écrit une racine carrée d'un négatif sans $i$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $i\sqrt7$ et $-i\sqrt7$ ».`,
    r`**Étape 1 — Traiter le cas $\alpha=0$.**
Le réel $0$ est le seul nombre complexe dont le carré est nul : $z^2=0$ équivaut à $z\times z=0$, donc $z=0$.

**Étape 2 — Compter les racines distinctes.**
Il n'y a qu'une seule racine carrée, $0$. Les deux facteurs donnent le même nombre : la racine est double.

**Étape 3 — Comparer avec $\alpha\neq0$.**
Un réel non nul possède deux racines carrées distinctes ; le réel $0$ n'en possède qu'une.

> **Conclusion.** Le réel $0$ possède $\boxed{1}$ racine carrée distincte.`,
    r`**Étape 1 — Raisonner sur le signe d'un carré réel.**
Soit $x$ un nombre réel. Alors $x^2\geq0$ : le carré d'un réel est toujours positif ou nul.

**Étape 2 — Appliquer à $-5$.**
L'équation $x^2=-5$ n'a donc aucune solution réelle, car $-5<0$. Les racines carrées de $-5$ sont $i\sqrt5$ et $-i\sqrt5$, qui ne sont pas réelles.

**Étape 3 — Conclure.**
Les racines carrées de $-5$ ne sont pas des nombres réels ; la réponse est non.

> **Conclusion.** La réponse est : non, les racines carrées de $-5$ ne sont pas réelles.`,
    r`**Étape 1 — Écrire les racines carrées de $-25$.**
Le réel $-25$ est négatif, donc ses racines carrées sont $i\sqrt{25}=5i$ et $-5i$.

**Étape 2 — Lire la partie réelle.**
Les nombres $5i$ et $-5i$ s'écrivent $0+5i$ et $0-5i$. Leur partie réelle est donc $0$.

**Étape 3 — Contrôler.**
On a bien $(5i)^2=25i^2=-25$ et $(-5i)^2=-25$. Les deux racines sont des imaginaires purs.

> **Conclusion.** La partie réelle des racines carrées de $-25$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Appliquer la règle du réel négatif.**
Pour $\alpha=-49<0$, les racines carrées sont $i\sqrt{49}=7i$ et $-7i$.

**Étape 2 — Choisir la racine demandée.**
La racine dont la partie imaginaire est positive est $z=7i$, car sa partie imaginaire vaut $7>0$.

**Étape 3 — Contrôler.**
$(7i)^2=49i^2=-49$. La partie imaginaire cherchée est $7$.

> **Conclusion.** La partie imaginaire de cette racine carrée vaut $\boxed{7}$.`,
    r`**Étape 1 — Résoudre $z^2=\alpha$ pour $\alpha>0$.**
Si $\alpha>0$, alors $\alpha=(\sqrt\alpha)^2=(-\sqrt\alpha)^2$. Les nombres $\sqrt\alpha$ et $-\sqrt\alpha$ sont donc racines carrées de $\alpha$.

**Étape 2 — Utiliser l'équation factorisée.**
$$z^2=\alpha \iff (z-\sqrt\alpha)(z+\sqrt\alpha)=0 \iff z=\sqrt\alpha \text{ ou } z=-\sqrt\alpha.$$
Il n'y a pas d'autre solution.

**Étape 3 — Éliminer les distracteurs.**
A donne les racines de $-\alpha$, B et C confondent avec $\alpha$ ou $\alpha^2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt\alpha$ et $-\sqrt\alpha$ ».`,
    r`**Étape 1 — Élever $i\sqrt{11}$ au carré.**
$$(i\sqrt{11})^2=i^2\times(\sqrt{11})^2=(-1)\times11=-11.$$

**Étape 2 — Conclure.**
Le réel $-11$ est négatif et ses racines carrées sont $i\sqrt{11}$ et $-i\sqrt{11}$, ce que confirme le calcul.

**Étape 3 — Contrôler le signe.**
On a bien utilisé $i^2=-1$ : le carré d'un imaginaire pur est un réel négatif, ce qui est cohérent avec $-11<0$. Donc $z^2=-11$.

> **Conclusion.** On a $z^2=\boxed{-11}$.`,
    r`**Étape 1 — Raisonner sur les réels.**
Pour tout réel $x$, on a $x^2\geq0$. Or $-1<0$.

**Étape 2 — Conclure pour l'équation.**
L'équation $x^2=-1$ n'admet aucune solution réelle. Dans $\mathbb{C}$, elle admet les deux solutions $i$ et $-i$, qui ne sont pas réelles.

**Étape 3 — Répondre.**
$z^2=-1$ n'a pas de solution réelle ; la réponse est non.

> **Conclusion.** La réponse est : non, l'équation $z^2=-1$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Trouver les racines carrées de $-36$.**
Le réel $-36$ est négatif, donc ses racines carrées sont $i\sqrt{36}=6i$ et $-6i$.

**Étape 2 — Choisir la racine demandée.**
La racine dont la partie imaginaire est positive est $z=6i$, qui s'écrit $0+6i$.

**Étape 3 — Lire la partie réelle.**
La partie réelle de $z=6i$ est $0$. On contrôle que $(6i)^2=36i^2=-36$.

> **Conclusion.** La partie réelle de cette racine carrée vaut $\boxed{0}$.`,
    r`**Étape 1 — Utiliser le cas $\alpha<0$.**
Si $\alpha<0$, alors $-\alpha>0$. Le nombre $i\sqrt{-\alpha}$ vérifie
$$\left(i\sqrt{-\alpha}\right)^2=i^2\times(-\alpha)=(-1)\times(-\alpha)=\alpha.$$

**Étape 2 — Obtenir les deux racines.**
L'opposé $-i\sqrt{-\alpha}$ a le même carré $\alpha$. Ce sont les deux racines carrées de $\alpha$, opposées l'une de l'autre.

**Étape 3 — Éliminer les distracteurs.**
B utilise $\sqrt{-\alpha}$ sans $i$, C met $i$ devant $\sqrt\alpha$ qui n'est pas réel, D donne $\alpha$ et $-\alpha$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $i\sqrt{-\alpha}$ et $-i\sqrt{-\alpha}$ ».`,
    r`**Étape 1 — Écrire les racines carrées de $-100$.**
Pour $\alpha=-100<0$, les racines carrées sont $i\sqrt{100}=10i$ et $-10i$.

**Étape 2 — Choisir celle dont la partie imaginaire est positive.**
La racine $10i$ a pour partie imaginaire $10>0$, donc c'est elle qui convient.

**Étape 3 — Contrôler.**
$(10i)^2=100i^2=-100$. La partie imaginaire demandée est bien $10$.

> **Conclusion.** La partie imaginaire de cette racine carrée vaut $\boxed{10}$.`,
    r`**Étape 1 — Identifier le nombre.**
Le nombre $z=\sqrt5$ est le réel positif dont le carré vaut $5$.

**Étape 2 — Calculer $z^2$.**
$$z^2=(\sqrt5)^2=5.$$

**Étape 3 — Contrôler.**
On a bien $\sqrt5\geq0$ et $5>0$ : $\sqrt5$ est donc la racine carrée positive du réel $5$. Son carré vaut $5$. Le nombre $z$ est réel positif, donc son carré est bien un réel positif. D'ailleurs $z$ vérifie aussi $z^2-5=0$.

> **Conclusion.** On a $z^2=\boxed{5}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $\alpha>0$, alors $(\pm\sqrt\alpha)^2=\alpha$ : les racines carrées sont $\pm\sqrt\alpha$, A est vraie. Si $\alpha<0$, alors $-\alpha>0$ et $(\pm i\sqrt{-\alpha})^2=i^2(-\alpha)=\alpha$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
$z^2=0$ donne $z=0$ : C est vraie. Un réel négatif n'a aucune racine carrée réelle, car $x^2\geq0$ pour $x\in\mathbb{R}$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Pour $\alpha>0$, les racines carrées de $\alpha$ sont $\pm\sqrt\alpha$. », la proposition B : « Pour $\alpha<0$, les racines carrées de $\alpha$ sont $\pm i\sqrt{-\alpha}$. » et la proposition C : « Le nombre $0$ possède une seule racine carrée, $0$. ».`,
    r`**Étape 1 — Vérifier A et réfuter B.**
Pour tout réel $x$, $x^2\geq0$, donc $x^2=-4$ n'a pas de solution réelle : A est vraie. Le réel $9>0$ possède deux racines carrées, $3$ et $-3$ : B est fausse.

**Étape 2 — Vérifier C et D.**
$(3i)^2=9i^2=-9$ et $(-3i)^2=-9$ : C est vraie. Pour $\alpha<0$, $(i\sqrt{-\alpha})^2=i^2(-\alpha)=\alpha$ : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ n'admet aucune racine carrée réelle. », la proposition C : « Les racines carrées de $-9$ sont $3i$ et $-3i$. » et la proposition D : « Pour $\alpha<0$, on a $(i\sqrt{-\alpha})^2=\alpha$. ».`,
  ],
  "exp-complexes-algebrique-p8-s0": [
    r`**Étape 1 — Rappeler la forme générale.**
Dans $\mathbb{C}$, une équation du second degré s'écrit $az^2+bz+c=0$ avec $a,b,c\in\mathbb{C}$ et $a\neq0$.

**Étape 2 — Écrire le discriminant.**
On pose $\Delta=b^2-4ac$. C'est un nombre complexe, pas nécessairement réel : il peut être négatif ou avoir une partie imaginaire non nulle.

**Étape 3 — Éliminer les distracteurs.**
B ajoute $4ac$ au lieu de le retrancher, C et D se trompent sur les signes. Seule A donne la bonne formule.

> **Conclusion.** La bonne réponse est la proposition A : « $\Delta=b^2-4ac$ ».`,
    r`**Étape 1 — Identifier $a$, $b$ et $c$.**
Pour $z^2-2z+2=0$, on a $a=1$, $b=-2$ et $c=2$. Attention au signe de $b$ : $b=-2$.

**Étape 2 — Calculer $\Delta=b^2-4ac$.**
$$\Delta=(-2)^2-4\times1\times2=4-8=-4.$$
On a bien $b^2=(-2)^2=4$ et non $-4$.

**Étape 3 — Interpréter.**
Le discriminant est un réel strictement négatif : dans $\mathbb{C}$, l'équation admet tout de même deux solutions, qui seront conjuguées.

> **Conclusion.** Le discriminant vaut $\boxed{-4}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Soit $\delta$ une racine carrée de $\Delta$. Les solutions de $az^2+bz+c=0$ sont $z_1=\dfrac{-b-\delta}{2a}$ et $z_2=\dfrac{-b+\delta}{2a}$.

**Étape 2 — Comparer les deux solutions.**
Leur différence est $z_2-z_1=\dfrac{2\delta}{2a}=\dfrac{\delta}{a}$. Si $\Delta\neq0$, alors $\delta\neq0$ (car $\delta^2=\Delta$), donc $z_2-z_1\neq0$.

**Étape 3 — Conclure.**
Les deux solutions sont distinctes ; la réponse est oui.

> **Conclusion.** La réponse est : oui, si $\Delta\neq0$, l'équation admet exactement deux solutions distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2z+2=0$, $a=1$, $b=-2$, $c=2$, donc
$$\Delta=(-2)^2-4\times1\times2=4-8=-4.$$

**Étape 2 — Choisir une racine carrée de $\Delta$.**
Une racine carrée de $-4$ est $\delta=2i$, car $(2i)^2=4i^2=-4$.

**Étape 3 — Appliquer les formules.**
$$z=\frac{2\pm2i}{2}=1\pm i.$$
La solution de partie imaginaire positive est $1+i$, de partie imaginaire $1$.

> **Conclusion.** La partie imaginaire demandée vaut $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la racine double.**
Si $\Delta=0$, alors $\delta=0$ est la seule racine carrée de $\Delta$. Les formules $z=\dfrac{-b\pm\delta}{2a}$ donnent toutes deux $z_0=\dfrac{-b}{2a}$.

**Étape 2 — Vérifier par la forme canonique.**
L'équation s'écrit $a\left(z+\dfrac{b}{2a}\right)^2=0$, donc $z=-\dfrac{b}{2a}$ est l'unique solution, dite double.

**Étape 3 — Éliminer les distracteurs.**
A exclut toute solution, C annonce deux solutions distinctes, D omet le signe moins. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « une solution double $z_0=-\dfrac{b}{2a}$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Dans $z^2+z+1=0$, le coefficient de $z^2$ vaut $a=1$, celui de $z$ vaut $b=1$ et le terme constant vaut $c=1$.

**Étape 2 — Calculer $\Delta$.**
$$\Delta=b^2-4ac=1^2-4\times1\times1=1-4=-3.$$
On contrôle que $1-4=-3$.

**Étape 3 — Interpréter.**
Le discriminant $-3$ est réel négatif. Ses racines carrées dans $\mathbb{C}$ sont $i\sqrt3$ et $-i\sqrt3$, ce qui donnera deux solutions conjuguées.

> **Conclusion.** Le discriminant vaut $\boxed{-3}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+z+1=0$, $\Delta=1^2-4\times1\times1=-3$.

**Étape 2 — Choisir $\delta$.**
Une racine carrée de $-3$ est $\delta=i\sqrt3$, car $(i\sqrt3)^2=3i^2=-3$.

**Étape 3 — Appliquer la formule.**
$$z=\frac{-1\pm i\sqrt3}{2}.$$
Les solutions sont donc $\dfrac{-1+i\sqrt3}{2}$ et $\dfrac{-1-i\sqrt3}{2}$. Seule C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{-1\pm i\sqrt3}{2}$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+2z+5=0$, on a $a=1$, $b=2$, $c=5$, donc
$$\Delta=2^2-4\times1\times5=4-20=-16.$$

**Étape 2 — Choisir $\delta$ et appliquer la formule.**
Une racine carrée de $-16$ est $\delta=4i$. Donc
$$z=\frac{-2\pm4i}{2}=-1\pm2i.$$

**Étape 3 — Lire la partie imaginaire.**
La solution de partie imaginaire positive est $-1+2i$. Sa partie imaginaire vaut $2$.

> **Conclusion.** La partie imaginaire demandée vaut $\boxed{2}$.`,
    r`**Étape 1 — Revenir à la définition.**
Pour $az^2+bz+c=0$ avec $a,b,c\in\mathbb{C}$, on pose $\Delta=b^2-4ac$. Rien n'oblige $b^2$ ou $4ac$ à être réels.

**Étape 2 — Donner un exemple.**
Pour $z^2-(1+i)z+i=0$, on a $\Delta=(1+i)^2-4i=2i-4i=-2i$, qui n'est pas un nombre réel : sa partie imaginaire vaut $-2$.

**Étape 3 — Conclure.**
Le discriminant peut donc être un complexe non réel ; la réponse est oui.

> **Conclusion.** La réponse est : oui, le discriminant $\Delta$ peut être un nombre complexe non réel.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+z+1=0$, on a $a=1$, $b=1$, $c=1$, donc $\Delta=1^2-4\times1\times1=1-4=-3$.

**Étape 2 — Écrire les solutions.**
Avec $\delta=i\sqrt3$, qui vérifie $\delta^2=-3$, on obtient
$$z=\frac{-1\pm i\sqrt3}{2}.$$
Les solutions sont $\dfrac{-1+i\sqrt3}{2}$ et $\dfrac{-1-i\sqrt3}{2}$.

**Étape 3 — Lire la partie réelle.**
La solution de partie imaginaire positive est $\dfrac{-1+i\sqrt3}{2}$, dont la partie réelle vaut $-\dfrac12=-0{,}5$.

> **Conclusion.** La partie réelle demandée vaut $\boxed{-0.5}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-4z+5=0$, $a=1$, $b=-4$, $c=5$, donc
$$\Delta=(-4)^2-4\times1\times5=16-20=-4.$$

**Étape 2 — Résoudre.**
Une racine carrée de $-4$ est $\delta=2i$, donc
$$z=\frac{4\pm2i}{2}=2\pm i.$$

**Étape 3 — Lire la partie imaginaire.**
La solution de partie imaginaire positive est $2+i$, de partie imaginaire $1$.

> **Conclusion.** La partie imaginaire demandée vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2z+4=0$, $a=1$, $b=-2$, $c=4$, donc
$$\Delta=(-2)^2-4\times1\times4=4-16=-12.$$

**Étape 2 — Choisir $\delta$ et résoudre.**
Une racine carrée de $-12$ est $\delta=2i\sqrt3$, car $(2i\sqrt3)^2=-12$. Donc
$$z=\frac{2\pm2i\sqrt3}{2}=1\pm i\sqrt3.$$

**Étape 3 — Éliminer les distracteurs.**
A donne $1\pm2i$, B et C se trompent sur les parties réelles et imaginaires. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $1\pm i\sqrt3$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $z^2-(1+i)z+i=0$, $a=1$, $b=-(1+i)$ et $c=i$.

**Étape 2 — Calculer $\Delta$.**
$$(1+i)^2=2i,\quad \Delta=(1+i)^2-4i=2i-4i=-2i.$$

**Étape 3 — Résoudre.**
Une racine carrée de $-2i$ est $\delta=1-i$. Donc
$$z=\frac{1+i\pm(1-i)}{2}:\quad z_1=1,\quad z_2=i.$$
La solution non réelle est $i$, de partie imaginaire $1$.

> **Conclusion.** La partie imaginaire demandée vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2iz-1=0$, $a=1$, $b=-2i$, $c=-1$, donc
$$\Delta=(-2i)^2-4\times1\times(-1)=-4+4=0.$$

**Étape 2 — Utiliser le théorème.**
Comme $\Delta=0$, l'équation admet une solution double $z_0=-\dfrac{b}{2a}=\dfrac{2i}{2}=i$.

**Étape 3 — Conclure.**
Il n'y a qu'une seule solution, $z_0=i$, et non deux solutions distinctes. La réponse est non.

> **Conclusion.** La réponse est : non, l'équation $z^2-2iz-1=0$ admet une solution double et non deux solutions distinctes.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2iz-1=0$, on a $a=1$, $b=-2i$ et $c=-1$, donc
$$\Delta=(-2i)^2-4\times1\times(-1)=-4+4=0.$$

**Étape 2 — Appliquer la formule de la racine double.**
Si $\Delta=0$, l'unique solution est
$$z_0=-\frac{b}{2a}=-\frac{-2i}{2}=i.$$

**Étape 3 — Lire la partie imaginaire.**
Le nombre $z_0=i$ s'écrit $0+i$ : sa partie imaginaire vaut $1$. On peut contrôler que $i^2-2i\times i-1=-1+2-1=0$.

> **Conclusion.** La solution double est $i$, de partie imaginaire $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la forme canonique.**
Pour $a\neq0$, on écrit
$$az^2+bz+c=a\left[\left(z+\frac{b}{2a}\right)^2-\frac{\Delta}{4a^2}\right].$$

**Étape 2 — Résoudre avec $\delta$.**
L'équation équivaut à $\left(z+\dfrac{b}{2a}\right)^2=\left(\dfrac{\delta}{2a}\right)^2$, donc $z+\dfrac{b}{2a}=\pm\dfrac{\delta}{2a}$, c'est-à-dire $z=\dfrac{-b\pm\delta}{2a}$.

**Étape 3 — Éliminer les distracteurs.**
B omet le signe moins devant $b$, C oublie le facteur $a$ au dénominateur, D oublie le $2$ au dénominateur. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{-b\pm\delta}{2a}$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-(2+2i)z+4i=0$, on a $a=1$, $b=-(2+2i)$, $c=4i$, donc
$$\Delta=(2+2i)^2-16i=8i-16i=-8i.$$

**Étape 2 — Choisir $\delta$ et résoudre.**
Une racine carrée de $-8i$ est $\delta=2-2i$. Donc
$$z=\frac{2+2i\pm(2-2i)}{2}:\quad z_1=2,\quad z_2=2i.$$

**Étape 3 — Lire la partie imaginaire de la solution non réelle.**
La solution non réelle est $z_2=2i$, de partie imaginaire $2$.

> **Conclusion.** La partie imaginaire demandée vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-(2+i)z+(1+i)=0$, on a $a=1$, $b=-(2+i)$, $c=1+i$, donc
$$\Delta=(2+i)^2-4(1+i)=(3+4i)-(4+4i)=-1.$$

**Étape 2 — Résoudre.**
Une racine carrée de $-1$ est $\delta=i$, donc
$$z=\frac{2+i\pm i}{2}:\quad z_1=1+i,\quad z_2=1.$$

**Étape 3 — Lire la partie imaginaire.**
La solution non réelle est $z_1=1+i$, de partie imaginaire $1$.

> **Conclusion.** La partie imaginaire demandée vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
Pour $a,b,c\in\mathbb{C}$, $\Delta=b^2-4ac$ est un complexe qui peut être négatif ou non réel : A est vraie. Si $\Delta=0$, $\delta=0$ et $z=\dfrac{-b}{2a}$ est l'unique solution, double : B est vraie. Si $\delta^2=\Delta$, alors $(-\delta)^2=\delta^2=\Delta$ : D est vraie.

**Étape 2 — Réfuter C.**
Si $\Delta\neq0$, alors $\delta\neq0$ et les deux solutions $z_1=\dfrac{-b-\delta}{2a}$ et $z_2=\dfrac{-b+\delta}{2a}$ sont distinctes : elles ne sont pas confondues. C est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Dans $\mathbb{C}$, le discriminant $\Delta=b^2-4ac$ peut être négatif ou non réel. », la proposition B : « Si $\Delta=0$, l'équation $az^2+bz+c=0$ admet une solution double $z_0=-\dfrac{b}{2a}$. » et la proposition D : « Si $\delta$ est une racine carrée de $\Delta$, alors $-\delta$ en est aussi une. ».`,
    r`**Étape 1 — Calculer le discriminant et résoudre.**
Pour $z^2-2z+2=0$, $\Delta=(-2)^2-4\times1\times2=-4$. Avec $\delta=2i$,
$$z=\frac{2\pm2i}{2}=1\pm i.$$
Donc A et C sont vraies.

**Étape 2 — Vérifier B et D.**
L'équation admet bien deux solutions dans $\mathbb{C}$, $1+i$ et $1-i$ : B est fausse. Leur somme vaut $(1+i)+(1-i)=2=-\dfrac{b}{a}$ : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Son discriminant vaut $\Delta=-4$. », la proposition C : « Ses solutions dans $\mathbb{C}$ sont $1+i$ et $1-i$. » et la proposition D : « La somme de ses solutions vaut $2$. ».`,
  ],
  "exp-complexes-algebrique-p8-s1": [
    r`**Étape 1 — Énoncer les formules.**
Pour $az^2+bz+c=0$ avec $a\neq0$, si $z_1$ et $z_2$ sont les deux solutions comptées avec multiplicité :
$$z_1+z_2=-\frac ba,\qquad z_1z_2=\frac ca.$$

**Étape 2 — Retrouver la somme et le produit par le calcul.**
Avec $z_1=\dfrac{-b-\delta}{2a}$ et $z_2=\dfrac{-b+\delta}{2a}$, on a $z_1+z_2=\dfrac{-2b}{2a}=-\dfrac ba$ et $z_1z_2=\dfrac{b^2-\delta^2}{4a^2}=\dfrac{b^2-\Delta}{4a^2}=\dfrac ca$.

**Étape 3 — Éliminer les distracteurs.**
B, C et D se trompent sur les signes ou échangent somme et produit. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $z_1+z_2=-\dfrac ba$ et $z_1z_2=\dfrac ca$ ».`,
    r`**Étape 1 — Identifier $a$, $b$, $c$.**
Pour $z^2-5z+6=0$, on a $a=1$, $b=-5$ et $c=6$.

**Étape 2 — Appliquer la formule de la somme.**
$$z_1+z_2=-\frac ba=-\frac{-5}{1}=5.$$
On contrôle : les solutions sont $2$ et $3$, et $2+3=5$.

**Étape 3 — Vérifier le produit.**
$z_1z_2=\dfrac ca=6$, et $2\times3=6$ : c'est cohérent. La somme $5$ est bien l'opposé du coefficient de $z$ divisé par $a$, soit $-\dfrac{-5}{1}=5$.

> **Conclusion.** La somme des solutions vaut $\boxed{5}$.`,
    r`**Étape 1 — Remplacer $z$ par $2$.**
Dans $z^2-(3+i)z+(2+2i)$, on remplace $z$ par $2$ :
$$2^2-(3+i)\times2+(2+2i)=4-6-2i+2+2i.$$

**Étape 2 — Réduire.**
Les parties réelles donnent $4-6+2=0$ et les parties imaginaires $-2i+2i=0$. Le résultat est donc $0$.

**Étape 3 — Conclure.**
L'égalité est vérifiée : $2$ est bien solution de l'équation. La réponse est oui.

> **Conclusion.** La réponse est : oui, $2$ est solution de l'équation $z^2-(3+i)z+(2+2i)=0$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $z^2-4z+3=0$, on a $a=1$, $b=-4$ et $c=3$.

**Étape 2 — Appliquer la formule du produit.**
$$z_1z_2=\frac ca=\frac31=3.$$

**Étape 3 — Contrôler.**
L'équation se factorise en $(z-1)(z-3)=0$, de solutions $1$ et $3$, et $1\times3=3$. Le produit vaut bien $3$. On peut aussi calculer $\Delta=(-4)^2-4\times1\times3=16-12=4$ pour retrouver les racines $1$ et $3$.

> **Conclusion.** Le produit des solutions vaut $\boxed{3}$.`,
    r`**Étape 1 — Développer le produit.**
Si $z_1$ et $z_2$ sont les racines de $az^2+bz+c$, alors
$$a(z-z_1)(z-z_2)=a\left(z^2-(z_1+z_2)z+z_1z_2\right).$$

**Étape 2 — Remplacer somme et produit.**
Comme $z_1+z_2=-\dfrac ba$ et $z_1z_2=\dfrac ca$, on obtient $a\left(z^2+\dfrac ba z+\dfrac ca\right)=az^2+bz+c$.

**Étape 3 — Éliminer les distracteurs.**
A a des signes faux dans les facteurs, C oublie le facteur $a$ et D écrit une somme. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $a(z-z_1)(z-z_2)$ ».`,
    r`**Étape 1 — Calculer la somme des solutions.**
Pour $z^2-(3+i)z+(2+2i)=0$, on a $a=1$, $b=-(3+i)$ et $c=2+2i$, donc
$$z_1+z_2=-\frac ba=3+i.$$

**Étape 2 — Trouver $z_2$.**
On sait que $z_1=2$, donc $z_2=(3+i)-2=1+i$.

**Étape 3 — Lire la partie imaginaire et contrôler.**
La partie imaginaire de $z_2=1+i$ vaut $1$. On contrôle le produit : $2(1+i)=2+2i=c$. C'est cohérent.

> **Conclusion.** La partie imaginaire de l'autre solution vaut $\boxed{1}$.`,
    r`**Étape 1 — Écrire la forme factorisée.**
Si $z_1$ et $z_2$ sont les racines de $z^2-5z+6$, alors
$$z^2-5z+6=(z-z_1)(z-z_2)$$
car le coefficient de $z^2$ vaut $a=1$.

**Étape 2 — Remplacer les racines.**
Les solutions sont $z_1=2$ et $z_2=3$, donc
$$z^2-5z+6=(z-2)(z-3).$$

**Étape 3 — Éliminer les distracteurs.**
A donne $(z+2)(z+3)=z^2+5z+6$, B et D ont un signe faux sur un facteur. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(z-2)(z-3)$ ».`,
    r`**Étape 1 — Calculer la somme avec multiplicité.**
Pour $z^2-2(1+i)z+2i=0$, on a $a=1$ et $b=-2(1+i)$, donc
$$z_1+z_2=-\frac ba=2(1+i).$$

**Étape 2 — Utiliser $\Delta=0$.**
Le discriminant vaut $4(1+i)^2-8i=8i-8i=0$. Il y a une solution double $z_0$, comptée deux fois : $2z_0=2(1+i)$.

**Étape 3 — Lire la partie imaginaire.**
Ainsi $z_0=1+i$, dont la partie imaginaire vaut $1$. On contrôle que $z_0^2=2i=c$ et que $(z-1-i)^2=z^2-2(1+i)z+2i$.

> **Conclusion.** La partie imaginaire de la solution double vaut $\boxed{1}$.`,
    r`**Étape 1 — Développer $(z-i)^2$.**
$$(z-i)^2=z^2-2iz+i^2=z^2-2iz-1.$$

**Étape 2 — Comparer à l'équation.**
On retrouve exactement $z^2-2iz-1$. Donc $z^2-2iz-1=0$ équivaut à $(z-i)^2=0$, soit $z=i$.

**Étape 3 — Conclure.**
La factorisation annoncée est correcte et $i$ est bien la solution double. La réponse est oui. On peut vérifier que $\Delta=(-2i)^2-4\times1\times(-1)=-4+4=0$, ce qui confirme la racine double.

> **Conclusion.** La réponse est : oui, $z^2-2iz-1=(z-i)^2$ et $i$ est une solution double.`,
    r`**Étape 1 — Appliquer la formule du produit.**
Pour $z^2-(3+i)z+(2+2i)=0$, on a $a=1$ et $c=2+2i$, donc
$$z_1z_2=\frac ca=2+2i.$$

**Étape 2 — Vérifier avec les solutions.**
Les solutions sont $z_1=2$ et $z_2=1+i$, et $2(1+i)=2+2i$.

**Étape 3 — Lire la partie imaginaire.**
Le produit vaut $2+2i$ : sa partie imaginaire est $2$. On peut aussi le vérifier avec $z_1=2$ et $z_2=1+i$ : $2(1+i)=2+2i$, dont la partie imaginaire est le coefficient de $i$.

> **Conclusion.** La partie imaginaire du produit des solutions vaut $\boxed{2}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2z^2-6z+4=0$, on a $a=2$, $b=-6$ et $c=4$.

**Étape 2 — Appliquer la formule de la somme.**
$$z_1+z_2=-\frac ba=-\frac{-6}{2}=3.$$

**Étape 3 — Contrôler.**
En divisant par $2$, l'équation devient $z^2-3z+2=0$, de solutions $1$ et $2$, et $1+2=3$. C'est cohérent. On peut aussi calculer $\Delta=(-6)^2-4\times2\times4=36-32=4$, d'où les racines $\dfrac{6\pm2}{4}$, soit $1$ et $2$.

> **Conclusion.** La somme des solutions vaut $\boxed{3}$.`,
    r`**Étape 1 — Écrire la factorisation générale.**
Pour $az^2+bz+c$ de racines $z_1$ et $z_2$,
$$az^2+bz+c=a(z-z_1)(z-z_2).$$

**Étape 2 — Appliquer à $2z^2-6z+4$.**
Ici $a=2$ et les solutions sont $z_1=1$ et $z_2=2$, donc
$$2z^2-6z+4=2(z-1)(z-2).$$

**Étape 3 — Éliminer les distracteurs.**
A oublie le facteur $a=2$, B a des signes faux, C a un signe faux sur le second facteur. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2(z-1)(z-2)$ ».`,
    r`**Étape 1 — Appliquer la formule du produit.**
Pour $z^2-2(1+i)z+2i=0$, on a $a=1$ et $c=2i$, donc
$$z_1z_2=\frac ca=2i.$$

**Étape 2 — Vérifier avec la solution double.**
La solution double est $z_0=1+i$, et $z_0^2=1+2i+i^2=2i$. Donc le produit compté avec multiplicité vaut bien $2i$.

**Étape 3 — Lire la partie réelle.**
Le nombre $2i$ s'écrit $0+2i$ : sa partie réelle est $0$.

> **Conclusion.** La partie réelle du produit des solutions vaut $\boxed{0}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $z^2-5z+6=0$, on a $a=1$, $b=-5$ et $c=6$.

**Étape 2 — Calculer le produit.**
$$z_1z_2=\frac ca=\frac61=6.$$

**Étape 3 — Contrôler avec les solutions.**
Les solutions sont $2$ et $3$, et $2\times3=6$. Le produit vaut bien $6$ ; la réponse est oui. On peut aussi calculer $\Delta=(-5)^2-4\times1\times6=25-24=1$ pour retrouver ces deux racines $2$ et $3$.

> **Conclusion.** La réponse est : oui, le produit des solutions de $z^2-5z+6=0$ vaut $6$.`,
    r`**Étape 1 — Calculer la somme des solutions.**
Pour $z^2-(4-i)z+(3-i)=0$, on a $a=1$ et $b=-(4-i)$, donc
$$z_1+z_2=4-i.$$

**Étape 2 — Trouver l'autre solution.**
On sait que $z_1=1$, donc $z_2=(4-i)-1=3-i$.

**Étape 3 — Lire la partie imaginaire et contrôler.**
La partie imaginaire de $z_2=3-i$ vaut $-1$. On contrôle le produit : $1\times(3-i)=3-i=c$.

> **Conclusion.** La partie imaginaire de l'autre solution vaut $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier les racines.**
Pour $z^2-(3+i)z+(2+2i)=0$, la somme des racines est $3+i$ et le produit $2+2i$. Les nombres $2$ et $1+i$ ont pour somme $3+i$ et pour produit $2(1+i)=2+2i$.

**Étape 2 — Écrire la factorisation.**
Comme $a=1$,
$$z^2-(3+i)z+(2+2i)=(z-2)(z-1-i).$$

**Étape 3 — Éliminer les distracteurs.**
B a des signes faux, C et D se trompent sur le signe de la partie imaginaire du second facteur. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(z-2)(z-1-i)$ ».`,
    r`**Étape 1 — Calculer la somme des solutions.**
Pour $3z^2-3(2+i)z+3(1+i)=0$, on a $a=3$ et $b=-3(2+i)$, donc
$$z_1+z_2=-\frac ba=\frac{3(2+i)}{3}=2+i.$$

**Étape 2 — En déduire la partie imaginaire.**
La somme des solutions vaut $2+i$, dont la partie imaginaire est $1$.

**Étape 3 — Contrôler.**
Le produit vaut $\dfrac ca=1+i$. Les nombres $1$ et $1+i$ ont pour somme $2+i$ et pour produit $1+i$ : ce sont bien les solutions.

> **Conclusion.** La partie imaginaire de la somme des solutions vaut $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule du produit.**
Pour $z^2-2z+5=0$, on a $a=1$, $b=-2$ et $c=5$, donc
$$z_1z_2=\frac ca=5.$$

**Étape 2 — Vérifier avec les solutions conjuguées.**
Les solutions sont $1+2i$ et $1-2i$ :
$$(1+2i)(1-2i)=1^2-(2i)^2=1+4=5.$$

**Étape 3 — Conclure.**
Le produit vaut bien $5$. On peut aussi remarquer que $z_1$ et $z_2$ sont conjugués : leur produit est le carré du module de $1+2i$, soit $|1+2i|^2=1^2+2^2=5$.

> **Conclusion.** Le produit des solutions vaut $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A et B.**
Avec $z_1=\dfrac{-b-\delta}{2a}$ et $z_2=\dfrac{-b+\delta}{2a}$, on a $z_1+z_2=\dfrac{-2b}{2a}=-\dfrac ba$ : A est vraie. Le produit donne $z_1z_2=\dfrac{b^2-\delta^2}{4a^2}=\dfrac{b^2-\Delta}{4a^2}=\dfrac{4ac}{4a^2}=\dfrac ca$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
En développant $a(z-z_1)(z-z_2)=a(z^2-(z_1+z_2)z+z_1z_2)=az^2+bz+c$ : C est vraie. Le produit vaut $\dfrac ca$ et non $-\dfrac ca$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « On a $z_1+z_2=-\dfrac ba$. », la proposition B : « On a $z_1z_2=\dfrac ca$. » et la proposition C : « On a $az^2+bz+c=a(z-z_1)(z-z_2)$. ».`,
    r`**Étape 1 — Vérifier A et B.**
$2+(1+i)=3+i=-\dfrac ba$ et $2(1+i)=2+2i=\dfrac ca$ pour $a=1$, $b=-(3+i)$, $c=2+2i$ : $2$ et $1+i$ sont les solutions, A est vraie, et B est vraie.

**Étape 2 — Vérifier C et D.**
Comme $a=1$ et $z_1=2$, $z_2=1+i$, on a $z^2-(3+i)z+(2+2i)=(z-2)(z-1-i)$ : D est vraie et C (qui écrit $z-1+i$) est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Ses solutions sont $2$ et $1+i$. », la proposition B : « La somme de ses solutions vaut $3+i$ et leur produit vaut $2+2i$. » et la proposition D : « On a $z^2-(3+i)z+(2+2i)=(z-2)(z-1-i)$. ».`,
  ],
  "exp-complexes-algebrique-p8-s2": [
    r`**Étape 1 — Factoriser $z^4-1$.**
On reconnaît une différence de deux carrés :
$$z^4-1=(z^2-1)(z^2+1).$$

**Étape 2 — Factoriser chaque facteur.**
$z^2-1=(z-1)(z+1)$ et $z^2+1=(z-i)(z+i)$, car $i^2=-1$. Donc
$$z^4-1=(z-1)(z+1)(z-i)(z+i).$$

**Étape 3 — Lire les solutions et éliminer les distracteurs.**
Les solutions de $z^4=1$ sont $1,-1,i,-i$. B, C et D oublient des solutions. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1$, $-1$, $i$ et $-i$ ».`,
    r`**Étape 1 — Factoriser $z^4-1$.**
$$z^4-1=(z^2-1)(z^2+1)=(z-1)(z+1)(z-i)(z+i).$$

**Étape 2 — Résoudre $z^4=1$.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc
$$z=1,\quad z=-1,\quad z=i,\quad z=-i.$$

**Étape 3 — Compter les solutions distinctes.**
Les quatre nombres $1,-1,i,-i$ sont deux à deux distincts : l'équation admet quatre solutions distinctes.

> **Conclusion.** L'équation $z^4=1$ admet $\boxed{4}$ solutions distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Calculer $i^4$.**
On sait que $i^2=-1$, donc
$$i^4=(i^2)^2=(-1)^2=1.$$

**Étape 2 — Conclure par définition.**
Le nombre $i$ vérifie $i^4=1$ : c'est donc une solution de l'équation $z^4=1$ (les autres sont $1$, $-1$ et $-i$).

**Étape 3 — Répondre.**
L'égalité $i^4=1$ est vérifiée ; la réponse est oui. On peut aussi écrire $i^3=-i$, donc $i^4=i\times(-i)=-i^2=1$, ce qui confirme le calcul.

> **Conclusion.** La réponse est : oui, $i^4=1$ donc $i$ est solution de $z^4=1$.`,
    r`**Étape 1 — Factoriser $z^3-8$.**
On reconnaît $a^3-b^3$ avec $a=z$ et $b=2$ :
$$z^3-8=(z-2)(z^2+2z+4).$$

**Étape 2 — Résoudre les deux facteurs.**
$z-2=0$ donne $z=2$. Le trinôme $z^2+2z+4$ a pour discriminant $\Delta=4-16=-12$, donc deux solutions non réelles $\dfrac{-2\pm2i\sqrt3}{2}=-1\pm i\sqrt3$.

**Étape 3 — Compter.**
Les trois solutions $2$, $-1+i\sqrt3$ et $-1-i\sqrt3$ sont distinctes : il y en a trois.

> **Conclusion.** L'équation $z^3=8$ admet $\boxed{3}$ solutions distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Reconnaître $z^4-1$.**
$$z^4-1=(z^2)^2-1^2=(z^2-1)(z^2+1).$$

**Étape 2 — Vérifier la factorisation.**
En développant, $(z^2-1)(z^2+1)=z^4+z^2-z^2-1=z^4-1$. Les facteurs $z^2-1$ et $z^2+1$ ne sont pas égaux : $z^2+1$ ne se factorise pas en $(z^2-1)$.

**Étape 3 — Éliminer les distracteurs.**
A donne $(z^2-1)^2=z^4-2z^2+1$, C donne $z^4+2z^2+1$, D donne $z^4-4z^3+6z^2-4z+1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(z^2-1)(z^2+1)$ ».`,
    r`**Étape 1 — Factoriser $z^4+z^2+1$.**
On remarque que
$$z^4+z^2+1=(z^2+z+1)(z^2-z+1).$$

**Étape 2 — Résoudre chaque trinôme.**
$z^2+z+1=0$ a pour solutions $\dfrac{-1\pm i\sqrt3}{2}$ et $z^2-z+1=0$ a pour solutions $\dfrac{1\pm i\sqrt3}{2}$.

**Étape 3 — Compter.**
Les quatre nombres obtenus sont deux à deux distincts, donc l'équation admet quatre solutions distinctes. On peut aussi noter que $z^4+z^2+1=\dfrac{z^6-1}{z^2-1}$.

> **Conclusion.** L'équation $z^4+z^2+1=0$ admet $\boxed{4}$ solutions distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Développer $(z^2+z+1)(z^2-z+1)$.**
$$(z^2+z+1)(z^2-z+1)=(z^2+1)^2-z^2=z^4+2z^2+1-z^2=z^4+z^2+1.$$

**Étape 2 — Résoudre.**
Les racines viennent de $z^2+z+1=0$ et $z^2-z+1=0$, ce qui donne des solutions non réelles conjuguées.

**Étape 3 — Éliminer les distracteurs.**
A développerait $(z^2+z+1)^2$, B donnerait $(z^2+1)^2=z^4+2z^2+1$, D donnerait $z^4-1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(z^2+z+1)(z^2-z+1)$ ».`,
    r`**Étape 1 — Poser $t=z^2$ pour $z^4-5z^2+4=0$.**
On obtient $t^2-5t+4=0$, dont les solutions sont $t=1$ et $t=4$ (car $1+4=5$ et $1\times4=4$).

**Étape 2 — Revenir à $z$.**
$z^2=1$ donne $z=\pm1$ et $z^2=4$ donne $z=\pm2$. Les solutions sont donc $1,-1,2,-2$.

**Étape 3 — Lire la plus grande solution réelle.**
Les quatre solutions $1,-1,2,-2$ sont réelles. La plus grande d'entre elles est $2$, car $2>1>-1>-2$. Les solutions non réelles éventuelles n'existent pas ici.

> **Conclusion.** La plus grande solution réelle vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer $j^2$.**
Pour $j=\dfrac{-1+i\sqrt3}{2}$,
$$j^2=\frac{(-1)^2+2(-1)(i\sqrt3)+(i\sqrt3)^2}{4}=\frac{1-2i\sqrt3-3}{4}=\frac{-2-2i\sqrt3}{4}=\frac{-1-i\sqrt3}{2}.$$

**Étape 2 — Calculer $j^2+j+1$.**
On reconnaît que $j^2=\overline{j}$ et que $j+\overline{j}=-1$. Donc $j^2+j+1=-1+1=0$.

**Étape 3 — Conclure.**
L'égalité est vérifiée ; la réponse est oui.

> **Conclusion.** La réponse est : oui, $j=\dfrac{-1+i\sqrt3}{2}$ vérifie $j^2+j+1=0$.`,
    r`**Étape 1 — Factoriser le membre de gauche.**
Pour tout $z\in\mathbb{C}$,
$$z^4+2z^2+1=(z^2+1)^2.$$

**Étape 2 — Résoudre dans $\mathbb{C}$.**
$(z^2+1)^2=0$ équivaut à $z^2+1=0$, soit $z^2=-1$ : les solutions sont $z=i$ et $z=-i$, toutes deux non réelles.

**Étape 3 — Compter les solutions réelles.**
Aucune des solutions $i$ et $-i$ n'est réelle : le nombre de solutions réelles est $0$.

> **Conclusion.** L'équation $z^4+2z^2+1=0$ admet $\boxed{0}$ solution réelle.`,
    r`**Étape 1 — Poser $t=z^2$.**
L'équation $z^4-5z^2+4=0$ devient $t^2-5t+4=0$, de solutions $t=1$ et $t=4$.

**Étape 2 — Résoudre $z^2=t$.**
$z^2=1$ donne $z=1$ ou $z=-1$ ; $z^2=4$ donne $z=2$ ou $z=-2$.

**Étape 3 — Compter les solutions réelles distinctes.**
Les quatre nombres $1,-1,2,-2$ sont réels et distincts : il y a quatre solutions réelles distinctes.

> **Conclusion.** L'équation $z^4-5z^2+4=0$ admet $\boxed{4}$ solutions réelles distinctes.`,
    r`**Étape 1 — Factoriser $z^4-16$.**
$$z^4-16=(z^2-4)(z^2+4)=(z-2)(z+2)(z^2+4).$$

**Étape 2 — Résoudre $z^2+4=0$.**
On a $z^2=-4$, donc $z=2i$ ou $z=-2i$.

**Étape 3 — Éliminer les distracteurs.**
Les solutions sont $2,-2,2i,-2i$. On vérifie que $(2i)^4=16i^4=16$. A en oublie deux, B en oublie une et C confond $z^4=16$ avec $z=4$ ou $-4$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2$, $-2$, $2i$ et $-2i$ ».`,
    r`**Étape 1 — Factoriser $z^3-8$.**
$$z^3-8=(z-2)(z^2+2z+4).$$

**Étape 2 — Résoudre le trinôme.**
Pour $z^2+2z+4=0$, $\Delta=2^2-4\times1\times4=4-16=-12$. Avec $\delta=2i\sqrt3$,
$$z=\frac{-2\pm2i\sqrt3}{2}=-1\pm i\sqrt3.$$

**Étape 3 — Lire la partie réelle.**
Les solutions sont $2$ et $-1\pm i\sqrt3$. La solution non réelle de partie imaginaire positive est $-1+i\sqrt3$, de partie réelle $-1$.

> **Conclusion.** La partie réelle demandée vaut $\boxed{-1}$.`,
    r`**Étape 1 — Raisonner par changement de variable.**
Posons $t=z^2$. L'équation $z^4+z^2+1=0$ devient $t^2+t+1=0$.

**Étape 2 — Supposer $z$ réel.**
Si $z$ est réel, alors $t=z^2\geq0$. Or pour $t\geq0$, on a $t^2+t+1\geq1>0$, donc l'équation $t^2+t+1=0$ n'a pas de solution réelle positive.

**Étape 3 — Conclure.**
L'équation $z^4+z^2+1=0$ n'admet aucune solution réelle ; la réponse est non.

> **Conclusion.** La réponse est : non, l'équation $z^4+z^2+1=0$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Factoriser le membre de gauche.**
$$z^4-2z^2+1=(z^2-1)^2=(z-1)^2(z+1)^2.$$

**Étape 2 — Résoudre.**
$(z^2-1)^2=0$ équivaut à $z^2=1$, donc $z=1$ ou $z=-1$. Chacune de ces solutions est double.

**Étape 3 — Compter les solutions distinctes.**
Malgré leur multiplicité $2$, il n'y a que deux nombres solutions distincts : $1$ et $-1$.

> **Conclusion.** L'équation $z^4-2z^2+1=0$ admet $\boxed{2}$ solutions distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Factoriser $z^3+1$.**
On reconnaît $a^3+b^3$ avec $a=z$ et $b=1$ :
$$z^3+1=(z+1)(z^2-z+1).$$

**Étape 2 — Résoudre les deux facteurs.**
$z+1=0$ donne $z=-1$. Le trinôme $z^2-z+1$ a pour discriminant $\Delta=1-4=-3$, donc ses solutions sont $\dfrac{1\pm i\sqrt3}{2}$.

**Étape 3 — Éliminer les distracteurs.**
Les solutions sont $-1$ et $\dfrac{1\pm i\sqrt3}{2}$. A, B et C se trompent sur $z=-1$ ou sur le trinôme. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-1$, $\dfrac{1+i\sqrt3}{2}$ et $\dfrac{1-i\sqrt3}{2}$ ».`,
    r`**Étape 1 — Factoriser $z^6-1$.**
$$z^6-1=(z^3-1)(z^3+1)=(z-1)(z^2+z+1)(z+1)(z^2-z+1).$$

**Étape 2 — Relier la somme au coefficient.**
Dans le polynôme $z^6-1$, le coefficient de $z^5$ est nul. Or la somme des six racines comptées avec multiplicité vaut l'opposé de ce coefficient divisé par le coefficient dominant $1$.

**Étape 3 — Conclure.**
La somme des six solutions de $z^6=1$ est donc $0$. On peut aussi le voir par symétrie : si $z$ est solution, alors $-z$ aussi.

> **Conclusion.** La somme des six solutions de $z^6=1$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Écrire l'équation.**
Pour $z^4+z^2+1=0$, on factorise :
$$z^4+z^2+1=(z^2+z+1)(z^2-z+1).$$

**Étape 2 — Identifier les quatre solutions.**
Le premier facteur donne $\dfrac{-1+i\sqrt3}{2}$ et $\dfrac{-1-i\sqrt3}{2}$ ; le second donne $\dfrac{1+i\sqrt3}{2}$ et $\dfrac{1-i\sqrt3}{2}$.

**Étape 3 — Utiliser la somme des racines.**
Le coefficient de $z^3$ dans $z^4+z^2+1$ est $0$. La somme des quatre racines vaut donc l'opposé de ce coefficient divisé par $1$, c'est-à-dire $0$.

> **Conclusion.** La somme des quatre solutions vaut $\boxed{0}$.`,
    r`**Étape 1 — Vérifier A et B.**
En factorisant $z^4-1=(z^2-1)(z^2+1)=(z-1)(z+1)(z-i)(z+i)$ : A est vraie. En annulant chaque facteur, les solutions de $z^4=1$ sont $1,-1,i,-i$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
$(z^2+z+1)(z^2-z+1)=(z^2+1)^2-z^2=z^4+z^2+1$ : C est vraie. L'équation $z^4=1$ admet quatre solutions distinctes et non deux : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « On a $z^4-1=(z-1)(z+1)(z-i)(z+i)$. », la proposition B : « Les solutions de $z^4=1$ sont $1$, $-1$, $i$ et $-i$. » et la proposition C : « On a $z^4+z^2+1=(z^2+z+1)(z^2-z+1)$. ».`,
    r`**Étape 1 — Vérifier A et C.**
En posant $t=z^2$, $z^4-5z^2+4=0$ devient $t^2-5t+4=0$ : A est vraie. Ce trinôme a pour solutions $t=1$ et $t=4$, donc $z=\pm1$ ou $z=\pm2$ : les solutions sont $1,-1,2,-2$. C est vraie ; il y en a quatre et non deux, donc B est fausse.

**Étape 2 — Vérifier D.**
$z^4+2z^2+1=(z^2+1)^2$, donc l'équation équivaut bien à $(z^2+1)^2=0$ : D est vraie. Ses solutions sont $i$ et $-i$, chacune double.

> **Conclusion.** La bonne réponse est la proposition A : « En posant $t=z^2$, l'équation $z^4-5z^2+4=0$ devient $t^2-5t+4=0$. », la proposition C : « Les solutions de $z^4-5z^2+4=0$ sont $1$, $-1$, $2$ et $-2$. » et la proposition D : « L'équation $z^4+2z^2+1=0$ équivaut à $(z^2+1)^2=0$. ».`,
  ],
  "exp-complexes-algebrique-p8-s3": [
    r`**Étape 1 — Énoncer le théorème.**
Le théorème admis affirme que tout polynôme de degré $n\geq1$ à coefficients complexes admet au plus $n$ racines distinctes dans $\mathbb{C}$.

**Étape 2 — Comprendre « au plus ».**
Un polynôme de degré $n$ peut avoir moins de $n$ racines distinctes : par exemple $(z-1)^2$ est de degré $2$ mais n'a qu'une seule racine distincte, $1$.

**Étape 3 — Éliminer les distracteurs.**
B et C annoncent exactement ou au moins $n$ racines, ce qui est faux, et D double le nombre. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « au plus $n$ racines distinctes ».`,
    r`**Étape 1 — Identifier $n$.**
Un polynôme de degré $5$ à coefficients complexes entre dans le cadre du théorème avec $n=5$.

**Étape 2 — Appliquer le théorème.**
Le nombre de racines distinctes dans $\mathbb{C}$ est au plus égal à $n$, donc au plus $5$.

**Étape 3 — Conclure.**
Le nombre maximal de racines distinctes est donc $5$ ; il peut être atteint, par exemple par $z^5-1$, qui admet cinq racines distinctes.

> **Conclusion.** Le nombre maximal de racines distinctes vaut $\boxed{5}$.`,
    r`**Étape 1 — Utiliser le théorème.**
Le polynôme $P$ est non nul de degré $2$, donc il admet au plus $2$ racines distinctes dans $\mathbb{C}$.

**Étape 2 — Raisonner par l'absurde.**
Supposer que $P$ admette trois racines distinctes contredirait le théorème, qui garantit un maximum de $2$ racines distinctes pour un degré $2$ non nul.

**Étape 3 — Conclure.**
La réponse est non : un polynôme non nul de degré $2$ ne peut pas admettre trois racines distinctes.

> **Conclusion.** La réponse est : non, un polynôme non nul de degré $2$ admet au plus deux racines distinctes.`,
    r`**Étape 1 — Factoriser $z^3-z$.**
$$z^3-z=z(z^2-1)=z(z-1)(z+1).$$

**Étape 2 — Résoudre $P(z)=0$.**
Un produit est nul si et seulement si l'un des facteurs est nul, donc $z=0$, $z=1$ ou $z=-1$.

**Étape 3 — Compter.**
Les trois nombres $0$, $1$ et $-1$ sont distincts : le polynôme admet $3$ racines distinctes, ce qui atteint le maximum permis par son degré $3$.

> **Conclusion.** Le polynôme $z^3-z$ admet $\boxed{3}$ racines distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Résoudre $z^2-1=0$.**
$$z^2-1=0 \iff (z-1)(z+1)=0 \iff z=1 \text{ ou } z=-1.$$

**Étape 2 — Identifier les racines.**
Le polynôme $z^2-1$ admet donc deux racines distinctes, $1$ et $-1$. C'est cohérent avec le théorème : degré $2$, au plus $2$ racines distinctes.

**Étape 3 — Éliminer les distracteurs.**
A et D oublient des racines ou en inventent, C annonce trois racines alors que le degré est $2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « deux racines distinctes $1$ et $-1$ ».`,
    r`**Étape 1 — Identifier le degré.**
Le polynôme est non nul et de degré $n=4$ à coefficients complexes.

**Étape 2 — Appliquer le théorème.**
Un polynôme de degré $n\geq1$ admet au plus $n$ racines distinctes dans $\mathbb{C}$ ; avec $n=4$, il en admet au plus $4$.

**Étape 3 — Donner un exemple.**
Par exemple $z^4-1$ admet exactement $4$ racines distinctes, $1,-1,i,-i$ : le maximum est donc bien $4$, et il ne peut pas y avoir davantage de racines distinctes.

> **Conclusion.** Un polynôme non nul de degré $4$ admet au plus $\boxed{4}$ racines distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Supposer $a\neq0$.**
Si $a\neq0$, le trinôme $P(z)=az^2+bz+c$ est de degré $2$. D'après le théorème, il admet au plus $2$ racines distinctes.

**Étape 2 — Contredire l'hypothèse.**
Or $P$ s'annule en trois nombres complexes distincts : c'est impossible si $P$ est non nul de degré $2$. Donc $a=0$.

**Étape 3 — Conclure pour $b$ et $c$.**
Alors $P(z)=bz+c$ s'annule en trois points distincts, donc $b=0$ (sinon $P$ a une seule racine), puis $c=0$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $a=b=c=0$ ».`,
    r`**Étape 1 — Identifier les racines.**
Le polynôme $(z-1)^2(z-2)$ est nul si et seulement si $z-1=0$ ou $z-2=0$, donc $z=1$ ou $z=2$.

**Étape 2 — Tenir compte de la multiplicité.**
Le facteur $(z-1)^2$ signale que $1$ est une racine double, mais cela ne crée pas une nouvelle racine distincte. Les racines distinctes sont seulement $1$ et $2$.

**Étape 3 — Compter.**
Il y a deux racines distinctes, alors que le polynôme est de degré $3$ : le nombre de racines distinctes peut être inférieur au degré.

> **Conclusion.** Le polynôme $(z-1)^2(z-2)$ admet $\boxed{2}$ racines distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Calculer $P(i)$.**
Pour $P(z)=z^2-iz$, on remplace $z$ par $i$ :
$$P(i)=i^2-i\times i=-1-i^2=-1-(-1)=0.$$

**Étape 2 — Vérifier l'autre racine.**
On factorise $z^2-iz=z(z-i)$, donc les racines sont $0$ et $i$. Les deux racines ne sont pas conjuguées l'une de l'autre.

**Étape 3 — Conclure.**
$P(i)=0$ : le nombre $i$ est bien racine du polynôme. La réponse est oui.

> **Conclusion.** La réponse est : oui, $i$ est racine du polynôme $z^2-iz$.`,
    r`**Étape 1 — Factoriser le polynôme.**
$$(z^2+1)(z-1)^2.$$

**Étape 2 — Identifier les racines.**
$z^2+1=0$ donne $z=i$ ou $z=-i$ ; $(z-1)^2=0$ donne $z=1$ (racine double). Les racines sont donc $i$, $-i$ et $1$.

**Étape 3 — Compter les racines distinctes.**
Les trois nombres $i,-i,1$ sont deux à deux distincts : il y a $3$ racines distinctes, pour un polynôme de degré $4$.

> **Conclusion.** Le polynôme $(z^2+1)(z-1)^2$ admet $\boxed{3}$ racines distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Identifier les facteurs.**
Le polynôme $P(z)=(z-2)(z-i)(z+1)$ est un produit de trois facteurs du premier degré : il est de degré $3$.

**Étape 2 — Lire les racines.**
$P(z)=0$ équivaut à $z-2=0$, $z-i=0$ ou $z+1=0$, donc $z=2$, $z=i$ ou $z=-1$.

**Étape 3 — Compter.**
Les trois nombres $2$, $i$ et $-1$ sont distincts : $P$ admet trois racines distinctes, soit le maximum autorisé par son degré $3$.

> **Conclusion.** Le polynôme $P$ admet $\boxed{3}$ racines distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Factoriser par $z$.**
$$z^2-iz=z(z-i).$$

**Étape 2 — Résoudre.**
Un produit est nul si et seulement si l'un des facteurs est nul : $z=0$ ou $z=i$. Les racines sont donc $0$ et $i$.

**Étape 3 — Éliminer les distracteurs.**
A donne les racines de $z^2+1$, B utilise $-i$ à la place de $i$, C donne $1$ et $i$ qui ne conviennent pas. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ et $i$ ».`,
    r`**Étape 1 — Résoudre $(z-i)^3=0$.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $(z-i)^3=0$ équivaut à $z-i=0$, soit $z=i$.

**Étape 2 — Interpréter la multiplicité.**
Le nombre $i$ est une racine de multiplicité $3$ : le facteur $z-i$ est répété trois fois. Cela ne donne pourtant qu'un seul nombre racine.

**Étape 3 — Compter les racines distinctes.**
Il n'y a qu'une seule racine distincte, $i$, pour un polynôme de degré $3$.

> **Conclusion.** Le polynôme $(z-i)^3$ admet $\boxed{1}$ racine distincte dans $\mathbb{C}$.`,
    r`**Étape 1 — Rappeler le cas des coefficients réels.**
Pour un polynôme à coefficients réels, si $z$ est racine, alors $\overline z$ l'est aussi : les racines non réelles vont par paires conjuguées.

**Étape 2 — Examiner des coefficients complexes.**
Avec $P(z)=z^2-iz=z(z-i)$, les racines sont $0$ et $i$. Le conjugué de $i$ est $-i$, et $P(-i)=(-i)^2-i(-i)=-1-1=-2\neq0$.

**Étape 3 — Conclure.**
Les racines d'un polynôme à coefficients complexes ne sont pas nécessairement conjuguées deux à deux. La réponse est non.

> **Conclusion.** La réponse est : non, les racines d'un polynôme à coefficients complexes ne sont pas toujours conjuguées deux à deux.`,
    r`**Étape 1 — Utiliser le théorème du trinôme.**
Si $az^2+bz+c$ ($a,b,c\in\mathbb{C}$) s'annule en trois nombres complexes distincts, alors $a=b=c=0$ : le trinôme est le polynôme nul.

**Étape 2 — Appliquer ici.**
Le trinôme s'annule en $1$, $i$ et $-1$, qui sont trois nombres distincts. Donc tous ses coefficients sont nuls, en particulier $a=0$.

**Étape 3 — Conclure.**
On a bien $a=0$ (et aussi $b=c=0$).

> **Conclusion.** On a $a=\boxed{0}$.`,
    r`**Étape 1 — Factoriser $z^3-1$.**
$$z^3-1=(z-1)(z^2+z+1).$$

**Étape 2 — Résoudre.**
$z-1=0$ donne $z=1$. Le trinôme $z^2+z+1$ a pour discriminant $-3$ et pour solutions $\dfrac{-1\pm i\sqrt3}{2}$.

**Étape 3 — Compter et éliminer les distracteurs.**
Les racines sont $1$, $\dfrac{-1+i\sqrt3}{2}$ et $\dfrac{-1-i\sqrt3}{2}$, trois nombres distincts. B, C et D sous-estiment ou surestiment ce nombre. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Reconnaître une identité.**
$$2z^2-2(1+i)z+2i=2\left(z^2-(1+i)z+i\right).$$
Or $(z-1)(z-i)=z^2-(1+i)z+i$.

**Étape 2 — Factoriser complètement.**
Ainsi $P(z)=2(z-1)(z-i)$. Les racines sont $z=1$ et $z=i$.

**Étape 3 — Compter.**
Les deux racines $1$ et $i$ sont distinctes : $P$ admet deux racines distinctes. On peut aussi vérifier que $\Delta=(-2(1+i))^2-16i=8i-16i=-8i\neq0$.

> **Conclusion.** Le polynôme $P$ admet $\boxed{2}$ racines distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Factoriser $z^4+2z^2+1$.**
$$z^4+2z^2+1=(z^2+1)^2=(z-i)^2(z+i)^2.$$

**Étape 2 — Résoudre.**
$(z^2+1)^2=0$ équivaut à $z^2+1=0$, donc $z=i$ ou $z=-i$. Chacune est racine double.

**Étape 3 — Compter les racines distinctes.**
Les seules racines distinctes sont $i$ et $-i$ : il y en a $2$, bien que le degré soit $4$.

> **Conclusion.** Le polynôme $z^4+2z^2+1$ admet $\boxed{2}$ racines distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
Le théorème donne l'énoncé A. Si un trinôme s'annule en trois complexes distincts, il est nul : B est vraie. $(z-1)^2(z-2)$ s'annule seulement en $1$ et $2$, soit deux racines distinctes : C est vraie.

**Étape 2 — Réfuter D.**
Un polynôme de degré $3$ admet au plus trois racines distinctes, mais pas nécessairement exactement trois : $(z-1)^3$ n'a qu'une seule racine distincte, $1$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Un polynôme de degré $n\geq1$ à coefficients complexes admet au plus $n$ racines distinctes dans $\mathbb{C}$. », la proposition B : « Si $az^2+bz+c$ s'annule en trois nombres complexes distincts, alors $a=b=c=0$. » et la proposition C : « Le polynôme $(z-1)^2(z-2)$ admet deux racines distinctes dans $\mathbb{C}$. ».`,
    r`**Étape 1 — Vérifier A et B.**
$z^2-1$ est de degré $2$, donc admet au plus deux racines distinctes : A est vraie. Un polynôme non nul de degré $2$ qui s'annulerait en trois complexes distincts aurait ses trois coefficients nuls, ce qui est contradictoire : B est fausse.

**Étape 2 — Vérifier C et D.**
$z^3-1=(z-1)(z^2+z+1)$ admet trois racines distinctes : C est vraie. Pour $z^2-iz=z(z-i)$, les racines sont $0$ et $i$ et le conjugué $-i$ n'est pas racine : les racines ne sont pas toujours conjuguées deux à deux, D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Le polynôme $z^2-1$ admet au plus deux racines distinctes dans $\mathbb{C}$. », la proposition C : « Le polynôme $z^3-1$ admet trois racines distinctes dans $\mathbb{C}$. » et la proposition D : « Une racine d'un polynôme à coefficients complexes n'a pas nécessairement son conjugué pour racine. ».`,
  ],
  "exp-equations-polynomes-methodes-s0": [
    r`**Étape 1 — Identifier les coefficients.**
Pour $z^2-4z+1=0$, on a $a=1$, $b=-4$ et $c=1$.

**Étape 2 — Appliquer la formule.**
$$\Delta=b^2-4ac=(-4)^2-4\times1\times1=16-4=12.$$

**Étape 3 — Choisir la proposition.**
La proposition A donne $12$. Les propositions B, C et D sont fausses : B change le signe, C oublie une partie de $b^2$ et D additionne $4ac$ au lieu de le retrancher.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{12}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+2z-3=0$, on a $a=1$, $b=2$, $c=-3$, donc
$$\Delta=2^2-4\times1\times(-3)=4+12=16.$$

**Étape 2 — Calculer les racines.**
Comme $\Delta>0$, $\sqrt{\Delta}=4$ et
$$z_1=\frac{-2-4}{2}=-3,\qquad z_2=\frac{-2+4}{2}=1.$$

**Étape 3 — Choisir la plus grande.**
La plus grande racine réelle est $1$.

> **Conclusion.** La plus grande racine vaut $\boxed{1}$.`,
    r`**Étape 1 — Étudier le signe de $\Delta$.**
Pour une équation $az^2+bz+c=0$ à coefficients réels avec $a\ne0$, si $\Delta<0$, alors $\sqrt{\Delta}$ n'est pas réel et l'équation n'a aucune solution dans $\mathbb{R}$.

**Étape 2 — Utiliser les nombres complexes.**
Dans $\mathbb{C}$, on écrit $\sqrt{\Delta}=i\sqrt{-\Delta}$ avec $\sqrt{-\Delta}>0$. Les racines sont
$$z_1=\frac{-b-i\sqrt{-\Delta}}{2a},\qquad z_2=\frac{-b+i\sqrt{-\Delta}}{2a}.$$
Elles sont non réelles, distinctes et conjuguées l'une de l'autre : la somme et le produit sont réels.

**Étape 3 — Conclure.**
L'énoncé décrit exactement ce comportement : aucune solution réelle, deux solutions conjuguées non réelles dans $\mathbb{C}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Isoler le carré.**
L'équation $z^2+4=0$ s'écrit $z^2=-4$.

**Étape 2 — Reconnaître une racine carrée.**
On a $(2i)^2=4i^2=-4$, donc $2i$ est une racine carrée de $-4$ et l'autre est son opposée $-2i$.

**Étape 3 — Choisir la proposition.**
Les solutions sont bien $2i$ et $-2i$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{2i \text{ et } -2i}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2z^2-3z+5=0$, on a $a=2$, $b=-3$ et $c=5$.

**Étape 2 — Calculer.**
$$\Delta=b^2-4ac=(-3)^2-4\times2\times5=9-40=-31.$$

**Étape 3 — Choisir la proposition.**
La proposition A donne $-31$. Les autres propositions viennent d'erreurs de signe ou d'un oubli du facteur $4$.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{-31}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-6z+9=0$, on a $\Delta=(-6)^2-4\times1\times9=36-36=0$.

**Étape 2 — Utiliser la racine double.**
Quand $\Delta=0$, l'équation admet une unique solution (racine double) :
$$z_0=-\frac{b}{2a}=-\frac{-6}{2}=3.$$
On vérifie que $z^2-6z+9=(z-3)^2$.

**Étape 3 — Compter les solutions distinctes.**
$3$ est la seule solution distincte dans $\mathbb{C}$.

> **Conclusion.** L'équation possède $\boxed{1}$ solution distincte.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2z+5=0$, on a $a=1$, $b=-2$, $c=5$, donc
$$\Delta=(-2)^2-4\times1\times5=4-20=-16.$$

**Étape 2 — Prendre une racine carrée de $\Delta$.**
Une racine carrée de $-16$ est $\delta=4i$. Les solutions sont
$$z=\frac{2\pm4i}{2}=1\pm2i.$$

**Étape 3 — Choisir la proposition.**
Les solutions $1+2i$ et $1-2i$ correspondent à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{1\pm2i}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-5z+6=0$, $\Delta=25-24=1$.

**Étape 2 — Calculer les racines.**
$$z_1=\frac{5-1}{2}=2,\qquad z_2=\frac{5+1}{2}=3.$$

**Étape 3 — Choisir la plus grande.**
La plus grande racine réelle est $3$.

> **Conclusion.** La plus grande racine vaut $\boxed{3}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2+2z+10=0$, on a $a=1$, $b=2$, $c=10$, donc
$$\Delta=2^2-4\times1\times10=4-40=-36.$$

**Étape 2 — Prendre une racine carrée de $\Delta$.**
Une racine carrée de $-36$ est $\delta=6i$. Les solutions sont
$$z=\frac{-2\pm6i}{2}=-1\pm3i.$$

**Étape 3 — Choisir la proposition.**
La proposition A correspond à $-1+3i$ et $-1-3i$.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{-1\pm3i}$.`,
    r`**Étape 1 — Identifier $a$ et $c$.**
Pour $2z^2-7z+3=0$, on a $a=2$, $b=-7$ et $c=3$.

**Étape 2 — Appliquer la formule du produit.**
Pour $az^2+bz+c=0$ avec $a\ne0$, le produit des deux racines vaut $z_1z_2=\dfrac{c}{a}$.

**Étape 3 — Calculer.**
$$z_1z_2=\frac{3}{2}=1{,}5.$$
On peut vérifier avec les racines explicites : $\Delta=49-24=25$, donc les racines sont $\frac12$ et $3$, de produit $\frac32$.

> **Conclusion.** Le produit des racines vaut $\boxed{1.5}$.`,
    r`**Étape 1 — Étudier $z^2+9=0$.**
$\Delta=-36<0$ : deux racines conjuguées non réelles, $\pm3i$. L'équation convient.

**Étape 2 — Étudier $z^2-4z+7=0$.**
$\Delta=16-28=-12<0$ : deux racines conjuguées non réelles. L'équation convient.

**Étape 3 — Étudier $z^2-4z+3=0$.**
$\Delta=16-12=4>0$ : deux racines réelles, $1$ et $3$. L'équation ne convient pas.

**Étape 4 — Étudier $z^2+4z+5=0$.**
$\Delta=16-20=-4<0$ : deux racines conjuguées non réelles, $-2\pm i$. L'équation convient.

> **Conclusion.** Les équations qui conviennent sont A, B et D.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-z+1=0$, on a $a=1$, $b=-1$, $c=1$, donc
$$\Delta=(-1)^2-4\times1\times1=1-4=-3.$$

**Étape 2 — Prendre une racine carrée de $\Delta$.**
Dans $\mathbb{C}$, une racine carrée de $-3$ est $i\sqrt3$. Les solutions sont
$$z=\frac{1\pm i\sqrt3}{2}.$$

**Étape 3 — Choisir la proposition.**
La proposition A est la seule à donner ce résultat. Les autres inversent le signe de la partie réelle ou modifient le dénominateur.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{\dfrac{1\pm i\sqrt3}{2}}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $4z^2-4z+5=0$, on a $a=4$, $b=-4$ et $c=5$.

**Étape 2 — Calculer le discriminant.**
$$\Delta=(-4)^2-4\times4\times5=16-80=-64.$$

**Étape 3 — Résoudre.**
Une racine carrée de $-64$ est $\delta=8i$, donc
$$z=\frac{4\pm8i}{2\times4}=\frac{4\pm8i}{8}=\frac12\pm i.$$

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{\dfrac12\pm i}$.`,
    r`**Étape 1 — Utiliser les relations de Viète.**
Pour $z^2-3z+5=0$, on a $z_1+z_2=3$ et $z_1z_2=5$.

**Étape 2 — Exprimer la somme des carrés.**
$$z_1^2+z_2^2=(z_1+z_2)^2-2z_1z_2.$$

**Étape 3 — Calculer.**
$$z_1^2+z_2^2=3^2-2\times5=9-10=-1.$$
Le résultat est bien réel, ce qui est cohérent avec le fait que $z_2=\overline{z_1}$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier le discriminant.**
Pour $z^2+2z+5=0$, $\Delta=2^2-4\times1\times5=4-20=-16$. L'affirmation A est vraie.

**Étape 2 — Calculer les racines.**
Une racine carrée de $-16$ est $4i$, donc
$$z=\frac{-2\pm4i}{2}=-1\pm2i.$$
L'affirmation B est vraie.

**Étape 3 — Vérifier la factorisation.**
Pour un trinôme unitaire de racines $z_1$ et $z_2$, on a $z^2+2z+5=(z-z_1)(z-z_2)=(z+1-2i)(z+1+2i)$. L'affirmation C est vraie (on peut aussi développer pour contrôler).

**Étape 4 — Vérifier la somme.**
La somme des racines vaut $-\dfrac{b}{a}=-2$ et non $2$. L'affirmation D est fausse.

> **Conclusion.** Les affirmations vraies sont A, B et C.`,
    r`**Étape 1 — Écrire la somme et le produit.**
Si l'équation est $z^2-sz+p=0$, alors $s=z_1+z_2$ et $p=z_1z_2$.

**Étape 2 — Calculer avec $z_1=2+i$ et $z_2=2-i$.**
$$s=(2+i)+(2-i)=4,$$
$$p=(2+i)(2-i)=2^2-i^2=4+1=5.$$

**Étape 3 — Former l'équation.**
L'équation est $z^2-4z+5=0$, ce qui correspond à la proposition A. On peut vérifier que les racines de cette équation sont bien $2\pm i$ car son discriminant vaut $16-20=-4$.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{z^2-4z+5=0}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2z+4=0$, $\Delta=(-2)^2-4\times1\times4=4-16=-12$.

**Étape 2 — Calculer les racines.**
Une racine carrée de $-12$ est $2i\sqrt3$, donc
$$z=\frac{2\pm2i\sqrt3}{2}=1\pm i\sqrt3.$$

**Étape 3 — Calculer le module.**
Pour $z=1+i\sqrt3$,
$$\lvert z\rvert=\sqrt{1^2+(\sqrt3)^2}=\sqrt{1+3}=\sqrt4=2.$$
Le conjugué a le même module, donc les deux racines ont pour module $2$.

> **Conclusion.** Le module de chacune des racines vaut $\boxed{2}$.`,
    r`**Étape 1 — Écrire la condition de racine double.**
Pour $z^2+mz+4=0$, le discriminant vaut $\Delta=m^2-4\times1\times4=m^2-16$. Une racine double apparaît si et seulement si $\Delta=0$.

**Étape 2 — Résoudre l'équation en $m$.**
$$m^2-16=0 \iff m^2=16 \iff m=4 \text{ ou } m=-4.$$

**Étape 3 — Choisir la proposition.**
Les deux valeurs conviennent : pour $m=4$, la racine double est $-2$ ; pour $m=-4$, elle vaut $2$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : $\boxed{m=\pm4}$.`,
    r`**Étape 1 — Analyser le signe de $\Delta$.**
Pour $az^2+bz+c=0$ avec $a,b,c$ réels et $a\ne0$ :
- si $\Delta>0$, il y a deux racines réelles distinctes (A vrai) ;
- si $\Delta=0$, il y a une racine double égale à $-\dfrac{b}{2a}$ (B vrai) ;
- si $\Delta<0$, il y a deux racines conjuguées non réelles (C vrai).

**Étape 2 — Vérifier la somme.**
La somme des racines vaut $-\dfrac{b}{a}$, et non $\dfrac{b}{a}$. L'affirmation D est fausse.

> **Conclusion.** Les affirmations vraies sont A, B et C.`,
    r`**Étape 1 — Utiliser les relations de Viète.**
Pour $z^2-2z+4=0$, on a $z_1+z_2=2$ et $z_1z_2=4$.

**Étape 2 — Exprimer la somme des cubes.**
$$z_1^3+z_2^3=(z_1+z_2)^3-3z_1z_2(z_1+z_2).$$

**Étape 3 — Calculer.**
$$z_1^3+z_2^3=2^3-3\times4\times2=8-24=-16.$$
On peut contrôler avec les racines explicites $1\pm i\sqrt3$ : leur cube est réel et leur somme vaut bien $-16$.

> **Conclusion.** On obtient $\boxed{-16}$.`,
  ],
  "exp-equations-polynomes-methodes-s1": [
    r`**Étape 1 — Isoler le carré.**
L'équation $z^2=-9$ s'écrit $z^2=9i^2=(3i)^2$.

**Étape 2 — Utiliser la règle des racines carrées.**
Si $z^2=\alpha$ avec $\alpha\ne0$, les solutions sont les deux racines carrées opposées de $\alpha$. Ici $\alpha=-9=(3i)^2$, donc les solutions sont $3i$ et $-3i$.

**Étape 3 — Choisir la proposition.**
La proposition A correspond exactement à ces deux solutions.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{3i \text{ et } -3i}$.`,
    r`**Étape 1 — Utiliser la forme algébrique.**
Soit $z=x+iy$ avec $x,y\in\mathbb{R}$. Alors
$$z^2=(x^2-y^2)+2ixy.$$
Dire que $z^2=3+4i$ équivaut donc à
$$x^2-y^2=3,\qquad 2xy=4.$$

**Étape 2 — Utiliser le module.**
On sait aussi que $\lvert z\rvert^2=x^2+y^2=\lvert 3+4i\rvert=\sqrt{3^2+4^2}=5$.
En additionnant avec $x^2-y^2=3$ :
$$2x^2=5+3=8 \implies x^2=4.$$

**Étape 3 — Choisir la racine demandée.**
On obtient $x=\pm2$. Comme l'énoncé impose $x>0$, on prend $x=2$.

> **Conclusion.** La partie réelle vaut $\boxed{2}$.`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
L'équation $z^2=5$ a pour solutions réelles $\sqrt5$ et $-\sqrt5$, car $(\pm\sqrt5)^2=5$.

**Étape 2 — Vérifier qu'il n'y en a pas d'autres dans $\mathbb{C}$.**
Écrivons $z=x+iy$ : $z^2=(x^2-y^2)+2ixy=5$. La partie imaginaire nulle donne $xy=0$.
- Si $y=0$, alors $x^2=5$, donc $x=\pm\sqrt5$.
- Si $x=0$, alors $-y^2=5$, impossible pour $y$ réel.

**Étape 3 — Conclure.**
Il y a exactement deux solutions dans $\mathbb{C}$ : $\sqrt5$ et $-\sqrt5$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître un carré.**
On cherche $z$ tel que $z^2=-16$. Or $(4i)^2=16i^2=-16$.

**Étape 2 — Donner les deux racines.**
Si $4i$ est une racine carrée de $-16$, l'autre est son opposée $-4i$. Il n'y en a pas d'autres d'après la règle des racines carrées d'un complexe non nul.

**Étape 3 — Choisir la proposition.**
La proposition A donne $4i$ et $-4i$.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{4i \text{ et } -4i}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.**
Pour $\alpha=5-12i$, on a $\lvert\alpha\rvert=\sqrt{5^2+(-12)^2}=\sqrt{25+144}=13$.

**Étape 2 — Calculer $x^2$ et $y^2$.**
Soit $z=x+iy$ une racine carrée de $\alpha$, avec $a=5$ et $b=-12$. Alors
$$x^2=\frac{\lvert\alpha\rvert+a}{2}=\frac{13+5}{2}=9,\qquad y^2=\frac{\lvert\alpha\rvert-a}{2}=\frac{13-5}{2}=4.$$
Donc $x=\pm3$ et $y=\pm2$.

**Étape 3 — Choisir les signes.**
On a $2xy=b=-12<0$, donc $x$ et $y$ sont de signes contraires. Les racines carrées sont donc $3-2i$ et $-3+2i$, soit $\pm(3-2i)$.

**Étape 4 — Vérifier.**
$(3-2i)^2=9-12i+4i^2=9-12i-4=5-12i$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : $\boxed{\pm(3-2i)}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.**
Pour $\alpha=-3+4i$, $\lvert\alpha\rvert=\sqrt{(-3)^2+4^2}=\sqrt{25}=5$.

**Étape 2 — Calculer $y^2$.**
Avec $a=-3$,
$$y^2=\frac{\lvert\alpha\rvert-a}{2}=\frac{5-(-3)}{2}=4,$$
donc $y=\pm2$.

**Étape 3 — Tenir compte du signe de $b$.**
Ici $b=4>0$, donc $2xy=b>0$ : $x$ et $y$ ont le même signe. L'énoncé impose $y>0$, donc on prend $y=2$ (et alors $x=1$, ce qui donne $z=1+2i$).

> **Conclusion.** La partie imaginaire vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.**
Pour $\alpha=7+24i$, $\lvert\alpha\rvert=\sqrt{7^2+24^2}=\sqrt{49+576}=\sqrt{625}=25$.

**Étape 2 — Calculer $x^2$ et $y^2$.**
$$x^2=\frac{25+7}{2}=16,\qquad y^2=\frac{25-7}{2}=9.$$
Donc $x=\pm4$ et $y=\pm3$.

**Étape 3 — Choisir les signes.**
Comme $b=24>0$, on a $2xy=24>0$ : $x$ et $y$ ont le même signe. Une racine carrée est $4+3i$, l'autre est $-4-3i$. Vérification : $(4+3i)^2=16+24i+9i^2=16+24i-9=7+24i$.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{\pm(4+3i)}$.`,
    r`**Étape 1 — Utiliser le module d'une racine carrée.**
Si $z^2=\alpha$, alors $\lvert z\rvert^2=\lvert z^2\rvert=\lvert\alpha\rvert$.

**Étape 2 — Calculer $\lvert\alpha\rvert$.**
Pour $\alpha=5-12i$,
$$\lvert\alpha\rvert=\sqrt{5^2+(-12)^2}=\sqrt{25+144}=\sqrt{169}=13.$$

**Étape 3 — Conclure.**
On obtient $\lvert z\rvert^2=13$ (et donc $\lvert z\rvert=\sqrt{13}$).

> **Conclusion.** On obtient $\boxed{13}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.**
Pour $\alpha=-7+24i$, $\lvert\alpha\rvert=\sqrt{(-7)^2+24^2}=\sqrt{49+576}=25$.

**Étape 2 — Calculer $x^2$ et $y^2$.**
$$x^2=\frac{25+(-7)}{2}=9,\qquad y^2=\frac{25-(-7)}{2}=16.$$
Donc $x=\pm3$ et $y=\pm4$.

**Étape 3 — Choisir les signes.**
Ici $b=24>0$, donc $xy>0$ : les deux parties ont le même signe. Les racines carrées sont $3+4i$ et $-3-4i$, soit $\pm(3+4i)$. Vérification : $(3+4i)^2=9+24i-16=-7+24i$.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{\pm(3+4i)}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.**
Pour $\alpha=15-8i$, $\lvert\alpha\rvert=\sqrt{15^2+(-8)^2}=\sqrt{225+64}=17$.

**Étape 2 — Calculer $x$ et $y$.**
$$x^2=\frac{17+15}{2}=16,\qquad y^2=\frac{17-15}{2}=1.$$
Comme $x>0$, on prend $x=4$. Ensuite $y=\pm1$.

**Étape 3 — Déterminer le signe de $y$.**
On a $2xy=b=-8<0$. Comme $x=4>0$, il faut $y<0$, donc $y=-1$. La racine correspondante est $4-i$ ; on vérifie $(4-i)^2=16-8i-1=15-8i$.

> **Conclusion.** La partie imaginaire vaut $\boxed{-1}$.`,
    r`**Étape 1 — Justifier l'existence de deux racines.**
Tout complexe non nul $\alpha$ admet exactement deux racines carrées dans $\mathbb{C}$, opposées l'une de l'autre : si $z^2=\alpha$, alors $(-z)^2=\alpha$ et ce sont les seules. L'affirmation A est vraie.

**Étape 2 — Traiter les réels.**
Si $\alpha>0$, $\alpha=(\sqrt\alpha)^2$, donc les racines sont $\pm\sqrt\alpha$ : B est vraie.
Si $\alpha<0$, $\alpha=(i\sqrt{-\alpha})^2$ car $(i\sqrt{-\alpha})^2=-\alpha\cdot i^2=\alpha$ : les racines sont $\pm i\sqrt{-\alpha}$ : C est vraie.

**Étape 3 — Vérifier le cas $3+4i$.**
$(2+i)^2=4+4i+i^2=3+4i$, donc les racines carrées de $3+4i$ sont $2+i$ et $-2-i$. Les nombres $2-i$ et $-2+i$ sont les racines de $3-4i$, pas de $3+4i$. L'affirmation D est fausse.

> **Conclusion.** Les affirmations vraies sont A, B et C.`,
    r`**Étape 1 — Calculer le module de $\alpha$.**
Pour $\alpha=-5+12i$, $\lvert\alpha\rvert=\sqrt{(-5)^2+12^2}=\sqrt{25+144}=13$.

**Étape 2 — Calculer $x^2$ et $y^2$.**
$$x^2=\frac{13-5}{2}=4,\qquad y^2=\frac{13+5}{2}=9.$$
Donc $x=\pm2$ et $y=\pm3$.

**Étape 3 — Choisir les signes.**
Ici $b=12>0$, donc $2xy=12>0$ : $x$ et $y$ ont le même signe. Les racines sont $2+3i$ et $-2-3i$, soit $\pm(2+3i)$. Vérification : $(2+3i)^2=4+12i-9=-5+12i$.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{\pm(2+3i)}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.**
Pour $\alpha=-15+8i$, $\lvert\alpha\rvert=\sqrt{(-15)^2+8^2}=\sqrt{225+64}=17$.

**Étape 2 — Calculer $x^2$ et $y^2$.**
$$x^2=\frac{17-15}{2}=1,\qquad y^2=\frac{17+15}{2}=16.$$
Donc $x=\pm1$ et $y=\pm4$.

**Étape 3 — Choisir les signes.**
Comme $b=8>0$, on a $xy>0$ : même signe. Les racines sont $1+4i$ et $-1-4i$, soit $\pm(1+4i)$. Vérification : $(1+4i)^2=1+8i-16=-15+8i$.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{\pm(1+4i)}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.**
Pour $\alpha=9-40i$, $\lvert\alpha\rvert=\sqrt{9^2+(-40)^2}=\sqrt{81+1600}=\sqrt{1681}=41$.

**Étape 2 — Calculer $x^2$.**
Avec $a=9$,
$$x^2=\frac{\lvert\alpha\rvert+a}{2}=\frac{41+9}{2}=25.$$
Donc $x=\pm5$.

**Étape 3 — Choisir la racine demandée.**
L'énoncé impose $x>0$, donc $x=5$ (et $y=-4$, ce qui donne $z=5-4i$ ; on vérifie $(5-4i)^2=25-40i-16=9-40i$).

> **Conclusion.** La partie réelle vaut $\boxed{5}$.`,
    r`**Étape 1 — Vérifier les solutions.**
On calcule $(2-i)^2=4-4i+i^2=4-4i-1=3-4i$. Donc $2-i$ est racine carrée de $3-4i$, et l'autre racine est son opposée $-2+i$. L'affirmation A est vraie.

**Étape 2 — Vérifier la somme et le produit.**
Les deux solutions sont $z_1=2-i$ et $z_2=-2+i=-z_1$.
Leur somme vaut $z_1+z_2=0$ : B est vraie.
Leur produit vaut $z_1z_2=-z_1^2=-(3-4i)=-3+4i$ : C est vraie.

**Étape 3 — Vérifier le module.**
$\lvert2-i\rvert=\sqrt{2^2+(-1)^2}=\sqrt5$, et l'opposé a le même module : le module commun vaut $\sqrt5$, et non $5$, donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Reconnaître un carré.**
On développe $(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Donner les deux solutions.**
Ainsi $1+i$ est une racine carrée de $2i$. L'autre est son opposée, $-1-i$. Les solutions de $z^2=2i$ sont donc $1+i$ et $-1-i$.

**Étape 3 — Choisir la proposition.**
La proposition A correspond à $1+i$ et $-1-i$. La proposition C est fausse car $1-i$ et $1-i$ ne sont pas opposés et $(1-i)^2=-2i$.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{1+i \text{ et } -1-i}$.`,
    r`**Étape 1 — Utiliser le module.**
Si $z^2=\alpha$, alors $\lvert z\rvert^2=\lvert\alpha\rvert$.

**Étape 2 — Calculer $\lvert\alpha\rvert$.**
Pour $\alpha=-8+6i$,
$$\lvert\alpha\rvert=\sqrt{(-8)^2+6^2}=\sqrt{64+36}=\sqrt{100}=10.$$

**Étape 3 — Conclure.**
On obtient $\lvert z\rvert^2=10$ (donc $\lvert z\rvert=\sqrt{10}$).

> **Conclusion.** On obtient $\boxed{10}$.`,
    r`**Étape 1 — Calculer le module de $\alpha=-4i$.**
$\lvert\alpha\rvert=\sqrt{0^2+(-4)^2}=4$.

**Étape 2 — Calculer $x^2$ et $y^2$.**
Ici $a=0$ et $b=-4$, donc
$$x^2=\frac{4+0}{2}=2,\qquad y^2=\frac{4-0}{2}=2.$$
Ainsi $x=\pm\sqrt2$ et $y=\pm\sqrt2$.

**Étape 3 — Choisir les signes.**
On a $2xy=b=-4<0$, donc $x$ et $y$ sont de signes contraires. Une racine carrée est $\sqrt2-i\sqrt2$, l'autre est $-\sqrt2+i\sqrt2$. Vérification :
$$(\sqrt2-i\sqrt2)^2=2-2\times\sqrt2\times i\sqrt2+(i\sqrt2)^2=2-4i-2=-4i.$$

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{\sqrt2-i\sqrt2 \text{ et } -\sqrt2+i\sqrt2}$.`,
    r`**Étape 1 — Traduire $z^2=\alpha$ en partie réelle et imaginaire.**
Soit $z=x+iy$ et $\alpha=a+ib$. Alors
$$z^2=(x^2-y^2)+2ixy=a+ib,$$
d'où $x^2-y^2=a$ et $2xy=b$.

**Étape 2 — Utiliser le module.**
On a aussi $\lvert z\rvert^2=x^2+y^2=\lvert\alpha\rvert$. En additionnant et en retranchant $x^2-y^2=a$ :
$$x^2=\frac{\lvert\alpha\rvert+a}{2},\qquad y^2=\frac{\lvert\alpha\rvert-a}{2}.$$
Les égalités A, B et C sont donc vraies.

**Étape 3 — Signe de $xy$.**
Comme $2xy=b$, le produit $xy$ a le signe de $b$ (et $x,y$ sont non nuls si $b\ne0$). Il peut donc être négatif lorsque $b<0$ : l'égalité D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Relier les deux solutions.**
Les solutions de $z^2=7+24i$ sont deux racines carrées opposées : $z_2=-z_1$. Elles ont donc le même module.

**Étape 2 — Calculer $\lvert z_1\rvert^2$.**
$\lvert z_1\rvert^2=\lvert z_1^2\rvert=\lvert 7+24i\rvert=\sqrt{7^2+24^2}=\sqrt{49+576}=\sqrt{625}=25$.

**Étape 3 — Additionner.**
$$\lvert z_1\rvert^2+\lvert z_2\rvert^2=25+25=50.$$
On peut vérifier avec les racines explicites $\pm(4+3i)$ : $\lvert4+3i\rvert^2=16+9=25$.

> **Conclusion.** On obtient $\boxed{50}$.`,
  ],
  "exp-equations-polynomes-methodes-s2": [
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-5z+6$, on résout $z^2-5z+6=0$ : $\Delta=25-24=1$, donc les racines sont
$$z_1=\frac{5-1}{2}=2,\qquad z_2=\frac{5+1}{2}=3.$$

**Étape 2 — Factoriser.**
Un trinôme unitaire de racines $z_1,z_2$ s'écrit $(z-z_1)(z-z_2)$. Donc
$$z^2-5z+6=(z-2)(z-3).$$

**Étape 3 — Choisir la proposition.**
En développant, $(z-2)(z-3)=z^2-5z+6$ : la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{(z-2)(z-3)}$.`,
    r`**Étape 1 — Utiliser le théorème de factorisation.**
Si $P$ est un polynôme et $a$ un nombre, alors le reste de la division euclidienne de $P(z)$ par $z-a$ est $P(a)$. On peut écrire $P(z)=(z-a)Q(z)+P(a)$.

**Étape 2 — Appliquer l'hypothèse.**
Ici $P(2)=0$, donc $P(z)=(z-2)Q(z)$ pour un certain polynôme $Q$. Autrement dit, $z-2$ divise $P(z)$.

**Étape 3 — Conclure.**
L'affirmation est vraie, c'est le sens direct du théorème « $a$ racine de $P$ si et seulement si $z-a$ divise $P(z)$ ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Chercher les racines dans $\mathbb{C}$.**
L'équation $z^2+1=0$ s'écrit $z^2=-1$, donc $z=i$ ou $z=-i$.

**Étape 2 — Factoriser avec les racines.**
Le polynôme $z^2+1$ est unitaire et a pour racines $i$ et $-i$, donc
$$z^2+1=(z-i)(z+i).$$

**Étape 3 — Vérifier.**
En développant : $(z-i)(z+i)=z^2-i^2=z^2+1$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{(z-i)(z+i)}$.`,
    r`**Étape 1 — Factoriser par $z$.**
$$z^3-4z=z(z^2-4)=z(z-2)(z+2)$$
en utilisant l'identité $a^2-b^2=(a-b)(a+b)$.

**Étape 2 — Lister les racines.**
Les solutions de $z^3-4z=0$ sont $z=0$, $z=2$ et $z=-2$.

**Étape 3 — Choisir la plus grande.**
La plus grande racine réelle est $2$.

> **Conclusion.** La plus grande racine vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer les racines de $2z^2-3z+1$.**
$\Delta=(-3)^2-4\times2\times1=9-8=1$, donc
$$z_1=\frac{3-1}{4}=\frac12,\qquad z_2=\frac{3+1}{4}=1.$$

**Étape 2 — Factoriser avec le coefficient dominant.**
Pour $az^2+bz+c$ de racines $z_1,z_2$, on a $az^2+bz+c=a(z-z_1)(z-z_2)$. Ici $a=2$ :
$$2z^2-3z+1=2\left(z-\frac12\right)(z-1)=(2z-1)(z-1).$$

**Étape 3 — Choisir la proposition.**
En développant, $(z-1)(2z-1)=2z^2-3z+1$ : la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{(z-1)(2z-1)}$.`,
    r`**Étape 1 — Chercher une racine évidente.**
Pour $P(z)=z^3-2z^2-z+2$, on remarque $P(1)=1-2-1+2=0$. Donc $1$ est racine et $P$ se factorise par $z-1$.

**Étape 2 — Factoriser.**
En regroupant : $P(z)=z^2(z-2)-(z-2)=(z-2)(z^2-1)=(z-2)(z-1)(z+1)$.

**Étape 3 — Lister les racines.**
Les solutions sont $z=1$, $z=-1$ et $z=2$. La plus grande est $2$.

> **Conclusion.** La plus grande racine vaut $\boxed{2}$.`,
    r`**Étape 1 — Utiliser l'identité $a^3-b^3$.**
Pour tout $a,b$, $a^3-b^3=(a-b)(a^2+ab+b^2)$. Avec $a=z$ et $b=2$ :
$$z^3-8=(z-2)(z^2+2z+4).$$

**Étape 2 — Vérifier le facteur du second degré.**
Le discriminant de $z^2+2z+4$ vaut $4-16=-12<0$, donc ce facteur n'a pas de racine réelle, mais il a deux racines complexes $-1\pm i\sqrt3$.

**Étape 3 — Choisir la proposition.**
La proposition A correspond à $(z-2)(z^2+2z+4)$. Les autres propositions ont un signe faux dans le facteur du second degré ou oublient une racine.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{(z-2)(z^2+2z+4)}$.`,
    r`**Étape 1 — Utiliser les relations de Viète.**
Pour un polynôme unitaire de degré $3$, $z^3+az^2+bz+c$, la somme des racines (comptées avec multiplicité) vaut $-a$.

**Étape 2 — Appliquer au polynôme.**
Ici le coefficient de $z^2$ est $-6$, donc la somme des racines vaut $-(-6)=6$.

**Étape 3 — Vérifier.**
Le polynôme se factorise en $(z-1)(z-2)(z-3)$ et $1+2+3=6$.

> **Conclusion.** La somme des racines vaut $\boxed{6}$.`,
    r`**Étape 1 — Factoriser $z^3-1$.**
On utilise $a^3-b^3=(a-b)(a^2+ab+b^2)$ :
$$z^3-1=(z-1)(z^2+z+1).$$

**Étape 2 — Résoudre $z^2+z+1=0$.**
$\Delta=1-4=-3$, donc les solutions sont
$$z=\frac{-1\pm i\sqrt3}{2}.$$

**Étape 3 — Réunir les solutions.**
Les solutions de $z^3=1$ sont $1$, $\dfrac{-1+i\sqrt3}{2}$ et $\dfrac{-1-i\sqrt3}{2}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{1 \text{ et } \dfrac{-1\pm i\sqrt3}{2}}$.`,
    r`**Étape 1 — Factoriser $z^4-1$.**
On écrit $z^4-1=(z^2-1)(z^2+1)=(z-1)(z+1)(z^2+1)$.

**Étape 2 — Factoriser $z^2+1$ dans $\mathbb{C}$.**
$z^2+1=(z-i)(z+i)$, donc
$$z^4-1=(z-1)(z+1)(z-i)(z+i).$$

**Étape 3 — Compter les racines distinctes.**
Les quatre nombres $1$, $-1$, $i$ et $-i$ sont distincts : l'équation possède $4$ racines distinctes.

> **Conclusion.** L'équation possède $\boxed{4}$ racines distinctes.`,
    r`**Étape 1 — Vérifier la racine évidente.**
$P(-2)=(-2)^3+8=-8+8=0$, donc $-2$ est racine de $P(z)=z^3+8$.

**Étape 2 — Factoriser.**
Par l'identité $a^3+b^3=(a+b)(a^2-ab+b^2)$ :
$$z^3+8=(z+2)(z^2-2z+4).$$
L'affirmation A est vraie et B est vraie.

**Étape 3 — Résoudre $z^2-2z+4=0$.**
$\Delta=4-16=-12$, donc $z=\dfrac{2\pm2i\sqrt3}{2}=1\pm i\sqrt3$. L'affirmation C est vraie.

**Étape 4 — Chercher une racine double.**
Les trois racines $-2$, $1+i\sqrt3$ et $1-i\sqrt3$ sont distinctes, donc aucune n'est double. L'affirmation D est fausse.

> **Conclusion.** Les affirmations vraies sont A, B et C.`,
    r`**Étape 1 — Chercher une racine évidente.**
Pour $P(z)=z^3-3z-2$, testons $z=-1$ : $P(-1)=-1+3-2=0$. Donc $-1$ est racine et $P(z)$ se factorise par $z+1$.

**Étape 2 — Effectuer la division.**
$$z^3-3z-2=(z+1)(z^2-z-2)=(z+1)(z-2)(z+1)=(z+1)^2(z-2).$$
En développant $(z+1)^2(z-2)$ : $(z^2+2z+1)(z-2)=z^3-2z^2+2z^2-4z+z-2=z^3-3z-2$.

**Étape 3 — Lister les solutions.**
L'équation $P(z)=0$ équivaut à $z=-1$ ou $z=2$. Les solutions dans $\mathbb{C}$ sont donc $-1$ et $2$ (avec $z=-1$ racine double). La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{-1 \text{ et } 2}$.`,
    r`**Étape 1 — Factoriser par différence de carrés.**
$$z^4-1=(z^2-1)(z^2+1).$$

**Étape 2 — Factoriser chaque facteur dans $\mathbb{C}$.**
$z^2-1=(z-1)(z+1)$ et $z^2+1=(z-i)(z+i)$.

**Étape 3 — Écrire la factorisation complète.**
$$z^4-1=(z-1)(z+1)(z-i)(z+i).$$
La proposition A est correcte. Les autres propositions oublient des facteurs ou confondent les racines.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{(z-1)(z+1)(z-i)(z+i)}$.`,
    r`**Étape 1 — Utiliser les coefficients réels.**
Le polynôme $P(z)=z^3-4z^2+6z-4$ est à coefficients réels. Donc si $1+i$ est racine, son conjugué $1-i$ est aussi racine.

**Étape 2 — Utiliser la somme des racines.**
Le polynôme est unitaire de degré $3$ et le coefficient de $z^2$ vaut $-4$, donc la somme des trois racines vaut $4$. Notons $r$ la troisième racine :
$$(1+i)+(1-i)+r=4 \implies 2+r=4 \implies r=2.$$

**Étape 3 — Vérifier.**
$P(2)=8-16+12-4=0$. La racine réelle est bien $2$. On peut aussi factoriser $P(z)=(z-2)(z^2-2z+2)$, dont les racines sont $2$ et $1\pm i$.

> **Conclusion.** La racine réelle vaut $\boxed{2}$.`,
    r`**Étape 1 — Factoriser $z^3-27$.**
Avec l'identité $a^3-b^3$ et $27=3^3$ :
$$z^3-27=(z-3)(z^2+3z+9).$$
Donc $3$ est racine (A vrai) et la factorisation est bien celle de B (vrai).

**Étape 2 — Résoudre $z^2+3z+9=0$.**
$\Delta=3^2-4\times1\times9=9-36=-27$. Une racine carrée de $-27$ est $3i\sqrt3$, donc
$$z=\frac{-3\pm3i\sqrt3}{2}.$$
L'affirmation C est vraie.

**Étape 3 — Chercher une racine double.**
Les trois racines $3$, $\dfrac{-3+3i\sqrt3}{2}$ et $\dfrac{-3-3i\sqrt3}{2}$ sont distinctes : aucune n'est double. L'affirmation D est fausse.

> **Conclusion.** Les affirmations vraies sont A, B et C.`,
    r`**Étape 1 — Reconnaître une différence de carrés.**
On écrit $z^4+4=(z^4+4z^2+4)-4z^2=(z^2+2)^2-(2z)^2$. C'est bien une différence de carrés $A^2-B^2$.

**Étape 2 — Factoriser.**
$$z^4+4=(z^2+2-2z)(z^2+2+2z)=(z^2-2z+2)(z^2+2z+2).$$

**Étape 3 — Choisir la proposition.**
La proposition A correspond à $(z^2+2z+2)(z^2-2z+2)$. L'identité est parfois appelée factorisation de Sophie Germain.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{(z^2+2z+2)(z^2-2z+2)}$.`,
    r`**Étape 1 — Utiliser le produit des racines.**
Pour un polynôme unitaire de degré $3$, $z^3+az^2+bz+c$, le produit des racines (comptées avec multiplicité) vaut $-c$.

**Étape 2 — Appliquer au polynôme.**
Ici $P(z)=z^3-6z^2+11z-6$, donc $c=-6$ et le produit des trois racines vaut $-(-6)=6$.

**Étape 3 — Tenir compte de la racine connue.**
Puisque $1$ est racine, le produit des deux autres racines vaut $\dfrac{6}{1}=6$. On peut vérifier : $P(z)=(z-1)(z-2)(z-3)$, les deux autres racines sont $2$ et $3$, de produit $6$.

> **Conclusion.** Le produit des deux autres racines vaut $\boxed{6}$.`,
    r`**Étape 1 — Poser $X=z^2$.**
Le polynôme $z^4-5z^2+4$ devient $X^2-5X+4$, qui se factorise en $(X-1)(X-4)$ car la somme des racines est $5$ et leur produit $4$.

**Étape 2 — Revenir à $z$.**
$$z^4-5z^2+4=(z^2-1)(z^2-4).$$

**Étape 3 — Factoriser dans $\mathbb{C}$.**
$z^2-1=(z-1)(z+1)$ et $z^2-4=(z-2)(z+2)$, donc
$$z^4-5z^2+4=(z-1)(z+1)(z-2)(z+2).$$
Les racines sont $1,-1,2,-2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : $\boxed{(z-1)(z+1)(z-2)(z+2)}$.`,
    r`**Étape 1 — Vérifier la factorisation.**
$$(z^2+2z+2)(z^2-2z+2)=(z^2+2)^2-(2z)^2=z^4+4z^2+4-4z^2=z^4+4.$$
L'affirmation A est vraie.

**Étape 2 — Trouver les racines.**
$z^2-2z+2=0$ donne $\Delta=4-8=-4$, donc $z=1\pm i$.
$z^2+2z+2=0$ donne $\Delta=4-8=-4$, donc $z=-1\pm i$.
Les racines sont bien $1+i$, $1-i$, $-1+i$ et $-1-i$ : B est vraie.

**Étape 3 — Racines réelles et somme.**
Aucune des quatre racines n'est réelle, donc $P$ n'admet aucune racine réelle : la proposition C est fausse.
Le coefficient de $z^3$ est nul, donc la somme des racines vaut $0$ : D est vraie (on peut aussi vérifier $(1+i)+(1-i)+(-1+i)+(-1-i)=0$).

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Chercher une racine évidente.**
Pour $P(z)=z^4-2z^3+2z^2-2z+1$, on remarque $P(1)=1-2+2-2+1=0$. Donc $z-1$ divise $P$.

**Étape 2 — Factoriser davantage.**
On peut regrouper :
$$P(z)=z^4-2z^3+2z^2-2z+1=(z^2+1)(z^2-2z+1)=(z^2+1)(z-1)^2.$$
En développant : $(z^2+1)(z^2-2z+1)=z^4-2z^3+z^2+z^2-2z+1=z^4-2z^3+2z^2-2z+1$.

**Étape 3 — Lister les racines distinctes.**
$z^2+1=0$ donne $z=i$ ou $z=-i$ ; $(z-1)^2=0$ donne $z=1$ (racine double). Les racines distinctes sont donc $1$, $i$ et $-i$, soit $3$ racines distinctes.

> **Conclusion.** L'équation possède $\boxed{3}$ racines distinctes.`,
  ],
  "exp-complexes-algebrique-p10-s7": [
    r`**Étape 1 — Résoudre l'équation.**
$z^2+1=0$ équivaut à $z^2=-1$. Dans $\mathbb C$, les nombres dont le carré vaut $-1$ sont $i$ et $-i$, puisque $i^2=-1$ et $(-i)^2=i^2=-1$.
**Étape 2 — Factoriser.**
On a $z^2+1=z^2-i^2=(z-i)(z+i)$. Les racines sont donc $i$ et $-i$.
**Étape 3 — Éliminer les autres propositions.**
A et B n'en donnent qu'une seule, D donne les racines de $z^2-1$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\{i,-i\}$ ».`,
    r`**Étape 1 — Utiliser la somme des racines.**
Pour $az^2+bz+c=0$ avec $a\ne0$, la somme des deux racines vaut $-\frac{b}{a}$. Ici $a=1$, $b=-2$ et $c=2$.
**Étape 2 — Calculer.**
La somme vaut $-\frac{-2}{1}=2$. On peut vérifier en résolvant : $\Delta=-4$, $\delta=2i$, les racines sont $1+i$ et $1-i$, de somme $2$.
**Étape 3 — Conclure.**
La somme demandée est donc $2$, et le produit des racines vaut $\frac{c}{a}=2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Compléter le carré.**
$az^2+bz+c=a\left(z+\frac{b}{2a}\right)^2-\frac{b^2-4ac}{4a}$. En posant $\Delta=b^2-4ac$, l'équation devient $a\left(z+\frac{b}{2a}\right)^2=\frac{\Delta}{4a}$.
**Étape 2 — Prendre une racine carrée.**
Si $\delta^2=\Delta$, alors $\left(z+\frac{b}{2a}\right)^2=\left(\frac{\delta}{2a}\right)^2$, donc $z+\frac{b}{2a}=\pm\frac{\delta}{2a}$.
**Étape 3 — Isoler $z$ et éliminer.**
On obtient $z=\frac{-b\pm\delta}{2a}$. B a un signe erroné sur $b$, C oublie le facteur $2$, D utilise $\delta^2$ au lieu de $\delta$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{-b\pm\delta}{2a}$ ».`,
    r`**Étape 1 — Reconnaître une différence de carrés.**
Dans $\mathbb C$, on a $i^2=-1$, donc $1=-i^2$ et $z^2+1=z^2-i^2$.
**Étape 2 — Factoriser.**
L'identité $a^2-b^2=(a-b)(a+b)$ donne $z^2-i^2=(z-i)(z+i)$.
**Étape 3 — Vérifier.**
En développant, $(z-i)(z+i)=z^2+i z-i z-i^2=z^2+1$. Les termes en $z$ s'annulent et $-i^2=1$. La factorisation est correcte, l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Résoudre $z^2+4=0$.**
On a $z^2=-4$. Or $(2i)^2=4i^2=-4$ et $(-2i)^2=4i^2=-4$, donc les deux solutions sont $z_1=2i$ et $z_2=-2i$.
**Étape 2 — Calculer les modules.**
$|2i|=|2||i|=2$ et $|-2i|=|-2||i|=2$. Les deux solutions ont donc le même module.
**Étape 3 — Conclure.**
Le module de chacune des solutions est égal à $2$. On pouvait aussi écrire $z^2+4=(z-2i)(z+2i)$ et lire directement les racines.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Mettre sous forme canonique.**
On observe que $z^2+2z+2=(z+1)^2-1+2=(z+1)^2+1$, en utilisant $(z+1)^2=z^2+2z+1$.
**Étape 2 — Factoriser avec $i$.**
Comme $1=-i^2$, on a $(z+1)^2+1=(z+1)^2-i^2=(z+1-i)(z+1+i)$.
**Étape 3 — Éliminer les autres propositions.**
A correspond à $z^2-2z+2$, C développe un terme croisé erroné, D oublie le $+1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(z+1-i)(z+1+i)$ ».`,
    r`**Étape 1 — Utiliser les relations somme-produit.**
Pour $z^2+z+1=0$, on a $z_1+z_2=-1$ et $z_1z_2=1$. On cherche $z_1^2+z_2^2$.
**Étape 2 — Exprimer la somme des carrés.**
$z_1^2+z_2^2=(z_1+z_2)^2-2z_1z_2=(-1)^2-2\times1=1-2=-1$.
**Étape 3 — Vérifier avec les racines explicites.**
Les racines sont $j=-\frac12+i\frac{\sqrt3}{2}$ et $j^2=\overline j$. On a $j^2+j^4=j^2+j= -1$ puisque $1+j+j^2=0$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Factoriser $z^3-8$.**
On reconnaît la différence de deux cubes : $z^3-8=z^3-2^3=(z-2)(z^2+2z+4)$.
**Étape 2 — Résoudre le facteur quadratique.**
$z^2+2z+4=0$ a pour discriminant $\Delta=4-16=-12$. Ses racines sont $\frac{-2\pm2i\sqrt3}{2}=-1\pm i\sqrt3$.
**Étape 3 — Conclure et éliminer.**
Les solutions sont $2$, $-1+i\sqrt3$ et $-1-i\sqrt3$, soit $3$ solutions distinctes. B et C omettent $2$ ou changent son signe, D compte $6$ solutions. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ solutions ».`,
    r`**Étape 1 — Énoncer le théorème.**
Le théorème de d'Alembert-Gauss affirme que tout polynôme non constant à coefficients complexes possède au moins une racine dans $\mathbb C$.
**Étape 2 — En déduire la formulation demandée.**
Un polynôme de degré au moins $1$ est non constant. Il admet donc au moins une racine dans $\mathbb C$, ce qui revient à dire que $\mathbb C$ est algébriquement clos.
**Étape 3 — Conclure.**
L'affirmation est vraie. Elle garantit que les équations polynomiales ont toutes leurs racines dans $\mathbb C$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la somme des racines.**
Pour un polynôme de degré $4$ à coefficients complexes, la somme des racines est l'opposé du quotient du coefficient de $z^3$ par le coefficient de $z^4$.
**Étape 2 — Appliquer à $z^4+4$.**
Ici le coefficient de $z^4$ vaut $1$ et celui de $z^3$ vaut $0$. La somme des quatre racines est donc $-\frac{0}{1}=0$.
**Étape 3 — Vérifier avec les racines explicites.**
Les racines sont $1+i$, $1-i$, $-1+i$ et $-1-i$ ; leur somme vaut $1+1-1-1=0$ pour les parties réelles et $1-1+1-1=0$ pour les parties imaginaires.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Factoriser $z^3-8$.**
$z^3-8=(z-2)(z^2+2z+4)$. Le facteur $z-2$ donne la racine $2$.
**Étape 2 — Résoudre $z^2+2z+4=0$.**
Son discriminant vaut $\Delta=2^2-4\times1\times4=4-16=-12$. On choisit $\delta=2i\sqrt3$, de carré $-12$. Les racines sont $\frac{-2\pm2i\sqrt3}{2}=-1\pm i\sqrt3$.
**Étape 3 — Conclure et éliminer.**
Les solutions sont $2$, $-1+i\sqrt3$ et $-1-i\sqrt3$. B et C ont un signe erroné sur les racines non réelles, D donne $1\pm i$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $2$, $-1+i\sqrt3$ et $-1-i\sqrt3$ ».`,
    r`**Étape 1 — Déterminer le module des solutions.**
Écrivons $z=re^{i\theta}$ avec $r>0$. L'équation $z^3=8$ devient $r^3e^{3i\theta}=8$. En prenant les modules, $r^3=8$, donc $r=2$.
**Étape 2 — Compter les solutions.**
Les arguments vérifient $3\theta\equiv0\pmod{2\pi}$, soit $\theta\equiv\frac{2k\pi}{3}\pmod{2\pi}$. Il y a trois solutions distinctes, toutes de module $2$.
**Étape 3 — Additionner.**
$|z_1|+|z_2|+|z_3|=2+2+2=6$.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Factoriser par Sophie Germain.**
$z^4+4=(z^2+2)^2-(2z)^2=(z^2+2z+2)(z^2-2z+2)$.
**Étape 2 — Résoudre chaque facteur.**
$z^2+2z+2=(z+1)^2+1$ a pour racines $-1+i$ et $-1-i$. $z^2-2z+2=(z-1)^2+1$ a pour racines $1+i$ et $1-i$.
**Étape 3 — Conclure et éliminer.**
Les quatre solutions sont $1+i$, $1-i$, $-1+i$ et $-1-i$. A donne les racines de $z^4-1$, B et C sont incomplètes ou fausses. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $1+i$, $1-i$, $-1+i$ et $-1-i$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A est la formule des racines d'une équation du second degré dans $\mathbb C$ : si $\delta^2=\Delta$, les racines sont $\frac{-b\pm\delta}{2a}$. A est vraie. B est la factorisation associée : $az^2+bz+c=a(z-z_1)(z-z_2)$. B est vraie.
**Étape 2 — Réfuter C et vérifier D.**
C : $z=i$ vérifie $i^2+1=0$, donc $z^2+1$ admet des racines dans $\mathbb C$. C est fausse. D : $z^3-8=(z-2)(z^2+2z+4)$ par différence de cubes. D est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $a\ne0$, si $\delta^2=\Delta=b^2-4ac$, les racines de $az^2+bz+c$ sont $\frac{-b\pm\delta}{2a}$. », la proposition B : « Pour $a\ne0$, si $z_1$ et $z_2$ sont les racines de $az^2+bz+c$, alors $az^2+bz+c=a(z-z_1)(z-z_2)$. » et la proposition D : « $z^3-8=(z-2)(z^2+2z+4)$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la différence de cubes donne $z^3-8=(z-2)(z^2+2z+4)$. A est vraie. B : $2^3=8$, donc $2$ est racine de $z^3-8$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $z^2+2z+4=0$ a pour discriminant $-12$, ses racines sont $\frac{-2\pm2i\sqrt3}{2}=-1\pm i\sqrt3$. C est vraie. D : l'équation $z^3=8$ possède $3$ solutions dans $\mathbb C$ (le polynôme est de degré $3$ et ses trois racines sont distinctes). D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z^3-8=(z-2)(z^2+2z+4)$. », la proposition B : « $2$ est racine du polynôme $z^3-8$. » et la proposition C : « Les solutions de $z^2+2z+4=0$ sont $-1+i\sqrt3$ et $-1-i\sqrt3$. ».`,
    r`**Étape 1 — Utiliser l'identité de Sophie Germain.**
$z^4+4=(z^2+2)^2-(2z)^2$. On reconnaît $A^2-B^2$ avec $A=z^2+2$ et $B=2z$.
**Étape 2 — Factoriser.**
$z^4+4=(z^2+2-2z)(z^2+2+2z)=(z^2-2z+2)(z^2+2z+2)$.
**Étape 3 — Identifier $a$ et $b$.**
En comparant avec $(z^2+az+b)(z^2-az+b)$, on lit $a=2$ et $b=2$. La proposition C est correcte ; A, B et D donnent un produit différent.

> **Conclusion.** La bonne réponse est la proposition C : « $(2,2)$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $z^2-2(1+i)z+a=0$, on a $\Delta=\bigl(-2(1+i)\bigr)^2-4a=4(1+i)^2-4a$. Or $(1+i)^2=2i$, donc $\Delta=8i-4a$.
**Étape 2 — Imposer la racine double.**
Le polynôme admet une racine double si et seulement si $\Delta=0$, ce qui donne $8i-4a=0$, soit $a=2i$.
**Étape 3 — Calculer le module.**
$|a|=|2i|=2|i|=2$. La racine double est alors $1+i$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Factoriser $P$.**
$P(z)=z^3-8=(z-2)(z^2+2z+4)$. Les racines non réelles sont les racines de $z^2+2z+4=0$.
**Étape 2 — Utiliser somme et produit.**
Pour ces deux racines $z_1$ et $z_2$, on a $z_1+z_2=-2$ et $z_1z_2=4$. La somme de leurs inverses vaut $\frac{1}{z_1}+\frac{1}{z_2}=\frac{z_1+z_2}{z_1z_2}$.
**Étape 3 — Calculer et éliminer.**
On obtient $\frac{-2}{4}=-\frac12$. La proposition B est correcte ; A est l'opposé, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac12$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
La propriété « si $z_0$ est racine, alors $\overline{z_0}$ est racine » est vraie pour les polynômes à coefficients réels, mais pas pour des coefficients complexes quelconques.
**Étape 2 — Expliciter le contre-exemple.**
Considérons $P(z)=z-i$. Son coefficient est complexe et $z_0=i$ est racine car $P(i)=i-i=0$. Or $P(\overline{i})=P(-i)=-i-i=-2i\ne0$.
**Étape 3 — Conclure.**
Ainsi $\overline{z_0}=-i$ n'est pas racine. L'affirmation générale est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la formule des racines dans $\mathbb C$ lorsque $\delta^2=\Delta$. A est vraie. B : $z^3-8=(z-2)(z^2+2z+4)$ et les racines de $z^2+2z+4$ sont $-1\pm i\sqrt3$. B est vraie. C : la factorisation de Sophie Germain donne $z^4+4=(z^2+2z+2)(z^2-2z+2)$, d'où les quatre facteurs linéaires indiqués. C est vraie.
**Étape 2 — Réfuter D.**
D est fausse : le théorème de d'Alembert-Gauss donne des racines complexes, pas nécessairement réelles. Par exemple $z^3-i=0$ n'a aucune racine réelle, car $x^3=i$ est impossible pour $x\in\mathbb R$.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $a\ne0$, si $\delta^2=\Delta=b^2-4ac$, les racines de $az^2+bz+c$ sont $\frac{-b\pm\delta}{2a}$. », la proposition B : « $z^3-8=(z-2)(z^2+2z+4)$ et les racines de $z^2+2z+4$ sont $-1\pm i\sqrt3$. » et la proposition C : « $z^4+4=(z+1-i)(z+1+i)(z-1-i)(z-1+i)$. ».`,
  ],
  "exp-complexes-algebrique-p11-s3": [
    r`**Étape 1 — Identifier les coefficients.** 
Pour $z^2-3z+2=0$, on a $a=1$, $b=-3$ et $c=2$.

**Étape 2 — Appliquer la formule du discriminant.** 
$$\Delta=b^2-4ac=(-3)^2-4\times1\times2.$$

**Étape 3 — Calculer.** 
$$\Delta=9-8=1.$$
Comme $\Delta>0$, l'équation admet deux racines réelles distinctes, à savoir $\frac{3-1}{2}=1$ et $\frac{3+1}{2}=2$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $z^2-5z+6=0$, on a $a=1$, $b=-5$, $c=6$, donc :
$$\Delta=(-5)^2-4\times1\times6=25-24=1.$$

**Étape 2 — Calculer les racines.** 
$$\Delta>0,\qquad z=\frac{5\pm\sqrt1}{2}.$$
On obtient :
$$z_1=\frac{5-1}{2}=2,\qquad z_2=\frac{5+1}{2}=3.$$

**Étape 3 — Conclure.** 
Les solutions sont $2$ et $3$ ; la plus grande est $3$. On vérifie aussi que la somme $2+3=5$ et le produit $2\times3=6$ sont cohérents avec les coefficients.

> **Conclusion.** La plus grande racine vaut $\boxed{3}$.`,
    r`**Étape 1 — Écrire la formule des racines quand $\Delta<0$.** 
Pour $az^2+bz+c=0$ avec $a,b,c\in\mathbb{R}$, $a\ne0$ et $\Delta<0$, les racines dans $\mathbb{C}$ sont :
$$z_1=\frac{-b-i\sqrt{-\Delta}}{2a},\qquad z_2=\frac{-b+i\sqrt{-\Delta}}{2a}.$$

**Étape 2 — Comparer les deux racines.** 
Les parties réelles sont égales à $-\frac{b}{2a}$, et les parties imaginaires sont opposées : $\pm\frac{\sqrt{-\Delta}}{2a}$.

**Étape 3 — Conclure.** 
On a donc $z_2=\overline{z_1}$ : les deux solutions sont bien des nombres complexes conjugués, et ils ne sont pas réels puisque $\sqrt{-\Delta}>0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier la forme de l'équation.** 
L'équation $z^2+1=0$ s'écrit $z^2=-1$.

**Étape 2 — Utiliser $i^2=-1$.** 
Les nombres dont le carré vaut $-1$ sont $i$ et $-i$, car :
$$i^2=-1,\qquad (-i)^2=i^2=-1.$$

**Étape 3 — Conclure.** 
Les solutions dans $\mathbb{C}$ sont donc $i$ et $-i$. On peut aussi appliquer la formule du second degré avec $\Delta=0^2-4\times1\times1=-4$, d'où $z=\frac{\pm i\sqrt4}{2}=\pm i$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $i$ et $-i$ ».`,
    r`**Étape 1 — Identifier les coefficients.** 
Pour $z^2-4z+1=0$, on a $a=1$, $b=-4$ et $c=1$.

**Étape 2 — Appliquer la formule de la somme.** 
Pour $az^2+bz+c=0$ avec $a\ne0$, la somme des deux racines (réelles ou complexes) vaut :
$$z_1+z_2=-\frac{b}{a}.$$

**Étape 3 — Calculer.** 
$$z_1+z_2=-\frac{-4}{1}=4.$$
On peut vérifier que $\Delta=16-4=12>0$ et que les racines réelles $2-\sqrt3$ et $2+\sqrt3$ ont bien pour somme $4$.

> **Conclusion.** La somme des racines vaut $\boxed{4}$.`,
    r`**Étape 1 — Identifier les coefficients.** 
Pour $z^2+2z+5=0$, on a $a=1$, $b=2$ et $c=5$.

**Étape 2 — Appliquer la formule.** 
$$\Delta=b^2-4ac=2^2-4\times1\times5.$$

**Étape 3 — Calculer et vérifier.** 
$$\Delta=4-20=-16.$$
Comme $\Delta<0$, les racines sont conjuguées et non réelles :
$$z=\frac{-2\pm i\sqrt{16}}{2}=\frac{-2\pm4i}{2}=-1\pm2i.$$
On vérifie que $(-1+2i)^2+2(-1+2i)+5=(-3-4i)+(-2+4i)+5=0$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-16$ ».`,
    r`**Étape 1 — Identifier les coefficients.** 
Pour $2z^2-3z+1=0$, on a $a=2$, $b=-3$ et $c=1$.

**Étape 2 — Appliquer la formule du produit.** 
Pour $az^2+bz+c=0$ avec $a\ne0$, le produit des deux racines vaut :
$$z_1z_2=\frac{c}{a}.$$

**Étape 3 — Calculer.** 
$$z_1z_2=\frac12=0{,}5.$$
On peut vérifier en résolvant : $\Delta=9-8=1$, les racines sont $\frac{3-1}{4}=\frac12$ et $\frac{3+1}{4}=1$, dont le produit vaut bien $\frac12$.

> **Conclusion.** Le produit des racines vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $z^2-2z+2=0$, on a $a=1$, $b=-2$, $c=2$, donc :
$$\Delta=(-2)^2-4\times1\times2=4-8=-4.$$

**Étape 2 — Appliquer la formule quand $\Delta<0$.** 
$$\sqrt{-\Delta}=\sqrt4=2,$$
donc :
$$z=\frac{2\pm2i}{2}=1\pm i.$$

**Étape 3 — Conclure.** 
Les solutions sont $1+i$ et $1-i$. La proposition C est correcte. On vérifie que leur somme vaut $2$ et leur produit $1^2+1^2=2$.

> **Conclusion.** La bonne réponse est la proposition C : « $1\pm i$ ».`,
    r`**Étape 1 — Rappeler le critère.** 
Pour $az^2+bz+c=0$ à coefficients réels, si $\Delta<0$, les deux racines sont conjuguées et non réelles. Calculons le discriminant de chaque équation.

**Étape 2 — Tester A, B et C.** 
- A : $z^2+1=0$ a $\Delta=-4<0$ : deux racines non réelles conjuguées. A convient.
- B : $z^2-2z+2=0$ a $\Delta=4-8=-4<0$ : deux racines non réelles conjuguées. B convient.
- C : $z^2-4=0$ a $\Delta=16>0$ : deux racines réelles. C ne convient pas.

**Étape 3 — Tester D.** 
$z^2+2z+5=0$ a $\Delta=4-20=-16<0$ : deux racines non réelles conjuguées. D convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z^2+1=0$ », la proposition B : « $z^2-2z+2=0$ » et la proposition D : « $z^2+2z+5=0$ ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $z^2-6z+9=0$ :
$$\Delta=(-6)^2-4\times1\times9=36-36=0.$$

**Étape 2 — Appliquer la formule de la racine double.** 
Quand $\Delta=0$, l'unique racine (double) vaut :
$$z=-\frac{b}{2a}=-\frac{-6}{2\times1}=3.$$

**Étape 3 — Vérifier.** 
On reconnaît l'identité remarquable :
$$z^2-6z+9=(z-3)^2,$$
donc $z=3$ est bien racine double.

> **Conclusion.** La racine double vaut $\boxed{3}$.`,
    r`**Étape 1 — Exprimer $z_1+z_2$ et $z_1z_2$.** 
Pour $z^2-2z+4=0$, on a $a=1$, $b=-2$, $c=4$, donc :
$$s=z_1+z_2=-\frac{b}{a}=2,\qquad p=z_1z_2=\frac{c}{a}=4.$$

**Étape 2 — Utiliser l'identité $z_1^2+z_2^2=s^2-2p$.** 
$$z_1^2+z_2^2=(z_1+z_2)^2-2z_1z_2=s^2-2p.$$

**Étape 3 — Calculer.** 
$$z_1^2+z_2^2=2^2-2\times4=4-8=-4.$$
Le résultat est réel négatif, ce qui est cohérent puisque les racines $1\pm i\sqrt3$ sont conjuguées.

> **Conclusion.** On a $z_1^2+z_2^2=\boxed{-4}$.`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $z^2-2z+4=0$ :
$$\Delta=(-2)^2-4\times1\times4=4-16=-12.$$

**Étape 2 — Appliquer la formule.** 
Comme $\Delta<0$ :
$$z=\frac{2\pm i\sqrt{12}}{2}.$$
Or $\sqrt{12}=2\sqrt3$, donc :
$$z=\frac{2\pm2i\sqrt3}{2}=1\pm i\sqrt3.$$

**Étape 3 — Conclure.** 
Les solutions sont $1+i\sqrt3$ et $1-i\sqrt3$. La proposition B est correcte. Leur somme vaut $2$ et leur produit $1^2+3=4$.

> **Conclusion.** La bonne réponse est la proposition B : « $1\pm i\sqrt3$ ».`,
    r`**Étape 1 — Vérifier A.** 
Quand $\Delta<0$ avec des coefficients réels, la formule $z=\frac{-b\pm i\sqrt{-\Delta}}{2a}$ donne deux racines conjuguées, de partie imaginaire non nulle. A est vraie.

**Étape 2 — Vérifier B et C.** 
Ces relations sont les formules de Viète, valables pour toute équation du second degré :
$$z_1+z_2=-\frac{b}{a},\qquad z_1z_2=\frac{c}{a}.$$
B et C sont vraies.

**Étape 3 — Éliminer D.** 
Quand $\Delta<0$, les racines ont une partie imaginaire non nulle : elles ne sont pas réelles. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Elle possède deux racines conjuguées non réelles. », la proposition B : « La somme des racines vaut $-\dfrac{b}{a}$. » et la proposition C : « Le produit des racines vaut $\dfrac{c}{a}$. ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $z^2-4z+5=0$ :
$$\Delta=(-4)^2-4\times1\times5=16-20=-4.$$

**Étape 2 — Expliciter les racines.** 
$$\sqrt{-\Delta}=2,\qquad z=\frac{4\pm2i}{2}=2\pm i.$$
Les racines sont donc $z_1=2+i$ et $z_2=2-i$.

**Étape 3 — Calculer le module au carré.** 
Pour $z_1=2+i$ :
$$\lvert z_1\rvert^2=2^2+1^2=5.$$
On obtient le même résultat pour $z_2$ et pour le produit $z_1z_2=\frac{c}{a}=5$.

> **Conclusion.** Le module au carré vaut $\boxed{5}$.`,
    r`**Étape 1 — Rappeler le critère de la racine double.** 
Une équation $az^2+bz+c=0$ possède une racine double si et seulement si son discriminant $\Delta=b^2-4ac$ est nul.

**Étape 2 — Calculer les discriminants.** 
- Pour $z^2-4=0$ : $\Delta=0-4\times1\times(-4)=16>0$.
- Pour $z^2+4=0$ : $\Delta=0-16=-16<0$.
- Pour $z^2-2z+4=0$ : $\Delta=4-16=-12<0$.
- Pour $z^2-4z+4=0$ : $\Delta=16-16=0$.

**Étape 3 — Conclure.** 
Seule la dernière équation a un discriminant nul ; elle s'écrit $(z-2)^2=0$ et admet la racine double $2$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $z^2-4z+4=0$ ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $z^2-2z+4=0$ : $\Delta=(-2)^2-4\times1\times4=-12<0$.

**Étape 2 — Expliciter les racines.** 
$$z=\frac{2\pm i\sqrt{12}}{2}=1\pm i\sqrt3.$$

**Étape 3 — Calculer le module.** 
Pour $z_1=1+i\sqrt3$ :
$$\lvert z_1\rvert=\sqrt{1^2+(\sqrt3)^2}=\sqrt{1+3}=\sqrt4=2.$$
On trouve le même module pour la racine conjuguée $z_2=1-i\sqrt3$, et l'on vérifie que $z_1z_2=4$ donne $\lvert z_1\rvert\,\lvert z_2\rvert=4$, soit $\lvert z_1\rvert=2$.

> **Conclusion.** Le module de chaque racine vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer les racines de $z^2-2z+2=0$.** 
$$\Delta=(-2)^2-4\times1\times2=-4,$$
donc :
$$z=\frac{2\pm2i}{2}=1\pm i.$$

**Étape 2 — Factoriser avec ces racines.** 
Pour $a=1$, $z_1=1+i$ et $z_2=1-i$, la factorisation est :
$$z^2-2z+2=(z-z_1)(z-z_2)=(z-1-i)(z-1+i).$$

**Étape 3 — Conclure.** 
La proposition C est correcte. On peut vérifier que $(z-1-i)(z-1+i)=(z-1)^2+1=z^2-2z+2$.

> **Conclusion.** La bonne réponse est la proposition C : « $(z-1-i)(z-1+i)$ ».`,
    r`**Étape 1 — Exprimer somme et produit des racines.** 
Pour $z^2-2z+4=0$ :
$$s=z_1+z_2=2,\qquad p=z_1z_2=4.$$

**Étape 2 — Utiliser l'identité des cubes.** 
$$z_1^3+z_2^3=(z_1+z_2)^3-3z_1z_2(z_1+z_2)=s^3-3ps.$$

**Étape 3 — Calculer.** 
$$z_1^3+z_2^3=2^3-3\times4\times2=8-24=-16.$$
On peut vérifier avec les racines $1\pm i\sqrt3$ : leur cube est réel et la somme des deux cubes vaut bien $-16$.

> **Conclusion.** On a $z_1^3+z_2^3=\boxed{-16}$.`,
    r`**Étape 1 — Vérifier A, B et C.** 
- A : si $\Delta>0$, les deux racines $\frac{-b\pm\sqrt{\Delta}}{2a}$ sont réelles et distinctes. A est vraie.
- B : si $\Delta=0$, la racine double vaut $-\frac{b}{2a}$. B est vraie.
- C : si $\Delta<0$, les racines sont $\frac{-b\pm i\sqrt{-\Delta}}{2a}$, conjuguées et non réelles. C est vraie.

**Étape 2 — Examiner D.** 
La somme des racines vaut $-\frac{b}{a}$, et non $\frac{b}{a}$. Le signe proposé est donc faux.

**Étape 3 — Conclure.** 
La proposition D est fausse, les trois premières sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\Delta>0$, l'équation possède deux racines réelles distinctes. », la proposition B : « Si $\Delta=0$, l'équation possède une racine double égale à $-\dfrac{b}{2a}$. » et la proposition C : « Si $\Delta<0$, l'équation possède deux racines conjuguées non réelles. ».`,
    r`**Étape 1 — Identifier les coefficients.** 
Pour $2z^2+3z-5=0$, on a $a=2$, $b=3$ et $c=-5$.

**Étape 2 — Appliquer la formule de la somme.** 
$$z_1+z_2=-\frac{b}{a}.$$

**Étape 3 — Calculer.** 
$$z_1+z_2=-\frac{3}{2}.$$
On peut vérifier en résolvant : $\Delta=9+40=49$, les racines sont $\frac{-3+7}{4}=1$ et $\frac{-3-7}{4}=-\frac52$, dont la somme vaut $1-\frac52=-\frac32$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-\dfrac32$ ».`,
  ],
  "exp-complexes-algebrique-p11-s4": [
    r`**Étape 1 — Se ramener au cas d'un réel négatif.** 
Le nombre $\alpha=-4$ est un réel strictement négatif. On écrit $\alpha=-1\times4$.

**Étape 2 — Utiliser $i^2=-1$.** 
Les nombres dont le carré vaut $-4$ vérifient :
$$z^2=-4\iff z^2=4i^2\iff z=2i\ \text{ou}\ z=-2i.$$

**Étape 3 — Conclure.** 
Les racines carrées de $-4$ sont donc $\pm2i$. La proposition B est correcte. Attention, $\pm2$ sont les racines carrées de $4$, pas de $-4$.

> **Conclusion.** La bonne réponse est la proposition B : « $\pm2i$ ».`,
    r`**Étape 1 — Utiliser la formule de $x^2$.** 
Pour $\alpha=a+ib=3+4i$ non nul :
$$x^2=\frac{\lvert\alpha\rvert+a}{2}.$$
Ici $\lvert\alpha\rvert=\sqrt{3^2+4^2}=\sqrt{25}=5$ et $a=3$.

**Étape 2 — Calculer $x^2$.** 
$$x^2=\frac{5+3}{2}=\frac82=4.$$

**Étape 3 — Choisir le signe.** 
Comme $x>0$, on prend $x=\sqrt4=2$. On peut vérifier que $(2+i)^2=4+4i-1=3+4i$, donc $2+i$ est bien une racine carrée de $\alpha$.

> **Conclusion.** On a $x=\boxed{2}$.`,
    r`**Étape 1 — Écrire l'équation $z^2=\alpha$.** 
Soit $\alpha\ne0$. Une racine carrée de $\alpha$ est un nombre complexe $z$ tel que $z^2=\alpha$.

**Étape 2 — Utiliser l'opposé.** 
Si $z^2=\alpha$, alors $(-z)^2=z^2=\alpha$ : l'opposé $-z$ est aussi racine carrée de $\alpha$. De plus, si $z\ne0$, alors $-z\ne z$.

**Étape 3 — Conclure.** 
Le cours établit qu'il n'y a pas d'autre racine : tout $\alpha\ne0$ possède exactement deux racines carrées, qui sont opposées. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $z^2$.** 
Pour $z=x+iy$ :
$$z^2=x^2-y^2+2ixy.$$

**Étape 2 — Identifier les parties réelle et imaginaire.** 
Si $z^2=\alpha=a+ib$, alors :
$$x^2-y^2=a,\qquad 2xy=b,\qquad x^2+y^2=\lvert\alpha\rvert.$$
La dernière égalité vient de $\lvert z^2\rvert=\lvert z\rvert^2=x^2+y^2$.

**Étape 3 — Isoler $x^2$.** 
En additionnant $x^2+y^2=\lvert\alpha\rvert$ et $x^2-y^2=a$ :
$$2x^2=\lvert\alpha\rvert+a,$$
donc $x^2=\frac{\lvert\alpha\rvert+a}{2}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{\lvert\alpha\rvert+a}{2}$ ».`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=8+6i$ :
$$\lvert\alpha\rvert=\sqrt{8^2+6^2}=\sqrt{64+36}=\sqrt{100}=10.$$

**Étape 2 — Calculer $y^2$.** 
Avec $a=8$ et $b=6$ :
$$y^2=\frac{\lvert\alpha\rvert-a}{2}=\frac{10-8}{2}=1.$$

**Étape 3 — Choisir le signe de $y$.** 
On a $2xy=b=6>0$, donc $x$ et $y$ ont le même signe. Comme $x>0$, on a $y>0$, donc $y=1$. On vérifie que $(3+i)^2=8+6i$.

> **Conclusion.** On a $y=\boxed{1}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=5-12i$ :
$$\lvert\alpha\rvert=\sqrt{5^2+(-12)^2}=\sqrt{25+144}=13.$$

**Étape 2 — Calculer $x^2$ et $y^2$.** 
$$x^2=\frac{13+5}{2}=9,\qquad y^2=\frac{13-5}{2}=4.$$
Donc $x=\pm3$ et $y=\pm2$.

**Étape 3 — Utiliser le signe de $b$.** 
Ici $b=-12<0$, donc $xy<0$ : $x$ et $y$ sont de signes opposés. Les nombres $3-2i$ et son opposé $-3+2i$ conviennent. Vérifions : $(3-2i)^2=9-12i-4=5-12i$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\pm(3-2i)$ ».`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=-3+4i$ :
$$\lvert\alpha\rvert=\sqrt{(-3)^2+4^2}=\sqrt{9+16}=5.$$

**Étape 2 — Calculer $x^2$ et $y^2$.** 
Avec $a=-3$ :
$$x^2=\frac{5+(-3)}{2}=1,\qquad y^2=\frac{5-(-3)}{2}=\frac82=4.$$

**Étape 3 — Choisir les signes.** 
Comme $b=4>0$, on a $xy>0$. Avec $y>0$, on prend $x>0$ : $x=1$ et $y=2$. Vérifions : $(1+2i)^2=1+4i-4=-3+4i$. Donc $y=2$.

> **Conclusion.** On a $y=\boxed{2}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=-5+12i$ :
$$\lvert\alpha\rvert=\sqrt{(-5)^2+12^2}=\sqrt{25+144}=13.$$

**Étape 2 — Calculer $x^2$ et $y^2$.** 
Avec $a=-5$ :
$$x^2=\frac{13-5}{2}=4,\qquad y^2=\frac{13+5}{2}=9.$$
Donc $x=\pm2$ et $y=\pm3$.

**Étape 3 — Utiliser le signe de $b$.** 
Ici $b=12>0$, donc $xy>0$ : $x$ et $y$ ont le même signe. Les solutions sont $2+3i$ et $-2-3i$. Vérifions : $(2+3i)^2=4+12i-9=-5+12i$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\pm(2+3i)$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
Les deux racines carrées d'un complexe non nul $\alpha$ sont opposées : si $z$ est racine, alors $-z$ l'est aussi, car $(-z)^2=z^2=\alpha$. A et B sont vraies.

**Étape 2 — Vérifier C.** 
Si $\alpha<0$, alors $-\alpha>0$ et :
$$(i\sqrt{-\alpha})^2=i^2(-\alpha)=(-1)(-\alpha)=\alpha,$$
donc $\pm i\sqrt{-\alpha}$ sont les racines carrées de $\alpha$. C est vraie.

**Étape 3 — Éliminer D.** 
Si $\alpha>0$, ses racines carrées sont les réels $\pm\sqrt{\alpha}$, et non $\pm i\sqrt{\alpha}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les deux racines carrées de $\alpha$ sont opposées. », la proposition B : « Si $z$ est racine carrée de $\alpha$, alors $-z$ l'est aussi. » et la proposition C : « Si $\alpha<0$, ses racines carrées sont $\pm i\sqrt{-\alpha}$. ».`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=7+24i$ :
$$\lvert\alpha\rvert=\sqrt{7^2+24^2}=\sqrt{49+576}=\sqrt{625}=25.$$

**Étape 2 — Calculer $x^2$.** 
Avec $a=7$ :
$$x^2=\frac{25+7}{2}=\frac{32}{2}=16.$$

**Étape 3 — Choisir le signe.** 
Comme $x>0$, on prend $x=4$. On vérifie que $y^2=\frac{25-7}{2}=9$ et que $b=24>0$ impose $xy>0$, donc $y=3$ ; ainsi $(4+3i)^2=7+24i$.

> **Conclusion.** On a $x=\boxed{4}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=-7+24i$ :
$$\lvert\alpha\rvert=\sqrt{(-7)^2+24^2}=\sqrt{49+576}=\sqrt{625}=25.$$

**Étape 2 — Calculer $x^2$.** 
Avec $a=-7$ :
$$x^2=\frac{25+(-7)}{2}=\frac{18}{2}=9.$$

**Étape 3 — Choisir le signe.** 
Comme $x>0$, on prend $x=3$. On peut vérifier que $y^2=\frac{25-(-7)}{2}=16$ et que $b=24>0$ impose $xy>0$, donc $y=4$ ; on a bien $(3+4i)^2=9+24i-16=-7+24i$.

> **Conclusion.** On a $x=\boxed{3}$.`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=15+8i$ :
$$\lvert\alpha\rvert=\sqrt{15^2+8^2}=\sqrt{225+64}=\sqrt{289}=17.$$

**Étape 2 — Calculer $x^2$ et $y^2$.** 
$$x^2=\frac{17+15}{2}=16,\qquad y^2=\frac{17-15}{2}=1.$$

**Étape 3 — Choisir la racine.** 
Comme $b=8>0$, on a $xy>0$, donc $x$ et $y$ ont le même signe. La racine $4+i$ convient : $(4+i)^2=16+8i-1=15+8i$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $4+i$ ».`,
    r`**Étape 1 — Vérifier les formules de $x^2$ et $y^2$.** 
En écrivant $z^2=\alpha$ et en utilisant $x^2+y^2=\lvert\alpha\rvert$, on obtient :
$$x^2=\frac{\lvert\alpha\rvert+a}{2},\qquad y^2=\frac{\lvert\alpha\rvert-a}{2}.$$
A et B sont vraies.

**Étape 2 — Vérifier le signe de $xy$.** 
La partie imaginaire de $z^2$ vaut $2xy$, et celle de $\alpha$ vaut $b$. Donc $2xy=b$ : le signe de $xy$ est celui de $b$. C est vraie.

**Étape 3 — Éliminer D.** 
Le signe de $xy$ est déterminé par $b$, pas par $a$. La proposition D est fausse ; par exemple, pour $\alpha=-5+12i$, $a<0$ et pourtant $xy>0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2=\dfrac{\lvert\alpha\rvert+a}{2}$ », la proposition B : « $y^2=\dfrac{\lvert\alpha\rvert-a}{2}$ » et la proposition C : « Le signe de $xy$ est celui de $b$. ».`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=-15+8i$ :
$$\lvert\alpha\rvert=\sqrt{(-15)^2+8^2}=\sqrt{225+64}=\sqrt{289}=17.$$

**Étape 2 — Calculer $x^2$.** 
Avec $a=-15$ :
$$x^2=\frac{17+(-15)}{2}=\frac{2}{2}=1.$$

**Étape 3 — Choisir le signe.** 
Comme $x>0$, on prend $x=1$. On vérifie que $y^2=\frac{17-(-15)}{2}=16$ et que $b=8>0$ impose $xy>0$, donc $y=4$ : $(1+4i)^2=1+8i-16=-15+8i$.

> **Conclusion.** On a $x=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.** 
Les racines carrées de $\alpha$ sont de la forme $z$ et $-z$, donc leur somme est nulle : A est vraie. Si $\alpha>0$, les racines réelles $\pm\sqrt{\alpha}$ conviennent, car $(\pm\sqrt{\alpha})^2=\alpha$ : B est vraie.

**Étape 2 — Vérifier C.** 
Si $\alpha<0$, alors $-\alpha>0$ et $(i\sqrt{-\alpha})^2=i^2(-\alpha)=(-1)(-\alpha)=\alpha$. Donc les racines sont $\pm i\sqrt{-\alpha}$ : C est vraie.

**Étape 3 — Éliminer D.** 
Les deux racines d'un complexe non réel ne sont pas conjuguées en général : par exemple, pour $\alpha=3+4i$, les racines sont $2+i$ et $-2-i$, alors que le conjugué de $2+i$ est $2-i$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tout $\alpha$ non réel, ses deux racines carrées sont conjuguées. ».`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=9-40i$ :
$$\lvert\alpha\rvert=\sqrt{9^2+(-40)^2}=\sqrt{81+1600}=\sqrt{1681}=41.$$

**Étape 2 — Calculer $x^2$.** 
Avec $a=9$ :
$$x^2=\frac{41+9}{2}=\frac{50}{2}=25.$$

**Étape 3 — Choisir le signe.** 
Comme $x>0$, on prend $x=5$. On vérifie que $y^2=\frac{41-9}{2}=16$ et que $b=-40<0$ impose $xy<0$, donc $y=-4$ : $(5-4i)^2=25-40i-16=9-40i$.

> **Conclusion.** On a $x=\boxed{5}$.`,
    r`**Étape 1 — Relier le signe de $xy$ à celui de $b$.** 
Pour $z=x+iy$ racine carrée de $\alpha=a+ib$, on a :
$$z^2=(x^2-y^2)+2ixy=\alpha.$$
En identifiant les parties imaginaires : $2xy=b$.

**Étape 2 — Utiliser l'hypothèse $b>0$.** 
Comme $2>0$, l'égalité $2xy=b>0$ équivaut à $xy>0$. Donc $x$ et $y$ sont de même signe, c'est-à-dire tous deux positifs ou tous deux négatifs.

**Étape 3 — Conclure.** 
La racine dont les parties réelle et imaginaire sont de même signe est celle qui vérifie $xy>0$. La proposition A est correcte. L'autre racine, son opposée, vérifie $xy<0$.

> **Conclusion.** La bonne réponse est la proposition A : « Elle vérifie $xy>0$. ».`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=3-4i$ :
$$\lvert\alpha\rvert=\sqrt{3^2+(-4)^2}=\sqrt{9+16}=5.$$

**Étape 2 — Calculer $x^2$ et $y^2$.** 
$$x^2=\frac{5+3}{2}=4,\qquad y^2=\frac{5-3}{2}=1.$$

**Étape 3 — Choisir les signes.** 
Comme $x>0$, on a $x=2$. La partie imaginaire de $\alpha$ est $b=-4<0$, donc $xy<0$ : avec $x>0$, on obtient $y<0$, soit $y=-1$. Vérifions : $(2-i)^2=4-4i-1=3-4i$.

> **Conclusion.** On a $y=\boxed{-1}$.`,
    r`**Étape 1 — Développer $z^2$.** 
Pour $z=x+iy$ :
$$z^2=(x^2-y^2)+2ixy.$$

**Étape 2 — Identifier avec $\alpha=a+ib$.** 
On obtient :
$$x^2-y^2=a,\qquad 2xy=b.$$

**Étape 3 — Utiliser le module.** 
Comme $\lvert z^2\rvert=\lvert z\rvert^2=x^2+y^2$ et $\lvert z^2\rvert=\lvert\alpha\rvert$, on a :
$$x^2+y^2=\lvert\alpha\rvert.$$
Les propositions A, B et C sont donc vraies. La proposition D est fausse : $x^2+y^2$ vaut $\lvert\alpha\rvert$, et non $a$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2+y^2=\lvert\alpha\rvert$ », la proposition B : « $x^2-y^2=a$ » et la proposition C : « $2xy=b$ ».`,
    r`**Étape 1 — Calculer le module de $\alpha$.** 
Pour $\alpha=-8+6i$ :
$$\lvert\alpha\rvert=\sqrt{(-8)^2+6^2}=\sqrt{64+36}=10.$$

**Étape 2 — Calculer $x^2$ et $y^2$.** 
Avec $a=-8$ :
$$x^2=\frac{10+(-8)}{2}=1,\qquad y^2=\frac{10-(-8)}{2}=9.$$
Donc $x=\pm1$ et $y=\pm3$.

**Étape 3 — Utiliser le signe de $b$.** 
Ici $b=6>0$, donc $xy>0$ : $x$ et $y$ ont le même signe. Les solutions sont $1+3i$ et $-1-3i$. Vérifions : $(1+3i)^2=1+6i-9=-8+6i$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\pm(1+3i)$ ».`,
  ],
  "exp-complexes-algebrique-p11-s5": [
    r`**Étape 1 — Identifier les coefficients.** 
Pour $z^2-(3+2i)z+(1-i)=0$, on a $a=1$, $b=-(3+2i)$ et $c=1-i$.

**Étape 2 — Appliquer la formule de la somme.** 
Pour $az^2+bz+c=0$ avec $a\ne0$, la somme des deux racines (dans $\mathbb{C}$) vaut :
$$z_1+z_2=-\frac{b}{a}.$$

**Étape 3 — Calculer.** 
$$z_1+z_2=-\frac{-(3+2i)}{1}=3+2i.$$
La proposition B est correcte. Cette formule reste valable avec des coefficients complexes.

> **Conclusion.** La bonne réponse est la proposition B : « $3+2i$ ».`,
    r`**Étape 1 — Identifier $a$ et $c$.** 
Pour $2z^2+(1-i)z+3i=0$, on a $a=2$, $b=1-i$ et $c=3i$.

**Étape 2 — Appliquer la formule du produit.** 
$$z_1z_2=\frac{c}{a}=\frac{3i}{2}=\frac32i.$$

**Étape 3 — Lire la partie imaginaire.** 
Le produit vaut $1{,}5i$, donc sa partie imaginaire est $1{,}5$. On peut aussi l'écrire $0+\frac32i$. Cette formule $z_1z_2=\frac{c}{a}$ reste valable même si $a,b,c$ sont complexes, ce qui est bien le cas ici.

> **Conclusion.** La partie imaginaire vaut $\boxed{1.5}$.`,
    r`**Étape 1 — Écrire l'équation avec $\Delta=0$.** 
Si $\Delta=b^2-4ac=0$ et $a\ne0$, alors :
$$az^2+bz+c=a\left(z+\frac{b}{2a}\right)^2.$$

**Étape 2 — Résoudre.** 
L'équation équivaut donc à :
$$\left(z+\frac{b}{2a}\right)^2=0,$$
soit $z=-\frac{b}{2a}$.

**Étape 3 — Conclure.** 
Cette valeur est racine double : la factorisation fait apparaître deux fois le même facteur. L'affirmation est vraie, y compris lorsque $a,b,c$ sont complexes.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les coefficients.** 
Pour $z^2-2iz-1=0$, on a $a=1$, $b=-2i$ et $c=-1$.

**Étape 2 — Calculer le discriminant.** 
$$\Delta=(-2i)^2-4\times1\times(-1)=4i^2+4=-4+4=0.$$

**Étape 3 — Appliquer la formule de la racine double.** 
$$z=-\frac{b}{2a}=-\frac{-2i}{2}=i.$$
On vérifie que $z^2-2iz-1=(z-i)^2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $i$ ».`,
    r`**Étape 1 — Factoriser le polynôme.** 
On remarque que :
$$z^2-(1+i)z+i=(z-1)(z-i).$$
En effet, la somme des racines vaut $1+i$ et leur produit vaut $i$.

**Étape 2 — Résoudre.** 
L'équation équivaut donc à $(z-1)(z-i)=0$, d'où :
$$z=1\quad\text{ou}\quad z=i.$$

**Étape 3 — Conclure.** 
La racine réelle est $1$ ; l'autre racine, $i$, est imaginaire pure. On peut vérifier en développant $(z-1)(z-i)=z^2-iz-z+i=z^2-(1+i)z+i$, ce qui redonne bien le polynôme initial.

> **Conclusion.** La racine réelle vaut $\boxed{1}$.`,
    r`**Étape 1 — Identifier les coefficients.** 
Pour $z^2-iz+2=0$, on a $a=1$, $b=-i$ et $c=2$.

**Étape 2 — Appliquer la formule du discriminant.** 
$$\Delta=b^2-4ac=(-i)^2-4\times1\times2.$$

**Étape 3 — Calculer.** 
$$(-i)^2=i^2=-1,\qquad \Delta=-1-8=-9.$$
Le discriminant est un réel négatif. Les racines sont alors $z=\frac{i\pm3i}{2}$, soit $2i$ et $-i$ ; on peut vérifier que leur somme vaut $i$ et leur produit $2i\times(-i)=2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-9$ ».`,
    r`**Étape 1 — Identifier $a$ et $c$.** 
Pour $(1+i)z^2-2z+(3-i)=0$, on a $a=1+i$ et $c=3-i$.

**Étape 2 — Calculer le produit des racines.** 
$$z_1z_2=\frac{c}{a}=\frac{3-i}{1+i}.$$
Multiplions par le conjugué $1-i$ :
$$\frac{3-i}{1+i}=\frac{(3-i)(1-i)}{(1+i)(1-i)}=\frac{(3-i)(1-i)}{2}.$$

**Étape 3 — Développer et lire la partie imaginaire.** 
$$(3-i)(1-i)=3-3i-i+i^2=2-4i,$$
donc $z_1z_2=\frac{2-4i}{2}=1-2i$. La partie imaginaire vaut $-2$.

> **Conclusion.** La partie imaginaire vaut $\boxed{-2}$.`,
    r`**Étape 1 — Chercher les racines par la somme et le produit.** 
Pour $z^2-(2+i)z+2i=0$, on a :
$$z_1+z_2=2+i,\qquad z_1z_2=2i.$$

**Étape 2 — Remarquer les nombres $2$ et $i$.** 
On a bien :
$$2+i=2+i,\qquad 2\times i=2i.$$
Les nombres $2$ et $i$ vérifient donc les deux relations de Viète.

**Étape 3 — Vérifier par le discriminant.** 
$$\Delta=(2+i)^2-8i=4+4i-1-8i=3-4i=(2-i)^2.$$
Les racines sont $\frac{2+i\pm(2-i)}{2}$, soit $2$ et $i$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ et $i$ ».`,
    r`**Étape 1 — Vérifier les relations de Viète.** 
Pour $az^2+bz+c=0$ avec $a\ne0$, les formules $z_1+z_2=-\frac{b}{a}$ et $z_1z_2=\frac{c}{a}$ restent valables lorsque les coefficients sont complexes. A et B sont vraies.

**Étape 2 — Vérifier la factorisation.** 
Le polynôme $az^2+bz+c$ admet $z_1$ et $z_2$ pour racines, donc :
$$az^2+bz+c=a(z-z_1)(z-z_2).$$
C est vraie.

**Étape 3 — Éliminer D.** 
Si $\Delta=0$, l'équation possède une racine double, donc les deux racines sont égales et non distinctes. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme des racines vaut $-\dfrac{b}{a}$. », la proposition B : « Le produit des racines vaut $\dfrac{c}{a}$. » et la proposition C : « On peut factoriser $az^2+bz+c=a(z-z_1)(z-z_2)$. ».`,
    r`**Étape 1 — Identifier la racine non réelle.** 
L'énoncé donne les racines $2$ et $i$ : la racine non réelle est $i$.

**Étape 2 — Calculer le module.** 
$$i=0+1i,\qquad \lvert i\rvert=\sqrt{0^2+1^2}=1.$$

**Étape 3 — Conclure.** 
On peut vérifier que $\lvert i\rvert=1$ et que le produit des racines vaut $2i=\frac{c}{a}$, ce qui est cohérent. La somme $2+i$ correspond aussi à $-\frac{b}{a}$. Le module demandé est donc bien $1$.

> **Conclusion.** Le module vaut $\boxed{1}$.`,
    r`**Étape 1 — Identifier la racine concernée.** 
Les racines de $z^2-3z+3+i=0$ sont $1+i$ et $2-i$. Celle dont la partie réelle vaut $2$ est $2-i$.

**Étape 2 — Lire sa partie imaginaire.** 
Dans l'écriture $2-i=2+(-1)i$, le coefficient de $i$ est $-1$.

**Étape 3 — Conclure.** 
La partie imaginaire vaut donc $-1$. On peut vérifier la somme des racines : $(1+i)+(2-i)=3$, ce qui correspond à $-\frac{b}{a}=3$.

> **Conclusion.** La partie imaginaire vaut $\boxed{-1}$.`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $z^2-z+1+i=0$, on a $a=1$, $b=-1$ et $c=1+i$ :
$$\Delta=(-1)^2-4\times1\times(1+i)=1-4-4i=-3-4i.$$

**Étape 2 — Trouver une racine carrée de $\Delta$.** 
On vérifie que :
$$(1-2i)^2=1-4i+(-2i)^2=1-4i-4=-3-4i.$$
On peut donc prendre $\delta=1-2i$.

**Étape 3 — Appliquer la formule.** 
$$z=\frac{1\pm(1-2i)}{2}.$$
Avec le signe $+$ : $z=\frac{2-2i}{2}=1-i$. Avec le signe $-$ : $z=\frac{2i}{2}=i$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1-i$ et $i$ ».`,
    r`**Étape 1 — Développer $(1-2i)^2$.** 
$$(1-2i)^2=1-4i+(2i)^2=1-4i-4=-3-4i.$$
Donc $1-2i$ est une racine carrée de $-3-4i$. La proposition A est vraie.

**Étape 2 — Utiliser l'opposé.** 
Si $\delta^2=-3-4i$, alors $(-\delta)^2=\delta^2=-3-4i$. L'opposé de $1-2i$ est $-1+2i$. La proposition B est vraie.

**Étape 3 — Éliminer les deux autres.** 
Pour $1+2i$ : $(1+2i)^2=1+4i-4=-3+4i\ne-3-4i$. Pour $-1-2i$, le carré vaut aussi $-3+4i$. C et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1-2i$ » et la proposition B : « $-1+2i$ ».`,
    r`**Étape 1 — Calculer les modules.** 
Pour $z_1=1-i$ :
$$\lvert z_1\rvert^2=1^2+(-1)^2=2.$$
Pour $z_2=i$ :
$$\lvert z_2\rvert^2=0^2+1^2=1.$$

**Étape 2 — Additionner.** 
$$\lvert z_1\rvert^2+\lvert z_2\rvert^2=2+1=3.$$

**Étape 3 — Conclure.** 
La somme des carrés des modules vaut $3$. On peut vérifier que le produit des racines vaut $(1-i)i=i-i^2=1+i=\frac{c}{a}$, ce qui est cohérent avec l'équation initiale.

> **Conclusion.** La somme vaut $\boxed{3}$.`,
    r`**Étape 1 — Identifier les racines.** 
L'équation $z^2-(2+i)z+2i=0$ a pour racines $2$ et $i$. En effet, leur somme vaut $2+i$ et leur produit $2i$.

**Étape 2 — Appliquer la factorisation.** 
Pour $a=1$, $z_1=2$ et $z_2=i$ :
$$z^2-(2+i)z+2i=(z-2)(z-i).$$

**Étape 3 — Conclure.** 
La proposition D est correcte. On peut vérifier en développant :
$$(z-2)(z-i)=z^2-iz-2z+2i=z^2-(2+i)z+2i.$$

> **Conclusion.** La bonne réponse est la proposition D : « $(z-2)(z-i)$ ».`,
    r`**Étape 1 — Calculer l'écart entre les racines.** 
Les racines sont $z_1=2$ et $z_2=1+i$, donc :
$$z_1-z_2=2-(1+i)=1-i.$$

**Étape 2 — Calculer le module au carré.** 
$$\lvert z_1-z_2\rvert^2=\lvert 1-i\rvert^2=1^2+(-1)^2=1+1=2.$$

**Étape 3 — Vérifier par le discriminant.** 
On a $\Delta=(3+i)^2-4(2+2i)=9+6i-1-8-8i=-2i$. Or $\delta=1-i$ est une racine carrée de $-2i$, et les racines sont $\frac{3+i\pm(1-i)}{2}$, soit $2$ et $1+i$. L'écart au carré en module vaut bien $2$.

> **Conclusion.** On a $\lvert z_1-z_2\rvert^2=\boxed{2}$.`,
    r`**Étape 1 — Développer $(1-i)^2$.** 
$$(1-i)^2=1-2i+i^2=1-2i-1=-2i.$$

**Étape 2 — Vérifier les autres propositions.** 
- $(1+i)^2=1+2i+i^2=2i\ne-2i$.
- $(-1-i)^2=(1+i)^2=2i\ne-2i$.
- $(2i)^2=4i^2=-4\ne-2i$.

**Étape 3 — Conclure.** 
Seul $1-i$ vérifie $\delta^2=-2i$. La proposition B est correcte. L'autre racine carrée de $\Delta$ est son opposée $-1+i$. On peut alors écrire les racines de l'équation comme $\frac{3+i\pm(1-i)}{2}$, soit $2$ et $1+i$.

> **Conclusion.** La bonne réponse est la proposition B : « $1-i$ ».`,
    r`**Étape 1 — Identifier la racine concernée.** 
Les racines de $z^2-(1+3i)z+(-2+2i)=0$ sont $1+i$ et $2i$. Celle dont la partie réelle vaut $1$ est $1+i$.

**Étape 2 — Lire sa partie imaginaire.** 
Dans $1+i=1+1i$, le coefficient de $i$ est $1$.

**Étape 3 — Vérifier.** 
La somme des racines vaut $(1+i)+2i=1+3i$, ce qui correspond à $-\frac{b}{a}=1+3i$, et le produit vaut $(1+i)(2i)=-2+2i=\frac{c}{a}$. Les racines annoncées sont donc correctes.

> **Conclusion.** La partie imaginaire vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier le discriminant.** 
Pour $z^2-(2+i)z+2i=0$ :
$$\Delta=(2+i)^2-4\times1\times2i=4+4i-1-8i=3-4i.$$
La proposition A est vraie.

**Étape 2 — Vérifier les racines et la factorisation.** 
On a $(2-i)^2=4-4i-1=3-4i$, donc $\delta=2-i$ convient et les racines sont $\frac{2+i\pm(2-i)}{2}$, soit $2$ et $i$. La proposition B est vraie, et la factorisation $(z-2)(z-i)$ en découle : C est vraie.

**Étape 3 — Éliminer D.** 
Le produit des racines vaut $2i$, et non $2+i$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Son discriminant vaut $3-4i$. », la proposition B : « Ses racines sont $2$ et $i$. » et la proposition C : « Elle se factorise en $(z-2)(z-i)$. ».`,
    r`**Étape 1 — Écrire la forme canonique.** 
Pour $az^2+bz+c=0$ avec $a\ne0$ :
$$az^2+bz+c=a\left(\left(z+\frac{b}{2a}\right)^2-\frac{\Delta}{4a^2}\right).$$

**Étape 2 — Utiliser $\delta^2=\Delta$.** 
L'équation devient :
$$\left(z+\frac{b}{2a}\right)^2=\frac{\Delta}{4a^2}=\left(\frac{\delta}{2a}\right)^2,$$
donc :
$$z+\frac{b}{2a}=\pm\frac{\delta}{2a}.$$

**Étape 3 — Isoler $z$.** 
$$z=\frac{-b\pm\delta}{2a}.$$
La proposition D est correcte. Les deux racines sont égales lorsque $\delta=0$, c'est-à-dire $\Delta=0$.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{-b\pm\delta}{2a}$ ».`,
  ],
};
