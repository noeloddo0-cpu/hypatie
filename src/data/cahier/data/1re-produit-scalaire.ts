import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-produit-scalaire (Produit scalaire dans le plan). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-produit-scalaire-p0-s0": [
    { title: r`Nature du produit scalaire`, prompt: r`Quelle est la nature du produit scalaire $\vec u\cdot\vec v$ de deux vecteurs du plan ?`, type: "qcm", options: [r`un vecteur du plan`, r`un nombre réel`, r`un angle orienté`, r`une droite du plan`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de façons de calculer`, prompt: r`Selon l'attendu de fin de chapitre, combien y a-t-il de façons de calculer le produit scalaire $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Vecteurs perpendiculaires`, prompt: r`Le produit scalaire $\vec u\cdot\vec v$ de deux vecteurs perpendiculaires est-il nul ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Produit strictement positif`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ ont un produit scalaire strictement positif. Que peut-on dire de l'angle $(\vec u,\vec v)$ ?`, type: "qcm", options: [r`il est obtus`, r`il est droit`, r`il est aigu`, r`il est égal à $\pi$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit nul et perpendicularité`, prompt: r`Que vaut le produit scalaire $\vec u\cdot\vec v$ lorsque les vecteurs $\vec u$ et $\vec v$ sont perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Angle obtus et signe`, prompt: r`Si l'angle $(\vec u,\vec v)$ entre deux vecteurs non nuls est obtus, le produit scalaire $\vec u\cdot\vec v$ est-il strictement négatif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Produit scalaire ou vecteur`, prompt: r`Le produit scalaire $\vec u\cdot\vec v$ de deux vecteurs est-il un vecteur ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Résultats unifiés par le produit scalaire`, prompt: r`Lesquels de ces résultats le produit scalaire $\vec u\cdot\vec v$ permet-il d'unifier selon le cours ?`, type: "multi", options: [r`le théorème de Pythagore et sa réciproque`, r`le théorème de la médiane`, r`la relation d'Al-Kashi`, r`le théorème de Thalès`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Trois cas de signe`, prompt: r`Un produit scalaire $\vec u\cdot\vec v$ de deux vecteurs non nuls peut être strictement positif, nul ou strictement négatif. Combien y a-t-il de cas de signe possibles ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Produit nul avec vecteurs non nuls`, prompt: r`On a $\vec u\cdot\vec v=0$ avec $\vec u\ne\vec 0$ et $\vec v\ne\vec 0$. Que peut-on conclure ?`, type: "qcm", options: [r`les vecteurs sont orthogonaux`, r`les vecteurs sont colinéaires de même sens`, r`l'angle est aigu`, r`les vecteurs sont égaux`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Produit strictement négatif`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ vérifient $\vec u\cdot\vec v<0$. Que peut-on affirmer ?`, type: "qcm", options: [r`L'angle entre les vecteurs est aigu et son cosinus est strictement positif.`, r`L'angle est droit et son cosinus est nul.`, r`L'angle est obtus et son cosinus est positif.`, r`L'angle est obtus et son cosinus est négatif.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Le signe dépend-il des longueurs`, prompt: r`Le signe du produit scalaire $\vec u\cdot\vec v$ de deux vecteurs non nuls dépend-il de la longueur des vecteurs ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Affirmations sur le signe`, prompt: r`Lesquelles de ces affirmations sur le signe du produit scalaire $\vec u\cdot\vec v$ de deux vecteurs non nuls sont vraies ?`, type: "multi", options: [r`Il est strictement positif si l'angle est aigu.`, r`Il est nul si l'angle est droit.`, r`Il est strictement négatif si l'angle est obtus.`, r`Il est toujours strictement positif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Angles donnant un produit nul`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ font entre eux un angle mesuré dans $[0;\pi]$. Combien de valeurs de cet angle donnent $\vec u\cdot\vec v=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Prérequis de Seconde`, prompt: r`Lequel de ces éléments n'est pas cité comme prérequis de Seconde pour aborder le produit scalaire $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`le projeté orthogonal`, r`la norme d'un vecteur`, r`les équations de droites`, r`la relation d'Al-Kashi`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Analyser une affirmation d'élève`, prompt: r`Un élève affirme : « Le produit scalaire de deux vecteurs est un vecteur, et son signe dépend de la longueur des vecteurs. » Quelle est l'analyse correcte ?`, type: "qcm", options: [r`C'est vrai : le produit scalaire est un vecteur colinéaire à $\vec u$ dont le signe dépend de la longueur des vecteurs.`, r`C'est faux : le produit scalaire est un nombre réel, et son signe dépend de l'allure de l'angle, pas de la longueur des vecteurs.`, r`C'est faux : le produit scalaire est un nombre réel, mais son signe dépend uniquement de la longueur des vecteurs.`, r`C'est vrai : le produit scalaire est un nombre réel toujours positif ou nul.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Produit positif et angle obtus`, prompt: r`Un produit scalaire $\vec u\cdot\vec v$ de deux vecteurs non nuls est strictement positif. L'angle $(\vec u,\vec v)$ peut-il être obtus ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Compétences de fin de chapitre`, prompt: r`Selon l'attendu de fin de chapitre sur le produit scalaire $\vec u\cdot\vec v$, lesquelles de ces compétences doit-on maîtriser ?`, type: "multi", options: [r`calculer un produit scalaire de trois façons et passer de l'une à l'autre`, r`démontrer l'orthogonalité`, r`décrire un ensemble de points par une équation`, r`déterminer les racines complexes d'un trinôme du second degré`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Critiquer un résumé du chapitre`, prompt: r`Un élève résume le chapitre ainsi : « Le produit scalaire sert uniquement à calculer des angles dans un triangle rectangle. » Quelle critique est correcte ?`, type: "qcm", options: [r`C'est inexact : le produit scalaire ne sert qu'à démontrer l'orthogonalité.`, r`C'est exact : le produit scalaire est un vecteur qui mesure un angle.`, r`C'est inexact : le produit scalaire unifie aussi Pythagore et sa réciproque, le théorème de la médiane, la relation d'Al-Kashi et l'équation d'un cercle.`, r`C'est exact : le produit scalaire ne s'utilise que dans les triangles rectangles.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Compter les angles à produit négatif`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ font entre eux un angle pris dans l'ensemble $\left\{\dfrac{\pi}{6};\dfrac{\pi}{3};\dfrac{\pi}{2};\dfrac{2\pi}{3};\dfrac{5\pi}{6};\pi\right\}$. Combien de ces angles rendent $\vec u\cdot\vec v$ strictement négatif ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p1-s0": [
    { title: r`Nature du produit scalaire`, prompt: r`Le produit scalaire de deux vecteurs du plan est :`, type: "qcm", options: [r`un nombre réel`, r`un vecteur du plan`, r`un point du plan`, r`une longueur`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Produit scalaire avec un angle de pi/3`, prompt: r`Soient $\vec u$ et $\vec v$ deux vecteurs tels que $\|\vec u\|=2$, $\|\vec v\|=5$ et $(\vec u,\vec v)=\frac{\pi}{3}$. Quelle est la valeur de $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Signe du produit scalaire pour un angle obtus`, prompt: r`Si l'angle entre deux vecteurs non nuls est obtus, leur produit scalaire est :`, type: "qcm", options: [r`strictement positif`, r`strictement négatif`, r`nul`, r`égal à $1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Définition et signe du produit scalaire`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ lorsque $\vec u$ et $\vec v$ sont non nuls.`, r`Le produit scalaire est nul si l'un des vecteurs est nul.`, r`Le produit scalaire est strictement positif si l'angle est aigu.`, r`Le produit scalaire est un vecteur.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Angle droit et produit scalaire nul`, prompt: r`Soient $\vec u$ et $\vec v$ deux vecteurs non nuls tels que $\vec u\cdot\vec v=0$. Que peut-on dire de l'angle $(\vec u,\vec v)$ ?`, type: "short", answer: { type: "short", accepted: ["droit"] }, difficulty: 1 },
    { title: r`Produit scalaire avec un angle de 2pi/3`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=3$, $\|\vec v\|=4$ et $(\vec u,\vec v)=\frac{2\pi}{3}$. Quelle est la valeur de $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Calcul avec un angle de pi/6`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=2$, $\|\vec v\|=3$ et $(\vec u,\vec v)=\frac{\pi}{6}$. Que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$3$`, r`$\frac{3\sqrt3}{2}$`, r`$3\sqrt3$`, r`$-3\sqrt3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Signe du produit scalaire selon l'angle`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $(\vec u,\vec v)=\frac{\pi}{2}$, alors $\vec u\cdot\vec v=0$.`, r`Si $(\vec u,\vec v)=\frac{\pi}{3}$, alors $\vec u\cdot\vec v>0$.`, r`Si $(\vec u,\vec v)=\frac{3\pi}{4}$, alors $\vec u\cdot\vec v<0$.`, r`Si $(\vec u,\vec v)=\frac{2\pi}{3}$, alors $\vec u\cdot\vec v>0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calcul de produit scalaire par l'angle`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=4$, $\|\vec v\|=5$ et $(\vec u,\vec v)=\frac{2\pi}{3}$. Calculer $\vec u\cdot\vec v$.`, type: "numeric", answer: { type: "numeric", value: -10 }, difficulty: 2 },
    { title: r`Orthogonalité et produit scalaire nul`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ tels que $\vec u\cdot\vec v=0$ sont ...`, type: "short", answer: { type: "short", accepted: ["orthogonaux"] }, difficulty: 2 },
    { title: r`Cosinus de l'angle à partir du produit scalaire`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=2$, $\|\vec v\|=5$ et $\vec u\cdot\vec v=5$. Quelle est la valeur de $\cos(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Angle entre deux vecteurs connaissant le produit scalaire`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=3$, $\|\vec v\|=4$ et $\vec u\cdot\vec v=-6$. Quelle est la mesure dans $[0;\pi]$ de l'angle $(\vec u,\vec v)$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{2}$`, r`$\frac{5\pi}{6}$`, r`$\frac{2\pi}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés du produit scalaire et orthogonalité`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\vec u\cdot\vec v=0$ avec $\vec u\neq\vec 0$ et $\vec v\neq\vec 0$, alors $\vec u$ et $\vec v$ sont orthogonaux.`, r`Si $\vec u=\vec 0$, alors $\vec u\cdot\vec v=0$ pour tout vecteur $\vec v$.`, r`Le signe de $\vec u\cdot\vec v$ renseigne sur l'allure de l'angle entre $\vec u$ et $\vec v$.`, r`$\vec u\cdot\vec v$ est toujours strictement positif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Norme inconnue dans un produit scalaire`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\vec u\cdot\vec v=12$, $\|\vec v\|=6$ et $(\vec u,\vec v)=\frac{\pi}{3}$. Quelle est la valeur de $\|\vec u\|$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Produit scalaire avec un angle supplémentaire`, prompt: r`Pour $\|\vec u\|=3$, $\|\vec v\|=5$ et $(\vec u,\vec v)=\frac{\pi}{3}$, le produit scalaire vaut $\frac{15}{2}$. Que vaut-il si l'angle devient $\frac{2\pi}{3}$ ?`, type: "short", answer: { type: "short", accepted: ["-15/2", "-7.5"] }, difficulty: 3 },
    { title: r`Produit scalaire avec l'opposé d'un vecteur`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=2$, $\|\vec v\|=3$ et $(\vec u,\vec v)=\frac{\pi}{3}$. Que vaut $\vec u\cdot(-\vec v)$ ?`, type: "qcm", options: [r`$-3$`, r`$3$`, r`$6$`, r`$-6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Angle avec l'opposé et signe du produit scalaire`, prompt: r`Quelles affirmations sont vraies pour deux vecteurs non nuls $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`Si $(\vec u,\vec v)=\frac{\pi}{2}$, alors $\vec u\cdot\vec v=0$.`, r`$(\vec u,-\vec v)=\pi-(\vec u,\vec v)$.`, r`$\vec u\cdot(-\vec v)=-\vec u\cdot\vec v$.`, r`Si $(\vec u,\vec v)=\frac{\pi}{3}$, alors $(\vec u,-\vec v)=\frac{\pi}{3}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit scalaire dans un triangle équilatéral`, prompt: r`$ABC$ est un triangle équilatéral de côté $4$. Quelle est la valeur de $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Produit scalaire dans un triangle isocèle`, prompt: r`$ABC$ est un triangle isocèle en $A$ tel que $AB=5$, $AC=5$ et $\widehat{BAC}=\frac{2\pi}{3}$. Quelle est la valeur de $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: -12.5 }, difficulty: 4 },
    { title: r`Nature de l'angle d'après le signe`, prompt: r`Dans un triangle $ABC$, on a $AB=3$, $AC=4$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}=-6$. L'angle $\widehat{BAC}$ est-il aigu, droit ou obtus ?`, type: "short", answer: { type: "short", accepted: ["obtus"] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p1-s1": [
    { title: r`Formule du produit scalaire par projection`, prompt: r`Avec $\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AC}$ et $H$ le projeté orthogonal de $C$ sur $(AB)$, on a :`, type: "qcm", options: [r`$\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$`, r`$\vec u\cdot\vec v=AB\times AH$ où $AB$ et $AH$ sont des longueurs positives`, r`$\vec u\cdot\vec v=\overline{AB}+\overline{AH}$`, r`$\vec u\cdot\vec v=\overline{AH}\times\overline{BC}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Produit scalaire par projection avec AH positif`, prompt: r`Soient $A$, $B$, $C$ trois points et $H$ le projeté orthogonal de $C$ sur $(AB)$. On donne $AB=4$ et $\overline{AH}=3$, le point $H$ étant du côté de $B$. Quelle est la valeur de $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Signe de la mesure algébrique AH`, prompt: r`Si le projeté orthogonal $H$ de $C$ sur $(AB)$ tombe du côté opposé à $B$ par rapport à $A$, alors la mesure algébrique $\overline{AH}$ est :`, type: "qcm", options: [r`strictement positive`, r`strictement négative`, r`nulle`, r`égale à $AB$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Définition par la projection`, prompt: r`Avec $\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AC}$ et $H$ le projeté orthogonal de $C$ sur $(AB)$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$.`, r`$\overline{AH}=\|\vec v\|\cos(\vec u,\vec v)$.`, r`$\overline{AH}>0$ si $H$ est du côté de $B$.`, r`$\overline{AH}$ est toujours positif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Nom du point H`, prompt: r`Comment appelle-t-on le point $H$ de la droite $(AB)$ tel que $(CH)\perp(AB)$ ?`, type: "short", answer: { type: "short", accepted: ["projeté orthogonal"] }, difficulty: 1 },
    { title: r`Projection avec un angle de 2pi/3`, prompt: r`Dans un triangle $ABC$, on a $AB=4$, $AC=6$ et $\widehat{BAC}=\frac{2\pi}{3}$. Quelle est la valeur de $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 2 },
    { title: r`Projection avec un angle de pi/3`, prompt: r`Dans un triangle $ABC$, on a $AB=5$, $AC=4$ et $\widehat{BAC}=\frac{\pi}{3}$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "qcm", options: [r`$20$`, r`$10\sqrt3$`, r`$10$`, r`$-10$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculs de produits scalaires par projection`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $AB=3$ et $\overline{AH}=4$, alors $\vec u\cdot\vec v=12$.`, r`Si $AB=3$ et $\overline{AH}=-4$, alors $\vec u\cdot\vec v=-12$.`, r`Si $\overline{AH}=0$, alors $\vec u\cdot\vec v=0$.`, r`Si $AB=3$ et $\overline{AH}=-4$, alors $\vec u\cdot\vec v=12$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit scalaire d'un triangle avec angle de pi/3`, prompt: r`Dans un triangle $ABC$, on a $AB=5$, $AC=6$ et $\widehat{BAC}=\frac{\pi}{3}$. Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Produit scalaire avec AH négatif`, prompt: r`Avec $\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AC}$ et $H$ le projeté orthogonal de $C$ sur $(AB)$, on donne $AB=7$ et $\overline{AH}=-2$. Que vaut $\vec u\cdot\vec v$ ?`, type: "short", answer: { type: "short", accepted: ["-14"] }, difficulty: 2 },
    { title: r`Mesure algébrique AH avec un angle obtus`, prompt: r`Dans un triangle $ABC$, on a $AB=4$, $AC=6$ et $\widehat{BAC}=\frac{2\pi}{3}$. Quelle est la mesure algébrique $\overline{AH}$ du projeté orthogonal $H$ de $C$ sur $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Produit scalaire avec un angle de 2pi/3`, prompt: r`Dans un triangle $ABC$, on a $AB=4$, $AC=3$ et $\widehat{BAC}=\frac{2\pi}{3}$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "qcm", options: [r`$6$`, r`$12$`, r`$-12$`, r`$-6$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Position de H selon l'angle`, prompt: r`Avec $\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AC}$ et $H$ le projeté orthogonal de $C$ sur $(AB)$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si l'angle $(\vec u,\vec v)$ est aigu, alors $H$ est du côté de $B$ et $\overline{AH}>0$.`, r`Si l'angle $(\vec u,\vec v)$ est obtus, alors $H$ est du côté opposé à $B$ et $\overline{AH}<0$.`, r`Si l'angle $(\vec u,\vec v)$ est droit, alors $H=A$ et $\overline{AH}=0$.`, r`Si l'angle $(\vec u,\vec v)$ est obtus, alors $\overline{AH}>0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Mesure algébrique AH avec un angle de pi/3`, prompt: r`Dans un triangle $ABC$, on a $AB=5$, $AC=4$ et $\widehat{BAC}=\frac{\pi}{3}$. Quelle est la mesure algébrique $\overline{AH}$ du projeté orthogonal $H$ de $C$ sur $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Produit scalaire avec un angle de pi/3`, prompt: r`Avec $\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AC}$, $AB=3$, $AC=5$ et $(\vec u,\vec v)=\frac{\pi}{3}$, que vaut $\vec u\cdot\vec v$ ?`, type: "short", answer: { type: "short", accepted: ["15/2", "7.5"] }, difficulty: 3 },
    { title: r`Projection avec un angle obtus`, prompt: r`Dans un triangle $ABC$, on a $AB=3$, $AC=5$ et $\widehat{BAC}=\frac{2\pi}{3}$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "qcm", options: [r`$\frac{15}{2}$ (positif)`, r`$-\frac{15}{2}$`, r`$-\frac{5}{2}$`, r`$-\frac{3}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur la définition par projection`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$ avec $H$ projeté orthogonal de $C$ sur $(AB)$.`, r`$\overline{AH}=\|\vec v\|\cos(\vec u,\vec v)$.`, r`Si $H$ est du côté opposé à $B$, alors $\overline{AH}<0$ et $\vec u\cdot\vec v<0$.`, r`$\vec u\cdot\vec v=AB\times AH$ en utilisant les longueurs $AB$ et $AH$ positives.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit scalaire dans un triangle avec angle de pi/3`, prompt: r`Dans un triangle $ABC$, on a $AB=7$, $AC=4$ et $\widehat{BAC}=\frac{\pi}{3}$. Quelle est la valeur de $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Produit scalaire dans un triangle isocèle avec angle de 2pi/3`, prompt: r`$ABC$ est un triangle isocèle en $A$ tel que $AB=6$, $AC=6$ et $\widehat{BAC}=\frac{2\pi}{3}$. Quelle est la valeur de $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: -18 }, difficulty: 4 },
    { title: r`Mesure algébrique AH dans un triangle`, prompt: r`Dans un triangle $ABC$, on a $AB=4$, $AC=3$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}=6$. Quelle est la mesure algébrique $\overline{AH}$ du projeté orthogonal $H$ de $C$ sur $(AB)$ ?`, type: "short", answer: { type: "short", accepted: ["3/2", "1.5"] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p1-s2": [
    { title: r`Symétrie du produit scalaire`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$ du plan, on a :`, type: "qcm", options: [r`$\vec u\cdot\vec v=\vec v\cdot\vec u$`, r`$\vec u\cdot\vec v=-\vec v\cdot\vec u$`, r`$\vec u\cdot\vec v=\vec u+\vec v$`, r`$\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Symétrie avec un produit scalaire donné`, prompt: r`Soient $\vec u$ et $\vec v$ deux vecteurs tels que $\vec u\cdot\vec v=7$. Quelle est la valeur de $\vec v\cdot\vec u$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Produit scalaire nul et vecteurs non nuls`, prompt: r`Si $\vec u\cdot\vec v=0$ avec $\vec u\neq\vec 0$ et $\vec v\neq\vec 0$, alors :`, type: "qcm", options: [r`$\vec u=\vec v$`, r`les vecteurs $\vec u$ et $\vec v$ sont orthogonaux`, r`les vecteurs $\vec u$ et $\vec v$ sont colinéaires de même sens`, r`l'angle $(\vec u,\vec v)$ vaut $\pi$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propriétés de symétrie et orthogonalité`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\vec v\cdot\vec u$.`, r`L'angle $(\vec u,\vec v)$ ne dépend pas de l'ordre des vecteurs.`, r`Si $\vec u\cdot\vec v=0$ avec $\vec u$ et $\vec v$ non nuls, alors $\vec u$ et $\vec v$ sont orthogonaux.`, r`Le signe de $\vec u\cdot\vec v$ donne la longueur des vecteurs.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Symétrie avec un produit scalaire négatif`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\vec u\cdot\vec v=-3$. Que vaut $\vec v\cdot\vec u$ ?`, type: "short", answer: { type: "short", accepted: ["-3"] }, difficulty: 1 },
    { title: r`Symétrie avec un angle de pi/3`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=3$, $\|\vec v\|=4$ et $(\vec u,\vec v)=\frac{\pi}{3}$. Que vaut $\vec v\cdot\vec u$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Symétrie avec un angle de 2pi/3`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=2$, $\|\vec v\|=5$ et $(\vec u,\vec v)=\frac{2\pi}{3}$. Que vaut $\vec v\cdot\vec u$ ?`, type: "qcm", options: [r`$5$`, r`$10$`, r`$-5$`, r`$-10$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Symétrie, angle et signe`, prompt: r`Quelles affirmations sont vraies pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\vec v\cdot\vec u$.`, r`$(\vec v,\vec u)=(\vec u,\vec v)$ pour la mesure de l'angle dans $[0;\pi]$.`, r`Si $\vec u\cdot\vec v>0$, alors l'angle $(\vec u,\vec v)$ est aigu.`, r`Si $\vec u\cdot\vec v>0$, alors $\|\vec u\|>\|\vec v\|$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Cosinus de l'angle dans l'ordre inverse`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\vec u\cdot\vec v=-12$, $\|\vec u\|=3$ et $\|\vec v\|=4$. Quelle est la valeur de $\cos(\vec v,\vec u)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Le signe dépend-il de l'ordre ?`, prompt: r`Le signe du produit scalaire $\vec u\cdot\vec v$ dépend-il de l'ordre des vecteurs ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Cosinus de l'angle avec un produit scalaire négatif`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=2$, $\|\vec v\|=3$ et $\vec u\cdot\vec v=-3$. Quelle est la valeur de $\cos(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Cosinus de l'angle dans l'ordre inverse`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\vec u\cdot\vec v=12$, $\|\vec u\|=3$ et $\|\vec v\|=8$. Que vaut $\cos(\vec v,\vec u)$ ?`, type: "qcm", options: [r`$-0.5$`, r`$2$`, r`$0$`, r`$0.5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Angle avec l'opposé d'un vecteur`, prompt: r`Quelles affirmations sont vraies pour deux vecteurs non nuls $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$(\vec u,-\vec v)=\pi-(\vec u,\vec v)$.`, r`$\vec u\cdot(-\vec v)=-\vec u\cdot\vec v$.`, r`Si $(\vec u,\vec v)=\frac{\pi}{4}$, alors $(\vec u,-\vec v)=\frac{3\pi}{4}$.`, r`Si $(\vec u,\vec v)=\frac{\pi}{4}$, alors $\vec u\cdot(-\vec v)=\vec u\cdot\vec v$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Cosinus de l'angle avec un produit scalaire positif`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=2$, $\|\vec v\|=7$ et $\vec u\cdot\vec v=7$. Quelle est la valeur de $\cos(\vec v,\vec u)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Produit scalaire avec l'opposé de v`, prompt: r`Si $\vec u\cdot\vec v=-8$, que vaut $\vec u\cdot(-\vec v)$ ?`, type: "short", answer: { type: "short", accepted: ["8"] }, difficulty: 3 },
    { title: r`Produit scalaire avec l'opposé d'un vecteur`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=4$, $\|\vec v\|=3$ et $(\vec u,\vec v)=\frac{\pi}{3}$. Que vaut $\vec u\cdot(-\vec v)$ ?`, type: "qcm", options: [r`$-6$`, r`$6$`, r`$-12$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur la symétrie du produit scalaire`, prompt: r`Quelles affirmations sont vraies pour deux vecteurs non nuls $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\vec v\cdot\vec u$.`, r`Le signe de $\vec u\cdot\vec v$ ne dit rien sur la longueur des vecteurs.`, r`$\vec u\cdot(-\vec v)=-\vec u\cdot\vec v$.`, r`Si $\vec u\cdot\vec v=0$, alors $\vec u=\vec v$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Symétrie avec un angle de 2pi/3`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=3$, $\|\vec v\|=5$ et $(\vec u,\vec v)=\frac{2\pi}{3}$. Que vaut $\vec v\cdot\vec u$ ?`, type: "numeric", answer: { type: "numeric", value: -7.5 }, difficulty: 4 },
    { title: r`Symétrie avec un angle de pi/3`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\|\vec u\|=4$, $\|\vec v\|=4$ et $(\vec u,\vec v)=\frac{\pi}{3}$. Que vaut $\vec v\cdot\vec u$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Nature de l'angle d'après le signe`, prompt: r`Dans un triangle $ABC$, on a $\overrightarrow{AB}\cdot\overrightarrow{AC}=-6$. L'angle $\widehat{BAC}$ est-il aigu, droit ou obtus ?`, type: "short", answer: { type: "short", accepted: ["obtus"] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p2-s0": [
    { title: r`Développer une somme de vecteurs`, prompt: r`On sait que $\|\vec u\|=4$, $\|\vec v\|=2$ et $\vec u\cdot\vec v=3$. Que vaut $\|\vec u+\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 1 },
    { title: r`Reconnaître le développement de la somme`, prompt: r`Quelle égalité est vraie pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "qcm", options: [r`$\|\vec u+\vec v\|^2=\|\vec u\|^2+\vec u\cdot\vec v+\|\vec v\|^2$`, r`$\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$`, r`$\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v-\|\vec v\|^2$`, r`$\|\vec u+\vec v\|^2=\|\vec u-\vec v\|^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Carré scalaire et norme`, prompt: r`Vrai ou faux : pour tout vecteur $\vec u$, on a $\vec u\cdot\vec u=\|\vec u\|^2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Affirmations sur les développements`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout vecteur $\vec u$, $\vec u\cdot\vec u=\|\vec u\|^2$.`, r`Pour tout vecteur $\vec u$, $\|\vec u\|^2\ge 0$.`, r`Pour tout vecteur $\vec u$ et tout vecteur $\vec v$, $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.`, r`Pour tout vecteur $\vec u$ et tout vecteur $\vec v$, $\|\vec u-\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Développer une différence de vecteurs`, prompt: r`On sait que $\|\vec u\|=5$, $\|\vec v\|=1$ et $\vec u\cdot\vec v=-2$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 1 },
    { title: r`Retrouver le produit scalaire`, prompt: r`On sait que $\|\vec u\|=3$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|^2=41$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Carré scalaire nul`, prompt: r`Vrai ou faux : pour tout vecteur $\vec u$, on a $\vec u\cdot\vec u=0$ si et seulement si $\vec u=\vec 0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Calcul numérique de la somme`, prompt: r`On sait que $\|\vec u\|=2$, $\|\vec v\|=5$ et $\vec u\cdot\vec v=-3$. Que vaut $\|\vec u+\vec v\|^2$ ?`, type: "qcm", options: [r`$21$`, r`$27$`, r`$29$`, r`$23$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Comparer somme et différence`, prompt: r`On sait que $\|\vec u\|=2$, $\|\vec v\|=3$ et $\vec u\cdot\vec v=1$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\|\vec u+\vec v\|^2=15$.`, r`$\|\vec u-\vec v\|^2=13$.`, r`$\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4$.`, r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=26$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Produit scalaire nul`, prompt: r`On sait que $\|\vec u\|=6$, $\|\vec v\|=2$ et $\|\vec u-\vec v\|^2=40$. Que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$-2$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Passer de la somme à la différence`, prompt: r`On sait que $\|\vec u\|=3$, $\|\vec v\|=5$ et $\|\vec u+\vec v\|^2=49$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "qcm", options: [r`$13$`, r`$25$`, r`$19$`, r`$31$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Différence des carrés`, prompt: r`Vrai ou faux : pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Produit scalaire à partir des normes`, prompt: r`On sait que $\|\vec u\|=4$, $\|\vec v\|=3$ et $\|\vec u+\vec v\|=5$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Propriétés des carrés de normes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$.`, r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.`, r`$\|\vec u+\vec v\|^2=\|\vec u-\vec v\|^2$ si et seulement si $\vec u\cdot\vec v=0$.`, r`$\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$ pour tous vecteurs $\vec u$ et $\vec v$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Différence de carrés avec un produit négatif`, prompt: r`On sait que $\|\vec u\|=2$, $\|\vec v\|=3$ et $\vec u\cdot\vec v=-4$. Que vaut $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 3 },
    { title: r`Deux carrés à comparer`, prompt: r`On sait que $\|\vec u\|=2$, $\|\vec v\|=3$ et $\|\vec u+\vec v\|^2=19$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "qcm", options: [r`$7$`, r`$13$`, r`$25$`, r`$31$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Condition d'orthogonalité`, prompt: r`Vrai ou faux : si $\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$, alors $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Retrouver la somme des carrés`, prompt: r`On sait que $\|\vec u\|=5$, $\|\vec v\|=2$ et $\|\vec u-\vec v\|^2=37$. Que vaut $\|\vec u+\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 4 },
    { title: r`Norme d'une somme et différence`, prompt: r`On sait que $\|\vec u\|=1$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|=\sqrt{21}$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "qcm", options: [r`$9$`, r`$11$`, r`$13$`, r`$15$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Produit scalaire avec de grands vecteurs`, prompt: r`On sait que $\|\vec u\|=6$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|^2=68$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p2-s1": [
    { title: r`Calculer un produit scalaire par polarisation`, prompt: r`On sait que $\|\vec u\|=3$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|^2=37$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Reconnaître une identité de polarisation`, prompt: r`Quelle égalité est vraie pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "qcm", options: [r`$\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2+\|\vec u\|^2+\|\vec v\|^2\right)$`, r`$\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$`, r`$\vec u\cdot\vec v=\frac12\left(\|\vec u-\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$`, r`$\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2+\|\vec v\|^2\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Polarisation par la différence`, prompt: r`Vrai ou faux : pour tous vecteurs $\vec u$ et $\vec v$, on a $\vec u\cdot\vec v=\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Formules de polarisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$.`, r`$\vec u\cdot\vec v=\frac12\left(\|\vec u\|^2+\|\vec v\|^2-\|\vec u-\vec v\|^2\right)$.`, r`$\vec u\cdot\vec v=\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)$.`, r`$\vec u\cdot\vec v=\frac14\left(\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2\right)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Produit scalaire à partir de la différence`, prompt: r`On sait que $\|\vec u\|=5$, $\|\vec v\|=2$ et $\|\vec u-\vec v\|^2=21$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Isoler le produit scalaire`, prompt: r`On sait que $\|\vec u\|=2$, $\|\vec v\|=3$ et $\|\vec u+\vec v\|^2=19$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Orthogonalité et carré de la somme`, prompt: r`Vrai ou faux : pour tous vecteurs $\vec u$ et $\vec v$, on a $\vec u\cdot\vec v=0$ si et seulement si $\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Retrouver un produit scalaire positif`, prompt: r`On sait que $\|\vec u\|=1$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|^2=21$. Que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$4$`, r`$3$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculs avec un produit négatif`, prompt: r`On sait que $\|\vec u\|=2$, $\|\vec v\|=5$ et $\vec u\cdot\vec v=-3$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\|\vec u+\vec v\|^2=23$.`, r`$\|\vec u-\vec v\|^2=35$.`, r`$\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)=-3$.`, r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=52$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit scalaire par la somme`, prompt: r`On sait que $\|\vec u\|=3$, $\|\vec v\|=1$ et $\|\vec u+\vec v\|^2=16$. Que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$2$`, r`$6$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Polarisation par les deux carrés`, prompt: r`On sait que $\|\vec u+\vec v\|^2=45$ et $\|\vec u-\vec v\|^2=17$. Que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$5$`, r`$6$`, r`$7$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Utilisation sans angle`, prompt: r`Vrai ou faux : l'identité $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$ permet de calculer $\vec u\cdot\vec v$ sans connaître la mesure de l'angle entre $\vec u$ et $\vec v$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Isoler le double du produit scalaire`, prompt: r`On sait que $\|\vec u\|=4$, $\|\vec v\|=3$ et $\|\vec u-\vec v\|^2=13$. Que vaut $2\,\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Vérifier les formules`, prompt: r`On sait que $\|\vec u\|=1$, $\|\vec v\|=2$ et $\vec u\cdot\vec v=-1$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\|\vec u+\vec v\|^2=3$.`, r`$\|\vec u-\vec v\|^2=7$.`, r`$\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)=-1$.`, r`$\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme des carrés des normes`, prompt: r`On sait que $\|\vec u+\vec v\|^2=50$ et $\|\vec u-\vec v\|^2=18$. Que vaut $\|\vec u\|^2+\|\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 34 }, difficulty: 3 },
    { title: r`Double produit scalaire`, prompt: r`On sait que $\|\vec u\|=2$, $\|\vec v\|=5$ et $\vec u\cdot\vec v=4$. Que vaut $\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2$ ?`, type: "qcm", options: [r`$4$`, r`$8$`, r`$16$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Différence des carrés`, prompt: r`Vrai ou faux : pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=2\,\vec u\cdot\vec v$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Produit scalaire par différence`, prompt: r`On sait que $\|\vec u+\vec v\|^2=61$ et $\|\vec u-\vec v\|^2=13$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Différence des carrés pour un produit négatif`, prompt: r`On sait que $\|\vec u\|=5$, $\|\vec v\|=1$ et $\vec u\cdot\vec v=-2$. Que vaut $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2$ ?`, type: "qcm", options: [r`$-4$`, r`$4$`, r`$8$`, r`$-8$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Carré de la somme à partir des normes`, prompt: r`On sait que $\|\vec u\|^2+\|\vec v\|^2=41$ et $\vec u\cdot\vec v=5$. Que vaut $\|\vec u+\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 51 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p2-s2": [
    { title: r`Somme des carrés des diagonales`, prompt: r`On sait que $\|\vec u\|=2$ et $\|\vec v\|=3$. Que vaut $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 1 },
    { title: r`Reconnaître l'identité du parallélogramme`, prompt: r`Quelle égalité est vraie pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "qcm", options: [r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$`, r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$`, r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=4(\|\vec u\|^2+\|\vec v\|^2)$`, r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2-\|\vec v\|^2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Formule du parallélogramme`, prompt: r`Vrai ou faux : pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Interprétation géométrique`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.`, r`Dans un parallélogramme, la somme des carrés des diagonales est égale à la somme des carrés des quatre côtés.`, r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|-\|\vec v\|)^2$.`, r`Si $\|\vec u\|=\|\vec v\|$, alors $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=4\|\vec u\|^2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Calculer une somme de carrés`, prompt: r`On sait que $\|\vec u\|=4$ et $\|\vec v\|=1$. Que vaut $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 34 }, difficulty: 1 },
    { title: r`Retrouver le carré de la différence`, prompt: r`On sait que $\|\vec u\|=3$, $\|\vec v\|=2$ et $\|\vec u+\vec v\|^2=19$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Égalité avec le seul carré de la somme`, prompt: r`Vrai ou faux : pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2\|\vec u+\vec v\|^2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Calculer la différence connaissant la somme`, prompt: r`On sait que $\|\vec u\|=5$, $\|\vec v\|=2$ et $\|\vec u+\vec v\|^2=45$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "qcm", options: [r`$9$`, r`$11$`, r`$17$`, r`$13$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vérifications numériques`, prompt: r`On sait que $\|\vec u\|=1$ et $\|\vec v\|=3$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=20$.`, r`Si $\vec u\cdot\vec v=0$, alors $\|\vec u+\vec v\|^2=10$.`, r`Si $\vec u\cdot\vec v=0$, alors $\|\vec u-\vec v\|^2=10$.`, r`$\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=2\,\vec u\cdot\vec v$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Diagonales d'un parallélogramme`, prompt: r`Un parallélogramme est construit sur des vecteurs $\vec u$ et $\vec v$ de normes respectives $4$ et $3$. Que vaut la somme des carrés de ses diagonales ?`, type: "qcm", options: [r`$50$`, r`$25$`, r`$100$`, r`$7$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Retrouver la somme des carrés des normes`, prompt: r`On sait que $\|\vec u+\vec v\|^2=32$ et $\|\vec u-\vec v\|^2=18$. Que vaut $\|\vec u\|^2+\|\vec v\|^2$ ?`, type: "qcm", options: [r`$20$`, r`$22$`, r`$25$`, r`$50$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Vérifier la formule`, prompt: r`Vrai ou faux : si $\|\vec u\|=2$ et $\|\vec v\|=3$, alors $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=26$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Calculer le carré de la somme`, prompt: r`On sait que $\|\vec u\|=6$, $\|\vec v\|=4$ et $\|\vec u-\vec v\|^2=32$. Que vaut $\|\vec u+\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 3 },
    { title: r`Exploiter les deux diagonales`, prompt: r`On sait que $\|\vec u+\vec v\|^2=40$ et $\|\vec u-\vec v\|^2=24$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\|\vec u\|^2+\|\vec v\|^2=32$.`, r`$\|\vec u\|^2+\|\vec v\|^2=64$.`, r`$4\,\vec u\cdot\vec v=16$.`, r`$\vec u\cdot\vec v=4$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Calcul numérique de l'autre diagonale`, prompt: r`On sait que $\|\vec u\|=1$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|^2=27$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Retrouver la somme à partir de la différence`, prompt: r`On sait que $\|\vec u\|=3$, $\|\vec v\|=4$ et $\|\vec u-\vec v\|^2=41$. Que vaut $\|\vec u+\vec v\|^2$ ?`, type: "qcm", options: [r`$7$`, r`$9$`, r`$11$`, r`$15$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Retrouver une diagonale`, prompt: r`Vrai ou faux : l'identité du parallélogramme permet de calculer $\|\vec u+\vec v\|^2$ lorsque l'on connaît $\|\vec u\|$, $\|\vec v\|$ et $\|\vec u-\vec v\|$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Diagonales avec de grandes normes`, prompt: r`On sait que $\|\vec u\|=5$, $\|\vec v\|=3$ et $\|\vec u+\vec v\|^2=52$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Somme des carrés des diagonales`, prompt: r`On sait que $\|\vec u\|=5$, $\|\vec v\|=1$ et $\|\vec u+\vec v\|^2=32$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "qcm", options: [r`$16$`, r`$18$`, r`$20$`, r`$22$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Produit scalaire et identité`, prompt: r`On sait que $\|\vec u\|=2$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|^2=36$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p3-s0": [
    { title: r`Produit scalaire de deux vecteurs`, prompt: r`Dans un repère orthonormé, on considère $\vec u(3;4)$ et $\vec v(2;-1)$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Formule analytique du produit scalaire`, prompt: r`Dans un repère orthonormé, $\vec u(x;y)$ et $\vec v(x';y')$. Que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$xx'+yy'$`, r`$xx'-yy'$`, r`$xy'+yx'$`, r`$xy'-yx'$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Norme dans un repère orthonormé`, prompt: r`Vrai ou faux : dans un repère orthonormé, le vecteur $\vec u(x;y)$ vérifie $\|\vec u\|=\sqrt{x^2+y^2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Propriétés analytiques`, prompt: r`Dans un repère orthonormé, $\vec u(x;y)$ et $\vec v(x';y')$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\vec u\cdot\vec v=xx'+yy'$.`, r`$\|\vec u\|^2=x^2+y^2$.`, r`$\vec u\perp\vec v$ si et seulement si $xx'+yy'=0$.`, r`$\|\vec u\|=x+y$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Carré de la norme`, prompt: r`Dans un repère orthonormé, $\vec u(1;-2)$. Que vaut $\|\vec u\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Calculer un produit scalaire`, prompt: r`Dans un repère orthonormé, $\vec u(2;3)$ et $\vec v(4;-1)$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Tester l'orthogonalité`, prompt: r`Vrai ou faux : dans un repère orthonormé, les vecteurs $\vec u(2;1)$ et $\vec v(1;-2)$ sont orthogonaux. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Produit scalaire avec un négatif`, prompt: r`Dans un repère orthonormé, $\vec u(-1;5)$ et $\vec v(3;2)$. Que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$13$`, r`$-17$`, r`$7$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Coordonnées et distance`, prompt: r`Dans un repère orthonormé, on donne $A(-1;2)$ et $B(3;5)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$AB^2=25$.`, r`$AB=5$.`, r`$\overrightarrow{AB}(4;3)$.`, r`$\overrightarrow{AB}(2;7)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Orthogonalité et paramètre`, prompt: r`Dans un repère orthonormé, $\vec u(2;-1)$ et $\vec v(t;4)$. Pour quelle valeur de $t$ ces vecteurs sont-ils orthogonaux ?`, type: "qcm", options: [r`$-2$`, r`$4$`, r`$8$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Carré d'une distance`, prompt: r`Dans un repère orthonormé, on donne $A(2;-1)$ et $B(5;3)$. Que vaut $AB^2$ ?`, type: "qcm", options: [r`$5$`, r`$25$`, r`$49$`, r`$7$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Orthogonalité de deux vecteurs`, prompt: r`Vrai ou faux : dans un repère orthonormé, les vecteurs $\vec u(3;4)$ et $\vec v(-4;3)$ sont orthogonaux. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Double du produit scalaire`, prompt: r`Dans un repère orthonormé, $\vec u(1;-3)$ et $\vec v(2;5)$. Que vaut $2\,\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: -26 }, difficulty: 3 },
    { title: r`Produit scalaire et normes`, prompt: r`Dans un repère orthonormé, $\vec u(3;-2)$ et $\vec v(1;4)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\vec u\cdot\vec v=-5$.`, r`$\|\vec u\|^2=13$.`, r`$\|\vec v\|^2=17$.`, r`$\|\vec u+\vec v\|^2=50$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Carré de la norme d'une somme`, prompt: r`Dans un repère orthonormé, $\vec u(2;1)$ et $\vec v(1;-3)$. Que vaut $\|\vec u+\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Carré de la norme d'une différence`, prompt: r`Dans un repère orthonormé, $\vec u(3;1)$ et $\vec v(-2;4)$. Que vaut $\|\vec u-\vec v\|^2$ ?`, type: "qcm", options: [r`$10$`, r`$20$`, r`$34$`, r`$68$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Caractérisation analytique de l'orthogonalité`, prompt: r`Vrai ou faux : dans un repère orthonormé, si $\vec u(x;y)$ et $\vec v(x';y')$ vérifient $xx'+yy'=0$, alors $\vec u$ et $\vec v$ sont orthogonaux. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Distance entre deux points`, prompt: r`Dans un repère orthonormé, on donne $A(-2;3)$ et $B(1;-1)$. Que vaut $AB^2$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 4 },
    { title: r`Paramètre pour l'orthogonalité`, prompt: r`Dans un repère orthonormé, $\vec u(t;2)$ et $\vec v(3;-4)$. Pour quelle valeur de $t$ ces vecteurs sont-ils orthogonaux ?`, type: "qcm", options: [r`$\frac83$`, r`$-\frac83$`, r`$6$`, r`$-6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Combinaison de produit scalaire et de norme`, prompt: r`Dans un repère orthonormé, $\vec u(2;-5)$ et $\vec v(-3;1)$. Que vaut $\vec u\cdot\vec v+\|\vec u\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p3-s1": [
    { title: r`Produit scalaire dans une base non orthonormée`, prompt: r`Dans un repère non orthonormé $(O;\vec i;\vec j)$, on sait que $\|\vec i\|=2$, $\|\vec j\|=1$ et $\vec i\cdot\vec j=0$. Pour $\vec u(1;3)$ et $\vec v(2;-1)$, que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Validité de la formule analytique`, prompt: r`Dans un repère non orthonormé, la formule $\vec u\cdot\vec v=xx'+yy'$ est-elle valable ?`, type: "qcm", options: [r`Oui, dans tout repère.`, r`Non, elle utilise l'orthonormalité de la base.`, r`Oui, si les coordonnées sont positives.`, r`Non, il faut écrire $(xx';yy')$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Domaine de validité de la formule`, prompt: r`Vrai ou faux : la formule $\vec u\cdot\vec v=xx'+yy'$ pour le produit scalaire n'est valable que dans un repère orthonormé. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Pourquoi la formule peut échouer`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dans un repère non orthonormé, $\vec u\cdot\vec v$ n'est pas toujours égal à $xx'+yy'$.`, r`Dans un repère orthonormé, $\vec u\cdot\vec v=xx'+yy'$.`, r`Si les vecteurs de base ne sont pas de norme $1$, la formule $xx'+yy'$ peut être fausse.`, r`La formule $\vec u\cdot\vec v=xx'+yy'$ reste vraie dans tout repère.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Norme dans une base non orthonormée`, prompt: r`Dans un repère non orthonormé $(O;\vec i;\vec j)$, on sait que $\|\vec i\|=2$, $\|\vec j\|=1$ et $\vec i\cdot\vec j=0$. Pour $\vec u(2;1)$, que vaut $\|\vec u\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 1 },
    { title: r`Produit scalaire avec des normes inversées`, prompt: r`Dans un repère non orthonormé $(O;\vec i;\vec j)$, on sait que $\|\vec i\|=1$, $\|\vec j\|=2$ et $\vec i\cdot\vec j=0$. Pour $\vec u(3;1)$ et $\vec v(-1;2)$, que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Formule usuelle en défaut`, prompt: r`Vrai ou faux : dans un repère où $\vec i\cdot\vec i=4$, $\vec j\cdot\vec j=1$ et $\vec i\cdot\vec j=0$, le vecteur $\vec u(x;y)$ vérifie $\|\vec u\|=\sqrt{x^2+y^2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Calcul dans une base de longueurs 2 et 1`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=2$, $\|\vec j\|=1$ et $\vec i\cdot\vec j=0$. Pour $\vec u(1;-2)$ et $\vec v(3;1)$, que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$10$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Formules dans une base orthogonale non normée`, prompt: r`Dans un repère où $\vec i\cdot\vec i=4$, $\vec j\cdot\vec j=1$ et $\vec i\cdot\vec j=0$, on considère $\vec u(x;y)$ et $\vec v(x';y')$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\vec u\cdot\vec v=4xx'+yy'$.`, r`$\|\vec u\|^2=4x^2+y^2$.`, r`$\vec u\cdot\vec v=xx'+yy'$ pour tous les vecteurs.`, r`Si $x=1$ et $y=0$, alors $\|\vec u\|=2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Produit scalaire dans une base très étirée`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=2$, $\|\vec j\|=5$ et $\vec i\cdot\vec j=0$. Pour $\vec u(1;1)$ et $\vec v(1;-1)$, que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$-21$`, r`$21$`, r`$-29$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Base de vecteurs non orthogonaux`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=\|\vec j\|=1$ et $\vec i\cdot\vec j=\frac12$. Pour $\vec u(1;0)$ et $\vec v(0;1)$, que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Termes croisés`, prompt: r`Vrai ou faux : dans un repère où $\vec i\cdot\vec j\ne 0$, le produit scalaire de $\vec u(x;y)$ et $\vec v(x';y')$ dépend aussi des termes croisés $xy'$ et $yx'$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Double produit scalaire avec terme croisé`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=\|\vec j\|=1$ et $\vec i\cdot\vec j=\frac12$. Pour $\vec u(2;1)$ et $\vec v(1;3)$, que vaut $2\,\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Norme avec un terme croisé`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=\|\vec j\|=1$ et $\vec i\cdot\vec j=\frac12$. Pour $\vec u(1;1)$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\|\vec u\|^2=3$.`, r`$\vec u\cdot\vec u=3$.`, r`$\|\vec u\|=\sqrt3$.`, r`$\vec u\cdot\vec i=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Norme d'une somme dans une base non normée`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=2$, $\|\vec j\|=1$ et $\vec i\cdot\vec j=0$. Pour $\vec u(1;2)$ et $\vec v(2;-3)$, que vaut $\|\vec u+\vec v\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 3 },
    { title: r`Norme d'une différence dans une base non normée`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=2$, $\|\vec j\|=1$ et $\vec i\cdot\vec j=0$. Pour $\vec u(2;1)$ et $\vec v(1;-4)$, que vaut $\|\vec u-\vec v\|^2$ ?`, type: "qcm", options: [r`$21$`, r`$25$`, r`$29$`, r`$41$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Orthogonalité et formule usuelle`, prompt: r`Vrai ou faux : dans un repère non orthonormé, si $\vec u(x;y)$ et $\vec v(x';y')$ sont orthogonaux, alors nécessairement $xx'+yy'=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Produit scalaire avec un terme croisé positif`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=\|\vec j\|=1$ et $\vec i\cdot\vec j=\frac12$. Pour $\vec u(2;-1)$ et $\vec v(1;4)$, que vaut $2\,\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Base de longueurs 3 et 2`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=3$, $\|\vec j\|=2$ et $\vec i\cdot\vec j=0$. Pour $\vec u(1;2)$ et $\vec v(2;-1)$, que vaut $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$10$`, r`$8$`, r`$18$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Terme croisé négatif`, prompt: r`Dans un repère non orthonormé, on sait que $\|\vec i\|=\|\vec j\|=1$ et $\vec i\cdot\vec j=-\frac12$. Pour $\vec u(1;1)$ et $\vec v(2;-1)$, que vaut $2\,\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p4-s0": [
    { title: r`Produit scalaire de $\vec u(3;-2)$ et $\vec v(4;6)$`, prompt: r`Dans un repère orthonormé, on considère les vecteurs $\vec u(3;-2)$ et $\vec v(4;6)$. Que vaut le produit scalaire $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Caractérisation de l'orthogonalité`, prompt: r`Vrai ou faux : pour tous vecteurs $\vec u$ et $\vec v$ du plan, on a $\vec u\perp\vec v$ si et seulement si $\vec u\cdot\vec v=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Angle entre deux vecteurs non nuls orthogonaux`, prompt: r`Soient $\vec u$ et $\vec v$ deux vecteurs non nuls tels que $\vec u\cdot\vec v=0$. Que vaut l'angle $(\vec u,\vec v)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{\pi}{2}$`, r`$\pi$`, r`$\frac{\pi}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Paramètre pour rendre $\vec u(2;5)$ et $\vec v(x;-4)$ orthogonaux`, prompt: r`Dans un repère orthonormé, on considère $\vec u(2;5)$ et $\vec v(x;-4)$, où $x$ est un réel. Pour quelle valeur de $x$ les vecteurs $\vec u$ et $\vec v$ sont-ils orthogonaux ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Orthogonalité du vecteur nul`, prompt: r`Par convention, à quels vecteurs le vecteur nul $\vec 0$ est-il orthogonal ?`, type: "qcm", options: [r`à aucun vecteur`, r`au seul vecteur nul`, r`à tout vecteur du plan`, r`aux seuls vecteurs colinéaires à $\vec 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit scalaire de $\vec u(3;4)$ et $\vec v(4;-3)$`, prompt: r`Dans un repère orthonormé, on considère les vecteurs $\vec u(3;4)$ et $\vec v(4;-3)$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Un produit nul impose-t-il un vecteur nul ?`, prompt: r`Vrai ou faux : si $\vec u\cdot\vec v=0$, alors l'un au moins des vecteurs $\vec u$ ou $\vec v$ est le vecteur nul.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Produit scalaire de $\vec u(1;2)$ et $\vec v(3;1)$`, prompt: r`Dans un repère orthonormé, on considère les vecteurs $\vec u(1;2)$ et $\vec v(3;1)$. Que vaut le produit scalaire $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Paires de vecteurs orthogonaux`, prompt: r`Dans un repère orthonormé, parmi les paires de vecteurs suivantes, lesquelles sont orthogonales ?`, type: "multi", options: [r`$\vec u(1;2)$ et $\vec v(2;-1)$`, r`$\vec u(3;1)$ et $\vec v(-1;3)$`, r`$\vec u(2;5)$ et $\vec v(5;-2)$`, r`$\vec u(1;3)$ et $\vec v(3;1)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit scalaire de $\vec u(2;-3)$ et $\vec v(5;4)$`, prompt: r`Dans un repère orthonormé, on considère les vecteurs $\vec u(2;-3)$ et $\vec v(5;4)$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Justification de l'équivalence par le cosinus`, prompt: r`Pour $\vec u$ et $\vec v$ non nuls, on sait que $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. Pourquoi $\vec u\cdot\vec v=0$ équivaut-il à $\cos(\vec u,\vec v)=0$ ?`, type: "qcm", options: [r`car $\|\vec u\|$ et $\|\vec v\|$ sont non nuls`, r`car $\cos(\vec u,\vec v)$ est toujours égal à $0$`, r`car l'angle $(\vec u,\vec v)$ vaut toujours $0$`, r`car $\|\vec u\|=\|\vec v\|=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Équivalence pour des vecteurs non nuls`, prompt: r`Vrai ou faux : pour deux vecteurs non nuls $\vec u$ et $\vec v$, on a $\vec u\cdot\vec v=0$ si et seulement si $(\vec u,\vec v)=\frac{\pi}{2}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Paramètre $k$ pour $\vec u(3;-1)$ et $\vec v(2;k)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(3;-1)$ et $\vec v(2;k)$, où $k$ est un réel. Pour quelle valeur de $k$ les vecteurs $\vec u$ et $\vec v$ sont-ils orthogonaux ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Propriétés de l'orthogonalité et du vecteur nul`, prompt: r`Parmi les affirmations suivantes sur l'orthogonalité, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout vecteur $\vec v$, on a $\vec 0\cdot\vec v=0$.`, r`Si $\vec u\cdot\vec v=0$, alors $\vec u$ et $\vec v$ sont orthogonaux.`, r`Si $\vec u\cdot\vec v=0$ avec $\vec u\ne\vec 0$, alors $\vec v$ peut être le vecteur nul.`, r`Si $\vec u\perp\vec v$, alors $\vec u\cdot\vec v=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paramètre $a$ pour $\vec u(3;2)$ et $\vec v(a;3)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(3;2)$ et $\vec v(a;3)$, où $a$ est un réel. Pour quelle valeur de $a$ les vecteurs $\vec u$ et $\vec v$ sont-ils orthogonaux ?`, type: "qcm", options: [r`$2$`, r`$-\frac{9}{2}$`, r`$-\frac{3}{2}$`, r`$-2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Paramètre $k$ pour $\vec u(2;3)$ et $\vec v(k;k-1)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(2;3)$ et $\vec v(k;k-1)$, où $k$ est un réel. Pour quelle valeur de $k$ les vecteurs $\vec u$ et $\vec v$ sont-ils orthogonaux ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 4 },
    { title: r`Unicité d'un vecteur orthogonal`, prompt: r`Vrai ou faux : si $\vec u\cdot\vec v=0$ et $\vec u\cdot\vec w=0$ avec $\vec u\ne\vec 0$, alors nécessairement $\vec v=\vec w$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Paramètre $x$ pour $\vec u(2;x)$ et $\vec v(3;-4)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(2;x)$ et $\vec v(3;-4)$, où $x$ est un réel. Pour quelle valeur de $x$ les vecteurs $\vec u$ et $\vec v$ sont-ils orthogonaux ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Affirmation correcte sur l'orthogonalité`, prompt: r`Parmi les affirmations suivantes, laquelle est correcte ?`, type: "qcm", options: [r`Si $\vec u\cdot\vec v=0$, alors $\vec u=\vec 0$ ou $\vec v=\vec 0$.`, r`Le vecteur nul n'est orthogonal à aucun vecteur.`, r`Pour tous vecteurs $\vec u$ et $\vec v$, on a $\vec u\perp\vec v$ si et seulement si $\vec u\cdot\vec v=0$.`, r`$\vec u\cdot\vec v=0$ équivaut à $(\vec u,\vec v)=\pi$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Synthèse sur la caractérisation de l'orthogonalité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous vecteurs $\vec u$ et $\vec v$, $\vec u\cdot\vec v=0$ équivaut à $\vec u\perp\vec v$.`, r`Pour $\vec u$ et $\vec v$ non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$.`, r`Pour $\vec u$ et $\vec v$ non nuls, si $\vec u\cdot\vec v=0$, alors $\cos(\vec u,\vec v)=0$.`, r`Si $\vec u\cdot\vec v=0$ avec $\vec u\ne\vec 0$ et $\vec v\ne\vec 0$, alors $\vec u$ et $\vec v$ sont colinéaires.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p4-s1": [
    { title: r`Norme de $\vec u(3;4)$`, prompt: r`Dans un repère orthonormé, on considère le vecteur $\vec u(3;4)$. Quelle est la norme $\|\vec u\|$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Intervalle de l'angle $(\vec u,\vec v)$`, prompt: r`Vrai ou faux : pour deux vecteurs non nuls $\vec u$ et $\vec v$, l'angle $(\vec u,\vec v)$ appartient à l'intervalle $[0;\pi]$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Angle entre $\vec u(1;0)$ et $\vec v(1;1)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(1;0)$ et $\vec v(1;1)$. Que vaut l'angle $(\vec u,\vec v)$ ?`, type: "qcm", options: [r`$\frac{\pi}{6}$`, r`$\frac{\pi}{3}$`, r`$\frac{\pi}{4}$`, r`$\frac{\pi}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit scalaire de $\vec u(1;2)$ et $\vec v(3;1)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(1;2)$ et $\vec v(3;1)$. Que vaut le produit scalaire $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Angle dont le cosinus vaut $\frac{1}{2}$`, prompt: r`Soient $\vec u$ et $\vec v$ deux vecteurs non nuls tels que $\cos(\vec u,\vec v)=\frac{1}{2}$. Que vaut l'angle $(\vec u,\vec v)$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{6}$`, r`$\frac{2\pi}{3}$`, r`$\frac{\pi}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Cosinus de l'angle entre $\vec u(2;0)$ et $\vec v(1;\sqrt 3)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(2;0)$ et $\vec v(1;\sqrt 3)$. Quelle est la valeur de $\cos(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Signe du cosinus et angle obtus`, prompt: r`Vrai ou faux : pour deux vecteurs non nuls $\vec u$ et $\vec v$, si $\cos(\vec u,\vec v)<0$, alors l'angle $(\vec u,\vec v)$ est obtus.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Carré de la norme de $\vec u(2;-3)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(2;-3)$. Quelle est la valeur de $\|\vec u\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Valeurs remarquables du cosinus`, prompt: r`Parmi les équivalences suivantes entre un cosinus et un angle $(\vec u,\vec v)\in[0;\pi]$, lesquelles sont correctes ?`, type: "multi", options: [r`$\cos(\vec u,\vec v)=\frac{\sqrt 3}{2}$ et $(\vec u,\vec v)=\frac{\pi}{6}$`, r`$\cos(\vec u,\vec v)=\frac{\sqrt 2}{2}$ et $(\vec u,\vec v)=\frac{\pi}{4}$`, r`$\cos(\vec u,\vec v)=-\frac{1}{2}$ et $(\vec u,\vec v)=\frac{2\pi}{3}$`, r`$\cos(\vec u,\vec v)=0$ et $(\vec u,\vec v)=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit scalaire de $\vec u(1;1)$ et $\vec v(-1;1)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(1;1)$ et $\vec v(-1;1)$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Angle entre $\vec u(1;0)$ et $\vec v(-1;1)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(1;0)$ et $\vec v(-1;1)$. Que vaut l'angle $(\vec u,\vec v)$ ?`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$\frac{2\pi}{3}$`, r`$\pi$`, r`$\frac{3\pi}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Angle de cosinus $\frac{\sqrt 2}{2}$`, prompt: r`Vrai ou faux : pour deux vecteurs non nuls $\vec u$ et $\vec v$, si $\cos(\vec u,\vec v)=\frac{\sqrt 2}{2}$, alors $(\vec u,\vec v)=\frac{\pi}{4}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Cosinus de l'angle entre $\vec u(3;4)$ et $\vec v(4;3)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(3;4)$ et $\vec v(4;3)$. Quelle est la valeur de $\cos(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 3 },
    { title: r`Propriétés du cosinus et du signe du produit scalaire`, prompt: r`Soient $\vec u$ et $\vec v$ deux vecteurs non nuls. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$.`, r`L'angle $(\vec u,\vec v)$ appartient à $[0;\pi]$.`, r`Si $\vec u\cdot\vec v>0$, alors l'angle $(\vec u,\vec v)$ est aigu.`, r`Si $\vec u\cdot\vec v<0$, alors l'angle $(\vec u,\vec v)$ est droit.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Angle entre $\vec u(1;\sqrt 3)$ et $\vec v(1;0)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(1;\sqrt 3)$ et $\vec v(1;0)$. Que vaut l'angle $(\vec u,\vec v)$ ?`, type: "qcm", options: [r`$\frac{\pi}{6}$`, r`$\frac{\pi}{3}$`, r`$\frac{\pi}{2}$`, r`$\frac{\pi}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Mesure en degrés de l'angle entre $\vec u(1;\sqrt 3)$ et $\vec v(\sqrt 3;1)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(1;\sqrt 3)$ et $\vec v(\sqrt 3;1)$. Quelle est la mesure en degrés de l'angle $(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
    { title: r`Produit scalaire positif et angle aigu`, prompt: r`Vrai ou faux : pour deux vecteurs non nuls $\vec u$ et $\vec v$, si $\vec u\cdot\vec v>0$, alors l'angle $(\vec u,\vec v)$ est aigu.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Mesure en degrés de l'angle entre $\vec u(1;0)$ et $\vec v(-\sqrt 3;1)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(1;0)$ et $\vec v(-\sqrt 3;1)$. Quelle est la mesure en degrés de l'angle $(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 150 }, difficulty: 4 },
    { title: r`Angle entre $\vec u(2;0)$ et $\vec v(-1;\sqrt 3)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(2;0)$ et $\vec v(-1;\sqrt 3)$. Que vaut l'angle $(\vec u,\vec v)$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{3\pi}{4}$`, r`$\frac{5\pi}{6}$`, r`$\frac{2\pi}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Synthèse sur le calcul d'un angle`, prompt: r`Soient $\vec u$ et $\vec v$ deux vecteurs non nuls. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$.`, r`L'angle $(\vec u,\vec v)$ appartient à $[0;\pi]$.`, r`Si $\vec u\cdot\vec v=0$, alors $(\vec u,\vec v)=\frac{\pi}{2}$.`, r`Si $\cos(\vec u,\vec v)=-\frac{1}{2}$, alors $(\vec u,\vec v)=\frac{\pi}{3}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p4-s2": [
    { title: r`Produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$ pour $A(0;0)$, $B(2;3)$, $C(-3;2)$`, prompt: r`Dans un repère orthonormé, on considère les points $A(0;0)$, $B(2;3)$ et $C(-3;2)$. Que vaut le produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Caractérisation du triangle rectangle en $A$`, prompt: r`Vrai ou faux : dans un triangle $ABC$, le triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Sommet de l'angle droit lorsque $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$`, prompt: r`Dans un triangle $ABC$, on sait que $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$. En quel sommet le triangle est-il rectangle ?`, type: "qcm", options: [r`en $B$`, r`en $A$`, r`en $C$`, r`le triangle n'est pas rectangle`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Longueur $BC$ pour $A(1;1)$, $B(4;1)$, $C(1;5)$`, prompt: r`Dans un repère orthonormé, on considère $A(1;1)$, $B(4;1)$ et $C(1;5)$. Quelle est la longueur $BC$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Égalité qui prouve un angle droit en $A$`, prompt: r`Dans un triangle $ABC$, laquelle des égalités suivantes permet de conclure que le triangle est rectangle en $A$ ?`, type: "qcm", options: [r`$\overrightarrow{AB}\cdot\overrightarrow{BC}=0$`, r`$\overrightarrow{AC}\cdot\overrightarrow{BC}=0$`, r`$\overrightarrow{AB}\cdot\overrightarrow{AB}=0$`, r`$\overrightarrow{AB}\cdot\overrightarrow{AC}=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Paramètre $k$ pour un triangle rectangle en $A$`, prompt: r`Dans un repère orthonormé, on considère $A(0;0)$, $B(1;2)$ et $C(k;1)$, où $k$ est un réel. Pour quelle valeur de $k$ le triangle $ABC$ est-il rectangle en $A$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Angle droit en $A$ et produit scalaire nul`, prompt: r`Vrai ou faux : dans un triangle $ABC$, si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$, alors le triangle $ABC$ est rectangle en $A$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Carré de la longueur $AB$ pour $A(0;0)$ et $B(2;3)$`, prompt: r`Dans un repère orthonormé, on considère $A(0;0)$, $B(2;3)$ et $C(-3;2)$. Quelle est la valeur de $AB^2$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Reconnaître des triangles rectangles en $A$`, prompt: r`Dans un repère orthonormé, parmi les triangles suivants, lesquels sont rectangles en $A$ ?`, type: "multi", options: [r`$A(0;0)$, $B(1;2)$, $C(2;-1)$`, r`$A(1;1)$, $B(3;1)$, $C(1;4)$`, r`$A(0;0)$, $B(3;1)$, $C(-1;3)$`, r`$A(0;0)$, $B(1;1)$, $C(2;3)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Carré de la longueur $BC$ pour $A(0;0)$, $B(2;3)$, $C(-3;2)$`, prompt: r`Dans un repère orthonormé, on considère $A(0;0)$, $B(2;3)$ et $C(-3;2)$. Quelle est la valeur de $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 2 },
    { title: r`Sommet de l'angle droit lorsque $\overrightarrow{BA}\cdot\overrightarrow{BC}=0$`, prompt: r`Dans un triangle $ABC$, on sait que $\overrightarrow{BA}\cdot\overrightarrow{BC}=0$. En quel sommet le triangle est-il rectangle ?`, type: "qcm", options: [r`en $A$`, r`en $C$`, r`en $B$`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Triangle rectangle et isocèle en $A$`, prompt: r`Vrai ou faux : si dans un triangle $ABC$ on a $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ et $AB=AC$, alors le triangle est rectangle et isocèle en $A$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Paramètre $k$ pour $A(0;0)$, $B(2;1)$, $C(1;k)$`, prompt: r`Dans un repère orthonormé, on considère $A(0;0)$, $B(2;1)$ et $C(1;k)$, où $k$ est un réel. Pour quelle valeur de $k$ le triangle $ABC$ est-il rectangle en $A$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Propriétés du triangle rectangle et du produit scalaire`, prompt: r`Parmi les affirmations suivantes sur un triangle $ABC$, lesquelles sont vraies ?`, type: "multi", options: [r`Le triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$.`, r`Si le triangle est rectangle en $A$, alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$.`, r`Si le triangle est rectangle en $B$, alors $\overrightarrow{BA}\cdot\overrightarrow{BC}=0$.`, r`Si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$, alors le triangle est rectangle en $B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nature du triangle $A(0;0)$, $B(2;3)$, $C(-3;2)$`, prompt: r`Dans un repère orthonormé, on considère $A(0;0)$, $B(2;3)$ et $C(-3;2)$. Quelle est la nature du triangle $ABC$ ?`, type: "qcm", options: [r`rectangle en $B$`, r`isocèle en $A$ mais non rectangle`, r`rectangle et isocèle en $A$`, r`équilatéral`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Carré de la longueur $BC$ pour $A(0;0)$, $B(2;5)$, $C(5;-2)$`, prompt: r`Dans un repère orthonormé, on considère $A(0;0)$, $B(2;5)$ et $C(5;-2)$. Quelle est la valeur de $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 58 }, difficulty: 4 },
    { title: r`Sommet de l'angle droit pour $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$`, prompt: r`Vrai ou faux : dans un triangle $ABC$, si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$, alors l'angle droit est en $B$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Produit scalaire $\overrightarrow{BA}\cdot\overrightarrow{BC}$ pour $A(-2;1)$, $B(1;3)$, $C(3;0)$`, prompt: r`Dans un repère orthonormé, on considère $A(-2;1)$, $B(1;3)$ et $C(3;0)$. Que vaut le produit scalaire $\overrightarrow{BA}\cdot\overrightarrow{BC}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Sommet de l'angle droit du triangle $A(-2;1)$, $B(1;3)$, $C(3;0)$`, prompt: r`Dans un repère orthonormé, on considère $A(-2;1)$, $B(1;3)$ et $C(3;0)$. En quel sommet le triangle $ABC$ est-il rectangle ?`, type: "qcm", options: [r`en $A$`, r`en $B$`, r`en $C$`, r`le triangle n'est pas rectangle`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur le triangle rectangle`, prompt: r`Parmi les affirmations suivantes sur un triangle $ABC$, lesquelles sont vraies ?`, type: "multi", options: [r`Le triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$.`, r`Si le triangle est rectangle en $A$, alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$.`, r`Si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ et $AB=AC$, alors le triangle est rectangle et isocèle en $A$.`, r`Si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$, alors le triangle est rectangle en $B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p4-s3": [
    { title: r`Angle aigu entre les droites de vecteurs $\vec u(1;0)$ et $\vec v(1;1)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(1;0)$ et $\vec v(1;1)$ dans un repère orthonormé. Quelle est la mesure en degrés de l'angle aigu entre ces droites ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 1 },
    { title: r`Cosinus de l'angle aigu entre deux droites`, prompt: r`Vrai ou faux : pour deux droites de vecteurs directeurs $\vec u$ et $\vec v$ non nuls, l'angle aigu $\theta$ entre ces droites vérifie $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Angle aigu entre les droites de vecteurs $\vec u(1;0)$ et $\vec v(-1;1)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(1;0)$ et $\vec v(-1;1)$ dans un repère orthonormé. Quelle est la valeur de l'angle aigu $\theta$ entre ces droites ?`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$\frac{\pi}{3}$`, r`$\frac{\pi}{2}$`, r`$\frac{3\pi}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Angle aigu entre les droites de vecteurs $\vec u(3;0)$ et $\vec v(0;5)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(3;0)$ et $\vec v(0;5)$ dans un repère orthonormé. Quelle est la mesure en degrés de l'angle aigu entre ces droites ?`, type: "numeric", answer: { type: "numeric", value: 90 }, difficulty: 1 },
    { title: r`Formule du cosinus de l'angle entre deux droites`, prompt: r`Pour deux droites de vecteurs directeurs $\vec u$ et $\vec v$ non nuls, laquelle des formules donne le cosinus de l'angle aigu $\theta$ entre ces droites ?`, type: "qcm", options: [r`$\cos\theta=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$`, r`$\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$`, r`$\cos\theta=-\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$`, r`$\cos\theta=\frac{\|\vec u\|\,\|\vec v\|}{|\vec u\cdot\vec v|}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Angle aigu entre les droites de vecteurs $\vec u(1;0)$ et $\vec v(1;\sqrt 3)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(1;0)$ et $\vec v(1;\sqrt 3)$ dans un repère orthonormé. Quelle est la mesure en degrés de l'angle aigu entre ces droites ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 2 },
    { title: r`Produit scalaire négatif et angle obtus d'un triangle`, prompt: r`Vrai ou faux : dans un triangle, si le produit scalaire $\vec u\cdot\vec v$ de deux vecteurs issus d'un même sommet est strictement négatif, alors l'angle intérieur correspondant à ce sommet est obtus.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Valeur de $|\vec u\cdot\vec v|$ pour $\vec u(2;0)$ et $\vec v(1;\sqrt 3)$`, prompt: r`Dans un repère orthonormé, on considère $\vec u(2;0)$ et $\vec v(1;\sqrt 3)$. Quelle est la valeur de $|\vec u\cdot\vec v|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Propriétés de l'angle aigu entre deux droites`, prompt: r`Soient deux droites de vecteurs directeurs $\vec u$ et $\vec v$ non nuls, et soit $\theta$ l'angle aigu entre ces droites. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$.`, r`Si $\vec u\cdot\vec v=0$, alors les droites sont perpendiculaires.`, r`L'angle aigu $\theta$ appartient à $[0;\frac{\pi}{2}]$.`, r`L'angle $\theta$ est toujours égal à l'angle $(\vec u,\vec v)$ sans valeur absolue.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Cosinus de l'angle aigu entre les droites de vecteurs $\vec u(3;4)$ et $\vec v(4;-3)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(3;4)$ et $\vec v(4;-3)$ dans un repère orthonormé. Quelle est la valeur de $\cos\theta$, où $\theta$ est l'angle aigu entre ces droites ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Angle aigu entre les droites de vecteurs $\vec u(1;0)$ et $\vec v(-1;\sqrt 3)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(1;0)$ et $\vec v(-1;\sqrt 3)$ dans un repère orthonormé. Quelle est la valeur de l'angle aigu $\theta$ entre ces droites ?`, type: "qcm", options: [r`$\frac{\pi}{6}$`, r`$\frac{2\pi}{3}$`, r`$\frac{\pi}{3}$`, r`$\frac{\pi}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Droites perpendiculaires et produit scalaire nul`, prompt: r`Vrai ou faux : deux droites de vecteurs directeurs $\vec u$ et $\vec v$ non nuls sont perpendiculaires si et seulement si $\vec u\cdot\vec v=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Angle aigu entre les droites de vecteurs $\vec u(1;1)$ et $\vec v(1;\sqrt 3)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(1;1)$ et $\vec v(1;\sqrt 3)$ dans un repère orthonormé. Quelle est la mesure en degrés de l'angle aigu entre ces droites ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Angle d'un triangle et angle entre deux droites`, prompt: r`Parmi les affirmations suivantes sur les angles d'un triangle et l'angle aigu entre deux droites, lesquelles sont vraies ?`, type: "multi", options: [r`Pour l'angle géométrique d'un triangle, on garde le signe : $\cos\theta=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$.`, r`Un cosinus négatif signale un angle obtus.`, r`Pour l'angle aigu entre deux droites, on prend la valeur absolue : $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$.`, r`Si $\vec u\cdot\vec v<0$, alors l'angle aigu entre les deux droites est obtus.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Angle aigu entre les droites de vecteurs $\vec u(3;1)$ et $\vec v(-1;3)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(3;1)$ et $\vec v(-1;3)$ dans un repère orthonormé. Quelle est la valeur de l'angle aigu $\theta$ entre ces droites ?`, type: "qcm", options: [r`$0$`, r`$\frac{\pi}{4}$`, r`$\frac{\pi}{3}$`, r`$\frac{\pi}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Angle aigu entre les droites de vecteurs $\vec u(1;\sqrt 3)$ et $\vec v(\sqrt 3;1)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(1;\sqrt 3)$ et $\vec v(\sqrt 3;1)$ dans un repère orthonormé. Quelle est la mesure en degrés de l'angle aigu entre ces droites ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
    { title: r`Angle aigu et signe du produit scalaire`, prompt: r`Vrai ou faux : si deux droites ont pour vecteurs directeurs $\vec u$ et $\vec v$ tels que $\vec u\cdot\vec v<0$, alors l'angle aigu entre ces droites est obtus.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Cosinus de l'angle aigu entre les droites de vecteurs $\vec u(\sqrt 3;1)$ et $\vec v(0;1)$`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec u(\sqrt 3;1)$ et $\vec v(0;1)$ dans un repère orthonormé. Quelle est la valeur de $\cos\theta$, où $\theta$ est l'angle aigu entre ces droites ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Angle aigu entre deux droites lorsque $\vec u\cdot\vec v<0$`, prompt: r`Deux droites de vecteurs directeurs $\vec u$ et $\vec v$ forment un angle $(\vec u,\vec v)$ obtus, et $\theta$ désigne l'angle aigu entre ces droites. Laquelle des affirmations suivantes est correcte ?`, type: "qcm", options: [r`$\theta=(\vec u,\vec v)$`, r`$\cos\theta=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$`, r`$\theta=\frac{\pi}{2}$`, r`$\theta=\pi-(\vec u,\vec v)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Synthèse sur l'angle entre deux droites`, prompt: r`Soient deux droites de vecteurs directeurs $\vec u$ et $\vec v$ non nuls, et soit $\theta$ l'angle aigu entre ces droites. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$.`, r`Les droites sont perpendiculaires si et seulement si $\vec u\cdot\vec v=0$.`, r`Pour l'angle géométrique d'un triangle, un produit scalaire négatif correspond à un angle obtus.`, r`L'angle aigu $\theta$ est toujours égal à l'angle $(\vec u,\vec v)$ formé par les vecteurs directeurs.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p5-s0": [
    { title: r`Calcul de $BC^2$ avec $\dfrac{\pi}{3}$`, prompt: r`Dans un triangle $ABC$, on donne $AB=5$, $AC=4$ et $\widehat{BAC}=\dfrac{\pi}{3}$. Que vaut $BC^2$ ?`, type: "qcm", options: [r`$61$`, r`$21$`, r`$41$`, r`$11$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Côté au carré pour un angle de $\dfrac{\pi}{3}$`, prompt: r`Dans un triangle $ABC$, on donne $AB=4$, $AC=6$ et $\widehat{BAC}=\dfrac{\pi}{3}$. Que vaut $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 1 },
    { title: r`Côté opposé dans Al-Kashi`, prompt: r`Dans la formule $a^2=b^2+c^2-2bc\cos\widehat A$, le côté $a$ est-il le côté opposé à l'angle $\widehat A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Cas rectangle en $A$`, prompt: r`Dans un triangle $ABC$ rectangle en $A$, on donne $AB=6$ et $AC=8$. Que vaut $BC$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Al-Kashi lorsque $\widehat A=\dfrac{\pi}{2}$`, prompt: r`Dans un triangle $ABC$, si $\widehat A=\dfrac{\pi}{2}$, que devient la formule $a^2=b^2+c^2-2bc\cos\widehat A$ ?`, type: "qcm", options: [r`$a^2=b^2+c^2+2bc$`, r`$a^2=b^2+c^2-2bc$`, r`$a^2=b^2+c^2$`, r`$a^2=b^2-c^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Côté au carré avec un angle obtus`, prompt: r`Dans un triangle $ABC$, on donne $AB=4$, $AC=6$ et $\widehat{BAC}=\dfrac{2\pi}{3}$. Que vaut $BC^2$ ?`, type: "qcm", options: [r`$76$`, r`$28$`, r`$52$`, r`$100$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Longueur $BC$ pour un angle de $\dfrac{2\pi}{3}$`, prompt: r`Dans un triangle $ABC$, on donne $AB=3$, $AC=5$ et $\widehat{BAC}=\dfrac{2\pi}{3}$. Que vaut $BC$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Angle obtus et comparaison`, prompt: r`Dans un triangle $ABC$, si l'angle $\widehat A$ est obtus, a-t-on $a^2>b^2+c^2$ avec $a=BC$, $b=CA$ et $c=AB$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules d'Al-Kashi correctes`, prompt: r`Dans un triangle $ABC$ avec $a=BC$, $b=CA$ et $c=AB$, lesquelles de ces formules sont correctes ?`, type: "multi", options: [r`$a^2=b^2+c^2-2bc\cos\widehat A$`, r`$b^2=a^2+c^2-2ac\cos\widehat B$`, r`$c^2=a^2+b^2+2ab\cos\widehat C$`, r`$a^2=b^2+c^2-2bc\cos\widehat B$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Calculer $\cos\widehat A$`, prompt: r`Dans un triangle $ABC$, on donne $AB=5$, $AC=8$ et $BC=7$. Que vaut $\cos\widehat A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Retrouver l'angle $\widehat A$`, prompt: r`Dans un triangle $ABC$, on donne $AB=5$, $AC=8$ et $BC=7$. Que vaut l'angle $\widehat A$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{6}$`, r`$\dfrac{\pi}{2}$`, r`$\dfrac{2\pi}{3}$`, r`$\dfrac{\pi}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Cosinus négatif d'un angle obtus`, prompt: r`Dans un triangle $ABC$, on donne $AB=7$, $AC=8$ et $BC=13$. Que vaut $\cos\widehat A$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Angle aigu et comparaison`, prompt: r`Dans un triangle $ABC$ avec $a=BC$, $b=CA$ et $c=AB$, si l'angle $\widehat A$ est aigu, a-t-on $a^2<b^2+c^2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Comparer $a^2$ et $b^2+c^2$`, prompt: r`Dans un triangle $ABC$ avec $a=BC$, $b=CA$ et $c=AB$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $\widehat A$ est obtus, alors $a^2>b^2+c^2$.`, r`Si $\widehat A$ est aigu, alors $a^2<b^2+c^2$.`, r`Si $\widehat A=\dfrac{\pi}{2}$, alors $a^2=b^2+c^2$.`, r`Si $\widehat A$ est obtus, alors $a^2<b^2+c^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Cosinus d'un angle d'un triangle`, prompt: r`Dans un triangle $ABC$, on donne $AB=4$, $AC=5$ et $BC=6$. Que vaut $\cos\widehat A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Repérer une erreur de signe`, prompt: r`Un élève écrit $BC^2=AB^2+AC^2+2 \times AB \times AC \times \cos\widehat A$ dans un triangle $ABC$. Quelle correction faut-il apporter ?`, type: "qcm", options: [r`Rien, la formule est correcte.`, r`Il faut remplacer $+2$ par $-2$ devant $AB \times AC \times \cos\widehat A$.`, r`Il faut remplacer $\cos\widehat A$ par $\sin\widehat A$.`, r`Il faut remplacer $BC^2$ par $BC$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Grand triangle avec angle obtus`, prompt: r`Dans un triangle $ABC$, on donne $AB=6$, $AC=10$ et $\widehat{BAC}=\dfrac{2\pi}{3}$. Que vaut $BC$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Réciproque du théorème de Pythagore`, prompt: r`Dans un triangle $ABC$ avec $a=BC$, $b=CA$ et $c=AB$, on a $a^2=b^2+c^2$. Le triangle est-il rectangle en $A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur Al-Kashi`, prompt: r`Dans un triangle $ABC$ avec $a=BC$, $b=CA$ et $c=AB$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`La démonstration utilise l'égalité vectorielle $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$.`, r`Pour $AB=2$, $AC=3$ et $BC=4$, l'angle $\widehat A$ est obtus.`, r`Pour $AB=5$, $AC=4$ et $BC^2=21$, on a $\widehat{BAC}=\dfrac{\pi}{3}$.`, r`Dans la formule $a^2=b^2+c^2-2bc\cos\widehat A$, si $\widehat A$ est obtus, le terme $-2bc\cos\widehat A$ est négatif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cosinus de $\widehat A$ dans un triangle 5-6-7`, prompt: r`Un triangle $ABC$ a pour côtés $AB=5$, $AC=6$ et $BC=7$. Que vaut $\cos\widehat A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p5-s1": [
    { title: r`Médiane et carré de la longueur`, prompt: r`Dans un triangle $ABC$, on donne $AB=4$, $AC=6$ et $BC=8$. Soit $I$ le milieu de $[BC]$. Que vaut $AI^2$ ?`, type: "qcm", options: [r`$10$`, r`$5$`, r`$20$`, r`$8$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Appliquer le théorème de la médiane`, prompt: r`Dans un triangle $ABC$, on donne $AB=3$, $AC=5$ et $BC=6$. Soit $I$ le milieu de $[BC]$. Que vaut $AI^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Énoncé du théorème de la médiane`, prompt: r`Dans un triangle $ABC$, si $I$ est le milieu de $[BC]$, a-t-on $AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Médiane issue de l'angle droit`, prompt: r`Dans un triangle $ABC$, on donne $AB=6$, $AC=8$ et $BC=10$. Soit $I$ le milieu de $[BC]$. Que vaut $AI$ ?`, type: "qcm", options: [r`$10$`, r`$6$`, r`$5$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Triangle isocèle et médiane`, prompt: r`Dans un triangle $ABC$, on donne $AB=5$, $AC=5$ et $BC=6$. Soit $I$ le milieu de $[BC]$. Que vaut $AI$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Médiane d'un triangle 4-6-8`, prompt: r`Dans un triangle $ABC$, on donne $AB=4$, $AC=6$ et $BC=8$. Soit $I$ le milieu de $[BC]$. Que vaut $AI$ ?`, type: "qcm", options: [r`$4$`, r`$10$`, r`$2\sqrt{5}$`, r`$\sqrt{10}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Carré de la médiane pour un triangle 5-9-10`, prompt: r`Dans un triangle $ABC$, on donne $AB=5$, $AC=9$ et $BC=10$. Soit $I$ le milieu de $[BC]$. Que vaut $AI^2$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 2 },
    { title: r`Triangle isocèle : forme réduite`, prompt: r`Dans un triangle $ABC$ avec $AB=AC$, soit $I$ le milieu de $[BC]$. A-t-on $AI^2=AB^2-\dfrac{BC^2}{4}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la médiane`, prompt: r`Dans un triangle $ABC$, soit $I$ le milieu de $[BC]$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$`, r`$AI^2=\dfrac{AB^2+AC^2}{2}-\dfrac{BC^2}{4}$`, r`Si $AB=AC$, alors $AI^2=AB^2+\dfrac{BC^2}{4}$.`, r`Si $AB=AC$, alors la droite $(AI)$ est perpendiculaire à $(BC)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Médiane d'un triangle rectangle 5-12-13`, prompt: r`Dans un triangle $ABC$, on donne $AB=5$, $AC=12$ et $BC=13$. Soit $I$ le milieu de $[BC]$. Que vaut $AI$ ?`, type: "numeric", answer: { type: "numeric", value: 6.5 }, difficulty: 2 },
    { title: r`Retrouver le côté $BC$`, prompt: r`Dans un triangle $ABC$, on donne $AB=5$, $AC=7$ et la médiane $AI=4$, où $I$ est le milieu de $[BC]$. Que vaut $BC^2$ ?`, type: "qcm", options: [r`$42$`, r`$84$`, r`$21$`, r`$64$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Côté $BC$ à partir de la médiane`, prompt: r`Dans un triangle $ABC$, on donne $AB=6$, $AC=8$ et $AI=\sqrt{13}$, où $I$ est le milieu de $[BC]$. Que vaut $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 148 }, difficulty: 3 },
    { title: r`Réciproque et angle droit`, prompt: r`Dans un triangle $ABC$, $I$ est le milieu de $[BC]$. Si $AI=\dfrac{BC}{2}$, alors $AB^2+AC^2=BC^2$ : le triangle est-il rectangle en $A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Formes équivalentes du théorème`, prompt: r`Dans un triangle $ABC$, soit $I$ le milieu de $[BC]$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$AB^2+AC^2=2AI^2+2BI^2$`, r`$AI^2=\dfrac{AB^2+AC^2}{2}-\dfrac{BC^2}{4}$`, r`Dans un triangle rectangle en $A$, la médiane $AI$ vaut $\dfrac{BC}{2}$.`, r`La médiane issue de $A$ mesure toujours la moitié de $BC$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Retrouver $BC^2$ avec une médiane de 6`, prompt: r`Dans un triangle $ABC$, on donne $AB=4$, $AC=10$ et la médiane $AI=6$, où $I$ est le milieu de $[BC]$. Que vaut $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 88 }, difficulty: 3 },
    { title: r`Carré de la médiane d'un triangle 5-7-8`, prompt: r`Dans un triangle $ABC$, on donne $AB=5$, $AC=7$ et $BC=8$. Soit $I$ le milieu de $[BC]$. Que vaut $AI^2$ ?`, type: "qcm", options: [r`$16$`, r`$37$`, r`$11$`, r`$21$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Médiane égale à 3,5`, prompt: r`Dans un triangle $ABC$, on donne $AB=6$, $AC=7$ et $BC=11$. Soit $I$ le milieu de $[BC]$. Que vaut $AI$ ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 4 },
    { title: r`L'égalité impose-t-elle l'isocèle ?`, prompt: r`Dans un triangle $ABC$, $I$ est le milieu de $[BC]$ et $AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$. Cette égalité impose-t-elle $AB=AC$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur le théorème de la médiane`, prompt: r`Dans un triangle $ABC$, soit $I$ le milieu de $[BC]$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$ pour tout triangle $ABC$.`, r`$4AI^2=2(AB^2+AC^2)-BC^2$`, r`Dans un triangle rectangle en $A$, le point $I$ est équidistant de $A$, $B$ et $C$.`, r`Si $AB^2+AC^2<BC^2$, alors le triangle est rectangle en $A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Retrouver $BC^2$ avec une médiane de 7`, prompt: r`Dans un triangle $ABC$, on donne $AB=6$, $AC=10$ et la médiane $AI=7$, où $I$ est le milieu de $[BC]$. Que vaut $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 76 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p5-s2": [
    { title: r`Aire avec un angle de $\dfrac{\pi}{6}$`, prompt: r`Dans un triangle $ABC$, on donne $AB=6$, $AC=4$ et $\widehat{BAC}=\dfrac{\pi}{6}$. Que vaut l'aire du triangle $ABC$ ?`, type: "qcm", options: [r`$12$`, r`$6$`, r`$24$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul direct de l'aire`, prompt: r`Dans un triangle $ABC$, on donne $AB=8$, $AC=5$ et $\widehat{BAC}=\dfrac{\pi}{6}$. Que vaut l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Formule de l'aire d'un triangle`, prompt: r`Dans un triangle $ABC$, a-t-on pour aire $S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Aire d'un triangle rectangle`, prompt: r`Dans un triangle $ABC$, on donne $AB=5$, $AC=8$ et $\widehat{BAC}=\dfrac{\pi}{2}$. Que vaut l'aire du triangle $ABC$ ?`, type: "qcm", options: [r`$20$`, r`$40$`, r`$10$`, r`$80$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Aire avec un angle obtus`, prompt: r`Dans un triangle $ABC$, on donne $AB=7$, $AC=4$ et $\widehat{BAC}=\dfrac{5\pi}{6}$. Que vaut l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Aire exacte avec $\dfrac{\pi}{3}$`, prompt: r`Dans un triangle $ABC$, on donne $AB=4$, $AC=6$ et $\widehat{BAC}=\dfrac{\pi}{3}$. Que vaut l'aire du triangle $ABC$ ?`, type: "qcm", options: [r`$12\sqrt{3}$`, r`$3\sqrt{3}$`, r`$24$`, r`$6\sqrt{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Aire d'un triangle 10-6 avec $\dfrac{\pi}{6}$`, prompt: r`Dans un triangle $ABC$, on donne $AB=10$, $AC=6$ et $\widehat{BAC}=\dfrac{\pi}{6}$. Que vaut l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Identifier l'angle utilisé`, prompt: r`Dans la formule $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$, l'angle $\widehat A$ est-il l'angle formé par les côtés $[AB]$ et $[AC]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules d'aire correctes`, prompt: r`Dans un triangle $ABC$, lesquelles de ces formules donnent l'aire $S$ du triangle ?`, type: "multi", options: [r`$S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$`, r`$S=\dfrac{1}{2} AB \times BC \times \sin\widehat B$`, r`$S=\dfrac{1}{2} AC \times BC \times \sin\widehat C$`, r`$S=\dfrac{1}{2} AB \times AC \times \cos\widehat A$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Retrouver un sinus`, prompt: r`Dans un triangle $ABC$, on donne $AB=6$, $AC=10$ et l'aire $S=15$. Que vaut $\sin\widehat A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Sinus à partir de l'aire`, prompt: r`Dans un triangle $ABC$, on donne $AB=8$, $AC=5$ et l'aire $S=10$. Que vaut $\sin\widehat A$ ?`, type: "qcm", options: [r`$\dfrac{\sqrt{2}}{2}$`, r`$\dfrac{\sqrt{3}}{2}$`, r`$\dfrac{1}{2}$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Aire avec un sinus de $\dfrac{2}{3}$`, prompt: r`Dans un triangle $ABC$, on donne $AB=9$, $AC=4$ et $\sin\widehat A=\dfrac{2}{3}$. Que vaut l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Aire et normes de vecteurs`, prompt: r`Dans un triangle $ABC$, l'aire peut-elle s'écrire $S=\dfrac{1}{2}\|\overrightarrow{AB}\|\,\|\overrightarrow{AC}\|\sin\widehat A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Propriétés de la formule de l'aire`, prompt: r`Dans un triangle $ABC$ d'aire $S$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $\widehat A$ est obtus, alors $\sin\widehat A>0$ et la formule $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$ donne une aire positive.`, r`$S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$`, r`Si $AB=6$, $AC=4$ et $\widehat A=\dfrac{\pi}{2}$, alors $S=12$.`, r`On peut toujours calculer l'aire par $S=\dfrac{1}{2} AB \times AC \times \cos\widehat A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Aire avec un sinus de $\dfrac{3}{5}$`, prompt: r`Dans un triangle $ABC$, on donne $AB=10$, $AC=7$ et $\sin\widehat A=\dfrac{3}{5}$. Que vaut l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 3 },
    { title: r`Sinus à partir d'une aire exacte`, prompt: r`Dans un triangle $ABC$, on donne $AB=6$, $AC=4$ et l'aire $S=6\sqrt{3}$. Que vaut $\sin\widehat A$ ?`, type: "qcm", options: [r`$\dfrac{\sqrt{3}}{2}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{\sqrt{2}}{2}$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Retrouver un sinus avec une aire de 18`, prompt: r`Dans un triangle $ABC$, on donne $AB=9$, $AC=8$ et l'aire $S=18$. Que vaut $\sin\widehat A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Vérifier un sinus`, prompt: r`Dans un triangle $ABC$, on donne $AB=6$, $AC=5$, l'aire $S=12$. A-t-on $\sin\widehat A=\dfrac{4}{5}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur l'aire d'un triangle`, prompt: r`Dans un triangle $ABC$ d'aire $S$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`En posant $b=CA$ et $c=AB$, on a $S=\dfrac{1}{2}bc\sin\widehat A$.`, r`Si $AB=AC=6$ et $\widehat A=\dfrac{\pi}{6}$, alors $S=9$.`, r`Si $AB=4$, $AC=5$ et $S=10$, alors $\widehat A=\dfrac{\pi}{3}$.`, r`La formule $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$ reste valable lorsque $\widehat A$ est obtus.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Retrouver un côté par l'aire`, prompt: r`Dans un triangle $ABC$, on donne $AB=7$, $\sin\widehat A=\dfrac{4}{5}$ et l'aire $S=14$. Que vaut $AC$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p6-s0": [
    { title: r`Réduction au milieu`, prompt: r`Soient $A$ et $B$ deux points distincts, $I$ le milieu de $[AB]$ et $M$ un point quelconque. À quoi est égal le produit scalaire $\overrightarrow{MA}\cdot\overrightarrow{MB}$ ?`, type: "qcm", options: [r`$MI^2-\dfrac{AB^2}{4}$`, r`$MI^2+\dfrac{AB^2}{4}$`, r`$MI^2-\dfrac{AB^2}{2}$`, r`$IM^2-AB^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Produit scalaire avec AB égal à 4`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=4$, $I$ le milieu de $[AB]$ et $M$ un point tel que $MI=3$. Que vaut $\overrightarrow{MA}\cdot\overrightarrow{MB}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Formule de réduction au milieu`, prompt: r`Pour deux points $A$ et $B$ distincts, de milieu $I$, et tout point $M$, a-t-on $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Égalités vraies avec le milieu`, prompt: r`Soient $A$ et $B$ deux points distincts et $I$ le milieu de $[AB]$. Lesquelles des égalités suivantes sont vraies pour tout point $M$ ?`, type: "multi", options: [r`$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$`, r`$\overrightarrow{IA}\cdot\overrightarrow{IB}=-IA^2$`, r`$\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$`, r`$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2+\dfrac{AB^2}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Expression en fonction de MI`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=6$, $I$ le milieu de $[AB]$ et $M$ un point. On pose $x=MI$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2-9", variable: "x" }, difficulty: 1 },
    { title: r`Produit scalaire avec AB égal à 10`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=10$, $I$ le milieu de $[AB]$ et $M$ un point tel que $MI=6$. Que vaut $\overrightarrow{MA}\cdot\overrightarrow{MB}$ ?`, type: "qcm", options: [r`$61$`, r`$11$`, r`$-14$`, r`$-64$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Retrouver MI au carré`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=6$ et $I$ le milieu de $[AB]$. Un point $M$ vérifie $\overrightarrow{MA}\cdot\overrightarrow{MB}=10$. Quelle est la valeur de $MI^2$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 2 },
    { title: r`Signe du produit scalaire`, prompt: r`Pour deux points $A$ et $B$ distincts et un point $M$, le produit scalaire $\overrightarrow{MA}\cdot\overrightarrow{MB}$ peut-il être strictement négatif ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Expressions égales au produit scalaire`, prompt: r`Soient $A$ et $B$ deux points distincts et $I$ le milieu de $[AB]$. Lesquelles des expressions suivantes sont égales à $\overrightarrow{MA}\cdot\overrightarrow{MB}$ pour tout point $M$ ?`, type: "multi", options: [r`$MI^2-\dfrac{AB^2}{4}$`, r`$\dfrac{MA^2+MB^2-AB^2}{2}$`, r`$\left(\overrightarrow{MI}+\overrightarrow{IA}\right)\cdot\left(\overrightarrow{MI}+\overrightarrow{IB}\right)$`, r`$MI^2-\dfrac{AB^2}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Expression en fonction de AB`, prompt: r`Soient $A$ et $B$ deux points distincts, $I$ le milieu de $[AB]$ et $M$ un point tel que $MI=7$. On pose $x=AB$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "49-x^2/4", variable: "x" }, difficulty: 2 },
    { title: r`Produit scalaire par les coordonnées`, prompt: r`Dans un repère orthonormé, on donne $A(1;2)$, $B(5;4)$ et $M(3;6)$. Que vaut le produit scalaire $\overrightarrow{MA}\cdot\overrightarrow{MB}$ ?`, type: "qcm", options: [r`$-4$`, r`$12$`, r`$4$`, r`$-12$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Longueur MI pour un produit nul`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=12$ et $I$ le milieu de $[AB]$. Pour un point $M$ tel que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$, quelle est la longueur $MI$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Vérification numérique de la formule`, prompt: r`Soient $A$ et $B$ deux points distincts de milieu $I$, et $M$ un point tel que $MI=AB=4$. A-t-on $\overrightarrow{MA}\cdot\overrightarrow{MB}=12$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Affirmations avec A(0;0) et B(6;0)`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(6;0)$, et on note $I$ le milieu de $[AB]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Le produit scalaire $\overrightarrow{MA}\cdot\overrightarrow{MB}$ est toujours positif ou nul.`, r`Pour tout point $M$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-9$.`, r`Si $MI=5$, alors $\overrightarrow{MA}\cdot\overrightarrow{MB}=16$.`, r`Si $M$ a pour coordonnées $(3;4)$, alors $\overrightarrow{MA}\cdot\overrightarrow{MB}=7$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Somme des carrés des longueurs`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=8$, $I$ le milieu de $[AB]$ et $M$ un point. On pose $x=MI$. Exprimer $MA^2+MB^2$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*x^2+32", variable: "x" }, difficulty: 3 },
    { title: r`Signe du produit scalaire et cercle`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=6$ et $I$ le milieu de $[AB]$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}\geq0$ est :`, type: "qcm", options: [r`le disque de centre $I$ et de rayon $3$`, r`le cercle de centre $I$ et de rayon $9$`, r`l'ensemble vide`, r`le cercle de centre $I$ et de rayon $3$, ainsi que l'extérieur de ce disque`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`MI au carré par les coordonnées`, prompt: r`Dans un repère orthonormé, on donne $A(-2;1)$ et $B(4;5)$. Un point $M$ vérifie $\overrightarrow{MA}\cdot\overrightarrow{MB}=7$. Quelle est la valeur de $MI^2$, où $I$ est le milieu de $[AB]$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Signe plus dans la formule`, prompt: r`Soient $A$ et $B$ deux points distincts et $I$ le milieu de $[AB]$. Pour tout point $M$, a-t-on $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2+\dfrac{AB^2}{4}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Égalités autour du milieu`, prompt: r`Soient $A$ et $B$ deux points distincts et $I$ le milieu de $[AB]$. Lesquelles des égalités suivantes sont vraies pour tout point $M$ ?`, type: "multi", options: [r`$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$`, r`$MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}$`, r`$\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$`, r`$\overrightarrow{MA}\cdot\overrightarrow{MB}=MA\times MB$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit scalaire sur l'axe des abscisses`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(4;0)$. Un point $M$ a pour coordonnées $(x;0)$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2-4*x", variable: "x" }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p6-s1": [
    { title: r`Cercle pour k égal à 5`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=4$ et $I$ le milieu de $[AB]$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=5$ est :`, type: "qcm", options: [r`le cercle de centre $I$ et de rayon $3$`, r`le cercle de centre $I$ et de rayon $9$`, r`le cercle de centre $I$ et de rayon $\sqrt5$`, r`l'ensemble vide`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rayon du cercle pour k égal à 0`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=8$ et $I$ le milieu de $[AB]$. Pour $k=0$, quel est le rayon du cercle $\mathcal{E}_k$ des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Ensemble réduit au milieu`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=4$ et $I$ le milieu de $[AB]$. Pour $k=-4$, l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ est-il réduit au point $I$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nature de l'ensemble selon k`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=6$ et $I$ le milieu de $[AB]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $k=-10$, alors l'ensemble $\mathcal{E}_k$ est vide.`, r`Si $k=-9$, alors $\mathcal{E}_k=\{I\}$.`, r`Si $k=0$, alors $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $3$.`, r`Si $k=1$, alors $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rayon au carré en fonction de k`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=4$ et $I$ le milieu de $[AB]$. Pour $k>-4$, on note $r$ le rayon du cercle $\mathcal{E}_k$ des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$. Exprimer $r^2$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "k+4", variable: "k" }, difficulty: 1 },
    { title: r`Condition pour un ensemble vide`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=10$ et $I$ le milieu de $[AB]$. L'ensemble $\mathcal{E}_k$ des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ est vide lorsque :`, type: "qcm", options: [r`$k=-25$`, r`$k < -25$`, r`$k > -25$`, r`$k\leq-25$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rayon du cercle pour k égal à 7`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=6$ et $I$ le milieu de $[AB]$. Pour $k=7$, quel est le rayon du cercle $\mathcal{E}_k$ des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Ensemble vide pour k égal à -10`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=6$ et $I$ le milieu de $[AB]$. Pour $k=-10$, l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ est-il vide ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Affirmations avec AB égal à 8`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=8$ et $I$ le milieu de $[AB]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\mathcal{E}_k$ est vide si et seulement si $k < -16$.`, r`$\mathcal{E}_k=\{I\}$ si et seulement si $k=-16$.`, r`Pour $k=9$, $\mathcal{E}_k$ est un cercle de rayon $25$.`, r`Pour $k=-7$, $\mathcal{E}_k$ est un cercle de rayon $3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`MI au carré en fonction de k`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=6$ et $I$ le milieu de $[AB]$. Un point $M$ vérifie $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$. Exprimer $MI^2$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "k+9", variable: "k" }, difficulty: 2 },
    { title: r`Nature de l'ensemble pour k égal à -30`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=12$ et $I$ le milieu de $[AB]$. Pour $k=-30$, l'ensemble $\mathcal{E}_k$ des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ est :`, type: "qcm", options: [r`l'ensemble vide`, r`le point $I$`, r`le cercle de centre $I$ et de rayon $\sqrt6$`, r`le cercle de centre $I$ et de rayon $6$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Distance MI pour k égal à -16`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=10$ et $I$ le milieu de $[AB]$. Pour $k=-16$, quelle est la distance $MI$ pour tout point $M$ de l'ensemble $\mathcal{E}_k$ défini par $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Cercle de rayon 1 pour k égal à -3`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=4$ et $I$ le milieu de $[AB]$. Pour $k=-3$, l'ensemble $\mathcal{E}_k$ des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ est-il le cercle de centre $I$ et de rayon $1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Cercle et coordonnées`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(6;0)$, et on note $I$ le milieu de $[AB]$. Pour $k=7$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Le point $M(0;0)$ appartient à l'ensemble $\mathcal{E}_k$.`, r`$\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $4$.`, r`$\mathcal{E}_k$ a pour équation $(x-3)^2+y^2=16$.`, r`Le point $M(3;4)$ appartient à l'ensemble $\mathcal{E}_k$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`MI au carré avec k égal à 3`, prompt: r`Soient $A$ et $B$ deux points distincts, $I$ le milieu de $[AB]$ et $M$ un point tel que $\overrightarrow{MA}\cdot\overrightarrow{MB}=3$. On pose $x=AB$. Exprimer $MI^2$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2/4+3", variable: "x" }, difficulty: 3 },
    { title: r`Cercle par les coordonnées avec k égal à -3`, prompt: r`Dans un repère orthonormé, on donne $A(1;2)$ et $B(5;4)$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-3$ est :`, type: "qcm", options: [r`le cercle de centre $I(3;3)$ et de rayon $2$`, r`l'ensemble vide`, r`le point $I(3;3)$`, r`le cercle de centre $I(3;3)$ et de rayon $\sqrt2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Rayon du cercle par les coordonnées`, prompt: r`Dans un repère orthonormé, on donne $A(-1;1)$ et $B(3;3)$. Pour $k=11$, quel est le rayon du cercle $\mathcal{E}_k$ des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`L'ensemble est-il toujours un cercle`, prompt: r`Soient $A$ et $B$ deux points distincts et $I$ le milieu de $[AB]$. Pour tout réel $k$, l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ est-il toujours un cercle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Bilan des cas avec AB égal à 4`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=4$ et $I$ le milieu de $[AB]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $k=-5$, alors $\mathcal{E}_k=\varnothing$.`, r`Si $k=-4$, alors $\mathcal{E}_k=\{I\}$.`, r`Si $k=-3$, alors $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $1$.`, r`Si $k=5$, alors $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $9$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit scalaire sur la droite AB`, prompt: r`Dans un repère orthonormé, on donne $A(2;1)$ et $B(6;1)$. Un point $M$ a pour coordonnées $(x;1)$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2-8*x+12", variable: "x" }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p6-s2": [
    { title: r`Ensemble des points pour k égal à 0`, prompt: r`Soient $A$ et $B$ deux points distincts. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est :`, type: "qcm", options: [r`la médiatrice de $[AB]$`, r`le cercle de centre $A$ et de rayon $AB$`, r`le cercle de diamètre $[AB]$`, r`la droite $(AB)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Rayon du cercle de diamètre AB`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=10$. Quel est le rayon du cercle formé par les points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Le milieu appartient-il à l'ensemble`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=6$ et $I$ le milieu de $[AB]$. Le point $I$ vérifie-t-il $\overrightarrow{IA}\cdot\overrightarrow{IB}=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Points du cercle de diamètre AB`, prompt: r`Soient $A$ et $B$ deux points distincts et $I$ le milieu de $[AB]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$.`, r`Le point $A$ appartient à cet ensemble.`, r`Le point $I$ appartient à cet ensemble.`, r`Le point $B$ appartient à cet ensemble.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Rayon au carré en fonction de AB`, prompt: r`Soient $A$ et $B$ deux points tels que $AB=x$. On note $r$ le rayon du cercle de diamètre $[AB]$. Exprimer $r^2$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2/4", variable: "x" }, difficulty: 1 },
    { title: r`Équation du cercle de diamètre AB`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(4;0)$. L'ensemble des points $M(x;y)$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ a pour équation :`, type: "qcm", options: [r`$(x-2)^2+y^2=16$`, r`$(x-2)^2+y^2=4$`, r`$(x-2)^2+y^2=2$`, r`$x^2+y^2=16$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rayon du cercle de diamètre AB par les coordonnées`, prompt: r`Dans un repère orthonormé, on donne $A(-2;0)$ et $B(4;0)$. Quel est le rayon du cercle de diamètre $[AB]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Triangle rectangle en M`, prompt: r`Soient $A$ et $B$ deux points distincts et $M$ un point distinct de $A$ et de $B$. A-t-on $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ si et seulement si le triangle $AMB$ est rectangle en $M$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Appartenance de points au cercle`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(4;0)$, et on note $\mathcal{E}$ l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\mathcal{E}$ est le cercle de centre $I(2;0)$ et de rayon $2$.`, r`Le point $M(2;2)$ appartient à $\mathcal{E}$.`, r`Le point $M(4;2)$ appartient à $\mathcal{E}$.`, r`Le point $M(0;0)$ appartient à $\mathcal{E}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Produit scalaire pour M(3;y)`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(6;0)$. Un point $M$ a pour coordonnées $(3;y)$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $y$.`, type: "expression", answer: { type: "expression", expected: "y^2-9", variable: "y" }, difficulty: 2 },
    { title: r`Centre et rayon par les coordonnées`, prompt: r`Dans un repère orthonormé, on donne $A(-1;2)$ et $B(3;4)$. Lequel des couples suivants donne le centre et le rayon du cercle formé par les points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ ?`, type: "qcm", options: [r`centre $I(1;3)$ et rayon $\sqrt5$`, r`centre $I(1;3)$ et rayon $5$`, r`centre $I(1;3)$ et rayon $\sqrt{20}$`, r`centre $I(1;3)$ et rayon $10$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Carré du rayon pour A(1;2) et B(5;4)`, prompt: r`Dans un repère orthonormé, on donne $A(1;2)$ et $B(5;4)$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est un cercle. Quel est le carré de son rayon ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Test d'appartenance de M(1;3)`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(4;0)$. Le point $M(1;3)$ appartient-il à l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Affirmations avec A(0;0) et B(6;0)`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(6;0)$, et on note $\mathcal{E}$ l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\mathcal{E}$ est le cercle de centre $I(3;0)$ et de rayon $3$.`, r`Le point $M(3;4)$ appartient à $\mathcal{E}$.`, r`Le point $M(6;0)$ appartient à $\mathcal{E}$.`, r`Le point $M(0;0)$ appartient à $\mathcal{E}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Produit scalaire pour M(x;4)`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(4;0)$. Un point $M$ a pour coordonnées $(x;4)$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2-4*x+16", variable: "x" }, difficulty: 3 },
    { title: r`Les points A et B dans l'ensemble`, prompt: r`Soient $A$ et $B$ deux points distincts. Laquelle des affirmations suivantes est vraie à propos de l'ensemble $\mathcal{E}$ des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ ?`, type: "qcm", options: [r`$\mathcal{E}$ est le cercle de diamètre $[AB]$, privé de $A$ et de $B$.`, r`$\mathcal{E}$ est la médiatrice de $[AB]$.`, r`$\mathcal{E}$ est le cercle de centre $A$ passant par $B$.`, r`$\mathcal{E}$ est le cercle de diamètre $[AB]$, car $A$ et $B$ vérifient la condition.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Ordonnée d'un point du cercle`, prompt: r`Dans un repère orthonormé, on donne $A(-1;2)$ et $B(5;2)$. Un point $M$ d'abscisse $2$ et d'ordonnée positive vérifie $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$. Quelle est l'ordonnée de $M$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Le point A appartient-il à l'ensemble`, prompt: r`Soient $A$ et $B$ deux points distincts. Le point $A$ appartient-il à l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur le cas k égal à 0`, prompt: r`Soient $A$ et $B$ deux points distincts. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$.`, r`Les points $A$ et $B$ appartiennent à cet ensemble.`, r`Pour tout point $M$ distinct de $A$ et de $B$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $(MA)\perp(MB)$.`, r`Le produit scalaire $\overrightarrow{MA}\cdot\overrightarrow{MB}$ est toujours strictement positif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit scalaire pour M(x;4) avec AB égal à 8`, prompt: r`Dans un repère orthonormé, on donne $A(0;0)$ et $B(8;0)$. Un point $M$ a pour coordonnées $(x;4)$ et vérifie $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2-8*x+16", variable: "x" }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p7-s0": [
    { title: r`Vecteur normal lu sur une équation cartésienne`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $2x-3y+5=0$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$(-3;2)$`, r`$(2;-3)$`, r`$(3;2)$`, r`$(-2;-3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Constante d'une équation de droite`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(1;2)$ et a pour vecteur normal $\vec n(3;-1)$. Son équation s'écrit $3x-y+c=0$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Reconnaître un vecteur normal`, prompt: r`Vrai ou faux : dans un repère orthonormé, le vecteur $\vec n(2;3)$ est un vecteur normal à la droite d'équation $2x+3y-7=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Constante d'une équation passant par un point`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(2;-1)$ et a pour vecteur normal $\vec n(1;4)$. Son équation s'écrit $x+4y+c=0$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Repérer tous les vecteurs normaux d'une droite`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x-2y+1=0$. Parmi les vecteurs suivants, lesquels sont des vecteurs normaux à $d$ ?`, type: "multi", options: [r`$(3;-2)$`, r`$(-3;2)$`, r`$(2;3)$`, r`$(6;-4)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Équation d'une droite par vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(2;3)$ et admet $\vec n(1;-2)$ pour vecteur normal. Quelle est une équation cartésienne de $d$ ?`, type: "qcm", options: [r`$x-2y-4=0$`, r`$x+2y-4=0$`, r`$2x+y-8=0$`, r`$x-2y+4=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Constante avec un premier point négatif`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(-1;2)$ et admet pour vecteur normal $\vec n(2;5)$. Son équation s'écrit $2x+5y+c=0$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 2 },
    { title: r`Déterminer la constante par appartenance`, prompt: r`Dans un repère orthonormé, la droite $d$ d'équation $3x+4y+c=0$ passe par le point $A(2;-1)$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Vérifier un vecteur directeur`, prompt: r`Vrai ou faux : dans un repère orthonormé, la droite d'équation $2x-3y+1=0$ admet le vecteur $\vec u(3;2)$ comme vecteur directeur. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Équation, vecteur directeur et points d'une droite`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(1;-2)$ et a pour vecteur normal $\vec n(3;1)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d$ a pour équation $3x+y-1=0$`, r`$\vec u(-1;3)$ est un vecteur directeur de $d$`, r`le point $B(2;1)$ appartient à $d$`, r`le point $C(0;1)$ appartient à $d$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Équation réduite d'une parallèle`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(2;-1)$ et est parallèle à la droite $\Delta$ d'équation $5x-2y+3=0$. Quelle est l'équation réduite de $d$ ?`, type: "qcm", options: [r`$y=\dfrac{5}{2}x-6$`, r`$y=\dfrac{5}{2}x+6$`, r`$y=-\dfrac{2}{5}x-6$`, r`$y=\dfrac{2}{5}x-6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Abscisse du point d'intersection avec l'axe des abscisses`, prompt: r`Soit $d$ la droite d'équation $ax+2y-6=0$ avec $a\ne0$. Elle passe par $A(1;2)$. Quelle est l'abscisse du point d'intersection de $d$ avec l'axe des abscisses ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Paramètre pour deux droites perpendiculaires`, prompt: r`Dans un repère orthonormé, les droites $d$ d'équation $2x+3y-1=0$ et $d'$ d'équation $6x-ay+4=0$ sont perpendiculaires. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Vecteur normal déduit de deux points`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(1;2)$ et $B(4;1)$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$(3;-1)$`, r`$(1;-3)$`, r`$(1;3)$`, r`$(-1;3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés d'une droite donnée`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $2x-3y+6=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d$ admet $\vec n(2;-3)$ comme vecteur normal`, r`$d$ admet $\vec u(3;2)$ comme vecteur directeur`, r`le point $A(0;2)$ appartient à $d$`, r`le point $B(1;1)$ appartient à $d$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation d'une droite passant par deux points`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ passant par $A(1;2)$ et $B(3;-2)$. Quelle est une équation cartésienne de $d$ ?`, type: "qcm", options: [r`$x-2y+3=0$`, r`$2x+y-4=0$`, r`$2x-y+4=0$`, r`$x+2y-5=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre pour une parallèle distincte`, prompt: r`Dans un repère orthonormé, on considère la droite $d_m$ d'équation $(m-1)x+2y-4=0$ et la droite $\Delta$ d'équation $3x+2y+1=0$. La droite $d_m$ est parallèle à $\Delta$ et distincte de $\Delta$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Abscisse d'un point d'intersection`, prompt: r`Dans un repère orthonormé, les droites $d$ d'équation $2x-y+3=0$ et $d'$ d'équation $x+2y-1=0$ se coupent au point $P$. Quelle est l'abscisse de $P$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Synthèse sur les vecteurs normaux et les positions relatives`, prompt: r`Dans un repère orthonormé, on considère les droites $d$ d'équation $ax+by+c=0$ et $\Delta$ d'équation $a'x+b'y+c'=0$, avec $(a;b)\ne(0;0)$ et $(a';b')\ne(0;0)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les droites $d$ et $\Delta$ sont parallèles si et seulement si $ab'-a'b=0$.`, r`Les droites $d$ et $\Delta$ sont perpendiculaires si et seulement si $aa'+bb'=0$.`, r`Le vecteur $\vec n(-b;a)$ est un vecteur normal à $d$.`, r`Si $a'=2a$, $b'=2b$ et $c'=2c$, alors $d$ et $\Delta$ sont confondues.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Équation de la médiatrice d'un segment`, prompt: r`Dans un repère orthonormé, la droite $d$ est la médiatrice du segment $[AB]$ avec $A(2;1)$ et $B(4;3)$. Quelle est une équation cartésienne de $d$ ?`, type: "qcm", options: [r`$x+y-1=0$`, r`$x-y-1=0$`, r`$x+y-7=0$`, r`$x+y-5=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p7-s1": [
    { title: r`Équation d'un cercle donné par son centre et son rayon`, prompt: r`Dans un repère orthonormé, le cercle de centre $\Omega(2;-3)$ et de rayon $4$ a pour équation :`, type: "qcm", options: [r`$(x+2)^2+(y-3)^2=16$`, r`$(x-2)^2+(y+3)^2=16$`, r`$(x-2)^2+(y+3)^2=4$`, r`$(x-2)^2+(y-3)^2=16$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rayon lu sur une équation de cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-1)^2+(y+2)^2=25$. Quel est le rayon de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Rayon et carré du rayon`, prompt: r`Vrai ou faux : dans un repère orthonormé, l'équation $(x-3)^2+(y-1)^2=9$ est celle d'un cercle de centre $\Omega(3;1)$ et de rayon $9$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Ordonnée du centre d'un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-3)^2+(y+1)^2=4$. Quelle est l'ordonnée du centre de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Repérer les points d'un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(1;2)$ et de rayon $3$. Parmi les points suivants, lesquels appartiennent à $\mathcal{C}$ ?`, type: "multi", options: [r`$A(1;5)$`, r`$B(4;2)$`, r`$C(2;4)$`, r`$D(-2;2)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Cercle de diamètre donné`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de diamètre $[AB]$ avec $A(1;2)$ et $B(3;4)$. Quel est le centre de $\mathcal{C}$ et quel est son rayon ?`, type: "qcm", options: [r`centre $I(2;3)$, rayon $2$`, r`centre $I(2;3)$, rayon $4$`, r`centre $I(4;6)$, rayon $\sqrt{2}$`, r`centre $I(2;3)$, rayon $\sqrt{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Rayon d'un cercle passant par un point`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(2;-1)$ passe par le point $A(5;3)$. Quel est le rayon de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Ordonnées des points d'abscisse donnée`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-3)^2+(y+2)^2=25$. Quelles sont les ordonnées des points de $\mathcal{C}$ d'abscisse $3$ ? Quelle est la plus grande de ces ordonnées ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Appartenance d'un point à un cercle`, prompt: r`Vrai ou faux : dans un repère orthonormé, le point $M(2;3)$ appartient au cercle d'équation $(x-1)^2+(y-2)^2=2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Propriétés d'un cercle donné par son équation`, prompt: r`Soit $\mathcal{C}$ le cercle d'équation $(x-2)^2+(y+1)^2=25$ dans un repère orthonormé. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`le centre de $\mathcal{C}$ est $\Omega(2;-1)$`, r`le rayon de $\mathcal{C}$ est $5$`, r`le point $A(5;3)$ appartient à $\mathcal{C}$`, r`le point $B(0;-2)$ appartient à $\mathcal{C}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Équation développée d'un cercle passant par l'origine`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(-1;2)$ passe par l'origine $O(0;0)$. Quelle est une équation cartésienne développée de $\mathcal{C}$ ?`, type: "qcm", options: [r`$x^2+y^2+2x-4y=0$`, r`$x^2+y^2-2x+4y=0$`, r`$x^2+y^2+2x-4y+5=0$`, r`$x^2+y^2+2x+4y=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Rayon déduit d'une équation développée`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2-2x+4y-11=0$. Quel est le rayon de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Intersection d'un cercle et de la droite d'équation y = x`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ d'équation $(x-2)^2+(y-3)^2=25$ coupe la droite d'équation $y=x$ en deux points. Quelle est la plus grande abscisse de ces deux points ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Reconnaître le cercle décrit par une équation développée`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-6x+2y+6=0$ est :`, type: "qcm", options: [r`un cercle de centre $\Omega(-3;1)$ et de rayon $2$`, r`un cercle de centre $\Omega(3;-1)$ et de rayon $4$`, r`un cercle de centre $\Omega(3;-1)$ et de rayon $2$`, r`l'ensemble vide`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Centre, rayon et point d'un cercle développé`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2-4x+6y-12=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`le centre de $\mathcal{C}$ est $\Omega(2;-3)$`, r`le rayon de $\mathcal{C}$ est $5$`, r`le point $A(5;1)$ appartient à $\mathcal{C}$`, r`le point $B(0;1)$ appartient à $\mathcal{C}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Cercle tangent à l'axe des ordonnées`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(2;-1)$ est tangent à l'axe des ordonnées. Quelle est une équation cartésienne développée de $\mathcal{C}$ ?`, type: "qcm", options: [r`$x^2+y^2-4x+2y+4=0$`, r`$x^2+y^2-4x+2y+9=0$`, r`$x^2+y^2-4x+2y-1=0$`, r`$x^2+y^2-4x+2y+1=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Intersection d'un cercle avec une droite verticale`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(3;2)$ passe par $A(1;4)$. La droite d'équation $x=5$ coupe $\mathcal{C}$ en deux points. Quelle est l'ordonnée du point d'intersection de plus grande ordonnée ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Rayon du cercle circonscrit à un triangle rectangle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ passe par les trois points $A(0;0)$, $B(6;0)$ et $C(0;8)$. Quel est le rayon de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Synthèse sur l'équation d'un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $(x-a)^2+(y-b)^2=r^2$ avec $r>0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le centre de $\mathcal{C}$ est $\Omega(a;b)$.`, r`Le rayon de $\mathcal{C}$ est $r^2$.`, r`L'équation développée est $x^2+y^2-2ax-2by+a^2+b^2-r^2=0$.`, r`Le point $M(a+r;b)$ appartient à $\mathcal{C}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Équation développée d'un cercle de diamètre donné`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour diamètre $[AB]$ avec $A(-1;3)$ et $B(3;5)$. Quelle est l'équation cartésienne développée de $\mathcal{C}$ ?`, type: "qcm", options: [r`$x^2+y^2-2x-8y+12=0$`, r`$x^2+y^2-2x-8y+20=0$`, r`$x^2+y^2+2x+8y+12=0$`, r`$x^2+y^2-2x-8y-5=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p7-s2": [
    { title: r`Reconnaître un cercle de centre l'origine`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2=16$ est :`, type: "qcm", options: [r`un cercle de centre $O(0;0)$ et de rayon $16$`, r`un cercle de centre $O(0;0)$ et de rayon $4$`, r`un point`, r`l'ensemble vide`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rayon d'un cercle par mise sous forme canonique`, prompt: r`Dans un repère orthonormé, l'équation $x^2+y^2-4x-6y+9=0$ est celle d'un cercle. Quel est son rayon ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Un carré somme nul est un point`, prompt: r`Vrai ou faux : dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2+4x-2y+5=0$ est un cercle. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Abscisse du centre d'un cercle`, prompt: r`Dans un repère orthonormé, l'équation $x^2+y^2+2x-4y=0$ est celle d'un cercle. Quelle est l'abscisse de son centre ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Repérer les équations de cercle`, prompt: r`Dans un repère orthonormé, parmi les équations suivantes, lesquelles sont celles d'un cercle ?`, type: "multi", options: [r`$x^2+y^2=9$`, r`$(x-1)^2+(y+2)^2=0$`, r`$x^2+y^2-2x+4y+4=0$`, r`$(x+3)^2+(y-1)^2=-2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Nature de l'ensemble défini par une équation`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-2x+6y+6=0$ est :`, type: "qcm", options: [r`un cercle de centre $\Omega(1;-3)$ et de rayon $4$`, r`un cercle de centre $\Omega(-1;3)$ et de rayon $2$`, r`un cercle de centre $\Omega(1;-3)$ et de rayon $2$`, r`un point`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rayon d'un cercle avec termes linéaires`, prompt: r`Dans un repère orthonormé, l'équation $x^2+y^2-8x+2y+8=0$ est celle d'un cercle. Quel est son rayon ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Paramètre pour obtenir un point unique`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ vérifiant $x^2+y^2-6x-2y+c=0$ est réduit à un point unique. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Reconnaître un ensemble vide`, prompt: r`Vrai ou faux : dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2+2x+4y+9=0$ est vide. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Propriétés d'un cercle défini implicitement`, prompt: r`Dans un repère orthonormé, soit $\mathcal{C}$ l'ensemble des points $M(x;y)$ tels que $x^2+y^2-6x+4y-3=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathcal{C}$ est un cercle de centre $\Omega(3;-2)$`, r`le rayon de $\mathcal{C}$ est $4$`, r`$\mathcal{C}$ est un point`, r`le point $A(3;2)$ appartient à $\mathcal{C}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Identifier un ensemble vide`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-2x+4y+7=0$ est :`, type: "qcm", options: [r`un cercle de centre $\Omega(1;-2)$ et de rayon $\sqrt{5}$`, r`un point`, r`l'ensemble vide`, r`un cercle de centre $\Omega(1;-2)$ et de rayon $\sqrt{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre pour un rayon imposé`, prompt: r`Dans un repère orthonormé, pour quelle valeur de $m$ l'ensemble des points $M(x;y)$ tels que $x^2+y^2-4x+2y+m=0$ est-il un cercle de rayon $3$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Plus petit entier pour un ensemble vide`, prompt: r`Quel est le plus petit entier $m$ tel que l'ensemble des points $M(x;y)$ vérifiant $x^2+y^2-2x+4y+m=0$ soit vide ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Reconnaître un singleton`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-4x-6y+13=0$ est :`, type: "qcm", options: [r`un point de coordonnées $(2;3)$`, r`un cercle de centre $\Omega(2;3)$ et de rayon $\sqrt{13}$`, r`l'ensemble vide`, r`un cercle de centre $\Omega(-2;-3)$ et de rayon $2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Famille de cercles dépendant d'un paramètre`, prompt: r`Pour tout réel $m$, on considère l'ensemble $\mathcal{E}_m$ des points $M(x;y)$ tels que $x^2+y^2-2mx+2y+m^2-1=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $m$, $\mathcal{E}_m$ est un cercle.`, r`Le centre de $\mathcal{E}_m$ est $\Omega(m;-1)$.`, r`Le rayon de $\mathcal{E}_m$ dépend de $m$.`, r`Pour $m=0$, $\mathcal{E}_0$ a pour équation $x^2+(y+1)^2=2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Condition pour qu'un ensemble soit un cercle`, prompt: r`Dans un repère orthonormé, on considère l'ensemble $\mathcal{E}$ des points $M(x;y)$ tels que $x^2+y^2-2(m+1)x+4y+5=0$, où $m$ est un réel. Pour quelle condition sur $m$ l'ensemble $\mathcal{E}$ est-il un cercle ?`, type: "qcm", options: [r`$-2<m<0$`, r`$m>0$ ou $m<-2$`, r`$m\ge0$ ou $m\le-2$`, r`$m\ne-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre pour un rayon imposé avec deux paramètres`, prompt: r`Dans un repère orthonormé, on considère l'ensemble $\mathcal{E}_m$ des points $M(x;y)$ tels que $x^2+y^2-2mx+4y+m^2-2m=0$. Pour quelle valeur de $m$ l'ensemble $\mathcal{E}_m$ est-il un cercle de rayon $\sqrt{2}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Paramètre pour un cercle de rayon donné`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-4x-2y+m=0$ est un cercle de rayon $2\sqrt{3}$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 4 },
    { title: r`Synthèse sur les trois natures possibles`, prompt: r`Pour tout réel $m$, on considère l'ensemble $\mathcal{E}_m$ des points $M(x;y)$ tels que $x^2+y^2-2x+4y+m=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m=5$, alors $\mathcal{E}_5$ est un point unique.`, r`Si $m=6$, alors $\mathcal{E}_6$ est vide.`, r`Si $m=0$, alors $\mathcal{E}_0$ est un cercle de rayon $\sqrt{5}$.`, r`Pour tout réel $m$, $\mathcal{E}_m$ est un cercle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Condition liant cercle et rayon minimal`, prompt: r`Dans un repère orthonormé, on considère l'ensemble $\mathcal{E}$ des points $M(x;y)$ tels que $x^2+y^2-2x+4y+m=0$. L'ensemble $\mathcal{E}$ est un cercle de rayon supérieur ou égal à $2$. À quelle condition sur $m$ cela correspond-il ?`, type: "qcm", options: [r`$m\ge1$`, r`$m<1$`, r`$m\le5$`, r`$m\le1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p7-s3": [
    { title: r`Position d'une droite par rapport à un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;2)$ et pour rayon $3$, et la droite $d$ a pour équation $x+y-1=0$. Que peut-on dire de la position de $d$ par rapport à $\mathcal{C}$ ?`, type: "qcm", options: [r`la droite $d$ ne coupe pas le cercle $\mathcal{C}$`, r`la droite $d$ coupe le cercle $\mathcal{C}$ en deux points`, r`la droite $d$ est tangente au cercle $\mathcal{C}$`, r`la droite $d$ passe par le centre $\Omega$ du cercle $\mathcal{C}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Distance d'un centre à une droite verticale`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-2)^2+(y+1)^2=25$. Que vaut la distance de son centre $\Omega$ à la droite d'équation $x=6$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Reconnaître une droite tangente`, prompt: r`Vrai ou faux : dans un repère orthonormé, la droite d'équation $y=4$ est tangente au cercle d'équation $x^2+(y-2)^2=4$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Distance nulle d'un centre à une droite`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x+1)^2+(y-3)^2=16$. Que vaut la distance de son centre $\Omega$ à la droite d'équation $x+y-2=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Repérer les droites sécantes à un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=25$. Parmi les droites suivantes, lesquelles coupent $\mathcal{C}$ en deux points ?`, type: "multi", options: [r`$y=6$`, r`$x=3$`, r`$x+y=8$`, r`$y=-4$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 1 },
    { title: r`Calculer une distance d'un centre à une droite`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(2;-1)$ et pour rayon $3$, et la droite $d$ a pour équation $3x+4y-5=0$. La distance de $\Omega$ à $d$ est égale à :`, type: "qcm", options: [r`$3$`, r`$\dfrac{5}{3}$`, r`$\dfrac{3}{5}$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Distance d'un centre à une droite oblique`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;-2)$ et pour rayon $5$, et la droite $d$ a pour équation $3x+4y-10=0$. Que vaut la distance de $\Omega$ à $d$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Vérifier la tangence par le calcul`, prompt: r`Vrai ou faux : dans un repère orthonormé, la droite d'équation $y=2x+10$ est tangente au cercle de centre $O(0;0)$ et de rayon $\sqrt{20}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Nombre de points d'intersection`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-1)^2+(y+3)^2=4$. Quel est le nombre de points d'intersection de $\mathcal{C}$ avec la droite d'équation $y=1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Vérifier la position de plusieurs droites`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(2;1)$ et de rayon $4$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`la droite d'équation $y=5$ est tangente à $\mathcal{C}$`, r`la droite d'équation $x=2$ coupe $\mathcal{C}$ en deux points`, r`la droite d'équation $x+y-10=0$ ne coupe pas $\mathcal{C}$`, r`la droite d'équation $y=-2$ passe par le centre $\Omega$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Longueur d'une corde d'un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-1)^2+(y+2)^2=25$ et la droite $d$ a pour équation $3x-4y+5=0$. La droite $d$ coupe $\mathcal{C}$ en deux points. Quelle est la longueur de la corde ainsi déterminée ?`, type: "qcm", options: [r`$\dfrac{6\sqrt{41}}{5}$`, r`$\dfrac{3\sqrt{41}}{5}$`, r`$\dfrac{32}{5}$`, r`$\dfrac{16}{5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Corde parallèle à l'axe des abscisses`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;2)$ et pour rayon $5$. La droite d'équation $y=-1$ coupe $\mathcal{C}$ en deux points $A$ et $B$. Quelle est la longueur $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Plus petite valeur d'un paramètre pour une tangente`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;2)$ et pour rayon $\sqrt{2}$. La droite $d_m$ a pour équation $y=x+m$, où $m$ est un réel. Pour quelle plus petite valeur de $m$ la droite $d_m$ est-elle tangente à $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Position d'une droite et d'un cercle développé`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2-4x+2y-4=0$ et la droite $d$ a pour équation $y=x+1$. Quelle proposition est vraie ?`, type: "qcm", options: [r`la distance du centre $\Omega$ à $d$ vaut $2$ et $d$ est tangente à $\mathcal{C}$`, r`la distance du centre $\Omega$ à $d$ vaut $2\sqrt{2}$ et $d$ est tangente à $\mathcal{C}$`, r`la distance du centre $\Omega$ à $d$ vaut $2$ et $d$ coupe $\mathcal{C}$ en deux points`, r`la distance du centre $\Omega$ à $d$ vaut $2\sqrt{2}$ et $d$ coupe $\mathcal{C}$ en deux points`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Distance, tangence et longueur de corde`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(1;2)$ et de rayon $5$, et la droite $d$ d'équation $3x+4y+4=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`la distance de $\Omega$ à $d$ vaut $3$`, r`la droite $d$ est tangente à $\mathcal{C}$`, r`la droite $d$ coupe $\mathcal{C}$ selon une corde de longueur $8$`, r`la droite $d$ passe par le centre $\Omega$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Tangente menée depuis un point extérieur`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2=9$ et $A$ est le point de coordonnées $(0;5)$. La tangente à $\mathcal{C}$ passant par $A$ et de coefficient directeur positif a pour équation :`, type: "qcm", options: [r`$4x-3y+15=0$`, r`$4x+3y-15=0$`, r`$4x-3y-15=0$`, r`$3x-4y+15=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des paramètres pour deux tangentes`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;-2)$ et pour rayon $5$. La droite $d_k$ a pour équation $3x-4y+k=0$, où $k$ est un réel. La droite $d_k$ est tangente à $\mathcal{C}$ pour exactement deux valeurs de $k$. Quelle est la somme de ces deux valeurs ?`, type: "numeric", answer: { type: "numeric", value: -22 }, difficulty: 4 },
    { title: r`Distance minimale entre un cercle et une droite`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;-2)$ et pour rayon $3$, et la droite $d$ a pour équation $4x-3y+10=0$. Quelle est la distance minimale entre un point de $\mathcal{C}$ et un point de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Valeurs d'un paramètre pour une tangente`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-2)^2+(y-1)^2=4$ et la droite $d_m$ a pour équation $x+y-m=0$, où $m$ est un réel. Pour quelles valeurs de $m$ la droite $d_m$ est-elle tangente à $\mathcal{C}$ ?`, type: "qcm", options: [r`$m=3+2\sqrt{2}$ uniquement`, r`$m=3+\sqrt{2}$ uniquement`, r`$m=3+2\sqrt{2}$ ou $m=3-2\sqrt{2}$`, r`$m=3$ ou $m=-3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Synthèse sur les positions relatives`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2-2x+4y-20=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`la droite $d_1$ d'équation $3x+4y+5=0$ est tangente à $\mathcal{C}$`, r`la droite $d_2$ d'équation $4x-3y-1=0$ coupe $\mathcal{C}$ en deux points`, r`la droite $d_3$ d'équation $y=3$ est tangente à $\mathcal{C}$`, r`la droite $d_4$ d'équation $x+y-8=0$ ne coupe pas $\mathcal{C}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p8-s0": [
    { title: r`Produit scalaire par les coordonnées`, prompt: r`Dans un repère orthonormé, $\vec{u}(2\,;\,-3)$ et $\vec{v}(-1\,;\,4)$. Que vaut $\vec{u}\cdot\vec{v}$ ?`, type: "qcm", options: [r`$14$`, r`$-14$`, r`$10$`, r`$-10$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul direct dans un repère orthonormé`, prompt: r`Dans un repère orthonormé, $\vec{u}(3\,;\,1)$ et $\vec{v}(2\,;\,-5)$. Calculer $\vec{u}\cdot\vec{v}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Angle de $60^\circ$ et normes`, prompt: r`Soit deux vecteurs $\vec{u}$ et $\vec{v}$ tels que $\|\vec{u}\| = 3$, $\|\vec{v}\| = 4$ et $(\vec{u},\vec{v}) = \frac{\pi}{3}$. Que vaut $\vec{u}\cdot\vec{v}$ ?`, type: "qcm", options: [r`$12$`, r`$6\sqrt3$`, r`$6$`, r`$-6$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit scalaire dans un triangle`, prompt: r`Dans un triangle $ABC$, on donne $AB = 5$, $AC = 2$ et $\widehat{BAC} = 60^\circ$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Reconnaître les quatre voies`, prompt: r`Parmi les affirmations suivantes sur le produit scalaire de deux vecteurs, lesquelles sont vraies ?`, type: "multi", options: [r`$\vec{u}\cdot\vec{v} = \|\vec{u}\|\|\vec{v}\|\cos(\vec{u},\vec{v})$`, r`Dans tout repère, $\vec{u}\cdot\vec{v} = xx' + yy'$.`, r`$\vec{u}\cdot\vec{v} = \frac12\left(\|\vec{u}+\vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right)$`, r`$\vec{u}\cdot\vec{v} = 0$ si et seulement si $\vec{u} = \vec{0}$ ou $\vec{v} = \vec{0}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Développer une norme de somme`, prompt: r`Dans un repère orthonormé, deux vecteurs $\vec{u}$ et $\vec{v}$ vérifient $\|\vec{u}\| = 3$, $\|\vec{v}\| = 5$ et $\vec{u}\cdot\vec{v} = -6$. Que vaut $\|\vec{u}+\vec{v}\|^2$ ?`, type: "qcm", options: [r`$16$`, r`$28$`, r`$40$`, r`$22$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Retrouver l'orthogonalité par Al-Kashi`, prompt: r`Dans un triangle $ABC$, $AB = 4$, $AC = 6$ et $BC = 2\sqrt{13}$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Produit scalaire et côté opposé`, prompt: r`Dans un triangle $ABC$, $AB = 4$, $AC = 6$ et $BC = 8$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "qcm", options: [r`$-6$`, r`$6$`, r`$-12$`, r`$26$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Différence de carrés de normes`, prompt: r`Dans un repère orthonormé, $\vec{u}(2\,;\,-1)$ et $\vec{v}(-3\,;\,4)$. Que vaut $(\vec{u}+\vec{v})\cdot(\vec{u}-\vec{v})$ ?`, type: "numeric", answer: { type: "numeric", value: -20 }, difficulty: 2 },
    { title: r`Propriétés utiles du produit scalaire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dans un triangle $ABC$, $BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, r`Pour tous vecteurs $\vec{u}$ et $\vec{v}$, $\|\vec{u}+\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\,\vec{u}\cdot\vec{v}$.`, r`Si $I$ est le milieu de $[AB]$, alors $\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 + \frac{AB^2}{4}$.`, r`Deux vecteurs non nuls et orthogonaux ont un produit scalaire négatif.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Cercle de diamètre et équation`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$ et $B(5\,;\,-2)$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$ est le cercle d'équation :`, type: "qcm", options: [r`$(x-3)^2+y^2=8$`, r`$(x-3)^2+y^2=16$`, r`$(x+3)^2+y^2=8$`, r`$(x-3)^2+y^2=4$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Théorème de la médiane`, prompt: r`Dans un triangle $ABC$, $AB = 5$, $AC = 7$ et $BC = 6$. Soit $I$ le milieu de $[BC]$. Que vaut $AI^2$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 3 },
    { title: r`Rayon d'un cercle défini par un produit scalaire`, prompt: r`Soient $A$ et $B$ deux points tels que $AB = 6$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 4$ est un cercle de rayon :`, type: "qcm", options: [r`$2$`, r`$3$`, r`$\sqrt{13}$`, r`$\sqrt5$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Normes seules et produit scalaire`, prompt: r`Deux vecteurs $\vec{u}$ et $\vec{v}$ vérifient $\|\vec{u}\| = 2$, $\|\vec{v}\| = 3$ et $\|\vec{u}-\vec{v}\| = 4$. Que vaut $\vec{u}\cdot\vec{v}$ ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 3 },
    { title: r`Projection sur un côté du carré`, prompt: r`$ABCD$ est un carré de côté $4$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "qcm", options: [r`$8$`, r`$16$`, r`$16\sqrt2$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Synthèse dans un repère orthonormé`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,0)$, $B(4\,;\,0)$ et $C(0\,;\,3)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$BC^2 = 25$`, r`$\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$`, r`$\overrightarrow{BA}\cdot\overrightarrow{BC} = 16$`, r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$ est le cercle de centre $A$ et de rayon $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des paramètres pour un angle droit`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,0)$, $B(5\,;\,2)$ et, pour tout réel $m$, $M_m(m\,;\,m)$. Quelle est la somme des valeurs de $m$ pour lesquelles le triangle $AM_mB$ est rectangle en $M_m$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Hauteur issue d'un point dans un repère`, prompt: r`Dans un repère orthonormé, $A(1\,;\,2)$, $B(4\,;\,0)$ et $C(0\,;\,-1)$. Soit $H$ le projeté orthogonal de $A$ sur la droite $(BC)$. Que vaut $AH^2$ ?`, type: "qcm", options: [r`$\frac{100}{17}$`, r`$\frac{13}{17}$`, r`$13$`, r`$\frac{121}{17}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Ensemble de points selon le paramètre`, prompt: r`Dans un repère orthonormé, on donne $A(-2\,;\,1)$ et $B(2\,;\,3)$. Pour tout réel $k$, on note $E_k$ l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = k$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Lorsque $E_k$ est un cercle, son centre est $I(0\,;\,2)$.`, r`$E_{-5} = \{I\}$.`, r`$E_{-6}$ est un cercle de rayon $1$.`, r`$E_0$ est un cercle de rayon $\sqrt5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Hauteur et milieu dans un triangle 13-14-15`, prompt: r`Dans un triangle $ABC$, $AB = 13$, $AC = 15$ et $BC = 14$. Soit $H$ le projeté orthogonal de $A$ sur $(BC)$ et $I$ le milieu de $[BC]$. Que vaut $IH$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p8-s1": [
    { title: r`Méthode adaptée à des coordonnées`, prompt: r`Dans un repère orthonormé, on donne $\vec{u}(1\,;\,4)$ et $\vec{v}(5\,;\,-2)$ et on cherche $\vec{u}\cdot\vec{v}$. Quelle voie est la plus directe ?`, type: "qcm", options: [r`Utiliser la formule des normes, car seules les longueurs sont connues.`, r`Utiliser les coordonnées dans le repère orthonormé.`, r`Utiliser la projection, car un angle droit apparaît.`, r`Utiliser la définition par l'angle, car l'angle entre les vecteurs est donné.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Al-Kashi avec trois longueurs`, prompt: r`Dans un triangle $ABC$, $AB = 3$, $AC = 5$ et $BC = 7$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: -7.5 }, difficulty: 1 },
    { title: r`Produit scalaire à partir d'une somme`, prompt: r`Deux vecteurs $\vec{u}$ et $\vec{v}$ vérifient $\|\vec{u}\| = 4$, $\|\vec{v}\| = 6$ et $\|\vec{u}+\vec{v}\| = 8$. Que vaut $\vec{u}\cdot\vec{v}$ ?`, type: "qcm", options: [r`$12$`, r`$14$`, r`$-6$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Produit scalaire dans un rectangle`, prompt: r`$ABCD$ est un rectangle tel que $AB = 6$ et $AD = 4$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 1 },
    { title: r`Choisir la bonne formule`, prompt: r`Parmi les affirmations suivantes sur le choix d'une méthode, lesquelles sont vraies ?`, type: "multi", options: [r`Si seules les trois longueurs d'un triangle sont connues, la formule d'Al-Kashi permet de calculer un produit scalaire.`, r`Dans un repère orthonormé, la formule $xx'+yy'$ est toujours utilisable, même si seules les longueurs sont connues.`, r`Quand un projeté orthogonal apparaît dans la figure, le produit scalaire se calcule par un produit de longueurs algébriques.`, r`La formule $\|\vec{u}\|\|\vec{v}\|\cos(\vec{u},\vec{v})$ convient lorsque seules les longueurs sont connues, sans angle.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Normes et angle inconnu`, prompt: r`Deux vecteurs $\vec{u}$ et $\vec{v}$ vérifient $\|\vec{u}\| = 2$, $\|\vec{v}\| = 5$ et $\vec{u}\cdot\vec{v} = 4$. Que vaut $\|\vec{u}-\vec{v}\|$ ?`, type: "qcm", options: [r`$\sqrt{21}$`, r`$\sqrt{29}$`, r`$\sqrt{33}$`, r`$21$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Coordonnées de trois points`, prompt: r`Dans un repère orthonormé, $A(-1\,;\,2)$, $B(3\,;\,5)$ et $C(2\,;\,0)$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Retrouver un côté par la médiane`, prompt: r`Dans un triangle $ABC$, $AB = 6$, $AC = 8$ et $I$ est le milieu de $[BC]$. Si $AI = 5$, que vaut $BC^2$ ?`, type: "qcm", options: [r`$50$`, r`$100$`, r`$10$`, r`$64$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Paramètre dans un produit scalaire`, prompt: r`Dans un repère orthonormé, $\vec{u}(3\,;\,m)$ et $\vec{v}(2\,;\,-1)$. Pour quelle valeur de $m$ a-t-on $\vec{u}\cdot\vec{v} = 5$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Traduire une configuration géométrique`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un triangle dont les côtés vérifient $BC^2 = AB^2 + AC^2$ est rectangle en $A$.`, r`Si $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$, alors le triangle $ABC$ est rectangle en $A$.`, r`Si $\overrightarrow{AB}\cdot\overrightarrow{AC} < 0$, alors l'angle $\widehat{BAC}$ est obtus.`, r`Si $\|\vec{u}+\vec{v}\| = \|\vec{u}\| + \|\vec{v}\|$ pour des vecteurs non nuls, alors $\vec{u}$ et $\vec{v}$ sont colinéaires de sens contraire.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Angle obtenu par Al-Kashi`, prompt: r`Dans un triangle $ABC$, $AB = 4$, $AC = 6$ et $BC = 2\sqrt{19}$. Que vaut l'angle $\widehat{BAC}$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{2}$`, r`$\frac{2\pi}{3}$`, r`$\frac{5\pi}{6}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Distance d'un point à une droite par projection`, prompt: r`Dans un repère orthonormé, $A(1\,;\,2)$, $B(4\,;\,1)$ et $C(2\,;\,5)$. Soit $H$ le projeté orthogonal de $A$ sur la droite $(BC)$. Que vaut $AH^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Produit scalaire avec un angle droit`, prompt: r`Dans un triangle $ABC$ rectangle en $A$ tel que $AB = 3$ et $AC = 4$, que vaut $\overrightarrow{AB}\cdot\overrightarrow{BC}$ ?`, type: "qcm", options: [r`$-9$`, r`$9$`, r`$0$`, r`$-12$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Passer d'une somme à une différence`, prompt: r`Deux vecteurs $\vec{u}$ et $\vec{v}$ vérifient $\|\vec{u}\| = 1$, $\|\vec{v}\| = 2$ et $\|\vec{u}+\vec{v}\| = \sqrt7$. Que vaut $\|\vec{u}-\vec{v}\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Nature d'un triangle dans un repère`, prompt: r`Dans un repère orthonormé, $A(2\,;\,1)$, $B(3\,;\,4)$ et $C(-1\,;\,2)$. Quelle est la nature du triangle $ABC$ ?`, type: "qcm", options: [r`Le triangle est équilatéral.`, r`Le triangle est isocèle en $B$.`, r`Le triangle est rectangle isocèle en $A$.`, r`Le triangle est rectangle en $B$ sans être isocèle.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Synthèse dans un repère orthonormé`, prompt: r`Dans un repère orthonormé, on donne $A(-1\,;\,0)$, $B(3\,;\,2)$ et $C(1\,;\,4)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$AB = AC$`, r`$\overrightarrow{AB}\cdot\overrightarrow{AC} = 16$`, r`Le triangle $ABC$ est rectangle en $A$.`, r`$\overrightarrow{BA}\cdot\overrightarrow{BC} = 4$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Médiane et produit scalaire donné`, prompt: r`Dans un triangle $ABC$, $AB = 2$, $AC = 3$ et $\overrightarrow{AB}\cdot\overrightarrow{AC} = 4$. Soit $M$ le milieu de $[BC]$. Que vaut $AM^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5.25 }, difficulty: 4 },
    { title: r`Longueur restante après projection`, prompt: r`Dans un triangle $ABC$, $AB = 4$, $AC = 5$ et $BC = 6$. Soit $H$ le projeté orthogonal de $B$ sur la droite $(AC)$. Que vaut $HC$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac52$`, r`$3$`, r`$\frac92$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Trois outils pour un même triangle`, prompt: r`Dans un triangle $ABC$, $AB = 4$, $AC = 5$ et $\overrightarrow{AB}\cdot\overrightarrow{AC} = 10$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$BC^2 = 21$`, r`L'angle $\widehat{BAC}$ mesure $60^\circ$.`, r`Le triangle $ABC$ est rectangle en $A$.`, r`La médiane issue de $A$ vérifie $AI^2 = \frac{21}{4}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Minimiser une norme par le produit scalaire`, prompt: r`Deux vecteurs $\vec{u}$ et $\vec{v}$ vérifient $\|\vec{u}\| = 2$, $\|\vec{v}\| = 3$ et $\vec{u}\cdot\vec{v} = -3$. Pour $t$ réel, on pose $g(t) = \|\vec{u}+t\vec{v}\|^2$. Quelle est la valeur minimale de $g(t)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p9-s0": [
    { title: r`Un produit scalaire négatif`, prompt: r`Deux vecteurs $\vec{u}$ et $\vec{v}$ vérifient $\vec{u}\cdot\vec{v} = -3$, $\|\vec{u}\| = 2$ et $\|\vec{v}\| = 3$. Que peut-on en déduire ?`, type: "qcm", options: [r`Le produit scalaire est impossible car il est négatif.`, r`L'angle entre $\vec{u}$ et $\vec{v}$ est obtus.`, r`Les vecteurs $\vec{u}$ et $\vec{v}$ sont orthogonaux.`, r`L'angle entre $\vec{u}$ et $\vec{v}$ est aigu.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Oublier le cosinus`, prompt: r`Deux vecteurs $\vec{u}$ et $\vec{v}$ vérifient $\|\vec{u}\| = 3$, $\|\vec{v}\| = 5$ et $(\vec{u},\vec{v}) = 60^\circ$. Un élève écrit $\vec{u}\cdot\vec{v} = 15$. Quelle est la valeur correcte ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 1 },
    { title: r`Condition de la formule des coordonnées`, prompt: r`Pour utiliser la formule $\vec{u}\cdot\vec{v} = xx' + yy'$ avec les coordonnées de $\vec{u}$ et $\vec{v}$, il faut que :`, type: "qcm", options: [r`le repère soit orthonormé.`, r`le repère soit seulement orthogonal, sans condition de norme.`, r`les vecteurs $\vec{u}$ et $\vec{v}$ soient colinéaires.`, r`les vecteurs $\vec{u}$ et $\vec{v}$ aient la même norme.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Norme d'une somme de vecteurs`, prompt: r`Deux vecteurs $\vec{u}$ et $\vec{v}$ vérifient $\|\vec{u}\| = 3$, $\|\vec{v}\| = 4$ et $(\vec{u},\vec{v}) = 120^\circ$. Que vaut $\|\vec{u}+\vec{v}\|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Reconnaître les développements corrects`, prompt: r`Parmi les égalités suivantes, lesquelles sont correctes pour tous vecteurs $\vec{u}$ et $\vec{v}$ ?`, type: "multi", options: [r`$\|\vec{u}+\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\,\vec{u}\cdot\vec{v}$`, r`$\|\vec{u}+\vec{v}\| = \|\vec{u}\| + \|\vec{v}\|$`, r`$\|\vec{u}-\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,\vec{u}\cdot\vec{v}$`, r`$\vec{u}\cdot\vec{v} = \|\vec{u}\|\|\vec{v}\|$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Angle entre deux droites`, prompt: r`Deux droites ont pour vecteurs directeurs $\vec{u}(1\,;\,0)$ et $\vec{v}(-1\,;\,1)$. Quel est l'angle entre ces deux droites ?`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$\frac{3\pi}{4}$`, r`$\frac{\pi}{2}$`, r`$\frac{\pi}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Cosinus d'un angle entre droites`, prompt: r`Deux vecteurs directeurs $\vec{u}$ et $\vec{v}$ de deux droites vérifient $\vec{u}\cdot\vec{v} = -3$ et $\|\vec{u}\|\|\vec{v}\| = 5$. Un élève écrit que le cosinus de l'angle entre les droites vaut $-\frac35$. Que vaut réellement ce cosinus ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 2 },
    { title: r`Angle opposé dans Al-Kashi`, prompt: r`Dans un triangle $ABC$, on veut calculer $AB^2$. Quelle formule est correcte ?`, type: "qcm", options: [r`$AB^2 = AC^2 + BC^2 - 2\,AC \times BC \times \cos\widehat{A}$`, r`$AB^2 = AC^2 + BC^2 - 2\,AC \times BC \times \cos\widehat{C}$`, r`$AB^2 = AB^2 + BC^2 - 2\,AB \times BC \times \cos\widehat{B}$`, r`$AB^2 = AC^2 + BC^2 + 2\,AC \times BC \times \cos\widehat{C}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rayon d'un cercle donné par son équation`, prompt: r`Quel est le rayon du cercle d'équation $x^2+y^2-6x+4y-3 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Reconnaître un vrai cercle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'équation $(x-2)^2+(y+3)^2=5$ représente un cercle de rayon $\sqrt5$.`, r`Le cercle d'équation $x^2+y^2-6x+4y+9=0$ a pour centre $(3\,;\,-2)$.`, r`Le centre du cercle d'équation $x^2+y^2+4x-6y=0$ est $(-2\,;\,3)$.`, r`Pour tout réel $k$, l'ensemble $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ est un cercle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Coordonnées dans un repère non orthonormé`, prompt: r`Dans un repère dont les vecteurs de base vérifient $\|\vec{i}\| = 2$, $\|\vec{j}\| = 1$ et $(\vec{i},\vec{j}) = \frac{\pi}{3}$, on pose $\vec{u} = \vec{i}+\vec{j}$ et $\vec{v} = 2\vec{i}$. Que vaut $\vec{u}\cdot\vec{v}$ ?`, type: "qcm", options: [r`$2$`, r`$6$`, r`$8$`, r`$10$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Mauvais sommet pour un triangle rectangle`, prompt: r`Dans un triangle $ABC$, $AB = 5$, $AC = 12$ et $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$. Un élève affirme que le triangle est rectangle en $B$. Que vaut réellement $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 169 }, difficulty: 3 },
    { title: r`Signe de l'ensemble de points`, prompt: r`Soient $A$ et $B$ deux points tels que $AB = 8$, et $I$ le milieu de $[AB]$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = -7$ est :`, type: "qcm", options: [r`l'ensemble vide.`, r`le point $I$.`, r`le cercle de centre $I$ et de rayon $3$.`, r`le cercle de centre $I$ et de rayon $\sqrt{23}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Al-Kashi avec un angle obtus`, prompt: r`Dans un triangle $ABC$, $AB = 4$, $AC = 5$ et $\widehat{BAC} = 120^\circ$. Que vaut $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 61 }, difficulty: 3 },
    { title: r`Équation qui représente un cercle`, prompt: r`Parmi les équations suivantes, laquelle représente un cercle ?`, type: "qcm", options: [r`$x^2+y^2-2x+4y+6=0$`, r`$x^2+y^2-2x+4y+5=0$`, r`$x^2+y^2-2x+4y+4=0$`, r`$x^2+y^2-2x+4y+7=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Cercle dépendant d'un paramètre`, prompt: r`Pour tout réel $m$, on considère l'ensemble $E_m$ d'équation $x^2+y^2-2mx+4y+m^2+3=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $m$, $E_m$ est un cercle de rayon $1$.`, r`Pour $m = 0$, le centre de $E_0$ est $(0\,;\,-2)$.`, r`Pour $m = 2$, une équation de $E_2$ est $(x-2)^2+(y+2)^2=1$.`, r`Il existe un réel $m$ tel que $E_m$ soit vide.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cercle passant par l'origine`, prompt: r`Dans un repère orthonormé, $A(1\,;\,1)$ et $B(5\,;\,3)$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = k$ est un cercle passant par l'origine $O$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Angle entre droites et vecteurs opposés`, prompt: r`Deux droites $d_1$ et $d_2$ ont pour vecteurs directeurs $\vec{u}(1\,;\,0)$ et $\vec{v}(-1\,;\,\sqrt3)$. Quel est l'angle entre les droites $d_1$ et $d_2$ ?`, type: "qcm", options: [r`$\frac{\pi}{6}$`, r`$\frac{\pi}{2}$`, r`$\frac{2\pi}{3}$`, r`$\frac{\pi}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Contrôler quatre lignes de calcul`, prompt: r`Dans un triangle $ABC$, $AB = 5$, $AC = 6$ et $BC = 7$. Parmi les quatre lignes de calcul suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$BC^2 = AB^2+AC^2-2\,AB\times AC\times\cos\widehat{A}$`, r`$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{5^2+6^2-7^2}{2} = 6$`, r`$\cos\widehat{BAC} = -\frac15$`, r`$\|\overrightarrow{AB}+\overrightarrow{AC}\|^2 = 73$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Intersections d'un cercle avec l'axe des ordonnées`, prompt: r`Dans un repère orthonormé, $A(-1\,;\,2)$ et $B(3\,;\,4)$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$ coupe l'axe des ordonnées en deux points. Quelle est la distance entre ces deux points ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p10-s0": [
    { title: r`Distributivité à droite`, prompt: r`On donne $\vec u\cdot\vec v=2$ et $\vec u\cdot\vec w=-3$. Quelle est la valeur de $\vec u\cdot(\vec v+\vec w)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Symétrie du produit scalaire`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, on a :`, type: "qcm", options: [r`$\vec u\cdot\vec v=-\vec v\cdot\vec u$`, r`$\vec u\cdot\vec v=\vec v\cdot\vec u$`, r`$\vec u\cdot\vec v=0$`, r`$\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Positivité`, prompt: r`A-t-on $\vec u\cdot\vec u\ge 0$ pour tout vecteur $\vec u$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Norme d'un vecteur`, prompt: r`Si $\vec u\cdot\vec u=9$, alors $\lVert\vec u\rVert$ est égal à :`, type: "qcm", options: [r`$-3$`, r`$9$`, r`$3$`, r`$81$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Caractère défini`, prompt: r`Quelle propriété exprime le fait que le produit scalaire est défini positif ?`, type: "qcm", options: [r`$\vec u\cdot\vec u=0$ pour tout vecteur $\vec u$`, r`$\vec u\cdot\vec u\le 0$ pour tout vecteur $\vec u$`, r`$\vec u\cdot\vec u=0$ entraîne $\vec u\ne\vec 0$`, r`$\vec u\cdot\vec u=0$ entraîne $\vec u=\vec 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Produit de deux sommes`, prompt: r`On donne $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=3$ et $\vec u\cdot\vec v=1$. Quelle est la valeur de $(\vec u+\vec v)\cdot(\vec u-\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 2 },
    { title: r`Bilinéarité à gauche`, prompt: r`Pour tous vecteurs $\vec u,\vec v,\vec w$ et tout réel $\lambda$, on a :`, type: "qcm", options: [r`$(\vec u+\lambda\vec w)\cdot\vec v=\vec u\cdot\vec v+\lambda(\vec w\cdot\vec v)$`, r`$(\vec u+\lambda\vec w)\cdot\vec v=\vec u\cdot\vec v+\lambda(\vec u\cdot\vec w)$`, r`$(\vec u+\lambda\vec w)\cdot\vec v=\vec u\cdot\vec v+\vec w\cdot\vec v$`, r`$(\vec u+\lambda\vec w)\cdot\vec v=\lambda(\vec u\cdot\vec v+\vec w\cdot\vec v)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Orthogonalité et vecteur nul`, prompt: r`Si $\vec u\cdot\vec v=0$, est-il équivalent de dire que $\vec u=\vec 0$ ou $\vec v=\vec 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés structurelles`, prompt: r`Parmi les propriétés suivantes du produit scalaire, cocher celles qui sont vraies.`, type: "multi", options: [r`$\vec u\cdot\vec v=\vec v\cdot\vec u$ pour tous vecteurs $\vec u$ et $\vec v$`, r`$\vec u\cdot\vec u\ge 0$ pour tout vecteur $\vec u$`, r`$\vec u\cdot\vec u=0$ entraîne $\vec u=\vec 0$`, r`$\vec u\cdot\vec u=0$ pour tout vecteur $\vec u$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Norme d'une combinaison`, prompt: r`On donne $\lVert\vec u\rVert=1$, $\lVert\vec v\rVert=1$ et $\vec u\cdot\vec v=0$. Quelle est la valeur de $\lVert\vec u+2\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Développer une combinaison linéaire`, prompt: r`On donne $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=2$ et $\vec u\cdot\vec v=-1$. Quelle est la valeur de $\lVert2\vec u-\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 44 }, difficulty: 3 },
    { title: r`Identité des carrés`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, l'égalité $(\vec u+\vec v)\cdot(\vec u-\vec v)=\lVert\vec u\rVert^2-\lVert\vec v\rVert^2$ est :`, type: "qcm", options: [r`fausse en général`, r`vraie pour tous vecteurs $\vec u$ et $\vec v$`, r`vraie seulement si $\vec u\cdot\vec v=0$`, r`vraie seulement si $\lVert\vec u\rVert=\lVert\vec v\rVert$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Distributivité à droite`, prompt: r`A-t-on $(\vec u+\vec v)\cdot\vec w=\vec u\cdot\vec w+\vec v\cdot\vec w$ pour tous vecteurs $\vec u,\vec v,\vec w$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Calculs bilinéaires`, prompt: r`On donne $\lVert\vec u\rVert=1$, $\lVert\vec v\rVert=2$ et $\vec u\cdot\vec v=-1$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$\lVert\vec u+\vec v\rVert^2=3$`, r`$\lVert\vec u-\vec v\rVert^2=3$`, r`$(\vec u+\vec v)\cdot(\vec u-\vec v)=-3$`, r`$\lVert2\vec u+\vec v\rVert^2=4$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Retrouver la norme d'une différence`, prompt: r`On donne $\lVert\vec u\rVert=1$, $\lVert\vec v\rVert=2$ et $\lVert\vec u+\vec v\rVert=\sqrt3$. Quelle est la valeur de $\lVert\vec u-\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Retrouver un produit scalaire`, prompt: r`On donne $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=3$ et $\lVert\vec u+\vec v\rVert=4$. Quelle est la valeur de $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Norme d'une combinaison avec coefficients`, prompt: r`On donne $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=3$ et $\vec u\cdot\vec v=1$. Quelle est la valeur de $\lVert\vec u+2\vec v\rVert^2$ ?`, type: "qcm", options: [r`$40$`, r`$36$`, r`$45$`, r`$44$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Simplification par un vecteur non nul`, prompt: r`Soient $\vec u$, $\vec v$, $\vec w$ des vecteurs avec $\vec u\ne\vec 0$. Si $\vec u\cdot\vec v=\vec u\cdot\vec w$, a-t-on nécessairement $\vec v=\vec w$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Vecteurs orthogonaux unitaires`, prompt: r`On donne $\lVert\vec u\rVert=1$, $\lVert\vec v\rVert=1$ et $\vec u\cdot\vec v=0$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$(\vec u+\vec v)\cdot\vec u=2$`, r`$\lVert\vec u+\vec v\rVert^2=2$`, r`$\lVert\vec u-\vec v\rVert^2=2$`, r`$(\vec u+\vec v)\cdot(\vec u-\vec v)=0$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Produit scalaire inconnu`, prompt: r`On donne $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=1$ et $\lVert\vec u+2\vec v\rVert=3$. Quelle est la valeur de $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p10-s1": [
    { title: r`Majoration d'un produit scalaire`, prompt: r`On donne $\lVert\vec u\rVert=3$ et $\lVert\vec v\rVert=5$. Quelle est la valeur maximale possible de $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Énoncé de Cauchy-Schwarz`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, on a $|\vec u\cdot\vec v|\le$ :`, type: "qcm", options: [r`$\lVert\vec u\rVert+\lVert\vec v\rVert$`, r`$\lVert\vec u\rVert^2\lVert\vec v\rVert^2$`, r`$\sqrt{\lVert\vec u\rVert\lVert\vec v\rVert}$`, r`$\lVert\vec u\rVert\,\lVert\vec v\rVert$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Inégalité de Cauchy-Schwarz`, prompt: r`A-t-on $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$ pour tous vecteurs $\vec u$ et $\vec v$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Produit scalaire dans un repère`, prompt: r`Dans un repère orthonormé, on donne $\vec u(3\,;\,4)$ et $\vec v(1\,;\,2)$. Quelle est la valeur de $|\vec u\cdot\vec v|$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Cas d'égalité`, prompt: r`L'égalité $|\vec u\cdot\vec v|=\lVert\vec u\rVert\,\lVert\vec v\rVert$ a lieu si et seulement si :`, type: "qcm", options: [r`$\vec u$ et $\vec v$ sont orthogonaux`, r`$\vec u$ et $\vec v$ sont colinéaires`, r`$\lVert\vec u\rVert=\lVert\vec v\rVert$`, r`l'un des deux vecteurs est nul`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Écart dans Cauchy-Schwarz`, prompt: r`On donne $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=3$ et $\vec u\cdot\vec v=4$. Quelle est la valeur de $\lVert\vec u\rVert^2\lVert\vec v\rVert^2-(\vec u\cdot\vec v)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Discriminant du trinôme`, prompt: r`Si $\vec v\ne\vec 0$, le discriminant du trinôme $\lVert\vec v\rVert^2t^2+2(\vec u\cdot\vec v)t+\lVert\vec u\rVert^2$ est :`, type: "qcm", options: [r`négatif ou nul`, r`strictement positif`, r`toujours nul`, r`strictement négatif`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dépassement de la borne`, prompt: r`Peut-on avoir $|\vec u\cdot\vec v|>\lVert\vec u\rVert\,\lVert\vec v\rVert$ pour certains vecteurs $\vec u$ et $\vec v$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de Cauchy-Schwarz`, prompt: r`Cocher les affirmations vraies pour tous vecteurs $\vec u$ et $\vec v$.`, type: "multi", options: [r`$|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$`, r`il y a égalité si et seulement si $\vec u$ et $\vec v$ sont colinéaires`, r`si $\vec u\cdot\vec v=0$, alors $\vec u=\vec 0$ ou $\vec v=\vec 0$`, r`$(\vec u\cdot\vec v)^2\le\lVert\vec u\rVert^2\lVert\vec v\rVert^2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Majoration pour des vecteurs unitaires`, prompt: r`Si $\lVert\vec u\rVert=1$ et $\lVert\vec v\rVert=1$, alors $|\vec u\cdot\vec v|\le$ :`, type: "qcm", options: [r`$0$`, r`$\frac12$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calcul d'un écart quadratique`, prompt: r`Dans un repère orthonormé, on donne $\vec u(1\,;\,2)$ et $\vec v(3\,;\,-1)$. Quelle est la valeur de $\lVert\vec u\rVert^2\lVert\vec v\rVert^2-(\vec u\cdot\vec v)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 3 },
    { title: r`Caractérisation de l'égalité`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, l'égalité $|\vec u\cdot\vec v|=\lVert\vec u\rVert\,\lVert\vec v\rVert$ est équivalente à :`, type: "qcm", options: [r`$\vec u=\vec v$`, r`$\vec u$ et $\vec v$ sont colinéaires`, r`$\vec u$ et $\vec v$ sont orthogonaux`, r`$\lVert\vec u\rVert=\lVert\vec v\rVert$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Égalité pour des vecteurs colinéaires`, prompt: r`Si $\vec u$ et $\vec v$ sont colinéaires, a-t-on $|\vec u\cdot\vec v|=\lVert\vec u\rVert\,\lVert\vec v\rVert$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Bilan sur Cauchy-Schwarz`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour tous vecteurs $\vec u$ et $\vec v$, $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$`, r`l'égalité de Cauchy-Schwarz a lieu si et seulement si $\vec u\cdot\vec v=0$`, r`pour tous vecteurs $\vec u$ et $\vec v$, $(\vec u\cdot\vec v)^2\le\lVert\vec u\rVert^2\lVert\vec v\rVert^2$`, r`si $\vec v\ne\vec 0$, le trinôme $\lVert\vec u+t\vec v\rVert^2$ a un discriminant négatif ou nul`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Maximum sur le cercle unité`, prompt: r`Quelle est la valeur maximale de $3x+4y$ lorsque $x^2+y^2=1$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Minimum d'une fonction quadratique`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=4$ et $\vec u\cdot\vec v=-6$. Quelle est la valeur du minimum sur $\mathbb{R}$ de $f(t)=\lVert\vec u+t\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 6.75 }, difficulty: 4 },
    { title: r`Égalité dans un exemple`, prompt: r`Pour $\vec u(1\,;\,2)$ et $\vec v(2\,;\,4)$, que dire de l'inégalité de Cauchy-Schwarz ?`, type: "qcm", options: [r`il y a égalité car $\vec u$ et $\vec v$ sont colinéaires`, r`l'inégalité est stricte`, r`l'inégalité n'est pas définie`, r`il y a égalité seulement si l'un des vecteurs est nul`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Égalité et colinéarité`, prompt: r`Si $|\vec u\cdot\vec v|=\lVert\vec u\rVert\,\lVert\vec v\rVert$ avec $\vec u\ne\vec 0$ et $\vec v\ne\vec 0$, alors $\vec u$ et $\vec v$ sont-ils colinéaires ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Cas d'égalité et discriminant`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $\vec u(1\,;\,2)$ et $\vec v(2\,;\,1)$, on a $|\vec u\cdot\vec v|=\lVert\vec u\rVert\,\lVert\vec v\rVert$`, r`si $\vec u$ et $\vec v$ sont colinéaires, l'égalité de Cauchy-Schwarz est vérifiée`, r`pour $\vec u(3\,;\,4)$ et $\vec v(6\,;\,8)$, il y a égalité dans Cauchy-Schwarz`, r`pour $\vec v\ne\vec 0$, l'égalité de Cauchy-Schwarz équivaut à la nullité du discriminant du trinôme $\lVert\vec u+t\vec v\rVert^2$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Maximum d'une expression combinée`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\lVert\vec u\rVert=2$ et $\lVert\vec v\rVert=3$. Quelle est la valeur maximale de $2\vec u\cdot\vec v+\lVert\vec u+\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p10-s2": [
    { title: r`Maximum de la norme d'une somme`, prompt: r`On donne $\lVert\vec u\rVert=3$ et $\lVert\vec v\rVert=4$. Quelle est la valeur maximale de $\lVert\vec u+\vec v\rVert$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Énoncé de l'inégalité triangulaire`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, on a $\lVert\vec u+\vec v\rVert\le$ :`, type: "qcm", options: [r`$\lVert\vec u\rVert+\lVert\vec v\rVert$`, r`$\lVert\vec u\rVert^2+\lVert\vec v\rVert^2$`, r`$\sqrt{\lVert\vec u\rVert+\lVert\vec v\rVert}$`, r`$\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Inégalité triangulaire`, prompt: r`A-t-on $\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$ pour tous vecteurs $\vec u$ et $\vec v$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Norme d'une somme dans un repère`, prompt: r`Dans un repère orthonormé, on donne $\vec u(1\,;\,2)$ et $\vec v(3\,;\,-1)$. Quelle est la valeur de $\lVert\vec u+\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 1 },
    { title: r`Cas d'égalité`, prompt: r`L'égalité $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ a lieu si et seulement si :`, type: "qcm", options: [r`$\vec u$ et $\vec v$ sont orthogonaux`, r`$\lVert\vec u\rVert=\lVert\vec v\rVert$`, r`$\vec u$ et $\vec v$ sont colinéaires de même sens (éventuellement nuls)`, r`$\vec u\cdot\vec v=-\lVert\vec u\rVert\,\lVert\vec v\rVert$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Carré d'une somme`, prompt: r`On donne $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=4$ et $\vec u\cdot\vec v=6$. Quelle est la valeur de $\lVert\vec u+\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 2 },
    { title: r`Seconde inégalité triangulaire`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, la seconde inégalité triangulaire s'écrit :`, type: "qcm", options: [r`$\lVert\vec u+\vec v\rVert\le\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|$`, r`$\lVert\vec u+\vec v\rVert\ge\lVert\vec u\rVert+\lVert\vec v\rVert$`, r`$\lVert\vec u\rVert-\lVert\vec v\rVert\le-\lVert\vec u+\vec v\rVert$`, r`$\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|\le\lVert\vec u+\vec v\rVert$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Dépassement de la seconde borne`, prompt: r`Peut-on avoir $\lVert\vec u+\vec v\rVert<\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de l'inégalité triangulaire`, prompt: r`Cocher les affirmations vraies pour tous vecteurs $\vec u$ et $\vec v$.`, type: "multi", options: [r`$\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$`, r`$\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|\le\lVert\vec u-\vec v\rVert$`, r`l'égalité $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ équivaut à $\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert$`, r`l'égalité $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ équivaut à $\vec u\perp\vec v$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Majoration avec des normes données`, prompt: r`Si $\lVert\vec u\rVert=1$ et $\lVert\vec v\rVert=2$, alors $\lVert\vec u+\vec v\rVert\le$ :`, type: "qcm", options: [r`$1$`, r`$3$`, r`$\sqrt5$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Produit scalaire déduit de la somme`, prompt: r`On donne $\lVert\vec u\rVert=5$, $\lVert\vec v\rVert=3$ et $\lVert\vec u+\vec v\rVert=7$. Quelle est la valeur de $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 3 },
    { title: r`Égalité et produit scalaire`, prompt: r`Pour tous vecteurs non nuls $\vec u$ et $\vec v$, l'égalité $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ équivaut à :`, type: "qcm", options: [r`$\vec u\cdot\vec v=0$`, r`$\vec u\cdot\vec v=-\lVert\vec u\rVert\,\lVert\vec v\rVert$`, r`$\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert$`, r`$\lVert\vec u\rVert=\lVert\vec v\rVert$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Égalité pour des vecteurs de même sens`, prompt: r`Si $\vec u$ et $\vec v$ sont colinéaires de même sens, a-t-on $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Bilan sur l'inégalité triangulaire`, prompt: r`Cocher les affirmations vraies pour tous vecteurs $\vec u$ et $\vec v$.`, type: "multi", options: [r`$\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$`, r`$\lVert\vec u+\vec v\rVert\ge\lVert\vec u\rVert+\lVert\vec v\rVert$`, r`$\lVert\vec u-\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$`, r`$\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|\le\lVert\vec u-\vec v\rVert$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Norme d'une différence`, prompt: r`On donne $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=2$ et $\lVert\vec u+\vec v\rVert=4$. Quelle est la valeur de $\lVert\vec u-\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Maximum d'un produit de normes`, prompt: r`On donne $\lVert\vec u\rVert=1$ et $\lVert\vec v\rVert=2$. Quelle est la valeur maximale de $\lVert\vec u+\vec v\rVert\,\lVert\vec u-\vec v\rVert$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Norme d'une différence pour des vecteurs unitaires`, prompt: r`Si $\lVert\vec u\rVert=1$, $\lVert\vec v\rVert=1$ et $\lVert\vec u+\vec v\rVert=1$, alors $\lVert\vec u-\vec v\rVert^2$ est égal à :`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Différence de vecteurs unitaires`, prompt: r`Si $\lVert\vec u\rVert=1$, $\lVert\vec v\rVert=1$ et $\lVert\vec u+\vec v\rVert=1$, a-t-on $\lVert\vec u-\vec v\rVert=\sqrt3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Bilan sur les vecteurs unitaires`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $\lVert\vec u\rVert=\lVert\vec v\rVert=1$, alors $\lVert\vec u+\vec v\rVert\le 2$`, r`si $\lVert\vec u\rVert=\lVert\vec v\rVert=1$, alors $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=4$`, r`l'égalité $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ équivaut à $\vec u\cdot\vec v=-\lVert\vec u\rVert\,\lVert\vec v\rVert$`, r`pour tous vecteurs $\vec u$ et $\vec v$, $\lVert\vec u-\vec v\rVert\ge\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Maximum de la somme de deux normes`, prompt: r`Soient $\vec u$ et $\vec v$ tels que $\lVert\vec u\rVert=\lVert\vec v\rVert=1$. Quelle est la valeur maximale de $\big(\lVert\vec u+\vec v\rVert+\lVert\vec u-\vec v\rVert\big)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p10-s3": [
    { title: r`Produit scalaire par polarisation`, prompt: r`On donne $\lVert\vec u+\vec v\rVert=3$ et $\lVert\vec u-\vec v\rVert=1$. Quelle est la valeur de $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Formule de polarisation`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, le réel $\vec u\cdot\vec v$ est égal à :`, type: "qcm", options: [r`$\frac12\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$`, r`$\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$`, r`$\frac14\left(\lVert\vec u-\vec v\rVert^2-\lVert\vec u+\vec v\rVert^2\right)$`, r`$\frac12\left(\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Identité de polarisation`, prompt: r`A-t-on $\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$ pour tous vecteurs $\vec u$ et $\vec v$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Somme des carrés des diagonales`, prompt: r`On donne $\lVert\vec u\rVert=2$ et $\lVert\vec v\rVert=3$. Quelle est la valeur de $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 1 },
    { title: r`Identité du parallélogramme`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, la somme $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2$ est égale à :`, type: "qcm", options: [r`$\lVert\vec u\rVert^2+\lVert\vec v\rVert^2$`, r`$4\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$`, r`$\left(\lVert\vec u\rVert+\lVert\vec v\rVert\right)^2$`, r`$2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Différence des carrés`, prompt: r`On donne $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=3$ et $\vec u\cdot\vec v=1$. Quelle est la valeur de $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Théorème de la médiane`, prompt: r`Dans un triangle $ABC$ de milieu $I$ de $[BC]$, l'identité de la médiane s'écrit :`, type: "qcm", options: [r`$AB^2+AC^2=2AI^2+\frac{BC^2}{2}$`, r`$AB^2+AC^2=AI^2+BC^2$`, r`$AB^2+AC^2=2AI^2+BC^2$`, r`$AB^2-AC^2=2AI^2+\frac{BC^2}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Identité de la médiane`, prompt: r`Si $I$ est le milieu de $[BC]$, a-t-on $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Relations de polarisation`, prompt: r`Cocher les égalités vraies pour tous vecteurs $\vec u$ et $\vec v$.`, type: "multi", options: [r`$\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$`, r`$\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\vec u\cdot\vec v$`, r`$\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$`, r`$\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2\right)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Retrouver un produit scalaire`, prompt: r`Si $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=8$, alors $\vec u\cdot\vec v$ est égal à :`, type: "qcm", options: [r`$8$`, r`$4$`, r`$2$`, r`$\frac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Norme d'une différence par la médiane`, prompt: r`On donne $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=2$ et $\lVert\vec u+\vec v\rVert=4$. Quelle est la valeur de $\lVert\vec u-\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Différence des carrés des diagonales`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, la différence $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2$ est égale à :`, type: "qcm", options: [r`$2\vec u\cdot\vec v$`, r`$4\vec u\cdot\vec v$`, r`$-4\vec u\cdot\vec v$`, r`$\lVert\vec u\rVert^2-\lVert\vec v\rVert^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Normes et produit scalaire`, prompt: r`La donnée des quatre normes $\lVert\vec u\rVert$, $\lVert\vec v\rVert$, $\lVert\vec u+\vec v\rVert$ et $\lVert\vec u-\vec v\rVert$ détermine-t-elle entièrement $\vec u\cdot\vec v$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Bilan sur la polarisation`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$`, r`$\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=4\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$`, r`$\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$`, r`si $I$ est le milieu de $[BC]$, alors $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Calcul d'une médiane`, prompt: r`Dans un triangle $ABC$, on a $AB=5$, $AC=3$ et $BC=4$. Soit $I$ le milieu de $[BC]$. Quelle est la valeur de $AI^2$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Retrouver un côté par la médiane`, prompt: r`Dans un triangle $ABC$, $I$ est le milieu de $[BC]$. On donne $AB=4$, $AC=6$ et $AI=4$. Quelle est la valeur de $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 4 },
    { title: r`Parallélogramme et diagonales`, prompt: r`Dans un parallélogramme $ABCD$, l'égalité vraie est :`, type: "qcm", options: [r`$AC^2+BD^2=AB^2+AD^2$`, r`$AC^2+BD^2=4(AB^2+AD^2)$`, r`$AC^2-BD^2=2(AB^2+AD^2)$`, r`$AC^2+BD^2=2(AB^2+AD^2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des carrés dans un parallélogramme`, prompt: r`Dans un parallélogramme $ABCD$, a-t-on $AB^2+BC^2+CD^2+DA^2=AC^2+BD^2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Bilan sur la médiane`, prompt: r`Dans un triangle $ABC$ de milieu $I$ de $[BC]$, cocher les affirmations vraies.`, type: "multi", options: [r`$4\overrightarrow{AB}\cdot\overrightarrow{AC}=4AI^2-BC^2$`, r`$AB^2+AC^2=2AI^2+\frac{BC^2}{2}$`, r`$AB^2+AC^2=2AI^2+BC^2$`, r`$\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Triangle rectangle et médiane`, prompt: r`Dans un triangle $ABC$, $I$ est le milieu de $[BC]$. On donne $AB=6$, $AC=8$ et $AI=5$. Quelle est la valeur de $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p10-s4": [
    { title: r`Rayon du cercle circonscrit`, prompt: r`Dans un triangle $ABC$, on a $a=BC=5$ et $\widehat A=\frac{\pi}{6}$. Quelle est la valeur du rayon $R$ du cercle circonscrit ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Énoncé de la loi des sinus`, prompt: r`Dans un triangle $ABC$, la loi des sinus s'écrit :`, type: "qcm", options: [r`$\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=R$`, r`$\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=\frac{1}{2R}$`, r`$\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=2R$`, r`$a\sin\widehat A=b\sin\widehat B=c\sin\widehat C=2R$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Rapport côté-sinus`, prompt: r`A-t-on $\frac{a}{\sin\widehat A}=2R$ dans tout triangle $ABC$ de rayon circonscrit $R$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Rapport de sinus`, prompt: r`Dans un triangle $ABC$, on a $b=CA=4$ et $\widehat B=\frac{\pi}{6}$. Quelle est la valeur de $\frac{b}{\sin\widehat B}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Aire et sinus`, prompt: r`Dans un triangle $ABC$ d'aire $S$, on a aussi :`, type: "qcm", options: [r`$S=\frac12 bc\cos\widehat A$`, r`$S=\frac12 bc\sin\widehat A$`, r`$S=bc\sin\widehat A$`, r`$S=\frac12 a^2\sin\widehat A$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul d'un côté au carré`, prompt: r`Dans un triangle $ABC$, on a $\widehat A=\frac{\pi}{6}$, $\widehat B=\frac{\pi}{4}$ et $a=BC=3$. Quelle est la valeur de $b^2$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 2 },
    { title: r`Sinus d'un angle`, prompt: r`Dans un triangle $ABC$, la relation $a=2R\sin\widehat A$ donne :`, type: "qcm", options: [r`$\sin\widehat A=\frac{aR}{2}$`, r`$\sin\widehat A=2aR$`, r`$\sin\widehat A=\frac{2R}{a}$`, r`$\sin\widehat A=\frac{a}{2R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Égalité des rapports`, prompt: r`A-t-on $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$ pour tout triangle $ABC$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Trois rapports égaux`, prompt: r`Cocher les égalités vraies dans tout triangle $ABC$ de rayon circonscrit $R$.`, type: "multi", options: [r`$\frac{a}{\sin\widehat A}=2R$`, r`$\frac{b}{\sin\widehat B}=2R$`, r`$\frac{c}{\sin\widehat C}=2R$`, r`$\frac{a}{\sin\widehat A}=R$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Aire d'un triangle`, prompt: r`Dans un triangle $ABC$, l'aire $S$ est égale à :`, type: "qcm", options: [r`$\frac12 bc\sin\widehat A$`, r`$\frac12 bc\cos\widehat A$`, r`$bc\sin\widehat A$`, r`$\frac12 ab\cos\widehat C$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Rayon circonscrit par l'aire`, prompt: r`Dans un triangle $ABC$, on donne $AB=3$, $AC=4$ et l'aire vaut $6$. Quelle est la valeur du rayon $R$ du cercle circonscrit ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 3 },
    { title: r`Quotient d'aire`, prompt: r`Dans un triangle $ABC$ d'aire $S$, le quotient $\frac{\sin\widehat A}{a}$ est égal à :`, type: "qcm", options: [r`$\frac{abc}{2S}$`, r`$\frac{S}{2abc}$`, r`$\frac{2S}{abc}$`, r`$\frac{abc}{S}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Comparaison de côtés et d'angles`, prompt: r`Dans un triangle $ABC$, si $a>b$, a-t-on $\widehat A>\widehat B$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Conséquences de la loi des sinus`, prompt: r`Cocher les égalités vraies dans tout triangle $ABC$ d'aire $S$ et de rayon circonscrit $R$.`, type: "multi", options: [r`$S=\frac12 bc\sin\widehat A$`, r`$\frac{a}{\sin\widehat A}=R$`, r`$\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}$`, r`$a=2R\sin\widehat A$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Somme de deux côtés`, prompt: r`Dans un triangle $ABC$, on donne $\widehat A=\frac{\pi}{3}$, $a=BC=6$ et l'aire vaut $S=6\sqrt3$. Quelle est la valeur de $(b+c)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 108 }, difficulty: 3 },
    { title: r`Côté par la loi des sinus`, prompt: r`Dans un triangle $ABC$, on a $\widehat A=\frac{\pi}{3}$, $\widehat B=\frac{\pi}{4}$ et $a=BC=4\sqrt6$. Quelle est la valeur de $b=CA$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Ambiguïté de la loi des sinus`, prompt: r`Dans un triangle $ABC$, on donne $a=2$, $\widehat A=\frac{\pi}{6}$ et $b=2\sqrt2$. Combien de valeurs de $\widehat B$ dans $]0\,;\,\pi[$ sont possibles ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Deux triangles possibles`, prompt: r`Lorsque $a$, $b$ et $\widehat A$ sont donnés avec $a<b$, la loi des sinus peut-elle conduire à deux valeurs possibles pour $\widehat B$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Bilan sur la loi des sinus`, prompt: r`Cocher les affirmations vraies dans tout triangle $ABC$ d'aire $S$ et de rayon circonscrit $R$.`, type: "multi", options: [r`$\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$`, r`$a=2R\sin\widehat A$`, r`$\frac{a}{\sin\widehat A}=R$`, r`$S=\frac12 bc\sin\widehat A$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Aire au carré par la loi des sinus`, prompt: r`Dans un triangle $ABC$, on donne $\widehat A=\frac{\pi}{3}$, le rayon du cercle circonscrit $R=2$ et $b+c=6$. Quelle est la valeur de $S^2$, où $S$ est l'aire du triangle ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p10-s5": [
    { title: r`Distance de l'origine à une droite`, prompt: r`Dans un repère orthonormé, quelle est la distance de l'origine $O(0\,;\,0)$ à la droite $d$ d'équation $3x+4y-10=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Formule de la distance`, prompt: r`Dans un repère orthonormé, la distance de $\Omega(x_0\,;\,y_0)$ à la droite $d$ d'équation $ax+by+c=0$ est :`, type: "qcm", options: [r`$\frac{|ax_0+by_0+c|}{a^2+b^2}$`, r`$\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$`, r`$\frac{ax_0+by_0+c}{\sqrt{a^2+b^2}}$`, r`$\frac{\sqrt{a^2+b^2}}{|ax_0+by_0+c|}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Positivité de la distance`, prompt: r`A-t-on $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}\ge 0$ pour tous réels $a,b,c,x_0,y_0$ avec $(a\,;\,b)\ne(0\,;\,0)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Distance d'un point à une droite`, prompt: r`Dans un repère orthonormé, quelle est la distance du point $A(1\,;\,2)$ à la droite $d$ d'équation $3x+4y+5=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3.2 }, difficulty: 1 },
    { title: r`Vecteur normal`, prompt: r`Un vecteur normal à la droite $d$ d'équation $2x-3y+1=0$ est :`, type: "qcm", options: [r`$(2\,;\,3)$`, r`$(-3\,;\,2)$`, r`$(3\,;\,2)$`, r`$(2\,;\,-3)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Distance à une droite`, prompt: r`Dans un repère orthonormé, quelle est la distance du point $A(1\,;\,1)$ à la droite $d$ d'équation $3x+4y-5=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Égalité dans la preuve`, prompt: r`Dans la démonstration de la formule par Cauchy-Schwarz, l'égalité est atteinte lorsque :`, type: "qcm", options: [r`$\overrightarrow{\Omega M}$ est colinéaire au vecteur normal $\vec n$`, r`$\overrightarrow{\Omega M}$ est orthogonal à $\vec n$`, r`$M=\Omega$`, r`$\Omega$ appartient à $d$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Vecteur normal et équation`, prompt: r`Le vecteur de coordonnées $(a\,;\,b)$ est-il normal à la droite $d$ d'équation $ax+by+c=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la distance`, prompt: r`Cocher les affirmations vraies pour tous réels $a,b,c$ avec $(a\,;\,b)\ne(0\,;\,0)$.`, type: "multi", options: [r`la distance de l'origine à $ax+by+c=0$ vaut $\frac{|c|}{\sqrt{a^2+b^2}}$`, r`le vecteur $(a\,;\,b)$ est normal à la droite $ax+by+c=0$`, r`la distance d'un point à une droite est toujours positive ou nulle`, r`pour tout point $\Omega$, la distance de $\Omega$ à $ax+by+c=0$ vaut $\frac{|c|}{\sqrt{a^2+b^2}}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Distance de l'origine`, prompt: r`Dans un repère orthonormé, la distance de l'origine $O(0\,;\,0)$ à la droite $d$ d'équation $5x-12y+26=0$ est :`, type: "qcm", options: [r`$26$`, r`$1$`, r`$2$`, r`$13$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Distance entre droites parallèles`, prompt: r`Dans un repère orthonormé, quelle est la distance entre les droites $d_1$ d'équation $3x+4y-5=0$ et $d_2$ d'équation $3x+4y+15=0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Distance entre parallèles`, prompt: r`Dans un repère orthonormé, la distance entre les droites parallèles $ax+by+c=0$ et $ax+by+c'=0$ est :`, type: "qcm", options: [r`$\frac{|c-c'|}{a^2+b^2}$`, r`$\frac{|c-c'|}{\sqrt{a^2+b^2}}$`, r`$\frac{|c+c'|}{\sqrt{a^2+b^2}}$`, r`$\frac{\sqrt{a^2+b^2}}{|c-c'|}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Pied de la perpendiculaire`, prompt: r`La distance $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$ de $\Omega(x_0\,;\,y_0)$ à la droite $ax+by+c=0$ est-elle atteinte au pied de la perpendiculaire abaissée de $\Omega$ sur cette droite ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Bilan sur la distance`, prompt: r`Cocher les affirmations vraies pour la droite $d$ d'équation $ax+by+c=0$ et un point $\Omega(x_0\,;\,y_0)$.`, type: "multi", options: [r`$d(\Omega,d)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$`, r`le vecteur $(b\,;\,-a)$ est normal à $d$`, r`le vecteur $(a\,;\,b)$ est normal à $d$`, r`$d(\Omega,d)$ est la plus petite valeur de $\Omega M$ pour $M\in d$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Cercle tangent à une droite`, prompt: r`Dans un repère orthonormé, le cercle de centre $A(1\,;\,2)$ et de rayon $r$ est tangent à la droite $d$ d'équation $3x+4y-5=0$. Quelle est la valeur de $r$ ?`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 3 },
    { title: r`Distance maximale à une famille de droites`, prompt: r`Pour tout réel $m$, soit $d_m$ la droite d'équation $(m+1)x+(1-m)y+m=0$. Quelle est la valeur du maximum sur $\mathbb{R}$ de la distance de $A(2\,;\,3)$ à $d_m$, élevée au carré ?`, type: "numeric", answer: { type: "numeric", value: 12.5 }, difficulty: 4 },
    { title: r`Lieu de points à distance fixée`, prompt: r`L'ensemble des points $M(x\,;\,y)$ tels que la distance de $M$ à la droite $d$ d'équation $3x+4y-5=0$ vaut $1$ est :`, type: "qcm", options: [r`un cercle de rayon $1$`, r`une droite parallèle à $d$`, r`la réunion de deux droites parallèles à $d$`, r`une bande de largeur $1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Cercle tangent et rayon`, prompt: r`Si un cercle de centre $\Omega$ et de rayon $r$ est tangent à une droite $d$, a-t-on $d(\Omega,d)=r$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Distances et droites parallèles`, prompt: r`Cocher les affirmations vraies dans un repère orthonormé.`, type: "multi", options: [r`la distance entre $x+y-2=0$ et $x+y+4=0$ vaut $3\sqrt2$`, r`la distance de l'origine à $x+y+4=0$ vaut $2\sqrt2$`, r`la distance de $(1\,;\,1)$ à $x+y+4=0$ vaut $6$`, r`si $d(M,d)=3$ avec $d:x+y+4=0$, alors $x_M+y_M+4=\pm 3\sqrt2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Hauteur d'un triangle`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$, $B(4\,;\,6)$ et $C(-2\,;\,3)$. Quelle est la valeur de la hauteur issue de $C$ dans le triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p10-s6": [
    { title: r`Produits scalaires égaux`, prompt: r`Dans un triangle $ABC$ d'orthocentre $H$, on a $\overrightarrow{HA}\cdot\overrightarrow{HB}=6$. Quelle est la valeur de $\overrightarrow{HB}\cdot\overrightarrow{HC}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Propriété de l'orthocentre`, prompt: r`Dans un triangle $ABC$ d'orthocentre $H$, on a :`, type: "qcm", options: [r`$\overrightarrow{HA}\cdot\overrightarrow{HB}=-\overrightarrow{HB}\cdot\overrightarrow{HC}$`, r`$\overrightarrow{HA}\cdot\overrightarrow{HB}=0$`, r`$\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HC}\cdot\overrightarrow{HA}$`, r`$\overrightarrow{HA}\cdot\overrightarrow{HB}+\overrightarrow{HB}\cdot\overrightarrow{HC}+\overrightarrow{HC}\cdot\overrightarrow{HA}=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Égalité de deux produits scalaires`, prompt: r`A-t-on $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$ dans tout triangle $ABC$ d'orthocentre $H$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Position sur l'axe d'Euler`, prompt: r`Soient $O$ le centre du cercle circonscrit, $H$ l'orthocentre et $G$ le centre de gravité d'un triangle $ABC$. On a $\overrightarrow{OH}=3\overrightarrow{OG}$ et $OH=9$. Quelle est la valeur de $OG$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Relation d'Euler vectorielle`, prompt: r`Si $O$ est le centre du cercle circonscrit, $H$ l'orthocentre et $G$ le centre de gravité du triangle $ABC$, alors :`, type: "qcm", options: [r`$\overrightarrow{OH}=\overrightarrow{OG}$`, r`$\overrightarrow{OH}=-3\overrightarrow{OG}$`, r`$\overrightarrow{OG}=3\overrightarrow{OH}$`, r`$\overrightarrow{OH}=3\overrightarrow{OG}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Orthocentre et repère`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,0)$, $B(4\,;\,0)$, $C(1\,;\,3)$. Soit $H$ l'orthocentre du triangle $ABC$. Quelle est la valeur de $\overrightarrow{HA}\cdot\overrightarrow{HB}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Idée de la démonstration`, prompt: r`Dans la démonstration de l'égalité $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$, on utilise le fait que :`, type: "qcm", options: [r`$(HB)\perp(AC)$`, r`$(HB)\perp(AB)$`, r`$H$ est le centre du cercle circonscrit`, r`$HA=HC$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Troisième hauteur`, prompt: r`Dans un triangle $ABC$ non aplati, si $H$ vérifie $(AH)\perp(BC)$ et $(BH)\perp(AC)$, a-t-on $(CH)\perp(AB)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Égalités autour de l'orthocentre`, prompt: r`Cocher les affirmations vraies dans un triangle $ABC$ d'orthocentre $H$.`, type: "multi", options: [r`$\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$`, r`$\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HC}\cdot\overrightarrow{HA}$`, r`$\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HC}\cdot\overrightarrow{HA}$`, r`$\overrightarrow{HA}+\overrightarrow{HB}+\overrightarrow{HC}=\vec 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Longueur $OG$`, prompt: r`Soient $O$ le centre du cercle circonscrit, $H$ l'orthocentre et $G$ le centre de gravité d'un triangle $ABC$. On a $\overrightarrow{OH}=3\overrightarrow{OG}$ et $OH=12$. Alors $OG$ vaut :`, type: "qcm", options: [r`$36$`, r`$4$`, r`$12$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Orthocentre dans un repère`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,0)$, $B(6\,;\,0)$, $C(2\,;\,4)$. Soit $H$ l'orthocentre du triangle $ABC$. Quelle est la valeur de $\overrightarrow{HA}\cdot\overrightarrow{HB}$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Rôle de la hauteur issue de $B$`, prompt: r`Dans un triangle $ABC$ d'orthocentre $H$, pour démontrer $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$, on écrit $\overrightarrow{HB}\cdot(\overrightarrow{HA}-\overrightarrow{HC})=\overrightarrow{HB}\cdot\overrightarrow{CA}$. Ce produit scalaire est nul car :`, type: "qcm", options: [r`$(HB)\parallel(CA)$`, r`$HB=CA$`, r`$(HB)\perp(CA)$`, r`$(HA)\perp(HC)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Relation d'Euler`, prompt: r`La relation d'Euler s'écrit-elle vectoriellement $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Relations vectorielles de l'orthocentre`, prompt: r`Cocher les affirmations vraies dans un triangle $ABC$ d'orthocentre $H$, de centre de gravité $G$ et de centre du cercle circonscrit $O$.`, type: "multi", options: [r`$\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$`, r`$\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}-\overrightarrow{OC}$`, r`$\overrightarrow{OH}=3\overrightarrow{OG}$`, r`$\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HC}\cdot\overrightarrow{HA}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Triangle isocèle et orthocentre`, prompt: r`Dans un triangle isocèle $ABC$ avec $AB=AC=5$ et $BC=6$, soit $H$ l'orthocentre. Quelle est la valeur de $\overrightarrow{HA}\cdot\overrightarrow{HB}$ ?`, type: "numeric", answer: { type: "numeric", value: -3.9375 }, difficulty: 3 },
    { title: r`Orthocentre par la relation d'Euler`, prompt: r`Dans un repère orthonormé, le point $O(0\,;\,0)$ est le centre du cercle circonscrit au triangle $ABC$ avec $A(5\,;\,0)$, $B(0\,;\,5)$ et $C(-3\,;\,4)$. Quelle est la valeur de $OH^2$, où $H$ est l'orthocentre ?`, type: "numeric", answer: { type: "numeric", value: 85 }, difficulty: 4 },
    { title: r`Orthocentre d'un triangle associé`, prompt: r`Dans un triangle $ABC$ d'orthocentre $H$, quel point est l'orthocentre du triangle $HBC$ ?`, type: "qcm", options: [r`$H$`, r`$A$`, r`$B$`, r`$C$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Triangle associé et orthocentre`, prompt: r`Si $H$ est l'orthocentre du triangle $ABC$, le point $A$ est-il l'orthocentre du triangle $HBC$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Bilan sur l'orthocentre et Euler`, prompt: r`Cocher les affirmations vraies dans un triangle $ABC$ d'orthocentre $H$, de centre de gravité $G$ et de centre du cercle circonscrit $O$.`, type: "multi", options: [r`$\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$`, r`$\overrightarrow{OH}=3\overrightarrow{OG}$`, r`$\overrightarrow{OH}=\overrightarrow{OG}$`, r`$\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Produit scalaire et Euler`, prompt: r`Dans un repère orthonormé, le point $O(0\,;\,0)$ est le centre du cercle circonscrit au triangle $ABC$ avec $A(5\,;\,0)$, $B(0\,;\,5)$ et $C(-4\,;\,3)$. Soit $H$ l'orthocentre. Quelle est la valeur de $\overrightarrow{HA}\cdot\overrightarrow{HB}$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p10-s7": [
    { title: r`Invariance par rotation`, prompt: r`On donne $\vec u\cdot\vec v=3$. Soit $R$ une rotation du plan. Quelle est la valeur de $(R\vec u)\cdot(R\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Propriété d'une rotation`, prompt: r`Pour une rotation $R$ et tous vecteurs $\vec u$ et $\vec v$, on a :`, type: "qcm", options: [r`$(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$`, r`$(R\vec u)\cdot(R\vec v)=-\vec u\cdot\vec v$`, r`$(R\vec u)\cdot(R\vec v)=\lVert\vec u\rVert\,\lVert\vec v\rVert$`, r`$(R\vec u)\cdot(R\vec v)=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Conservation du produit scalaire`, prompt: r`A-t-on $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$ pour toute rotation $R$ et tous vecteurs $\vec u$ et $\vec v$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Norme après rotation`, prompt: r`Dans un repère orthonormé, on donne $\vec u(3\,;\,4)$. Soit $R$ une rotation du plan. Quelle est la valeur de $\lVert R\vec u\rVert$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Rotation d'angle $\frac{\pi}{2}$`, prompt: r`Dans un repère orthonormé direct, la rotation d'angle $\frac{\pi}{2}$ transforme le vecteur $\vec u(x\,;\,y)$ en :`, type: "qcm", options: [r`$(y\,;\,x)$`, r`$(x\,;\,-y)$`, r`$(-y\,;\,x)$`, r`$(-x\,;\,-y)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit scalaire après rotation`, prompt: r`Dans un repère orthonormé direct, on donne $\vec u(2\,;\,1)$ et $\vec v(3\,;\,-1)$. Soit $R$ la rotation d'angle $\frac{\pi}{2}$. Quelle est la valeur de $(R\vec u)\cdot(R\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Transformation non isométrique`, prompt: r`Laquelle de ces transformations ne conserve pas nécessairement le produit scalaire ?`, type: "qcm", options: [r`une rotation`, r`une translation`, r`une symétrie orthogonale`, r`une homothétie de rapport $2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Invariance par translation`, prompt: r`A-t-on $(T\vec u)\cdot(T\vec v)=\vec u\cdot\vec v$ pour une translation $T$ et tous vecteurs $\vec u$ et $\vec v$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Transformations et produit scalaire`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`une rotation conserve les normes des vecteurs`, r`une rotation conserve le produit scalaire de deux vecteurs`, r`une translation conserve le produit scalaire de deux vecteurs`, r`une homothétie de rapport $2$ conserve le produit scalaire de deux vecteurs`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Expression analytique et rotation`, prompt: r`Sous l'effet d'une rotation, l'expression analytique $xx'+yy'$ d'un produit scalaire :`, type: "qcm", options: [r`change de signe`, r`reste inchangée`, r`est multipliée par $2$`, r`devient nulle`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Produit scalaire invariant`, prompt: r`Dans un repère orthonormé, on donne $\vec u(2\,;\,1)$ et $\vec v(1\,;\,4)$. Soit $R$ la rotation d'angle $\frac{\pi}{4}$. Quelle est la valeur de $(R\vec u)\cdot(R\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Conséquences de l'invariance`, prompt: r`Pour une rotation $R$ et des vecteurs $\vec u$ et $\vec v$, l'égalité $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$ permet d'affirmer que :`, type: "qcm", options: [r`$R$ conserve les normes et les angles`, r`$R$ change les angles`, r`$R$ multiplie les normes par $2$`, r`$R$ inverse le produit scalaire`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Conservation des distances`, prompt: r`Si $R$ est une rotation, a-t-on $\lVert R\vec u-R\vec v\rVert=\lVert\vec u-\vec v\rVert$ pour tous vecteurs $\vec u$ et $\vec v$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Bilan sur les rotations`, prompt: r`Cocher les affirmations vraies pour une rotation $R$ et tous vecteurs $\vec u$ et $\vec v$.`, type: "multi", options: [r`$(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$`, r`une translation multiplie le produit scalaire par $2$`, r`$\lVert R\vec u\rVert=\lVert\vec u\rVert$`, r`si $(R\vec u)\cdot(R\vec v)=0$, alors $\vec u\cdot\vec v=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Rotation et produit scalaire en un centre`, prompt: r`Dans un repère orthonormé, la rotation de centre $C(1\,;\,1)$ et d'angle $\frac{\pi}{2}$ transforme $A(2\,;\,1)$ en $A'$ et $B(3\,;\,0)$ en $B'$. Quelle est la valeur de $\overrightarrow{CA'}\cdot\overrightarrow{CB'}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Rotation linéaire et produit scalaire`, prompt: r`Dans un repère orthonormé, on donne $\vec u(1\,;\,2)$ et $\vec v(3\,;\,1)$. Soit $R$ la rotation d'angle $\frac{\pi}{2}$ et $\vec w=R\vec u+R\vec v$. Quelle est la valeur de $\vec u\cdot R^{-1}(\vec w)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Angle entre deux vecteurs transformés`, prompt: r`Soit $R$ une rotation et $\vec u$, $\vec v$ deux vecteurs non nuls. Si l'angle entre $\vec u$ et $\vec v$ vaut $\theta$, alors l'angle entre $R\vec u$ et $R\vec v$ vaut :`, type: "qcm", options: [r`$\pi-\theta$`, r`$2\theta$`, r`$\theta+\pi$`, r`$\theta$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Orthogonalité et rotation`, prompt: r`Une rotation $R$ peut-elle transformer deux vecteurs $\vec u$ et $\vec v$ orthogonaux en deux vecteurs $R\vec u$ et $R\vec v$ non orthogonaux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Bilan sur l'invariance`, prompt: r`Cocher les affirmations vraies pour une rotation $R$ et tous vecteurs $\vec u$ et $\vec v$.`, type: "multi", options: [r`$(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$`, r`$\lVert R\vec u\rVert=\lVert\vec u\rVert$`, r`une rotation multiplie les angles par $2$`, r`si $(R\vec u)\cdot(R\vec v)=0$, alors $\vec u\cdot\vec v=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Différence de carrés après rotation`, prompt: r`Soit $R$ une rotation. On donne $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=3$ et $\lVert\vec u+\vec v\rVert=4$. Quelle est la valeur de $\lVert R\vec u+R\vec v\rVert^2-\lVert R\vec u-R\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p11-s0": [
    { title: r`Définition du produit scalaire`, prompt: r`Pour deux vecteurs non nuls $\vec u$ et $\vec v$, que vaut le produit scalaire $\vec u\cdot\vec v$ ?`, type: "qcm", options: [r`$\lVert\vec u\rVert+\lVert\vec v\rVert\cos(\vec u,\vec v)$`, r`$\lVert\vec u\rVert\lVert\vec v\rVert\cos(\vec u,\vec v)$`, r`$\frac{\lVert\vec u\rVert\lVert\vec v\rVert}{\cos(\vec u,\vec v)}$`, r`$\lVert\vec u\rVert\lVert\vec v\rVert\sin(\vec u,\vec v)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit scalaire en coordonnées`, prompt: r`Dans un repère orthonormé, $\vec u(3;4)$ et $\vec v(2;-1)$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Norme d'un vecteur`, prompt: r`Dans un repère orthonormé, $\vec u(3;4)$. Que vaut $\lVert\vec u\rVert$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 1 },
    { title: r`Propriétés du produit scalaire`, prompt: r`Quelles affirmations sont vraies pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\vec v\cdot\vec u$`, r`$\vec u\cdot\vec u=0$`, r`Si $\vec u$ et $\vec v$ sont non nuls, $\vec u\cdot\vec v=0 \iff \vec u\perp\vec v$`, r`$(2\vec u)\cdot\vec v=2(\vec u\cdot\vec v)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Signe du produit scalaire`, prompt: r`Si l'angle $(\vec u,\vec v)$ est obtus, alors le produit scalaire $\vec u\cdot\vec v$ est :`, type: "qcm", options: [r`strictement positif`, r`nul`, r`impossible à déterminer`, r`strictement négatif`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Produit scalaire négatif`, prompt: r`Dans un repère orthonormé, $\vec u(1;-2)$ et $\vec v(-3;4)$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: -11 }, difficulty: 2 },
    { title: r`Carré scalaire d'un vecteur`, prompt: r`Dans un repère orthonormé, $\vec u(2;-3)$. Que vaut $\vec u\cdot\vec u$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Produit scalaire nul et orthogonalité`, prompt: r`Soient $\vec u$ et $\vec v$ deux vecteurs non nuls tels que $\vec u\cdot\vec v=0$. Les droites qui portent ces vecteurs sont-elles parallèles ou perpendiculaires ? Répondre par parallèles ou perpendiculaires.`, type: "short", answer: { type: "short", accepted: ["perpendiculaires"] }, difficulty: 2 },
    { title: r`Linéarité et positivité`, prompt: r`Quelles affirmations sont vraies pour tous vecteurs $\vec u$, $\vec v$ et $\vec w$ ?`, type: "multi", options: [r`$(\vec u+\vec v)\cdot\vec w=\vec u\cdot\vec w+\vec v\cdot\vec w$`, r`$\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w$`, r`$\vec u\cdot\vec u\ge 0$, avec égalité si et seulement si $\vec u=\vec 0$`, r`$\vec u\cdot\vec v=-\vec v\cdot\vec u$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit scalaire et projection`, prompt: r`Soient $\vec u=\overrightarrow{AB}$ et $\vec v=\overrightarrow{AC}$, et soit $H$ le projeté orthogonal de $C$ sur la droite $(AB)$. Alors $\vec u\cdot\vec v$ est égal à :`, type: "qcm", options: [r`$\overline{AB}\times\overline{AH}$`, r`$\overline{AB}\times\overline{AC}$`, r`$\overline{AH}\times\overline{BC}$`, r`$\overline{AC}\times\overline{BH}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Bilinéarité et calcul`, prompt: r`Dans un repère orthonormé, $\vec u(2;1)$ et $\vec v(-1;3)$. En développant par bilinéarité, calculer $(2\vec u+\vec v)\cdot\vec u$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Repérer une erreur sur le carré scalaire`, prompt: r`Un élève affirme que $\vec u\cdot\vec u=\lVert\vec u\rVert$ pour tout vecteur $\vec u$. Quelle proposition rectifie correctement cette erreur ?`, type: "qcm", options: [r`C'est exact : $\vec u\cdot\vec u=\lVert\vec u\rVert$ pour tout vecteur $\vec u$.`, r`C'est faux : $\vec u\cdot\vec u=\lVert\vec u\rVert^2$ seulement lorsque $\vec u$ est un vecteur unitaire.`, r`C'est faux : $\vec u\cdot\vec u=\lVert\vec u\rVert^2$ pour tout vecteur $\vec u$.`, r`C'est faux : $\vec u\cdot\vec u=0$ pour tout vecteur $\vec u$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Produit scalaire de deux vecteurs d'un triangle`, prompt: r`Dans un repère orthonormé, $A(1;2)$, $B(3;5)$ et $C(-2;5)$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Signe pour un angle donné`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ forment un angle $(\vec u,\vec v)$ de mesure $\frac{2\pi}{3}$. Le produit scalaire $\vec u\cdot\vec v$ est-il positif, négatif ou nul ? Répondre par positif, négatif ou nul.`, type: "short", answer: { type: "short", accepted: ["négatif"] }, difficulty: 3 },
    { title: r`Vrai ou faux sur le produit scalaire`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\vec u=\vec 0$ ou $\vec v=\vec 0$, alors $\vec u\cdot\vec v=0$.`, r`Pour tous vecteurs $\vec u$ et $\vec v$, on a $\vec u\cdot\vec v\ge 0$.`, r`Si l'angle $(\vec u,\vec v)$ est aigu, alors $\vec u\cdot\vec v>0$.`, r`Si $\vec u\cdot\vec v=0$, alors nécessairement $\vec u=\vec 0$ ou $\vec v=\vec 0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Développement d'un produit scalaire`, prompt: r`Dans un repère orthonormé, $\vec u(1;2)$ et $\vec v(-3;1)$. Que vaut $(3\vec u-2\vec v)\cdot(\vec u+\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 4 },
    { title: r`Paramètre pour un produit scalaire nul`, prompt: r`Dans un repère orthonormé, $\vec u(x;3)$ et $\vec v(2;-1)$. Pour quelle valeur de $x$ a-t-on $\vec u\cdot\vec v=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Nommer une propriété`, prompt: r`L'égalité $\vec u\cdot\vec v=\vec v\cdot\vec u$ traduit quelle propriété du produit scalaire ? Répondre par symétrie, bilinéarité ou positivité.`, type: "short", answer: { type: "short", accepted: ["symétrie"] }, difficulty: 4 },
    { title: r`Coordonnées et norme dans un repère orthonormé`, prompt: r`Dans un repère orthonormé, $\vec u(x;y)$ et $\vec v(x';y')$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\vec u\cdot\vec v=xx'+yy'$`, r`$\lVert\vec u\rVert=\sqrt{x^2+y^2}$`, r`Dans un repère quelconque, $\vec u\cdot\vec v=xx'+yy'$.`, r`$\lVert\vec u\rVert^2=\vec u\cdot\vec u$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Combinaison linéaire de produits scalaires`, prompt: r`On sait que $\vec u\cdot\vec v=12$ et $\vec u\cdot\vec w=-5$. Que vaut $\vec u\cdot(2\vec v-3\vec w)$ ?`, type: "numeric", answer: { type: "numeric", value: 39 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p11-s1": [
    { title: r`Développement de $\lVert\vec u+\vec v\rVert^2$`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, $\lVert\vec u+\vec v\rVert^2$ est égal à :`, type: "qcm", options: [r`$\lVert\vec u\rVert^2+\lVert\vec v\rVert^2$`, r`$\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$`, r`$\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$`, r`$\lVert\vec u\rVert^2+\lVert\vec v\rVert^2+2\lVert\vec u\rVert\lVert\vec v\rVert$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calcul de $\lVert\vec u+\vec v\rVert^2$`, prompt: r`On sait que $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=2$ et $\vec u\cdot\vec v=4$. Que vaut $\lVert\vec u+\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 1 },
    { title: r`Vecteurs orthogonaux de même norme`, prompt: r`On sait que $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=2$ et $\vec u\cdot\vec v=0$. Que vaut $\lVert\vec u+\vec v\rVert^2$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["8"] }, difficulty: 1 },
    { title: r`Reconnaître les identités de normes`, prompt: r`Quelles égalités sont vraies pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$`, r`$\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$`, r`$\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$`, r`$\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-\lVert\vec v\rVert^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Développement de $\lVert\vec u-\vec v\rVert^2$`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, $\lVert\vec u-\vec v\rVert^2$ est égal à :`, type: "qcm", options: [r`$\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$`, r`$\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$`, r`$\lVert\vec u\rVert^2-\lVert\vec v\rVert^2$`, r`$\lVert\vec u\rVert^2+\lVert\vec v\rVert^2-2\lVert\vec u\rVert\lVert\vec v\rVert$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de $\lVert\vec u-\vec v\rVert^2$`, prompt: r`On sait que $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=5$ et $\vec u\cdot\vec v=3$. Que vaut $\lVert\vec u-\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 2 },
    { title: r`Retrouver un produit scalaire`, prompt: r`On sait que $\lVert\vec u+\vec v\rVert^2=17$, $\lVert\vec u\rVert^2=4$ et $\lVert\vec v\rVert^2=9$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Somme des carrés des normes`, prompt: r`On sait que $\lVert\vec u+\vec v\rVert=5$ et $\lVert\vec u-\vec v\rVert=3$. Que vaut $\lVert\vec u\rVert^2+\lVert\vec v\rVert^2$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["17"] }, difficulty: 2 },
    { title: r`Formules de polarisation`, prompt: r`Quelles égalités sont vraies pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\frac{1}{2}\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u\rVert^2-\lVert\vec v\rVert^2\right)$`, r`$\vec u\cdot\vec v=\frac{1}{4}\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$`, r`$\vec u\cdot\vec v=\frac{1}{2}\left(\lVert\vec u+\vec v\rVert^2+\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$`, r`$\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\,\vec u\cdot\vec v$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Identité du parallélogramme`, prompt: r`Pour tous vecteurs $\vec u$ et $\vec v$, la somme $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2$ est égale à :`, type: "qcm", options: [r`$2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)+2\,\vec u\cdot\vec v$`, r`$\lVert\vec u\rVert^2+\lVert\vec v\rVert^2$`, r`$4\,\vec u\cdot\vec v$`, r`$2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Produit scalaire nul par les normes`, prompt: r`On sait que $\lVert\vec u\rVert=4$, $\lVert\vec v\rVert=3$ et $\lVert\vec u+\vec v\rVert=5$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Repérer une erreur de développement`, prompt: r`Un élève écrit $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+\lVert\vec v\rVert^2$. Quelle proposition rectifie correctement cette erreur ?`, type: "qcm", options: [r`C'est exact : les carrés se développent terme à terme sans produit croisé.`, r`C'est faux : $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$.`, r`C'est faux : $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+\lVert\vec v\rVert^2-2\,\vec u\cdot\vec v$.`, r`C'est faux : $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+\lVert\vec v\rVert^2+2\lVert\vec u\rVert\lVert\vec v\rVert$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Norme de la différence avec produit scalaire négatif`, prompt: r`On sait que $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=5$ et $\vec u\cdot\vec v=-6$. Que vaut $\lVert\vec u-\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 46 }, difficulty: 3 },
    { title: r`Nommer une inégalité`, prompt: r`L'inégalité $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\lVert\vec v\rVert$ porte le nom de quelle inégalité ? Répondre par Cauchy-Schwarz ou Pythagore.`, type: "short", answer: { type: "short", accepted: ["Cauchy-Schwarz"] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les identités`, prompt: r`Quelles égalités sont vraies pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$`, r`$\vec u\cdot\vec v=\frac{1}{2}\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u\rVert^2-\lVert\vec v\rVert^2\right)$`, r`$\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=2\,\vec u\cdot\vec v$`, r`$\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+\lVert\vec v\rVert^2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Produit scalaire à partir de $\lVert\vec u+\vec v\rVert$`, prompt: r`On sait que $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=3$ et $\lVert\vec u+\vec v\rVert=4$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Produit scalaire et différence des carrés`, prompt: r`On sait que $\lVert\vec u+\vec v\rVert=7$ et $\lVert\vec u-\vec v\rVert=3$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Plus grande valeur de $\lVert\vec u+\vec v\rVert$`, prompt: r`On sait que $\lVert\vec u\rVert=5$ et $\lVert\vec v\rVert=7$. Quelle est la plus grande valeur possible de $\lVert\vec u+\vec v\rVert$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["12"] }, difficulty: 4 },
    { title: r`Inégalités triangulaire et de Cauchy-Schwarz`, prompt: r`Quelles affirmations sont vraies pour tous vecteurs $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$`, r`$|\vec u\cdot\vec v|\le\lVert\vec u\rVert\lVert\vec v\rVert$`, r`Si $|\vec u\cdot\vec v|=\lVert\vec u\rVert\lVert\vec v\rVert$, alors $\vec u$ et $\vec v$ sont colinéaires.`, r`$\lVert\vec u+\vec v\rVert\ge\lVert\vec u\rVert+\lVert\vec v\rVert$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Carré d'une combinaison linéaire`, prompt: r`On sait que $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=2$ et $\vec u\cdot\vec v=3$. Que vaut $\lVert2\vec u-\vec v\rVert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p11-s2": [
    { title: r`Formule du cosinus de l'angle`, prompt: r`Pour deux vecteurs non nuls $\vec u$ et $\vec v$, $\cos(\vec u,\vec v)$ est égal à :`, type: "qcm", options: [r`$\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert+\lVert\vec v\rVert}$`, r`$\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}$`, r`$\frac{\lVert\vec u\rVert\lVert\vec v\rVert}{\vec u\cdot\vec v}$`, r`$\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert^2\lVert\vec v\rVert^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Cosinus d'un angle en coordonnées`, prompt: r`Dans un repère orthonormé, $\vec u(3;4)$ et $\vec v(4;3)$. Que vaut $\cos(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 1 },
    { title: r`Angle de vecteurs orthogonaux`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ vérifient $\vec u\cdot\vec v=0$. Quelle est la mesure en radians de l'angle $(\vec u,\vec v)$ ? Répondre sous la forme pi/2.`, type: "short", answer: { type: "short", accepted: ["pi/2"] }, difficulty: 1 },
    { title: r`Caractériser l'orthogonalité`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans un repère orthonormé, $\vec u(x;y)\perp\vec v(x';y') \iff xx'+yy'=0$.`, r`Pour deux vecteurs non nuls, $\vec u\perp\vec v \iff \vec u\cdot\vec v=0$.`, r`Si $\vec u\cdot\vec v=0$, alors $\vec u=\vec 0$.`, r`Dans un triangle $ABC$ rectangle en $A$, on a $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Triangle rectangle en $A$`, prompt: r`Dans le triangle $ABC$ rectangle en $A$, que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}$ ?`, type: "qcm", options: [r`$\lVert\overrightarrow{AB}\rVert\lVert\overrightarrow{AC}\rVert$`, r`$AB\times AC$`, r`$0$`, r`$BC^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cosinus négatif`, prompt: r`Dans un repère orthonormé, $\vec u(3;4)$ et $\vec v(3;-4)$. Que vaut $\cos(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.28 }, difficulty: 2 },
    { title: r`Cosinus à partir des normes`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ vérifient $\vec u\cdot\vec v=6$, $\lVert\vec u\rVert=3$ et $\lVert\vec v\rVert=4$. Que vaut $\cos(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Angle droit en degrés`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ vérifient $\vec u\cdot\vec v=0$. Quelle est la mesure de l'angle $(\vec u,\vec v)$ en degrés ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["90"] }, difficulty: 2 },
    { title: r`Propriétés de l'angle de deux vecteurs`, prompt: r`Quelles affirmations sont vraies pour deux vecteurs non nuls $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`L'angle $(\vec u,\vec v)$ est compris dans $[0\,;\pi]$.`, r`$\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}$.`, r`Si $\cos(\vec u,\vec v)=1$, alors l'angle est nul.`, r`Si $\cos(\vec u,\vec v)<0$, alors l'angle est aigu.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Vecteur orthogonal à un vecteur donné`, prompt: r`Dans un repère orthonormé, $\vec u(2;5)$. Parmi les vecteurs suivants, lequel est orthogonal à $\vec u$ ?`, type: "qcm", options: [r`$(-5;2)$`, r`$(5;2)$`, r`$(2;-5)$`, r`$(-2;-5)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Cosinus négatif par les normes`, prompt: r`Deux vecteurs non nuls $\vec u$ et $\vec v$ vérifient $\vec u\cdot\vec v=-3$, $\lVert\vec u\rVert=2$ et $\lVert\vec v\rVert=3$. Que vaut $\cos(\vec u,\vec v)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Repérer une erreur dans la formule du cosinus`, prompt: r`Un élève écrit $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert+\lVert\vec v\rVert}$ pour deux vecteurs non nuls. Quelle proposition rectifie correctement cette erreur ?`, type: "qcm", options: [r`C'est faux : $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u+\vec v\rVert}$.`, r`C'est exact, car les normes s'additionnent au dénominateur.`, r`C'est faux : $\cos(\vec u,\vec v)=\frac{\lVert\vec u\rVert\lVert\vec v\rVert}{\vec u\cdot\vec v}$.`, r`C'est faux : $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Cosinus d'un angle d'un triangle`, prompt: r`Dans un repère orthonormé, $A(1;2)$, $B(4;3)$ et $C(2;5)$. Que vaut $\cos\widehat{BAC}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Tester l'orthogonalité en coordonnées`, prompt: r`Dans un repère orthonormé, $\vec u(4;-1)$ et $\vec v(2;8)$. Les vecteurs $\vec u$ et $\vec v$ sont-ils orthogonaux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Vrai ou faux sur l'orthogonalité`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans un repère orthonormé, $\vec u(1;2)$ et $\vec v(-2;1)$ sont orthogonaux.`, r`Si $\vec u\cdot\vec v>0$, alors l'angle $(\vec u,\vec v)$ est obtus.`, r`Si $\vec u\cdot\vec v=0$ avec $\vec u\neq\vec 0$ et $\vec v\neq\vec 0$, alors l'angle $(\vec u,\vec v)$ mesure $\frac{\pi}{2}$.`, r`$\cos(\vec u,\vec v)$ peut valoir $2$ pour certains vecteurs non nuls.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Produit scalaire nul dans un triangle rectangle`, prompt: r`Dans un triangle $ABC$ rectangle en $A$, on donne $AB=3$ et $AC=4$. Que vaut $\overrightarrow{AB}\cdot\overrightarrow{AC}+BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 4 },
    { title: r`Paramètre pour l'orthogonalité`, prompt: r`Dans un repère orthonormé, $\vec u(1;2)$ et $\vec v(x;3)$. Pour quelle valeur de $x$ les vecteurs $\vec u$ et $\vec v$ sont-ils orthogonaux ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 4 },
    { title: r`Cosinus d'un angle droit`, prompt: r`Dans un repère orthonormé, $\vec u(2;0)$ et $\vec v(0;-5)$. Que vaut $\cos(\vec u,\vec v)$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 4 },
    { title: r`Angle, cosinus et signe`, prompt: r`Quelles affirmations sont vraies pour deux vecteurs non nuls $\vec u$ et $\vec v$ ?`, type: "multi", options: [r`$\vec u\cdot\vec v=\lVert\vec u\rVert\lVert\vec v\rVert\cos(\vec u,\vec v)$.`, r`L'angle $(\vec u,\vec v)$ est compris dans $[-\pi\,;\pi]$.`, r`$\cos(\vec u,\vec v)=\frac{1}{2}$ correspond à un angle de $\frac{\pi}{3}$.`, r`Si $\cos(\vec u,\vec v)=-1$, les vecteurs sont de sens opposés.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Produit scalaire à partir de la norme et de l'angle`, prompt: r`Dans un repère orthonormé, $\vec u$ et $\vec v$ sont tels que $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=4$ et $(\vec u,\vec v)=\frac{\pi}{3}$. Que vaut $\vec u\cdot\vec v$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p11-s3": [
    { title: r`Formule d'Al-Kashi`, prompt: r`Dans un triangle $ABC$, $BC^2$ est égal à :`, type: "qcm", options: [r`$AB^2+AC^2+2\,AB\cdot AC\cos\widehat A$`, r`$AB^2+AC^2-AB\cdot AC\cos\widehat A$`, r`$AB^2+AC^2-2\,AB\cdot AC\sin\widehat A$`, r`$AB^2+AC^2-2\,AB\cdot AC\cos\widehat A$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Calculer $BC^2$ avec Al-Kashi`, prompt: r`Dans un triangle $ABC$, $AB=3$, $AC=5$ et $\widehat A=\frac{\pi}{3}$. Que vaut $BC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 1 },
    { title: r`Aire d'un triangle`, prompt: r`Dans un triangle $ABC$, $AB=4$, $AC=3$ et $\widehat A=\frac{\pi}{6}$. Que vaut l'aire $S$ du triangle ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 1 },
    { title: r`Formules du triangle`, prompt: r`Quelles formules sont vraies dans tout triangle $ABC$ ?`, type: "multi", options: [r`$BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A$`, r`$\cos\widehat A=\frac{AB^2+AC^2-BC^2}{2\,AB\cdot AC}$`, r`$S=\frac{1}{2}AB\cdot AC\sin\widehat A$`, r`$S=\frac{1}{2}AB\cdot AC\cos\widehat A$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Loi des sinus`, prompt: r`Dans un triangle $ABC$, le quotient $\frac{a}{\sin\widehat A}$ est égal à :`, type: "qcm", options: [r`$\frac{b}{\cos\widehat B}$`, r`$\frac{b}{\sin\widehat B}$`, r`$\frac{\sin\widehat B}{b}$`, r`$2R\sin\widehat A$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer un cosinus d'angle`, prompt: r`Dans un triangle $ABC$, $AB=5$, $AC=4$ et $BC=3$. Que vaut $\cos\widehat A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 2 },
    { title: r`Longueur de la médiane`, prompt: r`Dans un triangle $ABC$, $AB=4$, $AC=6$ et $BC=8$. Soit $I$ le milieu de $[BC]$. Que vaut $AI^2$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Angle d'un triangle équilatéral`, prompt: r`Dans un triangle $ABC$ tel que $AB=AC=BC=2$, quelle est la mesure en radians de $\widehat A$ ? Répondre sous la forme pi/3.`, type: "short", answer: { type: "short", accepted: ["pi/3"] }, difficulty: 2 },
    { title: r`Loi des sinus et rayon du cercle circonscrit`, prompt: r`Quelles affirmations sont vraies dans tout triangle $ABC$ ?`, type: "multi", options: [r`$\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=2R$.`, r`Dans un triangle équilatéral de côté $a$, le rayon du cercle circonscrit vaut $R=\frac{a\sqrt{3}}{3}$.`, r`$\cos\widehat A=\frac{AB^2+AC^2+BC^2}{2\,AB\cdot AC}$.`, r`Si $I$ est le milieu de $[BC]$, alors $AB^2+AC^2=2AI^2+BC^2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Formule de l'aire`, prompt: r`Dans un triangle $ABC$, l'aire $S$ est égale à :`, type: "qcm", options: [r`$\frac12 AB\cdot AC\sin\widehat A$`, r`$\frac12 AB\cdot AC\cos\widehat A$`, r`$\frac12 AB\cdot BC\sin\widehat A$`, r`$AB\cdot AC\sin\widehat A$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Rayon du cercle circonscrit`, prompt: r`Dans un triangle $ABC$, $BC=5$ et $\widehat A=\frac{\pi}{6}$. Que vaut le rayon $R$ du cercle circonscrit au triangle ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Repérer une erreur dans la formule d'Al-Kashi`, prompt: r`Un élève écrit $BC^2=AB^2+AC^2-2\,AB\cdot AC\sin\widehat A$. Quelle proposition rectifie correctement cette erreur ?`, type: "qcm", options: [r`C'est exact, car la formule d'Al-Kashi utilise le sinus de l'angle.`, r`C'est faux : $BC^2=AB^2+AC^2+2\,AB\cdot AC\cos\widehat A$.`, r`C'est faux : $BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A$.`, r`C'est faux : $BC^2=AB^2+AC^2-AB\cdot AC\cos\widehat A$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Aire avec un angle de $\frac{\pi}{6}$`, prompt: r`Dans un triangle $ABC$, $AB=6$, $AC=5$ et $\widehat A=\frac{\pi}{6}$. Que vaut l'aire $S$ du triangle ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 3 },
    { title: r`Aire d'un triangle rectangle`, prompt: r`Dans un triangle $ABC$, $AB=3$, $AC=4$ et $\widehat A=\frac{\pi}{2}$. Que vaut l'aire $S$ du triangle ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["6"] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les formules du triangle`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $BC^2=AB^2+AC^2$, alors le triangle $ABC$ est rectangle en $A$.`, r`La formule $\cos\widehat A=\frac{AB^2+AC^2-BC^2}{2\,AB\cdot AC}$ permet de calculer $\cos\widehat A$ connaissant les trois longueurs.`, r`Dans un triangle, l'angle $\widehat A$ peut être obtus.`, r`La loi des sinus s'applique uniquement aux triangles rectangles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme des carrés via la médiane`, prompt: r`Dans un triangle $ABC$, $AI=5$ où $I$ est le milieu de $[BC]$, et $BC=6$. Que vaut $AB^2+AC^2$ ?`, type: "numeric", answer: { type: "numeric", value: 68 }, difficulty: 4 },
    { title: r`Cosinus d'un angle par les trois côtés`, prompt: r`Dans un triangle $ABC$, $AB=5$, $AC=4$ et $BC=6$. Que vaut $\cos\widehat A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Sinus d'un angle par la loi des sinus`, prompt: r`Dans un triangle $ABC$, on donne $a=BC=6$ et le rayon du cercle circonscrit $R=3$. Que vaut $\sin\widehat A$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 4 },
    { title: r`Aire, sinus et loi des sinus`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'aire d'un triangle $ABC$ est $S=\frac12 bc\sin\widehat A$ où $b=AC$ et $c=AB$.`, r`Si $S=\frac12 AB\cdot AC\sin\widehat A=12$ avec $AB=6$ et $AC=8$, alors $\sin\widehat A=\frac12$.`, r`La loi des sinus donne $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$, donc $\frac{a}{b}=\frac{\sin\widehat A}{\sin\widehat B}$.`, r`Dans tout triangle, $BC^2=AB^2+AC^2$ quel que soit l'angle $\widehat A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Côté par la loi des sinus`, prompt: r`Dans un triangle $ABC$, $BC=8$, $\widehat A=\frac{\pi}{2}$ et $\widehat B=\frac{\pi}{6}$. Que vaut $AC$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p11-s4": [
    { title: r`Réduction de $\overrightarrow{MA}\cdot\overrightarrow{MB}$`, prompt: r`Soit $I$ le milieu de $[AB]$. Pour tout point $M$, $\overrightarrow{MA}\cdot\overrightarrow{MB}$ est égal à :`, type: "qcm", options: [r`$MI^2-\frac{AB^2}{4}$`, r`$MI^2+\frac{AB^2}{4}$`, r`$MI^2-AB^2$`, r`$\frac{AB^2}{4}-MI^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer un produit scalaire avec le milieu`, prompt: r`Soit $I$ le milieu de $[AB]$ avec $AB=6$. Pour un point $M$ tel que $MI=2$, que vaut $\overrightarrow{MA}\cdot\overrightarrow{MB}$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Rayon du cercle de diamètre $[AB]$`, prompt: r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$. Si $AB=10$, que vaut le rayon de ce cercle ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 1 },
    { title: r`Caractériser $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\overrightarrow{MA}\cdot\overrightarrow{MB}=0 \iff M$ appartient au cercle de diamètre $[AB]$.`, r`Les points $M=A$ et $M=B$ vérifient $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$.`, r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est vide.`, r`Tout point de la médiatrice de $[AB]$ vérifie $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Cas $k=-\frac{AB^2}{4}$`, prompt: r`Soit $I$ le milieu de $[AB]$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-\frac{AB^2}{4}$ est :`, type: "qcm", options: [r`l'ensemble vide`, r`le cercle de diamètre $[AB]$, de centre $I$ et de rayon $\frac{AB}{2}$`, r`le point $I$, milieu de $[AB]$`, r`la médiatrice de $[AB]$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Rayon d'un cercle de points`, prompt: r`Soit $I$ le milieu de $[AB]$ avec $AB=8$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=20$ est un cercle de centre $I$. Que vaut son rayon ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Nombre de points pour $k=-\frac{AB^2}{4}$`, prompt: r`Soit $I$ le milieu de $[AB]$ avec $AB=4$. Combien de points $M$ vérifient $\overrightarrow{MA}\cdot\overrightarrow{MB}=-4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Ensemble vide`, prompt: r`Soit $I$ le milieu de $[AB]$ avec $AB=8$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-20$ est-il vide ou un cercle ? Répondre par vide ou cercle.`, type: "short", answer: { type: "short", accepted: ["vide"] }, difficulty: 2 },
    { title: r`Nature des ensembles pour $AB=6$`, prompt: r`Soit $I$ le milieu de $[AB]$ avec $AB=6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=5$ est un cercle de rayon $\sqrt{14}$.`, r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-9$ est le point $I$.`, r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-12$ est vide.`, r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est vide.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Ensemble pour $k=0$`, prompt: r`Soient $A$ et $B$ deux points distincts. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est :`, type: "qcm", options: [r`la droite $(AB)$`, r`la médiatrice de $[AB]$`, r`l'ensemble vide`, r`le cercle de diamètre $[AB]$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Distance $MI$ connaissant le produit scalaire`, prompt: r`Soit $I$ le milieu de $[AB]$ avec $AB=10$. Le point $M$ vérifie $\overrightarrow{MA}\cdot\overrightarrow{MB}=-16$. Que vaut $MI$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Repérer une erreur de signe`, prompt: r`Un élève écrit $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2+\frac{AB^2}{4}$ où $I$ est le milieu de $[AB]$. Quelle proposition rectifie correctement cette erreur ?`, type: "qcm", options: [r`C'est exact : les deux termes s'additionnent.`, r`C'est faux : $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}$.`, r`C'est faux : $\overrightarrow{MA}\cdot\overrightarrow{MB}=\frac{AB^2}{4}-MI^2$.`, r`C'est faux : $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-AB^2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Rayon avec $AB=4$`, prompt: r`Soit $I$ le milieu de $[AB]$ avec $AB=4$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=12$ est un cercle de centre $I$. Que vaut son rayon ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Produit scalaire pour $AB=4$`, prompt: r`Soit $I$ le milieu de $[AB]$ avec $AB=4$. Pour un point $M$ tel que $MI=1$, que vaut $\overrightarrow{MA}\cdot\overrightarrow{MB}$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["-3"] }, difficulty: 3 },
    { title: r`Bilan sur les ensembles de points`, prompt: r`Avec $I$ milieu de $[AB]$, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-\frac{AB^2}{4}$ est réduit au point $I$.`, r`Si $k<0$, l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ est toujours vide.`, r`$\overrightarrow{MA}\cdot\overrightarrow{MB}=0 \iff M$ appartient au cercle de diamètre $[AB]$.`, r`Si $k>-\frac{AB^2}{4}$, l'ensemble est un cercle de centre $I$ et de rayon $\sqrt{k+\frac{AB^2}{4}}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Produit scalaire en coordonnées`, prompt: r`Dans un repère orthonormé, $A(1;0)$, $B(5;0)$ et $M(3;4)$. Que vaut $\overrightarrow{MA}\cdot\overrightarrow{MB}$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Rayon d'un cercle défini par des coordonnées`, prompt: r`Dans un repère orthonormé, $A(-1;2)$ et $B(3;2)$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=21$ est un cercle. Que vaut son rayon ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Tester l'appartenance à un cercle`, prompt: r`Dans un repère orthonormé, $A(0;0)$ et $B(4;0)$. Le point $M(2;2)$ appartient-il au cercle de diamètre $[AB]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Trois natures d'ensembles avec $AB=4$`, prompt: r`Soit $I$ le milieu de $[AB]$ avec $AB=4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-4$ est le point $I$.`, r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-5$ est vide.`, r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=5$ est un cercle de rayon $3$.`, r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=4$ est un cercle de rayon $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rayon d'un cercle dans un repère`, prompt: r`Dans un repère orthonormé, $A(0;0)$ et $B(12;0)$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=28$ est un cercle. Que vaut son rayon ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
  ],
  "1re-produit-scalaire-p11-s5": [
    { title: r`Équation d'une droite par vecteur normal`, prompt: r`Dans un repère orthonormé, la droite passant par $A(1;2)$ et de vecteur normal $\vec n(3;-1)$ a pour équation :`, type: "qcm", options: [r`$3(x-1)-(y-2)=0$`, r`$(x-1)+3(y-2)=0$`, r`$(x-1)-3(y-2)=0$`, r`$3(x-1)+(y-2)=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Distance d'un point à une droite`, prompt: r`Dans un repère orthonormé, que vaut la distance du point $A(1;2)$ à la droite d'équation $3x+4y-5=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 1 },
    { title: r`Rayon d'un cercle donné par son équation`, prompt: r`Dans un repère orthonormé, le cercle d'équation $x^2+y^2-2x+4y-4=0$ a pour rayon $r$. Que vaut $r$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 1 },
    { title: r`Équations de droite et de cercle`, prompt: r`Dans un repère orthonormé, quelles affirmations sont vraies ?`, type: "multi", options: [r`La droite d'équation $ax+by+c=0$ admet pour vecteur normal $\vec n(a;b)$.`, r`La droite d'équation $ax+by+c=0$ admet pour vecteur directeur $(-b;a)$.`, r`Le cercle de centre $\Omega(a;b)$ et de rayon $r$ a pour équation $(x-a)^2+(y-b)^2=r^2$.`, r`La droite d'équation $ax+by+c=0$ admet pour vecteur directeur $(a;b)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Équation d'un cercle`, prompt: r`Dans un repère orthonormé, le cercle de centre $\Omega(2;-3)$ et de rayon $5$ a pour équation :`, type: "qcm", options: [r`$(x+2)^2+(y-3)^2=25$`, r`$(x-2)^2+(y+3)^2=25$`, r`$(x-2)^2+(y-3)^2=5$`, r`$(x-2)^2+(y+3)^2=5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Point d'une droite sur l'axe des abscisses`, prompt: r`Dans un repère orthonormé, la droite d'équation $2x-3y+6=0$ coupe l'axe des abscisses au point $A(x_A;0)$. Que vaut $x_A$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Rayon d'un cercle dans un repère`, prompt: r`Dans un repère orthonormé, le cercle d'équation $x^2+y^2-4x+6y-12=0$ a pour rayon $r$. Que vaut $r$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Distance d'un point à une droite`, prompt: r`Dans un repère orthonormé, la distance du point $A(1;2)$ à la droite d'équation $3x+4y-2=0$ vaut un nombre décimal. Que vaut cette distance ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["1.8"] }, difficulty: 2 },
    { title: r`Reconnaître un cercle ou une droite`, prompt: r`Dans un repère orthonormé, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble des points $M(x;y)$ tels que $x^2+y^2-2x+4y+1=0$ est un cercle.`, r`La droite d'équation $x=3$ admet pour vecteur normal $\vec n(1;0)$.`, r`Le point $A(1;-1)$ appartient au cercle de centre $\Omega(0;1)$ et de rayon $2$.`, r`L'équation $x^2+y^2+1=0$ est l'équation d'un cercle de rayon $1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Vecteur directeur d'une droite`, prompt: r`Dans un repère orthonormé, la droite d'équation $2x-5y+3=0$ admet pour vecteur directeur :`, type: "qcm", options: [r`$(2;-5)$`, r`$(-2;5)$`, r`$(5;-2)$`, r`$(5;2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Distance d'un point à une droite`, prompt: r`Dans un repère orthonormé, que vaut la distance du point $A(2;3)$ à la droite d'équation $3x+4y-3=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Repérer une erreur sur un cercle`, prompt: r`Un élève affirme que le cercle d'équation $x^2+y^2-6x+2y+6=0$ a pour centre $\Omega(3;-1)$ et pour rayon $r=\sqrt{6}$. Quelle proposition rectifie correctement cette erreur ?`, type: "qcm", options: [r`C'est faux : le centre est $\Omega(-3;1)$ et le rayon vaut $r=2$.`, r`C'est exact : le centre est $\Omega(3;-1)$ et le rayon vaut $r=\sqrt{6}$.`, r`C'est faux : le centre est $\Omega(3;-1)$ et le rayon vaut $r=2$, car $r^2=10-6=4$.`, r`C'est faux : le centre est $\Omega(3;-1)$ et le rayon vaut $r=\sqrt{10}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Rayon d'un cercle développé`, prompt: r`Dans un repère orthonormé, le cercle d'équation $x^2+y^2+6x-4y-3=0$ a pour rayon $r$. Que vaut $r$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Ordonnée d'un point d'une droite`, prompt: r`Dans un repère orthonormé, la droite d'équation $2x+y-6=0$ passe par le point $A(1;y_A)$. Que vaut $y_A$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 3 },
    { title: r`Bilan des formules de géométrie analytique`, prompt: r`Dans un repère orthonormé, quelles affirmations sont vraies ?`, type: "multi", options: [r`La distance du point $A(x_0;y_0)$ à la droite $ax+by+c=0$ est $\frac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}$.`, r`Le cercle d'équation $x^2+y^2+\alpha x+\beta y+\gamma=0$ a pour centre $\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)$.`, r`Le point $A(1;2)$ appartient au cercle de centre $\Omega(1;0)$ et de rayon $2$.`, r`L'équation $x^2+y^2+2x+2y+5=0$ est celle d'un cercle de centre $\Omega(-1;-1)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Distance d'un point à une droite`, prompt: r`Dans un repère orthonormé, que vaut la distance du point $A(2;5)$ à la droite d'équation $4x-3y+5=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 4 },
    { title: r`Ordonnée à l'origine par vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $\Delta$ passe par $A(-1;2)$ et admet pour vecteur normal $\vec n(3;1)$. Que vaut l'ordonnée du point d'intersection de $\Delta$ avec l'axe des ordonnées ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Tester l'appartenance à un cercle`, prompt: r`Dans un repère orthonormé, le point $A(1;-1)$ appartient-il au cercle de centre $\Omega(1;2)$ et de rayon $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Vrai ou faux en géométrie analytique`, prompt: r`Dans un repère orthonormé, quelles affirmations sont vraies ?`, type: "multi", options: [r`La droite d'équation $x-2y+4=0$ passe par le point $A(-2;1)$.`, r`La droite d'équation $3x+4y-1=0$ a pour vecteur directeur $(-4;3)$.`, r`Le cercle d'équation $x^2+y^2-2x+4y+8=0$ est un cercle de rayon $3$.`, r`La distance du point $A(1;2)$ à la droite d'équation $4x+3y+5=0$ vaut $3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Paramètre pour obtenir un cercle de rayon donné`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-2x+4y+k=0$ est un cercle de rayon $2$. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-produit-scalaire-p0-s0": [
    r`**Étape 1 — Rappeler ce que traduit le produit scalaire.**
Le produit scalaire est l'outil qui traduit en calcul algébrique ce que la géométrie exprime avec des angles et des longueurs. Il répond à la question : « à quel point deux vecteurs pointent-ils dans la même direction ? ». La réponse à cette question est un nombre réel, noté $\vec u\cdot\vec v$.

**Étape 2 — Écarter les propositions fausses.**
A est faux : le résultat du calcul n'est pas un vecteur, même si on le calcule à partir de vecteurs. C est faux : le produit scalaire dépend de l'angle, mais n'est pas l'angle lui-même. D est faux : ce n'est pas une droite du plan.

**Étape 3 — Conclure.**
Le produit scalaire est un nombre réel, positif quand l'angle est aigu, négatif quand il est obtus et nul quand les vecteurs sont perpendiculaires. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « un nombre réel ».`,
    r`**Étape 1 — Lire l'attendu de fin de chapitre.**
Le cours indique qu'à la fin du chapitre, l'élève doit savoir « calculer un produit scalaire de trois façons et passer de l'une à l'autre ». Le paragraphe sur les grands lycées précise aussi qu'il faut savoir choisir entre les coordonnées, l'angle et les normes.

**Étape 2 — Identifier les trois façons.**
La première façon utilise l'angle et les normes des vecteurs. La deuxième façon utilise la projection orthogonale de l'un sur l'autre. La troisième façon utilise les coordonnées des vecteurs dans un repère orthonormé.

**Étape 3 — Compter.**
Il y a donc bien trois façons différentes de calculer le produit scalaire $\vec u\cdot\vec v$, et l'objectif est de savoir passer de l'une à l'autre selon les données de l'énoncé. Le nombre demandé est $3$.

> **Conclusion.** Le nombre de façons est $\boxed{3}$.`,
    r`**Étape 1 — Relier le signe du produit scalaire à l'allure de l'angle.**
Pour deux vecteurs non nuls $\vec u$ et $\vec v$, le produit scalaire $\vec u\cdot\vec v$ est strictement positif lorsque l'angle $(\vec u,\vec v)$ est aigu, nul lorsque cet angle est droit, et strictement négatif lorsqu'il est obtus.

**Étape 2 — Appliquer au cas de vecteurs perpendiculaires.**
Deux vecteurs perpendiculaires forment un angle droit, c'est-à-dire un angle de mesure $\dfrac{\pi}{2}$ radians. D'après le cours, le produit scalaire est alors nul : $\vec u\cdot\vec v=0$.

**Étape 3 — Vérifier sur un exemple.**
Prenons $\|\vec u\|=3$ et $\|\vec v\|=5$ avec un angle de $\dfrac{\pi}{2}$. Alors $\vec u\cdot\vec v=3 \times 5 \times \cos\dfrac{\pi}{2}=15 \times 0=0$. La réponse est donc oui.

> **Conclusion.** La réponse est « oui » : le produit scalaire de deux vecteurs perpendiculaires est nul.`,
    r`**Étape 1 — Utiliser la règle du signe.**
Pour deux vecteurs non nuls, le produit scalaire est strictement positif si et seulement si l'angle qu'ils forment est aigu. En effet, les normes sont positives et le cosinus d'un angle aigu est strictement positif.

**Étape 2 — Interpréter l'hypothèse.**
L'énoncé donne $\vec u\cdot\vec v>0$ avec $\vec u\ne\vec 0$ et $\vec v\ne\vec 0$. Le produit n'est ni nul ni négatif : l'angle n'est donc ni droit ni obtus. Il est strictement compris entre $0$ et $\dfrac{\pi}{2}$ : il est aigu.

**Étape 3 — Éliminer les distracteurs.**
A est faux : un angle obtus donnerait un produit strictement négatif. B est faux : un angle droit donnerait un produit nul. D est faux : un angle de $\pi$ donne un cosinus égal à $-1$, donc un produit négatif. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « il est aigu ».`,
    r`**Étape 1 — Reconnaître des vecteurs perpendiculaires.**
Deux vecteurs perpendiculaires forment un angle droit, de mesure $\dfrac{\pi}{2}$ radians. Dans ce cas, le cosinus de l'angle vaut $0$.

**Étape 2 — Appliquer la définition par l'angle.**
Pour deux vecteurs non nuls $\vec u$ et $\vec v$ faisant un angle de $\dfrac{\pi}{2}$, on a
$$\vec u\cdot\vec v=\|\vec u\| \times \|\vec v\| \times \cos\dfrac{\pi}{2}=\|\vec u\| \times \|\vec v\| \times 0=0.$$

**Étape 3 — Conclure.**
Le produit scalaire est donc nul. C'est cohérent avec le cours : un produit scalaire nul correspond à des vecteurs perpendiculaires. La valeur demandée est $0$.

> **Conclusion.** On a $\vec u\cdot\vec v=\boxed{0}$.`,
    r`**Étape 1 — Rappeler la règle du cours.**
Le produit scalaire de deux vecteurs non nuls est strictement négatif lorsque l'angle formé par ces vecteurs est obtus. Un angle obtus est un angle compris strictement entre $\dfrac{\pi}{2}$ et $\pi$.

**Étape 2 — Justifier avec le cosinus.**
Sur l'intervalle $[0;\pi]$, le cosinus est strictement négatif si et seulement si l'angle est strictement compris entre $\dfrac{\pi}{2}$ et $\pi$. Les normes des vecteurs étant positives, leur produit par ce cosinus négatif donne un produit scalaire strictement négatif.

**Étape 3 — Répondre.**
L'énoncé suppose que l'angle $(\vec u,\vec v)$ est obtus et que les vecteurs sont non nuls. Le produit scalaire $\vec u\cdot\vec v$ est donc bien strictement négatif. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si l'angle entre deux vecteurs non nuls est obtus, leur produit scalaire est strictement négatif.`,
    r`**Étape 1 — Rappeler la nature du produit scalaire.**
Le cours insiste sur un point essentiel : le produit scalaire de deux vecteurs est un nombre réel, jamais un vecteur. On le note $\vec u\cdot\vec v$ et le résultat est un scalaire, d'où son nom.

**Étape 2 — Expliquer pourquoi ce n'est pas un vecteur.**
Le produit scalaire répond à la question « à quel point deux vecteurs pointent-ils dans la même direction ? ». La réponse est un nombre : positif quand l'angle est aigu, nul quand il est droit, négatif quand il est obtus. Un nombre n'a ni direction ni sens, ce n'est donc pas un vecteur du plan.

**Étape 3 — Conclure.**
L'affirmation selon laquelle le produit scalaire est un vecteur est fausse. La réponse est non.

> **Conclusion.** La réponse est « non » : le produit scalaire $\vec u\cdot\vec v$ est un nombre réel, jamais un vecteur.`,
    r`**Étape 1 — Citer les résultats unifiés par le produit scalaire.**
Le cours indique que le produit scalaire $\vec u\cdot\vec v$ unifie plusieurs résultats connus : le théorème de Pythagore et sa réciproque, le théorème de la médiane, la relation d'Al-Kashi et l'équation d'un cercle.

**Étape 2 — Vérifier chaque proposition.**
A : le théorème de Pythagore et sa réciproque font partie de la liste. A est vraie. B : le théorème de la médiane est cité explicitement. B est vraie. C : la relation d'Al-Kashi est citée explicitement. C est vraie.

**Étape 3 — Éliminer la proposition fausse.**
D : le théorème de Thalès ne figure pas dans la liste des résultats unifiés par le produit scalaire donnée par le cours. D est fausse. Les bonnes réponses sont donc A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « le théorème de Pythagore et sa réciproque », la proposition B : « le théorème de la médiane » et la proposition C : « la relation d'Al-Kashi ».`,
    r`**Étape 1 — Dresser la liste des cas de signe.**
Pour deux vecteurs non nuls, le signe du produit scalaire dépend de l'allure de l'angle. Si l'angle est aigu, le produit scalaire est strictement positif. Si l'angle est droit, il est nul. Si l'angle est obtus, il est strictement négatif.

**Étape 2 — Compter les cas.**
Le cours distingue donc trois possibilités pour le signe : strictement positif, nul, strictement négatif. Cela fait trois cas de signe.

**Étape 3 — Vérifier qu'il n'y en a pas d'autres.**
L'angle entre deux vecteurs est mesuré dans $[0;\pi]$. Sur cet intervalle, le cosinus est soit strictement positif, soit nul, soit strictement négatif. Il n'y a donc pas d'autre cas possible. Le nombre demandé est $3$.

> **Conclusion.** Le nombre de cas de signe possibles est $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
On sait que $\vec u\cdot\vec v=0$ avec $\vec u\ne\vec 0$ et $\vec v\ne\vec 0$. Pour deux vecteurs non nuls, le produit scalaire est nul si et seulement si l'angle qu'ils forment est droit.

**Étape 2 — Identifier la conclusion géométrique.**
Un angle droit signifie que les directions des deux vecteurs sont perpendiculaires. On dit alors que les vecteurs $\vec u$ et $\vec v$ sont orthogonaux.

**Étape 3 — Éliminer les distracteurs.**
B est faux : deux vecteurs colinéaires de même sens donnent un produit strictement positif. C est faux : un angle aigu donne un produit strictement positif. D est faux : des vecteurs égaux non nuls sont colinéaires de même sens, donc de produit strictement positif. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « les vecteurs sont orthogonaux ».`,
    r`**Étape 1 — Relier le signe négatif à l'angle.**
Pour deux vecteurs non nuls, le produit scalaire s'écrit $\vec u\cdot\vec v=\|\vec u\| \times \|\vec v\| \times \cos(\vec u,\vec v)$. Les normes sont strictement positives, donc le signe du produit est celui du cosinus de l'angle.

**Étape 2 — En déduire l'allure de l'angle.**
L'hypothèse $\vec u\cdot\vec v<0$ impose $\cos(\vec u,\vec v)<0$. Sur $[0;\pi]$, le cosinus est strictement négatif si et seulement si l'angle est strictement compris entre $\dfrac{\pi}{2}$ et $\pi$. L'angle est donc obtus, et son cosinus est négatif.

**Étape 3 — Éliminer les distracteurs.**
A est faux car un angle aigu donne un cosinus strictement positif. B est faux car un angle droit donne un cosinus nul. C est faux car un angle obtus a précisément un cosinus strictement négatif, et non positif. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « L'angle est obtus et son cosinus est négatif. ».`,
    r`**Étape 1 — Rappeler ce qui détermine le signe.**
Le cours précise que le signe du produit scalaire ne dit rien sur la longueur des vecteurs, mais seulement sur l'allure de l'angle : strictement positif si l'angle est aigu, nul si l'angle est droit, strictement négatif si l'angle est obtus.

**Étape 2 — Expliquer le rôle des longueurs.**
Les normes $\|\vec u\|$ et $\|\vec v\|$ sont des nombres strictement positifs pour des vecteurs non nuls. Elles multiplient le cosinus de l'angle sans changer son signe. Ainsi, des vecteurs très longs peuvent avoir un produit scalaire négatif si l'angle est obtus, et des vecteurs courts peuvent avoir un produit scalaire positif si l'angle est aigu.

**Étape 3 — Conclure.**
Le signe du produit scalaire ne dépend donc pas de la longueur des vecteurs, seulement de l'allure de l'angle. La réponse est non.

> **Conclusion.** La réponse est « non » : le signe de $\vec u\cdot\vec v$ dépend de l'allure de l'angle, pas de la longueur des vecteurs.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
A : si l'angle est aigu, le cosinus est positif et les normes sont positives, donc $\vec u\cdot\vec v>0$. A est vraie. B : si l'angle est droit, le cosinus est nul, donc $\vec u\cdot\vec v=0$. B est vraie. C : si l'angle est obtus, le cosinus est négatif, donc $\vec u\cdot\vec v<0$. C est vraie.

**Étape 2 — Réfuter la proposition D.**
D affirme que le produit scalaire est toujours strictement positif. C'est faux : pour deux vecteurs non nuls formant un angle obtus, le produit scalaire est strictement négatif ; pour un angle droit, il est nul.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C : elles reprennent exactement les trois cas énoncés dans le cours.

> **Conclusion.** La bonne réponse est la proposition A : « Il est strictement positif si l'angle est aigu. », la proposition B : « Il est nul si l'angle est droit. » et la proposition C : « Il est strictement négatif si l'angle est obtus. ».`,
    r`**Étape 1 — Traduire la condition $\vec u\cdot\vec v=0$.**
Pour deux vecteurs non nuls, le produit scalaire est nul si et seulement si l'angle $(\vec u,\vec v)$ est droit. Or l'énoncé impose que cet angle soit mesuré dans l'intervalle $[0;\pi]$.

**Étape 2 — Chercher les angles solutions.**
Dans $[0;\pi]$, le seul angle dont le cosinus est nul est $\dfrac{\pi}{2}$. En effet, $\cos\dfrac{\pi}{2}=0$, tandis que le cosinus est strictement positif sur $\left[0;\dfrac{\pi}{2}\right[$ et strictement négatif sur $\left]\dfrac{\pi}{2};\pi\right]$.

**Étape 3 — Compter les valeurs.**
Il existe donc une seule valeur de l'angle qui donne un produit scalaire nul : $\dfrac{\pi}{2}$. Le nombre demandé est $1$.

> **Conclusion.** Le nombre de valeurs de l'angle est $\boxed{1}$.`,
    r`**Étape 1 — Relire la liste des prérequis de Seconde.**
Le cours cite les prérequis suivants pour aborder le produit scalaire $\vec u\cdot\vec v$ : vecteurs et opérations, coordonnées dans un repère, norme d'un vecteur $\|\vec u\|$, projeté orthogonal, théorème de Pythagore, trigonométrie dans le triangle rectangle et équations de droites.

**Étape 2 — Vérifier les propositions A, B et C.**
A : le projeté orthogonal figure bien dans la liste des prérequis. B : la norme d'un vecteur est aussi un prérequis cité. C : les équations de droites font partie des prérequis. Ces trois propositions sont donc exclues.

**Étape 3 — Identifier l'intrus.**
D : la relation d'Al-Kashi n'est pas un prérequis de Seconde. Elle est citée plus haut comme un résultat connu que le produit scalaire permet d'unifier en Première. C'est donc la proposition D qui ne figure pas parmi les prérequis.

> **Conclusion.** La bonne réponse est la proposition D : « la relation d'Al-Kashi ».`,
    r`**Étape 1 — Analyser la première affirmation.**
L'élève affirme que le produit scalaire $\vec u\cdot\vec v$ est un vecteur. C'est faux : le cours répète que le produit scalaire est un nombre réel, jamais un vecteur. La première partie de l'affirmation est donc erronée.

**Étape 2 — Analyser la seconde affirmation.**
L'élève affirme que le signe dépend de la longueur des vecteurs. C'est également faux : les normes sont positives et ne changent pas le signe. Le signe dépend uniquement de l'allure de l'angle : positif pour un angle aigu, nul pour un angle droit, négatif pour un angle obtus.

**Étape 3 — Choisir l'analyse correcte.**
A reprend les deux erreurs de l'élève. C reconnaît que le produit scalaire est un réel mais conserve l'erreur sur la longueur. D est faux car le produit n'est pas toujours positif ou nul : il est négatif pour un angle obtus. Seule la proposition B donne la critique exacte.

> **Conclusion.** La bonne réponse est la proposition B : « C'est faux : le produit scalaire est un nombre réel, et son signe dépend de l'allure de l'angle, pas de la longueur des vecteurs. ».`,
    r`**Étape 1 — Rappeler le lien entre signe et angle.**
Pour deux vecteurs non nuls, un produit scalaire strictement positif correspond à un angle aigu. Un produit scalaire nul correspond à un angle droit, et un produit scalaire strictement négatif correspond à un angle obtus.

**Étape 2 — Comparer avec l'angle obtus.**
Si l'angle $(\vec u,\vec v)$ était obtus, alors le produit scalaire $\vec u\cdot\vec v$ serait strictement négatif. Or l'énoncé indique qu'il est strictement positif. Les deux situations sont incompatibles.

**Étape 3 — Conclure.**
L'angle ne peut donc pas être obtus : il est nécessairement aigu. La réponse est non.

> **Conclusion.** La réponse est « non » : si $\vec u\cdot\vec v>0$ avec des vecteurs non nuls, l'angle est aigu et ne peut pas être obtus.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
A : l'attendu de fin de chapitre demande de savoir calculer le produit scalaire $\vec u\cdot\vec v$ de trois façons et passer de l'une à l'autre. A est vraie. B : il demande aussi de savoir démontrer l'orthogonalité. B est vraie. C : il demande enfin de savoir décrire un ensemble de points par une équation. C est vraie.

**Étape 2 — Réfuter la proposition D.**
D : déterminer les racines complexes d'un trinôme du second degré relève d'un autre chapitre et ne figure pas dans l'attendu de fin de chapitre sur le produit scalaire. D est fausse.

**Étape 3 — Conclure.**
Les compétences attendues sont donc celles des propositions A, B et C. L'attendu mentionne aussi le calcul d'une longueur ou d'un angle, qui n'apparaît pas dans les propositions proposées.

> **Conclusion.** La bonne réponse est la proposition A : « calculer un produit scalaire de trois façons et passer de l'une à l'autre », la proposition B : « démontrer l'orthogonalité » et la proposition C : « décrire un ensemble de points par une équation ».`,
    r`**Étape 1 — Rappeler ce que le produit scalaire unifie.**
Le cours explique que le produit scalaire $\vec u\cdot\vec v$ ne se limite pas aux triangles rectangles : il unifie le théorème de Pythagore et sa réciproque, le théorème de la médiane, la relation d'Al-Kashi et l'équation d'un cercle. Il traduit en calcul algébrique ce que la géométrie dit avec des angles et des longueurs.

**Étape 2 — Éliminer les propositions fausses.**
A est faux car le produit scalaire ne sert pas qu'à démontrer l'orthogonalité : il permet aussi de calculer des longueurs, des angles et de décrire des ensembles de points. B est faux car le produit scalaire est un nombre réel et non un vecteur. D est faux car le résumé de l'élève est trop restrictif et inexact.

**Étape 3 — Conclure.**
Seule la proposition C critique correctement le résumé de l'élève en rappelant les résultats que le produit scalaire permet d'unifier.

> **Conclusion.** La bonne réponse est la proposition C : « C'est inexact : le produit scalaire unifie aussi Pythagore et sa réciproque, le théorème de la médiane, la relation d'Al-Kashi et l'équation d'un cercle. ».`,
    r`**Étape 1 — Traduire la condition sur l'angle.**
Pour deux vecteurs non nuls, le produit scalaire $\vec u\cdot\vec v$ est strictement négatif si et seulement si l'angle $(\vec u,\vec v)$, mesuré dans $[0;\pi]$, est obtus, c'est-à-dire strictement compris entre $\dfrac{\pi}{2}$ et $\pi$.

**Étape 2 — Tester chacun des six angles.**
Pour $\dfrac{\pi}{6}$ et $\dfrac{\pi}{3}$, l'angle est aigu : le produit est strictement positif. Pour $\dfrac{\pi}{2}$, l'angle est droit : le produit est nul. Pour $\dfrac{2\pi}{3}$, $\dfrac{5\pi}{6}$ et $\pi$, l'angle est obtus (ou plat pour $\pi$, avec un cosinus égal à $-1$) : le produit est strictement négatif.

**Étape 3 — Compter les angles favorables.**
Les angles qui rendent le produit scalaire strictement négatif sont $\dfrac{2\pi}{3}$, $\dfrac{5\pi}{6}$ et $\pi$. Il y en a donc exactement $3$.

> **Conclusion.** Le nombre d'angles favorables est $\boxed{3}$.`,
  ],
  "1re-produit-scalaire-p1-s0": [
    r`**Étape 1 — Rappeler la définition.**
Le produit scalaire de deux vecteurs $\vec u$ et $\vec v$ est le réel $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ lorsque les deux vecteurs sont non nuls, et $0$ si l'un des vecteurs est nul.

**Étape 2 — Identifier la nature du résultat.**
Un produit de normes, qui sont des nombres positifs, par un cosinus, qui est un nombre réel, donne un nombre réel. Le produit scalaire n'est donc jamais un vecteur. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : le résultat n'a ni direction ni sens, ce n'est pas un vecteur. La proposition C est fausse : ce n'est pas un point du plan. La proposition D est fausse : une longueur est positive, alors qu'un produit scalaire peut être négatif, par exemple $-6$ pour un angle obtus.

> **Conclusion.** La bonne réponse est la proposition A : « un nombre réel ».`,
    r`**Étape 1 — Appliquer la définition.**
Les vecteurs sont non nuls, donc $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$.

**Étape 2 — Remplacer par les valeurs.**
On a $\|\vec u\|=2$, $\|\vec v\|=5$ et $\cos\frac{\pi}{3}=\frac12$. Donc $\vec u\cdot\vec v=2\times5\times\frac12=10\times\frac12=5$.

**Étape 3 — Vérifier le signe.**
L'angle $\frac{\pi}{3}$ est aigu, son cosinus est positif, donc le produit scalaire doit être strictement positif. La valeur $5>0$ est cohérente.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Relier signe et angle.**
Pour deux vecteurs non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. Les normes sont strictement positives, donc le signe du produit scalaire est celui de $\cos(\vec u,\vec v)$.

**Étape 2 — Étudier le cas d'un angle obtus.**
Un angle obtus vérifie $\frac{\pi}{2}<(\vec u,\vec v)<\pi$. Sur cet intervalle, le cosinus est strictement négatif. Le produit scalaire est donc strictement négatif. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A correspond à un angle aigu, la proposition C à un angle droit. La proposition D est fausse : un produit scalaire n'est pas toujours égal à $1$, il dépend des normes et de l'angle. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « strictement négatif ».`,
    r`**Étape 1 — Vérifier A et B.**
La définition donne $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ pour deux vecteurs non nuls : A est vraie. Par convention, si $\vec u=\vec 0$ ou $\vec v=\vec 0$, alors $\vec u\cdot\vec v=0$ : B est vraie.

**Étape 2 — Vérifier C.**
Si l'angle est aigu, alors $0\le(\vec u,\vec v)<\frac{\pi}{2}$, donc $\cos(\vec u,\vec v)>0$. Comme les normes sont positives, le produit scalaire est strictement positif : C est vraie.

**Étape 3 — Éliminer D.**
Le produit scalaire est un nombre réel, comme le montre la formule $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ : ce n'est jamais un vecteur. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ lorsque $\vec u$ et $\vec v$ sont non nuls. », B : « Le produit scalaire est nul si l'un des vecteurs est nul. » et C : « Le produit scalaire est strictement positif si l'angle est aigu. ».`,
    r`**Étape 1 — Utiliser la définition.**
Les vecteurs $\vec u$ et $\vec v$ sont non nuls, donc $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. Comme $\|\vec u\|\neq0$ et $\|\vec v\|\neq0$, l'égalité $\vec u\cdot\vec v=0$ équivaut à $\cos(\vec u,\vec v)=0$.

**Étape 2 — Résoudre dans [0; pi].**
La mesure de l'angle $(\vec u,\vec v)$ est prise dans $[0;\pi]$. Sur cet intervalle, $\cos(\vec u,\vec v)=0$ équivaut à $(\vec u,\vec v)=\frac{\pi}{2}$.

**Étape 3 — Interpréter.**
Un angle de $\frac{\pi}{2}$ radians est un angle droit. Les vecteurs sont donc orthogonaux.

> **Conclusion.** L'angle $(\vec u,\vec v)$ est un angle « droit ».`,
    r`**Étape 1 — Appliquer la définition.**
Les vecteurs sont non nuls, donc $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$.

**Étape 2 — Calculer le cosinus.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$, donc $\cos\frac{2\pi}{3}=-\cos\frac{\pi}{3}=-\frac12$.

**Étape 3 — Conclure et vérifier.**
Ainsi $\vec u\cdot\vec v=3\times4\times\left(-\frac12\right)=12\times\left(-\frac12\right)=-6$. L'angle est obtus, le résultat négatif est cohérent.

> **Conclusion.** La valeur est $\boxed{-6}$.`,
    r`**Étape 1 — Appliquer la définition.**
On a $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)=2\times3\times\cos\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$. Donc $\vec u\cdot\vec v=6\times\frac{\sqrt3}{2}=3\sqrt3$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $3$, correspondrait à $6\times\frac12$, c'est-à-dire à une confusion avec $\cos\frac{\pi}{3}$. La proposition B oublie un facteur $2$ dans le produit des normes. La proposition D, $-3\sqrt3$, est le produit scalaire obtenu avec l'angle supplémentaire $\frac{5\pi}{6}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $3\sqrt3$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $(\vec u,\vec v)=\frac{\pi}{2}$, alors $\cos(\vec u,\vec v)=0$, donc $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\times0=0$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Si $(\vec u,\vec v)=\frac{\pi}{3}$, l'angle est aigu, donc le produit scalaire est strictement positif : B est vraie. Si $(\vec u,\vec v)=\frac{3\pi}{4}$, l'angle est obtus, car $\frac{\pi}{2}<\frac{3\pi}{4}<\pi$, donc le produit scalaire est strictement négatif : C est vraie.

**Étape 3 — Éliminer D.**
L'angle $\frac{2\pi}{3}$ est obtus, donc $\cos\frac{2\pi}{3}=-\frac12<0$ et $\vec u\cdot\vec v<0$. La proposition D, qui annonce un produit scalaire positif, est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $(\vec u,\vec v)=\frac{\pi}{2}$, alors $\vec u\cdot\vec v=0$. », B : « Si $(\vec u,\vec v)=\frac{\pi}{3}$, alors $\vec u\cdot\vec v>0$. » et C : « Si $(\vec u,\vec v)=\frac{3\pi}{4}$, alors $\vec u\cdot\vec v<0$. ».`,
    r`**Étape 1 — Appliquer la définition.**
Les vecteurs sont non nuls, donc $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$.

**Étape 2 — Calculer le cosinus.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$, donc $\cos\frac{2\pi}{3}=-\cos\frac{\pi}{3}=-\frac12$.

**Étape 3 — Conclure et vérifier.**
Ainsi $\vec u\cdot\vec v=4\times5\times\left(-\frac12\right)=20\times\left(-\frac12\right)=-10$. L'angle est obtus, le signe négatif est cohérent.

> **Conclusion.** La valeur est $\boxed{-10}$.`,
    r`**Étape 1 — Écrire la définition.**
Pour deux vecteurs non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. Comme les normes sont non nulles, $\vec u\cdot\vec v=0$ équivaut à $\cos(\vec u,\vec v)=0$.

**Étape 2 — Caractériser l'angle.**
La mesure de l'angle est prise dans $[0;\pi]$, où $\cos(\vec u,\vec v)=0$ équivaut à $(\vec u,\vec v)=\frac{\pi}{2}$. L'angle est donc droit.

**Étape 3 — Conclure.**
Deux vecteurs non nuls dont le produit scalaire est nul sont orthogonaux. La réciproque est vraie aussi : si les vecteurs sont orthogonaux, leur produit scalaire est nul.

> **Conclusion.** Les vecteurs sont « orthogonaux ».`,
    r`**Étape 1 — Isoler le cosinus.**
La définition donne $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$, donc $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$.

**Étape 2 — Remplacer.**
On obtient $\cos(\vec u,\vec v)=\frac{5}{2\times5}=\frac{5}{10}=\frac12=0.5$.

**Étape 3 — Vérifier.**
Le cosinus est compris entre $-1$ et $1$, ce qui est le cas de $0.5$. De plus, $\cos\frac{\pi}{3}=\frac12$, donc l'angle vaut $\frac{\pi}{3}$ : il est aigu et le produit scalaire positif est cohérent.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Isoler le cosinus.**
La définition $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ donne $\cos(\vec u,\vec v)=\frac{-6}{3\times4}=\frac{-6}{12}=-\frac12$.

**Étape 2 — Trouver l'angle dans [0; pi].**
Dans $[0;\pi]$, l'unique angle dont le cosinus vaut $-\frac12$ est $\frac{2\pi}{3}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
Pour $\frac{\pi}{3}$, le cosinus vaut $\frac12$ et le produit scalaire serait $+6$. Pour $\frac{\pi}{2}$, le cosinus est nul et le produit scalaire serait $0$. Pour $\frac{5\pi}{6}$, le cosinus vaut $-\frac{\sqrt3}{2}$ et le produit scalaire serait $-6\sqrt3$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{2\pi}{3}$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $\vec u\cdot\vec v=0$ avec $\vec u\neq\vec 0$ et $\vec v\neq\vec 0$, alors $\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)=0$, donc $\cos(\vec u,\vec v)=0$ et l'angle vaut $\frac{\pi}{2}$. Les vecteurs sont orthogonaux : A est vraie.

**Étape 2 — Vérifier B et C.**
Par convention, le produit scalaire est nul dès que l'un des vecteurs est nul : B est vraie. Le signe de $\vec u\cdot\vec v$ est celui de $\cos(\vec u,\vec v)$ : positif si l'angle est aigu, nul s'il est droit, négatif s'il est obtus. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : un produit scalaire peut être nul ou négatif. Par exemple, avec $\|\vec u\|=2$, $\|\vec v\|=3$ et $(\vec u,\vec v)=\frac{2\pi}{3}$, on obtient $\vec u\cdot\vec v=2\times3\times\left(-\frac12\right)=-3<0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $\vec u\cdot\vec v=0$ avec $\vec u\neq\vec 0$ et $\vec v\neq\vec 0$, alors $\vec u$ et $\vec v$ sont orthogonaux. », B : « Si $\vec u=\vec 0$, alors $\vec u\cdot\vec v=0$ pour tout vecteur $\vec v$. » et C : « Le signe de $\vec u\cdot\vec v$ renseigne sur l'allure de l'angle entre $\vec u$ et $\vec v$. ».`,
    r`**Étape 1 — Écrire la définition.**
Les vecteurs sont non nuls, donc $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$.

**Étape 2 — Remplacer par les valeurs connues.**
On a $12=\|\vec u\|\times6\times\cos\frac{\pi}{3}=\|\vec u\|\times6\times\frac12=3\|\vec u\|$.

**Étape 3 — Résoudre et vérifier.**
Donc $\|\vec u\|=\frac{12}{3}=4$. Vérification : $4\times6\times\frac12=12$. La norme est bien positive.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Calculer le premier produit scalaire.**
Avec $\|\vec u\|=3$, $\|\vec v\|=5$ et $(\vec u,\vec v)=\frac{\pi}{3}$, on a $\vec u\cdot\vec v=3\times5\times\cos\frac{\pi}{3}=15\times\frac12=\frac{15}{2}$.

**Étape 2 — Passer à l'angle supplémentaire.**
Si l'angle devient $\frac{2\pi}{3}$, alors $\cos\frac{2\pi}{3}=-\cos\frac{\pi}{3}=-\frac12$.

**Étape 3 — Calculer le nouveau produit scalaire.**
On obtient $3\times5\times\left(-\frac12\right)=-\frac{15}{2}=-7.5$. Le produit scalaire change bien de signe quand l'angle est remplacé par son supplémentaire.

> **Conclusion.** La valeur est « -15/2 » (soit $-7.5$).`,
    r`**Étape 1 — Calculer le produit scalaire de u et v.**
On a $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)=2\times3\times\cos\frac{\pi}{3}=6\times\frac12=3$.

**Étape 2 — Tenir compte du signe.**
Le vecteur $-\vec v$ est l'opposé de $\vec v$. L'angle $(\vec u,-\vec v)$ vaut $\pi-\frac{\pi}{3}=\frac{2\pi}{3}$, donc $\vec u\cdot(-\vec v)=2\times3\times\cos\frac{2\pi}{3}=6\times\left(-\frac12\right)=-3$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est l'opposé du bon résultat : elle oublie que l'angle devient obtus. La proposition C est le produit des normes $2\times3=6$, sans cosinus. La proposition D est l'opposé de C. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-3$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $(\vec u,\vec v)=\frac{\pi}{2}$, alors $\cos(\vec u,\vec v)=0$, donc $\vec u\cdot\vec v=0$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Remplacer $\vec v$ par $-\vec v$ remplace l'angle $(\vec u,\vec v)$ par son supplémentaire $\pi-(\vec u,\vec v)$ : B est vraie. Alors $\vec u\cdot(-\vec v)=\|\vec u\|\,\|-\vec v\|\cos(\pi-(\vec u,\vec v))=-\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)=-\vec u\cdot\vec v$ : C est vraie.

**Étape 3 — Éliminer D.**
Si $(\vec u,\vec v)=\frac{\pi}{3}$, alors $(\vec u,-\vec v)=\pi-\frac{\pi}{3}=\frac{2\pi}{3}$, et non $\frac{\pi}{3}$. Le produit scalaire change de signe. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $(\vec u,\vec v)=\frac{\pi}{2}$, alors $\vec u\cdot\vec v=0$. », B : « $(\vec u,-\vec v)=\pi-(\vec u,\vec v)$. » et C : « $\vec u\cdot(-\vec v)=-\vec u\cdot\vec v$. ».`,
    r`**Étape 1 — Identifier les vecteurs et l'angle.**
Dans le triangle équilatéral $ABC$, les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont pour normes $AB=4$ et $AC=4$. L'angle $\widehat{BAC}$ vaut $\frac{\pi}{3}$.

**Étape 2 — Appliquer la définition.**
On a $\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\times AC\times\cos\widehat{BAC}=4\times4\times\cos\frac{\pi}{3}$.

**Étape 3 — Calculer.**
On obtient $16\times\frac12=8$. L'angle est aigu, le produit scalaire est bien positif.

> **Conclusion.** La valeur est $\boxed{8}$.`,
    r`**Étape 1 — Identifier les données.**
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont pour normes $AB=5$ et $AC=5$, et l'angle $\widehat{BAC}$ vaut $\frac{2\pi}{3}$.

**Étape 2 — Appliquer la définition.**
On a $\overrightarrow{AB}\cdot\overrightarrow{AC}=5\times5\times\cos\frac{2\pi}{3}$.

**Étape 3 — Calculer et vérifier.**
Comme $\cos\frac{2\pi}{3}=-\frac12$, on obtient $25\times\left(-\frac12\right)=-12.5$. L'angle est obtus, le signe négatif est cohérent.

> **Conclusion.** La valeur est $\boxed{-12.5}$.`,
    r`**Étape 1 — Isoler le cosinus.**
La définition $\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\times AC\times\cos\widehat{BAC}$ donne $\cos\widehat{BAC}=\frac{-6}{3\times4}=\frac{-6}{12}=-\frac12$.

**Étape 2 — Identifier l'angle.**
Dans $[0;\pi]$, l'angle dont le cosinus vaut $-\frac12$ est $\frac{2\pi}{3}$. Cet angle est supérieur à $\frac{\pi}{2}$, donc il est obtus.

**Étape 3 — Vérifier.**
Le produit scalaire est négatif, ce qui correspond bien à un angle obtus. L'angle $\widehat{BAC}$ mesure $\frac{2\pi}{3}$ radians, soit $120$ degrés.

> **Conclusion.** L'angle $\widehat{BAC}$ est « obtus ».`,
  ],
  "1re-produit-scalaire-p1-s1": [
    r`**Étape 1 — Rappeler la définition par projection.**
Soient $\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AC}$ et $H$ le projeté orthogonal de $C$ sur la droite $(AB)$. Alors $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$, où $\overline{AB}$ et $\overline{AH}$ sont des mesures algébriques le long de la droite orientée par $\vec u$. C'est la proposition A.

**Étape 2 — Éliminer B.**
La proposition B utilise les longueurs $AB$ et $AH$, toujours positives. Elle oublie le signe de $\overline{AH}$ lorsque $H$ est du côté opposé à $B$ : elle donnerait un produit scalaire positif pour un angle obtus.

**Étape 3 — Éliminer C et D.**
La proposition C additionne les mesures algébriques au lieu de les multiplier. La proposition D fait intervenir $\overline{BC}$, qui n'intervient pas dans la projection de $C$ sur $(AB)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$ ».`,
    r`**Étape 1 — Identifier les mesures algébriques.**
Le point $H$ est du côté de $B$, donc $\overline{AH}=3>0$. De plus, $\overline{AB}=AB=4$.

**Étape 2 — Appliquer la définition par projection.**
On a $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overline{AB}\times\overline{AH}=4\times3=12$.

**Étape 3 — Vérifier par l'angle.**
Dans le triangle rectangle $AHC$, $\cos\widehat{BAC}=\frac{AH}{AC}$, donc $\overline{AH}=AC\cos\widehat{BAC}$ et le produit scalaire vaut $AB\times AC\times\cos\widehat{BAC}$. L'angle est aigu, le résultat positif $12$ est cohérent.

> **Conclusion.** La valeur est $\boxed{12}$.`,
    r`**Étape 1 — Orienter la droite (AB).**
La droite $(AB)$ est orientée par le vecteur $\vec u=\overrightarrow{AB}$, c'est-à-dire de $A$ vers $B$. La mesure algébrique $\overline{AH}$ est positive si $H$ est du côté de $B$ par rapport à $A$, négative s'il est de l'autre côté.

**Étape 2 — Appliquer à l'énoncé.**
Ici $H$ tombe du côté opposé à $B$ par rapport à $A$, donc $\overline{AH}<0$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A correspond au cas où $H$ est du côté de $B$. La proposition C correspond au cas où $H=A$, c'est-à-dire à un angle droit. La proposition D n'a pas de sens général : $\overline{AH}$ dépend de $AC$ et de l'angle, pas de $AB$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « strictement négative ».`,
    r`**Étape 1 — Vérifier A et B.**
La définition par projection donne $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$ : A est vraie. Dans le triangle rectangle $AHC$, $\overline{AH}=AC\cos\widehat{BAC}=\|\vec v\|\cos(\vec u,\vec v)$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $H$ est du côté de $B$ par rapport à $A$, alors $H$ est sur la demi-droite orientée par $\vec u$, donc $\overline{AH}>0$ : C est vraie.

**Étape 3 — Éliminer D.**
La mesure algébrique $\overline{AH}$ n'est pas toujours positive : elle est négative lorsque $H$ est du côté opposé à $B$, c'est-à-dire lorsque l'angle est obtus. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$. », B : « $\overline{AH}=\|\vec v\|\cos(\vec u,\vec v)$. » et C : « $\overline{AH}>0$ si $H$ est du côté de $B$. ».`,
    r`**Étape 1 — Rappeler la définition du projeté orthogonal.**
Le projeté orthogonal d'un point $C$ sur une droite $(AB)$ est le point $H$ de la droite $(AB)$ tel que la droite $(CH)$ soit perpendiculaire à $(AB)$.

**Étape 2 — Vérifier l'énoncé.**
L'énoncé donne $H\in(AB)$ et $(CH)\perp(AB)$. Ces deux conditions caractérisent exactement le projeté orthogonal de $C$ sur $(AB)$.

**Étape 3 — Conclure.**
Le point $H$ s'appelle donc le projeté orthogonal de $C$ sur la droite $(AB)$. C'est lui qui permet d'écrire $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$.

> **Conclusion.** Le point $H$ est le « projeté orthogonal » de $C$ sur $(AB)$.`,
    r`**Étape 1 — Calculer la mesure algébrique AH.**
Le projeté orthogonal $H$ de $C$ sur $(AB)$ vérifie $\overline{AH}=AC\cos\widehat{BAC}=6\times\cos\frac{2\pi}{3}=6\times\left(-\frac12\right)=-3$.

**Étape 2 — Appliquer la définition par projection.**
On a alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overline{AB}\times\overline{AH}=4\times(-3)=-12$.

**Étape 3 — Vérifier par l'angle.**
Directement, $AB\times AC\times\cos\widehat{BAC}=4\times6\times\left(-\frac12\right)=-12$. Les deux méthodes donnent le même résultat, cohérent avec un angle obtus.

> **Conclusion.** La valeur est $\boxed{-12}$.`,
    r`**Étape 1 — Calculer la mesure algébrique AH.**
Dans le triangle rectangle $AHC$, $\overline{AH}=AC\cos\widehat{BAC}=4\times\cos\frac{\pi}{3}=4\times\frac12=2$. Le point $H$ est du côté de $B$, donc $\overline{AH}>0$.

**Étape 2 — Appliquer la définition par projection.**
On a $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overline{AB}\times\overline{AH}=5\times2=10$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $20$, est le produit $AB\times AC$ sans cosinus. La proposition B, $10\sqrt3$, correspondrait à un sinus au lieu du cosinus. La proposition D, $-10$, correspondrait à un angle obtus. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $10$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Avec $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$ : si $AB=3$ et $\overline{AH}=4$, alors $\vec u\cdot\vec v=3\times4=12$ : A est vraie. Si $AB=3$ et $\overline{AH}=-4$, alors $\vec u\cdot\vec v=3\times(-4)=-12$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $\overline{AH}=0$, alors $\vec u\cdot\vec v=\overline{AB}\times0=0$ : C est vraie. Cela correspond à un angle droit entre $\vec u$ et $\vec v$.

**Étape 3 — Éliminer D.**
La proposition D donne $+12$ avec $\overline{AH}=-4$, ce qui oublie le signe de la mesure algébrique. Le calcul correct donne $3\times(-4)=-12$, et non $12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $AB=3$ et $\overline{AH}=4$, alors $\vec u\cdot\vec v=12$. », B : « Si $AB=3$ et $\overline{AH}=-4$, alors $\vec u\cdot\vec v=-12$. » et C : « Si $\overline{AH}=0$, alors $\vec u\cdot\vec v=0$. ».`,
    r`**Étape 1 — Calculer la mesure algébrique AH.**
Le projeté orthogonal $H$ de $C$ sur $(AB)$ vérifie $\overline{AH}=AC\cos\widehat{BAC}=6\times\cos\frac{\pi}{3}=6\times\frac12=3$.

**Étape 2 — Appliquer la définition par projection.**
On a $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overline{AB}\times\overline{AH}=5\times3=15$.

**Étape 3 — Vérifier par l'angle.**
Directement, $AB\times AC\times\cos\widehat{BAC}=5\times6\times\frac12=15$. Les deux calculs concordent.

> **Conclusion.** La valeur est $\boxed{15}$.`,
    r`**Étape 1 — Appliquer la définition par projection.**
Avec $\vec u=\overrightarrow{AB}$ et $\vec v=\overrightarrow{AC}$, on a $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$.

**Étape 2 — Remplacer par les valeurs.**
Ici $\overline{AB}=AB=7$ et $\overline{AH}=-2$. Donc $\vec u\cdot\vec v=7\times(-2)=-14$.

**Étape 3 — Interpréter le signe.**
La mesure algébrique $\overline{AH}$ est négative, donc $H$ est du côté opposé à $B$ et l'angle $(\vec u,\vec v)$ est obtus. Le produit scalaire négatif est cohérent.

> **Conclusion.** La valeur est « -14 ».`,
    r`**Étape 1 — Utiliser la formule de la projection.**
Dans le triangle rectangle $AHC$, la mesure algébrique du projeté orthogonal vérifie $\overline{AH}=AC\cos\widehat{BAC}$.

**Étape 2 — Calculer.**
On a $AC=6$ et $\cos\frac{2\pi}{3}=-\frac12$, donc $\overline{AH}=6\times\left(-\frac12\right)=-3$.

**Étape 3 — Interpréter.**
La mesure algébrique est négative : le point $H$ tombe du côté opposé à $B$ par rapport à $A$, ce qui correspond à un angle obtus. On vérifie alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=4\times(-3)=-12$.

> **Conclusion.** La mesure algébrique est $\boxed{-3}$.`,
    r`**Étape 1 — Calculer la mesure algébrique AH.**
On a $\overline{AH}=AC\cos\widehat{BAC}=3\times\cos\frac{2\pi}{3}=3\times\left(-\frac12\right)=-\frac32$.

**Étape 2 — Appliquer la définition par projection.**
On obtient $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overline{AB}\times\overline{AH}=4\times\left(-\frac32\right)=-6$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $6$, oublie le signe négatif de $\overline{AH}$. La proposition B, $12$, est le produit $AB\times AC$ sans cosinus. La proposition C, $-12$, correspondrait à $\cos\widehat{BAC}=-1$, c'est-à-dire à un angle plat. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-6$ ».`,
    r`**Étape 1 — Vérifier A.**
Si l'angle $(\vec u,\vec v)$ est aigu, alors $\cos(\vec u,\vec v)>0$, donc $\overline{AH}=\|\vec v\|\cos(\vec u,\vec v)>0$ : $H$ est du côté de $B$. A est vraie.

**Étape 2 — Vérifier B et C.**
Si l'angle est obtus, $\cos(\vec u,\vec v)<0$, donc $\overline{AH}<0$ : $H$ est du côté opposé à $B$. B est vraie. Si l'angle est droit, $\cos(\vec u,\vec v)=0$, donc $\overline{AH}=0$ et $H=A$. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D contredit B : pour un angle obtus, $\overline{AH}<0$ et non $\overline{AH}>0$. Par exemple, avec $AC=5$ et un angle de $\frac{2\pi}{3}$, $\overline{AH}=5\times\left(-\frac12\right)=-\frac52<0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si l'angle $(\vec u,\vec v)$ est aigu, alors $H$ est du côté de $B$ et $\overline{AH}>0$. », B : « Si l'angle $(\vec u,\vec v)$ est obtus, alors $H$ est du côté opposé à $B$ et $\overline{AH}<0$. » et C : « Si l'angle $(\vec u,\vec v)$ est droit, alors $H=A$ et $\overline{AH}=0$. ».`,
    r`**Étape 1 — Utiliser la formule de la projection.**
La mesure algébrique du projeté orthogonal $H$ de $C$ sur $(AB)$ est $\overline{AH}=AC\cos\widehat{BAC}$.

**Étape 2 — Calculer.**
On a $AC=4$ et $\cos\frac{\pi}{3}=\frac12$, donc $\overline{AH}=4\times\frac12=2$.

**Étape 3 — Vérifier.**
La mesure algébrique est positive : $H$ est du côté de $B$. On retrouve alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=5\times2=10$, ce qui est cohérent avec $5\times4\times\frac12=10$.

> **Conclusion.** La mesure algébrique est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la mesure algébrique AH.**
On a $\overline{AH}=AC\cos(\vec u,\vec v)=5\times\cos\frac{\pi}{3}=5\times\frac12=\frac52$.

**Étape 2 — Appliquer la définition par projection.**
On obtient $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}=3\times\frac52=\frac{15}{2}$.

**Étape 3 — Vérifier par l'angle.**
Directement, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)=3\times5\times\frac12=\frac{15}{2}$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La valeur est « 15/2 » (soit $7.5$).`,
    r`**Étape 1 — Calculer la mesure algébrique AH.**
On a $\overline{AH}=AC\cos\widehat{BAC}=5\times\cos\frac{2\pi}{3}=5\times\left(-\frac12\right)=-\frac52$. Le point $H$ est du côté opposé à $B$.

**Étape 2 — Appliquer la définition par projection.**
On obtient $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overline{AB}\times\overline{AH}=3\times\left(-\frac52\right)=-\frac{15}{2}$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, positive, oublie le signe de $\overline{AH}$. La proposition C, $-\frac52$, est la mesure algébrique $\overline{AH}$ elle-même, et non le produit scalaire. La proposition D, $-\frac32$, ne correspond à aucun calcul correct. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{15}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La définition par projection donne $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$ : A est vraie. Dans le triangle rectangle $AHC$, $\overline{AH}=AC\cos\widehat{BAC}=\|\vec v\|\cos(\vec u,\vec v)$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $H$ est du côté opposé à $B$, alors $\overline{AH}<0$. Comme $\overline{AB}>0$, le produit $\overline{AB}\times\overline{AH}$ est négatif, donc $\vec u\cdot\vec v<0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D utilise les longueurs $AB$ et $AH$, toujours positives. Elle donnerait un produit scalaire positif même lorsque $H$ est du côté opposé à $B$, ce qui est faux pour un angle obtus. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=\overline{AB}\times\overline{AH}$ avec $H$ projeté orthogonal de $C$ sur $(AB)$. », B : « $\overline{AH}=\|\vec v\|\cos(\vec u,\vec v)$. » et C : « Si $H$ est du côté opposé à $B$, alors $\overline{AH}<0$ et $\vec u\cdot\vec v<0$. ».`,
    r`**Étape 1 — Calculer la mesure algébrique AH.**
Le projeté orthogonal $H$ de $C$ sur $(AB)$ vérifie $\overline{AH}=AC\cos\widehat{BAC}=4\times\cos\frac{\pi}{3}=4\times\frac12=2$.

**Étape 2 — Appliquer la définition par projection.**
On a $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overline{AB}\times\overline{AH}=7\times2=14$.

**Étape 3 — Vérifier par l'angle.**
Directement, $AB\times AC\times\cos\widehat{BAC}=7\times4\times\frac12=14$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La valeur est $\boxed{14}$.`,
    r`**Étape 1 — Calculer la mesure algébrique AH.**
On a $\overline{AH}=AC\cos\widehat{BAC}=6\times\cos\frac{2\pi}{3}=6\times\left(-\frac12\right)=-3$.

**Étape 2 — Appliquer la définition par projection.**
On obtient $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overline{AB}\times\overline{AH}=6\times(-3)=-18$.

**Étape 3 — Vérifier par l'angle.**
Directement, $AB\times AC\times\cos\widehat{BAC}=6\times6\times\left(-\frac12\right)=-18$. L'angle est obtus, le résultat négatif est cohérent.

> **Conclusion.** La valeur est $\boxed{-18}$.`,
    r`**Étape 1 — Utiliser la définition par projection.**
On a $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overline{AB}\times\overline{AH}$, avec $\overline{AB}=AB=4$.

**Étape 2 — Isoler AH.**
Donc $6=4\times\overline{AH}$, ce qui donne $\overline{AH}=\frac{6}{4}=\frac32=1.5$.

**Étape 3 — Vérifier.**
La mesure algébrique est positive, donc $H$ est du côté de $B$ et l'angle $\widehat{BAC}$ est aigu. On a bien $4\times\frac32=6$.

> **Conclusion.** La mesure algébrique est « 3/2 » (soit $1.5$).`,
  ],
  "1re-produit-scalaire-p1-s2": [
    r`**Étape 1 — Rappeler l'origine de la symétrie.**
Pour deux vecteurs non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. L'angle $(\vec u,\vec v)$ est mesuré dans $[0;\pi]$ et ne dépend pas de l'ordre des vecteurs : $(\vec v,\vec u)=(\vec u,\vec v)$.

**Étape 2 — Conclure.**
Comme la multiplication est commutative, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)=\|\vec v\|\,\|\vec u\|\cos(\vec v,\vec u)=\vec v\cdot\vec u$. C'est la proposition A. Le cas où l'un des vecteurs est nul donne $0=0$.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : le produit scalaire ne change pas de signe quand on échange l'ordre. La proposition C est fausse : un produit scalaire est un nombre réel, alors que $\vec u+\vec v$ est un vecteur. La proposition D oublie le cosinus de l'angle. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\vec u\cdot\vec v=\vec v\cdot\vec u$ ».`,
    r`**Étape 1 — Utiliser la symétrie.**
Pour tous vecteurs $\vec u$ et $\vec v$, $\vec u\cdot\vec v=\vec v\cdot\vec u$.

**Étape 2 — Appliquer.**
Comme $\vec u\cdot\vec v=7$, on obtient immédiatement $\vec v\cdot\vec u=7$.

**Étape 3 — Vérifier.**
Par la définition, $\vec v\cdot\vec u=\|\vec v\|\,\|\vec u\|\cos(\vec v,\vec u)$. L'angle $(\vec v,\vec u)$ est le même que $(\vec u,\vec v)$ et le produit des normes ne change pas. Le résultat est bien $7$.

> **Conclusion.** La valeur est $\boxed{7}$.`,
    r`**Étape 1 — Écrire la définition.**
Comme $\vec u$ et $\vec v$ sont non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. L'égalité $\vec u\cdot\vec v=0$ équivaut donc à $\cos(\vec u,\vec v)=0$.

**Étape 2 — Caractériser l'angle.**
Dans $[0;\pi]$, $\cos(\vec u,\vec v)=0$ équivaut à $(\vec u,\vec v)=\frac{\pi}{2}$. Les vecteurs sont orthogonaux. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : deux vecteurs égaux et non nuls ont un produit scalaire égal à $\|\vec u\|^2>0$. La proposition C correspond à un angle nul et à un produit scalaire positif. La proposition D correspond à un angle plat et à un produit scalaire négatif. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « les vecteurs $\vec u$ et $\vec v$ sont orthogonaux ».`,
    r`**Étape 1 — Vérifier A et B.**
L'angle $(\vec u,\vec v)$ ne dépend pas de l'ordre, donc $\vec u\cdot\vec v=\vec v\cdot\vec u$ : A est vraie. Pour la mesure dans $[0;\pi]$, $(\vec v,\vec u)=(\vec u,\vec v)$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $\vec u\cdot\vec v=0$ avec $\vec u$ et $\vec v$ non nuls, alors $\cos(\vec u,\vec v)=0$, donc l'angle vaut $\frac{\pi}{2}$ : les vecteurs sont orthogonaux. C est vraie.

**Étape 3 — Éliminer D.**
Le signe de $\vec u\cdot\vec v$ renseigne sur l'allure de l'angle, aigu, droit ou obtus, et non sur la longueur des vecteurs. Par exemple, $\vec u\cdot\vec v=1$ peut venir de normes $1$ et $1$ avec un angle nul, ou de normes $10$ et $10$ avec un angle proche de $\frac{\pi}{2}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=\vec v\cdot\vec u$. », B : « L'angle $(\vec u,\vec v)$ ne dépend pas de l'ordre des vecteurs. » et C : « Si $\vec u\cdot\vec v=0$ avec $\vec u$ et $\vec v$ non nuls, alors $\vec u$ et $\vec v$ sont orthogonaux. ».`,
    r`**Étape 1 — Utiliser la symétrie.**
Le produit scalaire est symétrique : pour tous vecteurs $\vec u$ et $\vec v$, $\vec u\cdot\vec v=\vec v\cdot\vec u$.

**Étape 2 — Appliquer.**
On donne $\vec u\cdot\vec v=-3$, donc $\vec v\cdot\vec u=-3$.

**Étape 3 — Vérifier.**
Échanger l'ordre des vecteurs ne change ni le produit des normes ni l'angle $(\vec u,\vec v)$ mesuré dans $[0;\pi]$. Le signe négatif est conservé : l'angle est obtus dans les deux sens.

> **Conclusion.** La valeur est « -3 ».`,
    r`**Étape 1 — Appliquer la définition dans l'ordre demandé.**
On a $\vec v\cdot\vec u=\|\vec v\|\,\|\vec u\|\cos(\vec v,\vec u)$.

**Étape 2 — Calculer.**
On a $\|\vec v\|=4$, $\|\vec u\|=3$ et $(\vec v,\vec u)=(\vec u,\vec v)=\frac{\pi}{3}$. Donc $\vec v\cdot\vec u=4\times3\times\cos\frac{\pi}{3}=12\times\frac12=6$.

**Étape 3 — Vérifier par symétrie.**
On aurait aussi pu calculer $\vec u\cdot\vec v=3\times4\times\frac12=6$, puis conclure par symétrie. Les deux méthodes donnent $6$.

> **Conclusion.** La valeur est $\boxed{6}$.`,
    r`**Étape 1 — Appliquer la définition.**
On a $\vec v\cdot\vec u=\|\vec v\|\,\|\vec u\|\cos(\vec v,\vec u)=5\times2\times\cos\frac{2\pi}{3}$.

**Étape 2 — Calculer.**
Comme $\cos\frac{2\pi}{3}=-\frac12$, on obtient $\vec v\cdot\vec u=10\times\left(-\frac12\right)=-5$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $5$, oublie un facteur $2$ dans le produit des normes. La proposition B, $10$, oublie le cosinus. La proposition D, $-10$, oublie le facteur $\frac12$ du cosinus. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $-5$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Le produit scalaire est symétrique : $\vec u\cdot\vec v=\vec v\cdot\vec u$ : A est vraie. L'angle mesuré dans $[0;\pi]$ ne dépend pas de l'ordre : $(\vec v,\vec u)=(\vec u,\vec v)$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $\vec u\cdot\vec v>0$, alors $\cos(\vec u,\vec v)>0$ car les normes sont positives. Dans $[0;\pi]$, cela signifie $0\le(\vec u,\vec v)<\frac{\pi}{2}$ : l'angle est aigu. C est vraie.

**Étape 3 — Éliminer D.**
Le signe du produit scalaire ne dit rien sur les longueurs. Par exemple, avec $\|\vec u\|=1$, $\|\vec v\|=2$ et un angle de $\frac{\pi}{3}$, on a $\vec u\cdot\vec v=1>0$ alors que $\|\vec u\|<\|\vec v\|$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=\vec v\cdot\vec u$. », B : « $(\vec v,\vec u)=(\vec u,\vec v)$ pour la mesure de l'angle dans $[0;\pi]$. » et C : « Si $\vec u\cdot\vec v>0$, alors l'angle $(\vec u,\vec v)$ est aigu. ».`,
    r`**Étape 1 — Isoler le cosinus.**
Par symétrie, $\vec v\cdot\vec u=\vec u\cdot\vec v=-12$. Donc $\cos(\vec v,\vec u)=\frac{\vec v\cdot\vec u}{\|\vec v\|\,\|\vec u\|}$.

**Étape 2 — Calculer.**
On obtient $\cos(\vec v,\vec u)=\frac{-12}{4\times3}=\frac{-12}{12}=-1$.

**Étape 3 — Vérifier.**
Un cosinus égal à $-1$ correspond à un angle de $\pi$ : les vecteurs sont colinéaires de sens opposés. Le produit scalaire vaut alors $-\|\vec u\|\,\|\vec v\|=-3\times4=-12$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la symétrie.**
Pour tous vecteurs $\vec u$ et $\vec v$, $\vec u\cdot\vec v=\vec v\cdot\vec u$.

**Étape 2 — Comparer les signes.**
Les deux nombres $\vec u\cdot\vec v$ et $\vec v\cdot\vec u$ sont égaux : ils ont donc le même signe. Échanger l'ordre des vecteurs ne change pas le signe du produit scalaire.

**Étape 3 — Conclure.**
La réponse à la question est donc non. Par exemple, si $\vec u\cdot\vec v=-4$, alors $\vec v\cdot\vec u=-4$ également.

> **Conclusion.** Le signe ne dépend pas de l'ordre : « non ».`,
    r`**Étape 1 — Isoler le cosinus.**
La définition $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ donne $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$.

**Étape 2 — Calculer.**
On obtient $\cos(\vec u,\vec v)=\frac{-3}{2\times3}=\frac{-3}{6}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
Le cosinus est bien compris entre $-1$ et $1$. Il est négatif, donc l'angle est obtus, ce qui est cohérent avec un produit scalaire négatif. L'angle vaut $\frac{2\pi}{3}$.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Utiliser la symétrie.**
Par symétrie, $\vec v\cdot\vec u=\vec u\cdot\vec v=12$. Donc $\cos(\vec v,\vec u)=\frac{\vec v\cdot\vec u}{\|\vec v\|\,\|\vec u\|}$.

**Étape 2 — Calculer.**
On obtient $\cos(\vec v,\vec u)=\frac{12}{8\times3}=\frac{12}{24}=\frac12=0.5$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $-0.5$, est l'opposé du bon résultat : elle confond le signe du produit scalaire avec son opposé. La proposition B, $2$, est le quotient $\frac{\|\vec v\|}{\|\vec u\|}$ et non un cosinus. La proposition C, $0$, correspondrait à un angle droit, donc à un produit scalaire nul. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0.5$ ».`,
    r`**Étape 1 — Vérifier A.**
Remplacer $\vec v$ par $-\vec v$ remplace l'angle $(\vec u,\vec v)$ par son supplémentaire : $(\vec u,-\vec v)=\pi-(\vec u,\vec v)$. A est vraie.

**Étape 2 — Vérifier B et C.**
Alors $\vec u\cdot(-\vec v)=\|\vec u\|\,\|-\vec v\|\cos(\pi-(\vec u,\vec v))=-\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)=-\vec u\cdot\vec v$ : B est vraie. Si $(\vec u,\vec v)=\frac{\pi}{4}$, alors $(\vec u,-\vec v)=\pi-\frac{\pi}{4}=\frac{3\pi}{4}$ : C est vraie.

**Étape 3 — Éliminer D.**
Si $(\vec u,\vec v)=\frac{\pi}{4}$, alors $\vec u\cdot(-\vec v)=-\vec u\cdot\vec v$, et non $\vec u\cdot\vec v$. Comme $\vec u\cdot\vec v>0$ pour cet angle aigu, les deux nombres sont de signes opposés. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\vec u,-\vec v)=\pi-(\vec u,\vec v)$. », B : « $\vec u\cdot(-\vec v)=-\vec u\cdot\vec v$. » et C : « Si $(\vec u,\vec v)=\frac{\pi}{4}$, alors $(\vec u,-\vec v)=\frac{3\pi}{4}$. ».`,
    r`**Étape 1 — Utiliser la symétrie.**
On a $\vec v\cdot\vec u=\vec u\cdot\vec v=7$. Donc $\cos(\vec v,\vec u)=\frac{\vec v\cdot\vec u}{\|\vec v\|\,\|\vec u\|}$.

**Étape 2 — Calculer.**
On obtient $\cos(\vec v,\vec u)=\frac{7}{7\times2}=\frac{7}{14}=\frac12=0.5$.

**Étape 3 — Vérifier.**
Le cosinus est positif et inférieur à $1$, donc l'angle est aigu. L'angle $(\vec v,\vec u)$ vaut $\frac{\pi}{3}$, le même que $(\vec u,\vec v)$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser l'angle supplémentaire.**
Pour deux vecteurs non nuls, $(\vec u,-\vec v)=\pi-(\vec u,\vec v)$, donc $\cos(\vec u,-\vec v)=-\cos(\vec u,\vec v)$.

**Étape 2 — Calculer.**
Ainsi $\vec u\cdot(-\vec v)=\|\vec u\|\,\|-\vec v\|\cos(\vec u,-\vec v)=-\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)=-\vec u\cdot\vec v$.

**Étape 3 — Appliquer.**
Comme $\vec u\cdot\vec v=-8$, on obtient $\vec u\cdot(-\vec v)=-(-8)=8$. Le produit scalaire change bien de signe.

> **Conclusion.** La valeur est « 8 ».`,
    r`**Étape 1 — Calculer le produit scalaire de u et v.**
On a $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)=4\times3\times\cos\frac{\pi}{3}=12\times\frac12=6$.

**Étape 2 — Tenir compte de l'opposé.**
L'angle $(\vec u,-\vec v)$ vaut $\pi-\frac{\pi}{3}=\frac{2\pi}{3}$, donc $\vec u\cdot(-\vec v)=4\times3\times\cos\frac{2\pi}{3}=12\times\left(-\frac12\right)=-6$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $6$, oublie le changement de signe dû à l'angle supplémentaire. La proposition C, $-12$, est le produit des normes avec un signe moins, sans le facteur $\frac12$ du cosinus. La proposition D, $12$, est le produit des normes sans cosinus. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-6$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Le produit scalaire est symétrique : $\vec u\cdot\vec v=\vec v\cdot\vec u$ : A est vraie. Le signe de $\vec u\cdot\vec v$ est celui de $\cos(\vec u,\vec v)$, donc il renseigne sur l'allure de l'angle et non sur la longueur des vecteurs : B est vraie.

**Étape 2 — Vérifier C.**
Remplacer $\vec v$ par $-\vec v$ remplace l'angle par son supplémentaire, dont le cosinus est l'opposé. Donc $\vec u\cdot(-\vec v)=-\vec u\cdot\vec v$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : si $\vec u\cdot\vec v=0$ avec $\vec u$ et $\vec v$ non nuls, alors les vecteurs sont orthogonaux, mais ils ne sont pas égaux pour autant. Par exemple, $\vec u=(1\,;0)$ et $\vec v=(0\,;1)$ vérifient $\vec u\cdot\vec v=0$ et $\vec u\neq\vec v$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=\vec v\cdot\vec u$. », B : « Le signe de $\vec u\cdot\vec v$ ne dit rien sur la longueur des vecteurs. » et C : « $\vec u\cdot(-\vec v)=-\vec u\cdot\vec v$. ».`,
    r`**Étape 1 — Appliquer la définition.**
On a $\vec v\cdot\vec u=\|\vec v\|\,\|\vec u\|\cos(\vec v,\vec u)=5\times3\times\cos\frac{2\pi}{3}$.

**Étape 2 — Calculer.**
Comme $\cos\frac{2\pi}{3}=-\frac12$, on obtient $\vec v\cdot\vec u=15\times\left(-\frac12\right)=-7.5$.

**Étape 3 — Vérifier par symétrie.**
On a aussi $\vec u\cdot\vec v=3\times5\times\left(-\frac12\right)=-7.5$. Les deux produits sont égaux, comme l'exige la symétrie.

> **Conclusion.** La valeur est $\boxed{-7.5}$.`,
    r`**Étape 1 — Appliquer la définition.**
On a $\vec v\cdot\vec u=\|\vec v\|\,\|\vec u\|\cos(\vec v,\vec u)=4\times4\times\cos\frac{\pi}{3}$.

**Étape 2 — Calculer.**
On obtient $\vec v\cdot\vec u=16\times\frac12=8$.

**Étape 3 — Vérifier par symétrie.**
On a aussi $\vec u\cdot\vec v=4\times4\times\frac12=8$. Les deux produits sont égaux, comme l'exige la symétrie. De plus, l'angle $\frac{\pi}{3}$ est aigu, donc le résultat positif $8$ est cohérent avec le signe attendu.

> **Conclusion.** La valeur est $\boxed{8}$.`,
    r`**Étape 1 — Relier le signe à l'angle.**
On a $\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\times AC\times\cos\widehat{BAC}$. Les longueurs $AB$ et $AC$ sont strictement positives, donc le signe du produit scalaire est celui de $\cos\widehat{BAC}$.

**Étape 2 — Exploiter la donnée.**
Ici $\overrightarrow{AB}\cdot\overrightarrow{AC}=-6<0$, donc $\cos\widehat{BAC}<0$. Dans $[0;\pi]$, cela signifie $\frac{\pi}{2}<\widehat{BAC}\le\pi$.

**Étape 3 — Conclure.**
L'angle $\widehat{BAC}$ est donc obtus. La symétrie du produit scalaire n'intervient pas ici : c'est le signe qui donne l'information.

> **Conclusion.** L'angle $\widehat{BAC}$ est « obtus ».`,
  ],
  "1re-produit-scalaire-p2-s0": [
    r`**Étape 1 — Écrire le développement de la somme.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Remplacer les données.**
Ici $\|\vec u\|=4$, $\|\vec v\|=2$ et $\vec u\cdot\vec v=3$. Donc $\|\vec u+\vec v\|^2=4^2+2\times 3+2^2$.

**Étape 3 — Calculer.**
On obtient $16+6+4=26$. Le carré de la norme est bien positif.

> **Conclusion.** La valeur cherchée est $\boxed{26}$.`,
    r`**Étape 1 — Développer le carré de la norme.**
On écrit $\|\vec u+\vec v\|^2=(\vec u+\vec v)\cdot(\vec u+\vec v)$.

**Étape 2 — Développer par distributivité.**
On obtient $\vec u\cdot\vec u+2\,\vec u\cdot\vec v+\vec v\cdot\vec v$, car $\vec u\cdot\vec v=\vec v\cdot\vec u$. Or $\vec u\cdot\vec u=\|\vec u\|^2$ et $\vec v\cdot\vec v=\|\vec v\|^2$.

**Étape 3 — Choisir la proposition.**
La formule exacte est donc $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$ ».`,
    r`**Étape 1 — Revenir à la définition.**
Pour tout vecteur $\vec u$, on a $\vec u\cdot\vec u=\|\vec u\|\times\|\vec u\|\times\cos 0=\|\vec u\|^2$.

**Étape 2 — Interpréter le signe.**
Un carré de nombre réel est toujours positif ou nul, donc $\vec u\cdot\vec u=\|\vec u\|^2\ge 0$. Cette quantité s'annule uniquement lorsque $\|\vec u\|=0$, c'est-à-dire lorsque $\vec u=\vec 0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour tout vecteur $\vec u$.

> **Conclusion.** La réponse est « vrai » : pour tout vecteur $\vec u$, $\vec u\cdot\vec u=\|\vec u\|^2$.`,
    r`**Étape 1 — Valider A et B.**
A est vraie : le produit scalaire de $\vec u$ par lui-même vaut $\|\vec u\|^2$. B est vraie : c'est un carré de norme, donc il est positif ou nul.

**Étape 2 — Valider C et réfuter D.**
En développant $(\vec u+\vec v)\cdot(\vec u+\vec v)$, on obtient $\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$ : C est vraie. Pour la différence, le terme croisé est $-2\,\vec u\cdot\vec v$, donc D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout vecteur $\vec u$, $\vec u\cdot\vec u=\|\vec u\|^2$. », la proposition B : « Pour tout vecteur $\vec u$, $\|\vec u\|^2\ge 0$. » et la proposition C : « Pour tout vecteur $\vec u$ et tout vecteur $\vec v$, $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$. ».`,
    r`**Étape 1 — Écrire le développement de la différence.**
On sait que $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Remplacer les valeurs.**
Avec $\|\vec u\|=5$, $\|\vec v\|=1$ et $\vec u\cdot\vec v=-2$, on obtient $\|\vec u-\vec v\|^2=5^2-2\times(-2)+1^2$.

**Étape 3 — Calculer.**
On a $25+4+1=30$. Le signe négatif du produit scalaire rend le terme croisé positif.

> **Conclusion.** La valeur cherchée est $\boxed{30}$.`,
    r`**Étape 1 — Écrire l'égalité donnée.**
La formule de développement donne $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Isoler le terme croisé.**
En remplaçant les normes connues, on obtient $41=3^2+2\,\vec u\cdot\vec v+4^2$, soit $41=25+2\,\vec u\cdot\vec v$.

**Étape 3 — Résoudre.**
On a donc $2\,\vec u\cdot\vec v=16$, d'où $\vec u\cdot\vec v=8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser le carré scalaire.**
Pour tout vecteur $\vec u$, on a $\vec u\cdot\vec u=\|\vec u\|^2$. L'égalité $\vec u\cdot\vec u=0$ équivaut donc à $\|\vec u\|^2=0$.

**Étape 2 — Lier norme et vecteur nul.**
Une norme est un nombre positif ou nul. Ainsi $\|\vec u\|^2=0$ équivaut à $\|\vec u\|=0$, ce qui signifie que le vecteur $\vec u$ est le vecteur nul $\vec 0$.

**Étape 3 — Conclure.**
L'équivalence proposée est vraie pour tout vecteur $\vec u$.

> **Conclusion.** La réponse est « vrai » : $\vec u\cdot\vec u=0$ si et seulement si $\vec u=\vec 0$.`,
    r`**Étape 1 — Appliquer la formule.**
On a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Remplacer les données.**
Avec $\|\vec u\|=2$, $\|\vec v\|=5$ et $\vec u\cdot\vec v=-3$, on obtient $\|\vec u+\vec v\|^2=2^2+2\times(-3)+5^2$.

**Étape 3 — Calculer et choisir.**
On trouve $4-6+25=23$, ce qui correspond à la proposition D. Les autres valeurs viendraient d'une erreur de signe ou de coefficient.

> **Conclusion.** La bonne réponse est la proposition D : « $23$ ».`,
    r`**Étape 1 — Calculer le carré de la somme.**
On a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2=2^2+2\times 1+3^2=4+2+9=15$. L'affirmation A est vraie.

**Étape 2 — Calculer le carré de la différence.**
On obtient $\|\vec u-\vec v\|^2=2^2-2\times 1+3^2=4-2+9=11$, et non $13$. L'affirmation B est fausse.

**Étape 3 — Comparer les deux carrés.**
La différence vaut $15-11=4=4\,\vec u\cdot\vec v$ : C est vraie. La somme vaut $15+11=26=2(4+9)$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\|\vec u+\vec v\|^2=15$. », la proposition C : « $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4$. » et la proposition D : « $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=26$. ».`,
    r`**Étape 1 — Écrire le développement.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Remplacer les données.**
On sait que $\|\vec u\|=6$, $\|\vec v\|=2$ et $\|\vec u-\vec v\|^2=40$. Donc $40=36-2\,\vec u\cdot\vec v+4$.

**Étape 3 — Résoudre et choisir.**
On obtient $40=40-2\,\vec u\cdot\vec v$, donc $2\,\vec u\cdot\vec v=0$ et $\vec u\cdot\vec v=0$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Trouver le produit scalaire.**
La formule de la somme donne $49=3^2+2\,\vec u\cdot\vec v+5^2$, soit $49=34+2\,\vec u\cdot\vec v$. Donc $2\,\vec u\cdot\vec v=15$.

**Étape 2 — Écrire le carré de la différence.**
On a $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2=9-15+25$.

**Étape 3 — Calculer et choisir.**
On obtient $19$, ce qui correspond à la proposition C. Les autres valeurs ne respectent pas le signe du terme croisé.

> **Conclusion.** La bonne réponse est la proposition C : « $19$ ».`,
    r`**Étape 1 — Développer chacun des deux carrés.**
On a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$ et $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Soustraire les deux égalités.**
En retranchant la seconde de la première, les termes en $\|\vec u\|^2$ et $\|\vec v\|^2$ s'annulent. Il reste $2\,\vec u\cdot\vec v-(-2\,\vec u\cdot\vec v)=4\,\vec u\cdot\vec v$.

**Étape 3 — Conclure et vérifier.**
L'égalité est vraie pour tous vecteurs $\vec u$ et $\vec v$. Avec par exemple $\|\vec u\|=1$, $\|\vec v\|=1$ et $\vec u\cdot\vec v=0$, les deux carrés valent $2$ et leur différence est nulle, comme $4\,\vec u\cdot\vec v$.

> **Conclusion.** La réponse est « vrai » : pour tous vecteurs $\vec u$ et $\vec v$, $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$.`,
    r`**Étape 1 — Calculer le produit scalaire.**
La formule de la somme donne $25=4^2+2\,\vec u\cdot\vec v+3^2$, soit $25=25+2\,\vec u\cdot\vec v$. Ainsi $2\,\vec u\cdot\vec v=0$, donc $\vec u\cdot\vec v=0$.

**Étape 2 — Calculer le carré de la différence.**
On a $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2=16-0+9$.

**Étape 3 — Conclure.**
On obtient $25$. Les vecteurs sont orthogonaux, donc la somme et la différence ont la même norme.

> **Conclusion.** La valeur cherchée est $\boxed{25}$.`,
    r`**Étape 1 — Valider A et B.**
En soustrayant les développements de $\|\vec u+\vec v\|^2$ et de $\|\vec u-\vec v\|^2$, on obtient $4\,\vec u\cdot\vec v$ : A est vraie. En les additionnant, on obtient $2(\|\vec u\|^2+\|\vec v\|^2)$ : B est vraie.

**Étape 2 — Valider C.**
La différence des deux carrés vaut $4\,\vec u\cdot\vec v$. Elle est nulle si et seulement si $\vec u\cdot\vec v=0$, ce qui équivaut à l'égalité des deux carrés : C est vraie.

**Étape 3 — Réfuter D.**
En développant $\|\vec u+\vec v\|^2$, on trouve $\|\vec u\|^2+\|\vec v\|^2+2\,\vec u\cdot\vec v$. Cela n'est égal à $\|\vec u\|^2+\|\vec v\|^2$ que lorsque $\vec u\cdot\vec v=0$, pas pour tous les vecteurs. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$. », la proposition B : « $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$. » et la proposition C : « $\|\vec u+\vec v\|^2=\|\vec u-\vec v\|^2$ si et seulement si $\vec u\cdot\vec v=0$. ».`,
    r`**Étape 1 — Utiliser la différence des carrés.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$.

**Étape 2 — Remplacer la valeur du produit scalaire.**
Ici $\vec u\cdot\vec v=-4$. Donc l'expression vaut $4\times(-4)$.

**Étape 3 — Calculer.**
On obtient $-16$. Le résultat est négatif car le produit scalaire donné est négatif.

> **Conclusion.** La valeur cherchée est $\boxed{-16}$.`,
    r`**Étape 1 — Trouver le produit scalaire.**
La formule de la somme donne $19=2^2+2\,\vec u\cdot\vec v+3^2$, soit $19=13+2\,\vec u\cdot\vec v$. Donc $2\,\vec u\cdot\vec v=6$.

**Étape 2 — Calculer le carré de la différence.**
On a $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2=4-6+9$.

**Étape 3 — Calculer et choisir.**
On obtient $7$, ce qui correspond à la proposition A. Les autres valeurs proviendraient d'un mauvais signe dans le développement.

> **Conclusion.** La bonne réponse est la proposition A : « $7$ ».`,
    r`**Étape 1 — Développer la condition donnée.**
L'égalité $\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$ devient, après développement, $\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$.

**Étape 2 — Simplifier.**
En retirant $\|\vec u\|^2+\|\vec v\|^2$ des deux côtés, on obtient $2\,\vec u\cdot\vec v=0$, donc $\vec u\cdot\vec v=0$.

**Étape 3 — Réfuter l'affirmation.**
L'hypothèse donne $\vec u\cdot\vec v=0$, et non $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|$. Par exemple, avec deux vecteurs non nuls orthogonaux, le produit scalaire est $0$ alors que le produit des normes est strictement positif. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : l'égalité $\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$ donne $\vec u\cdot\vec v=0$, et non $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|$.`,
    r`**Étape 1 — Trouver le produit scalaire.**
La formule de la différence donne $37=5^2-2\,\vec u\cdot\vec v+2^2$, soit $37=29-2\,\vec u\cdot\vec v$. Donc $2\,\vec u\cdot\vec v=-8$, c'est-à-dire $\vec u\cdot\vec v=-4$.

**Étape 2 — Calculer le carré de la somme.**
On a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2=25+2\times(-4)+4$.

**Étape 3 — Conclure.**
On obtient $25-8+4=21$. Le carré de la somme est bien positif.

> **Conclusion.** La valeur cherchée est $\boxed{21}$.`,
    r`**Étape 1 — Trouver le produit scalaire.**
On sait que $\|\vec u+\vec v\|^2=21$. La formule de développement donne $21=1^2+2\,\vec u\cdot\vec v+4^2$, soit $21=17+2\,\vec u\cdot\vec v$. Donc $2\,\vec u\cdot\vec v=4$.

**Étape 2 — Calculer le carré de la différence.**
On a $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2=1-4+16$.

**Étape 3 — Calculer et choisir.**
On obtient $13$, ce qui correspond à la proposition C. Les autres valeurs ne respectent pas cette soustraction.

> **Conclusion.** La bonne réponse est la proposition C : « $13$ ».`,
    r`**Étape 1 — Écrire le développement.**
On a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Remplacer les données.**
Avec $\|\vec u\|=6$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|^2=68$, on obtient $68=6^2+2\,\vec u\cdot\vec v+4^2$, soit $68=52+2\,\vec u\cdot\vec v$.

**Étape 3 — Résoudre.**
On en déduit $2\,\vec u\cdot\vec v=16$, donc $\vec u\cdot\vec v=8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
  ],
  "1re-produit-scalaire-p2-s1": [
    r`**Étape 1 — Isoler le produit scalaire.**
En développant $\|\vec u+\vec v\|^2$, on obtient $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$. Donc $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$.

**Étape 2 — Remplacer les données.**
On sait que $\|\vec u\|=3$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|^2=37$. Ainsi $\vec u\cdot\vec v=\frac12(37-3^2-4^2)$.

**Étape 3 — Calculer.**
On obtient $\frac12(37-9-16)=\frac12\times 12=6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Développer la somme.**
La formule $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$ permet d'isoler $2\,\vec u\cdot\vec v$.

**Étape 2 — Diviser par 2.**
On obtient $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$. Les deux normes au carré se soustraient.

**Étape 3 — Choisir la proposition.**
Seule la proposition B reproduit cette identité avec les bons signes et le facteur $\frac12$. Les autres additionnent les normes ou oublient un signe.

> **Conclusion.** La bonne réponse est la proposition B : « $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$ ».`,
    r`**Étape 1 — Développer les deux carrés.**
On a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$ et $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Soustraire.**
En retranchant la seconde égalité de la première, on obtient $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$.

**Étape 3 — Diviser par 4.**
On retrouve $\vec u\cdot\vec v=\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)$, pour tous vecteurs $\vec u$ et $\vec v$.

> **Conclusion.** La réponse est « vrai » : $\vec u\cdot\vec v=\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)$.`,
    r`**Étape 1 — Valider A.**
En développant $\|\vec u+\vec v\|^2$ et en isolant $\vec u\cdot\vec v$, on obtient $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$ : A est vraie.

**Étape 2 — Valider B et C.**
En développant $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$, on isole $\vec u\cdot\vec v=\frac12\left(\|\vec u\|^2+\|\vec v\|^2-\|\vec u-\vec v\|^2\right)$ : B est vraie. En soustrayant les deux développements, on obtient la formule $\vec u\cdot\vec v=\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)$ : C est vraie.

**Étape 3 — Réfuter D.**
En additionnant les deux carrés, on obtient $2(\|\vec u\|^2+\|\vec v\|^2)$, sans produit scalaire. L'expression proposée en D ne donne donc pas $\vec u\cdot\vec v$ en général : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$. », la proposition B : « $\vec u\cdot\vec v=\frac12\left(\|\vec u\|^2+\|\vec v\|^2-\|\vec u-\vec v\|^2\right)$. » et la proposition C : « $\vec u\cdot\vec v=\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)$. ».`,
    r`**Étape 1 — Développer la différence.**
On sait que $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$. On isole ainsi $\vec u\cdot\vec v=\frac12\left(\|\vec u\|^2+\|\vec v\|^2-\|\vec u-\vec v\|^2\right)$.

**Étape 2 — Remplacer les valeurs.**
Avec $\|\vec u\|=5$, $\|\vec v\|=2$ et $\|\vec u-\vec v\|^2=21$, on obtient $\vec u\cdot\vec v=\frac12(25+4-21)$.

**Étape 3 — Calculer.**
On trouve $\frac12\times 8=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Écrire la formule de polarisation.**
En développant $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$, on obtient $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$. Cette formule permet d'isoler le produit scalaire sans utiliser d'angle.

**Étape 2 — Remplacer les données.**
Ici $\|\vec u\|=2$, $\|\vec v\|=3$ et $\|\vec u+\vec v\|^2=19$. Donc $\vec u\cdot\vec v=\frac12(19-2^2-3^2)$, soit $\vec u\cdot\vec v=\frac12(19-4-9)$.

**Étape 3 — Calculer.**
La parenthèse vaut $19-13=6$, donc $\vec u\cdot\vec v=\frac12\times 6=3$. Le résultat est positif, ce qui est cohérent avec le fait que $\|\vec u+\vec v\|^2$ dépasse $2^2+3^2=13$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer le carré de la somme.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Établir l'équivalence.**
L'égalité $\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$ équivaut donc à $2\,\vec u\cdot\vec v=0$, c'est-à-dire à $\vec u\cdot\vec v=0$.

**Étape 3 — Conclure.**
L'équivalence est vraie pour tous vecteurs $\vec u$ et $\vec v$. Elle traduit le fait que la somme et la différence ont alors le même carré de norme.

> **Conclusion.** La réponse est « vrai » : $\vec u\cdot\vec v=0$ si et seulement si $\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$.`,
    r`**Étape 1 — Appliquer la formule.**
On a $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$.

**Étape 2 — Remplacer les valeurs.**
Avec $\|\vec u\|=1$, $\|\vec v\|=4$ et $\|\vec u+\vec v\|^2=21$, on obtient $\vec u\cdot\vec v=\frac12(21-1^2-4^2)$.

**Étape 3 — Calculer et choisir.**
On trouve $\frac12(21-1-16)=\frac12\times 4=2$, ce qui correspond à la proposition D. Les autres valeurs correspondent à des erreurs de calcul.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Valider A.**
On a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2=2^2+2\times(-3)+5^2=4-6+25=23$. A est vraie.

**Étape 2 — Valider B.**
De même, $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2=4+6+25=35$. B est vraie.

**Étape 3 — Valider C et réfuter D.**
La polarisation par différence donne $\frac14(23-35)=\frac14\times(-12)=-3$, égal à $\vec u\cdot\vec v$ : C est vraie. En revanche, $23+35=58\neq 52$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\|\vec u+\vec v\|^2=23$. », la proposition B : « $\|\vec u-\vec v\|^2=35$. » et la proposition C : « $\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)=-3$. ».`,
    r`**Étape 1 — Utiliser la polarisation.**
On sait que $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$.

**Étape 2 — Remplacer les données.**
Avec $\|\vec u\|=3$, $\|\vec v\|=1$ et $\|\vec u+\vec v\|^2=16$, on obtient $\vec u\cdot\vec v=\frac12(16-3^2-1^2)$.

**Étape 3 — Calculer et choisir.**
On obtient $\frac12(16-9-1)=\frac12\times 6=3$, qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Utiliser la formule par différence.**
On a $\vec u\cdot\vec v=\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)$.

**Étape 2 — Remplacer les données.**
Ici $\|\vec u+\vec v\|^2=45$ et $\|\vec u-\vec v\|^2=17$. Donc $\vec u\cdot\vec v=\frac14(45-17)$.

**Étape 3 — Calculer et choisir.**
On obtient $\frac14\times 28=7$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Rappeler l'origine de la formule.**
En développant $\|\vec u+\vec v\|^2$, on obtient $\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Isoler le produit scalaire.**
On en déduit $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$. Cette formule ne fait intervenir que des carrés de normes.

**Étape 3 — Conclure.**
Pour calculer $\vec u\cdot\vec v$, il suffit donc de connaître les trois longueurs $\|\vec u\|$, $\|\vec v\|$ et $\|\vec u+\vec v\|$. Aucune mesure d'angle n'est nécessaire.

> **Conclusion.** La réponse est « vrai » : l'identité de polarisation permet de calculer $\vec u\cdot\vec v$ sans connaître la mesure de l'angle.`,
    r`**Étape 1 — Développer la différence.**
On a $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Isoler le double produit scalaire.**
En remplaçant par $\|\vec u\|=4$, $\|\vec v\|=3$ et $\|\vec u-\vec v\|^2=13$, on obtient $13=16-2\,\vec u\cdot\vec v+9$, soit $13=25-2\,\vec u\cdot\vec v$.

**Étape 3 — Résoudre.**
Ainsi $2\,\vec u\cdot\vec v=25-13=12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Valider A et B.**
On calcule $\|\vec u+\vec v\|^2=1^2+2\times(-1)+2^2=1-2+4=3$ : A est vraie. De même, $\|\vec u-\vec v\|^2=1^2-2\times(-1)+2^2=1+2+4=7$ : B est vraie.

**Étape 2 — Valider C.**
La polarisation par la somme donne $\frac12(3-1-4)=\frac12\times(-2)=-1$, ce qui est bien $\vec u\cdot\vec v$. C est vraie.

**Étape 3 — Réfuter D.**
La polarisation par différence donne $\frac14(3-7)=\frac14\times(-4)=-1$, et non $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\|\vec u+\vec v\|^2=3$. », la proposition B : « $\|\vec u-\vec v\|^2=7$. » et la proposition C : « $\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)=-1$. ».`,
    r`**Étape 1 — Additionner les deux développements.**
En ajoutant $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$ et $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$, les termes croisés s'annulent.

**Étape 2 — Exprimer la somme des carrés des normes.**
On obtient $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$. Donc $\|\vec u\|^2+\|\vec v\|^2=\frac12\left(\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2\right)$.

**Étape 3 — Remplacer les données.**
On trouve $\frac12(50+18)=\frac12\times 68=34$.

> **Conclusion.** La valeur cherchée est $\boxed{34}$.`,
    r`**Étape 1 — Développer la somme.**
La formule de développement donne $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$. En retirant $\|\vec u\|^2$ et $\|\vec v\|^2$, on obtient $\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2=2\,\vec u\cdot\vec v$.

**Étape 2 — Remplacer les données.**
Ici $\|\vec u\|=2$, $\|\vec v\|=5$ et $\vec u\cdot\vec v=4$. L'expression vaut donc $2\times 4$, sans intervention des normes dans le calcul final.

**Étape 3 — Calculer et choisir.**
On obtient $8$, ce qui correspond à la proposition B. Les valeurs $4$ et $16$ viendraient d'un facteur $1$ ou $4$ au lieu de $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Développer les deux carrés.**
On a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$ et $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Soustraire.**
En retranchant, on obtient $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$, et non $2\,\vec u\cdot\vec v$.

**Étape 3 — Conclure.**
L'égalité proposée oublie un facteur $2$ : elle est fausse. Par exemple, avec $\vec u=\vec v$, le membre de gauche vaut $4\|\vec u\|^2$ alors que $2\,\vec u\cdot\vec v=2\|\vec u\|^2$.

> **Conclusion.** La réponse est « faux » : on a $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$, et non $2\,\vec u\cdot\vec v$.`,
    r`**Étape 1 — Utiliser la polarisation par différence.**
On a $\vec u\cdot\vec v=\frac14\left(\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2\right)$.

**Étape 2 — Remplacer les données.**
Ici $\|\vec u+\vec v\|^2=61$ et $\|\vec u-\vec v\|^2=13$. Donc $\vec u\cdot\vec v=\frac14(61-13)$.

**Étape 3 — Calculer.**
On obtient $\frac14\times 48=12$. Le résultat est positif, cohérent avec le fait que le carré de la somme dépasse celui de la différence.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Utiliser la différence des carrés.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$.

**Étape 2 — Remplacer le produit scalaire.**
Ici $\vec u\cdot\vec v=-2$, donc l'expression vaut $4\times(-2)$.

**Étape 3 — Calculer et choisir.**
On obtient $-8$, ce qui correspond à la proposition D. Les propositions positives correspondent à une erreur de signe.

> **Conclusion.** La bonne réponse est la proposition D : « $-8$ ».`,
    r`**Étape 1 — Écrire le développement de la somme.**
En développant le carré scalaire, on a $\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2+2\,\vec u\cdot\vec v$. Le terme croisé fait intervenir le double du produit scalaire.

**Étape 2 — Remplacer les données.**
On sait que $\|\vec u\|^2+\|\vec v\|^2=41$ et $\vec u\cdot\vec v=5$. Donc $\|\vec u+\vec v\|^2=41+2\times 5$, soit $\|\vec u+\vec v\|^2=41+10$.

**Étape 3 — Calculer.**
On obtient $51$. Le résultat est supérieur à $41$, ce qui est cohérent puisque le produit scalaire est positif.

> **Conclusion.** La valeur cherchée est $\boxed{51}$.`,
  ],
  "1re-produit-scalaire-p2-s2": [
    r`**Étape 1 — Énoncer l'identité du parallélogramme.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Remplacer les normes.**
Ici $\|\vec u\|=2$ et $\|\vec v\|=3$, donc l'expression vaut $2(2^2+3^2)$.

**Étape 3 — Calculer.**
On obtient $2(4+9)=2\times 13=26$. La somme des carrés des diagonales est bien positive.

> **Conclusion.** La valeur cherchée est $\boxed{26}$.`,
    r`**Étape 1 — Additionner les développements.**
On a $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$ et $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Simplifier.**
En additionnant, les termes $2\,\vec u\cdot\vec v$ et $-2\,\vec u\cdot\vec v$ s'annulent. Il reste $2\|\vec u\|^2+2\|\vec v\|^2$.

**Étape 3 — Choisir la proposition.**
On obtient $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$, ce qui correspond à la proposition B. Les autres propositions oublient le facteur $2$ ou soustraient les normes.

> **Conclusion.** La bonne réponse est la proposition B : « $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$ ».`,
    r`**Étape 1 — Développer chaque carré.**
On écrit $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$ et $\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$.

**Étape 2 — Additionner.**
La somme vaut $2\|\vec u\|^2+2\|\vec v\|^2$, car les doubles produits scalaires s'annulent.

**Étape 3 — Conclure.**
On retrouve $2(\|\vec u\|^2+\|\vec v\|^2)$ pour tous vecteurs $\vec u$ et $\vec v$. L'égalité est vraie.

> **Conclusion.** La réponse est « vrai » : pour tous vecteurs $\vec u$ et $\vec v$, $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.`,
    r`**Étape 1 — Valider A et B.**
L'identité du parallélogramme, obtenue en additionnant les développements des deux carrés, est $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$ : A est vraie. Dans un parallélogramme construit sur $\vec u$ et $\vec v$, les diagonales sont portées par $\vec u+\vec v$ et $\vec u-\vec v$, tandis que les quatre côtés ont pour longueurs $\|\vec u\|$, $\|\vec v\|$, $\|\vec u\|$ et $\|\vec v\|$. La somme des carrés des diagonales égale donc $2\|\vec u\|^2+2\|\vec v\|^2$, soit la somme des carrés des quatre côtés : B est vraie.

**Étape 2 — Réfuter C.**
Le membre de gauche vaut $2(\|\vec u\|^2+\|\vec v\|^2)$, et non $2(\|\vec u\|-\|\vec v\|)^2$, qui développe $2\|\vec u\|^2-4\|\vec u\|\,\|\vec v\|+2\|\vec v\|^2$. C est fausse.

**Étape 3 — Valider D.**
Si $\|\vec u\|=\|\vec v\|$, alors $\|\vec u\|^2+\|\vec v\|^2=2\|\vec u\|^2$. En multipliant par $2$, on obtient $4\|\vec u\|^2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$. », la proposition B : « Dans un parallélogramme, la somme des carrés des diagonales est égale à la somme des carrés des quatre côtés. » et la proposition D : « Si $\|\vec u\|=\|\vec v\|$, alors $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=4\|\vec u\|^2$. ».`,
    r`**Étape 1 — Écrire l'identité.**
En additionnant les développements de $\|\vec u+\vec v\|^2$ et de $\|\vec u-\vec v\|^2$, les termes croisés s'annulent. On obtient $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Remplacer les normes.**
Avec $\|\vec u\|=4$ et $\|\vec v\|=1$, l'expression vaut $2(4^2+1^2)$, soit $2(16+1)$.

**Étape 3 — Calculer.**
On trouve $2\times 17=34$. La somme est bien positive et supérieure à chacune des normes au carré.

> **Conclusion.** La valeur cherchée est $\boxed{34}$.`,
    r`**Étape 1 — Écrire l'identité du parallélogramme.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Isoler le carré de la différence.**
On sait que $\|\vec u\|=3$, $\|\vec v\|=2$ et $\|\vec u+\vec v\|^2=19$. Donc $19+\|\vec u-\vec v\|^2=2(3^2+2^2)$.

**Étape 3 — Résoudre.**
Le membre de droite vaut $2(9+4)=26$. Ainsi $\|\vec u-\vec v\|^2=26-19=7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Donner l'identité correcte.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Tester l'égalité proposée.**
L'énoncé affirme que cette somme vaut $2\|\vec u+\vec v\|^2$. Or $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$, qui dépend du produit scalaire, contrairement à la somme des deux carrés.

**Étape 3 — Donner un contre-exemple.**
Prenons $\|\vec u\|=\|\vec v\|=1$ et $\vec u=\vec v$. Alors $\|\vec u+\vec v\|^2=4$ et le membre de droite proposé vaut $8$. Le membre de gauche vaut $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=4+0=4$. L'égalité est donc fausse.

> **Conclusion.** La réponse est « faux » : on a $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$, et non $2\|\vec u+\vec v\|^2$.`,
    r`**Étape 1 — Calculer la somme des carrés.**
L'identité du parallélogramme donne $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Remplacer les normes.**
Avec $\|\vec u\|=5$ et $\|\vec v\|=2$, la somme vaut $2(5^2+2^2)=2(25+4)=58$.

**Étape 3 — Isoler le carré de la différence.**
On sait que $\|\vec u+\vec v\|^2=45$, donc $\|\vec u-\vec v\|^2=58-45=13$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $13$ ».`,
    r`**Étape 1 — Valider A.**
Avec $\|\vec u\|=1$ et $\|\vec v\|=3$, l'identité du parallélogramme donne $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(1^2+3^2)=2\times 10=20$. A est vraie.

**Étape 2 — Valider B et C.**
Si $\vec u\cdot\vec v=0$, alors $\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2=1+9=10$ : B est vraie. De même, $\|\vec u-\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2=10$ : C est vraie.

**Étape 3 — Réfuter D.**
En soustrayant les développements, on obtient $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$, et non $2\,\vec u\cdot\vec v$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=20$. », la proposition B : « Si $\vec u\cdot\vec v=0$, alors $\|\vec u+\vec v\|^2=10$. » et la proposition C : « Si $\vec u\cdot\vec v=0$, alors $\|\vec u-\vec v\|^2=10$. ».`,
    r`**Étape 1 — Relier les diagonales aux vecteurs.**
Dans le parallélogramme construit sur $\vec u$ et $\vec v$, les diagonales sont portées par $\vec u+\vec v$ et $\vec u-\vec v$.

**Étape 2 — Appliquer l'identité du parallélogramme.**
La somme des carrés des diagonales vaut $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 3 — Calculer.**
Avec $\|\vec u\|=4$ et $\|\vec v\|=3$, on obtient $2(4^2+3^2)=2(16+9)=2\times 25=50$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $50$ ».`,
    r`**Étape 1 — Écrire l'identité.**
On sait que $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Remplacer les données.**
Ici $\|\vec u+\vec v\|^2=32$ et $\|\vec u-\vec v\|^2=18$. Donc $2(\|\vec u\|^2+\|\vec v\|^2)=32+18=50$.

**Étape 3 — Diviser par 2 et choisir.**
On obtient $\|\vec u\|^2+\|\vec v\|^2=25$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $25$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Remplacer les normes.**
Avec $\|\vec u\|=2$ et $\|\vec v\|=3$, on obtient $2(2^2+3^2)=2(4+9)$.

**Étape 3 — Calculer.**
On trouve $2\times 13=26$. L'égalité proposée est donc vraie.

> **Conclusion.** La réponse est « vrai » : si $\|\vec u\|=2$ et $\|\vec v\|=3$, alors $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=26$.`,
    r`**Étape 1 — Calculer la somme totale.**
L'identité du parallélogramme donne $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Remplacer les normes.**
Avec $\|\vec u\|=6$ et $\|\vec v\|=4$, cette somme vaut $2(6^2+4^2)=2(36+16)=2\times 52=104$.

**Étape 3 — Isoler le carré de la somme.**
On sait que $\|\vec u-\vec v\|^2=32$, donc $\|\vec u+\vec v\|^2=104-32=72$.

> **Conclusion.** La valeur cherchée est $\boxed{72}$.`,
    r`**Étape 1 — Valider A et réfuter B.**
L'identité du parallélogramme donne $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)=40+24=64$. Donc $\|\vec u\|^2+\|\vec v\|^2=64\div 2=32$ : A est vraie, B est fausse.

**Étape 2 — Valider C.**
En soustrayant les développements, on a $\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=4\,\vec u\cdot\vec v$. Ici cela donne $4\,\vec u\cdot\vec v=40-24=16$ : C est vraie.

**Étape 3 — Valider D.**
En divisant $4\,\vec u\cdot\vec v=16$ par $4$, on obtient $\vec u\cdot\vec v=4$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\|\vec u\|^2+\|\vec v\|^2=32$. », la proposition C : « $4\,\vec u\cdot\vec v=16$. » et la proposition D : « $\vec u\cdot\vec v=4$. ».`,
    r`**Étape 1 — Calculer la somme des carrés.**
L'identité du parallélogramme donne $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$. Cette somme ne dépend pas du produit scalaire.

**Étape 2 — Remplacer les normes.**
Avec $\|\vec u\|=1$ et $\|\vec v\|=4$, on obtient $2(1^2+4^2)=2(1+16)=2\times 17=34$.

**Étape 3 — Isoler le carré de la différence.**
Comme $\|\vec u+\vec v\|^2=27$, on retranche : $\|\vec u-\vec v\|^2=34-27=7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Calculer la somme des carrés.**
L'identité du parallélogramme donne $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Remplacer les normes.**
Avec $\|\vec u\|=3$ et $\|\vec v\|=4$, la somme vaut $2(3^2+4^2)=2(9+16)=2\times 25=50$.

**Étape 3 — Isoler le carré de la somme.**
On sait que $\|\vec u-\vec v\|^2=41$, donc $\|\vec u+\vec v\|^2=50-41=9$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $9$ ».`,
    r`**Étape 1 — Rappeler l'identité.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Isoler l'inconnue.**
En retranchant $\|\vec u-\vec v\|^2$ des deux côtés, on obtient $\|\vec u+\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)-\|\vec u-\vec v\|^2$.

**Étape 3 — Conclure.**
Connaître $\|\vec u\|$, $\|\vec v\|$ et $\|\vec u-\vec v\|$ suffit donc pour calculer $\|\vec u+\vec v\|^2$, sans connaître le produit scalaire ni l'angle. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : l'identité du parallélogramme permet de calculer $\|\vec u+\vec v\|^2$ à partir de $\|\vec u\|$, $\|\vec v\|$ et $\|\vec u-\vec v\|$.`,
    r`**Étape 1 — Calculer la somme des carrés.**
On sait que $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Remplacer les normes.**
Avec $\|\vec u\|=5$ et $\|\vec v\|=3$, la somme vaut $2(5^2+3^2)=2(25+9)=2\times 34=68$.

**Étape 3 — Isoler le carré de la différence.**
Comme $\|\vec u+\vec v\|^2=52$, on obtient $\|\vec u-\vec v\|^2=68-52=16$.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
    r`**Étape 1 — Calculer la somme des carrés.**
L'identité du parallélogramme donne $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$.

**Étape 2 — Remplacer les normes.**
Avec $\|\vec u\|=5$ et $\|\vec v\|=1$, la somme vaut $2(5^2+1^2)=2(25+1)=52$.

**Étape 3 — Isoler le carré de la différence.**
On sait que $\|\vec u+\vec v\|^2=32$, donc $\|\vec u-\vec v\|^2=52-32=20$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $20$ ».`,
    r`**Étape 1 — Utiliser l'identité du parallélogramme.**
On a $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2(\|\vec u\|^2+\|\vec v\|^2)$. Avec $\|\vec u\|=2$ et $\|\vec v\|=4$, le membre de droite vaut $2(2^2+4^2)=2(4+16)=40$.

**Étape 2 — Trouver le carré de la différence.**
Comme $\|\vec u+\vec v\|^2=36$, on obtient $\|\vec u-\vec v\|^2=40-36=4$.

**Étape 3 — Isoler le produit scalaire.**
La différence des développements donne $4\,\vec u\cdot\vec v=\|\vec u+\vec v\|^2-\|\vec u-\vec v\|^2=36-4=32$. Donc $\vec u\cdot\vec v=8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
  ],
  "1re-produit-scalaire-p3-s0": [
    r`**Étape 1 — Appliquer la formule analytique.**
Dans un repère orthonormé, si $\vec u(x;y)$ et $\vec v(x';y')$, alors $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Remplacer les coordonnées.**
Ici $\vec u(3;4)$ et $\vec v(2;-1)$, donc $\vec u\cdot\vec v=3\times 2+4\times(-1)$.

**Étape 3 — Calculer.**
On obtient $6-4=2$. Le produit scalaire est positif, donc l'angle entre les vecteurs est aigu.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Écrire les vecteurs dans la base.**
Dans le repère orthonormé $(O;\vec i;\vec j)$, on a $\vec u=x\vec i+y\vec j$ et $\vec v=x'\vec i+y'\vec j$.

**Étape 2 — Développer le produit scalaire.**
Par distributivité, $\vec u\cdot\vec v=xx'\,\vec i\cdot\vec i+xy'\,\vec i\cdot\vec j+yx'\,\vec j\cdot\vec i+yy'\,\vec j\cdot\vec j$. Or $\vec i\cdot\vec i=\vec j\cdot\vec j=1$ et $\vec i\cdot\vec j=0$.

**Étape 3 — Choisir la proposition.**
Il reste $\vec u\cdot\vec v=xx'+yy'$, ce qui correspond à la proposition A. Les autres propositions échangent ou inversent les coordonnées.

> **Conclusion.** La bonne réponse est la proposition A : « $xx'+yy'$ ».`,
    r`**Étape 1 — Calculer le carré de la norme.**
Dans un repère orthonormé, $\|\vec u\|^2=\vec u\cdot\vec u$. En utilisant la formule analytique avec $x'=x$ et $y'=y$, on obtient $\|\vec u\|^2=x^2+y^2$.

**Étape 2 — Prendre la racine carrée.**
Une norme est positive ou nulle, donc $\|\vec u\|=\sqrt{x^2+y^2}$.

**Étape 3 — Conclure.**
Cette formule est vraie pour tout vecteur $\vec u(x;y)$ dans un repère orthonormé. Par exemple, $\vec u(3;4)$ a pour norme $\sqrt{9+16}=5$.

> **Conclusion.** La réponse est « vrai » : dans un repère orthonormé, $\|\vec u\|=\sqrt{x^2+y^2}$ pour $\vec u(x;y)$.`,
    r`**Étape 1 — Valider A et B.**
Dans un repère orthonormé, le produit scalaire vaut $\vec u\cdot\vec v=xx'+yy'$ : A est vraie. En prenant $\vec v=\vec u$, on obtient $\|\vec u\|^2=x^2+y^2$ : B est vraie.

**Étape 2 — Valider C.**
Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul, c'est-à-dire $xx'+yy'=0$ : C est vraie.

**Étape 3 — Réfuter D.**
La norme est $\sqrt{x^2+y^2}$ et non $x+y$. Par exemple, pour $\vec u(1;1)$, on a $\|\vec u\|=\sqrt2$, alors que $x+y=2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u\cdot\vec v=xx'+yy'$. », la proposition B : « $\|\vec u\|^2=x^2+y^2$. » et la proposition C : « $\vec u\perp\vec v$ si et seulement si $xx'+yy'=0$. ».`,
    r`**Étape 1 — Utiliser la formule de la norme.**
Dans un repère orthonormé, le carré de la norme de $\vec u(x;y)$ est le produit scalaire de $\vec u$ par lui-même : $\|\vec u\|^2=x^2+y^2$. Les coordonnées interviennent par leurs carrés, toujours positifs.

**Étape 2 — Remplacer les coordonnées.**
Ici $x=1$ et $y=-2$. Le signe de $y$ disparaît lorsqu'on élève au carré, donc $\|\vec u\|^2=1^2+(-2)^2$.

**Étape 3 — Calculer.**
On obtient $1+4=5$. La norme elle-même vaut $\sqrt5$, mais c'est bien son carré qui est demandé.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Écrire la formule.**
Dans un repère orthonormé, pour $\vec u(x;y)$ et $\vec v(x';y')$, le produit scalaire est la somme des produits des coordonnées homologues : $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Remplacer les coordonnées.**
Ici $\vec u(2;3)$ et $\vec v(4;-1)$, donc $\vec u\cdot\vec v=2\times 4+3\times(-1)$. Le second produit est négatif.

**Étape 3 — Calculer.**
On obtient $8-3=5$. Le résultat est positif, ce qui indique un angle aigu entre les deux vecteurs.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer le produit scalaire.**
Dans un repère orthonormé, $\vec u(2;1)$ et $\vec v(1;-2)$ donnent $\vec u\cdot\vec v=2\times 1+1\times(-2)$.

**Étape 2 — Effectuer le calcul.**
On obtient $\vec u\cdot\vec v=2-2=0$.

**Étape 3 — Conclure.**
Un produit scalaire nul signifie que les vecteurs sont orthogonaux. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : dans un repère orthonormé, les vecteurs $\vec u(2;1)$ et $\vec v(1;-2)$ sont orthogonaux.`,
    r`**Étape 1 — Appliquer la formule.**
Dans un repère orthonormé, $\vec u(-1;5)$ et $\vec v(3;2)$ donnent $\vec u\cdot\vec v=(-1)\times 3+5\times 2$.

**Étape 2 — Calculer chaque terme.**
Le premier terme vaut $-3$ et le second $10$, donc la somme vaut $-3+10=7$.

**Étape 3 — Choisir la proposition.**
La valeur obtenue est $7$, ce qui correspond à la proposition C. Les autres valeurs proviennent d'erreurs de signe ou de coordonnées.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Calculer les coordonnées du vecteur.**
Pour $A(-1;2)$ et $B(3;5)$, le vecteur $\overrightarrow{AB}$ a pour coordonnées $(3-(-1);5-2)=(4;3)$. L'affirmation C est vraie et D est fausse.

**Étape 2 — Calculer le carré de la distance.**
Dans un repère orthonormé, $AB^2=4^2+3^2=16+9=25$. L'affirmation A est vraie.

**Étape 3 — Calculer la distance.**
Comme $AB$ est positive, $AB=\sqrt{25}=5$. L'affirmation B est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB^2=25$. », la proposition B : « $AB=5$. » et la proposition C : « $\overrightarrow{AB}(4;3)$. ».`,
    r`**Étape 1 — Écrire la condition d'orthogonalité.**
Dans un repère orthonormé, $\vec u(2;-1)$ et $\vec v(t;4)$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=0$.

**Étape 2 — Calculer le produit scalaire.**
On a $\vec u\cdot\vec v=2\times t+(-1)\times 4=2t-4$.

**Étape 3 — Résoudre et choisir.**
La condition $2t-4=0$ donne $t=2$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Calculer le vecteur $\overrightarrow{AB}$.**
Pour $A(2;-1)$ et $B(5;3)$, on a $\overrightarrow{AB}(5-2;3-(-1))=(3;4)$.

**Étape 2 — Calculer le carré de la distance.**
Dans un repère orthonormé, $AB^2=3^2+4^2=9+16=25$.

**Étape 3 — Choisir la proposition.**
La valeur $25$ correspond à la proposition B. La valeur $5$ serait la distance $AB$ et non son carré.

> **Conclusion.** La bonne réponse est la proposition B : « $25$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**
Dans un repère orthonormé, $\vec u(3;4)$ et $\vec v(-4;3)$ donnent $\vec u\cdot\vec v=3\times(-4)+4\times 3$.

**Étape 2 — Effectuer le calcul.**
On obtient $-12+12=0$.

**Étape 3 — Conclure.**
Le produit scalaire est nul, donc les vecteurs sont orthogonaux. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : dans un repère orthonormé, les vecteurs $\vec u(3;4)$ et $\vec v(-4;3)$ sont orthogonaux.`,
    r`**Étape 1 — Calculer le produit scalaire.**
Dans un repère orthonormé, pour $\vec u(1;-3)$ et $\vec v(2;5)$, on a $\vec u\cdot\vec v=1\times 2+(-3)\times 5$. On multiplie les abscisses entre elles et les ordonnées entre elles, puis on additionne.

**Étape 2 — Effectuer le calcul.**
Le premier produit vaut $2$ et le second vaut $-15$. On obtient donc $\vec u\cdot\vec v=2-15=-13$.

**Étape 3 — Multiplier par 2.**
On obtient $2\,\vec u\cdot\vec v=2\times(-13)=-26$. Le produit scalaire est négatif, donc l'angle est obtus.

> **Conclusion.** La valeur cherchée est $\boxed{-26}$.`,
    r`**Étape 1 — Valider A.**
Pour $\vec u(3;-2)$ et $\vec v(1;4)$, on a $\vec u\cdot\vec v=3\times 1+(-2)\times 4=3-8=-5$. A est vraie.

**Étape 2 — Valider B et C.**
On calcule $\|\vec u\|^2=3^2+(-2)^2=9+4=13$ : B est vraie. De même, $\|\vec v\|^2=1^2+4^2=1+16=17$ : C est vraie.

**Étape 3 — Réfuter D.**
La somme des vecteurs vaut $\vec u+\vec v=(4;2)$, donc $\|\vec u+\vec v\|^2=4^2+2^2=16+4=20$, et non $50$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u\cdot\vec v=-5$. », la proposition B : « $\|\vec u\|^2=13$. » et la proposition C : « $\|\vec v\|^2=17$. ».`,
    r`**Étape 1 — Calculer la somme des vecteurs.**
Pour $\vec u(2;1)$ et $\vec v(1;-3)$, on additionne les coordonnées homologues : $\vec u+\vec v=(2+1;1-3)=(3;-2)$. La seconde coordonnée est négative.

**Étape 2 — Appliquer la formule de la norme.**
Dans un repère orthonormé, le carré de la norme est la somme des carrés des coordonnées : $\|\vec u+\vec v\|^2=3^2+(-2)^2$.

**Étape 3 — Calculer.**
On obtient $9+4=13$. La norme vaut $\sqrt{13}$, mais c'est son carré qui est demandé.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Calculer la différence des vecteurs.**
Pour $\vec u(3;1)$ et $\vec v(-2;4)$, on soustrait les coordonnées homologues : $\vec u-\vec v=(3-(-2);1-4)=(5;-3)$. Le signe moins devant $-2$ donne bien $5$.

**Étape 2 — Calculer le carré de la norme.**
Dans un repère orthonormé, $\|\vec u-\vec v\|^2=5^2+(-3)^2$. Les carrés effacent les signes des coordonnées.

**Étape 3 — Calculer et choisir.**
On obtient $25+9=34$, ce qui correspond à la proposition C. Les autres propositions ne correspondent pas à la somme de ces deux carrés.

> **Conclusion.** La bonne réponse est la proposition C : « $34$ ».`,
    r`**Étape 1 — Utiliser la formule analytique.**
Dans un repère orthonormé, $\vec u(x;y)$ et $\vec v(x';y')$ vérifient $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Interpréter l'hypothèse.**
L'hypothèse $xx'+yy'=0$ signifie donc que $\vec u\cdot\vec v=0$.

**Étape 3 — Conclure.**
Par définition, deux vecteurs sont orthogonaux lorsque leur produit scalaire est nul. L'affirmation est vraie, y compris si l'un des vecteurs est nul.

> **Conclusion.** La réponse est « vrai » : dans un repère orthonormé, $xx'+yy'=0$ entraîne que $\vec u$ et $\vec v$ sont orthogonaux.`,
    r`**Étape 1 — Calculer le vecteur $\overrightarrow{AB}$.**
Pour $A(-2;3)$ et $B(1;-1)$, on soustrait les coordonnées de $A$ à celles de $B$ : $\overrightarrow{AB}(1-(-2);-1-3)=(3;-4)$. Le signe négatif de la seconde coordonnée disparaîtra au carré.

**Étape 2 — Calculer le carré de la distance.**
Dans un repère orthonormé, la distance entre les points est la norme du vecteur $\overrightarrow{AB}$, donc $AB^2=3^2+(-4)^2$.

**Étape 3 — Calculer.**
On obtient $9+16=25$. La distance vaut $5$, mais c'est bien son carré qui est demandé.

> **Conclusion.** La valeur cherchée est $\boxed{25}$.`,
    r`**Étape 1 — Écrire la condition d'orthogonalité.**
Dans un repère orthonormé, $\vec u(t;2)$ et $\vec v(3;-4)$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=0$.

**Étape 2 — Calculer le produit scalaire.**
On a $\vec u\cdot\vec v=t\times 3+2\times(-4)=3t-8$.

**Étape 3 — Résoudre et choisir.**
La condition $3t-8=0$ donne $t=\frac83$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac83$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**
Dans un repère orthonormé, pour $\vec u(2;-5)$ et $\vec v(-3;1)$, on a $\vec u\cdot\vec v=2\times(-3)+(-5)\times 1$. Les deux produits sont négatifs.

**Étape 2 — Calculer le carré de la norme.**
On obtient $\vec u\cdot\vec v=-6-5=-11$. Par ailleurs, $\|\vec u\|^2=2^2+(-5)^2=4+25=29$.

**Étape 3 — Additionner.**
On obtient $\vec u\cdot\vec v+\|\vec u\|^2=-11+29=18$. Le carré de la norme compense largement le produit scalaire négatif.

> **Conclusion.** La valeur cherchée est $\boxed{18}$.`,
  ],
  "1re-produit-scalaire-p3-s1": [
    r`**Étape 1 — Développer dans la base.**
On écrit $\vec u=\vec i+3\vec j$ et $\vec v=2\vec i-\vec j$. En développant, $\vec u\cdot\vec v$ fait intervenir $\vec i\cdot\vec i$, $\vec j\cdot\vec j$ et $\vec i\cdot\vec j$.

**Étape 2 — Utiliser les produits connus.**
Ici $\vec i\cdot\vec i=4$, $\vec j\cdot\vec j=1$ et $\vec i\cdot\vec j=0$. Donc $\vec u\cdot\vec v=4\times 1\times 2+1\times 3\times(-1)$.

**Étape 3 — Calculer.**
On obtient $8-3=5$. La formule $xx'+yy'$ aurait donné $2-3=-1$, qui serait fausse ici.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler l'origine de la formule.**
Dans un repère orthonormé, le développement de $\vec u\cdot\vec v$ fait disparaître les termes croisés et donne $xx'+yy'$.

**Étape 2 — Identifier ce qui change.**
Dans un repère non orthonormé, les vecteurs de base n'ont pas nécessairement pour norme $1$ et ne sont pas nécessairement orthogonaux. Les coefficients $xx'$ et $yy'$ ne sont donc plus nécessairement les seuls termes.

**Étape 3 — Choisir la proposition.**
La formule $xx'+yy'$ n'est pas valable dans tout repère : elle utilise l'orthonormalité de la base. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « Non, elle utilise l'orthonormalité de la base. ».`,
    r`**Étape 1 — Se placer dans un repère orthonormé.**
Dans un repère orthonormé, on sait que $\vec u\cdot\vec v=xx'+yy'$ pour $\vec u(x;y)$ et $\vec v(x';y')$.

**Étape 2 — Examiner un repère non orthonormé.**
Si les vecteurs de base n'ont pas pour norme $1$ ou ne sont pas orthogonaux, cette simplification n'est plus valable. Par exemple, avec une base où $\vec i\cdot\vec i=4$ et $\vec j\cdot\vec j=1$, le coefficient de $xx'$ devient $4$.

**Étape 3 — Conclure.**
La formule usuelle suppose donc un repère orthonormé. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : la formule $\vec u\cdot\vec v=xx'+yy'$ n'est valable que dans un repère orthonormé.`,
    r`**Étape 1 — Valider A, B et C.**
Dans un repère non orthonormé, les produits $\vec i\cdot\vec i$, $\vec j\cdot\vec j$ et $\vec i\cdot\vec j$ ne valent pas nécessairement $1$, $1$ et $0$. La formule $xx'+yy'$ peut donc échouer : A est vraie. Dans un repère orthonormé, elle est valable : B est vraie. Si les vecteurs de base n'ont pas pour norme $1$, le coefficient $xx'$ est modifié : C est vraie.

**Étape 2 — Réfuter D.**
Prenons $\vec i$ de norme $2$, $\vec j$ de norme $1$ et $\vec i\cdot\vec j=0$. Pour $\vec u(1;3)$ et $\vec v(2;-1)$, le produit vaut $4\times 1\times 2+3\times(-1)=5$, alors que $xx'+yy'=1\times 2+3\times(-1)=-1$. La formule ne reste donc pas vraie dans tout repère : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans un repère non orthonormé, $\vec u\cdot\vec v$ n'est pas toujours égal à $xx'+yy'$. », la proposition B : « Dans un repère orthonormé, $\vec u\cdot\vec v=xx'+yy'$. » et la proposition C : « Si les vecteurs de base ne sont pas de norme $1$, la formule $xx'+yy'$ peut être fausse. ».`,
    r`**Étape 1 — Développer le carré de la norme.**
On écrit $\vec u=2\vec i+\vec j$, donc $\|\vec u\|^2=(2\vec i+\vec j)\cdot(2\vec i+\vec j)$. En développant, on obtient $4\,\vec i\cdot\vec i+4\,\vec i\cdot\vec j+\vec j\cdot\vec j$.

**Étape 2 — Utiliser les produits connus.**
Ici $\vec i\cdot\vec i=4$, $\vec j\cdot\vec j=1$ et $\vec i\cdot\vec j=0$. Donc $\|\vec u\|^2=4\times 4+1$.

**Étape 3 — Calculer.**
On obtient $16+1=17$. La formule $x^2+y^2$ aurait donné $4+1=5$, qui est fausse dans ce repère.

> **Conclusion.** La valeur cherchée est $\boxed{17}$.`,
    r`**Étape 1 — Développer le produit scalaire.**
Dans cette base, $\vec u=3\vec i+\vec j$ et $\vec v=-\vec i+2\vec j$. En développant et en utilisant $\vec i\cdot\vec j=0$, on obtient $\vec u\cdot\vec v=3\times(-1)\times\|\vec i\|^2+1\times 2\times\|\vec j\|^2$.

**Étape 2 — Remplacer les normes.**
Ici $\|\vec i\|=1$ et $\|\vec j\|=2$, donc $\vec u\cdot\vec v=-3\times 1+2\times 4$.

**Étape 3 — Calculer.**
On obtient $-3+8=5$. La coordonnée en $\vec j$ est multipliée par $4$ au lieu de $1$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Développer la norme.**
Pour $\vec u=x\vec i+y\vec j$, on a $\|\vec u\|^2=x^2\,\vec i\cdot\vec i+2xy\,\vec i\cdot\vec j+y^2\,\vec j\cdot\vec j$.

**Étape 2 — Utiliser les données du repère.**
Ici $\vec i\cdot\vec i=4$, $\vec j\cdot\vec j=1$ et $\vec i\cdot\vec j=0$, donc $\|\vec u\|^2=4x^2+y^2$.

**Étape 3 — Réfuter la formule proposée.**
La norme vérifie $\|\vec u\|=\sqrt{4x^2+y^2}$, et non $\sqrt{x^2+y^2}$. Par exemple, avec $\vec u(2;1)$, on obtient $\|\vec u\|^2=17$ alors que $x^2+y^2=5$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : dans ce repère, $\|\vec u\|=\sqrt{4x^2+y^2}$ et non $\sqrt{x^2+y^2}$.`,
    r`**Étape 1 — Développer le produit scalaire.**
On a $\vec u=\vec i-2\vec j$ et $\vec v=3\vec i+\vec j$. Comme $\vec i\cdot\vec j=0$, le développement donne $\vec u\cdot\vec v=1\times 3\times\|\vec i\|^2+(-2)\times 1\times\|\vec j\|^2$.

**Étape 2 — Remplacer les normes.**
Ici $\|\vec i\|=2$ et $\|\vec j\|=1$, donc $\vec u\cdot\vec v=3\times 4-2\times 1$.

**Étape 3 — Calculer et choisir.**
On obtient $12-2=10$, ce qui correspond à la proposition C. La formule $xx'+yy'$ aurait donné $3-2=1$.

> **Conclusion.** La bonne réponse est la proposition C : « $10$ ».`,
    r`**Étape 1 — Valider A et B.**
Dans cette base orthogonale non normée, le développement de $\vec u\cdot\vec v$ donne $xx'\,\vec i\cdot\vec i+yy'\,\vec j\cdot\vec j=4xx'+yy'$ : A est vraie. Pour $\vec v=\vec u$, on obtient $\|\vec u\|^2=4x^2+y^2$ : B est vraie.

**Étape 2 — Réfuter C.**
La formule $xx'+yy'$ n'est pas valable ici. Par exemple, avec $\vec u(1;0)$ et $\vec v(1;0)$, on a $\vec u\cdot\vec v=4$, alors que $xx'+yy'=1$. C est fausse.

**Étape 3 — Valider D.**
Si $x=1$ et $y=0$, alors $\vec u=\vec i$, donc $\|\vec u\|=\|\vec i\|=2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u\cdot\vec v=4xx'+yy'$. », la proposition B : « $\|\vec u\|^2=4x^2+y^2$. » et la proposition D : « Si $x=1$ et $y=0$, alors $\|\vec u\|=2$. ».`,
    r`**Étape 1 — Développer le produit scalaire.**
En écriture vectorielle, $\vec u=\vec i+\vec j$ et $\vec v=\vec i-\vec j$. Comme $\vec i\cdot\vec j=0$, on obtient $\vec u\cdot\vec v=\vec i\cdot\vec i-\vec j\cdot\vec j$.

**Étape 2 — Remplacer les normes.**
Ici $\|\vec i\|=2$ et $\|\vec j\|=5$, donc $\vec u\cdot\vec v=2^2-5^2$.

**Étape 3 — Calculer et choisir.**
On obtient $4-25=-21$, ce qui correspond à la proposition A. La formule $xx'+yy'$ aurait donné $1-1=0$.

> **Conclusion.** La bonne réponse est la proposition A : « $-21$ ».`,
    r`**Étape 1 — Identifier les vecteurs.**
Dans la base, $\vec u(1;0)$ représente le vecteur $\vec i$ et $\vec v(0;1)$ représente le vecteur $\vec j$. Donc $\vec u\cdot\vec v=\vec i\cdot\vec j$.

**Étape 2 — Utiliser la donnée.**
On sait que $\vec i\cdot\vec j=\frac12$. Ainsi $\vec u\cdot\vec v=\frac12$.

**Étape 3 — Choisir la proposition.**
La valeur $\frac12$ correspond à la proposition D. La formule $xx'+yy'$ aurait donné $1\times 0+0\times 1=0$, qui est fausse ici.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac12$ ».`,
    r`**Étape 1 — Développer le produit scalaire.**
Pour $\vec u=x\vec i+y\vec j$ et $\vec v=x'\vec i+y'\vec j$, le développement donne $\vec u\cdot\vec v=xx'\,\|\vec i\|^2+(xy'+yx')\,\vec i\cdot\vec j+yy'\,\|\vec j\|^2$.

**Étape 2 — Repérer les termes croisés.**
Lorsque $\vec i\cdot\vec j\ne 0$, les produits $xy'$ et $yx'$ ne s'annulent pas et interviennent dans le résultat. Ils multiplient tous deux $\vec i\cdot\vec j$.

**Étape 3 — Conclure.**
Le produit scalaire dépend bien des termes croisés $xy'$ et $yx'$ lorsque les vecteurs de base ne sont pas orthogonaux. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $\vec i\cdot\vec j\ne 0$, le produit scalaire dépend aussi des termes croisés $xy'$ et $yx'$.`,
    r`**Étape 1 — Utiliser la formule générale.**
Avec $\|\vec i\|=\|\vec j\|=1$ et $\vec i\cdot\vec j=\frac12$, on a $\vec u\cdot\vec v=xx'+yy'+\frac12(xy'+yx')$.

**Étape 2 — Remplacer les coordonnées.**
Pour $\vec u(2;1)$ et $\vec v(1;3)$, on obtient $\vec u\cdot\vec v=2\times 1+1\times 3+\frac12(2\times 3+1\times 1)$.

**Étape 3 — Calculer le double.**
La parenthèse vaut $7$, donc $\vec u\cdot\vec v=5+\frac72=\frac{17}{2}$. Ainsi $2\,\vec u\cdot\vec v=17$.

> **Conclusion.** La valeur cherchée est $\boxed{17}$.`,
    r`**Étape 1 — Valider A et B.**
Pour $\vec u(1;1)$, on a $\vec u=\vec i+\vec j$. Son carré scalaire vaut $\|\vec u\|^2=1^2+1^2+2\times 1\times 1\times\frac12=3$. Donc $\|\vec u\|^2=3$ et $\vec u\cdot\vec u=3$ : A et B sont vraies.

**Étape 2 — Valider C.**
Comme $\|\vec u\|^2=3$ et qu'une norme est positive, $\|\vec u\|=\sqrt3$. C est vraie.

**Étape 3 — Réfuter D.**
On calcule $\vec u\cdot\vec i=(\vec i+\vec j)\cdot\vec i=\vec i\cdot\vec i+\vec j\cdot\vec i=1+\frac12=\frac32$, et non $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\|\vec u\|^2=3$. », la proposition B : « $\vec u\cdot\vec u=3$. » et la proposition C : « $\|\vec u\|=\sqrt3$. ».`,
    r`**Étape 1 — Calculer la somme des vecteurs.**
Pour $\vec u(1;2)$ et $\vec v(2;-3)$, on a $\vec u+\vec v=(3;-1)$. Dans cette base, cela signifie $\vec u+\vec v=3\vec i-\vec j$.

**Étape 2 — Développer la norme au carré.**
Comme $\vec i\cdot\vec j=0$, on a $\|\vec u+\vec v\|^2=3^2\|\vec i\|^2+(-1)^2\|\vec j\|^2$.

**Étape 3 — Remplacer et calculer.**
Avec $\|\vec i\|=2$ et $\|\vec j\|=1$, on obtient $9\times 4+1\times 1=36+1=37$.

> **Conclusion.** La valeur cherchée est $\boxed{37}$.`,
    r`**Étape 1 — Calculer la différence des vecteurs.**
On a $\vec u-\vec v=(2-1;1-(-4))=(1;5)$. Dans la base, ce vecteur vaut $\vec i+5\vec j$.

**Étape 2 — Développer la norme au carré.**
Comme $\vec i\cdot\vec j=0$, $\|\vec u-\vec v\|^2=1^2\|\vec i\|^2+5^2\|\vec j\|^2$. La formule $x^2+y^2$ ne s'applique pas ici.

**Étape 3 — Remplacer et choisir.**
Avec $\|\vec i\|=2$ et $\|\vec j\|=1$, on obtient $1\times 4+25\times 1=29$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $29$ ».`,
    r`**Étape 1 — Donner la condition générale.**
Dans une base quelconque, $\vec u\cdot\vec v=xx'\,\|\vec i\|^2+(xy'+yx')\,\vec i\cdot\vec j+yy'\,\|\vec j\|^2$. L'orthogonalité annule cette expression, pas nécessairement $xx'+yy'$.

**Étape 2 — Construire un contre-exemple.**
Prenons $\|\vec i\|=2$, $\|\vec j\|=1$ et $\vec i\cdot\vec j=0$. Pour $\vec u(1;2)$ et $\vec v(1;-2)$, le produit vaut $4\times 1\times 1+2\times(-2)=4-4=0$. Les vecteurs sont donc orthogonaux.

**Étape 3 — Vérifier la formule usuelle.**
Pourtant $xx'+yy'=1\times 1+2\times(-2)=1-4=-3\ne 0$. Cette condition n'est donc pas nécessaire dans un repère non orthonormé : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : dans un repère non orthonormé, deux vecteurs peuvent être orthogonaux sans que $xx'+yy'=0$.`,
    r`**Étape 1 — Utiliser la formule générale.**
Avec $\|\vec i\|=\|\vec j\|=1$ et $\vec i\cdot\vec j=\frac12$, on a $\vec u\cdot\vec v=xx'+yy'+\frac12(xy'+yx')$.

**Étape 2 — Remplacer les coordonnées.**
Pour $\vec u(2;-1)$ et $\vec v(1;4)$, on obtient $\vec u\cdot\vec v=2\times 1+(-1)\times 4+\frac12(2\times 4+(-1)\times 1)$.

**Étape 3 — Calculer le double.**
La parenthèse vaut $8-1=7$, donc $\vec u\cdot\vec v=2-4+\frac72=-2+\frac72=\frac32$. Ainsi $2\,\vec u\cdot\vec v=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer le produit scalaire.**
On a $\vec u=\vec i+2\vec j$ et $\vec v=2\vec i-\vec j$. Comme $\vec i\cdot\vec j=0$, le produit vaut $1\times 2\times\|\vec i\|^2+2\times(-1)\times\|\vec j\|^2$.

**Étape 2 — Remplacer les normes.**
Ici $\|\vec i\|=3$ et $\|\vec j\|=2$, donc $\vec u\cdot\vec v=2\times 9-2\times 4$.

**Étape 3 — Calculer et choisir.**
On obtient $18-8=10$, ce qui correspond à la proposition A. La formule $xx'+yy'$ aurait donné $2-2=0$.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Utiliser la formule générale.**
Avec $\|\vec i\|=\|\vec j\|=1$ et $\vec i\cdot\vec j=-\frac12$, on a $\vec u\cdot\vec v=xx'+yy'-\frac12(xy'+yx')$.

**Étape 2 — Remplacer les coordonnées.**
Pour $\vec u(1;1)$ et $\vec v(2;-1)$, on obtient $\vec u\cdot\vec v=1\times 2+1\times(-1)-\frac12(1\times(-1)+1\times 2)$.

**Étape 3 — Calculer le double.**
On a $xx'+yy'=2-1=1$ et $xy'+yx'=-1+2=1$. Donc $\vec u\cdot\vec v=1-\frac12=\frac12$, puis $2\,\vec u\cdot\vec v=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "1re-produit-scalaire-p4-s0": [
    r`**Étape 1 — Utiliser l'expression analytique du produit scalaire.**\nDans un repère orthonormé, pour $\vec u(x;y)$ et $\vec v(x';y')$, on a $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Calculer.**\nIci $x=3$, $y=-2$, $x'=4$ et $y'=6$, donc
$$\vec u\cdot\vec v=3\times 4+(-2)\times 6=12-12=0.$$

**Étape 3 — Interpréter.**\nLe produit scalaire est nul, donc les vecteurs $\vec u$ et $\vec v$ sont orthogonaux : $\vec u\perp\vec v$.

> **Conclusion.** On a $\vec u\cdot\vec v=\boxed{0}$.`,
    r`**Étape 1 — Énoncer le théorème du cours.**\nPour tous vecteurs $\vec u$ et $\vec v$ du plan, la caractérisation de l'orthogonalité affirme que $\vec u\perp\vec v$ si et seulement si $\vec u\cdot\vec v=0$.

**Étape 2 — Vérifier le cas des vecteurs non nuls.**\nSi $\vec u$ et $\vec v$ sont non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. Comme $\|\vec u\|\,\|\vec v\|\ne 0$, ce produit est nul si et seulement si $\cos(\vec u,\vec v)=0$, c'est-à-dire si l'angle vaut $\frac{\pi}{2}$.

**Étape 3 — Vérifier le cas du vecteur nul.**\nSi $\vec u=\vec 0$ ou $\vec v=\vec 0$, le produit scalaire est nul et, par convention, le vecteur nul est orthogonal à tout vecteur. L'équivalence est donc vraie dans tous les cas.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la formule du produit scalaire avec le cosinus.**\nComme $\vec u$ et $\vec v$ sont non nuls, on peut écrire $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$.

**Étape 2 — Exploiter la nullité du produit.**\nOn sait que $\|\vec u\|>0$ et $\|\vec v\|>0$, donc $\|\vec u\|\,\|\vec v\|\ne 0$. L'égalité $\vec u\cdot\vec v=0$ impose donc $\cos(\vec u,\vec v)=0$.

**Étape 3 — Conclure sur l'angle.**\nL'angle $(\vec u,\vec v)$ appartient à $[0;\pi]$ et son cosinus est nul : cet angle vaut donc $\frac{\pi}{2}$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\pi}{2}$ ».`,
    r`**Étape 1 — Traduire l'orthogonalité par une équation.**\nLes vecteurs $\vec u(2;5)$ et $\vec v(x;-4)$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=0$.

**Étape 2 — Calculer le produit scalaire.**\nOn a $\vec u\cdot\vec v=2\times x+5\times(-4)=2x-20$. L'équation devient $2x-20=0$.

**Étape 3 — Résoudre et vérifier.**\nOn obtient $2x=20$, donc $x=10$. Pour $x=10$, $\vec v(10;-4)$ et $\vec u\cdot\vec v=2\times 10-20=0$ : l'orthogonalité est bien vérifiée.

> **Conclusion.** On a $x=\boxed{10}$.`,
    r`**Étape 1 — Se rappeler la convention du cours.**\nLe théorème d'orthogonalité précisé dans le cours indique que si $\vec u=\vec 0$ ou $\vec v=\vec 0$, alors les deux membres de l'équivalence sont vrais : par convention, le vecteur nul est orthogonal à tout vecteur.

**Étape 2 — Vérifier avec le produit scalaire.**\nPour tout vecteur $\vec v(x;y)$, on a $\vec 0\cdot\vec v=0\times x+0\times y=0$. La condition $\vec 0\cdot\vec v=0$ est donc toujours satisfaite.

**Étape 3 — Conclure.**\nLe vecteur nul est orthogonal à tout vecteur du plan, et pas seulement au vecteur nul ou aux vecteurs colinéaires. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « à tout vecteur du plan ».`,
    r`**Étape 1 — Appliquer la formule analytique.**\nPour $\vec u(3;4)$ et $\vec v(4;-3)$ dans un repère orthonormé, on a $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Calculer.**\nOn obtient
$$\vec u\cdot\vec v=3\times 4+4\times(-3)=12-12=0.$$

**Étape 3 — Interpréter.**\nLe produit scalaire est nul, donc $\vec u\perp\vec v$. On peut vérifier que $\|\vec u\|=\sqrt{9+16}=5$ et $\|\vec v\|=\sqrt{16+9}=5$, mais ce n'est pas nécessaire pour conclure.

> **Conclusion.** On a $\vec u\cdot\vec v=\boxed{0}$.`,
    r`**Étape 1 — Chercher un contre-exemple avec des vecteurs non nuls.**\nL'affirmation prétend que $\vec u\cdot\vec v=0$ force l'un des vecteurs à être nul. Il suffit de trouver deux vecteurs non nuls et orthogonaux pour la contredire.

**Étape 2 — Calculer avec $\vec u(1;0)$ et $\vec v(0;1)$.**\nCes deux vecteurs sont non nuls. Leur produit scalaire vaut
$$\vec u\cdot\vec v=1\times 0+0\times 1=0.$$

**Étape 3 — Conclure.**\nOn a $\vec u\cdot\vec v=0$ sans que $\vec u$ ni $\vec v$ soit nul : c'est précisément la situation de deux vecteurs non nuls et orthogonaux. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Appliquer la formule analytique.**\nPour $\vec u(1;2)$ et $\vec v(3;1)$, dans un repère orthonormé, $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Calculer.**\nOn obtient
$$\vec u\cdot\vec v=1\times 3+2\times 1=3+2=5.$$

**Étape 3 — Interpréter.**\nLe produit scalaire est strictement positif, donc les vecteurs ne sont pas orthogonaux et l'angle $(\vec u,\vec v)$ est aigu. On peut aussi vérifier que $\cos(\vec u,\vec v)=\frac{5}{\sqrt 5\sqrt{10}}=\frac{\sqrt 2}{2}$, d'où un angle de $\frac{\pi}{4}$.

> **Conclusion.** On a $\vec u\cdot\vec v=\boxed{5}$.`,
    r`**Étape 1 — Tester la première paire.**\nA : $\vec u(1;2)$ et $\vec v(2;-1)$ donnent $\vec u\cdot\vec v=1\times 2+2\times(-1)=2-2=0$, donc les vecteurs sont orthogonaux. Vraie.

**Étape 2 — Tester les paires B et C.**\nB : $\vec u(3;1)$ et $\vec v(-1;3)$ donnent $3\times(-1)+1\times 3=-3+3=0$. Orthogonaux. Vraie.\nC : $\vec u(2;5)$ et $\vec v(5;-2)$ donnent $2\times 5+5\times(-2)=10-10=0$. Orthogonaux. Vraie.

**Étape 3 — Tester la paire D.**\nD : $\vec u(1;3)$ et $\vec v(3;1)$ donnent $1\times 3+3\times 1=6\ne 0$. Non orthogonaux. Fausse. Les paires correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u(1;2)$ et $\vec v(2;-1)$ », la proposition B : « $\vec u(3;1)$ et $\vec v(-1;3)$ » et la proposition C : « $\vec u(2;5)$ et $\vec v(5;-2)$ ».`,
    r`**Étape 1 — Appliquer la formule analytique.**\nPour $\vec u(2;-3)$ et $\vec v(5;4)$, on a $\vec u\cdot\vec v=2\times 5+(-3)\times 4$.

**Étape 2 — Calculer.**\nOn obtient
$$\vec u\cdot\vec v=10-12=-2.$$

**Étape 3 — Interpréter.**\nLe produit scalaire est strictement négatif : les vecteurs ne sont pas orthogonaux et l'angle $(\vec u,\vec v)$ est obtus. La valeur $-2$ n'est pas une longueur, c'est bien le résultat du produit scalaire.

> **Conclusion.** On a $\vec u\cdot\vec v=\boxed{-2}$.`,
    r`**Étape 1 — Écrire la formule.**\nPour $\vec u$ et $\vec v$ non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$.

**Étape 2 — Identifier le facteur non nul.**\nComme $\vec u\ne\vec 0$ et $\vec v\ne\vec 0$, on a $\|\vec u\|>0$ et $\|\vec v\|>0$, donc le produit $\|\vec u\|\,\|\vec v\|$ est un réel strictement positif, en particulier non nul.

**Étape 3 — Conclure.**\nUn produit de facteurs est nul si et seulement si l'un des facteurs est nul. Ici le facteur $\|\vec u\|\,\|\vec v\|$ ne l'est pas, donc $\vec u\cdot\vec v=0$ équivaut à $\cos(\vec u,\vec v)=0$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « car $\|\vec u\|$ et $\|\vec v\|$ sont non nuls ».`,
    r`**Étape 1 — Utiliser la formule du cosinus.**\nPour $\vec u$ et $\vec v$ non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ avec $(\vec u,\vec v)\in[0;\pi]$.

**Étape 2 — Équivalences.**\nComme $\|\vec u\|\,\|\vec v\|\ne 0$, on a $\vec u\cdot\vec v=0$ si et seulement si $\cos(\vec u,\vec v)=0$. Sur l'intervalle $[0;\pi]$, le cosinus s'annule uniquement en $\frac{\pi}{2}$.

**Étape 3 — Conclure.**\nAinsi $\vec u\cdot\vec v=0$ équivaut à $(\vec u,\vec v)=\frac{\pi}{2}$ pour des vecteurs non nuls. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire l'orthogonalité.**\nLes vecteurs $\vec u(3;-1)$ et $\vec v(2;k)$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=0$.

**Étape 2 — Calculer le produit scalaire.**\nOn a $\vec u\cdot\vec v=3\times 2+(-1)\times k=6-k$. L'équation est donc $6-k=0$.

**Étape 3 — Résoudre et vérifier.**\nOn obtient $k=6$. Pour $k=6$, $\vec v(2;6)$ et $\vec u\cdot\vec v=3\times 2-6=0$ : l'orthogonalité est confirmée.

> **Conclusion.** On a $k=\boxed{6}$.`,
    r`**Étape 1 — Vérifier la proposition A.**\nPour tout $\vec v(x;y)$, $\vec 0\cdot\vec v=0\times x+0\times y=0$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : c'est la caractérisation du cours : $\vec u\cdot\vec v=0$ équivaut à $\vec u\perp\vec v$. Vraie.\nC : si $\vec u\ne\vec 0$ et $\vec v=\vec 0$, alors $\vec u\cdot\vec 0=0$ : le vecteur nul est bien une possibilité. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : si $\vec u\perp\vec v$, le produit scalaire vaut $0$, et non $1$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout vecteur $\vec v$, on a $\vec 0\cdot\vec v=0$. », la proposition B : « Si $\vec u\cdot\vec v=0$, alors $\vec u$ et $\vec v$ sont orthogonaux. » et la proposition C : « Si $\vec u\cdot\vec v=0$ avec $\vec u\ne\vec 0$, alors $\vec v$ peut être le vecteur nul. ».`,
    r`**Étape 1 — Écrire la condition d'orthogonalité.**\nLes vecteurs $\vec u(3;2)$ et $\vec v(a;3)$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=3\times a+2\times 3=0$.

**Étape 2 — Résoudre.**\nOn obtient $3a+6=0$, donc $3a=-6$ et $a=-2$.

**Étape 3 — Vérifier et éliminer.**\nPour $a=-2$, $\vec v(-2;3)$ et $\vec u\cdot\vec v=3\times(-2)+2\times 3=-6+6=0$. Les valeurs $2$, $-\frac{9}{2}$ et $-\frac{3}{2}$ ne donnent pas un produit nul. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $-2$ ».`,
    r`**Étape 1 — Écrire le produit scalaire en fonction de $k$.**\nPour $\vec u(2;3)$ et $\vec v(k;k-1)$, on a
$$\vec u\cdot\vec v=2\times k+3\times(k-1)=2k+3k-3=5k-3.$$

**Étape 2 — Imposer la nullité.**\nL'orthogonalité équivaut à $5k-3=0$, donc $5k=3$ et $k=\frac{3}{5}=0,6$.

**Étape 3 — Vérifier.**\nPour $k=0,6$, $\vec v(0,6;-0,4)$ et $\vec u\cdot\vec v=2\times 0,6+3\times(-0,4)=1,2-1,2=0$. L'orthogonalité est bien vérifiée.

> **Conclusion.** On a $k=\boxed{0.6}$.`,
    r`**Étape 1 — Construire un contre-exemple.**\nPrenons $\vec u(1;0)$, qui est non nul. Les vecteurs orthogonaux à $\vec u$ sont les vecteurs $\vec v(x;y)$ tels que $\vec u\cdot\vec v=x=0$.

**Étape 2 — Choisir deux vecteurs distincts.**\nPosons $\vec v(0;1)$ et $\vec w(0;2)$. On a $\vec u\cdot\vec v=1\times 0+0\times 1=0$ et $\vec u\cdot\vec w=1\times 0+0\times 2=0$.

**Étape 3 — Conclure.**\nLes deux vecteurs $\vec v$ et $\vec w$ sont orthogonaux à $\vec u$ et pourtant $\vec v\ne\vec w$. L'unicité annoncée est fausse : dans le plan, tous les vecteurs orthogonaux à $\vec u$ forment une droite vectorielle, pas un vecteur unique.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Traduire l'orthogonalité.**\nLes vecteurs $\vec u(2;x)$ et $\vec v(3;-4)$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=0$.

**Étape 2 — Calculer.**\nOn a $\vec u\cdot\vec v=2\times 3+x\times(-4)=6-4x$. L'équation est donc $6-4x=0$.

**Étape 3 — Résoudre et vérifier.**\nOn obtient $4x=6$, donc $x=\frac{6}{4}=\frac{3}{2}=1,5$. Pour $x=1,5$, $\vec u(2;1,5)$ et $\vec u\cdot\vec v=6-4\times 1,5=6-6=0$.

> **Conclusion.** On a $x=\boxed{1.5}$.`,
    r`**Étape 1 — Écarter la proposition A.**\nA : on peut avoir $\vec u\cdot\vec v=0$ avec $\vec u(1;0)$ et $\vec v(0;1)$, deux vecteurs non nuls. L'affirmation est donc fausse.

**Étape 2 — Écarter les propositions B et D.**\nB : par convention, le vecteur nul est orthogonal à tout vecteur, donc l'affirmation est fausse.\nD : si $(\vec u,\vec v)=\pi$, alors $\vec u\cdot\vec v=-\|\vec u\|\,\|\vec v\|$, qui n'est pas nul pour des vecteurs non nuls. Fausse.

**Étape 3 — Valider la proposition C.**\nC : c'est exactement le théorème de caractérisation de l'orthogonalité : pour tous vecteurs $\vec u$ et $\vec v$, $\vec u\perp\vec v$ si et seulement si $\vec u\cdot\vec v=0$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Pour tous vecteurs $\vec u$ et $\vec v$, on a $\vec u\perp\vec v$ si et seulement si $\vec u\cdot\vec v=0$. ».`,
    r`**Étape 1 — Vérifier la proposition A.**\nC'est la caractérisation de l'orthogonalité : $\vec u\cdot\vec v=0$ équivaut à $\vec u\perp\vec v$ pour tous vecteurs $\vec u$ et $\vec v$, le cas du vecteur nul étant inclus par convention. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : pour $\vec u$ et $\vec v$ non nuls, la formule du produit scalaire est $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. Vraie.\nC : si $\vec u\cdot\vec v=0$ avec $\vec u$ et $\vec v$ non nuls, alors $\|\vec u\|\,\|\vec v\|\ne 0$, donc $\cos(\vec u,\vec v)=0$. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : deux vecteurs non nuls et colinéaires ont un produit scalaire égal à $\pm\|\vec u\|\,\|\vec v\|$, qui n'est pas nul ; ils ne sont donc pas orthogonaux. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous vecteurs $\vec u$ et $\vec v$, $\vec u\cdot\vec v=0$ équivaut à $\vec u\perp\vec v$. », la proposition B : « Pour $\vec u$ et $\vec v$ non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. » et la proposition C : « Pour $\vec u$ et $\vec v$ non nuls, si $\vec u\cdot\vec v=0$, alors $\cos(\vec u,\vec v)=0$. ».`,
  ],
  "1re-produit-scalaire-p4-s1": [
    r`**Étape 1 — Écrire la formule de la norme.**\nPour un vecteur $\vec u(x;y)$ dans un repère orthonormé, on a $\|\vec u\|=\sqrt{x^2+y^2}$.

**Étape 2 — Calculer.**\nIci $x=3$ et $y=4$, donc
$$\|\vec u\|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5.$$

**Étape 3 — Conclure.**\nLa norme de $\vec u$ est un nombre positif : $\|\vec u\|=5$. On reconnaît le triplet pythagoricien $3$, $4$, $5$.

> **Conclusion.** On a $\|\vec u\|=\boxed{5}$.`,
    r`**Étape 1 — Rappeler la définition de l'angle.**\nPour deux vecteurs non nuls $\vec u$ et $\vec v$, l'angle $(\vec u,\vec v)$ est l'angle géométrique compris entre $0$ et $\pi$ radians.

**Étape 2 — Relier au cosinus.**\nLa formule $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ utilise le cosinus de cet angle, qui est défini sans ambiguïté sur $[0;\pi]$ (la fonction cosinus y est strictement décroissante).

**Étape 3 — Conclure.**\nL'angle $(\vec u,\vec v)$ appartient bien à $[0;\pi]$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit scalaire et les normes.**\nPour $\vec u(1;0)$ et $\vec v(1;1)$ : $\vec u\cdot\vec v=1\times 1+0\times 1=1$, $\|\vec u\|=\sqrt{1^2+0^2}=1$ et $\|\vec v\|=\sqrt{1^2+1^2}=\sqrt 2$.

**Étape 2 — Calculer le cosinus.**\nOn obtient
$$\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}=\frac{1}{1\times\sqrt 2}=\frac{1}{\sqrt 2}=\frac{\sqrt 2}{2}.$$

**Étape 3 — Lire l'angle.**\nSur $[0;\pi]$, le cosinus vaut $\frac{\sqrt 2}{2}$ pour l'angle $\frac{\pi}{4}$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Appliquer la formule analytique.**\nPour $\vec u(1;2)$ et $\vec v(3;1)$, on a $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Calculer.**\nOn obtient
$$\vec u\cdot\vec v=1\times 3+2\times 1=3+2=5.$$

**Étape 3 — Interpréter.**\nC'est le produit scalaire de l'exemple du cours. Le résultat $5$ est positif, donc l'angle $(\vec u,\vec v)$ est aigu ; le calcul complet donne d'ailleurs $\cos(\vec u,\vec v)=\frac{5}{\sqrt 5\sqrt{10}}=\frac{\sqrt 2}{2}$ et un angle de $\frac{\pi}{4}$.

> **Conclusion.** On a $\vec u\cdot\vec v=\boxed{5}$.`,
    r`**Étape 1 — Se placer dans l'intervalle de définition.**\nPour des vecteurs non nuls, l'angle $(\vec u,\vec v)$ appartient à $[0;\pi]$. On cherche l'unique angle de cet intervalle dont le cosinus vaut $\frac{1}{2}$.

**Étape 2 — Reconnaître une valeur remarquable.**\nSur le cercle trigonométrique, $\cos\frac{\pi}{3}=\frac{1}{2}$. C'est la seule solution dans $[0;\pi]$, car le cosinus est strictement décroissant sur cet intervalle.

**Étape 3 — Éliminer les autres propositions.**\n$\frac{\pi}{6}$ a pour cosinus $\frac{\sqrt 3}{2}$, $\frac{2\pi}{3}$ a pour cosinus $-\frac{1}{2}$ et $\frac{\pi}{4}$ a pour cosinus $\frac{\sqrt 2}{2}$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(2;0)$ et $\vec v(1;\sqrt 3)$ : $\vec u\cdot\vec v=2\times 1+0\times\sqrt 3=2$.

**Étape 2 — Calculer les normes.**\nOn a $\|\vec u\|=\sqrt{2^2+0^2}=2$ et $\|\vec v\|=\sqrt{1^2+(\sqrt 3)^2}=\sqrt{1+3}=\sqrt 4=2$.

**Étape 3 — Calculer le cosinus.**\nOn obtient
$$\cos(\vec u,\vec v)=\frac{2}{2\times 2}=\frac{2}{4}=0,5.$$\nLa valeur $0,5$ est bien un réel compris entre $-1$ et $1$, ce qui est cohérent.

> **Conclusion.** On a $\cos(\vec u,\vec v)=\boxed{0.5}$.`,
    r`**Étape 1 — Relier le signe du cosinus à l'angle.**\nPour $\vec u$ et $\vec v$ non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. Comme le produit des normes est strictement positif, le signe du produit scalaire est celui du cosinus.

**Étape 2 — Utiliser le cercle trigonométrique.**\nSur l'intervalle $[0;\pi]$, le cosinus est strictement décroissant, positif sur $[0;\frac{\pi}{2}[$, nul en $\frac{\pi}{2}$ et négatif sur $]\frac{\pi}{2};\pi]$.

**Étape 3 — Conclure.**\nSi $\cos(\vec u,\vec v)<0$, alors l'angle appartient à $]\frac{\pi}{2};\pi]$, il est donc obtus. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la formule de la norme au carré.**\nPour $\vec u(x;y)$, on a $\|\vec u\|^2=x^2+y^2$.

**Étape 2 — Calculer.**\nAvec $x=2$ et $y=-3$, on obtient
$$\|\vec u\|^2=2^2+(-3)^2=4+9=13.$$

**Étape 3 — Vérifier la cohérence.**\nOn en déduit $\|\vec u\|=\sqrt{13}\approx 3,61$. Le carré de la norme, $13$, est bien un nombre positif ; il n'y a pas de signe à ajouter puisque $(-3)^2=9$.

> **Conclusion.** On a $\|\vec u\|^2=\boxed{13}$.`,
    r`**Étape 1 — Vérifier la proposition A.**\nPour $\cos(\vec u,\vec v)=\frac{\sqrt 3}{2}$ et un angle dans $[0;\pi]$, la lecture du cercle trigonométrique donne $(\vec u,\vec v)=\frac{\pi}{6}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : $\cos\frac{\pi}{4}=\frac{\sqrt 2}{2}$, donc l'équivalence est correcte. Vraie.\nC : $\cos\frac{2\pi}{3}=-\frac{1}{2}$, donc l'équivalence est correcte. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : $\cos(\vec u,\vec v)=0$ correspond à $(\vec u,\vec v)=\frac{\pi}{2}$ et non à $0$, car $\cos 0=1$. Fausse. Les équivalences correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(\vec u,\vec v)=\frac{\sqrt 3}{2}$ et $(\vec u,\vec v)=\frac{\pi}{6}$ », la proposition B : « $\cos(\vec u,\vec v)=\frac{\sqrt 2}{2}$ et $(\vec u,\vec v)=\frac{\pi}{4}$ » et la proposition C : « $\cos(\vec u,\vec v)=-\frac{1}{2}$ et $(\vec u,\vec v)=\frac{2\pi}{3}$ ».`,
    r`**Étape 1 — Appliquer la formule analytique.**\nPour $\vec u(1;1)$ et $\vec v(-1;1)$, on a $\vec u\cdot\vec v=1\times(-1)+1\times 1$.

**Étape 2 — Calculer.**\nOn obtient
$$\vec u\cdot\vec v=-1+1=0.$$

**Étape 3 — Interpréter.**\nLe produit scalaire est nul, donc $\vec u\perp\vec v$. On peut le vérifier avec le cosinus : $\|\vec u\|=\|\vec v\|=\sqrt 2$, donc $\cos(\vec u,\vec v)=\frac{0}{2}=0$, d'où $(\vec u,\vec v)=\frac{\pi}{2}$.

> **Conclusion.** On a $\vec u\cdot\vec v=\boxed{0}$.`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(1;0)$ et $\vec v(-1;1)$ : $\vec u\cdot\vec v=1\times(-1)+0\times 1=-1$.

**Étape 2 — Calculer les normes.**\nOn a $\|\vec u\|=1$ et $\|\vec v\|=\sqrt{(-1)^2+1^2}=\sqrt 2$.

**Étape 3 — Calculer le cosinus et l'angle.**\nAinsi
$$\cos(\vec u,\vec v)=\frac{-1}{1\times\sqrt 2}=-\frac{1}{\sqrt 2}=-\frac{\sqrt 2}{2}.$$\nSur $[0;\pi]$, le cosinus vaut $-\frac{\sqrt 2}{2}$ pour l'angle $\frac{3\pi}{4}$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{3\pi}{4}$ ».`,
    r`**Étape 1 — Utiliser la formule du cosinus.**\nPour $\vec u$ et $\vec v$ non nuls, $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$ et $(\vec u,\vec v)\in[0;\pi]$.

**Étape 2 — Lire sur le cercle trigonométrique.**\nOn sait que $\cos\frac{\pi}{4}=\frac{\sqrt 2}{2}$. Sur $[0;\pi]$, le cosinus est strictement décroissant, donc $\frac{\pi}{4}$ est l'unique angle dont le cosinus vaut $\frac{\sqrt 2}{2}$.

**Étape 3 — Conclure.**\nL'égalité $\cos(\vec u,\vec v)=\frac{\sqrt 2}{2}$ entraîne donc bien $(\vec u,\vec v)=\frac{\pi}{4}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(3;4)$ et $\vec v(4;3)$ : $\vec u\cdot\vec v=3\times 4+4\times 3=12+12=24$.

**Étape 2 — Calculer les normes.**\nOn a $\|\vec u\|=\sqrt{3^2+4^2}=\sqrt{25}=5$ et $\|\vec v\|=\sqrt{4^2+3^2}=\sqrt{25}=5$.

**Étape 3 — Calculer le cosinus.**\nOn obtient
$$\cos(\vec u,\vec v)=\frac{24}{5\times 5}=\frac{24}{25}=0,96.$$\nLe cosinus est compris entre $0$ et $1$, ce qui est cohérent avec un angle aigu.

> **Conclusion.** On a $\cos(\vec u,\vec v)=\boxed{0.96}$.`,
    r`**Étape 1 — Vérifier la proposition A.**\nPour $\vec u$ et $\vec v$ non nuls, la formule du cours est $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : l'angle géométrique $(\vec u,\vec v)$ est défini dans $[0;\pi]$. Vraie.\nC : si $\vec u\cdot\vec v>0$, alors $\cos(\vec u,\vec v)>0$ car les normes sont strictement positives. Sur $[0;\pi]$, cela signifie $(\vec u,\vec v)\in[0;\frac{\pi}{2}[$, donc l'angle est aigu. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : si $\vec u\cdot\vec v<0$, alors le cosinus est strictement négatif et l'angle est obtus (dans $]\frac{\pi}{2};\pi]$), et non droit. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$. », la proposition B : « L'angle $(\vec u,\vec v)$ appartient à $[0;\pi]$. » et la proposition C : « Si $\vec u\cdot\vec v>0$, alors l'angle $(\vec u,\vec v)$ est aigu. ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(1;\sqrt 3)$ et $\vec v(1;0)$ : $\vec u\cdot\vec v=1\times 1+\sqrt 3\times 0=1$.

**Étape 2 — Calculer les normes.**\nOn a $\|\vec u\|=\sqrt{1^2+(\sqrt 3)^2}=\sqrt{1+3}=2$ et $\|\vec v\|=\sqrt{1^2+0^2}=1$.

**Étape 3 — Calculer le cosinus et l'angle.**\nOn obtient $\cos(\vec u,\vec v)=\frac{1}{2\times 1}=\frac{1}{2}$. Sur $[0;\pi]$, le cosinus vaut $\frac{1}{2}$ pour l'angle $\frac{\pi}{3}$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(1;\sqrt 3)$ et $\vec v(\sqrt 3;1)$ :\n$$\vec u\cdot\vec v=1\times\sqrt 3+\sqrt 3\times 1=2\sqrt 3.$$

**Étape 2 — Calculer les normes.**\nOn a $\|\vec u\|=\sqrt{1+3}=2$ et $\|\vec v\|=\sqrt{3+1}=2$.

**Étape 3 — Calculer le cosinus et l'angle en degrés.**\nAinsi $\cos(\vec u,\vec v)=\frac{2\sqrt 3}{2\times 2}=\frac{\sqrt 3}{2}$. L'angle $(\vec u,\vec v)$ vaut donc $\frac{\pi}{6}$ radians, soit $\frac{180}{6}=30$ degrés.

> **Conclusion.** L'angle mesure $\boxed{30}$ degrés.`,
    r`**Étape 1 — Utiliser la formule du produit scalaire avec le cosinus.**\nPour $\vec u$ et $\vec v$ non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$.

**Étape 2 — Étudier le signe.**\nSi $\vec u\cdot\vec v>0$, comme $\|\vec u\|\,\|\vec v\|>0$, on a $\cos(\vec u,\vec v)>0$. Sur $[0;\pi]$, le cosinus est strictement positif sur $[0;\frac{\pi}{2}[$.

**Étape 3 — Conclure.**\nL'angle $(\vec u,\vec v)$ appartient à $[0;\frac{\pi}{2}[$, c'est-à-dire qu'il est aigu. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(1;0)$ et $\vec v(-\sqrt 3;1)$ : $\vec u\cdot\vec v=1\times(-\sqrt 3)+0\times 1=-\sqrt 3$.

**Étape 2 — Calculer les normes.**\nOn a $\|\vec u\|=\sqrt{1^2+0^2}=1$ et $\|\vec v\|=\sqrt{(-\sqrt 3)^2+1^2}=\sqrt{3+1}=2$.

**Étape 3 — Calculer le cosinus et l'angle en degrés.**\nOn obtient $\cos(\vec u,\vec v)=\frac{-\sqrt 3}{1\times 2}=-\frac{\sqrt 3}{2}$. L'angle dans $[0;\pi]$ vaut donc $\frac{5\pi}{6}$ radians, soit $180-30=150$ degrés.

> **Conclusion.** L'angle mesure $\boxed{150}$ degrés.`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(2;0)$ et $\vec v(-1;\sqrt 3)$ : $\vec u\cdot\vec v=2\times(-1)+0\times\sqrt 3=-2$.

**Étape 2 — Calculer les normes.**\nOn a $\|\vec u\|=2$ et $\|\vec v\|=\sqrt{(-1)^2+(\sqrt 3)^2}=\sqrt{1+3}=2$.

**Étape 3 — Calculer le cosinus et l'angle.**\nOn obtient $\cos(\vec u,\vec v)=\frac{-2}{2\times 2}=-\frac{1}{2}$. Sur $[0;\pi]$, le cosinus vaut $-\frac{1}{2}$ pour l'angle $\frac{2\pi}{3}$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{2\pi}{3}$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**\nA : pour $\vec u$ et $\vec v$ non nuls, la formule du cours est $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$. Vraie.\nB : l'angle géométrique $(\vec u,\vec v)$ appartient à $[0;\pi]$. Vraie.

**Étape 2 — Vérifier la proposition C.**\nC : si $\vec u\cdot\vec v=0$ avec $\vec u$ et $\vec v$ non nuls, alors $\cos(\vec u,\vec v)=0$, donc $(\vec u,\vec v)=\frac{\pi}{2}$. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : $\cos\frac{\pi}{3}=\frac{1}{2}$ et non $-\frac{1}{2}$. Un cosinus égal à $-\frac{1}{2}$ correspond à $(\vec u,\vec v)=\frac{2\pi}{3}$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$. », la proposition B : « L'angle $(\vec u,\vec v)$ appartient à $[0;\pi]$. » et la proposition C : « Si $\vec u\cdot\vec v=0$, alors $(\vec u,\vec v)=\frac{\pi}{2}$. ».`,
  ],
  "1re-produit-scalaire-p4-s2": [
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**\nPour $A(0;0)$, $B(2;3)$ et $C(-3;2)$ :\n$$\overrightarrow{AB}(2-0;3-0)=(2;3),\qquad \overrightarrow{AC}(-3-0;2-0)=(-3;2).$$

**Étape 2 — Calculer le produit scalaire.**\nOn obtient\n$$\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times(-3)+3\times 2=-6+6=0.$$

**Étape 3 — Interpréter.**\nLe produit scalaire est nul, donc $\overrightarrow{AB}\perp\overrightarrow{AC}$ : le triangle est rectangle en $A$. C'est l'exemple du cours.

> **Conclusion.** On a $\overrightarrow{AB}\cdot\overrightarrow{AC}=\boxed{0}$.`,
    r`**Étape 1 — Relier l'angle droit au produit scalaire.**\nDans le triangle $ABC$, les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont issus du sommet $A$. L'angle en $A$ est l'angle entre ces deux vecteurs.

**Étape 2 — Utiliser le théorème d'orthogonalité.**\nLe triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\perp\overrightarrow{AC}$, ce qui équivaut à $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$.

**Étape 3 — Conclure.**\nL'équivalence annoncée est exactement la caractérisation du triangle rectangle en $A$ donnée par le cours. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Repérer le sommet commun.**\nLes vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont tous deux pour origine le point $A$. Leur produit scalaire nul signifie donc que $\overrightarrow{AB}\perp\overrightarrow{AC}$.

**Étape 2 — Identifier l'angle droit.**\nL'angle entre $\overrightarrow{AB}$ et $\overrightarrow{AC}$ est l'angle $\widehat{BAC}$ : il vaut $\frac{\pi}{2}$. Le triangle est donc rectangle dans le sommet d'où partent les deux vecteurs, c'est-à-dire en $A$.

**Étape 3 — Éliminer les autres propositions.**\nUn angle droit en $B$ serait donné par $\overrightarrow{BA}\cdot\overrightarrow{BC}=0$ et un angle droit en $C$ par $\overrightarrow{CA}\cdot\overrightarrow{CB}=0$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « en $A$ ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**\nPour $A(1;1)$, $B(4;1)$ et $C(1;5)$ :\n$$\overrightarrow{AB}(3;0),\qquad \overrightarrow{AC}(0;4).$$

**Étape 2 — Vérifier l'angle droit.**\nOn a $\overrightarrow{AB}\cdot\overrightarrow{AC}=3\times 0+0\times 4=0$, donc les vecteurs sont orthogonaux et le triangle est rectangle en $A$.

**Étape 3 — Calculer $BC$.**\nLe vecteur $\overrightarrow{BC}(1-4;5-1)=(-3;4)$ a pour norme\n$$BC=\sqrt{(-3)^2+4^2}=\sqrt{9+16}=\sqrt{25}=5.$$\nOn reconnaît le triangle $3$-$4$-$5$.

> **Conclusion.** On a $BC=\boxed{5}$.`,
    r`**Étape 1 — Identifier les vecteurs issus de $A$.**\nPour montrer que le triangle est rectangle en $A$, il faut calculer le produit scalaire des deux vecteurs partant de $A$, c'est-à-dire $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

**Étape 2 — Analyser les autres égalités.**\n$\overrightarrow{AB}\cdot\overrightarrow{BC}=0$ correspond à un angle droit en $B$ ; $\overrightarrow{AC}\cdot\overrightarrow{BC}=0$ correspond à un angle droit en $C$ ; $\overrightarrow{AB}\cdot\overrightarrow{AB}=\|\overrightarrow{AB}\|^2$ ne peut être nul que si $A=B$, ce qui est exclu dans un triangle.

**Étape 3 — Conclure.**\nLa condition correcte est $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ ».`,
    r`**Étape 1 — Calculer les vecteurs issus de $A$.**\nPour $A(0;0)$, $B(1;2)$ et $C(k;1)$ :\n$$\overrightarrow{AB}(1;2),\qquad \overrightarrow{AC}(k;1).$$

**Étape 2 — Écrire la condition d'angle droit en $A$.**\nLe triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$, soit $1\times k+2\times 1=0$.

**Étape 3 — Résoudre.**\nOn obtient $k+2=0$, donc $k=-2$. Pour $k=-2$, $\overrightarrow{AC}(-2;1)$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}=1\times(-2)+2\times 1=0$.

> **Conclusion.** On a $k=\boxed{-2}$.`,
    r`**Étape 1 — Repérer les vecteurs.**\nLes vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont tous deux issus du sommet $A$. Leur angle est l'angle $\widehat{BAC}$ du triangle.

**Étape 2 — Utiliser la caractérisation de l'orthogonalité.**\nSi $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$, alors $\overrightarrow{AB}\perp\overrightarrow{AC}$. L'angle $\widehat{BAC}$ vaut donc $\frac{\pi}{2}$.

**Étape 3 — Conclure.**\nLe triangle $ABC$ est rectangle en $A$ : c'est la définition du cours. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le vecteur $\overrightarrow{AB}$.**\nPour $A(0;0)$ et $B(2;3)$, on a $\overrightarrow{AB}(2-0;3-0)=(2;3)$.

**Étape 2 — Calculer le carré de la norme.**\nPour un vecteur $\vec u(x;y)$, on a $\|\vec u\|^2=x^2+y^2$. Donc\n$$AB^2=2^2+3^2=4+9=13.$$

**Étape 3 — Interpréter.**\nOn a $AB=\sqrt{13}$. Dans l'exemple du cours, on calcule aussi $AC^2=(-3)^2+2^2=13$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ : le triangle est rectangle et isocèle en $A$.

> **Conclusion.** On a $AB^2=\boxed{13}$.`,
    r`**Étape 1 — Tester le triangle A.**\nA : $A(0;0)$, $B(1;2)$, $C(2;-1)$. On a $\overrightarrow{AB}(1;2)$ et $\overrightarrow{AC}(2;-1)$, donc $\overrightarrow{AB}\cdot\overrightarrow{AC}=1\times 2+2\times(-1)=0$. Rectangle en $A$. Vraie.

**Étape 2 — Tester les triangles B et C.**\nB : $\overrightarrow{AB}(2;0)$ et $\overrightarrow{AC}(0;3)$ donnent $2\times 0+0\times 3=0$. Rectangle en $A$. Vraie.\nC : $\overrightarrow{AB}(3;1)$ et $\overrightarrow{AC}(-1;3)$ donnent $3\times(-1)+1\times 3=0$. Rectangle en $A$. Vraie.

**Étape 3 — Tester le triangle D.**\nD : $\overrightarrow{AB}(1;1)$ et $\overrightarrow{AC}(2;3)$ donnent $1\times 2+1\times 3=5\ne 0$. Non rectangle en $A$. Fausse. Les triangles corrects sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(0;0)$, $B(1;2)$, $C(2;-1)$ », la proposition B : « $A(1;1)$, $B(3;1)$, $C(1;4)$ » et la proposition C : « $A(0;0)$, $B(3;1)$, $C(-1;3)$ ».`,
    r`**Étape 1 — Vérifier l'angle droit en $A$.**\nPour $A(0;0)$, $B(2;3)$ et $C(-3;2)$, on a $\overrightarrow{AB}(2;3)$, $\overrightarrow{AC}(-3;2)$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times(-3)+3\times 2=0$. Le triangle est rectangle en $A$.

**Étape 2 — Calculer les coordonnées de $\overrightarrow{BC}$.**\nOn a $\overrightarrow{BC}(-3-2;2-3)=(-5;-1)$.

**Étape 3 — Calculer $BC^2$.**\nOn obtient\n$$BC^2=(-5)^2+(-1)^2=25+1=26.$$\nOn peut vérifier que $AB^2+AC^2=13+13=26=BC^2$, ce qui est cohérent avec le théorème de Pythagore.

> **Conclusion.** On a $BC^2=\boxed{26}$.`,
    r`**Étape 1 — Repérer les vecteurs et leur sommet commun.**\nLes vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BC}$ ont tous deux pour origine le point $B$. Leur produit scalaire nul signifie que $\overrightarrow{BA}\perp\overrightarrow{BC}$.

**Étape 2 — Identifier l'angle droit.**\nL'angle entre $\overrightarrow{BA}$ et $\overrightarrow{BC}$ est l'angle $\widehat{ABC}$, de sommet $B$. Il vaut donc $\frac{\pi}{2}$ et le triangle est rectangle en $B$.

**Étape 3 — Éliminer les autres propositions.**\nL'angle droit en $A$ correspondrait à $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ et celui en $C$ à $\overrightarrow{CA}\cdot\overrightarrow{CB}=0$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « en $B$ ».`,
    r`**Étape 1 — Utiliser la nullité du produit scalaire.**\nLa condition $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ signifie que $\overrightarrow{AB}\perp\overrightarrow{AC}$ : l'angle $\widehat{BAC}$ est droit et le triangle est rectangle en $A$.

**Étape 2 — Utiliser l'égalité des longueurs.**\nLa condition $AB=AC$ signifie que les deux côtés issus de $A$ ont la même longueur : le triangle est isocèle en $A$.

**Étape 3 — Conclure.**\nLes deux propriétés sont réunies au même sommet $A$ : le triangle est rectangle et isocèle en $A$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les vecteurs issus de $A$.**\nPour $A(0;0)$, $B(2;1)$ et $C(1;k)$ :\n$$\overrightarrow{AB}(2;1),\qquad \overrightarrow{AC}(1;k).$$

**Étape 2 — Écrire la condition d'angle droit en $A$.**\nLe triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$, soit $2\times 1+1\times k=0$.

**Étape 3 — Résoudre.**\nOn obtient $2+k=0$, donc $k=-2$. Pour $k=-2$, $\overrightarrow{AC}(1;-2)$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times 1+1\times(-2)=0$.

> **Conclusion.** On a $k=\boxed{-2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**\nC'est la caractérisation du triangle rectangle en $A$ : $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ équivaut à $\overrightarrow{AB}\perp\overrightarrow{AC}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : si le triangle est rectangle en $A$, les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux, donc leur produit scalaire est nul. Vraie.\nC : si le triangle est rectangle en $B$, les vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BC}$ sont orthogonaux, donc $\overrightarrow{BA}\cdot\overrightarrow{BC}=0$. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ donne l'angle droit en $A$, car les deux vecteurs partent de $A$. L'affirmation qui le place en $B$ est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$. », la proposition B : « Si le triangle est rectangle en $A$, alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$. » et la proposition C : « Si le triangle est rectangle en $B$, alors $\overrightarrow{BA}\cdot\overrightarrow{BC}=0$. ».`,
    r`**Étape 1 — Calculer les vecteurs issus de $A$.**\nPour $A(0;0)$, $B(2;3)$ et $C(-3;2)$ :\n$$\overrightarrow{AB}(2;3),\qquad \overrightarrow{AC}(-3;2).$$

**Étape 2 — Montrer que le triangle est rectangle en $A$.**\nOn a $\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times(-3)+3\times 2=-6+6=0$, donc $\overrightarrow{AB}\perp\overrightarrow{AC}$ : le triangle est rectangle en $A$.

**Étape 3 — Montrer qu'il est isocèle en $A$.**\nOn calcule $AB=\sqrt{2^2+3^2}=\sqrt{13}$ et $AC=\sqrt{(-3)^2+2^2}=\sqrt{13}$. Les côtés issus de $A$ sont égaux, donc le triangle est isocèle en $A$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « rectangle et isocèle en $A$ ».`,
    r`**Étape 1 — Vérifier l'angle droit en $A$.**\nPour $A(0;0)$, $B(2;5)$ et $C(5;-2)$, on a $\overrightarrow{AB}(2;5)$, $\overrightarrow{AC}(5;-2)$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times 5+5\times(-2)=10-10=0$. Le triangle est rectangle en $A$.

**Étape 2 — Calculer $\overrightarrow{BC}$.**\nOn a $\overrightarrow{BC}(5-2;-2-5)=(3;-7)$.

**Étape 3 — Calculer $BC^2$.**\nOn obtient\n$$BC^2=3^2+(-7)^2=9+49=58.$$\nOn vérifie que $AB^2+AC^2=(4+25)+(25+4)=29+29=58=BC^2$.

> **Conclusion.** On a $BC^2=\boxed{58}$.`,
    r`**Étape 1 — Identifier le sommet commun aux vecteurs.**\nLes vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont pour origine le point $A$ : leur angle est l'angle $\widehat{BAC}$.

**Étape 2 — Interpréter le produit scalaire nul.**\nSi $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$, alors $\overrightarrow{AB}\perp\overrightarrow{AC}$, donc l'angle $\widehat{BAC}$ est droit. Le triangle est rectangle en $A$.

**Étape 3 — Conclure.**\nL'affirmation place l'angle droit en $B$, ce qui correspondrait à $\overrightarrow{BA}\cdot\overrightarrow{BC}=0$ et non à $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les vecteurs issus de $B$.**\nPour $A(-2;1)$, $B(1;3)$ et $C(3;0)$ :\n$$\overrightarrow{BA}(-2-1;1-3)=(-3;-2),\qquad \overrightarrow{BC}(3-1;0-3)=(2;-3).$$

**Étape 2 — Calculer le produit scalaire.**\nOn obtient\n$$\overrightarrow{BA}\cdot\overrightarrow{BC}=(-3)\times 2+(-2)\times(-3)=-6+6=0.$$

**Étape 3 — Interpréter.**\nLes vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BC}$ sont orthogonaux : l'angle en $B$ est droit, le triangle est rectangle en $B$.

> **Conclusion.** On a $\overrightarrow{BA}\cdot\overrightarrow{BC}=\boxed{0}$.`,
    r`**Étape 1 — Tester l'angle en $B$.**\nPour $A(-2;1)$, $B(1;3)$ et $C(3;0)$, on a $\overrightarrow{BA}(-3;-2)$ et $\overrightarrow{BC}(2;-3)$. Ainsi $\overrightarrow{BA}\cdot\overrightarrow{BC}=(-3)\times 2+(-2)\times(-3)=-6+6=0$. Le triangle est rectangle en $B$.

**Étape 2 — Vérifier les autres sommets.**\nEn $A$ : $\overrightarrow{AB}(3;2)$ et $\overrightarrow{AC}(5;-1)$ donnent $3\times 5+2\times(-1)=13\ne 0$. En $C$ : $\overrightarrow{CA}(-5;1)$ et $\overrightarrow{CB}(-2;3)$ donnent $(-5)\times(-2)+1\times 3=13\ne 0$.

**Étape 3 — Conclure.**\nSeul le sommet $B$ donne un produit scalaire nul. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « en $B$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**\nA : c'est la caractérisation du triangle rectangle en $A$ : $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ équivaut à $\overrightarrow{AB}\perp\overrightarrow{AC}$. Vraie.\nB : si le triangle est rectangle en $A$, les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux, donc leur produit scalaire est nul. Vraie.

**Étape 2 — Vérifier la proposition C.**\nC : si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$, le triangle est rectangle en $A$. Si de plus $AB=AC$, les deux côtés de l'angle droit ont même longueur : le triangle est rectangle et isocèle en $A$. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ donne l'angle droit en $A$, car les deux vecteurs partent de $A$, et non en $B$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$. », la proposition B : « Si le triangle est rectangle en $A$, alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$. » et la proposition C : « Si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ et $AB=AC$, alors le triangle est rectangle et isocèle en $A$. ».`,
  ],
  "1re-produit-scalaire-p4-s3": [
    r`**Étape 1 — Calculer le produit scalaire et les normes.**\nPour $\vec u(1;0)$ et $\vec v(1;1)$ : $\vec u\cdot\vec v=1\times 1+0\times 1=1$, $\|\vec u\|=1$ et $\|\vec v\|=\sqrt{1^2+1^2}=\sqrt 2$.

**Étape 2 — Appliquer la formule de l'angle aigu.**\nL'angle aigu $\theta$ entre les droites vérifie
$$\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}=\frac{|1|}{1\times\sqrt 2}=\frac{1}{\sqrt 2}=\frac{\sqrt 2}{2}.$$

**Étape 3 — Lire l'angle.**\nSur $[0;\frac{\pi}{2}]$, le cosinus vaut $\frac{\sqrt 2}{2}$ pour $\theta=\frac{\pi}{4}$ radians, soit $45$ degrés.

> **Conclusion.** L'angle aigu mesure $\boxed{45}$ degrés.`,
    r`**Étape 1 — Justifier la valeur absolue.**\nSi l'on remplace $\vec u$ par $-\vec u$, le produit scalaire change de signe, mais la droite reste la même. L'angle aigu entre les droites ne doit pas dépendre de l'orientation choisie pour les vecteurs directeurs.

**Étape 2 — Calculer le cosinus de l'angle aigu.**\nPour $\vec u$ et $\vec v$ non nuls, l'angle $(\vec u,\vec v)$ a pour cosinus $\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$. L'angle aigu entre les droites est soit $(\vec u,\vec v)$, soit son supplément $\pi-(\vec u,\vec v)$. Dans les deux cas, son cosinus vaut $\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$.

**Étape 3 — Conclure.**\nLa formule annoncée est bien celle de l'angle aigu entre deux droites. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit scalaire et les normes.**\nPour $\vec u(1;0)$ et $\vec v(-1;1)$ : $\vec u\cdot\vec v=1\times(-1)+0\times 1=-1$, $\|\vec u\|=1$ et $\|\vec v\|=\sqrt{(-1)^2+1^2}=\sqrt 2$.

**Étape 2 — Appliquer la valeur absolue.**\nL'angle aigu $\theta$ entre les droites vérifie
$$\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}=\frac{|-1|}{1\times\sqrt 2}=\frac{1}{\sqrt 2}=\frac{\sqrt 2}{2}.$$

**Étape 3 — Lire l'angle.**\nOn en déduit $\theta=\frac{\pi}{4}$. Sans la valeur absolue, on aurait obtenu $-\frac{\sqrt 2}{2}$, soit l'angle obtus $\frac{3\pi}{4}$, qui est le supplément. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(3;0)$ et $\vec v(0;5)$ : $\vec u\cdot\vec v=3\times 0+0\times 5=0$.

**Étape 2 — Interpréter.**\nLe produit scalaire est nul, donc les vecteurs directeurs sont orthogonaux : les deux droites sont perpendiculaires.

**Étape 3 — Donner l'angle.**\nDeux droites perpendiculaires forment un angle droit, c'est-à-dire un angle de $90$ degrés (soit $\frac{\pi}{2}$ radians). La formule donne d'ailleurs $\cos\theta=\frac{0}{3\times 5}=0$.

> **Conclusion.** L'angle aigu mesure $\boxed{90}$ degrés.`,
    r`**Étape 1 — Rappeler l'effet du choix des vecteurs directeurs.**\nUn vecteur directeur d'une droite peut être remplacé par son opposé. L'angle entre deux droites est donc défini comme l'angle aigu, compris dans $[0;\frac{\pi}{2}]$, formé par leurs vecteurs directeurs.

**Étape 2 — Écrire le cosinus.**\nPour $\vec u$ et $\vec v$ non nuls, le cosinus de l'angle aigu entre les droites est la valeur absolue du cosinus de $(\vec u,\vec v)$ : on obtient $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$.

**Étape 3 — Éliminer les autres propositions.**\nLa proposition A omet la valeur absolue et peut donner un cosinus négatif. La proposition C donne un cosinus négatif, impossible pour un angle aigu. La proposition D inverse numérateur et dénominateur. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$ ».`,
    r`**Étape 1 — Calculer le produit scalaire et les normes.**\nPour $\vec u(1;0)$ et $\vec v(1;\sqrt 3)$ : $\vec u\cdot\vec v=1\times 1+0\times\sqrt 3=1$, $\|\vec u\|=1$ et $\|\vec v\|=\sqrt{1+3}=2$.

**Étape 2 — Calculer le cosinus de l'angle aigu.**\nOn obtient
$$\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}=\frac{1}{1\times 2}=\frac{1}{2}.$$

**Étape 3 — Lire l'angle.**\nSur $[0;\frac{\pi}{2}]$, le cosinus vaut $\frac{1}{2}$ pour $\theta=\frac{\pi}{3}$ radians, soit $60$ degrés.

> **Conclusion.** L'angle aigu mesure $\boxed{60}$ degrés.`,
    r`**Étape 1 — Utiliser la formule avec le cosinus.**\nPour deux vecteurs non nuls $\vec u$ et $\vec v$ issus d'un sommet, l'angle géométrique $\theta$ du triangle vérifie $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos\theta$, donc $\cos\theta=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$.

**Étape 2 — Étudier le signe.**\nIci $\vec u\cdot\vec v<0$ et $\|\vec u\|\,\|\vec v\|>0$, donc $\cos\theta<0$.

**Étape 3 — Conclure.**\nPour un angle géométrique $\theta\in[0;\pi]$, un cosinus strictement négatif signifie $\theta\in]\frac{\pi}{2};\pi]$ : l'angle est obtus. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(2;0)$ et $\vec v(1;\sqrt 3)$ : $\vec u\cdot\vec v=2\times 1+0\times\sqrt 3=2$.

**Étape 2 — Prendre la valeur absolue.**\nComme $2>0$, on a $|\vec u\cdot\vec v|=|2|=2$.

**Étape 3 — Interpréter.**\nCe produit scalaire positif indique que l'angle $(\vec u,\vec v)$ est aigu. Pour l'angle aigu entre les droites, la valeur absolue ne change rien ici : elle vaudrait aussi $2$ si le produit était négatif.

> **Conclusion.** On a $|\vec u\cdot\vec v|=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**\nPour l'angle aigu $\theta$ entre deux droites de vecteurs directeurs $\vec u$ et $\vec v$ non nuls, la formule du cours est $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : si $\vec u\cdot\vec v=0$, alors $\cos\theta=0$, donc $\theta=\frac{\pi}{2}$ : les droites sont perpendiculaires. Vraie.\nC : l'angle aigu entre deux droites est par définition compris dans $[0;\frac{\pi}{2}]$. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : si $\vec u\cdot\vec v<0$, l'angle $(\vec u,\vec v)$ est obtus, mais l'angle aigu entre les droites est son supplément, donc un angle aigu. La valeur absolue est précisément là pour corriger ce cas. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$. », la proposition B : « Si $\vec u\cdot\vec v=0$, alors les droites sont perpendiculaires. » et la proposition C : « L'angle aigu $\theta$ appartient à $[0;\frac{\pi}{2}]$. ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(3;4)$ et $\vec v(4;-3)$ : $\vec u\cdot\vec v=3\times 4+4\times(-3)=12-12=0$.

**Étape 2 — Calculer les normes.**\nOn a $\|\vec u\|=\sqrt{3^2+4^2}=5$ et $\|\vec v\|=\sqrt{4^2+(-3)^2}=5$.

**Étape 3 — Calculer le cosinus.**\nOn obtient
$$\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}=\frac{0}{5\times 5}=0.$$\nLes droites sont perpendiculaires : l'angle aigu vaut $\frac{\pi}{2}$ et son cosinus est nul.

> **Conclusion.** On a $\cos\theta=\boxed{0}$.`,
    r`**Étape 1 — Calculer le produit scalaire et les normes.**\nPour $\vec u(1;0)$ et $\vec v(-1;\sqrt 3)$ : $\vec u\cdot\vec v=1\times(-1)+0\times\sqrt 3=-1$, $\|\vec u\|=1$ et $\|\vec v\|=\sqrt{1+3}=2$.

**Étape 2 — Appliquer la valeur absolue.**\nL'angle aigu $\theta$ entre les droites vérifie
$$\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}=\frac{|-1|}{1\times 2}=\frac{1}{2}.$$

**Étape 3 — Lire l'angle.**\nSur $[0;\frac{\pi}{2}]$, le cosinus vaut $\frac{1}{2}$ pour $\theta=\frac{\pi}{3}$. L'angle $(\vec u,\vec v)$ est obtus et vaut $\frac{2\pi}{3}$, mais l'angle entre les droites est son supplément aigu $\frac{\pi}{3}$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Relier perpendicularité et orthogonalité.**\nDeux droites de vecteurs directeurs $\vec u$ et $\vec v$ non nuls sont perpendiculaires si et seulement si leurs vecteurs directeurs sont orthogonaux.

**Étape 2 — Utiliser la caractérisation de l'orthogonalité.**\nOr $\vec u\perp\vec v$ si et seulement si $\vec u\cdot\vec v=0$. On peut aussi le voir avec le cosinus : $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$, qui est nul si et seulement si $\vec u\cdot\vec v=0$.

**Étape 3 — Conclure.**\nL'équivalence annoncée est vraie : deux droites sont perpendiculaires si et seulement si le produit scalaire de leurs vecteurs directeurs est nul.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(1;1)$ et $\vec v(1;\sqrt 3)$ :\n$$\vec u\cdot\vec v=1\times 1+1\times\sqrt 3=1+\sqrt 3.$$

**Étape 2 — Calculer les normes et le cosinus.**\nOn a $\|\vec u\|=\sqrt{1^2+1^2}=\sqrt 2$ et $\|\vec v\|=\sqrt{1+3}=2$. Donc
$$\cos\theta=\frac{1+\sqrt 3}{2\sqrt 2}.$$\nEn multipliant numérateur et dénominateur par $\sqrt 2$, on obtient $\frac{\sqrt 2+\sqrt 6}{4}$, qui est la valeur de $\cos\frac{\pi}{12}$.

**Étape 3 — Conclure.**\nL'angle aigu entre les droites est donc $\theta=\frac{\pi}{12}$ radians, soit $\frac{180}{12}=15$ degrés.

> **Conclusion.** L'angle aigu mesure $\boxed{15}$ degrés.`,
    r`**Étape 1 — Vérifier la proposition A.**\nPour l'angle géométrique d'un triangle formé par deux vecteurs $\vec u$ et $\vec v$ issus d'un même sommet, on garde le signe du produit scalaire : $\cos\theta=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : si $\cos\theta<0$, alors l'angle $\theta\in[0;\pi]$ est obtus. Vraie.\nC : pour l'angle aigu entre deux droites, on prend la valeur absolue pour obtenir un cosinus positif et un angle dans $[0;\frac{\pi}{2}]$ : $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : si $\vec u\cdot\vec v<0$, l'angle $(\vec u,\vec v)$ est obtus, mais l'angle aigu entre les droites est son supplément, qui est aigu. Un angle aigu ne peut pas être obtus : l'affirmation est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour l'angle géométrique d'un triangle, on garde le signe : $\cos\theta=\frac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$. », la proposition B : « Un cosinus négatif signale un angle obtus. » et la proposition C : « Pour l'angle aigu entre deux droites, on prend la valeur absolue : $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$. ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(3;1)$ et $\vec v(-1;3)$ : $\vec u\cdot\vec v=3\times(-1)+1\times 3=-3+3=0$.

**Étape 2 — Interpréter.**\nLe produit scalaire est nul, donc les vecteurs directeurs sont orthogonaux. Les deux droites sont donc perpendiculaires.

**Étape 3 — Conclure.**\nL'angle aigu entre deux droites perpendiculaires vaut $\frac{\pi}{2}$ (soit $90$ degrés). Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\pi}{2}$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(1;\sqrt 3)$ et $\vec v(\sqrt 3;1)$ :\n$$\vec u\cdot\vec v=1\times\sqrt 3+\sqrt 3\times 1=2\sqrt 3.$$

**Étape 2 — Calculer les normes et le cosinus.**\nOn a $\|\vec u\|=\sqrt{1+3}=2$ et $\|\vec v\|=\sqrt{3+1}=2$. Donc
$$\cos\theta=\frac{|2\sqrt 3|}{2\times 2}=\frac{2\sqrt 3}{4}=\frac{\sqrt 3}{2}.$$

**Étape 3 — Lire l'angle.**\nSur $[0;\frac{\pi}{2}]$, le cosinus vaut $\frac{\sqrt 3}{2}$ pour $\theta=\frac{\pi}{6}$ radians, soit $\frac{180}{6}=30$ degrés.

> **Conclusion.** L'angle aigu mesure $\boxed{30}$ degrés.`,
    r`**Étape 1 — Analyser la situation.**\nSi $\vec u\cdot\vec v<0$, alors l'angle $(\vec u,\vec v)$ est obtus (strictement supérieur à $\frac{\pi}{2}$). Mais l'angle aigu entre les droites est l'angle aigu formé par leurs directions, c'est-à-dire le supplément $\pi-(\vec u,\vec v)$.

**Étape 2 — Vérifier sur un exemple.**\nPrenons $\vec u(1;0)$ et $\vec v(-1;1)$ : $\vec u\cdot\vec v=-1<0$, donc l'angle $(\vec u,\vec v)$ vaut $\frac{3\pi}{4}$. L'angle aigu entre les droites vaut pourtant $\frac{\pi}{4}$, soit $45$ degrés.

**Étape 3 — Conclure.**\nL'angle aigu entre deux droites ne peut jamais être obtus : il appartient à $[0;\frac{\pi}{2}]$. La valeur absolue dans la formule le garantit. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer le produit scalaire.**\nPour $\vec u(\sqrt 3;1)$ et $\vec v(0;1)$ :\n$$\vec u\cdot\vec v=\sqrt 3\times 0+1\times 1=1.$$

**Étape 2 — Calculer les normes.**\nOn a $\|\vec u\|=\sqrt{(\sqrt 3)^2+1^2}=\sqrt{3+1}=2$ et $\|\vec v\|=\sqrt{0^2+1^2}=1$.

**Étape 3 — Calculer le cosinus de l'angle aigu.**\nOn obtient
$$\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}=\frac{|1|}{2\times 1}=\frac{1}{2}=0,5.$$\nL'angle aigu vaut donc $60$ degrés, et son cosinus $0,5$.

> **Conclusion.** On a $\cos\theta=\boxed{0.5}$.`,
    r`**Étape 1 — Relier l'angle aigu au supplément.**\nSi l'angle $(\vec u,\vec v)$ est obtus, il appartient à $]\frac{\pi}{2};\pi[$. L'angle aigu entre les deux droites est alors l'angle supplémentaire $\pi-(\vec u,\vec v)$, qui appartient à $]0;\frac{\pi}{2}[$.

**Étape 2 — Vérifier le cosinus.**\nOn a $\cos(\pi-(\vec u,\vec v))=-\cos(\vec u,\vec v)=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$ puisque $\cos(\vec u,\vec v)<0$ dans ce cas. La valeur absolue redonne bien le cosinus de l'angle aigu.

**Étape 3 — Éliminer les autres propositions.**\nLa proposition A donne l'angle obtus, la proposition B utilise le produit scalaire signé (donc négatif), incompatible avec un angle aigu, et la proposition C n'est vraie que pour des droites perpendiculaires. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $\theta=\pi-(\vec u,\vec v)$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**\nPour l'angle aigu $\theta$ entre deux droites de vecteurs directeurs $\vec u$ et $\vec v$ non nuls, la formule est $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**\nB : les droites sont perpendiculaires si et seulement si $\vec u\cdot\vec v=0$, ce qui annule le cosinus et donne $\theta=\frac{\pi}{2}$. Vraie.\nC : pour l'angle géométrique d'un triangle, on garde le signe du produit scalaire ; un produit scalaire négatif donne un cosinus négatif, donc un angle obtus. Vraie.

**Étape 3 — Vérifier la proposition D.**\nD : si $\vec u\cdot\vec v<0$, l'angle $(\vec u,\vec v)$ est obtus alors que l'angle aigu entre les droites est son supplément. Les deux angles ne sont donc pas toujours égaux. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\theta=\frac{|\vec u\cdot\vec v|}{\|\vec u\|\,\|\vec v\|}$. », la proposition B : « Les droites sont perpendiculaires si et seulement si $\vec u\cdot\vec v=0$. » et la proposition C : « Pour l'angle géométrique d'un triangle, un produit scalaire négatif correspond à un angle obtus. ».`,
  ],
  "1re-produit-scalaire-p5-s0": [
    r`**Étape 1 — Écrire la formule d'Al-Kashi à l'angle $\widehat A$.**
Dans le triangle $ABC$, le côté opposé à l'angle $\widehat A$ est $BC$. La formule donne
$$BC^2=AB^2+AC^2-2 \times AB \times AC \times \cos\widehat{BAC}.$$

**Étape 2 — Remplacer les données.**
On a $AB=5$, $AC=4$ et $\widehat{BAC}=\dfrac{\pi}{3}$, donc $\cos\widehat{BAC}=\dfrac{1}{2}$. Ainsi
$$BC^2=5^2+4^2-2 \times 5 \times 4 \times \dfrac{1}{2}=25+16-20=21.$$

**Étape 3 — Éliminer les distracteurs.**
A $61$ correspond à $25+16+20$ : le signe devant le terme en cosinus a été changé. C $41$ correspond à $25+16$ : le terme $-2bc\cos\widehat A$ a été oublié. D $11$ ne correspond à aucun calcul cohérent. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $21$ ».`,
    r`**Étape 1 — Identifier le côté opposé à l'angle.**
Dans le triangle $ABC$, l'angle $\widehat{BAC}$ est l'angle au sommet $A$. Le côté opposé est donc $BC$. D'après le théorème d'Al-Kashi :
$$BC^2=AB^2+AC^2-2 \times AB \times AC \times \cos\widehat{BAC}.$$

**Étape 2 — Calculer.**
Avec $AB=4$, $AC=6$ et $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$ :
$$BC^2=4^2+6^2-2 \times 4 \times 6 \times \dfrac{1}{2}=16+36-24=52-24=28.$$

**Étape 3 — Vérifier la cohérence.**
L'angle est aigu, donc le terme $-2 \times AB \times AC \times \cos\widehat A$ est négatif et $BC^2$ doit être inférieur à $AB^2+AC^2=52$. On trouve bien $28<52$. Le résultat est cohérent.

> **Conclusion.** On a $BC^2=\boxed{28}$.`,
    r`**Étape 1 — Rappeler la notation d'Al-Kashi.**
Dans le triangle $ABC$, on pose $a=BC$, $b=CA$ et $c=AB$. Le côté $a$ est donc le côté opposé au sommet $A$, c'est-à-dire le côté opposé à l'angle $\widehat A$.

**Étape 2 — Relire la formule.**
Le théorème d'Al-Kashi s'écrit
$$a^2=b^2+c^2-2bc\cos\widehat A.$$
Le membre de gauche fait intervenir le côté $a$, et le cosinus qui apparaît à droite est celui de l'angle $\widehat A$, situé entre les côtés $b$ et $c$. Le côté isolé est bien le côté opposé à l'angle utilisé.

**Étape 3 — Conclure.**
La réponse à la question est oui : dans la formule, $a$ est le côté opposé à l'angle $\widehat A$.

> **Conclusion.** La réponse est « oui » : dans $a^2=b^2+c^2-2bc\cos\widehat A$, le côté $a=BC$ est opposé à l'angle $\widehat A$.`,
    r`**Étape 1 — Utiliser le cas particulier de l'angle droit.**
Le triangle $ABC$ est rectangle en $A$, donc $\widehat{BAC}=\dfrac{\pi}{2}$. Son cosinus vaut $\cos\dfrac{\pi}{2}=0$. La formule d'Al-Kashi appliquée en $A$ devient donc
$$BC^2=AB^2+AC^2-2 \times AB \times AC \times 0=AB^2+AC^2.$$
On retrouve le théorème de Pythagore.

**Étape 2 — Calculer $BC^2$.**
Avec $AB=6$ et $AC=8$ :
$$BC^2=6^2+8^2=36+64=100.$$

**Étape 3 — En déduire $BC$.**
Comme $BC$ est une longueur positive, $BC=\sqrt{100}=10$. On vérifie la cohérence : le triangle de côtés $6$, $8$ et $10$ est bien rectangle en $A$ d'après la réciproque de Pythagore.

> **Conclusion.** On a $BC=\boxed{10}$.`,
    r`**Étape 1 — Calculer le cosinus de l'angle droit.**
On a $\widehat A=\dfrac{\pi}{2}$, donc $\cos\widehat A=\cos\dfrac{\pi}{2}=0$.

**Étape 2 — Remplacer dans la formule.**
En partant de $a^2=b^2+c^2-2bc\cos\widehat A$, le terme $-2bc\cos\widehat A$ s'annule :
$$a^2=b^2+c^2-2bc \times 0=b^2+c^2.$$
On obtient donc $a^2=b^2+c^2$, ce qui est exactement l'énoncé du théorème de Pythagore pour le triangle $ABC$ rectangle en $A$.

**Étape 3 — Éliminer les distracteurs.**
A garde un terme $+2bc$ : c'est la formule erronée avec un signe plus. B garde $-2bc$, ce qui reviendrait à un cosinus égal à $1$. D change le signe de $c^2$. Seule la proposition C donne la bonne simplification.

> **Conclusion.** La bonne réponse est la proposition C : « $a^2=b^2+c^2$ ».`,
    r`**Étape 1 — Écrire la formule d'Al-Kashi à l'angle $\widehat A$.**
Le côté opposé à l'angle $\widehat{BAC}$ est $BC$, donc
$$BC^2=AB^2+AC^2-2 \times AB \times AC \times \cos\widehat{BAC}.$$

**Étape 2 — Utiliser le cosinus d'un angle obtus.**
Ici $\widehat{BAC}=\dfrac{2\pi}{3}$, donc $\cos\dfrac{2\pi}{3}=-\dfrac{1}{2}$. En remplaçant :
$$BC^2=4^2+6^2-2 \times 4 \times 6 \times \left(-\dfrac{1}{2}\right)=16+36+24=76.$$

**Étape 3 — Éliminer les distracteurs.**
B $28$ correspond au calcul avec $\cos\widehat A=+\dfrac{1}{2}$ : le signe du cosinus a été oublié. C $52$ correspond à $16+36$ : le terme en cosinus a été omis. D $100$ correspond à $(4+6)^2$, calcul sans rapport avec la formule. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $76$ ».`,
    r`**Étape 1 — Poser la formule d'Al-Kashi.**
Dans le triangle $ABC$, le côté $BC$ est opposé à l'angle $\widehat{BAC}$, donc
$$BC^2=AB^2+AC^2-2 \times AB \times AC \times \cos\widehat{BAC}.$$

**Étape 2 — Remplacer et calculer $BC^2$.**
On a $AB=3$, $AC=5$ et $\cos\dfrac{2\pi}{3}=-\dfrac{1}{2}$. Ainsi
$$BC^2=3^2+5^2-2 \times 3 \times 5 \times \left(-\dfrac{1}{2}\right)=9+25+15=49.$$

**Étape 3 — En déduire $BC$.**
Comme $BC$ est une longueur positive,
$$BC=\sqrt{49}=7.$$
L'angle est obtus, donc $BC^2>AB^2+AC^2=34$, ce qui est bien le cas puisque $49>34$. Le résultat est cohérent.

> **Conclusion.** On a $BC=\boxed{7}$.`,
    r`**Étape 1 — Écrire la formule d'Al-Kashi.**
Dans le triangle $ABC$, avec $a=BC$, $b=CA$ et $c=AB$ :
$$a^2=b^2+c^2-2bc\cos\widehat A.$$

**Étape 2 — Étudier le signe du cosinus.**
Si l'angle $\widehat A$ est obtus, alors $\widehat A \in \left]\dfrac{\pi}{2};\pi\right[$ et $\cos\widehat A<0$. Les longueurs $b$ et $c$ sont positives, donc le produit $-2bc\cos\widehat A$ est strictement positif.

**Étape 3 — Comparer $a^2$ et $b^2+c^2$.**
On a donc
$$a^2=b^2+c^2+(-2bc\cos\widehat A)>b^2+c^2,$$
car on ajoute à $b^2+c^2$ une quantité strictement positive. Le côté opposé à l'angle obtus est plus grand que dans le cas d'un angle droit. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $\widehat A$ est obtus, alors $a^2>b^2+c^2$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La formule d'Al-Kashi appliquée à l'angle $\widehat A$ isole le côté opposé $a=BC$ :
$$a^2=b^2+c^2-2bc\cos\widehat A.$$
La proposition A est correcte.

**Étape 2 — Vérifier la proposition B.**
En permutant circulairement les sommets $A$, $B$ et $C$, on obtient la formule relative à l'angle $\widehat B$ :
$$b^2=a^2+c^2-2ac\cos\widehat B.$$
La proposition B est correcte.

**Étape 3 — Réfuter C et D.**
C comporte un signe $+$ devant $2ab\cos\widehat C$ : c'est faux, la formule d'Al-Kashi comporte un signe moins. D utilise $\cos\widehat B$ alors que le côté isolé $a$ est opposé à l'angle $\widehat A$ : c'est faux également. Les bonnes réponses sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « $a^2=b^2+c^2-2bc\cos\widehat A$ » et la proposition B : « $b^2=a^2+c^2-2ac\cos\widehat B$ ».`,
    r`**Étape 1 — Isoler le cosinus de l'angle.**
La formule d'Al-Kashi donne $BC^2=AB^2+AC^2-2 \times AB \times AC \times \cos\widehat A$. En isolant le cosinus :
$$\cos\widehat A=\dfrac{AB^2+AC^2-BC^2}{2 \times AB \times AC}.$$

**Étape 2 — Remplacer les données.**
Avec $AB=5$, $AC=8$ et $BC=7$ :
$$\cos\widehat A=\dfrac{5^2+8^2-7^2}{2 \times 5 \times 8}=\dfrac{25+64-49}{80}=\dfrac{40}{80}=\dfrac{1}{2}.$$

**Étape 3 — Vérifier.**
Le cosinus obtenu est compris entre $-1$ et $1$ : c'est cohérent. On reconnaît la valeur $\dfrac{1}{2}=0{,}5$, qui correspond à un angle de $\dfrac{\pi}{3}$. La valeur demandée est $0{,}5$.

> **Conclusion.** On a $\cos\widehat A=\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser le résultat du calcul du cosinus.**
Dans le triangle $ABC$ de côtés $AB=5$, $AC=8$ et $BC=7$, la formule d'Al-Kashi donne
$$\cos\widehat A=\dfrac{AB^2+AC^2-BC^2}{2 \times AB \times AC}=\dfrac{25+64-49}{80}=\dfrac{40}{80}=\dfrac{1}{2}.$$

**Étape 2 — Reconnaître la valeur remarquable.**
On cherche l'angle $\widehat A$ dans $[0;\pi]$ tel que $\cos\widehat A=\dfrac{1}{2}$. Cet angle est $\dfrac{\pi}{3}$. En effet, $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$, et le cosinus est strictement décroissant sur $[0;\pi]$, donc c'est la seule solution.

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{\pi}{6}$ donne un cosinus de $\dfrac{\sqrt{3}}{2}$. B $\dfrac{\pi}{2}$ donne un cosinus nul. C $\dfrac{2\pi}{3}$ donne un cosinus de $-\dfrac{1}{2}$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{\pi}{3}$ ».`,
    r`**Étape 1 — Isoler le cosinus.**
La formule d'Al-Kashi appliquée à l'angle $\widehat A$ donne
$$\cos\widehat A=\dfrac{AB^2+AC^2-BC^2}{2 \times AB \times AC}.$$

**Étape 2 — Calculer.**
Avec $AB=7$, $AC=8$ et $BC=13$ :
$$\cos\widehat A=\dfrac{7^2+8^2-13^2}{2 \times 7 \times 8}=\dfrac{49+64-169}{112}=\dfrac{-56}{112}=-\dfrac{1}{2}.$$

**Étape 3 — Interpréter le signe.**
On obtient $\cos\widehat A=-\dfrac{1}{2}=-0{,}5$, ce qui est cohérent avec le fait que $BC^2=169>AB^2+AC^2=113$ : l'angle $\widehat A$ est obtus, et son cosinus est négatif. Le triangle existe car $7+8=15>13$.

> **Conclusion.** On a $\cos\widehat A=\boxed{-0.5}$.`,
    r`**Étape 1 — Écrire la formule d'Al-Kashi.**
Dans le triangle $ABC$ avec $a=BC$, $b=CA$ et $c=AB$ :
$$a^2=b^2+c^2-2bc\cos\widehat A.$$

**Étape 2 — Utiliser le signe du cosinus.**
Si l'angle $\widehat A$ est aigu, alors $\widehat A \in \left]0;\dfrac{\pi}{2}\right[$ et $\cos\widehat A>0$. Comme $b>0$ et $c>0$, le produit $-2bc\cos\widehat A$ est strictement négatif.

**Étape 3 — Comparer.**
On a donc
$$a^2=b^2+c^2+(-2bc\cos\widehat A)<b^2+c^2,$$
puisque l'on retranche une quantité strictement positive à $b^2+c^2$. La réponse est oui : pour un angle aigu, le carré du côté opposé est inférieur à la somme des carrés des deux autres côtés.

> **Conclusion.** La réponse est « oui » : si $\widehat A$ est aigu, alors $a^2<b^2+c^2$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $\widehat A$ est obtus, $\cos\widehat A<0$, donc $-2bc\cos\widehat A>0$ et $a^2>b^2+c^2$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : si $\widehat A$ est aigu, $\cos\widehat A>0$, donc $-2bc\cos\widehat A<0$ et $a^2<b^2+c^2$. B est vraie. C : si $\widehat A=\dfrac{\pi}{2}$, alors $\cos\widehat A=0$, donc $a^2=b^2+c^2$. C est vraie.

**Étape 3 — Réfuter D.**
D : pour un angle obtus, on vient de voir que $a^2>b^2+c^2$ ; l'inégalité $a^2<b^2+c^2$ est donc fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\widehat A$ est obtus, alors $a^2>b^2+c^2$. », la proposition B : « Si $\widehat A$ est aigu, alors $a^2<b^2+c^2$. » et la proposition C : « Si $\widehat A=\dfrac{\pi}{2}$, alors $a^2=b^2+c^2$. ».`,
    r`**Étape 1 — Isoler le cosinus.**
Dans le triangle $ABC$, la formule d'Al-Kashi donne
$$\cos\widehat A=\dfrac{AB^2+AC^2-BC^2}{2 \times AB \times AC}.$$

**Étape 2 — Remplacer les données.**
Avec $AB=4$, $AC=5$ et $BC=6$ :
$$\cos\widehat A=\dfrac{4^2+5^2-6^2}{2 \times 4 \times 5}=\dfrac{16+25-36}{40}=\dfrac{5}{40}.$$

**Étape 3 — Simplifier.**
En divisant le numérateur et le dénominateur par $5$, on obtient $\cos\widehat A=\dfrac{1}{8}=0{,}125$. Le résultat est compris entre $-1$ et $1$, donc c'est cohérent : l'angle $\widehat A$ est aigu, car son cosinus est positif.

> **Conclusion.** On a $\cos\widehat A=\boxed{0.125}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
Dans le triangle $ABC$, le côté $BC$ est opposé à l'angle $\widehat A$. Le théorème d'Al-Kashi s'écrit
$$BC^2=AB^2+AC^2-2 \times AB \times AC \times \cos\widehat A.$$
Le signe devant le terme contenant le cosinus est un signe moins.

**Étape 2 — Identifier l'erreur de l'élève.**
L'élève a écrit un signe $+$ devant $2 \times AB \times AC \times \cos\widehat A$. Il faut donc remplacer $+2$ par $-2$. Le reste de son expression est correct : le côté isolé est bien $BC^2$ et c'est bien le cosinus de l'angle $\widehat A$ qui intervient.

**Étape 3 — Éliminer les distracteurs.**
A est faux car la formule de l'élève est erronée. C est faux : le cosinus ne doit pas être remplacé par un sinus. D est faux : on élève bien les longueurs au carré, donc $BC^2$ et non $BC$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Il faut remplacer $+2$ par $-2$ devant $AB \times AC \times \cos\widehat A$. ».`,
    r`**Étape 1 — Écrire la formule d'Al-Kashi.**
Le côté $BC$ est opposé à l'angle $\widehat{BAC}$, donc
$$BC^2=AB^2+AC^2-2 \times AB \times AC \times \cos\widehat{BAC}.$$

**Étape 2 — Calculer $BC^2$.**
Avec $AB=6$, $AC=10$ et $\cos\dfrac{2\pi}{3}=-\dfrac{1}{2}$ :
$$BC^2=6^2+10^2-2 \times 6 \times 10 \times \left(-\dfrac{1}{2}\right)=36+100+60=196.$$

**Étape 3 — En déduire $BC$.**
Comme $BC>0$,
$$BC=\sqrt{196}=14.$$
On vérifie la cohérence : l'angle est obtus, donc $BC^2$ doit être supérieur à $AB^2+AC^2=136$ ; c'est bien le cas avec $196$. Le résultat est $14$.

> **Conclusion.** On a $BC=\boxed{14}$.`,
    r`**Étape 1 — Écrire la formule d'Al-Kashi.**
Dans le triangle $ABC$, avec $a=BC$, $b=CA$ et $c=AB$ :
$$a^2=b^2+c^2-2bc\cos\widehat A.$$

**Étape 2 — Exploiter l'hypothèse.**
On suppose $a^2=b^2+c^2$. En remplaçant dans la formule :
$$b^2+c^2=b^2+c^2-2bc\cos\widehat A.$$
En retranchant $b^2+c^2$ aux deux membres, on obtient $-2bc\cos\widehat A=0$.

**Étape 3 — Conclure sur la nature du triangle.**
Les longueurs $b$ et $c$ sont strictement positives, donc $-2bc\ne 0$. Par conséquent $\cos\widehat A=0$. Dans $[0;\pi]$, cela impose $\widehat A=\dfrac{\pi}{2}$ : le triangle est rectangle en $A$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $a^2=b^2+c^2$, alors $\cos\widehat A=0$ et le triangle $ABC$ est rectangle en $A$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : la démonstration d'Al-Kashi part de la relation vectorielle $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$, que l'on élève au carré. A est vraie.

**Étape 2 — Vérifier B et C.**
B : pour $AB=2$, $AC=3$ et $BC=4$, on a
$$\cos\widehat A=\dfrac{AB^2+AC^2-BC^2}{2 \times AB \times AC}=\dfrac{4+9-16}{12}=\dfrac{-3}{12}=-\dfrac{1}{4}<0.$$
L'angle $\widehat A$ est donc obtus. B est vraie. C : pour $AB=5$, $AC=4$ et $BC^2=21$,
$$\cos\widehat{BAC}=\dfrac{25+16-21}{2 \times 5 \times 4}=\dfrac{20}{40}=\dfrac{1}{2},$$
donc $\widehat{BAC}=\dfrac{\pi}{3}$. C est vraie.

**Étape 3 — Réfuter D.**
D : si $\widehat A$ est obtus, alors $\cos\widehat A<0$, donc $-2bc\cos\widehat A>0$ : le terme est positif et non négatif. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « La démonstration utilise l'égalité vectorielle $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$. », la proposition B : « Pour $AB=2$, $AC=3$ et $BC=4$, l'angle $\widehat A$ est obtus. » et la proposition C : « Pour $AB=5$, $AC=4$ et $BC^2=21$, on a $\widehat{BAC}=\dfrac{\pi}{3}$. ».`,
    r`**Étape 1 — Isoler le cosinus de l'angle.**
Dans le triangle $ABC$, la formule d'Al-Kashi donne
$$\cos\widehat A=\dfrac{AB^2+AC^2-BC^2}{2 \times AB \times AC}.$$

**Étape 2 — Calculer.**
Avec $AB=5$, $AC=6$ et $BC=7$ :
$$\cos\widehat A=\dfrac{5^2+6^2-7^2}{2 \times 5 \times 6}=\dfrac{25+36-49}{60}=\dfrac{12}{60}.$$

**Étape 3 — Simplifier et interpréter.**
En divisant par $12$, on obtient $\cos\widehat A=\dfrac{1}{5}=0{,}2$. Le cosinus est positif, donc l'angle $\widehat A$ est aigu : l'affirmation d'un angle obtus serait fausse. La valeur demandée est $0{,}2$.

> **Conclusion.** On a $\cos\widehat A=\boxed{0.2}$.`,
  ],
  "1re-produit-scalaire-p5-s1": [
    r`**Étape 1 — Écrire le théorème de la médiane.**
Dans le triangle $ABC$, le point $I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Remplacer et isoler $AI^2$.**
Avec $AB=4$, $AC=6$ et $BC=8$ :
$$16+36=2AI^2+\dfrac{64}{2},\qquad\text{soit}\qquad 52=2AI^2+32.$$
Ainsi $2AI^2=20$ et $AI^2=10$.

**Étape 3 — Éliminer les distracteurs.**
B $5$ correspond à $AI^2/2$ et non à $AI^2$. C $20$ est le double de la valeur cherchée. D $8$ provient d'un mélange avec $BC$ et ne correspond pas au calcul. Seule la proposition A donne $10$.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Appliquer le théorème de la médiane.**
Comme $I$ est le milieu de $[BC]$, on a
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Remplacer les données.**
Ici $AB=3$, $AC=5$ et $BC=6$, donc
$$3^2+5^2=2AI^2+\dfrac{6^2}{2}.$$
Cela donne $9+25=2AI^2+18$, soit $34=2AI^2+18$.

**Étape 3 — Résoudre.**
On obtient $2AI^2=34-18=16$, puis $AI^2=\dfrac{16}{2}=8$. Le carré de la médiane vaut donc bien $8$.

> **Conclusion.** On a $AI^2=\boxed{8}$.`,
    r`**Étape 1 — Rappeler la configuration.**
Le point $I$ est le milieu du côté $[BC]$ : le segment $[AI]$ est la médiane issue de $A$ dans le triangle $ABC$.

**Étape 2 — Énoncer le théorème.**
Le théorème de la médiane affirme précisément que
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$
Cette égalité fait intervenir les deux côtés adjacents à $A$, la médiane issue de $A$ et le côté opposé $BC$.

**Étape 3 — Conclure.**
La formule proposée dans l'énoncé est exactement celle du théorème de la médiane. Elle est donc vraie pour tout triangle $ABC$ muni du milieu $I$ de $[BC]$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $I$ milieu de $[BC]$, on a $AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$.`,
    r`**Étape 1 — Écrire le théorème de la médiane.**
Le point $I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Calculer $AI$.**
Avec $AB=6$, $AC=8$ et $BC=10$ :
$$36+64=2AI^2+\dfrac{100}{2},\qquad\text{soit}\qquad 100=2AI^2+50.$$
Ainsi $2AI^2=50$, donc $AI^2=25$ et, comme $AI>0$, $AI=5$.

**Étape 3 — Interpréter et éliminer les distracteurs.**
On remarque aussi que $6^2+8^2=10^2$ : le triangle est rectangle en $A$, et la médiane issue du sommet de l'angle droit vaut la moitié de l'hypoténuse, soit $5$. A $10$ est la longueur $BC$, B $6$ est $AB$, D $4$ ne convient pas. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Écrire la relation de la médiane.**
Dans le triangle $ABC$, $I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Calculer $AI^2$.**
Ici $AB=AC=5$ et $BC=6$, donc
$$5^2+5^2=2AI^2+\dfrac{6^2}{2}.$$
On obtient $25+25=2AI^2+18$, soit $50=2AI^2+18$.

**Étape 3 — En déduire $AI$.**
Ainsi $2AI^2=50-18=32$, donc $AI^2=16$. Comme $AI$ est une longueur positive, $AI=\sqrt{16}=4$. Le triangle étant isocèle en $A$, $I$ est aussi le pied de la hauteur issue de $A$, ce qui confirme que $AI$ est bien la hauteur d'un triangle de base $6$ et de côtés égaux à $5$.

> **Conclusion.** On a $AI=\boxed{4}$.`,
    r`**Étape 1 — Écrire le théorème de la médiane.**
Le point $I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Calculer $AI^2$.**
Avec $AB=4$, $AC=6$ et $BC=8$ :
$$16+36=2AI^2+\dfrac{64}{2},\qquad\text{soit}\qquad 52=2AI^2+32.$$
On trouve $2AI^2=20$, donc $AI^2=10$.

**Étape 3 — Calculer $AI$ et éliminer les distracteurs.**
Comme $AI>0$, $AI=\sqrt{10}$. A $4$ ne correspond pas au calcul. B $10$ est $AI^2$ et non $AI$. C $2\sqrt{5}$ vaut $\sqrt{20}$, qui est le carré de la médiane non divisé par $2$. Seule la proposition D donne la valeur exacte $\sqrt{10}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{10}$ ».`,
    r`**Étape 1 — Utiliser le théorème de la médiane.**
Dans le triangle $ABC$, le point $I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Remplacer les longueurs.**
On donne $AB=5$, $AC=9$ et $BC=10$, d'où
$$5^2+9^2=2AI^2+\dfrac{10^2}{2}.$$
Cela donne $25+81=2AI^2+50$, soit $106=2AI^2+50$.

**Étape 3 — Isoler $AI^2$.**
On obtient $2AI^2=106-50=56$, puis $AI^2=\dfrac{56}{2}=28$. Le résultat est positif et cohérent avec le fait que le triangle existe, puisque $5+9>10$.

> **Conclusion.** On a $AI^2=\boxed{28}$.`,
    r`**Étape 1 — Écrire le théorème de la médiane.**
Le point $I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Exploiter l'hypothèse $AB=AC$.**
Si $AB=AC$, alors $AB^2+AC^2=2AB^2$. La relation devient
$$2AB^2=2AI^2+\dfrac{BC^2}{2}.$$
En divisant par $2$ :
$$AB^2=AI^2+\dfrac{BC^2}{4}.$$

**Étape 3 — Isoler $AI^2$.**
On en déduit $AI^2=AB^2-\dfrac{BC^2}{4}$. La formule proposée est donc vraie. On peut aussi l'obtenir directement en écrivant $AI^2=AB^2-\left(\dfrac{BC}{2}\right)^2=AB^2-\dfrac{BC^2}{4}$ dans le triangle rectangle $ABI$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $AB=AC$ et $I$ est le milieu de $[BC]$, alors $AI^2=AB^2-\dfrac{BC^2}{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est exactement l'énoncé du théorème de la médiane : $AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$. A est vraie. B s'obtient en isolant $AI^2$ : $2AI^2=AB^2+AC^2-\dfrac{BC^2}{2}$, donc $AI^2=\dfrac{AB^2+AC^2}{2}-\dfrac{BC^2}{4}$. B est vraie.

**Étape 2 — Vérifier C et D dans le cas isocèle.**
Si $AB=AC$, la relation donne $2AB^2=2AI^2+\dfrac{BC^2}{2}$, donc $AI^2=AB^2-\dfrac{BC^2}{4}$ et non $AB^2+\dfrac{BC^2}{4}$ : C est fausse. De plus, dans un triangle isocèle en $A$, la médiane issue de $A$ est aussi la hauteur issue de $A$, donc $(AI)\perp(BC)$ : D est vraie.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$ », la proposition B : « $AI^2=\dfrac{AB^2+AC^2}{2}-\dfrac{BC^2}{4}$ » et la proposition D : « Si $AB=AC$, alors la droite $(AI)$ est perpendiculaire à $(BC)$. ».`,
    r`**Étape 1 — Écrire la relation de la médiane.**
Le point $I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Calculer $AI^2$.**
Avec $AB=5$, $AC=12$ et $BC=13$ :
$$25+144=2AI^2+\dfrac{169}{2},\qquad\text{soit}\qquad 169=2AI^2+\dfrac{169}{2}.$$
Ainsi $2AI^2=\dfrac{169}{2}$, donc $AI^2=\dfrac{169}{4}$.

**Étape 3 — En déduire $AI$.**
Comme $AI>0$, $AI=\sqrt{\dfrac{169}{4}}=\dfrac{13}{2}=6{,}5$. On peut vérifier que $5^2+12^2=13^2$ : le triangle est rectangle en $A$, et la médiane issue de l'angle droit vaut la moitié de l'hypoténuse $BC$, soit $6{,}5$. Le résultat est cohérent.

> **Conclusion.** On a $AI=\boxed{6.5}$.`,
    r`**Étape 1 — Isoler $BC^2$ dans le théorème de la médiane.**
Pour $I$ milieu de $[BC]$ :
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$
Donc
$$\dfrac{BC^2}{2}=AB^2+AC^2-2AI^2,\qquad\text{puis}\qquad BC^2=2(AB^2+AC^2-2AI^2).$$

**Étape 2 — Remplacer les données.**
On a $AB=5$, $AC=7$ et $AI=4$, donc
$$BC^2=2(5^2+7^2-2 \times 4^2)=2(25+49-32)=2 \times 42=84.$$

**Étape 3 — Éliminer les distracteurs.**
A $42$ est $\dfrac{BC^2}{2}$ et non $BC^2$. C $21$ est le quart de $BC^2$. D $64$ correspond à $8^2$ et ne provient pas de la formule. Seule la proposition B donne $84$. On vérifie que le triangle est possible car $BC=\sqrt{84}\approx 9{,}17<5+7=12$.

> **Conclusion.** La bonne réponse est la proposition B : « $84$ ».`,
    r`**Étape 1 — Exprimer $BC^2$.**
Le théorème de la médiane donne $AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$. En multipliant par $2$ puis en isolant $BC^2$ :
$$BC^2=2(AB^2+AC^2-2AI^2).$$

**Étape 2 — Calculer.**
Ici $AB=6$, $AC=8$ et $AI=\sqrt{13}$, donc $AI^2=13$. Ainsi
$$BC^2=2(6^2+8^2-2 \times 13)=2(36+64-26)=2 \times 74=148.$$

**Étape 3 — Vérifier la cohérence.**
On a $BC^2=148$, donc $BC=\sqrt{148}=2\sqrt{37}\approx 12{,}17$. Le triangle est bien possible puisque $6+8=14>12{,}17$. Le calcul est cohérent et la valeur demandée est $148$.

> **Conclusion.** On a $BC^2=\boxed{148}$.`,
    r`**Étape 1 — Utiliser le théorème de la médiane.**
Le point $I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Exploiter l'hypothèse $AI=\dfrac{BC}{2}$.**
On remplace $AI$ par $\dfrac{BC}{2}$ :
$$2AI^2=2\left(\dfrac{BC}{2}\right)^2=2 \times \dfrac{BC^2}{4}=\dfrac{BC^2}{2}.$$
La relation devient
$$AB^2+AC^2=\dfrac{BC^2}{2}+\dfrac{BC^2}{2}=BC^2.$$

**Étape 3 — Conclure avec la réciproque de Pythagore.**
L'égalité $AB^2+AC^2=BC^2$ signifie, d'après la réciproque du théorème de Pythagore, que le triangle $ABC$ est rectangle en $A$ (le côté $BC$ est le plus long et est opposé à $A$). La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $AI=\dfrac{BC}{2}$, alors $AB^2+AC^2=BC^2$ et le triangle est rectangle en $A$.`,
    r`**Étape 1 — Vérifier A.**
Comme $I$ est le milieu de $[BC]$, on a $BC=2BI$, donc $\dfrac{BC^2}{2}=\dfrac{4BI^2}{2}=2BI^2$. Le théorème de la médiane s'écrit alors $AB^2+AC^2=2AI^2+2BI^2$. A est vraie.

**Étape 2 — Vérifier B et C.**
B est la forme obtenue en isolant $AI^2$ : $AI^2=\dfrac{AB^2+AC^2}{2}-\dfrac{BC^2}{4}$. B est vraie. Si le triangle est rectangle en $A$, l'hypoténuse est $BC$ et le milieu $I$ de l'hypoténuse est le centre du cercle circonscrit, donc $IA=IB=IC=\dfrac{BC}{2}$ : C est vraie.

**Étape 3 — Réfuter D.**
La médiane issue de $A$ ne vaut pas toujours la moitié de $BC$. Par exemple, pour le triangle de côtés $AB=4$, $AC=6$ et $BC=8$, on a $AI=\sqrt{10}\approx 3{,}16$ alors que $\dfrac{BC}{2}=4$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $AB^2+AC^2=2AI^2+2BI^2$ », la proposition B : « $AI^2=\dfrac{AB^2+AC^2}{2}-\dfrac{BC^2}{4}$ » et la proposition C : « Dans un triangle rectangle en $A$, la médiane $AI$ vaut $\dfrac{BC}{2}$. ».`,
    r`**Étape 1 — Isoler $BC^2$.**
Le théorème de la médiane donne, pour $I$ milieu de $[BC]$ :
$$BC^2=2(AB^2+AC^2-2AI^2).$$

**Étape 2 — Remplacer.**
Avec $AB=4$, $AC=10$ et $AI=6$ :
$$BC^2=2(4^2+10^2-2 \times 6^2)=2(16+100-72)=2 \times 44=88.$$

**Étape 3 — Vérifier.**
On a $BC=\sqrt{88}=2\sqrt{22}\approx 9{,}38$. Le triangle est possible car $4+9{,}38>10$ et $10-4<9{,}38$. Le calcul donne donc bien $BC^2=88$.

> **Conclusion.** On a $BC^2=\boxed{88}$.`,
    r`**Étape 1 — Écrire le théorème de la médiane.**
Le point $I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Calculer $AI^2$.**
Avec $AB=5$, $AC=7$ et $BC=8$ :
$$25+49=2AI^2+\dfrac{64}{2},\qquad\text{soit}\qquad 74=2AI^2+32.$$
Ainsi $2AI^2=42$ et $AI^2=21$.

**Étape 3 — Éliminer les distracteurs.**
A $16$ correspond à $\dfrac{BC^2}{4}$. B $37$ est $\dfrac{AB^2+AC^2}{2}$ et non $AI^2$. C $11$ ne correspond pas au calcul. Seule la proposition D donne $AI^2=21$.

> **Conclusion.** La bonne réponse est la proposition D : « $21$ ».`,
    r`**Étape 1 — Utiliser le théorème de la médiane.**
Pour $I$ milieu de $[BC]$ :
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$

**Étape 2 — Calculer $AI^2$.**
On donne $AB=6$, $AC=7$ et $BC=11$, donc
$$6^2+7^2=2AI^2+\dfrac{11^2}{2}.$$
Cela donne $36+49=2AI^2+\dfrac{121}{2}$, soit $85=2AI^2+60{,}5$.

**Étape 3 — En déduire $AI$.**
On obtient $2AI^2=85-60{,}5=24{,}5$, donc $AI^2=12{,}25$. Comme $AI>0$,
$$AI=\sqrt{12{,}25}=3{,}5.$$
Le résultat est cohérent avec l'inégalité triangulaire $6+7>11$.

> **Conclusion.** On a $AI=\boxed{3.5}$.`,
    r`**Étape 1 — Rappeler le théorème de la médiane.**
Pour tout triangle $ABC$ et tout point $I$ milieu de $[BC]$ :
$$AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}.$$
Cette égalité est donc une propriété universelle de la configuration, quelle que soit la nature du triangle.

**Étape 2 — Chercher un contre-exemple.**
Prenons $AB=4$, $AC=6$ et $BC=8$. On a déjà calculé $AI^2=10$, et l'égalité $4^2+6^2=2 \times 10+\dfrac{8^2}{2}$ est bien vérifiée : $52=20+32$. Pourtant $AB=4$ et $AC=6$, donc $AB\ne AC$.

**Étape 3 — Conclure.**
L'égalité du théorème de la médiane ne renseigne pas sur l'égalité des côtés $AB$ et $AC$ : elle est vraie pour tous les triangles. Elle n'impose donc pas $AB=AC$. La réponse est non.

> **Conclusion.** La réponse est « non » : l'égalité $AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$ est vraie pour tout triangle $ABC$ et n'impose pas $AB=AC$.`,
    r`**Étape 1 — Vérifier A.**
A est l'énoncé du théorème de la médiane pour $I$ milieu de $[BC]$ : $AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : en multipliant par $2$ l'égalité $2AI^2=AB^2+AC^2-\dfrac{BC^2}{2}$, on obtient $4AI^2=2(AB^2+AC^2)-BC^2$. B est vraie. C : si $ABC$ est rectangle en $A$, son hypoténuse est $BC$ et son milieu $I$ est le centre du cercle circonscrit, donc $IA=IB=IC$. C est vraie.

**Étape 3 — Réfuter D.**
D : si $AB^2+AC^2<BC^2$, le triangle ne peut pas être rectangle en $A$, car la réciproque de Pythagore imposerait l'égalité $AB^2+AC^2=BC^2$. Cette situation correspond en fait à un angle $\widehat A$ obtus. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $AB^2+AC^2=2AI^2+\dfrac{BC^2}{2}$ pour tout triangle $ABC$. », la proposition B : « $4AI^2=2(AB^2+AC^2)-BC^2$ » et la proposition C : « Dans un triangle rectangle en $A$, le point $I$ est équidistant de $A$, $B$ et $C$. ».`,
    r`**Étape 1 — Exprimer $BC^2$.**
Avec $I$ milieu de $[BC]$, le théorème de la médiane donne
$$BC^2=2(AB^2+AC^2-2AI^2).$$

**Étape 2 — Remplacer les données.**
On a $AB=6$, $AC=10$ et $AI=7$, donc
$$BC^2=2(6^2+10^2-2 \times 7^2)=2(36+100-98)=2 \times 38=76.$$

**Étape 3 — Contrôler le résultat.**
On a $BC=\sqrt{76}=2\sqrt{19}\approx 8{,}72$. Le triangle est possible car $6+8{,}72>10$. De plus, $AB^2+AC^2=136$ et $2AI^2+\dfrac{BC^2}{2}=98+38=136$, l'égalité de la médiane est bien vérifiée.

> **Conclusion.** On a $BC^2=\boxed{76}$.`,
  ],
  "1re-produit-scalaire-p5-s2": [
    r`**Étape 1 — Écrire la formule de l'aire.**
Dans le triangle $ABC$, les côtés $AB$ et $AC$ encadrent l'angle $\widehat A$, donc
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$

**Étape 2 — Remplacer les données.**
On a $AB=6$, $AC=4$ et $\widehat A=\dfrac{\pi}{6}$, donc $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$. Ainsi
$$S=\dfrac{1}{2} \times 6 \times 4 \times \dfrac{1}{2}=12 \times \dfrac{1}{2}=6.$$

**Étape 3 — Éliminer les distracteurs.**
A $12$ correspond à $AB \times AC \times \sin\widehat A$ : le facteur $\dfrac{1}{2}$ a été oublié. C $24$ est le produit $AB \times AC$. D $3$ est la moitié de la bonne réponse. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Identifier les deux côtés et l'angle.**
Dans le triangle $ABC$, l'angle $\widehat{BAC}$ est formé par les côtés $[AB]$ et $[AC]$. L'aire vaut donc
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat{BAC}.$$

**Étape 2 — Calculer.**
Avec $AB=8$, $AC=5$ et $\widehat{BAC}=\dfrac{\pi}{6}$, on a $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$, d'où
$$S=\dfrac{1}{2} \times 8 \times 5 \times \dfrac{1}{2}=20 \times \dfrac{1}{2}=10.$$

**Étape 3 — Vérifier.**
L'aire est positive et le résultat est cohérent : le rectangle de côtés $8$ et $5$ aurait pour aire $40$, et le triangle construit sur ces deux côtés avec un angle de $\dfrac{\pi}{6}$ en occupe le quart, soit $10$. La valeur demandée est $10$.

> **Conclusion.** On a $S=\boxed{10}$.`,
    r`**Étape 1 — Rappeler la formule.**
Dans un triangle $ABC$, l'aire s'obtient avec deux côtés adjacents à un angle et le sinus de cet angle :
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$

**Étape 2 — Justifier par la hauteur.**
Si $H$ est le pied de la hauteur issue de $C$ sur la droite $(AB)$, alors dans le triangle rectangle $ACH$, on a $CH=AC\sin\widehat A$. L'aire du triangle $ABC$ est donc
$$S=\dfrac{1}{2} \times AB \times CH=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$

**Étape 3 — Conclure.**
La formule proposée dans l'énoncé est exactement celle que l'on vient de démontrer. Elle est vraie pour tout triangle $ABC$ non aplati. La réponse est oui.

> **Conclusion.** La réponse est « oui » : l'aire du triangle $ABC$ vaut $S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A$.`,
    r`**Étape 1 — Appliquer la formule de l'aire.**
Les côtés $[AB]$ et $[AC]$ encadrent l'angle $\widehat{BAC}=\dfrac{\pi}{2}$, donc
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat{BAC}.$$

**Étape 2 — Calculer.**
On a $AB=5$, $AC=8$ et $\sin\dfrac{\pi}{2}=1$, donc
$$S=\dfrac{1}{2} \times 5 \times 8 \times 1=20.$$
On retrouve l'aire du triangle rectangle : la moitié du produit des deux côtés de l'angle droit.

**Étape 3 — Éliminer les distracteurs.**
B $40$ est le double de l'aire, obtenu en oubliant le facteur $\dfrac{1}{2}$. C $10$ est la moitié de la bonne réponse. D $80$ est le produit $AB \times AC \times 2$. Seule la proposition A donne $20$.

> **Conclusion.** La bonne réponse est la proposition A : « $20$ ».`,
    r`**Étape 1 — Écrire la formule de l'aire.**
L'angle $\widehat{BAC}$ est compris entre les côtés $[AB]$ et $[AC]$, donc
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat{BAC}.$$

**Étape 2 — Utiliser le sinus d'un angle obtus.**
Ici $\widehat{BAC}=\dfrac{5\pi}{6}$. On sait que $\sin\dfrac{5\pi}{6}=\sin\dfrac{\pi}{6}=\dfrac{1}{2}$, valeur positive. Ainsi
$$S=\dfrac{1}{2} \times 7 \times 4 \times \dfrac{1}{2}=14 \times \dfrac{1}{2}=7.$$

**Étape 3 — Contrôler le signe.**
Un angle obtus a un sinus strictement positif : l'aire obtenue est bien positive. Le résultat ne dépend pas du caractère aigu ou obtus de l'angle, mais de la valeur de son sinus. L'aire vaut $7$.

> **Conclusion.** On a $S=\boxed{7}$.`,
    r`**Étape 1 — Écrire la formule de l'aire.**
Dans le triangle $ABC$, les côtés $[AB]$ et $[AC]$ encadrent l'angle $\widehat A$, donc
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$

**Étape 2 — Calculer avec la valeur exacte du sinus.**
On a $AB=4$, $AC=6$ et $\widehat A=\dfrac{\pi}{3}$. Comme $\sin\dfrac{\pi}{3}=\dfrac{\sqrt{3}}{2}$,
$$S=\dfrac{1}{2} \times 4 \times 6 \times \dfrac{\sqrt{3}}{2}=12 \times \dfrac{\sqrt{3}}{2}=6\sqrt{3}.$$

**Étape 3 — Éliminer les distracteurs.**
A $12\sqrt{3}$ correspond à $AB \times AC \times \sin\widehat A$ : le facteur $\dfrac{1}{2}$ a été oublié. B $3\sqrt{3}$ est la moitié du bon résultat. C $24$ est $AB \times AC$, sans le sinus. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $6\sqrt{3}$ ».`,
    r`**Étape 1 — Identifier les données utiles.**
Les côtés $[AB]$ et $[AC]$ encadrent l'angle $\widehat{BAC}$, donc l'aire est
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat{BAC}.$$

**Étape 2 — Remplacer et calculer.**
Ici $AB=10$, $AC=6$ et $\widehat{BAC}=\dfrac{\pi}{6}$, avec $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$. Ainsi
$$S=\dfrac{1}{2} \times 10 \times 6 \times \dfrac{1}{2}=30 \times \dfrac{1}{2}=15.$$

**Étape 3 — Vérifier.**
Le produit des deux côtés vaut $60$ ; la moitié vaut $30$ ; le sinus vaut $\dfrac{1}{2}$, donc l'aire vaut $15$. Le triangle est bien non aplati car l'angle est strictement compris entre $0$ et $\pi$. L'aire demandée est $15$.

> **Conclusion.** On a $S=\boxed{15}$.`,
    r`**Étape 1 — Repérer les éléments de la formule.**
Dans $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$, les longueurs qui apparaissent sont $AB$ et $AC$. Ces deux côtés ont pour extrémité commune le point $A$.

**Étape 2 — Identifier l'angle.**
L'angle formé par les côtés $[AB]$ et $[AC]$ est précisément l'angle de sommet $A$, c'est-à-dire $\widehat{BAC}$, noté aussi $\widehat A$. C'est donc bien le sinus de cet angle qui intervient dans la formule.

**Étape 3 — Conclure.**
L'angle $\widehat A$ est bien l'angle compris entre les côtés $[AB]$ et $[AC]$. La réponse à la question est oui.

> **Conclusion.** La réponse est « oui » : dans $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$, l'angle $\widehat A$ est formé par les côtés $[AB]$ et $[AC]$.`,
    r`**Étape 1 — Vérifier A.**
A est la formule de l'aire avec les côtés $[AB]$ et $[AC]$, qui encadrent l'angle $\widehat A$ : $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$. A est vraie.

**Étape 2 — Vérifier B et C.**
B utilise les côtés $[BA]$ et $[BC]$, qui encadrent l'angle $\widehat B$ : $S=\dfrac{1}{2} AB \times BC \times \sin\widehat B$. B est vraie. De même, C utilise les côtés $[CA]$ et $[CB]$, qui encadrent l'angle $\widehat C$ : $S=\dfrac{1}{2} AC \times BC \times \sin\widehat C$. C est vraie.

**Étape 3 — Réfuter D.**
D remplace le sinus par le cosinus. Or la hauteur issue de $C$ vaut $AC\sin\widehat A$ et non $AC\cos\widehat A$ : la formule avec le cosinus est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$ », la proposition B : « $S=\dfrac{1}{2} AB \times BC \times \sin\widehat B$ » et la proposition C : « $S=\dfrac{1}{2} AC \times BC \times \sin\widehat C$ ».`,
    r`**Étape 1 — Isoler le sinus.**
La formule de l'aire donne
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$
En multipliant par $2$ et en divisant par $AB \times AC$, on obtient
$$\sin\widehat A=\dfrac{2S}{AB \times AC}.$$

**Étape 2 — Remplacer les données.**
On a $S=15$, $AB=6$ et $AC=10$, donc
$$\sin\widehat A=\dfrac{2 \times 15}{6 \times 10}=\dfrac{30}{60}=\dfrac{1}{2}=0{,}5.$$

**Étape 3 — Vérifier la cohérence.**
La valeur obtenue est comprise entre $0$ et $1$, comme tout sinus. Elle est positive, ce qui est normal pour un angle de triangle. On reconnaît le sinus de $\dfrac{\pi}{6}$ ou de $\dfrac{5\pi}{6}$, sans pouvoir trancher entre aigu et obtus ici. La valeur du sinus est bien $0{,}5$.

> **Conclusion.** On a $\sin\widehat A=\boxed{0.5}$.`,
    r`**Étape 1 — Écrire la relation entre aire, côtés et sinus.**
Pour le triangle $ABC$,
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$

**Étape 2 — Isoler le sinus.**
On en déduit
$$\sin\widehat A=\dfrac{2S}{AB \times AC}.$$
Avec $AB=8$, $AC=5$ et $S=10$ :
$$\sin\widehat A=\dfrac{2 \times 10}{8 \times 5}=\dfrac{20}{40}=\dfrac{1}{2}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{\sqrt{2}}{2}$ est le sinus de $\dfrac{\pi}{4}$. B $\dfrac{\sqrt{3}}{2}$ est le sinus de $\dfrac{\pi}{3}$. D $1$ est le sinus de $\dfrac{\pi}{2}$. Seule la proposition C donne $\dfrac{1}{2}$, qui correspond à un angle de $\dfrac{\pi}{6}$ ou de $\dfrac{5\pi}{6}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Utiliser la formule de l'aire.**
Les côtés $[AB]$ et $[AC]$ encadrent l'angle $\widehat A$, donc
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$

**Étape 2 — Calculer.**
On donne $AB=9$, $AC=4$ et $\sin\widehat A=\dfrac{2}{3}$. En remplaçant :
$$S=\dfrac{1}{2} \times 9 \times 4 \times \dfrac{2}{3}=18 \times \dfrac{2}{3}=12.$$

**Étape 3 — Vérifier.**
Le produit $9 \times 4$ vaut $36$ ; sa moitié vaut $18$ ; en multipliant par $\dfrac{2}{3}$, on obtient $12$. Comme le sinus est strictement positif et inférieur à $1$, l'angle existe bien et l'aire est positive. La valeur demandée est $12$.

> **Conclusion.** On a $S=\boxed{12}$.`,
    r`**Étape 1 — Relier l'aire aux normes des vecteurs.**
La longueur $AB$ est la norme du vecteur $\overrightarrow{AB}$ et la longueur $AC$ est la norme du vecteur $\overrightarrow{AC}$. L'angle $\widehat A$ est l'angle entre ces deux vecteurs.

**Étape 2 — Récrire la formule.**
En remplaçant $AB$ par $\|\overrightarrow{AB}\|$ et $AC$ par $\|\overrightarrow{AC}\|$ dans $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$, on obtient
$$S=\dfrac{1}{2}\|\overrightarrow{AB}\|\,\|\overrightarrow{AC}\|\sin\widehat A.$$

**Étape 3 — Conclure.**
Cette expression est exactement celle proposée dans l'énoncé. Elle est vraie pour tout triangle $ABC$ non aplati. La réponse est oui.

> **Conclusion.** La réponse est « oui » : l'aire du triangle $ABC$ vaut $S=\dfrac{1}{2}\|\overrightarrow{AB}\|\,\|\overrightarrow{AC}\|\sin\widehat A$.`,
    r`**Étape 1 — Vérifier A.**
Si $\widehat A$ est obtus, alors $\widehat A \in \left]\dfrac{\pi}{2};\pi\right[$. Le sinus d'un angle de cet intervalle est strictement positif, et la formule $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$ donne donc un nombre positif. A est vraie.

**Étape 2 — Vérifier B et C.**
B est la formule de l'aire du triangle avec les côtés $[AB]$ et $[AC]$ et l'angle $\widehat A$ qu'ils encadrent. B est vraie. Pour C, avec $AB=6$, $AC=4$ et $\widehat A=\dfrac{\pi}{2}$, on a $\sin\dfrac{\pi}{2}=1$, donc $S=\dfrac{1}{2} \times 6 \times 4 \times 1=12$. C est vraie.

**Étape 3 — Réfuter D.**
La hauteur issue de $C$ par rapport à la base $(AB)$ vaut $AC\sin\widehat A$ et non $AC\cos\widehat A$. La formule avec le cosinus ne donne pas l'aire : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\widehat A$ est obtus, alors $\sin\widehat A>0$ et la formule $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$ donne une aire positive. », la proposition B : « $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$ » et la proposition C : « Si $AB=6$, $AC=4$ et $\widehat A=\dfrac{\pi}{2}$, alors $S=12$. ».`,
    r`**Étape 1 — Écrire la formule de l'aire.**
Dans le triangle $ABC$, les côtés $[AB]$ et $[AC]$ encadrent l'angle $\widehat A$, donc
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$

**Étape 2 — Remplacer les valeurs.**
On donne $AB=10$, $AC=7$ et $\sin\widehat A=\dfrac{3}{5}$, d'où
$$S=\dfrac{1}{2} \times 10 \times 7 \times \dfrac{3}{5}=35 \times \dfrac{3}{5}=21.$$

**Étape 3 — Contrôler.**
Le produit des côtés vaut $70$, sa moitié vaut $35$, et le sinus vaut $0{,}6$, donc l'aire vaut $35 \times 0{,}6=21$. Le résultat est positif et cohérent avec un angle dont le sinus est $\dfrac{3}{5}$. L'aire cherchée est $21$.

> **Conclusion.** On a $S=\boxed{21}$.`,
    r`**Étape 1 — Isoler le sinus.**
L'aire du triangle $ABC$ vérifie
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A,$$
donc
$$\sin\widehat A=\dfrac{2S}{AB \times AC}.$$

**Étape 2 — Calculer.**
Ici $S=6\sqrt{3}$, $AB=6$ et $AC=4$, d'où
$$\sin\widehat A=\dfrac{2 \times 6\sqrt{3}}{6 \times 4}=\dfrac{12\sqrt{3}}{24}=\dfrac{\sqrt{3}}{2}.$$

**Étape 3 — Éliminer les distracteurs.**
B $\dfrac{1}{2}$ est le sinus de $\dfrac{\pi}{6}$. C $\dfrac{\sqrt{2}}{2}$ est le sinus de $\dfrac{\pi}{4}$. D $1$ est le sinus de $\dfrac{\pi}{2}$. Seule la proposition A donne $\dfrac{\sqrt{3}}{2}$, valeur possible pour $\widehat A=\dfrac{\pi}{3}$ ou $\widehat A=\dfrac{2\pi}{3}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{\sqrt{3}}{2}$ ».`,
    r`**Étape 1 — Écrire la relation utile.**
Pour le triangle $ABC$,
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$

**Étape 2 — Résoudre.**
En isolant le sinus :
$$\sin\widehat A=\dfrac{2S}{AB \times AC}=\dfrac{2 \times 18}{9 \times 8}=\dfrac{36}{72}=\dfrac{1}{2}=0{,}5.$$

**Étape 3 — Vérifier.**
Le sinus obtenu appartient bien à l'intervalle $[0;1]$. Il correspond à un angle aigu de $\dfrac{\pi}{6}$ ou à un angle obtus de $\dfrac{5\pi}{6}$ : les deux sont possibles dans un triangle. L'aire ne permet pas de les distinguer, mais la valeur du sinus est bien $0{,}5$.

> **Conclusion.** On a $\sin\widehat A=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer le sinus à partir de l'aire.**
On sait que
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A,$$
donc
$$\sin\widehat A=\dfrac{2S}{AB \times AC}.$$

**Étape 2 — Remplacer les données.**
Avec $S=12$, $AB=6$ et $AC=5$ :
$$\sin\widehat A=\dfrac{2 \times 12}{6 \times 5}=\dfrac{24}{30}=\dfrac{4}{5}.$$

**Étape 3 — Conclure.**
En simplifiant $\dfrac{24}{30}$ par $6$, on obtient exactement $\dfrac{4}{5}=0{,}8$. Le sinus est compris entre $0$ et $1$, donc la valeur est cohérente. L'égalité proposée est vraie. La réponse est oui.

> **Conclusion.** La réponse est « oui » : avec $S=12$, $AB=6$ et $AC=5$, on a $\sin\widehat A=\dfrac{2 \times 12}{6 \times 5}=\dfrac{4}{5}$.`,
    r`**Étape 1 — Vérifier A.**
En notant $b=CA$ et $c=AB$, les côtés $[AB]$ et $[AC]$ encadrent l'angle $\widehat A$. La formule de l'aire donne $S=\dfrac{1}{2} \times AC \times AB \times \sin\widehat A=\dfrac{1}{2}bc\sin\widehat A$. A est vraie.

**Étape 2 — Vérifier B et D.**
B : avec $AB=AC=6$ et $\widehat A=\dfrac{\pi}{6}$, on a $S=\dfrac{1}{2} \times 6 \times 6 \times \dfrac{1}{2}=18 \times \dfrac{1}{2}=9$. B est vraie. D : pour un angle obtus, le sinus reste strictement positif et la formule de l'aire reste valable, car la hauteur issue de $C$ vaut toujours $AC\sin\widehat A$. D est vraie.

**Étape 3 — Réfuter C.**
C : si $AB=4$, $AC=5$ et $S=10$, alors $\sin\widehat A=\dfrac{2 \times 10}{4 \times 5}=1$. Dans $[0;\pi]$, cela impose $\widehat A=\dfrac{\pi}{2}$ et non $\dfrac{\pi}{3}$. C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « En posant $b=CA$ et $c=AB$, on a $S=\dfrac{1}{2}bc\sin\widehat A$. », la proposition B : « Si $AB=AC=6$ et $\widehat A=\dfrac{\pi}{6}$, alors $S=9$. » et la proposition D : « La formule $S=\dfrac{1}{2} AB \times AC \times \sin\widehat A$ reste valable lorsque $\widehat A$ est obtus. ».`,
    r`**Étape 1 — Écrire la formule de l'aire.**
Dans le triangle $ABC$, l'angle $\widehat A$ est formé par les côtés $[AB]$ et $[AC]$, donc
$$S=\dfrac{1}{2} \times AB \times AC \times \sin\widehat A.$$

**Étape 2 — Remplacer et résoudre.**
On a $S=14$, $AB=7$ et $\sin\widehat A=\dfrac{4}{5}$, d'où
$$14=\dfrac{1}{2} \times 7 \times AC \times \dfrac{4}{5}.$$
Le membre de droite se simplifie :
$$\dfrac{1}{2} \times 7 \times \dfrac{4}{5} \times AC=\dfrac{14}{5} \times AC.$$
Ainsi $\dfrac{14}{5} \times AC=14$, donc $AC=14 \times \dfrac{5}{14}=5$.

**Étape 3 — Vérifier.**
Avec $AB=7$, $AC=5$ et $\sin\widehat A=\dfrac{4}{5}$, l'aire vaut $\dfrac{1}{2} \times 7 \times 5 \times \dfrac{4}{5}=\dfrac{35}{2} \times \dfrac{4}{5}=14$, ce qui correspond bien à l'énoncé. La longueur cherchée est $5$.

> **Conclusion.** On a $AC=\boxed{5}$.`,
  ],
  "1re-produit-scalaire-p6-s0": [
    r`**Étape 1 — Décomposer les vecteurs avec le milieu.**
Par la relation de Chasles, $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}$. Comme $I$ est le milieu de $[AB]$, on a $\overrightarrow{IB}=-\overrightarrow{IA}$.

**Étape 2 — Développer le produit scalaire.**
$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2+\overrightarrow{MI}\cdot(\overrightarrow{IA}+\overrightarrow{IB})+\overrightarrow{IA}\cdot\overrightarrow{IB}$. Or $\overrightarrow{IA}+\overrightarrow{IB}=\vec0$ et $\overrightarrow{IA}\cdot\overrightarrow{IB}=-IA^2=-\dfrac{AB^2}{4}$.

**Étape 3 — Conclure.**
On obtient $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $MI^2-\dfrac{AB^2}{4}$ ».`,
    r`**Étape 1 — Appliquer la formule de réduction au milieu.**
Pour $I$ milieu de $[AB]$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$ pour tout point $M$.

**Étape 2 — Remplacer les données.**
Ici $MI=3$ et $AB=4$, donc $MI^2=9$ et $\dfrac{AB^2}{4}=\dfrac{16}{4}=4$. Le produit vaut donc $9-4=5$.

**Étape 3 — Vérifier.**
Si $M$ est tel que $MI=3$, le produit scalaire ne dépend pas de la direction de $M$ autour de $I$ : il vaut toujours $MI^2-\dfrac{AB^2}{4}=5$.

> **Conclusion.** La valeur du produit scalaire est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la configuration.**
$A$ et $B$ sont deux points distincts, $I$ est le milieu de $[AB]$ et $M$ est un point quelconque du plan. On veut calculer $\overrightarrow{MA}\cdot\overrightarrow{MB}$.

**Étape 2 — Utiliser la relation de Chasles.**
$\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}$, avec $\overrightarrow{IB}=-\overrightarrow{IA}$. En développant, les termes croisés s'annulent et il reste $\overrightarrow{IA}\cdot\overrightarrow{IB}=-IA^2=-\dfrac{AB^2}{4}$.

**Étape 3 — Conclure.**
On obtient bien $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$ pour tout point $M$.

> **Conclusion.** La réponse est « oui » : on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$.`,
    r`**Étape 1 — Vérifier A et D.**
La formule de réduction au milieu donne $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$ : A est vraie. La même formule avec le signe $+$ est fausse en général, par exemple pour $M=I$ : D est fausse.

**Étape 2 — Vérifier B.**
Comme $I$ est le milieu de $[AB]$, $\overrightarrow{IB}=-\overrightarrow{IA}$. Donc $\overrightarrow{IA}\cdot\overrightarrow{IB}=\overrightarrow{IA}\cdot(-\overrightarrow{IA})=-IA^2$. B est vraie.

**Étape 3 — Vérifier C.**
Par la relation de Chasles, $\overrightarrow{MA}+\overrightarrow{MB}=(\overrightarrow{MI}+\overrightarrow{IA})+(\overrightarrow{MI}+\overrightarrow{IB})=2\overrightarrow{MI}+\vec0=2\overrightarrow{MI}$. C est vraie. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$ », la proposition B : « $\overrightarrow{IA}\cdot\overrightarrow{IB}=-IA^2$ » et la proposition C : « $\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$ ».`,
    r`**Étape 1 — Appliquer le théorème.**
Pour $I$ milieu de $[AB]$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$. Ici $AB=6$ et $x=MI$.

**Étape 2 — Remplacer.**
On obtient $\overrightarrow{MA}\cdot\overrightarrow{MB}=x^2-\dfrac{6^2}{4}=x^2-\dfrac{36}{4}=x^2-9$.

**Étape 3 — Vérifier.**
Pour $x=3$, la formule donne $9-9=0$ : c'est cohérent avec le fait que $M$ est alors sur le cercle de diamètre $[AB]$. Pour $x=5$, elle donne $25-9=16$.

> **Conclusion.** L'expression obtenue est $\boxed{x^2-9}$.`,
    r`**Étape 1 — Calculer chaque terme.**
On a $MI=6$, donc $MI^2=36$. D'autre part $AB=10$, donc $\dfrac{AB^2}{4}=\dfrac{100}{4}=25$.

**Étape 2 — Appliquer la formule.**
$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}=36-25=11$.

**Étape 3 — Éliminer les autres propositions.**
$61$ correspond à $MI^2+\dfrac{AB^2}{4}$, $-14$ à $MI^2-\dfrac{AB^2}{2}$ et $-64$ à $MI^2-AB^2$. Seule la proposition B donne $11$.

> **Conclusion.** La bonne réponse est la proposition B : « $11$ ».`,
    r`**Étape 1 — Isoler MI au carré.**
La formule $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$ s'écrit aussi $MI^2=\overrightarrow{MA}\cdot\overrightarrow{MB}+\dfrac{AB^2}{4}$.

**Étape 2 — Remplacer les données.**
Ici $\overrightarrow{MA}\cdot\overrightarrow{MB}=10$ et $AB=6$, donc $\dfrac{AB^2}{4}=\dfrac{36}{4}=9$. Ainsi $MI^2=10+9=19$.

**Étape 3 — Vérifier.**
$19$ est bien positif : un tel point $M$ existe, situé à distance $\sqrt{19}$ de $I$. En remplaçant, on retrouve $19-9=10$.

> **Conclusion.** La valeur de $MI^2$ est $\boxed{19}$.`,
    r`**Étape 1 — Utiliser la réduction au milieu.**
Pour $I$ milieu de $[AB]$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$.

**Étape 2 — Choisir un point M adapté.**
Prenons $M=I$. Alors $MI=0$ et le produit vaut $0-\dfrac{AB^2}{4}=-\dfrac{AB^2}{4}$. Comme $A$ et $B$ sont distincts, $AB>0$, donc ce produit est strictement négatif.

**Étape 3 — Conclure.**
Le produit scalaire peut donc prendre des valeurs strictement négatives : c'est possible lorsque $MI<\dfrac{AB}{2}$.

> **Conclusion.** La réponse est « oui » : par exemple pour $M=I$, on a $\overrightarrow{IA}\cdot\overrightarrow{IB}=-\dfrac{AB^2}{4}<0$.`,
    r`**Étape 1 — Vérifier A et D.**
La formule de réduction au milieu donne l'expression A : $MI^2-\dfrac{AB^2}{4}$. L'expression D avec $-\dfrac{AB^2}{2}$ est fausse en général, par exemple pour $M=I$ où elle vaudrait $-\dfrac{AB^2}{2}$ au lieu de $-\dfrac{AB^2}{4}$.

**Étape 2 — Vérifier B.**
On sait que $AB^2=(\overrightarrow{MB}-\overrightarrow{MA})^2=MA^2+MB^2-2\overrightarrow{MA}\cdot\overrightarrow{MB}$. Donc $\overrightarrow{MA}\cdot\overrightarrow{MB}=\dfrac{MA^2+MB^2-AB^2}{2}$ : B convient.

**Étape 3 — Vérifier C.**
Comme $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}$, le produit développé est exactement l'expression C. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $MI^2-\dfrac{AB^2}{4}$ », la proposition B : « $\dfrac{MA^2+MB^2-AB^2}{2}$ » et la proposition C : « $\left(\overrightarrow{MI}+\overrightarrow{IA}\right)\cdot\left(\overrightarrow{MI}+\overrightarrow{IB}\right)$ ».`,
    r`**Étape 1 — Appliquer le théorème.**
Pour $I$ milieu de $[AB]$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$. Ici $MI=7$ et $AB=x$.

**Étape 2 — Remplacer.**
On obtient $\overrightarrow{MA}\cdot\overrightarrow{MB}=7^2-\dfrac{x^2}{4}=49-\dfrac{x^2}{4}$.

**Étape 3 — Vérifier.**
Pour $x=6$, la formule donne $49-\dfrac{36}{4}=49-9=40$. Pour $x=14$, elle donne $49-\dfrac{196}{4}=49-49=0$, ce qui est cohérent avec $MI=7=\dfrac{AB}{2}$. L'expression est donc $49-\dfrac{x^2}{4}$.

> **Conclusion.** L'expression obtenue est $\boxed{49-x^2/4}$.`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$\overrightarrow{MA}=(1-3;2-6)=(-2;-4)$ et $\overrightarrow{MB}=(5-3;4-6)=(2;-2)$.

**Étape 2 — Calculer le produit scalaire.**
$\overrightarrow{MA}\cdot\overrightarrow{MB}=(-2)\times2+(-4)\times(-2)=-4+8=4$.

**Étape 3 — Vérifier avec la réduction au milieu.**
$I$ est le milieu de $[AB]$ : $I(3;3)$. Alors $MI^2=0^2+3^2=9$ et $AB^2=4^2+2^2=20$, donc $\overrightarrow{MA}\cdot\overrightarrow{MB}=9-\dfrac{20}{4}=9-5=4$. Seule la proposition C donne $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $I$ milieu de $[AB]$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$, donc $MI^2=\overrightarrow{MA}\cdot\overrightarrow{MB}+\dfrac{AB^2}{4}$.

**Étape 2 — Remplacer les données.**
Ici le produit scalaire est nul et $AB=12$, donc $\dfrac{AB^2}{4}=\dfrac{144}{4}=36$. Ainsi $MI^2=0+36=36$.

**Étape 3 — Conclure.**
Comme $MI$ est une longueur positive, $MI=\sqrt{36}=6$. L'ensemble des points vérifiant ce produit nul est le cercle de centre $I$ et de rayon $6$.

> **Conclusion.** La longueur $MI$ est $\boxed{6}$.`,
    r`**Étape 1 — Calculer AB au carré sur 4.**
On a $AB=4$, donc $AB^2=16$ et $\dfrac{AB^2}{4}=\dfrac{16}{4}=4$.

**Étape 2 — Appliquer la formule.**
Avec $MI=4$, on obtient $MI^2=16$. Donc $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}=16-4=12$.

**Étape 3 — Conclure.**
Le produit scalaire vaut bien $12$. Pour un autre point $M'$ tel que $M'I=4$, le produit ne dépend que de la distance $M'I$ et vaut encore $12$, ce qui confirme l'égalité proposée.

> **Conclusion.** La réponse est « oui » : avec $MI=AB=4$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=16-4=12$.`,
    r`**Étape 1 — Établir la formule.**
Le milieu de $[AB]$ est $I(3;0)$ et $AB=6$, donc $\dfrac{AB^2}{4}=9$. La réduction au milieu donne $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-9$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $MI=5$, alors $\overrightarrow{MA}\cdot\overrightarrow{MB}=5^2-9=25-9=16$. C est vraie.

**Étape 3 — Vérifier D et réfuter A.**
Pour $M(3;4)$, on a $MI=\sqrt{0^2+4^2}=4$, donc le produit vaut $4^2-9=16-9=7$. D est vraie. Pour $M=I$, le produit vaut $0-9=-9<0$ : il n'est donc pas toujours positif. A est fausse. Les bonnes réponses sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tout point $M$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-9$. », la proposition C : « Si $MI=5$, alors $\overrightarrow{MA}\cdot\overrightarrow{MB}=16$. » et la proposition D : « Si $M$ a pour coordonnées $(3;4)$, alors $\overrightarrow{MA}\cdot\overrightarrow{MB}=7$. ».`,
    r`**Étape 1 — Développer les carrés.**
Comme $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}$, on a $MA^2=MI^2+IA^2+2\overrightarrow{MI}\cdot\overrightarrow{IA}$ et $MB^2=MI^2+IB^2+2\overrightarrow{MI}\cdot\overrightarrow{IB}$.

**Étape 2 — Additionner.**
En sommant, $MA^2+MB^2=2MI^2+IA^2+IB^2+2\overrightarrow{MI}\cdot(\overrightarrow{IA}+\overrightarrow{IB})$. Or $\overrightarrow{IA}+\overrightarrow{IB}=\vec0$ et $IA=IB=\dfrac{AB}{2}=4$, donc $IA^2+IB^2=16+16=32$.

**Étape 3 — Conclure.**
Ainsi $MA^2+MB^2=2x^2+32$. Pour $x=0$, on obtient $32$, ce qui correspond à $IA^2+IB^2=16+16$.

> **Conclusion.** L'expression obtenue est $\boxed{2x^2+32}$.`,
    r`**Étape 1 — Réduire au milieu.**
Le milieu de $[AB]$ est $I$ et $AB=6$, donc $\dfrac{AB^2}{4}=9$. Ainsi $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-9$.

**Étape 2 — Résoudre l'inéquation.**
La condition $\overrightarrow{MA}\cdot\overrightarrow{MB}\geq0$ équivaut à $MI^2-9\geq0$, soit $MI^2\geq9$. Comme $MI\geq0$, cela donne $MI\geq3$.

**Étape 3 — Décrire l'ensemble.**
Les points tels que $MI\geq3$ sont ceux situés sur le cercle de centre $I$ et de rayon $3$ ou à l'extérieur de ce cercle. Les propositions A, B et C sont incorrectes. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « le cercle de centre $I$ et de rayon $3$, ainsi que l'extérieur de ce disque ».`,
    r`**Étape 1 — Calculer le milieu et AB au carré.**
Le milieu de $[AB]$ est $I\left(\dfrac{-2+4}{2};\dfrac{1+5}{2}\right)=(1;3)$. De plus $AB^2=(4-(-2))^2+(5-1)^2=6^2+4^2=36+16=52$.

**Étape 2 — Appliquer la formule.**
On a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$, donc $MI^2=\overrightarrow{MA}\cdot\overrightarrow{MB}+\dfrac{AB^2}{4}$.

**Étape 3 — Calculer.**
$\dfrac{AB^2}{4}=\dfrac{52}{4}=13$, d'où $MI^2=7+13=20$. Le point $M$ est donc sur le cercle de centre $I$ et de rayon $\sqrt{20}$.

> **Conclusion.** La valeur de $MI^2$ est $\boxed{20}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
Pour $I$ milieu de $[AB]$, la réduction au milieu donne $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$, avec un signe moins devant $\dfrac{AB^2}{4}$.

**Étape 2 — Donner un contre-exemple.**
Prenons $M=I$. D'après la formule correcte, $\overrightarrow{IA}\cdot\overrightarrow{IB}=-\dfrac{AB^2}{4}$. La formule proposée donnerait $0+\dfrac{AB^2}{4}=\dfrac{AB^2}{4}\neq-\dfrac{AB^2}{4}$ puisque $AB>0$.

**Étape 3 — Conclure.**
L'égalité proposée avec le signe $+$ est donc fausse en général.

> **Conclusion.** La réponse est « non » : on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$ et non $MI^2+\dfrac{AB^2}{4}$.`,
    r`**Étape 1 — Vérifier A et C.**
La réduction au milieu donne $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$ : A est vraie. Par Chasles, $\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}+\overrightarrow{IA}+\overrightarrow{IB}=2\overrightarrow{MI}$ : C est vraie.

**Étape 2 — Vérifier B.**
En développant $MA^2+MB^2$ avec $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}$, on obtient $2MI^2+IA^2+IB^2=2MI^2+2\times\dfrac{AB^2}{4}=2MI^2+\dfrac{AB^2}{2}$. B est vraie.

**Étape 3 — Réfuter D.**
Avec $M=I$, on a $\overrightarrow{IA}\cdot\overrightarrow{IB}=-\dfrac{AB^2}{4}<0$, alors que $IA\times IB=\dfrac{AB^2}{4}>0$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$ », la proposition B : « $MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}$ » et la proposition C : « $\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$ ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$A(0;0)$, $B(4;0)$ et $M(x;0)$. Donc $\overrightarrow{MA}=(0-x;0)=(-x;0)$ et $\overrightarrow{MB}=(4-x;0)$.

**Étape 2 — Calculer le produit scalaire.**
$\overrightarrow{MA}\cdot\overrightarrow{MB}=(-x)\times(4-x)+0\times0=-4x+x^2=x^2-4x$.

**Étape 3 — Vérifier par la réduction au milieu.**
Le milieu de $[AB]$ est $I(2;0)$, donc $MI^2=(x-2)^2$ et $\dfrac{AB^2}{4}=\dfrac{16}{4}=4$. On obtient $(x-2)^2-4=x^2-4x+4-4=x^2-4x$, ce qui confirme le résultat.

> **Conclusion.** L'expression obtenue est $\boxed{x^2-4x}$.`,
  ],
  "1re-produit-scalaire-p6-s1": [
    r`**Étape 1 — Appliquer la réduction au milieu.**
Pour $I$ milieu de $[AB]$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$. L'égalité $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ devient donc $MI^2=k+\dfrac{AB^2}{4}$.

**Étape 2 — Calculer MI au carré.**
Ici $AB=4$, donc $\dfrac{AB^2}{4}=4$, et $k=5$. Ainsi $MI^2=5+4=9$, ce qui donne $MI=3$.

**Étape 3 — Décrire l'ensemble.**
Les points $M$ tels que $MI=3$ forment le cercle de centre $I$ et de rayon $3$. Les autres propositions proposent un rayon trop grand ou l'ensemble vide. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « le cercle de centre $I$ et de rayon $3$ ».`,
    r`**Étape 1 — Réduire au milieu.**
L'ensemble $\mathcal{E}_k$ vérifie $MI^2=k+\dfrac{AB^2}{4}$, où $I$ est le milieu de $[AB]$.

**Étape 2 — Remplacer les données.**
Ici $AB=8$, donc $\dfrac{AB^2}{4}=\dfrac{64}{4}=16$. Avec $k=0$, on obtient $MI^2=0+16=16$.

**Étape 3 — Trouver le rayon.**
Comme $MI$ est une longueur positive, $MI=\sqrt{16}=4$. L'ensemble $\mathcal{E}_0$ est le cercle de centre $I$ et de rayon $4$.

> **Conclusion.** Le rayon du cercle $\mathcal{E}_k$ est $\boxed{4}$.`,
    r`**Étape 1 — Écrire l'équation équivalente.**
La réduction au milieu donne $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$. Pour $k=-4$, on obtient $MI^2=-4+\dfrac{AB^2}{4}$.

**Étape 2 — Calculer avec AB égal à 4.**
Ici $AB=4$, donc $\dfrac{AB^2}{4}=\dfrac{16}{4}=4$. Ainsi $MI^2=-4+4=0$.

**Étape 3 — Conclure.**
$MI^2=0$ équivaut à $MI=0$, donc $M=I$. L'ensemble $\mathcal{E}_k$ est bien réduit au seul point $I$.

> **Conclusion.** La réponse est « oui » : pour $AB=4$ et $k=-4$, l'ensemble $\mathcal{E}_k$ est réduit au point $I$.`,
    r`**Étape 1 — Préparer le calcul.**
Avec $AB=6$, on a $\dfrac{AB^2}{4}=\dfrac{36}{4}=9$. L'équation devient $MI^2=k+9$.

**Étape 2 — Vérifier A, B et C.**
Si $k=-10$, alors $MI^2=-10+9=-1<0$ : c'est impossible, l'ensemble est vide. A est vraie. Si $k=-9$, alors $MI^2=0$, donc $M=I$ : B est vraie. Si $k=0$, alors $MI^2=9$, donc $MI=3$ : le cercle a pour rayon $3$. C est vraie.

**Étape 3 — Réfuter D.**
Si $k=1$, alors $MI^2=1+9=10$, donc le rayon vaut $\sqrt{10}$ et non $1$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $k=-10$, alors l'ensemble $\mathcal{E}_k$ est vide. », la proposition B : « Si $k=-9$, alors $\mathcal{E}_k=\{I\}$. » et la proposition C : « Si $k=0$, alors $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $3$. ».`,
    r`**Étape 1 — Appliquer la formule de réduction.**
Pour $I$ milieu de $[AB]$, l'égalité $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ équivaut à $MI^2=k+\dfrac{AB^2}{4}$.

**Étape 2 — Calculer le rayon au carré.**
Ici $AB=4$, donc $\dfrac{AB^2}{4}=\dfrac{16}{4}=4$. En posant $r=MI$, on obtient $r^2=k+4$.

**Étape 3 — Vérifier.**
Pour $k=5$, la formule donne $r^2=9$, donc $r=3$. Pour $k=0$, elle donne $r^2=4$, donc $r=2$. Ces valeurs correspondent bien à des rayons de cercle.

> **Conclusion.** L'expression obtenue est $\boxed{k+4}$.`,
    r`**Étape 1 — Réduire l'équation.**
L'ensemble $\mathcal{E}_k$ est décrit par $MI^2=k+\dfrac{AB^2}{4}$. Il est vide lorsque le membre de droite est strictement négatif, c'est-à-dire $k<-\dfrac{AB^2}{4}$.

**Étape 2 — Remplacer AB par 10.**
Ici $\dfrac{AB^2}{4}=\dfrac{100}{4}=25$. L'ensemble est donc vide si et seulement si $k<-25$.

**Étape 3 — Éliminer les autres propositions.**
Pour $k=-25$, on a $MI^2=0$ et $\mathcal{E}_k=\{I\}$, ce n'est pas vide. Pour $k>-25$, on obtient un cercle. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $k < -25$ ».`,
    r`**Étape 1 — Appliquer la réduction au milieu.**
L'ensemble $\mathcal{E}_k$ est défini par $MI^2=k+\dfrac{AB^2}{4}$.

**Étape 2 — Calculer MI au carré.**
Ici $AB=6$, donc $\dfrac{AB^2}{4}=\dfrac{36}{4}=9$. Avec $k=7$, on obtient $MI^2=7+9=16$.

**Étape 3 — Trouver le rayon.**
Le rayon est $MI=\sqrt{16}=4$, car une longueur est positive. L'ensemble est donc le cercle de centre $I$ et de rayon $4$.

> **Conclusion.** Le rayon du cercle $\mathcal{E}_k$ est $\boxed{4}$.`,
    r`**Étape 1 — Écrire l'équation réduite.**
On a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$, donc $\overrightarrow{MA}\cdot\overrightarrow{MB}=-10$ équivaut à $MI^2=-10+\dfrac{AB^2}{4}$.

**Étape 2 — Calculer le membre de droite.**
Ici $AB=6$, donc $\dfrac{AB^2}{4}=\dfrac{36}{4}=9$. On obtient $MI^2=-10+9=-1$.

**Étape 3 — Conclure.**
Un carré $MI^2$ ne peut pas être strictement négatif : aucun point $M$ ne convient. L'ensemble est donc vide.

> **Conclusion.** La réponse est « oui » : pour $AB=6$ et $k=-10$, on obtient $MI^2=-1$, donc l'ensemble est vide.`,
    r`**Étape 1 — Préparer le calcul.**
Avec $AB=8$, on a $\dfrac{AB^2}{4}=\dfrac{64}{4}=16$. L'équation réduite est donc $MI^2=k+16$.

**Étape 2 — Vérifier A et B.**
L'ensemble est vide si et seulement si $k+16<0$, soit $k<-16$ : A est vraie. Il est réduit à $I$ si et seulement si $k+16=0$, soit $k=-16$ : B est vraie.

**Étape 3 — Vérifier C et D.**
Pour $k=9$, $MI^2=25$, donc le rayon vaut $5$ et non $25$ : C est fausse. Pour $k=-7$, $MI^2=9$, donc le rayon vaut $3$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathcal{E}_k$ est vide si et seulement si $k < -16$. », la proposition B : « $\mathcal{E}_k=\{I\}$ si et seulement si $k=-16$. » et la proposition D : « Pour $k=-7$, $\mathcal{E}_k$ est un cercle de rayon $3$. ».`,
    r`**Étape 1 — Utiliser la réduction au milieu.**
Pour $I$ milieu de $[AB]$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}=k$. Donc $MI^2=k+\dfrac{AB^2}{4}$.

**Étape 2 — Remplacer AB par 6.**
On a $AB=6$, donc $\dfrac{AB^2}{4}=\dfrac{36}{4}=9$. Ainsi $MI^2=k+9$.

**Étape 3 — Vérifier.**
Pour $k=0$, on obtient $MI^2=9$, donc $MI=3$. Pour $k=-9$, on obtient $MI^2=0$, donc $M=I$. Ces cas correspondent bien aux résultats connus.

> **Conclusion.** L'expression obtenue est $\boxed{k+9}$.`,
    r`**Étape 1 — Préparer le calcul.**
Avec $AB=12$, on a $\dfrac{AB^2}{4}=\dfrac{144}{4}=36$. L'équation réduite devient $MI^2=k+36$.

**Étape 2 — Remplacer k par -30.**
On obtient $MI^2=-30+36=6$. Comme $6>0$, l'ensemble n'est ni vide ni réduit à un point : c'est un cercle de centre $I$.

**Étape 3 — Trouver le rayon.**
Le rayon vaut $MI=\sqrt6$. Les propositions A, B et D sont donc incorrectes, et seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « le cercle de centre $I$ et de rayon $\sqrt6$ ».`,
    r`**Étape 1 — Écrire l'équation réduite.**
Pour $I$ milieu de $[AB]$, la condition $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ équivaut à $MI^2=k+\dfrac{AB^2}{4}$.

**Étape 2 — Remplacer les données.**
Ici $AB=10$, donc $\dfrac{AB^2}{4}=\dfrac{100}{4}=25$. Avec $k=-16$, on obtient $MI^2=-16+25=9$.

**Étape 3 — Trouver la distance.**
Tous les points $M$ de l'ensemble vérifient $MI=\sqrt9=3$. L'ensemble $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $3$.

> **Conclusion.** La distance $MI$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer AB au carré sur 4.**
On a $AB=4$, donc $AB^2=16$ et $\dfrac{AB^2}{4}=\dfrac{16}{4}=4$.

**Étape 2 — Appliquer la formule.**
L'équation $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ devient $MI^2=k+4$. Avec $k=-3$, on obtient $MI^2=-3+4=1$.

**Étape 3 — Conclure.**
Comme $MI\geq0$, on a $MI=1$. L'ensemble cherché est donc le cercle de centre $I$ et de rayon $1$, ce qui correspond à la proposition faite.

> **Conclusion.** La réponse est « oui » : pour $AB=4$ et $k=-3$, l'ensemble $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $1$.`,
    r`**Étape 1 — Calculer le milieu et AB au carré.**
$I$ est le milieu de $[AB]$, donc $I(3;0)$. De plus $AB=6$, donc $\dfrac{AB^2}{4}=\dfrac{36}{4}=9$.

**Étape 2 — Déterminer le cercle.**
L'équation réduite est $MI^2=k+9=7+9=16$. Le rayon vaut donc $4$ : $\mathcal{E}_k$ est le cercle de centre $I(3;0)$ et de rayon $4$. B est vraie. Son équation est $(x-3)^2+(y-0)^2=16$ : C est vraie.

**Étape 3 — Tester les points.**
Pour $M(3;4)$, $MI^2=0^2+4^2=16$ : $M$ appartient au cercle, D est vraie. Pour $M(0;0)$, $MI^2=9\neq16$ : $M$ n'appartient pas au cercle, A est fausse. Les bonnes réponses sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $4$. », la proposition C : « $\mathcal{E}_k$ a pour équation $(x-3)^2+y^2=16$. » et la proposition D : « Le point $M(3;4)$ appartient à l'ensemble $\mathcal{E}_k$. ».`,
    r`**Étape 1 — Appliquer la réduction au milieu.**
On a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$. Avec $\overrightarrow{MA}\cdot\overrightarrow{MB}=3$, on obtient $MI^2=3+\dfrac{AB^2}{4}$.

**Étape 2 — Remplacer AB par x.**
Comme $AB=x$, on a $\dfrac{AB^2}{4}=\dfrac{x^2}{4}$. Donc $MI^2=3+\dfrac{x^2}{4}$.

**Étape 3 — Vérifier.**
Pour $x=4$, on obtient $MI^2=3+\dfrac{16}{4}=3+4=7$, ce qui correspond à $k+\dfrac{AB^2}{4}=3+4=7$.

> **Conclusion.** L'expression obtenue est $\boxed{x^2/4+3}$.`,
    r`**Étape 1 — Calculer le milieu de AB.**
Le milieu de $[AB]$ est $I\left(\dfrac{1+5}{2};\dfrac{2+4}{2}\right)=(3;3)$.

**Étape 2 — Calculer AB au carré.**
$AB^2=(5-1)^2+(4-2)^2=4^2+2^2=16+4=20$, donc $\dfrac{AB^2}{4}=\dfrac{20}{4}=5$.

**Étape 3 — Déterminer l'ensemble.**
L'équation $MI^2=k+\dfrac{AB^2}{4}$ donne $MI^2=-3+5=2$, donc $MI=\sqrt2$. L'ensemble est le cercle de centre $I(3;3)$ et de rayon $\sqrt2$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « le cercle de centre $I(3;3)$ et de rayon $\sqrt2$ ».`,
    r`**Étape 1 — Calculer le milieu de AB.**
Le milieu de $[AB]$ est $I\left(\dfrac{-1+3}{2};\dfrac{1+3}{2}\right)=(1;2)$.

**Étape 2 — Calculer AB au carré.**
$AB^2=(3-(-1))^2+(3-1)^2=4^2+2^2=16+4=20$, donc $\dfrac{AB^2}{4}=\dfrac{20}{4}=5$.

**Étape 3 — Trouver le rayon.**
L'équation réduite est $MI^2=k+\dfrac{AB^2}{4}=11+5=16$. Le rayon vaut donc $MI=\sqrt{16}=4$.

> **Conclusion.** Le rayon du cercle $\mathcal{E}_k$ est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler les trois cas possibles.**
L'ensemble $\mathcal{E}_k$ vérifie $MI^2=k+\dfrac{AB^2}{4}$. Selon le signe de $k+\dfrac{AB^2}{4}$, cet ensemble peut être vide, réduit au point $I$, ou être un cercle.

**Étape 2 — Donner des exemples.**
Si $k<-\dfrac{AB^2}{4}$, alors $MI^2<0$ : l'ensemble est vide. Si $k=-\dfrac{AB^2}{4}$, alors $MI^2=0$ : l'ensemble est réduit à $I$. Ce ne sont pas des cercles.

**Étape 3 — Conclure.**
L'ensemble n'est donc pas toujours un cercle : cela dépend de la valeur de $k$ par rapport à $-\dfrac{AB^2}{4}$.

> **Conclusion.** La réponse est « non » : l'ensemble $\mathcal{E}_k$ peut être vide ou réduit au point $I$, et n'est un cercle que si $k>-\dfrac{AB^2}{4}$.`,
    r`**Étape 1 — Préparer le calcul.**
Avec $AB=4$, on a $\dfrac{AB^2}{4}=\dfrac{16}{4}=4$. L'équation $MI^2=k+\dfrac{AB^2}{4}$ devient $MI^2=k+4$.

**Étape 2 — Vérifier A, B et C.**
Si $k=-5$, alors $MI^2=-1<0$ : l'ensemble est vide, A est vraie. Si $k=-4$, alors $MI^2=0$ : l'ensemble est réduit à $I$, B est vraie. Si $k=-3$, alors $MI^2=1$ : c'est le cercle de rayon $1$, C est vraie.

**Étape 3 — Réfuter D.**
Si $k=5$, alors $MI^2=9$, donc le rayon vaut $3$ et non $9$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $k=-5$, alors $\mathcal{E}_k=\varnothing$. », la proposition B : « Si $k=-4$, alors $\mathcal{E}_k=\{I\}$. » et la proposition C : « Si $k=-3$, alors $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $1$. ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$A(2;1)$, $B(6;1)$ et $M(x;1)$. Donc $\overrightarrow{MA}=(2-x;1-1)=(2-x;0)$ et $\overrightarrow{MB}=(6-x;1-1)=(6-x;0)$.

**Étape 2 — Calculer le produit scalaire.**
$\overrightarrow{MA}\cdot\overrightarrow{MB}=(2-x)(6-x)+0\times0=12-2x-6x+x^2=x^2-8x+12$.

**Étape 3 — Vérifier par la réduction au milieu.**
Le milieu de $[AB]$ est $I(4;1)$, donc $MI^2=(x-4)^2$ et $\dfrac{AB^2}{4}=\dfrac{16}{4}=4$. On obtient $(x-4)^2-4=x^2-8x+16-4=x^2-8x+12$, ce qui confirme le résultat.

> **Conclusion.** L'expression obtenue est $\boxed{x^2-8x+12}$.`,
  ],
  "1re-produit-scalaire-p6-s2": [
    r`**Étape 1 — Réduire au milieu.**
Soit $I$ le milieu de $[AB]$. La formule de réduction au milieu donne $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}{4}$.

**Étape 2 — Résoudre l'équation.**
L'égalité $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $MI^2=\dfrac{AB^2}{4}$, donc à $MI=\dfrac{AB}{2}$ puisque $MI\geq0$.

**Étape 3 — Reconnaître l'ensemble.**
Les points $M$ tels que $MI=\dfrac{AB}{2}$ forment le cercle de centre $I$ (milieu de $[AB]$) et de rayon $\dfrac{AB}{2}$ : c'est le cercle de diamètre $[AB]$. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « le cercle de diamètre $[AB]$ ».`,
    r`**Étape 1 — Identifier l'ensemble.**
Pour $k=0$, l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$. Son centre est le milieu $I$ de $[AB]$ et son rayon vaut $\dfrac{AB}{2}$.

**Étape 2 — Calculer le rayon.**
Ici $AB=10$, donc le rayon est $\dfrac{10}{2}=5$.

**Étape 3 — Vérifier.**
Le point $M$ situé sur la perpendiculaire en $I$ à $(AB)$, à distance $5$ de $I$, vérifie $MI^2-\dfrac{AB^2}{4}=25-25=0$. Le rayon est bien $5$.

> **Conclusion.** Le rayon du cercle est $\boxed{5}$.`,
    r`**Étape 1 — Calculer les longueurs.**
$I$ est le milieu de $[AB]$ et $AB=6$, donc $IA=IB=3$.

**Étape 2 — Calculer le produit scalaire.**
Comme $I$ appartient au segment $[AB]$, les vecteurs $\overrightarrow{IA}$ et $\overrightarrow{IB}$ sont opposés : $\overrightarrow{IB}=-\overrightarrow{IA}$. Donc $\overrightarrow{IA}\cdot\overrightarrow{IB}=-\overrightarrow{IA}^2=-3^2=-9$.

**Étape 3 — Conclure.**
On obtient $-9\neq0$ : le milieu $I$ ne vérifie pas la condition. Il est le centre du cercle, pas un point du cercle.

> **Conclusion.** La réponse est « non » : $\overrightarrow{IA}\cdot\overrightarrow{IB}=-9\neq0$, donc $I$ n'appartient pas à l'ensemble.`,
    r`**Étape 1 — Reconnaître le cercle.**
Pour $k=0$, l'équation $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ devient $MI^2=\dfrac{AB^2}{4}$, c'est-à-dire le cercle de diamètre $[AB]$. A est vraie.

**Étape 2 — Tester les points A et B.**
Si $M=A$, alors $\overrightarrow{MA}=\vec0$, donc $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ : $A$ appartient à l'ensemble. B est vraie. De même, si $M=B$, alors $\overrightarrow{MB}=\vec0$ et le produit est nul : $B$ appartient à l'ensemble. D est vraie.

**Étape 3 — Réfuter C.**
Pour $M=I$, on a $\overrightarrow{IA}\cdot\overrightarrow{IB}=-IA^2=-\dfrac{AB^2}{4}\neq0$ car $AB>0$. $I$ n'appartient pas à l'ensemble. C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$. », la proposition B : « Le point $A$ appartient à cet ensemble. » et la proposition D : « Le point $B$ appartient à cet ensemble. ».`,
    r`**Étape 1 — Utiliser le rayon du cercle.**
Le cercle de diamètre $[AB]$ a pour rayon $r=\dfrac{AB}{2}$.

**Étape 2 — Calculer le rayon au carré.**
Avec $AB=x$, on obtient $r=\dfrac{x}{2}$, donc $r^2=\left(\dfrac{x}{2}\right)^2=\dfrac{x^2}{4}$.

**Étape 3 — Vérifier.**
Pour $x=6$, la formule donne $r^2=\dfrac{36}{4}=9$, donc $r=3$, ce qui correspond à la moitié de $AB=6$. Pour $x=10$, elle donne $r^2=25$, donc $r=5$.

> **Conclusion.** L'expression obtenue est $\boxed{x^2/4}$.`,
    r`**Étape 1 — Déterminer le centre et le rayon.**
Le milieu de $[AB]$ est $I\left(\dfrac{0+4}{2};0\right)=(2;0)$. Le rayon du cercle de diamètre $[AB]$ est $\dfrac{AB}{2}=\dfrac{4}{2}=2$.

**Étape 2 — Écrire l'équation.**
Le cercle de centre $I(2;0)$ et de rayon $2$ a pour équation $(x-2)^2+(y-0)^2=2^2$, soit $(x-2)^2+y^2=4$.

**Étape 3 — Éliminer les autres propositions.**
Les équations avec $16$, $2$ ou $x^2+y^2=16$ ne correspondent ni au bon centre ni au bon rayon. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $(x-2)^2+y^2=4$ ».`,
    r`**Étape 1 — Calculer la longueur AB.**
Pour $A(-2;0)$ et $B(4;0)$, on a $AB=|4-(-2)|=6$.

**Étape 2 — Calculer le rayon.**
Le rayon du cercle de diamètre $[AB]$ vaut $\dfrac{AB}{2}=\dfrac{6}{2}=3$.

**Étape 3 — Vérifier.**
Le milieu de $[AB]$ est $I(1;0)$, et le cercle d'équation $(x-1)^2+y^2=9$ passe par $A(-2;0)$ et $B(4;0)$, car $(-2-1)^2=9$ et $(4-1)^2=9$. Le rayon est bien $3$.

> **Conclusion.** Le rayon du cercle de diamètre $[AB]$ est $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'orthogonalité.**
Pour $M$ distinct de $A$ et de $B$, les vecteurs $\overrightarrow{MA}$ et $\overrightarrow{MB}$ sont non nuls. Leur produit scalaire est nul si et seulement si les droites $(MA)$ et $(MB)$ sont perpendiculaires.

**Étape 2 — Interpréter dans le triangle.**
Les droites $(MA)$ et $(MB)$ sont perpendiculaires en $M$ si et seulement si le triangle $AMB$ est rectangle en $M$.

**Étape 3 — Conclure.**
L'équivalence est donc vraie pour tout point $M$ distinct de $A$ et de $B$. L'ensemble correspondant est le cercle de diamètre $[AB]$.

> **Conclusion.** La réponse est « oui » : pour $M\neq A$ et $M\neq B$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ si et seulement si le triangle $AMB$ est rectangle en $M$.`,
    r`**Étape 1 — Déterminer le cercle.**
Le milieu de $[AB]$ est $I(2;0)$ et $AB=4$, donc le rayon du cercle de diamètre $[AB]$ est $2$. L'ensemble $\mathcal{E}$ a pour équation $(x-2)^2+y^2=4$. A est vraie.

**Étape 2 — Tester M(2;2).**
$(2-2)^2+2^2=0+4=4$ : le point $M(2;2)$ appartient à $\mathcal{E}$. B est vraie.

**Étape 3 — Tester M(4;2) et M(0;0).**
Pour $M(4;2)$ : $(4-2)^2+2^2=4+4=8\neq4$, donc $M$ n'appartient pas à $\mathcal{E}$. C est fausse. Pour $M(0;0)$ : $(0-2)^2+0^2=4$, donc $M$ appartient à $\mathcal{E}$ ; c'est le point $A$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathcal{E}$ est le cercle de centre $I(2;0)$ et de rayon $2$. », la proposition B : « Le point $M(2;2)$ appartient à $\mathcal{E}$. » et la proposition D : « Le point $M(0;0)$ appartient à $\mathcal{E}$. ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$A(0;0)$, $B(6;0)$ et $M(3;y)$. Donc $\overrightarrow{MA}=(0-3;0-y)=(-3;-y)$ et $\overrightarrow{MB}=(6-3;0-y)=(3;-y)$.

**Étape 2 — Calculer le produit scalaire.**
$\overrightarrow{MA}\cdot\overrightarrow{MB}=(-3)\times3+(-y)\times(-y)=-9+y^2$.

**Étape 3 — Interpréter.**
L'égalité $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $y^2=9$, soit $y=3$ ou $y=-3$. Le point $M(3;3)$ vérifie bien $MI=3$ et appartient au cercle de diamètre $[AB]$.

> **Conclusion.** L'expression obtenue est $\boxed{y^2-9}$.`,
    r`**Étape 1 — Calculer le milieu de AB.**
Le milieu de $[AB]$ est $I\left(\dfrac{-1+3}{2};\dfrac{2+4}{2}\right)=(1;3)$.

**Étape 2 — Calculer AB au carré.**
$AB^2=(3-(-1))^2+(4-2)^2=4^2+2^2=16+4=20$. Le rayon du cercle de diamètre $[AB]$ vaut donc $\dfrac{AB}{2}=\dfrac{\sqrt{20}}{2}=\sqrt5$.

**Étape 3 — Conclure.**
L'ensemble est le cercle de centre $I(1;3)$ et de rayon $\sqrt5$. Les autres propositions donnent un rayon trop grand. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « centre $I(1;3)$ et rayon $\sqrt5$ ».`,
    r`**Étape 1 — Calculer AB au carré.**
Pour $A(1;2)$ et $B(5;4)$, on a $AB^2=(5-1)^2+(4-2)^2=4^2+2^2=16+4=20$.

**Étape 2 — Calculer le rayon au carré.**
L'ensemble $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$, dont le rayon vaut $r=\dfrac{AB}{2}$. Donc $r^2=\dfrac{AB^2}{4}$.

**Étape 3 — Conclure.**
On obtient $r^2=\dfrac{20}{4}=5$. Le rayon vaut $\sqrt5$, et son carré est $5$.

> **Conclusion.** Le carré du rayon est $\boxed{5}$.`,
    r`**Étape 1 — Écrire l'équation du cercle.**
Le milieu de $[AB]$ est $I(2;0)$ et le rayon vaut $2$. L'ensemble cherché a pour équation $(x-2)^2+y^2=4$.

**Étape 2 — Tester le point M(1;3).**
$(1-2)^2+3^2=(-1)^2+9=1+9=10$. Comme $10\neq4$, le point $M(1;3)$ n'appartient pas au cercle.

**Étape 3 — Vérifier par le produit scalaire.**
$\overrightarrow{MA}=(-1;-3)$ et $\overrightarrow{MB}=(3;-3)$, donc $\overrightarrow{MA}\cdot\overrightarrow{MB}=-3+9=6\neq0$. Le point $M$ ne convient pas.

> **Conclusion.** La réponse est « non » : pour $M(1;3)$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=6\neq0$.`,
    r`**Étape 1 — Déterminer le cercle.**
Le milieu de $[AB]$ est $I(3;0)$ et $AB=6$, donc le rayon est $3$. L'ensemble $\mathcal{E}$ est le cercle de centre $I(3;0)$ et de rayon $3$, d'équation $(x-3)^2+y^2=9$. A est vraie.

**Étape 2 — Tester M(3;4), M(6;0) et M(0;0).**
Pour $M(3;4)$ : $0^2+4^2=16\neq9$ : $M$ n'appartient pas à $\mathcal{E}$. B est fausse. Pour $M(6;0)$ : $(6-3)^2+0=9$ : $M$ appartient à $\mathcal{E}$ ; c'est le point $B$. C est vraie. Pour $M(0;0)$ : $(0-3)^2+0=9$ : $M$ appartient à $\mathcal{E}$ ; c'est le point $A$. D est vraie.

**Étape 3 — Conclure.**
Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathcal{E}$ est le cercle de centre $I(3;0)$ et de rayon $3$. », la proposition C : « Le point $M(6;0)$ appartient à $\mathcal{E}$. » et la proposition D : « Le point $M(0;0)$ appartient à $\mathcal{E}$. ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$A(0;0)$, $B(4;0)$ et $M(x;4)$. Donc $\overrightarrow{MA}=(0-x;0-4)=(-x;-4)$ et $\overrightarrow{MB}=(4-x;0-4)=(4-x;-4)$.

**Étape 2 — Calculer le produit scalaire.**
$\overrightarrow{MA}\cdot\overrightarrow{MB}=(-x)(4-x)+(-4)(-4)=-4x+x^2+16=x^2-4x+16$.

**Étape 3 — Vérifier avec la réduction au milieu.**
Le milieu de $[AB]$ est $I(2;0)$, donc $MI^2=(x-2)^2+16$ et $\dfrac{AB^2}{4}=4$. On obtient $(x-2)^2+16-4=x^2-4x+4+12=x^2-4x+16$, ce qui confirme le résultat.

> **Conclusion.** L'expression obtenue est $\boxed{x^2-4x+16}$.`,
    r`**Étape 1 — Étudier le cas M égal à A ou B.**
Si $M=A$, alors $\overrightarrow{MA}=\vec0$, donc $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ : $A$ appartient à l'ensemble. De même, si $M=B$, alors $\overrightarrow{MB}=\vec0$ et le produit est nul : $B$ appartient aussi à l'ensemble.

**Étape 2 — Reconnaître l'ensemble.**
Pour $k=0$, la réduction au milieu donne $MI^2=\dfrac{AB^2}{4}$, soit $MI=\dfrac{AB}{2}$ : c'est le cercle de diamètre $[AB]$. Ce cercle contient bien $A$ et $B$.

**Étape 3 — Réfuter les autres propositions.**
L'ensemble n'est pas privé de $A$ et de $B$, ce n'est ni la médiatrice ni le cercle de centre $A$ passant par $B$. Seule la proposition D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathcal{E}$ est le cercle de diamètre $[AB]$, car $A$ et $B$ vérifient la condition. ».`,
    r`**Étape 1 — Identifier le cercle.**
Le milieu de $[AB]$ est $I\left(\dfrac{-1+5}{2};2\right)=(2;2)$. De plus $AB=5-(-1)=6$, donc le rayon est $3$. L'ensemble est le cercle de centre $I(2;2)$ et de rayon $3$, d'équation $(x-2)^2+(y-2)^2=9$.

**Étape 2 — Utiliser l'abscisse de M.**
Le point $M$ a pour abscisse $2$, donc $(2-2)^2+(y-2)^2=9$, ce qui donne $(y-2)^2=9$.

**Étape 3 — Résoudre.**
Ainsi $y-2=3$ ou $y-2=-3$, donc $y=5$ ou $y=-1$. Comme l'ordonnée de $M$ est positive, on obtient $y=5$.

> **Conclusion.** L'ordonnée du point $M$ est $\boxed{5}$.`,
    r`**Étape 1 — Remplacer M par A.**
Lorsque $M=A$, le vecteur $\overrightarrow{MA}$ est le vecteur nul $\vec0$. Le produit scalaire $\overrightarrow{AA}\cdot\overrightarrow{AB}$ est donc nul.

**Étape 2 — Interpréter.**
Ainsi le point $A$ vérifie l'égalité $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ : il appartient à l'ensemble. De même, $B$ appartient à l'ensemble car $\overrightarrow{BA}\cdot\overrightarrow{BB}=\vec0$.

**Étape 3 — Conclure.**
Le cercle de diamètre $[AB]$ contient bien ses deux extrémités $A$ et $B$, en plus des points $M$ tels que $(MA)\perp(MB)$.

> **Conclusion.** La réponse est « oui » : pour $M=A$, on a $\overrightarrow{AA}\cdot\overrightarrow{AB}=0$, donc $A$ appartient à l'ensemble.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $k=0$, la condition $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $MI^2=\dfrac{AB^2}{4}$, c'est-à-dire au cercle de diamètre $[AB]$. A est vraie. Pour $M=A$, $\overrightarrow{MA}=\vec0$, donc le produit est nul ; de même pour $M=B$. B est vraie.

**Étape 2 — Vérifier C.**
Pour $M$ distinct de $A$ et de $B$, les vecteurs $\overrightarrow{MA}$ et $\overrightarrow{MB}$ sont non nuls : leur produit scalaire est nul si et seulement si les droites $(MA)$ et $(MB)$ sont perpendiculaires. C est vraie.

**Étape 3 — Réfuter D.**
Pour $M=I$, on a $\overrightarrow{IA}\cdot\overrightarrow{IB}=-\dfrac{AB^2}{4}<0$. Le produit n'est donc pas toujours strictement positif. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$. », la proposition B : « Les points $A$ et $B$ appartiennent à cet ensemble. » et la proposition C : « Pour tout point $M$ distinct de $A$ et de $B$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $(MA)\perp(MB)$. ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$A(0;0)$, $B(8;0)$ et $M(x;4)$. Donc $\overrightarrow{MA}=(0-x;0-4)=(-x;-4)$ et $\overrightarrow{MB}=(8-x;0-4)=(8-x;-4)$.

**Étape 2 — Calculer le produit scalaire.**
$\overrightarrow{MA}\cdot\overrightarrow{MB}=(-x)(8-x)+(-4)(-4)=-8x+x^2+16=x^2-8x+16$.

**Étape 3 — Interpréter.**
On reconnaît $(x-4)^2$ : l'égalité $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $x=4$, donc au seul point $M(4;4)$. Ce point vérifie $MI=4$ et appartient au cercle de diamètre $[AB]$, de rayon $4$.

> **Conclusion.** L'expression obtenue est $\boxed{x^2-8x+16}$.`,
  ],
  "1re-produit-scalaire-p7-s0": [
    r`**Étape 1 — Lire les coefficients de l'équation.**
Dans un repère orthonormé, la droite d'équation $ax+by+c=0$ admet le vecteur $\vec n(a;b)$ comme vecteur normal. Ici $a=2$ et $b=-3$, donc $\vec n(2;-3)$ est normal à $d$.
**Étape 2 — Vérifier avec un vecteur directeur.**
Un vecteur directeur est $\vec u(-b;a)=(3;2)$. On calcule
$$\vec n\cdot\vec u=2\times3+(-3)\times2=6-6=0.$$
Le vecteur $(2;-3)$ est bien orthogonal à un vecteur directeur de $d$.
**Étape 3 — Éliminer les autres propositions.**
Le vecteur $(3;2)$ est un vecteur directeur, pas un vecteur normal. Le vecteur $(-3;2)$ lui est colinéaire, c'est donc aussi un vecteur directeur. Enfin $(-2;-3)$ n'est pas colinéaire à $(2;-3)$ : le produit en croix vaut $(-2)\times(-3)-(-3)\times2=6+6=12\ne0$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(2;-3)$ ».`,
    r`**Étape 1 — Écrire l'équation avec le vecteur normal.**
La droite passant par $A(x_A;y_A)$ et de vecteur normal $\vec n(a;b)$ a pour équation
$$a(x-x_A)+b(y-y_A)=0.$$
Ici $A(1;2)$ et $\vec n(3;-1)$, donc
$$3(x-1)-1(y-2)=0.$$
**Étape 2 — Développer et réduire.**
$$3x-3-y+2=0,\qquad\text{soit}\qquad 3x-y-1=0.$$
**Étape 3 — Identifier $c$ et vérifier.**
En comparant avec $3x-y+c=0$, on obtient $c=-1$. Vérification avec le point $A(1;2)$ : $3\times1-2-1=0$.

> **Conclusion.** On a $c=\boxed{-1}$.`,
    r`**Étape 1 — Identifier le vecteur normal de la droite.**
L'équation $2x+3y-7=0$ est de la forme $ax+by+c=0$ avec $a=2$ et $b=3$. La droite admet donc le vecteur $\vec n(2;3)$ comme vecteur normal.
**Étape 2 — Vérifier par le produit scalaire.**
Un vecteur directeur de la droite est $\vec u(-b;a)=(-3;2)$. On calcule
$$\vec n\cdot\vec u=2\times(-3)+3\times2=-6+6=0.$$
Le vecteur $\vec n(2;3)$ est donc orthogonal à tout vecteur directeur de la droite.
**Étape 3 — Conclure.**
Le vecteur proposé est bien un vecteur normal à la droite d'équation $2x+3y-7=0$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire l'équation point-normal.**
La droite passe par $A(2;-1)$ et a pour vecteur normal $\vec n(1;4)$, donc son équation est
$$1(x-2)+4(y-(-1))=0,\qquad\text{soit}\qquad (x-2)+4(y+1)=0.$$
**Étape 2 — Développer et réduire.**
$$x-2+4y+4=0,\qquad\text{soit}\qquad x+4y+2=0.$$
**Étape 3 — Identifier $c$ et vérifier.**
En comparant avec $x+4y+c=0$, on trouve $c=2$. Vérification avec $A(2;-1)$ : $2+4\times(-1)+2=2-4+2=0$.

> **Conclusion.** On a $c=\boxed{2}$.`,
    r`**Étape 1 — Déterminer un vecteur normal.**
La droite $d$ a pour équation $3x-2y+1=0$, donc le vecteur $\vec n_0(3;-2)$ est un vecteur normal à $d$.
**Étape 2 — Reconnaître les vecteurs colinéaires à $\vec n_0$.**
Tout vecteur non nul colinéaire à $\vec n_0(3;-2)$ est aussi un vecteur normal à $d$.
Le vecteur $(3;-2)$ est égal à $\vec n_0$ : il est normal. Le vecteur $(-3;2)=-\vec n_0$ l'est aussi. Le vecteur $(6;-4)=2\vec n_0$ également.
**Étape 3 — Réfuter la proposition C.**
Le vecteur $(2;3)$ n'est pas colinéaire à $(3;-2)$ : le produit en croix vaut $3\times3-2\times(-2)=9+4=13\ne0$. De plus, $\vec n_0\cdot(2;3)=3\times2-2\times3=0$, donc $(2;3)$ est un vecteur directeur de $d$, et non un vecteur normal. Les propositions A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(3;-2)$ », la proposition B : « $(-3;2)$ » et la proposition D : « $(6;-4)$ ».`,
    r`**Étape 1 — Écrire l'équation point-normal.**
La droite passe par $A(2;3)$ et admet $\vec n(1;-2)$ comme vecteur normal, donc
$$1(x-2)-2(y-3)=0.$$
**Étape 2 — Développer et réduire.**
$$x-2-2y+6=0,\qquad\text{soit}\qquad x-2y+4=0.$$
**Étape 3 — Vérifier et éliminer les autres propositions.**
Le point $A(2;3)$ doit vérifier l'équation : $2-2\times3+4=2-6+4=0$, ce qui est le cas. Pour la proposition A, $2-6-4=-8\ne0$. Pour la proposition B, $2+6-4=4\ne0$. Pour la proposition C, $2\times2+3-8=-1\ne0$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x-2y+4=0$ ».`,
    r`**Étape 1 — Écrire l'équation point-normal.**
La droite passe par $A(-1;2)$ et a pour vecteur normal $\vec n(2;5)$. Son équation est
$$2(x-(-1))+5(y-2)=0,\qquad\text{soit}\qquad 2(x+1)+5(y-2)=0.$$
**Étape 2 — Développer et réduire.**
$$2x+2+5y-10=0,\qquad\text{soit}\qquad 2x+5y-8=0.$$
**Étape 3 — Identifier $c$ et vérifier.**
En comparant avec $2x+5y+c=0$, on obtient $c=-8$. Vérification avec $A(-1;2)$ : $2\times(-1)+5\times2-8=-2+10-8=0$. Le résultat est cohérent.

> **Conclusion.** On a $c=\boxed{-8}$.`,
    r`**Étape 1 — Traduire l'appartenance du point.**
Le point $A(2;-1)$ appartient à la droite $d$ d'équation $3x+4y+c=0$ si et seulement si ses coordonnées vérifient l'équation :
$$3\times2+4\times(-1)+c=0.$$
**Étape 2 — Résoudre.**
$$6-4+c=0,\qquad\text{soit}\qquad 2+c=0,$$
d'où $c=-2$.
**Étape 3 — Vérifier.**
L'équation est donc $3x+4y-2=0$. En remplaçant $x$ par $2$ et $y$ par $-1$ : $3\times2+4\times(-1)-2=6-4-2=0$. Le point $A$ appartient bien à cette droite.

> **Conclusion.** On a $c=\boxed{-2}$.`,
    r`**Étape 1 — Identifier un vecteur normal.**
La droite a pour équation $2x-3y+1=0$, de la forme $ax+by+c=0$ avec $a=2$ et $b=-3$. Le vecteur $\vec n(2;-3)$ est donc un vecteur normal.
**Étape 2 — Construire un vecteur directeur.**
Un vecteur directeur est $\vec u(-b;a)=(3;2)$. On vérifie que
$$\vec n\cdot\vec u=2\times3+(-3)\times2=6-6=0.$$
Le vecteur $\vec u(3;2)$ est orthogonal au vecteur normal, il est donc bien un vecteur directeur de la droite.
**Étape 3 — Conclure.**
L'affirmation proposée est vraie : la droite admet $\vec u(3;2)$ comme vecteur directeur.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Déterminer une équation de $d$ (proposition A).**
La droite passe par $A(1;-2)$ et a pour vecteur normal $\vec n(3;1)$, donc
$$3(x-1)+1(y-(-2))=0,\qquad\text{soit}\qquad 3x-3+y+2=0,$$
c'est-à-dire $3x+y-1=0$. La proposition A est vraie.
**Étape 2 — Vérifier le vecteur directeur (proposition B).**
Avec $\vec n(3;1)$, un vecteur directeur est $\vec u(-1;3)$. On contrôle : $3\times(-1)+1\times3=0$. La proposition B est vraie.
**Étape 3 — Tester les points (propositions C et D).**
Pour $B(2;1)$ : $3\times2+1-1=6\ne0$, donc $B$ n'appartient pas à $d$ : C est fausse. Pour $C(0;1)$ : $3\times0+1-1=0$, donc $C$ appartient à $d$ : D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d$ a pour équation $3x+y-1=0$ », la proposition B : « $\vec u(-1;3)$ est un vecteur directeur de $d$ » et la proposition D : « le point $C(0;1)$ appartient à $d$ ».`,
    r`**Étape 1 — Récupérer un vecteur normal de $\Delta$.**
La droite $\Delta$ a pour équation $5x-2y+3=0$, donc le vecteur $\vec n(5;-2)$ est un vecteur normal à $\Delta$.
**Étape 2 — Écrire l'équation de la parallèle.**
Deux droites parallèles ont des vecteurs normaux colinéaires : $d$ admet donc $\vec n(5;-2)$ comme vecteur normal. Comme $d$ passe par $A(2;-1)$ :
$$5(x-2)-2(y+1)=0,\qquad\text{soit}\qquad 5x-2y-12=0.$$
**Étape 3 — Passer à l'équation réduite.**
On isole $y$ : $-2y=-5x+12$, donc $y=\dfrac{5}{2}x-6$. Vérification avec $A(2;-1)$ : $\dfrac{5}{2}\times2-6=5-6=-1$. La proposition A est correcte ; les autres propositions ont un signe ou une pente erronés.

> **Conclusion.** La bonne réponse est la proposition A : « $y=\dfrac{5}{2}x-6$ ».`,
    r`**Étape 1 — Déterminer $a$ grâce au point $A$.**
Le point $A(1;2)$ appartient à $d$ d'équation $ax+2y-6=0$, donc
$$a\times1+2\times2-6=0,\qquad\text{soit}\qquad a-2=0,$$
d'où $a=2$. L'équation de $d$ est donc $2x+2y-6=0$.
**Étape 2 — Chercher le point d'intersection avec l'axe des abscisses.**
Sur l'axe des abscisses, l'ordonnée est nulle : on pose $y=0$. L'équation devient
$$2x-6=0\iff 2x=6\iff x=3.$$
**Étape 3 — Vérifier.**
Le point $P(3;0)$ vérifie $2\times3+2\times0-6=6-6=0$. En divisant l'équation de $d$ par $2$, on obtient $x+y-3=0$, qui donne bien $x=3$ lorsque $y=0$.

> **Conclusion.** L'abscisse cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Identifier les vecteurs normaux.**
La droite $d:2x+3y-1=0$ admet le vecteur normal $\vec n(2;3)$. La droite $d':6x-ay+4=0$ admet le vecteur normal $\vec n'(6;-a)$.
**Étape 2 — Traduire la perpendicularité.**
Deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux, c'est-à-dire si et seulement si $\vec n\cdot\vec n'=0$. Donc
$$2\times6+3\times(-a)=0,\qquad\text{soit}\qquad 12-3a=0.$$
On obtient $3a=12$, d'où $a=4$.
**Étape 3 — Vérifier.**
Pour $a=4$, $d'$ a pour équation $6x-4y+4=0$ et pour vecteur normal $\vec n'(6;-4)$. On calcule $\vec n\cdot\vec n'=2\times6+3\times(-4)=12-12=0$. Les deux droites sont bien perpendiculaires.

> **Conclusion.** On a $a=\boxed{4}$.`,
    r`**Étape 1 — Calculer un vecteur directeur de $d$.**
La droite $d$ passe par $A(1;2)$ et $B(4;1)$, donc le vecteur $\overrightarrow{AB}$ est un vecteur directeur :
$$\overrightarrow{AB}=(4-1;1-2)=(3;-1).$$
**Étape 2 — Chercher un vecteur normal.**
Un vecteur $\vec n(a;b)$ est normal à $d$ si et seulement si $\vec n\cdot\overrightarrow{AB}=0$, soit
$$3a-b=0\iff b=3a.$$
En choisissant $a=1$, on obtient $b=3$, donc $\vec n(1;3)$ est un vecteur normal.
**Étape 3 — Vérifier et éliminer les autres propositions.**
On a bien $1\times3+3\times(-1)=0$. Le vecteur $(3;-1)$ est le vecteur directeur $\overrightarrow{AB}$ lui-même. Pour $(1;-3)$ : $1\times3+(-3)\times(-1)=6\ne0$. Pour $(-1;3)$ : $-1\times3+3\times(-1)=-6\ne0$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(1;3)$ ».`,
    r`**Étape 1 — Lire le vecteur normal et un vecteur directeur.**
La droite $d$ a pour équation $2x-3y+6=0$, donc $\vec n(2;-3)$ est un vecteur normal : la proposition A est vraie. Un vecteur directeur est $\vec u(-b;a)=(3;2)$ : la proposition B est vraie.
**Étape 2 — Tester le point $A(0;2)$.**
En remplaçant $x$ par $0$ et $y$ par $2$ : $2\times0-3\times2+6=0-6+6=0$. Le point $A(0;2)$ appartient à $d$ : la proposition C est vraie.
**Étape 3 — Tester le point $B(1;1)$.**
En remplaçant $x$ par $1$ et $y$ par $1$ : $2\times1-3\times1+6=2-3+6=5\ne0$. Le point $B(1;1)$ n'appartient pas à $d$ : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d$ admet $\vec n(2;-3)$ comme vecteur normal », la proposition B : « $d$ admet $\vec u(3;2)$ comme vecteur directeur » et la proposition C : « le point $A(0;2)$ appartient à $d$ ».`,
    r`**Étape 1 — Calculer un vecteur directeur.**
La droite $d$ passe par $A(1;2)$ et $B(3;-2)$, donc
$$\overrightarrow{AB}=(3-1;-2-2)=(2;-4),$$
qui est colinéaire au vecteur $(1;-2)$. La droite a donc pour vecteur directeur $(1;-2)$.
**Étape 2 — Déterminer un vecteur normal.**
Un vecteur normal $\vec n(a;b)$ vérifie $a\times1+b\times(-2)=0$, soit $a=2b$. En prenant $b=1$ et $a=2$, le vecteur $\vec n(2;1)$ est normal à $d$.
**Étape 3 — Écrire l'équation et vérifier.**
La droite passe par $A(1;2)$ et admet $\vec n(2;1)$ comme vecteur normal :
$$2(x-1)+1(y-2)=0,\qquad\text{soit}\qquad 2x+y-4=0.$$
Vérification avec $B(3;-2)$ : $2\times3-2-4=0$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2x+y-4=0$ ».`,
    r`**Étape 1 — Identifier les vecteurs normaux.**
La droite $d_m$ a pour équation $(m-1)x+2y-4=0$, donc son vecteur normal est $\vec n_m(m-1;2)$. La droite $\Delta$ a pour équation $3x+2y+1=0$, donc son vecteur normal est $\vec n_\Delta(3;2)$.
**Étape 2 — Traduire le parallélisme.**
Les droites $d_m$ et $\Delta$ sont parallèles si et seulement si leurs vecteurs normaux sont colinéaires. Leurs ordonnées sont toutes deux égales à $2\ne0$ ; elles sont donc colinéaires si et seulement si les abscisses sont proportionnelles au même coefficient :
$$m-1=3\iff m=4.$$
**Étape 3 — Vérifier que les droites sont distinctes.**
Pour $m=4$, $d_4$ a pour équation $3x+2y-4=0$, tandis que $\Delta$ a pour équation $3x+2y+1=0$. Elles ont le même vecteur normal mais des termes constants différents ($-4\ne1$) : elles sont parallèles et distinctes. La valeur $m=4$ convient.

> **Conclusion.** On a $m=\boxed{4}$.`,
    r`**Étape 1 — Exprimer $y$ en fonction de $x$ dans la première équation.**
La droite $d$ a pour équation $2x-y+3=0$, donc
$$y=2x+3.$$
**Étape 2 — Reporter dans l'équation de $d'$.**
La droite $d'$ a pour équation $x+2y-1=0$. En remplaçant $y$ par $2x+3$ :
$$x+2(2x+3)-1=0\iff x+4x+6-1=0\iff 5x+5=0.$$
On obtient $x=-1$, puis $y=2\times(-1)+3=1$. Le point d'intersection est $P(-1;1)$.
**Étape 3 — Vérifier.**
Dans $d$ : $2\times(-1)-1+3=-2-1+3=0$. Dans $d'$ : $-1+2\times1-1=-1+2-1=0$. Les coordonnées de $P$ conviennent pour les deux équations. Son abscisse est donc $-1$.

> **Conclusion.** L'abscisse du point $P$ est $\boxed{-1}$.`,
    r`**Étape 1 — Identifier les vecteurs normaux.**
La droite $d$ a pour vecteur normal $\vec n(a;b)$ et $\Delta$ a pour vecteur normal $\vec n'(a';b')$.
**Étape 2 — Vérifier A et B.**
Deux droites sont parallèles si et seulement si leurs vecteurs normaux sont colinéaires. Or $\vec n$ et $\vec n'$ sont colinéaires si et seulement si leur déterminant est nul :
$$\det(\vec n,\vec n')=ab'-a'b=0.$$
La proposition A est vraie. Deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux, soit $\vec n\cdot\vec n'=aa'+bb'=0$. La proposition B est vraie.
**Étape 3 — Réfuter C et vérifier D.**
Le vecteur $(-b;a)$ vérifie $\vec n\cdot(-b;a)=-ab+ab=0$ : il est orthogonal au vecteur normal, donc c'est un vecteur directeur de $d$, et non un vecteur normal. C est fausse. Si $a'=2a$, $b'=2b$ et $c'=2c$, l'équation de $\Delta$ est $2ax+2by+2c=0$, soit, en divisant par $2$, $ax+by+c=0$ : c'est la même équation que celle de $d$. Les droites sont confondues. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les droites $d$ et $\Delta$ sont parallèles si et seulement si $ab'-a'b=0$. », la proposition B : « Les droites $d$ et $\Delta$ sont perpendiculaires si et seulement si $aa'+bb'=0$. » et la proposition D : « Si $a'=2a$, $b'=2b$ et $c'=2c$, alors $d$ et $\Delta$ sont confondues. ».`,
    r`**Étape 1 — Déterminer un vecteur normal et un point de $d$.**
La médiatrice $d$ de $[AB]$ est perpendiculaire à la droite $(AB)$. Le vecteur $\overrightarrow{AB}=(4-2;3-1)=(2;2)$, colinéaire à $(1;1)$, est donc un vecteur normal à $d$.
De plus, $d$ passe par le milieu $I$ de $[AB]$ :
$$I\left(\frac{2+4}{2};\frac{1+3}{2}\right)=(3;2).$$
**Étape 2 — Écrire l'équation.**
La droite $d$ passe par $I(3;2)$ et admet $\vec n(1;1)$ pour vecteur normal :
$$1(x-3)+1(y-2)=0,\qquad\text{soit}\qquad x+y-5=0.$$
**Étape 3 — Vérifier et éliminer les autres propositions.**
Le milieu $I(3;2)$ vérifie $3+2-5=0$. De plus, pour tout point $M$ de $d$, on a $\overrightarrow{IM}\cdot\overrightarrow{AB}=0$, donc $M$ est équidistant de $A$ et de $B$. Les propositions A et C donnent respectivement $3+2-1=4\ne0$ et $3+2-7=-2\ne0$ pour le milieu $I$ : elles ne conviennent pas. La proposition B, $x-y-1=0$, a pour normal $(1;-1)$, qui n'est pas colinéaire à $\overrightarrow{AB}$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x+y-5=0$ ».`,
  ],
  "1re-produit-scalaire-p7-s1": [
    r`**Étape 1 — Rappeler l'équation d'un cercle.**
Dans un repère orthonormé, le cercle de centre $\Omega(a;b)$ et de rayon $r>0$ a pour équation
$$(x-a)^2+(y-b)^2=r^2.$$
Ici $a=2$, $b=-3$ et $r=4$, donc l'équation est
$$(x-2)^2+(y-(-3))^2=4^2,\qquad\text{soit}\qquad (x-2)^2+(y+3)^2=16.$$
**Étape 2 — Éliminer les autres propositions.**
La proposition A, $(x+2)^2+(y-3)^2=16$, correspond au centre $(-2;3)$ : les signes sont inversés. La proposition C a pour second membre $4$, donc un rayon de $2$ et non $4$. La proposition D, $(x-2)^2+(y-3)^2=16$, correspond au centre $(2;3)$ : le signe de l'ordonnée est faux. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(x-2)^2+(y+3)^2=16$ ».`,
    r`**Étape 1 — Reconnaître la forme de l'équation.**
L'équation $(x-1)^2+(y+2)^2=25$ est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a=1$, $b=-2$ et $r^2=25$.
**Étape 2 — Calculer le rayon.**
Le rayon est un nombre strictement positif tel que $r^2=25$, donc
$$r=\sqrt{25}=5.$$
Le centre du cercle est $\Omega(1;-2)$.
**Étape 3 — Vérifier.**
Le point de coordonnées $(1+5;-2)=(6;-2)$ doit appartenir au cercle : $(6-1)^2+(-2+2)^2=5^2+0=25$. Le rayon vaut bien $5$.

> **Conclusion.** Le rayon du cercle est $\boxed{5}$.`,
    r`**Étape 1 — Identifier le centre et le second membre.**
L'équation $(x-3)^2+(y-1)^2=9$ est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a=3$ et $b=1$. Son centre est donc bien $\Omega(3;1)$.
**Étape 2 — Calculer le rayon.**
Le second membre est $r^2=9$, donc le rayon vaut
$$r=\sqrt{9}=3,$$
et non $9$.
**Étape 3 — Conclure.**
L'affirmation confond le rayon $r$ et le carré du rayon $r^2$ : le rayon du cercle est $3$. L'affirmation proposée est donc fausse. On peut vérifier que le point $(6;1)$ appartient au cercle : $(6-3)^2+(1-1)^2=9$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Identifier la forme de l'équation.**
L'équation $(x-3)^2+(y+1)^2=4$ s'écrit $(x-3)^2+(y-(-1))^2=2^2$. Elle est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a=3$, $b=-1$ et $r=2$.
**Étape 2 — Lire les coordonnées du centre.**
Le centre du cercle est donc le point de coordonnées $(3;-1)$. Son ordonnée est la seconde coordonnée, c'est-à-dire $-1$.
**Étape 3 — Vérifier.**
L'erreur fréquente consiste à lire l'ordonnée $+1$ à cause du signe $+$ dans $(y+1)^2$. Or $(y+1)^2=(y-(-1))^2$, donc l'ordonnée du centre est bien $-1$.

> **Conclusion.** L'ordonnée du centre est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire l'équation du cercle.**
Le cercle de centre $\Omega(1;2)$ et de rayon $3$ a pour équation
$$(x-1)^2+(y-2)^2=9.$$
Un point appartient à $\mathcal{C}$ si et seulement si ses coordonnées vérifient cette égalité.
**Étape 2 — Tester les points A et B.**
Pour $A(1;5)$ : $(1-1)^2+(5-2)^2=0+9=9$, donc $A$ appartient à $\mathcal{C}$. Pour $B(4;2)$ : $(4-1)^2+(2-2)^2=9+0=9$, donc $B$ appartient aussi à $\mathcal{C}$.
**Étape 3 — Tester les points C et D.**
Pour $C(2;4)$ : $(2-1)^2+(4-2)^2=1+4=5\ne9$, donc $C$ n'appartient pas à $\mathcal{C}$. Pour $D(-2;2)$ : $(-2-1)^2+(2-2)^2=9+0=9$, donc $D$ appartient à $\mathcal{C}$. Les points qui conviennent sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(1;5)$ », la proposition B : « $B(4;2)$ » et la proposition D : « $D(-2;2)$ ».`,
    r`**Étape 1 — Déterminer le centre du cercle.**
Le centre du cercle de diamètre $[AB]$ est le milieu $I$ du segment $[AB]$. Avec $A(1;2)$ et $B(3;4)$ :
$$I\left(\frac{1+3}{2};\frac{2+4}{2}\right)=(2;3).$$
**Étape 2 — Calculer le rayon.**
Le rayon est la moitié de la longueur $AB$ :
$$AB^2=(3-1)^2+(4-2)^2=2^2+2^2=8,\qquad AB=\sqrt{8}=2\sqrt{2}.$$
Donc le rayon vaut $r=\dfrac{AB}{2}=\sqrt{2}$.
**Étape 3 — Choisir la proposition.**
Le centre est $I(2;3)$ et le rayon est $\sqrt{2}$. La proposition D est correcte. La valeur $2$ est le double de $\sqrt{2}$ et non le rayon ; $4$ n'est pas la longueur $AB$ ; le point $(4;6)$ est la somme des coordonnées de $A$ et $B$, et non leur milieu.

> **Conclusion.** La bonne réponse est la proposition D : « centre $I(2;3)$, rayon $\sqrt{2}$ ».`,
    r`**Étape 1 — Traduire l'appartenance du point $A$.**
Le point $A(5;3)$ appartient au cercle $\mathcal{C}$ de centre $\Omega(2;-1)$ et de rayon $r$ si et seulement si
$$r=\Omega A=\sqrt{(x_A-x_\Omega)^2+(y_A-y_\Omega)^2}.$$
**Étape 2 — Calculer le rayon.**
Ici
$$r^2=(5-2)^2+(3-(-1))^2=3^2+4^2=9+16=25,$$
donc $r=\sqrt{25}=5$.
**Étape 3 — Vérifier.**
L'équation du cercle est $(x-2)^2+(y+1)^2=25$. En remplaçant par les coordonnées de $A$ : $(5-2)^2+(3+1)^2=9+16=25$. Le rayon est bien $5$.

> **Conclusion.** Le rayon du cercle est $\boxed{5}$.`,
    r`**Étape 1 — Identifier le centre et le rayon.**
L'équation $(x-3)^2+(y+2)^2=25$ est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a=3$, $b=-2$ et $r=5$. Le centre est $\Omega(3;-2)$ et le rayon vaut $5$.
**Étape 2 — Fixer l'abscisse $x=3$.**
En remplaçant $x$ par $3$ dans l'équation :
$$(3-3)^2+(y+2)^2=25,\qquad\text{soit}\qquad (y+2)^2=25.$$
Ainsi $y+2=5$ ou $y+2=-5$, d'où $y=3$ ou $y=-7$.
**Étape 3 — Conclure.**
Les points de $\mathcal{C}$ d'abscisse $3$ sont $(3;3)$ et $(3;-7)$. La plus grande ordonnée est donc $3$. On vérifie : $(3-3)^2+(3+2)^2=0+25=25$.

> **Conclusion.** La plus grande ordonnée est $\boxed{3}$.`,
    r`**Étape 1 — Identifier le cercle.**
L'équation $(x-1)^2+(y-2)^2=2$ est celle du cercle de centre $\Omega(1;2)$ et de rayon $\sqrt{2}$.
**Étape 2 — Calculer la distance du point $M$ au centre.**
Pour $M(2;3)$, on calcule
$$\Omega M^2=(2-1)^2+(3-2)^2=1^2+1^2=2.$$
**Étape 3 — Conclure.**
On a $\Omega M^2=2=r^2$, donc $\Omega M=\sqrt{2}=r$. Le point $M$ est sur le cercle. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Lire le centre et le rayon sur l'équation (propositions A et B).**
L'équation $(x-2)^2+(y+1)^2=25$ est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a=2$, $b=-1$ et $r^2=25$. Le centre est donc $\Omega(2;-1)$ : A est vraie. Le rayon vaut $r=\sqrt{25}=5$ : B est vraie.
**Étape 2 — Tester le point $A(5;3)$ (proposition C).**
$$(5-2)^2+(3+1)^2=3^2+4^2=9+16=25.$$
Le point $A(5;3)$ appartient à $\mathcal{C}$ : C est vraie.
**Étape 3 — Tester le point $B(0;-2)$ (proposition D).**
$$(0-2)^2+(-2+1)^2=(-2)^2+(-1)^2=4+1=5\ne25.$$
Le point $B(0;-2)$ n'appartient pas à $\mathcal{C}$ : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le centre de $\mathcal{C}$ est $\Omega(2;-1)$ », la proposition B : « le rayon de $\mathcal{C}$ est $5$ » et la proposition C : « le point $A(5;3)$ appartient à $\mathcal{C}$ ».`,
    r`**Étape 1 — Calculer le rayon au carré.**
Le cercle $\mathcal{C}$ a pour centre $\Omega(-1;2)$ et passe par l'origine $O(0;0)$. Son rayon $r$ vérifie
$$r^2=\Omega O^2=(0-(-1))^2+(0-2)^2=1^2+(-2)^2=1+4=5.$$
L'équation du cercle est donc
$$(x-(-1))^2+(y-2)^2=5,\qquad\text{soit}\qquad (x+1)^2+(y-2)^2=5.$$
**Étape 2 — Développer.**
$$x^2+2x+1+y^2-4y+4=5.$$
En regroupant et en retranchant $5$ :
$$x^2+y^2+2x-4y+1+4-5=0,\qquad\text{soit}\qquad x^2+y^2+2x-4y=0.$$
**Étape 3 — Vérifier et choisir.**
Le point $O(0;0)$ vérifie bien $0+0+0-0=0$. La proposition A est correcte. La proposition B a des signes erronés ; la proposition C ajoute $5$ (soit $r^2=0$, un point) ; la proposition D a le signe de $4y$ inversé.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+y^2+2x-4y=0$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.**
L'équation est $x^2+y^2-2x+4y-11=0$. On écrit
$$x^2-2x=(x-1)^2-1,\qquad y^2+4y=(y+2)^2-4.$$
**Étape 2 — Faire apparaître la forme canonique.**
En remplaçant :
$$(x-1)^2-1+(y+2)^2-4-11=0,$$
soit
$$(x-1)^2+(y+2)^2=1+4+11=16.$$
**Étape 3 — Lire le rayon.**
Le cercle a pour centre $\Omega(1;-2)$ et pour rayon $r=\sqrt{16}=4$. On vérifie par exemple que $(5;-2)$ appartient au cercle : $(5-1)^2+(-2+2)^2=16$.

> **Conclusion.** Le rayon du cercle est $\boxed{4}$.`,
    r`**Étape 1 — Remplacer $y$ par $x$ dans l'équation du cercle.**
La droite a pour équation $y=x$. En remplaçant dans $(x-2)^2+(y-3)^2=25$ :
$$(x-2)^2+(x-3)^2=25.$$
**Étape 2 — Développer et résoudre.**
$$(x^2-4x+4)+(x^2-6x+9)=25,\qquad\text{soit}\qquad 2x^2-10x+13=25.$$
Ainsi $2x^2-10x-12=0$, ce qui, en divisant par $2$, donne
$$x^2-5x-6=0.$$
Le discriminant est $\Delta=(-5)^2-4\times1\times(-6)=25+24=49$, donc
$$x=\frac{5-7}{2}=-1\qquad\text{ou}\qquad x=\frac{5+7}{2}=6.$$
**Étape 3 — Vérifier les points d'intersection.**
Les points sont $(-1;-1)$ et $(6;6)$. Pour $(6;6)$ : $(6-2)^2+(6-3)^2=16+9=25$. Pour $(-1;-1)$ : $(-3)^2+(-4)^2=9+16=25$. La plus grande abscisse est $6$.

> **Conclusion.** La plus grande abscisse est $\boxed{6}$.`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.**
L'équation est $x^2+y^2-6x+2y+6=0$. On écrit
$$x^2-6x=(x-3)^2-9,\qquad y^2+2y=(y+1)^2-1.$$
**Étape 2 — Mettre sous forme canonique.**
$$(x-3)^2-9+(y+1)^2-1+6=0,$$
soit
$$(x-3)^2+(y+1)^2=9+1-6=4.$$
**Étape 3 — Interpréter et choisir.**
Le second membre $4$ est strictement positif, donc l'ensemble est un cercle de centre $\Omega(3;-1)$ et de rayon $\sqrt{4}=2$. La proposition C est correcte. La proposition A inverse les signes du centre ; la proposition B confond le second membre $4$ avec le rayon ; la proposition D est fausse puisque $4>0$.

> **Conclusion.** La bonne réponse est la proposition C : « un cercle de centre $\Omega(3;-1)$ et de rayon $2$ ».`,
    r`**Étape 1 — Regrouper et réduire l'équation.**
On a
$$x^2-4x=(x-2)^2-4,\qquad y^2+6y=(y+3)^2-9.$$
L'équation $x^2+y^2-4x+6y-12=0$ devient donc
$$(x-2)^2-4+(y+3)^2-9-12=0,$$
soit
$$(x-2)^2+(y+3)^2=4+9+12=25.$$
**Étape 2 — Lire le centre et le rayon.**
Le centre est $\Omega(2;-3)$ et le rayon vaut $\sqrt{25}=5$. Les propositions A et B sont vraies.
**Étape 3 — Tester les points.**
Pour $A(5;1)$ : $(5-2)^2+(1+3)^2=3^2+4^2=9+16=25$ : $A$ appartient à $\mathcal{C}$, C est vraie. Pour $B(0;1)$ : $(0-2)^2+(1+3)^2=4+16=20\ne25$ : $B$ n'appartient pas à $\mathcal{C}$, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le centre de $\mathcal{C}$ est $\Omega(2;-3)$ », la proposition B : « le rayon de $\mathcal{C}$ est $5$ » et la proposition C : « le point $A(5;1)$ appartient à $\mathcal{C}$ ».`,
    r`**Étape 1 — Déterminer le rayon.**
Le cercle de centre $\Omega(2;-1)$ est tangent à l'axe des ordonnées, c'est-à-dire à la droite d'équation $x=0$. Son rayon est donc égal à la distance de $\Omega$ à cet axe :
$$r=|x_\Omega|=|2|=2.$$
**Étape 2 — Écrire puis développer l'équation.**
L'équation du cercle est
$$(x-2)^2+(y+1)^2=2^2=4.$$
En développant :
$$x^2-4x+4+y^2+2y+1=4,$$
soit, en regroupant :
$$x^2+y^2-4x+2y+4+1-4=0,$$
c'est-à-dire
$$x^2+y^2-4x+2y+1=0.$$
**Étape 3 — Vérifier et choisir.**
Le point de tangence avec l'axe des ordonnées est $(0;-1)$. En remplaçant : $0+1-0-2+1=0$, ce qui confirme l'équation. La proposition D est correcte. La proposition A correspond à un rayon $1$, la proposition B à des solutions impossibles et la proposition C à un rayon $\sqrt{6}$.

> **Conclusion.** La bonne réponse est la proposition D : « $x^2+y^2-4x+2y+1=0$ ».`,
    r`**Étape 1 — Déterminer le rayon au carré.**
Le cercle $\mathcal{C}$ a pour centre $\Omega(3;2)$ et passe par $A(1;4)$, donc
$$r^2=\Omega A^2=(1-3)^2+(4-2)^2=(-2)^2+2^2=4+4=8.$$
L'équation de $\mathcal{C}$ est
$$(x-3)^2+(y-2)^2=8.$$
**Étape 2 — Couper par la droite d'équation $x=5$.**
En remplaçant $x$ par $5$ :
$$(5-3)^2+(y-2)^2=8,\qquad\text{soit}\qquad 4+(y-2)^2=8.$$
Ainsi $(y-2)^2=4$, donc $y-2=2$ ou $y-2=-2$, d'où $y=4$ ou $y=0$.
**Étape 3 — Conclure.**
Les points d'intersection sont $(5;4)$ et $(5;0)$. Le point de plus grande ordonnée est $(5;4)$, d'ordonnée $4$. On vérifie : $(5-3)^2+(4-2)^2=4+4=8$.

> **Conclusion.** L'ordonnée cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Reconnaître un triangle rectangle.**
Les points $A(0;0)$, $B(6;0)$ et $C(0;8)$ sont respectivement sur l'axe des abscisses et l'axe des ordonnées. Dans le repère orthonormé, les axes sont perpendiculaires, donc le triangle $ABC$ est rectangle en $A$.
**Étape 2 — Utiliser le cercle circonscrit.**
Le cercle circonscrit à un triangle rectangle a pour diamètre son hypoténuse $[BC]$. Calculons $BC$ :
$$BC^2=(6-0)^2+(8-0)^2=6^2+8^2=36+64=100,$$
donc $BC=10$. Le rayon du cercle est la moitié de l'hypoténuse :
$$r=\frac{BC}{2}=\frac{10}{2}=5.$$
**Étape 3 — Vérifier.**
Le centre est le milieu de $[BC]$, soit $(3;4)$. On vérifie que ce centre est à distance $5$ de $A$, $B$ et $C$ : $\sqrt{3^2+4^2}=5$. Le rayon est donc bien $5$.

> **Conclusion.** Le rayon du cercle est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'équation $(x-a)^2+(y-b)^2=r^2$ est l'équation du cercle de centre $\Omega(a;b)$ et de rayon $r>0$. La proposition A est vraie.
**Étape 2 — Vérifier B et C.**
Le rayon est $r$, et non $r^2$ : la proposition B est fausse. En développant :
$$(x-a)^2+(y-b)^2=r^2\iff x^2-2ax+a^2+y^2-2by+b^2=r^2,$$
soit
$$x^2+y^2-2ax-2by+a^2+b^2-r^2=0.$$
La proposition C est vraie.
**Étape 3 — Vérifier D.**
Pour $M(a+r;b)$, on calcule
$$(a+r-a)^2+(b-b)^2=r^2+0=r^2.$$
Le point $M(a+r;b)$ appartient donc au cercle : la proposition D est vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le centre de $\mathcal{C}$ est $\Omega(a;b)$. », la proposition C : « L'équation développée est $x^2+y^2-2ax-2by+a^2+b^2-r^2=0$. » et la proposition D : « Le point $M(a+r;b)$ appartient à $\mathcal{C}$. ».`,
    r`**Étape 1 — Déterminer le centre du cercle.**
Le centre du cercle de diamètre $[AB]$ est le milieu $I$ de $[AB]$. Avec $A(-1;3)$ et $B(3;5)$ :
$$I\left(\frac{-1+3}{2};\frac{3+5}{2}\right)=(1;4).$$
**Étape 2 — Calculer le rayon au carré.**
$$\overrightarrow{AB}=(3-(-1);5-3)=(4;2),$$
donc $AB^2=4^2+2^2=16+4=20$. Le rayon vaut $r=\dfrac{AB}{2}$, donc
$$r^2=\frac{AB^2}{4}=\frac{20}{4}=5.$$
**Étape 3 — Écrire l'équation développée.**
L'équation est $(x-1)^2+(y-4)^2=5$. En développant :
$$x^2-2x+1+y^2-8y+16=5,$$
soit
$$x^2+y^2-2x-8y+12=0.$$
La proposition A est correcte. On vérifie avec $B(3;5)$ : $9+25-6-40+12=0$.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+y^2-2x-8y+12=0$ ».`,
  ],
  "1re-produit-scalaire-p7-s2": [
    r`**Étape 1 — Reconnaître une équation de cercle.**
L'équation $x^2+y^2=16$ s'écrit $(x-0)^2+(y-0)^2=4^2$. Elle est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a=0$, $b=0$ et $r=4$.
**Étape 2 — Identifier l'ensemble.**
Le second membre $16$ est strictement positif, donc l'ensemble est un cercle de centre $O(0;0)$ et de rayon $r=\sqrt{16}=4$.
**Étape 3 — Éliminer les autres propositions.**
La proposition A confond le rayon $4$ avec son carré $16$. La proposition C correspondrait à $x^2+y^2=0$, c'est-à-dire au seul point $O(0;0)$. La proposition D correspondrait à un second membre strictement négatif. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « un cercle de centre $O(0;0)$ et de rayon $4$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.**
On écrit
$$x^2-4x=(x-2)^2-4,\qquad y^2-6y=(y-3)^2-9.$$
**Étape 2 — Mettre l'équation sous forme canonique.**
L'équation $x^2+y^2-4x-6y+9=0$ devient
$$(x-2)^2-4+(y-3)^2-9+9=0,$$
soit
$$(x-2)^2+(y-3)^2=4.$$
**Étape 3 — Lire le rayon.**
Le second membre $4$ est strictement positif : c'est un cercle de centre $(2;3)$ et de rayon $r=\sqrt{4}=2$. On vérifie que $(4;3)$ appartient au cercle : $(4-2)^2+(3-3)^2=4$.

> **Conclusion.** Le rayon du cercle est $\boxed{2}$.`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.**
On écrit
$$x^2+4x=(x+2)^2-4,\qquad y^2-2y=(y-1)^2-1.$$
**Étape 2 — Mettre l'équation sous forme canonique.**
L'équation $x^2+y^2+4x-2y+5=0$ devient
$$(x+2)^2-4+(y-1)^2-1+5=0,$$
soit
$$(x+2)^2+(y-1)^2=0.$$
**Étape 3 — Interpréter.**
Une somme de deux carrés est nulle si et seulement si chacun des carrés est nul : $x+2=0$ et $y-1=0$, donc $x=-2$ et $y=1$. L'ensemble est réduit au seul point $(-2;1)$ : ce n'est pas un cercle, car le second membre est nul et non strictement positif. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.**
On écrit
$$x^2+2x=(x+1)^2-1,\qquad y^2-4y=(y-2)^2-4.$$
**Étape 2 — Mettre l'équation sous forme canonique.**
L'équation $x^2+y^2+2x-4y=0$ devient
$$(x+1)^2-1+(y-2)^2-4=0,$$
soit
$$(x+1)^2+(y-2)^2=5.$$
**Étape 3 — Lire l'abscisse du centre.**
Le second membre $5$ est strictement positif : c'est un cercle de centre $\Omega(-1;2)$ et de rayon $\sqrt{5}$. L'abscisse du centre est donc $-1$.

> **Conclusion.** L'abscisse du centre est $\boxed{-1}$.`,
    r`**Étape 1 — Examiner les propositions A et B.**
L'équation $x^2+y^2=9$ s'écrit $(x-0)^2+(y-0)^2=3^2$ : c'est un cercle de centre $O(0;0)$ et de rayon $3$. A est vraie. L'équation $(x-1)^2+(y+2)^2=0$ impose $x=1$ et $y=-2$ : c'est un point unique, et non un cercle. B est fausse.
**Étape 2 — Examiner C.**
On a $x^2-2x=(x-1)^2-1$ et $y^2+4y=(y+2)^2-4$. L'équation $x^2+y^2-2x+4y+4=0$ devient
$$(x-1)^2-1+(y+2)^2-4+4=0,\qquad\text{soit}\qquad (x-1)^2+(y+2)^2=1.$$
Le second membre $1$ est strictement positif : c'est un cercle de centre $(1;-2)$ et de rayon $1$. C est vraie.
**Étape 3 — Réfuter D.**
L'équation $(x+3)^2+(y-1)^2=-2$ n'a aucune solution, car un carré est toujours positif ou nul et ne peut pas être égal à un nombre strictement négatif. D est fausse. Les équations de cercle sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2+y^2=9$ » et la proposition C : « $x^2+y^2-2x+4y+4=0$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.**
On écrit
$$x^2-2x=(x-1)^2-1,\qquad y^2+6y=(y+3)^2-9.$$
**Étape 2 — Mettre l'équation sous forme canonique.**
L'équation $x^2+y^2-2x+6y+6=0$ devient
$$(x-1)^2-1+(y+3)^2-9+6=0,$$
soit
$$(x-1)^2+(y+3)^2=4.$$
**Étape 3 — Conclure et éliminer.**
Le second membre $4$ est strictement positif : c'est un cercle de centre $\Omega(1;-3)$ et de rayon $\sqrt{4}=2$. La proposition C est correcte. La proposition A confond le rayon $2$ avec le second membre $4$ ; la proposition B inverse les signes du centre ; la proposition D est fausse car le second membre est non nul.

> **Conclusion.** La bonne réponse est la proposition C : « un cercle de centre $\Omega(1;-3)$ et de rayon $2$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.**
On écrit
$$x^2-8x=(x-4)^2-16,\qquad y^2+2y=(y+1)^2-1.$$
**Étape 2 — Mettre l'équation sous forme canonique.**
L'équation $x^2+y^2-8x+2y+8=0$ devient
$$(x-4)^2-16+(y+1)^2-1+8=0,$$
soit
$$(x-4)^2+(y+1)^2=9.$$
**Étape 3 — Lire le rayon.**
Le second membre $9$ est strictement positif : c'est un cercle de centre $(4;-1)$ et de rayon $r=\sqrt{9}=3$. On vérifie que $(7;-1)$ appartient au cercle : $(7-4)^2+(-1+1)^2=9$.

> **Conclusion.** Le rayon du cercle est $\boxed{3}$.`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On a $x^2-6x=(x-3)^2-9$ et $y^2-2y=(y-1)^2-1$. L'équation devient
$$(x-3)^2-9+(y-1)^2-1+c=0,$$
soit
$$(x-3)^2+(y-1)^2=10-c.$$
**Étape 2 — Traduire la condition « point unique ».**
La somme de deux carrés $(x-3)^2+(y-1)^2$ est toujours positive ou nulle. L'ensemble est réduit à un point unique si et seulement si le second membre est nul :
$$10-c=0.$$
**Étape 3 — Résoudre et vérifier.**
On obtient $c=10$. L'équation est alors $(x-3)^2+(y-1)^2=0$, dont l'unique solution est le point $(3;1)$. La valeur $c=10$ convient.

> **Conclusion.** On a $c=\boxed{10}$.`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.**
On écrit
$$x^2+2x=(x+1)^2-1,\qquad y^2+4y=(y+2)^2-4.$$
**Étape 2 — Mettre l'équation sous forme canonique.**
L'équation $x^2+y^2+2x+4y+9=0$ devient
$$(x+1)^2-1+(y+2)^2-4+9=0,$$
soit
$$(x+1)^2+(y+2)^2=-4.$$
**Étape 3 — Interpréter.**
Une somme de carrés est toujours supérieure ou égale à $0$, elle ne peut donc pas être égale à $-4$. L'ensemble des points vérifiant l'équation est vide. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit $x^2-6x=(x-3)^2-9$ et $y^2+4y=(y+2)^2-4$. L'équation $x^2+y^2-6x+4y-3=0$ devient
$$(x-3)^2-9+(y+2)^2-4-3=0,$$
soit
$$(x-3)^2+(y+2)^2=16.$$
**Étape 2 — Identifier centre et rayon.**
Le second membre $16$ est strictement positif : $\mathcal{C}$ est un cercle de centre $\Omega(3;-2)$ et de rayon $\sqrt{16}=4$. Les propositions A et B sont vraies, la proposition C est fausse.
**Étape 3 — Tester le point $A(3;2)$.**
$$(3-3)^2+(2+2)^2=0+4^2=16.$$
Le point $A(3;2)$ appartient bien à $\mathcal{C}$ : la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathcal{C}$ est un cercle de centre $\Omega(3;-2)$ », la proposition B : « le rayon de $\mathcal{C}$ est $4$ » et la proposition D : « le point $A(3;2)$ appartient à $\mathcal{C}$ ».`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit $x^2-2x=(x-1)^2-1$ et $y^2+4y=(y+2)^2-4$. L'équation $x^2+y^2-2x+4y+7=0$ devient
$$(x-1)^2-1+(y+2)^2-4+7=0,$$
soit
$$(x-1)^2+(y+2)^2=-2.$$
**Étape 2 — Interpréter le signe du second membre.**
La somme $(x-1)^2+(y+2)^2$ est toujours positive ou nulle, elle ne peut pas être égale à $-2$. L'ensemble des points est donc vide.
**Étape 3 — Éliminer les autres propositions.**
La proposition A correspondrait à un second membre égal à $5$ ; la proposition D à un second membre égal à $2$ ; la proposition B à un second membre nul (point unique). Ici le second membre est strictement négatif, donc la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « l'ensemble vide ».`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On a $x^2-4x=(x-2)^2-4$ et $y^2+2y=(y+1)^2-1$. L'équation devient
$$(x-2)^2-4+(y+1)^2-1+m=0,$$
soit
$$(x-2)^2+(y+1)^2=5-m.$$
**Étape 2 — Traduire la condition sur le rayon.**
Le rayon vaut $r=\sqrt{5-m}$, à condition que $5-m>0$. On veut $r=3$, donc
$$r^2=9\iff 5-m=9.$$
**Étape 3 — Résoudre et vérifier.**
On obtient $m=5-9=-4$. Pour $m=-4$, le second membre vaut $5-(-4)=9>0$ : c'est bien un cercle de rayon $\sqrt{9}=3$. La valeur $m=-4$ convient.

> **Conclusion.** On a $m=\boxed{-4}$.`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit $x^2-2x=(x-1)^2-1$ et $y^2+4y=(y+2)^2-4$. L'équation $x^2+y^2-2x+4y+m=0$ devient
$$(x-1)^2-1+(y+2)^2-4+m=0,$$
soit
$$(x-1)^2+(y+2)^2=5-m.$$
**Étape 2 — Traduire la condition « ensemble vide ».**
La somme de carrés est toujours positive ou nulle. L'ensemble est vide si et seulement si le second membre est strictement négatif :
$$5-m<0\iff m>5.$$
**Étape 3 — Chercher le plus petit entier.**
Les entiers strictement supérieurs à $5$ sont $6,7,8,\ldots$. Le plus petit d'entre eux est $m=6$. Pour $m=6$, l'équation est $(x-1)^2+(y+2)^2=-1$, sans solution ; pour $m=5$, elle donne $(x-1)^2+(y+2)^2=0$, un point unique.

> **Conclusion.** Le plus petit entier cherché est $m=\boxed{6}$.`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit $x^2-4x=(x-2)^2-4$ et $y^2-6y=(y-3)^2-9$. L'équation $x^2+y^2-4x-6y+13=0$ devient
$$(x-2)^2-4+(y-3)^2-9+13=0,$$
soit
$$(x-2)^2+(y-3)^2=0.$$
**Étape 2 — Résoudre.**
Une somme de deux carrés est nulle si et seulement si chacun est nul : $x-2=0$ et $y-3=0$, donc $x=2$ et $y=3$. L'ensemble est réduit au point de coordonnées $(2;3)$.
**Étape 3 — Éliminer les autres propositions.**
Le second membre est nul, donc il ne s'agit pas d'un cercle (rayon nul) mais d'un point unique : les propositions B et D sont fausses. L'ensemble n'est pas vide : la proposition C est fausse. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « un point de coordonnées $(2;3)$ ».`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit
$$x^2-2mx=(x-m)^2-m^2,\qquad y^2+2y=(y+1)^2-1.$$
L'équation $x^2+y^2-2mx+2y+m^2-1=0$ devient
$$(x-m)^2-m^2+(y+1)^2-1+m^2-1=0,$$
soit
$$(x-m)^2+(y+1)^2=2.$$
**Étape 2 — Identifier centre et rayon.**
Le second membre vaut $2>0$ pour tout réel $m$ : $\mathcal{E}_m$ est donc toujours un cercle de centre $\Omega(m;-1)$ et de rayon $\sqrt{2}$, indépendant de $m$. Les propositions A et B sont vraies, la proposition C est fausse.
**Étape 3 — Vérifier la proposition D.**
Pour $m=0$, l'équation de départ devient $x^2+y^2+2y-1=0$. Or $y^2+2y=(y+1)^2-1$, donc $x^2+(y+1)^2-2=0$, soit $x^2+(y+1)^2=2$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $m$, $\mathcal{E}_m$ est un cercle. », la proposition B : « Le centre de $\mathcal{E}_m$ est $\Omega(m;-1)$. » et la proposition D : « Pour $m=0$, $\mathcal{E}_0$ a pour équation $x^2+(y+1)^2=2$. ».`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit
$$x^2-2(m+1)x=\big(x-(m+1)\big)^2-(m+1)^2,\qquad y^2+4y=(y+2)^2-4.$$
L'équation devient
$$\big(x-(m+1)\big)^2-(m+1)^2+(y+2)^2-4+5=0,$$
soit
$$\big(x-(m+1)\big)^2+(y+2)^2=(m+1)^2-1.$$
**Étape 2 — Traduire la condition « cercle ».**
L'ensemble est un cercle si et seulement si le second membre est strictement positif :
$$(m+1)^2-1>0\iff (m+1)^2>1.$$
**Étape 3 — Résoudre l'inéquation.**
L'inéquation $X^2>1$ équivaut à $X>1$ ou $X<-1$. Avec $X=m+1$, on obtient $m+1>1$ ou $m+1<-1$, c'est-à-dire $m>0$ ou $m<-2$. Aux valeurs limites $m=0$ et $m=-2$, le second membre est nul (point unique) ; ce ne sont donc pas des inégalités larges. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $m>0$ ou $m<-2$ ».`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit
$$x^2-2mx=(x-m)^2-m^2,\qquad y^2+4y=(y+2)^2-4.$$
L'équation $x^2+y^2-2mx+4y+m^2-2m=0$ devient
$$(x-m)^2+(y+2)^2-4-2m=0,$$
soit
$$(x-m)^2+(y+2)^2=4+2m.$$
**Étape 2 — Traduire la condition sur le rayon.**
Le rayon vaut $\sqrt{4+2m}$ lorsque $4+2m>0$. On veut un rayon égal à $\sqrt{2}$, donc
$$4+2m=(\sqrt{2})^2=2.$$
**Étape 3 — Résoudre et vérifier.**
$$4+2m=2\iff 2m=-2\iff m=-1.$$
Pour $m=-1$, le second membre vaut $4+2\times(-1)=2>0$ : l'ensemble est bien un cercle de rayon $\sqrt{2}$, de centre $(-1;-2)$. La valeur $m=-1$ convient.

> **Conclusion.** On a $m=\boxed{-1}$.`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit
$$x^2-4x=(x-2)^2-4,\qquad y^2-2y=(y-1)^2-1.$$
L'équation $x^2+y^2-4x-2y+m=0$ devient
$$(x-2)^2-4+(y-1)^2-1+m=0,$$
soit
$$(x-2)^2+(y-1)^2=5-m.$$
**Étape 2 — Traduire la condition sur le rayon.**
Le rayon vaut $\sqrt{5-m}$ à condition que $5-m>0$. On veut un rayon égal à $2\sqrt{3}$, donc
$$5-m=(2\sqrt{3})^2=4\times3=12.$$
**Étape 3 — Résoudre et vérifier.**
On obtient $m=5-12=-7$. Pour $m=-7$, le second membre vaut $5-(-7)=12>0$ : l'ensemble est un cercle de centre $(2;1)$ et de rayon $\sqrt{12}=2\sqrt{3}$. La valeur $m=-7$ convient.

> **Conclusion.** On a $m=\boxed{-7}$.`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit $x^2-2x=(x-1)^2-1$ et $y^2+4y=(y+2)^2-4$. L'équation $x^2+y^2-2x+4y+m=0$ devient
$$(x-1)^2+(y+2)^2=5-m.$$
**Étape 2 — Étudier les cas $m=5$ et $m=6$ (propositions A et B).**
Si $m=5$, le second membre est nul : $(x-1)^2+(y+2)^2=0$ est l'équation du point unique $(1;-2)$. A est vraie. Si $m=6$, le second membre vaut $5-6=-1<0$ : l'ensemble est vide. B est vraie.
**Étape 3 — Étudier les cas $m=0$ et le cas général (propositions C et D).**
Si $m=0$, le second membre vaut $5$ : $\mathcal{E}_0$ est un cercle de rayon $\sqrt{5}$. C est vraie. Pour $m=6$, $\mathcal{E}_6$ est vide : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m=5$, alors $\mathcal{E}_5$ est un point unique. », la proposition B : « Si $m=6$, alors $\mathcal{E}_6$ est vide. » et la proposition C : « Si $m=0$, alors $\mathcal{E}_0$ est un cercle de rayon $\sqrt{5}$. ».`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
On écrit $x^2-2x=(x-1)^2-1$ et $y^2+4y=(y+2)^2-4$. L'équation $x^2+y^2-2x+4y+m=0$ devient
$$(x-1)^2+(y+2)^2=5-m.$$
**Étape 2 — Traduire les conditions.**
Pour que $\mathcal{E}$ soit un cercle, il faut que le second membre soit strictement positif : $5-m>0$, soit $m<5$. Le rayon vaut alors $r=\sqrt{5-m}$. La condition $r\ge2$ donne, en élevant au carré (les deux membres sont positifs) :
$$5-m\ge4\iff -m\ge-1\iff m\le1.$$
**Étape 3 — Vérifier la cohérence.**
La condition $m\le1$ implique bien $m<5$. Pour $m=1$, le rayon vaut $\sqrt{4}=2$ et l'ensemble est un cercle : la valeur $m=1$ est incluse. Pour $m=0$, le rayon vaut $\sqrt{5}\ge2$. Pour $m=2$, le rayon vaut $\sqrt{3}<2$ : la condition n'est pas vérifiée. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $m\le1$ ».`,
  ],
  "1re-produit-scalaire-p7-s3": [
    r`**Étape 1 — Identifier le centre et le rayon du cercle.**
Le cercle $\mathcal{C}$ a pour centre $\Omega(1;2)$ et pour rayon $r=3$.
**Étape 2 — Calculer la distance de $\Omega$ à la droite $d$.**
La droite $d$ a pour équation $x+y-1=0$, de la forme $ax+by+c=0$ avec $a=1$, $b=1$ et $c=-1$. Donc
$$d(\Omega,d)=\frac{|1\times1+1\times2-1|}{\sqrt{1^2+1^2}}=\frac{|2|}{\sqrt{2}}=\sqrt{2}.$$
**Étape 3 — Comparer la distance au rayon.**
On a $d(\Omega,d)=\sqrt{2}<3=r$. La droite coupe donc le cercle en deux points. De plus, le centre n'appartient pas à $d$, car $1+2-1=2\ne0$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « la droite $d$ coupe le cercle $\mathcal{C}$ en deux points ».`,
    r`**Étape 1 — Lire le centre et le rayon.**
L'équation $(x-2)^2+(y+1)^2=25$ est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a=2$, $b=-1$ et $r=5$. Le centre est donc $\Omega(2;-1)$.
**Étape 2 — Calculer la distance à la droite d'équation $x=6$.**
La droite $x=6$ s'écrit $x-6=0$, donc $a=1$, $b=0$ et $c=-6$. Ainsi
$$d(\Omega,d)=\frac{|1\times2+0\times(-1)-6|}{\sqrt{1^2+0^2}}=|2-6|=|-4|=4.$$
**Étape 3 — Vérifier la cohérence.**
La distance vaut $4$, ce qui est inférieur au rayon $5$ : la droite est sécante. Le point du cercle le plus à droite a pour abscisse $2+5=7$, et la droite $x=6$ passe entre le centre et ce point, ce qui est cohérent.

> **Conclusion.** La distance cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Identifier le centre et le rayon du cercle.**
L'équation $x^2+(y-2)^2=4$ s'écrit $(x-0)^2+(y-2)^2=2^2$. Le centre est $\Omega(0;2)$ et le rayon vaut $r=2$.
**Étape 2 — Calculer la distance de $\Omega$ à la droite $y=4$.**
La droite $y=4$ s'écrit $y-4=0$, donc
$$d(\Omega,d)=\frac{|0\times0+1\times2-4|}{\sqrt{0^2+1^2}}=|2-4|=2.$$
**Étape 3 — Conclure.**
On a $d(\Omega,d)=2=r$ : la distance du centre à la droite est égale au rayon, donc la droite est tangente au cercle. Le point de tangence est le point de la droite situé sur la verticale du centre, soit $(0;4)$, qui vérifie bien $0^2+(4-2)^2=4$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Lire le centre du cercle.**
L'équation $(x+1)^2+(y-3)^2=16$ s'écrit $(x-(-1))^2+(y-3)^2=4^2$. Le centre est donc $\Omega(-1;3)$ et le rayon vaut $4$.
**Étape 2 — Calculer la distance à la droite d'équation $x+y-2=0$.**
Ici $a=1$, $b=1$, $c=-2$, donc
$$d(\Omega,d)=\frac{|1\times(-1)+1\times3-2|}{\sqrt{1^2+1^2}}=\frac{|-1+3-2|}{\sqrt{2}}=\frac{0}{\sqrt{2}}=0.$$
**Étape 3 — Interpréter.**
Une distance nulle signifie que le centre $\Omega$ appartient à la droite $d$. En effet, $(-1)+3-2=0$. La droite passe par le centre du cercle : elle le coupe donc selon un diamètre.

> **Conclusion.** La distance cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier le cercle.**
L'équation $x^2+y^2=25$ s'écrit $(x-0)^2+(y-0)^2=5^2$ : c'est le cercle de centre $O(0;0)$ et de rayon $5$.
**Étape 2 — Tester les droites A et B.**
Pour $y=6$, la distance de $O$ à la droite vaut $|6|=6>5$ : la droite ne coupe pas le cercle, A est fausse. Pour $x=3$, la distance vaut $|3|=3<5$ : la droite coupe le cercle en deux points, B est vraie.
**Étape 3 — Tester les droites C et D.**
Pour $x+y=8$, soit $x+y-8=0$, la distance vaut
$$\frac{|0+0-8|}{\sqrt{1^2+1^2}}=\frac{8}{\sqrt{2}}=4\sqrt{2}.$$
Comme $(4\sqrt{2})^2=32>25$, cette distance est supérieure à $5$ : C est fausse. Pour $y=-4$, la distance vaut $|-4|=4<5$ : la droite coupe le cercle en deux points, D est vraie. Les droites qui conviennent sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x=3$ » et la proposition D : « $y=-4$ ».`,
    r`**Étape 1 — Appliquer la formule de la distance.**
La droite $d$ a pour équation $3x+4y-5=0$, donc $a=3$, $b=4$ et $c=-5$. Le centre est $\Omega(2;-1)$. Ainsi
$$d(\Omega,d)=\frac{|3\times2+4\times(-1)-5|}{\sqrt{3^2+4^2}}=\frac{|6-4-5|}{\sqrt{25}}=\frac{|-3|}{5}=\frac{3}{5}.$$
**Étape 2 — Comparer avec le rayon.**
Le rayon vaut $3$ et $d(\Omega,d)=\dfrac{3}{5}<3$ : la droite coupe le cercle en deux points. La distance est bien $\dfrac{3}{5}$.
**Étape 3 — Éliminer les autres propositions.**
La valeur $3$ est le rayon du cercle et non la distance ; $\dfrac{5}{3}$ est l'inverse de $\dfrac{3}{5}$ ; $1$ ne correspond à aucun calcul. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{3}{5}$ ».`,
    r`**Étape 1 — Poser le calcul de la distance.**
La droite $d$ a pour équation $3x+4y-10=0$ et le centre est $\Omega(1;-2)$. Donc
$$d(\Omega,d)=\frac{|3\times1+4\times(-2)-10|}{\sqrt{3^2+4^2}}.$$
**Étape 2 — Effectuer les calculs.**
Le numérateur vaut $|3-8-10|=|-15|=15$ et le dénominateur vaut $\sqrt{9+16}=\sqrt{25}=5$. Ainsi
$$d(\Omega,d)=\frac{15}{5}=3.$$
**Étape 3 — Interpréter.**
La distance vaut $3$, ce qui est inférieur au rayon $5$ : la droite coupe le cercle en deux points. Le résultat est cohérent et la distance cherchée est bien $3$.

> **Conclusion.** La distance cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Identifier le centre et le rayon du cercle.**
Le cercle a pour centre $O(0;0)$ et pour rayon $r=\sqrt{20}=2\sqrt{5}$.
**Étape 2 — Calculer la distance du centre à la droite.**
La droite $y=2x+10$ s'écrit $2x-y+10=0$, donc
$$d(O,d)=\frac{|2\times0-1\times0+10|}{\sqrt{2^2+(-1)^2}}=\frac{10}{\sqrt{5}}=2\sqrt{5}.$$
**Étape 3 — Comparer distance et rayon.**
On a $d(O,d)=2\sqrt{5}=\sqrt{20}=r$. La distance du centre à la droite est égale au rayon : la droite est tangente au cercle. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier le centre et le rayon.**
L'équation $(x-1)^2+(y+3)^2=4$ s'écrit $(x-1)^2+(y+3)^2=2^2$. Le centre est $\Omega(1;-3)$ et le rayon vaut $2$.
**Étape 2 — Calculer la distance à la droite $y=1$.**
La droite $y=1$ s'écrit $y-1=0$, donc
$$d(\Omega,d)=\frac{|1\times(-3)-1|}{\sqrt{0^2+1^2}}=|-4|=4.$$
**Étape 3 — Conclure sur le nombre de points d'intersection.**
On a $d(\Omega,d)=4>2=r$ : la distance du centre à la droite est strictement supérieure au rayon, donc la droite ne coupe pas le cercle. Le nombre de points d'intersection est nul. On peut le vérifier en remplaçant $y$ par $1$ : $(x-1)^2+16=4$, soit $(x-1)^2=-12$, impossible.

> **Conclusion.** Le nombre de points d'intersection est $\boxed{0}$.`,
    r`**Étape 1 — Tester la droite A, d'équation $y=5$.**
Le centre est $\Omega(2;1)$ et le rayon vaut $4$. La distance de $\Omega$ à la droite $y-5=0$ vaut $|1-5|=4$. Elle est égale au rayon : la droite est tangente à $\mathcal{C}$. A est vraie.
**Étape 2 — Tester la droite B, d'équation $x=2$.**
La distance de $\Omega(2;1)$ à la droite $x=2$ vaut $|2-2|=0$, ce qui est inférieur à $4$ : la droite passe par le centre et coupe le cercle en deux points. B est vraie.
**Étape 3 — Tester les droites C et D.**
Pour $x+y-10=0$, la distance vaut
$$\frac{|2+1-10|}{\sqrt{1^2+1^2}}=\frac{7}{\sqrt{2}}.$$
Comme $\left(\dfrac{7}{\sqrt{2}}\right)^2=\dfrac{49}{2}=24{,}5>16$, cette distance est supérieure à $4$ : la droite ne coupe pas $\mathcal{C}$, C est vraie. Pour $y=-2$, la distance vaut $|1-(-2)|=3<4$ : la droite coupe le cercle, mais elle ne passe pas par $\Omega(2;1)$ car $1\ne-2$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la droite d'équation $y=5$ est tangente à $\mathcal{C}$ », la proposition B : « la droite d'équation $x=2$ coupe $\mathcal{C}$ en deux points » et la proposition C : « la droite d'équation $x+y-10=0$ ne coupe pas $\mathcal{C}$ ».`,
    r`**Étape 1 — Identifier le centre et le rayon du cercle.**
L'équation $(x-1)^2+(y+2)^2=25$ donne le centre $\Omega(1;-2)$ et le rayon $r=5$.
**Étape 2 — Calculer la distance de $\Omega$ à la droite $d$.**
La droite $d$ a pour équation $3x-4y+5=0$, donc
$$d(\Omega,d)=\frac{|3\times1-4\times(-2)+5|}{\sqrt{3^2+(-4)^2}}=\frac{|3+8+5|}{5}=\frac{16}{5}.$$
On a $\dfrac{16}{5}<5$, donc la droite coupe bien le cercle en deux points.
**Étape 3 — Calculer la longueur de la corde.**
Notons $H$ le projeté orthogonal de $\Omega$ sur $d$ et $A$ l'un des points d'intersection. Le triangle $\Omega H A$ est rectangle en $H$, donc, par le théorème de Pythagore,
$$AH^2=r^2-d(\Omega,d)^2=25-\left(\frac{16}{5}\right)^2=25-\frac{256}{25}=\frac{625-256}{25}=\frac{369}{25}.$$
Ainsi $AH=\dfrac{\sqrt{369}}{5}=\dfrac{3\sqrt{41}}{5}$, et la corde a pour longueur $2AH=\dfrac{6\sqrt{41}}{5}$. La proposition A est correcte ; $\dfrac{3\sqrt{41}}{5}$ est seulement la demi-corde.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{6\sqrt{41}}{5}$ ».`,
    r`**Étape 1 — Calculer la distance du centre à la droite.**
Le centre est $\Omega(1;2)$ et la droite a pour équation $y=-1$, soit $y+1=0$. Donc
$$d(\Omega,d)=\frac{|1\times2+1|}{\sqrt{0^2+1^2}}=|3|=3.$$
**Étape 2 — Utiliser le triangle rectangle formé par le centre, le milieu de la corde et une extrémité.**
On a $d(\Omega,d)=3<5$, donc la droite coupe le cercle en deux points $A$ et $B$. Notons $H$ le milieu de $[AB]$, qui est le projeté orthogonal de $\Omega$ sur la droite. Le triangle $\Omega H A$ est rectangle en $H$ et $\Omega A=5$. Par Pythagore :
$$AH^2=\Omega A^2-\Omega H^2=5^2-3^2=25-9=16,$$
donc $AH=4$.
**Étape 3 — En déduire la longueur de la corde.**
Le point $H$ est le milieu de $[AB]$, donc $AB=2AH=2\times4=8$. On peut vérifier avec les coordonnées : en remplaçant $y$ par $-1$ dans l'équation du cercle, $(x-1)^2+9=25$, donc $(x-1)^2=16$ et $x=-3$ ou $x=5$. Les points sont $(-3;-1)$ et $(5;-1)$, distants de $8$.

> **Conclusion.** La longueur de la corde est $AB=\boxed{8}$.`,
    r`**Étape 1 — Mettre l'équation de la droite sous forme générale.**
La droite $d_m$ a pour équation $y=x+m$, qui s'écrit $x-y+m=0$. Le cercle a pour centre $\Omega(1;2)$ et pour rayon $r=\sqrt{2}$.
**Étape 2 — Écrire la condition de tangence.**
La distance de $\Omega$ à $d_m$ vaut
$$d(\Omega,d_m)=\frac{|1-2+m|}{\sqrt{1^2+(-1)^2}}=\frac{|m-1|}{\sqrt{2}}.$$
La droite est tangente au cercle si et seulement si cette distance est égale au rayon $\sqrt{2}$ :
$$\frac{|m-1|}{\sqrt{2}}=\sqrt{2}\iff |m-1|=2.$$
**Étape 3 — Résoudre et choisir la plus petite valeur.**
L'équation $|m-1|=2$ donne $m-1=2$ ou $m-1=-2$, c'est-à-dire $m=3$ ou $m=-1$. La plus petite de ces deux valeurs est $-1$. Pour $m=-1$, la droite a pour équation $x-y-1=0$ et la distance vaut $\dfrac{|-2|}{\sqrt{2}}=\sqrt{2}$, ce qui confirme la tangence.

> **Conclusion.** La plus petite valeur cherchée est $m=\boxed{-1}$.`,
    r`**Étape 1 — Mettre l'équation du cercle sous forme canonique.**
On écrit $x^2-4x=(x-2)^2-4$ et $y^2+2y=(y+1)^2-1$. L'équation $x^2+y^2-4x+2y-4=0$ devient
$$(x-2)^2-4+(y+1)^2-1-4=0,$$
soit
$$(x-2)^2+(y+1)^2=9.$$
Le cercle a donc pour centre $\Omega(2;-1)$ et pour rayon $r=3$.
**Étape 2 — Calculer la distance de $\Omega$ à la droite $d$.**
La droite $y=x+1$ s'écrit $x-y+1=0$. Ainsi
$$d(\Omega,d)=\frac{|2-(-1)+1|}{\sqrt{1^2+(-1)^2}}=\frac{|4|}{\sqrt{2}}=\frac{4}{\sqrt{2}}=2\sqrt{2}.$$
**Étape 3 — Comparer au rayon et choisir.**
On a $d(\Omega,d)=2\sqrt{2}$ et $d(\Omega,d)^2=8<9=r^2$, donc $d(\Omega,d)<r$ : la droite coupe le cercle en deux points. Seule la proposition D réunit la bonne distance et la bonne position.

> **Conclusion.** La bonne réponse est la proposition D : « la distance du centre $\Omega$ à $d$ vaut $2\sqrt{2}$ et $d$ coupe $\mathcal{C}$ en deux points ».`,
    r`**Étape 1 — Calculer la distance de $\Omega$ à $d$.**
Le centre est $\Omega(1;2)$ et $d$ a pour équation $3x+4y+4=0$. Donc
$$d(\Omega,d)=\frac{|3\times1+4\times2+4|}{\sqrt{3^2+4^2}}=\frac{|3+8+4|}{5}=\frac{15}{5}=3.$$
La proposition A est vraie.
**Étape 2 — Étudier la position relative et la proposition B.**
On a $d(\Omega,d)=3<5=r$ : la droite coupe le cercle en deux points, elle n'est pas tangente. La proposition B est fausse. De plus, $\Omega$ n'appartient pas à $d$ car $3\times1+4\times2+4=15\ne0$, donc D est fausse.
**Étape 3 — Calculer la longueur de la corde et conclure.**
Notons $H$ le projeté orthogonal de $\Omega$ sur $d$ et $A$ une extrémité de la corde. Par Pythagore dans le triangle $\Omega H A$ :
$$AH^2=5^2-3^2=25-9=16,\qquad\text{donc}\qquad AH=4.$$
La corde mesure $2AH=8$ : la proposition C est vraie. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la distance de $\Omega$ à $d$ vaut $3$ » et la proposition C : « la droite $d$ coupe $\mathcal{C}$ selon une corde de longueur $8$ ».`,
    r`**Étape 1 — Identifier le cercle et le point $A$.**
L'équation $x^2+y^2=9$ est celle du cercle de centre $O(0;0)$ et de rayon $r=3$. Le point $A(0;5)$ vérifie $OA=5>3$, il est donc extérieur au cercle.
**Étape 2 — Écrire l'équation d'une droite passant par $A$ de coefficient directeur $m$.**
Une droite passant par $A(0;5)$ et de coefficient directeur $m$ a pour équation $y=mx+5$, soit $mx-y+5=0$.
**Étape 3 — Écrire la condition de tangence.**
La distance de $O$ à cette droite vaut
$$d(O,d)=\frac{|m\times0-0+5|}{\sqrt{m^2+(-1)^2}}=\frac{5}{\sqrt{m^2+1}}.$$
La droite est tangente au cercle si et seulement si $d(O,d)=3$, donc
$$\frac{5}{\sqrt{m^2+1}}=3\iff \sqrt{m^2+1}=\frac{5}{3}\iff m^2+1=\frac{25}{9}\iff m^2=\frac{16}{9}.$$
Ainsi $m=\dfrac{4}{3}$ ou $m=-\dfrac{4}{3}$. Le coefficient directeur est positif, donc $m=\dfrac{4}{3}$ et la droite a pour équation $y=\dfrac{4}{3}x+5$, soit $3y=4x+15$, c'est-à-dire $4x-3y+15=0$.
**Étape 4 — Vérifier et éliminer les autres propositions.**
La droite $4x-3y+15=0$ passe par $A(0;5)$ car $-15+15=0$, et sa distance à $O$ vaut $\dfrac{15}{\sqrt{16+9}}=3$. La proposition A est correcte. La proposition B a un coefficient directeur négatif ; la proposition C ne passe pas par $A$ ; la proposition D ne passe pas par $A$ car $-20+15=-5\ne0$.

> **Conclusion.** La bonne réponse est la proposition A : « $4x-3y+15=0$ ».`,
    r`**Étape 1 — Écrire la condition de tangence.**
Le cercle a pour centre $\Omega(1;-2)$ et pour rayon $5$. La droite $d_k$ a pour équation $3x-4y+k=0$. Sa distance au centre vaut
$$d(\Omega,d_k)=\frac{|3\times1-4\times(-2)+k|}{\sqrt{3^2+(-4)^2}}=\frac{|11+k|}{5}.$$
La droite est tangente si et seulement si cette distance est égale à $5$ :
$$\frac{|11+k|}{5}=5\iff |k+11|=25.$$
**Étape 2 — Résoudre l'équation en $k$.**
On a donc $k+11=25$ ou $k+11=-25$, ce qui donne
$$k=14\qquad\text{ou}\qquad k=-36.$$
**Étape 3 — Calculer la somme et vérifier.**
La somme des deux valeurs est $14+(-36)=-22$. Vérification : pour $k=14$, le numérateur vaut $|25|=25$ et la distance vaut $5$ ; pour $k=-36$, le numérateur vaut $|-25|=25$ et la distance vaut encore $5$. Les deux droites sont bien tangentes.

> **Conclusion.** La somme des valeurs de $k$ est $\boxed{-22}$.`,
    r`**Étape 1 — Calculer la distance du centre à la droite.**
Le centre est $\Omega(1;-2)$ et la droite $d$ a pour équation $4x-3y+10=0$. Donc
$$d(\Omega,d)=\frac{|4\times1-3\times(-2)+10|}{\sqrt{4^2+(-3)^2}}=\frac{|4+6+10|}{5}=\frac{20}{5}=4.$$
**Étape 2 — Comparer cette distance au rayon.**
Le rayon du cercle vaut $3$. On a $d(\Omega,d)=4>3=r$ : la droite ne coupe pas le cercle et le cercle est entièrement situé d'un même côté de la droite.
**Étape 3 — En déduire la distance minimale.**
Soit $H$ le projeté orthogonal de $\Omega$ sur $d$. On a $\Omega H=4$. Le segment $[\Omega H]$ coupe le cercle en un point $M$ tel que $\Omega M=3$, donc
$$MH=\Omega H-\Omega M=4-3=1.$$
Pour tout point $N$ du cercle et tout point $P$ de $d$, l'inégalité triangulaire donne $NP\ge d(\Omega,d)-r=1$. La distance minimale vaut donc $1$, atteinte pour $M$ et $H$.

> **Conclusion.** La distance minimale cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Identifier le centre et le rayon du cercle.**
L'équation $(x-2)^2+(y-1)^2=4$ est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a=2$, $b=1$ et $r=2$. Le centre est $\Omega(2;1)$ et le rayon vaut $2$.
**Étape 2 — Écrire la condition de tangence.**
La droite $d_m$ a pour équation $x+y-m=0$. La distance de $\Omega$ à $d_m$ vaut
$$d(\Omega,d_m)=\frac{|2+1-m|}{\sqrt{1^2+1^2}}=\frac{|3-m|}{\sqrt{2}}.$$
La droite est tangente au cercle si et seulement si
$$\frac{|3-m|}{\sqrt{2}}=2\iff |3-m|=2\sqrt{2}.$$
**Étape 3 — Résoudre et vérifier.**
On obtient $3-m=2\sqrt{2}$ ou $3-m=-2\sqrt{2}$, donc
$$m=3-2\sqrt{2}\qquad\text{ou}\qquad m=3+2\sqrt{2}.$$
Les deux valeurs sont bien réelles et distinctes. Pour $m=3+2\sqrt{2}$, le numérateur vaut $|-2\sqrt{2}|=2\sqrt{2}$ et la distance vaut $2$ ; il en va de même pour $m=3-2\sqrt{2}$, dont le numérateur vaut $|2\sqrt{2}|$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $m=3+2\sqrt{2}$ ou $m=3-2\sqrt{2}$ ».`,
    r`**Étape 1 — Mettre l'équation du cercle sous forme canonique.**
On écrit $x^2-2x=(x-1)^2-1$ et $y^2+4y=(y+2)^2-4$. L'équation $x^2+y^2-2x+4y-20=0$ devient
$$(x-1)^2-1+(y+2)^2-4-20=0,$$
soit
$$(x-1)^2+(y+2)^2=25.$$
Le cercle $\mathcal{C}$ a pour centre $\Omega(1;-2)$ et pour rayon $5$.
**Étape 2 — Tester la droite $d_1$ et la droite $d_2$.**
Pour $d_1:3x+4y+5=0$, la distance de $\Omega$ à $d_1$ vaut
$$\frac{|3\times1+4\times(-2)+5|}{5}=\frac{|3-8+5|}{5}=0.$$
La droite passe par le centre et coupe le cercle en deux points : elle n'est pas tangente, la proposition A est fausse. Pour $d_2:4x-3y-1=0$, la distance vaut
$$\frac{|4\times1-3\times(-2)-1|}{5}=\frac{|4+6-1|}{5}=\frac{9}{5}.$$
Comme $\dfrac{9}{5}<5$, la droite $d_2$ coupe $\mathcal{C}$ en deux points : la proposition B est vraie.
**Étape 3 — Tester la droite $d_3$ et la droite $d_4$.**
Pour $d_3:y=3$, soit $y-3=0$, la distance vaut $|-2-3|=5$, égale au rayon : $d_3$ est tangente à $\mathcal{C}$, la proposition C est vraie. Pour $d_4:x+y-8=0$, la distance vaut
$$\frac{|1+(-2)-8|}{\sqrt{1^2+1^2}}=\frac{|-9|}{\sqrt{2}}=\frac{9\sqrt{2}}{2}.$$
Or $\left(\dfrac{9\sqrt{2}}{2}\right)^2=\dfrac{81}{2}=40{,}5>25$, donc cette distance est supérieure à $5$ : la droite $d_4$ ne coupe pas $\mathcal{C}$, la proposition D est vraie. Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « la droite $d_2$ d'équation $4x-3y-1=0$ coupe $\mathcal{C}$ en deux points », la proposition C : « la droite $d_3$ d'équation $y=3$ est tangente à $\mathcal{C}$ » et la proposition D : « la droite $d_4$ d'équation $x+y-8=0$ ne coupe pas $\mathcal{C}$ ».`,
  ],
  "1re-produit-scalaire-p8-s0": [
    r`**Étape 1 — Choisir la voie des coordonnées.** 
Le repère est orthonormé : on peut donc appliquer la formule $\vec{u}\cdot\vec{v} = xx' + yy'$, où $(x\,;\,y)$ sont les coordonnées de $\vec{u}$ et $(x'\,;\,y')$ celles de $\vec{v}$.

**Étape 2 — Remplacer et calculer.** 
Ici $x = 2$, $y = -3$, $x' = -1$ et $y' = 4$, donc :
$$\vec{u}\cdot\vec{v} = 2 \times (-1) + (-3) \times 4 = -2 - 12 = -14.$$

**Étape 3 — Éliminer les autres propositions.** 
$14$ est l'opposé du résultat ; $10$ et $-10$ ne correspondent pas au calcul des deux produits. Le résultat négatif indique d'ailleurs un angle obtus entre $\vec{u}$ et $\vec{v}$, ce qui est cohérent avec les coordonnées. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-14$ ».`,
    r`**Étape 1 — Identifier la formule adaptée.** 
Dans un repère orthonormé, le produit scalaire de $\vec{u}(x\,;\,y)$ et de $\vec{v}(x'\,;\,y')$ vaut $\vec{u}\cdot\vec{v} = xx' + yy'$.

**Étape 2 — Effectuer le calcul.** 
Avec $\vec{u}(3\,;\,1)$ et $\vec{v}(2\,;\,-5)$ :
$$\vec{u}\cdot\vec{v} = 3 \times 2 + 1 \times (-5) = 6 - 5 = 1.$$

**Étape 3 — Vérifier la vraisemblance.** 
Le résultat est positif, donc l'angle entre $\vec{u}$ et $\vec{v}$ est aigu. C'est cohérent : $\vec{u}$ pointe vers la droite et le haut, $\vec{v}$ vers la droite et le bas, et les deux produits se compensent presque. La valeur exacte est bien $1$.

> **Conclusion.** Le produit scalaire vaut $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la définition par l'angle.** 
Lorsque les normes et l'angle sont connus :
$$\vec{u}\cdot\vec{v} = \|\vec{u}\|\,\|\vec{v}\|\cos(\vec{u},\vec{v}).$$

**Étape 2 — Remplacer les données.** 
Ici $\|\vec{u}\| = 3$, $\|\vec{v}\| = 4$ et $\cos\frac{\pi}{3} = \frac12$, donc :
$$\vec{u}\cdot\vec{v} = 3 \times 4 \times \frac12 = 12 \times \frac12 = 6.$$

**Étape 3 — Éliminer les autres propositions.** 
$12$ oublie le cosinus, $6\sqrt3$ utilise $\sin\frac{\pi}{3}$ au lieu de $\cos\frac{\pi}{3}$ et $-6$ correspond à un angle de $\frac{2\pi}{3}$. Seule la proposition C donne $6$.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Repérer les deux vecteurs et l'angle.** 
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont pour normes $AB = 5$ et $AC = 2$, et leur angle est $\widehat{BAC} = 60^\circ$.

**Étape 2 — Appliquer la formule de l'angle.** 
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC} = 5 \times 2 \times \cos 60^\circ.$$

**Étape 3 — Calculer.** 
Comme $\cos 60^\circ = \frac12$ :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 10 \times \frac12 = 5.$$
Le résultat est positif, ce qui est cohérent avec un angle aigu de $60^\circ$.

> **Conclusion.** Le produit scalaire vaut $\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
La formule $\vec{u}\cdot\vec{v} = \|\vec{u}\|\|\vec{v}\|\cos(\vec{u},\vec{v})$ est la définition du produit scalaire faisant intervenir l'angle. A est vraie.

**Étape 2 — Éliminer B et vérifier C.** 
- B : la formule $xx' + yy'$ suppose un repère orthonormé ; dans un repère quelconque, elle est fausse. B est fausse.
- C : en développant $\|\vec{u}+\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\vec{u}\cdot\vec{v}$, on isole $\vec{u}\cdot\vec{v} = \frac12\left(\|\vec{u}+\vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right)$. C est vraie.

**Étape 3 — Éliminer D.** 
$\vec{u}\cdot\vec{v} = 0$ signifie que $\vec{u}$ et $\vec{v}$ sont orthogonaux. Cela inclut le cas où l'un des vecteurs est nul, mais aussi le cas de deux vecteurs non nuls perpendiculaires. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec{u}\cdot\vec{v} = \|\vec{u}\|\|\vec{v}\|\cos(\vec{u},\vec{v})$ » et la proposition C : « $\vec{u}\cdot\vec{v} = \frac12\left(\|\vec{u}+\vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right)$ ».`,
    r`**Étape 1 — Développer $\|\vec{u}+\vec{v}\|^2$.** 
Pour tous vecteurs $\vec{u}$ et $\vec{v}$ :
$$\|\vec{u}+\vec{v}\|^2 = (\vec{u}+\vec{v})\cdot(\vec{u}+\vec{v}) = \|\vec{u}\|^2 + 2\,\vec{u}\cdot\vec{v} + \|\vec{v}\|^2.$$

**Étape 2 — Remplacer les données.** 
Avec $\|\vec{u}\| = 3$, $\|\vec{v}\| = 5$ et $\vec{u}\cdot\vec{v} = -6$ :
$$\|\vec{u}+\vec{v}\|^2 = 9 + 2 \times (-6) + 25 = 9 - 12 + 25 = 22.$$

**Étape 3 — Éliminer les autres propositions.** 
$16$ et $28$ ne correspondent pas au calcul ; $40$ oublie le signe négatif du produit scalaire. Seule la proposition D donne $22$.

> **Conclusion.** La bonne réponse est la proposition D : « $22$ ».`,
    r`**Étape 1 — Écrire la formule d'Al-Kashi.** 
Dans le triangle $ABC$, le côté $BC$ est opposé à l'angle $\widehat{BAC}$. La formule donne :
$$BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$

**Étape 2 — Isoler le produit scalaire.** 
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{AB^2 + AC^2 - BC^2}{2}.$$
Ici $AB^2 = 16$, $AC^2 = 36$ et $BC^2 = (2\sqrt{13})^2 = 4 \times 13 = 52$.

**Étape 3 — Calculer et interpréter.** 
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{16 + 36 - 52}{2} = \frac{0}{2} = 0.$$
Le produit scalaire est nul : les droites $(AB)$ et $(AC)$ sont perpendiculaires, le triangle est rectangle en $A$. Le résultat est bien $0$.

> **Conclusion.** Le produit scalaire vaut $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la formule adaptée.** 
Dans le triangle $ABC$, $BC$ est opposé à l'angle $\widehat{BAC}$, donc :
$$BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$

**Étape 2 — Isoler et remplacer.** 
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{AB^2 + AC^2 - BC^2}{2} = \frac{4^2 + 6^2 - 8^2}{2} = \frac{16 + 36 - 64}{2} = \frac{-12}{2} = -6.$$

**Étape 3 — Éliminer les autres propositions.** 
$6$ est l'opposé du résultat ; $-12$ oublie la division par $2$ ; $26$ ne correspond pas au calcul. Le signe négatif indique un angle $\widehat{BAC}$ obtus, ce qui est cohérent avec un côté $BC = 8$ assez grand. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-6$ ».`,
    r`**Étape 1 — Reconnaître une identité de produit scalaire.** 
En développant :
$$(\vec{u}+\vec{v})\cdot(\vec{u}-\vec{v}) = \vec{u}\cdot\vec{u} - \vec{u}\cdot\vec{v} + \vec{v}\cdot\vec{u} - \vec{v}\cdot\vec{v} = \|\vec{u}\|^2 - \|\vec{v}\|^2.$$

**Étape 2 — Calculer les carrés des normes.** 
$$\|\vec{u}\|^2 = 2^2 + (-1)^2 = 4 + 1 = 5, \qquad \|\vec{v}\|^2 = (-3)^2 + 4^2 = 9 + 16 = 25.$$
Donc $(\vec{u}+\vec{v})\cdot(\vec{u}-\vec{v}) = 5 - 25 = -20$.

**Étape 3 — Vérifier par les coordonnées.** 
$\vec{u}+\vec{v} = (-1\,;\,3)$ et $\vec{u}-\vec{v} = (5\,;\,-5)$. Leur produit scalaire vaut $(-1)\times 5 + 3\times(-5) = -5 - 15 = -20$, ce qui confirme le résultat.

> **Conclusion.** Le produit scalaire vaut $\boxed{-20}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
On a $\vec{BC} = \vec{AC} - \vec{AB}$. En élevant au carré :
$$BC^2 = \|\vec{AC} - \vec{AB}\|^2 = AC^2 + AB^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$
La proposition A est vraie.

**Étape 2 — Vérifier la proposition B et éliminer C.** 
- B : en développant $\|\vec{u}+\vec{v}\|^2 = \|\vec{u}\|^2 + 2\vec{u}\cdot\vec{v} + \|\vec{v}\|^2$. B est vraie.
- C : avec $I$ milieu de $[AB]$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}$ et non $+$. C est fausse.

**Étape 3 — Éliminer D.** 
Deux vecteurs non nuls et orthogonaux ont un produit scalaire nul, et non négatif. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans un triangle $ABC$, $BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$. » et la proposition B : « Pour tous vecteurs $\vec{u}$ et $\vec{v}$, $\|\vec{u}+\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\,\vec{u}\cdot\vec{v}$. ».`,
    r`**Étape 1 — Identifier le cercle de diamètre $[AB]$.** 
Pour tout point $M$ :
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4},$$
où $I$ est le milieu de $[AB]$. L'ensemble $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$ est donc le cercle de diamètre $[AB]$, de centre $I$ et de rayon $\frac{AB}{2}$.

**Étape 2 — Calculer le centre et le rayon au carré.** 
Le milieu de $A(1\,;\,2)$ et $B(5\,;\,-2)$ est $I\left(\frac{1+5}{2}\,;\,\frac{2-2}{2}\right) = (3\,;\,0)$. De plus :
$$AB^2 = (5-1)^2 + (-2-2)^2 = 16 + 16 = 32, \qquad \frac{AB^2}{4} = 8.$$
Le rayon au carré vaut donc $8$, et l'équation est $(x-3)^2+y^2 = 8$.

**Étape 3 — Éliminer les autres propositions.** 
B donne un rayon au carré de $16$ ; C place le centre en $(-3\,;\,0)$ ; D donne un rayon au carré de $4$. Aucune ne correspond au centre $(3\,;\,0)$ et au rayon $\sqrt8 = 2\sqrt2$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-3)^2+y^2=8$ ».`,
    r`**Étape 1 — Énoncer le théorème de la médiane.** 
Si $I$ est le milieu de $[BC]$, alors pour tout point $A$ :
$$AB^2 + AC^2 = 2\,AI^2 + \frac{BC^2}{2}, \qquad \text{d'où} \qquad AI^2 = \frac{AB^2+AC^2}{2} - \frac{BC^2}{4}.$$

**Étape 2 — Remplacer les longueurs.** 
Ici $AB = 5$, $AC = 7$ et $BC = 6$, donc :
$$AI^2 = \frac{25+49}{2} - \frac{36}{4} = \frac{74}{2} - 9 = 37 - 9 = 28.$$

**Étape 3 — Vérifier la cohérence.** 
Sur le triangle, le milieu $I$ de $[BC]$ vérifie $BI = CI = 3$. La valeur $AI^2 = 28$ est bien positive et $AI = 2\sqrt7$. Le calcul est cohérent avec les longueurs données.

> **Conclusion.** On a $AI^2 = \boxed{28}$.`,
    r`**Étape 1 — Utiliser la formule de l'ensemble de points.** 
Pour $I$ milieu de $[AB]$ :
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}.$$
La condition $\overrightarrow{MA}\cdot\overrightarrow{MB} = 4$ devient donc :
$$MI^2 - \frac{6^2}{4} = 4 \iff MI^2 - 9 = 4 \iff MI^2 = 13.$$

**Étape 2 — Interpréter.** 
L'ensemble des points $M$ tels que $MI^2 = 13$ est le cercle de centre $I$ et de rayon $\sqrt{13}$. C'est bien un cercle, car $13 > 0$.

**Étape 3 — Éliminer les autres propositions.** 
$2$ et $3$ ne sont pas les racines de $13$ ; $\sqrt5$ correspondrait au calcul erroné $MI^2 = 4 - 9$, impossible. Seule la proposition C donne $\sqrt{13}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{13}$ ».`,
    r`**Étape 1 — Développer $\|\vec{u}-\vec{v}\|^2$.** 
Pour tous vecteurs $\vec{u}$ et $\vec{v}$ :
$$\|\vec{u}-\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,\vec{u}\cdot\vec{v}.$$

**Étape 2 — Isoler le produit scalaire.** 
Avec $\|\vec{u}\| = 2$, $\|\vec{v}\| = 3$ et $\|\vec{u}-\vec{v}\| = 4$ :
$$16 = 2^2 + 3^2 - 2\,\vec{u}\cdot\vec{v} = 4 + 9 - 2\,\vec{u}\cdot\vec{v} = 13 - 2\,\vec{u}\cdot\vec{v}.$$
Ainsi $2\,\vec{u}\cdot\vec{v} = 13 - 16 = -3$, d'où :
$$\vec{u}\cdot\vec{v} = -\frac32 = -1{,}5.$$

**Étape 3 — Contrôler le signe.** 
Le produit scalaire est négatif, donc l'angle entre $\vec{u}$ et $\vec{v}$ est obtus. C'est cohérent avec le fait que $\|\vec{u}-\vec{v}\| = 4$ est plus grand que $\|\vec{u}\| = 2$ et $\|\vec{v}\| = 3$.

> **Conclusion.** Le produit scalaire vaut $\boxed{-1.5}$.`,
    r`**Étape 1 — Décomposer $\overrightarrow{AC}$ dans le carré.** 
Dans le carré $ABCD$, la relation de Chasles donne $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{AD}$. Donc :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \overrightarrow{AB}\cdot(\overrightarrow{AB}+\overrightarrow{AD}) = \|\overrightarrow{AB}\|^2 + \overrightarrow{AB}\cdot\overrightarrow{AD}.$$

**Étape 2 — Exploiter l'angle droit du carré.** 
Les côtés $(AB)$ et $(AD)$ sont perpendiculaires, donc $\overrightarrow{AB}\cdot\overrightarrow{AD} = 0$. Comme $AB = 4$ :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = AB^2 + 0 = 16.$$

**Étape 3 — Interpréter par la projection et éliminer les autres propositions.** 
Le projeté orthogonal de $C$ sur $(AB)$ est $B$, donc $\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AB = 16$. La valeur $8$ est la moitié du résultat, $16\sqrt2$ oublie le cosinus de $45^\circ$ dans $AB \times AC$, et $0$ confondrait avec $\overrightarrow{AB}\cdot\overrightarrow{AD}$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $16$ ».`,
    r`**Étape 1 — Calculer les vecteurs et vérifier A et B.** 
Dans le repère orthonormé, $\overrightarrow{AB}(4\,;\,0)$, $\overrightarrow{AC}(0\,;\,3)$ et $\overrightarrow{BC} = \overrightarrow{AC}-\overrightarrow{AB} = (-4\,;\,3)$.
- A : $BC^2 = (-4)^2+3^2 = 16+9 = 25$. A est vraie.
- B : $\overrightarrow{AB}\cdot\overrightarrow{AC} = 4 \times 0 + 0 \times 3 = 0$. B est vraie.

**Étape 2 — Vérifier C.** 
$\overrightarrow{BA}(-4\,;\,0)$ et $\overrightarrow{BC}(-4\,;\,3)$, donc :
$$\overrightarrow{BA}\cdot\overrightarrow{BC} = (-4)\times(-4) + 0 \times 3 = 16.$$
C est vraie.

**Étape 3 — Éliminer D.** 
L'ensemble $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$ est le cercle de diamètre $[AB]$. Son centre est le milieu de $[AB]$, soit $(2\,;\,0)$, et son rayon vaut $\frac{AB}{2} = 2$. Ce n'est donc pas le cercle de centre $A$ et de rayon $4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $BC^2 = 25$ », la proposition B : « $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$ » et la proposition C : « $\overrightarrow{BA}\cdot\overrightarrow{BC} = 16$ ».`,
    r`**Étape 1 — Traduire la condition « rectangle en $M_m$ ».** 
Le triangle $AM_mB$ est rectangle en $M_m$ si et seulement si $\overrightarrow{M_mA}\cdot\overrightarrow{M_mB} = 0$, avec $M_m \neq A$ et $M_m \neq B$. Or :
$$\overrightarrow{M_mA}(1-m\,;\,-m), \qquad \overrightarrow{M_mB}(5-m\,;\,2-m).$$

**Étape 2 — Calculer le produit scalaire.** 
$$(1-m)(5-m) + (-m)(2-m) = (5 - 6m + m^2) + (-2m + m^2) = 2m^2 - 8m + 5.$$
La condition est donc $2m^2 - 8m + 5 = 0$.

**Étape 3 — Discuter et sommer les solutions.** 
Le discriminant vaut $\Delta = (-8)^2 - 4 \times 2 \times 5 = 64 - 40 = 24 > 0$ : il y a deux solutions réelles distinctes, et aucune ne donne $M_m = A$ ou $M_m = B$ (les coordonnées de $M_m$ sont égales, contrairement à celles de $A$ et $B$). Leur somme vaut, par la formule de Viète :
$$m_1 + m_2 = -\frac{-8}{2} = 4.$$

> **Conclusion.** La somme cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer les vecteurs utiles.** 
On a $\overrightarrow{BC}(-4\,;\,-1)$ et $\overrightarrow{BA}(-3\,;\,2)$. Donc :
$$BC^2 = (-4)^2+(-1)^2 = 17, \qquad BA^2 = (-3)^2+2^2 = 13.$$

**Étape 2 — Calculer la projection de $\overrightarrow{BA}$ sur $(BC)$.** 
$$\overrightarrow{BA}\cdot\overrightarrow{BC} = (-3)\times(-4) + 2\times(-1) = 12 - 2 = 10.$$
Le projeté orthogonal de $A$ sur $(BC)$ est $H$. La composante de $\overrightarrow{BA}$ selon $\overrightarrow{BC}$ a pour longueur $\frac{|\overrightarrow{BA}\cdot\overrightarrow{BC}|}{BC}$, et son carré vaut :
$$\frac{(\overrightarrow{BA}\cdot\overrightarrow{BC})^2}{BC^2} = \frac{10^2}{17} = \frac{100}{17}.$$

**Étape 3 — Utiliser Pythagore dans le triangle rectangle $ABH$.** 
$$\overrightarrow{BA} = \overrightarrow{BH} + \overrightarrow{HA}, \qquad \text{donc} \qquad AH^2 = BA^2 - \frac{(\overrightarrow{BA}\cdot\overrightarrow{BC})^2}{BC^2} = 13 - \frac{100}{17}.$$
Ainsi :
$$AH^2 = \frac{221}{17} - \frac{100}{17} = \frac{121}{17}.$$

**Étape 4 — Éliminer les autres propositions.** 
$\frac{100}{17}$ est le carré de la projection sur $(BC)$, et non $AH^2$ ; $\frac{13}{17}$ et $13$ ne correspondent pas au calcul. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{121}{17}$ ».`,
    r`**Étape 1 — Établir la formule générale de $E_k$.** 
Soit $I$ le milieu de $[AB]$. Pour tout point $M$ :
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}.$$
Ici $A(-2\,;\,1)$ et $B(2\,;\,3)$, donc $I(0\,;\,2)$ et :
$$AB^2 = (2-(-2))^2 + (3-1)^2 = 16+4 = 20, \qquad \frac{AB^2}{4} = 5.$$
Ainsi $\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - 5$, et $E_k$ est défini par $MI^2 = k+5$.

**Étape 2 — Vérifier les propositions A et B.** 
- A : lorsque $k+5 > 0$, $E_k$ est le cercle de centre $I(0\,;\,2)$ et de rayon $\sqrt{k+5}$. A est vraie.
- B : pour $k = -5$, $MI^2 = 0$ : le seul point est $M = I$. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C : pour $k = -6$, on aurait $MI^2 = -1$, impossible : $E_{-6}$ est vide et non un cercle de rayon $1$. C est fausse.
- D : pour $k = 0$, $MI^2 = 5$ : c'est le cercle de centre $I$ et de rayon $\sqrt5$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Lorsque $E_k$ est un cercle, son centre est $I(0\,;\,2)$. », la proposition B : « $E_{-5} = \{I\}$. » et la proposition D : « $E_0$ est un cercle de rayon $\sqrt5$. ».`,
    r`**Étape 1 — Calculer $\overrightarrow{BA}\cdot\overrightarrow{BC}$.** 
Dans le triangle $ABC$, le côté $AC$ est opposé à l'angle $\widehat{ABC}$. La formule d'Al-Kashi donne :
$$AC^2 = BA^2 + BC^2 - 2\,\overrightarrow{BA}\cdot\overrightarrow{BC}.$$
Donc :
$$\overrightarrow{BA}\cdot\overrightarrow{BC} = \frac{BA^2+BC^2-AC^2}{2} = \frac{13^2+14^2-15^2}{2} = \frac{169+196-225}{2} = \frac{140}{2} = 70.$$

**Étape 2 — En déduire $BH$.** 
Le point $H$ est le projeté orthogonal de $A$ sur $(BC)$, donc $\overrightarrow{BH}$ est la projection de $\overrightarrow{BA}$ sur la droite $(BC)$ et :
$$BH = \frac{\overrightarrow{BA}\cdot\overrightarrow{BC}}{BC} = \frac{70}{14} = 5.$$
Comme $0 \le 5 \le 14$, le point $H$ appartient bien au segment $[BC]$.

**Étape 3 — Utiliser le milieu $I$.** 
Le point $I$ est le milieu de $[BC]$, donc $BI = \frac{BC}{2} = \frac{14}{2} = 7$. Les points $B$, $H$ et $I$ sont alignés dans cet ordre puisque $BH = 5 < BI = 7$. Ainsi :
$$IH = BI - BH = 7 - 5 = 2.$$
On peut contrôler avec Pythagore : $AH^2 = AB^2 - BH^2 = 169-25 = 144$, donc $AH = 12$.

> **Conclusion.** La longueur $IH$ vaut $\boxed{2}$.`,
  ],
  "1re-produit-scalaire-p8-s1": [
    r`**Étape 1 — Regarder les données disponibles.** 
On connaît les coordonnées de $\vec{u}$ et de $\vec{v}$ dans un repère orthonormé. On ne connaît ni leurs normes, ni leur angle, ni un projeté orthogonal. La voie des coordonnées est donc la plus directe.

**Étape 2 — Appliquer la formule des coordonnées.** 
Dans un repère orthonormé :
$$\vec{u}\cdot\vec{v} = 1 \times 5 + 4 \times (-2) = 5 - 8 = -3.$$
Le calcul tient en une seule ligne.

**Étape 3 — Éliminer les autres voies.** 
A suppose connues les normes, ce qui n'est pas le cas ; C invoque un projeté orthogonal absent de l'énoncé ; D utilise un angle qui n'est pas donné. Seule la proposition B correspond à la méthode adaptée.

> **Conclusion.** La bonne réponse est la proposition B : « Utiliser les coordonnées dans le repère orthonormé. ».`,
    r`**Étape 1 — Choisir la formule d'Al-Kashi.** 
Les trois longueurs du triangle sont connues, mais aucun angle ne l'est. On utilise :
$$BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$

**Étape 2 — Isoler le produit scalaire et calculer.** 
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{AB^2 + AC^2 - BC^2}{2} = \frac{3^2 + 5^2 - 7^2}{2} = \frac{9 + 25 - 49}{2} = \frac{-15}{2} = -7{,}5.$$

**Étape 3 — Interpréter le signe.** 
Le produit scalaire est strictement négatif : l'angle $\widehat{BAC}$ est obtus. C'est cohérent avec le côté $BC = 7$, le plus grand des trois côtés, opposé à l'angle le plus grand. La valeur exacte est $-7{,}5$.

> **Conclusion.** Le produit scalaire vaut $\boxed{-7.5}$.`,
    r`**Étape 1 — Reconnaître que seules des normes sont connues.** 
On connaît $\|\vec{u}\|$, $\|\vec{v}\|$ et $\|\vec{u}+\vec{v}\|$, mais ni coordonnées ni angle. La formule des normes permet d'isoler $\vec{u}\cdot\vec{v}$ :
$$\|\vec{u}+\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\,\vec{u}\cdot\vec{v}.$$

**Étape 2 — Remplacer et résoudre.** 
$$8^2 = 4^2 + 6^2 + 2\,\vec{u}\cdot\vec{v}, \qquad 64 = 16 + 36 + 2\,\vec{u}\cdot\vec{v}.$$
Donc $64 = 52 + 2\,\vec{u}\cdot\vec{v}$, soit $2\,\vec{u}\cdot\vec{v} = 12$ et :
$$\vec{u}\cdot\vec{v} = 6.$$

**Étape 3 — Éliminer les autres propositions.** 
$12$ est la valeur de $2\,\vec{u}\cdot\vec{v}$ et non celle de $\vec{u}\cdot\vec{v}$ ; $14$ ne correspond pas au calcul ; $-6$ a le mauvais signe. Seule la proposition D donne $6$.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Décomposer $\overrightarrow{AC}$.** 
Dans le rectangle $ABCD$, la relation de Chasles donne $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{AD}$. Ainsi :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \overrightarrow{AB}\cdot(\overrightarrow{AB}+\overrightarrow{AD}) = AB^2 + \overrightarrow{AB}\cdot\overrightarrow{AD}.$$

**Étape 2 — Exploiter l'angle droit du rectangle.** 
Les côtés $(AB)$ et $(AD)$ sont perpendiculaires, donc $\overrightarrow{AB}\cdot\overrightarrow{AD} = 0$. Avec $AB = 6$ :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 6^2 + 0 = 36.$$

**Étape 3 — Interpréter par la projection.** 
Le projeté orthogonal de $C$ sur $(AB)$ est $B$, donc le produit scalaire vaut aussi $AB \times AB = 6 \times 6 = 36$. Les deux méthodes donnent le même résultat.

> **Conclusion.** Le produit scalaire vaut $\boxed{36}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
Si les trois longueurs $AB$, $AC$ et $BC$ sont connues, la formule d'Al-Kashi donne :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{AB^2+AC^2-BC^2}{2}.$$
La proposition A est vraie.

**Étape 2 — Éliminer B et vérifier C.** 
- B : sans coordonnées, la formule $xx'+yy'$ ne s'applique pas ; de plus elle exige un repère orthonormé. B est fausse.
- C : si $H$ est le projeté orthogonal de $B$ sur $(AC)$, alors $\overrightarrow{AB}\cdot\overrightarrow{AC} = \overrightarrow{AH}\cdot\overrightarrow{AC} = \overline{AH} \times \overline{AC}$, produit de longueurs algébriques. C est vraie.

**Étape 3 — Éliminer D.** 
La formule $\|\vec{u}\|\|\vec{v}\|\cos(\vec{u},\vec{v})$ exige la donnée de l'angle (ou son cosinus) ; avec les seules longueurs, elle ne permet pas de conclure directement. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si seules les trois longueurs d'un triangle sont connues, la formule d'Al-Kashi permet de calculer un produit scalaire. » et la proposition C : « Quand un projeté orthogonal apparaît dans la figure, le produit scalaire se calcule par un produit de longueurs algébriques. ».`,
    r`**Étape 1 — Choisir la formule des normes.** 
On ne connaît ni coordonnées ni angle, mais on connaît les normes de $\vec{u}$, $\vec{v}$ et du produit scalaire. On développe donc :
$$\|\vec{u}-\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,\vec{u}\cdot\vec{v}.$$

**Étape 2 — Calculer le carré de la norme.** 
$$\|\vec{u}-\vec{v}\|^2 = 2^2 + 5^2 - 2 \times 4 = 4 + 25 - 8 = 21.$$

**Étape 3 — Prendre la racine et éliminer les autres propositions.** 
Une norme est positive, donc $\|\vec{u}-\vec{v}\| = \sqrt{21}$. $21$ est le carré de la norme et non la norme ; $\sqrt{29}$ et $\sqrt{33}$ correspondent à des erreurs de signe ou de calcul. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{21}$ ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.** 
$\overrightarrow{AB} = (3-(-1)\,;\,5-2) = (4\,;\,3)$ et $\overrightarrow{AC} = (2-(-1)\,;\,0-2) = (3\,;\,-2)$.

**Étape 2 — Appliquer la formule des coordonnées.** 
Le repère est orthonormé, donc :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 4 \times 3 + 3 \times (-2) = 12 - 6 = 6.$$

**Étape 3 — Contrôler le signe.** 
Le résultat est positif : l'angle $\widehat{BAC}$ est aigu. C'est cohérent avec les coordonnées, les deux vecteurs pointant vers la droite. Le produit scalaire vaut bien $6$.

> **Conclusion.** Le produit scalaire vaut $\boxed{6}$.`,
    r`**Étape 1 — Utiliser le théorème de la médiane.** 
Pour $I$ milieu de $[BC]$ :
$$AB^2 + AC^2 = 2\,AI^2 + \frac{BC^2}{2}.$$

**Étape 2 — Remplacer les données.** 
Avec $AB = 6$, $AC = 8$ et $AI = 5$ :
$$6^2 + 8^2 = 2 \times 5^2 + \frac{BC^2}{2}, \qquad 36 + 64 = 50 + \frac{BC^2}{2}.$$
Ainsi $100 = 50 + \frac{BC^2}{2}$, donc $\frac{BC^2}{2} = 50$ et $BC^2 = 100$.

**Étape 3 — Vérifier et éliminer les autres propositions.** 
On en déduit $BC = 10$ : le triangle de côtés $6$, $8$, $10$ est rectangle en $A$ (réciproque de Pythagore), et la médiane relative à l'hypoténuse vaut bien $5$. $50$ est la moitié de $BC^2$, $10$ est $BC$ et $64$ est $AC^2$. Seule la proposition B donne $BC^2 = 100$.

> **Conclusion.** La bonne réponse est la proposition B : « $100$ ».`,
    r`**Étape 1 — Écrire le produit scalaire en fonction de $m$.** 
Dans le repère orthonormé :
$$\vec{u}\cdot\vec{v} = 3 \times 2 + m \times (-1) = 6 - m.$$

**Étape 2 — Résoudre l'équation.** 
On veut $\vec{u}\cdot\vec{v} = 5$, donc :
$$6 - m = 5 \iff m = 1.$$

**Étape 3 — Vérifier.** 
Pour $m = 1$, $\vec{u}(3\,;\,1)$ et $\vec{v}(2\,;\,-1)$, d'où $\vec{u}\cdot\vec{v} = 3 \times 2 + 1 \times (-1) = 6 - 1 = 5$. La valeur $m = 1$ est bien la solution.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : si $BC^2 = AB^2 + AC^2$, la réciproque du théorème de Pythagore donne un triangle rectangle en $A$, sommet opposé à l'hypoténuse $[BC]$. A est vraie.
- B : $\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC}$. Le produit est nul avec $AB \neq 0$ et $AC \neq 0$ si et seulement si $\cos\widehat{BAC} = 0$, donc $\widehat{BAC} = 90^\circ$. B est vraie.

**Étape 2 — Vérifier la proposition C.** 
Si $\overrightarrow{AB}\cdot\overrightarrow{AC} < 0$, alors $\cos\widehat{BAC} < 0$ puisque les normes sont positives. Un angle de triangle dont le cosinus est négatif est obtus. C est vraie.

**Étape 3 — Éliminer la proposition D.** 
L'égalité $\|\vec{u}+\vec{v}\| = \|\vec{u}\| + \|\vec{v}\|$ est le cas d'égalité de l'inégalité triangulaire : elle a lieu lorsque $\vec{u}$ et $\vec{v}$ sont colinéaires de même sens, et non de sens contraire. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un triangle dont les côtés vérifient $BC^2 = AB^2 + AC^2$ est rectangle en $A$. », la proposition B : « Si $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$, alors le triangle $ABC$ est rectangle en $A$. » et la proposition C : « Si $\overrightarrow{AB}\cdot\overrightarrow{AC} < 0$, alors l'angle $\widehat{BAC}$ est obtus. ».`,
    r`**Étape 1 — Calculer le cosinus de l'angle.** 
Dans le triangle $ABC$, le côté $BC$ est opposé à l'angle $\widehat{BAC}$. La formule d'Al-Kashi donne :
$$BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat{BAC}.$$
On isole le cosinus :
$$\cos\widehat{BAC} = \frac{AB^2+AC^2-BC^2}{2 \times AB \times AC}.$$

**Étape 2 — Remplacer les longueurs.** 
On a $BC^2 = (2\sqrt{19})^2 = 4 \times 19 = 76$, donc :
$$\cos\widehat{BAC} = \frac{4^2 + 6^2 - 76}{2 \times 4 \times 6} = \frac{16 + 36 - 76}{48} = \frac{-24}{48} = -\frac12.$$

**Étape 3 — Déterminer l'angle et éliminer les autres propositions.** 
Dans $[0\,;\,\pi]$, l'unique angle dont le cosinus vaut $-\frac12$ est $\frac{2\pi}{3}$. Les propositions $\frac{\pi}{3}$ et $\frac{\pi}{6}$ donnent un cosinus positif, $\frac{\pi}{2}$ donne $0$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{2\pi}{3}$ ».`,
    r`**Étape 1 — Calculer les vecteurs et les données de la projection.** 
$\overrightarrow{BC} = (2-4\,;\,5-1) = (-2\,;\,4)$, donc $BC^2 = (-2)^2+4^2 = 20$. De plus $\overrightarrow{BA} = (1-4\,;\,2-1) = (-3\,;\,1)$, donc $BA^2 = 9+1 = 10$ et :
$$\overrightarrow{BA}\cdot\overrightarrow{BC} = (-3)\times(-2) + 1 \times 4 = 6 + 4 = 10.$$

**Étape 2 — Utiliser la projection orthogonale.** 
Le point $H$ est le projeté orthogonal de $A$ sur $(BC)$. Le carré de la composante de $\overrightarrow{BA}$ selon $(BC)$ vaut :
$$\frac{(\overrightarrow{BA}\cdot\overrightarrow{BC})^2}{BC^2} = \frac{10^2}{20} = \frac{100}{20} = 5.$$

**Étape 3 — En déduire $AH^2$ par Pythagore.** 
Dans le triangle rectangle $ABH$ :
$$AH^2 = BA^2 - \frac{(\overrightarrow{BA}\cdot\overrightarrow{BC})^2}{BC^2} = 10 - 5 = 5.$$
La distance $AH$ vaut donc $\sqrt5$ ; son carré est bien $5$.

> **Conclusion.** On a $AH^2 = \boxed{5}$.`,
    r`**Étape 1 — Décomposer $\overrightarrow{BC}$ avec un point connu du triangle.** 
La relation de Chasles donne $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$. Donc :
$$\overrightarrow{AB}\cdot\overrightarrow{BC} = \overrightarrow{AB}\cdot(\overrightarrow{AC}-\overrightarrow{AB}) = \overrightarrow{AB}\cdot\overrightarrow{AC} - \|\overrightarrow{AB}\|^2.$$

**Étape 2 — Exploiter l'angle droit en $A$.** 
Le triangle est rectangle en $A$, donc $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$. Ainsi :
$$\overrightarrow{AB}\cdot\overrightarrow{BC} = 0 - AB^2 = -3^2 = -9.$$

**Étape 3 — Vérifier par les coordonnées et éliminer les autres propositions.** 
En prenant $A(0\,;\,0)$, $B(3\,;\,0)$ et $C(0\,;\,4)$, on a $\overrightarrow{AB}(3\,;\,0)$ et $\overrightarrow{BC}(-3\,;\,4)$, d'où $3 \times (-3) + 0 \times 4 = -9$. $9$ est l'opposé, $0$ confond avec $\overrightarrow{AB}\cdot\overrightarrow{AC}$ et $-12$ ne correspond pas au calcul. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-9$ ».`,
    r`**Étape 1 — Trouver $\vec{u}\cdot\vec{v}$ à partir de la somme.** 
On développe :
$$\|\vec{u}+\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\,\vec{u}\cdot\vec{v}.$$
Avec $\|\vec{u}\| = 1$, $\|\vec{v}\| = 2$ et $\|\vec{u}+\vec{v}\| = \sqrt7$ :
$$7 = 1 + 4 + 2\,\vec{u}\cdot\vec{v} \implies 2\,\vec{u}\cdot\vec{v} = 2 \implies \vec{u}\cdot\vec{v} = 1.$$

**Étape 2 — Utiliser la différence.** 
De même :
$$\|\vec{u}-\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,\vec{u}\cdot\vec{v} = 1 + 4 - 2 \times 1 = 3.$$

**Étape 3 — Vérifier la cohérence.** 
On obtient $\|\vec{u}-\vec{v}\| = \sqrt3$, valeur positive cohérente. Le résultat demandé est le carré, égal à $3$.

> **Conclusion.** On a $\|\vec{u}-\vec{v}\|^2 = \boxed{3}$.`,
    r`**Étape 1 — Calculer les vecteurs et leurs longueurs.** 
Dans le repère orthonormé :
$$\overrightarrow{AB}(3-2\,;\,4-1) = (1\,;\,3), \qquad \overrightarrow{AC}(-1-2\,;\,2-1) = (-3\,;\,1).$$
Ainsi $AB^2 = 1^2+3^2 = 10$ et $AC^2 = (-3)^2+1^2 = 10$, donc $AB = AC = \sqrt{10}$ : le triangle est isocèle en $A$.

**Étape 2 — Tester l'angle droit en $A$.** 
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 1 \times (-3) + 3 \times 1 = -3 + 3 = 0.$$
Les droites $(AB)$ et $(AC)$ sont perpendiculaires : le triangle est rectangle en $A$.

**Étape 3 — Éliminer les autres propositions.** 
Le triangle n'est ni équilatéral (car $BC = \sqrt{(-4)^2+(-2)^2} = \sqrt{20} \neq \sqrt{10}$), ni isocèle en $B$, ni rectangle en $B$ puisque l'angle droit est en $A$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Le triangle est rectangle isocèle en $A$. ».`,
    r`**Étape 1 — Écrire les vecteurs et vérifier A et B.** 
$\overrightarrow{AB}(4\,;\,2)$, $\overrightarrow{AC}(2\,;\,4)$ et $\overrightarrow{BC}(-2\,;\,2)$.
- A : $AB^2 = 4^2+2^2 = 20$ et $AC^2 = 2^2+4^2 = 20$, donc $AB = AC = \sqrt{20}$. A est vraie.
- B : $\overrightarrow{AB}\cdot\overrightarrow{AC} = 4 \times 2 + 2 \times 4 = 8 + 8 = 16$. B est vraie.

**Étape 2 — Éliminer C.** 
Le triangle serait rectangle en $A$ si $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$. Or ce produit vaut $16 \neq 0$. C est fausse.

**Étape 3 — Vérifier D.** 
$\overrightarrow{BA}(-4\,;\,-2)$ et $\overrightarrow{BC}(-2\,;\,2)$, donc :
$$\overrightarrow{BA}\cdot\overrightarrow{BC} = (-4)\times(-2) + (-2)\times 2 = 8 - 4 = 4.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB = AC$ », la proposition B : « $\overrightarrow{AB}\cdot\overrightarrow{AC} = 16$ » et la proposition D : « $\overrightarrow{BA}\cdot\overrightarrow{BC} = 4$ ».`,
    r`**Étape 1 — Calculer $BC^2$ avec le produit scalaire donné.** 
Dans le triangle $ABC$, $BC$ est opposé à l'angle $\widehat{BAC}$ :
$$BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC} = 2^2 + 3^2 - 2 \times 4 = 4 + 9 - 8 = 5.$$

**Étape 2 — Appliquer le théorème de la médiane.** 
$M$ est le milieu de $[BC]$, donc :
$$AB^2 + AC^2 = 2\,AM^2 + \frac{BC^2}{2}, \qquad \text{soit} \qquad AM^2 = \frac{AB^2+AC^2}{2} - \frac{BC^2}{4}.$$
En remplaçant :
$$AM^2 = \frac{4+9}{2} - \frac{5}{4} = \frac{13}{2} - \frac{5}{4} = \frac{26}{4} - \frac{5}{4} = \frac{21}{4} = 5{,}25.$$

**Étape 3 — Vérifier la cohérence.** 
$BC^2 = 5$ donne $BC = \sqrt5 \approx 2{,}24$, compatible avec $AB=2$ et $AC=3$. La médiane mesure $\frac{\sqrt{21}}{2}$, dont le carré est bien $5{,}25$.

> **Conclusion.** On a $AM^2 = \boxed{5.25}$.`,
    r`**Étape 1 — Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$.** 
Dans le triangle $ABC$, le côté $BC$ est opposé à l'angle $\widehat{BAC}$, donc :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{AB^2+AC^2-BC^2}{2} = \frac{4^2+5^2-6^2}{2} = \frac{16+25-36}{2} = \frac{5}{2}.$$

**Étape 2 — Projeter $B$ sur $(AC)$.** 
Le point $H$ est le projeté orthogonal de $B$ sur $(AC)$. Ainsi $\overrightarrow{AH}$ est la projection de $\overrightarrow{AB}$ sur $\overrightarrow{AC}$, et :
$$AH = \frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AC} = \frac{5/2}{5} = \frac12.$$
Comme $0 \le \frac12 \le 5$, le point $H$ appartient au segment $[AC]$.

**Étape 3 — Calculer $HC$ et éliminer les autres propositions.** 
$$HC = AC - AH = 5 - \frac12 = \frac{10}{2} - \frac12 = \frac92.$$
$\frac12$ est $AH$, $\frac52$ est le produit scalaire et $3$ ne correspond pas au calcul. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac92$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : $BC^2 = AB^2+AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC} = 16+25-20 = 21$. A est vraie.
- B : $\cos\widehat{BAC} = \frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AB \times AC} = \frac{10}{4 \times 5} = \frac{10}{20} = \frac12$. Dans $[0\,;\,\pi]$, cela donne $\widehat{BAC} = \frac{\pi}{3} = 60^\circ$. B est vraie.

**Étape 2 — Éliminer C.** 
Le triangle serait rectangle en $A$ si $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$. Or ce produit vaut $10 \neq 0$. C est fausse.

**Étape 3 — Éliminer D.** 
Avec $I$ milieu de $[BC]$, le théorème de la médiane donne :
$$AI^2 = \frac{AB^2+AC^2}{2} - \frac{BC^2}{4} = \frac{16+25}{2} - \frac{21}{4} = \frac{41}{2} - \frac{21}{4} = \frac{82-21}{4} = \frac{61}{4}.$$
La valeur $\frac{21}{4}$ est donc fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $BC^2 = 21$ » et la proposition B : « L'angle $\widehat{BAC}$ mesure $60^\circ$. ».`,
    r`**Étape 1 — Développer $g(t)$.** 
En utilisant la bilinéarité du produit scalaire :
$$g(t) = \|\vec{u}+t\vec{v}\|^2 = \|\vec{u}\|^2 + 2t\,\vec{u}\cdot\vec{v} + t^2\|\vec{v}\|^2.$$
Avec $\|\vec{u}\| = 2$, $\|\vec{v}\| = 3$ et $\vec{u}\cdot\vec{v} = -3$ :
$$g(t) = 4 + 2t \times (-3) + 9t^2 = 9t^2 - 6t + 4.$$

**Étape 2 — Reconnaître une forme canonique.** 
On factorise par $9$ :
$$g(t) = 9\left(t^2 - \frac23 t\right) + 4 = 9\left[\left(t-\frac13\right)^2 - \frac19\right] + 4 = 9\left(t-\frac13\right)^2 - 1 + 4.$$
Ainsi :
$$g(t) = 9\left(t-\frac13\right)^2 + 3.$$

**Étape 3 — Conclure.** 
Le terme $9\left(t-\frac13\right)^2$ est positif ou nul, et s'annule pour $t = \frac13$. La valeur minimale de $g(t)$ est donc $3$, atteinte en $t = \frac13$. On contrôle : $g\left(\frac13\right) = 1 - 2 + 4 = 3$.

> **Conclusion.** La valeur minimale de $g(t)$ est $\boxed{3}$.`,
  ],
  "1re-produit-scalaire-p9-s0": [
    r`**Étape 1 — Utiliser la définition par l'angle.** 
Pour deux vecteurs non nuls :
$$\vec{u}\cdot\vec{v} = \|\vec{u}\|\,\|\vec{v}\|\cos(\vec{u},\vec{v}).$$
Ici $\|\vec{u}\|\,\|\vec{v}\| = 2 \times 3 = 6$, donc :
$$\cos(\vec{u},\vec{v}) = \frac{\vec{u}\cdot\vec{v}}{\|\vec{u}\|\,\|\vec{v}\|} = \frac{-3}{6} = -\frac12.$$

**Étape 2 — Identifier l'angle.** 
Dans $[0\,;\,\pi]$, le cosinus $-\frac12$ correspond à un angle de $\frac{2\pi}{3}$, soit $120^\circ$. Cet angle est obtus.

**Étape 3 — Éliminer les autres propositions.** 
A est fausse : un produit scalaire peut être négatif, c'est le cas lorsque l'angle est obtus. C serait vrai si le produit était nul, pas égal à $-3$. D est faux car le cosinus est négatif, donc l'angle n'est pas aigu. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « L'angle entre $\vec{u}$ et $\vec{v}$ est obtus. ».`,
    r`**Étape 1 — Rappeler la formule complète.** 
$$\vec{u}\cdot\vec{v} = \|\vec{u}\|\,\|\vec{v}\|\cos(\vec{u},\vec{v}).$$
L'élève a seulement multiplié les normes : il a oublié le facteur $\cos 60^\circ$.

**Étape 2 — Calculer la valeur correcte.** 
Avec $\|\vec{u}\| = 3$, $\|\vec{v}\| = 5$ et $\cos 60^\circ = \frac12$ :
$$\vec{u}\cdot\vec{v} = 3 \times 5 \times \frac12 = 15 \times \frac12 = 7{,}5.$$

**Étape 3 — Interpréter l'erreur.** 
La valeur $15$ serait obtenue pour un angle nul (vecteurs de même sens), pas pour un angle de $60^\circ$. Le produit scalaire est bien strictement inférieur au produit des normes.

> **Conclusion.** La valeur correcte est $\boxed{7.5}$.`,
    r`**Étape 1 — Énoncer la condition d'utilisation.** 
La formule $\vec{u}\cdot\vec{v} = xx' + yy'$ s'obtient en développant le produit scalaire dans un repère orthonormé. Elle exige que les vecteurs de base soient unitaires et orthogonaux : le repère doit être orthonormé.

**Étape 2 — Écarter les autres conditions.** 
Un repère seulement orthogonal ne suffit pas si les vecteurs de base n'ont pas la même norme $1$ : la formule serait alors $xx'\|\vec{i}\|^2 + yy'\|\vec{j}\|^2$. La colinéarité ou l'égalité des normes de $\vec{u}$ et $\vec{v}$ ne rendent pas la formule valable dans un repère quelconque.

**Étape 3 — Conclure.** 
Seule la proposition A donne la condition nécessaire et suffisante.

> **Conclusion.** La bonne réponse est la proposition A : « le repère soit orthonormé. ».`,
    r`**Étape 1 — Développer la norme au carré.** 
$$\|\vec{u}+\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\,\vec{u}\cdot\vec{v} = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\,\|\vec{u}\|\,\|\vec{v}\|\cos(\vec{u},\vec{v}).$$

**Étape 2 — Remplacer les données.** 
Avec $\|\vec{u}\| = 3$, $\|\vec{v}\| = 4$ et $\cos 120^\circ = -\frac12$ :
$$\|\vec{u}+\vec{v}\|^2 = 9 + 16 + 2 \times 3 \times 4 \times \left(-\frac12\right) = 25 - 12 = 13.$$

**Étape 3 — Interpréter l'erreur à éviter.** 
L'écriture $\|\vec{u}+\vec{v}\| = \|\vec{u}\|+\|\vec{v}\| = 7$ est fausse en général ; elle donnerait $49$ pour le carré. Ici les vecteurs forment un angle obtus, donc leur somme est plus courte : $\|\vec{u}+\vec{v}\| = \sqrt{13}$.

> **Conclusion.** On a $\|\vec{u}+\vec{v}\|^2 = \boxed{13}$.`,
    r`**Étape 1 — Vérifier A et C.** 
- A : en développant, $\|\vec{u}+\vec{v}\|^2 = (\vec{u}+\vec{v})\cdot(\vec{u}+\vec{v}) = \|\vec{u}\|^2 + 2\vec{u}\cdot\vec{v} + \|\vec{v}\|^2$. A est correcte.
- C : de même, $\|\vec{u}-\vec{v}\|^2 = \|\vec{u}\|^2 - 2\vec{u}\cdot\vec{v} + \|\vec{v}\|^2$. C est correcte.

**Étape 2 — Éliminer B.** 
L'égalité $\|\vec{u}+\vec{v}\| = \|\vec{u}\|+\|\vec{v}\|$ n'est vraie que si $\vec{u}$ et $\vec{v}$ sont colinéaires de même sens ; elle est fausse en général (par exemple pour deux vecteurs perpendiculaires de normes $1$, on aurait $1 = 2$). B est fausse.

**Étape 3 — Éliminer D.** 
$\vec{u}\cdot\vec{v} = \|\vec{u}\|\|\vec{v}\|$ n'est vrai que si $\cos(\vec{u},\vec{v}) = 1$. Pour des vecteurs orthogonaux, le produit scalaire est $0$ et non $\|\vec{u}\|\|\vec{v}\|$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\|\vec{u}+\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\,\vec{u}\cdot\vec{v}$ » et la proposition C : « $\|\vec{u}-\vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,\vec{u}\cdot\vec{v}$ ».`,
    r`**Étape 1 — Calculer le produit scalaire des vecteurs directeurs.** 
$\vec{u}\cdot\vec{v} = 1 \times (-1) + 0 \times 1 = -1$. De plus $\|\vec{u}\| = 1$ et $\|\vec{v}\| = \sqrt{(-1)^2+1^2} = \sqrt2$.

**Étape 2 — Utiliser la valeur absolue pour l'angle entre droites.** 
L'angle $\theta$ entre deux droites appartient à $[0\,;\,\frac{\pi}{2}]$ et :
$$\cos\theta = \frac{|\vec{u}\cdot\vec{v}|}{\|\vec{u}\|\,\|\vec{v}\|} = \frac{|-1|}{1 \times \sqrt2} = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}.$$

**Étape 3 — Identifier l'angle et éliminer les autres propositions.** 
Dans $[0\,;\,\frac{\pi}{2}]$, $\cos\theta = \frac{\sqrt2}{2}$ donne $\theta = \frac{\pi}{4}$. L'angle $\frac{3\pi}{4}$ est l'angle entre les vecteurs orientés $\vec{u}$ et $\vec{v}$, car il est obtus et ne peut pas être l'angle entre deux droites. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Écrire la formule pour l'angle entre deux droites.** 
Si $\theta$ est l'angle entre deux droites de vecteurs directeurs $\vec{u}$ et $\vec{v}$, alors $\theta \in [0\,;\,\frac{\pi}{2}]$ et :
$$\cos\theta = \frac{|\vec{u}\cdot\vec{v}|}{\|\vec{u}\|\,\|\vec{v}\|}.$$

**Étape 2 — Calculer.** 
Avec $\vec{u}\cdot\vec{v} = -3$ et $\|\vec{u}\|\|\vec{v}\| = 5$ :
$$\cos\theta = \frac{|-3|}{5} = \frac35 = 0{,}6.$$

**Étape 3 — Interpréter l'erreur.** 
L'élève a conservé le signe négatif, ce qui fournit le cosinus de l'angle entre les vecteurs orientés, obtus, et non l'angle aigu entre les droites. La valeur correcte est positive.

> **Conclusion.** Le cosinus de l'angle entre les droites vaut $\boxed{0.6}$.`,
    r`**Étape 1 — Identifier le côté et l'angle opposés.** 
Dans le triangle $ABC$, le côté $AB$ est opposé au sommet $C$, donc à l'angle $\widehat{C}$. La formule d'Al-Kashi adaptée est :
$$AB^2 = AC^2 + BC^2 - 2\,AC \times BC \times \cos\widehat{C}.$$

**Étape 2 — Comparer avec les propositions.** 
La proposition B est exactement cette formule. La proposition A utilise $\cos\widehat{A}$, qui est associé au côté $BC$ et non à $AB$. La proposition C est incohérente : elle contient $AB^2$ des deux côtés et utilise l'angle $\widehat{B}$.

**Étape 3 — Éliminer la proposition D.** 
Dans la formule d'Al-Kashi, le terme en cosinus est précédé d'un signe moins. La proposition D, avec un signe plus, est incorrecte (elle correspondrait à un angle supplémentaire). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $AB^2 = AC^2 + BC^2 - 2\,AC \times BC \times \cos\widehat{C}$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.** 
$$x^2-6x+y^2+4y-3 = 0 \iff (x-3)^2-9+(y+2)^2-4-3 = 0.$$
En regroupant les constantes :
$$(x-3)^2+(y+2)^2 = 9+4+3 = 16.$$

**Étape 2 — Lire le centre et le rayon.** 
On reconnaît la forme $(x-a)^2+(y-b)^2 = r^2$ avec $a = 3$, $b = -2$ et $r^2 = 16$. Le centre est donc $(3\,;\,-2)$ — les signes sont bien ceux de $x-3$ et $y+2$ — et le rayon vaut $r = \sqrt{16} = 4$.

**Étape 3 — Éviter la confusion rayon/rayon au carré.** 
La valeur $16$ est le rayon au carré, pas le rayon : c'est précisément le piège. Le rayon du cercle est $4$.

> **Conclusion.** Le rayon du cercle vaut $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
L'équation $(x-2)^2+(y+3)^2=5$ est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $r^2 = 5$ : c'est un cercle de centre $(2\,;\,-3)$ et de rayon $\sqrt5$. A est vraie.

**Étape 2 — Vérifier la proposition B.** 
En complétant les carrés :
$$x^2-6x+y^2+4y+9 = (x-3)^2-9+(y+2)^2-4+9 = (x-3)^2+(y+2)^2-4.$$
L'équation devient donc $(x-3)^2+(y+2)^2=4$, cercle de centre $(3\,;\,-2)$ et de rayon $2$. B est vraie.

**Étape 3 — Vérifier C et éliminer D.** 
- C : $x^2+4x+y^2-6y = (x+2)^2-4+(y-3)^2-9$, donc l'équation est $(x+2)^2+(y-3)^2=13$, centre $(-2\,;\,3)$. C est vraie.
- D : selon la valeur de $k$ et de $AB$, l'ensemble $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$ peut être vide ou réduit à un point ; ce n'est pas toujours un cercle. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $(x-2)^2+(y+3)^2=5$ représente un cercle de rayon $\sqrt5$. », la proposition B : « Le cercle d'équation $x^2+y^2-6x+4y+9=0$ a pour centre $(3\,;\,-2)$. » et la proposition C : « Le centre du cercle d'équation $x^2+y^2+4x-6y=0$ est $(-2\,;\,3)$. ».`,
    r`**Étape 1 — Calculer le produit scalaire des vecteurs de base.** 
Dans ce repère non orthonormé, on ne peut pas écrire $\vec{u}\cdot\vec{v} = 1 \times 2 + 1 \times 0$. Il faut développer :
$$\vec{i}\cdot\vec{i} = \|\vec{i}\|^2 = 4, \qquad \vec{j}\cdot\vec{j} = \|\vec{j}\|^2 = 1,$$
$$\vec{i}\cdot\vec{j} = \|\vec{i}\|\,\|\vec{j}\|\cos\frac{\pi}{3} = 2 \times 1 \times \frac12 = 1.$$

**Étape 2 — Développer le produit scalaire.** 
$$\vec{u}\cdot\vec{v} = (\vec{i}+\vec{j})\cdot(2\vec{i}) = 2\,\vec{i}\cdot\vec{i} + 2\,\vec{j}\cdot\vec{i} = 2 \times 4 + 2 \times 1 = 8+2 = 10.$$

**Étape 3 — Interpréter les autres valeurs.** 
$2$ est le résultat du calcul erroné par les coordonnées $xx'+yy'$ ; $6$ et $8$ ne correspondent pas au développement complet. Seule la proposition D donne $10$.

> **Conclusion.** La bonne réponse est la proposition D : « $10$ ».`,
    r`**Étape 1 — Localiser l'angle droit.** 
$\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$ signifie que les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux. Les deux côtés perpendiculaires se rencontrent en $A$ : le triangle est rectangle en $A$, et non en $B$.

**Étape 2 — Appliquer le théorème de Pythagore.** 
L'hypoténuse est le côté opposé au sommet $A$, c'est-à-dire $BC$. Donc :
$$BC^2 = AB^2 + AC^2 = 5^2 + 12^2 = 25 + 144 = 169.$$
Ainsi $BC = 13$.

**Étape 3 — Repérer l'erreur du mauvais sommet.** 
Si le triangle était rectangle en $B$, on aurait $AC^2 = AB^2+BC^2$, soit $BC^2 = 144-25 = 119$. Ce n'est pas la configuration donnée : le produit scalaire nul porte sur les côtés issus de $A$. La valeur correcte est $169$.

> **Conclusion.** On a $BC^2 = \boxed{169}$.`,
    r`**Étape 1 — Utiliser la formule de l'ensemble de points.** 
Pour $I$ milieu de $[AB]$ :
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}.$$
Ici $AB = 8$, donc $\frac{AB^2}{4} = \frac{64}{4} = 16$, et la condition s'écrit :
$$MI^2 - 16 = -7 \iff MI^2 = 16 - 7 = 9.$$

**Étape 2 — Reconnaître un cercle.** 
L'ensemble des points $M$ tels que $MI^2 = 9$, c'est-à-dire $MI = 3$, est le cercle de centre $I$ et de rayon $3$. Comme $9 > 0$, ce n'est ni l'ensemble vide ni un point.

**Étape 3 — Éliminer les autres propositions.** 
L'erreur de signe $MI^2 = -7-16 = -23$ conduit à l'ensemble vide et à la valeur $\sqrt{23}$ de la proposition D. A et B correspondent respectivement à $k < -16$ et $k = -16$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « le cercle de centre $I$ et de rayon $3$. ».`,
    r`**Étape 1 — Écrire la formule d'Al-Kashi.** 
Dans le triangle $ABC$, le côté $BC$ est opposé à l'angle $\widehat{BAC}$ :
$$BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat{BAC}.$$

**Étape 2 — Remplacer avec le cosinus d'un angle obtus.** 
Ici $AB = 4$, $AC = 5$ et $\widehat{BAC} = 120^\circ$, donc $\cos 120^\circ = -\frac12$. Ainsi :
$$BC^2 = 4^2 + 5^2 - 2 \times 4 \times 5 \times \left(-\frac12\right) = 16+25+20 = 61.$$

**Étape 3 — Interpréter le signe.** 
Le cosinus négatif transforme le terme soustrait en terme positif : $BC^2$ est plus grand que $AB^2+AC^2 = 41$, ce qui est cohérent avec un angle obtus. La valeur $BC^2 = 61$ est donc correcte.

> **Conclusion.** On a $BC^2 = \boxed{61}$.`,
    r`**Étape 1 — Compléter les carrés pour chaque équation.** 
Pour $x^2+y^2-2x+4y+c = 0$ :
$$(x-1)^2-1 + (y+2)^2-4 + c = 0 \iff (x-1)^2+(y+2)^2 = 5-c.$$
L'ensemble est un cercle si et seulement si le second membre $5-c$ est strictement positif, c'est-à-dire $c < 5$.

**Étape 2 — Tester les quatre propositions.** 
- A : $c = 6$, second membre $-1 < 0$ : ensemble vide.
- B : $c = 5$, second membre $0$ : le point $(1\,;\,-2)$ seulement.
- C : $c = 4$, second membre $1 > 0$ : cercle de centre $(1\,;\,-2)$ et de rayon $1$.
- D : $c = 7$, second membre $-2 < 0$ : ensemble vide.

**Étape 3 — Conclure.** 
Seule la proposition C donne un second membre strictement positif ; c'est donc la seule équation qui représente un cercle.

> **Conclusion.** La bonne réponse est la proposition C : « $x^2+y^2-2x+4y+4=0$ ».`,
    r`**Étape 1 — Compléter les carrés en tenant compte du paramètre $m$.** 
$$x^2-2mx+y^2+4y+m^2+3 = (x-m)^2-m^2+(y+2)^2-4+m^2+3.$$
Les termes en $m^2$ s'annulent :
$$(x-m)^2+(y+2)^2-1 = 0 \iff (x-m)^2+(y+2)^2 = 1.$$

**Étape 2 — Identifier les cercles.** 
Pour tout réel $m$, cette équation est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a = m$, $b = -2$ et $r^2 = 1 > 0$. C'est donc toujours un cercle de centre $(m\,;\,-2)$ et de rayon $1$. Les propositions A, B (pour $m=0$) et C (pour $m=2$) sont vraies.

**Étape 3 — Éliminer D.** 
Comme le rayon vaut toujours $1$, l'ensemble n'est jamais vide, quelle que soit la valeur de $m$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $m$, $E_m$ est un cercle de rayon $1$. », la proposition B : « Pour $m = 0$, le centre de $E_0$ est $(0\,;\,-2)$. » et la proposition C : « Pour $m = 2$, une équation de $E_2$ est $(x-2)^2+(y+2)^2=1$. ».`,
    r`**Étape 1 — Exprimer l'ensemble avec le milieu $I$.** 
Soit $I$ le milieu de $[AB]$. Pour tout point $M$ :
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}.$$
Ici $A(1\,;\,1)$ et $B(5\,;\,3)$, donc $I(3\,;\,2)$ et :
$$AB^2 = (5-1)^2+(3-1)^2 = 16+4 = 20, \qquad \frac{AB^2}{4} = 5.$$
La condition devient $MI^2 - 5 = k$, soit $MI^2 = k+5$.

**Étape 2 — Traduire le passage par l'origine.** 
L'ensemble est un cercle de centre $I$ et de rayon $r = \sqrt{k+5}$ (avec $k+5 > 0$). Dire que ce cercle passe par $O$ signifie que $O$ appartient à l'ensemble, donc :
$$IO^2 = k+5.$$
Or $IO^2 = (3-0)^2+(2-0)^2 = 9+4 = 13$.

**Étape 3 — Résoudre.** 
$$k+5 = 13 \iff k = 8.$$
On a bien $k+5 = 13 > 0$ : le rayon vaut $\sqrt{13}$ et le cercle passe par $O$.

> **Conclusion.** La valeur de $k$ est $\boxed{8}$.`,
    r`**Étape 1 — Calculer le produit scalaire des vecteurs directeurs.** 
$$\vec{u}\cdot\vec{v} = 1 \times (-1) + 0 \times \sqrt3 = -1.$$
De plus $\|\vec{u}\| = 1$ et $\|\vec{v}\| = \sqrt{(-1)^2+(\sqrt3)^2} = \sqrt{1+3} = 2$.

**Étape 2 — Appliquer la formule avec valeur absolue.** 
L'angle $\theta$ entre les droites $d_1$ et $d_2$ appartient à $[0\,;\,\frac{\pi}{2}]$ :
$$\cos\theta = \frac{|\vec{u}\cdot\vec{v}|}{\|\vec{u}\|\,\|\vec{v}\|} = \frac{|-1|}{1 \times 2} = \frac12.$$
Ainsi $\theta = \frac{\pi}{3}$.

**Étape 3 — Éliminer les autres propositions.** 
Le cosinus signé $\frac{-1}{2}$ correspondrait à l'angle obtus $\frac{2\pi}{3}$ entre les vecteurs orientés $\vec{u}$ et $\vec{v}$, et non à l'angle aigu entre les droites. Les valeurs $\frac{\pi}{6}$ et $\frac{\pi}{2}$ ne donnent pas le bon cosinus. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.** 
Dans le triangle $ABC$, le côté $BC$ est opposé à l'angle $\widehat{A}$. La formule d'Al-Kashi s'écrit bien :
$$BC^2 = AB^2 + AC^2 - 2\,AB \times AC \times \cos\widehat{A}.$$
A est correcte.

**Étape 2 — Vérifier la proposition B.** 
En isolant le produit scalaire :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{AB^2+AC^2-BC^2}{2} = \frac{5^2+6^2-7^2}{2} = \frac{25+36-49}{2} = \frac{12}{2} = 6.$$
B est correcte.

**Étape 3 — Éliminer C et vérifier D.** 
- C : $\cos\widehat{BAC} = \frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AB \times AC} = \frac{6}{5 \times 6} = \frac15$, et non $-\frac15$. C est fausse.
- D : $\|\overrightarrow{AB}+\overrightarrow{AC}\|^2 = AB^2+AC^2+2\,\overrightarrow{AB}\cdot\overrightarrow{AC} = 25+36+2 \times 6 = 61+12 = 73$. D est correcte.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $BC^2 = AB^2+AC^2-2\,AB\times AC\times\cos\widehat{A}$ », la proposition B : « $\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{5^2+6^2-7^2}{2} = 6$ » et la proposition D : « $\|\overrightarrow{AB}+\overrightarrow{AC}\|^2 = 73$ ».`,
    r`**Étape 1 — Identifier le cercle défini par le produit scalaire nul.** 
Soit $I$ le milieu de $[AB]$. Pour tout point $M$ :
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}.$$
L'ensemble $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$ est donc le cercle de diamètre $[AB]$.

**Étape 2 — Calculer son centre et son rayon.** 
Le milieu de $A(-1\,;\,2)$ et $B(3\,;\,4)$ est :
$$I\left(\frac{-1+3}{2}\,;\,\frac{2+4}{2}\right) = (1\,;\,3).$$
De plus $AB^2 = (3-(-1))^2+(4-2)^2 = 16+4 = 20$, donc le rayon au carré vaut $\frac{AB^2}{4} = 5$. Le cercle a pour équation :
$$(x-1)^2+(y-3)^2 = 5.$$

**Étape 3 — Chercher les intersections avec l'axe des ordonnées.** 
Sur l'axe des ordonnées, $x = 0$. L'équation devient :
$$(0-1)^2+(y-3)^2 = 5 \iff 1+(y-3)^2 = 5 \iff (y-3)^2 = 4.$$
Ainsi $y-3 = 2$ ou $y-3 = -2$, d'où $y = 5$ ou $y = 1$. Les points d'intersection sont $(0\,;\,1)$ et $(0\,;\,5)$.

**Étape 4 — Calculer la distance.** 
La distance entre ces deux points est $|5-1| = 4$.

> **Conclusion.** La distance entre les deux points d'intersection est $\boxed{4}$.`,
  ],
  "1re-produit-scalaire-p10-s0": [
    r`**Étape 1 — Utiliser la distributivité.**
Le produit scalaire est linéaire à droite : $\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w$.

**Étape 2 — Remplacer par les valeurs.**
On obtient $\vec u\cdot(\vec v+\vec w)=2+(-3)=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$. On peut vérifier que la symétrie aurait permis le même calcul avec $(\vec v+\vec w)\cdot\vec u$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la définition algébrique.**
Dans un repère orthonormé, si $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$, alors $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Utiliser la commutativité du produit des réels.**
On a $xx'+yy'=x'x+y'y$, donc $\vec u\cdot\vec v=\vec v\cdot\vec u$. Le produit scalaire est symétrique.

**Étape 3 — Éliminer les distracteurs.**
A est fausse en général, C n'est vraie que pour des vecteurs orthogonaux et D n'est vraie qu'en cas de colinéarité de même sens. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\vec u\cdot\vec v=\vec v\cdot\vec u$ ».`,
    r`**Étape 1 — Exprimer le produit scalaire.**
On a $\vec u\cdot\vec u=\lVert\vec u\rVert^2$ par définition de la norme.

**Étape 2 — Utiliser la positivité d'un carré.**
Pour tout vecteur $\vec u$, $\lVert\vec u\rVert^2\ge 0$, donc $\vec u\cdot\vec u\ge 0$.

**Étape 3 — Conclure.**
La réponse est positive. L'égalité $\vec u\cdot\vec u=0$ n'a lieu que si $\vec u=\vec 0$.

> **Conclusion.** La réponse est « oui » : $\vec u\cdot\vec u\ge 0$ pour tout vecteur $\vec u$.`,
    r`**Étape 1 — Utiliser la définition de la norme.**
On sait que $\vec u\cdot\vec u=\lVert\vec u\rVert^2$.

**Étape 2 — Résoudre l'équation.**
L'hypothèse donne $\lVert\vec u\rVert^2=9$. Comme une norme est toujours positive ou nulle, on obtient $\lVert\vec u\rVert=\sqrt9=3$.

**Étape 3 — Éliminer les distracteurs.**
A est impossible car une norme est positive, B est la valeur du carré de la norme, D est le carré de $9$. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Comprendre « défini positif ».**
Une forme bilinéaire symétrique est positive si $\vec u\cdot\vec u\ge 0$ pour tout $\vec u$, et définie si $\vec u\cdot\vec u=0$ implique $\vec u=\vec 0$.

**Étape 2 — Identifier la proposition.**
La proposition D traduit exactement le caractère défini. A et B sont fausses, et C est l'implication contraire.

**Étape 3 — Vérifier la cohérence.**
Pour $\vec u=(x\,;\,y)$, $\vec u\cdot\vec u=x^2+y^2$. Si $x^2+y^2=0$, alors $x=y=0$, donc $\vec u=\vec 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $\vec u\cdot\vec u=0$ entraîne $\vec u=\vec 0$ ».`,
    r`**Étape 1 — Développer le produit.**
Par bilinéarité, $(\vec u+\vec v)\cdot(\vec u-\vec v)=\vec u\cdot\vec u-\vec u\cdot\vec v+\vec v\cdot\vec u-\vec v\cdot\vec v$.

**Étape 2 — Simplifier.**
Comme $\vec u\cdot\vec v=\vec v\cdot\vec u$, les termes croisés s'annulent : on obtient $\lVert\vec u\rVert^2-\lVert\vec v\rVert^2$.

**Étape 3 — Calculer.**
Avec $\lVert\vec u\rVert=2$ et $\lVert\vec v\rVert=3$, on trouve $4-9=-5$. Le produit scalaire $\vec u\cdot\vec v$ n'intervient pas.

> **Conclusion.** La valeur cherchée est $\boxed{-5}$.`,
    r`**Étape 1 — Développer par bilinéarité.**
On a $(\vec u+\lambda\vec w)\cdot\vec v=\vec u\cdot\vec v+(\lambda\vec w)\cdot\vec v$.

**Étape 2 — Sortir le scalaire.**
La linéarité à gauche par rapport au second vecteur donne $(\lambda\vec w)\cdot\vec v=\lambda(\vec w\cdot\vec v)$. Donc $(\vec u+\lambda\vec w)\cdot\vec v=\vec u\cdot\vec v+\lambda(\vec w\cdot\vec v)$.

**Étape 3 — Éliminer les distracteurs.**
B mélange les rôles de $\vec v$ et $\vec w$, C oublie le coefficient $\lambda$ et D factorise à tort. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(\vec u+\lambda\vec w)\cdot\vec v=\vec u\cdot\vec v+\lambda(\vec w\cdot\vec v)$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Deux vecteurs non nuls peuvent être orthogonaux. Par exemple, prenons $\vec u=(1\,;\,0)$ et $\vec v=(0\,;\,1)$.

**Étape 2 — Calculer le produit scalaire.**
On a $\vec u\cdot\vec v=1\times 0+0\times 1=0$, alors que $\vec u\ne\vec 0$ et $\vec v\ne\vec 0$.

**Étape 3 — Conclure.**
L'équivalence est donc fausse. La réponse est négative. L'orthogonalité ne se limite pas au cas où l'un des vecteurs est nul.

> **Conclusion.** La réponse est « non » : $\vec u\cdot\vec v=0$ n'implique pas que l'un des vecteurs soit nul.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la symétrie du produit scalaire : vraie. B est la positivité : vraie. C est le caractère défini : vraie.

**Étape 2 — Réfuter D.**
D est fausse : $\vec u\cdot\vec u=\lVert\vec u\rVert^2$ n'est pas nul pour tout vecteur. Par exemple, pour $\vec u=(1\,;\,0)$, $\vec u\cdot\vec u=1\ne 0$.

**Étape 3 — Conclure.**
Les propriétés A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u\cdot\vec v=\vec v\cdot\vec u$ pour tous vecteurs $\vec u$ et $\vec v$ », la proposition B : « $\vec u\cdot\vec u\ge 0$ pour tout vecteur $\vec u$ » et la proposition C : « $\vec u\cdot\vec u=0$ entraîne $\vec u=\vec 0$ ».`,
    r`**Étape 1 — Développer le carré.**
On a $\lVert\vec u+2\vec v\rVert^2=\lVert\vec u\rVert^2+4\vec u\cdot\vec v+4\lVert\vec v\rVert^2$.

**Étape 2 — Remplacer par les valeurs.**
Avec $\lVert\vec u\rVert=1$, $\lVert\vec v\rVert=1$ et $\vec u\cdot\vec v=0$, on obtient $1+4\times 0+4\times 1=5$.

**Étape 3 — Conclure.**
La valeur cherchée est $5$. On peut vérifier que les vecteurs $\vec u$ et $2\vec v$ sont orthogonaux, donc le théorème de Pythagore donne $1^2+2^2=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Développer le carré.**
Par bilinéarité, $\lVert2\vec u-\vec v\rVert^2=4\lVert\vec u\rVert^2-4\vec u\cdot\vec v+\lVert\vec v\rVert^2$.

**Étape 2 — Remplacer par les valeurs.**
On obtient $4\times 9-4\times(-1)+4=36+4+4=44$.

**Étape 3 — Conclure.**
La valeur cherchée est $44$. Le signe $-4\vec u\cdot\vec v$ devient positif car $\vec u\cdot\vec v=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{44}$.`,
    r`**Étape 1 — Développer le produit.**
On a $(\vec u+\vec v)\cdot(\vec u-\vec v)=\vec u\cdot\vec u-\vec u\cdot\vec v+\vec v\cdot\vec u-\vec v\cdot\vec v$.

**Étape 2 — Simplifier par symétrie.**
Les termes $-\vec u\cdot\vec v$ et $+\vec v\cdot\vec u$ s'annulent. Il reste $\lVert\vec u\rVert^2-\lVert\vec v\rVert^2$.

**Étape 3 — Éliminer les distracteurs.**
L'égalité est vraie pour tous vecteurs, sans condition d'orthogonalité ni d'égalité des normes. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « vraie pour tous vecteurs $\vec u$ et $\vec v$ ».`,
    r`**Étape 1 — Utiliser la bilinéarité.**
Le produit scalaire est linéaire à droite : $(\vec u+\vec v)\cdot\vec w=\vec u\cdot\vec w+\vec v\cdot\vec w$.

**Étape 2 — Vérifier par la formule analytique.**
Avec $\vec u(x\,;\,y)$, $\vec v(x'\,;\,y')$ et $\vec w(x''\,;\,y'')$, le membre de gauche vaut $(x+x')x''+(y+y')y''$, qui se développe en $xx''+x'x''+yy''+y'y''$.

**Étape 3 — Conclure.**
On retrouve bien $\vec u\cdot\vec w+\vec v\cdot\vec w$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $(\vec u+\vec v)\cdot\vec w=\vec u\cdot\vec w+\vec v\cdot\vec w$.`,
    r`**Étape 1 — Vérifier A.**
$\lVert\vec u+\vec v\rVert^2=1+4+2(-1)=3$ : vraie.

**Étape 2 — Vérifier B et C.**
$\lVert\vec u-\vec v\rVert^2=1+4-2(-1)=7\ne 3$ : B est fausse. $(\vec u+\vec v)\cdot(\vec u-\vec v)=\lVert\vec u\rVert^2-\lVert\vec v\rVert^2=1-4=-3$ : C est vraie.

**Étape 3 — Vérifier D.**
$\lVert2\vec u+\vec v\rVert^2=4\lVert\vec u\rVert^2+\lVert\vec v\rVert^2+4\vec u\cdot\vec v=4+4-4=4$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lVert\vec u+\vec v\rVert^2=3$ », la proposition C : « $(\vec u+\vec v)\cdot(\vec u-\vec v)=-3$ » et la proposition D : « $\lVert2\vec u+\vec v\rVert^2=4$ ».`,
    r`**Étape 1 — Développer $\lVert\vec u+\vec v\rVert^2$.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+\lVert\vec v\rVert^2+2\vec u\cdot\vec v$.

**Étape 2 — Isoler $\vec u\cdot\vec v$.**
L'hypothèse donne $3=1+4+2\vec u\cdot\vec v$, donc $2\vec u\cdot\vec v=-2$ et $\vec u\cdot\vec v=-1$.

**Étape 3 — Calculer $\lVert\vec u-\vec v\rVert^2$.**
On obtient $\lVert\vec u-\vec v\rVert^2=1+4-2(-1)=7$. La valeur cherchée est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Développer $\lVert\vec u+\vec v\rVert^2$.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+\lVert\vec v\rVert^2+2\vec u\cdot\vec v$.

**Étape 2 — Remplacer par les données.**
On obtient $16=4+9+2\vec u\cdot\vec v$, donc $16=13+2\vec u\cdot\vec v$.

**Étape 3 — Résoudre.**
Ainsi $2\vec u\cdot\vec v=3$, donc $\vec u\cdot\vec v=\frac32=1{,}5$. La valeur cherchée est $1{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Développer le carré.**
On a $\lVert\vec u+2\vec v\rVert^2=\lVert\vec u\rVert^2+4\vec u\cdot\vec v+4\lVert\vec v\rVert^2$.

**Étape 2 — Calculer.**
Avec $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=3$ et $\vec u\cdot\vec v=1$, on obtient $4+4\times 1+4\times 9=4+4+36=44$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à ce calcul. D est correcte. On peut vérifier que le terme croisé vaut $4\vec u\cdot\vec v=4$.

> **Conclusion.** La bonne réponse est la proposition D : « $44$ ».`,
    r`**Étape 1 — Utiliser la bilinéarité.**
On a $\vec u\cdot\vec v=\vec u\cdot\vec w$ si et seulement si $\vec u\cdot(\vec v-\vec w)=0$.

**Étape 2 — Interpréter géométriquement.**
Cette condition signifie que le vecteur $\vec v-\vec w$ est orthogonal à $\vec u$. Elle n'impose pas $\vec v-\vec w=\vec 0$, donc pas $\vec v=\vec w$.

**Étape 3 — Donner un contre-exemple.**
Prenons $\vec u=(1\,;\,0)$, $\vec v=(0\,;\,1)$ et $\vec w=(0\,;\,2)$. Alors $\vec u\cdot\vec v=0=\vec u\cdot\vec w$ mais $\vec v\ne\vec w$. La réponse est négative.

> **Conclusion.** La réponse est « non » : $\vec u\cdot\vec v=\vec u\cdot\vec w$ n'entraîne pas $\vec v=\vec w$ lorsque $\vec u\ne\vec 0$.`,
    r`**Étape 1 — Vérifier A.**
$(\vec u+\vec v)\cdot\vec u=\vec u\cdot\vec u+\vec v\cdot\vec u=1+0=1\ne 2$ : A est fausse.

**Étape 2 — Vérifier B et C.**
$\lVert\vec u+\vec v\rVert^2=1+1+0=2$ : B est vraie. $\lVert\vec u-\vec v\rVert^2=1+1-0=2$ : C est vraie.

**Étape 3 — Vérifier D.**
$(\vec u+\vec v)\cdot(\vec u-\vec v)=\lVert\vec u\rVert^2-\lVert\vec v\rVert^2=1-1=0$ : D est vraie. Les bonnes réponses sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\lVert\vec u+\vec v\rVert^2=2$ », la proposition C : « $\lVert\vec u-\vec v\rVert^2=2$ » et la proposition D : « $(\vec u+\vec v)\cdot(\vec u-\vec v)=0$ ».`,
    r`**Étape 1 — Développer $\lVert\vec u+2\vec v\rVert^2$.**
On a $\lVert\vec u+2\vec v\rVert^2=\lVert\vec u\rVert^2+4\vec u\cdot\vec v+4\lVert\vec v\rVert^2$.

**Étape 2 — Remplacer par les données.**
On obtient $9=4+4\vec u\cdot\vec v+4$, soit $9=8+4\vec u\cdot\vec v$.

**Étape 3 — Résoudre.**
Ainsi $4\vec u\cdot\vec v=1$, donc $\vec u\cdot\vec v=\frac14=0{,}25$. La valeur cherchée est $0{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
  ],
  "1re-produit-scalaire-p10-s1": [
    r`**Étape 1 — Appliquer l'inégalité de Cauchy-Schwarz.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$.

**Étape 2 — Remplacer par les normes.**
Ici $\lVert\vec u\rVert=3$ et $\lVert\vec v\rVert=5$, donc $\vec u\cdot\vec v\le 3\times 5=15$.

**Étape 3 — Vérifier que la borne est atteinte.**
L'égalité a lieu lorsque $\vec u$ et $\vec v$ sont colinéaires de même sens, par exemple $\vec u=3\vec i$ et $\vec v=5\vec i$. La valeur maximale est donc bien $15$.

> **Conclusion.** La valeur maximale est $\boxed{15}$.`,
    r`**Étape 1 — Énoncer l'inégalité.**
L'inégalité de Cauchy-Schwarz affirme que pour tous vecteurs $\vec u$ et $\vec v$, $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$.

**Étape 2 — Identifier la proposition.**
La proposition D reproduit exactement cette borne. A est une majoration par la somme des normes, B est le carré du produit des normes et C n'est pas homogène.

**Étape 3 — Vérifier sur un exemple.**
Pour $\vec u=(3\,;\,0)$ et $\vec v=(0\,;\,4)$, le produit scalaire est nul et la borne vaut $3\times 4=12$, donc $0\le 12$.

> **Conclusion.** La bonne réponse est la proposition D : « $\lVert\vec u\rVert\,\lVert\vec v\rVert$ ».`,
    r`**Étape 1 — Rappeler le résultat du formulaire.**
Pour tous vecteurs $\vec u$ et $\vec v$, l'inégalité de Cauchy-Schwarz s'écrit $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$.

**Étape 2 — Justifier par le cosinus.**
Si les vecteurs sont non nuls, $\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert\cos\theta$, et $|\cos\theta|\le 1$ donne immédiatement l'inégalité. Le cas d'un vecteur nul est immédiat.

**Étape 3 — Conclure.**
L'inégalité proposée est vraie pour tous vecteurs. La réponse est positive. Pour $\vec u=(1\,;\,0)$ et $\vec v=(0\,;\,1)$, on obtient $0\le 1$.

> **Conclusion.** La réponse est « oui » : $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$ pour tous vecteurs.`,
    r`**Étape 1 — Calculer le produit scalaire.**
Dans le repère orthonormé, $\vec u\cdot\vec v=3\times 1+4\times 2=3+8=11$.

**Étape 2 — Prendre la valeur absolue.**
Comme $11>0$, on obtient $|\vec u\cdot\vec v|=11$.

**Étape 3 — Vérifier la cohérence avec Cauchy-Schwarz.**
On a $\lVert\vec u\rVert=\sqrt{9+16}=5$ et $\lVert\vec v\rVert=\sqrt{1+4}=\sqrt5$, donc la borne vaut $5\sqrt5\approx 11{,}18$. On a bien $11\le 5\sqrt5$.

> **Conclusion.** La valeur cherchée est $\boxed{11}$.`,
    r`**Étape 1 — Rappeler le cas d'égalité.**
Dans l'inégalité de Cauchy-Schwarz, l'égalité $|\vec u\cdot\vec v|=\lVert\vec u\rVert\,\lVert\vec v\rVert$ a lieu si et seulement si les vecteurs $\vec u$ et $\vec v$ sont colinéaires.

**Étape 2 — Identifier la proposition.**
Cette condition correspond à la proposition B. A est le cas d'orthogonalité, C n'est pas liée à la colinéarité et D ne donne qu'un cas particulier.

**Étape 3 — Vérifier sur un exemple.**
Pour $\vec u=(1\,;\,0)$ et $\vec v=(2\,;\,0)$, on a $|\vec u\cdot\vec v|=2$ et $\lVert\vec u\rVert\,\lVert\vec v\rVert=1\times 2=2$. L'égalité est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition B : « $\vec u$ et $\vec v$ sont colinéaires ».`,
    r`**Étape 1 — Calculer les deux termes.**
On a $\lVert\vec u\rVert^2\lVert\vec v\rVert^2=2^2\times 3^2=4\times 9=36$ et $(\vec u\cdot\vec v)^2=4^2=16$.

**Étape 2 — Faire la différence.**
On obtient $36-16=20$.

**Étape 3 — Interpréter le résultat.**
Cette quantité est positive, ce qui est cohérent avec Cauchy-Schwarz : $(\vec u\cdot\vec v)^2\le\lVert\vec u\rVert^2\lVert\vec v\rVert^2$. L'inégalité est ici stricte car $16<36$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Développer le trinôme.**
Pour tout réel $t$, $\lVert\vec u+t\vec v\rVert^2=\lVert\vec v\rVert^2t^2+2(\vec u\cdot\vec v)t+\lVert\vec u\rVert^2$.

**Étape 2 — Utiliser la positivité.**
Ce trinôme est positif ou nul pour tout $t$, donc son discriminant est négatif ou nul : $4(\vec u\cdot\vec v)^2-4\lVert\vec u\rVert^2\lVert\vec v\rVert^2\le 0$.

**Étape 3 — Éliminer les distracteurs.**
B contredit la positivité du trinôme, C et D sont trop restrictives. A est correcte. Le discriminant peut être nul dans le cas colinéaire.

> **Conclusion.** La bonne réponse est la proposition A : « négatif ou nul ».`,
    r`**Étape 1 — Rappeler Cauchy-Schwarz.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$.

**Étape 2 — Raisonner par l'absurde.**
Si l'on avait $|\vec u\cdot\vec v|>\lVert\vec u\rVert\,\lVert\vec v\rVert$, cela contredirait directement l'inégalité de Cauchy-Schwarz.

**Étape 3 — Conclure.**
Un tel dépassement est donc impossible. La réponse est négative. Le cas d'égalité limite se produit lorsque les vecteurs sont colinéaires.

> **Conclusion.** La réponse est « non » : on ne peut pas avoir $|\vec u\cdot\vec v|>\lVert\vec u\rVert\,\lVert\vec v\rVert$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est l'inégalité de Cauchy-Schwarz : vraie. B est la caractérisation du cas d'égalité : vraie. D s'obtient en élevant A au carré, les deux membres étant positifs : vraie.

**Étape 2 — Réfuter C.**
C est fausse : deux vecteurs non nuls peuvent être orthogonaux. Par exemple $\vec u=(1\,;\,0)$ et $\vec v=(0\,;\,1)$ vérifient $\vec u\cdot\vec v=0$ sans être nuls.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$ », la proposition B : « il y a égalité si et seulement si $\vec u$ et $\vec v$ sont colinéaires » et la proposition D : « $(\vec u\cdot\vec v)^2\le\lVert\vec u\rVert^2\lVert\vec v\rVert^2$ ».`,
    r`**Étape 1 — Appliquer Cauchy-Schwarz.**
Pour $\lVert\vec u\rVert=1$ et $\lVert\vec v\rVert=1$, on obtient $|\vec u\cdot\vec v|\le 1\times 1=1$.

**Étape 2 — Identifier la proposition.**
La borne est donc $1$, ce qui correspond à la proposition C. A et B sont trop petites et D est deux fois trop grande.

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $\vec u=\vec v=(1\,;\,0)$, on a $|\vec u\cdot\vec v|=1$. Le maximum est donc bien $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Calculer les données.**
On a $\vec u\cdot\vec v=1\times 3+2\times(-1)=3-2=1$. De plus $\lVert\vec u\rVert^2=1^2+2^2=5$ et $\lVert\vec v\rVert^2=3^2+(-1)^2=10$.

**Étape 2 — Calculer l'expression.**
On obtient $\lVert\vec u\rVert^2\lVert\vec v\rVert^2-(\vec u\cdot\vec v)^2=5\times 10-1^2=50-1=49$.

**Étape 3 — Interpréter.**
La quantité $49$ est positive, ce qui confirme l'inégalité de Cauchy-Schwarz. On peut remarquer que $49=7^2$ et que l'écart est ici strict.

> **Conclusion.** La valeur cherchée est $\boxed{49}$.`,
    r`**Étape 1 — Rappeler la caractérisation.**
L'égalité $|\vec u\cdot\vec v|=\lVert\vec u\rVert\,\lVert\vec v\rVert$ a lieu si et seulement si les vecteurs $\vec u$ et $\vec v$ sont colinéaires.

**Étape 2 — Identifier la proposition.**
La proposition B correspond à cette caractérisation. A est un cas particulier, C est le cas d'orthogonalité et D n'a pas de lien avec l'égalité.

**Étape 3 — Vérifier sur un exemple.**
Pour $\vec u=(1\,;\,2)$ et $\vec v=(2\,;\,4)=2\vec u$, on a $|\vec u\cdot\vec v|=10$ et $\lVert\vec u\rVert\,\lVert\vec v\rVert=\sqrt5\times 2\sqrt5=10$. Il y a bien égalité.

> **Conclusion.** La bonne réponse est la proposition B : « $\vec u$ et $\vec v$ sont colinéaires ».`,
    r`**Étape 1 — Écrire la colinéarité.**
Si $\vec u$ et $\vec v$ sont colinéaires, il existe un réel $\lambda$ tel que $\vec v=\lambda\vec u$ (ou $\vec u=\lambda\vec v$).

**Étape 2 — Calculer les deux membres.**
On a alors $|\vec u\cdot\vec v|=|\lambda|\,\lVert\vec u\rVert^2$ et $\lVert\vec u\rVert\,\lVert\vec v\rVert=\lVert\vec u\rVert\times|\lambda|\,\lVert\vec u\rVert=|\lambda|\,\lVert\vec u\rVert^2$.

**Étape 3 — Conclure.**
Les deux membres sont égaux, y compris lorsque l'un des vecteurs est nul. La réponse est positive. On peut vérifier avec $\vec u=(1\,;\,0)$ et $\vec v=(-3\,;\,0)$ : les deux membres valent $3$.

> **Conclusion.** La réponse est « oui » : si $\vec u$ et $\vec v$ sont colinéaires, alors $|\vec u\cdot\vec v|=\lVert\vec u\rVert\,\lVert\vec v\rVert$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est l'inégalité de Cauchy-Schwarz : vraie. C est la même inégalité élevée au carré : vraie. D est la traduction de la positivité du trinôme $\lVert\vec u+t\vec v\rVert^2$ : vraie.

**Étape 2 — Réfuter B.**
B est fausse : l'égalité de Cauchy-Schwarz correspond à la colinéarité, pas à l'orthogonalité. Pour $\vec u=(1\,;\,0)$ et $\vec v=(0\,;\,1)$, on a $\vec u\cdot\vec v=0$ mais $|\vec u\cdot\vec v|=0\ne 1=\lVert\vec u\rVert\,\lVert\vec v\rVert$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tous vecteurs $\vec u$ et $\vec v$, $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$ », la proposition C : « pour tous vecteurs $\vec u$ et $\vec v$, $(\vec u\cdot\vec v)^2\le\lVert\vec u\rVert^2\lVert\vec v\rVert^2$ » et la proposition D : « si $\vec v\ne\vec 0$, le trinôme $\lVert\vec u+t\vec v\rVert^2$ a un discriminant négatif ou nul ».`,
    r`**Étape 1 — Poser les vecteurs.**
Posons $\vec a=(3\,;\,4)$ et $\vec w=(x\,;\,y)$. Alors $3x+4y=\vec a\cdot\vec w$.

**Étape 2 — Appliquer Cauchy-Schwarz.**
On a $|\vec a\cdot\vec w|\le\lVert\vec a\rVert\,\lVert\vec w\rVert$. Ici $\lVert\vec a\rVert=\sqrt{9+16}=5$ et $\lVert\vec w\rVert=\sqrt{x^2+y^2}=1$, donc $|3x+4y|\le 5$, et en particulier $3x+4y\le 5$.

**Étape 3 — Vérifier que le maximum est atteint.**
Pour $(x\,;\,y)=\left(\frac35\,;\,\frac45\right)$, on a $3x+4y=\frac95+\frac{16}{5}=5$ et $x^2+y^2=1$. Le maximum vaut donc $5$.

> **Conclusion.** La valeur maximale est $\boxed{5}$.`,
    r`**Étape 1 — Développer $f(t)$.**
On a $f(t)=\lVert\vec u\rVert^2+2t(\vec u\cdot\vec v)+t^2\lVert\vec v\rVert^2=9-12t+16t^2$.

**Étape 2 — Trouver le minimum.**
Le coefficient de $t^2$ est $16>0$. Le sommet est atteint en $t=\frac{12}{2\times 16}=\frac{3}{8}$. Alors $f\left(\frac38\right)=16\times\frac{9}{64}-12\times\frac38+9=\frac94-\frac92+9=\frac{27}{4}=6{,}75$.

**Étape 3 — Conclure.**
Le minimum de $f$ sur $\mathbb{R}$ est donc $6{,}75$. On peut vérifier que le discriminant du trinôme est $144-4\times 16\times 9=-432<0$, ce qui confirme que $f$ reste strictement positive.

> **Conclusion.** La valeur cherchée est $\boxed{6{,}75}$.`,
    r`**Étape 1 — Calculer les deux membres.**
On a $\vec u\cdot\vec v=1\times 2+2\times 4=2+8=10$, donc $|\vec u\cdot\vec v|=10$. Par ailleurs $\lVert\vec u\rVert=\sqrt5$ et $\lVert\vec v\rVert=\sqrt{4+16}=\sqrt{20}=2\sqrt5$, donc $\lVert\vec u\rVert\,\lVert\vec v\rVert=\sqrt5\times 2\sqrt5=10$.

**Étape 2 — Reconnaître la colinéarité.**
On a $\vec v=2\vec u$, donc les deux vecteurs sont colinéaires. C'est précisément le cas d'égalité de Cauchy-Schwarz.

**Étape 3 — Éliminer les distracteurs.**
B, C et D sont contraires au calcul. A est correcte. L'égalité est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition A : « il y a égalité car $\vec u$ et $\vec v$ sont colinéaires ».`,
    r`**Étape 1 — Utiliser la caractérisation du cas d'égalité.**
Le formulaire indique que l'égalité de Cauchy-Schwarz a lieu si et seulement si $\vec u$ et $\vec v$ sont colinéaires.

**Étape 2 — Appliquer l'hypothèse.**
Ici l'égalité est vérifiée, donc les vecteurs sont colinéaires. Le fait qu'ils soient non nuls écarte seulement le cas trivial où l'un des vecteurs est nul.

**Étape 3 — Conclure.**
Les vecteurs $\vec u$ et $\vec v$ sont donc colinéaires. La réponse est positive. On peut vérifier que la réciproque est vraie d'après le formulaire.

> **Conclusion.** La réponse est « oui » : si $|\vec u\cdot\vec v|=\lVert\vec u\rVert\,\lVert\vec v\rVert$ avec $\vec u\ne\vec 0$ et $\vec v\ne\vec 0$, alors $\vec u$ et $\vec v$ sont colinéaires.`,
    r`**Étape 1 — Vérifier A.**
Pour $\vec u(1\,;\,2)$ et $\vec v(2\,;\,1)$, on a $\vec u\cdot\vec v=2+2=4$ et $\lVert\vec u\rVert\,\lVert\vec v\rVert=\sqrt5\times\sqrt5=5$. Donc $4\ne 5$ : A est fausse.

**Étape 2 — Vérifier B et C.**
B est vraie : des vecteurs colinéaires réalisent toujours l'égalité de Cauchy-Schwarz, y compris dans le cas d'un vecteur nul. C est vraie car $\vec v(6\,;\,8)=2\vec u(3\,;\,4)$ : les vecteurs sont colinéaires, donc il y a égalité.

**Étape 3 — Vérifier D et conclure.**
D est vraie : le discriminant du trinôme est $4(\vec u\cdot\vec v)^2-4\lVert\vec u\rVert^2\lVert\vec v\rVert^2$, qui est nul exactement dans le cas d'égalité de Cauchy-Schwarz. Les affirmations B, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « si $\vec u$ et $\vec v$ sont colinéaires, l'égalité de Cauchy-Schwarz est vérifiée », la proposition C : « pour $\vec u(3\,;\,4)$ et $\vec v(6\,;\,8)$, il y a égalité dans Cauchy-Schwarz » et la proposition D : « pour $\vec v\ne\vec 0$, l'égalité de Cauchy-Schwarz équivaut à la nullité du discriminant du trinôme $\lVert\vec u+t\vec v\rVert^2$ ».`,
    r`**Étape 1 — Développer l'expression.**
Posons $x=\vec u\cdot\vec v$. On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2x+\lVert\vec v\rVert^2=4+9+2x=13+2x$. L'expression vaut donc $2x+13+2x=13+4x$.

**Étape 2 — Encadrer $x$ par Cauchy-Schwarz.**
On a $|x|\le\lVert\vec u\rVert\,\lVert\vec v\rVert=2\times 3=6$, donc $x\le 6$. Comme $13+4x$ est croissant en $x$, son maximum vaut $13+4\times 6=37$.

**Étape 3 — Vérifier que le maximum est atteint.**
L'égalité $x=6$ est obtenue lorsque $\vec u$ et $\vec v$ sont colinéaires de même sens, par exemple $\vec u=2\vec i$ et $\vec v=3\vec i$. Le maximum est donc bien $37$.

> **Conclusion.** La valeur maximale est $\boxed{37}$.`,
  ],
  "1re-produit-scalaire-p10-s2": [
    r`**Étape 1 — Appliquer l'inégalité triangulaire.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$.

**Étape 2 — Remplacer par les normes.**
Ici $\lVert\vec u\rVert=3$ et $\lVert\vec v\rVert=4$, donc $\lVert\vec u+\vec v\rVert\le 3+4=7$.

**Étape 3 — Vérifier que la borne est atteinte.**
L'égalité a lieu lorsque $\vec u$ et $\vec v$ sont colinéaires de même sens, par exemple $\vec u=3\vec i$ et $\vec v=4\vec i$. Alors $\lVert\vec u+\vec v\rVert=7$.

> **Conclusion.** La valeur maximale est $\boxed{7}$.`,
    r`**Étape 1 — Énoncer l'inégalité triangulaire.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$.

**Étape 2 — Identifier la proposition.**
La proposition A correspond exactement à cette inégalité. B est une somme de carrés, C n'est pas homogène et D est la seconde inégalité triangulaire, dans l'autre sens.

**Étape 3 — Vérifier sur un exemple.**
Pour $\vec u=(3\,;\,0)$ et $\vec v=(0\,;\,4)$, on a $\lVert\vec u+\vec v\rVert=5$ et $\lVert\vec u\rVert+\lVert\vec v\rVert=3+4=7$, donc $5\le 7$.

> **Conclusion.** La bonne réponse est la proposition A : « $\lVert\vec u\rVert+\lVert\vec v\rVert$ ».`,
    r`**Étape 1 — Élever au carré les deux membres.**
Les deux membres sont positifs. On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$ et $(\lVert\vec u\rVert+\lVert\vec v\rVert)^2=\lVert\vec u\rVert^2+2\lVert\vec u\rVert\,\lVert\vec v\rVert+\lVert\vec v\rVert^2$.

**Étape 2 — Utiliser Cauchy-Schwarz.**
Comme $\vec u\cdot\vec v\le|\vec u\cdot\vec v|\le\lVert\vec u\rVert\,\lVert\vec v\rVert$, on obtient $\lVert\vec u+\vec v\rVert^2\le(\lVert\vec u\rVert+\lVert\vec v\rVert)^2$.

**Étape 3 — Conclure.**
En prenant les racines carrées, on trouve $\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$. L'inégalité est donc vraie. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$ pour tous vecteurs.`,
    r`**Étape 1 — Calculer le vecteur somme.**
On a $\vec u+\vec v=(1+3\,;\,2-1)=(4\,;\,1)$.

**Étape 2 — Calculer sa norme au carré.**
Dans le repère orthonormé, $\lVert\vec u+\vec v\rVert^2=4^2+1^2=16+1=17$.

**Étape 3 — Vérifier la cohérence.**
On a $\lVert\vec u\rVert=\sqrt5$ et $\lVert\vec v\rVert=\sqrt{10}$, donc $\lVert\vec u\rVert+\lVert\vec v\rVert=\sqrt5+\sqrt{10}\approx 5{,}40$. Or $\sqrt{17}\approx 4{,}12$, ce qui respecte bien l'inégalité triangulaire.

> **Conclusion.** La valeur cherchée est $\boxed{17}$.`,
    r`**Étape 1 — Rappeler le cas d'égalité.**
L'égalité $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ a lieu si et seulement si $\vec u$ et $\vec v$ sont colinéaires de même sens, le cas d'un vecteur nul étant admis.

**Étape 2 — Identifier la proposition.**
Cette condition correspond à la proposition C. A est le cas d'orthogonalité, B n'est pas pertinente et D correspond à des vecteurs de sens contraires.

**Étape 3 — Vérifier sur un exemple.**
Pour $\vec u=(1\,;\,0)$ et $\vec v=(2\,;\,0)$, on a $\lVert\vec u+\vec v\rVert=3$ et $\lVert\vec u\rVert+\lVert\vec v\rVert=1+2=3$. L'égalité est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition C : « $\vec u$ et $\vec v$ sont colinéaires de même sens (éventuellement nuls) ».`,
    r`**Étape 1 — Développer le carré.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$.

**Étape 2 — Remplacer par les données.**
On obtient $\lVert\vec u+\vec v\rVert^2=3^2+2\times 6+4^2=9+12+16=37$.

**Étape 3 — Vérifier la cohérence.**
On a $\lVert\vec u\rVert+\lVert\vec v\rVert=7$, donc $\lVert\vec u+\vec v\rVert=\sqrt{37}\approx 6{,}08\le 7$. L'inégalité triangulaire est bien respectée.

> **Conclusion.** La valeur cherchée est $\boxed{37}$.`,
    r`**Étape 1 — Énoncer la seconde inégalité triangulaire.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|\le\lVert\vec u+\vec v\rVert$.

**Étape 2 — Identifier la proposition.**
Cette inégalité correspond à la proposition D. A inverse le sens, B est l'inégalité triangulaire à l'envers et C n'a pas de sens général.

**Étape 3 — Vérifier sur un exemple.**
Pour $\vec u=(3\,;\,0)$ et $\vec v=(1\,;\,0)$, on a $\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|=2$ et $\lVert\vec u+\vec v\rVert=4$, donc $2\le 4$.

> **Conclusion.** La bonne réponse est la proposition D : « $\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|\le\lVert\vec u+\vec v\rVert$ ».`,
    r`**Étape 1 — Rappeler la seconde inégalité triangulaire.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|\le\lVert\vec u+\vec v\rVert$.

**Étape 2 — Raisonner par l'absurde.**
Si $\lVert\vec u+\vec v\rVert<\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|$, cela contredirait directement cette inégalité.

**Étape 3 — Conclure.**
Un tel dépassement est impossible. La réponse est négative. On peut retrouver le résultat en écrivant $\vec u=(\vec u+\vec v)-\vec v$ et en appliquant l'inégalité triangulaire.

> **Conclusion.** La réponse est « non » : on ne peut pas avoir $\lVert\vec u+\vec v\rVert<\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est l'inégalité triangulaire : vraie. B est la seconde inégalité triangulaire appliquée à $\vec u$ et $-\vec v$ : vraie. C est la caractérisation du cas d'égalité via le produit scalaire : vraie.

**Étape 2 — Réfuter D.**
D est fausse : pour $\vec u=(1\,;\,0)$ et $\vec v=(0\,;\,1)$, les vecteurs sont orthogonaux et $\lVert\vec u+\vec v\rVert=\sqrt2$, tandis que $\lVert\vec u\rVert+\lVert\vec v\rVert=2$. L'égalité n'a pas lieu.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$ », la proposition B : « $\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|\le\lVert\vec u-\vec v\rVert$ » et la proposition C : « l'égalité $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ équivaut à $\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert$ ».`,
    r`**Étape 1 — Appliquer l'inégalité triangulaire.**
Pour $\lVert\vec u\rVert=1$ et $\lVert\vec v\rVert=2$, on obtient $\lVert\vec u+\vec v\rVert\le 1+2=3$.

**Étape 2 — Identifier la proposition.**
La borne est donc $3$, ce qui correspond à la proposition B. A est trop petite, C est la racine de $5$ et D est la somme des carrés.

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $\vec u=(1\,;\,0)$ et $\vec v=(2\,;\,0)$, on a $\lVert\vec u+\vec v\rVert=3$. Le maximum est donc bien $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Développer $\lVert\vec u+\vec v\rVert^2$.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$.

**Étape 2 — Remplacer par les données.**
On obtient $49=25+2\vec u\cdot\vec v+9$, soit $49=34+2\vec u\cdot\vec v$.

**Étape 3 — Résoudre et vérifier.**
Ainsi $2\vec u\cdot\vec v=15$, donc $\vec u\cdot\vec v=\frac{15}{2}=7{,}5$. On vérifie que $|7{,}5|\le 5\times 3=15$ et que $\lVert\vec u+\vec v\rVert=7\le 8$.

> **Conclusion.** La valeur cherchée est $\boxed{7{,}5}$.`,
    r`**Étape 1 — Élever l'égalité au carré.**
Les deux membres sont positifs. L'égalité $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ équivaut à $\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2=\lVert\vec u\rVert^2+2\lVert\vec u\rVert\,\lVert\vec v\rVert+\lVert\vec v\rVert^2$.

**Étape 2 — Simplifier.**
En retranchant les carrés, on obtient $2\vec u\cdot\vec v=2\lVert\vec u\rVert\,\lVert\vec v\rVert$, soit $\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert$.

**Étape 3 — Éliminer les distracteurs.**
A correspond à l'orthogonalité, B au sens contraire et D à l'égalité des normes. C est correcte, ce qui correspond aux vecteurs colinéaires de même sens.

> **Conclusion.** La bonne réponse est la proposition C : « $\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert$ ».`,
    r`**Étape 1 — Écrire la colinéarité de même sens.**
Si $\vec u$ et $\vec v$ sont colinéaires de même sens, il existe $\lambda\ge 0$ tel que $\vec v=\lambda\vec u$.

**Étape 2 — Calculer les deux membres.**
On a $\lVert\vec u+\vec v\rVert=\lVert(1+\lambda)\vec u\rVert=(1+\lambda)\lVert\vec u\rVert$ et $\lVert\vec u\rVert+\lVert\vec v\rVert=\lVert\vec u\rVert+\lambda\lVert\vec u\rVert=(1+\lambda)\lVert\vec u\rVert$.

**Étape 3 — Conclure.**
Les deux membres sont égaux. La réponse est positive. On peut vérifier avec $\vec u=(1\,;\,0)$ et $\vec v=(3\,;\,0)$ : les deux membres valent $4$.

> **Conclusion.** La réponse est « oui » : si $\vec u$ et $\vec v$ sont colinéaires de même sens, alors $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est l'inégalité triangulaire : vraie. C s'obtient en remplaçant $\vec v$ par $-\vec v$ dans A : vraie. D est la seconde inégalité triangulaire : vraie.

**Étape 2 — Réfuter B.**
B est fausse : pour $\vec u=(1\,;\,0)$ et $\vec v=(0\,;\,1)$, on a $\lVert\vec u+\vec v\rVert=\sqrt2$ alors que $\lVert\vec u\rVert+\lVert\vec v\rVert=2$, donc $\sqrt2<2$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$ », la proposition C : « $\lVert\vec u-\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$ » et la proposition D : « $\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|\le\lVert\vec u-\vec v\rVert$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$. Donc $16=9+2\vec u\cdot\vec v+4$, soit $16=13+2\vec u\cdot\vec v$.

**Étape 2 — Isoler le produit scalaire.**
Ainsi $2\vec u\cdot\vec v=3$, donc $\vec u\cdot\vec v=\frac32$.

**Étape 3 — Calculer $\lVert\vec u-\vec v\rVert^2$.**
On obtient $\lVert\vec u-\vec v\rVert^2=9-2\times\frac32+4=13-3=10$. La valeur cherchée est $10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Exprimer le carré du produit.**
Posons $x=\vec u\cdot\vec v$. On a $\lVert\vec u+\vec v\rVert^2=1+4+2x=5+2x$ et $\lVert\vec u-\vec v\rVert^2=5-2x$. Le carré du produit vaut donc $(5+2x)(5-2x)=25-4x^2$.

**Étape 2 — Encadrer $x$.**
Par Cauchy-Schwarz, $|x|\le\lVert\vec u\rVert\,\lVert\vec v\rVert=2$, donc $x^2\ge 0$ et $25-4x^2\le 25$. Le produit est positif, donc il est majoré par $\sqrt{25}=5$.

**Étape 3 — Vérifier que le maximum est atteint.**
Pour $x=0$, c'est-à-dire pour des vecteurs orthogonaux, on a $\lVert\vec u+\vec v\rVert=\sqrt5$ et $\lVert\vec u-\vec v\rVert=\sqrt5$, donc le produit vaut $5$. Le maximum est bien $5$.

> **Conclusion.** La valeur maximale est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser le développement des carrés.**
On a $\lVert\vec u+\vec v\rVert^2=1+2\vec u\cdot\vec v+1=2+2\vec u\cdot\vec v$. Comme $\lVert\vec u+\vec v\rVert=1$, on obtient $1=2+2\vec u\cdot\vec v$, donc $\vec u\cdot\vec v=-\frac12$.

**Étape 2 — Calculer $\lVert\vec u-\vec v\rVert^2$.**
On obtient $\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\vec u\cdot\vec v+\lVert\vec v\rVert^2=1-2\left(-\frac12\right)+1=3$.

**Étape 3 — Éliminer les distracteurs.**
A, B et D ne correspondent pas à ce résultat. C est correcte. On vérifie que $3\ge 0$ et que $\lVert\vec u-\vec v\rVert=\sqrt3\approx 1{,}73$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**
Comme ci-contre, $\lVert\vec u+\vec v\rVert^2=2+2\vec u\cdot\vec v=1$ donne $\vec u\cdot\vec v=-\frac12$.

**Étape 2 — Calculer la norme de la différence.**
On a $\lVert\vec u-\vec v\rVert^2=1-2\left(-\frac12\right)+1=3$, donc $\lVert\vec u-\vec v\rVert=\sqrt3$.

**Étape 3 — Conclure.**
L'égalité proposée est donc vraie. La réponse est positive. On peut vérifier que $\sqrt3$ est bien la longueur de la seconde diagonale du losange construit sur deux vecteurs unitaires.

> **Conclusion.** La réponse est « oui » : si $\lVert\vec u\rVert=\lVert\vec v\rVert=1$ et $\lVert\vec u+\vec v\rVert=1$, alors $\lVert\vec u-\vec v\rVert=\sqrt3$.`,
    r`**Étape 1 — Vérifier A et B.**
A : l'inégalité triangulaire donne $\lVert\vec u+\vec v\rVert\le 1+1=2$ : vraie. B : en développant, $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2\lVert\vec u\rVert^2+2\lVert\vec v\rVert^2=2+2=4$ : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : l'égalité $\lVert\vec u+\vec v\rVert=\lVert\vec u\rVert+\lVert\vec v\rVert$ correspond à $\vec u\cdot\vec v=+\lVert\vec u\rVert\,\lVert\vec v\rVert$, et non au signe moins. D est la seconde inégalité triangulaire : vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\lVert\vec u\rVert=\lVert\vec v\rVert=1$, alors $\lVert\vec u+\vec v\rVert\le 2$ », la proposition B : « si $\lVert\vec u\rVert=\lVert\vec v\rVert=1$, alors $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=4$ » et la proposition D : « pour tous vecteurs $\vec u$ et $\vec v$, $\lVert\vec u-\vec v\rVert\ge\big|\lVert\vec u\rVert-\lVert\vec v\rVert\big|$ ».`,
    r`**Étape 1 — Calculer la somme des carrés.**
Posons $a=\lVert\vec u+\vec v\rVert$ et $b=\lVert\vec u-\vec v\rVert$. En développant, $a^2+b^2=2\lVert\vec u\rVert^2+2\lVert\vec v\rVert^2=2+2=4$.

**Étape 2 — Majorer $(a+b)^2$.**
On a $(a+b)^2=a^2+b^2+2ab\le 2(a^2+b^2)=8$, car $(a-b)^2\ge 0$ équivaut à $2ab\le a^2+b^2$. Ainsi $(a+b)^2\le 8$.

**Étape 3 — Vérifier que le maximum est atteint.**
L'égalité $a=b$ a lieu lorsque $\vec u\cdot\vec v=0$, par exemple pour $\vec u=(1\,;\,0)$ et $\vec v=(0\,;\,1)$. Alors $a=b=\sqrt2$ et $(a+b)^2=(2\sqrt2)^2=8$. Le maximum est donc $8$.

> **Conclusion.** La valeur maximale est $\boxed{8}$.`,
  ],
  "1re-produit-scalaire-p10-s3": [
    r`**Étape 1 — Appliquer la formule de polarisation.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$.

**Étape 2 — Remplacer par les normes.**
On obtient $\vec u\cdot\vec v=\frac14(3^2-1^2)=\frac14(9-1)=\frac84=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$. On peut vérifier que $\lVert\vec u+\vec v\rVert^2=9$ et $\lVert\vec u-\vec v\rVert^2=1$ redonnent bien la différence $8$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Développer les carrés.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$ et $\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\vec u\cdot\vec v+\lVert\vec v\rVert^2$.

**Étape 2 — Faire la différence.**
En soustrayant, les carrés des normes s'éliminent et il reste $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\vec u\cdot\vec v$. En divisant par $4$, on obtient $\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$.

**Étape 3 — Éliminer les distracteurs.**
A a un facteur $\frac12$ incorrect, C est l'opposé et D utilise une somme. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$ ».`,
    r`**Étape 1 — Développer les deux carrés.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$ et $\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\vec u\cdot\vec v+\lVert\vec v\rVert^2$.

**Étape 2 — Soustraire.**
La différence vaut $4\vec u\cdot\vec v$. En divisant par $4$, on retrouve $\vec u\cdot\vec v$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour tous vecteurs. La réponse est positive. Pour $\vec u=(1\,;\,0)$ et $\vec v=(0\,;\,1)$, les deux membres valent $0$.

> **Conclusion.** La réponse est « oui » : $\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$.`,
    r`**Étape 1 — Développer la somme des carrés.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$ et $\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\vec u\cdot\vec v+\lVert\vec v\rVert^2$.

**Étape 2 — Additionner.**
Les termes croisés s'annulent : la somme vaut $2\lVert\vec u\rVert^2+2\lVert\vec v\rVert^2=2(4+9)=26$.

**Étape 3 — Conclure.**
La valeur cherchée est $26$. On peut vérifier que le produit scalaire $\vec u\cdot\vec v$ n'intervient pas dans cette somme.

> **Conclusion.** La valeur cherchée est $\boxed{26}$.`,
    r`**Étape 1 — Développer les deux carrés.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$ et $\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\vec u\cdot\vec v+\lVert\vec v\rVert^2$.

**Étape 2 — Additionner.**
Les doubles produits s'annulent et il reste $2\lVert\vec u\rVert^2+2\lVert\vec v\rVert^2$, soit $2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$.

**Étape 3 — Éliminer les distracteurs.**
A oublie le facteur $2$, B double trop, C est le carré d'une somme et non une somme de carrés. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$ ».`,
    r`**Étape 1 — Utiliser la formule de la différence.**
On sait que $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\vec u\cdot\vec v$.

**Étape 2 — Remplacer par la donnée.**
Avec $\vec u\cdot\vec v=1$, on obtient $4\times 1=4$.

**Étape 3 — Vérifier par le calcul direct.**
On a $\lVert\vec u+\vec v\rVert^2=4+9+2=15$ et $\lVert\vec u-\vec v\rVert^2=4+9-2=11$, donc la différence vaut bien $15-11=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Écrire la médiane avec des vecteurs.**
Depuis $I$ milieu de $[BC]$, on a $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AI}$ et $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$.

**Étape 2 — Appliquer la polarisation.**
On en déduit $4\overrightarrow{AB}\cdot\overrightarrow{AC}=\lVert2\overrightarrow{AI}\rVert^2-\lVert\overrightarrow{CB}\rVert^2=4AI^2-BC^2$. En utilisant $AB^2+AC^2=\lVert\overrightarrow{AB}+\overrightarrow{AC}\rVert^2-2\overrightarrow{AB}\cdot\overrightarrow{AC}$, on obtient $AB^2+AC^2=4AI^2-\left(4AI^2-BC^2\right)/2$ puis la formule $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$.

**Étape 3 — Identifier la proposition.**
Cette formule correspond à la proposition A. B oublie un facteur $2$, C oublie le $\frac12$ et D utilise une différence.

> **Conclusion.** La bonne réponse est la proposition A : « $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$ ».`,
    r`**Étape 1 — Utiliser les vecteurs sommes.**
Avec $I$ milieu de $[BC]$, on a $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AI}$ et $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$.

**Étape 2 — Appliquer la polarisation.**
Donc $4\overrightarrow{AB}\cdot\overrightarrow{AC}=4AI^2-BC^2$. En développant $AB^2+AC^2=\lVert\overrightarrow{AB}+\overrightarrow{AC}\rVert^2-2\overrightarrow{AB}\cdot\overrightarrow{AC}$, on obtient $AB^2+AC^2=4AI^2-\frac{4AI^2-BC^2}{2}=2AI^2+\frac{BC^2}{2}$.

**Étape 3 — Conclure.**
L'identité de la médiane est donc vraie. La réponse est positive. En prenant $AB=AC=5$ et $BC=6$, on obtient $AI=4$ et $50=2\times 16+18$.

> **Conclusion.** La réponse est « oui » : $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est l'identité du parallélogramme, obtenue en additionnant les développements des deux carrés : vraie. B est la différence des mêmes carrés : vraie. C est la formule de polarisation, obtenue en divisant B par $4$ : vraie.

**Étape 2 — Réfuter D.**
D est fausse : la somme des carrés vaut $2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$ et non $\frac14$ de cette somme. Le facteur $\frac14$ s'applique à la différence des carrés.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$ », la proposition B : « $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\vec u\cdot\vec v$ » et la proposition C : « $\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$ ».`,
    r`**Étape 1 — Utiliser la formule de la différence.**
On sait que $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\vec u\cdot\vec v$.

**Étape 2 — Remplacer par la donnée.**
Donc $4\vec u\cdot\vec v=8$.

**Étape 3 — Résoudre et éliminer les distracteurs.**
On obtient $\vec u\cdot\vec v=\frac84=2$. C est correcte. A oublie la division par $4$, B divise par $2$ et D est l'inverse de $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$, donc $16=9+2\vec u\cdot\vec v+4$, soit $2\vec u\cdot\vec v=3$ et $\vec u\cdot\vec v=\frac32$.

**Étape 2 — Calculer l'autre norme.**
Alors $\lVert\vec u-\vec v\rVert^2=9-2\times\frac32+4=13-3=10$.

**Étape 3 — Conclure.**
La valeur cherchée est $10$. On peut vérifier avec la formule de polarisation : $\frac14(16-10)=\frac64=\frac32=\vec u\cdot\vec v$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Développer les carrés.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2$ et $\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\vec u\cdot\vec v+\lVert\vec v\rVert^2$.

**Étape 2 — Soustraire.**
La différence vaut $\lVert\vec u\rVert^2+2\vec u\cdot\vec v+\lVert\vec v\rVert^2-\lVert\vec u\rVert^2+2\vec u\cdot\vec v-\lVert\vec v\rVert^2=4\vec u\cdot\vec v$.

**Étape 3 — Éliminer les distracteurs.**
A oublie un facteur $2$, C est l'opposé et D est le carré d'une différence de normes. B est correcte. Pour $\vec u=\vec v=(1\,;\,0)$, la différence vaut $4$ et $\vec u\cdot\vec v=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $4\vec u\cdot\vec v$ ».`,
    r`**Étape 1 — Utiliser la formule de polarisation.**
Pour tous vecteurs $\vec u$ et $\vec v$, on a $\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$.

**Étape 2 — Conclure sur la détermination.**
Cette formule exprime $\vec u\cdot\vec v$ uniquement en fonction des normes des vecteurs $\vec u+\vec v$ et $\vec u-\vec v$. Les normes de $\vec u$ et $\vec v$ ne sont même pas nécessaires.

**Étape 3 — Vérifier sur un exemple.**
Si $\lVert\vec u+\vec v\rVert=3$ et $\lVert\vec u-\vec v\rVert=1$, on retrouve $\vec u\cdot\vec v=\frac14(9-1)=2$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : les normes de $\vec u+\vec v$ et $\vec u-\vec v$ déterminent $\vec u\cdot\vec v$ par polarisation.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est la formule de polarisation : vraie. C est l'identité du parallélogramme : vraie. D est l'identité de la médiane : vraie.

**Étape 2 — Réfuter B.**
B est fausse : la somme des carrés des diagonales vaut $2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$, et non $4$ fois cette quantité. Pour $\vec u=\vec v=(1\,;\,0)$, la somme vaut $4+0=4$, alors que $4(1+1)=8$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u\cdot\vec v=\frac14\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$ », la proposition C : « $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$ » et la proposition D : « si $I$ est le milieu de $[BC]$, alors $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$ ».`,
    r`**Étape 1 — Appliquer l'identité de la médiane.**
Avec $I$ milieu de $[BC]$, on a $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$.

**Étape 2 — Remplacer par les longueurs.**
On obtient $5^2+3^2=2AI^2+\frac{4^2}{2}$, soit $25+9=2AI^2+8$, donc $34=2AI^2+8$.

**Étape 3 — Résoudre.**
Ainsi $2AI^2=26$, donc $AI^2=13$. La valeur cherchée est $13$. On peut vérifier que $AI=\sqrt{13}\approx 3{,}61$, ce qui est compatible avec les côtés du triangle.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Appliquer l'identité de la médiane.**
Avec $I$ milieu de $[BC]$, on a $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$.

**Étape 2 — Remplacer par les données.**
On obtient $4^2+6^2=2\times 4^2+\frac{BC^2}{2}$, soit $16+36=32+\frac{BC^2}{2}$, donc $52=32+\frac{BC^2}{2}$.

**Étape 3 — Résoudre.**
Ainsi $\frac{BC^2}{2}=20$, donc $BC^2=40$. La valeur cherchée est $40$. On peut vérifier que $BC=\sqrt{40}\approx 6{,}32$ vérifie bien l'inégalité triangulaire avec $4$ et $6$.

> **Conclusion.** La valeur cherchée est $\boxed{40}$.`,
    r`**Étape 1 — Traduire avec les vecteurs côtés.**
Posons $\vec u=\overrightarrow{AB}$ et $\vec v=\overrightarrow{AD}$. Alors $\overrightarrow{AC}=\vec u+\vec v$ et $\overrightarrow{BD}=\vec v-\vec u$.

**Étape 2 — Appliquer l'identité du parallélogramme.**
On a $\lVert\vec u+\vec v\rVert^2+\lVert\vec v-\vec u\rVert^2=2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$, c'est-à-dire $AC^2+BD^2=2(AB^2+AD^2)$.

**Étape 3 — Éliminer les distracteurs.**
A oublie le facteur $2$, B le remplace par $4$ et C utilise une différence. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $AC^2+BD^2=2(AB^2+AD^2)$ ».`,
    r`**Étape 1 — Exprimer les côtés et les diagonales.**
Dans le parallélogramme $ABCD$, posons $\vec u=\overrightarrow{AB}$ et $\vec v=\overrightarrow{AD}$. Les quatre côtés ont pour carrés $\lVert\vec u\rVert^2$, $\lVert\vec v\rVert^2$, $\lVert\vec u\rVert^2$, $\lVert\vec v\rVert^2$, de somme $2\lVert\vec u\rVert^2+2\lVert\vec v\rVert^2$.

**Étape 2 — Exprimer les diagonales.**
Les diagonales sont portées par $\vec u+\vec v$ et $\vec v-\vec u$. Leur somme des carrés vaut $\lVert\vec u+\vec v\rVert^2+\lVert\vec v-\vec u\rVert^2=2\lVert\vec u\rVert^2+2\lVert\vec v\rVert^2$ d'après l'identité du parallélogramme.

**Étape 3 — Conclure.**
Les deux sommes sont égales. La réponse est positive. Pour un rectangle de côtés $3$ et $4$, les diagonales valent $5$ et on a $2(9+16)=50=2\times 25$.

> **Conclusion.** La réponse est « oui » : la somme des carrés des quatre côtés égale la somme des carrés des diagonales.`,
    r`**Étape 1 — Vérifier A et B.**
A est la relation vectorielle $4\overrightarrow{AB}\cdot\overrightarrow{AC}=4AI^2-BC^2$ : vraie. B est l'identité de la médiane : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : le terme correct est $\frac{BC^2}{2}$ et non $BC^2$. Pour $AB=AC=5$ et $BC=6$, on a $AI=4$ et $50=2\times 16+18$, pas $2\times 16+36$. D est l'identité du parallélogramme : vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $4\overrightarrow{AB}\cdot\overrightarrow{AC}=4AI^2-BC^2$ », la proposition B : « $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$ » et la proposition D : « $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2\left(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2\right)$ ».`,
    r`**Étape 1 — Appliquer l'identité de la médiane.**
Avec $I$ milieu de $[BC]$, on a $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$.

**Étape 2 — Remplacer par les données.**
On obtient $6^2+8^2=2\times 5^2+\frac{BC^2}{2}$, soit $36+64=50+\frac{BC^2}{2}$, donc $100=50+\frac{BC^2}{2}$.

**Étape 3 — Résoudre et vérifier.**
Ainsi $\frac{BC^2}{2}=50$, donc $BC^2=100$, c'est-à-dire $BC=10$. Le triangle $6$-$8$-$10$ est rectangle en $A$, et la médiane relative à l'hypoténuse vaut bien $5$.

> **Conclusion.** La valeur cherchée est $\boxed{100}$.`,
  ],
  "1re-produit-scalaire-p10-s4": [
    r`**Étape 1 — Appliquer la loi des sinus.**
Dans le triangle $ABC$, on a $a=2R\sin\widehat A$.

**Étape 2 — Remplacer par les données.**
Ici $a=5$ et $\widehat A=\frac{\pi}{6}$, donc $5=2R\sin\frac{\pi}{6}=2R\times\frac12=R$.

**Étape 3 — Conclure.**
Le rayon vérifie donc $R=5$. On peut vérifier que $2R\sin\widehat A=10\times\frac12=5=a$. Le côté $a=5$ est ici égal au rayon, ce qui correspond à un angle inscrit de $30^\circ$ interceptant un arc de $60^\circ$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Énoncer la loi des sinus.**
Dans tout triangle $ABC$, les longueurs des côtés sont proportionnelles aux sinus des angles opposés, et le rapport commun vaut $2R$ : $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=2R$.

**Étape 2 — Identifier la proposition.**
La proposition C reproduit exactement cette formule. A omet le facteur $2$, B est l'inverse et D utilise des produits au lieu de quotients.

**Étape 3 — Vérifier sur un exemple.**
Pour un triangle équilatéral de côté $a$ et de rayon $R=\frac{a}{\sqrt3}$, on a $\frac{a}{\sin\frac{\pi}{3}}=\frac{a}{\sqrt3/2}=\frac{2a}{\sqrt3}=2R$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=2R$ ».`,
    r`**Étape 1 — Rappeler la formule.**
La loi des sinus donne $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=2R$, où $R$ est le rayon du cercle circonscrit.

**Étape 2 — Justifier le facteur $2$.**
En joignant le centre $O$ du cercle circonscrit à $B$ et $C$, l'angle au centre vaut $2\widehat A$. Dans le triangle isocèle $BOC$, on obtient $BC=a=2R\sin\widehat A$, donc $\frac{a}{\sin\widehat A}=2R$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Pour $R=1$ et $\widehat A=\frac{\pi}{2}$, on retrouve $a=2$.

> **Conclusion.** La réponse est « oui » : $\frac{a}{\sin\widehat A}=2R$ dans tout triangle $ABC$.`,
    r`**Étape 1 — Utiliser la loi des sinus.**
On a $\frac{b}{\sin\widehat B}=2R$.

**Étape 2 — Remplacer par les données.**
Avec $b=4$ et $\widehat B=\frac{\pi}{6}$, on obtient $\frac{b}{\sin\widehat B}=\frac{4}{1/2}=8$.

**Étape 3 — Conclure.**
Le rapport vaut donc $8$, ce qui signifie aussi que $R=4$. On peut vérifier que $2R\sin\widehat B=8\times\frac12=4=b$. Le rayon du cercle circonscrit à ce triangle est donc $R=4$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler la formule de l'aire.**
Dans un triangle $ABC$, l'aire s'écrit $S=\frac12 bc\sin\widehat A$, où $b=CA$ et $c=AB$.

**Étape 2 — Identifier la proposition.**
Cette formule correspond à la proposition B. A utilise le cosinus, C oublie le facteur $\frac12$ et D fait intervenir le mauvais côté et le mauvais angle.

**Étape 3 — Vérifier sur un exemple.**
Pour $b=c=2$ et $\widehat A=\frac{\pi}{2}$, on a $S=\frac12\times 2\times 2\times 1=2$, ce qui est bien l'aire du triangle rectangle isocèle de côtés $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $S=\frac12 bc\sin\widehat A$ ».`,
    r`**Étape 1 — Calculer le rapport commun.**
La loi des sinus donne $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$. Ici $\frac{a}{\sin\widehat A}=\frac{3}{1/2}=6$.

**Étape 2 — Exprimer $b$.**
On obtient $b=6\sin\widehat B=6\sin\frac{\pi}{4}=6\times\frac{\sqrt2}{2}=3\sqrt2$.

**Étape 3 — Élever au carré.**
Ainsi $b^2=(3\sqrt2)^2=9\times 2=18$. La valeur cherchée est $18$.

> **Conclusion.** La valeur cherchée est $\boxed{18}$.`,
    r`**Étape 1 — Partir de la loi des sinus.**
Dans tout triangle $ABC$, on a $\frac{a}{\sin\widehat A}=2R$.

**Étape 2 — Isoler le sinus.**
En multipliant par $\sin\widehat A$ puis en divisant par $2R$, on obtient $a=2R\sin\widehat A$, donc $\sin\widehat A=\frac{a}{2R}$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à cette expression. D est correcte. Pour $a=2$ et $R=2$, on obtient $\sin\widehat A=\frac12$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin\widehat A=\frac{a}{2R}$ ».`,
    r`**Étape 1 — Énoncer la loi des sinus.**
Pour tout triangle $ABC$, on a $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}$.

**Étape 2 — Justifier l'égalité.**
L'aire $S$ s'écrit $S=\frac12 bc\sin\widehat A=\frac12 ca\sin\widehat B$. En divisant par $abc$, on obtient $\frac{\sin\widehat A}{a}=\frac{\sin\widehat B}{b}$, puis en prenant les inverses $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Pour un triangle équilatéral, les deux rapports valent $2R$.

> **Conclusion.** La réponse est « oui » : $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$ pour tout triangle $ABC$.`,
    r`**Étape 1 — Vérifier A, B et C.**
La loi des sinus donne $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=2R$. Les trois égalités A, B et C sont donc vraies.

**Étape 2 — Réfuter D.**
D est fausse : le rapport commun vaut $2R$ et non $R$. Par exemple, dans un triangle rectangle d'hypoténuse $a=2$ et $\widehat A=\frac{\pi}{2}$, on a $\frac{a}{\sin\widehat A}=2=2R$ avec $R=1$, et non $R=1$.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{a}{\sin\widehat A}=2R$ », la proposition B : « $\frac{b}{\sin\widehat B}=2R$ » et la proposition C : « $\frac{c}{\sin\widehat C}=2R$ ».`,
    r`**Étape 1 — Rappeler la formule de l'aire.**
Dans un triangle $ABC$, l'aire s'écrit $S=\frac12 bc\sin\widehat A$, où $b=CA$, $c=AB$ et $\widehat A$ est l'angle compris entre ces deux côtés.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à cette formule. B utilise le cosinus, C oublie le facteur $\frac12$ et D utilise un angle qui n'est pas compris entre $a$ et $b$.

**Étape 3 — Vérifier sur un exemple.**
Pour $b=3$, $c=4$ et $\widehat A=\frac{\pi}{2}$, on obtient $S=\frac12\times 3\times 4\times 1=6$, ce qui est l'aire du triangle rectangle de côtés $3$ et $4$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12 bc\sin\widehat A$ ».`,
    r`**Étape 1 — Calculer $\sin\widehat A$.**
On a $S=\frac12 bc\sin\widehat A$ avec $b=CA=4$ et $c=AB=3$. Donc $6=\frac12\times 4\times 3\times\sin\widehat A=6\sin\widehat A$, soit $\sin\widehat A=1$.

**Étape 2 — En déduire le triangle.**
Comme $\widehat A\in]0\,;\,\pi[$, on a $\widehat A=\frac{\pi}{2}$. Le triangle est rectangle en $A$, donc $a=BC=\sqrt{3^2+4^2}=5$ par le théorème de Pythagore.

**Étape 3 — Calculer $R$.**
La loi des sinus donne $a=2R\sin\widehat A=2R$, donc $R=\frac{a}{2}=\frac52=2{,}5$. La valeur cherchée est $2{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}5}$.`,
    r`**Étape 1 — Écrire les trois expressions de l'aire.**
On a $S=\frac12 bc\sin\widehat A=\frac12 ca\sin\widehat B=\frac12 ab\sin\widehat C$.

**Étape 2 — Diviser par $abc$.**
En divisant la première égalité par $abc$, on obtient $\frac{S}{abc}=\frac{\sin\widehat A}{2a}$, donc $\frac{\sin\widehat A}{a}=\frac{2S}{abc}$. Le même calcul vaut pour les autres angles.

**Étape 3 — Éliminer les distracteurs.**
A est l'inverse de la bonne expression, B divise par $2$ au lieu de multiplier et D oublie le facteur $2$. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{2S}{abc}$ ».`,
    r`**Étape 1 — Utiliser la loi des sinus.**
On a $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=2R$, donc $\frac{\sin\widehat A}{\sin\widehat B}=\frac{a}{b}$.

**Étape 2 — Comparer les rapports.**
Si $a>b$, alors $\frac{a}{b}>1$, donc $\frac{\sin\widehat A}{\sin\widehat B}>1$. Dans un triangle, les angles sont dans $]0\,;\,\pi[$ et le plus grand côté est opposé au plus grand angle ; ici $a>b$ entraîne $\widehat A>\widehat B$.

**Étape 3 — Conclure.**
L'implication est vraie. La réponse est positive. On peut vérifier avec un triangle $3$-$4$-$5$ : le côté $5$ est opposé à l'angle droit, le plus grand des trois angles.

> **Conclusion.** La réponse est « oui » : si $a>b$, alors $\widehat A>\widehat B$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est la formule de l'aire : vraie. C est la loi des sinus : vraie. D s'obtient en multipliant C par $\sin\widehat A$ : $a=2R\sin\widehat A$, donc D est vraie.

**Étape 2 — Réfuter B.**
B est fausse : le rapport commun vaut $2R$ et non $R$. Pour un triangle équilatéral de côté $a$, on a $\frac{a}{\sin\frac{\pi}{3}}=\frac{2a}{\sqrt3}=2R$, avec $R=\frac{a}{\sqrt3}$.

**Étape 3 — Conclure.**
Les égalités A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $S=\frac12 bc\sin\widehat A$ », la proposition C : « $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}$ » et la proposition D : « $a=2R\sin\widehat A$ ».`,
    r`**Étape 1 — Utiliser l'aire pour trouver $bc$.**
On a $S=\frac12 bc\sin\widehat A$. Avec $S=6\sqrt3$ et $\widehat A=\frac{\pi}{3}$, on obtient $6\sqrt3=\frac12 bc\times\frac{\sqrt3}{2}=\frac{\sqrt3}{4}bc$, donc $bc=24$.

**Étape 2 — Utiliser la loi des cosinus.**
La loi des cosinus donne $a^2=b^2+c^2-2bc\cos\widehat A=b^2+c^2-bc$. Avec $a=6$, on obtient $36=b^2+c^2-24$, donc $b^2+c^2=60$.

**Étape 3 — Calculer $(b+c)^2$.**
Ainsi $(b+c)^2=b^2+c^2+2bc=60+48=108$. La valeur cherchée est $108$.

> **Conclusion.** La valeur cherchée est $\boxed{108}$.`,
    r`**Étape 1 — Calculer le rapport commun.**
La loi des sinus donne $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$. Or $\frac{a}{\sin\widehat A}=\frac{4\sqrt6}{\sqrt3/2}=\frac{8\sqrt6}{\sqrt3}=8\sqrt2$.

**Étape 2 — Exprimer $b$.**
On obtient $b=8\sqrt2\sin\widehat B=8\sqrt2\times\frac{\sqrt2}{2}=8$.

**Étape 3 — Conclure.**
La valeur cherchée est $8$. On peut vérifier que le rapport $\frac{b}{\sin\widehat B}=\frac{8}{\sqrt2/2}=8\sqrt2$ coïncide bien avec $\frac{a}{\sin\widehat A}$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Appliquer la loi des sinus.**
On a $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$. Ici $\frac{a}{\sin\widehat A}=\frac{2}{1/2}=4$, donc $\frac{b}{\sin\widehat B}=4$, soit $\sin\widehat B=\frac{b}{4}=\frac{2\sqrt2}{4}=\frac{\sqrt2}{2}$.

**Étape 2 — Résoudre dans $]0\,;\,\pi[$.**
Les solutions de $\sin\widehat B=\frac{\sqrt2}{2}$ dans $]0\,;\,\pi[$ sont $\widehat B=\frac{\pi}{4}$ et $\widehat B=\frac{3\pi}{4}$.

**Étape 3 — Vérifier la compatibilité avec $\widehat A$.**
Pour $\widehat B=\frac{\pi}{4}$, on a $\widehat A+\widehat B=\frac{\pi}{6}+\frac{\pi}{4}=\frac{5\pi}{12}<\pi$. Pour $\widehat B=\frac{3\pi}{4}$, on a $\widehat A+\widehat B=\frac{\pi}{6}+\frac{3\pi}{4}=\frac{11\pi}{12}<\pi$. Les deux valeurs sont donc possibles : il y a deux valeurs.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Écrire la loi des sinus.**
On a $\sin\widehat B=\frac{b\sin\widehat A}{a}$. Avec $a<b$, on a $\frac{b}{a}>1$, donc il est possible que $\frac{b\sin\widehat A}{a}$ soit strictement compris entre $0$ et $1$.

**Étape 2 — Expliquer les deux solutions.**
L'équation $\sin\widehat B=k$ avec $0<k<1$ possède deux solutions dans $]0\,;\,\pi[$ : un angle aigu et son supplémentaire. Si les deux vérifient $\widehat A+\widehat B<\pi$, elles donnent deux triangles distincts.

**Étape 3 — Conclure.**
La loi des sinus peut donc conduire à deux valeurs possibles pour $\widehat B$. La réponse est positive. C'est le cas ambigu classique lorsque $a<b$ et que l'angle $\widehat A$ est aigu.

> **Conclusion.** La réponse est « oui » : lorsque $a<b$, la loi des sinus peut conduire à deux valeurs possibles pour $\widehat B$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la loi des sinus : vraie. B s'obtient en multipliant $\frac{a}{\sin\widehat A}=2R$ par $\sin\widehat A$ : vraie. D est la formule de l'aire : vraie.

**Étape 2 — Réfuter C.**
C est fausse : le rapport commun vaut $2R$ et non $R$. Pour un triangle rectangle d'hypoténuse $a=2$ et de rayon circonscrit $R=1$, on a $\frac{a}{\sin\frac{\pi}{2}}=2=2R\ne R$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$ », la proposition B : « $a=2R\sin\widehat A$ » et la proposition D : « $S=\frac12 bc\sin\widehat A$ ».`,
    r`**Étape 1 — Calculer $a$ par la loi des sinus.**
On a $a=2R\sin\widehat A=2\times 2\times\sin\frac{\pi}{3}=4\times\frac{\sqrt3}{2}=2\sqrt3$. Donc $a^2=12$.

**Étape 2 — Utiliser la loi des cosinus.**
On sait que $a^2=b^2+c^2-2bc\cos\widehat A=b^2+c^2-bc$. Or $b^2+c^2=(b+c)^2-2bc=36-2bc$. Donc $12=36-3bc$, d'où $3bc=24$ et $bc=8$.

**Étape 3 — Calculer l'aire.**
Ainsi $S=\frac12 bc\sin\widehat A=\frac12\times 8\times\frac{\sqrt3}{2}=2\sqrt3$, donc $S^2=4\times 3=12$. La valeur cherchée est $12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
  ],
  "1re-produit-scalaire-p10-s5": [
    r`**Étape 1 — Identifier les coefficients.**
Pour $d:3x+4y-10=0$, on a $a=3$, $b=4$, $c=-10$ et $\Omega=O(0\,;\,0)$.

**Étape 2 — Appliquer la formule.**
La distance vaut $\frac{|3\times 0+4\times 0-10|}{\sqrt{3^2+4^2}}=\frac{|-10|}{5}=\frac{10}{5}=2$.

**Étape 3 — Conclure.**
La distance cherchée est $2$. On peut vérifier que le point $H(1{,}2\,;\,1{,}6)$ de la droite est le pied de la perpendiculaire et que $OH=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la formule.**
Dans un repère orthonormé, la distance de $\Omega(x_0\,;\,y_0)$ à la droite $d:ax+by+c=0$ est $d(\Omega,d)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.

**Étape 2 — Identifier la proposition.**
La proposition B reproduit cette formule. A oublie la racine carrée, C oublie la valeur absolue et D inverse le quotient.

**Étape 3 — Vérifier sur un exemple.**
Pour $\Omega=O$ et $d:x-1=0$, on a $d(O,d)=\frac{|0-1|}{\sqrt{1}}=1$. La formule donne bien la distance de l'origine à la droite $x=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$ ».`,
    r`**Étape 1 — Étudier le numérateur.**
Pour tous réels $x_0,y_0$, la valeur absolue $|ax_0+by_0+c|$ est positive ou nulle.

**Étape 2 — Étudier le dénominateur.**
Comme $(a\,;\,b)\ne(0\,;\,0)$, on a $a^2+b^2>0$, donc $\sqrt{a^2+b^2}>0$. Le quotient d'un nombre positif ou nul par un nombre strictement positif est positif ou nul.

**Étape 3 — Conclure.**
L'inégalité proposée est donc vraie. La réponse est positive. Le quotient vaut $0$ exactement lorsque $\Omega$ appartient à la droite.

> **Conclusion.** La réponse est « oui » : $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}\ge 0$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $d:3x+4y+5=0$, on a $a=3$, $b=4$, $c=5$ et $A(1\,;\,2)$.

**Étape 2 — Appliquer la formule.**
On obtient $d(A,d)=\frac{|3\times 1+4\times 2+5|}{\sqrt{3^2+4^2}}=\frac{|3+8+5|}{5}=\frac{16}{5}=3{,}2$.

**Étape 3 — Conclure.**
La distance cherchée est $3{,}2$. On peut vérifier que le numérateur vaut $16$ et que le dénominateur vaut $5$, d'où le quotient $3{,}2$.

> **Conclusion.** La valeur cherchée est $\boxed{3{,}2}$.`,
    r`**Étape 1 — Lire les coefficients de l'équation.**
La droite $d$ a pour équation $2x-3y+1=0$. Un vecteur normal est donc formé des coefficients de $x$ et de $y$ : $\vec n(2\,;\,-3)$.

**Étape 2 — Identifier la proposition.**
Cette réponse correspond à la proposition D. A est le vecteur $(2\,;\,3)$, B et C sont des vecteurs directeurs ou opposés.

**Étape 3 — Vérifier l'orthogonalité.**
Un vecteur directeur de $d$ est $\vec u(3\,;\,2)$, car $2\times 3-3\times 2=0$. On vérifie que $\vec n\cdot\vec u=2\times 3+(-3)\times 2=6-6=0$.

> **Conclusion.** La bonne réponse est la proposition D : « $(2\,;\,-3)$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $d:3x+4y-5=0$, on a $a=3$, $b=4$, $c=-5$ et $A(1\,;\,1)$.

**Étape 2 — Appliquer la formule.**
La distance vaut $\frac{|3\times 1+4\times 1-5|}{\sqrt{3^2+4^2}}=\frac{|3+4-5|}{5}=\frac{2}{5}=0{,}4$.

**Étape 3 — Conclure.**
La distance cherchée est $0{,}4$. Le point $A$ est donc très proche de la droite $d$, ce qui est cohérent avec le fait que $3+4-5=2$ est petit devant $\sqrt{3^2+4^2}=5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Rappeler le cadre de la preuve.**
Soit $M(x\,;\,y)$ un point de $d:ax+by+c=0$. Le vecteur normal est $\vec n(a\,;\,b)$ et $\vec n\cdot\overrightarrow{\Omega M}=-(ax_0+by_0+c)$.

**Étape 2 — Identifier le cas d'égalité.**
Cauchy-Schwarz donne $|\vec n\cdot\overrightarrow{\Omega M}|\le\lVert\vec n\rVert\,\lVert\overrightarrow{\Omega M}\rVert$. L'égalité a lieu lorsque $\overrightarrow{\Omega M}$ est colinéaire à $\vec n$, c'est-à-dire lorsque $M$ est le pied de la perpendiculaire.

**Étape 3 — Éliminer les distracteurs.**
B correspond à un produit scalaire nul, C et D donneraient une distance nulle. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\overrightarrow{\Omega M}$ est colinéaire au vecteur normal $\vec n$ ».`,
    r`**Étape 1 — Utiliser l'équation de la droite.**
Un point $M(x\,;\,y)$ appartient à $d:ax+by+c=0$ si et seulement si $ax+by+c=0$.

**Étape 2 — Reconnaître un vecteur normal.**
Le vecteur $\vec n(a\,;\,b)$ vérifie $\vec n\cdot\overrightarrow{OM}=ax+by=-c$ pour tout $M\in d$. Il est donc orthogonal à tout vecteur directeur de $d$, donc normal à $d$.

**Étape 3 — Conclure.**
La réponse est positive. Par exemple, pour $d:2x-3y+1=0$, le vecteur $(2\,;\,-3)$ est bien normal à la droite.

> **Conclusion.** La réponse est « oui » : le vecteur $(a\,;\,b)$ est normal à la droite $ax+by+c=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $\Omega=O$, la formule donne $\frac{|c|}{\sqrt{a^2+b^2}}$ : vraie. B : le vecteur $(a\,;\,b)$ est normal à $d$ : vraie. C : une distance est toujours positive ou nulle : vraie.

**Étape 2 — Réfuter D.**
D est fausse : la formule générale dépend aussi de $x_0$ et $y_0$. Par exemple, pour $d:x-1=0$ et $\Omega(2\,;\,0)$, la distance vaut $1$ et non $\frac{|c|}{\sqrt{a^2+b^2}}=1$ ; pour $\Omega(3\,;\,0)$, elle vaut $2$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la distance de l'origine à $ax+by+c=0$ vaut $\frac{|c|}{\sqrt{a^2+b^2}}$ », la proposition B : « le vecteur $(a\,;\,b)$ est normal à la droite $ax+by+c=0$ » et la proposition C : « la distance d'un point à une droite est toujours positive ou nulle ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $d:5x-12y+26=0$, on a $a=5$, $b=-12$, $c=26$ et $\Omega=O(0\,;\,0)$.

**Étape 2 — Appliquer la formule.**
La distance vaut $\frac{|26|}{\sqrt{5^2+(-12)^2}}=\frac{26}{\sqrt{25+144}}=\frac{26}{\sqrt{169}}=\frac{26}{13}=2$.

**Étape 3 — Éliminer les distracteurs.**
A est la valeur du numérateur, B et D ne correspondent pas au calcul. C est correcte. On vérifie que $2$ est bien la distance de l'origine à la droite.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Choisir un point de $d_1$.**
Cherchons un point de $d_1:3x+4y-5=0$. Pour $x=1$, on obtient $3+4y-5=0$, donc $y=\frac12$. Le point $A(1\,;\,\frac12)$ appartient à $d_1$.

**Étape 2 — Calculer sa distance à $d_2$.**
La distance entre les deux parallèles est égale à la distance de $A$ à $d_2:3x+4y+15=0$. Elle vaut $\frac{|3\times 1+4\times\frac12+15|}{\sqrt{3^2+4^2}}=\frac{|3+2+15|}{5}=\frac{20}{5}=4$.

**Étape 3 — Conclure.**
La distance entre les deux droites est $4$. On peut vérifier directement que $\frac{|15-(-5)|}{\sqrt{3^2+4^2}}=\frac{20}{5}=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Se ramener à la distance d'un point à une droite.**
Soit $A$ un point de la première droite $ax+by+c=0$. La distance entre les deux droites parallèles est la distance de $A$ à la seconde droite $ax+by+c'=0$.

**Étape 2 — Appliquer la formule.**
Pour $A(x_A\,;\,y_A)$ sur la première droite, on a $ax_A+by_A=-c$. La distance vaut $\frac{|ax_A+by_A+c'|}{\sqrt{a^2+b^2}}=\frac{|-c+c'|}{\sqrt{a^2+b^2}}=\frac{|c-c'|}{\sqrt{a^2+b^2}}$.

**Étape 3 — Éliminer les distracteurs.**
A oublie la racine carrée, C utilise une somme et D inverse le quotient. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{|c-c'|}{\sqrt{a^2+b^2}}$ ».`,
    r`**Étape 1 — Interpréter la distance.**
La distance de $\Omega$ à $d$ est le minimum des longueurs $\Omega M$ lorsque $M$ parcourt $d$.

**Étape 2 — Utiliser la preuve.**
La preuve par Cauchy-Schwarz montre que $\Omega M\ge\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$, avec égalité lorsque $\overrightarrow{\Omega M}$ est colinéaire au vecteur normal $\vec n(a\,;\,b)$.

**Étape 3 — Conclure.**
Le point $M$ réalisant ce minimum est donc le pied de la perpendiculaire abaissée de $\Omega$ sur $d$. La réponse est positive. La distance est bien atteinte en ce point.

> **Conclusion.** La réponse est « oui » : la distance est atteinte au pied de la perpendiculaire abaissée de $\Omega$ sur la droite.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est la formule de la distance : vraie. C est le vecteur normal $(a\,;\,b)$ : vraie. D est la définition de la distance comme minimum des longueurs $\Omega M$ : vraie.

**Étape 2 — Réfuter B.**
B est fausse : le vecteur $(b\,;\,-a)$ est orthogonal à $(a\,;\,b)$, donc c'est un vecteur directeur de $d$, pas un vecteur normal. Par exemple, pour $d:x-1=0$, le vecteur $(0\,;\,-1)$ est directeur et non normal.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d(\Omega,d)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$ », la proposition C : « le vecteur $(a\,;\,b)$ est normal à $d$ » et la proposition D : « $d(\Omega,d)$ est la plus petite valeur de $\Omega M$ pour $M\in d$ ».`,
    r`**Étape 1 — Traduire la tangence.**
Un cercle de centre $A$ et de rayon $r$ est tangent à la droite $d$ si et seulement si la distance de $A$ à $d$ est égale à $r$.

**Étape 2 — Calculer la distance.**
Pour $A(1\,;\,2)$ et $d:3x+4y-5=0$, on obtient $d(A,d)=\frac{|3\times 1+4\times 2-5|}{\sqrt{3^2+4^2}}=\frac{|3+8-5|}{5}=\frac{6}{5}=1{,}2$.

**Étape 3 — Conclure.**
Le rayon vaut donc $r=1{,}2$. On peut vérifier que le cercle de rayon $1{,}2$ et de centre $A$ touche la droite en un unique point, le pied de la perpendiculaire.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}2}$.`,
    r`**Étape 1 — Trouver un point fixe de la famille.**
L'équation de $d_m$ s'écrit $m(x-y+1)+(x+y)=0$. Toutes les droites passent par le point $P$ solution de $x-y+1=0$ et $x+y=0$, soit $P\left(-\frac12\,;\,\frac12\right)$.

**Étape 2 — Majorer la distance.**
Pour toute droite $d_m$ passant par $P$, la distance de $A$ à $d_m$ est au plus $AP$, avec égalité lorsque $(d_m)$ est perpendiculaire à $(AP)$. Ici $AP^2=\left(2+\frac12\right)^2+\left(3-\frac12\right)^2=\left(\frac52\right)^2+\left(\frac52\right)^2=\frac{25}{2}=12{,}5$.

**Étape 3 — Vérifier que le maximum est atteint.**
La droite $d_0:x+y=0$ correspond à $m=0$. Son vecteur normal $(1\,;\,1)$ est colinéaire à $\overrightarrow{AP}\left(\frac52\,;\,\frac52\right)$, donc $d_0\perp(AP)$. La distance de $A$ à $d_0$ vaut $\frac{|2+3|}{\sqrt2}=\frac{5}{\sqrt2}$, de carré $12{,}5$. Le maximum est bien atteint.

> **Conclusion.** La valeur cherchée est $\boxed{12{,}5}$.`,
    r`**Étape 1 — Traduire la condition.**
La distance de $M(x\,;\,y)$ à $d:3x+4y-5=0$ vaut $\frac{|3x+4y-5|}{5}$. La condition s'écrit donc $|3x+4y-5|=5$.

**Étape 2 — Résoudre l'équation en valeur absolue.**
On obtient deux équations : $3x+4y-5=5$, soit $3x+4y-10=0$, ou $3x+4y-5=-5$, soit $3x+4y=0$.

**Étape 3 — Identifier l'ensemble.**
Ces deux équations représentent deux droites parallèles à $d$. L'ensemble cherché est donc la réunion de deux droites parallèles à $d$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « la réunion de deux droites parallèles à $d$ ».`,
    r`**Étape 1 — Interpréter la tangence.**
Un cercle de centre $\Omega$ et de rayon $r$ est tangent à une droite $d$ lorsqu'il possède exactement un point commun avec $d$.

**Étape 2 — Relier au rayon.**
La distance de $\Omega$ à $d$ est la longueur $\Omega H$, où $H$ est le pied de la perpendiculaire. Le cercle rencontre $d$ si et seulement si $\Omega H\le r$, et il est tangent lorsque $\Omega H=r$.

**Étape 3 — Conclure.**
On a donc bien $d(\Omega,d)=r$. La réponse est positive. Cette égalité est utilisée pour déterminer les tangentes à un cercle ou vérifier qu'une droite est tangente.

> **Conclusion.** La réponse est « oui » : si un cercle de centre $\Omega$ et de rayon $r$ est tangent à $d$, alors $d(\Omega,d)=r$.`,
    r`**Étape 1 — Vérifier A et B.**
A : la distance entre les parallèles vaut $\frac{|(-2)-4|}{\sqrt{1^2+1^2}}=\frac{6}{\sqrt2}=3\sqrt2$ : vraie. B : la distance de l'origine à $x+y+4=0$ vaut $\frac{|4|}{\sqrt2}=2\sqrt2$ : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : la distance de $(1\,;\,1)$ à $x+y+4=0$ vaut $\frac{|1+1+4|}{\sqrt2}=\frac{6}{\sqrt2}=3\sqrt2$ et non $6$. D est vraie : $d(M,d)=3$ équivaut à $\frac{|x_M+y_M+4|}{\sqrt2}=3$, soit $x_M+y_M+4=\pm 3\sqrt2$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la distance entre $x+y-2=0$ et $x+y+4=0$ vaut $3\sqrt2$ », la proposition B : « la distance de l'origine à $x+y+4=0$ vaut $2\sqrt2$ » et la proposition D : « si $d(M,d)=3$ avec $d:x+y+4=0$, alors $x_M+y_M+4=\pm 3\sqrt2$ ».`,
    r`**Étape 1 — Déterminer l'équation de $(AB)$.**
Le vecteur $\overrightarrow{AB}(3\,;\,4)$ est directeur de $(AB)$. Un vecteur normal est donc $\vec n(4\,;\,-3)$. La droite $(AB)$ a pour équation $4x-3y+c=0$. Comme $A(1\,;\,2)$ appartient à cette droite, $4-6+c=0$, donc $c=2$. Ainsi $(AB):4x-3y+2=0$.

**Étape 2 — Calculer la distance de $C$ à $(AB)$.**
La hauteur issue de $C$ est la distance de $C(-2\,;\,3)$ à $(AB)$. Elle vaut $\frac{|4\times(-2)-3\times 3+2|}{\sqrt{4^2+(-3)^2}}=\frac{|-8-9+2|}{5}=\frac{15}{5}=3$.

**Étape 3 — Vérifier par l'aire.**
L'aire du triangle vaut $\frac12|\det(\overrightarrow{AB},\overrightarrow{AC})|$ avec $\overrightarrow{AC}(-3\,;\,1)$, soit $\frac12|3\times 1-4\times(-3)|=\frac{15}{2}$. Comme $AB=5$, la hauteur vaut $\frac{2\times 15/2}{5}=3$. La valeur cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "1re-produit-scalaire-p10-s6": [
    r`**Étape 1 — Rappeler la propriété de l'orthocentre.**
Dans tout triangle $ABC$ d'orthocentre $H$, on a $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HC}\cdot\overrightarrow{HA}$.

**Étape 2 — Remplacer par la valeur donnée.**
Comme $\overrightarrow{HA}\cdot\overrightarrow{HB}=6$, on obtient $\overrightarrow{HB}\cdot\overrightarrow{HC}=6$.

**Étape 3 — Conclure.**
La valeur cherchée est $6$. Les trois produits scalaires sont égaux, donc $\overrightarrow{HC}\cdot\overrightarrow{HA}=6$ également.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Énoncer la propriété.**
Dans un triangle $ABC$ d'orthocentre $H$, les trois produits scalaires $\overrightarrow{HA}\cdot\overrightarrow{HB}$, $\overrightarrow{HB}\cdot\overrightarrow{HC}$ et $\overrightarrow{HC}\cdot\overrightarrow{HA}$ sont égaux.

**Étape 2 — Identifier la proposition.**
La proposition C reproduit cette égalité. A est fausse car le signe n'est pas opposé, B n'est vraie que dans des cas particuliers et D n'est pas une identité générale.

**Étape 3 — Vérifier sur un exemple.**
Pour $A(0\,;\,0)$, $B(4\,;\,0)$, $C(1\,;\,3)$, l'orthocentre est $H(1\,;\,1)$ et les trois produits scalaires valent $-2$. La proposition C est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition C : « $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HC}\cdot\overrightarrow{HA}$ ».`,
    r`**Étape 1 — Rappeler l'égalité.**
Dans un triangle $ABC$ d'orthocentre $H$, on a $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HC}\cdot\overrightarrow{HA}$.

**Étape 2 — Justifier par les hauteurs.**
En effet, $\overrightarrow{HA}\cdot\overrightarrow{HB}-\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HB}\cdot(\overrightarrow{HA}-\overrightarrow{HC})=\overrightarrow{HB}\cdot\overrightarrow{CA}=0$, car $(HB)$ est la hauteur issue de $B$ et $(HB)\perp(AC)$.

**Étape 3 — Conclure.**
L'égalité demandée est donc vraie. La réponse est positive. Le même argument par permutation donne les deux autres égalités.

> **Conclusion.** La réponse est « oui » : $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$ dans tout triangle $ABC$ d'orthocentre $H$.`,
    r`**Étape 1 — Utiliser la relation d'Euler.**
La relation $\overrightarrow{OH}=3\overrightarrow{OG}$ entraîne, en prenant les normes, $OH=3\,OG$, car $O$, $G$ et $H$ sont alignés dans cet ordre.

**Étape 2 — Remplacer par la donnée.**
Avec $OH=9$, on obtient $9=3\,OG$.

**Étape 3 — Résoudre.**
Donc $OG=\frac93=3$. La valeur cherchée est $3$. On peut vérifier que $OH=3\times 3=9$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la relation d'Euler.**
Pour un triangle $ABC$ de centre du cercle circonscrit $O$, d'orthocentre $H$ et de centre de gravité $G$, on a $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}=3\overrightarrow{OG}$.

**Étape 2 — Identifier la proposition.**
La proposition D correspond à cette relation. A est fausse en général, B a un signe opposé et C inverse le rapport $3$.

**Étape 3 — Vérifier sur un exemple.**
Pour un triangle dont le centre du cercle circonscrit est l'origine et dont les sommets sont $A(5\,;\,0)$, $B(0\,;\,5)$, $C(-3\,;\,4)$, on obtient $H(2\,;\,9)$ et $G\left(\frac23\,;\,3\right)$, donc $\overrightarrow{OH}=(2\,;\,9)=3\overrightarrow{OG}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\overrightarrow{OH}=3\overrightarrow{OG}$ ».`,
    r`**Étape 1 — Déterminer l'orthocentre.**
Dans le triangle $ABC$ avec $A(0\,;\,0)$, $B(4\,;\,0)$ et $C(1\,;\,3)$, le côté $(AB)$ est horizontal, donc la hauteur issue de $C$ est la droite $x=1$. Le côté $(BC)$ a pour vecteur $(-3\,;\,3)$, de pente $-1$ ; la hauteur issue de $A$ a donc pour pente $1$ et pour équation $y=x$. L'intersection donne $H(1\,;\,1)$.

**Étape 2 — Calculer les vecteurs.**
On a $\overrightarrow{HA}=(-1\,;\,-1)$ et $\overrightarrow{HB}=(3\,;\,-1)$.

**Étape 3 — Calculer le produit scalaire.**
Ainsi $\overrightarrow{HA}\cdot\overrightarrow{HB}=(-1)\times 3+(-1)\times(-1)=-3+1=-2$. La valeur cherchée est $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Écrire la différence.**
On a $\overrightarrow{HA}\cdot\overrightarrow{HB}-\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HB}\cdot(\overrightarrow{HA}-\overrightarrow{HC})=\overrightarrow{HB}\cdot\overrightarrow{CA}$.

**Étape 2 — Utiliser la hauteur issue de $B$.**
Comme $H$ est l'orthocentre, $(HB)$ est la hauteur issue de $B$, donc $(HB)\perp(AC)$. Le produit scalaire $\overrightarrow{HB}\cdot\overrightarrow{CA}$ est donc nul.

**Étape 3 — Éliminer les distracteurs.**
A est fausse car les droites sont perpendiculaires, B n'intervient pas et C est faux car $H$ n'est pas le centre du cercle circonscrit en général. La bonne raison est A.

> **Conclusion.** La bonne réponse est la proposition A : « $(HB)\perp(AC)$ ».`,
    r`**Étape 1 — Utiliser les deux hauteurs connues.**
On sait que $(AH)\perp(BC)$ et $(BH)\perp(AC)$. Il reste à montrer que $(CH)\perp(AB)$.

**Étape 2 — Raisonner avec les produits scalaires.**
La propriété de l'orthocentre donne $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HC}\cdot\overrightarrow{HA}$. En particulier $\overrightarrow{HC}\cdot(\overrightarrow{HA}-\overrightarrow{HB})=\overrightarrow{HC}\cdot\overrightarrow{BA}=0$, donc $(HC)\perp(AB)$.

**Étape 3 — Conclure.**
La troisième hauteur passe donc aussi par $H$. La réponse est positive. Les trois hauteurs sont concourantes en $H$.

> **Conclusion.** La réponse est « oui » : si $(AH)\perp(BC)$ et $(BH)\perp(AC)$, alors $(CH)\perp(AB)$.`,
    r`**Étape 1 — Vérifier A, B et C.**
La propriété de l'orthocentre donne l'égalité des trois produits scalaires. A, B et C sont donc les trois formes équivalentes de cette égalité : vraies.

**Étape 2 — Réfuter D.**
D est fausse : $\overrightarrow{HA}+\overrightarrow{HB}+\overrightarrow{HC}=\vec 0$ caractérise le centre de gravité, pas l'orthocentre. Par exemple, pour $A(0\,;\,0)$, $B(4\,;\,0)$, $C(1\,;\,3)$, l'orthocentre est $H(1\,;\,1)$ et la somme vaut $(-2\,;\,-2)\ne\vec 0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$ », la proposition B : « $\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HC}\cdot\overrightarrow{HA}$ » et la proposition C : « $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HC}\cdot\overrightarrow{HA}$ ».`,
    r`**Étape 1 — Utiliser la relation d'Euler.**
On a $\overrightarrow{OH}=3\overrightarrow{OG}$, donc en normes $OH=3\,OG$.

**Étape 2 — Remplacer par la donnée.**
Avec $OH=12$, on obtient $12=3\,OG$, donc $OG=\frac{12}{3}=4$.

**Étape 3 — Éliminer les distracteurs.**
A est le produit $3\times 12$, C recopie $OH$ et D est la moitié de $OH$. B est correcte. On peut vérifier que $3\times 4=12$.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Déterminer l'orthocentre.**
Le côté $(AB)$ est horizontal, donc la hauteur issue de $C(2\,;\,4)$ est la droite $x=2$. Le vecteur $\overrightarrow{BC}=(-4\,;\,4)$ a pour pente $-1$ ; la hauteur issue de $A$ a donc pour pente $1$ et pour équation $y=x$. L'intersection donne $H(2\,;\,2)$.

**Étape 2 — Calculer les vecteurs.**
On a $\overrightarrow{HA}=(-2\,;\,-2)$ et $\overrightarrow{HB}=(4\,;\,-2)$.

**Étape 3 — Calculer le produit scalaire.**
Ainsi $\overrightarrow{HA}\cdot\overrightarrow{HB}=(-2)\times 4+(-2)\times(-2)=-8+4=-4$. La valeur cherchée est $-4$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Simplifier la différence.**
On a $\overrightarrow{HA}\cdot\overrightarrow{HB}-\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HB}\cdot(\overrightarrow{HA}-\overrightarrow{HC})=\overrightarrow{HB}\cdot\overrightarrow{CA}$.

**Étape 2 — Reconnaître une hauteur.**
Comme $H$ est l'orthocentre, $(HB)$ est la hauteur issue de $B$, donc $(HB)\perp(AC)$, c'est-à-dire $(HB)\perp(CA)$. Le produit scalaire est donc nul.

**Étape 3 — Éliminer les distracteurs.**
A est fausse, B n'a pas de sens pour l'orthogonalité et D est une autre perpendicularité. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $(HB)\perp(CA)$ ».`,
    r`**Étape 1 — Énoncer la relation d'Euler.**
Pour un triangle $ABC$ de centre du cercle circonscrit $O$, d'orthocentre $H$ et de centre de gravité $G$, on a $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}=3\overrightarrow{OG}$.

**Étape 2 — Justifier la première égalité.**
Le point $H'$ défini par $\overrightarrow{OH'}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$ vérifie $\overrightarrow{BH'}=\overrightarrow{OA}+\overrightarrow{OC}$, donc $(BH')\perp(AC)$ car $\overrightarrow{OA}+\overrightarrow{OC}$ est orthogonal à $\overrightarrow{AC}$ dans le triangle isocèle $OAC$. De même $H'$ est sur les autres hauteurs, donc $H'=H$.

**Étape 3 — Conclure.**
La relation proposée est vraie. La réponse est positive. Elle s'écrit aussi $\overrightarrow{OH}=3\overrightarrow{OG}$.

> **Conclusion.** La réponse est « oui » : $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$ dans tout triangle $ABC$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est l'égalité $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$ : vraie. C est la relation d'Euler $\overrightarrow{OH}=3\overrightarrow{OG}$ : vraie. D est l'égalité complète des trois produits scalaires : vraie.

**Étape 2 — Réfuter B.**
B est fausse : la relation d'Euler est $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$ et non avec un signe moins devant $\overrightarrow{OC}$. Le point défini avec un signe moins ne vérifie pas $(BH)\perp(AC)$ en général.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$ », la proposition C : « $\overrightarrow{OH}=3\overrightarrow{OG}$ » et la proposition D : « $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}=\overrightarrow{HC}\cdot\overrightarrow{HA}$ ».`,
    r`**Étape 1 — Placer le triangle dans un repère.**
Comme $AB=AC=5$ et $BC=6$, la hauteur issue de $A$ passe par le milieu de $[BC]$. Posons $B(-3\,;\,0)$, $C(3\,;\,0)$ et $A(0\,;\,4)$, car $AB^2=3^2+4^2=25$.

**Étape 2 — Déterminer l'orthocentre.**
La hauteur issue de $A$ est l'axe des ordonnées. Le vecteur $\overrightarrow{AC}=(3\,;\,-4)$ a pour pente $-\frac43$, donc la hauteur issue de $B$ a pour pente $\frac34$ et pour équation $y=\frac34(x+3)$. En $x=0$, on obtient $y=\frac94$, donc $H\left(0\,;\,\frac94\right)$.

**Étape 3 — Calculer le produit scalaire.**
On a $\overrightarrow{HA}=\left(0\,;\,\frac74\right)$ et $\overrightarrow{HB}=\left(-3\,;\,-\frac94\right)$. Donc $\overrightarrow{HA}\cdot\overrightarrow{HB}=0\times(-3)+\frac74\times\left(-\frac94\right)=-\frac{63}{16}=-3{,}9375$.

> **Conclusion.** La valeur cherchée est $\boxed{-3{,}9375}$.`,
    r`**Étape 1 — Vérifier que $O$ est le centre du cercle circonscrit.**
On a $OA^2=5^2=25$, $OB^2=5^2=25$ et $OC^2=(-3)^2+4^2=25$. Les trois sommets sont donc sur le cercle de centre $O(0\,;\,0)$ et de rayon $5$.

**Étape 2 — Utiliser la relation d'Euler.**
La relation $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$ donne $H=A+B+C=(5+0-3\,;\,0+5+4)=(2\,;\,9)$.

**Étape 3 — Calculer $OH^2$.**
Ainsi $OH^2=2^2+9^2=4+81=85$. La valeur cherchée est $85$.

> **Conclusion.** La valeur cherchée est $\boxed{85}$.`,
    r`**Étape 1 — Identifier les hauteurs du triangle $HBC$.**
Dans le triangle $ABC$, $H$ est l'orthocentre, donc $(BH)\perp(AC)$ et $(CH)\perp(AB)$. Par conséquent, dans le triangle $HBC$, la droite $(CA)$ est perpendiculaire à $(BH)$ et la droite $(BA)$ est perpendiculaire à $(CH)$.

**Étape 2 — Reconnaître les hauteurs.**
Les droites $(CA)$ et $(BA)$ sont donc deux hauteurs du triangle $HBC$. Elles se coupent en $A$.

**Étape 3 — Conclure.**
Le point $A$ est l'intersection de deux hauteurs du triangle $HBC$, c'est donc son orthocentre. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $A$ ».`,
    r`**Étape 1 — Utiliser les hauteurs du triangle $ABC$.**
Comme $H$ est l'orthocentre de $ABC$, on a $(BH)\perp(AC)$ et $(CH)\perp(AB)$.

**Étape 2 — Interpréter dans le triangle $HBC$.**
Dans le triangle $HBC$, la droite $(CA)$ est perpendiculaire au côté $(BH)$ et passe par $C$ : c'est la hauteur issue de $C$. De même, $(BA)$ est la hauteur issue de $B$. Ces deux hauteurs se coupent en $A$.

**Étape 3 — Conclure.**
Le point $A$ est donc l'orthocentre du triangle $HBC$. La réponse est positive. On peut vérifier que $(HA)\perp(BC)$, ce qui est la troisième hauteur.

> **Conclusion.** La réponse est « oui » : si $H$ est l'orthocentre de $ABC$, alors $A$ est l'orthocentre de $HBC$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la relation d'Euler vectorielle : vraie. B est sa forme $\overrightarrow{OH}=3\overrightarrow{OG}$ : vraie. D est l'égalité des produits scalaires de l'orthocentre : vraie.

**Étape 2 — Réfuter C.**
C est fausse en général : $O$, $G$ et $H$ ne sont pas confondus. Par exemple, dans un triangle non équilatéral, $OH=3\,OG>OG$, donc $\overrightarrow{OH}\ne\overrightarrow{OG}$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$ », la proposition B : « $\overrightarrow{OH}=3\overrightarrow{OG}$ » et la proposition D : « $\overrightarrow{HA}\cdot\overrightarrow{HB}=\overrightarrow{HB}\cdot\overrightarrow{HC}$ ».`,
    r`**Étape 1 — Vérifier le centre du cercle circonscrit.**
On a $OA^2=5^2=25$, $OB^2=5^2=25$ et $OC^2=(-4)^2+3^2=25$. Le point $O(0\,;\,0)$ est donc bien le centre du cercle circonscrit au triangle $ABC$.

**Étape 2 — Calculer l'orthocentre.**
La relation d'Euler donne $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$, donc $H=A+B+C=(5+0-4\,;\,0+5+3)=(1\,;\,8)$.

**Étape 3 — Calculer le produit scalaire.**
On a $\overrightarrow{HA}=(4\,;\,-8)$ et $\overrightarrow{HB}=(-1\,;\,-3)$. Donc $\overrightarrow{HA}\cdot\overrightarrow{HB}=4\times(-1)+(-8)\times(-3)=-4+24=20$. La valeur cherchée est $20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
  ],
  "1re-produit-scalaire-p10-s7": [
    r`**Étape 1 — Rappeler l'invariance par rotation.**
Pour toute rotation $R$ et tous vecteurs $\vec u$ et $\vec v$, on a $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$.

**Étape 2 — Remplacer par la donnée.**
Comme $\vec u\cdot\vec v=3$, on obtient directement $(R\vec u)\cdot(R\vec v)=3$.

**Étape 3 — Conclure.**
La valeur cherchée est $3$. Une rotation ne modifie ni les normes ni l'angle entre les vecteurs, donc le produit scalaire est inchangé.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer la propriété.**
Une rotation est une isométrie : elle conserve les normes et les angles. Par conséquent, elle conserve le produit scalaire : $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à cette propriété. B introduit un signe opposé, C correspond au cas où les vecteurs sont colinéaires de même sens et D au cas orthogonal.

**Étape 3 — Vérifier sur un exemple.**
Pour $\vec u=(1\,;\,0)$, $\vec v=(0\,;\,1)$ et une rotation d'angle $\frac{\pi}{2}$, on a $R\vec u=(0\,;\,1)$ et $R\vec v=(-1\,;\,0)$, donc $(R\vec u)\cdot(R\vec v)=0=\vec u\cdot\vec v$.

> **Conclusion.** La bonne réponse est la proposition A : « $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$ ».`,
    r`**Étape 1 — Interpréter géométriquement.**
Le produit scalaire s'écrit $\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert\cos\theta$, où $\theta$ est l'angle entre $\vec u$ et $\vec v$.

**Étape 2 — Utiliser les propriétés d'une rotation.**
Une rotation conserve les normes : $\lVert R\vec u\rVert=\lVert\vec u\rVert$ et $\lVert R\vec v\rVert=\lVert\vec v\rVert$. Elle conserve aussi les angles, donc l'angle entre $R\vec u$ et $R\vec v$ est encore $\theta$.

**Étape 3 — Conclure.**
Ainsi $(R\vec u)\cdot(R\vec v)=\lVert\vec u\rVert\,\lVert\vec v\rVert\cos\theta=\vec u\cdot\vec v$. La réponse est positive. C'est l'invariance par isométrie.

> **Conclusion.** La réponse est « oui » : $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$ pour toute rotation $R$.`,
    r`**Étape 1 — Utiliser la conservation des normes.**
Une rotation conserve les normes des vecteurs : $\lVert R\vec u\rVert=\lVert\vec u\rVert$.

**Étape 2 — Calculer la norme de $\vec u$.**
Dans le repère orthonormé, $\lVert\vec u\rVert=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 3 — Conclure.**
On obtient donc $\lVert R\vec u\rVert=5$. On peut vérifier que $R\vec u\cdot R\vec u=\vec u\cdot\vec u=25$, donc la norme est bien conservée.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Écrire l'effet de la rotation d'angle $\frac{\pi}{2}$.**
Dans un repère orthonormé direct, la rotation d'angle $\frac{\pi}{2}$ envoie le vecteur $\vec i(1\,;\,0)$ sur $\vec j(0\,;\,1)$ et le vecteur $\vec j(0\,;\,1)$ sur $-\vec i(-1\,;\,0)$.

**Étape 2 — Appliquer la linéarité.**
Pour $\vec u(x\,;\,y)=x\vec i+y\vec j$, on obtient $R\vec u=xR\vec i+yR\vec j=x\vec j-y\vec i=(-y\,;\,x)$.

**Étape 3 — Éliminer les distracteurs.**
A, B et D ne correspondent pas à ce calcul. C est correcte. Pour $\vec u=(1\,;\,0)$, on trouve bien $(0\,;\,1)$, image attendue par rotation d'angle $\frac{\pi}{2}$.

> **Conclusion.** La bonne réponse est la proposition C : « $(-y\,;\,x)$ ».`,
    r`**Étape 1 — Calculer le produit scalaire initial.**
On a $\vec u\cdot\vec v=2\times 3+1\times(-1)=6-1=5$.

**Étape 2 — Utiliser l'invariance par rotation.**
La rotation $R$ conserve le produit scalaire, donc $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v=5$.

**Étape 3 — Vérifier par le calcul direct.**
On a $R\vec u=(-1\,;\,2)$ et $R\vec v=(1\,;\,3)$, donc $(R\vec u)\cdot(R\vec v)=(-1)\times 1+2\times 3=-1+6=5$. Le résultat est confirmé.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Analyser les transformations proposées.**
Une rotation, une translation et une symétrie orthogonale sont des isométries : elles conservent les normes et les angles, donc le produit scalaire.

**Étape 2 — Étudier l'homothétie.**
Une homothétie de rapport $2$ transforme $\vec u$ en $2\vec u$ et $\vec v$ en $2\vec v$. Alors $(2\vec u)\cdot(2\vec v)=4(\vec u\cdot\vec v)$. Le produit scalaire est multiplié par $4$, et non conservé.

**Étape 3 — Éliminer les distracteurs.**
A, B et C sont des isométries. D est correcte. Pour $\vec u=\vec v=(1\,;\,0)$, le produit initial vaut $1$ et son image vaut $4$.

> **Conclusion.** La bonne réponse est la proposition D : « une homothétie de rapport $2$ ».`,
    r`**Étape 1 — Agir sur les vecteurs.**
Une translation $T$ ne modifie pas les vecteurs : si $A'=T(A)$ et $B'=T(B)$, alors $\overrightarrow{A'B'}=\overrightarrow{AB}$. Ainsi $T\vec u=\vec u$ et $T\vec v=\vec v$.

**Étape 2 — Calculer le produit scalaire.**
On obtient $(T\vec u)\cdot(T\vec v)=\vec u\cdot\vec v$. La translation ne change donc ni les longueurs, ni les angles, ni le produit scalaire.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Pour $\vec u=(1\,;\,2)$ et $\vec v=(3\,;\,-1)$, le produit vaut $1$ avant et après translation.

> **Conclusion.** La réponse est « oui » : $(T\vec u)\cdot(T\vec v)=\vec u\cdot\vec v$ pour une translation $T$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : une rotation est une isométrie, donc elle conserve les normes : vraie. B : elle conserve les angles, donc le produit scalaire : vraie. C : une translation conserve les vecteurs, donc le produit scalaire : vraie.

**Étape 2 — Réfuter D.**
D est fausse : une homothétie de rapport $2$ transforme $\vec u$ en $2\vec u$ et $\vec v$ en $2\vec v$, donc le produit scalaire est multiplié par $4$. Pour $\vec u=\vec v=(1\,;\,0)$, il passe de $1$ à $4$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « une rotation conserve les normes des vecteurs », la proposition B : « une rotation conserve le produit scalaire de deux vecteurs » et la proposition C : « une translation conserve le produit scalaire de deux vecteurs ».`,
    r`**Étape 1 — Rappeler l'expression analytique.**
Dans un repère orthonormé, si $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$, alors $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Utiliser l'invariance par rotation.**
Une rotation $R$ conserve le produit scalaire. Si $R\vec u$ a pour coordonnées $(X\,;\,Y)$ et $R\vec v$ a pour coordonnées $(X'\,;\,Y')$, alors $XX'+YY'=xx'+yy'$. L'expression analytique reste donc inchangée.

**Étape 3 — Éliminer les distracteurs.**
A, C et D sont contraires à cette invariance. B est correcte. C'est cette propriété qui rend la formule indépendante du repère orthonormé direct choisi.

> **Conclusion.** La bonne réponse est la proposition B : « reste inchangée ».`,
    r`**Étape 1 — Calculer le produit scalaire initial.**
On a $\vec u\cdot\vec v=2\times 1+1\times 4=2+4=6$.

**Étape 2 — Utiliser l'invariance par rotation.**
La rotation $R$ conserve le produit scalaire, donc $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v=6$, quelle que soit la valeur de l'angle $\frac{\pi}{4}$.

**Étape 3 — Conclure.**
La valeur cherchée est $6$. On évite ainsi le calcul des coordonnées des vecteurs images, qui ferait intervenir $\cos\frac{\pi}{4}$ et $\sin\frac{\pi}{4}$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser la formule du produit scalaire.**
On a $\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert\cos\theta$ et $(R\vec u)\cdot(R\vec v)=\lVert R\vec u\rVert\,\lVert R\vec v\rVert\cos\theta'$, où $\theta'$ est l'angle entre les images.

**Étape 2 — Exploiter l'égalité.**
Comme $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$, que $R$ conserve les normes et que les vecteurs sont non nuls, on obtient $\cos\theta'=\cos\theta$, donc $\theta'=\theta$. Les normes sont également conservées.

**Étape 3 — Éliminer les distracteurs.**
B, C et D sont contraires à l'invariance. A est correcte. Une rotation est une isométrie : elle conserve les longueurs et les angles.

> **Conclusion.** La bonne réponse est la proposition A : « $R$ conserve les normes et les angles ».`,
    r`**Étape 1 — Exprimer la différence.**
On a $R\vec u-R\vec v=R(\vec u-\vec v)$, car $R$ est linéaire.

**Étape 2 — Utiliser la conservation des normes.**
Une rotation conserve les normes, donc $\lVert R(\vec u-\vec v)\rVert=\lVert\vec u-\vec v\rVert$.

**Étape 3 — Conclure.**
On obtient bien $\lVert R\vec u-R\vec v\rVert=\lVert\vec u-\vec v\rVert$. La réponse est positive. C'est la conservation des distances par une isométrie.

> **Conclusion.** La réponse est « oui » : $\lVert R\vec u-R\vec v\rVert=\lVert\vec u-\vec v\rVert$ pour toute rotation $R$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est l'invariance du produit scalaire par rotation : vraie. C est la conservation des normes : vraie. D s'obtient en appliquant l'égalité A : si $(R\vec u)\cdot(R\vec v)=0$, alors $\vec u\cdot\vec v=0$ : vraie.

**Étape 2 — Réfuter B.**
B est fausse : une translation conserve les vecteurs et donc le produit scalaire, sans le multiplier par $2$. Pour $\vec u=\vec v=(1\,;\,0)$, le produit reste $1$ après translation.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$ », la proposition C : « $\lVert R\vec u\rVert=\lVert\vec u\rVert$ » et la proposition D : « si $(R\vec u)\cdot(R\vec v)=0$, alors $\vec u\cdot\vec v=0$ ».`,
    r`**Étape 1 — Calculer les vecteurs initiaux.**
On a $\overrightarrow{CA}=(2-1\,;\,1-1)=(1\,;\,0)$ et $\overrightarrow{CB}=(3-1\,;\,0-1)=(2\,;\,-1)$.

**Étape 2 — Utiliser l'invariance par rotation.**
La rotation de centre $C$ transforme $\overrightarrow{CA}$ en $\overrightarrow{CA'}$ et $\overrightarrow{CB}$ en $\overrightarrow{CB'}$. Elle conserve le produit scalaire, donc $\overrightarrow{CA'}\cdot\overrightarrow{CB'}=\overrightarrow{CA}\cdot\overrightarrow{CB}$.

**Étape 3 — Calculer.**
On obtient $\overrightarrow{CA}\cdot\overrightarrow{CB}=1\times 2+0\times(-1)=2$. La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le produit scalaire initial.**
On a $\vec u\cdot\vec v=1\times 3+2\times 1=3+2=5$ et $\lVert\vec u\rVert^2=1^2+2^2=5$.

**Étape 2 — Simplifier $R^{-1}(\vec w)$.**
Comme $R$ est linéaire, $\vec w=R\vec u+R\vec v=R(\vec u+\vec v)$. En appliquant $R^{-1}$, on obtient $R^{-1}(\vec w)=\vec u+\vec v$.

**Étape 3 — Calculer le produit scalaire demandé.**
Ainsi $\vec u\cdot R^{-1}(\vec w)=\vec u\cdot(\vec u+\vec v)=\lVert\vec u\rVert^2+\vec u\cdot\vec v=5+5=10$. La valeur cherchée est $10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Utiliser l'invariance du produit scalaire.**
On a $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$. Or $\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert\cos\theta$ et $(R\vec u)\cdot(R\vec v)=\lVert R\vec u\rVert\,\lVert R\vec v\rVert\cos\theta'$, où $\theta'$ est l'angle entre les images.

**Étape 2 — Comparer les angles.**
Comme $R$ conserve les normes, $\lVert R\vec u\rVert=\lVert\vec u\rVert$ et $\lVert R\vec v\rVert=\lVert\vec v\rVert$. Les vecteurs étant non nuls, on obtient $\cos\theta'=\cos\theta$, donc $\theta'=\theta$ car les angles sont dans $[0\,;\,\pi]$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C modifient l'angle. D est correcte. Une rotation ne change pas l'angle entre deux vecteurs.

> **Conclusion.** La bonne réponse est la proposition D : « $\theta$ ».`,
    r`**Étape 1 — Caractériser l'orthogonalité.**
Deux vecteurs $\vec u$ et $\vec v$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=0$.

**Étape 2 — Utiliser l'invariance par rotation.**
Pour une rotation $R$, on a $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$. Donc $(R\vec u)\cdot(R\vec v)=0$ équivaut à $\vec u\cdot\vec v=0$.

**Étape 3 — Conclure.**
Deux vecteurs orthogonaux restent donc orthogonaux après rotation. La réponse est négative : une rotation ne peut pas les rendre non orthogonaux.

> **Conclusion.** La réponse est « non » : une rotation conserve l'orthogonalité.`,
    r`**Étape 1 — Vérifier A et B.**
A est l'invariance du produit scalaire par rotation : vraie. B est la conservation des normes : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : une rotation conserve les angles, elle ne les multiplie pas par $2$. D est vraie : si $(R\vec u)\cdot(R\vec v)=0$, l'égalité $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$ donne $\vec u\cdot\vec v=0$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(R\vec u)\cdot(R\vec v)=\vec u\cdot\vec v$ », la proposition B : « $\lVert R\vec u\rVert=\lVert\vec u\rVert$ » et la proposition D : « si $(R\vec u)\cdot(R\vec v)=0$, alors $\vec u\cdot\vec v=0$ ».`,
    r`**Étape 1 — Utiliser la linéarité de $R$.**
On a $R\vec u+R\vec v=R(\vec u+\vec v)$ et $R\vec u-R\vec v=R(\vec u-\vec v)$.

**Étape 2 — Utiliser la conservation des normes.**
Une rotation conserve les normes, donc $\lVert R(\vec u+\vec v)\rVert^2=\lVert\vec u+\vec v\rVert^2$ et $\lVert R(\vec u-\vec v)\rVert^2=\lVert\vec u-\vec v\rVert^2$. L'expression demandée vaut donc $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2$.

**Étape 3 — Calculer par polarisation.**
Cette différence vaut $4\vec u\cdot\vec v$. Or $\lVert\vec u+\vec v\rVert^2=4+9+2\vec u\cdot\vec v=16$, donc $2\vec u\cdot\vec v=3$ et $4\vec u\cdot\vec v=6$. La valeur cherchée est $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
  ],
  "1re-produit-scalaire-p11-s0": [
    r`**Étape 1 — Réciter la définition.**
Pour deux vecteurs non nuls $\vec u$ et $\vec v$, le produit scalaire est défini par
$$\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert\cos(\vec u,\vec v).$$
Le cosinus de l'angle intervient, avec le produit des normes.

**Étape 2 — Éliminer les autres propositions.**
A additionne les normes au lieu de les multiplier : c'est faux. C divise par le cosinus, ce qui n'a aucun sens lorsque l'angle est droit : c'est faux. D utilise le sinus au lieu du cosinus : c'est faux.

**Étape 3 — Conclure.**
La formule correcte est celle de la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\lVert\vec u\rVert\lVert\vec v\rVert\cos(\vec u,\vec v)$ ».`,
    r`**Étape 1 — Écrire la formule en coordonnées.**
Dans un repère orthonormé, si $\vec u(x;y)$ et $\vec v(x';y')$, alors $\vec u\cdot\vec v=xx'+yy'$.

**Étape 2 — Appliquer aux données.**
Ici $x=3$, $y=4$, $x'=2$ et $y'=-1$, donc
$$\vec u\cdot\vec v=3\times 2+4\times(-1)=6-4=2.$$

**Étape 3 — Vérifier le signe.**
Le résultat est positif : c'est cohérent avec un angle aigu entre les deux vecteurs.

> **Conclusion.** $\vec u\cdot\vec v=\boxed{2}$.`,
    r`**Étape 1 — Rappeler la formule de la norme.**
Dans un repère orthonormé, la norme d'un vecteur $\vec u(x;y)$ vaut $\lVert\vec u\rVert=\sqrt{x^2+y^2}$.

**Étape 2 — Calculer.**
Avec $x=3$ et $y=4$,
$$\lVert\vec u\rVert=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5.$$

**Étape 3 — Relier au carré scalaire.**
On peut vérifier que $\vec u\cdot\vec u=3^2+4^2=25$, et $\sqrt{25}=5$. La norme est bien $5$.

> **Conclusion.** $\lVert\vec u\rVert$ vaut « 5 ».`,
    r`**Étape 1 — Justifier A et D.**
Le produit scalaire est symétrique : $\vec u\cdot\vec v=\vec v\cdot\vec u$, donc A est vraie. En factorisant par $2$ dans la définition, $(2\vec u)\cdot\vec v=2(\vec u\cdot\vec v)$ : D est vraie.

**Étape 2 — Réfuter B.**
Pour $\vec u(1;0)$, $\vec u\cdot\vec u=1^2+0^2=1$, qui est différent de $0$. En fait $\vec u\cdot\vec u=\lVert\vec u\rVert^2$ ne s'annule que pour $\vec u=\vec 0$. B est fausse.

**Étape 3 — Justifier C et conclure.**
Pour des vecteurs non nuls, $\vec u\cdot\vec v=0$ équivaut à $\cos(\vec u,\vec v)=0$, donc à l'angle droit : $\vec u\perp\vec v$. C est vraie. Les affirmations correctes sont A, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=\vec v\cdot\vec u$ », C : « Si $\vec u$ et $\vec v$ sont non nuls, $\vec u\cdot\vec v=0 \iff \vec u\perp\vec v$ » et D : « $(2\vec u)\cdot\vec v=2(\vec u\cdot\vec v)$ ».`,
    r`**Étape 1 — Relier le signe à l'angle.**
Pour des vecteurs non nuls, $\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert\cos(\vec u,\vec v)$. Comme les normes sont positives, le signe du produit scalaire est celui du cosinus.

**Étape 2 — Étudier le cas d'un angle obtus.**
Si l'angle $(\vec u,\vec v)$ est obtus, il est compris strictement entre $\frac{\pi}{2}$ et $\pi$, donc son cosinus est strictement négatif. Ainsi $\vec u\cdot\vec v<0$.

**Étape 3 — Éliminer les autres propositions.**
A correspond à un angle aigu, B à un angle droit, C à tort car le signe se lit sur le cosinus. La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « strictement négatif ».`,
    r`**Étape 1 — Appliquer la formule en coordonnées.**
Dans un repère orthonormé, $\vec u(x;y)\cdot\vec v(x';y')=xx'+yy'$.

**Étape 2 — Calculer.**
Ici $x=1$, $y=-2$, $x'=-3$ et $y'=4$, donc
$$\vec u\cdot\vec v=1\times(-3)+(-2)\times 4=-3-8=-11.$$

**Étape 3 — Vérifier le signe.**
Le produit scalaire est négatif : l'angle entre $\vec u$ et $\vec v$ est donc obtus. On peut le confirmer avec les normes : $\lVert\vec u\rVert=\sqrt{5}$ et $\lVert\vec v\rVert=5$, d'où $\cos(\vec u,\vec v)=\frac{-11}{5\sqrt{5}}<0$.

> **Conclusion.** $\vec u\cdot\vec v=\boxed{-11}$.`,
    r`**Étape 1 — Reconnaître le carré scalaire.**
Pour tout vecteur $\vec u(x;y)$, on a $\vec u\cdot\vec u=\lVert\vec u\rVert^2=x^2+y^2$.

**Étape 2 — Calculer.**
Avec $x=2$ et $y=-3$,
$$\vec u\cdot\vec u=2^2+(-3)^2=4+9=13.$$

**Étape 3 — Vérifier.**
La norme vaut $\lVert\vec u\rVert=\sqrt{13}\approx 3{,}61$ et son carré redonne bien $13$. Le résultat est positif, comme attendu pour un carré scalaire.

> **Conclusion.** $\vec u\cdot\vec u=\boxed{13}$.`,
    r`**Étape 1 — Réciter la propriété d'orthogonalité.**
Pour deux vecteurs non nuls $\vec u$ et $\vec v$, on a l'équivalence $\vec u\cdot\vec v=0 \iff \vec u\perp\vec v$.

**Étape 2 — Interpréter géométriquement.**
Ici $\vec u$ et $\vec v$ sont non nuls et $\vec u\cdot\vec v=0$ : les vecteurs sont donc orthogonaux. Des vecteurs directeurs orthogonaux signifient que les droites qui les portent sont perpendiculaires.

**Étape 3 — Conclure.**
Il ne s'agit pas de droites parallèles, puisque dans ce cas les vecteurs seraient colinéaires et le produit scalaire ne serait pas nul en général.

> **Conclusion.** Les droites sont « perpendiculaires ».`,
    r`**Étape 1 — Justifier A et B.**
Le produit scalaire est linéaire par rapport à chaque variable : en développant par distributivité, $(\vec u+\vec v)\cdot\vec w=\vec u\cdot\vec w+\vec v\cdot\vec w$ : A est vraie, et $\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w$ : B est vraie.

**Étape 2 — Justifier C.**
$\vec u\cdot\vec u=\lVert\vec u\rVert^2\ge 0$, et $\lVert\vec u\rVert=0$ si et seulement si $\vec u=\vec 0$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
La symétrie donne $\vec u\cdot\vec v=\vec v\cdot\vec u$ et non l'opposé, donc D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\vec u+\vec v)\cdot\vec w=\vec u\cdot\vec w+\vec v\cdot\vec w$ », B : « $\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w$ » et C : « $\vec u\cdot\vec u\ge 0$, avec égalité si et seulement si $\vec u=\vec 0$ ».`,
    r`**Étape 1 — Se ramener au projeté orthogonal.**
Le vecteur $\overrightarrow{AC}$ se décompose en $\overrightarrow{AH}+\overrightarrow{HC}$, où $H$ est le projeté orthogonal de $C$ sur $(AB)$. Comme $\overrightarrow{HC}$ est orthogonal à $\overrightarrow{AB}$, on a $\overrightarrow{AB}\cdot\overrightarrow{HC}=0$.

**Étape 2 — Développer.**
Ainsi
$$\vec u\cdot\vec v=\overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AB}\cdot\overrightarrow{AH}+\overrightarrow{AB}\cdot\overrightarrow{HC}=\overrightarrow{AB}\cdot\overrightarrow{AH}.$$
Or $\overrightarrow{AB}$ et $\overrightarrow{AH}$ sont colinéaires sur la droite $(AB)$, donc leur produit scalaire vaut $\overline{AB}\times\overline{AH}$.

**Étape 3 — Conclure.**
On retrouve la formule de la projection : la bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\overline{AB}\times\overline{AH}$ ».`,
    r`**Étape 1 — Développer par bilinéarité.**
On a
$$(2\vec u+\vec v)\cdot\vec u=2(\vec u\cdot\vec u)+\vec v\cdot\vec u.$$

**Étape 2 — Calculer chaque produit scalaire.**
Avec $\vec u(2;1)$ et $\vec v(-1;3)$ : $\vec u\cdot\vec u=2^2+1^2=5$ et $\vec v\cdot\vec u=-1\times 2+3\times 1=1$.

**Étape 3 — Conclure.**
On obtient $2\times 5+1=11$. On peut vérifier directement : $2\vec u+\vec v=(3;5)$ et $(3;5)\cdot(2;1)=6+5=11$.

> **Conclusion.** $(2\vec u+\vec v)\cdot\vec u=\boxed{11}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
Pour tout vecteur $\vec u(x;y)$, le carré scalaire vaut $\vec u\cdot\vec u=\lVert\vec u\rVert^2=x^2+y^2$. La norme, elle, est sa racine carrée : $\lVert\vec u\rVert=\sqrt{x^2+y^2}$.

**Étape 2 — Éliminer les propositions fausses.**
A reprend l'erreur de l'élève : c'est faux. B limite la formule aux vecteurs unitaires, ce qui est faux : $\vec u\cdot\vec u=\lVert\vec u\rVert^2$ pour tout vecteur. D est fausse : pour $\vec u(1;0)$, $\vec u\cdot\vec u=1$.

**Étape 3 — Conclure.**
La proposition C donne la bonne formule, valable pour tout vecteur $\vec u$.

> **Conclusion.** La bonne réponse est la proposition C : « C'est faux : $\vec u\cdot\vec u=\lVert\vec u\rVert^2$ pour tout vecteur $\vec u$. ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$\overrightarrow{AB}=(x_B-x_A;y_B-y_A)=(3-1;5-2)=(2;3)$ et $\overrightarrow{AC}=(-2-1;5-2)=(-3;3)$.

**Étape 2 — Appliquer la formule du produit scalaire.**
Dans le repère orthonormé,
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times(-3)+3\times 3=-6+9=3.$$

**Étape 3 — Vérifier.**
Le résultat est positif, donc l'angle $\widehat{BAC}$ est aigu. C'est cohérent avec la configuration.

> **Conclusion.** $\overrightarrow{AB}\cdot\overrightarrow{AC}=\boxed{3}$.`,
    r`**Étape 1 — Utiliser la définition.**
$\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert\cos(\vec u,\vec v)$, avec $\lVert\vec u\rVert>0$ et $\lVert\vec v\rVert>0$.

**Étape 2 — Étudier le cosinus.**
L'angle vaut $\frac{2\pi}{3}$, qui est compris strictement entre $\frac{\pi}{2}$ et $\pi$ : c'est un angle obtus. Or $\cos\frac{2\pi}{3}=-\frac{1}{2}<0$.

**Étape 3 — Conclure sur le signe.**
Le produit de nombres positifs par un cosinus négatif est négatif : $\vec u\cdot\vec v<0$. La règle du formulaire est bien respectée.

> **Conclusion.** Le produit scalaire est « négatif ».`,
    r`**Étape 1 — Justifier A et C.**
Si l'un des vecteurs est nul, le produit scalaire est nul par définition : A est vraie. Si l'angle $(\vec u,\vec v)$ est aigu, il est compris strictement entre $0$ et $\frac{\pi}{2}$, donc $\cos(\vec u,\vec v)>0$ et $\vec u\cdot\vec v>0$ : C est vraie.

**Étape 2 — Réfuter B.**
Prenons deux vecteurs de sens opposés, par exemple $\vec u(1;0)$ et $\vec v(-1;0)$ : $\vec u\cdot\vec v=-1<0$. B est fausse.

**Étape 3 — Réfuter D et conclure.**
Si $\vec u\perp\vec v$ avec $\vec u\neq\vec 0$ et $\vec v\neq\vec 0$, alors $\vec u\cdot\vec v=0$ sans qu'aucun vecteur soit nul : D est fausse. Les affirmations correctes sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $\vec u=\vec 0$ ou $\vec v=\vec 0$, alors $\vec u\cdot\vec v=0$. » et C : « Si l'angle $(\vec u,\vec v)$ est aigu, alors $\vec u\cdot\vec v>0$. ».`,
    r`**Étape 1 — Calculer les produits scalaires utiles.**
Avec $\vec u(1;2)$ et $\vec v(-3;1)$ : $\vec u\cdot\vec u=1+4=5$, $\vec v\cdot\vec v=9+1=10$ et $\vec u\cdot\vec v=-3+2=-1$.

**Étape 2 — Développer l'expression.**
Par bilinéarité,
$$(3\vec u-2\vec v)\cdot(\vec u+\vec v)=3\vec u\cdot\vec u+3\vec u\cdot\vec v-2\vec v\cdot\vec u-2\vec v\cdot\vec v.$$

**Étape 3 — Remplacer et réduire.**
On obtient $3\times 5+3\times(-1)-2\times(-1)-2\times 10=15-3+2-20=-6$.

> **Conclusion.** L'expression vaut $\boxed{-6}$.`,
    r`**Étape 1 — Traduire l'orthogonalité.**
Dans un repère orthonormé, $\vec u\cdot\vec v=0$ équivaut à $xx'+yy'=0$.

**Étape 2 — Écrire l'équation.**
Avec $\vec u(x;3)$ et $\vec v(2;-1)$, on obtient $x\times 2+3\times(-1)=0$, soit $2x-3=0$.

**Étape 3 — Résoudre et vérifier.**
$2x=3$ donne $x=\frac{3}{2}=1{,}5$. On vérifie : $\vec u(1{,}5;3)\cdot\vec v(2;-1)=3-3=0$. Géométriquement, le produit scalaire nul traduit bien l'orthogonalité de $\vec u$ et de $\vec v$.

> **Conclusion.** La valeur cherchée est $x=\boxed{1.5}$.`,
    r`**Étape 1 — Reconnaître la propriété.**
L'égalité $\vec u\cdot\vec v=\vec v\cdot\vec u$ signifie que l'on peut échanger les deux vecteurs sans changer le produit scalaire : c'est la symétrie du produit scalaire.

**Étape 2 — Écarter les autres propriétés.**
La bilinéarité concerne le développement d'une somme ou d'un multiple : $(a\vec u+b\vec v)\cdot\vec w=a\,\vec u\cdot\vec w+b\,\vec v\cdot\vec w$. La positivité concerne $\vec u\cdot\vec u\ge 0$. Aucune ne correspond à l'égalité écrite.

**Étape 3 — Conclure.**
La propriété traduite est donc la symétrie.

> **Conclusion.** L'égalité traduit la « symétrie » du produit scalaire.`,
    r`**Étape 1 — Justifier A, B et D.**
Dans un repère orthonormé, la formule du produit scalaire en coordonnées est $\vec u\cdot\vec v=xx'+yy'$ : A est vraie. La norme vaut $\lVert\vec u\rVert=\sqrt{x^2+y^2}$ : B est vraie. En prenant $\vec v=\vec u$, on a $\vec u\cdot\vec u=x^2+y^2=\lVert\vec u\rVert^2$ : D est vraie.

**Étape 2 — Réfuter C.**
La formule $xx'+yy'$ n'est valable que dans un repère orthonormé. Dans un repère quelconque, les axes ne sont ni orthogonaux ni de même unité, et cette expression ne donne pas le produit scalaire en général. C est fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=xx'+yy'$ », B : « $\lVert\vec u\rVert=\sqrt{x^2+y^2}$ » et D : « $\lVert\vec u\rVert^2=\vec u\cdot\vec u$ ».`,
    r`**Étape 1 — Développer par bilinéarité.**
On a
$$\vec u\cdot(2\vec v-3\vec w)=2\,(\vec u\cdot\vec v)-3\,(\vec u\cdot\vec w).$$

**Étape 2 — Remplacer les données.**
Avec $\vec u\cdot\vec v=12$ et $\vec u\cdot\vec w=-5$,
$$2\times 12-3\times(-5)=24+15=39.$$

**Étape 3 — Vérifier le signe.**
Le second terme est précédé d'un signe moins et $\vec u\cdot\vec w$ est négatif : les deux contributions s'ajoutent en valeur absolue, d'où un résultat positif et supérieur à $24$.

> **Conclusion.** $\vec u\cdot(2\vec v-3\vec w)=\boxed{39}$.`,
  ],
  "1re-produit-scalaire-p11-s1": [
    r`**Étape 1 — Développer le carré scalaire.**
$\lVert\vec u+\vec v\rVert^2=(\vec u+\vec v)\cdot(\vec u+\vec v)$. En développant par bilinéarité :
$$(\vec u+\vec v)\cdot(\vec u+\vec v)=\vec u\cdot\vec u+\vec u\cdot\vec v+\vec v\cdot\vec u+\vec v\cdot\vec v.$$

**Étape 2 — Utiliser la symétrie et le carré scalaire.**
Comme $\vec u\cdot\vec v=\vec v\cdot\vec u$ et $\vec u\cdot\vec u=\lVert\vec u\rVert^2$, on obtient
$$\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2.$$

**Étape 3 — Éliminer les autres propositions.**
A oublie le terme $2\,\vec u\cdot\vec v$ : faux. B comporte un signe moins, valable pour $\lVert\vec u-\vec v\rVert^2$ : faux. D remplace $\vec u\cdot\vec v$ par $\lVert\vec u\rVert\lVert\vec v\rVert$, ce qui n'est vrai que pour des vecteurs colinéaires de même sens : faux. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$ ».`,
    r`**Étape 1 — Écrire l'identité.**
Pour tous vecteurs $\vec u$ et $\vec v$,
$$\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2.$$

**Étape 2 — Remplacer les données.**
Avec $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=2$ et $\vec u\cdot\vec v=4$,
$$\lVert\vec u+\vec v\rVert^2=3^2+2\times 4+2^2=9+8+4=21.$$

**Étape 3 — Vérifier.**
On a $\lVert\vec u+\vec v\rVert=\sqrt{21}\approx 4{,}58$, ce qui respecte l'inégalité triangulaire $\lVert\vec u+\vec v\rVert\le 3+2=5$.

> **Conclusion.** $\lVert\vec u+\vec v\rVert^2=\boxed{21}$.`,
    r`**Étape 1 — Appliquer l'identité.**
$\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$.

**Étape 2 — Calculer.**
Avec $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=2$ et $\vec u\cdot\vec v=0$,
$$\lVert\vec u+\vec v\rVert^2=2^2+2\times 0+2^2=4+0+4=8.$$

**Étape 3 — Interpréter.**
Ici $\vec u\cdot\vec v=0$, donc les vecteurs sont orthogonaux : le terme croisé s'annule et il reste la somme des carrés des normes, comme dans le théorème de Pythagore.

> **Conclusion.** $\lVert\vec u+\vec v\rVert^2$ vaut « 8 ».`,
    r`**Étape 1 — Justifier A et B.**
En développant $(\vec u+\vec v)\cdot(\vec u+\vec v)$ par bilinéarité, on trouve $\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$ : A est vraie. De même, $(\vec u-\vec v)\cdot(\vec u-\vec v)=\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$ : B est vraie.

**Étape 2 — Justifier C.**
En additionnant les deux développements, les termes $2\,\vec u\cdot\vec v$ et $-2\,\vec u\cdot\vec v$ s'annulent : on obtient $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$. C est vraie.

**Étape 3 — Réfuter D et conclure.**
Prenons $\vec u(1;0)$ et $\vec v(0;1)$ : $\lVert\vec u-\vec v\rVert^2=1^2+(-1)^2=2$, tandis que $\lVert\vec u\rVert^2-\lVert\vec v\rVert^2=1-1=0$. D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$ », B : « $\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$ » et C : « $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$ ».`,
    r`**Étape 1 — Développer le carré scalaire.**
$\lVert\vec u-\vec v\rVert^2=(\vec u-\vec v)\cdot(\vec u-\vec v)=\vec u\cdot\vec u-\vec u\cdot\vec v-\vec v\cdot\vec u+\vec v\cdot\vec v$.

**Étape 2 — Simplifier.**
Par symétrie, $-\vec u\cdot\vec v-\vec v\cdot\vec u=-2\,\vec u\cdot\vec v$, donc
$$\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2.$$

**Étape 3 — Éliminer les autres propositions.**
B comporte le signe plus, qui correspond à $\lVert\vec u+\vec v\rVert^2$ : faux. C est fausse : avec $\vec u(1;0)$ et $\vec v(0;1)$, $\lVert\vec u-\vec v\rVert^2=2$ alors que $\lVert\vec u\rVert^2-\lVert\vec v\rVert^2=0$. D s'écrit aussi $(\lVert\vec u\rVert-\lVert\vec v\rVert)^2$, ce qui n'est pas l'identité de normes. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$ ».`,
    r`**Étape 1 — Écrire l'identité adaptée.**
Pour la différence,
$$\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2.$$

**Étape 2 — Remplacer les données.**
Avec $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=5$ et $\vec u\cdot\vec v=3$,
$$\lVert\vec u-\vec v\rVert^2=2^2-2\times 3+5^2=4-6+25=23.$$

**Étape 3 — Vérifier.**
Le résultat est positif, et $\lVert\vec u-\vec v\rVert=\sqrt{23}\approx 4{,}8$ est bien inférieur à $\lVert\vec u\rVert+\lVert\vec v\rVert=7$.

> **Conclusion.** $\lVert\vec u-\vec v\rVert^2=\boxed{23}$.`,
    r`**Étape 1 — Isoler le produit scalaire.**
L'identité $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$ donne
$$\vec u\cdot\vec v=\frac{1}{2}\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u\rVert^2-\lVert\vec v\rVert^2\right).$$

**Étape 2 — Calculer.**
On remplace $\lVert\vec u+\vec v\rVert^2=17$, $\lVert\vec u\rVert^2=4$ et $\lVert\vec v\rVert^2=9$ :
$$\vec u\cdot\vec v=\frac{1}{2}\left(17-4-9\right)=\frac{4}{2}=2.$$

**Étape 3 — Vérifier.**
On retrouve $4+2\times 2+9=17$. Le produit scalaire est positif, donc l'angle entre $\vec u$ et $\vec v$ est aigu.

> **Conclusion.** $\vec u\cdot\vec v=\boxed{2}$.`,
    r`**Étape 1 — Utiliser l'identité du parallélogramme.**
Pour tous vecteurs $\vec u$ et $\vec v$,
$$\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2).$$

**Étape 2 — Remplacer par les données.**
Avec $\lVert\vec u+\vec v\rVert=5$ et $\lVert\vec u-\vec v\rVert=3$,
$$5^2+3^2=25+9=34, \qquad\text{donc}\qquad 2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)=34.$$

**Étape 3 — Diviser par $2$.**
On obtient $\lVert\vec u\rVert^2+\lVert\vec v\rVert^2=\frac{34}{2}=17$. C'est une valeur positive, cohérente avec une somme de carrés de normes.

> **Conclusion.** $\lVert\vec u\rVert^2+\lVert\vec v\rVert^2$ vaut « 17 ».`,
    r`**Étape 1 — Justifier A.**
L'identité du carré donne $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$, donc en isolant $\vec u\cdot\vec v$ on obtient $\vec u\cdot\vec v=\frac{1}{2}\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u\rVert^2-\lVert\vec v\rVert^2\right)$. A est vraie.

**Étape 2 — Justifier B et D.**
De même, $\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$. En soustrayant membre à membre : $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\,\vec u\cdot\vec v$. Donc D est vraie, et en divisant par $4$ on retrouve B, vraie.

**Étape 3 — Réfuter C et conclure.**
C additionne les trois carrés au lieu de retrancher ceux de $\vec u$ et $\vec v$. Avec $\vec u(1;0)$ et $\vec v(0;1)$ : $\vec u\cdot\vec v=0$ alors que $\frac{1}{2}(2+1+1)=2$. C est fausse. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=\frac{1}{2}\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u\rVert^2-\lVert\vec v\rVert^2\right)$ », B : « $\vec u\cdot\vec v=\frac{1}{4}\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2\right)$ » et D : « $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\,\vec u\cdot\vec v$ ».`,
    r`**Étape 1 — Additionner les deux développements.**
On a $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$ et $\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$. En additionnant, les termes croisés s'annulent :
$$\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2).$$

**Étape 2 — Éliminer les autres propositions.**
A ajoute un terme $2\,\vec u\cdot\vec v$ qui n'a pas lieu d'être : faux. B oublie le facteur $2$ : faux. C ne tient pas compte des carrés des normes, et avec $\vec u(1;0)$ et $\vec v(0;1)$, la somme vaut $2+2=4$ et non $0$ : faux.

**Étape 3 — Conclure.**
La formule correcte est l'identité du parallélogramme, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$ ».`,
    r`**Étape 1 — Écrire l'identité.**
$$\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2.$$

**Étape 2 — Remplacer et résoudre.**
Avec $\lVert\vec u\rVert=4$, $\lVert\vec v\rVert=3$ et $\lVert\vec u+\vec v\rVert=5$ :
$$25=16+2\,\vec u\cdot\vec v+9, \qquad\text{donc}\qquad 2\,\vec u\cdot\vec v=25-25=0.$$
Ainsi $\vec u\cdot\vec v=0$.

**Étape 3 — Interpréter.**
Les vecteurs $\vec u$ et $\vec v$ sont orthogonaux : le triangle de côtés $3$, $4$ et $5$ est rectangle, ce qui est cohérent avec $3^2+4^2=5^2$.

> **Conclusion.** $\vec u\cdot\vec v=\boxed{0}$.`,
    r`**Étape 1 — Rappeler l'identité correcte.**
En développant $(\vec u+\vec v)\cdot(\vec u+\vec v)$, on obtient
$$\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2.$$

**Étape 2 — Montrer que la formule de l'élève est fausse.**
Prenons $\vec u(1;0)$ et $\vec v(1;0)$. Alors $\lVert\vec u+\vec v\rVert^2=2^2=4$, tandis que $\lVert\vec u\rVert^2+\lVert\vec v\rVert^2=1+1=2$. La formule de l'élève ne donne pas le bon résultat : elle n'est vraie que si $\vec u\cdot\vec v=0$.

**Étape 3 — Éliminer les propositions fausses.**
A reprend l'erreur : faux. C utilise un signe moins, qui correspond à $\lVert\vec u-\vec v\rVert^2$ : faux. D remplace $\vec u\cdot\vec v$ par $\lVert\vec u\rVert\lVert\vec v\rVert$ : faux. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « C'est faux : $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$. ».`,
    r`**Étape 1 — Écrire l'identité de la différence.**
$$\lVert\vec u-\vec v\rVert^2=\lVert\vec u\rVert^2-2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2.$$

**Étape 2 — Remplacer les données.**
Avec $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=5$ et $\vec u\cdot\vec v=-6$,
$$\lVert\vec u-\vec v\rVert^2=3^2-2\times(-6)+5^2=9+12+25=46.$$

**Étape 3 — Vérifier le signe.**
Le terme $-2\,\vec u\cdot\vec v$ devient positif puisque $\vec u\cdot\vec v=-6$ : la norme de la différence est plus grande que celle de la somme. Le résultat $46$ est cohérent.

> **Conclusion.** $\lVert\vec u-\vec v\rVert^2=\boxed{46}$.`,
    r`**Étape 1 — Relier le produit scalaire au cosinus.**
Pour tous vecteurs $\vec u$ et $\vec v$, $\vec u\cdot\vec v=\lVert\vec u\rVert\lVert\vec v\rVert\cos(\vec u,\vec v)$. En valeur absolue, $\lvert\vec u\cdot\vec v\rvert=\lVert\vec u\rVert\lVert\vec v\rVert\,\lvert\cos(\vec u,\vec v)\rvert$.

**Étape 2 — Utiliser l'encadrement du cosinus.**
Comme $\lvert\cos(\vec u,\vec v)\rvert\le 1$, on obtient $\lvert\vec u\cdot\vec v\rvert\le\lVert\vec u\rVert\lVert\vec v\rVert$. Cette inégalité s'appelle l'inégalité de Cauchy-Schwarz.

**Étape 3 — Conclure.**
Ce n'est pas le théorème de Pythagore, qui concerne les normes de vecteurs orthogonaux.

> **Conclusion.** L'inégalité porte le nom de « Cauchy-Schwarz ».`,
    r`**Étape 1 — Justifier A.**
L'identité du parallélogramme, obtenue en additionnant les développements de $\lVert\vec u+\vec v\rVert^2$ et $\lVert\vec u-\vec v\rVert^2$, est $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$ : A est vraie.

**Étape 2 — Justifier B.**
L'identité $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$ donne en isolant $\vec u\cdot\vec v$ : $\vec u\cdot\vec v=\frac{1}{2}\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u\rVert^2-\lVert\vec v\rVert^2\right)$ : B est vraie.

**Étape 3 — Réfuter C et D, puis conclure.**
En soustrayant les développements, on trouve $\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\,\vec u\cdot\vec v$ et non $2\,\vec u\cdot\vec v$ : C est fausse. D est fausse : avec $\vec u(1;0)$ et $\vec v(1;0)$, $\lVert\vec u+\vec v\rVert^2=4$ mais $\lVert\vec u\rVert^2+\lVert\vec v\rVert^2=2$. Les affirmations correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\lVert\vec u+\vec v\rVert^2+\lVert\vec u-\vec v\rVert^2=2(\lVert\vec u\rVert^2+\lVert\vec v\rVert^2)$ » et B : « $\vec u\cdot\vec v=\frac{1}{2}\left(\lVert\vec u+\vec v\rVert^2-\lVert\vec u\rVert^2-\lVert\vec v\rVert^2\right)$ ».`,
    r`**Étape 1 — Écrire l'identité et isoler le produit scalaire.**
$$\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2.$$

**Étape 2 — Remplacer les données.**
Avec $\lVert\vec u\rVert=2$, $\lVert\vec v\rVert=3$ et $\lVert\vec u+\vec v\rVert=4$ :
$$16=4+2\,\vec u\cdot\vec v+9, \qquad\text{donc}\qquad 2\,\vec u\cdot\vec v=16-13=3.$$

**Étape 3 — Diviser par $2$.**
On obtient $\vec u\cdot\vec v=\frac{3}{2}=1{,}5$. Ce résultat positif indique que l'angle entre $\vec u$ et $\vec v$ est aigu.

> **Conclusion.** $\vec u\cdot\vec v=\boxed{1.5}$.`,
    r`**Étape 1 — Relier $\vec u\cdot\vec v$ aux carrés des normes.**
En soustrayant les développements de $\lVert\vec u+\vec v\rVert^2$ et $\lVert\vec u-\vec v\rVert^2$, on obtient
$$\lVert\vec u+\vec v\rVert^2-\lVert\vec u-\vec v\rVert^2=4\,\vec u\cdot\vec v.$$

**Étape 2 — Remplacer les données.**
Avec $\lVert\vec u+\vec v\rVert=7$ et $\lVert\vec u-\vec v\rVert=3$,
$$4\,\vec u\cdot\vec v=7^2-3^2=49-9=40.$$

**Étape 3 — Diviser par $4$.**
Ainsi $\vec u\cdot\vec v=\frac{40}{4}=10$. On peut vérifier au passage que l'identité du parallélogramme donne $\lVert\vec u\rVert^2+\lVert\vec v\rVert^2=29$.

> **Conclusion.** $\vec u\cdot\vec v=\boxed{10}$.`,
    r`**Étape 1 — Utiliser l'inégalité triangulaire.**
Pour tous vecteurs $\vec u$ et $\vec v$, $\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$. Avec les données, $\lVert\vec u+\vec v\rVert\le 5+7=12$.

**Étape 2 — Montrer que la valeur $12$ est atteinte.**
L'égalité a lieu lorsque $\vec u$ et $\vec v$ sont colinéaires de même sens. Par exemple, si $\vec u=5\vec w$ et $\vec v=7\vec w$ avec $\lVert\vec w\rVert=1$, alors $\vec u+\vec v=12\vec w$ et $\lVert\vec u+\vec v\rVert=12$.

**Étape 3 — Conclure.**
La plus grande valeur possible est donc $12$.

> **Conclusion.** La plus grande valeur possible de $\lVert\vec u+\vec v\rVert$ est « 12 ».`,
    r`**Étape 1 — Justifier A et B.**
A est l'inégalité triangulaire, conséquence de $\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2\le\lVert\vec u\rVert^2+2\lVert\vec u\rVert\lVert\vec v\rVert+\lVert\vec v\rVert^2=(\lVert\vec u\rVert+\lVert\vec v\rVert)^2$. B est l'inégalité de Cauchy-Schwarz : A et B sont vraies.

**Étape 2 — Justifier C.**
$|\vec u\cdot\vec v|=\lVert\vec u\rVert\lVert\vec v\rVert$ signifie $\lvert\cos(\vec u,\vec v)\rvert=1$ (pour des vecteurs non nuls), donc $\cos(\vec u,\vec v)=\pm 1$ : l'angle vaut $0$ ou $\pi$, et les vecteurs sont colinéaires. C est vraie.

**Étape 3 — Réfuter D et conclure.**
D est fausse : avec $\vec u(1;0)$ et $\vec v(-1;0)$, $\lVert\vec u+\vec v\rVert=0$ alors que $\lVert\vec u\rVert+\lVert\vec v\rVert=2$. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\lVert\vec u+\vec v\rVert\le\lVert\vec u\rVert+\lVert\vec v\rVert$ », B : « $|\vec u\cdot\vec v|\le\lVert\vec u\rVert\lVert\vec v\rVert$ » et C : « Si $|\vec u\cdot\vec v|=\lVert\vec u\rVert\lVert\vec v\rVert$, alors $\vec u$ et $\vec v$ sont colinéaires. ».`,
    r`**Étape 1 — Développer le carré.**
Par bilinéarité,
$$\lVert2\vec u-\vec v\rVert^2=(2\vec u-\vec v)\cdot(2\vec u-\vec v)=4\lVert\vec u\rVert^2-4\,\vec u\cdot\vec v+\lVert\vec v\rVert^2.$$

**Étape 2 — Remplacer les données.**
Avec $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=2$ et $\vec u\cdot\vec v=3$ :
$$\lVert2\vec u-\vec v\rVert^2=4\times 9-4\times 3+2^2=36-12+4=28.$$

**Étape 3 — Vérifier.**
On a $\lVert2\vec u-\vec v\rVert=\sqrt{28}\approx 5{,}29$, ce qui reste inférieur à $\lVert2\vec u\rVert+\lVert\vec v\rVert=6+2=8$, conformément à l'inégalité triangulaire.

> **Conclusion.** $\lVert2\vec u-\vec v\rVert^2=\boxed{28}$.`,
  ],
  "1re-produit-scalaire-p11-s2": [
    r`**Étape 1 — Partir de la définition.**
Pour deux vecteurs non nuls, $\vec u\cdot\vec v=\lVert\vec u\rVert\lVert\vec v\rVert\cos(\vec u,\vec v)$.

**Étape 2 — Isoler le cosinus.**
Comme $\lVert\vec u\rVert>0$ et $\lVert\vec v\rVert>0$, on peut diviser par le produit des normes :
$$\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}.$$

**Étape 3 — Éliminer les autres propositions.**
A additionne les normes au dénominateur : faux. C inverse le quotient : faux. D élève les normes au carré au dénominateur : faux. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**
Dans le repère orthonormé, $\vec u\cdot\vec v=3\times 4+4\times 3=12+12=24$.

**Étape 2 — Calculer les normes.**
$\lVert\vec u\rVert=\sqrt{3^2+4^2}=\sqrt{25}=5$ et $\lVert\vec v\rVert=\sqrt{4^2+3^2}=\sqrt{25}=5$. Leur produit vaut $5\times 5=25$.

**Étape 3 — Appliquer la formule du cosinus.**
$$\cos(\vec u,\vec v)=\frac{24}{25}=0{,}96.$$
Le cosinus est positif et inférieur à $1$ : l'angle est aigu.

> **Conclusion.** $\cos(\vec u,\vec v)=\boxed{0.96}$.`,
    r`**Étape 1 — Traduire le produit scalaire nul.**
Pour des vecteurs non nuls, $\vec u\cdot\vec v=\lVert\vec u\rVert\lVert\vec v\rVert\cos(\vec u,\vec v)=0$. Comme $\lVert\vec u\rVert\lVert\vec v\rVert\neq 0$, on en déduit $\cos(\vec u,\vec v)=0$.

**Étape 2 — Utiliser l'intervalle de l'angle.**
L'angle $(\vec u,\vec v)$ est compris dans $[0\,;\pi]$. Dans cet intervalle, le seul angle dont le cosinus est nul est $\frac{\pi}{2}$.

**Étape 3 — Conclure.**
On retrouve que des vecteurs de produit scalaire nul sont orthogonaux. La mesure demandée est $\frac{\pi}{2}$, à écrire « pi/2 ».

> **Conclusion.** L'angle $(\vec u,\vec v)$ mesure « pi/2 » radians.`,
    r`**Étape 1 — Justifier A et B.**
Dans un repère orthonormé, $\vec u\cdot\vec v=xx'+yy'$, donc $\vec u\perp\vec v \iff xx'+yy'=0$ : A est vraie. Pour des vecteurs non nuls, $\vec u\cdot\vec v=0 \iff \cos(\vec u,\vec v)=0 \iff \vec u\perp\vec v$ : B est vraie.

**Étape 2 — Réfuter C.**
Prenons $\vec u(1;0)$ et $\vec v(0;1)$ : $\vec u\cdot\vec v=1\times 0+0\times 1=0$, pourtant aucun des deux vecteurs n'est nul. C est fausse.

**Étape 3 — Justifier D et conclure.**
Dans un triangle $ABC$ rectangle en $A$, les côtés $[AB]$ et $[AC]$ sont perpendiculaires, donc les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux : leur produit scalaire est nul. D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Dans un repère orthonormé, $\vec u(x;y)\perp\vec v(x';y') \iff xx'+yy'=0$. », B : « Pour deux vecteurs non nuls, $\vec u\perp\vec v \iff \vec u\cdot\vec v=0$. » et D : « Dans un triangle $ABC$ rectangle en $A$, on a $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$. ».`,
    r`**Étape 1 — Reconnaître l'angle droit.**
Le triangle $ABC$ est rectangle en $A$, donc les droites $(AB)$ et $(AC)$ sont perpendiculaires et les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux.

**Étape 2 — Appliquer la propriété d'orthogonalité.**
Deux vecteurs orthogonaux ont un produit scalaire nul :
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=0.$$

**Étape 3 — Éliminer les autres propositions.**
A et B correspondent au produit des longueurs, qui est le produit scalaire si les vecteurs sont colinéaires de même sens, pas orthogonaux. D correspond au carré de la longueur $BC$, qui intervient dans le théorème de Pythagore. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Calculer le produit scalaire.**
$\vec u\cdot\vec v=3\times 3+4\times(-4)=9-16=-7$.

**Étape 2 — Calculer les normes.**
$\lVert\vec u\rVert=\sqrt{3^2+4^2}=5$ et $\lVert\vec v\rVert=\sqrt{3^2+(-4)^2}=5$, donc $\lVert\vec u\rVert\lVert\vec v\rVert=25$.

**Étape 3 — Appliquer la formule.**
$$\cos(\vec u,\vec v)=\frac{-7}{25}=-0{,}28.$$
Le cosinus est négatif : l'angle entre $\vec u$ et $\vec v$ est obtus, ce qui est cohérent avec le signe du produit scalaire.

> **Conclusion.** $\cos(\vec u,\vec v)=\boxed{-0.28}$.`,
    r`**Étape 1 — Écrire la formule du cosinus.**
Pour des vecteurs non nuls, $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}$.

**Étape 2 — Remplacer les données.**
Ici $\vec u\cdot\vec v=6$, $\lVert\vec u\rVert=3$ et $\lVert\vec v\rVert=4$, donc
$$\cos(\vec u,\vec v)=\frac{6}{3\times 4}=\frac{6}{12}=\frac{1}{2}=0{,}5.$$

**Étape 3 — Interpréter.**
Le cosinus vaut $\frac{1}{2}$, ce qui correspond à un angle de $\frac{\pi}{3}$, bien compris dans $[0\,;\pi]$. Le résultat est cohérent.

> **Conclusion.** $\cos(\vec u,\vec v)=\boxed{0.5}$.`,
    r`**Étape 1 — En déduire le cosinus.**
Pour des vecteurs non nuls, $\vec u\cdot\vec v=0$ entraîne $\cos(\vec u,\vec v)=0$ puisque le produit des normes n'est pas nul.

**Étape 2 — Trouver la mesure en radians.**
L'angle $(\vec u,\vec v)$ appartient à $[0\,;\pi]$ et son cosinus est nul : il vaut donc $\frac{\pi}{2}$ radians, soit un angle droit.

**Étape 3 — Convertir en degrés.**
$$\frac{\pi}{2}\text{ rad}=\frac{180^\circ}{2}=90^\circ.$$
La mesure de l'angle en degrés est donc $90$.

> **Conclusion.** L'angle $(\vec u,\vec v)$ mesure « 90 » degrés.`,
    r`**Étape 1 — Justifier A et B.**
Par définition, l'angle entre deux vecteurs non nuls est compté dans $[0\,;\pi]$ : A est vraie. La formule $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}$ est obtenue en isolant le cosinus dans la définition : B est vraie.

**Étape 2 — Justifier C.**
Si $\cos(\vec u,\vec v)=1$, alors $\vec u\cdot\vec v=\lVert\vec u\rVert\lVert\vec v\rVert$ et l'angle, qui appartient à $[0\,;\pi]$, vaut $0$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
Si $\cos(\vec u,\vec v)<0$, alors le produit scalaire est négatif et l'angle est obtus, situé dans $]\frac{\pi}{2}\,;\pi]$, et non aigu. D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'angle $(\vec u,\vec v)$ est compris dans $[0\,;\pi]$. », B : « $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}$. » et C : « Si $\cos(\vec u,\vec v)=1$, alors l'angle est nul. ».`,
    r`**Étape 1 — Tester la proposition A.**
Avec $\vec u(2;5)$ et $\vec v(-5;2)$ : $\vec u\cdot\vec v=2\times(-5)+5\times 2=-10+10=0$. Les vecteurs sont orthogonaux : A convient.

**Étape 2 — Tester les autres propositions.**
Pour B $(5;2)$ : $2\times 5+5\times 2=20\neq 0$. Pour C $(2;-5)$ : $2\times 2+5\times(-5)=4-25=-21\neq 0$. Pour D $(-2;-5)$ : $2\times(-2)+5\times(-5)=-4-25=-29\neq 0$. Aucune de ces propositions ne convient.

**Étape 3 — Conclure.**
Dans un repère orthonormé, l'orthogonalité se teste par $xx'+yy'=0$. La seule bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $(-5;2)$ ».`,
    r`**Étape 1 — Appliquer la formule du cosinus.**
$$\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}=\frac{-3}{2\times 3}.$$

**Étape 2 — Simplifier.**
On obtient $\cos(\vec u,\vec v)=-\frac{3}{6}=-\frac{1}{2}=-0{,}5$.

**Étape 3 — Interpréter.**
Le cosinus négatif indique un angle obtus ; précisément, $\cos\frac{2\pi}{3}=-\frac{1}{2}$, donc l'angle mesure $\frac{2\pi}{3}$. Le signe est cohérent avec $\vec u\cdot\vec v=-3<0$.

> **Conclusion.** $\cos(\vec u,\vec v)=\boxed{-0.5}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
Pour des vecteurs non nuls, $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}$ : le dénominateur est le produit des normes, et non leur somme.

**Étape 2 — Montrer l'erreur sur un exemple.**
Prenons $\vec u(1;0)$ et $\vec v(1;0)$ : $\vec u\cdot\vec v=1$, $\lVert\vec u\rVert+\lVert\vec v\rVert=2$, donc la formule de l'élève donnerait $\frac{1}{2}$, alors que l'angle est nul et que son cosinus vaut $1$. La formule est bien fausse.

**Étape 3 — Éliminer les autres propositions.**
A divise par $\lVert\vec u+\vec v\rVert$, qui ne correspond pas à la définition : faux. B prétend la formule exacte : faux. C inverse numérateur et dénominateur : faux. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « C'est faux : $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}$. ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$\overrightarrow{AB}=(4-1;3-2)=(3;1)$ et $\overrightarrow{AC}=(2-1;5-2)=(1;3)$.

**Étape 2 — Calculer le produit scalaire et les normes.**
$\overrightarrow{AB}\cdot\overrightarrow{AC}=3\times 1+1\times 3=6$. De plus $\lVert\overrightarrow{AB}\rVert=\sqrt{10}$ et $\lVert\overrightarrow{AC}\rVert=\sqrt{10}$, donc le produit des normes vaut $10$.

**Étape 3 — Appliquer la formule du cosinus.**
$$\cos\widehat{BAC}=\frac{6}{10}=0{,}6.$$
Le cosinus est positif : l'angle $\widehat{BAC}$ est aigu.

> **Conclusion.** $\cos\widehat{BAC}=\boxed{0.6}$.`,
    r`**Étape 1 — Calculer le produit scalaire.**
$\vec u\cdot\vec v=4\times 2+(-1)\times 8=8-8=0$.

**Étape 2 — Utiliser la caract\u00e9risation de l'orthogonalit\u00e9.**
Les vecteurs $\vec u$ et $\vec v$ sont non nuls, et leur produit scalaire est nul : ils sont donc orthogonaux.

**Étape 3 — Conclure.**
La réponse à la question est affirmative.

> **Conclusion.** Les vecteurs $\vec u$ et $\vec v$ sont orthogonaux : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Avec $\vec u(1;2)$ et $\vec v(-2;1)$ : $\vec u\cdot\vec v=1\times(-2)+2\times 1=-2+2=0$. Dans un repère orthonormé, cela signifie que $\vec u\perp\vec v$ : A est vraie.

**Étape 2 — Réfuter B et justifier C.**
$\vec u\cdot\vec v>0$ signifie que $\cos(\vec u,\vec v)>0$, donc que l'angle est aigu et non obtus : B est fausse. Si $\vec u\cdot\vec v=0$ avec des vecteurs non nuls, alors $\cos(\vec u,\vec v)=0$ et l'angle mesure $\frac{\pi}{2}$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
Pour des vecteurs non nuls, $\lvert\cos(\vec u,\vec v)\rvert\le 1$ d'après l'inégalité de Cauchy-Schwarz : le cosinus ne peut jamais valoir $2$. D est fausse. Les affirmations correctes sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Dans un repère orthonormé, $\vec u(1;2)$ et $\vec v(-2;1)$ sont orthogonaux. » et C : « Si $\vec u\cdot\vec v=0$ avec $\vec u\neq\vec 0$ et $\vec v\neq\vec 0$, alors l'angle $(\vec u,\vec v)$ mesure $\frac{\pi}{2}$. ».`,
    r`**Étape 1 — Annuler le produit scalaire.**
Le triangle $ABC$ est rectangle en $A$, donc les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux et
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=0.$$

**Étape 2 — Calculer $BC^2$.**
D'après le théorème de Pythagore, $BC^2=AB^2+AC^2=3^2+4^2=9+16=25$.

**Étape 3 — Additionner.**
On obtient $\overrightarrow{AB}\cdot\overrightarrow{AC}+BC^2=0+25=25$. Le produit scalaire nul est bien la traduction de l'angle droit en $A$.

> **Conclusion.** L'expression vaut $\boxed{25}$.`,
    r`**Étape 1 — Écrire la condition d'orthogonalité.**
Dans un repère orthonormé, $\vec u(x;y)$ et $\vec v(x';y')$ sont orthogonaux si et seulement si $xx'+yy'=0$.

**Étape 2 — Appliquer aux vecteurs.**
Avec $\vec u(1;2)$ et $\vec v(x;3)$, la condition devient $1\times x+2\times 3=0$, soit $x+6=0$.

**Étape 3 — Résoudre et vérifier.**
On trouve $x=-6$. Vérification : $\vec v(-6;3)$ et $\vec u(1;2)$ donnent $\vec u\cdot\vec v=-6+6=0$. Les vecteurs sont bien orthogonaux.

> **Conclusion.** La valeur cherchée est $x=\boxed{-6}$.`,
    r`**Étape 1 — Calculer le produit scalaire.**
$\vec u\cdot\vec v=2\times 0+0\times(-5)=0$. Les vecteurs sont orthogonaux, et tous les deux non nuls.

**Étape 2 — Appliquer la formule du cosinus.**
$$\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}=\frac{0}{2\times 5}=0.$$

**Étape 3 — Conclure.**
L'angle $(\vec u,\vec v)$ vaut $\frac{\pi}{2}$ et son cosinus est nul. La valeur demandée est $0$.

> **Conclusion.** $\cos(\vec u,\vec v)$ vaut « 0 ».`,
    r`**Étape 1 — Justifier A.**
La définition donne $\vec u\cdot\vec v=\lVert\vec u\rVert\lVert\vec v\rVert\cos(\vec u,\vec v)$ pour deux vecteurs non nuls : A est vraie.

**Étape 2 — Réfuter B et justifier C.**
L'angle entre deux vecteurs est défini dans $[0\,;\pi]$, et non dans $[-\pi\,;\pi]$ : B est fausse. Comme $\cos\frac{\pi}{3}=\frac{1}{2}$, un cosinus égal à $\frac{1}{2}$ correspond bien à un angle de $\frac{\pi}{3}$ : C est vraie.

**Étape 3 — Justifier D et conclure.**
Si $\cos(\vec u,\vec v)=-1$, alors $\vec u\cdot\vec v=-\lVert\vec u\rVert\lVert\vec v\rVert$ : l'angle vaut $\pi$, les vecteurs sont colinéaires et de sens opposés. D est vraie. Les affirmations correctes sont A, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec u\cdot\vec v=\lVert\vec u\rVert\lVert\vec v\rVert\cos(\vec u,\vec v)$. », C : « $\cos(\vec u,\vec v)=\frac{1}{2}$ correspond à un angle de $\frac{\pi}{3}$. » et D : « Si $\cos(\vec u,\vec v)=-1$, les vecteurs sont de sens opposés. ».`,
    r`**Étape 1 — Écrire la formule adaptée.**
La définition du produit scalaire donne
$$\vec u\cdot\vec v=\lVert\vec u\rVert\,\lVert\vec v\rVert\cos(\vec u,\vec v).$$

**Étape 2 — Remplacer les données.**
Avec $\lVert\vec u\rVert=3$, $\lVert\vec v\rVert=4$ et $(\vec u,\vec v)=\frac{\pi}{3}$ :
$$\vec u\cdot\vec v=3\times 4\times\cos\frac{\pi}{3}=12\times\frac{1}{2}=6.$$

**Étape 3 — Vérifier.**
Le résultat est positif, ce qui est cohérent avec un angle aigu de $\frac{\pi}{3}$. On contrôle aussi que $6\le 3\times 4=12$, comme le demande l'inégalité de Cauchy-Schwarz.

> **Conclusion.** $\vec u\cdot\vec v=\boxed{6}$.`,
  ],
  "1re-produit-scalaire-p11-s3": [
    r`**Étape 1 — Réciter la formule d'Al-Kashi.**
Dans tout triangle $ABC$, le côté opposé à l'angle $\widehat A$ vérifie
$$BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A.$$

**Étape 2 — Repérer les erreurs des autres propositions.**
A comporte un signe plus : faux, car le cosinus peut être positif ou négatif. B omet le facteur $2$ : faux. C remplace le cosinus par le sinus : faux.

**Étape 3 — Conclure.**
La formule correcte est celle de la proposition D, qui utilise le cosinus de l'angle $\widehat A$.

> **Conclusion.** La bonne réponse est la proposition D : « $AB^2+AC^2-2\,AB\cdot AC\cos\widehat A$ ».`,
    r`**Étape 1 — Écrire la formule d'Al-Kashi.**
$$BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A.$$

**Étape 2 — Remplacer les données.**
Avec $AB=3$, $AC=5$ et $\widehat A=\frac{\pi}{3}$, on a $\cos\widehat A=\cos\frac{\pi}{3}=\frac{1}{2}$. Donc
$$BC^2=3^2+5^2-2\times 3\times 5\times\frac{1}{2}=9+25-15=19.$$

**Étape 3 — Vérifier.**
On obtient $BC=\sqrt{19}\approx 4{,}36$. Comme $BC<AB+AC=8$, la longueur est compatible avec l'existence du triangle.

> **Conclusion.** $BC^2=\boxed{19}$.`,
    r`**Étape 1 — Écrire la formule de l'aire.**
Pour un triangle $ABC$, l'aire vaut
$$S=\frac12\,AB\cdot AC\sin\widehat A.$$

**Étape 2 — Remplacer les données.**
Avec $AB=4$, $AC=3$ et $\widehat A=\frac{\pi}{6}$, on a $\sin\frac{\pi}{6}=\frac{1}{2}$. Ainsi
$$S=\frac12\times 4\times 3\times\frac{1}{2}=6\times\frac{1}{2}=3.$$

**Étape 3 — Vérifier par un autre angle.**
L'aire ne dépend pas du choix des côtés : le calcul donne une valeur positive et cohérente avec les longueurs données. L'aire est donc $3$.

> **Conclusion.** L'aire du triangle vaut « 3 ».`,
    r`**Étape 1 — Justifier A et B.**
A est la formule d'Al-Kashi, qui généralise le théorème de Pythagore au cas d'un angle $\widehat A$ quelconque : A est vraie. B s'obtient en isolant $\cos\widehat A$ dans la formule d'Al-Kashi : B est vraie.

**Étape 2 — Justifier C.**
En utilisant les côtés $[AB]$ et $[AC]$ qui encadrent l'angle $\widehat A$, l'aire vaut $S=\frac12\,AB\cdot AC\sin\widehat A$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
L'aire fait intervenir le sinus de l'angle et non son cosinus : avec $\widehat A=\frac{\pi}{2}$, la proposition D donnerait $S=0$ alors que le triangle a une aire non nulle. D est fausse. Les formules correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A$ », B : « $\cos\widehat A=\frac{AB^2+AC^2-BC^2}{2\,AB\cdot AC}$ » et C : « $S=\frac{1}{2}AB\cdot AC\sin\widehat A$ ».`,
    r`**Étape 1 — Réciter la loi des sinus.**
Dans un triangle $ABC$, avec $a=BC$, $b=AC$, $c=AB$ et $R$ le rayon du cercle circonscrit,
$$\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=2R.$$

**Étape 2 — Identifier le quotient.**
En écrivant la première égalité $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$, on voit que $\frac{a}{\sin\widehat A}$ est égal à $\frac{b}{\sin\widehat B}$.

**Étape 3 — Éliminer les autres propositions.**
A utilise le cosinus au lieu du sinus : faux. C inverse le quotient : faux. D n'est pas non plus l'expression de $\frac{a}{\sin\widehat A}$, qui vaut $2R$ et non $2R\sin\widehat A$. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{b}{\sin\widehat B}$ ».`,
    r`**Étape 1 — Choisir l'angle et les côtés.**
Pour calculer $\cos\widehat A$, on utilise les côtés qui encadrent l'angle $\widehat A$, soit $AB=5$ et $AC=4$, et le côté opposé $BC=3$.

**Étape 2 — Appliquer la formule.**
$$\cos\widehat A=\frac{AB^2+AC^2-BC^2}{2\,AB\cdot AC}=\frac{5^2+4^2-3^2}{2\times 5\times 4}=\frac{25+16-9}{40}.$$

**Étape 3 — Simplifier.**
On obtient $\cos\widehat A=\frac{32}{40}=\frac{4}{5}=0{,}8$. Le cosinus est positif : l'angle $\widehat A$ est aigu. Le triangle est d'ailleurs rectangle en $C$ car $BC^2+AC^2=9+16=25=AB^2$.

> **Conclusion.** $\cos\widehat A=\boxed{0.8}$.`,
    r`**Étape 1 — Rappeler la formule de la médiane.**
Si $I$ est le milieu de $[BC]$, alors
$$AB^2+AC^2=2AI^2+\frac{BC^2}{2}.$$

**Étape 2 — Remplacer les données.**
Avec $AB=4$, $AC=6$ et $BC=8$ :
$$4^2+6^2=2AI^2+\frac{8^2}{2}, \qquad\text{soit}\qquad 16+36=2AI^2+32.$$

**Étape 3 — Isoler $AI^2$.**
On a $52=2AI^2+32$, donc $2AI^2=20$ et $AI^2=10$. Ainsi $AI=\sqrt{10}\approx 3{,}16$, valeur cohérente avec les longueurs du triangle.

> **Conclusion.** $AI^2=\boxed{10}$.`,
    r`**Étape 1 — Appliquer la formule d'Al-Kashi.**
Le triangle est équilatéral de côté $2$, donc $AB=AC=BC=2$. La formule $BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A$ devient
$$2^2=2^2+2^2-2\times 2\times 2\cos\widehat A.$$

**Étape 2 — Résoudre l'équation.**
On obtient $4=8-8\cos\widehat A$, donc $8\cos\widehat A=4$ et $\cos\widehat A=\frac{1}{2}$.

**Étape 3 — Conclure.**
Dans $[0\,;\pi]$, le seul angle dont le cosinus vaut $\frac{1}{2}$ est $\frac{\pi}{3}$. C'est bien la mesure de chaque angle d'un triangle équilatéral, à écrire « pi/3 ».

> **Conclusion.** L'angle $\widehat A$ mesure « pi/3 » radians.`,
    r`**Étape 1 — Justifier A.**
La loi des sinus énonce que $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=2R$ : A est vraie.

**Étape 2 — Justifier B.**
Dans un triangle équilatéral de côté $a$, chaque angle vaut $\frac{\pi}{3}$ et $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$. Ainsi $2R=\frac{a}{\sqrt{3}/2}=\frac{2a}{\sqrt{3}}$, donc $R=\frac{a}{\sqrt{3}}=\frac{a\sqrt{3}}{3}$ : B est vraie.

**Étape 3 — Réfuter C et D, puis conclure.**
La formule de $\cos\widehat A$ comporte une différence au numérateur : $AB^2+AC^2-BC^2$, pas une somme. C est fausse. La formule de la médiane est $AB^2+AC^2=2AI^2+\frac{BC^2}{2}$ : il manque la division par $2$ dans la proposition D, qui est fausse. Les affirmations correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}=\frac{c}{\sin\widehat C}=2R$. » et B : « Dans un triangle équilatéral de côté $a$, le rayon du cercle circonscrit vaut $R=\frac{a\sqrt{3}}{3}$. ».`,
    r`**Étape 1 — Réciter la formule de l'aire.**
L'aire d'un triangle $ABC$ vaut
$$S=\frac12\,AB\cdot AC\sin\widehat A,$$
où $[AB]$ et $[AC]$ sont les deux côtés qui encadrent l'angle $\widehat A$.

**Étape 2 — Éliminer les autres propositions.**
B remplace le sinus par le cosinus : faux. C associe le côté $[AB]$ et le côté $[BC]$ à l'angle $\widehat A$, qui n'est pas l'angle compris entre ces deux côtés : faux. D oublie le facteur $\frac12$ : faux.

**Étape 3 — Conclure.**
La formule correcte est celle de la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12 AB\cdot AC\sin\widehat A$ ».`,
    r`**Étape 1 — Utiliser la loi des sinus.**
Avec $a=BC=5$ et $R$ le rayon du cercle circonscrit,
$$\frac{BC}{\sin\widehat A}=2R.$$

**Étape 2 — Calculer.**
Ici $\widehat A=\frac{\pi}{6}$, donc $\sin\widehat A=\frac{1}{2}$. Ainsi
$$2R=\frac{5}{1/2}=5\times 2=10, \qquad\text{d'où}\qquad R=\frac{10}{2}=5.$$

**Étape 3 — Vérifier.**
Le rayon vaut $5$, ce qui est cohérent : le côté $BC$ mesure $5$ et l'angle opposé est petit, donc le cercle circonscrit est de taille comparable.

> **Conclusion.** $R=\boxed{5}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
Dans tout triangle $ABC$,
$$BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A.$$
C'est le cosinus de l'angle $\widehat A$ qui intervient dans la formule d'Al-Kashi, et non son sinus.

**Étape 2 — Réfuter l'erreur de l'élève.**
Pour $\widehat A=\frac{\pi}{2}$, la formule de l'élève donnerait $BC^2=AB^2+AC^2-2\,AB\cdot AC$, ce qui contredit le théorème de Pythagore. Sa formule est donc fausse.

**Étape 3 — Éliminer les autres propositions.**
A prétend que l'élève a raison : faux. B ajoute le terme $2\,AB\cdot AC\cos\widehat A$ au lieu de le retrancher : faux. D omet le facteur $2$ : faux. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « C'est faux : $BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A$. ».`,
    r`**Étape 1 — Écrire la formule de l'aire.**
$$S=\frac12\,AB\cdot AC\sin\widehat A.$$

**Étape 2 — Remplacer les données.**
Avec $AB=6$, $AC=5$ et $\widehat A=\frac{\pi}{6}$ :
$$S=\frac12\times 6\times 5\times\sin\frac{\pi}{6}=\frac12\times 30\times\frac12=15\times 0{,}5=7{,}5.$$

**Étape 3 — Vérifier.**
On peut aussi écrire $S=\frac{30}{4}=7{,}5$. L'aire est bien positive et non nulle, comme attendu.

> **Conclusion.** L'aire du triangle vaut $\boxed{7.5}$.`,
    r`**Étape 1 — Utiliser la formule de l'aire.**
$$S=\frac12\,AB\cdot AC\sin\widehat A.$$

**Étape 2 — Calculer avec l'angle droit.**
Ici $\widehat A=\frac{\pi}{2}$, donc $\sin\widehat A=1$. Avec $AB=3$ et $AC=4$ :
$$S=\frac12\times 3\times 4\times 1=\frac{12}{2}=6.$$

**Étape 3 — Vérifier.**
On retrouve la formule usuelle de l'aire d'un triangle rectangle : la moitié du produit des deux côtés de l'angle droit, soit $\frac{3\times 4}{2}=6$.

> **Conclusion.** L'aire du triangle vaut « 6 ».`,
    r`**Étape 1 — Justifier A.**
Si $BC^2=AB^2+AC^2$, alors $AB^2+AC^2-BC^2=0$, donc $\cos\widehat A=0$ d'après la formule du cosinus. L'angle $\widehat A$ est droit : le triangle est rectangle en $A$. A est vraie.

**Étape 2 — Justifier B et C.**
La formule $\cos\widehat A=\frac{AB^2+AC^2-BC^2}{2\,AB\cdot AC}$ ne fait intervenir que les trois longueurs : elle permet bien de calculer $\cos\widehat A$. B est vraie. Un triangle peut avoir un angle obtus, par exemple avec $\cos\widehat A<0$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
La loi des sinus s'applique à tout triangle, pas seulement aux triangles rectangles : D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $BC^2=AB^2+AC^2$, alors le triangle $ABC$ est rectangle en $A$. », B : « La formule $\cos\widehat A=\frac{AB^2+AC^2-BC^2}{2\,AB\cdot AC}$ permet de calculer $\cos\widehat A$ connaissant les trois longueurs. » et C : « Dans un triangle, l'angle $\widehat A$ peut être obtus. ».`,
    r`**Étape 1 — Écrire la formule de la médiane.**
$I$ est le milieu de $[BC]$, donc
$$AB^2+AC^2=2AI^2+\frac{BC^2}{2}.$$

**Étape 2 — Remplacer les données.**
Avec $AI=5$ et $BC=6$ :
$$AB^2+AC^2=2\times 5^2+\frac{6^2}{2}=2\times 25+\frac{36}{2}=50+18=68.$$

**Étape 3 — Vérifier.**
La quantité obtenue est bien supérieure à $\frac{BC^2}{2}=18$, ce qui est cohérent puisque $2AI^2=50$ est positif. Le résultat est $68$.

> **Conclusion.** $AB^2+AC^2=\boxed{68}$.`,
    r`**Étape 1 — Choisir la formule du cosinus.**
$$\cos\widehat A=\frac{AB^2+AC^2-BC^2}{2\,AB\cdot AC}.$$

**Étape 2 — Remplacer les longueurs.**
Avec $AB=5$, $AC=4$ et $BC=6$ :
$$\cos\widehat A=\frac{5^2+4^2-6^2}{2\times 5\times 4}=\frac{25+16-36}{40}=\frac{5}{40}.$$

**Étape 3 — Simplifier.**
On obtient $\cos\widehat A=\frac{1}{8}=0{,}125$. Le cosinus est positif, donc l'angle $\widehat A$ est aigu ; sa valeur est proche de $82{,}8^\circ$.

> **Conclusion.** $\cos\widehat A=\boxed{0.125}$.`,
    r`**Étape 1 — Écrire la loi des sinus.**
Dans le triangle $ABC$,
$$\frac{a}{\sin\widehat A}=2R, \qquad\text{avec } a=BC.$$

**Étape 2 — Isoler le sinus.**
On a donc $\sin\widehat A=\frac{a}{2R}$. Avec $a=6$ et $R=3$ :
$$\sin\widehat A=\frac{6}{2\times 3}=\frac{6}{6}=1.$$

**Étape 3 — Interpréter.**
Un sinus égal à $1$ correspond à un angle droit : $\widehat A=\frac{\pi}{2}$ et $BC$ est un diamètre du cercle circonscrit, de longueur $2R=6$. C'est cohérent.

> **Conclusion.** $\sin\widehat A$ vaut « 1 ».`,
    r`**Étape 1 — Justifier A.**
Si $b=AC$ et $c=AB$, alors les côtés $b$ et $c$ encadrent l'angle $\widehat A$, et la formule de l'aire est $S=\frac12 bc\sin\widehat A$ : A est vraie.

**Étape 2 — Justifier B et C.**
Avec $AB=6$ et $AC=8$, la formule donne $S=\frac12\times 6\times 8\times\sin\widehat A=24\sin\widehat A$. Si $S=12$, alors $\sin\widehat A=\frac{12}{24}=\frac{1}{2}$ : B est vraie. De $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$, on tire en multipliant par $\sin\widehat A$ puis en divisant par $b$ : $\frac{a}{b}=\frac{\sin\widehat A}{\sin\widehat B}$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
L'égalité $BC^2=AB^2+AC^2$ n'est vraie que si $\widehat A=\frac{\pi}{2}$ ; c'est le cas particulier du théorème de Pythagore, pas une formule générale. D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'aire d'un triangle $ABC$ est $S=\frac12 bc\sin\widehat A$ où $b=AC$ et $c=AB$. », B : « Si $S=\frac12 AB\cdot AC\sin\widehat A=12$ avec $AB=6$ et $AC=8$, alors $\sin\widehat A=\frac12$. » et C : « La loi des sinus donne $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$, donc $\frac{a}{b}=\frac{\sin\widehat A}{\sin\widehat B}$. ».`,
    r`**Étape 1 — Identifier les côtés et les angles.**
Avec $a=BC=8$, $\widehat A=\frac{\pi}{2}$ et $\widehat B=\frac{\pi}{6}$, le côté $AC=b$ est opposé à l'angle $\widehat B$. La loi des sinus donne
$$\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}.$$

**Étape 2 — Isoler $b$.**
On obtient
$$b=a\times\frac{\sin\widehat B}{\sin\widehat A}=8\times\frac{\sin\frac{\pi}{6}}{\sin\frac{\pi}{2}}=8\times\frac{1/2}{1}=4.$$

**Étape 3 — Vérifier.**
Dans le triangle rectangle en $A$, $BC=8$ est l'hypoténuse et $AC$ est le côté opposé à l'angle $\widehat B=\frac{\pi}{6}$ : on a bien $AC=BC\sin\frac{\pi}{6}=4$.

> **Conclusion.** $AC=\boxed{4}$.`,
  ],
  "1re-produit-scalaire-p11-s4": [
    r`**Étape 1 — Décomposer avec le milieu $I$.**
Comme $I$ est le milieu de $[AB]$, on a $\overrightarrow{IA}=-\overrightarrow{IB}$, donc $\overrightarrow{IA}^2=\frac{AB^2}{4}$. Pour tout point $M$ :
$$\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}, \qquad \overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}=\overrightarrow{MI}-\overrightarrow{IA}.$$

**Étape 2 — Développer le produit scalaire.**
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=(\overrightarrow{MI}+\overrightarrow{IA})\cdot(\overrightarrow{MI}-\overrightarrow{IA})=MI^2-IA^2=MI^2-\frac{AB^2}{4}.$$

**Étape 3 — Éliminer les autres propositions.**
B ajoute $\frac{AB^2}{4}$ : faux. C retire $AB^2$ au lieu de $\frac{AB^2}{4}$ : faux. D donne l'opposé : faux. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $MI^2-\frac{AB^2}{4}$ ».`,
    r`**Étape 1 — Écrire la formule de réduction.**
Avec $I$ milieu de $[AB]$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}$.

**Étape 2 — Calculer le terme constant.**
Ici $AB=6$, donc $\frac{AB^2}{4}=\frac{36}{4}=9$. La formule devient $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-9$.

**Étape 3 — Remplacer $MI$.**
Comme $MI=2$, on obtient
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=2^2-9=4-9=-5.$$
Le résultat est négatif : c'est cohérent avec un point $M$ proche du milieu $I$, pour lequel l'angle $\widehat{AMB}$ est obtus.

> **Conclusion.** $\overrightarrow{MA}\cdot\overrightarrow{MB}=\boxed{-5}$.`,
    r`**Étape 1 — Traduire l'équation.**
Avec $I$ milieu de $[AB]$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $MI^2-\frac{AB^2}{4}=0$, soit $MI^2=\frac{AB^2}{4}$.

**Étape 2 — Résoudre.**
Comme $MI\ge 0$, on obtient $MI=\frac{AB}{2}$. L'ensemble des points $M$ est donc le cercle de centre $I$ et de rayon $\frac{AB}{2}$, c'est-à-dire le cercle de diamètre $[AB]$.

**Étape 3 — Calculer le rayon.**
Avec $AB=10$, le rayon vaut $\frac{10}{2}=5$.

> **Conclusion.** Le rayon du cercle vaut « 5 ».`,
    r`**Étape 1 — Justifier A.**
D'après la formule de réduction, $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $MI^2=\frac{AB^2}{4}$, donc à $MI=\frac{AB}{2}$. L'ensemble est le cercle de centre $I$ et de rayon $\frac{AB}{2}$, c'est-à-dire le cercle de diamètre $[AB]$ : A est vraie.

**Étape 2 — Justifier B.**
Pour $M=A$, le vecteur $\overrightarrow{MA}$ est nul, donc le produit scalaire est nul ; de même pour $M=B$. B est vraie.

**Étape 3 — Réfuter C et D, puis conclure.**
C est fausse puisque $A$ et $B$ appartiennent à l'ensemble, qui n'est pas vide. D est fausse : pour $AB=10$, un point de la médiatrice tel que $MI=3$ donne $\overrightarrow{MA}\cdot\overrightarrow{MB}=9-25=-16\neq 0$. Les affirmations correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\overrightarrow{MA}\cdot\overrightarrow{MB}=0 \iff M$ appartient au cercle de diamètre $[AB]$. » et B : « Les points $M=A$ et $M=B$ vérifient $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$. ».`,
    r`**Étape 1 — Utiliser la formule de réduction.**
Avec $I$ milieu de $[AB]$,
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}.$$

**Étape 2 — Résoudre l'équation.**
Ici $k=-\frac{AB^2}{4}$, donc
$$MI^2-\frac{AB^2}{4}=-\frac{AB^2}{4}, \qquad\text{soit}\qquad MI^2=0.$$

**Étape 3 — Conclure.**
$MI^2=0$ équivaut à $M=I$ : l'ensemble des solutions est réduit au seul point $I$, milieu de $[AB]$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « le point $I$, milieu de $[AB]$ ».`,
    r`**Étape 1 — Calculer $\frac{AB^2}{4}$.**
Avec $AB=8$, on a $\frac{AB^2}{4}=\frac{64}{4}=16$.

**Étape 2 — Appliquer le théorème sur les ensembles de points.**
L'équation $\overrightarrow{MA}\cdot\overrightarrow{MB}=20$ devient $MI^2-16=20$, soit $MI^2=36$. Comme $k=20>-\frac{AB^2}{4}=-16$, l'ensemble est bien un cercle de centre $I$.

**Étape 3 — Trouver le rayon.**
Son rayon vaut $\sqrt{k+\frac{AB^2}{4}}=\sqrt{20+16}=\sqrt{36}=6$.

> **Conclusion.** Le rayon du cercle vaut $\boxed{6}$.`,
    r`**Étape 1 — Écrire l'équation avec le milieu.**
Avec $I$ milieu de $[AB]$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}$.

**Étape 2 — Remplacer les données.**
Avec $AB=4$, on a $\frac{AB^2}{4}=4$, et l'équation devient
$$MI^2-4=-4, \qquad\text{soit}\qquad MI^2=0.$$

**Étape 3 — Conclure.**
La condition $MI=0$ n'est vérifiée que par le point $M=I$. Il y a donc un seul point solution : le milieu $I$ de $[AB]$.

> **Conclusion.** L'équation admet $\boxed{1}$ seul point solution.`,
    r`**Étape 1 — Calculer le seuil.**
Avec $I$ milieu de $[AB]$ et $AB=8$, on a $\frac{AB^2}{4}=\frac{64}{4}=16$.

**Étape 2 — Comparer $k$ au seuil.**
Ici $k=-20$. Or $-20<-\frac{AB^2}{4}$, puisque $-20<-16$.

**Étape 3 — Conclure.**
L'équation $MI^2-16=-20$ donnerait $MI^2=-4$, ce qui est impossible car un carré est positif ou nul. L'ensemble des points $M$ est donc vide.

> **Conclusion.** L'ensemble des points $M$ est « vide ».`,
    r`**Étape 1 — Justifier A, B et C.**
Avec $AB=6$, on a $\frac{AB^2}{4}=\frac{36}{4}=9$.
Pour A : $k=5>-9$, donc l'ensemble est un cercle de rayon $\sqrt{5+9}=\sqrt{14}$ : A est vraie.
Pour B : $k=-9=-\frac{AB^2}{4}$, donc $MI=0$ et l'ensemble est le point $I$ : B est vraie.
Pour C : $k=-12<-9$, donc $MI^2=-12+9=-3<0$, l'ensemble est vide : C est vraie.

**Étape 2 — Réfuter D.**
Pour $k=0>-9$, l'ensemble est un cercle de centre $I$ et de rayon $\sqrt{0+9}=3$, qui contient des points (par exemple $A$ et $B$). Il n'est donc pas vide : D est fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=5$ est un cercle de rayon $\sqrt{14}$. », B : « L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-9$ est le point $I$. » et C : « L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-12$ est vide. ».`,
    r`**Étape 1 — Utiliser la réduction par le milieu.**
Soit $I$ le milieu de $[AB]$. Pour tout point $M$,
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}.$$

**Étape 2 — Résoudre l'équation.**
L'équation $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ devient $MI^2=\frac{AB^2}{4}$, soit $MI=\frac{AB}{2}$ : les points $M$ décrivent le cercle de centre $I$ et de rayon $\frac{AB}{2}$.

**Étape 3 — Identifier l'ensemble.**
Ce cercle a pour diamètre $[AB]$ : c'est le cercle de diamètre $[AB]$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « le cercle de diamètre $[AB]$ ».`,
    r`**Étape 1 — Écrire la relation avec le milieu.**
Avec $I$ milieu de $[AB]$,
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}.$$

**Étape 2 — Remplacer les données.**
Ici $AB=10$, donc $\frac{AB^2}{4}=\frac{100}{4}=25$. L'égalité devient
$$MI^2-25=-16, \qquad\text{soit}\qquad MI^2=25-16=9.$$

**Étape 3 — Résoudre.**
Comme $MI\ge 0$, on obtient $MI=\sqrt{9}=3$. Le point $M$ décrit donc le cercle de centre $I$ et de rayon $3$.

> **Conclusion.** $MI=\boxed{3}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
En décomposant $\overrightarrow{MA}$ et $\overrightarrow{MB}$ avec le milieu $I$, on obtient
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}.$$
Le terme $\frac{AB^2}{4}$ est retranché, et non ajouté.

**Étape 2 — Réfuter la formule de l'élève.**
Avec $M=I$, la formule de l'élève donnerait $\frac{AB^2}{4}>0$, alors que $\overrightarrow{IA}\cdot\overrightarrow{IB}=-\frac{AB^2}{4}$ puisque $\overrightarrow{IA}$ et $\overrightarrow{IB}$ sont opposés. La formule est donc fausse.

**Étape 3 — Éliminer les autres propositions.**
A prétend la formule exacte : faux. C donne l'opposé de la bonne formule : faux. D retranche $AB^2$ au lieu de $\frac{AB^2}{4}$ : faux. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « C'est faux : $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}$. ».`,
    r`**Étape 1 — Calculer le terme constant.**
Avec $AB=4$, on a $\frac{AB^2}{4}=\frac{16}{4}=4$. La relation $\overrightarrow{MA}\cdot\overrightarrow{MB}=12$ devient
$$MI^2-4=12, \qquad\text{soit}\qquad MI^2=16.$$

**Étape 2 — Déterminer la nature de l'ensemble.**
Comme $k=12>-\frac{AB^2}{4}=-4$, l'ensemble des points $M$ est le cercle de centre $I$ et de rayon $\sqrt{k+\frac{AB^2}{4}}$.

**Étape 3 — Calculer le rayon.**
Le rayon vaut $\sqrt{12+4}=\sqrt{16}=4$. On vérifie que $MI^2=16$ redonne bien $MI=4$.

> **Conclusion.** Le rayon du cercle vaut $\boxed{4}$.`,
    r`**Étape 1 — Écrire la formule de réduction.**
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}.$$

**Étape 2 — Remplacer les données.**
Avec $MI=1$ et $AB=4$, on a $\frac{AB^2}{4}=\frac{16}{4}=4$, donc
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=1^2-4=1-4=-3.$$

**Étape 3 — Interpréter.**
Le résultat est négatif : le point $M$, situé à distance $1$ du milieu $I$ avec $AB=4$, est à l'intérieur du cercle de diamètre $[AB]$. L'angle $\widehat{AMB}$ est obtus, ce qui explique le signe.

> **Conclusion.** $\overrightarrow{MA}\cdot\overrightarrow{MB}$ vaut « -3 ».`,
    r`**Étape 1 — Justifier A.**
Pour $k=-\frac{AB^2}{4}$, l'équation $MI^2-\frac{AB^2}{4}=-\frac{AB^2}{4}$ donne $MI^2=0$, donc $M=I$. L'ensemble est réduit au point $I$ : A est vraie.

**Étape 2 — Réfuter B.**
Il suffit que $k$ soit compris entre $-\frac{AB^2}{4}$ et $0$ pour obtenir un cercle. Par exemple avec $AB=4$, $k=-2$ donne $MI^2=2$, soit un cercle de rayon $\sqrt{2}$. B est fausse.

**Étape 3 — Justifier C et D, puis conclure.**
Pour $k=0$, $MI^2=\frac{AB^2}{4}$ équivaut à $M$ sur le cercle de diamètre $[AB]$ : C est vraie. Pour $k>-\frac{AB^2}{4}$, $MI^2=k+\frac{AB^2}{4}>0$ définit le cercle de centre $I$ et de rayon $\sqrt{k+\frac{AB^2}{4}}$ : D est vraie. Les affirmations correctes sont A, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-\frac{AB^2}{4}$ est réduit au point $I$. », C : « $\overrightarrow{MA}\cdot\overrightarrow{MB}=0 \iff M$ appartient au cercle de diamètre $[AB]$. » et D : « Si $k>-\frac{AB^2}{4}$, l'ensemble est un cercle de centre $I$ et de rayon $\sqrt{k+\frac{AB^2}{4}}$. ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$\overrightarrow{MA}=(1-3;0-4)=(-2;-4)$ et $\overrightarrow{MB}=(5-3;0-4)=(2;-4)$.

**Étape 2 — Appliquer la formule du produit scalaire en coordonnées.**
Dans un repère orthonormé,
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=(-2)\times 2+(-4)\times(-4)=-4+16=12.$$

**Étape 3 — Vérifier avec le milieu.**
Le milieu de $[AB]$ est $I(3;0)$, donc $MI=4$ et $\frac{AB^2}{4}=\frac{16}{4}=4$ : on retrouve $MI^2-\frac{AB^2}{4}=16-4=12$. Le résultat est cohérent.

> **Conclusion.** $\overrightarrow{MA}\cdot\overrightarrow{MB}=\boxed{12}$.`,
    r`**Étape 1 — Identifier le milieu de $[AB]$.**
$A(-1;2)$ et $B(3;2)$ ont même ordonnée : le milieu est $I(1;2)$ et $AB=3-(-1)=4$.

**Étape 2 — Réduire le produit scalaire.**
Avec $I$ milieu de $[AB]$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}=MI^2-4$. L'égalité $MI^2-4=21$ donne $MI^2=25$.

**Étape 3 — Conclure.**
Comme $k=21>-\frac{AB^2}{4}=-4$, l'ensemble est un cercle de centre $I$ et de rayon $\sqrt{21+4}=\sqrt{25}=5$.

> **Conclusion.** Le rayon du cercle vaut $\boxed{5}$.`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$\overrightarrow{MA}=(0-2;0-2)=(-2;-2)$ et $\overrightarrow{MB}=(4-2;0-2)=(2;-2)$.

**Étape 2 — Calculer le produit scalaire.**
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=(-2)\times 2+(-2)\times(-2)=-4+4=0.$$

**Étape 3 — Interpréter.**
Le produit scalaire est nul, donc $\overrightarrow{MA}\perp\overrightarrow{MB}$ : le point $M$ appartient au cercle de diamètre $[AB]$. On peut le vérifier : le milieu de $[AB]$ est $I(2;0)$, $MI=2$ et le rayon vaut $\frac{AB}{2}=2$.

> **Conclusion.** $M$ appartient au cercle de diamètre $[AB]$ : la réponse est « oui ».`,
    r`**Étape 1 — Préparer les calculs.**
Avec $AB=4$, on a $\frac{AB^2}{4}=\frac{16}{4}=4$. Pour $k$ donné, l'équation est $MI^2-4=k$, soit $MI^2=k+4$.

**Étape 2 — Vérifier A, B et C.**
Pour A : $k=-4$ donne $MI^2=0$, donc $M=I$ : A est vraie.
Pour B : $k=-5$ donne $MI^2=-1<0$, impossible : l'ensemble est vide, B est vraie.
Pour C : $k=5$ donne $MI^2=9$, donc un cercle de rayon $3$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
Pour D : $k=4$ donne $MI^2=8$, donc un rayon de $\sqrt{8}=2\sqrt{2}\neq 2$ : D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-4$ est le point $I$. », B : « L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=-5$ est vide. » et C : « L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=5$ est un cercle de rayon $3$. ».`,
    r`**Étape 1 — Identifier le milieu et la longueur $AB$.**
$A(0;0)$ et $B(12;0)$ : le milieu est $I(6;0)$ et $AB=12$, donc $\frac{AB^2}{4}=\frac{144}{4}=36$.

**Étape 2 — Réduire le produit scalaire.**
Avec $I$ milieu de $[AB]$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-36$. L'égalité $MI^2-36=28$ donne $MI^2=64$.

**Étape 3 — Trouver le rayon.**
Comme $k=28>-36$, l'ensemble est un cercle de centre $I$ et de rayon $\sqrt{28+36}=\sqrt{64}=8$.

> **Conclusion.** Le rayon du cercle vaut $\boxed{8}$.`,
  ],
  "1re-produit-scalaire-p11-s5": [
    r`**Étape 1 — Rappeler la forme d'une équation de droite.**
Une droite de vecteur normal $\vec n(a;b)$ passant par $A(x_A;y_A)$ a pour équation $a(x-x_A)+b(y-y_A)=0$.

**Étape 2 — Appliquer avec les données.**
Ici $\vec n(3;-1)$ et $A(1;2)$ :
$$3(x-1)+(-1)(y-2)=0, \qquad\text{soit}\qquad 3(x-1)-(y-2)=0.$$

**Étape 3 — Éliminer les autres propositions.**
B correspondrait à un vecteur normal $(1;3)$ : faux. C correspondrait à $(1;-3)$ : faux. D correspondrait à $(3;1)$ : faux. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $3(x-1)-(y-2)=0$ ».`,
    r`**Étape 1 — Écrire la formule de la distance.**
Dans un repère orthonormé, la distance du point $A(x_0;y_0)$ à la droite $ax+by+c=0$ vaut
$$d=\frac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}.$$

**Étape 2 — Remplacer les données.**
Avec $A(1;2)$ et $a=3$, $b=4$, $c=-5$ :
$$d=\frac{\lvert 3\times 1+4\times 2-5\rvert}{\sqrt{3^2+4^2}}=\frac{\lvert 3+8-5\rvert}{\sqrt{25}}=\frac{6}{5}=1{,}2.$$

**Étape 3 — Vérifier.**
Le numérateur est positif et le dénominateur vaut $5$, ce qui donne bien $1{,}2$. La distance est un nombre positif, cohérent.

> **Conclusion.** La distance vaut $\boxed{1.2}$.`,
    r`**Étape 1 — Identifier les coefficients.**
L'équation $x^2+y^2-2x+4y-4=0$ est de la forme $x^2+y^2+\alpha x+\beta y+\gamma=0$ avec $\alpha=-2$, $\beta=4$ et $\gamma=-4$.

**Étape 2 — Calculer le rayon au carré.**
Le rayon vérifie $r^2=\frac{\alpha^2+\beta^2}{4}-\gamma$ :
$$r^2=\frac{(-2)^2+4^2}{4}-(-4)=\frac{4+16}{4}+4=5+4=9.$$

**Étape 3 — Trouver le rayon.**
Comme $r>0$, on obtient $r=\sqrt{9}=3$. Le centre est quant à lui $\Omega\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)=(1;-2)$.

> **Conclusion.** Le rayon du cercle vaut « 3 ».`,
    r`**Étape 1 — Justifier A et B.**
L'équation $ax+by+c=0$ s'écrit $\vec n\cdot\overrightarrow{AM}=0$ avec $\vec n(a;b)$ : le vecteur de coordonnées $(a;b)$ est donc normal à la droite. A est vraie. Le vecteur $(-b;a)$ vérifie $a\times(-b)+b\times a=0$ : il est orthogonal à $\vec n$ et non nul, c'est donc un vecteur directeur de la droite. B est vraie.

**Étape 2 — Justifier C.**
Un point $M(x;y)$ appartient au cercle de centre $\Omega(a;b)$ et de rayon $r$ si et seulement si $\Omega M=r$, ce qui équivaut à $(x-a)^2+(y-b)^2=r^2$. C est vraie.

**Étape 3 — Réfuter D et conclure.**
Le vecteur $(a;b)$ est le vecteur normal, pas un vecteur directeur : D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La droite d'équation $ax+by+c=0$ admet pour vecteur normal $\vec n(a;b)$. », B : « La droite d'équation $ax+by+c=0$ admet pour vecteur directeur $(-b;a)$. » et C : « Le cercle de centre $\Omega(a;b)$ et de rayon $r$ a pour équation $(x-a)^2+(y-b)^2=r^2$. ».`,
    r`**Étape 1 — Réciter la formule.**
Le cercle de centre $\Omega(a;b)$ et de rayon $r$ a pour équation
$$(x-a)^2+(y-b)^2=r^2.$$

**Étape 2 — Remplacer les données.**
Avec $a=2$, $b=-3$ et $r=5$, on obtient $(x-2)^2+(y-(-3))^2=5^2$, soit
$$(x-2)^2+(y+3)^2=25.$$

**Étape 3 — Éliminer les autres propositions.**
A comporte les signes opposés pour $x$ et $y$ : faux. C et D donnent $r^2=5$ au lieu de $25$ : faux. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $(x-2)^2+(y+3)^2=25$ ».`,
    r`**Étape 1 — Traduire l'appartenance du point.**
Le point $A(x_A;0)$ appartient à la droite d'équation $2x-3y+6=0$ si et seulement si ses coordonnées vérifient l'équation :
$$2x_A-3\times 0+6=0.$$

**Étape 2 — Résoudre l'équation.**
On obtient $2x_A+6=0$, donc $2x_A=-6$ et $x_A=-3$.

**Étape 3 — Vérifier.**
Pour $A(-3;0)$ : $2\times(-3)-3\times 0+6=-6+6=0$. Le point est bien sur la droite, et son ordonnée est nulle comme attendu pour un point de l'axe des abscisses.

> **Conclusion.** $x_A=\boxed{-3}$.`,
    r`**Étape 1 — Repérer les coefficients.**
L'équation $x^2+y^2-4x+6y-12=0$ s'écrit sous la forme $x^2+y^2+\alpha x+\beta y+\gamma=0$ avec $\alpha=-4$, $\beta=6$ et $\gamma=-12$.

**Étape 2 — Calculer le centre et le rayon au carré.**
Le centre est $\Omega\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)=(2;-3)$. Le rayon vérifie
$$r^2=\frac{\alpha^2+\beta^2}{4}-\gamma=\frac{(-4)^2+6^2}{4}-(-12)=\frac{16+36}{4}+12=13+12=25.$$

**Étape 3 — Conclure.**
Comme la quantité $25$ est strictement positive, l'ensemble est bien un cercle et son rayon vaut $r=\sqrt{25}=5$.

> **Conclusion.** Le rayon du cercle vaut $\boxed{5}$.`,
    r`**Étape 1 — Écrire la formule de la distance.**
Pour $A(x_0;y_0)$ et la droite $ax+by+c=0$ :
$$d=\frac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}.$$

**Étape 2 — Remplacer par les données.**
Ici $A(1;2)$, $a=3$, $b=4$ et $c=-2$ :
$$d=\frac{\lvert 3\times 1+4\times 2-2\rvert}{\sqrt{3^2+4^2}}=\frac{\lvert 3+8-2\rvert}{\sqrt{25}}=\frac{9}{5}=1{,}8.$$

**Étape 3 — Vérifier.**
Le numérateur vaut $9$ et le dénominateur $5$ : la distance est positive et s'écrit $1{,}8$.

> **Conclusion.** La distance vaut « 1.8 ».`,
    r`**Étape 1 — Justifier A.**
Pour $x^2+y^2-2x+4y+1=0$, on a $\alpha=-2$, $\beta=4$, $\gamma=1$, donc $\frac{\alpha^2+\beta^2}{4}-\gamma=\frac{4+16}{4}-1=5-1=4>0$. L'ensemble est bien un cercle (de centre $(1;-2)$ et de rayon $2$) : A est vraie.

**Étape 2 — Justifier B.**
L'équation $x=3$ s'écrit $1\times x+0\times y-3=0$ : un vecteur normal est donc $(1;0)$. B est vraie.

**Étape 3 — Réfuter C et D, puis conclure.**
Pour C : $\Omega(0;1)$ et $A(1;-1)$ donnent $\Omega A^2=(1-0)^2+(-1-1)^2=1+4=5\neq 2^2$ : le point n'est pas sur le cercle, C est fausse. Pour D : $\frac{0^2+0^2}{4}-1=-1<0$, l'équation ne définit aucun cercle : D est fausse. Les affirmations correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble des points $M(x;y)$ tels que $x^2+y^2-2x+4y+1=0$ est un cercle. » et B : « La droite d'équation $x=3$ admet pour vecteur normal $\vec n(1;0)$. ».`,
    r`**Étape 1 — Rappeler le lien entre équation et vecteur directeur.**
La droite d'équation $ax+by+c=0$ admet pour vecteur normal $\vec n(a;b)$ et pour vecteur directeur $\vec u(-b;a)$.

**Étape 2 — Appliquer à la droite donnée.**
Ici $a=2$ et $b=-5$, donc un vecteur directeur est $(-(-5);2)=(5;2)$.

**Étape 3 — Éliminer les autres propositions.**
A $(2;-5)$ est le vecteur normal : faux. B $(-2;5)$ est l'opposé du vecteur normal : faux. Pour C $(5;-2)$ : $2\times 5+(-5)\times(-2)=20\neq 0$, ce vecteur n'est pas orthogonal au vecteur normal : faux. La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $(5;2)$ ».`,
    r`**Étape 1 — Écrire la formule de la distance.**
Pour $A(x_0;y_0)$ et la droite $ax+by+c=0$ :
$$d=\frac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}.$$

**Étape 2 — Remplacer les données.**
Avec $A(2;3)$, $a=3$, $b=4$, $c=-3$ :
$$d=\frac{\lvert 3\times 2+4\times 3-3\rvert}{\sqrt{3^2+4^2}}=\frac{\lvert 6+12-3\rvert}{\sqrt{25}}=\frac{15}{5}=3.$$

**Étape 3 — Vérifier.**
Le numérateur vaut $15$ et le dénominateur $5$ : la distance est un nombre entier positif, $3$. C'est cohérent avec la position du point $A$.

> **Conclusion.** La distance vaut $\boxed{3}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $x^2+y^2-6x+2y+6=0$, on a $\alpha=-6$, $\beta=2$ et $\gamma=6$.

**Étape 2 — Calculer le centre et le rayon.**
Le centre est $\Omega\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)=(3;-1)$ : l'élève a raison sur ce point. Le rayon vérifie
$$r^2=\frac{(-6)^2+2^2}{4}-6=\frac{36+4}{4}-6=10-6=4, \qquad\text{donc}\qquad r=2.$$

**Étape 3 — Rectifier et éliminer les autres propositions.**
Le rayon vaut $2$ et non $\sqrt{6}$ : la proposition C est correcte. A donne un centre faux, B répète l'erreur, D donne un rayon faux ($\sqrt{10}$).

> **Conclusion.** La bonne réponse est la proposition C : « C'est faux : le centre est $\Omega(3;-1)$ et le rayon vaut $r=2$, car $r^2=10-6=4$. ».`,
    r`**Étape 1 — Repérer les coefficients.**
L'équation $x^2+y^2+6x-4y-3=0$ s'écrit $x^2+y^2+\alpha x+\beta y+\gamma=0$ avec $\alpha=6$, $\beta=-4$ et $\gamma=-3$.

**Étape 2 — Calculer le rayon au carré.**
Le centre est $\Omega\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)=(-3;2)$ et
$$r^2=\frac{\alpha^2+\beta^2}{4}-\gamma=\frac{6^2+(-4)^2}{4}-(-3)=\frac{36+16}{4}+3=13+3=16.$$

**Étape 3 — Trouver le rayon.**
La quantité $16$ est strictement positive, donc l'ensemble est un cercle de rayon $r=\sqrt{16}=4$.

> **Conclusion.** Le rayon du cercle vaut $\boxed{4}$.`,
    r`**Étape 1 — Traduire l'appartenance.**
Le point $A(1;y_A)$ appartient à la droite d'équation $2x+y-6=0$ si et seulement si
$$2\times 1+y_A-6=0.$$

**Étape 2 — Résoudre.**
On obtient $2+y_A-6=0$, soit $y_A-4=0$, donc $y_A=4$.

**Étape 3 — Vérifier.**
Pour $A(1;4)$ : $2\times 1+4-6=2+4-6=0$. Le point est bien sur la droite, ce qui confirme la valeur trouvée. On peut aussi écrire l'équation sous la forme $y=6-2x$ : pour $x=1$, on obtient $y=6-2=4$, ce qui redonne bien le même résultat.

> **Conclusion.** $y_A$ vaut « 4 ».`,
    r`**Étape 1 — Justifier A.**
Dans un repère orthonormé, la distance du point $A(x_0;y_0)$ à la droite $ax+by+c=0$ est bien $\frac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}$ : A est vraie.

**Étape 2 — Justifier B et C.**
En complétant les carrés, $x^2+\alpha x=\left(x+\frac{\alpha}{2}\right)^2-\frac{\alpha^2}{4}$ et $y^2+\beta y=\left(y+\frac{\beta}{2}\right)^2-\frac{\beta^2}{4}$ : le centre est $\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)$. B est vraie. Pour C : $\Omega A^2=(1-1)^2+(2-0)^2=4=2^2$, donc $A$ est sur le cercle de centre $\Omega(1;0)$ et de rayon $2$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
Pour $x^2+y^2+2x+2y+5=0$ : $\frac{2^2+2^2}{4}-5=2-5=-3<0$, l'équation ne définit aucun cercle. D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La distance du point $A(x_0;y_0)$ à la droite $ax+by+c=0$ est $\frac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}$. », B : « Le cercle d'équation $x^2+y^2+\alpha x+\beta y+\gamma=0$ a pour centre $\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)$. » et C : « Le point $A(1;2)$ appartient au cercle de centre $\Omega(1;0)$ et de rayon $2$. ».`,
    r`**Étape 1 — Écrire la formule de la distance.**
Pour $A(x_0;y_0)$ et la droite $ax+by+c=0$ :
$$d=\frac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}.$$

**Étape 2 — Remplacer les données.**
Avec $A(2;5)$, $a=4$, $b=-3$ et $c=5$ :
$$d=\frac{\lvert 4\times 2+(-3)\times 5+5\rvert}{\sqrt{4^2+(-3)^2}}=\frac{\lvert 8-15+5\rvert}{\sqrt{25}}=\frac{\lvert -2\rvert}{5}=\frac{2}{5}=0{,}4.$$

**Étape 3 — Vérifier.**
La valeur absolue transforme $-2$ en $2$ : la distance est bien positive et vaut $0{,}4$.

> **Conclusion.** La distance vaut $\boxed{0.4}$.`,
    r`**Étape 1 — Écrire l'équation de la droite.**
Une droite de vecteur normal $\vec n(3;1)$ passant par $A(-1;2)$ a pour équation
$$3(x-(-1))+1(y-2)=0, \qquad\text{soit}\qquad 3x+3+y-2=0,$$
d'où $3x+y+1=0$.

**Étape 2 — Chercher l'intersection avec l'axe des ordonnées.**
Un point de l'axe des ordonnées a pour abscisse $0$. En remplaçant $x$ par $0$ : $3\times 0+y+1=0$, donc $y=-1$.

**Étape 3 — Vérifier.**
Le point $(0;-1)$ vérifie bien $3\times 0+(-1)+1=0$ et appartient donc à $\Delta$. L'ordonnée cherchée est $-1$.

> **Conclusion.** L'ordonnée du point d'intersection vaut $\boxed{-1}$.`,
    r`**Étape 1 — Calculer la distance entre $\Omega$ et $A$.**
$\Omega(1;2)$ et $A(1;-1)$ ont la même abscisse, donc
$$\Omega A=\sqrt{(1-1)^2+(-1-2)^2}=\sqrt{0+(-3)^2}=\sqrt{9}=3.$$

**Étape 2 — Comparer au rayon.**
Le rayon du cercle est $r=3$. Comme $\Omega A=3=r$, le point $A$ est à distance égale au rayon du centre $\Omega$.

**Étape 3 — Conclure.**
Un point appartient au cercle de centre $\Omega$ et de rayon $r$ si et seulement si sa distance à $\Omega$ vaut $r$. C'est le cas ici : la réponse est affirmative.

> **Conclusion.** $A$ appartient au cercle : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
En remplaçant $x$ par $-2$ et $y$ par $1$ dans $x-2y+4$ : $-2-2\times 1+4=-2-2+4=0$. Le point $A(-2;1)$ vérifie l'équation, donc il appartient à la droite : A est vraie.

**Étape 2 — Justifier B et réfuter C.**
Pour $3x+4y-1=0$, un vecteur directeur est $(-b;a)=(-4;3)$ : B est vraie. Pour $x^2+y^2-2x+4y+8=0$, on a $\frac{(-2)^2+4^2}{4}-8=5-8=-3<0$ : l'équation ne définit aucun cercle, C est fausse.

**Étape 3 — Justifier D et conclure.**
Distance de $A(1;2)$ à $4x+3y+5=0$ : $\frac{\lvert 4\times 1+3\times 2+5\rvert}{\sqrt{4^2+3^2}}=\frac{15}{5}=3$ : D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La droite d'équation $x-2y+4=0$ passe par le point $A(-2;1)$. », B : « La droite d'équation $3x+4y-1=0$ a pour vecteur directeur $(-4;3)$. » et D : « La distance du point $A(1;2)$ à la droite d'équation $4x+3y+5=0$ vaut $3$. ».`,
    r`**Étape 1 — Exprimer le rayon en fonction de $k$.**
Pour $x^2+y^2-2x+4y+k=0$, on a $\alpha=-2$, $\beta=4$ et $\gamma=k$. Le centre est $\Omega\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)=(1;-2)$ et
$$r^2=\frac{(-2)^2+4^2}{4}-k=\frac{4+16}{4}-k=5-k.$$

**Étape 2 — Utiliser le rayon donné.**
Le rayon vaut $2$, donc $r^2=2^2=4$. On obtient l'équation $5-k=4$.

**Étape 3 — Résoudre et vérifier.**
Ainsi $k=5-4=1$. On vérifie que $5-k=4>0$ : l'ensemble est bien un cercle, de centre $(1;-2)$ et de rayon $2$.

> **Conclusion.** La valeur cherchée est $k=\boxed{1}$.`,
  ],
};
