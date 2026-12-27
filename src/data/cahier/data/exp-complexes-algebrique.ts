import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — exp-complexes-algebrique (Nombres complexes : forme algébrique). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "exp-complexes-algebrique-p0-s0": [
    { title: r`Calcul avec les puissances de $i$`, prompt: r`Quelle est la valeur de $i^2+i^4$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Valeur de $i^2$`, prompt: r`Quelle est la valeur de $i^2$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$i$`, r`$-i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Équation $x^2=-1$ dans $\mathbb{R}$`, prompt: r`L'équation $x^2=-1$ possède-t-elle une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Partie imaginaire d'un nombre complexe`, prompt: r`Quelle est la partie imaginaire du nombre complexe $z=2+9i$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Reconnaître un nombre réel`, prompt: r`Parmi les nombres complexes suivants, lequel appartient à $\mathbb{R}$ ?`, type: "qcm", options: [r`$2+3i$`, r`$5i$`, r`$-7$`, r`$1-i$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Puissance de $i$ d'exposant 2026`, prompt: r`Quelle est la valeur de $i^{2026}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Définition du nombre $i$`, prompt: r`Quelle égalité définit le nombre $i$ ?`, type: "qcm", options: [r`$i^2=-1$`, r`$i^2=1$`, r`$i=-1$`, r`$i^2=i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Forme algébrique d'un nombre complexe`, prompt: r`Tout nombre complexe $z$ peut-il s'écrire $z=a+ib$ avec $a$ et $b$ réels ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Premiers repères dans $\mathbb{C}$`, prompt: r`Cocher les affirmations vraies sur les nombres complexes.`, type: "multi", options: [r`$i^2=-1$`, r`tout nombre complexe s'écrit $a+ib$ avec $a,b\in\mathbb{R}$`, r`$i$ est un nombre réel`, r`le carré d'un nombre réel est positif ou nul`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Reconnaître un imaginaire pur`, prompt: r`Parmi les nombres complexes suivants, lequel appartient à $i\mathbb{R}$ ?`, type: "qcm", options: [r`$3$`, r`$1+i$`, r`$-1-i$`, r`$2i$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Produit de deux nombres complexes`, prompt: r`Quelle est la partie imaginaire de $z=(2+i)(3-4i)$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Racines de $x^2+1=0$`, prompt: r`Que peut-on dire des solutions de l'équation $x^2+1=0$ ?`, type: "qcm", options: [r`elle n'a aucune solution dans $\mathbb{R}$ mais possède deux solutions dans $\mathbb{C}$`, r`elle possède une solution réelle`, r`elle n'a aucune solution dans $\mathbb{C}$`, r`elle possède exactement une solution complexe`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Inclusion des réels dans les complexes`, prompt: r`A-t-on $\mathbb{R}\subset\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Pourquoi les nombres complexes ont été introduits`, prompt: r`Cocher les affirmations vraies sur $\mathbb{C}$.`, type: "multi", options: [r`l'équation $x^2=-1$ n'a pas de solution réelle`, r`$i$ est solution de l'équation $z^2=-1$`, r`tout polynôme de degré $n\ge1$ à coefficients complexes admet au moins une racine`, r`on peut comparer deux nombres complexes avec l'inégalité $\le$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Produit et partie réelle`, prompt: r`Quelle est la partie réelle de $z=(2+3i)(1-2i)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Somme de deux puissances quatrièmes`, prompt: r`Quelle est la valeur de $(1+i)^4+(1-i)^4$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 4 },
    { title: r`Équation du second degré dans $\mathbb{C}$`, prompt: r`Dans $\mathbb{C}$, une équation du second degré à coefficients réels avec $a\ne0$ admet :`, type: "qcm", options: [r`aucune solution`, r`exactement deux solutions réelles distinctes`, r`au moins une solution`, r`une infinité de solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Ordre sur $\mathbb{C}$`, prompt: r`Peut-on définir sur $\mathbb{C}$ un ordre total compatible avec l'addition et la multiplication ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Calculs corrects dans $\mathbb{C}$`, prompt: r`Cocher les égalités correctes dans $\mathbb{C}$.`, type: "multi", options: [r`$(1+i)^2=2i$`, r`$i^{2026}=-1$`, r`$(2+i)(2-i)=5$`, r`$i$ est un nombre réel`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Puissance huitième de $1+i$`, prompt: r`Quelle est la valeur de $(1+i)^8$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p1-s0": [
    { title: r`Somme des coefficients dans $5-2i$`, prompt: r`On écrit $z=5-2i=a+ib$ avec $a,b\in\mathbb{R}$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Ensemble contenant $\mathbb{R}$ et $i$`, prompt: r`Quel ensemble contient $\mathbb{R}$ et le nombre $i$ tel que $i^2=-1$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{Q}$`, r`$\mathbb{C}$`, r`$i\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Appartenance de $i$ à $\mathbb{C}$`, prompt: r`Le nombre $i$ appartient-il à l'ensemble $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Lire le réel $b$ dans $-3+7i$`, prompt: r`Pour $z=-3+7i$, quelle est la valeur du réel $b$ dans l'écriture $z=a+ib$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Caractérisation de $\mathbb{C}$`, prompt: r`Quelle affirmation caractérise l'ensemble $\mathbb{C}$ ?`, type: "qcm", options: [r`$\mathbb{C}$ ne contient pas $\mathbb{R}$`, r`$\mathbb{C}$ contient $i$ et $i^2=-1$`, r`dans $\mathbb{C}$, $i^2=1$`, r`aucun nombre complexe ne s'écrit $a+ib$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Différence de deux nombres complexes`, prompt: r`On pose $z=(3+2i)-(1-4i)=a+ib$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Produit par $i$`, prompt: r`Quelle est la forme algébrique de $i(2-3i)$ ?`, type: "qcm", options: [r`$3+2i$`, r`$3-2i$`, r`$-3+2i$`, r`$2+3i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plongement des réels dans $\mathbb{C}$`, prompt: r`Tout réel $a$ peut-il s'écrire $a+0i$ dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la définition de $\mathbb{C}$`, prompt: r`Cocher les affirmations vraies sur la définition de $\mathbb{C}$.`, type: "multi", options: [r`$\mathbb{C}$ contient $\mathbb{R}$`, r`les opérations $+$ et $\times$ de $\mathbb{C}$ prolongent celles de $\mathbb{R}$`, r`il existe $i\in\mathbb{C}$ tel que $i^2=-1$`, r`tout complexe s'écrit $a+ib$ avec $a,b\in\mathbb{C}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit de deux nombres complexes`, prompt: r`Quelle est la forme algébrique de $(1+2i)(3-i)$ ?`, type: "qcm", options: [r`$1+5i$`, r`$5+5i$`, r`$5-5i$`, r`$3+5i$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Carré d'un nombre complexe`, prompt: r`Quelle est la partie réelle de $(2+3i)^2$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Somme de deux carrés`, prompt: r`Quelle est la valeur de $(1+i)^2+(1-i)^2$ ?`, type: "qcm", options: [r`$4i$`, r`$2$`, r`$-2$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Écriture algébrique garantie par la définition`, prompt: r`D'après la définition de $\mathbb{C}$, tout $z\in\mathbb{C}$ s'écrit-il $a+ib$ avec $a,b\in\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Reconnaître une écriture algébrique`, prompt: r`Cocher les affirmations vraies dans $\mathbb{C}$.`, type: "multi", options: [r`$3-4i$ s'écrit $3+(-4)i$`, r`$\sqrt2$ s'écrit $\sqrt2+0i$`, r`$i^2$ s'écrit $-1+0i$`, r`$i$ est un nombre réel`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Produit de trois nombres complexes`, prompt: r`Quelle est la partie réelle de $(1+i)(2-i)(1+2i)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Partie réelle d'une grande puissance`, prompt: r`Quelle est la partie réelle de $(1+i)^{2026}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Produit de $a+ib$ et $a-ib$`, prompt: r`Pour $a,b\in\mathbb{R}$, le produit $(a+ib)(a-ib)$ est égal à :`, type: "qcm", options: [r`$a^2-b^2$`, r`$a^2+b^2$`, r`$a^2+2abi-b^2$`, r`$a^2+b^2+2abi$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Stabilité par produit`, prompt: r`Le produit de deux éléments de $\mathbb{C}$ appartient-il toujours à $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calculs dans $\mathbb{C}$`, prompt: r`Cocher les égalités correctes dans $\mathbb{C}$.`, type: "multi", options: [r`$(1+i)^2=2i$`, r`$(2-i)(2+i)=5$`, r`$i^4=1$`, r`$i^{2026}=i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Partie réelle d'une puissance quatrième`, prompt: r`Quelle est la partie réelle de $(2-i)^4$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p1-s1": [
    { title: r`Identification directe`, prompt: r`Pour $a,b\in\mathbb{R}$, on suppose $a+3i=5+bi$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Pourquoi $i$ ne peut pas être réel`, prompt: r`Dans la démonstration de l'unicité, si $b'\ne b$, on obtient $i=\frac{a-a'}{b'-b}$. Pourquoi est-ce impossible ?`, type: "qcm", options: [r`car le membre de droite est réel alors que $i$ ne l'est pas`, r`car $b'-b=0$`, r`car $a-a'$ est imaginaire`, r`car $i$ est positif`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Égalité à zéro`, prompt: r`Si $a+ib=0$ avec $a,b\in\mathbb{R}$, a-t-on $a=0$ et $b=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Système réel et imaginaire`, prompt: r`Pour $x,y\in\mathbb{R}$, on suppose $(x-2)+i(y+1)=3+2i$. Quelle est la valeur de $x+y$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Forme algébrique de $4-7i$`, prompt: r`Quel couple $(a,b)$ de réels vérifie $a+ib=4-7i$ ?`, type: "qcm", options: [r`$(4,7)$`, r`$(4,-7)$`, r`$(-4,7)$`, r`$(-4,-7)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit par $1+i$`, prompt: r`Pour $a,b\in\mathbb{R}$, on suppose $(a+ib)(1+i)=3-i$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Énoncé de l'unicité`, prompt: r`Pour $a,b,a',b'\in\mathbb{R}$, $a+ib=a'+ib'$ si et seulement si :`, type: "qcm", options: [r`$a=a'$ et $b=-b'$`, r`$a=a'$ et $b=b'$`, r`$a+b=a'+b'$`, r`$a=a'+b'$ et $b=b'$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un réel`, prompt: r`Si $a+ib=3$ avec $a,b\in\mathbb{R}$, a-t-on $b=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Conséquences de l'unicité`, prompt: r`Cocher les affirmations vraies pour $a,b,a',b'\in\mathbb{R}$.`, type: "multi", options: [r`$a+ib=0$ équivaut à $a=0$ et $b=0$`, r`$i$ n'est pas un nombre réel`, r`si $a+ib=a'+ib'$ alors $a=a'$ et $b=b'$`, r`on peut avoir $a\ne a'$ et $a+ib=a'+ib'$ avec $b\ne b'$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résolution par identification`, prompt: r`Pour $a,b\in\mathbb{R}$, l'égalité $(a+1)+i(b-2)=3-i$ donne :`, type: "qcm", options: [r`$a=1$ et $b=2$`, r`$a=2$ et $b=3$`, r`$a=3$ et $b=1$`, r`$a=2$ et $b=1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Carré d'un nombre complexe`, prompt: r`Pour $x,y\in\mathbb{R}$, on suppose $(x+iy)^2=3+4i$. Quelle est la valeur de $x^2+y^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Système sans solution`, prompt: r`L'égalité $a+ib=(b-1)+i(a+2)$ avec $a,b\in\mathbb{R}$ admet :`, type: "qcm", options: [r`$a=1$ et $b=2$`, r`$a=0$ et $b=1$`, r`aucune solution`, r`une infinité de solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Identification avec $a+2$ et $b-3$`, prompt: r`Si $a,b\in\mathbb{R}$ vérifient $(a+2)+i(b-3)=0$, a-t-on $a=-2$ et $b=3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Systèmes équivalents`, prompt: r`Cocher les systèmes équivalents à $(a-1)+i(b+2)=2a+i(3-b)$ pour $a,b\in\mathbb{R}$.`, type: "multi", options: [r`$a-1=2a$ et $b+2=3-b$`, r`$a=-1$ et $b=\frac12$`, r`$a=-1$ et $2b=1$`, r`$a=1$ et $b=-2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Produit par $1-i$`, prompt: r`Pour $x,y\in\mathbb{R}$, on suppose $(x+iy)(1-i)=2i$. Quelle est la valeur de $x+y$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Carré égal à $5+12i$`, prompt: r`Pour $x,y\in\mathbb{R}$ avec $x>0$, on suppose $(x+iy)^2=5+12i$. Quelle est la valeur de $x+y$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Carré réel`, prompt: r`Pour $z=a+ib$ avec $a,b\in\mathbb{R}$, si $z^2$ est réel, alors :`, type: "qcm", options: [r`$z$ est réel ou imaginaire pur`, r`$z$ est réel`, r`$z$ est imaginaire pur`, r`$ab=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Deux écritures différentes`, prompt: r`Un nombre complexe $z$ peut-il s'écrire de deux façons différentes $z=a+ib=a'+ib'$ avec $a,b,a',b'\in\mathbb{R}$ et $(a,b)\ne(a',b')$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur l'unicité`, prompt: r`Cocher les affirmations vraies pour $a,b,a',b'\in\mathbb{R}$.`, type: "multi", options: [r`$i\notin\mathbb{R}$`, r`$a+ib=0$ implique $a=0$ et $b=0$`, r`si $a+ib=a'+ib'$ alors $a=a'$ et $b=b'$`, r`si $b\ne b'$, alors $a+ib=a'+ib'$ pour tous $a,a'\in\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit et somme`, prompt: r`Pour $x,y\in\mathbb{R}$, on suppose $(x+iy)(x-iy)=25$ et $x+y=7$. Quelle est la valeur de $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p1-s2": [
    { title: r`Partie réelle de $7-4i$`, prompt: r`Quelle est la partie réelle du nombre complexe $z=7-4i$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Définition de la partie imaginaire`, prompt: r`Pour $z=a+ib$ avec $a,b\in\mathbb{R}$, la partie imaginaire de $z$ est :`, type: "qcm", options: [r`$a$`, r`$b$`, r`$ib$`, r`$-b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nature de $\operatorname{Im}(5-8i)$`, prompt: r`Le nombre $\operatorname{Im}(5-8i)$ est-il un nombre réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Somme de la partie réelle et de la partie imaginaire`, prompt: r`Pour $z=6+11i$, quelle est la valeur de $\operatorname{Re}(z)+\operatorname{Im}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 1 },
    { title: r`Partie réelle de $3-5i$`, prompt: r`Quelle est la partie réelle de $z=3-5i$ ?`, type: "qcm", options: [r`$-5$`, r`$3-5i$`, r`$3$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Partie réelle d'une différence`, prompt: r`On pose $z=(2+3i)-(4-i)$. Quelle est la valeur de $\operatorname{Re}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Égalité $a+ib=0$`, prompt: r`Pour $z=a+ib$ avec $a,b\in\mathbb{R}$, l'égalité $a+ib=0$ équivaut à :`, type: "qcm", options: [r`$a=0$ ou $b=0$`, r`$a=b$`, r`$a=-b$`, r`$a=0$ et $b=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Parties réelle et imaginaire nulles`, prompt: r`Un nombre complexe $z$ tel que $\operatorname{Re}(z)=0$ et $\operatorname{Im}(z)=0$ est-il égal à $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des parties réelle et imaginaire`, prompt: r`Cocher les affirmations vraies pour $z=a+ib$ avec $a,b\in\mathbb{R}$.`, type: "multi", options: [r`$\operatorname{Re}(z)=a$`, r`$\operatorname{Im}(z)=b$`, r`$\operatorname{Im}(z)=ib$`, r`$z=0$ équivaut à $a=b=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un produit`, prompt: r`Quelle est la partie imaginaire de $z=(1+i)(2-3i)$ ?`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$5$`, r`$-3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un carré et d'une différence`, prompt: r`Quelle est la partie imaginaire de $z=(2+i)^2-(3-i)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Parties réelle et imaginaire de $(1+i)(1-i)$`, prompt: r`Pour $z=(1+i)(1-i)$, que vaut le couple $(\operatorname{Re}(z),\operatorname{Im}(z))$ ?`, type: "qcm", options: [r`$(0,2)$`, r`$(2,0)$`, r`$(1,1)$`, r`$(0,0)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Partie imaginaire et nombre imaginaire`, prompt: r`A-t-on $\operatorname{Im}(2-7i)=-7i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Reconnaître des égalités fausses`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\operatorname{Re}(5-2i)=5$`, r`$\operatorname{Im}(5-2i)=-2$`, r`$\operatorname{Im}(5-2i)=-2i$`, r`$\operatorname{Re}(5-2i)=-2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Différence de la partie réelle et de la partie imaginaire`, prompt: r`On pose $z=(3+2i)(1-i)$. Quelle est la valeur de $\operatorname{Re}(z)-\operatorname{Im}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Partie imaginaire d'une somme de puissances`, prompt: r`Quelle est la partie imaginaire de $z=(1+i)^4+(2-i)^2$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Identifier $z$ par ses parties`, prompt: r`Pour $z\in\mathbb{C}$, on suppose $\operatorname{Re}(z)=3\operatorname{Im}(z)$ et $\operatorname{Re}(z)-\operatorname{Im}(z)=8$. Alors :`, type: "qcm", options: [r`$z=4+12i$`, r`$z=8+4i$`, r`$z=12+4i$`, r`$z=16+4i$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Parties réelle et imaginaire imposées`, prompt: r`Si $z\in\mathbb{C}$ vérifie $\operatorname{Re}(z)=5$ et $\operatorname{Im}(z)=5$, a-t-on $z=5+5i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur les parties réelle et imaginaire`, prompt: r`Cocher les affirmations vraies pour tous $z,z'\in\mathbb{C}$.`, type: "multi", options: [r`$\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont des nombres réels`, r`$z=0$ équivaut à $\operatorname{Re}(z)=0$ et $\operatorname{Im}(z)=0$`, r`$\operatorname{Re}(z)$ peut être égal à $3i$`, r`si $\operatorname{Re}(z)=\operatorname{Re}(z')$ et $\operatorname{Im}(z)=\operatorname{Im}(z')$, alors $z=z'$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme des parties de $(3+i)^4$`, prompt: r`Quelle est la valeur de $\operatorname{Re}(z)+\operatorname{Im}(z)$ pour $z=(3+i)^4$ ?`, type: "numeric", answer: { type: "numeric", value: 124 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p1-s3": [
    { title: r`Écriture de $4$ sous la forme $4+bi$`, prompt: r`Le nombre $z=4$ s'écrit $4+bi$ avec $b\in\mathbb{R}$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Nature du nombre $7i$`, prompt: r`Le nombre complexe $z=7i$ est :`, type: "qcm", options: [r`réel`, r`imaginaire pur`, r`ni réel ni imaginaire pur`, r`égal à $0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Le nombre $-3i$ est-il imaginaire pur ?`, prompt: r`Le nombre $z=-3i$ est-il un nombre imaginaire pur ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Unique nombre à la fois réel et imaginaire pur`, prompt: r`Quel est l'unique nombre complexe $z$ à la fois réel et imaginaire pur ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Reconnaître un nombre réel`, prompt: r`Parmi les nombres complexes suivants, lequel est réel ?`, type: "qcm", options: [r`$2i$`, r`$1-3i$`, r`$-6$`, r`$5+i$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Partie imaginaire de $(1+i)^2+3i$`, prompt: r`Quelle est la partie imaginaire de $z=(1+i)^2+3i$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Caractérisation d'un imaginaire pur`, prompt: r`Un nombre complexe $z$ est imaginaire pur si et seulement si :`, type: "qcm", options: [r`$\operatorname{Im}(z)=0$`, r`$\operatorname{Re}(z)=\operatorname{Im}(z)$`, r`$z\in\mathbb{R}$`, r`$\operatorname{Re}(z)=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`$0$ est-il l'unique nombre réel et imaginaire pur ?`, prompt: r`Le nombre $0$ est-il l'unique nombre complexe à la fois réel et imaginaire pur ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître des imaginaires purs`, prompt: r`Cocher les nombres qui sont imaginaires purs.`, type: "multi", options: [r`$-4i$`, r`$3$`, r`$2-2i$`, r`$i^3$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Appartenance de $4-9i$`, prompt: r`À quel ensemble appartient le nombre $z=4-9i$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{C}\setminus\mathbb{R}$`, r`$i\mathbb{R}$`, r`aucun de ces ensembles`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un produit et d'une différence`, prompt: r`Quelle est la partie imaginaire de $z=(2+i)(3-2i)-6$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Nature de $(1+i)^2$`, prompt: r`Le nombre $z=(1+i)^2$ est :`, type: "qcm", options: [r`imaginaire pur non nul`, r`réel non nul`, r`réel et imaginaire pur`, r`ni réel ni imaginaire pur`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Appartenance à $i\mathbb{R}$`, prompt: r`Le nombre $z=5i$ appartient-il à l'ensemble $i\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Vocabulaire des nombres complexes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$0$ est réel et imaginaire pur`, r`$\mathbb{R}\subset\mathbb{C}$`, r`$3+4i\in\mathbb{C}\setminus\mathbb{R}$`, r`$i\mathbb{R}\subset\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Condition pour être imaginaire pur`, prompt: r`Pour quelle valeur de $x\in\mathbb{R}$ le nombre $z=(x+2i)(1+i)$ est-il imaginaire pur ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Partie réelle d'un produit de puissances`, prompt: r`Quelle est la partie réelle de $z=(1+i)^4(2+i)^2$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 4 },
    { title: r`Carré imaginaire pur`, prompt: r`Pour $z\in\mathbb{C}$, on suppose que $z^2$ est imaginaire pur. Alors :`, type: "qcm", options: [r`$\operatorname{Re}(z)=0$`, r`$\operatorname{Im}(z)=0$`, r`$\operatorname{Re}(z)=\operatorname{Im}(z)$`, r`$\operatorname{Re}(z)=\operatorname{Im}(z)$ ou $\operatorname{Re}(z)=-\operatorname{Im}(z)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`$1+i$ appartient-il à $\mathbb{C}\setminus\mathbb{R}$ ?`, prompt: r`Le nombre $z=1+i$ appartient-il à $\mathbb{C}\setminus\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur $\mathbb{R}$, $i\mathbb{R}$ et $\mathbb{C}$`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`tout réel est un nombre complexe`, r`$2+i\in\mathbb{R}$`, r`l'ensemble des imaginaires purs est noté $i\mathbb{R}$`, r`$0$ est le seul nombre à la fois réel et imaginaire pur`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Partie réelle d'une somme de grandes puissances`, prompt: r`Quelle est la partie réelle de $z=(1+i)^{2026}+(1-i)^{2026}+(2+i)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p1-s4": [
    { title: r`Valeur de $i^{10}$`, prompt: r`Quelle est la valeur de $i^{10}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Valeur de $i^4$`, prompt: r`Que vaut $i^4$ ?`, type: "qcm", options: [r`$-1$`, r`$i$`, r`$1$`, r`$-i$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Égalité $i^3=-i$`, prompt: r`A-t-on $i^3=-i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeur de $i^{28}$`, prompt: r`Quelle est la valeur de $i^{28}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Valeur de $i^3$`, prompt: r`Que vaut $i^3$ ?`, type: "qcm", options: [r`$-i$`, r`$i$`, r`$-1$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme de puissances de $i$`, prompt: r`Quelle est la valeur de $i^{2024}+2i^{2026}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Puissance $i^{4k+3}$`, prompt: r`Pour tout entier naturel $k$, le nombre $i^{4k+3}$ est égal à :`, type: "qcm", options: [r`$1$`, r`$i$`, r`$-1$`, r`$-i$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`$i^{2026}$ est-il réel ?`, prompt: r`Le nombre $i^{2026}$ est-il un nombre réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Premières puissances de $i$`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$i^2=-1$`, r`$i^3=-i$`, r`$i^4=-1$`, r`$i^5=i$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Valeur de $i^{2027}$`, prompt: r`Quelle est la valeur de $i^{2027}$ ?`, type: "qcm", options: [r`$1$`, r`$-i$`, r`$-1$`, r`$i$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Produit de deux grandes puissances`, prompt: r`Quelle est la valeur de $i^{2025}\times i^{2027}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Valeur de $i^{4\times12+1}$`, prompt: r`Que vaut $i^{4\times12+1}$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Valeur de $i^{2025}$`, prompt: r`A-t-on $i^{2025}=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Nombres égaux à $-1$`, prompt: r`Cocher les nombres égaux à $-1$.`, type: "multi", options: [r`$i^2$`, r`$i^5$`, r`$i^6$`, r`$i^{2026}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Somme de puissances consécutives`, prompt: r`Quelle est la valeur de $i^{2024}+i^{2025}+i^{2026}+i^{2027}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Produit d'une puissance et d'un carré`, prompt: r`Quelle est la valeur de $i^{2027}(1+i)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Somme de quatre puissances consécutives`, prompt: r`Pour tout entier naturel $n$, le nombre $i^{4n}+i^{4n+1}+i^{4n+2}+i^{4n+3}$ est égal à :`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$0$`, r`$4i$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Égalité $i^{2026}=-1$`, prompt: r`A-t-on $i^{2026}=-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Périodicité des puissances de $i$`, prompt: r`Cocher les égalités vraies pour tout entier naturel $k$.`, type: "multi", options: [r`$i^{4k}=1$`, r`$i^{4k+1}=i$`, r`$i^{4k+2}=-1$`, r`$i^{4k+3}=i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme de cinq puissances consécutives`, prompt: r`Quelle est la valeur de $i^{2024}+i^{2025}+i^{2026}+i^{2027}+i^{2028}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p1-s5": [
    { title: r`Carré de $-i$`, prompt: r`Quelle est la valeur de $(-i)^2$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Partie imaginaire de $3-4i$`, prompt: r`La partie imaginaire du nombre $z=3-4i$ est :`, type: "qcm", options: [r`$-4i$`, r`$4$`, r`$-4$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Peut-on écrire $i\le0$ ?`, prompt: r`Peut-on écrire $i\le0$ dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Différence des parties de $5-2i$`, prompt: r`Pour $z=5-2i$, quelle est la valeur de $\operatorname{Re}(z)-\operatorname{Im}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Écriture sans signification dans $\mathbb{C}$`, prompt: r`Laquelle de ces écritures n'a pas de sens dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$i^2=-1$`, r`$z=a+ib$ avec $a,b\in\mathbb{R}$`, r`$\operatorname{Re}(z)=0$`, r`$2i<3i$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Somme de deux carrés`, prompt: r`Quelle est la valeur de $(-i)^2+i^2$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Nature de la partie imaginaire`, prompt: r`Pour $z=a+ib$ avec $a,b\in\mathbb{R}$, la partie imaginaire $\operatorname{Im}(z)$ est :`, type: "qcm", options: [r`un nombre réel`, r`un nombre imaginaire pur`, r`le terme $ib$`, r`toujours positif`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`La partie imaginaire est-elle réelle ?`, prompt: r`La partie imaginaire du nombre $3-4i$ est-elle un nombre réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Parties réelle et imaginaire de $3-4i$`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$\operatorname{Im}(3-4i)=-4$`, r`$\operatorname{Re}(3-4i)=3$`, r`$\operatorname{Im}(3-4i)=-4i$`, r`$\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont des réels`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Conséquence de $i\ge0$`, prompt: r`Si l'on supposait $i\ge0$, que pourrait-on en déduire en multipliant par $i\ge0$ ?`, type: "qcm", options: [r`$i^2\le0$`, r`$i^2\ge0$, soit $-1\ge0$, ce qui est absurde`, r`$i\le0$`, r`$1\ge0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Combinaison des parties de $3-4i$`, prompt: r`Pour $z=3-4i$, quelle est la valeur de $\operatorname{Re}(z)+2\operatorname{Im}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Affirmation vraie sur l'ordre dans $\mathbb{C}$`, prompt: r`Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`on peut ranger les nombres complexes dans l'ordre croissant`, r`$\mathbb{C}$ possède un ordre total compatible avec l'addition et la multiplication`, r`on ne compare jamais deux nombres complexes par $<$, $\le$, $>$ ou $\ge$`, r`$i$ est plus petit que $0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`L'inégalité $-1\ge0$`, prompt: r`A-t-on $-1\ge0$ dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Écritures sans signification`, prompt: r`Cocher les écritures qui n'ont pas de sens dans $\mathbb{C}$.`, type: "multi", options: [r`$i<0$`, r`$1+i\le2i$`, r`$z=a+ib$ avec $a,b\in\mathbb{R}$`, r`$3i\ge i$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Produit de deux carrés`, prompt: r`Quelle est la valeur de $(1+i)^2(1-i)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Parties d'un produit`, prompt: r`On pose $z=(3-4i)(1+i)$. Quelle est la valeur de $\operatorname{Re}(z)+\operatorname{Im}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Cas $i\le0$`, prompt: r`Dans la démonstration du contre-exemple, pourquoi l'hypothèse $i\le0$ conduit-elle aussi à une contradiction ?`, type: "qcm", options: [r`car $-i\ge0$ et $(-i)^2=-1$, d'où $-1\ge0$`, r`car $i\ge0$`, r`car $i^2=1$`, r`car $i$ est réel`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Peut-on écrire $1+i>0$ ?`, prompt: r`Peut-on écrire $1+i>0$ dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Erreurs à éviter`, prompt: r`Cocher les erreurs à éviter dans $\mathbb{C}$.`, type: "multi", options: [r`écrire $\operatorname{Im}(3-4i)=-4i$`, r`écrire $i<0$`, r`écrire $\operatorname{Im}(3-4i)=-4$`, r`écrire $z=a+ib$ avec $a,b\in\mathbb{R}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Parties du carré de $3-4i$`, prompt: r`Pour $z=3-4i$, quelle est la valeur de $\operatorname{Re}(z^2)+\operatorname{Im}(z^2)$ ?`, type: "numeric", answer: { type: "numeric", value: -31 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p2-s0": [
    { title: r`Partie imaginaire d'une somme`, prompt: r`Soit $z=2+3i$ et $z'=1-4i$. Que vaut $\operatorname{Im}(z+z')$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Partie réelle d'un produit`, prompt: r`Vrai ou faux : pour $z=a+ib$ et $z'=c+id$ avec $a,b,c,d\in\mathbb{R}$, on a $\operatorname{Re}(zz')=ac-bd$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Calculer une somme`, prompt: r`Soit $z=1+2i$ et $z'=3-i$. Que vaut $z+z'$ ?`, type: "qcm", options: [r`$4+i$`, r`$4+3i$`, r`$2+3i$`, r`$4-i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire d'un produit`, prompt: r`Soit $z=1+2i$ et $z'=3-i$. Que vaut $\operatorname{Im}(zz')$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Formule du produit`, prompt: r`Pour $z=a+ib$ et $z'=c+id$, laquelle des expressions donne $zz'$ ?`, type: "qcm", options: [r`$(ac-bd)+i(ad-bc)$`, r`$(ac+bd)+i(ad+bc)$`, r`$(ac-bd)+i(ad+bc)$`, r`$(ac+bd)+i(ad-bc)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Partie réelle d'un produit`, prompt: r`Soit $z=2-3i$ et $z'=-1+2i$. Que vaut $\operatorname{Re}(zz')$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Partie réelle et parties des facteurs`, prompt: r`Vrai ou faux : pour tous complexes $z$ et $z'$, on a $\operatorname{Re}(zz')=\operatorname{Re}(z)\operatorname{Re}(z')-\operatorname{Im}(z)\operatorname{Im}(z')$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Produit de deux complexes`, prompt: r`Soit $z=2+i$ et $z'=1-2i$. Que vaut $zz'$ ?`, type: "qcm", options: [r`$4+3i$`, r`$3-4i$`, r`$-4+3i$`, r`$4-3i$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un produit`, prompt: r`Soit $z=3+2i$ et $z'=1-4i$. Que vaut $\operatorname{Im}(zz')$ ?`, type: "numeric", answer: { type: "numeric", value: -10 }, difficulty: 2 },
    { title: r`Propriétés de la somme et du produit`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La somme de deux complexes s'obtient en additionnant leurs parties réelles et leurs parties imaginaires.`, r`Pour $z=a+ib$ et $z'=c+id$, $zz'$ est réel si et seulement si $ad+bc=0$.`, r`On a toujours $\operatorname{Re}(zz')=\operatorname{Re}(z)\operatorname{Re}(z')$.`, r`On a $i^2=-1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Somme des parties d'un produit`, prompt: r`Soit $z_1=2+i$ et $z_2=1-3i$. Que vaut $\operatorname{Re}(z_1z_2)+\operatorname{Im}(z_1z_2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Produit imaginaire pur`, prompt: r`Vrai ou faux : pour $z=a+ib$ et $z'=c+id$, le produit $zz'$ est imaginaire pur si et seulement si $ac=bd$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Trouver un produit imaginaire pur`, prompt: r`On donne $z=1+2i$. Quel nombre $z'$ parmi les suivants rend $zz'$ imaginaire pur non nul ?`, type: "qcm", options: [r`$1+2i$`, r`$2-i$`, r`$2+i$`, r`$1-2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Produit réel avec un paramètre`, prompt: r`On donne $z=2+i$ et $z'=a+2i$ avec $a\in\mathbb{R}$. Pour que $zz'$ soit réel, que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Formules en coordonnées`, prompt: r`Pour $z=a+ib$ et $z'=c+id$, parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\operatorname{Re}(zz')=ac+bd$`, r`$\operatorname{Im}(zz')=ad+bc$`, r`$zz'=z'z$`, r`$(a+ib)(c+id)=(ac-bd)+i(ad+bc)$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Produit avec un carré`, prompt: r`Que vaut $\operatorname{Im}\bigl((1+i)^2(2-3i)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Intégrité de $\mathbb{C}$`, prompt: r`Vrai ou faux : pour tous complexes $z$ et $z'$, on a $zz'=0$ si et seulement si $z=0$ ou $z'=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Reconnaître un produit réel`, prompt: r`Soit $z=2+i$. Le produit de $z$ par lequel des nombres suivants est-il réel ?`, type: "qcm", options: [r`$(1+2i)$`, r`$(2-i)$`, r`$(1+i)$`, r`$(2+i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Produit imaginaire pur avec paramètre`, prompt: r`On donne $z=1+2i$ et $z'=3+iy$ avec $y\in\mathbb{R}$. Pour que $zz'$ soit imaginaire pur, que vaut $y$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Calculs remarquables`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(1+i)^2=2i$`, r`$(1+i)(1-i)=2$`, r`$(1+i)^2=2$`, r`$(1+i)^2$ est imaginaire pur`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p2-s1": [
    { title: r`Partie réelle d'un carré`, prompt: r`Soit $z=2+i$. Que vaut $\operatorname{Re}(z^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Commutativité du produit`, prompt: r`Vrai ou faux : la multiplication dans $\mathbb{C}$ est commutative.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Carré de $1+i$`, prompt: r`Que vaut $(1+i)^2$ ?`, type: "qcm", options: [r`$2i$`, r`$2$`, r`$1+2i$`, r`$-2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire d'un carré`, prompt: r`Soit $z=1+2i$. Que vaut $\operatorname{Im}(z^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Identité remarquable`, prompt: r`Pour tous complexes $z$ et $w$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$(z+w)^2=z^2+w^2$`, r`$(z+w)^2=z^2+w^2+zw$`, r`$(z-w)(z+w)=z^2-w^2$`, r`$z^2-w^2=(z-w)^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Carré d'une somme`, prompt: r`Soit $z=1+i$. Que vaut $\operatorname{Re}\bigl((z+1)^2\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Carré d'une différence`, prompt: r`Vrai ou faux : pour tous complexes $z$ et $w$, on a $(z-w)^2=z^2-2zw+w^2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Produit somme différence`, prompt: r`Pour tous complexes $z$ et $w$, à quoi est égal le produit $(z-w)(z+w)$ ?`, type: "qcm", options: [r`$z^2+w^2$`, r`$z^2-w^2$`, r`$(z-w)^2$`, r`$z^2+2zw+w^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle d'un cube`, prompt: r`Que vaut $\operatorname{Re}\bigl((1+2i)^3\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -11 }, difficulty: 2 },
    { title: r`Propriétés de corps`, prompt: r`Parmi les affirmations suivantes sur $\mathbb{C}$, lesquelles sont vraies ?`, type: "multi", options: [r`L'addition dans $\mathbb{C}$ est commutative.`, r`La multiplication dans $\mathbb{C}$ est distributive sur l'addition.`, r`Le produit de deux complexes non nuls peut être nul.`, r`$\mathbb{C}$ est un corps commutatif.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Carré réel avec un paramètre`, prompt: r`Soit $a\in\mathbb{R}$ et $z=a+i$. Pour que $z^2$ soit réel, que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Égalité $(z+w)^2=z^2+w^2$`, prompt: r`Vrai ou faux : pour tous complexes $z$ et $w$, l'égalité $(z+w)^2=z^2+w^2$ équivaut à $z=0$ ou $w=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Identités cubiques`, prompt: r`Pour tous complexes $z$ et $w$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$(z+w)^3=z^3+w^3$`, r`$(z-w)(z^2+zw+w^2)=z^3-w^3$`, r`$(z-w)^3=z^3-3z^2w-3zw^2+w^3$`, r`$(z+w)(z^2+zw+w^2)=z^3+w^3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Partie réelle d'un cube complexe`, prompt: r`Soit $z=1+2i$. Que vaut $\operatorname{Re}(z^3)$ ?`, type: "numeric", answer: { type: "numeric", value: -11 }, difficulty: 3 },
    { title: r`Identités et inverse`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(z+w)^3=z^3+3z^2w+3zw^2+w^3$ pour tous complexes $z$ et $w$.`, r`$(z-w)(z+w)=z^2-w^2$ pour tous complexes $z$ et $w$.`, r`$(z+w)^2=z^2+w^2$ pour tous complexes $z$ et $w$.`, r`Tout complexe non nul admet un inverse dans $\mathbb{C}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Racine carrée par identification`, prompt: r`Soit $z=a+ib$ avec $a,b\in\mathbb{R}$. On suppose $z^2=3+4i$ et $a>0$. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`De $z^2+z+1=0$ à $z^3=1$`, prompt: r`Vrai ou faux : pour tout complexe $z$, l'égalité $z^2+z+1=0$ entraîne $z^3=1$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Factoriser $z^3-1$`, prompt: r`Pour tout complexe $z$, à quoi est égal $z^3-1$ ?`, type: "qcm", options: [r`$(z-1)(z^2+z+1)$`, r`$(z-1)(z^2-z+1)$`, r`$(z+1)(z^2-z+1)$`, r`$(z-1)(z^2+1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme de deux cubes conjugués`, prompt: r`Que vaut $(1+i)^3+(1-i)^3$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Conséquences des identités remarquables`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $z^2=1$, alors $z=1$ ou $z=-1$.`, r`$(z+w)^2-(z-w)^2=4zw$ pour tous complexes $z$ et $w$.`, r`Si $z^3=1$ et $z\ne 1$, alors $z^2+z+1=0$.`, r`L'équation $z^2=-1$ n'a aucune solution dans $\mathbb{C}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p2-s2": [
    { title: r`Partie réelle d'un inverse`, prompt: r`Que vaut $\operatorname{Re}\left(\frac{1}{1+i}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Formule de l'inverse`, prompt: r`Vrai ou faux : pour $z=a+ib\ne 0$ avec $a,b\in\mathbb{R}$, on a $\frac{1}{z}=\frac{a-ib}{a^2+b^2}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Inverse de $i$`, prompt: r`Que vaut l'inverse de $i$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle de l'inverse de $2-i$`, prompt: r`Que vaut $\operatorname{Re}\left(\frac{1}{2-i}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Quotient $(1+i)/(1-i)$`, prompt: r`Que vaut $\frac{1+i}{1-i}$ ?`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$-i$`, r`$i$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Partie réelle d'un inverse`, prompt: r`Que vaut $\operatorname{Re}\left(\frac{1}{3+4i}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.12 }, difficulty: 2 },
    { title: r`Inverse et réel`, prompt: r`Vrai ou faux : pour tout complexe non nul $z$, le nombre $\frac{1}{z}$ est réel.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Quotient $(2+i)/(1-i)$`, prompt: r`Quelle est l'écriture algébrique de $\frac{2+i}{1-i}$ ?`, type: "qcm", options: [r`$\frac32+\frac12 i$`, r`$\frac12-\frac32 i$`, r`$\frac12+\frac32 i$`, r`$1-3i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un inverse`, prompt: r`Que vaut $\operatorname{Im}\left(\frac{1}{1+3i}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.3 }, difficulty: 2 },
    { title: r`Propriétés de l'inverse et du quotient`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $z\ne 0$, $z\times\frac{1}{z}=1$.`, r`Pour $z=a+ib\ne 0$, on a $a^2+b^2>0$.`, r`L'inverse de $i$ est $i$.`, r`Pour $z'=c+id\ne 0$, $\frac{a+ib}{c+id}=\frac{(a+ib)(c-id)}{c^2+d^2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Somme d'inverses`, prompt: r`Soit $z=1+i$. Que vaut $\operatorname{Re}\left(\frac{1}{z}+\frac{1}{z^2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Signe de la partie imaginaire`, prompt: r`Vrai ou faux : si $z=a+ib$ est non nul, alors $\operatorname{Im}\left(\frac{1}{z}\right)$ a le même signe que $b$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Calculer $z+\frac{1}{z}$`, prompt: r`Soit $z=1+i$. Que vaut $z+\frac{1}{z}$ ?`, type: "qcm", options: [r`$\frac32+\frac12 i$`, r`$\frac12+\frac32 i$`, r`$\frac32-\frac12 i$`, r`$1+i$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Partie imaginaire d'un inverse de carré`, prompt: r`Soit $z=2+i$. Que vaut $\operatorname{Im}\left(\frac{1}{z^2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.16 }, difficulty: 3 },
    { title: r`Inverse et quotient`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $z=1+i$, on a $\frac{1}{z}=\frac12-\frac12 i$.`, r`Pour $z=1+i$, on a $\frac{1}{z}=1-i$.`, r`Pour $z=2+i$, on a $\frac{1}{z}=2-i$.`, r`Le quotient $\frac{z}{w}$ est défini dès que $w\ne 0$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Quotient imaginaire pur`, prompt: r`Soit $a\in\mathbb{R}$. Pour que $\frac{a+2i}{1-i}$ soit imaginaire pur, que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Unicité de la solution`, prompt: r`Vrai ou faux : pour tous complexes non nuls $z$ et $w$, l'équation $\frac{Z}{w}=z$ a pour unique solution $Z=zw$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Inverse réel`, prompt: r`Soit $z=a+ib\ne 0$ avec $a,b\in\mathbb{R}$. À quelle condition $\frac{1}{z}$ est-il réel ?`, type: "qcm", options: [r`$b=0$`, r`$a=0$`, r`$a=b$`, r`$a^2+b^2=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Partie réelle d'une somme`, prompt: r`Que vaut $\operatorname{Re}\left(\frac{1+i}{2+i}+1\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.6 }, difficulty: 4 },
    { title: r`Bilan sur l'inverse et le quotient`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $z=a+ib\ne 0$, $\operatorname{Im}\left(\frac{1}{z}\right)=\frac{-b}{a^2+b^2}$.`, r`$\frac{3+i}{1+i}=2-i$.`, r`$\frac{1+i}{2-i}=\frac{(1+i)(2+i)}{5}$.`, r`Il existe un complexe $z$ tel que $\frac{1}{z}=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p2-s3": [
    { title: r`Puissance quatrième de $i$`, prompt: r`Que vaut $i^4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Puissance zéro`, prompt: r`Vrai ou faux : pour tout complexe $z$, on a $z^0=1$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Puissance cubique de $i$`, prompt: r`Que vaut $i^3$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$-1$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle d'un carré`, prompt: r`Que vaut $\operatorname{Re}\bigl((1+i)^2\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Puissance quatrième de $1+i$`, prompt: r`Que vaut $(1+i)^4$ ?`, type: "qcm", options: [r`$-4$`, r`$4$`, r`$4i$`, r`$-4i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Puissance huitième de $1+i$`, prompt: r`Que vaut $(1+i)^8$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Exposant négatif`, prompt: r`Vrai ou faux : pour tout $z\ne 0$ et tout $n\in\mathbb{N}^*$, on a $z^{-n}=\frac{1}{z^n}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Puissance sixième de $1+i$`, prompt: r`Que vaut $(1+i)^6$ ?`, type: "qcm", options: [r`$8$`, r`$-8$`, r`$8i$`, r`$-8i$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Puissance quatrième de $2i$`, prompt: r`Que vaut $(2i)^4$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Puissances de $1+i$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(1+i)^2=2i$`, r`$(1+i)^4=-4$`, r`$(1+i)^8=16$`, r`$i^3=-1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie imaginaire d'une puissance`, prompt: r`Que vaut $\operatorname{Im}\bigl((1-i)^6\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Règle des puissances`, prompt: r`Vrai ou faux : pour tout complexe non nul $z$ et tous entiers relatifs $m$ et $n$, on a $(z^m)^n=z^{mn}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Puissance de $i$`, prompt: r`Que vaut $i^{2026}$ ?`, type: "qcm", options: [r`$1$`, r`$i$`, r`$-1$`, r`$-i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Partie réelle d'une puissance négative`, prompt: r`Soit $z=1+i$. Que vaut $\operatorname{Re}(z^{-4})$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Règles des puissances`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $z\ne 0$ et $n\in\mathbb{N}^*$, $z^{-n}=\frac{1}{z^n}$.`, r`$i^3=-i$.`, r`Pour tout complexe $z$, $(z^2)^3=z^5$.`, r`Pour tous complexes $z,w$ et tout $n\in\mathbb{N}$, $(zw)^n=z^n w^n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Partie imaginaire d'une puissance`, prompt: r`Que vaut $\operatorname{Im}\bigl((1+i)^{10}\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 4 },
    { title: r`Racine carrée dans $\mathbb{C}$`, prompt: r`Vrai ou faux : dans $\mathbb{C}$, on peut définir une fonction racine carrée globale telle que $\sqrt{z^2}=z$ pour tout complexe $z$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Puissances de $1+i$`, prompt: r`Pour tout complexe $z$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$(1+i)^2=2$`, r`$i^3=i$`, r`$(1+i)^6=-8i$`, r`$(1+i)^4=4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme de puissances`, prompt: r`Soit $z=1+i$. Que vaut $\operatorname{Im}\bigl(1+z+z^2+\cdots+z^7\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 4 },
    { title: r`Bilan sur les puissances`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(1+i)^6=-8i$.`, r`$(1+i)^8=16$.`, r`$(1+i)^4=4$.`, r`Dans $\mathbb{C}$, l'écriture $\sqrt{-1}$ désigne une fonction racine carrée globale.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p3-s0": [
    { title: r`Partie imaginaire d'un conjugué`, prompt: r`Soit $z=2+3i$. Que vaut $\operatorname{Im}(\overline{z})$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Conjugué du conjugué`, prompt: r`Vrai ou faux : pour tout complexe $z$, on a $\overline{\overline{z}}=z$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Conjugué de $1-2i$`, prompt: r`Soit $z=1-2i$. Quel est le conjugué de $z$ ?`, type: "qcm", options: [r`$1+2i$`, r`$-1-2i$`, r`$-1+2i$`, r`$1-2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie réelle d'un conjugué`, prompt: r`Soit $z=4-5i$. Que vaut $\operatorname{Re}(\overline{z})$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Conjugué d'une somme`, prompt: r`Pour tous complexes $z$ et $w$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$\overline{z+w}=\overline{z}-\overline{w}$`, r`$\overline{z+w}=\overline{z}+\overline{w}$`, r`$\overline{zw}=\overline{z}+\overline{w}$`, r`$\overline{zw}=-\overline{z}\,\overline{w}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Conjugué d'un carré`, prompt: r`Soit $z=1+i$. Que vaut $\operatorname{Im}(\overline{z^2})$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Conjugué de l'inverse`, prompt: r`Vrai ou faux : pour tout complexe non nul $z$, on a $\overline{\left(\frac{1}{z}\right)}=\frac{1}{\overline{z}}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Somme d'un complexe et de son conjugué`, prompt: r`Soit $z=2+i$. Que vaut $z+\overline{z}$ ?`, type: "qcm", options: [r`$2i$`, r`$4i$`, r`$-2$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Partie imaginaire de $z-\overline{z}$`, prompt: r`Soit $z=3+2i$. Que vaut $\operatorname{Im}(z-\overline{z})$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Propriétés du conjugué`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb{C}$, $\overline{\overline{z}}=z$.`, r`Pour tous $z,w\in\mathbb{C}$, $\overline{z+w}=\overline{z}+\overline{w}$.`, r`Pour tout $z\in\mathbb{C}$ et tout $n\in\mathbb{N}$, $\overline{z^n}=(\overline{z})^n$.`, r`Pour tout $z\in\mathbb{C}$, $\overline{z}=z$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Conjugué d'un carré`, prompt: r`Soit $z=2+3i$. Que vaut $\operatorname{Im}(\overline{z^2})$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 3 },
    { title: r`Conjugué d'un produit`, prompt: r`Vrai ou faux : pour tous complexes $z$ et $w$, on a $\overline{zw}=\overline{z}\,\overline{w}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Conjugué d'un produit`, prompt: r`Soit $z=1+i$ et $w=2-i$. Que vaut $\overline{zw}$ ?`, type: "qcm", options: [r`$3+i$`, r`$-3-i$`, r`$3-i$`, r`$-3+i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Conjugué d'un inverse`, prompt: r`Soit $z=1+2i$. Que vaut $\operatorname{Im}\left(\overline{\frac{1}{z}}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Calculs de conjugués`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\overline{2+3i}=2-3i$`, r`$\overline{(1+i)^2}=-2i$`, r`$\overline{\overline{1-i}}=1+i$`, r`$\overline{1+i}=1-i$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Partie imaginaire d'un conjugué de cube`, prompt: r`Soit $z=1+i$. Que vaut $\operatorname{Im}(\overline{z^3})$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Conjugué de la somme et du produit`, prompt: r`Vrai ou faux : pour tous complexes $z$ et $w$, on a $\overline{z+w}=\overline{z}+\overline{w}$ et $\overline{zw}=\overline{z}\,\overline{w}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Produit de conjugués`, prompt: r`Pour tout complexe $z$, que vaut $\overline{z^2}-(\overline{z})^2$ ?`, type: "qcm", options: [r`$0$`, r`$8i$`, r`$-8i$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Partie réelle d'un conjugué de quotient`, prompt: r`Soit $z=1+2i$. Que vaut $\operatorname{Re}\left(\overline{\frac{z}{1+i}}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Bilan sur le conjugué`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb{C}$, $z+\overline{z}$ est réel.`, r`Pour tout $z\in\mathbb{C}$, $z-\overline{z}$ est imaginaire pur.`, r`Pour tout $z\in\mathbb{C}$ et tout $n\in\mathbb{N}$, $\overline{z^n}=(\overline{z})^n$.`, r`Pour tous complexes $z$ et $w$, $\overline{zw}=\overline{z}+\overline{w}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p3-s1": [
    { title: r`Somme d'un complexe et de son conjugué`, prompt: r`Soit $z=3+4i$. Que vaut $z+\overline{z}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Somme et partie réelle`, prompt: r`Vrai ou faux : pour tout complexe $z$, on a $z+\overline{z}=2\operatorname{Re}(z)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Différence et conjugué`, prompt: r`Soit $z=2-5i$. Que vaut $z-\overline{z}$ ?`, type: "qcm", options: [r`$4$`, r`$10i$`, r`$-10i$`, r`$-10$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Retrouver la partie imaginaire`, prompt: r`Soit $z\in\mathbb{C}$ tel que $z-\overline{z}=6i$. Que vaut $\operatorname{Im}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Expression de $z+\overline{z}$`, prompt: r`Pour tout complexe $z$, à quoi est égal $z+\overline{z}$ ?`, type: "qcm", options: [r`$2i\,\operatorname{Im}(z)$`, r`$2\operatorname{Re}(z)$`, r`$\operatorname{Re}(z)$`, r`$2\operatorname{Im}(z)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle par la somme`, prompt: r`Soit $z=4-3i$. Que vaut $\frac{z+\overline{z}}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Différence imaginaire pur`, prompt: r`Vrai ou faux : pour tout complexe $z$, le nombre $z-\overline{z}$ est imaginaire pur.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Expression de la partie imaginaire`, prompt: r`Pour tout complexe $z$, quelle expression donne $\operatorname{Im}(z)$ ?`, type: "qcm", options: [r`$\frac{z+\overline{z}}{2}$`, r`$\frac{z-\overline{z}}{2}$`, r`$\frac{z-\overline{z}}{2i}$`, r`$2i(z-\overline{z})$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire par la différence`, prompt: r`Soit $z=2+5i$. Que vaut $\frac{z-\overline{z}}{2i}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Formules des parties réelle et imaginaire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb{C}$, $z+\overline{z}=2\operatorname{Re}(z)$.`, r`Pour tout $z\in\mathbb{C}$, $z-\overline{z}=2i\,\operatorname{Im}(z)$.`, r`Pour tout $z\in\mathbb{C}$, $\operatorname{Re}(z)=\frac{z+\overline{z}}{2}$.`, r`Pour tout $z\in\mathbb{C}$, $\operatorname{Im}(z)=\frac{z-\overline{z}}{2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Retrouver un complexe par sa somme et sa différence`, prompt: r`Soit $z\in\mathbb{C}$ tel que $z+\overline{z}=8$ et $z-\overline{z}=6i$. Que vaut $\operatorname{Re}(z)+\operatorname{Im}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Caractérisation des réels`, prompt: r`Vrai ou faux : pour tout complexe $z$, on a $z\in\mathbb{R}$ si et seulement si $\overline{z}=z$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Partie imaginaire d'un quotient`, prompt: r`Soit $z=3-2i$. Que vaut $\frac{z-\overline{z}}{2i}$ ?`, type: "qcm", options: [r`$2$`, r`$-2i$`, r`$2i$`, r`$-2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Lire une partie imaginaire`, prompt: r`Soit $z=2-3i$. Que vaut $\frac{z-\overline{z}}{2i}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Réels et imaginaires purs`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb{C}$, $z\in\mathbb{R}$ si et seulement si $\overline{z}=z$.`, r`Pour tout $z\in\mathbb{C}$, $z\in i\mathbb{R}$ si et seulement si $\overline{z}=-z$.`, r`Pour tout $z\in\mathbb{C}$, $\operatorname{Re}(z)$ est un nombre réel.`, r`Pour tout $z\in\mathbb{C}$, $z-\overline{z}$ est réel.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Parties réelle et imaginaire`, prompt: r`Soit $z\in\mathbb{C}$ tel que $z+\overline{z}=12$ et $z-\overline{z}=10i$. Que vaut $\operatorname{Re}(z)+\operatorname{Im}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
    { title: r`Caractérisation des imaginaires purs`, prompt: r`Vrai ou faux : pour tout complexe $z$, on a $z\in i\mathbb{R}$ si et seulement si $\overline{z}=-z$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Déterminer un complexe`, prompt: r`Soit $z\in\mathbb{C}$ tel que $z+\overline{z}=4$ et $z-\overline{z}=6i$. Que vaut $z$ ?`, type: "qcm", options: [r`$2+3i$`, r`$3+2i$`, r`$2-3i$`, r`$-2+3i$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des carrés des parties`, prompt: r`Soit $z=a+ib$ avec $a,b\in\mathbb{R}$, tel que $z+\overline{z}=6$ et $z-\overline{z}=8i$. Que vaut $a^2+b^2$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 4 },
    { title: r`Bilan sur parties réelle et imaginaire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb{C}$, $z-\overline{z}=2i\,\operatorname{Im}(z)$.`, r`Pour tout $z\in\mathbb{C}$, $\frac{z+\overline{z}}{2}=\operatorname{Re}(z)$.`, r`Pour tout $z\in\mathbb{C}$, $\frac{z-\overline{z}}{2i}=\operatorname{Im}(z)$.`, r`Pour tout $z\in\mathbb{C}$, $z\in i\mathbb{R}$ si et seulement si $\overline{z}=z$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p3-s2": [
    { title: r`Produit avec le conjugué`, prompt: r`Soit $z=3+4i$. Que vaut $z\overline{z}$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Signe du produit $z\overline{z}$`, prompt: r`Vrai ou faux : pour tout complexe $z$, le nombre $z\overline{z}$ est réel positif ou nul.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Produit pour $z=1+i$`, prompt: r`Soit $z=1+i$. Que vaut $z\overline{z}$ ?`, type: "qcm", options: [r`$1$`, r`$4$`, r`$2$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit avec le conjugué`, prompt: r`Soit $z=2-3i$. Que vaut $z\overline{z}$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Formule de $z\overline{z}$`, prompt: r`Pour $z=a+ib$ avec $a,b\in\mathbb{R}$, que vaut $z\overline{z}$ ?`, type: "qcm", options: [r`$a^2-b^2$`, r`$a^2+b^2$`, r`$2a$`, r`$2ib$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit pour $z=2i$`, prompt: r`Soit $z=2i$. Que vaut $z\overline{z}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Nul si et seulement si nul`, prompt: r`Vrai ou faux : pour tout complexe $z$, on a $z\overline{z}=0$ si et seulement si $z=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Produit de deux conjugués`, prompt: r`Soit $z=3+i$ et $w=3-i$. Que vaut $zw$ ?`, type: "qcm", options: [r`$8$`, r`$10i$`, r`$6$`, r`$10$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Produit pour $z=1-i$`, prompt: r`Soit $z=1-i$. Que vaut $z\overline{z}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Propriétés de $z\overline{z}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z=a+ib$ avec $a,b\in\mathbb{R}$, $z\overline{z}=a^2+b^2$.`, r`Pour tout $z\in\mathbb{C}$, $z\overline{z}\ge 0$.`, r`Pour tout $z\in\mathbb{C}$, $z\overline{z}=0$ si et seulement si $z=0$.`, r`Pour tout $z\in\mathbb{C}$, $z\overline{z}$ est imaginaire pur.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Équation avec le conjugué`, prompt: r`L'unique solution complexe de l'équation $3z-\overline{z}=8+4i$ vérifie quelle valeur de $\operatorname{Re}(z)+\operatorname{Im}(z)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Quotient par le conjugué`, prompt: r`Vrai ou faux : pour tout complexe non nul $z$, on a $\frac{z}{\overline{z}}=\frac{z^2}{z\overline{z}}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Quotient $\overline{z}/z$`, prompt: r`Soit $z=1+i$. Que vaut $\frac{\overline{z}}{z}$ ?`, type: "qcm", options: [r`$-i$`, r`$i$`, r`$-1$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Partie imaginaire d'un quotient`, prompt: r`Soit $z=2-i$. Que vaut $\operatorname{Im}\left(\frac{\overline{z}}{z}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 3 },
    { title: r`Produits $z\overline{z}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb{C}$, $z\overline{z}$ est un réel positif ou nul.`, r`Pour $z=2i$, $z\overline{z}=4$.`, r`Pour tout $z\in\mathbb{C}$, $\overline{z\overline{z}}=z\overline{z}$.`, r`Pour tout $z\in\mathbb{C}$, $z\overline{z}$ est imaginaire pur.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation et somme des parties`, prompt: r`Soit $z=a+ib$ avec $a,b\in\mathbb{R}$, solution de $2z-\overline{z}=5+3i$. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Formule avec les parties`, prompt: r`Vrai ou faux : pour tout complexe $z$, on a $z\overline{z}=(\operatorname{Re} z)^2+(\operatorname{Im} z)^2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Somme d'inverses`, prompt: r`Soit $z=1+i$. Que vaut $\frac{1}{z}+\frac{1}{\overline{z}}$ ?`, type: "qcm", options: [r`$-1$`, r`$0$`, r`$1$`, r`$i$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme de quotients conjugués`, prompt: r`Soit $z=1+2i$. Que vaut $\frac{z}{\overline{z}}+\frac{\overline{z}}{z}$ ?`, type: "numeric", answer: { type: "numeric", value: -1.2 }, difficulty: 4 },
    { title: r`Bilan sur $z\overline{z}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $z=1+i$, $\frac{z}{\overline{z}}=i$.`, r`Pour $z=2+i$, $z\overline{z}=5$.`, r`Pour tout $z\in\mathbb{C}$, $z\overline{z}$ est réel.`, r`Pour tout $z\ne 0$, $\frac{z}{\overline{z}}=\frac{\overline{z}}{z}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p3-s3": [
    { title: r`Partie imaginaire du carré`, prompt: r`Soit $z=1+i$. Que vaut $\operatorname{Im}(z^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Conjugué d'un carré`, prompt: r`Vrai ou faux : pour tout complexe $z$, on a $\overline{z^2}=(\overline{z})^2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Carré de $1+i$`, prompt: r`Soit $z=1+i$. Que vaut $z^2$ ?`, type: "qcm", options: [r`$2i$`, r`$-2i$`, r`$2$`, r`$-2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Carré du conjugué`, prompt: r`Soit $z=1-i$. Que vaut $\operatorname{Im}\bigl((\overline{z})^2\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Carré du conjugué de $1+i$`, prompt: r`Soit $z=1+i$. Que vaut $(\overline{z})^2$ ?`, type: "qcm", options: [r`$2i$`, r`$-2i$`, r`$2$`, r`$-2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Conjugué du carré de $2+i$`, prompt: r`Soit $z=2+i$. Que vaut $\operatorname{Im}(\overline{z^2})$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Carré et carré du conjugué`, prompt: r`Vrai ou faux : pour tout complexe $z$, on a $z^2=(\overline{z})^2$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Égalité vraie pour $z=1+i$`, prompt: r`Soit $z=1+i$. Laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$z^2=(\overline{z})^2$`, r`$z^2=\overline{z^2}$`, r`$z^2=-\overline{z^2}$`, r`$z^2=\overline{z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie réelle du carré du conjugué`, prompt: r`Soit $z=2-i$. Que vaut $\operatorname{Re}\bigl((\overline{z})^2\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Carrés et conjugués`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb{C}$, $\overline{z^2}=(\overline{z})^2$.`, r`Pour tout $z\in\mathbb{C}$, $z^2=(\overline{z})^2$.`, r`Pour $z=1+i$, $z^2=2i$.`, r`Pour $z=1+i$, $(\overline{z})^2=-2i$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Conjugué du carré de $1+2i$`, prompt: r`Soit $z=1+2i$. Que vaut $\operatorname{Im}(\overline{z^2})$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Caractérisation des réels`, prompt: r`Vrai ou faux : pour tout complexe $Z$, on a $Z\in\mathbb{R}$ si et seulement si $\overline{Z}=Z$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Chercher un contre-exemple`, prompt: r`Lequel de ces nombres complexes est un contre-exemple à l'affirmation $z^2=(\overline{z})^2$ ?`, type: "qcm", options: [r`$z=1$`, r`$z=i$`, r`$z=1+i$`, r`$z=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Partie imaginaire d'une somme de carrés`, prompt: r`Soit $z=1+i$. Que vaut $\operatorname{Im}\bigl(\overline{z^2}+(\overline{z})^2\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Carrés et conjugués pour $z=1+i$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $z=1+i$, $z^2=2i$.`, r`Pour $z=1+i$, $\overline{z^2}=-2i$.`, r`Pour $z=1+i$, $(\overline{z})^2=2i$.`, r`Pour tout $z\in\mathbb{C}$, $\overline{z^2}=(\overline{z})^2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Différence des carrés`, prompt: r`Soit $z=2+i$. Que vaut $\operatorname{Im}\bigl(z^2-(\overline{z})^2\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Caractérisation des imaginaires purs`, prompt: r`Vrai ou faux : pour tout complexe $Z$, on a $Z\in i\mathbb{R}$ si et seulement si $\overline{Z}=-Z$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Conjugué d'une puissance sixième`, prompt: r`Soit $Z=(1+i)^6$. Que vaut $\overline{Z}$ ?`, type: "qcm", options: [r`$-8i$`, r`$8$`, r`$-8$`, r`$8i$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme de carrés conjugués`, prompt: r`On pose $Z=(1+2i)^2+(\overline{1+2i})^2$. Que vaut $\overline{Z}-Z$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Bilan sur le contre-exemple`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb{C}$, $\overline{z^2}=(\overline{z})^2$.`, r`Pour tout $z\in\mathbb{C}$, $z^2=(\overline{z})^2$.`, r`Pour $z=1+i$, $z^2\ne\overline{z^2}$.`, r`Pour tout $Z\in\mathbb{C}$, $Z$ est imaginaire pur si et seulement si $\overline{Z}=-Z$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p4-s0": [
    { title: r`Définition du module d'un nombre complexe`, prompt: r`Si $z=a+ib$ avec $a$ et $b$ réels, alors $|z|$ est égal à :`, type: "qcm", options: [r`$a^2+b^2$`, r`$\sqrt{a^2+b^2}$`, r`$a+b$`, r`$\sqrt{(a+b)^2}$, car le module d'un nombre complexe s'obtient comme la racine carrée du carré de la somme de sa partie réelle et de sa partie imaginaire`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module d'un nombre complexe`, prompt: r`Soit $z=5+12i$. Que vaut $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Signe du module`, prompt: r`Le module $|z|$ d'un nombre complexe $z$ est-il toujours un réel positif ou nul ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de base du module`, prompt: r`Soit $M$ le point d'affixe $z$ dans le plan complexe muni d'un repère orthonormé d'origine $O$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z|=OM$`, r`Si $z$ est réel, alors $|z|$ est la valeur absolue de ce réel`, r`$|i|=1$`, r`$|z|$ peut être strictement négatif lorsque $z$ est un imaginaire pur`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Longueur d'un segment dans le plan complexe`, prompt: r`Dans un repère orthonormé, $A$ est le point d'affixe $z_A=6+8i$. Quelle est la longueur $OA$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Module d'un nombre complexe de partie imaginaire négative`, prompt: r`Quel est le module du nombre complexe $z=2-3i$ ?`, type: "qcm", options: [r`$\sqrt{13}$`, r`$\sqrt5$`, r`$5$`, r`$13$, car il faut additionner les carrés de la partie réelle et de la partie imaginaire et garder ce résultat sans reprendre de racine carrée`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Module d'un nombre complexe avec racine carrée`, prompt: r`Soit $z=-1+i\sqrt3$. Que vaut $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Carré du module`, prompt: r`Soit $z=2-3i$. A-t-on $|z|^2=13$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Nombres complexes de module $5$`, prompt: r`Parmi les nombres complexes suivants, lesquels ont pour module $5$ ?`, type: "multi", options: [r`$z_1=3+4i$`, r`$z_2=5i$`, r`$z_3=-5$`, r`$z_4=1+2i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Module d'un nombre complexe de module un`, prompt: r`Soit $z=\frac35+\frac45i$. Que vaut $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Carré du module d'un produit`, prompt: r`Soit $z=(3+i)(2-i)$. Que vaut $|z|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 3 },
    { title: r`Module avec racine carrée irrationnelle`, prompt: r`Soit $z=1+i\sqrt2$. Que vaut $|z|$ ?`, type: "qcm", options: [r`$3$`, r`$\sqrt2$`, r`$\sqrt3$`, r`$1+\sqrt2$, car le module s'obtient en additionnant directement la partie réelle et la valeur absolue de la partie imaginaire, sans passer par des carrés`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Module égal à un avec racine de trois`, prompt: r`Soit $z=\frac12-\frac{\sqrt3}{2}i$. A-t-on $|z|=1$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Conséquences d'un module égal à $3$`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z|^2=9$`, r`Si $z=a+ib$ avec $a$ et $b$ réels, alors $a^2+b^2=9$`, r`$|z|$ est la distance entre l'origine du repère et le point d'affixe $z$`, r`$z$ est nécessairement un nombre réel`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Module d'un carré`, prompt: r`Soit $z=(2-2i)^2$. Que vaut $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Module d'un nombre complexe à parties fractionnaires`, prompt: r`Soit $z=\frac12-\frac{i}{2}$. Que vaut $|z|$ ?`, type: "qcm", options: [r`$\frac12$, car il suffit de reprendre la partie réelle du nombre complexe pour obtenir son module lorsque les parties réelle et imaginaire ont la même valeur absolue`, r`$1$`, r`$\frac{\sqrt2}{4}$`, r`$\frac{\sqrt2}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Interprétation géométrique du module`, prompt: r`Soit $M$ le point d'affixe $z$ dans un repère orthonormé d'origine $O$. Le réel $|z|$ représente :`, type: "qcm", options: [r`le carré de la distance $OM$`, r`la distance $OM$`, r`l'abscisse du point $M$`, r`la distance de $M$ à l'axe des abscisses, c'est-à-dire la valeur absolue de la partie imaginaire de $z$, car le module mesure la hauteur du point dans le repère`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Module de $1+i$`, prompt: r`Soit $z=1+i$. A-t-on $|z|=2$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Nombres complexes de module $10$`, prompt: r`Parmi les nombres complexes suivants, lesquels ont pour module $10$ ?`, type: "multi", options: [r`$z_1=6-8i$`, r`$z_2=-10$`, r`$z_3=10i$`, r`$z_4=5+6i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Module d'un carré avec racine de trois`, prompt: r`Soit $z=(\sqrt3+i)^2$. Que vaut $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p4-s1": [
    { title: r`Produit de $z$ par son conjugué`, prompt: r`Pour tout nombre complexe $z$, le produit $z\overline z$ est égal à :`, type: "qcm", options: [r`$z^2$`, r`$|z|^2$`, r`$|z|$`, r`$2|z|$, car le produit d'un nombre complexe par son conjugué fait toujours intervenir le double de son module dans le plan complexe`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul de $z\overline z$`, prompt: r`Soit $z=1+2i$. Que vaut $z\overline z$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Module du conjugué`, prompt: r`Soit $z=3-4i$. A-t-on $|\overline z|=|z|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés élémentaires du module`, prompt: r`Pour tout $z\in\mathbb C$, quelles propriétés sont vraies ?`, type: "multi", options: [r`$|z|=0\iff z=0$`, r`$|-z|=|z|$`, r`$|\overline z|=|z|$`, r`$z^2=|z|^2$ pour tout $z\in\mathbb C$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Module déduit de $z\overline z$`, prompt: r`Un nombre complexe $z$ vérifie $z\overline z=16$. Que vaut $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Expression de l'inverse d'un nombre complexe`, prompt: r`Soit $z$ un nombre complexe non nul. L'inverse de $z$ est égal à :`, type: "qcm", options: [r`$\frac{\overline z}{|z|^2}$`, r`$\frac{z}{|z|^2}$`, r`$\frac{\overline z}{|z|}$`, r`$\frac{1}{\overline z}$, car l'inverse d'un nombre complexe s'obtient en remplaçant simplement son écriture par celle de son conjugué dans une fraction`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Carré du module de l'inverse`, prompt: r`Soit $z=2-i$. Que vaut $\left|\frac1z\right|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Module du conjugué et de l'opposé`, prompt: r`Soit $z=-1+i$. A-t-on $|\overline z|=|-z|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Majoration des parties réelle et imaginaire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout $z\in\mathbb C$ ?`, type: "multi", options: [r`$|\operatorname{Re}(z)|\le |z|$`, r`$|\operatorname{Im}(z)|\le |z|$`, r`$z\overline z$ est un réel positif ou nul`, r`$|\operatorname{Re}(z)|\ge |z|$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie réelle de l'inverse`, prompt: r`Soit $z=1+i$. Que vaut la partie réelle de $\frac1z$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Module de l'inverse avec racine de trois`, prompt: r`Soit $z=1-i\sqrt3$. Que vaut $\left|\frac1z\right|$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Inverse d'un nombre complexe`, prompt: r`Quel est l'inverse du nombre complexe $z=1-i$ ?`, type: "qcm", options: [r`$1+i$`, r`$\frac{1-i}{2}$`, r`$\frac{1+i}{2}$`, r`$-(1+i)$, car l'inverse d'un nombre complexe change le signe de sa partie imaginaire et conserve sa partie réelle sans division par le carré du module`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Module de l'inverse et radical`, prompt: r`Soit $z=2+i$. A-t-on $\left|\frac1z\right|=\frac{\sqrt5}{5}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Propriétés du nombre $3-4i$`, prompt: r`Soit $z=3-4i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z|=5$`, r`$z\overline z=25$`, r`$\frac1z=\frac{3+4i}{25}$`, r`$\frac1z=\frac{3-4i}{25}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Partie réelle de l'inverse d'un quotient`, prompt: r`Soit $z=\frac{1+i}{2}$. Que vaut la partie réelle de $\frac1z$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Module du conjugué d'un nombre complexe`, prompt: r`Soit $z=-2+i\sqrt5$. Que vaut $|\overline z|$ ?`, type: "qcm", options: [r`$\sqrt5-2$, car le conjugué d'un nombre complexe s'obtient en changeant le signe de sa partie réelle et en conservant sa partie imaginaire`, r`$1$`, r`$\sqrt5$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Inverse et conjugué`, prompt: r`Soit $z$ un nombre complexe non nul. Le nombre $\frac{\overline z}{|z|^2}$ est égal à :`, type: "qcm", options: [r`$-z$`, r`$\frac1z$`, r`$\overline z$`, r`$\frac{z}{|z|^4}$, car il faut élever le module au carré une seconde fois lorsque l'on divise par le conjugué dans l'expression de l'inverse`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des parties réelle et imaginaire`, prompt: r`Soit $z=1+2i$. A-t-on $\operatorname{Re}(z)+\operatorname{Im}(z)=|z|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Propriétés d'un nombre complexe de module deux`, prompt: r`Soit $z$ un nombre complexe non nul tel que $|z|=2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z\overline z=4$`, r`$\left|\frac1z\right|=\frac12$`, r`$|\overline z|=2$`, r`$\frac1z=4\overline z$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Module d'un quotient de conjugué`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=3$. Que vaut $\left|\frac{2\overline z}{z}\right|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p4-s2": [
    { title: r`Multiplicativité du module`, prompt: r`Pour tous nombres complexes $z$ et $w$, le module du produit $zw$ est égal à :`, type: "qcm", options: [r`$|z|+|w|$`, r`$|z|\,|w|$`, r`$|z|^2|w|^2$`, r`$\frac{|z|}{|w|}$, car le module d'un produit se calcule en divisant le module du premier nombre par celui du second lorsque les deux nombres sont non nuls`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module d'un produit connaissant les modules`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=3$ et $|w|=5$. Que vaut $|zw|$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Module d'un produit de modules deux et cinq`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=2$ et $|w|=5$. A-t-on $|zw|=10$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Égalités vraies pour le module`, prompt: r`Pour tous nombres complexes $z$ et $w$ (avec $w\neq 0$ lorsque c'est nécessaire), quelles égalités sont vraies ?`, type: "multi", options: [r`$|zw|=|z|\,|w|$`, r`$\left|\frac zw\right|=\frac{|z|}{|w|}$`, r`$|z^n|=|z|^n$ pour tout entier naturel $n$`, r`$|z+w|=|z|+|w|$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Module du produit de $3+4i$ par $2i$`, prompt: r`Soit $z=3+4i$ et $w=2i$. Que vaut $|zw|$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Module d'un quotient de modules six et trois`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=6$, $|w|=3$ et $w\neq 0$. Que vaut $\left|\frac zw\right|$ ?`, type: "qcm", options: [r`$2$`, r`$18$`, r`$3$`, r`$9$, car il faut élever le module du numérateur au carré puis diviser par le module du dénominateur pour obtenir le module du quotient`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Module du quotient de $6i$ par $3-4i$`, prompt: r`Soit $z=6i$ et $w=3-4i$. Que vaut $\left|\frac zw\right|$ ?`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 2 },
    { title: r`Module du cube d'un nombre complexe`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=4$. A-t-on $|z^3|=64$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Modules avec $z=1+i$ et $w=1-i$`, prompt: r`Soit $z=1+i$ et $w=1-i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|zw|=2$`, r`$\left|\frac zw\right|=1$`, r`$|z^2|=2$`, r`$|z+w|=|z|+|w|$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Module du produit de $z^2$ par $w$`, prompt: r`Soit $z=3+4i$ et $w=i$. Que vaut $|z^2w|$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 2 },
    { title: r`Module du quotient de $3+4i$ par $7-24i$`, prompt: r`Soit $z=3+4i$ et $w=7-24i$. Que vaut $\left|\frac zw\right|$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Module d'une puissance sixième`, prompt: r`Soit $z=-1+i\sqrt3$. Que vaut $|z^6|$ ?`, type: "qcm", options: [r`$12$, car il faut multiplier le module de $z$ par l'exposant pour obtenir le module de la puissance, puis conserver la partie imaginaire du résultat`, r`$32$`, r`$6$`, r`$64$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Module de la puissance quatrième d'un nombre de module un demi`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=\frac12$. A-t-on $|z^4|=\frac{1}{16}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Modules de $2-i$ et $1+2i$`, prompt: r`Soit $z=2-i$ et $w=1+2i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z|=|w|$`, r`$|zw|=5$`, r`$zw=4+3i$`, r`$|z+w|=|z|+|w|$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Module du quotient de $(1+i)^4$ par $2i$`, prompt: r`Soit $z=(1+i)^4$ et $w=2i$. Que vaut $\left|\frac zw\right|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Module de la puissance quatrième de $1+i$`, prompt: r`Que vaut $|(1+i)^4|$ ?`, type: "qcm", options: [r`$2$`, r`$16$`, r`$4$`, r`$8$, car il faut élever le module de $1+i$ au carré pour obtenir $2$, puis multiplier ce résultat par l'exposant quatre pour trouver le module de la puissance`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Module d'une grande puissance d'un quotient`, prompt: r`Soit $z=\frac{1-i}{1+i}$. Que vaut $|z^{2026}|$ ?`, type: "qcm", options: [r`$2026$`, r`$1$`, r`$2$`, r`$2^{1013}$, car le module du quotient vaut $2$, puis on élève ce module à la moitié de l'exposant pour tenir compte de la racine carrée`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Module du cube d'un nombre de module deux`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=2$. A-t-on $|z^3|=6$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Modules de $(1+i)^2$ et $(1-i)^2$`, prompt: r`Soit $z=(1+i)^2$ et $w=(1-i)^2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z|=2$`, r`$|zw|=4$`, r`$\left|\frac zw\right|=1$`, r`$zw=-4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Module de la puissance cinquième de $1+i\sqrt3$`, prompt: r`Soit $z=1+i\sqrt3$. Que vaut $|z^5|$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p4-s3": [
    { title: r`Conjugué et inverse d'un nombre de module un`, prompt: r`Si $z$ est un nombre complexe de module $1$, alors $\overline z$ est égal à :`, type: "qcm", options: [r`$-z$`, r`$\frac1z$`, r`$z^2$`, r`$-\frac1z$, car le conjugué d'un nombre complexe de module un est l'opposé de son inverse dans le plan complexe`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme de modules de puissances`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=1$. Que vaut $|z^3|+|z^7|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Conjugué et inverse pour un module égal à un`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=1$. A-t-on $\overline z=\frac1z$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés d'un nombre complexe de module un`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\overline z=\frac1z$`, r`$|z^n|=1$ pour tout entier naturel $n$`, r`$z+\frac1z$ est un nombre réel`, r`$\frac1z=-z$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Module d'une puissance dixième`, prompt: r`Soit $z=\frac35+\frac45i$. Que vaut $|z^{10}|$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Partie réelle de $z$ pour $z+\frac1z$`, prompt: r`Soit $z=\frac{1+i}{\sqrt2}$. Que vaut $z+\frac1z$ ?`, type: "qcm", options: [r`$\sqrt2$`, r`$2$`, r`$0$`, r`$2\sqrt2$, car la somme d'un nombre complexe et de son inverse double toujours la partie réelle lorsque le module vaut un`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme de $z$ et de son inverse pour un module un`, prompt: r`Soit $z=\frac{1+i\sqrt3}{2}$. Que vaut $z+\frac1z$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Conjugué et inverse de $2i$`, prompt: r`Soit $z=2i$. A-t-on $\overline z=\frac1z$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de $\frac{3+4i}{5}$`, prompt: r`Soit $z=\frac{3+4i}{5}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z|=1$`, r`$\overline z=\frac1z$`, r`$|z^3|=1$`, r`$z+\frac1z$ n'est pas un nombre réel`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie réelle de $\frac{3-4i}{5}$`, prompt: r`Soit $z=\frac{3-4i}{5}$. Que vaut $z+\frac1z$ ?`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 2 },
    { title: r`Somme de $z^2$ et de son inverse`, prompt: r`Soit $z=\frac{3+4i}{5}$. Que vaut $z^2+\frac{1}{z^2}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.56 }, difficulty: 3 },
    { title: r`Somme du cube et de l'inverse du cube`, prompt: r`Soit $z$ un nombre complexe de module $1$. Le nombre $z^3+\frac{1}{z^3}$ est égal à :`, type: "qcm", options: [r`$2\operatorname{Re}(z)$`, r`$0$`, r`$2\operatorname{Re}(z^3)$`, r`$2|z^3|$, car la somme d'un nombre complexe et de son inverse a toujours pour valeur le double du module de ce nombre`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Conjugué égal au nombre lui-même`, prompt: r`Pour tout nombre complexe $z$ de module $1$, a-t-on $\overline z=z$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Propriétés du quotient $\frac{1+i}{1-i}$`, prompt: r`Soit $z=\frac{1+i}{1-i}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z|=1$`, r`$\frac1z=\overline z$`, r`$z^4=1$`, r`$z+\frac1z=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme du cube et de l'inverse pour $z=\frac{1+i\sqrt3}{2}$`, prompt: r`Soit $z=\frac{1+i\sqrt3}{2}$. Que vaut $z^3+\frac{1}{z^3}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Nature du nombre $z+\frac1z$ pour un module un`, prompt: r`Soit $z$ un nombre complexe de module $1$. Le nombre $z+\frac1z$ est :`, type: "qcm", options: [r`un nombre réel compris entre $-2$ et $2$`, r`un nombre imaginaire pur`, r`égal à $2|z|$`, r`un nombre complexe de module $2$ en général, car la somme de deux nombres de module un double toujours le module`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Calcul de $z^2+\frac{1}{z^2}$ pour $z=\frac{3+4i}{5}$`, prompt: r`Soit $z=\frac{3+4i}{5}$. Le nombre $z^2+\frac{1}{z^2}$ est égal à :`, type: "qcm", options: [r`$\frac{7}{25}$`, r`$-\frac{14}{25}$`, r`$-\frac{1}{25}$`, r`$\frac{14}{25}$, car il faut prendre le double de la partie imaginaire du carré de $z$ pour obtenir la somme de $z^2$ et de son inverse`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Vérification de $z+\frac1z=2$`, prompt: r`Soit $z=\frac{3+4i}{5}$. A-t-on $z+\frac1z=2$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Propriétés de $\frac{1-i}{\sqrt2}$`, prompt: r`Soit $z=\frac{1-i}{\sqrt2}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z|=1$`, r`$\frac1z=\overline z$`, r`$z^2=-i$`, r`$z^2=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Carré de $z+\frac1z$`, prompt: r`Soit $z$ un nombre complexe de module $1$ tel que $z+\frac1z=1$. Que vaut $z^2+\frac{1}{z^2}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p4-s4": [
    { title: r`Énoncé de l'inégalité triangulaire`, prompt: r`Pour tous nombres complexes $z$ et $w$, l'inégalité triangulaire s'écrit :`, type: "qcm", options: [r`$|z+w|\ge |z|+|w|$`, r`$|z+w|\le |z|+|w|$`, r`$|z+w|=|z|+|w|$`, r`$|z+w|\le |z|\,|w|$, car le module d'une somme se compare toujours au produit des modules`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Maximum de $|z+w|$ pour des modules trois et quatre`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=3$ et $|w|=4$. Que vaut le maximum de $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Majoration de $|z+w|$ par la somme des modules`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=2$ et $|w|=5$. A-t-on $|z+w|\le 7$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Inégalités vraies pour deux nombres complexes`, prompt: r`Pour tous nombres complexes $z$ et $w$, quelles inégalités sont vraies ?`, type: "multi", options: [r`$||z|-|w||\le |z+w|$`, r`$|z+w|\le |z|+|w|$`, r`$|z-w|\le |z|+|w|$`, r`$|z+w|\ge |z|+|w|$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Minimum de $|z+w|$ pour des modules huit et trois`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=8$ et $|w|=3$. Que vaut le minimum de $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Minimum de $|z+w|$ pour des modules cinq et neuf`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=5$ et $|w|=9$. Le minimum de $|z+w|$ est :`, type: "qcm", options: [r`$14$`, r`$4$`, r`$0$`, r`$45$, car le minimum s'obtient en multipliant les deux modules lorsque les nombres sont de sens opposés`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Module de la somme de $1+2i$ et $3-2i$`, prompt: r`Soit $z=1+2i$ et $w=3-2i$. Que vaut $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Égalité pour deux nombres opposés`, prompt: r`Soit $z=1$ et $w=-1$. A-t-on $|z+w|=|z|+|w|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Cas $z=3$ et $w=-4$`, prompt: r`Soit $z=3$ et $w=-4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z+w|=1$`, r`$||z|-|w||=1$`, r`$|z|+|w|=7$`, r`$|z+w|=|z|+|w|$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Module de la somme de $8$ et $6i$`, prompt: r`Soit $z=6i$ et $w=8$. Que vaut $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Maximum de $|z+w|$ pour $z=3+4i$`, prompt: r`Soit $z=3+4i$ et $w$ un nombre complexe tel que $|w|=4$. Que vaut le maximum de $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Développement du carré du module d'une somme`, prompt: r`Pour tous nombres complexes $z$ et $w$, on a :`, type: "qcm", options: [r`$|z+w|^2=|z|^2+|w|^2$`, r`$|z+w|^2=|z|^2+|w|^2+2|z|\,|w|$`, r`$|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)$`, r`$|z+w|^2=|z|^2+|w|^2+2\operatorname{Im}(z\overline w)$, car la partie imaginaire du produit $z\overline w$ mesure l'écart entre les directions des deux nombres complexes`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Cas d'égalité pour $z=1+i$ et $w=2+2i$`, prompt: r`Soit $z=1+i$ et $w=2+2i$. A-t-on $|z+w|=|z|+|w|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Inégalités pour $z=1+i$ et $w=-1+i$`, prompt: r`Soit $z=1+i$ et $w=-1+i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z+w|=2$`, r`$|z|=|w|$`, r`$|z+w|\le |z|+|w|$`, r`$|z+w|=|z|+|w|$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Module de la somme de $3+4i$ et $6+8i$`, prompt: r`Soit $z=3+4i$ et $w=6+8i$. Que vaut $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Encadrement de $|z+w|$ pour des modules deux et trois`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=2$ et $|w|=3$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$1\le |z+w|\le 5$`, r`$0\le |z+w|\le 5$`, r`$|z+w|=5$`, r`$|z+w|\ge 5$, car le module de la somme de deux nombres complexes est toujours supérieur ou égal à la somme de leurs modules`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Meilleur encadrement de $|z+w|$ pour des modules trois et quatre`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=3$ et $|w|=4$. Quel est l'encadrement le plus précis de $|z+w|$ ?`, type: "qcm", options: [r`$7\le |z+w|\le 12$, car il faut ajouter les deux modules pour trouver le minimum et prendre le double du plus grand pour le maximum`, r`$0\le |z+w|\le 7$`, r`$1\le |z+w|\le 4$`, r`$1\le |z+w|\le 7$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Égalité pour $z=2$ et $w=-3$`, prompt: r`Soit $z=2$ et $w=-3$. A-t-on $|z+w|=|z|+|w|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Valeurs possibles de $|z+w|$ pour des modules quatre et six`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=4$ et $|w|=6$. Quelles valeurs peuvent être atteintes par $|z+w|$ ?`, type: "multi", options: [r`$2$`, r`$10$`, r`$5$`, r`$0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Maximum du carré de $|z+w|$`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=2$ et $|w|=5$. Que vaut le maximum de $|z+w|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p4-s5": [
    { title: r`Condition d'égalité dans l'inégalité triangulaire`, prompt: r`Pour tous nombres complexes $z$ et $w$, on a $|z+w|=|z|+|w|$ si et seulement si :`, type: "qcm", options: [r`$z\overline w$ est un réel positif ou nul`, r`$z\overline w$ est un réel strictement négatif`, r`$z\overline w$ est un imaginaire pur non nul`, r`$z\overline w$ est un imaginaire pur, car l'alignement des points se lit sur l'axe imaginaire du plan complexe`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module de la somme de deux nombres de même sens`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=4$, $|w|=6$, et ayant la même direction et le même sens. Que vaut $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Égalité pour $z=2$ et $w=4$`, prompt: r`Soit $z=2$ et $w=4$. A-t-on $|z+w|=|z|+|w|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Situations donnant l'égalité triangulaire`, prompt: r`Soit $z$ et $w$ deux nombres complexes non nuls. Quelles situations donnent $|z+w|=|z|+|w|$ ?`, type: "multi", options: [r`$z\overline w$ est un réel positif ou nul`, r`$z=\lambda w$ avec $\lambda>0$`, r`$w=3z$`, r`$z=-\frac12 w$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Module de la somme de $2i$ et $6i$`, prompt: r`Soit $z=2i$ et $w=6i$. Que vaut $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Caractérisation de l'égalité pour deux nombres non nuls`, prompt: r`Soit $z$ et $w$ deux nombres complexes non nuls. L'égalité $|z+w|=|z|+|w|$ a lieu si et seulement si :`, type: "qcm", options: [r`$z$ et $w$ sont de sens opposés`, r`$z=\lambda w$ avec $\lambda<0$`, r`$z=\lambda w$ avec $\lambda>0$`, r`$z\overline w$ est un réel strictement négatif, car alors les deux nombres pointent dans la même direction du plan complexe`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Module de la somme dans le cas d'égalité`, prompt: r`Soit $z=1+i\sqrt3$ et $w$ un nombre complexe de même direction et de même sens que $z$, tel que $|w|=5$. Que vaut $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Égalité pour deux nombres de sens opposés`, prompt: r`Soit $z=1+i$ et $w=-2-2i$. A-t-on $|z+w|=|z|+|w|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Cas $z=1+i$ et $w=2+2i$`, prompt: r`Soit $z=1+i$ et $w=2+2i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z\overline w=4$`, r`$w=2z$`, r`$|z+w|=|z|+|w|$`, r`$|z+w|=|z|\,|w|$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Module de la différence dans le cas d'égalité`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=3$, $|w|=8$ et $|z+w|=11$. Que vaut $|z-w|$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Partie réelle d'un nombre en même direction que $3+4i$`, prompt: r`Soit $z=3+4i$. On note $w$ le nombre complexe de même direction et de même sens que $z$ tel que $|w|=15$. Que vaut la partie réelle de $w$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Équivalence du cas d'égalité`, prompt: r`Soit $z$ et $w$ deux nombres complexes non nuls. L'égalité $|z+w|=|z|+|w|$ a lieu si et seulement si :`, type: "qcm", options: [r`$w=-\lambda z$ avec $\lambda>0$`, r`$w=\lambda z$ avec $\lambda>0$`, r`$z\overline w$ est un imaginaire pur non nul`, r`$z\overline w$ est un réel quelconque, car il suffit que le produit $z\overline w$ soit réel pour que l'égalité triangulaire ait lieu`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Égalité pour $z=1+i$ et $w=1-i$`, prompt: r`Soit $z=1+i$ et $w=1-i$. A-t-on $|z+w|=|z|+|w|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Encadrement de $|z+w|$ pour des modules trois et sept`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=3$ et $|w|=7$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$4\le |z+w|\le 10$`, r`$|z+w|=10$ lorsque $z$ et $w$ ont la même direction et le même sens`, r`$|z+w|=4$ lorsque $z$ et $w$ sont de sens opposés`, r`$|z+w|$ peut être nulle`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Module de la différence pour des modules cinq et deux`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=5$, $|w|=2$ et $|z+w|=7$. Que vaut $|z-w|$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Position des nombres pour le maximum de $|z+w|$`, prompt: r`Soit $z$ et $w$ deux nombres complexes de modules respectifs $3$ et $7$. Le maximum de $|z+w|$ est atteint lorsque :`, type: "qcm", options: [r`$z$ et $w$ sont de sens opposés`, r`$z$ et $w$ ont la même direction et le même sens`, r`$z$ et $w$ ont des directions perpendiculaires`, r`$z\overline w$ est un réel négatif, car le maximum d'une somme de modules s'obtient en alignant les nombres dans des sens contraires`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Module de la somme de $1+i\sqrt3$ et $2-2i\sqrt3$`, prompt: r`Soit $z=1+i\sqrt3$ et $w=2-2i\sqrt3$. Que vaut $|z+w|$ ?`, type: "qcm", options: [r`$6$, car il faut additionner les modules de $z$ et de $w$ pour obtenir le module de la somme`, r`$3$`, r`$2$`, r`$2\sqrt3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Égalité pour deux nombres proportionnels`, prompt: r`Soit $z=2-2i$ et $w=3-3i$. A-t-on $|z+w|=|z|+|w|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Conséquences de l'égalité triangulaire`, prompt: r`Soit $z$ et $w$ deux nombres complexes non nuls tels que $|z+w|=|z|+|w|$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z\overline w$ est un réel strictement positif`, r`$w=\lambda z$ pour un certain réel $\lambda>0$`, r`$|z-w|=||z|-|w||$`, r`$z\overline w$ est un réel strictement négatif`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Double partie réelle du produit dans un cas d'égalité`, prompt: r`Soit $z$ et $w$ deux nombres complexes tels que $|z|=6$, $|w|=4$ et $|z+w|=10$. Que vaut $2\operatorname{Re}(z\overline w)$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p4-s6": [
    { title: r`Module de la somme de $1$ et de $-1$`, prompt: r`Soit $z=1$ et $w=-1$. Que vaut $|z+w|$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\sqrt2$`, r`$2$, car la somme de deux nombres de module un a toujours pour module la somme de leurs modules`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module du carré de $i$`, prompt: r`Soit $z=i$. Que vaut $|z^2|$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Égalité triangulaire pour $z=1$ et $w=-1$`, prompt: r`Soit $z=1$ et $w=-1$. A-t-on $|z+w|=|z|+|w|$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Couples contredisant l'égalité triangulaire`, prompt: r`Parmi les couples suivants, lesquels contredisent l'égalité $|z+w|=|z|+|w|$ ?`, type: "multi", options: [r`$z=1$ et $w=-1$`, r`$z=i$ et $w=-i$`, r`$z=2$ et $w=-2$`, r`$z=2$ et $w=3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Carré de $2i$`, prompt: r`Soit $z=2i$. Que vaut $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Carré de $i$`, prompt: r`Soit $z=i$. Que vaut $z^2$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$i$`, r`$1$, car le carré d'un nombre imaginaire pur est toujours un nombre réel positif`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Carré du module de $2+i$`, prompt: r`Soit $z=2+i$. Que vaut $|z|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Module du carré de $1+i$`, prompt: r`Soit $z=1+i$. A-t-on $|z^2|=|z|^2$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Affirmations vraies pour $z=i$ et $w=1$`, prompt: r`Soit $z=i$ et $w=1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$|z+w|=\sqrt2$`, r`$z^2=-1$`, r`$|z^2|=1$`, r`$|z+w|=|z|+|w|$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Module de la somme de $1+i$ et $1-i$`, prompt: r`Soit $z=1+i$ et $w=1-i$. Que vaut $|z+w|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Module du carré de $3+4i$`, prompt: r`Soit $z=3+4i$. Que vaut $|z^2|$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Module de $1+i$`, prompt: r`Soit $z=1+i$. Que vaut $|z|$ ?`, type: "qcm", options: [r`$1$`, r`$1+i$`, r`$\sqrt2$`, r`$2$, car le module s'obtient en ajoutant les parties réelle et imaginaire du nombre complexe`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Module de $1+i$ comparé à $1+i$`, prompt: r`Soit $z=1+i$. A-t-on $|z|=1+i$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Égalités fausses`, prompt: r`Parmi les égalités suivantes, lesquelles sont fausses ?`, type: "multi", options: [r`$|1+i|=1+i$`, r`$|i^2|=i^2$`, r`$|1+(-1)|=|1|+|-1|$`, r`$|i|=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Carré du module de $3+i$`, prompt: r`Soit $z=3+i$. Que vaut $|z|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Module de la somme de $1+i$ et $1-i$ par le calcul direct`, prompt: r`Soit $z=1+i$ et $w=1-i$. Que vaut $|z+w|$ ?`, type: "qcm", options: [r`$2\sqrt2$, car il faut additionner les modules de $z$ et de $w$ pour obtenir le module de la somme`, r`$0$`, r`$4$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nature de l'égalité $|z^2|=z^2$ pour $z=i$`, prompt: r`Soit $z=i$. L'égalité $|z^2|=z^2$ est :`, type: "qcm", options: [r`fausse, car $|i^2|=1$ tandis que $i^2=-1$`, r`vraie, car le module d'un carré est toujours égal au carré du nombre`, r`vraie, car $i^2$ est un nombre réel`, r`fausse, car $|i^2|$ n'est pas défini pour un nombre imaginaire pur, le module ne s'appliquant qu'aux nombres réels positifs`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Égalité $|z^2|=z^2$ pour $z=2i$`, prompt: r`Soit $z=2i$. A-t-on $|z^2|=z^2$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Affirmations vraies pour $z=i$`, prompt: r`Soit $z=i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z^2=-1$`, r`$|z^2|=1$`, r`$|z|^2=1$`, r`$z^2=|z|^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Module de la puissance quatrième de $1+i$`, prompt: r`Soit $z=1+i$. Que vaut $|z^4|$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p5-s0": [
    { title: r`Solution générale de $az+b=0$`, prompt: r`Soient $a$ et $b$ deux nombres complexes avec $a\neq0$. L'unique solution de l'équation $az+b=0$ est :`, type: "qcm", options: [r`$z=\frac{b}{a}$`, r`$z=-\frac{b}{a}$`, r`$z=-ab$`, r`$z=\frac{a}{b}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie imaginaire de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $5z+10i=0$, puis donner la partie imaginaire de sa solution.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Solution nulle d'une équation`, prompt: r`Vrai ou faux : l'équation $(1+i)z=0$ admet pour unique solution $z=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie imaginaire de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $iz+3=0$, puis donner la partie imaginaire de sa solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Équations ayant pour solution $-1$`, prompt: r`Parmi les équations suivantes d'inconnue $z\in\mathbb{C}$, lesquelles ont pour solution $z=-1$ ?`, type: "multi", options: [r`$2z+2=0$`, r`$(1+i)z+(1+i)=0$`, r`$iz-i=0$`, r`$(2-i)z+(2-i)=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Diviser par un complexe non réel`, prompt: r`Quelle est la solution dans $\mathbb{C}$ de l'équation $(1+i)z=2$ ?`, type: "qcm", options: [r`$1+i$`, r`$-1+i$`, r`$1-i$`, r`$2-2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $(2-i)z=5$, puis donner la partie imaginaire de sa solution.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Solution réelle négative`, prompt: r`Vrai ou faux : l'équation $(3-2i)z+(3-2i)=0$ admet pour unique solution $z=-1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie réelle d'un quotient`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $(1+2i)z=3+4i$, puis donner la partie réelle de sa solution.`, type: "numeric", answer: { type: "numeric", value: 2.2 }, difficulty: 2 },
    { title: r`Couples équation-solution`, prompt: r`Parmi les couples (équation ; solution) suivants, lesquels sont corrects ?`, type: "multi", options: [r`Pour $(2+i)z=3$, $z=\frac65-\frac35 i$.`, r`Pour $(1-i)z=1+i$, $z=i$.`, r`Pour $iz=2i$, $z=2$.`, r`Pour $(1+i)z=1+i$, $z=1+i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Regrouper les termes en $z$`, prompt: r`Quelle est la solution dans $\mathbb{C}$ de l'équation $(2+3i)z-(1+i)=(1+2i)z+i$ ?`, type: "qcm", options: [r`$\frac{3+i}{2}$`, r`$\frac{1+3i}{2}$`, r`$\frac{3-i}{2}$`, r`$1+i$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Partie réelle après regroupement`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $(1+i)z+(2-i)=(3+2i)z$, puis donner la partie réelle de sa solution.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Vérifier une solution proposée`, prompt: r`Vrai ou faux : l'équation $(2-i)z+1=0$ admet pour solution $z=-\frac25-\frac15 i$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Partie réelle d'un quotient`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $(3+4i)z=5i$, puis donner la partie réelle de sa solution.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 3 },
    { title: r`Cas dégénérés et solution unique`, prompt: r`Parmi les affirmations suivantes sur des équations d'inconnue $z\in\mathbb{C}$, lesquelles sont vraies ?`, type: "multi", options: [r`$(1+i)z=0$ admet pour unique solution $z=0$.`, r`$0z=3$ n'admet aucune solution.`, r`$0z=0$ admet une infinité de solutions.`, r`$(2-i)z+1=0$ admet pour solution $z=\frac25+\frac15 i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation avec deux complexités`, prompt: r`Quelle est la solution dans $\mathbb{C}$ de l'équation $(2+i)z+(3-4i)=(1-i)z+(1+2i)$ ?`, type: "qcm", options: [r`$2-2i$`, r`$-2+2i$`, r`$1+i$`, r`$2+2i$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Trouver le paramètre réel`, prompt: r`Déterminer le réel $m$ pour que $z=1-i$ soit solution de l'équation $(1+im)z=2$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Solution non nulle`, prompt: r`Vrai ou faux : si $a$ et $b$ sont deux nombres complexes non nuls, alors l'équation $az+b=0$ admet une unique solution non nulle. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Équation équivalente et parties`, prompt: r`Soit $z$ l'unique solution de $(2-i)z+(1+i)=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La solution est $z=-\frac15-\frac35 i$.`, r`L'équation équivaut à $5z+1+3i=0$.`, r`La partie réelle de la solution est $-\frac15$.`, r`La partie imaginaire de la solution est $\frac35$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Module au carré de la solution`, prompt: r`Soit $z$ l'unique solution de $(1+2i)z+3-i=0$. Déterminer $\lvert z\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p5-s1": [
    { title: r`Conjugué de $z=x+iy$`, prompt: r`On écrit $z=x+iy$ avec $x$ et $y$ réels. Quel est le conjugué $\overline{z}$ ?`, type: "qcm", options: [r`$-x+iy$`, r`$x-iy$`, r`$-x-iy$`, r`$y+ix$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle de $z+\overline{z}$`, prompt: r`Soit $z=x+iy$ avec $x,y\in\mathbb{R}$ vérifiant $z+\overline{z}=6$. Déterminer $x$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Nature de $z-\overline{z}$`, prompt: r`Vrai ou faux : pour tout nombre complexe $z$, le nombre $z-\overline{z}$ est un imaginaire pur. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie imaginaire de la solution`, prompt: r`Soit $z=x+iy$ avec $x,y\in\mathbb{R}$ vérifiant $z-\overline{z}=4i$. Déterminer $y$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Séparer parties réelle et imaginaire`, prompt: r`On écrit $z=x+iy$ avec $x,y\in\mathbb{R}$ et on considère l'équation $2z-i\overline{z}=3+3i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$2x-y=3$`, r`$-x+2y=3$`, r`$x=y$`, r`$x=-y$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Nombre de solutions d'une équation`, prompt: r`Combien de solutions dans $\mathbb{C}$ l'équation $z+i\overline{z}=2+2i$ admet-elle ?`, type: "qcm", options: [r`aucune`, r`exactement une`, r`exactement deux`, r`une infinité`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Partie réelle de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z+2\overline{z}=3-2i$, puis donner la partie réelle de sa solution.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Unicité de la solution`, prompt: r`Vrai ou faux : l'équation $z-\overline{z}=2i$ admet pour unique solution $z=i$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Partie imaginaire de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z+3\overline{z}=8+6i$, puis donner la partie imaginaire de sa solution.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Système réel associé`, prompt: r`On écrit $z=x+iy$ avec $x,y\in\mathbb{R}$ et on considère l'équation $(1+i)z+\overline{z}=5+2i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le système associé est $2x-y=5$ et $x=2$.`, r`La solution est $z=2-i$.`, r`La partie imaginaire de la solution est $-1$.`, r`La solution est $z=2+i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résoudre avec $z$ et $\overline{z}$`, prompt: r`Quelle est la solution dans $\mathbb{C}$ de l'équation $z+2i\overline{z}=5+4i$ ?`, type: "qcm", options: [r`$2+i$`, r`$1-2i$`, r`$1+2i$`, r`$-1+2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Partie imaginaire de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $3z-\overline{z}=4+8i$, puis donner la partie imaginaire de sa solution.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équation avec une infinité de solutions`, prompt: r`Vrai ou faux : l'équation $(2+i)z+(2-i)\overline{z}=4$ admet une infinité de solutions dans $\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Partie imaginaire de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $2z+i\overline{z}=5+7i$, puis donner la partie imaginaire de sa solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Solution et système réel`, prompt: r`On écrit $z=x+iy$ avec $x,y\in\mathbb{R}$ et on considère l'équation $(2-i)z+i\overline{z}=4+2i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$x+y=2$`, r`$y=1$`, r`La solution est $z=1+i$.`, r`La solution est $z=2+i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résolution complète d'une équation`, prompt: r`Quelle est la solution dans $\mathbb{C}$ de l'équation $(1+i)z+(2-i)\overline{z}=-1-2i$ ?`, type: "qcm", options: [r`$1+2i$`, r`$-1+2i$`, r`$2+i$`, r`$1-2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Déterminer un paramètre réel`, prompt: r`Déterminer le réel $m$ tel que $z=1+i$ soit solution de l'équation $(1+im)z+\overline{z}=1+i$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Équation sans solution`, prompt: r`Vrai ou faux : l'équation $(1+i)z+(1-i)\overline{z}=2i$ n'admet aucune solution dans $\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Système associé et solution`, prompt: r`On écrit $z=x+iy$ avec $x,y\in\mathbb{R}$ et on considère l'équation $2z+(1+i)\overline{z}=5+3i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le système obtenu est $3x+y=5$ et $x+y=3$.`, r`La solution est $z=1+2i$.`, r`La partie imaginaire de la solution vaut $2$.`, r`La partie réelle de la solution vaut $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètre d'existence d'une solution`, prompt: r`Déterminer le réel $k$ tel que l'équation $(2+i)z+(1-2i)\overline{z}=k+2i$ admette au moins une solution dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p5-s2": [
    { title: r`Méthode de résolution dans $\mathbb{C}$`, prompt: r`Pour résoudre un système linéaire tel que $\begin{cases} z+w=1 \\ z-w=i \end{cases}$ à coefficients dans $\mathbb{C}$, quelle méthode est valable ?`, type: "qcm", options: [r`elle n'est valable que si tous les coefficients sont réels`, r`les combinaisons linéaires et substitutions, car $\mathbb{C}$ est un corps`, r`il est interdit de diviser par un nombre complexe non réel`, r`il faut remplacer chaque nombre complexe par sa partie réelle`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Système somme et différence`, prompt: r`Résoudre dans $\mathbb{C}^2$ le système $\begin{cases} z+w=5 \\ z-w=1 \end{cases}$, puis donner $z$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Unicité de la solution`, prompt: r`Vrai ou faux : le système $\begin{cases} z+w=2 \\ z-w=2i \end{cases}$ admet une unique solution dans $\mathbb{C}^2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Système avec $w=z$`, prompt: r`Résoudre dans $\mathbb{C}^2$ le système $\begin{cases} 2z+w=3 \\ z-w=0 \end{cases}$, puis donner $w$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Vérifier un couple solution`, prompt: r`On considère le système $\begin{cases} z+w=3 \\ z-w=i \end{cases}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z=\frac{3+i}{2}$`, r`$w=\frac{3-i}{2}$`, r`$z+w=3$`, r`$z-w=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Éliminer $w$ par soustraction`, prompt: r`Quelle est la valeur de $z$ dans le système $\begin{cases} 3z+w=5+i \\ z+w=1-i \end{cases}$ ?`, type: "qcm", options: [r`$2-i$`, r`$1+2i$`, r`$2+i$`, r`$-1-2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire de $w$`, prompt: r`Résoudre dans $\mathbb{C}^2$ le système $\begin{cases} z+w=3 \\ 2z+w=4+i \end{cases}$, puis donner la partie imaginaire de $w$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Système incompatible`, prompt: r`Vrai ou faux : le système $\begin{cases} z+w=2 \\ z+w=3 \end{cases}$ n'admet aucune solution dans $\mathbb{C}^2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie réelle de $w$`, prompt: r`Résoudre dans $\mathbb{C}^2$ le système $\begin{cases} 2z-w=3i \\ z+w=3 \end{cases}$, puis donner la partie réelle de $w$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Système avec coefficients imaginaires`, prompt: r`On considère le système $\begin{cases} z+iw=1 \\ z-iw=3 \end{cases}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z=2$`, r`$w=i$`, r`$z+w=2+i$`, r`$w=-i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résolution par substitution`, prompt: r`Quelle est la valeur de $z$ dans le système $\begin{cases} (1+i)z+w=1+i \\ z+iw=2+2i \end{cases}$ ?`, type: "qcm", options: [r`$1+i$`, r`$1-i$`, r`$2+i$`, r`$\frac{1+i}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Partie imaginaire de $w$`, prompt: r`Résoudre dans $\mathbb{C}^2$ le système $\begin{cases} z+w=3+i \\ (1+i)z-w=-3+4i \end{cases}$, puis donner la partie imaginaire de $w$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Résolution séparée`, prompt: r`Vrai ou faux : le système $\begin{cases} (1+i)z=2 \\ (1-i)w=2 \end{cases}$ admet pour solution $z=1-i$ et $w=1+i$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Partie réelle de $z$`, prompt: r`Résoudre dans $\mathbb{C}^2$ le système $\begin{cases} z+2w=4+i \\ 2z+3w=5+3i \end{cases}$, puis donner la partie réelle de $z$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Somme et solution d'un système`, prompt: r`On considère le système $\begin{cases} z+iw=2 \\ iz+w=1+i \end{cases}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z=\frac{3-i}{2}$`, r`$w=\frac{1-i}{2}$`, r`$z+w=2-i$`, r`$z+w=2+i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paramètre et infinité de solutions`, prompt: r`Pour quelle valeur de $m$ le système $\begin{cases} z+w=1+i \\ (1+i)z+(1+i)w=m \end{cases}$ admet-il une infinité de solutions ?`, type: "qcm", options: [r`$0$`, r`$1+i$`, r`$-2i$`, r`$2i$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Trouver un paramètre réel`, prompt: r`Déterminer le réel $m$ pour que le couple $(z,w)=(1+i,i)$ soit solution du système $\begin{cases} z+mw=1+3i \\ iz+w=-1+2i \end{cases}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre de solutions d'un système`, prompt: r`Vrai ou faux : le système $\begin{cases} z+w=1 \\ 2z+2w=2 \end{cases}$ possède exactement une solution dans $\mathbb{C}^2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Solutions et produits`, prompt: r`On considère le système $\begin{cases} (2+i)z+w=3i \\ z+(2-i)w=3+2i \end{cases}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z=i$`, r`$w=1+i$`, r`$z+w=1+2i$`, r`$zw=i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Module au carré de $z$`, prompt: r`Résoudre dans $\mathbb{C}^2$ le système $\begin{cases} (1+2i)z-w=-1+6i \\ z+(1+i)w=4+i \end{cases}$, puis déterminer $\lvert z\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p5-s3": [
    { title: r`Obtenir une seconde équation`, prompt: r`Pour résoudre l'équation $z+2\overline{z}=3+2i$, quelle opération donne une seconde équation utilisable ?`, type: "qcm", options: [r`ajouter $i$ aux deux membres`, r`prendre le conjugué membre à membre`, r`multiplier les deux membres par $z$`, r`prendre le module des deux membres`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle après conjugaison`, prompt: r`On conjugue membre à membre l'équation $z+2\overline{z}=6-i$ et on utilise les deux équations obtenues. Déterminer la partie réelle de la solution $z$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équivalence par conjugaison`, prompt: r`Vrai ou faux : l'équation $z+2\overline{z}=3+2i$ est équivalente à l'équation $\overline{z}+2z=3-2i$ obtenue en conjuguant membre à membre. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Équation réelle $z+\overline{z}=4$`, prompt: r`L'équation $z+\overline{z}=4$ se ramène à une équation réelle. Déterminer la partie réelle de $z$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Solutions de $z-\overline{z}=2i$`, prompt: r`On considère l'équation $z-\overline{z}=2i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation admet une infinité de solutions.`, r`$z=i$ est une solution.`, r`La partie réelle de toute solution est arbitraire.`, r`L'équation admet une unique solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Conjuguer une équation`, prompt: r`Quelle équation obtient-on en conjuguant membre à membre l'équation $2z+\overline{z}=4+3i$ ?`, type: "qcm", options: [r`$2\overline{z}+z=4+3i$`, r`$\overline{z}+2z=4+3i$`, r`$z+2\overline{z}=4-3i$`, r`$z+2\overline{z}=-4+3i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $2z-\overline{z}=4+9i$, puis donner la partie imaginaire de sa solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Unicité de la solution`, prompt: r`Vrai ou faux : l'équation $(1+i)z+(1-i)\overline{z}=4$ admet une unique solution dans $\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Somme des parties de la solution`, prompt: r`Soit $z=x+iy$ avec $x,y\in\mathbb{R}$ l'unique solution de $z+3\overline{z}=8-4i$. Déterminer $x+y$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Solution et équation conjuguée`, prompt: r`On considère l'équation $3z+2\overline{z}=10+i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z=2+i$ est la solution.`, r`L'équation conjuguée est $2z+3\overline{z}=10-i$.`, r`La partie imaginaire de la solution vaut $1$.`, r`La partie réelle de la solution vaut $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nombre de solutions d'une équation`, prompt: r`Combien de solutions dans $\mathbb{C}$ l'équation $(2+i)z+(2-i)\overline{z}=6$ admet-elle ?`, type: "qcm", options: [r`aucune`, r`exactement une`, r`exactement deux`, r`une infinité`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie imaginaire de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z+2i\overline{z}=7+5i$, puis donner la partie imaginaire de sa solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Équation sans solution`, prompt: r`Vrai ou faux : l'équation $(1+2i)z+(1-2i)\overline{z}=3i$ n'admet aucune solution dans $\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Somme des parties de la solution`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $(2+i)z+(1-i)\overline{z}=4+i$, puis donner la somme de la partie réelle et de la partie imaginaire de la solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Équation, conjuguée et solution`, prompt: r`On considère l'équation $2z+3\overline{z}=7+4i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La partie réelle de la solution est $\frac75$.`, r`La partie imaginaire de la solution est $-4$.`, r`L'équation conjuguée est $2\overline{z}+3z=7-4i$.`, r`La solution est $z=\frac75+4i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résolution d'une équation complète`, prompt: r`Quelle est la solution dans $\mathbb{C}$ de l'équation $(1+2i)z+(3-i)\overline{z}=5$ ?`, type: "qcm", options: [r`$2+i$`, r`$2-i$`, r`$1+2i$`, r`$-2+i$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Déterminer un paramètre réel`, prompt: r`Déterminer le réel $m$ tel que $z=2+i$ soit solution de l'équation $(1+im)z+\overline{z}=2+4i$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Degré de liberté d'une équation`, prompt: r`Vrai ou faux : l'équation $(1+i)z+(1-i)\overline{z}=2+2i$ admet une infinité de solutions dans $\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Système réel, conjuguée et solution`, prompt: r`On considère l'équation $(3+i)z-(1+2i)\overline{z}=1+2i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le système associé est $2x-3y=1$ et $-x+4y=2$.`, r`La solution est $z=2+i$.`, r`L'équation conjuguée est $(3-i)\overline{z}-(1-2i)z=1-2i$.`, r`La partie imaginaire de la solution vaut $-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Condition d'existence avec paramètre`, prompt: r`Déterminer le réel $m$ tel que l'équation $(1+2i)z+(2-i)\overline{z}=3+mi$ admette au moins une solution dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p6-s0": [
    { title: r`Discriminant d'un trinôme`, prompt: r`Pour l'équation $az^2+bz+c=0$ avec $a,b,c$ réels et $a\neq0$, le discriminant $\Delta$ vaut :`, type: "qcm", options: [r`$b^2+4ac$`, r`$b^2-4ac$`, r`$-b^2-4ac$`, r`$4ac-b^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul direct du discriminant`, prompt: r`Déterminer le discriminant $\Delta$ de l'équation $z^2-3z+2=0$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Cas du discriminant négatif`, prompt: r`Vrai ou faux : si le discriminant $\Delta$ de $az^2+bz+c=0$ est strictement négatif, alors l'équation n'admet aucune solution dans $\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Calcul direct du discriminant`, prompt: r`Déterminer le discriminant $\Delta$ de l'équation $2z^2+5z-3=0$.`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 1 },
    { title: r`Équation $z^2+4=0$`, prompt: r`On considère l'équation $z^2+4=0$ dans $\mathbb{C}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le discriminant vaut $-16$.`, r`Les solutions sont $2i$ et $-2i$.`, r`Les solutions sont des nombres complexes conjugués non réels.`, r`L'équation n'a aucune solution dans $\mathbb{C}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Résoudre une équation du second degré`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+2z+5=0$ ?`, type: "qcm", options: [r`$1\pm2i$`, r`$-1\pm4i$`, r`$-1\pm2i$`, r`$-2\pm4i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie réelle commune des solutions`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $2z^2+3z+4=0$, puis donner la partie réelle commune des deux solutions.`, type: "numeric", answer: { type: "numeric", value: -0.75 }, difficulty: 2 },
    { title: r`Solutions conjuguées`, prompt: r`Vrai ou faux : l'équation $z^2+4z+8=0$ admet deux solutions complexes conjuguées non réelles. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie imaginaire positive`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-6z+10=0$, puis donner la partie imaginaire de la solution dont la partie imaginaire est positive.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Discriminant et solutions d'un trinôme`, prompt: r`On considère l'équation $z^2-2z+3=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=-8$`, r`Les solutions sont $1-i\sqrt2$ et $1+i\sqrt2$.`, r`Les solutions sont conjuguées.`, r`Les solutions sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résoudre avec $\Delta<0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $3z^2+2z+1=0$ ?`, type: "qcm", options: [r`$\frac{-1\pm i\sqrt2}{3}$`, r`$\frac{1\pm i\sqrt2}{3}$`, r`$\frac{-1\pm 2i\sqrt2}{3}$`, r`$\frac{-2\pm i\sqrt2}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Module au carré des solutions`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $4z^2-4z+5=0$, puis déterminer le module au carré de l'une de ses solutions.`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 3 },
    { title: r`Cas du discriminant nul`, prompt: r`Vrai ou faux : si $\Delta=0$ pour l'équation $az^2+bz+c=0$ avec $a\neq0$, alors l'équation admet une solution réelle double égale à $-\frac{b}{2a}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Module au carré des solutions`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $2z^2+6z+5=0$, puis déterminer le module au carré de l'une de ses solutions.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 3 },
    { title: r`Solutions d'un trinôme à coefficients réels`, prompt: r`On considère l'équation $2z^2+2z+3=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=-20$`, r`Les solutions sont $\frac{-1+i\sqrt5}{2}$ et $\frac{-1-i\sqrt5}{2}$.`, r`La somme des parties réelles des deux solutions vaut $-1$.`, r`Les solutions sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paramètre et racine double`, prompt: r`Pour quelle valeur strictement positive de $m$ l'équation $z^2+mz+4=0$ admet-elle une solution réelle double ?`, type: "qcm", options: [r`$2$`, r`$8$`, r`$16$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Paramètre et racine double`, prompt: r`Déterminer le réel $m$ pour que l'équation $(m+1)z^2+2z+1=0$ admette une racine double.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Signe de $ac$ lorsque $\Delta<0$`, prompt: r`Vrai ou faux : si $a,b,c$ sont réels avec $a\neq0$ et si $\Delta=b^2-4ac<0$, alors $ac>0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Équation avec coefficient dominant négatif`, prompt: r`On considère l'équation $-3z^2+6z-7=0$ dans $\mathbb{C}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=-48$`, r`Les solutions sont $1+\frac{2i\sqrt3}{3}$ et $1-\frac{2i\sqrt3}{3}$.`, r`Les solutions sont conjuguées.`, r`La partie réelle de chaque solution vaut $-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des modules au carré`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-2z+10=0$, puis déterminer la somme des modules au carré des deux solutions.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p6-s1": [
    { title: r`Somme et produit des racines`, prompt: r`Soient $z_1$ et $z_2$ les racines complexes de $az^2+bz+c=0$ avec $a,b,c$ réels et $a\neq0$. Quelles sont les formules de la somme et du produit ?`, type: "qcm", options: [r`$z_1+z_2=-\frac{b}{a}$ et $z_1z_2=\frac{c}{a}$`, r`$z_1+z_2=\frac{b}{a}$ et $z_1z_2=\frac{c}{a}$`, r`$z_1+z_2=-\frac{b}{a}$ et $z_1z_2=-\frac{c}{a}$`, r`$z_1+z_2=-\frac{c}{a}$ et $z_1z_2=-\frac{b}{a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des racines`, prompt: r`Déterminer la somme des racines de l'équation $2z^2-5z+3=0$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 1 },
    { title: r`Produit des racines`, prompt: r`Vrai ou faux : si $z_1$ et $z_2$ sont les racines de $az^2+bz+c=0$ avec $a\neq0$, alors $z_1z_2=\frac{c}{a}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Produit des racines`, prompt: r`Déterminer le produit des racines de l'équation $z^2+4z-21=0$.`, type: "numeric", answer: { type: "numeric", value: -21 }, difficulty: 1 },
    { title: r`Somme, produit et factorisation`, prompt: r`On note $z_1$ et $z_2$ les racines de l'équation $2z^2+3z-5=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des racines vaut $-\frac32$.`, r`Le produit des racines vaut $-\frac52$.`, r`La factorisation est $2(z-z_1)(z-z_2)$.`, r`La somme des racines vaut $\frac32$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Retrouver deux nombres`, prompt: r`Deux nombres complexes $z_1$ et $z_2$ vérifient $z_1+z_2=3$ et $z_1z_2=2$. Quels sont ces nombres ?`, type: "qcm", options: [r`$\{0\,;\,3\}$`, r`$\{1\,;\,2\}$`, r`$\{-1\,;\,-2\}$`, r`$\{1\,;\,3\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Produit des racines`, prompt: r`Déterminer le produit des racines de l'équation $2z^2+5z+6=0$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Factorisation d'un trinôme`, prompt: r`Vrai ou faux : si $z_1$ et $z_2$ sont les racines de $az^2+bz+c=0$, alors pour tout $z\in\mathbb{C}$, $az^2+bz+c=a(z-z_1)(z-z_2)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Retrouver la seconde racine`, prompt: r`L'une des racines de l'équation $z^2-8z+15=0$ est $3$. Déterminer l'autre racine.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Racines d'un trinôme`, prompt: r`On note $z_1$ et $z_2$ les racines de l'équation $z^2-2z+5=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des racines vaut $2$.`, r`Le produit des racines vaut $5$.`, r`Les racines sont conjuguées.`, r`La somme des racines vaut $-2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Équation à partir des racines`, prompt: r`Quelle équation du second degré à coefficient dominant $1$ admet pour racines $2+i$ et $2-i$ ?`, type: "qcm", options: [r`$z^2+4z+5=0$`, r`$z^2-4z-5=0$`, r`$z^2-4z+5=0$`, r`$z^2+4z-5=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre et racine connue`, prompt: r`L'équation $z^2-6z+m=0$, où $m$ est réel, admet $3+2i$ pour racine. Déterminer $m$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Cas où le terme constant est nul`, prompt: r`Vrai ou faux : si $c=0$ dans l'équation $az^2+bz+c=0$ avec $a\neq0$, alors $0$ est racine de cette équation. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Déterminer le coefficient $b$`, prompt: r`L'équation $2z^2+bz-8=0$, où $b$ est réel, admet $2$ pour racine. Déterminer $b$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Racines d'un trinôme`, prompt: r`On note $z_1$ et $z_2$ les racines de l'équation $3z^2+6z+12=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des racines vaut $-2$.`, r`Le produit des racines vaut $4$.`, r`Les racines sont $-1-i\sqrt3$ et $-1+i\sqrt3$.`, r`Les racines sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paramètre et produit imposé`, prompt: r`Pour quelle valeur de $m$ le trinôme $2z^2+4z+m$ admet-il deux racines dont le produit vaut $3$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$12$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des carrés des racines`, prompt: r`Soient $z_1$ et $z_2$ les racines de l'équation $z^2-6z+10=0$. Déterminer $z_1^2+z_2^2$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Somme et produit donnés`, prompt: r`Vrai ou faux : s'il existe deux nombres complexes $z_1$ et $z_2$ tels que $z_1+z_2=4$ et $z_1z_2=5$, alors $z_1$ et $z_2$ sont réels. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Somme, produit et carrés`, prompt: r`On note $z_1$ et $z_2$ les racines de l'équation $z^2-4z+7=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z_1+z_2=4$`, r`$z_1z_2=7$`, r`$z_1^2+z_2^2=2$`, r`La factorisation est $z^2-4z+7=(z-2-\sqrt3)(z-2+\sqrt3)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit de racines translatées`, prompt: r`Soient $z_1$ et $z_2$ les racines de l'équation $2z^2-6z+3=0$. Déterminer $(z_1+1)(z_2+1)$.`, type: "numeric", answer: { type: "numeric", value: 5.5 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p6-s2": [
    { title: r`Résoudre $z^2+1=0$ dans $\mathbb{C}$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+1=0$ ?`, type: "qcm", options: [r`$1$ et $-1$`, r`$i$ et $-i$`, r`aucune solution`, r`$0$ uniquement`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^2+1=0$`, prompt: r`Combien de solutions l'équation $z^2+1=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Comparaison dans $\mathbb{C}$`, prompt: r`Vrai ou faux : on peut affirmer que $z^2+1>0$ pour tout $z\in\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Résoudre $z^2+9=0$`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2+9=0$, puis donner la partie imaginaire de la solution dont la partie imaginaire est positive.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Solutions et comparaison`, prompt: r`À propos de l'équation $z^2+1=0$ et de l'écriture $z^2+1>0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans $\mathbb{C}$, l'équation $z^2+1=0$ admet deux solutions.`, r`Les solutions de $z^2+1=0$ sont $i$ et $-i$.`, r`L'écriture $z^2+1>0$ n'a pas de sens pour $z\in\mathbb{C}$ non réel.`, r`Pour tout $z\in\mathbb{C}$, on peut comparer $z^2+1$ à $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Équation à coefficients complexes`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-4iz-4=0$ ?`, type: "qcm", options: [r`$-2i$ (racine double)`, r`$2i$ et $-2i$`, r`$2i$ (racine double)`, r`aucune solution`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Trouver le terme constant`, prompt: r`Déterminer le réel $c$ tel que l'équation $z^2-4iz+c=0$ admette $2i$ pour racine double.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Racines conjuguées à coefficients réels`, prompt: r`Vrai ou faux : si $a,b,c$ sont réels avec $a\neq0$, les racines non réelles de $az^2+bz+c=0$ sont conjuguées l'une de l'autre. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Racines distinctes ou racine double`, prompt: r`Combien de racines distinctes l'équation $z^2+2iz-1=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Racines non conjuguées`, prompt: r`On considère l'équation $z^2+4iz-5=0$ dans $\mathbb{C}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions sont $1-2i$ et $-1-2i$.`, r`Les solutions ne sont pas conjuguées.`, r`Le discriminant vaut $4$.`, r`Les solutions sont conjuguées.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Repérer une racine double non réelle`, prompt: r`Parmi les équations suivantes, laquelle admet une racine double non réelle dont le conjugué n'est pas racine ?`, type: "qcm", options: [r`$z^2+4iz-4=0$`, r`$z^2+1=0$`, r`$z^2-4z+5=0$`, r`$z^2+9=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Produit des parties imaginaires`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-2z+2=0$, puis déterminer le produit des parties imaginaires des deux solutions.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Conjugaison et coefficients complexes`, prompt: r`Vrai ou faux : lorsque $a,b,c$ sont des nombres complexes non nécessairement réels, les racines non réelles de $az^2+bz+c=0$ sont toujours conjuguées l'une de l'autre. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Trouver le terme constant`, prompt: r`Déterminer le réel $c$ tel que l'équation $z^2-6iz+c=0$ admette une racine double.`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 3 },
    { title: r`Racines d'un trinôme à coefficients réels`, prompt: r`On considère l'équation $z^2+2z+2=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le discriminant vaut $-4$.`, r`Les solutions sont $-1-i$ et $-1+i$.`, r`Les solutions sont conjuguées.`, r`Les solutions sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Statut de l'inégalité dans $\mathbb{C}$`, prompt: r`Que penser de l'affirmation « pour tout $z\in\mathbb{C}$, $z^2+1>0$ » ?`, type: "qcm", options: [r`elle est vraie car $z^2\ge0$ pour tout $z\in\mathbb{C}$`, r`elle est vraie car $z^2+1$ est réel pour tout $z\in\mathbb{C}$`, r`elle est fausse uniquement parce que $i$ annule $z^2+1$`, r`elle est fausse car la relation $>$ n'est pas définie sur $\mathbb{C}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des modules au carré`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-3z+3+i=0$, puis déterminer la somme des modules au carré des deux solutions.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Racine double et conjugué`, prompt: r`Vrai ou faux : l'équation $z^2+2iz-1=0$ admet pour racine double $-i$, tandis que son conjugué $i$ n'est pas racine. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Synthèse sur les racines conjuguées`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si les coefficients de $az^2+bz+c=0$ sont réels, ses racines non réelles sont conjuguées.`, r`Avec des coefficients complexes, deux racines non réelles peuvent ne pas être conjuguées.`, r`L'équation $z^2+2iz-1=0$ a pour racine double $-i$.`, r`L'équation $z^2+2iz-1=0$ a pour racines $-i$ et $i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des carrés des modules`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-(3+i)z+2+2i=0$, puis déterminer la somme des carrés des modules des deux solutions.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p7-s0": [
    { title: r`Définition d'une racine carrée`, prompt: r`Soit $\alpha\in\mathbb{C}$. Qu'appelle-t-on racine carrée de $\alpha$ ?`, type: "qcm", options: [r`tout nombre complexe $z$ tel que $z^2=\alpha$`, r`tout nombre complexe $z$ tel que $z=\alpha^2$`, r`tout nombre complexe $z$ tel que $\lvert z\rvert=\alpha$`, r`tout nombre complexe $z$ tel que $z+\alpha=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie réelle d'un carré`, prompt: r`On pose $z=1+2i$. Quelle est la partie réelle de $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Vérifier une racine carrée`, prompt: r`Le nombre $z=1+i$ est-il une racine carrée de $2i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Partie imaginaire d'un carré`, prompt: r`On pose $z=-1+2i$. Quelle est la partie imaginaire de $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Reconnaître une racine carrée`, prompt: r`Lequel de ces nombres complexes est une racine carrée de $-3+4i$ ?`, type: "qcm", options: [r`$-1+2i$`, r`$1+2i$`, r`$2+i$`, r`$2-i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Retrouver $\alpha$ à partir d'une racine`, prompt: r`Le nombre $z=3-i$ est une racine carrée d'un nombre complexe $\alpha$. Quelle est la partie imaginaire de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Calculer un carré`, prompt: r`Que vaut $(2+i)^2$ ?`, type: "qcm", options: [r`$5+4i$`, r`$3-4i$`, r`$3+4i$`, r`$5-4i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racine carrée et opposé`, prompt: r`Si $z$ est une racine carrée de $\alpha$, alors $-z$ est aussi une racine carrée de $\alpha$. Vrai ou faux ? Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie réelle de $\alpha$`, prompt: r`Le nombre $z=2+2i$ est une racine carrée de $\alpha$. Quelle est la partie réelle de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Carré d'un complexe avec racine`, prompt: r`On pose $z=1+i\sqrt3$. Quelle est la partie réelle de $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Racine carrée opposée`, prompt: r`Le nombre $z=1+2i$ est une racine carrée de $\alpha$. Quelle est la partie imaginaire de l'autre racine carrée de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Identifier une racine carrée`, prompt: r`Lequel de ces nombres complexes est une racine carrée de $-5-12i$ ?`, type: "qcm", options: [r`$2+3i$`, r`$-2-3i$`, r`$3-2i$`, r`$2-3i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle de $\alpha$`, prompt: r`Le nombre $z=2-3i$ est une racine carrée de $\alpha$. Quelle est la partie réelle de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Nombre de racines carrées`, prompt: r`L'équation $z^2=\alpha$ peut-elle admettre plus de deux solutions dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Propriétés de la définition`, prompt: r`Lesquelles de ces affirmations sur les racines carrées sont vraies ?`, type: "multi", options: [r`$z$ est une racine carrée de $\alpha$ si et seulement si $z^2=\alpha$.`, r`Si $z$ est une racine carrée de $\alpha$, alors $-z$ en est aussi une.`, r`L'équation $z^2=0$ admet $z=0$ pour unique solution.`, r`Si $z$ est une racine carrée de $\alpha$, alors $\lvert z\rvert^2=\alpha$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Carré d'un quotient`, prompt: r`On pose $z=\dfrac{3+4i}{5}$. Quelle est la partie imaginaire de $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 4 },
    { title: r`Racine carrée de $7-24i$`, prompt: r`Lequel de ces nombres complexes est une racine carrée de $7-24i$ ?`, type: "qcm", options: [r`$4+3i$`, r`$3-4i$`, r`$-4-3i$`, r`$4-3i$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Simplifier un carré`, prompt: r`On pose $z=\dfrac{(1+i)^2}{2}$. Quelle est la partie imaginaire de $z$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Vérifier une racine carrée`, prompt: r`Le nombre $z=2+3i$ est-il une racine carrée de $-5+12i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Égalité des carrés`, prompt: r`Lesquelles de ces affirmations sur les racines carrées sont vraies ?`, type: "multi", options: [r`Si $z$ et $z'$ vérifient $z^2=z'^2$, alors $z=z'$ ou $z=-z'$.`, r`Pour $\alpha=0$, l'équation $z^2=\alpha$ admet une seule solution.`, r`Un nombre complexe $\alpha$ peut posséder trois racines carrées distinctes.`, r`Si $z$ est une racine carrée de $\alpha$, alors $(-z)^2=\alpha$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p7-s1": [
    { title: r`Cas $\alpha=0$`, prompt: r`Si $\alpha=0$, l'équation $z^2=\alpha$ admet :`, type: "qcm", options: [r`une unique solution $z=0$`, r`deux solutions opposées`, r`aucune solution`, r`une infinité de solutions`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire de l'unique solution`, prompt: r`L'équation $z^2=0$ admet une unique solution. Quelle est sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Deux solutions pour $z^2=5$`, prompt: r`L'équation $z^2=5$ admet-elle exactement deux solutions distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre de racines carrées de $4+3i$`, prompt: r`Combien de racines carrées distinctes le nombre complexe $4+3i$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Solutions à partir d'une racine connue`, prompt: r`On suppose $\alpha\neq0$ et $z_0$ racine carrée de $\alpha$. Les solutions de $z^2=\alpha$ sont :`, type: "qcm", options: [r`$z_0$ seulement`, r`$z_0$ et $-z_0$`, r`$z_0$ et $z_0^2$`, r`$-z_0$ seulement`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^2=-7$`, prompt: r`Combien de solutions distinctes l'équation $z^2=-7$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équation $(z-1)^2=0$`, prompt: r`Combien de solutions l'équation $(z-1)^2=0$ admet-elle dans $\mathbb{C}$ ?`, type: "qcm", options: [r`aucune solution`, r`deux solutions distinctes $1$ et $-1$`, r`une seule solution $z=1$`, r`une infinité de solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racine carrée opposée`, prompt: r`Le nombre $1+2i$ est une racine carrée de $\alpha=-3+4i$. Quelle est la partie réelle de l'autre racine carrée de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Même carré non nul`, prompt: r`Soient $z$ et $z'$ deux nombres complexes distincts. Peuvent-ils avoir le même carré non nul ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Racines carrées de $0$`, prompt: r`Combien de racines carrées distinctes le nombre complexe $0$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Somme des racines carrées`, prompt: r`Le nombre $2-i$ est une racine carrée de $3-4i$. Quelle est la somme des deux racines carrées de $3-4i$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Lien entre les deux solutions`, prompt: r`Pour $\alpha\neq0$, les deux solutions de $z^2=\alpha$ sont :`, type: "qcm", options: [r`inverses l'une de l'autre`, r`égales`, r`conjuguées l'une de l'autre`, r`opposées l'une de l'autre`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Produit des racines carrées`, prompt: r`Le nombre $3i$ est une racine carrée de $\alpha=-9$. Quel est le produit des deux racines carrées de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Solutions distinctes de $z^2=0$`, prompt: r`L'équation $z^2=0$ admet-elle deux solutions distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Nombre de solutions de $z^2=2i$`, prompt: r`Combien de solutions distinctes l'équation $z^2=2i$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équation factorisée`, prompt: r`Soit $\alpha\neq0$ et $z_0$ une racine carrée de $\alpha$. L'équation $z^2=\alpha$ équivaut à :`, type: "qcm", options: [r`$z=z_0$`, r`$z=-z_0$`, r`$(z-z_0)(z+z_0)=0$`, r`$z^2+z_0^2=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Partie imaginaire de la racine opposée`, prompt: r`Le nombre $-1+3i$ est une racine carrée de $\alpha=-8-6i$. Quelle est la partie imaginaire de l'autre racine carrée de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Équation $(z+2i)^2=0$`, prompt: r`Combien de solutions distinctes l'équation $(z+2i)^2=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Théorème du nombre de racines`, prompt: r`Lesquelles de ces affirmations sur l'équation $z^2=\alpha$ sont vraies ?`, type: "multi", options: [r`Si $\alpha=0$, l'équation $z^2=\alpha$ admet une unique solution.`, r`Si $\alpha\neq0$, l'équation $z^2=\alpha$ admet exactement deux solutions distinctes.`, r`Pour $\alpha\neq0$, les deux solutions de $z^2=\alpha$ sont opposées.`, r`Pour tout $\alpha\in\mathbb{C}$, l'équation $z^2=\alpha$ admet exactement deux solutions distinctes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Justification de l'opposition`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $z_0$ est une racine carrée de $\alpha$, alors $-z_0$ en est aussi une.`, r`Si $z_0\neq0$, alors $z_0$ et $-z_0$ sont deux nombres distincts.`, r`On a l'identité $z^2-z_0^2=(z-z_0)(z+z_0)$.`, r`L'équation $z^2=0$ admet deux solutions opposées et distinctes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p7-s2": [
    { title: r`Développement de $z^2$`, prompt: r`Pour $z=x+iy$ avec $x,y\in\mathbb{R}$, à quoi est égal $z^2$ ?`, type: "qcm", options: [r`$(x^2-y^2)+2ixy$`, r`$(x^2+y^2)+2ixy$`, r`$(x^2-y^2)+ixy$`, r`$(x+y)^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module de $7+24i$`, prompt: r`On cherche $z=x+iy$ tel que $z^2=7+24i$. Que vaut $x^2+y^2=|\alpha|$ pour $\alpha=7+24i$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Formule de $x^2$`, prompt: r`Pour $\alpha=7+24i$, a-t-on $x^2=\dfrac{|\alpha|+a}{2}$ avec $a=7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calcul de $x^2$ pour $3+4i$`, prompt: r`Pour $\alpha=3+4i$, que vaut $x^2=\dfrac{|\alpha|+a}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Système vérifié par $z$`, prompt: r`Pour $\alpha=a+ib$ et $z=x+iy$ tel que $z^2=\alpha$, quel système vérifient $x$ et $y$ ?`, type: "qcm", options: [r`$x^2+y^2=a$ et $2xy=b$`, r`$x^2-y^2=a$ et $2xy=b$`, r`$x^2-y^2=a$ et $xy=b$`, r`$x^2+y^2=a$ et $xy=b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul de $y^2$ pour $-5+12i$`, prompt: r`Pour $\alpha=-5+12i$, que vaut $y^2=\dfrac{|\alpha|-a}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Racines carrées de $3+4i$`, prompt: r`Quelles sont les racines carrées de $3+4i$ ?`, type: "qcm", options: [r`$2-i$ et $-2+i$`, r`$1+2i$ et $-1-2i$`, r`$2+i$ et $-2-i$`, r`$4+i$ et $-4-i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racine carrée de $-2i$`, prompt: r`Les racines carrées de $\alpha=-2i$ sont de la forme $\pm(x+iy)$ avec $x>0$. Que vaut $x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Signes pour $1-i\sqrt3$`, prompt: r`Pour $\alpha=1-i\sqrt3$, les parties réelles et imaginaires d'une racine carrée ont-elles le même signe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Calcul de $x^2$ pour $1-i\sqrt3$`, prompt: r`Pour $\alpha=1-i\sqrt3$, que vaut $x^2=\dfrac{|\alpha|+a}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Partie imaginaire de la racine de $-5+12i$`, prompt: r`On choisit la racine carrée de $-5+12i$ dont la partie réelle est positive. Que vaut sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Signe des coordonnées quand $b>0$`, prompt: r`Pour $\alpha=a+ib$ avec $b>0$ et $z=x+iy$ racine carrée de $\alpha$, que peut-on dire de $x$ et $y$ ?`, type: "qcm", options: [r`$x>0$ et $y<0$`, r`$x$ et $y$ sont de signes opposés`, r`$x<0$ et $y>0$`, r`$x$ et $y$ ont le même signe`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie imaginaire de la racine de $7-24i$`, prompt: r`On choisit la racine carrée de $7-24i$ dont la partie réelle est positive. Que vaut sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Vérifier une racine carrée`, prompt: r`Le nombre $2+3i$ est-il une racine carrée de $-5+12i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Calcul de $y^2$ pour $1-i\sqrt3$`, prompt: r`Pour $\alpha=1-i\sqrt3$, que vaut $y^2=\dfrac{|\alpha|-a}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Couple $(x;y)$ pour $3+4i$`, prompt: r`Parmi ces couples $(x;y)$, lequel correspond à une racine carrée de $3+4i$ ?`, type: "qcm", options: [r`$(-2;1)$`, r`$(2;-1)$`, r`$(1;2)$`, r`$(2;1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Partie imaginaire de la racine de $8-6i$`, prompt: r`On choisit la racine carrée de $8-6i$ dont la partie réelle est positive. Que vaut sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Partie imaginaire de la racine de $-7+24i$`, prompt: r`On choisit la racine carrée de $-7+24i$ dont la partie réelle est positive. Que vaut sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Formules de la méthode algébrique`, prompt: r`Lesquelles de ces affirmations sur la méthode algébrique sont vraies ?`, type: "multi", options: [r`Si $z=x+iy$, alors $z^2=(x^2-y^2)+2ixy$.`, r`Pour $z^2=\alpha$, on a $x^2+y^2=|\alpha|$.`, r`Si $b<0$, alors $x$ et $y$ ont le même signe.`, r`On a $x^2=\dfrac{|\alpha|+a}{2}$ et $y^2=\dfrac{|\alpha|-a}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Cas particuliers et signes`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $b<0$, alors $x$ et $y$ sont de signes opposés.`, r`Si $b=0$ et $a>0$, les racines carrées de $a$ sont $\pm\sqrt a$.`, r`Si $b=0$ et $a<0$, les racines carrées de $a$ sont $\pm i\sqrt{-a}$.`, r`Pour tout $\alpha\neq0$, on a $x^2>0$ et $y^2>0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p7-s3": [
    { title: r`Racines carrées de $4$`, prompt: r`Quelles sont les racines carrées du réel $4$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$2$ et $-2$`, r`$2$ seulement`, r`$2i$ et $-2i$`, r`$4$ et $-4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire de la racine de $9$`, prompt: r`Quelle est la partie imaginaire de la racine carrée positive du réel $9$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Vérifier une racine carrée`, prompt: r`Le nombre $3i$ est-il une racine carrée de $-9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre de racines carrées de $16$`, prompt: r`Combien de racines carrées distinctes le réel $16$ possède-t-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Racines carrées de $-9$`, prompt: r`Quelles sont les racines carrées du réel $-9$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$3$ et $-3$`, r`$3i$ et $-3i$`, r`$9i$ et $-9i$`, r`$i\sqrt3$ et $-i\sqrt3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Racine carrée de $-16$`, prompt: r`Quelle est la partie imaginaire de la racine carrée de $-16$ dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Solutions de $z^2=-7$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2=-7$ ?`, type: "qcm", options: [r`$\sqrt7$ et $-\sqrt7$`, r`$7i$ et $-7i$`, r`$i\sqrt7$ et $-i\sqrt7$`, r`$\sqrt{-7}$ seulement`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racines carrées de $0$`, prompt: r`Combien de racines carrées distinctes le réel $0$ possède-t-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Racines carrées de $-5$`, prompt: r`Les racines carrées du réel $-5$ sont-elles des nombres réels ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Partie réelle des racines de $-25$`, prompt: r`Quelle est la partie réelle des racines carrées du réel $-25$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Racine carrée de $-49$`, prompt: r`Quelle est la partie imaginaire de la racine carrée de $-49$ dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Cas d'un réel positif`, prompt: r`Pour $\alpha>0$, quelles sont les racines carrées de $\alpha$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$i\sqrt\alpha$ et $-i\sqrt\alpha$`, r`$\alpha$ et $-\alpha$`, r`$\alpha^2$ et $-\alpha^2$`, r`$\sqrt\alpha$ et $-\sqrt\alpha$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Carré d'un imaginaire pur`, prompt: r`On pose $z=i\sqrt{11}$. Que vaut $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: -11 }, difficulty: 3 },
    { title: r`Solutions réelles de $z^2=-1$`, prompt: r`L'équation $z^2=-1$ admet-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Racine carrée de $-36$`, prompt: r`Quelle est la partie réelle de la racine carrée de $-36$ dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Cas d'un réel négatif`, prompt: r`Pour $\alpha<0$, quelles sont les racines carrées de $\alpha$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$i\sqrt{-\alpha}$ et $-i\sqrt{-\alpha}$`, r`$\sqrt{-\alpha}$ et $-\sqrt{-\alpha}$`, r`$i\sqrt{\alpha}$ et $-i\sqrt{\alpha}$`, r`$\alpha$ et $-\alpha$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Racine carrée de $-100$`, prompt: r`Quelle est la partie imaginaire de la racine carrée de $-100$ dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Carré de $\sqrt5$`, prompt: r`On pose $z=\sqrt5$. Que vaut $z^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Racines carrées des réels`, prompt: r`Lesquelles de ces affirmations sur les racines carrées des réels sont vraies ?`, type: "multi", options: [r`Pour $\alpha>0$, les racines carrées de $\alpha$ sont $\pm\sqrt\alpha$.`, r`Pour $\alpha<0$, les racines carrées de $\alpha$ sont $\pm i\sqrt{-\alpha}$.`, r`Le nombre $0$ possède une seule racine carrée, $0$.`, r`Tout réel négatif possède deux racines carrées réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Réels et racines carrées`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$-4$ n'admet aucune racine carrée réelle.`, r`Le nombre $9$ possède une seule racine carrée dans $\mathbb{C}$.`, r`Les racines carrées de $-9$ sont $3i$ et $-3i$.`, r`Pour $\alpha<0$, on a $(i\sqrt{-\alpha})^2=\alpha$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p8-s0": [
    { title: r`Formule du discriminant`, prompt: r`Pour $a\neq0$ et $a,b,c\in\mathbb{C}$, le discriminant de l'équation $az^2+bz+c=0$ est :`, type: "qcm", options: [r`$\Delta=b^2-4ac$`, r`$\Delta=b^2+4ac$`, r`$\Delta=-b^2-4ac$`, r`$\Delta=4ac-b^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Discriminant de $z^2-2z+2=0$`, prompt: r`Quel est le discriminant de l'équation $z^2-2z+2=0$ dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Deux solutions si $\Delta\neq0$`, prompt: r`Si $\Delta\neq0$, l'équation $az^2+bz+c=0$ ($a\neq0$) admet-elle exactement deux solutions distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Résolution de $z^2-2z+2=0$`, prompt: r`L'équation $z^2-2z+2=0$ admet deux solutions dans $\mathbb{C}$. Quelle est la partie imaginaire de celle dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Cas $\Delta=0$`, prompt: r`Si $\Delta=0$, l'équation $az^2+bz+c=0$ ($a\neq0$) admet :`, type: "qcm", options: [r`aucune solution`, r`une solution double $z_0=-\dfrac{b}{2a}$`, r`deux solutions distinctes`, r`une solution double $z_0=\dfrac{b}{2a}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Discriminant de $z^2+z+1=0$`, prompt: r`Quel est le discriminant de l'équation $z^2+z+1=0$ dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Solutions de $z^2+z+1=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+z+1=0$ ?`, type: "qcm", options: [r`$\dfrac{1\pm i\sqrt3}{2}$`, r`$\dfrac{-1\pm\sqrt3}{2}$`, r`$\dfrac{-1\pm i\sqrt3}{2}$`, r`$\dfrac{1\pm i}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résolution de $z^2+2z+5=0$`, prompt: r`L'équation $z^2+2z+5=0$ admet deux solutions dans $\mathbb{C}$. Quelle est la partie imaginaire de celle dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Discriminant non réel`, prompt: r`Le discriminant $\Delta$ d'une équation du second degré à coefficients complexes peut-il être un nombre complexe non réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Partie réelle d'une solution`, prompt: r`L'équation $z^2+z+1=0$ a deux solutions conjuguées dans $\mathbb{C}$. Quelle est la partie réelle de celle dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Résolution de $z^2-4z+5=0$`, prompt: r`L'équation $z^2-4z+5=0$ admet deux solutions dans $\mathbb{C}$. Quelle est la partie imaginaire de celle dont la partie imaginaire est positive ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Solutions de $z^2-2z+4=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-2z+4=0$ ?`, type: "qcm", options: [r`$1\pm2i$`, r`$-1\pm i\sqrt3$`, r`$2\pm i\sqrt3$`, r`$1\pm i\sqrt3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Équation à coefficient complexe`, prompt: r`L'équation $z^2-(1+i)z+i=0$ admet une unique solution non réelle. Quelle est sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Solutions distinctes pour $z^2-2iz-1=0$`, prompt: r`L'équation $z^2-2iz-1=0$ admet-elle deux solutions distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Solution double de $z^2-2iz-1=0$`, prompt: r`Quelle est la partie imaginaire de l'unique solution de l'équation $z^2-2iz-1=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Formules des solutions`, prompt: r`Soit $\Delta=b^2-4ac$ et $\delta$ une racine carrée de $\Delta$. Les solutions de $az^2+bz+c=0$ ($a\neq0$) sont :`, type: "qcm", options: [r`$\dfrac{-b\pm\delta}{2a}$`, r`$\dfrac{b\pm\delta}{2a}$`, r`$\dfrac{-b\pm\delta}{2}$`, r`$\dfrac{-b\pm\delta}{a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Équation $z^2-(2+2i)z+4i=0$`, prompt: r`L'équation $z^2-(2+2i)z+4i=0$ admet une solution non réelle. Quelle est sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Équation $z^2-(2+i)z+(1+i)=0$`, prompt: r`L'équation $z^2-(2+i)z+(1+i)=0$ admet une solution non réelle. Quelle est sa partie imaginaire ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Théorème de résolution`, prompt: r`Lesquelles de ces affirmations sur la résolution dans $\mathbb{C}$ sont vraies ?`, type: "multi", options: [r`Dans $\mathbb{C}$, le discriminant $\Delta=b^2-4ac$ peut être négatif ou non réel.`, r`Si $\Delta=0$, l'équation $az^2+bz+c=0$ admet une solution double $z_0=-\dfrac{b}{2a}$.`, r`Si $\Delta\neq0$, les solutions $\dfrac{-b\pm\delta}{2a}$ sont confondues.`, r`Si $\delta$ est une racine carrée de $\Delta$, alors $-\delta$ en est aussi une.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Exemple $z^2-2z+2=0$`, prompt: r`Lesquelles de ces affirmations concernant l'équation $z^2-2z+2=0$ sont vraies ?`, type: "multi", options: [r`Son discriminant vaut $\Delta=-4$.`, r`Elle n'admet aucune solution dans $\mathbb{C}$.`, r`Ses solutions dans $\mathbb{C}$ sont $1+i$ et $1-i$.`, r`La somme de ses solutions vaut $2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p8-s1": [
    { title: r`Somme et produit des solutions`, prompt: r`Si $z_1$ et $z_2$ sont les solutions de $az^2+bz+c=0$ ($a\neq0$), alors :`, type: "qcm", options: [r`$z_1+z_2=-\dfrac ba$ et $z_1z_2=\dfrac ca$`, r`$z_1+z_2=\dfrac ba$ et $z_1z_2=-\dfrac ca$`, r`$z_1+z_2=-\dfrac ca$ et $z_1z_2=\dfrac ba$`, r`$z_1+z_2=-\dfrac ba$ et $z_1z_2=-\dfrac ca$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des solutions de $z^2-5z+6=0$`, prompt: r`L'équation $z^2-5z+6=0$ a pour solutions $2$ et $3$. Que vaut la somme de ces solutions ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Vérifier une solution`, prompt: r`Le nombre $2$ est-il solution de l'équation $z^2-(3+i)z+(2+2i)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Produit des solutions de $z^2-4z+3=0$`, prompt: r`Quel est le produit des solutions de l'équation $z^2-4z+3=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Forme factorisée`, prompt: r`Si $z_1$ et $z_2$ sont les racines de $az^2+bz+c$ ($a\neq0$), alors $az^2+bz+c$ est égal à :`, type: "qcm", options: [r`$a(z+z_1)(z+z_2)$`, r`$a(z-z_1)(z-z_2)$`, r`$(z-z_1)(z-z_2)$`, r`$a(z-z_1)+a(z-z_2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Autre solution de $z^2-(3+i)z+(2+2i)=0$`, prompt: r`L'équation $z^2-(3+i)z+(2+2i)=0$ admet $z_1=2$ pour solution. Quelle est la partie imaginaire de l'autre solution $z_2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Factorisation de $z^2-5z+6$`, prompt: r`Les solutions de $z^2-5z+6=0$ sont $2$ et $3$. Quelle est la forme factorisée de $z^2-5z+6$ ?`, type: "qcm", options: [r`$(z+2)(z+3)$`, r`$(z-2)(z+3)$`, r`$(z-2)(z-3)$`, r`$(z+2)(z-3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Solution double de $z^2-2(1+i)z+2i=0$`, prompt: r`L'équation $z^2-2(1+i)z+2i=0$ a un discriminant nul. Quelle est la partie imaginaire de sa solution double ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Factorisation par un carré`, prompt: r`Le nombre $i$ est solution double de $z^2-2iz-1=0$. A-t-on $z^2-2iz-1=(z-i)^2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Produit des solutions de $z^2-(3+i)z+(2+2i)=0$`, prompt: r`Quelle est la partie imaginaire du produit des solutions de l'équation $z^2-(3+i)z+(2+2i)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Somme des solutions de $2z^2-6z+4=0$`, prompt: r`Quelle est la somme des solutions de l'équation $2z^2-6z+4=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Factorisation de $2z^2-6z+4$`, prompt: r`Les solutions de $2z^2-6z+4=0$ sont $1$ et $2$. Quelle est la forme factorisée de $2z^2-6z+4$ ?`, type: "qcm", options: [r`$(z-1)(z-2)$`, r`$2(z+1)(z+2)$`, r`$2(z-1)(z+2)$`, r`$2(z-1)(z-2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle du produit`, prompt: r`Quelle est la partie réelle du produit des solutions de l'équation $z^2-2(1+i)z+2i=0$, comptées avec multiplicité ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Produit des solutions de $z^2-5z+6=0$`, prompt: r`Le produit des solutions de l'équation $z^2-5z+6=0$ vaut-il $6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Autre solution de $z^2-(4-i)z+(3-i)=0$`, prompt: r`L'équation $z^2-(4-i)z+(3-i)=0$ admet $z_1=1$ pour solution. Quelle est la partie imaginaire de l'autre solution $z_2$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Factorisation de $z^2-(3+i)z+(2+2i)$`, prompt: r`Quelle est la forme factorisée de $z^2-(3+i)z+(2+2i)$ ?`, type: "qcm", options: [r`$(z-2)(z-1-i)$`, r`$(z+2)(z+1+i)$`, r`$(z-2)(z-1+i)$`, r`$(z-2)(z+1-i)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Partie imaginaire de la somme`, prompt: r`Quelle est la partie imaginaire de la somme des solutions de l'équation $3z^2-3(2+i)z+3(1+i)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Produit de solutions conjuguées`, prompt: r`L'équation $z^2-2z+5=0$ a pour solutions $1+2i$ et $1-2i$. Que vaut leur produit ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Relations entre racines et coefficients`, prompt: r`Lesquelles de ces affirmations sur les racines de $az^2+bz+c=0$ ($a\neq0$) sont vraies ?`, type: "multi", options: [r`On a $z_1+z_2=-\dfrac ba$.`, r`On a $z_1z_2=\dfrac ca$.`, r`On a $az^2+bz+c=a(z-z_1)(z-z_2)$.`, r`On a toujours $z_1z_2=-\dfrac ca$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Exemple $z^2-(3+i)z+(2+2i)=0$`, prompt: r`Lesquelles de ces affirmations concernant $z^2-(3+i)z+(2+2i)=0$ sont vraies ?`, type: "multi", options: [r`Ses solutions sont $2$ et $1+i$.`, r`La somme de ses solutions vaut $3+i$ et leur produit vaut $2+2i$.`, r`On a $z^2-(3+i)z+(2+2i)=(z-2)(z-1+i)$.`, r`On a $z^2-(3+i)z+(2+2i)=(z-2)(z-1-i)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p8-s2": [
    { title: r`Solutions de $z^4=1$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^4=1$ ?`, type: "qcm", options: [r`$1$, $-1$, $i$ et $-i$`, r`$1$ et $i$`, r`$1$ et $-1$`, r`$1$, $-1$ et $i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^4=1$`, prompt: r`Combien de solutions distinctes l'équation $z^4=1$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Vérifier $i$ solution`, prompt: r`Le nombre $i$ est-il solution de l'équation $z^4=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^3=8$`, prompt: r`Combien de solutions distinctes l'équation $z^3=8$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Factorisation de $z^4-1$`, prompt: r`Comment factorise-t-on le polynôme $z^4-1$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$(z^2-1)(z^2-1)$`, r`$(z^2-1)(z^2+1)$`, r`$(z^2+1)^2$`, r`$(z-1)^4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^4+z^2+1=0$`, prompt: r`Combien de solutions distinctes l'équation $z^4+z^2+1=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Factorisation de $z^4+z^2+1$`, prompt: r`Comment factorise-t-on $z^4+z^2+1$ dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$(z^2+z+1)^2$`, r`$(z^2+1)(z^2+1)$`, r`$(z^2+z+1)(z^2-z+1)$`, r`$(z^2+1)(z^2-1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Plus grande solution de $z^4-5z^2+4=0$`, prompt: r`Quelle est la plus grande solution réelle de l'équation $z^4-5z^2+4=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Vérifier $j^2+j+1=0$`, prompt: r`Le nombre $j=\dfrac{-1+i\sqrt3}{2}$ vérifie-t-il $j^2+j+1=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Solutions réelles de $z^4+2z^2+1=0$`, prompt: r`Combien de solutions réelles l'équation $z^4+2z^2+1=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Solutions réelles de $z^4-5z^2+4=0$`, prompt: r`Combien de solutions réelles distinctes l'équation $z^4-5z^2+4=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Solutions de $z^4=16$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^4=16$ ?`, type: "qcm", options: [r`$2$ et $-2$`, r`$2$, $-2$ et $2i$`, r`$4$, $-4$, $4i$ et $-4i$`, r`$2$, $-2$, $2i$ et $-2i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle d'une solution de $z^3=8$`, prompt: r`L'équation $z^3=8$ admet une solution non réelle dont la partie imaginaire est positive. Quelle est sa partie réelle ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Solutions réelles de $z^4+z^2+1=0$`, prompt: r`L'équation $z^4+z^2+1=0$ admet-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Solutions distinctes de $z^4-2z^2+1=0$`, prompt: r`Combien de solutions distinctes l'équation $z^4-2z^2+1=0$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Solutions de $z^3+1=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^3+1=0$ ?`, type: "qcm", options: [r`$1$, $\dfrac{-1+i\sqrt3}{2}$ et $\dfrac{-1-i\sqrt3}{2}$`, r`$-1$, $\dfrac{-1+i\sqrt3}{2}$ et $\dfrac{-1-i\sqrt3}{2}$`, r`$-1$, $1$ et $0$`, r`$-1$, $\dfrac{1+i\sqrt3}{2}$ et $\dfrac{1-i\sqrt3}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des solutions de $z^6=1$`, prompt: r`L'équation $z^6=1$ admet six solutions dans $\mathbb{C}$. Quelle est la somme de ces six solutions ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Somme des solutions de $z^4+z^2+1=0$`, prompt: r`Quelle est la somme des quatre solutions de l'équation $z^4+z^2+1=0$ dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Équations de degré supérieur`, prompt: r`Lesquelles de ces affirmations sur les équations de degré supérieur sont vraies ?`, type: "multi", options: [r`On a $z^4-1=(z-1)(z+1)(z-i)(z+i)$.`, r`Les solutions de $z^4=1$ sont $1$, $-1$, $i$ et $-i$.`, r`On a $z^4+z^2+1=(z^2+z+1)(z^2-z+1)$.`, r`L'équation $z^4-1=0$ admet exactement deux solutions dans $\mathbb{C}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Changement de variable $t=z^2$`, prompt: r`Lesquelles de ces affirmations concernant $z^4-5z^2+4=0$ et $z^4+2z^2+1=0$ sont vraies ?`, type: "multi", options: [r`En posant $t=z^2$, l'équation $z^4-5z^2+4=0$ devient $t^2-5t+4=0$.`, r`L'équation $z^4-5z^2+4=0$ admet exactement deux solutions dans $\mathbb{C}$.`, r`Les solutions de $z^4-5z^2+4=0$ sont $1$, $-1$, $2$ et $-2$.`, r`L'équation $z^4+2z^2+1=0$ équivaut à $(z^2+1)^2=0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p8-s3": [
    { title: r`Nombre de racines d'un polynôme`, prompt: r`Un polynôme de degré $n\geq1$ à coefficients complexes admet dans $\mathbb{C}$ :`, type: "qcm", options: [r`au plus $n$ racines distinctes`, r`exactement $n$ racines distinctes`, r`au moins $n$ racines distinctes`, r`au plus $n+1$ racines distinctes`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Maximum pour un degré $5$`, prompt: r`Quel est le nombre maximal de racines distinctes d'un polynôme de degré $5$ dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Trois racines pour un degré $2$`, prompt: r`Un polynôme non nul de degré $2$ peut-il admettre trois racines distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Racines de $z^3-z$`, prompt: r`Combien de racines distinctes le polynôme $z^3-z$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Racines de $z^2-1$`, prompt: r`Le polynôme $z^2-1$ admet dans $\mathbb{C}$ :`, type: "qcm", options: [r`une seule racine`, r`deux racines distinctes $1$ et $-1$`, r`trois racines distinctes`, r`aucune racine`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Maximum pour un degré $4$`, prompt: r`Un polynôme non nul de degré $4$ admet au plus combien de racines distinctes dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Trinôme nul`, prompt: r`Si un trinôme $az^2+bz+c$ ($a,b,c\in\mathbb{C}$) s'annule en trois nombres complexes distincts, alors :`, type: "qcm", options: [r`$a=0$ seulement`, r`$b=c=0$ et $a\neq0$`, r`$a=b=c=0$`, r`le trinôme a une racine double`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racines distinctes de $(z-1)^2(z-2)$`, prompt: r`Combien de racines distinctes le polynôme $(z-1)^2(z-2)$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Vérifier une racine`, prompt: r`Le nombre $i$ est-il racine du polynôme $z^2-iz$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Racines distinctes de $(z^2+1)(z-1)^2$`, prompt: r`Combien de racines distinctes le polynôme $(z^2+1)(z-1)^2$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Racines distinctes de $(z-2)(z-i)(z+1)$`, prompt: r`Combien de racines distinctes le polynôme $(z-2)(z-i)(z+1)$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Racines de $z^2-iz$`, prompt: r`Le polynôme $z^2-iz$ admet pour racines dans $\mathbb{C}$ :`, type: "qcm", options: [r`$i$ et $-i$`, r`$0$ et $-i$`, r`$1$ et $i$`, r`$0$ et $i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Racines distinctes de $(z-i)^3$`, prompt: r`Combien de racines distinctes le polynôme $(z-i)^3$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Racines conjuguées`, prompt: r`Soit $P$ un polynôme à coefficients complexes de degré $n\geq1$. Les racines de $P$ sont-elles toujours conjuguées deux à deux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Trois racines imposent $a=0$`, prompt: r`Un trinôme $az^2+bz+c$ à coefficients complexes s'annule en $1$, $i$ et $-1$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Racines distinctes de $z^3-1$`, prompt: r`Combien de racines distinctes le polynôme $z^3-1$ admet-il dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$3$`, r`$1$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Racines distinctes de $2z^2-2(1+i)z+2i$`, prompt: r`Combien de racines distinctes le polynôme $2z^2-2(1+i)z+2i$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Racines distinctes de $z^4+2z^2+1$`, prompt: r`Combien de racines distinctes le polynôme $z^4+2z^2+1$ admet-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Théorème du nombre de racines`, prompt: r`Lesquelles de ces affirmations sur le nombre de racines d'un polynôme sont vraies ?`, type: "multi", options: [r`Un polynôme de degré $n\geq1$ à coefficients complexes admet au plus $n$ racines distinctes dans $\mathbb{C}$.`, r`Si $az^2+bz+c$ s'annule en trois nombres complexes distincts, alors $a=b=c=0$.`, r`Le polynôme $(z-1)^2(z-2)$ admet deux racines distinctes dans $\mathbb{C}$.`, r`Tout polynôme de degré $3$ admet exactement trois racines distinctes dans $\mathbb{C}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Conséquences du théorème`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Le polynôme $z^2-1$ admet au plus deux racines distinctes dans $\mathbb{C}$.`, r`Un polynôme non nul de degré $2$ peut s'annuler en trois nombres complexes distincts.`, r`Le polynôme $z^3-1$ admet trois racines distinctes dans $\mathbb{C}$.`, r`Une racine d'un polynôme à coefficients complexes n'a pas nécessairement son conjugué pour racine.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p9-s0": [
    { title: r`Partie imaginaire d'un complexe`, prompt: r`Pour $z=3-4i$, la partie imaginaire $\operatorname{Im}(z)$ est :`, type: "qcm", options: [r`$-4$`, r`$4$`, r`$-4i$`, r`$4i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie réelle d'un produit`, prompt: r`On donne $z=2+3i$ et $w=1-i$. Calculer la partie réelle de $zw$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Conjugué d'un nombre complexe`, prompt: r`Le conjugué de $z=2+3i$ est :`, type: "qcm", options: [r`$-2-3i$`, r`$2-3i$`, r`$-2+3i$`, r`$3-2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie imaginaire et symbole $i$`, prompt: r`Vrai ou faux : pour $z=3-4i$, on a $\operatorname{Im}(z)=-4i$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Carré du module d'un complexe`, prompt: r`Pour $z=1+i$, calculer $|z|^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Carré d'un complexe et carré du module`, prompt: r`Pour $z=1+i$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$z^2=2$`, r`$|z|^2=2i$`, r`$z^2=2i$`, r`$|z|^2=-2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme d'un complexe et de son conjugué`, prompt: r`Pour $z=2+3i$, calculer $z+\overline{z}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Différence d'un complexe et de son conjugué`, prompt: r`Pour $z=2-3i$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$z+\overline{z}=-6i$`, r`$z-\overline{z}=4$`, r`$z+\overline{z}=0$`, r`$z-\overline{z}=-6i$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Deux calculs à ne pas confondre`, prompt: r`Vrai ou faux : pour $z=1+i$, on a $z^2=2i$ et $|z|^2=2$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un carré`, prompt: r`Pour $z=1+2i$, calculer $\operatorname{Im}(z^2)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Conjugué du dénominateur`, prompt: r`Pour écrire $\frac{1+2i}{3+i}$ sous forme algébrique, on multiplie le numérateur et le dénominateur par :`, type: "qcm", options: [r`$3-i$`, r`$3+i$`, r`$-3+i$`, r`$1-2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Partie réelle d'un quotient`, prompt: r`Calculer la partie réelle de $\frac{1+2i}{3+i}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Racines carrées d'un complexe`, prompt: r`L'équation $z^2=3+4i$ admet pour solutions :`, type: "qcm", options: [r`$z=2+i$ seulement`, r`$z=-2-i$ seulement`, r`$z=2+i$ ou $z=-2-i$`, r`$z=1+2i$ ou $z=-1-2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Pièges sur le carré et le module`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $z=1+i$, $z^2=2i$.`, r`Pour $z=1+i$, $|z|^2=2$.`, r`Pour tout $z\in\mathbb C$, $z^2=|z|^2$.`, r`Pour $z=2-3i$, $\operatorname{Im}(z)=-3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Conjugué, opposé et critères`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb C$, $\overline{z}=z$ équivaut à $z\in\mathbb R$.`, r`Pour tout $z\in\mathbb C$, $\overline{z}=-z$ équivaut à $z\in i\mathbb R$.`, r`Le conjugué de $2+3i$ est $-2-3i$.`, r`L'opposé de $2+3i$ est $-2-3i$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Factorisation avec coefficient dominant`, prompt: r`La forme factorisée de $2z^2-2z+5$ est :`, type: "qcm", options: [r`$(z-\frac12-\frac32 i)(z-\frac12+\frac32 i)$`, r`$2(z-\frac12-\frac32 i)(z-\frac12+\frac32 i)$`, r`$2(z+\frac12-\frac32 i)(z+\frac12+\frac32 i)$`, r`$(z-\frac12-\frac32 i)(z+\frac12+\frac32 i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des carrés des modules des racines`, prompt: r`Les solutions de $2z^2-2z+5=0$ sont $z_1$ et $z_2$. Calculer $|z_1|^2+|z_2|^2$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Partie imaginaire du carré d'un complexe`, prompt: r`Pour $z=1+2i$, la partie imaginaire de $z^2$ est :`, type: "qcm", options: [r`$3$`, r`$-3$`, r`$5$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Racines d'une équation à coefficients complexes`, prompt: r`Vrai ou faux : dans $\mathbb C$, l'équation $z^2-2iz-1=0$ a pour solutions $i$ et $-i$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Inégalité triangulaire et identités`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous complexes $z$ et $w$, $|z+w|\le |z|+|w|$.`, r`Pour tous complexes $z$ et $w$, $|z+w|\ge |z|+|w|$.`, r`Pour $z=2+3i$, $z-\overline{z}=6i$.`, r`Pour tout $z\in\mathbb C$, $|z|^2=z\overline{z}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p10-s0": [
    { title: r`Loi de multiplication dans $\mathbb R^2$`, prompt: r`Dans la construction de $\mathbb C$ à partir de $\mathbb R^2$, le produit $(a,b)\times(c,d)$ est :`, type: "qcm", options: [r`$(ac-bd\,;\,ad+bc)$`, r`$(ac+bd\,;\,ad-bc)$`, r`$(ac-bd\,;\,ac+bd)$`, r`$(a+c\,;\,b+d)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Deuxième coordonnée d'un produit`, prompt: r`On pose $(a,b)=(2,3)$ et $(c,d)=(1,-1)$. Calculer la deuxième coordonnée du produit $(a,b)\times(c,d)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Carré de $i$ dans la construction`, prompt: r`Dans la construction de $\mathbb C$ à partir de $\mathbb R^2$, le carré de $i=(0,1)$ vaut :`, type: "qcm", options: [r`$(0,1)$`, r`$(-1,0)$`, r`$(1,0)$`, r`$(0,-1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Élément neutre de la multiplication`, prompt: r`Vrai ou faux : dans la construction par $\mathbb R^2$, l'élément neutre pour la multiplication est $(1,0)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dénominateur de l'inverse`, prompt: r`On pose $z=(a,b)=(3,4)$. Calculer le dénominateur $a^2+b^2$ intervenant dans la formule de l'inverse.`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Formule de l'inverse`, prompt: r`L'inverse de $(a,b)\ne(0,0)$ dans cette construction est :`, type: "qcm", options: [r`$\left(\frac{a}{a^2+b^2}\,;\,\frac{b}{a^2+b^2}\right)$`, r`$\left(\frac{-a}{a^2+b^2}\,;\,\frac{b}{a^2+b^2}\right)$`, r`$\left(\frac{a}{a^2+b^2}\,;\,\frac{-b}{a^2+b^2}\right)$`, r`$\left(\frac{1}{a}\,;\,\frac{1}{b}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Deuxième coordonnée d'un inverse`, prompt: r`Calculer l'inverse de $z=(1,2)$ dans $\mathbb C$ construit comme $\mathbb R^2$. Donner la deuxième coordonnée du couple obtenu.`, type: "numeric", answer: { type: "numeric", value: -0.4 }, difficulty: 2 },
    { title: r`Forme algébrique et couple`, prompt: r`Avec $i=(0,1)$, à quel couple de $\mathbb R^2$ correspond le complexe $3-4i$ ?`, type: "qcm", options: [r`$(-3,4)$`, r`$(3,4)$`, r`$(-3,-4)$`, r`$(3,-4)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Construction par les polynômes`, prompt: r`Vrai ou faux : dans $\mathbb C$, $i$ est la classe de $X$ dans le quotient $\mathbb R[X]/(X^2+1)$ et $i^2=-1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Réduction d'un polynôme modulo $X^2+1$`, prompt: r`Dans le quotient $\mathbb R[X]/(X^2+1)$, on réduit $X^3+2X^2-X+4$ en remplaçant $X^2$ par $-1$. Calculer la constante du représentant de degré au plus $1$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Produit par le conjugué dans $\mathbb R^2$`, prompt: r`Pour $z=(a,b)\ne(0,0)$, le produit $z\times(a,-b)$ vaut :`, type: "qcm", options: [r`$(a^2-b^2\,;\,0)$`, r`$(0\,;\,a^2+b^2)$`, r`$(a^2+b^2\,;\,2ab)$`, r`$(a^2+b^2\,;\,0)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle d'un quotient dans $\mathbb R^2$`, prompt: r`Soit $z=(2,-1)$ et $w=(1,3)$. Calculer la partie réelle du quotient $z/w$, c'est-à-dire de $z\times w^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -0.1 }, difficulty: 3 },
    { title: r`Solutions de $(a,b)^2=(-1,0)$`, prompt: r`Les solutions réelles $(a,b)\in\mathbb R^2$ de l'équation $(a,b)^2=(-1,0)$ sont :`, type: "qcm", options: [r`$(0,1)$ et $(0,-1)$`, r`$(1,0)$ et $(-1,0)$`, r`$(1,1)$ et $(-1,-1)$`, r`$(0,1)$ seulement`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Structure de corps de $\mathbb R^2$`, prompt: r`Parmi les affirmations suivantes sur la construction de $\mathbb C$ comme $(\mathbb R^2,+,\times)$, lesquelles sont vraies ?`, type: "multi", options: [r`L'opération $\times$ est commutative.`, r`L'élément $(1,0)$ est neutre pour la multiplication.`, r`Tout élément non nul admet un inverse pour cette multiplication.`, r`On peut munir $\mathbb C$ d'un ordre total compatible avec ses opérations.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Unicité et modèles de $\mathbb C$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dans $\mathbb R[X]/(X^2+1)$, la classe de $X$ vérifie $i^2=-1$.`, r`Dans $\mathbb C$, l'écriture $z=a+ib$ avec $a,b\in\mathbb R$ est unique.`, r`Dans $\mathbb R^2$, $(a,b)=(c,d)$ équivaut à $a=c$ et $b=d$.`, r`L'élément $i=(0,1)$ est un nombre réel.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Solution d'une équation dans $\mathbb R^2$`, prompt: r`Soit $(a,b)\in\mathbb R^2$ non nul. La solution de l'équation $(a,b)\times(x,y)=(1,0)$ est :`, type: "qcm", options: [r`$\left(\frac{a}{a^2+b^2}\,;\,\frac{b}{a^2+b^2}\right)$`, r`$\left(\frac{-a}{a^2+b^2}\,;\,\frac{b}{a^2+b^2}\right)$`, r`$\left(\frac{b}{a^2+b^2}\,;\,\frac{-a}{a^2+b^2}\right)$`, r`$\left(\frac{a}{a^2+b^2}\,;\,\frac{-b}{a^2+b^2}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Résolution d'un système dans $\mathbb C$`, prompt: r`Dans la construction par $\mathbb R^2$, on cherche $(x,y)\in\mathbb R^2$ tel que $(2,1)\times(x,y)=(3,-4)$. Calculer $x+y$.`, type: "numeric", answer: { type: "numeric", value: -1.8 }, difficulty: 4 },
    { title: r`Reste d'une division par $X^2+1$`, prompt: r`Dans le quotient $\mathbb R[X]/(X^2+1)$, le reste de la division euclidienne de $P(X)=X^4-X^3+2X^2+X-3$ par $X^2+1$ est :`, type: "qcm", options: [r`$-4+2X$`, r`$4+2X$`, r`$-4$`, r`$-4-2X$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Non-ordonnabilité de $\mathbb C$`, prompt: r`Vrai ou faux : il existe un ordre total sur $\mathbb C$ compatible avec l'addition et la multiplication. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Synthèse sur la construction de $\mathbb C$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous $(a,b),(c,d)\in\mathbb R^2$, on a $(a,b)\times(c,d)=(ac-bd\,;\,ad+bc)$.`, r`Pour tout $(a,b)\ne(0,0)$, $(a,b)\times\left(\frac{a}{a^2+b^2}\,;\,\frac{-b}{a^2+b^2}\right)=(1,0)$.`, r`L'application $a\mapsto(a,0)$ est un isomorphisme de $(\mathbb R,+,\times)$ sur $\{(a,0):a\in\mathbb R\}$.`, r`Le quotient $\mathbb R[X]/(X^2+1)$ n'est pas un corps.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p10-s1": [
    { title: r`Partie réelle de $iz$`, prompt: r`Pour $z=3-4i$, la partie réelle $\operatorname{Re}(iz)$ vaut :`, type: "qcm", options: [r`$4$`, r`$-4$`, r`$3$`, r`$-3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire de $z+\overline{z}$`, prompt: r`Pour $z=2+5i$, calculer $\operatorname{Im}(z+\overline{z})$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Partie réelle du carré`, prompt: r`Pour $z=a+ib$ avec $a,b\in\mathbb R$, la partie réelle de $z^2$ est :`, type: "qcm", options: [r`$a^2+b^2$`, r`$a^2-b^2$`, r`$2ab$`, r`$a^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Différence avec le conjugué`, prompt: r`Vrai ou faux : pour tout $z\in\mathbb C$, $z-\overline{z}$ est imaginaire pur. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie réelle de $iz$ par calcul direct`, prompt: r`Pour $z=1+2i$, calculer $\operatorname{Re}(iz)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Partie imaginaire de $iz$`, prompt: r`Pour $z=1+2i$, la partie imaginaire $\operatorname{Im}(iz)$ vaut :`, type: "qcm", options: [r`$-2$`, r`$2$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un produit`, prompt: r`Pour $z=3+4i$ et $w=1-2i$, calculer $\operatorname{Im}(zw)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Partie réelle d'un carré`, prompt: r`Pour $z=3-4i$, la partie réelle $\operatorname{Re}(z^2)$ vaut :`, type: "qcm", options: [r`$7$`, r`$25$`, r`$-24$`, r`$-7$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Effet de la multiplication par $i$`, prompt: r`Vrai ou faux : pour $z=2+3i$, on a $\operatorname{Re}(iz)=\operatorname{Im}(z)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Partie imaginaire du carré`, prompt: r`Pour $z=2+i$, calculer $\operatorname{Im}(z^2)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Nombre de solutions de $\overline{z}=z^2$`, prompt: r`L'équation $\overline{z}=z^2$ admet combien de solutions dans $\mathbb C$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des modules des solutions`, prompt: r`Soit $z$ un nombre complexe tel que $\overline{z}=z^2$. Calculer la somme des modules de toutes les solutions de cette équation.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Partie imaginaire de $zw$`, prompt: r`Pour $z$ et $w$ complexes, $\operatorname{Im}(zw)$ vaut :`, type: "qcm", options: [r`$\operatorname{Re}(z)\operatorname{Im}(w)-\operatorname{Im}(z)\operatorname{Re}(w)$`, r`$\operatorname{Re}(z)\operatorname{Re}(w)-\operatorname{Im}(z)\operatorname{Im}(w)$`, r`$\operatorname{Im}(z)\operatorname{Im}(w)-\operatorname{Re}(z)\operatorname{Re}(w)$`, r`$\operatorname{Re}(z)\operatorname{Im}(w)+\operatorname{Im}(z)\operatorname{Re}(w)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Identités sur parties réelle et imaginaire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z\in\mathbb C$, $\operatorname{Re}(iz)=-\operatorname{Im}(z)$.`, r`Pour tout $z\in\mathbb C$, $\operatorname{Im}(iz)=\operatorname{Re}(z)$.`, r`Pour tout $z\in\mathbb C$, $z-\overline{z}\in i\mathbb R$.`, r`Pour tout $z\in\mathbb C$, $z+\overline{z}\in i\mathbb R$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculs sur $z=1+i$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $z=1+i$, $z^2=2i$.`, r`Pour $z=1+i$, $|z^2|=4$.`, r`Pour $z=1+i$, $\operatorname{Im}(z^2)=2$.`, r`Pour $z=1+i$, $z^2=2$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Équation $\overline{z}=iz^2$`, prompt: r`Le nombre de solutions dans $\mathbb C$ de l'équation $\overline{z}=iz^2$ est :`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Solution de $\overline{z}=z^2$ à partie imaginaire positive`, prompt: r`Soit $z$ l'unique solution de $\overline{z}=z^2$ dont la partie imaginaire est strictement positive. Calculer la partie réelle de $z$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Équation $\overline{z}=iz$`, prompt: r`L'ensemble des solutions dans $\mathbb C$ de l'équation $\overline{z}=iz$ est :`, type: "qcm", options: [r`$\{0\}$`, r`la droite des points d'affixe $a(1-i)$ avec $a\in\mathbb R$`, r`le cercle de centre $O$ et de rayon $1$`, r`$\{1-i\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Équation $z^2=\overline{z}^2$`, prompt: r`Vrai ou faux : si $z\in\mathbb C$ vérifie $z^2=\overline{z}^2$, alors $z$ est réel ou imaginaire pur. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Synthèse sur les parties réelle et imaginaire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous complexes $z$ et $w$, $\operatorname{Re}(zw)=\operatorname{Re}(z)\operatorname{Re}(w)-\operatorname{Im}(z)\operatorname{Im}(w)$.`, r`Pour tout $z\in\mathbb C$, $z=\frac{z+\overline{z}}{2}+\frac{z-\overline{z}}{2}$.`, r`L'équation $\overline{z}=z^2$ admet exactement $4$ solutions dans $\mathbb C$.`, r`Pour tout $z\in\mathbb C$, $z+\overline{z}$ est imaginaire pur.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p10-s2": [
    { title: r`Module d'un nombre complexe`, prompt: r`Le module de $z=3+4i$ vaut :`, type: "qcm", options: [r`$5$`, r`$7$`, r`$25$`, r`$\sqrt7$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Carré du module`, prompt: r`On donne $z=2-3i$. Calculer $|z|^2$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Module d'un quotient`, prompt: r`Pour $z\ne0$ et $w\ne0$, le module du quotient $\frac{z}{w}$ vaut :`, type: "qcm", options: [r`$|z||w|$`, r`$|z|+|w|$`, r`$\frac{|z|}{|w|}$`, r`$\frac{|w|}{|z|}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Module d'une puissance`, prompt: r`Vrai ou faux : pour tout $z\in\mathbb C$ et tout entier $n\ge1$, on a $|z^n|=|z|^n$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Module du produit par le conjugué`, prompt: r`On donne $z=1+2i$. Calculer $|z\overline{z}|$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Identité du parallélogramme`, prompt: r`On donne $z=1+i$ et $w=1-i$. La valeur de $|z+w|^2+|z-w|^2$ est :`, type: "qcm", options: [r`$4$`, r`$8$`, r`$16$`, r`$2\sqrt2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Identité du parallélogramme généralisée`, prompt: r`Soient $z$ et $w$ deux complexes tels que $|z|=2$ et $|w|=3$. Calculer $|z+w|^2+|z-w|^2$.`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 2 },
    { title: r`Différence des carrés des modules`, prompt: r`On donne $z=1+2i$ et $w=3+i$. La valeur de $|z+w|^2-|z-w|^2$ est :`, type: "qcm", options: [r`$5$`, r`$10$`, r`$20$`, r`$40$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Encadrement du module`, prompt: r`Vrai ou faux : pour tous complexes $z$ et $w$, on a $\bigl||z|-|w|\bigr|\ge|z+w|$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Module d'un quotient`, prompt: r`Calculer $\left|\frac{2+2i}{1+i}\right|$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Retour à l'identité du parallélogramme`, prompt: r`Soient $z$ et $w$ tels que $|z|=3$, $|w|=4$ et $|z+w|=5$. Alors $|z-w|$ vaut :`, type: "qcm", options: [r`$1$`, r`$\sqrt7$`, r`$5$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Identité du parallélogramme et différence`, prompt: r`Soient $z$ et $w$ tels que $|z|=2$, $|w|=5$ et $|z-w|=6$. Calculer $|z+w|^2$.`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 3 },
    { title: r`Cas d'égalité dans l'inégalité triangulaire`, prompt: r`Pour $z$ et $w$ non nuls, l'égalité $|z+w|=|z|+|w|$ équivaut à :`, type: "qcm", options: [r`$z\overline w\in i\mathbb R$`, r`$z\overline w\in\mathbb R_+$`, r`$z\overline w\in\mathbb R_-$`, r`$z=w$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Identités du module`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous complexes $z$ et $w$, $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$.`, r`Pour tous complexes $z$ et $w$, $|z+w|^2-|z-w|^2=4\operatorname{Re}(z\overline w)$.`, r`Pour tous complexes $z$ et $w$, $\bigl||z|-|w|\bigr|\le|z+w|$.`, r`Pour tous complexes $z$ et $w$, $|z+w|=|z|+|w|$ équivaut à $z\overline w\in\mathbb R_-$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Module et angle d'un couple de complexes`, prompt: r`Soient $z$ et $w$ deux nombres complexes tels que $|z|=|w|=1$ et $|z+w|=\sqrt3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$|z-w|=1$.`, r`$|z-w|=\sqrt7$.`, r`$\operatorname{Re}(z\overline w)=\frac12$.`, r`$\operatorname{Re}(z\overline w)=-\frac12$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Module de la différence`, prompt: r`Soient $z$ et $w$ deux complexes tels que $|z|=|w|=1$ et $|z+w|=1$. Alors $|z-w|$ vaut :`, type: "qcm", options: [r`$\sqrt3$`, r`$1$`, r`$2$`, r`$\sqrt2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Produit scalaire et module`, prompt: r`Soient $z$ et $w$ tels que $|z|=2$, $|w|=1$ et $|z+w|=2$. Alors $\operatorname{Re}(z\overline w)$ vaut :`, type: "qcm", options: [r`$\frac12$`, r`$-1$`, r`$1$`, r`$-\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Retournement de l'identité du parallélogramme`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=2$ et $|z+1|=3$. Calculer $|z-1|^2$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Racines cubiques et module`, prompt: r`Vrai ou faux : si $z$ et $w$ sont deux complexes tels que $|z|=|w|=1$ et $|z+w|=1$, alors $z^2+zw+w^2=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Synthèse sur les identités du module`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous complexes $z$ et $w$, $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$.`, r`Pour tous complexes non nuls $z$ et $w$, $|z+w|=|z|+|w|$ équivaut à $\frac{z}{w}\in\mathbb R_+^*$.`, r`Pour tout complexe non nul $z$, $\overline z=\frac{|z|^2}{z}$.`, r`Pour tous complexes $z$ et $w$, $|z-w|\le\bigl||z|-|w|\bigr|$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p10-s3": [
    { title: r`Calcul d'un coefficient binomial`, prompt: r`La valeur de $\binom{5}{2}$ est :`, type: "qcm", options: [r`$5$`, r`$10$`, r`$15$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient binomial central`, prompt: r`Calculer $\binom{6}{3}$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Coefficient binomial extrême`, prompt: r`Pour tout entier $n\ge0$, la valeur de $\binom{n}{0}$ est :`, type: "qcm", options: [r`$1$`, r`$n$`, r`$0$`, r`$n!$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Symétrie des coefficients binomiaux`, prompt: r`Vrai ou faux : pour tous entiers $n$ et $k$ tels que $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Coefficient binomial de rang un`, prompt: r`Calculer $\binom{7}{1}$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Relation de Pascal`, prompt: r`Pour tous entiers $n\ge2$ et $1\le k\le n-1$, on a :`, type: "qcm", options: [r`$\binom{n-1}{k-1}-\binom{n-1}{k}$`, r`$\binom{n-1}{k}+\binom{n-1}{k+1}$`, r`$\binom{n-1}{k-1}+\binom{n-1}{k}$`, r`$\binom{n}{k-1}+\binom{n}{k+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Utiliser la relation de Pascal`, prompt: r`Sachant que $\binom{7}{2}=21$ et $\binom{7}{3}=35$, calculer $\binom{8}{3}$.`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 2 },
    { title: r`Somme des coefficients binomiaux`, prompt: r`Pour tout entier $n\ge0$, la somme $\sum_{k=0}^{n}\binom{n}{k}$ vaut :`, type: "qcm", options: [r`$2^n$`, r`$n!$`, r`$2^{n-1}$`, r`$n2^{n-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Formule de Pascal`, prompt: r`Vrai ou faux : pour tous entiers $n\ge2$ et $1\le k\le n-1$, on a $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Somme des coefficients pour $n=5$`, prompt: r`Calculer $\sum_{k=0}^{5}\binom{5}{k}$.`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 2 },
    { title: r`Deux coefficients consécutifs`, prompt: r`La valeur de $\binom{10}{3}+\binom{10}{4}$ est :`, type: "qcm", options: [r`$210$`, r`$120$`, r`$252$`, r`$330$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme de deux coefficients binomiaux`, prompt: r`Calculer $\binom{9}{2}+\binom{9}{3}$.`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 3 },
    { title: r`Somme des carrés des coefficients`, prompt: r`La valeur de $\sum_{k=0}^{4}\binom{4}{k}^2$ est :`, type: "qcm", options: [r`$35$`, r`$56$`, r`$70$`, r`$128$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés des coefficients binomiaux`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $n\ge1$, $\sum_{k=0}^{n}\binom{n}{k}=2^n$.`, r`Pour tous entiers $n\ge2$ et $1\le k\le n-1$, $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$.`, r`Pour tout entier $n\ge1$, $\binom{n}{1}=n$.`, r`Pour tous entiers $0\le k\le n$, $\binom{n}{k}=\frac{k!}{n!(n-k)!}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Vérifications numériques`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\binom{6}{2}=\binom{6}{4}$.`, r`$\binom{7}{3}=30$.`, r`$\binom{8}{2}+\binom{8}{3}=\binom{9}{3}$.`, r`$\binom{5}{0}+\binom{5}{1}+\binom{5}{2}+\binom{5}{3}+\binom{5}{4}+\binom{5}{5}=2^5$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Somme pondérée des coefficients`, prompt: r`Pour tout entier $n\ge1$, la somme $\sum_{k=0}^{n}k\binom{n}{k}$ vaut :`, type: "qcm", options: [r`$n2^{n-1}$`, r`$2^n$`, r`$n2^n$`, r`$n(n-1)2^{n-2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des coefficients de rang pair`, prompt: r`Calculer $\sum_{p=0}^{5}\binom{10}{2p}$.`, type: "numeric", answer: { type: "numeric", value: 512 }, difficulty: 4 },
    { title: r`Coefficient d'un produit de polynômes`, prompt: r`Le coefficient de $x^4$ dans le développement de $(1+x)^5(1-x)^5$ est :`, type: "qcm", options: [r`$5$`, r`$10$`, r`$-10$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme pondérée et erreur fréquente`, prompt: r`Vrai ou faux : pour tout entier $n\ge1$, on a $\sum_{k=0}^{n}k\binom{n}{k}=n2^n$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Synthèse sur les coefficients binomiaux`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $n\ge1$, $\sum_{k=0}^{n}k\binom{n}{k}=n2^{n-1}$.`, r`Pour tout entier $n\ge1$, $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$.`, r`Pour tout entier $n\ge1$, la somme des coefficients de rang pair $\sum_{p}\binom{n}{2p}$ vaut $2^{n-1}$.`, r`Pour tous entiers $0\le k\le n$, $\binom{n}{k}=\binom{n+1}{k+1}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p10-s4": [
    { title: r`Développement du cube`, prompt: r`Pour tous complexes $z$ et $w$, le développement de $(z+w)^3$ est :`, type: "qcm", options: [r`$z^3+3z^2w+3zw^2+w^3$`, r`$z^3+3z^2w+3zw^2-w^3$`, r`$z^3+z^2w+zw^2+w^3$`, r`$z^3+2z^2w+2zw^2+w^3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire de $(1+i)^3$`, prompt: r`Développer $(1+i)^3$ et donner sa partie imaginaire.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Formule du binôme de Newton`, prompt: r`Pour tous complexes $z$ et $w$ et tout entier $n\ge0$, on a :`, type: "qcm", options: [r`$\sum_{k=0}^n \binom{n}{k}z^k w^k$`, r`$\sum_{k=0}^n \binom{n}{k}z^k w^{n-k}$`, r`$\sum_{k=0}^n \binom{n}{k}z^{n-k}w^{n-k}$`, r`$\sum_{k=1}^n \binom{n}{k}z^k w^{n-k}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient dans le binôme`, prompt: r`Vrai ou faux : dans le développement de $(z+w)^n$, le coefficient de $z^kw^{n-k}$ est $\binom{n}{k}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Coefficient d'un terme`, prompt: r`Calculer le coefficient de $z^3w^2$ dans le développement de $(z+w)^5$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Valeur de $(1+i)^3$`, prompt: r`Le nombre complexe $(1+i)^3$ vaut :`, type: "qcm", options: [r`$2+2i$`, r`$-2-2i$`, r`$-2+2i$`, r`$2-2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Cube d'un complexe avec racine de trois`, prompt: r`Le nombre complexe $(1+i\sqrt3)^3$ est réel. Calculer sa valeur.`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 2 },
    { title: r`Partie réelle de $(1+i)^4$`, prompt: r`La partie réelle de $(1+i)^4$ est :`, type: "qcm", options: [r`$-4$`, r`$0$`, r`$4$`, r`$-8$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Puissance quatrième de $1+i$`, prompt: r`Vrai ou faux : $(1+i)^4=-4$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie imaginaire de $(1+i)^4$`, prompt: r`Calculer la partie imaginaire de $(1+i)^4$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Puissance sixième de $1+i$`, prompt: r`Le nombre complexe $(1+i)^6$ vaut :`, type: "qcm", options: [r`$-8$`, r`$8$`, r`$8i$`, r`$-8i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Coefficient dans $(1+2x)^5$`, prompt: r`Calculer le coefficient de $x^4$ dans le développement de $(1+2x)^5$.`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 3 },
    { title: r`Partie imaginaire de $(1+i)^5$`, prompt: r`La partie imaginaire de $(1+i)^5$ est :`, type: "qcm", options: [r`$4$`, r`$-4$`, r`$0$`, r`$-8$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Énoncé et portée du théorème`, prompt: r`Parmi les affirmations suivantes sur la formule du binôme de Newton, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous complexes $z$ et $w$ et tout entier $n\ge0$, $(z+w)^n=\sum_{k=0}^{n}\binom{n}{k}z^kw^{n-k}$.`, r`Pour $n=3$, $(z+w)^3=z^3+3z^2w+3zw^2+w^3$.`, r`Dans $(z+w)^n$, le coefficient de $z^kw^{n-k}$ est $\binom{n}{k}$.`, r`La formule du binôme n'est valable que pour $z$ et $w$ réels.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Applications numériques du binôme`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(1+i)^4=-4$.`, r`$(1+i)^3=-2+2i$.`, r`$(1+i)^6=8i$.`, r`$(1+i\sqrt3)^3=-8$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme binôme avec poids `, prompt: r`Pour tout entier $n\ge0$, la somme $\sum_{k=0}^{n}\binom{n}{k}2^k$ vaut :`, type: "qcm", options: [r`$3^n$`, r`$2^n$`, r`$3^{n-1}$`, r`$2^{n+1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme binôme évaluée en $i$`, prompt: r`Calculer la partie imaginaire de $\sum_{k=0}^{10}\binom{10}{k}i^k$.`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 4 },
    { title: r`Coefficient dans un trinôme`, prompt: r`Le coefficient de $x^4$ dans le développement de $(1+x+x^2)^5$ est :`, type: "qcm", options: [r`$30$`, r`$45$`, r`$15$`, r`$90$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Réalité et divisibilité par quatre`, prompt: r`Vrai ou faux : pour tout entier $n\ge1$, la partie imaginaire de $(1+i)^n$ est nulle si et seulement si $n$ est multiple de $4$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Synthèse sur la formule du binôme`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $n\ge1$, $\operatorname{Re}((1+i)^n)=\sum_{p}(-1)^p\binom{n}{2p}$.`, r`Pour tout entier $n\ge1$, $\operatorname{Im}((1+i)^n)=\sum_{p}(-1)^p\binom{n}{2p+1}$.`, r`$(1+i)^8=16$.`, r`Pour tout entier $n\ge1$, $(1+i)^n$ est réel si et seulement si $n$ est multiple de $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p10-s5": [
    { title: r`Forme exponentielle de $1+i$`, prompt: r`La forme exponentielle du nombre complexe $z=1+i$ est :`, type: "qcm", options: [r`$2e^{i\pi/4}$`, r`$\sqrt2 e^{i\pi/4}$`, r`$\sqrt2 e^{i\pi/2}$`, r`$e^{i\pi/4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Carré du module de $1+i$`, prompt: r`Calculer $|1+i|^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Forme exponentielle de $\sqrt3+i$`, prompt: r`La forme exponentielle du nombre complexe $z=\sqrt3+i$ est :`, type: "qcm", options: [r`$2e^{i\pi/3}$`, r`$e^{i\pi/6}$`, r`$2e^{i\pi/6}$`, r`$\sqrt2 e^{i\pi/6}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $e^{i\pi}$`, prompt: r`Vrai ou faux : $e^{i\pi}=-1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie réelle d'un complexe en forme exponentielle`, prompt: r`Calculer la partie réelle de $z=2e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Produit de deux exponentielles imaginaires`, prompt: r`On donne $z=e^{i\pi/6}$ et $w=e^{i\pi/3}$. Le produit $zw$ vaut :`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Puissance huitième de $1+i$`, prompt: r`Le nombre complexe $(1+i)^8$ est réel. Calculer sa valeur.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Conjugué en forme exponentielle`, prompt: r`Pour $z=2e^{i\theta}$, le conjugué $\overline z$ vaut :`, type: "qcm", options: [r`$2e^{i\theta}$`, r`$-2e^{i\theta}$`, r`$2e^{-i\theta}$`, r`$-2e^{-i\theta}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Argument du conjugué`, prompt: r`Vrai ou faux : si $z=re^{i\theta}$ avec $r>0$, alors $\arg(\overline z)\equiv-\theta\pmod{2\pi}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Puissance sixième de $\sqrt3+i$`, prompt: r`Calculer $(\sqrt3+i)^6$.`, type: "numeric", answer: { type: "numeric", value: -64 }, difficulty: 2 },
    { title: r`Formule de Moivre`, prompt: r`Pour tout réel $\theta$, $(\cos\theta+i\sin\theta)^3$ vaut :`, type: "qcm", options: [r`$\cos(3\theta)-i\sin(3\theta)$`, r`$\cos(\theta^3)+i\sin(\theta^3)$`, r`$3\cos\theta+3i\sin\theta$`, r`$\cos(3\theta)+i\sin(3\theta)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle d'un cube`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=2$ et $\arg(z)\equiv\frac{\pi}{3}\pmod{2\pi}$. Calculer $\operatorname{Re}(z^3)$.`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 3 },
    { title: r`Linéarisation du cosinus au cube`, prompt: r`Pour tout réel $\theta$, $\cos^3\theta$ vaut :`, type: "qcm", options: [r`$\frac{\cos3\theta+3\cos\theta}{4}$`, r`$\frac{\cos3\theta-3\cos\theta}{4}$`, r`$\frac{3\cos\theta-\cos3\theta}{4}$`, r`$\frac{\cos3\theta}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés des arguments`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous complexes non nuls $z$ et $z'$, $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$.`, r`Pour tout complexe non nul $z$, $\arg(\overline z)\equiv-\arg(z)\pmod{2\pi}$.`, r`Pour tout réel $\theta$ et tout entier $n$, $(e^{i\theta})^n=e^{in\theta}$.`, r`Pour tous réels $\theta$ et $\theta'$, $e^{i\theta}e^{i\theta'}=e^{i\theta\theta'}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculs en forme exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$1+i=\sqrt2 e^{i\pi/4}$.`, r`$(1+i)^8=16$.`, r`$e^{i\pi/2}=-1$.`, r`$(\sqrt3+i)^6=-64$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Cosinus de $\pi/12$`, prompt: r`La valeur exacte de $\cos\frac{\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt3+1}{2}$`, r`$\frac{\sqrt2}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme de cosinus et racines de l'unité`, prompt: r`Calculer $S=\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Linéarisation du sinus à la puissance quatre`, prompt: r`Pour tout réel $\theta$, $\sin^4\theta$ vaut :`, type: "qcm", options: [r`$\frac{\cos4\theta+4\cos2\theta+3}{8}$`, r`$\frac{\cos4\theta-4\cos2\theta-3}{8}$`, r`$\frac{\cos4\theta-4\cos2\theta+3}{8}$`, r`$\frac{-\cos4\theta+4\cos2\theta+3}{8}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Formules d'Euler`, prompt: r`Vrai ou faux : pour tout réel $\theta$, $e^{i\theta}+e^{-i\theta}=2i\sin\theta$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Synthèse sur les formules d'Euler et de Moivre`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $\theta$, $\sin^3\theta=\frac{3\sin\theta-\sin3\theta}{4}$.`, r`Pour tout réel $\theta$, $\cos^3\theta=\frac{\cos3\theta+3\cos\theta}{4}$.`, r`Pour tout réel $\theta$, $\sin^2\theta=\frac{1+\cos2\theta}{2}$.`, r`Pour tout réel $\theta$, $\cos^2\theta=\frac{1+\cos2\theta}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p10-s6": [
    { title: r`Nombre de racines cubiques de l'unité`, prompt: r`L'équation $z^3=1$ admet dans $\mathbb C$ :`, type: "qcm", options: [r`$1$ solution`, r`$2$ solutions`, r`$3$ solutions`, r`$6$ solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Module d'une racine de l'unité`, prompt: r`Calculer $\left|e^{2i\pi/5}\right|$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Racines quatrièmes de l'unité`, prompt: r`Les solutions dans $\mathbb C$ de l'équation $z^4=1$ sont :`, type: "qcm", options: [r`$\{1,-1\}$`, r`$\{1,i,-1,-i\}$`, r`$\{1,i\}$`, r`$\{1,-1,i\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module des racines de l'unité`, prompt: r`Vrai ou faux : pour $n\ge2$, toute racine $n$-ième de l'unité a pour module $1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie réelle de $j$`, prompt: r`On pose $j=e^{2i\pi/3}$. Calculer la partie réelle de $j$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Somme des racines cubiques`, prompt: r`On pose $j=e^{2i\pi/3}$. La somme $1+j+j^2$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$j$`, r`$3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Racines réelles de l'unité`, prompt: r`Pour $n=8$, combien de racines $8$-ièmes de l'unité sont des nombres réels ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Expression des racines $n$-ièmes`, prompt: r`Pour $n\ge2$, les racines $n$-ièmes de l'unité sont les nombres $\omega_k$ égaux à :`, type: "qcm", options: [r`$e^{ik\pi/n}$`, r`$e^{2i\pi/k}$`, r`$e^{ik\pi/(2n)}$`, r`$e^{2ik\pi/n}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Somme de toutes les racines de l'unité`, prompt: r`Vrai ou faux : pour tout entier $n\ge2$, la somme de toutes les racines $n$-ièmes de l'unité est nulle. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Somme de $j$ et de son conjugué`, prompt: r`On pose $j=e^{2i\pi/3}$. Calculer $j+\overline j$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Somme des racines cinquièmes`, prompt: r`On pose $\omega=e^{2i\pi/5}$. La somme $1+\omega+\omega^2+\omega^3+\omega^4$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\omega$`, r`$5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme des puissances d'une racine`, prompt: r`Soit $\omega=e^{2i\pi/5}$. Calculer $\omega+\omega^2+\omega^3+\omega^4$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Somme des puissances paires`, prompt: r`On pose $\omega=e^{2i\pi/6}$. La somme $\sum_{k=0}^{5}\omega^{2k}$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés des racines de l'unité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $n\ge2$, les racines $n$-ièmes de l'unité sont les nombres $e^{2ik\pi/n}$ pour $k=0,\dots,n-1$.`, r`Pour tout entier $n\ge2$, la somme de toutes les racines $n$-ièmes de l'unité est nulle.`, r`Les racines quatrièmes de l'unité sont $1$, $i$, $-1$ et $-i$.`, r`Pour tout entier $n\ge2$, toutes les racines $n$-ièmes de l'unité sont des nombres réels.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Propriétés de $j=e^{2i\pi/3}$`, prompt: r`On pose $j=e^{2i\pi/3}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$j^2=\overline j$.`, r`$j^3=-1$.`, r`$1+j+j^2=0$.`, r`$|j|=1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Produit des racines de l'unité`, prompt: r`Pour $n\ge2$, le produit de toutes les racines $n$-ièmes de l'unité vaut :`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$(-1)^n$`, r`$(-1)^{n+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Racines réelles pour $n=2026$`, prompt: r`Pour $n=2026$, combien de racines $2026$-ièmes de l'unité sont des nombres réels ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Somme des puissances quatrièmes`, prompt: r`On pose $\omega=e^{2i\pi/12}$. La somme $\sum_{k=0}^{11}\omega^{4k}$ vaut :`, type: "qcm", options: [r`$0$`, r`$3$`, r`$4$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des carrés des racines`, prompt: r`Vrai ou faux : pour tout entier $n\ge2$, la somme des carrés de toutes les racines $n$-ièmes de l'unité est égale à $0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Synthèse sur les racines de l'unité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $n\ge2$, les racines $n$-ièmes de l'unité forment les sommets d'un polygone régulier inscrit dans le cercle unité.`, r`Pour tout entier $n\ge2$, tout entier $k_0$ non divisible par $n$ et $\omega=e^{2i\pi/n}$, on a $\sum_{k=0}^{n-1}(\omega^{k_0})^k=0$.`, r`Pour $n=6$, la somme des racines sixièmes de l'unité est nulle.`, r`Pour tout entier $n\ge2$, le produit de toutes les racines $n$-ièmes de l'unité est égal à $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p10-s7": [
    { title: r`Racines de $z^2+1=0$`, prompt: r`Les solutions dans $\mathbb C$ de l'équation $z^2+1=0$ sont :`, type: "qcm", options: [r`$\{i\}$`, r`$\{-i\}$`, r`$\{i,-i\}$`, r`$\{1,-1\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme des racines`, prompt: r`L'équation $z^2-2z+2=0$ admet deux solutions dans $\mathbb C$. Calculer leur somme.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Formule des racines dans $\mathbb C$`, prompt: r`Pour $a\ne0$, si $\delta^2=\Delta=b^2-4ac$, les racines de $az^2+bz+c=0$ sont :`, type: "qcm", options: [r`$\frac{-b\pm\delta}{2a}$`, r`$\frac{b\pm\delta}{2a}$`, r`$\frac{-b\pm\delta}{a}$`, r`$\frac{-b\pm\delta^2}{2a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Factorisation de $z^2+1$`, prompt: r`Vrai ou faux : dans $\mathbb C$, le polynôme $z^2+1$ se factorise en $(z-i)(z+i)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Module des racines de $z^2+4=0$`, prompt: r`L'équation $z^2+4=0$ admet deux solutions dans $\mathbb C$. Calculer le module de chacune d'elles.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Factorisation de $z^2+2z+2$`, prompt: r`La forme factorisée dans $\mathbb C$ du polynôme $z^2+2z+2$ est :`, type: "qcm", options: [r`$(z-1-i)(z-1+i)$`, r`$(z+1-i)(z+1+i)$`, r`$(z+1-i)(z-1+i)$`, r`$(z+1)^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des carrés des racines`, prompt: r`Les solutions de $z^2+z+1=0$ sont $z_1$ et $z_2$. Calculer $z_1^2+z_2^2$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Nombre de racines de $z^3=8$`, prompt: r`Dans $\mathbb C$, l'équation $z^3=8$ admet :`, type: "qcm", options: [r`$3$ solutions`, r`$2$ solutions`, r`$1$ solution`, r`$6$ solutions`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Théorème de d'Alembert-Gauss`, prompt: r`Vrai ou faux : dans $\mathbb C$, tout polynôme de degré au moins $1$ admet au moins une racine. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Somme des racines de $z^4+4=0$`, prompt: r`Le polynôme $z^4+4$ admet quatre racines dans $\mathbb C$. Calculer la somme de ces racines.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Racines de $z^3=8$`, prompt: r`Les solutions dans $\mathbb C$ de l'équation $z^3=8$ sont :`, type: "qcm", options: [r`$2$, $-1+i\sqrt3$ et $-1-i\sqrt3$`, r`$2$, $1+i\sqrt3$ et $1-i\sqrt3$`, r`$-2$, $1+i\sqrt3$ et $1-i\sqrt3$`, r`$2$, $1+i$ et $1-i$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme des modules des racines`, prompt: r`Les solutions de $z^3=8$ sont $z_1$, $z_2$ et $z_3$. Calculer $|z_1|+|z_2|+|z_3|$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Racines de $z^4+4=0$`, prompt: r`Les solutions dans $\mathbb C$ de l'équation $z^4+4=0$ sont :`, type: "qcm", options: [r`$i$, $-i$, $1$ et $-1$`, r`$1+i$, $1-i$, $2+i$ et $2-i$`, r`$-1+i$ et $-1-i$ seulement`, r`$1+i$, $1-i$, $-1+i$ et $-1-i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Formule et factorisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $a\ne0$, si $\delta^2=\Delta=b^2-4ac$, les racines de $az^2+bz+c$ sont $\frac{-b\pm\delta}{2a}$.`, r`Pour $a\ne0$, si $z_1$ et $z_2$ sont les racines de $az^2+bz+c$, alors $az^2+bz+c=a(z-z_1)(z-z_2)$.`, r`Le polynôme $z^2+1$ n'admet aucune racine dans $\mathbb C$.`, r`$z^3-8=(z-2)(z^2+2z+4)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Étude de $z^3-8$`, prompt: r`Parmi les affirmations suivantes sur le polynôme $z^3-8$, lesquelles sont vraies ?`, type: "multi", options: [r`$z^3-8=(z-2)(z^2+2z+4)$.`, r`$2$ est racine du polynôme $z^3-8$.`, r`Les solutions de $z^2+2z+4=0$ sont $-1+i\sqrt3$ et $-1-i\sqrt3$.`, r`Le polynôme $z^3-8$ admet une seule racine dans $\mathbb C$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Factorisation de $z^4+4$`, prompt: r`On factorise $z^4+4$ sous la forme $(z^2+az+b)(z^2-az+b)$. Le couple $(a,b)$ est :`, type: "qcm", options: [r`$(2,4)$`, r`$(1,2)$`, r`$(2,2)$`, r`$(4,2)$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Racine double et module`, prompt: r`Soit $a$ un nombre complexe. Le polynôme $z^2-2(1+i)z+a$ admet une racine double dans $\mathbb C$. Calculer $|a|$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Somme des inverses des racines`, prompt: r`On considère le polynôme $P(z)=z^3-8$. La somme des inverses des deux racines non réelles de $P$ vaut :`, type: "qcm", options: [r`$\frac12$`, r`$-\frac12$`, r`$\frac14$`, r`$-\frac14$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Conjugué d'une racine`, prompt: r`Vrai ou faux : si un polynôme à coefficients complexes admet une racine $z_0$, alors $\overline{z_0}$ est aussi racine de ce polynôme. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Synthèse sur les équations et factorisations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $a\ne0$, si $\delta^2=\Delta=b^2-4ac$, les racines de $az^2+bz+c$ sont $\frac{-b\pm\delta}{2a}$.`, r`$z^3-8=(z-2)(z^2+2z+4)$ et les racines de $z^2+2z+4$ sont $-1\pm i\sqrt3$.`, r`$z^4+4=(z+1-i)(z+1+i)(z-1-i)(z-1+i)$.`, r`Tout polynôme de degré $3$ à coefficients complexes admet trois racines réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p11-s0": [
    { title: r`Parties réelle et imaginaire de $3-5i$`, prompt: r`Pour $z=3-5i$, que valent $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ ?`, type: "qcm", options: [r`$\operatorname{Re}(z)=3$ et $\operatorname{Im}(z)=-5$`, r`$\operatorname{Re}(z)=3$ et $\operatorname{Im}(z)=5$`, r`$\operatorname{Re}(z)=-5$ et $\operatorname{Im}(z)=3$`, r`$\operatorname{Re}(z)=3-5i$ et $\operatorname{Im}(z)=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme de deux complexes`, prompt: r`Calculer la partie imaginaire de $(2+3i)+(4-5i)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Égalité de deux formes algébriques`, prompt: r`Vrai ou faux : deux nombres complexes $a+ib$ et $a'+ib'$ sont égaux si et seulement si $a=a'$ et $b=b'$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Puissance $i^{2027}$`, prompt: r`Que vaut $i^{2027}$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Puissance $i^7$`, prompt: r`Écrire $i^7$ sous la forme $a+ib$ et donner la valeur de $b$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Produit $(2+i)(3-2i)$`, prompt: r`Calculer $(2+i)(3-2i)$ et donner le résultat sous forme algébrique.`, type: "qcm", options: [r`$8+i$`, r`$7-i$`, r`$8-i$`, r`$7+i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inverse de $1+i$`, prompt: r`Écrire $\dfrac{1}{1+i}$ sous forme algébrique et donner sa partie imaginaire.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Quotient $\dfrac{1+2i}{3-i}$`, prompt: r`Quelle est la forme algébrique de $\dfrac{1+2i}{3-i}$ ?`, type: "qcm", options: [r`$0{,}1-0{,}7i$`, r`$-0{,}1+0{,}7i$`, r`$0{,}7+0{,}1i$`, r`$0{,}1+0{,}7i$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Règles de calcul dans $\mathbb{C}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous $z,w\in\mathbb{C}$, $(z+w)^2=z^2+2zw+w^2$.`, r`Pour tous $z,w\in\mathbb{C}$, $(z-w)(z+w)=z^2-w^2$.`, r`Pour tout entier $k$, $i^{4k}=1$.`, r`Pour tout $z\in\mathbb{C}$, $\operatorname{Re}(iz)=\operatorname{Im}(z)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Puissance $i^{2026}$`, prompt: r`Que vaut $i^{2026}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Puissance $(1+i)^8$`, prompt: r`Calculer $(1+i)^8$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Inverse de $2-3i$`, prompt: r`Quelle est la forme algébrique de $\dfrac{1}{2-3i}$ ?`, type: "qcm", options: [r`$\dfrac{2}{13}-\dfrac{3}{13}i$`, r`$\dfrac{2}{13}+\dfrac{3}{13}i$`, r`$-\dfrac{2}{13}+\dfrac{3}{13}i$`, r`$2+3i$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Partie imaginaire de $\dfrac{2+i}{1-2i}$`, prompt: r`Calculer la partie imaginaire de $\dfrac{2+i}{1-2i}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Calculs de puissances et d'inverses`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(1+i)^4=-4$.`, r`$\dfrac{1}{i}=-i$.`, r`Pour tout $z\ne0$, $\dfrac{1}{z}=\dfrac{\overline{z}}{\lvert z\rvert^2}$.`, r`Pour tout entier $k$, $i^{4k+2}=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Condition pour que $z^2$ soit réel`, prompt: r`On écrit $z=a+ib$ avec $a,b\in\mathbb{R}$. À quelle condition $z^2$ est-il un nombre réel ?`, type: "qcm", options: [r`$a=0$ uniquement`, r`$b=0$ uniquement`, r`$a=0$ ou $b=0$`, r`$a=b$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Puissance $(1+i)^{20}$`, prompt: r`Calculer $(1+i)^{20}$.`, type: "numeric", answer: { type: "numeric", value: -1024 }, difficulty: 4 },
    { title: r`Résolution de $(1+i)z=2-i$`, prompt: r`Quelle est la solution dans $\mathbb{C}$ de l'équation $(1+i)z=2-i$ ?`, type: "qcm", options: [r`$\dfrac12+\dfrac32i$`, r`$\dfrac12-\dfrac32i$`, r`$1-3i$`, r`$-\dfrac12-\dfrac32i$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Vraies affirmations sur la forme algébrique`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$a+ib=0$ si et seulement si $a=b=0$.`, r`$z^2=-1$ si et seulement si $z=i$ ou $z=-i$.`, r`Pour $z=a+ib$, $\operatorname{Re}((1+i)z)=a-b$.`, r`Pour $z=a+ib$, $\operatorname{Im}(iz)=b$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Partie imaginaire de $\dfrac{(2-i)^2}{1+i}$`, prompt: r`Calculer la partie imaginaire de $\dfrac{(2-i)^2}{1+i}$.`, type: "numeric", answer: { type: "numeric", value: -3.5 }, difficulty: 4 },
    { title: r`Simplification de $\dfrac{1+i}{1-i}$`, prompt: r`Que vaut $\dfrac{1+i}{1-i}$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p11-s1": [
    { title: r`Conjugué de $4-7i$`, prompt: r`Quel est le conjugué du nombre complexe $z=4-7i$ ?`, type: "qcm", options: [r`$4+7i$`, r`$4-7i$`, r`$-4+7i$`, r`$-4-7i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire du conjugué de $3+8i$`, prompt: r`Soit $z=3+8i$. Calculer la partie imaginaire de $\overline{z}$.`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 1 },
    { title: r`Conjugué du conjugué`, prompt: r`Vrai ou faux : pour tout nombre complexe $z$, on a $\overline{\overline{z}}=z$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Conjugué de $i$`, prompt: r`Que vaut $\overline{i}$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit $z\overline{z}$ pour $z=3+4i$`, prompt: r`Pour $z=3+4i$, calculer $z\overline{z}$.`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Conjugué d'une somme`, prompt: r`Pour $z,w\in\mathbb{C}$, que vaut $\overline{z+w}$ ?`, type: "qcm", options: [r`$\overline{z}+\overline{w}$`, r`$\overline{z}-\overline{w}$`, r`$-\overline{z}+\overline{w}$`, r`$z+w$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme $z+\overline{z}$ pour $z=2-5i$`, prompt: r`Pour $z=2-5i$, calculer la partie réelle de $z+\overline{z}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Conjugué de $z^2$ pour $z=1+2i$`, prompt: r`Pour $z=1+2i$, que vaut $\overline{z^2}$ ?`, type: "qcm", options: [r`$-3+4i$`, r`$3-4i$`, r`$-3-4i$`, r`$3+4i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés du conjugué`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous $z,w\in\mathbb{C}$ ?`, type: "multi", options: [r`$\overline{\overline{z}}=z$`, r`$\overline{z+w}=\overline{z}+\overline{w}$`, r`$\overline{zw}=\overline{z}\,\overline{w}$`, r`$\overline{z-w}=-\overline{z}+\overline{w}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie imaginaire de $\dfrac{z}{\overline{z}}$ pour $z=2+i$`, prompt: r`Pour $z=2+i$, calculer la partie imaginaire de $\dfrac{z}{\overline{z}}$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 2 },
    { title: r`Partie réelle de $\dfrac{\overline{z}}{z}$ pour $z=3+4i$`, prompt: r`Pour $z=3+4i$, calculer la partie réelle de $\dfrac{\overline{z}}{z}$.`, type: "numeric", answer: { type: "numeric", value: -0.28 }, difficulty: 3 },
    { title: r`Caractérisation des imaginaires purs`, prompt: r`Un nombre complexe $z$ est imaginaire pur si et seulement si :`, type: "qcm", options: [r`$\overline{z}=z$`, r`$\overline{z}=-z$`, r`$\overline{z}=iz$`, r`$\overline{z}=-iz$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Formules avec partie réelle et partie imaginaire`, prompt: r`Pour $z=a+ib$ avec $a,b\in\mathbb{R}$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\operatorname{Re}(z)=\dfrac{z+\overline{z}}{2}$`, r`$\operatorname{Im}(z)=\dfrac{z-\overline{z}}{2i}$`, r`$z+\overline{z}=2i\operatorname{Im}(z)$`, r`$z\overline{z}=a^2+b^2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Partie imaginaire de $\overline{z^2}$ pour $z=2+3i$`, prompt: r`Pour $z=2+3i$, calculer la partie imaginaire de $\overline{z^2}$.`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 3 },
    { title: r`Condition pour qu'un complexe soit réel`, prompt: r`Pour $z\in\mathbb{C}$, $z$ est réel si et seulement si :`, type: "qcm", options: [r`$\overline{z}=z$`, r`$\overline{z}=-z$`, r`$z=0$`, r`$\overline{z}=iz$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Partie réelle de $\dfrac{\overline{z}}{z}$ pour $z=2-i$`, prompt: r`Pour $z=2-i$, calculer la partie réelle de $\dfrac{\overline{z}}{z}$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 4 },
    { title: r`Égalité fausse avec le conjugué`, prompt: r`Pour tous $z,w\in\mathbb{C}$ avec $w\ne0$, laquelle des égalités suivantes est fausse ?`, type: "qcm", options: [r`$\overline{z+w}=\overline{z}+\overline{w}$`, r`$\overline{zw}=\overline{z}\,\overline{w}$`, r`$\overline{z-w}=\overline{z}+\overline{w}$`, r`$\overline{z/w}=\overline{z}/\overline{w}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Équation $z+2\overline{z}=6-3i$`, prompt: r`Soit $z\in\mathbb{C}$ vérifiant $z+2\overline{z}=6-3i$. Calculer la partie imaginaire de $z$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Propriétés de conjugaison`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$z\in\mathbb{R}$ si et seulement si $\overline{z}=z$.`, r`$z\in i\mathbb{R}$ si et seulement si $\overline{z}=-z$.`, r`Pour tout $z$, $z+\overline{z}=2i\operatorname{Im}(z)$.`, r`Pour tout $z$, $z\overline{z}=\lvert z\rvert^2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Conjugué de $z^2$ pour $z=2+i$`, prompt: r`Pour $z=2+i$, que vaut $\overline{z}^2$ ?`, type: "qcm", options: [r`$3+4i$`, r`$3-4i$`, r`$5-4i$`, r`$5+4i$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p11-s2": [
    { title: r`Module de $3+4i$`, prompt: r`Quel est le module du nombre complexe $z=3+4i$ ?`, type: "qcm", options: [r`$25$`, r`$\sqrt{7}$`, r`$5$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Module de $-6+8i$`, prompt: r`Calculer le module de $z=-6+8i$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Positivité du module`, prompt: r`Vrai ou faux : pour tout $z\in\mathbb{C}$, on a $\lvert z\rvert\ge0$ et $\lvert z\rvert=0$ si et seulement si $z=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Module de $1-i$`, prompt: r`Quel est le module de $z=1-i$ ?`, type: "qcm", options: [r`$1$`, r`$\sqrt{2}$`, r`$2$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module au carré de $2-3i$`, prompt: r`Calculer $\lvert 2-3i\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Module du conjugué de $5-12i$`, prompt: r`Pour $z=5-12i$, que vaut $\lvert\overline{z}\rvert$ ?`, type: "qcm", options: [r`$5$`, r`$12$`, r`$169$`, r`$13$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Module de $(1+i)^2$`, prompt: r`Calculer $\lvert(1+i)^2\rvert$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Module du produit $(2+i)(1-2i)$`, prompt: r`Pour $z=2+i$ et $w=1-2i$, que vaut $\lvert zw\rvert$ ?`, type: "qcm", options: [r`$\sqrt{5}$`, r`$10$`, r`$5$`, r`$25$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés du module`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous $z,w\in\mathbb{C}$ ?`, type: "multi", options: [r`$\lvert\overline{z}\rvert=\lvert z\rvert$`, r`$\lvert z+w\rvert=\lvert z\rvert+\lvert w\rvert$`, r`$\lvert-z\rvert=\lvert z\rvert$`, r`$\lvert zw\rvert=\lvert z\rvert\,\lvert w\rvert$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Module au carré du quotient`, prompt: r`Pour $z=3+4i$ et $w=1+i$, calculer $\left\lvert\dfrac{z}{w}\right\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 12.5 }, difficulty: 2 },
    { title: r`Module au carré de $(1+i)(2-i)$`, prompt: r`Calculer $\lvert(1+i)(2-i)\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Inégalité reliant partie réelle et module`, prompt: r`Pour $z=a+ib$ avec $a,b\in\mathbb{R}$, laquelle des inégalités suivantes est toujours vraie ?`, type: "qcm", options: [r`$\lvert z\rvert\le\lvert\operatorname{Re}(z)\rvert$`, r`$\lvert\operatorname{Re}(z)\rvert\le\lvert z\rvert$`, r`$\lvert z\rvert^2=\operatorname{Re}(z)^2$`, r`$\lvert\operatorname{Im}(z)\rvert\ge\lvert z\rvert$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Puissance et inverse en module`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $z$, $\lvert z^2\rvert=\lvert z\rvert^2$.`, r`Pour tout $z\ne0$, $\left\lvert\dfrac1z\right\rvert=\dfrac1{\lvert z\rvert}$.`, r`Pour tous $z,w$, $\lvert z-w\rvert=\lvert z\rvert-\lvert w\rvert$.`, r`Pour tout $z$, $\lvert z\overline{z}\rvert=\lvert z\rvert^2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Module de l'inverse de $3+4i$`, prompt: r`Pour $z=3+4i$, calculer $\left\lvert\dfrac1z\right\rvert$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Somme des carrés des modules`, prompt: r`Pour $z=1+i$ et $w=1-i$, que vaut $\lvert z+w\rvert^2+\lvert z-w\rvert^2$ ?`, type: "qcm", options: [r`$4$`, r`$16$`, r`$8$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Partie réelle de $z\overline{w}$`, prompt: r`Pour $z=2+i$ et $w=1+3i$, calculer $\operatorname{Re}(z\overline{w})$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Cas d'égalité dans l'inégalité triangulaire`, prompt: r`Pour $z,w\in\mathbb{C}$ non nuls, à quelle condition a-t-on $\lvert z+w\rvert=\lvert z\rvert+\lvert w\rvert$ ?`, type: "qcm", options: [r`$z\overline{w}\in\mathbb{R}_+$`, r`$z\overline{w}$ est imaginaire pur`, r`$z=-w$`, r`$z\overline{w}\in\mathbb{R}_-$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Identité du parallélogramme`, prompt: r`Pour $z=1+i$ et $w=2-i$, calculer $\lvert z+w\rvert^2+\lvert z-w\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Identités et inégalités pour le module`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tous $z,w\in\mathbb{C}$ ?`, type: "multi", options: [r`$\lvert z+w\rvert^2+\lvert z-w\rvert^2=2(\lvert z\rvert^2+\lvert w\rvert^2)$`, r`$\bigl\lvert\lvert z\rvert-\lvert w\rvert\bigr\rvert\le\lvert z+w\rvert\le\lvert z\rvert+\lvert w\rvert$`, r`$\lvert z+w\rvert^2=\lvert z\rvert^2+\lvert w\rvert^2+2\operatorname{Re}(z\overline{w})$`, r`$\lvert z+w\rvert=\lvert z\rvert+\lvert w\rvert$ pour tous $z,w$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Reconnaître l'identité du parallélogramme`, prompt: r`Quelle égalité traduit l'identité du parallélogramme pour $z,w\in\mathbb{C}$ ?`, type: "qcm", options: [r`$\lvert z+w\rvert^2-\lvert z-w\rvert^2=2(\lvert z\rvert^2+\lvert w\rvert^2)$`, r`$\lvert z+w\rvert^2+\lvert z-w\rvert^2=\lvert z\rvert^2+\lvert w\rvert^2$`, r`$\lvert z+w\rvert^2=\lvert z\rvert^2+\lvert w\rvert^2$`, r`$\lvert z+w\rvert^2+\lvert z-w\rvert^2=2(\lvert z\rvert^2+\lvert w\rvert^2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p11-s3": [
    { title: r`Discriminant de $z^2-3z+2$`, prompt: r`Quel est le discriminant de l'équation $z^2-3z+2=0$ ?`, type: "qcm", options: [r`$-1$`, r`$9$`, r`$1$`, r`$17$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus grande racine de $z^2-5z+6=0$`, prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2-5z+6=0$ et donner sa plus grande racine réelle.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Racines conjuguées lorsque $\Delta<0$`, prompt: r`Vrai ou faux : si $\Delta<0$ pour une équation du second degré à coefficients réels, ses deux solutions dans $\mathbb{C}$ sont conjuguées. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Résolution de $z^2+1=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2+1=0$ ?`, type: "qcm", options: [r`$1$ et $-1$`, r`$i$ et $-i$`, r`$0$`, r`$i$ uniquement`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des racines de $z^2-4z+1=0$`, prompt: r`Sans résoudre, calculer la somme des racines de l'équation $z^2-4z+1=0$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Discriminant de $z^2+2z+5$`, prompt: r`Quel est le discriminant de l'équation $z^2+2z+5=0$ ?`, type: "qcm", options: [r`$-16$`, r`$16$`, r`$-4$`, r`$24$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Produit des racines de $2z^2-3z+1=0$`, prompt: r`Sans résoudre, calculer le produit des racines de l'équation $2z^2-3z+1=0$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Racines de $z^2-2z+2=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-2z+2=0$ ?`, type: "qcm", options: [r`$-1\pm i$`, r`$\pm i$`, r`$1\pm i$`, r`$2\pm i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Équations à racines non réelles`, prompt: r`Parmi les équations suivantes, lesquelles possèdent deux solutions non réelles conjuguées dans $\mathbb{C}$ ?`, type: "multi", options: [r`$z^2+1=0$`, r`$z^2-2z+2=0$`, r`$z^2-4=0$`, r`$z^2+2z+5=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Racine double de $z^2-6z+9=0$`, prompt: r`Quelle est la racine double de l'équation $z^2-6z+9=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Somme des carrés des racines de $z^2-2z+4=0$`, prompt: r`Soit $z_1$ et $z_2$ les racines dans $\mathbb{C}$ de $z^2-2z+4=0$. Calculer $z_1^2+z_2^2$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Résolution de $z^2-2z+4=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-2z+4=0$ ?`, type: "qcm", options: [r`$-1\pm i\sqrt3$`, r`$1\pm i\sqrt3$`, r`$2\pm i\sqrt3$`, r`$1\pm2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés quand $\Delta<0$`, prompt: r`Soit $az^2+bz+c=0$ une équation du second degré à coefficients réels, avec $a\ne0$ et $\Delta<0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle possède deux racines conjuguées non réelles.`, r`La somme des racines vaut $-\dfrac{b}{a}$.`, r`Le produit des racines vaut $\dfrac{c}{a}$.`, r`Ses deux racines sont réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Module au carré des racines de $z^2-4z+5=0$`, prompt: r`Pour l'équation $z^2-4z+5=0$, calculer le module au carré de chacune de ses racines dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Reconnaître une racine double`, prompt: r`Parmi les équations suivantes, laquelle possède une racine double dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$z^2-4=0$`, r`$z^2+4=0$`, r`$z^2-2z+4=0$`, r`$z^2-4z+4=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Module des racines de $z^2-2z+4=0$`, prompt: r`Pour l'équation $z^2-2z+4=0$, calculer le module de chacune de ses racines dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Factorisation de $z^2-2z+2$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^2-2z+2$ ?`, type: "qcm", options: [r`$(z+1-i)(z+1+i)$`, r`$(z-i)(z+i)$`, r`$(z-1-i)(z-1+i)$`, r`$(z-1-i)^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme des cubes des racines de $z^2-2z+4=0$`, prompt: r`Soit $z_1$ et $z_2$ les racines dans $\mathbb{C}$ de $z^2-2z+4=0$. Calculer $z_1^3+z_2^3$.`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 4 },
    { title: r`Bilan sur le second degré réel`, prompt: r`Parmi les affirmations suivantes sur $az^2+bz+c=0$ avec $a,b,c\in\mathbb{R}$ et $a\ne0$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\Delta>0$, l'équation possède deux racines réelles distinctes.`, r`Si $\Delta=0$, l'équation possède une racine double égale à $-\dfrac{b}{2a}$.`, r`Si $\Delta<0$, l'équation possède deux racines conjuguées non réelles.`, r`Pour tout $\Delta$, la somme des racines vaut $\dfrac{b}{a}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des racines de $2z^2+3z-5=0$`, prompt: r`Quelle est la somme des racines de l'équation $2z^2+3z-5=0$ ?`, type: "qcm", options: [r`$\dfrac32$`, r`$\dfrac52$`, r`$-\dfrac52$`, r`$-\dfrac32$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p11-s4": [
    { title: r`Racines carrées de $-4$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=-4$ ?`, type: "qcm", options: [r`$\pm2$`, r`$\pm2i$`, r`$2i$ uniquement`, r`$\pm4i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle d'une racine de $3+4i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=3+4i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Nombre de racines carrées`, prompt: r`Vrai ou faux : tout nombre complexe non nul $\alpha$ admet exactement deux racines carrées dans $\mathbb{C}$, opposées l'une de l'autre. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Formule pour $x^2$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=a+ib$ non nul. Quelle est l'expression de $x^2$ ?`, type: "qcm", options: [r`$\dfrac{\lvert\alpha\rvert-a}{2}$`, r`$\lvert\alpha\rvert+a$`, r`$\dfrac{\lvert\alpha\rvert+a}{2}$`, r`$\dfrac{\lvert\alpha\rvert}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Partie imaginaire d'une racine de $8+6i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=8+6i$ avec $x>0$. Calculer $y$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Racines carrées de $5-12i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=5-12i$ ?`, type: "qcm", options: [r`$\pm(3+2i)$`, r`$\pm(3-2i)$`, r`$\pm(2-3i)$`, r`$\pm(2+3i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie imaginaire d'une racine de $-3+4i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=-3+4i$ avec $y>0$. Calculer $y$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Racines carrées de $-5+12i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=-5+12i$ ?`, type: "qcm", options: [r`$\pm(3+2i)$`, r`$\pm(3-2i)$`, r`$\pm(2+3i)$`, r`$\pm(2-3i)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés des racines carrées`, prompt: r`Parmi les affirmations suivantes sur les racines carrées d'un complexe non nul $\alpha$, lesquelles sont vraies ?`, type: "multi", options: [r`Les deux racines carrées de $\alpha$ sont opposées.`, r`Si $z$ est racine carrée de $\alpha$, alors $-z$ l'est aussi.`, r`Si $\alpha<0$, ses racines carrées sont $\pm i\sqrt{-\alpha}$.`, r`Si $\alpha>0$, ses racines carrées sont $\pm i\sqrt{\alpha}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie réelle d'une racine de $7+24i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=7+24i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Partie réelle d'une racine de $-7+24i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=-7+24i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Reconnaître une racine carrée de $15+8i$`, prompt: r`Lequel des nombres suivants est une racine carrée de $\alpha=15+8i$ ?`, type: "qcm", options: [r`$4-i$`, r`$1+4i$`, r`$4+i$`, r`$3+2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Formules des parties réelle et imaginaire`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=a+ib$ non nul. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$x^2=\dfrac{\lvert\alpha\rvert+a}{2}$`, r`$y^2=\dfrac{\lvert\alpha\rvert-a}{2}$`, r`Le signe de $xy$ est celui de $b$.`, r`Le signe de $xy$ est celui de $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Partie réelle d'une racine de $-15+8i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=-15+8i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Repérer une affirmation fausse`, prompt: r`Parmi les affirmations suivantes sur les racines carrées d'un nombre complexe non nul $\alpha$, laquelle est fausse ?`, type: "qcm", options: [r`Les deux racines carrées de $\alpha$ ont une somme nulle.`, r`Si $\alpha>0$, ses racines carrées sont $\pm\sqrt{\alpha}$.`, r`Si $\alpha<0$, ses racines carrées sont $\pm i\sqrt{-\alpha}$.`, r`Pour tout $\alpha$ non réel, ses deux racines carrées sont conjuguées.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle d'une racine de $9-40i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=9-40i$ avec $x>0$. Calculer $x$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Choix d'une racine lorsque $b>0$`, prompt: r`Soit $\alpha=a+ib$ non nul avec $b>0$, et $z=x+iy$ une de ses racines carrées. Comment reconnaître la racine dont les parties réelle et imaginaire sont de même signe ?`, type: "qcm", options: [r`Elle vérifie $xy>0$.`, r`Elle vérifie $xy<0$.`, r`Elle vérifie $x>0$ uniquement.`, r`Elle vérifie $y<0$ uniquement.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Partie imaginaire d'une racine de $3-4i$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=3-4i$ avec $x>0$. Calculer $y$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Relations entre $x$, $y$ et $\alpha$`, prompt: r`Soit $z=x+iy$ une racine carrée de $\alpha=a+ib$ non nul. Quelles égalités sont vraies ?`, type: "multi", options: [r`$x^2+y^2=\lvert\alpha\rvert$`, r`$x^2-y^2=a$`, r`$2xy=b$`, r`$x^2+y^2=a$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Racines carrées de $-8+6i$`, prompt: r`Quelles sont les racines carrées dans $\mathbb{C}$ du nombre $\alpha=-8+6i$ ?`, type: "qcm", options: [r`$\pm(3+i)$`, r`$\pm(3-i)$`, r`$\pm(1-3i)$`, r`$\pm(1+3i)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p11-s5": [
    { title: r`Somme des racines de $z^2-(3+2i)z+(1-i)=0$`, prompt: r`Sans résoudre, calculer la somme des racines dans $\mathbb{C}$ de l'équation $z^2-(3+2i)z+(1-i)=0$.`, type: "qcm", options: [r`$-3-2i$`, r`$3+2i$`, r`$2+3i$`, r`$3-2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie imaginaire du produit des racines`, prompt: r`Pour l'équation $2z^2+(1-i)z+3i=0$, calculer la partie imaginaire du produit de ses deux racines dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Racine double lorsque $\Delta=0$`, prompt: r`Vrai ou faux : pour $az^2+bz+c=0$ avec $a\ne0$, si $\Delta=b^2-4ac=0$, alors l'équation possède une racine double égale à $-\dfrac{b}{2a}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Racine double de $z^2-2iz-1=0$`, prompt: r`Quelle est la racine double dans $\mathbb{C}$ de l'équation $z^2-2iz-1=0$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Racine réelle de $z^2-(1+i)z+i=0$`, prompt: r`Donner la racine réelle de l'équation $z^2-(1+i)z+i=0$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Discriminant de $z^2-iz+2=0$`, prompt: r`Quel est le discriminant dans $\mathbb{C}$ de l'équation $z^2-iz+2=0$ ?`, type: "qcm", options: [r`$-9$`, r`$9$`, r`$-7$`, r`$7$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Partie imaginaire du produit des racines`, prompt: r`Pour l'équation $(1+i)z^2-2z+(3-i)=0$, calculer la partie imaginaire du produit de ses deux racines dans $\mathbb{C}$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Racines de $z^2-(2+i)z+2i=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-(2+i)z+2i=0$ ?`, type: "qcm", options: [r`$2$ et $-i$`, r`$-2$ et $i$`, r`$2$ et $i$`, r`$1$ et $2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Relations de Viète à coefficients complexes`, prompt: r`Pour $az^2+bz+c=0$ avec $a,b,c\in\mathbb{C}$ et $a\ne0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des racines vaut $-\dfrac{b}{a}$.`, r`Le produit des racines vaut $\dfrac{c}{a}$.`, r`On peut factoriser $az^2+bz+c=a(z-z_1)(z-z_2)$.`, r`Si $\Delta=0$, les deux racines sont distinctes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Module de la racine non réelle de $z^2-(2+i)z+2i=0$`, prompt: r`L'équation $z^2-(2+i)z+2i=0$ a pour racines $2$ et $i$. Calculer le module de la racine non réelle.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Racine de partie réelle $2$ dans $z^2-3z+3+i=0$`, prompt: r`L'équation $z^2-3z+3+i=0$ a pour racines $1+i$ et $2-i$. Donner la partie imaginaire de la racine dont la partie réelle vaut $2$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Résolution de $z^2-z+1+i=0$`, prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2-z+1+i=0$ ?`, type: "qcm", options: [r`$1+i$ et $-i$`, r`$1-i$ et $i$`, r`$1-i$ et $-i$`, r`$1+i$ et $i$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Racines carrées de $-3-4i$`, prompt: r`Parmi les nombres suivants, lesquels vérifient $\delta^2=-3-4i$ ?`, type: "multi", options: [r`$1-2i$`, r`$-1+2i$`, r`$1+2i$`, r`$-1-2i$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Somme des modules au carré`, prompt: r`L'équation $z^2-z+1+i=0$ a pour racines $1-i$ et $i$. Calculer la somme des carrés de leurs modules.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Factorisation de $z^2-(2+i)z+2i$`, prompt: r`Quelle est la factorisation dans $\mathbb{C}$ du polynôme $z^2-(2+i)z+2i$ ?`, type: "qcm", options: [r`$(z+2)(z-i)$`, r`$(z-2)(z+i)$`, r`$(z-2i)(z-1)$`, r`$(z-2)(z-i)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Écart entre les racines de $z^2-(3+i)z+2+2i=0$`, prompt: r`L'équation $z^2-(3+i)z+2+2i=0$ a pour racines $2$ et $1+i$. Calculer $\lvert z_1-z_2\rvert^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Racine carrée du discriminant $-2i$`, prompt: r`Le discriminant de l'équation $z^2-(3+i)z+2+2i=0$ vaut $\Delta=-2i$. Lequel des nombres suivants vérifie $\delta^2=\Delta$ ?`, type: "qcm", options: [r`$1+i$`, r`$1-i$`, r`$-1-i$`, r`$2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Racine de partie réelle $1$ dans $z^2-(1+3i)z-2+2i=0$`, prompt: r`L'équation $z^2-(1+3i)z+(-2+2i)=0$ a pour racines $1+i$ et $2i$. Donner la partie imaginaire de la racine dont la partie réelle vaut $1$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Équation $z^2-(2+i)z+2i=0$`, prompt: r`Parmi les affirmations suivantes sur l'équation $z^2-(2+i)z+2i=0$, lesquelles sont vraies ?`, type: "multi", options: [r`Son discriminant vaut $3-4i$.`, r`Ses racines sont $2$ et $i$.`, r`Elle se factorise en $(z-2)(z-i)$.`, r`Le produit de ses racines vaut $2+i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Formule des racines à coefficients complexes`, prompt: r`Soit $az^2+bz+c=0$ avec $a,b,c\in\mathbb{C}$, $a\ne0$, et $\Delta=b^2-4ac$. Si $\delta$ est une racine carrée de $\Delta$, quelles sont les solutions ?`, type: "qcm", options: [r`$\dfrac{b\pm\delta}{2a}$`, r`$\dfrac{-b\pm\delta}{a}$`, r`$\dfrac{-b\pm\delta^2}{2a}$`, r`$\dfrac{-b\pm\delta}{2a}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "exp-complexes-algebrique-p11-s6": [
    { title: r`Valeur de $\binom{5}{2}$`, prompt: r`Que vaut le coefficient binomial $\binom{5}{2}$ ?`, type: "qcm", options: [r`$10$`, r`$20$`, r`$5$`, r`$15$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des coefficients binomiaux pour $n=6$`, prompt: r`Calculer $\displaystyle\sum_{k=0}^{6}\binom{6}{k}$.`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 1 },
    { title: r`Symétrie des coefficients binomiaux`, prompt: r`Vrai ou faux : pour tous entiers $n$ et $k$ avec $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Valeur de $e^{i\pi}$`, prompt: r`Que vaut $e^{i\pi}$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$i$`, r`$-i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $\binom{7}{3}$`, prompt: r`Calculer le coefficient binomial $\binom{7}{3}$.`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 1 },
    { title: r`Coefficient de $z^3$ dans $(z+1)^5$`, prompt: r`Quel est le coefficient de $z^3$ dans le développement de $(z+1)^5$ ?`, type: "qcm", options: [r`$5$`, r`$20$`, r`$10$`, r`$15$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Coefficient de $z^2w^4$ dans $(z+w)^6$`, prompt: r`Quel est le coefficient de $z^2w^4$ dans le développement de $(z+w)^6$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Valeur de $\binom{8}{3}$`, prompt: r`Que vaut $\binom{8}{3}$ ?`, type: "qcm", options: [r`$56$`, r`$28$`, r`$70$`, r`$336$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Identités binomiales`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous entiers $0\le k\le n$ ?`, type: "multi", options: [r`$\binom{n}{k}=\binom{n}{n-k}$`, r`$\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$`, r`$\displaystyle\sum_{k=0}^{n}\binom{n}{k}=2^n$`, r`$\binom{n}{k}=\dfrac{n!}{k!(n-k+1)!}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Module de $e^{5i\pi/7}$`, prompt: r`Calculer le module de $e^{5i\pi/7}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Partie réelle de $e^{i\pi/3}$`, prompt: r`Calculer la partie réelle de $e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Formule de Moivre pour $n=2$`, prompt: r`Pour $\theta\in\mathbb{R}$, à quoi est égal $(\cos\theta+i\sin\theta)^2$ ?`, type: "qcm", options: [r`$\cos^2\theta+i\sin^2\theta$`, r`$\cos(2\theta)+i\sin(2\theta)$`, r`$\cos(2\theta)-i\sin(2\theta)$`, r`$2\cos\theta+2i\sin\theta$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Racines quatrièmes de l'unité`, prompt: r`Parmi les nombres suivants, lesquels sont des racines quatrièmes de l'unité ?`, type: "multi", options: [r`$1$`, r`$-1$`, r`$e^{i\pi/4}$`, r`$i$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme des racines cinquièmes de l'unité`, prompt: r`Calculer la somme $\omega_0+\omega_1+\omega_2+\omega_3+\omega_4$ des racines cinquièmes de l'unité.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Argument d'un produit`, prompt: r`Pour $z,z'$ non nuls, que vaut $\arg(zz')$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\arg(z)-\arg(z')$`, r`$2(\arg(z)+\arg(z'))$`, r`$\arg(z)\arg(z')$`, r`$\arg(z)+\arg(z')$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Puissance sixième de $e^{i\pi/6}$`, prompt: r`Calculer $\left(e^{i\pi/6}\right)^6$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Formule d'Euler pour le cosinus`, prompt: r`Pour $\theta\in\mathbb{R}$, quelle égalité donne $\cos\theta$ en fonction de $e^{i\theta}$ et $e^{-i\theta}$ ?`, type: "qcm", options: [r`$\cos\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$`, r`$\cos\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2}$`, r`$\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}{2i}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Produit des racines cubiques de l'unité`, prompt: r`On note $\omega_0$, $\omega_1$ et $\omega_2$ les trois racines cubiques de l'unité. Calculer le produit $\omega_0\omega_1\omega_2$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Formules d'Euler et module`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout $\theta\in\mathbb{R}$ ?`, type: "multi", options: [r`$\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$\sin\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$`, r`$e^{i\theta}=\cos\theta+i\sin\theta$`, r`$\lvert e^{i\theta}\rvert=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Repérer une affirmation fausse sur les racines de l'unité`, prompt: r`Parmi les affirmations suivantes sur les racines $n$-ièmes de l'unité ($n\ge2$), laquelle est fausse ?`, type: "qcm", options: [r`Il y en a exactement $n$ distinctes.`, r`Leur somme est nulle.`, r`$z^n-1=\displaystyle\prod_{k=0}^{n-1}(z-\omega_k)$.`, r`Leur produit vaut toujours $1$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
};

export const solutions: Record<string, string[]> = {
  "exp-complexes-algebrique-p0-s0": [
    r`**Étape 1 — Calculer chaque puissance de $i$.**
On sait que $i^2=-1$ et que $i^4=(i^2)^2=(-1)^2=1$.

**Étape 2 — Additionner.**
On obtient $i^2+i^4=-1+1=0$. On peut aussi écrire $i^2+i^4=-1+1=0$ en regroupant les termes réels. On retiendra que $i^2=-1$ et $i^4=1$ sont deux résultats de base : toute puissance de $i$ se ramène à l'un des quatre nombres $1$, $i$, $-1$ ou $-i$.

**Étape 3 — Conclure.**
La valeur cherchée est 0.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la définition de $i$.**
Le nombre $i$ est défini comme un nombre complexe dont le carré vaut $-1$. On a donc $i^2=-1$.

**Étape 2 — Identifier la proposition.**
Cette valeur correspond à la proposition B. La proposition A donne $1$, la proposition C donne $i$ et la proposition D donne $-i$ ; aucune de ces valeurs n'est le carré de $i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Utiliser une propriété des réels.**
Pour tout nombre réel $x$, le carré $x^2$ est positif ou nul : $x^2\ge0$. Il ne peut donc pas être égal à $-1$.

**Étape 2 — Conclure pour l'équation.**
L'équation $x^2=-1$ n'a aucune solution dans $\mathbb{R}$. C'est précisément pour lui donner une solution que l'on introduit le nombre complexe $i$, qui vérifie $i^2=-1$.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : l'équation $x^2=-1$ n'a aucune solution réelle.`,
    r`**Étape 1 — Identifier la forme algébrique.**
Le nombre $z=2+9i$ est écrit sous la forme $a+ib$ avec $a=2$ et $b=9$, deux nombres réels.

**Étape 2 — Lire la partie imaginaire.**
Par définition, la partie imaginaire est le réel $b$ placé devant $i$. Ici $b=9$, donc $\operatorname{Im}(z)=9$. Attention, la partie imaginaire est un nombre réel, pas le terme $9i$.

**Étape 3 — Conclure.**
La valeur cherchée est 9.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Rappeler la forme algébrique.**
Un nombre complexe $z$ est réel si et seulement si sa partie imaginaire est nulle, c'est-à-dire s'il peut s'écrire $z=a+0i$ avec $a$ réel.

**Étape 2 — Examiner les propositions.**
Le nombre $-7$ s'écrit $-7+0i$ : il est réel, ce qui correspond à la proposition C. Les nombres $2+3i$, $5i$ et $1-i$ ont respectivement pour parties imaginaires $3$, $5$ et $-1$, toutes non nulles.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-7$ ».`,
    r`**Étape 1 — Décomposer l'exposant par 4.**
On sait que $i^4=1$, donc les puissances de $i$ se répètent tous les quatre rangs. En divisant $2026$ par $4$, on obtient $2026=4\times506+2$.

**Étape 2 — Calculer la puissance.**
Ainsi $i^{2026}=i^{4\times506+2}=(i^4)^{506}\times i^2=1^{506}\times(-1)=-1$. On peut vérifier que $i^{2024}=(i^4)^{506}=1$, puis que $i^{2026}=i^{2024}\times i^2=1\times(-1)=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Se souvenir de la définition.**
Le nombre $i$ est introduit précisément pour que son carré soit égal à $-1$. La relation fondamentale est donc $i^2=-1$.

**Étape 2 — Identifier la proposition.**
Cette égalité correspond à la proposition A. La proposition B est fausse car $i^2=-1\ne1$, la proposition C est fausse car $i\ne-1$ et la proposition D est fausse car $i^2=-1\ne i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $i^2=-1$ ».`,
    r`**Étape 1 — Énoncer la définition de $\mathbb{C}$.**
Par construction, tout élément $z$ de $\mathbb{C}$ s'écrit sous la forme $z=a+ib$, où $a$ et $b$ sont deux nombres réels. Cette écriture est appelée forme algébrique de $z$.

**Étape 2 — Vérifier sur des exemples.**
Ainsi $3-4i$ s'écrit avec $a=3$ et $b=-4$, et $5i$ s'écrit $0+5i$ avec $a=0$ et $b=5$. Tous les nombres complexes admettent bien une telle écriture.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : tout nombre complexe $z$ peut s'écrire $z=a+ib$ avec $a$ et $b$ réels.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la définition du nombre $i$, qui vérifie $i^2=-1$. B est vraie : tout élément de $\mathbb{C}$ s'écrit $a+ib$ avec $a$ et $b$ réels.

**Étape 2 — Vérifier C et D.**
C est fausse : $i$ n'est pas réel, car son carré vaut $-1$, qui est strictement négatif. D est vraie : dans $\mathbb{R}$, le carré de tout réel est positif ou nul, ce qui justifie justement que $-1$ n'a pas de racine carrée réelle.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $i^2=-1$ », la proposition B : « tout nombre complexe s'écrit $a+ib$ avec $a,b\in\mathbb{R}$ » et la proposition D : « le carré d'un nombre réel est positif ou nul ».`,
    r`**Étape 1 — Rappeler la définition d'un imaginaire pur.**
Un nombre complexe $z=a+ib$ est imaginaire pur lorsque sa partie réelle est nulle, c'est-à-dire lorsque $z=ib$ avec $b$ réel. Il appartient alors à $i\mathbb{R}$.

**Étape 2 — Examiner les propositions.**
Le nombre $2i$ s'écrit $0+2i$ : sa partie réelle est nulle, c'est donc un imaginaire pur, ce qui correspond à la proposition D. Les nombres $3$ et $1+i$ ont une partie réelle non nulle, et $-1-i$ a pour partie réelle $-1\ne0$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2i$ ».`,
    r`**Étape 1 — Développer le produit.**
On a $z=(2+i)(3-4i)=2\times3-2\times4i+3i-4i^2$. Comme $i^2=-1$, le dernier terme vaut $-4\times(-1)=4$.

**Étape 2 — Regrouper partie réelle et partie imaginaire.**
Ainsi $z=6-8i+3i+4=10-5i$. La partie réelle est $10$ et la partie imaginaire est $-5$. On peut vérifier que la partie imaginaire du produit vaut aussi $2\times(-4)+1\times3=-8+3=-5$.

**Étape 3 — Conclure.**
La valeur cherchée est $-5$.

> **Conclusion.** La valeur cherchée est $\boxed{-5}$.`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
L'équation $x^2+1=0$ équivaut à $x^2=-1$. Or le carré d'un réel est positif ou nul, donc cette équation n'a aucune solution réelle.

**Étape 2 — Résoudre dans $\mathbb{C}$.**
Dans $\mathbb{C}$, on a $i^2=-1$ et $(-i)^2=i^2=-1$. Les nombres $i$ et $-i$ sont donc deux solutions de l'équation, qui sont distinctes. Cela correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « elle n'a aucune solution dans $\mathbb{R}$ mais possède deux solutions dans $\mathbb{C}$ ».`,
    r`**Étape 1 — Comparer les deux ensembles.**
L'ensemble $\mathbb{R}$ est contenu dans $\mathbb{C}$ : tout nombre réel $a$ s'écrit $a+0i$, qui est bien un nombre complexe de partie imaginaire nulle.

**Étape 2 — Reconnaître la forme algébrique.**
Par exemple, $5=5+0i$ et $-2=-2+0i$. La réciproque est fausse : $i$ appartient à $\mathbb{C}$ mais n'appartient pas à $\mathbb{R}$, car $i^2=-1<0$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\mathbb{R}\subset\mathbb{C}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : dans $\mathbb{R}$, tout carré est positif ou nul, donc $x^2=-1$ n'a pas de solution réelle. B est vraie : $i^2=-1$, donc $i$ est bien solution de l'équation $z^2=-1$.

**Étape 2 — Vérifier C et D.**
C est vraie : c'est le théorème de d'Alembert-Gauss, admis dans le cours, qui affirme que tout polynôme de degré $n\ge1$ à coefficients complexes admet au moins une racine. D est fausse : $\mathbb{C}$ ne possède pas d'ordre total compatible avec les opérations.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'équation $x^2=-1$ n'a pas de solution réelle », la proposition B : « $i$ est solution de l'équation $z^2=-1$ » et la proposition C : « tout polynôme de degré $n\ge1$ à coefficients complexes admet au moins une racine ».`,
    r`**Étape 1 — Développer le produit.**
On a $z=(2+3i)(1-2i)=2-4i+3i-6i^2$. Or $i^2=-1$, donc $-6i^2=6$.

**Étape 2 — Regrouper les termes.**
Ainsi $z=2-4i+3i+6=8-i$. La partie réelle de $z$ est donc $8$, et sa partie imaginaire vaut $-1$. Comme cette partie imaginaire est non nulle, le nombre $z$ n'est pas réel. On peut vérifier le développement terme à terme : $2\times1=2$, $2\times(-2i)=-4i$, $3i\times1=3i$ et $3i\times(-2i)=-6i^2=6$, d'où $2-4i+3i+6=8-i$.

**Étape 3 — Conclure.**
La valeur cherchée est 8.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Calculer $(1+i)^2$ et $(1-i)^2$.**
On a $(1+i)^2=1+2i+i^2=1+2i-1=2i$. De même, $(1-i)^2=1-2i+i^2=-2i$.

**Étape 2 — Élever au carré pour obtenir la puissance quatrième.**
Ainsi $(1+i)^4=(2i)^2=4i^2=-4$ et $(1-i)^4=(-2i)^2=4i^2=-4$.

**Étape 3 — Additionner et conclure.**
On obtient $(1+i)^4+(1-i)^4=-4-4=-8$. Le résultat est un nombre réel négatif, ce qui montre qu'une somme de puissances de nombres complexes peut être réelle.

> **Conclusion.** La valeur cherchée est $\boxed{-8}$.`,
    r`**Étape 1 — Utiliser le discriminant.**
Soit $az^2+bz+c=0$ une équation du second degré à coefficients réels avec $a\ne0$. Son discriminant $\Delta=b^2-4ac$ est un nombre réel.

**Étape 2 — Distinguer les signes de $\Delta$.**
Si $\Delta\ge0$, l'équation possède des solutions réelles. Si $\Delta<0$, elle possède deux solutions complexes non réelles, par exemple $x^2+1=0$ admet $i$ et $-i$. Dans tous les cas, elle admet au moins une solution dans $\mathbb{C}$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « au moins une solution ».`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons qu'il existe un ordre total compatible avec l'addition et la multiplication sur $\mathbb{C}$. On pourrait alors comparer $i$ et $0$ : soit $i\ge0$, soit $i\le0$.

**Étape 2 — Obtenir une contradiction dans chaque cas.**
Si $i\ge0$, en multipliant par $i\ge0$ on obtient $i^2\ge0$, soit $-1\ge0$, ce qui est faux. Si $i\le0$, alors $-i\ge0$, et en multipliant par $-i\ge0$ on obtient $(-i)^2\ge0$, soit encore $-1\ge0$, contradiction.

**Étape 3 — Répondre.**
Un tel ordre n'existe pas, la réponse est négative.

> **Conclusion.** La réponse est « non » : on ne peut pas définir sur $\mathbb{C}$ un ordre total compatible avec l'addition et la multiplication.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $(1+i)^2=1+2i+i^2=2i$. B est vraie : $2026=4\times506+2$, donc $i^{2026}=i^2=-1$.

**Étape 2 — Vérifier C et D.**
C est vraie : $(2+i)(2-i)=2^2-i^2=4-(-1)=5$. D est fausse : $i$ n'est pas un nombre réel, puisque son carré vaut $-1<0$.

**Étape 3 — Conclure.**
Les égalités A, B et C sont correctes, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(1+i)^2=2i$ », la proposition B : « $i^{2026}=-1$ » et la proposition C : « $(2+i)(2-i)=5$ ».`,
    r`**Étape 1 — Calculer $(1+i)^4$.**
On a $(1+i)^2=2i$, donc $(1+i)^4=(2i)^2=4i^2=-4$.

**Étape 2 — Élever au carré une seconde fois.**
Ainsi $(1+i)^8=((1+i)^4)^2=(-4)^2=16$. On peut vérifier par un autre chemin : comme $(1+i)^2=2i$, on a $(1+i)^8=((1+i)^2)^4=(2i)^4=16i^4=16$. On peut contrôler ce résultat avec la forme algébrique de $(1+i)^2$ : $(1+i)^8=(2i)^4=2^4 i^4=16\times1=16$.

**Étape 3 — Conclure.**
La valeur cherchée est 16.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
  ],
  "exp-complexes-algebrique-p1-s0": [
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans l'écriture $z=a+ib$, le nombre $a$ est le terme sans $i$ et $b$ est le coefficient de $i$. Pour $z=5-2i$, on a donc $a=5$ et $b=-2$.

**Étape 2 — Calculer la somme demandée.**
On obtient $a+b=5+(-2)=3$. On peut vérifier que $5-2i$ s'écrit bien $5+(-2)i$. Le signe moins fait partie du coefficient $b$ : on a $b=-2$ et non $b=2$.

**Étape 3 — Conclure.**
La valeur cherchée est 3.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la définition de $\mathbb{C}$.**
L'ensemble $\mathbb{C}$ contient $\mathbb{R}$ et contient un élément $i$ vérifiant $i^2=-1$. C'est donc $\mathbb{C}$ qui contient à la fois les réels et le nombre $i$.

**Étape 2 — Écarter les autres propositions.**
$\mathbb{R}$ ne contient pas $i$, car $i^2=-1<0$ ; $\mathbb{Q}$ ne contient ni $i$ ni tous les réels ; $i\mathbb{R}$ ne contient pas $\mathbb{R}$. La proposition C est donc la seule correcte.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathbb{C}$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Par définition, $\mathbb{C}$ est un ensemble qui contient $\mathbb{R}$ et qui possède un élément $i$ tel que $i^2=-1$. Le nombre $i$ est donc un élément de $\mathbb{C}$.

**Étape 2 — Distinguer réel et complexe.**
On a $i\notin\mathbb{R}$, puisque le carré d'un réel est positif ou nul alors que $i^2=-1$. Cela ne l'empêche pas d'appartenir à $\mathbb{C}$, qui contient des nombres non réels.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : le nombre $i$ appartient à l'ensemble $\mathbb{C}$.`,
    r`**Étape 1 — Lire la forme algébrique.**
Le nombre $z=-3+7i$ s'écrit $z=a+ib$ avec $a=-3$ et $b=7$. Le réel $b$ est le coefficient placé devant $i$.

**Étape 2 — Vérifier.**
On a bien $-3+7i=-3+i\times7$ : le réel $b$ vaut donc $7$, et non $7i$. La partie imaginaire est toujours un nombre réel. Ainsi $z$ s'écrit avec $a=-3$ et $b=7$.

**Étape 3 — Conclure.**
La valeur cherchée est 7.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Relire la définition.**
La définition de $\mathbb{C}$ affirme que $\mathbb{C}$ est muni d'opérations prolongeant celles de $\mathbb{R}$, qu'il contient un élément $i$ tel que $i^2=-1$ et que tout élément s'écrit $a+ib$ avec $a,b$ réels.

**Étape 2 — Identifier la proposition.**
L'affirmation « $\mathbb{C}$ contient $i$ et $i^2=-1$ » correspond à la proposition B. La proposition A contredit le fait que $\mathbb{R}\subset\mathbb{C}$, la proposition C donne un mauvais carré et la proposition D contredit l'écriture algébrique.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{C}$ contient $i$ et $i^2=-1$ ».`,
    r`**Étape 1 — Soustraire partie réelle et partie imaginaire.**
On a $z=(3+2i)-(1-4i)=3+2i-1+4i$. En regroupant les termes réels et les termes en $i$, on obtient $z=(3-1)+(2+4)i=2+6i$.

**Étape 2 — Identifier $a$ et $b$.**
Ainsi $a=2$ et $b=6$, donc $a+b=2+6=8$. On peut vérifier que $z=2+6i$. Le résultat a pour partie réelle $2$ et pour partie imaginaire $6$.

**Étape 3 — Conclure.**
La valeur cherchée est 8.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Développer par distributivité.**
On a $i(2-3i)=2i-3i^2$. La multiplication par $i$ se distribue sur les deux termes.

**Étape 2 — Remplacer $i^2$ par $-1$.**
Comme $i^2=-1$, on obtient $2i-3\times(-1)=2i+3=3+2i$. Cette forme correspond à la proposition A. Les autres propositions sont obtenues en se trompant sur le signe de $i^2$ ou sur la partie réelle.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $3+2i$ ».`,
    r`**Étape 1 — Utiliser l'inclusion $\mathbb{R}\subset\mathbb{C}$.**
Par définition, $\mathbb{C}$ contient $\mathbb{R}$ et prolonge les opérations de $\mathbb{R}$. Pour tout réel $a$, le nombre $a$ s'identifie donc au complexe $a+0i$.

**Étape 2 — Vérifier sur un exemple.**
Par exemple, $5=5+0i$ et $-3=-3+0i$. La partie imaginaire est nulle, mais le nombre appartient bien à $\mathbb{C}$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : tout réel $a$ s'écrit $a+0i$ dans $\mathbb{C}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : $\mathbb{C}$ contient $\mathbb{R}$. B est vraie : les opérations de $\mathbb{C}$ prolongent celles de $\mathbb{R}$. C est vraie : il existe $i\in\mathbb{C}$ tel que $i^2=-1$.

**Étape 2 — Réfuter D.**
D est fausse : dans l'écriture $z=a+ib$, les nombres $a$ et $b$ doivent être des réels, et non des complexes quelconques. C'est précisément cette exigence qui donne son sens à la forme algébrique.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathbb{C}$ contient $\mathbb{R}$ », la proposition B : « les opérations $+$ et $\times$ de $\mathbb{C}$ prolongent celles de $\mathbb{R}$ » et la proposition C : « il existe $i\in\mathbb{C}$ tel que $i^2=-1$ ».`,
    r`**Étape 1 — Développer le produit.**
On a $(1+2i)(3-i)=1\times3-1\times i+2i\times3-2i\times i=3-i+6i-2i^2$.

**Étape 2 — Simplifier avec $i^2=-1$.**
Comme $i^2=-1$, on obtient $3+5i+2=5+5i$, ce qui correspond à la proposition B. La proposition A oublie le terme réel $2$, la proposition C donne un signe faux sur la partie imaginaire et la proposition D est incorrecte.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $5+5i$ ».`,
    r`**Étape 1 — Développer le carré.**
On utilise l'identité remarquable $(a+b)^2=a^2+2ab+b^2$ avec $a=2$ et $b=3i$. On obtient $(2+3i)^2=4+12i+9i^2$.

**Étape 2 — Remplacer $i^2$ par $-1$.**
Ainsi $(2+3i)^2=4+12i-9=-5+12i$. La partie réelle est donc $-5$, et la partie imaginaire vaut $12$. On peut contrôler le signe du double produit : $2\times2\times3i=12i$ est positif.

**Étape 3 — Conclure.**
La valeur cherchée est $-5$.

> **Conclusion.** La valeur cherchée est $\boxed{-5}$.`,
    r`**Étape 1 — Calculer $(1+i)^2$.**
On a $(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Calculer $(1-i)^2$.**
De même, $(1-i)^2=1-2i+i^2=1-2i-1=-2i$. En additionnant, on obtient $(1+i)^2+(1-i)^2=2i-2i=0$, ce qui correspond à la proposition D. Les parties imaginaires s'opposent et les parties réelles s'annulent.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Relire la définition de $\mathbb{C}$.**
La définition énonce que tout élément $z$ de $\mathbb{C}$ s'écrit $z=a+ib$ avec $a$ et $b$ réels. C'est la propriété fondamentale qui permet ensuite de définir parties réelle et imaginaire.

**Étape 2 — Appliquer à un exemple.**
Ainsi $z=4-7i$ s'écrit avec $a=4$ et $b=-7$, et $z=5i$ s'écrit avec $a=0$ et $b=5$. Il n'existe aucun nombre complexe qui échapperait à cette écriture.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : d'après la définition de $\mathbb{C}$, tout $z\in\mathbb{C}$ s'écrit $a+ib$ avec $a,b\in\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : $3-4i=3+(-4)i$, avec $a=3$ et $b=-4$ réels. B est vraie : $\sqrt2$ est réel, donc $\sqrt2=\sqrt2+0i$. C est vraie : $i^2=-1$, qui s'écrit $-1+0i$.

**Étape 2 — Réfuter D.**
D est fausse : $i$ n'est pas un nombre réel, car son carré vaut $-1$, strictement négatif. Il appartient à $\mathbb{C}$ mais pas à $\mathbb{R}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3-4i$ s'écrit $3+(-4)i$ », la proposition B : « $\sqrt2$ s'écrit $\sqrt2+0i$ » et la proposition C : « $i^2$ s'écrit $-1+0i$ ».`,
    r`**Étape 1 — Calculer le premier produit.**
On a $(1+i)(2-i)=2-i+2i-i^2=2+i+1=3+i$.

**Étape 2 — Multiplier par $1+2i$.**
On obtient $(3+i)(1+2i)=3+6i+i+2i^2=3+7i-2=1+7i$. La partie réelle est donc $1$, et la partie imaginaire vaut $7$. La partie réelle demandée est le terme sans $i$, c'est-à-dire $1$. On peut vérifier que les termes en $i^2$ donnent bien un nombre réel : $2i^2=-2$.

**Étape 3 — Conclure.**
La valeur cherchée est 1.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $(1+i)^2$ et $(1+i)^4$.**
On a $(1+i)^2=1+2i+i^2=2i$, donc $(1+i)^4=(2i)^2=4i^2=-4$.

**Étape 2 — Décomposer l'exposant $2026$.**
On écrit $2026=4\times506+2$. Ainsi $(1+i)^{2026}=((1+i)^4)^{506}(1+i)^2=(-4)^{506}\times2i=2\times4^{506}i$.

**Étape 3 — Lire la partie réelle et conclure.**
Ce nombre est un imaginaire pur, donc sa partie réelle est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Développer le produit.**
On a $(a+ib)(a-ib)=a^2-aib+iba-ib\times ib$. Les termes $-aib$ et $iba$ s'annulent.

**Étape 2 — Simplifier le dernier terme.**
Il reste $a^2-(ib)^2=a^2-i^2b^2$. Comme $i^2=-1$, on obtient $a^2+b^2$, ce qui correspond à la proposition B. La proposition A est le début du carré $(a+ib)^2$ et les propositions C et D sont fausses.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $a^2+b^2$ ».`,
    r`**Étape 1 — Utiliser la stabilité par produit.**
Par définition, $\mathbb{C}$ est muni d'une multiplication qui prolonge celle de $\mathbb{R}$. Le produit de deux éléments de $\mathbb{C}$ est donc encore un élément de $\mathbb{C}$.

**Étape 2 — Vérifier par le calcul.**
Si $z=a+ib$ et $w=c+id$ avec $a,b,c,d$ réels, alors $zw=(ac-bd)+i(ad+bc)$. Les nombres $ac-bd$ et $ad+bc$ sont réels, donc $zw$ est bien de la forme $A+iB$ avec $A,B\in\mathbb{R}$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : le produit de deux éléments de $\mathbb{C}$ appartient toujours à $\mathbb{C}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $(1+i)^2=1+2i+i^2=2i$. B est vraie : $(2-i)(2+i)=2^2-i^2=4+1=5$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $i^4=(i^2)^2=(-1)^2=1$. D est fausse : $2026=4\times506+2$, donc $i^{2026}=i^2=-1$, et non $i$.

**Étape 3 — Conclure.**
Les égalités A, B et C sont correctes, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(1+i)^2=2i$ », la proposition B : « $(2-i)(2+i)=5$ » et la proposition C : « $i^4=1$ ».`,
    r`**Étape 1 — Calculer $(2-i)^2$.**
On a $(2-i)^2=4-4i+i^2=4-4i-1=3-4i$.

**Étape 2 — Élever au carré.**
Ainsi $(2-i)^4=(3-4i)^2=9-24i+16i^2=9-24i-16=-7-24i$. On peut aussi écrire $(2-i)^4=((2-i)^2)^2$, ce qui redonne le même résultat. La partie imaginaire vaut $-24$, mais seule la partie réelle $-7$ est demandée.

**Étape 3 — Lire la partie réelle et conclure.**
La partie réelle de $-7-24i$ est $-7$.

> **Conclusion.** La valeur cherchée est $\boxed{-7}$.`,
  ],
  "exp-complexes-algebrique-p1-s1": [
    r`**Étape 1 — Appliquer l'unicité de la forme algébrique.**
On a $a+3i=5+bi$. En identifiant les parties réelles et imaginaires, on obtient $a=5$ et $b=3$.

**Étape 2 — Calculer la somme.**
Ainsi $a+b=5+3=8$. On peut vérifier que $5+3i$ est bien égal à $5+3i$ avec $a=5$ et $b=3$. On peut aussi écrire l'égalité sous la forme $(a-5)+i(3-b)=0$, ce qui impose $a-5=0$ et $3-b=0$.

**Étape 3 — Conclure.**
La valeur cherchée est 8.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Analyser l'égalité obtenue.**
Si $a+ib=a'+ib'$, alors $a-a'=i(b'-b)$. Si $b'\ne b$, on peut diviser par le réel non nul $b'-b$ et obtenir $i=\frac{a-a'}{b'-b}$.

**Étape 2 — Reconnaître une contradiction.**
Le membre de droite est le quotient de deux nombres réels, donc un nombre réel. Ainsi $i$ serait réel. Or le carré de tout réel est positif ou nul, alors que $i^2=-1<0$. C'est impossible, ce qui correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « car le membre de droite est réel alors que $i$ ne l'est pas ».`,
    r`**Étape 1 — Écrire $0$ sous forme algébrique.**
Le nombre $0$ s'écrit $0+0i$. L'égalité $a+ib=0$ devient donc $a+ib=0+0i$ avec $a,b\in\mathbb{R}$.

**Étape 2 — Appliquer l'unicité.**
Par unicité de la forme algébrique, on identifie $a=0$ et $b=0$. La réciproque est évidente : si $a=b=0$, alors $a+ib=0$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : si $a+ib=0$ avec $a,b\in\mathbb{R}$, alors $a=0$ et $b=0$.`,
    r`**Étape 1 — Identifier parties réelle et imaginaire.**
On a $(x-2)+i(y+1)=3+2i$. Par unicité, on obtient $x-2=3$ et $y+1=2$.

**Étape 2 — Résoudre le système.**
La première équation donne $x=5$ et la seconde donne $y=1$. Ainsi $x+y=5+1=6$. On peut vérifier que $(5-2)+i(1+1)=3+2i$. La résolution se fait composante par composante, car les parties réelle et imaginaire sont des réels.

**Étape 3 — Conclure.**
La valeur cherchée est 6.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Écrire $4-7i$ sous la forme $a+ib$.**
On a $4-7i=4+(-7)i$. En comparant avec $a+ib$, on obtient $a=4$ et $b=-7$.

**Étape 2 — Identifier le couple.**
Le couple cherché est donc $(4,-7)$, ce qui correspond à la proposition B. La proposition A donne $4+7i$, les propositions C et D ont une partie réelle négative.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $(4,-7)$ ».`,
    r`**Étape 1 — Développer le produit.**
On a $(a+ib)(1+i)=a+ai+ib+bi^2=(a-b)+i(a+b)$, puisque $i^2=-1$.

**Étape 2 — Identifier avec $3-i$.**
L'égalité $(a-b)+i(a+b)=3-i$ donne le système $a-b=3$ et $a+b=-1$. En additionnant, $2a=2$, donc $a=1$, puis $b=-2$. Ainsi $a+b=-1$. On peut vérifier le produit : $(1-2i)(1+i)=1+i-2i-2i^2=1-i+2=3-i$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Énoncer le théorème d'unicité.**
Pour tous réels $a,b,a',b'$, on a $a+ib=a'+ib'$ si et seulement si $a=a'$ et $b=b'$. C'est le théorème d'unicité de la forme algébrique.

**Étape 2 — Identifier la proposition.**
Cette équivalence correspond à la proposition B. La proposition A change le signe de $b'$, la proposition C ne conserve que la somme des parties et la proposition D mélange les rôles de $a$ et $b$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $a=a'$ et $b=b'$ ».`,
    r`**Étape 1 — Écrire le membre de droite sous forme algébrique.**
Le nombre $3$ s'écrit $3+0i$. L'égalité $a+ib=3$ devient donc $a+ib=3+0i$.

**Étape 2 — Appliquer l'unicité.**
En identifiant les parties imaginaires, on obtient $b=0$. On identifie aussi $a=3$, mais seule la nullité de $b$ est demandée.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : si $a+ib=3$ avec $a,b\in\mathbb{R}$, alors $b=0$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : $a+ib=0+0i$ donne $a=0$ et $b=0$ par unicité. B est vraie : $i$ n'est pas réel, car $i^2=-1<0$. C est vraie : c'est précisément le théorème d'unicité de la forme algébrique.

**Étape 2 — Réfuter D.**
D est fausse : si $a+ib=a'+ib'$, l'unicité impose $a=a'$ et $b=b'$. Il est donc impossible d'avoir simultanément $a\ne a'$ et $b\ne b'$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a+ib=0$ équivaut à $a=0$ et $b=0$ », la proposition B : « $i$ n'est pas un nombre réel » et la proposition C : « si $a+ib=a'+ib'$ alors $a=a'$ et $b=b'$ ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
L'égalité $(a+1)+i(b-2)=3-i=3+(-1)i$ donne, par unicité, $a+1=3$ et $b-2=-1$.

**Étape 2 — Résoudre.**
On obtient $a=2$ et $b=1$, ce qui correspond à la proposition D. On peut vérifier que $(2+1)+i(1-2)=3-i$. L'identification des parties réelle et imaginaire fournit directement ces deux équations.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $a=2$ et $b=1$ ».`,
    r`**Étape 1 — Développer le carré.**
On a $(x+iy)^2=x^2+2ixy+i^2y^2=(x^2-y^2)+2ixy$. L'égalité avec $3+4i$ donne $x^2-y^2=3$ et $2xy=4$.

**Étape 2 — Calculer $x^2+y^2$.**
On remarque que $(x^2+y^2)^2=(x^2-y^2)^2+(2xy)^2=3^2+4^2=9+16=25$. Comme $x^2+y^2\ge0$, on obtient $x^2+y^2=5$. On peut vérifier avec $x=2$ et $y=1$ : $(2+i)^2=3+4i$.

**Étape 3 — Conclure.**
La valeur cherchée est 5.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Écrire le système.**
L'égalité $a+ib=(b-1)+i(a+2)$ donne, par unicité, $a=b-1$ et $b=a+2$.

**Étape 2 — Chercher une solution.**
En remplaçant $b$ par $a+2$ dans la première équation, on obtient $a=(a+2)-1=a+1$, soit $0=1$. C'est impossible.

**Étape 3 — Conclure.**
Le système n'admet aucune solution, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « aucune solution ».`,
    r`**Étape 1 — Écrire $0$ sous forme algébrique.**
On a $(a+2)+i(b-3)=0=0+0i$. Par unicité de la forme algébrique, on obtient $a+2=0$ et $b-3=0$.

**Étape 2 — Résoudre.**
On en déduit $a=-2$ et $b=3$. La réciproque est immédiate : $(-2+2)+i(3-3)=0$. L'unicité s'applique bien car $a+2$ et $b-3$ sont deux nombres réels.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : si $a,b\in\mathbb{R}$ vérifient $(a+2)+i(b-3)=0$, alors $a=-2$ et $b=3$.`,
    r`**Étape 1 — Identifier les parties.**
L'égalité $(a-1)+i(b+2)=2a+i(3-b)$ donne, par unicité, le système $a-1=2a$ et $b+2=3-b$.

**Étape 2 — Résoudre et reconnaître les systèmes équivalents.**
La première équation donne $a=-1$. La seconde donne $2b=1$, donc $b=\frac12$. Les systèmes A, B et C traduisent bien ces deux équations. Le système D est faux.

**Étape 3 — Conclure.**
Les systèmes A, B et C sont équivalents, D est faux.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a-1=2a$ et $b+2=3-b$ », la proposition B : « $a=-1$ et $b=\frac12$ » et la proposition C : « $a=-1$ et $2b=1$ ».`,
    r`**Étape 1 — Développer le produit.**
On a $(x+iy)(1-i)=x-xi+iy-i^2y=(x+y)+i(y-x)$.

**Étape 2 — Identifier avec $2i$.**
L'égalité $(x+y)+i(y-x)=0+2i$ donne $x+y=0$ et $y-x=2$. En remplaçant $y=x+2$, on obtient $2x+2=0$, donc $x=-1$ et $y=1$. On peut vérifier que pour ces valeurs, $(x+y)+i(y-x)=0+2i=2i$. Le nombre $x+y$ est déjà le membre de gauche de la première équation, qui vaut $0$ par identification.

**Étape 3 — Conclure.**
La somme $x+y$ vaut $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier les parties.**
On a $(x+iy)^2=(x^2-y^2)+2ixy=5+12i$, donc $x^2-y^2=5$ et $2xy=12$, soit $xy=6$.

**Étape 2 — Calculer $x^2+y^2$ puis $x+y$.**
On a $(x^2+y^2)^2=(x^2-y^2)^2+(2xy)^2=5^2+12^2=169$, donc $x^2+y^2=13$. Alors $(x+y)^2=x^2+y^2+2xy=13+12=25$. Comme $x>0$ et $xy=6>0$, on a $y>0$, donc $x+y=5$.

**Étape 3 — Conclure.**
La valeur cherchée est 5.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Développer $z^2$.**
Pour $z=a+ib$, on a $z^2=(a^2-b^2)+2abi$. La partie imaginaire de $z^2$ est donc $2ab$.

**Étape 2 — Utiliser l'hypothèse.**
Dire que $z^2$ est réel signifie que sa partie imaginaire est nulle, donc $2ab=0$, c'est-à-dire $a=0$ ou $b=0$. Si $b=0$, $z$ est réel ; si $a=0$, $z$ est imaginaire pur.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $z$ est réel ou imaginaire pur ».`,
    r`**Étape 1 — Supposer deux écritures.**
Supposons que $z=a+ib=a'+ib'$ avec $a,b,a',b'\in\mathbb{R}$ et $(a,b)\ne(a',b')$.

**Étape 2 — Appliquer le théorème d'unicité.**
Le théorème affirme que $a+ib=a'+ib'$ entraîne $a=a'$ et $b=b'$. Les deux couples sont donc égaux, ce qui contredit l'hypothèse $(a,b)\ne(a',b')$.

**Étape 3 — Répondre.**
Un nombre complexe ne peut pas s'écrire de deux façons différentes, la réponse est négative.

> **Conclusion.** La réponse est « non » : un nombre complexe $z$ ne peut pas s'écrire de deux façons différentes $z=a+ib=a'+ib'$ avec $(a,b)\ne(a',b')$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $i$ n'est pas réel, car $i^2=-1<0$. B est vraie : $a+ib=0$ s'écrit $a+ib=0+0i$, donc $a=0$ et $b=0$ par unicité.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est le théorème d'unicité de la forme algébrique. D est fausse : si $b\ne b'$, alors les parties imaginaires sont différentes, donc $a+ib\ne a'+ib'$ quels que soient $a$ et $a'$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $i\notin\mathbb{R}$ », la proposition B : « $a+ib=0$ implique $a=0$ et $b=0$ » et la proposition C : « si $a+ib=a'+ib'$ alors $a=a'$ et $b=b'$ ».`,
    r`**Étape 1 — Simplifier le produit.**
On a $(x+iy)(x-iy)=x^2-(iy)^2=x^2-i^2y^2=x^2+y^2$. L'égalité donnée devient donc $x^2+y^2=25$.

**Étape 2 — Utiliser la somme $x+y$.**
On sait que $(x+y)^2=x^2+y^2+2xy$. En remplaçant, on obtient $7^2=25+2xy$, soit $49=25+2xy$.

**Étape 3 — Résoudre et conclure.**
Ainsi $2xy=49-25=24$, donc $xy=12$. On peut vérifier avec $x=4$ et $y=3$ : on a $x^2+y^2=16+9=25$ et $x+y=7$, d'où $xy=12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
  ],
  "exp-complexes-algebrique-p1-s2": [
    r`**Étape 1 — Écrire $z$ sous la forme $a+ib$.**
Le nombre $z=7-4i$ s'écrit $z=7+(-4)i$, avec $a=7$ et $b=-4$ deux nombres réels.

**Étape 2 — Lire la partie réelle.**
Par définition, $\operatorname{Re}(z)=a$. Ici $\operatorname{Re}(z)=7$, tandis que $\operatorname{Im}(z)=b=-4$. Attention, la partie imaginaire est le réel $-4$ et non le terme $-4i$.

**Étape 3 — Conclure.**
La partie réelle demandée est 7.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler la définition.**
Si $z=a+ib$ avec $a$ et $b$ réels, alors la partie réelle de $z$ est $a$ et sa partie imaginaire est $b$ : on note $\operatorname{Re}(z)=a$ et $\operatorname{Im}(z)=b$.

**Étape 2 — Comparer les propositions.**
La partie imaginaire est donc le réel $b$, ce qui correspond à la proposition B. La proposition A donne la partie réelle, la proposition C donne le terme $ib$ qui n'est pas réel en général et la proposition D donne l'opposé.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $b$ ».`,
    r`**Étape 1 — Déterminer la partie imaginaire.**
On écrit $5-8i=5+(-8)i$. Avec $a=5$ et $b=-8$, on obtient $\operatorname{Im}(5-8i)=-8$.

**Étape 2 — Reconnaître la nature du nombre obtenu.**
Le nombre $-8$ est un nombre réel : on ne l'écrit pas $-8i$. Plus généralement, $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont toujours des nombres réels, par définition.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\operatorname{Im}(5-8i)=-8$ est un nombre réel.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $z=6+11i$, on lit directement $a=6$ et $b=11$.

**Étape 2 — Calculer la somme.**
On a $\operatorname{Re}(z)=a=6$ et $\operatorname{Im}(z)=b=11$. Leur somme vaut donc $\operatorname{Re}(z)+\operatorname{Im}(z)=6+11=17$. On vérifie que $z=6+11i$ s'écrit bien avec deux coefficients réels : $a=6\in\mathbb{R}$ et $b=11\in\mathbb{R}$.

**Étape 3 — Conclure.**
La valeur cherchée est 17.

> **Conclusion.** La valeur cherchée est $\boxed{17}$.`,
    r`**Étape 1 — Écrire $z$ sous la forme $a+ib$.**
On a $z=3-5i=3+(-5)i$, donc $a=3$ et $b=-5$.

**Étape 2 — Identifier la partie réelle.**
La partie réelle est $\operatorname{Re}(z)=a=3$, ce qui correspond à la proposition C. La proposition A donne la partie imaginaire $-5$, la proposition B est le nombre $z$ lui-même et la proposition D donne l'opposé de la partie imaginaire.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Calculer $z$ sous forme algébrique.**
On a $z=(2+3i)-(4-i)=2+3i-4+i$. En regroupant les termes réels et les termes en $i$, on obtient $z=(2-4)+(3+1)i=-2+4i$.

**Étape 2 — Lire la partie réelle.**
Avec $z=-2+4i$, on a $\operatorname{Re}(z)=-2$ et $\operatorname{Im}(z)=4$. On peut vérifier la soustraction en ajoutant $(4-i)$ des deux côtés : $(-2+4i)+(4-i)=2+3i$.

**Étape 3 — Conclure.**
La valeur cherchée est $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Utiliser l'écriture de $0$.**
Le nombre $0$ s'écrit $0+0i$. L'égalité $a+ib=0$ devient donc $a+ib=0+0i$.

**Étape 2 — Appliquer l'unicité de la forme algébrique.**
Par unicité, $a+ib=0+0i$ entraîne $a=0$ et $b=0$. La réciproque est évidente. La condition « $a=0$ ou $b=0$ » ne suffit pas : par exemple $1+0i=1\ne0$. La condition $a=b$ ne convient pas non plus.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $a=0$ et $b=0$ ».`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.**
Tout nombre complexe s'écrit $z=a+ib$ avec $a=\operatorname{Re}(z)$ et $b=\operatorname{Im}(z)$. Ici $a=0$ et $b=0$, donc $z=0+0i=0$.

**Étape 2 — Vérifier la réciproque.**
Si $z=0$, alors $z=0+0i$ donc $\operatorname{Re}(z)=0$ et $\operatorname{Im}(z)=0$ par unicité. L'équivalence est donc vraie dans les deux sens.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : si $\operatorname{Re}(z)=0$ et $\operatorname{Im}(z)=0$, alors $z=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : par définition, la partie réelle de $z=a+ib$ est $a$. B est vraie : la partie imaginaire de $z=a+ib$ est le réel $b$, et non le terme $ib$.

**Étape 2 — Vérifier C et D.**
C est fausse : $\operatorname{Im}(z)=b$ est un nombre réel, alors que $ib$ n'est pas réel en général. D est vraie : $z=0$ s'écrit $a+ib=0+0i$, donc $a=b=0$ par unicité de la forme algébrique, et la réciproque est immédiate.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Re}(z)=a$ », la proposition B : « $\operatorname{Im}(z)=b$ » et la proposition D : « $z=0$ équivaut à $a=b=0$ ».`,
    r`**Étape 1 — Développer le produit.**
On a $(1+i)(2-3i)=2-3i+2i-3i^2$. Comme $i^2=-1$, le dernier terme vaut $-3\times(-1)=3$.

**Étape 2 — Regrouper les termes.**
Ainsi $(1+i)(2-3i)=2-i+3=5-i$. La partie réelle est $5$ et la partie imaginaire est $-1$, ce qui correspond à la proposition A. La proposition B est une erreur de signe, la proposition C est la partie réelle et la proposition D est le coefficient de $i$ avant simplification.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-1$ ».`,
    r`**Étape 1 — Calculer $(2+i)^2$.**
On a $(2+i)^2=4+4i+i^2=4+4i-1=3+4i$.

**Étape 2 — Calculer $z$ puis sa partie imaginaire.**
Donc $z=(3+4i)-(3-i)=3+4i-3+i=5i$. La partie réelle de $z$ vaut $0$ et sa partie imaginaire vaut $5$. On peut vérifier que $(2+i)^2-(3-i)=5i$ en calculant séparément $(2+i)^2=3+4i$ et $(3-i)=3-i$, puis en soustrayant.

**Étape 3 — Conclure.**
La valeur cherchée est 5.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $z$.**
On a $z=(1+i)(1-i)=1-i+i-i^2=1-i^2$. Comme $i^2=-1$, on obtient $z=1+1=2$.

**Étape 2 — Lire les parties réelle et imaginaire.**
Ainsi $z=2+0i$, donc $\operatorname{Re}(z)=2$ et $\operatorname{Im}(z)=0$. Le couple cherché est $(2,0)$, ce qui correspond à la proposition B. La proposition A inverse les deux rôles et les propositions C et D sont fausses.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $(2,0)$ ».`,
    r`**Étape 1 — Déterminer la partie imaginaire.**
On écrit $2-7i=2+(-7)i$, donc $\operatorname{Im}(2-7i)=-7$.

**Étape 2 — Comparer avec $-7i$.**
Le nombre $-7$ est un réel, tandis que $-7i$ n'est pas réel puisque son carré vaut $(-7i)^2=49i^2=-49<0$. Les deux nombres sont donc différents : l'égalité proposée est fausse.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : $\operatorname{Im}(2-7i)=-7$, et non $-7i$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z=5-2i=5+(-2)i$, on a $a=5$ et $b=-2$. Donc $\operatorname{Re}(z)=5$ et $\operatorname{Im}(z)=-2$ : A et B sont vraies.

**Étape 2 — Réfuter C et D.**
C est fausse : la partie imaginaire est le réel $-2$, pas le terme $-2i$. D est fausse : la partie réelle vaut $5$ et non $-2$, qui est la partie imaginaire.

**Étape 3 — Conclure.**
Les égalités A et B sont vraies, C et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Re}(5-2i)=5$ » et la proposition B : « $\operatorname{Im}(5-2i)=-2$ ».`,
    r`**Étape 1 — Développer le produit.**
On a $z=(3+2i)(1-i)=3-3i+2i-2i^2=3-i+2=5-i$.

**Étape 2 — Calculer la différence demandée.**
Ainsi $\operatorname{Re}(z)=5$ et $\operatorname{Im}(z)=-1$. La différence vaut $\operatorname{Re}(z)-\operatorname{Im}(z)=5-(-1)=6$. Attention au signe : on retranche $-1$, ce qui revient à ajouter $1$.

**Étape 3 — Conclure.**
La valeur cherchée est 6.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Calculer $(1+i)^4$.**
On a $(1+i)^2=1+2i+i^2=2i$, donc $(1+i)^4=(2i)^2=4i^2=-4$.

**Étape 2 — Calculer $(2-i)^2$ et additionner.**
De même, $(2-i)^2=4-4i+i^2=4-4i-1=3-4i$. Ainsi $z=-4+(3-4i)=-1-4i$. Sa partie réelle est $-1$ et sa partie imaginaire est $-4$. On peut vérifier que la somme des parties réelles vaut $-4+3=-1$ et que la somme des parties imaginaires vaut $0+(-4)=-4$.

**Étape 3 — Conclure.**
La valeur cherchée est $-4$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Traduire les hypothèses.**
Écrivons $z=a+ib$ avec $a,b\in\mathbb{R}$. Alors $\operatorname{Re}(z)=a$ et $\operatorname{Im}(z)=b$. Les hypothèses deviennent $a=3b$ et $a-b=8$.

**Étape 2 — Résoudre le système.**
En remplaçant $a$ par $3b$ dans la seconde équation, on obtient $3b-b=8$, soit $2b=8$, donc $b=4$, puis $a=3\times4=12$.

**Étape 3 — Conclure.**
Ainsi $z=12+4i$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $z=12+4i$ ».`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.**
Tout nombre complexe s'écrit $z=a+ib$ avec $a=\operatorname{Re}(z)$ et $b=\operatorname{Im}(z)$. Ici, on a donc $a=5$ et $b=5$.

**Étape 2 — Former $z$.**
On obtient $z=5+5i$. La réciproque est immédiate : pour $z=5+5i$, on lit $\operatorname{Re}(z)=5$ et $\operatorname{Im}(z)=5$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : si $\operatorname{Re}(z)=5$ et $\operatorname{Im}(z)=5$, alors $z=5+5i$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : par définition, $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont les réels $a$ et $b$ de l'écriture $z=a+ib$. B est vraie : $z=0$ équivaut à $a+ib=0+0i$, donc à $a=0$ et $b=0$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $\operatorname{Re}(z)$ est un nombre réel, alors que $3i$ n'est pas réel. D est vraie : si $z=a+ib$ et $z'=a'+ib'$ avec $a=a'$ et $b=b'$, alors $z=a+ib=a'+ib'=z'$ par unicité de la forme algébrique.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont des nombres réels », la proposition B : « $z=0$ équivaut à $\operatorname{Re}(z)=0$ et $\operatorname{Im}(z)=0$ » et la proposition D : « si $\operatorname{Re}(z)=\operatorname{Re}(z')$ et $\operatorname{Im}(z)=\operatorname{Im}(z')$, alors $z=z'$ ».`,
    r`**Étape 1 — Calculer $(3+i)^2$.**
On a $(3+i)^2=9+6i+i^2=9+6i-1=8+6i$.

**Étape 2 — Calculer $(3+i)^4$.**
Ainsi $z=(3+i)^4=(8+6i)^2=64+96i+36i^2=64-36+96i=28+96i$. On lit $\operatorname{Re}(z)=28$ et $\operatorname{Im}(z)=96$. On peut contrôler le double produit : $2\times8\times6i=96i$, et le terme réel $8^2-6^2=64-36=28$.

**Étape 3 — Additionner et conclure.**
On obtient $\operatorname{Re}(z)+\operatorname{Im}(z)=28+96=124$.

> **Conclusion.** La valeur cherchée est $\boxed{124}$.`,
  ],
  "exp-complexes-algebrique-p1-s3": [
    r`**Étape 1 — Écrire $4$ sous forme algébrique.**
Tout réel $a$ s'écrit $a+0i$. Ici $4=4+0i$, que l'on peut aussi écrire $4+0\times i$.

**Étape 2 — Identifier $b$ par unicité.**
En comparant $4+bi$ et $4+0i$, l'unicité de la forme algébrique donne $b=0$. Le nombre $4$ a donc pour partie imaginaire $0$ : c'est un nombre réel.

**Étape 3 — Conclure.**
La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.**
On a $z=7i=0+7i$. Sa partie réelle est $0$ et sa partie imaginaire est $7$, qui est non nulle.

**Étape 2 — Utiliser la définition.**
Un nombre complexe est imaginaire pur si et seulement si sa partie réelle est nulle. C'est le cas ici, et $z\ne0$ puisque $\operatorname{Im}(z)=7\ne0$. Cela correspond à la proposition B. La proposition A est fausse car $z$ n'est pas réel, la proposition C oublie que $\operatorname{Re}(z)=0$ et la proposition D est contraire au calcul.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « imaginaire pur ».`,
    r`**Étape 1 — Lire les parties réelle et imaginaire.**
On écrit $-3i=0+(-3)i$. Ainsi $a=0$ et $b=-3$, donc $\operatorname{Re}(-3i)=0$ et $\operatorname{Im}(-3i)=-3$.

**Étape 2 — Appliquer la caractérisation.**
Un nombre complexe est imaginaire pur lorsque sa partie réelle est nulle. C'est bien le cas ici, et $-3i$ n'est pas réel car sa partie imaginaire $-3$ est non nulle.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $-3i$ est un nombre imaginaire pur, et plus précisément un imaginaire pur non nul.`,
    r`**Étape 1 — Traduire les deux conditions.**
Écrivons $z=a+ib$ avec $a,b\in\mathbb{R}$. Dire que $z$ est réel signifie $\operatorname{Im}(z)=b=0$. Dire que $z$ est imaginaire pur signifie $\operatorname{Re}(z)=a=0$.

**Étape 2 — Conclure pour $z$ puis vérifier.**
Les deux conditions réunies donnent $a=b=0$, donc $z=0+0i=0$. Réciproquement, $0$ est réel et imaginaire pur puisque $\operatorname{Re}(0)=\operatorname{Im}(0)=0$.

**Étape 3 — Conclure.**
La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la caractérisation d'un réel.**
Un nombre complexe $z=a+ib$ est réel si et seulement si sa partie imaginaire est nulle, c'est-à-dire $b=0$.

**Étape 2 — Examiner les propositions.**
Le nombre $-6$ s'écrit $-6+0i$ : sa partie imaginaire est $0$, c'est donc un réel, ce qui correspond à la proposition C. Les nombres $2i$, $1-3i$ et $5+i$ ont respectivement pour parties imaginaires $2$, $-3$ et $1$, toutes non nulles : ils ne sont pas réels.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-6$ ».`,
    r`**Étape 1 — Calculer $(1+i)^2$.**
On a $(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Simplifier $z$ et lire sa partie imaginaire.**
Ainsi $z=(1+i)^2+3i=2i+3i=5i$. La partie réelle de $z$ est $0$ et sa partie imaginaire est $5$. Le nombre $z$ est donc un imaginaire pur non nul. On peut vérifier que $(1+i)^2+3i=5i$ en écrivant $z=0+5i$.

**Étape 3 — Conclure.**
La valeur cherchée est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la définition.**
Si $z=a+ib$ avec $a,b\in\mathbb{R}$, alors $z$ est imaginaire pur si et seulement si $a=0$, c'est-à-dire $\operatorname{Re}(z)=0$. On a alors $z=ib$.

**Étape 2 — Comparer les propositions.**
La condition $\operatorname{Re}(z)=0$ correspond à la proposition D. La proposition A caractérise les réels, la proposition B est fausse par exemple pour $z=1+i$ qui n'est pas imaginaire pur, et la proposition C caractérise encore les réels.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\operatorname{Re}(z)=0$ ».`,
    r`**Étape 1 — Montrer l'unicité.**
Si $z=a+ib$ est réel, alors $b=0$. S'il est aussi imaginaire pur, alors $a=0$. Ainsi $z=0+0i=0$ : le seul candidat est $0$.

**Étape 2 — Vérifier que $0$ convient.**
Le nombre $0$ s'écrit $0+0i$ : il est réel, et sa partie réelle est nulle donc il est aussi imaginaire pur. C'est bien le seul nombre à la fois réel et imaginaire pur.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $0$ est l'unique nombre complexe à la fois réel et imaginaire pur.`,
    r`**Étape 1 — Tester A et B.**
A est vraie : $-4i=0+(-4)i$ a une partie réelle nulle, c'est un imaginaire pur. B est fausse : $3=3+0i$ a une partie imaginaire nulle, c'est un réel non nul.

**Étape 2 — Tester C et D.**
C est fausse : $2-2i$ a pour partie réelle $2\ne0$, il n'est pas imaginaire pur. D est vraie : $i^3=i^2\times i=-i$, qui a pour partie réelle $0$, donc $i^3$ est imaginaire pur.

**Étape 3 — Conclure.**
Les affirmations A et D sont vraies, B et C sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-4i$ » et la proposition D : « $i^3$ ».`,
    r`**Étape 1 — Lire les parties de $z$.**
Pour $z=4-9i=4+(-9)i$, on a $\operatorname{Re}(z)=4$ et $\operatorname{Im}(z)=-9$.

**Étape 2 — Utiliser le vocabulaire.**
Comme $\operatorname{Im}(z)=-9\ne0$, le nombre $z$ n'est pas réel : il appartient à $\mathbb{C}\setminus\mathbb{R}$. Comme $\operatorname{Re}(z)=4\ne0$, il n'est pas imaginaire pur. Cela correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{C}\setminus\mathbb{R}$ ».`,
    r`**Étape 1 — Développer le produit.**
On a $(2+i)(3-2i)=6-4i+3i-2i^2=6-i+2$, car $-2i^2=2$. Donc $(2+i)(3-2i)=8-i$.

**Étape 2 — Calculer $z$ puis sa partie imaginaire.**
Ainsi $z=(2+i)(3-2i)-6=8-i-6=2-i$. La partie réelle est $2$ et la partie imaginaire est $-1$. On peut vérifier le produit terme à terme : $2\times3=6$, $2\times(-2i)=-4i$, $i\times3=3i$ et $i\times(-2i)=2$, d'où $6-4i+3i+2=8-i$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $z$.**
On a $z=(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Identifier la nature de $z$.**
Ainsi $z=0+2i$ : sa partie réelle est nulle et sa partie imaginaire vaut $2\ne0$. Le nombre $z$ est donc un imaginaire pur non nul, ce qui correspond à la proposition A. Il n'est pas réel car $\operatorname{Im}(z)=2\ne0$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « imaginaire pur non nul ».`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.**
Le nombre $z=5i$ s'écrit $z=0+5i$. Sa partie réelle est donc nulle.

**Étape 2 — Utiliser la définition de $i\mathbb{R}$.**
L'ensemble $i\mathbb{R}$ est l'ensemble des nombres complexes de la forme $ib$ avec $b\in\mathbb{R}$. En prenant $b=5$, on obtient $ib=5i=z$, donc $z\in i\mathbb{R}$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $z=5i$ appartient à l'ensemble $i\mathbb{R}$ des imaginaires purs.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : $0=0+0i$ a une partie réelle et une partie imaginaire nulles. B est vraie : tout réel $a$ s'écrit $a+0i$, donc $\mathbb{R}\subset\mathbb{C}$. C est vraie : $\operatorname{Im}(3+4i)=4\ne0$, donc $3+4i$ est non réel.

**Étape 2 — Réfuter D.**
D est fausse : $i\in i\mathbb{R}$ puisque $i=1\times i$, mais $i\notin\mathbb{R}$ car $i^2=-1<0$. L'ensemble $i\mathbb{R}$ n'est donc pas contenu dans $\mathbb{R}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0$ est réel et imaginaire pur », la proposition B : « $\mathbb{R}\subset\mathbb{C}$ » et la proposition C : « $3+4i\in\mathbb{C}\setminus\mathbb{R}$ ».`,
    r`**Étape 1 — Développer $z$.**
On a $z=(x+2i)(1+i)=x+xi+2i+2i^2$. Comme $i^2=-1$, le dernier terme vaut $-2$. Ainsi $z=(x-2)+i(x+2)$.

**Étape 2 — Imposer la condition.**
Le nombre $z$ est imaginaire pur si et seulement si sa partie réelle est nulle, c'est-à-dire $x-2=0$. On obtient donc $x=2$. Pour cette valeur, $z=4i$, qui est bien imaginaire pur et non nul.

**Étape 3 — Conclure.**
La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $(1+i)^4$.**
On a $(1+i)^2=2i$, donc $(1+i)^4=(2i)^2=4i^2=-4$.

**Étape 2 — Calculer $(2+i)^2$ puis le produit.**
De même, $(2+i)^2=4+4i+i^2=3+4i$. Ainsi $z=-4(3+4i)=-12-16i$. Sa partie réelle est $-12$ et sa partie imaginaire est $-16$. On peut vérifier que $z=(-4)\times3+(-4)\times4i=-12-16i$ : la multiplication par le réel $-4$ distributive sur les deux termes.

**Étape 3 — Conclure.**
La valeur cherchée est $-12$.

> **Conclusion.** La valeur cherchée est $\boxed{-12}$.`,
    r`**Étape 1 — Développer $z^2$.**
Écrivons $z=a+ib$ avec $a,b\in\mathbb{R}$. Alors $z^2=(a^2-b^2)+2abi$. La partie imaginaire de $z^2$ est $2ab$ et sa partie réelle est $a^2-b^2$.

**Étape 2 — Traduire l'hypothèse.**
Dire que $z^2$ est imaginaire pur signifie que sa partie réelle est nulle : $a^2-b^2=0$, soit $a^2=b^2$. Cela équivaut à $a=b$ ou $a=-b$, c'est-à-dire $\operatorname{Re}(z)=\operatorname{Im}(z)$ ou $\operatorname{Re}(z)=-\operatorname{Im}(z)$, ce qui correspond à la proposition D. Les propositions A et B ne donnent que des cas particuliers.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\operatorname{Re}(z)=\operatorname{Im}(z)$ ou $\operatorname{Re}(z)=-\operatorname{Im}(z)$ ».`,
    r`**Étape 1 — Lire les parties de $z$.**
Pour $z=1+i$, on a $\operatorname{Re}(z)=1$ et $\operatorname{Im}(z)=1$. La partie imaginaire est non nulle, donc $z$ n'est pas un nombre réel.

**Étape 2 — Utiliser la définition de $\mathbb{C}\setminus\mathbb{R}$.**
L'ensemble $\mathbb{C}\setminus\mathbb{R}$ est l'ensemble des nombres complexes qui ne sont pas réels. Comme $z=1+i$ est complexe et non réel, il appartient bien à $\mathbb{C}\setminus\mathbb{R}$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $z=1+i$ appartient à $\mathbb{C}\setminus\mathbb{R}$ car sa partie imaginaire vaut $1\ne0$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est vraie : $\mathbb{R}\subset\mathbb{C}$, donc tout réel est complexe. C est vraie : par définition, l'ensemble des imaginaires purs est noté $i\mathbb{R}$. D est vraie : si $z=a+ib$ est réel alors $b=0$, et s'il est imaginaire pur alors $a=0$, donc $z=0$.

**Étape 2 — Réfuter B.**
B est fausse : pour $z=2+i$, on a $\operatorname{Im}(z)=1\ne0$, donc $2+i$ n'est pas un nombre réel. Le fait que sa partie réelle vaille $2$ ne suffit pas.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « tout réel est un nombre complexe », la proposition C : « l'ensemble des imaginaires purs est noté $i\mathbb{R}$ » et la proposition D : « $0$ est le seul nombre à la fois réel et imaginaire pur ».`,
    r`**Étape 1 — Calculer $(1+i)^{2026}$ et $(1-i)^{2026}$.**
On a $(1+i)^2=2i$ et $(1+i)^4=-4$. Or $2026=4\times506+2$, donc $(1+i)^{2026}=(-4)^{506}\times2i=2\times4^{506}i$. De même, $(1-i)^2=-2i$ et $(1-i)^4=-4$, donc $(1-i)^{2026}=(-4)^{506}\times(-2i)=-2\times4^{506}i$.

**Étape 2 — Simplifier $z$.**
La somme des deux grandes puissances est donc nulle : $2\times4^{506}i-2\times4^{506}i=0$. Il reste $z=(2+i)^2=4+4i+i^2=3+4i$.

**Étape 3 — Lire la partie réelle et conclure.**
La partie réelle de $z=3+4i$ est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "exp-complexes-algebrique-p1-s4": [
    r`**Étape 1 — Décomposer l'exposant par $4$.**
On sait que $i^4=1$. En divisant $10$ par $4$, on obtient $10=4\times2+2$.

**Étape 2 — Utiliser la périodicité.**
Ainsi $i^{10}=i^{4\times2+2}=(i^4)^2\times i^2=1^2\times(-1)=-1$. On peut vérifier que $i^8=(i^4)^2=1$, puis $i^{10}=i^8\times i^2=-1$. Plus généralement, les puissances de $i$ ne prennent que quatre valeurs : $1$, $i$, $-1$ et $-i$, selon le reste de l'exposant modulo $4$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $i^4$.**
On sait que $i^2=-1$. En élevant au carré, on obtient $i^4=(i^2)^2=(-1)^2=1$.

**Étape 2 — Identifier la proposition.**
La valeur $i^4=1$ correspond à la proposition C. La proposition A donne $i^2=-1$, la proposition B donne $i=i^5$ et la proposition D donne $-i=i^3$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Calculer $i^3$.**
On a $i^3=i^2\times i=(-1)\times i=-i$.

**Étape 2 — Vérifier la cohérence.**
En multipliant encore par $i$, on obtient $i^4=i^3\times i=(-i)\times i=-i^2=-(-1)=1$, ce qui est conforme à la périodicité des puissances de $i$. L'égalité $i^3=-i$ est donc vraie. On peut aussi vérifier que $i\times i^3=i^4=1$ et que $i\times(-i)=-i^2=1$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $i^3=i^2\times i=-i$.`,
    r`**Étape 1 — Décomposer l'exposant par $4$.**
On a $28=4\times7$. Comme $i^4=1$, on peut écrire $i^{28}=(i^4)^7$.

**Étape 2 — Calculer.**
Ainsi $i^{28}=(i^4)^7=1^7=1$. On peut vérifier autrement : $i^{28}=(i^2)^{14}=(-1)^{14}=1$, puisque $14$ est pair. Le reste de $28$ dans la division par $4$ est $0$ : toute puissance d'exposant multiple de $4$ vaut $1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $i^3$.**
On sait que $i^2=-1$. En multipliant par $i$, on obtient $i^3=i^2\times i=(-1)\times i=-i$.

**Étape 2 — Identifier la proposition.**
La valeur $i^3=-i$ correspond à la proposition A. La proposition B donne $i=i^5$, la proposition C donne $-1=i^2$ et la proposition D donne $1=i^4$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-i$ ».`,
    r`**Étape 1 — Réduire chaque exposant modulo $4$.**
On a $2024=4\times506$, donc $i^{2024}=(i^4)^{506}=1$. Ensuite $2026=4\times506+2$, donc $i^{2026}=i^2=-1$.

**Étape 2 — Calculer la somme.**
Ainsi $i^{2024}+2i^{2026}=1+2\times(-1)=1-2=-1$. Le résultat est bien un nombre réel. On peut vérifier que $i^{2024}=i^{4\times506}=(i^4)^{506}=1^{506}=1$ et que $i^{2026}=i^{2024}\times i^2=1\times(-1)=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Factoriser par $i^4$.**
Pour tout entier naturel $k$, on a $i^{4k+3}=(i^4)^k\times i^3=1^k\times i^3=i^3$.

**Étape 2 — Calculer puis identifier.**
Or $i^3=i^2\times i=-i$. Cela correspond à la proposition D. Les propositions A, B et C donnent respectivement $i^{4k}$, $i^{4k+1}$ et $i^{4k+2}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $-i$ ».`,
    r`**Étape 1 — Réduire l'exposant modulo $4$.**
En divisant $2026$ par $4$, on obtient $2026=4\times506+2$. Comme $i^4=1$, on a donc $i^{2026}=i^{4\times506}\times i^2=i^2=-1$.

**Étape 2 — Reconnaître un réel.**
Le nombre obtenu est $-1$, qui est un nombre réel. Le nombre $i^{2026}$ appartient donc à $\mathbb{R}$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $i^{2026}=i^2=-1$, qui est un nombre réel.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est vraie : c'est la définition de $i$. B est vraie : $i^3=i^2\times i=(-1)\times i=-i$. D est vraie : $i^5=i^4\times i=1\times i=i$.

**Étape 2 — Réfuter C.**
C est fausse : $i^4=(i^2)^2=(-1)^2=1$, et non $-1$. C'est précisément cette égalité $i^4=1$ qui rend les puissances de $i$ périodiques de période $4$.

**Étape 3 — Conclure.**
Les égalités A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $i^2=-1$ », la proposition B : « $i^3=-i$ » et la proposition D : « $i^5=i$ ».`,
    r`**Étape 1 — Décomposer l'exposant par $4$.**
On a $2027=4\times506+3$. Comme $i^4=1$, on obtient $i^{2027}=i^{4\times506}\times i^3=i^3$.

**Étape 2 — Calculer puis identifier.**
Or $i^3=-i$, ce qui correspond à la proposition B. La proposition A donne $1=i^{4k}$, la proposition C donne $-1=i^{4k+2}$ et la proposition D donne $i=i^{4k+1}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-i$ ».`,
    r`**Étape 1 — Réduire chaque exposant modulo $4$.**
On a $2025=4\times506+1$, donc $i^{2025}=i$. De même, $2027=4\times506+3$, donc $i^{2027}=i^3=-i$.

**Étape 2 — Calculer le produit.**
Ainsi $i^{2025}\times i^{2027}=i\times(-i)=-i^2=-(-1)=1$. On peut vérifier en additionnant les exposants : $i^{2025}\times i^{2027}=i^{4052}$, et $4052=4\times1013$, d'où $i^{4052}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer l'exposant.**
On a $4\times12+1=48+1=49$. Ainsi $i^{4\times12+1}=i^{49}$.

**Étape 2 — Utiliser la périodicité.**
Comme $49=4\times12+1$, on obtient $i^{49}=(i^4)^{12}\times i=1^{12}\times i=i$. Cela correspond à la proposition A. La proposition B donne $-i=i^3$, la proposition C donne $1=i^{4k}$ et la proposition D donne $-1=i^{4k+2}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $i$ ».`,
    r`**Étape 1 — Réduire l'exposant modulo $4$.**
On a $2025=4\times506+1$. Comme $i^4=1$, on obtient $i^{2025}=i^{4\times506}\times i^1=i$.

**Étape 2 — Comparer à $1$.**
Le nombre $i$ n'est pas égal à $1$ : en effet $i$ n'est pas réel puisque $i^2=-1<0$, alors que $1$ est réel. L'égalité $i^{2025}=1$ est donc fausse.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : $i^{2025}=i\ne1$.`,
    r`**Étape 1 — Tester A, C et D.**
A est vraie : $i^2=-1$ par définition. C est vraie : $i^6=i^4\times i^2=1\times(-1)=-1$. D est vraie : $2026=4\times506+2$, donc $i^{2026}=i^2=-1$.

**Étape 2 — Réfuter B.**
B est fausse : $i^5=i^4\times i=1\times i=i$, et $i\ne-1$ puisque $i$ n'est pas réel. Les nombres égaux à $-1$ sont donc $i^2$, $i^6$ et $i^{2026}$.

**Étape 3 — Conclure.**
Les nombres A, C et D sont égaux à $-1$, B ne l'est pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $i^2$ », la proposition C : « $i^6$ » et la proposition D : « $i^{2026}$ ».`,
    r`**Étape 1 — Réduire chaque exposant modulo $4$.**
On a $2024=4\times506$, donc $i^{2024}=1$. Ensuite $2025=4\times506+1$ donne $i^{2025}=i$, $2026=4\times506+2$ donne $i^{2026}=-1$ et $2027=4\times506+3$ donne $i^{2027}=-i$.

**Étape 2 — Additionner.**
Ainsi la somme vaut $1+i-1-i = (1-1)+(i-i)=0$. Les quatre termes consécutifs s'annulent deux à deux.

**Étape 3 — Conclure.**
La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer chaque facteur.**
On a $2027=4\times506+3$, donc $i^{2027}=i^3=-i$. D'autre part, $(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Multiplier.**
Ainsi $i^{2027}(1+i)^2=(-i)\times2i=-2i^2=-2\times(-1)=2$. Le résultat est un nombre réel positif. On peut vérifier le produit en détail : $(-i)\times2i=-2\times i\times i=-2i^2=-2\times(-1)=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Écrire chaque terme.**
Pour tout entier naturel $n$, la périodicité des puissances de $i$ donne $i^{4n}=1$, $i^{4n+1}=i$, $i^{4n+2}=-1$ et $i^{4n+3}=-i$.

**Étape 2 — Additionner.**
La somme vaut donc $1+i-1-i=(1-1)+(i-i)=0$, ce qui correspond à la proposition C. La proposition A vaut $1$, la proposition B vaut $-1$ et la proposition D vaut $4i$, qui est la somme des valeurs absolues des termes.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Réduire l'exposant modulo $4$.**
On a $2026=4\times506+2$. Comme $i^4=1$, on obtient $i^{2026}=(i^4)^{506}\times i^2=1\times(-1)=-1$.

**Étape 2 — Vérifier l'égalité.**
Le calcul donne bien $i^{2026}=-1$. On peut aussi vérifier que $i^{2026}=(i^2)^{1013}=(-1)^{1013}=-1$, car $1013$ est impair.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $i^{2026}=i^2=-1$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : $i^{4k}=(i^4)^k=1^k=1$. B est vraie : $i^{4k+1}=i^{4k}\times i=i$. C est vraie : $i^{4k+2}=i^{4k}\times i^2=-1$.

**Étape 2 — Réfuter D.**
D est fausse : $i^{4k+3}=i^{4k}\times i^3=-i$, et non $i$. L'erreur consiste à confondre $4k+3$ avec $4k+1$, qui donnent respectivement $-i$ et $i$.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $i^{4k}=1$ », la proposition B : « $i^{4k+1}=i$ » et la proposition C : « $i^{4k+2}=-1$ ».`,
    r`**Étape 1 — Réduire chaque exposant modulo $4$.**
On a $2024\equiv0$, $2025\equiv1$, $2026\equiv2$ et $2027\equiv3$ modulo $4$, donc $i^{2024}=1$, $i^{2025}=i$, $i^{2026}=-1$ et $i^{2027}=-i$. Enfin $2028=4\times507$, donc $i^{2028}=1$.

**Étape 2 — Additionner.**
La somme vaut donc $1+i-1-i+1$. Les termes $i$ et $-i$ s'annulent, les termes $1$ et $-1$ s'annulent aussi, et il reste $1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "exp-complexes-algebrique-p1-s5": [
    r`**Étape 1 — Élever $-i$ au carré.**
On a $(-i)^2=(-1)^2\times i^2=1\times(-1)=-1$.

**Étape 2 — Vérifier le calcul.**
En développant directement : $(-i)\times(-i)=i\times i=i^2=-1$. Le nombre $-i$ est donc aussi une racine carrée de $-1$, tout comme $i$. On peut vérifier que $(-i)^2=i^2$ car $(-1)^2=1$, et que $i$ et $-i$ sont les deux solutions de $x^2=-1$ dans $\mathbb{C}$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire $z$ sous la forme $a+ib$.**
On a $z=3-4i=3+(-4)i$, avec $a=3$ et $b=-4$ deux nombres réels.

**Étape 2 — Identifier la partie imaginaire.**
Par définition, $\operatorname{Im}(z)=b=-4$, ce qui correspond à la proposition C. La proposition A est l'erreur classique qui confond la partie imaginaire avec le terme $-4i$, la proposition B donne le mauvais signe et la proposition D donne la partie réelle.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-4$ ».`,
    r`**Étape 1 — Rappeler la règle.**
Dans $\mathbb{C}$, il n'existe aucun ordre total compatible avec l'addition et la multiplication : on ne compare jamais deux nombres complexes par $<$, $\le$, $>$ ou $\ge$.

**Étape 2 — Le vérifier par l'absurde.**
Si $i\le0$, alors $-i\ge0$. En multipliant par $-i\ge0$, on obtient $(-i)^2\ge0$, soit $-1\ge0$, ce qui est absurde. L'écriture $i\le0$ est donc impossible.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : on ne peut pas écrire $i\le0$ dans $\mathbb{C}$, car cela conduirait à $-1\ge0$.`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=5-2i=5+(-2)i$, on a $\operatorname{Re}(z)=5$ et $\operatorname{Im}(z)=-2$. La partie imaginaire est le réel $-2$, et non $-2i$.

**Étape 2 — Calculer la différence.**
Ainsi $\operatorname{Re}(z)-\operatorname{Im}(z)=5-(-2)=5+2=7$. On retranche $-2$, ce qui revient à ajouter $2$.

**Étape 3 — Conclure.**
La valeur cherchée est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler ce qui a un sens dans $\mathbb{C}$.**
Dans $\mathbb{C}$, on peut écrire des égalités et des différences, mais pas d'inégalités : il n'existe aucun ordre total compatible avec l'addition et la multiplication.

**Étape 2 — Examiner les propositions.**
A est vraie, c'est la définition de $i$. B est vraie, c'est la forme algébrique. C est vraie, c'est la définition de la partie réelle. D compare deux nombres complexes $2i$ et $3i$ avec $<$, ce qui n'a pas de sens dans $\mathbb{C}$ et correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2i<3i$ ».`,
    r`**Étape 1 — Calculer chaque carré.**
On a $(-i)^2=(-1)^2\times i^2=-1$ et $i^2=-1$.

**Étape 2 — Additionner.**
Ainsi $(-i)^2+i^2=(-1)+(-1)=-2$. On peut vérifier que les deux termes sont égaux : $(-i)^2=i^2$ car $(-i)^2=(-1)^2i^2$. Plus généralement, le carré de $-i$ et le carré de $i$ donnent le même réel $-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Relire la définition.**
Si $z=a+ib$ avec $a,b\in\mathbb{R}$, alors la partie réelle est $\operatorname{Re}(z)=a$ et la partie imaginaire est $\operatorname{Im}(z)=b$.

**Étape 2 — Comparer les propositions.**
La partie imaginaire $\operatorname{Im}(z)=b$ est donc un nombre réel, ce qui correspond à la proposition A. La proposition B est fausse en général : $ib$ n'est pas réel si $b\ne0$. La proposition C confond la valeur $b$ avec le terme $ib$ et la proposition D est fausse, car $\operatorname{Im}(3-4i)=-4<0$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « un nombre réel ».`,
    r`**Étape 1 — Déterminer la partie imaginaire.**
On écrit $3-4i=3+(-4)i$, donc $a=3$ et $b=-4$. Ainsi $\operatorname{Im}(3-4i)=-4$.

**Étape 2 — Reconnaître la nature de ce nombre.**
Le nombre $-4$ est un nombre réel. Par définition, $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont toujours des nombres réels : on ne les écrit jamais avec $i$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\operatorname{Im}(3-4i)=-4$ est un nombre réel.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z=3-4i=3+(-4)i$, on a $a=3$ et $b=-4$. Donc $\operatorname{Re}(z)=3$ et $\operatorname{Im}(z)=-4$ : les affirmations A et B sont vraies.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : la partie imaginaire est le réel $-4$, et non le terme $-4i$. D est vraie : par définition, $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont toujours des nombres réels.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Im}(3-4i)=-4$ », la proposition B : « $\operatorname{Re}(3-4i)=3$ » et la proposition D : « $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont des réels ».`,
    r`**Étape 1 — Multiplier l'inégalité par $i$.**
Si $i\ge0$, alors en multipliant cette inégalité par $i\ge0$ on conserve l'ordre : $i\times i\ge0$, c'est-à-dire $i^2\ge0$.

**Étape 2 — Remplacer $i^2$ par $-1$.**
Comme $i^2=-1$, on obtient $-1\ge0$, ce qui est absurde dans $\mathbb{R}$. L'hypothèse $i\ge0$ est donc impossible. Cela correspond à la proposition B, qui est la seule qui traduise correctement cette déduction.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $i^2\ge0$, soit $-1\ge0$, ce qui est absurde ».`,
    r`**Étape 1 — Lire les parties de $z$.**
Pour $z=3-4i=3+(-4)i$, on a $\operatorname{Re}(z)=3$ et $\operatorname{Im}(z)=-4$. La partie imaginaire est bien le réel $-4$.

**Étape 2 — Calculer l'expression.**
On obtient $\operatorname{Re}(z)+2\operatorname{Im}(z)=3+2\times(-4)=3-8=-5$. On remplace $\operatorname{Im}(z)$ par $-4$, sans le $i$.

**Étape 3 — Conclure.**
La valeur cherchée est $-5$.

> **Conclusion.** La valeur cherchée est $\boxed{-5}$.`,
    r`**Étape 1 — Rappeler le résultat du cours.**
Le contre-exemple du cours montre que $\mathbb{C}$ ne possède aucun ordre total compatible avec l'addition et la multiplication : on ne compare donc jamais deux nombres complexes par $<$, $\le$, $>$ ou $\ge$.

**Étape 2 — Examiner les propositions.**
A et B sont fausses : un tel ordre n'existe pas. D est fausse : $i$ n'est pas comparable à $0$. C est vraie et correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « on ne compare jamais deux nombres complexes par $<$, $\le$, $>$ ou $\ge$ ».`,
    r`**Étape 1 — Raisonner dans $\mathbb{R}$ d'abord.**
Dans $\mathbb{R}$, l'inégalité $-1\ge0$ est fausse, puisque $-1$ est strictement négatif : on a $-1<0$.

**Étape 2 — Se placer dans $\mathbb{C}$.**
Dans $\mathbb{C}$, le symbole $\ge$ n'est pas défini entre nombres complexes, car il n'existe pas d'ordre total compatible avec les opérations. L'écriture $-1\ge0$ conduit de toute façon à une contradiction, comme le montre le contre-exemple du cours.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : on n'a pas $-1\ge0$, et dans $\mathbb{C}$ l'inégalité $\ge$ n'a pas de sens.`,
    r`**Étape 1 — Identifier les écritures interdites.**
Dans $\mathbb{C}$, on ne compare jamais deux nombres complexes avec $<$, $\le$, $>$ ou $\ge$. Sont donc sans signification : $i<0$, $1+i\le2i$ et $3i\ge i$.

**Étape 2 — Reconnaître l'écriture valide.**
L'écriture $z=a+ib$ avec $a,b\in\mathbb{R}$ est la forme algébrique d'un nombre complexe : elle a bien un sens et décrit tout élément de $\mathbb{C}$.

**Étape 3 — Conclure.**
Les écritures A, B et D n'ont pas de sens, C est valide.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $i<0$ », la proposition B : « $1+i\le2i$ » et la proposition D : « $3i\ge i$ ».`,
    r`**Étape 1 — Calculer chaque carré.**
On a $(1+i)^2=1+2i+i^2=2i$ et $(1-i)^2=1-2i+i^2=-2i$.

**Étape 2 — Multiplier.**
Ainsi $(1+i)^2(1-i)^2=(2i)\times(-2i)=-4i^2=-4\times(-1)=4$. On peut vérifier autrement : $(1+i)(1-i)=1-i^2=2$, donc le produit des carrés vaut $2^2=4$. Le résultat est bien un nombre réel positif.

**Étape 3 — Conclure.**
La valeur cherchée est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Développer le produit.**
On a $z=(3-4i)(1+i)=3+3i-4i-4i^2$. Comme $i^2=-1$, le dernier terme vaut $-4\times(-1)=4$. Donc $z=3-i+4=7-i$.

**Étape 2 — Calculer la somme des parties.**
Ainsi $\operatorname{Re}(z)=7$ et $\operatorname{Im}(z)=-1$. Leur somme vaut $\operatorname{Re}(z)+\operatorname{Im}(z)=7+(-1)=6$.

**Étape 3 — Conclure.**
La valeur cherchée est $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser l'hypothèse $i\le0$.**
Si $i\le0$, alors en multipliant par $-1$ on obtient $-i\ge0$.

**Étape 2 — Multiplier par $-i$.**
Comme $-i\ge0$, on peut multiplier l'inégalité $-i\ge0$ par $-i\ge0$ : on obtient $(-i)^2\ge0$. Or $(-i)^2=-1$, d'où $-1\ge0$, ce qui est absurde. Cela correspond à la proposition A. Les propositions B, C et D ne traduisent pas ce raisonnement.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « car $-i\ge0$ et $(-i)^2=-1$, d'où $-1\ge0$ ».`,
    r`**Étape 1 — Rappeler la règle.**
Dans $\mathbb{C}$, il n'existe aucun ordre total compatible avec l'addition et la multiplication : on n'écrit jamais $z>0$, $z<0$ ou $z\ge0$ pour un nombre complexe non réel.

**Étape 2 — Appliquer à $1+i$.**
Le nombre $1+i$ n'est pas réel puisque sa partie imaginaire vaut $1\ne0$. L'écriture $1+i>0$ n'a donc aucun sens dans $\mathbb{C}$, pas plus que $i\ge0$ ou $i\le0$.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : on ne peut pas écrire $1+i>0$ dans $\mathbb{C}$, car aucune inégalité n'y est définie.`,
    r`**Étape 1 — Repérer les erreurs A et B.**
A est une erreur : la partie imaginaire de $3-4i$ est le réel $-4$, pas le terme $-4i$. B est une erreur : on ne compare pas $i$ et $0$ avec $<$, car aucun ordre compatible avec les opérations n'existe sur $\mathbb{C}$.

**Étape 2 — Reconnaître les écritures correctes.**
C est une écriture correcte : $\operatorname{Im}(3-4i)=-4$. D est la forme algébrique d'un nombre complexe, avec $a$ et $b$ réels : c'est l'écriture à utiliser pour identifier les parties réelle et imaginaire.

**Étape 3 — Conclure.**
Les erreurs à éviter sont A et B, C et D sont correctes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « écrire $\operatorname{Im}(3-4i)=-4i$ » et la proposition B : « écrire $i<0$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
On a $z^2=(3-4i)^2=9-24i+16i^2$. Comme $i^2=-1$, on obtient $z^2=9-24i-16=-7-24i$.

**Étape 2 — Lire les parties et additionner.**
Ainsi $\operatorname{Re}(z^2)=-7$ et $\operatorname{Im}(z^2)=-24$. Leur somme vaut $\operatorname{Re}(z^2)+\operatorname{Im}(z^2)=-7+(-24)=-31$. On peut vérifier le développement : $3^2=9$, $(-4i)^2=16i^2=-16$ et $2\times3\times(-4i)=-24i$.

**Étape 3 — Conclure.**
La valeur cherchée est $-31$.

> **Conclusion.** La valeur cherchée est $\boxed{-31}$.`,
  ],
  "exp-complexes-algebrique-p2-s0": [
    r`**Étape 1 — Additionner les parties réelles.**
Pour $z=2+3i$ et $z'=1-4i$, on a
$$z+z'=(2+1)+i(3-4)=3-i.$$

**Étape 2 — Lire la partie imaginaire.**
Dans l'écriture $z+z'=3-i=3+(-1)i$, la partie imaginaire est le coefficient de $i$, soit $-1$.

**Étape 3 — Conclure.**
On a bien $\operatorname{Im}(z+z')=-1$. Attention, la partie imaginaire est un réel, pas le terme $-i$ lui-même.

> **Conclusion.** On a $\operatorname{Im}(z+z')=\boxed{-1}$.`,
    r`**Étape 1 — Développer le produit.**
Pour $z=a+ib$ et $z'=c+id$, on développe :
$$(a+ib)(c+id)=ac+iad+ibc+i^2bd.$$

**Étape 2 — Utiliser $i^2=-1$ et regrouper.**
Comme $i^2=-1$, on obtient
$$zz'=(ac-bd)+i(ad+bc).$$
La partie réelle est donc $ac-bd$ et la partie imaginaire $ad+bc$.

**Étape 3 — Conclure.**
La formule $\operatorname{Re}(zz')=ac-bd$ est exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire les parties réelles et imaginaires.**
On a $z=1+2i$ et $z'=3-i=3+(-1)i$. Donc $\operatorname{Re}(z)=1$, $\operatorname{Im}(z)=2$, $\operatorname{Re}(z')=3$ et $\operatorname{Im}(z')=-1$.

**Étape 2 — Additionner coordonnée par coordonnée.**
La somme s'écrit
$$z+z'=(1+3)+i(2+(-1))=4+i.$$

**Étape 3 — Choisir la proposition.**
La somme vaut $4+i$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $4+i$ ».`,
    r`**Étape 1 — Utiliser la formule du produit.**
Pour $z=a+ib$ et $z'=c+id$, la partie imaginaire du produit est $\operatorname{Im}(zz')=ad+bc$.

**Étape 2 — Identifier les coefficients.**
Ici $z=1+2i$ donc $a=1$, $b=2$, et $z'=3-i$ donc $c=3$, $d=-1$. On calcule
$$\operatorname{Im}(zz')=ad+bc=1\times(-1)+2\times 3=-1+6=5.$$

**Étape 3 — Conclure.**
On peut vérifier en développant : $(1+2i)(3-i)=3-i+6i-2i^2=5+5i$. La partie imaginaire vaut bien $5$.

> **Conclusion.** On a $\operatorname{Im}(zz')=\boxed{5}$.`,
    r`**Étape 1 — Développer le produit.**
Soit $z=a+ib$ et $z'=c+id$. Alors
$$zz'=ac+iad+ibc+i^2bd.$$

**Étape 2 — Remplacer $i^2$ par $-1$.**
On obtient $zz'=ac-bd+i(ad+bc)$, soit
$$zz'=(ac-bd)+i(ad+bc).$$
Les autres propositions inversent des signes ou des rôles.

**Étape 3 — Choisir la proposition.**
Seule la proposition C donne la formule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $(ac-bd)+i(ad+bc)$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
On a $z=2-3i$, donc $a=2$ et $b=-3$ ; puis $z'=-1+2i$, donc $c=-1$ et $d=2$.

**Étape 2 — Appliquer la formule de la partie réelle.**
La partie réelle du produit est $\operatorname{Re}(zz')=ac-bd$. Ainsi
$$\operatorname{Re}(zz')=2\times(-1)-(-3)\times 2=-2+6=4.$$

**Étape 3 — Vérifier et conclure.**
En développant : $(2-3i)(-1+2i)=-2+4i+3i-6i^2=4+7i$. La partie réelle vaut bien $4$.

> **Conclusion.** On a $\operatorname{Re}(zz')=\boxed{4}$.`,
    r`**Étape 1 — Écrire les parties des facteurs.**
Pour $z=a+ib$ et $z'=c+id$, on a $\operatorname{Re}(z)=a$, $\operatorname{Im}(z)=b$, $\operatorname{Re}(z')=c$ et $\operatorname{Im}(z')=d$.

**Étape 2 — Comparer avec la formule du produit.**
Le cours donne $zz'=(ac-bd)+i(ad+bc)$, donc $\operatorname{Re}(zz')=ac-bd$. Or
$$\operatorname{Re}(z)\operatorname{Re}(z')-\operatorname{Im}(z)\operatorname{Im}(z')=ac-bd.$$

**Étape 3 — Conclure.**
Les deux expressions coïncident pour tous complexes $z$ et $z'$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Développer le produit.**
Avec $z=2+i$ et $z'=1-2i$,
$$zz'=(2+i)(1-2i)=2-4i+i-2i^2.$$

**Étape 2 — Simplifier avec $i^2=-1$.**
Comme $i^2=-1$, on a $-2i^2=2$. En regroupant les termes, on obtient
$$zz'=2-3i+2=4-3i.$$

**Étape 3 — Vérifier avec la formule.**
Ici $a=2$, $b=1$, $c=1$, $d=-2$. Donc $ac-bd=2-(-2)=4$ et $ad+bc=-4+1=-3$, ce qui confirme $zz'=4-3i$.

**Étape 4 — Choisir la proposition.**
Le produit vaut $4-3i$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $4-3i$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $z=3+2i$, on a $a=3$, $b=2$. Pour $z'=1-4i$, on a $c=1$, $d=-4$. La partie imaginaire du produit vaut $\operatorname{Im}(zz')=ad+bc$.

**Étape 2 — Appliquer la formule.**
On calcule
$$\operatorname{Im}(zz')=ad+bc=3\times(-4)+2\times 1=-12+2=-10.$$

**Étape 3 — Vérifier en développant.**
D'autre part $(3+2i)(1-4i)=3-12i+2i-8i^2=3-10i+8=11-10i$. La partie réelle est $11$ et la partie imaginaire est bien $-10$.

**Étape 4 — Conclure.**
Les deux méthodes concordent : $\operatorname{Im}(zz')=-10$.

> **Conclusion.** On a $\operatorname{Im}(zz')=\boxed{-10}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=a+ib$ et $z'=c+id$, on a $z+z'=(a+c)+i(b+d)$ : on additionne bien les parties réelles et les parties imaginaires. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : le produit vaut $zz'=(ac-bd)+i(ad+bc)$. Il est réel si et seulement si sa partie imaginaire est nulle, c'est-à-dire $ad+bc=0$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : $\operatorname{Re}(zz')=ac-bd$ et non $ac$ en général. Fausse. D : $i^2=-1$ par définition de $i$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme de deux complexes s'obtient en additionnant leurs parties réelles et leurs parties imaginaires. », la proposition B : « Pour $z=a+ib$ et $z'=c+id$, $zz'$ est réel si et seulement si $ad+bc=0$. » et la proposition D : « On a $i^2=-1$. ».`,
    r`**Étape 1 — Calculer le produit.**
Avec $z_1=2+i$ et $z_2=1-3i$,
$$z_1z_2=(2+i)(1-3i)=2-6i+i-3i^2=2-5i+3=5-5i.$$

**Étape 2 — Lire partie réelle et partie imaginaire.**
Dans l'écriture $z_1z_2=5+(-5)i$, on a $\operatorname{Re}(z_1z_2)=5$ et $\operatorname{Im}(z_1z_2)=-5$.

**Étape 3 — Additionner et conclure.**
Ainsi
$$\operatorname{Re}(z_1z_2)+\operatorname{Im}(z_1z_2)=5+(-5)=0.$$
On peut vérifier avec les formules $ac-bd$ et $ad+bc$ : ici $a=2$, $b=1$, $c=1$, $d=-3$, donc $ac-bd=2-(-3)=5$ et $ad+bc=-6+1=-5$.

> **Conclusion.** La somme demandée vaut $\boxed{0}$.`,
    r`**Étape 1 — Écrire la condition d'imaginarité pure.**
Pour $z=a+ib$ et $z'=c+id$, on a $zz'=(ac-bd)+i(ad+bc)$. Le produit $zz'$ est imaginaire pur si et seulement si sa partie réelle est nulle, soit
$$ac-bd=0.$$

**Étape 2 — Réécrire la condition.**
L'égalité $ac-bd=0$ équivaut à $ac=bd$. C'est précisément la condition énoncée dans l'affirmation.

**Étape 3 — Conclure.**
L'équivalence est exacte pour tous complexes $z$ et $z'$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit pour chaque proposition.**
Pour $z=1+2i$, on cherche $z'$ tel que $zz'$ soit imaginaire pur non nul, c'est-à-dire $\operatorname{Re}(zz')=0$. Pour $z'=a+ib$, $\operatorname{Re}(zz')=a-2b$.

**Étape 2 — Tester les propositions.**
Avec $z'=2+i$ (proposition C), $a=2$ et $b=1$, donc $a-2b=2-2=0$. Le produit vaut $(1+2i)(2+i)=2+i+4i+2i^2=5i$, bien imaginaire pur non nul. Pour $1-2i$, on obtient $a-2b=1+4=5\ne 0$.

**Étape 3 — Choisir la proposition.**
Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2+i$ ».`,
    r`**Étape 1 — Écrire la condition de réalité.**
Pour $z=2+i$ et $z'=a+2i$, la partie imaginaire du produit vaut
$$\operatorname{Im}(zz')=2\times 2+1\times a=4+a.$$
Le produit est réel si et seulement si $4+a=0$.

**Étape 2 — Résoudre.**
L'équation $4+a=0$ donne $a=-4$. Avec la formule générale, en notant $(c,d)=(a,2)$ les coordonnées de $z'$, on a bien $\operatorname{Im}(zz')=2\times 2+1\times a$.

**Étape 3 — Vérifier et conclure.**
Pour $a=-4$, $zz'=(2+i)(-4+2i)=-8+4i-4i+2i^2=-10$, réel. Donc $a=-4$.

> **Conclusion.** On a $a=\boxed{-4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : la partie réelle du produit est $ac-bd$ et non $ac+bd$. Par exemple avec $z=z'=i$, on a $zz'=-1$ de partie réelle $-1$, alors que $ac+bd=1$. Fausse.

**Étape 2 — Vérifier les propositions B et D.**
B : la formule donne $\operatorname{Im}(zz')=ad+bc$. Vraie. D : le développement complet donne $(a+ib)(c+id)=(ac-bd)+i(ad+bc)$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : le produit est commutatif, donc $zz'=z'z$. Vraie. Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\operatorname{Im}(zz')=ad+bc$ », la proposition C : « $zz'=z'z$ » et la proposition D : « $(a+ib)(c+id)=(ac-bd)+i(ad+bc)$ ».`,
    r`**Étape 1 — Calculer $(1+i)^2$.**
On développe :
$$(1+i)^2=1+2i+i^2=1+2i-1=2i.$$

**Étape 2 — Multiplier par $2-3i$.**
Ainsi
$$(1+i)^2(2-3i)=2i(2-3i)=4i-6i^2=6+4i.$$

**Étape 3 — Lire la partie imaginaire.**
Dans $6+4i$, la partie imaginaire vaut $4$. On peut aussi utiliser la formule du produit avec $z=2i=(0+2i)$ et $z'=2-3i$ : $ad+bc=0\times(-3)+2\times 2=4$.

> **Conclusion.** On a $\operatorname{Im}\bigl((1+i)^2(2-3i)\bigr)=\boxed{4}$.`,
    r`**Étape 1 — Montrer le sens réciproque évident.**
Si $z=0$ ou $z'=0$, alors $zz'=0$ par les propriétés du produit dans $\mathbb{C}$.

**Étape 2 — Montrer l'autre sens.**
Supposons $zz'=0$. Écrivons $z=a+ib$ et $z'=c+id$. Alors $ac-bd=0$ et $ad+bc=0$. Si $z\ne 0$, alors $(a,b)\ne(0,0)$ et $a^2+b^2>0$. En combinant les deux équations, on obtient $c=d=0$, donc $z'=0$. Sinon $z=0$.

**Étape 3 — Conclure.**
On a bien $zz'=0$ si et seulement si $z=0$ ou $z'=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit avec chaque proposition.**
Pour $z=2+i$ et $z'=a+ib$, le produit vaut $(2a-b)+i(2b+a)$. Il est réel si et seulement si $2b+a=0$.

**Étape 2 — Tester les propositions.**
Pour $z'=2-i$ (proposition B), $a=2$ et $b=-1$, donc $2b+a=-2+2=0$. Le produit vaut $(2+i)(2-i)=4-2i+2i-i^2=5$, réel. Pour $1+2i$, $2b+a=4+1=5\ne0$ ; pour $1+i$, $2+1=3\ne0$ ; pour $2+i$, $2+2=4\ne0$.

**Étape 3 — Choisir la proposition.**
Seule la proposition B donne un produit réel.

> **Conclusion.** La bonne réponse est la proposition B : « $(2-i)$ ».`,
    r`**Étape 1 — Développer le produit.**
Avec $z=1+2i$ et $z'=3+iy$,
$$zz'=(1+2i)(3+iy)=3+iy+6i+2i^2y.$$
Comme $i^2=-1$, on obtient
$$zz'=(3-2y)+i(y+6).$$

**Étape 2 — Imposer la nullité de la partie réelle.**
Le produit est imaginaire pur si et seulement si $3-2y=0$. On résout :
$$3-2y=0 \iff 2y=3 \iff y=\frac32=1,5.$$

**Étape 3 — Vérifier et conclure.**
Pour $y=1,5$, $zz'=0+i(7,5)=7,5i$, bien imaginaire pur. Donc $y=1,5$.

> **Conclusion.** On a $y=\boxed{1.5}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
A : $(1+i)^2=1+2i+i^2=1+2i-1=2i$. Vraie. C : la même proposition affirme $(1+i)^2=2$, ce qui est faux puisque $i^2=-1$. Fausse.

**Étape 2 — Vérifier la proposition B.**
B : $(1+i)(1-i)=1-i+i-i^2=1-(-1)=2$. Vraie (c'est l'identité $(a+ib)(a-ib)=a^2+b^2$ avec $a=b=1$).

**Étape 3 — Vérifier la proposition D.**
D : $(1+i)^2=2i$, qui est bien imaginaire pur. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(1+i)^2=2i$ », la proposition B : « $(1+i)(1-i)=2$ » et la proposition D : « $(1+i)^2$ est imaginaire pur ».`,
  ],
  "exp-complexes-algebrique-p2-s1": [
    r`**Étape 1 — Écrire le carré.**
Pour $z=2+i$, on développe :
$$z^2=(2+i)^2=2^2+2\times 2\times i+i^2.$$

**Étape 2 — Simplifier avec $i^2=-1$.**
On obtient $z^2=4+4i-1=3+4i$. La partie réelle est le terme qui ne contient pas $i$, soit $3$, tandis que la partie imaginaire vaut $4$.

**Étape 3 — Contrôler et conclure.**
On peut vérifier avec la formule du produit : $a=c=2$ et $b=d=1$ donnent $ac-bd=4-1=3$ et $ad+bc=2+2=4$. On a donc bien $\operatorname{Re}(z^2)=3$.

> **Conclusion.** On a $\operatorname{Re}(z^2)=\boxed{3}$.`,
    r`**Étape 1 — Rappeler la formule du produit.**
Pour $z=a+ib$ et $z'=c+id$ avec $a,b,c,d\in\mathbb{R}$, on a
$$zz'=(ac-bd)+i(ad+bc).$$

**Étape 2 — Comparer $zz'$ et $z'z$.**
En échangeant les rôles, $z'z=(ca-db)+i(cb+da)$. Or $ca=ac$, $db=bd$, $cb=bc$ et $da=ad$ dans $\mathbb{R}$, donc $z'z=zz'$.

**Étape 3 — Conclure.**
La multiplication dans $\mathbb{C}$ est donc commutative. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Développer le carré.**
Par l'identité remarquable $(a+b)^2=a^2+2ab+b^2$ valable dans $\mathbb{C}$ :
$$(1+i)^2=1^2+2\times 1\times i+i^2.$$

**Étape 2 — Simplifier.**
Comme $i^2=-1$, on obtient
$$(1+i)^2=1+2i-1=2i.$$
La proposition B proposait $2$, ce qui reviendrait à écrire $i^2=1$, erreur classique.

**Étape 3 — Choisir la proposition.**
Le résultat est $2i$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $2i$ ».`,
    r`**Étape 1 — Développer $z^2$.**
Pour $z=1+2i$, on utilise $(a+b)^2=a^2+2ab+b^2$ avec $a=1$ et $b=2i$ :
$$z^2=(1+2i)^2=1+4i+(2i)^2=1+4i-4.$$

**Étape 2 — Regrouper les termes.**
On obtient $z^2=-3+4i$. La partie imaginaire est le coefficient réel de $i$, à savoir $4$, et non le terme $4i$ en entier. La partie réelle est $-3$.

**Étape 3 — Contrôler et conclure.**
Avec la formule du produit, $a=c=1$ et $b=d=2$ donnent $ac-bd=1-4=-3$ et $ad+bc=2+2=4$. On a donc $\operatorname{Im}(z^2)=4$.

> **Conclusion.** On a $\operatorname{Im}(z^2)=\boxed{4}$.`,
    r`**Étape 1 — Développer $(z-w)(z+w)$.**
Dans le corps commutatif $\mathbb{C}$,
$$(z-w)(z+w)=z^2+zw-wz-w^2=z^2-w^2.$$
Les termes croisés s'annulent car $zw=wz$.

**Étape 2 — Écarter les autres propositions.**
$(z+w)^2=z^2+2zw+w^2$, qui diffère de $z^2+w^2$ et de $z^2+w^2+zw$ en général. Enfin $(z-w)^2=z^2-2zw+w^2$ n'est pas $z^2-w^2$.

**Étape 3 — Choisir la proposition.**
Seule la proposition C est une identité correcte, car $(z-w)(z+w)=z^2-w^2$.

> **Conclusion.** La bonne réponse est la proposition C : « $(z-w)(z+w)=z^2-w^2$ ».`,
    r`**Étape 1 — Calculer $z+1$.**
Pour $z=1+i$, on a $z+1=2+i$. On cherche la partie réelle du carré de $2+i$.

**Étape 2 — Développer le carré.**
Ainsi
$$(z+1)^2=(2+i)^2=2^2+2\times 2\times i+i^2=4+4i-1=3+4i.$$

**Étape 3 — Lire et contrôler.**
La partie réelle de $3+4i$ est $3$, et sa partie imaginaire vaut $4$. Avec la formule du produit, $a=c=2$ et $b=d=1$ donnent $ac-bd=4-1=3$ : le résultat est cohérent.

**Étape 4 — Conclure.**
On a donc $\operatorname{Re}((z+1)^2)=3$.

> **Conclusion.** On a $\operatorname{Re}\bigl((z+1)^2\bigr)=\boxed{3}$.`,
    r`**Étape 1 — Développer le carré.** 
Dans $\mathbb{C}$, la distributivité et la commutativité donnent
$$(z-w)^2=(z-w)(z-w)=z^2-zw-wz+w^2.$$

**Étape 2 — Réduire.** 
Comme $zw=wz$, les termes $-zw$ et $-wz$ s'additionnent en $-2zw$. Ainsi
$$(z-w)^2=z^2-2zw+w^2.$$

**Étape 3 — Conclure.** 
L'identité remarquable reste valable pour tous complexes $z$ et $w$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Développer le produit.** 
En utilisant la distributivité dans $\mathbb{C}$,
$$(z-w)(z+w)=z^2+zw-wz-w^2.$$

**Étape 2 — Simplifier.** 
Le produit étant commutatif, $zw=wz$, donc $zw-wz=0$. Il reste
$$(z-w)(z+w)=z^2-w^2.$$

**Étape 3 — Choisir la proposition.** 
Seule la proposition B donne cette expression ; les autres confondent avec $z^2+w^2$ ou avec un carré.

> **Conclusion.** La bonne réponse est la proposition B : « $z^2-w^2$ ».`,
    r`**Étape 1 — Développer le cube.** 
On utilise $(1+x)^3=1+3x+3x^2+x^3$ avec $x=2i$ :
$$(1+2i)^3=1+3(2i)+3(2i)^2+(2i)^3.$$

**Étape 2 — Calculer les puissances de $2i$.** 
On a $(2i)^2=4i^2=-4$ et $(2i)^3=-4\times 2i=-8i$. Donc
$$(1+2i)^3=1+6i-12-8i=-11-2i.$$

**Étape 3 — Lire et conclure.** 
La partie réelle vaut $-11$ et la partie imaginaire vaut $-2$.

> **Conclusion.** On a $\operatorname{Re}\bigl((1+2i)^3\bigr)=\boxed{-11}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
A : dans $\mathbb{C}$, l'addition est commutative, car $(a+ib)+(c+id)=(a+c)+i(b+d)=(c+a)+i(d+b)$. Vraie.

**Étape 2 — Vérifier les propositions B et D.** 
B : la multiplication est distributive sur l'addition, comme le montre le développement de $z(w+w')$. Vraie. D : $\mathbb{C}$ muni de l'addition et de la multiplication vérifie les axiomes d'un corps commutatif. Vraie.

**Étape 3 — Vérifier la proposition C.** 
C : si $z\ne 0$ et $z'\ne 0$, alors $zz'\ne 0$ dans $\mathbb{C}$ ; le produit de deux complexes non nuls n'est jamais nul. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'addition dans $\mathbb{C}$ est commutative. », la proposition B : « La multiplication dans $\mathbb{C}$ est distributive sur l'addition. » et la proposition D : « $\mathbb{C}$ est un corps commutatif. ».`,
    r`**Étape 1 — Exprimer $z^2$ en fonction de $a$.**
Pour $z=a+i$ avec $a\in\mathbb{R}$,
$$z^2=(a+i)^2=a^2+2ai+i^2=(a^2-1)+2ai.$$

**Étape 2 — Imposer la réalité.**
La partie imaginaire de $z^2$ est $2a$. Le nombre $z^2$ est réel si et seulement si cette partie imaginaire est nulle :
$$2a=0 \iff a=0.$$

**Étape 3 — Vérifier et conclure.**
Pour $a=0$, on a $z=i$ et $z^2=i^2=-1$, qui est bien réel. L'unique valeur convenant est donc $a=0$.

> **Conclusion.** On a $a=\boxed{0}$.`,
    r`**Étape 1 — Développer l'égalité.** 
Dans $\mathbb{C}$, $(z+w)^2=z^2+2zw+w^2$. L'égalité $(z+w)^2=z^2+w^2$ équivaut donc à
$$2zw=0.$$

**Étape 2 — Utiliser l'absence de diviseurs de zéro.** 
Dans $\mathbb{C}$, $zw=0$ si et seulement si $z=0$ ou $w=0$. Ainsi l'égalité de l'énoncé équivaut bien à $z=0$ ou $w=0$.

**Étape 3 — Conclure.** 
L'équivalence annoncée est exacte pour tous complexes $z$ et $w$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester la proposition B.** 
B : $(z-w)(z^2+zw+w^2)=z^3+z^2w+zw^2-z^2w-zw^2-w^3=z^3-w^3$. Vraie.

**Étape 2 — Écarter les propositions A et C.** 
A : $(z+w)^3$ contient les termes $3z^2w$ et $3zw^2$ en plus de $z^3+w^3$, donc n'est pas égal à $z^3+w^3$ en général. Fausse. C : le bon développement est $(z-w)^3=z^3-3z^2w+3zw^2-w^3$ ; les signes de la proposition sont faux. Fausse.

**Étape 3 — Écarter la proposition D.** 
D : $(z+w)(z^2+zw+w^2)=z^3+2z^2w+2zw^2+w^3\ne z^3+w^3$ en général. Fausse. Seule B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $(z-w)(z^2+zw+w^2)=z^3-w^3$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=1+2i$,
$$z^2=1+4i+4i^2=1+4i-4=-3+4i.$$

**Étape 2 — Multiplier par $z$.**
On a $z^3=z^2\times z=(-3+4i)(1+2i)$. En développant :
$$z^3=-3-6i+4i+8i^2=-3-2i-8=-11-2i.$$

**Étape 3 — Lire le résultat.**
L'écriture $z^3=-11-2i$ montre que la partie réelle vaut $-11$ et que la partie imaginaire vaut $-2$.

**Étape 4 — Conclure.**
On peut aussi vérifier avec la formule du produit pour $(-3+4i)(1+2i)$ : $ac-bd=-3-8=-11$. La partie réelle de $z^3$ est donc bien $-11$.

> **Conclusion.** On a $\operatorname{Re}(z^3)=\boxed{-11}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
A : $(z+w)^3=z^3+3z^2w+3zw^2+w^3$ est l'identité du binôme pour $n=3$, valable dans $\mathbb{C}$. Vraie.

**Étape 2 — Vérifier la proposition B.** 
B : $(z-w)(z+w)=z^2+zw-wz-w^2=z^2-w^2$, car $zw=wz$. Vraie.

**Étape 3 — Vérifier les propositions C et D.** 
C : $(z+w)^2=z^2+2zw+w^2$, qui n'est pas $z^2+w^2$ en général (prendre $z=w=1$). Fausse. D : tout $z\ne 0$ admet l'inverse $\frac{1}{z}$ dans $\mathbb{C}$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(z+w)^3=z^3+3z^2w+3zw^2+w^3$ pour tous complexes $z$ et $w$. », la proposition B : « $(z-w)(z+w)=z^2-w^2$ pour tous complexes $z$ et $w$. » et la proposition D : « Tout complexe non nul admet un inverse dans $\mathbb{C}$. ».`,
    r`**Étape 1 — Identifier parties réelle et imaginaire de $z^2$.** 
Pour $z=a+ib$,
$$z^2=(a^2-b^2)+2ab\,i.$$
L'égalité $z^2=3+4i$ donne donc $a^2-b^2=3$ et $2ab=4$, soit $ab=2$.

**Étape 2 — Exprimer $a^2$.** 
Comme $b=\frac{2}{a}$ et $a>0$ (donc $a\ne 0$), on a
$$a^2-\frac{4}{a^2}=3.$$
En posant $t=a^2>0$, on obtient $t^2-3t-4=0$, soit $(t-4)(t+1)=0$. Donc $t=4$ et $a=2$.

**Étape 3 — Trouver $b$ et conclure.** 
Alors $b=\frac{2}{a}=1$, donc $z=2+i$ convient et $a+b=3$.

> **Conclusion.** On a $a+b=\boxed{3}$.`,
    r`**Étape 1 — Factoriser $z^3-1$.** 
Pour tout complexe $z$, l'identité remarquable $a^3-b^3=(a-b)(a^2+ab+b^2)$ donne
$$z^3-1=(z-1)(z^2+z+1).$$

**Étape 2 — Utiliser l'hypothèse.** 
Si $z^2+z+1=0$, le second facteur est nul, donc $z^3-1=(z-1)\times 0=0$, c'est-à-dire $z^3=1$.

**Étape 3 — Conclure.** 
L'égalité $z^2+z+1=0$ entraîne bien $z^3=1$ (et ici $z\ne 1$). L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Développer le produit.** 
En utilisant la distributivité :
$$(z-1)(z^2+z+1)=z^3+z^2+z-z^2-z-1.$$

**Étape 2 — Réduire.** 
Les termes $z^2$ et $-z^2$ s'annulent, de même que $z$ et $-z$. Il reste
$$(z-1)(z^2+z+1)=z^3-1.$$

**Étape 3 — Choisir la proposition.** 
Seule la proposition A donne cette factorisation ; les autres développent $z^3+1$ ou d'autres expressions.

> **Conclusion.** La bonne réponse est la proposition A : « $(z-1)(z^2+z+1)$ ».`,
    r`**Étape 1 — Calculer $(1+i)^3$.**
On a $(1+i)^2=1+2i+i^2=2i$, donc
$$(1+i)^3=(1+i)^2(1+i)=2i(1+i)=2i+2i^2=-2+2i.$$

**Étape 2 — Calculer $(1-i)^3$.**
De même, $(1-i)^2=1-2i+i^2=-2i$, donc
$$(1-i)^3=(1-i)^2(1-i)=-2i(1-i)=-2i+2i^2=-2-2i.$$

**Étape 3 — Additionner.**
Ainsi
$$(1+i)^3+(1-i)^3=(-2+2i)+(-2-2i)=-4.$$
Les parties imaginaires $2i$ et $-2i$ s'annulent, tandis que les parties réelles $-2$ et $-2$ s'ajoutent.

**Étape 4 — Conclure.**
La somme demandée est le réel $-4$.

> **Conclusion.** On a $(1+i)^3+(1-i)^3=\boxed{-4}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
A : $z^2=1$ équivaut à $z^2-1=0$, soit $(z-1)(z+1)=0$. Dans $\mathbb{C}$, cela donne $z=1$ ou $z=-1$. Vraie.

**Étape 2 — Vérifier les propositions B et C.** 
B : $(z+w)^2-(z-w)^2=(z^2+2zw+w^2)-(z^2-2zw+w^2)=4zw$. Vraie. C : si $z^3=1$, alors $(z-1)(z^2+z+1)=0$. Comme $z\ne 1$, on a $z^2+z+1=0$. Vraie.

**Étape 3 — Vérifier la proposition D.** 
D : $z=i$ vérifie $i^2=-1$, donc l'équation $z^2=-1$ admet des solutions dans $\mathbb{C}$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $z^2=1$, alors $z=1$ ou $z=-1$. », la proposition B : « $(z+w)^2-(z-w)^2=4zw$ pour tous complexes $z$ et $w$. » et la proposition C : « Si $z^3=1$ et $z\ne 1$, alors $z^2+z+1=0$. ».`,
  ],
  "exp-complexes-algebrique-p2-s2": [
    r`**Étape 1 — Rappeler la formule de l'inverse.**
Pour $z=a+ib\ne 0$ avec $a,b\in\mathbb{R}$,
$$\frac{1}{z}=\frac{a-ib}{a^2+b^2}.$$

**Étape 2 — Appliquer à $z=1+i$.**
Ici $a=1$ et $b=1$, donc $a^2+b^2=1^2+1^2=2$ et
$$\frac{1}{1+i}=\frac{1-i}{2}=\frac12-\frac12 i.$$

**Étape 3 — Lire et conclure.**
La partie réelle vaut $\frac12=0,5$ et la partie imaginaire vaut $-\frac12$. Ainsi $\operatorname{Re}\left(\frac{1}{1+i}\right)=0,5$.

> **Conclusion.** On a $\operatorname{Re}\left(\frac{1}{1+i}\right)=\boxed{0.5}$.`,
    r`**Étape 1 — Poser $z=a+ib$.**
Soit $z=a+ib\ne 0$ avec $a,b\in\mathbb{R}$. Alors $a^2+b^2>0$ et
$$(a+ib)(a-ib)=a^2-(ib)^2=a^2+b^2.$$

**Étape 2 — Vérifier le produit.**
En multipliant $a+ib$ par $\frac{a-ib}{a^2+b^2}$, on obtient
$$(a+ib)\times\frac{a-ib}{a^2+b^2}=\frac{a^2+b^2}{a^2+b^2}=1.$$
Ce nombre est donc l'inverse de $z$ dans $\mathbb{C}$.

**Étape 3 — Conclure.**
L'inverse étant unique dans $\mathbb{C}$, on a bien $\frac{1}{z}=\frac{a-ib}{a^2+b^2}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la formule de l'inverse.**
Pour $z=a+ib\ne 0$, $\frac{1}{z}=\frac{a-ib}{a^2+b^2}$. Ici $i=0+1\times i$, donc $a=0$ et $b=1$.

**Étape 2 — Calculer.**
On a $a^2+b^2=0^2+1^2=1$, d'où
$$\frac{1}{i}=\frac{0-i}{1}=-i.$$

**Étape 3 — Vérifier et choisir.**
On contrôle que $i\times(-i)=-i^2=-(-1)=1$. L'inverse de $i$ est donc $-i$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-i$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $z=2-i=2+(-1)i$, on a $a=2$ et $b=-1$. Donc
$$a^2+b^2=2^2+(-1)^2=4+1=5.$$

**Étape 2 — Écrire l'inverse.**
La formule $\frac{1}{z}=\frac{a-ib}{a^2+b^2}$ donne
$$\frac{1}{2-i}=\frac{2+i}{5}=\frac25+\frac15 i.$$

**Étape 3 — Vérifier le calcul.**
On contrôle que $(2-i)(2+i)=2^2+1^2=5$, donc $(2-i)\times\frac{2+i}{5}=1$. L'inverse obtenu est correct.

**Étape 4 — Lire et conclure.**
La partie réelle vaut $\frac25=0,4$, et la partie imaginaire vaut $\frac15=0,2$.

> **Conclusion.** On a $\operatorname{Re}\left(\frac{1}{2-i}\right)=\boxed{0.4}$.`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour diviser par $1-i$, on multiplie numérateur et dénominateur par $1+i$ :
$$\frac{1+i}{1-i}=\frac{(1+i)(1+i)}{(1-i)(1+i)}=\frac{(1+i)^2}{2}.$$

**Étape 2 — Calculer.**
On a $(1+i)^2=1+2i+i^2=2i$, donc
$$\frac{1+i}{1-i}=\frac{2i}{2}=i.$$

**Étape 3 — Choisir la proposition.**
Le quotient vaut $i$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $i$ ».`,
    r`**Étape 1 — Calculer le dénominateur $a^2+b^2$.**
Pour $z=3+4i$, on a $a=3$ et $b=4$, donc
$$a^2+b^2=3^2+4^2=9+16=25.$$

**Étape 2 — Écrire l'inverse.**
Ainsi
$$\frac{1}{3+4i}=\frac{3-4i}{25}=\frac3{25}-\frac4{25}i.$$

**Étape 3 — Lire et conclure.**
La partie réelle vaut $\frac3{25}=0,12$, et la partie imaginaire vaut $-\frac4{25}=-0,16$.

> **Conclusion.** On a $\operatorname{Re}\left(\frac{1}{3+4i}\right)=\boxed{0.12}$.`,
    r`**Étape 1 — Écrire la partie imaginaire de l'inverse.**
Pour $z=a+ib\ne 0$,
$$\frac{1}{z}=\frac{a-ib}{a^2+b^2},$$
donc $\operatorname{Im}\left(\frac{1}{z}\right)=\frac{-b}{a^2+b^2}$.

**Étape 2 — Chercher un contre-exemple.**
Prenons $z=1+i$. Alors $\frac{1}{1+i}=\frac{1-i}{2}=\frac12-\frac12 i$, dont la partie imaginaire vaut $-\frac12$, non nulle. Ce nombre n'est donc pas réel.

**Étape 3 — Conclure.**
L'inverse d'un complexe non nul n'est pas toujours réel. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Multiplier par $1+i$.**
Le dénominateur est $1-i$, et $(1-i)(1+i)=1^2+1^2=2$. Ainsi
$$\frac{2+i}{1-i}=\frac{(2+i)(1+i)}{2}.$$

**Étape 2 — Développer le numérateur.**
On a
$$(2+i)(1+i)=2+2i+i+i^2=2+3i-1=1+3i.$$
Donc
$$\frac{2+i}{1-i}=\frac{1+3i}{2}=\frac12+\frac32 i.$$

**Étape 3 — Choisir la proposition.**
Cette écriture correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac12+\frac32 i$ ».`,
    r`**Étape 1 — Calculer $a^2+b^2$.**
Pour $z=1+3i$, on a $a=1$ et $b=3$, donc
$$a^2+b^2=1^2+3^2=1+9=10.$$

**Étape 2 — Écrire l'inverse.**
On obtient
$$\frac{1}{1+3i}=\frac{1-3i}{10}=\frac1{10}-\frac3{10}i.$$

**Étape 3 — Vérifier le produit.**
On contrôle que $(1+3i)(1-3i)=1^2+3^2=10$, donc $(1+3i)\times\frac{1-3i}{10}=1$. L'inverse calculé est exact.

**Étape 4 — Lire et conclure.**
La partie réelle vaut $\frac1{10}=0,1$ et la partie imaginaire vaut $-\frac3{10}=-0,3$.

> **Conclusion.** On a $\operatorname{Im}\left(\frac{1}{1+3i}\right)=\boxed{-0.3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z\ne 0$, $\frac{1}{z}$ est par définition l'unique nombre tel que $z\times\frac{1}{z}=1$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : si $z=a+ib\ne 0$, alors $(a,b)\ne(0,0)$ et $a^2+b^2>0$. Vraie. D : en multipliant numérateur et dénominateur par $c-id$, on obtient $\frac{(a+ib)(c-id)}{c^2+d^2}$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : l'inverse de $i$ est $-i$ et non $i$, car $i\times i=i^2=-1\ne 1$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z\ne 0$, $z\times\frac{1}{z}=1$. », la proposition B : « Pour $z=a+ib\ne 0$, on a $a^2+b^2>0$. » et la proposition D : « Pour $z'=c+id\ne 0$, $\frac{a+ib}{c+id}=\frac{(a+ib)(c-id)}{c^2+d^2}$. ».`,
    r`**Étape 1 — Calculer $\frac{1}{z}$ pour $z=1+i$.**
On a $\frac{1}{1+i}=\frac{1-i}{2}=\frac12-\frac12 i$.

**Étape 2 — Calculer $z^2$ puis son inverse.**
D'autre part $z^2=(1+i)^2=1+2i+i^2=2i$. Donc
$$\frac{1}{z^2}=\frac{1}{2i}=\frac{-i}{2}=-\frac12 i.$$
On peut vérifier que $2i\times\left(-\frac12 i\right)=-i^2=1$.

**Étape 3 — Additionner et lire.**
Ainsi
$$\frac{1}{z}+\frac{1}{z^2}=\left(\frac12-\frac12 i\right)-\frac12 i=\frac12-i.$$
La partie réelle vaut $\frac12=0,5$.

> **Conclusion.** On a $\operatorname{Re}\left(\frac{1}{z}+\frac{1}{z^2}\right)=\boxed{0.5}$.`,
    r`**Étape 1 — Exprimer la partie imaginaire de l'inverse.**
Pour $z=a+ib\ne 0$,
$$\frac{1}{z}=\frac{a-ib}{a^2+b^2},$$
donc $\operatorname{Im}\left(\frac{1}{z}\right)=\frac{-b}{a^2+b^2}$.

**Étape 2 — Étudier le signe.**
Le dénominateur $a^2+b^2$ est strictement positif. Si $b\ne 0$, la partie imaginaire de $\frac{1}{z}$ a donc le signe de $-b$, c'est-à-dire le signe contraire de $b$.

**Étape 3 — Conclure avec un exemple.**
Pour $z=1+3i$, on a $b=3>0$ et $\operatorname{Im}\left(\frac{1}{z}\right)=-0,3<0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $\frac{1}{z}$.**
Pour $z=1+i$, on a $a=b=1$ et $a^2+b^2=2$, donc
$$\frac{1}{z}=\frac{1-i}{2}=\frac12-\frac12 i.$$

**Étape 2 — Ajouter $z$.**
En regroupant les parties réelles et imaginaires,
$$z+\frac{1}{z}=(1+i)+\left(\frac12-\frac12 i\right)=\left(1+\frac12\right)+\left(1-\frac12\right)i=\frac32+\frac12 i.$$

**Étape 3 — Choisir la proposition.**
Le résultat $\frac32+\frac12 i$ correspond à la proposition A. Les autres propositions échangent les parties ou le signe de la partie imaginaire.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac32+\frac12 i$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=2+i$,
$$z^2=(2+i)^2=4+4i+i^2=4+4i-1=3+4i.$$

**Étape 2 — Prendre l'inverse.**
Pour $w=3+4i$, on a $a^2+b^2=9+16=25$, donc
$$\frac{1}{z^2}=\frac{1}{3+4i}=\frac{3-4i}{25}=\frac3{25}-\frac4{25}i.$$

**Étape 3 — Vérifier et lire.**
On contrôle que $(3+4i)(3-4i)=25$, donc le produit par $\frac{3-4i}{25}$ vaut bien $1$. La partie imaginaire est alors $-\frac4{25}=-0,16$.

**Étape 4 — Conclure.**
Ainsi $\operatorname{Im}\left(\frac{1}{z^2}\right)=-0,16$.

> **Conclusion.** On a $\operatorname{Im}\left(\frac{1}{z^2}\right)=\boxed{-0.16}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=1+i$, $\frac{1}{z}=\frac{1-i}{2}=\frac12-\frac12 i$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : la valeur correcte est $\frac12-\frac12 i$ et non $1-i$. Fausse. C : pour $z=2+i$, $\frac{1}{z}=\frac{2-i}{5}=\frac25-\frac15 i$, et non $2-i$, car il ne faut pas oublier de diviser par $a^2+b^2=5$. Fausse.

**Étape 3 — Vérifier la proposition D.**
D : un quotient $\frac{z}{w}$ se calcule en multipliant par l'expression conjuguée de $w$ ; il suffit que $w\ne 0$ pour que $c^2+d^2>0$. Vraie. Les affirmations vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z=1+i$, on a $\frac{1}{z}=\frac12-\frac12 i$. » et la proposition D : « Le quotient $\frac{z}{w}$ est défini dès que $w\ne 0$. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $z=\frac{a+2i}{1-i}$, on multiplie numérateur et dénominateur par $1+i$ :
$$z=\frac{(a+2i)(1+i)}{(1-i)(1+i)}=\frac{(a+2i)(1+i)}{2}.$$

**Étape 2 — Séparer parties réelle et imaginaire.**
En développant,
$$(a+2i)(1+i)=a+ai+2i+2i^2=(a-2)+i(a+2).$$
Donc
$$z=\frac{a-2}{2}+\frac{a+2}{2}i.$$

**Étape 3 — Imposer l'imaginarité pure.**
$z$ est imaginaire pur si et seulement si sa partie réelle est nulle : $\frac{a-2}{2}=0$, soit $a=2$. Alors $z=2i$, bien imaginaire pur non nul.

> **Conclusion.** On a $a=\boxed{2}$.`,
    r`**Étape 1 — Montrer l'existence de $Z=zw$.**
Soient $z$ et $w$ deux complexes non nuls. Posons $Z=zw$. Alors, comme $w\ne 0$,
$$\frac{Z}{w}=\frac{zw}{w}=z\times\frac{w}{w}=z.$$
Donc $Z=zw$ est bien solution.

**Étape 2 — Montrer l'unicité.**
Si $Z$ est une solution de $\frac{Z}{w}=z$, on multiplie les deux membres par $w\ne 0$ et on obtient $Z=zw$.

**Étape 3 — Conclure.**
La solution $Z=zw$ existe et est unique. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire l'inverse.**
Pour $z=a+ib\ne 0$,
$$\frac{1}{z}=\frac{a-ib}{a^2+b^2}=\frac{a}{a^2+b^2}-\frac{b}{a^2+b^2}i.$$

**Étape 2 — Imposer la réalité.**
Le nombre $\frac{1}{z}$ est réel si et seulement si sa partie imaginaire est nulle :
$$-\frac{b}{a^2+b^2}=0.$$
Comme $a^2+b^2>0$, cette condition équivaut à $b=0$.

**Étape 3 — Choisir la proposition.**
La condition est $b=0$, ce qui correspond à la proposition A. On vérifie que si $b=0$, alors $z=a\ne 0$ et $\frac{1}{z}=\frac{1}{a}\in\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition A : « $b=0$ ».`,
    r`**Étape 1 — Calculer le quotient.**
On multiplie numérateur et dénominateur par $2-i$, l'expression conjuguée de $2+i$ :
$$\frac{1+i}{2+i}=\frac{(1+i)(2-i)}{(2+i)(2-i)}=\frac{(1+i)(2-i)}{5}.$$

**Étape 2 — Développer et ajouter $1$.**
Or $(1+i)(2-i)=2-i+2i-i^2=2+i+1=3+i$. Donc
$$\frac{1+i}{2+i}=\frac{3+i}{5}=\frac35+\frac15 i.$$
Ainsi
$$\frac{1+i}{2+i}+1=\frac85+\frac15 i.$$

**Étape 3 — Lire et conclure.**
La partie réelle vaut $\frac85=1,6$.

> **Conclusion.** On a $\operatorname{Re}\left(\frac{1+i}{2+i}+1\right)=\boxed{1.6}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=a+ib\ne 0$, $\frac{1}{z}=\frac{a-ib}{a^2+b^2}$, donc la partie imaginaire est $\frac{-b}{a^2+b^2}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $\frac{3+i}{1+i}=\frac{(3+i)(1-i)}{2}=\frac{3-3i+i-i^2}{2}=\frac{4-2i}{2}=2-i$. Vraie. C : $\frac{1+i}{2-i}=\frac{(1+i)(2+i)}{5}=\frac{2+i+2i+i^2}{5}=\frac{1+3i}{5}$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $\frac{1}{z}=0$, alors en multipliant par $z$ on obtient $1=0$, impossible. Aucun complexe $z$ ne vérifie $\frac{1}{z}=0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z=a+ib\ne 0$, $\operatorname{Im}\left(\frac{1}{z}\right)=\frac{-b}{a^2+b^2}$. », la proposition B : « $\frac{3+i}{1+i}=2-i$. » et la proposition C : « $\frac{1+i}{2-i}=\frac{(1+i)(2+i)}{5}$. ».`,
  ],
  "exp-complexes-algebrique-p2-s3": [
    r`**Étape 1 — Calculer $i^2$ puis $i^4$.**
Par définition, $i^2=-1$. En élevant au carré,
$$i^4=(i^2)^2=(-1)^2=1.$$

**Étape 2 — Retrouver par produit.**
On peut aussi écrire $i^3=i^2\times i=-i$, puis $i^4=i^3\times i=-i^2=1$. Le cycle des puissances de $i$ est donc $i,-1,-i,1$, puis il se répète.

**Étape 3 — Conclure.**
On a bien $i^4=1$. Ce résultat permet de réduire une puissance $i^n$ en divisant $n$ par $4$ et en gardant le reste.

> **Conclusion.** On a $i^4=\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition des puissances.**
Pour $z\in\mathbb{C}$ et $n\in\mathbb{N}$, on pose $z^0=1$ et $z^{n+1}=z^n\times z$. La valeur initiale de la suite des puissances est donc toujours $1$.

**Étape 2 — Vérifier les cas usuels.**
Ainsi $z^0=1$ pour $z=2+3i$, mais aussi pour $z=1$ ou $z=i$. Cette convention assure la compatibilité avec la règle $z^{m+n}=z^m z^n$ pour $m=n=0$.

**Étape 3 — Conclure.**
La définition donne $z^0=1$ pour tout $z\in\mathbb{C}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $i^3$ comme un produit.**
On a $i^3=i^2\times i$. Or $i^2=-1$ par définition de $i$.

**Étape 2 — Simplifier.**
Ainsi
$$i^3=(-1)\times i=-i.$$
On vérifie aussi que $i^4=i^3\times i=(-i)\times i=-i^2=1$.

**Étape 3 — Choisir la proposition.**
La puissance $i^3$ vaut $-i$. La proposition A donnerait $i^3=i$, la proposition C $-1$ et la proposition D $1$ : ces valeurs sont fausses. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $-i$ ».`,
    r`**Étape 1 — Développer le carré.**
Pour $z=1+i$, on utilise $(a+b)^2=a^2+2ab+b^2$ :
$$(1+i)^2=1^2+2\times 1\times i+i^2=1+2i-1.$$

**Étape 2 — Simplifier et lire.**
Comme $i^2=-1$, les termes $1$ et $-1$ s'annulent :
$$(1+i)^2=2i.$$
La partie réelle de $2i=0+2i$ est donc $0$.

**Étape 3 — Conclure.**
On a $\operatorname{Re}\bigl((1+i)^2\bigr)=0$.

> **Conclusion.** On a $\operatorname{Re}\bigl((1+i)^2\bigr)=\boxed{0}$.`,
    r`**Étape 1 — Utiliser $(1+i)^2=2i$.**
On calcule d'abord $(1+i)^2=1+2i+i^2=2i$. Puis
$$(1+i)^4=\bigl((1+i)^2\bigr)^2=(2i)^2.$$

**Étape 2 — Calculer $(2i)^2$.**
On obtient
$$(2i)^2=2^2\times i^2=4\times(-1)=-4.$$

**Étape 3 — Choisir la proposition.**
Le résultat est $-4$, ce qui correspond à la proposition A. Les propositions $4i$ et $-4i$ oublient que $i^2=-1$.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Élever $(1+i)^4$ au carré.**
On a $(1+i)^2=2i$, donc $(1+i)^4=(2i)^2=-4$. Comme $8=4\times 2$,
$$(1+i)^8=\bigl((1+i)^4\bigr)^2=(-4)^2=16.$$

**Étape 2 — Vérifier par $(1+i)^2$.**
On a aussi $(1+i)^2=2i$, donc $(1+i)^8=((1+i)^2)^4=(2i)^4=2^4\,i^4=16\times 1=16$.

**Étape 3 — Conclure.**
Les deux calculs donnent le même résultat réel : $(1+i)^8=16$. On évite ainsi de développer huit facteurs.

> **Conclusion.** On a $(1+i)^8=\boxed{16}$.`,
    r`**Étape 1 — Rappeler la définition.**
Pour $z\ne 0$ et $n\in\mathbb{N}^*$, on pose par définition
$$z^{-n}=\frac{1}{z^n}.$$
Cela prolonge les puissances aux exposants négatifs de façon à conserver $z^{m+n}=z^m z^n$.

**Étape 2 — Vérifier un exemple.**
Ainsi pour $z=1+i$ et $n=1$, on a $z^{-1}=\frac{1}{1+i}=\frac12-\frac12 i$, ce qui est bien l'inverse de $z$.

**Étape 3 — Conclure.**
L'égalité $z^{-n}=\frac{1}{z^n}$ est la définition même des exposants négatifs. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser $(1+i)^4$ et $(1+i)^2$.**
On a $6=4+2$ et $z^{m+n}=z^m z^n$, donc
$$(1+i)^6=(1+i)^4\times(1+i)^2.$$

**Étape 2 — Remplacer par les valeurs connues.**
Or $(1+i)^4=((1+i)^2)^2=(2i)^2=-4$ et $(1+i)^2=2i$. Ainsi
$$(1+i)^6=(-4)\times 2i=-8i.$$

**Étape 3 — Choisir la proposition.**
Le résultat $-8i$ correspond à la proposition D. Les propositions A et B donnent des nombres réels, et la proposition C le signe opposé : elles sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $-8i$ ».`,
    r`**Étape 1 — Appliquer $(zw)^n=z^n w^n$.**
Pour $z=2i$ et $n=4$, on écrit $2i=2\times i$ et on applique la règle du produit élevé à une puissance :
$$(2i)^4=2^4\times i^4.$$

**Étape 2 — Calculer.**
Comme $2^4=16$ et $i^4=(i^2)^2=(-1)^2=1$, on obtient
$$(2i)^4=16\times 1=16.$$

**Étape 3 — Vérifier et conclure.**
On peut aussi écrire $(2i)^2=4i^2=-4$, donc $(2i)^4=(-4)^2=16$. Les deux méthodes donnent le même résultat : $(2i)^4=16$.

> **Conclusion.** On a $(2i)^4=\boxed{16}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $(1+i)^2=1+2i+i^2=1+2i-1=2i$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $(1+i)^4=((1+i)^2)^2=(2i)^2=4i^2=-4$. Vraie. C : $(1+i)^8=((1+i)^4)^2=(-4)^2=16$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $i^3=i^2\times i=-i$, et non $-1$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(1+i)^2=2i$ », la proposition B : « $(1+i)^4=-4$ » et la proposition C : « $(1+i)^8=16$ ».`,
    r`**Étape 1 — Calculer $(1-i)^2$.**
On développe :
$$(1-i)^2=1-2i+i^2=1-2i-1=-2i.$$

**Étape 2 — Élever au cube.**
Comme $6=2\times 3$ et $(z^m)^n=z^{mn}$,
$$(1-i)^6=\bigl((1-i)^2\bigr)^3=(-2i)^3.$$
Or $(-2i)^3=(-2)^3 i^3=-8\times(-i)=8i$.

**Étape 3 — Lire et conclure.**
L'écriture $8i=0+8i$ montre que la partie réelle est nulle et que la partie imaginaire vaut $8$. Le résultat est bien cohérent avec un nombre imaginaire pur.

> **Conclusion.** On a $\operatorname{Im}\bigl((1-i)^6\bigr)=\boxed{8}$.`,
    r`**Étape 1 — Rappeler la règle pour les exposants positifs.**
Pour $z\in\mathbb{C}$ et $m,n\in\mathbb{N}$, on a $(z^m)^n=z^{mn}$, car élever $z^m$ à la puissance $n$ revient à multiplier les exposants.

**Étape 2 — Étendre aux exposants négatifs.**
Si $z\ne 0$ et si $m$ ou $n$ est négatif, on écrit les puissances négatives comme des inverses de puissances positives. Les règles de calcul des fractions dans $\mathbb{C}$ donnent alors encore $(z^m)^n=z^{mn}$.

**Étape 3 — Conclure.**
La règle reste valable pour $z\ne 0$ et $m,n\in\mathbb{Z}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Réduire l'exposant modulo $4$.**
Les puissances de $i$ se répètent selon le cycle $i^0=1$, $i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$. On divise $2026$ par $4$ :
$$2026=4\times 506+2.$$

**Étape 2 — Calculer la puissance.**
Ainsi
$$i^{2026}=i^{4\times 506+2}=\left(i^4\right)^{506}\times i^2=1^{506}\times(-1)=-1.$$

**Étape 3 — Choisir la proposition.**
Le résultat $-1$ correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-1$ ».`,
    r`**Étape 1 — Calculer $z^4$.**
Pour $z=1+i$, on sait que $z^2=(1+i)^2=2i$, donc
$$z^4=(z^2)^2=(2i)^2=4i^2=-4.$$
En particulier $z\ne 0$, car $z^4\ne 0$.

**Étape 2 — Prendre l'inverse.**
Par définition des puissances négatives, $z^{-4}=\frac{1}{z^4}$. Ainsi
$$z^{-4}=\frac{1}{-4}=-\frac14.$$

**Étape 3 — Lire et conclure.**
Le nombre $-\frac14=-0,25$ est réel : sa partie réelle vaut $-0,25$ et sa partie imaginaire est nulle.

> **Conclusion.** On a $\operatorname{Re}(z^{-4})=\boxed{-0.25}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z\ne 0$ et $n\in\mathbb{N}^*$, la puissance négative est définie par $z^{-n}=\frac{1}{z^n}$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : $i^3=i^2\times i=-i$. Vraie. D : pour $n\in\mathbb{N}$ et $z,w\in\mathbb{C}$, $(zw)^n=z^n w^n$ : la multiplication est commutative et associative, donc les facteurs se regroupent. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : $(z^2)^3=z^{2\times 3}=z^6$, et non $z^5$, car les exposants se multiplient et ne s'additionnent pas. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z\ne 0$ et $n\in\mathbb{N}^*$, $z^{-n}=\frac{1}{z^n}$. », la proposition B : « $i^3=-i$. » et la proposition D : « Pour tous complexes $z,w$ et tout $n\in\mathbb{N}$, $(zw)^n=z^n w^n$. ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $10=8+2$. La règle $z^{m+n}=z^m z^n$ donne donc
$$(1+i)^{10}=(1+i)^8\times(1+i)^2.$$

**Étape 2 — Calculer chaque facteur.**
On a $(1+i)^2=2i$, puis $(1+i)^4=-4$ et $(1+i)^8=16$. Ainsi
$$(1+i)^{10}=16\times 2i=32i.$$

**Étape 3 — Lire et conclure.**
Dans l'écriture $32i=0+32i$, la partie réelle vaut $0$ et la partie imaginaire vaut $32$.

> **Conclusion.** On a $\operatorname{Im}\bigl((1+i)^{10}\bigr)=\boxed{32}$.`,
    r`**Étape 1 — Rappeler la remarque du cours.**
Dans $\mathbb{R}$, $\sqrt{a}$ n'est défini que pour $a\ge 0$ et $\sqrt{a^2}=|a|$. Dans $\mathbb{C}$, il n'existe pas de fonction racine carrée globale prolongeant celle de $\mathbb{R}_+$.

**Étape 2 — Expliquer l'obstacle.**
Tout complexe non nul possède deux racines carrées opposées. Par exemple $i^2=-1$ et $(-i)^2=-1$ : on ne peut pas choisir une racine de façon cohérente pour tous les complexes. On n'écrit donc pas $\sqrt{-1}$ pour désigner $i$.

**Étape 3 — Conclure.**
L'égalité $\sqrt{z^2}=z$ pour tout $z\in\mathbb{C}$ n'a pas de sens avec une telle fonction globale. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écarter la proposition A.**
A : $(1+i)^2=2i$ et non $2$. Fausse.

**Étape 2 — Écarter les propositions B et D.**
B : $i^3=-i$ et non $i$. Fausse. D : $(1+i)^4=((1+i)^2)^2=(2i)^2=-4$ et non $4$. Fausse.

**Étape 3 — Vérifier la proposition C.**
C : $(1+i)^6=(1+i)^4(1+i)^2=(-4)\times(2i)=-8i$. Vraie. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $(1+i)^6=-8i$ ».`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
Pour $z=1+i$, la somme $S=1+z+z^2+\cdots+z^7$ vérifie
$$(z-1)S=z^8-1,$$
car les termes se simplifient par différence. Comme $z-1=i\ne 0$,
$$S=\frac{z^8-1}{z-1}.$$

**Étape 2 — Calculer $S$.**
On sait que $z^8=(1+i)^8=16$, donc
$$S=\frac{16-1}{i}=\frac{15}{i}=15\times(-i)=-15i.$$

**Étape 3 — Lire et conclure.**
La partie imaginaire de $S=-15i$ vaut $-15$.

> **Conclusion.** On a $\operatorname{Im}\bigl(1+z+\cdots+z^7\bigr)=\boxed{-15}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $(1+i)^6=(1+i)^4(1+i)^2=(-4)\times 2i=-8i$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : $(1+i)^8=((1+i)^4)^2=(-4)^2=16$. Vraie.

**Étape 3 — Écarter les propositions C et D.**
C : $(1+i)^4=-4$ et non $4$. Fausse. D : dans $\mathbb{C}$, il n'existe pas de fonction racine carrée globale prolongeant celle de $\mathbb{R}_+$ ; on n'écrit pas $\sqrt{-1}$ comme une fonction. Fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(1+i)^6=-8i$. » et la proposition B : « $(1+i)^8=16$. ».`,
  ],
  "exp-complexes-algebrique-p3-s0": [
    r`**Étape 1 — Écrire le conjugué de $z$.**
Pour $z=2+3i$, la définition du conjugué donne
$$\overline{z}=2-3i.$$
On change le signe de la partie imaginaire et on conserve la partie réelle.

**Étape 2 — Identifier la partie imaginaire.**
Dans l'écriture algébrique $2-3i=2+(-3)i$, la partie imaginaire est le coefficient de $i$, soit $-3$. La partie réelle vaut toujours $2$.

**Étape 3 — Conclure.**
On a donc $\operatorname{Im}(\overline{z})=-3$.

> **Conclusion.** On a $\operatorname{Im}(\overline{z})=\boxed{-3}$.`,
    r`**Étape 1 — Écrire $z=a+ib$.**
Soit $z=a+ib$ avec $a,b\in\mathbb{R}$. Par définition du conjugué,
$$\overline{z}=a-ib.$$

**Étape 2 — Conjuguer une seconde fois.**
On applique à nouveau la définition à $\overline{z}=a+i(-b)$ : on change le signe de sa partie imaginaire $-b$, ce qui donne
$$\overline{\overline{z}}=a+i(-(-b))=a+ib=z.$$

**Étape 3 — Conclure.**
Le conjugué du conjugué redonne toujours le nombre de départ. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la partie imaginaire de $z$.**
Le nombre $z=1-2i=1+(-2)i$ a pour partie réelle $1$ et pour partie imaginaire $-2$.

**Étape 2 — Appliquer la définition.**
Le conjugué de $a+ib$ est $a-ib$. Ici $a=1$ et $b=-2$, donc
$$\overline{z}=1-(-2)i=1+2i.$$

**Étape 3 — Choisir la proposition.**
Le conjugué de $1-2i$ est $1+2i$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1+2i$ ».`,
    r`**Étape 1 — Calculer le conjugué.**
Pour $z=4-5i$, on a $a=4$ et $b=-5$. Donc
$$\overline{z}=4-(-5)i=4+5i.$$

**Étape 2 — Lire la partie réelle.**
Dans $4+5i$, la partie réelle est $4$ et la partie imaginaire vaut $5$. Le conjugué conserve la partie réelle et change le signe de la partie imaginaire.

**Étape 3 — Conclure.**
On a $\operatorname{Re}(\overline{z})=4$.

> **Conclusion.** On a $\operatorname{Re}(\overline{z})=\boxed{4}$.`,
    r`**Étape 1 — Écrire $z=a+ib$ et $w=c+id$.**
Avec $a,b,c,d\in\mathbb{R}$, on a
$$\overline{z}+\overline{w}=(a-ib)+(c-id)=(a+c)-i(b+d).$$

**Étape 2 — Comparer avec le conjugué de la somme.**
Or $z+w=(a+c)+i(b+d)$, donc
$$\overline{z+w}=(a+c)-i(b+d).$$
Les deux expressions coïncident : $\overline{z+w}=\overline{z}+\overline{w}$.

**Étape 3 — Choisir la proposition.**
Seule la proposition B énonce cette propriété correctement.

> **Conclusion.** La bonne réponse est la proposition B : « $\overline{z+w}=\overline{z}+\overline{w}$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=1+i$,
$$z^2=(1+i)^2=1+2i+i^2=1+2i-1=2i.$$

**Étape 2 — Conjuguer le résultat.**
Le conjugué de $2i=0+2i$ est
$$\overline{z^2}=-2i.$$
On peut aussi appliquer la propriété $\overline{z^2}=(\overline{z})^2$ avec $\overline{z}=1-i$.

**Étape 3 — Lire et conclure.**
Dans $-2i=0+(-2)i$, la partie imaginaire vaut $-2$.

> **Conclusion.** On a $\operatorname{Im}(\overline{z^2})=\boxed{-2}$.`,
    r`**Étape 1 — Relier l'inverse à son conjugué.**
Pour $z\ne 0$, on a $z\times\frac{1}{z}=1$. En prenant le conjugué des deux membres :
$$\overline{z}\times\overline{\left(\frac{1}{z}\right)}=\overline{1}=1.$$

**Étape 2 — Reconnaître l'inverse de $\overline{z}$.**
Comme $z\ne 0$, on a $\overline{z}\ne 0$. L'égalité précédente montre que $\overline{\left(\frac{1}{z}\right)}$ est l'inverse de $\overline{z}$, c'est-à-dire
$$\overline{\left(\frac{1}{z}\right)}=\frac{1}{\overline{z}}.$$

**Étape 3 — Conclure.**
La propriété annoncée est exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $\overline{z}$.**
Pour $z=2+i$, on a
$$\overline{z}=2-i.$$

**Étape 2 — Additionner $z$ et son conjugué.**
Ainsi
$$z+\overline{z}=(2+i)+(2-i)=4.$$
Les parties imaginaires $i$ et $-i$ s'annulent, tandis que les parties réelles s'additionnent.

**Étape 3 — Choisir la proposition.**
Le résultat est le réel $4$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Calculer $\overline{z}$.**
Pour $z=3+2i$, la partie imaginaire est $2$, donc
$$\overline{z}=3-2i.$$

**Étape 2 — Calculer la différence.**
On soustrait terme à terme :
$$z-\overline{z}=(3+2i)-(3-2i)=3+2i-3+2i=4i.$$
Les parties réelles s'annulent et les parties imaginaires s'ajoutent.

**Étape 3 — Contrôler et conclure.**
Plus généralement, $z-\overline{z}=2i\,\operatorname{Im}(z)=2i\times 2=4i$. Dans $4i$, la partie imaginaire vaut $4$ et la partie réelle vaut $0$.

> **Conclusion.** On a $\operatorname{Im}(z-\overline{z})=\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en écrivant $z=a+ib$, $\overline{z}=a-ib$, puis $\overline{\overline{z}}=a+ib=z$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $\overline{z+w}=(a+c)-i(b+d)=\overline{z}+\overline{w}$. Vraie. C : le conjugué d'un produit est le produit des conjugués, donc par récurrence $\overline{z^n}=(\overline{z})^n$ pour $n\in\mathbb{N}$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $\overline{z}=z$ équivaut à $a-ib=a+ib$, donc à $b=0$ : cela n'est vrai que pour les complexes réels, pas pour tous les complexes. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb{C}$, $\overline{\overline{z}}=z$. », la proposition B : « Pour tous $z,w\in\mathbb{C}$, $\overline{z+w}=\overline{z}+\overline{w}$. » et la proposition C : « Pour tout $z\in\mathbb{C}$ et tout $n\in\mathbb{N}$, $\overline{z^n}=(\overline{z})^n$. ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=2+3i$,
$$z^2=(2+3i)^2=4+12i+(3i)^2=4+12i-9=-5+12i.$$

**Étape 2 — Prendre le conjugué.**
On change le signe de la partie imaginaire :
$$\overline{z^2}=-5-12i.$$

**Étape 3 — Vérifier par la propriété des puissances.**
On a $\overline{z}=2-3i$, donc $(\overline{z})^2=4-12i-9=-5-12i=\overline{z^2}$. Dans $-5-12i$, la partie imaginaire vaut $-12$.

> **Conclusion.** On a $\operatorname{Im}(\overline{z^2})=\boxed{-12}$.`,
    r`**Étape 1 — Écrire les développements.**
Pour $z=a+ib$ et $w=c+id$, on a
$$zw=(ac-bd)+i(ad+bc).$$
Donc
$$\overline{zw}=(ac-bd)-i(ad+bc).$$

**Étape 2 — Calculer $\overline{z}\,\overline{w}$.**
D'autre part,
$$\overline{z}\,\overline{w}=(a-ib)(c-id)=ac-iad-ibc+i^2bd.$$
Comme $i^2=-1$ et $i(ad+bc)=iad+ibc$, on obtient
$$\overline{z}\,\overline{w}=(ac-bd)-i(ad+bc).$$

**Étape 3 — Conclure.**
Les deux expressions sont égales : $\overline{zw}=\overline{z}\,\overline{w}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit $zw$.**
Avec $z=1+i$ et $w=2-i$,
$$zw=(1+i)(2-i)=2-i+2i-i^2=2+i+1=3+i.$$

**Étape 2 — Prendre le conjugué.**
On obtient alors
$$\overline{zw}=\overline{3+i}=3-i.$$
On peut vérifier avec $\overline{z}\,\overline{w}=(1-i)(2+i)=2+i-2i-i^2=3-i$.

**Étape 3 — Choisir la proposition.**
Le résultat $3-i$ correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $3-i$ ».`,
    r`**Étape 1 — Calculer l'inverse de $z$.**
Pour $z=1+2i$, on a $a^2+b^2=1^2+2^2=5$, donc
$$\frac{1}{z}=\frac{1-2i}{5}=\frac15-\frac25 i.$$

**Étape 2 — Prendre le conjugué.**
Ainsi
$$\overline{\left(\frac{1}{z}\right)}=\overline{\frac15-\frac25 i}=\frac15+\frac25 i.$$
On peut aussi utiliser $\overline{\left(\frac{1}{z}\right)}=\frac{1}{\overline{z}}=\frac{1}{1-2i}=\frac{1+2i}{5}$.

**Étape 3 — Lire et conclure.**
La partie imaginaire vaut $\frac25=0,4$.

> **Conclusion.** On a $\operatorname{Im}\left(\overline{\frac{1}{z}}\right)=\boxed{0.4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : le conjugué de $2+3i$ est $2-3i$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : $(1+i)^2=2i$, donc $\overline{(1+i)^2}=\overline{2i}=-2i$. Vraie. D : le conjugué de $1+i$ est $1-i$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : $\overline{1-i}=1+i$, puis $\overline{\overline{1-i}}=\overline{1+i}=1-i$, et non $1+i$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{2+3i}=2-3i$ », la proposition B : « $\overline{(1+i)^2}=-2i$ » et la proposition D : « $\overline{1+i}=1-i$ ».`,
    r`**Étape 1 — Calculer $z^3$.**
Pour $z=1+i$, on a $z^2=2i$, donc
$$z^3=z^2\times z=2i(1+i)=2i+2i^2=-2+2i.$$

**Étape 2 — Prendre le conjugué.**
Ainsi
$$\overline{z^3}=\overline{-2+2i}=-2-2i.$$

**Étape 3 — Lire et conclure.**
Dans $-2-2i$, la partie imaginaire vaut $-2$. On peut vérifier avec $(\overline{z})^3=(1-i)^3$ : $(1-i)^2=-2i$, donc $(1-i)^3=-2i(1-i)=-2i-2=-2-2i$.

> **Conclusion.** On a $\operatorname{Im}(\overline{z^3})=\boxed{-2}$.`,
    r`**Étape 1 — Démontrer la formule de la somme.**
Pour $z=a+ib$ et $w=c+id$,
$$\overline{z+w}=\overline{(a+c)+i(b+d)}=(a+c)-i(b+d).$$
Et $\overline{z}+\overline{w}=(a-ib)+(c-id)=(a+c)-i(b+d)$. Donc $\overline{z+w}=\overline{z}+\overline{w}$.

**Étape 2 — Démontrer la formule du produit.**
On a $zw=(ac-bd)+i(ad+bc)$, donc
$$\overline{zw}=(ac-bd)-i(ad+bc).$$
Par ailleurs $\overline{z}\,\overline{w}=(a-ib)(c-id)=ac-iad-ibc+i^2bd=(ac-bd)-i(ad+bc)$. Donc $\overline{zw}=\overline{z}\,\overline{w}$.

**Étape 3 — Conclure.**
Les deux formules annoncées sont vraies pour tous complexes $z$ et $w$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier un exemple.**
Prenons $z=2+i$. Alors $z^2=3+4i$, donc $\overline{z^2}=3-4i$. Par ailleurs $\overline{z}=2-i$ et $(\overline{z})^2=4-4i+i^2=3-4i$. La différence vaut $0$.

**Étape 2 — Expliquer pourquoi c'est général.**
Pour tout complexe $z$, la propriété du conjugué pour les puissances donne
$$\overline{z^2}=(\overline{z})^2.$$
Ainsi $\overline{z^2}-(\overline{z})^2=0$ pour tout $z\in\mathbb{C}$.

**Étape 3 — Choisir la proposition.**
La différence vaut toujours $0$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Calculer le quotient.**
Pour $z=1+2i$,
$$\frac{z}{1+i}=\frac{(1+2i)(1-i)}{(1+i)(1-i)}=\frac{1-i+2i-2i^2}{2}.$$
Comme $-2i^2=2$, le numérateur vaut $(1-i+2i+2)=3+i$. Donc
$$\frac{z}{1+i}=\frac{3+i}{2}=\frac32+\frac12 i.$$

**Étape 2 — Prendre le conjugué.**
On obtient
$$\overline{\left(\frac{z}{1+i}\right)}=\frac32-\frac12 i.$$

**Étape 3 — Lire et conclure.**
La partie réelle vaut $\frac32=1,5$.

> **Conclusion.** On a $\operatorname{Re}\left(\overline{\frac{z}{1+i}}\right)=\boxed{1.5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=a+ib$, $z+\overline{z}=(a+ib)+(a-ib)=2a\in\mathbb{R}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $z-\overline{z}=(a+ib)-(a-ib)=2ib=2i\,\operatorname{Im}(z)$, qui est un imaginaire pur. Vraie. C : le conjugué d'un produit est le produit des conjugués ; par récurrence sur $n$, $\overline{z^n}=(\overline{z})^n$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $\overline{zw}=\overline{z}\,\overline{w}$ et non $\overline{z}+\overline{w}$ ; par exemple avec $z=w=i$, $\overline{zw}=\overline{-1}=-1$ alors que $\overline{z}+\overline{w}=-i-i=-2i$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb{C}$, $z+\overline{z}$ est réel. », la proposition B : « Pour tout $z\in\mathbb{C}$, $z-\overline{z}$ est imaginaire pur. » et la proposition C : « Pour tout $z\in\mathbb{C}$ et tout $n\in\mathbb{N}$, $\overline{z^n}=(\overline{z})^n$. ».`,
  ],
  "exp-complexes-algebrique-p3-s1": [
    r`**Étape 1 — Écrire le conjugué.**
Pour $z=3+4i$, on change le signe de la partie imaginaire :
$$\overline{z}=3-4i.$$

**Étape 2 — Additionner.**
On regroupe les parties réelles et les parties imaginaires :
$$z+\overline{z}=(3+4i)+(3-4i)=3+3+i(4-4)=6.$$
Les parties imaginaires s'annulent et les parties réelles s'additionnent.

**Étape 3 — Contrôler et conclure.**
La somme vaut $6$, ce qui est cohérent avec la formule générale $z+\overline{z}=2\operatorname{Re}(z)=2\times 3=6$.

> **Conclusion.** On a $z+\overline{z}=\boxed{6}$.`,
    r`**Étape 1 — Écrire $z=a+ib$.**
Soit $z=a+ib$ avec $a,b\in\mathbb{R}$. Alors $\operatorname{Re}(z)=a$, $\operatorname{Im}(z)=b$ et
$$\overline{z}=a-ib.$$

**Étape 2 — Calculer la somme.**
En additionnant,
$$z+\overline{z}=(a+ib)+(a-ib)=2a+i(b-b)=2a.$$
Or $a=\operatorname{Re}(z)$, donc $z+\overline{z}=2\operatorname{Re}(z)$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout complexe $z$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le conjugué de $z$.**
Pour $z=2-5i$, on a
$$\overline{z}=2+5i.$$

**Étape 2 — Calculer la différence.**
On soustrait :
$$z-\overline{z}=(2-5i)-(2+5i)=2-5i-2-5i=-10i.$$
Les parties réelles s'annulent et les parties imaginaires se retranchent.

**Étape 3 — Choisir la proposition.**
Le résultat est $-10i$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-10i$ ».`,
    r`**Étape 1 — Relier la différence à la partie imaginaire.**
Pour $z=a+ib$, on a
$$z-\overline{z}=(a+ib)-(a-ib)=2ib=2i\,\operatorname{Im}(z).$$

**Étape 2 — Résoudre l'équation.**
L'énoncé donne $z-\overline{z}=6i$, donc
$$2i\,\operatorname{Im}(z)=6i.$$
En divisant par $2i\ne 0$, on obtient $\operatorname{Im}(z)=3$.

**Étape 3 — Conclure.**
La partie imaginaire de $z$ vaut $3$ ; la partie réelle n'est pas déterminée par cette seule donnée.

> **Conclusion.** On a $\operatorname{Im}(z)=\boxed{3}$.`,
    r`**Étape 1 — Écrire $z=a+ib$.**
Avec $a,b\in\mathbb{R}$, on a $\overline{z}=a-ib$ et
$$z+\overline{z}=2a.$$

**Étape 2 — Reconnaître la partie réelle.**
Comme $a=\operatorname{Re}(z)$, il vient
$$z+\overline{z}=2\operatorname{Re}(z).$$
De même, $z-\overline{z}=2ib=2i\,\operatorname{Im}(z)$, ce qui écarte les autres propositions.

**Étape 3 — Choisir la proposition.**
L'égalité correcte est $z+\overline{z}=2\operatorname{Re}(z)$, soit la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2\operatorname{Re}(z)$ ».`,
    r`**Étape 1 — Calculer $z+\overline{z}$.**
Pour $z=4-3i$, le conjugué est $\overline{z}=4+3i$. Donc
$$z+\overline{z}=(4-3i)+(4+3i)=8.$$

**Étape 2 — Diviser par $2$.**
En divisant par $2$, on obtient
$$\frac{z+\overline{z}}{2}=\frac{8}{2}=4.$$
C'est bien la partie réelle de $z$, puisque $\operatorname{Re}(4-3i)=4$.

**Étape 3 — Conclure.**
La valeur cherchée est $4$. La partie imaginaire $-3$ n'intervient pas dans ce résultat.

> **Conclusion.** On a $\frac{z+\overline{z}}{2}=\boxed{4}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $z=a+ib$ avec $a,b\in\mathbb{R}$,
$$z-\overline{z}=(a+ib)-(a-ib)=2ib.$$

**Étape 2 — Reconnaître un imaginaire pur.**
Le nombre $2b$ est réel, donc $2ib$ est de la forme $i\times(\text{réel})$ : c'est un imaginaire pur. Sa partie réelle est nulle.

**Étape 3 — Conclure.**
Pour tout complexe $z$, $z-\overline{z}$ est imaginaire pur. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $z=a+ib$.**
Avec $a,b\in\mathbb{R}$, on a
$$z+\overline{z}=2a \qquad \text{et} \qquad z-\overline{z}=2ib.$$

**Étape 2 — Exprimer la partie imaginaire.**
Ainsi $2ib=z-\overline{z}$. En divisant par $2i\ne 0$,
$$b=\frac{z-\overline{z}}{2i}.$$
Comme $b=\operatorname{Im}(z)$, on obtient $\operatorname{Im}(z)=\frac{z-\overline{z}}{2i}$.

**Étape 3 — Choisir la proposition.**
Seule la proposition C donne la bonne expression, avec la division par $2i$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{z-\overline{z}}{2i}$ ».`,
    r`**Étape 1 — Calculer $\overline{z}$.**
Pour $z=2+5i$, on a
$$\overline{z}=2-5i.$$

**Étape 2 — Calculer la différence puis diviser.**
On a $z-\overline{z}=(2+5i)-(2-5i)=10i$. Donc
$$\frac{z-\overline{z}}{2i}=\frac{10i}{2i}=5.$$

**Étape 3 — Conclure.**
On retrouve bien $\operatorname{Im}(z)=5$, conformément à la formule $\operatorname{Im}(z)=\frac{z-\overline{z}}{2i}$.

> **Conclusion.** On a $\frac{z-\overline{z}}{2i}=\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=a+ib$, $z+\overline{z}=2a=2\operatorname{Re}(z)$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $z-\overline{z}=2ib=2i\,\operatorname{Im}(z)$. Vraie. C : en divisant l'égalité précédente par $2$, $\operatorname{Re}(z)=\frac{z+\overline{z}}{2}$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $\operatorname{Im}(z)=\frac{z-\overline{z}}{2i}$ et non $\frac{z-\overline{z}}{2}$, car il faut diviser par $2i$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb{C}$, $z+\overline{z}=2\operatorname{Re}(z)$. », la proposition B : « Pour tout $z\in\mathbb{C}$, $z-\overline{z}=2i\,\operatorname{Im}(z)$. » et la proposition C : « Pour tout $z\in\mathbb{C}$, $\operatorname{Re}(z)=\frac{z+\overline{z}}{2}$. ».`,
    r`**Étape 1 — Exprimer la partie réelle.**
Pour $z=a+ib$, on a $z+\overline{z}=2a$. L'égalité $z+\overline{z}=8$ donne donc
$$2a=8 \iff a=4.$$

**Étape 2 — Exprimer la partie imaginaire.**
De même, $z-\overline{z}=2ib$. L'égalité $z-\overline{z}=6i$ donne
$$2b=6 \iff b=3.$$

**Étape 3 — Additionner et conclure.**
Ainsi $\operatorname{Re}(z)=4$ et $\operatorname{Im}(z)=3$, donc
$$\operatorname{Re}(z)+\operatorname{Im}(z)=4+3=7.$$

> **Conclusion.** On a $\operatorname{Re}(z)+\operatorname{Im}(z)=\boxed{7}$.`,
    r`**Étape 1 — Montrer le sens direct.**
Si $z\in\mathbb{R}$, alors $z=a+0i$ avec $a\in\mathbb{R}$, donc $\overline{z}=a=z$.

**Étape 2 — Montrer la réciproque.**
Si $\overline{z}=z$, écrivons $z=a+ib$. Alors $a-ib=a+ib$, donc $2ib=0$ et $b=0$. Ainsi $z=a\in\mathbb{R}$.

**Étape 3 — Conclure.**
L'équivalence est démontrée : $z\in\mathbb{R}$ si et seulement si $\overline{z}=z$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $\overline{z}$.**
Pour $z=3-2i$, on change le signe de la partie imaginaire :
$$\overline{z}=3+2i.$$

**Étape 2 — Calculer la différence.**
On soustrait les deux écritures :
$$z-\overline{z}=(3-2i)-(3+2i)=3-2i-3-2i=-4i.$$

**Étape 3 — Diviser et choisir.**
Ainsi
$$\frac{z-\overline{z}}{2i}=\frac{-4i}{2i}=-2.$$
On retrouve $\operatorname{Im}(z)=-2$, ce qui correspond à la proposition D. Les autres propositions donnent $2$ ou $\pm 2i$.

> **Conclusion.** La bonne réponse est la proposition D : « $-2$ ».`,
    r`**Étape 1 — Utiliser la formule de la partie imaginaire.**
Pour tout complexe $z$, on a
$$\operatorname{Im}(z)=\frac{z-\overline{z}}{2i}.$$
Ici $z=2-3i$, donc $\operatorname{Im}(z)=-3$.

**Étape 2 — Vérifier par le calcul.**
En effet $\overline{z}=2+3i$, donc $z-\overline{z}=(2-3i)-(2+3i)=-6i$, puis
$$\frac{-6i}{2i}=-3.$$

**Étape 3 — Conclure.**
La valeur cherchée est $-3$.

> **Conclusion.** On a $\frac{z-\overline{z}}{2i}=\boxed{-3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $z\in\mathbb{R}$, alors $z=a$ et $\overline{z}=a=z$. Réciproquement, $\overline{z}=z$ donne $a-ib=a+ib$, donc $b=0$ et $z\in\mathbb{R}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $z\in i\mathbb{R}$ signifie $z=ib$ avec $b$ réel. Alors $\overline{z}=-ib=-z$. Réciproquement, $\overline{z}=-z$ donne $a-ib=-a-ib$, donc $a=0$ et $z\in i\mathbb{R}$. Vraie. C : la partie réelle de $z$ est par définition un réel. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $z-\overline{z}=2i\,\operatorname{Im}(z)$ est imaginaire pur, pas nécessairement réel. Par exemple $z=i$ donne $z-\overline{z}=2i\notin\mathbb{R}$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb{C}$, $z\in\mathbb{R}$ si et seulement si $\overline{z}=z$. », la proposition B : « Pour tout $z\in\mathbb{C}$, $z\in i\mathbb{R}$ si et seulement si $\overline{z}=-z$. » et la proposition C : « Pour tout $z\in\mathbb{C}$, $\operatorname{Re}(z)$ est un nombre réel. ».`,
    r`**Étape 1 — Trouver la partie réelle.**
Pour $z=a+ib$, on a $z+\overline{z}=2a$. Donc
$$z+\overline{z}=12 \iff 2a=12 \iff a=6.$$

**Étape 2 — Trouver la partie imaginaire.**
De même, $z-\overline{z}=2ib$. Donc
$$z-\overline{z}=10i \iff 2b=10 \iff b=5.$$
On vérifie bien que $b$ est réel.

**Étape 3 — Additionner et conclure.**
Ainsi $\operatorname{Re}(z)=6$ et $\operatorname{Im}(z)=5$, d'où
$$\operatorname{Re}(z)+\operatorname{Im}(z)=6+5=11.$$

> **Conclusion.** On a $\operatorname{Re}(z)+\operatorname{Im}(z)=\boxed{11}$.`,
    r`**Étape 1 — Montrer que $z\in i\mathbb{R}$ entraîne $\overline{z}=-z$.**
Si $z=ib$ avec $b\in\mathbb{R}$, alors $z$ a pour partie réelle $0$ et pour partie imaginaire $b$. Donc $\overline{z}=-ib=-z$.

**Étape 2 — Montrer la réciproque.**
Si $\overline{z}=-z$, écrivons $z=a+ib$. Alors $a-ib=-a-ib$, d'où $2a=0$ et $a=0$. Ainsi $z=ib\in i\mathbb{R}$.

**Étape 3 — Conclure.**
L'équivalence $z\in i\mathbb{R}\iff\overline{z}=-z$ est vraie pour tout complexe $z$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer $z$ à l'aide des données.**
Pour $z=a+ib$, on a $a=\frac{z+\overline{z}}{2}$ et $b=\frac{z-\overline{z}}{2i}=\operatorname{Im}(z)$.

**Étape 2 — Calculer $a$ et $b$.**
La condition $z+\overline{z}=4$ donne $2a=4$, donc $a=2$. La condition $z-\overline{z}=6i$ donne $2ib=6i$, donc $b=3$.

**Étape 3 — Écrire $z$ et choisir.**
Ainsi $z=a+ib=2+3i$. On vérifie que $z+\overline{z}=4$ et $z-\overline{z}=6i$. Cela correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $2+3i$ ».`,
    r`**Étape 1 — Déterminer $a$ et $b$.**
Pour $z=a+ib$, les formules donnent $z+\overline{z}=2a$ et $z-\overline{z}=2ib$. Ainsi
$$2a=6 \iff a=3, \qquad 2ib=8i \iff b=4.$$
On vérifie que $b=4$ est bien un réel.

**Étape 2 — Calculer $a^2+b^2$.**
On obtient
$$a^2+b^2=3^2+4^2=9+16=25.$$
On peut vérifier que $z=3+4i$ convient : $z+\overline{z}=6$ et $z-\overline{z}=8i$.

**Étape 3 — Conclure.**
La valeur demandée est $25$.

> **Conclusion.** On a $a^2+b^2=\boxed{25}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=a+ib$, $z-\overline{z}=2ib=2i\,\operatorname{Im}(z)$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $z+\overline{z}=2a$, donc $\frac{z+\overline{z}}{2}=a=\operatorname{Re}(z)$. Vraie. C : de même, $\frac{z-\overline{z}}{2i}=\frac{2ib}{2i}=b=\operatorname{Im}(z)$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $z\in i\mathbb{R}$ équivaut à $\overline{z}=-z$, et non à $\overline{z}=z$ ; par exemple $z=i$ est imaginaire pur mais $\overline{z}=-i\ne i$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb{C}$, $z-\overline{z}=2i\,\operatorname{Im}(z)$. », la proposition B : « Pour tout $z\in\mathbb{C}$, $\frac{z+\overline{z}}{2}=\operatorname{Re}(z)$. » et la proposition C : « Pour tout $z\in\mathbb{C}$, $\frac{z-\overline{z}}{2i}=\operatorname{Im}(z)$. ».`,
  ],
  "exp-complexes-algebrique-p3-s2": [
    r`**Étape 1 — Écrire le conjugué.**
Pour $z=3+4i$, on change le signe de la partie imaginaire :
$$\overline{z}=3-4i.$$

**Étape 2 — Développer le produit.**
On utilise $(a+ib)(a-ib)=a^2+b^2$ avec $a=3$ et $b=4$ :
$$z\overline{z}=(3+4i)(3-4i)=3^2+4^2=9+16=25.$$
Les termes croisés $12i$ et $-12i$ s'annulent.

**Étape 3 — Contrôler et conclure.**
On obtient bien un nombre réel strictement positif : $z\overline{z}=25$.

> **Conclusion.** On a $z\overline{z}=\boxed{25}$.`,
    r`**Étape 1 — Écrire $z=a+ib$.**
Soit $z=a+ib$ avec $a,b\in\mathbb{R}$. Son conjugué est $\overline{z}=a-ib$.

**Étape 2 — Développer le produit.**
On obtient
$$z\overline{z}=(a+ib)(a-ib)=a^2-(ib)^2=a^2-i^2b^2=a^2+b^2.$$
Les carrés $a^2$ et $b^2$ sont réels et positifs ou nuls.

**Étape 3 — Conclure.**
Ainsi $z\overline{z}=a^2+b^2$ est réel positif ou nul. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le conjugué.**
Pour $z=1+i$, on a $\overline{z}=1-i$. Le produit $z\overline{z}$ s'écrit donc $(1+i)(1-i)$.

**Étape 2 — Développer le produit.**
Ainsi
$$z\overline{z}=(1+i)(1-i)=1^2+1^2=1+1=2.$$
On peut aussi développer directement : $1-i+i-i^2=1-i+i+1=2$.

**Étape 3 — Choisir la proposition.**
Le produit vaut $2$, ce qui correspond à la proposition C. Les propositions A, B et D donnent respectivement $1$, $4$ et $0$ : elles sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $z=2-3i$, la partie réelle est $a=2$ et la partie imaginaire est $b=-3$.

**Étape 2 — Appliquer la formule.**
Comme $z\overline{z}=a^2+b^2$,
$$z\overline{z}=2^2+(-3)^2=4+9=13.$$
On peut vérifier en développant : $(2-3i)(2+3i)=4+6i-6i-9i^2=4+9=13$. Les termes en $i$ s'éliminent et $-9i^2=9$.

**Étape 3 — Conclure.**
Le produit vaut $13$, qui est bien un réel strictement positif : la partie imaginaire est nulle et la partie réelle vaut $13$.

> **Conclusion.** On a $z\overline{z}=\boxed{13}$.`,
    r`**Étape 1 — Développer le produit.**
Pour $z=a+ib$ avec $a,b\in\mathbb{R}$, on a $\overline{z}=a-ib$. Donc
$$z\overline{z}=(a+ib)(a-ib)=a^2-(ib)^2.$$

**Étape 2 — Simplifier.**
Or $(ib)^2=i^2b^2=-b^2$. Ainsi
$$z\overline{z}=a^2-(-b^2)=a^2+b^2.$$
C'est un réel positif ou nul ; les autres propositions oublient le carré ou confondent avec $z+\overline{z}$.

**Étape 3 — Choisir la proposition.**
Seule la proposition B donne cette expression.

> **Conclusion.** La bonne réponse est la proposition B : « $a^2+b^2$ ».`,
    r`**Étape 1 — Écrire le conjugué.**
Pour $z=2i=0+2i$, la partie réelle est $0$ et la partie imaginaire vaut $2$. En changeant son signe, on obtient
$$\overline{z}=-2i.$$

**Étape 2 — Calculer le produit.**
Ainsi
$$z\overline{z}=(2i)(-2i)=-4i^2=-4\times(-1)=4.$$
On vérifie aussi que $a^2+b^2=0^2+2^2=4$.

**Étape 3 — Contrôler et conclure.**
Le produit est bien réel positif : $z\overline{z}=4$, avec une partie imaginaire nulle.

> **Conclusion.** On a $z\overline{z}=\boxed{4}$.`,
    r`**Étape 1 — Utiliser la formule avec les parties.**
Pour $z=a+ib$ avec $a,b\in\mathbb{R}$,
$$z\overline{z}=a^2+b^2.$$

**Étape 2 — Résoudre l'équation.**
L'égalité $z\overline{z}=0$ équivaut donc à
$$a^2+b^2=0.$$
Une somme de deux carrés réels est nulle si et seulement si chaque carré est nul : $a^2=0$ et $b^2=0$, donc $a=0$ et $b=0$. Cela signifie $z=0+0i=0$.

**Étape 3 — Vérifier la réciproque et conclure.**
Si $z=0$, alors $z\overline{z}=0\times 0=0$. L'équivalence $z\overline{z}=0$ si et seulement si $z=0$ est donc démontrée pour tout $z\in\mathbb{C}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître le produit d'un nombre et de son conjugué.**
Les nombres $z=3+i$ et $w=3-i$ sont conjugués. Donc
$$zw=z\overline{z}.$$

**Étape 2 — Calculer.**
Avec $a=3$ et $b=1$,
$$zw=3^2+1^2=9+1=10.$$
On peut vérifier en développant : $(3+i)(3-i)=9-3i+3i-i^2=9+1=10$.

**Étape 3 — Choisir la proposition.**
Le produit vaut $10$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $10$ ».`,
    r`**Étape 1 — Écrire le conjugué.**
Pour $z=1-i$, on change le signe de la partie imaginaire :
$$\overline{z}=1+i.$$

**Étape 2 — Calculer le produit.**
On applique $(a-ib)(a+ib)=a^2+b^2$ avec $a=1$ et $b=1$ :
$$z\overline{z}=(1-i)(1+i)=1^2+1^2=2.$$
En développant : $1+i-i-i^2=1+1=2$.

**Étape 3 — Conclure.**
Le produit vaut $2$, ce qui est cohérent avec $1^2+(-1)^2=2$.

> **Conclusion.** On a $z\overline{z}=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=a+ib$, $z\overline{z}=(a+ib)(a-ib)=a^2+b^2$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $a^2+b^2\ge 0$ pour tous réels $a,b$, donc $z\overline{z}\ge 0$. Vraie. C : $z\overline{z}=a^2+b^2=0$ équivaut à $a=b=0$, c'est-à-dire $z=0$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $z\overline{z}=a^2+b^2$ est un réel positif, jamais imaginaire pur non nul. Par exemple pour $z=1$, $z\overline{z}=1$ est réel. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z=a+ib$ avec $a,b\in\mathbb{R}$, $z\overline{z}=a^2+b^2$. », la proposition B : « Pour tout $z\in\mathbb{C}$, $z\overline{z}\ge 0$. » et la proposition C : « Pour tout $z\in\mathbb{C}$, $z\overline{z}=0$ si et seulement si $z=0$. ».`,
    r`**Étape 1 — Écrire $z=x+iy$.**
Posons $z=x+iy$ avec $x,y\in\mathbb{R}$. Alors $\overline{z}=x-iy$ et
$$3z-\overline{z}=3(x+iy)-(x-iy)=2x+4iy.$$

**Étape 2 — Identifier parties réelle et imaginaire.**
L'équation $3z-\overline{z}=8+4i$ donne donc
$$2x=8 \quad \text{et} \quad 4y=4,$$
d'où $x=4$ et $y=1$. L'unique solution est $z=4+i$.

**Étape 3 — Calculer et conclure.**
Ainsi $\operatorname{Re}(z)+\operatorname{Im}(z)=4+1=5$.

> **Conclusion.** On a $\operatorname{Re}(z)+\operatorname{Im}(z)=\boxed{5}$.`,
    r`**Étape 1 — Multiplier numérateur et dénominateur par $z$.**
Soit $z\ne 0$. Alors
$$\frac{z}{\overline{z}}=\frac{z\times z}{\overline{z}\times z}=\frac{z^2}{z\overline{z}}.$$
Cette transformation est licite car $z\ne 0$.

**Étape 2 — Contrôler le dénominateur.**
On a $z\overline{z}=a^2+b^2>0$ si $z=a+ib\ne 0$, donc le dénominateur $z\overline{z}$ est non nul. L'égalité a bien un sens.

**Étape 3 — Conclure.**
L'égalité $\frac{z}{\overline{z}}=\frac{z^2}{z\overline{z}}$ est vraie pour tout $z\ne 0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire le quotient.**
Pour $z=1+i$, on a $\overline{z}=1-i$. Donc
$$\frac{\overline{z}}{z}=\frac{1-i}{1+i}.$$

**Étape 2 — Multiplier par le conjugué du dénominateur.**
On multiplie numérateur et dénominateur par $1-i$ :
$$\frac{\overline{z}}{z}=\frac{(1-i)(1-i)}{(1+i)(1-i)}=\frac{(1-i)^2}{2}.$$
Or $(1-i)^2=1-2i+i^2=-2i$, donc le quotient vaut $\frac{-2i}{2}=-i$.

**Étape 3 — Choisir la proposition.**
Le résultat $-i$ correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-i$ ».`,
    r`**Étape 1 — Écrire le quotient.**
Pour $z=2-i$, on a $\overline{z}=2+i$, donc
$$\frac{\overline{z}}{z}=\frac{2+i}{2-i}.$$

**Étape 2 — Calculer.**
On multiplie par $2+i$ :
$$\frac{2+i}{2-i}=\frac{(2+i)^2}{(2-i)(2+i)}=\frac{4+4i+i^2}{4+1}.$$
Comme $i^2=-1$, le numérateur vaut $3+4i$. Ainsi
$$\frac{\overline{z}}{z}=\frac{3+4i}{5}=\frac35+\frac45 i.$$

**Étape 3 — Lire et conclure.**
La partie imaginaire vaut $\frac45=0,8$.

> **Conclusion.** On a $\operatorname{Im}\left(\frac{\overline{z}}{z}\right)=\boxed{0.8}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=a+ib$, $z\overline{z}=a^2+b^2\ge 0$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $z=2i$, $z\overline{z}=(2i)(-2i)=-4i^2=4$. Vraie. C : $z\overline{z}$ est réel, donc il est égal à son conjugué : $\overline{z\overline{z}}=z\overline{z}$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $z\overline{z}=a^2+b^2$ est réel positif ou nul, et non imaginaire pur en général. Par exemple $z=1$ donne $z\overline{z}=1\in\mathbb{R}$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb{C}$, $z\overline{z}$ est un réel positif ou nul. », la proposition B : « Pour $z=2i$, $z\overline{z}=4$. » et la proposition C : « Pour tout $z\in\mathbb{C}$, $\overline{z\overline{z}}=z\overline{z}$. ».`,
    r`**Étape 1 — Écrire l'équation avec $a$ et $b$.**
Soit $z=a+ib$ avec $a,b\in\mathbb{R}$. Alors $\overline{z}=a-ib$ et
$$2z-\overline{z}=2(a+ib)-(a-ib)=2a+2ib-a+ib=a+3ib.$$

**Étape 2 — Identifier les parties réelle et imaginaire.**
L'équation $2z-\overline{z}=5+3i$ donne donc
$$a=5 \quad \text{et} \quad 3b=3,$$
d'où $b=1$. L'unique solution est $z=5+i$.

**Étape 3 — Calculer et conclure.**
Ainsi $a+b=5+1=6$. On vérifie que $2(5+i)-(5-i)=10+2i-5+i=5+3i$.

> **Conclusion.** On a $a+b=\boxed{6}$.`,
    r`**Étape 1 — Écrire $z=a+ib$.**
Soit $z=a+ib$ avec $a,b\in\mathbb{R}$. On a $\operatorname{Re}(z)=a$, $\operatorname{Im}(z)=b$ et $\overline{z}=a-ib$.

**Étape 2 — Développer $z\overline{z}$.**
Alors
$$z\overline{z}=(a+ib)(a-ib)=a^2-(ib)^2=a^2+b^2.$$
Comme $a=\operatorname{Re}(z)$ et $b=\operatorname{Im}(z)$, on obtient
$$z\overline{z}=(\operatorname{Re} z)^2+(\operatorname{Im} z)^2.$$

**Étape 3 — Conclure.**
L'égalité est vraie pour tout complexe $z$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les inverses.**
Pour $z=1+i$, on a $\frac{1}{z}=\frac{1-i}{2}$ et $\overline{z}=1-i$, donc
$$\frac{1}{\overline{z}}=\frac{1+i}{2}.$$

**Étape 2 — Additionner.**
Ainsi
$$\frac{1}{z}+\frac{1}{\overline{z}}=\frac{1-i}{2}+\frac{1+i}{2}=\frac{2}{2}=1.$$
On pouvait aussi écrire $\frac{1}{z}+\frac{1}{\overline{z}}=\frac{\overline{z}+z}{z\overline{z}}=\frac{2}{2}=1$.

**Étape 3 — Choisir la proposition.**
Le résultat est $1$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Calculer $\frac{z}{\overline{z}}$.**
Pour $z=1+2i$, on a $\overline{z}=1-2i$ et
$$\frac{z}{\overline{z}}=\frac{1+2i}{1-2i}=\frac{(1+2i)^2}{(1-2i)(1+2i)}=\frac{1+4i+4i^2}{5}.$$
Comme $i^2=-1$, le quotient vaut $\frac{-3+4i}{5}=-\frac35+\frac45 i$.

**Étape 2 — Reconnaître le conjugué.**
Le quotient $\frac{\overline{z}}{z}$ est le conjugué de $\frac{z}{\overline{z}}$, donc vaut $-\frac35-\frac45 i$. La somme des deux vaut
$$\frac{z}{\overline{z}}+\frac{\overline{z}}{z}=2\times\left(-\frac35\right)=-\frac65=-1,2.$$

**Étape 3 — Conclure.**
La valeur demandée est $-1,2$.

> **Conclusion.** On a $\frac{z}{\overline{z}}+\frac{\overline{z}}{z}=\boxed{-1.2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=1+i$, $\frac{z}{\overline{z}}=\frac{1+i}{1-i}=\frac{(1+i)^2}{2}=\frac{2i}{2}=i$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $z=2+i$, $z\overline{z}=2^2+1^2=4+1=5$. Vraie. C : $z\overline{z}=a^2+b^2$ est réel pour tout $z=a+ib$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : pour $z=1+i$, $\frac{z}{\overline{z}}=i$ tandis que $\frac{\overline{z}}{z}=-i$ : ces deux quotients sont opposés et non égaux. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z=1+i$, $\frac{z}{\overline{z}}=i$. », la proposition B : « Pour $z=2+i$, $z\overline{z}=5$. » et la proposition C : « Pour tout $z\in\mathbb{C}$, $z\overline{z}$ est réel. ».`,
  ],
  "exp-complexes-algebrique-p3-s3": [
    r`**Étape 1 — Développer le carré.**
Pour $z=1+i$, on utilise l'identité remarquable :
$$z^2=(1+i)^2=1+2i+i^2.$$
Comme $i^2=-1$, on obtient $z^2=1+2i-1=2i$.

**Étape 2 — Lire la partie imaginaire.**
L'écriture algébrique de $z^2$ est $2i=0+2i$. Sa partie réelle est donc $0$ et sa partie imaginaire vaut $2$.

**Étape 3 — Contrôler et conclure.**
On a bien $\operatorname{Im}(z^2)=2$.

> **Conclusion.** On a $\operatorname{Im}(z^2)=\boxed{2}$.`,
    r`**Étape 1 — Écrire $z=a+ib$.**
Soit $z=a+ib$ avec $a,b\in\mathbb{R}$. Alors $\overline{z}=a-ib$, donc
$$(\overline{z})^2=(a-ib)^2=a^2-2iab-b^2.$$

**Étape 2 — Comparer avec le conjugué de $z^2$.**
D'autre part,
$$z^2=(a+ib)^2=a^2+2iab-b^2.$$
En changeant le signe de la partie imaginaire, on obtient
$$\overline{z^2}=a^2-2iab-b^2=(\overline{z})^2.$$

**Étape 3 — Conclure.**
L'égalité $\overline{z^2}=(\overline{z})^2$ vaut pour tout complexe $z$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Développer.**
Pour $z=1+i$,
$$z^2=(1+i)^2=1+2i+i^2=1+2i-1=2i.$$

**Étape 2 — Écarter les autres réponses.**
Le résultat est $2i$, imaginaire pur. Les propositions C et D, $2$ et $-2$, sont réelles. La proposition B, $-2i$, est le carré du conjugué et non $z^2$.

**Étape 3 — Choisir la proposition.**
Le carré de $1+i$ vaut $2i$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $2i$ ».`,
    r`**Étape 1 — Calculer le conjugué.**
Pour $z=1-i=1+(-1)i$, on change le signe de la partie imaginaire :
$$\overline{z}=1+i.$$

**Étape 2 — Élever au carré.**
On développe :
$$(\overline{z})^2=(1+i)^2=1+2i+i^2=1+2i-1=2i.$$
Ainsi $(\overline{z})^2=0+2i$.

**Étape 3 — Lire et conclure.**
La partie imaginaire de $2i$ vaut $2$ et sa partie réelle vaut $0$. On contrôle le calcul : $z=1-i$ a pour carré $z^2=(1-i)^2=-2i$, dont le conjugué est bien $2i=(\overline{z})^2$.

> **Conclusion.** On a $\operatorname{Im}\bigl((\overline{z})^2\bigr)=\boxed{2}$.`,
    r`**Étape 1 — Écrire le conjugué.**
Pour $z=1+i$, on a
$$\overline{z}=1-i.$$

**Étape 2 — Calculer le carré.**
On développe $(\overline{z})^2$ :
$$(1-i)^2=1-2i+i^2=1-2i-1=-2i.$$

**Étape 3 — Choisir la proposition.**
Le résultat $-2i$ correspond à la proposition B. La proposition A, $2i$, est le carré de $z$ et non celui de $\overline{z}$. Les propositions C et D, $2$ et $-2$, sont réelles, alors que le carré calculé a une partie réelle nulle.

> **Conclusion.** La bonne réponse est la proposition B : « $-2i$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=2+i$,
$$z^2=(2+i)^2=4+4i+i^2=4+4i-1=3+4i.$$

**Étape 2 — Prendre le conjugué.**
On change le signe de la partie imaginaire :
$$\overline{z^2}=\overline{3+4i}=3-4i.$$

**Étape 3 — Vérifier et conclure.**
On peut contrôler avec $(\overline{z})^2=(2-i)^2=4-4i-1=3-4i$. Dans $3-4i$, la partie imaginaire vaut $-4$.

> **Conclusion.** On a $\operatorname{Im}(\overline{z^2})=\boxed{-4}$.`,
    r`**Étape 1 — Tester un exemple.**
Prenons $z=1+i$. D'une part, $z^2=(1+i)^2=2i$. D'autre part, $\overline{z}=1-i$, donc
$$(\overline{z})^2=(1-i)^2=1-2i+i^2=-2i.$$

**Étape 2 — Comparer.**
On a $2i\ne -2i$, donc $z^2\ne(\overline{z})^2$ pour ce choix de $z$. L'égalité n'est pas vraie pour tout complexe.

**Étape 3 — Conclure.**
L'égalité générale $z^2=(\overline{z})^2$ est fausse. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $z^2$ et $\overline{z^2}$.**
Pour $z=1+i$, on a $z^2=1+2i+i^2=2i$, donc
$$\overline{z^2}=\overline{2i}=-2i.$$

**Étape 2 — Calculer $(\overline{z})^2$ et $\overline{z}$.**
On a $\overline{z}=1-i$, donc
$$(\overline{z})^2=(1-i)^2=1-2i-1=-2i.$$
Enfin $\overline{z}=1-i$, qui n'est pas égal à $2i$.

**Étape 3 — Tester les égalités.**
A : $2i\ne -2i$. B : $2i\ne -2i$. C : $-\overline{z^2}=-(-2i)=2i$, égalité vraie. D : $2i\ne 1-i$. Seule C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $z^2=-\overline{z^2}$ ».`,
    r`**Étape 1 — Calculer le conjugué.**
Pour $z=2-i=2+(-1)i$, on change le signe de la partie imaginaire :
$$\overline{z}=2+i.$$

**Étape 2 — Élever au carré.**
On développe :
$$(\overline{z})^2=(2+i)^2=4+4i+i^2=4+4i-1=3+4i.$$

**Étape 3 — Lire et conclure.**
L'écriture algébrique $3+4i$ montre que la partie réelle vaut $3$ et la partie imaginaire vaut $4$.

> **Conclusion.** On a $\operatorname{Re}\bigl((\overline{z})^2\bigr)=\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=a+ib$, $z^2=(a^2-b^2)+2abi$ et $(\overline{z})^2=(a^2-b^2)-2abi$. En conjuguant $z^2$, on obtient bien $(\overline{z})^2$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : avec $z=1+i$, $z^2=2i$ alors que $(\overline{z})^2=(1-i)^2=-2i$. Les deux nombres sont opposés et non égaux. Fausse.

**Étape 3 — Vérifier les propositions C et D.**
C : $(1+i)^2=2i$. Vraie. D : $\overline{1+i}=1-i$, donc $(1-i)^2=1-2i-1=-2i$. Vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb{C}$, $\overline{z^2}=(\overline{z})^2$. », la proposition C : « Pour $z=1+i$, $z^2=2i$. » et la proposition D : « Pour $z=1+i$, $(\overline{z})^2=-2i$. ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=1+2i$,
$$z^2=(1+2i)^2=1+4i+(2i)^2=1+4i-4=-3+4i.$$

**Étape 2 — Prendre le conjugué.**
On change le signe de la partie imaginaire :
$$\overline{z^2}=\overline{-3+4i}=-3-4i.$$

**Étape 3 — Contrôler et conclure.**
Avec $\overline{z}=1-2i$, on retrouve $(\overline{z})^2=1-4i-4=-3-4i$. Dans $-3-4i$, la partie imaginaire vaut $-4$.

> **Conclusion.** On a $\operatorname{Im}(\overline{z^2})=\boxed{-4}$.`,
    r`**Étape 1 — Écrire $Z=a+ib$.**
Soit $Z=a+ib$ avec $a,b\in\mathbb{R}$. Son conjugué est $\overline{Z}=a-ib$.

**Étape 2 — Traduire l'égalité $\overline{Z}=Z$.**
On a
$$\overline{Z}=Z\iff a-ib=a+ib\iff -ib=ib\iff 2ib=0\iff b=0.$$
La dernière équivalence est licite car $2i\ne 0$.

**Étape 3 — Conclure.**
Comme $b=\operatorname{Im}(Z)$, la condition $b=0$ signifie que $Z=a$ est réel. L'équivalence annoncée est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester $z=1$ et $z=i$.**
Pour $z=1$ : $z^2=1$ et $(\overline{z})^2=1^2=1$, il y a égalité. Pour $z=i$ : $z^2=-1$ et $\overline{z}=-i$, donc $(\overline{z})^2=(-i)^2=-1$, il y a encore égalité.

**Étape 2 — Tester $z=1+i$ et $z=0$.**
Pour $z=1+i$ : $z^2=2i$ et $(\overline{z})^2=(1-i)^2=-2i$. Comme $2i\ne -2i$, il n'y a pas égalité. Pour $z=0$, les deux carrés valent $0$.

**Étape 3 — Choisir la proposition.**
Le seul contre-exemple est $z=1+i$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $z=1+i$ ».`,
    r`**Étape 1 — Calculer séparément les deux termes.**
Pour $z=1+i$, on a $z^2=2i$, donc $\overline{z^2}=-2i$. Par ailleurs $\overline{z}=1-i$, d'où
$$(\overline{z})^2=(1-i)^2=1-2i-1=-2i.$$

**Étape 2 — Additionner et lire.**
Ainsi
$$\overline{z^2}+(\overline{z})^2=-2i-2i=-4i.$$
La partie imaginaire de $-4i$ vaut $-4$.

**Étape 3 — Contrôler et conclure.**
Les deux termes sont égaux à $-2i$, ce qui est cohérent avec $\overline{z^2}=(\overline{z})^2$. La partie imaginaire de la somme vaut $-4$.

> **Conclusion.** On a $\operatorname{Im}\bigl(\overline{z^2}+(\overline{z})^2\bigr)=\boxed{-4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $z=1+i$, $z^2=1+2i+i^2=2i$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : $\overline{z^2}=\overline{2i}=-2i$. Vraie. D : le conjugué d'un carré est le carré du conjugué : pour $z=a+ib$, $z^2=(a^2-b^2)+2iab$ a pour conjugué $(a^2-b^2)-2iab=(\overline{z})^2$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : $\overline{z}=1-i$, donc $(\overline{z})^2=1-2i-1=-2i$ et non $2i$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z=1+i$, $z^2=2i$. », la proposition B : « Pour $z=1+i$, $\overline{z^2}=-2i$. » et la proposition D : « Pour tout $z\in\mathbb{C}$, $\overline{z^2}=(\overline{z})^2$. ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=2+i$,
$$z^2=(2+i)^2=4+4i+i^2=3+4i.$$

**Étape 2 — Calculer $(\overline{z})^2$.**
On a $\overline{z}=2-i$, donc
$$(\overline{z})^2=(2-i)^2=4-4i+i^2=3-4i.$$

**Étape 3 — Soustraire et lire.**
Ainsi
$$z^2-(\overline{z})^2=(3+4i)-(3-4i)=8i.$$
Les parties réelles $3$ et $3$ s'annulent, tandis que les parties imaginaires s'additionnent. Dans $8i$, la partie imaginaire vaut $8$ et la partie réelle vaut $0$.

> **Conclusion.** On a $\operatorname{Im}\bigl(z^2-(\overline{z})^2\bigr)=\boxed{8}$.`,
    r`**Étape 1 — Écrire $Z=a+ib$.**
Soit $Z=a+ib$ avec $a,b\in\mathbb{R}$. Alors $\overline{Z}=a-ib$ et $Z\in i\mathbb{R}$ signifie $a=0$.

**Étape 2 — Traduire l'égalité $\overline{Z}=-Z$.**
On a
$$\overline{Z}=-Z\iff a-ib=-a-ib\iff a=-a\iff 2a=0\iff a=0.$$
Les parties imaginaires $-ib$ et $-ib$ se simplifient.

**Étape 3 — Conclure.**
L'égalité $\overline{Z}=-Z$ équivaut à $a=0$, c'est-à-dire $Z=ib\in i\mathbb{R}$. L'équivalence est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $Z$.**
On sait que $(1+i)^2=2i$. Comme $6=2\times 3$,
$$Z=(1+i)^6=\bigl((1+i)^2\bigr)^3=(2i)^3=8i^3=-8i.$$

**Étape 2 — Prendre le conjugué.**
Le conjugué de $Z=-8i=0-8i$ est
$$\overline{Z}=8i.$$

**Étape 3 — Choisir la proposition.**
Le résultat $8i$ correspond à la proposition D. On observe aussi que $\overline{Z}=8i=-Z$, ce qui confirme que $Z$ est imaginaire pur.

> **Conclusion.** La bonne réponse est la proposition D : « $8i$ ».`,
    r`**Étape 1 — Calculer les deux carrés.**
Pour $z=1+2i$,
$$z^2=(1+2i)^2=1+4i-4=-3+4i.$$
Son conjugué est $\overline{z}=1-2i$, donc
$$(\overline{z})^2=(1-2i)^2=1-4i-4=-3-4i.$$

**Étape 2 — Additionner.**
Ainsi
$$Z=(-3+4i)+(-3-4i)=-6.$$
Le nombre $Z$ est réel, donc $\overline{Z}=Z=-6$.

**Étape 3 — Calculer et conclure.**
On obtient $\overline{Z}-Z=(-6)-(-6)=0$. Ce résultat était prévisible : la somme des carrés de $z$ et de $\overline{z}$ est réelle, donc égale à son conjugué. La différence s'annule bien.

> **Conclusion.** On a $\overline{Z}-Z=\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en conjuguant $z^2=z\times z$, on obtient $\overline{z^2}=\overline{z}\times\overline{z}=(\overline{z})^2$. Vraie.

**Étape 2 — Vérifier les propositions C et D.**
C : pour $z=1+i$, $z^2=2i$ et $\overline{z^2}=-2i$, donc $2i\ne -2i$. Vraie. D : pour $Z=a+ib$, $\overline{Z}=-Z\iff a-ib=-a-ib\iff 2a=0\iff Z\in i\mathbb{R}$. Vraie.

**Étape 3 — Vérifier la proposition B.**
B : avec $z=1+i$, $z^2=2i$ tandis que $(\overline{z})^2=-2i$. L'égalité est fausse en général. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb{C}$, $\overline{z^2}=(\overline{z})^2$. », la proposition C : « Pour $z=1+i$, $z^2\ne\overline{z^2}$. » et la proposition D : « Pour tout $Z\in\mathbb{C}$, $Z$ est imaginaire pur si et seulement si $\overline{Z}=-Z$. ».`,
  ],
  "exp-complexes-algebrique-p4-s0": [
    r`**Étape 1 — Rappeler la définition du module.**
Pour $z=a+ib$ avec $a$ et $b$ réels, la partie réelle de $z$ est $a$ et sa partie imaginaire est $b$. Le module de $z$ est le réel positif $|z|=\sqrt{a^2+b^2}$, qui s'écrit aussi $|z|=\sqrt{z\overline z}$.

**Étape 2 — Choisir la bonne proposition.**
La proposition B, $|z|=\sqrt{a^2+b^2}$, reproduit exactement la définition.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $a^2+b^2$, qui est $|z|^2$ et non $|z|$. La proposition C donne la somme des parties réelle et imaginaire, sans carrés ni racine. La proposition D est fausse car $(a+b)^2=a^2+2ab+b^2$ n'est pas égal à $a^2+b^2$ en général.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{a^2+b^2}$ ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=5+12i$, on a $a=\operatorname{Re}(z)=5$ et $b=\operatorname{Im}(z)=12$.

**Étape 2 — Appliquer la formule du module.**
On calcule $|z|=\sqrt{5^2+12^2}=\sqrt{25+144}=\sqrt{169}$.

**Étape 3 — Conclure.**
Comme $13^2=169$ et que $13>0$, on obtient $|z|=13$. On peut vérifier que le point de coordonnées $(5\,;\,12)$ est bien à la distance $13$ de l'origine du repère orthonormé.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Revenir à la définition.**
Pour $z=a+ib$ avec $a$ et $b$ réels, on a $|z|=\sqrt{a^2+b^2}$. La quantité sous la racine, $a^2+b^2$, est une somme de deux carrés : elle est donc positive ou nulle.

**Étape 2 — En déduire le signe du module.**
La racine carrée d'un nombre positif ou nul est un réel positif ou nul. Ainsi $|z|\ge 0$ pour tout nombre complexe $z$, et $|z|=0$ si et seulement si $a=0$ et $b=0$, c'est-à-dire $z=0$.

**Étape 3 — Conclure.**
Le module est toujours un réel positif ou nul. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Dans le plan complexe muni d'un repère orthonormé, si $M$ a pour affixe $z=a+ib$, les coordonnées de $M$ sont $(a\,;\,b)$. La distance $OM$ vaut $\sqrt{a^2+b^2}=|z|$ : la proposition A est vraie. Si $z$ est réel, alors $z=a$ et $|z|=\sqrt{a^2}=|a|$, la valeur absolue du réel $a$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $z=i=0+1i$, on a $|i|=\sqrt{0^2+1^2}=1$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le module est une racine carrée, il ne peut jamais être strictement négatif, même lorsque $z=ib$ est un imaginaire pur, car alors $|z|=\sqrt{b^2}=|b|\ge 0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z|=OM$ », la proposition B : « Si $z$ est réel, alors $|z|$ est la valeur absolue de ce réel » et la proposition C : « $|i|=1$ ».`,
    r`**Étape 1 — Relier la longueur au module.**
Dans un repère orthonormé, si $A$ a pour affixe $z_A$, alors la distance $OA$ est égale au module $|z_A|$. Ici $z_A=6+8i$.

**Étape 2 — Calculer le module.**
On a $|z_A|=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}$.

**Étape 3 — Conclure.**
Comme $10^2=100$ et que $10>0$, on obtient $OA=|z_A|=10$. Le point $A$ a pour coordonnées $(6\,;\,8)$ et le théorème de Pythagore redonne bien $\sqrt{6^2+8^2}=10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Appliquer la définition.**
Pour $z=2-3i$, on a $a=2$ et $b=-3$. Donc $|z|=\sqrt{2^2+(-3)^2}=\sqrt{4+9}=\sqrt{13}$. La proposition A est correcte.

**Étape 2 — Écarter les autres propositions.**
La proposition B vaut $\sqrt5$ : elle correspondrait à $2^2+1^2$. La proposition C vaut $5$, qui n'est ni le module ni son carré. La proposition D vaut $13$, qui est $|z|^2$ : le module est la racine carrée de ce nombre, pas ce nombre lui-même.

**Étape 3 — Conclure.**
Le module de $2-3i$ est bien $\sqrt{13}$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{13}$ ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
On a $z=-1+i\sqrt3$, donc $a=\operatorname{Re}(z)=-1$ et $b=\operatorname{Im}(z)=\sqrt3$. En particulier, $a^2=1$ et $b^2=3$.

**Étape 2 — Calculer le module.**
$|z|=\sqrt{(-1)^2+(\sqrt3)^2}=\sqrt{1+3}=\sqrt4=2$.

**Étape 3 — Conclure et vérifier.**
Le module de $z$ vaut $2$, ce que l'on vérifie aussi par $|z|^2=z\overline z=(-1+i\sqrt3)(-1-i\sqrt3)=1+3=4$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $|z|^2$.**
Pour $z=2-3i$, on a $a=2$ et $b=-3$. Donc $|z|^2=a^2+b^2=2^2+(-3)^2=4+9=13$.

**Étape 2 — Vérifier par le conjugué.**
On peut aussi écrire $|z|^2=z\overline z=(2-3i)(2+3i)=2^2-(3i)^2=4-9i^2=4+9=13$.

**Étape 3 — Conclure.**
L'égalité $|z|^2=13$ est vraie. Comme $|z|\ge 0$, on en déduit aussi $|z|=\sqrt{13}\approx 3{,}61$. Il ne faut pas confondre le module $|z|=\sqrt{13}$ avec son carré $|z|^2=13$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer les modules des trois premiers nombres.**
Pour $z_1=3+4i$ : $|z_1|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$. Pour $z_2=5i$ : $|z_2|=\sqrt{0^2+5^2}=5$. Pour $z_3=-5$ : $|z_3|=\sqrt{(-5)^2}=5$. Les propositions A, B et C sont vraies.

**Étape 2 — Calculer le module du quatrième nombre.**
Pour $z_4=1+2i$ : $|z_4|=\sqrt{1^2+2^2}=\sqrt5$, qui est différent de $5$. La proposition D est donc fausse.

**Étape 3 — Conclure.**
Les nombres $z_1$, $z_2$ et $z_3$ ont bien pour module $5$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z_1=3+4i$ », la proposition B : « $z_2=5i$ » et la proposition C : « $z_3=-5$ ».`,
    r`**Étape 1 — Calculer le carré du module.**
Pour $z=\frac35+\frac45i$, on a $a=\frac35$ et $b=\frac45$. Donc $|z|^2=a^2+b^2=\frac{9}{25}+\frac{16}{25}=\frac{25}{25}=1$.

**Étape 2 — En déduire le module.**
Comme $|z|\ge 0$ et $|z|^2=1$, on obtient $|z|=1$.

**Étape 3 — Conclure.**
Le nombre $z$ appartient au cercle de centre $O$ et de rayon $1$ : son module vaut $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Développer le produit.**
$z=(3+i)(2-i)=3\times 2-3i+2i-i^2$. Comme $i^2=-1$, on obtient $z=6-i+1=7-i$.

**Étape 2 — Calculer le carré du module.**
Pour $z=7-i$, on a $|z|^2=7^2+(-1)^2=49+1=50$.

**Étape 3 — Conclure.**
Le carré du module vaut $50$. On peut aussi utiliser la multiplicativité du module : $|3+i|^2=10$ et $|2-i|^2=5$, donc $|z|^2=10\times 5=50$.

> **Conclusion.** La valeur cherchée est $\boxed{50}$.`,
    r`**Étape 1 — Appliquer la définition.**
Pour $z=1+i\sqrt2$, on a $a=1$ et $b=\sqrt2$. Donc $|z|=\sqrt{1^2+(\sqrt2)^2}=\sqrt{1+2}=\sqrt3$. La proposition C est correcte.

**Étape 2 — Écarter les autres propositions.**
La proposition A vaut $3$, qui est $|z|^2$ et non $|z|$. La proposition B vaut $\sqrt2$ et ne correspond qu'à la partie imaginaire. La proposition D est fausse : on ne peut pas additionner les parties réelle et imaginaire pour obtenir le module, il faut élever au carré puis prendre la racine carrée.

**Étape 3 — Conclure.**
Le module de $z$ est bien $\sqrt3$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt3$ ».`,
    r`**Étape 1 — Calculer le carré du module.**
Pour $z=\frac12-\frac{\sqrt3}{2}i$, on a $a=\frac12$ et $b=-\frac{\sqrt3}{2}$. Donc $|z|^2=\left(\frac12\right)^2+\left(-\frac{\sqrt3}{2}\right)^2=\frac14+\frac34=1$.

**Étape 2 — En déduire le module.**
Comme $|z|\ge 0$ et $|z|^2=1$, on obtient $|z|=1$.

**Étape 3 — Conclure.**
L'égalité $|z|=1$ est bien vérifiée : le point d'affixe $z$ est sur le cercle unité.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
On a $|z|=3$, donc $|z|^2=3^2=9$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Si $z=a+ib$ avec $a$ et $b$ réels, alors $|z|^2=a^2+b^2$. Comme $|z|^2=9$, on obtient $a^2+b^2=9$ : la proposition B est vraie. Par ailleurs, dans un repère orthonormé, le module de $z$ est la distance entre l'origine et le point d'affixe $z$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le nombre $z=3i$ est un imaginaire pur, il n'est pas réel, et pourtant son module vaut $|3i|=\sqrt{0^2+3^2}=3$. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z|^2=9$ », la proposition B : « Si $z=a+ib$ avec $a$ et $b$ réels, alors $a^2+b^2=9$ » et la proposition C : « $|z|$ est la distance entre l'origine du repère et le point d'affixe $z$ ».`,
    r`**Étape 1 — Développer le carré.**
$z=(2-2i)^2=2^2-2\times 2\times 2i+(2i)^2=4-8i+4i^2$. Comme $i^2=-1$, on obtient $z=4-8i-4=-8i$.

**Étape 2 — Calculer le module.**
Pour $z=-8i$, on a $|z|=\sqrt{0^2+(-8)^2}=\sqrt{64}=8$.

**Étape 3 — Conclure.**
Le module de $z=(2-2i)^2$ vaut $8$. On pouvait aussi utiliser la multiplicativité du module : $|(2-2i)^2|=|2-2i|^2=(\sqrt8)^2=8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Calculer le carré du module.**
Pour $z=\frac12-\frac{i}{2}$, on a $a=\frac12$ et $b=-\frac12$. Donc $|z|^2=\left(\frac12\right)^2+\left(-\frac12\right)^2=\frac14+\frac14=\frac12$.

**Étape 2 — En déduire le module.**
Ainsi $|z|=\sqrt{\frac12}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$. La proposition D est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A confond le module avec la partie réelle. La proposition B vaut $1$, qui est le double de $|z|^2$. La proposition C vaut $\frac{\sqrt2}{4}$, soit la moitié de la valeur correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\sqrt2}{2}$ ».`,
    r`**Étape 1 — Rappeler l'interprétation géométrique.**
Dans le plan complexe muni d'un repère orthonormé, si $M$ a pour affixe $z=a+ib$, alors $M$ a pour coordonnées $(a\,;\,b)$ et la distance $OM$ vaut $\sqrt{a^2+b^2}=|z|$.

**Étape 2 — Choisir la proposition.**
Le réel $|z|$ représente donc la distance $OM$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne le carré de la distance. La proposition C confond le module avec l'abscisse de $M$. La proposition D confond le module avec la distance de $M$ à l'axe des abscisses, qui vaut $|b|$, la valeur absolue de la partie imaginaire.

> **Conclusion.** La bonne réponse est la proposition B : « la distance $OM$ ».`,
    r`**Étape 1 — Appliquer la définition.**
Pour $z=1+i$, on a $a=1$ et $b=1$. Donc $|z|=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Comparer avec la valeur proposée.**
On a $\sqrt2\approx 1{,}414$, donc $|z|\neq 2$. L'erreur viendrait de l'oubli de la racine carrée : $|z|^2=2$, et non $|z|=2$.

**Étape 3 — Conclure.**
L'égalité annoncée est fausse. Géométriquement, le point d'affixe $1+i$ a pour coordonnées $(1\,;\,1)$ : sa distance à l'origine est la diagonale d'un carré de côté $1$, qui vaut $\sqrt2$ et non $2$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les trois premiers nombres.**
Pour $z_1=6-8i$ : $|z_1|=\sqrt{6^2+(-8)^2}=\sqrt{36+64}=\sqrt{100}=10$. Pour $z_2=-10$ : $|z_2|=|-10|=10$. Pour $z_3=10i$ : $|z_3|=\sqrt{0^2+10^2}=10$. Les propositions A, B et C sont vraies.

**Étape 2 — Vérifier le quatrième nombre.**
Pour $z_4=5+6i$ : $|z_4|=\sqrt{5^2+6^2}=\sqrt{25+36}=\sqrt{61}$, qui est différent de $10$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les nombres $z_1$, $z_2$ et $z_3$ ont pour module $10$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z_1=6-8i$ », la proposition B : « $z_2=-10$ » et la proposition C : « $z_3=10i$ ».`,
    r`**Étape 1 — Développer le carré.**
$z=(\sqrt3+i)^2=(\sqrt3)^2+2\sqrt3\,i+i^2=3+2i\sqrt3-1=2+2i\sqrt3$.

**Étape 2 — Calculer le module.**
On a alors $|z|^2=2^2+(2\sqrt3)^2=4+4\times 3=4+12=16$, car la partie réelle de $z$ vaut $2$ et sa partie imaginaire vaut $2\sqrt3$.

**Étape 3 — Conclure.**
Comme $|z|\ge 0$ et $|z|^2=16$, on obtient $|z|=4$. On pouvait aussi écrire $|\sqrt3+i|=\sqrt{3+1}=2$, puis $|z|=|\sqrt3+i|^2=2^2=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "exp-complexes-algebrique-p4-s1": [
    r`**Étape 1 — Écrire $z$ et son conjugué.**
Soit $z=a+ib$ avec $a$ et $b$ réels. Son conjugué est $\overline z=a-ib$. En développant, $z\overline z=(a+ib)(a-ib)=a^2-(ib)^2=a^2+b^2$, car $i^2=-1$.

**Étape 2 — Relier au module.**
Par définition, $|z|=\sqrt{a^2+b^2}$, donc $|z|^2=a^2+b^2$. Ainsi $z\overline z=|z|^2$. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : $z^2=(a^2-b^2)+2abi$ n'est pas un réel en général. La proposition C oublie le carré. La proposition D est fausse : le produit $z\overline z$ vaut $|z|^2$ et non $2|z|$.

> **Conclusion.** La bonne réponse est la proposition B : « $|z|^2$ ».`,
    r`**Étape 1 — Écrire le conjugué.**
Pour $z=1+2i$, le conjugué est $\overline z=1-2i$.

**Étape 2 — Développer le produit.**
On calcule $z\overline z=(1+2i)(1-2i)=1^2-(2i)^2=1-4i^2$. Comme $i^2=-1$, on obtient $1-4\times(-1)=1+4=5$.

**Étape 3 — Vérifier par le module.**
On a $|z|^2=1^2+2^2=1+4=5$, ce qui confirme $z\overline z=|z|^2=5$. Le produit d'un nombre complexe par son conjugué est donc bien un réel positif, égal au carré du module.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=3-4i$, on a $|z|=\sqrt{3^2+(-4)^2}=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 2 — Calculer le module du conjugué.**
Le conjugué est $\overline z=3+4i$. Donc $|\overline z|=\sqrt{3^2+4^2}=\sqrt{9+16}=5$.

**Étape 3 — Conclure.**
Les deux modules sont égaux : $|\overline z|=|z|=5$. Ce résultat est général, car $|\overline z|=|z|$ pour tout $z\in\mathbb C$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Écrivons $z=a+ib$ avec $a$ et $b$ réels. On a $|z|=0$ si et seulement si $a^2+b^2=0$, c'est-à-dire $a=b=0$, donc $z=0$ : la proposition A est vraie. De plus, $|-z|=\sqrt{(-a)^2+(-b)^2}=\sqrt{a^2+b^2}=|z|$ et $|\overline z|=\sqrt{a^2+(-b)^2}=\sqrt{a^2+b^2}=|z|$ : les propositions B et C sont vraies.

**Étape 2 — Réfuter la proposition D.**
Pour $z=i$, on a $z^2=-1$ alors que $|z|^2=1$. Donc $z^2\neq |z|^2$ en général : la proposition D est fausse.

**Étape 3 — Conclure.**
Les propriétés élémentaires du module sont bien celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z|=0\iff z=0$ », la proposition B : « $|-z|=|z|$ » et la proposition C : « $|\overline z|=|z|$ ».`,
    r`**Étape 1 — Utiliser la propriété $z\overline z=|z|^2$.**
Pour tout nombre complexe $z$, on a la relation $z\overline z=|z|^2$. Ici l'énoncé donne $z\overline z=16$.

**Étape 2 — Résoudre.**
On obtient donc $|z|^2=16$. Comme le module est un réel positif ou nul, on a $|z|=\sqrt{16}=4$.

**Étape 3 — Vérifier.**
Un exemple de tel nombre est $z=4$ : il vérifie bien $z\overline z=4\times 4=16$ et $|z|=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Exploiter $z\overline z=|z|^2$.**
Pour un nombre complexe non nul $z$, on a $z\overline z=|z|^2\neq 0$. Calculons le produit de $z$ par $\frac{\overline z}{|z|^2}$ : on obtient $z\times\frac{\overline z}{|z|^2}=\frac{z\overline z}{|z|^2}=\frac{|z|^2}{|z|^2}=1$.

**Étape 2 — Choisir la proposition.**
Le nombre $\frac{\overline z}{|z|^2}$ est donc l'inverse de $z$, ce qui correspond à la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B ne donne pas $1$ en général, car $\frac{z^2}{|z|^2}$ n'est pas égal à $1$ (par exemple pour $z=i$, on trouve $-1$). La proposition C omet le carré au dénominateur. La proposition D est fausse : l'inverse de $z$ n'est pas $\frac{1}{\overline z}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\overline z}{|z|^2}$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=2-i$, on a $|z|^2=2^2+(-1)^2=4+1=5$, donc $|z|=\sqrt5$.

**Étape 2 — Utiliser la propriété de l'inverse.**
Pour $z\neq 0$, on a $\frac1z=\frac{\overline z}{|z|^2}$ et $\left|\frac1z\right|=\frac{1}{|z|}$. En élevant au carré, $\left|\frac1z\right|^2=\frac{1}{|z|^2}=\frac15$.

**Étape 3 — Conclure.**
On obtient $\left|\frac1z\right|^2=\frac15=0{,}2$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}2}$.`,
    r`**Étape 1 — Calculer chaque module.**
Pour $z=-1+i$, on a $\overline z=-1-i$ et $-z=1-i$. Alors $|\overline z|=\sqrt{(-1)^2+(-1)^2}=\sqrt2$ et $|-z|=\sqrt{1^2+(-1)^2}=\sqrt2$.

**Étape 2 — Comparer.**
Les deux modules valent $\sqrt2$, donc $|\overline z|=|-z|$.

**Étape 3 — Conclure.**
On pouvait aussi appliquer directement les propriétés $|\overline z|=|z|$ et $|-z|=|z|$ pour tout $z\in\mathbb C$. L'égalité est vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Écrivons $z=a+ib$ avec $a$ et $b$ réels. Alors $\operatorname{Re}(z)=a$ et $\operatorname{Im}(z)=b$, tandis que $|z|=\sqrt{a^2+b^2}$. Comme $a^2\le a^2+b^2$ et que la racine carrée est croissante sur les réels positifs, on obtient $|a|\le |z|$, soit $|\operatorname{Re}(z)|\le |z|$ : la proposition A est vraie. De même $b^2\le a^2+b^2$ donne $|\operatorname{Im}(z)|\le |z|$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $z\overline z=a^2+b^2$. C'est un nombre réel, et c'est une somme de deux carrés, donc $z\overline z\ge 0$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $z=i$, on a $|\operatorname{Re}(z)|=0$ et $|z|=1$. L'inégalité $0\ge 1$ est fausse, donc la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|\operatorname{Re}(z)|\le |z|$ », la proposition B : « $|\operatorname{Im}(z)|\le |z|$ » et la proposition C : « $z\overline z$ est un réel positif ou nul ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=1+i$, on a $|z|^2=1^2+1^2=2$, donc $|z|=\sqrt2$.

**Étape 2 — Écrire l'inverse en forme algébrique.**
Comme $z\neq 0$, on a $\frac1z=\frac{\overline z}{|z|^2}=\frac{1-i}{2}=\frac12-\frac12 i$.

**Étape 3 — Lire la partie réelle.**
La partie réelle de $\frac1z$ est donc $\frac12=0{,}5$. On vérifie que $(1+i)(\frac12-\frac12 i)=\frac12-\frac12 i+\frac12 i-\frac12 i^2=1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=1-i\sqrt3$, on a $|z|^2=1^2+(-\sqrt3)^2=1+3=4$, donc $|z|=2$.

**Étape 2 — Utiliser la propriété de l'inverse.**
Pour $z\neq 0$, on a $\left|\frac1z\right|=\frac{1}{|z|}$. Ainsi $\left|\frac1z\right|=\frac12$.

**Étape 3 — Conclure.**
On obtient $\left|\frac1z\right|=0{,}5$. On peut aussi vérifier que $\frac1z=\frac{1+i\sqrt3}{4}$, dont le module est $\frac{\sqrt{1+3}}{4}=\frac24=\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Appliquer la formule de l'inverse.**
Pour $z=1-i$, on a $\overline z=1+i$ et $|z|^2=1^2+(-1)^2=2$. Donc $\frac1z=\frac{\overline z}{|z|^2}=\frac{1+i}{2}$.

**Étape 2 — Choisir la proposition.**
On retrouve bien $\frac{1+i}{2}$, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $1+i$, vaut $2$ fois l'inverse : le produit $(1-i)(1+i)=2$ n'est pas égal à $1$. La proposition B, $\frac{1-i}{2}$, est le conjugué de la bonne réponse et non l'inverse. La proposition D est fausse : l'inverse ne se déduit pas en changeant simplement le signe de la partie imaginaire.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1+i}{2}$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=2+i$, on a $|z|^2=2^2+1^2=4+1=5$, donc $|z|=\sqrt5$.

**Étape 2 — Calculer le module de l'inverse.**
On sait que $\left|\frac1z\right|=\frac{1}{|z|}$ pour $z\neq 0$. Donc $\left|\frac1z\right|=\frac{1}{\sqrt5}$.

**Étape 3 — Rationaliser et conclure.**
En multipliant en haut et en bas par $\sqrt5$, on obtient $\frac{1}{\sqrt5}=\frac{\sqrt5}{5}$. L'égalité annoncée est donc vraie : $\left|\frac1z\right|=\frac{\sqrt5}{5}$. On peut aussi écrire $\frac1z=\frac{2-i}{5}$, de module $\frac{\sqrt{4+1}}{5}=\frac{\sqrt5}{5}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $z=3-4i$, on a $|z|^2=3^2+(-4)^2=9+16=25$, donc $|z|=5$ : la proposition A est vraie. De plus, $z\overline z=|z|^2=25$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Comme $z\neq 0$, on a $\frac1z=\frac{\overline z}{|z|^2}=\frac{3+4i}{25}$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D donne $\frac{3-4i}{25}$, qui est le conjugué de $\frac1z$ et non $\frac1z$ lui-même. En effet, $(3-4i)\frac{3-4i}{25}=\frac{(3-4i)^2}{25}\neq 1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z|=5$ », la proposition B : « $z\overline z=25$ » et la proposition C : « $\frac1z=\frac{3+4i}{25}$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=\frac{1+i}{2}$, on a $|z|^2=\left(\frac12\right)^2+\left(\frac12\right)^2=\frac14+\frac14=\frac12$.

**Étape 2 — Écrire l'inverse.**
Comme $z\neq 0$, on a $\frac1z=\frac{\overline z}{|z|^2}=\frac{\frac{1-i}{2}}{\frac12}=1-i$.

**Étape 3 — Lire la partie réelle.**
La partie réelle de $\frac1z$ est donc $1$. On vérifie que $\frac{1+i}{2}\times(1-i)=\frac{1-i+i-i^2}{2}=\frac22=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=-2+i\sqrt5$, on a $|z|^2=(-2)^2+(\sqrt5)^2=4+5=9$, donc $|z|=3$.

**Étape 2 — Utiliser la propriété du conjugué.**
Pour tout $z\in\mathbb C$, on a $|\overline z|=|z|$. Donc $|\overline z|=3$.

**Étape 3 — Choisir la proposition.**
On peut le vérifier directement : $\overline z=-2-i\sqrt5$ et $|\overline z|=\sqrt{(-2)^2+(-\sqrt5)^2}=\sqrt9=3$. La proposition D est correcte. La proposition A est fausse car le module ne s'obtient pas en additionnant la partie réelle et la partie imaginaire.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Utiliser la relation $z\overline z=|z|^2$.**
Soit $z$ un nombre complexe non nul. On a $z\overline z=|z|^2$, donc en divisant par $|z|^2\neq 0$, le produit de $z$ par $\frac{\overline z}{|z|^2}$ vaut $\frac{z\overline z}{|z|^2}=1$.

**Étape 2 — Choisir la proposition.**
Le nombre $\frac{\overline z}{|z|^2}$ est donc l'inverse de $z$, c'est-à-dire $\frac1z$. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $-z$, ne convient pas. La proposition C, $\overline z$, ne donne pas $1$ en général. La proposition D est fausse : pour $z=i$, on a $\frac{\overline z}{|z|^2}=\frac{-i}{1}=-i$ alors que $\frac{z}{|z|^4}=\frac{i}{1}=i$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac1z$ ».`,
    r`**Étape 1 — Calculer les parties réelle et imaginaire.**
Pour $z=1+2i$, on a $\operatorname{Re}(z)=1$ et $\operatorname{Im}(z)=2$. Donc $\operatorname{Re}(z)+\operatorname{Im}(z)=1+2=3$.

**Étape 2 — Calculer le module.**
On a $|z|=\sqrt{1^2+2^2}=\sqrt{1+4}=\sqrt5\approx 2{,}236$.

**Étape 3 — Comparer.**
On a $3\neq\sqrt5$, car $3^2=9$ et $(\sqrt5)^2=5$. L'égalité annoncée est fausse : la somme des parties réelle et imaginaire n'est pas le module.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Soit $z$ un nombre complexe non nul tel que $|z|=2$. Alors $z\overline z=|z|^2=4$ : la proposition A est vraie. De plus, $\left|\frac1z\right|=\frac{1}{|z|}=\frac12$ : la proposition B est vraie. Enfin, $|\overline z|=|z|=2$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La formule de l'inverse donne $\frac1z=\frac{\overline z}{|z|^2}=\frac{\overline z}{4}$. La proposition D annonce $\frac1z=4\overline z$. Pour $z=2$, on a $\frac1z=\frac12$ alors que $4\overline z=8$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les trois premières propriétés sont bien vérifiées pour tout nombre complexe de module $2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z\overline z=4$ », la proposition B : « $\left|\frac1z\right|=\frac12$ » et la proposition C : « $|\overline z|=2$ ».`,
    r`**Étape 1 — Utiliser les propriétés du module.**
Pour $z\neq 0$ et pour tout nombre complexe $z$, on a $\left|\frac{2\overline z}{z}\right|=\frac{|2\overline z|}{|z|}=\frac{2|\overline z|}{|z|}$.

**Étape 2 — Remplacer sachant que $|z|=3$.**
Comme $|\overline z|=|z|$, on obtient $\left|\frac{2\overline z}{z}\right|=\frac{2|z|}{|z|}=2$.

**Étape 3 — Vérifier avec un exemple.**
Si $z=3$, alors $\frac{2\overline z}{z}=\frac{2\times 3}{3}=2$, dont le module vaut bien $2$. Le résultat ne dépend pas de l'argument de $z$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "exp-complexes-algebrique-p4-s2": [
    r`**Étape 1 — Rappeler le théorème de multiplicativité.**
Pour tous nombres complexes $z$ et $w$, on a $|zw|=|z|\,|w|$. Les deux nombres $|zw|$ et $|z|\,|w|$ sont positifs ou nuls, et leurs carrés sont égaux :
$|zw|^2=(zw)\overline{(zw)}=zw\,\overline z\,\overline w=(z\overline z)(w\overline w)=|z|^2|w|^2$.

**Étape 2 — Choisir la proposition.**
Le module du produit est donc le produit des modules, ce qui correspond à la proposition B : $|z|\,|w|$.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne la somme des modules, qui est fausse en général. La proposition C donne le carré du produit des modules, et non le produit lui-même. La proposition D donne le module du quotient et non celui du produit.

> **Conclusion.** La bonne réponse est la proposition B : « $|z|\,|w|$ ».`,
    r`**Étape 1 — Utiliser la multiplicativité du module.**
Pour tous nombres complexes $z$ et $w$, on a $|zw|=|z|\times|w|$. L'énoncé donne $|z|=3$ et $|w|=5$.

**Étape 2 — Calculer.**
On obtient $|zw|=3\times 5=15$.

**Étape 3 — Vérifier avec un exemple.**
Si $z=3$ et $w=5$, alors $zw=15$ et $|zw|=15$, ce qui correspond bien au produit $3\times 5$. Le résultat ne dépend pas du choix des nombres $z$ et $w$ ayant ces modules.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Appliquer le théorème.**
Pour tous nombres complexes $z$ et $w$, on a $|zw|=|z|\,|w|$. Ici $|z|=2$ et $|w|=5$.

**Étape 2 — Calculer.**
Le module du produit vaut donc $|zw|=2\times 5=10$.

**Étape 3 — Conclure.**
L'égalité $|zw|=10$ annoncée est vraie. Par exemple, avec $z=2$ et $w=5$, on a $zw=10$ et $|zw|=10$. Le résultat reste le même quels que soient les nombres complexes $z$ et $w$ choisis, tant que leurs modules valent respectivement $2$ et $5$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est le théorème de multiplicativité du module : pour tous $z$ et $w$ complexes, $|zw|=|z|\,|w|$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour $w\neq 0$, on écrit $z=\frac zw\times w$, donc $|z|=\left|\frac zw\right||w|$, et en divisant par $|w|\neq 0$ on obtient $\left|\frac zw\right|=\frac{|z|}{|w|}$ : la proposition B est vraie. La proposition C, $|z^n|=|z|^n$ pour tout entier naturel $n$, s'obtient par récurrence à partir de la proposition A : elle est vraie.

**Étape 3 — Réfuter la proposition D.**
L'égalité $|z+w|=|z|+|w|$ est fausse en général. Par exemple, pour $z=1$ et $w=-1$, on a $|z+w|=|0|=0$ alors que $|z|+|w|=1+1=2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|zw|=|z|\,|w|$ », la proposition B : « $\left|\frac zw\right|=\frac{|z|}{|w|}$ » et la proposition C : « $|z^n|=|z|^n$ pour tout entier naturel $n$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=3+4i$, on a $|z|^2=3^2+4^2=9+16=25$, donc $|z|=5$.

**Étape 2 — Calculer le module de $w$.**
Pour $w=2i$, on a $|w|^2=0^2+2^2=4$, donc $|w|=2$.

**Étape 3 — Appliquer la multiplicativité.**
On obtient $|zw|=|z|\times|w|=5\times 2=10$. On peut vérifier directement : $zw=(3+4i)(2i)=6i+8i^2=-8+6i$, dont le module vaut $\sqrt{(-8)^2+6^2}=\sqrt{100}=10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Utiliser la formule du quotient.**
Pour $z$ et $w$ complexes avec $w\neq 0$, on a $\left|\frac zw\right|=\frac{|z|}{|w|}$. Ici $|z|=6$ et $|w|=3$.

**Étape 2 — Calculer.**
On obtient $\left|\frac zw\right|=\frac63=2$. La proposition A est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition B donne $18$, qui est le produit des modules et non leur quotient. La proposition C donne $3$, qui correspond à la différence des modules. La proposition D est fausse : il ne faut pas élever le module du numérateur au carré, la formule du quotient porte directement sur les modules.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=6i$, on a $|z|^2=0^2+6^2=36$, donc $|z|=6$.

**Étape 2 — Calculer le module de $w$.**
Pour $w=3-4i$, on a $|w|^2=3^2+(-4)^2=9+16=25$, donc $|w|=5$.

**Étape 3 — Appliquer la formule du quotient.**
On obtient $\left|\frac zw\right|=\frac{|z|}{|w|}=\frac65=1{,}2$. Le résultat est bien positif, comme tout module. On peut vérifier que le quotient a un module supérieur à $1$ car le numérateur a un module plus grand que le dénominateur.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}2}$.`,
    r`**Étape 1 — Utiliser la formule des puissances.**
Pour tout nombre complexe $z$ et tout entier naturel $n$, on a $|z^n|=|z|^n$. Ici $n=3$ et $|z|=4$.

**Étape 2 — Calculer.**
On obtient $|z^3|=4^3=64$. On peut aussi écrire $|z^2|=|z|^2=16$, puis $|z^3|=|z^2|\times|z|=16\times 4=64$.

**Étape 3 — Conclure.**
L'égalité annoncée $|z^3|=64$ est vraie. Par exemple, pour $z=4$, on a $z^3=64$ et $|z^3|=64$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $z=1+i$, on a $|z|=\sqrt{1^2+1^2}=\sqrt2$. Pour $w=1-i$, on a $|w|=\sqrt{1^2+(-1)^2}=\sqrt2$. Donc $zw=(1+i)(1-i)=1^2-i^2=2$, d'où $|zw|=2$ : la proposition A est vraie. De plus, $\frac zw=\frac{1+i}{1-i}=i$, donc $\left|\frac zw\right|=|i|=1$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $z^2=(1+i)^2=1+2i+i^2=2i$, donc $|z^2|=2$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $z+w=2$, donc $|z+w|=2$, tandis que $|z|+|w|=2\sqrt2$, qui est différent de $2$ puisque $\sqrt2\neq 1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|zw|=2$ », la proposition B : « $\left|\frac zw\right|=1$ » et la proposition C : « $|z^2|=2$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=3+4i$, on a $|z|^2=3^2+4^2=9+16=25$, donc $|z|=5$.

**Étape 2 — Calculer le module de $w$.**
Pour $w=i$, on a $|w|=1$.

**Étape 3 — Appliquer la multiplicativité.**
On a $|z^2w|=|z^2|\times|w|=|z|^2\times|w|=25\times 1=25$. On peut vérifier directement : $z^2=(3+4i)^2=-7+24i$, puis $z^2w=(-7+24i)i=-24-7i$, dont le module vaut $\sqrt{24^2+7^2}=\sqrt{625}=25$.

> **Conclusion.** La valeur cherchée est $\boxed{25}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=3+4i$, on a $|z|^2=3^2+4^2=9+16=25$, donc $|z|=5$.

**Étape 2 — Calculer le module de $w$.**
Pour $w=7-24i$, on a $|w|^2=7^2+(-24)^2=49+576=625$, donc $|w|=25$.

**Étape 3 — Appliquer la formule du quotient.**
On obtient $\left|\frac zw\right|=\frac{|z|}{|w|}=\frac{5}{25}=\frac15=0{,}2$. Le module d'un quotient est bien le quotient des modules.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}2}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=-1+i\sqrt3$, on a $|z|^2=(-1)^2+(\sqrt3)^2=1+3=4$, donc $|z|=2$.

**Étape 2 — Appliquer la formule des puissances.**
On a $|z^6|=|z|^6=2^6=64$. La proposition D est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $12$, provient d'une confusion avec le produit $6\times 2$. La proposition B, $32$, correspondrait à $2^5$ et non à $2^6$. La proposition C, $6$, reprend seulement l'exposant. Aucune de ces valeurs n'est le module de $z^6$.

> **Conclusion.** La bonne réponse est la proposition D : « $64$ ».`,
    r`**Étape 1 — Utiliser la formule des puissances.**
Pour tout nombre complexe $z$ et tout entier naturel $n$, on a $|z^n|=|z|^n$. Ici $n=4$ et $|z|=\frac12$.

**Étape 2 — Calculer.**
On obtient $|z^4|=\left(\frac12\right)^4=\frac{1^4}{2^4}=\frac{1}{16}$.

**Étape 3 — Conclure.**
L'égalité annoncée est vraie. On peut aussi calculer progressivement : $|z^2|=\frac14$ puis $|z^4|=|z^2|^2=\frac{1}{16}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $z=2-i$, on a $|z|^2=2^2+(-1)^2=4+1=5$, donc $|z|=\sqrt5$. Pour $w=1+2i$, on a $|w|^2=1^2+2^2=1+4=5$, donc $|w|=\sqrt5$. Ainsi $|z|=|w|$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On développe $zw=(2-i)(1+2i)=2+4i-i-2i^2=2+3i+2=4+3i$. La proposition C est vraie. Son module vaut $|zw|=\sqrt{4^2+3^2}=\sqrt{25}=5$, ce qui confirme aussi $|z|\,|w|=\sqrt5\times\sqrt5=5$. La proposition B est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $z+w=3+i$, donc $|z+w|=\sqrt{3^2+1^2}=\sqrt{10}$, tandis que $|z|+|w|=2\sqrt5$. Comme $(\sqrt{10})^2=10$ et $(2\sqrt5)^2=20$, ces nombres sont différents. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z|=|w|$ », la proposition B : « $|zw|=5$ » et la proposition C : « $zw=4+3i$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
On a $(1+i)^2=1+2i+i^2=2i$, donc $(1+i)^4=(2i)^2=4i^2=-4$. Ainsi $z=-4$ et $|z|=4$.

**Étape 2 — Calculer le module de $w$.**
Pour $w=2i$, on a $|w|=2$.

**Étape 3 — Appliquer la formule du quotient.**
On obtient $\left|\frac zw\right|=\frac{|z|}{|w|}=\frac42=2$. On peut aussi utiliser les puissances : $|1+i|=\sqrt2$, donc $|z|=(\sqrt2)^4=4$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la puissance quatrième.**
On a $(1+i)^2=1+2i+i^2=2i$, puis $(1+i)^4=(2i)^2=4i^2=-4$. Donc $|(1+i)^4|=|-4|=4$.

**Étape 2 — Choisir la proposition.**
Le module vaut $4$, ce qui correspond à la proposition C.

**Étape 3 — Vérifier par la formule des puissances et écarter les autres.**
On a $|1+i|=\sqrt2$, donc $|(1+i)^4|=(\sqrt2)^4=4$. La proposition A, $2$, est le module de $(1+i)^2$. La proposition B, $16$, est le carré de $4$. La proposition D, $8$, provient d'un calcul erroné mêlant le carré et l'exposant.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
On a $|1-i|=\sqrt{1^2+(-1)^2}=\sqrt2$ et $|1+i|=\sqrt{1^2+1^2}=\sqrt2$. Donc $|z|=\frac{|1-i|}{|1+i|}=\frac{\sqrt2}{\sqrt2}=1$.

**Étape 2 — Appliquer la formule des puissances.**
On obtient $|z^{2026}|=|z|^{2026}=1^{2026}=1$. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $2026$, reprend l'exposant. La proposition C, $2$, est le carré du module du numérateur. La proposition D, $2^{1013}$, supposerait à tort que $|z|=2$. En réalité, $z=\frac{1-i}{1+i}=\frac{(1-i)^2}{2}=-i$, donc $z^{2026}=(-i)^{2026}=-1$ et son module vaut bien $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Utiliser la formule des puissances.**
Pour tout nombre complexe $z$ et tout entier naturel $n$, on a $|z^n|=|z|^n$. Ici $n=3$ et $|z|=2$.

**Étape 2 — Calculer le module du cube.**
On obtient $|z^3|=|z|^3=2^3=8$.

**Étape 3 — Comparer avec la valeur annoncée.**
On a $8\neq 6$ : la valeur $6$ proviendrait de la somme $3\times 2$ ou du produit erroné de l'exposant par le module. L'égalité annoncée est donc fausse.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer $z$ et $w$.**
On a $(1+i)^2=1+2i+i^2=2i$, donc $z=2i$. De même, $(1-i)^2=1-2i+i^2=-2i$, donc $w=-2i$. Leurs modules valent $|z|=2$ et $|w|=2$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On a $zw=(2i)(-2i)=-4i^2=4$, donc $|zw|=4$ : la proposition B est vraie. De plus, $\frac zw=\frac{2i}{-2i}=-1$, donc $\left|\frac zw\right|=1$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le produit calculé ci-dessus vaut $zw=4$ et non $-4$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z|=2$ », la proposition B : « $|zw|=4$ » et la proposition C : « $\left|\frac zw\right|=1$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=1+i\sqrt3$, on a $|z|^2=1^2+(\sqrt3)^2=1+3=4$, donc $|z|=2$.

**Étape 2 — Appliquer la formule des puissances.**
On obtient $|z^5|=|z|^5=2^5=32$.

**Étape 3 — Vérifier.**
On peut aussi écrire $|z^2|=|z|^2=4$ et $|z^5|=|z^2|^2\times|z|=16\times 2=32$. Le résultat est cohérent et positif. Plus généralement, élever un nombre complexe à une puissance revient à élever son module à cette même puissance.

> **Conclusion.** La valeur cherchée est $\boxed{32}$.`,
  ],
  "exp-complexes-algebrique-p4-s3": [
    r`**Étape 1 — Utiliser $z\overline z=|z|^2$.**
Pour tout nombre complexe $z$, on a $z\overline z=|z|^2$. Si $|z|=1$, alors $|z|^2=1$, donc $z\overline z=1$. Comme $|z|=1$, on a $z\neq 0$ et on peut diviser par $z$ : $\overline z=\frac1z$.

**Étape 2 — Choisir la proposition.**
Le conjugué de $z$ coïncide donc avec son inverse, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $-z$, est fausse en général : pour $z=1$, on a $\overline z=1$ et $-z=-1$. La proposition C, $z^2$, est fausse pour $z=i$ : $\overline i=-i$ tandis que $i^2=-1$. La proposition D est fausse car elle donne l'opposé de l'inverse.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac1z$ ».`,
    r`**Étape 1 — Calculer le module de $z^3$.**
Pour tout nombre complexe $z$ et tout entier naturel $n$, on a $|z^n|=|z|^n$. Ici $|z|=1$, donc $|z^3|=1^3=1$.

**Étape 2 — Calculer le module de $z^7$.**
De même, $|z^7|=|z|^7=1^7=1$.

**Étape 3 — Additionner.**
On obtient $|z^3|+|z^7|=1+1=2$. Toute puissance entière positive d'un nombre complexe de module $1$ a encore pour module $1$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la relation $z\overline z=|z|^2$.**
Pour tout $z\in\mathbb C$, on a $z\overline z=|z|^2$. Ici $|z|=1$, donc $z\overline z=1$. En particulier $z\neq 0$.

**Étape 2 — Diviser par $z$.**
En divisant l'égalité $z\overline z=1$ par $z\neq 0$, on obtient $\overline z=\frac1z$.

**Étape 3 — Vérifier sur un exemple.**
Pour $z=i$, on a $|i|=1$, $\overline i=-i$ et $\frac1i=-i$. L'égalité $\overline z=\frac1z$ est donc vraie pour tout nombre complexe de module $1$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $|z|=1$, alors $z\overline z=|z|^2=1$, donc $\overline z=\frac1z$ : la proposition A est vraie. De plus, pour tout entier naturel $n$, $|z^n|=|z|^n=1^n=1$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Puisque $\frac1z=\overline z$, on a $z+\frac1z=z+\overline z=2\operatorname{Re}(z)$, qui est bien un nombre réel. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Prenons $z=1$, qui vérifie $|z|=1$. Alors $\frac1z=1$ et $-z=-1$, donc $\frac1z\neq -z$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline z=\frac1z$ », la proposition B : « $|z^n|=1$ pour tout entier naturel $n$ » et la proposition C : « $z+\frac1z$ est un nombre réel ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=\frac35+\frac45i$, on a $|z|^2=\left(\frac35\right)^2+\left(\frac45\right)^2=\frac{9}{25}+\frac{16}{25}=\frac{25}{25}=1$. Donc $|z|=1$.

**Étape 2 — Appliquer la formule des puissances.**
On a $|z^{10}|=|z|^{10}=1^{10}=1$.

**Étape 3 — Conclure.**
Le nombre $z$ appartient au cercle unité, et toutes ses puissances ont aussi pour module $1$. En particulier $|z^{10}|=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier que $z$ a pour module $1$.**
Pour $z=\frac{1+i}{\sqrt2}$, on a $|z|^2=\frac{1^2+1^2}{(\sqrt2)^2}=\frac22=1$, donc $|z|=1$.

**Étape 2 — Simplifier $z+\frac1z$.**
Comme $|z|=1$, on a $\frac1z=\overline z$. Donc $z+\frac1z=z+\overline z=2\operatorname{Re}(z)=2\times\frac{1}{\sqrt2}=\sqrt2$.

**Étape 3 — Choisir la proposition.**
On trouve $z+\frac1z=\sqrt2$, ce qui correspond à la proposition A. La proposition B vaut $2$, la proposition C vaut $0$, et la proposition D double à tort la partie réelle.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt2$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=\frac{1+i\sqrt3}{2}$, on a $|z|^2=\frac{1^2+(\sqrt3)^2}{2^2}=\frac{1+3}{4}=1$, donc $|z|=1$.

**Étape 2 — Utiliser la conséquence du module un.**
Comme $|z|=1$, on a $\frac1z=\overline z$. Donc $z+\frac1z=z+\overline z=2\operatorname{Re}(z)$.

**Étape 3 — Calculer.**
La partie réelle de $z$ est $\frac12$, donc $z+\frac1z=2\times\frac12=1$. On peut vérifier que $\frac1z=\frac{1-i\sqrt3}{2}$, et la somme redonne bien $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le conjugué de $z$.**
Pour $z=2i$, on a $\overline z=-2i$.

**Étape 2 — Calculer l'inverse de $z$.**
On a $\frac1z=\frac{1}{2i}=\frac{1\times(-i)}{2i\times(-i)}=\frac{-i}{2}=-\frac i2$. On peut aussi utiliser $\frac1z=\frac{\overline z}{|z|^2}=\frac{-2i}{4}=-\frac i2$.

**Étape 3 — Comparer.**
On a $\overline z=-2i$ et $\frac1z=-\frac i2$, qui sont différents. L'égalité $\overline z=\frac1z$ n'est pas vérifiée, car ici $|z|=2\neq 1$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $z=\frac{3+4i}{5}$, on a $|z|^2=\frac{3^2+4^2}{25}=\frac{9+16}{25}=1$, donc $|z|=1$ : la proposition A est vraie. Comme $|z|=1$, on a $\overline z=\frac1z$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $|z^3|=|z|^3=1^3=1$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $\frac1z=\overline z$, on a $z+\frac1z=z+\overline z=2\operatorname{Re}(z)=2\times\frac35=\frac65$, qui est un nombre réel. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z|=1$ », la proposition B : « $\overline z=\frac1z$ » et la proposition C : « $|z^3|=1$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=\frac{3-4i}{5}$, on a $|z|^2=\frac{3^2+(-4)^2}{25}=\frac{9+16}{25}=1$, donc $|z|=1$.

**Étape 2 — Simplifier $z+\frac1z$.**
Comme $|z|=1$, on a $\frac1z=\overline z$. Donc $z+\frac1z=z+\overline z=2\operatorname{Re}(z)$.

**Étape 3 — Calculer.**
La partie réelle de $z$ est $\frac35$, donc $z+\frac1z=2\times\frac35=\frac65=1{,}2$. On peut vérifier que $\frac1z=\frac{3+4i}{5}$ et que la somme vaut bien $\frac65$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}2}$.`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=\frac{3+4i}{5}$, on a $|z|^2=\frac{9+16}{25}=1$, donc $|z|=1$. En développant, $z^2=\frac{(3+4i)^2}{25}=\frac{9+24i-16}{25}=\frac{-7+24i}{25}$.

**Étape 2 — Exprimer $\frac{1}{z^2}$.**
Comme $|z|=1$, on a $\frac{1}{z^2}=\overline{z^2}=\frac{-7-24i}{25}$.

**Étape 3 — Additionner.**
On obtient $z^2+\frac{1}{z^2}=\frac{-7+24i}{25}+\frac{-7-24i}{25}=\frac{-14}{25}=-0{,}56$. C'est bien un réel, égal à $2\operatorname{Re}(z^2)$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}56}$.`,
    r`**Étape 1 — Utiliser la conséquence du module un.**
Pour $z$ de module $1$, on a $\frac1z=\overline z$. Donc $\frac{1}{z^3}=\overline{z}^3=\overline{z^3}$.

**Étape 2 — Simplifier la somme.**
On obtient $z^3+\frac{1}{z^3}=z^3+\overline{z^3}=2\operatorname{Re}(z^3)$. La proposition C est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $2\operatorname{Re}(z)$, correspond à $z+\frac1z$ et non à $z^3+\frac1{z^3}$. La proposition B, $0$, supposerait que $z^3$ est un imaginaire pur, ce qui n'est pas toujours le cas. La proposition D confond la somme avec $2|z^3|$.

> **Conclusion.** La bonne réponse est la proposition C : « $2\operatorname{Re}(z^3)$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $z=i$. On a $|i|=\sqrt{0^2+1^2}=1$, donc $z$ est bien un nombre complexe de module $1$.

**Étape 2 — Calculer le conjugué.**
Pour $z=i$, le conjugué est $\overline z=-i$.

**Étape 3 — Conclure.**
On a $\overline z=-i\neq i=z$. L'égalité $\overline z=z$ n'est donc pas vraie pour tout nombre complexe de module $1$ : elle caractérise les nombres réels. La réponse est négative.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer $z$ et vérifier son module.**
On a $z=\frac{1+i}{1-i}=\frac{(1+i)^2}{(1-i)(1+i)}=\frac{1+2i-1}{2}=i$. Donc $|z|=|i|=1$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Comme $|z|=1$, on a $\frac1z=\overline z=-i$ : la proposition B est vraie. De plus, $z^4=i^4=(i^2)^2=(-1)^2=1$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $z+\frac1z=i+(-i)=0$, et non $2$. La proposition D est fausse. On retrouve aussi $z+\frac1z=2\operatorname{Re}(z)=0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z|=1$ », la proposition B : « $\frac1z=\overline z$ » et la proposition C : « $z^4=1$ ».`,
    r`**Étape 1 — Vérifier le module de $z$.**
Pour $z=\frac{1+i\sqrt3}{2}$, on a $|z|^2=\frac{1^2+(\sqrt3)^2}{4}=\frac{1+3}{4}=1$, donc $|z|=1$.

**Étape 2 — Calculer $z^3$.**
On a $z^2=\frac{1+2i\sqrt3-3}{4}=\frac{-2+2i\sqrt3}{4}=\frac{-1+i\sqrt3}{2}$. Alors $z^3=z^2\times z=\frac{(-1+i\sqrt3)(1+i\sqrt3)}{4}=\frac{-1-3}{4}=-1$.

**Étape 3 — Additionner avec l'inverse.**
Comme $|z|=1$, on a $\frac1z=\overline z$ et donc $\frac{1}{z^3}=\overline{z^3}=-1$. Ainsi $z^3+\frac{1}{z^3}=-1+(-1)=-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Simplifier $z+\frac1z$.**
Pour $z$ de module $1$, on a $\frac1z=\overline z$. Donc $z+\frac1z=z+\overline z=2\operatorname{Re}(z)$. La proposition A est correcte : ce nombre est réel.

**Étape 2 — Encadrer cette valeur.**
On sait que $|\operatorname{Re}(z)|\le |z|=1$, donc $-1\le\operatorname{Re}(z)\le 1$. En multipliant par $2$, on obtient $-2\le 2\operatorname{Re}(z)\le 2$. Ainsi $z+\frac1z$ est un réel compris entre $-2$ et $2$.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse : par exemple pour $z=1$, on obtient $2$, qui est réel et non imaginaire pur. La proposition C est fausse pour $z=i$, qui donne $0\neq 2$. La proposition D est fausse : le module de $2\operatorname{Re}(z)$ n'est pas toujours $2$.

> **Conclusion.** La bonne réponse est la proposition A : « un nombre réel compris entre $-2$ et $2$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=\frac{3+4i}{5}$, on a $|z|^2=\frac{9+16}{25}=1$, donc $|z|=1$. En développant, $z^2=\frac{(3+4i)^2}{25}=\frac{9+24i-16}{25}=\frac{-7+24i}{25}$.

**Étape 2 — Exprimer $\frac{1}{z^2}$.**
Comme $|z|=1$, on a $\frac1z=\overline z$, donc $\frac{1}{z^2}=\overline{z^2}=\frac{-7-24i}{25}$.

**Étape 3 — Additionner et choisir.**
On obtient $z^2+\frac{1}{z^2}=\frac{-14}{25}$, ce qui correspond à la proposition B. La proposition A, $\frac{7}{25}$, correspond à $-\operatorname{Re}(z^2)$, la proposition C à une partie de $\operatorname{Re}(z^2)$, et la proposition D a le mauvais signe.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{14}{25}$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=\frac{3+4i}{5}$, on a $|z|^2=\frac{3^2+4^2}{25}=\frac{9+16}{25}=1$, donc $|z|=1$.

**Étape 2 — Calculer $z+\frac1z$.**
Comme $|z|=1$, on a $\frac1z=\overline z=\frac{3-4i}{5}$. Donc $z+\frac1z=z+\overline z=2\operatorname{Re}(z)=2\times\frac35=\frac65$.

**Étape 3 — Comparer avec $2$.**
On a $\frac65=1{,}2\neq 2$. L'égalité annoncée est fausse : $z+\frac1z=2$ n'est vrai que lorsque $\operatorname{Re}(z)=1$, c'est-à-dire $z=1$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $z=\frac{1-i}{\sqrt2}$, on a $|z|^2=\frac{1^2+(-1)^2}{(\sqrt2)^2}=\frac22=1$, donc $|z|=1$ : la proposition A est vraie. Comme $|z|=1$, on a $\frac1z=\overline z$ : la proposition B est vraie.

**Étape 2 — Calculer $z^2$.**
On a $z^2=\frac{(1-i)^2}{2}=\frac{1-2i+i^2}{2}=\frac{-2i}{2}=-i$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On vient de trouver $z^2=-i$, donc en particulier $z^2\neq 1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z|=1$ », la proposition B : « $\frac1z=\overline z$ » et la proposition C : « $z^2=-i$ ».`,
    r`**Étape 1 — Développer le carré.**
On a $\left(z+\frac1z\right)^2=z^2+2\times z\times\frac1z+\frac{1}{z^2}=z^2+2+\frac{1}{z^2}$.

**Étape 2 — Utiliser la donnée.**
L'énoncé donne $z+\frac1z=1$, donc $\left(z+\frac1z\right)^2=1^2=1$. On en déduit $z^2+2+\frac{1}{z^2}=1$.

**Étape 3 — Isoler la somme cherchée.**
En retranchant $2$ aux deux membres, on obtient $z^2+\frac{1}{z^2}=1-2=-1$. On peut aussi écrire, puisque $|z|=1$, que $\frac1z=\overline z$ et donc $z^2+\frac{1}{z^2}=2\operatorname{Re}(z^2)$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
  ],
  "exp-complexes-algebrique-p4-s4": [
    r`**Étape 1 — Démontrer l'inégalité.**
Pour tous $z$ et $w$, on a $|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)$. Or $\operatorname{Re}(z\overline w)\le |z\overline w|=|z|\,|w|$, donc $|z+w|^2\le |z|^2+|w|^2+2|z|\,|w|=(|z|+|w|)^2$. Les deux membres étant positifs, on obtient $|z+w|\le |z|+|w|$.

**Étape 2 — Choisir la proposition.**
L'inégalité triangulaire est donc $|z+w|\le |z|+|w|$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A est l'inégalité renversée, fausse en général. La proposition C n'est vraie que dans le cas d'égalité. La proposition D est fausse : pour $z=w=1$, on a $|z+w|=2>1=|z|\,|w|$.

> **Conclusion.** La bonne réponse est la proposition B : « $|z+w|\le |z|+|w|$ ».`,
    r`**Étape 1 — Appliquer l'inégalité triangulaire.**
Pour tous nombres complexes $z$ et $w$, on a $|z+w|\le |z|+|w|$. Ici $|z|=3$ et $|w|=4$, donc $|z+w|\le 3+4=7$.

**Étape 2 — Montrer que la borne est atteinte.**
Prenons $z=3$ et $w=4$. Alors $|z|=3$, $|w|=4$ et $z+w=7$, donc $|z+w|=7$.

**Étape 3 — Conclure.**
La valeur $7$ est à la fois un majorant et une valeur atteinte : c'est le maximum de $|z+w|$. Il est obtenu lorsque $z$ et $w$ ont la même direction et le même sens.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Utiliser l'inégalité triangulaire.**
Pour tous nombres complexes $z$ et $w$, on a $|z+w|\le |z|+|w|$. L'énoncé donne $|z|=2$ et $|w|=5$.

**Étape 2 — Calculer la majoration.**
On obtient $|z+w|\le 2+5=7$. L'inégalité annoncée est donc vraie pour tous nombres complexes $z$ et $w$ vérifiant ces conditions.

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $z=2$ et $w=5$, on a $z+w=7$ et $|z+w|=7$ : la valeur $7$ est bien atteinte. L'inégalité est donc vraie, et même optimale.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition B est l'inégalité triangulaire : $|z+w|\le |z|+|w|$, vraie pour tous $z$ et $w$. Pour la proposition A, on écrit $|z|=|(z+w)+(-w)|\le |z+w|+|w|$, d'où $|z|-|w|\le |z+w|$. En échangeant $z$ et $w$, on obtient aussi $|w|-|z|\le |z+w|$, donc $||z|-|w||\le |z+w|$ : la proposition A est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $|z-w|=|z+(-w)|\le |z|+|-w|=|z|+|w|$, car $|-w|=|w|$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $z=1$ et $w=-1$, on a $|z+w|=0$ tandis que $|z|+|w|=2$. L'inégalité $0\ge 2$ est fausse, donc la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $||z|-|w||\le |z+w|$ », la proposition B : « $|z+w|\le |z|+|w|$ » et la proposition C : « $|z-w|\le |z|+|w|$ ».`,
    r`**Étape 1 — Écrire l'encadrement.**
Pour tous nombres complexes $z$ et $w$, l'inégalité triangulaire donne $||z|-|w||\le |z+w|\le |z|+|w|$. Ici $|z|=8$ et $|w|=3$, donc $|8-3|\le |z+w|$, soit $|z+w|\ge 5$.

**Étape 2 — Montrer que la borne est atteinte.**
Prenons $z=8$ et $w=-3$. Alors $|z|=8$, $|w|=3$ et $z+w=5$, donc $|z+w|=5$.

**Étape 3 — Conclure.**
La valeur $5$ est un minorant atteint : c'est le minimum de $|z+w|$. Il est obtenu lorsque $z$ et $w$ sont de sens opposés.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer la minoration.**
Pour tous nombres complexes $z$ et $w$, on a $||z|-|w||\le |z+w|$. Avec $|z|=5$ et $|w|=9$, on obtient $|9-5|\le |z+w|$, soit $4\le |z+w|$.

**Étape 2 — Vérifier que la borne est atteinte.**
Prenons $z=5$ et $w=-9$. Alors $z+w=-4$, donc $|z+w|=4$. La valeur $4$ est bien un minimum. Elle correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $14$, est le maximum $5+9$. La proposition C, $0$, est impossible puisque $|z+w|\ge 4$. La proposition D, $45$, est le produit des modules et ne donne pas le minimum.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Calculer la somme.**
Pour $z=1+2i$ et $w=3-2i$, on a $z+w=(1+2i)+(3-2i)=4$, car les parties imaginaires s'annulent.

**Étape 2 — Calculer le module.**
Le nombre $z+w=4$ est un réel positif, donc $|z+w|=4$.

**Étape 3 — Vérifier la cohérence.**
On a $|z|=\sqrt{1^2+2^2}=\sqrt5\approx 2{,}24$ et $|w|=\sqrt{3^2+(-2)^2}=\sqrt{13}\approx 3{,}61$. Leur somme vaut environ $5{,}85$, et leur différence environ $1{,}37$. Le module $4$ est bien compris entre ces deux valeurs, conformément à l'inégalité triangulaire.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer les deux membres.**
Pour $z=1$ et $w=-1$, on a $z+w=1+(-1)=0$, donc $|z+w|=0$. D'autre part, $|z|=1$ et $|w|=|-1|=1$, donc $|z|+|w|=2$.

**Étape 2 — Comparer.**
On a $0\neq 2$, donc l'égalité $|z+w|=|z|+|w|$ n'est pas vérifiée ici.

**Étape 3 — Interpréter.**
L'inégalité triangulaire donne seulement $|z+w|\le |z|+|w|$, et l'égalité n'a lieu que dans des cas particuliers. Ici les nombres $1$ et $-1$ sont de sens opposés, donc la somme s'annule.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $z=3$ et $w=-4$, on a $z+w=3-4=-1$, donc $|z+w|=|-1|=1$ : la proposition A est vraie. De plus, $|z|=3$ et $|w|=4$, donc $||z|-|w||=|3-4|=1$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $|z|+|w|=3+4=7$. La proposition C est vraie. On vérifie bien que $1\le |z+w|\le 7$.

**Étape 3 — Réfuter la proposition D.**
La proposition D annonce $|z+w|=|z|+|w|$, c'est-à-dire $1=7$, ce qui est faux. L'égalité triangulaire n'est pas atteinte ici car $z$ et $w$ sont de signes contraires.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z+w|=1$ », la proposition B : « $||z|-|w||=1$ » et la proposition C : « $|z|+|w|=7$ ».`,
    r`**Étape 1 — Calculer la somme.**
Pour $z=6i$ et $w=8$, on a $z+w=8+6i$.

**Étape 2 — Calculer le module.**
On obtient $|z+w|=\sqrt{8^2+6^2}=\sqrt{64+36}=\sqrt{100}=10$.

**Étape 3 — Vérifier l'inégalité triangulaire.**
On a $|z|=6$ et $|w|=8$, donc $|z|+|w|=14$ et $||z|-|w||=2$. Le module trouvé vérifie bien $2\le 10\le 14$. L'égalité n'est pas atteinte car $8+6i$ n'est pas colinéaire à $6i$ avec le même sens.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=3+4i$, on a $|z|^2=3^2+4^2=9+16=25$, donc $|z|=5$.

**Étape 2 — Majorer $|z+w|$.**
Par l'inégalité triangulaire, $|z+w|\le |z|+|w|=5+4=9$. La borne $9$ est atteinte lorsque $w$ a la même direction et le même sens que $z$.

**Étape 3 — Exhiber un exemple d'égalité.**
Prenons $w=\frac45 z=\frac{12}{5}+\frac{16}{5}i$. Alors $|w|=\frac45\times 5=4$ et $z+w=\frac{27}{5}+\frac{36}{5}i$, de module $\frac{\sqrt{27^2+36^2}}{5}=\frac{45}{5}=9$. Le maximum vaut donc bien $9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Développer le carré du module.**
On écrit $|z+w|^2=(z+w)\overline{(z+w)}=(z+w)(\overline z+\overline w)=z\overline z+z\overline w+w\overline z+w\overline w$. Donc $|z+w|^2=|z|^2+|w|^2+z\overline w+w\overline z$.

**Étape 2 — Reconnaître une partie réelle.**
Comme $\overline{z\overline w}=\overline z\,w$, les deux derniers termes sont conjugués l'un de l'autre. Leur somme vaut donc $2\operatorname{Re}(z\overline w)$. Ainsi $|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)$ : la proposition C est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie le terme croisé. La proposition B majore ce terme par $2|z|\,|w|$ et ne donne qu'une inégalité. La proposition D remplace la partie réelle par la partie imaginaire, ce qui est faux.

> **Conclusion.** La bonne réponse est la proposition C : « $|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)$ ».`,
    r`**Étape 1 — Calculer $z+w$.**
Pour $z=1+i$ et $w=2+2i$, on a $z+w=(1+i)+(2+2i)=3+3i$.

**Étape 2 — Calculer $|z+w|$.**
On obtient $|z+w|=\sqrt{3^2+3^2}=\sqrt{18}=3\sqrt2$.

**Étape 3 — Calculer $|z|+|w|$ et comparer.**
On a $|z|=\sqrt{1^2+1^2}=\sqrt2$ et $|w|=\sqrt{2^2+2^2}=\sqrt8=2\sqrt2$. Donc $|z|+|w|=\sqrt2+2\sqrt2=3\sqrt2$. Les deux valeurs sont égales : l'égalité est vraie, car $w=2z$ et $z$, $w$ ont la même direction et le même sens.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $z=1+i$ et $w=-1+i$, on a $z+w=2i$, donc $|z+w|=|2i|=2$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On a $|z|=\sqrt{1^2+1^2}=\sqrt2$ et $|w|=\sqrt{(-1)^2+1^2}=\sqrt2$, donc $|z|=|w|$ : la proposition B est vraie. De plus, $|z|+|w|=2\sqrt2\approx 2{,}83$, et l'inégalité triangulaire donne bien $|z+w|=2\le 2\sqrt2$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D affirme $|z+w|=|z|+|w|$, c'est-à-dire $2=2\sqrt2$, ce qui est faux. Les nombres $z$ et $w$ n'ont pas la même direction.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z+w|=2$ », la proposition B : « $|z|=|w|$ » et la proposition C : « $|z+w|\le |z|+|w|$ ».`,
    r`**Étape 1 — Calculer la somme.**
Pour $z=3+4i$ et $w=6+8i$, on a $z+w=(3+6)+(4+8)i=9+12i$.

**Étape 2 — Calculer le module.**
On obtient $|z+w|=\sqrt{9^2+12^2}=\sqrt{81+144}=\sqrt{225}=15$.

**Étape 3 — Vérifier avec l'inégalité triangulaire.**
On a $|z|=5$ et $|w|=\sqrt{6^2+8^2}=10$, donc $|z|+|w|=15$. L'égalité $|z+w|=|z|+|w|$ est atteinte, ce qui est cohérent car $w=2z$ : les deux nombres ont la même direction et le même sens.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Appliquer l'encadrement triangulaire.**
Pour tous nombres complexes $z$ et $w$, on a $||z|-|w||\le |z+w|\le |z|+|w|$. Avec $|z|=2$ et $|w|=3$, on obtient $|2-3|\le |z+w|\le 2+3$, c'est-à-dire $1\le |z+w|\le 5$. La proposition A est correcte.

**Étape 2 — Écarter les autres propositions.**
La proposition B, $0\le |z+w|\le 5$, est trop large : la valeur $0$ est impossible car $|z+w|\ge 1$. La proposition C, $|z+w|=5$, n'est vraie que dans le cas d'égalité, pas toujours. La proposition D renverse l'inégalité triangulaire : elle est fausse.

**Étape 3 — Vérifier que les bornes sont atteintes.**
Pour $z=2$ et $w=-3$, on a $|z+w|=1$ ; pour $z=2$ et $w=3$, on a $|z+w|=5$. L'encadrement est donc le meilleur possible.

> **Conclusion.** La bonne réponse est la proposition A : « $1\le |z+w|\le 5$ ».`,
    r`**Étape 1 — Appliquer l'inégalité triangulaire.**
Pour tous nombres complexes $z$ et $w$, on a $||z|-|w||\le |z+w|\le |z|+|w|$. Avec $|z|=3$ et $|w|=4$, on obtient $|3-4|\le |z+w|\le 3+4$, soit $1\le |z+w|\le 7$. La proposition D est correcte.

**Étape 2 — Écarter les autres propositions.**
La proposition A propose un maximum de $12$, qui n'a pas de justification : le maximum est $7$. La proposition B descend jusqu'à $0$, valeur impossible puisque $|z+w|\ge 1$. La proposition C majore par $4$ au lieu de $7$.

**Étape 3 — Vérifier que les bornes sont atteintes.**
Pour $z=3$ et $w=-4$, on a $|z+w|=1$ ; pour $z=3$ et $w=4$, on a $|z+w|=7$. L'encadrement $1\le |z+w|\le 7$ est donc précis.

> **Conclusion.** La bonne réponse est la proposition D : « $1\le |z+w|\le 7$ ».`,
    r`**Étape 1 — Calculer la somme.**
Pour $z=2$ et $w=-3$, on a $z+w=2+(-3)=-1$, donc $|z+w|=|-1|=1$.

**Étape 2 — Calculer la somme des modules.**
On a $|z|=|2|=2$ et $|w|=|-3|=3$, donc $|z|+|w|=2+3=5$.

**Étape 3 — Comparer.**
On a $1\neq 5$, donc l'égalité $|z+w|=|z|+|w|$ n'est pas vérifiée. On a seulement l'inégalité $|z+w|\le |z|+|w|$. L'égalité échoue car $z$ et $w$ sont de signes contraires.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Déterminer l'encadrement.**
Pour tous nombres complexes $z$ et $w$, l'inégalité triangulaire donne $||z|-|w||\le |z+w|\le |z|+|w|$. Avec $|z|=4$ et $|w|=6$, on obtient $2\le |z+w|\le 10$. La valeur $0$, proposée en D, est donc impossible : la proposition D est fausse.

**Étape 2 — Vérifier les valeurs $2$ et $10$.**
Pour $z=4$ et $w=-6$, on a $z+w=-2$, donc $|z+w|=2$ : la valeur proposée en A est atteinte. Pour $z=4$ et $w=6$, on a $z+w=10$, donc $|z+w|=10$ : la valeur proposée en B est atteinte.

**Étape 3 — Vérifier la valeur $5$.**
Prenons $z=4$ et $w=6e^{i\theta}$. Alors $|z+w|^2=16+36+48\cos\theta=52+48\cos\theta$. Pour obtenir $|z+w|=5$, il faut $52+48\cos\theta=25$, soit $\cos\theta=-\frac{27}{48}=-\frac{9}{16}$, valeur comprise entre $-1$ et $1$. Un tel angle $\theta$ existe, donc la valeur $5$ est possible : la proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2$ », la proposition B : « $10$ » et la proposition C : « $5$ ».`,
    r`**Étape 1 — Majorer $|z+w|$.**
Pour tous nombres complexes $z$ et $w$, on a $|z+w|\le |z|+|w|$. Avec $|z|=2$ et $|w|=5$, on obtient $|z+w|\le 2+5=7$.

**Étape 2 — En déduire le carré.**
Comme $|z+w|\ge 0$, la fonction carré est croissante sur les réels positifs. Donc $|z+w|^2\le 7^2=49$.

**Étape 3 — Montrer que la borne est atteinte.**
Pour $z=2$ et $w=5$, on a $z+w=7$, donc $|z+w|^2=7^2=49$. Le maximum de $|z+w|^2$ vaut donc bien $49$.

> **Conclusion.** La valeur cherchée est $\boxed{49}$.`,
  ],
  "exp-complexes-algebrique-p4-s5": [
    r`**Étape 1 — Développer les carrés des deux membres.**
On a $|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)$ et $(|z|+|w|)^2=|z|^2+|w|^2+2|z|\,|w|$. Les deux nombres $|z+w|$ et $|z|+|w|$ étant positifs, ils sont égaux si et seulement si leurs carrés le sont, c'est-à-dire si $\operatorname{Re}(z\overline w)=|z|\,|w|=|z\overline w|$.

**Étape 2 — Interpréter l'égalité.**
Pour un nombre complexe $\zeta$, on a $\operatorname{Re}(\zeta)\le |\zeta|$, avec égalité si et seulement si $\zeta$ est un réel positif ou nul. En appliquant à $\zeta=z\overline w$, on obtient l'équivalence demandée : $z\overline w$ est un réel positif ou nul. La proposition A est correcte.

**Étape 3 — Écarter les autres propositions.**
Un réel strictement négatif donne $\operatorname{Re}(z\overline w)=-|z|\,|w|$, donc $|z+w|=|z|-|w|$ en valeur absolue : c'est le cas contraire. Un imaginaire pur non nul donne un terme croisé nul. La proposition D confond l'alignement avec l'axe imaginaire.

> **Conclusion.** La bonne réponse est la proposition A : « $z\overline w$ est un réel positif ou nul ».`,
    r`**Étape 1 — Reconnaître un cas d'égalité.**
Les nombres $z$ et $w$ ont la même direction et le même sens, avec $|z|=4$ et $|w|=6$. Ils vérifient donc $z\overline w=|z|\,|w|=24$, qui est un réel positif.

**Étape 2 — Appliquer le cas d'égalité.**
D'après le théorème du cas d'égalité, on a alors $|z+w|=|z|+|w|=4+6=10$.

**Étape 3 — Vérifier sur un exemple.**
En prenant $z=4$ et $w=6$, on a $z+w=10$, donc $|z+w|=10$. Le résultat est indépendant du choix des nombres, seule compte la condition de direction et de sens.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Calculer les deux membres.**
Pour $z=2$ et $w=4$, on a $z+w=6$, donc $|z+w|=|6|=6$. D'autre part, $|z|+|w|=|2|+|4|=2+4=6$.

**Étape 2 — Comparer.**
Les deux valeurs sont égales : $|z+w|=6=|z|+|w|$. L'égalité triangulaire est donc atteinte.

**Étape 3 — Interpréter.**
Les nombres $z=2$ et $w=4$ sont des réels positifs : ils ont la même direction et le même sens, et $w=2z$. On est bien dans le cas d'égalité, où $z\overline w=2\times 4=8$ est un réel positif.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est la condition du cas d'égalité : $z\overline w$ réel positif ou nul équivaut à $|z+w|=|z|+|w|$. La proposition B, $z=\lambda w$ avec $\lambda>0$, signifie que $z$ et $w$ ont la même direction et le même sens, donc donne aussi l'égalité.

**Étape 2 — Vérifier la proposition C.**
La proposition C est un cas particulier de la proposition B avec $\lambda=3$ : en effet $z=\frac13 w$, et $\frac13>0$. L'égalité est donc vraie.

**Étape 3 — Réfuter la proposition D.**
Si $z=-\frac12 w$, les nombres $z$ et $w$ sont de sens opposés. Alors $|z+w|=\left|-\frac12 w+w\right|=\frac12|w|$, tandis que $|z|+|w|=\frac12|w|+|w|=\frac32|w|$. Ces valeurs sont différentes, donc la proposition D ne donne pas l'égalité.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z\overline w$ est un réel positif ou nul », la proposition B : « $z=\lambda w$ avec $\lambda>0$ » et la proposition C : « $w=3z$ ».`,
    r`**Étape 1 — Calculer la somme.**
Pour $z=2i$ et $w=6i$, on a $z+w=2i+6i=8i$.

**Étape 2 — Calculer le module.**
On obtient $|z+w|=|8i|=\sqrt{0^2+8^2}=8$.

**Étape 3 — Vérifier le cas d'égalité.**
On a $|z|=2$ et $|w|=6$, donc $|z|+|w|=8$. L'égalité $|z+w|=|z|+|w|$ est vérifiée : en effet $w=3z$, les deux nombres ont la même direction et le même sens. On peut aussi calculer $z\overline w=(2i)(-6i)=-12i^2=12$, qui est bien un réel positif.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser la condition du cas d'égalité.**
Pour $z$ et $w$ non nuls, on a $|z+w|=|z|+|w|$ si et seulement si $z\overline w$ est un réel positif ou nul. Comme $z\overline w\neq 0$, il est en fait strictement positif.

**Étape 2 — Traduire en terme de proportionnalité.**
Le nombre $z\overline w$ est réel positif si et seulement si $z/w$ est réel positif. En effet, $\frac zw=\frac{z\overline w}{|w|^2}$, et $|w|^2>0$. Il existe donc $\lambda>0$ tel que $\frac zw=\lambda$, c'est-à-dire $z=\lambda w$. La proposition C est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A correspond à des nombres de sens opposés. La proposition B, avec $\lambda<0$, donne $z\overline w$ réel négatif, donc $|z+w|=||z|-|w||$. La proposition D est fausse : un réel négatif ne convient pas.

> **Conclusion.** La bonne réponse est la proposition C : « $z=\lambda w$ avec $\lambda>0$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=1+i\sqrt3$, on a $|z|^2=1^2+(\sqrt3)^2=1+3=4$, donc $|z|=2$.

**Étape 2 — Appliquer le cas d'égalité.**
Le nombre $w$ a la même direction et le même sens que $z$, donc $z$ et $w$ sont dans le cas d'égalité de l'inégalité triangulaire. Ainsi $|z+w|=|z|+|w|=2+5=7$.

**Étape 3 — Vérifier.**
On peut écrire $w=\frac52 z$, donc $z+w=\frac72 z$ et $|z+w|=\frac72\times 2=7$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Calculer les modules.**
Pour $z=1+i$, on a $|z|=\sqrt{1^2+1^2}=\sqrt2$. Pour $w=-2-2i$, on a $|w|=\sqrt{(-2)^2+(-2)^2}=\sqrt8=2\sqrt2$. Donc $|z|+|w|=3\sqrt2$.

**Étape 2 — Calculer $|z+w|$.**
On a $z+w=(1+i)+(-2-2i)=-1-i$, donc $|z+w|=\sqrt{(-1)^2+(-1)^2}=\sqrt2$.

**Étape 3 — Comparer.**
On a $\sqrt2\neq 3\sqrt2$, donc $|z+w|\neq |z|+|w|$. L'égalité échoue car $w=-2z$ : les deux nombres sont de sens opposés.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $z=1+i$ et $w=2+2i$, on a $\overline w=2-2i$, donc $z\overline w=(1+i)(2-2i)=2(1+i)(1-i)=2\times 2=4$ : la proposition A est vraie. De plus, $w=2+2i=2(1+i)=2z$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $w=2z$ avec $2>0$, donc $z$ et $w$ sont dans le cas d'égalité : $|z+w|=|z|+|w|$. On peut le vérifier directement : $z+w=3+3i$, donc $|z+w|=3\sqrt2$, tandis que $|z|+|w|=\sqrt2+2\sqrt2=3\sqrt2$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le produit des modules vaut $|z|\,|w|=\sqrt2\times 2\sqrt2=4$, alors que $|z+w|=3\sqrt2\neq 4$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z\overline w=4$ », la proposition B : « $w=2z$ » et la proposition C : « $|z+w|=|z|+|w|$ ».`,
    r`**Étape 1 — Reconnaître le cas d'égalité.**
On a $|z+w|=11$ et $|z|+|w|=3+8=11$. L'égalité triangulaire est donc atteinte : $z$ et $w$ ont la même direction et le même sens.

**Étape 2 — En déduire $|z-w|$.**
Lorsque $z$ et $w$ sont de même sens, la différence des modules se calcule par $|z-w|=||w|-|z||=|8-3|=5$.

**Étape 3 — Vérifier.**
En prenant $z=3$ et $w=8$, on a $|z+w|=11$ et $|z-w|=|3-8|=5$. Le résultat ne dépend pas du choix des nombres, seule compte la condition $|z+w|=11$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=3+4i$, on a $|z|^2=3^2+4^2=9+16=25$, donc $|z|=5$.

**Étape 2 — Déterminer $w$.**
Le nombre $w$ a la même direction et le même sens que $z$, donc il existe $\lambda>0$ tel que $w=\lambda z$. Comme $|w|=15$ et $|z|=5$, on a $\lambda=\frac{15}{5}=3$. Ainsi $w=3z=3(3+4i)=9+12i$.

**Étape 3 — Lire la partie réelle.**
La partie réelle de $w$ est donc $9$. On vérifie que $|w|=\sqrt{9^2+12^2}=\sqrt{225}=15$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Utiliser la condition d'égalité.**
Pour $z$ et $w$ non nuls, $|z+w|=|z|+|w|$ équivaut à $z\overline w$ réel positif ou nul. Puisque $z\overline w\neq 0$, il est strictement positif, et il en est de même de $\frac wz=\frac{w\overline z}{|z|^2}$.

**Étape 2 — Traduire en proportionnalité.**
Il existe donc $\lambda>0$ tel que $\frac wz=\lambda$, c'est-à-dire $w=\lambda z$. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $w=-\lambda z$ avec $\lambda>0$, correspond à des nombres de sens opposés : c'est le cas du minimum. La proposition C, imaginaire pur, donne un terme croisé nul. La proposition D est fausse : un réel négatif ne convient pas.

> **Conclusion.** La bonne réponse est la proposition B : « $w=\lambda z$ avec $\lambda>0$ ».`,
    r`**Étape 1 — Calculer les modules.**
Pour $z=1+i$, on a $|z|=\sqrt{1^2+1^2}=\sqrt2$. Pour $w=1-i$, on a $|w|=\sqrt{1^2+(-1)^2}=\sqrt2$. Donc $|z|+|w|=2\sqrt2$.

**Étape 2 — Calculer $|z+w|$.**
On a $z+w=(1+i)+(1-i)=2$, donc $|z+w|=|2|=2$.

**Étape 3 — Comparer.**
On a $2\neq 2\sqrt2$, donc $|z+w|\neq |z|+|w|$. On peut aussi calculer $z\overline w=(1+i)(1+i)=(1+i)^2=2i$, qui n'est pas réel : la condition d'égalité n'est pas remplie.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier la proposition A.**
L'inégalité triangulaire donne $||z|-|w||\le |z+w|\le |z|+|w|$. Avec $|z|=3$ et $|w|=7$, on obtient $4\le |z+w|\le 10$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Lorsque $z$ et $w$ ont la même direction et le même sens, on est dans le cas d'égalité : $|z+w|=|z|+|w|=3+7=10$. La proposition B est vraie. Lorsque $z$ et $w$ sont de sens opposés, $|z+w|=||w|-|z||=7-3=4$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $|z+w|\ge 4$ d'après l'inégalité triangulaire, la valeur $0$ est impossible : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $4\le |z+w|\le 10$ », la proposition B : « $|z+w|=10$ lorsque $z$ et $w$ ont la même direction et le même sens » et la proposition C : « $|z+w|=4$ lorsque $z$ et $w$ sont de sens opposés ».`,
    r`**Étape 1 — Reconnaître le cas d'égalité.**
On a $|z+w|=7$ et $|z|+|w|=5+2=7$. L'égalité triangulaire est donc atteinte : $z$ et $w$ ont la même direction et le même sens.

**Étape 2 — En déduire $|z-w|$.**
Lorsque $z$ et $w$ sont de même sens, on a $|z-w|=||z|-|w||=|5-2|=3$.

**Étape 3 — Vérifier.**
En prenant $z=5$ et $w=2$, on a $|z+w|=7$ et $|z-w|=|5-2|=3$. Le résultat est cohérent avec $w=\frac25 z$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le majorant.**
Pour tous nombres complexes $z$ et $w$, on a $|z+w|\le |z|+|w|=3+7=10$. Le maximum possible est donc $10$.

**Étape 2 — Identifier le cas d'égalité.**
L'égalité $|z+w|=|z|+|w|$ a lieu si et seulement si $z\overline w$ est un réel positif ou nul. Pour $z$ et $w$ non nuls, cela équivaut à $z=\lambda w$ avec $\lambda>0$ : les deux nombres ont la même direction et le même sens. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A, sens opposés, donne le minimum $|7-3|=4$. La proposition C, directions perpendiculaires, donne $|z+w|=\sqrt{3^2+7^2}=\sqrt{58}$, strictement inférieur à $10$. La proposition D correspond au minimum et non au maximum.

> **Conclusion.** La bonne réponse est la proposition B : « $z$ et $w$ ont la même direction et le même sens ».`,
    r`**Étape 1 — Calculer la somme.**
Pour $z=1+i\sqrt3$ et $w=2-2i\sqrt3$, on a $z+w=(1+2)+(1-2)i\sqrt3=3-i\sqrt3$.

**Étape 2 — Calculer le module.**
On obtient $|z+w|^2=3^2+(-\sqrt3)^2=9+3=12$, donc $|z+w|=\sqrt{12}=2\sqrt3$. La proposition D est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $6$, est la somme des modules $|z|+|w|=2+4=6$, qui n'est pas atteinte ici car $z\overline w$ n'est pas réel positif. La proposition B, $3$, et la proposition C, $2$, ne correspondent à aucun calcul correct.

> **Conclusion.** La bonne réponse est la proposition D : « $2\sqrt3$ ».`,
    r`**Étape 1 — Reconnaître des nombres proportionnels.**
On a $w=3-3i=\frac32(2-2i)=\frac32 z$. Comme $\frac32>0$, les nombres $z$ et $w$ ont la même direction et le même sens : ils sont dans le cas d'égalité.

**Étape 2 — Calculer les modules.**
On a $|z|=\sqrt{2^2+(-2)^2}=\sqrt8=2\sqrt2$ et $|w|=\sqrt{3^2+(-3)^2}=\sqrt{18}=3\sqrt2$, donc $|z|+|w|=5\sqrt2$. De plus, $z+w=5-5i$, donc $|z+w|=\sqrt{25+25}=\sqrt{50}=5\sqrt2$.

**Étape 3 — Comparer.**
Les deux valeurs sont égales à $5\sqrt2$. L'égalité annoncée est donc vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Puisque $|z+w|=|z|+|w|$ et que $z$ et $w$ sont non nuls, le cas d'égalité donne $z\overline w$ réel positif ou nul. Ce produit n'est pas nul car $z\neq 0$ et $w\neq 0$, donc il est strictement positif : la proposition A est vraie. La même condition équivaut à $w=\lambda z$ avec $\lambda>0$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Comme $w=\lambda z$ avec $\lambda>0$, on a $|w|=\lambda|z|$, donc $\lambda=\frac{|w|}{|z|}$. Alors $z-w=(1-\lambda)z$ et $|z-w|=|1-\lambda|\,|z|=\left||z|-|w|\right|$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a vu que $z\overline w$ est strictement positif, et non strictement négatif. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z\overline w$ est un réel strictement positif », la proposition B : « $w=\lambda z$ pour un certain réel $\lambda>0$ » et la proposition C : « $|z-w|=||z|-|w||$ ».`,
    r`**Étape 1 — Développer $|z+w|^2$.**
Pour tous nombres complexes $z$ et $w$, on a $|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)$. Ici $|z|=6$, $|w|=4$ et $|z+w|=10$.

**Étape 2 — Remplacer les valeurs connues.**
On obtient $10^2=6^2+4^2+2\operatorname{Re}(z\overline w)$, soit $100=36+16+2\operatorname{Re}(z\overline w)=52+2\operatorname{Re}(z\overline w)$.

**Étape 3 — Isoler la quantité cherchée.**
Ainsi $2\operatorname{Re}(z\overline w)=100-52=48$. On peut vérifier que $|z|+|w|=10=|z+w|$ : le cas d'égalité est bien réalisé, et $z\overline w$ est un réel positif égal à $|z|\,|w|=24$, dont le double vaut $48$.

> **Conclusion.** La valeur cherchée est $\boxed{48}$.`,
  ],
  "exp-complexes-algebrique-p4-s6": [
    r`**Étape 1 — Calculer $z+w$.**
Pour $z=1$ et $w=-1$, on a $z+w=1+(-1)=0$.

**Étape 2 — Calculer le module.**
Le module de $0$ vaut $|z+w|=|0|=0$. La proposition A est donc correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition C, $\sqrt2$, ne correspond à aucun calcul. La proposition D, $2$, est la valeur de $|z|+|w|=|1|+|-1|=1+1=2$, qui n'est pas le module de la somme $z+w=0$. On a ici $|z+w|=0\neq 2$ : c'est un contre-exemple à l'égalité triangulaire.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=i$, on a $z^2=i^2=-1$, par définition de l'unité imaginaire.

**Étape 2 — Calculer le module.**
On obtient $|z^2|=|-1|=1$, car le module d'un réel est sa valeur absolue.

**Étape 3 — Comparer avec $z^2$.**
On a $z^2=-1$ qui est négatif, alors que $|z^2|=1$ est positif. Ainsi $|z^2|\neq z^2$ : l'égalité $|z^2|=z^2$ ne vaut que pour les nombres dont le carré est réel positif.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la somme.**
Pour $z=1$ et $w=-1$, on a $z+w=1+(-1)=0$, donc $|z+w|=|0|=0$.

**Étape 2 — Calculer la somme des modules.**
On a $|z|=|1|=1$ et $|w|=|-1|=1$, donc $|z|+|w|=1+1=2$.

**Étape 3 — Comparer.**
On a $0\neq 2$, donc $|z+w|\neq |z|+|w|$. L'égalité triangulaire est prise en défaut : le couple $(1\,;\,-1)$ est un contre-exemple, car les deux nombres sont de sens opposés.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Tester le couple A.**
Pour $z=1$ et $w=-1$, on a $|z+w|=|0|=0$ et $|z|+|w|=1+1=2$. Comme $0\neq 2$, ce couple contredit l'égalité.

**Étape 2 — Tester les couples B et C.**
Pour $z=i$ et $w=-i$, on a $z+w=0$, donc $|z+w|=0$, tandis que $|z|+|w|=1+1=2$ : le couple B contredit l'égalité. Pour $z=2$ et $w=-2$, on a $z+w=0$, donc $|z+w|=0$, tandis que $|z|+|w|=2+2=4$ : le couple C contredit aussi l'égalité.

**Étape 3 — Tester le couple D.**
Pour $z=2$ et $w=3$, on a $z+w=5$, donc $|z+w|=5$, et $|z|+|w|=2+3=5$. L'égalité est vérifiée : ce couple n'est pas un contre-exemple.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z=1$ et $w=-1$ », la proposition B : « $z=i$ et $w=-i$ » et la proposition C : « $z=2$ et $w=-2$ ».`,
    r`**Étape 1 — Développer le carré.**
Pour $z=2i$, on a $z^2=(2i)^2=2^2\times i^2=4\times(-1)=-4$.

**Étape 2 — Comparer avec le module.**
On obtient $z^2=-4$, qui est un réel strictement négatif. Son module vaut $|z^2|=|-4|=4$, tandis que $z^2=-4$.

**Étape 3 — Conclure.**
On a donc $|z^2|=4\neq -4=z^2$. Le nombre $z=2i$ fournit un contre-exemple à l'égalité $|z^2|=z^2$, qui n'est vraie que si $z^2$ est un réel positif ou nul.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Appliquer la définition de $i$.**
L'unité imaginaire $i$ vérifie $i^2=-1$. Pour $z=i$, on a donc $z^2=-1$. La proposition B est correcte.

**Étape 2 — Écarter la proposition A.**
La proposition A donne $1$. C'est la valeur de $|z|^2=|i|^2=1$, et non celle de $z^2$.

**Étape 3 — Écarter les propositions C et D.**
La proposition C donne $i$, qui n'est pas le carré de $i$. La proposition D affirme que $i^2=1$, ce qui est faux : le carré d'un imaginaire pur est réel, mais négatif lorsque cet imaginaire pur n'est pas nul.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=2+i$, on a $a=2$ et $b=1$.

**Étape 2 — Appliquer la formule du carré du module.**
On sait que $|z|^2=a^2+b^2$. Donc $|z|^2=2^2+1^2=4+1=5$. On peut aussi écrire $|z|^2=z\overline z=(2+i)(2-i)=4-i^2=4+1=5$.

**Étape 3 — Conclure.**
Le carré du module vaut $5$. Le module lui-même vaut $|z|=\sqrt5$, qui n'est pas un nombre décimal exact.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=1+i$, on a $z^2=(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Calculer $|z^2|$.**
On obtient $|z^2|=|2i|=\sqrt{0^2+2^2}=2$.

**Étape 3 — Calculer $|z|^2$ et comparer.**
On a $|z|^2=1^2+1^2=2$, donc $|z^2|=2=|z|^2$. L'égalité est vraie, conformément à la formule $|z^n|=|z|^n$ pour $n=2$. En revanche, $z^2=2i$ n'est pas réel : l'égalité $|z^2|=z^2$ serait fausse ici.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour $z=i$ et $w=1$, on a $z+w=1+i$, donc $|z+w|=\sqrt{1^2+1^2}=\sqrt2$ : la proposition A est vraie. De plus, $z^2=i^2=-1$ : la proposition B est vraie. Enfin, $|z^2|=|-1|=1$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
On a $|z+w|=\sqrt2$, tandis que $|z|+|w|=|i|+|1|=1+1=2$. Comme $\sqrt2\approx 1{,}41\neq 2$, l'égalité $|z+w|=|z|+|w|$ est fausse.

**Étape 3 — Conclure.**
Les trois premières affirmations sont vraies ; la dernière est un contre-exemple à l'égalité triangulaire.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z+w|=\sqrt2$ », la proposition B : « $z^2=-1$ » et la proposition C : « $|z^2|=1$ ».`,
    r`**Étape 1 — Calculer la somme.**
Pour $z=1+i$ et $w=1-i$, on a $z+w=(1+1)+(1-1)i=2$.

**Étape 2 — Calculer le module.**
Le nombre $z+w=2$ est un réel positif, donc $|z+w|=2$.

**Étape 3 — Vérifier l'inégalité triangulaire.**
On a $|z|=\sqrt2$ et $|w|=\sqrt2$, donc $|z|+|w|=2\sqrt2\approx 2{,}83$. L'inégalité $|z+w|\le |z|+|w|$ donne bien $2\le 2\sqrt2$, mais il n'y a pas égalité : les nombres $z$ et $w$ ne sont pas de même direction.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=3+4i$, on a $|z|^2=3^2+4^2=9+16=25$, donc $|z|=5$.

**Étape 2 — Appliquer la formule des puissances.**
Pour tout entier naturel $n$, on a $|z^n|=|z|^n$. Ici $n=2$, donc $|z^2|=|z|^2=5^2=25$.

**Étape 3 — Vérifier par le calcul direct.**
On a $z^2=(3+4i)^2=9+24i-16=-7+24i$, donc $|z^2|=\sqrt{(-7)^2+24^2}=\sqrt{49+576}=\sqrt{625}=25$. Les deux calculs concordent.

> **Conclusion.** La valeur cherchée est $\boxed{25}$.`,
    r`**Étape 1 — Appliquer la définition du module.**
Pour $z=1+i$, on a $a=1$ et $b=1$. Donc $|z|=\sqrt{a^2+b^2}=\sqrt{1^2+1^2}=\sqrt2$. La proposition C est correcte.

**Étape 2 — Écarter les autres propositions.**
La proposition A, $1$, ne correspond à aucun calcul correct. La proposition B, $1+i$, est le nombre $z$ lui-même : un module est un nombre réel positif, il ne peut pas avoir de partie imaginaire non nulle. La proposition D, $2$, est la valeur de $|z|^2$ et non celle de $|z|$.

**Étape 3 — Conclure.**
On a bien $|1+i|=\sqrt2$, qui est un réel positif d'environ $1{,}41$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt2$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=1+i$, on a $|z|=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Comparer avec $1+i$.**
Le nombre $1+i$ n'est pas un réel : sa partie imaginaire vaut $1\neq 0$. Le nombre $|z|=\sqrt2$ est au contraire un réel positif, sans partie imaginaire.

**Étape 3 — Conclure.**
On a $|z|=\sqrt2\approx 1{,}41$, tandis que $1+i$ est un nombre complexe de module $\sqrt2$. L'écriture $|z|=1+i$ n'a donc pas de sens : un module ne peut pas être égal à un nombre non réel.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $z=1+i$, on a $|1+i|=\sqrt{1^2+1^2}=\sqrt2$. Or $1+i$ n'est pas réel, alors que $\sqrt2$ est réel : l'égalité $|1+i|=1+i$ est donc fausse.

**Étape 2 — Vérifier les propositions B et C.**
Pour $z=i$, on a $|i^2|=|-1|=1$ tandis que $i^2=-1$. Donc $|i^2|\neq i^2$ : la proposition B est fausse. Enfin, $|1+(-1)|=|0|=0$ tandis que $|1|+|-1|=1+1=2$, donc la proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
On a $|i|=\sqrt{0^2+1^2}=1$, donc la proposition D est vraie et ne figure pas parmi les égalités fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|1+i|=1+i$ », la proposition B : « $|i^2|=i^2$ » et la proposition C : « $|1+(-1)|=|1|+|-1|$ ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=3+i$, on a $a=3$ et $b=1$.

**Étape 2 — Appliquer la formule du carré du module.**
On a $|z|^2=a^2+b^2=3^2+1^2=9+1=10$. On peut aussi écrire $z\overline z=(3+i)(3-i)=9-i^2=9+1=10$.

**Étape 3 — Conclure.**
Le carré du module vaut $10$, et le module lui-même vaut $|z|=\sqrt{10}$. Ce n'est pas un nombre décimal exact, mais son carré est un entier.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Calculer la somme.**
Pour $z=1+i$ et $w=1-i$, on a $z+w=(1+1)+(1-1)i=2$.

**Étape 2 — Calculer le module et choisir.**
Le nombre $z+w=2$ est réel positif, donc $|z+w|=2$. La proposition D est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $2\sqrt2$, est la valeur de $|z|+|w|=\sqrt2+\sqrt2$ : elle majore $|z+w|$ mais n'est pas égale. La proposition B, $0$, serait le module si $z+w=0$, ce qui est faux. La proposition C, $4$, est le carré de la valeur cherchée.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Calculer $i^2$.**
Par définition de l'unité imaginaire, $i^2=-1$.

**Étape 2 — Calculer $|i^2|$ et comparer.**
On a $|i^2|=|-1|=1$. Or $i^2=-1$, et $1\neq -1$. L'égalité $|z^2|=z^2$ est donc fausse pour $z=i$ : la proposition A est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse, comme le montre précisément ce calcul. La proposition C est fausse : $i^2$ est bien réel, mais égal à $-1$, qui est négatif, alors que $|i^2|=1$ est positif. La proposition D est fausse : le module est défini pour tout nombre complexe.

> **Conclusion.** La bonne réponse est la proposition A : « fausse, car $|i^2|=1$ tandis que $i^2=-1$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=2i$, on a $z^2=(2i)^2=4i^2=4\times(-1)=-4$.

**Étape 2 — Calculer le module.**
On obtient $|z^2|=|-4|=4$.

**Étape 3 — Comparer.**
On a $|z^2|=4$ et $z^2=-4$, donc $|z^2|\neq z^2$. L'égalité annoncée est fausse : elle n'est vraie que lorsque $z^2$ est un réel positif ou nul, ce qui exclut les carrés réels strictement négatifs comme ici. Le nombre $z=2i$ fournit donc un contre-exemple à l'égalité $|z^2|=z^2$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $z=i$, on a $z^2=i^2=-1$ : la proposition A est vraie. On a alors $|z^2|=|-1|=1$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Le module de $z=i$ vaut $|z|=\sqrt{0^2+1^2}=1$, donc $|z|^2=1^2=1$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D affirme $z^2=|z|^2$, c'est-à-dire $-1=1$, ce qui est faux. On a bien $|z^2|=|z|^2=1$, mais $z^2=-1$ : le module et le nombre lui-même ne doivent pas être confondus.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z^2=-1$ », la proposition B : « $|z^2|=1$ » et la proposition C : « $|z|^2=1$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=1+i$, on a $|z|=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Appliquer la formule des puissances.**
Pour tout entier naturel $n$, on a $|z^n|=|z|^n$. Ici $n=4$, donc $|z^4|=|z|^4=(\sqrt2)^4=2^2=4$.

**Étape 3 — Vérifier par le calcul direct.**
On a $z^2=(1+i)^2=2i$, puis $z^4=(2i)^2=4i^2=-4$. Le module de $-4$ vaut $|-4|=4$, ce qui confirme le résultat. On remarque là encore que $z^4=-4$ est négatif tandis que $|z^4|=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "exp-complexes-algebrique-p5-s0": [
    r`**Étape 1 — Isoler le terme en $z$.**
  On part de $az+b=0$ avec $a\neq0$. En retranchant $b$ aux deux membres, on obtient $az=-b$.

  **Étape 2 — Diviser par $a$.**
  Comme $a\neq0$, le nombre complexe $a$ possède un inverse $a^{-1}$. En multipliant les deux membres par $a^{-1}$,
  $$z=-\frac{b}{a}.$$
  Cette solution est unique car chaque opération effectuée est une équivalence.

  **Étape 3 — Choisir la proposition.**
  La proposition B est correcte. La proposition A omet le signe moins, la proposition C multiplie au lieu de diviser et la proposition D inverse le rôle de $a$ et de $b$.

  > **Conclusion.** La bonne réponse est la proposition B : « $z=-\frac{b}{a}$ ».`,
    r`**Étape 1 — Isoler $z$.**
  L'équation $5z+10i=0$ donne $5z=-10i$.

  **Étape 2 — Diviser par le coefficient.**
  En divisant par $5$,
  $$z=\frac{-10i}{5}=-2i.$$
  La solution est donc $z=-2i$.

  **Étape 3 — Lire la partie imaginaire.**
  Dans l'écriture $z=a+ib$ avec $a,b$ réels, on a ici $a=0$ et $b=-2$. La partie imaginaire de la solution est donc $-2$. On peut vérifier que $5(-2i)+10i=-10i+10i=0$, ce qui confirme la solution trouvée.

  > **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Identifier le coefficient de $z$.**
  L'équation $(1+i)z=0$ est de la forme $az=0$ avec $a=1+i$. Or $1+i\neq0$, puisque sa partie réelle vaut $1$.

  **Étape 2 — Résoudre.**
  Comme $a\neq0$, on peut multiplier les deux membres par l'inverse de $1+i$. On obtient $z=0/(1+i)=0$.

  **Étape 3 — Vérifier et conclure.**
  En remplaçant, $(1+i)\times0=0$. La solution $z=0$ est bien unique. L'affirmation est vraie.

  > **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Isoler $z$.**
  L'équation $iz+3=0$ équivaut à $iz=-3$.

  **Étape 2 — Diviser par $i$.**
  Comme $i\neq0$ et que $1/i=-i$, on obtient
  $$z=\frac{-3}{i}=-3\times(-i)=3i.$$
  La solution est donc $z=3i$.

  **Étape 3 — Lire la partie imaginaire.**
  Le nombre $3i$ s'écrit $0+3i$, donc sa partie imaginaire vaut $3$. On vérifie que $i(3i)+3=3i^2+3=-3+3=0$.

  > **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Étudier chaque équation.**
  Pour A, $2z+2=0$ donne $z=-1$ : A est vraie. Pour B, $(1+i)z+(1+i)=0$ donne $(1+i)z=-(1+i)$, donc $z=-1$ car $1+i\neq0$ : B est vraie.

  **Étape 2 — Poursuivre avec C et D.**
  Pour C, $iz-i=0$ donne $iz=i$, donc $z=1$ : C est fausse. Pour D, $(2-i)z+(2-i)=0$ donne $(2-i)z=-(2-i)$, donc $z=-1$ car $2-i\neq0$ : D est vraie.

  **Étape 3 — Conclure.**
  Les équations ayant pour solution $z=-1$ sont A, B et D.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $2z+2=0$ », la proposition B : « $(1+i)z+(1+i)=0$ » et la proposition D : « $(2-i)z+(2-i)=0$ ».`,
    r`**Étape 1 — Isoler $z$.**
  L'équation $(1+i)z=2$ donne
  $$z=\frac{2}{1+i}.$$

  **Étape 2 — Multiplier par le conjugué.**
  On multiplie numérateur et dénominateur par $1-i$ :
  $$z=\frac{2(1-i)}{(1+i)(1-i)}=\frac{2(1-i)}{1^2+1^2}=\frac{2(1-i)}{2}=1-i.$$

  **Étape 3 — Choisir la proposition.**
  La solution est $1-i$, ce qui correspond à la proposition C. La proposition A est l'inverse imaginaire du résultat, la proposition B a un signe faux sur la partie réelle et la proposition D oublie la division par $2$.

  > **Conclusion.** La bonne réponse est la proposition C : « $1-i$ ».`,
    r`**Étape 1 — Isoler $z$.**
  L'équation $(2-i)z=5$ donne
  $$z=\frac{5}{2-i}.$$

  **Étape 2 — Rendre le dénominateur réel.**
  On multiplie par $2+i$ :
  $$z=\frac{5(2+i)}{(2-i)(2+i)}=\frac{5(2+i)}{4+1}=\frac{5(2+i)}{5}=2+i.$$

  **Étape 3 — Lire la partie imaginaire.**
  La solution s'écrit $z=2+1i$, donc sa partie imaginaire vaut $1$. On vérifie que $(2-i)(2+i)=5$.

  > **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Isoler $z$.**
  L'équation $(3-2i)z+(3-2i)=0$ donne
  $$(3-2i)z=-(3-2i).$$

  **Étape 2 — Diviser par le coefficient.**
  Comme $3-2i\neq0$, on divise les deux membres par $3-2i$ et on obtient $z=-1$.

  **Étape 3 — Vérifier.**
  En remplaçant $z$ par $-1$, $(3-2i)(-1)+(3-2i)=-(3-2i)+(3-2i)=0$. La solution est bien unique et vaut $-1$. L'affirmation est vraie.

  > **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Isoler $z$.**
  L'équation $(1+2i)z=3+4i$ donne
  $$z=\frac{3+4i}{1+2i}.$$

  **Étape 2 — Multiplier par le conjugué du dénominateur.**
  On multiplie par $1-2i$ :
  $$z=\frac{(3+4i)(1-2i)}{(1+2i)(1-2i)}.$$
  Le dénominateur vaut $1^2+2^2=5$. Le numérateur vaut
  $$3-6i+4i-8i^2=3-2i+8=11-2i.$$
  Ainsi
  $$z=\frac{11-2i}{5}=\frac{11}{5}-\frac25 i.$$

  **Étape 3 — Lire la partie réelle.**
  La partie réelle de la solution est $\frac{11}{5}=2{,}2$.

  > **Conclusion.** La valeur cherchée est $\boxed{2{,}2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
  On résout $(2+i)z=3$ : $z=\frac{3}{2+i}=\frac{3(2-i)}{5}=\frac65-\frac35 i$. La proposition A est vraie.

  **Étape 2 — Vérifier les propositions B et C.**
  Pour $(1-i)z=1+i$, on a $z=\frac{1+i}{1-i}=\frac{(1+i)^2}{2}=\frac{2i}{2}=i$. La proposition B est vraie. Pour $iz=2i$, on a $z=2$ car $i\neq0$. La proposition C est vraie.

  **Étape 3 — Réfuter la proposition D.**
  Pour $(1+i)z=1+i$, on divise par $1+i\neq0$ et on obtient $z=1$, et non $1+i$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $(2+i)z=3$, $z=\frac65-\frac35 i$. », la proposition B : « Pour $(1-i)z=1+i$, $z=i$. » et la proposition C : « Pour $iz=2i$, $z=2$. ».`,
    r`**Étape 1 — Regrouper les termes en $z$.**
  L'équation $(2+3i)z-(1+i)=(1+2i)z+i$ donne
  $$(2+3i)z-(1+2i)z=i+(1+i).$$
  Le coefficient de $z$ vaut $(2+3i)-(1+2i)=1+i$, et le second membre vaut $1+2i$. Donc
  $$(1+i)z=1+2i.$$

  **Étape 2 — Diviser par $1+i$.**
  On multiplie par $1-i$ :
  $$z=\frac{(1+2i)(1-i)}{(1+i)(1-i)}=\frac{1-i+2i-2i^2}{2}=\frac{3+i}{2}.$$

  **Étape 3 — Choisir la proposition.**
  La solution est $\frac{3+i}{2}$, ce qui correspond à la proposition A. La proposition B échange les parties, la proposition C a un signe faux et la proposition D oublie une partie du calcul.

  > **Conclusion.** La bonne réponse est la proposition A : « $\frac{3+i}{2}$ ».`,
    r`**Étape 1 — Regrouper les termes en $z$.**
  L'équation $(1+i)z+(2-i)=(3+2i)z$ donne
  $$(1+i)z-(3+2i)z=-(2-i),$$
  soit
  $$(-2-i)z=-2+i.$$

  **Étape 2 — Diviser par $-2-i$.**
  On obtient
  $$z=\frac{-2+i}{-2-i}=\frac{2-i}{2+i}.$$
  En multipliant par $2-i$,
  $$z=\frac{(2-i)^2}{(2+i)(2-i)}=\frac{4-4i+i^2}{5}=\frac{3-4i}{5}=\frac35-\frac45 i.$$

  **Étape 3 — Lire la partie réelle.**
  La partie réelle de la solution est $\frac35=0{,}6$. On vérifie que les deux membres de l'équation initiale coïncident pour cette valeur.

  > **Conclusion.** La valeur cherchée est $\boxed{0{,}6}$.`,
    r`**Étape 1 — Isoler $z$.**
  L'équation $(2-i)z+1=0$ donne
  $$(2-i)z=-1,\qquad z=\frac{-1}{2-i}.$$

  **Étape 2 — Calculer le quotient.**
  On multiplie par $2+i$ :
  $$z=\frac{-(2+i)}{(2-i)(2+i)}=\frac{-2-i}{4+1}=-\frac25-\frac15 i.$$

  **Étape 3 — Conclure.**
  La solution est bien $-\frac25-\frac15 i$. En remplaçant dans l'équation, on obtient $(2-i)\left(-\frac25-\frac15 i\right)+1=-1+1=0$. L'affirmation proposée est donc vraie.

  > **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Isoler $z$.**
  L'équation $(3+4i)z=5i$ donne
  $$z=\frac{5i}{3+4i}.$$

  **Étape 2 — Multiplier par le conjugué.**
  On multiplie par $3-4i$ :
  $$z=\frac{5i(3-4i)}{(3+4i)(3-4i)}=\frac{15i-20i^2}{9+16}=\frac{20+15i}{25}.$$
  Ainsi
  $$z=\frac{20}{25}+\frac{15}{25}i=\frac45+\frac35 i.$$

  **Étape 3 — Lire la partie réelle.**
  La partie réelle de la solution est $\frac45=0{,}8$. On contrôle que $(3+4i)(4+3i)/5=5i$.

  > **Conclusion.** La valeur cherchée est $\boxed{0{,}8}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
  Pour A, $(1+i)z=0$ donne $z=0$ car $1+i\neq0$ : A est vraie. Pour B, $0z=3$ donne $0=3$, impossible : il n'y a aucune solution, B est vraie.

  **Étape 2 — Vérifier la proposition C.**
  L'équation $0z=0$ donne $0=0$, vraie pour tout $z\in\mathbb{C}$ : tout nombre complexe est solution, donc il y en a une infinité. C est vraie.

  **Étape 3 — Réfuter la proposition D.**
  Pour $(2-i)z+1=0$, on a $z=-\frac{1}{2-i}=-\frac{2+i}{5}=-\frac25-\frac15 i$, et non $\frac25+\frac15 i$. D est fausse. Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $(1+i)z=0$ admet pour unique solution $z=0$. », la proposition B : « $0z=3$ n'admet aucune solution. » et la proposition C : « $0z=0$ admet une infinité de solutions. ».`,
    r`**Étape 1 — Regrouper les termes en $z$.**
  L'équation $(2+i)z+(3-4i)=(1-i)z+(1+2i)$ donne
  $$\big((2+i)-(1-i)\big)z=(1+2i)-(3-4i).$$
  Le coefficient vaut $(2+i)-(1-i)=1+2i$ et le second membre vaut $-2+6i$. Donc
  $$(1+2i)z=-2+6i.$$

  **Étape 2 — Diviser par $1+2i$.**
  On multiplie par $1-2i$ :
  $$z=\frac{(-2+6i)(1-2i)}{(1+2i)(1-2i)}=\frac{-2+4i+6i-12i^2}{5}.$$
  Comme $i^2=-1$, le numérateur vaut $-2+10i+12=10+10i$, donc
  $$z=\frac{10+10i}{5}=2+2i.$$

  **Étape 3 — Choisir la proposition.**
  La solution est $2+2i$, ce qui correspond à la proposition D. Les propositions A et B ont un signe faux sur une partie, et la proposition C oublie le facteur $2$.

  > **Conclusion.** La bonne réponse est la proposition D : « $2+2i$ ».`,
    r`**Étape 1 — Remplacer $z$ par $1-i$.**
  Le nombre $z=1-i$ est solution de $(1+im)z=2$ si et seulement si
  $$(1+im)(1-i)=2.$$

  **Étape 2 — Développer le produit.**
  On a
  $$(1+im)(1-i)=1-i+im-im\,i=1-i+im+m,$$
  car $-im\,i=-i^2m=m$. En regroupant les parties réelle et imaginaire,
  $$(1+im)(1-i)=(1+m)+i(m-1).$$

  **Étape 3 — Identifier partie réelle et partie imaginaire.**
  Pour que ce nombre soit égal au réel $2=2+0i$, il faut et il suffit que
  $$1+m=2\qquad\text{et}\qquad m-1=0.$$
  Les deux équations donnent $m=1$. Ainsi $m=1$ est l'unique valeur convenable.

  > **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Résoudre l'équation générale.**
  Soient $a$ et $b$ deux nombres complexes non nuls. Comme $a\neq0$, l'équation $az+b=0$ admet l'unique solution
  $$z=-\frac{b}{a}.$$

  **Étape 2 — Étudier la nullité de la solution.**
  Le quotient $\frac{b}{a}$ est nul si et seulement si $b=0$. Or $b\neq0$ par hypothèse, donc $\frac{b}{a}\neq0$, et en particulier $-\frac{b}{a}\neq0$.

  **Étape 3 — Conclure.**
  L'unique solution existe et elle est non nulle. L'affirmation est vraie.

  > **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Résoudre l'équation.**
  On a $(2-i)z+(1+i)=0$, donc
  $$z=-\frac{1+i}{2-i}=-\frac{(1+i)(2+i)}{(2-i)(2+i)}.$$
  Le numérateur vaut $(1+i)(2+i)=2+i+2i+i^2=1+3i$ et le dénominateur vaut $5$. Ainsi
  $$z=-\frac{1+3i}{5}=-\frac15-\frac35 i.$$
  La proposition A est vraie et sa partie réelle vaut $-\frac15$, donc la proposition C est vraie.

  **Étape 2 — Vérifier la proposition B.**
  En multipliant l'équation initiale par $5$, on obtient $5(2-i)z+5(1+i)=0$, soit $(10-5i)z+5+5i=0$. Pour obtenir $5z+1+3i=0$, on peut aussi partir de $z=-\frac15-\frac35 i$ et multiplier par $5$ : $5z=-1-3i$, soit $5z+1+3i=0$. Cette équation a la même solution, donc elle est équivalente. La proposition B est vraie.

  **Étape 3 — Réfuter la proposition D.**
  La partie imaginaire de $z$ vaut $-\frac35$, et non $\frac35$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « La solution est $z=-\frac15-\frac35 i$. », la proposition B : « L'équation équivaut à $5z+1+3i=0$. » et la proposition C : « La partie réelle de la solution est $-\frac15$. ».`,
    r`**Étape 1 — Isoler $z$.**
  L'équation $(1+2i)z+3-i=0$ donne
  $$(1+2i)z=-3+i,\qquad z=\frac{-3+i}{1+2i}.$$

  **Étape 2 — Calculer la solution.**
  On multiplie par $1-2i$ :
  $$z=\frac{(-3+i)(1-2i)}{(1+2i)(1-2i)}=\frac{-3+6i+i-2i^2}{5}.$$
  Comme $i^2=-1$, le numérateur vaut $-3+7i+2=-1+7i$. Donc
  $$z=-\frac15+\frac75 i.$$

  **Étape 3 — Calculer le module au carré.**
  Pour $z=a+ib$, on a $\lvert z\rvert^2=a^2+b^2$. Ici
  $$\lvert z\rvert^2=\left(-\frac15\right)^2+\left(\frac75\right)^2=\frac{1}{25}+\frac{49}{25}=\frac{50}{25}=2.$$

  > **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "exp-complexes-algebrique-p5-s1": [
    r`**Étape 1 — Écrire la forme algébrique.**
On a $z=x+iy$ avec $x$ et $y$ réels. Le conjugué s'obtient en changeant le signe de la partie imaginaire.

**Étape 2 — Appliquer la définition.**
Ainsi
$$\overline{z}=\overline{x+iy}=x-iy.$$
La partie réelle $x$ reste inchangée et le terme $iy$ devient $-iy$.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A change le signe de la partie réelle, la proposition C change les deux signes et la proposition D échange les rôles de $x$ et $y$.

> **Conclusion.** La bonne réponse est la proposition B : « $x-iy$ ».`,
    r`**Étape 1 — Développer la somme.**
Avec $z=x+iy$ et $\overline{z}=x-iy$, on a
$$z+\overline{z}=(x+iy)+(x-iy)=2x.$$

**Étape 2 — Résoudre l'équation réelle.**
L'égalité $z+\overline{z}=6$ équivaut donc à $2x=6$, d'où
$$x=3.$$
La partie imaginaire $y$ reste arbitraire : les nombres $3+iy$ conviennent tous.

**Étape 3 — Conclure.**
La quantité demandée est la partie réelle $x$, qui vaut $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $z=x+iy$ avec $x,y$ réels, on a $\overline{z}=x-iy$, donc
$$z-\overline{z}=(x+iy)-(x-iy)=x+iy-x+iy=2iy.$$

**Étape 2 — Reconnaître un imaginaire pur.**
Le nombre $2iy$ s'écrit $0+2iy$ avec $2y$ réel : sa partie réelle est nulle. C'est donc un imaginaire pur (éventuellement nul si $y=0$).

**Étape 3 — Conclure.**
La propriété est vraie pour tout nombre complexe $z$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Développer la différence.**
Comme en cours, pour $z=x+iy$,
$$z-\overline{z}=(x+iy)-(x-iy)=2iy.$$

**Étape 2 — Comparer avec le second membre.**
L'équation $z-\overline{z}=4i$ devient
$$2iy=4i.$$
En identifiant les parties imaginaires, on obtient $2y=4$.

**Étape 3 — Résoudre.**
Ainsi $y=2$. La partie réelle $x$ est quelconque, mais la question demande seulement $y$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $2z$ et $i\overline{z}$.**
Avec $z=x+iy$ et $\overline{z}=x-iy$,
$$2z=2x+2iy,$$
et
$$i\overline{z}=i(x-iy)=ix-i^2y=y+ix.$$

**Étape 2 — Séparer les parties.**
Donc
$$2z-i\overline{z}=(2x+2iy)-(y+ix)=(2x-y)+i(2y-x).$$
L'équation $2z-i\overline{z}=3+3i$ équivaut, par unicité de la forme algébrique, au système
$$2x-y=3\qquad\text{et}\qquad -x+2y=3.$$
Les propositions A et B sont vraies. En résolvant, $y=2x-3$, puis $-x+4x-6=3$, donc $x=3$ et $y=3$ : on a bien $x=y$, la proposition C est vraie, et $x=-y$ est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x-y=3$ », la proposition B : « $-x+2y=3$ » et la proposition C : « $x=y$ ».`,
    r`**Étape 1 — Développer le premier membre.**
Pour $z=x+iy$,
$$z+i\overline{z}=x+iy+i(x-iy)=x+iy+ix+y=(x+y)+i(x+y).$$

**Étape 2 — Écrire l'équation.**
L'équation $z+i\overline{z}=2+2i$ devient
$$(x+y)+i(x+y)=2+2i.$$
Les parties réelle et imaginaire donnent la même condition $x+y=2$. Il n'y a donc qu'une seule équation réelle pour deux inconnues $x$ et $y$.

**Étape 3 — Conclure sur le nombre de solutions.**
Pour chaque réel $x$, on pose $y=2-x$ et $z=x+i(2-x)$ : il y a une infinité de solutions. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « une infinité ».`,
    r`**Étape 1 — Développer l'équation.**
Avec $z=x+iy$ et $\overline{z}=x-iy$,
$$z+2\overline{z}=(x+iy)+2(x-iy)=3x-iy.$$
L'équation $z+2\overline{z}=3-2i$ devient donc
$$3x-iy=3-2i.$$

**Étape 2 — Identifier parties réelle et imaginaire.**
On obtient $3x=3$ et $-y=-2$, donc
$$x=1\qquad\text{et}\qquad y=2.$$
La solution est $z=1+2i$.

**Étape 3 — Lire la partie réelle.**
La partie réelle de la solution vaut $1$. On vérifie que $(1+2i)+2(1-2i)=3-2i$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Développer le premier membre.**
Pour $z=x+iy$,
$$z-\overline{z}=(x+iy)-(x-iy)=2iy.$$

**Étape 2 — Résoudre l'équation.**
L'équation $z-\overline{z}=2i$ devient $2iy=2i$, donc $y=1$. La partie réelle $x$ n'apparaît pas : elle peut être n'importe quel réel.

**Étape 3 — Conclure.**
Les solutions sont tous les nombres $z=x+i$ avec $x\in\mathbb{R}$. Il y en a une infinité, et $z=i$ n'est que l'une d'entre elles. L'équation n'a donc pas une solution unique : l'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Développer le premier membre.**
Avec $z=x+iy$ et $\overline{z}=x-iy$,
$$z+3\overline{z}=(x+iy)+3(x-iy)=4x-2iy.$$
L'équation $z+3\overline{z}=8+6i$ équivaut à
$$4x-2iy=8+6i.$$

**Étape 2 — Résoudre le système.**
En identifiant, $4x=8$ donne $x=2$, et $-2y=6$ donne $y=-3$. La solution est donc $z=2-3i$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de la solution vaut $-3$. On peut vérifier que $(2-3i)+3(2+3i)=8+6i$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Développer $(1+i)z$ et $\overline{z}$.**
Avec $z=x+iy$,
$$(1+i)z=(x-y)+i(x+y),$$
puis
$$(1+i)z+\overline{z}=(x-y+x)+i(x+y-y)=2x-y+ix.$$

**Étape 2 — Écrire le système.**
L'équation $(1+i)z+\overline{z}=5+2i$ équivaut à
$$2x-y=5\qquad\text{et}\qquad x=2.$$
La proposition A est vraie. En reportant $x=2$, on obtient $4-y=5$, donc $y=-1$. La solution est $z=2-i$ : la proposition B est vraie et la partie imaginaire vaut $-1$, donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La solution est $2-i$, et non $2+i$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le système associé est $2x-y=5$ et $x=2$. », la proposition B : « La solution est $z=2-i$. » et la proposition C : « La partie imaginaire de la solution est $-1$. ».`,
    r`**Étape 1 — Développer le premier membre.**
Avec $z=x+iy$ et $\overline{z}=x-iy$,
$$2i\overline{z}=2i(x-iy)=2ix-2i^2y=2y+2ix.$$
Ainsi
$$z+2i\overline{z}=(x+iy)+(2y+2ix)=(x+2y)+i(y+2x).$$

**Étape 2 — Résoudre le système.**
L'équation $z+2i\overline{z}=5+4i$ donne
$$x+2y=5\qquad\text{et}\qquad 2x+y=4.$$
De la première, $x=5-2y$. En reportant, $2(5-2y)+y=4$, donc $10-3y=4$, d'où $y=2$ et $x=1$. La solution est $z=1+2i$.

**Étape 3 — Choisir la proposition.**
La solution $1+2i$ correspond à la proposition C. La proposition A échange les parties, la proposition B a un signe faux et la proposition D a une partie réelle fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $1+2i$ ».`,
    r`**Étape 1 — Développer le premier membre.**
Avec $z=x+iy$ et $\overline{z}=x-iy$,
$$3z-\overline{z}=3(x+iy)-(x-iy)=2x+4iy.$$
L'équation $3z-\overline{z}=4+8i$ devient donc
$$2x+4iy=4+8i.$$

**Étape 2 — Identifier les parties.**
On obtient $2x=4$, donc $x=2$, et $4y=8$, donc $y=2$. La solution est $z=2+2i$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de la solution vaut $2$. On vérifie que $3(2+2i)-(2-2i)=6+6i-2+2i=4+8i$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Développer les deux produits.**
Avec $z=x+iy$ et $\overline{z}=x-iy$,
$$(2+i)z=(2x-y)+i(x+2y),$$
et
$$(2-i)\overline{z}=(2x-y)-i(x+2y).$$

**Étape 2 — Additionner.**
Les parties imaginaires sont opposées et s'annulent :
$$(2+i)z+(2-i)\overline{z}=2(2x-y)=4x-2y.$$
Le premier membre est donc toujours un nombre réel. L'équation $4x-2y=4$ équivaut à $2x-y=2$, une seule équation réelle pour deux inconnues.

**Étape 3 — Conclure.**
Pour chaque réel $x$, on pose $y=2x-2$ et $z=x+i(2x-2)$ : chaque valeur de $x$ donne une solution. Il y a donc une infinité de solutions. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Développer le premier membre.**
Avec $z=x+iy$,
$$2z+i\overline{z}=2(x+iy)+i(x-iy)=2x+2iy+ix+y=(2x+y)+i(x+2y).$$
L'équation $2z+i\overline{z}=5+7i$ donne donc
$$2x+y=5\qquad\text{et}\qquad x+2y=7.$$

**Étape 2 — Résoudre le système.**
De la première, $y=5-2x$. En reportant dans la seconde, $x+2(5-2x)=7$, donc $10-3x=7$, d'où $x=1$ et $y=3$. La solution est $z=1+3i$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de la solution vaut $3$. On vérifie que $2(1+3i)+i(1-3i)=2+6i+i+3=5+7i$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer $(2-i)z$ et $i\overline{z}$.**
Avec $z=x+iy$,
$$(2-i)z=(2x+y)+i(2y-x),$$
et
$$i\overline{z}=i(x-iy)=y+ix.$$
En additionnant,
$$(2-i)z+i\overline{z}=(2x+2y)+i(2y).$$

**Étape 2 — Écrire et résoudre le système.**
L'équation $(2-i)z+i\overline{z}=4+2i$ équivaut à
$$2x+2y=4\qquad\text{et}\qquad 2y=2.$$
La seconde donne $y=1$, puis la première donne $x+y=2$, donc $x=1$. Les propositions A et B sont vraies et la solution est $z=1+i$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La solution est $1+i$, et non $2+i$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x+y=2$ », la proposition B : « $y=1$ » et la proposition C : « La solution est $z=1+i$. ».`,
    r`**Étape 1 — Développer les deux produits.**
Avec $z=x+iy$ et $\overline{z}=x-iy$,
$$(1+i)z=(x-y)+i(x+y),$$
et
$$(2-i)\overline{z}=(2x-y)-i(x+2y).$$
En additionnant,
$$(1+i)z+(2-i)\overline{z}=(3x-2y)+i(-y).$$

**Étape 2 — Résoudre le système.**
L'équation $(1+i)z+(2-i)\overline{z}=-1-2i$ donne
$$3x-2y=-1\qquad\text{et}\qquad -y=-2.$$
Donc $y=2$, puis $3x-4=-1$, d'où $3x=3$ et $x=1$. La solution est $z=1+2i$.

**Étape 3 — Choisir la proposition.**
La solution $1+2i$ correspond à la proposition A. La proposition B a une partie réelle fausse, la proposition C échange les parties et la proposition D a un signe faux.

> **Conclusion.** La bonne réponse est la proposition A : « $1+2i$ ».`,
    r`**Étape 1 — Remplacer $z$ par $1+i$.**
On a $z=1+i$ et $\overline{z}=1-i$. L'équation $(1+im)z+\overline{z}=1+i$ devient
$$(1+im)(1+i)+(1-i)=1+i.$$

**Étape 2 — Développer.**
On calcule
$$(1+im)(1+i)=1+i+im+im\,i=1+i+im-m=(1-m)+i(1+m),$$
car $im\,i=m\,i^2=-m$. En ajoutant $1-i$, on obtient
$$(1-m+1)+i(1+m-1)=(2-m)+im.$$

**Étape 3 — Identifier.**
L'égalité $(2-m)+im=1+i$ donne $2-m=1$ et $m=1$. Les deux conditions donnent bien $m=1$. Ainsi $z=1+i$ est solution lorsque $m=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Développer le premier membre.**
Avec $z=x+iy$,
$$(1+i)z=(x-y)+i(x+y),$$
et
$$(1-i)\overline{z}=(1-i)(x-iy)=(x-y)-i(x+y).$$
Les parties imaginaires sont opposées, donc
$$(1+i)z+(1-i)\overline{z}=2(x-y).$$

**Étape 2 — Comparer au second membre.**
Le premier membre $2(x-y)$ est un nombre réel, tandis que le second membre $2i$ est un imaginaire pur non réel. L'égalité $2(x-y)=2i$ est impossible, car un nombre réel ne peut égaler $2i$.

**Étape 3 — Conclure.**
L'équation n'admet donc aucune solution dans $\mathbb{C}$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Développer le premier membre.**
Avec $z=x+iy$,
$$2z=2x+2iy,$$
et
$$(1+i)\overline{z}=(1+i)(x-iy)=x-iy+ix+y=(x+y)+i(x-y).$$
Donc
$$2z+(1+i)\overline{z}=(3x+y)+i(x+y).$$

**Étape 2 — Écrire le système et résoudre.**
L'équation $2z+(1+i)\overline{z}=5+3i$ donne
$$3x+y=5\qquad\text{et}\qquad x+y=3.$$
La proposition A est vraie. En soustrayant, $2x=2$, donc $x=1$, puis $y=2$. La solution est $z=1+2i$ : la proposition B est vraie et la partie imaginaire vaut $2$, donc la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La partie réelle vaut $1$, et non $2$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le système obtenu est $3x+y=5$ et $x+y=3$. », la proposition B : « La solution est $z=1+2i$. » et la proposition C : « La partie imaginaire de la solution vaut $2$. ».`,
    r`**Étape 1 — Développer le premier membre.**
Avec $z=x+iy$,
$$(2+i)z=(2x-y)+i(x+2y),$$
et
$$(1-2i)\overline{z}=(1-2i)(x-iy)=(x-2y)-i(2x+y).$$
En additionnant,
$$(2+i)z+(1-2i)\overline{z}=(3x-3y)+i(-x+y).$$

**Étape 2 — Écrire les deux équations réelles.**
L'équation $(2+i)z+(1-2i)\overline{z}=k+2i$ équivaut à
$$3x-3y=k\qquad\text{et}\qquad -x+y=2.$$
La seconde donne $y-x=2$, donc $x-y=-2$.

**Étape 3 — Condition d'existence.**
En multipliant $x-y=-2$ par $3$, on obtient $3x-3y=-6$. La première équation devient alors $k=-6$. Si $k=-6$, les deux équations sont compatibles et il y a une infinité de solutions ; si $k\neq-6$, il n'y en a aucune. La valeur demandée est donc $k=-6$.

> **Conclusion.** La valeur cherchée est $\boxed{-6}$.`,
  ],
  "exp-complexes-algebrique-p5-s2": [
    r`**Étape 1 — Rappeler la structure de $\mathbb{C}$.**
  L'ensemble $\mathbb{C}$ muni de l'addition et de la multiplication est un corps : tout élément non nul possède un inverse. Les règles de calcul valables dans $\mathbb{R}$ (distributivité, combinaisons linéaires, division par un nombre non nul) restent donc valables dans $\mathbb{C}$.

  **Étape 2 — Appliquer aux systèmes.**
  On peut additionner, soustraire les équations ou substituer une inconnue, exactement comme dans $\mathbb{R}$. Par exemple, pour $z+w=1$ et $z-w=i$, l'addition donne $2z=1+i$, donc $z=\frac{1+i}{2}$.

  **Étape 3 — Choisir la proposition.**
  La proposition B est correcte. La proposition A est fausse car $\mathbb{C}$ est un corps, la proposition C est fausse car on peut diviser par tout complexe non nul, et la proposition D ne conserve pas l'information.

  > **Conclusion.** La bonne réponse est la proposition B : « les combinaisons linéaires et substitutions, car $\mathbb{C}$ est un corps ».`,
    r`**Étape 1 — Additionner les deux équations.**
  On a
  $$\begin{cases} z+w=5 \\ z-w=1 \end{cases}$$
  En additionnant membre à membre, $2z=6$, donc $z=3$.

  **Étape 2 — Déterminer $w$ et vérifier.**
  En reportant dans la première équation, $3+w=5$, donc $w=2$. On vérifie que $z-w=3-2=1$. Le couple solution est $(3,2)$.

  **Étape 3 — Conclure.**
  La valeur demandée est $z=3$.

  > **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Additionner les équations.**
  Le système $\begin{cases} z+w=2 \\ z-w=2i \end{cases}$ donne, en additionnant, $2z=2+2i$, donc $z=1+i$.

  **Étape 2 — Trouver $w$.**
  La première équation donne $w=2-z=2-(1+i)=1-i$. On vérifie que $z-w=(1+i)-(1-i)=2i$.

  **Étape 3 — Conclure sur l'unicité.**
  Les opérations effectuées sont des équivalences et donnent un couple unique $(1+i,1-i)$. Le système admet donc une unique solution. L'affirmation est vraie.

  > **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la seconde équation.**
  La seconde équation $z-w=0$ donne $w=z$.

  **Étape 2 — Substituer dans la première.**
  On obtient $2z+z=3$, donc $3z=3$ et $z=1$. Par conséquent $w=z=1$.

  **Étape 3 — Vérifier.**
  On a bien $2\times1+1=3$ et $1-1=0$. Le couple solution est $(1,1)$, donc la valeur demandée est $w=1$. La substitution $w=z$ a permis de se ramener à une seule équation réelle du premier degré, ce qui montre aussi l'unicité du couple solution.

  > **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Résoudre le système.**
  En additionnant $z+w=3$ et $z-w=i$, on obtient $2z=3+i$, donc $z=\frac{3+i}{2}$. La proposition A est vraie. Ensuite $w=3-z=3-\frac{3+i}{2}=\frac{3-i}{2}$ : la proposition B est vraie.

  **Étape 2 — Vérifier les sommes et différences.**
  Par construction, $z+w=\frac{3+i+3-i}{2}=3$ : la proposition C est vraie. En revanche,
  $$z-w=\frac{3+i-(3-i)}{2}=\frac{2i}{2}=i,$$
  et non $1$ : la proposition D est fausse.

  **Étape 3 — Conclure.**
  Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $z=\frac{3+i}{2}$ », la proposition B : « $w=\frac{3-i}{2}$ » et la proposition C : « $z+w=3$ ».`,
    r`**Étape 1 — Éliminer $w$ par soustraction.**
  On a
  $$\begin{cases} 3z+w=5+i \\ z+w=1-i \end{cases}$$
  En soustrayant la seconde de la première : $(3z+w)-(z+w)=(5+i)-(1-i)$, soit $2z=4+2i$.

  **Étape 2 — Diviser par $2$.**
  On obtient
  $$z=\frac{4+2i}{2}=2+i.$$

  **Étape 3 — Choisir la proposition.**
  La valeur $z=2+i$ correspond à la proposition C. La proposition A est $2-i$, la proposition B est $1+2i$ et la proposition D est l'opposé du résultat. On peut vérifier que $w=1-i-z=-1-2i$.

  > **Conclusion.** La bonne réponse est la proposition C : « $2+i$ ».`,
    r`**Étape 1 — Soustraire les équations.**
  Le système $\begin{cases} z+w=3 \\ 2z+w=4+i \end{cases}$ donne, en retranchant la première de la seconde, $z=(4+i)-3=1+i$.

  **Étape 2 — Calculer $w$.**
  Alors $w=3-z=3-(1+i)=2-i$. La partie imaginaire de $w$ est le coefficient de $i$, c'est-à-dire $-1$.

  **Étape 3 — Lire la partie imaginaire.**
  On a $w=2-i=2+(-1)i$, donc la partie imaginaire de $w$ vaut bien $-1$. On vérifie que $2(1+i)+(2-i)=4+i$.

  > **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Comparer les deux équations.**
  Le système demande simultanément $z+w=2$ et $z+w=3$. Le même nombre complexe $z+w$ ne peut être égal à la fois à $2$ et à $3$.

  **Étape 2 — Raisonner par soustraction.**
  En soustrayant les deux équations, on obtient $0=3-2=1$, ce qui est impossible dans $\mathbb{C}$.

  **Étape 3 — Conclure.**
  Aucun couple $(z,w)$ ne vérifie les deux équations : le système est incompatible. L'affirmation est vraie.

  > **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Additionner les équations.**
  On a $\begin{cases} 2z-w=3i \\ z+w=3 \end{cases}$. En additionnant membre à membre, $3z=3+3i$, donc $z=1+i$.

  **Étape 2 — Calculer $w$.**
  La seconde équation donne $w=3-z=3-(1+i)=2-i$. Sa partie réelle est $2$.

  **Étape 3 — Vérifier et conclure.**
  On contrôle que $2(1+i)-(2-i)=2+2i-2+i=3i$. La partie réelle de $w$ vaut $2$.

  > **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Résoudre par addition et soustraction.**
  Avec $\begin{cases} z+iw=1 \\ z-iw=3 \end{cases}$, l'addition donne $2z=4$, donc $z=2$ : la proposition A est vraie. La soustraction donne $2iw=1-3=-2$, donc $iw=-1$ et $w=\frac{-1}{i}=i$ : la proposition B est vraie.

  **Étape 2 — Vérifier la somme.**
  On a $z+w=2+i$ : la proposition C est vraie. En revanche $w=i$, et non $-i$ : la proposition D est fausse.

  **Étape 3 — Conclure.**
  Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $z=2$ », la proposition B : « $w=i$ » et la proposition C : « $z+w=2+i$ ».`,
    r`**Étape 1 — Isoler $w$ dans la première équation.**
  Le système $\begin{cases} (1+i)z+w=1+i \\ z+iw=2+2i \end{cases}$ donne $w=1+i-(1+i)z$.

  **Étape 2 — Substituer dans la seconde.**
  On obtient
  $$z+i\big(1+i-(1+i)z\big)=2+2i.$$
  Or $i(1+i)=i+i^2=-1+i$ et $i(1+i)z=(-1+i)z$. Ainsi
  $$z+(-1+i)-(-1+i)z=2+2i,$$
  soit
  $$(2-i)z=3+i.$$

  **Étape 3 — Diviser et choisir.**
  Donc
  $$z=\frac{3+i}{2-i}=\frac{(3+i)(2+i)}{(2-i)(2+i)}=\frac{6+3i+2i+i^2}{5}=\frac{5+5i}{5}=1+i.$$
  La proposition A est correcte. Les autres propositions sont $1-i$, $2+i$ ou $\frac{1+i}{2}$ et ne vérifient pas le système. On peut vérifier que $w=1-i$.

  > **Conclusion.** La bonne réponse est la proposition A : « $1+i$ ».`,
    r`**Étape 1 — Exprimer $w$ en fonction de $z$.**
  La première équation $z+w=3+i$ donne $w=3+i-z$.

  **Étape 2 — Substituer dans la seconde.**
  On a $(1+i)z-w=-3+4i$, donc
  $$(1+i)z-(3+i-z)=-3+4i,$$
  soit
  $$(2+i)z-3-i=-3+4i.$$
  En ajoutant $3+i$, on obtient $(2+i)z=5i$.

  **Étape 3 — Calculer $z$ et $w$.**
  Ainsi
  $$z=\frac{5i}{2+i}=\frac{5i(2-i)}{5}=i(2-i)=1+2i.$$
  Puis $w=3+i-(1+2i)=2-i$. La partie imaginaire de $w$ vaut $-1$. On vérifie que $(1+i)(1+2i)-(2-i)=-1+3i-2+i=-3+4i$.

  > **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Résoudre la première équation.**
  On a $(1+i)z=2$, donc
  $$z=\frac{2}{1+i}=\frac{2(1-i)}{(1+i)(1-i)}=\frac{2(1-i)}{2}=1-i.$$

  **Étape 2 — Résoudre la seconde équation.**
  De même, $(1-i)w=2$ donne
  $$w=\frac{2}{1-i}=\frac{2(1+i)}{(1-i)(1+i)}=\frac{2(1+i)}{2}=1+i.$$

  **Étape 3 — Conclure.**
  Les deux équations sont indépendantes et donnent bien $z=1-i$ et $w=1+i$. L'affirmation est vraie.

  > **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Exprimer $z$ en fonction de $w$.**
  La première équation $z+2w=4+i$ donne $z=4+i-2w$.

  **Étape 2 — Substituer dans la seconde.**
  On a $2z+3w=5+3i$, donc
  $$2(4+i-2w)+3w=5+3i,$$
  soit
  $$8+2i-4w+3w=5+3i.$$
  Ainsi $8+2i-w=5+3i$, donc $w=3-i$.

  **Étape 3 — Calculer $z$ et lire sa partie réelle.**
  Alors $z=4+i-2(3-i)=4+i-6+2i=-2+3i$. Sa partie réelle est $-2$. On vérifie que $2(-2+3i)+3(3-i)=-4+6i+9-3i=5+3i$.

  > **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Exprimer $z$ en fonction de $w$.**
  De $z+iw=2$, on tire $z=2-iw$.

  **Étape 2 — Substituer dans la seconde équation.**
  On a $iz+w=1+i$, donc
  $$i(2-iw)+w=1+i.$$
  Or $i(2-iw)=2i-i^2w=2i+w$. Ainsi
  $$2i+w+w=1+i,\qquad 2i+2w=1+i.$$
  Donc $2w=1-i$ et $w=\frac{1-i}{2}$ : la proposition B est vraie.

  **Étape 3 — Calculer $z$ et vérifier les autres propositions.**
  Alors
  $$z=2-i\frac{1-i}{2}=2-\frac{i-i^2}{2}=2-\frac{1+i}{2}=\frac{3-i}{2},$$
  donc la proposition A est vraie. Ensuite $z+w=\frac{3-i+1-i}{2}=2-i$ : la proposition C est vraie et la proposition D est fausse. Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $z=\frac{3-i}{2}$ », la proposition B : « $w=\frac{1-i}{2}$ » et la proposition C : « $z+w=2-i$ ».`,
    r`**Étape 1 — Examiner la seconde équation.**
  La seconde équation est $(1+i)z+(1+i)w=m$, soit $(1+i)(z+w)=m$.

  **Étape 2 — Utiliser la première équation.**
  La première donne $z+w=1+i$. En reportant,
  $$(1+i)(1+i)=m.$$
  Or $(1+i)^2=1+2i+i^2=2i$, donc $m=2i$.

  **Étape 3 — Justifier l'infinité des solutions.**
  Lorsque $m=2i$, la seconde équation est exactement $(1+i)$ fois la première : elle est redondante. Il reste une seule équation $z+w=1+i$ à deux inconnues, d'où une infinité de couples solutions. La valeur $m=2i$ correspond à la proposition D.

  > **Conclusion.** La bonne réponse est la proposition D : « $2i$ ».`,
    r`**Étape 1 — Remplacer $(z,w)$ dans la première équation.**
  On a $z=1+i$ et $w=i$. La première équation devient
  $$(1+i)+mi=1+3i.$$
  En retranchant $1+i$, on obtient $mi=2i$, donc $m=2$.

  **Étape 2 — Vérifier la seconde équation.**
  Avec $z=1+i$ et $w=i$,
  $$iz+w=i(1+i)+i=i+i^2+i=-1+2i,$$
  ce qui correspond bien au second membre $-1+2i$. La valeur $m=2$ convient donc.

  **Étape 3 — Conclure.**
  Le réel cherché est $m=2$. On peut noter que $m$ est réel et que le calcul $mi=2i$ donne bien $m=2$.

  > **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Simplifier la seconde équation.**
  La seconde équation $2z+2w=2$ s'écrit, en divisant par $2$, $z+w=1$. Elle est donc identique à la première équation.

  **Étape 2 — Compter les solutions.**
  Le système équivaut à la seule équation $z+w=1$. Pour chaque $z\in\mathbb{C}$, on pose $w=1-z$ et on obtient une solution. Il y a donc une infinité de solutions.

  **Étape 3 — Conclure.**
  Le système ne possède pas exactement une solution : l'affirmation est fausse.

  > **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Résoudre le système.**
  On a $\begin{cases} (2+i)z+w=3i \\ z+(2-i)w=3+2i \end{cases}$. La première donne $w=3i-(2+i)z$. En reportant dans la seconde,
  $$z+(2-i)\big(3i-(2+i)z\big)=3+2i.$$
  Or $(2-i)(2+i)=2^2-i^2=5$. Donc
  $$z+(2-i)3i-5z=3+2i.$$
  Comme $(2-i)3i=6i-3i^2=3+6i$, on obtient
  $$-4z+3+6i=3+2i,$$
  soit $-4z=-4i$ et $z=i$.

  **Étape 2 — Calculer $w$ et vérifier.**
  Alors $w=3i-(2+i)i=3i-(2i+i^2)=3i-2i+1=1+i$. Les propositions A et B sont vraies. Ensuite $z+w=i+1+i=1+2i$ : la proposition C est vraie.

  **Étape 3 — Réfuter la proposition D.**
  On a $zw=i(1+i)=i+i^2=-1+i$, et non $i$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $z=i$ », la proposition B : « $w=1+i$ » et la proposition C : « $z+w=1+2i$ ».`,
    r`**Étape 1 — Exprimer $w$ en fonction de $z$.**
  La première équation $(1+2i)z-w=-1+6i$ donne
  $$w=(1+2i)z+1-6i.$$

  **Étape 2 — Substituer dans la seconde.**
  On a $z+(1+i)w=4+i$. En remplaçant $w$,
  $$z+(1+i)\big((1+2i)z+1-6i\big)=4+i.$$
  Or $(1+i)(1+2i)=1+2i+i+2i^2=-1+3i$, donc
  $$\big(1+(-1+3i)\big)z+(1+i)(1-6i)=4+i.$$
  Le coefficient de $z$ vaut $3i$. Calculons $(1+i)(1-6i)=1-6i+i-6i^2=7-5i$. Ainsi
  $$3iz+7-5i=4+i,$$
  donc $3iz=-3+6i$, puis
  $$z=\frac{-3+6i}{3i}=\frac{-3}{3i}+2=i+2=2+i.$$

  **Étape 3 — Calculer le module au carré.**
  Pour $z=2-i$, on a $\lvert z\rvert^2=2^2+(-1)^2=4+1=5$. On vérifie que $w=(1+2i)(2+i)+1-6i=5i+1-6i=1-i$, puis que $z+(1+i)w=(2+i)+(1+i)(1-i)=2+i+2=4+i$. La valeur de $\lvert z\rvert^2$ est $2^2+1^2=5$.

  > **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
  ],
  "exp-complexes-algebrique-p5-s3": [
    r`**Étape 1 — Utiliser les propriétés du conjugué.**
Le conjugué d'une somme est la somme des conjugués et le conjugué du conjugué est le nombre lui-même :
$$\overline{z+w}=\overline{z}+\overline{w},\qquad \overline{\overline{z}}=z.$$

**Étape 2 — Conjuguer l'équation.**
En conjuguant membre à membre $z+2\overline{z}=3+2i$, on obtient
$$\overline{z}+2z=3-2i.$$
On dispose alors de deux équations mettant en jeu $z$ et $\overline{z}$.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. Ajouter $i$ ou multiplier par $z$ ne donne pas une équation linéaire simple, et prendre le module écraserait l'information de phase.

> **Conclusion.** La bonne réponse est la proposition B : « prendre le conjugué membre à membre ».`,
    r`**Étape 1 — Conjuguer l'équation.**
  L'équation initiale est $z+2\overline{z}=6-i$. En conjuguant membre à membre,
  $$\overline{z}+2z=6+i.$$

  **Étape 2 — Combiner les deux équations.**
  Multiplions la première par $2$ : $2z+4\overline{z}=12-2i$. Retranchons l'équation conjuguée $2z+\overline{z}=6+i$ : on obtient $3\overline{z}=6-3i$, donc $\overline{z}=2-i$.

  **Étape 3 — Conclure.**
  En conjuguant, $z=2+i$. La partie réelle de la solution est donc $2$.

  > **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Justifier l'équivalence.**
  Si deux nombres complexes $A$ et $B$ sont égaux, alors leurs conjugués sont égaux : $A=B$ entraîne $\overline{A}=\overline{B}$. Réciproquement, si $\overline{A}=\overline{B}$, la conjugaison donne $A=B$.

  **Étape 2 — Appliquer à l'équation.**
  L'équation $z+2\overline{z}=3+2i$ donne donc
  $$\overline{z}+2\overline{\overline{z}}=\overline{3+2i}=3-2i,$$
  c'est-à-dire $\overline{z}+2z=3-2i$.

  **Étape 3 — Conclure.**
  Les deux équations sont équivalentes : on peut remplacer l'une par l'autre sans changer l'ensemble des solutions. L'affirmation est vraie.

  > **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.**
  Posons $z=x+iy$ avec $x,y\in\mathbb{R}$. Alors $\overline{z}=x-iy$, donc
  $$z+\overline{z}=(x+iy)+(x-iy)=2x.$$

  **Étape 2 — Résoudre l'équation réelle.**
  L'équation $z+\overline{z}=4$ équivaut à $2x=4$, donc $x=2$. La partie imaginaire $y$ est libre : les solutions sont $2+iy$ avec $y\in\mathbb{R}$.

  **Étape 3 — Lire la partie réelle.**
  Toutes les solutions ont pour partie réelle $2$.

  > **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Développer le premier membre.**
  Pour $z=x+iy$,
  $$z-\overline{z}=(x+iy)-(x-iy)=2iy.$$
  L'équation $z-\overline{z}=2i$ devient donc $2iy=2i$, soit $y=1$.

  **Étape 2 — Décrire les solutions.**
  La condition ne porte que sur $y$ : pour tout $x\in\mathbb{R}$, le nombre $z=x+i$ est solution. La proposition A est vraie et la proposition D est fausse. En particulier $z=i$ correspond à $x=0$ : la proposition B est vraie.

  **Étape 3 — Conclure sur la partie réelle.**
  La partie réelle $x$ peut prendre n'importe quelle valeur réelle : la proposition C est vraie. Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation admet une infinité de solutions. », la proposition B : « $z=i$ est une solution. » et la proposition C : « La partie réelle de toute solution est arbitraire. ».`,
    r`**Étape 1 — Conjuguer chaque terme.**
  Le conjugué de $2z$ est $2\overline{z}$, celui de $\overline{z}$ est $z$ et celui de $4+3i$ est $4-3i$.

  **Étape 2 — Écrire l'équation obtenue.**
  En conjuguant membre à membre $2z+\overline{z}=4+3i$, on obtient
  $$2\overline{z}+z=4-3i,$$
  soit $z+2\overline{z}=4-3i$.

  **Étape 3 — Choisir la proposition.**
  La proposition C est correcte. La proposition A conserve le second membre $4+3i$ à tort, la proposition B garde aussi $4+3i$ et la proposition D change le signe de la partie réelle.

  > **Conclusion.** La bonne réponse est la proposition C : « $z+2\overline{z}=4-3i$ ».`,
    r`**Étape 1 — Développer avec $z=x+iy$.**
  On a $2z-\overline{z}=2(x+iy)-(x-iy)=x+3iy$.

  **Étape 2 — Identifier les parties.**
  L'équation $2z-\overline{z}=4+9i$ donne
  $$x=4\qquad\text{et}\qquad 3y=9.$$
  Ainsi $x=4$ et $y=3$, donc la solution est $z=4+3i$.

  **Étape 3 — Lire la partie imaginaire.**
  La partie imaginaire de la solution vaut $3$. On vérifie que $2(4+3i)-(4-3i)=8+6i-4+3i=4+9i$.

  > **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer le premier membre.**
  Avec $z=x+iy$,
  $$(1+i)z=(x-y)+i(x+y),$$
  et
  $$(1-i)\overline{z}=(1-i)(x-iy)=(x-y)-i(x+y).$$
  En additionnant,
  $$(1+i)z+(1-i)\overline{z}=2(x-y).$$

  **Étape 2 — Résoudre l'équation.**
  L'équation $(1+i)z+(1-i)\overline{z}=4$ équivaut à $2(x-y)=4$, soit $x-y=2$. C'est une seule équation réelle pour deux inconnues $x$ et $y$.

  **Étape 3 — Conclure.**
  Pour chaque $x$, on pose $y=x-2$ et on obtient une solution. Il y a donc une infinité de solutions, et non une solution unique. L'affirmation est fausse.

  > **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Développer le premier membre.**
  Pour $z=x+iy$,
  $$z+3\overline{z}=(x+iy)+3(x-iy)=4x-2iy.$$
  L'équation $z+3\overline{z}=8-4i$ donne donc $4x=8$ et $-2y=-4$.

  **Étape 2 — Résoudre.**
  On obtient $x=2$ et $y=2$, donc la solution est $z=2+2i$.

  **Étape 3 — Calculer $x+y$.**
  On a $x+y=2+2=4$. On vérifie que $(2+2i)+3(2-2i)=8-4i$. La solution est bien unique, car les deux équations réelles $4x=8$ et $-2y=-4$ déterminent séparément $x$ et $y$.

  > **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Résoudre l'équation.**
  L'équation est $3z+2\overline{z}=10+i$. En la conjuguant, on obtient $3\overline{z}+2z=10-i$. Multiplions la première par $3$ : $9z+6\overline{z}=30+3i$. Multiplions la seconde par $2$ : $4z+6\overline{z}=20-2i$. En retranchant, $5z=10+5i$, donc
  $$z=2+i.$$
  La proposition A est vraie et l'équation conjuguée annoncée est bien $2z+3\overline{z}=10-i$ : la proposition B est vraie.

  **Étape 2 — Lire les parties de la solution.**
  Pour $z=2+i$, la partie réelle vaut $2$ et la partie imaginaire vaut $1$. La proposition C est vraie, la proposition D est fausse.

  **Étape 3 — Conclure.**
  Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $z=2+i$ est la solution. », la proposition B : « L'équation conjuguée est $2z+3\overline{z}=10-i$. » et la proposition C : « La partie imaginaire de la solution vaut $1$. ».`,
    r`**Étape 1 — Développer le premier membre.**
  Avec $z=x+iy$,
  $$(2+i)z=(2x-y)+i(x+2y),$$
  et
  $$(2-i)\overline{z}=(2x-y)-i(x+2y).$$
  En additionnant, les parties imaginaires s'annulent :
  $$(2+i)z+(2-i)\overline{z}=2(2x-y)=4x-2y.$$

  **Étape 2 — Résoudre l'équation.**
  L'équation proposée équivaut à $4x-2y=6$, soit $2x-y=3$. C'est une seule équation réelle à deux inconnues.

  **Étape 3 — Compter les solutions.**
  Pour chaque réel $x$, on pose $y=2x-3$ et $z=x+i(2x-3)$ : il y a une infinité de solutions. La proposition D est correcte.

  > **Conclusion.** La bonne réponse est la proposition D : « une infinité ».`,
    r`**Étape 1 — Développer le premier membre.**
  Avec $z=x+iy$,
  $$z+2i\overline{z}=x+iy+2i(x-iy)=x+iy+2ix-2i^2y=(x+2y)+i(y+2x).$$
  L'équation $z+2i\overline{z}=7+5i$ donne donc
  $$x+2y=7\qquad\text{et}\qquad 2x+y=5.$$

  **Étape 2 — Résoudre le système.**
  De la première, $x=7-2y$. En reportant, $2(7-2y)+y=5$, donc $14-3y=5$, d'où $y=3$ et $x=1$. La solution est $z=1+3i$.

  **Étape 3 — Lire la partie imaginaire.**
  La partie imaginaire de la solution vaut $3$. On vérifie que $(1+3i)+2i(1-3i)=1+3i+2i+6=7+5i$.

  > **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer le premier membre.**
  Pour $z=x+iy$, on a $(1+2i)z=(x-2y)+i(2x+y)$. De plus,
  $$(1-2i)\overline{z}=(1-2i)(x-iy)=(x-2y)-i(2x+y).$$
  En additionnant,
  $$(1+2i)z+(1-2i)\overline{z}=2(x-2y).$$

  **Étape 2 — Comparer au second membre.**
  Le premier membre est toujours un nombre réel, tandis que le second membre $3i$ est un imaginaire pur non nul. Aucun $x,y$ réels ne peuvent donc vérifier $2(x-2y)=3i$.

  **Étape 3 — Conclure.**
  L'équation n'admet aucune solution dans $\mathbb{C}$. L'affirmation est vraie.

  > **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Développer les deux produits.**
  Pour $z=x+iy$,
  $$(2+i)z=(2x-y)+i(x+2y),$$
  et
  $$(1-i)\overline{z}=(1-i)(x-iy)=(x-y)-i(x+y).$$
  En additionnant,
  $$(2+i)z+(1-i)\overline{z}=(3x-2y)+iy.$$

  **Étape 2 — Résoudre le système.**
  L'équation $(2+i)z+(1-i)\overline{z}=4+i$ donne
  $$3x-2y=4\qquad\text{et}\qquad y=1.$$
  Donc $3x-2=4$, d'où $x=2$. La solution est $z=2+i$.

  **Étape 3 — Calculer la somme demandée.**
  La partie réelle vaut $2$ et la partie imaginaire vaut $1$, donc leur somme vaut $2+1=3$.

  > **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer le premier membre.**
  Pour $z=x+iy$,
  $$2z+3\overline{z}=2(x+iy)+3(x-iy)=5x-iy.$$
  L'équation $2z+3\overline{z}=7+4i$ donne donc $5x=7$ et $-y=4$, soit
  $$x=\frac75,\qquad y=-4.$$
  La proposition A est vraie et la proposition B est vraie. La solution est $z=\frac75-4i$, donc la proposition D est fausse.

  **Étape 2 — Vérifier l'équation conjuguée.**
  En conjuguant $2z+3\overline{z}=7+4i$, on obtient $2\overline{z}+3z=7-4i$ : la proposition C est vraie.

  **Étape 3 — Conclure.**
  Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « La partie réelle de la solution est $\frac75$. », la proposition B : « La partie imaginaire de la solution est $-4$. » et la proposition C : « L'équation conjuguée est $2\overline{z}+3z=7-4i$. ».`,
    r`**Étape 1 — Développer le premier membre.**
  Avec $z=x+iy$,
  $$(1+2i)z=(x-2y)+i(2x+y),$$
  et
  $$(3-i)\overline{z}=(3-i)(x-iy)=(3x-y)-i(x+3y).$$
  En additionnant,
  $$(1+2i)z+(3-i)\overline{z}=(4x-3y)+i(x-2y).$$

  **Étape 2 — Écrire et résoudre le système.**
  L'équation $(1+2i)z+(3-i)\overline{z}=5$ équivaut à
  $$4x-3y=5\qquad\text{et}\qquad x-2y=0.$$
  La seconde donne $x=2y$. En reportant, $8y-3y=5$, donc $5y=5$, $y=1$ et $x=2$. La solution est $z=2+i$.

  **Étape 3 — Choisir la proposition.**
  La solution $2+i$ correspond à la proposition A. La proposition B a un signe faux sur la partie imaginaire, la proposition C échange les parties et la proposition D a un signe faux sur la partie réelle.

  > **Conclusion.** La bonne réponse est la proposition A : « $2+i$ ».`,
    r`**Étape 1 — Remplacer $z$ par $2+i$.**
  On a $\overline{z}=2-i$. L'équation $(1+im)z+\overline{z}=2+4i$ devient
  $$(1+im)(2+i)+(2-i)=2+4i.$$

  **Étape 2 — Développer.**
  On calcule
  $$(1+im)(2+i)=2+i+2im+im\,i=2+i+2im-m=(2-m)+i(1+2m),$$
  car $im\,i=-m$. En ajoutant $2-i$,
  $$(2-m+2)+i(1+2m-1)=(4-m)+2mi.$$

  **Étape 3 — Identifier.**
  L'égalité $(4-m)+2mi=2+4i$ donne $4-m=2$ et $2m=4$. Les deux conditions donnent $m=2$. Ainsi $z=2+i$ est solution si et seulement si $m=2$.

  > **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Développer le premier membre.**
  Pour $z=x+iy$,
  $$(1+i)z=(x-y)+i(x+y),$$
  et
  $$(1-i)\overline{z}=(x-y)-i(x+y).$$
  En additionnant,
  $$(1+i)z+(1-i)\overline{z}=2(x-y).$$

  **Étape 2 — Comparer au second membre.**
  Le premier membre est un nombre réel, alors que $2+2i$ a une partie imaginaire non nulle. L'égalité $2(x-y)=2+2i$ est donc impossible pour $x,y$ réels.

  **Étape 3 — Conclure.**
  L'équation n'admet aucune solution, et non une infinité. L'affirmation est fausse.

  > **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Développer le premier membre.**
  Pour $z=x+iy$,
  $$(3+i)z=(3x-y)+i(x+3y),$$
  et
  $$(1+2i)\overline{z}=(1+2i)(x-iy)=(x+2y)+i(2x-y).$$
  Donc
  $$(3+i)z-(1+2i)\overline{z}=(2x-3y)+i(-x+4y).$$
  L'équation proposée donne le système $2x-3y=1$ et $-x+4y=2$ : la proposition A est vraie. En résolvant, $x=4y-2$, puis $2(4y-2)-3y=1$, donc $5y=5$, $y=1$ et $x=2$. La solution est $z=2+i$ : la proposition B est vraie.

  **Étape 2 — Vérifier l'équation conjuguée et la partie imaginaire.**
  En conjuguant, on obtient $(3-i)\overline{z}-(1-2i)z=1-2i$ : la proposition C est vraie. La partie imaginaire de $z=2+i$ vaut $1$, et non $-1$ : la proposition D est fausse.

  **Étape 3 — Conclure.**
  Les affirmations vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « Le système associé est $2x-3y=1$ et $-x+4y=2$. », la proposition B : « La solution est $z=2+i$. » et la proposition C : « L'équation conjuguée est $(3-i)\overline{z}-(1-2i)z=1-2i$. ».`,
    r`**Étape 1 — Développer le premier membre.**
  Avec $z=x+iy$,
  $$(1+2i)z=(x-2y)+i(2x+y),$$
  et
  $$(2-i)\overline{z}=(2-i)(x-iy)=(2x-y)-i(x+2y).$$
  En additionnant,
  $$(1+2i)z+(2-i)\overline{z}=(3x-3y)+i(x-y).$$

  **Étape 2 — Factoriser.**
  On remarque que
  $$(1+2i)z+(2-i)\overline{z}=(x-y)(3+i).$$
  L'équation devient donc
  $$(x-y)(3+i)=3+mi.$$

  **Étape 3 — Condition d'existence.**
  En identifiant parties réelle et imaginaire, on obtient
  $$3(x-y)=3\qquad\text{et}\qquad x-y=m.$$
  La première donne $x-y=1$, que l'on reporte dans la seconde : $m=1$. Si $m=1$, il y a une infinité de solutions (tous les $x,y$ tels que $x-y=1$) ; si $m\neq1$, aucune. La valeur demandée est donc $m=1$.

  > **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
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
  "exp-complexes-algebrique-p9-s0": [
    r`**Étape 1 — Identifier la forme algébrique.**
Pour $z=3-4i$, on a $z=3+(-4)i$. La partie réelle est $3$ et la partie imaginaire est le réel $-4$.
**Étape 2 — Éviter le piège du symbole $i$.**
La partie imaginaire est un nombre réel : elle ne contient pas le facteur $i$. Écrire $\operatorname{Im}(z)=-4i$ revient à confondre le complexe $z$ avec son coefficient imaginaire.
**Étape 3 — Conclure et éliminer.**
Seule la valeur $-4$ est correcte. B donne l'opposé, C et D sont des nombres complexes et non des parties imaginaires. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Développer le produit.**
$(2+3i)(1-i)=2\times1-2i+3i-3i^2$. Comme $i^2=-1$, le terme $-3i^2$ vaut $3$.
**Étape 2 — Regrouper les termes réels et imaginaires.**
On obtient $2+3+i(-2+3)=5+i$. La partie réelle est donc $5$ et la partie imaginaire vaut $1$.
**Étape 3 — Conclure.**
La partie réelle demandée est $5$. On vérifie qu'elle ne contient pas de facteur $i$ : c'est bien un réel.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer la définition du conjugué.**
Le conjugué de $z=a+ib$ est $\overline{z}=a-ib$ : on change le signe de la partie imaginaire et on conserve la partie réelle.
**Étape 2 — Calculer pour $z=2+3i$.**
On a $a=2$ et $b=3$, donc $\overline{z}=2-3i$.
**Étape 3 — Éliminer les autres propositions.**
A $-2-3i$ est l'opposé de $z$, pas son conjugué. C $-2+3i$ change le signe de la partie réelle. D $3-2i$ échange les rôles des parties réelle et imaginaire. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2-3i$ ».`,
    r`**Étape 1 — Rappeler la nature de $\operatorname{Im}(z)$.**
Pour $z=a+ib$ avec $a,b$ réels, $\operatorname{Im}(z)=b$ est un nombre réel. Pour $z=3-4i$, on a $b=-4$.
**Étape 2 — Comparer avec l'affirmation.**
L'affirmation propose $\operatorname{Im}(z)=-4i$, qui est le terme imaginaire de $z$ et non sa partie imaginaire. La partie imaginaire est $-4$, sans le facteur $i$.
**Étape 3 — Conclure.**
L'affirmation est donc fausse. La réponse est « faux ».

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser la formule du module.**
Pour $z=a+ib$, on a $|z|^2=a^2+b^2$. Cette quantité est le carré du module et non le carré de $z$.
**Étape 2 — Calculer pour $z=1+i$.**
Ici $a=1$ et $b=1$, donc $|z|^2=1^2+1^2=2$.
**Étape 3 — Vérifier la distinction avec $z^2$.**
On a par ailleurs $z^2=(1+i)^2=1+2i+i^2=2i$, qui est un complexe non réel. La quantité $|z|^2$ vaut bien $2$, un réel positif.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=1+i$, on développe $z^2=1+2i+i^2=1+2i-1=2i$.
**Étape 2 — Calculer $|z|^2$.**
Le module au carré vaut $|1+i|^2=1^2+1^2=2$. Ce n'est pas $2i$ mais le réel $2$.
**Étape 3 — Comparer aux propositions.**
A est fausse car $z^2=2i$. B est fausse car $|z|^2=2$. C est vraie. D est fausse car $|z|^2>0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $z^2=2i$ ».`,
    r`**Étape 1 — Écrire le conjugué.**
Pour $z=2+3i$, on a $\overline{z}=2-3i$.
**Étape 2 — Additionner.**
$z+\overline{z}=(2+3i)+(2-3i)=4+0i=4$.
**Étape 3 — Interpréter le résultat.**
On retrouve la formule générale $z+\overline{z}=2\operatorname{Re}(z)=2\times2=4$. La somme d'un complexe et de son conjugué est toujours un nombre réel : les parties imaginaires $3$ et $-3$ s'annulent. La réponse est donc $4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Calculer le conjugué de $z$.**
Pour $z=2-3i$, on a $\overline{z}=2+3i$.
**Étape 2 — Calculer somme et différence.**
$z+\overline{z}=(2-3i)+(2+3i)=4$. $z-\overline{z}=(2-3i)-(2+3i)=2-3i-2-3i=-6i$.
**Étape 3 — Comparer aux propositions.**
A est fausse car la somme vaut $4$. B est fausse car la différence vaut $-6i$. C est fausse car la somme vaut $4\ne0$. D est vraie. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $z-\overline{z}=-6i$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
Pour $z=1+i$, on a $z^2=1+2i+i^2=2i$.
**Étape 2 — Calculer $|z|^2$.**
$|z|^2=1^2+1^2=2$. Les deux calculs donnent des résultats différents : $2i$ pour le carré $z^2$, qui est un complexe imaginaire pur, et $2$ pour le carré du module $|z|^2$, qui est un réel positif.
**Étape 3 — Conclure.**
Les deux égalités de l'énoncé sont donc bien vérifiées : $z^2=2i$ et $|z|^2=2$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Développer $z^2$.**
Pour $z=1+2i$, on a $z^2=(1+2i)^2=1+4i+(2i)^2=1+4i-4=-3+4i$.
**Étape 2 — Identifier la partie imaginaire.**
Dans $-3+4i$, la partie réelle est $-3$ et la partie imaginaire est $4$.
**Étape 3 — Conclure.**
La partie imaginaire demandée vaut $4$. On vérifie aussi que $|z|^2=1^2+2^2=5$, distinct de la partie imaginaire $4$ et du carré du module. La partie imaginaire est bien un nombre réel, sans facteur $i$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Écrire le quotient.**
Pour mettre $\frac{1+2i}{3+i}$ sous forme algébrique, on multiplie numérateur et dénominateur par le conjugué du dénominateur.
**Étape 2 — Identifier ce conjugué.**
Le dénominateur est $3+i$, donc son conjugué est $3-i$. On multiplie par $3-i$, et non par $3+i$ ni par le conjugué du numérateur.
**Étape 3 — Éliminer les autres propositions.**
A est le bon conjugué. B reproduirait le dénominateur au lieu de le rendre réel. C n'est pas le conjugué de $3+i$. D est le conjugué du numérateur. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $3-i$ ».`,
    r`**Étape 1 — Multiplier par le conjugué du dénominateur.**
$\frac{1+2i}{3+i}=\frac{(1+2i)(3-i)}{(3+i)(3-i)}$.
**Étape 2 — Calculer numérateur et dénominateur.**
Le numérateur vaut $3-i+6i-2i^2=3+5i+2=5+5i$. Le dénominateur vaut $3^2+1^2=10$. Donc le quotient vaut $\frac{5+5i}{10}=\frac12+\frac12 i$.
**Étape 3 — Lire la partie réelle.**
La partie réelle est $\frac12=0.5$. La partie imaginaire vaut également $\frac12$.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier une racine évidente.**
On calcule $(2+i)^2=4+4i+i^2=3+4i$. Donc $2+i$ est une racine de $z^2=3+4i$.
**Étape 2 — Utiliser les deux racines opposées.**
Si $z^2=\alpha\ne0$, alors les solutions sont $z$ et $-z$. En posant $z_0=2+i$, on obtient l'autre solution $-z_0=-2-i$. On vérifie que $(-2-i)^2=(2+i)^2=3+4i$.
**Étape 3 — Éliminer les autres propositions.**
A et B oublient une des deux racines. D est fausse car $(1+2i)^2=-3+4i\ne3+4i$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $z=2+i$ ou $z=-2-i$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $z=1+i$, $z^2=1+2i+i^2=2i$. A est vraie. B : $|z|^2=1^2+1^2=2$. B est vraie.
**Étape 2 — Réfuter C et vérifier D.**
C : pour $z=i$, $z^2=-1$ alors que $|z|^2=1$ ; l'égalité $z^2=|z|^2$ est donc fausse en général. C est fausse. D : pour $z=2-3i$, la partie imaginaire est le coefficient de $i$, soit $-3$. D est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z=1+i$, $z^2=2i$. », la proposition B : « Pour $z=1+i$, $|z|^2=2$. » et la proposition D : « Pour $z=2-3i$, $\operatorname{Im}(z)=-3$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $z\in\mathbb R$ si et seulement si sa partie imaginaire est nulle, ce qui équivaut à $\overline{z}=z$. A est vraie. B : $z\in i\mathbb R$ si et seulement si sa partie réelle est nulle, ce qui équivaut à $\overline{z}=-z$. B est vraie.
**Étape 2 — Réfuter C et vérifier D.**
C : le conjugué de $2+3i$ est $2-3i$, et non $-2-3i$. C est fausse. D : l'opposé de $2+3i$ est bien $-2-3i$. D est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb C$, $\overline{z}=z$ équivaut à $z\in\mathbb R$. », la proposition B : « Pour tout $z\in\mathbb C$, $\overline{z}=-z$ équivaut à $z\in i\mathbb R$. » et la proposition D : « L'opposé de $2+3i$ est $-2-3i$. ».`,
    r`**Étape 1 — Résoudre l'équation associée.**
$2z^2-2z+5=0$ a pour discriminant $\Delta=(-2)^2-4\times2\times5=4-40=-36$. Les racines sont $\frac{2\pm 6i}{4}=\frac12\pm\frac32 i$.
**Étape 2 — Écrire la factorisation.**
Pour $az^2+bz+c$ de racines $z_1$ et $z_2$, on a $az^2+bz+c=a(z-z_1)(z-z_2)$. Ici $a=2$, donc $2z^2-2z+5=2\left(z-\frac12-\frac32 i\right)\left(z-\frac12+\frac32 i\right)$.
**Étape 3 — Éliminer les autres propositions.**
A oublie le facteur $2$. C utilise les racines opposées. D ne correspond pas au bon choix de signes. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2(z-\frac12-\frac32 i)(z-\frac12+\frac32 i)$ ».`,
    r`**Étape 1 — Trouver les racines.**
On a vu que les solutions de $2z^2-2z+5=0$ sont $z_1=\frac12+\frac32 i$ et $z_2=\frac12-\frac32 i$.
**Étape 2 — Calculer les carrés des modules.**
$|z_1|^2=\left(\frac12\right)^2+\left(\frac32\right)^2=\frac14+\frac94=\frac{10}{4}=\frac52$. De même $|z_2|^2=\frac52$.
**Étape 3 — Additionner.**
$|z_1|^2+|z_2|^2=\frac52+\frac52=5$. Les deux racines étant conjuguées, elles ont le même module.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Développer $z^2$.**
Pour $z=1+2i$, on a $z^2=1+4i+(2i)^2=1+4i-4=-3+4i$.
**Étape 2 — Lire la partie imaginaire.**
Dans $-3+4i$, la partie imaginaire est $4$. Ce n'est pas $4i$, car la partie imaginaire est un réel.
**Étape 3 — Éliminer les autres propositions.**
A $3$ est la partie réelle de $-z^2$, B $-3$ est la partie réelle de $z^2$, C $5$ est $|z|^2$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Factoriser le trinôme.**
$z^2-2iz-1=(z-i)^2$ car $(z-i)^2=z^2-2iz+i^2=z^2-2iz-1$.
**Étape 2 — Résoudre.**
Ainsi $z^2-2iz-1=0$ équivaut à $(z-i)^2=0$, donc à $z=i$. La racine $i$ est double.
**Étape 3 — Vérifier $-i$.**
En remplaçant $z=-i$ : $(-i)^2-2i(-i)-1=-1-2-1=-4\ne0$. Donc $-i$ n'est pas racine. Les coefficients de l'équation ne sont pas réels, donc le conjugué d'une racine n'est pas nécessairement racine. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A est l'inégalité triangulaire : pour tous complexes $z$ et $w$, $|z+w|\le |z|+|w|$. A est vraie. B renverse le sens de l'inégalité ; elle est fausse en général, par exemple avec $z=1$ et $w=-1$ : $|z+w|=0$ alors que $|z|+|w|=2$.
**Étape 2 — Vérifier C et D.**
C : pour $z=2+3i$, $\overline{z}=2-3i$, donc $z-\overline{z}=6i$. C est vraie. D : $|z|^2=z\overline{z}$ est une identité (avec $z\overline{z}=a^2+b^2$). D est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous complexes $z$ et $w$, $|z+w|\le |z|+|w|$. », la proposition C : « Pour $z=2+3i$, $z-\overline{z}=6i$. » et la proposition D : « Pour tout $z\in\mathbb C$, $|z|^2=z\overline{z}$. ».`,
  ],
  "exp-complexes-algebrique-p10-s0": [
    r`**Étape 1 — Énoncer la loi de multiplication.**
Dans la construction de $\mathbb C$ à partir de $\mathbb R^2$, on pose $(a,b)\times(c,d)=(ac-bd\,;\,ad+bc)$. Cette loi imite le développement $(a+ib)(c+id)=ac-bd+i(ad+bc)$.
**Étape 2 — Vérifier l'ordre des coordonnées.**
La première coordonnée est la partie réelle $ac-bd$. La deuxième est la partie imaginaire $ad+bc$. Les autres propositions mélangent ces deux expressions ou donnent la loi d'addition.
**Étape 3 — Éliminer les autres propositions.**
B et C ne correspondent pas au développement, D est la loi d'addition $(a+c,b+d)$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(ac-bd\,;\,ad+bc)$ ».`,
    r`**Étape 1 — Écrire la formule de la deuxième coordonnée.**
Pour $(a,b)\times(c,d)$, la deuxième coordonnée vaut $ad+bc$.
**Étape 2 — Remplacer par les valeurs.**
Ici $a=2$, $b=3$, $c=1$ et $d=-1$. Donc $ad+bc=2\times(-1)+3\times1=-2+3=1$.
**Étape 3 — Vérifier le calcul complet.**
La première coordonnée vaut $ac-bd=2\times1-3\times(-1)=2+3=5$, donc le produit est $(5,1)$. La deuxième coordonnée demandée est bien $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la loi de multiplication.**
Pour $i=(0,1)$, on calcule $i^2=(0,1)\times(0,1)$.
**Étape 2 — Développer.**
La première coordonnée vaut $0\times0-1\times1=-1$. La deuxième vaut $0\times1+1\times0=0$. Donc $i^2=(-1,0)$.
**Étape 3 — Interpréter et éliminer.**
Le couple $(-1,0)$ correspond au réel $-1$, ce qui donne bien $i^2=-1$. A redonne $i$, C donne $1$ et D donne $-i$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(-1,0)$ ».`,
    r`**Étape 1 — Vérifier le neutre.**
Pour tout $(a,b)\in\mathbb R^2$, on calcule $(a,b)\times(1,0)=(a\times1-b\times0\,;\,a\times0+b\times1)=(a,b)$.
**Étape 2 — Comparer avec l'addition.**
L'élément neutre pour l'addition est $(0,0)$, tandis que celui de la multiplication est $(1,0)$. Les deux rôles ne doivent pas être confondus.
**Étape 3 — Conclure.**
L'affirmation est exacte : $(1,0)$ est bien l'élément neutre de la multiplication dans la construction de $\mathbb C$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $z=(3,4)$, on a $a=3$ et $b=4$, donc $z$ est bien un élément non nul de $\mathbb R^2$.
**Étape 2 — Calculer $a^2+b^2$.**
$a^2+b^2=3^2+4^2=9+16=25$. Ce nombre est strictement positif, ce qui garantit que $z$ est inversible.
**Étape 3 — Interpréter et vérifier.**
Ce nombre $25$ est le dénominateur de l'inverse : $z^{-1}=\left(\frac{3}{25},\frac{-4}{25}\right)$. On vérifie que $(3,4)\times\left(\frac{3}{25},\frac{-4}{25}\right)=\left(\frac{9}{25}+\frac{16}{25},\frac{-12}{25}+\frac{12}{25}\right)=(1,0)$.

> **Conclusion.** La réponse est $\boxed{25}$.`,
    r`**Étape 1 — Chercher l'inverse sous la forme $(x,y)$.**
On veut $(a,b)\times(x,y)=(1,0)$, soit $ax-by=1$ et $bx+ay=0$.
**Étape 2 — Résoudre le système.**
Le déterminant vaut $a^2+b^2\ne0$. En multipliant la première équation par $a$ et la seconde par $b$, puis en additionnant, on obtient $x=\frac{a}{a^2+b^2}$. De même, on trouve $y=\frac{-b}{a^2+b^2}$.
**Étape 3 — Éliminer les autres propositions.**
A et B ont un signe erroné sur la deuxième coordonnée, C est la bonne formule, D n'est définie que si $a$ et $b$ sont non nuls et ne donne pas l'inverse. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\left(\frac{a}{a^2+b^2}\,;\,\frac{-b}{a^2+b^2}\right)$ ».`,
    r`**Étape 1 — Appliquer la formule de l'inverse.**
Pour $z=(1,2)$, on a $a=1$, $b=2$ et $a^2+b^2=1+4=5$. Donc $z^{-1}=\left(\frac{1}{5},\frac{-2}{5}\right)$.
**Étape 2 — Lire la deuxième coordonnée.**
La deuxième coordonnée est $\frac{-2}{5}=-0.4$.
**Étape 3 — Vérifier.**
On calcule $(1,2)\times\left(\frac15,\frac{-2}{5}\right)=\left(\frac15+\frac45\,;\,\frac{-2}{5}+\frac25\right)=(1,0)$. L'inverse est correct.

> **Conclusion.** La réponse est $\boxed{-0.4}$.`,
    r`**Étape 1 — Décomposer $3-4i$.**
Avec la convention $(a,0)=a$ et $(0,1)=i$, on a $3-4i=(3,0)+(0,-4)=(3,-4)$.
**Étape 2 — Vérifier avec l'identification.**
On a en effet $(a,0)+(0,1)\times(b,0)=(a,0)+(0,b)=(a,b)$. Pour $a=3$ et $b=-4$, on obtient le couple $(3,-4)$.
**Étape 3 — Éliminer les autres propositions.**
A et B ont une première coordonnée ou une deuxième erronée, C change le signe de la première coordonnée. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $(3,-4)$ ».`,
    r`**Étape 1 — Rappeler la construction par quotient.**
Dans $\mathbb R[X]/(X^2+1)$, on calcule avec des polynômes en remplaçant $X^2$ par $-1$. La classe de $X$ est notée $i$.
**Étape 2 — Calculer $i^2$.**
La classe de $X$ vérifie $i^2=X^2\equiv -1$ dans le quotient. On retrouve donc la relation fondamentale $i^2=-1$.
**Étape 3 — Conclure.**
Cette construction est une autre réalisation de $\mathbb C$, isomorphe à la construction par $\mathbb R^2$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Remplacer $X^2$ par $-1$.**
Dans le quotient, $X^2\equiv -1$ et $X^3=X\times X^2\equiv -X$. De plus $2X^2\equiv -2$.
**Étape 2 — Réduire le polynôme.**
$X^3+2X^2-X+4\equiv -X-2-X+4=-2X+2$.
**Étape 3 — Lire la constante.**
Le représentant de degré au plus $1$ est $-2X+2$. Sa constante est $2$ et son coefficient de $X$ vaut $-2$. La constante demandée est donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Développer le produit.**
$(a,b)\times(a,-b)=(a\times a-b\times(-b)\,;\,a\times(-b)+b\times a)=(a^2+b^2\,;\,0)$.
**Étape 2 — Vérifier le signe.**
La deuxième coordonnée est $-ab+ba=0$. La première est $a^2+b^2>0$ lorsque $(a,b)\ne(0,0)$.
**Étape 3 — Éliminer les autres propositions.**
A donne $a^2-b^2$, B place la norme en deuxième coordonnée, C ajoute un terme $2ab$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $(a^2+b^2\,;\,0)$ ».`,
    r`**Étape 1 — Calculer $w^{-1}$.**
Pour $w=(1,3)$, on a $1^2+3^2=10$, donc $w^{-1}=\left(\frac{1}{10},\frac{-3}{10}\right)$.
**Étape 2 — Multiplier par $z=(2,-1)$.**
La partie réelle de $z\times w^{-1}$ vaut $2\times\frac{1}{10}-(-1)\times\frac{-3}{10}=\frac{2}{10}-\frac{3}{10}=-\frac{1}{10}$.
**Étape 3 — Conclure.**
La partie imaginaire vaut $2\times\frac{-3}{10}+(-1)\times\frac{1}{10}=-\frac{7}{10}$. Le quotient est donc $-0.1-0.7i$, de partie réelle $-0.1$.

> **Conclusion.** La réponse est $\boxed{-0.1}$.`,
    r`**Étape 1 — Écrire l'équation en coordonnées.**
$(a,b)^2=(a^2-b^2\,;\,2ab)$. On veut $a^2-b^2=-1$ et $2ab=0$.
**Étape 2 — Résoudre le système.**
La condition $2ab=0$ donne $a=0$ ou $b=0$. Si $b=0$, alors $a^2=-1$, impossible dans $\mathbb R$. Si $a=0$, alors $-b^2=-1$, donc $b^2=1$ et $b=\pm1$.
**Étape 3 — Conclure.**
Les solutions sont $(0,1)$ et $(0,-1)$, qui correspondent à $i$ et $-i$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(0,1)$ et $(0,-1)$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : le produit $(ac-bd,ad+bc)$ est inchangé lorsqu'on échange $(a,b)$ et $(c,d)$, donc la multiplication est commutative. A est vraie. B : $(a,b)\times(1,0)=(a,b)$, donc $(1,0)$ est neutre. B est vraie. C : pour $(a,b)\ne(0,0)$, l'inverse $\left(\frac{a}{a^2+b^2},\frac{-b}{a^2+b^2}\right)$ existe. C est vraie.
**Étape 2 — Réfuter D.**
D est fausse : si un ordre total compatible existait, on aurait $i\ge0$ ou $i\le0$. Dans le premier cas $i^2\ge0$, dans le second $(-i)^2\ge0$, donc dans tous les cas $-1\ge0$, ce qui est absurde.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'opération $\times$ est commutative. », la proposition B : « L'élément $(1,0)$ est neutre pour la multiplication. » et la proposition C : « Tout élément non nul admet un inverse pour cette multiplication. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : dans $\mathbb R[X]/(X^2+1)$, la classe de $X$ vérifie $X^2\equiv-1$, donc $i^2=-1$. A est vraie. B : si $a+ib=a'+ib'$, alors $(a-a')+i(b-b')=0$ ; comme $1$ et $i$ sont linéairement indépendants sur $\mathbb R$, on a $a=a'$ et $b=b'$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : l'égalité des couples dans $\mathbb R^2$ signifie l'égalité de chacune des deux coordonnées. C est vraie. D : $i=(0,1)$ n'est pas un réel, puisqu'un réel correspond à un couple $(a,0)$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans $\mathbb R[X]/(X^2+1)$, la classe de $X$ vérifie $i^2=-1$. », la proposition B : « Dans $\mathbb C$, l'écriture $z=a+ib$ avec $a,b\in\mathbb R$ est unique. » et la proposition C : « Dans $\mathbb R^2$, $(a,b)=(c,d)$ équivaut à $a=c$ et $b=d$. ».`,
    r`**Étape 1 — Résoudre le système.**
$(a,b)\times(x,y)=(1,0)$ donne $ax-by=1$ et $bx+ay=0$. Il s'agit du système qui définit l'inverse de $(a,b)$.
**Étape 2 — Expliciter la solution.**
On obtient $x=\frac{a}{a^2+b^2}$ et $y=\frac{-b}{a^2+b^2}$. En effet, en recalculant le produit, on retrouve $(1,0)$.
**Étape 3 — Comparer aux propositions.**
A et B ont un signe erroné sur la deuxième coordonnée, C échange les rôles de $a$ et $b$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\left(\frac{a}{a^2+b^2}\,;\,\frac{-b}{a^2+b^2}\right)$ ».`,
    r`**Étape 1 — Traduire l'équation en système.**
$(2,1)\times(x,y)=(3,-4)$ donne $2x-y=3$ et $x+2y=-4$.
**Étape 2 — Résoudre.**
De la première équation, $y=2x-3$. En remplaçant dans la seconde : $x+2(2x-3)=-4$, soit $5x-6=-4$, donc $x=\frac25$. Alors $y=2\times\frac25-3=\frac45-\frac{15}{5}=-\frac{11}{5}$.
**Étape 3 — Calculer la somme.**
$x+y=\frac25-\frac{11}{5}=-\frac95=-1.8$. On vérifie que $(2,1)\times\left(\frac25,-\frac{11}{5}\right)=\left(\frac45+\frac{11}{5}\,;\,\frac25-\frac{22}{5}\right)=(3,-4)$.

> **Conclusion.** La réponse est $\boxed{-1.8}$.`,
    r`**Étape 1 — Réduire modulo $X^2+1$.**
On utilise $X^2\equiv-1$, donc $X^3\equiv-X$ et $X^4\equiv1$.
**Étape 2 — Remplacer dans $P$.**
$P(X)\equiv1-(-X)+2(-1)+X-3=1+X-2+X-3=2X-4$.
**Étape 3 — Lire le reste.**
Le reste de la division par $X^2+1$ est donc $-4+2X$. La proposition A est correcte ; B a une constante erronée, C oublie le terme en $X$ et D a un signe erroné sur $X$.

> **Conclusion.** La bonne réponse est la proposition A : « $-4+2X$ ».`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons qu'un ordre total compatible avec l'addition et la multiplication existe sur $\mathbb C$. Alors $i$ est comparable à $0$ : on a $i\ge0$ ou $i\le0$.
**Étape 2 — Utiliser la compatibilité avec la multiplication.**
Si $i\ge0$, en multipliant par $i\ge0$ on obtient $i^2\ge0$, donc $-1\ge0$, absurde. Si $i\le0$, alors $-i\ge0$ et $(-i)^2\ge0$, donc $i^2\ge0$ et $-1\ge0$, absurde.
**Étape 3 — Conclure.**
Aucun ordre total compatible avec les opérations n'existe sur $\mathbb C$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition du produit dans $\mathbb R^2$. A est vraie. B : en développant, on obtient $(a,b)\times\left(\frac{a}{a^2+b^2},\frac{-b}{a^2+b^2}\right)=\left(\frac{a^2+b^2}{a^2+b^2},0\right)=(1,0)$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : l'application $a\mapsto(a,0)$ respecte l'addition et la multiplication, et est bijective sur son image. C est vraie. D : le quotient $\mathbb R[X]/(X^2+1)$ est un corps, isomorphe à $\mathbb C$ : tout polynôme non nul y est inversible modulo $X^2+1$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous $(a,b),(c,d)\in\mathbb R^2$, on a $(a,b)\times(c,d)=(ac-bd\,;\,ad+bc)$. », la proposition B : « Pour tout $(a,b)\ne(0,0)$, $(a,b)\times\left(\frac{a}{a^2+b^2}\,;\,\frac{-b}{a^2+b^2}\right)=(1,0)$. » et la proposition C : « L'application $a\mapsto(a,0)$ est un isomorphisme de $(\mathbb R,+,\times)$ sur $\{(a,0):a\in\mathbb R\}$. ».`,
  ],
  "exp-complexes-algebrique-p10-s1": [
    r`**Étape 1 — Calculer $iz$.**
Pour $z=3-4i$, on a $iz=i(3-4i)=3i-4i^2=3i+4=4+3i$.
**Étape 2 — Lire la partie réelle.**
Dans $4+3i$, la partie réelle est $4$.
**Étape 3 — Vérifier avec la formule.**
On sait que $\operatorname{Re}(iz)=-\operatorname{Im}(z)$. Ici $\operatorname{Im}(z)=-4$, donc $-\operatorname{Im}(z)=4$, ce qui confirme le résultat. La proposition A est correcte ; B est l'opposé, C et D sont les parties imaginaire et réelle de $z$.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Calculer $z+\overline{z}$.**
Pour $z=2+5i$, on a $\overline{z}=2-5i$, donc $z+\overline{z}=(2+5i)+(2-5i)=4$.
**Étape 2 — Lire la partie imaginaire.**
Le nombre $4$ s'écrit $4+0i$. Sa partie imaginaire est donc $0$.
**Étape 3 — Interpréter.**
On retrouve le fait que $z+\overline{z}=2\operatorname{Re}(z)$ est toujours un réel. Sa partie imaginaire est nulle pour tout $z$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Développer $z^2$.**
Pour $z=a+ib$, on a $z^2=(a+ib)^2=a^2+2abi+(ib)^2=a^2-b^2+2abi$.
**Étape 2 — Identifier la partie réelle.**
La partie réelle est le terme sans $i$, soit $a^2-b^2$. La partie imaginaire est $2ab$.
**Étape 3 — Éliminer les autres propositions.**
A $a^2+b^2$ est $|z|^2$, C $2ab$ est la partie imaginaire, D $a^2$ oublie $-b^2$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $a^2-b^2$ ».`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.**
Soit $z=a+ib$ avec $a,b\in\mathbb R$. Alors $\overline{z}=a-ib$.
**Étape 2 — Calculer la différence.**
$z-\overline{z}=(a+ib)-(a-ib)=a+ib-a+ib=2ib$. Les parties réelles s'annulent et il reste uniquement un multiple de $i$. C'est un nombre imaginaire pur, éventuellement nul si $b=0$.
**Étape 3 — Conclure et comparer avec la somme.**
Pour tout $z\in\mathbb C$, $z-\overline{z}$ appartient à $i\mathbb R$. Par contraste, $z+\overline{z}=2a$ est réel. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $iz$.**
Pour $z=1+2i$, on développe $iz=i(1+2i)=i+2i^2$. Comme $i^2=-1$, le second terme vaut $-2$. Donc $iz=-2+i$.
**Étape 2 — Lire la partie réelle.**
Dans $-2+i$, la partie réelle est $-2$ et la partie imaginaire vaut $1$.
**Étape 3 — Vérifier avec la formule.**
On a $\operatorname{Re}(iz)=-\operatorname{Im}(z)=-2$, ce qui correspond bien au calcul direct. La réponse est $-2$.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer $iz$.**
Pour $z=1+2i$, $iz=i(1+2i)=i-2=-2+i$.
**Étape 2 — Lire la partie imaginaire.**
Dans $-2+i$, la partie imaginaire est $1$.
**Étape 3 — Vérifier et éliminer.**
La formule $\operatorname{Im}(iz)=\operatorname{Re}(z)$ donne bien $1$. A et B sont les parties réelle et son opposé, D est l'opposé de la partie imaginaire. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Développer le produit.**
$(3+4i)(1-2i)=3-6i+4i-8i^2$. Comme $i^2=-1$, le dernier terme vaut $8$.
**Étape 2 — Regrouper.**
On obtient $3+8+i(-6+4)=11-2i$.
**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $11-2i$ est $-2$. On peut aussi appliquer la formule $\operatorname{Im}(zw)=\operatorname{Re}(z)\operatorname{Im}(w)+\operatorname{Im}(z)\operatorname{Re}(w)=3\times(-2)+4\times1=-6+4=-2$.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
    r`**Étape 1 — Développer $z^2$.**
Pour $z=3-4i$, on a $z^2=3^2-2\times3\times4i+(4i)^2$ avec le signe moins : plus directement $(3-4i)^2=9-24i+16i^2$.
**Étape 2 — Remplacer $i^2$ par $-1$.**
$z^2=9-24i-16=-7-24i$.
**Étape 3 — Lire la partie réelle.**
La partie réelle est $-7$, la partie imaginaire est $-24$. A est son opposé, B est $|z|^2=25$, C est la partie imaginaire. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-7$ ».`,
    r`**Étape 1 — Calculer $\operatorname{Re}(iz)$.**
Pour $z=2+3i$, on a $\operatorname{Re}(iz)=-\operatorname{Im}(z)=-3$.
**Étape 2 — Comparer avec $\operatorname{Im}(z)$.**
Or $\operatorname{Im}(z)=3$. Les deux nombres $-3$ et $3$ sont opposés et non égaux.
**Étape 3 — Conclure.**
L'égalité annoncée est fausse. En réalité, $\operatorname{Re}(iz)=-\operatorname{Im}(z)$ et $\operatorname{Im}(iz)=\operatorname{Re}(z)$. La réponse est « faux ».

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Développer $z^2$.**
Pour $z=2+i$, on utilise l'identité $(a+b)^2=a^2+2ab+b^2$ : $z^2=(2+i)^2=4+4i+i^2$.
**Étape 2 — Simplifier.**
Comme $i^2=-1$, on obtient $z^2=4+4i-1=3+4i$.
**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $3+4i$ est le coefficient de $i$, soit $4$. C'est un nombre réel, sans le facteur $i$. La partie réelle vaut $3$ et le module au carré vaut $|z|^2=2^2+1^2=5$, distinct de $4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Poser $z=a+ib$.**
L'équation $\overline{z}=z^2$ devient $a-ib=(a^2-b^2)+2abi$. On identifie les parties réelles et imaginaires : $a^2-b^2=a$ et $2ab=-b$.
**Étape 2 — Résoudre la seconde équation.**
$2ab=-b$ équivaut à $b(2a+1)=0$. Si $b=0$, alors $a^2=a$, donc $a=0$ ou $a=1$. Si $a=-\frac12$, alors $\frac14-b^2=-\frac12$, donc $b^2=\frac34$ et $b=\pm\frac{\sqrt3}{2}$.
**Étape 3 — Conclure.**
Les solutions sont $0$, $1$, $-\frac12+i\frac{\sqrt3}{2}$ et $-\frac12-i\frac{\sqrt3}{2}$, soit $4$ solutions. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Reprendre les solutions de $\overline{z}=z^2$.**
En posant $z=a+ib$, on a trouvé les quatre solutions : $0$, $1$, $j=-\frac12+i\frac{\sqrt3}{2}$ et $\overline{j}=-\frac12-i\frac{\sqrt3}{2}$.
**Étape 2 — Calculer chaque module.**
$|0|=0$ et $|1|=1$. Pour $j$ et $\overline{j}$, $|j|^2=\left(-\frac12\right)^2+\left(\frac{\sqrt3}{2}\right)^2=\frac14+\frac34=1$, donc $|j|=|\overline{j}|=1$.
**Étape 3 — Additionner.**
La somme des modules vaut $0+1+1+1=3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Écrire $z$ et $w$.**
Posons $z=a+ib$ et $w=c+id$ avec $a,b,c,d$ réels. Alors $zw=(ac-bd)+i(ad+bc)$.
**Étape 2 — Identifier la partie imaginaire.**
La partie imaginaire de $zw$ est $ad+bc$, c'est-à-dire $\operatorname{Re}(z)\operatorname{Im}(w)+\operatorname{Im}(z)\operatorname{Re}(w)$.
**Étape 3 — Éliminer les autres propositions.**
A et C comportent une soustraction erronée, B correspond à la partie réelle. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\operatorname{Re}(z)\operatorname{Im}(w)+\operatorname{Im}(z)\operatorname{Re}(w)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z=a+ib$, on a $iz=i(a+ib)=-b+ia$. Donc $\operatorname{Re}(iz)=-b=-\operatorname{Im}(z)$ et $\operatorname{Im}(iz)=a=\operatorname{Re}(z)$. A et B sont vraies.
**Étape 2 — Vérifier C et réfuter D.**
C : $z-\overline{z}=(a+ib)-(a-ib)=2ib\in i\mathbb R$. C est vraie. D : $z+\overline{z}=2a\in\mathbb R$, et non en général dans $i\mathbb R$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z\in\mathbb C$, $\operatorname{Re}(iz)=-\operatorname{Im}(z)$. », la proposition B : « Pour tout $z\in\mathbb C$, $\operatorname{Im}(iz)=\operatorname{Re}(z)$. » et la proposition C : « Pour tout $z\in\mathbb C$, $z-\overline{z}\in i\mathbb R$. ».`,
    r`**Étape 1 — Calculer $z^2$ pour $z=1+i$.**
$z^2=(1+i)^2=1+2i+i^2=2i$. A est vraie et D est fausse, car $z^2\ne2$.
**Étape 2 — Calculer module et partie imaginaire.**
$|z^2|=|2i|=2$, et non $4$ : B est fausse. La partie imaginaire de $2i$ est $2$ : C est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z=1+i$, $z^2=2i$. » et la proposition C : « Pour $z=1+i$, $\operatorname{Im}(z^2)=2$. ».`,
    r`**Étape 1 — Poser $z=a+ib$.**
On a $\overline{z}=a-ib$ et $z^2=(a^2-b^2)+2abi$, donc $iz^2=i(a^2-b^2+2abi)=i(a^2-b^2)-2ab=-2ab+i(a^2-b^2)$.
**Étape 2 — Identifier parties réelle et imaginaire.**
L'équation $\overline{z}=iz^2$ donne $a=-2ab$ et $-b=a^2-b^2$.
**Étape 3 — Résoudre et compter.**
La première équation s'écrit $a(1+2b)=0$. Si $a=0$, la seconde donne $b(1-b)=0$, soit $b=0$ ou $b=1$ : solutions $0$ et $i$. Si $b=-\frac12$, alors $a^2=\frac34$, donc $a=\pm\frac{\sqrt3}{2}$ : deux solutions encore. Au total, il y a $4$ solutions. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Résoudre $\overline{z}=z^2$.**
En posant $z=a+ib$, on obtient les solutions $0$, $1$, $j=-\frac12+i\frac{\sqrt3}{2}$ et $\overline{j}=-\frac12-i\frac{\sqrt3}{2}$.
**Étape 2 — Sélectionner la partie imaginaire positive.**
Les solutions $0$ et $1$ sont réelles, donc de partie imaginaire nulle. La solution $\overline{j}$ a une partie imaginaire négative. Seule $j$ a une partie imaginaire strictement positive.
**Étape 3 — Lire la partie réelle.**
Pour $z=j=-\frac12+i\frac{\sqrt3}{2}$, la partie réelle vaut $-\frac12=-0.5$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Poser $z=a+ib$.**
On a $\overline{z}=a-ib$ et $iz=i(a+ib)=-b+ia$.
**Étape 2 — Identifier les parties réelles et imaginaires.**
L'équation $a-ib=-b+ia$ donne $a=-b$ et $-b=a$. Les deux équations sont équivalentes à $a=-b$.
**Étape 3 — Décrire l'ensemble des solutions.**
Ainsi $z=a-ia=a(1-i)$ avec $a\in\mathbb R$. C'est une droite vectorielle passant par $O$, et non le seul point $0$ ni le cercle unité. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « la droite des points d'affixe $a(1-i)$ avec $a\in\mathbb R$ ».`,
    r`**Étape 1 — Factoriser la différence.**
$z^2-\overline{z}^2=(z-\overline{z})(z+\overline{z})$.
**Étape 2 — Utiliser l'hypothèse.**
Si $z^2=\overline{z}^2$, alors $(z-\overline{z})(z+\overline{z})=0$. Dans $\mathbb C$, un produit est nul si et seulement si l'un de ses facteurs est nul.
**Étape 3 — Conclure.**
Si $z-\overline{z}=0$, alors $z=\overline{z}$ et $z$ est réel. Si $z+\overline{z}=0$, alors $\overline{z}=-z$ et $z$ est imaginaire pur. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en écrivant $z=a+ib$ et $w=c+id$, $(a+ib)(c+id)=(ac-bd)+i(ad+bc)$, donc la partie réelle est $ac-bd$. A est vraie. B : $\frac{z+\overline{z}}{2}=\operatorname{Re}(z)$ et $\frac{z-\overline{z}}{2}=i\operatorname{Im}(z)$, dont la somme vaut bien $z$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : l'équation $\overline{z}=z^2$ a été résolue et admet les quatre solutions $0$, $1$, $j$ et $\overline{j}$. C est vraie. D : $z+\overline{z}=2\operatorname{Re}(z)$ est réel, et non imaginaire pur en général. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous complexes $z$ et $w$, $\operatorname{Re}(zw)=\operatorname{Re}(z)\operatorname{Re}(w)-\operatorname{Im}(z)\operatorname{Im}(w)$. », la proposition B : « Pour tout $z\in\mathbb C$, $z=\frac{z+\overline{z}}{2}+\frac{z-\overline{z}}{2}$. » et la proposition C : « L'équation $\overline{z}=z^2$ admet exactement $4$ solutions dans $\mathbb C$. ».`,
  ],
  "exp-complexes-algebrique-p10-s2": [
    r`**Étape 1 — Rappeler la définition du module.**
Pour $z=a+ib$ avec $a,b\in\mathbb R$, le module est $|z|=\sqrt{a^2+b^2}$. Il mesure la distance entre l'origine et le point d'affixe $z$.
**Étape 2 — Appliquer à $z=3+4i$.**
Ici $a=3$ et $b=4$, donc $|z|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.
**Étape 3 — Éliminer les autres propositions.**
B propose $7$, qui est la somme $3+4$ et non la racine d'une somme de carrés. C propose $25=|z|^2$, le carré du module. D propose $\sqrt7$, sans rapport. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $5$ ».`,
    r`**Étape 1 — Identifier la formule de $|z|^2$.**
Pour $z=a+ib$, on a $|z|=\sqrt{a^2+b^2}$, donc $|z|^2=a^2+b^2$. Il n'y a pas de radical dans cette expression.
**Étape 2 — Remplacer par les valeurs.**
Pour $z=2-3i$, on a $a=2$ et $b=-3$. Donc $|z|^2=2^2+(-3)^2=4+9=13$.
**Étape 3 — Interpréter.**
Le module lui-même vaut $|z|=\sqrt{13}$, mais la question demande son carré, c'est-à-dire $13$. Le signe de $b$ n'intervient pas puisque $b$ est élevé au carré.

> **Conclusion.** La réponse est $\boxed{13}$.`,
    r`**Étape 1 — Utiliser la multiplicativité du module.**
Pour tous complexes $z$ et $w$, on a $|zw|=|z||w|$. Comme $w\ne0$, on peut écrire $z=\frac{z}{w}\times w$.
**Étape 2 — En déduire la formule du quotient.**
En prenant les modules : $|z|=\left|\frac{z}{w}\right||w|$. En divisant par $|w|>0$, on obtient $\left|\frac{z}{w}\right|=\frac{|z|}{|w|}$.
**Étape 3 — Éliminer les autres propositions.**
A multiplie les modules, B les additionne, D inverse le quotient. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{|z|}{|w|}$ ».`,
    r`**Étape 1 — Initialiser la récurrence.**
Pour $n=1$, $|z^1|=|z|=|z|^1$. La propriété est vraie au rang $1$.
**Étape 2 — Hérédité.**
Supposons $|z^n|=|z|^n$ pour un entier $n\ge1$. Alors $|z^{n+1}|=|z^n\times z|=|z^n||z|=|z|^n|z|=|z|^{n+1}$, en utilisant la multiplicativité du module.
**Étape 3 — Conclure.**
Par principe de récurrence, l'égalité $|z^n|=|z|^n$ est vraie pour tout entier $n\ge1$ et tout $z\in\mathbb C$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit $z\overline z$.**
Pour $z=1+2i$, on a $\overline z=1-2i$. Donc $z\overline z=(1+2i)(1-2i)=1^2-(2i)^2=1-4i^2=1+4=5$.
**Étape 2 — Prendre le module.**
Le nombre $z\overline z=5$ est réel positif. Son module est donc $|z\overline z|=5$.
**Étape 3 — Vérifier avec la formule du cours.**
On sait que $z\overline z=|z|^2$. Ici $|z|^2=1^2+2^2=5$, donc $|z\overline z|=|\,|z|^2\,|=5$ puisque $|z|^2$ est un réel positif.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $z+w$ et $z-w$.**
Pour $z=1+i$ et $w=1-i$ : $z+w=2$ et $z-w=2i$.
**Étape 2 — Calculer les carrés des modules.**
$|z+w|^2=|2|^2=4$ et $|z-w|^2=|2i|^2=2^2=4$. Leur somme vaut $4+4=8$.
**Étape 3 — Vérifier l'identité du parallélogramme.**
$|z|^2=1^2+1^2=2$ et $|w|^2=1^2+(-1)^2=2$. Ainsi $2(|z|^2+|w|^2)=2(2+2)=8$, ce qui confirme le résultat. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Énoncer l'identité du parallélogramme.**
Pour tous complexes $z$ et $w$, $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$.
**Étape 2 — Remplacer par les données.**
Ici $|z|^2=2^2=4$ et $|w|^2=3^2=9$. Donc $|z+w|^2+|z-w|^2=2(4+9)=2\times13=26$.
**Étape 3 — Interpréter.**
La valeur ne dépend pas de l'angle entre $z$ et $w$, seulement des modules. On peut retrouver l'identité en développant $|z\pm w|^2=|z|^2+|w|^2\pm2\operatorname{Re}(z\overline w)$.

> **Conclusion.** La réponse est $\boxed{26}$.`,
    r`**Étape 1 — Utiliser la formule de la différence.**
Pour tous $z,w$, $|z+w|^2-|z-w|^2=4\operatorname{Re}(z\overline w)$. Il faut donc calculer $\operatorname{Re}(z\overline w)$.
**Étape 2 — Calculer $z\overline w$.**
Pour $z=1+2i$ et $w=3+i$, on a $\overline w=3-i$, donc $z\overline w=(1+2i)(3-i)=3-i+6i-2i^2=3+5i+2=5+5i$.
**Étape 3 — Conclure.**
La partie réelle de $z\overline w$ est $5$, donc la différence vaut $4\times5=20$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $20$ ».`,
    r`**Étape 1 — Rappeler le bon encadrement.**
L'inégalité triangulaire donne $|z+w|\le|z|+|w|$ et, en remplaçant $z$ par $z+w$ et $w$ par $-w$, on obtient $|z|\le|z+w|+|w|$, soit $|z|-|w|\le|z+w|$. En échangeant $z$ et $w$, on arrive à $\bigl||z|-|w|\bigr|\le|z+w|$.
**Étape 2 — Donner un contre-exemple.**
Prenons $z=1$ et $w=1$. Alors $\bigl||z|-|w|\bigr|=|1-1|=0$, tandis que $|z+w|=|2|=2$. L'inégalité $0\ge2$ est fausse.
**Étape 3 — Conclure.**
L'affirmation propose l'inégalité dans le mauvais sens. Elle est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les modules séparément.**
$|2+2i|=\sqrt{2^2+2^2}=\sqrt8=2\sqrt2$ et $|1+i|=\sqrt{1^2+1^2}=\sqrt2$.
**Étape 2 — Appliquer la formule du quotient.**
$\left|\frac{2+2i}{1+i}\right|=\frac{|2+2i|}{|1+i|}=\frac{2\sqrt2}{\sqrt2}=2$.
**Étape 3 — Vérifier par simplification.**
On a aussi $\frac{2+2i}{1+i}=\frac{2(1+i)}{1+i}=2$, dont le module vaut $2$. Les deux méthodes concordent.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Écrire l'identité du parallélogramme.**
$|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$. On connaît $|z+w|$, $|z|$ et $|w|$, ce qui permet d'isoler $|z-w|^2$.
**Étape 2 — Remplacer par les valeurs.**
$|z+w|^2=5^2=25$, $|z|^2=9$ et $|w|^2=16$. Donc $25+|z-w|^2=2(9+16)=50$, d'où $|z-w|^2=25$.
**Étape 3 — Conclure et interpréter.**
Comme $|z-w|\ge0$, on obtient $|z-w|=\sqrt{25}=5$. Les triangles de côtés $3,4,5$ sont rectangles : le parallélogramme est un rectangle, donc ses diagonales ont la même longueur. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Utiliser l'identité du parallélogramme.**
Pour tous $z,w$, $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$. C'est l'identité qui relie les modules des sommes et des différences aux modules de $z$ et de $w$.
**Étape 2 — Calculer le membre de droite.**
$|z|^2=2^2=4$, $|w|^2=5^2=25$, donc $2(|z|^2+|w|^2)=2(4+25)=2\times29=58$.
**Étape 3 — Isoler l'inconnue.**
On sait $|z-w|=6$, donc $|z-w|^2=36$. Ainsi $|z+w|^2+36=58$, d'où $|z+w|^2=58-36=22$. On en déduit aussi $|z+w|=\sqrt{22}$, mais la question porte sur le carré du module.

> **Conclusion.** La réponse est $\boxed{22}$.`,
    r`**Étape 1 — Élever l'égalité au carré.**
Les deux membres sont positifs. $|z+w|=|z|+|w|$ équivaut à $|z+w|^2=(|z|+|w|)^2=|z|^2+2|z||w|+|w|^2$.
**Étape 2 — Développer le membre de gauche.**
$|z+w|^2=|z|^2+2\operatorname{Re}(z\overline w)+|w|^2$. En identifiant, on obtient $\operatorname{Re}(z\overline w)=|z||w|=|z\overline w|$.
**Étape 3 — Caractériser l'égalité.**
Un complexe $Z=z\overline w$ vérifie $\operatorname{Re}(Z)=|Z|$ si et seulement si sa partie imaginaire est nulle et sa partie réelle est positive : $Z\in\mathbb R_+$. Comme $z$ et $w$ sont non nuls, $Z\ne0$ et $z/w$ est un réel strictement positif. La proposition B est correcte ; D est un cas particulier insuffisant.

> **Conclusion.** La bonne réponse est la proposition B : « $z\overline w\in\mathbb R_+$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A est l'identité du parallélogramme, obtenue en développant $|z\pm w|^2=|z|^2+|w|^2\pm2\operatorname{Re}(z\overline w)$ : leur somme vaut $2(|z|^2+|w|^2)$. A est vraie. B s'obtient en retranchant les mêmes développements : la différence vaut $4\operatorname{Re}(z\overline w)$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C est l'encadrement fin de l'inégalité triangulaire : $\bigl||z|-|w|\bigr|\le|z+w|$. C est vraie. D est fausse : d'après le cas d'égalité, $|z+w|=|z|+|w|$ équivaut à $z\overline w\in\mathbb R_+$ et non à $z\overline w\in\mathbb R_-$.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous complexes $z$ et $w$, $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$. », la proposition B : « Pour tous complexes $z$ et $w$, $|z+w|^2-|z-w|^2=4\operatorname{Re}(z\overline w)$. » et la proposition C : « Pour tous complexes $z$ et $w$, $\bigl||z|-|w|\bigr|\le|z+w|$. ».`,
    r`**Étape 1 — Utiliser l'identité du parallélogramme.**
$|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)=2(1+1)=4$. Or $|z+w|^2=3$, donc $|z-w|^2=4-3=1$ et $|z-w|=1$. A est vraie, B est fausse.
**Étape 2 — Développer $|z+w|^2$.**
$|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)=2+2\operatorname{Re}(z\overline w)$. Comme $|z+w|^2=3$, on a $2\operatorname{Re}(z\overline w)=1$, soit $\operatorname{Re}(z\overline w)=\frac12$. C est vraie, D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|z-w|=1$. » et la proposition C : « $\operatorname{Re}(z\overline w)=\frac12$. ».`,
    r`**Étape 1 — Appliquer l'identité du parallélogramme.**
$|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$. Ici $|z|=|w|=1$, donc le membre de droite vaut $2(1+1)=4$.
**Étape 2 — Remplacer $|z+w|$.**
$|z+w|=1$, donc $|z+w|^2=1$. On obtient $1+|z-w|^2=4$, soit $|z-w|^2=3$.
**Étape 3 — Conclure et éliminer.**
Comme $|z-w|\ge0$, $|z-w|=\sqrt3$. La proposition A est correcte ; B donnerait un carré égal à $1$, C à $4$, D à $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt3$ ».`,
    r`**Étape 1 — Développer $|z+w|^2$.**
$|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)$. C'est la formule clé qui relie le module d'une somme au produit scalaire sous-jacent.
**Étape 2 — Remplacer par les données.**
$|z+w|^2=2^2=4$, $|z|^2=4$ et $|w|^2=1$. Donc $4=4+1+2\operatorname{Re}(z\overline w)$, soit $2\operatorname{Re}(z\overline w)=-1$.
**Étape 3 — Conclure et éliminer.**
On obtient $\operatorname{Re}(z\overline w)=-\frac12$. La proposition D est correcte ; A est l'opposé, B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac12$ ».`,
    r`**Étape 1 — Identifier les deux vecteurs à utiliser.**
On applique l'identité du parallélogramme aux complexes $z$ et $w=1$ : $|z+1|^2+|z-1|^2=2(|z|^2+|1|^2)$.
**Étape 2 — Calculer le membre de droite.**
$|z|^2=2^2=4$ et $|1|^2=1$, donc $2(|z|^2+1)=2(4+1)=10$. Par ailleurs $|z+1|=3$, donc $|z+1|^2=9$.
**Étape 3 — Isoler $|z-1|^2$.**
$9+|z-1|^2=10$, d'où $|z-1|^2=1$. On en déduit aussi $|z-1|=1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la partie réelle de $z\overline w$.**
$|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)=1+1+2\operatorname{Re}(z\overline w)$. Comme $|z+w|=1$, on a $1=2+2\operatorname{Re}(z\overline w)$, donc $\operatorname{Re}(z\overline w)=-\frac12$.
**Étape 2 — Poser $u=z/w$.**
Comme $w\ne0$ et $|z|=|w|=1$, on a $|u|=1$. De plus $u=z/w=z\overline w$ car $|w|=1$. Ainsi $\operatorname{Re}(u)=-\frac12$ et $|u|=1$, donc $\operatorname{Im}(u)=\pm\frac{\sqrt3}{2}$ et $u=-\frac12\pm i\frac{\sqrt3}{2}=e^{\pm 2i\pi/3}$. Ces deux valeurs vérifient $u^2+u+1=0$.
**Étape 3 — Conclure.**
$z^2+zw+w^2=w^2(u^2+u+1)=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A est l'identité du parallélogramme, vraie pour tous $z,w$. A est vraie. B : $|z+w|=|z|+|w|$ équivaut, pour $z,w$ non nuls, à $z=\lambda w$ avec $\lambda>0$, c'est-à-dire $z/w\in\mathbb R_+^*$. B est vraie. C : pour $z\ne0$, $\frac{|z|^2}{z}=\frac{z\overline z}{z}=\overline z$. C est vraie.
**Étape 2 — Réfuter D.**
D est fausse : l'inégalité triangulaire donne $|z|=|(z-w)+w|\le|z-w|+|w|$, donc $|z|-|w|\le|z-w|$ ; en échangeant $z$ et $w$ on obtient $\bigl||z|-|w|\bigr|\le|z-w|$, l'inverse de l'inégalité proposée. Par exemple $z=1$, $w=-1$ donne $|z-w|=2$ et $\bigl||z|-|w|\bigr|=0$.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous complexes $z$ et $w$, $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$. », la proposition B : « Pour tous complexes non nuls $z$ et $w$, $|z+w|=|z|+|w|$ équivaut à $\frac{z}{w}\in\mathbb R_+^*$. » et la proposition C : « Pour tout complexe non nul $z$, $\overline z=\frac{|z|^2}{z}$. ».`,
  ],
  "exp-complexes-algebrique-p10-s3": [
    r`**Étape 1 — Écrire la définition du coefficient binomial.**
Pour $0\le k\le n$, on a $\binom{n}{k}=\frac{n!}{k!(n-k)!}$. Ici $n=5$ et $k=2$, donc $\binom{5}{2}=\frac{5!}{2!\,3!}$.
**Étape 2 — Calculer le quotient.**
$5!=120$, $2!=2$ et $3!=6$, donc $\binom{5}{2}=\frac{120}{2\times6}=\frac{120}{12}=10$.
**Étape 3 — Éliminer les autres propositions.**
A vaut $5$, qui est $\binom{5}{1}$ ou $\binom{5}{4}$. C vaut $15$, qui est $\binom{6}{2}$. D vaut $20$, qui est $\binom{6}{3}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $10$ ».`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom{6}{3}=\frac{6!}{3!\,(6-3)!}=\frac{6!}{3!\,3!}$.
**Étape 2 — Développer les factorielles.**
$6!=1\times2\times3\times4\times5\times6=720$ et $3!=6$. Le dénominateur vaut $3!\times3!=6\times6=36$.
**Étape 3 — Diviser.**
$\binom{6}{3}=\frac{720}{36}=20$. On peut vérifier sur le triangle de Pascal : la ligne $n=6$ contient $1,6,15,20,15,6,1$.

> **Conclusion.** La réponse est $\boxed{20}$.`,
    r`**Étape 1 — Appliquer la définition.**
Pour tout entier $n\ge0$, $\binom{n}{0}=\frac{n!}{0!\,(n-0)!}$. Par convention $0!=1$.
**Étape 2 — Simplifier.**
Ainsi $\binom{n}{0}=\frac{n!}{1\times n!}=1$. Ce résultat vaut aussi pour $n=0$ puisque $\binom{0}{0}=1$.
**Étape 3 — Interpréter et éliminer.**
Choisir $0$ élément parmi $n$ revient à ne rien choisir : il n'y a qu'une seule possibilité. B donnerait $n$, C $0$, D $n!$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Écrire les deux coefficients.**
Par définition, $\binom{n}{k}=\frac{n!}{k!\,(n-k)!}$ et $\binom{n}{n-k}=\frac{n!}{(n-k)!\,(n-(n-k))!}$.
**Étape 2 — Simplifier le second quotient.**
Comme $n-(n-k)=k$, on obtient $\binom{n}{n-k}=\frac{n!}{(n-k)!\,k!}$. C'est exactement la même expression que $\binom{n}{k}$, car l'ordre des facteurs au dénominateur n'importe pas.
**Étape 3 — Conclure.**
Choisir $k$ éléments revient à choisir ceux que l'on ne prend pas, au nombre de $n-k$. L'égalité est vraie pour tous $0\le k\le n$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la définition.**
$\binom{7}{1}=\frac{7!}{1!\,(7-1)!}=\frac{7!}{1!\,6!}$.
**Étape 2 — Simplifier les factorielles.**
Comme $7!=7\times6!$, on a $\binom{7}{1}=\frac{7\times6!}{1\times6!}=7$.
**Étape 3 — Vérifier par le sens combinatoire.**
Choisir un élément parmi $7$ offre exactement $7$ possibilités, une pour chaque élément. On retrouve le cas général $\binom{n}{1}=n$.

> **Conclusion.** La réponse est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler la relation de Pascal.**
Pour $n\ge2$ et $1\le k\le n-1$, la relation de Pascal s'écrit $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$.
**Étape 2 — La vérifier par le calcul.**
$\binom{n-1}{k-1}+\binom{n-1}{k}=\frac{(n-1)!}{(k-1)!(n-k)!}+\frac{(n-1)!}{k!(n-k-1)!}$. En mettant $\frac{(n-1)!}{k!(n-k)!}$ en facteur, on obtient $\frac{(n-1)!}{k!(n-k)!}\bigl(k+(n-k)\bigr)=\frac{(n-1)!\,n}{k!(n-k)!}=\binom{n}{k}$.
**Étape 3 — Éliminer les autres propositions.**
A et B comportent une soustraction ou un décalage d'indice erroné, D utilise deux coefficients de la même ligne $n$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{n-1}{k-1}+\binom{n-1}{k}$ ».`,
    r`**Étape 1 — Identifier la relation de Pascal à utiliser.**
La formule $\binom{8}{3}=\binom{7}{2}+\binom{7}{3}$ relie le coefficient cherché à deux coefficients de la ligne précédente.
**Étape 2 — Remplacer par les valeurs données.**
On sait que $\binom{7}{2}=21$ et $\binom{7}{3}=35$. Donc $\binom{8}{3}=21+35=56$.
**Étape 3 — Vérifier directement.**
Par la définition, $\binom{8}{3}=\frac{8!}{3!\,5!}=\frac{8\times7\times6}{6}=56$. Le calcul est cohérent.

> **Conclusion.** La réponse est $\boxed{56}$.`,
    r`**Étape 1 — Reconnaître la somme des coefficients.**
La somme $\sum_{k=0}^{n}\binom{n}{k}$ additionne tous les coefficients binomiaux de la ligne $n$ du triangle de Pascal.
**Étape 2 — Utiliser la formule du binôme.**
En développant $(1+1)^n$ par la formule du binôme, on obtient $(1+1)^n=\sum_{k=0}^{n}\binom{n}{k}1^k1^{n-k}=\sum_{k=0}^{n}\binom{n}{k}$.
**Étape 3 — Conclure et éliminer.**
Comme $1+1=2$, la somme vaut $2^n$. B propose $n!$, C $2^{n-1}$ et D $n2^{n-1}$, qui sont d'autres quantités. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $2^n$ ».`,
    r`**Étape 1 — Énoncer la formule de Pascal.**
Pour tous entiers $n\ge2$ et $1\le k\le n-1$, on a $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$.
**Étape 2 — La démontrer par les factorielles.**
On calcule $\binom{n-1}{k-1}+\binom{n-1}{k}=\frac{(n-1)!}{(k-1)!(n-k)!}+\frac{(n-1)!}{k!(n-k-1)!}$. En réduisant au dénominateur $k!(n-k)!$, le numérateur devient $(n-1)!(k+n-k)=n!$, d'où l'égalité avec $\binom{n}{k}$.
**Étape 3 — Conclure.**
La relation est vraie pour tous les entiers indiqués : c'est la formule de Pascal qui construit le triangle de Pascal.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la somme des coefficients.**
Pour tout entier $n\ge0$, $\sum_{k=0}^{n}\binom{n}{k}=2^n$. Ici $n=5$.
**Étape 2 — Calculer la puissance.**
$2^5=32$. On peut vérifier en additionnant la ligne $5$ du triangle de Pascal : $1+5+10+10+5+1=32$.
**Étape 3 — Interpréter.**
La somme compte tous les sous-ensembles d'un ensemble à $5$ éléments, qui sont au nombre de $2^5=32$.

> **Conclusion.** La réponse est $\boxed{32}$.`,
    r`**Étape 1 — Reconnaître deux coefficients consécutifs.**
Les nombres $\binom{10}{3}$ et $\binom{10}{4}$ sont deux coefficients voisins de la ligne $10$. La relation de Pascal donne $\binom{10}{3}+\binom{10}{4}=\binom{11}{4}$.
**Étape 2 — Calculer les deux termes.**
$\binom{10}{3}=\frac{10\times9\times8}{6}=120$ et $\binom{10}{4}=\frac{10\times9\times8\times7}{24}=210$. Leur somme vaut $120+210=330$.
**Étape 3 — Vérifier et éliminer.**
$\binom{11}{4}=\frac{11\times10\times9\times8}{24}=330$. A vaut $\binom{10}{4}$, B vaut $\binom{10}{3}$, C vaut $\binom{10}{5}$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $330$ ».`,
    r`**Étape 1 — Calculer chaque coefficient.**
$\binom{9}{2}=\frac{9\times8}{2}=36$ et $\binom{9}{3}=\frac{9\times8\times7}{6}=84$.
**Étape 2 — Additionner.**
$36+84=120$.
**Étape 3 — Reconnaître la relation de Pascal.**
La somme $\binom{9}{2}+\binom{9}{3}$ est égale à $\binom{10}{3}$ par la relation de Pascal. Or $\binom{10}{3}=\frac{10\times9\times8}{6}=120$, ce qui confirme le résultat.

> **Conclusion.** La réponse est $\boxed{120}$.`,
    r`**Étape 1 — Écrire les coefficients de la ligne $4$.**
$\binom{4}{0}=1$, $\binom{4}{1}=4$, $\binom{4}{2}=6$, $\binom{4}{3}=4$ et $\binom{4}{4}=1$.
**Étape 2 — Élever au carré et additionner.**
La somme vaut $1^2+4^2+6^2+4^2+1^2=1+16+36+16+1=70$.
**Étape 3 — Interpréter par l'identité de Vandermonde.**
On peut aussi écrire $\sum_{k=0}^{4}\binom{4}{k}^2=\sum_{k=0}^{4}\binom{4}{k}\binom{4}{4-k}=\binom{8}{4}=70$. A vaut $\binom{7}{3}$, B vaut $\binom{8}{3}$, D vaut $2^7$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $70$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en développant $(1+1)^n$, on obtient $\sum_{k=0}^{n}\binom{n}{k}=2^n$ pour tout $n\ge1$. A est vraie. B : c'est la relation de Pascal, valable pour $n\ge2$ et $1\le k\le n-1$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : pour $n\ge1$, $\binom{n}{1}=\frac{n!}{1!\,(n-1)!}=n$. C est vraie. D : la formule correcte est $\binom{n}{k}=\frac{n!}{k!\,(n-k)!}$ ; l'expression proposée inverse $n!$ et $k!$ et donne généralement un nombre non entier. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n\ge1$, $\sum_{k=0}^{n}\binom{n}{k}=2^n$. », la proposition B : « Pour tous entiers $n\ge2$ et $1\le k\le n-1$, $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$. » et la proposition C : « Pour tout entier $n\ge1$, $\binom{n}{1}=n$. ».`,
    r`**Étape 1 — Vérifier A et C.**
A : $\binom{6}{2}=15$ et $\binom{6}{4}=\binom{6}{2}=15$ par symétrie. A est vraie. C : $\binom{8}{2}=28$, $\binom{8}{3}=56$, leur somme vaut $84$, et $\binom{9}{3}=84$. C est vraie, c'est la relation de Pascal.
**Étape 2 — Vérifier D et réfuter B.**
D : la ligne $5$ donne $1+5+10+10+5+1=32=2^5$. D est vraie. B : $\binom{7}{3}=\frac{7\times6\times5}{6}=35\ne30$. B est fausse.
**Étape 3 — Conclure.**
Les égalités vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{6}{2}=\binom{6}{4}$. », la proposition C : « $\binom{8}{2}+\binom{8}{3}=\binom{9}{3}$. » et la proposition D : « $\binom{5}{0}+\binom{5}{1}+\binom{5}{2}+\binom{5}{3}+\binom{5}{4}+\binom{5}{5}=2^5$. ».`,
    r`**Étape 1 — Transformer le terme général.**
Pour $1\le k\le n$, on a $k\binom{n}{k}=k\frac{n!}{k!(n-k)!}=\frac{n!}{(k-1)!(n-k)!}=n\binom{n-1}{k-1}$. Le terme $k=0$ est nul.
**Étape 2 — Sommer.**
Ainsi $\sum_{k=0}^{n}k\binom{n}{k}=n\sum_{k=1}^{n}\binom{n-1}{k-1}=n\sum_{j=0}^{n-1}\binom{n-1}{j}$, en posant $j=k-1$.
**Étape 3 — Conclure et éliminer.**
La dernière somme vaut $2^{n-1}$, donc le total est $n2^{n-1}$. B oublie le facteur $n$, C double la puissance, D correspond à une somme de $k(k-1)\binom{n}{k}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $n2^{n-1}$ ».`,
    r`**Étape 1 — Séparer les rangs pairs et impairs.**
Posons $S=\sum_{p=0}^{5}\binom{10}{2p}$ et $T=\sum_{p=0}^{4}\binom{10}{2p+1}$. La somme de tous les coefficients vaut $S+T=2^{10}$.
**Étape 2 — Utiliser la somme alternée.**
En développant $(1-1)^{10}$, on obtient $S-T=\sum_{k=0}^{10}(-1)^k\binom{10}{k}=0$. Donc $S=T$.
**Étape 3 — Résoudre.**
Ainsi $2S=2^{10}$, d'où $S=2^9=512$. On peut vérifier avec les coefficients pairs : $1+45+210+210+45+1=512$.

> **Conclusion.** La réponse est $\boxed{512}$.`,
    r`**Étape 1 — Factoriser le produit.**
On reconnaît $(1+x)^5(1-x)^5=\bigl((1+x)(1-x)\bigr)^5=(1-x^2)^5$.
**Étape 2 — Développer en puissances de $x^2$.**
Par la formule du binôme, $(1-x^2)^5=\sum_{k=0}^{5}\binom{5}{k}(-1)^k x^{2k}$.
**Étape 3 — Identifier le coefficient de $x^4$.**
Le terme en $x^4$ correspond à $2k=4$, soit $k=2$. Son coefficient est $\binom{5}{2}(-1)^2=10$. La proposition B est correcte ; A oublie un facteur, C est l'opposé, D est nul.

> **Conclusion.** La bonne réponse est la proposition B : « $10$ ».`,
    r`**Étape 1 — Rappeler la bonne identité.**
Pour tout entier $n\ge1$, on a $\sum_{k=0}^{n}k\binom{n}{k}=n2^{n-1}$ et non $n2^n$.
**Étape 2 — Donner un contre-exemple.**
Pour $n=1$, le membre de gauche vaut $0\times\binom{1}{0}+1\times\binom{1}{1}=1$, tandis que $n2^n=1\times2=2$. L'égalité annoncée est donc fausse.
**Étape 3 — Justifier la bonne formule.**
On utilise $k\binom{n}{k}=n\binom{n-1}{k-1}$, puis la somme des coefficients de la ligne $n-1$ vaut $2^{n-1}$. L'erreur consistait à ne pas diviser par $2$ la puissance de $2$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : on a l'identité $\sum_{k=0}^{n}k\binom{n}{k}=n2^{n-1}$, obtenue en écrivant $k\binom{n}{k}=n\binom{n-1}{k-1}$ puis en sommant. A est vraie. B : $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=(1-1)^n=0$ pour $n\ge1$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : la somme des coefficients pairs $S$ et celle des coefficients impairs $T$ vérifient $S+T=2^n$ et $S-T=0$, donc $S=2^{n-1}$ pour $n\ge1$. C est vraie. D : $\binom{n+1}{k+1}=\frac{(n+1)!}{(k+1)!(n-k)!}$ n'est pas égal en général à $\binom{n}{k}$ ; par exemple $\binom{3}{1}=3$ alors que $\binom{4}{2}=6$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n\ge1$, $\sum_{k=0}^{n}k\binom{n}{k}=n2^{n-1}$. », la proposition B : « Pour tout entier $n\ge1$, $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$. » et la proposition C : « Pour tout entier $n\ge1$, la somme des coefficients de rang pair $\sum_{p}\binom{n}{2p}$ vaut $2^{n-1}$. ».`,
  ],
  "exp-complexes-algebrique-p10-s4": [
    r`**Étape 1 — Appliquer la formule du binôme.**
Pour $n=3$, $(z+w)^3=\sum_{k=0}^{3}\binom{3}{k}z^kw^{3-k}$. Les coefficients binomiaux sont $\binom{3}{0}=1$, $\binom{3}{1}=3$, $\binom{3}{2}=3$ et $\binom{3}{3}=1$.
**Étape 2 — Développer.**
On obtient $(z+w)^3=z^3+3z^2w+3zw^2+w^3$. Tous les signes sont positifs puisque les termes s'additionnent.
**Étape 3 — Éliminer les autres propositions.**
B comporte un signe moins erroné sur $w^3$, C omet les coefficients $3$ et D utilise des coefficients $2$ au lieu de $3$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $z^3+3z^2w+3zw^2+w^3$ ».`,
    r`**Étape 1 — Développer $(1+i)^3$.**
$(1+i)^3=1^3+3\times1^2\times i+3\times1\times i^2+i^3=1+3i+3i^2+i^3$. Les coefficients $1,3,3,1$ proviennent de la ligne $3$ du triangle de Pascal.
**Étape 2 — Simplifier avec $i^2=-1$ et $i^3=-i$.**
On obtient $1+3i-3-i=-2+2i$. Les parties réelle et imaginaire se regroupent séparément.
**Étape 3 — Lire la partie imaginaire.**
Dans $-2+2i$, la partie réelle vaut $-2$ et la partie imaginaire vaut $2$. La question demande la partie imaginaire, donc la réponse est $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Pour tous complexes $z$ et $w$ et tout entier $n\ge0$, la formule du binôme de Newton donne $(z+w)^n=\sum_{k=0}^{n}\binom{n}{k}z^kw^{n-k}$.
**Étape 2 — Reconnaître la bonne expression.**
Le terme d'indice $k$ contient $z$ à la puissance $k$ et $w$ à la puissance $n-k$, avec le coefficient $\binom{n}{k}$. La somme commence à $k=0$ et va jusqu'à $n$.
**Étape 3 — Éliminer les autres propositions.**
A donne le même exposant $k$ à $z$ et $w$, C donne le même exposant $n-k$ aux deux, D omet le terme $k=0$ qui vaut $w^n$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\sum_{k=0}^n \binom{n}{k}z^k w^{n-k}$ ».`,
    r`**Étape 1 — Développer par le binôme.**
$(z+w)^n=\sum_{k=0}^{n}\binom{n}{k}z^kw^{n-k}$. Chaque terme est obtenu en choisissant $k$ facteurs $z$ parmi les $n$ facteurs du produit.
**Étape 2 — Identifier le coefficient.**
Le terme en $z^kw^{n-k}$ a précisément pour coefficient $\binom{n}{k}$, nombre de façons de choisir les $k$ facteurs $z$.
**Étape 3 — Conclure.**
L'affirmation correspond exactement à la formule du binôme de Newton, valable pour tous complexes $z$ et $w$. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Repérer les exposants.**
Dans $(z+w)^5$, le terme général est $\binom{5}{k}z^kw^{5-k}$. Pour obtenir $z^3w^2$, on prend $k=3$ et $5-k=2$.
**Étape 2 — Calculer le coefficient.**
Le coefficient est $\binom{5}{3}=\frac{5!}{3!\,2!}=\frac{120}{6\times2}=10$. Par symétrie, on aurait aussi pu écrire $\binom{5}{2}=10$.
**Étape 3 — Vérifier.**
Le terme correspondant est $10z^3w^2$. Le coefficient demandé est donc $10$, et non l'exposant $3$ ou $5$.

> **Conclusion.** La réponse est $\boxed{10}$.`,
    r`**Étape 1 — Développer le cube.**
$(1+i)^3=1+3i+3i^2+i^3$. Les coefficients $1,3,3,1$ viennent de la ligne $3$ du triangle de Pascal.
**Étape 2 — Simplifier.**
Comme $i^2=-1$ et $i^3=-i$, on obtient $1+3i-3-i=-2+2i$.
**Étape 3 — Comparer aux propositions.**
A $2+2i$ a une partie réelle erronée, B $-2-2i$ a une partie imaginaire erronée, D $2-2i$ change les deux signes. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $-2+2i$ ».`,
    r`**Étape 1 — Écrire le développement.**
$(1+i\sqrt3)^3=1+3(i\sqrt3)+3(i\sqrt3)^2+(i\sqrt3)^3$.
**Étape 2 — Calculer les puissances de $i\sqrt3$.**
On a $(i\sqrt3)^2=i^2\times3=-3$ et $(i\sqrt3)^3=(i\sqrt3)(-3)=-3i\sqrt3$. Donc le développement devient $1+3i\sqrt3+3(-3)-3i\sqrt3=1-9=-8$.
**Étape 3 — Conclure.**
Les termes imaginaires $3i\sqrt3$ et $-3i\sqrt3$ s'annulent : le résultat est bien le réel $-8$.

> **Conclusion.** La réponse est $\boxed{-8}$.`,
    r`**Étape 1 — Séparer les termes d'indice pair.**
$(1+i)^4=\sum_{k=0}^{4}\binom{4}{k}i^k$. Les puissances paires de $i$ donnent un réel : $i^{2p}=(-1)^p$. Ainsi $\operatorname{Re}((1+i)^4)=\sum_{p}(-1)^p\binom{4}{2p}$.
**Étape 2 — Calculer la somme.**
$\operatorname{Re}((1+i)^4)=\binom{4}{0}-\binom{4}{2}+\binom{4}{4}=1-6+1=-4$.
**Étape 3 — Vérifier directement.**
$(1+i)^2=2i$, donc $(1+i)^4=(2i)^2=-4$. La proposition A est correcte ; B $0$ est la partie imaginaire, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Utiliser la formule du binôme ou les puissances.**
On peut écrire $(1+i)^4=\binom{4}{0}+\binom{4}{1}i+\binom{4}{2}i^2+\binom{4}{3}i^3+\binom{4}{4}i^4$.
**Étape 2 — Simplifier les puissances de $i$.**
Avec $i^2=-1$, $i^3=-i$, $i^4=1$, on obtient $1+4i-6-4i+1=-4$.
**Étape 3 — Conclure.**
Le calcul direct $(1+i)^2=2i$ puis $(2i)^2=-4$ confirme le résultat. L'égalité $(1+i)^4=-4$ est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $(1+i)^4$.**
On sait que $(1+i)^2=1+2i+i^2=2i$. En élevant encore au carré, $(1+i)^4=(2i)^2=4i^2=-4$.
**Étape 2 — Écrire sous forme algébrique.**
Le nombre $-4$ s'écrit $-4+0i$. Sa partie réelle est $-4$ et sa partie imaginaire est $0$.
**Étape 3 — Vérifier avec la somme des termes impairs.**
D'après le binôme de Newton, la partie imaginaire vaut $\binom{4}{1}-\binom{4}{3}=4-4=0$. La réponse est bien $0$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser une puissance intermédiaire.**
On calcule d'abord $(1+i)^2=1+2i+i^2=2i$. Cette étape simplifie beaucoup le calcul d'une puissance élevée.
**Étape 2 — Élever au cube.**
$(1+i)^6=\bigl((1+i)^2\bigr)^3=(2i)^3=8i^3$. Or $i^3=i^2\times i=-i$, donc le résultat est imaginaire pur.
**Étape 3 — Conclure et éliminer.**
Ainsi $(1+i)^6=-8i$. A $-8$ et B $8$ sont réels, C $8i$ est l'opposé du bon résultat. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-8i$ ».`,
    r`**Étape 1 — Appliquer le binôme à $(1+2x)^5$.**
$(1+2x)^5=\sum_{k=0}^{5}\binom{5}{k}1^{5-k}(2x)^k=\sum_{k=0}^{5}\binom{5}{k}2^kx^k$.
**Étape 2 — Repérer le terme en $x^4$.**
Le terme en $x^4$ correspond à $k=4$. Son coefficient est $\binom{5}{4}2^4$.
**Étape 3 — Calculer.**
$\binom{5}{4}=5$ et $2^4=16$, donc le coefficient vaut $5\times16=80$. Le terme correspondant est $80x^4$.

> **Conclusion.** La réponse est $\boxed{80}$.`,
    r`**Étape 1 — Calculer $(1+i)^4$.**
On a $(1+i)^2=2i$, d'où $(1+i)^4=(2i)^2=-4$.
**Étape 2 — Multiplier par $1+i$.**
$(1+i)^5=(1+i)^4(1+i)=-4(1+i)=-4-4i$.
**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $-4-4i$ est $-4$. On peut aussi écrire $\operatorname{Im}((1+i)^5)=\binom{5}{1}-\binom{5}{3}+\binom{5}{5}=5-10+1=-4$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $-4$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A est l'énoncé même de la formule du binôme de Newton pour $z,w$ complexes et $n\ge0$. A est vraie. B est le cas $n=3$, avec les coefficients $1,3,3,1$. B est vraie. C : dans le terme d'indice $k$, le coefficient est bien $\binom{n}{k}$. C est vraie.
**Étape 2 — Réfuter D.**
La démonstration par récurrence utilise seulement la commutativité et la distributivité des opérations. Elle reste valable pour $z$ et $w$ complexes, et même dans tout anneau où ils commutent. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous complexes $z$ et $w$ et tout entier $n\ge0$, $(z+w)^n=\sum_{k=0}^{n}\binom{n}{k}z^kw^{n-k}$. », la proposition B : « Pour $n=3$, $(z+w)^3=z^3+3z^2w+3zw^2+w^3$. » et la proposition C : « Dans $(z+w)^n$, le coefficient de $z^kw^{n-k}$ est $\binom{n}{k}$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $(1+i)^2=2i$, donc $(1+i)^4=(2i)^2=-4$. A est vraie. B : $(1+i)^3=1+3i+3i^2+i^3=1+3i-3-i=-2+2i$. B est vraie.
**Étape 2 — Réfuter C et vérifier D.**
C : $(1+i)^6=(1+i)^4(1+i)^2=(-4)(2i)=-8i\ne8i$. C est fausse. D : $(1+i\sqrt3)^3=1+3i\sqrt3-9-3i\sqrt3=-8$. D est vraie.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(1+i)^4=-4$. », la proposition B : « $(1+i)^3=-2+2i$. » et la proposition D : « $(1+i\sqrt3)^3=-8$. ».`,
    r`**Étape 1 — Reconnaître la formule du binôme.**
En posant $z=1$ et $w=2$ dans $(z+w)^n=\sum_{k=0}^{n}\binom{n}{k}z^kw^{n-k}$, on obtient $(1+2)^n=\sum_{k=0}^{n}\binom{n}{k}1^k2^{n-k}$.
**Étape 2 — Adapter l'indice.**
Par symétrie $\binom{n}{k}=\binom{n}{n-k}$, en posant $j=n-k$ on obtient $\sum_{k=0}^{n}\binom{n}{k}2^{n-k}=\sum_{j=0}^{n}\binom{n}{j}2^j$. La somme demandée vaut donc $(1+2)^n=3^n$.
**Étape 3 — Éliminer les autres propositions.**
B $2^n$ correspondrait à $\sum\binom{n}{k}$, C et D sont fausses. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $3^n$ ».`,
    r`**Étape 1 — Reconnaître une puissance.**
Par la formule du binôme de Newton, $\sum_{k=0}^{10}\binom{10}{k}i^k=(1+i)^{10}$.
**Étape 2 — Calculer $(1+i)^{10}$.**
On a $(1+i)^2=2i$, donc $(1+i)^{10}=\bigl((1+i)^2\bigr)^5=(2i)^5=2^5i^5=32i$, car $i^5=i$.
**Étape 3 — Lire la partie imaginaire.**
Le nombre $32i$ s'écrit $0+32i$. Sa partie imaginaire est $32$, sa partie réelle est $0$. La réponse demandée est donc $32$.

> **Conclusion.** La réponse est $\boxed{32}$.`,
    r`**Étape 1 — Écrire le trinôme comme un binôme.**
Posons $z=1+x$ et $w=x^2$. Alors $(1+x+x^2)^5=\sum_{j=0}^{5}\binom{5}{j}(1+x)^{5-j}x^{2j}$.
**Étape 2 — Chercher les termes de degré $4$.**
Dans le terme d'indice $j$, il faut choisir $x^{4-2j}$ dans $(1+x)^{5-j}$, ce qui n'est possible que pour $j=0,1,2$.
**Étape 3 — Additionner les contributions.**
Pour $j=0$ : $\binom{5}{0}\binom{5}{4}=5$. Pour $j=1$ : $\binom{5}{1}\binom{4}{2}=5\times6=30$. Pour $j=2$ : $\binom{5}{2}\binom{3}{0}=10$. Le total vaut $5+30+10=45$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $45$ ».`,
    r`**Étape 1 — Écrire $(1+i)^n$ sous forme trigonométrique.**
On a $1+i=\sqrt2\,e^{i\pi/4}$, donc $(1+i)^n=(\sqrt2)^n e^{in\pi/4}$.
**Étape 2 — Exprimer la partie imaginaire.**
$\operatorname{Im}((1+i)^n)=(\sqrt2)^n\sin\left(\frac{n\pi}{4}\right)$.
**Étape 3 — Conclure.**
Cette partie imaginaire est nulle si et seulement si $\sin\left(\frac{n\pi}{4}\right)=0$, c'est-à-dire $\frac{n\pi}{4}\in\pi\mathbb Z$, soit $n$ multiple de $4$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
En développant $(1+i)^n=\sum_{k=0}^{n}\binom{n}{k}i^k$, les termes d'indice pair $k=2p$ donnent $i^{2p}=(-1)^p$, d'où $\operatorname{Re}((1+i)^n)=\sum_{p}(-1)^p\binom{n}{2p}$. A est vraie. Les termes d'indice impair $k=2p+1$ donnent $i^{2p+1}=(-1)^p i$, d'où $\operatorname{Im}((1+i)^n)=\sum_{p}(-1)^p\binom{n}{2p+1}$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $(1+i)^4=-4$, donc $(1+i)^8=(-4)^2=16$. C est vraie. D : $(1+i)^n$ est réel si et seulement si sa partie imaginaire est nulle, c'est-à-dire si $n$ est multiple de $4$ et non de $2$ ; par exemple $n=2$ donne $(1+i)^2=2i$, non réel. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n\ge1$, $\operatorname{Re}((1+i)^n)=\sum_{p}(-1)^p\binom{n}{2p}$. », la proposition B : « Pour tout entier $n\ge1$, $\operatorname{Im}((1+i)^n)=\sum_{p}(-1)^p\binom{n}{2p+1}$. » et la proposition C : « $(1+i)^8=16$. ».`,
  ],
  "exp-complexes-algebrique-p10-s5": [
    r`**Étape 1 — Calculer le module.**
Pour $z=1+i$, on a $|z|=\sqrt{1^2+1^2}=\sqrt2$.
**Étape 2 — Déterminer un argument.**
On met le module en facteur : $z=\sqrt2\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=\sqrt2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$. Un argument est donc $\frac{\pi}{4}$.
**Étape 3 — Écrire la forme exponentielle et éliminer.**
Ainsi $z=\sqrt2 e^{i\pi/4}$. A utilise le module $2$, C l'argument $\pi/2$, D le module $1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt2 e^{i\pi/4}$ ».`,
    r`**Étape 1 — Rappeler la formule du module.**
Pour $z=a+ib$ avec $a,b$ réels, on a $|z|=\sqrt{a^2+b^2}$, donc $|z|^2=a^2+b^2$. De plus, pour tout réel $\theta$, $|e^{i\theta}|=1$.
**Étape 2 — Calculer pour $z=1+i$.**
Ici $a=1$ et $b=1$, donc $|1+i|^2=1^2+1^2=2$. On peut vérifier avec $1+i=\sqrt2 e^{i\pi/4}$ : $|1+i|^2=(\sqrt2)^2|e^{i\pi/4}|^2=2$.
**Étape 3 — Conclure.**
Le module vaut $\sqrt2$ et son carré vaut $2$. La réponse est donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le module de $z=\sqrt3+i$.**
$|z|=\sqrt{(\sqrt3)^2+1^2}=\sqrt{3+1}=\sqrt4=2$.
**Étape 2 — Déterminer l'argument.**
On écrit $z=2\left(\frac{\sqrt3}{2}+\frac12 i\right)$. On reconnaît $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ et $\sin\frac{\pi}{6}=\frac12$. Donc un argument est $\frac{\pi}{6}$.
**Étape 3 — Conclure et éliminer.**
Ainsi $z=2e^{i\pi/6}$. A utilise l'argument $\pi/3$, B le module $1$, D le module $\sqrt2$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2e^{i\pi/6}$ ».`,
    r`**Étape 1 — Appliquer la définition de l'exponentielle complexe.**
Pour tout réel $\theta$, on pose $e^{i\theta}=\cos\theta+i\sin\theta$. Ici $\theta=\pi$.
**Étape 2 — Calculer.**
$e^{i\pi}=\cos\pi+i\sin\pi=-1+i\times0=-1$. Le résultat est le réel $-1$.
**Étape 3 — Conclure.**
L'égalité $e^{i\pi}=-1$ est donc vraie ; c'est la célèbre identité d'Euler. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire en forme algébrique.**
$z=2e^{i\pi/3}=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$.
**Étape 2 — Remplacer les valeurs trigonométriques.**
Comme $\cos\frac{\pi}{3}=\frac12$ et $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$, on obtient $z=2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3$.
**Étape 3 — Lire la partie réelle.**
Dans $1+i\sqrt3$, la partie réelle est $1$ et la partie imaginaire vaut $\sqrt3$. La partie réelle demandée est donc $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la multiplication des exponentielles.**
Pour tous réels $\theta$ et $\theta'$, $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$. Ici $z=e^{i\pi/6}$ et $w=e^{i\pi/3}$.
**Étape 2 — Additionner les arguments.**
$zw=e^{i(\pi/6+\pi/3)}=e^{i(\pi/6+2\pi/6)}=e^{i\pi/2}$.
**Étape 3 — Évaluer et éliminer.**
Or $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$. B donne $-i$, C $1$, D $-1$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $i$ ».`,
    r`**Étape 1 — Utiliser la multiplicativité du module.**
Pour tout entier $n\ge1$, $|z^n|=|z|^n$. Donc $|(1+i)^8|=|1+i|^8$.
**Étape 2 — Calculer la puissance.**
$|1+i|=\sqrt2$, donc $|(1+i)^8|=(\sqrt2)^8=2^4=16$. Comme $(1+i)^8$ est réel positif, sa valeur est $16$.
**Étape 3 — Vérifier par les arguments.**
$1+i=\sqrt2 e^{i\pi/4}$, donc $(1+i)^8=(\sqrt2)^8e^{8i\pi/4}=16e^{2i\pi}=16$. La réponse est bien $16$.

> **Conclusion.** La réponse est $\boxed{16}$.`,
    r`**Étape 1 — Calculer le conjugué du module.**
Le module $2$ est un réel, donc son conjugué est $2$ lui-même. Le conjugué de $e^{i\theta}$ est $e^{-i\theta}$.
**Étape 2 — Appliquer au produit.**
On a $z=2e^{i\theta}=2(\cos\theta+i\sin\theta)$. Donc $\overline z=2(\cos\theta-i\sin\theta)=2e^{-i\theta}$.
**Étape 3 — Éliminer les autres propositions.**
A redonne $z$, B et D changent le signe du module, ce qui est faux puisque $|z|=2>0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2e^{-i\theta}$ ».`,
    r`**Étape 1 — Écrire le conjugué en forme exponentielle.**
Soit $z=re^{i\theta}$ avec $r>0$. Alors $z=r(\cos\theta+i\sin\theta)$ et $\overline z=r(\cos\theta-i\sin\theta)=re^{-i\theta}$.
**Étape 2 — Identifier un argument.**
Le module de $\overline z$ est $r>0$ et un argument est $-\theta$. Ainsi $\arg(\overline z)\equiv-\theta\pmod{2\pi}$.
**Étape 3 — Conclure.**
La conjugaison se traduit géométriquement par la symétrie par rapport à l'axe réel et change l'argument en son opposé. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $\sqrt3+i$ en forme exponentielle.**
On a $|\sqrt3+i|=\sqrt{3+1}=2$ et $\sqrt3+i=2\left(\frac{\sqrt3}{2}+\frac12 i\right)=2(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6})=2e^{i\pi/6}$.
**Étape 2 — Élever à la puissance six.**
$(\sqrt3+i)^6=2^6e^{6i\pi/6}=64e^{i\pi}$. Les modules s'élèvent à la puissance six et les arguments sont multipliés par six.
**Étape 3 — Évaluer.**
Comme $e^{i\pi}=-1$, on obtient $(\sqrt3+i)^6=-64$. C'est un réel négatif, de module $64$.

> **Conclusion.** La réponse est $\boxed{-64}$.`,
    r`**Étape 1 — Passer à la forme exponentielle.**
Posons $z=\cos\theta+i\sin\theta=e^{i\theta}$. Alors $z^3=e^{3i\theta}$.
**Étape 2 — Appliquer la formule de Moivre.**
$e^{3i\theta}=\cos(3\theta)+i\sin(3\theta)$. Donc $(\cos\theta+i\sin\theta)^3=\cos(3\theta)+i\sin(3\theta)$.
**Étape 3 — Éliminer les autres propositions.**
A change le signe du sinus, B confond $3\theta$ et $\theta^3$, C multiplie par $3$ au lieu d'élever à la puissance. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos(3\theta)+i\sin(3\theta)$ ».`,
    r`**Étape 1 — Écrire $z$ en forme exponentielle.**
Le module vaut $2$ et un argument vaut $\frac{\pi}{3}$, donc $z=2e^{i\pi/3}$. C'est la forme $z=re^{i\theta}$ avec $r=2$ et $\theta=\frac{\pi}{3}$.
**Étape 2 — Élever au cube.**
$z^3=2^3e^{3i\pi/3}=8e^{i\pi}$. Le module est élevé au cube et l'argument est multiplié par $3$.
**Étape 3 — Lire la partie réelle.**
Comme $e^{i\pi}=-1$, on a $z^3=-8$. Sa partie réelle est donc $-8$ et sa partie imaginaire $0$, donc la réponse est $-8$.

> **Conclusion.** La réponse est $\boxed{-8}$.`,
    r`**Étape 1 — Utiliser la formule d'Euler.**
$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$. En élevant au cube, $\cos^3\theta=\frac{(e^{i\theta}+e^{-i\theta})^3}{8}$.
**Étape 2 — Développer le cube.**
$(e^{i\theta}+e^{-i\theta})^3=e^{3i\theta}+3e^{i\theta}+3e^{-i\theta}+e^{-3i\theta}=2\cos(3\theta)+6\cos\theta$.
**Étape 3 — Conclure et éliminer.**
En divisant par $8$ : $\cos^3\theta=\frac{\cos3\theta+3\cos\theta}{4}$. B et C ont un signe erroné, D oublie le terme $3\cos\theta$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\cos3\theta+3\cos\theta}{4}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $|zz'|=|z||z'|$ et les arguments s'additionnent, donc $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$. A est vraie. B : le conjugué a le même module et un argument opposé, donc $\arg(\overline z)\equiv-\arg(z)\pmod{2\pi}$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $e^{i\theta}$ est de module $1$, donc $|(e^{i\theta})^n|=1$ et l'argument est multiplié par $n$ : $(e^{i\theta})^n=e^{in\theta}$. C est vraie. D : la bonne règle est $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$, et non $e^{i\theta\theta'}$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous complexes non nuls $z$ et $z'$, $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$. », la proposition B : « Pour tout complexe non nul $z$, $\arg(\overline z)\equiv-\arg(z)\pmod{2\pi}$. » et la proposition C : « Pour tout réel $\theta$ et tout entier $n$, $(e^{i\theta})^n=e^{in\theta}$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $1+i=\sqrt2\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=\sqrt2 e^{i\pi/4}$. A est vraie. B : $(1+i)^8=(\sqrt2)^8e^{8i\pi/4}=16e^{2i\pi}=16$. B est vraie.
**Étape 2 — Réfuter C et vérifier D.**
C : $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i\ne-1$. C est fausse. D : $\sqrt3+i=2e^{i\pi/6}$, donc $(\sqrt3+i)^6=64e^{i\pi}=-64$. D est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1+i=\sqrt2 e^{i\pi/4}$. », la proposition B : « $(1+i)^8=16$. » et la proposition D : « $(\sqrt3+i)^6=-64$. ».`,
    r`**Étape 1 — Écrire $\frac{\pi}{12}$ comme différence.**
On a $\frac{\pi}{12}=\frac{\pi}{3}-\frac{\pi}{4}$. Donc $\cos\frac{\pi}{12}=\cos\left(\frac{\pi}{3}-\frac{\pi}{4}\right)$.
**Étape 2 — Appliquer la formule d'addition.**
$\cos(a-b)=\cos a\cos b+\sin a\sin b$, donc $\cos\frac{\pi}{12}=\cos\frac{\pi}{3}\cos\frac{\pi}{4}+\sin\frac{\pi}{3}\sin\frac{\pi}{4}$.
**Étape 3 — Calculer.**
On obtient $\frac12\times\frac{\sqrt2}{2}+\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}=\frac{\sqrt2+\sqrt6}{4}=\frac{\sqrt6+\sqrt2}{4}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Passer par une racine cinquième de l'unité.**
Posons $\omega=e^{2i\pi/5}$. Alors $\omega^5=1$ et $\omega\ne1$, donc $1+\omega+\omega^2+\omega^3+\omega^4=\frac{1-\omega^5}{1-\omega}=0$.
**Étape 2 — Grouper les termes conjugués.**
On a $\omega^4=\overline\omega$ et $\omega^3=\overline{\omega^2}$. Donc $\omega+\omega^4=2\cos\frac{2\pi}{5}$ et $\omega^2+\omega^3=2\cos\frac{4\pi}{5}$.
**Étape 3 — Prendre la partie réelle.**
L'égalité devient $1+2S=0$, donc $S=-\frac12=-0.5$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Écrire le sinus avec les exponentielles.**
$\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$, donc $\sin^4\theta=\frac{(e^{i\theta}-e^{-i\theta})^4}{(2i)^4}=\frac{(e^{i\theta}-e^{-i\theta})^4}{16}$.
**Étape 2 — Développer le numérateur.**
$(e^{i\theta}-e^{-i\theta})^4=e^{4i\theta}-4e^{2i\theta}+6-4e^{-2i\theta}+e^{-4i\theta}=2\cos(4\theta)-8\cos(2\theta)+6$.
**Étape 3 — Diviser par $16$ et conclure.**
On obtient $\sin^4\theta=\frac{2\cos4\theta-8\cos2\theta+6}{16}=\frac{\cos4\theta-4\cos2\theta+3}{8}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\cos4\theta-4\cos2\theta+3}{8}$ ».`,
    r`**Étape 1 — Appliquer les formules d'Euler.**
On sait que $e^{i\theta}=\cos\theta+i\sin\theta$ et $e^{-i\theta}=\cos\theta-i\sin\theta$.
**Étape 2 — Additionner.**
En additionnant, les termes en $\sin\theta$ s'annulent : $e^{i\theta}+e^{-i\theta}=2\cos\theta$.
**Étape 3 — Conclure.**
L'expression $2i\sin\theta$ est au contraire égale à $e^{i\theta}-e^{-i\theta}$, pas à la somme. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : de $\sin3\theta=3\sin\theta-4\sin^3\theta$, on tire $4\sin^3\theta=3\sin\theta-\sin3\theta$, donc $\sin^3\theta=\frac{3\sin\theta-\sin3\theta}{4}$. A est vraie. B : de même, $\cos3\theta=4\cos^3\theta-3\cos\theta$ donne $\cos^3\theta=\frac{\cos3\theta+3\cos\theta}{4}$. B est vraie.
**Étape 2 — Réfuter C et vérifier D.**
C : la formule correcte est $\sin^2\theta=\frac{1-\cos2\theta}{2}$, et non $\frac{1+\cos2\theta}{2}$ ; par exemple pour $\theta=\frac{\pi}{2}$, $\sin^2\theta=1$ alors que $\frac{1+\cos\pi}{2}=0$. C est fausse. D : $\cos^2\theta=\frac{1+\cos2\theta}{2}$ est la formule de linéarisation du cosinus au carré. D est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $\theta$, $\sin^3\theta=\frac{3\sin\theta-\sin3\theta}{4}$. », la proposition B : « Pour tout réel $\theta$, $\cos^3\theta=\frac{\cos3\theta+3\cos\theta}{4}$. » et la proposition D : « Pour tout réel $\theta$, $\cos^2\theta=\frac{1+\cos2\theta}{2}$. ».`,
  ],
  "exp-complexes-algebrique-p10-s6": [
    r`**Étape 1 — Rappeler la forme des racines $n$-ièmes de l'unité.**
Pour $n\ge2$, les solutions de $z^n=1$ sont les nombres $\omega_k=e^{2ik\pi/n}$ pour $k=0,1,\dots,n-1$. Il y en a exactement $n$.
**Étape 2 — Appliquer à $n=3$.**
On obtient $\omega_0=1$, $\omega_1=e^{2i\pi/3}$ et $\omega_2=e^{4i\pi/3}$. Ce sont trois nombres complexes distincts.
**Étape 3 — Conclure et éliminer.**
L'équation $z^3=1$ admet donc $3$ solutions dans $\mathbb C$. A, B et D proposent respectivement $1$, $2$ et $6$ solutions. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ solutions ».`,
    r`**Étape 1 — Utiliser la définition de l'exponentielle complexe.**
Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$, donc $|e^{i\theta}|^2=\cos^2\theta+\sin^2\theta=1$.
**Étape 2 — Appliquer avec $\theta=\frac{2\pi}{5}$.**
On a $\left|e^{2i\pi/5}\right|^2=1$. Comme le module est positif, $\left|e^{2i\pi/5}\right|=1$.
**Étape 3 — Interpréter.**
Le point d'affixe $e^{2i\pi/5}$ appartient au cercle unité. C'est cohérent avec le fait que toute racine de l'unité a pour module $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule des racines $n$-ièmes.**
Pour $n=4$, les solutions de $z^4=1$ sont $\omega_k=e^{2ik\pi/4}=e^{ik\pi/2}$ avec $k=0,1,2,3$.
**Étape 2 — Calculer les quatre valeurs.**
$\omega_0=e^0=1$, $\omega_1=e^{i\pi/2}=i$, $\omega_2=e^{i\pi}=-1$ et $\omega_3=e^{3i\pi/2}=-i$.
**Étape 3 — Conclure et éliminer.**
L'ensemble des solutions est $\{1,i,-1,-i\}$. A oublie $i$ et $-i$, C oublie $-1$ et $-i$, D oublie $-i$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1,i,-1,-i\}$ ».`,
    r`**Étape 1 — Écrire une racine $n$-ième sous forme polaire.**
Soit $z$ tel que $z^n=1$. On peut écrire $z=re^{i\theta}$ avec $r\ge0$ et $\theta\in\mathbb R$. Alors $z^n=r^ne^{in\theta}=1$.
**Étape 2 — Identifier module et argument.**
Le module de $r^ne^{in\theta}$ est $r^n$, celui de $1$ est $1$. Donc $r^n=1$, ce qui donne $r=1$ puisque $r\ge0$.
**Étape 3 — Conclure.**
Toutes les racines $n$-ièmes de l'unité sont sur le cercle unité et ont pour module $1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $j$ sous forme algébrique.**
$j=e^{2i\pi/3}=\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}$.
**Étape 2 — Remplacer les valeurs trigonométriques.**
On sait que $\cos\frac{2\pi}{3}=-\frac12$ et $\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$. Donc $j=-\frac12+i\frac{\sqrt3}{2}$.
**Étape 3 — Lire la partie réelle.**
La partie réelle de $j$ est $-\frac12=-0.5$. La partie imaginaire vaut $\frac{\sqrt3}{2}$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
$1+j+j^2=\sum_{k=0}^{2}j^k$. Or $j=e^{2i\pi/3}$ vérifie $j^3=e^{2i\pi}=1$ et $j\ne1$.
**Étape 2 — Appliquer la formule de la somme géométrique.**
$1+j+j^2=\frac{1-j^3}{1-j}=\frac{1-1}{1-j}=0$.
**Étape 3 — Éliminer les autres propositions.**
La somme vaut $0$, et non $1$, $j$ ou $3$. On retrouve que les affixes $1$, $j$, $j^2$ ont pour somme nulle. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Écrire les racines huitièmes.**
Les racines $8$-ièmes de l'unité sont $\omega_k=e^{2ik\pi/8}=e^{ik\pi/4}$ pour $k=0,1,\dots,7$.
**Étape 2 — Chercher celles qui sont réelles.**
$\omega_k$ est réel si et seulement si $\sin\frac{k\pi}{4}=0$, c'est-à-dire $\frac{k\pi}{4}\equiv0\pmod{\pi}$, donc $k$ multiple de $4$. Parmi $0\le k\le7$, cela donne $k=0$ et $k=4$.
**Étape 3 — Conclure.**
On obtient $\omega_0=1$ et $\omega_4=e^{i\pi}=-1$, soit $2$ racines réelles.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Résoudre $z^n=1$ en forme exponentielle.**
Écrivons $z=re^{i\theta}$ avec $r>0$. Alors $z^n=r^ne^{in\theta}=1$, donc $r^n=1$ et $n\theta\equiv0\pmod{2\pi}$.
**Étape 2 — Expliciter les solutions.**
On a $r=1$ et $\theta\equiv\frac{2k\pi}{n}\pmod{2\pi}$. En prenant $k=0,1,\dots,n-1$, on obtient $n$ valeurs distinctes $\omega_k=e^{2ik\pi/n}$.
**Étape 3 — Éliminer les autres propositions.**
A remplace $2k$ par $k$, B échange $k$ et $n$, C divise l'angle par $2$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $e^{2ik\pi/n}$ ».`,
    r`**Étape 1 — Utiliser la somme géométrique.**
Posons $\omega=e^{2i\pi/n}$. Pour $n\ge2$, on a $\omega\ne1$ et $\omega^n=1$. La somme des racines est $S=\sum_{k=0}^{n-1}\omega^k$.
**Étape 2 — Calculer.**
$S=\frac{1-\omega^n}{1-\omega}=\frac{1-1}{1-\omega}=0$.
**Étape 3 — Conclure.**
La somme de toutes les racines $n$-ièmes de l'unité est donc nulle pour tout $n\ge2$. Géométriquement, le centre du polygone régulier est l'origine, ce qui correspond à une somme d'affixes nulle.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Expliciter $j$ et son conjugué.**
$j=e^{2i\pi/3}=-\frac12+i\frac{\sqrt3}{2}$ et $\overline j=e^{-2i\pi/3}=-\frac12-i\frac{\sqrt3}{2}$.
**Étape 2 — Additionner.**
$j+\overline j=\left(-\frac12+i\frac{\sqrt3}{2}\right)+\left(-\frac12-i\frac{\sqrt3}{2}\right)=-1$.
**Étape 3 — Vérifier avec la partie réelle.**
Pour tout complexe $z$, $z+\overline z=2\operatorname{Re}(z)$. Ici $\operatorname{Re}(j)=-\frac12$, donc $j+\overline j=2\times\left(-\frac12\right)=-1$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Reconnaître la somme des racines cinquièmes.**
$\omega=e^{2i\pi/5}$ vérifie $\omega^5=1$ et $\omega\ne1$. La somme $1+\omega+\omega^2+\omega^3+\omega^4$ est la somme de toutes les racines $5$-ièmes de l'unité.
**Étape 2 — Utiliser la formule géométrique.**
$1+\omega+\omega^2+\omega^3+\omega^4=\frac{1-\omega^5}{1-\omega}=\frac{1-1}{1-\omega}=0$.
**Étape 3 — Éliminer les autres propositions.**
La somme vaut $0$, et non $1$, $\omega$ ou $5$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Utiliser la somme totale.**
On sait que $1+\omega+\omega^2+\omega^3+\omega^4=0$ pour $\omega=e^{2i\pi/5}$.
**Étape 2 — Isoler la somme demandée.**
En retranchant $1$ des deux côtés, on obtient $\omega+\omega^2+\omega^3+\omega^4=-1$.
**Étape 3 — Vérifier par la somme géométrique.**
La somme demandée vaut aussi $\omega\frac{1-\omega^4}{1-\omega}$, et le calcul donne bien $-1$. Aucun des termes n'est à prendre séparément.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Simplifier la raison de la somme.**
On pose $\omega=e^{2i\pi/6}=e^{i\pi/3}$, donc $\omega^2=e^{2i\pi/3}=j$. Ainsi $\omega^2\ne1$ et $(\omega^2)^3=1$.
**Étape 2 — Regrouper les six termes.**
$\sum_{k=0}^{5}\omega^{2k}=\sum_{k=0}^{5}j^k$. Or $j^3=1$, donc $j^{k+3}=j^k$. La somme vaut $(1+j+j^2)+(1+j+j^2)=0+0=0$.
**Étape 3 — Conclure et éliminer.**
On peut aussi écrire $\sum_{k=0}^{5}(\omega^2)^k=\frac{1-(\omega^2)^6}{1-\omega^2}=0$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la forme des racines $n$-ièmes de l'unité $\omega_k=e^{2ik\pi/n}$, $k=0,\dots,n-1$. A est vraie. B est la somme géométrique $\frac{1-\omega^n}{1-\omega}=0$ pour $\omega=e^{2i\pi/n}\ne1$. B est vraie. C est le cas $n=4$ : les racines sont $1,i,-1,-i$. C est vraie.
**Étape 2 — Réfuter D.**
Pour $n=3$, la racine $j=e^{2i\pi/3}=-\frac12+i\frac{\sqrt3}{2}$ n'est pas réelle. Toutes les racines de l'unité ne sont donc pas réelles. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n\ge2$, les racines $n$-ièmes de l'unité sont les nombres $e^{2ik\pi/n}$ pour $k=0,\dots,n-1$. », la proposition B : « Pour tout entier $n\ge2$, la somme de toutes les racines $n$-ièmes de l'unité est nulle. » et la proposition C : « Les racines quatrièmes de l'unité sont $1$, $i$, $-1$ et $-i$. ».`,
    r`**Étape 1 — Calculer $j^2$ et $j^3$.**
$j=e^{2i\pi/3}$, donc $j^2=e^{4i\pi/3}=e^{-2i\pi/3}=\overline j$ et $j^3=e^{2i\pi}=1$.
**Étape 2 — Vérifier somme et module.**
$1+j+j^2=0$ d'après la somme des racines cubiques. De plus $|j|=|e^{2i\pi/3}|=1$.
**Étape 3 — Conclure.**
A est vraie, C est vraie, D est vraie. B est fausse car $j^3=1$ et non $-1$. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $j^2=\overline j$. », la proposition C : « $1+j+j^2=0$. » et la proposition D : « $|j|=1$. ».`,
    r`**Étape 1 — Factoriser le polynôme.**
Les racines $n$-ièmes de l'unité sont les racines du polynôme $z^n-1$, donc $z^n-1=\prod_{k=0}^{n-1}(z-\omega_k)$.
**Étape 2 — Évaluer en $z=0$.**
Le terme constant du membre de gauche vaut $-1$. Celui du membre de droite vaut $\prod_{k=0}^{n-1}(-\omega_k)=(-1)^n\prod_{k=0}^{n-1}\omega_k$. Donc $(-1)^n\prod\omega_k=-1$.
**Étape 3 — Isoler le produit.**
On obtient $\prod_{k=0}^{n-1}\omega_k=\frac{-1}{(-1)^n}=(-1)^{n+1}$. Pour $n=2$, le produit vaut $1\times(-1)=-1$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $(-1)^{n+1}$ ».`,
    r`**Étape 1 — Écrire les racines $2026$-ièmes.**
Les racines sont $\omega_k=e^{2ik\pi/2026}$ pour $k=0,1,\dots,2025$.
**Étape 2 — Caractériser les racines réelles.**
$\omega_k$ est réel si et seulement si $\sin\frac{2k\pi}{2026}=0$, c'est-à-dire $\frac{2k\pi}{2026}\equiv0\pmod{\pi}$. Cela équivaut à $\frac{k}{1013}$ entier, donc $k$ multiple de $1013$.
**Étape 3 — Compter dans l'intervalle.**
Parmi $0\le k\le2025$, les multiples de $1013$ sont $k=0$ et $k=1013$. On obtient $1$ et $e^{i\pi}=-1$, soit $2$ racines réelles.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Simplifier la puissance $\omega^4$.**
On a $\omega=e^{2i\pi/12}=e^{i\pi/6}$, donc $\omega^4=e^{4i\pi/6}=e^{2i\pi/3}=j$.
**Étape 2 — Réduire la somme.**
$\sum_{k=0}^{11}\omega^{4k}=\sum_{k=0}^{11}j^k$. Or $j^3=1$ et $1+j+j^2=0$, donc chaque bloc de trois termes consécutifs a une somme nulle. Il y a $12=4\times3$ termes, soit quatre blocs.
**Étape 3 — Conclure et vérifier.**
La somme vaut $4(1+j+j^2)=0$. On peut aussi écrire $\frac{1-j^{12}}{1-j}=\frac{1-1}{1-j}=0$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Exprimer la somme des carrés.**
Avec $\omega=e^{2i\pi/n}$, les racines sont $\omega^k$ pour $k=0,\dots,n-1$. La somme de leurs carrés est $S=\sum_{k=0}^{n-1}(\omega^2)^k$.
**Étape 2 — Chercher un contre-exemple.**
Pour $n=2$, les racines sont $1$ et $-1$. Leurs carrés valent $1$ et $1$, donc $S=1+1=2\ne0$.
**Étape 3 — Conclure.**
L'affirmation qui prétend que $S=0$ pour tout $n\ge2$ est donc fausse. En réalité, $S=0$ lorsque $n\ge3$ car $\omega^2\ne1$, et $S=n$ lorsque $n=2$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : les points d'affixe $e^{2ik\pi/n}$ sont régulièrement espacés sur le cercle unité, donc forment un polygone régulier à $n$ sommets. A est vraie. B : pour $\omega=e^{2i\pi/n}$ et $k_0$ non divisible par $n$, on a $\omega^{k_0}\ne1$ et $(\omega^{k_0})^n=1$, donc $\sum_{k=0}^{n-1}(\omega^{k_0})^k=\frac{1-(\omega^{k_0})^n}{1-\omega^{k_0}}=0$. B est vraie. C : pour $n=6$, la somme de toutes les racines sixièmes est nulle. C est vraie.
**Étape 2 — Réfuter D.**
D est fausse : le produit vaut $(-1)^{n+1}$, qui vaut $-1$ pour $n=2$, et non $1$. Par exemple les racines quatrièmes ont pour produit $1\times i\times(-1)\times(-i)=-1$.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n\ge2$, les racines $n$-ièmes de l'unité forment les sommets d'un polygone régulier inscrit dans le cercle unité. », la proposition B : « Pour tout entier $n\ge2$, tout entier $k_0$ non divisible par $n$ et $\omega=e^{2i\pi/n}$, on a $\sum_{k=0}^{n-1}(\omega^{k_0})^k=0$. » et la proposition C : « Pour $n=6$, la somme des racines sixièmes de l'unité est nulle. ».`,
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
  "exp-complexes-algebrique-p11-s0": [
    r`**Étape 1 — Identifier la partie réelle.** 
Dans l'écriture $z=a+ib$ avec $a,b\in\mathbb{R}$, la partie réelle est le nombre réel $a$ placé sans $i$.

**Étape 2 — Identifier la partie imaginaire.** 
La partie imaginaire est le nombre réel $b$ qui multiplie $i$. Pour $z=3-5i$, on a $a=3$ et $b=-5$.

**Étape 3 — Conclure.** 
Attention, la partie imaginaire est $-5$, et non $-5i$ : c'est un nombre réel. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\operatorname{Re}(z)=3$ et $\operatorname{Im}(z)=-5$ ».`,
    r`**Étape 1 — Additionner les parties réelles.** 
On a :
$$(2+3i)+(4-5i)=(2+4)+i(3-5).$$

**Étape 2 — Calculer.** 
$$(2+4)+i(3-5)=6-2i.$$

**Étape 3 — Lire la partie imaginaire.** 
La partie imaginaire de $6-2i$ est le coefficient de $i$, c'est-à-dire $-2$. On vérifie que la somme des parties imaginaires vaut bien $3+(-5)=-2$, et que la partie réelle est $2+4=6$ : l'écriture algébrique complète est donc cohérente.

> **Conclusion.** La partie imaginaire vaut $\boxed{-2}$.`,
    r`**Étape 1 — Rappeler l'unicité de la forme algébrique.** 
Tout nombre complexe s'écrit de manière unique $z=a+ib$ avec $a$ et $b$ réels.

**Étape 2 — Traduire l'égalité.** 
Si $a+ib=a'+ib'$, alors $(a-a')+i(b-b')=0$. La partie réelle et la partie imaginaire de ce nombre sont nulles, donc $a-a'=0$ et $b-b'=0$.

**Étape 3 — Conclure.** 
On obtient bien $a=a'$ et $b=b'$, et la réciproque est immédiate. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser le cycle des puissances de $i$.** 
On sait que $i^4=1$, donc $i^{4k+r}=i^r$ pour tout entier $k$ et tout reste $r\in\{0,1,2,3\}$. Les puissances de $i$ sont ainsi périodiques de période $4$.

**Étape 2 — Faire la division euclidienne de $2027$ par $4$.** 
On a $2027=4\times506+3$. Le reste est donc $3$.

**Étape 3 — Conclure.** 
Ainsi $i^{2027}=i^{4\times506+3}=(i^4)^{506}\times i^3=i^3=-i$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $-i$ ».`,
    r`**Étape 1 — Écrire la division par $4$.** 
On a $7=4\times1+3$. Seul le reste de la division euclidienne par $4$ intervient dans le calcul des puissances de $i$, donc :
$$i^7=i^{4+3}=i^4\times i^3=i^3.$$

**Étape 2 — Calculer $i^3$.** 
Comme $i^2=-1$ :
$$i^3=i^2\times i=-1\times i=-i.$$

**Étape 3 — Lire $b$.** 
Ainsi $i^7=0-i$, donc $a=0$ et $b=-1$. Le nombre $i^7$ est un imaginaire pur, et la valeur demandée est $b=-1$.

> **Conclusion.** On a $b=\boxed{-1}$.`,
    r`**Étape 1 — Développer en utilisant $i^2=-1$.** 
$$(2+i)(3-2i)=2\times3+2\times(-2i)+i\times3+i\times(-2i).$$

**Étape 2 — Simplifier.** 
$$(2+i)(3-2i)=6-4i+3i-2i^2=6-i+2=8-i.$$
La partie réelle vaut $6-(-2)=8$ et la partie imaginaire vaut $2\times(-2)+1\times3=-1$.

**Étape 3 — Conclure.** 
On peut aussi appliquer la formule $(a+ib)(c+id)=(ac-bd)+i(ad+bc)$ avec $a=2$, $b=1$, $c=3$, $d=-2$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $8-i$ ».`,
    r`**Étape 1 — Multiplier par le conjugué du dénominateur.** 
Le conjugué de $1+i$ est $1-i$, donc :
$$\frac{1}{1+i}=\frac{1-i}{(1+i)(1-i)}.$$

**Étape 2 — Calculer le dénominateur.** 
$$(1+i)(1-i)=1^2+1^2=2.$$
Donc :
$$\frac{1}{1+i}=\frac{1-i}{2}=\frac12-\frac12i.$$

**Étape 3 — Lire la partie imaginaire.** 
La partie imaginaire vaut $-\frac12=-0{,}5$. On peut vérifier le résultat en recalculant $(1+i)\left(\frac12-\frac12i\right)=1$.

> **Conclusion.** La partie imaginaire vaut $\boxed{-0.5}$.`,
    r`**Étape 1 — Multiplier par le conjugué du dénominateur.** 
Le conjugué de $3-i$ est $3+i$ :
$$\frac{1+2i}{3-i}=\frac{(1+2i)(3+i)}{3^2+1^2}.$$

**Étape 2 — Développer le numérateur.** 
$$(1+2i)(3+i)=3+i+6i+2i^2=3+7i-2=1+7i.$$

**Étape 3 — Diviser par $10$.** 
$$\frac{1+7i}{10}=\frac1{10}+\frac7{10}i=0{,}1+0{,}7i.$$
La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}1+0{,}7i$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : c'est l'identité remarquable $(z+w)^2=z^2+2zw+w^2$, valable dans $\mathbb{C}$ comme dans $\mathbb{R}$. A est vraie.
- B : $(z-w)(z+w)=z^2-w^2$, par distributivité. B est vraie.

**Étape 2 — Vérifier C.** 
Comme $i^4=1$, on a $i^{4k}=(i^4)^k=1$ pour tout entier $k$. C est vraie.

**Étape 3 — Éliminer D.** 
Pour $z=a+ib$, $iz=ia+i^2b=-b+ia$, donc $\operatorname{Re}(iz)=-b=-\operatorname{Im}(z)$, et non $\operatorname{Im}(z)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous $z,w\in\mathbb{C}$, $(z+w)^2=z^2+2zw+w^2$. », la proposition B : « Pour tous $z,w\in\mathbb{C}$, $(z-w)(z+w)=z^2-w^2$. » et la proposition C : « Pour tout entier $k$, $i^{4k}=1$. ».`,
    r`**Étape 1 — Diviser l'exposant par $4$.** 
On a $2026=4\times506+2$, donc :
$$i^{2026}=i^{4\times506+2}=i^2.$$

**Étape 2 — Calculer.** 
$$i^2=-1.$$

**Étape 3 — Conclure.** 
La puissance dépend du reste modulo $4$ : ici le reste est $2$, donc la valeur est $-1$. On peut vérifier que $i^{2024}=1$ et que $i^{2026}=i^{2024}\times i^2=1\times(-1)=-1$. Le résultat est bien un nombre réel.

> **Conclusion.** On a $i^{2026}=\boxed{-1}$.`,
    r`**Étape 1 — Calculer $(1+i)^2$.** 
$$(1+i)^2=1+2i+i^2=1+2i-1=2i.$$

**Étape 2 — Élever à la puissance $4$.** 
$$(1+i)^8=\big((1+i)^2\big)^4=(2i)^4=2^4\times i^4.$$

**Étape 3 — Calculer.** 
$$2^4\times i^4=16\times1=16.$$
On peut aussi écrire $(1+i)^4=(2i)^2=-4$, puis $(-4)^2=16$. On vérifie ainsi que $(1+i)^8$ est un nombre réel positif, ce qui est cohérent avec la forme trigonométrique de $1+i$.

> **Conclusion.** On a $(1+i)^8=\boxed{16}$.`,
    r`**Étape 1 — Multiplier par le conjugué.** 
Le conjugué de $2-3i$ est $2+3i$ :
$$\frac{1}{2-3i}=\frac{2+3i}{(2-3i)(2+3i)}.$$

**Étape 2 — Calculer le dénominateur.** 
$$(2-3i)(2+3i)=2^2+3^2=4+9=13.$$

**Étape 3 — Conclure.** 
$$\frac{1}{2-3i}=\frac{2+3i}{13}=\frac{2}{13}+\frac{3}{13}i.$$
La proposition B est correcte. On peut contrôler le calcul en multipliant $(2-3i)$ par $\frac{2}{13}+\frac{3}{13}i$ : on retrouve bien $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{2}{13}+\dfrac{3}{13}i$ ».`,
    r`**Étape 1 — Multiplier par le conjugué du dénominateur.** 
Le conjugué de $1-2i$ est $1+2i$ :
$$\frac{2+i}{1-2i}=\frac{(2+i)(1+2i)}{1^2+2^2}.$$

**Étape 2 — Développer.** 
$$(2+i)(1+2i)=2+4i+i+2i^2=2+5i-2=5i.$$
Le dénominateur vaut $1+4=5$, donc :
$$\frac{2+i}{1-2i}=\frac{5i}{5}=i.$$

**Étape 3 — Conclure.** 
La partie imaginaire de $i$ est $1$. On vérifie que le quotient se simplifie remarquablement : le numérateur $(2+i)(1+2i)$ est un imaginaire pur, égal à $5i$, et le dénominateur vaut $5$.

> **Conclusion.** La partie imaginaire vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $(1+i)^2=2i$, donc $(1+i)^4=(2i)^2=4i^2=-4$. A est vraie.
- B : $\frac1i=\frac{-i}{i\times(-i)}=\frac{-i}{1}=-i$. B est vraie.

**Étape 2 — Vérifier C.** 
Pour $z\ne0$, en multipliant numérateur et dénominateur par $\overline{z}$ :
$$\frac1z=\frac{\overline{z}}{z\overline{z}}=\frac{\overline{z}}{\lvert z\rvert^2}.$$
C est vraie.

**Étape 3 — Éliminer D.** 
On a $i^{4k+2}=i^{4k}\times i^2=1\times(-1)=-1$, et non $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(1+i)^4=-4$. », la proposition B : « $\dfrac{1}{i}=-i$. » et la proposition C : « Pour tout $z\ne0$, $\dfrac{1}{z}=\dfrac{\overline{z}}{\lvert z\rvert^2}$. ».`,
    r`**Étape 1 — Développer $z^2$.** 
Pour $z=a+ib$ :
$$z^2=(a+ib)^2=a^2+2abi+(ib)^2=a^2-b^2+2abi.$$

**Étape 2 — Écrire la condition de réalité.** 
Un complexe est réel si et seulement si sa partie imaginaire est nulle. Ici :
$$\operatorname{Im}(z^2)=2ab.$$
Donc $z^2\in\mathbb{R}$ si et seulement si $2ab=0$, c'est-à-dire $a=0$ ou $b=0$.

**Étape 3 — Conclure.** 
Cela correspond aux nombres réels ($b=0$) et aux nombres imaginaires purs ($a=0$). La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $a=0$ ou $b=0$ ».`,
    r`**Étape 1 — Calculer $(1+i)^4$.** 
On a $(1+i)^2=2i$, donc :
$$(1+i)^4=(2i)^2=4i^2=-4.$$

**Étape 2 — Écrire l'exposant $20$ comme multiple de $4$.** 
$$20=4\times5,\qquad (1+i)^{20}=\big((1+i)^4\big)^5.$$

**Étape 3 — Calculer.** 
$$(1+i)^{20}=(-4)^5=-1024.$$
Le résultat est réel négatif, ce qui est cohérent avec un exposant multiple de $8$ non multiple de $16$. On peut aussi regrouper les puissances successives : $(1+i)^4=-4$, puis $(-4)^5=-1024$.

> **Conclusion.** On a $(1+i)^{20}=\boxed{-1024}$.`,
    r`**Étape 1 — Isoler $z$.** 
Comme $1+i\ne0$, on peut diviser :
$$z=\frac{2-i}{1+i}.$$

**Étape 2 — Multiplier par le conjugué.** 
$$z=\frac{(2-i)(1-i)}{(1+i)(1-i)}=\frac{(2-i)(1-i)}{2}.$$

**Étape 3 — Développer et simplifier.** 
$$(2-i)(1-i)=2-2i-i+i^2=2-3i-1=1-3i.$$
Donc :
$$z=\frac{1-3i}{2}=\frac12-\frac32i.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac12-\dfrac32i$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $a+ib=0$ équivaut à $a=0$ et $b=0$ par unicité de la forme algébrique. A est vraie.
- B : $z^2=-1$ équivaut à $z^2+1=0$, soit $(z-i)(z+i)=0$, donc $z=i$ ou $z=-i$. B est vraie.

**Étape 2 — Vérifier C.** 
Pour $z=a+ib$ :
$$(1+i)(a+ib)=a+ib+ia+i^2b=(a-b)+i(a+b).$$
Donc $\operatorname{Re}((1+i)z)=a-b$. C est vraie.

**Étape 3 — Éliminer D.** 
En reprenant le calcul précédent, $iz=i(a+ib)=-b+ia$, donc $\operatorname{Im}(iz)=a$, et non $b$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a+ib=0$ si et seulement si $a=b=0$. », la proposition B : « $z^2=-1$ si et seulement si $z=i$ ou $z=-i$. » et la proposition C : « Pour $z=a+ib$, $\operatorname{Re}((1+i)z)=a-b$. ».`,
    r`**Étape 1 — Calculer $(2-i)^2$.** 
$$(2-i)^2=4-4i+i^2=4-4i-1=3-4i.$$

**Étape 2 — Diviser par $1+i$.** 
On multiplie par le conjugué $1-i$ :
$$\frac{3-4i}{1+i}=\frac{(3-4i)(1-i)}{2}.$$

**Étape 3 — Développer et lire la partie imaginaire.** 
$$(3-4i)(1-i)=3-3i-4i+4i^2=3-7i-4=-1-7i.$$
Donc :
$$\frac{(2-i)^2}{1+i}=\frac{-1-7i}{2}=-\frac12-\frac72i.$$
La partie imaginaire vaut $-\frac72=-3{,}5$.

> **Conclusion.** La partie imaginaire vaut $\boxed{-3.5}$.`,
    r`**Étape 1 — Multiplier par le conjugué du dénominateur.** 
$$\frac{1+i}{1-i}=\frac{(1+i)^2}{(1-i)(1+i)}.$$

**Étape 2 — Calculer numérateur et dénominateur.** 
$$(1+i)^2=2i,\qquad (1-i)(1+i)=1^2+1^2=2.$$

**Étape 3 — Conclure.** 
$$\frac{1+i}{1-i}=\frac{2i}{2}=i.$$
La proposition A est correcte. On peut vérifier le résultat en multipliant $i$ par $1-i$ : on obtient $i-i^2=i+1=1+i$, ce qui redonne bien le numérateur.

> **Conclusion.** La bonne réponse est la proposition A : « $i$ ».`,
  ],
  "exp-complexes-algebrique-p11-s1": [
    r`**Étape 1 — Appliquer la définition.** 
Le conjugué de $z=a+ib$ est $\overline{z}=a-ib$ : on garde la partie réelle et on change le signe de la partie imaginaire.

**Étape 2 — Identifier $a$ et $b$.** 
Pour $z=4-7i$, on a $a=4$ et $b=-7$.

**Étape 3 — Écrire le conjugué.** 
$$\overline{z}=4-(-7)i=4+7i.$$
La proposition A est donc correcte. Les autres propositions modifient aussi la partie réelle ou ne changent pas le signe de la partie imaginaire.

> **Conclusion.** La bonne réponse est la proposition A : « $4+7i$ ».`,
    r`**Étape 1 — Écrire le conjugué de $z$.** 
Pour $z=3+8i$, la définition donne :
$$\overline{z}=3-8i.$$

**Étape 2 — Identifier la partie imaginaire.** 
Dans l'écriture $3-8i$, le coefficient de $i$ est $-8$. La partie imaginaire est donc $-8$.

**Étape 3 — Conclure.** 
Attention, la partie imaginaire est un nombre réel : c'est $-8$, et non $-8i$. On retient que $\operatorname{Im}(\overline{z})=-\operatorname{Im}(z)$.

> **Conclusion.** La partie imaginaire vaut $\boxed{-8}$.`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.** 
Posons $z=a+ib$ avec $a,b\in\mathbb{R}$. Alors :
$$\overline{z}=a-ib.$$

**Étape 2 — Conjuguer à nouveau.** 
En appliquant une seconde fois la définition :
$$\overline{\overline{z}}=\overline{a-ib}=a-(-b)i=a+ib=z.$$

**Étape 3 — Conclure.** 
Le conjugué échange le signe de la partie imaginaire ; l'appliquer deux fois le rétablit. L'égalité est donc vraie pour tout $z\in\mathbb{C}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $i$ sous forme algébrique.** 
On a $i=0+1i$, donc $a=0$ et $b=1$.

**Étape 2 — Appliquer la définition du conjugué.** 
$$\overline{i}=0-1i=-i.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. On peut vérifier que $i+(-i)=0$ : le conjugué de $i$ est bien son opposé, ce qui est cohérent avec le fait que $i$ est imaginaire pur.

> **Conclusion.** La bonne réponse est la proposition B : « $-i$ ».`,
    r`**Étape 1 — Écrire le conjugué de $z$.** 
Pour $z=3+4i$ :
$$\overline{z}=3-4i.$$

**Étape 2 — Développer le produit.** 
$$z\overline{z}=(3+4i)(3-4i)=3^2-(4i)^2=9-16i^2.$$

**Étape 3 — Simplifier.** 
Comme $i^2=-1$ :
$$z\overline{z}=9+16=25.$$
On retrouve la formule $z\overline{z}=a^2+b^2=3^2+4^2=25$. Ce produit est toujours un nombre réel positif (ou nul) : ici il vaut $25$, ce qui donne aussi $|z|=\sqrt{25}=5$. Le produit d'un complexe par son conjugué ne fait donc jamais intervenir de partie imaginaire.

> **Conclusion.** On a $z\overline{z}=\boxed{25}$.`,
    r`**Étape 1 — Écrire les conjugués.** 
Posons $z=a+ib$ et $w=c+id$ avec $a,b,c,d\in\mathbb{R}$. Alors :
$$\overline{z}=a-ib,\qquad \overline{w}=c-id.$$

**Étape 2 — Additionner.** 
$$z+w=(a+c)+i(b+d),$$
donc :
$$\overline{z+w}=(a+c)-i(b+d).$$

**Étape 3 — Comparer.** 
$$\overline{z}+\overline{w}=(a-ib)+(c-id)=(a+c)-i(b+d).$$
Les deux expressions coïncident : le conjugué d'une somme est la somme des conjugués. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\overline{z}+\overline{w}$ ».`,
    r`**Étape 1 — Calculer $\overline{z}$.** 
Pour $z=2-5i$ :
$$\overline{z}=2+5i.$$

**Étape 2 — Additionner.** 
$$z+\overline{z}=(2-5i)+(2+5i)=4.$$

**Étape 3 — Lire la partie réelle.** 
Le nombre $4$ est réel, donc sa partie réelle vaut $4$. On retrouve la formule $z+\overline{z}=2\operatorname{Re}(z)=2\times2=4$. Plus généralement, la somme d'un complexe et de son conjugué est toujours un nombre réel égal au double de la partie réelle ; la partie imaginaire s'annule par compensation des signes.

> **Conclusion.** La partie réelle vaut $\boxed{4}$.`,
    r`**Étape 1 — Calculer $z^2$.** 
Pour $z=1+2i$ :
$$z^2=(1+2i)^2=1+4i+(2i)^2=1+4i-4=-3+4i.$$

**Étape 2 — Conjuguer.** 
$$\overline{z^2}=\overline{-3+4i}=-3-4i.$$

**Étape 3 — Vérifier par l'autre méthode.** 
On a $\overline{z}=1-2i$, donc :
$$\overline{z}^2=(1-2i)^2=1-4i-4=-3-4i.$$
Les deux calculs concordent, ce qui illustre $\overline{z^2}=\overline{z}^2$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $-3-4i$ ».`,
    r`**Étape 1 — Vérifier la première égalité.** 
Le conjugué du conjugué redonne $z$ : $\overline{\overline{z}}=z$. La proposition A est vraie.

**Étape 2 — Vérifier les égalités de somme et de produit.** 
- Le conjugué d'une somme est la somme des conjugués : $\overline{z+w}=\overline{z}+\overline{w}$. B est vraie.
- Le conjugué d'un produit est le produit des conjugués : $\overline{zw}=\overline{z}\,\overline{w}$. C est vraie.

**Étape 3 — Éliminer la dernière.** 
On a $\overline{z-w}=\overline{z}-\overline{w}$, et non $-\overline{z}+\overline{w}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{\overline{z}}=z$ », la proposition B : « $\overline{z+w}=\overline{z}+\overline{w}$ » et la proposition C : « $\overline{zw}=\overline{z}\,\overline{w}$ ».`,
    r`**Étape 1 — Écrire $\overline{z}$.** 
Pour $z=2+i$, on a $\overline{z}=2-i$. Donc :
$$\frac{z}{\overline{z}}=\frac{2+i}{2-i}.$$

**Étape 2 — Multiplier par le conjugué du dénominateur.** 
Le conjugué de $2-i$ est $2+i$ :
$$\frac{2+i}{2-i}=\frac{(2+i)^2}{(2-i)(2+i)}=\frac{(2+i)^2}{5}.$$

**Étape 3 — Développer et lire la partie imaginaire.** 
$$(2+i)^2=4+4i+i^2=3+4i.$$
Ainsi :
$$\frac{z}{\overline{z}}=\frac{3+4i}{5}=0{,}6+0{,}8i.$$
La partie imaginaire vaut $0{,}8$.

> **Conclusion.** La partie imaginaire vaut $\boxed{0.8}$.`,
    r`**Étape 1 — Écrire le quotient.** 
Pour $z=3+4i$, on a $\overline{z}=3-4i$, donc :
$$\frac{\overline{z}}{z}=\frac{3-4i}{3+4i}.$$

**Étape 2 — Multiplier par le conjugué du dénominateur.** 
$$\frac{3-4i}{3+4i}=\frac{(3-4i)^2}{(3+4i)(3-4i)}=\frac{(3-4i)^2}{3^2+4^2}.$$

**Étape 3 — Développer et lire la partie réelle.** 
$$(3-4i)^2=9-24i+16i^2=9-24i-16=-7-24i.$$
Le dénominateur vaut $25$, donc :
$$\frac{\overline{z}}{z}=\frac{-7-24i}{25}=-\frac{7}{25}-\frac{24}{25}i.$$
La partie réelle vaut $-\frac{7}{25}=-0{,}28$.

> **Conclusion.** La partie réelle vaut $\boxed{-0.28}$.`,
    r`**Étape 1 — Définir un imaginaire pur.** 
Un nombre complexe est imaginaire pur si et seulement si sa partie réelle est nulle. Il s'écrit donc $z=ib$ avec $b\in\mathbb{R}$.

**Étape 2 — Traduire l'égalité $\overline{z}=-z$.** 
Pour $z=a+ib$, on a $\overline{z}=a-ib$ et $-z=-a-ib$. L'égalité s'écrit :
$$a-ib=-a-ib.$$
En identifiant les parties réelles, on obtient $a=-a$, donc $a=0$ ; les parties imaginaires donnent $-b=-b$, ce qui est toujours vrai.

**Étape 3 — Conclure.** 
L'égalité $\overline{z}=-z$ équivaut donc à $a=0$, c'est-à-dire à $z$ imaginaire pur. Le cas $z=0$ est inclus. La proposition B est correcte ; pour un réel non nul, on a au contraire $\overline{z}=z$.

> **Conclusion.** La bonne réponse est la proposition B : « $\overline{z}=-z$ ».`,
    r`**Étape 1 — Vérifier les formules de parties réelle et imaginaire.** 
Pour $z=a+ib$ :
$$z+\overline{z}=2a=2\operatorname{Re}(z),\qquad z-\overline{z}=2ib=2i\operatorname{Im}(z).$$
Donc $\operatorname{Re}(z)=\frac{z+\overline{z}}{2}$ et $\operatorname{Im}(z)=\frac{z-\overline{z}}{2i}$. A et B sont vraies.

**Étape 2 — Vérifier le produit.** 
$$z\overline{z}=(a+ib)(a-ib)=a^2+b^2.$$
La proposition D est vraie.

**Étape 3 — Éliminer la fausse.** 
On a $z+\overline{z}=2\operatorname{Re}(z)$, et non $2i\operatorname{Im}(z)$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Re}(z)=\dfrac{z+\overline{z}}{2}$ », la proposition B : « $\operatorname{Im}(z)=\dfrac{z-\overline{z}}{2i}$ » et la proposition D : « $z\overline{z}=a^2+b^2$ ».`,
    r`**Étape 1 — Calculer $z^2$.** 
Pour $z=2+3i$ :
$$z^2=4+12i+(3i)^2=4+12i-9=-5+12i.$$

**Étape 2 — Conjuguer.** 
$$\overline{z^2}=\overline{-5+12i}=-5-12i.$$

**Étape 3 — Lire la partie imaginaire.** 
Dans $-5-12i$, le coefficient de $i$ est $-12$. La partie imaginaire vaut donc $-12$. On pouvait aussi calculer $\overline{z}=2-3i$, puis $\overline{z}^2=-5-12i$.

> **Conclusion.** La partie imaginaire vaut $\boxed{-12}$.`,
    r`**Étape 1 — Caractériser les réels.** 
Un nombre complexe $z=a+ib$ est réel si et seulement si $b=0$, c'est-à-dire $z=a$.

**Étape 2 — Comparer $z$ et $\overline{z}$.** 
On a $\overline{z}=a-ib$. Donc :
$$\overline{z}=z\iff a-ib=a+ib\iff -b=b\iff b=0.$$

**Étape 3 — Conclure.** 
L'équivalence $\overline{z}=z\iff z\in\mathbb{R}$ est donc vraie. La proposition A est correcte. Pour un imaginaire pur, c'est $\overline{z}=-z$ qui caractérise la situation.

> **Conclusion.** La bonne réponse est la proposition A : « $\overline{z}=z$ ».`,
    r`**Étape 1 — Écrire le quotient.** 
Pour $z=2-i$, on a $\overline{z}=2+i$, donc :
$$\frac{\overline{z}}{z}=\frac{2+i}{2-i}.$$

**Étape 2 — Multiplier par le conjugué du dénominateur.** 
$$\frac{2+i}{2-i}=\frac{(2+i)^2}{(2-i)(2+i)}=\frac{(2+i)^2}{2^2+1^2}.$$

**Étape 3 — Développer et lire la partie réelle.** 
$$(2+i)^2=4+4i+i^2=3+4i.$$
Le dénominateur vaut $5$, donc :
$$\frac{\overline{z}}{z}=\frac{3+4i}{5}=\frac35+\frac45i.$$
La partie réelle vaut $\frac35=0{,}6$.

> **Conclusion.** La partie réelle vaut $\boxed{0.6}$.`,
    r`**Étape 1 — Rappeler les règles correctes.** 
Pour tous $z,w\in\mathbb{C}$ :
$$\overline{z+w}=\overline{z}+\overline{w},\qquad \overline{zw}=\overline{z}\,\overline{w},\qquad \overline{z/w}=\overline{z}/\overline{w}\quad(w\ne0).$$
Les propositions A, B et D sont donc vraies.

**Étape 2 — Examiner la proposition C.** 
On sait que $\overline{z-w}=\overline{z}-\overline{w}$. Or l'expression proposée est $\overline{z}+\overline{w}$, qui n'est en général pas égale à $\overline{z}-\overline{w}$.

**Étape 3 — Donner un contre-exemple.** 
Prenons $z=i$ et $w=1$. Alors $\overline{z-w}=\overline{-1+i}=-1-i$, tandis que $\overline{z}+\overline{w}=-i+1=1-i$. Les deux nombres sont différents : la proposition C est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $\overline{z-w}=\overline{z}+\overline{w}$ ».`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.** 
Posons $z=a+ib$ avec $a,b\in\mathbb{R}$. Alors $\overline{z}=a-ib$.

**Étape 2 — Traduire l'équation.** 
$$z+2\overline{z}=(a+ib)+2(a-ib)=(a+2a)+i(b-2b)=3a-ib.$$
L'équation $z+2\overline{z}=6-3i$ équivaut donc à :
$$3a-ib=6-3i.$$

**Étape 3 — Identifier parties réelle et imaginaire.** 
On obtient $3a=6$, donc $a=2$, et $-b=-3$, donc $b=3$. Ainsi $z=2+3i$, et sa partie imaginaire vaut $3$.

> **Conclusion.** La partie imaginaire vaut $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les deux caractérisations.** 
- $z\in\mathbb{R}\iff\operatorname{Im}(z)=0\iff\overline{z}=z$. A est vraie.
- $z\in i\mathbb{R}\iff\operatorname{Re}(z)=0\iff\overline{z}=-z$. B est vraie.

**Étape 2 — Vérifier la formule du produit.** 
Pour $z=a+ib$, $z\overline{z}=a^2+b^2=\lvert z\rvert^2$. La proposition D est vraie.

**Étape 3 — Éliminer la fausse.** 
On a $z+\overline{z}=2\operatorname{Re}(z)$, et non $2i\operatorname{Im}(z)$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z\in\mathbb{R}$ si et seulement si $\overline{z}=z$. », la proposition B : « $z\in i\mathbb{R}$ si et seulement si $\overline{z}=-z$. » et la proposition D : « Pour tout $z$, $z\overline{z}=\lvert z\rvert^2$. ».`,
    r`**Étape 1 — Calculer $\overline{z}$.** 
Pour $z=2+i$, on a $\overline{z}=2-i$.

**Étape 2 — Élever au carré.** 
$$\overline{z}^2=(2-i)^2=4-4i+i^2=4-4i-1=3-4i.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. On peut vérifier que $z^2=(2+i)^2=4+4i-1=3+4i$, donc en conjuguant $z^2$ on obtient bien $\overline{z^2}=3-4i$. Cela illustre la règle $\overline{z^2}=\overline{z}^2$ : le conjugué d'une puissance est la puissance du conjugué.

> **Conclusion.** La bonne réponse est la proposition B : « $3-4i$ ».`,
  ],
  "exp-complexes-algebrique-p11-s2": [
    r`**Étape 1 — Écrire la définition du module.** 
Pour $z=a+ib$ avec $a,b\in\mathbb{R}$ :
$$\lvert z\rvert=\sqrt{a^2+b^2}.$$

**Étape 2 — Remplacer $a$ et $b$.** 
Ici $a=3$ et $b=4$, donc :
$$\lvert z\rvert=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}.$$

**Étape 3 — Calculer.** 
$$\sqrt{25}=5.$$
La proposition C est correcte. Attention, $25$ est le carré du module, et non le module lui-même.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Appliquer la formule.** 
Pour $z=-6+8i$, on a $a=-6$ et $b=8$. Donc :
$$\lvert z\rvert=\sqrt{(-6)^2+8^2}.$$

**Étape 2 — Calculer les carrés.** 
$$(-6)^2=36,\qquad 8^2=64,$$
d'où :
$$\lvert z\rvert=\sqrt{36+64}=\sqrt{100}.$$

**Étape 3 — Conclure.** 
$$\sqrt{100}=10.$$
Le signe de la partie réelle n'intervient pas dans le module, car elle est élevée au carré.

> **Conclusion.** Le module vaut $\boxed{10}$.`,
    r`**Étape 1 — Utiliser la définition.** 
Pour $z=a+ib$, on a $\lvert z\rvert=\sqrt{a^2+b^2}$. Une racine carrée est toujours un nombre réel positif ou nul, donc $\lvert z\rvert\ge0$.

**Étape 2 — Étudier le cas nul.** 
$$\lvert z\rvert=0\iff\sqrt{a^2+b^2}=0\iff a^2+b^2=0\iff a=0\ \text{et}\ b=0.$$
La somme de deux carrés de réels est nulle si et seulement si les deux termes sont nuls.

**Étape 3 — Conclure.** 
Ainsi $\lvert z\rvert=0$ équivaut à $z=0$. Les deux propriétés énoncées sont donc vraies.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $a$ et $b$.** 
Pour $z=1-i$, on a $a=1$ et $b=-1$.

**Étape 2 — Appliquer la formule.** 
$$\lvert z\rvert=\sqrt{1^2+(-1)^2}=\sqrt{1+1}=\sqrt2.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. Le signe de $b$ disparaît parce qu'on élève au carré ; on obtient le même module pour $1+i$ et pour $1-i$, ce qui illustre $\lvert\overline{z}\rvert=\lvert z\rvert$.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{2}$ ».`,
    r`**Étape 1 — Écrire $z\overline{z}$.** 
Pour $z=2-3i$, on a $\overline{z}=2+3i$, donc :
$$z\overline{z}=(2-3i)(2+3i)=2^2+3^2.$$

**Étape 2 — Calculer.** 
$$z\overline{z}=4+9=13.$$

**Étape 3 — Conclure.** 
On sait que $\lvert z\rvert^2=z\overline{z}$. Ainsi :
$$\lvert 2-3i\rvert^2=13.$$
On peut vérifier que $\lvert 2-3i\rvert=\sqrt{13}$, et non $13$ : c'est bien le carré du module qui vaut $13$.

> **Conclusion.** On a $\lvert 2-3i\rvert^2=\boxed{13}$.`,
    r`**Étape 1 — Utiliser la propriété du conjugué.** 
Pour tout $z\in\mathbb{C}$, le conjugué a le même module : $\lvert\overline{z}\rvert=\lvert z\rvert$.

**Étape 2 — Calculer le module de $z$.** 
Pour $z=5-12i$ :
$$\lvert z\rvert=\sqrt{5^2+(-12)^2}=\sqrt{25+144}=\sqrt{169}=13.$$

**Étape 3 — Conclure.** 
Donc $\lvert\overline{z}\rvert=\lvert z\rvert=13$. La proposition D est correcte. Le nombre $169$ serait le carré du module, pas le module.

> **Conclusion.** La bonne réponse est la proposition D : « $13$ ».`,
    r`**Étape 1 — Calculer $(1+i)^2$.** 
$$(1+i)^2=1+2i+i^2=1+2i-1=2i.$$

**Étape 2 — Prendre le module.** 
$$\lvert(1+i)^2\rvert=\lvert 2i\rvert=\sqrt{0^2+2^2}=2.$$

**Étape 3 — Vérifier avec la propriété des puissances.** 
On a $\lvert 1+i\rvert=\sqrt2$, donc $\lvert(1+i)^2\rvert=\lvert 1+i\rvert^2=(\sqrt2)^2=2$. Les deux méthodes donnent le même résultat : le module d'une puissance est la puissance du module.

> **Conclusion.** On a $\lvert(1+i)^2\rvert=\boxed{2}$.`,
    r`**Étape 1 — Calculer les modules séparément.** 
Pour $z=2+i$ :
$$\lvert z\rvert=\sqrt{2^2+1^2}=\sqrt5.$$
Pour $w=1-2i$ :
$$\lvert w\rvert=\sqrt{1^2+(-2)^2}=\sqrt5.$$

**Étape 2 — Utiliser la multiplicativité du module.** 
$$\lvert zw\rvert=\lvert z\rvert\,\lvert w\rvert=\sqrt5\times\sqrt5=5.$$

**Étape 3 — Vérifier directement.** 
$$zw=(2+i)(1-2i)=2-4i+i-2i^2=4-3i,$$
et $\lvert 4-3i\rvert=\sqrt{16+9}=5$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Vérifier A.** 
Pour $z=a+ib$, $\overline{z}=a-ib$, donc $\lvert\overline{z}\rvert=\sqrt{a^2+(-b)^2}=\sqrt{a^2+b^2}=\lvert z\rvert$. A est vraie.

**Étape 2 — Vérifier C et D.** 
- C : $\lvert-z\rvert=\lvert(-1)z\rvert=\lvert-1\rvert\,\lvert z\rvert=\lvert z\rvert$. C est vraie.
- D : $\lvert zw\rvert=\lvert z\rvert\,\lvert w\rvert$ est la propriété de multiplicativité du module. D est vraie.

**Étape 3 — Éliminer B.** 
L'égalité $\lvert z+w\rvert=\lvert z\rvert+\lvert w\rvert$ n'est pas vraie en général : par exemple, pour $z=1$ et $w=-1$, on a $\lvert z+w\rvert=0$ alors que $\lvert z\rvert+\lvert w\rvert=2$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert\overline{z}\rvert=\lvert z\rvert$ », la proposition C : « $\lvert-z\rvert=\lvert z\rvert$ » et la proposition D : « $\lvert zw\rvert=\lvert z\rvert\,\lvert w\rvert$ ».`,
    r`**Étape 1 — Utiliser la propriété du quotient.** 
Pour $w\ne0$ :
$$\left\lvert\frac zw\right\rvert=\frac{\lvert z\rvert}{\lvert w\rvert}.$$

**Étape 2 — Calculer les modules.** 
Pour $z=3+4i$ : $\lvert z\rvert=\sqrt{9+16}=5$. Pour $w=1+i$ : $\lvert w\rvert=\sqrt{1+1}=\sqrt2$.

**Étape 3 — Élever au carré.** 
$$\left\lvert\frac zw\right\rvert^2=\frac{\lvert z\rvert^2}{\lvert w\rvert^2}=\frac{5^2}{(\sqrt2)^2}=\frac{25}{2}=12{,}5.$$

> **Conclusion.** On a $\left\lvert\dfrac zw\right\rvert^2=\boxed{12.5}$.`,
    r`**Étape 1 — Utiliser la multiplicativité.** 
Pour tous complexes $z$ et $w$ :
$$\lvert zw\rvert=\lvert z\rvert\,\lvert w\rvert.$$

**Étape 2 — Calculer les modules au carré.** 
Pour $1+i$ : $\lvert 1+i\rvert^2=1^2+1^2=2$. Pour $2-i$ : $\lvert 2-i\rvert^2=2^2+(-1)^2=5$.

**Étape 3 — Conclure.** 
$$\lvert(1+i)(2-i)\rvert^2=\lvert 1+i\rvert^2\,\lvert 2-i\rvert^2=2\times5=10.$$
On peut vérifier que $(1+i)(2-i)=3+i$, dont le module au carré vaut $3^2+1^2=10$.

> **Conclusion.** On a $\lvert(1+i)(2-i)\rvert^2=\boxed{10}$.`,
    r`**Étape 1 — Relier partie réelle et module.** 
Pour $z=a+ib$, on a $\lvert z\rvert=\sqrt{a^2+b^2}$ et $\lvert\operatorname{Re}(z)\rvert=\lvert a\rvert=\sqrt{a^2}$.

**Étape 2 — Comparer.** 
Comme $b^2\ge0$ :
$$a^2\le a^2+b^2,$$
donc, en prenant la racine carrée (fonction croissante sur $\mathbb{R}_+$) :
$$\lvert a\rvert\le\sqrt{a^2+b^2}.$$

**Étape 3 — Conclure.** 
On obtient $\lvert\operatorname{Re}(z)\rvert\le\lvert z\rvert$. La proposition B est correcte. De même, on a $\lvert\operatorname{Im}(z)\rvert\le\lvert z\rvert$, mais jamais l'inégalité inverse en général.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert\operatorname{Re}(z)\rvert\le\lvert z\rvert$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $\lvert z^2\rvert=\lvert z\times z\rvert=\lvert z\rvert\,\lvert z\rvert=\lvert z\rvert^2$. A est vraie.
- B : pour $z\ne0$, $\left\lvert\frac1z\right\rvert=\frac{\lvert1\rvert}{\lvert z\rvert}=\frac1{\lvert z\rvert}$. B est vraie.

**Étape 2 — Vérifier D.** 
On a $z\overline{z}=\lvert z\rvert^2$, donc $\lvert z\overline{z}\rvert=\lvert z\rvert^2$ puisque $\lvert z\rvert^2\ge0$. D est vraie.

**Étape 3 — Éliminer C.** 
L'égalité $\lvert z-w\rvert=\lvert z\rvert-\lvert w\rvert$ est fausse en général : pour $z=1$ et $w=2$, $\lvert z-w\rvert=1$ tandis que $\lvert z\rvert-\lvert w\rvert=-1$. La bonne inégalité est $\bigl\lvert\lvert z\rvert-\lvert w\rvert\bigr\rvert\le\lvert z-w\rvert$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $z$, $\lvert z^2\rvert=\lvert z\rvert^2$. », la proposition B : « Pour tout $z\ne0$, $\left\lvert\dfrac1z\right\rvert=\dfrac1{\lvert z\rvert}$. » et la proposition D : « Pour tout $z$, $\lvert z\overline{z}\rvert=\lvert z\rvert^2$. ».`,
    r`**Étape 1 — Calculer le module de $z$.** 
Pour $z=3+4i$ :
$$\lvert z\rvert=\sqrt{3^2+4^2}=\sqrt{25}=5.$$

**Étape 2 — Utiliser la propriété de l'inverse.** 
Pour $z\ne0$ :
$$\left\lvert\frac1z\right\rvert=\frac{1}{\lvert z\rvert}.$$

**Étape 3 — Conclure.** 
$$\left\lvert\frac1{3+4i}\right\rvert=\frac15=0{,}2.$$
On peut vérifier que $\frac1{3+4i}=\frac{3-4i}{25}$, dont le module vaut $\frac{\sqrt{9+16}}{25}=\frac5{25}=0{,}2$.

> **Conclusion.** On a $\left\lvert\dfrac1z\right\rvert=\boxed{0.2}$.`,
    r`**Étape 1 — Calculer $z+w$ et $z-w$.** 
Pour $z=1+i$ et $w=1-i$ :
$$z+w=2,\qquad z-w=2i.$$

**Étape 2 — Calculer les modules au carré.** 
$$\lvert z+w\rvert^2=\lvert2\rvert^2=4,\qquad \lvert z-w\rvert^2=\lvert2i\rvert^2=4.$$

**Étape 3 — Additionner.** 
$$\lvert z+w\rvert^2+\lvert z-w\rvert^2=4+4=8.$$
On peut vérifier avec l'identité du parallélogramme : $\lvert z\rvert^2=2$, $\lvert w\rvert^2=2$, donc $2(2+2)=8$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Écrire $\overline{w}$.** 
Pour $w=1+3i$, on a $\overline{w}=1-3i$.

**Étape 2 — Développer $z\overline{w}$.** 
$$z\overline{w}=(2+i)(1-3i)=2-6i+i-3i^2.$$
Comme $i^2=-1$ :
$$z\overline{w}=2-5i+3=5-5i.$$

**Étape 3 — Lire la partie réelle.** 
La partie réelle de $5-5i$ est $5$. On a donc $\operatorname{Re}(z\overline{w})=5$, valeur qui intervient dans le développement de $\lvert z+w\rvert^2$.

> **Conclusion.** On a $\operatorname{Re}(z\overline{w})=\boxed{5}$.`,
    r`**Étape 1 — Élever au carré.** 
Pour $z,w$ non nuls :
$$\lvert z+w\rvert^2=\lvert z\rvert^2+\lvert w\rvert^2+2\operatorname{Re}(z\overline{w}).$$

**Étape 2 — Comparer à $(\lvert z\rvert+\lvert w\rvert)^2$.** 
$$\lvert z+w\rvert=\lvert z\rvert+\lvert w\rvert\iff\lvert z+w\rvert^2=(\lvert z\rvert+\lvert w\rvert)^2.$$
En développant le membre de droite et en simplifiant avec l'étape 1, on obtient :
$$\operatorname{Re}(z\overline{w})=\lvert z\overline{w}\rvert.$$

**Étape 3 — Conclure.** 
Or $\operatorname{Re}(u)=\lvert u\rvert$ pour un complexe $u$ si et seulement si $u$ est un réel positif. L'égalité a donc lieu si et seulement si $z\overline{w}\in\mathbb{R}_+$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $z\overline{w}\in\mathbb{R}_+$ ».`,
    r`**Étape 1 — Calculer les modules au carré.** 
Pour $z=1+i$ : $\lvert z\rvert^2=1^2+1^2=2$. Pour $w=2-i$ : $\lvert w\rvert^2=2^2+(-1)^2=5$.

**Étape 2 — Appliquer l'identité du parallélogramme.** 
$$\lvert z+w\rvert^2+\lvert z-w\rvert^2=2(\lvert z\rvert^2+\lvert w\rvert^2).$$

**Étape 3 — Calculer.** 
$$2(2+5)=2\times7=14.$$
On peut vérifier directement : $z+w=3$, donc $\lvert z+w\rvert^2=9$ ; $z-w=-1+2i$, donc $\lvert z-w\rvert^2=1+4=5$ ; et $9+5=14$.

> **Conclusion.** On a $\lvert z+w\rvert^2+\lvert z-w\rvert^2=\boxed{14}$.`,
    r`**Étape 1 — Vérifier A.** 
L'identité du parallélogramme est $\lvert z+w\rvert^2+\lvert z-w\rvert^2=2(\lvert z\rvert^2+\lvert w\rvert^2)$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : l'inégalité triangulaire complète s'écrit $\bigl\lvert\lvert z\rvert-\lvert w\rvert\bigr\rvert\le\lvert z+w\rvert\le\lvert z\rvert+\lvert w\rvert$. B est vraie.
- C : en développant $\lvert z+w\rvert^2=(z+w)(\overline{z}+\overline{w})$, on obtient $\lvert z\rvert^2+\lvert w\rvert^2+z\overline{w}+\overline{z}w$, et $z\overline{w}+\overline{z}w=2\operatorname{Re}(z\overline{w})$. C est vraie.

**Étape 3 — Éliminer D.** 
L'égalité $\lvert z+w\rvert=\lvert z\rvert+\lvert w\rvert$ n'est pas vraie pour tous $z,w$ : elle n'a lieu que dans le cas d'égalité de l'inégalité triangulaire, par exemple lorsque $z=1$ et $w=-1$ elle donne $0=2$, ce qui est faux. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert z+w\rvert^2+\lvert z-w\rvert^2=2(\lvert z\rvert^2+\lvert w\rvert^2)$ », la proposition B : « $\bigl\lvert\lvert z\rvert-\lvert w\rvert\bigr\rvert\le\lvert z+w\rvert\le\lvert z\rvert+\lvert w\rvert$ » et la proposition C : « $\lvert z+w\rvert^2=\lvert z\rvert^2+\lvert w\rvert^2+2\operatorname{Re}(z\overline{w})$ ».`,
    r`**Étape 1 — Retenir l'identité du parallélogramme.** 
Pour tous $z,w\in\mathbb{C}$ :
$$\lvert z+w\rvert^2+\lvert z-w\rvert^2=2(\lvert z\rvert^2+\lvert w\rvert^2).$$

**Étape 2 — Interpréter géométriquement.** 
Si $M$ et $N$ sont les points d'affixes $z$ et $w$, cette égalité traduit le fait que la somme des carrés des côtés d'un parallélogramme est égale à la somme des carrés des diagonales.

**Étape 3 — Choisir la bonne proposition.** 
La proposition D reproduit exactement l'identité. Les propositions A, B et C modifient un coefficient, un signe ou un membre, et sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $\lvert z+w\rvert^2+\lvert z-w\rvert^2=2(\lvert z\rvert^2+\lvert w\rvert^2)$ ».`,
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
  "exp-complexes-algebrique-p11-s6": [
    r`**Étape 1 — Écrire la formule du coefficient binomial.** 
Pour $0\le k\le n$ :
$$\binom{n}{k}=\frac{n!}{k!(n-k)!}.$$

**Étape 2 — Remplacer $n=5$ et $k=2$.** 
$$\binom{5}{2}=\frac{5!}{2!\times3!}.$$

**Étape 3 — Calculer.** 
$$\frac{5!}{2!\times3!}=\frac{5\times4\times3!}{2\times1\times3!}=\frac{20}{2}=10.$$
La proposition A est correcte. On peut aussi utiliser la symétrie $\binom{5}{2}=\binom{5}{3}$.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Reconnaître une somme de coefficients binomiaux.** 
La formule du binôme, prise avec $z=w=1$, donne :
$$(1+1)^n=\sum_{k=0}^{n}\binom{n}{k}.$$

**Étape 2 — Simplifier.** 
Donc, pour tout $n$ :
$$\sum_{k=0}^{n}\binom{n}{k}=2^n.$$

**Étape 3 — Appliquer avec $n=6$.** 
$$\sum_{k=0}^{6}\binom{6}{k}=2^6=64.$$
On peut vérifier en additionnant la septième ligne du triangle de Pascal.

> **Conclusion.** La somme vaut $\boxed{64}$.`,
    r`**Étape 1 — Écrire la définition.** 
Pour $0\le k\le n$ :
$$\binom{n}{k}=\frac{n!}{k!(n-k)!}.$$

**Étape 2 — Calculer $\binom{n}{n-k}$.** 
$$\binom{n}{n-k}=\frac{n!}{(n-k)!(n-(n-k))!}=\frac{n!}{(n-k)!k!}.$$

**Étape 3 — Comparer.** 
Les deux expressions sont égales, car la multiplication est commutative : $k!(n-k)!=(n-k)!k!$. Choisir $k$ éléments revient à choisir les $n-k$ éléments laissés de côté. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser $e^{i\theta}=\cos\theta+i\sin\theta$.** 
Pour $\theta=\pi$ :
$$e^{i\pi}=\cos\pi+i\sin\pi.$$

**Étape 2 — Calculer les valeurs trigonométriques.** 
$$\cos\pi=-1,\qquad \sin\pi=0.$$

**Étape 3 — Conclure.** 
$$e^{i\pi}=-1+0i=-1.$$
La proposition B est correcte. Cette égalité est cohérente avec la formule d'Euler et le cercle trigonométrique.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Écrire la formule.** 
$$\binom{7}{3}=\frac{7!}{3!(7-3)!}=\frac{7!}{3!\times4!}.$$

**Étape 2 — Simplifier les factorielles.** 
$$\frac{7!}{3!\times4!}=\frac{7\times6\times5\times4!}{3\times2\times1\times4!}=\frac{7\times6\times5}{6}.$$

**Étape 3 — Calculer.** 
$$\frac{7\times6\times5}{6}=7\times5=35.$$
On peut aussi vérifier avec la symétrie $\binom{7}{3}=\binom{7}{4}=35$.

> **Conclusion.** On a $\binom{7}{3}=\boxed{35}$.`,
    r`**Étape 1 — Appliquer la formule du binôme.** 
$$(z+1)^5=\sum_{k=0}^{5}\binom{5}{k}z^k\,1^{5-k}.$$

**Étape 2 — Identifier le terme en $z^3$.** 
Le terme correspondant à $k=3$ est :
$$\binom{5}{3}z^3.$$

**Étape 3 — Calculer le coefficient.** 
$$\binom{5}{3}=\frac{5!}{3!\times2!}=\frac{5\times4}{2}=10.$$
Le coefficient de $z^3$ est donc $10$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $10$ ».`,
    r`**Étape 1 — Appliquer la formule du binôme.** 
$$(z+w)^6=\sum_{k=0}^{6}\binom{6}{k}z^k w^{6-k}.$$

**Étape 2 — Identifier le terme demandé.** 
Pour obtenir $z^2w^4$, il faut $k=2$ et $6-k=4$. Le terme est :
$$\binom{6}{2}z^2w^4.$$

**Étape 3 — Calculer le coefficient.** 
$$\binom{6}{2}=\frac{6!}{2!\times4!}=\frac{6\times5}{2}=15.$$
On vérifie que la somme des exposants vaut bien $2+4=6$, ce qui correspond à la puissance $6$ du binôme.

> **Conclusion.** Le coefficient vaut $\boxed{15}$.`,
    r`**Étape 1 — Écrire la formule du coefficient binomial.** 
$$\binom{8}{3}=\frac{8!}{3!\times5!}.$$

**Étape 2 — Simplifier.** 
$$\frac{8!}{3!\times5!}=\frac{8\times7\times6\times5!}{3\times2\times1\times5!}=\frac{8\times7\times6}{6}.$$

**Étape 3 — Calculer.** 
$$\frac{8\times7\times6}{6}=8\times7=56.$$
La proposition A est correcte. Vérifions par la symétrie : $\binom{8}{3}=\binom{8}{5}=56$.

> **Conclusion.** La bonne réponse est la proposition A : « $56$ ».`,
    r`**Étape 1 — Vérifier la symétrie et la formule de Pascal.** 
La symétrie $\binom{n}{k}=\binom{n}{n-k}$ est vraie, car choisir $k$ éléments revient à choisir les $n-k$ restants. A est vraie. La relation de Pascal $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$ est également vraie. B est vraie.

**Étape 2 — Vérifier la somme des coefficients.** 
En prenant $z=w=1$ dans $(z+w)^n$, on obtient $\sum_{k=0}^{n}\binom{n}{k}=2^n$. C est vraie.

**Étape 3 — Éliminer la dernière.** 
La formule correcte est $\binom{n}{k}=\frac{n!}{k!(n-k)!}$, et non $\frac{n!}{k!(n-k+1)!}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{n}{k}=\binom{n}{n-k}$ », la proposition B : « $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$ » et la proposition C : « $\displaystyle\sum_{k=0}^{n}\binom{n}{k}=2^n$ ».`,
    r`**Étape 1 — Reconnaître une forme exponentielle.** 
Le nombre $e^{i\theta}$ a pour module $1$ et pour argument $\theta$.

**Étape 2 — Appliquer à $\theta=\frac{5\pi}{7}$.** 
$$e^{5i\pi/7}=\cos\frac{5\pi}{7}+i\sin\frac{5\pi}{7}.$$

**Étape 3 — Calculer le module.** 
$$\left\lvert e^{5i\pi/7}\right\rvert=\sqrt{\cos^2\frac{5\pi}{7}+\sin^2\frac{5\pi}{7}}=1.$$
Plus généralement, $\lvert e^{i\theta}\rvert=1$ pour tout réel $\theta$.

> **Conclusion.** Le module vaut $\boxed{1}$.`,
    r`**Étape 1 — Écrire la forme trigonométrique.** 
$$e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}.$$

**Étape 2 — Calculer le cosinus.** 
$$\cos\frac{\pi}{3}=\frac12=0{,}5.$$

**Étape 3 — Conclure.** 
La partie réelle de $e^{i\pi/3}$ est donc $0{,}5$. On peut vérifier que $e^{i\pi/3}=\frac12+i\frac{\sqrt3}{2}$, dont la partie imaginaire est $\frac{\sqrt3}{2}$. Ce point est le point du cercle unité d'angle $\frac{\pi}{3}$, situé dans le premier quadrant.

> **Conclusion.** La partie réelle vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Énoncer la formule de Moivre.** 
Pour tout réel $\theta$ et tout entier $n$ :
$$(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta).$$

**Étape 2 — Appliquer avec $n=2$.** 
$$(\cos\theta+i\sin\theta)^2=\cos(2\theta)+i\sin(2\theta).$$

**Étape 3 — Conclure.** 
La proposition B est correcte. On peut retrouver ce résultat en développant : $\cos^2\theta-\sin^2\theta+2i\sin\theta\cos\theta$, ce qui correspond à $\cos2\theta+i\sin2\theta$.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos(2\theta)+i\sin(2\theta)$ ».`,
    r`**Étape 1 — Caractériser les racines quatrièmes de l'unité.** 
Les solutions de $z^4=1$ sont :
$$\omega_k=e^{i\frac{2k\pi}{4}}=e^{ik\pi/2},\qquad k=0,1,2,3.$$

**Étape 2 — Les expliciter.** 
$$\omega_0=1,\qquad \omega_1=i,\qquad \omega_2=-1,\qquad \omega_3=-i.$$

**Étape 3 — Comparer aux propositions.** 
Les nombres $1$, $-1$ et $i$ sont bien des racines quatrièmes de l'unité. En revanche, $e^{i\pi/4}$ vérifie $(e^{i\pi/4})^4=e^{i\pi}=-1\ne1$. Les propositions A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1$ », la proposition B : « $-1$ » et la proposition D : « $i$ ».`,
    r`**Étape 1 — Reconnaître une somme géométrique.** 
Les racines cinquièmes de l'unité sont les termes de la suite géométrique de raison $\omega=e^{2i\pi/5}$ :
$$\omega_k=\omega^k,\qquad k=0,1,2,3,4.$$

**Étape 2 — Utiliser la formule de la somme.** 
Comme $\omega\ne1$ et $\omega^5=1$ :
$$1+\omega+\omega^2+\omega^3+\omega^4=\frac{1-\omega^5}{1-\omega}=0.$$

**Étape 3 — Conclusion.** 
La somme des cinq racines cinquièmes de l'unité est donc nulle. C'est un cas particulier de la somme nulle des racines $n$-ièmes de l'unité pour $n\ge2$.

> **Conclusion.** La somme vaut $\boxed{0}$.`,
    r`**Étape 1 — Écrire les formes exponentielles.** 
Pour $z\ne0$ et $z'\ne0$ :
$$z=\lvert z\rvert e^{i\theta},\qquad z'=\lvert z'\rvert e^{i\theta'},$$
avec $\theta=\arg(z)$ et $\theta'=\arg(z')$.

**Étape 2 — Multiplier.** 
$$zz'=\lvert z\rvert\,\lvert z'\rvert\,e^{i(\theta+\theta')}.$$

**Étape 3 — Lire l'argument.** 
Donc $\arg(zz')\equiv\theta+\theta'\pmod{2\pi}$, c'est-à-dire :
$$\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}.$$
La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\arg(z)+\arg(z')$ ».`,
    r`**Étape 1 — Utiliser la formule de Moivre.** 
Pour tout réel $\theta$ :
$$\left(e^{i\theta}\right)^n=(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta).$$

**Étape 2 — Appliquer avec $\theta=\frac{\pi}{6}$ et $n=6$.** 
$$\left(e^{i\pi/6}\right)^6=e^{i\pi}.$$

**Étape 3 — Calculer.** 
$$e^{i\pi}=\cos\pi+i\sin\pi=-1.$$
On peut vérifier que $e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}=\frac{\sqrt3}{2}+\frac{i}{2}$ et que sa puissance sixième vaut bien $-1$.

> **Conclusion.** On a $\left(e^{i\pi/6}\right)^6=\boxed{-1}$.`,
    r`**Étape 1 — Énoncer les formules d'Euler.** 
Pour tout réel $\theta$ :
$$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2},\qquad \sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}.$$

**Étape 2 — Vérifier la formule du cosinus.** 
En utilisant $e^{i\theta}=\cos\theta+i\sin\theta$ et $e^{-i\theta}=\cos\theta-i\sin\theta$, on obtient :
$$e^{i\theta}+e^{-i\theta}=2\cos\theta,$$
d'où la première formule. La proposition C est correcte.

**Étape 3 — Éliminer les autres.** 
La proposition A est la formule du sinus, B est fausse (il manque le dénominateur $2i$) et D est fausse (il faudrait $2$ au dénominateur pour le cosinus).

> **Conclusion.** La bonne réponse est la proposition C : « $\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}{2}$ ».`,
    r`**Étape 1 — Expliciter les racines cubiques de l'unité.** 
Ce sont :
$$\omega_0=1,\qquad \omega_1=e^{2i\pi/3},\qquad \omega_2=e^{4i\pi/3}.$$

**Étape 2 — Calculer le produit.** 
$$\omega_0\omega_1\omega_2=1\times e^{2i\pi/3}\times e^{4i\pi/3}=e^{2i\pi}=1.$$

**Étape 3 — Vérifier par la factorisation.** 
On a $z^3-1=(z-1)(z-\omega_1)(z-\omega_2)$. En évaluant en $z=0$, on obtient $-1=(-1)(-\omega_1)(-\omega_2)=-\omega_1\omega_2$, donc $\omega_1\omega_2=1$, et le produit des trois racines vaut bien $1$.

> **Conclusion.** Le produit vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.** 
Les formules d'Euler donnent :
$$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2},\qquad \sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}.$$
A et B sont vraies.

**Étape 2 — Vérifier C.** 
C'est la définition de la forme exponentielle : $e^{i\theta}=\cos\theta+i\sin\theta$. C est vraie.

**Étape 3 — Éliminer D.** 
Comme $\cos^2\theta+\sin^2\theta=1$, on a $\lvert e^{i\theta}\rvert=1$, et non $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}{2}$ », la proposition B : « $\sin\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$ » et la proposition C : « $e^{i\theta}=\cos\theta+i\sin\theta$ ».`,
    r`**Étape 1 — Vérifier A, B et C.** 
Les racines $n$-ièmes de l'unité sont $\omega_k=e^{i2k\pi/n}$ pour $k=0,\dots,n-1$ : il y en a $n$ distinctes. A est vraie. Leur somme est nulle pour $n\ge2$ (somme géométrique de raison $e^{2i\pi/n}\ne1$). B est vraie. Enfin, ce sont les racines du polynôme $z^n-1$, donc $z^n-1=\prod_{k=0}^{n-1}(z-\omega_k)$. C est vraie.

**Étape 2 — Étudier le produit.** 
Le produit des racines n'est pas toujours $1$. Pour $n=2$, les racines sont $1$ et $-1$, dont le produit vaut $-1$. Plus généralement, le produit vaut $(-1)^{n-1}$.

**Étape 3 — Conclure.** 
L'affirmation D est donc fausse : le produit des racines $n$-ièmes de l'unité vaut $(-1)^{n-1}$, et non toujours $1$.

> **Conclusion.** La bonne réponse est la proposition D : « Leur produit vaut toujours $1$. ».`,
  ],
};
