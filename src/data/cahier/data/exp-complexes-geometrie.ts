import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — exp-complexes-geometrie (Nombres complexes : géométrie du plan). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "exp-complexes-geometrie-p0-s0": [
    { title: r`Traduction géométrique de l'addition`, prompt: r`Dans le plan complexe muni d'un repère orthonormé direct, à quoi correspond l'opération qui consiste à ajouter un complexe $t$ à l'affixe $z$ d'un point $M$ ?`, type: "qcm", options: [r`Une translation.`, r`Une rotation d'angle $\arg(t)$.`, r`Une homothétie de rapport $|t|$.`, r`Une symétrie centrale.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Distance entre deux points du plan complexe`, prompt: r`Dans le plan complexe, on donne les points $A$ d'affixe $a=1+2i$ et $B$ d'affixe $b=4+6i$. Quelle est la distance $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Rotation d'un quart de tour`, prompt: r`La transformation du plan complexe définie par $z\mapsto iz$ est-elle une rotation d'angle $\dfrac{\pi}{2}$ autour de l'origine ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Opérations et transformations du plan`, prompt: r`Lesquelles des affirmations suivantes, sur l'interprétation géométrique des nombres complexes, sont vraies ?`, type: "multi", options: [r`Ajouter un complexe $t$ correspond à une translation.`, r`Multiplier par un réel strictement positif $\lambda$ correspond à une homothétie de rapport $\lambda$ centrée à l'origine.`, r`Multiplier par $i$ correspond à une homothétie de rapport $i$.`, r`Le module $|z|$ représente la distance entre l'origine et le point d'affixe $z$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Affixe de l'image par une translation`, prompt: r`Soit $z$ l'affixe d'un point $M$ du plan complexe. Quelle est l'affixe du point $M'$ image de $M$ par la translation de vecteur d'affixe $t$ ?`, type: "qcm", options: [r`$zt$`, r`$-z+t$`, r`$z+t$`, r`$t-z$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Égalité de distances et médiatrice`, prompt: r`Que représente géométriquement l'égalité $|z-a|=|z-b|$ pour un point $M$ d'affixe $z$ et deux points distincts $A$ et $B$ d'affixes $a$ et $b$ ?`, type: "qcm", options: [r`Le cercle de diamètre $[AB]$.`, r`La médiatrice du segment $[AB]$.`, r`La droite $(AB)$.`, r`Le milieu du segment $[AB]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Carré d'une distance`, prompt: r`Dans le plan complexe, on donne les points $A$ d'affixe $a=3-2i$ et $B$ d'affixe $b=1+i$. Quelle est la valeur de $|b-a|^2$, c'est-à-dire le carré de la distance $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Nature de la transformation z vers z barre`, prompt: r`La transformation du plan complexe d'écriture complexe $z\mapsto\overline{z}$ est-elle une rotation autour de l'origine ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Cercles, médiatrices et module`, prompt: r`Lesquelles des affirmations suivantes, portant sur des ensembles de points du plan complexe, sont vraies ?`, type: "multi", options: [r`L'ensemble des points $M$ d'affixe $z$ tels que $|z-a|=r$ (avec $r>0$) est le cercle de centre $A$ et de rayon $r$.`, r`L'ensemble des points $M$ tels que $|z-a|=|z-b|$ est un cercle de centre $A$.`, r`L'ensemble des points $M$ tels que $|z-a|=|z-b|$ avec $a\neq b$ est la médiatrice du segment $[AB]$.`, r`L'ensemble des points $M$ tels que $|z|=1$ est le cercle unité.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Module au carré d'un complexe`, prompt: r`Dans le plan complexe, on donne le point $M$ d'affixe $z=1+i\sqrt3$. Quelle est la valeur de $|z|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Traduire une égalité de distances`, prompt: r`On note $A$, $B$, $C$ les points d'affixes $a$, $b$, $c$ dans le plan complexe. L'égalité $|c-a|=|c-b|$ signifie que :`, type: "qcm", options: [r`$C$ est le milieu du segment $[AB]$.`, r`Le triangle $ABC$ est équilatéral.`, r`$C$ appartient à la droite $(AB)$.`, r`$C$ appartient à la médiatrice du segment $[AB]$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intersection d'une médiatrice avec l'axe des ordonnées`, prompt: r`Dans le plan complexe, l'ensemble des points $M$ d'affixe $z$ tels que $|z-1|=|z-2-i|$ est une droite. Quelle est l'ordonnée du point d'intersection de cette droite avec l'axe des ordonnées ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Reconnaître un cercle`, prompt: r`L'ensemble des points $M$ d'affixe $z$ tels que $|z-3|=2$ est-il un cercle de centre le point d'affixe $3$ et de rayon $2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Différence de carrés de distances`, prompt: r`Dans le plan complexe, on donne les points $A(1\,;\,1)$, $B(4\,;\,5)$ et $M(2\,;\,3)$. Quelle est la valeur de $MB^2-MA^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Conjugué, translation, homothétie et rotation`, prompt: r`Lesquelles des affirmations suivantes, portant sur des transformations du plan complexe, sont vraies ?`, type: "multi", options: [r`Le point d'affixe $\overline{z}$ est le symétrique du point d'affixe $z$ par rapport à l'axe des abscisses.`, r`La transformation $z\mapsto z+t$ est une translation de vecteur d'affixe $t$.`, r`La transformation $z\mapsto 2z$ est une rotation d'angle $2$.`, r`La transformation $z\mapsto iz$ est une rotation d'angle $\dfrac{\pi}{2}$ centrée à l'origine.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Caractériser un triangle équilatéral direct`, prompt: r`Le triangle $ABC$ d'affixes distinctes $a$, $b$, $c$ est équilatéral direct si et seulement si laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$\dfrac{c-a}{b-a}=e^{i\frac{\pi}{3}}$`, r`$\dfrac{c-a}{b-a}=e^{-i\frac{\pi}{3}}$`, r`$\dfrac{c-a}{b-a}=2$`, r`$\dfrac{c-a}{b-a}=-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Orientation d'un triangle équilatéral`, prompt: r`Les points d'affixes $a=0$, $b=1$ et $c=e^{-i\frac{\pi}{3}}$ forment-ils un triangle équilatéral direct ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Alignement, orthogonalité et triangle rectangle isocèle`, prompt: r`Lesquelles des affirmations suivantes, portant sur des points $A$, $B$, $C$ d'affixes distinctes $a$, $b$, $c$, sont vraies ?`, type: "multi", options: [r`Les points $A$, $B$, $C$ sont alignés si et seulement si le quotient $\dfrac{c-a}{b-a}$ est réel.`, r`Les points $A$, $B$, $C$ sont alignés si et seulement si $\dfrac{c-a}{b-a}$ est imaginaire pur.`, r`Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $\dfrac{c-a}{b-a}$ est imaginaire pur.`, r`Le triangle $ABC$ est rectangle isocèle en $A$ si et seulement si $\dfrac{c-a}{b-a}=\pm i$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Vérifier un alignement`, prompt: r`Les points d'affixes $a=1+i$, $b=3+2i$ et $c=5+3i$ sont-ils alignés ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse du calcul à la figure`, prompt: r`Lesquelles des affirmations suivantes, traduisant des notions géométriques en nombres complexes, sont vraies ?`, type: "multi", options: [r`L'affixe du vecteur $\overrightarrow{AB}$ est $b-a$.`, r`La distance $AB$ vaut $|b-a|$.`, r`La transformation $z\mapsto z+t$ est une translation de vecteur d'affixe $t$.`, r`Multiplier par $i$ correspond à une homothétie de rapport $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p5-s0": [
    { title: r`Abscisse d'un point du plan complexe`, prompt: r`Dans le plan complexe, le point $M$ a pour affixe $z_M=5-2i$. Quelle est son abscisse $x$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Affixe du point $M(3\,;\,-4)$`, prompt: r`Dans un repère orthonormé direct $(O\,;\vec u\,;\vec v)$, le point $M$ a pour coordonnées $(3\,;\,-4)$. Quelle est son affixe $z_M$ ?`, type: "qcm", options: [r`$3-4i$`, r`$3+4i$`, r`$-3+4i$`, r`$-3-4i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Point d'affixe $2i$ sur l'axe imaginaire`, prompt: r`Le point d'affixe $z=0+2i$ appartient-il à l'axe imaginaire ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Partie imaginaire de l'affixe de $M(-2\,;\,7)$`, prompt: r`Le point $M$ a pour coordonnées $(-2\,;\,7)$. Quelle est la partie imaginaire de son affixe $z_M$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Coordonnées du point d'affixe $2i$`, prompt: r`Quelles sont les coordonnées du point $M$ d'affixe $z_M=2i$ ?`, type: "qcm", options: [r`$(2\,;\,0)$`, r`$(0\,;\,2)$`, r`$(2\,;\,2)$`, r`$(0\,;\,-2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordonnée d'un point d'affixe imaginaire pur`, prompt: r`Le point $M$ a pour affixe $z_M=-6i$. Quelle est son ordonnée $y$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Point appartenant à l'axe réel`, prompt: r`Parmi les points suivants, lequel appartient à l'axe réel ?`, type: "qcm", options: [r`$M$ d'affixe $i$`, r`$N$ d'affixe $1+i$`, r`$P$ d'affixe $-3$`, r`$Q$ d'affixe $2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Coordonnées du point d'affixe $3-4i$`, prompt: r`Le point $A$ a pour affixe $z_A=3-4i$. A-t-il pour coordonnées $(3\,;\,-4)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Lire les informations d'une affixe`, prompt: r`Le point $M$ a pour affixe $z_M=2-5i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$M$ a pour coordonnées $(2\,;\,-5)$`, r`la partie réelle de $z_M$ est $2$`, r`la partie imaginaire de $z_M$ est $-5i$`, r`l'ordonnée de $M$ est $-5$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Affixe de l'origine`, prompt: r`Dans le plan complexe muni du repère $(O\,;\vec u\,;\vec v)$, l'origine $O$ a pour affixe :`, type: "qcm", options: [r`$1$`, r`$i$`, r`$0$`, r`$1+i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Symétrique par rapport à l'axe réel`, prompt: r`Le point $M$ a pour affixe $z_M=2-3i$. Le point $N$ est le symétrique de $M$ par rapport à l'axe réel. Quelle est la partie imaginaire de l'affixe de $N$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Coordonnées du point d'affixe $(1+i)(2-i)$`, prompt: r`Quelles sont les coordonnées du point $M$ d'affixe $z_M=(1+i)(2-i)$ ?`, type: "qcm", options: [r`$(3\,;\,1)$`, r`$(1\,;\,3)$`, r`$(3\,;\,-1)$`, r`$(1\,;\,-3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Point d'affixe $(1+i)^2$`, prompt: r`Le point d'affixe $z=(1+i)^2$ appartient-il à l'axe imaginaire ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Points de l'axe réel`, prompt: r`Cocher les points qui appartiennent à l'axe réel.`, type: "multi", options: [r`$z_A=5$`, r`$z_B=2i$`, r`$z_C=(1+i)(1-i)=2$`, r`$z_D=i^2=-1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Abscisse du point d'affixe $(1+i)^2+3$`, prompt: r`Le point $M$ a pour affixe $z_M=(1+i)^2+3$. Quelle est son abscisse ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Partie imaginaire d'un produit`, prompt: r`Le point $M$ a pour affixe $z_M=(2+i)(3-2i)$. Quelle est la partie imaginaire de $z_M$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Coordonnées du point d'affixe $2e^{i\pi/3}$`, prompt: r`Quelles sont les coordonnées du point $M$ d'affixe $z_M=2e^{i\pi/3}$ ?`, type: "qcm", options: [r`$(\sqrt3\,;\,1)$`, r`$(2\,;\,\sqrt3)$`, r`$(-1\,;\,\sqrt3)$`, r`$(1\,;\,\sqrt3)$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Point d'affixe $(1+i)^4$`, prompt: r`Le point d'affixe $z=(1+i)^4$ appartient-il à l'axe réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Étude du point d'affixe $\frac{2}{1-i}$`, prompt: r`Le point $M$ a pour affixe $z=\frac{2}{1-i}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$M$ a pour coordonnées $(1\,;\,1)$`, r`$M$ appartient à l'axe réel`, r`$\operatorname{Re}(z)=1$`, r`$\operatorname{Im}(z)=1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Abscisse du point d'affixe $\frac{3+4i}{i}$`, prompt: r`Le point $M$ a pour affixe $z_M=\frac{3+4i}{i}$. Quelle est son abscisse ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p5-s1": [
    { title: r`Affixe du vecteur $\overrightarrow{AB}$`, prompt: r`Dans le plan complexe, $A$ et $B$ ont pour affixes $a=1$ et $b=4$. Quelle est l'affixe du vecteur $\overrightarrow{AB}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Affixe de $\overrightarrow{AB}$ avec $a=2+i$ et $b=5+3i$`, prompt: r`Les points $A$ et $B$ ont pour affixes $a=2+i$ et $b=5+3i$. Quelle est l'affixe du vecteur $\overrightarrow{AB}$ ?`, type: "qcm", options: [r`$3+2i$`, r`$7+4i$`, r`$3-2i$`, r`$-3-2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Distance $AB$ pour $a=0$ et $b=3+4i$`, prompt: r`Les points $A$ et $B$ ont pour affixes $a=0$ et $b=3+4i$. La distance $AB$ est-elle égale à $5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Distance entre $A(1+i)$ et $B(4+5i)$`, prompt: r`Les points $A$ et $B$ ont pour affixes $a=1+i$ et $b=4+5i$. Quelle est la distance $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Milieu de $[AB]$ pour $a=2$ et $b=6$`, prompt: r`Les points $A$ et $B$ ont pour affixes $a=2$ et $b=6$. Quelle est l'affixe du milieu $I$ de $[AB]$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$8$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle de l'affixe d'un milieu`, prompt: r`Les points $A$ et $B$ ont pour affixes $a=1+2i$ et $b=5+4i$. Quelle est la partie réelle de l'affixe du milieu $I$ de $[AB]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Affixe d'un vecteur donné par ses coordonnées`, prompt: r`Un vecteur $\vec w$ du plan a pour coordonnées $(-2\,;\,5)$. Quelle est son affixe $z_{\vec w}$ ?`, type: "qcm", options: [r`$2-5i$`, r`$5-2i$`, r`$-2+5i$`, r`$-2-5i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Milieu de $[AB]$ et distance`, prompt: r`Les points $A$ et $B$ ont pour affixes $a=1+i$ et $b=3+i$. Le milieu $I$ de $[AB]$ a-t-il pour affixe $2+i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Vecteurs et milieu`, prompt: r`Les points $A$ et $B$ ont pour affixes $a=1+2i$ et $b=4+6i$. Cocher les affirmations vraies.`, type: "multi", options: [r`l'affixe de $\overrightarrow{AB}$ est $3+4i$`, r`$AB=5$`, r`le milieu de $[AB]$ a pour affixe $\frac52+4i$`, r`l'affixe de $\overrightarrow{BA}$ est $3+4i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Affixe du vecteur $\overrightarrow{AB}$ en général`, prompt: r`Les points $A$ et $B$ ont pour affixes respectives $a$ et $b$. L'affixe du vecteur $\overrightarrow{AB}$ est :`, type: "qcm", options: [r`$a+b$`, r`$a-b$`, r`$\frac{a+b}{2}$`, r`$b-a$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Distance $AB$ pour $a=2-i$ et $b=-1+3i$`, prompt: r`Les points $A$ et $B$ ont pour affixes $a=2-i$ et $b=-1+3i$. Quelle est la distance $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Comparer deux distances`, prompt: r`Les points $A$, $B$, $C$ et $D$ ont pour affixes $a=1+i$, $b=3-i$, $c=4+2i$ et $d=6$. Quelle égalité de distances est vraie ?`, type: "qcm", options: [r`$AB=CD$`, r`$AB=2CD$`, r`$AB=AC$`, r`$CD=2AB$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Égalité $AB=AC$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=2+i$ et $c=1+2i$. A-t-on $AB=AC$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Affixes, distances et milieu`, prompt: r`Les points $A$, $B$, $C$ et $D$ ont pour affixes $a=2+i$, $b=4+3i$, $c=3+4i$ et $d=5+6i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\overrightarrow{AB}$ a pour affixe $2+2i$`, r`$AB=CD$`, r`le milieu de $[AB]$ a pour affixe $3+2i$`, r`$AB=AC$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Distance $BC$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1+2i$, $b=4+6i$ et $c=8+3i$. Quelle est la distance $BC$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Milieu d'un segment joignant un sommet à un milieu`, prompt: r`Les points $A$ et $B$ ont pour affixes $a=1+2i$ et $b=5+6i$. On note $I$ le milieu de $[AB]$ et $J$ le milieu de $[AI]$. Quelle est la partie réelle de l'affixe de $J$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Quotient d'affixes de vecteurs`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=i$, $b=2+i$ et $c=1+2i$. Quelle est la valeur du quotient $\frac{c-a}{b-a}$ ?`, type: "qcm", options: [r`$1+i$`, r`$\frac{1+i}{2}$`, r`$\frac{1-i}{2}$`, r`$2+2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Égalité $AB=AC$ avec des affixes complexes`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=3+4i$ et $c=-1+4i$. A-t-on $AB=AC$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Distances et milieu`, prompt: r`Les points $A$, $B$, $C$ et $D$ ont pour affixes $a=1+i$, $b=3+5i$, $c=5+3i$ et $d=7+7i$. Cocher les affirmations vraies.`, type: "multi", options: [r`l'affixe de $\overrightarrow{AB}$ est $2+4i$`, r`$AB=CD$`, r`$AB=AC$`, r`le milieu de $[AB]$ a pour affixe $4+6i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Parallélogramme et affixe`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=4$ et $c=1+3i$. Le point $D$ est tel que $\overrightarrow{AB}=\overrightarrow{DC}$. Quelle est la partie réelle de l'affixe de $D$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p5-s2": [
    { title: r`Argument principal de $1$`, prompt: r`Quel est l'argument principal dans $]-\pi\,;\,\pi]$ du nombre complexe $z=1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Argument de $-1$`, prompt: r`Modulo $2\pi$, l'argument du nombre $z=-1$ est égal à :`, type: "qcm", options: [r`$0$`, r`$\frac{\pi}{2}$`, r`$\pi$`, r`$-\frac{\pi}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Argument de $i$`, prompt: r`Le nombre $i$ a-t-il pour argument $\frac{\pi}{2}$ modulo $2\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Argument principal de $2i$`, prompt: r`Pour $z=2i$, quelle est la valeur de $\frac{2}{\pi}\arg(z)$, où $\arg(z)$ désigne l'argument principal de $z$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Définition de $\arg(z)$`, prompt: r`Pour $z\in\mathbb{C}^*$, $\arg(z)$ est l'angle orienté :`, type: "qcm", options: [r`$(\vec w\,;\vec u)$ où $\vec w$ a pour affixe $z$`, r`$(\vec u\,;\vec w)$ où $\vec w$ a pour affixe $z$`, r`$(\vec u\,;\vec v)$`, r`$(\vec w\,;-\vec u)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Argument principal de $-i$`, prompt: r`Pour $z=-i$, quelle est la valeur de $\frac{2}{\pi}\arg(z)$, où $\arg(z)$ désigne l'argument principal de $z$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Angle orienté et quotient d'affixes`, prompt: r`Soient $A$, $B$ et $C$ trois points distincts d'affixes $a$, $b$ et $c$. L'angle $(\overrightarrow{AB}\,;\overrightarrow{AC})$ a pour mesure :`, type: "qcm", options: [r`$\arg\left(\frac{b-a}{c-a}\right)$`, r`$\arg\left(\frac{c-a}{b-a}\right)$`, r`$\arg(c-a)+\arg(b-a)$`, r`$\arg\left(\frac{c-b}{b-a}\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Angle en $A$ pour $A(1)$, $B(2+i)$, $C(1+2i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=2+i$ et $c=1+2i$. L'angle $(\overrightarrow{AB}\,;\overrightarrow{AC})$ a-t-il pour mesure $\frac{\pi}{4}$ modulo $2\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de l'argument`, prompt: r`Cocher les affirmations vraies pour $z\in\mathbb{C}^*$ et pour trois points distincts $A(a)$, $B(b)$ et $C(c)$.`, type: "multi", options: [r`$\arg\left(\frac{c-a}{b-a}\right)\equiv(\overrightarrow{AB};\overrightarrow{AC}) \pmod{2\pi}$`, r`$\arg(z)$ est une mesure de l'angle $(\vec u\,;\vec w)$ où $\vec w$ a pour affixe $z$`, r`$\arg\left(\frac{b-a}{c-a}\right)\equiv(\overrightarrow{AB};\overrightarrow{AC}) \pmod{2\pi}$`, r`si $z\in\mathbb{R}_+^*$, alors $\arg(z)\equiv0\pmod{2\pi}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Échanger $B$ et $C$`, prompt: r`Soient $A$, $B$ et $C$ trois points distincts. L'angle $(\overrightarrow{AC}\,;\overrightarrow{AB})$ est égal à :`, type: "qcm", options: [r`$(\overrightarrow{AB};\overrightarrow{AC})$`, r`$\pi-(\overrightarrow{AB};\overrightarrow{AC})$`, r`$-(\overrightarrow{AB};\overrightarrow{AC})$`, r`$\frac{\pi}{2}+(\overrightarrow{AB};\overrightarrow{AC})$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Angle pour $A(0)$, $B(1)$ et $C(1+i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=1$ et $c=1+i$. Quelle est la valeur de $\frac{4}{\pi}\arg\left(\frac{c-a}{b-a}\right)$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Argument du quotient $\frac{c-a}{b-a}$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=2+i$ et $c=1+2i$. Que vaut $\arg\left(\frac{c-a}{b-a}\right)$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$\frac{\pi}{2}$`, r`$\frac{\pi}{3}$`, r`$-\frac{\pi}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Angle droit en $A$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1+i$, $b=3+i$ et $c=1+3i$. L'angle $(\overrightarrow{AB}\,;\overrightarrow{AC})$ a-t-il pour mesure $\frac{\pi}{2}$ modulo $2\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Longueurs et angle en $A$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=2+i$ et $c=1+2i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$AB=\sqrt2$`, r`$AC=2$`, r`$\arg\left(\frac{c-a}{b-a}\right)\equiv\frac{\pi}{4}\pmod{2\pi}$`, r`l'angle $(\overrightarrow{AB};\overrightarrow{AC})$ est obtus`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Angle pour $A(0)$, $B(1+i)$ et $C(1-i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=1+i$ et $c=1-i$. Quelle est la valeur de $\frac{2}{\pi}\arg\left(\frac{c-a}{b-a}\right)$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Angle pour $A(0)$, $B(1)$ et $C(-1+i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=1$ et $c=-1+i$. Quelle est la valeur de $\frac{4}{\pi}\arg\left(\frac{c-a}{b-a}\right)$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Quotient réel strictement négatif`, prompt: r`Soient $A$, $B$ et $C$ trois points distincts d'affixes $a$, $b$ et $c$. Le quotient $\frac{c-a}{b-a}$ est un réel strictement négatif. Que peut-on en déduire ?`, type: "qcm", options: [r`les points sont alignés et l'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure $\frac{\pi}{2}$`, r`les points forment un triangle équilatéral`, r`l'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure $0$`, r`les points sont alignés et l'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure $\pi$ modulo $2\pi$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Angle en $A$ pour $A(1+i)$, $B(3+i)$, $C(1+5i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1+i$, $b=3+i$ et $c=1+5i$. L'angle $(\overrightarrow{AB}\,;\overrightarrow{AC})$ a-t-il pour mesure $\frac{\pi}{2}$ modulo $2\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Triangle rectangle isocèle en $A$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=1+i$ et $c=-1+i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\frac{c-a}{b-a}=i$`, r`$(\overrightarrow{AB};\overrightarrow{AC})\equiv\frac{\pi}{2}\pmod{2\pi}$`, r`$AB=AC$`, r`$BC=AB$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Angle pour $A(1+i)$, $B(2+3i)$, $C(4+2i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1+i$, $b=2+3i$ et $c=4+2i$. Quelle est la valeur de $\frac{4}{\pi}\arg\left(\frac{c-a}{b-a}\right)$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p5-s3": [
    { title: r`Rapport $AC/AB$ pour $A(0)$, $B(2)$, $C(4i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=2$ et $c=4i$. Quelle est la valeur de $\left|\frac{c-a}{b-a}\right|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Interprétation du module du quotient`, prompt: r`Soient $A$, $B$ et $C$ trois points distincts d'affixes $a$, $b$ et $c$. Le module $\left|\frac{c-a}{b-a}\right|$ est égal à :`, type: "qcm", options: [r`$\frac{AB}{AC}$`, r`$\frac{AC}{AB}$`, r`$AB\times AC$`, r`$\frac{BC}{AB}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Angle en $A$ pour $A(1)$, $B(2+i)$, $C(1+2i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=2+i$ et $c=1+2i$. L'angle $(\overrightarrow{AB}\,;\overrightarrow{AC})$ a-t-il pour mesure $\frac{\pi}{4}$ modulo $2\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Longueur $AB$ pour $A(i)$, $B(2+i)$, $C(1+2i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=i$, $b=2+i$ et $c=1+2i$. Quelle est la valeur de la longueur $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Égalité de longueurs dans le triangle $ABC$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=2+i$ et $c=1+2i$. Quelle égalité de longueurs est vraie ?`, type: "qcm", options: [r`$AB=AC$`, r`$AB=BC$`, r`$AC=BC$`, r`$AB=2BC$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Carré de la longueur $BC$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=2+i$ et $c=1+2i$. Quelle est la valeur de $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Angle $(\overrightarrow{AB};\overrightarrow{AM})$`, prompt: r`Soient $A(a)$ et $B(b)$ deux points distincts, et $M$ un point d'affixe $z$ distinct de $A$. L'angle $(\overrightarrow{AB}\,;\overrightarrow{AM})$ est égal à :`, type: "qcm", options: [r`$\arg(z-a)$`, r`$\arg(b-a)$`, r`$\arg\left(\frac{z-a}{b-a}\right)$`, r`$\arg\left(\frac{b-a}{z-a}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Triangle isocèle en $C$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=i$, $b=2+i$ et $c=1+2i$. Le triangle $ABC$ est-il isocèle en $C$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Longueurs et rapport`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=2+i$ et $c=1+2i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$AB=\sqrt2$`, r`$AC=2$`, r`$\left|\frac{c-a}{b-a}\right|=\sqrt2$`, r`$BC=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Module du quotient égal à $1$`, prompt: r`Soient $A$, $B$ et $C$ trois points distincts d'affixes $a$, $b$ et $c$. Si $\left|\frac{c-a}{b-a}\right|=1$, alors :`, type: "qcm", options: [r`$AC=AB$`, r`$AC=2AB$`, r`$AB=2AC$`, r`$BC=AB$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Rapport $AC/AB$ pour $A(1+i)$, $B(3+i)$, $C(1+5i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1+i$, $b=3+i$ et $c=1+5i$. Quelle est la valeur de $\left|\frac{c-a}{b-a}\right|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Nature du triangle $ABC$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=i$, $b=2+i$ et $c=1+2i$. Que peut-on dire du triangle $ABC$ ?`, type: "qcm", options: [r`le triangle $ABC$ est équilatéral`, r`le triangle $ABC$ est rectangle isocèle en $C$`, r`le triangle $ABC$ est isocèle en $A$ seulement`, r`les points $A$, $B$ et $C$ sont alignés`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Rapport $AC/AB$ pour $A(0)$, $B(1+i)$, $C(2i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=1+i$ et $c=2i$. A-t-on $AC=\sqrt2\,AB$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Longueurs et rapport pour $A(1+i)$, $B(3+i)$, $C(1+5i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1+i$, $b=3+i$ et $c=1+5i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$AB=2$`, r`$AC=4$`, r`$\left|\frac{c-a}{b-a}\right|=2$`, r`l'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure $\frac{\pi}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rapport $AC/AB$ pour $A(0)$, $B(1+i)$, $C(1-i)$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=1+i$ et $c=1-i$. Quelle est la valeur de $\left|\frac{c-a}{b-a}\right|$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Longueur $BC$ dans un triangle équilatéral`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=2$ et $c=1+i\sqrt3$. Quelle est la valeur de la longueur $BC$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Reconnaître un triangle équilatéral`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=2$ et $c=1+i\sqrt3$. Que peut-on en déduire ?`, type: "qcm", options: [r`le triangle $ABC$ est rectangle en $A$`, r`le triangle $ABC$ est isocèle en $A$ seulement`, r`les points $A$, $B$ et $C$ sont alignés`, r`le triangle $ABC$ est équilatéral`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Triangle rectangle en $A$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1+i$, $b=3+i$ et $c=1+5i$. Le triangle $ABC$ est-il rectangle en $A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Triangle rectangle isocèle en $B$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1$, $b=2+i$ et $c=1+2i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$BC=\sqrt2$`, r`$AB=BC$`, r`le triangle $ABC$ est rectangle isocèle en $B$`, r`le triangle $ABC$ est équilatéral`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Carré de la longueur $BC$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=1+i$, $b=3+i$ et $c=1+3i$. Quelle est la valeur de $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p5-s4": [
    { title: r`Argument du conjugué de $1+i$`, prompt: r`Pour $z=1+i$, quelle est la valeur de $\frac{4}{\pi}\arg(\overline{z})$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Argument de $-z$`, prompt: r`Pour $z\in\mathbb{C}^*$, l'argument de $-z$ est égal, modulo $2\pi$, à :`, type: "qcm", options: [r`$\arg(z)$`, r`$\arg(z)+\frac{\pi}{2}$`, r`$\arg(z)+\pi$`, r`$-\arg(z)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Argument du conjugué`, prompt: r`Pour $z=1+i$, a-t-on $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Argument de $z\overline{z}$`, prompt: r`Pour $z=1+i$, quel est l'argument principal de $z\overline{z}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Argument d'un produit`, prompt: r`Pour $z$ et $z'$ deux nombres complexes non nuls, $\arg(zz')$ est égal, modulo $2\pi$, à :`, type: "qcm", options: [r`$\arg(z)+\arg(z')$`, r`$\arg(z)-\arg(z')$`, r`$\arg(z)\arg(z')$`, r`$-\arg(z)-\arg(z')$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Argument de $z^2$ pour $z=1+i$`, prompt: r`Pour $z=1+i$, quelle est la valeur de $\frac{2}{\pi}\arg(z^2)$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Effet d'une symétrie centrale sur les arguments`, prompt: r`La symétrie centrale de centre $O$ transforme un point d'affixe $z$ en un point d'affixe $-z$. Sur les arguments, cela revient à :`, type: "qcm", options: [r`ne rien changer`, r`ajouter $\pi$`, r`prendre l'opposé`, r`ajouter $\frac{\pi}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Argument du conjugué de $\sqrt3+i$`, prompt: r`Pour $z=\sqrt3+i$, l'argument de $\overline{z}$ est-il égal à $-\frac{\pi}{6}$ modulo $2\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Règles sur les arguments`, prompt: r`Cocher les égalités vraies pour $z$ et $z'$ deux nombres complexes non nuls.`, type: "multi", options: [r`$\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$`, r`$\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$`, r`$\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$`, r`$\arg(zz')\equiv\arg(z)\arg(z')\pmod{2\pi}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Argument d'un produit donné`, prompt: r`Soient $z$ et $z'$ deux nombres complexes non nuls tels que $\arg(z)\equiv\frac{\pi}{6}$ et $\arg(z')\equiv\frac{\pi}{3}$ modulo $2\pi$. Alors $\arg(zz')\equiv$ :`, type: "qcm", options: [r`$\frac{\pi}{9}$`, r`$\frac{\pi}{3}$`, r`$\frac{\pi}{6}$`, r`$\frac{\pi}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Argument de $zz'$ pour $z=i$ et $z'=-1$`, prompt: r`Pour $z=i$ et $z'=-1$, quelle est la valeur de $\frac{2}{\pi}\arg(zz')$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Composition de deux rotations`, prompt: r`Composer une rotation de centre $O$ et d'angle $\frac{\pi}{3}$ avec une rotation de centre $O$ et d'angle $\frac{\pi}{6}$ donne une rotation de centre $O$ et d'angle :`, type: "qcm", options: [r`$\frac{\pi}{9}$`, r`$\frac{\pi}{2}$`, r`$\frac{\pi}{18}$`, r`$\frac{2\pi}{9}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Alignement de $1$, $1+i$ et $1+2i$`, prompt: r`Les points d'affixes $1$, $1+i$ et $1+2i$ sont-ils alignés ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Symétrie et rotation`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`la symétrie par rapport à l'axe réel change un angle orienté en son opposé`, r`la symétrie centrale de centre $O$ ajoute $\pi$ à un argument`, r`composer deux rotations de même centre d'angles $\theta$ et $\theta'$ donne une rotation d'angle $\theta+\theta'$`, r`$\arg(\overline{z})\equiv\arg(z)\pmod{2\pi}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Argument de $z^4$ pour $z=1+i$`, prompt: r`Pour $z=1+i$, quelle est la valeur de $\frac{1}{\pi}\arg(z^4)$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Argument de $z^5$ pour $z=e^{i\pi/3}$`, prompt: r`Pour $z=e^{i\pi/3}$, quelle est la valeur de $\frac{3}{\pi}\arg(z^5)$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Critère d'alignement`, prompt: r`Soient $A(a)$, $B(b)$ et $C(c)$ trois points distincts. Les points $A$, $B$ et $C$ sont alignés si et seulement si :`, type: "qcm", options: [r`$\frac{c-a}{b-a}=1$`, r`$\frac{c-a}{b-a}=i$`, r`$\frac{c-a}{b-a}\in\mathbb{R}$`, r`$\frac{c-a}{b-a}\in i\mathbb{R}^*$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Alignement de $0$, $1+i$ et $2+2i$`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=1+i$ et $c=2+2i$. Les points $A$, $B$ et $C$ sont-ils alignés ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Alignement et argument`, prompt: r`Les points $A$, $B$ et $C$ ont pour affixes $a=0$, $b=1+i$ et $c=2+2i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\frac{c-a}{b-a}=2$`, r`les points $A$, $B$ et $C$ sont alignés`, r`$\arg\left(\frac{c-a}{b-a}\right)\equiv0\pmod{2\pi}$`, r`les points $A$, $B$ et $C$ forment un triangle équilatéral`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Argument de $zz'$ pour $z=e^{i\pi/4}$ et $z'=e^{i\pi/3}$`, prompt: r`Pour $z=e^{i\pi/4}$ et $z'=e^{i\pi/3}$, quelle est la valeur de $\frac{12}{\pi}\arg(zz')$, où $\arg$ désigne l'argument principal ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p6-s0": [
    { title: r`Critère d'alignement`, prompt: r`Soit $A$, $B$, $C$ trois points distincts du plan complexe d'affixes respectives $a$, $b$, $c$. Les points $A$, $B$ et $C$ sont alignés si et seulement si :`, type: "qcm", options: [r`$\frac{c-a}{b-a}\in i\mathbb{R}$`, r`$\frac{c-a}{b-a}\in\mathbb{R}$`, r`$\left|\frac{c-a}{b-a}\right|=1$`, r`$\frac{c-a}{b-a}\in\mathbb{R}^+$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Quotient pour trois points alignés`, prompt: r`Soit $A(1)$, $B(2+i)$ et $C(4+3i)$. Que vaut le quotient $\frac{c-a}{b-a}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Signe du quotient`, prompt: r`Vrai ou faux : si $A$, $B$, $C$ sont trois points distincts alignés, alors le nombre complexe $\frac{c-a}{b-a}$ peut être négatif. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Trouver l'affixe d'un point aligné`, prompt: r`Soit $A(0)$, $B(1+i)$ et $C(x+3i)$ où $x$ est un réel. Pour quelle valeur de $x$ les points $A$, $B$ et $C$ sont-ils alignés ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Reconnaître un alignement`, prompt: r`On considère les points $A(0)$, $B(1+i)$ et $C(2+2i)$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Les points sont alignés et $\frac{c-a}{b-a}=2$.`, r`Les points sont alignés et $\frac{c-a}{b-a}=1$.`, r`Les points ne sont pas alignés.`, r`Les points sont alignés et $\frac{c-a}{b-a}=-2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Point aligné sur l'axe réel`, prompt: r`Soit $A(0)$ et $B(2)$. Lequel des points suivants forme avec $A$ et $B$ trois points alignés ?`, type: "qcm", options: [r`$D(1+i)$`, r`$D(3i)$`, r`$D(2+2i)$`, r`$D(5)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Quotient réel pour un alignement`, prompt: r`Soit $A(i)$, $B(1+2i)$ et $C(4+5i)$. Que vaut le quotient $\frac{c-a}{b-a}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Tester un alignement`, prompt: r`Vrai ou faux : les points d'affixes $a=0$, $b=1+i$ et $c=2+i$ sont alignés. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Quotient pour $A(1+i)$, $B(2+3i)$, $C(3+5i)$`, prompt: r`Soit $A(1+i)$, $B(2+3i)$ et $C(3+5i)$. Que vaut le quotient $\frac{c-a}{b-a}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Alignements avec $A(0)$ et $B(1+i)$`, prompt: r`Soit $A(0)$ et $B(1+i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$C(2+2i)$ est aligné avec $A$ et $B$.`, r`$D(2-i)$ est aligné avec $A$ et $B$.`, r`Le point d'affixe $3+3i$ est aligné avec $A$ et $B$.`, r`Le point d'affixe $i$ est aligné avec $A$ et $B$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Point aligné avec deux points donnés`, prompt: r`Soit $A(1+2i)$ et $B(3+i)$. Lequel des points $C$ suivants donne des points $A$, $B$ et $C$ alignés ?`, type: "qcm", options: [r`$C(4+4i)$`, r`$C(5)$`, r`$C(i)$`, r`$C(1-2i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Alignement sur une droite verticale`, prompt: r`Soit $A(1)$, $B(1+2i)$ et $C(x+4i)$ où $x$ est un réel. Pour quelle valeur de $x$ les points $A$, $B$ et $C$ sont-ils alignés ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Tester l'alignement de $1$, $1+i$ et $2i$`, prompt: r`Vrai ou faux : les points d'affixes $a=1$, $b=1+i$ et $c=2i$ sont alignés. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Déterminer l'ordonnée d'un point aligné`, prompt: r`Soit $A(2+i)$, $B(4+3i)$ et $C(8+yi)$ où $y$ est un réel. Pour quelle valeur de $y$ les points $A$, $B$ et $C$ sont-ils alignés ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Alignements avec $A(1+i)$ et $B(2+2i)$`, prompt: r`Soit $A(1+i)$ et $B(2+2i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le point $C(4+4i)$ est aligné avec $A$ et $B$.`, r`Le point $D(-1-i)$ est aligné avec $A$ et $B$.`, r`Le point $E(0)$ est aligné avec $A$ et $B$.`, r`Le point $F(2i)$ est aligné avec $A$ et $B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Condition d'alignement avec paramètre`, prompt: r`Soit $A(1+i)$, $B(3-i)$ et $C(x+2i)$ où $x$ est un réel. Les points $A$, $B$ et $C$ sont alignés si et seulement si :`, type: "qcm", options: [r`$x=2$`, r`$x=-2$`, r`$x=0$`, r`$x=4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Alignement et paramètre réel`, prompt: r`Soit $A(1+2i)$, $B(4+3i)$ et $C(7+yi)$ où $y$ est un réel. Pour quelle valeur de $y$ les points $A$, $B$ et $C$ sont-ils alignés ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Alignement de $1+i$, $3+2i$ et $7+4i$`, prompt: r`Vrai ou faux : les points d'affixes $a=1+i$, $b=3+2i$ et $c=7+4i$ sont alignés. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Paramètre pour un alignement`, prompt: r`Soit $A(2+i)$, $B(5-2i)$ et $C(6+mi)$ où $m$ est un réel. Pour quelle valeur de $m$ les points $A$, $B$ et $C$ sont-ils alignés ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
    { title: r`Alignements avec $A(1+i)$ et $B(3+2i)$`, prompt: r`Soit $A(1+i)$ et $B(3+2i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le point $C(5+3i)$ est aligné avec $A$ et $B$.`, r`Le point $D(-1)$ est aligné avec $A$ et $B$.`, r`Le point $E(4+2i)$ est aligné avec $A$ et $B$.`, r`Le point $F(1+2i)$ est aligné avec $A$ et $B$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p6-s1": [
    { title: r`Critère d'orthogonalité en $A$`, prompt: r`Soit $A$, $B$, $C$ trois points distincts du plan complexe d'affixes respectives $a$, $b$, $c$. Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si :`, type: "qcm", options: [r`$\frac{c-a}{b-a}\in\mathbb{R}$`, r`$\frac{c-a}{b-a}\in i\mathbb{R}$`, r`$\left|\frac{c-a}{b-a}\right|=1$`, r`$\operatorname{Im}\left(\frac{c-a}{b-a}\right)=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie imaginaire du quotient`, prompt: r`Soit $A(1)$, $B(3)$ et $C(1+4i)$. Les droites $(AB)$ et $(AC)$ sont perpendiculaires. Que vaut la partie imaginaire de $\frac{c-a}{b-a}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Nature du quotient`, prompt: r`Vrai ou faux : si les droites $(AB)$ et $(AC)$ sont perpendiculaires, alors le quotient $\frac{c-a}{b-a}$ est un imaginaire pur non nul. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Trouver l'abscisse pour un angle droit`, prompt: r`Soit $A(0)$, $B(2+i)$ et $C(x+2i)$ où $x$ est un réel. Pour quelle valeur de $x$ les droites $(AB)$ et $(AC)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Reconnaître un angle droit`, prompt: r`On considère les points $A(0)$, $B(2)$ et $C(i)$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$(AB)\perp(AC)$ et $\frac{c-a}{b-a}=\frac{i}{2}$.`, r`$(AB)\perp(AC)$ et $\frac{c-a}{b-a}=2i$.`, r`Les points $A$, $B$ et $C$ sont alignés.`, r`$(AB)\perp(AC)$ et $\frac{c-a}{b-a}=-\frac{i}{2}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Quotient imaginaire pur`, prompt: r`Lequel des quotients suivants correspond à des droites $(AB)$ et $(AC)$ perpendiculaires en $A$ ?`, type: "qcm", options: [r`$\frac{c-a}{b-a}=3$`, r`$\frac{c-a}{b-a}=-1$`, r`$\frac{c-a}{b-a}=-2i$`, r`$\frac{c-a}{b-a}=1+i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire pour un triangle rectangle`, prompt: r`Soit $A(1+i)$, $B(3+2i)$ et $C(3i)$. Que vaut la partie imaginaire de $\frac{c-a}{b-a}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Partie réelle nulle et orthogonalité`, prompt: r`Vrai ou faux : si $A$, $B$, $C$ sont trois points distincts et si $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$, alors les droites $(AB)$ et $(AC)$ sont perpendiculaires. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Angle droit et paramètre réel`, prompt: r`Soit $A(0)$, $B(1+i)$ et $C(y+2i)$ où $y$ est un réel. Pour quelle valeur de $y$ les droites $(AB)$ et $(AC)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Triangle rectangle en $A$ pour $A(0)$, $B(1+i)$, $C(1-i)$`, prompt: r`Soit $A(0)$, $B(1+i)$ et $C(1-i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$(AB)\perp(AC)$`, r`$\frac{c-a}{b-a}=-i$`, r`Le triangle $ABC$ est rectangle en $A$.`, r`$\frac{c-a}{b-a}\in\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Critère sans quotient`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si :`, type: "qcm", options: [r`$\operatorname{Im}\bigl((c-a)\overline{(b-a)}\bigr)=0$`, r`$(c-a)\overline{(b-a)}\in\mathbb{R}$`, r`$\operatorname{Re}\bigl((c-a)(b-a)\bigr)=0$`, r`$\operatorname{Re}\bigl((c-a)\overline{(b-a)}\bigr)=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie imaginaire d'un quotient`, prompt: r`Soit $A(1+2i)$, $B(4+3i)$ et $C(-1+8i)$. Que vaut $\operatorname{Im}\left(\frac{c-a}{b-a}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Module $1$ et angle droit`, prompt: r`Vrai ou faux : les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $\left|\frac{c-a}{b-a}\right|=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Angle droit en $A$ et paramètre`, prompt: r`Soit $A(1+i)$, $B(3+2i)$ et $C(x+5i)$ où $x$ est un réel. Pour quelle valeur de $x$ les droites $(AB)$ et $(AC)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Orthogonalité avec $A(i)$ et $B(2+i)$`, prompt: r`Soit $A(i)$ et $B(2+i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le point $C(2i)$ donne $(AB)\perp(AC)$.`, r`Le point $C(-3i)$ donne $(AB)\perp(AC)$.`, r`Le point $C(2+2i)$ donne $(AB)\perp(AC)$.`, r`Le point $C(1+i)$ donne $(AB)\perp(AC)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Valeur du quotient pour un triangle rectangle`, prompt: r`Soit $A(1+2i)$, $B(4+2i)$ et $C(1+5i)$. Que vaut $\frac{c-a}{b-a}$ ?`, type: "qcm", options: [r`$-i$`, r`$1$`, r`$i$`, r`$3i$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Angle droit et paramètre`, prompt: r`Soit $A(2+i)$, $B(5+2i)$ et $C(x+4i)$ où $x$ est un réel. Pour quelle valeur de $x$ les droites $(AB)$ et $(AC)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Produit scalaire et orthogonalité`, prompt: r`Vrai ou faux : si les droites $(AB)$ et $(AC)$ sont perpendiculaires, alors $\operatorname{Re}\bigl((c-a)\overline{(b-a)}\bigr)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Triangle rectangle en $B$`, prompt: r`Soit $A(1+i)$, $B(3+2i)$ et $C(5+yi)$ où $y$ est un réel. Pour quelle valeur de $y$ le triangle $ABC$ est-il rectangle en $B$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
    { title: r`Propriétés du triangle pour $A(1+2i)$, $B(4+2i)$, $C(1+5i)$`, prompt: r`Soit $A(1+2i)$, $B(4+2i)$ et $C(1+5i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$(AB)\perp(AC)$`, r`$\frac{c-a}{b-a}=i$`, r`Le triangle $ABC$ est isocèle en $A$.`, r`$\frac{c-a}{b-a}\in\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p6-s2": [
    { title: r`Critère d'orthogonalité de deux droites`, prompt: r`Soit $A$, $B$, $C$, $D$ quatre points avec $A\ne B$ et $C\ne D$, d'affixes $a$, $b$, $c$, $d$. Les droites $(AB)$ et $(CD)$ sont perpendiculaires si et seulement si :`, type: "qcm", options: [r`$\frac{d-c}{b-a}\in\mathbb{R}^*$`, r`$\frac{d-c}{b-a}\in i\mathbb{R}^*$`, r`$\frac{d-c}{b-a}\in\mathbb{R}$`, r`$\left|\frac{d-c}{b-a}\right|=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie imaginaire du quotient`, prompt: r`Soit $A(0)$, $B(1+i)$, $C(1)$ et $D(-1+2i)$. Les droites $(AB)$ et $(CD)$ sont perpendiculaires. Que vaut $\operatorname{Im}\left(\frac{d-c}{b-a}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Quotient de droites parallèles`, prompt: r`Vrai ou faux : si les droites $(AB)$ et $(CD)$ sont parallèles, alors $\frac{d-c}{b-a}\in\mathbb{R}^*$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Trouver l'abscisse pour des droites parallèles`, prompt: r`Soit $A(0)$, $B(2+i)$, $C(1+i)$ et $D(x+3i)$ où $x$ est un réel. Pour quelle valeur de $x$ les droites $(AB)$ et $(CD)$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Position relative de deux droites`, prompt: r`On considère les points $A(0)$, $B(2)$, $C(i)$ et $D(2i)$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Les droites $(AB)$ et $(CD)$ sont perpendiculaires et $\frac{d-c}{b-a}=\frac{i}{2}$.`, r`Les droites $(AB)$ et $(CD)$ sont parallèles.`, r`Les droites $(AB)$ et $(CD)$ sont perpendiculaires et $\frac{d-c}{b-a}=2i$.`, r`Les droites $(AB)$ et $(CD)$ ne sont ni parallèles ni perpendiculaires.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Critère de parallélisme`, prompt: r`Soit $A$, $B$, $C$, $D$ quatre points avec $A\ne B$ et $C\ne D$. Les droites $(AB)$ et $(CD)$ sont parallèles si et seulement si :`, type: "qcm", options: [r`$\frac{d-c}{b-a}\in i\mathbb{R}^*$`, r`$\left|\frac{d-c}{b-a}\right|=1$`, r`$\frac{d-c}{b-a}\in\mathbb{R}^+$`, r`$\frac{d-c}{b-a}\in\mathbb{R}^*$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Déterminer un point pour des droites parallèles`, prompt: r`Soit $A(1)$, $B(3+i)$, $C(0)$ et $D(x+2i)$ où $x$ est un réel. Pour quelle valeur de $x$ les droites $(AB)$ et $(CD)$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Critère sans quotient`, prompt: r`Vrai ou faux : les droites $(AB)$ et $(CD)$ sont perpendiculaires si et seulement si $\operatorname{Re}\bigl((d-c)\overline{(b-a)}\bigr)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Orthogonalité avec un paramètre`, prompt: r`Soit $A(0)$, $B(2)$, $C(1+i)$ et $D(x+3i)$ où $x$ est un réel. Pour quelle valeur de $x$ les droites $(AB)$ et $(CD)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Parallélisme et perpendicularité avec $A(0)$ et $B(1+i)$`, prompt: r`Soit $A(0)$ et $B(1+i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$C(1)$ et $D(2+i)$ donnent $(AB)\parallel(CD)$.`, r`$C(i)$ et $D(-1+2i)$ donnent $(AB)\perp(CD)$.`, r`$C(1)$ et $D(2+2i)$ donnent $(AB)\parallel(CD)$.`, r`$C(2)$ et $D(2+2i)$ donnent $(AB)\perp(CD)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Choisir $D$ pour obtenir des droites perpendiculaires`, prompt: r`Soit $A(1+i)$, $B(3+2i)$ et $C(0)$. Lequel des points $D$ suivants donne des droites $(AB)$ et $(CD)$ perpendiculaires ?`, type: "qcm", options: [r`$D(4+2i)$`, r`$D(1+i)$`, r`$D(-1+2i)$`, r`$D(-2+i)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Ordonnée pour une perpendicularité`, prompt: r`Soit $A(1+i)$, $B(4+2i)$, $C(1+i)$ et $D(3+yi)$ où $y$ est un réel. Pour quelle valeur de $y$ les droites $(AB)$ et $(CD)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Signe du quotient et parallélisme`, prompt: r`Vrai ou faux : pour que les droites $(AB)$ et $(CD)$ soient parallèles, il faut et il suffit que $\frac{d-c}{b-a}$ soit un réel positif. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Déterminer un point pour des droites parallèles`, prompt: r`Soit $A(2+i)$, $B(5+3i)$, $C(1)$ et $D(x+4i)$ où $x$ est un réel. Pour quelle valeur de $x$ les droites $(AB)$ et $(CD)$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Parallélisme ou perpendicularité avec $A(1+2i)$ et $B(4+5i)$`, prompt: r`Soit $A(1+2i)$ et $B(4+5i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$C(0)$ et $D(2+2i)$ donnent $(AB)\parallel(CD)$.`, r`$C(1)$ et $D(-1+3i)$ donnent $(AB)\perp(CD)$.`, r`$C(0)$ et $D(1+3i)$ donnent $(AB)\parallel(CD)$.`, r`$C(2)$ et $D(2+3i)$ donnent $(AB)\perp(CD)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Choisir $D$ pour obtenir des droites perpendiculaires`, prompt: r`Soit $A(1+i)$, $B(3+2i)$ et $C(2i)$. Lequel des points $D$ suivants donne des droites $(AB)$ et $(CD)$ perpendiculaires ?`, type: "qcm", options: [r`$D(-1+2i)$`, r`$D(-1+4i)$`, r`$D(1+3i)$`, r`$D(4+3i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Perpendicularité et ordonnée décimale`, prompt: r`Soit $A(1+i)$, $B(4-i)$, $C(2+3i)$ et $D(5+yi)$ où $y$ est un réel. Pour quelle valeur de $y$ les droites $(AB)$ et $(CD)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 5 },
    { title: r`Produit sans conjugué`, prompt: r`Vrai ou faux : les droites $(AB)$ et $(CD)$ sont perpendiculaires si et seulement si $\operatorname{Re}\bigl((d-c)(b-a)\bigr)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Point sur une droite et perpendicularité`, prompt: r`Soit $A(1+2i)$, $B(3+i)$ et $C(2i)$. On note $D$ le point d'affixe $x+ix$ avec $x$ réel tel que les droites $(AB)$ et $(CD)$ soient perpendiculaires. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
    { title: r`Positions relatives avec $A(1+i)$ et $B(3+2i)$`, prompt: r`Soit $A(1+i)$ et $B(3+2i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$C(0)$ et $D(-1+2i)$ donnent $(AB)\perp(CD)$.`, r`$C(1)$ et $D(5+3i)$ donnent $(AB)\parallel(CD)$.`, r`$C(i)$ et $D(3+2i)$ donnent $(AB)\perp(CD)$.`, r`$C(0)$ et $D(4+2i)$ donnent $(AB)\perp(CD)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p6-s3": [
    { title: r`Critère de cocyclicité ou d'alignement`, prompt: r`Soit $A$, $B$, $C$, $D$ quatre points distincts d'affixes respectives $a$, $b$, $c$, $d$. On pose $Q=\frac{(c-a)(d-b)}{(c-b)(d-a)}$. Les points $A$, $B$, $C$, $D$ sont cocycliques ou alignés si et seulement si :`, type: "qcm", options: [r`$Q\in i\mathbb{R}^*$`, r`$Q\in\mathbb{R}$`, r`$Q=1$`, r`$|Q|=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Quotient pour quatre points cocycliques`, prompt: r`Soit $A(0)$, $B(2)$, $C(1+i)$ et $D(1-i)$. Que vaut le nombre complexe $Q=\frac{(c-a)(d-b)}{(c-b)(d-a)}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Réciproque du critère`, prompt: r`Vrai ou faux : d'après le théorème, si $Q\in\mathbb{R}$, alors les quatre points distincts $A$, $B$, $C$, $D$ sont cocycliques ou alignés. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Déterminer une ordonnée pour la cocyclicité`, prompt: r`Soit $A(0)$, $B(2)$, $C(1+i)$ et $D(1+yi)$ où $y$ est un réel, avec $D$ distinct de $A$, $B$ et $C$. Pour quelle valeur de $y$ les quatre points sont-ils cocycliques ou alignés ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Reconnaître quatre points cocycliques`, prompt: r`On considère les points $A(1)$, $B(3)$, $C(2+i)$ et $D(2-i)$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Les points sont alignés.`, r`$Q=1$ et les points sont cocycliques.`, r`$Q=-1$ et les points sont cocycliques.`, r`$Q=-i$ et les points ne sont ni cocycliques ni alignés.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Quotient pour quatre points alignés`, prompt: r`Soit $A(0)$, $B(1)$, $C(2)$ et $D(3)$. Que vaut le nombre complexe $Q=\frac{(c-a)(d-b)}{(c-b)(d-a)}$ ?`, type: "qcm", options: [r`$\frac{4}{3}$`, r`$-\frac{4}{3}$`, r`$\frac{3}{4}$`, r`$Q$ n'est pas réel.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calculer le quotient pour un carré`, prompt: r`Soit $A(0)$, $B(2)$, $C(2i)$ et $D(2+2i)$. Que vaut le nombre complexe $Q=\frac{(c-a)(d-b)}{(c-b)(d-a)}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Alignement imposé par la réalité du quotient`, prompt: r`Vrai ou faux : si $Q\in\mathbb{R}$, alors les quatre points distincts $A$, $B$, $C$, $D$ sont nécessairement alignés. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Déterminer une abscisse pour la cocyclicité`, prompt: r`Soit $A(1)$, $B(3)$, $C(1+2i)$ et $D(x+2i)$ où $x$ est un réel, avec $D$ distinct de $A$, $B$ et $C$. Pour quelle valeur de $x$ les quatre points sont-ils cocycliques ou alignés ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Propriétés de quatre points alignés`, prompt: r`Soit $A(0)$, $B(1)$, $C(3)$ et $D(4)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$Q\in\mathbb{R}$`, r`$Q=\frac{9}{8}$`, r`Les quatre points sont cocycliques.`, r`$Q\in i\mathbb{R}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Quotient et configuration de quatre points`, prompt: r`Soit $A(1)$, $B(2+i)$, $C(1+2i)$ et $D(i)$. Que peut-on affirmer ?`, type: "qcm", options: [r`$Q=-2$ et les points sont cocycliques.`, r`$Q=2$ et les points sont cocycliques.`, r`$Q=2$ et les points sont alignés.`, r`$Q=2i$ et les points ne sont ni cocycliques ni alignés.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Paramètre réel et cercle circonscrit`, prompt: r`Soit $A(1+i)$, $B(3+2i)$, $C(2i)$ et $D(x+i)$ où $x$ est un réel, avec $D$ distinct de $A$, $B$ et $C$. Pour quelle valeur de $x$ les quatre points sont-ils cocycliques ou alignés ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Signe du quotient pour des points alignés`, prompt: r`Vrai ou faux : si quatre points distincts sont alignés, alors $Q$ est un réel strictement positif. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Quotient pour quatre points d'un même cercle`, prompt: r`Soit $A(5)$, $B(3+4i)$, $C(-5)$ et $D(3-4i)$. Que vaut le nombre complexe $Q=\frac{(c-a)(d-b)}{(c-b)(d-a)}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Propriétés de quatre points cocycliques`, prompt: r`Soit $A(0)$, $B(4)$, $C(2+2i)$ et $D(2-2i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$Q\in\mathbb{R}$`, r`$Q=-1$`, r`Les quatre points sont cocycliques.`, r`Les quatre points sont alignés.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Déterminer un point sur l'axe imaginaire`, prompt: r`Soit $A(1+i)$, $B(3+2i)$ et $C(2i)$. Pour quelle valeur du réel $m$ le point $D(mi)$, distinct de $A$, $B$ et $C$, forme-t-il avec $A$, $B$, $C$ quatre points cocycliques ou alignés ?`, type: "qcm", options: [r`$m=1$`, r`$m=2$`, r`$m=4$`, r`$m=3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Rayon du cercle circonscrit`, prompt: r`Dans le plan complexe, on considère les points $A(1)$, $B(3)$ et $C(2+2i)$. Le cercle passant par ces trois points a pour rayon $r$. Que vaut $r^2$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5625 }, difficulty: 5 },
    { title: r`Quotient négatif et alignement`, prompt: r`Vrai ou faux : si $Q$ est un réel strictement négatif, alors les quatre points distincts $A$, $B$, $C$, $D$ sont alignés. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Paramètre et cercle passant par l'origine`, prompt: r`Soit $A(0)$, $B(2)$, $C(2i)$ et $D(x+2ix)$ où $x$ est un réel, avec $D$ distinct de $A$, $B$ et $C$. Pour quelle valeur de $x$ les quatre points sont-ils cocycliques ou alignés ?`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 6 },
    { title: r`Étudier quatre points sur un cercle`, prompt: r`Soit $A(1+i)$, $B(3+2i)$, $C(2i)$ et $D(3i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$Q=\frac{2}{3}$`, r`$Q\in\mathbb{R}$`, r`Les quatre points sont alignés.`, r`Les quatre points sont cocycliques.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p6-s4": [
    { title: r`Critère du triangle équilatéral direct`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Le triangle $ABC$ est équilatéral direct si et seulement si :`, type: "qcm", options: [r`$\frac{c-a}{b-a}=e^{-i\frac{\pi}{3}}$`, r`$\frac{c-a}{b-a}=i$`, r`$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}$`, r`$\frac{c-a}{b-a}=-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Partie réelle du troisième sommet`, prompt: r`Soit $A(0)$ et $B(2)$. On note $C$ le point tel que le triangle $ABC$ soit équilatéral direct. Quelle est la partie réelle de l'affixe $c$ de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Reconnaître un triangle équilatéral indirect`, prompt: r`Vrai ou faux : si $\frac{c-a}{b-a}=e^{-i\frac{\pi}{3}}$, alors le triangle $ABC$ est équilatéral indirect. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Abscisse du troisième sommet`, prompt: r`Soit $A(1)$ et $B(3)$. On note $C$ le point tel que le triangle $ABC$ soit équilatéral direct. Quelle est la partie réelle de l'affixe $c$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Choisir le troisième sommet`, prompt: r`Soit $A(0)$ et $B(1)$. Lequel des points $C$ suivants donne un triangle $ABC$ équilatéral direct ?`, type: "qcm", options: [r`$c=\frac12+i\frac{\sqrt3}{2}$`, r`$c=\frac12-i\frac{\sqrt3}{2}$`, r`$c=i$`, r`$c=1+i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nature d'un triangle donné`, prompt: r`On considère les points $A(0)$, $B(1)$ et $C\left(\frac12+i\frac{\sqrt3}{2}\right)$. Quelle est la nature du triangle $ABC$ ?`, type: "qcm", options: [r`Équilatéral direct`, r`Équilatéral indirect`, r`Rectangle isocèle en $A$`, r`Les points sont alignés`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Partie réelle pour un triangle indirect`, prompt: r`Soit $A(0)$ et $B(4)$. On note $C$ le point tel que le triangle $ABC$ soit équilatéral indirect. Quelle est la partie réelle de l'affixe $c$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Les deux orientations possibles`, prompt: r`Vrai ou faux : si $ABC$ est un triangle équilatéral, alors $\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}$ ou $\frac{c-a}{b-a}=e^{-i\frac{\pi}{3}}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Abscisse avec une translation`, prompt: r`Soit $A(1+i)$ et $B(3+i)$. On note $C$ le point tel que le triangle $ABC$ soit équilatéral direct. Quelle est la partie réelle de l'affixe $c$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Reconnaître les troisièmes sommets`, prompt: r`Soit $A(0)$ et $B(2)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le point $C(1+i\sqrt3)$ donne un triangle équilatéral direct.`, r`Le point $C(1-i\sqrt3)$ donne un triangle équilatéral indirect.`, r`Le point $C(2i)$ donne un triangle équilatéral.`, r`Pour ces deux points $C$, on a $\left|\frac{c-a}{b-a}\right|=1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Caractérisation sans orientation`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Le triangle $ABC$ est équilatéral, sans orientation précisée, si et seulement si :`, type: "qcm", options: [r`$|c-a|=|b-a|$`, r`$\frac{c-a}{b-a}\in\left\{e^{i\frac{\pi}{3}}\,;\,e^{-i\frac{\pi}{3}}\right\}$`, r`$\frac{c-a}{b-a}\in i\mathbb{R}$`, r`$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Aire d'un triangle équilatéral`, prompt: r`Soit $A(1+2i)$ et $B(4+2i)$. On note $C$ le point tel que le triangle $ABC$ soit équilatéral direct. L'aire du triangle $ABC$ s'écrit $k\sqrt3$ avec $k>0$. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 3 },
    { title: r`Orientation d'un triangle équilatéral`, prompt: r`Vrai ou faux : un triangle $ABC$ équilatéral est nécessairement un triangle équilatéral direct. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Partie imaginaire et racines carrées`, prompt: r`Soit $A(0)$ et $B(2\sqrt3+2i)$. On note $C$ le point tel que le triangle $ABC$ soit équilatéral direct. Quelle est la partie imaginaire de l'affixe $c$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Deux triangles sur un même côté`, prompt: r`Soit $A(1)$ et $B(3)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$C_1(2+i\sqrt3)$ donne un triangle $ABC_1$ équilatéral direct.`, r`$C_2(2-i\sqrt3)$ donne un triangle $ABC_2$ équilatéral indirect.`, r`Les deux triangles $ABC_1$ et $ABC_2$ ont le même côté $[AB]$.`, r`Les deux triangles ont le même centre de gravité.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Troisième sommet d'un triangle direct`, prompt: r`Soit $A(1+i)$ et $B(3-i)$. Lequel des points $C$ suivants donne un triangle $ABC$ équilatéral direct ?`, type: "qcm", options: [r`$c=2-\sqrt3+i\sqrt3$`, r`$c=2+\sqrt3-i\sqrt3$`, r`$c=2+\sqrt3+i\sqrt3$`, r`$c=2-\sqrt3-i\sqrt3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Distance entre les deux troisièmes sommets`, prompt: r`Soit $A(1+i)$ et $B(3-i)$. Il existe deux points $C_1$ et $C_2$ tels que les triangles $ABC_1$ et $ABC_2$ soient équilatéraux. Que vaut le carré de la distance $C_1C_2$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 5 },
    { title: r`Symétrie des deux triangles équilatéraux`, prompt: r`Vrai ou faux : si $ABC$ et $ABD$ sont deux triangles équilatéraux de côté $[AB]$, alors $C$ et $D$ sont symétriques par rapport à la droite $(AB)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Distance à l'origine d'un milieu`, prompt: r`Soit $A(0)$ et $B(4)$. On note $C$ le point tel que le triangle $ABC$ soit équilatéral direct, puis $M$ le milieu du segment $[BC]$. Que vaut $OM^2$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 6 },
    { title: r`Étudier deux triangles équilatéraux symétriques`, prompt: r`Soit $A(0)$ et $B(4)$. On note $C$ le point tel que $ABC$ soit équilatéral direct et $D$ le point tel que $ABD$ soit équilatéral indirect. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$C$ a pour affixe $2+2i\sqrt3$.`, r`Le triangle $ACD$ est rectangle en $A$.`, r`$CD^2=48$.`, r`Le quadrilatère $ACBD$ est un carré.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p6-s5": [
    { title: r`Identité polynomiale caractéristique`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Le triangle $ABC$ est équilatéral si et seulement si :`, type: "qcm", options: [r`$a^2+b^2+c^2=0$`, r`$a^2+b^2+c^2=ab+bc+ca$`, r`$a^2+b^2+c^2=2(ab+bc+ca)$`, r`$a^2+b^2+c^2=abc$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ordonnée au carré d'un sommet`, prompt: r`Soit $A(0)$ et $B(1)$. On note $C\left(\frac12+iy\right)$ le point tel que le triangle $ABC$ soit équilatéral, avec $y>0$. Que vaut $y^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Énoncé du théorème`, prompt: r`Vrai ou faux : pour trois points distincts $A$, $B$, $C$ d'affixes $a$, $b$, $c$, le triangle $ABC$ est équilatéral si et seulement si $a^2+b^2+c^2=ab+bc+ca$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie réelle d'une somme de carrés`, prompt: r`Soit $A(0)$, $B(2)$ et $C(1+i\sqrt3)$. Quelle est la partie réelle de $a^2+b^2+c^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Nature d'un triangle donné`, prompt: r`On considère les points $A(0)$, $B(2)$ et $C(1-i\sqrt3)$. Quelle est la nature du triangle $ABC$ ?`, type: "qcm", options: [r`Équilatéral direct`, r`Non équilatéral`, r`Équilatéral indirect`, r`Les points sont alignés`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Forme développée de l'expression`, prompt: r`Pour tous nombres complexes $a$, $b$, $c$, l'expression $a^2+b^2+c^2-ab-bc-ca$ est égale à :`, type: "qcm", options: [r`$(a-b)^2+(b-c)^2+(c-a)^2$`, r`$\frac12\bigl((a-b)^2+(b-c)^2+(c-a)^2\bigr)$`, r`$(a+b+c)^2$`, r`$(a-b)(b-c)(c-a)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Paramètre imaginaire pour un triangle équilatéral`, prompt: r`Soit $A(0)$, $B(2)$ et $C(1+mi)$, où $m$ est un réel strictement positif. Pour que le triangle $ABC$ soit équilatéral, que vaut $m^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Équivalence avec la somme des carrés`, prompt: r`Vrai ou faux : l'égalité $a^2+b^2+c^2=ab+bc+ca$ équivaut à $(a-b)^2+(b-c)^2+(c-a)^2=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Calcul de l'expression pour trois points alignés`, prompt: r`Soit $A(0)$, $B(2)$ et $C(3)$. Que vaut $S=a^2+b^2+c^2-ab-bc-ca$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Vérifier l'identité pour un triangle équilatéral`, prompt: r`Soit $A(0)$, $B(2)$ et $C(1+i\sqrt3)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$S=a^2+b^2+c^2-ab-bc-ca=0$`, r`Le triangle $ABC$ est équilatéral direct.`, r`$a^2+b^2+c^2=0$`, r`Les points $A$, $B$, $C$ sont alignés.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Expression avec les vecteurs`, prompt: r`Soient $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. On pose $u=c-a$ et $v=b-a$. L'égalité $a^2+b^2+c^2=ab+bc+ca$ équivaut à :`, type: "qcm", options: [r`$u^2+uv+v^2=0$`, r`$u^2+v^2=0$`, r`$u^2-2uv+v^2=0$`, r`$u^2-uv+v^2=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Module au carré de l'expression`, prompt: r`Soit $A(0)$, $B(2+i)$ et $C(1+3i)$. Que vaut $\left|a^2+b^2+c^2-ab-bc-ca\right|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Conséquence de l'identité sur les points`, prompt: r`Vrai ou faux : si $a^2+b^2+c^2=ab+bc+ca$, alors les points $A$, $B$, $C$ sont nécessairement distincts. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Module de la somme des carrés`, prompt: r`Soit $A(0)$, $B(1+i)$ et $C$ le point tel que le triangle $ABC$ soit équilatéral. Que vaut $\left|a^2+b^2+c^2\right|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Propriétés d'un triangle équilatéral`, prompt: r`Soit $A$, $B$, $C$ trois points distincts formant un triangle équilatéral. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$a^2+b^2+c^2=ab+bc+ca$`, r`$(a-b)^2+(b-c)^2+(c-a)^2=0$`, r`$|a-b|=|b-c|=|c-a|$`, r`$a+b+c=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équivalence avec le quotient`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. L'égalité $a^2+b^2+c^2=ab+bc+ca$ équivaut à :`, type: "qcm", options: [r`$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}$`, r`$\frac{c-a}{b-a}\in\left\{e^{i\frac{\pi}{3}}\,;\,e^{-i\frac{\pi}{3}}\right\}$`, r`$\frac{c-a}{b-a}\in\mathbb{R}$`, r`$|a-b|=|b-c|=|c-a|=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Produit des paramètres`, prompt: r`Soit $A(0)$, $B(1+i)$ et $C(m+i(1-m))$, où $m$ est un réel. Il existe deux valeurs de $m$ pour lesquelles le triangle $ABC$ est équilatéral. Que vaut leur produit ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 5 },
    { title: r`Distincts ou confondus`, prompt: r`Vrai ou faux : si $a\ne b$ et $a^2+b^2+c^2=ab+bc+ca$, alors les points $A$, $B$, $C$ sont distincts et forment un triangle équilatéral. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Distance entre les deux troisièmes sommets`, prompt: r`Soit $A(0)$, $B(1+i)$. Les deux points $C_1$ et $C_2$ tels que les triangles $ABC_1$ et $ABC_2$ soient équilatéraux ont pour affixes $c_1$ et $c_2$. Que vaut $|c_1-c_2|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
    { title: r`Vérifier l'identité et ses conséquences`, prompt: r`Soit $A(1)$, $B(3)$ et $C(2+i\sqrt3)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$a^2+b^2+c^2=ab+bc+ca$`, r`$a+b+c=0$`, r`$(a-b)^2+(b-c)^2+(c-a)^2=0$`, r`Le triangle $ABC$ est rectangle en $C$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p6-s6": [
    { title: r`Critère du triangle rectangle isocèle`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Le triangle $ABC$ est rectangle isocèle en $A$ si et seulement si :`, type: "qcm", options: [r`$\frac{c-a}{b-a}=-1$`, r`$\frac{c-a}{b-a}\in\{i\,;\,-i\}$`, r`$\left|\frac{c-a}{b-a}\right|=1$`, r`$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie imaginaire du troisième sommet`, prompt: r`Soit $A(0)$ et $B(2)$. On note $C$ le point tel que le triangle $ABC$ soit rectangle isocèle en $A$ et que $\frac{c-a}{b-a}=i$. Quelle est la partie imaginaire de l'affixe $c$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Reconnaître un angle droit en $A$`, prompt: r`Vrai ou faux : si $\frac{c-a}{b-a}=i$, alors le triangle $ABC$ est rectangle isocèle en $A$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie réelle après rotation`, prompt: r`Soit $A(1)$ et $B(3)$. On note $C$ le point tel que le triangle $ABC$ soit rectangle isocèle en $A$ et que $\frac{c-a}{b-a}=i$. Quelle est la partie réelle de l'affixe $c$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Choisir le troisième sommet`, prompt: r`Soit $A(0)$ et $B(1)$. Lequel des points $C$ suivants donne un triangle $ABC$ rectangle isocèle en $A$ ?`, type: "qcm", options: [r`$c=i$`, r`$c=-1$`, r`$c=1+i$`, r`$c=e^{i\frac{\pi}{3}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Identifier le sommet de l'angle droit`, prompt: r`On considère les points $A(0)$, $B(1)$ et $C(-i)$. Quelle est la nature du triangle $ABC$ ?`, type: "qcm", options: [r`Rectangle isocèle en $B$`, r`Rectangle isocèle en $C$`, r`Rectangle isocèle en $A$`, r`Équilatéral`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie réelle avec un vecteur complexe`, prompt: r`Soit $A(0)$ et $B(1+i)$. On note $C$ le point tel que le triangle $ABC$ soit rectangle isocèle en $A$ et que $\frac{c-a}{b-a}=i$. Quelle est la partie réelle de l'affixe $c$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Critère algébrique`, prompt: r`Vrai ou faux : si le triangle $ABC$ est rectangle isocèle en $A$, alors $|c-a|=|b-a|$ et $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie imaginaire avec un signe`, prompt: r`Soit $A(2+i)$ et $B(4+i)$. On note $C$ le point tel que le triangle $ABC$ soit rectangle isocèle en $A$ et que $\frac{c-a}{b-a}=-i$. Quelle est la partie imaginaire de l'affixe $c$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Deux triangles rectangles isocèles symétriques`, prompt: r`Soit $A(0)$ et $B(2)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le point $C(2i)$ donne un triangle rectangle isocèle en $A$.`, r`Le point $C(-2i)$ donne un triangle rectangle isocèle en $A$.`, r`Le point $C(1+i\sqrt3)$ donne un triangle rectangle isocèle en $A$.`, r`Pour ces deux points $C$, on a $BC=2\sqrt2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Caractérisation sans orientation`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Le triangle $ABC$ est rectangle isocèle en $A$, sans orientation précisée, si et seulement si :`, type: "qcm", options: [r`$|c-a|=|b-a|$`, r`$\frac{c-a}{b-a}\in i\mathbb{R}$`, r`$\frac{c-a}{b-a}\in\mathbb{R}$`, r`$\frac{c-a}{b-a}\in\{i\,;\,-i\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Aire d'un triangle rectangle isocèle`, prompt: r`Soit $A(0)$ et $B(2+2i)$. On note $C$ un point tel que le triangle $ABC$ soit rectangle isocèle en $A$. Que vaut l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Sommet de l'angle droit`, prompt: r`Vrai ou faux : si $\frac{c-a}{b-a}=i$, alors le triangle $ABC$ est rectangle isocèle en $B$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Module du troisième sommet`, prompt: r`Soit $A(1+i)$ et $B(3+2i)$. On note $C$ le point tel que le triangle $ABC$ soit rectangle isocèle en $A$ et que $\frac{c-a}{b-a}=i$. Que vaut $|c|$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Propriétés de deux triangles rectangles isocèles`, prompt: r`Soit $A(1)$ et $B(3)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le point $C(1+2i)$ donne un triangle rectangle isocèle en $A$.`, r`Le point $C(1-2i)$ donne un triangle rectangle isocèle en $A$.`, r`Pour ces deux points $C$, on a $AB=AC=2$.`, r`Pour le point $C(1+2i)$, on a $BC=4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Troisième sommet d'un triangle direct`, prompt: r`Soit $A(1+i)$ et $B(3-i)$. Lequel des points $C$ suivants donne un triangle $ABC$ rectangle isocèle en $A$ avec $\frac{c-a}{b-a}=i$ ?`, type: "qcm", options: [r`$c=3-3i$`, r`$c=-1-i$`, r`$c=3+3i$`, r`$c=-1+i$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Carré de l'hypoténuse`, prompt: r`Soit $A(1+i)$ et $B(3-i)$. On note $C$ le point tel que le triangle $ABC$ soit rectangle isocèle en $A$ et que $\frac{c-a}{b-a}=i$. Que vaut $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 5 },
    { title: r`Milieu de l'hypoténuse`, prompt: r`Vrai ou faux : si le triangle $ABC$ est rectangle isocèle en $A$, alors le milieu de $[BC]$ est à égale distance de $A$, $B$ et $C$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Distance entre les deux troisièmes sommets`, prompt: r`Soit $A(1+2i)$ et $B(4+2i)$. Il existe deux points $C_1$ et $C_2$ tels que les triangles $ABC_1$ et $ABC_2$ soient rectangles isocèles en $A$. Que vaut le carré de la distance $C_1C_2$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 6 },
    { title: r`Étudier un triangle rectangle isocèle direct`, prompt: r`Soit $A(0)$ et $B(2+2i)$. On note $C$ le point tel que le triangle $ABC$ soit rectangle isocèle en $A$ et que $\frac{c-a}{b-a}=i$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$C$ a pour affixe $-2+2i$.`, r`$BC^2=16$.`, r`L'aire du triangle $ABC$ vaut $8$.`, r`Le triangle $ABC$ est rectangle isocèle en $B$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p6-s7": [
    { title: r`Critère du triangle isocèle en $A$`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Le triangle $ABC$ est isocèle en $A$ si et seulement si :`, type: "qcm", options: [r`$|c-a|=|c-b|$`, r`$|c-a|=|b-a|$`, r`$\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$`, r`$c-a=b-a$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ordonnée pour un triangle isocèle`, prompt: r`Soit $A(0)$, $B(2)$ et $C(1+iy)$, où $y$ est un réel strictement positif. Pour que le triangle $ABC$ soit isocèle en $A$, que vaut $y^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Critère du module`, prompt: r`Vrai ou faux : le triangle $ABC$ est isocèle en $A$ si et seulement si $\left|\frac{c-a}{b-a}\right|=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Rapport des longueurs`, prompt: r`Soit $A(0)$, $B(2)$ et $C(1+i\sqrt3)$. Que vaut $\frac{|c-a|}{|b-a|}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Reconnaître un triangle rectangle isocèle`, prompt: r`On considère les points $A(0)$, $B(1)$ et $C(1+i)$. Quelle est la nature du triangle $ABC$ ?`, type: "qcm", options: [r`Isocèle en $A$`, r`Rectangle en $A$`, r`Rectangle isocèle en $B$`, r`Équilatéral`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Isocélité sans angle droit`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Le triangle $ABC$ est isocèle en $A$, sans être nécessairement rectangle, si et seulement si :`, type: "qcm", options: [r`$\left|\frac{c-a}{b-a}\right|=1$`, r`$\frac{c-a}{b-a}\in\{i\,;\,-i\}$`, r`$\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$`, r`$\frac{c-a}{b-a}\in\mathbb{R}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Ordonnée pour un triangle isocèle de côté $3$`, prompt: r`Soit $A(0)$, $B(3)$ et $C(1+iy)$, où $y$ est un réel strictement positif. Pour que le triangle $ABC$ soit isocèle en $A$, que vaut $y^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Critère de perpendicularité en $A$`, prompt: r`Soit $A$, $B$, $C$ trois points distincts. Vrai ou faux : si $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$, alors le triangle $ABC$ est rectangle en $A$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie réelle d'un quotient`, prompt: r`Soit $A(0)$, $B(1+i)$ et $C(1+2i)$. Quelle est la partie réelle de $\frac{c-a}{b-a}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Propriétés d'un triangle rectangle isocèle`, prompt: r`Soit $A(0)$, $B(2)$ et $C(2i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$AB=AC$`, r`$\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$`, r`$BC=2\sqrt2$`, r`Le triangle $ABC$ est équilatéral.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Caractérisation du triangle direct`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Le triangle $ABC$ est direct si et seulement si :`, type: "qcm", options: [r`$\arg\left(\frac{c-a}{b-a}\right)\in]-\pi\,;\,0[$`, r`$\left|\frac{c-a}{b-a}\right|=1$`, r`$\arg\left(\frac{c-a}{b-a}\right)\in]0\,;\,\pi[$`, r`$\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Aire d'un triangle quelconque`, prompt: r`Soit $A(1+i)$, $B(3+2i)$ et $C(2+3i)$. Que vaut l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Orientation d'un triangle isocèle`, prompt: r`Vrai ou faux : si le triangle $ABC$ est isocèle en $A$, alors il est nécessairement direct. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Paramètre pour un angle droit`, prompt: r`Soit $A(0)$, $B(1+i)$ et $C(2+mi)$, où $m$ est un réel. Pour quelle valeur de $m$ le triangle $ABC$ est-il rectangle en $A$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Propriétés d'un triangle isocèle direct`, prompt: r`Soit $A(0)$, $B(1)$ et $C(i)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le triangle $ABC$ est isocèle en $A$.`, r`Le triangle $ABC$ est direct.`, r`Le triangle $ABC$ est rectangle en $A$.`, r`$BC=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Triangle isocèle indirect`, prompt: r`Soit $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Le triangle $ABC$ est isocèle en $A$ et indirect si et seulement si :`, type: "qcm", options: [r`$|c-a|=|b-a|$ et $\operatorname{Im}\left(\frac{c-a}{b-a}\right)>0$`, r`$|c-a|=|b-a|$ et $\operatorname{Im}\left(\frac{c-a}{b-a}\right)<0$`, r`$|c-a|=|b-a|$ et $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$`, r`$c-a=b-a$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Carré de l'aire d'un triangle isocèle`, prompt: r`Soit $A(0)$ et $B(4)$. On note $C$ le point tel que $AC=AB=4$ et $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\equiv\frac{2\pi}{3}\pmod{2\pi}$. Que vaut le carré de l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 5 },
    { title: r`Signe de la partie imaginaire`, prompt: r`Vrai ou faux : si le triangle $ABC$ est isocèle en $A$ et direct, alors $\operatorname{Im}\left(\frac{c-a}{b-a}\right)>0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Paramètre pour un triangle isocèle direct`, prompt: r`Soit $A(0)$, $B(2+2i)$ et $C(m+2i)$, où $m$ est un réel, avec $C$ distinct de $A$ et de $B$. Pour quelle valeur de $m$ le triangle $ABC$ est-il isocèle en $A$ et direct ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
    { title: r`Étudier un triangle isocèle d'angle $120^\circ$`, prompt: r`Soit $A(0)$, $B(2)$ et $C(-1+i\sqrt3)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$AB=AC$`, r`Le triangle $ABC$ est direct.`, r`L'angle $\widehat{BAC}$ mesure $120^\circ$.`, r`Le triangle $ABC$ est rectangle en $A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p7-s0": [
    { title: r`Écriture complexe d'une translation`, prompt: r`Dans le plan complexe muni d'un repère orthonormé direct, la translation de vecteur d'affixe $t$ a pour écriture complexe :`, type: "qcm", options: [r`$z'=tz$`, r`$z'=z+t$`, r`$z'=z-t$`, r`$z'=t-z$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie imaginaire de l'image par une translation`, prompt: r`Le point $M$ a pour affixe $z=2+3i$. La translation de vecteur d'affixe $t=1-2i$ envoie $M$ sur $M'$ d'affixe $z'$. Quelle est la partie imaginaire de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Unicité de l'écriture complexe d'une translation`, prompt: r`Pour une translation de vecteur d'affixe $t$, l'écriture complexe $z'=z+t$ est-elle unique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés élémentaires d'une translation`, prompt: r`Dans le plan complexe, quelles affirmations sont vraies à propos d'une translation de vecteur d'affixe $t$ ?`, type: "multi", options: [r`Son écriture complexe est $z'=z+t$.`, r`Son vecteur a pour affixe $t=z'-z$ pour tout point $M$ d'affixe $z$ et son image $M'$ d'affixe $z'$.`, r`Une translation est l'identité si et seulement si $t=0$.`, r`Toute translation possède un unique point fixe.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Partie réelle du vecteur d'une translation`, prompt: r`La translation qui envoie le point $A$ d'affixe $a=1+2i$ sur le point $B$ d'affixe $b=4-i$ a pour vecteur d'affixe $t$. Quelle est la partie réelle de $t$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Image de l'origine par une translation`, prompt: r`La translation de vecteur d'affixe $t=-2+3i$ envoie l'origine $O$ sur le point $M'$. Quelle est l'affixe de $M'$ ?`, type: "qcm", options: [r`$2-3i$`, r`$-2-3i$`, r`$-2+3i$`, r`$3-2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire de l'image d'un point`, prompt: r`Le point $M$ a pour affixe $z=-1+i$. La translation de vecteur d'affixe $t=2-4i$ envoie $M$ sur $M'$ d'affixe $z'$. Quelle est la partie imaginaire de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Point fixe d'une translation non nulle`, prompt: r`Une translation de vecteur d'affixe non nul $t$ possède-t-elle un point fixe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Translation réciproque et composée`, prompt: r`On note $\tau$ la translation de vecteur d'affixe $t$ et $\tau^{-1}$ la translation de vecteur d'affixe $-t$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'écriture complexe de $\tau^{-1}$ est $z'=z-t$.`, r`La composée de $\tau$ puis de $\tau^{-1}$ est l'identité.`, r`La composée de $\tau$ puis de $\tau^{-1}$ a pour écriture $z'=z$.`, r`La translation $\tau$ possède un point fixe si $t\ne0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Milieu d'un segment image par une translation`, prompt: r`La translation de vecteur d'affixe $t=4+i$ envoie $A$ d'affixe $1-2i$ sur $A'$ et $B$ d'affixe $3+i$ sur $B'$. Quelle est la partie imaginaire de l'affixe du milieu du segment $[A'B']$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Vecteur d'une translation à partir d'une image`, prompt: r`La translation $\tau$ envoie le point $A$ d'affixe $a=2-i$ sur le point $B$ d'affixe $b=5+2i$. Quel est l'affixe du vecteur de $\tau$ ?`, type: "qcm", options: [r`$-3-3i$`, r`$3+3i$`, r`$7+i$`, r`$3-3i$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Translation envoyant un point sur un autre`, prompt: r`Quelle est la partie réelle de l'affixe $t$ du vecteur de la translation qui envoie le point $M$ d'affixe $i$ sur le point $N$ d'affixe $4+3i$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Conservation de la géométrie par une translation`, prompt: r`Quelles affirmations sont vraies pour une translation de vecteur d'affixe non nul $t$ ?`, type: "multi", options: [r`Elle conserve les distances.`, r`Elle conserve les angles orientés.`, r`Elle transforme une droite en une droite qui lui est parallèle.`, r`Elle multiplie les distances par $|t|$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Image de l'origine et affixe du vecteur`, prompt: r`La translation de vecteur d'affixe $t$ envoie l'origine $O$ sur le point d'affixe $t$. Cette affirmation est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Composée de deux translations`, prompt: r`On compose la translation de vecteur d'affixe $t_1=2-3i$ puis celle de vecteur d'affixe $t_2=-1+5i$. Quelle est la partie imaginaire de l'affixe du vecteur de la translation composée ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Répétition d'une translation`, prompt: r`La transformation $z\mapsto z+t$, où $t\in\mathbb{C}$, est appliquée deux fois de suite. Quelle transformation obtient-on ?`, type: "qcm", options: [r`L'identité.`, r`La translation de vecteur d'affixe $t^2$.`, r`La symétrie centrale de centre $O$.`, r`La translation de vecteur d'affixe $2t$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Paramètre d'une translation donnée`, prompt: r`On considère la transformation d'écriture complexe $z'=z+(2k-1)+(k+3)i$, où $k\in\mathbb{R}$. Elle envoie le point $A$ d'affixe $1-i$ sur le point $B$ d'affixe $4+4i$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Translations et configurations du plan`, prompt: r`Dans le plan complexe, quelles affirmations sont vraies à propos des translations ?`, type: "multi", options: [r`Si $M'$ est l'image de $M$ par la translation de vecteur d'affixe $t$, alors $\overrightarrow{MM'}$ a pour affixe $t$.`, r`L'image du milieu $I$ de $[AB]$ est le milieu de $[A'B']$.`, r`Une translation de vecteur non nul est une similitude directe de rapport $1$ et d'angle $0$.`, r`Une translation de vecteur non nul possède un point fixe.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Translation de vecteur nul`, prompt: r`La translation de vecteur d'affixe $t=0$, d'écriture complexe $z'=z+t$, est-elle l'identité ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Distance au carré entre deux points images`, prompt: r`La translation de vecteur d'affixe $t=1+i$ envoie le point $A$ d'affixe $2-3i$ sur $A'$ et le point $B$ d'affixe $4+5i$ sur $B'$. Quelle est la valeur de $A'B'^2$ ?`, type: "qcm", options: [r`$68$`, r`$40$`, r`$8$`, r`$10$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p7-s1": [
    { title: r`Écriture complexe d'une homothétie`, prompt: r`Dans le plan complexe, l'homothétie de centre $\Omega$ d'affixe $\omega$ et de rapport $k\in\mathbb{R}^*$ a pour écriture complexe :`, type: "qcm", options: [r`$z'=kz+\omega$`, r`$z'-\omega=k(z-\omega)$`, r`$z'=k(z+\omega)$`, r`$z'=\omega-kz$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Image d'un point par une homothétie`, prompt: r`L'homothétie de centre $\Omega$ d'affixe $\omega=1+i$ et de rapport $k=2$ envoie le point $M$ d'affixe $z=2+3i$ sur $M'$ d'affixe $z'$. Quelle est la partie imaginaire de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Effet d'une homothétie sur les distances`, prompt: r`Une homothétie de rapport $k$ multiplie-t-elle toutes les distances par $|k|$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de base d'une homothétie`, prompt: r`Quelles affirmations sont vraies pour une homothétie de centre $\Omega$ et de rapport $k\in\mathbb{R}^*$ ?`, type: "multi", options: [r`Le centre $\Omega$ est fixe.`, r`Pour $k>0$, les points $M$ et $M'$ sont du même côté de $\Omega$.`, r`Pour $k<0$, les points $M$ et $M'$ sont de part et d'autre de $\Omega$.`, r`Une homothétie de rapport $k$ conserve toutes les distances.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rapport d'une homothétie de centre l'origine`, prompt: r`L'homothétie de centre $O$ envoie le point $A$ d'affixe $1+2i$ sur le point $A'$ d'affixe $3+6i$. Quel est son rapport $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Symétrie centrale et rapport moins un`, prompt: r`L'homothétie de centre $\Omega$ d'affixe $\omega$ et de rapport $k=-1$ a pour écriture complexe :`, type: "qcm", options: [r`$z'=z-2\omega$`, r`$z'=-z+\omega$`, r`$z'=2\omega-z$`, r`$z'=2z-\omega$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Image par une symétrie centrale`, prompt: r`La symétrie centrale de centre $\Omega$ d'affixe $\omega=1-2i$ envoie le point $M$ d'affixe $z=3+i$ sur $M'$ d'affixe $z'$. Quelle est la partie réelle de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Position relative pour un rapport négatif`, prompt: r`Pour une homothétie de centre $\Omega$ et de rapport $k=-2$, les points $M$ et $M'$ sont-ils de part et d'autre de $\Omega$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître une homothétie`, prompt: r`Parmi les transformations suivantes, lesquelles sont des homothéties ?`, type: "multi", options: [r`$z'=2z+1$`, r`$z'=3z$`, r`$z'=-z+4$`, r`$z'=iz$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Centre d'une homothétie de rapport deux`, prompt: r`L'homothétie de rapport $k=2$ définie par $z'=2z-3$ a pour centre $\Omega$ d'affixe $\omega$. Quelle est la partie réelle de $\omega$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Centre de l'homothétie z vers trois z moins quatre`, prompt: r`Quel est le centre de l'homothétie d'écriture complexe $z'=3z-4$ ?`, type: "qcm", options: [r`Le point d'affixe $-2$`, r`Le point d'affixe $2$`, r`Le point d'affixe $4$`, r`Le point d'affixe $\frac43$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Rapport d'une homothétie à partir de deux images`, prompt: r`Une homothétie de centre $\Omega$ d'affixe $\omega=1$ envoie le point $M$ d'affixe $3+2i$ sur le point $M'$ d'affixe $7+6i$. Quel est son rapport $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Effets d'une homothétie sur les droites et les aires`, prompt: r`À propos d'une homothétie de centre $\Omega$ et de rapport $k\ne0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'image d'une droite est une droite qui lui est parallèle.`, r`Le centre $\Omega$ est fixe.`, r`Si $k=-1$, c'est la symétrie centrale de centre $\Omega$.`, r`Une homothétie de rapport $k$ multiplie les aires par $k$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Homothétie de rapport un`, prompt: r`L'homothétie de centre $\Omega$ et de rapport $k=1$, d'écriture $z'-\omega=1\times(z-\omega)$, est-elle l'identité ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Image d'un point par une homothétie de rapport négatif`, prompt: r`L'homothétie de centre $\Omega$ d'affixe $\omega=2-i$ et de rapport $k=-2$ envoie le point $M$ d'affixe $z=1+2i$ sur $M'$ d'affixe $z'$. Quelle est la partie imaginaire de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 4 },
    { title: r`Différence des affixes de deux images`, prompt: r`Soit $h$ l'homothétie de centre $\Omega$ et de rapport $k\ne0$. Pour deux points distincts $M$ et $N$ d'images $M'$ et $N'$, quelle égalité est vraie ?`, type: "qcm", options: [r`$z_{M'}-z_{N'}=(z_M-z_N)+k$`, r`$z_{M'}-z_{N'}=\frac1k(z_M-z_N)$`, r`$z_{M'}-z_{N'}=k^2(z_M-z_N)$`, r`$z_{M'}-z_{N'}=k(z_M-z_N)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Aire d'un triangle image par une homothétie`, prompt: r`Une homothétie de rapport $k=-3$ transforme un triangle d'aire $5$ en un triangle d'aire $A'$. Quelle est la valeur de $A'$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 5 },
    { title: r`Écriture complexe développée d'une homothétie`, prompt: r`Parmi les affirmations suivantes sur les homothéties, lesquelles sont vraies ?`, type: "multi", options: [r`L'écriture complexe de l'homothétie de centre $\Omega(\omega)$ et de rapport $k$ est $z'-\omega=k(z-\omega)$.`, r`Son écriture développée est $z'=kz+(1-k)\omega$.`, r`Si $k=-1$, on obtient la symétrie centrale de centre $\Omega$.`, r`Si $k=2$ et $\omega=1+i$, alors $z'=2z+1-i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Position relative pour un rapport strictement positif`, prompt: r`Pour une homothétie de centre $\Omega$ et de rapport $k=3$, les points $M$ et $M'$ sont-ils situés du même côté de $\Omega$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Rapport d'une homothétie donnée par ses images`, prompt: r`L'homothétie de centre $\Omega$ d'affixe $\omega=1+2i$ et de rapport $k$ envoie le point $A$ d'affixe $3-2i$ sur le point $B$ d'affixe $-3+10i$. Quelle est la valeur de $k$ ?`, type: "qcm", options: [r`$-2$`, r`$2$`, r`$-\frac12$`, r`$3$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p7-s2": [
    { title: r`Écriture complexe d'une rotation`, prompt: r`Dans le plan complexe, la rotation de centre $\Omega$ d'affixe $\omega$ et d'angle $\alpha$ a pour écriture complexe :`, type: "qcm", options: [r`$z'=e^{i\alpha}z$`, r`$z'-\omega=e^{i\alpha}(z-\omega)$`, r`$z'-\omega=e^{i\alpha}z$`, r`$z'=e^{i\alpha}(z+\omega)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rotation d'un quart de tour autour de l'origine`, prompt: r`La rotation de centre $O$ et d'angle $\frac{\pi}{2}$ envoie le point $M$ d'affixe $z=2+3i$ sur le point $M'$ d'affixe $z'$. Quelle est la partie réelle de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Rotation de centre l'origine et d'angle pi`, prompt: r`La rotation de centre $O$ et d'angle $\pi$ a-t-elle pour écriture complexe $z'=-z$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Cas particuliers de rotations de centre l'origine`, prompt: r`Quelles affirmations sont vraies à propos des rotations de centre $O$ ?`, type: "multi", options: [r`La rotation de centre $O$ et d'angle $\frac{\pi}{2}$ a pour écriture $z'=iz$.`, r`La rotation de centre $O$ et d'angle $-\frac{\pi}{2}$ a pour écriture $z'=-iz$.`, r`La rotation de centre $O$ et d'angle $\pi$ a pour écriture $z'=-z$.`, r`La rotation de centre $O$ et d'angle $\pi$ a pour écriture $z'=z$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rotation d'un quart de tour dans le sens indirect`, prompt: r`La rotation de centre $O$ et d'angle $-\frac{\pi}{2}$ envoie le point $M$ d'affixe $z=1-2i$ sur le point $M'$ d'affixe $z'$. Quelle est la partie imaginaire de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Image de l'origine par une rotation de centre un point`, prompt: r`La rotation de centre $A$ d'affixe $a=2-i$ et d'angle $\frac{\pi}{2}$ envoie l'origine $O$ sur le point $B$. Quelle est l'affixe de $B$ ?`, type: "qcm", options: [r`$3+i$`, r`$-1+3i$`, r`$1-3i$`, r`$-2-i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rotation d'un demi-tour autour d'un point`, prompt: r`La rotation de centre $\Omega$ d'affixe $\omega=1+2i$ et d'angle $\pi$ envoie le point $M$ d'affixe $z=3-i$ sur le point $M'$ d'affixe $z'$. Quelle est la partie imaginaire de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Conservation des distances par une rotation`, prompt: r`Une rotation de centre $\Omega$ et d'angle $\alpha$ vérifie-t-elle $M'N'=MN$ pour tous points $M$ et $N$ d'images $M'$ et $N'$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés d'une rotation`, prompt: r`Quelles affirmations sont vraies à propos d'une rotation de centre $\Omega$ d'affixe $\omega$ et d'angle $\alpha$ ?`, type: "multi", options: [r`Elle conserve les distances.`, r`Son écriture complexe est $z'-\omega=e^{i\alpha}(z-\omega)$.`, r`Si $\alpha$ n'est pas un multiple de $2\pi$, elle possède un unique point fixe $\Omega$.`, r`Elle transforme toujours une droite en une droite qui lui est parallèle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Partie imaginaire de l'image de l'origine`, prompt: r`La rotation de centre $\Omega$ d'affixe $\omega=1-i$ et d'angle $\frac{\pi}{2}$ envoie l'origine $O$ sur le point $M'$ d'affixe $z'$. Quelle est la partie imaginaire de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Écriture complexe d'une rotation de centre deux`, prompt: r`La rotation de centre $\Omega$ d'affixe $\omega=2$ et d'angle $\frac{\pi}{2}$ a pour écriture complexe :`, type: "qcm", options: [r`$z'=iz$`, r`$z'=iz+(2-2i)$`, r`$z'=iz+2$`, r`$z'=iz+2+2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Rotation d'un quart de tour autour d'un point`, prompt: r`La rotation de centre $\Omega$ d'affixe $\omega=1+i$ et d'angle $\frac{\pi}{2}$ envoie le point $M$ d'affixe $z=3-i$ sur le point $M'$ d'affixe $z'$. Quelle est la partie imaginaire de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Écriture développée et point fixe d'une rotation`, prompt: r`À propos d'une rotation de centre $\Omega(\omega)$ et d'angle $\alpha$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle s'écrit $z'=e^{i\alpha}z+(1-e^{i\alpha})\omega$.`, r`Si $e^{i\alpha}\ne1$, le point $\Omega$ est son unique point fixe.`, r`L'écriture $z'=e^{i\alpha}z$ correspond à la rotation de centre $O$ et d'angle $\alpha$.`, r`Toute transformation $z'=e^{i\alpha}z+b$ est une rotation de centre $O$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rotation d'angle deux pi`, prompt: r`La rotation d'angle $2\pi$, d'écriture $z'-\omega=e^{2i\pi}(z-\omega)$, est-elle l'identité ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Partie réelle de l'image par un demi-tour`, prompt: r`La rotation de centre $\Omega$ d'affixe $\omega=-2+i$ et d'angle $\pi$ envoie le point $M$ d'affixe $z=4+3i$ sur le point $M'$ d'affixe $z'$. Quelle est la partie réelle de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 4 },
    { title: r`Quotient égal à e puissance i alpha`, prompt: r`Soit $r$ la rotation de centre $\Omega$ d'affixe $\omega$ et d'angle $\alpha$. Le point $M$ d'affixe $z$ a pour image $M'$ d'affixe $z'$. Quel quotient vaut $e^{i\alpha}$ ?`, type: "qcm", options: [r`$\frac{z'-\omega}{z-\omega}$`, r`$\frac{z'-\omega}{z+\omega}$`, r`$\frac{z'}{z}$`, r`$\frac{z-\omega}{z'-\omega}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Image d'un point par un quart de tour autour d'un centre`, prompt: r`La rotation de centre $\Omega$ d'affixe $\omega=1+i$ et d'angle $\frac{\pi}{2}$ envoie le point $M$ d'affixe $z=3+2i$ sur le point $M'$ d'affixe $z'$. Quelle est la partie réelle de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Angles orientés et rotation`, prompt: r`À propos d'une rotation de centre $\Omega$ et d'angle $\alpha$, quelles affirmations sont vraies ?`, type: "multi", options: [r`On a $\left(\overrightarrow{\Omega M}\,;\overrightarrow{\Omega M'}\right)\equiv\alpha\pmod{2\pi}$ pour tout point $M$ d'image $M'$.`, r`Elle conserve les distances.`, r`Elle conserve les angles orientés.`, r`Elle multiplie les distances par $\lvert e^{i\alpha}\rvert=\cos\alpha$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Point fixe d'une rotation d'angle pi sur trois`, prompt: r`Une rotation de centre $\Omega$ et d'angle $\alpha=\frac{\pi}{3}$ possède-t-elle un unique point fixe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Distance au carré entre deux points images par rotation`, prompt: r`La rotation $r$ de centre $\Omega$ d'affixe $\omega=2-i$ et d'angle $\frac{\pi}{2}$ envoie $A$ d'affixe $1+2i$ sur $B$ et $C$ d'affixe $4+i$ sur $D$. Quelle est la valeur de $BD^2$ ?`, type: "qcm", options: [r`$8$`, r`$10$`, r`$12$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p7-s3": [
    { title: r`Écriture complexe d'une similitude directe`, prompt: r`Dans le plan complexe, une similitude directe est une transformation dont l'écriture complexe est de la forme :`, type: "qcm", options: [r`$z'=az+b$ avec $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$`, r`$z'=az+b$ avec $a\in\mathbb{C}$ et $b\in\mathbb{C}$`, r`$z'=a\overline{z}+b$ avec $a\in\mathbb{C}^*$`, r`$z'=z+b$ avec $b\in\mathbb{C}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rapport d'une similitude directe`, prompt: r`Quel est le rapport de la similitude directe d'écriture $z'=(-6+8i)z+1-i$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Conservation des angles orientés`, prompt: r`Une similitude directe d'écriture $z'=az+b$ de rapport $|a|=2$ conserve-t-elle les angles orientés ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés générales d'une similitude directe`, prompt: r`À propos d'une similitude directe d'écriture $z'=az+b$ avec $a\in\mathbb{C}^*$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Les distances sont multipliées par $|a|$.`, r`Les angles orientés sont augmentés de $\arg(a)$.`, r`Les angles orientés sont conservés.`, r`Les distances sont multipliées par le complexe $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rapport d'une similitude de multiplicateur négatif`, prompt: r`Quel est le rapport de la similitude directe d'écriture $z'=-4z+1$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Rapport de la similitude z vers trois plus quatre i z moins deux`, prompt: r`Quel est le rapport de la similitude directe d'écriture $z'=(3+4i)z-2$ ?`, type: "qcm", options: [r`$25$`, r`$7$`, r`$\frac34$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Image de l'origine par une similitude directe`, prompt: r`La similitude directe $s$ d'écriture $z'=(1+i)z+3-2i$ envoie l'origine $O$ sur le point $M'$. Quelle est la partie imaginaire de l'affixe de $M'$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Division des distances par deux`, prompt: r`Une similitude directe de rapport $|a|=0{,}5$ divise-t-elle toutes les distances par $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Effet d'une similitude directe sur les vecteurs`, prompt: r`Soient $M$ et $N$ deux points distincts d'affixes $z_M$ et $z_N$, et $M'$ et $N'$ leurs images par la similitude directe $z'=az+b$. Quelles égalités ou relations sont vraies ?`, type: "multi", options: [r`$z_{M'}-z_{N'}=a(z_M-z_N)$`, r`$M'N'=|a|\,MN$`, r`$\left(\overrightarrow{MN}\,;\overrightarrow{M'N'}\right)\equiv\arg(a)\pmod{2\pi}$`, r`$M'N'=a\,MN$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Carré de la distance entre deux points images`, prompt: r`Soit $s$ la similitude directe d'écriture $z'=(1+i)z-2$. Les points $A$ et $B$ ont pour affixes $z_A=1+i$ et $z_B=2-i$. Quelle est la valeur de $A'B'^2$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Angle de la similitude z vers un plus i z plus trois`, prompt: r`Quel est l'angle de la similitude directe d'écriture $z'=(1+i)z+3$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{\pi}{4}$`, r`$\frac{\pi}{2}$`, r`$-\frac{\pi}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Partie imaginaire de l'image d'un point`, prompt: r`La similitude directe $s$ d'écriture $z'=(-1+i)z+1+2i$ envoie le point $M$ d'affixe $1+2i$ sur le point $M'$. Quelle est la partie imaginaire de l'affixe de $M'$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Rapport et angle d'une similitude donnée`, prompt: r`Soit $s$ la similitude directe d'écriture $z'=(-1+i)z+2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Son rapport est $\sqrt2$.`, r`Son angle est $\frac{3\pi}{4}$.`, r`Son rapport est $2$.`, r`Elle divise les distances par $\sqrt2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Similitude directe de rapport un et d'angle non nul`, prompt: r`Une similitude directe de rapport $|a|=1$ et d'angle $\frac{\pi}{3}$ est-elle une rotation ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Carré de la distance entre deux images par une similitude`, prompt: r`Soit $s$ la similitude directe d'écriture $z'=(-1+i)z+3$. Les points $A$ et $B$ ont pour affixes $z_A=1+i$ et $z_B=3-i$. Quelle est la valeur de $A'B'^2$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Transformation qui n'est pas une similitude directe`, prompt: r`Laquelle de ces transformations n'est pas une similitude directe ?`, type: "qcm", options: [r`$z'=2z+1$`, r`$z'=iz-3$`, r`$z'=\overline{z}+2$`, r`$z'=(1-i)z$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Rapport complexe à partir de deux couples de points`, prompt: r`La similitude directe $s$ envoie le point $A$ d'affixe $1$ sur $A'$ d'affixe $2+i$, et le point $B$ d'affixe $1+i$ sur $B'$ d'affixe $1+3i$. On écrit $s(z)=az+b$. Quelle est la partie réelle de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Effet d'une similitude directe sur les aires`, prompt: r`À propos d'une similitude directe de rapport $|a|$ et d'angle $\arg(a)$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle transforme toute droite en une droite.`, r`Elle multiplie les aires par $|a|^2$.`, r`Elle multiplie les aires par $|a|$.`, r`Elle conserve les angles orientés.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Rapport strictement négatif pour une similitude directe`, prompt: r`Une similitude directe d'écriture $z'=az+b$ avec $a\in\mathbb{C}^*$ peut-elle multiplier toutes les distances par un nombre strictement négatif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Rapport complexe de rapport racine de deux et d'angle trois pi sur quatre`, prompt: r`Quel nombre complexe $a$ correspond à une similitude directe de rapport $\sqrt2$ et d'angle $\frac{3\pi}{4}$ ?`, type: "qcm", options: [r`$-1+i$`, r`$1+i$`, r`$-1-i$`, r`$1-i$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p7-s4": [
    { title: r`Nature de la transformation z vers z plus b`, prompt: r`Soit $b$ un nombre complexe non nul. La transformation d'écriture complexe $z'=z+b$ est :`, type: "qcm", options: [r`Une rotation de centre $O$.`, r`La translation de vecteur d'affixe $b$.`, r`Une homothétie de centre $O$ et de rapport $b$.`, r`L'identité du plan.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Centre de la similitude z vers deux z plus trois`, prompt: r`L'application $s$ définie par $z'=2z+3$ est une similitude directe. Quelle est l'affixe de son centre $\Omega$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Unicité du point fixe d'une similitude directe`, prompt: r`La similitude directe $s$ d'écriture $z'=(1+i)z+2$ possède-t-elle un unique point fixe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés du centre d'une similitude directe`, prompt: r`Soit $s$ la similitude directe d'écriture $z'=az+b$ avec $a\ne1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le centre $\Omega$ est l'unique point fixe de la transformation.`, r`Son affixe est $\omega=\frac{b}{1-a}$.`, r`Pour tout point $M$ d'affixe $z$ et son image $M'$ d'affixe $z'$, on a $z'-\omega=a(z-\omega)$.`, r`Son affixe est $\omega=\frac{b}{a-1}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Centre de la similitude z vers trois z moins quatre`, prompt: r`La transformation $s$ définie par $z'=3z-4$ est une similitude directe. Quelle est l'affixe de son centre $\Omega$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Reconnaître une translation`, prompt: r`Parmi les transformations suivantes, laquelle est une translation ?`, type: "qcm", options: [r`$z'=2z+1$`, r`$z'=z+3-2i$`, r`$z'=iz+1$`, r`$z'=-z+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie imaginaire du centre de la similitude du cours`, prompt: r`La similitude directe $s$ d'écriture $z'=(1+i)z+2$ a pour centre $\Omega$ d'affixe $\omega$. Quelle est la partie imaginaire de $\omega$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Reconnaître une homothétie`, prompt: r`La transformation d'écriture $z'=2z+1$ est-elle une homothétie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Rapport, angle et centre de z vers deux z plus un`, prompt: r`Soit $s$ la transformation d'écriture $z'=2z+1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$s$ est une homothétie de rapport $2$.`, r`Son centre est le point d'affixe $-1$.`, r`Son angle est $\pi$.`, r`Son rapport est $4$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Partie réelle du centre de la similitude z vers i z plus deux`, prompt: r`La transformation $s$ d'écriture $z'=iz+2$ est une similitude directe. Quelle est la partie réelle de l'affixe de son centre $\Omega$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Centre de la similitude z vers un plus i z plus un moins i`, prompt: r`Quel est le centre de la similitude directe d'écriture $z'=(1+i)z+1-i$ ?`, type: "qcm", options: [r`$1-i$`, r`$-1+i$`, r`$1+i$`, r`$i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Centre de la similitude z vers deux plus i z moins deux moins deux i`, prompt: r`Soit $s$ la similitude directe d'écriture $z'=(2+i)z-2-2i$. Quelle est l'affixe de son centre $\Omega$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Éléments caractéristiques de la similitude du cours`, prompt: r`Soit $s$ la similitude directe d'écriture $z'=(1+i)z+2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Son rapport est $\sqrt2$.`, r`Son angle est $\frac{\pi}{4}$.`, r`Son centre est le point d'affixe $2i$.`, r`Son centre est le point d'affixe $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Point fixe d'une transformation z vers z plus deux moins trois i`, prompt: r`La similitude directe d'écriture $z'=z+2-3i$ possède-t-elle un point fixe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Partie imaginaire du terme constant connaissant le centre`, prompt: r`Soit $s$ la similitude directe d'écriture $z'=(-1+2i)z+b$ dont le centre est le point $\Omega$ d'affixe $\omega=2i$. Quelle est la partie imaginaire de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Transformation sans point fixe`, prompt: r`Laquelle de ces transformations n'a aucun point fixe ?`, type: "qcm", options: [r`$z'=2z$`, r`$z'=(1+i)z+2$`, r`$z'=iz$`, r`$z'=z+1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Partie réelle du centre d'une similitude directe`, prompt: r`Soit $s$ la similitude directe d'écriture $z'=(1+i)z+2-3i$. Quelle est la partie réelle de l'affixe de son centre $\Omega$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Cas où le rapport complexe vaut un`, prompt: r`Soit $s$ la transformation d'écriture $z'=z+b$ où $b\in\mathbb{C}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $b\ne0$, $s$ est une translation sans point fixe.`, r`Si $b=0$, $s$ est l'identité.`, r`$s$ est une similitude directe de rapport $1$ et d'angle $0$.`, r`Si $b\ne0$, $s$ possède un unique point fixe.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Nombre de points fixes d'une similitude directe`, prompt: r`Une similitude directe d'écriture $z'=az+b$ avec $a\ne1$ peut-elle posséder deux points fixes distincts ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Description complète de la similitude du cours`, prompt: r`On considère la similitude directe $s$ d'écriture $z'=(1+i)z+2$. Laquelle de ces descriptions est exacte ?`, type: "qcm", options: [r`$s$ est la composée de l'homothétie de centre $\Omega(2i)$ et de rapport $\sqrt2$ avec la rotation de même centre et d'angle $\frac{\pi}{4}$.`, r`$s$ est une translation de vecteur d'affixe $2$.`, r`$s$ est une homothétie de centre $O$ et de rapport $2$.`, r`$s$ est la rotation de centre $O$ et d'angle $\frac{\pi}{4}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p7-s5": [
    { title: r`Écriture complexe d'une similitude indirecte`, prompt: r`Dans le plan complexe, une similitude indirecte est une transformation dont l'écriture complexe est de la forme :`, type: "qcm", options: [r`$z'=az+b$ avec $a\in\mathbb{C}^*$`, r`$z'=a\overline{z}+b$ avec $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$`, r`$z'=\overline{z}+b$ avec $b\in\mathbb{C}$`, r`$z'=a\overline{z}$ avec $a\in\mathbb{R}^*$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rapport d'une similitude indirecte`, prompt: r`Quel est le rapport de la similitude indirecte d'écriture $z'=(3+4i)\overline{z}+2-i$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Symétrie par rapport à l'axe réel`, prompt: r`La symétrie par rapport à l'axe réel a-t-elle pour écriture complexe $z'=\overline{z}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de la transformation z vers deux conjugué de z plus un moins i`, prompt: r`Soit $s$ la transformation d'écriture $z'=2\overline{z}+1-i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Son rapport est $2$.`, r`Elle renverse les angles orientés.`, r`Elle conserve les angles orientés.`, r`L'image de l'origine a pour affixe $1-i$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Partie imaginaire de l'image par la symétrie de l'axe réel`, prompt: r`Le point $M$ a pour affixe $z=3+2i$. Son image $M'$ par la symétrie d'écriture $z'=\overline{z}$ a pour affixe $z'$. Quelle est la partie imaginaire de $z'$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Reconnaître une similitude indirecte`, prompt: r`Parmi les écritures suivantes, laquelle représente une similitude indirecte ?`, type: "qcm", options: [r`$z'=(1+i)z+2$`, r`$z'=2\overline{z}-3i$`, r`$z'=iz$`, r`$z'=z-1+i$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie imaginaire de l'image par une similitude indirecte`, prompt: r`La transformation $s$ d'écriture $z'=2i\overline{z}+3$ envoie le point $M$ d'affixe $z=1+2i$ sur $M'$. Quelle est la partie imaginaire de l'affixe de $M'$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Renversement des angles orientés`, prompt: r`La transformation d'écriture $z'=2\overline{z}+1$ renverse-t-elle les angles orientés ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la symétrie par rapport à l'axe réel`, prompt: r`Soit $s$ la symétrie par rapport à l'axe réel, d'écriture $z'=\overline{z}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'axe réel est fixe point par point.`, r`L'axe imaginaire est globalement invariant.`, r`Elle renverse les angles orientés.`, r`Elle multiplie les distances par $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Symétrie par rapport à la droite d'angle pi sur quatre`, prompt: r`Soit $s$ la symétrie par rapport à la droite passant par $O$ et de direction d'argument $\frac{\pi}{4}$, d'écriture $z'=e^{2i\theta}\overline{z}$ avec $\theta=\frac{\pi}{4}$. Elle envoie le point $M$ d'affixe $z=2+i$ sur $M'$. Quelle est la partie réelle de l'affixe de $M'$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Écriture de la symétrie par rapport à une droite passant par l'origine`, prompt: r`La symétrie par rapport à la droite passant par $O$ et de direction d'argument $\frac{\pi}{6}$ a pour écriture complexe :`, type: "qcm", options: [r`$z'=e^{i\pi/6}\overline{z}$`, r`$z'=e^{i\pi/12}\overline{z}$`, r`$z'=e^{i\pi/3}\overline{z}$`, r`$z'=e^{2i\pi/3}\overline{z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Image d'un point par une similitude indirecte`, prompt: r`La transformation $s$ d'écriture $z'=(-1+i)\overline{z}+3-i$ envoie le point $M$ d'affixe $z=1+i$ sur $M'$. Quelle est la partie imaginaire de l'affixe de $M'$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Nature de la transformation z vers e puissance deux i thêta conjugué de z`, prompt: r`Soit $s$ la transformation d'écriture $z'=e^{2i\theta}\overline{z}$ où $\theta\in\mathbb{R}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$s$ est la symétrie axiale d'axe la droite passant par $O$ et de direction d'argument $\theta$.`, r`$s$ est une similitude indirecte de rapport $1$.`, r`$s$ renverse les angles orientés.`, r`$s$ est la rotation de centre $O$ et d'angle $2\theta$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Reconnaître la symétrie par rapport à la droite y égale x`, prompt: r`La transformation d'écriture $z'=e^{i\pi/2}\overline{z}$ est-elle la symétrie par rapport à la droite d'équation $y=x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Carré de la distance entre deux images par une similitude indirecte`, prompt: r`Soit $s$ la similitude indirecte d'écriture $z'=2i\overline{z}+1$. Les points $A$ et $B$ ont pour affixes $z_A=1+i$ et $z_B=2-i$. Quelle est la valeur de $A'B'^2$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Symétrie par rapport à la droite y égale x`, prompt: r`La symétrie par rapport à la droite d'équation $y=x$ a pour écriture complexe :`, type: "qcm", options: [r`$z'=\overline{z}$`, r`$z'=-\overline{z}$`, r`$z'=iz$`, r`$z'=i\overline{z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Rapport complexe d'une similitude indirecte définie par deux points`, prompt: r`La similitude indirecte $s$ envoie le point $A$ d'affixe $1$ sur $A'$ d'affixe $1+i$, et le point $B$ d'affixe $i$ sur $B'$ d'affixe $-4i$. On écrit $s(z)=a\overline{z}+b$ avec $a\in\mathbb{C}^*$. Quelle est la partie réelle de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Propriétés générales d'une similitude indirecte`, prompt: r`À propos d'une similitude indirecte d'écriture $z'=a\overline{z}+b$ avec $a\in\mathbb{C}^*$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle multiplie les distances par $|a|$.`, r`Elle conserve les angles orientés.`, r`C'est la composée d'une symétrie axiale suivie d'une similitude directe.`, r`C'est toujours une symétrie axiale.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Symétrie par rapport à l'axe des imaginaires purs`, prompt: r`La transformation d'écriture $z'=-\overline{z}$ est-elle la symétrie par rapport à l'axe des imaginaires purs ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Image d'un point par la transformation i conjugué de z`, prompt: r`Soit $s$ la transformation d'écriture $z'=i\overline{z}$. L'image du point $M$ d'affixe $2+i$ par $s$ a pour affixe :`, type: "qcm", options: [r`$1+2i$`, r`$-1+2i$`, r`$-1-2i$`, r`$2-i$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p7-s6": [
    { title: r`Écriture complexe d'une composée de similitudes directes`, prompt: r`On compose la similitude directe $s_1(z)=a_1z+b_1$ puis la similitude directe $s_2(z)=a_2z+b_2$. L'écriture complexe de la composée $s_2\circ s_1$ est :`, type: "qcm", options: [r`$z'=a_1a_2z+a_1b_2+b_1$`, r`$z'=a_2a_1z+a_2b_1+b_2$`, r`$z'=a_2a_1z+b_1b_2$`, r`$z'=a_2a_1z+b_1+b_2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Composée de deux translations`, prompt: r`On compose la translation de vecteur d'affixe $t_1=2+i$ puis celle de vecteur d'affixe $t_2=-1+3i$. Quelle est la partie imaginaire de l'affixe du vecteur de la translation composée ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Composée de deux rotations de même centre`, prompt: r`La composée de deux rotations de même centre $A$ et d'angles respectifs $\frac{\pi}{3}$ et $\frac{\pi}{6}$ est-elle une rotation de centre $A$ et d'angle $\frac{\pi}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Rapport et angle d'une composée de similitudes directes`, prompt: r`À propos de la composée $s_2\circ s_1$ de deux similitudes directes de rapports respectifs $|a_1|$ et $|a_2|$ et d'angles respectifs $\arg(a_1)$ et $\arg(a_2)$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Son rapport est $|a_2|\,|a_1|$.`, r`Son angle est $\arg(a_1)+\arg(a_2)\pmod{2\pi}$.`, r`C'est une similitude directe.`, r`C'est toujours une translation.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Composée de deux homothéties de même centre`, prompt: r`On compose l'homothétie de centre $O$ et de rapport $2$ puis l'homothétie de centre $O$ et de rapport $3$. Quel est le rapport de la composée ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Composée de deux quarts de tour de même centre`, prompt: r`On compose deux rotations de centre $O$ et d'angle $\frac{\pi}{2}$. Quelle transformation obtient-on ?`, type: "qcm", options: [r`L'identité.`, r`La rotation de centre $O$ et d'angle $\pi$.`, r`La rotation de centre $O$ et d'angle $\frac{\pi}{4}$.`, r`La translation de vecteur d'affixe $1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Image d'un point par une composée de rotations`, prompt: r`Soit $r_1$ la rotation de centre $O$ et d'angle $\frac{\pi}{2}$, d'écriture $r_1(z)=iz$, et $r_2$ la rotation de centre $O$ et d'angle $\pi$, d'écriture $r_2(z)=-z$. On compose $r_1$ puis $r_2$ : la composée est $r_2\circ r_1$. Quelle est la partie imaginaire de l'affixe de l'image du point $M$ d'affixe $1+i$ par $r_2\circ r_1$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Rapport de la composée de deux homothéties`, prompt: r`La composée de deux homothéties de même centre et de rapports $2$ et $-3$ a-t-elle pour rapport $6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la composée de deux rotations`, prompt: r`Soient $r_1$ et $r_2$ deux rotations d'angles respectifs $\alpha$ et $\beta$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La composée $r_2\circ r_1$ a pour angle $\alpha+\beta\pmod{2\pi}$.`, r`Si $\alpha+\beta\equiv0\pmod{2\pi}$, la composée est une translation ou l'identité.`, r`Si $r_1$ et $r_2$ ont le même centre $A$, alors $r_2\circ r_1$ est la rotation de centre $A$ et d'angle $\alpha+\beta$.`, r`La composée $r_2\circ r_1$ est toujours une rotation dont le centre est le milieu des centres de $r_1$ et $r_2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Rapport complexe d'une composée de deux similitudes`, prompt: r`On compose $s_1(z)=2z+1$ puis $s_2(z)=3z-2$. La composée $s_2\circ s_1$ a pour écriture $z'=az+b$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Composée d'une homothétie et d'une rotation de même centre`, prompt: r`On compose l'homothétie de centre $O$ et de rapport $2$ puis la rotation de centre $O$ et d'angle $\frac{\pi}{2}$. La composée a pour écriture complexe :`, type: "qcm", options: [r`$z'=(2+i)z$`, r`$z'=2z$`, r`$z'=2iz$`, r`$z'=-2iz$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Centre de la composée de deux rotations`, prompt: r`Soit $r_1$ la rotation de centre $O$ et d'angle $\frac{\pi}{2}$, et $r_2$ la rotation de centre $B$ d'affixe $1+2i$ et d'angle $\frac{\pi}{2}$. On compose $r_1$ puis $r_2$, soit $r_2\circ r_1$. Quelle est la partie imaginaire de l'affixe du centre de cette composée ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Éléments caractéristiques d'une composée de similitudes`, prompt: r`On compose $s_1(z)=2z+1$ puis $s_2(z)=iz-1$. Quelles affirmations sont vraies à propos de $s_2\circ s_1$ ?`, type: "multi", options: [r`Son rapport est $2$.`, r`Son angle est $\frac{\pi}{2}$.`, r`Son écriture est $z'=2iz-1+i$.`, r`Son écriture est $z'=2iz+1-i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Composée de deux homothéties de rapports inverses`, prompt: r`La composée de deux homothéties de rapports $2$ et $\frac12$ est-elle toujours une translation ou l'identité ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Centre de la composée de deux rotations de centres distincts`, prompt: r`Soit $r_1$ la rotation de centre $A$ d'affixe $1+i$ et d'angle $\frac{\pi}{2}$, et $r_2$ la rotation de centre $B$ d'affixe $2$ et d'angle $\frac{\pi}{2}$. On compose $r_1$ puis $r_2$, soit $r_2\circ r_1$. Quelle est l'affixe du centre de cette composée ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Écriture d'une composée de deux similitudes directes`, prompt: r`On compose $s_1(z)=2z+i$ puis $s_2(z)=iz+1$. Quelle est l'écriture complexe de $s_2\circ s_1$ ?`, type: "qcm", options: [r`$z'=2iz$`, r`$z'=2iz+1+i$`, r`$z'=-2iz$`, r`$z'=2iz+2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Centre de la composée de deux homothéties de centres distincts`, prompt: r`Soit $h_1$ l'homothétie de centre $O$ et de rapport $2$, et $h_2$ l'homothétie de centre $A$ d'affixe $3$ et de rapport $2$. On compose $h_2$ puis $h_1$, soit $h_1\circ h_2$. Quelle est l'affixe du centre de cette composée ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Composée de deux rotations de centres distincts`, prompt: r`Soient $r_1$ et $r_2$ deux rotations d'angles respectifs $\alpha$ et $\beta$ et de centres distincts. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\alpha+\beta$ n'est pas congru à $0$ modulo $2\pi$, la composée $r_2\circ r_1$ est une rotation d'angle $\alpha+\beta$.`, r`Si $\alpha+\beta$ est congru à $0$ modulo $2\pi$, la composée $r_2\circ r_1$ est une translation ou l'identité.`, r`La composée $r_2\circ r_1$ est toujours une homothétie de rapport différent de $1$.`, r`Le centre de la composée $r_2\circ r_1$ est toujours le milieu des centres de $r_1$ et $r_2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Somme d'angles égale à pi pour deux rotations`, prompt: r`La composée de deux rotations de centres distincts et d'angles respectifs $\frac{\pi}{4}$ et $\frac{3\pi}{4}$ est-elle une translation ou l'identité ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Nature de la composée de deux similitudes directes`, prompt: r`On compose $s_1(z)=(1+i)z$ puis $s_2(z)=(1-i)z+2$. Quelle est la nature de la composée $s_2\circ s_1$ ?`, type: "qcm", options: [r`Une rotation de centre $O$ et d'angle $\frac{\pi}{2}$.`, r`Une translation de vecteur d'affixe $2$.`, r`L'identité.`, r`Une homothétie de centre d'affixe $-2$ et de rapport $2$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p8-s0": [
    { title: r`Partie réelle du troisième sommet`, prompt: r`Soient $A(0)$ et $B(4)$. Le point $C$ est le sommet du triangle équilatéral direct $ABC$. Quelle est la partie réelle de l'affixe $c$ de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Formule du triangle équilatéral direct`, prompt: r`Soient $A(a)$ et $B(b)$ deux points distincts. L'affixe du sommet $C$ du triangle équilatéral direct $ABC$ est :`, type: "qcm", options: [r`$a+e^{i\frac{\pi}{3}}(b-a)$`, r`$a+e^{-i\frac{\pi}{3}}(b-a)$`, r`$a+i(b-a)$`, r`$b+e^{i\frac{\pi}{3}}(a-b)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Symétrie des deux troisièmes sommets`, prompt: r`Vrai ou faux : pour $A(a)$ et $B(b)$ distincts, les troisièmes sommets $c=a+e^{i\pi/3}(b-a)$ et $c'=a+e^{-i\pi/3}(b-a)$ sont symétriques par rapport à la droite $(AB)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Propriétés des deux constructions`, prompt: r`Soient $A(a)$ et $B(b)$ distincts, et posons $c_+=a+e^{i\pi/3}(b-a)$ et $c_-=a+e^{-i\pi/3}(b-a)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$c_+=a+e^{i\pi/3}(b-a)$`, r`$c_-=a+e^{-i\pi/3}(b-a)$`, r`$\lvert c_+-a\rvert=\lvert b-a\rvert$`, r`$c_+=c_-$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Triangle équilatéral sur un segment vertical`, prompt: r`Soient $A(0)$ et $B(2i)$. Le point $C$ est le sommet du triangle équilatéral direct $ABC$. Quelle est la partie imaginaire de l'affixe $c$ de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Affixe du sommet d'un triangle équilatéral direct`, prompt: r`Soient $A(1)$ et $B(5)$. Le point $C$ est le sommet du triangle équilatéral direct $ABC$. Quelle est l'affixe $c$ de $C$ ?`, type: "qcm", options: [r`$3+i\sqrt3$`, r`$3+2i\sqrt3$`, r`$3-2i\sqrt3$`, r`$5+2i\sqrt3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rotation de centre $A$`, prompt: r`Soient $A(0)$ et $B(2)$. Le point $C$ est le sommet du triangle équilatéral direct $ABC$. Quelle est l'affixe $c$ de $C$ ?`, type: "qcm", options: [r`$1-i\sqrt3$`, r`$\sqrt3+i$`, r`$1+i\sqrt3$`, r`$-1+i\sqrt3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Orientation directe ou indirecte`, prompt: r`Vrai ou faux : pour $A(a)$ et $B(b)$ distincts, le triangle $ABC$ construit avec $c=a+e^{-i\pi/3}(b-a)$ est équilatéral direct. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Calcul des deux troisièmes sommets`, prompt: r`Soient $A(1+i)$ et $B(3+i)$. Notons $c$ et $c'$ les affixes des deux troisièmes sommets possibles d'un triangle équilatéral de côté $[AB]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$c=2+i(1+\sqrt3)$`, r`$c'=2+i(1-\sqrt3)$`, r`$\lvert c-a\rvert=2$`, r`$c=c'$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme des parties réelles`, prompt: r`Soient $A(0)$ et $B(3)$. Notons $c$ et $c'$ les affixes des deux troisièmes sommets possibles d'un triangle équilatéral de côté $[AB]$. Que vaut $\operatorname{Re}(c)+\operatorname{Re}(c')$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Reconnaître un argument pour placer $C$`, prompt: r`Soient $A(0)$ et $B(1-i\sqrt3)$. Le point $C$ est le sommet du triangle équilatéral direct $ABC$. Quelle est la partie réelle de l'affixe $c$ de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Symétrique du sommet par rapport à $(AB)$`, prompt: r`Soient $A(0)$ et $B(4)$. Le point $C$ est le sommet du triangle équilatéral direct $ABC$, et $C'$ est le symétrique de $C$ par rapport à la droite $(AB)$. Quelle est l'affixe de $C'$ ?`, type: "qcm", options: [r`$2+2i\sqrt3$`, r`$-2-2i\sqrt3$`, r`$2-i\sqrt3$`, r`$2-2i\sqrt3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Signe de l'exponentielle complexe`, prompt: r`Vrai ou faux : si $A(a)$ et $B(b)$ sont distincts, les deux triangles équilatéraux construits sur $[AB]$ ont pour troisièmes sommets $c=a+e^{i\pi/3}(b-a)$ et $c'=a-e^{i\pi/3}(b-a)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Relations entre les deux troisièmes sommets`, prompt: r`Soient $A(a)$ et $B(b)$ distincts. On pose $c_+=a+e^{i\pi/3}(b-a)$ et $c_-=a+e^{-i\pi/3}(b-a)$. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\lvert c_+-a\rvert=\lvert b-a\rvert$`, r`$\lvert c_+-b\rvert=\lvert b-a\rvert$`, r`$c_++c_-=a+b$`, r`$c_+-c_-=2i\sqrt3\,(b-a)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Argument de $b-a$ et rotation`, prompt: r`Soient $A(1)$ et $B(3-2i\sqrt3)$. Le point $C$ est le sommet du triangle équilatéral direct $ABC$. Quelle est la partie réelle de l'affixe $c$ de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Carré de la distance entre les deux sommets`, prompt: r`Soient $A(0)$ et $B(2)$. Notons $C$ et $C'$ les sommets des deux triangles équilatéraux possibles construits sur $[AB]$. Que vaut $CC'^2$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Sommet direct d'un triangle équilatéral`, prompt: r`Soient $A(2+i)$ et $B(4+i)$. Le point $C$ est le sommet du triangle équilatéral direct $ABC$. Quelle est l'affixe $c$ de $C$ ?`, type: "qcm", options: [r`$3+i(1+\sqrt3)$`, r`$3+i(1-\sqrt3)$`, r`$3+i\sqrt3$`, r`$2+i(1+\sqrt3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Axe de symétrie des deux sommets`, prompt: r`Vrai ou faux : pour $A(a)$ et $B(b)$ distincts, les troisièmes sommets $c=a+e^{i\pi/3}(b-a)$ et $c'=a+e^{-i\pi/3}(b-a)$ sont symétriques par rapport au point $A$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Bilan des deux constructions`, prompt: r`Soient $A(a)$ et $B(b)$ distincts. Notons $c$ le troisième sommet du triangle équilatéral direct et $c'$ celui du triangle équilatéral indirect construits sur $[AB]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$c=a+e^{i\pi/3}(b-a)$ pour le triangle direct`, r`$c'=a+e^{-i\pi/3}(b-a)$ pour le triangle indirect`, r`Le triangle direct et le triangle indirect ont le même sens d'orientation.`, r`$\lvert c-c'\rvert=\sqrt3\,\lvert b-a\rvert$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Rotation d'un vecteur d'argument $\frac{\pi}{6}$`, prompt: r`Soient $A(0)$ et $B(\sqrt3+i)$. Le point $C$ est le sommet du triangle équilatéral direct $ABC$. Quelle est la partie imaginaire de l'affixe $c$ de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p8-s1": [
    { title: r`Ordonnée du quatrième sommet`, prompt: r`Soient $A(0)$ et $B(4)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Quelle est la partie imaginaire de l'affixe $d$ de $D$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Formules de construction d'un carré`, prompt: r`Soient $A(a)$ et $B(b)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Les affixes $d$ et $c$ vérifient :`, type: "qcm", options: [r`$d=a+i(b-a)$ et $c=b+i(b-a)$`, r`$d=a-i(b-a)$ et $c=b-i(b-a)$`, r`$d=a+i(b-a)$ et $c=b-i(b-a)$`, r`$d=a+(b-a)$ et $c=b+i(b-a)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Vecteurs opposés du carré`, prompt: r`Vrai ou faux : si $d=a+i(b-a)$ et $c=b+i(b-a)$, alors $\overrightarrow{DC}=\overrightarrow{AB}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Propriétés du carré construit sur $[AB]$`, prompt: r`Soient $A(a)$ et $B(b)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$d=a+i(b-a)$`, r`$c=b+i(b-a)$`, r`$AD=AB$`, r`$c=a+i(b-a)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Carré construit sur un segment vertical`, prompt: r`Soient $A(1)$ et $B(1+3i)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Quelle est la partie réelle de l'affixe $d$ de $D$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Affixe du quatrième sommet`, prompt: r`Soient $A(1+i)$ et $B(3+i)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Quelle est l'affixe $d$ de $D$ ?`, type: "qcm", options: [r`$3+3i$`, r`$1+3i$`, r`$1-i$`, r`$3+2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle du troisième sommet`, prompt: r`Soient $A(0)$ et $B(2+i)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Quelle est la partie réelle de l'affixe $c$ de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Sens de parcours du carré`, prompt: r`Vrai ou faux : pour $A(a)$ et $B(b)$ sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique, on a $d=a-i(b-a)$ et $c=b-i(b-a)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Carré de côté $2$ sur l'axe réel`, prompt: r`Soient $A(0)$ et $B(2)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$d=2i$`, r`$c=2+2i$`, r`$AC=2\sqrt2$`, r`$BD=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Carré de la diagonale`, prompt: r`Soient $A(0)$ et $B(2)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Que vaut $AC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Affixe du centre du carré`, prompt: r`Soient $A(1+2i)$ et $B(4+2i)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Quelle est l'affixe du centre de ce carré ?`, type: "qcm", options: [r`$2+3i$`, r`$2{,}5+2{,}5i$`, r`$2{,}5+3{,}5i$`, r`$3{,}5+2{,}5i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Quatrième sommet d'un carré`, prompt: r`Soient $A(1-i)$ et $B(3-i)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Quelle est l'affixe $d$ de $D$ ?`, type: "qcm", options: [r`$1-i$`, r`$3+i$`, r`$1+3i$`, r`$1+i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Diagonale et côté du carré`, prompt: r`Vrai ou faux : si $d=a+i(b-a)$ et $c=b+i(b-a)$, alors $c-a=(1+i)(b-a)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Relations vectorielles dans le carré`, prompt: r`Soient $A(a)$ et $B(b)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$c-a=(1+i)(b-a)$`, r`$c-b=i(b-a)$`, r`$d-a=i(b-a)$`, r`$BD=AB$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Carré construit sur un vecteur incliné`, prompt: r`Soient $A(0)$ et $B(1+i)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Quelle est la partie imaginaire de l'affixe $c$ de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Aire d'un carré connaissant une diagonale`, prompt: r`Un carré $ABCD$ de centre $O$ a pour sommets opposés $A(0)$ et $C(2+4i)$. Quelle est l'aire de ce carré ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Affixe du vecteur diagonale`, prompt: r`Soient $A(1)$ et $B(3)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Quelle est l'affixe du vecteur $\overrightarrow{BD}$ ?`, type: "qcm", options: [r`$-2-2i$`, r`$-2+2i$`, r`$2+2i$`, r`$2-2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Longueur de la diagonale`, prompt: r`Vrai ou faux : dans un carré $ABCD$ parcouru dans le sens trigonométrique et de côté $2$, la diagonale $AC$ mesure $4$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Bilan des formules du carré`, prompt: r`Soient $A(a)$ et $B(b)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$c=a+(1+i)(b-a)$`, r`$d=a+i(b-a)$`, r`$c-d=b-a$`, r`$c+d=(1+i)(a+b)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Carré de la diagonale pour un côté incliné`, prompt: r`Soient $A(0)$ et $B(3+i)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Que vaut $AC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p8-s2": [
    { title: r`Diamètre d'un cercle`, prompt: r`L'ensemble des points $M(z)$ tels que $\lvert z-3\rvert=2$ est un cercle. Quel est son diamètre ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Nature d'un ensemble d'équidistance`, prompt: r`Soient $A(a)$ et $B(b)$ deux points distincts. L'ensemble des points $M(z)$ tels que $\lvert z-a\rvert=\lvert z-b\rvert$ est :`, type: "qcm", options: [r`le cercle de diamètre $[AB]$`, r`la médiatrice du segment $[AB]$`, r`la droite $(AB)$`, r`la demi-droite d'origine $A$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Demi-droite et point exclu`, prompt: r`Vrai ou faux : pour $a\in\mathbb C$ et $\alpha\in\mathbb R$, l'ensemble des points $M(z)$ tels que $\arg(z-a)\equiv\alpha\pmod{2\pi}$ est la demi-droite de sommet $A$ privée de $A$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Reconnaître les quatre types d'ensembles`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lvert z-a\rvert=r$ avec $r>0$ : cercle de centre $A$ et de rayon $r$`, r`$\lvert z-a\rvert=\lvert z-b\rvert$ avec $a\ne b$ : médiatrice de $[AB]$`, r`$\arg(z-a)\equiv\alpha\pmod{\pi}$ : droite passant par $A$, privée de $A$`, r`$\arg(z-a)\equiv\alpha\pmod{2\pi}$ : droite passant par $A$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Centre d'un cercle et signe imaginaire`, prompt: r`L'ensemble des points $M(z)$ tels que $\lvert z-(1-i)\rvert=3$ est :`, type: "qcm", options: [r`le cercle de centre $1-i$ et de rayon $3$`, r`le cercle de centre $1+i$ et de rayon $3$`, r`le cercle de centre $1-i$ et de rayon $\sqrt3$`, r`le point d'affixe $1-i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Équation $\operatorname{Im}(z)=3$`, prompt: r`Dans le plan complexe, l'ensemble des points $M(z)$ tels que $\operatorname{Im}(z)=3$ est :`, type: "qcm", options: [r`la droite verticale d'équation $x=3$`, r`le cercle de centre $3i$ et de rayon $3$`, r`la droite horizontale d'équation $y=3$`, r`la demi-droite d'origine $3i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Médiatrice d'un segment horizontal`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\lvert z-(2+i)\rvert=\lvert z-(4+i)\rvert$. Quelle est l'abscisse constante de la droite $E$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Point d'origine exclu`, prompt: r`Vrai ou faux : l'ensemble des points $M(z)$ tels que $\arg(z-1)\equiv\frac{\pi}{3}\pmod{2\pi}$ contient le point d'affixe $1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Identifier des ensembles du plan complexe`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lvert z-(1+i)\rvert=\lvert z-3\rvert$ est la médiatrice du segment joignant les points d'affixes $1+i$ et $3$.`, r`$\arg(z-2i)\equiv\frac{\pi}{2}\pmod{\pi}$ est une droite privée du point d'affixe $2i$.`, r`$\operatorname{Re}(z)=4$ est une droite verticale.`, r`$\arg(z-1)\equiv\frac{\pi}{4}\pmod{2\pi}$ est une droite privée du point d'affixe $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Point d'une demi-droite`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\arg(z-1-i)\equiv\frac{\pi}{4}\pmod{2\pi}$. Quel est l'abscisse du point de $E$ d'ordonnée $3$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Rayon d'un cercle défini par un centre et un point`, prompt: r`L'ensemble $E$ est le cercle de centre $A(1+2i)$ passant par $B(4+6i)$. Quel est le rayon de ce cercle ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Nature d'un ensemble par équidistance`, prompt: r`Soient $A(1+2i)$ et $B(3-4i)$. L'ensemble des points $M(z)$ tels que $\lvert z-(1+2i)\rvert=\lvert z-(3-4i)\rvert$ est :`, type: "qcm", options: [r`le cercle de diamètre $[AB]$`, r`la droite $(AB)$`, r`la demi-droite d'origine $A$`, r`la médiatrice du segment $[AB]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Droite ou demi-droite`, prompt: r`Vrai ou faux : l'ensemble des points $M(z)$ tels que $\arg(z-1)\equiv\frac{\pi}{4}\pmod{\pi}$ est la demi-droite d'origine $1$ de direction $\frac{\pi}{4}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Points exclus et ensembles vides`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'ensemble $\arg(z-a)\equiv\alpha\pmod{2\pi}$ ne contient pas le point $A$.`, r`Le milieu de $[AB]$ appartient à l'ensemble $\lvert z-a\rvert=\lvert z-b\rvert$.`, r`L'ensemble $\arg(z-a)\equiv\alpha\pmod{\pi}$ contient le point $A$.`, r`L'ensemble $\lvert z-a\rvert=r$ avec $r<0$ est vide.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Médiatrice et lecture d'une ordonnée`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\lvert z-2\rvert=\lvert z-2i\rvert$. Quelle est l'ordonnée du point de $E$ d'abscisse $5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Équation cartésienne d'une médiatrice`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\lvert z-(1+i)\rvert=\lvert z-(3+3i)\rvert$. Quelle est l'ordonnée du point de $E$ d'abscisse $5$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Appartenance à une demi-droite`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\arg(z-1)\equiv\frac{\pi}{3}\pmod{2\pi}$. Lequel des points suivants appartient à $E$ ?`, type: "qcm", options: [r`$1$`, r`$2+i\sqrt3$`, r`$2-i\sqrt3$`, r`$1+i\sqrt3$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Médiatrice d'un segment`, prompt: r`Vrai ou faux : l'ensemble des points $M(z)$ tels que $\lvert z-1\rvert=\lvert z-i\rvert$ est la médiatrice du segment joignant les points d'affixes $1$ et $i$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Reconnaître cercles et droites`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lvert z-(2+i)\rvert=3$ est le cercle de centre $2+i$ et de rayon $3$.`, r`$\operatorname{Im}(z)=2$ est la droite horizontale d'ordonnée $2$.`, r`$\lvert z-1\rvert=\lvert z+i\rvert$ est la médiatrice du segment joignant les points d'affixes $1$ et $-i$.`, r`$\arg(z)\equiv\frac{\pi}{2}\pmod{2\pi}$ est la droite verticale d'équation $x=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Ordonnée à l'origine d'une médiatrice`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\lvert z-(1+i)\rvert=\lvert z-(3-i)\rvert$. Quelle est l'ordonnée du point de $E$ d'abscisse $0$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p8-s3": [
    { title: r`Ordonnée du centre d'un cercle`, prompt: r`Dans le plan complexe, l'ensemble des points $M(z)$ tels que $\lvert z-(1+2i)\rvert=3$ est un cercle. Quelle est l'ordonnée de son centre ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équation cartésienne d'un cercle`, prompt: r`En posant $z=x+iy$, l'équation $\lvert z-(2+3i)\rvert=1$ équivaut à :`, type: "qcm", options: [r`$(x-2)^2+(y-3)^2=1$`, r`$(x+2)^2+(y+3)^2=1$`, r`$(x-2)^2+(y-3)^2=2$`, r`$(x-2)^2+(y+3)^2=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie réelle et droite verticale`, prompt: r`Vrai ou faux : l'ensemble des points $M(z)$ tels que $\operatorname{Re}(z)=4$ est la droite verticale d'équation $x=4$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Traductions en parties réelle et imaginaire`, prompt: r`Pour $z=x+iy$ avec $x$ et $y$ réels, lesquelles des équivalences suivantes sont vraies ?`, type: "multi", options: [r`$\lvert z-(1+i)\rvert=2\iff (x-1)^2+(y-1)^2=4$`, r`$\operatorname{Re}(z)=3\iff x=3$`, r`$\operatorname{Im}(z)=-1\iff y=-1$`, r`$\lvert z-1\rvert=\lvert z-i\rvert\iff x^2+y^2=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Équation $\operatorname{Im}(z)=-2$`, prompt: r`Dans le plan complexe, l'ensemble des points $M(z)$ tels que $\operatorname{Im}(z)=-2$ est :`, type: "qcm", options: [r`la droite verticale d'équation $x=-2$`, r`le cercle de centre $-2i$ et de rayon $2$`, r`la droite horizontale d'équation $y=-2$`, r`la demi-droite d'origine $-2i$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Médiatrice et équation cartésienne`, prompt: r`En posant $z=x+iy$, l'équation $\lvert z-1\rvert=\lvert z-3i\rvert$ équivaut à :`, type: "qcm", options: [r`$x-3y-4=0$`, r`$x-3y+4=0$`, r`$3x-y+4=0$`, r`$x+3y-4=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Abscisse d'une médiatrice`, prompt: r`En posant $z=x+iy$, l'équation $\lvert z\rvert=\lvert z-4\rvert$ définit une droite. Quelle est l'abscisse constante de cette droite ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Développement d'une équation de cercle`, prompt: r`Vrai ou faux : l'équation $\lvert z-(1+i)\rvert^2=4$ se développe en $x^2+y^2-2x-2y+2=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Équivalences cartésiennes`, prompt: r`Pour $z=x+iy$ avec $x$ et $y$ réels, lesquelles des équivalences suivantes sont vraies ?`, type: "multi", options: [r`$\lvert z-3\rvert=2\iff (x-3)^2+y^2=4$`, r`$\operatorname{Re}(z)=1\iff x=1$`, r`$\lvert z\rvert=\lvert z-2i\rvert\iff y=1$`, r`$\operatorname{Im}(z)=2\iff x=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Droite définie par un argument`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\arg(z-1-i)\equiv\frac{\pi}{4}\pmod{\pi}$. Quelle est l'ordonnée du point de $E$ d'abscisse $5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Rayon d'un cercle par complétion du carré`, prompt: r`Dans le plan complexe, l'équation cartésienne $x^2+y^2-4x+6y-12=0$ représente un cercle. Quel est son rayon ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Développer l'équation d'un cercle`, prompt: r`En posant $z=x+iy$, l'équation $\lvert z-(2-i)\rvert=2$ équivaut à :`, type: "qcm", options: [r`$x^2+y^2-4x-2y+1=0$`, r`$x^2+y^2+4x+2y+1=0$`, r`$x^2+y^2-4x+2y+5=0$`, r`$x^2+y^2-4x+2y+1=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Droite privée de son point d'origine`, prompt: r`Vrai ou faux : l'ensemble des points $M(z)$ tels que $\arg(z-i)\equiv\frac{\pi}{2}\pmod{\pi}$ est la droite d'équation $x=0$ privée du point d'affixe $i$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Traductions cartésiennes variées`, prompt: r`Pour $z=x+iy$ avec $x$ et $y$ réels, lesquelles des équivalences suivantes sont vraies ?`, type: "multi", options: [r`$\operatorname{Im}(z)=3\iff y=3$`, r`$\operatorname{Re}(z)=-2\iff x=-2$`, r`$\lvert z-1\rvert=\lvert z+i\rvert\iff x+y=0$`, r`$\arg(z-1)\equiv0\pmod{\pi}\iff x=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation réelle avec une exponentielle complexe`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\operatorname{Re}\bigl(e^{-i\pi/4}(z-1)\bigr)=0$. Quelle est l'ordonnée du point de $E$ d'abscisse $3$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Diamètre d'un cercle donné par son équation`, prompt: r`L'équation cartésienne $x^2+y^2+2x-4y-4=0$ représente un cercle. Quel est son diamètre ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Équation développée d'un cercle`, prompt: r`En posant $z=x+iy$, l'équation $\lvert z-(1-2i)\rvert=3$ équivaut à :`, type: "qcm", options: [r`$x^2+y^2-2x+4y-4=0$`, r`$x^2+y^2+2x-4y-4=0$`, r`$x^2+y^2-2x+4y+4=0$`, r`$x^2+y^2-2x-4y-4=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Direction d'une droite définie par une partie réelle`, prompt: r`Vrai ou faux : l'ensemble des points $M(z)$ tels que $\operatorname{Re}\bigl((1+i)z\bigr)=2$ est une droite de direction $-\frac{\pi}{4}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Nature des ensembles définis en complexe`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\operatorname{Re}(z)=2$ est la droite verticale d'équation $x=2$.`, r`$\operatorname{Im}(z)=-1$ est la droite horizontale d'équation $y=-1$.`, r`$\lvert z-1-i\rvert=2$ est le cercle de centre $1+i$ et de rayon $2$.`, r`$\lvert z-1\rvert=\lvert z-i\rvert$ est le cercle de diamètre joignant les points d'affixes $1$ et $i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Point d'une droite et argument décalé`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\operatorname{Re}\bigl(e^{-i\pi/3}(z-1)\bigr)=2$. Quelle est l'abscisse du point de $E$ d'ordonnée $\sqrt3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p8-s4": [
    { title: r`Rayon du cercle de diamètre $[AB]$`, prompt: r`Soient $A(0)$ et $B(6)$. Quel est le rayon du cercle de diamètre $[AB]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Ensemble défini par un angle droit`, prompt: r`Soient $A(0)$ et $B(2)$. L'ensemble des points $M(z)$ tels que $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ est :`, type: "qcm", options: [r`$\lvert z-1\rvert=1$`, r`$\lvert z-1\rvert=1$ avec $z\ne0$`, r`$\lvert z-1\rvert=1$ avec $z\ne2$`, r`$\lvert z-1\rvert=1$ avec $z\ne0$ et $z\ne2$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Traduction par le quotient`, prompt: r`Vrai ou faux : pour $A(a)$ et $B(b)$ distincts, la condition $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ équivaut à $\frac{z-b}{z-a}\in i\mathbb{R}^*$ avec $z\ne a$ et $z\ne b$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Caractérisations du cercle de diamètre $[AB]$`, prompt: r`Soient $A(a)$ et $B(b)$ deux points distincts. Lesquelles des conditions suivantes caractérisent l'ensemble des points $M(z)$ tels que $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ ?`, type: "multi", options: [r`$\frac{z-b}{z-a}\in i\mathbb{R}^*$ avec $z\ne a$ et $z\ne b$`, r`$\operatorname{Re}\left(\frac{z-b}{z-a}\right)=0$ avec $z\ne a$ et $z\ne b$`, r`$\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$ avec $z\ne a$ et $z\ne b$`, r`$\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$ sans exclure $A$ ni $B$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Ordonnée du centre d'un cercle de diamètre oblique`, prompt: r`Soient $A(0)$ et $B(4+2i)$. Quelle est l'ordonnée du centre du cercle de diamètre $[AB]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Carré du rayon d'un cercle de diamètre $[AB]$`, prompt: r`Soient $A(1)$ et $B(5)$, et soit $I$ le centre du cercle de diamètre $[AB]$. Pour tout point $M(z)$ de ce cercle, que vaut $IM^2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Cercle de diamètre horizontal`, prompt: r`Soient $A(1+i)$ et $B(3+i)$. L'ensemble des points $M(z)$ tels que $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ est :`, type: "qcm", options: [r`$\lvert z-(2+i)\rvert=1$ avec $z\ne1+i$ et $z\ne3+i$`, r`$\lvert z-(2+i)\rvert=2$ avec $z\ne1+i$ et $z\ne3+i$`, r`$\lvert z-(1+i)\rvert=1$ avec $z\ne1+i$ et $z\ne3+i$`, r`$\lvert z-(2+i)\rvert=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Rayon d'un cercle de diamètre $[AB]$`, prompt: r`Soient $A(0)$ et $B(6+8i)$. Quel est le rayon du cercle de diamètre $[AB]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Extrémité exclue de l'ensemble`, prompt: r`Vrai ou faux : le point $A(a)$ appartient à l'ensemble des points $M(z)$ tels que $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Points d'un cercle de diamètre $[AB]$`, prompt: r`Soient $A(0)$ et $B(2)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Le cercle complet a pour équation $\lvert z-1\rvert=1$.`, r`L'ensemble est $\lvert z-1\rvert=1$ privé de $0$ et de $2$.`, r`Le point d'affixe $1+i$ appartient à l'ensemble.`, r`Le point d'affixe $2$ appartient à l'ensemble.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Carré du rayon pour un diamètre oblique`, prompt: r`Soient $A(1+i)$ et $B(5+3i)$, et soit $I$ le centre du cercle de diamètre $[AB]$. Pour tout point $M(z)$ de ce cercle, que vaut $IM^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Équation obtenue par le quotient`, prompt: r`L'ensemble des points $M(z)$ tels que $\operatorname{Re}\left(\frac{z-4}{z}\right)=0$ avec $z\ne0$ et $z\ne4$ est :`, type: "qcm", options: [r`$\lvert z\rvert=2$ avec $z\ne0$ et $z\ne4$`, r`$\lvert z-2\rvert=2$ avec $z\ne0$ et $z\ne4$`, r`$\lvert z-2\rvert=2$ avec $z\ne4$ seulement`, r`$\lvert z-2\rvert=4$ avec $z\ne0$ et $z\ne4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Carré du rayon pour un autre diamètre oblique`, prompt: r`Soient $A(0)$ et $B(4+4i)$, et soit $I$ le centre du cercle de diamètre $[AB]$. Pour tout point $M(z)$ de ce cercle, que vaut $IM^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Équivalence avec l'équation du cercle`, prompt: r`Vrai ou faux : pour $A(a)$ et $B(b)$ distincts, la condition $\operatorname{Re}\left(\frac{z-b}{z-a}\right)=0$ avec $z\ne a$ et $z\ne b$ équivaut à $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$ avec $z\ne a$ et $z\ne b$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Propriétés du cercle de diamètre $[AB]$`, prompt: r`Soient $A(0)$ et $B(4)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Le centre du cercle de diamètre $[AB]$ a pour affixe $2$.`, r`Son rayon vaut $2$.`, r`Le point d'affixe $2+2i$ appartient au cercle de diamètre $[AB]$.`, r`Le point d'affixe $0$ appartient à l'ensemble défini par $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Aire maximale d'un triangle inscrit dans le demi-cercle`, prompt: r`Soient $A(1)$ et $B(5)$. Le point $M(z)$ décrit l'ensemble des points tels que $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$. Quelle est l'aire maximale du triangle $AMB$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Forme équivalente de l'ensemble`, prompt: r`Soient $A(a)$ et $B(b)$ distincts. L'ensemble des points $M(z)$ tels que $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ est égal à :`, type: "qcm", options: [r`$\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$`, r`$\left\lvert z-\frac{a+b}{2}\right\rvert=\lvert a-b\rvert$ avec $z\ne a$ et $z\ne b$`, r`$\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$ avec $z\ne a$ et $z\ne b$`, r`$\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{4}$ avec $z\ne a$ et $z\ne b$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Cercle de diamètre pour des affixes données`, prompt: r`Soient $A(2-i)$ et $B(4+3i)$. L'ensemble des points $M(z)$ tels que $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ est :`, type: "qcm", options: [r`$\lvert z-(3+i)\rvert=5$ avec $z\ne2-i$ et $z\ne4+3i$`, r`$\lvert z-(3+i)\rvert=\sqrt5$`, r`$\lvert z-(2-i)\rvert=\sqrt5$ avec $z\ne2-i$ et $z\ne4+3i$`, r`$\lvert z-(3+i)\rvert=\sqrt5$ avec $z\ne2-i$ et $z\ne4+3i$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Cercle complet ou cercle privé des extrémités`, prompt: r`Vrai ou faux : pour $A(a)$ et $B(b)$ distincts, l'ensemble des points $M(z)$ tels que $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ est le cercle complet d'équation $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 6 },
    { title: r`Bilan sur le cercle de diamètre $[AB]$`, prompt: r`Soient $A(a)$ et $B(b)$ deux points distincts. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'ensemble est privé de $A$ et de $B$.`, r`Le quotient $\frac{z-b}{z-a}$ est un imaginaire pur non nul pour tout point de l'ensemble.`, r`Le cercle complet a pour équation $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$.`, r`Le milieu de $[AB]$ appartient à l'ensemble.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p9-s0": [
    { title: r`Argument de $0$`, prompt: r`Que peut-on dire de l'argument du nombre complexe $z=0$ ?`, type: "qcm", options: [r`$0$ a pour argument $0$`, r`$0$ n'a pas d'argument`, r`$0$ a pour argument $\frac{\pi}{2}$`, r`l'argument de $0$ est infini`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module d'une exponentielle imaginaire`, prompt: r`Quel est le module du nombre complexe $z=e^{i\frac{7\pi}{3}}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Module de $e^{i\theta}$`, prompt: r`Vrai ou faux : pour tout $\theta\in\mathbb{R}$, le nombre $e^{i\theta}$ peut avoir un module strictement supérieur à $1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Puissance d'une exponentielle imaginaire`, prompt: r`Calculer $\left(e^{i\frac{\pi}{4}}\right)^8$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Propriétés de $e^{i\theta}$`, prompt: r`Pour tous réels $\theta$ et $\theta'$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\lvert e^{i\theta}\rvert=1$`, r`l'inverse de $e^{i\theta}$ est $e^{-i\theta}$`, r`$e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$`, r`$e^{i\theta}$ est toujours un réel positif`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Choisir le bon quadrant`, prompt: r`Le nombre complexe $z=-1-i\sqrt3$ a pour module $2$. Quelle est la mesure principale de son argument ?`, type: "qcm", options: [r`$\frac{2\pi}{3}$`, r`$\frac{\pi}{3}$`, r`$-\frac{2\pi}{3}$`, r`$-\frac{\pi}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Formule d'Euler pour le sinus`, prompt: r`En utilisant la formule d'Euler, calculer $\dfrac{e^{i\frac{\pi}{6}}-e^{-i\frac{\pi}{6}}}{2i}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Règle de puissance`, prompt: r`Vrai ou faux : pour tout $\theta\in\mathbb{R}$ et tout $n\in\mathbb{N}$, on a $(e^{i\theta})^n=e^{i\theta^n}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Formule de Moivre`, prompt: r`Calculer $\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeurs remarquables`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$e^{i\frac{\pi}{2}}=i$`, r`$e^{-i\frac{\pi}{2}}=-i$`, r`$e^{i\frac{\pi}{2}}+e^{-i\frac{\pi}{2}}=0$`, r`$e^{i\frac{\pi}{2}}$ est un nombre réel`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Racines cubiques de l'unité`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{C}$ de l'équation $z^3=1$ ?`, type: "qcm", options: [r`$\left\{1\,;\,e^{i\frac{2\pi}{3}}\,;\,e^{i\frac{4\pi}{3}}\right\}$`, r`$\left\{1\,;\,e^{i\frac{2\pi}{3}}\,;\,e^{i\frac{5\pi}{3}}\right\}$`, r`$\left\{1\,;\,e^{i\frac{\pi}{3}}\,;\,e^{i\frac{2\pi}{3}}\right\}$`, r`$\left\{1\,;\,e^{i\frac{\pi}{3}}\,;\,e^{i\frac{5\pi}{3}}\right\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de racines quatrièmes`, prompt: r`Combien l'équation $z^4=16$ admet-elle de solutions distinctes dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Nombre de racines $n$-ièmes`, prompt: r`Vrai ou faux : pour tout $z_0\in\mathbb{C}^*$ et tout $n\in\mathbb{N}^*$, l'équation $z^n=z_0$ admet exactement $n$ solutions distinctes dans $\mathbb{C}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Angle orienté et quotient`, prompt: r`Dans le plan complexe, on donne $A(0)$, $B(1)$ et $C\left(e^{i\frac{\pi}{3}}\right)$. Donner la mesure en degrés de l'angle orienté $(\overrightarrow{AB}\,;\overrightarrow{AC})$.`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 4 },
    { title: r`Rotations et homothéties`, prompt: r`Parmi les transformations suivantes, lesquelles sont des rotations ou des homothéties correctement décrites ?`, type: "multi", options: [r`$z'=e^{i\alpha}(z-\omega)+\omega$ est la rotation de centre $\Omega(\omega)$ et d'angle $\alpha$`, r`$z'=k(z-\omega)+\omega$ avec $k\in\mathbb{R}^*$ est l'homothétie de centre $\Omega(\omega)$ et de rapport $k$`, r`$z'=e^{i\alpha}z$ est la rotation de centre $O$ et d'angle $\alpha$`, r`$z'=az+b$ avec $\lvert a\rvert=2$ est une rotation`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Écriture d'une rotation`, prompt: r`La rotation de centre $\Omega(1+i)$ et d'angle $\frac{\pi}{2}$ est définie par :`, type: "qcm", options: [r`$z'=iz$`, r`$z'=iz+1+i$`, r`$z'=i(z-1-i)$`, r`$z'-(1+i)=i\big(z-(1+i)\big)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Centre d'une similitude`, prompt: r`On considère la similitude directe définie par $z'=(1+i)z+2$. Déterminer la partie imaginaire de son centre.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Similitude indirecte`, prompt: r`Vrai ou faux : pour $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$, l'application $z'=a\overline{z}+b$ est une similitude directe. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Critères géométriques`, prompt: r`Avec $A(a)$, $B(b)$, $C(c)$, $D(d)$ quatre points distincts, quels critères sont corrects ?`, type: "multi", options: [r`$A$, $B$, $C$ alignés équivaut à $\frac{c-a}{b-a}\in\mathbb{R}$`, r`$(AB)\perp(AC)$ équivaut à $\frac{c-a}{b-a}\in i\mathbb{R}^*$`, r`$A$, $B$, $C$, $D$ cocycliques ou alignés équivaut à $\frac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}$`, r`$ABC$ équilatéral équivaut à $\frac{c-a}{b-a}\in i\mathbb{R}^*$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Cercle de diamètre privé d'extrémités`, prompt: r`L'ensemble des points $M(z)$ tels que $z\neq0$, $z\neq2$ et $\operatorname{Re}\left(\frac{z-2}{z}\right)=0$ est un cercle privé de deux points. Quel est le rayon de ce cercle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-methodes-s0": [
    { title: r`Longueur AB par le module de l'affixe`, prompt: r`Dans le plan complexe muni d'un repère orthonormé direct, on considère les points $A(1+2i)$ et $B(4+6i)$. Quelle est la longueur $AB$ ?`, type: "qcm", options: [r`$7$`, r`$\sqrt{7}$`, r`$5$`, r`$25$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Distance AB entre deux points du plan complexe`, prompt: r`On considère les points $A(1+i)$ et $B(7-7i)$. Quelle est la longueur $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Affixe du milieu d'un segment`, prompt: r`Dans le plan complexe, on considère les points $A(1+3i)$ et $B(5-i)$. Le point $I$ est le milieu du segment $[AB]$. Quelle est l'affixe de $I$ ?`, type: "short", answer: { type: "short", accepted: ["3+i", "i+3", "3+1i"] }, difficulty: 1 },
    { title: r`Distance AB en fonction d'un réel x`, prompt: r`On considère les points $A(1+i)$ et $B(x+3i)$, où $x$ est un réel. Exprimer la distance $AB$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "sqrt((x-1)^2+4)", variable: "x" }, difficulty: 1 },
    { title: r`Angle orienté obtenu par l'argument d'un quotient`, prompt: r`On considère les points $A(1+i)$, $B(3+2i)$ et $C(2+4i)$. Quelle est une mesure de l'angle orienté $\left(\overrightarrow{AB},\overrightarrow{AC}\right)$ ?`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$\frac{\pi}{2}$`, r`$-\frac{\pi}{4}$`, r`$\frac{3\pi}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Rapport AC sur AB par le module d'un quotient`, prompt: r`On considère les points $A(1+i)$, $B(3+i)$ et $C(1+7i)$. Quelle est la valeur du module du quotient $\frac{z_C-z_A}{z_B-z_A}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Ensemble de points défini par un argument`, prompt: r`Soient $a\in\mathbb{C}$ et $\theta\in\mathbb{R}$. On considère l'ensemble $\mathcal{E}$ des points $M$ d'affixe $z$ tels que $\arg(z-a)\equiv\theta\pmod{2\pi}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble $\mathcal{E}$ est une droite privée du point $A$.`, r`L'ensemble $\mathcal{E}$ est la demi-droite ouverte d'origine $A(a)$ de direction $\theta$.`, r`Le point $A$ n'appartient pas à $\mathcal{E}$.`, r`Si $M\in\mathcal{E}$, alors $z_M-a$ a pour argument $\theta$ modulo $2\pi$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Module d'un quotient avec un paramètre réel`, prompt: r`On considère les points $A(1+i)$, $B(3+3i)$ et $C(x+2i)$, où $x$ est un réel. Exprimer en fonction de $x$ le module du quotient $\frac{z_C-z_A}{z_B-z_A}$.`, type: "expression", answer: { type: "expression", expected: "sqrt(((x-1)^2+1)/8)", variable: "x" }, difficulty: 2 },
    { title: r`Alignement et milieu lus sur un quotient réel`, prompt: r`On considère les points $A(1+i)$, $B(3+4i)$ et $C(5+7i)$. Que peut-on affirmer ?`, type: "qcm", options: [r`Les points $A$, $B$ et $C$ sont alignés et $A$ est le milieu de $[BC]$.`, r`$B$ est le milieu de $[AC]$`, r`Le triangle $ABC$ est rectangle isocèle en $A$.`, r`Les points $A$, $B$ et $C$ sont alignés et $C$ est le milieu de $[AB]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Mesure en degrés d'un angle orienté`, prompt: r`On considère les points $A(1+i)$, $B(3+2i)$ et $C(3i)$. Donner une mesure en degrés de l'angle orienté $\left(\overrightarrow{AB},\overrightarrow{AC}\right)$.`, type: "numeric", answer: { type: "numeric", value: 90 }, difficulty: 3 },
    { title: r`Nature d'un triangle dont le quotient vaut i`, prompt: r`On considère les points $A(2+i)$, $B(3+3i)$ et $C(2i)$. Quelle est la nature précise du triangle $ABC$ ? Donner une réponse courte en précisant le sommet de l'angle droit.`, type: "short", answer: { type: "short", accepted: ["rectangle isocèle en A", "triangle rectangle isocèle en A", "isocèle rectangle en A", "triangle isocèle rectangle en A", "rectangle isocèle", "triangle rectangle isocèle", "isocèle rectangle", "triangle isocèle rectangle"] }, difficulty: 3 },
    { title: r`Interpréter un quotient complexe en géométrie`, prompt: r`Soient $A$, $B$ et $C$ trois points distincts d'affixes $a$, $b$ et $c$. On pose $q=\frac{c-a}{b-a}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\lvert q\rvert=1$ et $\arg(q)\equiv\frac{\pi}{2}\pmod{2\pi}$, alors $ABC$ est rectangle isocèle en $A$.`, r`Si $q$ est un réel strictement négatif, alors $A$ appartient au segment $[BC]$.`, r`Si $q$ est un imaginaire pur non nul, alors les droites $(AB)$ et $(AC)$ sont perpendiculaires.`, r`Si $\lvert q\rvert=2$, alors $B$ est le milieu du segment $[AC]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reconnaître un triangle isocèle rectangle`, prompt: r`On considère les points $A(1)$, $B(2+i)$ et $C(1+2i)$. Quelle est la nature du triangle $ABC$ ?`, type: "qcm", options: [r`Le triangle $ABC$ est isocèle rectangle en $B$.`, r`Le triangle $ABC$ est isocèle rectangle en $A$.`, r`Le triangle $ABC$ est équilatéral.`, r`Le triangle $ABC$ est rectangle en $C$ mais non isocèle.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Distance AI où I est le milieu de BC`, prompt: r`On considère les points $A(1+i)$, $B(3+2i)$ et $C(x+i)$, où $x$ est un réel. Le point $I$ est le milieu du segment $[BC]$. Exprimer la distance $AI$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "sqrt((x+1)^2+1)/2", variable: "x" }, difficulty: 4 },
    { title: r`Paramètre réel pour obtenir un alignement`, prompt: r`On considère les points $A(1+i)$, $B(3+2i)$ et $C(x+5i)$, où $x$ est un réel. Déterminer la valeur de $x$ pour que les points $A$, $B$ et $C$ soient alignés.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Reconnaître un carré par les affixes`, prompt: r`Dans le plan complexe, on considère les points $A(1+i)$, $B(3+2i)$, $C(2+4i)$ et $D(3i)$. Quelle est la nature du quadrilatère $ABCD$ ?`, type: "qcm", options: [r`Le quadrilatère $ABCD$ est un losange non carré.`, r`Le quadrilatère $ABCD$ est un rectangle non carré.`, r`Le quadrilatère $ABCD$ est un parallélogramme ni rectangle ni losange.`, r`Le quadrilatère $ABCD$ est un carré.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Point de l'axe réel sur un cercle donné par trois points`, prompt: r`On considère les points $A(1+4i)$, $B(3+2i)$ et $C(-1+2i)$. Déterminer le réel $x$ tel que le point $D(x)$ appartienne au cercle circonscrit au triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Carré du module d'un quotient avec paramètre`, prompt: r`On considère les points $A(x+2i)$, $B(3+i)$ et $C(4+3i)$, où $x$ est un réel. Exprimer en fonction de $x$ le carré du module du quotient $\frac{z_C-z_A}{z_B-z_A}$.`, type: "expression", answer: { type: "expression", expected: "((x-4)^2+1)/((x-3)^2+1)", variable: "x" }, difficulty: 5 },
    { title: r`Lieu des points dont un quotient est imaginaire pur`, prompt: r`Dans le plan complexe, on considère les points $A(1+i)$ et $B(4+i)$. L'ensemble des points $M$ d'affixe $z$ tels que le quotient $\frac{z-1-i}{z-4-i}$ soit un imaginaire pur non nul est :`, type: "qcm", options: [r`la médiatrice du segment $[AB]$`, r`la droite $(AB)$ privée des points $A$ et $B$`, r`le cercle de diamètre $[AB]$, privé des points $A$ et $B$`, r`le cercle de diamètre $[AB]$, privé du point $A$ seulement`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur module et argument en géométrie`, prompt: r`Quelles affirmations géométriques sont vraies pour des points distincts $A$, $B$, $C$ et $D$ du plan complexe ?`, type: "multi", options: [r`Si $\lvert z_B-z_A\rvert=\lvert z_C-z_A\rvert$ et $\arg\left(\frac{z_C-z_A}{z_B-z_A}\right)\equiv\frac{\pi}{3}\pmod{2\pi}$, alors le triangle $ABC$ est équilatéral.`, r`Si quatre points distincts $A$, $B$, $C$, $D$ vérifient $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\left(\overrightarrow{DB},\overrightarrow{DC}\right)\pmod{\pi}$, alors ils sont cocycliques ou alignés.`, r`Si $\arg\left(\frac{z_C-z_A}{z_B-z_A}\right)\equiv0\pmod{2\pi}$, alors $B$ est situé entre $A$ et $C$.`, r`Si $\frac{z_C-z_A}{z_B-z_A}=2i$, alors $AC=2\,AB$ et le triangle $ABC$ est rectangle en $A$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-methodes-s1": [
    { title: r`Alignement de trois points et valeur de R`, prompt: r`On donne les points $A(1+i)$, $B(3+2i)$ et $C(5+3i)$ du plan complexe, et on pose $R=\dfrac{z_C-z_A}{z_B-z_A}$. Quelle proposition est vraie ?`, type: "qcm", options: [r`$R = 2i$, donc les points $A$, $B$, $C$ sont alignés`, r`$R = 2$, donc les points $A$, $B$, $C$ sont alignés`, r`$R = \frac{1}{2}$, donc les points $A$, $B$, $C$ sont alignés`, r`$R = 2$, donc les droites $(AB)$ et $(AC)$ sont perpendiculaires`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie imaginaire de R et angle droit`, prompt: r`On donne $A(2)$, $B(4+i)$ et $C(1+2i)$. On pose $R=\dfrac{z_C-z_A}{z_B-z_A}$. Quelle est la valeur de $\operatorname{Im}(R)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Reconnaître des droites parallèles`, prompt: r`On donne $A(1+i)$, $B(3+2i)$, $C(2i)$ et $D(4+4i)$. Que peut-on dire des droites $(AB)$ et $(CD)$ ? Répondre par « parallèles », « perpendiculaires » ou « ni l'une ni l'autre ».`, type: "short", answer: { type: "short", accepted: ["parallèles", "parallèle", "droites parallèles"] }, difficulty: 1 },
    { title: r`Critères d'alignement, d'orthogonalité et de cocyclicité`, prompt: r`Quelles affirmations traduisent correctement les critères du cours sur les nombres complexes ?`, type: "multi", options: [r`$A$, $B$, $C$ sont alignés si et seulement si $\frac{z_C-z_A}{z_B-z_A}$ est réel.`, r`Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $\frac{z_C-z_A}{z_B-z_A}$ est imaginaire pur.`, r`Les droites $(AB)$ et $(CD)$ sont parallèles si et seulement si $\frac{z_B-z_A}{z_D-z_C}$ est imaginaire pur.`, r`$A$, $B$, $C$, $D$ sont cocycliques ou alignés si et seulement si $\frac{(z_C-z_A)(z_B-z_D)}{(z_B-z_A)(z_C-z_D)}$ est réel.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Calcul du quotient R pour trois points`, prompt: r`On donne $A(1+2i)$, $B(4+i)$ et $C(2+4i)$. Quelle est la valeur du quotient $R=\dfrac{z_C-z_A}{z_B-z_A}$ ?`, type: "qcm", options: [r`$\frac{1+7i}{10}$`, r`$\frac{1-7i}{10}$`, r`$\frac{7+i}{10}$`, r`$\frac{1+i}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Trouver le paramètre m pour un alignement`, prompt: r`On donne $A(1+i)$, $B(2+3i)$ et $C(3+im)$, où $m$ est un réel. Quelle valeur de $m$ rend les points $A$, $B$ et $C$ alignés ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Partie imaginaire de R en fonction de m`, prompt: r`On donne $A(i)$, $B(2+3i)$ et $C(m+2i)$, où $m$ est un réel. On pose $R=\dfrac{z_C-z_A}{z_B-z_A}$. Exprimer la partie imaginaire de $R$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "(1-m)/4", variable: "m" }, difficulty: 2 },
    { title: r`Propriétés du critère de cocyclicité`, prompt: r`On considère quatre points distincts $A$, $B$, $C$, $D$ et le quotient $Q=\dfrac{(z_C-z_A)(z_B-z_D)}{(z_B-z_A)(z_C-z_D)}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les quatre points sont cocycliques ou alignés si et seulement si $Q$ est réel.`, r`$Q\in\mathbb{R}$ équivaut à $(\overrightarrow{AB},\overrightarrow{AC}) \equiv (\overrightarrow{DB},\overrightarrow{DC}) \pmod{\pi}$.`, r`Si $Q$ est réel, les points sont cocycliques et non alignés.`, r`Si $A$, $B$, $C$ ne sont pas alignés et si $Q$ est réel, $D$ appartient au cercle circonscrit à $ABC$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Quatre points sur un cercle : calcul de Q`, prompt: r`On donne $A(1)$, $B(2+i)$, $C(1+2i)$ et $D(i)$. On pose $Q=\dfrac{(z_C-z_A)(z_B-z_D)}{(z_B-z_A)(z_C-z_D)}$. Quelle proposition est vraie ?`, type: "qcm", options: [r`$Q = 2$ : les points sont cocycliques`, r`$Q = 2i$ : les points sont cocycliques`, r`$Q = -2$ : les points sont alignés`, r`$Q = 2$ : les points sont alignés, car $A$, $B$, $C$ sont alignés`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calculer le quotient de cocyclicité`, prompt: r`On donne $A(0)$, $B(2)$, $C(3+i)$ et $D(2+4i)$. Calculer le quotient $Q=\dfrac{(z_C-z_A)(z_B-z_D)}{(z_B-z_A)(z_C-z_D)}$, qui est réel.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Partie réelle de R avec un paramètre`, prompt: r`On donne $A(1+2i)$, $B(4+3i)$ et $C(2+im)$, où $m$ est un réel. On pose $R=\dfrac{z_C-z_A}{z_B-z_A}$. Exprimer la partie réelle de $R$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "(m+1)/10", variable: "m" }, difficulty: 3 },
    { title: r`Paramètre m pour un alignement`, prompt: r`On donne $A(1+i)$, $B(3+2i)$ et $C(2+im)$, où $m$ est un réel. Pour quelle valeur de $m$ les points $A$, $B$ et $C$ sont-ils alignés ?`, type: "qcm", options: [r`$m = -1$, car la partie réelle de $R$ doit s'annuler`, r`$m = 2$`, r`$m = \frac{3}{2}$`, r`$m = \frac{1}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Lecture géométrique d'un quotient réel ou imaginaire`, prompt: r`On considère quatre points distincts $A$, $B$, $C$, $D$ et le quotient $Q=\dfrac{(z_C-z_A)(z_B-z_D)}{(z_B-z_A)(z_C-z_D)}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $Q$ est réel et si $A$, $B$, $C$ sont alignés, alors $D$ appartient à la droite $(AB)$.`, r`Si $Q$ est réel et si $A$, $B$, $C$ ne sont pas alignés, alors $D$ appartient au cercle circonscrit à $ABC$.`, r`Si $Q$ est imaginaire pur non nul, alors les quatre points sont cocycliques.`, r`Si $Q$ est réel, alors les quatre points sont nécessairement alignés.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Équation de la droite (AB) par les complexes`, prompt: r`On donne $A(2i)$ et $B(1+3i)$. Soit $M$ le point d'affixe $z=x+iy$, avec $x$ et $y$ réels. Exprimer $y$ en fonction de $x$ pour que $M$ appartienne à la droite $(AB)$.`, type: "expression", answer: { type: "expression", expected: "x+2", variable: "x" }, difficulty: 4 },
    { title: r`Paramètre m pour des droites perpendiculaires`, prompt: r`On donne $A(1+2i)$, $B(3+3i)$ et $C(4+im)$, où $m$ est un réel. Pour quelle valeur de $m$ les droites $(AB)$ et $(AC)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Triangle rectangle en B et paramètre m`, prompt: r`On donne $A(1)$, $B(2+i)$ et $C(m)$, où $m$ est un réel distinct de $1$. Pour quelle valeur de $m$ le triangle $ABC$ est-il rectangle en $B$ ?`, type: "qcm", options: [r`$m = -3$`, r`$m = 3$`, r`$m = 2$`, r`$m = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Partie imaginaire d'un quotient de cocyclicité`, prompt: r`On donne $A(0)$, $B(2)$, $C(1+i)$ et $D(m+mi)$, où $m$ est un réel distinct de $0$ et de $1$. On pose $Q=\dfrac{(z_C-z_A)(z_B-z_D)}{(z_B-z_A)(z_C-z_D)}$. Exprimer la partie imaginaire de $Q$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "m/(2*(m-1))", variable: "m" }, difficulty: 5 },
    { title: r`Cocyclicité et valeur exclue du paramètre`, prompt: r`On donne $A(1)$, $B(2+i)$, $C(1+2i)$ et $D(m+i)$, où $m$ est un réel tel que les quatre points soient distincts. Pour quelle valeur de $m$ les quatre points $A$, $B$, $C$ et $D$ sont-ils cocycliques ou alignés ?`, type: "qcm", options: [r`$m = 1$`, r`$m = 2$`, r`$m = 0$ ou $m = 2$, car ces deux valeurs annulent la partie imaginaire du quotient`, r`$m = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Nature d'un quadrilatère défini par quatre affixes`, prompt: r`On considère les points $A(1+i)$, $B(3+2i)$, $C(2+4i)$ et $D(3i)$ du plan complexe. Quelle est la nature précise du quadrilatère $ABCD$ ?`, type: "short", answer: { type: "short", accepted: ["carré", "un carré", "le quadrilatère ABCD est un carré"] }, difficulty: 6 },
    { title: r`Projeté orthogonal et ordonnée d'un point`, prompt: r`On donne $A(1+2i)$, $B(4+i)$ et $C(2+5i)$. Soit $H$ le projeté orthogonal de $A$ sur la droite $(BC)$. Quelle est l'ordonnée de $H$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-methodes-s2": [
    { title: r`Calcul direct du quotient Q`, prompt: r`Dans le plan complexe, on considère les points $A(0)$, $B(2)$ et $C(2+2i)$. On pose $Q=\frac{z_C-z_A}{z_B-z_A}$. Quelle est la valeur de $Q$ ?`, type: "qcm", options: [r`$\frac{1+i}{2}$`, r`$1+i$`, r`$1-i$`, r`$2+2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module de Q pour un triangle rectangle en A`, prompt: r`Soient $A(1+i)$, $B(3+i)$ et $C(1+4i)$ trois points du plan complexe. On pose $Q=\frac{z_C-z_A}{z_B-z_A}$. Calculer $|Q|$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Orientation d'un triangle équilatéral`, prompt: r`Soit $ABC$ un triangle tel que $Q=\frac{z_C-z_A}{z_B-z_A}=\frac{1}{2}-i\frac{\sqrt{3}}{2}$. Ce triangle est équilatéral. Préciser s'il est direct ou indirect.`, type: "short", answer: { type: "short", accepted: ["indirect", "indirecte"] }, difficulty: 1 },
    { title: r`Module de Q avec un paramètre réel`, prompt: r`Soient $A(0)$, $B(2)$ et $C(x+i)$ où $x$ est un réel. On pose $Q=\frac{z_C-z_A}{z_B-z_A}$. Exprimer $|Q|$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "sqrt(x^2+1)/2", variable: "x" }, difficulty: 1 },
    { title: r`Nature du triangle lorsque Q = -i`, prompt: r`Soient $A(2)$, $B(4+i)$ et $C(3-2i)$. On pose $Q=\frac{z_C-z_A}{z_B-z_A}$. Que peut-on affirmer sur le triangle $ABC$ ?`, type: "qcm", options: [r`$ABC$ est rectangle isocèle direct en $A$.`, r`$ABC$ est équilatéral direct.`, r`$ABC$ est rectangle isocèle indirect en $A$.`, r`$ABC$ est isocèle en $A$ mais ni rectangle ni équilatéral.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Critères de reconnaissance d'un triangle remarquable`, prompt: r`Soient $A$, $B$, $C$ trois points distincts d'affixes $z_A$, $z_B$, $z_C$, et $Q=\frac{z_C-z_A}{z_B-z_A}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$ABC$ est isocèle en $A$ si et seulement si $|Q|=1$.`, r`$ABC$ est rectangle en $A$ si et seulement si $Q$ est réel.`, r`$ABC$ est équilatéral direct si et seulement si $Q=\mathrm{e}^{i\pi/3}$.`, r`$ABC$ est équilatéral (sans orientation) si et seulement si $|Q|=1$ et $\operatorname{Re}(Q)=\frac{1}{2}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Carré de la longueur BC et critère de Pythagore`, prompt: r`Soient $A(1+i)$, $B(4+2i)$ et $C(-1+7i)$ trois points du plan complexe. Calculer $BC^2$.`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 2 },
    { title: r`Partie réelle de Q en fonction de t`, prompt: r`Soient $A(1)$, $B(3+i)$ et $C(2+it)$ où $t$ est un réel. On pose $Q=\frac{z_C-z_A}{z_B-z_A}$. Exprimer la partie réelle de $Q$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "(t+2)/5", variable: "t" }, difficulty: 2 },
    { title: r`Hauteur pour rendre le triangle ABC équilatéral`, prompt: r`Soient $A(1)$, $B(3)$ et $C(2+iy)$ où $y$ est un réel strictement positif. Pour quelle valeur de $y$ le triangle $ABC$ est-il équilatéral ?`, type: "qcm", options: [r`$y=\sqrt{3}$`, r`$y=2\sqrt{3}$`, r`$y=\frac{\sqrt{3}}{2}$`, r`$y=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Étude complète d'un triangle en repère complexe`, prompt: r`Soient $A(1)$, $B(4+i)$ et $C(2+3i)$. On pose $Q=\frac{z_C-z_A}{z_B-z_A}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$Q=\frac{3+4i}{5}$.`, r`$ABC$ est isocèle en $A$.`, r`$ABC$ est rectangle en $A$.`, r`$ABC$ est équilatéral.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Paramètre pour un angle droit en A`, prompt: r`Soient $A(0)$, $B(2+i)$ et $C(m+i)$ où $m$ est un réel. Déterminer la valeur de $m$ pour laquelle le triangle $ABC$ est rectangle en $A$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Carré du module de Q en fonction de m`, prompt: r`Soient $A(1)$, $B(3+i)$ et $C(m+2i)$ où $m$ est un réel. On pose $Q=\frac{z_C-z_A}{z_B-z_A}$. Exprimer $|Q|^2$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "(m^2-2*m+5)/5", variable: "m" }, difficulty: 3 },
    { title: r`Lieu des points C tels que ABC soit rectangle en A`, prompt: r`Dans le plan complexe muni d'un repère orthonormé, on considère les points $A(1)$ et $B(2+i)$. L'ensemble des points $C$ d'affixe $z=x+iy$ tels que le triangle $ABC$ soit rectangle en $A$ est :`, type: "qcm", options: [r`Le cercle de diamètre $AB$`, r`La médiatrice du segment $[AB]$`, r`La droite d'équation $x-y=0$, privée de $A$`, r`La droite d'équation $x+y=1$, privée de $A$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Paramètre pour un triangle rectangle isocèle direct`, prompt: r`Soient $A(1)$, $B(3+5i)$ et $C(m+2i)$ où $m$ est un réel. Déterminer la valeur de $m$ pour laquelle le triangle $ABC$ est rectangle isocèle direct en $A$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Ordonnée du troisième sommet d'un triangle équilatéral direct`, prompt: r`Soient $A(0)$ et $B(x)$ où $x$ est un réel strictement positif. Le point $C$ est tel que le triangle $ABC$ soit équilatéral direct. Exprimer l'ordonnée de $C$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*sqrt(3)/2", variable: "x" }, difficulty: 4 },
    { title: r`Valeur de Q au carré pour un triangle rectangle isocèle`, prompt: r`Soit $ABC$ un triangle rectangle isocèle en $A$ (direct ou indirect) et $Q=\frac{z_C-z_A}{z_B-z_A}$. Que vaut $Q^2$ ?`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 4 },
    { title: r`Caractérisations algébriques des triangles remarquables`, prompt: r`Soient $A$, $B$, $C$ trois points distincts d'affixes $z_A$, $z_B$, $z_C$ et $Q=\frac{z_C-z_A}{z_B-z_A}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$ABC$ est rectangle en $A$ si et seulement si $Q+\overline{Q}=0$.`, r`$ABC$ est isocèle en $A$ si et seulement si $Q\overline{Q}=1$.`, r`$ABC$ est équilatéral (sans orientation) si et seulement si $Q^2-Q+1=0$.`, r`$ABC$ est rectangle isocèle en $A$ (direct ou indirect) si et seulement si $Q^2=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Rapport BC sur AB lorsque Q au cube vaut 1`, prompt: r`Soient $A$, $B$, $C$ trois points distincts d'affixes $z_A$, $z_B$, $z_C$ tels que $C\ne B$, et $Q=\frac{z_C-z_A}{z_B-z_A}$. On suppose que $Q^3=1$. Que vaut le rapport $\frac{BC}{AB}$ ?`, type: "qcm", options: [r`$\sqrt{3}$`, r`$2$`, r`$1$`, r`$\frac{\sqrt{3}}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Distance entre deux troisièmes sommets équilatéraux`, prompt: r`Soient $A(1)$ et $B(5)$. On note $C$ le point tel que le triangle $ABC$ soit équilatéral direct et $D$ le point tel que le triangle $ABD$ soit équilatéral indirect. Calculer $CD^2$.`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 6 },
    { title: r`Paramètre pour un triangle isocèle en A non rectangle`, prompt: r`Soient $A(1)$, $B(3+i)$ et $C(m+2i)$ où $m$ est un réel. Pour quelle valeur de $m$ le triangle $ABC$ est-il isocèle en $A$ sans être rectangle en $A$ ?`, type: "qcm", options: [r`$m=0$`, r`$m=2$`, r`$m=0$ ou $m=2$`, r`$m=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-methodes-s3": [
    { title: r`Nature de la transformation $z'=z-3+4i$`, prompt: r`Soit $f$ la transformation du plan complexe définie par $f(z)=z-3+4i$. Quelle est la nature précise de $f$ ?`, type: "qcm", options: [r`la translation de vecteur d'affixe $3-4i$`, r`la rotation de centre $O$ et d'angle $\arg(-3+4i)$`, r`la translation de vecteur d'affixe $-3+4i$`, r`l'homothétie de centre $O$ et de rapport $\lvert -3+4i\rvert=5$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Rapport de la similitude $z'=(-4+3i)z+2-i$`, prompt: r`Soit $f$ la transformation définie par $f(z)=(-4+3i)z+2-i$. Quel est le rapport de la similitude directe $f$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Nature de la transformation $z'=5z+2$`, prompt: r`Soit $f$ la transformation définie par $f(z)=5z+2$. Quelle est la nature de cette transformation ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["homothétie"] }, difficulty: 1 },
    { title: r`Centre de l'homothétie $z'=mz+4$`, prompt: r`Soit $m$ un réel tel que $m\neq 0$ et $m\neq 1$. On considère la transformation $f$ définie par $f(z)=mz+4$. Exprimer l'affixe du centre de l'homothétie $f$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "4/(1-m)", variable: "m" }, difficulty: 1 },
    { title: r`Nature de la transformation $z'=iz+2-2i$`, prompt: r`Soit $f$ la transformation définie par $f(z)=iz+2-2i$. Quelle est la nature précise de $f$ ?`, type: "qcm", options: [r`la rotation de centre $A(2)$ et d'angle $\dfrac{\pi}{2}$`, r`la rotation de centre $A(2-2i)$ et d'angle $\dfrac{\pi}{2}$, car $b$ est l'affixe du centre`, r`la rotation de centre $A(2)$ et d'angle $-\dfrac{\pi}{2}$, car $i$ a pour argument $-\dfrac{\pi}{2}$`, r`la translation de vecteur d'affixe $2-2i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Distance maximale à l'origine sur le cercle $\lvert z-6-8i\rvert=4$`, prompt: r`Soit $\mathcal{E}$ l'ensemble des points $M(z)$ tels que $\lvert z-6-8i\rvert=4$. Quelle est la plus grande valeur possible de $\lvert z\rvert$ pour $M\in\mathcal{E}$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Pente de la médiatrice définie par $\lvert z-2\rvert=\lvert z-4i\rvert$`, prompt: r`Soit $\mathcal{E}$ l'ensemble des points $M(z)$ tels que $\lvert z-2\rvert=\lvert z-4i\rvert$. L'ensemble $\mathcal{E}$ est une droite. Quelle est la pente de cette droite ?`, type: "short", answer: { type: "short", accepted: ["1/2", "0,5"] }, difficulty: 2 },
    { title: r`Équation de la droite $\operatorname{Re}((3-i)z)=5$`, prompt: r`Soit $\mathcal{E}$ l'ensemble des points $M(z)$ tels que $\operatorname{Re}((3-i)z)=5$. Exprimer l'ordonnée $y$ en fonction de l'abscisse $x$ pour les points de $\mathcal{E}$.`, type: "expression", answer: { type: "expression", expected: "5-3*x", variable: "x" }, difficulty: 2 },
    { title: r`Propriétés de la similitude $z'=(1+i)z-2+2i$`, prompt: r`Soit $f$ la transformation définie par $f(z)=(1+i)z-2+2i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est une similitude directe de rapport $\sqrt{2}$.`, r`Le centre de la similitude $f$ est le point d'affixe $-2+2i$.`, r`L'image de l'origine $O$ par $f$ est le point d'affixe $-2+2i$.`, r`$f$ est la rotation de centre $O$ et d'angle $\dfrac{\pi}{4}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Ensemble défini par $\lvert (1+i)z-4\rvert=2$`, prompt: r`Soit $\mathcal{E}$ l'ensemble des points $M(z)$ tels que $\lvert (1+i)z-4\rvert=2$. Quelle affirmation est exacte ?`, type: "qcm", options: [r`le cercle de centre $A(2-2i)$ et de rayon $2$`, r`le cercle de centre $A(2+2i)$ et de rayon $\sqrt{2}$`, r`le cercle de centre $A(4)$ et de rayon $\sqrt{2}$, car $4$ est le seul terme constant`, r`le cercle de centre $A(2-2i)$ et de rayon $\sqrt{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intersection avec l'axe des abscisses de $\lvert 2z-2\rvert=\lvert 2z-4i\rvert$`, prompt: r`Soit $\mathcal{E}$ l'ensemble des points $M(z)$ tels que $\lvert 2z-2\rvert=\lvert 2z-4i\rvert$. La droite $\mathcal{E}$ coupe l'axe des abscisses au point d'abscisse $x_0$. Quelle est la valeur de $x_0$ ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 3 },
    { title: r`Ensembles de points : cercle, singleton, médiatrice et droite`, prompt: r`Quelles affirmations concernant les ensembles de points du plan complexe sont vraies ?`, type: "multi", options: [r`L'ensemble des points $M(z)$ tels que $\lvert z-2\rvert=\lvert z+2i\rvert$ est la médiatrice du segment joignant les points d'affixes $2$ et $-2i$.`, r`L'ensemble des points $M(z)$ tels que $\lvert z-3i\rvert=0$ est le singleton formé du point d'affixe $3i$.`, r`L'ensemble des points $M(z)$ tels que $\operatorname{Re}((2+i)z)=1$ est une droite.`, r`L'ensemble des points $M(z)$ tels que $\lvert z-1\rvert=\lvert z-2\rvert$ est le cercle de diamètre $[AB]$, où $A(1)$ et $B(2)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Partie réelle du centre de $z'=(1+im)z+2-i$`, prompt: r`Soit $m$ un réel non nul. On considère la transformation $f$ définie par $f(z)=(1+im)z+2-i$. Le centre $\Omega$ de la similitude $f$ a pour affixe $\omega$. Exprimer la partie réelle de $\omega$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "1/m", variable: "m" }, difficulty: 4 },
    { title: r`Image de la droite $y=x$ par $f(z)=(1+i)z-2i$`, prompt: r`Soit $f$ la transformation définie par $f(z)=(1+i)z-2i$. Quelle est l'image par $f$ de la droite $\mathcal{D}$ d'équation $y=x$ ?`, type: "qcm", options: [r`la droite d'équation $y=x-2$`, r`la droite d'équation $x=0$`, r`la droite d'équation $y=-x$`, r`la droite d'équation $y=-2$, qui passe par l'image de l'origine $A(-2i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Aire du triangle $ABC$ avec $A(2+i)$, $B(3+2i)$ et $C(1+2i)$`, prompt: r`Le plan complexe est muni d'un repère orthonormé. On considère les points $A(2+i)$, $B(3+2i)$ et $C(1+2i)$. Calculer l'aire du triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Propriétés de la similitude $z'=(1+i)z-4$`, prompt: r`Soit $f$ la transformation définie par $f(z)=(1+i)z-4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est la similitude directe de centre $\Omega(-4i)$, de rapport $\sqrt{2}$ et d'angle $\dfrac{\pi}{4}$.`, r`$f$ est la rotation de centre $\Omega(-4i)$ et d'angle $\dfrac{\pi}{4}$.`, r`L'image du cercle de centre $O$ et de rayon $2$ par $f$ est le cercle de centre $A(-4)$ et de rayon $2\sqrt{2}$.`, r`Le point d'affixe $-4i$ est l'unique point fixe de $f$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Carré de la distance $O\Omega$ pour $z'=(1+im)z+1+2i$`, prompt: r`Soit $m$ un réel non nul et $f_m$ la transformation définie par $f_m(z)=(1+im)z+1+2i$. On note $\Omega_m$ le centre de la similitude $f_m$. Exprimer $O\Omega_m^2$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "5/m^2", variable: "m" }, difficulty: 5 },
    { title: r`Centre sur le cercle unité pour $z'=(1+im)z+3-i$`, prompt: r`Soit $m$ un réel non nul. On considère la transformation $f$ définie par $f(z)=(1+im)z+3-i$, et $\Omega$ le centre de la similitude $f$, d'affixe $\omega$. Pour quelle valeur de $m$ le point $\Omega$ appartient-il au cercle de centre $O$ et de rayon $1$ ?`, type: "qcm", options: [r`$m=\sqrt{10}$ seulement, car $m$ doit être strictement positif`, r`$m=\pm 10$, car $\lvert\omega\rvert=\dfrac{10}{\lvert m\rvert}$`, r`$m=\pm\sqrt{10}$`, r`$m=\pm\sqrt{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Ensemble $\lvert f(z)\rvert=2$ pour $f(z)=(1+i)z+2-2i$`, prompt: r`Soit $f$ la transformation définie par $f(z)=(1+i)z+2-2i$. L'ensemble $\mathcal{E}$ des points $M(z)$ tels que $\lvert f(z)\rvert=2$ est un cercle. Quelle affirmation est exacte ?`, type: "qcm", options: [r`$f$ est la rotation de centre $\Omega(2+2i)$ et d'angle $\dfrac{\pi}{4}$`, r`L'ensemble $\mathcal{E}$ est le cercle de centre $A(2+2i)$ et de rayon $\sqrt{2}$`, r`L'ensemble $\mathcal{E}$ est le cercle de centre $A(2i)$ et de rayon $2$, car le second membre de l'équation est $2$`, r`L'ensemble $\mathcal{E}$ est le cercle de centre $A(2i)$ et de rayon $\sqrt{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Cercle défini par $\lvert (1+i)z-3+i\rvert=\lvert z-1\rvert$`, prompt: r`Soit $\mathcal{E}$ l'ensemble des points $M(z)$ du plan complexe tels que $\lvert (1+i)z-3+i\rvert=\lvert z-1\rvert$. L'ensemble $\mathcal{E}$ est un cercle de rayon $R$. Quelle est la valeur de $R^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p10-s4": [
    { title: r`Nature de $z'=2z+3$`, prompt: r`Quelle est la nature de la transformation d'écriture complexe $z'=2z+3$ ?`, type: "qcm", options: [r`une translation de vecteur d'affixe $3$`, r`une homothétie de rapport $2$ et de centre d'affixe $3$`, r`une homothétie de rapport $2$ et de centre d'affixe $-3$`, r`une rotation de centre d'affixe $-3$ et d'angle $0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Rapport d'une similitude`, prompt: r`Quel est le rapport de la similitude directe définie par $z'=(3-4i)z+2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Rapport de $z'=(1+i)z+2$`, prompt: r`Vrai ou faux : la transformation $z'=(1+i)z+2$ est une similitude directe de rapport $\sqrt2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Image de l'origine`, prompt: r`On considère $s(z)=(1+i)z+1-i$. Calculer la partie réelle de $s(0)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Propriétés d'une similitude directe`, prompt: r`Soit $z'=az+b$ avec $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`si $a=1$ et $b\neq0$, c'est une translation`, r`si $a=1$ et $b=0$, c'est l'identité`, r`si $a\neq1$, le centre a pour affixe $\omega=\frac{b}{1-a}$`, r`si $a\in\mathbb{R}^*$ et $a\neq1$, c'est une rotation`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nature de $z'=(1+i)z$`, prompt: r`Que représente la transformation d'écriture complexe $z'=(1+i)z$ ?`, type: "qcm", options: [r`une similitude directe de centre $O$, de rapport $\sqrt2$ et d'angle $\frac{\pi}{4}$`, r`une rotation de centre $O$ et d'angle $\frac{\pi}{4}$`, r`une homothétie de centre $O$ et de rapport $\sqrt2$`, r`une translation de vecteur d'affixe $1+i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Composition de deux translations`, prompt: r`On pose $s_1(z)=z+2-i$ et $s_2(z)=z-1+3i$. Calculer la partie imaginaire de l'affixe du vecteur de la translation $s_2\circ s_1$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Rapport d'une composée`, prompt: r`Vrai ou faux : la composée de deux similitudes directes de rapports $k_1$ et $k_2$ est une similitude directe de rapport $k_1k_2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Partie réelle du centre`, prompt: r`On considère $s(z)=(2+i)z-2i$. Calculer la partie réelle du centre de la similitude $s$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Formule de composition`, prompt: r`On note $s_1(z)=a_1z+b_1$ et $s_2(z)=a_2z+b_2$ deux similitudes directes. Quelles formules sont correctes ?`, type: "multi", options: [r`$s_2\circ s_1(z)=a_2a_1z+a_2b_1+b_2$`, r`le rapport de $s_2\circ s_1$ vaut $\lvert a_2a_1\rvert$`, r`l'angle de $s_2\circ s_1$ vérifie $\theta\equiv\arg(a_2)+\arg(a_1)\pmod{2\pi}$`, r`$s_2\circ s_1(z)=a_1a_2z+a_1b_2+b_1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Centre de $z'=(1+i)z+1-i$`, prompt: r`Quel est le centre de la similitude $s(z)=(1+i)z+1-i$ ?`, type: "qcm", options: [r`$1-i$`, r`$1+i$`, r`$-1+i$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Rapport avec une racine de $3$`, prompt: r`Quel est le rapport de la similitude directe définie par $z'=(1+i\sqrt3)z+4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Reconnaître une rotation`, prompt: r`Vrai ou faux : la transformation $z'=(3-4i)z+1$ est une rotation. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Angle d'une similitude`, prompt: r`Quelle est la mesure en degrés de l'angle de la similitude directe $z'=(1+i)z+3$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 4 },
    { title: r`Forme réduite et centre`, prompt: r`Soit $s$ la similitude directe définie par $s(z)=(2+2i)z-1-2i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`son rapport vaut $2\sqrt2$`, r`son angle vaut $\frac{\pi}{4}$`, r`son centre a pour affixe $1$`, r`c'est une rotation`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Composée de deux rotations`, prompt: r`Soit $r_1$ la rotation de centre $O$ et d'angle $\frac{\pi}{2}$, et $r_2$ la rotation de centre $A(1)$ et d'angle $\frac{\pi}{2}$. Quelle est la nature de $r_2\circ r_1$ ?`, type: "qcm", options: [r`une translation de vecteur d'affixe $1-i$`, r`une rotation d'angle $\frac{\pi}{2}$ et de centre d'affixe $1$`, r`une homothétie de rapport $-1$ et de centre $O$`, r`une rotation d'angle $\pi$ et de centre d'affixe $\frac{1-i}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Rapport par deux images`, prompt: r`Soit $s$ la similitude directe telle que $s(0)=1+i$ et $s(1)=4+5i$. Quel est le rapport de $s$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Similitude indirecte`, prompt: r`Vrai ou faux : pour $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$, l'application $z'=a\overline{z}+b$ est une similitude indirecte qui multiplie les distances par $\lvert a\rvert$ et renverse les angles orientés. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Reconnaître les similitudes directes`, prompt: r`Parmi les transformations suivantes, lesquelles sont des similitudes directes ?`, type: "multi", options: [r`$z'=(1+i)z+2-i$`, r`$z'=3z-5$`, r`$z'=i\overline{z}+1$`, r`$z'=e^{i\frac{\pi}{3}}z$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Image par une similitude centrée`, prompt: r`Soit $s$ la similitude directe de centre $\Omega(1)$, de rapport $2$ et d'angle $\frac{\pi}{2}$. Calculer la partie réelle de $s(1+i)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p10-s5": [
    { title: r`Centre du cercle $|z|=2|z-3|$`, prompt: r`L'ensemble des points $M(z)$ tels que $\lvert z\rvert=2\lvert z-3\rvert$ est un cercle. Quelle est l'abscisse de son centre ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$6$`, r`$-4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rayon du cercle $|z|=3|z-2|$`, prompt: r`Quel est le rayon du cercle d'équation $\lvert z\rvert=3\lvert z-2\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Nature de l'ensemble $|z|=2|z-1|$`, prompt: r`Vrai ou faux : l'ensemble des points $M(z)$ tels que $\lvert z\rvert=2\lvert z-1\rvert$ est un cercle. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Rayon du cercle $|z+1|=2|z-2|$`, prompt: r`Quel est le rayon du cercle d'équation $\lvert z+1\rvert=2\lvert z-2\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Propriétés du cercle d'Apollonius`, prompt: r`Soient $A(a)$ et $B(b)$ distincts, $k>0$ avec $k\neq1$, et $E$ l'ensemble des points $M(z)$ tels que $\lvert z-a\rvert=k\lvert z-b\rvert$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`le centre de $E$ a pour affixe $\omega=\frac{a-k^2b}{1-k^2}$`, r`le rayon de $E$ vaut $R=\frac{k\lvert a-b\rvert}{\lvert 1-k^2\rvert}$`, r`$E$ est un cercle`, r`si $k=1$, $E$ est encore un cercle`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Centre du cercle $|z-1|=2|z-4|$`, prompt: r`Quelle est l'affixe du centre du cercle d'équation $\lvert z-1\rvert=2\lvert z-4\rvert$ ?`, type: "qcm", options: [r`$5$`, r`$4$`, r`$\frac73$`, r`$-5$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Rapport inversé`, prompt: r`L'ensemble des points $M(z)$ tels que $\lvert z-4\rvert=2\lvert z-1\rvert$ est un cercle. Quelle est l'abscisse de son centre ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Alignement du centre`, prompt: r`Vrai ou faux : si $A(a)$ et $B(b)$ sont distincts et $k>0$, $k\neq1$, le centre du cercle d'équation $\lvert z-a\rvert=k\lvert z-b\rvert$ appartient à la droite $(AB)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Distance du centre à $B$`, prompt: r`Le cercle d'équation $\lvert z\rvert=3\lvert z-4\rvert$ a pour centre $\omega=\frac92$ et pour rayon $\frac32$. Calculer la distance entre ce centre et le point $B(4)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Points du cercle $|z-1|=2|z-4|$`, prompt: r`Soit $E$ le cercle d'équation $\lvert z-1\rvert=2\lvert z-4\rvert$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`le centre de $E$ a pour affixe $5$`, r`le rayon de $E$ vaut $2$`, r`le point d'affixe $3$ appartient à $E$`, r`le point d'affixe $1$ appartient à $E$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Rayon du cercle $|z+2|=3|z-2|$`, prompt: r`Quel est le rayon du cercle d'équation $\lvert z+2\rvert=3\lvert z-2\rvert$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$\frac32$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Rayon du cercle $|z|=3|z-8|$`, prompt: r`Quel est le rayon du cercle d'équation $\lvert z\rvert=3\lvert z-8\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Cas $k=1$`, prompt: r`Vrai ou faux : l'ensemble des points $M(z)$ tels que $\lvert z\rvert=\lvert z-1\rvert$ est un cercle. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Distance entre deux centres`, prompt: r`On considère les cercles $C_1$ d'équation $\lvert z\rvert=2\lvert z-3\rvert$ et $C_2$ d'équation $\lvert z\rvert=3\lvert z-8\rvert$. Calculer la distance entre leurs centres.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Cercle $|z+2|=3|z-2|$`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\lvert z+2\rvert=3\lvert z-2\rvert$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`le centre de $E$ a pour affixe $\frac52$`, r`le rayon de $E$ vaut $\frac32$`, r`le point d'affixe $1$ appartient à $E$`, r`le point d'affixe $2$ appartient à $E$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Centre du cercle $|2z-1|=|z+2|$`, prompt: r`Quelle est l'affixe du centre de l'ensemble des points $M(z)$ tels que $\lvert 2z-1\rvert=\lvert z+2\rvert$ ?`, type: "qcm", options: [r`$0$`, r`$-\frac43$`, r`$\frac52$`, r`$\frac43$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Retrouver le point $B$`, prompt: r`Déterminer le réel $b\neq0$ tel que l'ensemble des points $M(z)$ vérifiant $\lvert z\rvert=3\lvert z-b\rvert$ soit le cercle de centre d'affixe $9$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Points exclus du cercle`, prompt: r`Vrai ou faux : pour $a\neq b$ et $k>0$, $k\neq1$, l'ensemble des points $M(z)$ tels que $\lvert z-a\rvert=k\lvert z-b\rvert$ contient les points $A(a)$ et $B(b)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Cercle $|z-3|=\frac12|z+1|$`, prompt: r`Soit $E$ l'ensemble des points $M(z)$ tels que $\lvert z-3\rvert=\frac12\lvert z+1\rvert$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`le centre de $E$ a pour affixe $\frac{13}{3}$`, r`le rayon de $E$ vaut $\frac83$`, r`$E$ est un cercle`, r`le point d'affixe $3$ appartient à $E$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Puissance de l'origine`, prompt: r`Soit $C$ le cercle d'équation $\lvert z\rvert=2\lvert z-3\rvert$. Déterminer le carré de la longueur de la tangente menée du point $O$ à ce cercle.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p10-s7": [
    { title: r`Critère d'alignement`, prompt: r`Soient $A(a)$, $B(b)$ et $C(c)$ trois points distincts. À quelle condition sont-ils alignés ?`, type: "qcm", options: [r`$\dfrac{c-a}{b-a}\in i\mathbb{R}^*$`, r`$\dfrac{c-a}{b-a}=-1$`, r`$\dfrac{c-a}{b-a}\in\mathbb{R}$`, r`$\dfrac{c-a}{b-a}=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Quotient réel pour trois points`, prompt: r`On considère les points $A(1)$, $B(0)$ et $C(-3)$. Calculer le quotient $\dfrac{c-a}{b-a}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Critère d'orthogonalité`, prompt: r`Vrai ou faux : si $\dfrac{c-a}{b-a}\in i\mathbb{R}^*$, alors les droites $(AB)$ et $(AC)$ sont perpendiculaires. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie imaginaire d'un quotient`, prompt: r`On considère $a=0$, $b=1+i$ et $c=3+5i$. Calculer la partie imaginaire du quotient $\dfrac{c-a}{b-a}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Caractérisations du triangle équilatéral`, prompt: r`Soient $A(a)$, $B(b)$, $C(c)$ distincts et $r=\dfrac{c-a}{b-a}$. Quelles conditions sont équivalentes au fait que $ABC$ est équilatéral ?`, type: "multi", options: [r`$r=e^{i\frac{\pi}{3}}$ ou $r=e^{-i\frac{\pi}{3}}$`, r`$a^2+b^2+c^2=ab+bc+ca$`, r`$\lvert c-a\rvert=\lvert b-a\rvert=\lvert c-b\rvert$`, r`$r=i$ ou $r=-i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Triangle rectangle isocèle en $A$`, prompt: r`Soient $A(a)$, $B(b)$, $C(c)$ distincts. Le triangle $ABC$ est rectangle isocèle en $A$ si et seulement si :`, type: "qcm", options: [r`$\dfrac{c-a}{b-a}=\pm i$`, r`$\dfrac{c-a}{b-a}=e^{\pm i\frac{\pi}{3}}$`, r`$\dfrac{c-a}{b-a}\in i\mathbb{R}^*$`, r`$\lvert c-a\rvert=\lvert b-a\rvert$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Aire d'un triangle rectangle isocèle`, prompt: r`On considère les points $A(0)$, $B(2+i)$ et $C(-1+2i)$. Calculer l'aire du triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 2 },
    { title: r`Critère de cocyclicité ou d'alignement`, prompt: r`Vrai ou faux : quatre points distincts $A(a)$, $B(b)$, $C(c)$, $D(d)$ sont cocycliques ou alignés si et seulement si $\dfrac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Rayon au carré d'un cercle d'Apollonius`, prompt: r`L'ensemble des points $M(z)$ tels que $\lvert z-i\rvert=\sqrt2\,\lvert z-1\rvert$ est un cercle. Calculer le carré de son rayon.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Quadruples cocycliques ou alignés`, prompt: r`Dans chacun des cas suivants, les quatre nombres sont les affixes de points distincts. Quels quadruples donnent des points cocycliques ou alignés ?`, type: "multi", options: [r`$1$, $i$, $-1$, $-i$`, r`$0$, $1$, $2$, $3$`, r`$1$, $1+i$, $1+2i$, $1+3i$`, r`$0$, $1$, $2$, $4i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Triangle équilatéral direct`, prompt: r`Soient $A(a)$, $B(b)$, $C(c)$ distincts. Le triangle $ABC$ est équilatéral direct, c'est-à-dire équilatéral avec $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\frac{\pi}{3}\pmod{2\pi}$, si et seulement si :`, type: "qcm", options: [r`$\dfrac{c-a}{b-a}=e^{-i\frac{\pi}{3}}$`, r`$\dfrac{b-a}{c-a}=e^{i\frac{\pi}{3}}$`, r`$\dfrac{c-b}{a-b}=e^{i\frac{\pi}{3}}$`, r`$\dfrac{c-b}{a-b}=e^{-i\frac{\pi}{3}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Paramètre pour quatre points cocycliques`, prompt: r`Les points $A(0)$, $B(1)$, $C(i)$ et $D(1+iy)$, où $y$ est un réel non nul, sont cocycliques. Déterminer $y$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Cercle de diamètre et quotient imaginaire`, prompt: r`Vrai ou faux : l'ensemble des points $M(z)$ tels que $\dfrac{z-1}{z+1}\in i\mathbb{R}^*$ est le cercle de diamètre $[AB]$, privé de $A(1)$ et de $B(-1)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Paramètre pour un triangle rectangle`, prompt: r`On considère $A(1)$, $B(2+i)$ et $C(3+ti)$, où $t\in\mathbb{R}$. Déterminer $t$ pour que le triangle $ABC$ soit rectangle en $B$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Critères géométriques variés`, prompt: r`Soient $A(a)$, $B(b)$, $C(c)$, $D(d)$ quatre points distincts. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\dfrac{c-a}{b-a}\in i\mathbb{R}^*$, alors $ABC$ est rectangle en $A$.`, r`Si $\dfrac{c-a}{b-a}=e^{i\frac{\pi}{3}}$, alors $ABC$ est équilatéral.`, r`Si $\dfrac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}$, alors $A$, $B$, $C$, $D$ sont cocycliques ou alignés.`, r`Si $\lvert c-a\rvert=\lvert b-a\rvert$, alors $ABC$ est rectangle isocèle en $A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nature d'un quadrilatère`, prompt: r`On considère les points $A(1+i)$, $B(3+2i)$, $C(5+i)$ et $D(3)$. Quelle est la nature du quadrilatère $ABCD$ ?`, type: "qcm", options: [r`un carré`, r`un losange non carré`, r`un rectangle non carré`, r`un quadrilatère non parallélogramme`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Construction d'un triangle équilatéral direct`, prompt: r`On considère $A(1)$ et $B(3+2i)$. Le point $C(c)$ est tel que le triangle $ABC$ soit équilatéral direct, c'est-à-dire que $c-1=(2+2i)e^{i\frac{\pi}{3}}$. Calculer $\operatorname{Re}(c)+\operatorname{Im}(c)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Réciproque du critère de cocyclicité`, prompt: r`Vrai ou faux : si $A(a)$, $B(b)$, $C(c)$, $D(d)$ sont quatre points distincts tels que $\dfrac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}$, alors $A$, $B$, $C$, $D$ sont cocycliques ou alignés. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Configurations et critères`, prompt: r`On considère les configurations suivantes. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$A(1)$, $B(2+i)$, $C(3+2i)$ sont alignés.`, r`$A(0)$, $B(2)$, $C(1+i\sqrt3)$ forment un triangle équilatéral.`, r`$A(0)$, $B(2)$, $C(1+i)$ forment un triangle rectangle isocèle en $C$.`, r`$A(0)$, $B(1)$, $C(2)$, $D(3+i)$ sont cocycliques ou alignés.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Quatre points cocycliques et un paramètre`, prompt: r`Les points $A(0)$, $B(1)$, $C(i)$ et $D(t(1+2i))$, avec $t>0$, sont cocycliques. Déterminer $t$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p11-s5": [
    { title: r`Longueur $AB$`, prompt: r`Soit $A(a)$ et $B(b)$ deux points du plan complexe. Quelle expression donne la longueur $AB$ ?`, type: "qcm", options: [r`$\lvert a+b\rvert$`, r`$\lvert b-a\rvert$`, r`$\lvert b-a\rvert^2$`, r`$(b-a)^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Distance entre $A(1+2i)$ et $B(4+6i)$`, prompt: r`Calculer la distance $AB$ pour $A(1+2i)$ et $B(4+6i)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Affixe du milieu`, prompt: r`Vrai ou faux : le milieu du segment $[AB]$ a pour affixe $\dfrac{a+b}{2}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Caractérisation de l'alignement`, prompt: r`Pour $A(a)$, $B(b)$, $C(c)$ distincts, à quel ensemble appartient $\dfrac{c-a}{b-a}$ lorsque $A$, $B$ et $C$ sont alignés ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$i\mathbb{R}^*$`, r`Le cercle unité`, r`$\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie réelle du milieu de $[AB]$`, prompt: r`Pour $A(1+i)$ et $B(3+5i)$, calculer la partie réelle de l'affixe du milieu de $[AB]$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Angle $(\overrightarrow{AB},\overrightarrow{AC})$`, prompt: r`On donne $A(0)$, $B(1)$ et $C(1+i)$. À quoi est congru l'angle $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{6}$`, r`$\dfrac{\pi}{4}$`, r`$\dfrac{\pi}{3}$`, r`$\dfrac{\pi}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rapport de longueurs`, prompt: r`On donne $A(0)$, $B(1)$ et $C(2i)$. Calculer le rapport $\dfrac{AC}{AB}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dictionnaire de la géométrie complexe`, prompt: r`Pour $A(a)$, $B(b)$, $C(c)$ distincts, quelles affirmations sont vraies ?`, type: "multi", options: [r`$A,B,C$ alignés $\iff \dfrac{c-a}{b-a}\in\mathbb{R}$`, r`$(AB)\perp(AC)\iff \dfrac{c-a}{b-a}\in i\mathbb{R}^*$`, r`$\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\equiv\arg\dfrac{c-a}{b-a}\pmod{2\pi}$`, r`$A,B,C$ alignés $\iff \dfrac{c-a}{b-a}\in i\mathbb{R}^*$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un rapport`, prompt: r`On donne $A(1)$, $B(2+i)$ et $C(3+2i)$. Calculer la partie imaginaire du rapport $\dfrac{c-a}{b-a}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Triangle rectangle isocèle en $A$`, prompt: r`Pour $A$, $B$, $C$ distincts, à quoi est égal $\dfrac{c-a}{b-a}$ lorsque $ABC$ est rectangle isocèle en $A$ ?`, type: "qcm", options: [r`$\pm i$`, r`$\pm1$`, r`$e^{\pm i\pi/3}$`, r`$e^{\pm i\pi/4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Triangle équilatéral direct`, prompt: r`Pour $A$, $B$, $C$ distincts, à quoi est égal $\dfrac{c-a}{b-a}$ lorsque $ABC$ est équilatéral direct ?`, type: "qcm", options: [r`$e^{i\pi/6}$`, r`$e^{i\pi/2}$`, r`$e^{i\pi/3}$`, r`$e^{2i\pi/3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Caractérisations géométriques`, prompt: r`Pour $A(a)$, $B(b)$, $C(c)$ distincts, quelles affirmations sont vraies ?`, type: "multi", options: [r`$ABC$ équilatéral $\iff \dfrac{c-a}{b-a}=e^{\pm i\pi/3}$`, r`$ABC$ équilatéral $\iff a^2+b^2+c^2=ab+bc+ca$`, r`$ABC$ rectangle isocèle en $A$ $\iff \dfrac{c-a}{b-a}=\pm i$`, r`$A,B,C$ alignés $\iff \dfrac{c-a}{b-a}\in i\mathbb{R}^*$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Carré direct de côté $AB$`, prompt: r`On donne $A(0)$ et $B(1)$. Pour le carré direct $ABCD$, calculer la partie imaginaire de l'affixe $d$ de $D$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Partie réelle du troisième sommet équilatéral`, prompt: r`On donne $A(0)$ et $B(1)$. Pour le triangle équilatéral direct $ABC$, calculer la partie réelle de l'affixe $c$ de $C$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Cocyclicité ou alignement`, prompt: r`Pour $A$, $B$, $C$, $D$ distincts, à quel ensemble appartient le rapport $\dfrac{(c-a)(d-b)}{(c-b)(d-a)}$ lorsque les quatre points sont cocycliques ou alignés ?`, type: "qcm", options: [r`$i\mathbb{R}^*$`, r`$i\mathbb{R}$`, r`$\{-1,1\}$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Triangle rectangle isocèle, forme non orientée`, prompt: r`Pour $A$, $B$, $C$ distincts, $ABC$ est rectangle isocèle en $A$ si et seulement si $\dfrac{c-a}{b-a}$ appartient à quel ensemble ?`, type: "qcm", options: [r`$\{-i,i\}$`, r`$\{-1,1\}$`, r`$\{e^{i\pi/3},e^{-i\pi/3}\}$`, r`$\{0\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Sommet d'un triangle rectangle isocèle`, prompt: r`On donne $A(0)$ et $B(2)$. Le triangle $ABC$ est rectangle isocèle en $A$ avec $\dfrac{c-a}{b-a}=i$. Calculer la partie imaginaire de $c$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Dictionnaire géométrique et carré`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A,B,C,D$ distincts cocycliques ou alignés $\iff \dfrac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}$`, r`Carré $ABCD$ direct : $d=a+i(b-a)$`, r`Carré $ABCD$ direct : $c=b+i(b-a)$`, r`$(AB)\perp(CD)\iff \dfrac{d-c}{b-a}\in\mathbb{R}^*$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Rapport de quatre points`, prompt: r`Pour $a=0$, $b=1$, $c=1+i$ et $d=i$, calculer le rapport $\dfrac{(c-a)(d-b)}{(c-b)(d-a)}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Repérer une affirmation fausse`, prompt: r`Parmi les affirmations suivantes de géométrie complexe, laquelle est fausse ?`, type: "qcm", options: [r`$AB=\lvert b-a\rvert$`, r`$ABC$ équilatéral $\iff a^2+b^2+c^2=ab+bc+ca$`, r`$A,B,C$ alignés $\iff \dfrac{c-a}{b-a}\in\mathbb{R}$`, r`$(AB)\perp(CD)\iff \dfrac{d-c}{b-a}\in\mathbb{R}^*$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p11-s6": [
    { title: r`Translation de vecteur $t$`, prompt: r`Une translation de vecteur $t$ associe à tout point d'affixe $z$ le point d'affixe $z'$. Quelle est l'expression de $z'$ ?`, type: "qcm", options: [r`$z-t$`, r`$z+t$`, r`$t-z$`, r`$tz$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Image de $1+i$ par une translation`, prompt: r`Soit $t=2+3i$. On applique la translation de vecteur $t$ au point d'affixe $z=1+i$. Calculer la partie réelle de $z'=z+t$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Expression d'une rotation`, prompt: r`Vrai ou faux : la rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ est définie par $z'-\omega=e^{i\alpha}(z-\omega)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Rotation d'angle $\pi$`, prompt: r`Une rotation de centre $O$ et d'angle $\pi$ transforme $z$ en $z'$. Quelle est l'expression de $z'$ ?`, type: "qcm", options: [r`$z$`, r`$-z$`, r`$iz$`, r`$-iz$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Homothétie de rapport $2$`, prompt: r`On applique à $z=3-i$ l'homothétie de centre $O$ et de rapport $2$, définie par $z'=2z$. Calculer la partie imaginaire de $z'$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Rotation de centre $2$ et d'angle $\pi/2$`, prompt: r`On applique à $z=2+i$ la rotation de centre $\Omega(2)$ et d'angle $\dfrac{\pi}{2}$ définie par $z'-2=e^{i\pi/2}(z-2)$. Que vaut $z'$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$1+2i$`, r`$2+i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Similitude directe $z'=(1+i)z+2$`, prompt: r`On considère la transformation $z'=(1+i)z+2$. Pour $z=1+i$, calculer la partie réelle de $z'$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Similitudes directes`, prompt: r`Pour une similitude directe d'écriture $z'=az+b$ avec $a\ne0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Son rapport vaut $\lvert a\rvert$.`, r`Son angle vaut $\arg(a)$.`, r`Si $a=1$, c'est une translation de vecteur d'affixe $b$.`, r`Si $a=1$, son centre est $\dfrac{b}{1-a}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Homothétie de centre $1+i$`, prompt: r`On applique à $z=2+i$ l'homothétie de centre $\Omega(1+i)$ et de rapport $3$, définie par $z'-(1+i)=3(z-(1+i))$. Calculer la partie réelle de $z'$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Expression d'une homothétie`, prompt: r`Quelle égalité caractérise l'homothétie de centre $\Omega(\omega)$ et de rapport $k\in\mathbb{R}^*$ ?`, type: "qcm", options: [r`$z'=kz$`, r`$z'-\omega=e^{ik}(z-\omega)$`, r`$z'-\omega=k(z-\omega)$`, r`$z'=k(z+\omega)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Centre d'une similitude directe`, prompt: r`Pour une similitude directe $z'=az+b$ avec $a\ne0$ et $a\ne1$, quelle est l'affixe de son centre $\omega$ ?`, type: "qcm", options: [r`$\dfrac{b}{a-1}$`, r`$1-a$`, r`$\dfrac{b}{a}$`, r`$\dfrac{b}{1-a}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés des transformations`, prompt: r`Pour les transformations d'écriture $z'=az+b$ ou $z'=a\overline{z}+b$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Une translation est une similitude directe de rapport $1$ et d'angle $0$.`, r`Une homothétie de rapport $k\in\mathbb{R}^*$ a pour rapport $\lvert k\rvert$.`, r`$z'=a\overline{z}+b$ avec $a\ne0$ est une similitude indirecte.`, r`Une similitude indirecte conserve les angles orientés.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Similitude indirecte $z'=2\overline{z}+1-i$`, prompt: r`On considère la transformation $z'=2\overline{z}+1-i$. Pour $z=3+i$, calculer la partie réelle de $z'$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Rotation de centre $1+i$ et d'angle $\pi/2$`, prompt: r`On applique à $z=3+i$ la rotation de centre $\Omega(1+i)$ et d'angle $\dfrac{\pi}{2}$, définie par $z'-(1+i)=i(z-(1+i))$. Calculer la partie imaginaire de $z'$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Rapport d'une similitude indirecte`, prompt: r`Pour une similitude indirecte d'écriture $z'=a\overline{z}+b$ avec $a\ne0$, quel est son rapport ?`, type: "qcm", options: [r`$\lvert a\rvert^2$`, r`$\lvert a\rvert$`, r`$\arg(a)$`, r`$a$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Traduction comme similitude directe`, prompt: r`Dans l'écriture $z'=az+b$ d'une similitude directe, quelles valeurs de $a$ et $b$ correspondent à une translation de vecteur d'affixe $t$ ?`, type: "qcm", options: [r`$a=1$ et $b=t$`, r`$a=t$ et $b=1$`, r`$a=-1$ et $b=t$`, r`$a=i$ et $b=t$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Centre de $z'=2z-3$`, prompt: r`La similitude directe $z'=2z-3$ a pour centre $\omega=\dfrac{b}{1-a}$. Calculer $\omega$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Similitudes directes et indirectes`, prompt: r`Parmi les affirmations suivantes sur $z'=az+b$ et $z'=a\overline{z}+b$, lesquelles sont vraies ?`, type: "multi", options: [r`Similitude directe $z'=az+b$, $a\ne0$ : le rapport vaut $\lvert a\rvert$.`, r`Si $a=1$, $z'=z+b$ est une translation de vecteur d'affixe $b$.`, r`Si $a\ne1$, le centre de $z'=az+b$ est $\omega=\dfrac{b}{1-a}$.`, r`La similitude indirecte $z'=a\overline{z}+b$ a pour rapport $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Rapport de $z'=3iz+1-i$`, prompt: r`Quel est le rapport de la similitude directe $z'=3iz+1-i$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Repérer une transformation mal écrite`, prompt: r`Parmi les formules de transformations $z'=az+b$ ou $z'=a\overline{z}+b$ suivantes, laquelle est fausse ?`, type: "qcm", options: [r`Translation de vecteur $t$ : $z'=z+t$.`, r`Rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ : $z'-\omega=e^{i\alpha}(z-\omega)$.`, r`Similitude indirecte : $z'=a\overline{z}+b$ avec $a\ne0$, angles renversés.`, r`Homothétie de centre $\Omega(\omega)$ et de rapport $k$ : $z'-\omega=k(z+\omega)$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p11-s7": [
    { title: r`Cercle $|z-(1+i)|=2$`, prompt: r`Quel est l'ensemble des points d'affixe $z$ vérifiant $\lvert z-(1+i)\rvert=2$ ?`, type: "qcm", options: [r`Le cercle de centre $-1-i$ et de rayon $2$`, r`Le cercle de centre $1+i$ et de rayon $4$`, r`Le cercle de centre $1+i$ et de rayon $2$`, r`Le cercle de centre $2$ et de rayon $1+i$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Centre du cercle $|z-(3-2i)|=4$`, prompt: r`Le cercle d'équation $\lvert z-(3-2i)\rvert=4$ a pour centre le point d'affixe $3-2i$. Calculer la partie réelle de ce centre.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Ensemble $|z-a|=|z-b|$`, prompt: r`Vrai ou faux : pour $a\ne b$, l'ensemble des points d'affixe $z$ tels que $\lvert z-a\rvert=\lvert z-b\rvert$ est la médiatrice du segment $[AB]$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Ensemble $\operatorname{Re}(z)=2$`, prompt: r`Quel est l'ensemble des points d'affixe $z$ tels que $\operatorname{Re}(z)=2$ ?`, type: "qcm", options: [r`La droite horizontale d'ordonnée $2$`, r`La droite verticale d'abscisse $2$`, r`Le cercle de centre $2$ et de rayon $2$`, r`La demi-droite d'origine $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ensemble $\operatorname{Im}(z)=-3$`, prompt: r`L'ensemble des points d'affixe $z$ tels que $\operatorname{Im}(z)=-3$ est une droite horizontale. Donner son ordonnée.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Ensemble $\arg(z-1)\equiv\pi/3$`, prompt: r`Quel est l'ensemble des points d'affixe $z$ tels que $\arg(z-1)\equiv\dfrac{\pi}{3}\pmod{2\pi}$ ?`, type: "qcm", options: [r`Le cercle de centre $1$ et de rayon $\dfrac{\pi}{3}$`, r`La droite passant par $1$ et de direction $\dfrac{\pi}{3}$, privée de $1$`, r`La demi-droite d'origine $1$, de direction $\dfrac{\pi}{3}$, privée de $1$`, r`La demi-droite d'origine $1$, de direction $\dfrac{\pi}{3}$, contenant $1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Centre du cercle d'Apollonius $\lvert z\rvert=2\lvert z-3\rvert$`, prompt: r`L'ensemble $\lvert z\rvert=2\lvert z-3\rvert$ est un cercle de centre $\dfrac{a-k^2b}{1-k^2}$ avec $a=0$, $b=3$ et $k=2$. Calculer la partie réelle de ce centre.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Reconnaître les ensembles de points`, prompt: r`Pour $a\ne b$, $r>0$ et $\alpha\in\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\lvert z-a\rvert=r$ est le cercle de centre $A(a)$ et de rayon $r$.`, r`$\lvert z-a\rvert=\lvert z-b\rvert$ est la médiatrice de $[AB]$.`, r`$\arg(z-a)\equiv\alpha\pmod{2\pi}$ est la demi-droite d'origine $A$, de direction $\alpha$, privée de $A$.`, r`$\arg(z-a)\equiv\alpha\pmod{2\pi}$ est la droite passant par $A$ et de direction $\alpha$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Rayon du cercle d'Apollonius $\lvert z-1\rvert=3\lvert z-5\rvert$`, prompt: r`L'ensemble $\lvert z-1\rvert=3\lvert z-5\rvert$ est un cercle de rayon $\dfrac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}$ avec $a=1$, $b=5$ et $k=3$. Calculer ce rayon.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Ensemble $\operatorname{Re}\left(\dfrac{z-b}{z-a}\right)=0$`, prompt: r`Pour $a\ne b$, quel est l'ensemble des points d'affixe $z$ tels que $z\ne a$, $z\ne b$ et $\operatorname{Re}\left(\dfrac{z-b}{z-a}\right)=0$ ?`, type: "qcm", options: [r`Le cercle de diamètre $[AB]$, privé de $A$ et $B$`, r`La médiatrice de $[AB]$`, r`La droite $(AB)$ privée de $A$ et $B$`, r`Le cercle de centre $A$ passant par $B$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Centre d'un cercle d'Apollonius`, prompt: r`Pour $a\ne b$, $k>0$ et $k\ne1$, quel est le centre du cercle d'équation $\lvert z-a\rvert=k\lvert z-b\rvert$ ?`, type: "qcm", options: [r`$\dfrac{a-kb}{1-k}$`, r`$\dfrac{a-k^2b}{1-k^2}$`, r`$\dfrac{k^2b-a}{1-k^2}$`, r`$\dfrac{a+b}{1-k^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Droites, demi-droites et cercles`, prompt: r`Parmi les affirmations suivantes sur les ensembles de points, lesquelles sont vraies ?`, type: "multi", options: [r`$\operatorname{Re}(z)=c$ est une droite verticale.`, r`$\operatorname{Im}(z)=c$ est une droite horizontale.`, r`$\arg(z-a)\equiv\alpha\pmod{\pi}$ est une droite passant par $A$, privée de $A$.`, r`$\lvert z-a\rvert=r$ est un disque de centre $A$ et de rayon $r$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Point d'une demi-droite`, prompt: r`Un point d'affixe $z$ vérifie $\arg(z-1)\equiv\dfrac{\pi}{4}\pmod{2\pi}$ et $\operatorname{Im}(z)=3$. Calculer $\operatorname{Re}(z)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Rayon du cercle $\operatorname{Re}\left(\dfrac{z-4}{z}\right)=0$`, prompt: r`L'ensemble des points $z$ tels que $z\ne0$, $z\ne4$ et $\operatorname{Re}\left(\dfrac{z-4}{z}\right)=0$ est un cercle de diamètre $[O(0),B(4)]$. Calculer son rayon.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Somme géométrique d'exponentielles`, prompt: r`Pour $\theta\notin2\pi\mathbb{Z}$, à quoi est égale la somme $S=1+e^{i\theta}+\cdots+e^{in\theta}$ ?`, type: "qcm", options: [r`$\dfrac{\sin((n+1)\theta/2)}{\sin(\theta/2)}$`, r`$e^{i(n+1)\theta/2}\dfrac{\sin(n\theta/2)}{\sin(\theta/2)}$`, r`$e^{in\theta/2}\dfrac{\sin((n+1)\theta/2)}{\sin(\theta/2)}$`, r`$e^{in\theta/2}\dfrac{\sin(n\theta/2)}{\sin(\theta/2)}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Ensemble $\arg(z-a)\equiv\alpha\pmod{\pi}$`, prompt: r`Pour $\alpha\in\mathbb{R}$, quel est l'ensemble des points d'affixe $z$ tels que $\arg(z-a)\equiv\alpha\pmod{\pi}$ ?`, type: "qcm", options: [r`La demi-droite d'origine $A$, de direction $\alpha$, privée de $A$`, r`Le cercle de centre $A$ et de rayon $\alpha$`, r`La droite passant par $A$ et de direction $\alpha$, contenant $A$`, r`La droite passant par $A$ et de direction $\alpha$, privée de $A$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Centre du cercle $\lvert z-2\rvert=2\lvert z-8\rvert$`, prompt: r`L'ensemble $\lvert z-2\rvert=2\lvert z-8\rvert$ est un cercle de centre $\dfrac{a-k^2b}{1-k^2}$ avec $a=2$, $b=8$ et $k=2$. Calculer la partie réelle de ce centre.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Cercles d'Apollonius et somme géométrique`, prompt: r`Parmi les formules suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $k>0$, $k\ne1$, $\lvert z-a\rvert=k\lvert z-b\rvert$ est un cercle de centre $\dfrac{a-k^2b}{1-k^2}$.`, r`Son rayon vaut $\dfrac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}$.`, r`Pour $\theta\notin2\pi\mathbb{Z}$, $1+e^{i\theta}+\cdots+e^{in\theta}=e^{in\theta/2}\dfrac{\sin((n+1)\theta/2)}{\sin(\theta/2)}$.`, r`$\lvert z-a\rvert=\lvert z-b\rvert$ est un cercle de diamètre $[AB]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Somme de trois exponentielles`, prompt: r`Calculer la somme $1+e^{2i\pi/3}+e^{4i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Repérer une affirmation fausse sur les ensembles`, prompt: r`Parmi les affirmations suivantes sur les ensembles de points d'équation $\lvert z-a\rvert=r$ ou $\arg(z-a)\equiv\alpha$, laquelle est fausse ?`, type: "qcm", options: [r`$\lvert z-a\rvert=r$ est un cercle de centre $A$ et de rayon $r$.`, r`$\lvert z-a\rvert=\lvert z-b\rvert$ est la médiatrice de $[AB]$.`, r`$\arg(z-a)\equiv\alpha\pmod{2\pi}$ est une demi-droite d'origine $A$, privée de $A$.`, r`$\operatorname{Re}\left(\dfrac{z-b}{z-a}\right)=0$ est la médiatrice de $[AB]$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "exp-complexes-geometrie-p0-s0": [
    r`**Étape 1 — Traduire l'addition en coordonnées.**
Soit $M$ le point d'affixe $z=x+iy$ et $t=u+iv$ un complexe fixé. Le point $M'$ d'affixe $z+t$ a pour coordonnées $(x+u\,;\,y+v)$. Le vecteur $\overrightarrow{MM'}$ a donc pour coordonnées $(u\,;\,v)$, c'est-à-dire pour affixe $t$, indépendamment de $M$.

**Étape 2 — Reconnaître la transformation.**
Une transformation qui envoie tout point $M$ sur le point $M'$ tel que $\overrightarrow{MM'}$ soit un vecteur constant $t$ est la translation de vecteur d'affixe $t$.

**Étape 3 — Éliminer les autres propositions.**
Une rotation d'angle $\arg(t)$ ou une homothétie de rapport $|t|$ ne s'obtiennent pas par addition mais par multiplication par un complexe bien choisi, et la symétrie centrale de centre l'origine est $z\mapsto -z$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Une translation. ».`,
    r`**Étape 1 — Rappeler la formule de la distance.**
Dans le plan complexe, la distance entre les points $A$ d'affixe $a$ et $B$ d'affixe $b$ est le module de l'affixe du vecteur $\overrightarrow{AB}$, c'est-à-dire $AB=|b-a|$.

**Étape 2 — Calculer la différence des affixes.**
Ici $a=1+2i$ et $b=4+6i$, donc $b-a=(4+6i)-(1+2i)=(4-1)+i(6-2)=3+4i$.

**Étape 3 — Calculer le module.**
Pour $w=u+iv$, on a $|w|=\sqrt{u^2+v^2}$. On obtient donc $AB=|3+4i|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 4 — Vérifier avec les coordonnées.**
Les points sont $A(1\,;\,2)$ et $B(4\,;\,6)$, donc $AB=\sqrt{(4-1)^2+(6-2)^2}=\sqrt{9+16}=5$. Le calcul est cohérent.

> **Conclusion.** La distance demandée est $AB=|b-a|=\boxed{5}$.`,
    r`**Étape 1 — Interpréter la multiplication par $i$.**
Pour tout complexe $z$, le produit $iz$ a pour module $|iz|=|i|\,|z|=|z|$ et pour argument $\arg(iz)\equiv\arg(i)+\arg(z)\equiv\dfrac{\pi}{2}+\arg(z)\pmod{2\pi}$. Le point d'affixe $iz$ est donc obtenu à partir du point d'affixe $z$ en conservant la distance à l'origine et en ajoutant $\dfrac{\pi}{2}$ à l'angle.

**Étape 2 — Reconnaître la transformation.**
C'est exactement la rotation de centre l'origine et d'angle $\dfrac{\pi}{2}$, c'est-à-dire un quart de tour dans le sens direct. On vérifie que $1$ a pour image $i$, et que $i$ a pour image $i^2=-1$.

**Étape 3 — Conclure.**
La transformation $z\mapsto iz$ est bien la rotation d'angle $\dfrac{\pi}{2}$ autour de l'origine.

> **Conclusion.** La réponse est « oui » : $z\mapsto iz$ est la rotation de centre l'origine et d'angle $\dfrac{\pi}{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Ajouter un complexe $t$ à l'affixe $z$ translate le point de vecteur d'affixe $t$ : A est vraie. Multiplier par un réel $\lambda>0$ conserve la direction et multiplie la distance à l'origine par $\lambda$ : c'est l'homothétie de rapport $\lambda$ centrée à l'origine, donc B est vraie.

**Étape 2 — Réfuter C.**
Multiplier par $i$ n'est pas une homothétie : le rapport d'une homothétie est un réel, et $i$ n'est pas réel. Multiplier par $i$ est une rotation d'angle $\dfrac{\pi}{2}$. C est fausse.

**Étape 3 — Vérifier D.**
Le module $|z|$ est la distance entre l'origine $O$ et le point $M$ d'affixe $z$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Ajouter un complexe $t$ correspond à une translation. », la proposition B : « Multiplier par un réel strictement positif $\lambda$ correspond à une homothétie de rapport $\lambda$ centrée à l'origine. » et la proposition D : « Le module $|z|$ représente la distance entre l'origine et le point d'affixe $z$. ».`,
    r`**Étape 1 — Traduire la translation en complexes.**
Si $M$ a pour affixe $z$ et si $M'$ est l'image de $M$ par la translation de vecteur d'affixe $t$, alors $\overrightarrow{MM'}$ a pour affixe $t$. Or l'affixe de $\overrightarrow{MM'}$ est $z_{M'}-z_M$.

**Étape 2 — Résoudre.**
On a donc $z_{M'}-z=t$, soit $z_{M'}=z+t$.

**Étape 3 — Éliminer les autres propositions.**
La multiplication $zt$ correspond à une rotation composée avec une homothétie, $-z+t$ est la composée d'une symétrie centrale et d'une translation, et $t-z$ renverse le sens. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $z+t$ ».`,
    r`**Étape 1 — Traduire l'égalité en distances.**
Le module $|z-a|$ est la distance $MA$ et le module $|z-b|$ est la distance $MB$. L'égalité $|z-a|=|z-b|$ signifie donc que le point $M$ est équidistant des points $A$ et $B$.

**Étape 2 — Reconnaître l'ensemble des points équidistants.**
Dans le plan, l'ensemble des points équidistants de deux points distincts $A$ et $B$ est la médiatrice du segment $[AB]$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
Le cercle de diamètre $[AB]$ est caractérisé par un angle droit, la droite $(AB)$ par une égalité d'arguments, et le milieu de $[AB]$ est un point unique. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « La médiatrice du segment $[AB]$. ».`,
    r`**Étape 1 — Calculer $b-a$.**
On a $b-a=(1+i)-(3-2i)=1+i-3+2i=-2+3i$.

**Étape 2 — Calculer le carré du module.**
Pour $w=u+iv$, on a $|w|^2=u^2+v^2$. Donc $|b-a|^2=(-2)^2+3^2=4+9=13$.

**Étape 3 — Vérifier.**
Le module vaut $|b-a|=\sqrt{13}$, donc la distance $AB$ vaut $\sqrt{13}$ et son carré vaut bien $13$. On peut aussi vérifier directement avec les coordonnées : $A(3\,;\,-2)$ et $B(1\,;\,1)$, donc $AB^2=(1-3)^2+(1-(-2))^2=4+9=13$.

> **Conclusion.** La valeur demandée est $|b-a|^2=\boxed{13}$.`,
    r`**Étape 1 — Interpréter la transformation.**
Pour $z=x+iy$, le conjugué est $\overline{z}=x-iy$. Le point d'affixe $\overline{z}$ a donc la même abscisse $x$ et l'ordonnée opposée $-y$.

**Étape 2 — Identifier la transformation.**
La transformation $z\mapsto\overline{z}$ est la symétrie orthogonale par rapport à l'axe des abscisses. Elle conserve les distances, mais elle inverse l'orientation des angles : ce n'est pas une rotation.

**Étape 3 — Conclure.**
La transformation $z\mapsto\overline{z}$ n'est pas une rotation autour de l'origine.

> **Conclusion.** La réponse est « non » : $z\mapsto\overline{z}$ est la symétrie par rapport à l'axe des abscisses, pas une rotation.`,
    r`**Étape 1 — Vérifier A et D.**
L'égalité $|z-a|=r$ signifie $MA=r$ : l'ensemble des points $M$ est le cercle de centre $A$ et de rayon $r$ : A est vraie. Pour $a=0$ et $r=1$, on obtient le cercle de centre l'origine et de rayon $1$, appelé cercle unité : D est vraie.

**Étape 2 — Vérifier C et réfuter B.**
L'égalité $|z-a|=|z-b|$ avec $a\neq b$ signifie $MA=MB$ : l'ensemble est la médiatrice du segment $[AB]$, qui est une droite et non un cercle de centre $A$. C est vraie et B est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble des points $M$ d'affixe $z$ tels que $|z-a|=r$ (avec $r>0$) est le cercle de centre $A$ et de rayon $r$. », la proposition C : « L'ensemble des points $M$ tels que $|z-a|=|z-b|$ avec $a\neq b$ est la médiatrice du segment $[AB]$. » et la proposition D : « L'ensemble des points $M$ tels que $|z|=1$ est le cercle unité. ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=1+i\sqrt3$, on a $a=1$ et $b=\sqrt3$.

**Étape 2 — Calculer le carré du module.**
On a $|z|^2=a^2+b^2=1^2+(\sqrt3)^2=1+3=4$.

**Étape 3 — Vérifier.**
Le module vaut $|z|=\sqrt4=2$, donc $|z|^2=2^2=4$. On reconnaît au passage la forme trigonométrique $z=2\left(\cos\dfrac{\pi}{3}+i\sin\dfrac{\pi}{3}\right)$.

> **Conclusion.** La valeur demandée est $|z|^2=\boxed{4}$.`,
    r`**Étape 1 — Traduire l'égalité en distances.**
On a $|c-a|=CA$ et $|c-b|=CB$. L'égalité $|c-a|=|c-b|$ signifie donc que le point $C$ est équidistant de $A$ et de $B$.

**Étape 2 — Reconnaître la médiatrice.**
L'ensemble des points équidistants de $A$ et de $B$ est la médiatrice du segment $[AB]$. Puisque $C$ vérifie $CA=CB$, le point $C$ appartient à cette médiatrice : c'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
$C$ milieu de $[AB]$ imposerait $c=\dfrac{a+b}{2}$, l'équilatéralité imposerait en plus $CA=AB$, et l'appartenance à $(AB)$ correspondrait à un quotient réel. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $C$ appartient à la médiatrice du segment $[AB]$. ».`,
    r`**Étape 1 — Passer aux coordonnées.**
Posons $z=x+iy$ avec $x$ et $y$ réels. On a $|z-1|=|z-2-i|$ avec $z-1=(x-1)+iy$ et $z-2-i=(x-2)+i(y-1)$.

**Étape 2 — Élever au carré et développer.**
L'égalité des modules équivaut à l'égalité des carrés : $(x-1)^2+y^2=(x-2)^2+(y-1)^2$. En développant, on obtient $x^2-2x+1+y^2=x^2-4x+4+y^2-2y+1$, soit après simplification $-2x+1=-4x-2y+5$, c'est-à-dire $2x+2y-4=0$, ou encore $x+y=2$.

**Étape 3 — Chercher l'intersection avec l'axe des ordonnées.**
L'axe des ordonnées correspond à $x=0$. En remplaçant dans $x+y=2$, on trouve $y=2$. Le point d'intersection est donc le point de coordonnées $(0\,;\,2)$.

> **Conclusion.** L'ordonnée demandée est $\boxed{2}$.`,
    r`**Étape 1 — Traduire l'égalité en distance.**
Pour $z$ affixe de $M$ et $a=3$, on a $|z-3|=MA$, où $A$ est le point d'affixe $3$, c'est-à-dire le point de coordonnées $(3\,;\,0)$.

**Étape 2 — Reconnaître l'ensemble.**
L'ensemble des points $M$ tels que $MA=2$ est le cercle de centre $A$ et de rayon $2$. C'est exactement la forme $|z-a|=r$ avec $a=3$ et $r=2$.

**Étape 3 — Conclure.**
L'ensemble des points $M$ d'affixe $z$ tels que $|z-3|=2$ est bien le cercle de centre le point d'affixe $3$ et de rayon $2$.

> **Conclusion.** La réponse est « oui » : $|z-3|=2$ est l'équation du cercle de centre le point d'affixe $3$ et de rayon $2$.`,
    r`**Étape 1 — Calculer $MA^2$.**
Les affixes sont $a=1+i$ et $z=2+3i$, donc $z-a=(2-1)+i(3-1)=1+2i$. Ainsi $MA^2=|z-a|^2=1^2+2^2=5$.

**Étape 2 — Calculer $MB^2$.**
Les affixes sont $b=4+5i$ et $z=2+3i$, donc $z-b=(2-4)+i(3-5)=-2-2i$. Ainsi $MB^2=|z-b|^2=(-2)^2+(-2)^2=4+4=8$.

**Étape 3 — Faire la différence.**
On obtient $MB^2-MA^2=8-5=3$. Le point $M$ est donc plus proche de $A$ que de $B$, et la différence des carrés vaut $3$.

> **Conclusion.** La valeur demandée est $MB^2-MA^2=\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z=x+iy$, on a $\overline{z}=x-iy$ : le point d'affixe $\overline{z}$ est le symétrique du point d'affixe $z$ par rapport à l'axe des abscisses. A est vraie. La transformation $z\mapsto z+t$ translate le point de vecteur d'affixe $t$. B est vraie.

**Étape 2 — Réfuter C.**
La transformation $z\mapsto 2z$ multiplie la distance à l'origine par $2$ et conserve la direction : c'est l'homothétie de rapport $2$ centrée à l'origine, et non une rotation d'angle $2$. C est fausse.

**Étape 3 — Vérifier D.**
La transformation $z\mapsto iz$ conserve le module et ajoute $\dfrac{\pi}{2}$ à l'argument : c'est la rotation d'angle $\dfrac{\pi}{2}$ centrée à l'origine. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point d'affixe $\overline{z}$ est le symétrique du point d'affixe $z$ par rapport à l'axe des abscisses. », la proposition B : « La transformation $z\mapsto z+t$ est une translation de vecteur d'affixe $t$. » et la proposition D : « La transformation $z\mapsto iz$ est une rotation d'angle $\dfrac{\pi}{2}$ centrée à l'origine. ».`,
    r`**Étape 1 — Traduire l'équilatéralité directe.**
Le triangle $ABC$ est équilatéral direct lorsque le point $C$ s'obtient à partir de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$ : en effet, on passe de $\overrightarrow{AB}$ à $\overrightarrow{AC}$ par une rotation d'angle $+\dfrac{\pi}{3}$ et de même longueur.

**Étape 2 — Écrire la relation en complexes.**
La rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$ a pour écriture complexe $z\mapsto a+e^{i\frac{\pi}{3}}(z-a)$. Appliquée à $b$, elle donne $c=a+e^{i\frac{\pi}{3}}(b-a)$, c'est-à-dire $c-a=e^{i\frac{\pi}{3}}(b-a)$. Comme $a\neq b$, on peut diviser par $b-a$ : $\dfrac{c-a}{b-a}=e^{i\frac{\pi}{3}}$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $e^{-i\frac{\pi}{3}}$ correspond au triangle équilatéral indirect, la valeur $2$ à trois points alignés et la valeur $-1$ à un triangle aplati. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{c-a}{b-a}=e^{i\frac{\pi}{3}}$ ».`,
    r`**Étape 1 — Calculer le quotient.**
On a $b-a=1-0=1$ et $c-a=e^{-i\frac{\pi}{3}}-0=e^{-i\frac{\pi}{3}}$. Le quotient vaut donc $\dfrac{c-a}{b-a}=e^{-i\frac{\pi}{3}}$.

**Étape 2 — Reconnaître la nature du triangle.**
Les trois rapports $\dfrac{c-a}{b-a}=e^{-i\frac{\pi}{3}}$ ont pour module $1$ : les côtés $AC$ et $AB$ ont même longueur, et l'angle géométrique $\widehat{BAC}$ vaut $\dfrac{\pi}{3}$, donc le triangle $ABC$ est équilatéral. Mais l'angle orienté $(\overrightarrow{AB}\,;\,\overrightarrow{AC})$ vaut $-\dfrac{\pi}{3}$ : le triangle est équilatéral indirect.

**Étape 3 — Conclure.**
Le triangle $ABC$ est équilatéral, mais il est indirect et non direct.

> **Conclusion.** La réponse est « non » : $\dfrac{c-a}{b-a}=e^{-i\frac{\pi}{3}}$, donc le triangle est équilatéral indirect et non direct.`,
    r`**Étape 1 — Vérifier A.**
Le quotient $\dfrac{c-a}{b-a}$ a pour argument $\arg(c-a)-\arg(b-a)$, qui mesure l'angle orienté entre les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$. Les points $A$, $B$, $C$ sont alignés si et seulement si cet angle vaut $0$ ou $\pi$ modulo $\pi$, c'est-à-dire si et seulement si le quotient est réel. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
Un quotient imaginaire pur correspond à un angle de $\dfrac{\pi}{2}$ modulo $\pi$, donc à des droites perpendiculaires et non à des points alignés : B est fausse. Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $\dfrac{c-a}{b-a}$ est imaginaire pur : C est vraie.

**Étape 3 — Vérifier D.**
Le triangle $ABC$ est rectangle isocèle en $A$ si et seulement si $AC=AB$ et $(AB)\perp(AC)$, c'est-à-dire si et seulement si $\left|\dfrac{c-a}{b-a}\right|=1$ et $\arg\left(\dfrac{c-a}{b-a}\right)\equiv\dfrac{\pi}{2}\pmod{\pi}$. Cela équivaut à $\dfrac{c-a}{b-a}=\pm i$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les points $A$, $B$, $C$ sont alignés si et seulement si le quotient $\dfrac{c-a}{b-a}$ est réel. », la proposition C : « Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $\dfrac{c-a}{b-a}$ est imaginaire pur. » et la proposition D : « Le triangle $ABC$ est rectangle isocèle en $A$ si et seulement si $\dfrac{c-a}{b-a}=\pm i$. ».`,
    r`**Étape 1 — Calculer les quotients.**
On a $b-a=(3+2i)-(1+i)=2+i$ et $c-a=(5+3i)-(1+i)=4+2i$.

**Étape 2 — Calculer le rapport.**
On remarque que $c-a=2(2+i)=2(b-a)$. Donc $\dfrac{c-a}{b-a}=2$, qui est un nombre réel.

**Étape 3 — Conclure.**
Un quotient réel signifie que les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires : les points $A$, $B$ et $C$ sont alignés. On peut aussi vérifier que les coordonnées sont proportionnelles : $A(1\,;\,1)$, $B(3\,;\,2)$, $C(5\,;\,3)$ sont sur la droite d'équation $y=\dfrac12 x+\dfrac12$.

> **Conclusion.** La réponse est « oui » : $\dfrac{c-a}{b-a}=2$ est réel, donc les points d'affixes $a=1+i$, $b=3+2i$ et $c=5+3i$ sont alignés.`,
    r`**Étape 1 — Vérifier A et B.**
L'affixe du vecteur $\overrightarrow{AB}$ est $z_B-z_A=b-a$ : A est vraie. La distance $AB$ est le module de ce vecteur, donc $AB=|b-a|$ : B est vraie.

**Étape 2 — Vérifier C.**
La transformation $z\mapsto z+t$ envoie tout point $M$ sur le point $M'$ tel que $\overrightarrow{MM'}$ ait pour affixe $t$ : c'est la translation de vecteur d'affixe $t$. C est vraie.

**Étape 3 — Réfuter D.**
Multiplier par $i$ conserve le module et ajoute $\dfrac{\pi}{2}$ à l'argument : c'est une rotation d'un quart de tour, et non une homothétie de rapport $4$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'affixe du vecteur $\overrightarrow{AB}$ est $b-a$. », la proposition B : « La distance $AB$ vaut $|b-a|$. » et la proposition C : « La transformation $z\mapsto z+t$ est une translation de vecteur d'affixe $t$. ».`,
  ],
  "exp-complexes-geometrie-p5-s0": [
    r`**Étape 1 — Écrire l'affixe sous forme algébrique.**
On a $z_M=5-2i=5+(-2)i$, donc $x=5$ et $y=-2$.

**Étape 2 — Identifier l'abscisse.**
Par définition, le point $M(x\,;\,y)$ a pour affixe $z_M=x+iy$. L'abscisse de $M$ est donc la partie réelle de $z_M$, soit $x=5$. On peut vérifier que l'ordonnée correspondante est $y=-2$, donc $M$ a pour coordonnées $(5\,;\,-2)$.

**Étape 3 — Conclure.**
L'abscisse cherchée est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer la correspondance point-affixe.**
Dans le repère orthonormé direct $(O\,;\vec u\,;\vec v)$, au point $M(x\,;\,y)$ on associe l'affixe $z_M=x+iy$.

**Étape 2 — Remplacer les coordonnées.**
Ici $x=3$ et $y=-4$, donc $z_M=3+(-4)i=3-4i$. Cela correspond à la proposition A. La proposition B correspond au point $(3\,;\,4)$ et les propositions C et D ont une partie réelle fausse.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $3-4i$ ».`,
    r`**Étape 1 — Identifier les coordonnées.**
L'affixe $z=0+2i$ s'écrit $x+iy$ avec $x=0$ et $y=2$. Le point correspondant a donc pour coordonnées $(0\,;\,2)$.

**Étape 2 — Reconnaître l'axe.**
Un point appartient à l'axe imaginaire si et seulement si son abscisse est nulle. Ici $x=0$, donc le point est bien sur l'axe des ordonnées, c'est-à-dire l'axe imaginaire.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $z=0+2i$ a une partie réelle nulle.`,
    r`**Étape 1 — Construire l'affixe.**
Le point $M$ a pour coordonnées $(-2\,;\,7)$, donc son affixe est $z_M=-2+7i$.

**Étape 2 — Lire la partie imaginaire.**
Dans l'écriture $z_M=x+iy$, la partie imaginaire est le réel $y$. Ici $y=7$. Attention, la partie imaginaire est $7$ et non $7i$. On peut vérifier que l'affixe s'écrit aussi $z_M=-2+7i$, avec une partie réelle égale à $-2$.

**Étape 3 — Conclure.**
La partie imaginaire cherchée est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Écrire l'affixe sous forme algébrique.**
On a $z_M=2i=0+2i$, donc la partie réelle est $x=0$ et la partie imaginaire est $y=2$.

**Étape 2 — En déduire les coordonnées.**
Le point $M$ a donc pour coordonnées $(0\,;\,2)$, ce qui correspond à la proposition B. La proposition A correspond à l'affixe $2$, la proposition C à $2+2i$ et la proposition D à $-2i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $(0\,;\,2)$ ».`,
    r`**Étape 1 — Écrire l'affixe.**
On a $z_M=-6i=0+(-6)i$, donc la partie réelle vaut $0$ et la partie imaginaire vaut $-6$.

**Étape 2 — Identifier l'ordonnée.**
Le point $M(x\,;\,y)$ a pour affixe $x+iy$. Ici $x=0$ et $y=-6$ : le point est sur l'axe imaginaire, en dessous de l'origine. Son ordonnée est donc $-6$.

**Étape 3 — Conclure.**
L'ordonnée cherchée est $-6$.

> **Conclusion.** La valeur cherchée est $\boxed{-6}$.`,
    r`**Étape 1 — Caractériser l'axe réel.**
Un point d'affixe $z=x+iy$ appartient à l'axe réel si et seulement si sa partie imaginaire est nulle, c'est-à-dire $y=0$.

**Étape 2 — Tester les propositions.**
Pour $M$, $z=i$ a pour partie imaginaire $1\ne0$. Pour $N$, $z=1+i$ a pour partie imaginaire $1\ne0$. Pour $Q$, $z=2i$ a pour partie imaginaire $2\ne0$. Pour $P$, $z=-3=-3+0i$ a pour partie imaginaire $0$ : $P$ est sur l'axe réel. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $P$ d'affixe $-3$ ».`,
    r`**Étape 1 — Écrire l'affixe.**
On a $z_A=3-4i=3+(-4)i$, donc la partie réelle est $3$ et la partie imaginaire est $-4$.

**Étape 2 — Retrouver les coordonnées.**
Par définition, le point d'affixe $x+iy$ a pour coordonnées $(x\,;\,y)$. Ici $x=3$ et $y=-4$, donc $A$ a bien pour coordonnées $(3\,;\,-4)$. On peut vérifier que le point d'affixe $3+4i$ aurait, lui, pour coordonnées $(3\,;\,4)$, ce qui correspond à un autre point du plan.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $z_A=3+(-4)i$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $z_M=2-5i=2+(-5)i$, donc $x=2$ et $y=-5$. Ainsi $M$ a pour coordonnées $(2\,;\,-5)$ : A est vraie. La partie réelle de $z_M$ est $2$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : la partie imaginaire est le réel $-5$, et non $-5i$. D est vraie : l'ordonnée est la partie imaginaire, soit $-5$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $M$ a pour coordonnées $(2\,;\,-5)$ », la proposition B : « la partie réelle de $z_M$ est $2$ » et la proposition D : « l'ordonnée de $M$ est $-5$ ».`,
    r`**Étape 1 — Déterminer les coordonnées de l'origine.**
Dans le repère $(O\,;\vec u\,;\vec v)$, l'origine $O$ a pour coordonnées $(0\,;\,0)$.

**Étape 2 — Calculer son affixe.**
À tout point $M(x\,;\,y)$ on associe l'affixe $z_M=x+iy$. Pour $O$, on obtient $z_O=0+0i=0$. Cela correspond à la proposition C. Les propositions A, B et D correspondent à d'autres points du plan.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Réfléchir le point.**
Le point $M$ a pour coordonnées $(2\,;\,-3)$ puisque $z_M=2-3i$. Son symétrique $N$ par rapport à l'axe des abscisses a pour coordonnées $(2\,;\,3)$.

**Étape 2 — En déduire l'affixe.**
L'affixe de $N$ est donc $z_N=2+3i$. Sa partie imaginaire vaut $3$. On peut retenir que la symétrie par rapport à l'axe réel transforme l'affixe $z$ en son conjugué $\overline{z}$.

**Étape 3 — Conclure.**
La partie imaginaire cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer le produit.**
On a $z_M=(1+i)(2-i)=2-i+2i-i^2$. Comme $i^2=-1$, le dernier terme vaut $-i^2=1$.

**Étape 2 — Simplifier et lire les coordonnées.**
Ainsi $z_M=2+i+1=3+i$. Le point $M$ a donc pour coordonnées $(3\,;\,1)$, ce qui correspond à la proposition A. La proposition C correspond à $3-i$, la proposition B à $1+3i$ et la proposition D à $1-3i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $(3\,;\,1)$ ».`,
    r`**Étape 1 — Calculer le carré.**
On a $(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Reconnaître l'axe.**
L'affixe obtenue est $z=2i=0+2i$ : sa partie réelle est nulle. Le point correspondant a pour coordonnées $(0\,;\,2)$, il appartient donc à l'axe imaginaire, c'est-à-dire à l'axe des ordonnées.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $(1+i)^2=2i$ est un imaginaire pur.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est vraie : $z_A=5=5+0i$ a une partie imaginaire nulle. C est vraie : $(1+i)(1-i)=1-i^2=1+1=2$, qui est réel. D est vraie : $i^2=-1$, qui est réel.

**Étape 2 — Réfuter B.**
B est fausse : $z_B=2i=0+2i$ a pour partie imaginaire $2\ne0$. Le point correspondant est sur l'axe imaginaire et non sur l'axe réel.

**Étape 3 — Conclure.**
Les points A, C et D appartiennent à l'axe réel, B est exclu.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z_A=5$ », la proposition C : « $z_C=(1+i)(1-i)=2$ » et la proposition D : « $z_D=i^2=-1$ ».`,
    r`**Étape 1 — Calculer $(1+i)^2$.**
On a $(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Ajouter $3$ et lire l'abscisse.**
Ainsi $z_M=(1+i)^2+3=2i+3=3+2i$. La partie réelle de $z_M$ vaut $3$ : c'est l'abscisse du point $M$. Son ordonnée vaut $2$. On peut vérifier que $(1+i)^2=2i$, donc $z_M=3+2i$ est bien de partie réelle $3$ et de partie imaginaire $2$.

**Étape 3 — Conclure.**
L'abscisse cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer le produit.**
On a $z_M=(2+i)(3-2i)=6-4i+3i-2i^2$. Comme $i^2=-1$, on obtient $-2i^2=2$.

**Étape 2 — Simplifier.**
Ainsi $z_M=6-i+2=8-i$. La partie imaginaire de $z_M$ est donc $-1$, et sa partie réelle vaut $8$. Le point $M$ a pour coordonnées $(8\,;\,-1)$. On peut vérifier le calcul terme à terme : $2\times3=6$, $2\times(-2i)=-4i$, $i\times3=3i$ et $i\times(-2i)=-2i^2=2$.

**Étape 3 — Conclure.**
La partie imaginaire cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire $2e^{i\pi/3}$ sous forme algébrique.**
On a $2e^{i\pi/3}=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)=2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3$.

**Étape 2 — Lire les coordonnées.**
Le point $M$ a donc pour affixe $1+i\sqrt3$, ce qui donne les coordonnées $(1\,;\,\sqrt3)$. Cela correspond à la proposition D. La proposition A inverse abscisse et ordonnée, la proposition B utilise un module $2$ comme abscisse et la proposition C a une abscisse négative.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $(1\,;\,\sqrt3)$ ».`,
    r`**Étape 1 — Calculer $(1+i)^2$.**
On a $(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Élever au carré.**
Ainsi $(1+i)^4=(2i)^2=4i^2=4\times(-1)=-4$. L'affixe obtenue est le réel $-4=-4+0i$ : sa partie imaginaire est nulle. Le point d'affixe $(1+i)^4$ appartient donc à l'axe réel. On peut vérifier que $(1+i)^4=(2i)^2=4i^2=-4$, ce qui confirme que la partie imaginaire est nulle.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $(1+i)^4=-4$ est réel.`,
    r`**Étape 1 — Calculer l'affixe.**
On a $z=\frac{2}{1-i}=\frac{2(1+i)}{(1-i)(1+i)}=\frac{2(1+i)}{1-i^2}=\frac{2(1+i)}{2}=1+i$.

**Étape 2 — Vérifier chaque proposition.**
L'affixe est $z=1+i$, donc $M$ a pour coordonnées $(1\,;\,1)$ : A est vraie. Sa partie imaginaire vaut $1\ne0$, donc $M$ n'appartient pas à l'axe réel : B est fausse. On a $\operatorname{Re}(z)=1$ et $\operatorname{Im}(z)=1$ : C et D sont vraies.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $M$ a pour coordonnées $(1\,;\,1)$ », la proposition C : « $\operatorname{Re}(z)=1$ » et la proposition D : « $\operatorname{Im}(z)=1$ ».`,
    r`**Étape 1 — Calculer l'affixe.**
On a $z_M=\frac{3+4i}{i}=\frac{(3+4i)(-i)}{i(-i)}=\frac{-3i-4i^2}{1}$. Comme $i^2=-1$, le numérateur vaut $-3i+4$.

**Étape 2 — Identifier l'abscisse.**
Ainsi $z_M=4-3i$. La partie réelle vaut $4$ : c'est l'abscisse du point $M$. Son ordonnée vaut $-3$. On peut vérifier que $i(4-3i)=4i-3i^2=4i+3=3+4i$, ce qui redonne bien le quotient initial.

**Étape 3 — Conclure.**
L'abscisse cherchée est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "exp-complexes-geometrie-p5-s1": [
    r`**Étape 1 — Appliquer la règle du parallélogramme.**
Si $A$ et $B$ ont pour affixes $a$ et $b$, alors le vecteur $\overrightarrow{AB}$ a pour affixe $b-a$.

**Étape 2 — Calculer.**
Ici $a=1$ et $b=4$, donc l'affixe de $\overrightarrow{AB}$ est $b-a=4-1=3$. Le vecteur a pour coordonnées $(3\,;\,0)$, il est colinéaire au vecteur de base de l'axe réel.

**Étape 3 — Conclure.**
L'affixe cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Écrire la formule.**
L'affixe du vecteur $\overrightarrow{AB}$ est $z_{\overrightarrow{AB}}=b-a$.

**Étape 2 — Calculer la différence.**
On a $b-a=(5+3i)-(2+i)=5+3i-2-i=3+2i$. Cela correspond à la proposition A. La proposition B donne la somme $a+b=7+4i$, la proposition C a un signe imaginaire faux et la proposition D correspond à $a-b$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $3+2i$ ».`,
    r`**Étape 1 — Calculer l'affixe du vecteur.**
On a $b-a=(3+4i)-0=3+4i$. Le vecteur $\overrightarrow{AB}$ a donc pour coordonnées $(3\,;\,4)$.

**Étape 2 — Calculer la distance.**
La distance $AB$ est le module de l'affixe de $\overrightarrow{AB}$ : $AB=|3+4i|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$. On peut vérifier que $AB^2=3^2+4^2=25$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $AB=|3+4i|=5$.`,
    r`**Étape 1 — Calculer l'affixe du vecteur.**
On a $b-a=(4+5i)-(1+i)=3+4i$.

**Étape 2 — Calculer le module.**
La distance $AB$ est le module de $b-a$ : $AB=|3+4i|=\sqrt{3^2+4^2}=\sqrt{25}=5$. Le vecteur $\overrightarrow{AB}$ a pour coordonnées $(3\,;\,4)$, et on vérifie que $AB^2=9+16=25$.

**Étape 3 — Conclure.**
La distance cherchée est $5$, ce qui correspond à la longueur du vecteur de coordonnées $(3\,;\,4)$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser la formule du milieu.**
Le milieu $I$ de $[AB]$ a pour affixe $z_I=\frac{a+b}{2}$.

**Étape 2 — Calculer.**
Ici $a=2$ et $b=6$, donc $z_I=\frac{2+6}{2}=\frac82=4$. Cela correspond à la proposition B. La proposition A est l'affixe de $A$, la proposition C est la somme $a+b$ et la proposition D est la moitié de $6$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Écrire la formule du milieu.**
Le milieu $I$ de $[AB]$ a pour affixe $z_I=\frac{a+b}{2}$.

**Étape 2 — Calculer l'affixe.**
On a $z_I=\frac{(1+2i)+(5+4i)}{2}=\frac{6+6i}{2}=3+3i$. La partie réelle de $z_I$ vaut donc $3$, et sa partie imaginaire vaut aussi $3$. On peut vérifier que $I$ est équidistant de $A$ et $B$ : $|z_I-a|=|2+i|=\sqrt5$ et $|b-z_I|=|2+i|=\sqrt5$.

**Étape 3 — Conclure.**
La partie réelle cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Relier coordonnées et affixe.**
À tout vecteur $\vec w$ de coordonnées $(x\,;\,y)$ on associe l'affixe $z_{\vec w}=x+iy$.

**Étape 2 — Appliquer aux coordonnées données.**
Ici $x=-2$ et $y=5$, donc $z_{\vec w}=-2+5i$. Cela correspond à la proposition C. La proposition A change les deux signes, la proposition B échange abscisse et ordonnée et la proposition D a une ordonnée négative.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-2+5i$ ».`,
    r`**Étape 1 — Calculer l'affixe du milieu.**
Le milieu $I$ de $[AB]$ a pour affixe $z_I=\frac{a+b}{2}$. Ici $a=1+i$ et $b=3+i$.

**Étape 2 — Simplifier.**
On obtient $z_I=\frac{(1+i)+(3+i)}{2}=\frac{4+2i}{2}=2+i$. On peut vérifier que la distance $AB$ vaut $|b-a|=|2|=2$, donc le milieu est bien à mi-chemin.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $z_I=\frac{(1+i)+(3+i)}{2}=2+i$.`,
    r`**Étape 1 — Calculer l'affixe de $\overrightarrow{AB}$.**
On a $b-a=(4+6i)-(1+2i)=3+4i$. L'affirmation A est vraie.

**Étape 2 — Calculer la distance et le milieu.**
La distance vaut $AB=|3+4i|=\sqrt{9+16}=5$ : B est vraie. Le milieu a pour affixe $\frac{a+b}{2}=\frac{(1+2i)+(4+6i)}{2}=\frac{5+8i}{2}=\frac52+4i$ : C est vraie. Enfin, l'affixe de $\overrightarrow{BA}$ est $a-b=-3-4i$, donc D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'affixe de $\overrightarrow{AB}$ est $3+4i$ », la proposition B : « $AB=5$ » et la proposition C : « le milieu de $[AB]$ a pour affixe $\frac52+4i$ ».`,
    r`**Étape 1 — Appliquer la règle du parallélogramme.**
Si $A$ et $B$ ont pour affixes $a$ et $b$, alors $\overrightarrow{AB}$ a pour affixe $b-a$, car $\overrightarrow{AB}=\overrightarrow{AO}+\overrightarrow{OB}$.

**Étape 2 — Identifier la proposition.**
L'affixe de $\overrightarrow{AB}$ est donc $b-a$, ce qui correspond à la proposition D. La proposition A est la somme des affixes, la proposition B correspond à $\overrightarrow{BA}$ et la proposition C à l'affixe du milieu de $[AB]$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $b-a$ ».`,
    r`**Étape 1 — Calculer l'affixe du vecteur.**
On a $b-a=(-1+3i)-(2-i)=-1+3i-2+i=-3+4i$.

**Étape 2 — Calculer le module.**
La distance $AB$ est le module de $b-a$ : $AB=|-3+4i|=\sqrt{(-3)^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$. On peut vérifier que $AB^2=(-3)^2+4^2=9+16=25$.

**Étape 3 — Conclure.**
La distance cherchée est $5$, longueur du vecteur de coordonnées $(-3\,;\,4)$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(3-i)-(1+i)=2-2i$ et $d-c=6-(4+2i)=2-2i$.

**Étape 2 — Comparer les modules.**
Ainsi $AB=|2-2i|=\sqrt{4+4}=\sqrt8=2\sqrt2$ et $CD=|2-2i|=2\sqrt2$. Donc $AB=CD$, ce qui correspond à la proposition A. Par ailleurs $c-a=3+i$, donc $AC=\sqrt{10}\ne AB$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $AB=CD$ ».`,
    r`**Étape 1 — Calculer $AB$.**
On a $b-a=(2+i)-1=1+i$, donc $AB=|1+i|=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Calculer $AC$.**
On a $c-a=(1+2i)-1=2i$, donc $AC=|2i|=2$. Comme $\sqrt2$ est différent de $2$, les deux distances ne sont pas égales. On peut vérifier les carrés : $AB^2=2$ et $AC^2=4$, donc $AB<AC$.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : $AB=\sqrt2$ et $AC=2$.`,
    r`**Étape 1 — Vérifier l'affixe de $\overrightarrow{AB}$.**
On a $b-a=(4+3i)-(2+i)=2+2i$ : A est vraie. Donc $AB=|2+2i|=\sqrt{4+4}=2\sqrt2$.

**Étape 2 — Vérifier les autres propositions.**
On a $d-c=(5+6i)-(3+4i)=2+2i$, donc $CD=2\sqrt2=AB$ : B est vraie. Le milieu de $[AB]$ a pour affixe $\frac{(2+i)+(4+3i)}{2}=\frac{6+4i}{2}=3+2i$ : C est vraie. Enfin $c-a=(3+4i)-(2+i)=1+3i$, donc $AC=\sqrt{10}\ne2\sqrt2$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overrightarrow{AB}$ a pour affixe $2+2i$ », la proposition B : « $AB=CD$ » et la proposition C : « le milieu de $[AB]$ a pour affixe $3+2i$ ».`,
    r`**Étape 1 — Calculer l'affixe de $\overrightarrow{BC}$.**
On a $c-b=(8+3i)-(4+6i)=4-3i$.

**Étape 2 — Calculer la distance.**
La distance $BC$ est le module de $c-b$ : $BC=|4-3i|=\sqrt{4^2+(-3)^2}=\sqrt{16+9}=\sqrt{25}=5$. On peut remarquer que $AB=|2+4i|=2\sqrt5$, donc $BC=5$ ici. On vérifie aussi que $BC^2=4^2+(-3)^2=25$.

**Étape 3 — Conclure.**
La distance cherchée est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer l'affixe de $I$.**
Le milieu $I$ de $[AB]$ a pour affixe $z_I=\frac{a+b}{2}=\frac{(1+2i)+(5+6i)}{2}=\frac{6+8i}{2}=3+4i$.

**Étape 2 — Calculer l'affixe de $J$.**
Le point $J$ est le milieu de $[AI]$, donc $z_J=\frac{a+z_I}{2}=\frac{(1+2i)+(3+4i)}{2}=\frac{4+6i}{2}=2+3i$. La partie réelle de $z_J$ vaut $2$.

**Étape 3 — Conclure.**
La partie réelle cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $c-a=(1+2i)-i=1+i$ et $b-a=(2+i)-i=2$.

**Étape 2 — Former le quotient.**
Ainsi $\frac{c-a}{b-a}=\frac{1+i}{2}$. Cela correspond à la proposition B. La proposition A oublie de diviser par $2$, la proposition C a un signe imaginaire faux et la proposition D est l'inverse du résultat.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1+i}{2}$ ».`,
    r`**Étape 1 — Calculer $AB$.**
On a $b-a=(3+4i)-1=2+4i$, donc $AB=|2+4i|=\sqrt{2^2+4^2}=\sqrt{20}=2\sqrt5$.

**Étape 2 — Calculer $AC$.**
On a $c-a=(-1+4i)-1=-2+4i$, donc $AC=|-2+4i|=\sqrt{(-2)^2+4^2}=\sqrt{20}=2\sqrt5$. Les deux distances sont égales : $AB=AC$. On peut vérifier les carrés : $AB^2=2^2+4^2=20$ et $AC^2=(-2)^2+4^2=20$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $AB=AC=2\sqrt5$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $b-a=(3+5i)-(1+i)=2+4i$ : A est vraie. Donc $AB=|2+4i|=2\sqrt5$. On a aussi $d-c=(7+7i)-(5+3i)=2+4i$, donc $CD=2\sqrt5=AB$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
On a $c-a=(5+3i)-(1+i)=4+2i$, donc $AC=\sqrt{16+4}=\sqrt{20}=2\sqrt5=AB$ : C est vraie. Le milieu de $[AB]$ a pour affixe $\frac{a+b}{2}=\frac{4+6i}{2}=2+3i$ et non $4+6i$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'affixe de $\overrightarrow{AB}$ est $2+4i$ », la proposition B : « $AB=CD$ » et la proposition C : « $AB=AC$ ».`,
    r`**Étape 1 — Traduire l'égalité vectorielle.**
L'affixe de $\overrightarrow{AB}$ est $b-a=4-0=4$. L'affixe de $\overrightarrow{DC}$ est $c-d$.

**Étape 2 — Résoudre l'équation.**
L'égalité $\overrightarrow{AB}=\overrightarrow{DC}$ donne $c-d=4$, donc $d=c-4=(1+3i)-4=-3+3i$. La partie réelle de l'affixe de $D$ est donc $-3$.

**Étape 3 — Conclure.**
La partie réelle cherchée est $-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
  ],
  "exp-complexes-geometrie-p5-s2": [
    r`**Étape 1 — Écrire $1$ sous forme exponentielle.**
On a $1=1e^{i0}$. Le point d'affixe $1$ est sur l'axe réel positif.

**Étape 2 — Lire l'argument.**
Le vecteur $\vec u$ de base de l'axe réel a pour affixe $1$. L'angle $(\vec u\,;\vec w)$ où $\vec w$ a pour affixe $1$ est donc l'angle nul. L'argument principal de $1$ est $0$.

**Étape 3 — Conclure.**
L'argument principal cherché est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Écrire $-1$ sous forme exponentielle.**
On a $|-1|=1$ et $-1=1e^{i\pi}$, car $\cos\pi=-1$ et $\sin\pi=0$.

**Étape 2 — Identifier l'argument.**
L'argument de $-1$ est donc $\pi$ modulo $2\pi$. Cela correspond à la proposition C. La proposition A correspond à $1$, la proposition B à $i$ et la proposition D à $-i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\pi$ ».`,
    r`**Étape 1 — Écrire $i$ sous forme exponentielle.**
On a $|i|=1$ et $i=0+1i=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=e^{i\pi/2}$.

**Étape 2 — Lire l'argument.**
Le point d'affixe $i$ est sur l'axe imaginaire positif. L'angle entre le vecteur $\vec u$ et le vecteur d'affixe $i$ mesure donc $\frac{\pi}{2}$ modulo $2\pi$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $i=e^{i\pi/2}$.`,
    r`**Étape 1 — Écrire $2i$ sous forme exponentielle.**
On a $|2i|=2$ et $2i=2e^{i\pi/2}$, car le point d'affixe $2i$ est sur l'axe imaginaire positif.

**Étape 2 — Lire l'argument principal.**
L'argument principal de $2i$ est donc $\frac{\pi}{2}$. On calcule alors $\frac{2}{\pi}\arg(2i)=\frac{2}{\pi}\times\frac{\pi}{2}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Relire la définition du cours.**
Pour $z\in\mathbb{C}^*$, on note $\vec w$ le vecteur d'affixe $z$. Par définition, $\arg(z)$ est l'angle orienté $(\vec u\,;\vec w)$.

**Étape 2 — Identifier la proposition.**
Cette définition correspond à la proposition B. La proposition A donne l'angle opposé, la proposition C est l'angle du repère et la proposition D ne correspond pas à la définition.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $(\vec u\,;\vec w)$ où $\vec w$ a pour affixe $z$ ».`,
    r`**Étape 1 — Écrire $-i$ sous forme exponentielle.**
On a $|-i|=1$ et $-i=e^{-i\pi/2}$, car le point d'affixe $-i$ est sur l'axe imaginaire négatif.

**Étape 2 — Lire l'argument principal.**
L'argument principal de $-i$ est donc $-\frac{\pi}{2}$. On calcule $\frac{2}{\pi}\arg(-i)=\frac{2}{\pi}\times\left(-\frac{\pi}{2}\right)=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Énoncer la formule du cours.**
Pour $A$, $B$ et $C$ distincts d'affixes $a$, $b$ et $c$, on a $\arg\left(\frac{c-a}{b-a}\right)\equiv(\overrightarrow{AB}\,;\overrightarrow{AC})\pmod{2\pi}$.

**Étape 2 — Identifier la proposition.**
Cette formule correspond à la proposition B. La proposition A échange le numérateur et le dénominateur et donne l'angle opposé. La proposition C additionne les arguments au lieu de les soustraire et la proposition D utilise le vecteur $\overrightarrow{BC}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\arg\left(\frac{c-a}{b-a}\right)$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(2+i)-1=1+i$ et $c-a=(1+2i)-1=2i$.

**Étape 2 — Calculer le quotient.**
Ainsi $\frac{c-a}{b-a}=\frac{2i}{1+i}=\frac{2i(1-i)}{(1+i)(1-i)}=\frac{2i(1-i)}{2}=i(1-i)=1+i$. Or $\arg(1+i)=\frac{\pi}{4}$ modulo $2\pi$, car $1+i=\sqrt2\,e^{i\pi/4}$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\frac{c-a}{b-a}=1+i$ a pour argument $\frac{\pi}{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la formule du cours sur l'angle orienté. B est vraie : c'est la définition de $\arg(z)$ comme angle $(\vec u\,;\vec w)$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : le quotient $\frac{b-a}{c-a}$ est l'inverse de $\frac{c-a}{b-a}$, son argument est l'opposé de $(\overrightarrow{AB};\overrightarrow{AC})$. D est vraie : un réel strictement positif a pour argument $0$ modulo $2\pi$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg\left(\frac{c-a}{b-a}\right)\equiv(\overrightarrow{AB};\overrightarrow{AC}) \pmod{2\pi}$ », la proposition B : « $\arg(z)$ est une mesure de l'angle $(\vec u\,;\vec w)$ où $\vec w$ a pour affixe $z$ » et la proposition D : « si $z\in\mathbb{R}_+^*$, alors $\arg(z)\equiv0\pmod{2\pi}$ ».`,
    r`**Étape 1 — Comparer les deux angles.**
L'angle $(\overrightarrow{AC}\,;\overrightarrow{AB})$ s'obtient en échangeant l'ordre des vecteurs par rapport à $(\overrightarrow{AB}\,;\overrightarrow{AC})$.

**Étape 2 — Utiliser les arguments.**
On a $\arg\left(\frac{b-a}{c-a}\right)\equiv-\arg\left(\frac{c-a}{b-a}\right)\pmod{2\pi}$. L'angle $(\overrightarrow{AC};\overrightarrow{AB})$ est donc l'opposé de $(\overrightarrow{AB};\overrightarrow{AC})$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-(\overrightarrow{AB};\overrightarrow{AC})$ ».`,
    r`**Étape 1 — Calculer le quotient.**
On a $b-a=1-0=1$ et $c-a=(1+i)-0=1+i$. Donc $\frac{c-a}{b-a}=1+i$.

**Étape 2 — Déterminer l'argument principal.**
Le nombre $1+i$ a pour module $\sqrt2$ et pour argument $\frac{\pi}{4}$, car $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$. Ainsi $\arg\left(\frac{c-a}{b-a}\right)=\frac{\pi}{4}$ et $\frac{4}{\pi}\times\frac{\pi}{4}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(2+i)-1=1+i$ et $c-a=(1+2i)-1=2i$.

**Étape 2 — Calculer le quotient et son argument.**
Ainsi $\frac{c-a}{b-a}=\frac{2i}{1+i}=\frac{2i(1-i)}{2}=1+i$. Or $1+i$ a pour argument $\frac{\pi}{4}$ modulo $2\pi$. Cela correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(3+i)-(1+i)=2$ et $c-a=(1+3i)-(1+i)=2i$.

**Étape 2 — Calculer le quotient et son argument.**
Ainsi $\frac{c-a}{b-a}=\frac{2i}{2}=i$. Or $i$ a pour argument $\frac{\pi}{2}$ modulo $2\pi$. L'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure donc $\frac{\pi}{2}$ : c'est un angle droit direct.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\frac{c-a}{b-a}=i$ a pour argument $\frac{\pi}{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $b-a=(2+i)-1=1+i$, donc $AB=|1+i|=\sqrt2$ : A est vraie. On a $c-a=(1+2i)-1=2i$, donc $AC=|2i|=2$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
Le quotient vaut $\frac{2i}{1+i}=1+i$, dont l'argument est $\frac{\pi}{4}$ modulo $2\pi$ : C est vraie. L'angle $\frac{\pi}{4}$ est aigu et non obtus, donc D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB=\sqrt2$ », la proposition B : « $AC=2$ » et la proposition C : « $\arg\left(\frac{c-a}{b-a}\right)\equiv\frac{\pi}{4}\pmod{2\pi}$ ».`,
    r`**Étape 1 — Calculer le quotient.**
On a $b-a=1+i$ et $c-a=1-i$. Donc $\frac{c-a}{b-a}=\frac{1-i}{1+i}=\frac{(1-i)^2}{(1+i)(1-i)}=\frac{1-2i+i^2}{2}=\frac{-2i}{2}=-i$.

**Étape 2 — Déterminer l'argument principal.**
Le nombre $-i$ a pour argument principal $-\frac{\pi}{2}$. Ainsi $\frac{2}{\pi}\arg\left(\frac{c-a}{b-a}\right)=\frac{2}{\pi}\times\left(-\frac{\pi}{2}\right)=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer le quotient.**
On a $b-a=1-0=1$ et $c-a=(-1+i)-0=-1+i$. Donc $\frac{c-a}{b-a}=-1+i$.

**Étape 2 — Déterminer l'argument principal.**
Le nombre $-1+i$ a pour module $\sqrt2$ et pour argument $\frac{3\pi}{4}$, car $\cos\frac{3\pi}{4}=-\frac{\sqrt2}{2}$ et $\sin\frac{3\pi}{4}=\frac{\sqrt2}{2}$. Ainsi $\frac{4}{\pi}\times\frac{3\pi}{4}=3$.

**Étape 3 — Conclure.**
La valeur cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'hypothèse sur l'argument.**
Le quotient $\frac{c-a}{b-a}$ est un réel strictement négatif. Son argument est donc $\pi$ modulo $2\pi$.

**Étape 2 — Interpréter géométriquement.**
Or $\arg\left(\frac{c-a}{b-a}\right)\equiv(\overrightarrow{AB};\overrightarrow{AC})\pmod{2\pi}$. L'angle mesure donc $\pi$ : les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires et de sens opposés. Les points $A$, $B$ et $C$ sont alignés, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « les points sont alignés et l'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure $\pi$ modulo $2\pi$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(3+i)-(1+i)=2$ et $c-a=(1+5i)-(1+i)=4i$.

**Étape 2 — Calculer le quotient et son argument.**
Ainsi $\frac{c-a}{b-a}=\frac{4i}{2}=2i$. Le nombre $2i$ a pour argument $\frac{\pi}{2}$ modulo $2\pi$. L'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure donc $\frac{\pi}{2}$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\frac{c-a}{b-a}=2i$ a pour argument $\frac{\pi}{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $b-a=1+i$ et $c-a=-1+i$. Donc $\frac{c-a}{b-a}=\frac{-1+i}{1+i}=\frac{(-1+i)(1-i)}{2}=\frac{-1+i+i-i^2}{2}=\frac{2i}{2}=i$ : A est vraie. L'argument de $i$ est $\frac{\pi}{2}$, donc B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
On a $AB=|1+i|=\sqrt2$ et $AC=|-1+i|=\sqrt2$, donc $AB=AC$ : C est vraie. Enfin $BC=|c-b|=|-2|=2$, qui est différent de $\sqrt2$, donc D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{c-a}{b-a}=i$ », la proposition B : « $(\overrightarrow{AB};\overrightarrow{AC})\equiv\frac{\pi}{2}\pmod{2\pi}$ » et la proposition C : « $AB=AC$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(2+3i)-(1+i)=1+2i$ et $c-a=(4+2i)-(1+i)=3+i$.

**Étape 2 — Calculer le quotient.**
Ainsi $\frac{c-a}{b-a}=\frac{3+i}{1+2i}=\frac{(3+i)(1-2i)}{(1+2i)(1-2i)}=\frac{3-6i+i-2i^2}{1+4}=\frac{5-5i}{5}=1-i$.

**Étape 3 — Déterminer l'argument et conclure.**
Le nombre $1-i$ a pour argument principal $-\frac{\pi}{4}$. Donc $\frac{4}{\pi}\arg\left(\frac{c-a}{b-a}\right)=\frac{4}{\pi}\times\left(-\frac{\pi}{4}\right)=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
  ],
  "exp-complexes-geometrie-p5-s3": [
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=2-0=2$ et $c-a=4i-0=4i$.

**Étape 2 — Calculer le module du quotient.**
Ainsi $\left|\frac{c-a}{b-a}\right|=\left|\frac{4i}{2}\right|=|2i|=2$. On peut vérifier que $AC=|4i|=4$ et $AB=|2|=2$, donc le rapport $AC/AB$ vaut bien $4/2=2$. Le quotient est un imaginaire pur de module $2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Exprimer les longueurs avec les modules.**
On a $AB=|b-a|$ et $AC=|c-a|$. Donc le rapport des longueurs est $\frac{AC}{AB}=\frac{|c-a|}{|b-a|}$.

**Étape 2 — Utiliser les propriétés du module.**
Or $\left|\frac{c-a}{b-a}\right|=\frac{|c-a|}{|b-a|}$, donc $\left|\frac{c-a}{b-a}\right|=\frac{AC}{AB}$. Cela correspond à la proposition B. Les autres propositions inversent le rapport ou utilisent le côté $BC$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{AC}{AB}$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(2+i)-1=1+i$ et $c-a=(1+2i)-1=2i$.

**Étape 2 — Calculer le quotient et son argument.**
Ainsi $\frac{c-a}{b-a}=\frac{2i}{1+i}=\frac{2i(1-i)}{2}=i(1-i)=1+i$. Or $\arg(1+i)=\frac{\pi}{4}$ modulo $2\pi$. L'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure donc $\frac{\pi}{4}$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\frac{c-a}{b-a}=1+i$ a pour argument $\frac{\pi}{4}$.`,
    r`**Étape 1 — Identifier les affixes.**
On a $a=i$ et $b=2+i$. L'affixe du vecteur $\overrightarrow{AB}$ est $b-a$.

**Étape 2 — Calculer la longueur.**
Ainsi $b-a=(2+i)-i=2$, donc $AB=|2|=2$. Le vecteur $\overrightarrow{AB}$ a pour coordonnées $(2\,;\,0)$, il est horizontal et sa longueur vaut $2$. On peut vérifier que $A$ et $B$ ont la même ordonnée $1$, donc le segment $[AB]$ est horizontal.

**Étape 3 — Conclure.**
La longueur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer les longueurs.**
On a $b-a=(2+i)-1=1+i$, donc $AB=\sqrt2$. On a $c-a=(1+2i)-1=2i$, donc $AC=2$. Enfin $c-b=(1+2i)-(2+i)=-1+i$, donc $BC=\sqrt2$.

**Étape 2 — Comparer.**
Ainsi $AB=BC=\sqrt2$, tandis que $AC=2$ est différent de $\sqrt2$. L'égalité vraie est donc $AB=BC$, ce qui correspond à la proposition B : le triangle est isocèle en $B$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $AB=BC$ ».`,
    r`**Étape 1 — Calculer l'affixe de $\overrightarrow{BC}$.**
On a $c-b=(1+2i)-(2+i)=1+2i-2-i=-1+i$.

**Étape 2 — Calculer le carré de la longueur.**
La longueur $BC$ est le module de $-1+i$, donc $BC^2=(-1)^2+1^2=1+1=2$. On peut vérifier que $BC=\sqrt2$, ce qui est cohérent avec $BC^2=2$. Les points $B(2\,;\,1)$ et $C(1\,;\,2)$ ont bien pour différence $(-1\,;\,1)$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Exprimer les affixes des vecteurs.**
Le vecteur $\overrightarrow{AB}$ a pour affixe $b-a$ et le vecteur $\overrightarrow{AM}$ a pour affixe $z-a$.

**Étape 2 — Former le quotient.**
Le quotient $\frac{z-a}{b-a}$ est le rapport des affixes de $\overrightarrow{AM}$ et $\overrightarrow{AB}$. Son argument est donc $\arg(z-a)-\arg(b-a)\equiv(\overrightarrow{AB};\overrightarrow{AM})\pmod{2\pi}$. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\arg\left(\frac{z-a}{b-a}\right)$ ».`,
    r`**Étape 1 — Calculer les trois longueurs.**
On a $b-a=2$, donc $AB=2$. On a $c-a=(1+2i)-i=1+i$, donc $AC=\sqrt2$. Enfin $c-b=(1+2i)-(2+i)=-1+i$, donc $BC=\sqrt2$.

**Étape 2 — Comparer.**
On obtient $AC=BC=\sqrt2$. Le triangle $ABC$ a donc deux côtés égaux issus de $C$ : il est isocèle en $C$. On peut vérifier que $AB=2$ et que $AC^2+BC^2=2+2=4=AB^2$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $AC=BC=\sqrt2$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $b-a=1+i$, donc $AB=|1+i|=\sqrt2$ : A est vraie. On a $c-a=2i$, donc $AC=|2i|=2$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
Le quotient vaut $\frac{2i}{1+i}=1+i$, donc $\left|\frac{c-a}{b-a}\right|=|1+i|=\sqrt2$ : C est vraie. Enfin $c-b=-1+i$, donc $BC=\sqrt2$ et non $2$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB=\sqrt2$ », la proposition B : « $AC=2$ » et la proposition C : « $\left|\frac{c-a}{b-a}\right|=\sqrt2$ ».`,
    r`**Étape 1 — Relier le module au rapport des longueurs.**
On a $\left|\frac{c-a}{b-a}\right|=\frac{|c-a|}{|b-a|}=\frac{AC}{AB}$.

**Étape 2 — Exploiter l'égalité donnée.**
Si ce module vaut $1$, alors $\frac{AC}{AB}=1$, donc $AC=AB$. Cela correspond à la proposition A. Les propositions B et C donnent un rapport de $2$ ou de $1/2$, et la proposition D concerne le côté $BC$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $AC=AB$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(3+i)-(1+i)=2$ et $c-a=(1+5i)-(1+i)=4i$.

**Étape 2 — Calculer le quotient et son module.**
Ainsi $\frac{c-a}{b-a}=\frac{4i}{2}=2i$, donc $\left|\frac{c-a}{b-a}\right|=|2i|=2$. On peut vérifier que $AC=|4i|=4$ et $AB=|2|=2$, d'où $AC/AB=2$. Le quotient est imaginaire pur.

**Étape 3 — Conclure.**
La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le quotient.**
On a $b-a=2$ et $c-a=(1+2i)-i=1+i$. Donc $\frac{c-a}{b-a}=\frac{1+i}{2}$.

**Étape 2 — Lire module et argument.**
Le module vaut $\left|\frac{1+i}{2}\right|=\frac{\sqrt2}{2}=\frac{AC}{AB}$ et l'argument vaut $\frac{\pi}{4}$. De plus $AC=|1+i|=\sqrt2$, $BC=|-1+i|=\sqrt2$ et $AB=2$. Comme $AC=BC$ et $AC^2+BC^2=2+2=4=AB^2$, le triangle est rectangle isocèle en $C$, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « le triangle $ABC$ est rectangle isocèle en $C$ ».`,
    r`**Étape 1 — Calculer les longueurs.**
On a $b-a=1+i$, donc $AB=\sqrt2$. On a $c-a=2i$, donc $AC=2$.

**Étape 2 — Calculer le quotient.**
Ainsi $\frac{c-a}{b-a}=\frac{2i}{1+i}=\frac{2i(1-i)}{2}=i(1-i)=1+i$. Son module vaut $\sqrt2$. On a donc $AC/AB=\sqrt2$, c'est-à-dire $AC=\sqrt2\,AB$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\left|\frac{c-a}{b-a}\right|=\sqrt2$, donc $AC=\sqrt2\,AB$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $b-a=2$, donc $AB=2$ : A est vraie. On a $c-a=4i$, donc $AC=4$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
Le quotient vaut $\frac{4i}{2}=2i$, donc $\left|\frac{c-a}{b-a}\right|=2$ : C est vraie. Son argument est $\frac{\pi}{2}$ et non $\frac{\pi}{4}$, donc l'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure $\frac{\pi}{2}$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB=2$ », la proposition B : « $AC=4$ » et la proposition C : « $\left|\frac{c-a}{b-a}\right|=2$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=1+i$ et $c-a=1-i$.

**Étape 2 — Calculer le quotient et son module.**
Ainsi $\frac{c-a}{b-a}=\frac{1-i}{1+i}=\frac{(1-i)^2}{(1+i)(1-i)}=\frac{1-2i+i^2}{2}=\frac{-2i}{2}=-i$. Son module vaut $|-i|=1$. On peut vérifier que $AB=|1+i|=\sqrt2$ et $AC=|1-i|=\sqrt2$, donc $AC/AB=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le quotient.**
On a $b-a=2-0=2$ et $c-a=1+i\sqrt3$. Donc $\frac{c-a}{b-a}=\frac{1+i\sqrt3}{2}=\frac12+i\frac{\sqrt3}{2}$.

**Étape 2 — Reconnaître module et argument.**
Ce nombre vaut $e^{i\pi/3}$ : son module est $1$ et son argument est $\frac{\pi}{3}$. Ainsi $AC=AB$ et l'angle en $A$ mesure $\frac{\pi}{3}$. Un triangle isocèle ayant un angle de $\frac{\pi}{3}$ est équilatéral, donc $BC=AB=2$. On peut vérifier que $c-b=-1+i\sqrt3$ a pour module $2$.

**Étape 3 — Conclure.**
La longueur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le quotient.**
On a $b-a=2$ et $c-a=1+i\sqrt3$, donc $\frac{c-a}{b-a}=\frac{1+i\sqrt3}{2}=e^{i\pi/3}$.

**Étape 2 — Interpréter module et argument.**
Le module vaut $1$, donc $AC=AB$. L'argument vaut $\frac{\pi}{3}$, donc l'angle $(\overrightarrow{AB};\overrightarrow{AC})$ mesure $\frac{\pi}{3}$. Un triangle isocèle avec un angle de $\frac{\pi}{3}$ est équilatéral, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « le triangle $ABC$ est équilatéral ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(3+i)-(1+i)=2$ et $c-a=(1+5i)-(1+i)=4i$.

**Étape 2 — Calculer le quotient et son argument.**
Ainsi $\frac{c-a}{b-a}=\frac{4i}{2}=2i$. Son argument vaut $\frac{\pi}{2}$ modulo $2\pi$. L'angle $(\overrightarrow{AB};\overrightarrow{AC})$ est donc droit : le triangle $ABC$ est rectangle en $A$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\frac{c-a}{b-a}=2i$ a pour argument $\frac{\pi}{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $c-b=(1+2i)-(2+i)=-1+i$, donc $BC=\sqrt2$ : A est vraie. On a $b-a=1+i$, donc $AB=\sqrt2=BC$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
On a $c-a=2i$, donc $AC=2$. Ainsi $AB^2+BC^2=2+2=4=AC^2$ : d'après la réciproque du théorème de Pythagore, le triangle est rectangle en $B$. Comme $AB=BC$, il est rectangle isocèle en $B$ : C est vraie. Enfin $AC=2$ est différent de $AB=\sqrt2$, donc le triangle n'est pas équilatéral : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $BC=\sqrt2$ », la proposition B : « $AB=BC$ » et la proposition C : « le triangle $ABC$ est rectangle isocèle en $B$ ».`,
    r`**Étape 1 — Calculer l'affixe de $\overrightarrow{BC}$.**
On a $c-b=(1+3i)-(3+i)=1+3i-3-i=-2+2i$.

**Étape 2 — Calculer le carré de la longueur.**
La longueur $BC$ est le module de $-2+2i$, donc $BC^2=(-2)^2+2^2=4+4=8$. On peut vérifier que $AB=2$ et $AC=2$, et que le quotient $\frac{c-a}{b-a}=i$ montre que le triangle est rectangle isocèle en $A$ : l'hypoténuse $BC$ vaut $2\sqrt2$, de carré $8$.

**Étape 3 — Conclure.**
La valeur cherchée est $8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
  ],
  "exp-complexes-geometrie-p5-s4": [
    r`**Étape 1 — Calculer le conjugué.**
Pour $z=1+i$, on a $\overline{z}=1-i$.

**Étape 2 — Déterminer son argument principal.**
Le nombre $1-i$ a pour module $\sqrt2$ et pour argument principal $-\frac{\pi}{4}$, car $\cos\left(-\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$ et $\sin\left(-\frac{\pi}{4}\right)=-\frac{\sqrt2}{2}$. Ainsi $\frac{4}{\pi}\arg(\overline{z})=\frac{4}{\pi}\times\left(-\frac{\pi}{4}\right)=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire $-z$ à l'aide d'un facteur d'argument $\pi$.**
Pour $z\ne0$, on a $-z=e^{i\pi}z$, car $e^{i\pi}=-1$.

**Étape 2 — Utiliser l'additivité des arguments.**
Ainsi $\arg(-z)\equiv\arg(e^{i\pi})+\arg(z)\equiv\pi+\arg(z)\pmod{2\pi}$. Cela correspond à la proposition C. La proposition D décrit le passage au conjugué et la proposition B correspond à la multiplication par $i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\arg(z)+\pi$ ».`,
    r`**Étape 1 — Calculer les arguments.**
Pour $z=1+i$, on a $\arg(z)\equiv\frac{\pi}{4}\pmod{2\pi}$. Son conjugué est $\overline{z}=1-i$, dont l'argument principal est $-\frac{\pi}{4}$.

**Étape 2 — Vérifier la relation.**
On a bien $\arg(\overline{z})=-\frac{\pi}{4}\equiv-\arg(z)\pmod{2\pi}$. C'est la règle générale $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\arg(1-i)=-\frac{\pi}{4}=-\arg(1+i)$.`,
    r`**Étape 1 — Calculer le produit.**
Pour $z=1+i$, on a $\overline{z}=1-i$. Donc $z\overline{z}=(1+i)(1-i)=1-i^2=1+1=2$.

**Étape 2 — Lire l'argument.**
Le nombre $2$ est un réel strictement positif. Son argument principal est donc $0$. On peut aussi utiliser $\arg(z)+\arg(\overline{z})=\frac{\pi}{4}-\frac{\pi}{4}=0$.

**Étape 3 — Conclure.**
L'argument principal cherché est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la règle du produit.**
Pour $z$ et $z'$ non nuls, on a $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$.

**Étape 2 — Identifier la proposition.**
Les arguments s'additionnent lors d'un produit, ce qui correspond à la proposition A. La proposition B correspond au quotient, la proposition C multiplierait les arguments entre eux et la proposition D donnerait l'argument de l'inverse du produit.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\arg(z)+\arg(z')$ ».`,
    r`**Étape 1 — Calculer $z^2$.**
On a $z^2=(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Lire l'argument principal.**
Le nombre $2i$ est sur l'axe imaginaire positif, son argument principal est donc $\frac{\pi}{2}$. On peut aussi écrire $\arg(z^2)\equiv2\arg(z)\equiv2\times\frac{\pi}{4}=\frac{\pi}{2}$. Ainsi $\frac{2}{\pi}\times\frac{\pi}{2}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Traduire la symétrie centrale.**
La symétrie centrale de centre $O$ envoie le point d'affixe $z$ sur le point d'affixe $-z$.

**Étape 2 — Calculer le nouvel argument.**
Or $-z=e^{i\pi}z$, donc $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$. La symétrie centrale ajoute donc $\pi$ à un argument, ce qui correspond à la proposition B. La proposition C décrit la symétrie par rapport à l'axe réel.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « ajouter $\pi$ ».`,
    r`**Étape 1 — Calculer l'argument de $z$.**
On a $|z|=\sqrt{(\sqrt3)^2+1^2}=\sqrt{3+1}=2$. De plus $\cos\theta=\frac{\sqrt3}{2}$ et $\sin\theta=\frac12$, donc $\arg(z)\equiv\frac{\pi}{6}\pmod{2\pi}$.

**Étape 2 — Passer au conjugué.**
Le conjugué est $\overline{z}=\sqrt3-i=2e^{-i\pi/6}$. Son argument est donc $-\frac{\pi}{6}$ modulo $2\pi$. On retrouve la règle $\arg(\overline{z})\equiv-\arg(z)$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\overline{z}=\sqrt3-i$ a pour argument $-\frac{\pi}{6}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : le conjugué change l'argument en son opposé. B est vraie : $-z=e^{i\pi}z$, donc l'argument augmente de $\pi$. C est vraie : les arguments s'additionnent pour un produit.

**Étape 2 — Réfuter D.**
D est fausse : $\arg(zz')$ est une somme d'arguments, pas un produit d'arguments. De plus $\arg(z)\arg(z')$ n'a pas de sens comme angle modulo $2\pi$.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$ », la proposition B : « $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$ » et la proposition C : « $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$ ».`,
    r`**Étape 1 — Utiliser l'additivité des arguments.**
Pour $z$ et $z'$ non nuls, on a $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$.

**Étape 2 — Calculer.**
Ainsi $\arg(zz')\equiv\frac{\pi}{6}+\frac{\pi}{3}\equiv\frac{\pi}{6}+\frac{2\pi}{6}\equiv\frac{3\pi}{6}\equiv\frac{\pi}{2}\pmod{2\pi}$. Cela correspond à la proposition D. Les propositions A, B et C ne correspondent pas à cette somme.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\pi}{2}$ ».`,
    r`**Étape 1 — Calculer le produit.**
On a $zz'=i\times(-1)=-i$.

**Étape 2 — Déterminer l'argument principal.**
Le nombre $-i$ est sur l'axe imaginaire négatif, son argument principal est donc $-\frac{\pi}{2}$. On peut vérifier par les arguments : $\arg(i)+\arg(-1)\equiv\frac{\pi}{2}+\pi\equiv\frac{3\pi}{2}\equiv-\frac{\pi}{2}\pmod{2\pi}$. Ainsi $\frac{2}{\pi}\times\left(-\frac{\pi}{2}\right)=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la règle de composition.**
Composer deux rotations de même centre $O$ et d'angles respectifs $\theta$ et $\theta'$ revient à additionner les angles : on obtient une rotation de centre $O$ et d'angle $\theta+\theta'$.

**Étape 2 — Calculer la somme.**
Ici $\theta=\frac{\pi}{3}$ et $\theta'=\frac{\pi}{6}$, donc $\theta+\theta'=\frac{\pi}{3}+\frac{\pi}{6}=\frac{2\pi}{6}+\frac{\pi}{6}=\frac{3\pi}{6}=\frac{\pi}{2}$. Cela correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\pi}{2}$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
Prenons $A(1)$, $B(1+i)$ et $C(1+2i)$. On a $b-a=i$ et $c-a=2i$.

**Étape 2 — Former le quotient.**
Ainsi $\frac{c-a}{b-a}=\frac{2i}{i}=2$. Ce quotient est un réel : son argument est $0$ modulo $2\pi$. Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont donc colinéaires et de même sens. Les points sont bien alignés, ce que l'on voit aussi car ils ont tous pour partie réelle $1$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\frac{c-a}{b-a}=2\in\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : la symétrie par rapport à l'axe réel transforme $z$ en $\overline{z}$ et $\arg(\overline{z})$ en $-\arg(z)$, donc les angles orientés en leurs opposés. B est vraie : la symétrie centrale envoie $z$ sur $-z$, d'argument $\arg(z)+\pi$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : les angles des rotations de même centre s'additionnent lors de la composition. D est fausse : on a $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$ et non $\arg(z)$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la symétrie par rapport à l'axe réel change un angle orienté en son opposé », la proposition B : « la symétrie centrale de centre $O$ ajoute $\pi$ à un argument » et la proposition C : « composer deux rotations de même centre d'angles $\theta$ et $\theta'$ donne une rotation d'angle $\theta+\theta'$ ».`,
    r`**Étape 1 — Calculer $z^4$.**
On a $z^2=(1+i)^2=2i$, donc $z^4=(2i)^2=4i^2=-4$.

**Étape 2 — Lire l'argument principal.**
Le nombre $-4$ est un réel strictement négatif, son argument principal est donc $\pi$. On peut aussi écrire $\arg(z^4)\equiv4\arg(z)\equiv4\times\frac{\pi}{4}\equiv\pi\pmod{2\pi}$. Ainsi $\frac{1}{\pi}\times\pi=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $z^5$.**
Pour $z=e^{i\pi/3}$, on a $z^5=e^{i5\pi/3}$.

**Étape 2 — Déterminer l'argument principal.**
Comme $\frac{5\pi}{3}>\pi$, on retire $2\pi$ : $\frac{5\pi}{3}-2\pi=-\frac{\pi}{3}$. L'argument principal de $z^5$ est donc $-\frac{\pi}{3}$. Ainsi $\frac{3}{\pi}\times\left(-\frac{\pi}{3}\right)=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Traduire l'alignement par les arguments.**
Les points $A$, $B$ et $C$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires. Cela équivaut à $\arg\left(\frac{c-a}{b-a}\right)\equiv0$ ou $\pi\pmod{2\pi}$.

**Étape 2 — Reconnaître un quotient réel.**
Un nombre complexe a pour argument $0$ ou $\pi$ modulo $2\pi$ si et seulement s'il est réel. Ainsi l'alignement équivaut à $\frac{c-a}{b-a}\in\mathbb{R}$, ce qui correspond à la proposition C. Un quotient imaginaire pur non nul donnerait un angle droit.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{c-a}{b-a}\in\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=1+i$ et $c-a=2+2i$.

**Étape 2 — Former le quotient.**
Ainsi $\frac{c-a}{b-a}=\frac{2+2i}{1+i}=\frac{2(1+i)}{1+i}=2$. Ce quotient est réel, son argument vaut $0$ modulo $2\pi$. Les vecteurs sont colinéaires, donc les points sont alignés. On peut vérifier que $B$ est le milieu de $[AC]$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\frac{c-a}{b-a}=2\in\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A.**
On a $b-a=1+i$ et $c-a=2+2i=2(1+i)$. Donc $\frac{c-a}{b-a}=2$ : A est vraie.

**Étape 2 — Vérifier B et C, réfuter D.**
Le quotient est réel, donc les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires : les points sont alignés, B est vraie. Son argument vaut $0$ modulo $2\pi$, donc C est vraie. Enfin trois points alignés ne forment pas un triangle équilatéral, donc D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{c-a}{b-a}=2$ », la proposition B : « les points $A$, $B$ et $C$ sont alignés » et la proposition C : « $\arg\left(\frac{c-a}{b-a}\right)\equiv0\pmod{2\pi}$ ».`,
    r`**Étape 1 — Utiliser l'additivité des arguments.**
Pour $z$ et $z'$ non nuls, on a $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$.

**Étape 2 — Calculer l'argument.**
Ici $\arg(zz')\equiv\frac{\pi}{4}+\frac{\pi}{3}\equiv\frac{3\pi}{12}+\frac{4\pi}{12}\equiv\frac{7\pi}{12}\pmod{2\pi}$. Comme $\frac{7\pi}{12}$ appartient à $]-\pi\,;\,\pi]$, c'est l'argument principal. Ainsi $\frac{12}{\pi}\times\frac{7\pi}{12}=7$.

**Étape 3 — Conclure.**
La valeur cherchée est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
  ],
  "exp-complexes-geometrie-p6-s0": [
    r`**Étape 1 — Interpréter l'argument du quotient.**
Pour $A$, $B$, $C$ distincts, les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont pour affixes respectives $b-a$ et $c-a$, tous deux non nuls. On a
$$\arg\left(\frac{c-a}{b-a}\right)\equiv\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\pmod{2\pi}.$$

**Étape 2 — Traduire la colinéarité.**
Les points $A$, $B$, $C$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, c'est-à-dire si l'angle $(\overrightarrow{AB}\,;\,\overrightarrow{AC})$ est congru à $0$ ou à $\pi$ modulo $\pi$. Cela équivaut à $\frac{c-a}{b-a}\in\mathbb{R}$, ce qui est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, avec $i\mathbb{R}$, caractérise l'orthogonalité et non l'alignement. La proposition C, de module $1$, exprime seulement $AC=AB$. La proposition D, en imposant un quotient positif, exclut le cas d'un angle de $\pi$, donc des points alignés de part et d'autre de $A$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{c-a}{b-a}\in\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(2+i)-1=1+i$ et $c-a=(4+3i)-1=3+3i$.

**Étape 2 — Calculer le quotient.**
On remarque que $3+3i=3(1+i)$. Donc
$$\frac{c-a}{b-a}=\frac{3+3i}{1+i}=\frac{3(1+i)}{1+i}=3.$$

**Étape 3 — Interpréter.**
Le quotient vaut $3$, qui est un nombre réel (et même positif). Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, donc les points $A$, $B$ et $C$ sont bien alignés, ce qui est cohérent avec l'énoncé.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Relier le quotient à un angle.**
Si $A$, $B$, $C$ sont distincts et alignés, alors $\frac{c-a}{b-a}$ est un réel non nul. Son signe dépend de l'orientation des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

**Étape 2 — Donner un exemple de quotient négatif.**
Prenons trois points alignés comme $A(0)$, $B(1)$ et $C(-2)$. Alors $b-a=1$ et $c-a=-2$, donc
$$\frac{c-a}{b-a}=\frac{-2}{1}=-2<0.$$
Les points sont pourtant bien alignés : les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont de sens opposés, l'angle vaut $\pi$.

**Étape 3 — Conclure.**
Le quotient peut donc être négatif, il suffit que les points $B$ et $C$ soient de part et d'autre de $A$ sur la droite commune. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=1+i$ et $c-a=x+3i$.

**Étape 2 — Calculer le quotient et séparer parties réelle et imaginaire.**
En multipliant numérateur et dénominateur par le conjugué $1-i$ de $1+i$ :
$$\frac{x+3i}{1+i}=\frac{(x+3i)(1-i)}{(1+i)(1-i)}=\frac{x+3+(3-x)i}{2}.$$
Le quotient est réel si et seulement si sa partie imaginaire est nulle, c'est-à-dire $\frac{3-x}{2}=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $x=3$. Pour $x=3$, le point $C$ a pour affixe $3+3i=3(1+i)$, donc $c-a=3(b-a)$ : les points $A$, $B$, $C$ sont bien alignés.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(1+i)-0=1+i$ et $c-a=(2+2i)-0=2+2i$.

**Étape 2 — Calculer le quotient.**
On remarque que $2+2i=2(1+i)$, donc
$$\frac{c-a}{b-a}=\frac{2+2i}{1+i}=2.$$

**Étape 3 — Comparer aux propositions.**
Le quotient vaut $2$, qui est réel : les points sont alignés. Cela correspond à la proposition A. Les propositions B et D donnent des quotients faux. La proposition C contredit le calcul. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Les points sont alignés et $\frac{c-a}{b-a}=2$. ».`,
    r`**Étape 1 — Identifier la droite $(AB)$.**
Les points $A(0)$ et $B(2)$ ont des affixes réelles : ils appartiennent à l'axe des abscisses, c'est-à-dire la droite d'équation $y=0$. Un point $D(d)$ est aligné avec $A$ et $B$ si et seulement si sa partie imaginaire est nulle, autrement dit si son affixe est réelle.

**Étape 2 — Tester chaque point.**
Pour $D(1+i)$, le quotient vaut $\frac{1+i}{2}$, non réel. Pour $D(3i)$, le quotient vaut $\frac{3i}{2}$, non réel. Pour $D(2+2i)$, le quotient vaut $\frac{2+2i}{2}=1+i$, non réel. Pour $D(5)$, le quotient vaut $\frac{5}{2}$, qui est réel.

**Étape 3 — Conclure.**
Seul le point $D(5)$ est aligné avec $A$ et $B$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $D(5)$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(1+2i)-i=1+i$ et $c-a=(4+5i)-i=4+4i$.

**Étape 2 — Calculer le quotient.**
On remarque que $4+4i=4(1+i)$. Ainsi
$$\frac{c-a}{b-a}=\frac{4+4i}{1+i}=\frac{4(1+i)}{1+i}=4.$$

**Étape 3 — Conclure et vérifier.**
Le quotient vaut $4$ : il est réel, donc les points $A$, $B$ et $C$ sont alignés. On peut vérifier que $c-a=4+4i=4(1+i)=4(b-a)$ : le vecteur $\overrightarrow{AC}$ est bien le quadruple de $\overrightarrow{AB}$. La valeur demandée est $4$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Calculer le quotient.**
Avec $a=0$, $b=1+i$ et $c=2+i$, on a
$$\frac{c-a}{b-a}=\frac{2+i}{1+i}.$$
En multipliant par le conjugué $1-i$ :
$$\frac{(2+i)(1-i)}{(1+i)(1-i)}=\frac{2-2i+i+1}{2}=\frac{3-i}{2}.$$

**Étape 2 — Vérifier si le quotient est réel.**
La partie imaginaire de $\frac{3-i}{2}$ vaut $-\frac{1}{2}\ne0$. Le quotient n'est donc pas réel.

**Étape 3 — Conclure.**
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ne sont pas colinéaires : les points ne sont pas alignés. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(2+3i)-(1+i)=1+2i$ et $c-a=(3+5i)-(1+i)=2+4i$.

**Étape 2 — Calculer le quotient.**
On remarque que $2+4i=2(1+2i)$. Donc
$$\frac{c-a}{b-a}=\frac{2+4i}{1+2i}=\frac{2(1+2i)}{1+2i}=2.$$

**Étape 3 — Interpréter.**
Le quotient vaut $2$, réel positif : les points $A$, $B$ et $C$ sont alignés, et $C$ est l'image de $A$ par la translation de vecteur $2\overrightarrow{AB}$. La valeur demandée est $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Tester la proposition A.**
Pour $A(0)$, $B(1+i)$ et $C(2+2i)$, on a $\frac{c-a}{b-a}=\frac{2+2i}{1+i}=2\in\mathbb{R}$. Les points sont alignés : la proposition A est vraie.

**Étape 2 — Tester la proposition B.**
Pour $D(2-i)$, on calcule $\frac{d-a}{b-a}=\frac{2-i}{1+i}=\frac{(2-i)(1-i)}{2}=\frac{2-2i-i-1}{2}=\frac{1-3i}{2}$. Ce quotient n'est pas réel : $D$ n'est pas aligné avec $A$ et $B$. La proposition B est fausse.

**Étape 3 — Tester les propositions C et D.**
Pour le point d'affixe $3+3i$, $\frac{3+3i}{1+i}=3\in\mathbb{R}$ : la proposition C est vraie. Pour le point d'affixe $i$, $\frac{i}{1+i}=\frac{i(1-i)}{2}=\frac{1+i}{2}\notin\mathbb{R}$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C(2+2i)$ est aligné avec $A$ et $B$. » et la proposition C : « Le point d'affixe $3+3i$ est aligné avec $A$ et $B$. ».`,
    r`**Étape 1 — Calculer le vecteur directeur.**
On a $b-a=(3+i)-(1+2i)=2-i$. Un point $C(c)$ est aligné avec $A$ et $B$ si et seulement si $c-a$ est un réel multiple de $2-i$.

**Étape 2 — Tester la proposition B.**
Pour $C(5)$, $c-a=5-(1+2i)=4-2i=2(2-i)$. Donc $\frac{c-a}{b-a}=2\in\mathbb{R}$ : les points sont alignés. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
Pour $C(4+4i)$, $c-a=3+2i$ et $\frac{3+2i}{2-i}=\frac{(3+2i)(2+i)}{5}=\frac{4+7i}{5}\notin\mathbb{R}$. Pour $C(i)$, $c-a=-1-i$ et le quotient n'est pas réel. Pour $C(1-2i)$, $c-a=-4i$ et $\frac{-4i}{2-i}=\frac{(-4i)(2+i)}{5}=\frac{4-8i}{5}\notin\mathbb{R}$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $C(5)$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(1+2i)-1=2i$ et $c-a=(x+4i)-1=(x-1)+4i$.

**Étape 2 — Calculer le quotient.**
En multipliant numérateur et dénominateur par $-i$ :
$$\frac{(x-1)+4i}{2i}=\frac{\bigl((x-1)+4i\bigr)(-i)}{2}=\frac{4-(x-1)i}{2}=2-\frac{x-1}{2}i.$$

**Étape 3 — Résoudre.**
Le quotient est réel si et seulement si sa partie imaginaire est nulle, c'est-à-dire $-\frac{x-1}{2}=0$, d'où $x=1$. Pour $x=1$, le point $C$ a pour affixe $1+4i$, qui appartient bien à la droite verticale $x=1$ passant par $A$ et $B$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(1+i)-1=i$ et $c-a=2i-1=-1+2i$.

**Étape 2 — Calculer le quotient.**
En multipliant par $-i$ :
$$\frac{c-a}{b-a}=\frac{-1+2i}{i}=\frac{(-1+2i)(-i)}{i(-i)}=i+2=2+i.$$

**Étape 3 — Conclure.**
Le quotient $2+i$ a une partie imaginaire non nulle : il n'est pas réel. Les points ne sont donc pas alignés, et l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(4+3i)-(2+i)=2+2i$ et $c-a=(8+yi)-(2+i)=6+(y-1)i$.

**Étape 2 — Écrire la condition de réalité du quotient.**
Le quotient $\frac{6+(y-1)i}{2+2i}$ est réel si et seulement si
$$\operatorname{Im}\left(\frac{6+(y-1)i}{2+2i}\right)=0.$$
En multipliant par le conjugué $2-2i$ :
$$(6+(y-1)i)(2-2i)=12-12i+2(y-1)i-2(y-1)i^2=(10+2y)+(2y-14)i.$$
La partie imaginaire du quotient vaut donc $\frac{2y-14}{8}$.

**Étape 3 — Résoudre et vérifier.**
On a $\frac{2y-14}{8}=0$, d'où $y=7$. Pour $y=7$, $c-a=6+6i=3(2+2i)$, donc le quotient vaut $3$ : les points sont bien alignés.

> **Conclusion.** On obtient $\boxed{7}$.`,
    r`**Étape 1 — Identifier la droite $(AB)$.**
On a $A(1+i)$ et $B(2+2i)$. Le vecteur $\overrightarrow{AB}$ a pour affixe $1+i$. La droite $(AB)$ est donc la droite d'équation $y=x$, qui passe par l'origine $O$ car $A$ et $B$ ont des affixes de la forme $t(1+i)$.

**Étape 2 — Vérifier les points alignés.**
Pour $C(4+4i)$, le quotient vaut $\frac{4+4i-(1+i)}{1+i}=\frac{3+3i}{1+i}=3\in\mathbb{R}$ : $C$ est aligné. Pour $D(-1-i)$, $\frac{-2-2i}{1+i}=-2\in\mathbb{R}$ : $D$ est aligné. Pour $E(0)$, $\frac{-1-i}{1+i}=-1\in\mathbb{R}$ : $E$ est aligné.

**Étape 3 — Écarter le point $F$.**
Pour $F(2i)$, $f-a=2i-(1+i)=-1+i$, donc $\frac{f-a}{b-a}=\frac{-1+i}{1+i}=\frac{(-1+i)(1-i)}{2}=\frac{2i}{2}=i\notin\mathbb{R}$. Le point $F$ n'est pas aligné avec $A$ et $B$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point $C(4+4i)$ est aligné avec $A$ et $B$. », la proposition B : « Le point $D(-1-i)$ est aligné avec $A$ et $B$. » et la proposition C : « Le point $E(0)$ est aligné avec $A$ et $B$. ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(3-i)-(1+i)=2-2i$ et $c-a=(x+2i)-(1+i)=(x-1)+i$.

**Étape 2 — Calculer le quotient.**
En multipliant numérateur et dénominateur par $2+2i$, de module au carré $8$ :
$$\frac{(x-1)+i}{2-2i}=\frac{\bigl((x-1)+i\bigr)(2+2i)}{8}.$$
Le numérateur vaut $2(x-1)+2(x-1)i+2i+2i^2=(2x-4)+(2x)i$. Donc
$$\frac{c-a}{b-a}=\frac{x-2}{4}+\frac{x}{4}i.$$

**Étape 3 — Annuler la partie imaginaire.**
Le quotient est réel si et seulement si $\frac{x}{4}=0$, soit $x=0$. Pour $x=0$, $C(2i)$ et $\frac{c-a}{b-a}=-\frac12\in\mathbb{R}$ : les points sont alignés. La proposition C est correcte ; avec $x=2$, la partie imaginaire vaut $\frac12$, avec $x=-2$ elle vaut $-\frac12$, avec $x=4$ elle vaut $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $x=0$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(4+3i)-(1+2i)=3+i$ et $c-a=(7+yi)-(1+2i)=6+(y-2)i$.

**Étape 2 — Traduire la condition de colinéarité.**
Deux vecteurs d'affixes $u=3+i$ et $v=6+(y-2)i$ sont colinéaires si et seulement si leur déterminant est nul :
$$3(y-2)-1\times6=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $3y-6-6=0$, soit $3y=12$, donc $y=4$. Pour $y=4$, $c-a=6+2i=2(3+i)$, donc le quotient vaut $2$ : les points $A$, $B$ et $C$ sont bien alignés.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(3+2i)-(1+i)=2+i$ et $c-a=(7+4i)-(1+i)=6+3i$.

**Étape 2 — Comparer les deux vecteurs.**
On remarque que $6+3i=3(2+i)$. Ainsi
$$\frac{c-a}{b-a}=\frac{3(2+i)}{2+i}=3.$$

**Étape 3 — Conclure.**
Le quotient vaut $3$, qui est réel : les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires et les points $A$, $B$, $C$ sont alignés. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(5-2i)-(2+i)=3-3i$ et $c-a=(6+mi)-(2+i)=4+(m-1)i$.

**Étape 2 — Écrire la condition de colinéarité.**
Les vecteurs d'affixes $b-a$ et $c-a$ sont colinéaires si et seulement si
$$\det\begin{pmatrix}3 & 4\\ -3 & m-1\end{pmatrix}=0,$$
c'est-à-dire $3(m-1)-(-3)\times4=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $3m-3+12=0$, soit $3m+9=0$, d'où $m=-3$. Pour $m=-3$, $c-a=4-4i=\frac{4}{3}(3-3i)$, donc le quotient vaut $\frac{4}{3}$ : les points sont alignés.

> **Conclusion.** On obtient $\boxed{-3}$.`,
    r`**Étape 1 — Écrire la condition d'alignement.**
Pour $A(1+i)$ et $B(3+2i)$, on a $b-a=2+i$. Un point $M(m)$ est aligné avec $A$ et $B$ si et seulement si $\frac{m-a}{b-a}\in\mathbb{R}$.

**Étape 2 — Vérifier les propositions A et B.**
Pour $C(5+3i)$, $c-a=4+2i=2(2+i)$, donc le quotient vaut $2\in\mathbb{R}$ : la proposition A est vraie. Pour $D(-1)$, $d-a=-2-i=-(2+i)$, donc le quotient vaut $-1\in\mathbb{R}$ : la proposition B est vraie.

**Étape 3 — Écarter les propositions C et D.**
Pour $E(4+2i)$, $e-a=3+i$ et $\frac{3+i}{2+i}=\frac{(3+i)(2-i)}{5}=\frac{7-i}{5}\notin\mathbb{R}$ : la proposition C est fausse. Pour $F(1+2i)$, $f-a=i$ et $\frac{i}{2+i}=\frac{i(2-i)}{5}=\frac{1+2i}{5}\notin\mathbb{R}$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point $C(5+3i)$ est aligné avec $A$ et $B$. » et la proposition B : « Le point $D(-1)$ est aligné avec $A$ et $B$. ».`,
  ],
  "exp-complexes-geometrie-p6-s1": [
    r`**Étape 1 — Relier le quotient à l'angle.**
Pour $A$, $B$, $C$ distincts, on a
$$\arg\left(\frac{c-a}{b-a}\right)\equiv\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\pmod{2\pi}.$$
Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si cet angle est congru à $\frac{\pi}{2}$ modulo $\pi$.

**Étape 2 — Traduire avec le quotient.**
Un nombre complexe non nul a pour argument $\frac{\pi}{2}$ modulo $\pi$ si et seulement s'il est imaginaire pur non nul, c'est-à-dire s'il appartient à $i\mathbb{R}^*$. Comme $c\ne a$, le quotient $\frac{c-a}{b-a}$ n'est jamais nul et la condition s'écrit simplement $\frac{c-a}{b-a}\in i\mathbb{R}$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $\frac{c-a}{b-a}\in\mathbb{R}$, caractérise l'alignement. La proposition C, de module $1$, exprime l'égalité $AB=AC$. La proposition D, avec une partie imaginaire nulle, signifie que le quotient est réel, donc encore un alignement. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{c-a}{b-a}\in i\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=3-1=2$ et $c-a=(1+4i)-1=4i$.

**Étape 2 — Calculer le quotient.**
Ainsi
$$\frac{c-a}{b-a}=\frac{4i}{2}=2i.$$

**Étape 3 — Lire la partie imaginaire et contrôler.**
Le quotient vaut $2i$ : il est bien imaginaire pur non nul, ce qui confirme que $(AB)\perp(AC)$. Sa partie imaginaire est $2$. On peut contrôler géométriquement : $\overrightarrow{AB}$ a pour coordonnées $(2\,;\,0)$ et $\overrightarrow{AC}$ a pour coordonnées $(0\,;\,4)$, leur produit scalaire vaut $2\times0+0\times4=0$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Appliquer le théorème.**
Si $(AB)$ et $(AC)$ sont perpendiculaires, alors l'angle $(\overrightarrow{AB}\,;\,\overrightarrow{AC})$ est congru à $\frac{\pi}{2}$ modulo $\pi$. Or
$$\arg\left(\frac{c-a}{b-a}\right)\equiv\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\pmod{2\pi}.$$

**Étape 2 — Identifier la nature du quotient.**
Un nombre complexe dont l'argument vaut $\frac{\pi}{2}$ modulo $\pi$ est imaginaire pur. De plus, comme $A$ et $C$ sont distincts, $c-a\ne0$, et comme $A$ et $B$ sont distincts, $b-a\ne0$ : le quotient est donc non nul.

**Étape 3 — Conclure.**
Le quotient $\frac{c-a}{b-a}$ appartient à $i\mathbb{R}^*$ : c'est un imaginaire pur non nul. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=2+i$ et $c-a=x+2i$.

**Étape 2 — Calculer le quotient.**
En multipliant numérateur et dénominateur par $2-i$ :
$$\frac{c-a}{b-a}=\frac{(x+2i)(2-i)}{(2+i)(2-i)}=\frac{2x-xi+4i-2i^2}{5}=\frac{2x+2+(4-x)i}{5}.$$

**Étape 3 — Écrire la condition d'orthogonalité.**
Par le théorème, $(AB)\perp(AC)$ si et seulement si la partie réelle du quotient est nulle :
$$\frac{2x+2}{5}=0\iff x=-1.$$
Pour $x=-1$, le quotient vaut $\frac{0+5i}{5}=i$, imaginaire pur non nul. La valeur cherchée est $-1$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=2-0=2$ et $c-a=i-0=i$.

**Étape 2 — Calculer le quotient.**
Le quotient vaut
$$\frac{c-a}{b-a}=\frac{i}{2}=\frac{1}{2}i.$$
C'est un imaginaire pur non nul : les droites $(AB)$ et $(AC)$ sont perpendiculaires en $A$.

**Étape 3 — Comparer aux propositions.**
La proposition A indique le bon quotient $\frac{i}{2}$. La proposition B donne un quotient $2i$ incorrect, la proposition C contredit l'orthogonalité, et la proposition D donne le signe opposé. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(AB)\perp(AC)$ et $\frac{c-a}{b-a}=\frac{i}{2}$ ».`,
    r`**Étape 1 — Rappeler le critère.**
Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $\frac{c-a}{b-a}$ est imaginaire pur non nul.

**Étape 2 — Tester chaque quotient.**
Le quotient $3$ est réel non nul : il correspond à un alignement. Le quotient $-1$ est réel non nul : il correspond aussi à un alignement. Le quotient $1+i$ a une partie réelle égale à $1$ et une partie imaginaire égale à $1$ : il n'est pas imaginaire pur. Le quotient $-2i$ a une partie réelle nulle et est non nul : c'est un imaginaire pur.

**Étape 3 — Conclure.**
Seul le quotient $-2i$ correspond à des droites perpendiculaires en $A$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{c-a}{b-a}=-2i$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(3+2i)-(1+i)=2+i$ et $c-a=3i-(1+i)=-1+2i$.

**Étape 2 — Calculer le quotient.**
En multipliant par $2-i$ :
$$\frac{-1+2i}{2+i}=\frac{(-1+2i)(2-i)}{(2+i)(2-i)}=\frac{-2+i+4i+2}{5}=\frac{5i}{5}=i.$$

**Étape 3 — Lire la partie imaginaire.**
Le quotient vaut $i$, donc sa partie imaginaire vaut $1$. On vérifie au passage qu'il est imaginaire pur, donc que le triangle est bien rectangle en $A$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Utiliser le critère de l'énoncé.**
On suppose $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$. Le quotient $\frac{c-a}{b-a}$ est donc imaginaire pur, c'est-à-dire de la forme $iy$ avec $y$ réel.

**Étape 2 — Utiliser les points distincts.**
Comme $A$ et $C$ sont distincts, $c-a\ne0$. Comme $b-a\ne0$, le quotient n'est pas nul, donc $y\ne0$. Ainsi $\frac{c-a}{b-a}\in i\mathbb{R}^*$.

**Étape 3 — Conclure par le théorème.**
Le quotient étant imaginaire pur non nul, l'argument de l'angle $(\overrightarrow{AB}\,;\,\overrightarrow{AC})$ vaut $\frac{\pi}{2}$ modulo $\pi$, ce qui signifie que les droites $(AB)$ et $(AC)$ sont perpendiculaires. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=1+i$ et $c-a=y+2i$.

**Étape 2 — Calculer le quotient.**
En multipliant par $1-i$ :
$$\frac{c-a}{b-a}=\frac{(y+2i)(1-i)}{(1+i)(1-i)}=\frac{y-yi+2i-2i^2}{2}=\frac{y+2+(2-y)i}{2}.$$

**Étape 3 — Annuler la partie réelle.**
Par le théorème, $(AB)\perp(AC)$ si et seulement si $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$, c'est-à-dire $\frac{y+2}{2}=0$, soit $y=-2$. Pour $y=-2$, le quotient vaut $\frac{4i}{2}=2i$, imaginaire pur non nul.

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Calculer le quotient.**
Pour $A(0)$, $B(1+i)$ et $C(1-i)$, on a
$$\frac{c-a}{b-a}=\frac{1-i}{1+i}=\frac{(1-i)^2}{(1+i)(1-i)}=\frac{1-2i+i^2}{2}=\frac{-2i}{2}=-i.$$

**Étape 2 — Interpréter le résultat.**
Le quotient vaut $-i$, qui est imaginaire pur non nul. Les droites $(AB)$ et $(AC)$ sont donc perpendiculaires : le triangle $ABC$ est rectangle en $A$. Les propositions A, B et C sont vraies.

**Étape 3 — Écarter la proposition D.**
Le nombre $-i$ n'est pas réel, donc la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(AB)\perp(AC)$ », la proposition B : « $\frac{c-a}{b-a}=-i$ » et la proposition C : « Le triangle $ABC$ est rectangle en $A$. ».`,
    r`**Étape 1 — Relier le quotient au produit scalaire.**
On sait que
$$\frac{c-a}{b-a}=\frac{(c-a)\overline{(b-a)}}{|b-a|^2}.$$
Le dénominateur $|b-a|^2$ est un réel strictement positif, donc la partie réelle du quotient a le même signe que celle du numérateur.

**Étape 2 — Interpréter le numérateur.**
Pour $u=c-a$ et $v=b-a$, le nombre $\operatorname{Re}\bigl(u\overline{v}\bigr)$ est le produit scalaire des vecteurs $\overrightarrow{AC}$ et $\overrightarrow{AB}$. Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si ce produit scalaire est nul.

**Étape 3 — Écarter les autres propositions.**
Les propositions A et B font intervenir la partie imaginaire ou la réalité de $(c-a)\overline{(b-a)}$, ce qui correspond à la colinéarité et non à l'orthogonalité. La proposition C utilise $(c-a)(b-a)$ sans conjugué, qui ne donne pas le produit scalaire. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\operatorname{Re}\bigl((c-a)\overline{(b-a)}\bigr)=0$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(4+3i)-(1+2i)=3+i$ et $c-a=(-1+8i)-(1+2i)=-2+6i$.

**Étape 2 — Calculer le quotient.**
En multipliant par $3-i$ :
$$\frac{-2+6i}{3+i}=\frac{(-2+6i)(3-i)}{(3+i)(3-i)}=\frac{-6+2i+18i+6}{10}=\frac{20i}{10}=2i.$$

**Étape 3 — Lire la partie imaginaire.**
Le quotient vaut $2i$, donc $\operatorname{Im}\left(\frac{c-a}{b-a}\right)=2$. Le quotient est imaginaire pur non nul, donc les droites $(AB)$ et $(AC)$ sont bien perpendiculaires.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Interpréter le module $1$.**
On a $\left|\frac{c-a}{b-a}\right|=1$ si et seulement si $|c-a|=|b-a|$, c'est-à-dire $AC=AB$. Cette condition caractérise un triangle isocèle en $A$, et non un angle droit.

**Étape 2 — Donner un contre-exemple.**
Prenons $A(0)$, $B(1)$ et $C=e^{i\pi/4}=\frac{\sqrt2}{2}+\frac{\sqrt2}{2}i$. Alors $|c-a|=1=|b-a|$, donc le module vaut $1$. En revanche, le quotient vaut $e^{i\pi/4}$, dont la partie réelle est $\frac{\sqrt2}{2}\ne0$ : les droites ne sont pas perpendiculaires.

**Étape 3 — Conclure.**
Le critère d'orthogonalité est $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$ ou $\frac{c-a}{b-a}\in i\mathbb{R}^*$, et non le module $1$. L'équivalence affirmée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(3+2i)-(1+i)=2+i$ et $c-a=(x+5i)-(1+i)=(x-1)+4i$.

**Étape 2 — Écrire la condition d'orthogonalité avec le produit scalaire.**
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont pour coordonnées $(2\,;\,1)$ et $(x-1\,;\,4)$. Ils sont orthogonaux si et seulement si
$$2(x-1)+1\times4=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $2x-2+4=0$, soit $2x+2=0$, donc $x=-1$. Pour $x=-1$, le quotient vaut $\frac{-2+4i}{2+i}=\frac{(-2+4i)(2-i)}{5}=\frac{10i}{5}=2i$, bien imaginaire pur.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Calculer le vecteur $\overrightarrow{AB}$.**
Pour $A(i)$ et $B(2+i)$, on a $b-a=2$. Les droites $(AB)$ et $(AC)$ sont perpendiculaires en $A$ si et seulement si $\frac{c-a}{b-a}=\frac{c-a}{2}$ est imaginaire pur non nul, c'est-à-dire si $c-a$ est imaginaire pur non nul.

**Étape 2 — Tester les propositions A et B.**
Pour $C(2i)$, $c-a=2i-i=i$, donc $\frac{c-a}{b-a}=\frac{i}{2}\in i\mathbb{R}^*$ : la proposition A est vraie. Pour $C(-3i)$, $c-a=-3i-i=-4i$, donc $\frac{c-a}{b-a}=-2i\in i\mathbb{R}^*$ : la proposition B est vraie.

**Étape 3 — Écarter les propositions C et D.**
Pour $C(2+2i)$, $c-a=2+2i-i=2+i$, donc $\frac{c-a}{b-a}=1+\frac{i}{2}$, qui a une partie réelle non nulle : la proposition C est fausse. Pour $C(1+i)$, $c-a=1$, donc $\frac{c-a}{b-a}=\frac{1}{2}\in\mathbb{R}$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point $C(2i)$ donne $(AB)\perp(AC)$. » et la proposition B : « Le point $C(-3i)$ donne $(AB)\perp(AC)$. ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(4+2i)-(1+2i)=3$ et $c-a=(1+5i)-(1+2i)=3i$.

**Étape 2 — Calculer le quotient.**
Ainsi
$$\frac{c-a}{b-a}=\frac{3i}{3}=i.$$
C'est un imaginaire pur non nul, donc $(AB)\perp(AC)$.

**Étape 3 — Comparer aux propositions.**
Le quotient vaut $i$, ce qui correspond à la proposition C. Les valeurs $-i$, $1$ et $3i$ sont incorrectes : respectivement signe opposé, quotient réel et facteur $3$ en trop. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $i$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $b-a=(5+2i)-(2+i)=3+i$ et $c-a=(x+4i)-(2+i)=(x-2)+3i$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont pour coordonnées $(3\,;\,1)$ et $(x-2\,;\,3)$. Leur produit scalaire vaut
$$3(x-2)+1\times3=3x-3.$$
Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $3x-3=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $x=1$. Pour $x=1$, $c-a=-1+3i$ et
$$\frac{c-a}{b-a}=\frac{-1+3i}{3+i}=\frac{(-1+3i)(3-i)}{10}=\frac{10i}{10}=i,$$
ce qui confirme l'orthogonalité.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Utiliser le critère sans quotient.**
On rappelle que $\operatorname{Re}\bigl((c-a)\overline{(b-a)}\bigr)$ est le produit scalaire des vecteurs $\overrightarrow{AC}$ et $\overrightarrow{AB}$.

**Étape 2 — Traduire l'hypothèse.**
Si les droites $(AB)$ et $(AC)$ sont perpendiculaires, alors les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux, donc leur produit scalaire est nul :
$$\operatorname{Re}\bigl((c-a)\overline{(b-a)}\bigr)=0.$$

**Étape 3 — Conclure.**
Cette égalité est équivalente à $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$ car $|b-a|^2>0$. L'implication affirmée est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les vecteurs issus de $B$.**
Le triangle est rectangle en $B$ si et seulement si les droites $(BA)$ et $(BC)$ sont perpendiculaires. On a $a-b=(1+i)-(3+2i)=-2-i$ et $c-b=(5+yi)-(3+2i)=2+(y-2)i$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Le produit scalaire de $\overrightarrow{BA}$ et $\overrightarrow{BC}$ vaut
$$(-2)\times2+(-1)\times(y-2)=-4-y+2=-y-2.$$
Il est nul si et seulement si $y=-2$.

**Étape 3 — Vérifier avec le quotient.**
Pour $y=-2$, $c-b=2-4i$, et
$$\frac{a-b}{c-b}=\frac{-2-i}{2-4i}=\frac{(-2-i)(2+4i)}{20}=\frac{-4-8i-2i+4}{20}=-\frac{i}{2},$$
qui est imaginaire pur non nul : le triangle est bien rectangle en $B$.

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Calculer les vecteurs et le quotient.**
Pour $A(1+2i)$, $B(4+2i)$ et $C(1+5i)$, on a $b-a=3$ et $c-a=3i$, donc
$$\frac{c-a}{b-a}=\frac{3i}{3}=i.$$
La proposition B est vraie et la proposition D est fausse, car $i\notin\mathbb{R}$.

**Étape 2 — Vérifier l'orthogonalité.**
Le quotient $i$ est imaginaire pur non nul, donc $(AB)\perp(AC)$ : la proposition A est vraie. On pouvait aussi le voir directement : $(AB)$ est horizontale et $(AC)$ est verticale.

**Étape 3 — Vérifier le caractère isocèle.**
On a $AB=|b-a|=3$ et $AC=|c-a|=|3i|=3$. Ainsi $AB=AC$ : le triangle $ABC$ est isocèle en $A$. La proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(AB)\perp(AC)$ », la proposition B : « $\frac{c-a}{b-a}=i$ » et la proposition C : « Le triangle $ABC$ est isocèle en $A$. ».`,
  ],
  "exp-complexes-geometrie-p6-s2": [
    r`**Étape 1 — Interpréter le quotient.**
Le quotient $\frac{d-c}{b-a}$ a pour argument l'angle $(\overrightarrow{AB}\,;\,\overrightarrow{CD})$ modulo $2\pi$, car $b-a$ et $d-c$ sont les affixes des vecteurs directeurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$.

**Étape 2 — Traduire la perpendicularité.**
Les droites $(AB)$ et $(CD)$ sont perpendiculaires si et seulement si cet angle est congru à $\frac{\pi}{2}$ modulo $\pi$. Cela signifie que le quotient, qui est non nul car $C\ne D$ et $A\ne B$, est imaginaire pur non nul : $\frac{d-c}{b-a}\in i\mathbb{R}^*$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, avec $\mathbb{R}^*$, caractérise le parallélisme. La proposition C, avec $\mathbb{R}$, donne encore le parallélisme (le quotient n'est jamais nul). La proposition D, de module $1$, exprime l'égalité $CD=AB$ et non une relation angulaire. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{d-c}{b-a}\in i\mathbb{R}^*$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs directeurs.**
On a $b-a=1+i$ et $d-c=(-1+2i)-1=-2+2i$.

**Étape 2 — Calculer le quotient.**
En multipliant par le conjugué $1-i$ :
$$\frac{d-c}{b-a}=\frac{(-2+2i)(1-i)}{(1+i)(1-i)}=\frac{-2+2i+2i-2i^2}{2}=\frac{4i}{2}=2i.$$

**Étape 3 — Lire la partie imaginaire.**
Le quotient vaut $2i$ : il est imaginaire pur non nul, ce qui confirme que les droites $(AB)$ et $(CD)$ sont perpendiculaires. Sa partie imaginaire est $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Écrire le critère de parallélisme.**
Les droites $(AB)$ et $(CD)$ sont parallèles si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires, c'est-à-dire si $\frac{d-c}{b-a}\in\mathbb{R}$.

**Étape 2 — Utiliser les points distincts.**
Comme $C\ne D$, on a $d-c\ne0$. Comme $A\ne B$, on a $b-a\ne0$. Le quotient $\frac{d-c}{b-a}$ n'est donc jamais nul : il appartient à $\mathbb{R}$ si et seulement s'il appartient à $\mathbb{R}^*$.

**Étape 3 — Conclure.**
Si les droites sont parallèles, alors $\frac{d-c}{b-a}\in\mathbb{R}^*$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs directeurs.**
On a $b-a=2+i$ et $d-c=(x+3i)-(1+i)=(x-1)+2i$.

**Étape 2 — Écrire la condition de parallélisme.**
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires si et seulement si leur déterminant est nul :
$$2\times2-1\times(x-1)=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $4-x+1=0$, soit $x=5$. Pour $x=5$, $d-c=4+2i=2(2+i)$ et le quotient vaut $2\in\mathbb{R}$ : les droites sont bien parallèles.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs directeurs.**
On a $b-a=2-0=2$ et $d-c=2i-i=i$.

**Étape 2 — Calculer le quotient.**
Le quotient vaut
$$\frac{d-c}{b-a}=\frac{i}{2}=\frac{1}{2}i.$$
C'est un imaginaire pur non nul : les droites $(AB)$ et $(CD)$ sont perpendiculaires.

**Étape 3 — Comparer aux propositions.**
La proposition A donne le bon quotient $\frac{i}{2}$. La proposition B est fausse car le quotient n'est pas réel. La proposition C donne un quotient $2i$ incorrect. La proposition D contredit l'orthogonalité. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Les droites $(AB)$ et $(CD)$ sont perpendiculaires et $\frac{d-c}{b-a}=\frac{i}{2}$. ».`,
    r`**Étape 1 — Rappeler le critère de parallélisme.**
Les droites $(AB)$ et $(CD)$ sont parallèles si et seulement si $\frac{d-c}{b-a}\in\mathbb{R}$. Comme $d-c\ne0$ et $b-a\ne0$, ce quotient est non nul.

**Étape 2 — Repérer la proposition correcte.**
La condition équivaut donc à $\frac{d-c}{b-a}\in\mathbb{R}^*$, qui est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A, avec $i\mathbb{R}^*$, caractérise l'orthogonalité. La proposition B, de module $1$, exprime l'égalité des longueurs $CD=AB$. La proposition C, avec $\mathbb{R}^+$, n'accepte que les quotients positifs : elle exclut le cas où $\overrightarrow{CD}$ est de sens opposé à $\overrightarrow{AB}$, pourtant parallèle. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{d-c}{b-a}\in\mathbb{R}^*$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs directeurs.**
On a $b-a=(3+i)-1=2+i$ et $d-c=(x+2i)-0=x+2i$.

**Étape 2 — Écrire la condition de parallélisme.**
Les vecteurs de coordonnées $(2\,;\,1)$ et $(x\,;\,2)$ sont colinéaires si et seulement si
$$2\times2-1\times x=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $4-x=0$, donc $x=4$. Pour $x=4$, $d-c=4+2i=2(2+i)$, le quotient vaut $2$ et les droites $(AB)$ et $(CD)$ sont bien parallèles.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Interpréter le membre de gauche.**
Pour deux complexes $u=d-c$ et $v=b-a$, on sait que $\operatorname{Re}(u\overline{v})$ est le produit scalaire des vecteurs de coordonnées respectives $u$ et $v$, c'est-à-dire des vecteurs directeurs $\overrightarrow{CD}$ et $\overrightarrow{AB}$.

**Étape 2 — Traduire l'orthogonalité.**
Les droites $(AB)$ et $(CD)$ sont perpendiculaires si et seulement si leurs vecteurs directeurs sont orthogonaux, c'est-à-dire si leur produit scalaire est nul :
$$\operatorname{Re}\bigl((d-c)\overline{(b-a)}\bigr)=0.$$

**Étape 3 — Conclure.**
Cette condition est bien équivalente à la perpendicularité (les vecteurs directeurs étant non nuls). L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs directeurs.**
On a $b-a=2$ et $d-c=(x+3i)-(1+i)=(x-1)+2i$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Les vecteurs $\overrightarrow{AB}$ de coordonnées $(2\,;\,0)$ et $\overrightarrow{CD}$ de coordonnées $(x-1\,;\,2)$ sont orthogonaux si et seulement si leur produit scalaire est nul :
$$2(x-1)+0\times2=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $x-1=0$, donc $x=1$. Pour $x=1$, $d-c=2i$ et le quotient vaut $\frac{2i}{2}=i$, imaginaire pur non nul : les droites sont bien perpendiculaires.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Calculer le vecteur directeur de $(AB)$.**
On a $b-a=(1+i)-0=1+i$.

**Étape 2 — Vérifier les propositions A et B.**
Pour $C(1)$ et $D(2+i)$, $d-c=(2+i)-1=1+i=b-a$, donc le quotient vaut $1\in\mathbb{R}^*$ : $(AB)\parallel(CD)$, la proposition A est vraie. Pour $C(i)$ et $D(-1+2i)$, $d-c=(-1+2i)-i=-1+i=i(1+i)$, donc le quotient vaut $i\in i\mathbb{R}^*$ : $(AB)\perp(CD)$, la proposition B est vraie.

**Étape 3 — Écarter les propositions C et D.**
Pour $C(1)$ et $D(2+2i)$, $d-c=1+2i$ et $\frac{1+2i}{1+i}=\frac{(1+2i)(1-i)}{2}=\frac{3+i}{2}\notin\mathbb{R}$ : la proposition C est fausse. Pour $C(2)$ et $D(2+2i)$, $d-c=2i$ et $\frac{2i}{1+i}=\frac{2i(1-i)}{2}=1+i\notin i\mathbb{R}$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C(1)$ et $D(2+i)$ donnent $(AB)\parallel(CD)$. » et la proposition B : « $C(i)$ et $D(-1+2i)$ donnent $(AB)\perp(CD)$. ».`,
    r`**Étape 1 — Calculer le vecteur directeur de $(AB)$.**
On a $b-a=(3+2i)-(1+i)=2+i$. Pour $C(0)$, on a $d-c=d$.

**Étape 2 — Tester la proposition C.**
Pour $D(-1+2i)$, $d-c=-1+2i=i(2+i)$ : en effet $i(2+i)=2i-1$. Donc
$$\frac{d-c}{b-a}=\frac{i(2+i)}{2+i}=i\in i\mathbb{R}^*.$$
Les droites $(AB)$ et $(CD)$ sont perpendiculaires : la proposition C est correcte.

**Étape 3 — Écarter les autres propositions.**
Pour $D(4+2i)$, $d-c=4+2i=2(2+i)$, quotient $2\in\mathbb{R}$ : droites parallèles, pas perpendiculaires. Pour $D(1+i)$, $\frac{1+i}{2+i}=\frac{(1+i)(2-i)}{5}=\frac{3+i}{5}\notin i\mathbb{R}$. Pour $D(-2+i)$, $\frac{-2+i}{2+i}=\frac{(-2+i)(2-i)}{5}=\frac{-3+4i}{5}\notin i\mathbb{R}$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $D(-1+2i)$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs directeurs.**
On a $b-a=(4+2i)-(1+i)=3+i$ et $d-c=(3+yi)-(1+i)=2+(y-1)i$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Les vecteurs $\overrightarrow{AB}$ de coordonnées $(3\,;\,1)$ et $\overrightarrow{CD}$ de coordonnées $(2\,;\,y-1)$ sont orthogonaux si et seulement si
$$3\times2+1\times(y-1)=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $6+y-1=0$, soit $y=-5$. Pour $y=-5$, $d-c=2-6i$ et
$$\frac{d-c}{b-a}=\frac{2-6i}{3+i}=\frac{(2-6i)(3-i)}{10}=\frac{6-2i-18i-6}{10}=-2i,$$
imaginaire pur non nul : la perpendicularité est confirmée.

> **Conclusion.** On obtient $\boxed{-5}$.`,
    r`**Étape 1 — Rappeler le critère.**
Les droites $(AB)$ et $(CD)$ sont parallèles si et seulement si $\frac{d-c}{b-a}\in\mathbb{R}^*$, c'est-à-dire si le quotient est un réel non nul.

**Étape 2 — Examiner le signe.**
Un réel non nul peut être positif ou négatif. Un quotient négatif correspond à des vecteurs directeurs de sens opposés, ce qui donne encore des droites parallèles.

**Étape 3 — Donner un contre-exemple.**
Prenons $A(0)$, $B(1)$, $C(0)$ et $D(-2)$. Alors $b-a=1$ et $d-c=-2$, donc
$$\frac{d-c}{b-a}=-2<0.$$
Les droites $(AB)$ et $(CD)$ sont pourtant toutes deux confondues avec l'axe réel, donc parallèles. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs directeurs.**
On a $b-a=(5+3i)-(2+i)=3+2i$ et $d-c=(x+4i)-1=(x-1)+4i$.

**Étape 2 — Écrire la condition de parallélisme.**
Les vecteurs de coordonnées $(3\,;\,2)$ et $(x-1\,;\,4)$ sont colinéaires si et seulement si
$$3\times4-2\times(x-1)=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $12-2x+2=0$, soit $2x=14$, donc $x=7$. Pour $x=7$, $d-c=6+4i=2(3+2i)$ et le quotient vaut $2\in\mathbb{R}$ : les droites sont bien parallèles.

> **Conclusion.** On obtient $\boxed{7}$.`,
    r`**Étape 1 — Calculer le vecteur directeur de $(AB)$.**
On a $b-a=(4+5i)-(1+2i)=3+3i=3(1+i)$.

**Étape 2 — Vérifier les propositions A et B.**
Pour $C(0)$ et $D(2+2i)$, $d-c=2+2i=2(1+i)$, donc le quotient vaut $\frac{2(1+i)}{3(1+i)}=\frac23\in\mathbb{R}^*$ : $(AB)\parallel(CD)$, la proposition A est vraie. Pour $C(1)$ et $D(-1+3i)$, $d-c=-2+2i=2i(1+i)$ : en effet $2i(1+i)=-2+2i$. Le quotient vaut $\frac{2i(1+i)}{3(1+i)}=\frac{2i}{3}\in i\mathbb{R}^*$ : $(AB)\perp(CD)$, la proposition B est vraie.

**Étape 3 — Écarter les propositions C et D.**
Pour $C(0)$ et $D(1+3i)$, $d-c=1+3i$ et $\frac{1+3i}{3(1+i)}=\frac{(1+3i)(1-i)}{6}=\frac{4+2i}{6}=\frac{2+i}{3}\notin\mathbb{R}$ : la proposition C est fausse. Pour $C(2)$ et $D(2+3i)$, $d-c=3i$ et $\frac{3i}{3(1+i)}=\frac{i(1-i)}{2}=\frac{1+i}{2}\notin i\mathbb{R}$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C(0)$ et $D(2+2i)$ donnent $(AB)\parallel(CD)$. » et la proposition B : « $C(1)$ et $D(-1+3i)$ donnent $(AB)\perp(CD)$. ».`,
    r`**Étape 1 — Calculer le vecteur directeur de $(AB)$.**
On a $b-a=(3+2i)-(1+i)=2+i$. Pour $C(2i)$, on a $d-c=d-2i$.

**Étape 2 — Tester la proposition B.**
Pour $D(-1+4i)$, $d-c=(-1+4i)-2i=-1+2i=i(2+i)$, car $i(2+i)=2i-1$. Ainsi
$$\frac{d-c}{b-a}=\frac{i(2+i)}{2+i}=i\in i\mathbb{R}^*.$$
Les droites sont perpendiculaires : la proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
Pour $D(-1+2i)$, $d-c=-1$, quotient $\frac{-1}{2+i}=\frac{-2+i}{5}\notin i\mathbb{R}$. Pour $D(1+3i)$, $d-c=1+i$, quotient $\frac{1+i}{2+i}=\frac{3+i}{5}\notin i\mathbb{R}$. Pour $D(4+3i)$, $d-c=4+i$, quotient $\frac{4+i}{2+i}=\frac{9-2i}{5}\notin i\mathbb{R}$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $D(-1+4i)$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs directeurs.**
On a $b-a=(4-i)-(1+i)=3-2i$ et $d-c=(5+yi)-(2+3i)=3+(y-3)i$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Les vecteurs $\overrightarrow{AB}$ de coordonnées $(3\,;\,-2)$ et $\overrightarrow{CD}$ de coordonnées $(3\,;\,y-3)$ sont orthogonaux si et seulement si
$$3\times3+(-2)(y-3)=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $9-2y+6=0$, soit $2y=15$, donc $y=\frac{15}{2}=7{,}5$. Pour cette valeur, $d-c=3+\frac92 i$ et
$$\frac{d-c}{b-a}=\frac{3+\frac92 i}{3-2i}=\frac{\left(3+\frac92 i\right)(3+2i)}{13}=\frac{9+6i+\frac{27}{2}i-9}{13}=\frac{\frac{39}{2}i}{13}=\frac32 i,$$
imaginaire pur non nul : la perpendicularité est confirmée.

> **Conclusion.** On obtient $\boxed{7{,}5}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
Le produit scalaire des vecteurs d'affixes $u$ et $v$ est $\operatorname{Re}(u\overline{v})$, avec le conjugué. Le critère d'orthogonalité est donc $\operatorname{Re}\bigl((d-c)\overline{(b-a)}\bigr)=0$, et non $\operatorname{Re}\bigl((d-c)(b-a)\bigr)=0$.

**Étape 2 — Construire un contre-exemple.**
Prenons $A(0)$, $B(1+i)$, $C(0)$ et $D(1+i)$. Alors $b-a=1+i$ et $d-c=1+i$, donc
$$(d-c)(b-a)=(1+i)^2=2i,$$
dont la partie réelle est nulle. Pourtant les droites $(AB)$ et $(CD)$ sont parallèles (elles ont le même vecteur directeur), et non perpendiculaires.

**Étape 3 — Conclure.**
La condition proposée ne caractérise pas l'orthogonalité. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs directeurs.**
On a $b-a=(3+i)-(1+2i)=2-i$. Pour $D(x+ix)$ et $C(2i)$, on a
$$d-c=x+ix-2i=x+(x-2)i.$$

**Étape 2 — Écrire la condition d'orthogonalité.**
Les vecteurs $\overrightarrow{AB}$ de coordonnées $(2\,;\,-1)$ et $\overrightarrow{CD}$ de coordonnées $(x\,;\,x-2)$ sont orthogonaux si et seulement si
$$2x-(x-2)=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $x+2=0$, donc $x=-2$. Pour $x=-2$, $D$ a pour affixe $-2-2i$, $d-c=-2-4i=-2(1+2i)$ et
$$\frac{d-c}{b-a}=\frac{-2-4i}{2-i}=\frac{(-2-4i)(2+i)}{5}=\frac{-4-2i-8i+4}{5}=-2i,$$
imaginaire pur non nul : la perpendicularité est confirmée.

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Calculer le vecteur directeur de $(AB)$.**
On a $b-a=(3+2i)-(1+i)=2+i$.

**Étape 2 — Vérifier les propositions A et B.**
Pour $C(0)$ et $D(-1+2i)$, $d-c=-1+2i=i(2+i)$, donc le quotient vaut $i\in i\mathbb{R}^*$ : $(AB)\perp(CD)$, la proposition A est vraie. Pour $C(1)$ et $D(5+3i)$, $d-c=4+2i=2(2+i)$, donc le quotient vaut $2\in\mathbb{R}^*$ : $(AB)\parallel(CD)$, la proposition B est vraie.

**Étape 3 — Écarter les propositions C et D.**
Pour $C(i)$ et $D(3+2i)$, $d-c=3+i$ et $\frac{3+i}{2+i}=\frac{(3+i)(2-i)}{5}=\frac{7-i}{5}\notin i\mathbb{R}$ : la proposition C est fausse. Pour $C(0)$ et $D(4+2i)$, $d-c=4+2i=2(2+i)$ donne des droites parallèles et non perpendiculaires : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C(0)$ et $D(-1+2i)$ donnent $(AB)\perp(CD)$. » et la proposition B : « $C(1)$ et $D(5+3i)$ donnent $(AB)\parallel(CD)$. ».`,
  ],
  "exp-complexes-geometrie-p6-s3": [
    r`**Étape 1 — Rappeler le critère du cours.**
Pour quatre points distincts $A$, $B$, $C$, $D$, le théorème affirme que $A$, $B$, $C$, $D$ sont cocycliques ou alignés si et seulement si le quotient
$$Q=\frac{(c-a)(d-b)}{(c-b)(d-a)}$$
appartient à $\mathbb{R}$.

**Étape 2 — Repérer la proposition correcte.**
La condition est exactement $Q\in\mathbb{R}$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, avec $Q\in i\mathbb{R}^*$, imposerait un quotient imaginaire pur non nul, ce qui n'est pas la condition de cocyclicité. La proposition C, $Q=1$, est un cas particulier suffisant mais nullement nécessaire. La proposition D, $|Q|=1$, exprime une égalité de produits de longueurs et ne traduit pas la condition angulaire du théorème. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $Q\in\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer les différences.**
Avec $a=0$, $b=2$, $c=1+i$ et $d=1-i$, on a
$$c-a=1+i,\qquad d-b=-1-i,\qquad c-b=-1+i,\qquad d-a=1-i.$$

**Étape 2 — Calculer le numérateur et le dénominateur.**
Le numérateur vaut
$$(1+i)(-1-i)=-(1+i)^2=-(1+2i+i^2)=-2i.$$
Le dénominateur vaut
$$(-1+i)(1-i)=-1+i+i-i^2=-1+2i+1=2i.$$

**Étape 3 — Former le quotient.**
Ainsi
$$Q=\frac{-2i}{2i}=-1.$$
Le quotient est réel : les quatre points sont cocycliques ou alignés. Comme $A$ et $B$ sont sur l'axe réel et que $C$ ne l'est pas, ils ne sont pas alignés : ils sont donc bien cocycliques.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Identifier l'hypothèse.**
On suppose que $Q\in\mathbb{R}$, où $Q=\frac{(c-a)(d-b)}{(c-b)(d-a)}$ et où $A$, $B$, $C$, $D$ sont quatre points distincts.

**Étape 2 — Appliquer le théorème.**
Le théorème du cours énonce l'équivalence : les quatre points distincts $A$, $B$, $C$, $D$ sont cocycliques ou alignés si et seulement si $Q$ est réel. La réalité de $Q$ est donc bien la condition nécessaire et suffisante.

**Étape 3 — Conclure.**
L'affirmation proposée est exactement le sens réciproque de cette équivalence. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer le quotient en fonction de $y$.**
On a $c-a=1+i$ et $d-b=-1+yi$. Donc
$$(c-a)(d-b)=(1+i)(-1+yi)=-(1+y)+(y-1)i.$$
De plus $c-b=-1+i$ et $d-a=1+yi$, donc
$$(c-b)(d-a)=(-1+i)(1+yi)=-(1+y)+(1-y)i.$$

**Étape 2 — Écrire la condition de réalité.**
Posons $A=-(1+y)$ et $B=y-1$. Le numérateur vaut $A+Bi$ et le dénominateur vaut $A-Bi$. Le quotient
$$Q=\frac{A+Bi}{A-Bi}=\frac{(A+Bi)^2}{A^2+B^2}$$
a pour partie imaginaire $\frac{2AB}{A^2+B^2}$. Il est réel si et seulement si $AB=0$.

**Étape 3 — Résoudre et éliminer le cas interdit.**
On obtient $A=0$, soit $y=-1$, ou $B=0$, soit $y=1$. Pour $y=1$, le point $D$ a pour affixe $1+i$, donc $D=C$ : ce cas est exclu puisque les points doivent être distincts. Pour $y=-1$, $D(1-i)$ est distinct de $A$, $B$, $C$ et le quotient vaut $-1\in\mathbb{R}$. La valeur cherchée est donc $-1$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Calculer les différences.**
Pour $a=1$, $b=3$, $c=2+i$ et $d=2-i$, on a
$$c-a=1+i,\qquad d-b=-1-i,\qquad c-b=-1+i,\qquad d-a=1-i.$$

**Étape 2 — Calculer le quotient.**
Le numérateur vaut
$$(1+i)(-1-i)=-(1+i)^2=-2i.$$
Le dénominateur vaut
$$(-1+i)(1-i)=-1+2i+1=2i.$$
Ainsi
$$Q=\frac{-2i}{2i}=-1.$$

**Étape 3 — Interpréter et écarter les autres propositions.**
Le quotient vaut $-1$, qui est réel : les points sont cocycliques ou alignés. Ils ne sont pas alignés car $A$ et $B$ sont sur l'axe réel alors que $C$ ne l'est pas. Ils sont donc cocycliques : la proposition C est correcte. La proposition A est fausse, la proposition B donne un quotient erroné et la proposition D donne un quotient imaginaire pur contraire au calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $Q=-1$ et les points sont cocycliques. ».`,
    r`**Étape 1 — Calculer les différences.**
Avec $a=0$, $b=1$, $c=2$ et $d=3$, on a
$$c-a=2,\qquad d-b=2,\qquad c-b=1,\qquad d-a=3.$$

**Étape 2 — Former le quotient.**
Ainsi
$$Q=\frac{(c-a)(d-b)}{(c-b)(d-a)}=\frac{2\times2}{1\times3}=\frac{4}{3}.$$

**Étape 3 — Comparer aux propositions.**
Le quotient est réel et vaut $\frac{4}{3}$ : la proposition A est correcte. La proposition B donne le signe opposé, la proposition C donne l'inverse $\frac{3}{4}$ et la proposition D contredit la réalité du quotient. Les quatre points étant alignés sur l'axe réel, le résultat est cohérent avec le critère.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{4}{3}$ ».`,
    r`**Étape 1 — Calculer les différences.**
Pour $a=0$, $b=2$, $c=2i$ et $d=2+2i$, on a
$$c-a=2i,\qquad d-b=2i,\qquad c-b=-2+2i,\qquad d-a=2+2i.$$

**Étape 2 — Calculer numérateur et dénominateur.**
Le numérateur vaut $(2i)(2i)=4i^2=-4$. Le dénominateur vaut
$$(-2+2i)(2+2i)=-4-4i+4i+4i^2=-4-4=-8.$$

**Étape 3 — Conclure.**
Ainsi
$$Q=\frac{-4}{-8}=\frac{1}{2}.$$
Le quotient est réel : les quatre points sont cocycliques ou alignés. Ils ne sont pas alignés et forment en fait les sommets du carré $A(0)$, $B(2)$, $D(2+2i)$, $C(2i)$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Rappeler ce qu'affirme le théorème.**
Le théorème énonce que $Q\in\mathbb{R}$ équivaut à : les quatre points sont cocycliques ou alignés. La réalité de $Q$ ne permet donc pas de choisir entre ces deux configurations.

**Étape 2 — Donner un contre-exemple.**
Prenons $A(0)$, $B(2)$, $C(2i)$ et $D(2+2i)$. On a $c-a=2i$, $d-b=2i$, $c-b=-2+2i$ et $d-a=2+2i$, donc
$$Q=\frac{(2i)(2i)}{(-2+2i)(2+2i)}=\frac{-4}{-8}=\frac{1}{2}\in\mathbb{R}.$$
Les points ne sont pourtant pas alignés : ils forment un carré.

**Étape 3 — Conclure.**
La réalité de $Q$ peut correspondre à des points cocycliques non alignés. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Déterminer le cercle passant par $A$, $B$, $C$.**
On a $A(1)$, $B(3)$ et $C(1+2i)$. Le centre du cercle circonscrit est sur la médiatrice de $[AB]$, donc sur la droite d'équation $x=2$. Notons-le $(2\,;\,k)$. L'égalité des distances à $A$ et à $C$ donne
$$(2-1)^2+k^2=(2-1)^2+(2-k)^2,$$
soit $1+k^2=1+(2-k)^2$, d'où $k^2=4-4k+k^2$ et $k=1$. Le centre est donc $(2\,;\,1)$ et le rayon au carré vaut $1^2+1^2=2$.

**Étape 2 — Imposer que $D$ appartienne à ce cercle.**
Le point $D$ a pour coordonnées $(x\,;\,2)$. Il est sur le cercle si et seulement si
$$(x-2)^2+(2-1)^2=2,$$
c'est-à-dire $(x-2)^2=1$, donc $x=1$ ou $x=3$.

**Étape 3 — Éliminer la valeur interdite.**
Pour $x=1$, $D$ a pour affixe $1+2i$, donc $D=C$ : ce cas est exclu. Pour $x=3$, $D(3+2i)$ est distinct de $A$, $B$, $C$ et appartient au cercle. Les points ne peuvent pas être alignés puisque $A$, $B$, $C$ ne le sont pas. La valeur cherchée est $x=3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Calculer le quotient.**
Pour $A(0)$, $B(1)$, $C(3)$ et $D(4)$, on a
$$c-a=3,\qquad d-b=3,\qquad c-b=2,\qquad d-a=4.$$
Ainsi
$$Q=\frac{3\times3}{2\times4}=\frac{9}{8}.$$

**Étape 2 — Vérifier les propositions A et B.**
Le quotient $Q=\frac{9}{8}$ est réel : la proposition A est vraie, et la proposition B est vraie puisqu'elle donne exactement la valeur calculée.

**Étape 3 — Écarter les propositions C et D.**
Les quatre points sont alignés sur l'axe réel. Or une droite ne peut rencontrer un cercle en plus de deux points : quatre points distincts alignés ne peuvent donc pas être cocycliques. La proposition C est fausse. Enfin $Q$ est réel non nul, donc il n'appartient pas à $i\mathbb{R}$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $Q\in\mathbb{R}$ » et la proposition B : « $Q=\frac{9}{8}$ ».`,
    r`**Étape 1 — Calculer les différences.**
Pour $a=1$, $b=2+i$, $c=1+2i$ et $d=i$, on a
$$c-a=2i,\qquad d-b=-2,\qquad c-b=-1+i,\qquad d-a=-1+i.$$

**Étape 2 — Calculer le quotient.**
Le numérateur vaut $(2i)(-2)=-4i$. Le dénominateur vaut
$$(-1+i)^2=1-2i+i^2=-2i.$$
Ainsi
$$Q=\frac{-4i}{-2i}=2.$$

**Étape 3 — Identifier la configuration.**
Le quotient vaut $2$, réel non nul : les points sont cocycliques ou alignés. Ils ne sont pas alignés, car $A$, $B$, $C$ ne sont pas alignés. Ils sont donc cocycliques : la proposition B est correcte. La proposition A donne un signe faux, la proposition C contredit la non-colinéarité et la proposition D donne un quotient imaginaire pur erroné.

> **Conclusion.** La bonne réponse est la proposition B : « $Q=2$ et les points sont cocycliques. ».`,
    r`**Étape 1 — Déterminer le cercle passant par $A$, $B$, $C$.**
Les points ont pour coordonnées $A(1\,;\,1)$, $B(3\,;\,2)$ et $C(0\,;\,2)$. Soit $(\alpha\,;\,\beta)$ le centre du cercle. L'égalité des distances à $B$ et à $C$ donne $(\alpha-3)^2=(\alpha-0)^2$, d'où $\alpha=\frac{3}{2}$. L'égalité des distances à $A$ et à $C$ donne
$$\left(\frac32-1\right)^2+(\beta-1)^2=\left(\frac32\right)^2+(\beta-2)^2.$$
En développant, on obtient $\beta=\frac{5}{2}$. Le rayon au carré vaut alors $\left(\frac32\right)^2+\left(\frac12\right)^2=\frac{10}{4}=\frac{5}{2}$.

**Étape 2 — Imposer que $D$ soit sur ce cercle.**
Le point $D(x+i)$ a pour coordonnées $(x\,;\,1)$. Il est sur le cercle si et seulement si
$$\left(x-\frac32\right)^2+\left(1-\frac52\right)^2=\frac52,$$
soit $\left(x-\frac32\right)^2+\frac94=\frac{10}{4}$. Donc $\left(x-\frac32\right)^2=\frac14$, d'où $x=1$ ou $x=2$.

**Étape 3 — Éliminer la valeur interdite.**
Pour $x=1$, $D$ a pour affixe $1+i$, donc $D=A$ : ce cas est exclu. Pour $x=2$, $D(2+i)$ est distinct de $A$, $B$, $C$. Les trois premiers points n'étant pas alignés, les quatre points ne peuvent pas l'être ; ils sont donc cocycliques. La valeur cherchée est $x=2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le critère.**
Quatre points distincts alignés ont un quotient $Q$ réel, mais le critère ne donne aucune condition de signe. Il faut donc examiner si $Q$ peut être négatif.

**Étape 2 — Construire un exemple.**
Prenons $A(0)$, $B(2)$, $C(1)$ et $D(3)$, quatre points distincts de l'axe réel. Alors
$$c-a=1,\qquad d-b=1,\qquad c-b=-1,\qquad d-a=3.$$
Donc
$$Q=\frac{1\times1}{(-1)\times3}=-\frac13<0.$$

**Étape 3 — Conclure.**
Les quatre points sont bien alignés et pourtant $Q$ est strictement négatif. L'affirmation est donc fausse : le signe de $Q$ dépend de l'ordre des points sur la droite et de la position de $D$ par rapport à $A$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les différences.**
Pour $a=5$, $b=3+4i$, $c=-5$ et $d=3-4i$, on a
$$c-a=-10,\qquad d-b=-8i,\qquad c-b=-8-4i,\qquad d-a=-2-4i.$$

**Étape 2 — Calculer numérateur et dénominateur.**
Le numérateur vaut
$$(-10)(-8i)=80i.$$
Le dénominateur vaut
$$(-8-4i)(-2-4i)=16+32i+8i+16i^2=16+40i-16=40i.$$

**Étape 3 — Former le quotient.**
Ainsi
$$Q=\frac{80i}{40i}=2.$$
Le quotient est réel : les quatre points sont cocycliques ou alignés. Ils ne sont pas alignés et appartiennent tous au cercle de centre $O$ et de rayon $5$, car $|5|=|-5|=|3+4i|=|3-4i|=5$. Le résultat est cohérent.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Calculer les différences.**
Pour $a=0$, $b=4$, $c=2+2i$ et $d=2-2i$, on a
$$c-a=2+2i,\qquad d-b=-2-2i,\qquad c-b=-2+2i,\qquad d-a=2-2i.$$

**Étape 2 — Calculer le quotient.**
Le numérateur vaut
$$(2+2i)(-2-2i)=-(2+2i)^2=-(4+8i-4)=-8i.$$
Le dénominateur vaut
$$(-2+2i)(2-2i)=-4+4i+4i-4i^2=-4+8i+4=8i.$$
Donc
$$Q=\frac{-8i}{8i}=-1.$$

**Étape 3 — Conclure sur les propositions.**
Le quotient vaut $-1$, donc $Q\in\mathbb{R}$ : la proposition A est vraie. La proposition B est vraie car $Q=-1$. Les points sont cocycliques ou alignés ; ils ne sont pas alignés car $A$ et $B$ sont sur l'axe réel alors que $C$ et $D$ ne le sont pas. La proposition C est donc vraie et la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $Q\in\mathbb{R}$ », la proposition B : « $Q=-1$ » et la proposition C : « Les quatre points sont cocycliques. ».`,
    r`**Étape 1 — Déterminer le cercle passant par $A$, $B$, $C$.**
Avec $A(1\,;\,1)$, $B(3\,;\,2)$ et $C(0\,;\,2)$, le centre du cercle est $(\frac32\,;\,\frac52)$ et son rayon au carré vaut $\frac52$, comme le montre l'égalité des distances du centre aux trois points.

**Étape 2 — Imposer que $D$ appartienne à ce cercle.**
Le point $D(mi)$ a pour coordonnées $(0\,;\,m)$. Il est sur le cercle si et seulement si
$$\left(0-\frac32\right)^2+\left(m-\frac52\right)^2=\frac52.$$
Ainsi $\frac94+\left(m-\frac52\right)^2=\frac{10}{4}$, donc $\left(m-\frac52\right)^2=\frac14$. Il vient $m-\frac52=\pm\frac12$, soit $m=2$ ou $m=3$.

**Étape 3 — Éliminer la valeur interdite.**
Pour $m=2$, $D$ a pour affixe $2i$, donc $D=C$ : ce cas est exclu. Pour $m=3$, $D(3i)$ est distinct de $A$, $B$, $C$ et appartient au cercle. Les points $A$, $B$, $C$ n'étant pas alignés, les quatre points sont cocycliques et non alignés. La valeur cherchée est $m=3$.

> **Conclusion.** La bonne réponse est la proposition D : « $m=3$ ».`,
    r`**Étape 1 — Localiser le centre du cercle.**
Les points ont pour coordonnées $A(1\,;\,0)$, $B(3\,;\,0)$ et $C(2\,;\,2)$. Le centre $(\alpha\,;\,\beta)$ est équidistant de $A$ et $B$, donc $\alpha=2$. L'égalité des distances à $A$ et à $C$ donne
$$(2-1)^2+\beta^2=(2-2)^2+(2-\beta)^2,$$
soit $1+\beta^2=(2-\beta)^2=4-4\beta+\beta^2$. On en déduit $4\beta=3$, donc $\beta=\frac34$.

**Étape 2 — Calculer le rayon au carré.**
Le rayon $r$ est la distance du centre $(2\,;\,\frac34)$ au point $A(1\,;\,0)$. Ainsi
$$r^2=(2-1)^2+\left(\frac34\right)^2=1+\frac{9}{16}=\frac{25}{16}.$$

**Étape 3 — Conclure.**
On a donc $r^2=\frac{25}{16}=1{,}5625$. Le rayon vaut $r=\frac54$, ce qui est cohérent avec la distance du centre aux trois points.

> **Conclusion.** On obtient $\boxed{1{,}5625}$.`,
    r`**Étape 1 — Rappeler le critère.**
Le critère affirme que $Q$ réel équivaut à : les points sont cocycliques ou alignés. Le signe de $Q$ n'intervient pas dans cette équivalence.

**Étape 2 — Donner un contre-exemple.**
Prenons $A(1+i)$, $B(3+2i)$, $C(2i)$ et $D(2+i)$. On a
$$c-a=-1+i,\qquad d-b=-1-i,\qquad c-b=-3,\qquad d-a=1.$$
Le numérateur vaut $(-1+i)(-1-i)=1+1=2$ et le dénominateur vaut $-3$. Donc
$$Q=-\frac23<0.$$
Pourtant $A$, $B$, $C$ ne sont pas alignés et ces quatre points sont cocycliques.

**Étape 3 — Conclure.**
Un quotient réel strictement négatif peut donc correspondre à quatre points cocycliques non alignés. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Déterminer le cercle passant par $A$, $B$, $C$.**
Les points ont pour coordonnées $A(0\,;\,0)$, $B(2\,;\,0)$ et $C(0\,;\,2)$. Le triangle $ABC$ est rectangle en $A$, donc le centre du cercle circonscrit est le milieu de $[BC]$, soit $(1\,;\,1)$, et le rayon au carré vaut $2$. Le cercle a donc pour équation
$$(x-1)^2+(y-1)^2=2.$$

**Étape 2 — Imposer que $D$ soit sur ce cercle.**
Le point $D(x+2ix)$ a pour coordonnées $(x\,;\,2x)$. Il est sur le cercle si et seulement si
$$(x-1)^2+(2x-1)^2=2.$$
En développant, $x^2-2x+1+4x^2-4x+1=2$, donc $5x^2-6x=0$, c'est-à-dire $x(5x-6)=0$.

**Étape 3 — Éliminer la valeur interdite.**
On obtient $x=0$ ou $x=\frac65$. Pour $x=0$, $D$ a pour affixe $0$, donc $D=A$ : ce cas est exclu. Pour $x=\frac65$, $D$ a pour affixe $\frac65+\frac{12}{5}i$, qui est distinct de $A$, $B$, $C$. Les points $A$, $B$, $C$ n'étant pas alignés, les quatre points sont cocycliques. La valeur cherchée est $x=\frac65=1{,}2$.

> **Conclusion.** On obtient $\boxed{1{,}2}$.`,
    r`**Étape 1 — Calculer les différences.**
Pour $a=1+i$, $b=3+2i$, $c=2i$ et $d=3i$, on a
$$c-a=-1+i,\qquad d-b=-3+i,\qquad c-b=-3,\qquad d-a=-1+2i.$$

**Étape 2 — Calculer le quotient.**
Le numérateur vaut
$$(-1+i)(-3+i)=3-i-3i+i^2=2-4i.$$
Le dénominateur vaut
$$(-3)(-1+2i)=3-6i.$$
Ainsi
$$Q=\frac{2-4i}{3-6i}=\frac{2(1-2i)}{3(1-2i)}=\frac23.$$

**Étape 3 — Conclure sur les propositions.**
On a $Q=\frac23\in\mathbb{R}$ : les propositions A et B sont vraies. Les points $A$, $B$, $C$ ne sont pas alignés, donc les quatre points ne le sont pas : la proposition C est fausse. Ils sont donc cocycliques, ce qui rend la proposition D vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $Q=\frac{2}{3}$ », la proposition B : « $Q\in\mathbb{R}$ » et la proposition D : « Les quatre points sont cocycliques. ».`,
  ],
  "exp-complexes-geometrie-p6-s4": [
    r`**Étape 1 — Relier le quotient à l'angle et aux longueurs.**
Pour $A$, $B$, $C$ distincts, on a
$$\frac{c-a}{b-a}=\frac{AC}{AB}\,e^{i\theta},$$
où $\theta\equiv\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\pmod{2\pi}$.

**Étape 2 — Traduire la définition du triangle équilatéral direct.**
Le triangle $ABC$ est équilatéral direct si et seulement si $AC=AB$ et $\theta\equiv\frac{\pi}{3}\pmod{2\pi}$. Cela équivaut donc à
$$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A correspond à un triangle équilatéral indirect. La proposition B donnerait un angle droit et deux côtés égaux, donc un triangle rectangle isocèle en $A$. La proposition D correspond à un angle de $\pi$, donc à des points alignés. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}$ ».`,
    r`**Étape 1 — Calculer le vecteur directeur.**
On a $a=0$ et $b=2$, donc $b-a=2$. Le triangle étant équilatéral direct,
$$c-a=e^{i\frac{\pi}{3}}(b-a)=2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3.$$

**Étape 2 — En déduire l'affixe de $C$.**
Comme $a=0$, on a directement
$$c=1+i\sqrt3.$$

**Étape 3 — Lire la partie réelle.**
La partie réelle de $c$ vaut $1$. On vérifie que $|c|=2=AB$ et que $\arg(c)=\frac{\pi}{3}$, ce qui confirme que le triangle est bien équilatéral direct.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition du triangle indirect.**
Le triangle $ABC$ est équilatéral indirect lorsque
$$\frac{c-a}{b-a}=e^{-i\frac{\pi}{3}}.$$
Dans ce cas, $AC=AB$ et l'angle orienté $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$ vaut $-\frac{\pi}{3}$ modulo $2\pi$.

**Étape 2 — Vérifier les hypothèses de l'énoncé.**
L'énoncé suppose précisément $\frac{c-a}{b-a}=e^{-i\frac{\pi}{3}}$. Le quotient a pour module $1$, donc $AC=AB$, et pour argument $-\frac{\pi}{3}$, donc le triangle est équilatéral avec l'orientation indirecte.

**Étape 3 — Conclure.**
L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $b-a$.**
On a $a=1$ et $b=3$, donc $b-a=2$.

**Étape 2 — Utiliser la rotation d'angle $\frac{\pi}{3}$.**
Le triangle étant équilatéral direct,
$$c-a=e^{i\frac{\pi}{3}}(b-a)=2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3.$$
Ainsi
$$c=a+1+i\sqrt3=1+1+i\sqrt3=2+i\sqrt3.$$

**Étape 3 — Lire la partie réelle.**
La partie réelle de $c$ vaut $2$. On vérifie que $AC=|c-a|=2=AB$, ce qui est cohérent avec un triangle équilatéral.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Appliquer le critère.**
On a $b-a=1$ et $a=0$. Le triangle est équilatéral direct si et seulement si
$$c=e^{i\frac{\pi}{3}}=\frac12+i\frac{\sqrt3}{2}.$$

**Étape 2 — Repérer la proposition correcte.**
Cette valeur correspond à la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B donne $c=e^{-i\frac{\pi}{3}}$, qui conduirait à un triangle équilatéral indirect. La proposition C donne $c=i$, donc un quotient d'argument $\frac{\pi}{2}$ : le triangle serait rectangle isocèle en $A$, pas équilatéral. La proposition D donne $c=1+i$, dont le module vaut $\sqrt2\ne1$ : les côtés ne sont pas égaux. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $c=\frac12+i\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Calculer le quotient.**
Avec $a=0$, $b=1$ et $c=\frac12+i\frac{\sqrt3}{2}$, on a
$$\frac{c-a}{b-a}=c=\frac12+i\frac{\sqrt3}{2}.$$

**Étape 2 — Reconnaître la forme exponentielle.**
On a $\left|\frac12+i\frac{\sqrt3}{2}\right|=1$ et cet argument vaut $\frac{\pi}{3}$. Donc
$$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}.$$

**Étape 3 — Conclure et écarter les autres propositions.**
Le quotient vaut $e^{i\frac{\pi}{3}}$ : le triangle est équilatéral direct, proposition A. Il n'est pas indirect (proposition B fausse), il n'est pas rectangle isocèle en $A$ (proposition C fausse) et les points ne sont pas alignés (proposition D fausse).

> **Conclusion.** La bonne réponse est la proposition A : « Équilatéral direct ».`,
    r`**Étape 1 — Calculer le vecteur directeur.**
On a $a=0$ et $b=4$, donc $b-a=4$. Pour un triangle équilatéral indirect,
$$c-a=e^{-i\frac{\pi}{3}}(b-a)=4\left(\frac12-i\frac{\sqrt3}{2}\right)=2-2i\sqrt3.$$

**Étape 2 — En déduire l'affixe de $C$.**
Comme $a=0$,
$$c=2-2i\sqrt3.$$

**Étape 3 — Lire la partie réelle.**
La partie réelle vaut $2$. Le module de $c$ est $4=AB$ et son argument vaut $-\frac{\pi}{3}$, ce qui confirme l'orientation indirecte.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Examiner le signe de l'argument.**
Le triangle $ABC$ est équilatéral si et seulement si $AC=AB$ et l'angle $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$ vaut $\frac{\pi}{3}$ ou $-\frac{\pi}{3}$ modulo $2\pi$. Le premier cas donne un triangle direct, le second un triangle indirect.

**Étape 2 — Traduire les deux cas.**
Dans le cas direct,
$$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}.$$
Dans le cas indirect,
$$\frac{c-a}{b-a}=e^{-i\frac{\pi}{3}}.$$
Il n'y a pas d'autre possibilité pour un triangle équilatéral, car l'angle en $A$ mesure toujours $60^\circ$ en valeur absolue.

**Étape 3 — Conclure.**
Le quotient appartient donc bien à l'ensemble $\left\{e^{i\frac{\pi}{3}}\,;\,e^{-i\frac{\pi}{3}}\right\}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $b-a$.**
On a $b-a=(3+i)-(1+i)=2$. Le triangle étant équilatéral direct,
$$c-a=e^{i\frac{\pi}{3}}\times2=1+i\sqrt3.$$

**Étape 2 — En déduire $c$.**
Comme $a=1+i$,
$$c=a+1+i\sqrt3=1+i+1+i\sqrt3=2+i(1+\sqrt3).$$

**Étape 3 — Lire la partie réelle.**
La partie réelle de $c$ vaut $2$. On vérifie que $|c-a|=2=AB$, donc le côté $AC$ a bien la même longueur que $AB$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Tester les propositions A et B.**
Pour $C(1+i\sqrt3)$, on a $b-a=2$ et $c-a=1+i\sqrt3=2e^{i\frac{\pi}{3}}$ : le triangle est équilatéral direct, donc A est vraie. Pour $C(1-i\sqrt3)$, on a $c-a=1-i\sqrt3=2e^{-i\frac{\pi}{3}}$ : le triangle est équilatéral indirect, donc B est vraie.

**Étape 2 — Écarter la proposition C.**
Pour $C(2i)$, on a $\frac{c-a}{b-a}=\frac{2i}{2}=i$. Le quotient n'est ni $e^{i\frac{\pi}{3}}$ ni $e^{-i\frac{\pi}{3}}$ : le triangle est rectangle isocèle en $A$, et non équilatéral. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour les deux points $C(1\pm i\sqrt3)$, le quotient vaut $e^{\pm i\frac{\pi}{3}}$, dont le module est $1$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point $C(1+i\sqrt3)$ donne un triangle équilatéral direct. », la proposition B : « Le point $C(1-i\sqrt3)$ donne un triangle équilatéral indirect. » et la proposition D : « Pour ces deux points $C$, on a $\left|\frac{c-a}{b-a}\right|=1$. ».`,
    r`**Étape 1 — Rappeler le critère complet.**
Le triangle $ABC$ est équilatéral si et seulement si $AC=AB$ et si l'angle géométrique en $A$ vaut $\frac{\pi}{3}$. Selon l'orientation, cela donne
$$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}\quad\text{ou}\quad\frac{c-a}{b-a}=e^{-i\frac{\pi}{3}}.$$

**Étape 2 — Repérer la proposition correcte.**
La condition sans orientation est donc $\frac{c-a}{b-a}\in\left\{e^{i\frac{\pi}{3}}\,;\,e^{-i\frac{\pi}{3}}\right\}$, ce qui est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $|c-a|=|b-a|$, caractérise seulement un triangle isocèle en $A$. La proposition C, avec un quotient imaginaire pur, caractérise un angle droit en $A$. La proposition D ne retient que le cas direct et oublie les triangles équilatéraux indirects. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{c-a}{b-a}\in\left\{e^{i\frac{\pi}{3}}\,;\,e^{-i\frac{\pi}{3}}\right\}$ ».`,
    r`**Étape 1 — Calculer la longueur du côté.**
On a $b-a=(4+2i)-(1+2i)=3$, donc $AB=|b-a|=3$.

**Étape 2 — Calculer l'aire.**
Dans un triangle équilatéral de côté $s$, la hauteur vaut $\frac{\sqrt3}{2}s$ et l'aire vaut
$$\frac12\times s\times\frac{\sqrt3}{2}s=\frac{\sqrt3}{4}s^2.$$
Ici $s=3$, donc l'aire vaut
$$\frac{\sqrt3}{4}\times9=\frac{9\sqrt3}{4}.$$

**Étape 3 — Identifier $k$.**
L'aire s'écrit $k\sqrt3$ avec $k=\frac94=2{,}25$. L'orientation directe ou indirecte du triangle ne change pas son aire.

> **Conclusion.** On obtient $\boxed{2{,}25}$.`,
    r`**Étape 1 — Distinguer les deux orientations.**
Un triangle équilatéral peut être décrit dans le sens trigonométrique ou dans le sens inverse. Ces deux possibilités correspondent à des quotients $e^{i\frac{\pi}{3}}$ et $e^{-i\frac{\pi}{3}}$.

**Étape 2 — Donner un contre-exemple.**
Prenons $A(0)$ et $B(2)$, puis $C(1-i\sqrt3)$. Alors
$$\frac{c-a}{b-a}=\frac{1-i\sqrt3}{2}=e^{-i\frac{\pi}{3}}.$$
Le triangle $ABC$ est équilatéral indirect : il n'est donc pas direct.

**Étape 3 — Conclure.**
L'affirmation est fausse, car l'orientation n'est pas imposée par le seul caractère équilatéral.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire $b-a$.**
On a $a=0$ et $b=2\sqrt3+2i$, donc $b-a=2\sqrt3+2i$. Le triangle étant équilatéral direct,
$$c-a=e^{i\frac{\pi}{3}}(b-a)=\left(\frac12+i\frac{\sqrt3}{2}\right)(2\sqrt3+2i).$$

**Étape 2 — Développer le produit.**
La partie réelle vaut
$$\frac12\times2\sqrt3-\frac{\sqrt3}{2}\times2=\sqrt3-\sqrt3=0.$$
La partie imaginaire vaut
$$\frac12\times2+\frac{\sqrt3}{2}\times2\sqrt3=1+3=4.$$
Ainsi $c-a=4i$, donc $c=4i$ puisque $a=0$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $c$ vaut $4$. On vérifie que $|c|=4=|b|$ et que l'argument de $c$ est $\frac{\pi}{2}$, soit un décalage de $\frac{\pi}{3}$ par rapport à l'argument de $b$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Vérifier les points $C_1$ et $C_2$.**
On a $b-a=3-1=2$. Pour $C_1(2+i\sqrt3)$, $c_1-a=1+i\sqrt3=2e^{i\frac{\pi}{3}}$ : le triangle $ABC_1$ est équilatéral direct, proposition A vraie. Pour $C_2(2-i\sqrt3)$, $c_2-a=1-i\sqrt3=2e^{-i\frac{\pi}{3}}$ : le triangle $ABC_2$ est équilatéral indirect, proposition B vraie.

**Étape 2 — Vérifier la proposition C.**
Les deux triangles ont été construits sur le même segment $[AB]$. Ils partagent donc le côté $[AB]$, et la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Le centre de gravité de $ABC_1$ a pour affixe
$$\frac{1+3+(2+i\sqrt3)}{3}=2+i\frac{\sqrt3}{3}.$$
Celui de $ABC_2$ a pour affixe
$$\frac{1+3+(2-i\sqrt3)}{3}=2-i\frac{\sqrt3}{3}.$$
Ces deux centres sont distincts : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C_1(2+i\sqrt3)$ donne un triangle $ABC_1$ équilatéral direct. », la proposition B : « $C_2(2-i\sqrt3)$ donne un triangle $ABC_2$ équilatéral indirect. » et la proposition C : « Les deux triangles $ABC_1$ et $ABC_2$ ont le même côté $[AB]$. ».`,
    r`**Étape 1 — Calculer $b-a$.**
On a $b-a=(3-i)-(1+i)=2-2i$.

**Étape 2 — Appliquer la rotation d'angle $\frac{\pi}{3}$.**
Le triangle étant équilatéral direct,
$$c-a=e^{i\frac{\pi}{3}}(b-a)=\left(\frac12+i\frac{\sqrt3}{2}\right)(2-2i).$$
La partie réelle du produit vaut
$$\frac12\times2-\frac{\sqrt3}{2}\times(-2)=1+\sqrt3.$$
Sa partie imaginaire vaut
$$\frac12\times(-2)+\frac{\sqrt3}{2}\times2=-1+\sqrt3.$$

**Étape 3 — Ajouter $a$ et conclure.**
Ainsi
$$c=(1+i)+(1+\sqrt3)+i(\sqrt3-1)=2+\sqrt3+i\sqrt3.$$
Cela correspond à la proposition C. Les propositions A, B et D sont obtenues en changeant le signe de la partie réelle ou de la partie imaginaire, ou en utilisant la rotation inverse.

> **Conclusion.** La bonne réponse est la proposition C : « $c=2+\sqrt3+i\sqrt3$ ».`,
    r`**Étape 1 — Identifier les deux positions de $C$.**
Pour un côté $[AB]$ fixé, il existe deux triangles équilatéraux, symétriques par rapport à la droite $(AB)$. Les points $C_1$ et $C_2$ sont donc les deux points d'intersection des cercles de centres $A$ et $B$ et de rayon $AB$.

**Étape 2 — Calculer la longueur $AB$ et la hauteur.**
On a $b-a=(3-i)-(1+i)=2-2i$, donc
$$AB=|2-2i|=\sqrt{4+4}=2\sqrt2.$$
La hauteur d'un triangle équilatéral de côté $AB$ vaut
$$h=\frac{\sqrt3}{2}AB=\frac{\sqrt3}{2}\times2\sqrt2=\sqrt6.$$

**Étape 3 — Calculer $C_1C_2$.**
Les points $C_1$ et $C_2$ sont situés de part et d'autre de la droite $(AB)$, chacun à la distance $h$ de cette droite. Donc
$$C_1C_2=2h=2\sqrt6,$$
et ainsi
$$C_1C_2^2=(2\sqrt6)^2=4\times6=24.$$

> **Conclusion.** On obtient $\boxed{24}$.`,
    r`**Étape 1 — Interpréter les deux triangles.**
Les points $C$ et $D$ sont les deux troisième sommets possibles des triangles équilatéraux construits sur le segment $[AB]$. L'un correspond à l'orientation directe, l'autre à l'orientation indirecte.

**Étape 2 — Utiliser les cercles.**
Comme $ABC$ et $ABD$ sont équilatéraux, on a $AC=BC=AB$ et $AD=BD=AB$. Ainsi $C$ et $D$ appartiennent tous deux aux cercles de centres $A$ et $B$ et de rayon $AB$. Ces deux cercles se coupent en deux points symétriques par rapport à la droite des centres $(AB)$.

**Étape 3 — Conclure.**
Les deux points d'intersection étant $C$ et $D$, ces points sont symétriques par rapport à $(AB)$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Déterminer l'affixe de $C$.**
On a $a=0$ et $b=4$, donc $b-a=4$. Le triangle étant équilatéral direct,
$$c=4e^{i\frac{\pi}{3}}=4\left(\frac12+i\frac{\sqrt3}{2}\right)=2+2i\sqrt3.$$
Ainsi $C$ a pour coordonnées $(2\,;\,2\sqrt3)$.

**Étape 2 — Calculer les coordonnées du milieu $M$.**
On a $B(4\,;\,0)$ et $C(2\,;\,2\sqrt3)$. Donc
$$M=\left(\frac{4+2}{2}\,;\,\frac{0+2\sqrt3}{2}\right)=(3\,;\,\sqrt3).$$

**Étape 3 — Calculer $OM^2$.**
On obtient
$$OM^2=3^2+(\sqrt3)^2=9+3=12.$$

> **Conclusion.** On obtient $\boxed{12}$.`,
    r`**Étape 1 — Déterminer $C$ et $D$.**
On a $a=0$ et $b=4$. Pour le triangle direct,
$$c=4e^{i\frac{\pi}{3}}=2+2i\sqrt3.$$
Pour le triangle indirect,
$$d=4e^{-i\frac{\pi}{3}}=2-2i\sqrt3.$$
La proposition A est vraie.

**Étape 2 — Étudier le triangle $ACD$.**
On a $A(0)$, $C(2\,;\,2\sqrt3)$ et $D(2\,;\,-2\sqrt3)$. Donc
$$AC^2=2^2+(2\sqrt3)^2=16,\qquad AD^2=16,\qquad CD^2=(4\sqrt3)^2=48.$$
Le plus grand côté est $CD$ et $CD^2=48\ne AC^2+AD^2=32$ : le triangle $ACD$ n'est pas rectangle en $A$. La proposition B est fausse. En revanche $CD^2=48$, donc la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Le quadrilatère $ACBD$ a ses quatre côtés égaux à $4$ : c'est un losange. Ses diagonales sont $AB=4$ et $CD=4\sqrt3$. Elles n'ont pas la même longueur, donc ce n'est pas un carré. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C$ a pour affixe $2+2i\sqrt3$. » et la proposition C : « $CD^2=48$. ».`,
  ],
  "exp-complexes-geometrie-p6-s5": [
    r`**Étape 1 — Rappeler le théorème du cours.**
Pour $A$, $B$, $C$ distincts d'affixes $a$, $b$, $c$, le triangle $ABC$ est équilatéral si et seulement si
$$a^2+b^2+c^2=ab+bc+ca.$$
C'est la proposition B.

**Étape 2 — Écarter les autres propositions.**
La proposition A, $a^2+b^2+c^2=0$, n'est pas la bonne identité : par exemple, pour $A(0)$, $B(2)$ et $C(1+i\sqrt3)$, on a $a^2+b^2+c^2=2+2i\sqrt3\ne0$ alors que le triangle est équilatéral. La proposition C double le second membre sans justification. La proposition D, avec le produit $abc$, n'a pas la forme quadratique attendue et ne caractérise pas l'équilatéralité.

**Étape 3 — Conclure.**
La seule formulation correcte est $a^2+b^2+c^2=ab+bc+ca$.

> **Conclusion.** La bonne réponse est la proposition B : « $a^2+b^2+c^2=ab+bc+ca$ ».`,
    r`**Étape 1 — Utiliser l'égalité des côtés.**
Le triangle $ABC$ est équilatéral, donc $AC=AB$. Or $A(0)$ et $B(1)$ donnent $AB=1$. Le point $C\left(\frac12+iy\right)$ vérifie donc
$$AC^2=\left(\frac12\right)^2+y^2=1.$$

**Étape 2 — Résoudre.**
On obtient
$$y^2=1-\frac14=\frac34.$$
Comme $y>0$, on a $y=\frac{\sqrt3}{2}$, valeur cohérente avec le troisième sommet direct du triangle de côté $[0\,;\,1]$.

**Étape 3 — Conclure.**
La valeur demandée est $y^2=\frac34=0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Pour trois points distincts $A$, $B$, $C$ d'affixes $a$, $b$, $c$, le cours affirme l'équivalence entre le caractère équilatéral du triangle $ABC$ et l'identité polynomiale
$$a^2+b^2+c^2=ab+bc+ca.$$

**Étape 2 — Vérifier le sens de l'énoncé.**
L'énoncé reprend exactement cette équivalence, avec l'hypothèse essentielle que les points sont distincts. Cette hypothèse permet d'utiliser le quotient $\frac{c-a}{b-a}$ et la caractérisation par $e^{\pm i\frac{\pi}{3}}$.

**Étape 3 — Conclure.**
L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les carrés.**
On a $a=0$, $b=2$ et $c=1+i\sqrt3$. Donc
$$a^2=0,\qquad b^2=4,\qquad c^2=(1+i\sqrt3)^2=1+2i\sqrt3-3=-2+2i\sqrt3.$$

**Étape 2 — Additionner.**
Ainsi
$$a^2+b^2+c^2=0+4-2+2i\sqrt3=2+2i\sqrt3.$$

**Étape 3 — Lire la partie réelle.**
La partie réelle vaut $2$. On peut remarquer que le triangle est équilatéral et que l'identité porte sur $a^2+b^2+c^2-ab-bc-ca$, qui vaut alors $0$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Calculer le quotient.**
On a $a=0$, $b=2$ et $c=1-i\sqrt3$. Donc $b-a=2$ et
$$c-a=1-i\sqrt3=2\left(\frac12-i\frac{\sqrt3}{2}\right)=2e^{-i\frac{\pi}{3}}.$$
Ainsi
$$\frac{c-a}{b-a}=e^{-i\frac{\pi}{3}}.$$

**Étape 2 — Reconnaître la configuration.**
Le quotient a pour module $1$ et pour argument $-\frac{\pi}{3}$ : le triangle est équilatéral indirect. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
Le triangle n'est pas direct, car l'argument n'est pas $+\frac{\pi}{3}$ modulo $2\pi$. Il est bien équilatéral, donc la proposition B est fausse, et les points ne sont pas alignés, donc la proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « Équilatéral indirect ».`,
    r`**Étape 1 — Développer la somme des carrés.**
On a
$$(a-b)^2+(b-c)^2+(c-a)^2=2(a^2+b^2+c^2-ab-bc-ca),$$
car chaque carré $a^2$, $b^2$, $c^2$ apparaît deux fois et chaque produit $ab$, $bc$, $ca$ apparaît avec le coefficient $-2$.

**Étape 2 — Diviser par $2$.**
On en déduit
$$a^2+b^2+c^2-ab-bc-ca=\frac12\bigl((a-b)^2+(b-c)^2+(c-a)^2\bigr).$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie le facteur $\frac12$. La proposition C développe $(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$, qui n'est pas l'expression cherchée. La proposition D est un produit de trois différences, de degré $3$, et non une expression quadratique.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac12\bigl((a-b)^2+(b-c)^2+(c-a)^2\bigr)$ ».`,
    r`**Étape 1 — Traduire l'équilatéralité.**
Avec $A(0)$ et $B(2)$, le côté $AB$ vaut $2$. Pour $C(1+mi)$, on a
$$AC^2=(1-0)^2+m^2=1+m^2.$$
Le triangle est équilatéral si et seulement si $AC=AB$, donc $AC^2=AB^2=4$.

**Étape 2 — Résoudre.**
Ainsi $1+m^2=4$, d'où $m^2=3$. Comme $m>0$, on a $m=\sqrt3$, ce qui correspond au sommet direct du triangle équilatéral de côté $[0\,;\,2]$.

**Étape 3 — Vérifier avec l'identité.**
Pour $m=\sqrt3$, on a $c=1+i\sqrt3$ et
$$a^2+b^2+c^2-ab-bc-ca=0+4+(-2+2i\sqrt3)-2(1+i\sqrt3)=0.$$
La valeur demandée est $m^2=3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Développer la somme.**
On a
$$(a-b)^2+(b-c)^2+(c-a)^2=2(a^2+b^2+c^2-ab-bc-ca).$$

**Étape 2 — Établir l'équivalence.**
Cette somme est nulle si et seulement si $a^2+b^2+c^2-ab-bc-ca=0$, puisque le facteur $2$ est non nul. Cela équivaut à
$$a^2+b^2+c^2=ab+bc+ca.$$

**Étape 3 — Conclure.**
Les deux égalités sont donc bien équivalentes : le facteur $2$ ne change pas les solutions de l'équation, et le passage de l'une à l'autre se fait par simple développement. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les carrés et les produits.**
Pour $a=0$, $b=2$ et $c=3$, on a
$$a^2=0,\quad b^2=4,\quad c^2=9,$$
et
$$ab=0,\quad bc=6,\quad ca=0.$$

**Étape 2 — Former $S$.**
Ainsi
$$S=a^2+b^2+c^2-ab-bc-ca=0+4+9-0-6-0=7.$$

**Étape 3 — Interpréter.**
Comme $S\ne0$, les trois points alignés $A(0)$, $B(2)$, $C(3)$ ne forment pas un triangle équilatéral, ce qui est cohérent.

> **Conclusion.** On obtient $\boxed{7}$.`,
    r`**Étape 1 — Vérifier l'identité.**
Pour $A(0)$, $B(2)$ et $C(1+i\sqrt3)$, on a $a^2+b^2+c^2=2+2i\sqrt3$ et $ab+bc+ca=0+2(1+i\sqrt3)+0=2+2i\sqrt3$. Donc $S=0$ : la proposition A est vraie.

**Étape 2 — Reconnaître le triangle.**
On a $\frac{c-a}{b-a}=\frac{1+i\sqrt3}{2}=e^{i\frac{\pi}{3}}$. Le triangle est donc équilatéral direct : la proposition B est vraie.

**Étape 3 — Écarter les propositions C et D.**
On a $a^2+b^2+c^2=2+2i\sqrt3\ne0$, donc la proposition C est fausse. Les points ne sont pas alignés, car $A$ et $B$ sont sur l'axe réel et $C$ ne l'est pas : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $S=a^2+b^2+c^2-ab-bc-ca=0$ » et la proposition B : « Le triangle $ABC$ est équilatéral direct. ».`,
    r`**Étape 1 — Exprimer $a$, $b$, $c$ en fonction de $u$ et $v$.**
On a $c=a+u$ et $b=a+v$. En remplaçant dans $S=a^2+b^2+c^2-ab-bc-ca$, on obtient
$$S=u^2-uv+v^2.$$

**Étape 2 — Vérifier le développement.**
En effet, $u^2=(c-a)^2$, $uv=(c-a)(b-a)$ et $v^2=(b-a)^2$. Le développement de $(c-a)^2-(c-a)(b-a)+(b-a)^2$ donne $a^2+b^2+c^2-ab-bc-ca$.

**Étape 3 — Conclure et écarter les autres propositions.**
L'égalité $S=0$ équivaut donc à $u^2-uv+v^2=0$, proposition D. La proposition A change le signe du terme $uv$, la proposition B omet $-uv$ et la proposition C donne $(u-v)^2$, qui n'est pas l'expression correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $u^2-uv+v^2=0$ ».`,
    r`**Étape 1 — Calculer les carrés.**
Avec $a=0$, $b=2+i$ et $c=1+3i$, on a
$$b^2=(2+i)^2=3+4i,\qquad c^2=(1+3i)^2=-8+6i.$$
Donc $a^2+b^2+c^2=-5+10i$.

**Étape 2 — Calculer $bc$.**
On a
$$bc=(2+i)(1+3i)=2+6i+i+3i^2=-1+7i.$$
Ainsi
$$S=a^2+b^2+c^2-bc=(-5+10i)-(-1+7i)=-4+3i.$$

**Étape 3 — Prendre le module au carré.**
Ici $S=-4+3i$, donc sa partie réelle vaut $-4$ et sa partie imaginaire vaut $3$. Le module au carré est la somme des carrés de ces deux parties :
$|S|^2=(-4)^2+3^2=16+9=25.$

> **Conclusion.** On obtient $\boxed{25}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
L'identité polynomiale ne fait intervenir que les affixes et peut être satisfaite lorsque les points coïncident. Prenons par exemple $a=b=c=0$, c'est-à-dire $A=B=C=O$.

**Étape 2 — Vérifier l'égalité.**
On a $a^2+b^2+c^2=0$ et $ab+bc+ca=0$, donc l'égalité est bien satisfaite. Pourtant les points $A$, $B$, $C$ ne sont pas distincts.

**Étape 3 — Conclure.**
L'hypothèse de points distincts est indispensable dans le théorème. L'implication proposée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'identité.**
Le triangle $ABC$ est équilatéral et $A$ a pour affixe $a=0$. L'identité donne donc
$$b^2+c^2=bc.$$
Ainsi $a^2+b^2+c^2=bc$.

**Étape 2 — Prendre le module.**
On en déduit
$$|a^2+b^2+c^2|=|bc|=|b|\,|c|.$$
Or $|b|=AB$ et $|c|=AC$. Le triangle étant équilatéral, $AB=AC=|b-a|=|1+i|=\sqrt2$.

**Étape 3 — Calculer.**
Donc $|b|=|c|=\sqrt2$ et
$$|a^2+b^2+c^2|=|b|\,|c|=\sqrt2\times\sqrt2=2.$$

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le théorème du cours donne directement l'identité $a^2+b^2+c^2=ab+bc+ca$ pour tout triangle équilatéral : la proposition A est vraie. L'égalité $(a-b)^2+(b-c)^2+(c-a)^2=0$ est équivalente à cette identité, car la somme des carrés vaut le double de $a^2+b^2+c^2-ab-bc-ca$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Un triangle équilatéral a ses trois côtés de même longueur, donc $|a-b|=|b-c|=|c-a|$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
La condition $a+b+c=0$ signifie que le centre de gravité du triangle est à l'origine. Elle n'est pas imposée par le caractère équilatéral. Par exemple, $A(1)$, $B(3)$ et $C(2+i\sqrt3)$ forment un triangle équilatéral, mais $a+b+c=6+i\sqrt3\ne0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^2+b^2+c^2=ab+bc+ca$ », la proposition B : « $(a-b)^2+(b-c)^2+(c-a)^2=0$ » et la proposition C : « $|a-b|=|b-c|=|c-a|$ ».`,
    r`**Étape 1 — Utiliser le théorème.**
Pour $A$, $B$, $C$ distincts, l'égalité $a^2+b^2+c^2=ab+bc+ca$ équivaut à : le triangle $ABC$ est équilatéral. Or le triangle est équilatéral si et seulement si
$$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}\quad\text{ou}\quad\frac{c-a}{b-a}=e^{-i\frac{\pi}{3}}.$$

**Étape 2 — Repérer la proposition correcte.**
Cela s'écrit $\frac{c-a}{b-a}\in\left\{e^{i\frac{\pi}{3}}\,;\,e^{-i\frac{\pi}{3}}\right\}$, ce qui est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A ne retient que le triangle direct. La proposition C caractérise l'alignement des points. La proposition D impose $|a-b|=0$, donc $a=b$, ce qui contredit l'hypothèse de points distincts et ne caractérise pas un triangle équilatéral.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{c-a}{b-a}\in\left\{e^{i\frac{\pi}{3}}\,;\,e^{-i\frac{\pi}{3}}\right\}$ ».`,
    r`**Étape 1 — Écrire l'identité avec les données.**
On a $a=0$, $b=1+i$ et $c=m+i(1-m)$. Calculons les termes :
$$b^2=2i,\qquad c^2=(2m-1)+(2m-2m^2)i,\qquad bc=(2m-1)+i.$$

**Étape 2 — Former $S$.**
Ainsi
$$S=b^2+c^2-bc=\bigl(2m-1+2i+(2m-2m^2)i\bigr)-\bigl((2m-1)+i\bigr).$$
Les parties réelles se compensent et
$$S=i\bigl(1+2m-2m^2\bigr).$$

**Étape 3 — Résoudre et calculer le produit.**
Le triangle est équilatéral si et seulement si $S=0$, c'est-à-dire
$$2m^2-2m-1=0.$$
Cette équation du second degré admet deux racines réelles, de somme $1$ et de produit $-\frac12$ (coefficient constant sur coefficient dominant). Les points obtenus sont bien distincts de $A$ et de $B$. Le produit demandé vaut donc $-\frac12=-0{,}5$.

> **Conclusion.** On obtient $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Montrer que $c$ est distinct de $a$ et $b$.**
Supposons $c=a$. Alors
$$a^2+b^2+c^2-ab-bc-ca=(a-b)^2.$$
L'identité impose donc $(a-b)^2=0$, soit $a=b$, ce qui contredit l'hypothèse $a\ne b$. De même, si $c=b$, l'expression vaut encore $(a-b)^2$, ce qui est impossible.

**Étape 2 — Utiliser le théorème.**
Ainsi $a$, $b$, $c$ sont deux à deux distincts. L'identité $a^2+b^2+c^2=ab+bc+ca$ s'applique alors et le théorème du cours affirme que le triangle $ABC$ est équilatéral.

**Étape 3 — Conclure.**
L'implication proposée est donc vraie : l'hypothèse $a\ne b$ suffit à écarter les cas de points confondus.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire l'équation vérifiée par $c$.**
Avec $a=0$ et $b=1+i$, l'identité d'équilatéralité s'écrit
$$b^2+c^2=bc,\quad\text{soit}\quad c^2-bc+b^2=0.$$
Les deux solutions de cette équation du second degré sont $c_1$ et $c_2$.

**Étape 2 — Utiliser somme et produit des racines.**
On a
$$c_1+c_2=b,\qquad c_1c_2=b^2.$$
Donc
$$(c_1-c_2)^2=(c_1+c_2)^2-4c_1c_2=b^2-4b^2=-3b^2.$$

**Étape 3 — Prendre le module.**
On en déduit
$$|c_1-c_2|^2=|-3b^2|=3|b^2|=3|b|^2.$$
Or $b=1+i$, donc $|b|^2=1^2+1^2=2$. Ainsi
$$|c_1-c_2|^2=3\times2=6.$$

> **Conclusion.** On obtient $\boxed{6}$.`,
    r`**Étape 1 — Vérifier que le triangle est équilatéral.**
On a $b-a=3-1=2$ et $c-a=(2+i\sqrt3)-1=1+i\sqrt3=2e^{i\frac{\pi}{3}}$. Donc
$$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}} :$$
le triangle $ABC$ est équilatéral direct.

**Étape 2 — Vérifier les propositions A et C.**
Le théorème donne alors $a^2+b^2+c^2=ab+bc+ca$ : la proposition A est vraie. L'égalité $(a-b)^2+(b-c)^2+(c-a)^2=0$ est équivalente à cette identité : la proposition C est vraie.

**Étape 3 — Écarter les propositions B et D.**
On a $a+b+c=1+3+2+i\sqrt3=6+i\sqrt3\ne0$ : la proposition B est fausse. Enfin un triangle équilatéral n'a aucun angle droit, donc il n'est pas rectangle en $C$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^2+b^2+c^2=ab+bc+ca$ » et la proposition C : « $(a-b)^2+(b-c)^2+(c-a)^2=0$ ».`,
  ],
  "exp-complexes-geometrie-p6-s6": [
    r`**Étape 1 — Traduire l'isocélité et l'angle droit.**
Le triangle $ABC$ est rectangle isocèle en $A$ si et seulement si
$$AC=AB\quad\text{et}\quad\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\equiv\pm\frac{\pi}{2}\pmod{2\pi}.$$
La première condition donne $\left|\frac{c-a}{b-a}\right|=1$ et la seconde donne un argument égal à $\frac{\pi}{2}$ ou $-\frac{\pi}{2}$ modulo $2\pi$.

**Étape 2 — Traduire avec le quotient.**
Ainsi
$$\frac{c-a}{b-a}=e^{i\frac{\pi}{2}}=i\quad\text{ou}\quad\frac{c-a}{b-a}=e^{-i\frac{\pi}{2}}=-i.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, quotient égal à $-1$, correspond à un angle de $\pi$ et donc à des points alignés. La proposition C, de module $1$, caractérise seulement un triangle isocèle en $A$, pas nécessairement rectangle. La proposition D, $e^{i\frac{\pi}{3}}$, correspond à un triangle équilatéral direct. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{c-a}{b-a}\in\{i\,;\,-i\}$ ».`,
    r`**Étape 1 — Calculer $c-a$.**
On a $a=0$, $b=2$ et $\frac{c-a}{b-a}=i$. Donc
$$c-a=i(b-a)=i\times2=2i.$$
Comme $a=0$, on obtient $c=2i$.

**Étape 2 — Vérifier la configuration.**
On a $AB=|2|=2$ et $AC=|2i|=2$. De plus, le quotient $\frac{c-a}{b-a}=i$ est imaginaire pur non nul : les droites $(AB)$ et $(AC)$ sont perpendiculaires en $A$. Le triangle est bien rectangle isocèle en $A$.

**Étape 3 — Lire la partie imaginaire.**
L'affixe $c=2i$ a pour partie imaginaire $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le module du quotient.**
Si $\frac{c-a}{b-a}=i$, alors
$$\left|\frac{c-a}{b-a}\right|=|i|=1,$$
donc $AC=AB$ : le triangle est isocèle en $A$.

**Étape 2 — Utiliser l'argument du quotient.**
De plus, $\arg\left(\frac{c-a}{b-a}\right)\equiv\frac{\pi}{2}\pmod{2\pi}$. Or cet argument est l'angle orienté $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$. Les droites $(AB)$ et $(AC)$ sont donc perpendiculaires en $A$.

**Étape 3 — Conclure.**
Le triangle $ABC$ est rectangle et isocèle en $A$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $b-a$.**
On a $a=1$ et $b=3$, donc $b-a=2$. Ainsi
$$c-a=i(b-a)=2i,$$
d'où
$$c=a+2i=1+2i.$$

**Étape 2 — Vérifier.**
On a $AB=2$ et $AC=|2i|=2$. Le quotient $\frac{c-a}{b-a}=i$ est imaginaire pur non nul, donc l'angle en $A$ est droit.

**Étape 3 — Lire la partie réelle.**
L'affixe $c=1+2i$ a pour partie réelle $1$. On peut vérifier que $AC=|2i|=2=AB$ et que le quotient vaut $i$, donc l'angle en $A$ est bien droit.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Tester chaque point.**
On a $a=0$ et $b=1$, donc $\frac{c-a}{b-a}=c$. Le triangle est rectangle isocèle en $A$ si et seulement si $c=i$ ou $c=-i$.

**Étape 2 — Repérer la proposition correcte.**
Parmi les points proposés, seul $c=i$ convient : c'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
Pour $c=-1$, le quotient vaut $-1$ : les points sont alignés. Pour $c=1+i$, le quotient a pour module $\sqrt2\ne1$ : le triangle n'est pas isocèle en $A$. Pour $c=e^{i\frac{\pi}{3}}$, le quotient vaut $e^{i\frac{\pi}{3}}$ : le triangle est équilatéral direct, pas rectangle isocèle. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $c=i$ ».`,
    r`**Étape 1 — Calculer le quotient.**
On a $a=0$, $b=1$ et $c=-i$, donc $b-a=1$ et $c-a=-i$. Ainsi
$$\frac{c-a}{b-a}=-i.$$

**Étape 2 — Interpréter le quotient.**
Le quotient $-i$ a pour module $1$, donc $AC=AB=1$, et pour argument $-\frac{\pi}{2}$. L'angle $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$ est donc un angle droit en $A$. Le triangle est rectangle isocèle en $A$, avec l'orientation indirecte.

**Étape 3 — Conclure.**
Cela correspond à la proposition C. Les propositions A et B attribuent l'angle droit au mauvais sommet, et la proposition D est fausse car $BC=\sqrt2\ne1$.

> **Conclusion.** La bonne réponse est la proposition C : « Rectangle isocèle en $A$ ».`,
    r`**Étape 1 — Calculer $b-a$.**
On a $a=0$ et $b=1+i$, donc $b-a=1+i$. Ainsi
$$c-a=i(b-a)=i(1+i)=i+i^2=-1+i.$$

**Étape 2 — En déduire $c$.**
Comme $a=0$, on obtient $c=-1+i$. On vérifie que $AC=|{-1+i}|=\sqrt2=AB$ et que le quotient vaut $i$, donc l'angle en $A$ est droit.

**Étape 3 — Lire la partie réelle.**
La partie réelle de $c=-1+i$ vaut $-1$. On peut contrôler que $AC=|-1+i|=\sqrt2=|1+i|=AB$ et que le quotient vaut $i$, ce qui confirme l'angle droit en $A$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser le critère en $A$.**
Si $ABC$ est rectangle isocèle en $A$, alors le cours affirme que
$$\frac{c-a}{b-a}=i\quad\text{ou}\quad\frac{c-a}{b-a}=-i.$$

**Étape 2 — En déduire les deux propriétés.**
Dans les deux cas, le module du quotient vaut $1$, donc $|c-a|=|b-a|$. De plus, $i$ et $-i$ ont une partie réelle nulle, donc
$$\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0.$$

**Étape 3 — Conclure.**
Les deux conditions annoncées sont bien vérifiées. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $b-a$.**
On a $a=2+i$ et $b=4+i$, donc $b-a=2$. Avec $\frac{c-a}{b-a}=-i$,
$$c-a=-i(b-a)=-2i.$$
Ainsi
$$c=a-2i=2+i-2i=2-i.$$

**Étape 2 — Vérifier.**
On a $AB=2$ et $AC=|-2i|=2$. Le quotient vaut $-i$, imaginaire pur non nul : l'angle en $A$ est droit. Le triangle est rectangle isocèle en $A$.

**Étape 3 — Lire la partie imaginaire.**
L'affixe $c=2-i$ a pour partie imaginaire $-1$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Tester les propositions A et B.**
On a $b-a=2$. Pour $C(2i)$, $c-a=2i$, donc $\frac{c-a}{b-a}=i$ : le triangle est rectangle isocèle en $A$, la proposition A est vraie. Pour $C(-2i)$, $c-a=-2i$, donc $\frac{c-a}{b-a}=-i$ : le triangle est rectangle isocèle en $A$, la proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
Pour $C(1+i\sqrt3)$, $c-a=1+i\sqrt3$, donc $\frac{c-a}{b-a}=\frac12+i\frac{\sqrt3}{2}=e^{i\frac{\pi}{3}}$ : le triangle est équilatéral direct, et non rectangle isocèle. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour $C(2i)$ comme pour $C(-2i)$, le point $C$ est sur l'axe imaginaire et $B(2)$ sur l'axe réel. Donc
$$BC=\sqrt{2^2+2^2}=\sqrt8=2\sqrt2.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point $C(2i)$ donne un triangle rectangle isocèle en $A$. », la proposition B : « Le point $C(-2i)$ donne un triangle rectangle isocèle en $A$. » et la proposition D : « Pour ces deux points $C$, on a $BC=2\sqrt2$. ».`,
    r`**Étape 1 — Traduire l'angle droit et l'isocélité.**
Le triangle est rectangle isocèle en $A$ si et seulement si $AC=AB$ et l'angle en $A$ vaut $\frac{\pi}{2}$ en valeur absolue. Cela donne
$$\left|\frac{c-a}{b-a}\right|=1\quad\text{et}\quad\arg\left(\frac{c-a}{b-a}\right)\equiv\pm\frac{\pi}{2}\pmod{2\pi}.$$

**Étape 2 — Repérer la proposition correcte.**
Ces deux conditions réunies équivalent à $\frac{c-a}{b-a}=i$ ou $\frac{c-a}{b-a}=-i$, c'est-à-dire $\frac{c-a}{b-a}\in\{i\,;\,-i\}$. C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $|c-a|=|b-a|$, caractérise seulement un triangle isocèle en $A$. La proposition B, $\frac{c-a}{b-a}\in i\mathbb{R}$, impose l'angle droit mais pas l'égalité des longueurs. La proposition C, avec un quotient réel, correspond à des points alignés. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{c-a}{b-a}\in\{i\,;\,-i\}$ ».`,
    r`**Étape 1 — Calculer les longueurs des côtés de l'angle droit.**
On a $A(0)$ et $B(2+2i)$, donc
$$AB=|2+2i|=\sqrt{2^2+2^2}=\sqrt8=2\sqrt2.$$
Le triangle étant rectangle isocèle en $A$, on a $AC=AB=2\sqrt2$ et les côtés $[AB]$ et $[AC]$ sont perpendiculaires.

**Étape 2 — Calculer l'aire.**
L'aire d'un triangle rectangle dont les côtés de l'angle droit mesurent $AB$ et $AC$ vaut
$$\mathcal A=\frac12\times AB\times AC=\frac12\times AB^2.$$
Donc
$$\mathcal A=\frac12\times(2\sqrt2)^2=\frac12\times8=4.$$

**Étape 3 — Conclure.**
L'aire ne dépend pas de l'orientation du triangle, donc les deux choix possibles pour $C$ donnent la même aire $4$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Interpréter le quotient.**
L'égalité $\frac{c-a}{b-a}=i$ signifie que
$$\arg\left(\frac{c-a}{b-a}\right)\equiv\frac{\pi}{2}\pmod{2\pi}.$$
Or cet argument est l'angle orienté $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$.

**Étape 2 — Localiser l'angle droit.**
L'angle droit est donc en $A$, puisque les deux vecteurs partent de $A$. Comme le module du quotient vaut $1$, on a de plus $AC=AB$. Le triangle est rectangle isocèle en $A$.

**Étape 3 — Conclure.**
L'affirmation qui place l'angle droit en $B$ est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $b-a$ puis $c$.**
On a $a=1+i$ et $b=3+2i$, donc $b-a=2+i$. Avec $\frac{c-a}{b-a}=i$,
$$c-a=i(2+i)=2i+i^2=-1+2i.$$
Ainsi
$$c=a-1+2i=1+i-1+2i=3i.$$

**Étape 2 — Vérifier la configuration.**
On a $AB=|2+i|=\sqrt5$ et $AC=|-1+2i|=\sqrt5$. Le quotient vaut $i$, donc l'angle en $A$ est droit. Le triangle est bien rectangle isocèle en $A$.

**Étape 3 — Calculer le module.**
L'affixe $c=3i$ a pour module $|c|=3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $b-a=3-1=2$. Pour $C(1+2i)$, $c-a=2i$, donc $\frac{c-a}{b-a}=i$ : le triangle est rectangle isocèle en $A$, la proposition A est vraie. Pour $C(1-2i)$, $c-a=-2i$, donc $\frac{c-a}{b-a}=-i$ : le triangle est rectangle isocèle en $A$, la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour ces deux points, on a $AB=2$ et $AC=|c-a|=|{\pm2i}|=2$. Donc $AB=AC=2$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Pour $C(1+2i)$, on a $B(3)$ et $C(1+2i)$, donc
$$BC=|(1+2i)-3|=|-2+2i|=\sqrt{4+4}=2\sqrt2\ne4.$$
La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point $C(1+2i)$ donne un triangle rectangle isocèle en $A$. », la proposition B : « Le point $C(1-2i)$ donne un triangle rectangle isocèle en $A$. » et la proposition C : « Pour ces deux points $C$, on a $AB=AC=2$. ».`,
    r`**Étape 1 — Calculer $b-a$.**
On a $a=1+i$ et $b=3-i$, donc
$$b-a=(3-i)-(1+i)=2-2i.$$

**Étape 2 — Appliquer la rotation d'angle $\frac{\pi}{2}$.**
La condition $\frac{c-a}{b-a}=i$ donne $c-a=i(b-a)$. Ainsi
$$c-a=i(2-2i)=2i-2i^2=2+2i,$$
puis
$$c=a+2+2i=1+i+2+2i=3+3i.$$

**Étape 3 — Comparer aux propositions.**
La valeur obtenue est $c=3+3i$, ce qui correspond à la proposition C. La proposition B, $c=-1-i$, correspondrait au quotient $-i$ ; les propositions A et D ne vérifient pas le critère.

> **Conclusion.** La bonne réponse est la proposition C : « $c=3+3i$ ».`,
    r`**Étape 1 — Déterminer $C$.**
On a $b-a=(3-i)-(1+i)=2-2i$. Avec $\frac{c-a}{b-a}=i$,
$$c-a=i(2-2i)=2+2i,$$
donc $c=(1+i)+(2+2i)=3+3i$. Ainsi $C$ a pour coordonnées $(3\,;\,3)$.

**Étape 2 — Calculer $BC^2$.**
Le point $B$ a pour coordonnées $(3\,;\,-1)$. Donc
$$BC^2=(3-3)^2+(3-(-1))^2=0+4^2=16.$$

**Étape 3 — Vérifier par la géométrie.**
Le triangle est rectangle isocèle en $A$, donc $BC$ est l'hypoténuse et $BC^2=AB^2+AC^2=2AB^2$. Or $AB^2=|2-2i|^2=8$, donc $BC^2=16$, ce qui confirme le calcul.

> **Conclusion.** On obtient $\boxed{16}$.`,
    r`**Étape 1 — Reconnaître un triangle rectangle.**
Si $ABC$ est rectangle isocèle en $A$, alors l'angle en $A$ est droit. Le côté $[BC]$ est donc l'hypoténuse du triangle rectangle $ABC$.

**Étape 2 — Utiliser le centre du cercle circonscrit.**
Dans un triangle rectangle, le milieu de l'hypoténuse est le centre du cercle circonscrit. Si $M$ est le milieu de $[BC]$, on a donc
$$MA=MB=MC.$$

**Étape 3 — Conclure.**
Le milieu de $[BC]$ est bien à égale distance de $A$, $B$ et $C$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Déterminer les deux points $C$.**
On a $a=1+2i$ et $b=4+2i$, donc $b-a=3$. Les deux possibilités sont
$$c_1-a=i(b-a)=3i,\qquad c_2-a=-i(b-a)=-3i.$$
Ainsi
$$c_1=1+2i+3i=1+5i,\qquad c_2=1+2i-3i=1-i.$$

**Étape 2 — Calculer la distance.**
On a
$$c_1-c_2=(1+5i)-(1-i)=6i.$$
Donc
$$C_1C_2=|c_1-c_2|=|6i|=6.$$

**Étape 3 — Élever au carré.**
On obtient $C_1C_2^2=6^2=36$.

> **Conclusion.** On obtient $\boxed{36}$.`,
    r`**Étape 1 — Calculer l'affixe de $C$.**
On a $a=0$ et $b=2+2i$. La condition $\frac{c-a}{b-a}=i$ donne
$$c=i(2+2i)=2i+2i^2=-2+2i.$$
La proposition A est vraie.

**Étape 2 — Calculer $BC^2$ et l'aire.**
Le point $B$ a pour coordonnées $(2\,;\,2)$ et $C$ a pour coordonnées $(-2\,;\,2)$. Donc
$$BC^2=(-2-2)^2+(2-2)^2=16+0=16.$$
La proposition B est vraie. L'aire vaut $\frac12 AB\times AC=\frac12\times AB^2=\frac12\times8=4$, et non $8$ : la proposition C est fausse.

**Étape 3 — Écarter la proposition D.**
Le quotient $\frac{c-a}{b-a}=i$ montre que l'angle droit est en $A$, pas en $B$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C$ a pour affixe $-2+2i$. » et la proposition B : « $BC^2=16$. ».`,
  ],
  "exp-complexes-geometrie-p6-s7": [
    r`**Étape 1 — Traduire l'isocélité en $A$.**
Le triangle $ABC$ est isocèle en $A$ si et seulement si les côtés issus de $A$ sont égaux :
$$AB=AC.$$

**Étape 2 — Traduire avec les affixes.**
Or $AB=|b-a|$ et $AC=|c-a|$. L'égalité s'écrit donc
$$|c-a|=|b-a|.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $|c-a|=|c-b|$, signifie $CA=CB$ : le triangle serait isocèle en $C$, et non en $A$. La proposition C, $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$, caractérise un angle droit en $A$. La proposition D, $c-a=b-a$, donne $c=b$, donc $B=C$, ce qui est exclu. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $|c-a|=|b-a|$ ».`,
    r`**Étape 1 — Calculer $AB$.**
On a $A(0)$ et $B(2)$, donc $AB=|2|=2$. Le triangle est isocèle en $A$ si et seulement si $AC=AB=2$.

**Étape 2 — Exprimer $AC^2$.**
Le point $C$ a pour affixe $c=1+iy$. Donc
$$AC^2=|c-a|^2=1^2+y^2=1+y^2.$$
La condition $AC=2$ équivaut à $AC^2=4$.

**Étape 3 — Résoudre.**
On obtient
$$1+y^2=4\iff y^2=3.$$
Comme $y>0$, on a $y=\sqrt3$, ce qui est cohérent avec un triangle isocèle de côté $2$ et de base $2$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Exprimer le module du quotient.**
Pour $A$, $B$, $C$ distincts,
$$\left|\frac{c-a}{b-a}\right|=\frac{|c-a|}{|b-a|}=\frac{AC}{AB}.$$

**Étape 2 — Établir l'équivalence.**
Le quotient a pour module $1$ si et seulement si $AC=AB$. Cette égalité signifie exactement que le triangle $ABC$ est isocèle en $A$.

**Étape 3 — Conclure.**
L'équivalence annoncée est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les longueurs.**
On a $A(0)$, $B(2)$ et $C(1+i\sqrt3)$. Donc
$$|b-a|=|2|=2,\qquad |c-a|=|1+i\sqrt3|=\sqrt{1^2+3}=\sqrt4=2.$$

**Étape 2 — Former le rapport.**
Ainsi
$$\frac{|c-a|}{|b-a|}=\frac22=1.$$

**Étape 3 — Interpréter.**
Le rapport vaut $1$, donc $AC=AB$ : le triangle $ABC$ est isocèle en $A$. Il est même équilatéral ici, car $BC=|(1+i\sqrt3)-2|=|-1+i\sqrt3|=2$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Calculer les longueurs des côtés.**
Pour $A(0)$, $B(1)$ et $C(1+i)$, on a
$$AB=|1|=1,\qquad AC=|1+i|=\sqrt2,\qquad BC=|(1+i)-1|=|i|=1.$$

**Étape 2 — Identifier les côtés égaux.**
On a $BA=BC=1$ : le triangle est isocèle en $B$. De plus, les vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BC}$ ont pour coordonnées $(-1\,;\,0)$ et $(0\,;\,1)$ ; leur produit scalaire vaut $0$. L'angle en $B$ est donc droit.

**Étape 3 — Conclure et écarter les autres propositions.**
Le triangle est rectangle isocèle en $B$, ce qui correspond à la proposition C. Il n'est ni isocèle en $A$, ni rectangle en $A$, ni équilatéral.

> **Conclusion.** La bonne réponse est la proposition C : « Rectangle isocèle en $B$ ».`,
    r`**Étape 1 — Traduire l'isocélité en $A$.**
Le triangle $ABC$ est isocèle en $A$ si et seulement si $AC=AB$, c'est-à-dire
$$\left|\frac{c-a}{b-a}\right|=\frac{AC}{AB}=1.$$
C'est la proposition A.

**Étape 2 — Écarter les autres propositions.**
La proposition B, avec $i$ ou $-i$, impose en plus un angle droit : elle caractérise un triangle rectangle isocèle en $A$. La proposition C, $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$, caractérise seulement un angle droit en $A$, sans imposer l'égalité des longueurs. La proposition D, avec un quotient réel, correspond à des points alignés.

**Étape 3 — Conclure.**
La condition d'isocélité sans angle droit est bien $\left|\frac{c-a}{b-a}\right|=1$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left|\frac{c-a}{b-a}\right|=1$ ».`,
    r`**Étape 1 — Calculer $AB$.**
On a $A(0)$ et $B(3)$, donc $AB=3$. Le triangle est isocèle en $A$ si et seulement si $AC=3$.

**Étape 2 — Exprimer $AC^2$.**
Pour $C(1+iy)$, on a $c-a=1+iy$, donc
$$AC^2=1^2+y^2=1+y^2.$$
La condition $AC=3$ équivaut à $AC^2=9$.

**Étape 3 — Résoudre.**
Ainsi
$$1+y^2=9\iff y^2=8.$$
Comme $y>0$, on a $y=2\sqrt2$, ce qui donne bien un triangle isocèle en $A$ de côté $3$ et de base $BC$.

> **Conclusion.** On obtient $\boxed{8}$.`,
    r`**Étape 1 — Utiliser le quotient.**
Pour $A$, $B$, $C$ distincts, on a
$$\frac{c-a}{b-a}=\frac{(c-a)\overline{(b-a)}}{|b-a|^2}.$$
Le dénominateur est un réel strictement positif, donc la partie réelle du quotient a le même signe que $\operatorname{Re}\bigl((c-a)\overline{(b-a)}\bigr)$.

**Étape 2 — Interpréter la partie réelle.**
Le nombre $\operatorname{Re}\bigl((c-a)\overline{(b-a)}\bigr)$ est le produit scalaire des vecteurs $\overrightarrow{AC}$ et $\overrightarrow{AB}$. S'il est nul, ces vecteurs sont orthogonaux.

**Étape 3 — Conclure.**
Les droites $(AB)$ et $(AC)$ sont perpendiculaires en $A$ : le triangle $ABC$ est rectangle en $A$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $a=0$, $b=1+i$ et $c=1+2i$, donc
$$b-a=1+i,\qquad c-a=1+2i.$$

**Étape 2 — Calculer le quotient.**
En multipliant par le conjugué $1-i$ :
$$\frac{c-a}{b-a}=\frac{1+2i}{1+i}=\frac{(1+2i)(1-i)}{(1+i)(1-i)}
=\frac{1-i+2i-2i^2}{2}=\frac{3+i}{2}.$$

**Étape 3 — Lire la partie réelle.**
Ainsi
$$\frac{c-a}{b-a}=\frac32+\frac12 i.$$
La partie réelle vaut $\frac32=1{,}5$.

> **Conclusion.** On obtient $\boxed{1{,}5}$.`,
    r`**Étape 1 — Vérifier l'isocélité.**
On a $A(0)$, $B(2)$ et $C(2i)$, donc
$$AB=|2|=2,\qquad AC=|2i|=2.$$
Ainsi $AB=AC$ : la proposition A est vraie.

**Étape 2 — Vérifier l'angle droit.**
On a $b-a=2$ et $c-a=2i$, donc
$$\frac{c-a}{b-a}=\frac{2i}{2}=i.$$
Sa partie réelle est nulle : le triangle est rectangle en $A$, et la proposition B est vraie.

**Étape 3 — Vérifier $BC$ et écarter la proposition D.**
On a
$$BC=|2i-2|=|-2+2i|=\sqrt{4+4}=2\sqrt2.$$
La proposition C est vraie. Comme $BC\ne AB$, le triangle n'est pas équilatéral : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB=AC$ », la proposition B : « $\operatorname{Re}\left(\frac{c-a}{b-a}\right)=0$ » et la proposition C : « $BC=2\sqrt2$ ».`,
    r`**Étape 1 — Relier l'argument à l'angle.**
Pour $A$, $B$, $C$ distincts,
$$\arg\left(\frac{c-a}{b-a}\right)\equiv\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\pmod{2\pi}.$$

**Étape 2 — Traduire la définition du triangle direct.**
Le triangle $ABC$ est direct lorsque les points $A$, $B$, $C$ se suivent dans le sens trigonométrique, c'est-à-dire lorsque l'angle orienté $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$ appartient à $]0\,;\,\pi[$. Cela équivaut à
$$\arg\left(\frac{c-a}{b-a}\right)\in]0\,;\,\pi[.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A correspond à un triangle indirect. La proposition B caractérise un triangle isocèle en $A$. La proposition D caractérise un angle droit en $A$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\arg\left(\frac{c-a}{b-a}\right)\in]0\,;\,\pi[$ ».`,
    r`**Étape 1 — Calculer les vecteurs.**
On a $A(1+i)$, $B(3+2i)$ et $C(2+3i)$. Donc
$$\overrightarrow{AB}\text{ a pour affixe }b-a=(3+2i)-(1+i)=2+i,$$
$$\overrightarrow{AC}\text{ a pour affixe }c-a=(2+3i)-(1+i)=1+2i.$$

**Étape 2 — Calculer le déterminant.**
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont pour coordonnées respectives $(2\,;\,1)$ et $(1\,;\,2)$. Leur déterminant vaut
$$2\times2-1\times1=4-1=3.$$

**Étape 3 — Calculer l'aire.**
L'aire du triangle est la moitié de la valeur absolue du déterminant :
$$\mathcal A=\frac12|3|=\frac32=1{,}5.$$

> **Conclusion.** On obtient $\boxed{1{,}5}$.`,
    r`**Étape 1 — Rappeler les conséquences de l'isocélité.**
Si $ABC$ est isocèle en $A$, alors $AB=AC$, donc $\left|\frac{c-a}{b-a}\right|=1$. Cela ne donne aucune information sur le signe de l'argument du quotient.

**Étape 2 — Donner un contre-exemple indirect.**
Prenons $A(0)$ et $B(1)$, puis $C$ d'affixe $e^{-i\frac{\pi}{3}}=\frac12-i\frac{\sqrt3}{2}$. On a $AB=1$ et $AC=\left|e^{-i\frac{\pi}{3}}\right|=1$ : le triangle est isocèle en $A$ (il est même équilatéral). Mais
$$\arg\left(\frac{c-a}{b-a}\right)=-\frac{\pi}{3}\notin]0\,;\,\pi[,$$
donc le triangle est indirect.

**Étape 3 — Conclure.**
Un triangle isocèle en $A$ peut être direct ou indirect. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire le quotient.**
On a $A(0)$, $B(1+i)$ et $C(2+mi)$, donc
$$\frac{c-a}{b-a}=\frac{2+mi}{1+i}.$$

**Étape 2 — Séparer partie réelle et partie imaginaire.**
En multipliant par $1-i$ :
$$\frac{2+mi}{1+i}=\frac{(2+mi)(1-i)}{(1+i)(1-i)}
=\frac{2-2i+mi-m i^2}{2}
=\frac{2+m+(m-2)i}{2}.$$
La partie réelle vaut donc $\frac{2+m}{2}$.

**Étape 3 — Imposer l'angle droit en $A$.**
Le triangle est rectangle en $A$ si et seulement si la partie réelle du quotient est nulle :
$$\frac{2+m}{2}=0\iff m=-2.$$
Pour $m=-2$, le quotient vaut $-2i$, imaginaire pur non nul, ce qui confirme l'angle droit en $A$.

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier l'isocélité.**
On a $A(0)$, $B(1)$ et $C(i)$, donc $AB=|1|=1$ et $AC=|i|=1$. Ainsi $AB=AC$ : le triangle est isocèle en $A$. La proposition A est vraie.

**Étape 2 — Vérifier le caractère direct et l'angle droit.**
On a $b-a=1$ et $c-a=i$, donc $\frac{c-a}{b-a}=i$. Or $\arg(i)=\frac{\pi}{2}\in]0\,;\,\pi[$ : le triangle est direct, proposition B vraie. De plus, $\operatorname{Re}(i)=0$, donc les droites $(AB)$ et $(AC)$ sont perpendiculaires en $A$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
On a
$$BC=|i-1|=|-1+i|=\sqrt2\ne1.$$
La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le triangle $ABC$ est isocèle en $A$. », la proposition B : « Le triangle $ABC$ est direct. » et la proposition C : « Le triangle $ABC$ est rectangle en $A$. ».`,
    r`**Étape 1 — Traduire l'isocélité en $A$.**
Le triangle $ABC$ est isocèle en $A$ si et seulement si
$$|c-a|=|b-a|,\quad\text{soit}\quad\left|\frac{c-a}{b-a}\right|=1.$$
Posons $z=\frac{c-a}{b-a}$. Alors $|z|=1$ et $z\ne0$.

**Étape 2 — Traduire le caractère indirect.**
Le triangle est indirect si et seulement si l'angle $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$ appartient à $]-\pi\,;\,0[$ modulo $2\pi$, c'est-à-dire si $\arg(z)\in]-\pi\,;\,0[$. Sur cet intervalle, le sinus est strictement négatif, donc $\operatorname{Im}(z)=|z|\sin(\arg z)<0$.

**Étape 3 — Conclure.**
La condition équivalente est donc $|c-a|=|b-a|$ et $\operatorname{Im}\left(\frac{c-a}{b-a}\right)<0$, qui est la proposition B. La proposition A correspond au triangle direct, la proposition C au triangle rectangle isocèle en $A$ et la proposition D à $B=C$.

> **Conclusion.** La bonne réponse est la proposition B : « $|c-a|=|b-a|$ et $\operatorname{Im}\left(\frac{c-a}{b-a}\right)<0$ ».`,
    r`**Étape 1 — Identifier les données de longueur et d'angle.**
On a $AB=AC=4$ et l'angle $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$ vaut $\frac{2\pi}{3}$. L'aire d'un triangle est donnée par
$$\mathcal A=\frac12\times AB\times AC\times\sin\left(\frac{2\pi}{3}\right).$$

**Étape 2 — Calculer l'aire.**
Or $\sin\left(\frac{2\pi}{3}\right)=\frac{\sqrt3}{2}$. Donc
$$\mathcal A=\frac12\times4\times4\times\frac{\sqrt3}{2}=4\sqrt3.$$

**Étape 3 — Élever au carré.**
On obtient
$$\mathcal A^2=(4\sqrt3)^2=16\times3=48.$$

> **Conclusion.** On obtient $\boxed{48}$.`,
    r`**Étape 1 — Utiliser l'isocélité.**
Le triangle $ABC$ est isocèle en $A$, donc $AC=AB$ et
$$\left|\frac{c-a}{b-a}\right|=1.$$
Posons $z=\frac{c-a}{b-a}$. Alors $z\ne0$ et $|z|=1$.

**Étape 2 — Utiliser le caractère direct.**
Le triangle est direct, donc $\arg(z)\in]0\,;\,\pi[$. Sur cet intervalle, le sinus est strictement positif. Comme $z=|z|(\cos(\arg z)+i\sin(\arg z))$, on a
$$\operatorname{Im}(z)=|z|\sin(\arg z)>0.$$

**Étape 3 — Conclure.**
La partie imaginaire du quotient est donc strictement positive. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la condition d'isocélité en $A$.**
On a $A(0)$, $B(2+2i)$ et $C(m+2i)$, donc
$$AB^2=|2+2i|^2=4+4=8,\qquad AC^2=m^2+2^2=m^2+4.$$
L'isocélité en $A$ impose $AC^2=AB^2$, soit
$$m^2+4=8\iff m^2=4\iff m=2\ \text{ou}\ m=-2.$$

**Étape 2 — Éliminer la valeur interdite.**
Pour $m=2$, le point $C$ a pour affixe $2+2i$, donc $C=B$ : ce cas est exclu puisque $C$ doit être distinct de $B$. Il reste $m=-2$, qui donne $C(-2+2i)$.

**Étape 3 — Vérifier le caractère direct.**
Pour $m=-2$,
$$\frac{c-a}{b-a}=\frac{-2+2i}{2+2i}=\frac{(-2+2i)(2-2i)}{8}=\frac{8i}{8}=i.$$
Or $\arg(i)=\frac{\pi}{2}\in]0\,;\,\pi[$ : le triangle est bien direct. La valeur cherchée est $m=-2$.

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier l'égalité des côtés.**
On a $A(0)$, $B(2)$ et $C(-1+i\sqrt3)$. Donc
$$AB=|2|=2,\qquad AC=|-1+i\sqrt3|=\sqrt{1+3}=2.$$
Ainsi $AB=AC$ : la proposition A est vraie.

**Étape 2 — Calculer l'angle et l'orientation.**
On a $b-a=2$ et $c-a=-1+i\sqrt3$, donc
$$\frac{c-a}{b-a}=\frac{-1+i\sqrt3}{2}=-\frac12+i\frac{\sqrt3}{2}=e^{i\frac{2\pi}{3}}.$$
Son argument vaut $\frac{2\pi}{3}\in]0\,;\,\pi[$ : le triangle est direct, proposition B vraie, et l'angle $\widehat{BAC}$ mesure $\frac{2\pi}{3}=120^\circ$, proposition C vraie.

**Étape 3 — Écarter la proposition D.**
La partie réelle du quotient vaut $-\frac12\ne0$, donc les droites $(AB)$ et $(AC)$ ne sont pas perpendiculaires : le triangle n'est pas rectangle en $A$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB=AC$ », la proposition B : « Le triangle $ABC$ est direct. » et la proposition C : « L'angle $\widehat{BAC}$ mesure $120^\circ$. ».`,
  ],
  "exp-complexes-geometrie-p7-s0": [
    r`**Étape 1 — Rappeler la définition de la translation.**
La translation de vecteur $\vec t$ d'affixe $t$ envoie le point $M$ d'affixe $z$ sur le point $M'$ tel que $\overrightarrow{MM'}=\vec t$. Sur les affixes, cela se traduit par l'addition : $z'-z=t$.

**Étape 2 — Identifier l'écriture complexe.**
On obtient donc $z'=z+t$, ce qui correspond à la proposition B.

**Étape 3 — Éliminer les distracteurs.**
A, $z'=tz$, est une multiplication par $t$ : c'est une similitude directe de rapport $|t|$, pas une translation en général. C, $z'=z-t$, est la translation de vecteur d'affixe $-t$. D, $z'=t-z$, n'est pas de la forme $z\mapsto z+t$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $z'=z+t$ ».`,
    r`**Étape 1 — Calculer l'affixe de l'image.**
La translation de vecteur d'affixe $t=1-2i$ a pour écriture $z'=z+t$. Avec $z=2+3i$, on obtient $z'=(2+3i)+(1-2i)=3+i$.

**Étape 2 — Lire la partie imaginaire.**
Le complexe $z'=3+i$ a pour partie réelle $3$ et pour partie imaginaire $1$. Donc $\operatorname{Im}(z')=1$.

**Étape 3 — Vérifier.**
Le point $M$ a pour coordonnées $(2\,;\,3)$ et le vecteur de translation a pour coordonnées $(1\,;\,-2)$. Le point image a donc pour coordonnées $(2+1\,;\,3-2)=(3\,;\,1)$, ce qui correspond bien à $z'=3+i$.

> **Conclusion.** La partie imaginaire de $z'$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Écrire l'écriture complexe.**
Pour la translation de vecteur d'affixe $t$, l'écriture complexe est $z'=z+t$ pour tout point $M$ d'affixe $z$ et son image $M'$ d'affixe $z'$.

**Étape 2 — Montrer l'unicité.**
Supposons que $z'=z+t'$ pour tout $z$. En prenant $z=0$, on obtient $z'=t$ et $z'=t'$, donc $t=t'$. Le complexe $t$ est aussi donné par $t=z'-z$ pour n'importe quel point $M$.

**Étape 3 — Conclure.**
L'écriture complexe d'une translation est bien unique : la réponse est « oui ». C'est le vecteur de la translation qui détermine entièrement celle-ci.

> **Conclusion.** L'écriture $z'=z+t$ est unique pour une translation donnée : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La translation de vecteur d'affixe $t$ est définie par $z'=z+t$ : A est vraie. En retranchant $z$ des deux côtés, on obtient $t=z'-z$ pour tout point $M$ et son image $M'$ : B est vraie.

**Étape 2 — Justifier C.**
Si $t=0$, alors $z'=z$ pour tout $z$ : la translation est l'identité. Réciproquement, si la translation est l'identité, alors pour tout $z$, $z+t=z$, donc $t=0$. C est vraie.

**Étape 3 — Réfuter D.**
Un point fixe vérifie $z'=z$, soit $z+t=z$, donc $t=0$. Ainsi, lorsque $t\ne0$, la translation n'a aucun point fixe ; lorsque $t=0$, tous les points sont fixes. L'affirmation d'un unique point fixe est donc fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Son écriture complexe est $z'=z+t$. », B : « Son vecteur a pour affixe $t=z'-z$ pour tout point $M$ d'affixe $z$ et son image $M'$ d'affixe $z'$. » et C : « Une translation est l'identité si et seulement si $t=0$. ».`,
    r`**Étape 1 — Identifier le vecteur de la translation.**
La translation envoie $A$ sur $B$, donc son vecteur est $\overrightarrow{AB}$. L'affixe de ce vecteur est $t=z_B-z_A$.

**Étape 2 — Calculer.**
On a $t=(4-i)-(1+2i)=4-i-1-2i=3-3i$.

**Étape 3 — Lire la partie réelle.**
Le complexe $t=3-3i$ a pour partie réelle $3$ et pour partie imaginaire $-3$. La partie réelle demandée est donc $3$.

> **Conclusion.** La partie réelle de $t$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Appliquer l'écriture complexe.**
L'origine $O$ a pour affixe $z=0$. La translation de vecteur d'affixe $t=-2+3i$ a pour écriture $z'=z+t$.

**Étape 2 — Calculer.**
On obtient $z'=0+(-2+3i)=-2+3i$.

**Étape 3 — Conclure et éliminer.**
L'affixe de $M'$ est $-2+3i$, ce qui correspond à la proposition C. A est l'opposé $2-3i$, B a une partie imaginaire de signe contraire, D échange partie réelle et partie imaginaire.

> **Conclusion.** La bonne réponse est la proposition C : « $-2+3i$ ».`,
    r`**Étape 1 — Calculer l'affixe de l'image.**
La translation a pour écriture $z'=z+t$. Avec $z=-1+i$ et $t=2-4i$, on obtient $z'=(-1+i)+(2-4i)=1-3i$.

**Étape 2 — Lire la partie imaginaire.**
Le complexe $z'=1-3i$ a pour partie imaginaire $-3$. Donc $\operatorname{Im}(z')=-3$.

**Étape 3 — Vérifier.**
Le point $M(-1\,;\,1)$ est déplacé par le vecteur $(2\,;\,-4)$, donc son image est $(1\,;\,-3)$, d'affixe $1-3i$. La partie imaginaire est bien $-3$.

> **Conclusion.** La partie imaginaire de $z'$ vaut $\boxed{-3}$.`,
    r`**Étape 1 — Écrire la condition de point fixe.**
Un point $M$ d'affixe $z$ est fixe par la translation de vecteur d'affixe $t$ si et seulement si $z'=z$, c'est-à-dire $z+t=z$.

**Étape 2 — Résoudre.**
En retranchant $z$ aux deux membres, on obtient $t=0$. Ainsi, si $t\ne0$, aucun point n'est fixe ; si $t=0$, tous les points sont fixes puisque la translation est l'identité.

**Étape 3 — Conclure.**
Une translation de vecteur d'affixe non nul $t$ ne possède aucun point fixe : la réponse est « non ». Géométriquement, tout point est déplacé du vecteur $\vec t\ne\vec0$.

> **Conclusion.** Puisque $z+t=z$ impose $t=0$, une translation non nulle n'a pas de point fixe : la réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
La translation réciproque de $\tau$, qui défait le déplacement de vecteur d'affixe $t$, est la translation de vecteur d'affixe $-t$. Son écriture complexe est donc $z'=z-t$. A est vraie.

**Étape 2 — Justifier B et C.**
En appliquant $\tau$ puis $\tau^{-1}$, on obtient $z\mapsto z+t\mapsto (z+t)-t=z$. La composée est donc l'identité, d'écriture $z'=z$. B et C sont vraies.

**Étape 3 — Réfuter D.**
Un point fixe de $\tau$ vérifie $z+t=z$, donc $t=0$. Si $t\ne0$, la translation $\tau$ n'a aucun point fixe. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'écriture complexe de $\tau^{-1}$ est $z'=z-t$. », B : « La composée de $\tau$ puis de $\tau^{-1}$ est l'identité. » et C : « La composée de $\tau$ puis de $\tau^{-1}$ a pour écriture $z'=z$. ».`,
    r`**Étape 1 — Calculer les images de $A$ et $B$.**
La translation a pour écriture $z'=z+t$ avec $t=4+i$. Donc $z_{A'}=(1-2i)+(4+i)=5-i$ et $z_{B'}=(3+i)+(4+i)=7+2i$.

**Étape 2 — Calculer l'affixe du milieu.**
Le milieu $I'$ de $[A'B']$ a pour affixe $z_{I'}=\frac{z_{A'}+z_{B'}}{2}=\frac{(5-i)+(7+2i)}{2}=\frac{12+i}{2}=6+\frac12 i$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $z_{I'}$ vaut $\frac12=0{,}5$. On pouvait aussi remarquer que la translation conserve les milieux : le milieu de $[AB]$ a pour affixe $2-\frac12 i$, et l'ajout de $t=4+i$ redonne $6+\frac12 i$.

> **Conclusion.** La partie imaginaire de l'affixe du milieu vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Relier le vecteur aux affixes.**
La translation $\tau$ envoie $A$ sur $B$, donc son vecteur est $\overrightarrow{AB}$. L'affixe de $\overrightarrow{AB}$ est $z_B-z_A$.

**Étape 2 — Calculer.**
On a $z_B-z_A=(5+2i)-(2-i)=5+2i-2+i=3+3i$.

**Étape 3 — Conclure et éliminer.**
L'affixe du vecteur est $3+3i$, ce qui correspond à la proposition B. A est l'opposé, C est la somme $a+b$ et non la différence, D a une partie imaginaire de signe contraire.

> **Conclusion.** La bonne réponse est la proposition B : « $3+3i$ ».`,
    r`**Étape 1 — Identifier le vecteur.**
La translation qui envoie $M$ d'affixe $i$ sur $N$ d'affixe $4+3i$ a pour vecteur $\overrightarrow{MN}$, d'affixe $t=z_N-z_M$.

**Étape 2 — Calculer.**
On a $t=(4+3i)-i=4+2i$.

**Étape 3 — Lire la partie réelle et vérifier.**
La partie réelle de $t$ vaut $4$. On vérifie que $z_M+t=i+(4+2i)=4+3i=z_N$. Géométriquement, le point $M(0\,;\,1)$ est déplacé par le vecteur de coordonnées $(4\,;\,2)$ jusqu'au point $N(4\,;\,3)$, ce qui confirme le calcul.

> **Conclusion.** La partie réelle de $t$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Justifier A et B.**
Une translation est une isométrie : pour deux points $M$ et $N$ d'images $M'$ et $N'$, on a $z_{M'}-z_{N'}=(z_M+t)-(z_N+t)=z_M-z_N$, donc $M'N'=MN$. A est vraie. La même égalité montre que les vecteurs images ont la même affixe, donc les angles orientés sont conservés : B est vraie.

**Étape 2 — Justifier C.**
Une droite $\mathcal D$ d'équation ou de direction donnée est transformée par translation en une droite de même direction : les vecteurs directeurs ne changent pas. L'image est donc une droite parallèle à $\mathcal D$. C est vraie.

**Étape 3 — Réfuter D.**
La translation conserve les distances : le rapport de similitude vaut $1$, et non $|t|$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle conserve les distances. », B : « Elle conserve les angles orientés. » et C : « Elle transforme une droite en une droite qui lui est parallèle. ».`,
    r`**Étape 1 — Appliquer la formule à l'origine.**
L'origine $O$ a pour affixe $z=0$. La translation de vecteur d'affixe $t$ a pour écriture $z'=z+t$.

**Étape 2 — Calculer.**
On obtient $z'=0+t=t$. L'image de $O$ est donc bien le point d'affixe $t$.

**Étape 3 — Interpréter.**
Le vecteur $\overrightarrow{OM'}$ a pour affixe $z'-0=t$, ce qui est cohérent avec le fait que $\overrightarrow{OM'}$ est le vecteur de la translation. L'affirmation est donc vraie.

> **Conclusion.** L'image de l'origine est le point d'affixe $t$ : la réponse est « oui ».`,
    r`**Étape 1 — Composer les deux translations.**
La première translation a pour écriture $z_1=z+t_1$ et la seconde $z_2=z_1+t_2$. En remplaçant, on obtient $z_2=z+t_1+t_2$.

**Étape 2 — Calculer le vecteur composé.**
On a $t_1+t_2=(2-3i)+(-1+5i)=1+2i$. La translation composée a donc pour vecteur d'affixe $1+2i$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $1+2i$ vaut $2$. L'ordre de composition n'importe pas ici puisque l'addition est commutative.

> **Conclusion.** La partie imaginaire du vecteur composé vaut $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la transformation deux fois.**
La transformation $z\mapsto z+t$ donne successivement $z_1=z+t$ puis $z_2=z_1+t$.

**Étape 2 — Calculer.**
On obtient $z_2=(z+t)+t=z+2t$. C'est l'écriture complexe de la translation de vecteur d'affixe $2t$.

**Étape 3 — Conclure et éliminer.**
La composée est la translation de vecteur d'affixe $2t$, proposition D. A n'est vraie que si $2t=0$, B est une expression fantaisiste, C correspondrait à $z'=-z+2\omega$ et non à $z+2t$ en général.

> **Conclusion.** La bonne réponse est la proposition D : « La translation de vecteur d'affixe $2t$. ».`,
    r`**Étape 1 — Traduire la condition sur le vecteur.**
La transformation envoie $A$ d'affixe $1-i$ sur $B$ d'affixe $4+4i$, donc son vecteur a pour affixe $t=z_B-z_A=(4+4i)-(1-i)=3+5i$.

**Étape 2 — Identifier les parties réelle et imaginaire.**
L'écriture donnée est $z'=z+(2k-1)+(k+3)i$, donc le vecteur a pour partie réelle $2k-1$ et pour partie imaginaire $k+3$. On doit donc avoir $2k-1=3$ et $k+3=5$.

**Étape 3 — Résoudre et vérifier.**
La première équation donne $2k=4$, soit $k=2$. La seconde donne $k=5-3=2$. Les deux équations donnent la même valeur $k=2$, ce qui est cohérent.

> **Conclusion.** La valeur du paramètre est $k=\boxed{2}$.`,
    r`**Étape 1 — Justifier A.**
Par définition, la translation de vecteur d'affixe $t$ envoie $M$ sur $M'$ tel que $\overrightarrow{MM'}$ soit le vecteur de la translation. Son affixe est donc $t=z'-z$. A est vraie.

**Étape 2 — Justifier B et C.**
Pour le milieu $I$ de $[AB]$, d'affixe $\frac{a+b}{2}$, l'image a pour affixe $\frac{a+b}{2}+t=\frac{(a+t)+(b+t)}{2}$, qui est bien le milieu de $[A'B']$ : B est vraie. Une translation non nulle a pour écriture $z'=az+b$ avec $a=1$ et $b=t\ne0$ : c'est une similitude directe de rapport $|a|=1$ et d'angle $\arg(a)=0$. C est vraie.

**Étape 3 — Réfuter D.**
Un point fixe vérifie $z+t=z$, donc $t=0$. Pour $t\ne0$, il n'y a aucun point fixe. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $M'$ est l'image de $M$ par la translation de vecteur d'affixe $t$, alors $\overrightarrow{MM'}$ a pour affixe $t$. », B : « L'image du milieu $I$ de $[AB]$ est le milieu de $[A'B']$. » et C : « Une translation de vecteur non nul est une similitude directe de rapport $1$ et d'angle $0$. ».`,
    r`**Étape 1 — Appliquer la formule.**
La translation de vecteur d'affixe $t=0$ a pour écriture complexe $z'=z+t=z+0$.

**Étape 2 — Simplifier.**
On obtient $z'=z$ pour tout point $M$ d'affixe $z$. Chaque point est donc envoyé sur lui-même.

**Étape 3 — Conclure.**
La transformation est bien l'identité du plan : la réponse est « oui ». C'est le seul cas où une translation possède des points fixes, et tous les points sont alors fixes.

> **Conclusion.** Pour $t=0$, on a $z'=z$ pour tout $z$ : la translation est l'identité, la réponse est « oui ».`,
    r`**Étape 1 — Utiliser la conservation des distances.**
Une translation est une isométrie : elle conserve les distances. Donc $A'B'=AB$, et par suite $A'B'^2=AB^2$.

**Étape 2 — Calculer l'affixe de $\overrightarrow{AB}$.**
On a $z_B-z_A=(4+5i)-(2-3i)=4+5i-2+3i=2+8i$.

**Étape 3 — Calculer le carré du module.**
Donc $AB^2=\lvert 2+8i\rvert^2=2^2+8^2=4+64=68$. On vérifie directement avec $A'$ et $B'$ : $A'=3-2i$, $B'=5+6i$, et $z_{B'}-z_{A'}=2+8i$, ce qui redonne $68$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $68$ ».`,
  ],
  "exp-complexes-geometrie-p7-s1": [
    r`**Étape 1 — Relier les affixes par le rapport.**
L'homothétie de centre $\Omega(\omega)$ et de rapport $k$ envoie $M(z)$ sur $M'(z')$ tel que $\overrightarrow{\Omega M'}=k\overrightarrow{\Omega M}$. Sur les affixes, cela donne $z'-\omega=k(z-\omega)$.

**Étape 2 — Identifier la proposition correcte.**
La proposition B est exactement cette écriture. En développant, on obtient $z'=kz+(1-k)\omega$.

**Étape 3 — Éliminer les distracteurs.**
A, $z'=kz+\omega$, omet le terme $-k\omega$ dans la constante. C, $z'=k(z+\omega)$, donne $z'=kz+k\omega$ et ne fixe pas $\Omega$ en général. D, $z'=\omega-kz$, correspond à un rapport $-k$ et non $k$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $z'-\omega=k(z-\omega)$ ».`,
    r`**Étape 1 — Calculer l'affixe de $z-\omega$.**
On a $\omega=1+i$ et $z=2+3i$, donc $z-\omega=(2+3i)-(1+i)=1+2i$.

**Étape 2 — Appliquer l'homothétie de rapport $2$.**
L'écriture est $z'-\omega=2(z-\omega)$, donc $z'-\omega=2(1+2i)=2+4i$, puis $z'=\omega+2+4i=(1+i)+(2+4i)=3+5i$.

**Étape 3 — Lire la partie imaginaire.**
Le complexe $z'=3+5i$ a pour partie imaginaire $5$. On vérifie que $\overrightarrow{\Omega M'}$ a pour affixe $2+4i$, soit bien le double de $\overrightarrow{\Omega M}$ d'affixe $1+2i$.

> **Conclusion.** La partie imaginaire de $z'$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Exprimer les distances.**
Pour l'homothétie de centre $\Omega$ et de rapport $k$, on a $z_{M'}-\omega=k(z_M-\omega)$ et $z_{N'}-\omega=k(z_N-\omega)$. En retranchant, $z_{M'}-z_{N'}=k(z_M-z_N)$.

**Étape 2 — Passer aux modules.**
On en déduit $M'N'=\lvert z_{M'}-z_{N'}\rvert=\lvert k\rvert\,\lvert z_M-z_N\rvert=\lvert k\rvert\,MN$. Toutes les distances sont donc multipliées par le même réel $|k|$.

**Étape 3 — Conclure.**
Une homothétie de rapport $k$ multiplie bien toutes les distances par $|k|$ : la réponse est « oui ». En particulier, elle conserve les distances seulement lorsque $|k|=1$.

> **Conclusion.** Puisque $M'N'=|k|\,MN$, les distances sont multipliées par $|k|$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Pour $M=\Omega$, on a $z=\omega$, donc $z'-\omega=k(\omega-\omega)=0$, d'où $z'=\omega$. Le centre est fixe : A est vraie.

**Étape 2 — Justifier B et C.**
Le vecteur $\overrightarrow{\Omega M'}$ est le produit du vecteur $\overrightarrow{\Omega M}$ par le réel $k$. Si $k>0$, les deux vecteurs ont le même sens et $M$, $M'$ sont du même côté de $\Omega$ : B est vraie. Si $k<0$, ils ont des sens contraires et $M$, $M'$ sont de part et d'autre de $\Omega$ : C est vraie.

**Étape 3 — Réfuter D.**
On a $M'N'=|k|\,MN$. Les distances ne sont conservées que si $|k|=1$ ; pour $k=2$ par exemple, elles sont doublées. D est donc fausse en général.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le centre $\Omega$ est fixe. », B : « Pour $k>0$, les points $M$ et $M'$ sont du même côté de $\Omega$. » et C : « Pour $k<0$, les points $M$ et $M'$ sont de part et d'autre de $\Omega$. ».`,
    r`**Étape 1 — Écrire l'écriture complexe.**
Le centre est l'origine $O$, d'affixe $0$. L'homothétie de centre $O$ et de rapport $k$ a donc pour écriture $z'=kz$.

**Étape 2 — Calculer le rapport.**
On a $z_A=1+2i$ et $z_{A'}=3+6i$. Donc $k=\frac{z_{A'}}{z_A}=\frac{3+6i}{1+2i}$. En remarquant que $3+6i=3(1+2i)$, on obtient $k=3$.

**Étape 3 — Vérifier.**
Le rapport $k=3$ est bien un réel non nul. On a $3\times(1+2i)=3+6i$, donc $A'$ est bien l'image de $A$ par l'homothétie de centre $O$ et de rapport $3$.

> **Conclusion.** Le rapport de l'homothétie est $k=\boxed{3}$.`,
    r`**Étape 1 — Appliquer la formule générale.**
Pour une homothétie de centre $\Omega(\omega)$ et de rapport $k$, on a $z'-\omega=k(z-\omega)$. Ici $k=-1$.

**Étape 2 — Développer.**
On obtient $z'-\omega=-(z-\omega)=-z+\omega$, donc $z'=-z+2\omega$, que l'on écrit aussi $z'=2\omega-z$.

**Étape 3 — Conclure et éliminer.**
L'écriture est $z'=2\omega-z$, proposition C : c'est la symétrie centrale de centre $\Omega$. A et B ont un signe ou un coefficient incorrect sur $\omega$, D double $z$ au lieu de le transformer en son opposé.

> **Conclusion.** La bonne réponse est la proposition C : « $z'=2\omega-z$ ».`,
    r`**Étape 1 — Identifier le rapport.**
Une symétrie centrale de centre $\Omega$ est l'homothétie de centre $\Omega$ et de rapport $k=-1$. Son écriture complexe est donc $z'=2\omega-z$.

**Étape 2 — Calculer.**
Avec $\omega=1-2i$ et $z=3+i$, on obtient $z'=2(1-2i)-(3+i)=2-4i-3-i=-1-5i$.

**Étape 3 — Lire la partie réelle.**
La partie réelle de $z'$ vaut $-1$. On vérifie que $\Omega$ est bien le milieu de $[MM']$ : $\frac{z+z'}{2}=\frac{(3+i)+(-1-5i)}{2}=\frac{2-4i}{2}=1-2i=\omega$.

> **Conclusion.** La partie réelle de $z'$ vaut $\boxed{-1}$.`,
    r`**Étape 1 — Interpréter le signe du rapport.**
Pour une homothétie de centre $\Omega$ et de rapport $k$, on a $\overrightarrow{\Omega M'}=k\overrightarrow{\Omega M}$. Ici $k=-2<0$.

**Étape 2 — En déduire la position.**
Le coefficient $k$ est négatif : les vecteurs $\overrightarrow{\Omega M}$ et $\overrightarrow{\Omega M'}$ ont des sens contraires. Les points $M$ et $M'$ sont donc situés de part et d'autre du centre $\Omega$, sur la même droite $(\Omega M)$.

**Étape 3 — Conclure.**
Pour $k=-2$, les points $M$ et $M'$ sont bien de part et d'autre de $\Omega$ : la réponse est « oui ». De plus, $M'$ est deux fois plus éloigné de $\Omega$ que $M$.

> **Conclusion.** Puisque $k=-2<0$, les points $M$ et $M'$ sont de part et d'autre de $\Omega$ : la réponse est « oui ».`,
    r`**Étape 1 — Rappeler la forme d'une homothétie.**
Une homothétie a pour écriture complexe $z'=kz+b$ avec $k\in\mathbb{R}^*$ et $b\in\mathbb{C}$. Son rapport est le coefficient réel $k$ de $z$.

**Étape 2 — Examiner chaque transformation.**
A : $z'=2z+1$, coefficient $k=2$ réel non nul, donc homothétie de rapport $2$ et de centre d'affixe $\frac{1}{1-2}=-1$. B : $z'=3z$, homothétie de centre $O$ et de rapport $3$. C : $z'=-z+4$, homothétie de rapport $-1$, c'est la symétrie centrale de centre $2$. D : $z'=iz$, le coefficient $i$ n'est pas réel : c'est la rotation de centre $O$ et d'angle $\frac{\pi}{2}$.

**Étape 3 — Conclure.**
Les transformations A, B et C sont des homothéties, D n'en est pas une.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $z'=2z+1$ », B : « $z'=3z$ » et C : « $z'=-z+4$ ».`,
    r`**Étape 1 — Écrire la condition de point fixe.**
Le centre $\Omega$ d'affixe $\omega$ de l'homothétie $z'=2z-3$ vérifie $z'=z$ pour $z=\omega$, soit $\omega=2\omega-3$.

**Étape 2 — Résoudre.**
On obtient $\omega-2\omega=-3$, c'est-à-dire $-\omega=-3$, donc $\omega=3$. Le centre est le point d'affixe $3$.

**Étape 3 — Vérifier.**
L'image de $\omega=3$ est $2\times3-3=3=\omega$. Le centre est bien fixe. La partie réelle de $\omega=3$ vaut $3$.

> **Conclusion.** La partie réelle de $\omega$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Écrire l'équation du centre.**
Le centre $\Omega$ d'affixe $\omega$ de l'homothétie $z'=3z-4$ est l'unique point fixe : il vérifie $\omega=3\omega-4$.

**Étape 2 — Résoudre.**
On a $\omega-3\omega=-4$, soit $-2\omega=-4$, donc $\omega=2$. Le centre est le point d'affixe $2$.

**Étape 3 — Vérifier et éliminer.**
On vérifie que l'image de $2$ est $3\times2-4=2$. A donne $-2$ (erreur de signe), C donne $4$ (confusion avec le terme constant), D donne $\frac43$ (division par $3$ au lieu de $2$). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Le point d'affixe $2$ ».`,
    r`**Étape 1 — Écrire la relation des affixes.**
L'homothétie de centre $\Omega(1)$ et de rapport $k$ vérifie $z_{M'}-1=k(z_M-1)$. Avec $z_M=3+2i$ et $z_{M'}=7+6i$, on obtient $z_M-1=2+2i$ et $z_{M'}-1=6+6i$.

**Étape 2 — Calculer le rapport.**
On a $k=\frac{z_{M'}-1}{z_M-1}=\frac{6+6i}{2+2i}$. Comme $6+6i=3(2+2i)$, on obtient $k=3$.

**Étape 3 — Vérifier.**
Le rapport $k=3$ est réel non nul. On vérifie que $1+3\big((3+2i)-1\big)=1+3(2+2i)=1+6+6i=7+6i=z_{M'}$. Le résultat est cohérent.

> **Conclusion.** Le rapport de l'homothétie est $k=\boxed{3}$.`,
    r`**Étape 1 — Justifier A et B.**
L'homothétie transforme une droite en une droite parallèle : en effet, pour deux points $M,N$ de la droite, $z_{M'}-z_{N'}=k(z_M-z_N)$ est colinéaire à $z_M-z_N$. A est vraie. Le centre $\Omega$ vérifie $z'-\omega=k(\omega-\omega)=0$, donc il est fixe : B est vraie.

**Étape 2 — Justifier C.**
Pour $k=-1$, l'écriture devient $z'-\omega=-(z-\omega)$, soit $z'=2\omega-z$ : c'est exactement la symétrie centrale de centre $\Omega$. C est vraie.

**Étape 3 — Réfuter D.**
Les distances sont multipliées par $|k|$, donc les aires sont multipliées par $|k|^2=k^2$ et non par $k$. Pour $k=-3$ par exemple, les aires sont multipliées par $9$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'image d'une droite est une droite qui lui est parallèle. », B : « Le centre $\Omega$ est fixe. » et C : « Si $k=-1$, c'est la symétrie centrale de centre $\Omega$. ».`,
    r`**Étape 1 — Appliquer la formule.**
L'écriture de l'homothétie de centre $\Omega(\omega)$ et de rapport $k=1$ est $z'-\omega=1\times(z-\omega)$.

**Étape 2 — Simplifier.**
On obtient $z'-\omega=z-\omega$, donc $z'=z$ pour tout point $M$ d'affixe $z$. Chaque point est envoyé sur lui-même.

**Étape 3 — Conclure.**
La transformation est bien l'identité : la réponse est « oui ». Pour $k=1$, le centre n'est plus unique et tous les points sont fixes ; c'est pourquoi on réserve souvent l'étude du centre au cas $k\ne1$.

> **Conclusion.** Pour $k=1$, on a $z'=z$ pour tout point : la transformation est l'identité, la réponse est « oui ».`,
    r`**Étape 1 — Calculer $z-\omega$.**
On a $\omega=2-i$ et $z=1+2i$. Donc $z-\omega=(1+2i)-(2-i)=-1+3i$.

**Étape 2 — Appliquer le rapport $k=-2$.**
On a $z'-\omega=-2(z-\omega)=-2(-1+3i)=2-6i$. Donc $z'=\omega+(2-6i)=(2-i)+(2-6i)=4-7i$.

**Étape 3 — Lire la partie imaginaire.**
Le complexe $z'=4-7i$ a pour partie imaginaire $-7$. On vérifie que $\overrightarrow{\Omega M'}$ a pour affixe $2-6i=-2(-1+3i)$, ce qui correspond bien à un rapport $-2$.

> **Conclusion.** La partie imaginaire de $z'$ vaut $\boxed{-7}$.`,
    r`**Étape 1 — Écrire les deux relations.**
Pour une homothétie de rapport $k$ et de centre $\Omega(\omega)$, on a $z_{M'}-\omega=k(z_M-\omega)$ et $z_{N'}-\omega=k(z_N-\omega)$.

**Étape 2 — Retrancher les deux égalités.**
En soustrayant membre à membre, les $\omega$ s'éliminent : $z_{M'}-z_{N'}=k(z_M-z_N)$. C'est la traduction du fait que $\overrightarrow{M'N'}=k\overrightarrow{MN}$.

**Étape 3 — Conclure et éliminer.**
La bonne égalité est donc $z_{M'}-z_{N'}=k(z_M-z_N)$, proposition D. A ajoute $k$ au lieu de multiplier, B utilise l'inverse $\frac1k$, C utilise $k^2$ au lieu de $k$.

> **Conclusion.** La bonne réponse est la proposition D : « $z_{M'}-z_{N'}=k(z_M-z_N)$ ».`,
    r`**Étape 1 — Relier les aires au rapport.**
Pour une homothétie de rapport $k$, les distances sont multipliées par $|k|$. Une aire, qui est proportionnelle au carré des longueurs, est donc multipliée par $|k|^2=k^2$.

**Étape 2 — Calculer le facteur.**
Ici $k=-3$, donc $k^2=(-3)^2=9$. L'aire du triangle image vaut $A'=9\times5=45$.

**Étape 3 — Vérifier.**
Le signe négatif du rapport n'a pas d'effet sur l'aire : il correspond simplement à un triangle image situé de l'autre côté du centre. Le facteur d'aire est bien $9$, d'où $A'=45$.

> **Conclusion.** L'aire du triangle image vaut $A'=\boxed{45}$.`,
    r`**Étape 1 — Justifier A et B.**
L'écriture de l'homothétie de centre $\Omega(\omega)$ et de rapport $k$ est $z'-\omega=k(z-\omega)$ : A est vraie. En développant, $z'-\omega=kz-k\omega$, donc $z'=kz+(1-k)\omega$ : B est vraie.

**Étape 2 — Justifier C.**
Pour $k=-1$, la formule donne $z'-\omega=-(z-\omega)$, soit $z'=2\omega-z$, qui est la symétrie centrale de centre $\Omega$. C est vraie.

**Étape 3 — Réfuter D.**
Avec $k=2$ et $\omega=1+i$, l'écriture développée donne $z'=kz+(1-k)\omega=2z+(1-2)(1+i)=2z-(1+i)=2z-1-i$, et non $2z+1-i$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'écriture complexe de l'homothétie de centre $\Omega(\omega)$ et de rapport $k$ est $z'-\omega=k(z-\omega)$. », B : « Son écriture développée est $z'=kz+(1-k)\omega$. » et C : « Si $k=-1$, on obtient la symétrie centrale de centre $\Omega$. ».`,
    r`**Étape 1 — Interpréter le rapport positif.**
Pour l'homothétie de centre $\Omega$ et de rapport $k$, on a $\overrightarrow{\Omega M'}=k\overrightarrow{\Omega M}$. Ici $k=3>0$.

**Étape 2 — En déduire la position.**
Le coefficient $k$ est strictement positif : les vecteurs $\overrightarrow{\Omega M}$ et $\overrightarrow{\Omega M'}$ ont le même sens. Les points $M$ et $M'$ sont donc situés du même côté de $\Omega$, sur la demi-droite issue de $\Omega$ passant par $M$.

**Étape 3 — Conclure.**
Pour $k=3$, les points $M$ et $M'$ sont bien du même côté de $\Omega$ : la réponse est « oui ». De plus, $M'$ est trois fois plus éloigné de $\Omega$ que $M$.

> **Conclusion.** Puisque $k=3>0$, les points $M$ et $M'$ sont du même côté de $\Omega$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $\omega=1+2i$, $z_A=3-2i$ et $z_B=-3+10i$. Donc $z_A-\omega=(3-2i)-(1+2i)=2-4i$ et $z_B-\omega=(-3+10i)-(1+2i)=-4+8i$.

**Étape 2 — Chercher le rapport réel $k$.**
On doit avoir $z_B-\omega=k(z_A-\omega)$. Or $-4+8i=-2(2-4i)$, donc $k=-2$. Le rapport est bien un réel non nul.

**Étape 3 — Vérifier et éliminer.**
On vérifie que $\omega+k(z_A-\omega)=(1+2i)-2(2-4i)=1+2i-4+8i=-3+10i=z_B$. Les autres valeurs ne conviennent pas : $2$ donne $5-6i$, $-\frac12$ donne $2i$ et $3$ donne $7-10i$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-2$ ».`,
  ],
  "exp-complexes-geometrie-p7-s2": [
    r`**Étape 1 — Relier les affixes par l'angle.**
La rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ envoie $M(z)$ sur $M'(z')$ en conservant la distance à $\Omega$ et en tournant de l'angle $\alpha$. Donc $\frac{z'-\omega}{z-\omega}$ a pour module $1$ et pour argument $\alpha$, d'où $\frac{z'-\omega}{z-\omega}=e^{i\alpha}$.

**Étape 2 — Isoler $z'$.**
On obtient $z'-\omega=e^{i\alpha}(z-\omega)$, ce qui correspond à la proposition B. En développant : $z'=e^{i\alpha}z+(1-e^{i\alpha})\omega$.

**Étape 3 — Éliminer les distracteurs.**
A est la rotation de centre $O$ et non de centre $\Omega$. C oublie le facteur $(z-\omega)$ en bas et ne fixe pas $\Omega$ en général. D utilise $z+\omega$ au lieu de $z-\omega$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $z'-\omega=e^{i\alpha}(z-\omega)$ ».`,
    r`**Étape 1 — Appliquer la rotation.**
Pour la rotation de centre $O$ et d'angle $\frac{\pi}{2}$, on a $e^{i\pi/2}=i$, donc l'écriture complexe est $z'=iz$.

**Étape 2 — Calculer.**
Avec $z=2+3i$, on obtient $z'=i(2+3i)=2i+3i^2=2i-3=-3+2i$.

**Étape 3 — Lire la partie réelle.**
La partie réelle de $z'=-3+2i$ vaut $-3$. On vérifie géométriquement que le point $M(2\,;\,3)$ tourne d'un quart de tour autour de l'origine vers le point $(-3\,;\,2)$.

> **Conclusion.** La partie réelle de $z'$ vaut $\boxed{-3}$.`,
    r`**Étape 1 — Calculer l'exponentielle complexe.**
Pour $\alpha=\pi$, on a $e^{i\pi}=\cos\pi+i\sin\pi=-1$.

**Étape 2 — Appliquer la formule.**
L'écriture de la rotation de centre $O$ et d'angle $\pi$ est $z'=e^{i\pi}z=-z$.

**Étape 3 — Conclure.**
La rotation de centre $O$ et d'angle $\pi$ a bien pour écriture $z'=-z$ : la réponse est « oui ». C'est aussi la symétrie centrale de centre $O$, qui envoie $M(z)$ sur son symétrique par rapport à l'origine.

> **Conclusion.** Pour $\alpha=\pi$, $e^{i\pi}=-1$, donc $z'=-z$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Pour une rotation de centre $O$, l'écriture est $z'=e^{i\alpha}z$. Avec $\alpha=\frac{\pi}{2}$, $e^{i\alpha}=i$, donc $z'=iz$ : A est vraie. Avec $\alpha=-\frac{\pi}{2}$, $e^{i\alpha}=-i$, donc $z'=-iz$ : B est vraie.

**Étape 2 — Justifier C.**
Pour $\alpha=\pi$, on a $e^{i\pi}=-1$, donc $z'=-z$ : C est vraie.

**Étape 3 — Réfuter D.**
La rotation d'angle $\pi$ ne laisse pas les points fixes : elle envoie $M(z)$ sur son opposé $-z$, qui est différent de $z$ sauf si $z=0$. L'écriture $z'=z$ serait l'identité, d'angle $0$ et non $\pi$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La rotation de centre $O$ et d'angle $\frac{\pi}{2}$ a pour écriture $z'=iz$. », B : « La rotation de centre $O$ et d'angle $-\frac{\pi}{2}$ a pour écriture $z'=-iz$. » et C : « La rotation de centre $O$ et d'angle $\pi$ a pour écriture $z'=-z$. ».`,
    r`**Étape 1 — Écrire la rotation.**
Pour la rotation de centre $O$ et d'angle $-\frac{\pi}{2}$, on a $e^{-i\pi/2}=-i$, donc l'écriture complexe est $z'=-iz$.

**Étape 2 — Calculer.**
Avec $z=1-2i$, on obtient $z'=-i(1-2i)=-i+2i^2=-i-2=-2-i$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $z'=-2-i$ vaut $-1$. On vérifie que le point $M(1\,;\,-2)$ tourne d'un quart de tour dans le sens indirect autour de l'origine vers le point $(-2\,;\,-1)$.

> **Conclusion.** La partie imaginaire de $z'$ vaut $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser l'écriture de la rotation.**
La rotation de centre $A(a)$ et d'angle $\frac{\pi}{2}$ a pour écriture $z' - a=i(z-a)$. Pour l'origine $O$, on a $z=0$, donc $z_B-a=i(0-a)=-ia$.

**Étape 2 — Calculer $z_B-a$.**
Avec $a=2-i$, on obtient $-ia=-i(2-i)=-2i+i^2=-1-2i$.

**Étape 3 — Ajouter $a$ et conclure.**
Donc $z_B=a+(-1-2i)=(2-i)+(-1-2i)=1-3i$. La proposition C est la bonne. A et B sont des erreurs de signe, D oublie d'ajouter $a$ ou se trompe dans le calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $1-3i$ ».`,
    r`**Étape 1 — Identifier la transformation.**
Une rotation d'angle $\pi$ a pour écriture $z'-\omega=e^{i\pi}(z-\omega)=-(z-\omega)$, donc $z'=2\omega-z$. C'est la symétrie centrale de centre $\Omega$.

**Étape 2 — Calculer.**
Avec $\omega=1+2i$ et $z=3-i$, on obtient $z'=2(1+2i)-(3-i)=2+4i-3+i=-1+5i$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $z'=-1+5i$ vaut $5$. On vérifie que $\Omega$ est le milieu de $[MM']$ : $\frac{z+z'}{2}=\frac{(3-i)+(-1+5i)}{2}=\frac{2+4i}{2}=1+2i=\omega$.

> **Conclusion.** La partie imaginaire de $z'$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Exprimer les vecteurs images.**
Pour la rotation $r$ de centre $\Omega$ et d'angle $\alpha$, on a $z_{M'}-\omega=e^{i\alpha}(z_M-\omega)$ et $z_{N'}-\omega=e^{i\alpha}(z_N-\omega)$.

**Étape 2 — Calculer la distance image.**
En retranchant, $z_{M'}-z_{N'}=e^{i\alpha}(z_M-z_N)$. En passant aux modules et en utilisant $\lvert e^{i\alpha}\rvert=1$, on obtient $M'N'=\lvert e^{i\alpha}\rvert\,MN=MN$.

**Étape 3 — Conclure.**
Une rotation conserve bien toutes les distances : la réponse est « oui ». C'est une isométrie du plan, comme la translation.

> **Conclusion.** Puisque $M'N'=\lvert e^{i\alpha}\rvert\,MN=MN$, la rotation conserve les distances : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Une rotation est une isométrie : elle conserve les distances, donc A est vraie. L'écriture $z'-\omega=e^{i\alpha}(z-\omega)$ est la définition même de la rotation de centre $\Omega$ et d'angle $\alpha$ : B est vraie.

**Étape 2 — Justifier C.**
Un point fixe vérifie $z-\omega=e^{i\alpha}(z-\omega)$, soit $(1-e^{i\alpha})(z-\omega)=0$. Si $\alpha$ n'est pas un multiple de $2\pi$, alors $e^{i\alpha}\ne1$ et on obtient $z=\omega$ : le centre $\Omega$ est l'unique point fixe. C est vraie.

**Étape 3 — Réfuter D.**
Une rotation d'angle $\alpha$ transforme une droite de direction $\theta$ en une droite de direction $\theta+\alpha$. Les deux droites ne sont parallèles que si $\alpha\equiv0\pmod{\pi}$, ce qui n'est pas toujours le cas (par exemple $\alpha=\frac{\pi}{2}$ donne des droites perpendiculaires). D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle conserve les distances. », B : « Son écriture complexe est $z'-\omega=e^{i\alpha}(z-\omega)$. » et C : « Si $\alpha$ n'est pas un multiple de $2\pi$, elle possède un unique point fixe $\Omega$. ».`,
    r`**Étape 1 — Écrire la rotation.**
La rotation de centre $\Omega(\omega)$ et d'angle $\frac{\pi}{2}$ a pour écriture $z'-\omega=i(z-\omega)$. Pour l'origine, $z=0$.

**Étape 2 — Calculer.**
On a $z'-\omega=i(0-\omega)=-i\omega$. Avec $\omega=1-i$, $-i\omega=-i(1-i)=-i+i^2=-1-i$. Donc $z'=\omega+(-1-i)=(1-i)+(-1-i)=-2i$.

**Étape 3 — Lire la partie imaginaire.**
Le complexe $z'=-2i$ a pour partie imaginaire $-2$. On vérifie que $\overrightarrow{\Omega M'}$ a pour affixe $-1-i$, de module $\sqrt2$, égal à $\lvert\omega\rvert=\sqrt2$, et que $\frac{-1-i}{-1+i}=i$.

> **Conclusion.** La partie imaginaire de $z'$ vaut $\boxed{-2}$.`,
    r`**Étape 1 — Appliquer la formule générale.**
Pour une rotation de centre $\Omega(\omega)$ et d'angle $\alpha$, on a $z'-\omega=e^{i\alpha}(z-\omega)$, soit $z'=e^{i\alpha}z+(1-e^{i\alpha})\omega$.

**Étape 2 — Remplacer.**
Ici $\omega=2$ et $e^{i\pi/2}=i$. On obtient $z'=iz+(1-i)\times2=iz+2-2i$.

**Étape 3 — Conclure et éliminer.**
L'écriture est $z'=iz+2-2i$, proposition B. A est la rotation de centre $O$, C oublie le terme $-2i$, D se trompe sur le signe de la partie imaginaire de la constante.

> **Conclusion.** La bonne réponse est la proposition B : « $z'=iz+(2-2i)$ ».`,
    r`**Étape 1 — Calculer $z-\omega$.**
On a $\omega=1+i$ et $z=3-i$, donc $z-\omega=(3-i)-(1+i)=2-2i$.

**Étape 2 — Multiplier par $i$.**
On obtient $i(z-\omega)=i(2-2i)=2i-2i^2=2+2i$. Puis $z'=\omega+2+2i=(1+i)+(2+2i)=3+3i$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $z'=3+3i$ vaut $3$. On vérifie que $\lvert z'-\omega\rvert=\lvert 2+2i\rvert=\sqrt8$ et $\lvert z-\omega\rvert=\lvert 2-2i\rvert=\sqrt8$, donc la distance à $\Omega$ est conservée.

> **Conclusion.** La partie imaginaire de $z'$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Justifier A.**
En développant $z'-\omega=e^{i\alpha}(z-\omega)$, on obtient $z'=e^{i\alpha}z-e^{i\alpha}\omega+\omega=e^{i\alpha}z+(1-e^{i\alpha})\omega$. A est vraie.

**Étape 2 — Justifier B et C.**
Un point fixe vérifie $(1-e^{i\alpha})(z-\omega)=0$. Si $e^{i\alpha}\ne1$, alors $z=\omega$ : le point $\Omega$ est l'unique point fixe. B est vraie. Si $\omega=0$, l'écriture devient $z'=e^{i\alpha}z$, ce qui est la rotation de centre $O$ et d'angle $\alpha$. C est vraie.

**Étape 3 — Réfuter D.**
Pour $z'=e^{i\alpha}z+b$ avec $b\ne0$, le centre est le point fixe $\omega=\frac{b}{1-e^{i\alpha}}$, qui n'est pas $O$ en général. Seule la transformation $z'=e^{i\alpha}z$ (soit $b=0$) a pour centre $O$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle s'écrit $z'=e^{i\alpha}z+(1-e^{i\alpha})\omega$. », B : « Si $e^{i\alpha}\ne1$, le point $\Omega$ est son unique point fixe. » et C : « L'écriture $z'=e^{i\alpha}z$ correspond à la rotation de centre $O$ et d'angle $\alpha$. ».`,
    r`**Étape 1 — Simplifier l'exponentielle.**
Pour $\alpha=2\pi$, on a $e^{2i\pi}=\cos(2\pi)+i\sin(2\pi)=1$.

**Étape 2 — Appliquer la formule.**
L'écriture devient $z'-\omega=1\times(z-\omega)=z-\omega$, donc $z'=z$ pour tout point $M$ d'affixe $z$.

**Étape 3 — Conclure.**
La rotation d'angle $2\pi$ est bien l'identité : la réponse est « oui ». Un tour complet ramène chaque point sur lui-même ; c'est cohérent avec le fait que deux angles différant d'un multiple de $2\pi$ définissent la même rotation.

> **Conclusion.** Puisque $e^{2i\pi}=1$, on a $z'=z$ pour tout point : la réponse est « oui ».`,
    r`**Étape 1 — Identifier la transformation.**
Pour $\alpha=\pi$, on a $e^{i\pi}=-1$, donc $z'-\omega=-(z-\omega)$ et $z'=2\omega-z$. C'est la symétrie centrale de centre $\Omega$.

**Étape 2 — Calculer.**
Avec $\omega=-2+i$ et $z=4+3i$, on obtient $z'=2(-2+i)-(4+3i)=-4+2i-4-3i=-8-i$.

**Étape 3 — Lire la partie réelle.**
La partie réelle de $z'=-8-i$ vaut $-8$. On vérifie que le milieu de $[MM']$ est $\Omega$ : $\frac{(4+3i)+(-8-i)}{2}=\frac{-4+2i}{2}=-2+i=\omega$.

> **Conclusion.** La partie réelle de $z'$ vaut $\boxed{-8}$.`,
    r`**Étape 1 — Écrire la relation fondamentale.**
Pour la rotation de centre $\Omega(\omega)$ et d'angle $\alpha$, l'image $M'$ d'affixe $z'$ du point $M$ d'affixe $z$ vérifie $z'-\omega=e^{i\alpha}(z-\omega)$.

**Étape 2 — Isoler l'exponentielle.**
Comme $M\ne\Omega$ (sinon $z-\omega=0$ et le quotient n'a pas de sens), on peut diviser par $z-\omega$ : $\frac{z'-\omega}{z-\omega}=e^{i\alpha}$.

**Étape 3 — Conclure et éliminer.**
Le quotient correct est $\frac{z'-\omega}{z-\omega}$, proposition A. B utilise $z+\omega$, C oublie le centre $\Omega$, D est l'inverse du quotient cherché.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{z'-\omega}{z-\omega}$ ».`,
    r`**Étape 1 — Calculer $z-\omega$.**
On a $\omega=1+i$ et $z=3+2i$, donc $z-\omega=(3+2i)-(1+i)=2+i$.

**Étape 2 — Appliquer la rotation d'angle $\frac{\pi}{2}$.**
On multiplie par $i$ : $i(z-\omega)=i(2+i)=2i+i^2=-1+2i$. Puis $z'=\omega+(-1+2i)=(1+i)+(-1+2i)=3i$.

**Étape 3 — Lire la partie réelle.**
Le complexe $z'=3i$ a pour partie réelle $0$. On vérifie que $\lvert z'-\omega\rvert=\lvert -1+2i\rvert=\sqrt5=\lvert 2+i\rvert$, donc la distance à $\Omega$ est conservée.

> **Conclusion.** La partie réelle de $z'$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Justifier A.**
Dans la rotation de centre $\Omega(\omega)$ et d'angle $\alpha$, on a $z'-\omega=e^{i\alpha}(z-\omega)$. Le quotient $\frac{z'-\omega}{z-\omega}$ a donc pour argument $\alpha$ : $\left(\overrightarrow{\Omega M}\,;\overrightarrow{\Omega M'}\right)\equiv\alpha\pmod{2\pi}$. A est vraie.

**Étape 2 — Justifier B et C.**
La rotation est une isométrie : pour tous $M,N$, $M'N'=\lvert e^{i\alpha}\rvert\,MN=MN$. B est vraie. Elle ajoute le même angle $\alpha$ à tous les angles orientés : si $\left(\overrightarrow{MN}\,;\overrightarrow{PQ}\right)\equiv\theta$, alors $\left(\overrightarrow{M'N'}\,;\overrightarrow{P'Q'}\right)\equiv(\theta+\alpha)-\alpha\equiv\theta$. Elle conserve donc les angles orientés. C est vraie.

**Étape 3 — Réfuter D.**
On a $\lvert e^{i\alpha}\rvert=1$ pour tout réel $\alpha$, et non $\cos\alpha$. Les distances sont donc conservées et non multipliées par $\cos\alpha$, qui peut d'ailleurs être négatif. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On a $\left(\overrightarrow{\Omega M}\,;\overrightarrow{\Omega M'}\right)\equiv\alpha\pmod{2\pi}$ pour tout point $M$ d'image $M'$. », B : « Elle conserve les distances. » et C : « Elle conserve les angles orientés. ».`,
    r`**Étape 1 — Écrire la condition de point fixe.**
Un point d'affixe $z$ est fixe par la rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ si et seulement si $z-\omega=e^{i\alpha}(z-\omega)$, soit $(1-e^{i\alpha})(z-\omega)=0$.

**Étape 2 — Étudier le facteur $1-e^{i\alpha}$.**
Pour $\alpha=\frac{\pi}{3}$, on a $e^{i\pi/3}=\frac12+i\frac{\sqrt3}{2}\ne1$. Donc $1-e^{i\alpha}\ne0$ et l'équation impose $z-\omega=0$, c'est-à-dire $z=\omega$.

**Étape 3 — Conclure.**
La rotation possède bien un unique point fixe, son centre $\Omega$ : la réponse est « oui ». C'est le cas dès que $\alpha$ n'est pas un multiple de $2\pi$.

> **Conclusion.** Pour $\alpha=\frac{\pi}{3}$, $e^{i\alpha}\ne1$, donc $\Omega$ est l'unique point fixe : la réponse est « oui ».`,
    r`**Étape 1 — Utiliser la conservation des distances.**
Une rotation est une isométrie : elle conserve les distances entre deux points. Donc $BD=AC$, et par suite $BD^2=AC^2$.

**Étape 2 — Calculer l'affixe de $\overrightarrow{AC}$.**
On a $z_C-z_A=(4+i)-(1+2i)=4+i-1-2i=3-i$.

**Étape 3 — Calculer le carré du module.**
Donc $AC^2=\lvert 3-i\rvert^2=3^2+(-1)^2=9+1=10$. On vérifie directement : $A'=B$ a pour affixe $\omega+i(a-\omega)=(2-i)+i(-1+3i)=(2-i)+(-3-i)=-1-2i$ et $D$ a pour affixe $(2-i)+i(2+2i)=(2-i)+(-2+2i)=i$ ; alors $z_D-z_B=i-(-1-2i)=1+3i$, de carré du module $1+9=10$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $10$ ».`,
  ],
  "exp-complexes-geometrie-p7-s3": [
    r`**Étape 1 — Rappeler la définition.**
On appelle similitude directe toute transformation du plan dont l'écriture complexe est $z'=az+b$, où $a$ est un nombre complexe non nul et $b$ un nombre complexe quelconque.

**Étape 2 — Justifier la condition sur $a$.**
Le coefficient $a$ est le rapport complexe de la similitude. La condition $a\ne0$ est indispensable : elle assure que $|a|>0$ et que la transformation est bijective, en multipliant les distances par $|a|$. Le nombre $b$ peut être nul ou non.

**Étape 3 — Éliminer les distracteurs.**
B autorise $a=0$, ce qui donnerait une transformation constante non bijective. C fait intervenir $\overline{z}$ : c'est une similitude indirecte. D est le cas particulier $a=1$, qui ne décrit que les translations. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $z'=az+b$ avec $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$ ».`,
    r`**Étape 1 — Identifier le rapport complexe.**
Pour la similitude directe d'écriture $z'=az+b$, le rapport est le module $|a|$ du rapport complexe $a$. Ici $a=-6+8i$.

**Étape 2 — Calculer le module.**
On a $\lvert a\rvert=\sqrt{(-6)^2+8^2}=\sqrt{36+64}=\sqrt{100}=10$.

**Étape 3 — Interpréter.**
La similitude multiplie donc toutes les distances par $10$. Le rapport est un réel strictement positif, comme toujours pour une similitude directe.

> **Conclusion.** Le rapport de la similitude vaut $\boxed{10}$.`,
    r`**Étape 1 — Relier les vecteurs images.**
Pour la similitude directe $z'=az+b$, deux points $M$ et $N$ d'images $M'$ et $N'$ vérifient $z_{M'}-z_{N'}=a(z_M-z_N)$.

**Étape 2 — Passer aux arguments.**
Comme $a\ne0$ et $M\ne N$, on a $\frac{z_{M'}-z_{N'}}{z_M-z_N}=a$. En prenant les arguments, on obtient $\left(\overrightarrow{MN}\,;\overrightarrow{M'N'}\right)\equiv\arg(a)\pmod{2\pi}$.

**Étape 3 — Conclure.**
L'angle entre deux vecteurs images est augmenté du même nombre $\arg(a)$, indépendant du couple de points choisi. Les angles orientés sont donc conservés : la réponse est « oui ».

> **Conclusion.** Une similitude directe ajoute le même angle $\arg(a)$ à tous les angles orientés : elle les conserve, la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Pour tous points $M$ et $N$ d'images $M'$ et $N'$, on a $z_{M'}-z_{N'}=a(z_M-z_N)$, donc $M'N'=\lvert a\rvert\,MN$. Les distances sont multipliées par $|a|$ : A est vraie.

**Étape 2 — Justifier B et C.**
Le quotient $\frac{z_{M'}-z_{N'}}{z_M-z_N}=a$ a pour argument $\arg(a)$, donc $\left(\overrightarrow{MN}\,;\overrightarrow{M'N'}\right)\equiv\arg(a)\pmod{2\pi}$ : tous les angles orientés sont augmentés de $\arg(a)$, ce qui revient à les conserver puisque l'écart entre deux angles reste inchangé. B et C sont vraies.

**Étape 3 — Réfuter D.**
Une distance est un nombre réel positif : elle est multipliée par le réel positif $|a|$, et non par le complexe $a$, qui n'est pas réel en général. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les distances sont multipliées par $|a|$. », B : « Les angles orientés sont augmentés de $\arg(a)$. » et C : « Les angles orientés sont conservés. ».`,
    r`**Étape 1 — Identifier le rapport complexe.**
L'écriture $z'=-4z+1$ est de la forme $z'=az+b$ avec $a=-4$ et $b=1$. Le rapport est $|a|$.

**Étape 2 — Calculer.**
On a $|a|=\lvert-4\rvert=4$. Le signe négatif de $a$ n'intervient pas dans le rapport : il correspond à un angle $\arg(-4)\equiv\pi\pmod{2\pi}$.

**Étape 3 — Interpréter.**
La transformation multiplie les distances par $4$. C'est la composée d'une homothétie de rapport $4$ et d'une rotation d'angle $\pi$ autour du centre, donc une similitude directe de rapport $4$.

> **Conclusion.** Le rapport de la similitude vaut $\boxed{4}$.`,
    r`**Étape 1 — Identifier le rapport complexe.**
Dans l'écriture $z'=(3+4i)z-2$, on lit $a=3+4i$ et $b=-2$. Le rapport de la similitude directe est $|a|$.

**Étape 2 — Calculer le module.**
On a $|a|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 3 — Conclure et éliminer.**
Le rapport vaut $5$, ce qui correspond à la proposition D. A donne $25=|a|^2$, B donne $3+4=7$, C donne le quotient $\frac34$ des parties réelles et imaginaires. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Calculer l'affixe de l'image.**
L'origine $O$ a pour affixe $z=0$. La similitude $s$ a pour écriture $z'=(1+i)z+3-2i$, donc pour $z=0$ on obtient $z'=3-2i$.

**Étape 2 — Lire la partie imaginaire.**
Le complexe $z'=3-2i$ a pour partie réelle $3$ et pour partie imaginaire $-2$. Donc $\operatorname{Im}(z')=-2$.

**Étape 3 — Vérifier.**
L'image de l'origine par $z'=az+b$ est toujours le point d'affixe $b$ : ici $b=3-2i$, ce qui confirme le résultat. Géométriquement, $M'$ a pour coordonnées $(3\,;\,-2)$.

> **Conclusion.** La partie imaginaire de l'affixe de $M'$ vaut $\boxed{-2}$.`,
    r`**Étape 1 — Utiliser la formule des distances.**
Pour une similitude directe de rapport $|a|$, deux points $M$ et $N$ d'images $M'$ et $N'$ vérifient $M'N'=|a|\,MN$.

**Étape 2 — Remplacer par la valeur donnée.**
Ici $|a|=0{,}5=\frac12$, donc $M'N'=\frac12\,MN=\frac{MN}{2}$ pour tous points $M$ et $N$.

**Étape 3 — Conclure.**
Toutes les distances sont bien divisées par $2$ : la réponse est « oui ». Le rapport $0{,}5$ est strictement positif et inférieur à $1$, ce qui correspond à une contraction des longueurs.

> **Conclusion.** Puisque $M'N'=\frac12\,MN$, les distances sont divisées par $2$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Par définition, $z_{M'}=az_M+b$ et $z_{N'}=az_N+b$. En retranchant, $z_{M'}-z_{N'}=a(z_M-z_N)$ : A est vraie.

**Étape 2 — Justifier B et C.**
En passant aux modules, $M'N'=\lvert a\rvert\,MN$ : B est vraie. En prenant les arguments, puisque $a\ne0$ et $M\ne N$, $\left(\overrightarrow{MN}\,;\overrightarrow{M'N'}\right)\equiv\arg(a)\pmod{2\pi}$ : C est vraie.

**Étape 3 — Réfuter D.**
La distance $M'N'$ est un réel positif égal à $|a|\,MN$. L'écriture $M'N'=a\,MN$ serait fausse dès que $a$ n'est pas un réel positif, par exemple pour $a=i$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $z_{M'}-z_{N'}=a(z_M-z_N)$ », B : « $M'N'=|a|\,MN$ » et C : « $\left(\overrightarrow{MN}\,;\overrightarrow{M'N'}\right)\equiv\arg(a)\pmod{2\pi}$ ».`,
    r`**Étape 1 — Calculer l'affixe du vecteur image.**
On a $z_B-z_A=(2-i)-(1+i)=1-2i$. Pour la similitude directe $z'=(1+i)z-2$, on a $z_{B'}-z_{A'}=(1+i)(z_B-z_A)$.

**Étape 2 — Effectuer le produit.**
On obtient $(1+i)(1-2i)=1-2i+i-2i^2=1-i+2=3-i$.

**Étape 3 — Calculer le carré de la distance.**
Donc $A'B'^2=\lvert 3-i\rvert^2=3^2+(-1)^2=9+1=10$. On peut vérifier autrement : $|a|=\sqrt2$ et $AB^2=\lvert 1-2i\rvert^2=5$, donc $A'B'^2=|a|^2 AB^2=2\times5=10$.

> **Conclusion.** On obtient $A'B'^2=\boxed{10}$.`,
    r`**Étape 1 — Identifier le rapport complexe.**
L'écriture $z'=(1+i)z+3$ correspond à $a=1+i$. L'angle de la similitude directe est $\arg(a)$ modulo $2\pi$.

**Étape 2 — Calculer le module et l'argument.**
On a $|a|=\sqrt{1^2+1^2}=\sqrt2$. Donc $\cos\arg(a)=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$ et $\sin\arg(a)=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$, d'où $\arg(a)\equiv\frac{\pi}{4}\pmod{2\pi}$.

**Étape 3 — Conclure et éliminer.**
L'angle vaut $\frac{\pi}{4}$, proposition B. L'angle $0$ correspondrait à un $a$ réel positif, $\frac{\pi}{2}$ à un $a$ imaginaire pur, $-\frac{\pi}{4}$ à $a=1-i$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Écrire le produit du rapport complexe par l'affixe.**
On a $a=-1+i$, $b=1+2i$ et $z=1+2i$. L'écriture $z'=az+b$ donne $z'=(-1+i)(1+2i)+1+2i$.

**Étape 2 — Calculer le produit.**
On a $(-1+i)(1+2i)=-1-2i+i+2i^2=-1-i-2=-3-i$.

**Étape 3 — Ajouter $b$ et lire la partie imaginaire.**
Donc $z'=(-3-i)+(1+2i)=-2+i$. Sa partie imaginaire vaut $1$. On vérifie que $|z'-b|=|{-3-i}|=\sqrt{10}$ et $|a|\,|z|=\sqrt2\times\sqrt5=\sqrt{10}$ : la distance à l'image de l'origine est cohérente.

> **Conclusion.** La partie imaginaire de l'affixe de $M'$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Justifier A et B.**
Pour $a=-1+i$, on a $|a|=\sqrt{(-1)^2+1^2}=\sqrt2$ : le rapport est $\sqrt2$, A est vraie. De plus $\cos\arg(a)=-\frac{\sqrt2}{2}$ et $\sin\arg(a)=\frac{\sqrt2}{2}$, donc $\arg(a)\equiv\frac{3\pi}{4}\pmod{2\pi}$ : B est vraie.

**Étape 2 — Réfuter C.**
Le rapport est $|a|=\sqrt2$ et non $2$ : C est fausse. Le carré du module vaudrait $2$, mais le rapport est le module lui-même.

**Étape 3 — Réfuter D.**
Toutes les distances sont multipliées par $|a|=\sqrt2$ et non divisées par $\sqrt2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Son rapport est $\sqrt2$. » et B : « Son angle est $\frac{3\pi}{4}$. ».`,
    r`**Étape 1 — Identifier le rapport complexe.**
La similitude directe a pour écriture $z'=az+b$ avec $|a|=1$ et $\arg(a)=\frac{\pi}{3}$, donc $a=e^{i\pi/3}$. Comme $\frac{\pi}{3}$ n'est pas un multiple de $2\pi$, on a $a\ne1$.

**Étape 2 — Écrire l'application sous forme de rotation.**
L'équation du point fixe $z=az+b$ équivaut à $(1-a)z=b$, qui admet l'unique solution $\omega=\frac{b}{1-a}$ car $1-a\ne0$. En posant $z'=az+b$, on vérifie que $z'-\omega=a(z-\omega)$ avec $a=e^{i\pi/3}$.

**Étape 3 — Conclure.**
C'est donc la rotation de centre $\Omega(\omega)$ et d'angle $\frac{\pi}{3}$ : la réponse est « oui ». Plus généralement, une similitude directe de rapport $1$ est une rotation (ou l'identité si $a=1$).

> **Conclusion.** Puisque $|a|=1$ et $a\ne1$, la transformation est une rotation : la réponse est « oui ».`,
    r`**Étape 1 — Calculer le vecteur image.**
On a $z_B-z_A=(3-i)-(1+i)=2-2i$. Pour $a=-1+i$, on obtient $z_{B'}-z_{A'}=a(z_B-z_A)=(-1+i)(2-2i)$.

**Étape 2 — Effectuer le produit.**
On a $(-1+i)(2-2i)=-2+2i+2i-2i^2=-2+4i+2=4i$.

**Étape 3 — Calculer le carré de la distance.**
Donc $A'B'^2=\lvert 4i\rvert^2=4^2=16$. Vérification : $|a|^2=2$ et $AB^2=\lvert 2-2i\rvert^2=4+4=8$, d'où $A'B'^2=2\times8=16$, ce qui confirme le résultat.

> **Conclusion.** On obtient $A'B'^2=\boxed{16}$.`,
    r`**Étape 1 — Rappeler la forme d'une similitude directe.**
Une similitude directe a pour écriture $z'=az+b$ avec $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$. Aucun $\overline{z}$ n'y apparaît.

**Étape 2 — Examiner chaque transformation.**
A : $z'=2z+1$, avec $a=2\ne0$, est une similitude directe (homothétie et translation). B : $z'=iz-3$, avec $a=i\ne0$, est une similitude directe. D : $z'=(1-i)z$, avec $a=1-i\ne0$, est une similitude directe. C : $z'=\overline{z}+2$ fait intervenir le conjugué $\overline{z}$.

**Étape 3 — Conclure.**
La transformation C est une similitude indirecte (symétrie axiale suivie d'une translation), et non une similitude directe. Seule la proposition C ne convient pas comme similitude directe.

> **Conclusion.** La bonne réponse est la proposition C : « $z'=\overline{z}+2$ ».`,
    r`**Étape 1 — Exprimer $a$ à partir des deux points.**
Pour $s(z)=az+b$, on a $z_{B'}-z_{A'}=a(z_B-z_A)$. Ici $z_B-z_A=(1+i)-1=i$ et $z_{B'}-z_{A'}=(1+3i)-(2+i)=-1+2i$.

**Étape 2 — Calculer $a$.**
Donc $a=\frac{-1+2i}{i}$. En multipliant numérateur et dénominateur par $-i$, on obtient $a=(-1+2i)(-i)=i-2i^2=2+i$.

**Étape 3 — Lire la partie réelle et vérifier.**
La partie réelle de $a$ vaut $2$. On peut vérifier que $b=z_{A'}-a z_A=(2+i)-(2+i)\times1=0$, donc $s(z)=(2+i)z$ ; alors $s(1)=2+i$ et $s(1+i)=(2+i)(1+i)=1+3i$, ce qui est cohérent.

> **Conclusion.** La partie réelle de $a$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Justifier A.**
Deux points distincts $M$ et $N$ ont des images distinctes $M'$ et $N'$ car $a\ne0$. L'image de la droite $(MN)$ est la droite $(M'N')$ : une similitude directe transforme donc toute droite en une droite. A est vraie.

**Étape 2 — Justifier B et D.**
Les distances sont multipliées par $|a|$, donc les aires, proportionnelles au carré des longueurs, sont multipliées par $|a|^2$ : B est vraie et C est fausse. Enfin, la similitude ajoute le même angle $\arg(a)$ à tous les angles orientés, donc elle conserve les angles orientés : D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies ; C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle transforme toute droite en une droite. », B : « Elle multiplie les aires par $|a|^2$. » et D : « Elle conserve les angles orientés. ».`,
    r`**Étape 1 — Relier les distances au module de $a$.**
Pour une similitude directe $z'=az+b$, deux points $M$ et $N$ d'images $M'$ et $N'$ vérifient $M'N'=|a|\,MN$.

**Étape 2 — Étudier le signe du facteur.**
Comme $a\in\mathbb{C}^*$, on a $a\ne0$ et donc $|a|>0$. Le facteur multiplicatif $|a|$ est toujours un réel strictement positif : il ne peut pas être strictement négatif.

**Étape 3 — Conclure.**
Multiplier toutes les distances par un nombre strictement négatif est impossible pour une similitude directe : la réponse est « non ». Le signe éventuel de la partie réelle ou imaginaire de $a$ n'a pas d'incidence sur le rapport.

> **Conclusion.** Puisque le rapport est $|a|>0$, il ne peut pas être strictement négatif : la réponse est « non ».`,
    r`**Étape 1 — Écrire $a$ sous forme trigonométrique.**
Pour une similitude directe de rapport $r=\sqrt2$ et d'angle $\theta=\frac{3\pi}{4}$, le rapport complexe est $a=r(\cos\theta+i\sin\theta)=\sqrt2\left(\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}\right)$.

**Étape 2 — Calculer.**
On sait que $\cos\frac{3\pi}{4}=-\frac{\sqrt2}{2}$ et $\sin\frac{3\pi}{4}=\frac{\sqrt2}{2}$. Donc $a=\sqrt2\left(-\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=-1+i$.

**Étape 3 — Conclure et éliminer.**
On obtient $a=-1+i$, proposition A. B, $1+i$, correspond au rapport $\sqrt2$ et à l'angle $\frac{\pi}{4}$ ; C, $-1-i$, à l'angle $-\frac{3\pi}{4}$ ; D, $1-i$, à l'angle $-\frac{\pi}{4}$.

> **Conclusion.** La bonne réponse est la proposition A : « $-1+i$ ».`,
  ],
  "exp-complexes-geometrie-p7-s4": [
    r`**Étape 1 — Identifier le rapport complexe.**
L'écriture $z'=z+b$ est de la forme $z'=az+b$ avec $a=1$. Or $a=1$ est le cas particulier où la similitude directe est une translation de vecteur d'affixe $b$.

**Étape 2 — Utiliser l'hypothèse $b\ne0$.**
Comme $b$ est non nul, le vecteur de la translation n'est pas le vecteur nul. La transformation déplace donc tous les points et n'est pas l'identité.

**Étape 3 — Éliminer les distracteurs.**
A décrirait plutôt $z'=e^{i\theta}z$. C est impossible : le rapport d'une homothétie est un réel, pas un complexe quelconque. D correspondrait à $b=0$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « La translation de vecteur d'affixe $b$. ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
Le centre $\Omega$ d'affixe $\omega$ de $s(z)=2z+3$ est l'unique point fixe de $s$. Il vérifie donc $\omega=2\omega+3$.

**Étape 2 — Résoudre.**
On obtient $\omega-2\omega=3$, soit $-\omega=3$, donc $\omega=-3$. On peut aussi appliquer la formule $\omega=\frac{b}{1-a}=\frac{3}{1-2}=-3$.

**Étape 3 — Vérifier.**
L'image de $-3$ par $s$ est $2\times(-3)+3=-6+3=-3$. Le point $\Omega$ d'affixe $-3$ est bien fixe, et c'est le seul puisque $a=2\ne1$.

> **Conclusion.** L'affixe du centre vaut $\boxed{-3}$.`,
    r`**Étape 1 — Étudier l'équation du point fixe.**
Un point d'affixe $z$ est fixe par $s(z)=(1+i)z+2$ si et seulement si $z=(1+i)z+2$.

**Étape 2 — Résoudre l'équation.**
On a $z-(1+i)z=2$, soit $-iz=2$, donc $z=\frac{2}{-i}=2i$. Comme $1-a=-i\ne0$, cette solution est unique.

**Étape 3 — Vérifier et conclure.**
On vérifie que $s(2i)=(1+i)(2i)+2=2i+2i^2+2=2i-2+2=2i$. Le point d'affixe $2i$ est donc l'unique point fixe : la réponse est « oui ».

> **Conclusion.** Puisque $a=1+i\ne1$, l'équation $z=az+b$ admet une unique solution : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Un point fixe vérifie $z=az+b$, c'est-à-dire $(1-a)z=b$. Comme $a\ne1$, le nombre $1-a$ est non nul et l'équation admet l'unique solution $\omega=\frac{b}{1-a}$ : A et B sont vraies.

**Étape 2 — Justifier C.**
Par définition de $\omega$, on a $\omega=a\omega+b$, donc $b=\omega-a\omega=(1-a)\omega$. Ainsi, pour tout $z$ d'image $z'=az+b$, on a $z'-\omega=az+b-\omega=az+(1-a)\omega-\omega=az-a\omega=a(z-\omega)$. C est vraie.

**Étape 3 — Réfuter D.**
La formule $\frac{b}{a-1}$ donne l'opposé de $\omega$ : $\frac{b}{a-1}=-\frac{b}{1-a}=-\omega$, ce qui n'est pas l'affixe du centre en général. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le centre $\Omega$ est l'unique point fixe de la transformation. », B : « Son affixe est $\omega=\frac{b}{1-a}$. » et C : « Pour tout point $M$ d'affixe $z$ et son image $M'$ d'affixe $z'$, on a $z'-\omega=a(z-\omega)$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
La transformation $s(z)=3z-4$ est une similitude directe avec $a=3$ et $b=-4$. Comme $a\ne1$, elle possède un unique point fixe $\Omega$ d'affixe $\omega=\frac{b}{1-a}$.

**Étape 2 — Calculer.**
On obtient $\omega=\frac{-4}{1-3}=\frac{-4}{-2}=2$.

**Étape 3 — Vérifier.**
L'image de $2$ est $3\times2-4=6-4=2$. Le point d'affixe $2$ est donc bien fixe. Le rapport de la similitude est $|a|=3>0$ et son angle est $0$, donc c'est une homothétie de rapport $3$ et de centre d'affixe $2$.

> **Conclusion.** L'affixe du centre vaut $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la forme d'une translation.**
Une translation de vecteur d'affixe $b$ a pour écriture complexe $z'=z+b$, c'est-à-dire $z'=az+b$ avec $a=1$.

**Étape 2 — Examiner chaque transformation.**
A : $z'=2z+1$, ici $a=2\ne1$. C : $z'=iz+1$, ici $a=i\ne1$. D : $z'=-z+1$, ici $a=-1\ne1$. Ces trois transformations ne sont pas des translations : A est une homothétie (composée à une translation), C et D sont des similitudes directes de rapport $1$ (rotations à centre). B : $z'=z+3-2i$, ici $a=1$ et $b=3-2i$.

**Étape 3 — Conclure.**
Seule la transformation B est de la forme $z'=z+b$ : c'est la translation de vecteur d'affixe $3-2i$. La proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « $z'=z+3-2i$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $s(z)=(1+i)z+2$, on a $a=1+i$ et $b=2$. Comme $a\ne1$, le centre $\Omega$ a pour affixe $\omega=\frac{b}{1-a}=\frac{2}{1-(1+i)}$.

**Étape 2 — Calculer $\omega$.**
Le dénominateur vaut $1-(1+i)=-i$. Donc $\omega=\frac{2}{-i}=\frac{2i}{(-i)i}=\frac{2i}{1}=2i$. (On peut aussi multiplier par $i$ : $\frac{2i}{-i^2}=2i$.)

**Étape 3 — Lire la partie imaginaire et vérifier.**
Le complexe $\omega=2i$ a pour partie réelle $0$ et pour partie imaginaire $2$. On vérifie que $s(2i)=(1+i)(2i)+2=2i-2+2=2i$. La partie imaginaire demandée est donc $2$.

> **Conclusion.** La partie imaginaire de $\omega$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Identifier la transformation.**
L'écriture $z'=2z+1$ est de la forme $z'=az+b$ avec $a=2$ et $b=1$. Le rapport complexe $a=2$ est un réel non nul, donc l'angle de la similitude est $\arg(2)\equiv0\pmod{2\pi}$.

**Étape 2 — Déterminer le centre.**
Comme $a\ne1$, le centre a pour affixe $\omega=\frac{b}{1-a}=\frac{1}{1-2}=-1$. On peut vérifier que $2(z-\omega)+\omega=2(z+1)-1=2z+1$.

**Étape 3 — Conclure.**
La transformation est donc l'homothétie de centre d'affixe $-1$ et de rapport $2$ : la réponse est « oui ». Plus généralement, une similitude directe de rapport réel positif et d'angle $0$ est une homothétie.

> **Conclusion.** Puisque $a=2$ est réel positif, $z'=2z+1$ est une homothétie : la réponse est « oui ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $s(z)=2z+1$, on a $a=2$ et $b=1$. Le rapport est $|a|=|2|=2$ et l'angle est $\arg(a)=\arg(2)=0$. A est donc vraie, C et D sont fausses.

**Étape 2 — Calculer le centre.**
Comme $a\ne1$, le centre est le point fixe d'affixe $\omega=\frac{b}{1-a}=\frac{1}{1-2}=-1$. On vérifie que $s(-1)=2\times(-1)+1=-1$. B est vraie.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $s$ est une homothétie de rapport $2$. » et B : « Son centre est le point d'affixe $-1$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $s(z)=iz+2$, on a $a=i$ et $b=2$. Comme $a\ne1$, le centre $\Omega$ a pour affixe $\omega=\frac{b}{1-a}=\frac{2}{1-i}$.

**Étape 2 — Calculer $\omega$.**
On multiplie numérateur et dénominateur par le conjugué $1+i$ : $\omega=\frac{2(1+i)}{(1-i)(1+i)}=\frac{2(1+i)}{1^2+1^2}=\frac{2(1+i)}{2}=1+i$.

**Étape 3 — Lire la partie réelle et vérifier.**
Le complexe $\omega=1+i$ a pour partie réelle $1$. On vérifie que $s(1+i)=i(1+i)+2=i-1+2=1+i$. La partie réelle demandée vaut donc $1$.

> **Conclusion.** La partie réelle de l'affixe du centre vaut $\boxed{1}$.`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $s(z)=(1+i)z+1-i$, on a $a=1+i$ et $b=1-i$. Comme $a\ne1$, le centre a pour affixe $\omega=\frac{b}{1-a}=\frac{1-i}{-i}$.

**Étape 2 — Calculer $\omega$.**
On multiplie par $i$ en haut et en bas : $\omega=\frac{(1-i)i}{-i^2}=\frac{i-i^2}{1}=i+1=1+i$.

**Étape 3 — Vérifier et éliminer.**
On a $s(1+i)=(1+i)(1+i)+1-i=(1+2i+i^2)+1-i=2i+1-i=1+i$, donc le centre est bien le point d'affixe $1+i$. Les autres valeurs ne conviennent pas. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $1+i$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $s(z)=(2+i)z-2-2i$, on a $a=2+i$ et $b=-2-2i$. Comme $a\ne1$, l'affixe du centre est $\omega=\frac{b}{1-a}=\frac{-2-2i}{1-(2+i)}$.

**Étape 2 — Calculer.**
Le dénominateur vaut $1-(2+i)=-1-i$. Donc $\omega=\frac{-2-2i}{-1-i}=\frac{2(-1-i)}{-1-i}=2$.

**Étape 3 — Vérifier.**
L'image de $2$ est $s(2)=(2+i)\times2-2-2i=4+2i-2-2i=2$. Le point d'affixe $2$ est donc fixe : c'est bien le centre de la similitude. L'affixe demandée est $2$.

> **Conclusion.** L'affixe du centre vaut $\boxed{2}$.`,
    r`**Étape 1 — Justifier A et B.**
Pour $s(z)=(1+i)z+2$, on a $a=1+i$, donc le rapport vaut $|a|=\sqrt{1^2+1^2}=\sqrt2$ : A est vraie. De plus $\cos\arg(a)=\frac{1}{\sqrt2}$ et $\sin\arg(a)=\frac{1}{\sqrt2}$, donc $\arg(a)\equiv\frac{\pi}{4}\pmod{2\pi}$ : B est vraie.

**Étape 2 — Calculer le centre.**
Comme $a\ne1$, $\omega=\frac{b}{1-a}=\frac{2}{1-(1+i)}=\frac{2}{-i}=2i$. Le centre est donc le point d'affixe $2i$ : C est vraie.

**Étape 3 — Réfuter D.**
On vérifie que $s(2)=(1+i)\times2+2=2+2i+2=4+2i\ne2$, donc le point d'affixe $2$ n'est pas fixe. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Son rapport est $\sqrt2$. », B : « Son angle est $\frac{\pi}{4}$. » et C : « Son centre est le point d'affixe $2i$. ».`,
    r`**Étape 1 — Identifier le cas.**
L'écriture $z'=z+2-3i$ est de la forme $z'=az+b$ avec $a=1$ et $b=2-3i\ne0$. Il s'agit donc d'une translation de vecteur non nul.

**Étape 2 — Chercher un point fixe.**
Un point d'affixe $z$ serait fixe si $z=z+2-3i$. En retranchant $z$ aux deux membres, on obtient $0=2-3i$, ce qui est impossible puisque $2-3i\ne0$.

**Étape 3 — Conclure.**
La transformation ne possède aucun point fixe : la réponse est « non ». C'est cohérent avec le cours : lorsque $a=1$ et $b\ne0$, l'équation $(1-a)z=b$ devient $0=b$, qui n'a pas de solution.

> **Conclusion.** Puisque $a=1$ et $b=2-3i\ne0$, la translation n'a pas de point fixe : la réponse est « non ».`,
    r`**Étape 1 — Relier $b$, $a$ et le centre.**
Pour $s(z)=az+b$ avec $a\ne1$ et de centre $\Omega(\omega)$, on a $\omega=a\omega+b$, donc $b=(1-a)\omega$.

**Étape 2 — Calculer $b$.**
Ici $a=-1+2i$ et $\omega=2i$. Donc $1-a=1-(-1+2i)=2-2i$, puis $b=(2-2i)(2i)=4i-4i^2=4+4i$.

**Étape 3 — Lire la partie imaginaire et vérifier.**
Le complexe $b=4+4i$ a pour partie imaginaire $4$. On vérifie que $a\omega=(-1+2i)(2i)=-2i+4i^2=-4-2i$, puis $a\omega+b=(-4-2i)+(4+4i)=2i=\omega$. Le centre est donc bien $\Omega$.

> **Conclusion.** La partie imaginaire de $b$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Étudier chaque transformation.**
A : $z'=2z$ a pour point fixe $z=0$. B : $z'=(1+i)z+2$ a pour unique point fixe $\omega=\frac{2}{1-(1+i)}=\frac{2}{-i}=2i$. C : $z'=iz$ a pour point fixe $z=0$.

**Étape 2 — Étudier la dernière transformation.**
D : $z'=z+1$ est une translation de vecteur non nul. Un point fixe vérifierait $z=z+1$, soit $0=1$, ce qui est impossible.

**Étape 3 — Conclure.**
Seule la transformation D n'a aucun point fixe, ce qui correspond au cas $a=1$ et $b\ne0$.

> **Conclusion.** La bonne réponse est la proposition D : « $z'=z+1$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $s(z)=(1+i)z+2-3i$, on a $a=1+i$ et $b=2-3i$. Comme $a\ne1$, le centre a pour affixe $\omega=\frac{b}{1-a}=\frac{2-3i}{1-(1+i)}$.

**Étape 2 — Calculer $\omega$.**
Le dénominateur vaut $-i$. Donc $\omega=\frac{2-3i}{-i}$. En multipliant par $i$ en haut et en bas : $\omega=\frac{(2-3i)i}{-i^2}=2i-3i^2=3+2i$.

**Étape 3 — Lire la partie réelle et vérifier.**
La partie réelle de $\omega=3+2i$ vaut $3$. On vérifie que $s(3+2i)=(1+i)(3+2i)+2-3i=(3+2i+3i+2i^2)+2-3i=(1+5i)+2-3i=3+2i$. Le centre est bien $\Omega(3+2i)$.

> **Conclusion.** La partie réelle de l'affixe du centre vaut $\boxed{3}$.`,
    r`**Étape 1 — Justifier A et B.**
Si $b\ne0$, l'écriture $z'=z+b$ est celle d'une translation de vecteur non nul : elle n'a aucun point fixe, car $z=z+b$ équivaut à $b=0$. A est vraie. Si $b=0$, alors $z'=z$ pour tout $z$ : c'est l'identité. B est vraie.

**Étape 2 — Justifier C.**
Toute transformation $z'=z+b$ est une similitude directe avec $a=1$ : son rapport est $|a|=1$ et son angle est $\arg(1)=0$. C est vraie.

**Étape 3 — Réfuter D.**
Lorsque $b\ne0$, l'équation $z=z+b$ n'a aucune solution : il n'y a pas de point fixe, et donc pas de point fixe unique. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $b\ne0$, $s$ est une translation sans point fixe. », B : « Si $b=0$, $s$ est l'identité. » et C : « $s$ est une similitude directe de rapport $1$ et d'angle $0$. ».`,
    r`**Étape 1 — Écrire l'équation des points fixes.**
Un point d'affixe $z$ est fixe par $s(z)=az+b$ si et seulement si $z=az+b$, ce qui équivaut à $(1-a)z=b$.

**Étape 2 — Résoudre dans le cas $a\ne1$.**
Comme $a\ne1$, on a $1-a\ne0$. L'équation admet donc l'unique solution $z=\frac{b}{1-a}$. Il existe ainsi exactement un point fixe, le centre de la similitude.

**Étape 3 — Conclure.**
Une similitude directe avec $a\ne1$ ne peut pas posséder deux points fixes distincts puisqu'elle en possède exactement un : la réponse est « non ». C'est le cas de toute similitude directe qui n'est ni une translation ni l'identité.

> **Conclusion.** L'équation $(1-a)z=b$ a une unique solution lorsque $a\ne1$ : la réponse est « non ».`,
    r`**Étape 1 — Calculer les éléments caractéristiques de $s$.**
Pour $s(z)=(1+i)z+2$, on a $a=1+i$. Son rapport est $|a|=\sqrt2$ et son angle est $\arg(a)=\frac{\pi}{4}$, car $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$. Comme $a\ne1$, son centre a pour affixe $\omega=\frac{2}{1-(1+i)}=\frac{2}{-i}=2i$.

**Étape 2 — Interpréter comme composée.**
On a donc $s(z)-\omega=(1+i)(z-\omega)$. Or $1+i=\sqrt2\,e^{i\pi/4}$. L'écriture $z'-\omega=\sqrt2\,e^{i\pi/4}(z-\omega)$ signifie que $s$ est la composée, dans n'importe quel ordre, de l'homothétie de centre $\Omega(2i)$ et de rapport $\sqrt2$ avec la rotation de centre $\Omega(2i)$ et d'angle $\frac{\pi}{4}$. La proposition A est exacte.

**Étape 3 — Éliminer les autres propositions.**
B est fausse car $a\ne1$. C est fausse : une homothétie de centre $O$ et de rapport $2$ aurait pour écriture $z'=2z$. D est fausse : la rotation de centre $O$ et d'angle $\frac{\pi}{4}$ aurait pour écriture $z'=e^{i\pi/4}z$.

> **Conclusion.** La bonne réponse est la proposition A : « $s$ est la composée de l'homothétie de centre $\Omega(2i)$ et de rapport $\sqrt2$ avec la rotation de même centre et d'angle $\frac{\pi}{4}$. ».`,
  ],
  "exp-complexes-geometrie-p7-s5": [
    r`**Étape 1 — Rappeler la définition.**
Les similitudes indirectes sont les transformations d'écriture complexe $z'=a\overline{z}+b$, où $a$ est un nombre complexe non nul et $b$ un nombre complexe quelconque. La présence du conjugué $\overline{z}$ traduit le renversement des angles orientés.

**Étape 2 — Identifier la bonne forme.**
La proposition B correspond exactement à cette définition, avec $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$.

**Étape 3 — Éliminer les distracteurs.**
A est l'écriture d'une similitude directe. C est un cas particulier où $a=1$ : elle ne décrit qu'une partie des similitudes indirectes. D impose $a$ réel et $b=0$, ce qui exclut de nombreux cas. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $z'=a\overline{z}+b$ avec $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$ ».`,
    r`**Étape 1 — Identifier le coefficient $a$.**
Dans l'écriture $z'=a\overline{z}+b$ avec $a\in\mathbb{C}^*$, le rapport de la similitude indirecte est $|a|$. Ici $a=3+4i$ et $b=2-i$.

**Étape 2 — Calculer le module.**
On a $|a|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$. Le conjugué présent dans l'écriture ne change pas les distances.

**Étape 3 — Interpréter.**
La transformation multiplie donc toutes les distances par $5$. C'est le même rapport que pour la similitude directe de rapport complexe $3+4i$.

> **Conclusion.** Le rapport de la similitude indirecte vaut $\boxed{5}$.`,
    r`**Étape 1 — Traduire l'écriture en coordonnées.**
Soit $z=x+iy$ avec $x,y\in\mathbb{R}$. Alors $\overline{z}=x-iy$.

**Étape 2 — Interpréter géométriquement.**
Le point $M(x\,;\,y)$ a pour image le point $M'(x\,;\,-y)$ : l'abscisse est conservée et l'ordonnée est changée en son opposée. C'est exactement la symétrie par rapport à l'axe des abscisses, c'est-à-dire l'axe réel.

**Étape 3 — Conclure.**
La symétrie par rapport à l'axe réel a bien pour écriture complexe $z'=\overline{z}$ : la réponse est « oui ». Les points de l'axe réel sont fixes et les autres sont envoyés sur leur symétrique.

> **Conclusion.** Pour $z=x+iy$, on a $\overline{z}=x-iy$, ce qui correspond à la symétrie par rapport à l'axe réel : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
L'écriture $z'=2\overline{z}+1-i$ est du type $z'=a\overline{z}+b$ avec $a=2$ et $b=1-i$. Son rapport est $|a|=2$ : A est vraie. La présence de $\overline{z}$ renverse les angles orientés : B est vraie et C est fausse.

**Étape 2 — Justifier D.**
L'origine $O$ a pour affixe $z=0$, donc $\overline{z}=0$ et $z'=2\times0+1-i=1-i$. L'image de $O$ a bien pour affixe $1-i$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies ; C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Son rapport est $2$. », B : « Elle renverse les angles orientés. » et D : « L'image de l'origine a pour affixe $1-i$. ».`,
    r`**Étape 1 — Appliquer l'écriture de la symétrie.**
La symétrie par rapport à l'axe réel a pour écriture $z'=\overline{z}$. Pour $z=3+2i$, on obtient $z'=\overline{3+2i}=3-2i$.

**Étape 2 — Lire la partie imaginaire.**
Le complexe $z'=3-2i$ a pour partie réelle $3$ et pour partie imaginaire $-2$. Donc $\operatorname{Im}(z')=-2$.

**Étape 3 — Vérifier.**
Le point $M(3\,;\,2)$ est envoyé sur le point $M'(3\,;\,-2)$, symétrique par rapport à l'axe des abscisses. La partie imaginaire est bien $-2$.

> **Conclusion.** La partie imaginaire de $z'$ vaut $\boxed{-2}$.`,
    r`**Étape 1 — Distinguer les deux types d'écriture.**
Une similitude directe s'écrit $z'=az+b$ avec $a\in\mathbb{C}^*$, tandis qu'une similitude indirecte s'écrit $z'=a\overline{z}+b$ avec $a\in\mathbb{C}^*$.

**Étape 2 — Examiner chaque écriture.**
A : $z'=(1+i)z+2$ est directe. B : $z'=2\overline{z}-3i$ contient $\overline{z}$ : c'est une similitude indirecte, avec $a=2$ et $b=-3i$. C : $z'=iz$ est directe. D : $z'=z-1+i$ est directe (c'est une translation).

**Étape 3 — Conclure.**
Seule l'écriture B représente une similitude indirecte.

> **Conclusion.** La bonne réponse est la proposition B : « $z'=2\overline{z}-3i$ ».`,
    r`**Étape 1 — Calculer le conjugué de $z$.**
On a $z=1+2i$, donc $\overline{z}=1-2i$.

**Étape 2 — Appliquer la transformation.**
On remplace dans $z'=2i\overline{z}+3$ : $z'=2i(1-2i)+3=2i-4i^2+3=2i+4+3=7+2i$.

**Étape 3 — Lire la partie imaginaire.**
Le complexe $z'=7+2i$ a pour partie réelle $7$ et pour partie imaginaire $2$. La partie imaginaire demandée est donc $2$.

> **Conclusion.** La partie imaginaire de l'affixe de $M'$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Identifier le type de transformation.**
L'écriture $z'=2\overline{z}+1$ est de la forme $z'=a\overline{z}+b$ avec $a=2$ et $b=1$. C'est donc une similitude indirecte.

**Étape 2 — Expliquer l'effet sur les angles.**
La conjugaison $z\mapsto\overline{z}$ renverse les angles orientés. La multiplication par $a=2$ ajoute ensuite l'angle $\arg(2)=0$ à tous les angles, sans modifier ce renversement. Globalement, les angles orientés sont donc renversés.

**Étape 3 — Conclure.**
La transformation renverse les angles orientés : la réponse est « oui ». Elle conserve en revanche les angles non orientés et multiplie les distances par $|a|=2$.

> **Conclusion.** Puisque l'écriture fait intervenir $\overline{z}$, les angles orientés sont renversés : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Pour un point de l'axe réel, $z=x$ avec $x\in\mathbb{R}$, donc $\overline{z}=x=z$. Tous les points de l'axe réel sont fixes : A est vraie.

**Étape 2 — Justifier B et C.**
Pour $z=iy$ avec $y\in\mathbb{R}$, on a $\overline{z}=-iy$, qui est encore un imaginaire pur. L'axe imaginaire est donc globalement invariant (les points autres que $O$ sont échangés deux à deux) : B est vraie. La symétrie par rapport à un axe renverse les angles orientés : C est vraie.

**Étape 3 — Réfuter D.**
Ici $a=1$ et $b=0$, donc le rapport est $|a|=1$. Les distances sont conservées et non multipliées par $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'axe réel est fixe point par point. », B : « L'axe imaginaire est globalement invariant. » et C : « Elle renverse les angles orientés. ».`,
    r`**Étape 1 — Écrire la transformation.**
Pour la symétrie par rapport à la droite passant par $O$ et de direction d'argument $\theta=\frac{\pi}{4}$, on a $z'=e^{2i\theta}\overline{z}=e^{i\pi/2}\overline{z}=i\overline{z}$.

**Étape 2 — Calculer l'affixe de $M'$.**
Avec $z=2+i$, on a $\overline{z}=2-i$, donc $z'=i(2-i)=2i-i^2=1+2i$.

**Étape 3 — Lire la partie réelle.**
Le complexe $z'=1+2i$ a pour partie réelle $1$. Géométriquement, le point $M(2\,;\,1)$ est réfléchi par rapport à la droite $y=x$ en le point $M'(1\,;\,2)$, ce qui est cohérent.

> **Conclusion.** La partie réelle de l'affixe de $M'$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la formule de la symétrie axiale.**
La symétrie par rapport à la droite passant par $O$ et de direction d'argument $\theta$ a pour écriture $z'=e^{2i\theta}\overline{z}$.

**Étape 2 — Remplacer $\theta$.**
Ici $\theta=\frac{\pi}{6}$, donc $2\theta=\frac{\pi}{3}$ et l'écriture est $z'=e^{i\pi/3}\overline{z}$.

**Étape 3 — Conclure et éliminer.**
On obtient la proposition C. A utilise $\theta$ au lieu de $2\theta$, B utilise $\frac{\theta}{2}$ et D utilise $4\theta$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $z'=e^{i\pi/3}\overline{z}$ ».`,
    r`**Étape 1 — Calculer le conjugué de $z$.**
On a $z=1+i$, donc $\overline{z}=1-i$.

**Étape 2 — Calculer le produit.**
On a $(-1+i)(1-i)=-1+i+i-i^2=-1+2i+1=2i$. Donc $z'=2i+3-i=3+i$.

**Étape 3 — Lire la partie imaginaire et vérifier.**
Le complexe $z'=3+i$ a pour partie imaginaire $1$. On vérifie le calcul intermédiaire : $a\overline{z}=(-1+i)(1-i)=2i$, puis $z'=a\overline{z}+b=2i+(3-i)=3+i$. Le résultat est cohérent.

> **Conclusion.** La partie imaginaire de l'affixe de $M'$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Justifier A.**
La symétrie par rapport à la droite passant par $O$ et de direction d'argument $\theta$ a pour écriture $z'=e^{2i\theta}\overline{z}$, comme le rappelle le cours. A est vraie.

**Étape 2 — Justifier B et C.**
Cette écriture est de la forme $z'=a\overline{z}+b$ avec $a=e^{2i\theta}\ne0$ et $b=0$. Son rapport est $|a|=\lvert e^{2i\theta}\rvert=1$ : c'est une similitude indirecte de rapport $1$, donc B est vraie. La présence du conjugué renverse les angles orientés : C est vraie.

**Étape 3 — Réfuter D.**
Une rotation de centre $O$ et d'angle $2\theta$ aurait pour écriture $z'=e^{2i\theta}z$, sans conjugué. Ici le conjugué est indispensable : par exemple, le point d'affixe $i$ est envoyé sur $e^{2i\theta}(-i)$ et non sur $e^{2i\theta}i$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $s$ est la symétrie axiale d'axe la droite passant par $O$ et de direction d'argument $\theta$. », B : « $s$ est une similitude indirecte de rapport $1$. » et C : « $s$ renverse les angles orientés. ».`,
    r`**Étape 1 — Identifier l'écriture.**
L'écriture $z'=e^{i\pi/2}\overline{z}$ est de la forme $e^{2i\theta}\overline{z}$ avec $2\theta=\frac{\pi}{2}$, soit $\theta=\frac{\pi}{4}$.

**Étape 2 — Reconnaître l'axe.**
La droite passant par $O$ et de direction d'argument $\frac{\pi}{4}$ a pour équation $y=x$. La transformation est donc la symétrie par rapport à cette droite.

**Étape 3 — Vérifier sur des points.**
Le point d'affixe $1$ est envoyé sur $e^{i\pi/2}\times1=i$, et le point d'affixe $i$ sur $e^{i\pi/2}\times(-i)=1$. Les points de la droite $y=x$ sont bien fixes et les deux axes sont échangés : la réponse est « oui ».

> **Conclusion.** Pour $\theta=\frac{\pi}{4}$, on a $e^{2i\theta}=e^{i\pi/2}$, donc la transformation est la symétrie par rapport à $y=x$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer le vecteur image.**
On a $z_B-z_A=(2-i)-(1+i)=1-2i$. Pour $s(z)=2i\overline{z}+1$, on a $z_{B'}-z_{A'}=2i(\overline{z_B}-\overline{z_A})$.

**Étape 2 — Calculer.**
Le conjugué de $z_B-z_A$ est $\overline{1-2i}=1+2i$. Donc $z_{B'}-z_{A'}=2i(1+2i)=2i+4i^2=-4+2i$.

**Étape 3 — Calculer le carré de la distance.**
On obtient $A'B'^2=\lvert-4+2i\rvert^2=(-4)^2+2^2=16+4=20$. Vérification : le rapport vaut $|2i|=2$ et $AB^2=|1-2i|^2=5$, donc $A'B'^2=2^2\times5=20$.

> **Conclusion.** On obtient $A'B'^2=\boxed{20}$.`,
    r`**Étape 1 — Déterminer la direction de l'axe.**
La droite d'équation $y=x$ passe par $O$ et a pour vecteur directeur $(1\,;\,1)$, donc pour direction d'argument $\theta=\frac{\pi}{4}$.

**Étape 2 — Appliquer la formule.**
La symétrie par rapport à cette droite a pour écriture $z'=e^{2i\theta}\overline{z}=e^{i\pi/2}\overline{z}=i\overline{z}$.

**Étape 3 — Vérifier et éliminer.**
Le point d'affixe $1$ a pour image $i$, et le point d'affixe $i$ a pour image $i(-i)=1$ : l'axe $y=x$ est bien fixe globalement. A est la symétrie de l'axe réel, B celle de l'axe imaginaire, C est une rotation. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $z'=i\overline{z}$ ».`,
    r`**Étape 1 — Relier les différences d'affixes.**
Pour $s(z)=a\overline{z}+b$, on a $z_{B'}-z_{A'}=a(\overline{z_B}-\overline{z_A})$. Ici $\overline{z_A}=1$, $\overline{z_B}=\overline{i}=-i$, donc $\overline{z_B}-\overline{z_A}=-1-i$. De plus $z_{B'}-z_{A'}=-4i-(1+i)=-1-5i$.

**Étape 2 — Calculer $a$.**
Ainsi $a=\frac{-1-5i}{-1-i}$. En multipliant numérateur et dénominateur par $-1+i$, on obtient au dénominateur $(-1)^2+1^2=2$ et au numérateur $(-1-5i)(-1+i)=1-i+5i-5i^2=6+4i$. Donc $a=\frac{6+4i}{2}=3+2i$.

**Étape 3 — Lire la partie réelle et vérifier.**
La partie réelle de $a$ vaut $3$. On peut vérifier que $b=z_{A'}-a\overline{z_A}=(1+i)-(3+2i)=-2-i$, puis $s(i)=(3+2i)(-i)-2-i=2-3i-2-i=-4i=z_{B'}$, ce qui est cohérent.

> **Conclusion.** La partie réelle de $a$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Justifier A.**
Pour $s(z)=a\overline{z}+b$, on a $z_{M'}-z_{N'}=a(\overline{z_M}-\overline{z_N})$, donc $M'N'=|a|\,\lvert\overline{z_M}-\overline{z_N}\rvert=|a|\,MN$. Les distances sont multipliées par $|a|$ : A est vraie.

**Étape 2 — Justifier B et C.**
La conjugaison renverse les angles orientés, et la multiplication par $a$ ajoute le même angle $\arg(a)$ à tous les angles sans modifier ce renversement. Les angles orientés ne sont donc pas conservés : B est fausse. Le cours indique qu'une similitude indirecte est la composée d'une symétrie axiale suivie d'une similitude directe : C est vraie.

**Étape 3 — Réfuter D.**
Une symétrie axiale a un rapport $1$ et son écriture est de la forme $e^{2i\theta}\overline{z}$ (sans terme constant). Ici $a$ peut avoir un module différent de $1$ et $b$ peut être non nul : par exemple $z'=2\overline{z}+1$ n'est pas une symétrie axiale. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle multiplie les distances par $|a|$. » et C : « C'est la composée d'une symétrie axiale suivie d'une similitude directe. ».`,
    r`**Étape 1 — Traduire en coordonnées.**
Soit $z=x+iy$ avec $x,y\in\mathbb{R}$. Alors $\overline{z}=x-iy$ et $-\overline{z}=-x+iy$.

**Étape 2 — Reconnaître la transformation.**
Le point $M(x\,;\,y)$ a pour image $M'(-x\,;\,y)$ : l'ordonnée est conservée et l'abscisse est changée en son opposée. C'est la symétrie par rapport à l'axe des ordonnées, c'est-à-dire l'axe des imaginaires purs.

**Étape 3 — Conclure.**
La transformation $z'=-\overline{z}$ est bien la symétrie par rapport à l'axe des imaginaires purs : la réponse est « oui ». On la retrouve avec la formule $e^{2i\theta}\overline{z}$ pour $\theta=\frac{\pi}{2}$, car $e^{i\pi}=-1$.

> **Conclusion.** Puisque $-\overline{z}=-x+iy$ correspond à la symétrie par rapport à l'axe des imaginaires purs, la réponse est « oui ».`,
    r`**Étape 1 — Calculer le conjugué de $z$.**
On a $z=2+i$, donc $\overline{z}=2-i$.

**Étape 2 — Appliquer la transformation.**
On remplace dans $z'=i\overline{z}$ : $z'=i(2-i)=2i-i^2=2i+1=1+2i$.

**Étape 3 — Conclure et éliminer.**
L'affixe de l'image est $1+2i$, ce qui correspond à la proposition A. B et C ont une partie réelle négative, D est le conjugué de $z$ et non son image par $s$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1+2i$ ».`,
  ],
  "exp-complexes-geometrie-p7-s6": [
    r`**Étape 1 — Appliquer $s_2$ à l'image donnée par $s_1$.**
Un point $M$ d'affixe $z$ a pour image par $s_1$ le point d'affixe $z_1=a_1z+b_1$. En appliquant $s_2$ à $z_1$, on obtient $z'=a_2z_1+b_2=a_2(a_1z+b_1)+b_2$.

**Étape 2 — Développer.**
On obtient $z'=a_2a_1z+a_2b_1+b_2$. La composée est donc une similitude directe de rapport complexe $a_2a_1$ et de terme constant $a_2b_1+b_2$.

**Étape 3 — Conclure et éliminer.**
Cette écriture correspond à la proposition B. A donne l'écriture de la composée dans l'ordre inverse $s_1\circ s_2$. C et D oublient de multiplier $b_1$ par $a_2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $z'=a_2a_1z+a_2b_1+b_2$ ».`,
    r`**Étape 1 — Composer les deux translations.**
La première translation a pour écriture $z_1=z+t_1$ et la seconde $z'=z_1+t_2$. En remplaçant, on obtient $z'=z+t_1+t_2$. La composée est la translation de vecteur d'affixe $t_1+t_2$.

**Étape 2 — Calculer la somme.**
On a $t_1+t_2=(2+i)+(-1+3i)=1+4i$. Le vecteur de la translation composée a donc pour affixe $1+4i$.

**Étape 3 — Lire la partie imaginaire.**
Le complexe $1+4i$ a pour partie réelle $1$ et pour partie imaginaire $4$. La partie imaginaire demandée vaut donc $4$.

> **Conclusion.** La partie imaginaire de l'affixe du vecteur composé vaut $\boxed{4}$.`,
    r`**Étape 1 — Écrire chaque rotation.**
Pour une rotation de centre $A$ d'affixe $a$ et d'angle $\alpha$, on a $r(z)-a=e^{i\alpha}(z-a)$. Ainsi, pour $r_1$ d'angle $\alpha=\frac{\pi}{3}$ et $r_2$ d'angle $\beta=\frac{\pi}{6}$, on a $r_1(z)-a=e^{i\alpha}(z-a)$ et $r_2(z)-a=e^{i\beta}(z-a)$.

**Étape 2 — Composer.**
En appliquant $r_2$ à $r_1(z)$, on obtient $r_2(r_1(z))-a=e^{i\beta}(r_1(z)-a)=e^{i\beta}e^{i\alpha}(z-a)=e^{i(\alpha+\beta)}(z-a)$.

**Étape 3 — Conclure.**
Ici $\alpha+\beta=\frac{\pi}{3}+\frac{\pi}{6}=\frac{\pi}{2}$. La composée est donc la rotation de centre $A$ et d'angle $\frac{\pi}{2}$ : la réponse est « oui ».

> **Conclusion.** Puisque $e^{i\beta}e^{i\alpha}=e^{i(\alpha+\beta)}=e^{i\pi/2}$, la composée est une rotation de centre $A$ et d'angle $\frac{\pi}{2}$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
La composée $s_2\circ s_1$ a pour rapport complexe $a=a_2a_1$. En passant aux modules, $|a|=|a_2a_1|=|a_2|\,|a_1|$. Les rapports se multiplient : A est vraie.

**Étape 2 — Justifier B et C.**
On a $\arg(a)=\arg(a_2a_1)\equiv\arg(a_2)+\arg(a_1)\pmod{2\pi}$ : les angles s'additionnent, B est vraie. De plus $a_2\ne0$ et $a_1\ne0$ entraînent $a_2a_1\ne0$, donc la composée est encore une similitude directe : C est vraie.

**Étape 3 — Réfuter D.**
La composée n'est une translation que si $a_2a_1=1$, ce qui n'est pas vrai en général. Par exemple, avec $s_1(z)=2z$ et $s_2(z)=3z$, la composée est $z'=6z$, qui est une homothétie et non une translation. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Son rapport est $|a_2|\,|a_1|$. », B : « Son angle est $\arg(a_1)+\arg(a_2)\pmod{2\pi}$. » et C : « C'est une similitude directe. ».`,
    r`**Étape 1 — Écrire les deux homothéties.**
L'homothétie de centre $O$ et de rapport $2$ a pour écriture $h_1(z)=2z$. Celle de centre $O$ et de rapport $3$ a pour écriture $h_2(z)=3z$.

**Étape 2 — Composer.**
La composée $h_2\circ h_1$ a pour écriture $h_2(h_1(z))=3(2z)=6z$. C'est l'homothétie de centre $O$ et de rapport $6$.

**Étape 3 — Vérifier la règle.**
On retrouve que les rapports de deux homothéties de même centre se multiplient : $2\times3=6$. Le rapport de la composée est donc bien $6$.

> **Conclusion.** Le rapport de la composée vaut $\boxed{6}$.`,
    r`**Étape 1 — Écrire les deux rotations.**
La rotation de centre $O$ et d'angle $\frac{\pi}{2}$ a pour écriture $r(z)=iz$. En composant deux fois cette même rotation, on obtient $r(r(z))=i(iz)=i^2z=-z$.

**Étape 2 — Reconnaître la transformation.**
L'écriture $z'=-z$ est celle de la rotation de centre $O$ et d'angle $\pi$ (c'est aussi la symétrie centrale de centre $O$). Les angles s'additionnent : $\frac{\pi}{2}+\frac{\pi}{2}=\pi$.

**Étape 3 — Conclure et éliminer.**
La composée est la rotation de centre $O$ et d'angle $\pi$ : proposition B. A serait $z'=z$, C correspondrait à $z'=e^{i\pi/4}z$, D à $z'=z+1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « La rotation de centre $O$ et d'angle $\pi$. ».`,
    r`**Étape 1 — Calculer l'écriture de la composée.**
On a $r_1(z)=iz$ et $r_2(z)=-z$. Donc $r_2(r_1(z))=-(iz)=-iz$. La composée est la rotation de centre $O$ et d'angle $\frac{\pi}{2}+\pi=\frac{3\pi}{2}$.

**Étape 2 — Calculer l'image de $M$.**
Pour $z=1+i$, on obtient $z'=-i(1+i)=-i-i^2=-i+1=1-i$.

**Étape 3 — Lire la partie imaginaire.**
Le complexe $z'=1-i$ a pour partie imaginaire $-1$. La partie imaginaire demandée est donc $-1$.

> **Conclusion.** La partie imaginaire de l'affixe de l'image vaut $\boxed{-1}$.`,
    r`**Étape 1 — Écrire les deux homothéties.**
Soit $\omega$ l'affixe du centre commun. L'homothétie de rapport $2$ a pour écriture $h_1(z)-\omega=2(z-\omega)$ et celle de rapport $-3$ a pour écriture $h_2(z)-\omega=-3(z-\omega)$.

**Étape 2 — Composer.**
On a $h_2(h_1(z))-\omega=-3(h_1(z)-\omega)=-3\times2(z-\omega)=-6(z-\omega)$. La composée est l'homothétie de centre $\omega$ et de rapport $-6$.

**Étape 3 — Conclure.**
Le rapport est la valeur absolue du rapport réel : $|-6|=6$. La réponse est donc « oui », et l'angle de la composée est $\pi$ puisque le rapport est négatif.

> **Conclusion.** Puisque la composée a pour rapport $-6$ et que $|-6|=6$, la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Si $r_1$ et $r_2$ ont pour angles $\alpha$ et $\beta$, leurs écritures sont $r_1(z)=e^{i\alpha}z+b_1$ et $r_2(z)=e^{i\beta}z+b_2$. La composée a pour rapport complexe $a=e^{i\beta}e^{i\alpha}=e^{i(\alpha+\beta)}$, donc pour angle $\alpha+\beta\pmod{2\pi}$ : A est vraie.

**Étape 2 — Justifier B et C.**
Si $\alpha+\beta\equiv0\pmod{2\pi}$, alors $a=1$ et la composée s'écrit $z'=z+b$ : c'est une translation si $b\ne0$, l'identité si $b=0$. B est vraie. Si les deux rotations ont le même centre $A$, alors $r_2(r_1(z))-a=e^{i\beta}(r_1(z)-a)=e^{i(\alpha+\beta)}(z-a)$ : la composée est la rotation de centre $A$ et d'angle $\alpha+\beta$. C est vraie.

**Étape 3 — Réfuter D.**
Deux rotations de centres distincts peuvent avoir pour composée une translation, qui n'a pas de centre. Par exemple, deux demi-tours de centres distincts $O$ et $A$ donnent une translation. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La composée $r_2\circ r_1$ a pour angle $\alpha+\beta\pmod{2\pi}$. », B : « Si $\alpha+\beta\equiv0\pmod{2\pi}$, la composée est une translation ou l'identité. » et C : « Si $r_1$ et $r_2$ ont le même centre $A$, alors $r_2\circ r_1$ est la rotation de centre $A$ et d'angle $\alpha+\beta$. ».`,
    r`**Étape 1 — Écrire la composée.**
On a $s_1(z)=2z+1$ et $s_2(z)=3z-2$. Donc $s_2(s_1(z))=3(2z+1)-2$.

**Étape 2 — Développer.**
On obtient $s_2(s_1(z))=6z+3-2=6z+1$. La composée a donc pour écriture $z'=6z+1$, avec $a=6$ et $b=1$.

**Étape 3 — Conclure.**
Le rapport complexe de la composée est $a=6$. On retrouve la règle de multiplication des rapports complexes : $a=a_2a_1=3\times2=6$.

> **Conclusion.** La valeur du coefficient est $a=\boxed{6}$.`,
    r`**Étape 1 — Écrire les deux transformations.**
L'homothétie de centre $O$ et de rapport $2$ a pour écriture $h(z)=2z$. La rotation de centre $O$ et d'angle $\frac{\pi}{2}$ a pour écriture $r(z)=e^{i\pi/2}z=iz$.

**Étape 2 — Composer dans l'ordre demandé.**
On compose $h$ puis $r$, donc $r\circ h$. Pour tout $z$, on a $r(h(z))=r(2z)=i(2z)=2iz$.

**Étape 3 — Conclure et éliminer.**
L'écriture est $z'=2iz$, proposition C. A additionne les coefficients au lieu de les multiplier, B oublie la rotation, D introduit un signe moins injustifié. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $z'=2iz$ ».`,
    r`**Étape 1 — Écrire les deux rotations.**
Pour $r_1$, de centre $O$ et d'angle $\frac{\pi}{2}$, on a $r_1(z)=iz$. Pour $r_2$, de centre $B(1+2i)$ et d'angle $\frac{\pi}{2}$, on a $r_2(z)-b=i(z-b)$ avec $b=1+2i$.

**Étape 2 — Développer $r_2$.**
On obtient $r_2(z)=iz+b(1-i)$. Or $b(1-i)=(1+2i)(1-i)=1-i+2i-2i^2=3+i$. Donc $r_2(z)=iz+3+i$.

**Étape 3 — Composer et chercher le centre.**
Ainsi $r_2(r_1(z))=i(iz)+3+i=-z+3+i$. La composée a pour écriture $z'=-z+3+i$, donc son centre vérifie $z=-z+3+i$, soit $2z=3+i$ et $z=\frac32+\frac12 i$. La partie imaginaire de l'affixe du centre vaut donc $\frac12=0{,}5$.

> **Conclusion.** La partie imaginaire de l'affixe du centre vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Calculer la composée.**
On a $s_2(s_1(z))=i(2z+1)-1=2iz+i-1$. La composée a donc pour écriture $z'=2iz-1+i$, avec $a=2i$ et $b=-1+i$.

**Étape 2 — Justifier A et B.**
Le rapport est $|a|=|2i|=2$ : A est vraie. L'angle est $\arg(2i)=\frac{\pi}{2}\pmod{2\pi}$ : B est vraie.

**Étape 3 — Comparer les écritures.**
L'écriture obtenue est $z'=2iz-1+i$ : C est vraie. D donne le terme constant opposé $1-i$, ce qui est faux. Les affirmations A, B et C sont donc vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Son rapport est $2$. », B : « Son angle est $\frac{\pi}{2}$. » et C : « Son écriture est $z'=2iz-1+i$. ».`,
    r`**Étape 1 — Écrire la composée de deux homothéties.**
Une homothétie de rapport $k$ a pour écriture $z'=kz+b$ (en développant autour de son centre). Si $h_1(z)=k_1z+b_1$ et $h_2(z)=k_2z+b_2$, alors $h_2(h_1(z))=k_2k_1z+k_2b_1+b_2$.

**Étape 2 — Appliquer aux rapports donnés.**
Ici $k_1=2$ et $k_2=\frac12$, donc $k_2k_1=2\times\frac12=1$. La composée a donc pour écriture $z'=z+b$, où $b$ est un nombre complexe.

**Étape 3 — Conclure.**
Si $b=0$, la composée est l'identité ; si $b\ne0$, c'est une translation de vecteur d'affixe $b$. Dans tous les cas, c'est bien une translation ou l'identité : la réponse est « oui ».

> **Conclusion.** Puisque le produit des rapports vaut $2\times\frac12=1$, la composée est une translation ou l'identité : la réponse est « oui ».`,
    r`**Étape 1 — Écrire les deux rotations.**
Pour $r_1$ de centre $A(1+i)$ et d'angle $\frac{\pi}{2}$, on a $r_1(z)-a=i(z-a)$ avec $a=1+i$. Donc $r_1(z)=iz+a(1-i)$. Or $a(1-i)=(1+i)(1-i)=1-i^2=2$, donc $r_1(z)=iz+2$.

**Étape 2 — Écrire $r_2$ et composer.**
Pour $r_2$ de centre $B(2)$ et d'angle $\frac{\pi}{2}$, on a $r_2(z)=iz+2(1-i)=iz+2-2i$. Alors $r_2(r_1(z))=i(iz+2)+2-2i=-z+2i+2-2i=-z+2$.

**Étape 3 — Chercher le centre.**
La composée a pour écriture $z'=-z+2$. Son centre est le point fixe : $z=-z+2$, donc $2z=2$ et $z=1$. L'affixe du centre est donc $1$.

> **Conclusion.** L'affixe du centre de la composée vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer la composée.**
On a $s_2(s_1(z))=i(2z+i)+1=2iz+i^2+1$. Comme $i^2=-1$, on obtient $2iz-1+1=2iz$.

**Étape 2 — Conclure.**
L'écriture de $s_2\circ s_1$ est donc $z'=2iz$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B et D ajoutent un terme constant qui s'annule ici puisque $i^2+1=0$, C introduit un signe moins erroné. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $z'=2iz$ ».`,
    r`**Étape 1 — Écrire les deux homothéties.**
L'homothétie $h_1$ de centre $O$ et de rapport $2$ a pour écriture $h_1(z)=2z$. L'homothétie $h_2$ de centre $A(3)$ et de rapport $2$ vérifie $h_2(z)-3=2(z-3)$, donc $h_2(z)=2z-6+3=2z-3$.

**Étape 2 — Composer.**
On compose $h_2$ puis $h_1$, donc $h_1\circ h_2$. On a $h_1(h_2(z))=2(2z-3)=4z-6$.

**Étape 3 — Chercher le centre.**
La composée a pour écriture $z'=4z-6$. Son centre est le point fixe : $z=4z-6$, soit $3z=6$ et $z=2$. L'affixe du centre est donc $2$.

> **Conclusion.** L'affixe du centre de la composée vaut $\boxed{2}$.`,
    r`**Étape 1 — Justifier A.**
Deux rotations d'angles $\alpha$ et $\beta$ ont pour écritures $r_1(z)=e^{i\alpha}z+b_1$ et $r_2(z)=e^{i\beta}z+b_2$. Leur composée a pour rapport complexe $a=e^{i\beta}e^{i\alpha}=e^{i(\alpha+\beta)}$ et pour angle $\alpha+\beta\pmod{2\pi}$. Si $\alpha+\beta$ n'est pas congru à $0$ modulo $2\pi$, alors $a\ne1$ et la composée possède un unique point fixe : c'est une rotation d'angle $\alpha+\beta$. A est vraie.

**Étape 2 — Justifier B.**
Si $\alpha+\beta\equiv0\pmod{2\pi}$, alors $a=1$ et la composée s'écrit $z'=z+b$ : c'est l'identité si $b=0$, une translation si $b\ne0$. B est vraie.

**Étape 3 — Réfuter C et D.**
Le rapport de la composée est $\lvert e^{i(\alpha+\beta)}\rvert=1$. Ce n'est donc jamais une homothétie de rapport différent de $1$ : C est fausse. De plus, le centre éventuel dépend des centres et des angles ; pour deux demi-tours de centres distincts, la composée est une translation sans centre. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $\alpha+\beta$ n'est pas congru à $0$ modulo $2\pi$, la composée $r_2\circ r_1$ est une rotation d'angle $\alpha+\beta$. » et B : « Si $\alpha+\beta$ est congru à $0$ modulo $2\pi$, la composée $r_2\circ r_1$ est une translation ou l'identité. ».`,
    r`**Étape 1 — Calculer la somme des angles.**
La composée de deux rotations d'angles $\frac{\pi}{4}$ et $\frac{3\pi}{4}$ a pour angle la somme $\frac{\pi}{4}+\frac{3\pi}{4}=\pi$.

**Étape 2 — Étudier le rapport complexe.**
Son rapport complexe est $a=e^{i\pi}=-1$. Comme $a\ne1$, la composée possède un unique point fixe : c'est une rotation d'angle $\pi$ (un demi-tour), et non une translation.

**Étape 3 — Conclure.**
La composée n'est ni une translation ni l'identité : la réponse est « non ». Elle aurait été une translation ou l'identité si la somme des angles avait été congrue à $0$ modulo $2\pi$.

> **Conclusion.** Puisque la somme des angles vaut $\pi$ et que $e^{i\pi}=-1\ne1$, la composée est une rotation : la réponse est « non ».`,
    r`**Étape 1 — Calculer la composée.**
On a $s_2(s_1(z))=(1-i)(1+i)z+2$. Or $(1-i)(1+i)=1-i^2=1+1=2$. Donc $s_2(s_1(z))=2z+2$.

**Étape 2 — Identifier la transformation.**
L'écriture $z'=2z+2$ est de la forme $z'=az+b$ avec $a=2$ réel positif et $a\ne1$. Son rapport est $2$, son angle est $0$ : c'est une homothétie. Son centre est le point fixe $\omega=\frac{b}{1-a}=\frac{2}{1-2}=-2$.

**Étape 3 — Conclure et éliminer.**
La composée est l'homothétie de centre d'affixe $-2$ et de rapport $2$, proposition D. A et B sont fausses car $a=2\ne1$ et l'angle vaut $0$ ; C est fausse car $2z+2\ne z$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Une homothétie de centre d'affixe $-2$ et de rapport $2$. ».`,
  ],
  "exp-complexes-geometrie-p8-s0": [
    r`**Étape 1 — Appliquer la formule du triangle équilatéral direct.** Pour $A(0)$ et $B(4)$, on a $c=a+e^{i\pi/3}(b-a)=e^{i\pi/3}\times4$.

**Étape 2 — Calculer l'affixe.** Comme $e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}$, on obtient $c=4\left(\frac12+i\frac{\sqrt3}{2}\right)=2+2i\sqrt3$.

**Étape 3 — Lire la partie réelle.** La partie réelle de $c$ est donc $2$. On vérifie que $\lvert c\rvert=4=AB$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la construction.** Pour construire le triangle équilatéral direct $ABC$ sur $[AB]$, on passe de $B$ à $C$ par la rotation de centre $A$ et d'angle $\frac{\pi}{3}$.

**Étape 2 — Traduire par les affixes.** Cette rotation transforme $b$ en $a+e^{i\pi/3}(b-a)$, qui est donc $c$. La proposition A est exacte.

**Étape 3 — Écarter les distracteurs.** B utilise l'angle $-\frac{\pi}{3}$ (triangle indirect) ; C est un quart de tour (carré) ; D inverse le vecteur et change le centre. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $a+e^{i\frac{\pi}{3}}(b-a)$ ».`,
    r`**Étape 1 — Comparer les deux points à $A$.** On a $c-a=e^{i\pi/3}(b-a)$ et $c'-a=e^{-i\pi/3}(b-a)$. Les vecteurs $\overrightarrow{AC}$ et $\overrightarrow{AC'}$ ont donc le même module $\lvert b-a\rvert$.

**Étape 2 — Repérer les angles.** Les droites $(AC)$ et $(AC')$ font avec $(AB)$ des angles opposés de $\frac{\pi}{3}$ : les points $C$ et $C'$ sont de part et d'autre de la droite $(AB)$. Comme $AC=AC'$, la droite $(AB)$ est la médiatrice de $[CC']$.

**Étape 3 — Conclure.** $C$ et $C'$ sont bien symétriques par rapport à $(AB)$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $C$ et $C'$ sont symétriques par rapport à la droite $(AB)$.`,
    r`**Étape 1 — Valider A et B.** Les formules $c_+=a+e^{i\pi/3}(b-a)$ et $c_-=a+e^{-i\pi/3}(b-a)$ correspondent aux triangles équilatéraux direct et indirect : A et B sont vraies.

**Étape 2 — Valider C.** On a $c_+-a=e^{i\pi/3}(b-a)$, donc $\lvert c_+-a\rvert=\lvert e^{i\pi/3}\rvert\,\lvert b-a\rvert=\lvert b-a\rvert$ : C est vraie.

**Étape 3 — Réfuter D.** Si $c_+=c_-$, alors $e^{i\pi/3}(b-a)=e^{-i\pi/3}(b-a)$ ; comme $b-a\ne0$, cela donnerait $e^{i\pi/3}=e^{-i\pi/3}$, ce qui est faux. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $c_+=a+e^{i\pi/3}(b-a)$ », la proposition B : « $c_-=a+e^{-i\pi/3}(b-a)$ » et la proposition C : « $\lvert c_+-a\rvert=\lvert b-a\rvert$ ».`,
    r`**Étape 1 — Appliquer la rotation.** Ici $a=0$ et $b-a=2i$. Donc $c=e^{i\pi/3}\times2i=\left(\frac12+i\frac{\sqrt3}{2}\right)2i$.

**Étape 2 — Développer.** On obtient $c=i+2i^2\frac{\sqrt3}{2}=i-\sqrt3=-\sqrt3+i$.

**Étape 3 — Vérifier.** La partie imaginaire vaut $1$. De plus $\lvert c\rvert=\sqrt{3+1}=2=AB$, et $\lvert c-2i\rvert=\lvert-\sqrt3-i\rvert=2$, donc le triangle est bien équilatéral.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le vecteur $\overrightarrow{AB}$.** On a $b-a=5-1=4$. La formule du triangle équilatéral direct donne $c=a+e^{i\pi/3}(b-a)$.

**Étape 2 — Effectuer le calcul.** Ainsi $c=1+4\left(\frac12+i\frac{\sqrt3}{2}\right)=1+2+2i\sqrt3=3+2i\sqrt3$.

**Étape 3 — Écarter les distracteurs.** A oublie le facteur $2$ dans la partie imaginaire, C donne le triangle indirect et D utilise $b$ comme partie réelle. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $3+2i\sqrt3$ ».`,
    r`**Étape 1 — Appliquer la formule.** Pour $A(0)$ et $B(2)$, on a $c=e^{i\pi/3}\times2=2\left(\frac12+i\frac{\sqrt3}{2}\right)$.

**Étape 2 — Calculer.** On obtient $c=1+i\sqrt3$. C'est la proposition C.

**Étape 3 — Écarter les distracteurs.** A est le sommet indirect ; B inverse parties réelle et imaginaire ; D donne une partie réelle négative. Seule C correspond au triangle direct.

> **Conclusion.** La bonne réponse est la proposition C : « $1+i\sqrt3$ ».`,
    r`**Étape 1 — Reconnaître l'angle utilisé.** La formule $c=a+e^{-i\pi/3}(b-a)$ fait tourner le vecteur $\overrightarrow{AB}$ de l'angle $-\frac{\pi}{3}$, c'est-à-dire dans le sens horaire.

**Étape 2 — En déduire l'orientation.** Le point $C$ se trouve alors du côté opposé à celui du triangle direct : le triangle $ABC$ est équilatéral indirect, et non direct.

**Étape 3 — Conclure.** L'énoncé qualifie de direct un triangle construit avec l'angle $-\frac{\pi}{3}$ ; c'est faux.

> **Conclusion.** La réponse est « faux » : avec $e^{-i\pi/3}$, le triangle est indirect.`,
    r`**Étape 1 — Calculer les deux troisièmes sommets.** Ici $b-a=2$, donc $c=1+i+e^{i\pi/3}\times2=1+i+1+i\sqrt3=2+i(1+\sqrt3)$, et $c'=2+i(1-\sqrt3)$.

**Étape 2 — Valider A, B et C.** Les deux calculs donnent A et B. De plus $\lvert c-a\rvert=\lvert1+i\sqrt3\rvert=\sqrt{1+3}=2$ : C est vraie.

**Étape 3 — Réfuter D.** Les parties imaginaires $1+\sqrt3$ et $1-\sqrt3$ sont différentes, donc $c\ne c'$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $c=2+i(1+\sqrt3)$ », la proposition B : « $c'=2+i(1-\sqrt3)$ » et la proposition C : « $\lvert c-a\rvert=2$ ».`,
    r`**Étape 1 — Calculer le premier sommet.** Pour $A(0)$ et $B(3)$, on a $c=e^{i\pi/3}\times3=\frac32+i\frac{3\sqrt3}{2}$.

**Étape 2 — Calculer le second sommet.** En remplaçant $\frac{\pi}{3}$ par $-\frac{\pi}{3}$, on obtient $c'=\frac32-i\frac{3\sqrt3}{2}$.

**Étape 3 — Additionner les parties réelles.** Les deux parties réelles valent $\frac32$, donc $\operatorname{Re}(c)+\operatorname{Re}(c')=2\times\frac32=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Écrire $b$ sous forme exponentielle.** On a $b=1-i\sqrt3$, donc $\lvert b\rvert=\sqrt{1+3}=2$. Comme $\cos\theta=\frac12$ et $\sin\theta=-\frac{\sqrt3}{2}$, on a $b=2e^{-i\pi/3}$.

**Étape 2 — Appliquer la rotation.** Directement, $c=e^{i\pi/3}b=e^{i\pi/3}\times2e^{-i\pi/3}=2e^0=2$.

**Étape 3 — Lire la partie réelle.** L'affixe $c$ vaut $2$, donc sa partie réelle est $2$ et sa partie imaginaire est $0$. Le triangle est bien équilatéral.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Construire le triangle direct.** Pour $A(0)$ et $B(4)$, on a $c=e^{i\pi/3}\times4=4\left(\frac12+i\frac{\sqrt3}{2}\right)=2+2i\sqrt3$.

**Étape 2 — Prendre le symétrique.** La droite $(AB)$ est l'axe réel. Le symétrique de $c$ par rapport à cet axe est son conjugué : $c'=\overline c=2-2i\sqrt3$.

**Étape 3 — Choisir la proposition.** Cette valeur est la proposition D ; A est le point $C$ lui-même, B son opposé et C ne correspond pas à la symétrie.

> **Conclusion.** La bonne réponse est la proposition D : « $2-2i\sqrt3$ ».`,
    r`**Étape 1 — Comparer avec la formule correcte.** Les deux troisièmes sommets sont $a+e^{i\pi/3}(b-a)$ et $a+e^{-i\pi/3}(b-a)$. L'énoncé remplace le second par $a-e^{i\pi/3}(b-a)$.

**Étape 2 — Donner un contre-exemple.** Pour $A(0)$ et $B(2)$, le second sommet correct est $c'=2e^{-i\pi/3}=1-i\sqrt3$, tandis que l'expression de l'énoncé donne $-2e^{i\pi/3}=-1-i\sqrt3$.

**Étape 3 — Conclure.** Ces deux points sont distincts. La formule proposée ne donne donc pas le second sommet : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : le second sommet est $a+e^{-i\pi/3}(b-a)$.`,
    r`**Étape 1 — Valider A et B.** Par construction, $c_+-a=e^{i\pi/3}(b-a)$, donc $\lvert c_+-a\rvert=\lvert b-a\rvert$ : A est vraie. Le triangle $ABc_+$ est équilatéral, donc tous ses côtés ont la même longueur : $\lvert c_+-b\rvert=\lvert b-a\rvert$, B est vraie.

**Étape 2 — Valider C.** En additionnant, $c_++c_-=2a+(e^{i\pi/3}+e^{-i\pi/3})(b-a)$. Or $e^{i\pi/3}+e^{-i\pi/3}=2\cos\frac{\pi}{3}=1$, donc $c_++c_-=2a+b-a=a+b$ : C est vraie.

**Étape 3 — Réfuter D.** On a $c_+-c_-=(e^{i\pi/3}-e^{-i\pi/3})(b-a)=2i\sin\frac{\pi}{3}(b-a)=i\sqrt3\,(b-a)$, sans le facteur $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert c_+-a\rvert=\lvert b-a\rvert$ », la proposition B : « $\lvert c_+-b\rvert=\lvert b-a\rvert$ » et la proposition C : « $c_++c_-=a+b$ ».`,
    r`**Étape 1 — Mettre $b-a$ sous forme exponentielle.** On a $b-a=(3-2i\sqrt3)-1=2-2i\sqrt3$. Son module vaut $\sqrt{4+12}=4$ et son argument vérifie $\cos\theta=\frac12$, $\sin\theta=-\frac{\sqrt3}{2}$, donc $b-a=4e^{-i\pi/3}$.

**Étape 2 — Appliquer la rotation.** Ainsi $c=a+e^{i\pi/3}(b-a)=1+e^{i\pi/3}\times4e^{-i\pi/3}=1+4=5$.

**Étape 3 — Lire le résultat.** L'affixe $c$ vaut $5$, donc sa partie réelle est $5$ et sa partie imaginaire est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer les deux sommets.** Pour $A(0)$ et $B(2)$, on a $c=e^{i\pi/3}\times2=1+i\sqrt3$ et $c'=e^{-i\pi/3}\times2=1-i\sqrt3$.

**Étape 2 — Former la différence.** On obtient $c-c'=(1+i\sqrt3)-(1-i\sqrt3)=2i\sqrt3$.

**Étape 3 — Calculer le carré du module.** Donc $CC'^2=\lvert c-c'\rvert^2=\lvert2i\sqrt3\rvert^2=(2\sqrt3)^2=12$. On retrouve $CC'=2\times\frac{\sqrt3}{2}\times AB=2\sqrt3$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Calculer le vecteur $\overrightarrow{AB}$.** On a $b-a=(4+i)-(2+i)=2$. La formule du triangle équilatéral direct donne $c=a+e^{i\pi/3}(b-a)$.

**Étape 2 — Développer.** Ainsi $c=2+i+2\left(\frac12+i\frac{\sqrt3}{2}\right)=2+i+1+i\sqrt3=3+i(1+\sqrt3)$.

**Étape 3 — Choisir la proposition.** Cette valeur correspond à la proposition A. B utilise l'angle $-\frac{\pi}{3}$, C oublie le $+i$ de $a$ et D oublie la rotation de $b-a$.

> **Conclusion.** La bonne réponse est la proposition A : « $3+i(1+\sqrt3)$ ».`,
    r`**Étape 1 — Identifier l'axe de symétrie.** Pour $A(a)$ et $B(b)$ distincts, les points $c$ et $c'$ sont obtenus en tournant autour de $A$ de $+\frac{\pi}{3}$ et $-\frac{\pi}{3}$ à partir de la direction $(AB)$.

**Étape 2 — Donner un contre-exemple.** Avec $A(0)$ et $B(2)$, on a $c=1+i\sqrt3$ et $c'=1-i\sqrt3$. Leur milieu a pour affixe $\frac{c+c'}2=1$, qui n'est pas $a=0$.

**Étape 3 — Conclure.** Le milieu de $[CC']$ n'est pas $A$ : la symétrie se fait par rapport à la droite $(AB)$, pas par rapport à $A$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $C$ et $C'$ sont symétriques par rapport à $(AB)$.`,
    r`**Étape 1 — Valider A et B.** La formule du triangle direct est $c=a+e^{i\pi/3}(b-a)$ : A est vraie. Celle du triangle indirect est $c'=a+e^{-i\pi/3}(b-a)$ : B est vraie.

**Étape 2 — Réfuter C.** Le passage de $b-a$ à $c-a$ se fait par une rotation de $+\frac{\pi}{3}$, alors que pour $c'$ il se fait par une rotation de $-\frac{\pi}{3}$ : les deux triangles ont des sens d'orientation opposés. C est fausse.

**Étape 3 — Valider D.** On a $c-c'=(e^{i\pi/3}-e^{-i\pi/3})(b-a)=i\sqrt3\,(b-a)$, donc $\lvert c-c'\rvert=\sqrt3\,\lvert b-a\rvert$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $c=a+e^{i\pi/3}(b-a)$ pour le triangle direct », la proposition B : « $c'=a+e^{-i\pi/3}(b-a)$ pour le triangle indirect » et la proposition D : « $\lvert c-c'\rvert=\sqrt3\,\lvert b-a\rvert$ ».`,
    r`**Étape 1 — Écrire $b$ sous forme exponentielle.** On a $\lvert b\rvert=\sqrt{(\sqrt3)^2+1^2}=\sqrt4=2$. Comme $\cos\theta=\frac{\sqrt3}{2}$ et $\sin\theta=\frac12$, on a $b=2e^{i\pi/6}$.

**Étape 2 — Appliquer la rotation.** Donc $c=e^{i\pi/3}b=e^{i\pi/3}\times2e^{i\pi/6}=2e^{i(\pi/3+\pi/6)}=2e^{i\pi/2}=2i$.

**Étape 3 — Lire et vérifier.** La partie imaginaire de $c$ vaut $2$. De plus $\lvert c\rvert=2$ et $\lvert c-b\rvert=\lvert-\sqrt3+i\rvert=2$, donc le triangle est équilatéral.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "exp-complexes-geometrie-p8-s1": [
    r`**Étape 1 — Appliquer la formule du carré direct.** Pour $A(0)$ et $B(4)$, on a $d=a+i(b-a)$.

**Étape 2 — Calculer l'affixe.** Ainsi $d=0+i(4-0)=4i$.

**Étape 3 — Lire la partie imaginaire.** L'affixe $d$ vaut $4i$, donc sa partie imaginaire est $4$ et sa partie réelle est $0$. On vérifie que $AD=\lvert4i\rvert=4=AB$. De plus $c=b+i(b-a)=4+4i$, donc $CD=\lvert c-d\rvert=\lvert4\rvert=4$ : les quatre côtés ont la même longueur.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Construire le quatrième sommet.** Pour obtenir $D$ à partir de $A$, on fait tourner le vecteur $\overrightarrow{AB}$ d'un quart de tour dans le sens trigonométrique : $d=a+i(b-a)$.

**Étape 2 — Construire le troisième sommet.** Le côté $\overrightarrow{BC}$ est égal à $\overrightarrow{AD}$, d'où $c=b+i(b-a)$.

**Étape 3 — Comparer aux propositions.** Ces deux formules correspondent à la proposition A. B utilise le quart de tour inverse, C mélange les deux sens et D omet la rotation pour $d$.

> **Conclusion.** La bonne réponse est la proposition A : « $d=a+i(b-a)$ et $c=b+i(b-a)$ ».`,
    r`**Étape 1 — Exprimer les deux vecteurs.** L'affixe de $\overrightarrow{DC}$ est $c-d$, et celle de $\overrightarrow{AB}$ est $b-a$.

**Étape 2 — Calculer $c-d$.** Avec $d=a+i(b-a)$ et $c=b+i(b-a)$, on a $c-d=b+i(b-a)-a-i(b-a)=b-a$.

**Étape 3 — Conclure.** Donc $\overrightarrow{DC}$ et $\overrightarrow{AB}$ ont la même affixe : ils sont égaux. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $\overrightarrow{DC}=\overrightarrow{AB}$.`,
    r`**Étape 1 — Valider A et B.** La construction du carré direct sur $[AB]$ donne $d=a+i(b-a)$ et $c=b+i(b-a)$ : A et B sont vraies.

**Étape 2 — Valider C.** On a $\lvert d-a\rvert=\lvert i(b-a)\rvert=\lvert i\rvert\,\lvert b-a\rvert=\lvert b-a\rvert$, donc $AD=AB$ : C est vraie.

**Étape 3 — Réfuter D.** L'expression $a+i(b-a)$ est celle de $d$, et non celle de $c$, qui vaut $b+i(b-a)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d=a+i(b-a)$ », la proposition B : « $c=b+i(b-a)$ » et la proposition C : « $AD=AB$ ».`,
    r`**Étape 1 — Calculer le vecteur $\overrightarrow{AB}$.** On a $b-a=(1+3i)-1=3i$.

**Étape 2 — Appliquer la rotation d'un quart de tour.** Donc $d=a+i(b-a)=1+i\times3i=1-3=-2$.

**Étape 3 — Vérifier et conclure.** La partie réelle de $d$ vaut $-2$. De plus $\lvert d-a\rvert=\lvert-3\rvert=3=AB$, ce qui confirme la construction d'un carré. On obtient aussi $c=b+(-3)=-2+3i$, et $CD=\lvert c-d\rvert=\lvert3i\rvert=3$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer $b-a$.** On a $b-a=(3+i)-(1+i)=2$.

**Étape 2 — Appliquer la formule de $D$.** Ainsi $d=a+i(b-a)=1+i+2i=1+3i$.

**Étape 3 — Choisir la proposition.** Cette valeur est la proposition B. A correspond à $c=3+3i$, C utilise le quart de tour inverse et D ne correspond à aucun sommet du carré. On vérifie que $c-d=(3+3i)-(1+3i)=2=b-a$.

> **Conclusion.** La bonne réponse est la proposition B : « $1+3i$ ».`,
    r`**Étape 1 — Calculer $d$.** Avec $A(0)$ et $B(2+i)$, on a $b-a=2+i$, donc $d=i(2+i)=2i+i^2=-1+2i$.

**Étape 2 — Calculer $c$.** On ajoute le même vecteur à $b$ : $c=b+i(b-a)=(2+i)+(-1+2i)=1+3i$.

**Étape 3 — Lire la partie réelle.** La partie réelle de $c$ est donc $1$. On vérifie aussi $\lvert c-a\rvert=\lvert1+3i\rvert=\sqrt{10}$ et $\lvert b-a\rvert=\lvert2+i\rvert=\sqrt5$, donc $AC=\sqrt2\,AB$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Interpréter le coefficient $-i$.** Multiplier par $-i$ revient à faire tourner de $-\frac{\pi}{2}$, donc dans le sens horaire, et non dans le sens trigonométrique.

**Étape 2 — Comparer les formules.** Pour un carré $ABCD$ parcouru dans le sens trigonométrique, on doit avoir $d=a+i(b-a)$ et $c=b+i(b-a)$. Les formules de l'énoncé donneraient un carré parcouru dans le sens inverse.

**Étape 3 — Conclure.** L'énoncé utilise le mauvais signe pour le quart de tour : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : pour le sens trigonométrique, $d=a+i(b-a)$ et $c=b+i(b-a)$.`,
    r`**Étape 1 — Construire les sommets.** Pour $A(0)$ et $B(2)$, on a $b-a=2$, donc $d=2i$ et $c=2+2i$. A et B sont vraies.

**Étape 2 — Calculer $AC$.** La diagonale $AC$ a pour longueur $\lvert c-a\rvert=\lvert2+2i\rvert=\sqrt{4+4}=2\sqrt2$ : C est vraie.

**Étape 3 — Réfuter D.** On a $BD=\lvert d-b\rvert=\lvert2i-2\rvert=\lvert-2+2i\rvert=2\sqrt2$, et non $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d=2i$ », la proposition B : « $c=2+2i$ » et la proposition C : « $AC=2\sqrt2$ ».`,
    r`**Étape 1 — Construire le carré.** Pour $A(0)$ et $B(2)$, on a $b-a=2$. Donc $c=b+i(b-a)=2+2i$.

**Étape 2 — Exprimer la diagonale.** La longueur $AC$ est le module de $c-a$ : $AC=\lvert2+2i\rvert=\sqrt{2^2+2^2}=\sqrt8$.

**Étape 3 — Élever au carré.** On obtient $AC^2=8$. C'est cohérent avec la formule $AC^2=2\,AB^2=2\times4=8$. En effet, le carré a pour côté $2$ et sa diagonale vaut $2\sqrt2$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Construire les sommets.** On a $b-a=(4+2i)-(1+2i)=3$. Donc $d=1+2i+3i=1+5i$ et $c=4+2i+3i=4+5i$.

**Étape 2 — Calculer le centre.** Le centre du carré est le milieu de la diagonale $[AC]$ : son affixe vaut $\frac{a+c}{2}=\frac{1+2i+4+5i}{2}=\frac{5+7i}{2}$.

**Étape 3 — Écrire le résultat et choisir.** On obtient $2{,}5+3{,}5i$, ce qui correspond à la proposition C. Les autres propositions sont le milieu de $[AB]$, de $[AD]$ ou un décalage de coordonnées.

> **Conclusion.** La bonne réponse est la proposition C : « $2{,}5+3{,}5i$ ».`,
    r`**Étape 1 — Calculer $b-a$.** On a $b-a=(3-i)-(1-i)=2$.

**Étape 2 — Appliquer la formule.** Donc $d=a+i(b-a)=1-i+2i=1+i$.

**Étape 3 — Vérifier et choisir.** Les affixes de $A$ et $D$ ont la même partie réelle $1$, et $AD=\lvert d-a\rvert=\lvert2i\rvert=2=AB$. La proposition D est correcte ; A est $A$, B est $C$ et C est $D$ tourné de $-90^\circ$.

> **Conclusion.** La bonne réponse est la proposition D : « $1+i$ ».`,
    r`**Étape 1 — Écrire les deux vecteurs.** On a $c=b+i(b-a)$, donc $c-b=i(b-a)$. Par ailleurs $d=a+i(b-a)$, mais il faut relier $c$ à $a$.

**Étape 2 — Calculer $c-a$.** En remplaçant $c$, on obtient $c-a=b-a+i(b-a)=(1+i)(b-a)$.

**Étape 3 — Conclure.** Le vecteur $\overrightarrow{AC}$ s'obtient bien en multipliant $\overrightarrow{AB}$ par $1+i$, ce qui correspond à une rotation de $\frac{\pi}{4}$ et à un agrandissement de facteur $\sqrt2$. L'égalité est vraie.

> **Conclusion.** La réponse est « vrai » : $c-a=(1+i)(b-a)$.`,
    r`**Étape 1 — Valider A et B.** Comme $c=b+i(b-a)$, on a $c-a=(b-a)+i(b-a)=(1+i)(b-a)$ : A est vraie. Et $c-b=i(b-a)$ : B est vraie.

**Étape 2 — Valider C.** Par définition, $d-a=i(b-a)$ : C est vraie.

**Étape 3 — Réfuter D.** On a $BD=\lvert d-b\rvert$. Or $d-b=(a-b)+i(b-a)=(-1+i)(b-a)$, donc $BD=\lvert-1+i\rvert\,\lvert b-a\rvert=\sqrt2\,AB$, et non $AB$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $c-a=(1+i)(b-a)$ », la proposition B : « $c-b=i(b-a)$ » et la proposition C : « $d-a=i(b-a)$ ».`,
    r`**Étape 1 — Calculer $b-a$.** On a $b-a=(1+i)-0=1+i$.

**Étape 2 — Construire les sommets.** Donc $d=i(1+i)=i+i^2=-1+i$, puis $c=b+i(b-a)=(1+i)+(-1+i)=2i$.

**Étape 3 — Lire la partie imaginaire.** L'affixe $c$ vaut $2i$, donc sa partie imaginaire est $2$. On vérifie que $\lvert c\rvert=2=\sqrt2\,AB$. De plus $\lvert d-a\rvert=\lvert-1+i\rvert=\sqrt2=AB$ et $c-d=1+i=b-a$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la longueur de la diagonale.** On a $AC=\lvert c-a\rvert=\lvert2+4i\rvert=\sqrt{2^2+4^2}=\sqrt{20}$.

**Étape 2 — Relier l'aire à la diagonale.** Dans un carré de côté $s$ et de diagonale $D$, on a $D=s\sqrt2$, donc $s^2=\frac{D^2}{2}$. L'aire vaut donc $\frac{AC^2}{2}$.

**Étape 3 — Calculer.** On obtient $\frac{20}{2}=10$. L'aire du carré est bien $10$ unités d'aire.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Construire le carré.** Pour $A(1)$ et $B(3)$, on a $b-a=2$, donc $d=1+2i$ et $c=3+2i$.

**Étape 2 — Calculer le vecteur $\overrightarrow{BD}$.** Son affixe est $d-b=(1+2i)-3=-2+2i$.

**Étape 3 — Choisir la proposition.** On retrouve bien $-2+2i$, proposition B. Les autres propositions correspondent à des signes inversés ou au vecteur $\overrightarrow{DB}$.

> **Conclusion.** La bonne réponse est la proposition B : « $-2+2i$ ».`,
    r`**Étape 1 — Relier la diagonale au côté.** Dans un carré $ABCD$ parcouru dans le sens trigonométrique, on a $c-a=(1+i)(b-a)$.

**Étape 2 — Calculer la longueur.** En prenant les modules, $AC=\lvert1+i\rvert\,AB=\sqrt2\times AB$. Avec $AB=2$, on obtient $AC=2\sqrt2$.

**Étape 3 — Conclure.** La diagonale mesure $2\sqrt2\approx2{,}83$, et non $4$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $AC=2\sqrt2$.`,
    r`**Étape 1 — Valider A, B et C.** On a $c=a+(b-a)+i(b-a)=a+(1+i)(b-a)$ : A est vraie. La définition donne $d=a+i(b-a)$ : B est vraie. Enfin $c-d=(b+i(b-a))-(a+i(b-a))=b-a$ : C est vraie.

**Étape 2 — Calculer $c+d$.** On obtient $c+d=a+b+2i(b-a)$.

**Étape 3 — Réfuter D.** Le membre de droite de D vaut $a+b+i(a+b)$. Les deux expressions ne coïncident pas en général ; par exemple pour $a=0$ et $b=1$, $c+d=1+2i$ tandis que $(1+i)(a+b)=1+i$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $c=a+(1+i)(b-a)$ », la proposition B : « $d=a+i(b-a)$ » et la proposition C : « $c-d=b-a$ ».`,
    r`**Étape 1 — Calculer le côté au carré.** Pour $A(0)$ et $B(3+i)$, on a $AB^2=\lvert3+i\rvert^2=3^2+1^2=10$.

**Étape 2 — Construire le sommet $C$.** On a $c=b+i(b-a)=3+i+i(3+i)=3+i+3i-1=2+4i$.

**Étape 3 — Calculer la diagonale au carré.** Donc $AC^2=\lvert c-a\rvert^2=\lvert2+4i\rvert^2=4+16=20$. On retrouve $AC^2=2\,AB^2=2\times10=20$. Le côté $AB$ a pour longueur $\sqrt{10}$ et la diagonale $AC$ mesure $2\sqrt5$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
  ],
  "exp-complexes-geometrie-p8-s2": [
    r`**Étape 1 — Identifier le centre et le rayon.** Une équation $\lvert z-a\rvert=r$ avec $r>0$ décrit le cercle de centre $A(a)$ et de rayon $r$. Ici $a=3$ et $r=2$.

**Étape 2 — Calculer le diamètre.** Le diamètre d'un cercle vaut deux fois son rayon : $d=2r=2\times2=4$.

**Étape 3 — Vérifier.** Le cercle a pour équation cartésienne $(x-3)^2+y^2=4$ ; ses points extrêmes sur l'axe réel ont pour abscisses $1$ et $5$, distantes de $4$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Traduire l'égalité en distances.** Pour $M(z)$, on a $\lvert z-a\rvert=MA$ et $\lvert z-b\rvert=MB$. L'équation équivaut donc à $MA=MB$.

**Étape 2 — Reconnaître la médiatrice.** L'ensemble des points équidistants de $A$ et de $B$ est la médiatrice du segment $[AB]$. C'est la proposition B.

**Étape 3 — Écarter les distracteurs.** Un cercle de diamètre $[AB]$ correspond à un angle droit, pas à $MA=MB$ ; la droite $(AB)$ est l'axe du segment et la demi-droite ne correspond pas à une équidistance.

> **Conclusion.** La bonne réponse est la proposition B : « la médiatrice du segment $[AB]$ ».`,
    r`**Étape 1 — Interpréter la congruence d'arguments.** Dire que $\arg(z-a)\equiv\alpha\pmod{2\pi}$ signifie que $z-a$ est un complexe non nul dont un argument est $\alpha$.

**Étape 2 — Écrire $z$.** Il existe donc $r>0$ tel que $z-a=r e^{i\alpha}$, soit $z=a+r e^{i\alpha}$. Les points obtenus décrivent la demi-droite d'origine $A$ et de direction $\alpha$.

**Étape 3 — Préciser le point exclu.** La condition $z-a\ne0$ exclut $r=0$, donc le point $A$. L'ensemble est bien la demi-droite privée de $A$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $\arg(z-a)\equiv\alpha\pmod{2\pi}$ décrit une demi-droite privée de $A$.`,
    r`**Étape 1 — Valider A et B.** Pour $r>0$, $\lvert z-a\rvert=r$ signifie $MA=r$ : c'est le cercle de centre $A$ et de rayon $r$, A est vraie. L'égalité $\lvert z-a\rvert=\lvert z-b\rvert$ signifie $MA=MB$ : c'est la médiatrice de $[AB]$, B est vraie.

**Étape 2 — Valider C.** La congruence modulo $\pi$ regroupe les deux sens de parcours : on obtient la droite passant par $A$ de direction $\alpha$, privée de $A$. C est vraie.

**Étape 3 — Réfuter D.** La congruence modulo $2\pi$ ne donne qu'un seul sens : c'est une demi-droite privée de $A$, et non une droite entière. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert z-a\rvert=r$ avec $r>0$ : cercle de centre $A$ et de rayon $r$ », la proposition B : « $\lvert z-a\rvert=\lvert z-b\rvert$ avec $a\ne b$ : médiatrice de $[AB]$ » et la proposition C : « $\arg(z-a)\equiv\alpha\pmod{\pi}$ : droite passant par $A$, privée de $A$ ».`,
    r`**Étape 1 — Mettre l'équation sous la forme de référence.** On a $\lvert z-(1-i)\rvert=3$, c'est-à-dire $\lvert z-a\rvert=r$ avec $a=1-i$ et $r=3$.

**Étape 2 — Identifier l'ensemble.** Il s'agit du cercle de centre $A(1-i)$ et de rayon $3$. C'est la proposition A.

**Étape 3 — Écarter les distracteurs.** B change le signe de la partie imaginaire du centre ; C prend la racine carrée du rayon ; D correspondrait à $r=0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « le cercle de centre $1-i$ et de rayon $3$ ».`,
    r`**Étape 1 — Traduire la condition.** Pour $z=x+iy$, la partie imaginaire est $y$. L'équation $\operatorname{Im}(z)=3$ équivaut donc à $y=3$.

**Étape 2 — Identifier la droite.** L'ensemble des points de coordonnées $(x\,;\,3)$ avec $x\in\mathbb R$ est la droite horizontale d'ordonnée $3$. C'est la proposition C.

**Étape 3 — Écarter les distracteurs.** A est la droite verticale $x=3$, B est un cercle de centre $3i$ et D est une demi-droite verticale. Seule C correspond à $\operatorname{Im}(z)=3$.

> **Conclusion.** La bonne réponse est la proposition C : « la droite horizontale d'équation $y=3$ ».`,
    r`**Étape 1 — Reconnaître une médiatrice.** L'équation $\lvert z-(2+i)\rvert=\lvert z-(4+i)\rvert$ signifie que $M$ est équidistant de $A(2+i)$ et de $B(4+i)$.

**Étape 2 — Utiliser les coordonnées.** Les points $A$ et $B$ ont la même ordonnée $1$ et pour abscisses $2$ et $4$. La médiatrice de $[AB]$ est donc la droite verticale passant par le milieu d'abscisse $\frac{2+4}{2}=3$.

**Étape 3 — Conclure.** Cette droite a pour équation $x=3$. Son abscisse constante est donc $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Écrire la condition d'appartenance.** Un point d'affixe $z$ appartient à l'ensemble si $\arg(z-1)\equiv\frac{\pi}{3}\pmod{2\pi}$. Cela impose en particulier $z-1\ne0$.

**Étape 2 — Tester le point proposé.** Pour $z=1$, on a $z-1=0$, et l'argument de $0$ n'est pas défini. Le point d'affixe $1$ est donc exclu de l'ensemble.

**Étape 3 — Conclure.** L'ensemble est la demi-droite de sommet $1$ privée de ce sommet. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : le point d'affixe $1$ est exclu.`,
    r`**Étape 1 — Valider A et B.** L'égalité $\lvert z-(1+i)\rvert=\lvert z-3\rvert$ signifie que $M$ est équidistant des points d'affixes $1+i$ et $3$ : c'est leur médiatrice, A est vraie. La congruence modulo $\pi$ donne la droite verticale passant par $2i$, privée de ce point : B est vraie.

**Étape 2 — Valider C.** $\operatorname{Re}(z)=4$ signifie $x=4$, ce qui est la droite verticale passant par le point d'abscisse $4$. C est vraie.

**Étape 3 — Réfuter D.** Avec une congruence modulo $2\pi$, on n'obtient qu'une demi-droite privée de $1$, et non la droite entière. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert z-(1+i)\rvert=\lvert z-3\rvert$ est la médiatrice du segment joignant les points d'affixes $1+i$ et $3$. », la proposition B : « $\arg(z-2i)\equiv\frac{\pi}{2}\pmod{\pi}$ est une droite privée du point d'affixe $2i$. » et la proposition C : « $\operatorname{Re}(z)=4$ est une droite verticale. ».`,
    r`**Étape 1 — Paramétrer la demi-droite.** La condition $\arg(z-1-i)\equiv\frac{\pi}{4}\pmod{2\pi}$ signifie que $z-(1+i)=t e^{i\pi/4}$ avec $t>0$. Donc $z=1+i+t\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)$.

**Étape 2 — Imposer l'ordonnée.** L'ordonnée vaut $3$ : $1+t\frac{\sqrt2}{2}=3$, donc $t\frac{\sqrt2}{2}=2$. Comme la partie réelle de $e^{i\pi/4}$ est aussi $\frac{\sqrt2}{2}$, on a aussi $t\frac{\sqrt2}{2}=2$.

**Étape 3 — Calculer l'abscisse.** L'abscisse vaut $x=1+t\frac{\sqrt2}{2}=1+2=3$. Le point cherché est donc $3+3i$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la distance entre les deux points.** On a $b-a=(4+6i)-(1+2i)=3+4i$, donc $AB=\lvert3+4i\rvert=\sqrt{9+16}=5$.

**Étape 2 — Relier au rayon.** Le cercle est l'ensemble des points $M$ tels que $AM=r$. Comme $B$ appartient au cercle, son rayon vaut $r=AB$.

**Étape 3 — Conclure.** Le rayon est donc $5$, et l'équation du cercle est $\lvert z-(1+2i)\rvert=5$. On vérifie bien que $\lvert4+6i-(1+2i)\rvert=\lvert3+4i\rvert=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Traduire l'égalité en distances.** On a $\lvert z-(1+2i)\rvert=MA$ et $\lvert z-(3-4i)\rvert=MB$. L'équation devient $MA=MB$.

**Étape 2 — Reconnaître l'ensemble.** Les points équidistants de $A$ et de $B$ forment la médiatrice du segment $[AB]$. C'est la proposition D.

**Étape 3 — Écarter les distracteurs.** Un cercle de diamètre $[AB]$ correspond à un angle droit, la droite $(AB)$ est l'axe qui porte le segment et la demi-droite ne traduit pas une équidistance.

> **Conclusion.** La bonne réponse est la proposition D : « la médiatrice du segment $[AB]$ ».`,
    r`**Étape 1 — Distinguer les deux congruences.** La congruence modulo $2\pi$ ne garde qu'un seul sens de parcours et donne une demi-droite. La congruence modulo $\pi$ réunit les deux sens opposés.

**Étape 2 — Interpréter modulo $\pi$.** Dire que $\arg(z-1)\equiv\frac{\pi}{4}\pmod{\pi}$ signifie que $z-1=t e^{i\pi/4}$ avec $t\in\mathbb R^*$ : $t$ peut être positif ou négatif.

**Étape 3 — Conclure.** On obtient la droite passant par $1$ de direction $\frac{\pi}{4}$, privée du point $1$, et non une demi-droite. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : modulo $\pi$, on obtient une droite privée de son point d'origine.`,
    r`**Étape 1 — Valider A.** La condition $\arg(z-a)\equiv\alpha\pmod{2\pi}$ impose $z-a\ne0$, donc le point $A$ est exclu. A est vraie.

**Étape 2 — Valider B et D.** Le milieu de $[AB]$ est à égale distance de $A$ et de $B$, donc il vérifie $\lvert z-a\rvert=\lvert z-b\rvert$ : B est vraie. Si $r<0$, un module ne peut pas égaler $r$, donc l'ensemble est vide : D est vraie.

**Étape 3 — Réfuter C.** La condition $\arg(z-a)\equiv\alpha\pmod{\pi}$ impose elle aussi $z-a\ne0$ : le point $A$ n'appartient pas à l'ensemble. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble $\arg(z-a)\equiv\alpha\pmod{2\pi}$ ne contient pas le point $A$. », la proposition B : « Le milieu de $[AB]$ appartient à l'ensemble $\lvert z-a\rvert=\lvert z-b\rvert$. » et la proposition D : « L'ensemble $\lvert z-a\rvert=r$ avec $r<0$ est vide. ».`,
    r`**Étape 1 — Reconnaître la médiatrice.** L'équation $\lvert z-2\rvert=\lvert z-2i\rvert$ signifie $MA=MB$ avec $A(2)$ et $B(2i)$. L'ensemble $E$ est donc la médiatrice de $[AB]$.

**Étape 2 — Passer aux coordonnées.** Pour $z=x+iy$, on a $(x-2)^2+y^2=x^2+(y-2)^2$, soit $x^2-4x+4+y^2=x^2+y^2-4y+4$. Après simplification, $-4x=-4y$, donc $y=x$.

**Étape 3 — Calculer l'ordonnée.** Le point de $E$ d'abscisse $5$ vérifie $y=5$. On vérifie que le milieu de $[AB]$, d'affixe $1+i$, appartient bien à la droite $y=x$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître la médiatrice.** L'ensemble $E$ est formé des points $M(z)$ tels que $MA=MB$, avec $A(1+i)$ et $B(3+3i)$. C'est la médiatrice de $[AB]$.

**Étape 2 — Écrire l'équation cartésienne.** En posant $z=x+iy$, on a $(x-1)^2+(y-1)^2=(x-3)^2+(y-3)^2$. En développant : $x^2-2x+1+y^2-2y+1=x^2-6x+9+y^2-6y+9$, soit $4x+4y-16=0$, c'est-à-dire $x+y=4$.

**Étape 3 — Calculer l'ordonnée.** Pour $x=5$, on obtient $y=4-5=-1$. Le milieu de $[AB]$, d'affixe $2+2i$, vérifie bien $2+2=4$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Interpréter la condition.** Un point d'affixe $z$ appartient à $E$ si $z-1$ est de module non nul et d'argument $\frac{\pi}{3}$ modulo $2\pi$. Donc $z-1=t\left(\frac12+i\frac{\sqrt3}{2}\right)$ avec $t>0$.

**Étape 2 — Tester les points.** Pour $z=2+i\sqrt3$, on a $z-1=1+i\sqrt3$, de module $2$ et d'argument $\frac{\pi}{3}$ : ce point convient.

**Étape 3 — Écarter les autres.** $z=1$ est exclu, $z=2-i\sqrt3$ a pour argument $-\frac{\pi}{3}$ et $z=1+i\sqrt3$ donne $z-1=i\sqrt3$, d'argument $\frac{\pi}{2}$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2+i\sqrt3$ ».`,
    r`**Étape 1 — Traduire l'égalité.** Pour $M(z)$, on a $\lvert z-1\rvert=MA$ et $\lvert z-i\rvert=MB$ avec $A(1)$ et $B(i)$. L'équation devient $MA=MB$.

**Étape 2 — Reconnaître l'ensemble.** Les points équidistants de $A$ et de $B$ forment la médiatrice du segment $[AB]$, c'est-à-dire du segment joignant les points d'affixes $1$ et $i$.

**Étape 3 — Conclure.** L'ensemble annoncé est bien cette médiatrice : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $\lvert z-1\rvert=\lvert z-i\rvert$ est la médiatrice du segment joignant $1$ et $i$.`,
    r`**Étape 1 — Valider A et B.** L'équation $\lvert z-(2+i)\rvert=3$ est de la forme $\lvert z-a\rvert=r$ avec $a=2+i$ et $r=3>0$ : c'est un cercle, A est vraie. $\operatorname{Im}(z)=2$ donne $y=2$, droite horizontale, B est vraie.

**Étape 2 — Valider C.** L'égalité $\lvert z-1\rvert=\lvert z+i\rvert$ signifie $MA=MB$ avec $A(1)$ et $B(-i)$ : c'est la médiatrice de $[AB]$, C est vraie.

**Étape 3 — Réfuter D.** La congruence modulo $2\pi$ ne décrit qu'une demi-droite verticale ouverte, et non la droite verticale entière. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert z-(2+i)\rvert=3$ est le cercle de centre $2+i$ et de rayon $3$. », la proposition B : « $\operatorname{Im}(z)=2$ est la droite horizontale d'ordonnée $2$. » et la proposition C : « $\lvert z-1\rvert=\lvert z+i\rvert$ est la médiatrice du segment joignant les points d'affixes $1$ et $-i$. ».`,
    r`**Étape 1 — Reconnaître la médiatrice.** L'ensemble $E$ vérifie $MA=MB$ avec $A(1+i)$ et $B(3-i)$. C'est la médiatrice du segment $[AB]$.

**Étape 2 — Écrire l'équation cartésienne.** Pour $z=x+iy$ : $(x-1)^2+(y-1)^2=(x-3)^2+(y+1)^2$. En développant, $x^2-2x+1+y^2-2y+1=x^2-6x+9+y^2+2y+1$, donc $4x-4y-8=0$, soit $y=x-2$.

**Étape 3 — Calculer l'ordonnée.** Pour $x=0$, on obtient $y=-2$. Le milieu de $[AB]$ a pour affixe $2$, et vérifie $0=2-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
  ],
  "exp-complexes-geometrie-p8-s3": [
    r`**Étape 1 — Identifier le centre.** L'équation $\lvert z-(1+2i)\rvert=3$ est de la forme $\lvert z-a\rvert=r$ avec $a=1+2i$ et $r=3>0$. L'ensemble est le cercle de centre $A(1+2i)$ et de rayon $3$.

**Étape 2 — Lire les coordonnées du centre.** Le point $A$ a pour affixe $1+2i$, donc pour coordonnées $(1\,;\,2)$. Son ordonnée est $2$.

**Étape 3 — Vérifier.** L'équation cartésienne est $(x-1)^2+(y-2)^2=9$ : le centre est bien le point de coordonnées $(1\,;\,2)$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Écrire le module.** Pour $z=x+iy$, on a $z-(2+3i)=(x-2)+i(y-3)$. Donc $\lvert z-(2+3i)\rvert^2=(x-2)^2+(y-3)^2$.

**Étape 2 — Élever au carré.** L'équation $\lvert z-(2+3i)\rvert=1$ équivaut, les deux membres étant positifs, à $(x-2)^2+(y-3)^2=1$.

**Étape 3 — Choisir la proposition.** C'est la proposition A. B inverse les signes, C remplace $1^2$ par $2$ et D donne le mauvais signe pour $y-3$.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-2)^2+(y-3)^2=1$ ».`,
    r`**Étape 1 — Écrire la partie réelle.** Pour $z=x+iy$ avec $x$ et $y$ réels, on a $\operatorname{Re}(z)=x$. L'équation $\operatorname{Re}(z)=4$ devient donc $x=4$.

**Étape 2 — Reconnaître la droite.** L'ensemble des points de coordonnées $(4\,;\,y)$ avec $y\in\mathbb R$ est la droite verticale passant par $(4\,;\,0)$, d'équation $x=4$.

**Étape 3 — Conclure.** C'est bien une droite verticale, parallèle à l'axe des ordonnées. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $\operatorname{Re}(z)=4$ équivaut à $x=4$.`,
    r`**Étape 1 — Valider A.** On a $\lvert z-(1+i)\rvert^2=(x-1)^2+(y-1)^2$. L'équation $\lvert z-(1+i)\rvert=2$ équivaut donc à $(x-1)^2+(y-1)^2=4$ : A est vraie.

**Étape 2 — Valider B et C.** Par définition, $\operatorname{Re}(z)=x$ et $\operatorname{Im}(z)=y$. Ainsi $\operatorname{Re}(z)=3\iff x=3$ et $\operatorname{Im}(z)=-1\iff y=-1$ : B et C sont vraies.

**Étape 3 — Réfuter D.** En développant $\lvert z-1\rvert=\lvert z-i\rvert$, on obtient $(x-1)^2+y^2=x^2+(y-1)^2$, soit $x=y$, et non $x^2+y^2=0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert z-(1+i)\rvert=2\iff (x-1)^2+(y-1)^2=4$ », la proposition B : « $\operatorname{Re}(z)=3\iff x=3$ » et la proposition C : « $\operatorname{Im}(z)=-1\iff y=-1$ ».`,
    r`**Étape 1 — Écrire la condition.** Pour $z=x+iy$, la partie imaginaire est $y$. L'équation $\operatorname{Im}(z)=-2$ équivaut donc à $y=-2$.

**Étape 2 — Identifier la droite.** L'ensemble des points $(x\,;\,-2)$ avec $x\in\mathbb R$ est la droite horizontale passant par $(0\,;\,-2)$, d'équation $y=-2$.

**Étape 3 — Écarter les distracteurs.** A est la droite verticale $x=-2$, B est un cercle et D est une demi-droite. La proposition C est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « la droite horizontale d'équation $y=-2$ ».`,
    r`**Étape 1 — Traduire en coordonnées.** Pour $z=x+iy$, on a $\lvert z-1\rvert^2=(x-1)^2+y^2$ et $\lvert z-3i\rvert^2=x^2+(y-3)^2$.

**Étape 2 — Développer et simplifier.** L'égalité donne $x^2-2x+1+y^2=x^2+y^2-6y+9$, soit $-2x+6y-8=0$. En divisant par $-2$, on obtient $x-3y+4=0$.

**Étape 3 — Choisir la proposition.** C'est la proposition B. A correspond à un signe constant inversé, C échange les coefficients de $x$ et $y$, D donne le mauvais signe pour $y$.

> **Conclusion.** La bonne réponse est la proposition B : « $x-3y+4=0$ ».`,
    r`**Étape 1 — Écrire les modules au carré.** Pour $z=x+iy$, on a $\lvert z\rvert^2=x^2+y^2$ et $\lvert z-4\rvert^2=(x-4)^2+y^2$.

**Étape 2 — Résoudre l'équation.** L'égalité $x^2+y^2=(x-4)^2+y^2$ donne $x^2=x^2-8x+16$, donc $8x=16$ et $x=2$.

**Étape 3 — Conclure.** L'ensemble est la droite verticale d'équation $x=2$. Son abscisse constante est donc $2$ ; c'est bien la médiatrice de $[0\,;\,4]$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Développer le module.** Pour $z=x+iy$, on a $\lvert z-(1+i)\rvert^2=(x-1)^2+(y-1)^2=x^2+y^2-2x-2y+2$.

**Étape 2 — Écrire l'équation.** L'équation $\lvert z-(1+i)\rvert^2=4$ devient donc $x^2+y^2-2x-2y+2=4$, soit $x^2+y^2-2x-2y-2=0$.

**Étape 3 — Comparer à l'énoncé.** L'énoncé propose $x^2+y^2-2x-2y+2=0$, c'est-à-dire le membre de gauche avant le passage de $4$ à gauche. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : on obtient $x^2+y^2-2x-2y-2=0$.`,
    r`**Étape 1 — Valider A et B.** On a $\lvert z-3\rvert^2=(x-3)^2+y^2$, donc $\lvert z-3\rvert=2$ équivaut à $(x-3)^2+y^2=4$ : A est vraie. Par définition, $\operatorname{Re}(z)=x$, donc $\operatorname{Re}(z)=1\iff x=1$ : B est vraie.

**Étape 2 — Valider C.** $\lvert z\rvert^2=x^2+y^2$ et $\lvert z-2i\rvert^2=x^2+(y-2)^2$. L'égalité donne $y^2=(y-2)^2$, soit $y^2=y^2-4y+4$, donc $y=1$ : C est vraie.

**Étape 3 — Réfuter D.** $\operatorname{Im}(z)$ est l'ordonnée $y$, pas l'abscisse : $\operatorname{Im}(z)=2\iff y=2$, et non $x=2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert z-3\rvert=2\iff (x-3)^2+y^2=4$ », la proposition B : « $\operatorname{Re}(z)=1\iff x=1$ » et la proposition C : « $\lvert z\rvert=\lvert z-2i\rvert\iff y=1$ ».`,
    r`**Étape 1 — Interpréter la congruence modulo $\pi$.** La condition $\arg(z-1-i)\equiv\frac{\pi}{4}\pmod{\pi}$ définit la droite passant par $A(1+i)$ et de direction $\frac{\pi}{4}$.

**Étape 2 — Trouver son équation.** Cette droite a pour pente $\tan\frac{\pi}{4}=1$ et passe par $(1\,;\,1)$. Son équation est donc $y-1=1\times(x-1)$, soit $y=x$.

**Étape 3 — Calculer l'ordonnée.** Pour $x=5$, on obtient $y=5$. On vérifie que $z-1-i=4+4i$ a bien pour argument $\frac{\pi}{4}$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.** On a $x^2-4x=(x-2)^2-4$ et $y^2+6y=(y+3)^2-9$.

**Étape 2 — Faire apparaître la forme canonique.** L'équation devient $(x-2)^2-4+(y+3)^2-9-12=0$, soit $(x-2)^2+(y+3)^2=25$.

**Étape 3 — Lire le rayon.** On reconnaît l'équation d'un cercle de centre $(2\,;\,-3)$ et de rayon $\sqrt{25}=5$. Le développement redonne bien $x^2+y^2-4x+6y-12=0$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Écrire le module au carré.** Pour $z=x+iy$, on a $\lvert z-(2-i)\rvert^2=(x-2)^2+(y+1)^2$.

**Étape 2 — Développer.** L'équation $\lvert z-(2-i)\rvert=2$ donne $(x-2)^2+(y+1)^2=4$, soit $x^2-4x+4+y^2+2y+1=4$.

**Étape 3 — Simplifier et choisir.** On obtient $x^2+y^2-4x+2y+1=0$, ce qui correspond à la proposition D. A inverse le signe de $y$, B change les signes du centre et C omet de retrancher $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $x^2+y^2-4x+2y+1=0$ ».`,
    r`**Étape 1 — Reconnaître la droite.** La condition $\arg(z-i)\equiv\frac{\pi}{2}\pmod{\pi}$ définit la droite passant par $A(i)$ et de direction le vecteur d'argument $\frac{\pi}{2}$, c'est-à-dire vertical.

**Étape 2 — Trouver son équation.** La droite verticale passant par $A(0\,;\,1)$ a pour équation $x=0$. La congruence modulo $\pi$ décrit toute la droite, mais la condition d'argument impose $z-i\ne0$.

**Étape 3 — Préciser le point exclu.** Le point $A$, d'affixe $i$, est donc retiré de la droite. L'ensemble est bien la droite $x=0$ privée de $i$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : on obtient la droite $x=0$ privée du point $i$.`,
    r`**Étape 1 — Valider A et B.** Pour $z=x+iy$, on a $\operatorname{Im}(z)=y$ et $\operatorname{Re}(z)=x$. Donc $\operatorname{Im}(z)=3\iff y=3$ et $\operatorname{Re}(z)=-2\iff x=-2$ : A et B sont vraies.

**Étape 2 — Valider C.** On a $\lvert z-1\rvert^2=(x-1)^2+y^2$ et $\lvert z+i\rvert^2=x^2+(y+1)^2$. L'égalité donne $x^2-2x+1+y^2=x^2+y^2+2y+1$, donc $-2x=2y$, soit $x+y=0$ : C est vraie.

**Étape 3 — Réfuter D.** $\arg(z-1)\equiv0\pmod{\pi}$ définit la droite horizontale passant par $1$, d'équation $y=0$, et non la droite $x=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Im}(z)=3\iff y=3$ », la proposition B : « $\operatorname{Re}(z)=-2\iff x=-2$ » et la proposition C : « $\lvert z-1\rvert=\lvert z+i\rvert\iff x+y=0$ ».`,
    r`**Étape 1 — Développer la partie réelle.** On a $e^{-i\pi/4}=\frac{\sqrt2}{2}(1-i)$. Pour $z-1=(x-1)+iy$, le produit $e^{-i\pi/4}(z-1)$ a pour partie réelle $\frac{\sqrt2}{2}\bigl((x-1)+y\bigr)$.

**Étape 2 — Écrire l'équation.** La condition $\operatorname{Re}(e^{-i\pi/4}(z-1))=0$ équivaut donc à $(x-1)+y=0$, c'est-à-dire $y=1-x$.

**Étape 3 — Calculer l'ordonnée.** Pour $x=3$, on obtient $y=1-3=-2$. On vérifie que $z-1=2-2i=2\sqrt2\,e^{-i\pi/4}$, donc $e^{-i\pi/4}(z-1)=2\sqrt2\,e^{-i\pi/2}$ est bien imaginaire pur.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.** On a $x^2+2x=(x+1)^2-1$ et $y^2-4y=(y-2)^2-4$.

**Étape 2 — Faire apparaître la forme canonique.** L'équation devient $(x+1)^2-1+(y-2)^2-4-4=0$, soit $(x+1)^2+(y-2)^2=9$.

**Étape 3 — Lire le rayon et calculer le diamètre.** C'est le cercle de centre $(-1\,;\,2)$ et de rayon $r=\sqrt9=3$. Son diamètre vaut $2r=6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Écrire le module au carré.** Pour $z=x+iy$, on a $z-(1-2i)=(x-1)+i(y+2)$, donc $\lvert z-(1-2i)\rvert^2=(x-1)^2+(y+2)^2$.

**Étape 2 — Développer.** L'équation $\lvert z-(1-2i)\rvert=3$ donne $(x-1)^2+(y+2)^2=9$, soit $x^2-2x+1+y^2+4y+4=9$.

**Étape 3 — Simplifier et choisir.** On obtient $x^2+y^2-2x+4y-4=0$, ce qui correspond à la proposition A. B change les signes de $x$ et $y$, C ne retranche pas $9$ et D donne le mauvais signe pour $y$.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+y^2-2x+4y-4=0$ ».`,
    r`**Étape 1 — Développer le produit.** Pour $z=x+iy$, on a $(1+i)z=(1+i)(x+iy)=(x-y)+i(x+y)$. Sa partie réelle est donc $x-y$.

**Étape 2 — Trouver l'équation de la droite.** La condition devient $x-y=2$, soit $y=x-2$. C'est une droite de vecteur directeur $(1\,;\,1)$.

**Étape 3 — Lire sa direction.** Le vecteur $(1\,;\,1)$ a pour argument $\frac{\pi}{4}$, et non $-\frac{\pi}{4}$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la droite a pour direction $\frac{\pi}{4}$.`,
    r`**Étape 1 — Valider A et B.** Pour $z=x+iy$, on a $\operatorname{Re}(z)=x$ et $\operatorname{Im}(z)=y$. Donc $\operatorname{Re}(z)=2$ équivaut à la droite verticale $x=2$, et $\operatorname{Im}(z)=-1$ à la droite horizontale $y=-1$ : A et B sont vraies.

**Étape 2 — Valider C.** L'équation $\lvert z-(1+i)\rvert=2$ est de la forme $\lvert z-a\rvert=r$ avec $a=1+i$ et $r=2$ : c'est le cercle de centre $1+i$ et de rayon $2$. C est vraie.

**Étape 3 — Réfuter D.** L'égalité $\lvert z-1\rvert=\lvert z-i\rvert$ signifie $MA=MB$ : elle définit la médiatrice de $[AB]$, et non le cercle de diamètre $[AB]$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Re}(z)=2$ est la droite verticale d'équation $x=2$. », la proposition B : « $\operatorname{Im}(z)=-1$ est la droite horizontale d'équation $y=-1$. » et la proposition C : « $\lvert z-1-i\rvert=2$ est le cercle de centre $1+i$ et de rayon $2$. ».`,
    r`**Étape 1 — Développer la partie réelle.** On a $e^{-i\pi/3}=\frac12-i\frac{\sqrt3}{2}$. Pour $z-1=(x-1)+iy$, la partie réelle de $e^{-i\pi/3}(z-1)$ vaut $\frac12(x-1)+\frac{\sqrt3}{2}y$.

**Étape 2 — Écrire l'équation.** La condition donne $\frac12(x-1)+\frac{\sqrt3}{2}y=2$, soit $x-1+\sqrt3\,y=4$.

**Étape 3 — Calculer l'abscisse.** Pour $y=\sqrt3$, on obtient $x-1+3=4$, donc $x=2$. On vérifie que $z-1=1+i\sqrt3=2e^{i\pi/3}$, donc $e^{-i\pi/3}(z-1)=2$ a bien pour partie réelle $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "exp-complexes-geometrie-p8-s4": [
    r`**Étape 1 — Identifier le diamètre.** Le cercle a pour diamètre $[AB]$ avec $A(0)$ et $B(6)$, donc son centre $I$ est le milieu de $[AB]$.

**Étape 2 — Calculer le rayon.** Le rayon vaut la moitié de la longueur $AB$ : $r=\frac{\lvert b-a\rvert}{2}=\frac{\lvert6-0\rvert}{2}=\frac62=3$.

**Étape 3 — Vérifier.** Le centre a pour affixe $\frac{0+6}{2}=3$ et le cercle a pour équation $\lvert z-3\rvert=3$. On a bien $AB=6=2r$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Construire le cercle complet.** Pour $A(0)$ et $B(2)$, le centre est le milieu d'affixe $\frac{0+2}{2}=1$ et le rayon vaut $\frac{\lvert2-0\rvert}{2}=1$. Le cercle complet a donc pour équation $\lvert z-1\rvert=1$.

**Étape 2 — Appliquer la condition d'angle.** L'angle $\left(\overrightarrow{MA};\overrightarrow{MB}\right)$ n'est défini que si $M\ne A$ et $M\ne B$. Il faut donc retirer les affixes $0$ et $2$.

**Étape 3 — Choisir la proposition.** L'ensemble est $\lvert z-1\rvert=1$ avec $z\ne0$ et $z\ne2$, ce qui correspond à la proposition D. A oublie les exclusions, B et C n'en oublient qu'une.

> **Conclusion.** La bonne réponse est la proposition D : « $\lvert z-1\rvert=1$ avec $z\ne0$ et $z\ne2$ ».`,
    r`**Étape 1 — Relier le quotient à l'angle.** Pour $z\ne a$ et $z\ne b$, on a $\arg\left(\frac{z-b}{z-a}\right)\equiv\left(\overrightarrow{MA};\overrightarrow{MB}\right)\pmod{2\pi}$.

**Étape 2 — Traduire la condition.** La congruence $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ signifie que le quotient $\frac{z-b}{z-a}$ a pour argument $\frac{\pi}{2}$ modulo $\pi$, c'est-à-dire qu'il est imaginaire pur non nul.

**Étape 3 — Conclure.** L'équivalence annoncée est exacte, avec les conditions $z\ne a$ et $z\ne b$ qui assurent la définition du quotient.

> **Conclusion.** La réponse est « vrai » : $\frac{z-b}{z-a}\in i\mathbb{R}^*$ caractérise l'angle droit en $M$.`,
    r`**Étape 1 — Valider A et B.** Le quotient $\frac{z-b}{z-a}$ a pour argument $\left(\overrightarrow{MA};\overrightarrow{MB}\right)$ : l'angle est droit modulo $\pi$ si et seulement si ce quotient est imaginaire pur non nul. A est vraie. Un quotient non nul est imaginaire pur si et seulement si sa partie réelle est nulle : B est vraie.

**Étape 2 — Valider C.** L'équation $\operatorname{Re}\left(\frac{z-b}{z-a}\right)=0$ équivaut, en développant, à $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$ : c'est le cercle de diamètre $[AB]$. Les exclusions $z\ne a$ et $z\ne b$ donnent C, qui est vraie.

**Étape 3 — Réfuter D.** Sans les exclusions, l'équation D contient les points $A$ et $B$, où le quotient et l'angle ne sont pas définis. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{z-b}{z-a}\in i\mathbb{R}^*$ avec $z\ne a$ et $z\ne b$ », la proposition B : « $\operatorname{Re}\left(\frac{z-b}{z-a}\right)=0$ avec $z\ne a$ et $z\ne b$ » et la proposition C : « $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$ avec $z\ne a$ et $z\ne b$ ».`,
    r`**Étape 1 — Calculer le centre.** Le centre du cercle de diamètre $[AB]$ est le milieu de $[AB]$. Son affixe est $\frac{a+b}{2}=\frac{0+(4+2i)}{2}=\frac{4+2i}{2}=2+i$.

**Étape 2 — Lire l'ordonnée.** Le centre a pour coordonnées $(2\,;\,1)$, donc son ordonnée est $1$.

**Étape 3 — Vérifier.** Le rayon vaut $\frac{\lvert4+2i\rvert}{2}=\frac{\sqrt{20}}{2}=\sqrt5$. Le cercle a pour équation $\lvert z-(2+i)\rvert=\sqrt5$, de centre $2+i$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le centre.** Pour $A(1)$ et $B(5)$, le centre $I$ a pour affixe $\frac{1+5}{2}=3$.

**Étape 2 — Calculer le rayon.** Le rayon est $r=IM=\frac{AB}{2}=\frac{\lvert5-1\rvert}{2}=\frac42=2$.

**Étape 3 — Élever au carré.** Pour tout point $M$ de ce cercle, $IM=r=2$, donc $IM^2=2^2=4$. Le cercle a pour équation $\lvert z-3\rvert=2$. On vérifie avec le point d'affixe $3+2i$ : $IM^2=\lvert(3+2i)-3\rvert^2=\lvert2i\rvert^2=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer le centre et le rayon.** Pour $A(1+i)$ et $B(3+i)$, on a $b-a=2$. Le centre a pour affixe $\frac{1+i+3+i}{2}=2+i$ et le rayon vaut $\frac{\lvert2\rvert}{2}=1$.

**Étape 2 — Écrire l'équation du cercle.** Le cercle complet a pour équation $\lvert z-(2+i)\rvert=1$.

**Étape 3 — Exclure les extrémités et choisir.** L'angle en $M$ impose $M\ne A$ et $M\ne B$, donc $z\ne1+i$ et $z\ne3+i$. C'est la proposition A. B double le rayon, C prend un mauvais centre et D oublie les exclusions.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert z-(2+i)\rvert=1$ avec $z\ne1+i$ et $z\ne3+i$ ».`,
    r`**Étape 1 — Calculer la distance $AB$.** On a $b-a=6+8i$, donc $AB=\lvert6+8i\rvert=\sqrt{6^2+8^2}=\sqrt{100}=10$.

**Étape 2 — Relier le rayon au diamètre.** Le cercle a pour diamètre $[AB]$, donc son rayon est la moitié de $AB$ : $r=\frac{AB}{2}$.

**Étape 3 — Calculer.** On obtient $r=\frac{10}{2}=5$. Le centre est le milieu d'affixe $3+4i$, et le cercle a pour équation $\lvert z-(3+4i)\rvert=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Examiner l'angle en $A$.** Si $M=A$, alors le vecteur $\overrightarrow{MA}$ est le vecteur nul. L'angle $\left(\overrightarrow{MA};\overrightarrow{MB}\right)$ n'est donc pas défini.

**Étape 2 — Retrouver la condition par le quotient.** La condition $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ s'écrit $\frac{z-b}{z-a}\in i\mathbb{R}^*$, ce qui exige $z\ne a$.

**Étape 3 — Conclure.** Le point $A(a)$ est exclu de l'ensemble, de même que $B(b)$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : le point $A$ est exclu car l'angle en $A$ n'est pas défini.`,
    r`**Étape 1 — Valider A et B.** Pour $A(0)$ et $B(2)$, le centre est $1$ et le rayon est $1$ : le cercle complet a pour équation $\lvert z-1\rvert=1$, A est vraie. La condition d'angle exclut $A$ et $B$, d'affixes $0$ et $2$ : B est vraie.

**Étape 2 — Valider C.** Pour $z=1+i$, on a $\lvert z-1\rvert=\lvert i\rvert=1$ et $1+i\ne0$, $1+i\ne2$. Le point appartient donc à l'ensemble : C est vraie.

**Étape 3 — Réfuter D.** Le point d'affixe $2$ est le point $B$, qui est exclu puisque l'angle en $B$ n'est pas défini. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le cercle complet a pour équation $\lvert z-1\rvert=1$. », la proposition B : « L'ensemble est $\lvert z-1\rvert=1$ privé de $0$ et de $2$. » et la proposition C : « Le point d'affixe $1+i$ appartient à l'ensemble. ».`,
    r`**Étape 1 — Calculer le centre.** Pour $A(1+i)$ et $B(5+3i)$, le centre $I$ a pour affixe $\frac{(1+i)+(5+3i)}{2}=\frac{6+4i}{2}=3+2i$.

**Étape 2 — Calculer le rayon au carré.** Le rayon est $IM=\frac{\lvert b-a\rvert}{2}=\frac{\lvert4+2i\rvert}{2}=\frac{\sqrt{16+4}}{2}=\frac{2\sqrt5}{2}=\sqrt5$. Donc $IM^2=(\sqrt5)^2=5$.

**Étape 3 — Vérifier.** Le cercle a pour équation $\lvert z-(3+2i)\rvert=\sqrt5$, de centre $3+2i$ et de rayon $\sqrt5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître un quotient d'angle droit.** Le quotient $\frac{z-4}{z}=\frac{z-b}{z-a}$ correspond à $A(0)$ et $B(4)$. La condition $\operatorname{Re}\left(\frac{z-4}{z}\right)=0$ avec $z\ne0$ et $z\ne4$ caractérise l'angle droit en $M$.

**Étape 2 — Identifier le cercle.** L'ensemble est donc le cercle de diamètre $[AB]$ privé de $A$ et $B$. Son centre est le milieu d'affixe $2$ et son rayon vaut $\frac{\lvert4-0\rvert}{2}=2$, d'où $\lvert z-2\rvert=2$.

**Étape 3 — Choisir la proposition.** Avec les exclusions $z\ne0$ et $z\ne4$, on obtient la proposition B. C oublie d'exclure $0$, A se trompe de centre et D de rayon.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert z-2\rvert=2$ avec $z\ne0$ et $z\ne4$ ».`,
    r`**Étape 1 — Calculer le centre.** Pour $A(0)$ et $B(4+4i)$, le centre $I$ a pour affixe $\frac{0+(4+4i)}{2}=2+2i$.

**Étape 2 — Calculer le rayon au carré.** Le rayon vaut $IM=\frac{\lvert b-a\rvert}{2}=\frac{\lvert4+4i\rvert}{2}=\frac{\sqrt{16+16}}{2}=\frac{4\sqrt2}{2}=2\sqrt2$. Ainsi $IM^2=(2\sqrt2)^2=8$.

**Étape 3 — Vérifier.** Le cercle a pour équation $\lvert z-(2+2i)\rvert=2\sqrt2$, de centre $2+2i$ et de rayon $2\sqrt2$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Traduire la partie réelle nulle.** Pour $z\ne a$ et $z\ne b$, le quotient $\frac{z-b}{z-a}$ est non nul. Dire que sa partie réelle est nulle signifie qu'il est imaginaire pur non nul.

**Étape 2 — Reconnaître la condition d'angle.** Un quotient imaginaire pur non nul a pour argument $\frac{\pi}{2}$ modulo $\pi$, donc $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$.

**Étape 3 — Utiliser l'équivalence du cours.** Cette condition équivaut à $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$, le cercle de diamètre $[AB]$. Les exclusions $z\ne a$ et $z\ne b$ sont conservées des deux côtés : l'équivalence est vraie.

> **Conclusion.** La réponse est « vrai » : les deux conditions décrivent le cercle de diamètre $[AB]$ privé de $A$ et $B$.`,
    r`**Étape 1 — Valider A et B.** Pour $A(0)$ et $B(4)$, le centre est le milieu d'affixe $\frac{0+4}{2}=2$ : A est vraie. Le rayon vaut $\frac{\lvert4-0\rvert}{2}=2$ : B est vraie.

**Étape 2 — Valider C.** Pour $z=2+2i$, on a $\lvert z-2\rvert=\lvert2i\rvert=2$. Le point est sur le cercle complet et n'est ni $A$ ni $B$ : il appartient donc au cercle de diamètre $[AB]$. C est vraie.

**Étape 3 — Réfuter D.** Le point d'affixe $0$ est le point $A$ lui-même. L'angle en $A$ n'est pas défini, donc $A$ est exclu de l'ensemble. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le centre du cercle de diamètre $[AB]$ a pour affixe $2$. », la proposition B : « Son rayon vaut $2$. » et la proposition C : « Le point d'affixe $2+2i$ appartient au cercle de diamètre $[AB]$. ».`,
    r`**Étape 1 — Identifier l'ensemble.** La condition $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ définit le cercle de diamètre $[AB]$, privé de $A$ et $B$. Son centre est le milieu d'affixe $\frac{1+5}{2}=3$ et son rayon vaut $\frac{5-1}{2}=2$.

**Étape 2 — Exprimer l'aire.** Le triangle $AMB$ est rectangle en $M$, d'hypoténuse $AB=4$. Son aire vaut $\frac12\times AB\times h$, où $h$ est la distance de $M$ à la droite $(AB)$.

**Étape 3 — Majorer et atteindre le maximum.** Le point $M$ décrit un cercle de rayon $2$ centré sur $(AB)$, donc $h\le2$, avec égalité pour $M$ d'affixe $3+2i$ ou $3-2i$, qui ne sont ni $A$ ni $B$. L'aire maximale est $\frac12\times4\times2=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser l'équivalence du cours.** L'ensemble des points $M(z)$ tels que $\left(\overrightarrow{MA};\overrightarrow{MB}\right)\equiv\frac{\pi}{2}\pmod{\pi}$ est le cercle de diamètre $[AB]$ privé de $A$ et $B$.

**Étape 2 — Identifier centre et rayon.** Le centre a pour affixe $\frac{a+b}{2}$ et le rayon vaut $\frac{\lvert a-b\rvert}{2}$, d'où l'équation $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$ avec $z\ne a$ et $z\ne b$.

**Étape 3 — Choisir la proposition.** C'est la proposition C. A oublie les exclusions, B double le rayon et D le divise par $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$ avec $z\ne a$ et $z\ne b$ ».`,
    r`**Étape 1 — Calculer le centre.** Pour $A(2-i)$ et $B(4+3i)$, le milieu $I$ a pour affixe $\frac{(2-i)+(4+3i)}{2}=\frac{6+2i}{2}=3+i$.

**Étape 2 — Calculer le rayon.** On a $b-a=(4+3i)-(2-i)=2+4i$, donc $AB=\lvert2+4i\rvert=\sqrt{4+16}=\sqrt{20}=2\sqrt5$. Le rayon vaut $r=\frac{AB}{2}=\sqrt5$.

**Étape 3 — Écrire et choisir.** L'ensemble est $\lvert z-(3+i)\rvert=\sqrt5$ avec $z\ne2-i$ et $z\ne4+3i$, soit la proposition D. A double le rayon, B oublie les exclusions et C prend un mauvais centre.

> **Conclusion.** La bonne réponse est la proposition D : « $\lvert z-(3+i)\rvert=\sqrt5$ avec $z\ne2-i$ et $z\ne4+3i$ ».`,
    r`**Étape 1 — Reconnaître le cercle complet.** Pour $A(a)$ et $B(b)$ distincts, le cercle de diamètre $[AB]$ a pour centre le milieu d'affixe $\frac{a+b}{2}$ et pour rayon $\frac{\lvert a-b\rvert}{2}>0$. Les points $A$ et $B$ vérifient $\left\lvert a-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$, donc appartiennent au cercle complet.

**Étape 2 — Appliquer la condition d'angle.** L'angle $\left(\overrightarrow{MA};\overrightarrow{MB}\right)$ n'est défini que si $M\ne A$ et $M\ne B$.

**Étape 3 — Conclure.** L'ensemble annoncé est le cercle privé de $A$ et $B$, et non le cercle complet. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : il faut retirer les points $A$ et $B$ du cercle complet.`,
    r`**Étape 1 — Valider A.** L'angle en $M$ exige $M\ne A$ et $M\ne B$ : l'ensemble est privé de $A$ et de $B$. A est vraie.

**Étape 2 — Valider B et C.** Pour $M$ dans l'ensemble, $\frac{z-b}{z-a}\in i\mathbb{R}^*$ : B est vraie. L'équation $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$ est celle du cercle complet : C est vraie.

**Étape 3 — Réfuter D.** Au milieu de $[AB]$, $\overrightarrow{MA}$ et $\overrightarrow{MB}$ sont opposés : l'angle vaut $\pi$, et non $\frac{\pi}{2}$ modulo $\pi$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble est privé de $A$ et de $B$. », la proposition B : « Le quotient $\frac{z-b}{z-a}$ est un imaginaire pur non nul pour tout point de l'ensemble. » et la proposition C : « Le cercle complet a pour équation $\left\lvert z-\frac{a+b}{2}\right\rvert=\frac{\lvert a-b\rvert}{2}$. ».`,
  ],
  "exp-complexes-geometrie-p9-s0": [
    r`**Étape 1 — Rappeler la définition de l'argument.**
Un argument de $z$ est un réel $\theta$ tel que $z=\lvert z\rvert(\cos\theta+i\sin\theta)$ avec $\lvert z\rvert>0$. Cette écriture suppose donc $z\neq0$.

**Étape 2 — Appliquer au nombre $0$.**
Pour $z=0$, le module vaut $0$ et aucune écriture $0(\cos\theta+i\sin\theta)$ ne peut représenter un nombre non nul. Le nombre $0$ n'a donc pas d'argument.

**Étape 3 — Éliminer les autres propositions.**
Affirmer que $0$ a pour argument $0$ ou $\frac{\pi}{2}$ revient à lui attribuer une direction, ce qui est faux. Un argument est un nombre réel, jamais « infini ». La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ n'a pas d'argument ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
Par définition, $e^{i\theta}=\cos\theta+i\sin\theta$. Pour $\theta=\frac{7\pi}{3}$, on a $\frac{7\pi}{3}=2\pi+\frac{\pi}{3}$, donc
$$e^{i\frac{7\pi}{3}}=e^{i\frac{\pi}{3}}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}.$$

**Étape 2 — Calculer le module.**
Ainsi
$$\left\lvert e^{i\frac{7\pi}{3}}\right\rvert=\sqrt{\cos^2\frac{\pi}{3}+\sin^2\frac{\pi}{3}}=\sqrt{\frac14+\frac34}=1.$$

**Étape 3 — Conclure.**
Toute exponentielle imaginaire $e^{i\theta}$ a pour module $1$. Le module cherché est donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la forme algébrique.**
Pour tout réel $\theta$, on a $e^{i\theta}=\cos\theta+i\sin\theta$. Son module vaut
$$\lvert e^{i\theta}\rvert=\sqrt{\cos^2\theta+\sin^2\theta}=1.$$

**Étape 2 — Réfuter l'affirmation.**
Le module de $e^{i\theta}$ est constamment égal à $1$ : il ne peut jamais être strictement supérieur à $1$. L'exponentielle complexe ne suit pas les règles de croissance de l'exponentielle réelle.

**Étape 3 — Conclure.**
L'affirmation est donc contraire au cours. La réponse est « faux ».

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Appliquer la règle des puissances.**
Pour tout réel $\theta$ et tout entier $n$, on a $(e^{i\theta})^n=e^{in\theta}$. Ici $\theta=\frac{\pi}{4}$ et $n=8$, donc
$$\left(e^{i\frac{\pi}{4}}\right)^8=e^{i\frac{8\pi}{4}}=e^{i2\pi}.$$

**Étape 2 — Calculer.**
Or $e^{i2\pi}=\cos(2\pi)+i\sin(2\pi)=1+0i=1$.

**Étape 3 — Vérifier la démarche.**
On a bien multiplié l'argument par $8$, et non élevé $\frac{\pi}{4}$ à la puissance $8$. Le résultat est un réel égal à $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propriétés de module et d'inverse.**
Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$ a pour module $1$ : la proposition A est vraie. De plus, $e^{i\theta}e^{-i\theta}=e^{i(\theta-\theta)}=e^{0}=1$, donc l'inverse de $e^{i\theta}$ est $e^{-i\theta}$ : la proposition B est vraie.

**Étape 2 — Vérifier la règle de produit.**
La proposition C est la formule $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$, conséquence de l'addition des arguments : elle est vraie.

**Étape 3 — Réfuter la proposition D.**
$e^{i\theta}$ n'est pas toujours réel positif : pour $\theta=\frac{\pi}{2}$, on obtient $e^{i\frac{\pi}{2}}=i$, qui n'est pas réel. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert e^{i\theta}\rvert=1$ », la proposition B : « l'inverse de $e^{i\theta}$ est $e^{-i\theta}$ » et la proposition C : « $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$ ».`,
    r`**Étape 1 — Calculer cosinus et sinus.**
Pour $z=-1-i\sqrt3$, on a $\lvert z\rvert=\sqrt{(-1)^2+(-\sqrt3)^2}=\sqrt{1+3}=2$. Donc
$$\cos\theta=\frac{-1}{2}=-\frac12,\qquad \sin\theta=\frac{-\sqrt3}{2}=-\frac{\sqrt3}{2}.$$

**Étape 2 — Choisir le quadrant.**
Les deux signes sont négatifs : le point image est dans le troisième quadrant. L'angle de référence est $\frac{\pi}{3}$, donc la mesure principale est
$$\theta\equiv\pi+\frac{\pi}{3}\equiv-\frac{2\pi}{3}\pmod{2\pi}.$$

**Étape 3 — Éliminer les autres propositions.**
$\frac{2\pi}{3}$ a un sinus positif ; $\frac{\pi}{3}$ a cosinus et sinus positifs ; $-\frac{\pi}{3}$ a un cosinus positif. La proposition C est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{2\pi}{3}$ ».`,
    r`**Étape 1 — Reconnaître la formule d'Euler.**
Pour tout réel $\theta$, on a $\sin\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$. Ici $\theta=\frac{\pi}{6}$, donc l'expression vaut $\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
Or $\sin\frac{\pi}{6}=\frac12$. On peut aussi développer directement :
$$e^{i\frac{\pi}{6}}-e^{-i\frac{\pi}{6}}=2i\sin\frac{\pi}{6}=i,$$
puis diviser par $2i$.

**Étape 3 — Conclure.**
Le résultat est $\frac12$, soit $0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Appliquer la règle correcte.**
Pour tout réel $\theta$ et tout entier naturel $n$, on a $(e^{i\theta})^n=e^{in\theta}$ : la puissance multiplie l'argument par $n$. L'écriture $e^{i\theta^n}$ signifierait que l'on élève $\theta$ à la puissance $n$ avant de multiplier par $i$.

**Étape 2 — Donner un contre-exemple.**
Prenons $\theta=\frac{\pi}{2}$ et $n=2$. D'une part, $(e^{i\frac{\pi}{2}})^2=i^2=-1$. D'autre part, $e^{i(\frac{\pi}{2})^2}=e^{i\frac{\pi^2}{4}}$, qui n'est pas égal à $-1$.

**Étape 3 — Conclure.**
L'égalité proposée est donc fausse en général. La réponse est « faux ».

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Reconnaître $e^{i\theta}$.**
Pour tout réel $\theta$, $\cos\theta+i\sin\theta=e^{i\theta}$. Avec $\theta=\frac{\pi}{6}$, le nombre à élever à la puissance $6$ est $e^{i\frac{\pi}{6}}$.

**Étape 2 — Appliquer Moivre.**
On obtient
$$\left(e^{i\frac{\pi}{6}}\right)^6=e^{i\frac{6\pi}{6}}=e^{i\pi}.$$

**Étape 3 — Calculer.**
Or $e^{i\pi}=\cos\pi+i\sin\pi=-1+0i=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $e^{i\frac{\pi}{2}}$ et $e^{-i\frac{\pi}{2}}$.**
On a $e^{i\frac{\pi}{2}}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$ : la proposition A est vraie. De même, $e^{-i\frac{\pi}{2}}=\cos\frac{\pi}{2}-i\sin\frac{\pi}{2}=-i$ : la proposition B est vraie.

**Étape 2 — Additionner.**
On obtient $e^{i\frac{\pi}{2}}+e^{-i\frac{\pi}{2}}=i+(-i)=0$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le nombre $e^{i\frac{\pi}{2}}=i$ est imaginaire pur, donc pas réel. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{i\frac{\pi}{2}}=i$ », la proposition B : « $e^{-i\frac{\pi}{2}}=-i$ » et la proposition C : « $e^{i\frac{\pi}{2}}+e^{-i\frac{\pi}{2}}=0$ ».`,
    r`**Étape 1 — Factoriser $z^3-1$.**
L'équation $z^3=1$ équivaut à $z^3-1=0$. Or
$$z^3-1=(z-1)(z^2+z+1).$$
Ainsi $z=1$ est solution, et les autres solutions vérifient $z^2+z+1=0$.

**Étape 2 — Résoudre $z^2+z+1=0$.**
Le discriminant vaut $\Delta=1-4=-3<0$, donc
$$z=\frac{-1\pm i\sqrt3}{2}=e^{\pm i\frac{2\pi}{3}}.$$
Les solutions sont donc $1$, $e^{i\frac{2\pi}{3}}$ et $e^{i\frac{4\pi}{3}}$.

**Étape 3 — Éliminer les autres propositions.**
Les propositions B, C et D contiennent $e^{i\frac{5\pi}{3}}$ ou $e^{i\frac{\pi}{3}}$, qui ne sont pas racines cubiques de l'unité : par exemple $\left(e^{i\frac{\pi}{3}}\right)^3=e^{i\pi}=-1\neq1$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\left\{1\,;\,e^{i\frac{2\pi}{3}}\,;\,e^{i\frac{4\pi}{3}}\right\}$ ».`,
    r`**Étape 1 — Écrire $z$ en forme polaire.**
Posons $z=re^{i\theta}$ avec $r>0$. Alors $z^4=r^4e^{i4\theta}$. L'équation $z^4=16$ donne $r^4=16$, donc $r=2$, et
$$4\theta\equiv0\pmod{2\pi}.$$

**Étape 2 — Trouver les arguments.**
Ainsi $\theta\equiv\frac{k\pi}{2}\pmod{2\pi}$ avec $k\in\mathbb{Z}$. Pour $k=0,1,2,3$, on obtient $0,\frac{\pi}{2},\pi,\frac{3\pi}{2}$, soit quatre directions distinctes modulo $2\pi$.

**Étape 3 — Lister les solutions.**
Les solutions sont $2$, $2i$, $-2$ et $-2i$. Il y a donc exactement quatre solutions distinctes.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Écrire $z_0$ en forme exponentielle.**
Comme $z_0\neq0$, il s'écrit $z_0=r_0e^{i\theta_0}$ avec $r_0>0$. Cherchons $z=re^{i\theta}$ tel que $z^n=z_0$ : on obtient $r^n=r_0$, donc $r=r_0^{1/n}$, et
$$n\theta\equiv\theta_0\pmod{2\pi}.$$

**Étape 2 — Décrire les solutions.**
Ainsi $\theta\equiv\frac{\theta_0}{n}+\frac{2k\pi}{n}\pmod{2\pi}$. Pour $k=0,1,\ldots,n-1$, on obtient $n$ arguments dont les différences sont des multiples de $\frac{2\pi}{n}$ ; ils sont distincts modulo $2\pi$.

**Étape 3 — Conclure.**
Les solutions $z_k=r_0^{1/n}e^{i\frac{\theta_0+2k\pi}{n}}$ sont exactement au nombre de $n$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Traduire l'angle par un quotient.**
Pour $A(a)$, $B(b)$ et $C(c)$ distincts, on a
$$\arg\left(\frac{c-a}{b-a}\right)\equiv(\overrightarrow{AB}\,;\overrightarrow{AC})\pmod{2\pi}.$$

**Étape 2 — Calculer le quotient.**
Ici $a=0$, $b=1$ et $c=e^{i\frac{\pi}{3}}$, donc
$$\frac{c-a}{b-a}=\frac{e^{i\frac{\pi}{3}}}{1}=e^{i\frac{\pi}{3}}.$$

**Étape 3 — Lire l'argument.**
L'argument de $e^{i\frac{\pi}{3}}$ est $\frac{\pi}{3}$ radians, soit $\frac{180}{3}=60$ degrés. L'angle orienté mesure donc $60$ degrés.

> **Conclusion.** La valeur cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Vérifier la rotation et l'homothétie.**
Une rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ vérifie $z'-\omega=e^{i\alpha}(z-\omega)$, soit $z'=e^{i\alpha}(z-\omega)+\omega$ : la proposition A est vraie. Une homothétie de centre $\Omega(\omega)$ et de rapport $k\in\mathbb{R}^*$ vérifie $z'-\omega=k(z-\omega)$, soit $z'=k(z-\omega)+\omega$ : la proposition B est vraie.

**Étape 2 — Vérifier la rotation de centre $O$.**
Pour $\omega=0$, la formule précédente devient $z'=e^{i\alpha}z$ : c'est la rotation de centre $O$ et d'angle $\alpha$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Une application $z'=az+b$ est une rotation seulement si $\lvert a\rvert=1$ et $a\neq1$. Avec $\lvert a\rvert=2$, le rapport de la similitude vaut $2$, donc ce n'est pas une rotation. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z'=e^{i\alpha}(z-\omega)+\omega$ est la rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ », la proposition B : « $z'=k(z-\omega)+\omega$ avec $k\in\mathbb{R}^*$ est l'homothétie de centre $\Omega(\omega)$ et de rapport $k$ » et la proposition C : « $z'=e^{i\alpha}z$ est la rotation de centre $O$ et d'angle $\alpha$ ».`,
    r`**Étape 1 — Écrire la formule générale.**
La rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ est l'application
$$z'-\omega=e^{i\alpha}(z-\omega).$$
Ici $\omega=1+i$ et $\alpha=\frac{\pi}{2}$, donc $e^{i\alpha}=e^{i\frac{\pi}{2}}=i$.

**Étape 2 — Remplacer.**
On obtient
$$z'-(1+i)=i\big(z-(1+i)\big).$$
C'est exactement la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est la rotation de centre $O$. La proposition C oublie d'ajouter $\omega$ après avoir factorisé. La proposition B développe en $z'=iz+1+i$, ce qui ne redonne pas $iz+2$ : elle ne convient pas. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $z'-(1+i)=i\big(z-(1+i)\big)$ ».`,
    r`**Étape 1 — Chercher le point fixe.**
Le centre $\omega$ d'une similitude directe $z'=az+b$ avec $a\neq1$ est l'unique point fixe : il vérifie $\omega=a\omega+b$, donc
$$\omega=\frac{b}{1-a}.$$

**Étape 2 — Calculer.**
Ici $a=1+i$ et $b=2$, donc
$$\omega=\frac{2}{1-(1+i)}=\frac{2}{-i}=2i.$$
On vérifie que l'image de $2i$ est $(1+i)(2i)+2=2i+2i^2+2=2i$.

**Étape 3 — Lire la partie imaginaire.**
Le centre est $\omega=0+2i$ : sa partie imaginaire vaut $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Analyser l'application.**
L'application $z'=a\overline{z}+b$ fait intervenir le conjugué de $z$. Or la conjugaison transforme un angle orienté en son opposé : elle renverse l'orientation du plan.

**Étape 2 — Identifier le type.**
Comme $a\neq0$, cette application conserve les rapports de distances (elle multiplie les distances par $\lvert a\rvert$) mais inverse les angles orientés. C'est donc une similitude indirecte, et non une similitude directe.

**Étape 3 — Conclure.**
Une similitude directe s'écrit $z'=az+b$ sans conjugué. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier les critères d'alignement et d'orthogonalité.**
Pour $A$, $B$, $C$ distincts, $\frac{c-a}{b-a}\in\mathbb{R}$ signifie que les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires : A, B, C sont alignés. La proposition A est vraie. De même, $\frac{c-a}{b-a}\in i\mathbb{R}^*$ signifie que ces vecteurs sont orthogonaux non nuls : $(AB)\perp(AC)$. La proposition B est vraie.

**Étape 2 — Vérifier le critère de cocyclicité.**
Le quotient $\frac{(c-a)(d-b)}{(c-b)(d-a)}$ est réel si et seulement si les angles $(\overrightarrow{CA}\,;\overrightarrow{CB})$ et $(\overrightarrow{DA}\,;\overrightarrow{DB})$ sont égaux ou supplémentaires, ce qui caractérise $A$, $B$, $C$, $D$ cocycliques ou alignés. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Un triangle équilatéral vérifie $\frac{c-a}{b-a}=e^{\pm i\frac{\pi}{3}}$, qui n'est pas imaginaire pur. Un quotient imaginaire pur correspond à un angle droit en $A$, pas à un triangle équilatéral. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A$, $B$, $C$ alignés équivaut à $\frac{c-a}{b-a}\in\mathbb{R}$ », la proposition B : « $(AB)\perp(AC)$ équivaut à $\frac{c-a}{b-a}\in i\mathbb{R}^*$ » et la proposition C : « $A$, $B$, $C$, $D$ cocycliques ou alignés équivaut à $\frac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}$ ».`,
    r`**Étape 1 — Poser $z=x+iy$.**
Puisque $z\neq0$, on peut multiplier par $\overline{z}$ au dénominateur :
$$\frac{z-2}{z}=\frac{(z-2)\overline{z}}{z\overline{z}}=\frac{\lvert z\rvert^2-2\overline{z}}{\lvert z\rvert^2}.$$

**Étape 2 — Écrire la condition.**
La partie réelle vaut $\frac{\lvert z\rvert^2-2x}{\lvert z\rvert^2}$. Elle est nulle si et seulement si
$$x^2+y^2-2x=0,$$
soit $(x-1)^2+y^2=1$. On reconnaît le cercle de centre $1$ et de rayon $1$, c'est-à-dire le cercle de diamètre joignant les points d'affixes $0$ et $2$.

**Étape 3 — Tenir compte des points exclus.**
Les conditions $z\neq0$ et $z\neq2$ retirent les deux extrémités du diamètre. Le rayon du cercle reste égal à $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "exp-complexes-geometrie-methodes-s0": [
    r`**Étape 1 — Traduire la longueur par un module.**
La longueur $AB$ est le module de l'affixe du vecteur $\overrightarrow{AB}$ : $AB=\lvert z_B-z_A\rvert$. Un module est toujours un nombre réel positif.

**Étape 2 — Calculer l'affixe du vecteur.**
$z_B-z_A=(4+6i)-(1+2i)=3+4i$.

**Étape 3 — Calculer le module.**
$AB=\lvert 3+4i\rvert=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 4 — Écarter les distracteurs.**
$7$ est la somme $3+4$ ; $\sqrt{7}$ vient de $\sqrt{3+4}$ ; $25$ est le module au carré. Seule la proposition C donne $5$.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Identifier le vecteur.**
Les points $A$ et $B$ sont distincts : le vecteur $\overrightarrow{AB}$ est bien défini et a pour affixe $z_B-z_A=(7-7i)-(1+i)=6-8i$.

**Étape 2 — Prendre le module.**
La longueur $AB$ est le module de cet affixe :
$$AB=\lvert 6-8i\rvert=\sqrt{6^2+(-8)^2}=\sqrt{36+64}=\sqrt{100}=10.$$

**Étape 3 — Vérifier.**
Le triplet $(6,8,10)$ est pythagoricien : $6^2+8^2=10^2$, donc la racine carrée est bien $10$.

> **Conclusion.** On obtient $AB=\boxed{10}$.`,
    r`**Étape 1 — Écrire la formule du milieu.**
Dans le plan complexe, le milieu $I$ du segment $[AB]$ a pour affixe la moyenne des affixes de $A$ et de $B$ : $z_I=\dfrac{z_A+z_B}{2}$.

**Étape 2 — Calculer.**
On remplace $z_A$ et $z_B$ par leurs valeurs, puis on additionne séparément parties réelles et imaginaires : $z_I=\dfrac{(1+3i)+(5-i)}{2}=\dfrac{6+2i}{2}=3+i$.

**Étape 3 — Vérifier.**
On a $z_I-z_A=(3+i)-(1+3i)=2-2i$ et $z_B-z_I=(5-i)-(3+i)=2-2i$. Les vecteurs $\overrightarrow{AI}$ et $\overrightarrow{IB}$ ont la même affixe $2-2i$ : $I$ est bien le milieu de $[AB]$.

> **Conclusion.** L'affixe du milieu $I$ est « 3+i ».`,
    r`**Étape 1 — Affixe du vecteur $\overrightarrow{AB}$.**
$z_B-z_A=(x+3i)-(1+i)=(x-1)+2i$.

**Étape 2 — Appliquer la définition du module.**
Pour $z=a+bi$ avec $a$ et $b$ réels, $\lvert z\rvert=\sqrt{a^2+b^2}$. Ici $a=x-1$ et $b=2$, donc
$$AB=\lvert (x-1)+2i\rvert=\sqrt{(x-1)^2+2^2}=\sqrt{(x-1)^2+4}.$$

**Étape 3 — Contrôler sur un exemple.**
Pour $x=4$, $AB=\sqrt{3^2+4}=\sqrt{13}$ ; or $z_B-z_A=3+2i$ a bien pour module $\sqrt{9+4}=\sqrt{13}$.

> **Conclusion.** On obtient $AB=\boxed{\sqrt{(x-1)^2+4}}$, soit [code]sqrt((x-1)^2+4)[/code].`,
    r`**Étape 1 — Former le quotient des différences.**
$z_B-z_A=(3+2i)-(1+i)=2+i$ et $z_C-z_A=(2+4i)-(1+i)=1+3i$.

**Étape 2 — Calculer le quotient.**
$$\frac{z_C-z_A}{z_B-z_A}=\frac{1+3i}{2+i}=\frac{(1+3i)(2-i)}{(2+i)(2-i)}=\frac{2-i+6i-3i^2}{5}=\frac{5+5i}{5}=1+i.$$

**Étape 3 — Lire l'argument.**
Le nombre $1+i$ a pour module $\sqrt{2}$ et pour argument $\frac{\pi}{4}$. Donc $\arg\left(\frac{z_C-z_A}{z_B-z_A}\right)\equiv\frac{\pi}{4}\pmod{2\pi}$, c'est-à-dire $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\frac{\pi}{4}\pmod{2\pi}$ : proposition A. Les propositions B, C et D correspondent à d'autres valeurs de l'argument.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
Les points $A$, $B$ et $C$ sont distincts, donc le quotient est bien défini. On a $z_B-z_A=(3+i)-(1+i)=2$ et $z_C-z_A=(1+7i)-(1+i)=6i$.

**Étape 2 — Calculer le quotient.**
$\dfrac{z_C-z_A}{z_B-z_A}=\dfrac{6i}{2}=3i$.

**Étape 3 — Prendre le module.**
$\left\lvert\dfrac{z_C-z_A}{z_B-z_A}\right\rvert=\lvert 3i\rvert=3$. On retrouve aussi le rapport des longueurs $\dfrac{AC}{AB}=\dfrac{6}{2}=3$.

> **Conclusion.** Le module du quotient vaut $\boxed{3}$.`,
    r`**Étape 1 — Revenir à la définition de l'argument.**
Dire que $\arg(z-a)\equiv\theta\pmod{2\pi}$ signifie que le vecteur $\overrightarrow{AM}$ est non nul et que sa direction fait un angle $\theta$ avec l'axe des abscisses. Les points obtenus forment la demi-droite ouverte d'origine $A$ de direction $\theta$ : la proposition B est vraie, la proposition A est fausse.

**Étape 2 — Préciser le rôle du point $A$.**
Pour $M=A$, on a $z-a=0$, et le nombre $0$ n'a pas d'argument : $A$ est donc exclu de $\mathcal{E}$, la proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
La proposition D est la traduction directe de la définition de $\mathcal{E}$ : si $M\in\mathcal{E}$, alors $z_M-a$ a pour argument $\theta$ modulo $2\pi$. Elle est vraie.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
$z_B-z_A=(3+3i)-(1+i)=2+2i$ et $z_C-z_A=(x+2i)-(1+i)=(x-1)+i$.

**Étape 2 — Utiliser la propriété du module d'un quotient.**
Pour deux complexes non nuls, $\left\lvert\dfrac{z_C-z_A}{z_B-z_A}\right\rvert=\dfrac{\lvert z_C-z_A\rvert}{\lvert z_B-z_A\rvert}$.
Or $\lvert z_B-z_A\rvert=\lvert 2+2i\rvert=\sqrt{8}=2\sqrt{2}$ et $\lvert z_C-z_A\rvert=\sqrt{(x-1)^2+1}$.

**Étape 3 — Simplifier l'expression.**
$$\left\lvert\frac{z_C-z_A}{z_B-z_A}\right\rvert=\frac{\sqrt{(x-1)^2+1}}{2\sqrt{2}}=\sqrt{\frac{(x-1)^2+1}{8}}.$$

> **Conclusion.** Le module cherché est $\boxed{\dfrac{\sqrt{(x-1)^2+1}}{2\sqrt{2}}}$, soit [code]sqrt(((x-1)^2+1)/8)[/code].`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
$z_B-z_A=(3+4i)-(1+i)=2+3i$ et $z_C-z_A=(5+7i)-(1+i)=4+6i$.

**Étape 2 — Former le quotient.**
$$\frac{z_C-z_A}{z_B-z_A}=\frac{4+6i}{2+3i}=\frac{2(2+3i)}{2+3i}=2.$$
Ce quotient est un réel strictement positif : $A$, $B$ et $C$ sont alignés, les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont le même sens et $AC=2\,AB$.

**Étape 3 — Identifier le milieu.**
Comme $\overrightarrow{AC}=2\,\overrightarrow{AB}$, on a $\overrightarrow{AB}=\overrightarrow{BC}$ : $B$ est le milieu de $[AC]$, proposition B. Les propositions A et D attribuent le milieu au mauvais point et C est fausse car les points sont alignés.

> **Conclusion.** La bonne réponse est la proposition B : « $B$ est le milieu de $[AC]$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
$z_B-z_A=(3+2i)-(1+i)=2+i$ et $z_C-z_A=3i-(1+i)=-1+2i$.

**Étape 2 — Calculer le quotient.**
$$\frac{z_C-z_A}{z_B-z_A}=\frac{-1+2i}{2+i}=\frac{(-1+2i)(2-i)}{5}=\frac{-2+i+4i-2i^2}{5}=\frac{5i}{5}=i.$$

**Étape 3 — Lire l'argument et convertir.**
Le quotient vaut $i$, dont un argument est $\frac{\pi}{2}$. Donc $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\frac{\pi}{2}\pmod{2\pi}$, ce qui correspond à $90$ degrés.

> **Conclusion.** Une mesure en degrés de cet angle est $\boxed{90}$.`,
    r`**Étape 1 — Calculer le quotient des différences.**
$z_B-z_A=(3+3i)-(2+i)=1+2i$ et $z_C-z_A=2i-(2+i)=-2+i$.

**Étape 2 — Reconnaître $i$ fois le premier vecteur.**
On remarque que $i(1+2i)=i+2i^2=-2+i=z_C-z_A$. Ainsi
$$\frac{z_C-z_A}{z_B-z_A}=i.$$

**Étape 3 — Interpréter module et argument.**
Le module de $i$ vaut $1$, donc $AC=AB$ : le triangle est isocèle en $A$. Un argument de $i$ est $\frac{\pi}{2}$, donc $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\frac{\pi}{2}\pmod{2\pi}$ : l'angle en $A$ est droit. Le triangle $ABC$ est donc rectangle isocèle en $A$.

> **Conclusion.** La nature du triangle $ABC$ est « rectangle isocèle en A ».`,
    r`**Étape 1 — Interpréter les propositions A et C.**
On a $\lvert q\rvert=\frac{AC}{AB}$ et $\arg(q)\equiv\left(\overrightarrow{AB},\overrightarrow{AC}\right)\pmod{2\pi}$. Si $\lvert q\rvert=1$ et $\arg(q)\equiv\frac{\pi}{2}$, alors $AC=AB$ et l'angle en $A$ est droit : A est vraie. Si $q$ est imaginaire pur non nul, son argument vaut $\pm\frac{\pi}{2}$, donc $(AB)\perp(AC)$ : C est vraie.

**Étape 2 — Interpréter B et réfuter D.**
Si $q$ est un réel strictement négatif, son argument vaut $\pi$ : $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont opposés, donc $A$ est entre $B$ et $C$, soit $A\in[BC]$ : B est vraie. Enfin $\lvert q\rvert=2$ donne seulement $AC=2\,AB$, sans direction : $B$ n'est pas forcément le milieu de $[AC]$, D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer le quotient.**
$z_B-z_A=1+i$ et $z_C-z_A=2i$, donc
$$q=\frac{z_C-z_A}{z_B-z_A}=\frac{2i}{1+i}=\frac{2i(1-i)}{2}=i(1-i)=1+i.$$

**Étape 2 — Lire module et argument.**
$\lvert q\rvert=\sqrt{2}$ et $\arg(q)\equiv\frac{\pi}{4}\pmod{2\pi}$ : l'angle en $A$ mesure $45$ degrés et $AC=\sqrt{2}\,AB$.

**Étape 3 — Calculer les longueurs des côtés.**
$AB=\lvert 1+i\rvert=\sqrt{2}$, $AC=\lvert 2i\rvert=2$ et $BC=\lvert z_C-z_B\rvert=\lvert -1+i\rvert=\sqrt{2}$. Ainsi $AB=BC$ et $AB^2+BC^2=2+2=4=AC^2$ : d'après la réciproque du théorème de Pythagore, le triangle est rectangle en $B$ et isocèle en $B$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Le triangle $ABC$ est isocèle rectangle en $B$. »`,
    r`**Étape 1 — Affixe du milieu $I$.**
$z_I=\dfrac{z_B+z_C}{2}=\dfrac{(3+2i)+(x+i)}{2}=\dfrac{x+3}{2}+\dfrac{3}{2}i$.

**Étape 2 — Affixe du vecteur $\overrightarrow{AI}$.**
$z_I-z_A=\left(\dfrac{x+3}{2}-1\right)+\left(\dfrac{3}{2}-1\right)i=\dfrac{x+1}{2}+\dfrac{1}{2}i$.

**Étape 3 — Calculer le module et simplifier.**
$$AI=\sqrt{\left(\frac{x+1}{2}\right)^2+\left(\frac{1}{2}\right)^2}=\sqrt{\frac{(x+1)^2+1}{4}}=\frac{\sqrt{(x+1)^2+1}}{2}.$$

**Étape 4 — Contrôler.**
Pour $x=1$, $C(1+i)=A$ et $AI=\frac{\sqrt{5}}{2}$ ; le milieu de $[BC]$ est $2+\frac{3}{2}i$ et $\lvert 1+\frac{1}{2}i\rvert=\frac{\sqrt{5}}{2}$. Cohérent.

> **Conclusion.** On obtient $AI=\boxed{\frac{\sqrt{(x+1)^2+1}}{2}}$, soit [code]sqrt((x+1)^2+1)/2[/code].`,
    r`**Étape 1 — Traduire l'alignement par un quotient réel.**
Les points $A$, $B$ et $C$ sont alignés si et seulement si le quotient $\frac{z_C-z_A}{z_B-z_A}$ est un nombre réel. On a $z_B-z_A=2+i$ et $z_C-z_A=(x-1)+4i$.

**Étape 2 — Calculer la partie imaginaire du quotient.**
En multipliant numérateur et dénominateur par $2-i$ :
$$\frac{(x-1)+4i}{2+i}=\frac{((x-1)+4i)(2-i)}{5}=\frac{2(x-1)+4+i(8-(x-1))}{5}.$$
La partie imaginaire est $\frac{9-x}{5}$.

**Étape 3 — Résoudre et vérifier.**
Le quotient est réel si et seulement si $9-x=0$, soit $x=9$. Alors $z_C-z_A=8+4i=4(2+i)$, quotient égal à $4$, réel : $A$, $B$ et $C$ sont bien alignés.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Calculer les vecteurs des côtés successifs.**
$z_B-z_A=(3+2i)-(1+i)=2+i$ et $z_C-z_B=(2+4i)-(3+2i)=-1+2i$.
$z_D-z_C=3i-(2+4i)=-2-i$ et $z_A-z_D=(1+i)-3i=1-2i$.

**Étape 2 — Comparer longueurs et directions.**
On a $z_C-z_B=i(2+i)=-1+2i$, $z_D-z_C=-(2+i)$ et $z_A-z_D=-i(2+i)=1-2i$.
Tous ces vecteurs ont pour module $\lvert 2+i\rvert=\sqrt{5}$ : les quatre côtés sont égaux. De plus $\arg(i)=\frac{\pi}{2}$, donc deux côtés consécutifs sont perpendiculaires : $ABCD$ est un carré, proposition D.

**Étape 3 — Écarter les distracteurs.**
Un carré est certes un losange et un rectangle, mais A et B le disent « non carré », ce qui est faux ; C est faux car les angles sont droits et les côtés égaux.

> **Conclusion.** La bonne réponse est la proposition D : « Le quadrilatère $ABCD$ est un carré. »`,
    r`**Étape 1 — Trouver le centre du cercle circonscrit.**
Cherchons $\Omega$ d'affixe $\omega$ équidistant de $A$, $B$ et $C$. Posons $\omega=1+2i$ et testons :
$\lvert z_A-\omega\rvert=\lvert 2i\rvert=2$, $\lvert z_B-\omega\rvert=\lvert 2\rvert=2$, $\lvert z_C-\omega\rvert=\lvert -2\rvert=2$.
Les trois points sont donc sur le cercle de centre $\Omega(1+2i)$ et de rayon $2$. Comme $A$, $B$, $C$ ne sont pas alignés, c'est le cercle circonscrit au triangle $ABC$.

**Étape 2 — Écrire la condition pour $D(x)$.**
$D(x)$ appartient à ce cercle si et seulement si $\lvert x-(1+2i)\rvert=2$, c'est-à-dire
$$\sqrt{(x-1)^2+(-2)^2}=2.$$

**Étape 3 — Résoudre.**
En élevant au carré : $(x-1)^2+4=4$, donc $(x-1)^2=0$ et $x=1$. Le cercle est tangent à l'axe réel en $D(1)$, il n'y a qu'une solution.

> **Conclusion.** Le réel cherché est $\boxed{1}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
$z_C-z_A=(4+3i)-(x+2i)=(4-x)+i$ et $z_B-z_A=(3+i)-(x+2i)=(3-x)-i$.

**Étape 2 — Utiliser le module au carré.**
Pour $z=u+iv$ avec $u$ et $v$ réels, $\lvert z\rvert^2=u^2+v^2$. Donc
$\lvert z_C-z_A\rvert^2=(4-x)^2+1=(x-4)^2+1$ et $\lvert z_B-z_A\rvert^2=(3-x)^2+1=(x-3)^2+1$.

**Étape 3 — Former le quotient des modules au carré.**
$$\left\lvert\frac{z_C-z_A}{z_B-z_A}\right\rvert^2=\frac{\lvert z_C-z_A\rvert^2}{\lvert z_B-z_A\rvert^2}=\frac{(x-4)^2+1}{(x-3)^2+1}.$$
Le dénominateur ne s'annule jamais car $(x-3)^2+1\ge1$.

> **Conclusion.** On obtient $\boxed{\frac{(x-4)^2+1}{(x-3)^2+1}}$, soit [code]((x-4)^2+1)/((x-3)^2+1)[/code].`,
    r`**Étape 1 — Identifier les affixes des vecteurs.**
Pour $M(z)$ distinct de $A$ et $B$, le quotient s'écrit $\frac{z-z_A}{z-z_B}$ et son argument vérifie $\arg\left(\frac{z-z_A}{z-z_B}\right)\equiv\left(\overrightarrow{BM},\overrightarrow{AM}\right)\pmod{2\pi}$.

**Étape 2 — Traduire « imaginaire pur non nul ».**
Un complexe est imaginaire pur non nul si et seulement si son argument vaut $\pm\frac{\pi}{2}$ modulo $2\pi$. Les droites $(MA)$ et $(MB)$ sont donc perpendiculaires en $M$.

**Étape 3 — Reconnaître le cercle.**
D'après la caractérisation du triangle rectangle inscrit dans un demi-cercle, $M$ appartient au cercle de diamètre $[AB]$. Les points $A$ et $B$ sont exclus : en $B$ le quotient n'est pas défini, en $A$ il vaut $0$, exclu. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « le cercle de diamètre $[AB]$, privé des points $A$ et $B$ ».`,
    r`**Étape 1 — Vérifier A.**
$\arg\left(\frac{z_C-z_A}{z_B-z_A}\right)\equiv\frac{\pi}{3}$ donne un angle de $60$ degrés en $A$ et $\lvert z_C-z_A\rvert=\lvert z_B-z_A\rvert$ donne $AB=AC$ : isocèle avec un angle de $60$ degrés, donc équilatéral. A est vraie.

**Étape 2 — Vérifier B et C.**
$\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\left(\overrightarrow{DB},\overrightarrow{DC}\right)\pmod{\pi}$ : $A$ et $D$ voient $[BC]$ sous le même angle, donc les points sont cocycliques ou alignés, B est vraie. Or $\arg\left(\frac{z_C-z_A}{z_B-z_A}\right)\equiv0\pmod{2\pi}$ donne le même sens à $\overrightarrow{AB}$ et $\overrightarrow{AC}$, pas $AB<AC$ : C est fausse.

**Étape 3 — Vérifier D.**
$\frac{z_C-z_A}{z_B-z_A}=2i$ donne $AC=2\,AB$ et $(AB)\perp(AC)$ : D est vraie.

> **Conclusion.** La proposition A, la proposition B, la proposition D sont vraies ; la proposition C est fausse.`,
  ],
  "exp-complexes-geometrie-methodes-s1": [
    r`**Étape 1 — Calculer les affixes des vecteurs.**
On a $z_B-z_A=(3+2i)-(1+i)=2+i$ et $z_C-z_A=(5+3i)-(1+i)=4+2i$.

**Étape 2 — Calculer le quotient $R$.**
Comme $z_C-z_A=2(2+i)$, on obtient
$$R=\frac{z_C-z_A}{z_B-z_A}=\frac{2(2+i)}{2+i}=2.$$
Ce nombre est réel : $\operatorname{Im}(R)=0$ et $R\in\mathbb{R}$.

**Étape 3 — Interpréter et écarter les distracteurs.**
Le critère du cours donne l'alignement de $A$, $B$, $C$ : la proposition B est vraie. A donne $2i$, imaginaire pur, ce qui donnerait un angle droit ; C donne l'inverse $\frac12$ ; D confond $R\in\mathbb{R}$ avec l'orthogonalité. De plus $z_C-z_A=2(z_B-z_A)$, donc $B$ est le milieu de $[AC]$.

> **Conclusion.** La bonne réponse est la proposition B : « $R = 2$, donc les points $A$, $B$, $C$ sont alignés ».`,
    r`**Étape 1 — Former les différences d'affixes.**
$z_B-z_A=(4+i)-2=2+i$ et $z_C-z_A=(1+2i)-2=-1+2i$.

**Étape 2 — Calculer $R$.**
On multiplie numérateur et dénominateur par le conjugué $2-i$ de $2+i$ :
$$R=\frac{(-1+2i)(2-i)}{(2+i)(2-i)}=\frac{-2+i+4i-2i^2}{5}=\frac{5i}{5}=i.$$
Ainsi $\operatorname{Re}(R)=0$ et $\operatorname{Im}(R)=1$.

**Étape 3 — Interpréter le résultat.**
$R=i$ est imaginaire pur non nul : les droites $(AB)$ et $(AC)$ sont perpendiculaires en $A$. La partie imaginaire demandée vaut $1$.

> **Conclusion.** On obtient $\operatorname{Im}(R)=\boxed{1}$.`,
    r`**Étape 1 — Calculer les vecteurs directeurs.**
$z_B-z_A=(3+2i)-(1+i)=2+i$ et $z_D-z_C=(4+4i)-2i=4+2i$.

**Étape 2 — Comparer les directions.**
On remarque que $z_D-z_C=2(2+i)=2(z_B-z_A)$. Le quotient
$$\frac{z_B-z_A}{z_D-z_C}=\frac{2+i}{2(2+i)}=\frac12$$
est réel non nul : les droites $(AB)$ et $(CD)$ sont parallèles. Ce quotient n'est pas imaginaire pur, donc elles ne sont pas perpendiculaires.

**Étape 3 — Vérifier qu'elles ne sont pas confondues.**
$C(2i)$ n'appartient pas à $(AB)$ : en effet $z_C-z_A=-1+i$ et $\frac{-1+i}{2+i}=\frac{-1+3i}{5}$ n'est pas réel. Les droites sont donc strictement parallèles.

> **Conclusion.** Les droites $(AB)$ et $(CD)$ sont « parallèles ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour trois points distincts, $A$, $B$, $C$ sont alignés si et seulement si $R=\frac{z_C-z_A}{z_B-z_A}\in\mathbb{R}$ : A est vraie. Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $R$ est imaginaire pur, soit $\operatorname{Re}(R)=0$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
Deux droites $(AB)$ et $(CD)$ sont parallèles si et seulement si $\frac{z_B-z_A}{z_D-z_C}\in\mathbb{R}$, et non imaginaire pur. C est donc fausse.

**Étape 3 — Vérifier la proposition D.**
Le critère de cocyclicité ou d'alignement de quatre points distincts est bien $\frac{(z_C-z_A)(z_B-z_D)}{(z_B-z_A)(z_C-z_D)}\in\mathbb{R}$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer les différences d'affixes.**
$z_B-z_A=(4+i)-(1+2i)=3-i$ et $z_C-z_A=(2+4i)-(1+2i)=1+2i$.

**Étape 2 — Diviser par le conjugué du dénominateur.**
Le conjugué de $3-i$ est $3+i$, de module carré $3^2+(-1)^2=10$. Ainsi
$$R=\frac{(1+2i)(3+i)}{(3-i)(3+i)}=\frac{3+i+6i+2i^2}{10}=\frac{1+7i}{10}.$$

**Étape 3 — Écarter les distracteurs.**
La proposition B change le signe de la partie imaginaire ; C échange parties réelle et imaginaire ; D correspond à l'erreur de conjugaison $\frac{(1+2i)(3-i)}{10}=\frac{5+5i}{10}=\frac{1+i}{2}$. Comme $R$ n'est ni réel ni imaginaire pur, les points $A$, $B$, $C$ ne sont pas alignés et le triangle $ABC$ n'est pas rectangle en $A$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1+7i}{10}$ ».`,
    r`**Étape 1 — Écrire les différences d'affixes.**
$z_B-z_A=(2+3i)-(1+i)=1+2i$ et $z_C-z_A=(3+im)-(1+i)=2+i(m-1)$.

**Étape 2 — Calculer $R$ et séparer ses parties.**
On multiplie par le conjugué $1-2i$ :
$$R=\frac{(2+i(m-1))(1-2i)}{(1+2i)(1-2i)}=\frac{2-4i+i(m-1)-2i^2(m-1)}{5}=\frac{2m+i(m-5)}{5}.$$
Vérification : $2+2(m-1)=2m$ pour la partie réelle, et $-4+(m-1)=m-5$ pour la partie imaginaire.

**Étape 3 — Imposer l'alignement.**
$A$, $B$, $C$ sont alignés si et seulement si $\operatorname{Im}(R)=0$, soit $\frac{m-5}{5}=0$, donc $m=5$. Pour $m=5$, $z_C-z_A=2+4i=2(1+2i)=2(z_B-z_A)$, ce qui confirme l'alignement.

> **Conclusion.** La valeur cherchée est $\boxed{5}$, c'est-à-dire $m=5$.`,
    r`**Étape 1 — Calculer les différences d'affixes.**
$z_B-z_A=(2+3i)-i=2+2i$ et $z_C-z_A=(m+2i)-i=m+i$.

**Étape 2 — Rendre le dénominateur réel.**
On multiplie par le conjugué $2-2i$ ; le dénominateur vaut $2^2+2^2=8$ :
$$R=\frac{(m+i)(2-2i)}{8}=\frac{2m-2mi+2i-2i^2}{8}=\frac{2m+2+i(2-2m)}{8}.$$

**Étape 3 — Isoler la partie imaginaire.**
On lit $\operatorname{Im}(R)=\frac{2-2m}{8}=\frac{1-m}{4}$. On peut contrôler avec $m=1$ : alors $C(1+2i)$ et $R=\frac{1+i}{2+2i}=\frac12$, de partie imaginaire nulle, ce qui correspond à $\frac{1-1}{4}=0$.

> **Conclusion.** La partie imaginaire de $R$ est $\boxed{\frac{1-m}{4}}$, soit [code](1-m)/4[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le cours énonce que quatre points distincts $A$, $B$, $C$, $D$ sont cocycliques ou alignés si et seulement si $Q\in\mathbb{R}$ : A est vraie. De plus, $\arg(Q)\equiv 0\pmod{\pi}$ traduit l'égalité des angles inscrits modulo $\pi$ :
$$(\overrightarrow{AB},\overrightarrow{AC})\equiv(\overrightarrow{DB},\overrightarrow{DC})\pmod{\pi}.$$
La proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
Si $Q$ est réel, les points peuvent être alignés : la cocyclicité n'est pas automatique. C est fausse.

**Étape 3 — Vérifier la proposition D.**
Si $A$, $B$, $C$ ne sont pas alignés, l'alternative « cocycliques ou alignés » impose la cocyclicité : $D$ appartient au cercle circonscrit à $ABC$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer numérateur et dénominateur de $Q$.**
$z_C-z_A=2i$ et $z_B-z_D=(2+i)-i=2$, donc le numérateur vaut $2i\times2=4i$. D'autre part, $z_B-z_A=(2+i)-1=1+i$ et $z_C-z_D=(1+2i)-i=1+i$, donc le dénominateur vaut $(1+i)^2=2i$.

**Étape 2 — Calculer $Q$.**
$$Q=\frac{4i}{2i}=2\in\mathbb{R}.$$
Les points sont donc cocycliques ou alignés. Or $\frac{z_C-z_A}{z_B-z_A}=\frac{2i}{1+i}=\frac{2i(1-i)}{2}=1+i\notin\mathbb{R}$ : $A$, $B$, $C$ ne sont pas alignés, donc les quatre points sont cocycliques.

**Étape 3 — Écarter les distracteurs.**
B et C donnent un quotient incorrect. D conclut à l'alignement alors que $A$, $B$, $C$ ne sont pas alignés. Les quatre points sont en fait sur le cercle de centre $1+i$ et de rayon $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $Q = 2$ : les points sont cocycliques ».`,
    r`**Étape 1 — Calculer les quatre différences.**
$z_C-z_A=3+i$, $z_B-z_D=2-(2+4i)=-4i$, $z_B-z_A=2$ et $z_C-z_D=(3+i)-(2+4i)=1-3i$.

**Étape 2 — Former le numérateur et le dénominateur.**
Le numérateur vaut $(3+i)(-4i)=-12i-4i^2=4-12i$. Le dénominateur vaut $2(1-3i)=2-6i$.

**Étape 3 — Calculer $Q$ et contrôler.**
On remarque que $4-12i=2(2-6i)$, donc
$$Q=\frac{2(2-6i)}{2-6i}=2\in\mathbb{R}.$$
Le quotient est bien réel : les points sont cocycliques ou alignés. Ici $A$, $B$, $C$ ne sont pas alignés puisque $\frac{z_C-z_A}{z_B-z_A}=\frac{3+i}{2}\notin\mathbb{R}$, donc ils sont en fait cocycliques.

> **Conclusion.** On obtient $Q=\boxed{2}$.`,
    r`**Étape 1 — Écrire les différences d'affixes.**
$z_B-z_A=(4+3i)-(1+2i)=3+i$ et $z_C-z_A=(2+im)-(1+2i)=1+i(m-2)$.

**Étape 2 — Rendre le dénominateur réel.**
On multiplie par le conjugué $3-i$, de module carré $10$ :
$$R=\frac{(1+i(m-2))(3-i)}{10}=\frac{3-i+3i(m-2)-i^2(m-2)}{10}.$$
En séparant les parties, le numérateur devient $(m+1)+i(3m-7)$.

**Étape 3 — Lire la partie réelle et contrôler.**
$$\operatorname{Re}(R)=\frac{m+1}{10}.$$
Pour $m=2$, $C(2+2i)$ et $z_C-z_A=1$, donc $R=\frac{1}{3+i}=\frac{3-i}{10}$, de partie réelle $\frac{3}{10}$ ; la formule donne bien $\frac{2+1}{10}=\frac{3}{10}$.

> **Conclusion.** La partie réelle de $R$ est $\boxed{\frac{m+1}{10}}$, soit [code](m+1)/10[/code].`,
    r`**Étape 1 — Calculer les différences d'affixes.**
$z_B-z_A=(3+2i)-(1+i)=2+i$ et $z_C-z_A=(2+im)-(1+i)=1+i(m-1)$.

**Étape 2 — Calculer la partie imaginaire de $R$.**
On multiplie par le conjugué $2-i$ :
$$R=\frac{(1+i(m-1))(2-i)}{5}=\frac{2-i+2i(m-1)-i^2(m-1)}{5}=\frac{(m+1)+i(2m-3)}{5}.$$
L'alignement de $A$, $B$, $C$ équivaut à $\operatorname{Im}(R)=0$, soit $2m-3=0$, d'où $m=\frac32$.

**Étape 3 — Contrôler et écarter les distracteurs.**
Pour $m=\frac32$, $z_C-z_A=1+\frac{i}{2}=\frac12(2+i)=\frac12(z_B-z_A)$ : les points sont bien alignés. A confond annulation de la partie réelle et de la partie imaginaire ; B et D ne satisfont pas $2m-3=0$.

> **Conclusion.** La bonne réponse est la proposition C : « $m = \frac{3}{2}$ ».`,
    r`**Étape 1 — Étudier le cas où $A$, $B$, $C$ sont alignés.**
Si $A$, $B$, $C$ sont alignés, $\frac{z_C-z_A}{z_B-z_A}$ est un réel non nul. Alors $Q\in\mathbb{R}$ équivaut à $\frac{z_B-z_D}{z_C-z_D}\in\mathbb{R}$, donc $D$, $B$, $C$ sont alignés. Comme $B$ et $C$ sont sur $(AB)$, $D$ appartient à $(AB)$ : A est vraie.

**Étape 2 — Étudier le cas non aligné.**
Si $A$, $B$, $C$ ne sont pas alignés et $Q\in\mathbb{R}$, le critère de cocyclicité place $D$ sur le cercle circonscrit à $ABC$ : B est vraie. D est donc fausse : un quotient réel n'impose pas l'alignement.

**Étape 3 — Réfuter la proposition C.**
Si $Q$ est imaginaire pur non nul, alors $Q\notin\mathbb{R}$ : les points ne sont pas cocycliques ou alignés, donc C est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Traduire l'appartenance à la droite $(AB)$.**
$M(x+iy)$ appartient à $(AB)$ si et seulement si les points $A$, $B$, $M$ sont alignés, c'est-à-dire si le quotient
$$R=\frac{z_M-z_A}{z_B-z_A}$$
est réel.

**Étape 2 — Calculer $R$.**
On a $z_M-z_A=x+i(y-2)$ et $z_B-z_A=(1+3i)-2i=1+i$. Donc
$$R=\frac{x+i(y-2)}{1+i}=\frac{(x+i(y-2))(1-i)}{2}.$$
Le numérateur développé vaut $x+(y-2)+i(y-2-x)$, donc
$$\operatorname{Im}(R)=\frac{y-2-x}{2}.$$

**Étape 3 — Résoudre et vérifier.**
$R$ est réel si et seulement si $y-2-x=0$, soit $y=x+2$. Pour $A(0\,;\,2)$ et $B(1\,;\,3)$, la droite $(AB)$ a pour équation $y=x+2$.

> **Conclusion.** L'ordonnée de $M$ est $y=\boxed{x+2}$, c'est-à-dire [code]x+2[/code].`,
    r`**Étape 1 — Poser la condition d'orthogonalité.**
Les droites $(AB)$ et $(AC)$ sont perpendiculaires en $A$ si et seulement si
$$R=\frac{z_C-z_A}{z_B-z_A}$$
est imaginaire pur, c'est-à-dire $\operatorname{Re}(R)=0$.

**Étape 2 — Calculer $R$ en fonction de $m$.**
$z_B-z_A=(3+3i)-(1+2i)=2+i$ et $z_C-z_A=(4+im)-(1+2i)=3+i(m-2)$. En multipliant par le conjugué $2-i$ :
$$R=\frac{(3+i(m-2))(2-i)}{5}=\frac{6-3i+2i(m-2)-i^2(m-2)}{5}.$$
Le numérateur vaut $(m+4)+i(2m-7)$, donc $\operatorname{Re}(R)=\frac{m+4}{5}$.

**Étape 3 — Résoudre et vérifier.**
$\operatorname{Re}(R)=0$ donne $m=-4$. Pour cette valeur, $z_C-z_A=3-6i$ et
$$R=\frac{3-6i}{2+i}=\frac{(3-6i)(2-i)}{5}=\frac{-15i}{5}=-3i,$$
qui est bien imaginaire pur. Donc $(AB)\perp(AC)$ lorsque $m=-4$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$, c'est-à-dire $m=-4$.`,
    r`**Étape 1 — Traduire l'angle droit en $B$.**
Le triangle $ABC$ est rectangle en $B$ si et seulement si les droites $(BA)$ et $(BC)$ sont perpendiculaires, donc si
$$R=\frac{z_C-z_B}{z_A-z_B}$$
est imaginaire pur.

**Étape 2 — Calculer $R$ en fonction de $m$.**
$z_A-z_B=1-(2+i)=-1-i$ et $z_C-z_B=m-(2+i)=(m-2)-i$. On multiplie par le conjugué $-1+i$ :
$$R=\frac{((m-2)-i)(-1+i)}{2}=\frac{(3-m)+i(m-1)}{2}.$$

**Étape 3 — Résoudre et écarter les distracteurs.**
$\operatorname{Re}(R)=0$ donne $3-m=0$, soit $m=3$. Pour $m=3$, $R=\frac{0+2i}{2}=i$, imaginaire pur : l'angle en $B$ est droit. Les valeurs $-3$, $2$ et $0$ ne vérifient pas cette condition. De plus $m=3\ne1$, donc $A$, $B$, $C$ sont distincts.

> **Conclusion.** La bonne réponse est la proposition B : « $m = 3$ ».`,
    r`**Étape 1 — Calculer les quatre différences.**
$z_C-z_A=1+i$, $z_B-z_D=2-(m+mi)=(2-m)-mi$, $z_B-z_A=2$ et $z_C-z_D=(1+i)-m(1+i)=(1-m)(1+i)$.

**Étape 2 — Former $Q$.**
Le numérateur vaut $(1+i)((2-m)-mi)=2+2(1-m)i$, et le dénominateur vaut $2(1-m)(1+i)$. Donc
$$Q=\frac{1+(1-m)i}{(1-m)(1+i)}.$$
En multipliant par $1-i$, on obtient
$$Q=\frac{(2-m)-mi}{2(1-m)}.$$

**Étape 3 — Lire la partie imaginaire et contrôler.**
On a donc $\operatorname{Im}(Q)=\frac{-m}{2(1-m)}=\frac{m}{2(m-1)}$. Pour $m=2$, on trouve $1$ ; en effet $D(2+2i)$ donne $Q=i$, ce qui confirme le calcul.

> **Conclusion.** La partie imaginaire de $Q$ est $\boxed{\frac{m}{2(m-1)}}$, soit [code]m/(2*(m-1))[/code].`,
    r`**Étape 1 — Écrire le quotient de cocyclicité.**
$z_C-z_A=2i$, $z_B-z_D=(2+i)-(m+i)=2-m$, $z_B-z_A=1+i$ et $z_C-z_D=(1+2i)-(m+i)=(1-m)+i$.

**Étape 2 — Calculer $Q$ et sa partie imaginaire.**
Le numérateur vaut $2i(2-m)$. Le dénominateur vaut $(1+i)((1-m)+i)=-m+i(2-m)$. Après multiplication par le conjugué du dénominateur,
$$\operatorname{Im}(Q)=\frac{-2m(2-m)}{m^2+(2-m)^2}.$$
Cette partie imaginaire s'annule pour $m=0$ ou $m=2$.

**Étape 3 — Écarter la valeur interdite.**
Si $m=2$, alors $z_D=2+i=z_B$ : les points $D$ et $B$ sont confondus et $Q$ n'est pas défini. La condition de distinction exclut $m=2$. Pour $m=0$, $D(i)$ est distinct des autres points et $Q=2\in\mathbb{R}$. Comme $A$, $B$, $C$ ne sont pas alignés, les quatre points sont cocycliques. Les valeurs $m=1$ et $m=2$ ne conviennent donc pas.

> **Conclusion.** La bonne réponse est la proposition D : « $m = 0$ ».`,
    r`**Étape 1 — Calculer les vecteurs des côtés.**
$z_B-z_A=(3+2i)-(1+i)=2+i$ et $z_C-z_B=(2+4i)-(3+2i)=-1+2i=i(2+i)$.

**Étape 2 — Montrer l'égalité et l'orthogonalité.**
Comme $z_C-z_B=i(z_B-z_A)$, on a $BC=AB$ et le quotient $\frac{z_C-z_B}{z_B-z_A}=i$, imaginaire pur, donc $(AB)\perp(BC)$.

**Étape 3 — Vérifier les autres côtés.**
$z_D-z_C=3i-(2+4i)=-2-i=-(z_B-z_A)$ et $z_A-z_D=(1+i)-3i=1-2i=-(z_C-z_B)$. Les côtés opposés sont donc parallèles et de même longueur : $ABCD$ est un parallélogramme ayant un angle droit et deux côtés consécutifs égaux, c'est un carré (de côté $\sqrt5$).

> **Conclusion.** Le quadrilatère $ABCD$ est un « carré ».`,
    r`**Étape 1 — Paramétrer la droite $(BC)$.**
$z_C-z_B=(2+5i)-(4+i)=-2+4i$. Un point $H$ de $(BC)$ a pour affixe $z_H=z_B+t(z_C-z_B)$ avec $t\in\mathbb{R}$, soit $z_H=(4-2t)+i(1+4t)$.

**Étape 2 — Traduire la perpendicularité.**
$(AH)\perp(BC)$ si et seulement si $\frac{z_H-z_A}{z_C-z_B}$ est imaginaire pur. Or $z_H-z_A=(3-2t)+i(4t-1)$. En multipliant par le conjugué $-2-4i$ du dénominateur, la partie réelle du quotient vaut
$$\frac{-2(3-2t)+4(4t-1)}{(-2)^2+4^2}=\frac{20t-10}{20}=t-\frac12.$$

**Étape 3 — Résoudre et vérifier.**
Cette partie réelle est nulle pour $t=\frac12$. Alors $z_H=(4-1)+i(1+2)=3+3i$ : $H$ est le milieu de $[BC]$. On vérifie que $\frac{z_H-z_A}{z_C-z_B}=\frac{2+i}{-2+4i}=-\frac{i}{2}$ est bien imaginaire pur.

> **Conclusion.** L'ordonnée de $H$ est $\boxed{3}$.`,
  ],
  "exp-complexes-geometrie-methodes-s2": [
    r`**Étape 1 — Identifier les affixes.**
On a $z_A=0$, $z_B=2$ et $z_C=2+2i$, donc $z_B-z_A=2$ et $z_C-z_A=2+2i$.

**Étape 2 — Calculer le quotient.**
$$Q=\frac{z_C-z_A}{z_B-z_A}=\frac{2+2i}{2}=1+i.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A correspond à une division par $|z_B-z_A|^2=4$ au lieu de $2$ ; la proposition C est l'opposé du résultat (erreur de signe) ; la proposition D oublie de diviser par $z_B-z_A$.

> **Conclusion.** La bonne réponse est la proposition B : « $1+i$ ».`,
    r`**Étape 1 — Calculer les affixes des vecteurs.**
$z_B-z_A=(3+i)-(1+i)=2$ et $z_C-z_A=(1+4i)-(1+i)=3i$.

**Étape 2 — Calculer Q puis son module.**
$$Q=\frac{3i}{2}=\frac{3}{2}i.$$
On en déduit $|Q|=\left\lvert \frac{3}{2}i \right\rvert=\frac{3}{2}=1{,}5$.

**Étape 3 — Interpréter géométriquement.**
Comme $Q$ est imaginaire pur, le triangle $ABC$ est rectangle en $A$, et $|Q|=\frac{AC}{AB}=1{,}5$ : on a bien $AC=3$ et $AB=2$.

> **Conclusion.** On obtient $|Q|=\boxed{1{,}5}$.`,
    r`**Étape 1 — Comparer Q à la forme trigonométrique de référence.**
On a $Q=\frac{1}{2}-i\frac{\sqrt{3}}{2}$. Or $\mathrm{e}^{-i\pi/3}=\cos\left(-\frac{\pi}{3}\right)+i\sin\left(-\frac{\pi}{3}\right)=\frac{1}{2}-i\frac{\sqrt{3}}{2}$.

**Étape 2 — Identifier l'argument de Q.**
Donc $Q=\mathrm{e}^{-i\pi/3}$ : son module vaut $1$ et $\arg(Q)\equiv -\frac{\pi}{3}\pmod{2\pi}$.

**Étape 3 — Conclure sur l'orientation.**
Un triangle équilatéral direct correspondrait à $Q=\mathrm{e}^{i\pi/3}$ ; ici l'argument est $-\frac{\pi}{3}$, donc le triangle est équilatéral indirect.

> **Conclusion.** Le triangle $ABC$ est équilatéral « indirect ».`,
    r`**Étape 1 — Calculer Q en fonction de x.**
$z_B-z_A=2$ et $z_C-z_A=x+i$, donc
$$Q=\frac{x+i}{2}.$$

**Étape 2 — Calculer le module.**
Le module d'un quotient est le quotient des modules :
$$|Q|=\frac{|x+i|}{|2|}=\frac{\sqrt{x^2+1}}{2}.$$

**Étape 3 — Vérifier pour deux valeurs simples.**
Pour $x=0$, $C(i)$ et $|Q|=\frac{1}{2}$, ce que donne la formule $\frac{\sqrt{1}}{2}=\frac{1}{2}$. Pour $x=1$, $|1+i|=\sqrt{2}$, donc $|Q|=\frac{\sqrt{2}}{2}$, ce que confirme la formule.

> **Conclusion.** On obtient $|Q|=\boxed{\frac{\sqrt{x^2+1}}{2}}$, soit [code]sqrt(x^2+1)/2[/code].`,
    r`**Étape 1 — Calculer Q.**
$z_B-z_A=(4+i)-2=2+i$ et $z_C-z_A=(3-2i)-2=1-2i$. Donc
$$Q=\frac{1-2i}{2+i}=\frac{(1-2i)(2-i)}{(2+i)(2-i)}=\frac{2-i-4i+2i^2}{5}=\frac{-5i}{5}=-i.$$

**Étape 2 — Interpréter le résultat.**
$|-i|=1$, donc $AC=AB$. De plus $\arg(-i)\equiv -\frac{\pi}{2}\pmod{2\pi}$ : l'angle $\left(\overrightarrow{AB},\overrightarrow{AC}\right)$ mesure $-\frac{\pi}{2}$ modulo $2\pi$. Le triangle est donc rectangle isocèle indirect en $A$.

**Étape 3 — Écarter les distracteurs.**
La proposition A décrit le cas $Q=i$ (direct) ; la proposition B est fausse car $|Q|=1$ et l'angle vaut $\frac{\pi}{2}$, pas $\frac{\pi}{3}$ ; la proposition D oublie que l'angle est droit.

> **Conclusion.** La bonne réponse est la proposition C : « $ABC$ est rectangle isocèle indirect en $A$. »`,
    r`**Étape 1 — Analyser les propositions A et B.**
On sait que $|Q|=\frac{AC}{AB}$. Donc $|Q|=1$ équivaut à $AC=AB$, c'est-à-dire à $ABC$ isocèle en $A$ : A est vraie. Le triangle est rectangle en $A$ si et seulement si $Q$ est imaginaire pur, et non réel : B est fausse.

**Étape 2 — Analyser les propositions C et D.**
Un triangle équilatéral direct vérifie $\arg(Q)\equiv \frac{\pi}{3}\pmod{2\pi}$ et $|Q|=1$, soit $Q=\mathrm{e}^{i\pi/3}$ : C est vraie. Sans orientation, $Q=\mathrm{e}^{i\pi/3}$ ou $Q=\mathrm{e}^{-i\pi/3}$, ce qui équivaut à $|Q|=1$ et $\operatorname{Re}(Q)=\frac{1}{2}$ : D est vraie.

**Étape 3 — Vérifier la cohérence.**
Les critères des propositions A, C et D correspondent bien aux définitions du cours.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Traduire $BC^2$ avec les affixes.**
$BC^2=|z_C-z_B|^2$. Or $z_C-z_B=(-1+7i)-(4+2i)=-5+5i$.

**Étape 2 — Calculer $BC^2$.**
$$BC^2=(-5)^2+5^2=25+25=50.$$

**Étape 3 — Contrôler avec le critère de Pythagore.**
$z_B-z_A=(4+2i)-(1+i)=3+i$, donc $AB^2=3^2+1^2=10$. De plus $z_C-z_A=(-1+7i)-(1+i)=-2+6i$, donc $AC^2=(-2)^2+6^2=40$. On a bien $AB^2+AC^2=10+40=50=BC^2$ : le triangle $ABC$ est rectangle en $A$. On retrouve aussi $Q=\frac{-2+6i}{3+i}=2i$, imaginaire pur.

> **Conclusion.** On obtient $BC^2=\boxed{50}$.`,
    r`**Étape 1 — Calculer Q.**
$z_B-z_A=(3+i)-1=2+i$ et $z_C-z_A=(2+it)-1=1+it$.
$$Q=\frac{1+it}{2+i}=\frac{(1+it)(2-i)}{(2+i)(2-i)}=\frac{2-i+2it+t}{5}=\frac{(t+2)+(2t-1)i}{5}.$$

**Étape 2 — Lire la partie réelle.**
La partie réelle de $Q$ est donc $\operatorname{Re}(Q)=\frac{t+2}{5}$.

**Étape 3 — Vérifier sur un cas particulier.**
Pour $t=1$, $z_C=2+i$ et $Q=\frac{1+i}{2+i}=\frac{(1+i)(2-i)}{5}=\frac{3+i}{5}$, de partie réelle $\frac{3}{5}$. La formule donne $\frac{1+2}{5}=\frac{3}{5}$.

> **Conclusion.** On obtient $\operatorname{Re}(Q)=\boxed{\frac{t+2}{5}}$, soit [code](t+2)/5[/code].`,
    r`**Étape 1 — Exprimer Q en fonction de y.**
$z_B-z_A=3-1=2$ et $z_C-z_A=(2+iy)-1=1+iy$, donc
$$Q=\frac{1+iy}{2}=\frac{1}{2}+i\frac{y}{2}.$$

**Étape 2 — Appliquer le critère du triangle équilatéral direct.**
Comme $y>0$, l'argument de $Q$ est strictement positif : le triangle ne peut être qu'équilatéral direct, ce qui impose $Q=\mathrm{e}^{i\pi/3}=\frac{1}{2}+i\frac{\sqrt{3}}{2}$.

**Étape 3 — Résoudre et vérifier.**
En identifiant les parties imaginaires : $\frac{y}{2}=\frac{\sqrt{3}}{2}$, donc $y=\sqrt{3}$. Alors $Q=\frac{1}{2}+i\frac{\sqrt{3}}{2}$, de module $1$ : $AB=AC=BC=2$.

> **Conclusion.** La bonne réponse est la proposition A : « $y=\sqrt{3}$ ».`,
    r`**Étape 1 — Calculer Q.**
$z_B-z_A=(4+i)-1=3+i$ et $z_C-z_A=(2+3i)-1=1+3i$. Donc
$$Q=\frac{1+3i}{3+i}=\frac{(1+3i)(3-i)}{(3+i)(3-i)}=\frac{3-i+9i+3}{10}=\frac{6+8i}{10}=\frac{3+4i}{5}.$$
La proposition A est vraie.

**Étape 2 — Reconnaître la nature du triangle.**
$|Q|=\frac{\sqrt{3^2+4^2}}{5}=\frac{5}{5}=1$, donc $AC=AB$ : le triangle est isocèle en $A$, proposition B vraie. De plus $Q$ n'est pas imaginaire pur, donc $ABC$ n'est pas rectangle en $A$ : C est fausse.

**Étape 3 — Vérifier qu'il n'est pas équilatéral.**
$BC^2=|z_C-z_B|^2=|-2+2i|^2=4+4=8$, tandis que $AB^2=10$ : $BC\ne AB$, donc D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer Q en fonction de m.**
$z_B-z_A=2+i$ et $z_C-z_A=m+i$. Donc
$$Q=\frac{m+i}{2+i}=\frac{(m+i)(2-i)}{(2+i)(2-i)}=\frac{2m+1+(2-m)i}{5}.$$

**Étape 2 — Traduire « rectangle en A ».**
Le triangle $ABC$ est rectangle en $A$ si et seulement si $Q$ est imaginaire pur, c'est-à-dire si sa partie réelle est nulle :
$$\frac{2m+1}{5}=0 \iff 2m+1=0 \iff m=-\frac{1}{2}.$$

**Étape 3 — Vérifier.**
Pour $m=-\frac{1}{2}$, $Q=\frac{0+\frac{5}{2}i}{5}=\frac{i}{2}$, qui est bien imaginaire pur et non nul. Le triangle est rectangle en $A$.

> **Conclusion.** On obtient $m=\boxed{-0{,}5}$.`,
    r`**Étape 1 — Écrire le quotient des modules.**
$z_B-z_A=(3+i)-1=2+i$, donc $|z_B-z_A|^2=2^2+1^2=5$. De plus $z_C-z_A=(m+2i)-1=(m-1)+2i$, donc $|z_C-z_A|^2=(m-1)^2+2^2$.

**Étape 2 — Calculer $|Q|^2$.**
$$|Q|^2=\frac{|z_C-z_A|^2}{|z_B-z_A|^2}=\frac{(m-1)^2+4}{5}=\frac{m^2-2m+1+4}{5}=\frac{m^2-2m+5}{5}.$$

**Étape 3 — Vérifier pour deux valeurs de m.**
Pour $m=1$ : $C(1+2i)$, $AC=2$ et $AB=\sqrt{5}$, donc $|Q|^2=\frac{4}{5}$ ; la formule donne $\frac{1-2+5}{5}=\frac{4}{5}$. Pour $m=0$ : $AC^2=1+4=5$, donc $|Q|^2=1$, ce que donne aussi $\frac{5}{5}=1$.

> **Conclusion.** On obtient $|Q|^2=\boxed{\frac{m^2-2m+5}{5}}$, soit [code](m^2-2*m+5)/5[/code].`,
    r`**Étape 1 — Traduire la condition.**
$ABC$ est rectangle en $A$ si et seulement si $Q=\frac{z-z_A}{z_B-z_A}$ est imaginaire pur non nul. Ici $z_A=1$ et $z_B-z_A=(2+i)-1=1+i$.

**Étape 2 — Calculer la partie réelle de Q.**
Pour $z=x+iy$ :
$$Q=\frac{x-1+iy}{1+i}=\frac{(x-1+iy)(1-i)}{2},$$
dont la partie réelle est $\frac{(x-1)+y}{2}$.

**Étape 3 — Conclure et écarter les distracteurs.**
$Q$ est imaginaire pur si et seulement si $x-1+y=0$, soit $x+y=1$. Comme $C\ne A$, on retire le point $A(1)$ : c'est la droite $x+y=1$ privée de $A$, proposition D. La proposition A est le lieu des angles droits en $C$ ; la proposition B est le lieu des points tels que $CA=CB$ ; la proposition C est la droite $x=y$, qui ne passe pas par $A$ et n'est pas perpendiculaire à $(AB)$.

> **Conclusion.** La bonne réponse est la proposition D : « La droite d'équation $x+y=1$, privée de $A$ ».`,
    r`**Étape 1 — Calculer Q en fonction de m.**
$z_B-z_A=(3+5i)-1=2+5i$ et $z_C-z_A=(m+2i)-1=(m-1)+2i$. Donc
$$Q=\frac{(m-1)+2i}{2+5i}=\frac{((m-1)+2i)(2-5i)}{2^2+5^2}=\frac{(2m+8)+(9-5m)i}{29}.$$

**Étape 2 — Imposer $Q=i$.**
$ABC$ est rectangle isocèle direct en $A$ si et seulement si $Q=i$, ce qui équivaut à $2m+8=0$ et $9-5m=29$. La première équation donne $m=-4$ ; en reportant dans la seconde : $9-5(-4)=29$, condition vérifiée.

**Étape 3 — Vérifier.**
Pour $m=-4$, $C(-4+2i)$ et $z_C-z_A=-5+2i=i(2+5i)$, donc $Q=i$ : le triangle est bien rectangle isocèle direct en $A$.

> **Conclusion.** On obtient $m=\boxed{-4}$.`,
    r`**Étape 1 — Traduire « équilatéral direct ».**
$ABC$ est équilatéral direct si et seulement si $Q=\frac{z_C-z_A}{z_B-z_A}=\mathrm{e}^{i\pi/3}$. Ici $z_A=0$ et $z_B-z_A=x$, donc $Q=\frac{z_C}{x}$.

**Étape 2 — Exprimer $z_C$.**
$$z_C=x\,\mathrm{e}^{i\pi/3}=x\left(\frac{1}{2}+i\frac{\sqrt{3}}{2}\right)=\frac{x}{2}+i\frac{x\sqrt{3}}{2}.$$

**Étape 3 — Lire l'ordonnée.**
L'ordonnée de $C$ est sa partie imaginaire : $\operatorname{Im}(z_C)=\frac{x\sqrt{3}}{2}$. Pour $x=2$, on obtient $C(1+i\sqrt{3})$, et $AC=AB=BC=2$.

> **Conclusion.** L'ordonnée de $C$ est $\boxed{\frac{x\sqrt{3}}{2}}$, soit [code]x*sqrt(3)/2[/code].`,
    r`**Étape 1 — Traduire « rectangle isocèle en A ».**
$ABC$ est rectangle isocèle direct en $A$ si et seulement si $Q=i$, et indirect en $A$ si et seulement si $Q=-i$. Dans les deux cas, $Q=\pm i$.

**Étape 2 — Calculer $Q^2$.**
Si $Q=i$, alors $Q^2=i^2=-1$. Si $Q=-i$, alors $Q^2=(-i)^2=i^2=-1$. On obtient donc dans tous les cas $Q^2=-1$.

**Étape 3 — Remarque.**
Réciproquement, $Q^2=-1$ équivaut à $Q=\pm i$ dans $\mathbb{C}$, ce qui caractérise bien le triangle rectangle isocèle en $A$, direct ou indirect.

> **Conclusion.** On a $Q^2=\boxed{-1}$, donc la réponse est « -1 ».`,
    r`**Étape 1 — Traduire A et B.**
$Q+\overline{Q}=2\operatorname{Re}(Q)$, donc $Q+\overline{Q}=0$ équivaut à $Q$ imaginaire pur, soit $ABC$ rectangle en $A$ : A est vraie. De même $Q\overline{Q}=|Q|^2$, donc $Q\overline{Q}=1$ équivaut à $|Q|=1$, soit $AC=AB$ : B est vraie.

**Étape 2 — Étudier la proposition C.**
$Q^2-Q+1=0$ a pour discriminant $\Delta=-3$, donc ses racines sont $Q=\frac{1\pm i\sqrt{3}}{2}=\mathrm{e}^{\pm i\pi/3}$. Or $ABC$ est équilatéral (sans orientation) si et seulement si $Q=\mathrm{e}^{\pm i\pi/3}$ : C est vraie.

**Étape 3 — Étudier la proposition D.**
$Q^2=1$ donne $Q=\pm 1$ : les points $A$, $B$, $C$ sont alignés, le triangle est aplati. Pour un triangle rectangle isocèle en $A$, $Q=\pm i$, donc $Q^2=-1$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Résoudre $Q^3=1$.**
En passant aux modules : $|Q|^3=1$, donc $|Q|=1$, soit $AC=AB$. En passant aux arguments : $3\arg(Q)\equiv 0\pmod{2\pi}$, donc $\arg(Q)\equiv 0$, $\frac{2\pi}{3}$ ou $\frac{4\pi}{3}\equiv -\frac{2\pi}{3}\pmod{2\pi}$.

**Étape 2 — Éliminer le cas $Q=1$.**
Si $Q=1$, alors $z_C-z_A=z_B-z_A$, donc $C=B$, ce qui est exclu. Ainsi $Q=\mathrm{e}^{2i\pi/3}$ ou $Q=\mathrm{e}^{-2i\pi/3}$.

**Étape 3 — Calculer $BC/AB$.**
$BC=|z_C-z_B|=|Q(z_B-z_A)-(z_B-z_A)|=|Q-1|\cdot AB$. Or $|Q-1|=\left\lvert -\frac{3}{2}\pm i\frac{\sqrt{3}}{2}\right\rvert=\sqrt{\frac{9}{4}+\frac{3}{4}}=\sqrt{3}$. Donc $\frac{BC}{AB}=\sqrt{3}$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{3}$ ».`,
    r`**Étape 1 — Déterminer l'affixe de C.**
$z_B-z_A=5-1=4$. $ABC$ est équilatéral direct si et seulement si $Q_C=\frac{z_C-z_A}{z_B-z_A}=\mathrm{e}^{i\pi/3}$, donc
$$z_C=1+4\left(\frac{1}{2}+i\frac{\sqrt{3}}{2}\right)=3+2i\sqrt{3}.$$

**Étape 2 — Déterminer l'affixe de D.**
$ABD$ est équilatéral indirect si et seulement si $Q_D=\frac{z_D-z_A}{z_B-z_A}=\mathrm{e}^{-i\pi/3}$, donc
$$z_D=1+4\left(\frac{1}{2}-i\frac{\sqrt{3}}{2}\right)=3-2i\sqrt{3}.$$

**Étape 3 — Calculer $CD^2$.**
$z_C-z_D=4i\sqrt{3}$, donc $CD^2=\lvert 4i\sqrt{3}\rvert^2=16\times 3=48$. On contrôle que $CD=4\sqrt{3}=\sqrt{3}\,AB$.

> **Conclusion.** On obtient $CD^2=\boxed{48}$.`,
    r`**Étape 1 — Calculer Q en fonction de m.**
$z_B-z_A=(3+i)-1=2+i$ et $z_C-z_A=(m+2i)-1=(m-1)+2i$. Donc
$$Q=\frac{(m-1)+2i}{2+i}=\frac{((m-1)+2i)(2-i)}{5}=\frac{2m+(5-m)i}{5}.$$

**Étape 2 — Traduire « isocèle en A ».**
$|Q|^2=\frac{(2m)^2+(5-m)^2}{25}=\frac{5m^2-10m+25}{25}=\frac{m^2-2m+5}{5}$. Donc
$$|Q|=1 \iff m^2-2m+5=5 \iff m^2-2m=0 \iff m=0 \text{ ou } m=2.$$

**Étape 3 — Éliminer le cas rectangle en A.**
Pour $m=0$, $Q=i$ : le triangle est rectangle isocèle direct en $A$, cas exclu. Pour $m=2$, $Q=\frac{4+3i}{5}$ : $|Q|=1$ mais $\operatorname{Re}(Q)=\frac{4}{5}\ne 0$ et $\frac{4}{5}\ne\frac{1}{2}$, donc $ABC$ est isocèle en $A$ sans être rectangle ni équilatéral. La seule valeur est $m=2$.

> **Conclusion.** La bonne réponse est la proposition B : « $m=2$ ».`,
  ],
  "exp-complexes-geometrie-methodes-s3": [
    r`**Étape 1 — Identifier $a$ et $b$.**
On a $f(z)=az+b$ avec $a=1$ et $b=-3+4i$. Comme $a\in\mathbb{C}^*$, $f$ est une similitude directe.

**Étape 2 — Reconnaître le cas $a=1$.**
Lorsque $a=1$, l'application $z\mapsto z+b$ est la translation de vecteur d'affixe $b$. Ainsi $f$ est la translation de vecteur de coordonnées $(-3\,;\,4)$. La formule $\omega=\dfrac{b}{1-a}$ ne s'applique pas ici, car $1-a=0$ : une translation non triviale n'a pas de point fixe.

**Étape 3 — Écarter les distracteurs.**
A inverse les signes du vecteur ; B prend $b$ comme coefficient d'une rotation ; D assimile $b$ à un rapport d'homothétie, alors qu'un tel rapport est réel.

> **Conclusion.** La bonne réponse est la proposition C : « la translation de vecteur d'affixe $-3+4i$ ».`,
    r`**Étape 1 — Reconnaître une similitude directe.**
On a $f(z)=az+b$ avec $a=-4+3i$ et $b=2-i$. Comme $a\neq 0$, $f$ est une similitude directe.

**Étape 2 — Calculer le module de $a$.**
Le rapport de la similitude directe est le module de son coefficient $a$ :
$$\lvert a\rvert=\lvert -4+3i\rvert=\sqrt{(-4)^2+3^2}=\sqrt{16+9}=\sqrt{25}=5.$$

**Étape 3 — Vérifier.**
On contrôle que $\lvert a\rvert^2=(-4)^2+3^2=25$, donc $\lvert a\rvert=5$. Le terme $b=2-i$ correspond à la translation associée et n'intervient pas dans le rapport.

> **Conclusion.** Le rapport de la similitude directe $f$ est $\boxed{5}$.`,
    r`**Étape 1 — Comparer à l'écriture $z'=az+b$.**
Ici $f(z)=5z+2$, donc $a=5$ et $b=2$. Le réel $a=5$ est non nul et différent de $1$.

**Étape 2 — Appliquer la règle du cours.**
Lorsque $a\in\mathbb{R}^*$ et $a\neq 1$, $f(z)=az+b$ est l'homothétie de rapport $a$ et de centre $\Omega$ d'affixe $\omega=\dfrac{b}{1-a}$. Le rapport vaut $5$ et
$$\omega=\frac{2}{1-5}=-\frac{2}{4}=-\frac{1}{2}.$$

**Étape 3 — Vérifier le centre.**
$f\left(-\dfrac12\right)=5\times\left(-\dfrac12\right)+2=-\dfrac52+2=-\dfrac12$, donc $-\dfrac12$ est fixe. Comme $a$ est réel non nul et différent de $1$, $f$ est bien une homothétie, ni translation ni rotation.

> **Conclusion.** La transformation $f$ est une « homothétie ».`,
    r`**Étape 1 — Reconnaître une homothétie.**
$f(z)=mz+4$ avec $m$ réel, $m\neq 0$ et $m\neq 1$ : c'est l'homothétie de rapport $m$.

**Étape 2 — Résoudre l'équation du point fixe.**
Le centre $\Omega(\omega)$ vérifie $f(\omega)=\omega$, soit $\omega=m\omega+4$. On regroupe les termes en $\omega$ :
$$(1-m)\omega=4\qquad\text{puisque } m\neq 1.$$
Ainsi $\omega=\dfrac{4}{1-m}$.

**Étape 3 — Vérifier l'écriture centrée.**
On contrôle que $f(z)-\omega=mz+4-\dfrac{4}{1-m}=m\left(z-\dfrac{4}{1-m}\right)=m(z-\omega)$. Le centre a donc bien pour affixe $\dfrac{4}{1-m}$.

> **Conclusion.** L'affixe du centre est $\boxed{\dfrac{4}{1-m}}$, soit [code]4/(1-m)[/code].`,
    r`**Étape 1 — Identifier $a$ et $b$.**
On a $f(z)=iz+2-2i$, soit $a=i$ et $b=2-2i$. Comme $\lvert a\rvert=1$ et $a\neq 1$, $f$ est une rotation d'angle $\arg(i)=\dfrac{\pi}{2}$.

**Étape 2 — Calculer le centre.**
Le centre $\Omega(\omega)$ est le point fixe :
$$\omega=\frac{b}{1-a}=\frac{2-2i}{1-i}=2.$$
Ainsi $f$ est la rotation de centre $A(2)$ et d'angle $\dfrac{\pi}{2}$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
On a $f(z)-2=i(z-2)$, ce qui confirme le centre $2$ et l'angle $\dfrac{\pi}{2}$. B prend $b$ pour affixe du centre ; C utilise l'argument $-\dfrac{\pi}{2}$ au lieu de $+\dfrac{\pi}{2}$ ; D décrit la translation de vecteur d'affixe $b$.

> **Conclusion.** La bonne réponse est la proposition A : « la rotation de centre $A(2)$ et d'angle $\dfrac{\pi}{2}$ ».`,
    r`**Étape 1 — Identifier l'ensemble $\mathcal{E}$.**
Pour $z=x+iy$, $\lvert z-6-8i\rvert$ est la distance de $M(z)$ au point $A$ d'affixe $6+8i$. L'ensemble $\mathcal{E}$ est donc le cercle de centre $A(6+8i)$ et de rayon $4$.

**Étape 2 — Calculer la distance de $O$ à $A$.**
$OA=\lvert 6+8i\rvert=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10$.

**Étape 3 — Majorer $\lvert z\rvert$ et atteindre la borne.**
Pour tout $M\in\mathcal{E}$, l'inégalité triangulaire donne
$$\lvert z\rvert=\lvert (z-(6+8i))+(6+8i)\rvert\le \lvert z-6-8i\rvert+\lvert 6+8i\rvert\le 4+10=14.$$
L'égalité est atteinte pour le point du cercle situé sur la demi-droite $[OA)$ au-delà de $A$, d'affixe $\dfrac{14}{10}(6+8i)=\dfrac{42}{5}+\dfrac{56}{5}i$. Sa distance à l'origine vaut bien $14$.

> **Conclusion.** La plus grande valeur possible de $\lvert z\rvert$ est $\boxed{14}$.`,
    r`**Étape 1 — Traduire l'égalité en distances.**
$\lvert z-2\rvert$ est la distance de $M(z)$ au point $A(2)$ et $\lvert z-4i\rvert$ la distance de $M(z)$ au point $B(4i)$. L'ensemble $\mathcal{E}$ est donc la médiatrice du segment $[AB]$.

**Étape 2 — Former l'équation avec $z=x+iy$.**
$$(x-2)^2+y^2=x^2+(y-4)^2.$$
En développant : $x^2-4x+4+y^2=x^2+y^2-8y+16$, donc $-4x+4=-8y+16$, soit $8y=4x+12$ et
$$y=\frac{1}{2}x+\frac{3}{2}.$$

**Étape 3 — Lire la pente.**
La droite $\mathcal{E}$ a pour équation réduite $y=\dfrac{1}{2}x+\dfrac{3}{2}$ : sa pente est $\dfrac{1}{2}$, ce qui s'écrit aussi $0{,}5$.

> **Conclusion.** La pente de la droite $\mathcal{E}$ est « 1/2 ».`,
    r`**Étape 1 — Développer $(3-i)z$ avec $z=x+iy$.**
$$(3-i)(x+iy)=3x+3iy-ix-i^2y=(3x+y)+i(3y-x).$$
La partie réelle est donc $3x+y$.

**Étape 2 — Traduire la condition $\operatorname{Re}((3-i)z)=5$.**
Pour $M(x\,;\,y)$, on a $M\in\mathcal{E}$ si et seulement si $3x+y=5$.

**Étape 3 — Exprimer $y$ en fonction de $x$.**
On isole $y$ : $y=5-3x$. L'ensemble $\mathcal{E}$ est la droite d'équation réduite $y=5-3x$, de pente $-3$ et d'ordonnée à l'origine $5$. On vérifie par exemple que le point d'affixe $1+2i$ convient : $3\times1+2=5$.

> **Conclusion.** On obtient $y=\boxed{5-3x}$, soit [code]5-3*x[/code].`,
    r`**Étape 1 — Identifier $a$ et $b$.**
On a $f(z)=(1+i)z-2+2i$, donc $a=1+i$ et $b=-2+2i$. Comme $a\neq 0$, $f$ est une similitude directe, de rapport $\lvert 1+i\rvert=\sqrt{2}$ et d'angle $\arg(1+i)=\dfrac{\pi}{4}$. La proposition A est vraie.

**Étape 2 — Déterminer le centre et l'image de $O$.**
Le centre vérifie $\omega=\dfrac{b}{1-a}$ :
$$\omega=\frac{-2+2i}{-i}=(-2+2i)i=-2-2i.$$
Le centre est $-2-2i$, donc B est fausse. Par ailleurs $f(0)=-2+2i$, donc C est vraie.

**Étape 3 — Écarter la proposition D.**
Comme $\lvert a\rvert=\sqrt{2}\neq 1$, $f$ n'est pas une rotation : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; les propositions B et D sont fausses.`,
    r`**Étape 1 — Factoriser par $\lvert 1+i\rvert$.**
On écrit $(1+i)z-4=(1+i)\left(z-\dfrac{4}{1+i}\right)$. Or
$$\frac{4}{1+i}=\frac{4(1-i)}{(1+i)(1-i)}=\frac{4(1-i)}{2}=2-2i.$$
Donc $(1+i)z-4=(1+i)(z-(2-2i))$ et $\lvert (1+i)z-4\rvert=\sqrt{2}\,\lvert z-(2-2i)\rvert$.

**Étape 2 — Ramener à la forme $\lvert z-a\rvert=r$.**
La condition devient $\sqrt{2}\,\lvert z-(2-2i)\rvert=2$, soit $\lvert z-(2-2i)\rvert=\dfrac{2}{\sqrt{2}}=\sqrt{2}$. C'est le cercle de centre $A(2-2i)$ et de rayon $\sqrt{2}$.

**Étape 3 — Éliminer les distracteurs.**
A oublie de diviser le rayon par $\sqrt{2}$ ; B utilise le centre $2+2i$ au lieu de $2-2i$ ; C prend $4$ pour le centre. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « le cercle de centre $A(2-2i)$ et de rayon $\sqrt{2}$ ».`,
    r`**Étape 1 — Simplifier les modules.**
On factorise $2$ dans chaque membre : $\lvert 2z-2\rvert=2\lvert z-1\rvert$ et $\lvert 2z-4i\rvert=2\lvert z-2i\rvert$. L'équation équivaut donc à $\lvert z-1\rvert=\lvert z-2i\rvert$.

**Étape 2 — Reconnaître la médiatrice.**
$M(z)$ est équidistant des points $A(1)$ et $B(2i)$ : $\mathcal{E}$ est la médiatrice du segment $[AB]$. Avec $z=x+iy$,
$$(x-1)^2+y^2=x^2+(y-2)^2.$$
En développant : $x^2-2x+1+y^2=x^2+y^2-4y+4$, d'où $-2x+1=-4y+4$ et $4y=2x+3$, soit $y=\dfrac{x}{2}+\dfrac{3}{4}$.

**Étape 3 — Trouver l'intersection avec l'axe des abscisses.**
L'axe des abscisses correspond à $y=0$. On résout $\dfrac{x}{2}+\dfrac{3}{4}=0$, d'où $\dfrac{x}{2}=-\dfrac{3}{4}$ et $x=-\dfrac{3}{2}=-1{,}5$.

> **Conclusion.** L'abscisse du point d'intersection est $\boxed{-1.5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$\lvert z-2\rvert$ est la distance de $M(z)$ au point d'affixe $2$ et $\lvert z+2i\rvert=\lvert z-(-2i)\rvert$ la distance au point d'affixe $-2i$. L'égalité définit la médiatrice du segment joignant ces deux points : A est vraie.

**Étape 2 — Vérifier B et C.**
$\lvert z-3i\rvert=0$ impose $z=3i$ : l'ensemble est le singleton formé du point d'affixe $3i$, B est vraie. Avec $z=x+iy$, $\operatorname{Re}((2+i)z)=2x-y$ ; la condition $2x-y=1$ est celle d'une droite, C est vraie.

**Étape 3 — Vérifier la proposition D.**
$\lvert z-1\rvert=\lvert z-2\rvert$ définit la médiatrice du segment joignant les points d'affixes $1$ et $2$, et non un cercle de diamètre $[AB]$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Poser l'équation du point fixe.**
On a $a=1+im$ et $b=2-i$. Comme $m\neq 0$, $a\neq 1$ et $1-a=-im\neq 0$. Le centre $\Omega(\omega)$ vérifie $\omega=a\omega+b$, donc
$$\omega=\frac{b}{1-a}=\frac{2-i}{-im}.$$

**Étape 2 — Calculer $\omega$ sous forme algébrique.**
En multipliant numérateur et dénominateur par $i$ :
$$\omega=\frac{i(2-i)}{m}=\frac{2i-i^2}{m}=\frac{1+2i}{m}=\frac{1}{m}+i\,\frac{2}{m}.$$

**Étape 3 — Lire la partie réelle.**
Comme $m$ est un réel non nul, $\operatorname{Re}(\omega)=\dfrac{1}{m}$. On vérifie pour $m=1$ : $\omega=1+2i$, de partie réelle $1=\dfrac{1}{1}$.

> **Conclusion.** La partie réelle de $\omega$ est $\boxed{\dfrac{1}{m}}$, soit [code]1/m[/code].`,
    r`**Étape 1 — Reconnaître une similitude directe.**
$f(z)=(1+i)z-2i$ avec $a=1+i\neq 0$ : $f$ est une similitude directe. Comme $a\neq 0$, elle transforme une droite en une droite.

**Étape 2 — Calculer les images de deux points de $\mathcal{D}$.**
La droite $\mathcal{D}$ d'équation $y=x$ passe par $O(0)$ et $C(1+i)$.
$$f(0)=-2i\qquad\text{et}\qquad f(1+i)=(1+i)^2-2i=2i-2i=0.$$
L'image de $\mathcal{D}$ est donc la droite passant par les points d'affixes $-2i$ et $0$.

**Étape 3 — Identifier cette droite.**
Ces deux points ont une abscisse nulle : la droite image est l'axe des ordonnées, d'équation $x=0$. On le vérifie directement : pour $z=t(1+i)$ avec $t\in\mathbb{R}$, $f(z)=(1+i)^2t-2i=2i(t-1)$, qui est bien imaginaire pur. Les autres propositions décrivent de mauvaises droites.

> **Conclusion.** La bonne réponse est la proposition B : « la droite d'équation $x=0$ ».`,
    r`**Étape 1 — Calculer les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$.**
On a $z_B-z_A=(3+2i)-(2+i)=1+i$ et $z_C-z_A=(1+2i)-(2+i)=-1+i$.

**Étape 2 — Calculer le quotient $Q=\dfrac{z_C-z_A}{z_B-z_A}$.**
$$Q=\frac{-1+i}{1+i}=\frac{(-1+i)(1-i)}{(1+i)(1-i)}=\frac{-1+i+i-i^2}{2}=\frac{2i}{2}=i.$$
Ainsi $\lvert Q\rvert=1$, donc $AC=AB$, et $\arg(Q)=\dfrac{\pi}{2}$, donc $\widehat{BAC}=\dfrac{\pi}{2}$ : le triangle $ABC$ est rectangle et isocèle en $A$.

**Étape 3 — Calculer l'aire.**
$AB=\lvert 1+i\rvert=\sqrt{2}$, donc $AC=\sqrt{2}$. L'aire du triangle rectangle isocèle en $A$ vaut
$$\mathcal{A}=\frac{AB\times AC}{2}=\frac{\sqrt{2}\times\sqrt{2}}{2}=\frac{2}{2}=1.$$

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{1}$.`,
    r`**Étape 1 — Identifier la similitude et son centre.**
On a $a=1+i$ et $b=-4$, donc $\lvert a\rvert=\sqrt{2}$ et $\arg(a)=\dfrac{\pi}{4}$. Le centre vérifie
$$\omega=\frac{b}{1-a}=\frac{-4}{-i}=-4i.$$
Ainsi $f(z)+4i=(1+i)(z+4i)$ : $f$ est la similitude directe de centre $\Omega(-4i)$, de rapport $\sqrt{2}$ et d'angle $\dfrac{\pi}{4}$. A est vraie ; comme $\lvert a\rvert\neq 1$, ce n'est pas une rotation, B est fausse.

**Étape 2 — Vérifier les propositions C et D.**
L'image du cercle de centre $O$ et de rayon $2$ est le cercle de centre $f(0)=-4$ et de rayon $2\sqrt{2}$ : C est vraie. Le point fixe de $f$ est son centre $\Omega(-4i)$, unique : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Calculer l'affixe du centre.**
On a $a=1+im$ et $b=1+2i$. Comme $m\neq 0$, $a\neq 1$ et $1-a=-im$. Le centre $\Omega_m$ a pour affixe
$$\omega=\frac{b}{1-a}=\frac{1+2i}{-im}=\frac{i(1+2i)}{m}=\frac{-2+i}{m}.$$

**Étape 2 — Calculer $O\Omega_m^2$.**
On a $O\Omega_m^2=\lvert\omega\rvert^2$. Pour $m$ réel non nul,
$$\lvert -2+i\rvert^2=(-2)^2+1^2=5,$$
donc $\lvert\omega\rvert^2=\dfrac{\lvert -2+i\rvert^2}{m^2}=\dfrac{5}{m^2}$.

**Étape 3 — Vérifier.**
Pour $m=2$, $\omega=\dfrac{-2+i}{2}=-1+\dfrac{i}{2}$, donc $O\Omega_m^2=1+\dfrac14=\dfrac54$, ce qui correspond à $\dfrac{5}{2^2}=\dfrac54$.

> **Conclusion.** On obtient $O\Omega_m^2=\boxed{\dfrac{5}{m^2}}$, soit [code]5/m^2[/code].`,
    r`**Étape 1 — Calculer l'affixe du centre $\Omega$.**
On a $a=1+im$ et $b=3-i$. Pour $m\neq 0$, $1-a=-im\neq 0$, donc
$$\omega=\frac{b}{1-a}=\frac{3-i}{-im}=\frac{i(3-i)}{m}=\frac{1+3i}{m}.$$

**Étape 2 — Calculer le module de $\omega$.**
$\lvert\omega\rvert=\dfrac{\lvert 1+3i\rvert}{\lvert m\rvert}=\dfrac{\sqrt{1^2+3^2}}{\lvert m\rvert}=\dfrac{\sqrt{10}}{\lvert m\rvert}$.

**Étape 3 — Imposer $\lvert\omega\rvert=1$.**
$\Omega$ appartient au cercle unité si et seulement si $\dfrac{\sqrt{10}}{\lvert m\rvert}=1$, soit $\lvert m\rvert=\sqrt{10}$, c'est-à-dire $m=\sqrt{10}$ ou $m=-\sqrt{10}$. La proposition A omet la solution négative ; B confond $\sqrt{10}$ et $10$ ; D utilise $\sqrt{5}$ au lieu de $\sqrt{10}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $m=\pm\sqrt{10}$ ».`,
    r`**Étape 1 — Factoriser $f(z)$.**
On développe $(1+i)(z-2i)=(1+i)z-2i-2i^2=(1+i)z+2-2i=f(z)$. Ainsi $f(z)=(1+i)(z-2i)$.

**Étape 2 — Traduire la condition $\lvert f(z)\rvert=2$.**
Comme $\lvert 1+i\rvert=\sqrt{2}$, $\lvert f(z)\rvert=\sqrt{2}\,\lvert z-2i\rvert$. L'équation devient $\sqrt{2}\,\lvert z-2i\rvert=2$, soit $\lvert z-2i\rvert=\dfrac{2}{\sqrt{2}}=\sqrt{2}$. L'ensemble $\mathcal{E}$ est le cercle de centre $A(2i)$ et de rayon $\sqrt{2}$.

**Étape 3 — Éliminer les autres propositions.**
Le rapport de $f$ est $\sqrt{2}\neq 1$, donc $f$ n'est pas une rotation : A est fausse. Le centre de $f$ est $\omega=\dfrac{2-2i}{-i}=2+2i$, distinct de $2i$ : B est fausse. C oublie de diviser par $\sqrt{2}$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « L'ensemble $\mathcal{E}$ est le cercle de centre $A(2i)$ et de rayon $\sqrt{2}$ ».`,
    r`**Étape 1 — Factoriser par $1+i$.**
On a
$$(1+i)z-3+i=(1+i)\left(z-\frac{3-i}{1+i}\right).$$
Or $\dfrac{3-i}{1+i}=\dfrac{(3-i)(1-i)}{2}=\dfrac{3-3i-i-1}{2}=\dfrac{2-4i}{2}=1-2i$. Donc
$$\lvert (1+i)z-3+i\rvert=\sqrt{2}\,\lvert z-(1-2i)\rvert.$$

**Étape 2 — Traduire l'égalité et élever au carré.**
L'équation devient $\sqrt{2}\,\lvert z-(1-2i)\rvert=\lvert z-1\rvert$. En élevant au carré :
$$2\big((x-1)^2+(y+2)^2\big)=(x-1)^2+y^2.$$
En développant : $2(x-1)^2+2y^2+8y+8=(x-1)^2+y^2$, soit $(x-1)^2+y^2+8y+8=0$.

**Étape 3 — Reconnaître le cercle et calculer $R^2$.**
On complète le carré : $y^2+8y=(y+4)^2-16$, d'où $(x-1)^2+(y+4)^2=8$. L'ensemble $\mathcal{E}$ est le cercle de centre $1-4i$ et de rayon $R=\sqrt{8}=2\sqrt{2}$. Ainsi $R^2=8$.

> **Conclusion.** On obtient $R^2=\boxed{8}$.`,
  ],
  "exp-complexes-geometrie-p10-s4": [
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $z'=2z+3$, on a $a=2$ et $b=3$. Comme $a\neq1$, l'application est une similitude directe de centre
$$\omega=\frac{b}{1-a}.$$

**Étape 2 — Calculer le centre.**
On obtient
$$\omega=\frac{3}{1-2}=\frac{3}{-1}=-3.$$
Le rapport vaut $\lvert a\rvert=2$ et $a$ est réel positif, donc l'angle est $0$ : c'est une homothétie de rapport $2$ et de centre d'affixe $-3$.

**Étape 3 — Choisir la proposition.**
La proposition C est correcte. La proposition A omet que $a\neq1$, la proposition B a un signe faux sur le centre et la proposition D parle d'une rotation alors que le rapport n'est pas $1$.

> **Conclusion.** La bonne réponse est la proposition C : « une homothétie de rapport $2$ et de centre d'affixe $-3$ ».`,
    r`**Étape 1 — Identifier le coefficient $a$.**
Pour $z'=(3-4i)z+2$, le coefficient devant $z$ est $a=3-4i$. Le rapport de la similitude directe est $\lvert a\rvert$.

**Étape 2 — Calculer le module.**
On a
$$\lvert 3-4i\rvert=\sqrt{3^2+(-4)^2}=\sqrt{9+16}=\sqrt{25}=5.$$

**Étape 3 — Conclure.**
Le rapport de la similitude est donc $5$. L'angle est $\arg(3-4i)$ et le centre vaut $\frac{2}{1-(3-4i)}=-\frac{2}{2-4i}$, mais seul le rapport est demandé.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Identifier le coefficient.**
La transformation $z'=(1+i)z+2$ est de la forme $z'=az+b$ avec $a=1+i\neq0$. C'est donc une similitude directe.

**Étape 2 — Calculer le rapport.**
Le rapport vaut
$$\lvert a\rvert=\lvert1+i\rvert=\sqrt{1^2+1^2}=\sqrt2.$$

**Étape 3 — Conclure.**
La similitude a bien pour rapport $\sqrt2$. Son angle est $\arg(1+i)=\frac{\pi}{4}$ et son centre vaut $\frac{2}{1-(1+i)}=\frac{2}{-i}=2i$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $s(0)$.**
On remplace $z$ par $0$ dans $s(z)=(1+i)z+1-i$ :
$$s(0)=(1+i)\times0+1-i=1-i.$$

**Étape 2 — Lire la partie réelle.**
Le nombre $s(0)=1-i$ a pour partie réelle $1$ et pour partie imaginaire $-1$. La partie réelle demandée est donc $1$.

**Étape 3 — Vérifier.**
On peut contrôler que $s(0)=1-i$ est bien l'image de l'origine $O$ par la similitude. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les cas $a=1$.**
Si $a=1$ et $b\neq0$, alors $z'=z+b$ : c'est la translation de vecteur d'affixe $b$. La proposition A est vraie. Si $a=1$ et $b=0$, alors $z'=z$ : c'est l'identité. La proposition B est vraie.

**Étape 2 — Vérifier le centre pour $a\neq1$.**
Un point fixe $\omega$ vérifie $\omega=a\omega+b$, soit $(1-a)\omega=b$. Comme $a\neq1$, on obtient $\omega=\frac{b}{1-a}$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Si $a\in\mathbb{R}^*$ et $a\neq1$, alors $\arg(a)\equiv0\pmod{2\pi}$ ou $\pi$, et $\lvert a\rvert\neq1$ en général : l'application est une homothétie de rapport $a$, pas une rotation. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $a=1$ et $b\neq0$, c'est une translation », la proposition B : « si $a=1$ et $b=0$, c'est l'identité » et la proposition C : « si $a\neq1$, le centre a pour affixe $\omega=\frac{b}{1-a}$ ».`,
    r`**Étape 1 — Écrire $a$ en forme trigonométrique.**
Pour $z'=(1+i)z$, on a $a=1+i$ et $b=0$. Or
$$\lvert1+i\rvert=\sqrt2,\qquad \arg(1+i)=\frac{\pi}{4},$$
donc $1+i=\sqrt2e^{i\frac{\pi}{4}}$.

**Étape 2 — Identifier la transformation.**
Le coefficient $a$ n'est pas réel : l'application n'est ni une translation ni une homothétie. Son rapport est $\sqrt2$, son angle est $\frac{\pi}{4}$ et son centre est le point fixe $\omega=\frac{0}{1-a}=0$. C'est la similitude directe de centre $O$, de rapport $\sqrt2$ et d'angle $\frac{\pi}{4}$.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B omet le rapport $\sqrt2$, la proposition C omet la rotation d'angle $\frac{\pi}{4}$ et la proposition D est fausse car $b=0$.

> **Conclusion.** La bonne réponse est la proposition A : « une similitude directe de centre $O$, de rapport $\sqrt2$ et d'angle $\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Composer les deux translations.**
On a $s_1(z)=z+2-i$ et $s_2(z)=z-1+3i$. Donc
$$s_2\circ s_1(z)=s_2(z+2-i)=(z+2-i)-1+3i=z+1+2i.$$

**Étape 2 — Identifier le vecteur.**
La composée est la translation de vecteur d'affixe $1+2i$. Sa partie imaginaire vaut $2$.

**Étape 3 — Vérifier.**
La composée de deux translations de vecteurs d'affixes $u$ et $v$ est la translation de vecteur $u+v$. Ici $u=2-i$ et $v=-1+3i$, donc $u+v=1+2i$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Composer deux similitudes directes.**
Soient $s_1(z)=a_1z+b_1$ et $s_2(z)=a_2z+b_2$ de rapports respectifs $k_1=\lvert a_1\rvert$ et $k_2=\lvert a_2\rvert$. Alors
$$s_2\circ s_1(z)=a_2(a_1z+b_1)+b_2=a_2a_1z+a_2b_1+b_2.$$

**Étape 2 — Calculer le rapport.**
Le rapport de la composée est
$$\lvert a_2a_1\rvert=\lvert a_2\rvert\times\lvert a_1\rvert=k_2k_1=k_1k_2.$$

**Étape 3 — Conclure.**
Le rapport de la composée est bien le produit des rapports. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule du centre.**
Pour $s(z)=(2+i)z-2i$, on a $a=2+i$ et $b=-2i$. Comme $a\neq1$, le centre a pour affixe
$$\omega=\frac{b}{1-a}=\frac{-2i}{1-(2+i)}=\frac{-2i}{-1-i}.$$

**Étape 2 — Calculer.**
En simplifiant,
$$\omega=\frac{2i}{1+i}=\frac{2i(1-i)}{(1+i)(1-i)}=\frac{2i-2i^2}{2}=\frac{2+2i}{2}=1+i.$$

**Étape 3 — Lire la partie réelle.**
Le centre est $\Omega(1+i)$ : sa partie réelle vaut $1$. On vérifie que $s(1+i)=(2+i)(1+i)-2i=(1+3i)-2i=1+i$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la formule de composition.**
On a $s_2\circ s_1(z)=a_2(a_1z+b_1)+b_2=a_2a_1z+a_2b_1+b_2$. La proposition A est vraie. Le coefficient de $z$ est $a_2a_1$, donc le rapport est $\lvert a_2a_1\rvert$ : la proposition B est vraie.

**Étape 2 — Vérifier l'angle.**
L'angle de la composée est $\arg(a_2a_1)$. Par additivité des arguments des nombres non nuls, $\arg(a_2a_1)\equiv\arg(a_2)+\arg(a_1)\pmod{2\pi}$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D échange l'ordre de composition : elle utilise $a_1b_2+b_1$ au lieu de $a_2b_1+b_2$. Par exemple avec $s_1(z)=z+1$ et $s_2(z)=2z$, on a $s_2\circ s_1(z)=2z+2$ et non $2z+1$. La proposition D est fausse. Les formules correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $s_2\circ s_1(z)=a_2a_1z+a_2b_1+b_2$ », la proposition B : « le rapport de $s_2\circ s_1$ vaut $\lvert a_2a_1\rvert$ » et la proposition C : « l'angle de $s_2\circ s_1$ vérifie $\theta\equiv\arg(a_2)+\arg(a_1)\pmod{2\pi}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $s(z)=(1+i)z+1-i$, on a $a=1+i\neq1$ et $b=1-i$. Le centre est
$$\omega=\frac{b}{1-a}.$$

**Étape 2 — Calculer.**
On obtient
$$\omega=\frac{1-i}{1-(1+i)}=\frac{1-i}{-i}=(1-i)\times i=i-i^2=1+i.$$
Le centre a donc pour affixe $1+i$.

**Étape 3 — Choisir la proposition.**
La proposition B correspond au centre $1+i$. La proposition A est l'image de $O$, la proposition C est l'opposé et la proposition D ne convient pas.

> **Conclusion.** La bonne réponse est la proposition B : « $1+i$ ».`,
    r`**Étape 1 — Identifier le coefficient $a$.**
La similitude $z'=(1+i\sqrt3)z+4$ a pour coefficient $a=1+i\sqrt3$. Son rapport vaut $\lvert a\rvert$.

**Étape 2 — Calculer le module.**
On a
$$\lvert 1+i\sqrt3\rvert=\sqrt{1^2+(\sqrt3)^2}=\sqrt{1+3}=\sqrt4=2.$$

**Étape 3 — Conclure.**
Le rapport est $2$. On peut aussi noter que $1+i\sqrt3=2e^{i\frac{\pi}{3}}$ : l'angle de la similitude vaut $\frac{\pi}{3}$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le critère.**
La transformation $z'=az+b$ avec $a\neq0$ est une rotation si et seulement si $\lvert a\rvert=1$ et $a\neq1$.

**Étape 2 — Calculer le module de $a$.**
Ici $a=3-4i$, donc
$$\lvert a\rvert=\sqrt{3^2+(-4)^2}=\sqrt{9+16}=5.$$

**Étape 3 — Conclure.**
Comme $\lvert a\rvert=5\neq1$, la transformation n'est pas une rotation : c'est une similitude directe de rapport $5$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Identifier l'angle.**
Pour $z'=(1+i)z+3$, on a $a=1+i$. L'angle de la similitude directe est $\arg(a)$.

**Étape 2 — Calculer l'argument.**
On a $1+i=\sqrt2\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=\sqrt2e^{i\frac{\pi}{4}}$. Donc
$$\arg(1+i)=\frac{\pi}{4}.$$

**Étape 3 — Convertir en degrés.**
L'angle vaut $\frac{\pi}{4}$ radians, soit $\frac{180}{4}=45$ degrés.

> **Conclusion.** La valeur cherchée est $\boxed{45}$.`,
    r`**Étape 1 — Calculer rapport et angle.**
Pour $s(z)=(2+2i)z-1-2i$, on a $a=2+2i$. Or
$$\lvert2+2i\rvert=\sqrt{4+4}=2\sqrt2,\qquad 2+2i=2\sqrt2e^{i\frac{\pi}{4}}.$$
Le rapport vaut donc $2\sqrt2$ et l'angle vaut $\frac{\pi}{4}$ : les propositions A et B sont vraies.

**Étape 2 — Calculer le centre.**
Le centre vaut
$$\omega=\frac{b}{1-a}=\frac{-1-2i}{1-(2+2i)}=\frac{-1-2i}{-1-2i}=1.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Une rotation a pour rapport $1$. Ici le rapport vaut $2\sqrt2\neq1$ : $s$ n'est pas une rotation. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « son rapport vaut $2\sqrt2$ », la proposition B : « son angle vaut $\frac{\pi}{4}$ » et la proposition C : « son centre a pour affixe $1$ ».`,
    r`**Étape 1 — Écrire les deux rotations.**
La rotation $r_1$ de centre $O$ et d'angle $\frac{\pi}{2}$ a pour écriture $r_1(z)=e^{i\frac{\pi}{2}}z=iz$. La rotation $r_2$ de centre $A(1)$ et d'angle $\frac{\pi}{2}$ vérifie
$$r_2(z)-1=i(z-1),\qquad\text{donc}\qquad r_2(z)=iz+1-i.$$

**Étape 2 — Composer.**
On obtient
$$r_2\circ r_1(z)=i(iz)+1-i=iz\cdot i+1-i=-z+1-i,$$
car $i^2=-1$. C'est une application $z'=az+b$ avec $a=-1$ et $b=1-i$.

**Étape 3 — Identifier la nature.**
Comme $\lvert a\rvert=1$ et $a\neq1$, c'est une rotation d'angle $\arg(-1)\equiv\pi\pmod{2\pi}$. Son centre a pour affixe
$$\omega=\frac{1-i}{1-(-1)}=\frac{1-i}{2}.$$
La proposition D est correcte. Les propositions A, B et C ne correspondent pas à cette composée.

> **Conclusion.** La bonne réponse est la proposition D : « une rotation d'angle $\pi$ et de centre d'affixe $\frac{1-i}{2}$ ».`,
    r`**Étape 1 — Exprimer le coefficient $a$.**
Toute similitude directe s'écrit $s(z)=az+b$ avec $a\neq0$. On a donc
$$s(1)-s(0)=a\times(1-0)=a.$$

**Étape 2 — Calculer $a$.**
Avec les données,
$$a=(4+5i)-(1+i)=3+4i.$$
Le rapport de $s$ vaut donc $\lvert a\rvert$.

**Étape 3 — Calculer le module.**
On a
$$\lvert3+4i\rvert=\sqrt{3^2+4^2}=\sqrt{9+16}=5.$$
Le rapport est bien $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Analyser l'écriture $z'=a\overline{z}+b$.**
La présence du conjugué $\overline{z}$ signifie que l'on compose une similitude directe avec la réflexion d'axe réel, qui renverse les angles orientés. L'application est donc une similitude indirecte.

**Étape 2 — Étudier les distances.**
Soient $M(z)$ et $N(w)$ deux points d'images $M'(z')$ et $N'(w')$. Alors
$$z'-w'=a(\overline{z}-\overline{w})=a\overline{(z-w)}.$$
Donc $\lvert z'-w'\rvert=\lvert a\rvert\times\lvert z-w\rvert$ : les distances sont multipliées par $\lvert a\rvert$.

**Étape 3 — Conclure.**
La similitude indirecte multiplie les distances par $\lvert a\rvert$ et renverse les angles orientés. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les deux premières applications.**
$z'=(1+i)z+2-i$ est de la forme $az+b$ avec $a=1+i\neq0$ : c'est une similitude directe, donc la proposition A est vraie. $z'=3z-5$ est aussi de la forme $az+b$ avec $a=3\neq0$ : c'est une similitude directe (une homothétie), donc la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
$z'=i\overline{z}+1$ fait intervenir $\overline{z}$ : c'est une similitude indirecte, pas une similitude directe. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
$z'=e^{i\frac{\pi}{3}}z$ est de la forme $az+b$ avec $a=e^{i\frac{\pi}{3}}\neq0$ et $b=0$ : c'est une similitude directe (une rotation). La proposition D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z'=(1+i)z+2-i$ », la proposition B : « $z'=3z-5$ » et la proposition D : « $z'=e^{i\frac{\pi}{3}}z$ ».`,
    r`**Étape 1 — Écrire la forme centrée.**
Une similitude directe de centre $\Omega(\omega)$, de rapport $k$ et d'angle $\alpha$ vérifie
$$s(z)-\omega=ke^{i\alpha}(z-\omega).$$
Ici $\omega=1$, $k=2$ et $\alpha=\frac{\pi}{2}$, donc $ke^{i\alpha}=2i$ et
$$s(z)-1=2i(z-1).$$

**Étape 2 — Calculer $s(1+i)$.**
Pour $z=1+i$, on a $z-1=i$, donc
$$s(1+i)-1=2i\times i=2i^2=-2.$$
Ainsi $s(1+i)=-2+1=-1$.

**Étape 3 — Lire la partie réelle.**
Le nombre $s(1+i)=-1$ est réel, de partie réelle $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
  ],
  "exp-complexes-geometrie-p10-s5": [
    r`**Étape 1 — Identifier $A$, $B$ et $k$.**
L'équation $\lvert z\rvert=2\lvert z-3\rvert$ s'écrit $\lvert z-0\rvert=2\lvert z-3\rvert$ : on a $a=0$, $b=3$ et $k=2$.

**Étape 2 — Appliquer la formule du centre.**
Le centre a pour affixe
$$\omega=\frac{a-k^2b}{1-k^2}=\frac{0-4\times3}{1-4}=\frac{-12}{-3}=4.$$

**Étape 3 — Choisir la proposition.**
L'abscisse du centre vaut $4$, ce qui correspond à la proposition B. Le rayon vaut $R=\frac{2\lvert0-3\rvert}{3}=2$ : le cercle a pour centre $4$ et pour rayon $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
L'équation $\lvert z\rvert=3\lvert z-2\rvert$ s'écrit $\lvert z-0\rvert=3\lvert z-2\rvert$, donc $a=0$, $b=2$ et $k=3$.

**Étape 2 — Appliquer la formule du rayon.**
Le rayon du cercle d'Apollonius vaut
$$R=\frac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}=\frac{3\times\lvert0-2\rvert}{\lvert1-9\rvert}=\frac{3\times2}{8}=\frac{6}{8}=\frac34=0{,}75.$$

**Étape 3 — Vérifier.**
Le centre vaut $\omega=\frac{0-9\times2}{1-9}=\frac{-18}{-8}=\frac94$. Le rayon $\frac34$ est bien tel que le cercle ne passe ni par $A$ ni par $B$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Poser $z=x+iy$.**
L'équation $\lvert z\rvert=2\lvert z-1\rvert$ équivaut, en élevant au carré, à
$$x^2+y^2=4\big((x-1)^2+y^2\big).$$

**Étape 2 — Développer et réduire.**
On obtient
$$x^2+y^2=4x^2-8x+4+4y^2,$$
soit
$$3x^2-8x+3y^2+4=0.$$
En divisant par $3$ et en complétant le carré,
$$x^2-\frac83x+y^2+\frac43=0,\qquad \left(x-\frac43\right)^2+y^2=\frac{16}{9}-\frac43=\frac49.$$

**Étape 3 — Conclure.**
On reconnaît le cercle de centre $\frac43$ et de rayon $\frac23$. C'est bien un cercle, donc l'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier les paramètres.**
L'équation $\lvert z+1\rvert=2\lvert z-2\rvert$ s'écrit $\lvert z-(-1)\rvert=2\lvert z-2\rvert$ : donc $a=-1$, $b=2$ et $k=2$.

**Étape 2 — Calculer le rayon.**
On applique
$$R=\frac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}=\frac{2\times\lvert-1-2\rvert}{\lvert1-4\rvert}=\frac{2\times3}{3}=2.$$

**Étape 3 — Vérifier avec le centre.**
Le centre vaut $\omega=\frac{-1-4\times2}{1-4}=\frac{-9}{-3}=3$. Le cercle a pour centre $3$ et pour rayon $2$ ; il passe par $1$ et par $5$. On vérifie que $A(-1)$ et $B(2)$ ne sont pas sur le cercle.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les formules du cours.**
En élevant au carré $\lvert z-a\rvert=k\lvert z-b\rvert$ et en regroupant, on obtient le cercle de centre $\omega=\frac{a-k^2b}{1-k^2}$ et de rayon $R=\frac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}$. Les propositions A et B sont vraies.

**Étape 2 — Justifier que $E$ est un cercle.**
Comme $k\neq1$, le coefficient $1-k^2$ est non nul et le rayon $R$ est strictement positif car $a\neq b$ et $k>0$. L'ensemble $E$ est donc bien un cercle : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Si $k=1$, l'équation $\lvert z-a\rvert=\lvert z-b\rvert$ caractérise la médiatrice du segment $[AB]$, qui est une droite, pas un cercle. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le centre de $E$ a pour affixe $\omega=\frac{a-k^2b}{1-k^2}$ », la proposition B : « le rayon de $E$ vaut $R=\frac{k\lvert a-b\rvert}{\lvert 1-k^2\rvert}$ » et la proposition C : « $E$ est un cercle ».`,
    r`**Étape 1 — Identifier $a$, $b$ et $k$.**
L'équation $\lvert z-1\rvert=2\lvert z-4\rvert$ est de la forme $\lvert z-a\rvert=k\lvert z-b\rvert$ avec $a=1$, $b=4$ et $k=2$.

**Étape 2 — Calculer le centre.**
On a
$$\omega=\frac{a-k^2b}{1-k^2}=\frac{1-4\times4}{1-4}=\frac{1-16}{-3}=\frac{-15}{-3}=5.$$

**Étape 3 — Choisir la proposition.**
L'affixe du centre est $5$, ce qui correspond à la proposition A. Le rayon vaut $\frac{2\times3}{3}=2$. Les autres propositions ne donnent pas le centre.

> **Conclusion.** La bonne réponse est la proposition A : « $5$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
L'équation $\lvert z-4\rvert=2\lvert z-1\rvert$ s'écrit $\lvert z-4\rvert=2\lvert z-1\rvert$ : on a $a=4$, $b=1$ et $k=2$. Attention, le rôle de $A$ et $B$ est inversé par rapport à l'équation $\lvert z-1\rvert=2\lvert z-4\rvert$.

**Étape 2 — Calculer le centre.**
Ainsi
$$\omega=\frac{a-k^2b}{1-k^2}=\frac{4-4\times1}{1-4}=\frac{0}{-3}=0.$$

**Étape 3 — Vérifier.**
Le centre est l'origine $O$. Le rayon vaut $R=\frac{2\lvert4-1\rvert}{3}=2$. Le cercle est donc centré en $0$ et a pour rayon $2$. L'abscisse demandée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Exprimer le centre.**
Le centre du cercle d'équation $\lvert z-a\rvert=k\lvert z-b\rvert$ a pour affixe
$$\omega=\frac{a-k^2b}{1-k^2}=\frac{1}{1-k^2}\,a-\frac{k^2}{1-k^2}\,b.$$

**Étape 2 — Interpréter géométriquement.**
Cette écriture montre que $\omega$ est une combinaison linéaire à coefficients réels de $a$ et $b$, avec somme des coefficients
$$\frac{1}{1-k^2}-\frac{k^2}{1-k^2}=\frac{1-k^2}{1-k^2}=1.$$
Le point d'affixe $\omega$ est donc le barycentre de $A$ et $B$ affectés de coefficients réels. Il appartient à la droite $(AB)$.

**Étape 3 — Conclure.**
Le centre est bien aligné avec $A$ et $B$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier les données.**
Le centre est $\omega=\frac92$ et le point $B$ a pour affixe $4$. La distance entre le centre et $B$ est
$$\lvert\omega-4\rvert=\left\lvert\frac92-4\right\rvert.$$

**Étape 2 — Calculer.**
On a $\frac92-4=\frac92-\frac82=\frac12$, donc
$$\lvert\omega-4\rvert=\frac12=0{,}5.$$

**Étape 3 — Vérifier avec la formule générale.**
Le centre vaut $\omega=\frac{0-9\times4}{1-9}=\frac{-36}{-8}=\frac92$ et le rayon vaut $\frac{3\times4}{8}=\frac32$. La distance du centre à $B$ vaut $0{,}5$ ; on a $R-\omega B=1{,}5-0{,}5=1$, ce qui est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer centre et rayon.**
Pour $\lvert z-1\rvert=2\lvert z-4\rvert$, on a $a=1$, $b=4$, $k=2$. Donc
$$\omega=\frac{1-16}{1-4}=5,\qquad R=\frac{2\lvert1-4\rvert}{\lvert1-4\rvert}=2.$$
Les propositions A et B sont vraies.

**Étape 2 — Tester le point d'affixe $3$.**
Le point $M(3)$ appartient au cercle si et seulement si $\lvert3-5\rvert=2$. Or $\lvert3-5\rvert=2$, donc $M(3)$ appartient à $E$. On peut aussi vérifier dans l'équation initiale : $\lvert3-1\rvert=2$ et $2\lvert3-4\rvert=2$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $z=1$, on a $\lvert1-1\rvert=0$ et $2\lvert1-4\rvert=6$ : l'égalité est fausse. Le point $A(1)$ n'appartient pas à $E$ (ce qui est normal car $k\neq1$). La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le centre de $E$ a pour affixe $5$ », la proposition B : « le rayon de $E$ vaut $2$ » et la proposition C : « le point d'affixe $3$ appartient à $E$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
L'équation $\lvert z+2\rvert=3\lvert z-2\rvert$ s'écrit $\lvert z-(-2)\rvert=3\lvert z-2\rvert$ : on a $a=-2$, $b=2$ et $k=3$.

**Étape 2 — Calculer le rayon.**
On obtient
$$R=\frac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}=\frac{3\times\lvert-2-2\rvert}{\lvert1-9\rvert}=\frac{3\times4}{8}=\frac{12}{8}=\frac32.$$

**Étape 3 — Choisir la proposition.**
Le rayon vaut $\frac32$, ce qui correspond à la proposition C. Le centre vaut $\frac{-2-9\times2}{1-9}=\frac{-20}{-8}=\frac52$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac32$ ».`,
    r`**Étape 1 — Identifier $a$, $b$ et $k$.**
L'équation $\lvert z\rvert=3\lvert z-8\rvert$ est de la forme $\lvert z-0\rvert=3\lvert z-8\rvert$, donc $a=0$, $b=8$ et $k=3$.

**Étape 2 — Appliquer la formule du rayon.**
On a
$$R=\frac{3\times\lvert0-8\rvert}{\lvert1-9\rvert}=\frac{3\times8}{8}=3.$$

**Étape 3 — Vérifier avec le centre.**
Le centre vaut $\omega=\frac{0-9\times8}{1-9}=\frac{-72}{-8}=9$. Le cercle a pour centre $9$ et pour rayon $3$ : il passe par $6$ et $12$. On vérifie que $8$ n'est pas sur le cercle.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Reconnaître le cas $k=1$.**
L'équation $\lvert z\rvert=\lvert z-1\rvert$ s'écrit $\lvert z-0\rvert=1\times\lvert z-1\rvert$ : c'est le cas $k=1$.

**Étape 2 — Interpréter géométriquement.**
Elle signifie que la distance de $M(z)$ à $O$ est égale à la distance de $M(z)$ à $I(1)$. L'ensemble des points équidistants de $O$ et de $I$ est la médiatrice du segment $[OI]$.

**Étape 3 — Conclure.**
Cet ensemble est la droite d'équation $x=\frac12$, et non un cercle. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer le centre du premier cercle.**
Pour $\lvert z\rvert=2\lvert z-3\rvert$, on a $a=0$, $b=3$, $k=2$, donc
$$\omega_1=\frac{0-4\times3}{1-4}=\frac{-12}{-3}=4.$$

**Étape 2 — Calculer le centre du second cercle.**
Pour $\lvert z\rvert=3\lvert z-8\rvert$, on a $a=0$, $b=8$, $k=3$, donc
$$\omega_2=\frac{0-9\times8}{1-9}=\frac{-72}{-8}=9.$$

**Étape 3 — Calculer la distance.**
La distance entre les centres vaut
$$\lvert\omega_2-\omega_1\rvert=\lvert9-4\rvert=5.$$

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer centre et rayon.**
Pour $\lvert z+2\rvert=3\lvert z-2\rvert$, on a $a=-2$, $b=2$, $k=3$. Donc
$$\omega=\frac{-2-9\times2}{1-9}=\frac{-20}{-8}=\frac52,\qquad R=\frac{3\times4}{8}=\frac32.$$
Les propositions A et B sont vraies.

**Étape 2 — Tester le point d'affixe $1$.**
On a $\lvert1+2\rvert=3$ et $3\lvert1-2\rvert=3\times1=3$. L'égalité est vérifiée, donc le point d'affixe $1$ appartient à $E$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $z=2$, on a $\lvert2+2\rvert=4$ et $3\lvert2-2\rvert=0$. L'égalité $4=0$ est fausse : le point $B(2)$ n'appartient pas à $E$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le centre de $E$ a pour affixe $\frac52$ », la proposition B : « le rayon de $E$ vaut $\frac32$ » et la proposition C : « le point d'affixe $1$ appartient à $E$ ».`,
    r`**Étape 1 — Mettre l'équation sous forme d'Apollonius.**
On a $\lvert2z-1\rvert=\lvert z+2\rvert$. Or $2z-1=2\left(z-\frac12\right)$, donc $\lvert2z-1\rvert=2\left\lvert z-\frac12\right\rvert$. L'équation devient
$$\left\lvert z-\frac12\right\rvert=\frac12\lvert z+2\rvert.$$

**Étape 2 — Identifier les paramètres.**
On a donc $a=\frac12$, $b=-2$ et $k=\frac12$. Le centre vaut
$$\omega=\frac{a-k^2b}{1-k^2}=\frac{\frac12-\frac14\times(-2)}{1-\frac14}=\frac{\frac12+\frac12}{\frac34}=\frac{1}{\frac34}=\frac43.$$

**Étape 3 — Choisir la proposition.**
La proposition D correspond à $\frac43$. Les autres valeurs sont fausses. Le rayon vaut quant à lui $\frac{\frac12\times\frac52}{\frac34}=\frac53$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac43$ ».`,
    r`**Étape 1 — Écrire la condition sur le centre.**
Pour $\lvert z\rvert=3\lvert z-b\rvert$, on a $a=0$, $k=3$, donc le centre vaut
$$\omega=\frac{0-3^2b}{1-3^2}=\frac{-9b}{-8}=\frac{9b}{8}.$$

**Étape 2 — Imposer $\omega=9$.**
On veut $\frac{9b}{8}=9$, donc
$$9b=72,\qquad b=8.$$

**Étape 3 — Vérifier.**
Pour $b=8$, le centre vaut bien $9$ et le rayon vaut $R=\frac{3\times8}{8}=3$. L'ensemble est le cercle de centre $9$ et de rayon $3$. La valeur trouvée est $b=8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Tester le point $A(a)$.**
Pour $z=a$, le premier membre vaut $\lvert a-a\rvert=0$. Le second membre vaut $k\lvert a-b\rvert$. Comme $a\neq b$ et $k>0$, on a $k\lvert a-b\rvert>0$.

**Étape 2 — Tester le point $B(b)$.**
Pour $z=b$, le premier membre vaut $\lvert b-a\rvert>0$ et le second vaut $k\lvert b-b\rvert=0$. L'égalité est encore fausse.

**Étape 3 — Conclure.**
Aucun des points $A$ et $B$ n'appartient à l'ensemble : le cercle d'Apollonius ne passe par aucune des deux extrémités du segment. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Mettre l'équation sous forme d'Apollonius.**
L'équation est $\lvert z-3\rvert=\frac12\lvert z+1\rvert=\frac12\lvert z-(-1)\rvert$. On a donc $a=3$, $b=-1$ et $k=\frac12$.

**Étape 2 — Calculer centre et rayon.**
Le centre vaut
$$\omega=\frac{a-k^2b}{1-k^2}=\frac{3-\frac14\times(-1)}{1-\frac14}=\frac{3+\frac14}{\frac34}=\frac{\frac{13}{4}}{\frac34}=\frac{13}{3}.$$
Le rayon vaut
$$R=\frac{\frac12\times\lvert3-(-1)\rvert}{\frac34}=\frac{\frac12\times4}{\frac34}=\frac{2}{\frac34}=\frac83.$$
Les propositions A, B et C sont donc vraies (avec le rayon strictement positif, $E$ est bien un cercle).

**Étape 3 — Réfuter la proposition D.**
Pour $z=3$, le premier membre vaut $0$ et le second vaut $\frac12\lvert3+1\rvert=2$. L'égalité $0=2$ est fausse : le point $A(3)$ n'appartient pas à $E$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le centre de $E$ a pour affixe $\frac{13}{3}$ », la proposition B : « le rayon de $E$ vaut $\frac83$ » et la proposition C : « $E$ est un cercle ».`,
    r`**Étape 1 — Déterminer centre et rayon du cercle.**
Pour $\lvert z\rvert=2\lvert z-3\rvert$, on a $a=0$, $b=3$, $k=2$. Le centre est
$$\omega=\frac{0-4\times3}{1-4}=4,$$
et le rayon vaut
$$R=\frac{2\times\lvert0-3\rvert}{3}=2.$$
Le cercle a donc pour centre $\Omega(4)$ et pour rayon $2$.

**Étape 2 — Appliquer le théorème de la tangente.**
Soit $T$ le point de contact de la tangente menée de $O$ au cercle. Le triangle $O T \Omega$ est rectangle en $T$, car la tangente est perpendiculaire au rayon $[\Omega T]$. Le théorème de Pythagore donne
$$O T^2+\Omega T^2=O\Omega^2.$$

**Étape 3 — Calculer.**
Ici $\Omega T=R=2$ et $O\Omega=4$. Donc
$$O T^2=O\Omega^2-R^2=4^2-2^2=16-4=12.$$
Le carré de la longueur de la tangente vaut $12$ (la longueur vaut $2\sqrt3$).

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
  ],
  "exp-complexes-geometrie-p10-s7": [
    r`**Étape 1 — Interpréter le quotient en termes d'angles.**
Pour $A(a)$, $B(b)$, $C(c)$ distincts, on a
$$\arg\left(\frac{c-a}{b-a}\right)\equiv\left(\overrightarrow{AB},\overrightarrow{AC}\right)\pmod{2\pi}.$$
Les points $A$, $B$, $C$ sont alignés si et seulement si cet angle vaut $0$ ou $\pi$ modulo $2\pi$, c'est-à-dire si et seulement si le quotient est un nombre réel.

**Étape 2 — Choisir la proposition.**
La proposition C traduit exactement cette équivalence. La proposition A caractérise l'orthogonalité, tandis que les propositions B et D ne décrivent que des cas particuliers d'alignement.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{c-a}{b-a}\in\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer les différences.**
Avec $a=1$, $b=0$ et $c=-3$, on a
$$b-a=0-1=-1,\qquad c-a=-3-1=-4.$$

**Étape 2 — Former le quotient.**
On obtient
$$\frac{c-a}{b-a}=\frac{-4}{-1}=4.$$
Le quotient est réel, ce qui confirme que les points $A(1)$, $B(0)$ et $C(-3)$ sont alignés.

**Étape 3 — Vérifier géométriquement.**
On a $\overrightarrow{AB}$ d'affixe $-1$ et $\overrightarrow{AC}$ d'affixe $-4$, donc $\overrightarrow{AC}=4\overrightarrow{AB}$. Les points sont bien alignés et le quotient vaut $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Relier le quotient à un angle.**
On a
$$\arg\left(\frac{c-a}{b-a}\right)\equiv\left(\overrightarrow{AB},\overrightarrow{AC}\right)\pmod{2\pi}.$$
Si ce quotient est un imaginaire pur non nul, son argument vaut $\frac{\pi}{2}$ ou $-\frac{\pi}{2}$ modulo $2\pi$.

**Étape 2 — Conclure sur les droites.**
L'angle entre les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ est donc droit : les droites $(AB)$ et $(AC)$ sont perpendiculaires. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire le quotient.**
Avec $a=0$, $b=1+i$ et $c=3+5i$, on a $c-a=3+5i$ et $b-a=1+i$. Donc
$$\frac{c-a}{b-a}=\frac{3+5i}{1+i}.$$

**Étape 2 — Simplifier.**
En multipliant numérateur et dénominateur par le conjugué $1-i$,
$$\frac{3+5i}{1+i}=\frac{(3+5i)(1-i)}{(1+i)(1-i)}=\frac{3-3i+5i-5i^2}{2}.$$
Comme $i^2=-1$, le numérateur vaut $3+2i+5=8+2i$. Ainsi
$$\frac{c-a}{b-a}=\frac{8+2i}{2}=4+i.$$

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire de $4+i$ vaut $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
Si $r=e^{\pm i\pi/3}$, alors $\lvert r\rvert=1$ et l'angle $\left(\overrightarrow{AB},\overrightarrow{AC}\right)$ vaut $\pm\frac{\pi}{3}$ : le triangle est équilatéral. La proposition A est vraie. En écrivant $c=a+r(b-a)$ et en développant, on montre que
$$a^2+b^2+c^2-ab-bc-ca=(b-a)^2(r^2-r+1).$$
Cette expression est nulle si et seulement si $r^2-r+1=0$, soit $r=e^{\pm i\pi/3}$ : la proposition B est vraie.

**Étape 2 — Vérifier les deux dernières propositions.**
La proposition C exprime l'égalité des trois longueurs $AB$, $AC$ et $BC$ : elle caractérise bien le triangle équilatéral. En revanche, $r=\pm i$ signifie que le triangle est rectangle isocèle en $A$, et non équilatéral : la proposition D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $r=e^{i\frac{\pi}{3}}$ ou $r=e^{-i\frac{\pi}{3}}$ », la proposition B : « $a^2+b^2+c^2=ab+bc+ca$ » et la proposition C : « $\lvert c-a\rvert=\lvert b-a\rvert=\lvert c-b\rvert$ ».`,
    r`**Étape 1 — Traduire « rectangle isocèle en $A$ ».**
Le triangle $ABC$ est rectangle isocèle en $A$ si et seulement si $AB=AC$ et $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\pm\frac{\pi}{2}\pmod{2\pi}$. Cela équivaut à
$$\left\lvert\frac{c-a}{b-a}\right\rvert=1\qquad\text{et}\qquad\arg\left(\frac{c-a}{b-a}\right)\equiv\pm\frac{\pi}{2}\pmod{2\pi}.$$

**Étape 2 — Reconnaître les nombres complexes.**
Les nombres complexes de module $1$ et d'argument $\pm\frac{\pi}{2}$ sont $i$ et $-i$. Donc la condition est
$$\frac{c-a}{b-a}=\pm i.$$
La proposition A est correcte.

**Étape 3 — Éliminer les autres propositions.**
La proposition B donne un triangle équilatéral. La proposition C n'impose que l'angle droit, sans l'égalité des longueurs. La proposition D n'impose que l'égalité des longueurs, sans l'angle droit.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{c-a}{b-a}=\pm i$ ».`,
    r`**Étape 1 — Calculer les vecteurs.**
On a $b-a=2+i$ et $c-a=-1+2i$. Calculons leur quotient :
$$\frac{c-a}{b-a}=\frac{-1+2i}{2+i}.$$

**Étape 2 — Montrer que le quotient vaut $i$.**
En multipliant par le conjugué $2-i$,
$$\frac{-1+2i}{2+i}=\frac{(-1+2i)(2-i)}{(2+i)(2-i)}=\frac{-2+i+4i-2i^2}{5}.$$
Comme $-2i^2=2$, le numérateur vaut $5i$, donc le quotient vaut $i$.

**Étape 3 — En déduire l'aire.**
Ainsi $AC=AB$ et l'angle en $A$ est droit : le triangle est rectangle isocèle en $A$. On a $AB=\lvert2+i\rvert=\sqrt5$, donc
$$\mathcal{A}=\frac12\times AB\times AC=\frac12\times\sqrt5\times\sqrt5=\frac52=2{,}5.$$

> **Conclusion.** La valeur cherchée est $\boxed{2{,}5}$.`,
    r`**Étape 1 — Rappeler le critère.**
Pour quatre points distincts $A(a)$, $B(b)$, $C(c)$, $D(d)$, le quotient
$$q=\frac{(c-a)(d-b)}{(c-b)(d-a)}$$
est défini et non nul. Le cours établit que $A$, $B$, $C$, $D$ sont cocycliques ou alignés si et seulement si $q\in\mathbb{R}$.

**Étape 2 — Justifier par les angles.**
En effet, $q\in\mathbb{R}$ signifie que $\arg(q)\equiv0$ ou $\pi\pmod{2\pi}$. Cela exprime l'égalité ou la supplémentarité des angles inscrits $\left(\overrightarrow{CA},\overrightarrow{DA}\right)$ et $\left(\overrightarrow{CB},\overrightarrow{DB}\right)$, ce qui correspond exactement à la cocyclicité, ou au cas aligné.

**Étape 3 — Conclure.**
L'équivalence annoncée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier les paramètres.**
L'équation $\lvert z-i\rvert=\sqrt2\,\lvert z-1\rvert$ est de la forme $\lvert z-a\rvert=k\lvert z-b\rvert$ avec
$$a=i,\qquad b=1,\qquad k=\sqrt2,\qquad k^2=2.$$

**Étape 2 — Calculer le centre.**
Le centre du cercle d'Apollonius a pour affixe
$$\omega=\frac{a-k^2b}{1-k^2}=\frac{i-2\times1}{1-2}=\frac{i-2}{-1}=2-i.$$

**Étape 3 — Calculer le rayon au carré.**
Le rayon vaut
$$R=\frac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}=\frac{\sqrt2\,\lvert i-1\rvert}{1}.$$
Or $\lvert i-1\rvert^2=1^2+(-1)^2=2$, donc $R=\sqrt2\times\sqrt2=2$ et $R^2=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Examiner le premier quadruple.**
Les nombres $1$, $i$, $-1$, $-i$ ont tous pour module $1$ : leurs images appartiennent au cercle unité. Le premier quadruple est donc cocyclique. La proposition A est vraie.

**Étape 2 — Examiner les deux suivants.**
Les nombres $0$, $1$, $2$, $3$ sont réels : leurs images sont sur l'axe des abscisses, donc alignées. La proposition B est vraie. Les nombres $1$, $1+i$, $1+2i$, $1+3i$ ont tous pour partie réelle $1$ : leurs images sont sur la droite d'équation $x=1$, donc alignées. La proposition C est vraie.

**Étape 3 — Réfuter la dernière proposition.**
Les points d'affixes $0$, $1$, $2$ sont alignés sur l'axe réel, mais $4i$ n'appartient pas à cet axe. Un cercle ne peut contenir trois points alignés distincts, donc les quatre points ne sont ni cocycliques ni alignés. La proposition D est fausse. Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1$, $i$, $-1$, $-i$ », la proposition B : « $0$, $1$, $2$, $3$ » et la proposition C : « $1$, $1+i$, $1+2i$, $1+3i$ ».`,
    r`**Étape 1 — Traduire l'hypothèse « équilatéral direct ».**\nLe triangle $ABC$ est équilatéral direct si et seulement si
$$\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}.$$
Posons $\omega=e^{i\frac{\pi}{3}}$. Alors $c-a=\omega(b-a)$, donc
$$c-b=c-a-(b-a)=(\omega-1)(b-a).$$

**Étape 2 — Calculer le quotient demandé.**
Comme $a-b=-(b-a)$,
$$\frac{c-b}{a-b}=\frac{(\omega-1)(b-a)}{-(b-a)}=-(\omega-1)=1-\omega.$$
Or $\omega=\frac12+i\frac{\sqrt3}{2}$, donc
$$1-\omega=\frac12-i\frac{\sqrt3}{2}=e^{-i\frac{\pi}{3}}.$$

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. La proposition A correspond au triangle équilatéral indirect, la proposition B donne l'inverse de l'angle et la proposition C a un signe faux.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{c-b}{a-b}=e^{-i\frac{\pi}{3}}$ ».`,
    r`**Étape 1 — Déterminer le cercle passant par $A$, $B$ et $C$.**
Comme $A$ est l'origine, l'équation du cercle est $x^2+y^2+ux+vy=0$. En remplaçant par $B(1\,;\,0)$ on obtient $1+u=0$, donc $u=-1$. En remplaçant par $C(0\,;\,1)$ on obtient $1+v=0$, donc $v=-1$. Le cercle a pour équation
$$x^2+y^2-x-y=0.$$

**Étape 2 — Imposer que $D$ appartienne à ce cercle.**
Le point $D(1+iy)$ a pour coordonnées $(1\,;\,y)$. En reportant,
$$1^2+y^2-1-y=0,\qquad\text{soit}\qquad y^2-y=0.$$
Ainsi $y=0$ ou $y=1$. Comme $y\neq0$, on obtient $y=1$.

**Étape 3 — Vérifier.**
Pour $y=1$, les points $0$, $1$, $1+i$ et $i$ sont les sommets du carré unité, donc bien cocycliques.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Traduire la condition en équation.**
Posons $z=x+iy$ avec $x,y$ réels. Alors
$$\frac{z-1}{z+1}=\frac{(z-1)(\overline{z}+1)}{\lvert z+1\rvert^2}.$$
Or $(z-1)(\overline{z}+1)=z\overline{z}+z-\overline{z}-1=\lvert z\rvert^2-1+2iy$.

**Étape 2 — Reconnaître un cercle privé de deux points.**
Le quotient est imaginaire pur si et seulement si sa partie réelle est nulle, c'est-à-dire si et seulement si $\lvert z\rvert^2-1=0$. On obtient le cercle d'équation $x^2+y^2=1$, c'est-à-dire le cercle de diamètre $[AB]$ avec $A(1)$ et $B(-1)$. Le quotient doit être non nul, ce qui exclut $z=1$, et le dénominateur doit être non nul, ce qui exclut $z=-1$.

**Étape 3 — Conclure.**
L'ensemble est bien le cercle de diamètre $[AB]$ privé de $A$ et $B$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le quotient.**
On a $a=1$, $b=2+i$ et $c=3+ti$. Alors
$$c-b=1+(t-1)i,\qquad a-b=-1-i.$$
Ainsi
$$\frac{c-b}{a-b}=\frac{1+(t-1)i}{-1-i}.$$

**Étape 2 — Séparer partie réelle et partie imaginaire.**
En multipliant par $-1+i$,
$$\frac{c-b}{a-b}=\frac{[1+(t-1)i](-1+i)}{2}=\frac{-t+i(2-t)}{2}.$$
Le triangle est rectangle en $B$ si et seulement si ce quotient est imaginaire pur non nul. Sa partie réelle $-t$ doit donc être nulle : $t=0$. Pour $t=0$, la partie imaginaire vaut $1\neq0$.

**Étape 3 — Vérifier.**
Pour $t=0$, $A(1)$, $B(2+i)$, $C(3)$. On a $\overrightarrow{BA}$ d'affixe $-1-i$ et $\overrightarrow{BC}$ d'affixe $1-i$. Leur quotient vaut $i$, donc l'angle en $B$ est droit.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la première affirmation.**
Si $\frac{c-a}{b-a}\in i\mathbb{R}^*$, l'angle $\left(\overrightarrow{AB},\overrightarrow{AC}\right)$ vaut $\pm\frac{\pi}{2}$ modulo $2\pi$. Les droites $(AB)$ et $(AC)$ sont perpendiculaires : le triangle $ABC$ est rectangle en $A$. L'affirmation A est vraie.

**Étape 2 — Vérifier les deux suivantes.**
Si $\frac{c-a}{b-a}=e^{i\frac{\pi}{3}}$, alors $AC=AB$ et l'angle en $A$ vaut $\frac{\pi}{3}$ : le triangle est équilatéral. L'affirmation B est vraie. Le cours établit que le quotient $\frac{(c-a)(d-b)}{(c-b)(d-a)}$ est réel si et seulement si les quatre points sont cocycliques ou alignés : l'affirmation C est vraie.

**Étape 3 — Réfuter la dernière affirmation.**
La condition $\lvert c-a\rvert=\lvert b-a\rvert$ signifie seulement que $AC=AB$ : le triangle est isocèle en $A$, pas nécessairement rectangle. L'affirmation D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\dfrac{c-a}{b-a}\in i\mathbb{R}^*$, alors $ABC$ est rectangle en $A$. », la proposition B : « Si $\dfrac{c-a}{b-a}=e^{i\frac{\pi}{3}}$, alors $ABC$ est équilatéral. » et la proposition C : « Si $\dfrac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}$, alors $A$, $B$, $C$, $D$ sont cocycliques ou alignés. ».`,
    r`**Étape 1 — Calculer les côtés du quadrilatère.**
On a
$$b-a=2+i,\qquad c-b=2-i,\qquad d-c=-2-i,\qquad a-d=-2+i.$$
Ainsi $d-c=-(b-a)$ et $a-d=-(c-b)$ : les côtés opposés sont parallèles et de même longueur, donc $ABCD$ est un parallélogramme.

**Étape 2 — Reconnaître un losange.**
De plus $\lvert b-a\rvert=\lvert2+i\rvert=\sqrt5$ et $\lvert c-b\rvert=\lvert2-i\rvert=\sqrt5$. Deux côtés consécutifs ont la même longueur : le parallélogramme est un losange.

**Étape 3 — Écarter le carré.**
Les diagonales ont pour affixes $c-a=4$ et $d-b=-2i$. Elles sont perpendiculaires, mais leurs longueurs valent $4$ et $2$, donc elles ne sont pas égales. Le losange n'est pas un carré. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « un losange non carré ».`,
    r`**Étape 1 — Développer $c-1$.**
On a $c-1=(2+2i)e^{i\frac{\pi}{3}}$. Or
$$e^{i\frac{\pi}{3}}=\frac12+i\frac{\sqrt3}{2}.$$
Donc
$$c-1=(2+2i)\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3+i+i^2\sqrt3.$$

**Étape 2 — Simplifier.**
Comme $i^2=-1$,
$$c-1=(1-\sqrt3)+i(1+\sqrt3).$$
Ainsi
$$c=1+(1-\sqrt3)+i(1+\sqrt3)=(2-\sqrt3)+i(1+\sqrt3).$$

**Étape 3 — Calculer la somme demandée.**
On a $\operatorname{Re}(c)=2-\sqrt3$ et $\operatorname{Im}(c)=1+\sqrt3$. Leur somme vaut
$$2-\sqrt3+1+\sqrt3=3.$$

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le critère complet.**
Pour quatre points distincts $A(a)$, $B(b)$, $C(c)$, $D(d)$, on a l'équivalence
$$\frac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}\iff A,B,C,D\text{ sont cocycliques ou alignés}.$$
Cette équivalence est le critère de cocyclicité ou d'alignement du cours.

**Étape 2 — Vérifier le sens de l'implication.**
L'énoncé suppose que le quotient est réel. D'après l'équivalence rappelée, on peut affirmer que les quatre points sont cocycliques ou alignés. Il n'y a aucune restriction supplémentaire à ajouter puisque les points sont distincts, ce qui garantit que le quotient est bien défini.

**Étape 3 — Conclure.**
L'implication annoncée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier l'alignement de $A$, $B$, $C$ dans le premier cas.**
On a $b-a=1+i$ et $c-a=2+2i=2(1+i)$. Donc
$$\frac{c-a}{b-a}=2\in\mathbb{R}.$$
Les points $A$, $B$, $C$ sont alignés : l'affirmation A est vraie.

**Étape 2 — Vérifier les deux triangles.**
Pour $A(0)$, $B(2)$, $C(1+i\sqrt3)$, on a
$$AB=2,\qquad AC=\sqrt{1+3}=2,\qquad BC=\sqrt{(-1)^2+(\sqrt3)^2}=2.$$
Le triangle est équilatéral : l'affirmation B est vraie. Pour $A(0)$, $B(2)$, $C(1+i)$, on a
$$\frac{a-c}{b-c}=\frac{-1-i}{1-i}=\frac{(-1-i)(1+i)}{2}=\frac{-2i}{2}=-i.$$
Le quotient vaut $-i$ : le triangle est rectangle isocèle en $C$. L'affirmation C est vraie.

**Étape 3 — Réfuter la dernière affirmation.**
Les points $A(0)$, $B(1)$, $C(2)$ sont alignés sur l'axe réel, mais $D(3+i)$ n'est pas sur cet axe. Trois points alignés distincts ne peuvent appartenir à un cercle : les quatre points ne sont ni cocycliques ni alignés. L'affirmation D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(1)$, $B(2+i)$, $C(3+2i)$ sont alignés. », la proposition B : « $A(0)$, $B(2)$, $C(1+i\sqrt3)$ forment un triangle équilatéral. » et la proposition C : « $A(0)$, $B(2)$, $C(1+i)$ forment un triangle rectangle isocèle en $C$. ».`,
    r`**Étape 1 — Déterminer le cercle passant par $A$, $B$ et $C$.**
Comme précédemment, le cercle passant par $A(0)$, $B(1)$ et $C(i)$ a pour équation
$$x^2+y^2-x-y=0.$$
En effet, l'origine donne un terme constant nul, $B(1)$ donne le coefficient $-1$ devant $x$ et $C(i)$ donne le coefficient $-1$ devant $y$.

**Étape 2 — Imposer que $D$ appartienne à ce cercle.**
Le point $D(t(1+2i))$ a pour coordonnées $(t\,;\,2t)$. En reportant dans l'équation,
$$t^2+(2t)^2-t-2t=0,\qquad\text{soit}\qquad 5t^2-3t=0.$$
Ainsi $t(5t-3)=0$. Comme $t>0$, on obtient $5t-3=0$, donc
$$t=\frac35=0{,}6.$$

**Étape 3 — Vérifier.**
Pour $t=\frac35$, le point $D$ a pour coordonnées $\left(\frac35\,;\,\frac65\right)$. On a bien
$$\frac9{25}+\frac{36}{25}-\frac35-\frac65=\frac{45}{25}-\frac{9}{5}= \frac95-\frac95=0.$$
Le point $D$ appartient donc au cercle.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}6}$.`,
  ],
  "exp-complexes-geometrie-p11-s5": [
    r`**Étape 1 — Traduire la distance en module.** 
Dans le plan complexe, la distance entre les points $A(a)$ et $B(b)$ est la longueur du vecteur d'affixe $b-a$.

**Étape 2 — Écrire la formule.** 
$$AB=\lvert b-a\rvert=\sqrt{(b_{\mathrm{Re}}-a_{\mathrm{Re}})^2+(b_{\mathrm{Im}}-a_{\mathrm{Im}})^2}.$$
On peut aussi écrire $AB=\lvert a-b\rvert$, car deux nombres opposés ont le même module.

**Étape 3 — Conclure.** 
La proposition B est correcte. Les carrés proposés dans les autres réponses ne donnent pas une longueur mais le carré de la longueur.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert b-a\rvert$ ».`,
    r`**Étape 1 — Calculer $b-a$.** 
Avec $a=1+2i$ et $b=4+6i$ :
$$b-a=(4+6i)-(1+2i)=3+4i.$$

**Étape 2 — Prendre le module.** 
$$AB=\lvert b-a\rvert=\lvert 3+4i\rvert=\sqrt{3^2+4^2}.$$

**Étape 3 — Calculer.** 
$$AB=\sqrt{9+16}=\sqrt{25}=5.$$
On reconnaît le triplet pythagoricien $3,4,5$, ce qui confirme la longueur trouvée. Géométriquement, pour aller de $A$ à $B$, on se déplace de $3$ unités horizontalement et de $4$ unités verticalement.

> **Conclusion.** On a $AB=\boxed{5}$.`,
    r`**Étape 1 — Utiliser les coordonnées des points.** 
Le milieu $I$ de $[AB]$ a pour coordonnées la moyenne des coordonnées de $A$ et de $B$.

**Étape 2 — Traduire en affixe.** 
Si $a=x_A+iy_A$ et $b=x_B+iy_B$, alors :
$$z_I=\frac{x_A+x_B}{2}+i\frac{y_A+y_B}{2}=\frac{a+b}{2}.$$

**Étape 3 — Conclure.** 
L'affixe du milieu de $[AB]$ est bien $\frac{a+b}{2}$. L'affirmation est vraie pour tous points $A$ et $B$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire l'alignement.** 
Les points $A$, $B$, $C$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.

**Étape 2 — Traduire avec les affixes.** 
Cela signifie que $\frac{c-a}{b-a}$ est un nombre réel, car un complexe est réel si et seulement si son argument vaut $0$ ou $\pi$ modulo $\pi$.

**Étape 3 — Conclure.** 
Ainsi $A,B,C$ alignés si et seulement si $\frac{c-a}{b-a}\in\mathbb{R}$. La proposition A est correcte. L'ensemble $i\mathbb{R}^*$ correspondrait à la perpendicularité.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer l'affixe du milieu.** 
Avec $a=1+i$ et $b=3+5i$ :
$$z_I=\frac{a+b}{2}=\frac{(1+i)+(3+5i)}{2}.$$

**Étape 2 — Additionner.** 
$$z_I=\frac{4+6i}{2}=2+3i.$$

**Étape 3 — Lire la partie réelle.** 
La partie réelle de $z_I$ est donc $2$. On peut vérifier que le milieu a pour coordonnées $\left(\frac{1+3}{2};\frac{1+5}{2}\right)=(2;3)$. Le point $I$ a donc pour affixe $2+3i$ et se situe à l'abscisse $2$ dans le plan complexe.

> **Conclusion.** La partie réelle vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer les affixes des vecteurs.** 
$$\overrightarrow{AB}\ \text{a pour affixe}\ b-a=1-0=1,$$
$$\overrightarrow{AC}\ \text{a pour affixe}\ c-a=(1+i)-0=1+i.$$

**Étape 2 — Utiliser la formule de l'angle.** 
$$\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\equiv\arg\frac{c-a}{b-a}=\arg(1+i)\pmod{2\pi}.$$

**Étape 3 — Calculer l'argument.** 
Le nombre $1+i$ a pour module $\sqrt2$ et pour argument $\frac{\pi}{4}$, car $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{\pi}{4}$ ».`,
    r`**Étape 1 — Calculer les longueurs.** 
Avec $A(0)$, $B(1)$ et $C(2i)$ :
$$AB=\lvert 1-0\rvert=1,\qquad AC=\lvert 2i-0\rvert=2.$$

**Étape 2 — Former le rapport.** 
$$\frac{AC}{AB}=\frac{2}{1}=2.$$

**Étape 3 — Vérifier par la formule complexe.** 
On a $\left\lvert\frac{c-a}{b-a}\right\rvert=\left\lvert\frac{2i}{1}\right\rvert=2$, ce qui correspond bien au rapport des longueurs.

> **Conclusion.** Le rapport vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.** 
L'alignement de $A,B,C$ équivaut à la colinéarité des vecteurs, donc à $\frac{c-a}{b-a}\in\mathbb{R}$ : A est vraie. La perpendicularité de $(AB)$ et $(AC)$ équivaut à $\frac{c-a}{b-a}\in i\mathbb{R}^*$ : B est vraie.

**Étape 2 — Vérifier C.** 
L'angle orienté $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$ est par définition l'argument de $\frac{c-a}{b-a}$ modulo $2\pi$ : C est vraie.

**Étape 3 — Éliminer D.** 
L'alignement correspond à un rapport réel, et non imaginaire pur. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A,B,C$ alignés $\iff \dfrac{c-a}{b-a}\in\mathbb{R}$ », la proposition B : « $(AB)\perp(AC)\iff \dfrac{c-a}{b-a}\in i\mathbb{R}^*$ » et la proposition C : « $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)\equiv\arg\dfrac{c-a}{b-a}\pmod{2\pi}$ ».`,
    r`**Étape 1 — Calculer $c-a$ et $b-a$.** 
Avec $a=1$, $b=2+i$ et $c=3+2i$ :
$$c-a=2+2i,\qquad b-a=1+i.$$

**Étape 2 — Former le rapport.** 
$$\frac{c-a}{b-a}=\frac{2+2i}{1+i}=\frac{2(1+i)}{1+i}=2.$$

**Étape 3 — Lire la partie imaginaire.** 
Le rapport vaut $2=2+0i$, donc sa partie imaginaire est $0$. Les points $A$, $B$ et $C$ sont alignés, ce qui est cohérent avec le fait que le rapport est réel.

> **Conclusion.** La partie imaginaire vaut $\boxed{0}$.`,
    r`**Étape 1 — Interpréter un triangle rectangle isocèle en $A$.** 
Les côtés $AB$ et $AC$ sont perpendiculaires et de même longueur :
$$(AB)\perp(AC)\qquad\text{et}\qquad AC=AB.$$

**Étape 2 — Traduire en module et argument.** 
Le rapport $\frac{c-a}{b-a}$ a donc pour module $1$ et pour argument $\pm\frac{\pi}{2}$ modulo $2\pi$.

**Étape 3 — Conclure.** 
Les nombres complexes de module $1$ et d'argument $\pm\frac{\pi}{2}$ sont $i$ et $-i$. Donc :
$$\frac{c-a}{b-a}=\pm i.$$
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\pm i$ ».`,
    r`**Étape 1 — Interpréter un triangle équilatéral direct.** 
Dans un triangle équilatéral direct $ABC$, on passe du vecteur $\overrightarrow{AB}$ au vecteur $\overrightarrow{AC}$ par une rotation d'angle $+\frac{\pi}{3}$.

**Étape 2 — Traduire en complexe.** 
De plus, les côtés $AB$ et $AC$ ont même longueur, donc le rapport a pour module $1$. Ainsi :
$$\frac{c-a}{b-a}=e^{i\pi/3}.$$

**Étape 3 — Conclure.** 
La proposition C est correcte. Pour un triangle équilatéral non orienté, on aurait $e^{\pm i\pi/3}$.

> **Conclusion.** La bonne réponse est la proposition C : « $e^{i\pi/3}$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
Un triangle $ABC$ est équilatéral si et seulement si $\frac{c-a}{b-a}=e^{\pm i\pi/3}$ : A est vraie. Cette condition équivaut aussi à $a^2+b^2+c^2=ab+bc+ca$ : B est vraie.

**Étape 2 — Vérifier C.** 
Le triangle est rectangle isocèle en $A$ si et seulement si $\frac{c-a}{b-a}=\pm i$ : C est vraie.

**Étape 3 — Éliminer D.** 
L'alignement de $A,B,C$ correspond à $\frac{c-a}{b-a}\in\mathbb{R}$, et non à $i\mathbb{R}^*$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $ABC$ équilatéral $\iff \dfrac{c-a}{b-a}=e^{\pm i\pi/3}$ », la proposition B : « $ABC$ équilatéral $\iff a^2+b^2+c^2=ab+bc+ca$ » et la proposition C : « $ABC$ rectangle isocèle en $A$ $\iff \dfrac{c-a}{b-a}=\pm i$ ».`,
    r`**Étape 1 — Utiliser la formule du carré direct.** 
Pour un carré $ABCD$ direct :
$$d=a+i(b-a).$$

**Étape 2 — Remplacer $a$ et $b$.** 
Avec $a=0$ et $b=1$ :
$$d=0+i(1-0)=i.$$

**Étape 3 — Lire la partie imaginaire.** 
L'affixe de $D$ est $d=i=0+1i$, donc sa partie imaginaire vaut $1$. On peut vérifier que $c=b+i(b-a)=1+i$, et que $ABCD$ est bien un carré direct.

> **Conclusion.** La partie imaginaire vaut $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la condition du triangle équilatéral direct.** 
Pour $ABC$ équilatéral direct :
$$\frac{c-a}{b-a}=e^{i\pi/3}.$$

**Étape 2 — Calculer $c$.** 
Avec $a=0$ et $b=1$ :
$$c=0+1\times e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}.$$

**Étape 3 — Lire la partie réelle.** 
La partie réelle de $c$ est donc $\frac12=0{,}5$. Le point $C$ se trouve sur la médiatrice de $[AB]$, ce qui est cohérent avec un triangle équilatéral.

> **Conclusion.** La partie réelle vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Énoncer le critère de cocyclicité.** 
Quatre points $A$, $B$, $C$, $D$ distincts sont cocycliques ou alignés si et seulement si :
$$\frac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}.$$

**Étape 2 — Justifier par les angles.** 
Ce rapport réel traduit l'égalité d'angles orientés modulo $\pi$, ce qui correspond à l'inscription des quatre points sur un même cercle ou à leur alignement.

**Étape 3 — Conclure.** 
Le rapport appartient donc à $\mathbb{R}$. La proposition D est correcte. La condition $i\mathbb{R}^*$ correspondrait à une orthogonalité.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Traduire la perpendicularité et l'égalité des longueurs.** 
Pour un triangle rectangle isocèle en $A$ :
$$\frac{c-a}{b-a}\in i\mathbb{R}^*\qquad\text{et}\qquad \left\lvert\frac{c-a}{b-a}\right\rvert=1.$$

**Étape 2 — Identifier les nombres complexes.** 
Les nombres imaginaires purs de module $1$ sont $i$ et $-i$. Donc :
$$\frac{c-a}{b-a}\in\{-i,i\}.$$

**Étape 3 — Conclure.** 
La proposition A est correcte. Le signe dépend du sens de l'angle droit, mais les deux orientations conviennent pour un triangle rectangle isocèle en $A$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-i,i\}$ ».`,
    r`**Étape 1 — Utiliser la condition donnée.** 
On a $A(0)$, $B(2)$ et :
$$\frac{c-a}{b-a}=i.$$

**Étape 2 — Calculer $c$.** 
Avec $a=0$ et $b=2$ :
$$c-0=i(2-0)=2i,$$
donc $c=2i$.

**Étape 3 — Lire la partie imaginaire.** 
L'affixe $c=0+2i$ a pour partie imaginaire $2$. On vérifie que $AC=\lvert 2i\rvert=2=AB$ et que $(AB)$ est l'axe réel tandis que $(AC)$ est l'axe imaginaire : le triangle est bien rectangle isocèle en $A$.

> **Conclusion.** La partie imaginaire vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.** 
Le critère de cocyclicité ou d'alignement est bien $\frac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}$ : A est vraie. Pour un carré direct, $d=a+i(b-a)$ : B est vraie.

**Étape 2 — Vérifier C.** 
Dans le carré direct $ABCD$, on a aussi $c=b+i(b-a)$ : C est vraie.

**Étape 3 — Éliminer D.** 
La perpendicularité $(AB)\perp(CD)$ correspond à $\frac{d-c}{b-a}\in i\mathbb{R}^*$, et non à $\mathbb{R}^*$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A,B,C,D$ distincts cocycliques ou alignés $\iff \dfrac{(c-a)(d-b)}{(c-b)(d-a)}\in\mathbb{R}$ », la proposition B : « Carré $ABCD$ direct : $d=a+i(b-a)$ » et la proposition C : « Carré $ABCD$ direct : $c=b+i(b-a)$ ».`,
    r`**Étape 1 — Calculer les différences.** 
Avec $a=0$, $b=1$, $c=1+i$ et $d=i$ :
$$c-a=1+i,\qquad d-b=i-1=-1+i,$$
$$c-b=(1+i)-1=i,\qquad d-a=i.$$

**Étape 2 — Calculer le numérateur et le dénominateur.** 
$$(c-a)(d-b)=(1+i)(-1+i)=-1+i-i+i^2=-2.$$
$$(c-b)(d-a)=i\times i=i^2=-1.$$

**Étape 3 — Former le quotient.** 
$$\frac{(c-a)(d-b)}{(c-b)(d-a)}=\frac{-2}{-1}=2.$$
Le rapport est réel : les quatre points $0$, $1$, $1+i$ et $i$ sont bien cocycliques, sommets d'un carré.

> **Conclusion.** Le rapport vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A, B et C.** 
La distance $AB$ vaut $\lvert b-a\rvert$ : A est vraie. La caractérisation du triangle équilatéral par $a^2+b^2+c^2=ab+bc+ca$ est vraie : B est vraie. L'alignement correspond à $\frac{c-a}{b-a}\in\mathbb{R}$ : C est vraie.

**Étape 2 — Examiner D.** 
La perpendicularité de $(AB)$ et $(CD)$ signifie que $\frac{d-c}{b-a}$ est un imaginaire pur non nul, c'est-à-dire appartient à $i\mathbb{R}^*$.

**Étape 3 — Conclure.** 
La proposition D affirme que ce rapport appartient à $\mathbb{R}^*$, ce qui caractérise le parallélisme et non l'orthogonalité. D est donc fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $(AB)\perp(CD)\iff \dfrac{d-c}{b-a}\in\mathbb{R}^*$ ».`,
  ],
  "exp-complexes-geometrie-p11-s6": [
    r`**Étape 1 — Interpréter une translation.** 
La translation de vecteur $t$ associe au point $M(z)$ le point $M'(z')$ tel que :
$$\overrightarrow{MM'}=t.$$

**Étape 2 — Traduire en affixes.** 
L'affixe du vecteur $\overrightarrow{MM'}$ est $z'-z$. On a donc :
$$z'-z=t.$$

**Étape 3 — Isoler $z'$.** 
$$z'=z+t.$$
La proposition B est correcte. Une translation n'est pas une multiplication par $t$, mais une addition de l'affixe du vecteur.

> **Conclusion.** La bonne réponse est la proposition B : « $z+t$ ».`,
    r`**Étape 1 — Appliquer la formule de translation.** 
Pour une translation de vecteur $t$, on a $z'=z+t$.

**Étape 2 — Remplacer.** 
Avec $z=1+i$ et $t=2+3i$ :
$$z'=(1+i)+(2+3i).$$

**Étape 3 — Additionner et lire.** 
$$z'=(1+2)+i(1+3)=3+4i.$$
La partie réelle de $z'$ vaut donc $3$. Géométriquement, le point image a pour abscisse $3$ : on a décalé le point initial de $2$ unités vers la droite et de $3$ unités vers le haut.

> **Conclusion.** La partie réelle vaut $\boxed{3}$.`,
    r`**Étape 1 — Se placer dans le repère centré en $\Omega$.** 
Pour une rotation de centre $\Omega(\omega)$ et d'angle $\alpha$, on translate d'abord le centre à l'origine en posant $Z=z-\omega$.

**Étape 2 — Appliquer la rotation autour de l'origine.** 
La rotation d'angle $\alpha$ autour de l'origine transforme $Z$ en $e^{i\alpha}Z$. Ainsi :
$$z'-\omega=e^{i\alpha}(z-\omega).$$

**Étape 3 — Conclure.** 
Cette formule caractérise bien la rotation de centre $\Omega$ et d'angle $\alpha$. L'affirmation est vraie pour tous $\omega$ et $\alpha$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la rotation.** 
Pour une rotation de centre $O(0)$ et d'angle $\alpha$ :
$$z'=e^{i\alpha}z.$$

**Étape 2 — Remplacer $\alpha$ par $\pi$.** 
$$e^{i\pi}=\cos\pi+i\sin\pi=-1.$$

**Étape 3 — Conclure.** 
$$z'=-z.$$
La proposition B est correcte. La rotation d'angle $\pi$ est la symétrie centrale de centre $O$, qui envoie bien $z$ sur son opposé.

> **Conclusion.** La bonne réponse est la proposition B : « $-z$ ».`,
    r`**Étape 1 — Écrire l'homothétie.** 
Pour une homothétie de centre $O$ et de rapport $k$ :
$$z'=kz.$$

**Étape 2 — Remplacer.** 
Avec $k=2$ et $z=3-i$ :
$$z'=2(3-i)=6-2i.$$

**Étape 3 — Lire la partie imaginaire.** 
Dans $z'=6-2i=6+(-2)i$, la partie imaginaire vaut $-2$. Le point image est situé sur la droite passant par $O$ et le point initial, à deux fois la distance.

> **Conclusion.** La partie imaginaire vaut $\boxed{-2}$.`,
    r`**Étape 1 — Utiliser la formule de la rotation.** 
Rotation de centre $\Omega(2)$ et d'angle $\frac{\pi}{2}$ :
$$z'-2=e^{i\pi/2}(z-2).$$

**Étape 2 — Calculer.** 
On a $e^{i\pi/2}=i$ et $z-2=(2+i)-2=i$. Donc :
$$z'-2=i\times i=i^2=-1.$$

**Étape 3 — Isoler $z'$.** 
$$z'=2-1=1.$$
La proposition A est correcte. On peut vérifier que $\Omega M=\lvert i\rvert=1$ et $\Omega M'=\lvert 1-2\rvert=1$, et que l'angle est bien un angle droit.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Remplacer $z$ par $1+i$.** 
$$z'=(1+i)(1+i)+2.$$

**Étape 2 — Développer le produit.** 
$$(1+i)^2=1+2i+i^2=1+2i-1=2i.$$

**Étape 3 — Calculer $z'$ et sa partie réelle.** 
$$z'=2i+2=2+2i.$$
La partie réelle de $z'$ vaut donc $2$. La transformation est une similitude directe de rapport $\lvert1+i\rvert=\sqrt2$ et d'angle $\frac{\pi}{4}$ : le point d'affixe $1+i$ est envoyé sur le point d'affixe $2+2i$.

> **Conclusion.** La partie réelle vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier le rapport et l'angle.** 
Pour $z'=az+b$ avec $a\ne0$, on a $z'-b=a(z-z_0)$ pour tout point : le rapport est $\lvert a\rvert$ et l'angle est $\arg(a)$. A et B sont vraies.

**Étape 2 — Vérifier le cas $a=1$.** 
Si $a=1$, alors $z'=z+b$, ce qui est la translation de vecteur d'affixe $b$. C est vraie.

**Étape 3 — Éliminer D.** 
Lorsque $a=1$, le dénominateur $1-a$ est nul : la formule $\frac{b}{1-a}$ n'a pas de sens et la transformation est une translation, sans centre unique. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Son rapport vaut $\lvert a\rvert$. », la proposition B : « Son angle vaut $\arg(a)$. » et la proposition C : « Si $a=1$, c'est une translation de vecteur d'affixe $b$. ».`,
    r`**Étape 1 — Écrire l'homothétie.** 
Le centre est $\Omega(1+i)$ et le rapport vaut $3$. La relation est donc :
$$z'-(1+i)=3(z-(1+i)).$$

**Étape 2 — Calculer la différence.** 
Avec $z=2+i$ :
$$z-(1+i)=(2+i)-(1+i)=2-1=1.$$
Le vecteur $\overrightarrow{\Omega M}$ a donc pour affixe $1$.

**Étape 3 — Calculer $z'$.** 
$$z'-(1+i)=3\times1=3,$$
donc :
$$z'=3+(1+i)=4+i.$$
La partie réelle de $z'$ est donc $4$. On vérifie que $M'$ est aligné avec $\Omega$ et $M$ et que $\Omega M'=3\,\Omega M$.

> **Conclusion.** La partie réelle vaut $\boxed{4}$.`,
    r`**Étape 1 — Traduire l'homothétie.** 
L'homothétie de centre $\Omega(\omega)$ et de rapport $k$ transforme $M(z)$ en $M'(z')$ tel que :
$$\overrightarrow{\Omega M'}=k\,\overrightarrow{\Omega M}.$$

**Étape 2 — Passer aux affixes.** 
Les affixes de ces vecteurs sont $z'-\omega$ et $z-\omega$. Donc :
$$z'-\omega=k(z-\omega).$$

**Étape 3 — Conclure.** 
La proposition C est correcte. Le cas $k<0$ correspond à une homothétie de rapport négatif, qui ajoute une rotation d'angle $\pi$.

> **Conclusion.** La bonne réponse est la proposition C : « $z'-\omega=k(z-\omega)$ ».`,
    r`**Étape 1 — Caractériser le centre.** 
Le centre $\omega$ d'une similitude directe $z'=az+b$ est un point fixe : il vérifie :
$$\omega=a\omega+b.$$

**Étape 2 — Résoudre.** 
$$\omega-a\omega=b,$$
donc :
$$\omega(1-a)=b.$$

**Étape 3 — Diviser.** 
Comme $a\ne1$, on peut diviser par $1-a$ :
$$\omega=\frac{b}{1-a}.$$
La proposition D est correcte. On a alors $z'-\omega=a(z-\omega)$.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{b}{1-a}$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
Pour $z'=az+b$, une translation correspond à $a=1$ : son rapport est $1$ et son angle $0$. A est vraie. Pour une homothétie de rapport $k$, l'écriture est $z'-\omega=k(z-\omega)$, donc le rapport de similitude vaut $\lvert k\rvert$. B est vraie.

**Étape 2 — Vérifier C.** 
La transformation $z'=a\overline{z}+b$ avec $a\ne0$ est une similitude indirecte : elle multiplie les longueurs par $\lvert a\rvert$ et renverse les angles. C est vraie.

**Étape 3 — Éliminer D.** 
Une similitude indirecte renverse les angles orientés, elle ne les conserve pas. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une translation est une similitude directe de rapport $1$ et d'angle $0$. », la proposition B : « Une homothétie de rapport $k\in\mathbb{R}^*$ a pour rapport $\lvert k\rvert$. » et la proposition C : « $z'=a\overline{z}+b$ avec $a\ne0$ est une similitude indirecte. ».`,
    r`**Étape 1 — Calculer le conjugué de $z$.** 
Pour $z=3+i$ :
$$\overline{z}=3-i.$$

**Étape 2 — Remplacer dans l'expression.** 
$$z'=2(3-i)+1-i=6-2i+1-i.$$

**Étape 3 — Regrouper et lire.** 
$$z'=7-3i.$$
La partie réelle de $z'$ vaut donc $7$. La transformation est une similitude indirecte de rapport $\lvert2\rvert=2$ : les longueurs sont multipliées par $2$ et les angles orientés sont renversés. On peut vérifier que $z'$ a bien pour conjugué initial $3-i$.

> **Conclusion.** La partie réelle vaut $\boxed{7}$.`,
    r`**Étape 1 — Utiliser la formule de la rotation.** 
Pour le centre $\Omega(1+i)$ et l'angle $\frac{\pi}{2}$ :
$$z'-(1+i)=i(z-(1+i)).$$

**Étape 2 — Calculer.** 
Avec $z=3+i$ :
$$z-(1+i)=(3+i)-(1+i)=2.$$
Donc :
$$z'-(1+i)=2i.$$

**Étape 3 — Isoler et lire.** 
$$z'=1+i+2i=1+3i.$$
La partie imaginaire de $z'$ vaut $3$. On vérifie que $\Omega M=2$ et $\Omega M'=\lvert2i\rvert=2$.

> **Conclusion.** La partie imaginaire vaut $\boxed{3}$.`,
    r`**Étape 1 — Analyser l'écriture.** 
Une similitude indirecte est de la forme :
$$z'=a\overline{z}+b,\qquad a\ne0.$$

**Étape 2 — Calculer l'effet sur les longueurs.** 
Pour deux points d'affixes $z_1$ et $z_2$ :
$$z_2'-z_1'=a(\overline{z_2}-\overline{z_1})=a\overline{(z_2-z_1)}.$$
Donc $\lvert z_2'-z_1'\rvert=\lvert a\rvert\,\lvert z_2-z_1\rvert$.

**Étape 3 — Lire le rapport.** 
Le rapport de similitude est donc $\lvert a\rvert$. La proposition B est correcte. L'argument de $a$ n'intervient pas dans le rapport mais dans l'angle.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert a\rvert$ ».`,
    r`**Étape 1 — Écrire la translation.** 
Une translation de vecteur d'affixe $t$ a pour expression :
$$z'=z+t.$$

**Étape 2 — Comparer à $z'=az+b$.** 
On identifie :
$$a=1,\qquad b=t.$$

**Étape 3 — Conclure.** 
La proposition A est correcte. C'est cohérent avec la caractérisation des similitudes directes : lorsque $a=1$, la transformation est une translation de vecteur $b$.

> **Conclusion.** La bonne réponse est la proposition A : « $a=1$ et $b=t$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.** 
Pour $z'=2z-3$, on a :
$$a=2,\qquad b=-3.$$

**Étape 2 — Appliquer la formule du centre.** 
Le centre est un point fixe de la transformation : son affixe $\omega$ vérifie $\omega=2\omega-3$. Comme $a\ne1$ :
$$\omega=\frac{b}{1-a}=\frac{-3}{1-2}.$$

**Étape 3 — Calculer.** 
$$\omega=\frac{-3}{-1}=3.$$
On peut vérifier que le point d'affixe $3$ est fixe : $2\times3-3=6-3=3$. La similitude directe est donc une homothétie de centre $3$ et de rapport $2$.

> **Conclusion.** Le centre a pour affixe $\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.** 
Pour $z'=az+b$ avec $a\ne0$, le rapport est $\lvert a\rvert$ : A est vraie. Si $a=1$, alors $z'=z+b$, ce qui est la translation de vecteur d'affixe $b$ : B est vraie.

**Étape 2 — Vérifier C.** 
Pour $a\ne1$, le centre vérifie $\omega=a\omega+b$, donc $\omega=\frac{b}{1-a}$ : C est vraie.

**Étape 3 — Éliminer D.** 
Pour $z'=a\overline{z}+b$, le rapport est $\lvert a\rvert$, et non $a$ : le nombre $a$ peut être complexe et n'est pas en général un rapport positif. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Similitude directe $z'=az+b$, $a\ne0$ : le rapport vaut $\lvert a\rvert$. », la proposition B : « Si $a=1$, $z'=z+b$ est une translation de vecteur d'affixe $b$. » et la proposition C : « Si $a\ne1$, le centre de $z'=az+b$ est $\omega=\dfrac{b}{1-a}$. ».`,
    r`**Étape 1 — Identifier le coefficient $a$.** 
Pour la similitude directe $z'=az+b$, on lit :
$$a=3i,\qquad b=1-i.$$

**Étape 2 — Utiliser la formule du rapport.** 
Le rapport de la similitude directe est $\lvert a\rvert$ :
$$\lvert a\rvert=\lvert3i\rvert.$$

**Étape 3 — Calculer.** 
$$\lvert3i\rvert=\sqrt{0^2+3^2}=3.$$
L'angle de la similitude est $\arg(3i)=\frac{\pi}{2}$, mais le rapport demandé est bien $3$.

> **Conclusion.** Le rapport vaut $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les trois premières formules.** 
Translation de vecteur $t$ : $z'=z+t$ : vraie. Rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ : $z'-\omega=e^{i\alpha}(z-\omega)$ : vraie. Similitude indirecte $z'=a\overline{z}+b$ avec $a\ne0$ : elle renverse les angles : vraie.

**Étape 2 — Examiner la quatrième.** 
Pour une homothétie de centre $\Omega(\omega)$ et de rapport $k$, la formule correcte est :
$$z'-\omega=k(z-\omega).$$

**Étape 3 — Conclure.** 
La proposition D comporte $z+\omega$ à la place de $z-\omega$ : elle est donc fausse. Les trois autres écritures sont correctes.

> **Conclusion.** La bonne réponse est la proposition D : « Homothétie de centre $\Omega(\omega)$ et de rapport $k$ : $z'-\omega=k(z+\omega)$. ».`,
  ],
  "exp-complexes-geometrie-p11-s7": [
    r`**Étape 1 — Reconnaître la forme $\lvert z-a\rvert=r$.** 
Pour $r>0$, l'ensemble des points d'affixe $z$ tels que $\lvert z-a\rvert=r$ est le cercle de centre $A(a)$ et de rayon $r$.

**Étape 2 — Identifier $a$ et $r$.** 
Ici $a=1+i$ et $r=2$. L'ensemble est donc le cercle de centre $A(1+i)$ et de rayon $2$.

**Étape 3 — Conclure.** 
La proposition C est correcte. Le rayon est bien $2$, et non $4$ : il ne faut pas prendre le carré du rayon.

> **Conclusion.** La bonne réponse est la proposition C : « Le cercle de centre $1+i$ et de rayon $2$ ».`,
    r`**Étape 1 — Identifier le centre.** 
L'équation $\lvert z-(3-2i)\rvert=4$ est de la forme $\lvert z-a\rvert=r$ avec :
$$a=3-2i,\qquad r=4.$$

**Étape 2 — Lire la partie réelle.** 
Le centre du cercle est le point d'affixe $a=3-2i$. Sa partie réelle est donc $3$, et sa partie imaginaire vaut $-2$.

**Étape 3 — Conclure.** 
La partie réelle demandée vaut $3$. Le cercle a pour centre le point de coordonnées $(3;-2)$ et pour rayon $4$.

> **Conclusion.** La partie réelle vaut $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'égalité de distances.** 
$$\lvert z-a\rvert=\lvert z-b\rvert\iff MA=MB,$$
où $M$ est le point d'affixe $z$.

**Étape 2 — Utiliser la définition de la médiatrice.** 
L'ensemble des points $M$ équidistants de $A$ et de $B$ est la médiatrice du segment $[AB]$. Comme $a\ne b$, les points $A$ et $B$ sont distincts et cette médiatrice est bien définie.

**Étape 3 — Conclure.** 
L'affirmation est vraie. Dans le cas particulier où $a=0$ et $b=1$, on obtient $\lvert z\rvert=\lvert z-1\rvert$, qui définit la médiatrice de $[O(0),B(1)]$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.** 
Posons $z=x+iy$ avec $x,y\in\mathbb{R}$. Alors :
$$\operatorname{Re}(z)=x.$$

**Étape 2 — Traduire la condition.** 
L'équation $\operatorname{Re}(z)=2$ équivaut à $x=2$, sans condition sur l'ordonnée $y$.

**Étape 3 — Reconnaître la droite.** 
L'ensemble est donc la droite verticale passant par le point d'abscisse $2$, c'est-à-dire la droite d'équation $x=2$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « La droite verticale d'abscisse $2$ ».`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.** 
Posons $z=x+iy$ avec $x,y\in\mathbb{R}$. On a :
$$\operatorname{Im}(z)=y.$$

**Étape 2 — Traduire la condition.** 
L'équation $\operatorname{Im}(z)=-3$ équivaut à $y=-3$, sans condition sur l'abscisse $x$.

**Étape 3 — Conclure.** 
L'ensemble est la droite horizontale d'équation $y=-3$. Son ordonnée est donc $-3$. Cette droite est située sous l'axe des abscisses.

> **Conclusion.** L'ordonnée vaut $\boxed{-3}$.`,
    r`**Étape 1 — Reconnaître la forme $\arg(z-a)\equiv\alpha\pmod{2\pi}$.** 
Pour $a\in\mathbb{C}$ et $\alpha\in\mathbb{R}$, cette condition signifie que le vecteur d'affixe $z-a$ a pour direction l'angle $\alpha$.

**Étape 2 — Identifier $a$ et $\alpha$.** 
Ici $a=1$ et $\alpha=\frac{\pi}{3}$. Le point $A$ a donc pour affixe $1$, et la direction est celle de l'angle $\frac{\pi}{3}$.

**Étape 3 — Conclure.** 
L'ensemble est la demi-droite d'origine $A(1)$, de direction $\frac{\pi}{3}$, privée de $A$ car $z-a\ne0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « La demi-droite d'origine $1$, de direction $\dfrac{\pi}{3}$, privée de $1$ ».`,
    r`**Étape 1 — Appliquer la formule du centre.** 
Pour $\lvert z-a\rvert=k\lvert z-b\rvert$ avec $k>0$ et $k\ne1$, le cercle d'Apollonius a pour centre :
$$\omega=\frac{a-k^2b}{1-k^2}.$$

**Étape 2 — Remplacer les données.** 
Ici $a=0$, $b=3$ et $k=2$ :
$$\omega=\frac{0-2^2\times3}{1-2^2}=\frac{-12}{1-4}.$$

**Étape 3 — Calculer.** 
$$\omega=\frac{-12}{-3}=4.$$
La partie réelle du centre vaut donc $4$. Le cercle a pour centre le point d'affixe $4$.

> **Conclusion.** La partie réelle vaut $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.** 
L'équation $\lvert z-a\rvert=r$ caractérise le cercle de centre $A(a)$ et de rayon $r$ : A est vraie. L'égalité $\lvert z-a\rvert=\lvert z-b\rvert$ caractérise l'ensemble des points équidistants de $A$ et $B$, c'est-à-dire la médiatrice de $[AB]$ : B est vraie.

**Étape 2 — Vérifier C.** 
La condition $\arg(z-a)\equiv\alpha\pmod{2\pi}$ impose que le vecteur d'affixe $z-a$ soit porté par la demi-droite de direction $\alpha$, avec $z\ne a$ : C est vraie.

**Étape 3 — Éliminer D.** 
La condition modulo $2\pi$ donne une demi-droite privée de $A$, et non une droite entière. Pour obtenir la droite privée de $A$, il faut travailler modulo $\pi$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert z-a\rvert=r$ est le cercle de centre $A(a)$ et de rayon $r$. », la proposition B : « $\lvert z-a\rvert=\lvert z-b\rvert$ est la médiatrice de $[AB]$. » et la proposition C : « $\arg(z-a)\equiv\alpha\pmod{2\pi}$ est la demi-droite d'origine $A$, de direction $\alpha$, privée de $A$. ».`,
    r`**Étape 1 — Utiliser la formule du rayon.** 
Pour $\lvert z-a\rvert=k\lvert z-b\rvert$ avec $k>0$ et $k\ne1$, le rayon du cercle d'Apollonius vaut :
$$R=\frac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}.$$

**Étape 2 — Remplacer les données.** 
Ici $a=1$, $b=5$ et $k=3$ :
$$\lvert a-b\rvert=\lvert1-5\rvert=4,\qquad \lvert1-k^2\rvert=\lvert1-9\rvert=8.$$

**Étape 3 — Calculer.** 
$$R=\frac{3\times4}{8}=\frac{12}{8}=\frac32=1{,}5.$$
Le rayon du cercle est donc $1{,}5$.

> **Conclusion.** Le rayon vaut $\boxed{1.5}$.`,
    r`**Étape 1 — Interpréter la condition.** 
La condition $\operatorname{Re}\left(\frac{z-b}{z-a}\right)=0$ signifie que le rapport $\frac{z-b}{z-a}$ est un imaginaire pur non nul.

**Étape 2 — Traduire en angle.** 
Cela équivaut à :
$$\arg\frac{z-b}{z-a}\equiv\frac{\pi}{2}\pmod{\pi}.$$
Donc les droites $(MA)$ et $(MB)$ sont perpendiculaires.

**Étape 3 — Conclure.** 
Le point $M$ décrit le cercle de diamètre $[AB]$, privé de $A$ et $B$ car le quotient doit être défini. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Le cercle de diamètre $[AB]$, privé de $A$ et $B$ ».`,
    r`**Étape 1 — Écrire l'une des formes de l'équation.** 
On considère $\lvert z-a\rvert=k\lvert z-b\rvert$ avec $k>0$, $k\ne1$. En élevant au carré :
$$\lvert z-a\rvert^2=k^2\lvert z-b\rvert^2.$$

**Étape 2 — Développer en $z$ et $\overline{z}$.** 
$$(z-a)(\overline{z}-\overline{a})=k^2(z-b)(\overline{z}-\overline{b}).$$
En regroupant les termes, on obtient l'équation d'un cercle dont le centre est :
$$\omega=\frac{a-k^2b}{1-k^2}.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. Le rayon correspondant est $\frac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}$ ; le cercle est bien défini car $k\ne1$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{a-k^2b}{1-k^2}$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
$\operatorname{Re}(z)=c$ donne $x=c$, qui est une droite verticale : A est vraie. $\operatorname{Im}(z)=c$ donne $y=c$, qui est une droite horizontale : B est vraie.

**Étape 2 — Vérifier C.** 
La condition $\arg(z-a)\equiv\alpha\pmod{\pi}$ signifie que le vecteur d'affixe $z-a$ est colinéaire à la direction $\alpha$, dans un sens ou dans l'autre : on obtient la droite passant par $A$, privée de $A$. C est vraie.

**Étape 3 — Éliminer D.** 
L'équation $\lvert z-a\rvert=r$ décrit le cercle de centre $A$ et de rayon $r$, c'est-à-dire la frontière du disque, et non le disque lui-même. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Re}(z)=c$ est une droite verticale. », la proposition B : « $\operatorname{Im}(z)=c$ est une droite horizontale. » et la proposition C : « $\arg(z-a)\equiv\alpha\pmod{\pi}$ est une droite passant par $A$, privée de $A$. ».`,
    r`**Étape 1 — Exploiter l'argument.** 
La condition $\arg(z-1)\equiv\frac{\pi}{4}\pmod{2\pi}$ signifie que $z-1$ est un multiple réel positif de $e^{i\pi/4}$ :
$$z-1=t(1+i),\qquad t>0.$$

**Étape 2 — Utiliser la partie imaginaire.** 
On a $z=1+t+it$. Donc :
$$\operatorname{Im}(z)=t.$$
Comme $\operatorname{Im}(z)=3$, on obtient $t=3$.

**Étape 3 — Calculer la partie réelle.** 
$$z=1+3+3i=4+3i.$$
La partie réelle de $z$ vaut donc $4$.

> **Conclusion.** La partie réelle vaut $\boxed{4}$.`,
    r`**Étape 1 — Reconnaître le cercle de diamètre $[AB]$.** 
L'ensemble $\operatorname{Re}\left(\frac{z-b}{z-a}\right)=0$ avec $z\ne a,b$ est le cercle de diamètre $[AB]$, privé de $A$ et $B$.

**Étape 2 — Identifier $A$ et $B$.** 
Ici $a=0$ et $b=4$. Le cercle a donc pour diamètre $[O(0),B(4)]$. Son centre est le milieu de ce segment, d'affixe :
$$\frac{0+4}{2}=2.$$

**Étape 3 — Calculer le rayon.** 
Le rayon est la moitié de la longueur du diamètre :
$$R=\frac{\lvert4-0\rvert}{2}=\frac42=2.$$

> **Conclusion.** Le rayon vaut $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître une somme géométrique.** 
La somme $S=1+e^{i\theta}+\cdots+e^{in\theta}$ est la somme des $n+1$ premiers termes d'une suite géométrique de raison $e^{i\theta}$.

**Étape 2 — Appliquer la formule.** 
Comme $\theta\notin2\pi\mathbb{Z}$, on a $e^{i\theta}\ne1$, donc :
$$S=\frac{1-e^{i(n+1)\theta}}{1-e^{i\theta}}.$$

**Étape 3 — Mettre en forme.** 
En factorisant par l'angle moitié :
$$S=e^{in\theta/2}\frac{\sin((n+1)\theta/2)}{\sin(\theta/2)}.$$
La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $e^{in\theta/2}\dfrac{\sin((n+1)\theta/2)}{\sin(\theta/2)}$ ».`,
    r`**Étape 1 — Comparer les conditions modulo $2\pi$ et modulo $\pi$.** 
La condition $\arg(z-a)\equiv\alpha\pmod{2\pi}$ décrit une demi-droite. En passant modulo $\pi$, on autorise aussi la direction opposée.

**Étape 2 — Identifier l'ensemble géométrique.** 
Les points $M(z)$ tels que le vecteur $\overrightarrow{AM}$ soit colinéaire à la direction $\alpha$ forment la droite passant par $A$ et de direction $\alpha$. Le point $A$ est exclu car $z-a\ne0$.

**Étape 3 — Conclure.** 
L'ensemble est donc la droite passant par $A$, de direction $\alpha$, privée de $A$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « La droite passant par $A$ et de direction $\alpha$, privée de $A$ ».`,
    r`**Étape 1 — Appliquer la formule du centre.** 
Pour $\lvert z-a\rvert=k\lvert z-b\rvert$ avec $k>0$ et $k\ne1$, le centre du cercle d'Apollonius a pour affixe :
$$\omega=\frac{a-k^2b}{1-k^2}.$$

**Étape 2 — Remplacer les données.** 
Ici $a=2$, $b=8$ et $k=2$ :
$$\omega=\frac{2-2^2\times8}{1-2^2}=\frac{2-32}{1-4}.$$

**Étape 3 — Calculer.** 
$$\omega=\frac{-30}{-3}=10.$$
La partie réelle du centre vaut donc $10$. Le cercle a pour centre le point d'affixe $10$.

> **Conclusion.** La partie réelle vaut $\boxed{10}$.`,
    r`**Étape 1 — Vérifier A et B.** 
L'équation $\lvert z-a\rvert=k\lvert z-b\rvert$ avec $k>0$, $k\ne1$ définit le cercle d'Apollonius de centre $\frac{a-k^2b}{1-k^2}$ : A est vraie. Son rayon est $\frac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}$ : B est vraie.

**Étape 2 — Vérifier C.** 
La somme des $n+1$ termes de la suite géométrique de raison $e^{i\theta}$ donne :
$$1+e^{i\theta}+\cdots+e^{in\theta}=e^{in\theta/2}\frac{\sin((n+1)\theta/2)}{\sin(\theta/2)}.$$
C est vraie.

**Étape 3 — Éliminer D.** 
L'ensemble $\lvert z-a\rvert=\lvert z-b\rvert$ est la médiatrice de $[AB]$, et non un cercle de diamètre $[AB]$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $k>0$, $k\ne1$, $\lvert z-a\rvert=k\lvert z-b\rvert$ est un cercle de centre $\dfrac{a-k^2b}{1-k^2}$. », la proposition B : « Son rayon vaut $\dfrac{k\lvert a-b\rvert}{\lvert1-k^2\rvert}$. » et la proposition C : « Pour $\theta\notin2\pi\mathbb{Z}$, $1+e^{i\theta}+\cdots+e^{in\theta}=e^{in\theta/2}\dfrac{\sin((n+1)\theta/2)}{\sin(\theta/2)}$. ».`,
    r`**Étape 1 — Reconnaître les racines cubiques de l'unité.** 
On a :
$$e^{2i\pi/3}=j,\qquad e^{4i\pi/3}=j^2.$$
La somme demandée est donc $1+j+j^2$.

**Étape 2 — Utiliser la somme des racines $n$-ièmes de l'unité.** 
Pour $n=3$, la somme des racines cubiques de l'unité est nulle :
$$1+j+j^2=0.$$

**Étape 3 — Vérifier par la formule géométrique.** 
Avec $\theta=\frac{2\pi}{3}$, le numérateur $\sin\left(\frac{3\theta}{2}\right)=\sin\pi$ est nul, tandis que $\sin(\theta/2)\ne0$. La somme vaut bien $0$.

> **Conclusion.** La somme vaut $\boxed{0}$.`,
    r`**Étape 1 — Vérifier A, B et C.** 
$\lvert z-a\rvert=r$ est le cercle de centre $A$ et de rayon $r$ : A est vraie. $\lvert z-a\rvert=\lvert z-b\rvert$ est la médiatrice de $[AB]$ : B est vraie. $\arg(z-a)\equiv\alpha\pmod{2\pi}$ est la demi-droite d'origine $A$, privée de $A$ : C est vraie.

**Étape 2 — Examiner D.** 
La condition $\operatorname{Re}\left(\frac{z-b}{z-a}\right)=0$ correspond à un rapport imaginaire pur, donc à un angle droit entre $(MA)$ et $(MB)$. L'ensemble est le cercle de diamètre $[AB]$, privé de $A$ et $B$.

**Étape 3 — Conclure.** 
La proposition D confond ce cercle avec la médiatrice de $[AB]$. Elle est donc fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $\operatorname{Re}\left(\dfrac{z-b}{z-a}\right)=0$ est la médiatrice de $[AB]$. ».`,
  ],
};
