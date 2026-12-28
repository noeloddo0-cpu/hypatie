import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-geometrie-reperee (Géométrie repérée). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-produit-scalaire-p7-s0": [
    { title: r`Vecteur normal lu sur une équation cartésienne`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $2x-3y+5=0$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$(-3;2)$`, r`$(2;-3)$`, r`$(3;2)$`, r`$(-2;-3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Constante d'une équation de droite`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(1;2)$ et a pour vecteur normal $\vec n(3;-1)$. Son équation s'écrit $3x-y+c=0$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Reconnaître un vecteur normal`, prompt: r`Vrai ou faux : dans un repère orthonormé, le vecteur $\vec n(2;3)$ est un vecteur normal à la droite d'équation $2x+3y-7=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Constante d'une équation passant par un point`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(2;-1)$ et a pour vecteur normal $\vec n(1;4)$. Son équation s'écrit $x+4y+c=0$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Repérer tous les vecteurs normaux d'une droite`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x-2y+1=0$. Parmi les vecteurs suivants, lesquels sont des vecteurs normaux à $d$ ?`, type: "multi", options: [r`$(3;-2)$`, r`$(-3;2)$`, r`$(2;3)$`, r`$(6;-4)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Équation d'une droite par vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(2;3)$ et admet $\vec n(1;-2)$ pour vecteur normal. Quelle est une équation cartésienne de $d$ ?`, type: "qcm", options: [r`$x-2y-4=0$`, r`$x+2y-4=0$`, r`$2x+y-8=0$`, r`$x-2y+4=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Constante avec un premier point négatif`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(-1;2)$ et admet pour vecteur normal $\vec n(2;5)$. Son équation s'écrit $2x+5y+c=0$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 2 },
    { title: r`Déterminer la constante par appartenance`, prompt: r`Dans un repère orthonormé, la droite $d$ d'équation $3x+4y+c=0$ passe par le point $A(2;-1)$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Vérifier un vecteur directeur`, prompt: r`Vrai ou faux : dans un repère orthonormé, la droite d'équation $2x-3y+1=0$ admet le vecteur $\vec u(3;2)$ comme vecteur directeur. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Équation, vecteur directeur et points d'une droite`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(1;-2)$ et a pour vecteur normal $\vec n(3;1)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d$ a pour équation $3x+y-1=0$`, r`$\vec u(-1;3)$ est un vecteur directeur de $d$`, r`le point $B(2;1)$ appartient à $d$`, r`le point $C(0;1)$ appartient à $d$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Équation réduite d'une parallèle`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(2;-1)$ et est parallèle à la droite $\Delta$ d'équation $5x-2y+3=0$. Quelle est l'équation réduite de $d$ ?`, type: "qcm", options: [r`$y=\dfrac{5}{2}x-6$`, r`$y=\dfrac{5}{2}x+6$`, r`$y=-\dfrac{2}{5}x-6$`, r`$y=\dfrac{2}{5}x-6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Abscisse du point d'intersection avec l'axe des abscisses`, prompt: r`Soit $d$ la droite d'équation $ax+2y-6=0$ avec $a\ne0$. Elle passe par $A(1;2)$. Quelle est l'abscisse du point d'intersection de $d$ avec l'axe des abscisses ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Paramètre pour deux droites perpendiculaires`, prompt: r`Dans un repère orthonormé, les droites $d$ d'équation $2x+3y-1=0$ et $d'$ d'équation $6x-ay+4=0$ sont perpendiculaires. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Vecteur normal déduit de deux points`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par $A(1;2)$ et $B(4;1)$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$(3;-1)$`, r`$(1;-3)$`, r`$(1;3)$`, r`$(-1;3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Propriétés d'une droite donnée`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $2x-3y+6=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d$ admet $\vec n(2;-3)$ comme vecteur normal`, r`$d$ admet $\vec u(3;2)$ comme vecteur directeur`, r`le point $A(0;2)$ appartient à $d$`, r`le point $B(1;1)$ appartient à $d$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation d'une droite passant par deux points`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ passant par $A(1;2)$ et $B(3;-2)$. Quelle est une équation cartésienne de $d$ ?`, type: "qcm", options: [r`$x-2y+3=0$`, r`$2x+y-4=0$`, r`$2x-y+4=0$`, r`$x+2y-5=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre pour une parallèle distincte`, prompt: r`Dans un repère orthonormé, on considère la droite $d_m$ d'équation $(m-1)x+2y-4=0$ et la droite $\Delta$ d'équation $3x+2y+1=0$. La droite $d_m$ est parallèle à $\Delta$ et distincte de $\Delta$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Abscisse d'un point d'intersection`, prompt: r`Dans un repère orthonormé, les droites $d$ d'équation $2x-y+3=0$ et $d'$ d'équation $x+2y-1=0$ se coupent au point $P$. Quelle est l'abscisse de $P$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Synthèse sur les vecteurs normaux et les positions relatives`, prompt: r`Dans un repère orthonormé, on considère les droites $d$ d'équation $ax+by+c=0$ et $\Delta$ d'équation $a'x+b'y+c'=0$, avec $(a;b)\ne(0;0)$ et $(a';b')\ne(0;0)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les droites $d$ et $\Delta$ sont parallèles si et seulement si $ab'-a'b=0$.`, r`Les droites $d$ et $\Delta$ sont perpendiculaires si et seulement si $aa'+bb'=0$.`, r`Le vecteur $\vec n(-b;a)$ est un vecteur normal à $d$.`, r`Si $a'=2a$, $b'=2b$ et $c'=2c$, alors $d$ et $\Delta$ sont confondues.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Équation de la médiatrice d'un segment`, prompt: r`Dans un repère orthonormé, la droite $d$ est la médiatrice du segment $[AB]$ avec $A(2;1)$ et $B(4;3)$. Quelle est une équation cartésienne de $d$ ?`, type: "qcm", options: [r`$x+y-1=0$`, r`$x-y-1=0$`, r`$x+y-7=0$`, r`$x+y-5=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-produit-scalaire-p7-s1": [
    { title: r`Équation d'un cercle donné par son centre et son rayon`, prompt: r`Dans un repère orthonormé, le cercle de centre $\Omega(2;-3)$ et de rayon $4$ a pour équation :`, type: "qcm", options: [r`$(x+2)^2+(y-3)^2=16$`, r`$(x-2)^2+(y+3)^2=16$`, r`$(x-2)^2+(y+3)^2=4$`, r`$(x-2)^2+(y-3)^2=16$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rayon lu sur une équation de cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-1)^2+(y+2)^2=25$. Quel est le rayon de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Rayon et carré du rayon`, prompt: r`Vrai ou faux : dans un repère orthonormé, l'équation $(x-3)^2+(y-1)^2=9$ est celle d'un cercle de centre $\Omega(3;1)$ et de rayon $9$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Ordonnée du centre d'un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-3)^2+(y+1)^2=4$. Quelle est l'ordonnée du centre de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Repérer les points d'un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(1;2)$ et de rayon $3$. Parmi les points suivants, lesquels appartiennent à $\mathcal{C}$ ?`, type: "multi", options: [r`$A(1;5)$`, r`$B(4;2)$`, r`$C(2;4)$`, r`$D(-2;2)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Cercle de diamètre donné`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de diamètre $[AB]$ avec $A(1;2)$ et $B(3;4)$. Quel est le centre de $\mathcal{C}$ et quel est son rayon ?`, type: "qcm", options: [r`centre $I(2;3)$, rayon $2$`, r`centre $I(2;3)$, rayon $4$`, r`centre $I(4;6)$, rayon $\sqrt{2}$`, r`centre $I(2;3)$, rayon $\sqrt{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Rayon d'un cercle passant par un point`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(2;-1)$ passe par le point $A(5;3)$. Quel est le rayon de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Ordonnées des points d'abscisse donnée`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-3)^2+(y+2)^2=25$. Quelles sont les ordonnées des points de $\mathcal{C}$ d'abscisse $3$ ? Quelle est la plus grande de ces ordonnées ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Appartenance d'un point à un cercle`, prompt: r`Vrai ou faux : dans un repère orthonormé, le point $M(2;3)$ appartient au cercle d'équation $(x-1)^2+(y-2)^2=2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Propriétés d'un cercle donné par son équation`, prompt: r`Soit $\mathcal{C}$ le cercle d'équation $(x-2)^2+(y+1)^2=25$ dans un repère orthonormé. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`le centre de $\mathcal{C}$ est $\Omega(2;-1)$`, r`le rayon de $\mathcal{C}$ est $5$`, r`le point $A(5;3)$ appartient à $\mathcal{C}$`, r`le point $B(0;-2)$ appartient à $\mathcal{C}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation développée d'un cercle passant par l'origine`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(-1;2)$ passe par l'origine $O(0;0)$. Quelle est une équation cartésienne développée de $\mathcal{C}$ ?`, type: "qcm", options: [r`$x^2+y^2+2x-4y=0$`, r`$x^2+y^2-2x+4y=0$`, r`$x^2+y^2+2x-4y+5=0$`, r`$x^2+y^2+2x+4y=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Rayon déduit d'une équation développée`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2-2x+4y-11=0$. Quel est le rayon de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Intersection d'un cercle et de la droite d'équation y = x`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ d'équation $(x-2)^2+(y-3)^2=25$ coupe la droite d'équation $y=x$ en deux points. Quelle est la plus grande abscisse de ces deux points ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Reconnaître le cercle décrit par une équation développée`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-6x+2y+6=0$ est :`, type: "qcm", options: [r`un cercle de centre $\Omega(-3;1)$ et de rayon $2$`, r`un cercle de centre $\Omega(3;-1)$ et de rayon $4$`, r`un cercle de centre $\Omega(3;-1)$ et de rayon $2$`, r`l'ensemble vide`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Centre, rayon et point d'un cercle développé`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2-4x+6y-12=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`le centre de $\mathcal{C}$ est $\Omega(2;-3)$`, r`le rayon de $\mathcal{C}$ est $5$`, r`le point $A(5;1)$ appartient à $\mathcal{C}$`, r`le point $B(0;1)$ appartient à $\mathcal{C}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cercle tangent à l'axe des ordonnées`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(2;-1)$ est tangent à l'axe des ordonnées. Quelle est une équation cartésienne développée de $\mathcal{C}$ ?`, type: "qcm", options: [r`$x^2+y^2-4x+2y+4=0$`, r`$x^2+y^2-4x+2y+9=0$`, r`$x^2+y^2-4x+2y-1=0$`, r`$x^2+y^2-4x+2y+1=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Intersection d'un cercle avec une droite verticale`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(3;2)$ passe par $A(1;4)$. La droite d'équation $x=5$ coupe $\mathcal{C}$ en deux points. Quelle est l'ordonnée du point d'intersection de plus grande ordonnée ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Rayon du cercle circonscrit à un triangle rectangle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ passe par les trois points $A(0;0)$, $B(6;0)$ et $C(0;8)$. Quel est le rayon de $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Synthèse sur l'équation d'un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $(x-a)^2+(y-b)^2=r^2$ avec $r>0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le centre de $\mathcal{C}$ est $\Omega(a;b)$.`, r`Le rayon de $\mathcal{C}$ est $r^2$.`, r`L'équation développée est $x^2+y^2-2ax-2by+a^2+b^2-r^2=0$.`, r`Le point $M(a+r;b)$ appartient à $\mathcal{C}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Équation développée d'un cercle de diamètre donné`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour diamètre $[AB]$ avec $A(-1;3)$ et $B(3;5)$. Quelle est l'équation cartésienne développée de $\mathcal{C}$ ?`, type: "qcm", options: [r`$x^2+y^2-2x-8y+12=0$`, r`$x^2+y^2-2x-8y+20=0$`, r`$x^2+y^2+2x+8y+12=0$`, r`$x^2+y^2-2x-8y-5=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-produit-scalaire-p7-s2": [
    { title: r`Reconnaître un cercle de centre l'origine`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2=16$ est :`, type: "qcm", options: [r`un cercle de centre $O(0;0)$ et de rayon $16$`, r`un cercle de centre $O(0;0)$ et de rayon $4$`, r`un point`, r`l'ensemble vide`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rayon d'un cercle par mise sous forme canonique`, prompt: r`Dans un repère orthonormé, l'équation $x^2+y^2-4x-6y+9=0$ est celle d'un cercle. Quel est son rayon ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Un carré somme nul est un point`, prompt: r`Vrai ou faux : dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2+4x-2y+5=0$ est un cercle. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Abscisse du centre d'un cercle`, prompt: r`Dans un repère orthonormé, l'équation $x^2+y^2+2x-4y=0$ est celle d'un cercle. Quelle est l'abscisse de son centre ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Repérer les équations de cercle`, prompt: r`Dans un repère orthonormé, parmi les équations suivantes, lesquelles sont celles d'un cercle ?`, type: "multi", options: [r`$x^2+y^2=9$`, r`$(x-1)^2+(y+2)^2=0$`, r`$x^2+y^2-2x+4y+4=0$`, r`$(x+3)^2+(y-1)^2=-2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Nature de l'ensemble défini par une équation`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-2x+6y+6=0$ est :`, type: "qcm", options: [r`un cercle de centre $\Omega(1;-3)$ et de rayon $4$`, r`un cercle de centre $\Omega(-1;3)$ et de rayon $2$`, r`un cercle de centre $\Omega(1;-3)$ et de rayon $2$`, r`un point`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rayon d'un cercle avec termes linéaires`, prompt: r`Dans un repère orthonormé, l'équation $x^2+y^2-8x+2y+8=0$ est celle d'un cercle. Quel est son rayon ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Paramètre pour obtenir un point unique`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ vérifiant $x^2+y^2-6x-2y+c=0$ est réduit à un point unique. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Reconnaître un ensemble vide`, prompt: r`Vrai ou faux : dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2+2x+4y+9=0$ est vide. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Propriétés d'un cercle défini implicitement`, prompt: r`Dans un repère orthonormé, soit $\mathcal{C}$ l'ensemble des points $M(x;y)$ tels que $x^2+y^2-6x+4y-3=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathcal{C}$ est un cercle de centre $\Omega(3;-2)$`, r`le rayon de $\mathcal{C}$ est $4$`, r`$\mathcal{C}$ est un point`, r`le point $A(3;2)$ appartient à $\mathcal{C}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Identifier un ensemble vide`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-2x+4y+7=0$ est :`, type: "qcm", options: [r`un cercle de centre $\Omega(1;-2)$ et de rayon $\sqrt{5}$`, r`un point`, r`l'ensemble vide`, r`un cercle de centre $\Omega(1;-2)$ et de rayon $\sqrt{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre pour un rayon imposé`, prompt: r`Dans un repère orthonormé, pour quelle valeur de $m$ l'ensemble des points $M(x;y)$ tels que $x^2+y^2-4x+2y+m=0$ est-il un cercle de rayon $3$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Plus petit entier pour un ensemble vide`, prompt: r`Quel est le plus petit entier $m$ tel que l'ensemble des points $M(x;y)$ vérifiant $x^2+y^2-2x+4y+m=0$ soit vide ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Reconnaître un singleton`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-4x-6y+13=0$ est :`, type: "qcm", options: [r`un point de coordonnées $(2;3)$`, r`un cercle de centre $\Omega(2;3)$ et de rayon $\sqrt{13}$`, r`l'ensemble vide`, r`un cercle de centre $\Omega(-2;-3)$ et de rayon $2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Famille de cercles dépendant d'un paramètre`, prompt: r`Pour tout réel $m$, on considère l'ensemble $\mathcal{E}_m$ des points $M(x;y)$ tels que $x^2+y^2-2mx+2y+m^2-1=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $m$, $\mathcal{E}_m$ est un cercle.`, r`Le centre de $\mathcal{E}_m$ est $\Omega(m;-1)$.`, r`Le rayon de $\mathcal{E}_m$ dépend de $m$.`, r`Pour $m=0$, $\mathcal{E}_0$ a pour équation $x^2+(y+1)^2=2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Condition pour qu'un ensemble soit un cercle`, prompt: r`Dans un repère orthonormé, on considère l'ensemble $\mathcal{E}$ des points $M(x;y)$ tels que $x^2+y^2-2(m+1)x+4y+5=0$, où $m$ est un réel. Pour quelle condition sur $m$ l'ensemble $\mathcal{E}$ est-il un cercle ?`, type: "qcm", options: [r`$-2<m<0$`, r`$m>0$ ou $m<-2$`, r`$m\ge0$ ou $m\le-2$`, r`$m\ne-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre pour un rayon imposé avec deux paramètres`, prompt: r`Dans un repère orthonormé, on considère l'ensemble $\mathcal{E}_m$ des points $M(x;y)$ tels que $x^2+y^2-2mx+4y+m^2-2m=0$. Pour quelle valeur de $m$ l'ensemble $\mathcal{E}_m$ est-il un cercle de rayon $\sqrt{2}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Paramètre pour un cercle de rayon donné`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x;y)$ tels que $x^2+y^2-4x-2y+m=0$ est un cercle de rayon $2\sqrt{3}$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 5 },
    { title: r`Synthèse sur les trois natures possibles`, prompt: r`Pour tout réel $m$, on considère l'ensemble $\mathcal{E}_m$ des points $M(x;y)$ tels que $x^2+y^2-2x+4y+m=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m=5$, alors $\mathcal{E}_5$ est un point unique.`, r`Si $m=6$, alors $\mathcal{E}_6$ est vide.`, r`Si $m=0$, alors $\mathcal{E}_0$ est un cercle de rayon $\sqrt{5}$.`, r`Pour tout réel $m$, $\mathcal{E}_m$ est un cercle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Condition liant cercle et rayon minimal`, prompt: r`Dans un repère orthonormé, on considère l'ensemble $\mathcal{E}$ des points $M(x;y)$ tels que $x^2+y^2-2x+4y+m=0$. L'ensemble $\mathcal{E}$ est un cercle de rayon supérieur ou égal à $2$. À quelle condition sur $m$ cela correspond-il ?`, type: "qcm", options: [r`$m\ge1$`, r`$m<1$`, r`$m\le5$`, r`$m\le1$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-produit-scalaire-p7-s3": [
    { title: r`Position d'une droite par rapport à un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;2)$ et pour rayon $3$, et la droite $d$ a pour équation $x+y-1=0$. Que peut-on dire de la position de $d$ par rapport à $\mathcal{C}$ ?`, type: "qcm", options: [r`la droite $d$ ne coupe pas le cercle $\mathcal{C}$`, r`la droite $d$ coupe le cercle $\mathcal{C}$ en deux points`, r`la droite $d$ est tangente au cercle $\mathcal{C}$`, r`la droite $d$ passe par le centre $\Omega$ du cercle $\mathcal{C}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Distance d'un centre à une droite verticale`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-2)^2+(y+1)^2=25$. Que vaut la distance de son centre $\Omega$ à la droite d'équation $x=6$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Reconnaître une droite tangente`, prompt: r`Vrai ou faux : dans un repère orthonormé, la droite d'équation $y=4$ est tangente au cercle d'équation $x^2+(y-2)^2=4$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Distance nulle d'un centre à une droite`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x+1)^2+(y-3)^2=16$. Que vaut la distance de son centre $\Omega$ à la droite d'équation $x+y-2=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Repérer les droites sécantes à un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=25$. Parmi les droites suivantes, lesquelles coupent $\mathcal{C}$ en deux points ?`, type: "multi", options: [r`$y=6$`, r`$x=3$`, r`$x+y=8$`, r`$y=-4$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Calculer une distance d'un centre à une droite`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(2;-1)$ et pour rayon $3$, et la droite $d$ a pour équation $3x+4y-5=0$. La distance de $\Omega$ à $d$ est égale à :`, type: "qcm", options: [r`$3$`, r`$\dfrac{5}{3}$`, r`$\dfrac{3}{5}$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Distance d'un centre à une droite oblique`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;-2)$ et pour rayon $5$, et la droite $d$ a pour équation $3x+4y-10=0$. Que vaut la distance de $\Omega$ à $d$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Vérifier la tangence par le calcul`, prompt: r`Vrai ou faux : dans un repère orthonormé, la droite d'équation $y=2x+10$ est tangente au cercle de centre $O(0;0)$ et de rayon $\sqrt{20}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Nombre de points d'intersection`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-1)^2+(y+3)^2=4$. Quel est le nombre de points d'intersection de $\mathcal{C}$ avec la droite d'équation $y=1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Vérifier la position de plusieurs droites`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(2;1)$ et de rayon $4$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`la droite d'équation $y=5$ est tangente à $\mathcal{C}$`, r`la droite d'équation $x=2$ coupe $\mathcal{C}$ en deux points`, r`la droite d'équation $x+y-10=0$ ne coupe pas $\mathcal{C}$`, r`la droite d'équation $y=-2$ passe par le centre $\Omega$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Longueur d'une corde d'un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-1)^2+(y+2)^2=25$ et la droite $d$ a pour équation $3x-4y+5=0$. La droite $d$ coupe $\mathcal{C}$ en deux points. Quelle est la longueur de la corde ainsi déterminée ?`, type: "qcm", options: [r`$\dfrac{6\sqrt{41}}{5}$`, r`$\dfrac{3\sqrt{41}}{5}$`, r`$\dfrac{32}{5}$`, r`$\dfrac{16}{5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Corde parallèle à l'axe des abscisses`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;2)$ et pour rayon $5$. La droite d'équation $y=-1$ coupe $\mathcal{C}$ en deux points $A$ et $B$. Quelle est la longueur $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Plus petite valeur d'un paramètre pour une tangente`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;2)$ et pour rayon $\sqrt{2}$. La droite $d_m$ a pour équation $y=x+m$, où $m$ est un réel. Pour quelle plus petite valeur de $m$ la droite $d_m$ est-elle tangente à $\mathcal{C}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Position d'une droite et d'un cercle développé`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2-4x+2y-4=0$ et la droite $d$ a pour équation $y=x+1$. Quelle proposition est vraie ?`, type: "qcm", options: [r`la distance du centre $\Omega$ à $d$ vaut $2$ et $d$ est tangente à $\mathcal{C}$`, r`la distance du centre $\Omega$ à $d$ vaut $2\sqrt{2}$ et $d$ est tangente à $\mathcal{C}$`, r`la distance du centre $\Omega$ à $d$ vaut $2$ et $d$ coupe $\mathcal{C}$ en deux points`, r`la distance du centre $\Omega$ à $d$ vaut $2\sqrt{2}$ et $d$ coupe $\mathcal{C}$ en deux points`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Distance, tangence et longueur de corde`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(1;2)$ et de rayon $5$, et la droite $d$ d'équation $3x+4y+4=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`la distance de $\Omega$ à $d$ vaut $3$`, r`la droite $d$ est tangente à $\mathcal{C}$`, r`la droite $d$ coupe $\mathcal{C}$ selon une corde de longueur $8$`, r`la droite $d$ passe par le centre $\Omega$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Tangente menée depuis un point extérieur`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2=9$ et $A$ est le point de coordonnées $(0;5)$. La tangente à $\mathcal{C}$ passant par $A$ et de coefficient directeur positif a pour équation :`, type: "qcm", options: [r`$4x-3y+15=0$`, r`$4x+3y-15=0$`, r`$4x-3y-15=0$`, r`$3x-4y+15=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des paramètres pour deux tangentes`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;-2)$ et pour rayon $5$. La droite $d_k$ a pour équation $3x-4y+k=0$, où $k$ est un réel. La droite $d_k$ est tangente à $\mathcal{C}$ pour exactement deux valeurs de $k$. Quelle est la somme de ces deux valeurs ?`, type: "numeric", answer: { type: "numeric", value: -22 }, difficulty: 5 },
    { title: r`Distance minimale entre un cercle et une droite`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(1;-2)$ et pour rayon $3$, et la droite $d$ a pour équation $4x-3y+10=0$. Quelle est la distance minimale entre un point de $\mathcal{C}$ et un point de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Valeurs d'un paramètre pour une tangente`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-2)^2+(y-1)^2=4$ et la droite $d_m$ a pour équation $x+y-m=0$, où $m$ est un réel. Pour quelles valeurs de $m$ la droite $d_m$ est-elle tangente à $\mathcal{C}$ ?`, type: "qcm", options: [r`$m=3+2\sqrt{2}$ uniquement`, r`$m=3+\sqrt{2}$ uniquement`, r`$m=3+2\sqrt{2}$ ou $m=3-2\sqrt{2}$`, r`$m=3$ ou $m=-3$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur les positions relatives`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2-2x+4y-20=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`la droite $d_1$ d'équation $3x+4y+5=0$ est tangente à $\mathcal{C}$`, r`la droite $d_2$ d'équation $4x-3y-1=0$ coupe $\mathcal{C}$ en deux points`, r`la droite $d_3$ d'équation $y=3$ est tangente à $\mathcal{C}$`, r`la droite $d_4$ d'équation $x+y-8=0$ ne coupe pas $\mathcal{C}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p1-s0": [
    { title: r`Vecteur normal et produit scalaire nul`, prompt: r`Dans un repère orthonormé, une droite $d$ admet pour vecteur directeur $\vec{u}\binom{2}{5}$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$\binom{-5}{2}$`, r`$\binom{5}{2}$`, r`$\binom{2}{5}$`, r`$\binom{2}{-5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Déterminer une coordonnée d'un vecteur normal`, prompt: r`Dans un repère orthonormé, une droite $d$ a pour vecteur directeur $\vec{u}\binom{3}{-4}$. Le vecteur $\vec{n}\binom{k}{6}$ est normal à $d$. Déterminer $k$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Reconnaître un vecteur normal à partir de deux points`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$ et $B(4\,;\,5)$. Le vecteur $\vec{n}\binom{1}{-1}$ est-il un vecteur normal à la droite $(AB)$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Plusieurs vecteurs normaux à une même droite`, prompt: r`Dans un repère orthonormé, une droite $d$ a pour vecteur directeur $\vec{u}\binom{2}{-3}$. Parmi les vecteurs suivants, lesquels sont des vecteurs normaux à $d$ ?`, type: "multi", options: [r`$\binom{3}{2}$`, r`$\binom{-3}{-2}$`, r`$\binom{4}{-6}$`, r`$\binom{-6}{-4}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Vecteur normal à la droite passant par deux points`, prompt: r`Dans un repère orthonormé, on considère les points $A(-1\,;\,3)$ et $B(2\,;\,-1)$. Quel vecteur est normal à la droite $(AB)$ ?`, type: "qcm", options: [r`$\binom{3}{4}$`, r`$\binom{-4}{3}$`, r`$\binom{4}{3}$`, r`$\binom{3}{-4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vecteur directeur connaissant un vecteur normal`, prompt: r`Dans un repère orthonormé, une droite $d$ admet $\vec{n}\binom{2}{-3}$ comme vecteur normal. Le vecteur $\vec{u}\binom{k}{4}$ est un vecteur directeur de $d$. Déterminer $k$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Multiples d'un vecteur normal`, prompt: r`Vrai ou faux : si $\vec{n}$ est un vecteur normal à une droite $d$, alors $-5\vec{n}$ est aussi un vecteur normal à $d$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Propriétés des vecteurs normaux`, prompt: r`Dans un repère orthonormé, une droite $d$ a pour vecteur directeur $\vec{u}\binom{-1}{4}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le vecteur $\binom{-4}{-1}$ est normal à $d$.`, r`Le vecteur $\binom{8}{2}$ n'est pas normal à $d$.`, r`Le vecteur $\binom{4}{1}$ est normal à $d$.`, r`La direction normale à $d$ est unique.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Normale à une droite définie par deux points`, prompt: r`Dans un repère orthonormé, on considère les points $A(2\,;\,-1)$ et $B(-1\,;\,2)$. Quel vecteur est normal à la droite $(AB)$ ?`, type: "qcm", options: [r`$\binom{1}{-1}$`, r`$\binom{1}{1}$`, r`$\binom{-1}{1}$`, r`$\binom{3}{1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Vecteur normal à la médiatrice d'un segment`, prompt: r`Dans un repère orthonormé, on considère les points $A(0\,;\,1)$ et $B(2\,;\,5)$. La médiatrice de $[AB]$ admet pour vecteur normal $\vec{n}\binom{k}{6}$. Déterminer $k$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Vecteur normal dépendant d'un paramètre`, prompt: r`Soit $x$ un réel. Dans un repère orthonormé, une droite $d$ a pour vecteur directeur $\vec{u}\binom{2}{x}$. Un vecteur normal à $d$ a pour ordonnée $4$. Exprimer son abscisse en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-2*x", variable: "x" }, difficulty: 3 },
    { title: r`Deux droites de même vecteur normal`, prompt: r`Vrai ou faux : dans un repère orthonormé, deux droites distinctes $d$ et $d'$ qui admettent un même vecteur normal $\vec{n}\neq\vec{0}$ sont parallèles. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Normale à un côté d'un quadrilatère`, prompt: r`Dans un repère orthonormé, on considère les points $A(-1\,;\,1)$, $B(2\,;\,3)$, $C(4\,;\,0)$ et $D(1\,;\,-2)$. Quel vecteur est normal à la droite $(BC)$ ?`, type: "qcm", options: [r`$\binom{2}{-3}$`, r`$\binom{3}{-2}$`, r`$\binom{-2}{3}$`, r`$\binom{3}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Normales, perpendiculaires et parallèles`, prompt: r`Dans un repère orthonormé, une droite $d$ a pour vecteur directeur $\vec{u}\binom{3}{-1}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le vecteur $\binom{1}{3}$ est normal à $d$.`, r`Le vecteur $\binom{-6}{-2}$ est normal à $d$.`, r`Le vecteur $\binom{2}{6}$ est normal à $d$.`, r`Toute droite perpendiculaire à $d$ admet $\binom{1}{3}$ comme vecteur directeur.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Paramètre réel pour qu'un vecteur soit normal`, prompt: r`Dans un repère orthonormé, $m$ est un réel. Une droite $d$ a pour vecteur directeur $\vec{u}\binom{m+1}{2}$ et le vecteur $\vec{n}\binom{3}{m}$ est normal à $d$. Déterminer $m$.`, type: "numeric", answer: { type: "numeric", value: -0.6 }, difficulty: 4 },
    { title: r`Abscisse d'un vecteur normal à une droite variable`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$ et $B(4\,;\,x)$, où $x$ est un réel. Un vecteur normal à la droite $(AB)$ a pour ordonnée $3$. Exprimer son abscisse en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2-x", variable: "x" }, difficulty: 4 },
    { title: r`Normale, hauteur et médiatrice`, prompt: r`Dans un repère orthonormé, on considère les points $A(-2\,;\,1)$, $B(1\,;\,4)$ et $C(3\,;\,0)$. Soit $d$ la droite passant par $B$ et de vecteur normal $\overrightarrow{AC}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$d$ est la médiatrice de $[AC]$.`, r`$d$ est la hauteur issue de $B$ dans le triangle $ABC$.`, r`$d$ est parallèle à $(AC)$.`, r`$d$ est perpendiculaire à $(AB)$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Colinéarité et vecteur normal`, prompt: r`Vrai ou faux : si $\vec{n}$ est un vecteur normal à une droite $d$, alors tout vecteur colinéaire à $\vec{n}$ est un vecteur normal à $d$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Triangle rectangle et vecteur normal`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,-2)$, $B(4\,;\,0)$ et $C(0\,;\,y)$, où $y$ est un réel. Le triangle $ABC$ est rectangle en $A$. Déterminer $y$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 6 },
    { title: r`Perpendicularité et ordonnée d'un point variable`, prompt: r`Dans un repère orthonormé, $d$ est une droite de vecteur directeur $\vec{u}\binom{1}{x}$, où $x$ est un réel non nul. Les points $A(2\,;\,3)$ et $B(5\,;\,y)$ sont tels que la droite $(AB)$ soit perpendiculaire à $d$. Exprimer $y$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3-3/x", variable: "x" }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p1-s1": [
    { title: r`Appartenance d'un point à une droite`, prompt: r`Dans un repère du plan, la droite $d$ a pour équation cartésienne $3x - 2y + 1 = 0$. Le point $A(1\,;\,2)$ appartient-il à $d$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Vecteur normal d'une droite donnée par son équation`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $5x - 2y + 7 = 0$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$\vec{n}\binom{-2}{5}$`, r`$\vec{n}\binom{2}{5}$`, r`$\vec{n}\binom{5}{-2}$`, r`$\vec{n}\binom{5}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Déterminer le coefficient constant d'une équation`, prompt: r`La droite $d$ passe par le point $A(3\,;\,-1)$ et admet le vecteur $\vec{n}\binom{2}{1}$ pour vecteur normal. Son équation cartésienne s'écrit $2x + y + c = 0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Équation cartésienne d'une droite définie par un point et un vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par le point $A(1\,;\,4)$ et admet le vecteur $\vec{n}\binom{1}{2}$ pour vecteur normal. Quelle est une équation cartésienne de $d$ ?`, type: "qcm", options: [r`$x + 2y - 9 = 0$`, r`$x + 2y + 9 = 0$`, r`$2x + y - 6 = 0$`, r`$x + 2y - 7 = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Paramètre pour qu'un point appartienne à une droite`, prompt: r`On considère la droite $d$ d'équation cartésienne $2x - 3y + 5 = 0$. Le point $A(2\,;\,a)$ appartient à $d$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Lire un vecteur normal, un vecteur directeur et tester une équivalence`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $3x - 4y + 2 = 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\vec{n}\binom{3}{-4}$ est un vecteur normal à $d$.`, r`$\vec{u}\binom{4}{3}$ est un vecteur directeur de $d$.`, r`Le point $A(2\,;\,1)$ appartient à $d$.`, r`$6x - 8y + 4 = 0$ est une équation cartésienne de $d$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Exprimer l'ordonnée y en fonction de x`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par le point $A(1\,;\,-2)$ et admet le vecteur $\vec{u}\binom{1}{3}$ pour vecteur directeur. Exprimer l'ordonnée $y$ d'un point $M(x\,;\,y)$ de $d$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x-5", variable: "x" }, difficulty: 2 },
    { title: r`Reconnaître deux droites parallèles`, prompt: r`Dans un repère du plan, on considère les droites $d$ et $d'$ d'équations respectives $2x + 3y - 6 = 0$ et $4x + 6y + 1 = 0$. Les droites $d$ et $d'$ sont-elles parallèles ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Abscisse du point d'intersection de deux droites`, prompt: r`Dans un repère du plan, on considère les droites $d : 3x - 2y + 4 = 0$ et $d' : x + y - 3 = 0$. Les droites $d$ et $d'$ se coupent au point $I$. Quelle est l'abscisse de $I$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Vecteur normal à la droite passant par deux points`, prompt: r`Dans un repère orthonormé, on considère les points $A(-1\,;\,2)$ et $B(3\,;\,5)$. Quel vecteur est un vecteur normal à la droite $(AB)$ ?`, type: "qcm", options: [r`$\vec{n}\binom{4}{3}$`, r`$\vec{n}\binom{3}{4}$`, r`$\vec{n}\binom{-4}{3}$`, r`$\vec{n}\binom{-3}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vecteurs normaux et équations dans une configuration de trois points`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$, $B(4\,;\,3)$ et $C(3\,;\,5)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite $(AB)$ admet le vecteur $\vec{n}\binom{-1}{3}$ pour vecteur normal.`, r`La droite $(AC)$ a pour équation cartésienne $3x - 2y + 1 = 0$.`, r`La droite $(BC)$ admet le vecteur $\vec{n}\binom{-2}{-1}$ pour vecteur normal.`, r`Le triangle $ABC$ est rectangle en $A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Ordonnée de l'intersection d'une médiatrice avec l'axe des ordonnées`, prompt: r`Dans un repère orthonormé, on considère les points $A(-2\,;\,1)$ et $B(4\,;\,3)$. La médiatrice du segment $[AB]$ coupe l'axe des ordonnées au point $P$. Quelle est l'ordonnée de $P$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Paramètre pour qu'un vecteur soit directeur d'une droite`, prompt: r`Soit $m$ un réel. On considère la droite $d_m$ d'équation cartésienne $(m-1)x + (2m+1)y + 3 = 0$. Pour quelle valeur de $m$ le vecteur $\vec{v}\binom{3}{-1}$ est-il un vecteur directeur de $d_m$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Position relative de trois droites`, prompt: r`Dans un repère orthonormé, on considère les droites $d_1 : 2x + 3y - 1 = 0$, $d_2 : 6x + 9y + 2 = 0$ et $d_3 : 3x - 2y + 4 = 0$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Les trois droites sont parallèles.`, r`Les droites $d_1$ et $d_2$ sont parallèles, et $d_3$ est perpendiculaire à $d_1$.`, r`Les droites $d_1$ et $d_2$ sont sécantes, et $d_3$ est perpendiculaire à $d_1$.`, r`Les trois droites sont concourantes.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Quand une équation paramétrique définit-elle une droite ?`, prompt: r`Soit $m$ un réel. L'équation $(m-1)x + (m^2-1)y + 3 = 0$ définit une droite pour :`, type: "qcm", options: [r`tout réel $m$`, r`tout réel $m$ différent de $-1$`, r`tout réel $m$ différent de $1$`, r`$m = 1$ seulement`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Analyser une droite et une droite parallèle`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $2x + 3y - 6 = 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le point $A(-3\,;\,4)$ appartient à $d$.`, r`La droite $d$ est parallèle à la droite d'équation $4x + 6y - 1 = 0$.`, r`La droite $d$ coupe l'axe des abscisses au point $E(-3\,;\,0)$.`, r`Le vecteur $\vec{u}\binom{2}{3}$ est un vecteur directeur de $d$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Coordonnées de l'orthocentre d'un triangle`, prompt: r`Dans un repère orthonormé, on considère le triangle $ABC$ avec $A(-1\,;\,2)$, $B(3\,;\,5)$ et $C(5\,;\,-1)$. Quelles sont les coordonnées de l'orthocentre $H$ du triangle $ABC$ ?`, type: "qcm", options: [r`$H(2\,;\,3)$`, r`$H\left(\dfrac{7}{3}\,;\,2\right)$`, r`$H\left(\dfrac{5}{2}\,;\,\dfrac{3}{2}\right)$`, r`$H(-2\,;\,-3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Famille de droites passant par un point fixe et perpendicularité`, prompt: r`Pour tout réel $m$, on considère la droite $d_m$ d'équation cartésienne $(m-1)x + (m+2)y - 5m - 1 = 0$. Après avoir montré que toutes les droites $d_m$ passent par un point fixe $F$, déterminer la valeur de $m$ pour laquelle $d_m$ est perpendiculaire à la droite $\Delta$ d'équation $3x + y - 5 = 0$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Projeté orthogonal d'un point sur une droite`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $4x - 3y + 7 = 0$ et $A$ est le point de coordonnées $(5\,;\,2)$. Soit $H$ le projeté orthogonal de $A$ sur $d$, c'est-à-dire l'intersection de $d$ avec la droite $\Delta$ perpendiculaire à $d$ passant par $A$. Déterminer les coordonnées de $H$ et vérifier que $H$ appartient à $d$. Quelle est l'abscisse de $H$ ?`, type: "numeric", answer: { type: "numeric", value: 1.64 }, difficulty: 6 },
    { title: r`Symétrique d'un point par rapport à une droite`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $2x + y - 3 = 0$ et $A$ est le point de coordonnées $(4\,;\,1)$. Soit $H$ le projeté orthogonal de $A$ sur $d$. Le point $A'$ est le symétrique de $A$ par rapport à $H$, c'est-à-dire que $H$ est le milieu du segment $[AA']$. Quelle est l'abscisse de $A'$ ?`, type: "numeric", answer: { type: "numeric", value: -0.8 }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p1-s2": [
    { title: r`Équation réduite d'une droite donnée en forme cartésienne`, prompt: r`La droite $(d)$ du plan muni d'un repère orthonormé a pour équation cartésienne $3x-4y+7=0$. Quelle est son équation réduite ?`, type: "qcm", options: [r`$y=-\dfrac{3}{4}x+\dfrac{7}{4}$`, r`$y=\dfrac{3}{4}x+\dfrac{7}{4}$`, r`$y=\dfrac{3}{4}x-\dfrac{7}{4}$`, r`$y=\dfrac{4}{3}x+\dfrac{7}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient directeur d'une droite donnée en forme cartésienne`, prompt: r`La droite $(d)$ a pour équation cartésienne $5x+2y-3=0$. Quel est le coefficient directeur (la pente) de la droite $(d)$ ?`, type: "numeric", answer: { type: "numeric", value: -2.5 }, difficulty: 1 },
    { title: r`Vecteur normal à une droite sans terme en y`, prompt: r`Dans un repère orthonormé, la droite $(d)$ a pour équation $3x-6=0$. Parmi les vecteurs suivants, lequel est un vecteur normal à la droite $(d)$ ?`, type: "qcm", options: [r`$\binom{0}{1}$`, r`$\binom{3}{-6}$`, r`$\binom{1}{0}$`, r`$\binom{1}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Pente d'une droite d'équation 4x+7=0`, prompt: r`Vrai ou faux : la droite d'équation $4x+7=0$ possède un coefficient directeur (une pente). Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Passer d'une équation réduite à une équation cartésienne`, prompt: r`La droite $(d)$ a pour équation réduite $y=-\dfrac{2}{5}x+3$. Son équation cartésienne s'écrit $2x+5y+c=0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 2 },
    { title: r`Vecteur normal d'une droite donnée par son équation réduite`, prompt: r`Dans un repère orthonormé, la droite $(d)$ a pour équation réduite $y=3x+5$. Parmi les vecteurs suivants, lequel est un vecteur normal à $(d)$ ?`, type: "qcm", options: [r`$\binom{1}{3}$`, r`$\binom{1}{-3}$`, r`$\binom{3}{1}$`, r`$\binom{3}{-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Équation réduite d'une droite à partir de son équation cartésienne`, prompt: r`La droite $(d)$ a pour équation cartésienne $6x-3y+9=0$. Donner l'expression de $y$ en fonction de $x$ pour obtenir l'équation réduite $y=mx+p$ de $(d)$.`, type: "expression", answer: { type: "expression", expected: "2*x+3", variable: "x" }, difficulty: 2 },
    { title: r`Vecteurs et points d'une droite d'équation y=-2x+5`, prompt: r`Dans un repère orthonormé, on considère la droite $(d)$ d'équation $y=-2x+5$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Une équation cartésienne de $(d)$ est $2x+y-5=0$.`, r`Le vecteur $\vec{u}\binom{1}{-2}$ est un vecteur directeur de $(d)$.`, r`Le vecteur $\vec{n}\binom{1}{-2}$ est un vecteur normal à $(d)$.`, r`Le point $A(1\,;\,3)$ appartient à $(d)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Équation cartésienne d'une droite définie par un point et un vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $(d)$ passe par le point $A(2\,;\,3)$ et admet pour vecteur normal $\vec{n}\binom{4}{-1}$. Son équation cartésienne s'écrit $4x-y+c=0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Équation réduite d'une droite définie par un point et un vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $(d)$ passe par le point $A(-1\,;\,2)$ et admet pour vecteur normal $\vec{n}\binom{3}{5}$. Donner l'expression de $y$ en fonction de $x$ dans l'équation réduite $y=mx+p$ de $(d)$.`, type: "expression", answer: { type: "expression", expected: "-3/5*x+7/5", variable: "x" }, difficulty: 3 },
    { title: r`Vecteur normal associé à un vecteur directeur`, prompt: r`Dans un repère orthonormé, la droite $(d)$ admet pour vecteur directeur $\vec{u}\binom{-2}{5}$. Parmi les vecteurs suivants, lequel est un vecteur normal à $(d)$ ?`, type: "qcm", options: [r`$\binom{2}{5}$`, r`$\binom{5}{2}$`, r`$\binom{-2}{5}$`, r`$\binom{2}{-5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Droites parallèles à une droite donnée par son équation cartésienne`, prompt: r`Dans un repère orthonormé, on considère la droite $(d)$ d'équation $2x-3y+1=0$. Parmi les droites suivantes, lesquelles sont parallèles à $(d)$ ?`, type: "multi", options: [r`$\Delta_1 : y=\dfrac{2}{3}x-4$`, r`$\Delta_2 : 4x-6y+5=0$`, r`$\Delta_3 : 3x-2y+7=0$`, r`$\Delta_4 : x=\dfrac{2}{3}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Équation d'une hauteur dans un triangle`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$, $B(4\,;\,1)$ et $C(3\,;\,4)$. La hauteur issue de $A$ dans le triangle $ABC$ a pour équation $x-3y+c=0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Droite verticale dépendant d'un paramètre`, prompt: r`Soit $m$ un réel. On considère la droite $(d_m)$ d'équation $(m-1)x+(m+4)y+2=0$. Pour quelle valeur de $m$ la droite $(d_m)$ est-elle une droite verticale ?`, type: "qcm", options: [r`$m=-4$`, r`$m=1$`, r`$m=4$`, r`$m=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Équation réduite de la droite passant par deux points`, prompt: r`Dans un repère orthonormé, on considère les points $A(2\,;\,5)$ et $B(6\,;\,3)$. Donner l'expression de $y$ en fonction de $x$ dans l'équation réduite $y=mx+p$ de la droite $(AB)$.`, type: "expression", answer: { type: "expression", expected: "-1/2*x+6", variable: "x" }, difficulty: 4 },
    { title: r`Analyser une droite donnée par son équation cartésienne`, prompt: r`Dans un repère orthonormé, on considère la droite $(d)$ d'équation $3x-2y+6=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite $(d)$ passe par le point $A(-2\,;\,0)$.`, r`L'équation réduite de $(d)$ est $y=\dfrac{3}{2}x+3$.`, r`Le vecteur $\vec{n}\binom{3}{-2}$ est un vecteur normal à $(d)$.`, r`La droite $(d)$ est parallèle à la droite d'équation $y=-\dfrac{2}{3}x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Distance d'un point à une droite par projection orthogonale`, prompt: r`Dans un repère orthonormé, on considère la droite $(d)$ d'équation $3x+4y-10=0$ et le point $A(-2\,;\,5)$. Soit $H$ le projeté orthogonal de $A$ sur $(d)$. Quelle est la longueur $AH$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 5 },
    { title: r`Famille de droites parallèle à une droite donnée`, prompt: r`Pour tout réel $m$, on considère la droite $(d_m)$ d'équation $(m+1)x+(2-m)y-3=0$. Pour quelle valeur de $m$ la droite $(d_m)$ est-elle parallèle à la droite $(D)$ d'équation $y=2x$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Équation de la médiatrice d'un segment`, prompt: r`Dans un repère orthonormé, on considère les points $A(-1\,;\,2)$ et $B(3\,;\,4)$. La médiatrice du segment $[AB]$ est la droite $(d)$. Laquelle des équations suivantes est une équation cartésienne de $(d)$ ?`, type: "qcm", options: [r`$x-2y+5=0$`, r`$x+2y-7=0$`, r`$2x+y-10=0$`, r`$2x+y-5=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Étude croisée de deux droites`, prompt: r`Dans un repère orthonormé, on considère la droite $(d)$ d'équation $2x+3y-6=0$ et la droite $(d')$ d'équation $y=\dfrac{2}{3}x+1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\vec{u}\binom{-3}{2}$ est un vecteur directeur de $(d)$.`, r`Les droites $(d)$ et $(d')$ sont parallèles.`, r`La droite $(d)$ coupe l'axe des ordonnées au point $B(0\,;\,2)$.`, r`Les droites $(d)$ et $(d')$ se coupent au point $E\left(\dfrac{3}{4}\,;\,\dfrac{3}{2}\right)$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p1-s3": [
    { title: r`Vecteur normal d'une droite`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $5x-2y+7=0$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$\binom{5}{-2}$`, r`$\binom{-2}{5}$`, r`$\binom{5}{2}$`, r`$\binom{2}{5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Position relative de deux droites`, prompt: r`On considère les droites $d\colon 2x+3y-1=0$ et $d'\colon 4x+6y+5=0$. Sont-elles strictement parallèles, confondues, perpendiculaires ou sécantes ? Répondre par « strictement parallèles », « confondues », « perpendiculaires » ou « sécantes ».`, type: "short", answer: { type: "short", accepted: ["strictement parallèles"] }, difficulty: 1 },
    { title: r`Paramètre pour deux droites parallèles`, prompt: r`Déterminer le réel $m$ tel que les droites $d\colon 3x-2y+1=0$ et $d'\colon mx+4y-5=0$ soient parallèles.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 1 },
    { title: r`Droite perpendiculaire à une droite donnée`, prompt: r`Dans un repère orthonormé, quelle droite est perpendiculaire à la droite $d\colon 3x-4y+5=0$ ?`, type: "qcm", options: [r`$-4x+3y-2=0$`, r`$3x+4y+1=0$`, r`$4x+3y-1=0$`, r`$6x-8y+5=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Intersection de deux droites sécantes`, prompt: r`Les droites $d\colon 2x+y-5=0$ et $d'\colon x-3y+1=0$ se coupent en un point $M(x_M\,;\,y_M)$. Calculer $x_M+y_M$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Reconnaître des droites confondues`, prompt: r`On considère les droites $d\colon 4x-6y+2=0$ et $d'\colon -6x+9y-3=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les droites $d$ et $d'$ sont parallèles.`, r`Les droites $d$ et $d'$ sont confondues.`, r`Les droites $d$ et $d'$ sont strictement parallèles.`, r`Les droites $d$ et $d'$ sont perpendiculaires.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Vecteur normal d'une droite d'équation réduite`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation réduite $y=2x+3$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$\binom{1}{2}$`, r`$\binom{2}{1}$`, r`$\binom{-1}{2}$`, r`$\binom{2}{-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Terme constant pour deux droites confondues`, prompt: r`Pour quelle valeur du réel $c$ les droites $d\colon 3x-y+5=0$ et $d'\colon 6x-2y+c=0$ sont-elles confondues ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Droite parallèle passant par un point`, prompt: r`Soit $d$ la droite d'équation $2x-3y+1=0$ et $A(1\,;\,5)$. La droite $\Delta$ est parallèle à $d$ et passe par $A$. Donner l'expression réduite $y=\ldots$ de la droite $\Delta$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(2*x+13)/3", variable: "x" }, difficulty: 3 },
    { title: r`Droites perpendiculaires à une droite donnée`, prompt: r`On considère la droite $d\colon 3x+4y-7=0$. Parmi les droites suivantes, lesquelles sont perpendiculaires à $d$ ?`, type: "multi", options: [r`$4x-3y+1=0$`, r`$6x+8y-5=0$`, r`$-8x+6y-1=0$`, r`$4x+3y+2=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Coordonnées du point d'intersection`, prompt: r`Dans un repère orthonormé, les droites $d\colon x+2y-3=0$ et $d'\colon 2x-y+4=0$ se coupent en un point $M$. Quelles sont les coordonnées de $M$ ?`, type: "qcm", options: [r`$(2\,;\,1)$`, r`$(-1\,;\,2)$`, r`$(2\,;\,-1)$`, r`$(1\,;\,2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Parallélisme avec un paramètre`, prompt: r`On considère la droite $d_m\colon (m-1)x+(m+2)y+3=0$, où $m$ est un réel, et la droite $d'\colon 2x+3y-5=0$. Pour quelle valeur de $m$ la droite $d_m$ est-elle parallèle à $d'$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Droite perpendiculaire passant par un point`, prompt: r`Soit $d$ la droite d'équation $3x-2y+5=0$ et $A(-1\,;\,4)$. La droite $\Delta$ passe par $A$ et est perpendiculaire à $d$. Donner l'expression réduite $y=\ldots$ de la droite $\Delta$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(-2*x+10)/3", variable: "x" }, difficulty: 4 },
    { title: r`Analyser les affirmations sur une droite`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 2x-3y+4=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le vecteur $\vec{u}\binom{3}{2}$ est un vecteur directeur de $d$.`, r`La droite $4x-6y+1=0$ est strictement parallèle à $d$.`, r`La droite $3x+2y-1=0$ est perpendiculaire à $d$.`, r`Le point $A(1\,;\,1)$ appartient à $d$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Aire d'un triangle dans un repère orthonormé`, prompt: r`Dans un repère orthonormé, on donne $A(-2\,;\,1)$, $B(1\,;\,3)$ et $C(3\,;\,0)$. Montrer que le triangle $ABC$ est rectangle en $B$, puis calculer son aire en unité d'aire.`, type: "numeric", answer: { type: "numeric", value: 6.5 }, difficulty: 4 },
    { title: r`Paramètre pour des droites perpendiculaires`, prompt: r`Pour quelle valeur du réel $m$ les droites $d_m\colon (m-1)x-2y+1=0$ et $d'_m\colon 3x+(m+1)y-4=0$ sont-elles perpendiculaires ?`, type: "qcm", options: [r`$m=5$`, r`$m=\dfrac{1}{5}$`, r`$m=-5$`, r`$m=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Paramètre rendant deux droites confondues`, prompt: r`Pour tout réel $m$, on considère la droite $d_m\colon (m-1)x+(2m+1)y-3=0$ et la droite $\Delta\colon 2x-y+5=0$. Il existe une unique valeur de $m$ pour laquelle $d_m$ et $\Delta$ sont parallèles. Déterminer cette valeur de $m$ et la position relative des deux droites dans ce cas.`, type: "qcm", options: [r`$m=\dfrac{1}{5}$ et les droites sont confondues`, r`$m=-\dfrac{1}{5}$ et les droites sont confondues`, r`$m=-\dfrac{1}{5}$ et les droites sont strictement parallèles`, r`$m=5$ et les droites sont strictement parallèles`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Projeté orthogonal d'un point sur une droite`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 2x-3y+1=0$ et le point $A(5\,;\,-5)$. Soit $H$ le projeté orthogonal de $A$ sur $d$ : c'est le point d'intersection de $d$ avec la droite $\Delta$ passant par $A$ et perpendiculaire à $d$. Calculer $x_H+y_H$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Orthocentre d'un triangle`, prompt: r`Dans un repère orthonormé, on considère le triangle $ABC$ avec $A(2\,;\,6)$, $B(-3\,;\,1)$ et $C(5\,;\,1)$.
1. Justifier que la hauteur issue de $A$ est la droite d'équation $x=2$.
2. Déterminer une équation cartésienne de la hauteur issue de $B$.
3. En déduire les coordonnées de l'orthocentre $H$, point de concours des hauteurs, puis répondre par l'ordonnée de $H$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Famille de droites, point fixe et orthogonalité`, prompt: r`Dans un repère orthonormé, on considère les droites $d_1\colon 2x-y=0$, $d_2\colon x+2y-5=0$ et, pour tout réel $m$, la droite $\Delta_m\colon (m+1)x+(m-1)y-2m=0$.
1. Justifier que $d_1$ et $d_2$ sont perpendiculaires.
2. Calculer les coordonnées de leur point d'intersection $I$.
3. Montrer que toutes les droites $\Delta_m$ passent par un point fixe $F$.
4. Pour quelle valeur de $m$ la droite $\Delta_m$ est-elle perpendiculaire à $d_1$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p2-s0": [
    { title: r`Caractériser le projeté orthogonal`, prompt: r`Soit $d$ une droite du plan, $\vec{u}$ un vecteur directeur de $d$ et $M$ un point quelconque. Le projeté orthogonal $H$ de $M$ sur $d$ est l'unique point vérifiant :`, type: "qcm", options: [r`$H \in d$ et $\overrightarrow{MH} \cdot \vec{u} = 0$`, r`$H \in d$ et $\overrightarrow{MH} = \vec{u}$`, r`$H \in d$ et $\overrightarrow{MH} \cdot \vec{u} = 1$`, r`$\overrightarrow{MH} \cdot \vec{u} = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Un point situé sur la droite`, prompt: r`Soit $d$ la droite d'équation $2x - y - 1 = 0$ et $M$ le point de coordonnées $(2\,;\,3)$. On note $H$ le projeté orthogonal de $M$ sur $d$. Quelle est l'ordonnée de $H$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Projeté de l'origine sur une droite affine`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $y = x + 2$. Quelle est l'abscisse du projeté orthogonal de l'origine $O(0\,;\,0)$ sur $d$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Mot manquant de la définition`, prompt: r`Compléter la définition par un seul mot : le projeté orthogonal $H$ de $M$ sur une droite $d$ est l'unique point de $d$ tel que la droite $(MH)$ soit ... à $d$.`, type: "short", answer: { type: "short", accepted: ["perpendiculaire"] }, difficulty: 1 },
    { title: r`Projection sur une droite donnée par une équation cartésienne`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x + 4y - 12 = 0$ et le point $M(7\,;\,4)$. Le point $H$ est le projeté orthogonal de $M$ sur $d$. Quelle est l'abscisse de $H$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Projeté orthogonal sur la droite x + y = 1`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $x + y - 1 = 0$ et le point $M(3\,;\,0)$. Le projeté orthogonal $H$ de $M$ sur $d$ a pour coordonnées :`, type: "qcm", options: [r`$(1\,;\,0)$`, r`$(4\,;\,1)$`, r`$(2\,;\,-1)$`, r`$(2\,;\,1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Reconnaître le projeté orthogonal d'un point`, prompt: r`Dans un repère orthonormé, on donne la droite $d$ d'équation $2x - y + 3 = 0$, le point $M(0\,;\,-2)$ et le point $H(-2\,;\,-1)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$H$ est le projeté orthogonal de $M$ sur $d$.`, r`$\overrightarrow{MH}$ a pour coordonnées $\binom{-2}{1}$.`, r`La droite $(MH)$ est parallèle à $d$.`, r`$\overrightarrow{MH}\cdot\vec{u}=0$ où $\vec{u}\binom{1}{2}$ dirige $d$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Projeté d'un point d'une demi-droite perpendiculaire`, prompt: r`Soit $d$ une droite, $M$ un point du plan et $H$ son projeté orthogonal sur $d$. Soit $M'$ un point de la demi-droite $[HM)$ distinct de $H$. Vrai ou faux : le projeté orthogonal de $M'$ sur $d$ est encore $H$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Projection sur une droite donnée paramétriquement`, prompt: r`Dans un repère orthonormé, la droite $d$ est définie par la représentation paramétrique $x = t$, $y = 1 + 2t$, où $t \in \mathbb{R}$. Soit $M(-2\,;\,7)$ et $H$ son projeté orthogonal sur $d$. Quelle est l'ordonnée de $H$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Projection sur une droite paramétrée`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour représentation paramétrique $x = 2 + t$, $y = 1 - t$, avec $t \in \mathbb{R}$. Le projeté orthogonal du point $M(5\,;\,2)$ sur $d$ est :`, type: "qcm", options: [r`$(1\,;\,2)$`, r`$(3\,;\,0)$`, r`$(0\,;\,3)$`, r`$(4\,;\,-1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Abscisse du projeté d'un point de l'axe des abscisses`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $y = 2x + 1$. Pour un réel $x$, on note $M$ le point de coordonnées $(x\,;\,0)$ et $H$ le projeté orthogonal de $M$ sur $d$. Exprimer l'abscisse de $H$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(x-2)/5", variable: "x" }, difficulty: 3 },
    { title: r`Longueur de la hauteur issue de M dans un triangle`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$, $B(4\,;\,6)$ et $M(0\,;\,9)$. Le point $H$ est le projeté orthogonal de $M$ sur la droite $(AB)$. Quelle est la longueur $MH$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Retrouver le paramètre connaissant le projeté`, prompt: r`Dans un repère orthonormé, $p$ est un réel et $d$ est la droite d'équation $y = -x + p$. Le projeté orthogonal du point $M(3\,;\,4)$ sur $d$ a pour abscisse $1$. Quelle est la valeur de $p$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Deux points ayant le même projeté orthogonal`, prompt: r`Soit $d$ une droite du plan et $\vec{u}$ un vecteur directeur de $d$. Deux points distincts $M$ et $M'$ ont le même projeté orthogonal $H$ sur $d$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\overrightarrow{MH}\cdot\vec{u}=0$ et $\overrightarrow{M'H}\cdot\vec{u}=0$.`, r`La droite $(MM')$ est perpendiculaire à $d$.`, r`$M$ et $M'$ sont sur la perpendiculaire à $d$ passant par $H$.`, r`$H$ est le milieu du segment $[MM']$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Repérer la vraie projection parmi quatre points`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x - 4y + 5 = 0$ et le point $M(4\,;\,-2)$. Le projeté orthogonal de $M$ sur $d$ est :`, type: "qcm", options: [r`$(7\,;\,-6)$`, r`$(-2\,;\,6)$`, r`$(-3\,;\,-1)$`, r`$(1\,;\,2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Longueur MH arrondie au centième`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $x + 2y - 3 = 0$ et le point $M(4\,;\,1)$. Le point $H$ est le projeté orthogonal de $M$ sur $d$. Calculer la longueur $MH$ et donner sa valeur arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 1.34, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Deux droites possibles pour un projeté donné`, prompt: r`Soit $m$ un réel non nul et $d_m$ la droite d'équation $y = mx$. Le projeté orthogonal du point $M(3\,;\,1)$ sur $d_m$ a pour abscisse $1$. Quelle est la somme des valeurs possibles de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Abscisse du projeté sur une droite passant par l'origine`, prompt: r`Soit $m$ un réel. On considère la droite $d_m$ d'équation $y = mx$ et le point $M(1\,;\,2)$. Le point $H_m$ est le projeté orthogonal de $M$ sur $d_m$. Exprimer l'abscisse de $H_m$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "(2*m+1)/(m^2+1)", variable: "m" }, difficulty: 5 },
    { title: r`Synthèse : projection, longueur et colinéarité`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $y = 2x + 3$ et le point $M(11\,;\,0)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le projeté orthogonal de $M$ sur $d$ est $H(1\,;\,5)$.`, r`La longueur $MH$ vaut $5\sqrt{5}$.`, r`Le point $K(3\,;\,9)$ est le projeté orthogonal de $M$ sur $d$.`, r`$\overrightarrow{MH}$ est colinéaire au vecteur normal $\vec{n}\binom{2}{-1}$ de $d$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Aire d'un triangle par projection orthogonale`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,3)$, $B(5\,;\,-1)$ et $C(2\,;\,1)$. Le point $H$ est le projeté orthogonal de $C$ sur la droite $(AB)$. Calculer l'aire du triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p2-s1": [
    { title: r`Projeté orthogonal par la normale`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 3x-y+2=0$ et le point $M(1\,;\,0)$. Le projeté orthogonal $H$ de $M$ sur $d$ a pour coordonnées :`, type: "qcm", options: [r`$\left(\dfrac{1}{2}\,;\,-\dfrac{1}{2}\right)$`, r`$\left(-\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$`, r`$\left(-\dfrac{1}{2}\,;\,-\dfrac{1}{2}\right)$`, r`$\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Abscisse du projeté sur une droite`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x+3y-5=0$ et le point $M(4\,;\,0)$. Soit $H$ le projeté orthogonal de $M$ sur $d$. En écrivant $H=M+t\vec{n}$ avec $\vec{n}\binom{1}{3}$ un vecteur normal à $d$, calculer l'abscisse de $H$.`, type: "numeric", answer: { type: "numeric", value: 4.1 }, difficulty: 1 },
    { title: r`Valeur du réel t pour l'origine`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 4x-3y+1=0$ et l'origine $O(0\,;\,0)$. Le projeté orthogonal $H$ de $O$ sur $d$ s'écrit $H=O+t\vec{n}$, où $\vec{n}\binom{4}{-3}$ est un vecteur normal à $d$. Donner la valeur exacte de $t$.`, type: "numeric", answer: { type: "numeric", value: -0.04 }, difficulty: 1 },
    { title: r`Reconnaître les éléments du calcul par la normale`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x-2y+4=0$ et le point $M(3\,;\,1)$. Soit $H$ le projeté orthogonal de $M$ sur $d$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le vecteur $\vec{n}\binom{1}{-2}$ est normal à $d$.`, r`Le réel $t$ tel que $H=M+t\vec{n}$ vaut $1$.`, r`Le projeté orthogonal de $M$ sur $d$ est $H(2\,;\,3)$.`, r`Le vecteur $\overrightarrow{MH}$ a pour coordonnées $\binom{-1}{2}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Équation de la perpendiculaire à une droite`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 3x+y-2=0$ et le point $M(1\,;\,4)$. Quelle est l'équation cartésienne de la droite $\Delta$ perpendiculaire à $d$ passant par $M$ ?`, type: "qcm", options: [r`$3x+y-7=0$`, r`$x-3y+5=0$`, r`$x+3y-13=0$`, r`$x-3y+11=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Ordonnée du projeté orthogonal`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x+2y-5=0$ et le point $M(6\,;\,1)$. Soit $H$ le projeté orthogonal de $M$ sur $d$. Calculer l'ordonnée de $H$.`, type: "numeric", answer: { type: "numeric", value: -0.2 }, difficulty: 2 },
    { title: r`Abscisse du projeté d'un point variable`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 2x+y-4=0$. Pour un réel $x$, on note $M(x\,;\,0)$ le point de l'axe des abscisses d'abscisse $x$, et $H$ le projeté orthogonal de $M$ sur $d$. Donner l'expression de l'abscisse de $H$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(x+8)/5", variable: "x" }, difficulty: 2 },
    { title: r`Dénominateur de la formule de t`, prompt: r`Soit $d\colon ax+by+c=0$ une droite du plan, avec $(a\,;\,b)\neq(0\,;\,0)$, et $M(x_0\,;\,y_0)$ un point. Le réel $t$ tel que le projeté orthogonal $H$ de $M$ sur $d$ s'écrive $H=M+t\vec{n}$ vaut $t=-\dfrac{ax_0+by_0+c}{a^2+b^2}$. Vrai ou faux : pour toute droite $d$ et tout point $M$, le dénominateur $a^2+b^2$ de cette formule est strictement positif. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Projeté sur une droite donnée en forme réduite`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation réduite $y=2x+1$ et le point $M(5\,;\,0)$. Soit $H$ le projeté orthogonal de $M$ sur $d$. En écrivant $H=M+t\binom{-2}{1}$, calculer l'ordonnée de $H$.`, type: "numeric", answer: { type: "numeric", value: 2.2 }, difficulty: 3 },
    { title: r`Coordonnées du projeté orthogonal`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x+y-1=0$ et le point $M(4\,;\,2)$. Le projeté orthogonal $H$ de $M$ sur $d$ a pour coordonnées :`, type: "qcm", options: [r`$\left(\dfrac{13}{2}\,;\,\dfrac{9}{2}\right)$`, r`$\left(\dfrac{3}{2}\,;\,\dfrac{1}{2}\right)$`, r`$\left(\dfrac{3}{2}\,;\,-\dfrac{1}{2}\right)$`, r`$(1\,;\,-1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés de la droite et de son projeté`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 2x-3y+6=0$ et l'origine $O(0\,;\,0)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\vec{n}\binom{2}{-3}$ est un vecteur normal à $d$.`, r`Le point $A(0\,;\,2)$ appartient à $d$.`, r`Le projeté orthogonal de $O$ sur $d$ est $H\left(\dfrac{12}{13}\,;\,\dfrac{18}{13}\right)$.`, r`La droite perpendiculaire à $d$ passant par $O$ a pour équation $3x+2y=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Longueur du segment joignant un point à son projeté`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 3x-4y+10=0$ et le point $M(2\,;\,3)$. Soit $H$ le projeté orthogonal de $M$ sur $d$. Déterminer $H$ à l'aide de la normale, puis calculer la longueur $MH$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 3 },
    { title: r`Carré de la distance au projeté`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x+2y-3=0$ et le point $M(5\,;\,1)$. Soit $H$ le projeté orthogonal de $M$ sur $d$. Quelle est la valeur de $MH^2$ ?`, type: "qcm", options: [r`$\dfrac{4}{5}$`, r`$\dfrac{16}{25}$`, r`$\dfrac{16}{5}$`, r`$\dfrac{8}{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Ordonnée du projeté d'un point de l'axe des abscisses`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x-2y+3=0$. Pour un réel $x$, on note $M(x\,;\,0)$ et $H$ le projeté orthogonal de $M$ sur $d$. Donner l'expression de l'ordonnée de $H$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*(x+3)/5", variable: "x" }, difficulty: 4 },
    { title: r`Lecture des résultats avec une équation réduite`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation réduite $y=-2x+3$ et le point $M(1\,;\,5)$. Soit $H$ le projeté orthogonal de $M$ sur $d$ et $\Delta$ la droite perpendiculaire à $d$ passant par $M$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un vecteur normal à $d$ est $\vec{n}\binom{2}{1}$.`, r`$H$ a pour coordonnées $\left(-\dfrac{3}{5}\,;\,\dfrac{21}{5}\right)$.`, r`La droite $\Delta$ a pour équation $x-2y+9=0$.`, r`Le réel $t$ tel que $H=M+t\vec{n}$ vaut $\dfrac{4}{5}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Existence d'un projeté imposé`, prompt: r`Pour tout réel $m$, on considère la droite $d_m\colon (m-1)x+2y-3=0$ et le point $H(1\,;\,1)$. Existe-t-il un réel $m$ tel que $H$ soit le projeté orthogonal de l'origine $O(0\,;\,0)$ sur $d_m$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Projeté d'un point de la droite y = x`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x+y-4=0$. Pour tout réel $x$, on pose $M(x\,;\,x)$ et on note $H$ le projeté orthogonal de $M$ sur $d$. Donner l'expression de l'ordonnée de $H$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2", variable: "x" }, difficulty: 5 },
    { title: r`Distance à la médiatrice d'un segment`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,0)$ et $B(5\,;\,2)$, et $d$ la médiatrice du segment $[AB]$. Soit $H$ le projeté orthogonal de l'origine $O(0\,;\,0)$ sur $d$. Quelle est la valeur de $OH^2$ ?`, type: "qcm", options: [r`$\dfrac{49}{5}$`, r`$\dfrac{49}{25}$`, r`$\dfrac{7}{5}$`, r`$\dfrac{21}{5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Un point mobile et un projeté fixe`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 2x+y-6=0$ et le point $H(2\,;\,2)$. Pour tout réel $m$, on pose $M_m(m\,;\,2m)$. Existe-t-il un réel $m$ tel que $H$ soit le projeté orthogonal de $M_m$ sur $d$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Symétrique d'un point par rapport à une droite`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x-y+2=0$ et le point $A(3\,;\,1)$. On note $H$ le projeté orthogonal de $A$ sur $d$, puis $A'$ le symétrique de $A$ par rapport à la droite $d$, c'est-à-dire que $H$ est le milieu de $[AA']$. Calculer l'ordonnée de $A'$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p2-s2": [
    { title: r`Distance d'un point à sa droite`, prompt: r`Dans un repère orthonormé, le point $H(1\,;\,2)$ est le projeté orthogonal du point $M(4\,;\,6)$ sur une droite $d$. Quelle est la distance du point $M$ à la droite $d$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Nature du triangle formé avec un point de la droite`, prompt: r`Soit $H$ le projeté orthogonal d'un point $M$ sur une droite $d$, et $K$ un point de $d$ distinct de $H$. Le triangle $MHK$ est :`, type: "qcm", options: [r`rectangle en $M$`, r`rectangle en $H$`, r`rectangle en $K$`, r`isocèle en $H$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Projeté orthogonal d'un point de la droite`, prompt: r`Soit $d$ la droite d'équation $2x-3y+6=0$ et $M$ le point de coordonnées $(-3\,;\,0)$. Quel est le projeté orthogonal de $M$ sur la droite $d$ ?`, type: "short", answer: { type: "short", accepted: ["M", "le point M", "M lui-même"] }, difficulty: 1 },
    { title: r`Longueur MK par le théorème de Pythagore`, prompt: r`Soit $H$ le projeté orthogonal d'un point $M$ sur une droite $d$, et $K$ un point de $d$ distinct de $H$. On donne $MH=6$ et $HK=8$. Quelle est la longueur $MK$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Calcul du projeté puis de la distance au carré`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x+y-1=0$ et le point $M(3\,;\,2)$. Déterminer la valeur exacte de $MH^2$, où $H$ est le projeté orthogonal de $M$ sur $d$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Coordonnées du projeté orthogonal d'un point`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 2x-y+3=0$ et le point $M(4\,;\,1)$. Le projeté orthogonal $H$ de $M$ sur $d$ a pour coordonnées :`, type: "qcm", options: [r`$(0\,;\,3)$`, r`$(2\,;\,7)$`, r`$(4\,;\,1)$`, r`$(8\,;\,-1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés du projeté et du triangle rectangle`, prompt: r`Soit $H$ le projeté orthogonal d'un point $M$ sur une droite $d$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout point $K$ de $d$, $MK^2=MH^2+HK^2$.`, r`Pour tout point $K$ de $d$, $MK\geq MH$, avec égalité seulement si $K=H$.`, r`Il existe un point $K\neq H$ de $d$ tel que $MK=MH$.`, r`Le vecteur $\overrightarrow{MH}$ est le projeté orthogonal de $M$ sur $d$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Distance d'un point à une droite donnée par son équation`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 3x+4y-10=0$ et le point $M(1\,;\,2)$. Quelle est la distance du point $M$ à la droite $d$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Projeté sur une droite définie par deux points`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,0)$, $B(3\,;\,2)$ et $M(4\,;\,1)$. Soit $H$ le projeté orthogonal de $M$ sur la droite $(AB)$. Quelle est la valeur exacte de $MH^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Distance minimale à une droite et valeur exacte`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 2x-3y+6=0$ et le point $M(2\,;\,-1)$. La distance du point $M$ à la droite $d$ est égale à :`, type: "qcm", options: [r`$13$`, r`$2\sqrt{13}$`, r`$\sqrt{13}$`, r`$\sqrt{26}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Analyser une configuration avec un projeté orthogonal`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x+y-4=0$ et le point $M(5\,;\,1)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout point $K$ de $d$, $MK\geq\sqrt{2}$.`, r`Le point $H(4\,;\,0)$ est l'unique point $K$ de $d$ tel que $MK=\sqrt{2}$.`, r`Le point $K(3\,;\,1)$ appartient à $d$ et vérifie $MK=\sqrt{2}$.`, r`La distance de $M$ à $d$ est égale à $2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Distance au carré exprimée en fonction de l'abscisse`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $y=x$ et le point $M(2\,;\,0)$. Un point $K$ de $d$ a pour coordonnées $(x\,;\,x)$ avec $x\in\mathbb{R}$. Exprimer $MK^2$ en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "2*x^2-4*x+4", variable: "x" }, difficulty: 3 },
    { title: r`Distance maximale à une famille de droites`, prompt: r`Pour tout réel $m$, on considère la droite $d_m$ d'équation $x+my+3=0$ et le point $A(1\,;\,0)$. La distance du point $A$ à la droite $d_m$ est maximale lorsque $m$ est égal à :`, type: "qcm", options: [r`$-1$`, r`$0$`, r`$1$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Distance maximale parmi les droites passant par un point`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$ et $M(6\,;\,14)$. Parmi toutes les droites passant par $A$, quelle est la plus grande valeur possible de la distance du point $M$ à cette droite ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 4 },
    { title: r`Formule de la distance d'un point à une droite`, prompt: r`Dans un repère orthonormé, soit $d$ la droite d'équation $ax+by+c=0$ avec $(a\,;\,b)\neq(0\,;\,0)$, et $M(x_0\,;\,y_0)$ un point du plan. On note $H$ le projeté orthogonal de $M$ sur $d$. Quelle expression donne la distance $MH$ ?`, type: "qcm", options: [r`$\dfrac{\lvert ax_0+by_0+c\rvert}{a+b}$`, r`$\dfrac{\lvert ax_0+by_0\rvert}{\sqrt{a^2+b^2}}$`, r`$\dfrac{ax_0+by_0+c}{\sqrt{a^2+b^2}}$`, r`$\dfrac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Distance de l'origine à la droite (AB)`, prompt: r`Dans un repère orthonormé, on considère les points $A(0\,;\,8)$ et $B(6\,;\,0)$. Quelle est la distance du point $O(0\,;\,0)$ à la droite $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: 4.8 }, difficulty: 4 },
    { title: r`Distance maximale à une famille de droites concourantes`, prompt: r`Pour tout réel $m$, on considère la droite $d_m$ d'équation $(m+1)x-my+m=0$ et le point $M(6\,;\,9)$. Quelle est la valeur maximale de la distance du point $M$ à la droite $d_m$ lorsque $m$ décrit $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Points de l'axe des abscisses à distance donnée`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x+y-3=0$. Le point $P$ appartient à l'axe des abscisses et sa distance à la droite $d$ est égale à $3\sqrt{2}$. Quelle est la plus grande abscisse possible pour le point $P$ ?`, type: "qcm", options: [r`$-3$`, r`$3$`, r`$9$`, r`$15$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Triangle rectangle, hauteur et distance minimale`, prompt: r`Soit $ABC$ un triangle rectangle en $A$ tel que $AB=3$ et $AC=4$. Soit $H$ le projeté orthogonal de $A$ sur la droite $(BC)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$BC=5$`, r`$AH=2.4$`, r`$BH=3.2$`, r`Pour tout point $K$ de $(BC)$, $AK\geq 2.4$, avec égalité si et seulement si $K=H$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Étude complète d'une distance minimale et d'un cercle`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon x+2y-5=0$ et le point $A(2\,;\,4)$. 1. Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $d$, puis la distance de $A$ à $d$. 2. Soit $M$ un point de $d$. Justifier que $AM^2=AH^2+HM^2$. 3. Déterminer les coordonnées des deux points $M_1$ et $M_2$ de $d$ tels que $AM_1=AM_2=5$. En déduire la valeur exacte de $M_1M_2^2$.`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p3-s0": [
    { title: r`Distance de $A(2\,;\,5)$ à la droite $3x+4y-1=0$`, prompt: r`Dans un repère orthonormé, on considère le point $A(2\,;\,5)$ et la droite $d\colon 3x+4y-1=0$. Quelle est la distance de $A$ à $d$ ?`, type: "qcm", options: [r`$1$`, r`$25$`, r`$5$`, r`$\dfrac{25}{\sqrt{7}}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Distance de $C(4\,;\,-1)$ à la droite $4x+3y-5=0$`, prompt: r`Calculer la distance du point $C(4\,;\,-1)$ à la droite $d\colon 4x+3y-5=0$.`, type: "numeric", answer: { type: "numeric", value: 1.6 }, difficulty: 1 },
    { title: r`Reconnaître un point de la droite`, prompt: r`Le point $M(-4\,;\,-1)$ appartient-il à la droite $d\colon 2x-5y+3=0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Distance avec une équation réduite`, prompt: r`Calculer la distance du point $M(2\,;\,-3)$ à la droite $d\colon y=\dfrac{3}{4}x+1$.`, type: "numeric", answer: { type: "numeric", value: 4.4 }, difficulty: 1 },
    { title: r`Distance à une droite définie par un point et un vecteur directeur`, prompt: r`Soit $d$ la droite passant par $B(1\,;\,0)$ et de vecteur directeur $\vec{u}(4\,;\,3)$. Calculer la distance du point $A(2\,;\,3)$ à la droite $d$.`, type: "numeric", answer: { type: "numeric", value: 1.8 }, difficulty: 2 },
    { title: r`Distance de $M(-1\,;\,4)$ à la droite $3x-4y+7=0$`, prompt: r`Dans un repère orthonormé, on considère le point $M(-1\,;\,4)$ et la droite $d\colon 3x-4y+7=0$. Quelle est la distance de $M$ à $d$ ?`, type: "qcm", options: [r`$-\dfrac{12}{5}$`, r`$\dfrac{12}{5}$`, r`$\dfrac{12}{25}$`, r`$\dfrac{19}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Distance d'un point à la droite passant par deux points`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,1)$, $B(3\,;\,5)$ et $C(2\,;\,-1)$. Calculer la distance du point $C$ à la droite $(AB)$.`, type: "numeric", answer: { type: "numeric", value: 2.8 }, difficulty: 2 },
    { title: r`Formule, signe et vecteur normal`, prompt: r`Soit $d\colon ax+by+c=0$ une droite et $M(x_0\,;\,y_0)$ un point. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d(M,d)=\dfrac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}$`, r`Multiplier $a$, $b$ et $c$ par $-1$ change la distance $d(M,d)$.`, r`Le dénominateur $\sqrt{a^2+b^2}$ est la norme du vecteur normal $\vec{n}(a\,;\,b)$.`, r`Si $M$ appartient à $d$, alors $d(M,d)=0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Aire d'un triangle par la distance à une base`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$, $B(5\,;\,-1)$ et $C(-2\,;\,3)$. Calculer l'aire du triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 3 },
    { title: r`Distance entre deux droites parallèles`, prompt: r`Les droites $d_1\colon 3x-4y+2=0$ et $d_2\colon 3x-4y-8=0$ sont parallèles. Quelle est la distance entre $d_1$ et $d_2$ ?`, type: "qcm", options: [r`$\dfrac{2}{5}$`, r`$\dfrac{8}{5}$`, r`$10$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Points de l'axe des abscisses à distance $2$ d'une droite`, prompt: r`Soit $d\colon 4x+3y-6=0$. L'ensemble des réels $a$ tels que la distance du point $M(a\,;\,0)$ à la droite $d$ soit égale à $2$ est :`, type: "qcm", options: [r`$\{-1\,;\,4\}$`, r`$\{4\}$`, r`$\{-4\,;\,1\}$`, r`$\left\{-\dfrac{1}{4}\,;\,4\right\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Projeté orthogonal et paramètre $t$`, prompt: r`Soit $M(4\,;\,1)$ et $d\colon 2x-y+3=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le projeté orthogonal de $M$ sur $d$ est le point $H(0\,;\,3)$.`, r`En écrivant $H=M+t\vec{n}$ avec $\vec{n}(2\,;\,-1)$, on obtient $t=-2$.`, r`$d(M,d)=10$.`, r`$d(M,d)=2\sqrt{5}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Carré de la distance à une droite passant par un point fixe`, prompt: r`Soit $m$ un réel et $d_m$ la droite d'équation $mx+y-m=0$. Exprimer le carré de la distance du point $A(1\,;\,3)$ à la droite $d_m$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "9/(m^2+1)", variable: "m" }, difficulty: 4 },
    { title: r`Paramètre rendant la distance maximale`, prompt: r`Soit $a$ un réel et $d_a$ la droite d'équation $ax+3y-5=0$. Pour quelle valeur de $a$ la distance du point $A(1\,;\,2)$ à la droite $d_a$ est-elle maximale ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Signe du numérateur et position du point`, prompt: r`Soit $d\colon 3x-4y+7=0$. Le point $A$ a pour distance $2$ à la droite $d$. Que peut-on dire du réel $3x_A-4y_A+7$ ?`, type: "qcm", options: [r`$10$ ou $-10$`, r`$10$ uniquement`, r`$2$ ou $-2$`, r`$-10$ uniquement`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Point d'abscisse $2$ équidistant de deux droites`, prompt: r`On considère $d_1\colon 3x+4y-8=0$ et $d_2\colon 4x-3y-3=0$. Déterminer la plus grande ordonnée $y$ telle que le point $M(2\,;\,y)$ vérifie $d(M,d_1)=d(M,d_2)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Distance maximale de l'origine à une famille de droites`, prompt: r`Pour tout réel $m$, on considère la droite $d_m\colon mx+y-2m-1=0$. Pour quelle valeur de $m$ la distance du point $O(0\,;\,0)$ à la droite $d_m$ est-elle maximale ? Donner ce nombre.`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 5 },
    { title: r`Orthocentre d'un triangle et distance à un côté`, prompt: r`Dans un repère orthonormé, on considère les points $A(0\,;\,4)$, $B(-3\,;\,0)$ et $C(3\,;\,0)$. Déterminer les coordonnées de l'orthocentre $H$ du triangle $ABC$, puis calculer la distance du point $H$ à la droite $(AB)$.`, type: "numeric", answer: { type: "numeric", value: 1.05 }, difficulty: 5 },
    { title: r`Points de l'axe des abscisses proches d'une droite`, prompt: r`Soit $d\colon 3x-4y+10=0$ et $A(2\,;\,1)$. 1. Calculer la distance de $A$ à $d$. 2. Pour $M(x\,;\,0)$, exprimer $d(M,d)$ en fonction de $x$. 3. Résoudre l'inéquation $d(M,d)\le 2$. 4. En déduire le nombre de points de l'axe des abscisses à coordonnées entières dont la distance à $d$ est inférieure ou égale à $2$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
    { title: r`Tangentes à un cercle parmi une famille de droites`, prompt: r`Soit $m$ un réel, $d_m$ la droite d'équation $4x+3y+m=0$ et $\mathcal{C}$ le cercle de centre $\Omega(1\,;\,-2)$ et de rayon $2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La distance de $\Omega$ à $d_m$ vaut $\dfrac{\lvert m-2\rvert}{5}$.`, r`La droite $d_0$ est tangente au cercle $\mathcal{C}$.`, r`La droite $d_m$ est tangente à $\mathcal{C}$ si et seulement si $m=12$ ou $m=-8$.`, r`Pour $m=-8$, la droite $d_m$ est extérieure au cercle $\mathcal{C}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p3-s1": [
    { title: r`Distance entre deux droites parallèles alignées`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon 3x+4y+2=0$ et $d'\colon 3x+4y-8=0$. Quelle est la distance entre $d$ et $d'$ ?`, type: "qcm", options: [r`$2$`, r`$\dfrac{6}{5}$`, r`$\dfrac{2}{5}$`, r`$10$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Ramener les équations au même couple de coefficients`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon 4x+3y+1=0$ et $d'\colon 8x+6y-9=0$. Quelle est la distance entre $d$ et $d'$ ?`, type: "numeric", answer: { type: "numeric", value: 1.1 }, difficulty: 1 },
    { title: r`Vrai ou faux sur une distance entre parallèles`, prompt: r`Vrai ou faux : la distance entre les droites $d\colon x+y-1=0$ et $d'\colon x+y+3=0$ vaut $2\sqrt{2}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Aire d'un triangle par la hauteur issue de C`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,1)$, $B(4\,;\,4)$ et $C(2\,;\,0)$. Quelle est l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Distance avec des coefficients opposés`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon 4x-3y+5=0$ et $d'\colon -8x+6y-7=0$. Quelle est la distance entre $d$ et $d'$ ?`, type: "qcm", options: [r`$\dfrac{3}{100}$`, r`$\dfrac{17}{10}$`, r`$\dfrac{3}{10}$`, r`$\dfrac{1}{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Distance à une parallèle passant par un point`, prompt: r`Dans un repère orthonormé, $d$ est la droite d'équation $3x-4y+1=0$ et $d'$ est la droite parallèle à $d$ passant par $A(2\,;\,3)$. Quelle est la distance entre $d$ et $d'$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Propriétés de deux droites parallèles`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon 2x-y+3=0$ et $d'\colon 4x-2y-4=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les droites $d$ et $d'$ sont parallèles.`, r`En divisant par $2$, $d'$ a pour équation $2x-y-2=0$.`, r`La distance entre $d$ et $d'$ est égale à $\sqrt{5}$.`, r`La distance entre $d$ et $d'$ est égale à $5$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Aire d'un triangle avec un sommet mobile sur l'axe`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,0)$, $B(3\,;\,4)$ et $M(t\,;\,0)$ où $t$ est un réel positif ou nul. Exprimer l'aire du triangle $ABM$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "2*t", variable: "t" }, difficulty: 2 },
    { title: r`Aire d'un triangle dans le repère`, prompt: r`Dans un repère orthonormé, on donne $A(-1\,;\,2)$, $B(2\,;\,6)$ et $C(4\,;\,1)$. Quelle est l'aire du triangle $ABC$ ?`, type: "qcm", options: [r`$23$`, r`$\dfrac{23}{2}$`, r`$\dfrac{23}{5}$`, r`$\dfrac{21}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Déterminer la constante c pour une distance donnée`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon 3x+4y-2=0$ et $d'\colon 3x+4y+c=0$, où $c$ est un réel strictement positif. La distance entre $d$ et $d'$ vaut $2$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Vrai ou faux avec mise au même coefficient`, prompt: r`Vrai ou faux : les droites $d\colon 2x+3y-1=0$ et $d'\colon 4x+6y-5=0$ sont parallèles et la distance entre elles vaut $\dfrac{3}{2\sqrt{13}}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Aire d'un triangle avec une racine qui se simplifie`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,1)$, $B(5\,;\,3)$ et $C(0\,;\,6)$. Quelle est l'aire du triangle $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Aire du triangle formé par une droite et les axes`, prompt: r`Dans un repère orthonormé, la droite $d\colon 3x+4y-12=0$ coupe l'axe des abscisses en $A$ et l'axe des ordonnées en $B$. Quelle est l'aire du triangle $OAB$, où $O$ est l'origine du repère ?`, type: "qcm", options: [r`$\dfrac{12}{5}$`, r`$12$`, r`$\dfrac{15}{2}$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Distance entre deux parallèles avec des signes opposés`, prompt: r`Dans un repère orthonormé, on considère les droites $d_1\colon -2x+3y-1=0$ et $d_2\colon 4x-6y+7=0$. Calculer la distance entre $d_1$ et $d_2$, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 0.69, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Droite parallèle située entre deux autres`, prompt: r`Dans un repère orthonormé, on considère les droites $d_1\colon 2x-y+1=0$, $d_2\colon 2x-y-5=0$ et $d_3\colon 2x-y+c=0$ où $c$ est un réel. La droite $d_3$ est située entre $d_1$ et $d_2$, et la distance de $d_3$ à $d_1$ est égale à deux fois la distance de $d_3$ à $d_2$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Propriétés de la distance entre deux parallèles`, prompt: r`Soit $d$ et $d'$ deux droites strictement parallèles du plan. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout point $M$ de $d$, la distance de $M$ à $d'$ est égale à la distance entre $d$ et $d'$.`, r`Il existe un point de $d$ plus éloigné de $d'$ que la distance entre $d$ et $d'$.`, r`La distance entre $d$ et $d'$ se calcule avec n'importe quel point de $d'$ et sa distance à $d$.`, r`Si $d$ et $d'$ sont parallèles, alors leur distance vaut $\dfrac{\lvert c-c'\rvert}{\sqrt{a^2+b^2}}$ sans condition sur les coefficients.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Aire d'un carré dont les sommets reposent sur deux parallèles`, prompt: r`Dans un repère orthonormé, on considère les droites $d_1\colon 3x+4y-5=0$ et $d_2\colon 3x+4y+15=0$. Un carré possède deux sommets sur $d_1$ et deux sommets sur $d_2$. Quelle est l'aire de ce carré ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 5 },
    { title: r`Aire d'un triangle avec un sommet sur l'axe des abscisses`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,1)$, $B(4\,;\,4)$ et $C(t\,;\,0)$ où $t$ est un réel tel que $t\ge -1$. Exprimer l'aire du triangle $ABC$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "(3*t+4)/2", variable: "t" }, difficulty: 5 },
    { title: r`Distance d'un point d'intersection à une autre droite`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon 3x+4y-7=0$ et $d'\colon 6x+8y+9=0$. Le point $A$ est l'intersection de $d$ avec l'axe des ordonnées. Calculer la distance du point $A$ à la droite $d'$.`, type: "numeric", answer: { type: "numeric", value: 2.3 }, difficulty: 6 },
    { title: r`Synthèse sur un triangle de sommet mobile`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$, $B(5\,;\,5)$ et la droite $d\colon 3x-4y-10=0$. Pour tout point $C$ de $d$, on considère le triangle $ABC$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les droites $(AB)$ et $d$ sont parallèles.`, r`La distance entre $(AB)$ et $d$ vaut $3$.`, r`Pour tout point $C$ de $d$, l'aire du triangle $ABC$ vaut $15$.`, r`L'aire du triangle $ABC$ est la même pour tout point $C$ de $d$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p3-s2": [
    { title: r`Distance d'un point à une droite`, prompt: r`Dans un repère orthonormé, on considère le point $A(4\,;\,1)$ et la droite $d$ d'équation $3x+4y-2=0$. Calculer la distance du point $A$ à la droite $d$.`, type: "numeric", answer: { type: "numeric", value: 2.8 }, difficulty: 1 },
    { title: r`Distance entre deux droites parallèles`, prompt: r`Dans un repère orthonormé, on considère les droites $d$ d'équation $3x+4y-7=0$ et $d'$ d'équation $6x+8y+1=0$. Quelle est la distance entre les droites $d$ et $d'$ ?`, type: "qcm", options: [r`$0{,}75$`, r`$1{,}6$`, r`$3$`, r`$1{,}5$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Largeur d'une bande`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $x=2$. L'ensemble des points $M$ tels que $d(M,d)\le 5$ est une bande fermée délimitée par deux droites parallèles. Quelle est la largeur de cette bande ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Point d'un demi-plan ouvert`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $2x-3y+1=0$. Parmi les points suivants, lequel appartient au demi-plan ouvert défini par l'inégalité $2x-3y+1>0$ ?`, type: "qcm", options: [r`$A(0\,;\,0)$`, r`$B(1\,;\,1)$`, r`$C(0\,;\,1)$`, r`$D(-1\,;\,0)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Distance à une droite donnée sous forme réduite`, prompt: r`Dans un repère orthonormé, on considère le point $A(1\,;\,2)$ et la droite $d$ d'équation $y=\dfrac{3}{4}x-1$. Calculer la distance du point $A$ à la droite $d$.`, type: "numeric", answer: { type: "numeric", value: 1.8 }, difficulty: 2 },
    { title: r`Majorer une distance avec l'inégalité`, prompt: r`Soit $d$ une droite du plan. Deux points $M$ et $N$ vérifient $MN=4$ et $d(M,d)=1$. On sait que $\lvert d(N,d)-d(M,d)\rvert\le MN$. Quelle est la plus grande valeur possible de $d(N,d)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Appartenance à une bande fermée`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $5x-12y+2=0$. Le point $A(1\,;\,3)$ appartient-il à la bande fermée formée des points $M$ tels que $d(M,d)\le 1$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Largeur d'une bande fermée`, prompt: r`Vrai ou faux : dans un repère orthonormé, pour une droite $d$ et $r=4$, l'ensemble des points $M$ tels que $d(M,d)\le 4$ est une bande fermée de largeur $4$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Frontière d'une bande`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x+4y-5=0$ et la bande fermée $B$ formée des points $M$ tels que $d(M,d)\le 2$. Parmi les droites suivantes, laquelle est la frontière de $B$ située du côté des points où $3x+4y-5>0$ ?`, type: "qcm", options: [r`$3x+4y+5=0$`, r`$3x+4y-7=0$`, r`$3x+4y-15=0$`, r`$3x+4y+15=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Famille de droites passant par un point fixe`, prompt: r`Pour tout réel $m$, on considère la droite $d_m$ d'équation $x+my-3=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Toutes les droites $d_m$ passent par $A(3\,;\,0)$.`, r`$d(O,d_m)=\dfrac{3}{\sqrt{1+m^2}}$`, r`La distance de $O$ à $d_m$ peut être égale à $4$.`, r`La distance de $O$ à $d_m$ est minimale pour $m=0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Droite équidistante de deux parallèles`, prompt: r`Dans un repère orthonormé, on considère les droites parallèles $d_1$ d'équation $x+y-1=0$ et $d_2$ d'équation $x+y-5=0$. L'ensemble des points $M$ tels que $d(M,d_1)=d(M,d_2)$ est une droite. Laquelle des équations suivantes est la sienne ?`, type: "qcm", options: [r`$x+y-3=0$`, r`$x+y+3=0$`, r`$x+y-6=0$`, r`$x+y-2=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Aire d'un triangle par la distance à une droite`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,1)$, $B(5\,;\,4)$ et $C(2\,;\,5)$. Calculer l'aire du triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 6.5 }, difficulty: 3 },
    { title: r`Distance de l'origine à une famille de droites`, prompt: r`Pour tout réel $m$, on considère la droite $d_m$ d'équation $(m+1)x-y+3=0$. 1) Justifier que toutes les droites $d_m$ passent par le point $A(0\,;\,3)$. 2) Exprimer la distance de l'origine $O$ à la droite $d_m$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "3/sqrt((m+1)^2+1)", variable: "m" }, difficulty: 4 },
    { title: r`Points d'abscisse entière dans une bande`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x+4y-5=0$. Pour tout réel $m$, on note $A_m$ le point de coordonnées $(m\,;\,2)$. Combien existe-t-il d'entiers relatifs $m$ tels que $A_m$ appartienne à la bande formée des points $M$ vérifiant $d(M,d)\le 1$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Écart entre deux parallèles paramétrées`, prompt: r`Dans un repère orthonormé, on considère les droites $d$ d'équation $2x-y+1=0$ et $d_c$ d'équation $2x-y+c=0$, où $c$ est un réel. Déterminer la plus petite valeur de $c$ pour laquelle la distance entre $d$ et $d_c$ est égale à $\sqrt{5}$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Abscisse d'une intersection avec une frontière`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x+4y-10=0$, le point $A(2\,;\,1)$ et la bande $B$ formée des points $M$ tels que $d(M,d)\le 2$. La perpendiculaire à $d$ passant par $A$ coupe les deux frontières de $B$ en deux points $P$ et $Q$. Quelle est l'abscisse du point $P$ situé du côté des abscisses supérieures à $2$ ?`, type: "numeric", answer: { type: "numeric", value: 3.2 }, difficulty: 4 },
    { title: r`Maximum de la distance à une famille de droites`, prompt: r`Pour tout réel $m$, on considère la droite $d_m$ d'équation $(m+2)x-(m+1)y-1=0$. Pour quelle valeur de $m$ la distance de l'origine $O$ à la droite $d_m$ est-elle maximale ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 5 },
    { title: r`Disque contenu dans une bande`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x+4y-5=0$ et le disque de centre $A(3\,;\,0)$ et de rayon $2$, c'est-à-dire l'ensemble des points $M$ tels que $AM\le 2$. Quelle est la plus petite valeur de $r$ telle que la bande formée des points $M$ vérifiant $d(M,d)\le r$ contienne tout ce disque ?`, type: "qcm", options: [r`$2$`, r`$\dfrac{14}{5}$`, r`$\dfrac{24}{5}$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Distance d'un point au bord d'une bande`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x+4y-12=0$ et la bande fermée $B$ formée des points $M$ tels que $d(M,d)\le 2$. 1) Déterminer les équations des deux droites frontières de $B$. 2) Justifier que le point $A(4\,;\,1)$ appartient à $B$. 3) Calculer la distance du point $A$ au bord de la bande $B$, c'est-à-dire la plus petite des distances de $A$ aux deux frontières.`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 6 },
    { title: r`Synthèse : distance, bande et demi-plan`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $4x-3y+5=0$, le point $A(1\,;\,-1)$ et l'origine $O(0\,;\,0)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d(A,d)=\dfrac{12}{5}$`, r`$O$ appartient au demi-plan ouvert $4x-3y+5>0$.`, r`$A$ appartient à la bande $d(M,d)\le 2$.`, r`La frontière de la bande $d(M,d)\le 2$ du côté où $4x-3y+5>0$ est $4x-3y+17=0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p4-s0": [
    { title: r`Définition de la médiatrice`, prompt: r`Soient $A$ et $B$ deux points distincts du plan. L'ensemble des points $M$ tels que $MA=MB$ est :`, type: "qcm", options: [r`la droite $(AB)$`, r`le cercle de diamètre $[AB]$`, r`la médiatrice du segment $[AB]$`, r`la parallèle à $(AB)$ passant par le milieu de $[AB]$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Équation réduite d'une médiatrice`, prompt: r`Dans un repère orthonormé, on considère $A(1\,;\,1)$ et $B(5\,;\,3)$. La médiatrice de $[AB]$ a pour équation $y=ax+b$. Donner l'expression $ax+b$.`, type: "expression", answer: { type: "expression", expected: "-2*x+8", variable: "x" }, difficulty: 1 },
    { title: r`Ordonnée d'un point équidistant`, prompt: r`Dans un repère orthonormé, on donne $A(-2\,;\,1)$ et $B(4\,;\,3)$. Le point $M(3\,;\,y)$ appartient à la médiatrice de $[AB]$. Quelle est la valeur de $y$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Médiatrice d'un segment vertical`, prompt: r`Dans un repère orthonormé, on considère $A(0\,;\,-1)$ et $B(0\,;\,5)$. La médiatrice de $[AB]$ est la droite d'équation $y=c$. Donner cette équation (par exemple sous la forme y=3).`, type: "short", answer: { type: "short", accepted: ["y=2"] }, difficulty: 1 },
    { title: r`Vecteur porté par le segment`, prompt: r`Dans un repère orthonormé, la droite d'équation $2x-3y+5=0$ est la médiatrice d'un segment $[AB]$. Quel vecteur peut être le vecteur $\overrightarrow{AB}$ ?`, type: "qcm", options: [r`$\binom{2}{-3}$`, r`$\binom{3}{2}$`, r`$\binom{-3}{2}$`, r`$\binom{2}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur du paramètre c dans une équation`, prompt: r`Dans un repère orthonormé, on considère $A(-1\,;\,4)$ et $B(3\,;\,2)$. La médiatrice de $[AB]$ a pour équation $2x-y+c=0$. Quelle est la valeur du réel $c$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Propriétés de la médiatrice`, prompt: r`Soient $A$ et $B$ deux points distincts du plan. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La médiatrice de $[AB]$ est perpendiculaire à la droite $(AB)$.`, r`Tout point de la médiatrice de $[AB]$ est à égale distance de $A$ et de $B$.`, r`Un vecteur normal à la médiatrice de $[AB]$ est colinéaire à $\overrightarrow{AB}$.`, r`La médiatrice de $[AB]$ passe par le point $A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Paramètre pour un point donné`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,-2)$ et $B(5\,;\,4)$. Le point $M(m\,;\,5)$ appartient à la médiatrice de $[AB]$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Point équidistant de trois sommets`, prompt: r`Dans un repère orthonormé, on considère les points $A(0\,;\,0)$, $B(4\,;\,0)$ et $C(0\,;\,3)$. Le point $M$, équidistant de $A$, $B$ et $C$, a pour coordonnées :`, type: "qcm", options: [r`$(2\,;\,3)$`, r`$(1{,}5\,;\,2)$`, r`$(2\,;\,0)$`, r`$(2\,;\,1{,}5)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intersection avec l'axe des abscisses`, prompt: r`Dans un repère orthonormé, on considère $A(1\,;\,3)$ et $B(5\,;\,1)$. La médiatrice de $[AB]$ coupe l'axe des abscisses au point $M$. Quelle est l'abscisse de $M$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équation réduite par le milieu et la pente`, prompt: r`Dans un repère orthonormé, on donne $A(2\,;\,-1)$ et $B(6\,;\,3)$. La médiatrice de $[AB]$ a pour équation $y=ax+b$. Donner l'expression $ax+b$.`, type: "expression", answer: { type: "expression", expected: "-x+5" }, difficulty: 3 },
    { title: r`Points appartenant à une médiatrice`, prompt: r`Dans un repère orthonormé, on considère $A(-1\,;\,2)$ et $B(3\,;\,4)$. Parmi les points suivants, lesquels appartiennent à la médiatrice de $[AB]$ ?`, type: "multi", options: [r`$M_1(2\,;\,2)$`, r`$M_2(1\,;\,3)$`, r`$M_3(0\,;\,5)$`, r`$M_4(3\,;\,-1)$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Point équidistant sur l'axe des ordonnées`, prompt: r`Dans un repère orthonormé, on donne $A(-2\,;\,3)$ et $B(4\,;\,1)$. Le point de l'axe des ordonnées équidistant de $A$ et de $B$ a pour ordonnée :`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Centre du cercle circonscrit à un triangle`, prompt: r`Dans un repère orthonormé, on considère $A(0\,;\,0)$, $B(6\,;\,0)$ et $C(2\,;\,4)$. Soit $M$ l'unique point équidistant de $A$, $B$ et $C$. Quelle est l'ordonnée de $M$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Médiatrice à coefficients fractionnaires`, prompt: r`Dans un repère orthonormé, on donne $A(-3\,;\,2)$ et $B(1\,;\,-4)$. La médiatrice de $[AB]$ a pour équation $y=ax+b$. Donner l'expression $ax+b$.`, type: "expression", answer: { type: "expression", expected: "2*x/3-1/3" }, difficulty: 4 },
    { title: r`Aire d'un triangle formé par la médiatrice`, prompt: r`Dans un repère orthonormé, on considère $A(-1\,;\,3)$ et $B(7\,;\,-3)$. La médiatrice de $[AB]$ coupe l'axe des abscisses en $Q$ et l'axe des ordonnées en $P$. Quelle est l'aire du triangle $OPQ$, où $O$ est l'origine du repère ?`, type: "qcm", options: [r`$3$`, r`$6$`, r`$4{,}5$`, r`$12$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Analyse d'une configuration complète`, prompt: r`Dans un repère orthonormé, on considère $A(-1\,;\,2)$ et $B(3\,;\,-2)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'équation réduite de la médiatrice de $[AB]$ est $y=x-1$.`, r`Le point $M(4\,;\,3)$ appartient à la médiatrice de $[AB]$.`, r`Le milieu de $[AB]$, de coordonnées $(1\,;\,0)$, appartient à la médiatrice de $[AB]$.`, r`La médiatrice de $[AB]$ est la droite d'équation $y=-x+1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Recherche d'un paramètre`, prompt: r`Dans un repère orthonormé, on considère $A(m\,;\,3)$ et $B(5\,;\,m)$, où $m$ est un réel. Le point $M(1\,;\,2)$ appartient à la médiatrice de $[AB]$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Cercle circonscrit et médiatrices`, prompt: r`Dans un repère orthonormé, on considère les points $A(-2\,;\,1)$, $B(4\,;\,3)$ et $C(2\,;\,-3)$. Le centre du cercle circonscrit au triangle $ABC$ est le point :`, type: "qcm", options: [r`$(1\,;\,2)$`, r`$(2\,;\,1)$`, r`$(1{,}5\,;\,0{,}5)$`, r`$(1{,}5\,;\,-0{,}5)$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Intersection de deux médiatrices`, prompt: r`Dans un repère orthonormé, on considère $A(-2\,;\,1)$, $B(4\,;\,3)$ et $C(1\,;\,7)$. Soit $\Omega$ le point d'intersection des médiatrices de $[AB]$ et de $[AC]$. Le point $\Omega$ appartient-il à la médiatrice de $[BC]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p4-s1": [
    { title: r`Équation réduite d'un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(2\,;\,-3)$ et pour rayon $5$. Quelle est une équation de $\mathcal{C}$ ?`, type: "qcm", options: [r`$(x-2)^2+(y+3)^2=5$`, r`$(x+2)^2+(y-3)^2=25$`, r`$(x-2)^2+(y+3)^2=25$`, r`$(x-2)^2+(y-3)^2=25$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Centre et rayon lus sur une équation`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-4)^2+(y+1)^2=9$. Donner son rayon $r$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Appartenance d'un point à un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ d'équation $(x-1)^2+(y-2)^2=25$ et le point $A(4\,;\,-2)$ sont donnés. Le point $A$ appartient-il à $\mathcal{C}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeur du paramètre gamma`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(-1\,;\,3)$ et de rayon $4$ a pour équation $x^2+y^2+\alpha x+\beta y+\gamma=0$. Quelle est la valeur de $\gamma$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 1 },
    { title: r`Identifier un cercle par son delta`, prompt: r`Dans un repère orthonormé, on considère l'équation $x^2+y^2-6x+2y+6=0$. Après avoir posé $\delta=\alpha^2+\beta^2-4\gamma$, indiquer la nature de l'ensemble des points qui la vérifient :`, type: "qcm", options: [r`l'ensemble vide`, r`le cercle de centre $\Omega(3\,;\,-1)$ et de rayon $2$`, r`le point unique $\Omega(3\,;\,-1)$`, r`le cercle de centre $\Omega(-3\,;\,1)$ et de rayon $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Compléter les carrés pour trouver le rayon`, prompt: r`Dans un repère orthonormé, l'équation $x^2+y^2+10x-4y+13=0$ est celle d'un cercle $\mathcal{C}$. Donner le rayon $r$ de $\mathcal{C}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Centre caché derrière une équation développée`, prompt: r`Dans un repère orthonormé, l'équation $x^2+y^2-8x+2y-8=0$ est celle d'un cercle $\mathcal{C}$. Compléter la forme canonique $(x-4)^2+(y+1)^2=k$ : donner la valeur de $k$.`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 2 },
    { title: r`Reconnaître un ensemble vide`, prompt: r`Dans un repère orthonormé, on note $E$ l'ensemble des points $M(x\,;\,y)$ tels que $x^2+y^2+2x+4y+10=0$. L'ensemble $E$ est :`, type: "qcm", options: [r`un cercle de rayon $\sqrt{5}$`, r`un cercle de rayon $5$`, r`le point de coordonnées $(-1\,;\,-2)$`, r`l'ensemble vide`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Paramètre pour obtenir un cercle de rayon donné`, prompt: r`Dans un repère orthonormé, on considère l'équation $x^2+y^2-2x+4y+k=0$, où $k$ est un réel. Pour quelle valeur de $k$ l'ensemble des solutions est-il un cercle de rayon $3$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Diamètre et équation d'un cercle`, prompt: r`Dans un repère orthonormé, $A(-1\,;\,2)$ et $B(5\,;\,-4)$ sont deux points diamétralement opposés d'un cercle $\mathcal{C}$. Quelle est l'équation de $\mathcal{C}$ ?`, type: "qcm", options: [r`$(x-2)^2+(y+1)^2=18$`, r`$(x-2)^2+(y+1)^2=72$`, r`$(x+2)^2+(y-1)^2=18$`, r`$(x-2)^2+(y+1)^2=36$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nature d'un ensemble selon un paramètre`, prompt: r`Dans un repère orthonormé, on pose $E_m$ l'ensemble des points $M(x\,;\,y)$ tels que $x^2+y^2-6x+2y+m=0$, où $m$ est un réel. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m=9$, alors $E_m$ est un cercle de rayon $3$.`, r`Si $m>10$, alors $E_m$ est vide.`, r`Si $m=10$, alors $E_m$ est constitué d'un seul point.`, r`Si $m=0$, alors $E_m$ est un cercle de rayon $10$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Centre d'un cercle passant par l'origine`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-1)^2+(y+b)^2=10$, où $b$ est un réel strictement positif. On sait que $\mathcal{C}$ passe par l'origine $O(0\,;\,0)$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Points d'un cercle situés sur une droite`, prompt: r`Dans un repère orthonormé, $\mathcal{C}$ est le cercle d'équation $(x-1)^2+(y-1)^2=25$ et $\mathcal{D}$ est la droite d'équation $y=4$. Parmi les points suivants, lesquels appartiennent à la fois à $\mathcal{C}$ et à $\mathcal{D}$ ?`, type: "multi", options: [r`$A(-3\,;\,4)$`, r`$B(5\,;\,4)$`, r`$C(4\,;\,4)$`, r`$D(-4\,;\,4)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Axe radical de deux cercles`, prompt: r`Dans un repère orthonormé, on considère les cercles $\mathcal{C}_1 : x^2+y^2=25$ et $\mathcal{C}_2 : x^2+(y-4)^2=9$. Un point $M(x\,;\,y)$ vérifie à la fois $x^2+y^2=25$ et $x^2+(y-4)^2=9$. En soustrayant membre à membre, déterminer l'ordonnée de $M$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Lieu des milieux d'un triangle`, prompt: r`Dans un repère orthonormé, $A$ est le point de coordonnées $(4\,;\,0)$ et $M$ parcourt le cercle $\mathcal{C}$ d'équation $x^2+y^2=9$. À chaque point $M$, on associe le milieu $I$ du segment $[AM]$. L'ensemble des points $I$ est :`, type: "qcm", options: [r`le cercle d'équation $(x-2)^2+y^2=2{,}25$`, r`le cercle d'équation $(x-2)^2+y^2=9$`, r`le cercle d'équation $(x+2)^2+y^2=9$`, r`le cercle d'équation $(x-4)^2+y^2=36$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Équation d'un cercle passant par trois points`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,0)$ et $B(3\,;\,2)$. Le cercle $\mathcal{C}$ passe par $A$, par $B$ et par l'origine $O(0\,;\,0)$. Son équation est de la forme $x^2+y^2+\alpha x+\beta y+\gamma=0$. Quelle est la valeur de $\alpha+\beta+\gamma$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 4 },
    { title: r`Équation réduite de la médiatrice`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,1)$ et $B(5\,;\,3)$. L'ensemble des points $M(x\,;\,y)$ tels que $MA \le MB$ est un demi-plan délimité par la médiatrice de $[AB]$. Donner l'équation réduite $y=ax+b$ de cette droite frontière, sous la forme $ax+b$.`, type: "expression", answer: { type: "expression", expected: "-2*x+8", variable: "x" }, difficulty: 5 },
    { title: r`Distance maximale d'un point à un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x-3)^2+(y+2)^2=5$ et $A$ est le point de coordonnées $(1\,;\,2)$. Soit $M$ un point de $\mathcal{C}$ tel que la distance $AM$ soit maximale. Donner $AM^2$.`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 5 },
    { title: r`Cercle passant par l'origine et un point donné`, prompt: r`Dans un repère orthonormé, $\mathcal{C}$ est un cercle qui passe par $O(0\,;\,0)$ et par $B(4\,;\,2)$, et dont le centre appartient à l'axe des abscisses. Donner le rayon $r$ de $\mathcal{C}$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 6 },
    { title: r`Orthocentre et cercle circonscrit d'un triangle`, prompt: r`Dans un repère orthonormé, on considère les points $A(-2\,;\,1)$, $B(4\,;\,1)$ et $C(2\,;\,-3)$. Le point $H$ est l'orthocentre du triangle $ABC$. Quelle est l'ordonnée de $H$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$-\dfrac{9}{4}$`, r`$-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p4-s2": [
    { title: r`Foyer de la parabole d'équation y = x²/8`, prompt: r`Dans un repère orthonormé, la parabole $\mathcal{P}$ a pour équation $y=\dfrac{x^2}{8}$. Quel est son foyer ?`, type: "qcm", options: [r`$(0\,;\,\frac{1}{8})$`, r`$(2\,;\,0)$`, r`$(0\,;\,2)$`, r`$(0\,;\,4)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordonnée du foyer de la parabole y = 2x²`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=2x^2$. Quelle est l'ordonnée de son foyer ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 1 },
    { title: r`Équation de la directrice de la parabole y = x²`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=x^2$. Quelle est l'équation de sa directrice ?`, type: "short", answer: { type: "short", accepted: ["y=-1/4", "y=-0.25", "-1/4"] }, difficulty: 1 },
    { title: r`Parabole définie par un foyer et une directrice`, prompt: r`Déterminer l'équation de la parabole formée des points $M(x\,;\,y)$ tels que $MF=d(M,\mathcal{D})$, où $F(0\,;\,1)$ et $\mathcal{D}$ est la droite d'équation $y=-1$. Donner l'expression de $y$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2/4" }, difficulty: 1 },
    { title: r`Directrice d'une parabole tournée vers le bas`, prompt: r`La parabole $\mathcal{P}$ a pour équation $y=-\dfrac{x^2}{2}$. Quelle est l'équation de sa directrice ?`, type: "qcm", options: [r`$y=\dfrac{1}{2}$`, r`$y=-\dfrac{1}{2}$`, r`$y=\dfrac{1}{8}$`, r`$y=-\dfrac{1}{8}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Ordonnée d'un point d'une parabole`, prompt: r`Soit $F\left(0\,;\,\dfrac{1}{2}\right)$ et $\mathcal{D}$ la droite d'équation $y=-\dfrac{1}{2}$. Soit $\mathcal{P}$ l'ensemble des points $M$ tels que $MF=d(M,\mathcal{D})$. Quelle est l'ordonnée du point de $\mathcal{P}$ d'abscisse $4$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Points appartenant à une parabole`, prompt: r`Parmi les points suivants, lesquels appartiennent à la parabole $\mathcal{P}$ d'équation $y=\dfrac{x^2}{4}$ ?`, type: "multi", options: [r`$M_1(2\,;\,1)$`, r`$M_2\left(-3\,;\,\dfrac{9}{4}\right)$`, r`$M_3\left(3\,;\,\dfrac{3}{4}\right)$`, r`$M_4(-4\,;\,4)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Parabole de foyer situé sous l'axe des abscisses`, prompt: r`Déterminer l'équation de la parabole formée des points $M(x\,;\,y)$ tels que $MF=d(M,\mathcal{D})$, où $F\left(0\,;\,-\dfrac{1}{8}\right)$ et $\mathcal{D}$ est la droite d'équation $y=\dfrac{1}{8}$. Donner l'expression de $y$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-2*x^2" }, difficulty: 2 },
    { title: r`Distance d'un point de la parabole à son foyer`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=\dfrac{x^2}{4}$ et $F$ son foyer. Le point $M$ de $\mathcal{P}$ d'abscisse $-6$ vérifie $MF=d(M,\mathcal{D})$, où $\mathcal{D}$ est la directrice de $\mathcal{P}$. Calculer la distance $MF$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Propriétés de la parabole y = x²/2`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=\dfrac{x^2}{2}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Son foyer est le point $F\left(0\,;\,\dfrac{1}{2}\right)$.`, r`Sa directrice est la droite d'équation $y=\dfrac{1}{2}$.`, r`Son axe de symétrie est l'axe des ordonnées.`, r`Le point $A(4\,;\,8)$ appartient à $\mathcal{P}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Parabole de foyer F(0 ; 5/4) et de directrice y = -3/4`, prompt: r`Déterminer l'équation de la parabole formée des points $M(x\,;\,y)$ tels que $MF=d(M,\mathcal{D})$, où $F\left(0\,;\,\dfrac{5}{4}\right)$ et $\mathcal{D}$ est la droite d'équation $y=-\dfrac{3}{4}$. Donner l'expression de $y$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2/4+1/4" }, difficulty: 3 },
    { title: r`Équation d'une parabole de foyer F(0 ; 3) et de directrice y = 1`, prompt: r`Soit $F(0\,;\,3)$ et $\mathcal{D}$ la droite d'équation $y=1$. L'ensemble des points $M$ tels que $MF=d(M,\mathcal{D})$ est une parabole. Quelle est son équation ?`, type: "qcm", options: [r`$y=\dfrac{x^2}{4}-2$`, r`$y=\dfrac{x^2}{2}+2$`, r`$y=-\dfrac{x^2}{4}+2$`, r`$y=\dfrac{x^2}{4}+2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Aire d'un triangle formé par une parabole et une droite`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=\dfrac{x^2}{4}$ et $\Delta$ la droite d'équation $y=x+3$. Elles se coupent en deux points $A$ et $B$. Quelle est l'aire du triangle $OAB$, où $O$ est l'origine du repère ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Foyer d'une parabole passant par un point donné`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=ax^2$, avec $a\neq 0$. On sait que $\mathcal{P}$ passe par le point $A(2\,;\,3)$. Quel est le foyer de $\mathcal{P}$ ?`, type: "qcm", options: [r`$\left(0\,;\,\dfrac{1}{3}\right)$`, r`$\left(0\,;\,\dfrac{3}{4}\right)$`, r`$(0\,;\,3)$`, r`$\left(0\,;\,\dfrac{4}{3}\right)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Parabole de foyer F(0 ; 1) et de directrice y = 3`, prompt: r`Déterminer l'équation de la parabole formée des points $M(x\,;\,y)$ tels que $MF=d(M,\mathcal{D})$, où $F(0\,;\,1)$ et $\mathcal{D}$ est la droite d'équation $y=3$. Donner l'expression de $y$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-x^2/4+2" }, difficulty: 4 },
    { title: r`Propriétés générales de la parabole y = ax²`, prompt: r`Soit $a$ un réel non nul et $\mathcal{P}$ la parabole d'équation $y=ax^2$, de foyer $F\left(0\,;\,\dfrac{1}{4a}\right)$ et de directrice $\mathcal{D}\colon y=-\dfrac{1}{4a}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout point $M(x\,;\,y)$ de $\mathcal{P}$, $MF=\left\lvert y+\dfrac{1}{4a}\right\rvert$.`, r`Si $a<0$, le foyer est situé au-dessus de la directrice.`, r`Le sommet de $\mathcal{P}$ est le point de coordonnées $\left(0\,;\,\dfrac{1}{4a}\right)$.`, r`L'axe des ordonnées est l'axe de symétrie de $\mathcal{P}$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Triangle MFH équilatéral sur la parabole y = x²`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=x^2$, de foyer $F\left(0\,;\,\dfrac{1}{4}\right)$ et de directrice $\mathcal{D}\colon y=-\dfrac{1}{4}$. Pour tout point $M(x\,;\,y)$ de $\mathcal{P}$, on note $H$ le projeté orthogonal de $M$ sur $\mathcal{D}$. Déterminer la valeur de $x^2$ pour que le triangle $MFH$ soit équilatéral.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 5 },
    { title: r`Ensemble équidistant lorsque le foyer appartient à la directrice`, prompt: r`Soit $F(0\,;\,0)$ et $\mathcal{D}$ la droite d'équation $y=0$. Quel est l'ensemble des points $M$ du plan tels que $MF=d(M,\mathcal{D})$ ?`, type: "qcm", options: [r`l'axe des abscisses`, r`l'axe des ordonnées`, r`la droite d'équation $y=x$`, r`l'ensemble vide`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Parabole de foyer F(-1 ; 2) et de directrice l'axe des abscisses`, prompt: r`Déterminer l'équation de la parabole formée des points $M(x\,;\,y)$ tels que $MF=d(M,\mathcal{D})$, où $F(-1\,;\,2)$ et $\mathcal{D}$ est la droite d'équation $y=0$. Donner l'expression de $y$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(x+1)^2/4+1" }, difficulty: 6 },
    { title: r`Synthèse : points et distances sur la parabole y = x²/4`, prompt: r`Soit $F(0\,;\,1)$ et $\mathcal{D}$ la droite d'équation $y=-1$. On note $\mathcal{P}$ l'ensemble des points $M$ tels que $MF=d(M,\mathcal{D})$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathcal{P}$ a pour équation $y=\dfrac{x^2}{4}$.`, r`Le point $A(2\,;\,1)$ appartient à $\mathcal{P}$ et $AF=2$.`, r`Le point $K(4\,;\,5)$ appartient à $\mathcal{P}$.`, r`Le point $L\left(-3\,;\,\dfrac{9}{4}\right)$ appartient à $\mathcal{P}$ et sa distance à $\mathcal{D}$ vaut $\dfrac{5}{4}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p4-s3": [
    { title: r`Nombre de points d'intersection d'un cercle et d'une droite`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=25$ et la droite $d$ d'équation $3x+4y-15=0$. Combien de points d'intersection le cercle $\mathcal{C}$ et la droite $d$ ont-ils en commun ?`, type: "qcm", options: [r`Deux points`, r`Un seul point`, r`Aucun point`, r`Une infinité de points`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Distance d'un point à une droite`, prompt: r`Dans le plan muni d'un repère orthonormé, on considère le point $O(0\,;\,0)$ et la droite $d$ d'équation $4x-3y+10=0$. Quelle est la distance du point $O$ à la droite $d$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Intersections d'une parabole et d'une droite`, prompt: r`On considère la parabole $\mathcal{P}$ d'équation $y=x^2$ et la droite $d$ d'équation $y=-x-1$. Indiquer le nombre de points d'intersection de $\mathcal{P}$ et $d$ en répondant par « aucun », « un » ou « deux ».`, type: "short", answer: { type: "short", accepted: ["aucun"] }, difficulty: 1 },
    { title: r`Discriminant pour l'intersection d'une parabole et d'une droite`, prompt: r`On considère la parabole $\mathcal{P}$ d'équation $y=x^2$ et la droite $d$ d'équation $y=mx+p$, où $m$ et $p$ sont deux réels. En remplaçant $y$ par $x^2$, on obtient l'équation $x^2-mx-p=0$. Quel est le discriminant $\Delta$ de cette équation ?`, type: "qcm", options: [r`$\Delta = m^2-4p$`, r`$\Delta = m^2+4p$`, r`$\Delta = m^2+p$`, r`$\Delta = -m^2+4p$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Abscisse d'un point d'intersection d'un cercle et d'une droite`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2=13$ et la droite $d$ a pour équation $y=x-1$. La droite $d$ coupe $\mathcal{C}$ en deux points. Quelle est la plus grande abscisse de ces points ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Position d'une droite par rapport à un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(2\,;\,1)$ et de rayon $4$, et la droite $d$ d'équation $3x+4y-10=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite $d$ passe par le centre $\Omega$.`, r`La droite $d$ est tangente au cercle $\mathcal{C}$.`, r`La droite $d$ coupe le cercle $\mathcal{C}$ en deux points.`, r`La droite $d$ et le cercle $\mathcal{C}$ n'ont aucun point commun.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Plus grande ordonnée d'un point d'intersection`, prompt: r`On considère la parabole $\mathcal{P}$ d'équation $y=x^2$ et la droite $d$ d'équation $y=4x+5$. La droite $d$ coupe $\mathcal{P}$ en deux points. Quelle est la plus grande ordonnée de ces points ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 2 },
    { title: r`Équation obtenue en substituant une droite dans un cercle`, prompt: r`On considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=25$ et la droite $d$ d'équation $y=2x-5$. En substituant $y=2x-5$ dans l'équation du cercle, on obtient une équation du second degré en $x$. Donner cette équation développée et réduite.`, type: "expression", answer: { type: "expression", expected: "5*x^2-20*x", variable: "x" }, difficulty: 2 },
    { title: r`Point de contact d'une tangente à un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=100$ et la droite $d$ d'équation $6x+8y-100=0$. La droite $d$ est tangente à $\mathcal{C}$. Quel est le point de contact ?`, type: "qcm", options: [r`$(8\,;\,6)$`, r`$(-6\,;\,8)$`, r`$(6\,;\,8)$`, r`$(10\,;\,0)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Centre, rayon et position d'une droite`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2-4x+2y-20=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le centre du cercle est $\Omega(2\,;\,-1)$.`, r`Le rayon du cercle est $5$.`, r`Le rayon du cercle est $25$.`, r`La droite d'équation $3x+4y-10=0$ est tangente au cercle.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Équation réduite après substitution dans un cercle`, prompt: r`On considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=20$ et la droite $d$ d'équation $y=x+2$. En substituant $y=x+2$ dans l'équation du cercle, on obtient une équation du second degré en $x$. Après avoir divisé les deux membres par $2$, donner l'équation obtenue sous la forme développée et réduite $x^2+bx+c=0$.`, type: "expression", answer: { type: "expression", expected: "x^2+2*x-8", variable: "x" }, difficulty: 3 },
    { title: r`Paramètre pour une droite tangente à un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(1\,;\,2)$ et de rayon $3$, ainsi que la droite $d_a$ d'équation $3x+4y+a=0$, où $a$ est un réel. La droite $d_a$ est tangente à $\mathcal{C}$ pour deux valeurs de $a$. Quelle est la plus petite de ces valeurs ?`, type: "numeric", answer: { type: "numeric", value: -26 }, difficulty: 3 },
    { title: r`Points d'intersection d'un diamètre et d'un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(3\,;\,4)$ et de rayon $5$, et la droite $d$ d'équation $4x+3y-24=0$. La droite $d$ coupe $\mathcal{C}$ en deux points. Quels sont ces deux points ?`, type: "qcm", options: [r`$(0\,;\,6)$ et $(8\,;\,0)$`, r`$(-6\,;\,0)$ et $(0\,;\,8)$`, r`$(3\,;\,4)$ et $(6\,;\,8)$`, r`$(0\,;\,8)$ et $(6\,;\,0)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Longueur d'une corde d'un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=25$ et la droite $d$ d'équation $3x+4y-15=0$. La droite $d$ coupe le cercle en deux points $A$ et $B$. Quelle est la longueur du segment $[AB]$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Famille de droites passant par un point du cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=25$. Pour tout réel $m$, on note $d_m$ la droite d'équation $y=mx+5$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $m$, $d_m$ passe par $(0\,;\,5)\in\mathcal{C}$.`, r`Pour $m=0$, $d_m$ est tangente à $\mathcal{C}$.`, r`Pour tout $m\neq 0$, $d_m$ coupe $\mathcal{C}$ en deux points.`, r`Il existe $m$ tel que $d_m$ et $\mathcal{C}$ n'aient aucun point commun.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Point de contact d'une tangente de pente 1`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=8$. La droite $d_k$ d'équation $y=x+k$ est tangente à $\mathcal{C}$ pour deux valeurs de $k$. Pour la plus grande de ces valeurs, quel est le point de contact ?`, type: "qcm", options: [r`$(2\,;\,-2)$`, r`$(-2\,;\,2)$`, r`$(2\,;\,2)$`, r`$(-2\,;\,-2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Intersections d'un cercle et d'une droite paramétrée`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=25$ et la droite $d_m$ d'équation $y=x+m$, où $m$ est un réel. Pour quelles valeurs de $m$ la droite $d_m$ et le cercle $\mathcal{C}$ ont-ils au moins un point commun ? Quelle est la plus grande valeur entière de $m$ qui convient ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Tangentes issues d'un point extérieur à une parabole`, prompt: r`On considère la parabole $\mathcal{P}$ d'équation $y=x^2$ et le point $A(3\,;\,5)$. Une droite $\Delta$ passant par $A$ a pour coefficient directeur $m$ et pour équation $y=m(x-3)+5$. Exprimer que $\Delta$ est tangente à $\mathcal{P}$ par la nullité de son discriminant, puis donner la somme des valeurs possibles de $m$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Étude d'une tangente et de sa parallèle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(1\,;\,2)$ et de rayon $5$, le point $A(4\,;\,6)$ et la droite $d$ d'équation $3x+4y-36=0$. 1. Montrer que $A$ appartient à $\mathcal{C}$ et que $d$ est tangente à $\mathcal{C}$ en $A$. 2. La droite $d'$ d'équation $3x+4y+c=0$ est l'autre tangente à $\mathcal{C}$ parallèle à $d$. Déterminer $c$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 6 },
    { title: r`Position d'une famille de droites par rapport à un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2=25$. Pour tout réel $m$, on note $d_m$ la droite d'équation $y=2x+m$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite $d_0$ coupe $\mathcal{C}$ en deux points.`, r`La droite $d_5$ est tangente à $\mathcal{C}$.`, r`La droite $d_{12}$ n'a aucun point commun avec $\mathcal{C}$.`, r`La droite $d_{5\sqrt{5}}$ est tangente à $\mathcal{C}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p4-s4": [
    { title: r`Points équidistants de deux points`, prompt: r`Dans le plan muni d'un repère orthonormé, on considère $A(-1\,;\,2)$ et $B(3\,;\,4)$. L'ensemble des points $M$ tels que $MA=MB$ est :`, type: "qcm", options: [r`le cercle de diamètre $[AB]$`, r`la médiatrice du segment $[AB]$`, r`la droite $(AB)$`, r`la parabole de foyer $A$ et de directrice $(AB)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rayon du cercle défini par $MA^2+MB^2=26$`, prompt: r`Dans un repère orthonormé, on considère $A(0\,;\,0)$ et $B(6\,;\,0)$. L'ensemble des points $M$ tels que $MA^2+MB^2=26$ est un cercle de centre le milieu $I$ de $[AB]$. Quel est le rayon de ce cercle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Ensemble des points à distance fixe d'un point`, prompt: r`Dans le plan muni d'un repère orthonormé, on donne $\Omega(2\,;\,-1)$. L'ensemble des points $M$ tels que $M\Omega=3$ est un ... de centre $\Omega$ et de rayon $3$. Donner le mot manquant.`, type: "short", answer: { type: "short", accepted: ["cercle"] }, difficulty: 1 },
    { title: r`Nature de l'ensemble $x^2+y^2-4x+2y+8=0$`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x\,;\,y)$ tels que $x^2+y^2-4x+2y+8=0$ est :`, type: "qcm", options: [r`un cercle de centre $(2\,;\,-1)$ et de rayon $3$`, r`un cercle de centre $(2\,;\,-1)$ et de rayon $\sqrt{3}$`, r`l'ensemble vide`, r`un point isolé`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine de la médiatrice de $[AB]$`, prompt: r`Dans un repère orthonormé, on donne $A(-2\,;\,1)$ et $B(4\,;\,3)$. L'ensemble des points $M(x\,;\,y)$ tels que $MA=MB$ est une droite. Quelle est l'ordonnée à l'origine de cette droite ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Centre et rayon d'un cercle après complétion des carrés`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x\,;\,y)$ tels que $x^2+y^2+2x-6y+6=0$ est un cercle. Quelles sont son centre et son rayon ?`, type: "qcm", options: [r`centre $(1\,;\,-3)$ et rayon $2$`, r`centre $(-1\,;\,3)$ et rayon $4$`, r`centre $(1\,;\,-3)$ et rayon $4$`, r`centre $(-1\,;\,3)$ et rayon $2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Valeur de $k$ pour un ensemble réduit à un point`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$ et $B(5\,;\,2)$. Pour quelle valeur de $k$ l'ensemble des points $M$ tels que $MA^2+MB^2=k$ est-il réduit à un seul point ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Vrai ou faux sur l'ensemble $MA^2+MB^2=k$`, prompt: r`Dans un repère orthonormé, on donne $A(-1\,;\,0)$ et $B(3\,;\,0)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$MA^2+MB^2=10$ définit un cercle de rayon $1$.`, r`$MA^2+MB^2=8$ définit un ensemble réduit au milieu $I$ de $[AB]$.`, r`$MA^2+MB^2=4$ définit un cercle de rayon $\sqrt{2}$.`, r`Le centre du cercle $MA^2+MB^2=k$ pour $k>8$ est le point $A$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Ordonnée d'un point de la parabole de foyer $F$`, prompt: r`Dans un repère orthonormé, on considère le point $F(0\,;\,3)$ et la droite $\mathcal{D}$ d'équation $y=-3$. Soit $\mathcal{E}$ l'ensemble des points $M(x\,;\,y)$ tels que $MF=d(M,\mathcal{D})$. Quel est le point de $\mathcal{E}$ d'abscisse $6$ ? Donner son ordonnée.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Tangente à la parabole $y=x^2$ : déterminer $m$`, prompt: r`Dans un repère orthonormé, on considère la parabole $\mathcal{P}$ d'équation $y=x^2$ et la droite $d_m$ d'équation $y=x+m$, où $m$ est un réel. Pour quelle valeur de $m$ la droite $d_m$ est-elle tangente à $\mathcal{P}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Vrai ou faux sur les ensembles définis par $MA^2+MB^2=k$`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,0)$ et $B(4\,;\,0)$, et $M(x\,;\,y)$ désigne un point quelconque. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$MA=MB$ équivaut à $x=2$.`, r`$MA^2+MB^2=10$ définit un cercle de centre $I(2\,;\,0)$ et de rayon $1$.`, r`L'ensemble des points $M$ tels que $MA^2+MB^2=6$ est vide.`, r`$MA^2+MB^2=8$ définit un cercle de rayon $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paramètre $c$ pour un cercle de rayon $3$`, prompt: r`Dans un repère orthonormé, on considère l'ensemble $\mathcal{E}_c$ des points $M(x\,;\,y)$ tels que $x^2+y^2-4x+6y+c=0$, où $c$ est un réel. Pour quelle valeur de $c$ l'ensemble $\mathcal{E}_c$ est-il un cercle de rayon $3$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Rayon du cercle défini par $MA^2+MB^2=14$`, prompt: r`Dans un repère orthonormé, on donne $A(-1\,;\,2)$ et $B(3\,;\,0)$, et $I$ désigne le milieu de $[AB]$. On note $\mathcal{E}$ l'ensemble des points $M$ tels que $MA^2+MB^2=14$. Alors :`, type: "qcm", options: [r`$\mathcal{E}$ est le cercle de centre $I(1\,;\,1)$ et de rayon $\sqrt{2}$`, r`$\mathcal{E}$ est le cercle de centre $I(1\,;\,1)$ et de rayon $2$`, r`$\mathcal{E}$ est réduit au point $I(1\,;\,1)$`, r`$\mathcal{E}$ est vide`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Parabole et droite sécante : calcul de $AB^2$`, prompt: r`Dans un repère orthonormé, on considère le point $F(0\,;\,1)$, la droite $\mathcal{D}$ d'équation $y=-1$ et l'ensemble $\mathcal{P}$ des points $M$ tels que $MF=d(M,\mathcal{D})$. La droite $\Delta$ d'équation $y=x+3$ coupe $\mathcal{P}$ en deux points $A$ et $B$. Calculer $AB^2$.`, type: "numeric", answer: { type: "numeric", value: 128 }, difficulty: 4 },
    { title: r`Position relative de droites et de la parabole $y=x^2$`, prompt: r`Dans un repère orthonormé, on considère la parabole $\mathcal{P}$ d'équation $y=x^2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $y=x-\dfrac{1}{4}$ coupe $\mathcal{P}$ en deux points distincts.`, r`La droite d'équation $y=x-\dfrac{1}{4}$ est tangente à $\mathcal{P}$ au point d'abscisse $\dfrac{1}{2}$.`, r`La droite d'équation $y=2x-1$ est tangente à $\mathcal{P}$ au point $(1\,;\,1)$.`, r`La droite d'équation $y=x+3$ ne coupe pas $\mathcal{P}$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Égalité de deux sommes de carrés de distances`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,0)$, $B(3\,;\,0)$, $C(0\,;\,-1)$ et $D(0\,;\,3)$. L'ensemble des points $M(x\,;\,y)$ tels que $MA^2+MB^2=MC^2+MD^2$ est une droite. Exprimer $y$ en fonction de $x$ pour les points de cette droite.`, type: "expression", answer: { type: "expression", expected: "2*x", variable: "x" }, difficulty: 4 },
    { title: r`Tangente à la parabole $y=x^2-2x+2$ : plus grande valeur de $m$`, prompt: r`Dans un repère orthonormé, on considère la parabole $\mathcal{P}$ d'équation $y=x^2-2x+2$ et la droite $d_m$ d'équation $y=mx+1$, où $m$ est un réel. La droite $d_m$ est tangente à $\mathcal{P}$ pour deux valeurs de $m$. Quelle est la plus grande de ces deux valeurs ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Parabole d'axe horizontal définie par foyer et directrice`, prompt: r`Dans un repère orthonormé, on considère le point $F(2\,;\,0)$ et la droite $\mathcal{D}$ d'équation $x=-2$. Soit $\mathcal{E}$ l'ensemble des points $M(x\,;\,y)$ tels que $MF=d(M,\mathcal{D})$. Montrer que $\mathcal{E}$ est une parabole, puis exprimer $x$ en fonction de $y$ pour les points de $\mathcal{E}$.`, type: "expression", answer: { type: "expression", expected: "y^2/8", variable: "y" }, difficulty: 5 },
    { title: r`Cercle défini par $MA^2+MB^2=20$ et corde associée`, prompt: r`Dans un repère orthonormé, on donne $A(-2\,;\,1)$ et $B(2\,;\,3)$. Soit $\mathcal{E}$ l'ensemble des points $M$ tels que $MA^2+MB^2=20$. 1. Montrer que $\mathcal{E}$ est un cercle dont on précisera le centre $I$ et le rayon $r$. 2. La droite $\Delta$ d'équation $y=x+2$ coupe $\mathcal{E}$ en deux points $P$ et $Q$. Calculer $PQ^2$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
    { title: r`Synthèse : cercle, appartenance et intersections`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ d'équation $x^2+y^2-4x+2y-4=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathcal{C}$ a pour centre $\Omega(2\,;\,-1)$ et pour rayon $3$.`, r`Le point $O(0\,;\,0)$ appartient à $\mathcal{C}$.`, r`La droite d'équation $y=x+1$ coupe $\mathcal{C}$ en deux points distincts.`, r`La droite d'équation $y=x+4$ coupe $\mathcal{C}$ en un seul point.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p5-s0": [
    { title: r`Équation de la parabole pour F(0 ; 3)`, prompt: r`Dans un repère orthonormé, on considère l'ensemble $\mathcal{P}$ des points équidistants de l'axe des abscisses et du point $F(0\,;\,3)$. Quelle est l'équation de $\mathcal{P}$ ?`, type: "qcm", options: [r`$y=\dfrac{x^2}{6}+\dfrac{3}{2}$`, r`$y=\dfrac{x^2}{6}+3$`, r`$y=\dfrac{x^2}{3}+\dfrac{3}{2}$`, r`$y=\dfrac{x^2}{12}+\dfrac{3}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Ordonnée du sommet pour F(-2 ; 6)`, prompt: r`Soit $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F(-2\,;\,6)$. Cet ensemble est une parabole. Quelle est l'ordonnée de son sommet ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Cas où le point F est sur l'axe des abscisses`, prompt: r`L'ensemble des points $M(x\,;\,y)$ équidistants de l'axe des abscisses et de $F(3\,;\,0)$ est une droite. Donner l'équation de cette droite.`, type: "short", answer: { type: "short", accepted: ["x=3"] }, difficulty: 1 },
    { title: r`Équation réduite pour F(0 ; 4)`, prompt: r`Déterminer l'équation réduite de l'ensemble $\mathcal{P}$ des points équidistants de l'axe des abscisses et de $F(0\,;\,4)$, sous la forme $y=f(x)$. Donner l'expression de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "x^2/8+2", variable: "x" }, difficulty: 1 },
    { title: r`Point d'abscisse 3 sur la parabole de F(1 ; 2)`, prompt: r`On fixe $F(1\,;\,2)$. Le point $M(3\,;\,y)$ est équidistant de l'axe des abscisses et de $F$. Déterminer la valeur de $y$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Sommet et sens d'ouverture pour F(3 ; -4)`, prompt: r`Pour $F(3\,;\,-4)$, l'ensemble $\mathcal{P}$ des points équidistants de l'axe des abscisses et de $F$ est une parabole. Quelles sont les coordonnées de son sommet et son sens d'ouverture ?`, type: "qcm", options: [r`$S(3\,;\,-4)$, tournée vers le bas`, r`$S(3\,;\,-2)$, tournée vers le haut`, r`$S(-3\,;\,-2)$, tournée vers le bas`, r`$S(3\,;\,-2)$, tournée vers le bas`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Ordonnée du point d'abscisse 4 pour F(2 ; 1)`, prompt: r`Soit $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F(2\,;\,1)$. Le point $A$ de $\mathcal{P}$ a pour abscisse $4$. Quelle est son ordonnée ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 2 },
    { title: r`Propriétés de la parabole quand b est positif`, prompt: r`On fixe $F(a\,;\,b)$ avec $b>0$ et on note $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathcal{P}$ est une parabole tournée vers le haut.`, r`Le sommet de $\mathcal{P}$ est $S(a\,;\,b)$.`, r`L'axe de symétrie de $\mathcal{P}$ est la droite d'équation $x=a$.`, r`Tout point de $\mathcal{P}$ a une ordonnée strictement positive.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Retrouver b à partir de l'équation réduite`, prompt: r`Dans un repère orthonormé, l'ensemble $\mathcal{P}$ des points équidistants de l'axe des abscisses et d'un point $F(0\,;\,b)$, où $b>0$, a pour équation $y=\dfrac{x^2}{12}+3$. Déterminer $b$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Équation réduite pour F(-2 ; 3)`, prompt: r`Soit $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F(-2\,;\,3)$. Son équation réduite est de la forme $y=f(x)$. Donner l'expression de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "(x+2)^2/6+3/2", variable: "x" }, difficulty: 3 },
    { title: r`Points de la parabole F(1 ; 2) d'ordonnée 2`, prompt: r`Soit $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F(1\,;\,2)$. La droite d'équation $y=2$ coupe $\mathcal{P}$ en deux points. Donner la plus petite abscisse de ces deux points.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeur de b pour laquelle l'ensemble n'est pas une parabole`, prompt: r`Soit $b$ un réel et $F(2\,;\,b)$. Pour une seule valeur de $b$, l'ensemble des points équidistants de l'axe des abscisses et de $F$ n'est pas une parabole. Quelle est cette valeur de $b$ ?`, type: "short", answer: { type: "short", accepted: ["0", "b=0"] }, difficulty: 3 },
    { title: r`Deux paraboles passant par A(4 ; 5)`, prompt: r`On considère $F(0\,;\,b)$ avec $b>0$ et l'ensemble $\mathcal{P}$ des points équidistants de l'axe des abscisses et de $F$. La parabole $\mathcal{P}$ passe par $A(4\,;\,5)$. Deux valeurs de $b$ conviennent ; quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Vérifier trois affirmations pour F(2 ; 4)`, prompt: r`On fixe $F(2\,;\,4)$ et on note $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le sommet de $\mathcal{P}$ est $S(2\,;\,2)$.`, r`Le point $A(6\,;\,4)$ appartient à $\mathcal{P}$.`, r`Le point $B(0\,;\,4)$ appartient à $\mathcal{P}$.`, r`Tout point de $\mathcal{P}$ a une ordonnée supérieure ou égale à $2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Retrouver le point F à partir de l'équation`, prompt: r`L'ensemble $\mathcal{P}$ des points équidistants de l'axe des abscisses et d'un point $F(a\,;\,b)$ a pour équation $y=-1-\dfrac{(x-2)^2}{4}$. Quel est le point $F$ ?`, type: "qcm", options: [r`$F(2\,;\,-1)$`, r`$F(-2\,;\,-2)$`, r`$F(2\,;\,-2)$`, r`$F(2\,;\,-4)$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`La parabole de F(2 ; -1) coupe-t-elle l'axe des abscisses ?`, prompt: r`Soit $F(2\,;\,-1)$ et $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F$. Vrai ou faux : la parabole $\mathcal{P}$ coupe l'axe des abscisses en deux points. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Quatre affirmations pour F(a ; b) avec b non nul`, prompt: r`On fixe $F(a\,;\,b)$ avec $b\neq 0$ et on note $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le point $F$ appartient à $\mathcal{P}$.`, r`Tout point de $\mathcal{P}$ a une ordonnée du signe de $b$.`, r`Le sommet $S\left(a\,;\,\dfrac{b}{2}\right)$ appartient à $\mathcal{P}$.`, r`La distance à l'axe des abscisses est minimale au sommet.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 5 },
    { title: r`Déterminer b puis l'équation pour F(2 ; b)`, prompt: r`Soit $b$ un réel non nul et $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F(2\,;\,b)$. La parabole $\mathcal{P}$ passe par $A(0\,;\,2)$. Déterminer $b$, puis donner l'expression de l'ordonnée $y$ en fonction de l'abscisse $x$ pour les points de $\mathcal{P}$.`, type: "expression", answer: { type: "expression", expected: "(x-2)^2/4+1", variable: "x" }, difficulty: 5 },
    { title: r`Deux valeurs de b pour une parabole passant par A(3 ; 5)`, prompt: r`On considère $F(0\,;\,b)$ avec $b>0$ et $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F$. La parabole $\mathcal{P}$ passe par $A(3\,;\,5)$. Deux valeurs de $b$ conviennent ; quelle est la plus petite ?`, type: "qcm", options: [r`$b=9$`, r`$b=1$`, r`$b=3$`, r`$b=5$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Parabole passant par A(-1 ; 2) et B(3 ; 2)`, prompt: r`On considère $F(a\,;\,b)$ avec $b\neq 0$ et $\mathcal{P}$ l'ensemble des points équidistants de l'axe des abscisses et de $F$. La parabole $\mathcal{P}$ passe par $A(-1\,;\,2)$ et $B(3\,;\,2)$. Quelle est l'équation de $\mathcal{P}$ ?`, type: "qcm", options: [r`$y=\dfrac{(x+1)^2}{4}+1$`, r`$y=\dfrac{(x-1)^2}{8}+1$`, r`$y=\dfrac{(x-1)^2}{4}+1$`, r`$y=\dfrac{(x-1)^2}{4}-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p5-s1": [
    { title: r`Ordonnée sur une droite verticale`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=(x-2)^2+3$. La droite verticale d'équation $x=5$ coupe $\mathcal{P}$ en un unique point $M$. Quelle est l'ordonnée de $M$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Abscisses de deux points d'intersection`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=3(x-2)^2-4$. La droite d'équation $y=8$ coupe $\mathcal{P}$ en deux points. Quelles sont les abscisses de ces deux points ?`, type: "qcm", options: [r`$x=-2$ et $x=6$`, r`$x=2$ et $x=4$`, r`$x=0$ et $x=4$`, r`$x=0$ et $x=2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Tangence au sommet`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=-3(x-2)^2+7$. Combien de points la droite d'équation $y=7$ a-t-elle en commun avec $\mathcal{P}$ ? Répondre par « aucun », « un » ou « deux ».`, type: "short", answer: { type: "short", accepted: ["un", "1", "un seul", "un seul point"] }, difficulty: 1 },
    { title: r`Droite horizontale sous le sommet`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=4(x-1)^2+6$. Que peut-on dire de la droite d'équation $y=2$ ?`, type: "qcm", options: [r`Elle coupe $\mathcal{P}$ en deux points.`, r`Elle ne coupe pas $\mathcal{P}$.`, r`Elle est tangente à $\mathcal{P}$ en son sommet.`, r`Elle coupe $\mathcal{P}$ en quatre points.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Hauteur de tangence d'une parabole`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=3(x+2)^2-7$. Pour quelle valeur de $h$ la droite horizontale d'équation $y=h$ est-elle tangente à $\mathcal{P}$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 2 },
    { title: r`Abscisse du point le plus à droite`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=2(x-1)^2+3$ et $h$ un réel tel que $h>3$. La droite d'équation $y=h$ coupe $\mathcal{P}$ en deux points. Exprimer l'abscisse du point le plus à droite en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "1+sqrt((h-3)/2)", variable: "h" }, difficulty: 2 },
    { title: r`Parabole tournée vers le bas`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=-2(x-3)^2+4$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Si $h>4$, la droite $y=h$ coupe $\mathcal{P}$ en deux points.`, r`La droite $y=4$ est tangente à $\mathcal{P}$ en son sommet.`, r`Si $h<4$, la droite $y=h$ ne coupe jamais $\mathcal{P}$.`, r`La droite $y=5$ coupe $\mathcal{P}$ en deux points.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Droites coupant une parabole en deux points`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=(x-2)^2-1$. Parmi les droites suivantes, lesquelles coupent $\mathcal{P}$ en exactement deux points ?`, type: "multi", options: [r`La droite d'équation $x=0$`, r`La droite d'équation $y=0$`, r`La droite d'équation $y=-1$`, r`La droite d'équation $y=3$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Longueur d'une corde horizontale`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=\dfrac{1}{2}(x-3)^2-2$. La droite d'équation $y=6$ coupe $\mathcal{P}$ en deux points $A$ et $B$. Calculer la longueur $AB$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Somme des abscisses après lecture du sommet`, prompt: r`Une parabole $\mathcal{P}$ d'équation $y=a(x-\alpha)^2+\beta$ a pour sommet $S(-2\,;\,5)$ et passe par le point $A(1\,;\,-4)$. La droite d'équation $y=1$ coupe $\mathcal{P}$ en deux points. Quelle est la somme des abscisses de ces deux points ?`, type: "qcm", options: [r`$-4$`, r`$-2$`, r`$0$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Seuil pour deux points d'intersection`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=3(x-1)^2-2$. Pour quelles valeurs du réel $m$ la droite d'équation $y=m$ coupe-t-elle $\mathcal{P}$ en deux points distincts ?`, type: "qcm", options: [r`$m \ge -2$`, r`$m < -2$`, r`$m = -2$`, r`$m > -2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés générales d'intersection`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=a(x-\alpha)^2+\beta$ avec $a\neq 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Toute droite verticale coupe $\mathcal{P}$ en exactement un point.`, r`La droite d'équation $y=\beta$ est tangente à $\mathcal{P}$ en son sommet.`, r`Si $a>0$ et $h<\beta$, la droite $y=h$ coupe $\mathcal{P}$ en deux points.`, r`La directrice de $\mathcal{P}$ est parallèle à l'axe des ordonnées.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Corde de longueur imposée`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=x^2-4x+6$. Une droite horizontale d'équation $y=h$ coupe $\mathcal{P}$ en deux points $M$ et $N$ tels que $MN=4$. Déterminer la valeur de $h$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Parabole définie par des conditions géométriques`, prompt: r`Une parabole $\mathcal{P}$ d'équation $y=a(x-\alpha)^2+\beta$ passe par les points $A(0\,;\,5)$ et $B(2\,;\,5)$, et son sommet est situé sur l'axe des abscisses. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$a=5$ et $\alpha=1$`, r`$\mathcal{P}\colon y=5(x-1)^2$`, r`$y=20$ coupe $\mathcal{P}$ en $x=-1$ et $x=3$`, r`$y=0$ coupe $\mathcal{P}$ en deux points distincts`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Sommet retrouvé à partir de deux cordes`, prompt: r`Une parabole $\mathcal{P}$ d'équation $y=a(x-\alpha)^2+\beta$ coupe la droite d'équation $y=0$ en deux points d'abscisses $-1$ et $5$, et la droite d'équation $y=-8$ en deux points d'abscisses $1$ et $3$. Quelle est l'ordonnée $\beta$ du sommet de $\mathcal{P}$ ?`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 4 },
    { title: r`Longueur d'une corde en fonction de la hauteur`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=2(x+1)^2-5$. Pour un réel $h>-5$, la droite d'équation $y=h$ coupe $\mathcal{P}$ en deux points $M$ et $N$. Exprimer la longueur $MN$ en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "sqrt(2*h+10)", variable: "h" }, difficulty: 4 },
    { title: r`Aire d'un triangle et hauteur de la corde`, prompt: r`Dans un repère orthonormé, on considère la parabole $\mathcal{P}$ d'équation $y=x^2+2$ et, pour un réel $h>2$, la droite horizontale $\Delta_h$ d'équation $y=h$. Elle coupe $\mathcal{P}$ en deux points $A$ et $B$. Pour quelle valeur de $h$ l'aire du triangle $OAB$, où $O$ est l'origine du repère, est-elle égale à $3$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Triangle rectangle au sommet de la parabole`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=(x-1)^2-2$, de sommet $S$. Pour un réel $h>-2$, la droite d'équation $y=h$ coupe $\mathcal{P}$ en deux points $A$ et $B$. Pour quelle valeur de $h$ le triangle $ASB$ est-il rectangle en $S$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Passage d'un camion sous une voûte parabolique`, prompt: r`La voûte d'un tunnel est modélisée dans un repère orthonormé par la parabole $\mathcal{P}\colon y=-\dfrac{1}{8}(x-6)^2+8$ avec $x\in[-2\,;\,14]$, en mètres ; le sol est la droite $y=0$.
1. Déterminer la largeur au sol du tunnel, distance entre les deux points de $\mathcal{P}$ d'ordonnée $0$.
2. Un camion de largeur $8$ m et de hauteur $H$ m passe centré sur l'axe de symétrie de la voûte. Quelle est la hauteur maximale $H$ qui lui permet de passer ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
    { title: r`Étude complète d'une parabole et de ses cordes`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=-x^2+6x-5$.
1. Montrer que $\mathcal{P}$ a pour sommet $S(3\,;\,4)$ et que $y=4-(x-3)^2$ est une équation de $\mathcal{P}$.
2. Déterminer les abscisses des points d'intersection de $\mathcal{P}$ avec l'axe des abscisses.
3. Pour un réel $h<4$, la droite d'équation $y=h$ coupe $\mathcal{P}$ en deux points $A$ et $B$. Pour quelle valeur de $h$ la longueur $AB$ est-elle égale à $6$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p5-s2": [
    { title: r`Symétrique par rapport à l'axe des abscisses`, prompt: r`Le point $A$ a pour coordonnées $(5\,;\,3)$. Son symétrique $A'$ par rapport à l'axe des abscisses a pour coordonnées :`, type: "qcm", options: [r`$(-5\,;\,3)$`, r`$(5\,;\,-3)$`, r`$(-5\,;\,-3)$`, r`$(3\,;\,5)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Minimum de MA+MB sur l'axe des abscisses`, prompt: r`Soient $A(0\,;\,1)$ et $B(4\,;\,2)$. Pour $M$ décrivant l'axe des abscisses, quelle est la valeur minimale de $MA+MB$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Symétrique par rapport à la droite y égale x`, prompt: r`Le point $A$ a pour coordonnées $(-2\,;\,5)$. Son symétrique $A'$ par rapport à la droite d'équation $y=x$ a pour coordonnées :`, type: "qcm", options: [r`$(5\,;\,-2)$`, r`$(-5\,;\,2)$`, r`$(2\,;\,-5)$`, r`$(-2\,;\,-5)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum de AM au carré sur une parabole`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=x^2$ et $A(0\,;\,1)$. Un point $M$ de $\mathcal{P}$ a pour coordonnées $(t\,;\,t^2)$ avec $t\in\mathbb{R}$. Quelle est la valeur minimale de $AM^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Position du point M sur l'axe des ordonnées`, prompt: r`Soient $A(1\,;\,1)$ et $B(3\,;\,4)$. On cherche le point $M$ de l'axe des ordonnées qui minimise $MA+MB$. Ses coordonnées sont :`, type: "qcm", options: [r`$(0\,;\,2)$`, r`$\left(0\,;\,\dfrac{7}{4}\right)$`, r`$\left(0\,;\,\dfrac{5}{3}\right)$`, r`$\left(\dfrac{7}{4}\,;\,0\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Propriétés de la méthode du symétrique`, prompt: r`Soient $A$ et $B$ deux points situés du même côté d'une droite $d$, et $A'$ le symétrique de $A$ par rapport à $d$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout point $M$ de $d$, on a $MA=MA'$.`, r`Pour tout point $M$ de $d$, on a $MA+MB\ge A'B$.`, r`Le minimum de $MA+MB$ est atteint en tout point du segment $[A'B]$.`, r`Le minimum de $MA+MB$ pour $M\in d$ vaut $AB$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Minimum sur une droite verticale`, prompt: r`Soient $A(0\,;\,1)$, $B(1\,;\,5)$ et $d$ la droite d'équation $x=2$. Pour $M$ décrivant $d$, quelle est la valeur minimale de $MA+MB$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Expression de AM au carré`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=x^2$ et $A\left(0\,;\,\dfrac{3}{2}\right)$. Pour $M(t\,;\,t^2)\in\mathcal{P}$, donner l'expression développée et réduite de $AM^2$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "t^4-2*t^2+9/4", variable: "t" }, difficulty: 2 },
    { title: r`Minimum de AM au carré avec A sur l'axe des ordonnées`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=x^2$ et $A(0\,;\,3)$. Pour $M(t\,;\,t^2)$ décrivant $\mathcal{P}$, quelle est la valeur minimale de $AM^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2.75 }, difficulty: 3 },
    { title: r`Le piège du domaine de X égal t au carré`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=x^2$ et $A\left(0\,;\,\dfrac{1}{4}\right)$. Pour $M(t\,;\,t^2)\in\mathcal{P}$, quelle est la valeur minimale de $AM^2$ ?`, type: "qcm", options: [r`$\dfrac{1}{16}$`, r`$0$`, r`$-\dfrac{1}{16}$`, r`$\dfrac{1}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minimum sur la droite d'équation y égale moins x`, prompt: r`Soient $A(1\,;\,2)$, $B(2\,;\,2)$ et $\Delta$ la droite d'équation $y=-x$. Pour $M$ décrivant $\Delta$, quelle est la valeur minimale de $MA+MB$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Points de part et d'autre de l'axe des abscisses`, prompt: r`Soient $A(0\,;\,1)$, $B(4\,;\,-3)$ et $M$ un point de l'axe des abscisses. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le minimum de $MA+MB$ est atteint lorsque $M$ est le point d'intersection du segment $[AB]$ avec l'axe des abscisses.`, r`Ce minimum vaut $4\sqrt{2}$.`, r`Le point $M$ qui minimise $MA+MB$ a pour coordonnées $(3\,;\,0)$.`, r`Ce minimum vaut $2\sqrt{5}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Périmètre minimal d'un triangle avec un sommet sur l'axe`, prompt: r`Soient $A\left(0\,;\,\dfrac{3}{2}\right)$ et $B\left(4\,;\,\dfrac{3}{2}\right)$. Pour $M$ décrivant l'axe des abscisses, quel est le périmètre minimal du triangle $AMB$ ?`, type: "qcm", options: [r`$5$`, r`$4$`, r`$9$`, r`$4+2\sqrt{13}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Distance minimale à une parabole en fonction du paramètre a`, prompt: r`Soit $a$ un réel tel que $a\ge \dfrac{1}{2}$. On considère $A(0\,;\,a)$ et $\mathcal{P}$ la parabole d'équation $y=x^2$. La valeur minimale de $AM^2$ pour $M\in\mathcal{P}$ est une fonction de $a$. Donner son expression en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a-1/4", variable: "a" }, difficulty: 4 },
    { title: r`Point d'une parabole le plus proche d'un point de l'axe`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=x^2$ et $A(3\,;\,0)$. Parmi les points $M(t\,;\,t^2)$ de $\mathcal{P}$, quel est celui qui rend la distance $AM$ minimale ? Donner son abscisse.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Point le plus proche d'une parabole pour a inférieur à un demi`, prompt: r`Soit $a$ un réel tel que $a<\dfrac{1}{2}$, $\mathcal{P}$ la parabole d'équation $y=x^2$ et $A(0\,;\,a)$. Vrai ou faux : le point de $\mathcal{P}$ le plus proche de $A$ est l'origine $O(0\,;\,0)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Distance minimale de l'origine à une hyperbole`, prompt: r`Soit $\mathcal{H}$ la courbe d'équation $y=\dfrac{1}{x}$ pour $x>0$ et $O(0\,;\,0)$. Pour $M\left(t\,;\,\dfrac{1}{t}\right)\in\mathcal{H}$, quelle est la valeur minimale de la distance $OM$ ?`, type: "qcm", options: [r`$2$`, r`$1$`, r`$\dfrac{\sqrt{2}}{2}$`, r`$\sqrt{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Étude complète d'une distance minimale paramétrée`, prompt: r`Soit $\mathcal{P}$ la parabole d'équation $y=x^2$. Pour chaque réel $a$, on pose $A(0\,;\,a)$ et on étudie $AM^2$ lorsque $M(t\,;\,t^2)$ décrit $\mathcal{P}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $a\ge \dfrac{1}{2}$, la valeur minimale de $AM^2$ vaut $a-\dfrac{1}{4}$.`, r`Pour $a=\dfrac{1}{4}$, le minimum de $AM^2$ est obtenu pour $t=\pm\dfrac{1}{2}$.`, r`Pour $a=3$, la distance minimale de $A$ à $\mathcal{P}$ vaut $\dfrac{\sqrt{11}}{2}$.`, r`Pour $a=3$, les points de $\mathcal{P}$ qui réalisent ce minimum ont pour abscisse $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Abscisse du point de rebroussement d'un trajet minimal`, prompt: r`Un câble relie le point $A(0\,;\,2)$ à un point $M(x\,;\,0)$ de l'axe des abscisses, puis ce point $M$ au point $B(6\,;\,6)$. Pour quelle valeur de $x$ la longueur totale $MA+MB$ est-elle minimale ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 6 },
    { title: r`Longueur minimale d'un trajet en deux étapes`, prompt: r`Soient $A(0\,;\,1)$ et $B(6\,;\,3)$. Pour $M$ décrivant l'axe des abscisses, quelle est la valeur minimale de la longueur $MA+MB$ ?`, type: "qcm", options: [r`$2\sqrt{10}$`, r`$2\sqrt{13}$`, r`$8$`, r`$4\sqrt{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p5-s3": [
    { title: r`Distance minimale d'un point mobile sur un axe`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,3)$ et, pour tout réel $t$, le point $M(t\,;\,0)$. Quelle est la valeur minimale de la distance $AM$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Reconnaître un cercle par son équation`, prompt: r`Dans un repère orthonormé, l'ensemble des points $M(x\,;\,y)$ tels que $(x-2)^2+(y+1)^2=9$ est :`, type: "qcm", options: [r`le cercle de centre $(-2\,;\,1)$ et de rayon $3$`, r`le cercle de centre $(2\,;\,-1)$ et de rayon $9$`, r`le cercle de centre $(2\,;\,-1)$ et de rayon $3$`, r`la droite passant par le point de coordonnées $(2\,;\,-1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Carré d'une distance en fonction du paramètre`, prompt: r`Dans un repère orthonormé, on pose $B(1\,;\,0)$ et $M(t\,;\,2t)$ où $t$ est un réel. Exprimer $MB^2$ en fonction de $t$, sous forme développée.`, type: "expression", answer: { type: "expression", expected: "5*t^2-2*t+1", variable: "t" }, difficulty: 1 },
    { title: r`Comparer une distance à 3 en élevant au carré`, prompt: r`Vrai ou faux : pour savoir si la distance $AM$ dépasse $3$, il suffit de savoir si $AM^2$ dépasse $9$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Minimum du carré d'une distance entre deux points mobiles`, prompt: r`Dans un repère orthonormé, on considère $M(t\,;\,0)$ et $N(3\,;\,t+1)$ pour $t \in \mathbb{R}$. Quelle est la valeur minimale de $MN^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Méthode de résolution d'un problème de distance minimale`, prompt: r`Pour déterminer la distance minimale entre un point mobile $M$ et un point fixe $A$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Paramétrer $M$ par un réel $t$.`, r`Étudier le trinôme $AM^2$ plutôt que $AM$.`, r`Accepter la valeur de $t$ qui annule la dérivée sans vérifier l'intervalle.`, r`Élever au carré sans vérifier les signes.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Carré de la distance à l'origine d'un point d'une droite`, prompt: r`Dans un repère orthonormé, $M$ est le point de la droite d'équation $y=2-x$ d'abscisse $t$. Exprimer $OM^2$ en fonction de $t$, sous forme développée.`, type: "expression", answer: { type: "expression", expected: "2*t^2-4*t+4", variable: "t" }, difficulty: 2 },
    { title: r`Identifier l'ensemble des points équidistants de deux points`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$ et $B(3\,;\,4)$. L'ensemble des points $M(x\,;\,y)$ tels que $MA = MB$ est :`, type: "qcm", options: [r`la droite d'équation $x+y-5=0$`, r`le cercle de diamètre $[AB]$`, r`la droite d'équation $x+y+5=0$`, r`le milieu du segment $[AB]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Minimum d'une distance avec contrainte de carré`, prompt: r`Dans un repère orthonormé, on donne $O(0\,;\,0)$ et, pour tout réel $t$, le point $M(t^2+1\,;\,2)$. Quelle est la valeur minimale du carré de la distance $OM$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Un minimum atteint hors de l'intervalle autorisé`, prompt: r`Vrai ou faux : le minimum sur $\mathbb{R}$ de la fonction $f(t) = 2t^4 + 8t^2 + 1$ est atteint pour $t = -2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Distance de l'origine à une droite dépendant d'un paramètre`, prompt: r`Pour tout réel $m$, on note $d_m$ la droite d'équation $mx-y+3m=0$. La distance de $O$ à $d_m$ est $D(m) = \dfrac{3\lvert m\rvert}{\sqrt{m^2+1}}$. Que peut-on dire de cette distance quand $m$ décrit $\mathbb{R}$ ?`, type: "qcm", options: [r`Elle admet un maximum égal à $3$, atteint pour $m = 3$.`, r`Elle reste strictement inférieure à $3$ et s'en approche d'aussi près que l'on veut quand $\lvert m\rvert$ devient grand.`, r`Elle est constante égale à $3$ pour tout réel $m$ non nul.`, r`Elle admet un maximum égal à $3$, atteint lorsque $m$ tend vers l'infini.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Pièges de la mise au carré et cas dégénéré`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $b=0$, l'équation $(x-a)^2 = 2b(y-b/2)$ décrit encore une parabole.`, r`Élever au carré des quantités de signes inconnus peut créer des solutions parasites.`, r`Pour $b \neq 0$, $(x-a)^2 = 2b(y-b/2)$ équivaut à $MF = \lvert y \rvert$ avec $F(a\,;\,b)$.`, r`Un minimum peut être atteint à une borne de l'intervalle sans que la dérivée s'y annule.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Distance minimale d'un point d'une droite à un point fixe`, prompt: r`Dans un repère orthonormé, on donne $A(2\,;\,1)$ et $\Delta$ la droite d'équation $y = x$. Pour tout réel $t$, le point $M(t\,;\,t)$ appartient à $\Delta$. Quelle est la valeur minimale de $AM^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Lieu des points équidistants d'un foyer et de l'axe des abscisses`, prompt: r`Dans un repère orthonormé, on donne $F(1\,;\,2)$. Soit $\mathcal{E}$ l'ensemble des points $M(x\,;\,y)$ tels que $MF = \lvert y \rvert$. Montrer que $\mathcal{E}$ a pour équation $(x-1)^2 = 4(y-1)$, puis exprimer $y$ en fonction de $x$, sous forme développée.`, type: "expression", answer: { type: "expression", expected: "x^2/4-x/2+5/4", variable: "x" }, difficulty: 4 },
    { title: r`Minimum d'une fonction bicarrée`, prompt: r`Pour tout réel $t$, on pose $f(t) = (t^2-3)^2 + (t^2-1)^2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Le minimum de $f$ sur $\mathbb{R}$ vaut $2$ et est atteint pour $t = \sqrt{2}$ seulement.`, r`Le minimum de $f$ sur $\mathbb{R}$ vaut $2$ et est atteint pour $t = \sqrt{2}$ ou $t = -\sqrt{2}$.`, r`Le minimum de $f$ sur $\mathbb{R}$ vaut $10$ et est atteint pour $t = 0$.`, r`La fonction $f$ n'admet pas de minimum sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Étude d'un trinôme sur un intervalle contraint`, prompt: r`Soit $g$ la fonction définie sur $[0\,;\,+\infty[$ par $g(X) = X^2+2X-3$. Pour tout réel $t$, on pose $h(t) = g(t^2)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le minimum de $g$ sur $[0\,;\,+\infty[$ est $-4$.`, r`Le minimum de $g$ sur $[0\,;\,+\infty[$ est $-3$, atteint en $X=0$.`, r`La fonction $g$ est croissante sur $[0\,;\,+\infty[$.`, r`Le minimum de $h$ sur $\mathbb{R}$ est $-4$, atteint pour $t=-1$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Distance minimale d'un point de la parabole à un point fixe`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,1)$ et, pour tout réel $t$, le point $M(t\,;\,t^2)$ de la parabole d'équation $y = x^2$. Quelle est la valeur minimale de $AM^2$ et pour quelle(s) valeur(s) de $t$ est-elle atteinte ?`, type: "qcm", options: [r`$1$, atteint pour $t = 0$`, r`$\dfrac{1}{2}$, atteint pour $t = \dfrac{1}{2}$`, r`$0$, atteint pour $t = 1$`, r`$\dfrac{3}{4}$, atteint pour $t = \dfrac{1}{\sqrt{2}}$ et $t = -\dfrac{1}{\sqrt{2}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Minimum de la somme de deux carrés de distances`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,2)$, $B(4\,;\,0)$ et, pour tout réel $t$, le point $M(t\,;\,t)$. Quelle est la valeur minimale de $MA^2 + MB^2$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 5 },
    { title: r`Longueur minimale d'un segment joignant l'origine à l'hypoténuse`, prompt: r`Dans un repère orthonormé, on considère les points $O(0\,;\,0)$, $B(3\,;\,0)$ et $C(0\,;\,4)$. Pour tout réel $t \in [0\,;\,1]$, on pose $M(3-3t\,;\,4t)$, de sorte que $M$ décrit le segment $[BC]$. Quelle est la valeur minimale de la longueur $OM$ ?`, type: "numeric", answer: { type: "numeric", value: 2.4 }, difficulty: 6 },
    { title: r`Maximum de la distance de l'origine à une famille de droites`, prompt: r`Pour tout réel $m$, on note $d_m$ la droite d'équation $mx-y+2m+1=0$. La distance de $O$ à $d_m$ est $D(m) = \dfrac{\lvert 2m+1\rvert}{\sqrt{m^2+1}}$. Que peut-on dire de la fonction $D$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Elle admet un maximum égal à $\sqrt{5}$, atteint pour $m = 2$.`, r`Elle admet un maximum égal à $5$, atteint pour $m = 2$.`, r`Elle est majorée par $2$, borne jamais atteinte.`, r`Elle admet un maximum égal à $\sqrt{5}$, atteint pour $m = -\dfrac{1}{2}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p6-s0": [
    { title: r`Vecteur normal d'une droite par ses coefficients`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $3x-2y+5=0$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$\binom{-2}{3}$`, r`$\binom{3}{-2}$`, r`$\binom{2}{3}$`, r`$\binom{-3}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coordonnée d'un vecteur directeur`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $5x-2y+1=0$. Le vecteur $\vec{u}\binom{2}{k}$ est un vecteur directeur de $d$. Déterminer $k$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Droite d'équation $4x-5=0$ : horizontale ou verticale ?`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $4x-5=0$. Cette droite est-elle horizontale ou verticale ? Répondre par « horizontale » ou par « verticale ».`, type: "short", answer: { type: "short", accepted: ["verticale"] }, difficulty: 1 },
    { title: r`Équation cartésienne par un point et un vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $d$ passe par le point $A(2\,;\,-1)$ et admet le vecteur $\vec{n}\binom{3}{4}$ pour vecteur normal. Son équation cartésienne s'écrit $3x+4y+c=0$. Déterminer $c$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Vecteur normal d'une droite donnée en forme réduite`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation réduite $y=\dfrac{2}{3}x-1$. Quel vecteur est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$\binom{3}{-2}$`, r`$\binom{2}{3}$`, r`$\binom{2}{-3}$`, r`$\binom{3}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine d'une droite en forme cartésienne`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $6x-4y+5=0$. Quelle est l'ordonnée à l'origine de $d$, c'est-à-dire l'ordonnée de son point d'intersection avec l'axe des ordonnées ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 2 },
    { title: r`Reconnaître plusieurs vecteurs normaux à une droite`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $4x-3y+7=0$. Parmi les vecteurs suivants, lesquels sont des vecteurs normaux à $d$ ?`, type: "multi", options: [r`$\binom{-8}{6}$`, r`$\binom{3}{4}$`, r`$\binom{4}{-3}$`, r`$\binom{12}{9}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Deux équations cartésiennes pour une même droite ?`, prompt: r`Dans un repère orthonormé, deux droites ont pour équations cartésiennes $2x-5y+3=0$ et $-6x+15y-9=0$. Ces deux équations définissent-elles la même droite ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Équation réduite d'une parallèle passant par un point`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $2x-y+4=0$ et $A$ est le point de coordonnées $(1\,;\,-2)$. La droite $\Delta$ est parallèle à $d$ et passe par $A$. Donner l'équation réduite de $\Delta$ sous la forme $y=mx+p$.`, type: "expression", answer: { type: "expression", expected: "2*x-4", variable: "x" }, difficulty: 3 },
    { title: r`Ordonnée à l'origine d'une droite définie par un vecteur normal`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,4)$, $B(3\,;\,0)$ et $C(-1\,;\,2)$. La droite $d$ passe par $A$ et admet le vecteur $\overrightarrow{BC}$ pour vecteur normal. Quelle est l'ordonnée à l'origine de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Passer de l'équation cartésienne à l'équation réduite`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $5x-2y+7=0$. Quelle est l'équation réduite de $d$ ?`, type: "qcm", options: [r`$y=-\dfrac{5}{2}x+\dfrac{7}{2}$`, r`$y=\dfrac{5}{2}x-7$`, r`$y=\dfrac{2}{5}x+\dfrac{7}{5}$`, r`$y=\dfrac{5}{2}x+\dfrac{7}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés d'une droite définie par deux points`, prompt: r`Dans un repère orthonormé, on considère les points $A(2\,;\,-1)$ et $B(4\,;\,5)$, et la droite $d=(AB)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le vecteur $\binom{3}{-1}$ est un vecteur normal à $d$.`, r`Le vecteur $\binom{-1}{3}$ est un vecteur directeur de $d$.`, r`Une équation cartésienne de $d$ est $3x-y-7=0$.`, r`Le point $C(0\,;\,7)$ appartient à $d$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Équation de la hauteur d'un triangle`, prompt: r`Dans un repère orthonormé, on considère les points $A(-2\,;\,1)$, $B(1\,;\,3)$ et $C(4\,;\,-1)$. Quelle est une équation cartésienne de la hauteur issue de $A$ dans le triangle $ABC$ ?`, type: "qcm", options: [r`$3x-4y+10=0$`, r`$3x-4y+2=0$`, r`$4x+3y+5=0$`, r`$3x-4y-10=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Ordonnée du point d'intersection avec l'axe des ordonnées`, prompt: r`Dans un repère orthonormé, $d$ est la droite d'équation $2x-3y+6=0$ et $A$ est le point de coordonnées $(4\,;\,1)$. La droite $\Delta$ passe par $A$ et est perpendiculaire à $d$. Elle coupe l'axe des ordonnées au point $P$. Quelle est l'ordonnée de $P$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Équation réduite d'une perpendiculaire`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation cartésienne $x-2y+3=0$ et $A$ est le point de coordonnées $(1\,;\,3)$. La droite $\Delta$ passe par $A$ et est perpendiculaire à $d$. Donner l'équation réduite de $\Delta$ sous la forme $y=mx+p$.`, type: "expression", answer: { type: "expression", expected: "-2*x+5", variable: "x" }, difficulty: 4 },
    { title: r`Paramètre pour une droite parallèle à l'axe des ordonnées`, prompt: r`Dans un repère orthonormé, $m$ désigne un réel et $d_m$ la droite d'équation $(m-1)x+(m+2)y-3=0$. Pour quelle valeur de $m$ la droite $d_m$ est-elle parallèle à l'axe des ordonnées ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Point commun à une famille de droites`, prompt: r`Dans un repère orthonormé, pour tout réel $m$, on considère la droite $d_m$ d'équation $mx+(m-1)y+3=0$. Toutes les droites $d_m$ passent par un même point $A$. Quelle est l'ordonnée de $A$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Paramètre pour qu'une droite soit perpendiculaire à $(AB)$`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,-1)$ et $B(3\,;\,4)$. Pour tout réel $m$, la droite $d_m$ a pour équation $(2m-1)x+(m+3)y+2=0$. Pour quelle valeur de $m$ la droite $d_m$ est-elle perpendiculaire à la droite $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.375 }, difficulty: 5 },
    { title: r`Hauteur, côté et médiatrice d'un triangle`, prompt: r`Dans un repère orthonormé, on considère les points $A(-1\,;\,2)$, $B(3\,;\,0)$ et $C(2\,;\,5)$, et $I$ le milieu de $[AB]$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La hauteur issue de $C$ a pour équation $2x-y+1=0$.`, r`La droite $(AB)$ a pour équation $x+2y-3=0$.`, r`La médiatrice de $[AB]$ a pour équation $2x-y-1=0$.`, r`Le point $I(1\,;\,1)$ appartient à la hauteur issue de $C$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Projeté orthogonal et intersection de deux droites`, prompt: r`Dans un repère orthonormé, $d$ est la droite d'équation $3x+4y-12=0$ et $A$ est le point de coordonnées $(6\,;\,1)$. La droite $\Delta$ passe par $A$ et est perpendiculaire à $d$ ; elle coupe $d$ au point $H$. Quelle est l'ordonnée de $H$ ?`, type: "numeric", answer: { type: "numeric", value: -0.6 }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p6-s1": [
    { title: r`Position relative de deux droites`, prompt: r`Dans un repère du plan, on considère les droites $d\colon 2x+3y-1=0$ et $d'\colon 4x+6y+5=0$. Quelle est leur position relative ?`, type: "qcm", options: [r`sécantes et perpendiculaires`, r`confondues`, r`strictement parallèles`, r`sécantes`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Paramètre pour des droites parallèles`, prompt: r`Dans un repère du plan, on considère les droites $d\colon 3x+ky-1=0$ et $d'\colon 2x+5y+3=0$, où $k$ est un réel. Déterminer la valeur de $k$ pour laquelle $d$ et $d'$ sont parallèles.`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 1 },
    { title: r`Deux droites sont-elles perpendiculaires ?`, prompt: r`Vrai ou faux : dans un repère orthonormé, les droites $d\colon 5x-2y+1=0$ et $d'\colon 3x+4y-7=0$ sont perpendiculaires. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Ordonnée du point d'intersection`, prompt: r`Dans un repère du plan, les droites $d\colon x+y-3=0$ et $d'\colon 2x-y=0$ sont sécantes. Calculer l'ordonnée de leur point d'intersection.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Distance entre deux droites parallèles`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon 3x+4y-5=0$ et $d'\colon 6x+8y+12=0$. Calculer la distance entre $d$ et $d'$.`, type: "numeric", answer: { type: "numeric", value: 2.2 }, difficulty: 2 },
    { title: r`Reconnaître une droite confondue`, prompt: r`Dans un repère du plan, on considère la droite $d\colon 2x-3y+4=0$. Parmi les droites suivantes, laquelle est confondue avec $d$ ?`, type: "qcm", options: [r`$4x-6y+8=0$`, r`$4x-6y+2=0$`, r`$-2x+3y+4=0$`, r`$3x+2y-4=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Perpendicularité, direction et intersection`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon 3x+2y-1=0$ et $d'\colon 4x-6y+5=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les droites $d$ et $d'$ sont parallèles.`, r`$d$ et $d'$ sont perpendiculaires.`, r`$\vec{u}(3\,;\,2)$ dirige $d'$.`, r`$d$ et $d'$ se coupent sur l'axe des ordonnées.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine d'une parallèle`, prompt: r`Dans un repère orthonormé, on considère la droite $d\colon 2x-3y+1=0$ et le point $A(3\,;\,1)$. La droite $\Delta$ est parallèle à $d$ et passe par $A$. Calculer l'ordonnée à l'origine de $\Delta$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Affirmations sur deux droites perpendiculaires`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon x+2y-4=0$ et $d'\colon 2x-y+1=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d$ et $d'$ sont perpendiculaires.`, r`Le point $O(0\,;\,0)$ appartient à $d$.`, r`Leur point d'intersection est $\left(\dfrac{2}{5}\,;\,\dfrac{9}{5}\right)$.`, r`La parallèle à $d'$ passant par $O$ a pour équation $2x+y=0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Distance avec une droite en forme réduite`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon y=\dfrac{3}{4}x+1$ et $d'\colon 6x-8y+5=0$. Calculer la distance entre $d$ et $d'$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 3 },
    { title: r`Valeurs du paramètre pour des droites parallèles`, prompt: r`Soit $m$ un réel. On considère les droites $d_m\colon (m-2)x+3y-1=0$ et $d'\colon 2x+(m-1)y+4=0$. Pour quelles valeurs de $m$ les droites $d_m$ et $d'$ sont-elles parallèles ?`, type: "qcm", options: [r`$m=-4$ ou $m=-1$`, r`$m=4$ ou $m=-1$`, r`$m=4$ uniquement`, r`$m=4$ ou $m=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Distance entre deux parallèles en fonction de m`, prompt: r`Soit $m$ un réel positif. On considère les droites $d_m\colon 3x+4y-m=0$ et $d'\colon 3x+4y+2=0$. Exprimer la distance entre $d_m$ et $d'$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "(m+2)/5", variable: "m" }, difficulty: 3 },
    { title: r`Point fixe d'une famille de droites`, prompt: r`Soit $m$ un réel. On considère la droite $d_m\colon (m+2)x+(2m-3)y-m-9=0$. Toutes les droites $d_m$ passent par un même point fixe $A$. Calculer l'ordonnée de $A$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Nature d'un triangle et perpendicularité`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,1)$, $B(4\,;\,2)$ et $C(2\,;\,-2)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le triangle $ABC$ est rectangle en $A$.`, r`Le triangle $ABC$ est isocèle en $B$.`, r`On a $AB=AC=\sqrt{10}$.`, r`Les droites $(AB)$ et $(BC)$ sont perpendiculaires.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Deux distances égales à trois`, prompt: r`Soit $m$ un réel. On considère les droites $d_m\colon 3x+4y+m=0$ et $d'\colon 3x+4y-5=0$. Il existe deux valeurs de $m$ pour lesquelles la distance entre $d_m$ et $d'$ est égale à $3$. Calculer la somme de ces deux valeurs.`, type: "numeric", answer: { type: "numeric", value: -10 }, difficulty: 4 },
    { title: r`Position relative et distance entre deux droites`, prompt: r`Dans un repère orthonormé, on considère les points $A(0\,;\,4)$, $B(4\,;\,2)$ et la droite $d\colon x+2y-3=0$. Que peut-on dire de la droite $(AB)$ et de la droite $d$ ?`, type: "qcm", options: [r`Elles sont perpendiculaires.`, r`Elles sont confondues.`, r`Elles sont sécantes au point de coordonnées $(1\,;\,1)$.`, r`Elles sont strictement parallèles et distantes de $\sqrt{5}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Famille de droites perpendiculaires`, prompt: r`Soit $m$ un réel. On considère les droites $d_m\colon mx+2y-4=0$ et $\Delta_m\colon 2x-my+1=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Il existe un réel $m$ tel que $d_m$ et $\Delta_m$ soient parallèles.`, r`Pour tout réel $m$, $d_m$ et $\Delta_m$ sont perpendiculaires.`, r`Les droites $d_m$ et $\Delta_m$ sont confondues pour $m=2$.`, r`Toutes les droites $d_m$ passent par $A(0\,;\,2)$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 5 },
    { title: r`Trois droites concourantes`, prompt: r`Dans un repère orthonormé, on considère les droites $d_1\colon x+y-2=0$, $d_2\colon 2x-y+1=0$ et $d_3\colon mx+3y-4=0$, où $m$ est un réel. Les trois droites sont concourantes en un même point. Calculer $m$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Carré et distance entre côtés opposés`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,1)$, $B(5\,;\,2)$, $C(4\,;\,6)$ et $D(0\,;\,5)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(AB)$ et $(CD)$ sont parallèles.`, r`$(AB)$ et $(BC)$ sont perpendiculaires.`, r`La distance entre $(AB)$ et $(CD)$ vaut $17$.`, r`$ABCD$ est un rectangle non carré.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Synthèse sur trois droites`, prompt: r`Dans un repère orthonormé, on considère les droites $d\colon 2x-3y+1=0$, $d'\colon 4x-6y+9=0$ et $\Delta\colon 3x+2y-5=0$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Les droites $d$ et $d'$ sont perpendiculaires.`, r`Les droites $d$ et $d'$ sont confondues.`, r`La distance entre $d$ et $d'$ est égale à $\dfrac{4\sqrt{13}}{13}$.`, r`$\Delta$ est perpendiculaire à $d$ et à $d'$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p6-s2": [
    { title: r`Projeté orthogonal sur une droite horizontale`, prompt: r`Dans un repère orthonormé du plan, on considère le point $M(5\,;\,-2)$ et la droite $d$ d'équation $y=3$. Soit $H$ le projeté orthogonal de $M$ sur $d$. Quelle est la distance $MH$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Projeté orthogonal sur une droite verticale`, prompt: r`Dans un repère orthonormé, on considère le point $M(2\,;\,1)$ et la droite $d$ d'équation $x=4$. Quelles sont les coordonnées du projeté orthogonal $H$ de $M$ sur $d$ ?`, type: "qcm", options: [r`$(2\,;\,4)$`, r`$(4\,;\,1)$`, r`$(4\,;\,2)$`, r`$(1\,;\,4)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Paramètre t du projeté orthogonal`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x+4y-5=0$, de vecteur normal $\vec{n}(3\,;\,4)$, et le point $M(1\,;\,2)$. Le projeté orthogonal $H$ de $M$ sur $d$ s'écrit $H=M+t\vec{n}$. Quelle est la valeur de $t$ ?`, type: "numeric", answer: { type: "numeric", value: -0.24 }, difficulty: 1 },
    { title: r`Point de la droite le plus proche`, prompt: r`Dans un repère orthonormé, $M$ est un point et $d$ une droite. Vrai ou faux : le projeté orthogonal de $M$ sur $d$ est le point de $d$ le plus proche de $M$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Abscisse du projeté orthogonal par la formule`, prompt: r`Dans un repère orthonormé, on considère le point $M(-1\,;\,4)$ et la droite $d$ d'équation $2x-y+3=0$. Soit $H$ le projeté orthogonal de $M$ sur $d$. Quelle est l'abscisse de $H$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Coordonnées du projeté orthogonal`, prompt: r`Dans un repère orthonormé, on considère le point $M(3\,;\,1)$ et la droite $d$ d'équation $x+2y-4=0$. Quelles sont les coordonnées du projeté orthogonal $H$ de $M$ sur $d$ ?`, type: "qcm", options: [r`$\left(\dfrac{14}{5}\,;\,\dfrac{3}{5}\right)$`, r`$\left(\dfrac{16}{5}\,;\,\dfrac{7}{5}\right)$`, r`$\left(\dfrac{13}{5}\,;\,\dfrac{4}{5}\right)$`, r`$(4\,;\,3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Abscisse du projeté d'un point mobile de l'axe des abscisses`, prompt: r`Pour tout réel $m$, on considère le point $M(m\,;\,0)$ et $H$ son projeté orthogonal sur la droite $d$ d'équation $x+y-2=0$. L'abscisse de $H$ est une fonction affine de $m$. Donner son expression en fonction de $m$, en utilisant la lettre $x$ comme variable.`, type: "expression", answer: { type: "expression", expected: "x/2+1", variable: "x" }, difficulty: 2 },
    { title: r`Équation de la perpendiculaire passant par un point`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $2x-3y+5=0$ et le point $M(-1\,;\,4)$. La droite $\Delta$ perpendiculaire à $d$ passant par $M$ admet une équation de la forme $3x+2y+c=0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 2 },
    { title: r`Analyser un projeté orthogonal`, prompt: r`Dans un repère orthonormé, on considère le point $M(2\,;\,-1)$ et la droite $d$ d'équation $x+y-3=0$. Soit $H$ le projeté orthogonal de $M$ sur $d$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$H(3\,;\,0)$`, r`$\overrightarrow{MH}(1\,;\,1)$`, r`$MH = 2$`, r`La droite $(MH)$ a pour équation $x-y-3=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Distance d'un point à une droite`, prompt: r`Dans un repère orthonormé, on considère le point $M(0\,;\,3)$ et la droite $d$ d'équation $4x-3y+1=0$. Soit $H$ le projeté orthogonal de $M$ sur $d$. Quelle est la distance $MH$ ?`, type: "qcm", options: [r`$\dfrac{8}{25}$`, r`$\dfrac{8}{7}$`, r`$\dfrac{8}{5}$`, r`$\dfrac{24}{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Projeté orthogonal sur une droite donnée sous forme réduite`, prompt: r`Dans un repère orthonormé, on considère le point $M(-2\,;\,5)$ et la droite $d$ d'équation $y=2x+1$. Soit $H$ le projeté orthogonal de $M$ sur $d$. Quelle est l'ordonnée de $H$ ?`, type: "numeric", answer: { type: "numeric", value: 3.4 }, difficulty: 3 },
    { title: r`Reconnaître les coordonnées du projeté orthogonal`, prompt: r`Dans un repère orthonormé, on considère le point $M(4\,;\,1)$ et la droite $d$ d'équation $x-2y+3=0$. Quelles sont les coordonnées du projeté orthogonal $H$ de $M$ sur $d$ ?`, type: "qcm", options: [r`$(5\,;\,-1)$`, r`$\left(\dfrac{21}{5}\,;\,\dfrac{3}{5}\right)$`, r`$(3\,;\,3)$`, r`$(3\,;\,-1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Un projeté orthogonal indépendant du paramètre`, prompt: r`Pour tout réel $m$, on pose $M_m(m\,;\,2m)$ et on note $H_m$ le projeté orthogonal de $M_m$ sur la droite $d$ d'équation $x+2y-10=0$. Le point $H_m$ ne dépend pas de $m$. Quel est ce point ?`, type: "qcm", options: [r`$(2\,;\,4)$`, r`$(4\,;\,2)$`, r`$(0\,;\,5)$`, r`$(5\,;\,0)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Distance minimale à l'origine`, prompt: r`Dans un repère orthonormé, $d$ est la droite d'équation $y=x+1$. Pour tout réel $t$, $M_t$ est le point de $d$ d'abscisse $t$. La distance $OM_t$ est minimale lorsque $t$ vaut :`, type: "qcm", options: [r`$-1$`, r`$0$`, r`$\dfrac{1}{2}$`, r`$-\dfrac{1}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Retrouver l'ordonnée pour un projeté imposé`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $x-2y+1=0$ et le point $M(3\,;\,m)$, où $m$ est un réel. On veut que le point $H(1\,;\,1)$ soit le projeté orthogonal de $M$ sur $d$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Ordonnée du projeté orthogonal d'un point mobile`, prompt: r`Pour tout réel $m$, on considère le point $M_m(m\,;\,-m)$ et $H_m$ son projeté orthogonal sur la droite $d$ d'équation $x-2y+3=0$. L'ordonnée de $H_m$ est une fonction affine de $m$. Donner son expression en utilisant la lettre $x$ comme variable.`, type: "expression", answer: { type: "expression", expected: "(x+6)/5", variable: "x" }, difficulty: 4 },
    { title: r`Distance minimale d'un point à une droite`, prompt: r`Dans un repère orthonormé, on considère le point $A(1\,;\,-2)$ et la droite $d$ d'équation $3x+4y-10=0$. Soit $M$ un point quelconque de $d$. Quelle est la valeur minimale de $AM^2$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Minimiser une somme de carrés de distances`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$, $B(3\,;\,-2)$ et la droite $d$ d'équation $y=x+1$. Pour tout réel $t$, on note $M$ le point de $d$ d'abscisse $t$. Pour quelle valeur de $t$ la somme $MA^2+MB^2$ est-elle minimale ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Aire d'un triangle et projeté orthogonal`, prompt: r`Dans un repère orthonormé, on considère les points $A(-1\,;\,2)$, $B(3\,;\,4)$ et $C(2\,;\,-1)$. Soit $H$ le projeté orthogonal de $C$ sur la droite $(AB)$. 1. Déterminer une équation cartésienne de $(AB)$. 2. Calculer la distance $CH$. 3. En déduire l'aire du triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
    { title: r`Symétrique d'un point par rapport à une droite`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $x+y-4=0$ et le point $A(1\,;\,1)$. On note $H$ le projeté orthogonal de $A$ sur $d$, et $A'$ le point tel que $H$ soit le milieu du segment $[AA']$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$H(2\,;\,2)$`, r`$A'(2\,;\,2)$`, r`$AA' = 2\sqrt{2}$`, r`Pour tout point $N$ de $d$, $NA = NA'$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p6-s3": [
    { title: r`Distance d'un point à une droite en équation cartésienne`, prompt: r`Dans un repère orthonormé, on considère le point $A(2\,;\,-1)$ et la droite $d$ d'équation $3x-4y+5=0$. La distance du point $A$ à la droite $d$ est égale à :`, type: "qcm", options: [r`$\dfrac{7}{5}$`, r`$3$`, r`$\dfrac{3}{5}$`, r`$15$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Distance d'un point à une droite donnée par son équation réduite`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $y=\dfrac{3}{4}x-2$ et le point $M$ a pour coordonnées $(1\,;\,2)$. Calculer la distance du point $M$ à la droite $d$.`, type: "numeric", answer: { type: "numeric", value: 2.6 }, difficulty: 1 },
    { title: r`Appartenance d'un point à une droite`, prompt: r`Le point $A(3\,;\,-1)$ appartient-il à la droite $d$ d'équation $2x+5y-1=0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Aire d'un triangle à partir de la distance à sa base`, prompt: r`Dans un repère orthonormé, on donne les points $A(0\,;\,0)$, $B(4\,;\,0)$ et $C(1\,;\,3)$. En utilisant $\mathcal{A}=\dfrac{1}{2}\times AB\times d(C,(AB))$, calculer l'aire du triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Droites situées à une distance donnée d'un point`, prompt: r`Dans un repère orthonormé, on considère le point $A(1\,;\,1)$. Parmi les droites suivantes, lesquelles sont situées à la distance exactement égale à $2$ du point $A$ ?`, type: "multi", options: [r`$d_1\colon 3x+4y-17=0$`, r`$d_2\colon 4x+3y-9=0$`, r`$d_3\colon 3x+4y+3=0$`, r`$d_4\colon x+y-4=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Distance entre deux droites parallèles`, prompt: r`Dans un repère orthonormé, on considère les droites $d_1\colon 3x+4y-5=0$ et $d_2\colon 3x+4y+15=0$. Calculer la distance entre ces deux droites parallèles.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Rayon d'un cercle tangent à une droite`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ de centre $\Omega(2\,;\,-1)$ et de rayon $r>0$ est tangent à la droite $d$ d'équation $4x-3y+5=0$. La valeur de $r$ est :`, type: "qcm", options: [r`$\dfrac{16}{25}$`, r`$2$`, r`$\dfrac{16}{5}$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Longueur portée par le projeté orthogonal`, prompt: r`Dans un repère orthonormé, on considère le point $A(3\,;\,1)$ et la droite $d$ d'équation $4x-3y+2=0$. Soit $H$ le projeté orthogonal de $A$ sur $d$. Calculer la longueur $AH$.`, type: "numeric", answer: { type: "numeric", value: 2.2 }, difficulty: 2 },
    { title: r`Paramètre rendant une droite tangente à un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $A(1\,;\,1)$ et de rayon $2$, et la droite $d_m$ d'équation $3x+4y+m=0$ où $m$ est un réel. Pour quelles valeurs de $m$ la droite $d_m$ est-elle tangente à $\mathcal{C}$ ?`, type: "qcm", options: [r`$m=3$ ou $m=-17$`, r`$m=-3$ ou $m=17$`, r`$m=10$ ou $m=-10$`, r`$m=3$ uniquement`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Aire d'un triangle par la distance à l'un de ses côtés`, prompt: r`Dans un repère orthonormé, on donne les points $A(-1\,;\,1)$, $B(3\,;\,2)$ et $C(1\,;\,4)$. Calculer l'aire du triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Coordonnées du projeté orthogonal d'un point sur une droite`, prompt: r`Dans un repère orthonormé, on considère le point $A(2\,;\,3)$ et la droite $d$ d'équation $x+y-3=0$. Le projeté orthogonal $H$ de $A$ sur $d$ a pour coordonnées :`, type: "qcm", options: [r`$(2\,;\,1)$`, r`$(0\,;\,1)$`, r`$(-1\,;\,4)$`, r`$(1\,;\,2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Distance à une droite exprimée en fonction d'un paramètre`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x+4y-12=0$ et le point $A_m(0\,;\,m)$ où $m$ est un réel. Exprimer la distance $d(A_m,d)$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "4*abs(m-3)/5", variable: "m" }, difficulty: 3 },
    { title: r`Tangence d'un cercle et point de contact`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}$ de centre $\Omega(2\,;\,1)$ et de rayon $5$, et la droite $d$ d'équation $3x+4y+15=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le cercle $\mathcal{C}$ coupe la droite $d$ en deux points distincts.`, r`Le cercle $\mathcal{C}$ est tangent à la droite $d$.`, r`Le point de contact est $H(5\,;\,5)$.`, r`Le point de contact est $H(-1\,;\,-3)$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Parallèle à distance donnée : somme des paramètres`, prompt: r`Dans un repère orthonormé, on considère la droite $d_1$ d'équation $3x+4y-7=0$ et la droite $d_2$ d'équation $3x+4y+c=0$ où $c$ est un réel. Les droites $d_1$ et $d_2$ sont parallèles et la distance entre elles est égale à $3$. Calculer la somme des valeurs possibles de $c$.`, type: "numeric", answer: { type: "numeric", value: -14 }, difficulty: 4 },
    { title: r`Aire d'un triangle dont un sommet est mobile`, prompt: r`Dans un repère orthonormé, on donne les points $A(1\,;\,2)$ et $B(4\,;\,6)$, et le point $M(t\,;\,0)$ où $t$ est un réel. Exprimer l'aire du triangle $AMB$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "abs(2*t+1)", variable: "t" }, difficulty: 4 },
    { title: r`Paramètre pour une distance égale à un`, prompt: r`Dans un repère orthonormé, on considère le point $A(1\,;\,0)$ et la droite $d_k$ d'équation $kx+y-2=0$ où $k$ est un réel. La distance du point $A$ à la droite $d_k$ est égale à $1$. La valeur de $k$ est :`, type: "qcm", options: [r`$\dfrac{3}{4}$`, r`$\dfrac{4}{3}$`, r`$-\dfrac{3}{4}$`, r`$3$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Tangente issue d'un point à un cercle centré à l'origine`, prompt: r`Dans un repère orthonormé, $\mathcal{C}$ est le cercle de centre $O(0\,;\,0)$ et de rayon $6$, et $A$ est le point de coordonnées $(10\,;\,0)$. Une droite passant par $A$, de coefficient directeur $m>0$, est tangente à $\mathcal{C}$. Déterminer la valeur de $m$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 5 },
    { title: r`Abscisses possibles d'un sommet pour une aire donnée`, prompt: r`Dans un repère orthonormé, on donne les points $A(4\,;\,3)$ et $B(-2\,;\,5)$. Le point $M$ appartient à l'axe des abscisses et l'aire du triangle $ABM$ est égale à $6$. Quelles sont les abscisses possibles de $M$ ?`, type: "multi", options: [r`$7$`, r`$19$`, r`$-7$`, r`$13$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Synthèse : hauteur et aire d'un triangle rectangle`, prompt: r`Dans un repère orthonormé, on considère les points $O(0\,;\,0)$, $A(4\,;\,0)$ et $B(0\,;\,3)$. Soit $H$ le projeté orthogonal de $O$ sur la droite $(AB)$. 1. Déterminer une équation cartésienne de $(AB)$. 2. Calculer la distance $OH$. 3. Retrouver $OH$ en calculant l'aire du triangle $OAB$ de deux façons.`, type: "numeric", answer: { type: "numeric", value: 2.4 }, difficulty: 6 },
    { title: r`Synthèse : cercle tangent aux axes et à une droite`, prompt: r`Dans un repère orthonormé, on considère la droite $d$ d'équation $3x+4y-12=0$. Un cercle de centre $I(r\,;\,r)$, avec $r>0$, est tangent aux deux axes du repère et à la droite $d$. Déterminer la plus petite valeur possible de $r$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-geometrie-reperee-p6-s4": [
    { title: r`Constante d'un cercle donné par son centre et son rayon`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $\Omega(2\,;\,-3)$ et pour rayon $4$. Son équation développée s'écrit $x^2+y^2+\alpha x+\beta y+\gamma=0$. Quelle est la valeur de $\gamma$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Reconnaître le centre et le rayon d'un cercle`, prompt: r`Dans un repère orthonormé, l'ensemble d'équation $x^2+y^2-6x+4y-12=0$ est un cercle. Quels sont son centre et son rayon ?`, type: "qcm", options: [r`$\Omega(-3\,;\,2)$ et $r=5$`, r`$\Omega(3\,;\,-2)$ et $r=5$`, r`$\Omega(3\,;\,-2)$ et $r=25$`, r`$\Omega(-3\,;\,2)$ et $r=25$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nature d'un ensemble du second degré`, prompt: r`Dans un repère orthonormé, on considère l'ensemble $\mathcal{E}$ d'équation $x^2+y^2+2x-4y+5=0$. Cet ensemble est-il un cercle, un point ou l'ensemble vide ? Répondre par « cercle », « point » ou « vide ».`, type: "short", answer: { type: "short", accepted: ["point"] }, difficulty: 1 },
    { title: r`Constante de la médiatrice d'un segment`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$ et $B(4\,;\,6)$. La médiatrice de $[AB]$ a pour équation $6x+8y+c=0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -47 }, difficulty: 1 },
    { title: r`Nombre de points d'intersection d'une droite et d'un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}\colon x^2+y^2-4x+2y-20=0$ et la droite $d\colon 3x+4y-10=0$. Combien de points la droite $d$ et le cercle $\mathcal{C}$ ont-ils en commun ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Affirmations sur un cercle et deux droites`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}\colon x^2+y^2-2x+6y-6=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathcal{C}$ a pour centre $\Omega(1\,;\,-3)$ et pour rayon $4$.`, r`Le point $O(0\,;\,0)$ appartient à $\mathcal{C}$.`, r`La droite d'équation $y=1$ coupe $\mathcal{C}$ en deux points.`, r`Le cercle $\mathcal{C}$ coupe l'axe des abscisses en deux points.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Équation réduite d'une médiatrice`, prompt: r`Dans un repère orthonormé, on considère les points $A(-1\,;\,3)$ et $B(3\,;\,1)$. La médiatrice de $[AB]$ a une équation réduite de la forme $y=mx+p$. Donner l'expression de $mx+p$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*x", variable: "x" }, difficulty: 2 },
    { title: r`Distance entre le foyer et la directrice d'une parabole`, prompt: r`Dans un repère orthonormé, la parabole $\mathcal{P}$ a pour équation $y=-\dfrac{1}{4}x^2$. On note $F$ son foyer et $\Delta$ sa directrice. Calculer la distance entre $F$ et $\Delta$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Paramètre pour obtenir un cercle de rayon donné`, prompt: r`Soit $m$ un réel strictement positif. On considère l'ensemble $\mathcal{E}_m$ d'équation $x^2+y^2-2mx+4y+4=0$. Pour quelle valeur de $m$ l'ensemble $\mathcal{E}_m$ est-il un cercle de rayon $3$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Tangence d'une droite à un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}\colon x^2+y^2-4x+6y+4=0$ et la droite $d_m\colon 3x+4y+m=0$, où $m$ est un réel. Pour quelles valeurs de $m$ la droite $d_m$ est-elle tangente à $\mathcal{C}$ ?`, type: "qcm", options: [r`$m=-9$ ou $m=21$`, r`$m=9$ ou $m=-21$`, r`$m=-9$ seulement`, r`$m=21$ seulement`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Cercle défini par une somme de carrés de distances`, prompt: r`Dans le plan, on considère deux points $A$ et $B$ tels que $AB=6$, et $I$ le milieu de $[AB]$. L'ensemble des points $M$ vérifiant $MA^2+MB^2=50$ est un cercle de centre $I$. Calculer son rayon.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Directrice d'une parabole passant par un point`, prompt: r`Dans un repère orthonormé, la parabole $\mathcal{P}$ a pour équation $y=ax^2$ avec $a\neq 0$ et passe par le point $A(2\,;\,3)$. Quelle est l'équation de sa directrice ?`, type: "qcm", options: [r`$y=\dfrac{1}{3}$`, r`$y=-3$`, r`$y=-\dfrac{1}{3}$`, r`$y=3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Étude d'une famille d'ensembles du second degré`, prompt: r`Pour $m$ réel, on considère l'ensemble $\mathcal{E}_m$ d'équation $x^2+y^2+(m-1)x+2y+m+2=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathcal{E}_1$ est vide.`, r`$\mathcal{E}_0$ est un cercle de centre $\left(\dfrac{1}{2}\,;\,-1\right)$.`, r`$\mathcal{E}_7$ est un cercle de rayon $2$.`, r`$\mathcal{E}_m$ est un cercle pour tout réel $m\ge 7$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Rayon d'une famille de cercles en fonction du paramètre`, prompt: r`Pour $m$ réel, on considère l'ensemble $\mathcal{E}_m$ d'équation $x^2+y^2-2mx+4y+m+4=0$. Pour $m<0$ ou $m>1$, $\mathcal{E}_m$ est un cercle. Donner l'expression de son rayon en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "sqrt(m^2-m)", variable: "m" }, difficulty: 4 },
    { title: r`Rayon d'un cercle défini par une somme de carrés`, prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,2)$ et $B(5\,;\,-4)$. L'ensemble des points $M$ tels que $MA^2+MB^2=76$ est un cercle. Calculer son rayon.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Position relative d'une droite et d'un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}\colon x^2+y^2-6x+2y-6=0$ et la droite $d\colon 4x+3y-7=0$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La droite $d$ est tangente à $\mathcal{C}$.`, r`La droite $d$ ne coupe pas $\mathcal{C}$.`, r`La droite $d$ coupe $\mathcal{C}$ en deux points et $d(\Omega\,;\,d)=\dfrac{2}{5}$.`, r`La droite $d$ coupe $\mathcal{C}$ en deux points et $d(\Omega\,;\,d)=\dfrac{8}{5}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Famille de cercles de rayon constant`, prompt: r`Pour $m$ réel, on considère l'ensemble $\mathcal{E}_m$ d'équation $x^2+y^2-2mx+4my+5m^2-5=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $m$, $\mathcal{E}_m$ est un cercle de rayon $\sqrt{5}$.`, r`Le centre de $\mathcal{E}_m$ décrit la droite $y=2x$.`, r`$\mathcal{E}_0$ passe par l'origine.`, r`$\mathcal{E}_m$ passe par $A(1\,;\,1)$ pour exactement deux valeurs de $m$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 5 },
    { title: r`Longueur d'une corde d'un cercle`, prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2+y^2-2x+4y-20=0$. La droite $d\colon 3x+4y-10=0$ coupe $\mathcal{C}$ en deux points $P$ et $Q$. Calculer la longueur $PQ$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Synthèse : cercle, médiatrice et somme de carrés`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}\colon x^2+y^2-4x+2y-4=0$ et les points $A$ et $B$ d'intersection de $\mathcal{C}$ avec la droite $y=-1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathcal{C}$ a pour centre $(2\,;\,-1)$ et pour rayon $3$.`, r`La médiatrice de $[AB]$ a pour équation $x=2$.`, r`Pour tout $M\in\mathcal{C}$, $MA^2+MB^2=36$.`, r`La médiatrice de $[AB]$ a pour équation $y=-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Position relative d'une droite à paramètre et d'un cercle`, prompt: r`Dans un repère orthonormé, on considère le cercle $\mathcal{C}\colon x^2+y^2-2x+4y-11=0$ et la droite $d_m\colon 3x-4y+m=0$, où $m$ est un réel. Pour quelles valeurs de $m$ la droite $d_m$ n'a-t-elle aucun point commun avec $\mathcal{C}$ ?`, type: "qcm", options: [r`$m\in\,]-31\,;\,9[$`, r`$m=-31$ ou $m=9$`, r`$m>9$ seulement`, r`$m<-31$ ou $m>9$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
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
  "1re-geometrie-reperee-p1-s0": [
    r`**Étape 1 — Appliquer la caractérisation du vecteur normal.**
Un vecteur non nul $\vec{n}$ est normal à $d$ si, et seulement si, $\vec{n}\cdot\vec{u}=0$, où $\vec{u}\binom{2}{5}$ dirige $d$.

**Étape 2 — Tester les quatre propositions.**
A : $\binom{-5}{2}\cdot\binom{2}{5}=-5\times2+2\times5=0$.
B : $5\times2+2\times5=20\neq0$.
C : $2\times2+5\times5=29\neq0$.
D : $2\times2+(-5)\times5=-21\neq0$.

**Étape 3 — Conclure.**
Seul le vecteur $\binom{-5}{2}$ est non nul et orthogonal à $\vec{u}$ : c'est un vecteur normal à $d$.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{-5}{2}$ ».`,
    r`**Étape 1 — Traduire la condition de normalité.**
$\vec{n}\binom{k}{6}$ est normal à $d$, de vecteur directeur $\vec{u}\binom{3}{-4}$, si et seulement si $\vec{n}\cdot\vec{u}=0$.

**Étape 2 — Calculer le produit scalaire.**
$$\vec{n}\cdot\vec{u}=k\times3+6\times(-4)=3k-24.$$
La condition d'orthogonalité devient $3k-24=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $3k=24$, donc $k=8$. Vérification : $8\times3+6\times(-4)=24-24=0$ et le vecteur $\vec{n}\binom{8}{6}$ est bien non nul.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Déterminer un vecteur directeur de $(AB)$.**
$$\overrightarrow{AB}\binom{x_B-x_A}{y_B-y_A}=\binom{4-1}{5-2}=\binom{3}{3}.$$
Ce vecteur non nul dirige la droite $(AB)$.

**Étape 2 — Calculer le produit scalaire avec $\vec{n}$.**
$$\vec{n}\cdot\overrightarrow{AB}=1\times3+(-1)\times3=3-3=0.$$
Le vecteur $\vec{n}\binom{1}{-1}$ est non nul et orthogonal à un vecteur directeur de $(AB)$.

**Étape 3 — Conclure.**
Il est donc orthogonal à tous les vecteurs directeurs de $(AB)$ : c'est un vecteur normal à la droite $(AB)$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Rappeler le critère.**
Un vecteur $\vec{n}\binom{x}{y}$ non nul est normal à $d$, de vecteur directeur $\vec{u}\binom{2}{-3}$, si et seulement si $\vec{n}\cdot\vec{u}=2x-3y=0$.

**Étape 2 — Tester chaque vecteur.**
A : $2\times3-3\times2=6-6=0$, normal.
B : $2\times(-3)-3\times(-2)=-6+6=0$, normal.
C : $2\times4-3\times(-6)=8+18=26\neq0$, pas normal (c'est un multiple de $\vec{u}$).
D : $2\times(-6)-3\times(-4)=-12+12=0$, normal.

**Étape 3 — Conclure.**
Les vecteurs des propositions A, B et D sont les seuls à être orthogonaux à $\vec{u}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{3}{2}$ », la proposition B : « $\binom{-3}{-2}$ » et la proposition D : « $\binom{-6}{-4}$ ».`,
    r`**Étape 1 — Calculer un vecteur directeur de $(AB)$.**
$$\overrightarrow{AB}\binom{2-(-1)}{-1-3}=\binom{3}{-4}.$$

**Étape 2 — Construire un vecteur normal.**
Pour $\vec{u}\binom{\alpha}{\beta}=\binom{3}{-4}$, le vecteur $\binom{-\beta}{\alpha}=\binom{4}{3}$ est normal, car $4\times3+3\times(-4)=12-12=0$.

**Étape 3 — Éliminer les autres propositions.**
A : $\binom{3}{4}\cdot\binom{3}{-4}=9-16=-7\neq0$. B : $\binom{-4}{3}\cdot\binom{3}{-4}=-12-12=-24\neq0$. D : $\binom{3}{-4}$ est colinéaire à $\vec{u}$, donc directeur et non normal ($9+16=25\neq0$). Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{4}{3}$ ».`,
    r`**Étape 1 — Utiliser l'orthogonalité.**
$\vec{u}\binom{k}{4}$ est un vecteur directeur de $d$ et $\vec{n}\binom{2}{-3}$ est un vecteur normal à $d$ : tout vecteur directeur de $d$ est donc orthogonal à $\vec{n}$.

**Étape 2 — Calculer le produit scalaire.**
$$\vec{u}\cdot\vec{n}=k\times2+4\times(-3)=2k-12.$$
La condition $\vec{u}\cdot\vec{n}=0$ donne $2k-12=0$.

**Étape 3 — Résoudre et vérifier.**
Ainsi $2k=12$, soit $k=6$. Vérification : $\binom{6}{4}\cdot\binom{2}{-3}=12-12=0$, et $\vec{u}\binom{6}{4}$ est bien non nul.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la définition.**
Dire que $\vec{n}$ est un vecteur normal à $d$ signifie que $\vec{n}$ est non nul et orthogonal à un vecteur directeur $\vec{u}$ de $d$.

**Étape 2 — Étudier le vecteur $-5\vec{n}$.**
Comme $\vec{n}\neq\vec{0}$ et $-5\neq0$, le vecteur $-5\vec{n}$ est non nul. De plus,
$$(-5\vec{n})\cdot\vec{u}=-5(\vec{n}\cdot\vec{u})=-5\times0=0.$$
Il est donc orthogonal à $\vec{u}$.

**Étape 3 — Conclure.**
$-5\vec{n}$ est un multiple non nul de $\vec{n}$ : il est orthogonal à tous les vecteurs directeurs de $d$, donc normal à $d$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Construire un vecteur normal de référence.**
Pour $\vec{u}\binom{-1}{4}$, le vecteur $\vec{v}\binom{-4}{-1}$ vérifie $\vec{v}\cdot\vec{u}=4-4=0$ : il est normal à $d$.

**Étape 2 — Tester A, B et C.**
A est vraie par ce calcul. B : $\binom{8}{2}\cdot\binom{-1}{4}=-8+8=0$, donc $\binom{8}{2}$ est normal : B est fausse. C : $\binom{4}{1}\cdot\binom{-1}{4}=0$, donc C est vraie.

**Étape 3 — La direction normale.**
Tous les vecteurs normaux à $d$ sont les multiples non nuls de $\vec{v}$ : la direction normale est unique, donc D est vraie.

> **Conclusion.** Bonnes réponses : proposition A : « Le vecteur $\binom{-4}{-1}$ est normal à $d$. », proposition C : « Le vecteur $\binom{4}{1}$ est normal à $d$. » et proposition D : « La direction normale à $d$ est unique. ».`,
    r`**Étape 1 — Calculer $\overrightarrow{AB}$.**
$$\overrightarrow{AB}\binom{-1-2}{2-(-1)}=\binom{-3}{3}.$$

**Étape 2 — Chercher un vecteur normal.**
Un vecteur $\vec{n}\binom{x}{y}$ est normal à $(AB)$ si et seulement si $-3x+3y=0$, soit $y=x$. Les vecteurs normaux sont donc les multiples non nuls de $\binom{1}{1}$.

**Étape 3 — Tester les propositions.**
A : $-3\times1+3\times(-1)=-6\neq0$. B : $-3\times1+3\times1=0$, convient. C : $-3\times(-1)+3\times1=6\neq0$. D : $-3\times3+3\times1=-6\neq0$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom{1}{1}$ ».`,
    r`**Étape 1 — Identifier un vecteur normal à la médiatrice.**
La médiatrice de $[AB]$ est perpendiculaire à $(AB)$. Donc $\overrightarrow{AB}\binom{2-0}{5-1}=\binom{2}{4}$ est un vecteur normal à cette médiatrice.

**Étape 2 — Utiliser l'unicité de la direction normale.**
Les vecteurs normaux à la médiatrice sont les multiples non nuls de $\binom{2}{4}$, donc de $\binom{1}{2}$. Ainsi $\binom{k}{6}=\lambda\binom{1}{2}$ pour un certain $\lambda\neq0$.

**Étape 3 — Résoudre et vérifier.**
La deuxième coordonnée donne $2\lambda=6$, soit $\lambda=3$, puis $k=3\times1=3$. Vérification : $\binom{3}{6}=3\binom{1}{2}$ est bien normal à la médiatrice.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Traduire la condition de normalité.**
Notons $\vec{n}\binom{a}{4}$ le vecteur normal cherché. Il est normal à $d$, de vecteur directeur $\vec{u}\binom{2}{x}$, si et seulement si $\vec{n}\cdot\vec{u}=0$.

**Étape 2 — Écrire l'équation.**
$$\vec{n}\cdot\vec{u}=a\times2+4\times x=2a+4x.$$
La condition devient $2a+4x=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $2a=-4x$, donc $a=-2x$. Vérification : $\binom{-2x}{4}\cdot\binom{2}{x}=-4x+4x=0$ pour tout réel $x$.

> **Conclusion.** L'abscisse cherchée est $\boxed{-2*x}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Soit $\vec{n}$ un vecteur normal commun à deux droites distinctes $d$ et $d'$. Alors $\vec{n}\neq\vec{0}$ et $\vec{n}$ est orthogonal à tout vecteur directeur de $d$ comme de $d'$.

**Étape 2 — Utiliser l'unicité de la direction normale.**
Les vecteurs normaux à $d$ sont les multiples non nuls d'un vecteur $\vec{v}$ fixé. Comme $\vec{n}$ est aussi normal à $d'$, la direction normale de $d'$ est la même que celle de $d$.

**Étape 3 — Conclure sur les droites.**
Deux droites ayant la même direction normale sont toutes deux perpendiculaires à cette direction : elles ont donc la même direction et sont parallèles.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer un vecteur directeur de $(BC)$.**
$$\overrightarrow{BC}\binom{4-2}{0-3}=\binom{2}{-3}.$$

**Étape 2 — Tester l'orthogonalité de chaque vecteur.**
A : $\binom{2}{-3}\cdot\binom{2}{-3}=4+9=13\neq0$ (c'est $\overrightarrow{BC}$, directeur).
B : $\binom{3}{-2}\cdot\binom{2}{-3}=6+6=12\neq0$.
C : $\binom{-2}{3}\cdot\binom{2}{-3}=-4-9=-13\neq0$.
D : $\binom{3}{2}\cdot\binom{2}{-3}=6-6=0$.

**Étape 3 — Conclure.**
Seul le vecteur $\binom{3}{2}$ est non nul et orthogonal à $\overrightarrow{BC}$ : c'est un vecteur normal à $(BC)$. On remarque que $\binom{3}{2}=\overrightarrow{AB}$, donc $(AB)\perp(BC)$.

> **Conclusion.** La bonne réponse est la proposition D : « $\binom{3}{2}$ ».`,
    r`**Étape 1 — Un vecteur normal de référence.**
Pour $\vec{u}\binom{3}{-1}$, $\binom{1}{3}$ vérifie $3-3=0$ : il est normal à $d$.

**Étape 2 — Tester A, B et C.**
A est vraie par ce calcul. B : $\binom{-6}{-2}\cdot\binom{3}{-1}=-16\neq0$, donc B est fausse. C : $\binom{2}{6}=2\binom{1}{3}$ est un multiple non nul de $\binom{1}{3}$, donc normal : C est vraie.

**Étape 3 — Examiner D.**
Une droite perpendiculaire à $d$ a un vecteur directeur orthogonal à $\vec{u}$, donc normal à $d$ : c'est un multiple non nul de $\binom{1}{3}$, qui dirige donc cette droite. D est vraie.

> **Conclusion.** Bonnes réponses : proposition A : « Le vecteur $\binom{1}{3}$ est normal à $d$. », proposition C : « Le vecteur $\binom{2}{6}$ est normal à $d$. » et proposition D : « Toute droite perpendiculaire à $d$ admet $\binom{1}{3}$ comme vecteur directeur. ».`,
    r`**Étape 1 — Écrire la condition d'orthogonalité.**
$\vec{n}\binom{3}{m}$ est normal à $d$, de vecteur directeur $\vec{u}\binom{m+1}{2}$, si et seulement si $\vec{n}\cdot\vec{u}=0$.

**Étape 2 — Calculer le produit scalaire.**
$$\vec{n}\cdot\vec{u}=3(m+1)+2m=3m+3+2m=5m+3.$$
La condition devient $5m+3=0$.

**Étape 3 — Résoudre et vérifier.**
On trouve $5m=-3$, donc $m=-\dfrac{3}{5}=-0.6$. Pour cette valeur, $\vec{u}\binom{0.4}{2}$ et $\vec{n}\binom{3}{-0.6}$ sont non nuls et $3\times0.4+2\times(-0.6)=1.2-1.2=0$. La solution convient.

> **Conclusion.** La valeur cherchée est $\boxed{-0.6}$.`,
    r`**Étape 1 — Exprimer un vecteur directeur de $(AB)$.**
$$\overrightarrow{AB}\binom{4-1}{x-2}=\binom{3}{x-2}.$$
Ce vecteur est non nul, car son abscisse vaut $3$.

**Étape 2 — Écrire la condition de normalité.**
Soit $\vec{n}\binom{a}{3}$ le vecteur normal dont on cherche l'abscisse $a$. On doit avoir $\vec{n}\cdot\overrightarrow{AB}=0$, soit
$$3a+3(x-2)=0.$$

**Étape 3 — Résoudre et vérifier.**
En divisant par $3$ : $a+x-2=0$, donc $a=2-x$. Vérification : $3(2-x)+3(x-2)=6-3x+3x-6=0$ pour tout réel $x$.

> **Conclusion.** L'abscisse cherchée est $\boxed{2-x}$.`,
    r`**Étape 1 — Interpréter le vecteur normal.**
On a $\overrightarrow{AC}\binom{3-(-2)}{0-1}=\binom{5}{-1}$. Comme $d$ passe par $B$ et que $\overrightarrow{AC}$ est normal à $d$, on a $d\perp(AC)$ et $B\in d$.

**Étape 2 — Reconnaître la hauteur issue de $B$.**
La hauteur issue de $B$ dans le triangle $ABC$ est la droite passant par $B$ et perpendiculaire à $(AC)$ : c'est donc $d$, et la proposition B est vraie.

**Étape 3 — Éliminer les autres propositions.**
A : $BA^2=3^2+3^2=18$ et $BC^2=2^2+(-4)^2=20$ : $B$ n'est pas équidistant de $A$ et $C$, donc $d$ n'est pas la médiatrice de $[AC]$. C : $d\perp(AC)$, donc $d$ n'est pas parallèle à $(AC)$. D : $\overrightarrow{AB}\binom{3}{3}$ et $\binom{1}{5}$ dirige $d$ ; $3\times1+3\times5=18\neq0$, donc $d\perp(AB)$ est faux.

> **Conclusion.** La bonne réponse est la proposition B : « $d$ est la hauteur issue de $B$ dans le triangle $ABC$. ».`,
    r`**Étape 1 — Rappeler ce qu'est un vecteur normal.**
Un vecteur normal à $d$ est un vecteur non nul orthogonal à un vecteur directeur de $d$. La condition « non nul » fait partie de la définition.

**Étape 2 — Chercher un contre-exemple.**
Soit $\vec{n}$ un vecteur normal à $d$. Le vecteur nul $\vec{0}$ vérifie $\vec{0}=0\times\vec{n}$ : il est donc colinéaire à $\vec{n}$. Pourtant $\vec{0}$ n'est pas un vecteur normal à $d$, car il est exclu par la définition.

**Étape 3 — Conclure.**
L'affirmation « tout vecteur colinéaire à $\vec{n}$ est normal à $d$ » est donc fausse : seuls les multiples non nuls de $\vec{n}$ le sont.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Traduire « rectangle en $A$ ».**
Le triangle $ABC$ est rectangle en $A$ si et seulement si les droites $(AB)$ et $(AC)$ sont perpendiculaires, c'est-à-dire $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$.

**Étape 2 — Calculer les coordonnées des vecteurs.**
$$\overrightarrow{AB}\binom{4-1}{0-(-2)}=\binom{3}{2},\qquad \overrightarrow{AC}\binom{0-1}{y-(-2)}=\binom{-1}{y+2}.$$

**Étape 3 — Résoudre l'équation.**
$$3\times(-1)+2(y+2)=0 \iff -3+2y+4=0 \iff 2y+1=0,$$
donc $y=-\dfrac{1}{2}=-0.5$. Vérification : $\binom{3}{2}\cdot\binom{-1}{1.5}=-3+3=0$ : $\overrightarrow{AB}$ est normal à $(AC)$ et le triangle est bien rectangle en $A$.

> **Conclusion.** On obtient $\boxed{-0.5}$.`,
    r`**Étape 1 — Traduire la perpendicularité.**
La droite $(AB)$ est perpendiculaire à $d$, de vecteur directeur $\vec{u}\binom{1}{x}$, si et seulement si $\overrightarrow{AB}$ est un vecteur normal à $d$, donc $\overrightarrow{AB}\cdot\vec{u}=0$.

**Étape 2 — Calculer le produit scalaire.**
$$\overrightarrow{AB}\binom{5-2}{y-3}=\binom{3}{y-3},\qquad \overrightarrow{AB}\cdot\vec{u}=3\times1+(y-3)x=3+x(y-3).$$
La condition est donc $3+x(y-3)=0$.

**Étape 3 — Isoler $y$ et vérifier.**
Comme $x\neq0$ : $x(y-3)=-3$, puis $y-3=-\dfrac{3}{x}$, donc $y=3-\dfrac{3}{x}$. Vérification pour $x=2$ : $y=3-1.5=1.5$ et $3+2\times(1.5-3)=3-3=0$.

> **Conclusion.** On obtient $\boxed{3-3/x}$.`,
  ],
  "1re-geometrie-reperee-p1-s1": [
    r`**Étape 1 — Remplacer $x$ et $y$ par les coordonnées de $A$.**
On calcule $3x_A - 2y_A + 1 = 3 \times 1 - 2 \times 2 + 1 = 3 - 4 + 1 = 0$.

**Étape 2 — Interpréter.**
Un point appartient à $d$ si et seulement si ses coordonnées vérifient l'équation de $d$. Ici l'égalité obtenue est vraie.

**Étape 3 — Répondre.**
Comme $3x_A - 2y_A + 1 = 0$, le point $A$ est bien sur la droite $d$.

> **Conclusion.** La réponse est « oui » : le point $A(1\,;\,2)$ appartient à la droite $d$.`,
    r`**Étape 1 — Lire le vecteur normal dans l'équation.**
Une droite d'équation $ax+by+c=0$, avec $(a\,;\,b)\neq(0\,;\,0)$, admet $\vec{n}\binom{a}{b}$ pour vecteur normal. Ici $a=5$ et $b=-2$, donc $\vec{n}\binom{5}{-2}$ est normal à $d$.

**Étape 2 — Écarter les autres propositions.**
B donne $\binom{2}{5}$, vecteur directeur, et A donne $\binom{-2}{5}$, qui n'est pas normal. Pour D, $\binom{5}{2}\cdot\binom{2}{5}=10+10=20\neq 0$ : ce n'est pas un vecteur normal.

**Étape 3 — Vérifier.**
$\binom{5}{-2}\cdot\binom{2}{5}=5\times 2+(-2)\times 5=0$.

> **Conclusion.** La bonne réponse est la proposition C : « $\vec{n}\binom{5}{-2}$ ».`,
    r`**Étape 1 — Traduire l'appartenance de $A$ à $d$.**
Le point $A(3\,;\,-1)$ appartient à $d$, donc ses coordonnées vérifient l'équation :
$$2\times 3 + (-1) + c = 0 \iff 6 - 1 + c = 0.$$

**Étape 2 — Résoudre puis vérifier.**
On obtient $c = -5$, donc $d : 2x + y - 5 = 0$. La formule du cours donne aussi $c = -ax_A - by_A = -2\times 3 - 1\times(-1) = -6 + 1 = -5$. Les deux méthodes concordent.

> **Conclusion.** La valeur cherchée est $c = \boxed{-5}$.`,
    r`**Étape 1 — Appliquer la condition d'orthogonalité.**
Un point $M(x\,;\,y)$ appartient à $d$ si et seulement si $\vec{n}\cdot\overrightarrow{AM}=0$, soit $1(x-1)+2(y-4)=0$.

**Étape 2 — Développer et réduire.**
$$(x-1)+2(y-4)=x-1+2y-8=x+2y-9.$$ Donc $d : x+2y-9=0$. On vérifie avec $A(1\,;\,4)$ : $1+2\times 4-9=0$.

**Étape 3 — Éliminer les autres propositions.**
B donne $1+8+9=18\neq 0$ pour $A$ ; C a pour vecteur normal $\binom{2}{1}$ et non $\binom{1}{2}$ ; D donne $1+8-7=2\neq 0$ pour $A$.

> **Conclusion.** La bonne réponse est la proposition A : « $x + 2y - 9 = 0$ ».`,
    r`**Étape 1 — Écrire la condition d'appartenance.**
Le point $A(2\,;\,a)$ appartient à $d$ si et seulement si $2x_A - 3y_A + 5 = 0$, c'est-à-dire $2\times 2 - 3a + 5 = 0$.

**Étape 2 — Résoudre l'équation.**
On a $4 - 3a + 5 = 0$, soit $9 - 3a = 0$, donc $3a = 9$ et $a = 3$.

**Étape 3 — Vérifier.**
Pour $a = 3$, le point $A(2\,;\,3)$ donne $2\times 2 - 3\times 3 + 5 = 4 - 9 + 5 = 0$ : il appartient bien à $d$.

> **Conclusion.** La valeur cherchée est $a = \boxed{3}$.`,
    r`**Étape 1 — Lire vecteurs normal et directeur.**
Pour $3x-4y+2=0$, on a $a=3$ et $b=-4$ : $\vec{n}\binom{3}{-4}$ est normal (A vraie) et $\vec{u}\binom{-b}{a}=\binom{4}{3}$ est directeur (B vraie).

**Étape 2 — Tester le point $A(2\,;\,1)$.**
$3\times 2 - 4\times 1 + 2 = 6 - 4 + 2 = 4 \neq 0$, donc $A \notin d$ : C est fausse.

**Étape 3 — Reconnaître une équation équivalente.**
En multipliant $3x-4y+2=0$ par $2$, on obtient $6x-8y+4=0$, qui définit la même droite : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\vec{n}\binom{3}{-4}$ est un vecteur normal à $d$. », B : « $\vec{u}\binom{4}{3}$ est un vecteur directeur de $d$. » et D : « $6x - 8y + 4 = 0$ est une équation cartésienne de $d$. ».`,
    r`**Étape 1 — Trouver un vecteur normal.**
Le vecteur $\vec{u}\binom{1}{3}$ est directeur de $d$. Un vecteur normal $\vec{n}\binom{a}{b}$ vérifie $a+3b=0$ ; on choisit $\vec{n}\binom{3}{-1}$ car $3\times 1+(-1)\times 3=0$.

**Étape 2 — Écrire une équation cartésienne.**
$M(x\,;\,y)\in d \iff 3(x-1)-(y+2)=0 \iff 3x-3-y-2=0 \iff 3x-y-5=0$.

**Étape 3 — Isoler $y$.**
De $3x-y-5=0$ on tire $y=3x-5$. Vérification : pour $x=1$, on retrouve $y=-2$, l'ordonnée de $A$.

> **Conclusion.** L'ordonnée est donnée par $y = \boxed{3x-5}$.`,
    r`**Étape 1 — Identifier les vecteurs normaux.**
Pour $d : 2x+3y-6=0$, un vecteur normal est $\vec{n}\binom{2}{3}$. Pour $d' : 4x+6y+1=0$, un vecteur normal est $\vec{n}'\binom{4}{6}$.

**Étape 2 — Comparer les vecteurs normaux.**
On remarque $\vec{n}' = 2\vec{n}$ : les vecteurs normaux sont colinéaires, donc les droites $d$ et $d'$ sont parallèles.

**Étape 3 — Vérifier qu'elles ne sont pas confondues.**
En multipliant l'équation de $d$ par $2$, on obtient $4x+6y-12=0$, différent de $4x+6y+1=0$ : $d$ et $d'$ sont strictement parallèles.

> **Conclusion.** La réponse est « oui » : les droites $d$ et $d'$ sont parallèles.`,
    r`**Étape 1 — Exprimer $y$ en fonction de $x$ dans $d'$.**
L'équation $x+y-3=0$ donne $y = 3 - x$.

**Étape 2 — Substituer dans l'équation de $d$.**
$$3x - 2(3-x) + 4 = 0 \iff 3x - 6 + 2x + 4 = 0 \iff 5x - 2 = 0 \iff x = \frac{2}{5} = 0.4.$$

**Étape 3 — Vérifier.**
L'ordonnée est $y = 3 - 0.4 = 2.6$. On contrôle : $3\times 0.4 - 2\times 2.6 + 4 = 1.2 - 5.2 + 4 = 0$ et $0.4 + 2.6 - 3 = 0$. Le point $I(0.4\,;\,2.6)$ est bien l'intersection.

> **Conclusion.** L'abscisse du point d'intersection est $\boxed{0.4}$.`,
    r`**Étape 1 — Calculer un vecteur directeur de $(AB)$.**
$\overrightarrow{AB}\binom{x_B-x_A}{y_B-y_A} = \binom{3-(-1)}{5-2} = \binom{4}{3}$ est un vecteur directeur de la droite $(AB)$.

**Étape 2 — Construire un vecteur normal.**
Un vecteur $\vec{n}\binom{a}{b}$ est normal à $(AB)$ si $4a + 3b = 0$. Pour $\binom{-3}{4}$ : $4\times(-3) + 3\times 4 = -12 + 12 = 0$. La proposition D convient.

**Étape 3 — Éliminer les autres.**
A donne $4\times 4 + 3\times 3 = 25\neq 0$ ; B donne $12+12=24\neq 0$ ; C donne $-16+12=-4\neq 0$. Aucune de ces propositions n'est un vecteur normal.

> **Conclusion.** La bonne réponse est la proposition D : « $\vec{n}\binom{-3}{4}$ ».`,
    r`**Étape 1 — Tester la proposition A.**
$\overrightarrow{AB}\binom{3}{1}$ et $\vec{n}\binom{-1}{3}$ : $(-1)\times 3+3\times 1=0$, donc $\vec{n}$ est normal à $(AB)$ : A est vraie.

**Étape 2 — Tester B et C.**
$\overrightarrow{AC}\binom{2}{3}$ : $(AC)$ a pour normal $\binom{3}{-2}$, d'où $3(x-1)-2(y-2)=0$, soit $3x-2y+1=0$ : B est vraie. $\overrightarrow{BC}\binom{-1}{2}$ et $\binom{-2}{-1}$ : $(-2)\times(-1)+(-1)\times 2=0$ : C est vraie.

**Étape 3 — Tester D.**
$\overrightarrow{AB}\cdot\overrightarrow{AC}=3\times 2+1\times 3=9\neq 0$, donc $(AB)$ et $(AC)$ ne sont pas perpendiculaires : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite $(AB)$ admet le vecteur $\vec{n}\binom{-1}{3}$ pour vecteur normal. », la proposition B : « La droite $(AC)$ a pour équation cartésienne $3x - 2y + 1 = 0$. » et la proposition C : « La droite $(BC)$ admet le vecteur $\vec{n}\binom{-2}{-1}$ pour vecteur normal. ».`,
    r`**Étape 1 — Calculer le milieu et un vecteur normal.**
Le milieu de $[AB]$ est $I\left(\dfrac{-2+4}{2}\,;\,\dfrac{1+3}{2}\right)=I(1\,;\,2)$. De plus $\overrightarrow{AB}\binom{6}{2}$, donc $\vec{n}\binom{3}{1}$ est un vecteur normal à la médiatrice.

**Étape 2 — Équation de la médiatrice.**
Elle passe par $I(1\,;\,2)$ et admet $\vec{n}\binom{3}{1}$ pour vecteur normal :
$$3(x-1)+1(y-2)=0 \iff 3x+y-5=0.$$

**Étape 3 — Intersection avec l'axe des ordonnées.**
L'axe des ordonnées a pour équation $x=0$. En remplaçant : $3\times 0+y-5=0$, donc $y=5$ et $P(0\,;\,5)$.

> **Conclusion.** L'ordonnée du point $P$ est $\boxed{5}$.`,
    r`**Étape 1 — Traduire la condition « $\vec{v}$ directeur ».**
La droite $d_m$ a pour vecteur normal $\vec{n}\binom{m-1}{2m+1}$. Le vecteur $\vec{v}\binom{3}{-1}$ est directeur de $d_m$ si et seulement si $\vec{n}\cdot\vec{v}=0$.

**Étape 2 — Résoudre.**
$$3(m-1)+(-1)(2m+1)=0 \iff 3m-3-2m-1=0 \iff m-4=0 \iff m=4.$$

**Étape 3 — Vérifier.**
Pour $m=4$, $d_4 : 3x+9y+3=0$, soit $x+3y+1=0$. Un vecteur directeur est $\binom{-3}{1}=-\binom{3}{-1}$, colinéaire à $\vec{v}$ : $d_4$ admet bien $\vec{v}$ pour vecteur directeur.

> **Conclusion.** La valeur cherchée est $m=\boxed{4}$.`,
    r`**Étape 1 — Comparer $d_1$ et $d_2$.**
$\vec{n_1}\binom{2}{3}$ et $\vec{n_2}\binom{6}{9}=3\vec{n_1}$ : les vecteurs normaux sont colinéaires, donc $d_1$ et $d_2$ sont parallèles. De plus $3\times(2x+3y-1)=6x+9y-3\neq 6x+9y+2$ : elles sont strictement parallèles, donc non concourantes.

**Étape 2 — Étudier $d_3$.**
$\vec{n_3}\binom{3}{-2}$. Or $\vec{n_1}\cdot\vec{n_3}=2\times 3+3\times(-2)=6-6=0$ : les vecteurs normaux sont orthogonaux, donc $d_3\perp d_1$ (et aussi $d_3\perp d_2$).

**Étape 3 — Conclure.**
A est faux car $d_3$ n'est pas parallèle à $d_1$ ; C est faux car $d_1$ et $d_2$ ne sont pas sécantes ; D est faux car les trois droites ne passent pas par un même point. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « Les droites $d_1$ et $d_2$ sont parallèles, et $d_3$ est perpendiculaire à $d_1$. ».`,
    r`**Étape 1 — Rappeler la condition.**
L'équation $ax+by+c=0$ définit une droite si et seulement si $(a\,;\,b)\neq(0\,;\,0)$. Ici $a=m-1$ et $b=m^2-1=(m-1)(m+1)$.

**Étape 2 — Chercher les valeurs interdites.**
$a=0$ donne $m=1$, et alors $b=1^2-1=0$ aussi. Pour $m=1$, l'équation devient $0x+0y+3=0$, soit $3=0$ : impossible, ce n'est pas une droite. Pour $m\neq 1$, on a $a\neq 0$, donc l'équation définit bien une droite.

**Étape 3 — Vérifier le cas $m=-1$.**
Pour $m=-1$, on obtient $-2x+3=0$, soit $x=\dfrac{3}{2}$ : c'est une droite verticale, donc $-1$ est autorisé.

> **Conclusion.** La bonne réponse est la proposition C : « tout réel $m$ différent de $1$ ».`,
    r`**Étape 1 — Tester le point $A(-3\,;\,4)$.**
$2\times(-3)+3\times 4-6=-6+12-6=0$, donc $A\in d$ : A est vraie.

**Étape 2 — Comparer avec $4x+6y-1=0$.**
$d$ a pour normal $\binom{2}{3}$ et $d' : 4x+6y-1=0$ a pour normal $\binom{4}{6}=2\binom{2}{3}$ : les normaux sont colinéaires, donc $d\parallel d'$ : B est vraie. D'ailleurs $d$ donne $4x+6y-12=0$, différent de $d'$ : elles ne sont pas confondues.

**Étape 3 — Réfuter C et D.**
Sur l'axe des abscisses, $y=0$ donne $2x-6=0$, soit $x=3$ : le point d'intersection est $E(3\,;\,0)$ et non $E(-3\,;\,0)$ : C est fausse. Enfin $\binom{2}{3}$ est un vecteur normal et non un vecteur directeur : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point $A(-3\,;\,4)$ appartient à $d$. » et la proposition B : « La droite $d$ est parallèle à la droite d'équation $4x + 6y - 1 = 0$. ».`,
    r`**Étape 1 — Altitude issue de $C$.**
$\overrightarrow{AB}\binom{4}{3}$ est normal à cette altitude, qui passe par $C(5\,;\,-1)$ :
$$4(x-5)+3(y+1)=0 \iff 4x+3y-17=0.$$

**Étape 2 — Altitude issue de $B$.**
$\overrightarrow{AC}\binom{6}{-3}$ : on prend le vecteur normal $\binom{2}{-1}$. En passant par $B(3\,;\,5)$ :
$$2(x-3)-(y-5)=0 \iff 2x-y-1=0.$$

**Étape 3 — Résoudre le système.**
$y=2x-1$, donc $4x+3(2x-1)-17=0$, soit $10x-20=0$ : $x=2$ et $y=3$. Ainsi $H(2\,;\,3)$. Les autres propositions donnent le centre de gravité $\left(\dfrac{7}{3}\,;\,2\right)$, le centre du cercle circonscrit $\left(\dfrac{5}{2}\,;\,\dfrac{3}{2}\right)$ ou une erreur de signe.

> **Conclusion.** La bonne réponse est la proposition A : « $H(2\,;\,3)$ ».`,
    r`**Étape 1 — Faire apparaître un point fixe.**
$$(m-1)x+(m+2)y-5m-1 = m(x+y-5)+(-x+2y-1)=0.$$
Cette égalité est vraie pour tout $m$ si et seulement si $x+y-5=0$ et $-x+2y-1=0$.

**Étape 2 — Résoudre le système.**
En additionnant : $3y-6=0$, donc $y=2$, puis $x=5-y=3$. Toutes les droites $d_m$ passent par $F(3\,;\,2)$.

**Étape 3 — Condition de perpendicularité.**
$d_m$ a pour normal $\binom{m-1}{m+2}$ et $\Delta$ a pour normal $\binom{3}{1}$. Les droites sont perpendiculaires si et seulement si ces normaux sont orthogonaux :
$$3(m-1)+(m+2)=0 \iff 4m-1=0 \iff m=\dfrac{1}{4}=0.25.$$

> **Conclusion.** La valeur cherchée est $m=\boxed{0.25}$.`,
    r`**Étape 1 — Équation de $\Delta$.**
$d$ a pour normal $\vec{n}\binom{4}{-3}$ et pour directeur $\binom{3}{4}$, qui est normal à $\Delta$. Celle-ci passe par $A(5\,;\,2)$ :
$$3(x-5)+4(y-2)=0 \iff 3x+4y-23=0.$$

**Étape 2 — Coordonnées de $H$.**
$H$ vérifie $4x-3y+7=0$ et $3x+4y-23=0$. En multipliant la première par $4$ et la seconde par $3$ puis en additionnant : $16x-12y+28=0$ et $9x+12y-69=0$ donnent $25x-41=0$, donc $x=\dfrac{41}{25}=1.64$. Alors $4y=23-3\times\dfrac{41}{25}=\dfrac{452}{25}$, d'où $y=\dfrac{113}{25}=4.52$.

**Étape 3 — Vérifier.**
$4\times\dfrac{41}{25}-3\times\dfrac{113}{25}+7=\dfrac{164-339+175}{25}=0$, donc $H(1.64\,;\,4.52)\in d$.

> **Conclusion.** L'abscisse du projeté orthogonal $H$ est $\boxed{1.64}$.`,
    r`**Étape 1 — Équation de $\Delta$.**
$d : 2x+y-3=0$ a pour normal $\binom{2}{1}$ et pour directeur $\binom{-1}{2}$. La droite $\Delta\perp d$ passant par $A(4\,;\,1)$ admet donc $\binom{-1}{2}$ pour normal :
$$-(x-4)+2(y-1)=0 \iff -x+2y+2=0 \iff x-2y-2=0.$$

**Étape 2 — Coordonnées de $H$.**
$H$ est l'intersection de $d$ et $\Delta$. De $2x+y-3=0$ on tire $y=3-2x$. Alors $x-2(3-2x)-2=0$, soit $5x-8=0$, d'où $x_H=\dfrac{8}{5}=1.6$ et $y_H=3-2\times 1.6=-0.2$. Ainsi $H(1.6\,;\,-0.2)$.

**Étape 3 — Symétrique $A'$.**
$H$ est le milieu de $[AA']$, donc $x_H=\dfrac{x_A+x_{A'}}{2}$ et $x_{A'}=2x_H-x_A=2\times 1.6-4=-0.8$. On obtient $A'(-0.8\,;\,-1.4)$.

> **Conclusion.** L'abscisse de $A'$ est $\boxed{-0.8}$.`,
  ],
  "1re-geometrie-reperee-p1-s2": [
    r`**Étape 1 — Isoler $y$.** Comme $b=-4\neq 0$, on divise par $-4$ :
$$3x-4y+7=0 \iff -4y=-3x-7 \iff y=\dfrac{3}{4}x+\dfrac{7}{4}.$$

**Étape 2 — Lire la pente et l'ordonnée à l'origine.** On a $m=-\dfrac{a}{b}=-\dfrac{3}{-4}=\dfrac{3}{4}$ et $p=-\dfrac{c}{b}=\dfrac{7}{4}$. Pour $x=0$, on obtient $y=\dfrac{7}{4}$.

**Étape 3 — Écarter les distracteurs.** A donne $m=-\dfrac{3}{4}$ (erreur de signe) ; C donne $p=-\dfrac{7}{4}$ (erreur de signe) ; D donne $m=\dfrac{4}{3}$ en inversant $a$ et $b$.

> **Conclusion.** La bonne réponse est la proposition B : $y=\dfrac{3}{4}x+\dfrac{7}{4}$.`,
    r`**Étape 1 — Écrire l'équation réduite.** Comme $b=2\neq 0$, on isole $y$ :
$$5x+2y-3=0 \iff 2y=-5x+3 \iff y=-\dfrac{5}{2}x+\dfrac{3}{2}.$$

**Étape 2 — Identifier la pente.** Le coefficient directeur est $m=-\dfrac{a}{b}=-\dfrac{5}{2}=-2.5$ : c'est le nombre qui multiplie $x$ dans l'équation réduite.

**Étape 3 — Vérifier.** Pour $x=1$, l'équation réduite donne $y=-2.5+1.5=-1$ et l'équation cartésienne donne $5\times 1+2\times(-1)-3=0$, ce qui confirme la pente.

> **Conclusion.** Le coefficient directeur de la droite est $\boxed{-2.5}$.`,
    r`**Étape 1 — Reconnaître une droite verticale.** Ici $b=0$ et $a=3\neq 0$ : l'équation $3x-6=0$ équivaut à $x=2$, qui est une droite verticale. Un vecteur directeur est donc $\binom{0}{1}$.

**Étape 2 — Déterminer un vecteur normal.** La droite étant verticale, un vecteur normal est horizontal : $\vec{n}\binom{1}{0}$. En effet, pour $ax+by+c=0$, le vecteur $(a\,;\,b)=(3\,;\,0)$ est normal, et il est colinéaire à $(1\,;\,0)$.

**Étape 3 — Éliminer les distracteurs.** A est le vecteur directeur $\binom{0}{1}$ ; B confond $b$ et $c$ ; D n'est pas normal car son produit scalaire avec $\binom{0}{1}$ vaut $3\neq 0$.

> **Conclusion.** La bonne réponse est la proposition C : $\binom{1}{0}$.`,
    r`**Étape 1 — Identifier le cas $b=0$.** Dans l'équation $4x+7=0$, on a $b=0$ et $a=4\neq 0$. Elle équivaut à $x=-\dfrac{7}{4}$ : c'est une droite verticale.

**Étape 2 — Conclure sur la pente.** Une droite verticale a pour vecteur directeur $\binom{0}{1}$ et pour vecteur normal $\binom{1}{0}$. Elle ne peut pas s'écrire sous la forme $y=mx+p$, donc elle n'a pas de coefficient directeur.

**Étape 3 — Vérifier.** Tous les points de la droite ont la même abscisse $-\dfrac{7}{4}$ et des ordonnées quelconques : le quotient $\dfrac{\Delta y}{\Delta x}$ n'est jamais défini.

> **Conclusion.** La réponse est « faux » : une droite verticale n'a pas de pente.`,
    r`**Étape 1 — Chasser le dénominateur.** L'équation réduite est $y=-\dfrac{2}{5}x+3$. On multiplie ses deux membres par $5$ :
$$5y=-2x+15.$$

**Étape 2 — Regrouper dans un même membre.** On ajoute $2x-15$ de chaque côté :
$$2x+5y-15=0.$$
En comparant avec $2x+5y+c=0$, on lit $c=-15$.

**Étape 3 — Vérifier.** Pour $x=0$, l'équation réduite donne $y=3$ et $2\times 0+5\times 3-15=0$. Pour $x=5$, elle donne $y=-2+3=1$ et $2\times 5+5\times 1-15=0$.

> **Conclusion.** La valeur cherchée est $\boxed{-15}$.`,
    r`**Étape 1 — Utiliser l'équation réduite.** Pour $y=mx+p$, un vecteur directeur est $\binom{1}{m}$ et un vecteur normal est $\binom{m}{-1}$. Ici $m=3$, donc $\binom{1}{3}$ dirige $(d)$ et $\binom{3}{-1}$ est normal à $(d)$.

**Étape 2 — Retrouver avec l'équation cartésienne.** $y=3x+5$ équivaut à $3x-y+5=0$, de la forme $ax+by+c=0$ avec $a=3$ et $b=-1$ : le vecteur normal est bien $\binom{3}{-1}$.

**Étape 3 — Contrôler et éliminer.** On vérifie $\binom{3}{-1}\cdot\binom{1}{3}=3-3=0$. A est le vecteur directeur ; B inverse les coordonnées ; C a oublié le signe moins.

> **Conclusion.** La bonne réponse est la proposition D : $\binom{3}{-1}$.`,
    r`**Étape 1 — Isoler le terme en $y$.** On a $b=-3\neq 0$ :
$$6x-3y+9=0 \iff -3y=-6x-9.$$

**Étape 2 — Diviser par $-3$.** En divisant chaque terme par $-3$ :
$$y=\dfrac{-6x-9}{-3}=2x+3.$$
On lit $m=-\dfrac{a}{b}=-\dfrac{6}{-3}=2$ et $p=-\dfrac{c}{b}=-\dfrac{9}{-3}=3$.

**Étape 3 — Vérifier.** Pour $x=0$, $y=3$ et $6\times 0-3\times 3+9=0$. Pour $x=1$, $y=5$ et $6-15+9=0$. Les points obtenus appartiennent bien à $(d)$.

> **Conclusion.** L'équation réduite est $\boxed{y=2*x+3}$.`,
    r`**Étape 1 — Traduire l'équation réduite.** $y=-2x+5$ équivaut à $2x+y-5=0$ : A est vraie. La pente est $m=-2$, donc $\binom{1}{-2}$ est un vecteur directeur : B est vraie.

**Étape 2 — Reconnaître le vecteur normal.** Avec $y=mx+p$, un vecteur normal est $\binom{m}{-1}=\binom{-2}{-1}$. Le vecteur $\binom{1}{-2}$ est un vecteur directeur, pas un vecteur normal : C est fausse.

**Étape 3 — Tester le point $A$.** En remplaçant $x$ par $1$ : $-2\times 1+5=3$, donc $A(1\,;\,3)$ appartient à $(d)$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x+y-5=0$ », la proposition B : « Le vecteur $\vec{u}\binom{1}{-2}$ est un vecteur directeur de $(d)$. » et la proposition D : « Le point $A(1\,;\,3)$ appartient à $(d)$. ».`,
    r`**Étape 1 — Écrire la relation d'orthogonalité.** Un point $M(x\,;\,y)$ appartient à $(d)$ si et seulement si $\vec{n}\cdot\overrightarrow{AM}=0$, c'est-à-dire $4(x-2)-1(y-3)=0$.

**Étape 2 — Développer.** On obtient $4x-8-y+3=0$, soit $4x-y-5=0$. En comparant avec $4x-y+c=0$, on trouve $c=-5$.

**Étape 3 — Contrôler avec $A$.** En remplaçant par les coordonnées de $A(2\,;\,3)$ : $4\times 2-3-5=8-3-5=0$. L'égalité est vérifiée.

> **Conclusion.** La valeur cherchée est $\boxed{-5}$.`,
    r`**Étape 1 — Écrire l'équation cartésienne.** Un point $M(x\,;\,y)$ appartient à $(d)$ si et seulement si $3(x+1)+5(y-2)=0$, car $\vec{n}\binom{3}{5}$ est normal à $(d)$.

**Étape 2 — Développer.** On obtient $3x+3+5y-10=0$, soit $3x+5y-7=0$.

**Étape 3 — Isoler $y$.** Comme $5\neq 0$ : $5y=-3x+7$, donc $y=-\dfrac{3}{5}x+\dfrac{7}{5}$. La pente est $-\dfrac{3}{5}$ et l'ordonnée à l'origine vaut $\dfrac{7}{5}$.

**Étape 4 — Vérifier avec $A$.** Pour $x=-1$ : $-\dfrac{3}{5}\times(-1)+\dfrac{7}{5}=\dfrac{10}{5}=2$, ce qui est bien l'ordonnée de $A(-1\,;\,2)$.

> **Conclusion.** L'équation réduite est $\boxed{y=-3/5*x+7/5}$.`,
    r`**Étape 1 — Utiliser la méthode du cours.** Pour obtenir un vecteur normal à partir d'un vecteur directeur $\binom{\alpha}{\beta}$, on échange les coordonnées et on change l'un des signes : $\binom{-\beta}{\alpha}$ ou $\binom{\beta}{-\alpha}$.

**Étape 2 — Appliquer avec $\alpha=-2$ et $\beta=5$.** On obtient $\binom{-5}{-2}$ ou $\binom{5}{2}$. La proposition B convient donc.

**Étape 3 — Vérifier et éliminer.** $\binom{5}{2}\cdot\binom{-2}{5}=-10+10=0$ : B est bien normal. A donne $21\neq 0$ et D donne $-29\neq 0$ ; C est le vecteur directeur lui-même, de produit scalaire $29\neq 0$.

> **Conclusion.** La bonne réponse est la proposition B : $\binom{5}{2}$.`,
    r`**Étape 1 — Équation réduite de $(d)$.** $2x-3y+1=0$ donne $3y=2x+1$, soit $y=\dfrac{2}{3}x+\dfrac{1}{3}$ : la pente est $\dfrac{2}{3}$.

**Étape 2 — Tester chaque droite.** $\Delta_1$ a pour pente $\dfrac{2}{3}$ : elle est parallèle. $\Delta_2$ donne $6y=4x+5$, soit $y=\dfrac{2}{3}x+\dfrac{5}{6}$ : parallèle aussi. $\Delta_3$ a pour pente $\dfrac{3}{2}$, différente de $\dfrac{2}{3}$. $\Delta_4$ est verticale, donc pas parallèle à une droite de pente $\dfrac{2}{3}$.

**Étape 3 — Contrôler par les vecteurs normaux.** $(d)$ a pour normal $\binom{2}{-3}$ et $\Delta_2$ a pour normal $\binom{4}{-6}=2\binom{2}{-3}$, colinéaire : les droites sont bien parallèles.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta_1 : y=\dfrac{2}{3}x-4$ » et la proposition B : « $\Delta_2 : 4x-6y+5=0$ ».`,
    r`**Étape 1 — Vecteur directeur de $(BC)$.** On a $\overrightarrow{BC}(3-4\,;\,4-1)=(-1\,;\,3)$.

**Étape 2 — Vecteur normal de la hauteur.** La hauteur issue de $A$ est perpendiculaire à $(BC)$ : un vecteur directeur de $(BC)$ est donc un vecteur normal de cette hauteur. On peut prendre $\vec{n}\binom{1}{-3}$, colinéaire à $(-1\,;\,3)$.

**Étape 3 — Écrire l'équation.** La hauteur passe par $A(1\,;\,2)$ : $1(x-1)-3(y-2)=0$, soit $x-1-3y+6=0$, donc $x-3y+5=0$. Ainsi $c=5$.

**Étape 4 — Vérifier.** En $A$ : $1-3\times 2+5=0$. Le vecteur $\binom{3}{1}$ dirige la hauteur et $\binom{3}{1}\cdot\binom{-1}{3}=-3+3=0$ : elle est bien perpendiculaire à $(BC)$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Condition pour une droite verticale.** Dans $ax+by+c=0$, si $b=0$ et $a\neq 0$, l'équation devient $x=-\dfrac{c}{a}$ : la droite est verticale. Ici $a=m-1$ et $b=m+4$.

**Étape 2 — Résoudre $b=0$.** $m+4=0$ donne $m=-4$. Vérifions $a$ : pour $m=-4$, $a=-4-1=-5\neq 0$. L'équation est $-5x+2=0$, soit $x=\dfrac{2}{5}$ : droite verticale.

**Étape 3 — Éliminer les autres valeurs.** $m=1$ annule $a$ et donne $5y+2=0$, droite horizontale ; $m=4$ donne $3x+8y+2=0$ ; $m=0$ donne $-x+4y+2=0$ : ces deux droites ne sont pas verticales.

> **Conclusion.** La bonne réponse est la proposition A : $m=-4$.`,
    r`**Étape 1 — Pente de $(AB)$.** Le vecteur $\overrightarrow{AB}(6-2\,;\,3-5)=(4\,;\,-2)$ dirige $(AB)$, donc la pente vaut $m=\dfrac{-2}{4}=-\dfrac{1}{2}$.

**Étape 2 — Calculer l'ordonnée à l'origine.** Comme $A(2\,;\,5)$ appartient à $(AB)$ : $5=-\dfrac{1}{2}\times 2+p$, soit $5=-1+p$, d'où $p=6$. Ainsi $y=-\dfrac{1}{2}x+6$.

**Étape 3 — Vérifier avec $B$.** Pour $x=6$ : $-\dfrac{1}{2}\times 6+6=-3+6=3$, ce qui est l'ordonnée de $B$. Autre méthode : un vecteur normal étant $\binom{1}{2}$, on obtient $(x-2)+2(y-5)=0$, soit $x+2y-12=0$, donc $y=-\dfrac{1}{2}x+6$.

> **Conclusion.** L'équation réduite est $\boxed{y=-1/2*x+6}$.`,
    r`**Étape 1 — Tester le point $A$.** $3\times(-2)-2\times 0+6=-6+6=0$, donc $A(-2\,;\,0)$ appartient à $(d)$ : A est vraie.

**Étape 2 — Obtenir l'équation réduite.** $3x-2y+6=0$ équivaut à $2y=3x+6$, soit $y=\dfrac{3}{2}x+3$ : B est vraie. La pente est $\dfrac{3}{2}$.

**Étape 3 — Lire un vecteur normal.** Pour $ax+by+c=0$, le vecteur $\binom{a}{b}=\binom{3}{-2}$ est normal : C est vraie.

**Étape 4 — Étudier la droite $D$.** $D$ a pour pente $-\dfrac{2}{3}$, différente de $\dfrac{3}{2}$. De plus $\dfrac{3}{2}\times\left(-\dfrac{2}{3}\right)=-1$ : $(d)$ et $D$ sont perpendiculaires, pas parallèles. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite $(d)$ passe par le point $A(-2\,;\,0)$. », la proposition B : « L'équation réduite de $(d)$ est $y=\dfrac{3}{2}x+3$. » et la proposition C : « Le vecteur $\vec{n}\binom{3}{-2}$ est un vecteur normal à $(d)$. ».`,
    r`**Étape 1 — Direction de la perpendiculaire.** La droite $(d)$ a pour vecteur normal $\vec{n}\binom{3}{4}$. La droite $(AH)$ est perpendiculaire à $(d)$, donc $\vec{n}$ est un vecteur directeur de $(AH)$.

**Étape 2 — Paramétrer $(AH)$.** Un point de $(AH)$ s'écrit $H=A+t\vec{n}=(-2+3t\,;\,5+4t)$. Comme $H\in(d)$ :
$$3(-2+3t)+4(5+4t)-10=0 \iff 25t+4=0 \iff t=-\dfrac{4}{25}.$$

**Étape 3 — Calculer $AH$.** On a $\overrightarrow{AH}=-\dfrac{4}{25}\binom{3}{4}=\left(-\dfrac{12}{25}\,;\,-\dfrac{16}{25}\right)$, donc $AH=\sqrt{\dfrac{144+256}{625}}=\sqrt{\dfrac{400}{625}}=\dfrac{20}{25}=\dfrac{4}{5}=0.8$.

**Étape 4 — Contrôler.** La distance de $A$ à $(d)$ vaut $\dfrac{\lvert 3(-2)+4\times 5-10\rvert}{\sqrt{3^2+4^2}}=\dfrac{4}{5}$.

> **Conclusion.** La longueur $AH$ est $\boxed{0.8}$.`,
    r`**Étape 1 — Équation réduite de $(d_m)$.** Si $m\neq 2$, alors $(2-m)y=-(m+1)x+3$, donc la pente de $(d_m)$ est $m'=\dfrac{-(m+1)}{2-m}$.

**Étape 2 — Imposer le parallélisme.** La droite $(D)$ a pour pente $2$. Deux droites de pentes $2$ et $m'$ sont parallèles si et seulement si $m'=2$ :
$$\dfrac{-(m+1)}{2-m}=2 \iff -m-1=4-2m \iff m=5.$$
La valeur $m=5$ est bien différente de $2$, donc ce cas est valable.

**Étape 3 — Vérifier et traiter $m=2$.** Pour $m=2$, $(d_2)$ a pour équation $3x-3=0$, soit $x=1$ : droite verticale, pas parallèle à $(D)$. Pour $m=5$, $(d_5)$ a pour équation $6x-3y-3=0$, soit $y=2x-1$, bien parallèle à $(D)$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Milieu de $[AB]$.** $I\left(\dfrac{-1+3}{2}\,;\,\dfrac{2+4}{2}\right)=(1\,;\,3)$. La médiatrice passe par $I$.

**Étape 2 — Vecteur normal.** $\overrightarrow{AB}(3-(-1)\,;\,4-2)=(4\,;\,2)$, colinéaire à $\binom{2}{1}$. La médiatrice étant perpendiculaire à $[AB]$, ce vecteur est normal à $(d)$.

**Étape 3 — Équation.** $2(x-1)+1(y-3)=0$ donne $2x+y-5=0$, ce qui correspond à D.

**Étape 4 — Éliminer les autres.** C passe par $B$ mais pas par $I$. A et B passent par $I$ mais leurs normaux $\binom{1}{-2}$ et $\binom{1}{2}$ ne sont pas colinéaires à $\overrightarrow{AB}$.

> **Conclusion.** La bonne réponse est la proposition D : $2x+y-5=0$.`,
    r`**Étape 1 — Vecteur directeur et pente de $(d)$.** Pour $2x+3y-6=0$, un vecteur normal est $\binom{2}{3}$ et un vecteur directeur est $\binom{-3}{2}$ : A est vraie. La pente de $(d)$ vaut $-\dfrac{2}{3}$.

**Étape 2 — Parallélisme.** $(d')$ a pour pente $\dfrac{2}{3}$. Comme $-\dfrac{2}{3}\neq\dfrac{2}{3}$, les droites ne sont pas parallèles : B est fausse.

**Étape 3 — Intersection avec l'axe des ordonnées.** En $x=0$, $3y-6=0$ donne $y=2$ : $B(0\,;\,2)$ appartient à $(d)$ : C est vraie.

**Étape 4 — Point d'intersection.** $-\dfrac{2}{3}x+2=\dfrac{2}{3}x+1$ donne $\dfrac{4}{3}x=1$, soit $x=\dfrac{3}{4}$, puis $y=\dfrac{2}{3}\times\dfrac{3}{4}+1=\dfrac{1}{2}+1=\dfrac{3}{2}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec{u}\binom{-3}{2}$ est un vecteur directeur de $(d)$. », la proposition C : « La droite $(d)$ coupe l'axe des ordonnées au point $B(0\,;\,2)$. » et la proposition D : « Les droites $(d)$ et $(d')$ se coupent au point $E\left(\dfrac{3}{4}\,;\,\dfrac{3}{2}\right)$. ».`,
  ],
  "1re-geometrie-reperee-p1-s3": [
    r`**Étape 1 — Lire les coefficients.**
Dans une équation $ax+by+c=0$, un vecteur normal est $\vec{n}\binom{a}{b}$. Ici $a=5$, $b=-2$ et $c=7$.

**Étape 2 — Conclure et éliminer.**
Le vecteur normal est donc $\binom{5}{-2}$ : la proposition A convient. C se trompe sur le signe de $b$ ; B et D ne sont pas colinéaires à $\binom{5}{-2}$.

**Étape 3 — Contrôler.**
Un vecteur directeur est $\binom{-b}{a}=\binom{2}{5}$ : c'est la proposition D, donc pas un vecteur normal.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{5}{-2}$ ».`,
    r`**Étape 1 — Tester le parallélisme.**
Ici $a=2$, $b=3$, $a'=4$, $b'=6$, donc
$$ab'-a'b=2\times 6-3\times 4=12-12=0.$$
Les couples $(2\,;\,3)$ et $(4\,;\,6)$ sont proportionnels : $d$ et $d'$ sont parallèles.

**Étape 2 — Distinguer les deux cas.**
Les triples $(2\,;\,3\,;\,-1)$ et $(4\,;\,6\,;\,5)$ ne sont pas proportionnels, car $-1\times 2=-2\neq 5$. Les droites ne sont donc pas confondues.

**Étape 3 — Vérifier.**
Le point $(2\,;\,-1)$ vérifie $2\times 2+3\times(-1)-1=0$ mais $4\times 2+6\times(-1)+5=7\neq 0$ : il appartient à $d$ seulement.

> **Conclusion.** Les droites $d$ et $d'$ sont « strictement parallèles ».`,
    r`**Étape 1 — Traduire le parallélisme.**
Les vecteurs normaux sont $\vec{n}\binom{3}{-2}$ et $\vec{n}'\binom{m}{4}$. Les droites sont parallèles si et seulement si
$$ab'-a'b=3\times 4-(-2)\times m=12+2m=0.$$

**Étape 2 — Résoudre l'équation.**
$12+2m=0$ équivaut à $2m=-12$, soit $m=-6$.

**Étape 3 — Vérifier.**
Pour $m=-6$, $d'$ a pour équation $-6x+4y-5=0$, de vecteur normal $\binom{-6}{4}=-2\binom{3}{-2}$, colinéaire à $\binom{3}{-2}$. De plus $3\times 4-(-2)\times(-6)=12-12=0$ : les droites sont bien parallèles (et même strictement, car $-5\neq -2\times 1$).

> **Conclusion.** Les droites sont parallèles pour $m=\boxed{-6}$.`,
    r`**Étape 1 — Lire le vecteur normal de $d$.**
L'équation $3x-4y+5=0$ donne le vecteur normal $\vec{n}\binom{3}{-4}$.

**Étape 2 — Tester chaque droite.**
Pour $ax+by+c=0$, on calcule $3a-4b$.
- A : $3\times(-4)-4\times 3=-12-12=-24\neq 0$.
- B : $3\times 3-4\times 4=9-16=-7\neq 0$.
- C : $3\times 4-4\times 3=12-12=0$.
- D : $3\times 6-4\times(-8)=18+32=50\neq 0$.

**Étape 3 — Contrôler.**
La droite C a pour vecteur normal $\binom{4}{3}$, et $\binom{4}{3}\cdot\binom{3}{-4}=12-12=0$. La droite D, de coefficients proportionnels à ceux de $d$, est parallèle à $d$.

> **Conclusion.** La bonne réponse est la proposition C : « $4x+3y-1=0$ ».`,
    r`**Étape 1 — Vérifier que les droites sont sécantes.**
$ab'-a'b=2\times(-3)-1\times 1=-7\neq 0$ : les vecteurs normaux ne sont pas colinéaires, les droites se coupent donc en un unique point $M$.

**Étape 2 — Résoudre le système.**
De $d$, on tire $y=5-2x$. En reportant dans $d'$ :
$$x-3(5-2x)+1=0 \iff x-15+6x+1=0 \iff 7x=14 \iff x=2.$$
Puis $y=5-2\times 2=1$, donc $M(2\,;\,1)$.

**Étape 3 — Vérifier et conclure.**
$2\times 2+1-5=0$ et $2-3\times 1+1=0$ : les coordonnées sont exactes. Ainsi $x_M+y_M=2+1=3$.

> **Conclusion.** On obtient $x_M+y_M=\boxed{3}$.`,
    r`**Étape 1 — Tester le parallélisme.**
$ab'-a'b=4\times 9-(-6)\times(-6)=36-36=0$ : les vecteurs normaux sont colinéaires, donc $d$ et $d'$ sont parallèles. La proposition A est vraie.

**Étape 2 — Comparer les triples.**
On remarque $-6=-\dfrac{3}{2}\times 4$, $9=-\dfrac{3}{2}\times(-6)$ et $-3=-\dfrac{3}{2}\times 2$. Les triples $(4\,;\,-6\,;\,2)$ et $(-6\,;\,9\,;\,-3)$ sont proportionnels : les droites sont confondues. B est vraie, C est fausse.

**Étape 3 — Écarter D.**
$\vec{n}\cdot\vec{n}'=4\times(-6)+(-6)\times 9=-78\neq 0$ : D est fausse. En multipliant $d'$ par $-\dfrac{2}{3}$, on retrouve bien $4x-6y+2=0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les droites $d$ et $d'$ sont parallèles. » et la proposition B : « Les droites $d$ et $d'$ sont confondues. ».`,
    r`**Étape 1 — Revenir à une équation cartésienne.**
$y=2x+3 \iff 2x-y+3=0$. On lit $a=2$, $b=-1$ et $c=3$.

**Étape 2 — Lire le vecteur normal.**
Dans $ax+by+c=0$, un vecteur normal est $\binom{a}{b}$, soit ici $\binom{2}{-1}$ : la proposition D est correcte. Le vecteur directeur est $\binom{-b}{a}=\binom{1}{2}$, qui est la proposition A.

**Étape 3 — Éliminer B et C.**
B donne $\binom{2}{1}$ : le produit scalaire avec le vecteur directeur $\binom{1}{2}$ vaut $4\neq 0$. C donne $\binom{-1}{2}$, vecteur directeur de $2x+y+3=0$, pas vecteur normal de $d$.

> **Conclusion.** La bonne réponse est la proposition D : « $\binom{2}{-1}$ ».`,
    r`**Étape 1 — Constater le parallélisme.**
$ab'-a'b=3\times(-2)-(-1)\times 6=-6+6=0$ : les vecteurs normaux $(3\,;\,-1)$ et $(6\,;\,-2)$ sont colinéaires. Pour tout $c$, les droites sont donc parallèles.

**Étape 2 — Imposer la proportionnalité des triples.**
Les triples $(3\,;\,-1\,;\,5)$ et $(6\,;\,-2\,;\,c)$ doivent être proportionnels. Comme $6=2\times 3$ et $-2=2\times(-1)$, le rapport vaut $2$, donc $c=2\times 5=10$.

**Étape 3 — Vérifier.**
Pour $c=10$, $6x-2y+10=0$ équivaut à $3x-y+5=0$ en divisant par $2$ : les deux équations décrivent la même droite.

> **Conclusion.** Les deux droites sont confondues pour $c=\boxed{10}$.`,
    r`**Étape 1 — Traduire le parallélisme.**
Une droite parallèle à $d\colon 2x-3y+1=0$ a le même vecteur normal $\binom{2}{-3}$, donc une équation de la forme $2x-3y+c=0$.

**Étape 2 — Déterminer $c$ grâce à $A$.**
Le point $A(1\,;\,5)$ appartient à $\Delta$, donc
$$2\times 1-3\times 5+c=0 \iff 2-15+c=0 \iff c=13.$$
Ainsi $\Delta\colon 2x-3y+13=0$.

**Étape 3 — Écrire l'équation réduite.**
$2x-3y+13=0 \iff 3y=2x+13 \iff y=\dfrac{2x+13}{3}$.

**Étape 4 — Vérifier.**
Pour $x=1$, $\dfrac{2+13}{3}=5$ : la droite passe par $A$. Le coefficient directeur $\dfrac{2}{3}$ est le même que celui de $d$.

> **Conclusion.** L'équation réduite de $\Delta$ est $\boxed{y=(2x+13)/3}$, c'est-à-dire $y=\dfrac{2x+13}{3}$.`,
    r`**Étape 1 — Lire le vecteur normal de $d$.**
La droite $d\colon 3x+4y-7=0$ a pour vecteur normal $\vec{n}\binom{3}{4}$.

**Étape 2 — Tester l'orthogonalité.**
Une droite $ax+by+c=0$ est perpendiculaire à $d$ si et seulement si $3a+4b=0$.
- A : $3\times 4+4\times(-3)=12-12=0$ : perpendiculaire.
- B : $3\times 6+4\times 8=18+32=50\neq 0$ : parallèle à $d$.
- C : $3\times(-8)+4\times 6=-24+24=0$ : perpendiculaire.
- D : $3\times 4+4\times 3=12+12=24\neq 0$.

**Étape 3 — Conclure.**
Les seules droites perpendiculaires à $d$ sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $4x-3y+1=0$ » et la proposition C : « $-8x+6y-1=0$ ».`,
    r`**Étape 1 — Vérifier que les droites sont sécantes.**
$ab'-a'b=1\times(-1)-2\times 2=-1-4=-5\neq 0$ : les droites se coupent en un unique point $M$.

**Étape 2 — Résoudre le système.**
De $d$, on tire $x=3-2y$. En reportant dans $d'$ :
$$2(3-2y)-y+4=0 \iff 6-4y-y+4=0 \iff 10=5y \iff y=2.$$
Puis $x=3-2\times 2=-1$, donc $M(-1\,;\,2)$.

**Étape 3 — Vérifier et éliminer.**
$-1+2\times 2-3=0$ et $2\times(-1)-2+4=0$. Pour A : $2+2\times 1-3=1\neq 0$. Pour C : $2+2\times(-1)-3=-3\neq 0$. Pour D : $1+2\times 2-3=2\neq 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $(-1\,;\,2)$ ».`,
    r`**Étape 1 — Écrire la condition de parallélisme.**
Les vecteurs normaux sont $\binom{m-1}{m+2}$ et $\binom{2}{3}$. Les droites sont parallèles si et seulement si
$$ab'-a'b=3(m-1)-2(m+2)=0.$$

**Étape 2 — Résoudre.**
$$3m-3-2m-4=0 \iff m-7=0 \iff m=7.$$

**Étape 3 — Vérifier la position relative.**
Pour $m=7$, $d_7\colon 6x+9y+3=0$, soit $2x+3y+1=0$ en divisant par $3$. Les triples $(2\,;\,3\,;\,1)$ et $(2\,;\,3\,;\,-5)$ ne sont pas proportionnels : les droites sont strictement parallèles.

> **Conclusion.** La droite $d_m$ est parallèle à $d'$ pour $m=\boxed{7}$.`,
    r`**Étape 1 — Trouver un vecteur normal de $\Delta$.**
$d\colon 3x-2y+5=0$ a pour vecteur normal $\binom{3}{-2}$. Comme $\Delta\perp d$, le vecteur normal de $\Delta$ est orthogonal à $\binom{3}{-2}$ : on choisit $\binom{2}{3}$, car $2\times 3+3\times(-2)=0$.

**Étape 2 — Déterminer $\Delta$.**
Donc $\Delta\colon 2x+3y+c=0$. Avec $A(-1\,;\,4)$ : $-2+12+c=0$, d'où $c=-10$ et $\Delta\colon 2x+3y-10=0$.

**Étape 3 — Écrire l'équation réduite.**
$2x+3y-10=0 \iff 3y=-2x+10 \iff y=\dfrac{-2x+10}{3}$.

**Étape 4 — Vérifier.**
Pour $x=-1$, $\dfrac{2+10}{3}=4$ : $\Delta$ passe par $A$.

> **Conclusion.** L'équation réduite de $\Delta$ est $\boxed{y=(-2x+10)/3}$, c'est-à-dire $y=\dfrac{-2x+10}{3}$.`,
    r`**Étape 1 — Étudier la proposition A.**
Un vecteur directeur de $d\colon 2x-3y+4=0$ est $\binom{-b}{a}=\binom{3}{2}$. A est vraie.

**Étape 2 — Étudier B et C.**
B : $2\times(-6)-(-3)\times 4=-12+12=0$, les droites sont parallèles ; mais $(2\,;\,-3\,;\,4)$ et $(4\,;\,-6\,;\,1)$ ne sont pas proportionnels, car $4\times 1\neq 2\times 4$. Elles sont strictement parallèles : B est vraie.
C : $2\times 3+(-3)\times 2=6-6=0$, donc C est perpendiculaire à $d$ : C est vraie.

**Étape 3 — Étudier D.**
Pour $A(1\,;\,1)$ : $2\times 1-3\times 1+4=3\neq 0$, donc $A\notin d$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le vecteur $\vec{u}\binom{3}{2}$ est un vecteur directeur de $d$. », la proposition B : « La droite $4x-6y+1=0$ est strictement parallèle à $d$. » et la proposition C : « La droite $3x+2y-1=0$ est perpendiculaire à $d$. ».`,
    r`**Étape 1 — Calculer les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{BC}$.**
$$\overrightarrow{AB}\binom{1-(-2)}{3-1}=\binom{3}{2} \qquad\text{et}\qquad \overrightarrow{BC}\binom{3-1}{0-3}=\binom{2}{-3}.$$

**Étape 2 — Montrer que le triangle est rectangle en $B$.**
$$\overrightarrow{AB}\cdot\overrightarrow{BC}=3\times 2+2\times(-3)=6-6=0.$$
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{BC}$ sont orthogonaux, donc le triangle $ABC$ est rectangle en $B$.

**Étape 3 — Calculer l'aire.**
$AB=\sqrt{3^2+2^2}=\sqrt{13}$ et $BC=\sqrt{2^2+(-3)^2}=\sqrt{13}$, d'où
$$\mathcal{A}=\dfrac{AB\times BC}{2}=\dfrac{\sqrt{13}\times\sqrt{13}}{2}=\dfrac{13}{2}=6{,}5.$$

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{6.5}$.`,
    r`**Étape 1 — Identifier les vecteurs normaux.**
$d_m$ a pour vecteur normal $\binom{m-1}{-2}$ et $d'_m$ a pour vecteur normal $\binom{3}{m+1}$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Dans un repère orthonormé, les droites sont perpendiculaires si et seulement si
$$(m-1)\times 3+(-2)\times(m+1)=0 \iff 3m-3-2m-2=0 \iff m-5=0.$$

**Étape 3 — Conclure et vérifier.**
On obtient $m=5$. Pour $m=5$ : $d_5$ a pour normale $\binom{4}{-2}$, $d'_5$ a pour normale $\binom{3}{6}$, et $4\times 3+(-2)\times 6=0$. Les valeurs $1/5$, $-5$ et $1$ ne vérifient pas $m-5=0$ : seul A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m=5$ ».`,
    r`**Étape 1 — Traduire le parallélisme.**
Les normaux sont $\binom{m-1}{2m+1}$ et $\binom{2}{-1}$. Les droites sont parallèles si et seulement si
$$(m-1)\times(-1)-2(2m+1)=0 \iff -m+1-4m-2=0 \iff -5m-1=0.$$
La seule solution est $m=-\dfrac{1}{5}$ : l'existence est bien unique.

**Étape 2 — Étudier la position relative pour $m=-\dfrac{1}{5}$.**
Alors $m-1=-\dfrac{6}{5}$ et $2m+1=\dfrac{3}{5}$, donc $d_m\colon -\dfrac{6}{5}x+\dfrac{3}{5}y-3=0$. Les rapports $\dfrac{-6/5}{2}$, $\dfrac{3/5}{-1}$ et $\dfrac{-3}{5}$ valent tous $-\dfrac{3}{5}$ : les triples sont proportionnels.

**Étape 3 — Vérifier.**
En multipliant $d_m$ par $-\dfrac{5}{3}$, on obtient $2x-y+5=0$, soit exactement $\Delta$. Les droites sont confondues, donc C et les autres choix sont faux.

> **Conclusion.** La bonne réponse est la proposition B : « $m=-\dfrac{1}{5}$ et les droites sont confondues ».`,
    r`**Étape 1 — Trouver l'équation de $\Delta$.**
$d\colon 2x-3y+1=0$ a pour normal $\binom{2}{-3}$. Comme $\Delta\perp d$, son vecteur normal est orthogonal à $\binom{2}{-3}$ : on choisit $\binom{3}{2}$, car $3\times 2+2\times(-3)=0$.
Donc $\Delta\colon 3x+2y+c'=0$ avec $A(5\,;\,-5)$ : $15-10+c'=0$, soit $c'=-5$. Ainsi $\Delta\colon 3x+2y-5=0$.

**Étape 2 — Calculer le point d'intersection $H$.**
$$\begin{cases} 2x-3y+1=0 \\ 3x+2y-5=0 \end{cases}$$
En multipliant la première par $2$ et la seconde par $3$ : $4x-6y+2=0$ et $9x+6y-15=0$. En additionnant : $13x-13=0$, donc $x=1$. Puis $2-3y+1=0$, d'où $y=1$. Ainsi $H(1\,;\,1)$.

**Étape 3 — Vérifier.**
$H$ vérifie $2-3+1=0$ et $3+2-5=0$. De plus $\overrightarrow{AH}\binom{-4}{6}=-2\binom{2}{-3}$ est normal à $d$. Donc $x_H+y_H=2$.

> **Conclusion.** On obtient $x_H+y_H=\boxed{2}$.`,
    r`**Étape 1 — Justifier la hauteur issue de $A$.**
$\overrightarrow{BC}\binom{8}{0}$ : la droite $(BC)$ est horizontale. La hauteur issue de $A(2\,;\,6)$ est la perpendiculaire à $(BC)$ passant par $A$ : elle est verticale, d'équation $x=2$.

**Étape 2 — Équation de la hauteur issue de $B$.**
$\overrightarrow{AC}\binom{3}{-5}$ est un vecteur normal de la hauteur issue de $B$, perpendiculaire à $(AC)$ : $3(x+3)-5(y-1)=0$, soit $3x-5y+14=0$.

**Étape 3 — Coordonnées de $H$.**
$H$ vérifie $x=2$ et $3\times 2-5y+14=0$, donc $5y=20$ et $y=4$. Ainsi $H(2\,;\,4)$. Contrôle avec la hauteur issue de $C$ : $\overrightarrow{AB}\binom{-5}{-5}$ donne $x+y-6=0$, et $2+4-6=0$.

> **Conclusion.** L'ordonnée de l'orthocentre $H$ est $\boxed{4}$.`,
    r`**Étape 1 — Perpendicularité de $d_1$ et $d_2$.**
Leurs vecteurs normaux sont $\binom{2}{-1}$ et $\binom{1}{2}$ : $2\times 1+(-1)\times 2=0$. Dans un repère orthonormé, $d_1$ et $d_2$ sont donc perpendiculaires.

**Étape 2 — Point d'intersection $I$.**
$d_1\colon y=2x$. En reportant dans $d_2$ : $x+2(2x)-5=0$, soit $5x=5$, $x=1$, puis $y=2$. Ainsi $I(1\,;\,2)$, qui vérifie les deux équations.

**Étape 3 — Point fixe $F$.**
$\Delta_m\colon m(x+y-2)+(x-y)=0$. Si $x+y-2=0$ et $x-y=0$, alors $x=y=1$. Pour $F(1\,;\,1)$ : $(m+1)+(m-1)-2m=0$ pour tout $m$, donc $F\in\Delta_m$.

**Étape 4 — $\Delta_m$ perpendiculaire à $d_1$.**
$\binom{m+1}{m-1}\cdot\binom{2}{-1}=2(m+1)-(m-1)=m+3$. Donc $m+3=0$, soit $m=-3$.

> **Conclusion.** La droite $\Delta_m$ est perpendiculaire à $d_1$ pour $m=\boxed{-3}$.`,
  ],
  "1re-geometrie-reperee-p2-s0": [
    r`**Étape 1 — Appliquer la caractérisation du cours.**
$H$ est le projeté orthogonal de $M$ sur $d$ si et seulement si $H \in d$ et $\overrightarrow{MH} \cdot \vec{u} = 0$, où $\vec{u}$ dirige $d$ : c'est la proposition A.

**Étape 2 — Écarter les distracteurs.**
B donnerait $\overrightarrow{MH} = \vec{u}$, donc $(MH)$ parallèle à $d$ : faux. C remplace $0$ par $1$ : faux. D omet $H \in d$ : toute la perpendiculaire à $d$ passant par $M$ vérifie $\overrightarrow{MH} \cdot \vec{u} = 0$, d'où une infinité de points.

> **Conclusion.** La bonne réponse est la proposition A : « $H \in d$ et $\overrightarrow{MH} \cdot \vec{u} = 0$ ».`,
    r`**Étape 1 — Tester si $M$ appartient à $d$.**
On remplace $x$ par $2$ et $y$ par $3$ dans $2x - y - 1$ :
$$2 \times 2 - 3 - 1 = 4 - 3 - 1 = 0.$$
Donc $M \in d$.

**Étape 2 — Utiliser le cas particulier du cours.**
Si $M \in d$, son projeté orthogonal sur $d$ est $M$ lui-même : $H = M(2\,;\,3)$, d'ordonnée $3$.

**Étape 3 — Vérifier.**
On a $H \in d$ et $\overrightarrow{MH} = \vec{0}$, orthogonal à tout vecteur directeur de $d$.

> **Conclusion.** L'ordonnée de $H$ est $\boxed{3}$.`,
    r`**Étape 1 — Écrire $d$ et un vecteur normal.**
L'équation $y = x + 2$ devient $x - y + 2 = 0$. Un vecteur normal de $d$ est $\vec{n}\binom{1}{-1}$.

**Étape 2 — Paramétrer la perpendiculaire passant par $O$.**
Ses points s'écrivent $O + t\vec{n} = (t\,;\,-t)$, avec $t \in \mathbb{R}$.

**Étape 3 — Imposer l'appartenance à $d$.**
Un tel point est sur $d$ si et seulement si
$$t - (-t) + 2 = 0 \iff 2t = -2 \iff t = -1.$$
On obtient $H(-1\,;\,1)$ : $H \in d$ et $\overrightarrow{OH}\binom{-1}{1}$ est colinéaire à $\vec{n}$, donc $(OH) \perp d$.

> **Conclusion.** L'abscisse du projeté orthogonal est $\boxed{-1}$.`,
    r`**Étape 1 — Relire la définition.**
Le projeté orthogonal $H$ de $M$ sur $d$ est l'unique point de $d$ tel que la droite $(MH)$ soit perpendiculaire à $d$.

**Étape 2 — Traduire avec le produit scalaire.**
Si $\vec{u}$ est un vecteur directeur de $d$, cette perpendicularité équivaut à $\overrightarrow{MH} \cdot \vec{u} = 0$. Le mot attendu est donc « perpendiculaire ».

**Étape 3 — Cas particulier.**
Lorsque $M \in d$, le point $H$ vérifie $H = M$ : c'est cohérent avec l'unicité du projeté orthogonal.

> **Conclusion.** Le mot manquant est « perpendiculaire ».`,
    r`**Étape 1 — Lire un vecteur normal.**
Pour $d\colon 3x + 4y - 12 = 0$, un vecteur normal est $\vec{n}\binom{3}{4}$. Les points de la perpendiculaire à $d$ passant par $M(7\,;\,4)$ sont les points $M + t\vec{n}$, avec $t \in \mathbb{R}$.

**Étape 2 — Imposer l'appartenance à $d$.**
On remplace dans l'équation de $d$ :
$$3(7 + 3t) + 4(4 + 4t) - 12 = 0 \iff 25 + 25t = 0 \iff t = -1.$$
Ainsi $H(7 - 3\,;\,4 - 4) = H(4\,;\,0)$.

**Étape 3 — Vérifier.**
$3 \times 4 + 4 \times 0 - 12 = 0$, donc $H \in d$, et $\overrightarrow{MH}\binom{-3}{-4} = -\vec{n}$ est normal à $d$.

> **Conclusion.** L'abscisse du projeté orthogonal $H$ est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer le projeté orthogonal.**
Un vecteur normal de $d\colon x + y - 1 = 0$ est $\vec{n}\binom{1}{1}$. Le projeté orthogonal de $M(3\,;\,0)$ est le point $H = M + t\vec{n}$ tel que $H \in d$ :
$$(3 + t) + t - 1 = 0 \iff 2t = -2 \iff t = -1.$$
Donc $H(2\,;\,-1)$ : c'est la proposition C.

**Étape 2 — Éliminer les autres propositions.**
A $(1\,;\,0)$ appartient à $d$ mais $\overrightarrow{MA}\binom{-2}{0}$ n'est pas orthogonal à $\vec{n}$. B $(4\,;\,1)$ et D $(2\,;\,1)$ n'appartiennent pas à $d$ : $4 + 1 - 1 = 4 \neq 0$ et $2 + 1 - 1 = 2 \neq 0$.

> **Conclusion.** La bonne réponse est la proposition C : « $(2\,;\,-1)$ ».`,
    r`**Étape 1 — Calculer le projeté orthogonal de $M$.**
$d\colon 2x - y + 3 = 0$ a pour vecteur normal $\vec{n}\binom{2}{-1}$. Le point $H = M + t\vec{n} = (2t\,;\,-2 - t)$ est sur $d$ si $2(2t) - (-2 - t) + 3 = 0$, soit $5t + 5 = 0$, d'où $t = -1$ et $H(-2\,;\,-1)$ : A est vraie.

**Étape 2 — Tester B, C et D.**
$\overrightarrow{MH}\binom{-2}{1}$ : B est vraie. Ce vecteur est colinéaire à $\vec{n}$, donc $(MH) \perp d$ : C est fausse. Enfin $\overrightarrow{MH} \cdot \vec{u} = -2 + 2 = 0$ avec $\vec{u}\binom{1}{2}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $H$ est le projeté orthogonal de $M$ sur $d$. », la proposition B : « $\overrightarrow{MH}$ a pour coordonnées $\binom{-2}{1}$. » et la proposition D : « $\overrightarrow{MH}\cdot\vec{u}=0$ où $\vec{u}\binom{1}{2}$ dirige $d$. »`,
    r`**Étape 1 — Situer $M'$ par rapport à $H$ et $d$.**
Comme $M'$ appartient à la demi-droite $[HM)$ et $M' \neq H$, les points $H$, $M$ et $M'$ sont alignés. La droite $(M'H)$ est donc confondue avec la droite $(MH)$.

**Étape 2 — Utiliser la perpendicularité.**
Par définition du projeté orthogonal, $(MH) \perp d$. Ainsi $(M'H) \perp d$. De plus, $H$ appartient à $d$.

**Étape 3 — Conclure par unicité.**
Le point $H$ vérifie les deux conditions caractérisant le projeté orthogonal de $M'$ sur $d$ : $H \in d$ et $(M'H) \perp d$. Par unicité, $H$ est aussi le projeté orthogonal de $M'$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Lire un point et un vecteur directeur.**
Pour $t = 0$, la droite passe par $A(0\,;\,1)$ ; pour $t = 1$, elle passe par $(1\,;\,3)$. Un vecteur directeur est donc $\vec{u}\binom{1}{2}$. Un point de $d$ s'écrit $H(t\,;\,1 + 2t)$.

**Étape 2 — Écrire l'orthogonalité.**
On a $\overrightarrow{MH}\binom{t - (-2)}{1 + 2t - 7} = \binom{t + 2}{2t - 6}$. La condition $\overrightarrow{MH} \cdot \vec{u} = 0$ donne
$$(t + 2) \times 1 + (2t - 6) \times 2 = 0 \iff 5t - 10 = 0 \iff t = 2.$$

**Étape 3 — Obtenir $H$ et vérifier.**
Pour $t = 2$, $H(2\,;\,5)$, d'ordonnée $5$. On vérifie : $\overrightarrow{MH}\binom{4}{-2}$ et $4 \times 1 + (-2) \times 2 = 0$.

> **Conclusion.** L'ordonnée du projeté orthogonal $H$ est $\boxed{5}$.`,
    r`**Étape 1 — Traduire la représentation paramétrique.**
Un point de $d$ s'écrit $H(2 + t\,;\,1 - t)$ et un vecteur directeur est $\vec{u}\binom{1}{-1}$.

**Étape 2 — Résoudre l'équation d'orthogonalité.**
On a $\overrightarrow{MH}\binom{2 + t - 5}{1 - t - 2} = \binom{t - 3}{-1 - t}$, donc
$$\overrightarrow{MH} \cdot \vec{u} = (t - 3) \times 1 + (-1 - t) \times (-1) = 2t - 2 = 0,$$
d'où $t = 1$ et $H(3\,;\,0)$ : proposition B.

**Étape 3 — Éliminer les autres propositions.**
A $(1\,;\,2)$, C $(0\,;\,3)$ et D $(4\,;\,-1)$ appartiennent aussi à $d$ (pour $t = -1$, $-2$ et $2$), mais $\overrightarrow{MH} \cdot \vec{u}$ y vaut respectivement $-4$, $-6$ et $2$, jamais $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $(3\,;\,0)$ ».`,
    r`**Étape 1 — Prendre un vecteur normal à $d$.**
La droite $d\colon y = 2x + 1$ s'écrit $2x - y + 1 = 0$, de vecteur normal $\vec{n}\binom{2}{-1}$. Le point $M$ a pour coordonnées $(x\,;\,0)$.

**Étape 2 — Paramétrer la perpendiculaire.**
Le projeté $H$ est le point $H = M + t\vec{n} = (x + 2t\,;\,-t)$ qui appartient à $d$ :
$$2(x + 2t) - (-t) + 1 = 0 \iff 2x + 5t + 1 = 0 \iff t = -\frac{2x+1}{5}.$$

**Étape 3 — Calculer l'abscisse de $H$.**
$$x_H = x + 2t = x - \frac{2(2x+1)}{5} = \frac{5x - 4x - 2}{5} = \frac{x-2}{5}.$$
Pour $x = 1$, on obtient $-\frac{1}{5}$, ce qui correspond à $H(-\frac{1}{5}\,;\,\frac{3}{5})$.

> **Conclusion.** L'abscisse de $H$ est $\boxed{\left(x-2\right)/5}$.`,
    r`**Étape 1 — Constater que $B$ joue le rôle de $H$.**
On a $\overrightarrow{AB}\binom{4-1}{6-2} = \binom{3}{4}$. D'autre part, $\overrightarrow{BM}\binom{0-4}{9-6} = \binom{-4}{3}$.

**Étape 2 — Vérifier la condition d'orthogonalité.**
$$\overrightarrow{BM} \cdot \overrightarrow{AB} = (-4) \times 3 + 3 \times 4 = -12 + 12 = 0.$$
Donc $(BM) \perp (AB)$. Comme $B$ appartient à la droite $(AB)$, le point $B$ vérifie $B \in (AB)$ et $(MB) \perp (AB)$ : c'est le projeté orthogonal de $M$ sur $(AB)$, soit $H = B$.

**Étape 3 — Calculer $MH$.**
$MH = BM = \sqrt{(-4)^2 + 3^2} = \sqrt{25} = 5$.

> **Conclusion.** La longueur $MH$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Exprimer $H$ à l'aide de son abscisse.**
Comme $H \in d$ et que son abscisse vaut $1$, on a $H(1\,;\,-1 + p)$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Un vecteur directeur de $d\colon y = -x + p$ est $\vec{u}\binom{1}{-1}$. De plus,
$$\overrightarrow{MH}\binom{1 - 3}{-1 + p - 4} = \binom{-2}{p - 5}.$$
La condition $\overrightarrow{MH} \cdot \vec{u} = 0$ donne
$$(-2) \times 1 + (p - 5) \times (-1) = 0 \iff -2 - p + 5 = 0 \iff p = 3.$$

**Étape 3 — Vérifier.**
Alors $d\colon y = -x + 3$ et $H(1\,;\,2)$. On a bien $H \in d$, et $\overrightarrow{MH}\binom{-2}{-2} = -2\binom{1}{1}$ est colinéaire au vecteur normal $\binom{1}{1}$.

> **Conclusion.** La valeur du paramètre est $\boxed{3}$.`,
    r`**Étape 1 — Exploiter la définition pour $M$ et $M'$.**
Comme $H$ est le projeté orthogonal de $M$ sur $d$, on a $H \in d$ et $(MH) \perp d$, donc $\overrightarrow{MH} \cdot \vec{u} = 0$. De même, $H$ est le projeté orthogonal de $M'$, donc $\overrightarrow{M'H} \cdot \vec{u} = 0$ : A est vraie.

**Étape 2 — Utiliser l'unicité de la perpendiculaire.**
Par $H \in d$, il passe une unique droite perpendiculaire à $d$. Les points $M$ et $M'$ appartiennent tous deux à cette droite : C est vraie. Comme $M \neq M'$, la droite $(MM')$ est cette perpendiculaire : B est vraie.

**Étape 3 — Réfuter D.**
$M$ et $M'$ peuvent être situés du même côté de $H$ sur cette perpendiculaire : $H$ n'est alors pas le milieu de $[MM']$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overrightarrow{MH}\cdot\vec{u}=0$ et $\overrightarrow{M'H}\cdot\vec{u}=0$. », la proposition B : « La droite $(MM')$ est perpendiculaire à $d$. » et la proposition C : « $M$ et $M'$ sont sur la perpendiculaire à $d$ passant par $H$. »`,
    r`**Étape 1 — Calculer le projeté orthogonal de $M$.**
Ici $\vec{n}\binom{3}{-4}$ est normal à $d$ et $3^2 + (-4)^2 = 25$. En $M(4\,;\,-2)$, $3 \times 4 - 4 \times (-2) + 5 = 25$, donc $H = M - \frac{25}{25}\vec{n} = (4 - 3\,;\,-2 + 4) = (1\,;\,2)$.

**Étape 2 — Vérifier et éliminer les distracteurs.**
$H \in d$ car $3 - 8 + 5 = 0$, et $\overrightarrow{MH}\binom{-3}{4} = -\vec{n}$ est normal à $d$ : D est la bonne réponse. A $(7\,;\,-6)$ et B $(-2\,;\,6)$ ne sont pas sur $d$ ($50 \neq 0$ et $-25 \neq 0$). C $(-3\,;\,-1)$ est sur $d$, mais $\overrightarrow{MC}\binom{-7}{1}$ n'est pas colinéaire à $\vec{n}$.

> **Conclusion.** La bonne réponse est la proposition D : « $(1\,;\,2)$ ».`,
    r`**Étape 1 — Calculer le projeté orthogonal $H$.**
Pour $d\colon x + 2y - 3 = 0$, un vecteur normal est $\vec{n}\binom{1}{2}$ et $1^2 + 2^2 = 5$. En $M(4\,;\,1)$, on a $4 + 2 \times 1 - 3 = 3$, donc
$$H = M - \frac{3}{5}\vec{n} = \left(4 - \frac{3}{5}\,;\,1 - \frac{6}{5}\right) = \left(\frac{17}{5}\,;\,-\frac{1}{5}\right).$$

**Étape 2 — Calculer la longueur $MH$.**
$$\overrightarrow{MH}\binom{\frac{17}{5} - 4}{-\frac{1}{5} - 1} = \binom{-\frac{3}{5}}{-\frac{6}{5}}, \qquad MH = \frac{3}{5}\sqrt{1^2 + 2^2} = \frac{3\sqrt{5}}{5}.$$

**Étape 3 — Arrondir.**
$MH = \frac{3}{\sqrt{5}} \approx 1{,}3416$, donc $MH \approx 1{,}34$ au centième.

> **Conclusion.** La longueur $MH$, arrondie au centième, vaut $\boxed{1.34}$.`,
    r`**Étape 1 — Traduire l'hypothèse sur $H$.**
Si $H$ est le projeté orthogonal de $M(3\,;\,1)$ sur $d_m\colon y = mx$ et si son abscisse vaut $1$, alors $H \in d_m$ impose $H(1\,;\,m)$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Un vecteur directeur de $d_m$ est $\vec{u}\binom{1}{m}$. On a
$$\overrightarrow{MH}\binom{1 - 3}{m - 1} = \binom{-2}{m - 1}.$$
La condition $\overrightarrow{MH} \cdot \vec{u} = 0$ donne
$$-2 \times 1 + (m - 1) \times m = 0 \iff m^2 - m - 2 = 0.$$

**Étape 3 — Résoudre et sommer.**
Le discriminant vaut $\Delta = 1 + 8 = 9$, d'où $m = \frac{1 - 3}{2} = -1$ ou $m = \frac{1 + 3}{2} = 2$. Ces deux valeurs non nulles conviennent : la somme vaut $-1 + 2 = 1$.

> **Conclusion.** La somme des valeurs possibles de $m$ est $\boxed{1}$.`,
    r`**Étape 1 — Écrire $d_m$ et son vecteur normal.**
$d_m\colon y = mx$ équivaut à $mx - y = 0$. Un vecteur normal est $\vec{n}\binom{m}{-1}$ et $m^2 + (-1)^2 = m^2 + 1 > 0$.

**Étape 2 — Projeter $M(1\,;\,2)$ sur $d_m$.**
Le projeté est $H_m = M + t\vec{n}$ avec $H_m \in d_m$ :
$$m(1 + tm) - (2 - t) = 0 \iff m + t(m^2 + 1) - 2 = 0 \iff t = \frac{2 - m}{m^2 + 1}.$$

**Étape 3 — Calculer l'abscisse de $H_m$.**
$$x_{H_m} = 1 + tm = 1 + \frac{m(2 - m)}{m^2 + 1} = \frac{m^2 + 1 + 2m - m^2}{m^2 + 1} = \frac{2m + 1}{m^2 + 1}.$$
Pour $m = 1$, on retrouve $\frac{3}{2}$, abscisse du milieu de $M$ et de son symétrique par rapport à la droite $y = x$.

> **Conclusion.** L'abscisse de $H_m$ est $\boxed{\left(2m+1\right)/\left(m^2+1\right)}$.`,
    r`**Étape 1 — Calculer le projeté orthogonal de $M$.**
$d\colon 2x - y + 3 = 0$ a pour vecteur normal $\vec{n}\binom{2}{-1}$. En $M(11\,;\,0)$, $2 \times 11 - 0 + 3 = 25$ et $2^2 + (-1)^2 = 5$, donc $H = M - 5\vec{n} = (11 - 10\,;\,0 + 5) = (1\,;\,5)$ : A est vraie.

**Étape 2 — Calculer $MH$ et $\overrightarrow{MH}$.**
$\overrightarrow{MH}\binom{-10}{5} = -5\vec{n}$ est colinéaire à $\vec{n}$ : D est vraie, et $MH = \sqrt{(-10)^2 + 5^2} = \sqrt{125} = 5\sqrt{5}$ : B est vraie.

**Étape 3 — Tester le point $K$.**
$K(3\,;\,9) \in d$ car $9 = 2 \times 3 + 3$, mais $\overrightarrow{MK}\binom{-8}{9}$ donne $\overrightarrow{MK} \cdot \vec{u} = -8 + 18 = 10 \neq 0$ avec $\vec{u}\binom{1}{2}$ directeur : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le projeté orthogonal de $M$ sur $d$ est $H(1\,;\,5)$. », la proposition B : « La longueur $MH$ vaut $5\sqrt{5}$. » et la proposition D : « $\overrightarrow{MH}$ est colinéaire au vecteur normal $\vec{n}\binom{2}{-1}$ de $d$. »`,
    r`**Étape 1 — Trouver une équation de $(AB)$.**
$\overrightarrow{AB}\binom{4}{-4}$, donc $\vec{n}\binom{1}{1}$ est normal à $(AB)$. Comme $A(1\,;\,3)$ vérifie $1 + 3 - 4 = 0$, on a $(AB)\colon x + y - 4 = 0$ (le vecteur $\binom{1}{-1}$ dirige $(AB)$).

**Étape 2 — Calculer le projeté orthogonal $H$ de $C$.**
En $C(2\,;\,1)$, $x + y - 4 = 2 + 1 - 4 = -1$ et $1^2 + 1^2 = 2$, donc $H = C - \frac{-1}{2}\vec{n} = \left(\frac{5}{2}\,;\,\frac{3}{2}\right)$.

**Étape 3 — Calculer la hauteur $CH$ puis l'aire.**
$\overrightarrow{CH}\binom{\frac{1}{2}}{\frac{1}{2}}$, donc $CH = \sqrt{\frac{1}{4} + \frac{1}{4}} = \frac{\sqrt{2}}{2}$. De plus $AB = \sqrt{4^2 + (-4)^2} = 4\sqrt{2}$. L'aire vaut
$$\mathcal{A} = \frac{AB \times CH}{2} = \frac{4\sqrt{2} \times \frac{\sqrt{2}}{2}}{2} = 2.$$

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{2}$.`,
  ],
  "1re-geometrie-reperee-p2-s1": [
    r`**Étape 1 — Calculer $t$.**
Pour $d\colon 3x-y+2=0$, on lit $\vec{n}\binom{3}{-1}$, donc $a^2+b^2=9+1=10$. En $M(1\,;\,0)$ : $ax_0+by_0+c=3\times 1-0+2=5$, d'où
$$t=-\dfrac{5}{10}=-\dfrac{1}{2}.$$

**Étape 2 — Calculer les coordonnées de $H$.**
$H=M+t\vec{n}$ donne $x_H=1-\dfrac{3}{2}=-\dfrac{1}{2}$ et $y_H=0+\dfrac{1}{2}=\dfrac{1}{2}$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
$3\times\left(-\dfrac{1}{2}\right)-\dfrac{1}{2}+2=0$, donc $H\in d$. A et D correspondent à $t=+\dfrac{1}{2}$ (erreur de signe), C à $y_H=-\dfrac{1}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\left(-\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$ ».`,
    r`**Étape 1 — Calculer $t$.**
Ici $a=1$, $b=3$, $c=-5$ et $M(4\,;\,0)$. Donc $a^2+b^2=1+9=10$ et $ax_0+by_0+c=4+0-5=-1$, d'où
$$t=-\dfrac{-1}{10}=\dfrac{1}{10}=0{,}1.$$

**Étape 2 — En déduire l'abscisse de $H$.**
Comme $H=M+t\vec{n}$ avec $\vec{n}\binom{1}{3}$ : $x_H=4+0{,}1\times 1=4{,}1$ (et $y_H=0+0{,}1\times 3=0{,}3$).

**Étape 3 — Vérifier.**
$4{,}1+3\times 0{,}3-5=4{,}1+0{,}9-5=0$, donc $H(4{,}1\,;\,0{,}3)$ appartient bien à $d$.

> **Conclusion.** L'abscisse du projeté orthogonal est $\boxed{4.1}$.`,
    r`**Étape 1 — Repérer les coefficients.**
Pour $d\colon 4x-3y+1=0$ et $M(0\,;\,0)$, on a $a=4$, $b=-3$, $c=1$ et $x_0=y_0=0$. Donc $a^2+b^2=16+9=25$ et $ax_0+by_0+c=0+0+1=1$.

**Étape 2 — Appliquer la formule de $t$.**
$$t=-\dfrac{ax_0+by_0+c}{a^2+b^2}=-\dfrac{1}{25}=-0{,}04.$$

**Étape 3 — Vérifier.**
Le projeté est $H=O+t\vec{n}=(-0{,}16\,;\,0{,}12)$. Or $4\times(-0{,}16)-3\times 0{,}12+1=-0{,}64-0{,}36+1=0$, donc $H\in d$.

> **Conclusion.** La valeur exacte est $\boxed{-0.04}$.`,
    r`**Étape 1 — Calculer $t$ et $H$.**
Pour $d\colon x-2y+4=0$, $\vec{n}\binom{1}{-2}$ et $a^2+b^2=1+4=5$. En $M(3\,;\,1)$ : $ax_0+by_0+c=3-2+4=5$, donc $t=-\dfrac{5}{5}=-1$ : la proposition B est fausse. Alors $H(3-1\,;\,1+2)=(2\,;\,3)$.

**Étape 2 — Vérifier.**
$2-2\times 3+4=0$, donc $H\in d$, et $\overrightarrow{MH}\binom{2-3}{3-1}=\binom{-1}{2}=-1\times\vec{n}$ : $\overrightarrow{MH}$ est colinéaire au vecteur normal. Les propositions A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le vecteur $\vec{n}\binom{1}{-2}$ est normal à $d$. », la proposition C : « Le projeté orthogonal de $M$ sur $d$ est $H(2\,;\,3)$. » et la proposition D : « Le vecteur $\overrightarrow{MH}$ a pour coordonnées $\binom{-1}{2}$. ».`,
    r`**Étape 1 — Trouver un vecteur directeur de $\Delta$.**
La droite $d\colon 3x+y-2=0$ a pour vecteur normal $\vec{n}\binom{3}{1}$. La droite $\Delta$ perpendiculaire à $d$ admet donc $\vec{n}$ comme vecteur directeur ; un vecteur normal à $\Delta$ est $\binom{1}{-3}$.

**Étape 2 — Écrire l'équation de $\Delta$.**
$\Delta$ passe par $M(1\,;\,4)$ : $1(x-1)-3(y-4)=0$, soit $x-3y+11=0$.

**Étape 3 — Éliminer les autres propositions.**
A est la parallèle à $d$ passant par $M$ ; B ne passe pas par $M$ ($1-12+5=-6$) ; C passe par $M$ mais son vecteur directeur $\binom{3}{-1}$ vérifie $3\times 3+1\times(-1)=8\neq 0$, donc n'est pas normal à $d$.

> **Conclusion.** La bonne réponse est la proposition D : « $x-3y+11=0$ ».`,
    r`**Étape 1 — Calculer $t$.**
Pour $d\colon x+2y-5=0$, $\vec{n}\binom{1}{2}$ et $a^2+b^2=1+4=5$. En $M(6\,;\,1)$ : $ax_0+by_0+c=6+2-5=3$, donc
$$t=-\dfrac{3}{5}=-0{,}6.$$

**Étape 2 — Calculer l'ordonnée de $H$.**
$y_H=y_0+t\,b=1-0{,}6\times 2=1-1{,}2=-0{,}2$.

**Étape 3 — Vérifier.**
L'abscisse vaut $x_H=6-0{,}6=5{,}4$. Alors $5{,}4+2\times(-0{,}2)-5=5{,}4-0{,}4-5=0$ : $H(5{,}4\,;\,-0{,}2)$ est bien sur $d$.

> **Conclusion.** L'ordonnée du projeté orthogonal est $\boxed{-0.2}$.`,
    r`**Étape 1 — Calculer $t$ en fonction de $x$.**
Pour $d\colon 2x+y-4=0$, $\vec{n}\binom{2}{1}$ et $a^2+b^2=5$. En $M(x\,;\,0)$ : $ax_0+by_0+c=2x-4$. Donc
$$t=-\dfrac{2x-4}{5}=\dfrac{4-2x}{5}.$$

**Étape 2 — Calculer l'abscisse de $H$.**
$x_H=x_0+t\,a=x+2\times\dfrac{4-2x}{5}=\dfrac{5x+8-4x}{5}=\dfrac{x+8}{5}$.

**Étape 3 — Contrôler sur un cas.**
Si $x=2$, $M(2\,;\,0)$ vérifie $2\times 2+0-4=0$, donc $M\in d$ et $H=M$ : or $\dfrac{2+8}{5}=2$. Cohérent.

> **Conclusion.** L'abscisse de $H$ est $\boxed{\dfrac{x+8}{5}}$, soit (x+8)/5.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $d\colon ax+by+c=0$ et $M(x_0\,;\,y_0)$, le réel $t$ tel que $H=M+t\vec{n}$ vaut $t=-\dfrac{ax_0+by_0+c}{a^2+b^2}$.

**Étape 2 — Étudier le dénominateur.**
Comme $\vec{n}\binom{a}{b}$ est un vecteur normal, $(a\,;\,b)\neq(0\,;\,0)$ : l'un au moins des réels $a$ et $b$ est non nul. Un carré étant positif ou nul, $a^2+b^2$ est la somme d'un carré non nul et d'un carré positif ou nul, donc $a^2+b^2>0$.

**Étape 3 — Conclure.**
Le dénominateur n'est jamais nul : le quotient est toujours défini et $t$ existe pour toute droite $d$ et tout point $M$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Paramétrer le projeté.**
La droite $d\colon y=2x+1$ a pour vecteur directeur $\binom{1}{2}$, donc sa perpendiculaire a pour vecteur directeur $\binom{-2}{1}$. Ainsi $H=M+t\binom{-2}{1}=(5-2t\,;\,t)$.

**Étape 2 — Imposer $H\in d$.**
$H$ appartient à $d$ si et seulement si $t=2(5-2t)+1$, soit $t=11-4t$, d'où $5t=11$ et $t=\dfrac{11}{5}=2{,}2$.

**Étape 3 — Vérifier.**
$x_H=5-\dfrac{22}{5}=\dfrac{3}{5}$. On a bien $2\times\dfrac{3}{5}+1=\dfrac{6}{5}+\dfrac{5}{5}=\dfrac{11}{5}=y_H$.

> **Conclusion.** L'ordonnée du projeté orthogonal est $\boxed{2.2}$.`,
    r`**Étape 1 — Lire un vecteur normal.**
Pour $d\colon x+y-1=0$, $\vec{n}\binom{1}{1}$ et $a^2+b^2=2$. En $M(4\,;\,2)$ : $ax_0+by_0+c=4+2-1=5$, donc $t=-\dfrac{5}{2}$.

**Étape 2 — Calculer $H$.**
$x_H=4-\dfrac{5}{2}=\dfrac{3}{2}$ et $y_H=2-\dfrac{5}{2}=-\dfrac{1}{2}$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
$\dfrac{3}{2}-\dfrac{1}{2}-1=0$, donc $H\in d$. A correspond à $t=+\dfrac{5}{2}$ (erreur de signe), B à $y_H=+\dfrac{1}{2}$, D à l'oubli de $c$ (avec $t=-3$ on obtient $(1\,;\,-1)$).

> **Conclusion.** La bonne réponse est la proposition C : « $\left(\dfrac{3}{2}\,;\,-\dfrac{1}{2}\right)$ ».`,
    r`**Étape 1 — Lire un vecteur normal.**
Pour $d\colon 2x-3y+6=0$, $\vec{n}\binom{2}{-3}$ est normal à $d$ : A est vraie. En $A(0\,;\,2)$ : $2\times 0-3\times 2+6=0$, donc $A\in d$ : B est vraie.

**Étape 2 — Projeter l'origine.**
En $O(0\,;\,0)$ : $ax_0+by_0+c=6$ et $a^2+b^2=4+9=13$, donc $t=-\dfrac{6}{13}$. Ainsi $H\left(-\dfrac{12}{13}\,;\,\dfrac{18}{13}\right)$ : C est fausse (signe de l'abscisse).

**Étape 3 — Droite perpendiculaire.**
$\Delta$ a pour vecteur directeur $\vec{n}\binom{2}{-3}$, donc pour vecteur normal $\binom{3}{2}$ (car $3\times 2+2\times(-3)=0$) : $3x+2y=0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec{n}\binom{2}{-3}$ est un vecteur normal à $d$. », la proposition B : « Le point $A(0\,;\,2)$ appartient à $d$. » et la proposition D : « La droite perpendiculaire à $d$ passant par $O$ a pour équation $3x+2y=0$. ».`,
    r`**Étape 1 — Calculer $t$ et $H$.**
Ici $a=3$, $b=-4$, $c=10$, donc $a^2+b^2=9+16=25$ et $ax_0+by_0+c=6-12+10=4$. Ainsi $t=-\dfrac{4}{25}$. Alors
$$x_H=2-\dfrac{12}{25}=\dfrac{38}{25},\qquad y_H=3+\dfrac{16}{25}=\dfrac{91}{25}.$$

**Étape 2 — Calculer $MH$.**
$\overrightarrow{MH}\binom{-12/25}{16/25}$, donc $MH^2=\dfrac{144+256}{625}=\dfrac{400}{625}=\dfrac{16}{25}$ et $MH=\dfrac{4}{5}$.

**Étape 3 — Vérifier.**
$3\times\dfrac{38}{25}-4\times\dfrac{91}{25}+10=\dfrac{114-364+250}{25}=0$. De plus $MH=\lvert t\rvert\times\lVert\vec{n}\rVert=\dfrac{4}{25}\times 5=\dfrac{4}{5}$.

> **Conclusion.** La longueur $MH$ est $\boxed{0.8}$.`,
    r`**Étape 1 — Calculer $t$.**
Pour $d\colon x+2y-3=0$, $\vec{n}\binom{1}{2}$ et $a^2+b^2=1+4=5$. En $M(5\,;\,1)$ : $ax_0+by_0+c=5+2-3=4$, donc $t=-\dfrac{4}{5}$.

**Étape 2 — Calculer $H$ puis $MH^2$.**
$x_H=5-\dfrac{4}{5}=\dfrac{21}{5}$ et $y_H=1-\dfrac{8}{5}=-\dfrac{3}{5}$. Donc $\overrightarrow{MH}\binom{-4/5}{-8/5}$ et
$$MH^2=\dfrac{16}{25}+\dfrac{64}{25}=\dfrac{80}{25}=\dfrac{16}{5}.$$

**Étape 3 — Éliminer les distracteurs.**
$\dfrac{4}{5}$ est $\lvert t\rvert$, $\dfrac{16}{25}$ est $t^2$, $\dfrac{8}{5}$ vaut $2\lvert t\rvert$ : aucune n'est $MH^2$. Contrôle : $MH^2=\lvert t\rvert^2\lVert\vec{n}\rVert^2=\dfrac{16}{25}\times 5=\dfrac{16}{5}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{16}{5}$ ».`,
    r`**Étape 1 — Calculer $t$.**
Pour $d\colon x-2y+3=0$, $\vec{n}\binom{1}{-2}$ et $a^2+b^2=1+4=5$. En $M(x\,;\,0)$ : $ax_0+by_0+c=x+3$, donc
$$t=-\dfrac{x+3}{5}.$$

**Étape 2 — Calculer l'ordonnée de $H$.**
$y_H=y_0+t\,b=0+(-2)\times\left(-\dfrac{x+3}{5}\right)=\dfrac{2(x+3)}{5}$.

**Étape 3 — Contrôler.**
Pour $x=1$, $t=-\dfrac{4}{5}$ et $H\left(\dfrac{1}{5}\,;\,\dfrac{8}{5}\right)$ : $\dfrac{8}{5}=\dfrac{2(1+3)}{5}$ et $\dfrac{1}{5}-2\times\dfrac{8}{5}+3=\dfrac{1-16+15}{5}=0$.

> **Conclusion.** L'ordonnée du projeté est $\boxed{\dfrac{2(x+3)}{5}}$, soit 2(x+3)/5.`,
    r`**Étape 1 — Écrire $d$ sous forme générale.**
$y=-2x+3$ équivaut à $2x+y-3=0$ : un vecteur normal est $\vec{n}\binom{2}{1}$, donc A est vraie. En $M(1\,;\,5)$ : $2+5-3=4$ et $a^2+b^2=5$, donc $t=-\dfrac{4}{5}$ : D est fausse (c'est $-\dfrac{4}{5}$ et non $\dfrac{4}{5}$).

**Étape 2 — Calculer $H$.**
$x_H=1-\dfrac{8}{5}=-\dfrac{3}{5}$ et $y_H=5-\dfrac{4}{5}=\dfrac{21}{5}$ : B est vraie.

**Étape 3 — Équation de $\Delta$.**
$\Delta$ a pour vecteur directeur $\vec{n}$, donc pour vecteur normal $\binom{1}{-2}$ : $(x-1)-2(y-5)=0$, soit $x-2y+9=0$. C est vraie ; d'ailleurs $-\dfrac{3}{5}-\dfrac{42}{5}+9=0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un vecteur normal à $d$ est $\vec{n}\binom{2}{1}$. », la proposition B : « $H$ a pour coordonnées $\left(-\dfrac{3}{5}\,;\,\dfrac{21}{5}\right)$. » et la proposition C : « La droite $\Delta$ a pour équation $x-2y+9=0$. ».`,
    r`**Étape 1 — Utiliser la condition $H\in d_m$.**
Si $H(1\,;\,1)$ est le projeté orthogonal de $O$ sur $d_m$, alors $H\in d_m$ : $(m-1)\times 1+2\times 1-3=0$, soit $m-2=0$, donc $m=2$. C'est la seule valeur possible.

**Étape 2 — Calculer le projeté pour $m=2$.**
Pour $m=2$, $d_2\colon x+2y-3=0$, $\vec{n}\binom{1}{2}$, $a^2+b^2=5$ et, en $O(0\,;\,0)$, $ax_0+by_0+c=-3$. Donc $t=-\dfrac{-3}{5}=\dfrac{3}{5}$.

**Étape 3 — Comparer.**
Le projeté de $O$ sur $d_2$ est $\left(\dfrac{3}{5}\,;\,\dfrac{6}{5}\right)\neq(1\,;\,1)$. La valeur $m=2$ ne convient donc pas, et aucune autre valeur n'est possible.

> **Conclusion.** La réponse est « non » : aucun réel $m$ ne convient.`,
    r`**Étape 1 — Calculer $t$ en fonction de $x$.**
Pour $d\colon x+y-4=0$, $\vec{n}\binom{1}{1}$ et $a^2+b^2=2$. En $M(x\,;\,x)$ : $ax_0+by_0+c=x+x-4=2x-4$, donc
$$t=-\dfrac{2x-4}{2}=2-x.$$

**Étape 2 — Calculer les coordonnées de $H$.**
$x_H=x+t\times 1=x+(2-x)=2$ et $y_H=x+t\times 1=x+(2-x)=2$. Ainsi $H(2\,;\,2)$ pour tout réel $x$ : le projeté ne dépend pas de $x$.

**Étape 3 — Vérifier.**
$2+2-4=0$, donc $H\in d$, et $\overrightarrow{MH}\binom{2-x}{2-x}=(2-x)\vec{n}$ est colinéaire à $\vec{n}$. L'ordonnée de $H$ est donc constante.

> **Conclusion.** L'ordonnée de $H$ est $\boxed{2}$, indépendante de $x$.`,
    r`**Étape 1 — Équation de la médiatrice.**
Le milieu de $[AB]$ est $I(3\,;\,1)$ et $\overrightarrow{AB}\binom{4}{2}$, donc $\binom{2}{1}$ est normal à la médiatrice $d$ : $2(x-3)+(y-1)=0$, soit $2x+y-7=0$.

**Étape 2 — Projeter $O$ sur $d$.**
$\vec{n}\binom{2}{1}$, $a^2+b^2=5$, et en $O(0\,;\,0)$ : $ax_0+by_0+c=-7$. Donc $t=-\dfrac{-7}{5}=\dfrac{7}{5}$ et $H\left(\dfrac{14}{5}\,;\,\dfrac{7}{5}\right)$.

**Étape 3 — Calculer $OH^2$ et éliminer.**
$OH^2=\dfrac{196+49}{25}=\dfrac{245}{25}=\dfrac{49}{5}$. B vaut $t^2$, C vaut $\lvert t\rvert$, D vaut $x_H+y_H$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{49}{5}$ ».`,
    r`**Étape 1 — Vérifier que $H\in d$.**
$2\times 2+2-6=0$, donc $H(2\,;\,2)\in d$ : $H$ peut être le projeté d'un point $M$ à condition que $\overrightarrow{MH}$ soit colinéaire à $\vec{n}\binom{2}{1}$.

**Étape 2 — Résoudre la condition de colinéarité.**
$\overrightarrow{M_{m}H}\binom{2-m}{2-2m}$. Le déterminant vaut $(2-m)\times 1-(2-2m)\times 2=2-m-4+4m=3m-2$, qui s'annule pour $m=\dfrac{2}{3}$.

**Étape 3 — Vérifier pour $m=\dfrac{2}{3}$.**
$M\left(\dfrac{2}{3}\,;\,\dfrac{4}{3}\right)$, $ax_0+by_0+c=\dfrac{4}{3}+\dfrac{4}{3}-6=-\dfrac{10}{3}$, donc $t=\dfrac{10/3}{5}=\dfrac{2}{3}$ et $M+t\vec{n}=\left(\dfrac{2}{3}+\dfrac{4}{3}\,;\,\dfrac{4}{3}+\dfrac{2}{3}\right)=(2\,;\,2)=H$.

> **Conclusion.** La réponse est « oui » : pour $m=\dfrac{2}{3}$, le projeté de $M_m$ sur $d$ est $H(2\,;\,2)$.`,
    r`**Étape 1 — Calculer $t$ et $H$.**
Pour $d\colon x-y+2=0$, $\vec{n}\binom{1}{-1}$ et $a^2+b^2=2$. En $A(3\,;\,1)$ : $ax_0+by_0+c=3-1+2=4$, donc $t=-\dfrac{4}{2}=-2$. Ainsi $H(3-2\,;\,1+2)=(1\,;\,3)$.

**Étape 2 — Vérifier que $H$ est le projeté de $A$.**
$1-3+2=0$, donc $H\in d$, et $\overrightarrow{AH}\binom{-2}{2}=-2\vec{n}$ est colinéaire à $\vec{n}$.

**Étape 3 — Trouver le symétrique $A'$.**
$H$ est le milieu de $[AA']$, donc $A'=2H-A=(2-3\,;\,6-1)=(-1\,;\,5)$. Son ordonnée est $5$.

> **Conclusion.** L'ordonnée du symétrique $A'$ de $A$ par rapport à $d$ est $\boxed{5}$.`,
  ],
  "1re-geometrie-reperee-p2-s2": [
    r`**Étape 1 — Identifier la distance cherchée.**
Le point $H$ est le projeté orthogonal de $M$ sur $d$ : la distance du point $M$ à la droite $d$ est donc la longueur $MH$.

**Étape 2 — Calculer $MH$.**
Dans le repère orthonormé,
$$MH=\sqrt{(4-1)^2+(6-2)^2}=\sqrt{9+16}=\sqrt{25}=5.$$

**Étape 3 — Justifier que c'est le minimum.**
Pour tout point $K$ de $d$, le triangle $MHK$ est rectangle en $H$ lorsque $K\neq H$, donc $MK^2=MH^2+HK^2\geq MH^2$, soit $MK\geq 5$, avec égalité seulement en $K=H$.

> **Conclusion.** La distance du point $M$ à la droite $d$ est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser la définition du projeté orthogonal.**
Par définition, $(MH)$ est perpendiculaire à $d$. Comme $K$ appartient à $d$, la droite $(HK)$ est confondue avec $d$, donc $(MH)\perp(HK)$.

**Étape 2 — Conclure sur la nature du triangle.**
Le triangle $MHK$ est donc rectangle en $H$, et non en $M$ ou en $K$. Rien ne garantit que $MH=HK$ : il n'est pas isocèle en $H$ en général.

**Étape 3 — Éliminer les autres propositions.**
A et C placent l'angle droit au mauvais sommet ; D affirme une égalité de longueurs non garantie.

> **Conclusion.** La bonne réponse est la proposition B : « rectangle en $H$ ».`,
    r`**Étape 1 — Vérifier que $M$ appartient à $d$.**
On a $2\times(-3)-3\times 0+6=-6+6=0$, donc le point $M(-3\,;\,0)$ appartient bien à la droite $d$.

**Étape 2 — Déterminer le projeté orthogonal.**
Lorsque $M\in d$, le triangle $MHK$ est rectangle en $H$ pour tout $K\in d$ avec $K\neq H$, et $MK^2=MH^2+HK^2\geq MH^2$. Le minimum de $MK$ vaut alors $0$ et n'est atteint que pour $K=M$ : le projeté orthogonal de $M$ sur $d$ est $M$ lui-même.

> **Conclusion.** Le projeté orthogonal de $M$ sur $d$ est le point $M$ : la réponse est « M ».`,
    r`**Étape 1 — Reconnaître un triangle rectangle.**
$H$ est le projeté orthogonal de $M$ sur $d$, donc $(MH)\perp d$. Comme $K$ est sur $d$ et $K\neq H$, le triangle $MHK$ est rectangle en $H$.

**Étape 2 — Appliquer le théorème de Pythagore.**
Dans le triangle rectangle $MHK$ :
$$MK^2=MH^2+HK^2=6^2+8^2=36+64=100.$$

**Étape 3 — Conclure.**
Comme $MK$ est une longueur positive, $MK=\sqrt{100}=10$. On vérifie au passage que $MK>MH$ : le point $K$ n'est pas le point de $d$ le plus proche de $M$.

> **Conclusion.** La longueur est $MK=\boxed{10}$.`,
    r`**Étape 1 — Écrire que $H$ appartient à la normale.**
La droite $d\colon x+y-1=0$ a pour vecteur normal $\vec{n}(1\,;\,1)$. Le vecteur $\overrightarrow{MH}$ est colinéaire à $\vec{n}$, donc $H=M+t\vec{n}=(3+t\,;\,2+t)$ pour un réel $t$.

**Étape 2 — Déterminer $t$ avec $H\in d$.**
En remplaçant dans l'équation de $d$ :
$$(3+t)+(2+t)-1=0 \iff 4+2t=0 \iff t=-2.$$
Ainsi $H(1\,;\,0)$, et on vérifie $1+0-1=0$.

**Étape 3 — Calculer $MH^2$.**
$$MH^2=(3-1)^2+(2-0)^2=4+4=8.$$
On a donc $MH=\sqrt{8}=2\sqrt{2}$.

> **Conclusion.** On obtient $MH^2=\boxed{8}$.`,
    r`**Étape 1 — Traduire l'appartenance de $H$ à la normale.**
La droite $d\colon 2x-y+3=0$ admet le vecteur normal $\vec{n}(2\,;\,-1)$. On écrit $H=M+t\vec{n}=(4+2t\,;\,1-t)$, avec $t\in\mathbb{R}$.

**Étape 2 — Imposer $H\in d$.**
$$2(4+2t)-(1-t)+3=0 \iff 8+4t-1+t+3=0 \iff 5t=-10 \iff t=-2.$$
D'où $H=(4-4\,;\,1+2)=(0\,;\,3)$. On vérifie : $2\times 0-3+3=0$.

**Étape 3 — Éliminer les autres propositions.**
B $(2\,;\,7)$ est sur $d$ mais $(MB)$ n'est pas perpendiculaire à $d$. C est le point $M$ lui-même, qui n'appartient pas à $d$. D correspond à l'erreur de signe $t=2$.

> **Conclusion.** La bonne réponse est la proposition A : « $(0\,;\,3)$ ».`,
    r`**Étape 1 — Relation de Pythagore.**
Pour $K=H$, l'égalité est triviale. Pour $K\neq H$, le triangle $MHK$ est rectangle en $H$, donc $MK^2=MH^2+HK^2$ : A est vraie.

**Étape 2 — Minimum.**
Comme $HK^2\geq 0$, on a $MK^2\geq MH^2$, donc $MK\geq MH$, avec égalité si et seulement si $HK=0$, soit $K=H$ : B est vraie et C est fausse.

**Étape 3 — Écarter D.**
Le projeté de $M$ sur $d$ est le point $H$, non le vecteur $\overrightarrow{MH}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout point $K$ de $d$, $MK^2=MH^2+HK^2$. » et la proposition B : « Pour tout point $K$ de $d$, $MK\geq MH$, avec égalité seulement si $K=H$. »`,
    r`**Étape 1 — Utiliser le vecteur normal.**
La droite $d\colon 3x+4y-10=0$ a pour vecteur normal $\vec{n}(3\,;\,4)$. On écrit $H=M+t\vec{n}=(1+3t\,;\,2+4t)$.

**Étape 2 — Trouver $t$ puis $H$.**
En reportant dans l'équation de $d$ :
$$3(1+3t)+4(2+4t)-10=0 \iff 1+25t=0 \iff t=-\dfrac{1}{25}.$$

**Étape 3 — Calculer la distance.**
Comme $\overrightarrow{MH}=t\vec{n}$ et $\lVert\vec{n}\rVert=5$,
$$MH=|t|\times 5=\dfrac{1}{25}\times 5=\dfrac{1}{5}=0.2.$$
C'est la distance minimale de $M$ à la droite $d$.

> **Conclusion.** La distance du point $M$ à la droite $d$ est $\boxed{0.2}$.`,
    r`**Étape 1 — Déterminer une équation de $(AB)$.**
Le vecteur $\overrightarrow{AB}(2\,;\,2)$ dirige la droite $(AB)$, donc un vecteur normal est $\vec{n}(1\,;\,-1)$. La droite passe par $A(1\,;\,0)$ : son équation est $x-y-1=0$. On vérifie que $B(3\,;\,2)$ y est.

**Étape 2 — Calculer le projeté $H$.**
On pose $H=M+t\vec{n}=(4+t\,;\,1-t)$. Alors
$$(4+t)-(1-t)-1=0 \iff 2+2t=0 \iff t=-1.$$
Ainsi $H(3\,;\,2)$, qui n'est autre que le point $B$.

**Étape 3 — Calculer $MH^2$.**
$$MH^2=(4-3)^2+(1-2)^2=1+1=2.$$

> **Conclusion.** On obtient $MH^2=\boxed{2}$.`,
    r`**Étape 1 — Construire le projeté orthogonal.**
La droite $d\colon 2x-3y+6=0$ a pour vecteur normal $\vec{n}(2\,;\,-3)$. On pose $H=M+t\vec{n}=(2+2t\,;\,-1-3t)$.

**Étape 2 — Imposer $H\in d$.**
$$2(2+2t)-3(-1-3t)+6=0 \iff 4+4t+3+9t+6=0 \iff 13+13t=0,$$
donc $t=-1$ et $H=(0\,;\,2)$. On vérifie : $2\times 0-3\times 2+6=0$.

**Étape 3 — Calculer $MH$ et éliminer.**
$MH=\sqrt{(2-0)^2+(-1-2)^2}=\sqrt{4+9}=\sqrt{13}$. A donne $MH^2$, B oublie la racine carrée, D est une autre racine sans rapport.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{13}$ ».`,
    r`**Étape 1 — Projeté de $M$ sur $d$.**
La droite $d\colon x+y-4=0$ a pour vecteur normal $\vec{n}(1\,;\,1)$. On pose $H=M+t\vec{n}=(5+t\,;\,1+t)$ ; $H\in d$ donne $2+2t=0$, donc $t=-1$, $H(4\,;\,0)$ et $MH=\sqrt{2}$.

**Étape 2 — Tester les affirmations.**
Pour tout $K\in d$, $MK^2=MH^2+HK^2\geq 2$, avec égalité seulement en $K=H$ : A et B sont vraies. Or $K(3\,;\,1)$ est sur $d$ car $3+1-4=0$, mais $MK=2\neq\sqrt{2}$ : C est fausse. La distance vaut $\sqrt{2}$, non $2$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout point $K$ de $d$, $MK\geq\sqrt{2}$. » et la proposition B : « Le point $H(4\,;\,0)$ est l'unique point $K$ de $d$ tel que $MK=\sqrt{2}$. »`,
    r`**Étape 1 — Écrire la distance au carré.**
Pour $K(x\,;\,x)$ et $M(2\,;\,0)$, la formule de la distance dans un repère orthonormé donne
$$MK^2=(x-2)^2+(x-0)^2.$$

**Étape 2 — Développer et réduire.**
$$MK^2=(x^2-4x+4)+x^2=2x^2-4x+4.$$
On peut aussi écrire $MK^2=2(x-1)^2+2$.

**Étape 3 — Interpréter le minimum.**
Comme $2(x-1)^2\geq 0$, on a $MK^2\geq 2$, avec égalité pour $x=1$. Le point de $d$ le plus proche de $M$ est donc $H(1\,;\,1)$, et la distance minimale vaut $MH=\sqrt{2}$.

> **Conclusion.** L'expression cherchée est $\boxed{2x^2-4x+4}$.`,
    r`**Étape 1 — Exprimer la distance.**
La droite $d_m\colon x+my+3=0$ a pour vecteur normal $\vec{n}(1\,;\,m)$. Le projeté de $A(1\,;\,0)$ s'écrit $H=A+t\vec{n}$ avec
$$t=-\dfrac{1\times 1+m\times 0+3}{1^2+m^2}=-\dfrac{4}{1+m^2}.$$
Ainsi $AH=|t|\sqrt{1+m^2}=\dfrac{4}{\sqrt{1+m^2}}$.

**Étape 2 — Maximiser.**
Comme $1+m^2\geq 1$, on a $\sqrt{1+m^2}\geq 1$, donc $AH\leq 4$, avec égalité si et seulement si $m=0$.

**Étape 3 — Éliminer les autres valeurs.**
Pour $m=\pm 1$, $AH=2\sqrt{2}$ ; pour $m=3$, $AH=\dfrac{4}{\sqrt{10}}$. Seul $m=0$ donne le maximum $4$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Encadrer la distance par $AM$.**
Soit $\Delta$ une droite passant par $A$ et $H$ le projeté orthogonal de $M$ sur $\Delta$. Le triangle $MHA$ est rectangle en $H$ (ou $H=A$), donc
$$AM^2=MH^2+HA^2\geq MH^2,$$
soit $MH\leq AM$.

**Étape 2 — Calculer $AM$.**
$$AM=\sqrt{(6-1)^2+(14-2)^2}=\sqrt{25+144}=\sqrt{169}=13.$$
La distance de $M$ à $\Delta$ vaut donc au plus $13$.

**Étape 3 — Vérifier que le maximum est atteint.**
Pour la droite $\Delta$ passant par $A$ et perpendiculaire à $(AM)$, le projeté de $M$ est $A$ : la distance vaut exactement $13$.

> **Conclusion.** La plus grande distance possible vaut $\boxed{13}$.`,
    r`**Étape 1 — Écrire le projeté orthogonal.**
La droite $d$ a pour vecteur normal $\vec{n}(a\,;\,b)$. On écrit $H=M+t\vec{n}$, et $H\in d$ donne
$$a(x_0+ta)+b(y_0+tb)+c=0,$$
d'où $t=-\dfrac{ax_0+by_0+c}{a^2+b^2}$.

**Étape 2 — Calculer $MH$.**
Comme $\overrightarrow{MH}=t\vec{n}$ et $\lVert\vec{n}\rVert=\sqrt{a^2+b^2}$,
$$MH=|t|\sqrt{a^2+b^2}=\dfrac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}.$$

**Étape 3 — Éliminer les distracteurs.**
A divise par $a+b$ ; B oublie le terme $c$ ; C omet la valeur absolue, ce qui peut donner un résultat négatif.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}$ ».`,
    r`**Étape 1 — Trouver une équation de $(AB)$.**
Comme $4\times 0+3\times 8-24=0$ et $4\times 6+3\times 0-24=0$, la droite $(AB)$ admet pour équation $4x+3y-24=0$. Un vecteur normal est $\vec{n}(4\,;\,3)$.

**Étape 2 — Calculer le projeté $H$ de $O$.**
On pose $H=O+t\vec{n}=(4t\,;\,3t)$. Alors $4(4t)+3(3t)-24=0$, soit $25t=24$ et $t=\dfrac{24}{25}$.

**Étape 3 — Calculer la distance.**
$$OH=|t|\sqrt{4^2+3^2}=\dfrac{24}{25}\times 5=\dfrac{24}{5}=4.8.$$
C'est le minimum des distances de $O$ aux points de $(AB)$.

> **Conclusion.** La distance du point $O$ à la droite $(AB)$ est $\boxed{4.8}$.`,
    r`**Étape 1 — Repérer un point commun.**
Pour $x=0$ et $y=1$, on obtient $0$ : toutes les droites $d_m$ passent par le point fixe $A(0\,;\,1)$.

**Étape 2 — Majorer par $AM$.**
Le projeté $H$ de $M$ sur $d_m$ et $A$ appartiennent à $d_m$, donc $MH^2+HA^2=MA^2$ (triangle rectangle en $H$, ou $H=A$). D'où $MH\leq MA=\sqrt{6^2+8^2}=10$.

**Étape 3 — Atteindre le maximum.**
L'égalité $MH=10$ a lieu quand $H=A$, donc $d_m\perp(AM)$. Le vecteur normal $(m+1\,;\,-m)$ doit être colinéaire à $\overrightarrow{AM}(6\,;\,8)$, donc à $(3\,;\,4)$ : $4(m+1)=-3m$, soit $m=-\dfrac{4}{7}$. Le maximum $10$ est atteint.

> **Conclusion.** La distance maximale vaut $\boxed{10}$.`,
    r`**Étape 1 — Exprimer la distance de $P$ à $d$.**
On écrit $P(a\,;\,0)$. La droite $d\colon x+y-3=0$ a pour vecteur normal $\vec{n}(1\,;\,1)$ de norme $\sqrt{2}$, d'où
$$\mathrm{dist}(P\,;\,d)=\dfrac{\lvert a-3\rvert}{\sqrt{2}}.$$

**Étape 2 — Résoudre l'équation.**
On veut $\dfrac{\lvert a-3\rvert}{\sqrt{2}}=3\sqrt{2}$, soit $\lvert a-3\rvert=6$. Donc $a-3=6$ ou $a-3=-6$, c'est-à-dire $a=9$ ou $a=-3$.

**Étape 3 — Choisir la plus grande abscisse.**
Les points possibles sont $P_1(9\,;\,0)$ et $P_2(-3\,;\,0)$ : la plus grande abscisse est $9$. Les distracteurs viennent de l'autre solution ou d'erreurs de calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Calculer $BC$, $AH$ et $BH$.**
Le triangle $ABC$ est rectangle en $A$, donc $BC^2=9+16=25$ et $BC=5$ : A est vraie. L'aire vaut $\dfrac{AB\times AC}{2}=6=\dfrac{BC\times AH}{2}$, d'où $AH=2.4$ : B est vraie. Dans $ABH$, rectangle en $H$ : $BH^2=AB^2-AH^2=9-5.76=3.24$, donc $BH=1.8$ et non $3.2$ : C est fausse.

**Étape 2 — Justifier D.**
Comme $H$ est le projeté orthogonal de $A$ sur $(BC)$, pour tout point $K$ de $(BC)$, $AK^2=AH^2+HK^2\geq AH^2$, avec égalité si et seulement si $K=H$. Donc $AK\geq 2.4$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $BC=5$ », la proposition B : « $AH=2.4$ » et la proposition D : « Pour tout point $K$ de $(BC)$, $AK\geq 2.4$, avec égalité si et seulement si $K=H$. »`,
    r`**Étape 1 — Projeté de $A$ sur $d$ et distance.**
La droite $d\colon x+2y-5=0$ a pour vecteur normal $\vec{n}(1\,;\,2)$. On pose $H=A+t\vec{n}=(2+t\,;\,4+2t)$. Alors $(2+t)+2(4+2t)-5=0$, soit $t=-1$. Donc $H(1\,;\,2)$ et la distance de $A$ à $d$ est $AH=\sqrt{1^2+2^2}=\sqrt{5}$.

**Étape 2 — Relation de Pythagore.**
Pour tout point $M$ de $d$, le triangle $AHM$ est rectangle en $H$ (ou $M=H$), donc $AM^2=AH^2+HM^2=5+HM^2$.

**Étape 3 — Points à distance $5$ de $A$.**
$AM=5$ donne $HM^2=25-5=20$, soit $HM=2\sqrt{5}$. Comme $\vec{u}(2\,;\,-1)$ dirige $d$ et $\lVert\vec{u}\rVert=\sqrt{5}$, on a $M=H\pm 2\vec{u}$ : $M_1(5\,;\,0)$ et $M_2(-3\,;\,4)$, d'où $M_1M_2^2=8^2+4^2=80$.

> **Conclusion.** On obtient $M_1M_2^2=\boxed{80}$.`,
  ],
  "1re-geometrie-reperee-p3-s0": [
    r`**Étape 1 — Identifier $a$, $b$, $c$ et le point.**
Pour $d\colon 3x+4y-1=0$, on a $a=3$, $b=4$, $c=-1$, et $A(2\,;\,5)$.
**Étape 2 — Appliquer la formule du cours.**
$$d(A,d)=\dfrac{\lvert 3\times 2+4\times 5-1\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert 6+20-1\rvert}{5}=\dfrac{25}{5}=5.$$
**Étape 3 — Éliminer les distracteurs.**
A vient de l'oubli de la racine carrée ($25\div 25=1$) ; B oublie le dénominateur ; D utilise $\sqrt{3+4}=\sqrt{7}$.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Repérer les coefficients.**
La droite $d\colon 4x+3y-5=0$ donne $a=4$, $b=3$, $c=-5$, et $C(4\,;\,-1)$.
**Étape 2 — Calculer le numérateur.**
$$4\times 4+3\times(-1)-5=16-3-5=8.$$
**Étape 3 — Calculer le dénominateur puis la distance.**
$$\sqrt{a^2+b^2}=\sqrt{16+9}=\sqrt{25}=5,\qquad d(C,d)=\dfrac{\lvert 8\rvert}{5}=1{,}6.$$
Le numérateur vaut $8>0$ : la valeur absolue ne change rien ici, et la distance est bien positive.

> **Conclusion.** La distance du point $C$ à la droite $d$ est $\boxed{1.6}$.`,
    r`**Étape 1 — Tester l'appartenance de $M$ à $d$.**
On remplace $x$ par $-4$ et $y$ par $-1$ dans $2x-5y+3$ :
$$2\times(-4)-5\times(-1)+3=-8+5+3=0.$$
**Étape 2 — Utiliser le cas particulier du cours.**
Comme $2x_M-5y_M+3=0$, le point $M$ appartient à la droite $d$. Or si $M\in d$, alors $d(M,d)=0$.
**Étape 3 — Répondre à la question posée.**
Le point $M(-4\,;\,-1)$ est bien situé sur $d$. Sa distance à $d$ vaut $0$ : le projeté orthogonal de $M$ sur $d$ est $M$ lui-même.

> **Conclusion.** Oui, le point $M(-4\,;\,-1)$ appartient à la droite $d$ : la réponse est « oui ».`,
    r`**Étape 1 — Écrire $d$ sous forme cartésienne.**
De $y=\dfrac{3}{4}x+1$, on tire $\dfrac{3}{4}x-y+1=0$, soit $m=\dfrac{3}{4}$ et $p=1$.
**Étape 2 — Appliquer la formule de l'équation réduite.**
$$d(M,d)=\dfrac{\left\lvert \dfrac{3}{4}\times 2-(-3)+1\right\rvert}{\sqrt{\left(\dfrac{3}{4}\right)^2+1}}=\dfrac{\lvert 1{,}5+3+1\rvert}{\sqrt{\dfrac{25}{16}}}=\dfrac{5{,}5}{1{,}25}=4{,}4.$$

> **Conclusion.** La distance du point $M$ à la droite $d$ est $\boxed{4.4}$.`,
    r`**Étape 1 — Trouver une équation cartésienne de $d$.**
Le vecteur $\vec{u}(4\,;\,3)$ dirige $d$, donc $\vec{n}(3\,;\,-4)$ est un vecteur normal : $d\colon 3x-4y+c=0$. Comme $B(1\,;\,0)\in d$, $3-0+c=0$, d'où $c=-3$ et $d\colon 3x-4y-3=0$.
**Étape 2 — Calculer la distance de $A(2\,;\,3)$ à $d$.**
$$d(A,d)=\dfrac{\lvert 3\times 2-4\times 3-3\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{\lvert -9\rvert}{5}=\dfrac{9}{5}=1{,}8.$$

> **Conclusion.** La distance du point $A$ à la droite $d$ est $\boxed{1.8}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $d\colon 3x-4y+7=0$ et $M(-1\,;\,4)$ :
$$d(M,d)=\dfrac{\lvert 3\times(-1)-4\times 4+7\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{\lvert -3-16+7\rvert}{5}=\dfrac{\lvert -12\rvert}{5}=\dfrac{12}{5}.$$
**Étape 2 — Éliminer les distracteurs.**
A est négatif, or une distance est toujours positive ou nulle ; C utilise $a^2+b^2=25$ au dénominateur ; D oublie le terme constant $+7$ puisqu'on lit $\lvert -3-16\rvert=19$.
**Étape 3 — Reconnaître la proposition.**
La valeur $\dfrac{12}{5}=2{,}4$ correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{12}{5}$ ».`,
    r`**Étape 1 — Déterminer une équation de $(AB)$.**
$A(0\,;\,1)$ et $B(3\,;\,5)$ donnent $\overrightarrow{AB}(3\,;\,4)$, donc $\vec{n}(4\,;\,-3)$ est normal à $(AB)$ : $4x-3y+c=0$. Avec $A(0\,;\,1)$, $-3+c=0$, d'où $c=3$ et $(AB)\colon 4x-3y+3=0$.
**Étape 2 — Calculer la distance de $C(2\,;\,-1)$ à $(AB)$.**
$$d(C,(AB))=\dfrac{\lvert 4\times 2-3\times(-1)+3\rvert}{\sqrt{4^2+(-3)^2}}=\dfrac{\lvert 8+3+3\rvert}{5}=\dfrac{14}{5}=2{,}8.$$

> **Conclusion.** La distance du point $C$ à la droite $(AB)$ est $\boxed{2.8}$.`,
    r`**Étape 1 — Valider A et C.**
La formule du cours est $d(M,d)=\dfrac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}$, où $\sqrt{a^2+b^2}=\lVert\vec{n}\rVert$ est la norme du vecteur normal $\vec{n}(a\,;\,b)$ : A et C sont vraies.
**Étape 2 — Réfuter B.**
En multipliant $a$, $b$, $c$ par $-1$, le numérateur devient $\lvert -ax_0-by_0-c\rvert=\lvert ax_0+by_0+c\rvert$ et le dénominateur est inchangé : la distance ne change pas. B est fausse.
**Étape 3 — Valider D.**
Si $M\in d$, alors $ax_0+by_0+c=0$, donc $d(M,d)=0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d(M,d)=\dfrac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}$ », la proposition C : « Le dénominateur $\sqrt{a^2+b^2}$ est la norme du vecteur normal $\vec{n}(a\,;\,b)$. » et la proposition D : « Si $M$ appartient à $d$, alors $d(M,d)=0$. ».`,
    r`**Étape 1 — Calculer la longueur de la base $[AB]$.**
$$AB=\sqrt{(5-1)^2+(-1-2)^2}=\sqrt{16+9}=5.$$
**Étape 2 — Trouver une équation de $(AB)$.**
$\overrightarrow{AB}(4\,;\,-3)$, donc $\vec{n}(3\,;\,4)$ est normal à $(AB)$ : $3x+4y+c=0$. Avec $A(1\,;\,2)$, $3+8+c=0$, d'où $c=-11$.
**Étape 3 — Calculer la hauteur issue de $C$, puis l'aire.**
$$d(C,(AB))=\dfrac{\lvert 3\times(-2)+4\times 3-11\rvert}{5}=\dfrac{\lvert -5\rvert}{5}=1,\qquad \mathcal{A}=\dfrac{5\times 1}{2}=2{,}5.$$

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{2.5}$.`,
    r`**Étape 1 — Reconnaître deux droites parallèles.**
Les droites $d_1\colon 3x-4y+2=0$ et $d_2\colon 3x-4y-8=0$ ont le même vecteur normal $\vec{n}(3\,;\,-4)$ : elles sont parallèles.
**Étape 2 — Choisir un point de $d_1$ et calculer sa distance à $d_2$.**
Le point $M(0\,;\,0{,}5)$ vérifie $-4\times 0{,}5+2=0$, donc $M\in d_1$. Alors
$$d(d_1,d_2)=d(M,d_2)=\dfrac{\lvert 3\times 0-4\times 0{,}5-8\rvert}{5}=\dfrac{10}{5}=2.$$
**Étape 3 — Éliminer les distracteurs.**
A et B sont les distances de l'origine $O$ à $d_1$ et à $d_2$ ; C oublie le dénominateur $5$.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Traduire la condition par une équation.**
Pour $M(a\,;\,0)$ et $d\colon 4x+3y-6=0$ :
$$d(M,d)=\dfrac{\lvert 4a-6\rvert}{\sqrt{4^2+3^2}}=\dfrac{\lvert 4a-6\rvert}{5}.$$
La condition $d(M,d)=2$ équivaut donc à $\lvert 4a-6\rvert=10$.
**Étape 2 — Résoudre les deux cas.**
$4a-6=10$ donne $a=4$ ; $4a-6=-10$ donne $4a=-4$, soit $a=-1$. L'ensemble des solutions est $\{-1\,;\,4\}$.
**Étape 3 — Éliminer les distracteurs.**
B oublie le cas négatif ; C et D proviennent d'erreurs de signe ou de division.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-1\,;\,4\}$ ».`,
    r`**Étape 1 — Calculer $t$ et les coordonnées de $H$.**
Ici $2\times 4-1+3=10$ et $a^2+b^2=4+1=5$, donc $t=-\dfrac{10}{5}=-2$. Avec $\vec{n}(2\,;\,-1)$ :
$$H=M+t\vec{n}=(4\,;\,1)-2(2\,;\,-1)=(0\,;\,3).$$
On vérifie que $H\in d$ : $2\times 0-3+3=0$.
**Étape 2 — Calculer la distance.**
$d(M,d)=\dfrac{\lvert 10\rvert}{\sqrt{5}}=2\sqrt{5}$, et $MH=\lvert t\rvert\lVert\vec{n}\rVert=2\sqrt{5}$.
**Étape 3 — Conclure.**
C est fausse car $2\sqrt{5}\neq 10$ ; A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le projeté orthogonal de $M$ sur $d$ est le point $H(0\,;\,3)$. », la proposition B : « En écrivant $H=M+t\vec{n}$ avec $\vec{n}(2\,;\,-1)$, on obtient $t=-2$. » et la proposition D : « $d(M,d)=2\sqrt{5}$. ».`,
    r`**Étape 1 — Appliquer la formule avec le paramètre $m$.**
Pour $d_m\colon mx+y-m=0$ et $A(1\,;\,3)$ :
$$d(A,d_m)=\dfrac{\lvert m\times 1+3-m\rvert}{\sqrt{m^2+1}}=\dfrac{\lvert 3\rvert}{\sqrt{m^2+1}}.$$
**Étape 2 — Remarquer la simplification.**
Les termes en $m$ s'annulent : toutes les droites $d_m$ passent par le point de coordonnées $(1\,;\,0)$, et la distance ne dépend plus que du dénominateur.
**Étape 3 — Élever au carré.**
$$d(A,d_m)^2=\dfrac{3^2}{m^2+1}=\dfrac{9}{m^2+1}.$$

> **Conclusion.** Le carré de la distance est $\boxed{9/(m^2+1)}$.`,
    r`**Étape 1 — Exprimer la distance en fonction de $a$.**
Pour $A(1\,;\,2)$ et $d_a\colon ax+3y-5=0$ :
$$d(A,d_a)=\dfrac{\lvert a+6-5\rvert}{\sqrt{a^2+9}}=\dfrac{\lvert a+1\rvert}{\sqrt{a^2+9}}.$$
**Étape 2 — Interpréter géométriquement.**
Toutes les droites $d_a$ passent par le point fixe $P\left(0\,;\dfrac{5}{3}\right)$, car $a\times 0+3\times\dfrac{5}{3}-5=0$. La distance de $A$ à une droite passant par $P$ est au plus $AP$, avec égalité quand la droite est perpendiculaire à $(AP)$ en $P$.
**Étape 3 — Identifier cette droite.**
Un vecteur normal à $d_a$ est $\vec{n}(a\,;\,3)$. Il est colinéaire à $\overrightarrow{AP}\left(-1\,;\,-\dfrac{1}{3}\right)$, donc à $(3\,;\,1)$, lorsque $a=9$.

> **Conclusion.** La distance est maximale pour $a=\boxed{9}$.`,
    r`**Étape 1 — Isoler le numérateur.**
Pour $d\colon 3x-4y+7=0$, $\sqrt{a^2+b^2}=\sqrt{9+16}=5$. La condition $d(A,d)=2$ s'écrit
$$\dfrac{\lvert 3x_A-4y_A+7\rvert}{5}=2,\quad\text{soit}\quad \lvert 3x_A-4y_A+7\rvert=10.$$
**Étape 2 — Interpréter la valeur absolue.**
L'égalité $\lvert X\rvert=10$ équivaut à $X=10$ ou $X=-10$ : le signe de $3x_A-4y_A+7$ dépend du côté de $d$ où se trouve $A$, et le cours rappelle que ce signe n'intervient pas dans la distance.
**Étape 3 — Éliminer les distracteurs.**
B et D n'envisagent qu'un seul signe ; C oublie de multiplier par $5$.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ou $-10$ ».`,
    r`**Étape 1 — Écrire les deux distances.**
Pour $M(2\,;\,y)$ :
$$d(M,d_1)=\dfrac{\lvert 3\times 2+4y-8\rvert}{5}=\dfrac{\lvert 4y-2\rvert}{5},\qquad d(M,d_2)=\dfrac{\lvert 4\times 2-3y-3\rvert}{5}=\dfrac{\lvert 5-3y\rvert}{5}.$$
**Étape 2 — Résoudre $\lvert 4y-2\rvert=\lvert 5-3y\rvert$.**
Soit $4y-2=5-3y$, d'où $7y=7$ et $y=1$ ; soit $4y-2=3y-5$, d'où $y=-3$.
**Étape 3 — Vérifier et choisir la plus grande ordonnée.**
Pour $y=1$, les deux numérateurs valent $2$ ; pour $y=-3$, ils valent $-14$ et $14$. La plus grande ordonnée est donc $1$.

> **Conclusion.** La plus grande ordonnée possible est $\boxed{1}$.`,
    r`**Étape 1 — Exprimer la distance de $O$ à $d_m$.**
Pour $O(0\,;\,0)$ et $d_m\colon mx+y-2m-1=0$ :
$$d(O,d_m)=\dfrac{\lvert -2m-1\rvert}{\sqrt{m^2+1}}=\dfrac{\lvert 2m+1\rvert}{\sqrt{m^2+1}}.$$
**Étape 2 — Remarquer un point fixe.**
$mx+y-2m-1=m(x-2)+(y-1)$, donc $d_m$ passe par $P(2\,;\,1)$ pour tout réel $m$. La distance de $O$ à une droite passant par $P$ est au plus $OP=\sqrt{5}$, avec égalité lorsque $d_m\perp(OP)$ en $P$.
**Étape 3 — Trouver $m$.**
Le vecteur normal $(m\,;\,1)$ doit alors être colinéaire à $\overrightarrow{OP}(2\,;\,1)$, ce qui donne $m=2$. On vérifie : $d(O,d_2)=\dfrac{5}{\sqrt{5}}=\sqrt{5}$.

> **Conclusion.** La distance est maximale pour $m=2$, donc la réponse est « 2 ».`,
    r`**Étape 1 — Déterminer deux hauteurs du triangle $ABC$.**
$(BC)$ est l'axe des abscisses, donc la hauteur issue de $A(0\,;\,4)$ est la droite $x=0$. Le vecteur $\overrightarrow{AC}(3\,;\,-4)$ est normal à la hauteur issue de $B(-3\,;\,0)$ : $3x-4y+c=0$ avec $-9+c=0$, d'où $3x-4y+9=0$.
**Étape 2 — Calculer les coordonnées de l'orthocentre $H$.**
Avec $x=0$ : $-4y+9=0$, donc $y=\dfrac{9}{4}$ et $H\left(0\,;\,\dfrac{9}{4}\right)$.
**Étape 3 — Calculer la distance de $H$ à $(AB)$.**
$(AB)\colon 4x-3y+12=0$ (vérifié en $A$ et en $B$). Alors
$$d(H,(AB))=\dfrac{\left\lvert 0-3\times\dfrac{9}{4}+12\right\rvert}{5}=\dfrac{\dfrac{21}{4}}{5}=\dfrac{21}{20}=1{,}05.$$

> **Conclusion.** La distance de l'orthocentre $H$ à la droite $(AB)$ est $\boxed{1.05}$.`,
    r`**Étape 1 — Calculer la distance de $A$ à $d$.**
$$d(A,d)=\dfrac{\lvert 3\times 2-4\times 1+10\rvert}{5}=\dfrac{12}{5}=2{,}4.$$
**Étape 2 — Exprimer $d(M,d)$ pour $M(x\,;\,0)$.**
$$d(M,d)=\dfrac{\lvert 3x-4\times 0+10\rvert}{5}=\dfrac{\lvert 3x+10\rvert}{5}.$$
**Étape 3 — Résoudre l'inéquation $d(M,d)\le 2$.**
$$\lvert 3x+10\rvert\le 10\iff -10\le 3x+10\le 10\iff -20\le 3x\le 0\iff -\dfrac{20}{3}\le x\le 0.$$
**Étape 4 — Compter les abscisses entières.**
Or $-7<-\dfrac{20}{3}<-6$, donc les entiers $x$ convenant sont $-6,-5,\ldots,0$, soit $7$ valeurs.

> **Conclusion.** Il existe $\boxed{7}$ points $M$ de l'axe des abscisses à coordonnées entières dont la distance à $d$ est inférieure ou égale à $2$.`,
    r`**Étape 1 — Exprimer la distance de $\Omega$ à $d_m$.**
Avec $\Omega(1\,;\,-2)$ et $d_m\colon 4x+3y+m=0$ :
$$d(\Omega,d_m)=\dfrac{\lvert 4\times 1+3\times(-2)+m\rvert}{\sqrt{4^2+3^2}}=\dfrac{\lvert m-2\rvert}{5}.$$
A est vraie.
**Étape 2 — Étudier $d_0$.**
$d(\Omega,d_0)=\dfrac{2}{5}<2$ : la droite coupe le cercle, elle n'est pas tangente. B est fausse.
**Étape 3 — Chercher les valeurs de $m$ donnant une tangente.**
$d(\Omega,d_m)=2\iff\lvert m-2\rvert=10\iff m=12$ ou $m=-8$. C est vraie. Pour $m=-8$, la droite est tangente, donc pas extérieure : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La distance de $\Omega$ à $d_m$ vaut $\dfrac{\lvert m-2\rvert}{5}$. » et la proposition C : « La droite $d_m$ est tangente à $\mathcal{C}$ si et seulement si $m=12$ ou $m=-8$. ».`,
  ],
  "1re-geometrie-reperee-p3-s1": [
    r`**Étape 1 — Vérifier que les droites sont parallèles.**
Les deux équations ont le même couple de coefficients $(a\,;\,b)=(3\,;\,4)$, donc les vecteurs normaux sont égaux et les droites $d$ et $d'$ sont parallèles.

**Étape 2 — Appliquer la formule de distance.**
Pour $d\colon 3x+4y+2=0$ et $d'\colon 3x+4y-8=0$, on a $c=2$ et $c'=-8$, d'où
$$\delta=\dfrac{\lvert c-c'\rvert}{\sqrt{a^2+b^2}}=\dfrac{\lvert 2-(-8)\rvert}{\sqrt{3^2+4^2}}=\dfrac{10}{5}=2.$$

**Étape 3 — Éliminer les distracteurs.**
B calcule $\lvert 2+(-8)\rvert/5=6/5$ au lieu de $2-(-8)$ ; C omet la racine carrée et trouve $10/25=2/5$ ; D oublie de diviser par $\sqrt{a^2+b^2}$ et garde le numérateur $10$.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Ramener les deux équations au même couple $(a\,;\,b)$.**
Dans $d\colon 4x+3y+1=0$, on a $(a\,;\,b)=(4\,;\,3)$, tandis que $d'\colon 8x+6y-9=0$ a pour coefficients $(8\,;\,6)$. En multipliant toute l'équation de $d$ par $2$, on obtient une équation équivalente :
$$d\colon 8x+6y+2=0.$$

**Étape 2 — Identifier $c$ et $c'$, puis calculer.**
On a maintenant $c=2$ et $c'=-9$ pour le même couple $(8\,;\,6)$ :
$$\delta=\dfrac{\lvert 2-(-9)\rvert}{\sqrt{8^2+6^2}}=\dfrac{11}{\sqrt{100}}=\dfrac{11}{10}=1.1.$$

**Étape 3 — Vérifier.**
Multiplier une équation de droite par un nombre non nul ne change pas la droite : la distance obtenue est bien celle de $d$ à $d'$.

> **Conclusion.** La distance entre $d$ et $d'$ est $\boxed{1.1}$.`,
    r`**Étape 1 — Repérer deux droites parallèles.**
Les équations $x+y-1=0$ et $x+y+3=0$ ont le même couple $(a\,;\,b)=(1\,;\,1)$. Les droites $d$ et $d'$ sont donc parallèles, avec $c=-1$ et $c'=3$.

**Étape 2 — Calculer la distance.**
$$\delta=\dfrac{\lvert c-c'\rvert}{\sqrt{a^2+b^2}}=\dfrac{\lvert -1-3\rvert}{\sqrt{1^2+1^2}}=\dfrac{4}{\sqrt{2}}.$$
En multipliant numérateur et dénominateur par $\sqrt{2}$ :
$$\delta=\dfrac{4\sqrt{2}}{2}=2\sqrt{2}.$$

**Étape 3 — Conclure sur l'affirmation.**
La distance calculée est bien $2\sqrt{2}$, comme l'annonce l'énoncé. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la longueur de la base $AB$.**
$$AB=\sqrt{(4-0)^2+(4-1)^2}=\sqrt{16+9}=\sqrt{25}=5.$$

**Étape 2 — Trouver une équation de $(AB)$.**
Le vecteur $\overrightarrow{AB}(4\,;\,3)$ dirige la droite, donc un vecteur normal est $\vec{n}(3\,;\,-4)$. La droite a une équation de la forme $3x-4y+c=0$. Comme $A(0\,;\,1)$ appartient à $(AB)$ : $0-4+c=0$, d'où $c=4$. Ainsi $(AB)\colon 3x-4y+4=0$.

**Étape 3 — Calculer la hauteur issue de $C$.**
$$d(C,(AB))=\dfrac{\lvert 3\times 2-4\times 0+4\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{\lvert 6+4\rvert}{5}=\dfrac{10}{5}=2.$$

**Étape 4 — Calculer l'aire.**
$$\mathcal{A}=\dfrac{1}{2}\times AB\times d(C,(AB))=\dfrac{1}{2}\times 5\times 2=5.$$

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{5}$.`,
    r`**Étape 1 — Ramener les deux équations au même couple $(a\,;\,b)$.**
En multipliant $d\colon 4x-3y+5=0$ par $2$, on obtient $8x-6y+10=0$. En multipliant $d'\colon -8x+6y-7=0$ par $-1$, on obtient $8x-6y+7=0$. Les droites ont alors le même couple $(8\,;\,-6)$.

**Étape 2 — Calculer la distance.**
Avec $c=10$ et $c'=7$ :
$$\delta=\dfrac{\lvert 10-7\rvert}{\sqrt{8^2+(-6)^2}}=\dfrac{3}{\sqrt{100}}=\dfrac{3}{10}.$$

**Étape 3 — Éliminer les distracteurs.**
A oublie la racine carrée et calcule $3/(64+36)=3/100$ ; B ajoute $10$ et $7$ au lieu de les soustraire ; D oublie de multiplier le terme constant $5$ par $2$ et trouve $\lvert 5-7\rvert/10=1/5$. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{3}{10}$ ».`,
    r`**Étape 1 — Déterminer l'équation de $d'$.**
La droite $d'$ est parallèle à $d\colon 3x-4y+1=0$, donc admet une équation de la forme $3x-4y+c=0$ avec le même vecteur normal. Elle passe par $A(2\,;\,3)$ :
$$3\times 2-4\times 3+c=0 \iff 6-12+c=0 \iff c=6.$$
Ainsi $d'\colon 3x-4y+6=0$.

**Étape 2 — Calculer la distance entre $d$ et $d'$.**
Les deux équations ont le même couple $(a\,;\,b)=(3\,;\,-4)$, avec $c=1$ et $c'=6$ :
$$\delta=\dfrac{\lvert 1-6\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{5}{5}=1.$$

**Étape 3 — Interpréter.**
La distance de $A$ à $d$ vaut aussi $1$, ce qui est cohérent puisque $A$ appartient à $d'$.

> **Conclusion.** La distance entre $d$ et $d'$ est $\boxed{1}$.`,
    r`**Étape 1 — Parallélisme et normalisation.**
Les vecteurs normaux $(2\,;\,-1)$ et $(4\,;\,-2)$ sont colinéaires, donc $d$ et $d'$ sont parallèles : A est vraie. En divisant $4x-2y-4=0$ par $2$, on obtient $2x-y-2=0$ : B est vraie.

**Étape 2 — Calcul de la distance.**
Avec le même couple $(2\,;\,-1)$, $c=3$ et $c'=-2$ :
$$\delta=\dfrac{\lvert 3-(-2)\rvert}{\sqrt{2^2+(-1)^2}}=\dfrac{5}{\sqrt{5}}=\sqrt{5}.$$
C est vraie. D est fausse : $5$ est le numérateur, la distance vaut $\sqrt{5}\approx 2{,}24$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les droites $d$ et $d'$ sont parallèles. », la proposition B : « En divisant par $2$, $d'$ a pour équation $2x-y-2=0$. » et la proposition C : « La distance entre $d$ et $d'$ est égale à $\sqrt{5}$. ».`,
    r`**Étape 1 — Calculer la longueur $AB$.**
$$AB=\sqrt{(3-0)^2+(4-0)^2}=\sqrt{9+16}=5.$$

**Étape 2 — Trouver une équation de $(AB)$.**
Le vecteur $\overrightarrow{AB}(3\,;\,4)$ dirige $(AB)$, donc $\vec{n}(4\,;\,-3)$ est normal à $(AB)$. Comme la droite passe par l'origine $A(0\,;\,0)$, une équation est $4x-3y=0$.

**Étape 3 — Calculer la hauteur issue de $M(t\,;\,0)$.**
Pour $t\ge 0$, on a $\lvert 4t\rvert=4t$, donc
$$d(M,(AB))=\dfrac{\lvert 4t-3\times 0\rvert}{\sqrt{4^2+(-3)^2}}=\dfrac{4t}{5}.$$

**Étape 4 — Calculer l'aire.**
$$\mathcal{A}(t)=\dfrac{1}{2}\times AB\times d(M,(AB))=\dfrac{1}{2}\times 5\times \dfrac{4t}{5}=2t.$$

> **Conclusion.** L'aire du triangle $ABM$ vaut $\boxed{2t}$.`,
    r`**Étape 1 — Calculer $AB$ et une équation de $(AB)$.**
$$\overrightarrow{AB}(3\,;\,4),\qquad AB=\sqrt{3^2+4^2}=5.$$
Un vecteur normal à $(AB)$ est $\vec{n}(4\,;\,-3)$. En imposant le passage par $A(-1\,;\,2)$ : $4\times(-1)-3\times 2+c=0$, soit $c=10$. Donc $(AB)\colon 4x-3y+10=0$.

**Étape 2 — Calculer la hauteur issue de $C(4\,;\,1)$.**
$$d(C,(AB))=\dfrac{\lvert 4\times 4-3\times 1+10\rvert}{5}=\dfrac{\lvert 16-3+10\rvert}{5}=\dfrac{23}{5}.$$

**Étape 3 — Calculer l'aire et éliminer les distracteurs.**
$$\mathcal{A}=\dfrac{1}{2}\times 5\times \dfrac{23}{5}=\dfrac{23}{2}=11{,}5.$$
A oublie le facteur $\dfrac{1}{2}$ et donne $23$ ; C confond la hauteur $\dfrac{23}{5}$ avec l'aire ; D provient d'une erreur de signe dans l'équation de $(AB)$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{23}{2}$ ».`,
    r`**Étape 1 — Écrire la distance en fonction de $c$.**
Les deux droites ont le même couple $(a\,;\,b)=(3\,;\,4)$, avec $c_1=-2$ pour $d$ et $c_2=c$ pour $d'$. Leur distance est
$$\delta(c)=\dfrac{\lvert -2-c\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert c+2\rvert}{5}.$$

**Étape 2 — Résoudre l'équation $\delta(c)=2$.**
$$\dfrac{\lvert c+2\rvert}{5}=2 \iff \lvert c+2\rvert=10 \iff c+2=10 \quad\text{ou}\quad c+2=-10.$$
On obtient $c=8$ ou $c=-12$.

**Étape 3 — Utiliser la condition $c>0$.**
Seule la valeur $c=8$ est strictement positive. Vérification : $\lvert 8+2\rvert/5=10/5=2$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier le parallélisme.**
Les vecteurs normaux sont $(2\,;\,3)$ pour $d$ et $(4\,;\,6)=2(2\,;\,3)$ pour $d'$ : les droites sont parallèles. De plus, $d$ multipliée par $2$ donne $4x+6y-2=0$, différente de $4x+6y-5=0$ : elles sont distinctes.

**Étape 2 — Ramener au même couple et calculer.**
En multipliant $d$ par $2$, on obtient $4x+6y-2=0$. Avec $d'\colon 4x+6y-5=0$, le couple commun est $(4\,;\,6)$, avec $c=-2$ et $c'=-5$ :
$$\delta=\dfrac{\lvert -2-(-5)\rvert}{\sqrt{4^2+6^2}}=\dfrac{3}{\sqrt{52}}=\dfrac{3}{2\sqrt{13}}.$$

**Étape 3 — Conclure.**
La valeur annoncée est bien $\dfrac{3}{2\sqrt{13}}$ et les deux droites sont parallèles : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $AB$ et une équation de $(AB)$.**
$$\overrightarrow{AB}(4\,;\,2),\qquad AB=\sqrt{4^2+2^2}=\sqrt{20}=2\sqrt{5}.$$
Un vecteur normal à $(AB)$ est $\vec{n}(1\,;\,-2)$, car $1\times 4+(-2)\times 2=0$. En imposant le passage par $A(1\,;\,1)$ : $1-2+c=0$, d'où $c=1$. Ainsi $(AB)\colon x-2y+1=0$.

**Étape 2 — Calculer la hauteur issue de $C(0\,;\,6)$.**
$$d(C,(AB))=\dfrac{\lvert 0-2\times 6+1\rvert}{\sqrt{1^2+(-2)^2}}=\dfrac{\lvert -11\rvert}{\sqrt{5}}=\dfrac{11}{\sqrt{5}}.$$

**Étape 3 — Calculer l'aire.**
$$\mathcal{A}=\dfrac{1}{2}\times 2\sqrt{5}\times \dfrac{11}{\sqrt{5}}=11.$$
Les facteurs $\sqrt{5}$ se simplifient.

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{11}$.`,
    r`**Étape 1 — Déterminer les points d'intersection.**
Sur l'axe des abscisses, $y=0$ : $3x-12=0$, donc $x=4$ et $A(4\,;\,0)$. Sur l'axe des ordonnées, $x=0$ : $4y-12=0$, donc $y=3$ et $B(0\,;\,3)$.

**Étape 2 — Calculer la base $AB$ et la hauteur issue de $O$.**
$$AB=\sqrt{(0-4)^2+(3-0)^2}=\sqrt{16+9}=5.$$
La hauteur issue de $O(0\,;\,0)$ est la distance de $O$ à $d$ :
$$d(O,d)=\dfrac{\lvert 3\times 0+4\times 0-12\rvert}{\sqrt{3^2+4^2}}=\dfrac{12}{5}.$$

**Étape 3 — Calculer l'aire et éliminer les distracteurs.**
$$\mathcal{A}=\dfrac{1}{2}\times 5\times \dfrac{12}{5}=6.$$
A donne seulement la hauteur $\dfrac{12}{5}$ ; B oublie le facteur $\dfrac{1}{2}$ et trouve $12$ ; C utilise $OB=3$ comme hauteur au lieu de $d(O,d)$.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Ramener les deux équations au même couple $(a\,;\,b)$.**
En multipliant $d_1\colon -2x+3y-1=0$ par $-2$, on obtient $4x-6y+2=0$. L'équation de $d_2$ est déjà $4x-6y+7=0$. Les droites ont donc le même couple $(4\,;\,-6)$.

**Étape 2 — Calculer la distance exacte.**
Avec $c=2$ et $c'=7$ :
$$\delta=\dfrac{\lvert 2-7\rvert}{\sqrt{4^2+(-6)^2}}=\dfrac{5}{\sqrt{52}}=\dfrac{5}{2\sqrt{13}}.$$

**Étape 3 — Donner l'arrondi demandé.**
Numériquement, $\sqrt{13}\approx 3{,}6056$, donc $2\sqrt{13}\approx 7{,}2111$ et $\delta\approx 5/7{,}2111\approx 0{,}6934$. L'arrondi au centième est $0{,}69$.

> **Conclusion.** La distance, arrondie au centième, est $\boxed{0{,}69}$.`,
    r`**Étape 1 — Exprimer les deux distances.**
Les trois droites ont le même couple $(2\,;\,-1)$. Comme $d_3$ est entre $d_1$ (constante $1$) et $d_2$ (constante $-5$), on a $-5<c<1$. Donc
$$d(d_3,d_1)=\dfrac{\lvert c-1\rvert}{\sqrt{5}}=\dfrac{1-c}{\sqrt{5}},\qquad d(d_3,d_2)=\dfrac{\lvert c+5\rvert}{\sqrt{5}}=\dfrac{c+5}{\sqrt{5}}.$$

**Étape 2 — Traduire la condition de l'énoncé.**
$$d(d_3,d_1)=2\,d(d_3,d_2) \iff \dfrac{1-c}{\sqrt{5}}=2\times\dfrac{c+5}{\sqrt{5}} \iff 1-c=2c+10.$$
Ainsi $-3c=9$, d'où $c=-3$.

**Étape 3 — Vérifier.**
On a bien $-5<-3<1$. De plus $d(d_3,d_1)=\dfrac{4}{\sqrt{5}}$ et $d(d_3,d_2)=\dfrac{2}{\sqrt{5}}$, soit un rapport égal à $2$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Distance d'un point de $d$ à $d'$.**
Soit $\delta$ la distance entre $d$ et $d'$. Pour tout point $M$ de $d$, $d(M,d')=\delta$ : elle ne dépend pas de $M$. Ainsi A est vraie et B est fausse, car aucun point de $d$ ne donne plus que $\delta$.

**Étape 2 — Symétrie et condition d'emploi de la formule.**
Le même raisonnement s'applique en partant d'un point de $d'$ : C est vraie. En revanche, la formule du cours exige le même couple $(a\,;\,b)$ dans les deux équations ; sinon il faut d'abord multiplier l'une d'elles par un réel non nul. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout point $M$ de $d$, la distance de $M$ à $d'$ est égale à la distance entre $d$ et $d'$. » et la proposition C : « La distance entre $d$ et $d'$ se calcule avec n'importe quel point de $d'$ et sa distance à $d$. ».`,
    r`**Étape 1 — Calculer la distance entre $d_1$ et $d_2$.**
Les deux équations ont le même couple $(a\,;\,b)=(3\,;\,4)$, avec $c_1=-5$ et $c_2=15$ :
$$\delta=\dfrac{\lvert -5-15\rvert}{\sqrt{3^2+4^2}}=\dfrac{20}{5}=4.$$

**Étape 2 — Relier cette distance au côté du carré.**
Les deux sommets situés sur $d_1$ forment un côté du carré : s'ils formaient une diagonale, son milieu appartiendrait à $d_1$ et aussi à $d_2$ (milieu de l'autre diagonale), ce qui est impossible car $d_1$ et $d_2$ sont distinctes. Les deux sommets de $d_2$ forment donc le côté opposé. Ces côtés opposés d'un carré sont parallèles et distants de la longueur $s$ du côté. Ainsi $s=\delta=4$.

**Étape 3 — Calculer l'aire.**
$$\mathcal{A}=s^2=4^2=16.$$

> **Conclusion.** L'aire du carré est $\boxed{16}$.`,
    r`**Étape 1 — Calculer $AB$ et une équation de $(AB)$.**
$$\overrightarrow{AB}(4\,;\,3),\qquad AB=\sqrt{4^2+3^2}=5.$$
Un vecteur normal à $(AB)$ est $\vec{n}(3\,;\,-4)$. En imposant le passage par $A(0\,;\,1)$ : $0-4+c=0$, donc $c=4$, et $(AB)\colon 3x-4y+4=0$.

**Étape 2 — Calculer la hauteur issue de $C(t\,;\,0)$.**
$$d(C,(AB))=\dfrac{\lvert 3t-4\times 0+4\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{\lvert 3t+4\rvert}{5}.$$
Comme $t\ge -1$, on a $3t+4\ge 1>0$, donc $\lvert 3t+4\rvert=3t+4$ et la hauteur vaut $\dfrac{3t+4}{5}$.

**Étape 3 — Calculer l'aire.**
$$\mathcal{A}(t)=\dfrac{1}{2}\times 5\times \dfrac{3t+4}{5}=\dfrac{3t+4}{2}.$$

> **Conclusion.** L'aire du triangle $ABC$ vaut $\boxed{(3t+4)/2}$.`,
    r`**Étape 1 — Déterminer les coordonnées de $A$.**
$A$ est l'intersection de $d\colon 3x+4y-7=0$ avec l'axe des ordonnées, donc $x_A=0$. On résout $4y-7=0$, d'où $y_A=\dfrac{7}{4}$. Ainsi $A\left(0\,;\,\dfrac{7}{4}\right)$.

**Étape 2 — Calculer la distance de $A$ à $d'$.**
Pour $d'\colon 6x+8y+9=0$, on a $a=6$, $b=8$ et $c=9$. Le numérateur vaut $6\times 0+8\times\dfrac{7}{4}+9=14+9=23$, donc
$$d(A,d')=\dfrac{\lvert 23\rvert}{\sqrt{6^2+8^2}}=\dfrac{23}{10}=2.3.$$

**Étape 3 — Vérifier par une autre méthode.**
En multipliant $d$ par $2$, on obtient $6x+8y-14=0$, parallèle à $d'$. La distance entre ces deux droites vaut $\dfrac{\lvert -14-9\rvert}{\sqrt{36+64}}=\dfrac{23}{10}=2.3$, ce qui confirme le résultat.

> **Conclusion.** La distance du point $A$ à la droite $d'$ est $\boxed{2.3}$.`,
    r`**Étape 1 — Équation de $(AB)$.**
$\overrightarrow{AB}(4\,;\,3)$, donc $AB=\sqrt{16+9}=5$. Un vecteur normal est $\vec{n}(3\,;\,-4)$. Comme $A(1\,;\,2)\in(AB)$ : $3-8+c=0$, d'où $c=5$ et $(AB)\colon 3x-4y+5=0$. Or $d\colon 3x-4y-10=0$ a le même vecteur normal : A est vraie.

**Étape 2 — Distance entre les parallèles.**
$$\delta=\dfrac{\lvert 5-(-10)\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{15}{5}=3.$$
B est vraie.

**Étape 3 — Aire du triangle $ABC$.**
Pour tout $C$ de $d$, la hauteur issue de $C$ est $\delta=3$, constante : D est vraie. L'aire vaut
$$\mathcal{A}=\dfrac{1}{2}\times 5\times 3=\dfrac{15}{2}=7{,}5,$$
donc C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les droites $(AB)$ et $d$ sont parallèles. », la proposition B : « La distance entre $(AB)$ et $d$ vaut $3$. » et la proposition D : « L'aire du triangle $ABC$ est la même pour tout point $C$ de $d$. ».`,
  ],
  "1re-geometrie-reperee-p3-s2": [
    r`**Étape 1 — Identifier les coefficients.**
La droite $d$ a pour équation $3x+4y-2=0$, donc $a=3$, $b=4$ et $c=-2$.

**Étape 2 — Appliquer la formule de la distance.**
$$d(A,d)=\dfrac{\lvert 3\times 4+4\times 1-2\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert 12+4-2\rvert}{\sqrt{25}}=\dfrac{14}{5}=2{,}8.$$

**Étape 3 — Vérifier.**
Le numérateur vaut bien $14$ et $\sqrt{25}=5$, donc le quotient est $2{,}8$.

> **Conclusion.** La distance du point $A$ à la droite $d$ est $\boxed{2.8}$.`,
    r`**Étape 1 — Ramener les deux équations aux mêmes coefficients.**
On divise $d'$ par $2$ : $3x+4y+\dfrac{1}{2}=0$. Les coefficients $(a\,;\,b)=(3\,;\,4)$ sont communs, avec $c=-7$ et $c'=\dfrac{1}{2}$.

**Étape 2 — Appliquer la formule des droites parallèles.**
$$d(d,d')=\dfrac{\lvert -7-\dfrac{1}{2}\rvert}{\sqrt{3^2+4^2}}=\dfrac{\dfrac{15}{2}}{5}=\dfrac{15}{10}=1{,}5.$$

**Étape 3 — Éliminer les autres options.**
A prend $\sqrt{6^2+8^2}=10$ : $\dfrac{7{,}5}{10}=0{,}75$. B oublie de diviser $c'=1$ par $2$ : $\dfrac{8}{5}=1{,}6$. C est le double du résultat.

> **Conclusion.** La bonne réponse est la proposition D : « $1{,}5$ ».`,
    r`**Étape 1 — Exprimer la distance à $d$.**
Pour tout point $M(x\,;\,y)$, la distance à la droite verticale $d$ d'équation $x=2$ vaut $d(M,d)=\lvert x-2\rvert$.

**Étape 2 — Traduire l'inégalité.**
$$d(M,d)\le 5 \iff \lvert x-2\rvert\le 5 \iff -5\le x-2\le 5 \iff -3\le x\le 7.$$
La bande est donc comprise entre les droites parallèles $x=-3$ et $x=7$.

**Étape 3 — Calculer la largeur.**
La largeur vaut $7-(-3)=10$. On retrouve bien la largeur $2r=2\times 5=10$ d'une bande définie par $d(M,d)\le r$.

> **Conclusion.** La largeur de la bande est $\boxed{10}$.`,
    r`**Étape 1 — Traduire la condition.**
Un point $M(x\,;\,y)$ appartient au demi-plan ouvert $2x-3y+1>0$ si et seulement si l'expression $2x-3y+1$ est strictement positive en ce point.

**Étape 2 — Tester les quatre points.**
Pour $A(0\,;\,0)$ : $2\times 0-3\times 0+1=1>0$, donc $A$ convient. Pour $B(1\,;\,1)$ : $2-3+1=0$, donc $B$ est sur la droite $d$. Pour $C(0\,;\,1)$ : $0-3+1=-2<0$. Pour $D(-1\,;\,0)$ : $-2-0+1=-1<0$.

**Étape 3 — Conclure.**
Seul le point $A$ donne une valeur strictement positive : $B$, $C$ et $D$ n'appartiennent pas au demi-plan ouvert demandé.

> **Conclusion.** La bonne réponse est la proposition A : « $A(0\,;\,0)$ ».`,
    r`**Étape 1 — Mettre l'équation sous la forme $ax+by+c=0$.**
De $y=\dfrac{3}{4}x-1$, on tire $4y=3x-4$, puis $3x-4y-4=0$. Ainsi $a=3$, $b=-4$ et $c=-4$.

**Étape 2 — Calculer la distance.**
$$d(A,d)=\dfrac{\lvert 3\times 1-4\times 2-4\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{\lvert 3-8-4\rvert}{\sqrt{25}}=\dfrac{\lvert -9\rvert}{5}=\dfrac{9}{5}=1{,}8.$$

**Étape 3 — Vérifier.**
Le numérateur vaut $-9$, sa valeur absolue est $9$, et $\sqrt{9+16}=5$. Le quotient $\dfrac{9}{5}$ vaut bien $1{,}8$.

> **Conclusion.** La distance du point $A$ à la droite $d$ est $\boxed{1.8}$.`,
    r`**Étape 1 — Écrire l'inégalité du cours.**
Pour tous points $M$, $N$ et toute droite $d$, on a $\lvert d(N,d)-d(M,d)\rvert\le MN$. Avec $d(M,d)=1$ et $MN=4$, cela donne $\lvert d(N,d)-1\rvert\le 4$.

**Étape 2 — Encadrer $d(N,d)$.**
L'inégalité s'écrit $-4\le d(N,d)-1\le 4$, donc $-3\le d(N,d)\le 5$. Une distance étant positive, on a en fait $0\le d(N,d)\le 5$.

**Étape 3 — Vérifier que $5$ est atteint.**
Si $N$ se trouve sur la perpendiculaire à $d$ passant par $M$, du côté opposé à $d$, alors $d(N,d)=NM+d(M,d)=4+1=5$.

> **Conclusion.** La plus grande valeur possible de $d(N,d)$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer la distance de $A$ à $d$.**
Ici $a=5$, $b=-12$ et $c=2$, donc $\sqrt{a^2+b^2}=\sqrt{25+144}=\sqrt{169}=13$ et
$$d(A,d)=\dfrac{\lvert 5\times 1-12\times 3+2\rvert}{13}=\dfrac{\lvert 5-36+2\rvert}{13}=\dfrac{29}{13}\approx 2{,}23.$$

**Étape 2 — Comparer à $1$.**
On a $\dfrac{29}{13}>1$, car $29>13$. Le point $A$ n'appartient donc pas à la bande formée des points $M$ tels que $d(M,d)\le 1$.

> **Conclusion.** La réponse est « non » : le point $A$ n'appartient pas à cette bande.`,
    r`**Étape 1 — Rappeler la caractérisation de la bande.**
Pour $r>0$, l'ensemble des points $M$ tels que $d(M,d)\le r$ est la bande fermée délimitée par les deux parallèles à $d$ situées à distance $r$ de $d$, de part et d'autre.

**Étape 2 — Calculer la largeur.**
La distance entre ces deux parallèles vaut $r+r=2r$. Ici $r=4$, donc la largeur de la bande est $2\times 4=8$ et non $4$.

**Étape 3 — Interpréter l'erreur.**
Le nombre $4$ est seulement la distance de $d$ à chacune des deux frontières : l'affirmation oublie la seconde parallèle, située de l'autre côté de $d$.

> **Conclusion.** La réponse est « faux » : la bande a une largeur de $8$.`,
    r`**Étape 1 — Traduire l'appartenance à la bande.**
Pour $M(x\,;\,y)$ : $d(M,d)\le 2 \iff \lvert 3x+4y-5\rvert\le 10$.

**Étape 2 — Trouver les deux frontières.**
Cela équivaut à $-10\le 3x+4y-5\le 10$, soit $-5\le 3x+4y\le 15$. Les frontières sont les droites $3x+4y+5=0$ et $3x+4y-15=0$.

**Étape 3 — Choisir le bon côté et éliminer les autres.**
Sur $3x+4y-15=0$, on a $3x+4y-5=10>0$ : c'est la frontière cherchée (C). La droite $3x+4y+5=0$ (A) donne $3x+4y-5=-10<0$. Les droites B et D ne sont pas à distance $2$ de $d$.

> **Conclusion.** La bonne réponse est la proposition C : « $3x+4y-15=0$ ».`,
    r`**Étape 1 — Tester la proposition A.**
Pour $A(3\,;\,0)$ : $3+m\times 0-3=0$ pour tout $m$, donc $A\in d_m$ pour tout $m$ : A est vraie.

**Étape 2 — Calculer la distance.**
$$d(O,d_m)=\dfrac{\lvert 0+m\times 0-3\rvert}{\sqrt{1^2+m^2}}=\dfrac{3}{\sqrt{1+m^2}}.$$
B est vraie. Comme $1+m^2\ge 1$, on a $d(O,d_m)\le 3<4$ : C est fausse.

**Étape 3 — Étudier le minimum.**
La distance est maximale, et non minimale, pour $m=0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toutes les droites $d_m$ passent par $A(3\,;\,0)$. » et la proposition B : « $d(O,d_m)=\dfrac{3}{\sqrt{1+m^2}}$ ».`,
    r`**Étape 1 — Condition d'équidistance.**
Pour $M(x\,;\,y)$ : $d(M,d_1)=\dfrac{\lvert x+y-1\rvert}{\sqrt{2}}$ et $d(M,d_2)=\dfrac{\lvert x+y-5\rvert}{\sqrt{2}}$.

**Étape 2 — Résoudre l'équation.**
Cela équivaut à $\lvert x+y-1\rvert=\lvert x+y-5\rvert$. Deux nombres de même valeur absolue sont égaux ou opposés ; or $x+y-1=x+y-5$ est impossible, donc $x+y-1=-(x+y-5)$, soit $2x+2y=6$ et $x+y-3=0$.

**Étape 3 — Vérifier et éliminer les autres.**
Or $A(1\,;\,2)$ vérifie $d(A,d_1)=d(A,d_2)=\sqrt{2}$ : il est sur la droite cherchée, contrairement aux droites B, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $x+y-3=0$ ».`,
    r`**Étape 1 — Calculer la longueur $AB$.**
$AB=\sqrt{(5-1)^2+(4-1)^2}=\sqrt{16+9}=\sqrt{25}=5$.

**Étape 2 — Équation de la droite $(AB)$.**
Le vecteur $\overrightarrow{AB}(4\,;\,3)$ dirige $(AB)$, donc un vecteur normal est $(3\,;\,-4)$ : $(AB)$ a pour équation $3(x-1)-4(y-1)=0$, soit $3x-4y+1=0$.

**Étape 3 — Calculer la hauteur issue de $C$.**
$$d(C,(AB))=\dfrac{\lvert 3\times 2-4\times 5+1\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{\lvert 6-20+1\rvert}{5}=\dfrac{13}{5}=2{,}6.$$

**Étape 4 — Calculer l'aire.**
$$\mathcal{A}=\dfrac{AB\times d(C,(AB))}{2}=\dfrac{5\times 2{,}6}{2}=6{,}5.$$

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{6.5}$.`,
    r`**Étape 1 — Montrer que $A(0\,;\,3)$ appartient à toutes les droites $d_m$.**
En remplaçant $x$ par $0$ et $y$ par $3$ : $(m+1)\times 0-3+3=0$ pour tout réel $m$. Donc $A\in d_m$ pour tout $m$.

**Étape 2 — Appliquer la formule de la distance.**
Pour $O(0\,;\,0)$ et $d_m : (m+1)x-y+3=0$, on a $a=m+1$, $b=-1$, $c=3$, donc
$$d(O,d_m)=\dfrac{\lvert 0-0+3\rvert}{\sqrt{(m+1)^2+(-1)^2}}=\dfrac{3}{\sqrt{(m+1)^2+1}}.$$

**Étape 3 — Contrôler le résultat.**
Le dénominateur est supérieur ou égal à $1$ : la distance est bien définie et $d(O,d_m)\le 3$, cohérent avec $OA=3$.

> **Conclusion.** Pour tout réel $m$, $d(O,d_m)=\boxed{3/\sqrt{(m+1)^2+1}}$.`,
    r`**Étape 1 — Calculer la distance de $A_m$ à $d$.**
$$d(A_m,d)=\dfrac{\lvert 3m+4\times 2-5\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert 3m+3\rvert}{5}.$$

**Étape 2 — Résoudre l'inégalité.**
$d(A_m,d)\le 1 \iff \lvert 3m+3\rvert\le 5 \iff -5\le 3m+3\le 5 \iff -8\le 3m\le 2 \iff -\dfrac{8}{3}\le m\le\dfrac{2}{3}$.

**Étape 3 — Compter les entiers relatifs.**
Comme $-\dfrac{8}{3}\approx -2{,}67$ et $\dfrac{2}{3}\approx 0{,}67$, les entiers $m$ solutions sont $-2$, $-1$ et $0$, soit $3$ entiers. Pour $m=-3$ ou $m=1$, on obtient $d(A_m,d)=\dfrac{6}{5}>1$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Appliquer la formule des droites parallèles.**
Les deux droites ont déjà les mêmes coefficients $a=2$ et $b=-1$. Avec $c=1$ pour $d$ et $c$ pour $d_c$ :
$$d(d,d_c)=\dfrac{\lvert c-1\rvert}{\sqrt{2^2+(-1)^2}}=\dfrac{\lvert c-1\rvert}{\sqrt{5}}.$$

**Étape 2 — Résoudre l'équation.**
On veut $\dfrac{\lvert c-1\rvert}{\sqrt{5}}=\sqrt{5}$, soit $\lvert c-1\rvert=5$. Donc $c=6$ ou $c=-4$.

**Étape 3 — Choisir la plus petite valeur et vérifier.**
La plus petite solution est $-4$ ; pour $c=-4$, $d(d,d_{-4})=\dfrac{\lvert -5\rvert}{\sqrt{5}}=\dfrac{5}{\sqrt{5}}=\sqrt{5}$.

> **Conclusion.** La plus petite valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Déterminer les frontières de la bande.**
$d(M,d)\le 2 \iff \lvert 3x+4y-10\rvert\le 10 \iff 0\le 3x+4y\le 20$. Les frontières sont $\Delta_1 : 3x+4y=0$ et $\Delta_2 : 3x+4y-20=0$.

**Étape 2 — Équation de la perpendiculaire à $d$ passant par $A$.**
Un vecteur normal à $d$ est $(3\,;\,4)$, donc $\Delta$ a pour vecteur normal $(4\,;\,-3)$ : $4(x-2)-3(y-1)=0$, soit $4x-3y-5=0$.

**Étape 3 — Intersecter avec la bonne frontière.**
Le point d'abscisse supérieure à $2$ est sur $\Delta_2$. Le système $3x+4y=20$ et $4x-3y=5$ donne $25x=80$, donc $x=3{,}2$ (et $y=2{,}6$).

> **Conclusion.** L'abscisse du point $P$ est $\boxed{3.2}$.`,
    r`**Étape 1 — Exprimer la distance de $O$ à $d_m$.**
Avec $a=m+2$, $b=-(m+1)$ et $c=-1$ :
$$d(O,d_m)=\dfrac{\lvert -1\rvert}{\sqrt{(m+2)^2+(m+1)^2}}=\dfrac{1}{\sqrt{(m+2)^2+(m+1)^2}}.$$

**Étape 2 — Étudier le dénominateur.**
$$(m+2)^2+(m+1)^2=2m^2+6m+5=2\left(m+\dfrac{3}{2}\right)^2+\dfrac{1}{2}.$$
Ce dénominateur est minimal pour $m=-\dfrac{3}{2}$.

**Étape 3 — Conclure et vérifier.**
La distance est donc maximale pour $m=-\dfrac{3}{2}$ ; elle vaut alors $\sqrt{2}$. Pour cette valeur, $d_m : x+y-2=0$ passe par $A(1\,;\,1)$ et est perpendiculaire à $(OA)$.

> **Conclusion.** La distance est maximale pour $m=\boxed{-1.5}$.`,
    r`**Étape 1 — Calculer la distance de $A$ à $d$.**
$$d(A,d)=\dfrac{\lvert 3\times 3+4\times 0-5\rvert}{5}=\dfrac{4}{5}=0{,}8.$$

**Étape 2 — Majorer $d(M,d)$ dans le disque.**
Pour tout point $M$ tel que $AM\le 2$, l'inégalité du cours donne $d(M,d)\le d(A,d)+AM\le 0{,}8+2=2{,}8=\dfrac{14}{5}$.

**Étape 3 — La borne est atteinte.**
Le point $M(4{,}2\,;\,1{,}6)$ vérifie $AM=2$ et $d(M,d)=\dfrac{\lvert 12{,}6+6{,}4-5\rvert}{5}=\dfrac{14}{5}$ : la borne est atteinte, donc $r=\dfrac{14}{5}$ (proposition B). A oublie $d(A,d)$, C et D surestiment.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{14}{5}$ ».`,
    r`**Étape 1 — Frontières de $B$.**
$d(M,d)\le 2 \iff \lvert 3x+4y-12\rvert\le 10 \iff 2\le 3x+4y\le 22$. Les frontières sont $\Delta_1 : 3x+4y-2=0$ et $\Delta_2 : 3x+4y-22=0$.

**Étape 2 — Le point $A$ appartient à $B$.**
$d(A,d)=\dfrac{\lvert 12+4-12\rvert}{5}=0{,}8\le 2$, donc $A(4\,;\,1)\in B$.

**Étape 3 — Distances aux deux frontières.**
$d(A,\Delta_1)=\dfrac{\lvert 12+4-2\rvert}{5}=\dfrac{14}{5}=2{,}8$ et $d(A,\Delta_2)=\dfrac{\lvert 12+4-22\rvert}{5}=\dfrac{6}{5}=1{,}2$. La plus petite des deux, $1{,}2$, est la distance de $A$ au bord de la bande.

> **Conclusion.** La distance du point $A$ au bord de la bande est $\boxed{1.2}$.`,
    r`**Étape 1 — Tester A et C.**
$$d(A,d)=\dfrac{\lvert 4+3+5\rvert}{\sqrt{4^2+(-3)^2}}=\dfrac{12}{5}=2{,}4.$$
A est vraie ; comme $2{,}4>2$, C est fausse.

**Étape 2 — Étudier le demi-plan.**
En $O(0\,;\,0)$ : $4x-3y+5=5>0$, donc $O$ est dans le demi-plan ouvert $4x-3y+5>0$ : B est vraie.

**Étape 3 — Tester D.**
$d(M,d)\le 2 \iff \lvert 4x-3y+5\rvert\le 10$. Du côté où $4x-3y+5>0$, la frontière est $4x-3y+5=10$, soit $4x-3y-5=0$, et non $4x-3y+17=0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d(A,d)=\dfrac{12}{5}$ » et la proposition B : « $O$ appartient au demi-plan ouvert $4x-3y+5>0$. ».`,
  ],
  "1re-geometrie-reperee-p4-s0": [
    r`**Étape 1 — Rappeler la définition.**
Un point $M$ vérifie $MA=MB$ si et seulement s'il est à égale distance de $A$ et de $B$. L'ensemble cherché est donc la médiatrice du segment $[AB]$, c'est-à-dire la droite perpendiculaire à $(AB)$ passant par le milieu de $[AB]$.
**Étape 2 — Éliminer les autres propositions.**
A : les points de $(AB)$ ne sont pas équidistants de $A$ et de $B$. B : le cercle de diamètre $[AB]$ contient $A$, or $AA=0 \neq AB$. D : cette parallèle ne passe pas par le milieu de $[AB]$.

> **Conclusion.** La bonne réponse est la proposition C : « la médiatrice du segment $[AB]$ ».`,
    r`**Étape 1 — Écrire l'égalité $MA^2=MB^2$.**
Pour $M(x\,;\,y)$, $MA=MB$ équivaut à
$$(x-1)^2+(y-1)^2=(x-5)^2+(y-3)^2.$$
**Étape 2 — Développer et réduire.**
Les termes $x^2$ et $y^2$ disparaissent :
$$-2x+1-2y+1=-10x+25-6y+9,$$
soit $8x+4y-32=0$, ou encore $2x+y-8=0$.
**Étape 3 — Isoler $y$ et vérifier.**
On obtient $y=-2x+8$. Le milieu de $[AB]$ est $I(3\,;\,2)$ et $-2\times3+8=2$ : la droite passe par $I$. Son vecteur normal $(2\,;\,1)$ est colinéaire à $\overrightarrow{AB}(4\,;\,2)$.

> **Conclusion.** L'équation réduite est $y=\boxed{-2x+8}$.`,
    r`**Étape 1 — Écrire l'équation de la médiatrice.**
On a $\overrightarrow{AB}(6\,;\,2)$. L'équation est
$$2\times6\,x+2\times2\,y+(-2)^2+1^2-4^2-3^2=0,$$
soit $12x+4y-20=0$, ou encore $3x+y-5=0$.
**Étape 2 — Remplacer par les coordonnées de $M$.**
Le point $M(3\,;\,y)$ vérifie $3\times3+y-5=0$, donc $y=-4$.
**Étape 3 — Vérifier.**
$MA^2=(3+2)^2+(-4-1)^2=25+25=50$ et $MB^2=(3-4)^2+(-4-3)^2=1+49=50$. Ainsi $MA=MB$.

> **Conclusion.** On obtient $\boxed{-4}$.`,
    r`**Étape 1 — Placer le milieu.**
$A(0\,;\,-1)$ et $B(0\,;\,5)$ ont la même abscisse : la droite $(AB)$ est verticale. Le milieu de $[AB]$ est
$$I\left(\frac{0+0}{2}\,;\,\frac{-1+5}{2}\right)=(0\,;\,2).$$
**Étape 2 — Utiliser la perpendicularité.**
La médiatrice est perpendiculaire à la droite verticale $(AB)$, donc elle est horizontale et passe par $I$ : son équation est $y=2$.
**Étape 3 — Vérifier par le calcul.**
Pour $M(x\,;\,y)$, $MA^2=MB^2$ donne $x^2+(y+1)^2=x^2+(y-5)^2$, soit $2y+1=-10y+25$, d'où $12y=24$ et $y=2$.

> **Conclusion.** L'équation de la médiatrice est $\boxed{y=2}$ ; la réponse attendue est « y=2 ».`,
    r`**Étape 1 — Identifier un vecteur normal.**
Une droite $ax+by+c=0$ a pour vecteur normal $\vec{n}(a\,;\,b)$ : ici $\vec{n}(2\,;\,-3)$ est normal à la médiatrice.
**Étape 2 — Faire le lien avec $\overrightarrow{AB}$.**
La médiatrice est perpendiculaire à $(AB)$, donc $\overrightarrow{AB}$ est aussi normal à la médiatrice : il est colinéaire à $(2\,;\,-3)$.
**Étape 3 — Éliminer les autres vecteurs.**
$(3\,;\,2)$ et $(-3\,;\,2)$ ne sont pas colinéaires à $(2\,;\,-3)$. $(2\,;\,3)$ non plus, car $2\times3-(-3)\times2=12 \neq 0$. Seul $\binom{2}{-3}$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{2}{-3}$ ».`,
    r`**Étape 1 — Calculer le milieu de $[AB]$.**
$I\left(\dfrac{-1+3}{2}\,;\,\dfrac{4+2}{2}\right)=(1\,;\,3)$.
**Étape 2 — Déterminer $c$.**
La médiatrice passe par $I$, donc ses coordonnées vérifient l'équation :
$$2\times1-3+c=0 \iff c=1.$$
L'équation est donc $2x-y+1=0$.
**Étape 3 — Vérifier la perpendicularité.**
Le vecteur normal $(2\,;\,-1)$ et $\overrightarrow{AB}(4\,;\,-2)$ sont colinéaires, car $\overrightarrow{AB}=2\,(2\,;\,-1)$. La droite est bien perpendiculaire à $(AB)$ et passe par $I$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, la médiatrice de $[AB]$ est perpendiculaire à $(AB)$ et passe par le milieu de $[AB]$ : A est vraie. C'est aussi l'ensemble des points $M$ tels que $MA=MB$ : B est vraie.
**Étape 2 — Vérifier C.**
Une droite perpendiculaire à $(AB)$ a pour vecteur normal un vecteur directeur de $(AB)$, donc $\overrightarrow{AB}$ : C est vraie.
**Étape 3 — Réfuter D.**
Pour $M=A$, $MA=0$ et $MB=AB>0$ car $A \neq B$ : $A$ n'est pas équidistant de $A$ et $B$, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La médiatrice de $[AB]$ est perpendiculaire à la droite $(AB)$. », la proposition B : « Tout point de la médiatrice de $[AB]$ est à égale distance de $A$ et de $B$. » et la proposition C : « Un vecteur normal à la médiatrice de $[AB]$ est colinéaire à $\overrightarrow{AB}$. ».`,
    r`**Étape 1 — Équation de la médiatrice.**
Avec $A(1\,;\,-2)$ et $B(5\,;\,4)$, on a $\overrightarrow{AB}(4\,;\,6)$ et
$$2\times4\,x+2\times6\,y+1^2+(-2)^2-5^2-4^2=0,$$
soit $8x+12y-36=0$, c'est-à-dire $2x+3y-9=0$.
**Étape 2 — Injecter les coordonnées de $M$.**
$M(m\,;\,5)$ est sur la médiatrice si et seulement si $2m+3\times5-9=0$, soit $2m+6=0$, d'où $m=-3$.
**Étape 3 — Vérification.**
Pour $M(-3\,;\,5)$ : $MA^2=(-4)^2+7^2=65$ et $MB^2=(-8)^2+1^2=65$. Donc $MA=MB$.

> **Conclusion.** On obtient $\boxed{-3}$.`,
    r`**Étape 1 — Traduire la condition.**
$M$ équidistant de $A$, $B$, $C$ est sur les médiatrices du triangle. Or $ABC$ est rectangle en $A$ car $AB^2+AC^2=16+9=25=BC^2$.
**Étape 2 — Utiliser le milieu de l'hypoténuse.**
Dans un triangle rectangle, le milieu de l'hypoténuse est équidistant des trois sommets. Ici le milieu de $[BC]$ est
$$M\left(\frac{4+0}{2}\,;\,\frac{0+3}{2}\right)=(2\,;\,1{,}5).$$
**Étape 3 — Vérifier et éliminer.**
$MA^2=MB^2=MC^2=6{,}25$. Les autres points échouent : par exemple $(2\,;\,0)$ donne $MA=2$ mais $MC=3$.

> **Conclusion.** La bonne réponse est la proposition D : « $(2\,;\,1{,}5)$ ».`,
    r`**Étape 1 — Équation de la médiatrice.**
Ici $\overrightarrow{AB}(4\,;\,-2)$ et
$$2\times4\,x+2\times(-2)\,y+1^2+3^2-5^2-1^2=0,$$
soit $8x-4y-16=0$, ou encore $2x-y-4=0$.
**Étape 2 — Intersection avec l'axe des abscisses.**
Un point de cet axe a une ordonnée nulle. En posant $y=0$ : $2x-4=0$, donc $x=2$. Le point est $M(2\,;\,0)$.
**Étape 3 — Vérifier.**
$MA^2=(2-1)^2+(0-3)^2=1+9=10$ et $MB^2=(2-5)^2+(0-1)^2=9+1=10$. Ainsi $MA=MB$.

> **Conclusion.** L'abscisse de $M$ est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le milieu.**
Le milieu de $[AB]$ est $I\left(\dfrac{2+6}{2}\,;\,\dfrac{-1+3}{2}\right)=(4\,;\,1)$. La médiatrice passe par $I$.
**Étape 2 — Trouver le coefficient directeur.**
$\overrightarrow{AB}(4\,;\,4)$ dirige $(AB)$, de coefficient directeur $1$. La médiatrice lui est perpendiculaire : $a\times1=-1$, donc $a=-1$, et son équation est $y=-x+b$.
**Étape 3 — Déterminer $b$ et vérifier.**
En remplaçant par $I(4\,;\,1)$ : $1=-4+b$, donc $b=5$. En développant $MA^2=MB^2$, on retrouve bien $x+y-5=0$.

> **Conclusion.** L'expression demandée est $\boxed{-x+5}$.`,
    r`**Étape 1 — Équation de la médiatrice.**
Avec $A(-1\,;\,2)$ et $B(3\,;\,4)$, on a $\overrightarrow{AB}(4\,;\,2)$ et
$$2\times4\,x+2\times2\,y+(-1)^2+2^2-3^2-4^2=0,$$
soit $8x+4y-20=0$, c'est-à-dire $2x+y-5=0$.
**Étape 2 — Tester chaque point.**
$M_1(2\,;\,2)$ : $4+2-5=1\neq0$, donc $M_1$ n'y est pas. $M_2(1\,;\,3)$ : $2+3-5=0$. $M_3(0\,;\,5)$ : $0+5-5=0$. $M_4(3\,;\,-1)$ : $6-1-5=0$.
**Étape 3 — Conclure.**
Les points $M_2$, $M_3$ et $M_4$ vérifient l'équation : ils appartiennent à la médiatrice.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $M_2(1\,;\,3)$ », la proposition C : « $M_3(0\,;\,5)$ » et la proposition D : « $M_4(3\,;\,-1)$ ».`,
    r`**Étape 1 — Poser le point cherché.**
Un point de l'axe des ordonnées a pour coordonnées $M(0\,;\,y)$. La condition $MA=MB$ équivaut à $MA^2=MB^2$.
**Étape 2 — Écrire et résoudre l'équation.**
$$(0+2)^2+(y-3)^2=(0-4)^2+(y-1)^2.$$
En développant : $4+y^2-6y+9=16+y^2-2y+1$, soit $-6y+13=-2y+17$, donc $-4y=4$ et $y=-1$.
**Étape 3 — Vérifier.**
Pour $M(0\,;\,-1)$ : $MA^2=4+(-4)^2=20$ et $MB^2=16+(-2)^2=20$. Donc $M$ est bien équidistant de $A$ et de $B$.

> **Conclusion.** L'ordonnée cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Traduire l'équidistance.**
$M$ équidistant de $A$, $B$ et $C$ est l'intersection des médiatrices du triangle $ABC$. $A$ et $B$ ont la même ordonnée : la médiatrice de $[AB]$ est la droite verticale $x=3$.
**Étape 2 — Équation de la médiatrice de $[AC]$.**
Le milieu de $[AC]$ est $(1\,;\,2)$ et $\overrightarrow{AC}(2\,;\,4)$. L'équation est
$$4x+8y+0^2+0^2-2^2-4^2=0,$$
soit $x+2y-5=0$.
**Étape 3 — Résoudre.**
Avec $x=3$ : $3+2y-5=0$, donc $y=1$. Ainsi $M(3\,;\,1)$.
**Étape 4 — Vérifier.**
$MA^2=9+1=10$, $MB^2=9+1=10$, $MC^2=1+9=10$. Donc $MA=MB=MC$.

> **Conclusion.** L'ordonnée de $M$ est $\boxed{1}$.`,
    r`**Étape 1 — Écrire $MA^2=MB^2$.**
Pour $M(x\,;\,y)$, l'égalité $MA=MB$ équivaut à
$$(x+3)^2+(y-2)^2=(x-1)^2+(y+4)^2.$$
**Étape 2 — Développer et réduire.**
En développant : $x^2+6x+9+y^2-4y+4=x^2-2x+1+y^2+8y+16$, soit
$$8x-12y-4=0,$$
puis en divisant par $4$ : $2x-3y-1=0$.
**Étape 3 — Isoler $y$ et vérifier.**
On obtient $3y=2x-1$, donc $y=\dfrac{2x}{3}-\dfrac{1}{3}$. Le milieu $I(-1\,;\,-1)$ vérifie $2(-1)-3(-1)-1=0$.

> **Conclusion.** L'équation réduite est $\boxed{y=\dfrac{2x}{3}-\dfrac{1}{3}}$, soit $y=2x/3-1/3$.`,
    r`**Étape 1 — Équation de la médiatrice.**
Le milieu de $[AB]$ est $I(3\,;\,0)$ et $\overrightarrow{AB}(8\,;\,-6)$. L'équation est
$$16x-12y+(-1)^2+3^2-7^2-(-3)^2=0,$$
soit $16x-12y-48=0$, ou encore $4x-3y-12=0$.
**Étape 2 — Trouver $P$ et $Q$.**
Pour $x=0$ : $-3y=12$, donc $P(0\,;\,-4)$. Pour $y=0$ : $4x=12$, donc $Q(3\,;\,0)$.
**Étape 3 — Calculer l'aire.**
Le triangle $OPQ$ est rectangle en $O$ avec $OP=4$ et $OQ=3$, donc son aire vaut $\dfrac{4\times3}{2}=6$. Les valeurs $3$, $4{,}5$ et $12$ sont exclues.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Équation de la médiatrice.**
$\overrightarrow{AB}(4\,;\,-4)$ et le milieu est $I(1\,;\,0)$. L'équation $MA^2=MB^2$ donne $8x-8y+(1+4)-(9+4)=0$, soit $x-y-1=0$, c'est-à-dire $y=x-1$ : A est vraie.
**Étape 2 — Tester le point $M$ et le milieu.**
Pour $M(4\,;\,3)$ : $4-3-1=0$, donc $M$ est sur la médiatrice : B est vraie. Le milieu $I(1\,;\,0)$ vérifie $1-0-1=0$ : C est vraie.
**Étape 3 — Réfuter D.**
La droite $y=-x+1$ passe par $A(-1\,;\,2)$ et $B(3\,;\,-2)$ : c'est la droite $(AB)$, pas la médiatrice. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation réduite de la médiatrice de $[AB]$ est $y=x-1$. », la proposition B : « Le point $M(4\,;\,3)$ appartient à la médiatrice de $[AB]$. » et la proposition C : « Le milieu de $[AB]$, de coordonnées $(1\,;\,0)$, appartient à la médiatrice de $[AB]$. ».`,
    r`**Étape 1 — Traduire la condition.**
$M(1\,;\,2)$ appartient à la médiatrice de $[AB]$ si et seulement si $MA=MB$, c'est-à-dire $MA^2=MB^2$.
**Étape 2 — Calculer les deux carrés.**
$$MA^2=(1-m)^2+(2-3)^2=m^2-2m+2,$$
$$MB^2=(1-5)^2+(2-m)^2=16+m^2-4m+4=m^2-4m+20.$$
**Étape 3 — Résoudre.**
L'égalité donne $m^2-2m+2=m^2-4m+20$, soit $2m=18$, donc $m=9$.
**Étape 4 — Vérifier.**
Pour $m=9$, $A(9\,;\,3)$ et $B(5\,;\,9)$ : $MA^2=8^2+1^2=65$ et $MB^2=4^2+7^2=65$, avec $A \neq B$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Rappeler la propriété.**
Le centre du cercle circonscrit est le point d'intersection des médiatrices du triangle : il est équidistant des trois sommets.
**Étape 2 — Médiatrice de $[AB]$.**
Le milieu de $[AB]$ est $(1\,;\,2)$. L'équation $MA^2=MB^2$ donne $12x+4y+(-2)^2+1^2-4^2-3^2=0$, soit $12x+4y-20=0$, donc $3x+y-5=0$ et $y=-3x+5$.
**Étape 3 — Médiatrice de $[AC]$.**
Le milieu de $[AC]$ est $(0\,;\,-1)$ et $\overrightarrow{AC}(4\,;\,-4)$ : $8x-8y+(4+1)-(4+9)=0$, soit $x-y-1=0$, donc $y=x-1$.
**Étape 4 — Intersection et vérification.**
$-3x+5=x-1$ donne $x=1{,}5$ puis $y=0{,}5$. Pour $\Omega(1{,}5\,;\,0{,}5)$ : $\Omega A^2=12{,}25+0{,}25=12{,}5$, $\Omega B^2=6{,}25+6{,}25=12{,}5$ et $\Omega C^2=0{,}25+12{,}25=12{,}5$.

> **Conclusion.** La bonne réponse est la proposition C : « $(1{,}5\,;\,0{,}5)$ ».`,
    r`**Étape 1 — Médiatrice de $[AB]$.**
Avec $A(-2\,;\,1)$ et $B(4\,;\,3)$, le milieu est $(1\,;\,2)$ et $\overrightarrow{AB}(6\,;\,2)$. L'équation est $12x+4y+4+1-16-9=0$, soit $12x+4y-20=0$, ou encore $3x+y-5=0$.
**Étape 2 — Médiatrice de $[AC]$.**
Le milieu de $[AC]$ est $(-0{,}5\,;\,4)$ et $\overrightarrow{AC}(3\,;\,6)$. L'équation est $6x+12y+5-50=0$, soit $6x+12y-45=0$, ou $2x+4y-15=0$.
**Étape 3 — Intersection.**
De $3x+y-5=0$ on tire $y=5-3x$. Alors $2x+4(5-3x)-15=0$, donc $-10x+5=0$, d'où $x=0{,}5$ puis $y=3{,}5$. Ainsi $\Omega(0{,}5\,;\,3{,}5)$.
**Étape 4 — Vérification.**
$\Omega B^2=3{,}5^2+0{,}5^2=12{,}5$ et $\Omega C^2=0{,}5^2+3{,}5^2=12{,}5$, donc $\Omega B=\Omega C$ : $\Omega$ est sur la médiatrice de $[BC]$.

> **Conclusion.** La réponse est « oui » : le point $\Omega$ appartient à la médiatrice de $[BC]$.`,
  ],
  "1re-geometrie-reperee-p4-s1": [
    r`**Étape 1 — Appliquer la formule du cours.**
Le cercle de centre $\Omega(x_0\,;\,y_0)$ et de rayon $r$ a pour équation $(x-x_0)^2+(y-y_0)^2=r^2$. Ici $x_0=2$, $y_0=-3$ et $r=5$, donc
$$(x-2)^2+(y-(-3))^2=5^2,$$
soit $(x-2)^2+(y+3)^2=25$.

**Étape 2 — Éliminer les distracteurs.**
A n'élève pas le rayon au carré : il utilise $5$ au lieu de $25$. B correspond au centre $(-2\,;\,3)$ et D au centre $(2\,;\,3)$ : deux erreurs de signe dans les parenthèses.

**Étape 3 — Vérifier.**
Le point $(7\,;\,-3)$ donne $(7-2)^2+(-3+3)^2=25$ : il est bien à distance $5$ de $\Omega$.

> **Conclusion.** La bonne réponse est la proposition C : « $(x-2)^2+(y+3)^2=25$ ».`,
    r`**Étape 1 — Reconnaître la forme canonique.**
L'équation $(x-4)^2+(y+1)^2=9$ est de la forme $(x-x_0)^2+(y-y_0)^2=r^2$, avec $x_0=4$, $y_0=-1$ et $r^2=9$.

**Étape 2 — En déduire le rayon.**
Le rayon est un nombre strictement positif dont le carré vaut $9$, donc $r=\sqrt{9}=3$. Le cercle a pour centre $\Omega(4\,;\,-1)$.

**Étape 3 — Vérifier.**
Le point de coordonnées $(7\,;\,-1)$ vérifie $(7-4)^2+(-1+1)^2=9$, et sa distance à $\Omega$ vaut bien $3$.

> **Conclusion.** Le rayon du cercle est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la distance au centre.**
Le centre du cercle est $\Omega(1\,;\,2)$. Pour $A(4\,;\,-2)$ :
$$A\Omega^2=(4-1)^2+(-2-2)^2=3^2+(-4)^2=9+16=25.$$

**Étape 2 — Comparer au rayon.**
L'équation donne $r^2=25$, donc $r=5$. On a $A\Omega^2=25=r^2$, d'où $A\Omega=5$.

**Étape 3 — Conclure.**
Un point appartient au cercle si et seulement si sa distance au centre est égale au rayon. C'est le cas pour $A$.

> **Conclusion.** La réponse est « oui » : le point $A$ appartient au cercle $\mathcal{C}$.`,
    r`**Étape 1 — Développer l'équation réduite.**
$(x+1)^2+(y-3)^2=16$ donne $x^2+2x+1+y^2-6y+9=16$, soit
$$x^2+y^2+2x-6y-6=0.$$

**Étape 2 — Identifier le coefficient $\gamma$.**
En comparant à $x^2+y^2+\alpha x+\beta y+\gamma=0$, on lit $\alpha=2$, $\beta=-6$ et $\gamma=-6$. On retrouve aussi $\gamma=x_0^2+y_0^2-r^2=1+9-16=-6$.

**Étape 3 — Vérifier avec $\delta$.**
$\delta=\alpha^2+\beta^2-4\gamma=4+36+24=64>0$ : l'ensemble est bien un cercle, de rayon $\dfrac{\sqrt{64}}{2}=4$.

> **Conclusion.** La valeur cherchée est $\boxed{-6}$.`,
    r`**Étape 1 — Identifier les coefficients.**
On a $\alpha=-6$, $\beta=2$ et $\gamma=6$.

**Étape 2 — Calculer $\delta$.**
$$\delta=\alpha^2+\beta^2-4\gamma=(-6)^2+2^2-4\times6=36+4-24=16.$$
Comme $\delta>0$, l'ensemble est un cercle, de centre $\left(-\dfrac{\alpha}{2}\,;\,-\dfrac{\beta}{2}\right)=(3\,;\,-1)$ et de rayon $\dfrac{\sqrt{16}}{2}=2$.

**Étape 3 — Éliminer les autres propositions.**
A est faux car $\delta>0$ et non $\delta<0$ ; C est faux car $\delta\neq0$ ; D inverse les signes du centre. La forme canonique est $(x-3)^2+(y+1)^2=4$.

> **Conclusion.** La bonne réponse est la proposition B : « le cercle de centre $\Omega(3\,;\,-1)$ et de rayon $2$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ et en $y$.**
$$x^2+y^2+10x-4y+13=0 \iff (x^2+10x)+(y^2-4y)+13=0.$$

**Étape 2 — Compléter les carrés.**
On écrit $x^2+10x=(x+5)^2-25$ et $y^2-4y=(y-2)^2-4$. L'équation devient
$$(x+5)^2-25+(y-2)^2-4+13=0,$$
soit $(x+5)^2+(y-2)^2=16$.

**Étape 3 — Lire le rayon et contrôler.**
C'est un cercle de centre $(-5\,;\,2)$ dont le rayon vérifie $r^2=16$, donc $r=4$. On contrôle avec $\delta=10^2+(-4)^2-4\times13=100+16-52=64$, qui redonne $r=\dfrac{\sqrt{64}}{2}=4$.

> **Conclusion.** Le rayon du cercle est $\boxed{4}$.`,
    r`**Étape 1 — Compléter le carré en $x$.**
On a $x^2-8x=(x-4)^2-16$.

**Étape 2 — Compléter le carré en $y$.**
On a $y^2+2y=(y+1)^2-1$. En reportant dans l'équation :
$$(x-4)^2+(y+1)^2-16-1-8=0.$$

**Étape 3 — Isoler la somme des carrés.**
On obtient $(x-4)^2+(y+1)^2=25$. La forme demandée est donc $(x-4)^2+(y+1)^2=k$ avec $k=25$ : c'est le cercle de centre $(4\,;\,-1)$ et de rayon $5$.

**Étape 4 — Vérifier.**
Le point $(4\,;\,4)$ donne $(4-4)^2+(4+1)^2=25$ et vérifie l'équation initiale : $16+16-32+8-8=0$.

> **Conclusion.** La valeur de $k$ est $\boxed{25}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Ici $\alpha=2$, $\beta=4$ et $\gamma=10$.

**Étape 2 — Calculer $\delta$.**
$$\delta=\alpha^2+\beta^2-4\gamma=2^2+4^2-4\times10=4+16-40=-20.$$
Comme $\delta<0$, l'équation équivaut à $(x+1)^2+(y+2)^2=-5$ : une somme de deux carrés ne peut pas être strictement négative, donc aucun point ne convient.

**Étape 3 — Éliminer les distracteurs.**
A et B proposent des cercles, exclus par $\delta<0$ ; C correspond à $\delta=0$, ce qui n'est pas le cas ici puisque $\delta=-20$.

> **Conclusion.** La bonne réponse est la proposition D : « l'ensemble vide ».`,
    r`**Étape 1 — Compléter les carrés.**
On a $x^2-2x=(x-1)^2-1$ et $y^2+4y=(y+2)^2-4$. L'équation devient
$$(x-1)^2+(y+2)^2-5+k=0,$$
soit $(x-1)^2+(y+2)^2=5-k$.

**Étape 2 — Traduire la condition sur le rayon.**
L'ensemble est un cercle de rayon $3$ si et seulement si $5-k=3^2=9$.

**Étape 3 — Résoudre et vérifier.**
On obtient $k=5-9=-4$. Avec $\delta=(-2)^2+4^2-4(-4)=4+16+16=36$, le rayon vaut bien $\dfrac{\sqrt{36}}{2}=3$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Trouver le centre.**
$[AB]$ est un diamètre, donc son milieu $I$ est le centre : $I\left(\dfrac{-1+5}{2}\,;\,\dfrac{2-4}{2}\right)=(2\,;\,-1)$.

**Étape 2 — Calculer le rayon.**
$AB^2=(5+1)^2+(-4-2)^2=36+36=72$, donc $AB=6\sqrt{2}$ et le rayon vaut la moitié : $r=3\sqrt{2}$. Ainsi $r^2=18$.

**Étape 3 — Écrire l'équation et éliminer.**
Le cercle a pour équation $(x-2)^2+(y+1)^2=18$. B utilise $r^2=72$ sans diviser par $4$, C se trompe sur les signes du centre et D prend $r=6$ au lieu de $3\sqrt{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-2)^2+(y+1)^2=18$ ».`,
    r`**Étape 1 — Compléter les carrés.**
On a $x^2-6x=(x-3)^2-9$ et $y^2+2y=(y+1)^2-1$, donc
$$(x-3)^2+(y+1)^2=10-m.$$

**Étape 2 — Discuter selon le signe de $10-m$.**
- Si $m<10$, $10-m>0$ : $E_m$ est un cercle de centre $(3\,;\,-1)$ et de rayon $\sqrt{10-m}$. Pour $m=9$, le rayon vaut $\sqrt{1}=1\neq3$ : A est fausse. Pour $m=0$, le rayon vaut $\sqrt{10}\neq10$ : D est fausse.
- Si $m=10$, $E_m$ se réduit au point $(3\,;\,-1)$ : C est vraie.
- Si $m>10$, $10-m<0$ et $E_m$ est vide : B est vraie.

**Étape 3 — Contrôler avec $\delta$.**
$\delta=36+4-4m=40-4m$ : positif pour $m<10$, nul pour $m=10$, négatif pour $m>10$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $m>10$, alors $E_m$ est vide. » et la proposition C : « Si $m=10$, alors $E_m$ est constitué d'un seul point. ».`,
    r`**Étape 1 — Traduire l'appartenance de $O$.**
Le centre du cercle est $\Omega(1\,;\,-b)$. Le point $O(0\,;\,0)$ appartient à $\mathcal{C}$ si et seulement si
$$(0-1)^2+(0+b)^2=10,$$
soit $1+b^2=10$.

**Étape 2 — Résoudre.**
On obtient $b^2=9$, donc $b=3$ ou $b=-3$. Comme $b$ est strictement positif, on retient $b=3$.

**Étape 3 — Vérifier.**
Pour $b=3$, $\mathcal{C}$ a pour équation $(x-1)^2+(y+3)^2=10$ et $O$ vérifie $(-1)^2+3^2=10$. Le rayon vaut $\sqrt{10}$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'appartenance à $\mathcal{D}$.**
Un point de $\mathcal{D}$ a pour coordonnées $(x\,;\,4)$. Il appartient à $\mathcal{C}$ si et seulement si
$$(x-1)^2+(4-1)^2=25,$$
soit $(x-1)^2=16$.

**Étape 2 — Résoudre.**
$x-1=4$ ou $x-1=-4$, donc $x=5$ ou $x=-3$. Les points communs à $\mathcal{C}$ et à $\mathcal{D}$ sont $(5\,;\,4)$ et $(-3\,;\,4)$.

**Étape 3 — Éliminer les autres points.**
Pour $C(4\,;\,4)$ : $(4-1)^2+(4-1)^2=9+9=18\neq25$. Pour $D(-4\,;\,4)$ : $(-5)^2+3^2=34\neq25$. Ces deux points ne sont pas sur $\mathcal{C}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(-3\,;\,4)$ » et la proposition B : « $B(5\,;\,4)$ ».`,
    r`**Étape 1 — Développer l'équation de $\mathcal{C}_2$.**
$x^2+(y-4)^2=9 \iff x^2+y^2-8y+16=9 \iff x^2+y^2-8y+7=0$.

**Étape 2 — Soustraire membre à membre.**
Un point $M$ commun vérifie $x^2+y^2=25$ et $x^2+y^2-8y+7=0$. En remplaçant $x^2+y^2$ par $25$ dans la seconde équation :
$$25-8y+7=0,$$
soit $8y=32$, d'où $y=4$.

**Étape 3 — Vérifier.**
Avec $y=4$, la première équation donne $x^2+16=25$, donc $x=3$ ou $x=-3$. Les points $(3\,;\,4)$ et $(-3\,;\,4)$ ont bien pour ordonnée $4$.

> **Conclusion.** L'ordonnée de $M$ est $\boxed{4}$.`,
    r`**Étape 1 — Exprimer les coordonnées de $I$.**
Soit $M(x\,;\,y)$ un point de $\mathcal{C}$, avec $x^2+y^2=9$. Le milieu de $[AM]$ est $I\left(\dfrac{x+4}{2}\,;\,\dfrac{y}{2}\right)$. Notons $I(X\,;\,Y)$.

**Étape 2 — Exprimer $x$ et $y$ en fonction de $X$ et $Y$.**
On a $x=2X-4$ et $y=2Y$. En reportant dans $x^2+y^2=9$ :
$$(2X-4)^2+4Y^2=9 \iff 4(X-2)^2+4Y^2=9,$$
soit $(X-2)^2+Y^2=\dfrac{9}{4}=2{,}25$.

**Étape 3 — Conclure et éliminer.**
L'ensemble est le cercle de centre $(2\,;\,0)$ et de rayon $1{,}5$. B oublie de diviser le rayon au carré par $4$, C se trompe sur le signe du centre, D double le rayon au lieu de le diviser par $2$.

> **Conclusion.** La bonne réponse est la proposition A : « le cercle d'équation $(x-2)^2+y^2=2{,}25$ ».`,
    r`**Étape 1 — Traduire l'appartenance de $O$ et de $A$.**
Le cercle passe par $O(0\,;\,0)$, donc $0^2+0^2+\alpha\times0+\beta\times0+\gamma=0$, soit $\gamma=0$.
Il passe par $A(1\,;\,0)$, donc $1^2+0^2+\alpha\times1+\beta\times0+\gamma=0$, soit $1+\alpha=0$ et $\alpha=-1$.

**Étape 2 — Utiliser le point $B$.**
$B(3\,;\,2)$ donne $9+4+3\alpha+2\beta+\gamma=0$, soit $13-3+2\beta=0$, donc $2\beta=-10$ et $\beta=-5$.

**Étape 3 — Calculer la somme et vérifier.**
$\alpha+\beta+\gamma=-1-5+0=-6$. En effet, $x^2+y^2-x-5y=0$ équivaut à $\left(x-\dfrac{1}{2}\right)^2+\left(y-\dfrac{5}{2}\right)^2=\dfrac{13}{2}$, avec $\delta=1+25-0=26>0$.

> **Conclusion.** La valeur de $\alpha+\beta+\gamma$ est $\boxed{-6}$.`,
    r`**Étape 1 — Traduire l'inégalité.**
$MA \le MB$ équivaut à $MA^2 \le MB^2$, car les distances sont positives :
$$(x-1)^2+(y-1)^2 \le (x-5)^2+(y-3)^2.$$

**Étape 2 — Développer et réduire.**
$x^2-2x+1+y^2-2y+1 \le x^2-10x+25+y^2-6y+9$, soit $8x+4y-32 \le 0$, puis $2x+y-8 \le 0$.

**Étape 3 — Identifier la droite frontière.**
Le bord du demi-plan est la droite d'équation $2x+y-8=0$, c'est-à-dire $y=-2x+8$. Le milieu $I(3\,;\,2)$ de $[AB]$ vérifie bien $-2\times3+8=2$.

> **Conclusion.** L'équation réduite de la droite frontière est $\boxed{y=-2x+8}$.`,
    r`**Étape 1 — Identifier le centre et le rayon.**
$\mathcal{C}$ a pour centre $\Omega(3\,;\,-2)$ et pour rayon $r=\sqrt{5}$.

**Étape 2 — Calculer $A\Omega$.**
$A$ est le point de coordonnées $(1\,;\,2)$, donc
$$A\Omega^2=(1-3)^2+(2-(-2))^2=(-2)^2+4^2=20,$$
d'où $A\Omega=\sqrt{20}=2\sqrt{5}$.

**Étape 3 — Maximiser $AM$.**
Pour tout point $M$ de $\mathcal{C}$, l'inégalité triangulaire donne $AM \le A\Omega+\Omega M=A\Omega+r=3\sqrt{5}$, avec égalité lorsque $M$ est le point de $\mathcal{C}$ situé sur la demi-droite $[A\Omega)$ au-delà de $\Omega$.

**Étape 4 — Calculer le carré.**
Le maximum vaut $AM=3\sqrt{5}$, donc $AM^2=9\times5=45$.

> **Conclusion.** La valeur maximale de $AM^2$ est $\boxed{45}$.`,
    r`**Étape 1 — Utiliser le centre sur l'axe des abscisses.**
Soit $\Omega(a\,;\,0)$ le centre de $\mathcal{C}$ et $r$ son rayon. Comme $\mathcal{C}$ passe par $O(0\,;\,0)$, on a $r=O\Omega=\lvert a\rvert$, donc $r^2=a^2$.

**Étape 2 — Traduire l'appartenance de $B$.**
$B(4\,;\,2)$ appartient à $\mathcal{C}$ si et seulement si
$$(4-a)^2+(2-0)^2=a^2,$$
soit $16-8a+a^2+4=a^2$, d'où $8a=20$ et $a=2{,}5$.

**Étape 3 — Conclure et vérifier.**
Ainsi $r=\lvert2{,}5\rvert=2{,}5$. Le cercle a pour équation $(x-2{,}5)^2+y^2=6{,}25$ : $O$ donne $6{,}25$ et $B$ donne $1{,}5^2+2^2=2{,}25+4=6{,}25$.

> **Conclusion.** Le rayon du cercle est $\boxed{2.5}$.`,
    r`**Étape 1 — Utiliser la hauteur issue de $C$.**
$A(-2\,;\,1)$ et $B(4\,;\,1)$ ont la même ordonnée : la droite $(AB)$ est horizontale. La hauteur issue de $C(2\,;\,-3)$ est donc la verticale d'équation $x=2$. L'orthocentre $H$ a ainsi pour abscisse $2$.

**Étape 2 — Utiliser la hauteur issue de $A$.**
La pente de $(BC)$ est $\dfrac{-4}{-2}=2$. La hauteur issue de $A$ a donc pour pente $-\dfrac{1}{2}$ et passe par $A(-2\,;\,1)$ :
$$y=-\dfrac{1}{2}(x+2)+1=-\dfrac{x}{2}.$$
Pour $x=2$, on obtient $y=-1$. Ainsi $H(2\,;\,-1)$.

**Étape 3 — Vérifier avec le cercle circonscrit.**
Le centre $G$ du cercle circonscrit vérifie $GA=GB=GC$ : $G(1\,;\,0)$ et $R^2=10$. La relation $H=A+B+C-2G$ redonne $(4\,;\,-1)-(2\,;\,0)=(2\,;\,-1)$. Les propositions A, B et C sont donc exclues.

> **Conclusion.** La bonne réponse est la proposition D : « $-1$ ».`,
  ],
  "1re-geometrie-reperee-p4-s2": [
    r`**Étape 1 — Identifier le coefficient a.**
La parabole a pour équation $y=ax^2$ avec $a=\dfrac{1}{8}$. Son foyer a pour coordonnées $\left(0\,;\,\dfrac{1}{4a}\right)$.

**Étape 2 — Calculer l'ordonnée du foyer.**
$$4a=4\times\dfrac{1}{8}=\dfrac{1}{2}\qquad\text{donc}\qquad\dfrac{1}{4a}=2.$$
Le foyer est donc $F(0\,;\,2)$.

**Étape 3 — Éliminer les distracteurs.**
A confond $a$ et $\dfrac{1}{4a}$ ; B et D donnent une abscisse non nulle ou utilisent $\dfrac{1}{2a}=4$.

> **Conclusion.** La bonne réponse est la proposition C : « $(0\,;\,2)$ ».`,
    r`**Étape 1 — Reconnaître la forme de l'équation.**
La parabole $\mathcal{P}$ a pour équation $y=ax^2$ avec $a=2$. Son foyer est le point de coordonnées $\left(0\,;\,\dfrac{1}{4a}\right)$.

**Étape 2 — Calculer l'ordonnée.**
$$4a=4\times 2=8\qquad\text{d'où}\qquad\dfrac{1}{4a}=\dfrac{1}{8}=0.125.$$
Le foyer de $\mathcal{P}$ est donc $F(0\,;\,0.125)$.

**Étape 3 — Vérifier.**
La directrice est $y=-\dfrac{1}{8}$ et le sommet est l'origine : le foyer et la directrice sont de part et d'autre de l'axe des abscisses.

> **Conclusion.** L'ordonnée du foyer est $\boxed{0.125}$.`,
    r`**Étape 1 — Identifier le coefficient a.**
La parabole $\mathcal{P}$ a pour équation $y=ax^2$ avec $a=1$. Sa directrice est la droite d'équation $y=-\dfrac{1}{4a}$.

**Étape 2 — Calculer l'ordonnée de la directrice.**
$$-\dfrac{1}{4a}=-\dfrac{1}{4\times 1}=-\dfrac{1}{4}.$$
La directrice est donc la droite horizontale d'équation $y=-\dfrac{1}{4}$, soit $y=-0.25$.

**Étape 3 — Vérifier la cohérence.**
Le foyer est $F\left(0\,;\,\dfrac{1}{4}\right)$ et le sommet $O(0\,;\,0)$ : foyer et directrice sont symétriques par rapport à l'origine.

> **Conclusion.** L'équation de la directrice est « y=-1/4 ».`,
    r`**Étape 1 — Traduire l'équidistance.**
Pour $M(x\,;\,y)$, $MF^2=x^2+(y-1)^2$ et $d(M,\mathcal{D})=\lvert y+1\rvert$ car $\mathcal{D}\colon y=-1$. Les deux membres étant positifs, la condition $MF=d(M,\mathcal{D})$ équivaut à
$$x^2+(y-1)^2=(y+1)^2.$$

**Étape 2 — Développer et simplifier.**
$$x^2+y^2-2y+1=y^2+2y+1,$$
d'où $x^2=4y$, c'est-à-dire $y=\dfrac{x^2}{4}$. On reconnaît $a=\dfrac{1}{4}$ et le foyer $\left(0\,;\,\dfrac{1}{4a}\right)=F(0\,;\,1)$.

> **Conclusion.** L'équation de la parabole est $\boxed{y = x^2/4}$.`,
    r`**Étape 1 — Identifier le coefficient a.**
La parabole a pour équation $y=ax^2$ avec $a=-\dfrac{1}{2}$. Sa directrice a pour équation $y=-\dfrac{1}{4a}$.

**Étape 2 — Calculer l'ordonnée de la directrice.**
$$4a=4\times\left(-\dfrac{1}{2}\right)=-2\qquad\text{donc}\qquad-\dfrac{1}{4a}=-\dfrac{1}{-2}=\dfrac{1}{2}.$$
La directrice est la droite d'équation $y=\dfrac{1}{2}$.

**Étape 3 — Éliminer les distracteurs.**
B oublie le signe de $a$ ; C et D utilisent $-\dfrac{a}{4}$ au lieu de $-\dfrac{1}{4a}$.

> **Conclusion.** La bonne réponse est la proposition A : « $y=\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Écrire l'équidistance.**
Pour $M(x\,;\,y)$, $MF^2=x^2+\left(y-\dfrac{1}{2}\right)^2$ et $d(M,\mathcal{D})=\left\lvert y+\dfrac{1}{2}\right\rvert$. En élevant au carré :
$$x^2+\left(y-\dfrac{1}{2}\right)^2=\left(y+\dfrac{1}{2}\right)^2.$$

**Étape 2 — Simplifier.**
$$x^2+y^2-y+\dfrac{1}{4}=y^2+y+\dfrac{1}{4}\iff x^2=2y\iff y=\dfrac{x^2}{2}.$$

**Étape 3 — Calculer l'ordonnée.**
Pour $x=4$ : $y=\dfrac{4^2}{2}=8$.

> **Conclusion.** L'ordonnée du point d'abscisse $4$ est $\boxed{8}$.`,
    r`**Étape 1 — Tester chaque point dans $y=\dfrac{x^2}{4}$.**
- $M_1(2\,;\,1)$ : $\dfrac{2^2}{4}=1$ : oui.
- $M_2\left(-3\,;\,\dfrac{9}{4}\right)$ : $\dfrac{(-3)^2}{4}=\dfrac{9}{4}$ : oui.
- $M_3\left(3\,;\,\dfrac{3}{4}\right)$ : $\dfrac{3^2}{4}=\dfrac{9}{4}\neq\dfrac{3}{4}$ : non.
- $M_4(-4\,;\,4)$ : $\dfrac{(-4)^2}{4}=4$ : oui.

**Étape 2 — Conclure.**
Seuls $M_1$, $M_2$ et $M_4$ appartiennent à $\mathcal{P}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $M_1(2\,;\,1)$ », la proposition B : « $M_2\left(-3\,;\,\dfrac{9}{4}\right)$ » et la proposition D : « $M_4(-4\,;\,4)$ ».`,
    r`**Étape 1 — Traduire l'équidistance.**
Pour $M(x\,;\,y)$, $MF^2=x^2+\left(y+\dfrac{1}{8}\right)^2$ et $d(M,\mathcal{D})=\left\lvert y-\dfrac{1}{8}\right\rvert$. Les deux membres étant positifs, la condition équivaut à
$$x^2+\left(y+\dfrac{1}{8}\right)^2=\left(y-\dfrac{1}{8}\right)^2.$$

**Étape 2 — Développer et simplifier.**
$$x^2+y^2+\dfrac{y}{4}+\dfrac{1}{64}=y^2-\dfrac{y}{4}+\dfrac{1}{64},$$
d'où $x^2+\dfrac{y}{2}=0$, soit $y=-2x^2$. On a bien $a=-2$ et $-\dfrac{1}{4a}=\dfrac{1}{8}$.

> **Conclusion.** L'équation de la parabole est $\boxed{y = -2x^2}$.`,
    r`**Étape 1 — Foyer et directrice.**
Pour $\mathcal{P}\colon y=\dfrac{x^2}{4}$, on a $a=\dfrac{1}{4}$, donc le foyer est $F\left(0\,;\,\dfrac{1}{4a}\right)=F(0\,;\,1)$ et la directrice est $\mathcal{D}\colon y=-1$.

**Étape 2 — Coordonnées de M.**
Le point $M$ de $\mathcal{P}$ d'abscisse $-6$ a pour ordonnée $y=\dfrac{(-6)^2}{4}=9$, donc $M(-6\,;\,9)$.

**Étape 3 — Calculer MF.**
Par définition, $MF=d(M,\mathcal{D})=9-(-1)=10$. On vérifie : $MF^2=(-6)^2+(9-1)^2=36+64=100$.

> **Conclusion.** La distance $MF$ vaut $\boxed{10}$.`,
    r`**Étape 1 — Foyer et directrice.**
Pour $\mathcal{P}\colon y=\dfrac{x^2}{2}$, $a=\dfrac{1}{2}$ : le foyer est $F\left(0\,;\,\dfrac{1}{4a}\right)=F\left(0\,;\,\dfrac{1}{2}\right)$ (A vraie) et la directrice est $y=-\dfrac{1}{4a}=-\dfrac{1}{2}$ (B fausse).

**Étape 2 — Axe de symétrie.**
Toute parabole $y=ax^2$ a pour axe de symétrie l'axe des ordonnées : C est vraie.

**Étape 3 — Point A(4 ; 8).**
$\dfrac{4^2}{2}=\dfrac{16}{2}=8$, donc $A(4\,;\,8)\in\mathcal{P}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Son foyer est le point $F\left(0\,;\,\dfrac{1}{2}\right)$. », la proposition C : « Son axe de symétrie est l'axe des ordonnées. » et la proposition D : « Le point $A(4\,;\,8)$ appartient à $\mathcal{P}$. ».`,
    r`**Étape 1 — Écrire l'équidistance.**
Pour $M(x\,;\,y)$, $MF^2=x^2+\left(y-\dfrac{5}{4}\right)^2$ et $d(M,\mathcal{D})=\left\lvert y+\dfrac{3}{4}\right\rvert$. En élevant au carré :
$$x^2+\left(y-\dfrac{5}{4}\right)^2=\left(y+\dfrac{3}{4}\right)^2.$$

**Étape 2 — Développer et réduire.**
$$x^2+y^2-\dfrac{5}{2}y+\dfrac{25}{16}=y^2+\dfrac{3}{2}y+\dfrac{9}{16},$$
donc $x^2-4y+1=0$, soit $y=\dfrac{x^2}{4}+\dfrac{1}{4}$.

**Étape 3 — Vérifier.**
Ici $a=\dfrac{1}{4}$ : le foyer est $F\left(0\,;\,\dfrac{1}{4}+1\right)=F\left(0\,;\,\dfrac{5}{4}\right)$ et la directrice $y=\dfrac{1}{4}-1=-\dfrac{3}{4}$.

> **Conclusion.** L'équation de la parabole est $\boxed{y = x^2/4 + 1/4}$.`,
    r`**Étape 1 — Écrire la condition.**
Pour $M(x\,;\,y)$, $MF^2=x^2+(y-3)^2$ et $d(M,\mathcal{D})=\lvert y-1\rvert$. La condition $MF=d(M,\mathcal{D})$ équivaut à
$$x^2+(y-3)^2=(y-1)^2.$$

**Étape 2 — Développer et simplifier.**
$$x^2+y^2-6y+9=y^2-2y+1\iff x^2-4y+8=0\iff y=\dfrac{x^2}{4}+2.$$

**Étape 3 — Éliminer les distracteurs.**
A donne un sommet d'ordonnée $-2$ ; B utilise $a=\dfrac{1}{2}$ au lieu de $a=\dfrac{1}{4}$ ; C donne une parabole tournée vers le bas, alors que le foyer est au-dessus de la directrice.

> **Conclusion.** La bonne réponse est la proposition D : « $y=\dfrac{x^2}{4}+2$ ».`,
    r`**Étape 1 — Points d'intersection.**
On résout $\dfrac{x^2}{4}=x+3$, soit $x^2-4x-12=0$. Le discriminant vaut $\Delta=16+48=64$, donc $x=\dfrac{4-8}{2}=-2$ ou $x=\dfrac{4+8}{2}=6$. Ainsi $A(6\,;\,9)$ et $B(-2\,;\,1)$.

**Étape 2 — Aire du triangle OAB.**
Pour $O(0\,;\,0)$, $A(6\,;\,9)$ et $B(-2\,;\,1)$ :
$$\mathcal{A}=\dfrac{1}{2}\left\lvert x_Ay_B-x_By_A\right\rvert=\dfrac{1}{2}\left\lvert 6\times 1-(-2)\times 9\right\rvert=\dfrac{24}{2}=12.$$

**Étape 3 — Vérifier.**
Les deux points sont bien sur $\mathcal{P}$ : $\dfrac{36}{4}=9$ et $\dfrac{4}{4}=1$. L'aire vaut $12$ unités d'aire.

> **Conclusion.** L'aire du triangle $OAB$ est $\boxed{12}$.`,
    r`**Étape 1 — Déterminer le coefficient a.**
Le point $A(2\,;\,3)$ appartient à $\mathcal{P}\colon y=ax^2$, donc $3=a\times 2^2=4a$, d'où $a=\dfrac{3}{4}$.

**Étape 2 — Ordonnée du foyer.**
Le foyer a pour coordonnées $\left(0\,;\,\dfrac{1}{4a}\right)$ avec
$$4a=4\times\dfrac{3}{4}=3\qquad\text{donc}\qquad\dfrac{1}{4a}=\dfrac{1}{3}.$$
Le foyer est $F\left(0\,;\,\dfrac{1}{3}\right)$.

**Étape 3 — Éliminer les distracteurs.**
B donne $a$ au lieu de $\dfrac{1}{4a}$ ; C recopie l'ordonnée de $A$ ; D confond $\dfrac{1}{4a}$ et $\dfrac{1}{a}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left(0\,;\,\dfrac{1}{3}\right)$ ».`,
    r`**Étape 1 — Écrire l'équidistance.**
Pour $M(x\,;\,y)$, $MF^2=x^2+(y-1)^2$ et $d(M,\mathcal{D})=\lvert y-3\rvert$. Les deux membres étant positifs, la condition équivaut à
$$x^2+(y-1)^2=(y-3)^2.$$

**Étape 2 — Développer et simplifier.**
$$x^2+y^2-2y+1=y^2-6y+9\iff x^2+4y-8=0\iff y=-\dfrac{x^2}{4}+2.$$

**Étape 3 — Vérifier.**
Ici $a=-\dfrac{1}{4}$ : le foyer est $F\left(0\,;\,2+\dfrac{1}{4a}\right)=F(0\,;\,1)$ et la directrice est $y=2-\dfrac{1}{4a}=3$.

> **Conclusion.** L'équation de la parabole est $\boxed{y = -x^2/4 + 2}$.`,
    r`**Étape 1 — Analyser A.**
Pour $M(x\,;\,y)$ sur $\mathcal{P}$, la définition donne $MF=d(M,\mathcal{D})$. Or $\mathcal{D}\colon y=-\dfrac{1}{4a}$, donc $d(M,\mathcal{D})=\left\lvert y+\dfrac{1}{4a}\right\rvert$ : A est vraie.

**Étape 2 — Étudier B et C.**
Si $a<0$, alors $\dfrac{1}{4a}<0$ et $-\dfrac{1}{4a}>0$ : le foyer est sous la directrice, B est fausse. Le sommet est $O(0\,;\,0)$ et non $\left(0\,;\,\dfrac{1}{4a}\right)$ : C est fausse.

**Étape 3 — Analyser D.**
L'équation $y=ax^2$ est paire : la courbe est symétrique par rapport à l'axe des ordonnées. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout point $M(x\,;\,y)$ de $\mathcal{P}$, $MF=\left\lvert y+\dfrac{1}{4a}\right\rvert$. » et la proposition D : « L'axe des ordonnées est l'axe de symétrie de $\mathcal{P}$. ».`,
    r`**Étape 1 — Traduire l'équidistance.**
Pour $M(x\,;\,x^2)$ sur $\mathcal{P}$, le projeté orthogonal sur $\mathcal{D}\colon y=-\dfrac{1}{4}$ est $H\left(x\,;\,-\dfrac{1}{4}\right)$. Ainsi $MH=x^2+\dfrac{1}{4}$ et, par définition de la parabole, $MF=MH=x^2+\dfrac{1}{4}$.

**Étape 2 — Calculer FH au carré.**
$$FH^2=x^2+\left(\dfrac{1}{4}-\left(-\dfrac{1}{4}\right)\right)^2=x^2+\dfrac{1}{4}.$$

**Étape 3 — Imposer l'équilatéralité.**
Le triangle est équilatéral si et seulement si $MF=FH$, soit $\left(x^2+\dfrac{1}{4}\right)^2=x^2+\dfrac{1}{4}$. En posant $u=x^2+\dfrac{1}{4}>0$, on obtient $u^2=u$, donc $u=1$, puis $x^2=\dfrac{3}{4}$.

> **Conclusion.** On a $\boxed{0.75}$ (soit $x^2=\dfrac{3}{4}$).`,
    r`**Étape 1 — Traduire la condition.**
Pour $M(x\,;\,y)$, $MF=\sqrt{x^2+y^2}$ et, comme $\mathcal{D}$ est la droite d'équation $y=0$, $d(M,\mathcal{D})=\lvert y\rvert$. La condition s'écrit $\sqrt{x^2+y^2}=\lvert y\rvert$.

**Étape 2 — Résoudre.**
Les deux membres étant positifs, on élève au carré :
$$x^2+y^2=y^2\iff x^2=0\iff x=0.$$
Les solutions sont les points $(0\,;\,y)$ : c'est l'axe des ordonnées.

**Étape 3 — Éliminer les distracteurs.**
A correspondrait à $y=0$, qui ne convient pas pour $y\neq 0$ ; C échoue pour $(1\,;\,1)$ : $MF=\sqrt{2}\neq 1=d(M,\mathcal{D})$ ; D est faux car $O(0\,;\,0)$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « l'axe des ordonnées ».`,
    r`**Étape 1 — Écrire l'équidistance.**
Pour $M(x\,;\,y)$, $MF^2=(x+1)^2+(y-2)^2$ et $d(M,\mathcal{D})=\lvert y\rvert$ car $\mathcal{D}\colon y=0$. En élevant au carré :
$$(x+1)^2+(y-2)^2=y^2.$$

**Étape 2 — Développer et simplifier.**
$$(x+1)^2+y^2-4y+4=y^2\iff 4y=(x+1)^2+4\iff y=\dfrac{(x+1)^2}{4}+1.$$

**Étape 3 — Vérifier.**
Le sommet est $S(-1\,;\,1)$ et $a=\dfrac{1}{4}$ : le foyer est $F\left(-1\,;\,1+\dfrac{1}{4a}\right)=F(-1\,;\,2)$ et la directrice $y=1-\dfrac{1}{4a}=0$.

> **Conclusion.** L'équation de la parabole est $\boxed{y = (x+1)^2/4 + 1}$.`,
    r`**Étape 1 — Déterminer l'équation de P.**
Pour $M(x\,;\,y)$, $MF^2=x^2+(y-1)^2$ et $d(M,\mathcal{D})=\lvert y+1\rvert$. Ainsi $x^2+(y-1)^2=(y+1)^2$, d'où $x^2=4y$, soit $y=\dfrac{x^2}{4}$. A est vraie.

**Étape 2 — Vérifier A(2 ; 1).**
$\dfrac{2^2}{4}=1$, donc $A\in\mathcal{P}$. De plus $AF=\sqrt{(2-0)^2+(1-1)^2}=2$. B est vraie.

**Étape 3 — Étudier K et L.**
Pour $x=4$, $\dfrac{4^2}{4}=4\neq 5$ : $K(4\,;\,5)\notin\mathcal{P}$, C est fausse. Pour $L\left(-3\,;\,\dfrac{9}{4}\right)$, $\dfrac{(-3)^2}{4}=\dfrac{9}{4}$, donc $L\in\mathcal{P}$, mais sa distance à $\mathcal{D}$ vaut $\dfrac{9}{4}+1=\dfrac{13}{4}\neq\dfrac{5}{4}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathcal{P}$ a pour équation $y=\dfrac{x^2}{4}$. » et la proposition B : « Le point $A(2\,;\,1)$ appartient à $\mathcal{P}$ et $AF=2$. ».`,
  ],
  "1re-geometrie-reperee-p4-s3": [
    r`**Étape 1 — Calculer la distance de $O$ à $d$.**
Le cercle a pour centre $O(0\,;\,0)$ et pour rayon $r=5$. On a
$$d(O,d)=\dfrac{\lvert 3\times 0+4\times 0-15\rvert}{\sqrt{3^2+4^2}}=\dfrac{15}{5}=3.$$
**Étape 2 — Comparer au rayon.**
Comme $d(O,d)=3<5=r$, la droite coupe le cercle en deux points. B correspondrait à une tangente ($d(O,d)=5$), C à une droite extérieure ($d(O,d)>5$) et D est impossible.

> **Conclusion.** La bonne réponse est la proposition A : « Deux points ».`,
    r`**Étape 1 — Rappeler la formule.**
Pour une droite $ax+by+c=0$ et un point $A(x_A\,;\,y_A)$, la distance vaut $\dfrac{\lvert ax_A+by_A+c\rvert}{\sqrt{a^2+b^2}}$.
**Étape 2 — Appliquer à $O(0\,;\,0)$.**
Ici $a=4$, $b=-3$ et $c=10$, donc
$$d(O,d)=\dfrac{\lvert 4\times 0-3\times 0+10\rvert}{\sqrt{4^2+(-3)^2}}=\dfrac{10}{\sqrt{25}}=\dfrac{10}{5}=2.$$
**Étape 3 — Vérifier.**
La distance est exactement $2$.

> **Conclusion.** La distance du point $O$ à la droite $d$ est $\boxed{2}$.`,
    r`**Étape 1 — Écrire l'équation aux abscisses.**
Un point commun a une abscisse $x$ qui vérifie $x^2=-x-1$, soit $x^2+x+1=0$.
**Étape 2 — Calculer le discriminant.**
Pour $a=1$, $b=1$ et $c=1$ :
$$\Delta=b^2-4ac=1^2-4\times 1\times 1=-3.$$
**Étape 3 — Conclure.**
Comme $\Delta<0$, l'équation n'a aucune solution réelle : la parabole et la droite n'ont aucun point commun.

> **Conclusion.** Il n'y a aucun point d'intersection : la réponse est « aucun ».`,
    r`**Étape 1 — Identifier les coefficients.**
Dans $x^2-mx-p=0$, on lit $a=1$, $b=-m$ et $c=-p$.
**Étape 2 — Appliquer la formule du discriminant.**
$$\Delta=b^2-4ac=(-m)^2-4\times 1\times(-p)=m^2+4p.$$
**Étape 3 — Écarter les autres propositions.**
A est l'erreur de signe sur $c=-p$ ($-4\times(-p)=+4p$). C oublie le facteur $4$. D se trompe sur le signe de $m^2$ et sur celui de $4p$.

> **Conclusion.** La bonne réponse est la proposition B : « $\Delta = m^2+4p$ ».`,
    r`**Étape 1 — Substituer l'équation de la droite.**
Un point de $d$ s'écrit $(x\,;\,x-1)$. En remplaçant dans l'équation du cercle :
$$x^2+(x-1)^2=13 \iff 2x^2-2x-12=0 \iff x^2-x-6=0.$$
**Étape 2 — Résoudre.**
$\Delta=(-1)^2-4\times1\times(-6)=25$, donc $x_1=\dfrac{1-5}{2}=-2$ et $x_2=\dfrac{1+5}{2}=3$.
**Étape 3 — Vérifier.**
Pour $x=3$, $y=2$ et $3^2+2^2=13$. La plus grande abscisse est $3$.

> **Conclusion.** La plus grande abscisse est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la distance de $\Omega$ à $d$.**
$$d(\Omega,d)=\dfrac{\lvert 3\times2+4\times1-10\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert 6+4-10\rvert}{5}=0.$$
**Étape 2 — Comparer au rayon.**
La distance est nulle : $d$ passe par le centre $\Omega$ (A vraie) et, comme $0<4$, elle coupe le cercle en deux points (C vraie).
**Étape 3 — Écarter B et D.**
Une droite passant par le centre n'est ni tangente ni extérieure au cercle : B et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite $d$ passe par le centre $\Omega$. » et la proposition C : « La droite $d$ coupe le cercle $\mathcal{C}$ en deux points. »`,
    r`**Étape 1 — Écrire l'équation aux abscisses.**
On résout $x^2=4x+5$, soit $x^2-4x-5=0$.
**Étape 2 — Calculer les racines.**
$\Delta=(-4)^2-4\times1\times(-5)=16+20=36$. Comme $\Delta>0$, il y a deux racines : $x_1=\dfrac{4-6}{2}=-1$ et $x_2=\dfrac{4+6}{2}=5$.
**Étape 3 — Revenir aux ordonnées.**
Les points d'intersection sont $(-1\,;\,1)$ et $(5\,;\,25)$ : en effet $(-1)^2=1$ et $5^2=25$. La plus grande ordonnée est $25$.

> **Conclusion.** La plus grande ordonnée est $\boxed{25}$.`,
    r`**Étape 1 — Remplacer $y$ par $2x-5$.**
Un point de $d$ s'écrit $(x\,;\,2x-5)$. En reportant dans l'équation du cercle :
$$x^2+(2x-5)^2=25.$$
**Étape 2 — Développer.**
On a $(2x-5)^2=(2x)^2-2\times2x\times5+5^2=4x^2-20x+25$, donc
$$x^2+4x^2-20x+25=25.$$
**Étape 3 — Réduire.**
En regroupant les termes : $5x^2-20x+25-25=0$, soit $5x^2-20x=0$. Cette équation se factorise aussi en $5x(x-4)=0$, ce qui donne les abscisses $0$ et $4$ des deux points d'intersection.

> **Conclusion.** L'équation développée et réduite est $\boxed{5x^2-20x}$.`,
    r`**Étape 1 — Vérifier la tangence.**
Le cercle a pour centre $O(0\,;\,0)$ et pour rayon $10$. On a $d(O,d)=\dfrac{\lvert -100\rvert}{\sqrt{6^2+8^2}}=\dfrac{100}{10}=10=r$ : la droite est tangente.
**Étape 2 — Calculer le point de contact.**
Le point de contact $H$ est le projeté orthogonal de $O$ sur $d$. Avec $t=\dfrac{100}{100}=1$,
$$H=O+t(a\,;\,b)=(6\,;\,8).$$
**Étape 3 — Vérifier.**
$6^2+8^2=100$ et $6\times6+8\times8-100=0$ : le point $(6\,;\,8)$ convient. Les autres propositions ne vérifient pas l'équation du cercle.

> **Conclusion.** La bonne réponse est la proposition C : « $(6\,;\,8)$ ».`,
    r`**Étape 1 — Mettre l'équation sous forme canonique.**
$x^2-4x=(x-2)^2-4$ et $y^2+2y=(y+1)^2-1$. Donc
$$(x-2)^2+(y+1)^2-4-1-20=0 \iff (x-2)^2+(y+1)^2=25.$$
**Étape 2 — Lire le centre et le rayon.**
Le centre est $\Omega(2\,;\,-1)$ et le rayon vaut $r=\sqrt{25}=5$ : A et B sont vraies, C est fausse.
**Étape 3 — Étudier la droite.**
$d(\Omega,d)=\dfrac{\lvert 3\times2+4\times(-1)-10\rvert}{5}=\dfrac{8}{5}<5$ : la droite coupe le cercle en deux points, elle n'est pas tangente. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le centre du cercle est $\Omega(2\,;\,-1)$. » et la proposition B : « Le rayon du cercle est $5$. »`,
    r`**Étape 1 — Substituer.**
Un point de $d$ s'écrit $(x\,;\,x+2)$. En remplaçant dans l'équation du cercle :
$$x^2+(x+2)^2=20.$$
**Étape 2 — Développer et réduire.**
$(x+2)^2=x^2+4x+4$, donc $x^2+x^2+4x+4=20$, soit $2x^2+4x-16=0$.
**Étape 3 — Diviser par $2$.**
On obtient $x^2+2x-8=0$. Les racines sont $2$ et $-4$ : les points d'intersection sont $(2\,;\,4)$ et $(-4\,;\,-2)$, qui vérifient bien $x^2+y^2=20$.

> **Conclusion.** L'équation demandée est $\boxed{x^2+2x-8}$.`,
    r`**Étape 1 — Traduire la tangence.**
La droite $d_a$ est tangente à $\mathcal{C}$ si et seulement si $d(\Omega,d_a)=3$.
**Étape 2 — Calculer la distance.**
$$d(\Omega,d_a)=\dfrac{\lvert 3\times1+4\times2+a\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert 11+a\rvert}{5}.$$
Ainsi $\dfrac{\lvert 11+a\rvert}{5}=3$, soit $\lvert 11+a\rvert=15$.
**Étape 3 — Résoudre.**
$a+11=15$ donne $a=4$ ; $a+11=-15$ donne $a=-26$. La plus petite valeur est $-26$.

> **Conclusion.** La plus petite valeur de $a$ est $\boxed{-26}$.`,
    r`**Étape 1 — Montrer que $d$ passe par $\Omega$.**
$$d(\Omega,d)=\dfrac{\lvert 4\times3+3\times4-24\rvert}{\sqrt{4^2+3^2}}=\dfrac{0}{5}=0.$$
La droite passe par le centre : les points d'intersection sont les extrémités d'un diamètre.
**Étape 2 — Trouver un vecteur directeur.**
Un vecteur directeur de $d$ est $\vec{u}(-3\,;\,4)$, de norme $\sqrt{(-3)^2+4^2}=5=r$.
**Étape 3 — Calculer les extrémités.**
$$\Omega+\vec{u}=(0\,;\,8),\qquad \Omega-\vec{u}=(6\,;\,0).$$
Ces deux points appartiennent à $d$ et à $\mathcal{C}$.

> **Conclusion.** La bonne réponse est la proposition D : « $(0\,;\,8)$ et $(6\,;\,0)$ ».`,
    r`**Étape 1 — Distance du centre à la droite.**
Le centre est $O(0\,;\,0)$ et le rayon vaut $5$. On a
$$d(O,d)=\dfrac{\lvert -15\rvert}{\sqrt{3^2+4^2}}=\dfrac{15}{5}=3.$$
Soit $H$ le projeté orthogonal de $O$ sur $d$ : $OH=3$.
**Étape 2 — Utiliser le triangle rectangle.**
Le triangle $OHA$ est rectangle en $H$ et $OA=5$, donc par le théorème de Pythagore :
$$HA^2=OA^2-OH^2=25-9=16,\qquad HA=4.$$
**Étape 3 — Conclure.**
Le triangle $OAB$ est isocèle en $O$, donc $H$ est le milieu de $[AB]$ et $AB=2\,HA=8$.

> **Conclusion.** La longueur du segment $[AB]$ est $\boxed{8}$.`,
    r`**Étape 1 — Point fixe.**
Pour $x=0$, $y=5$ pour tout $m$ : $d_m$ passe par $P(0\,;\,5)$ et $0^2+5^2=25$, donc $P\in\mathcal{C}$. A est vraie.
**Étape 2 — Substituer.**
$$x^2+(mx+5)^2=25 \iff x\big((1+m^2)x+10m\big)=0.$$
**Étape 3 — Discuter.**
Pour $m=0$, $x^2=0$ : un seul point, $d_0$ tangente en $P$, B vraie. Pour $m\neq0$, $x=0$ ou $x=\dfrac{-10m}{1+m^2}\neq0$ : deux points, C vraie. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $m$, $d_m$ passe par $(0\,;\,5)\in\mathcal{C}$. », la proposition B : « Pour $m=0$, $d_m$ est tangente à $\mathcal{C}$. » et la proposition C : « Pour tout $m\neq 0$, $d_m$ coupe $\mathcal{C}$ en deux points. »`,
    r`**Étape 1 — Condition de tangence.**
Le cercle a pour centre $O(0\,;\,0)$ et pour rayon $r=\sqrt{8}=2\sqrt{2}$. La droite $d_k$ s'écrit $x-y+k=0$, donc
$$d(O,d_k)=\dfrac{\lvert k\rvert}{\sqrt{2}}=r \iff \lvert k\rvert=4.$$
La plus grande valeur est $k=4$.
**Étape 2 — Point de contact.**
Pour $k=4$, $d$ a pour équation $x-y+4=0$. Le point de contact $H$ est le projeté orthogonal de $O$ sur $d$ :
$$H=O-\dfrac{4}{1^2+(-1)^2}(1\,;\,-1)=(-2\,;\,2).$$
**Étape 3 — Vérifier.**
$(-2)^2+2^2=8$ et $-2-2+4=0$. Les autres points ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $(-2\,;\,2)$ ».`,
    r`**Étape 1 — Traduire l'intersection.**
Le cercle a pour centre $O(0\,;\,0)$ et pour rayon $5$. La droite $d_m$ s'écrit $x-y+m=0$. Il y a au moins un point commun si et seulement si $d(O,d_m)\le 5$.
**Étape 2 — Résoudre l'inéquation.**
$$d(O,d_m)=\dfrac{\lvert m\rvert}{\sqrt{1^2+(-1)^2}}=\dfrac{\lvert m\rvert}{\sqrt{2}},$$
donc $\dfrac{\lvert m\rvert}{\sqrt{2}}\le 5 \iff \lvert m\rvert\le 5\sqrt{2}$. Les valeurs convenables sont les réels de $[-5\sqrt{2}\,;\,5\sqrt{2}]$.
**Étape 3 — Plus grand entier.**
Or $5\sqrt{2}=\sqrt{50}\approx 7{,}07$. Le plus grand entier qui convient est $7$.

> **Conclusion.** La plus grande valeur entière de $m$ qui convient est $\boxed{7}$.`,
    r`**Étape 1 — Équation aux abscisses.**
Un point commun vérifie $x^2=m(x-3)+5$, soit
$$x^2-mx+3m-5=0.$$
**Étape 2 — Condition de tangence.**
Le discriminant vaut
$$\Delta=(-m)^2-4\times1\times(3m-5)=m^2-12m+20.$$
La droite est tangente si et seulement si $\Delta=0$, c'est-à-dire $m^2-12m+20=0$.
**Étape 3 — Résoudre et sommer.**
Le discriminant de cette équation en $m$ est $(-12)^2-4\times20=64$, donc $m=\dfrac{12-8}{2}=2$ ou $m=\dfrac{12+8}{2}=10$. La somme cherchée est $2+10=12$.

> **Conclusion.** La somme des valeurs possibles de $m$ est $\boxed{12}$.`,
    r`**Étape 1 — $A$ appartient à $\mathcal{C}$.**
$A\Omega^2=(4-1)^2+(6-2)^2=9+16=25=5^2$, donc $A\in\mathcal{C}$.
**Étape 2 — $d$ est tangente en $A$.**
$3\times4+4\times6-36=0$, donc $A\in d$. De plus
$$d(\Omega,d)=\dfrac{\lvert 3\times1+4\times2-36\rvert}{5}=\dfrac{25}{5}=5=r,$$
donc $d$ est tangente à $\mathcal{C}$ en $A$.
**Étape 3 — Déterminer $c$.**
La tangence de $d'$ équivaut à
$$d(\Omega,d')=\dfrac{\lvert 3\times1+4\times2+c\rvert}{5}=\dfrac{\lvert 11+c\rvert}{5}=5,$$
soit $\lvert 11+c\rvert=25$, d'où $c=14$ ou $c=-36$. La valeur $c=-36$ redonne $d$ : l'autre tangente correspond à $c=14$.

> **Conclusion.** L'autre tangente parallèle à $d$ correspond à $\boxed{14}$.`,
    r`**Étape 1 — Distance de $O$ à $d_m$.**
Le cercle a pour centre $O(0\,;\,0)$ et pour rayon $5$. La droite $d_m$ s'écrit $2x-y+m=0$, donc
$$d(O,d_m)=\dfrac{\lvert m\rvert}{\sqrt{2^2+(-1)^2}}=\dfrac{\lvert m\rvert}{\sqrt{5}}.$$
**Étape 2 — Comparer au rayon.**
Pour $m=0$ : $0<5$, deux points, A vraie. Pour $m=5$ : $\sqrt{5}<5$, deux points, B fausse. Pour $m=12$ : $\dfrac{12}{\sqrt{5}}\approx 5{,}37>5$, aucun point, C vraie. Pour $m=5\sqrt{5}$ : distance $5=r$, tangence, D vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite $d_0$ coupe $\mathcal{C}$ en deux points. », la proposition C : « La droite $d_{12}$ n'a aucun point commun avec $\mathcal{C}$. » et la proposition D : « La droite $d_{5\sqrt{5}}$ est tangente à $\mathcal{C}$. »`,
  ],
  "1re-geometrie-reperee-p4-s4": [
    r`**Étape 1 — Traduire la condition.**
$MA=MB$ signifie que $M$ est à égale distance de $A$ et de $B$ : $M$ appartient à la médiatrice de $[AB]$.
**Étape 2 — Écarter les autres propositions.**
Le cercle de diamètre $[AB]$ correspond à $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$, pas à $MA=MB$. La droite $(AB)$ est l'ensemble des points alignés avec $A$ et $B$. La parabole est l'ensemble des points équidistants d'un point et d'une droite.
**Étape 3 — Vérifier par le calcul.**
$MA^2=(x+1)^2+(y-2)^2$ et $MB^2=(x-3)^2+(y-4)^2$ ; l'égalité donne $8x+4y-20=0$, soit $2x+y-5=0$, équation de la médiatrice de $[AB]$.

> **Conclusion.** La bonne réponse est la proposition B : « la médiatrice du segment $[AB]$ ».`,
    r`**Étape 1 — Calculer $AB^2$.**
$AB^2=(6-0)^2+(0-0)^2=36$, donc $\dfrac{AB^2}{2}=18$.
**Étape 2 — Appliquer la relation de la médiane.**
Pour $I$ milieu de $[AB]$, $MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}$. Ici $I(3\,;\,0)$ et $MA^2+MB^2=26$, donc
$$2MI^2+18=26 \iff 2MI^2=8 \iff MI^2=4.$$
**Étape 3 — Conclure et vérifier.**
$MI=\sqrt{4}=2$ : l'ensemble est le cercle de centre $I(3\,;\,0)$ et de rayon $2$. Par le développement : $x^2+y^2+(x-6)^2+y^2=26$ donne $x^2-6x+y^2+5=0$, soit $(x-3)^2+y^2=4$.

> **Conclusion.** Le rayon du cercle est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter la condition.**
$M\Omega=3$ signifie que la distance de $M$ au point fixe $\Omega$ est constamment égale à $3$. Or $M\Omega^2=(x-2)^2+(y+1)^2$.
**Étape 2 — Reconnaître l'équation.**
$$(x-2)^2+(y+1)^2=9$$
est de la forme $(x-a)^2+(y-b)^2=r^2$ avec $a=2$, $b=-1$ et $r=3>0$.
**Étape 3 — Conclure.**
C'est l'équation du cercle de centre $\Omega(2\,;\,-1)$ et de rayon $3$. Le point $\Omega$ n'appartient pas à l'ensemble, car $M\Omega=3\neq 0$ : l'ensemble est bien un cercle, et non un disque.

> **Conclusion.** Le mot manquant est « cercle » : l'ensemble est le cercle de centre $\Omega$ et de rayon $3$.`,
    r`**Étape 1 — Compléter les carrés.**
$x^2-4x=(x-2)^2-4$ et $y^2+2y=(y+1)^2-1$. L'équation devient
$$(x-2)^2+(y+1)^2-4-1+8=0 \iff (x-2)^2+(y+1)^2=-3.$$
**Étape 2 — Discuter suivant le signe.**
Un carré est toujours positif ou nul, donc le membre de gauche est supérieur ou égal à $0$, alors que le membre de droite vaut $-3<0$. Aucun point ne convient : l'ensemble est vide.
**Étape 3 — Contrôler avec le critère du cours.**
Ici $\alpha=-4$, $\beta=2$, $\gamma=8$ : $\alpha^2+\beta^2-4\gamma=16+4-32=-12<0$. Les propositions A et B supposent un rayon réel, et D correspondrait à $\alpha^2+\beta^2-4\gamma=0$.

> **Conclusion.** La bonne réponse est la proposition C : « l'ensemble vide ».`,
    r`**Étape 1 — Écrire l'égalité des distances au carré.**
$MA=MB \iff MA^2=MB^2$, car les distances sont positives. Donc
$$(x+2)^2+(y-1)^2=(x-4)^2+(y-3)^2.$$
**Étape 2 — Développer et réduire.**
$x^2+4x+4+y^2-2y+1=x^2-8x+16+y^2-6y+9$, d'où $12x+4y-20=0$, puis $3x+y-5=0$ en divisant par $4$.
**Étape 3 — Lire l'ordonnée à l'origine.**
On isole $y$ : $y=-3x+5$. La droite passe par $I(1\,;\,2)$, milieu de $[AB]$, et son ordonnée à l'origine, valeur de $y$ pour $x=0$, vaut $5$. On vérifie que le coefficient directeur $-3$ est l'opposé de l'inverse de celui de $(AB)$, qui vaut $\dfrac{1}{3}$.

> **Conclusion.** L'ordonnée à l'origine de cette droite est $\boxed{5}$.`,
    r`**Étape 1 — Regrouper et compléter les carrés.**
$x^2+2x=(x+1)^2-1$ et $y^2-6y=(y-3)^2-9$. L'équation devient
$$(x+1)^2+(y-3)^2-1-9+6=0 \iff (x+1)^2+(y-3)^2=4.$$
**Étape 2 — Identifier centre et rayon.**
On reconnaît $(x-a)^2+(y-b)^2=r^2$ avec $a=-1$, $b=3$ et $r^2=4$, donc $r=2$. Le centre est $\Omega(-1\,;\,3)$ et le rayon vaut $2$.
**Étape 3 — Éliminer les autres propositions.**
A et C donnent le centre $(1\,;\,-3)$ : erreur de signe. B donne le bon centre mais $r^2=16$ au lieu de $4$. De plus $\alpha^2+\beta^2-4\gamma=4+36-24=16$, donc le rayon vaut $\dfrac{\sqrt{16}}{2}=2$.

> **Conclusion.** La bonne réponse est la proposition D : « centre $(-1\,;\,3)$ et rayon $2$ ».`,
    r`**Étape 1 — Identifier le milieu et $AB^2$.**
Le milieu de $[AB]$ est $I\left(\dfrac{1+5}{2}\,;\,\dfrac{2+2}{2}\right)=(3\,;\,2)$. De plus $AB^2=(5-1)^2+(2-2)^2=16$.
**Étape 2 — Appliquer la relation de la médiane.**
Pour tout point $M$, $MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}=2MI^2+8$. Ainsi $MA^2+MB^2=k$ équivaut à $MI^2=\dfrac{k-8}{2}$.
**Étape 3 — Discuter suivant $k$.**
Un carré $MI^2$ est nul seulement lorsque $M=I$. L'ensemble est donc réduit à $I$ si et seulement si $\dfrac{k-8}{2}=0$, soit $k=8$. Pour $k>8$ on obtient un cercle de rayon $\sqrt{(k-8)/2}$, et pour $k<8$ l'ensemble est vide.

> **Conclusion.** L'ensemble est réduit à un seul point pour $\boxed{8}$.`,
    r`**Étape 1 — Calculer $AB^2$ et le milieu $I$.**
$I$ est le milieu de $[AB]$, donc $I(1\,;\,0)$, et $AB^2=(3+1)^2+0^2=16$, d'où $\dfrac{AB^2}{2}=8$.
**Étape 2 — Établir la relation générale.**
Pour tout point $M$, $MA^2+MB^2=2MI^2+8$. L'équation $MA^2+MB^2=k$ équivaut donc à $MI^2=\dfrac{k-8}{2}$.
**Étape 3 — Examiner chaque affirmation.**
$k=10$ donne $MI^2=1$ : cercle de centre $I$ et de rayon $1$, A est vraie. $k=8$ donne $MI^2=0$, donc $M=I$ : B est vraie. $k=4$ donne $MI^2=-2<0$ : l'ensemble est vide, C est fausse. Enfin le centre est $I$, milieu de $[AB]$, et non $A$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $MA^2+MB^2=10$ définit un cercle de rayon $1$. » et la proposition B : « $MA^2+MB^2=8$ définit un ensemble réduit au milieu $I$ de $[AB]$. ».`,
    r`**Étape 1 — Traduire la condition par une égalité de carrés.**
Pour $M(x\,;\,y)$, $MF^2=x^2+(y-3)^2$ et $d(M,\mathcal{D})=\lvert y+3\rvert$. Les deux membres étant positifs, $MF=d(M,\mathcal{D})$ équivaut à $MF^2=(y+3)^2$.
**Étape 2 — Développer et réduire.**
$$x^2+y^2-6y+9=y^2+6y+9 \iff x^2=12y \iff y=\dfrac{x^2}{12}.$$
L'ensemble $\mathcal{E}$ est donc la parabole d'équation $y=\dfrac{x^2}{12}$.
**Étape 3 — Calculer l'ordonnée demandée.**
Pour $x=6$ : $y=\dfrac{6^2}{12}=\dfrac{36}{12}=3$. Le point $M(6\,;\,3)$ vérifie bien $MF=\sqrt{36+0}=6$ et $d(M,\mathcal{D})=\lvert 3+3\rvert=6$.

> **Conclusion.** Le point de $\mathcal{E}$ d'abscisse $6$ a pour ordonnée $\boxed{3}$.`,
    r`**Étape 1 — Écrire l'équation aux abscisses des points d'intersection.**
Un point $M(x\,;\,y)$ appartient à $\mathcal{P}\cap d_m$ si et seulement si $y=x^2$ et $y=x+m$, donc
$$x^2=x+m \iff x^2-x-m=0.$$
**Étape 2 — Traduire la tangence par $\Delta=0$.**
La droite est tangente à la parabole lorsque cette équation admet une seule solution, c'est-à-dire lorsque son discriminant est nul :
$$\Delta=(-1)^2-4\times 1\times(-m)=1+4m=0 \iff m=-\dfrac{1}{4}.$$
**Étape 3 — Vérifier.**
Pour $m=-\dfrac{1}{4}$, l'équation devient $x^2-x+\dfrac{1}{4}=\left(x-\dfrac{1}{2}\right)^2=0$ : un seul point d'intersection, $M\left(\dfrac{1}{2}\,;\,\dfrac{1}{4}\right)$.

> **Conclusion.** La droite $d_m$ est tangente à $\mathcal{P}$ pour $\boxed{-0.25}$.`,
    r`**Étape 1 — Étudier $MA=MB$.**
$MA^2=x^2+y^2$ et $MB^2=(x-4)^2+y^2$. L'égalité donne $x^2=x^2-8x+16$, soit $x=2$ : A est vraie.
**Étape 2 — Utiliser la relation de la médiane.**
$I(2\,;\,0)$ est le milieu de $[AB]$ et $AB^2=16$, donc $\dfrac{AB^2}{2}=8$ et $MA^2+MB^2=2MI^2+8$, d'où $MI^2=\dfrac{k-8}{2}$.
**Étape 3 — Tester chaque valeur de $k$.**
$k=10$ : $MI^2=1$, cercle de centre $I(2\,;\,0)$ et de rayon $1$ : B est vraie. $k=6$ : $MI^2=-1<0$, aucun point : C est vraie. $k=8$ : $MI^2=0$, l'ensemble est réduit à $I$ et non un cercle de rayon $2$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $MA=MB$ équivaut à $x=2$. », la proposition B : « $MA^2+MB^2=10$ définit un cercle de centre $I(2\,;\,0)$ et de rayon $1$. » et la proposition C : « L'ensemble des points $M$ tels que $MA^2+MB^2=6$ est vide. ».`,
    r`**Étape 1 — Compléter les carrés.**
$x^2-4x=(x-2)^2-4$ et $y^2+6y=(y+3)^2-9$. L'équation devient
$$(x-2)^2+(y+3)^2-4-9+c=0 \iff (x-2)^2+(y+3)^2=13-c.$$
**Étape 2 — Condition pour un cercle de rayon $3$.**
Un cercle de rayon $3$ correspond à un second membre égal à $3^2=9$. Il faut donc $13-c=9$, soit $c=4$. On a bien $13-c=9>0$.
**Étape 3 — Vérifier avec le critère du cours.**
Ici $\alpha=-4$, $\beta=6$, $\gamma=4$ : $\alpha^2+\beta^2-4\gamma=16+36-16=36>0$ et le rayon vaut $\dfrac{\sqrt{36}}{2}=3$. Le centre est $\Omega(2\,;\,-3)$.

> **Conclusion.** L'ensemble est un cercle de rayon $3$ pour $\boxed{4}$.`,
    r`**Étape 1 — Calculer $AB^2$ et le milieu $I$.**
$I$ est le milieu de $[AB]$ : $I(1\,;\,1)$. De plus $AB^2=(3+1)^2+(0-2)^2=16+4=20$, donc $\dfrac{AB^2}{2}=10$.
**Étape 2 — Appliquer la relation de la médiane.**
$MA^2+MB^2=2MI^2+10$, donc la condition devient $2MI^2+10=14$, soit $MI^2=2$ et $MI=\sqrt{2}$ : $\mathcal{E}$ est le cercle de centre $I(1\,;\,1)$ et de rayon $\sqrt{2}$.
**Étape 3 — Écarter les autres propositions.**
B oublie la division par $2$ : il faudrait $MI^2=4$, soit $k=18$. C correspondrait à $k=10$ et D à $k<10$. Ici $k=14$, l'ensemble est un vrai cercle.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathcal{E}$ est le cercle de centre $I(1\,;\,1)$ et de rayon $\sqrt{2}$ ».`,
    r`**Étape 1 — Déterminer l'équation de $\mathcal{P}$.**
Pour $M(x\,;\,y)$, $MF^2=x^2+(y-1)^2$ et $d(M,\mathcal{D})^2=(y+1)^2$. L'égalité donne $x^2+y^2-2y+1=y^2+2y+1$, soit $x^2=4y$, ou $y=\dfrac{x^2}{4}$.
**Étape 2 — Trouver les abscisses de $A$ et $B$.**
Sur $\Delta$ : $\dfrac{x^2}{4}=x+3 \iff x^2-4x-12=0$. Le discriminant vaut $\Delta=16+48=64$, d'où $x_1=\dfrac{4-8}{2}=-2$ et $x_2=\dfrac{4+8}{2}=6$.
**Étape 3 — Calculer $AB^2$.**
Les points sont $A(-2\,;\,1)$ et $B(6\,;\,9)$. Donc $AB^2=(6+2)^2+(9-1)^2=64+64=128$ (et $AB=8\sqrt{2}$).

> **Conclusion.** On a $\boxed{128}$.`,
    r`**Étape 1 — Étudier la droite $y=x-\dfrac{1}{4}$.**
$x^2=x-\dfrac{1}{4} \iff x^2-x+\dfrac{1}{4}=\left(x-\dfrac{1}{2}\right)^2=0$ : une seule solution $x=\dfrac{1}{2}$, donc un seul point de contact ; A est fausse et B est vraie.
**Étape 2 — Étudier la droite $y=2x-1$.**
$x^2=2x-1 \iff (x-1)^2=0$ : un seul point d'intersection, de coordonnées $(1\,;\,1)$ : C est vraie.
**Étape 3 — Étudier la droite $y=x+3$.**
$x^2=x+3 \iff x^2-x-3=0$, de discriminant $\Delta=1+12=13>0$ : deux points d'intersection, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La droite d'équation $y=x-\dfrac{1}{4}$ est tangente à $\mathcal{P}$ au point d'abscisse $\dfrac{1}{2}$. » et la proposition C : « La droite d'équation $y=2x-1$ est tangente à $\mathcal{P}$ au point $(1\,;\,1)$. ».`,
    r`**Étape 1 — Développer $MA^2+MB^2$.**
$MA^2=(x-1)^2+y^2=x^2-2x+1+y^2$ et $MB^2=(x-3)^2+y^2=x^2-6x+9+y^2$. Donc $MA^2+MB^2=2x^2+2y^2-8x+10$.
**Étape 2 — Développer $MC^2+MD^2$.**
$MC^2=x^2+(y+1)^2=x^2+y^2+2y+1$ et $MD^2=x^2+(y-3)^2=x^2+y^2-6y+9$. Donc $MC^2+MD^2=2x^2+2y^2-4y+10$.
**Étape 3 — Égaler et simplifier.**
$$2x^2+2y^2-8x+10=2x^2+2y^2-4y+10 \iff -8x=-4y \iff y=2x.$$
L'ensemble est la droite d'équation $y=2x$, qui passe par l'origine.

> **Conclusion.** Pour les points de cette droite, $y$ s'exprime par $y=\boxed{2x}$.`,
    r`**Étape 1 — Écrire l'équation aux abscisses.**
$x^2-2x+2=mx+1 \iff x^2-(m+2)x+1=0$.
**Étape 2 — Imposer $\Delta=0$.**
La tangence correspond à une solution unique :
$$\Delta=(m+2)^2-4=0 \iff (m+2)^2=4 \iff m+2=2 \text{ ou } m+2=-2.$$
On obtient $m=0$ ou $m=-4$.
**Étape 3 — Vérifier et choisir la plus grande valeur.**
Pour $m=0$ : $x^2-2x+1=(x-1)^2=0$, contact en $(1\,;\,1)$ avec la droite $y=1$. Pour $m=-4$ : $x^2+2x+1=(x+1)^2=0$, contact en $(-1\,;\,5)$. La plus grande valeur est $m=0$.

> **Conclusion.** La plus grande valeur de $m$ est $\boxed{0}$.`,
    r`**Étape 1 — Élever au carré.**
$MF^2=(x-2)^2+y^2$ et $d(M,\mathcal{D})=\lvert x+2\rvert$, donc $d(M,\mathcal{D})^2=(x+2)^2$. Les deux membres étant positifs, $MF=d(M,\mathcal{D})$ équivaut à $(x-2)^2+y^2=(x+2)^2$.
**Étape 2 — Développer et réduire.**
$$x^2-4x+4+y^2=x^2+4x+4 \iff y^2=8x \iff x=\dfrac{y^2}{8}.$$
**Étape 3 — Reconnaître la nature de l'ensemble.**
L'équation $x=\dfrac{y^2}{8}$ est celle d'une parabole d'axe horizontal $(Oy)$, de sommet l'origine : c'est bien l'ensemble des points équidistants de $F$ et de $\mathcal{D}$.

> **Conclusion.** Pour les points de $\mathcal{E}$, on a $x=\boxed{y^2/8}$.`,
    r`**Étape 1 — Déterminer le cercle $\mathcal{E}$.**
$I$ est le milieu de $[AB]$ : $I(0\,;\,2)$. De plus $AB^2=(2+2)^2+(3-1)^2=16+4=20$, donc $\dfrac{AB^2}{2}=10$. La relation $MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}$ donne $2MI^2+10=20$, soit $MI^2=5$. Ainsi $\mathcal{E}$ est le cercle de centre $I(0\,;\,2)$ et de rayon $r=\sqrt{5}$.
**Étape 2 — Reconnaître que $\Delta$ passe par $I$.**
Pour $x=0$, la droite $y=x+2$ donne $y=2$ : le centre $I(0\,;\,2)$ appartient à $\Delta$. La droite $\Delta$ coupe donc le cercle selon un diamètre.
**Étape 3 — Calculer $PQ^2$.**
$[PQ]$ est un diamètre, donc $PQ=2r=2\sqrt{5}$ et $PQ^2=4\times 5=20$. Par le calcul : $x^2+(x+2-2)^2=5$ donne $2x^2=5$, d'où $x=\pm\sqrt{\dfrac{5}{2}}$ et l'on retrouve $PQ^2=20$.

> **Conclusion.** On a $PQ^2=\boxed{20}$.`,
    r`**Étape 1 — Déterminer centre et rayon.**
$x^2-4x=(x-2)^2-4$ et $y^2+2y=(y+1)^2-1$, donc l'équation devient $(x-2)^2+(y+1)^2=4+1+4=9$. Le centre est $\Omega(2\,;\,-1)$ et le rayon vaut $3$ : A est vraie.
**Étape 2 — Tester l'appartenance de $O$.**
$0^2+0^2-4\times 0+2\times 0-4=-4\neq 0$, donc $O\notin\mathcal{C}$ (et $\Omega O^2=5\neq 9$) : B est fausse.
**Étape 3 — Étudier les intersections avec les deux droites.**
Pour $y=x+1$ : $x^2+(x+1)^2-4x+2(x+1)-4=2x^2-1=0$, qui a deux solutions $x=\pm\dfrac{\sqrt{2}}{2}$ : C est vraie. Pour $y=x+4$ : $2x^2+6x+20=0$, de discriminant $\Delta=36-160=-124<0$ : aucun point d'intersection, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathcal{C}$ a pour centre $\Omega(2\,;\,-1)$ et pour rayon $3$. » et la proposition C : « La droite d'équation $y=x+1$ coupe $\mathcal{C}$ en deux points distincts. ».`,
  ],
  "1re-geometrie-reperee-p5-s0": [
    r`**Étape 1 — Écrire la condition d'équidistance.**
Pour $M(x\,;\,y)$, la distance à l'axe des abscisses vaut $\lvert y\rvert$ et $MF=\sqrt{x^2+(y-3)^2}$. La condition est donc $\lvert y\rvert=\sqrt{x^2+(y-3)^2}$.

**Étape 2 — Élever au carré puis réduire.**
Les deux membres étant positifs :
$$y^2=x^2+y^2-6y+9 \iff x^2=6y-9=6\left(y-\dfrac{3}{2}\right).$$
Ainsi $y=\dfrac{x^2}{6}+\dfrac{3}{2}$.

**Étape 3 — Écarter les autres propositions.**
B place le sommet en $(0\,;\,3)$ au lieu de $\left(0\,;\,\dfrac{3}{2}\right)$. C et D divisent par $b$ ou $4b$ au lieu de $2b=6$.

> **Conclusion.** La bonne réponse est la proposition A : « $y=\dfrac{x^2}{6}+\dfrac{3}{2}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $a=-2$ et $b=6\neq 0$. L'ensemble est donc la parabole d'équation
$$y=\dfrac{b}{2}+\dfrac{(x-a)^2}{2b}=3+\dfrac{(x+2)^2}{12}.$$

**Étape 2 — Lire l'ordonnée du sommet.**
Le sommet est $S\left(a\,;\,\dfrac{b}{2}\right)=S(-2\,;\,3)$. Son ordonnée vaut $3$.

**Étape 3 — Vérifier.**
Pour $x=-2$, $y=3$. La distance de $S$ à l'axe est $3$, et $SF=\lvert 6-3\rvert=3$ : les deux distances sont égales.

> **Conclusion.** L'ordonnée du sommet est $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'équidistance.**
Pour $M(x\,;\,y)$, la distance à l'axe des abscisses est $\lvert y\rvert$ et $MF=\sqrt{(x-3)^2+y^2}$. Donc $\lvert y\rvert=\sqrt{(x-3)^2+y^2}$.

**Étape 2 — Élever au carré.**
$$y^2=(x-3)^2+y^2 \iff (x-3)^2=0 \iff x=3.$$
Les ordonnées disparaissent : tous les points de la droite d'équation $x=3$ conviennent.

**Étape 3 — Interpréter.**
Ici $b=0$ : le point $F$ est sur l'axe des abscisses et l'ensemble est la droite perpendiculaire à cet axe en $F$. Vérification : pour $M(3\,;\,5)$, la distance à l'axe vaut $5$ et $MF=\sqrt{0+25}=5$.

> **Conclusion.** L'équation de cette droite est « x=3 ».`,
    r`**Étape 1 — Écrire la condition.**
Pour $M(x\,;\,y)$, la distance à l'axe des abscisses vaut $\lvert y\rvert$ et $MF=\sqrt{x^2+(y-4)^2}$. Donc $\lvert y\rvert=\sqrt{x^2+(y-4)^2}$.

**Étape 2 — Isoler $y$.**
En élevant au carré :
$$y^2=x^2+y^2-8y+16 \iff x^2=8y-16=8(y-2).$$
Comme $b=4\neq 0$, on obtient $y=\dfrac{x^2}{8}+2$.

**Étape 3 — Contrôler.**
Le sommet est $S(0\,;\,2)$ et la parabole est tournée vers le haut car $b=4>0$. Pour $x=4$, $y=4$ et $MF=\sqrt{16+0}=4$, égal à la distance à l'axe.

> **Conclusion.** L'expression cherchée est $\boxed{x^2/8+2}$.`,
    r`**Étape 1 — Établir l'équation de $\mathcal{P}$.**
Pour $F(1\,;\,2)$, la condition $\lvert y\rvert=\sqrt{(x-1)^2+(y-2)^2}$ donne, en élevant au carré :
$$y^2=(x-1)^2+y^2-4y+4 \iff (x-1)^2=4y-4.$$

**Étape 2 — Substituer $x=3$.**
$$(3-1)^2=4y-4 \iff 4=4y-4 \iff y=2.$$

**Étape 3 — Vérifier.**
Pour $M(3\,;\,2)$ : la distance à l'axe des abscisses vaut $2$ et $MF=\sqrt{(3-1)^2+(2-2)^2}=\sqrt{4}=2$. Les deux distances sont bien égales.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la forme réduite.**
Pour $F(a\,;\,b)$ avec $b\neq 0$, l'ensemble est la parabole $y=\dfrac{b}{2}+\dfrac{(x-a)^2}{2b}$. Ici $a=3$ et $b=-4$, donc
$$y=-2+\dfrac{(x-3)^2}{-8}=-2-\dfrac{(x-3)^2}{8}.$$

**Étape 2 — Lire le sommet et l'ouverture.**
Le sommet est $S(3\,;\,-2)$. Comme $2b=-8<0$, la parabole est tournée vers le bas.

**Étape 3 — Éliminer les autres propositions.**
A place le sommet en $F(3\,;\,-4)$ ; B annonce une ouverture vers le haut ; C donne l'abscisse $-3$ au lieu de $3$.

> **Conclusion.** La bonne réponse est la proposition D : « $S(3\,;\,-2)$, tournée vers le bas ».`,
    r`**Étape 1 — Établir l'équation de $\mathcal{P}$.**
Pour $F(2\,;\,1)$, on a $a=2$ et $b=1$. La condition donne
$$(x-2)^2=2y-1, \quad\text{soit}\quad y=\dfrac{1}{2}+\dfrac{(x-2)^2}{2}.$$

**Étape 2 — Calculer pour $x=4$.**
$$y=\dfrac{1}{2}+\dfrac{(4-2)^2}{2}=\dfrac{1}{2}+2=2.5.$$

**Étape 3 — Vérifier.**
Le point $A(4\,;\,2.5)$ est à la distance $2.5$ de l'axe, et $AF=\sqrt{(4-2)^2+(2.5-1)^2}=\sqrt{4+2.25}=\sqrt{6.25}=2.5$.

> **Conclusion.** L'ordonnée du point $A$ est $\boxed{2.5}$.`,
    r`**Étape 1 — Équation de $\mathcal{P}$.**
Pour $F(a\,;\,b)$ avec $b>0$, $(x-a)^2=2by-b^2$, donc $y=\dfrac{b}{2}+\dfrac{(x-a)^2}{2b}$.

**Étape 2 — Valider A, C et D.**
Comme $2b>0$, la parabole est tournée vers le haut : A est vraie. Son sommet est $S\left(a\,;\,\dfrac{b}{2}\right)$ et son axe est $x=a$ : C est vraie. Enfin $y\ge\dfrac{b}{2}>0$ : D est vraie.

**Étape 3 — Réfuter B.**
B confond $b$ et $\dfrac{b}{2}$ : le sommet a pour ordonnée $\dfrac{b}{2}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathcal{P}$ est une parabole tournée vers le haut. », la proposition C : « L'axe de symétrie de $\mathcal{P}$ est la droite d'équation $x=a$. » et la proposition D : « Tout point de $\mathcal{P}$ a une ordonnée strictement positive. ».`,
    r`**Étape 1 — Comparer à la forme réduite.**
Pour $F(0\,;\,b)$ avec $b>0$, l'équation est $y=\dfrac{b}{2}+\dfrac{x^2}{2b}$. On l'identifie à $y=\dfrac{x^2}{12}+3$.

**Étape 2 — Identifier $b$.**
La constante donne $\dfrac{b}{2}=3$, donc $b=6$. Le coefficient vaut alors $\dfrac{1}{2b}=\dfrac{1}{12}$, ce qui confirme la valeur.

**Étape 3 — Vérifier.**
Avec $b=6$ : $y=3+\dfrac{x^2}{12}$. Pour $M\left(2\,;\,\dfrac{10}{3}\right)$, $MF=\sqrt{4+\left(\dfrac{10}{3}-6\right)^2}=\sqrt{4+\dfrac{64}{9}}=\dfrac{10}{3}$, égal à la distance à l'axe.

> **Conclusion.** On obtient $\boxed{6}$.`,
    r`**Étape 1 — Écrire la condition.**
Pour $F(-2\,;\,3)$ : $\lvert y\rvert=\sqrt{(x+2)^2+(y-3)^2}$, donc en élevant au carré :
$$y^2=(x+2)^2+y^2-6y+9 \iff (x+2)^2=6y-9=6\left(y-\dfrac{3}{2}\right).$$

**Étape 2 — Exprimer $y$.**
Comme $b=3\neq 0$, on divise par $6$ :
$$y=\dfrac{3}{2}+\dfrac{(x+2)^2}{6}.$$

**Étape 3 — Vérifier.**
Le sommet est $S\left(-2\,;\,\dfrac{3}{2}\right)$. Pour $x=0$, $y=\dfrac{13}{6}$ et $MF=\sqrt{4+\left(-\dfrac{5}{6}\right)^2}=\sqrt{\dfrac{169}{36}}=\dfrac{13}{6}$, égal à la distance à l'axe.

> **Conclusion.** L'expression cherchée est $\boxed{(x+2)^2/6+3/2}$.`,
    r`**Étape 1 — Équation de $\mathcal{P}$.**
Pour $F(1\,;\,2)$, $\lvert y\rvert=\sqrt{(x-1)^2+(y-2)^2}$ donne après élévation au carré $(x-1)^2=4y-4$.

**Étape 2 — Imposer $y=2$.**
$$(x-1)^2=4\times2-4=4, \quad\text{donc}\quad x-1=2 \text{ ou } x-1=-2.$$
On obtient $x=3$ ou $x=-1$.

**Étape 3 — Vérifier.**
Pour $M(-1\,;\,2)$ : distance à l'axe $2$ et $MF=\sqrt{(-2)^2+0^2}=2$. Pour $M(3\,;\,2)$ : distance $2$ et $MF=\sqrt{2^2+0^2}=2$. La plus petite abscisse est $-1$.

> **Conclusion.** La plus petite abscisse est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire l'équation générale.**
Pour $F(2\,;\,b)$, la condition $\lvert y\rvert=\sqrt{(x-2)^2+(y-b)^2}$ donne, en élevant au carré :
$$(x-2)^2=2by-b^2.$$

**Étape 2 — Discuter suivant $b$.**
Si $b\neq 0$, on divise par $2b$ : $y=\dfrac{b}{2}+\dfrac{(x-2)^2}{2b}$, équation d'une parabole. Si $b=0$, l'équation devient $(x-2)^2=0$, soit $x=2$ : c'est une droite, perpendiculaire à l'axe des abscisses en $F$.

**Étape 3 — Conclure.**
La seule valeur pour laquelle l'ensemble n'est pas une parabole est donc $b=0$.

> **Conclusion.** La valeur cherchée est « 0 », c'est-à-dire $b=0$.`,
    r`**Étape 1 — Traduire l'appartenance de $A$ à $\mathcal{P}$.**
Pour $F(0\,;\,b)$, l'équation est $x^2=2by-b^2$. Le point $A(4\,;\,5)$ vérifie donc
$$4^2=2b\times5-b^2 \iff b^2-10b+16=0.$$

**Étape 2 — Résoudre.**
$$\Delta=(-10)^2-4\times16=36,$$
d'où $b=\dfrac{10-6}{2}=2$ ou $b=\dfrac{10+6}{2}=8$ : deux valeurs positives qui conviennent.

**Étape 3 — Calculer la somme.**
$2+8=10$. Vérification : en $x=4$, $b=2$ donne $y=1+\dfrac{16}{4}=5$ et $b=8$ donne $y=4+\dfrac{16}{16}=5$.

> **Conclusion.** La somme des valeurs possibles de $b$ est $\boxed{10}$.`,
    r`**Étape 1 — Équation de $\mathcal{P}$.**
Pour $F(2\,;\,4)$ : $(x-2)^2=8y-16$, soit $y=2+\dfrac{(x-2)^2}{8}$.

**Étape 2 — Tester chaque affirmation.**
Sommet $S(2\,;\,2)$ : A vraie. En $x=6$, $y=2+2=4$, donc $A(6\,;\,4)\in\mathcal{P}$ : B vraie. En $x=0$, $y=2+0.5=2.5$, donc $B(0\,;\,4)\notin\mathcal{P}$ : C fausse. Enfin $y\ge 2$ : D vraie.

**Étape 3 — Contrôler par les distances.**
Pour $A(6\,;\,4)$ : distance à l'axe $4$ et $AF=\sqrt{16+0}=4$. Pour $B(0\,;\,4)$ : distance $4$ mais $BF=2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le sommet de $\mathcal{P}$ est $S(2\,;\,2)$. », la proposition B : « Le point $A(6\,;\,4)$ appartient à $\mathcal{P}$. » et la proposition D : « Tout point de $\mathcal{P}$ a une ordonnée supérieure ou égale à $2$. ».`,
    r`**Étape 1 — Lire le sommet sur l'équation.**
L'équation $y=-1-\dfrac{(x-2)^2}{4}$ est de la forme $y=\dfrac{b}{2}+\dfrac{(x-a)^2}{2b}$. Le sommet est $S(2\,;\,-1)$, donc $a=2$ et $\dfrac{b}{2}=-1$, d'où $b=-2$.

**Étape 2 — Contrôler le coefficient.**
Avec $b=-2$, $2b=-4$ et $\dfrac{(x-a)^2}{2b}=-\dfrac{(x-2)^2}{4}$ : l'équation est cohérente. Ainsi $F(2\,;\,-2)$.

**Étape 3 — Éliminer les autres propositions.**
A prend $b=-1$, l'ordonnée du sommet ; B se trompe sur le signe de $a$ ; D prend $b=-4$ en oubliant de diviser par $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(2\,;\,-2)$ ».`,
    r`**Étape 1 — Équation de $\mathcal{P}$.**
Pour $F(2\,;\,-1)$, on obtient $(x-2)^2=-2y-1$, soit $y=-\dfrac{1}{2}-\dfrac{(x-2)^2}{2}$.

**Étape 2 — Signe de $y$.**
Or $(x-2)^2\ge 0$, donc $y\le-\dfrac{1}{2}<0$ : $\mathcal{P}$ est toute entière sous l'axe des abscisses.

**Étape 3 — Conclure.**
L'équation $y=0$ donnerait $(x-2)^2=-1$, sans solution : la parabole ne coupe pas l'axe.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Équation de $\mathcal{P}$.**
Pour $b\neq 0$ : $y=\dfrac{b}{2}+\dfrac{(x-a)^2}{2b}$ et $MF=\lvert y\rvert$.

**Étape 2 — Examiner A, B et C.**
Si $F\in\mathcal{P}$, $FF=0=\lvert b\rvert$ : A fausse. Le terme en $(x-a)^2$ a le signe de $b$, donc $y$ aussi : B vraie. Au sommet, $SF=\dfrac{\lvert b\rvert}{2}$ égale sa distance à l'axe : C vraie.

**Étape 3 — Examiner D.**
La distance à l'axe est $\lvert y\rvert\ge\dfrac{\lvert b\rvert}{2}$, minimale au sommet : D vraie.

> **Conclusion.** Bonnes réponses : proposition B : « Tout point de $\mathcal{P}$ a une ordonnée du signe de $b$. », proposition C : « Le sommet $S\left(a\,;\,\dfrac{b}{2}\right)$ appartient à $\mathcal{P}$. » et proposition D : « La distance à l'axe des abscisses est minimale au sommet. ».`,
    r`**Étape 1 — Traduire l'appartenance de $A$ à $\mathcal{P}$.**
Pour $F(2\,;\,b)$, l'équation est $(x-2)^2=2by-b^2$. Avec $A(0\,;\,2)$ :
$$(0-2)^2=2b\times2-b^2 \iff 4=4b-b^2 \iff (b-2)^2=0.$$

**Étape 2 — Résoudre en $b$.**
On obtient $b=2$, qui est bien non nul.

**Étape 3 — Écrire l'équation réduite.**
Alors $(x-2)^2=4y-4$, soit $y=\dfrac{(x-2)^2}{4}+1$. Pour $A(0\,;\,2)$ : $y=2$ et $AF=2$, distance à l'axe.

> **Conclusion.** On a $b=2$ et l'expression cherchée est $\boxed{(x-2)^2/4+1}$.`,
    r`**Étape 1 — Traduire l'appartenance de $A$ à $\mathcal{P}$.**
Pour $F(0\,;\,b)$, l'équation est $x^2=2by-b^2$. Avec $A(3\,;\,5)$ :
$$3^2=2b\times5-b^2 \iff 9=10b-b^2 \iff b^2-10b+9=0.$$

**Étape 2 — Résoudre.**
$$b^2-10b+9=(b-1)(b-9),$$
donc $b=1$ ou $b=9$, deux valeurs positives qui conviennent.

**Étape 3 — Vérifier et choisir.**
En $x=3$ : $b=1$ donne $y=5$ et $b=9$ donne aussi $y=5$. La plus petite valeur est $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $b=1$ ».`,
    r`**Étape 1 — Trouver l'abscisse $a$ du sommet.**
Les points $A(-1\,;\,2)$ et $B(3\,;\,2)$ de $\mathcal{P}$ ont la même ordonnée : symétriques par rapport à l'axe $x=a$, donc $a=\dfrac{-1+3}{2}=1$.

**Étape 2 — Déterminer $b$.**
L'équation est $(x-1)^2=2by-b^2$. Avec $A(-1\,;\,2)$ :
$$(-1-1)^2=2b\times2-b^2 \iff 4=4b-b^2 \iff (b-2)^2=0,$$
donc $b=2$.

**Étape 3 — Écrire l'équation et vérifier.**
$(x-1)^2=4y-4$ donne $y=\dfrac{(x-1)^2}{4}+1$. Pour $B(3\,;\,2)$, $BF=\sqrt{2^2+0^2}=2$, égal à la distance à l'axe. A, B, D sont fausses : sommet $(-1\,;\,1)$, coefficient erroné, sommet $(1\,;\,-1)$.

> **Conclusion.** La bonne réponse est la proposition C : « $y=\dfrac{(x-1)^2}{4}+1$ ».`,
  ],
  "1re-geometrie-reperee-p5-s1": [
    r`**Étape 1 — Fixer l'abscisse.**
La droite $x=5$ est verticale : ses points ont pour abscisse $5$. Comme chaque abscisse donne au plus une ordonnée sur $\mathcal{P}$, il y a un unique point $M$.
**Étape 2 — Calculer l'ordonnée.**
On remplace $x$ par $5$ dans $y=(x-2)^2+3$ :
$$y_M=(5-2)^2+3=3^2+3=9+3=12.$$
**Étape 3 — Vérifier.**
Le point $M(5\,;\,12)$ appartient bien à $\mathcal{P}$ car $(5-2)^2+3=12$.

> **Conclusion.** L'ordonnée du point $M$ est $\boxed{12}$.`,
    r`**Étape 1 — Poser l'équation.**
Les points d'intersection vérifient $3(x-2)^2-4=8$, soit $3(x-2)^2=12$, donc $(x-2)^2=4$.
**Étape 2 — Résoudre.**
Comme $4>0$, on obtient $x-2=2$ ou $x-2=-2$, c'est-à-dire $x=4$ ou $x=0$. Les deux points sont $(0\,;\,8)$ et $(4\,;\,8)$.
**Étape 3 — Éliminer les distracteurs.**
A oublie la division par $3$ : $x-2=\pm4$ donne $-2$ et $6$. B et D contiennent $x=2$, qui donne $y=-4\neq8$.

> **Conclusion.** La bonne réponse est la proposition C : « $x=0$ et $x=4$ ».`,
    r`**Étape 1 — Poser l'équation.**
Les points communs à $\mathcal{P}$ et à la droite $y=7$ vérifient $-3(x-2)^2+7=7$, soit $-3(x-2)^2=0$, donc $(x-2)^2=0$.
**Étape 2 — Interpréter $q=0$.**
Ici $q=\dfrac{7-7}{-3}=0$ : il y a une unique solution $x=2$. La droite est tangente à $\mathcal{P}$ au sommet $(2\,;\,7)$.
**Étape 3 — Compter les points.**
La droite et la parabole ont donc exactement un point commun.

> **Conclusion.** La droite a un seul point commun avec $\mathcal{P}$ : la réponse est « un ».`,
    r`**Étape 1 — Calculer $q$.**
Pour $\mathcal{P}\colon y=4(x-1)^2+6$ et $h=2$, on a $q=\dfrac{h-\beta}{a}=\dfrac{2-6}{4}=-1$.
**Étape 2 — Conclure sur $q<0$.**
L'équation $4(x-1)^2+6=2$ équivaut à $(x-1)^2=-1$, impossible car un carré est toujours positif ou nul. Aucun point d'intersection.
**Étape 3 — Éliminer les distracteurs.**
A et D sont faux puisqu'il n'y a aucun point ; C décrit le cas $h=6$, la droite $y=6$ passant par le sommet $(1\,;\,6)$.

> **Conclusion.** La bonne réponse est la proposition B : « Elle ne coupe pas $\mathcal{P}$. »`,
    r`**Étape 1 — Condition de tangence.**
La droite $y=h$ est tangente à $\mathcal{P}$ lorsque $3(x+2)^2-7=h$, soit $(x+2)^2=\dfrac{h+7}{3}$, admet une unique solution : cela arrive exactement quand $q=\dfrac{h+7}{3}=0$.
**Étape 2 — Résoudre.**
$h+7=0$ donne $h=-7$. Alors $(x+2)^2=0$, donc $x=-2$ : le point de contact est le sommet $(-2\,;\,-7)$.
**Étape 3 — Vérifier.**
Pour $h=-7$, $3(x+2)^2-7=-7$ équivaut à $x=-2$ : un seul point. Pour $h<-7$, aucun point ; pour $h>-7$, deux points.

> **Conclusion.** La droite $y=h$ est tangente à $\mathcal{P}$ pour $\boxed{-7}$.`,
    r`**Étape 1 — Isoler le carré.**
Pour $h>3$, $2(x-1)^2+3=h$ donne $2(x-1)^2=h-3$, puis $(x-1)^2=\dfrac{h-3}{2}=q$. Comme $h>3$, $q>0$ : il y a deux points.
**Étape 2 — Calculer les abscisses.**
Les abscisses sont $1-\sqrt{q}$ et $1+\sqrt{q}$. La plus grande est $x_2=1+\sqrt{\dfrac{h-3}{2}}$, c'est l'abscisse du point le plus à droite.
**Étape 3 — Vérifier.**
Pour $h=5$, $x_2=1+\sqrt{1}=2$ et $2(2-1)^2+3=5$ : le point $(2\,;\,5)$ appartient à $\mathcal{P}$.

> **Conclusion.** L'abscisse cherchée est $\boxed{1+\sqrt{(h-3)/2}}$.`,
    r`**Étape 1 — Repérer les paramètres.**
Ici $a=-2<0$, $\alpha=3$, $\beta=4$ : le sommet $(3\,;\,4)$ est un maximum et $q=\dfrac{h-4}{-2}$.
**Étape 2 — Discuter suivant $h$.**
Si $h>4$, $q<0$ : aucun point. Si $h=4$, $q=0$ : la droite $y=4$ est tangente au sommet $(3\,;\,4)$. Si $h<4$, $q>0$ : deux points.
**Étape 3 — Éliminer les distracteurs.**
A et D sont faux : $h>4$ donne $q<0$, donc aucun point (en particulier pour $h=5$). C est faux : $h<4$ donne deux points.

> **Conclusion.** La bonne réponse est la proposition B : « La droite $y=4$ est tangente à $\mathcal{P}$ en son sommet. »`,
    r`**Étape 1 — Écarter la droite verticale.**
$x=0$ est verticale : elle coupe $\mathcal{P}$ au seul point $(0\,;\,3)$, pas en deux points. Pour les horizontales, $q=\dfrac{h-\beta}{a}=h+1$.
**Étape 2 — Appliquer le critère.**
$y=0$ donne $q=1>0$ : deux points. $y=-1$ donne $q=0$ : un seul point, le sommet $(2\,;\,-1)$. $y=3$ donne $q=4>0$ : deux points.
**Étape 3 — Conclure.**
Seules $y=0$ (B) et $y=3$ (D) conviennent.

> **Conclusion.** La bonne réponse est la proposition B : « La droite d'équation $y=0$ » et la proposition D : « La droite d'équation $y=3$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
Les points $A$ et $B$ vérifient $\dfrac{1}{2}(x-3)^2-2=6$, soit $\dfrac{1}{2}(x-3)^2=8$, donc $(x-3)^2=16$.
**Étape 2 — Trouver les abscisses.**
Comme $16>0$, $x-3=4$ ou $x-3=-4$, d'où $x=7$ ou $x=-1$. Ainsi $A(-1\,;\,6)$ et $B(7\,;\,6)$.
**Étape 3 — Calculer la longueur.**
$A$ et $B$ ont la même ordonnée $6$ : le segment $AB$ est horizontal et
$$AB=7-(-1)=8.$$
On vérifie : $\dfrac12(7-3)^2-2=8-2=6$ et $\dfrac12(-1-3)^2-2=6$.

> **Conclusion.** La longueur de la corde $AB$ est $\boxed{8}$.`,
    r`**Étape 1 — Déterminer $a$.**
Le sommet donne $\alpha=-2$ et $\beta=5$, donc $y=a(x+2)^2+5$. Comme $A(1\,;\,-4)$ est sur $\mathcal{P}$ : $-4=9a+5$, d'où $a=-1$ et $\mathcal{P}\colon y=-(x+2)^2+5$.
**Étape 2 — Couper par $y=1$.**
$-(x+2)^2+5=1$ donne $(x+2)^2=4$, donc $x=0$ ou $x=-4$. Les abscisses sont $-4$ et $0$.
**Étape 3 — Sommer et vérifier.**
La somme vaut $-4+0=-4$. Vérification : $-(-4+2)^2+5=1$ et $-(0+2)^2+5=1$.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Traduire la condition.**
La droite $y=m$ coupe $\mathcal{P}$ en deux points distincts si et seulement si l'équation $3(x-1)^2-2=m$, soit $(x-1)^2=\dfrac{m+2}{3}=q$, admet deux solutions, c'est-à-dire $q>0$.
**Étape 2 — Résoudre l'inéquation.**
$q>0$ équivaut à $m+2>0$, donc $m>-2$. Pour $m=-2$, $q=0$ : un seul point, le sommet $(1\,;\,-2)$. Pour $m<-2$, $q<0$ : aucun point.
**Étape 3 — Éliminer les distracteurs.**
A autorise $m=-2$ (un seul point), B donne $q<0$, C ne donne qu'un point. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $m > -2$ ».`,
    r`**Étape 1 — Étudier A et B.**
A : $x=k$ coupe $\mathcal{P}$ au seul point d'ordonnée $a(k-\alpha)^2+\beta$ : vrai. B : $y=\beta$ donne $(x-\alpha)^2=0$, soit le seul sommet : tangente, vrai.
**Étape 2 — Étudier C et D.**
C : si $a>0$ et $h<\beta$, alors $q=\dfrac{h-\beta}{a}<0$ : aucun point, faux. D : la directrice est parallèle à l'axe des abscisses, faux.

> **Conclusion.** La bonne réponse est la proposition A : « Toute droite verticale coupe $\mathcal{P}$ en exactement un point. » et la proposition B : « La droite d'équation $y=\beta$ est tangente à $\mathcal{P}$ en son sommet. »`,
    r`**Étape 1 — Forme canonique.**
$y=x^2-4x+6=(x-2)^2+2$ : le sommet est $(2\,;\,2)$ et $a=1$, $\alpha=2$, $\beta=2$. La droite $y=h$ coupe $\mathcal{P}$ en deux points si $h>2$, et alors $(x-2)^2=h-2$.
**Étape 2 — Exprimer $MN$.**
Les abscisses sont $2-\sqrt{h-2}$ et $2+\sqrt{h-2}$. Les deux points ont la même ordonnée $h$, donc
$$MN=2\sqrt{h-2}.$$
**Étape 3 — Résoudre $MN=4$.**
$2\sqrt{h-2}=4$ donne $\sqrt{h-2}=2$, puis $h-2=4$, soit $h=6>2$. Vérification : les points $(0\,;\,6)$ et $(4\,;\,6)$ sont sur $\mathcal{P}$ et $MN=4$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Symétrie.**
$A$ et $B$ ont même ordonnée $5$ : l'axe de symétrie est $x=1$, donc $\alpha=1$. Le sommet est sur l'axe des abscisses : $\beta=0$.
**Étape 2 — Calcul de $a$.**
$5=a(0-1)^2+0$ donne $a=5$, donc $\mathcal{P}\colon y=5(x-1)^2$ : A et B sont vraies.
**Étape 3 — Tester C et D.**
$5(x-1)^2=20$ donne $x=3$ ou $x=-1$ : C vraie. $5(x-1)^2=0$ donne $x=1$ seul : D fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $a=5$ et $\alpha=1$ », la proposition B : « $\mathcal{P}\colon y=5(x-1)^2$ » et la proposition C : « $y=20$ coupe $\mathcal{P}$ en $x=-1$ et $x=3$ ».`,
    r`**Étape 1 — Identifier l'axe de symétrie.**
Les intersections avec $y=0$ ont pour abscisses $-1$ et $5$, de milieu $2$ ; celles avec $y=-8$ ont pour abscisses $1$ et $3$, de milieu $2$. L'axe de symétrie est donc $x=2$, d'où $\alpha=2$.
**Étape 2 — Écrire le système.**
$y=a(x-2)^2+\beta$. Le point d'abscisse $-1$ donne $9a+\beta=0$ ; celui d'abscisse $1$ donne $a+\beta=-8$. Par soustraction : $8a=8$, donc $a=1$, puis $\beta=-9$.
**Étape 3 — Vérifier.**
$\mathcal{P}\colon y=(x-2)^2-9$ : $y(5)=0$, $y(1)=-8$ et $y(3)=-8$.

> **Conclusion.** L'ordonnée du sommet est $\boxed{-9}$.`,
    r`**Étape 1 — Isoler le carré.**
Pour $h>-5$, $2(x+1)^2-5=h$ donne $2(x+1)^2=h+5$, puis $(x+1)^2=\dfrac{h+5}{2}=q>0$. Il y a donc deux points d'intersection.
**Étape 2 — Calculer les abscisses.**
Les abscisses sont $-1-\sqrt{q}$ et $-1+\sqrt{q}$. Comme les deux points ont la même ordonnée $h$, la distance horizontale vaut
$$MN=2\sqrt{q}=2\sqrt{\dfrac{h+5}{2}}=\sqrt{2h+10}.$$
**Étape 3 — Vérifier.**
Pour $h=3$, $MN=\sqrt{16}=4$ ; or $(x+1)^2=4$ donne $x=1$ ou $x=-3$, et $1-(-3)=4$.

> **Conclusion.** La longueur de la corde est $MN=\boxed{\sqrt{2h+10}}$.`,
    r`**Étape 1 — Coordonner $A$ et $B$.**
$x^2=h-2>0$ donne $A(-\sqrt{h-2}\,;\,h)$, $B(\sqrt{h-2}\,;\,h)$ et $AB=2\sqrt{h-2}$.
**Étape 2 — Exprimer l'aire.**
La hauteur de $O$ à la droite $y=h$ vaut $h$. L'aire du triangle $OAB$ est donc
$$\mathcal{A}=\dfrac12\times 2\sqrt{h-2}\times h=h\sqrt{h-2}.$$
**Étape 3 — Résoudre $\mathcal{A}=3$.**
Pour $h>2$, $h\sqrt{h-2}=3$ équivaut à $h^2(h-2)=9$, soit $h^3-2h^2-9=0$. Or $h^3-2h^2-9=(h-3)(h^2+h+3)$ et $h^2+h+3>0$ (discriminant $-11$), donc $h=3$. Pour $h=3$ : $A(-1\,;\,3)$, $B(1\,;\,3)$, aire $=3$.

> **Conclusion.** L'aire vaut $3$ pour $\boxed{3}$.`,
    r`**Étape 1 — Coordonner les points.**
$(x-1)^2=h+2=q>0$ donne $A(1-\sqrt{q}\,;\,h)$, $B(1+\sqrt{q}\,;\,h)$ et $S(1\,;\,-2)$.
**Étape 2 — Calculer les carrés des longueurs.**
$SA^2=(\sqrt{q})^2+(h+2)^2=q+q^2$, de même $SB^2=q+q^2$, et $AB^2=(2\sqrt{q})^2=4q$.
**Étape 3 — Utiliser Pythagore.**
Le triangle est rectangle en $S$ si et seulement si $SA^2+SB^2=AB^2$, soit $2q+2q^2=4q$, donc $2q(q-1)=0$. Comme $q>0$, $q=1$, d'où $h=q-2=-1$. Vérification : $A(0\,;\,-1)$, $B(2\,;\,-1)$ et $SA^2+SB^2=2+2=4=AB^2$.

> **Conclusion.** Le triangle est rectangle en $S$ pour $\boxed{-1}$.`,
    r`**Étape 1 — Largeur au sol.**
$y=0$ donne $-\dfrac18(x-6)^2+8=0$, soit $(x-6)^2=64$, donc $x=-2$ ou $x=14$. La largeur au sol est $14-(-2)=16$ m.
**Étape 2 — Position du camion.**
Centré, le camion occupe la bande $x\in[2\,;\,10]$ : ses coins hauts sont aux points de $\mathcal{P}$ d'abscisses $2$ et $10$.
**Étape 3 — Hauteur maximale.**
$y(2)=-\dfrac18(2-6)^2+8=-2+8=6$, de même $y(10)=6$. Sur $[2\,;\,10]$, le minimum de $y$ est $6$, atteint aux bords, et le sommet vaut $8$ en $x=6$. Le camion passe donc si $H\le 6$.

> **Conclusion.** La hauteur maximale du camion est $\boxed{6}$.`,
    r`**Étape 1 — Forme canonique.**
$-x^2+6x-5=-(x^2-6x+5)=-((x-3)^2-4)=4-(x-3)^2$. Le sommet est $S(3\,;\,4)$.
**Étape 2 — Intersections avec l'axe des abscisses.**
$4-(x-3)^2=0$ donne $(x-3)^2=4$, donc $x=1$ ou $x=5$.
**Étape 3 — Corde de longueur $6$.**
$4-(x-3)^2=h$ donne $(x-3)^2=4-h$. Les abscisses sont $3\pm\sqrt{4-h}$ et $AB=2\sqrt{4-h}$. Alors $2\sqrt{4-h}=6$ donne $\sqrt{4-h}=3$, puis $4-h=9$, soit $h=-5$, bien inférieur à $4$. Vérification : $x=0$ ou $x=6$, $AB=6$.

> **Conclusion.** La longueur $AB$ vaut $6$ pour $\boxed{-5}$.`,
  ],
  "1re-geometrie-reperee-p5-s2": [
    r`**Étape 1 — Appliquer la symétrie.**
Par rapport à l'axe des abscisses, l'abscisse est conservée et l'ordonnée change de signe. Le symétrique de $A(5\,;\,3)$ est donc $A'(5\,;\,-3)$.

**Étape 2 — Éliminer les autres propositions.**
A et C changent le signe de l'abscisse : A correspond à une symétrie par rapport à l'axe des ordonnées, C à une symétrie centrale. D échange les coordonnées, ce qui correspond à la droite d'équation $y=x$.

> **Conclusion.** La bonne réponse est la proposition B : « $(5\,;\,-3)$ ».`,
    r`**Étape 1 — Symétriser $A$.**
Les points $A(0\,;\,1)$ et $B(4\,;\,2)$ sont du même côté de l'axe des abscisses. Le symétrique de $A$ par rapport à cet axe est $A'(0\,;\,-1)$.

**Étape 2 — Appliquer l'inégalité triangulaire.**
Pour tout $M$ de l'axe, $MA=MA'$, donc $MA+MB=MA'+MB\ge A'B$, avec égalité lorsque $M$ appartient au segment $[A'B]$.

**Étape 3 — Calculer le minimum.**
$$A'B=\sqrt{(4-0)^2+(2-(-1))^2}=\sqrt{16+9}=5.$$
L'égalité est atteinte au point d'intersection de $(A'B)$ avec l'axe, $M\left(\dfrac{4}{3}\,;\,0\right)$.

> **Conclusion.** La valeur minimale de $MA+MB$ est $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître la symétrie par rapport à $y=x$.**
La droite d'équation $y=x$ échange l'abscisse et l'ordonnée. Le symétrique de $A(-2\,;\,5)$ est donc $A'(5\,;\,-2)$.

**Étape 2 — Éliminer les autres propositions.**
B $(-5\,;\,2)$ est le symétrique de $A$ par rapport à la droite d'équation $y=-x$. C $(2\,;\,-5)$ est le symétrique de $A$ par rapport à l'origine. D $(-2\,;\,-5)$ est le symétrique de $A$ par rapport à l'axe des abscisses.

> **Conclusion.** La bonne réponse est la proposition A : « $(5\,;\,-2)$ ».`,
    r`**Étape 1 — Exprimer $AM^2$.**
Pour $M(t\,;\,t^2)$, on a
$$AM^2=(t-0)^2+(t^2-1)^2=t^2+t^4-2t^2+1=t^4-t^2+1.$$

**Étape 2 — Minimiser avec $X=t^2$.**
En posant $X=t^2\ge 0$, on obtient $AM^2=X^2-X+1=\left(X-\dfrac{1}{2}\right)^2+\dfrac{3}{4}$.

**Étape 3 — Conclure.**
Le minimum vaut $\dfrac{3}{4}$, atteint lorsque $X=\dfrac{1}{2}\ge 0$, c'est-à-dire $t=\pm\dfrac{\sqrt{2}}{2}$. La distance minimale est $\dfrac{\sqrt{3}}{2}$.

> **Conclusion.** La valeur minimale de $AM^2$ est $\boxed{0.75}$.`,
    r`**Étape 1 — Symétriser $A$ par rapport à l'axe des ordonnées.**
$A(1\,;\,1)$ et $B(3\,;\,4)$ ont une abscisse positive : ils sont du même côté de l'axe. Le symétrique de $A$ est $A'(-1\,;\,1)$.

**Étape 2 — Déterminer la droite $(A'B)$.**
Son coefficient directeur vaut $\dfrac{4-1}{3-(-1)}=\dfrac{3}{4}$. En $x=0$, son ordonnée est $y=1+\dfrac{3}{4}(0-(-1))=\dfrac{7}{4}$.

**Étape 3 — Conclure.**
$(A'B)$ coupe l'axe des ordonnées en $M\left(0\,;\,\dfrac{7}{4}\right)$, point qui minimise $MA+MB$.

> **Conclusion.** La bonne réponse est la proposition B : « $\left(0\,;\,\dfrac{7}{4}\right)$ ».`,
    r`**Étape 1 — Justifier $MA=MA'$.**
$A'$ est le symétrique de $A$ par rapport à $d$, donc $d$ est la médiatrice de $[AA']$. Tout point $M$ de $d$ vérifie $MA=MA'$ : A est vraie.

**Étape 2 — Appliquer l'inégalité triangulaire.**
Pour tout $M\in d$, $MA+MB=MA'+MB\ge A'B$. B est vraie et le minimum vaut $A'B$, donc D est fausse.

**Étape 3 — Étudier l'égalité.**
L'égalité équivaut à $M\in[A'B]$. Comme $M\in d$, seul le point d'intersection de $(A'B)$ et de $d$ convient : C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout point $M$ de $d$, on a $MA=MA'$. » et B : « Pour tout point $M$ de $d$, on a $MA+MB\ge A'B$. ».`,
    r`**Étape 1 — Symétriser $A$ par rapport à $d$.**
$A(0\,;\,1)$ et $B(1\,;\,5)$ ont une abscisse inférieure à $2$ : ils sont du même côté de $d\colon x=2$. Le symétrique de $A$ est $A'(4\,;\,1)$.

**Étape 2 — Appliquer la méthode.**
Pour tout $M\in d$, $MA=MA'$, donc $MA+MB=MA'+MB\ge A'B$.

**Étape 3 — Calculer.**
$$A'B=\sqrt{(1-4)^2+(5-1)^2}=\sqrt{9+16}=5.$$
La droite $(A'B)$ coupe $d$ en $M\left(2\,;\,\dfrac{11}{3}\right)$, où l'égalité est atteinte.

> **Conclusion.** La valeur minimale de $MA+MB$ est $\boxed{5}$.`,
    r`**Étape 1 — Écrire $AM^2$.**
Pour $M(t\,;\,t^2)$ et $A\left(0\,;\,\dfrac{3}{2}\right)$,
$$AM^2=(t-0)^2+\left(t^2-\dfrac{3}{2}\right)^2.$$

**Étape 2 — Développer.**
On a $\left(t^2-\dfrac{3}{2}\right)^2=t^4-3t^2+\dfrac{9}{4}$. Donc
$$AM^2=t^2+t^4-3t^2+\dfrac{9}{4}=t^4-2t^2+\dfrac{9}{4}.$$

**Étape 3 — Vérifier.**
Pour $t=0$, on obtient $\dfrac{9}{4}=\left(\dfrac{3}{2}\right)^2$. Pour $t=1$, on obtient $1-2+\dfrac{9}{4}=\dfrac{5}{4}=1^2+\left(\dfrac{1}{2}\right)^2$.

> **Conclusion.** L'expression demandée est $\boxed{t^4-2*t^2+9/4}$.`,
    r`**Étape 1 — Exprimer $AM^2$.**
Pour $M(t\,;\,t^2)$ et $A(0\,;\,3)$,
$$AM^2=t^2+(t^2-3)^2=t^4-5t^2+9.$$

**Étape 2 — Poser $X=t^2$.**
Avec $X=t^2\ge 0$, $AM^2=X^2-5X+9=\left(X-\dfrac{5}{2}\right)^2+\dfrac{11}{4}$.

**Étape 3 — Conclure.**
La valeur $X=\dfrac{5}{2}$ est positive, donc atteinte pour $t=\pm\sqrt{\dfrac{5}{2}}$. Le minimum de $AM^2$ vaut $\dfrac{11}{4}$ et la distance minimale vaut $\dfrac{\sqrt{11}}{2}$.

> **Conclusion.** La valeur minimale de $AM^2$ est $\boxed{2.75}$.`,
    r`**Étape 1 — Exprimer $AM^2$.**
Pour $M(t\,;\,t^2)$ et $A\left(0\,;\,\dfrac{1}{4}\right)$,
$$AM^2=t^2+\left(t^2-\dfrac{1}{4}\right)^2=t^4+\dfrac{1}{2}t^2+\dfrac{1}{16}=\left(t^2+\dfrac{1}{4}\right)^2.$$

**Étape 2 — Minimiser.**
Pour tout réel $t$, $t^2+\dfrac{1}{4}\ge\dfrac{1}{4}$, donc $AM^2\ge\dfrac{1}{16}$, avec égalité si et seulement si $t=0$.

**Étape 3 — Éliminer les pièges.**
B vient du sommet $X=-\dfrac{1}{4}$ de $X^2+\dfrac{1}{2}X+\dfrac{1}{16}$, interdit car $X=t^2\ge 0$. C est négatif, impossible pour un carré. D est la distance minimale, pas son carré.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{16}$ ».`,
    r`**Étape 1 — Vérifier le même côté.**
Pour $A(1\,;\,2)$, $x+y=3>0$ ; pour $B(2\,;\,2)$, $x+y=4>0$. Les deux points sont du même côté de $\Delta\colon y=-x$.

**Étape 2 — Symétriser $A$.**
La symétrie par rapport à $y=-x$ transforme $(x\,;\,y)$ en $(-y\,;\,-x)$. Donc $A(1\,;\,2)$ a pour symétrique $A'(-2\,;\,-1)$.

**Étape 3 — Calculer le minimum.**
$$A'B=\sqrt{(2-(-2))^2+(2-(-1))^2}=\sqrt{16+9}=5.$$
Ainsi $MA+MB\ge A'B=5$, avec égalité au point d'intersection de $(A'B)$ et de $\Delta$.

> **Conclusion.** La valeur minimale de $MA+MB$ est $\boxed{5}$.`,
    r`**Étape 1 — Placer les points.**
$A(0\,;\,1)$ est au-dessus de l'axe des abscisses et $B(4\,;\,-3)$ en dessous : le segment $[AB]$ coupe l'axe.

**Étape 2 — Inégalité triangulaire.**
Pour tout $M$ de l'axe, $MA+MB\ge AB$, avec égalité si et seulement si $M\in[AB]$. Le minimum est donc atteint à l'intersection de $[AB]$ et de l'axe : A est vraie.

**Étape 3 — Calculer et éliminer.**
La droite $(AB)$ a pour équation $y=1-x$ et coupe l'axe en $M(1\,;\,0)$ : C est fausse. On a $AB=\sqrt{4^2+(-4)^2}=4\sqrt{2}$ : B est vraie. D est la valeur $A'B=2\sqrt{5}$ avec $A'(0\,;\,-1)$, non atteinte car $[A'B]$ ne coupe pas l'axe.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le minimum de $MA+MB$ est atteint lorsque $M$ est le point d'intersection du segment $[AB]$ avec l'axe des abscisses. » et B : « Ce minimum vaut $4\sqrt{2}$. ».`,
    r`**Étape 1 — Symétriser $A$.**
$A\left(0\,;\,\dfrac{3}{2}\right)$ et $B\left(4\,;\,\dfrac{3}{2}\right)$ sont au-dessus de l'axe des abscisses. Le symétrique de $A$ par rapport à cet axe est $A'\left(0\,;\,-\dfrac{3}{2}\right)$.

**Étape 2 — Minimiser $MA+MB$.**
Pour tout $M$ de l'axe, $MA+MB\ge A'B$, avec
$$A'B=\sqrt{4^2+\left(2\times\dfrac{3}{2}\right)^2}=\sqrt{16+9}=5.$$

**Étape 3 — Ajouter $AB$.**
$AB=4$, donc le périmètre minimal du triangle $AMB$ vaut $5+4=9$.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Exprimer $AM^2$.**
Pour $M(t\,;\,t^2)$ et $A(0\,;\,a)$,
$$AM^2=t^2+(t^2-a)^2=t^4+(1-2a)t^2+a^2.$$

**Étape 2 — Poser $X=t^2$.**
Avec $X=t^2\ge 0$, on a $AM^2=X^2+(1-2a)X+a^2=\left(X-\left(a-\dfrac{1}{2}\right)\right)^2+a-\dfrac{1}{4}$.

**Étape 3 — Justifier l'atteinte du minimum.**
Comme $a\ge\dfrac{1}{2}$, on a $a-\dfrac{1}{2}\ge 0$ : la valeur $X=a-\dfrac{1}{2}$ est permise, avec $t=\pm\sqrt{a-\dfrac{1}{2}}$. Le minimum de $AM^2$ vaut donc $a-\dfrac{1}{4}$.

> **Conclusion.** La valeur minimale de $AM^2$ est $\boxed{a-1/4}$.`,
    r`**Étape 1 — Exprimer $AM^2$.**
Pour $M(t\,;\,t^2)$ et $A(3\,;\,0)$,
$$AM^2=(t-3)^2+t^4=t^4+t^2-6t+9.$$

**Étape 2 — Faire apparaître des carrés.**
On vérifie que
$$t^4+t^2-6t+9=(t^2-1)^2+3(t-1)^2+5.$$
En développant : $(t^2-1)^2+3(t-1)^2+5=t^4-2t^2+1+3t^2-6t+3+5=t^4+t^2-6t+9$.

**Étape 3 — Conclure.**
Cette somme est supérieure ou égale à $5$, avec égalité si et seulement si $t^2=1$ et $t=1$, donc $t=1$. Le point $M(1\,;\,1)$ minimise $AM$, avec $AM=\sqrt{5}$.

> **Conclusion.** L'abscisse du point $M$ qui minimise $AM$ est $\boxed{1}$.`,
    r`**Étape 1 — Exprimer $AM^2$.**
Pour $M(t\,;\,t^2)$ et $A(0\,;\,a)$,
$$AM^2=t^2+(t^2-a)^2=t^4+(1-2a)t^2+a^2.$$

**Étape 2 — Utiliser le signe de $1-2a$.**
Comme $a<\dfrac{1}{2}$, on a $1-2a>0$. Pour tout $t\neq 0$, $t^4>0$ et $(1-2a)t^2>0$, donc $AM^2>a^2$.

**Étape 3 — Identifier le minimum.**
Pour $t=0$, $M=O(0\,;\,0)$ et $AO^2=a^2$. La distance $AM$ est donc minimale en $O$, où elle vaut $|a|$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Exprimer $OM^2$.**
Pour $M\left(t\,;\,\dfrac{1}{t}\right)$ avec $t>0$, $OM^2=t^2+\dfrac{1}{t^2}$.

**Étape 2 — Faire apparaître un carré.**
Comme $\left(t-\dfrac{1}{t}\right)^2=t^2-2+\dfrac{1}{t^2}$,
$$OM^2=\left(t-\dfrac{1}{t}\right)^2+2\ge 2.$$

**Étape 3 — Atteindre le minimum.**
Il y a égalité lorsque $t=\dfrac{1}{t}$, soit $t=1$ car $t>0$. Ainsi $M(1\,;\,1)$ et $OM=\sqrt{2}$. La valeur $2$ est le minimum de $OM^2$ ; $1$ et $\dfrac{\sqrt{2}}{2}$ sont trop petits.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{2}$ ».`,
    r`**Étape 1 — Exprimer $AM^2$.**
Pour $M(t\,;\,t^2)$ et $A(0\,;\,a)$, $AM^2=t^4+(1-2a)t^2+a^2$. Avec $X=t^2\ge 0$,
$$AM^2=\left(X-\left(a-\dfrac{1}{2}\right)\right)^2+a-\dfrac{1}{4}.$$

**Étape 2 — Cas $a\ge\dfrac{1}{2}$ et $a=\dfrac{1}{4}$.**
Si $a\ge\dfrac{1}{2}$, la valeur $X=a-\dfrac{1}{2}\ge 0$ est atteignable et le minimum vaut $a-\dfrac{1}{4}$ : A est vraie. Si $a=\dfrac{1}{4}$, $AM^2=\left(t^2+\dfrac{1}{4}\right)^2$ est minimal en $t=0$ seulement : B est fausse.

**Étape 3 — Cas $a=3$.**
Le minimum de $AM^2$ vaut $\dfrac{11}{4}$, donc $AM\ge\dfrac{\sqrt{11}}{2}$, atteint pour $t=\pm\sqrt{\dfrac{5}{2}}\neq 0$. C est vraie et D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $a\ge \dfrac{1}{2}$, la valeur minimale de $AM^2$ vaut $a-\dfrac{1}{4}$. » et C : « Pour $a=3$, la distance minimale de $A$ à $\mathcal{P}$ vaut $\dfrac{\sqrt{11}}{2}$. ».`,
    r`**Étape 1 — Symétriser $A$.**
$A(0\,;\,2)$ et $B(6\,;\,6)$ sont au-dessus de l'axe des abscisses. Le symétrique de $A$ par rapport à cet axe est $A'(0\,;\,-2)$.

**Étape 2 — Déterminer $(A'B)$.**
Son coefficient directeur vaut $\dfrac{6-(-2)}{6-0}=\dfrac{4}{3}$. Comme elle passe par $A'(0\,;\,-2)$, son équation est $y=\dfrac{4}{3}x-2$.

**Étape 3 — Trouver l'intersection avec l'axe.**
On résout $\dfrac{4}{3}x-2=0$, d'où $x=\dfrac{3}{2}=1.5$. Le minimum $MA+MB$ vaut $10$, atteint en $M(1.5\,;\,0)$.

> **Conclusion.** La longueur totale est minimale pour $x=\boxed{1.5}$.`,
    r`**Étape 1 — Symétriser $A$.**
$A(0\,;\,1)$ et $B(6\,;\,3)$ sont au-dessus de l'axe des abscisses. Le symétrique de $A$ par rapport à cet axe est $A'(0\,;\,-1)$.

**Étape 2 — Calculer le minimum.**
Pour tout $M$ de l'axe, $MA+MB=MA'+MB\ge A'B$, avec égalité à l'intersection de $(A'B)$ et de l'axe. Or
$$A'B=\sqrt{6^2+(3-(-1))^2}=\sqrt{36+16}=\sqrt{52}=2\sqrt{13}.$$

**Étape 3 — Éliminer les autres valeurs.**
$2\sqrt{10}=\sqrt{40}$ est la distance $AB$, non atteinte par un point de l'axe. $8$ et $4\sqrt{3}=\sqrt{48}$ ne correspondent à aucun calcul pertinent.

> **Conclusion.** La bonne réponse est la proposition B : « $2\sqrt{13}$ ».`,
  ],
  "1re-geometrie-reperee-p5-s3": [
    r`**Étape 1 — Exprimer le carré de la distance.**
Pour tout réel $t$,
$$AM^2 = (t-0)^2 + (0-3)^2 = t^2 + 9.$$
**Étape 2 — Trouver le minimum.**
Comme $t^2 \ge 0$, on a $AM^2 \ge 9$, avec égalité si et seulement si $t = 0$, c'est-à-dire $M = O$.
**Étape 3 — Revenir à la distance.**
La fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : $AM$ est minimal quand $AM^2$ l'est, donc $AM \ge \sqrt{9} = 3$. L'égalité est atteinte au point $M(0\,;\,0)$, c'est-à-dire à l'origine.

> **Conclusion.** La distance minimale vaut $\boxed{3}$.`,
    r`**Étape 1 — Reconnaître la forme canonique.**
L'équation s'écrit $(x-2)^2 + (y+1)^2 = 3^2$, de la forme $(x-x_0)^2+(y-y_0)^2 = R^2$ avec $x_0=2$, $y_0=-1$ et $R=3$.
**Étape 2 — Identifier centre et rayon.**
C'est l'équation du cercle de centre $\Omega(2\,;\,-1)$ et de rayon $3$ : la proposition C est correcte.
**Étape 3 — Éliminer les distracteurs.**
A confond les signes du centre ; B prend $9$ pour le rayon au lieu de $\sqrt{9}=3$ ; D omet l'égalité à $9$, qui décrit un cercle et non une droite.

> **Conclusion.** La bonne réponse est la proposition C : « le cercle de centre $(2\,;\,-1)$ et de rayon $3$ ».`,
    r`**Étape 1 — Écrire la formule de la distance.**
La formule du carré d'une distance donne, pour $B(1\,;\,0)$ et $M(t\,;\,2t)$,
$$MB^2 = (t-1)^2 + (2t-0)^2.$$
**Étape 2 — Développer chaque terme.**
On a $(t-1)^2 = t^2-2t+1$ et $(2t)^2 = 4t^2$, donc
$$MB^2 = t^2-2t+1+4t^2 = 5t^2-2t+1.$$
**Étape 3 — Vérifier.**
Pour $t=0$, $M=O$ et $MB^2 = 1$ : la formule donne $1$. Pour $t=1$, $M(1\,;\,2)$ et $MB^2 = 4$ : la formule donne $5-2+1=4$.

> **Conclusion.** On obtient $\boxed{5t^2-2t+1}$.`,
    r`**Étape 1 — Vérifier les signes.**
La distance $AM$ est positive ou nulle, et $3 > 0$ : les deux quantités à comparer sont donc dans $[0\,;\,+\infty[$.
**Étape 2 — Utiliser la croissance du carré.**
La fonction $x \mapsto x^2$ est strictement croissante sur $[0\,;\,+\infty[$. Ainsi, pour $AM \ge 0$ :
$$AM > 3 \iff AM^2 > 3^2 = 9.$$
Aucune solution parasite n'apparaît, car les deux membres sont positifs.
**Étape 3 — Conclure.**
L'équivalence est vraie pour tout point $M$ du plan : l'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer le carré de la distance.**
On a
$$MN^2 = (t-3)^2 + (t+1)^2 = t^2-6t+9+t^2+2t+1 = 2t^2-4t+10.$$
**Étape 2 — Étudier le trinôme.**
La forme canonique donne
$$MN^2 = 2(t^2-2t+5) = 2\bigl((t-1)^2+4\bigr) = 2(t-1)^2+8.$$
**Étape 3 — Conclure sur $\mathbb{R}$.**
Comme $2(t-1)^2 \ge 0$, on a $MN^2 \ge 8$, avec égalité pour $t = 1$, qui appartient bien à l'intervalle de variation $\mathbb{R}$.

> **Conclusion.** La valeur minimale de $MN^2$ est $\boxed{8}$.`,
    r`**Étape 1 — Paramétrer puis élever au carré.**
On paramètre $M$ par un réel $t$ et on exprime $AM^2$ en fonction de $t$ : on obtient un trinôme. Comme $AM \ge 0$, minimiser $AM$ revient à minimiser $AM^2$. A et B sont vraies.
**Étape 2 — Écarter C et D.**
Le minimum d'un trinôme peut être atteint à une borne de l'intervalle de variation de $t$, sans que la dérivée s'annule : C est fausse. Élever au carré des quantités de signes inconnus crée des solutions parasites : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Paramétrer $M$ par un réel $t$. » et la proposition B : « Étudier le trinôme $AM^2$ plutôt que $AM$. ».`,
    r`**Étape 1 — Coordonner le point $M$.**
Le point $M$ appartient à la droite d'équation $y = 2-x$ et a pour abscisse $t$. Son ordonnée vaut donc $2-t$ : $M(t\,;\,2-t)$.

**Étape 2 — Appliquer la formule de la distance.**
Dans un repère orthonormé, avec $O(0\,;\,0)$ :
$$OM^2 = (t-0)^2 + \bigl((2-t)-0\bigr)^2 = t^2 + (2-t)^2.$$

**Étape 3 — Développer et réduire.**
On a $(2-t)^2 = 4 - 4t + t^2$, donc
$$OM^2 = t^2 + 4 - 4t + t^2 = 2t^2 - 4t + 4.$$
Pour $t=0$, $M(0\,;\,2)$ et $OM^2 = 4$, ce que confirme la formule.

> **Conclusion.** On obtient $\boxed{2t^2-4t+4}$.`,
    r`**Étape 1 — Traduire l'égalité des distances.**
$MA = MB$ équivaut, les distances étant positives, à $MA^2 = MB^2$. Avec $M(x\,;\,y)$, $A(1\,;\,2)$ et $B(3\,;\,4)$ :
$$(x-1)^2 + (y-2)^2 = (x-3)^2 + (y-4)^2.$$

**Étape 2 — Développer et réduire.**
On obtient $x^2-2x+1 + y^2-4y+4 = x^2-6x+9 + y^2-8y+16$, soit, après simplification des carrés, $4x + 4y - 20 = 0$, c'est-à-dire $x + y - 5 = 0$.

**Étape 3 — Identifier la nature de l'ensemble.**
C'est bien l'équation d'une droite, la médiatrice du segment $[AB]$, et non un cercle : la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « la droite d'équation $x+y-5=0$ ».`,
    r`**Étape 1 — Exprimer $OM^2$.**
Avec $O(0\,;\,0)$ et $M(t^2+1\,;\,2)$ :
$$OM^2 = (t^2+1)^2 + 2^2 = (t^2+1)^2 + 4.$$

**Étape 2 — Étudier le membre de droite.**
Pour tout réel $t$, on a $t^2 \ge 0$, donc $t^2+1 \ge 1$. La fonction carré étant croissante sur $[0\,;\,+\infty[$, $(t^2+1)^2 \ge 1$, avec égalité si et seulement si $t^2+1 = 1$, c'est-à-dire $t = 0$.

**Étape 3 — En déduire le minimum.**
Ainsi $OM^2 \ge 1 + 4 = 5$, et le minimum est atteint pour $t = 0$, au point $M(1\,;\,2)$.

> **Conclusion.** La valeur minimale de $OM^2$ est $\boxed{5}$.`,
    r`**Étape 1 — Exprimer $f$ en fonction de $t^2$.**
On pose $X = t^2$, de sorte que $X \ge 0$ et $t^4 = X^2$. Alors
$$f(t) = 2X^2 + 8X + 1 = 2(X+2)^2 - 7.$$

**Étape 2 — Étudier sur $X \ge 0$.**
La fonction $X \mapsto 2(X+2)^2 - 7$ est croissante sur $[0\,;\,+\infty[$ : son minimum sur cet intervalle est atteint en $X = 0$, c'est-à-dire $t = 0$, et vaut $f(0) = 1$.

**Étape 3 — Réfuter l'affirmation.**
Pour $t = -2$, on a $f(-2) = 2\times 16 + 8\times 4 + 1 = 65$, qui est très loin du minimum $1$. Le minimum n'est donc pas atteint pour $t = -2$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Mettre la distance sous une autre forme.**
Pour $m \neq 0$, on a $D(m) = \dfrac{3\lvert m\rvert}{\sqrt{m^2+1}} = \dfrac{3}{\sqrt{1+\frac{1}{m^2}}}$.

**Étape 2 — Comparer $D(m)$ à $3$.**
Comme $\frac{1}{m^2} > 0$, on a $\sqrt{1+\frac{1}{m^2}} > 1$, donc $D(m) < 3$ pour tout $m \neq 0$. Pour $m = 0$, $D(0) = 0 < 3$. Ainsi la distance reste strictement inférieure à $3$ : elle n'atteint jamais $3$.

**Étape 3 — Étudier le comportement à l'infini.**
Quand $\lvert m\rvert$ devient grand, $\frac{1}{m^2}$ tend vers $0$, donc $D(m)$ s'approche de $3$ d'aussi près que l'on veut sans jamais l'atteindre. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Elle reste strictement inférieure à $3$ et s'en approche d'aussi près que l'on veut quand $\lvert m\rvert$ devient grand. ».`,
    r`**Étape 1 — Examiner A et C.**
Si $b = 0$, l'équation $(x-a)^2 = 2b(y-b/2)$ devient $(x-a)^2 = 0$, soit $x = a$ : c'est une droite, pas une parabole. A est fausse. Pour $b \neq 0$, l'équation s'obtient en élevant au carré $MF = \lvert y \rvert$ avec $F(a\,;\,b)$, car $(x-a)^2+(y-b)^2 = y^2$ équivaut à $(x-a)^2 = 2b(y-b/2)$. C est vraie.

**Étape 2 — Examiner B et D.**
Élever au carré deux membres dont on ne connaît pas le signe peut faire apparaître des solutions parasites : B est vraie. Sur un intervalle fermé, le minimum d'une fonction peut être atteint à une borne sans que la dérivée s'y annule : D est vraie.

> **Conclusion.** Les bonnes réponses sont B : « Élever au carré des quantités de signes inconnus peut créer des solutions parasites. », C : « Pour $b \neq 0$, $(x-a)^2 = 2b(y-b/2)$ équivaut à $MF = \lvert y \rvert$ avec $F(a\,;\,b)$. » et D : « Un minimum peut être atteint à une borne de l'intervalle sans que la dérivée s'y annule. ».`,
    r`**Étape 1 — Exprimer $AM^2$.**
Avec $A(2\,;\,1)$ et $M(t\,;\,t)$ :
$$AM^2 = (t-2)^2 + (t-1)^2 = t^2-4t+4 + t^2-2t+1 = 2t^2-6t+5.$$

**Étape 2 — Mettre sous forme canonique.**
On factorise par $2$ :
$$AM^2 = 2\left(t^2-3t+\frac{5}{2}\right) = 2\left((t-\tfrac{3}{2})^2 - \frac{9}{4} + \frac{10}{4}\right) = 2(t-\tfrac{3}{2})^2 + \frac{1}{2}.$$

**Étape 3 — Conclure.**
Comme $2(t-\frac{3}{2})^2 \ge 0$, on a $AM^2 \ge \frac{1}{2}$, avec égalité pour $t = \frac{3}{2}$. Le minimum vaut donc $\frac{1}{2} = 0{,}5$.

> **Conclusion.** La valeur minimale de $AM^2$ est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Élever au carré.**
Les deux membres $MF$ et $\lvert y \rvert$ sont positifs ou nuls, donc $MF = \lvert y \rvert$ équivaut à $MF^2 = y^2$. Avec $F(1\,;\,2)$ :
$$(x-1)^2 + (y-2)^2 = y^2.$$

**Étape 2 — Développer et réduire.**
On développe : $(x-1)^2 + y^2 - 4y + 4 = y^2$, d'où, en simplifiant $y^2$, $(x-1)^2 = 4y - 4 = 4(y-1)$. L'ensemble $\mathcal{E}$ a bien pour équation $(x-1)^2 = 4(y-1)$.

**Étape 3 — Exprimer $y$ en fonction de $x$.**
On en déduit $y = 1 + \frac{(x-1)^2}{4} = 1 + \frac{x^2-2x+1}{4} = \frac{x^2}{4} - \frac{x}{2} + \frac{5}{4}$.

> **Conclusion.** On obtient $y = \frac{x^2}{4}-\frac{x}{2}+\frac{5}{4}$, soit $x^2/4-x/2+5/4$.`,
    r`**Étape 1 — Poser $X = t^2$.**
Pour tout réel $t$, $X = t^2 \ge 0$, et
$$f(t) = (X-3)^2 + (X-1)^2 = X^2-6X+9 + X^2-2X+1 = 2X^2-8X+10.$$

**Étape 2 — Minimiser sur $X \ge 0$.**
La forme canonique donne $2X^2-8X+10 = 2(X-2)^2 + 2$. Le minimum sur $\mathbb{R}$ est donc $2$, atteint pour $X = 2$, valeur qui appartient bien à $[0\,;\,+\infty[$.

**Étape 3 — Revenir à $t$.**
$X = 2$ signifie $t^2 = 2$, soit $t = \sqrt{2}$ ou $t = -\sqrt{2}$. Le minimum $2$ est donc atteint pour ces deux valeurs.

> **Conclusion.** La bonne réponse est la proposition B : « Le minimum de $f$ sur $\mathbb{R}$ vaut $2$ et est atteint pour $t = \sqrt{2}$ ou $t = -\sqrt{2}$. ».`,
    r`**Étape 1 — Étudier $g$ sur $[0\,;\,+\infty[$.**
On a $g(X) = (X+1)^2 - 4$. Le sommet de la parabole est en $X = -1$, valeur négative qui n'appartient pas à $[0\,;\,+\infty[$. Sur cet intervalle, $g$ est donc strictement croissante : A est fausse et C est vraie.

**Étape 2 — Trouver le minimum de $g$.**
La fonction croissante sur $[0\,;\,+\infty[$ atteint son minimum en $X = 0$ : $g(0) = -3$. B est vraie.

**Étape 3 — Étudier $h(t) = g(t^2)$.**
Pour tout réel $t$, $t^2 \ge 0$, donc $h(t) = g(t^2) \ge g(0) = -3$, avec égalité pour $t = 0$. Le minimum de $h$ vaut $-3$, pas $-4$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont B : « Le minimum de $g$ sur $[0\,;\,+\infty[$ est $-3$, atteint en $X=0$. » et C : « La fonction $g$ est croissante sur $[0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Exprimer $AM^2$.**
Avec $A(0\,;\,1)$ et $M(t\,;\,t^2)$ :
$$AM^2 = (t-0)^2 + (t^2-1)^2 = t^2 + t^4 - 2t^2 + 1 = t^4 - t^2 + 1.$$

**Étape 2 — Poser $X = t^2$.**
Alors $X \ge 0$ et $AM^2 = X^2 - X + 1 = (X-\frac{1}{2})^2 + \frac{3}{4}$. Le minimum sur $\mathbb{R}$ est $\frac{3}{4}$, atteint pour $X = \frac{1}{2}$, valeur positive donc autorisée.

**Étape 3 — Revenir à $t$.**
$t^2 = \frac{1}{2}$ donne $t = \frac{1}{\sqrt{2}}$ ou $t = -\frac{1}{\sqrt{2}}$. Le minimum de $AM^2$ est $\frac{3}{4}$, atteint pour ces deux valeurs.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{3}{4}$, atteint pour $t = \dfrac{1}{\sqrt{2}}$ et $t = -\dfrac{1}{\sqrt{2}}$ ».`,
    r`**Étape 1 — Exprimer $MA^2$ et $MB^2$.**
Avec $M(t\,;\,t)$, $A(0\,;\,2)$ et $B(4\,;\,0)$ :
$$MA^2 = t^2 + (t-2)^2 = 2t^2 - 4t + 4, \qquad MB^2 = (t-4)^2 + t^2 = 2t^2 - 8t + 16.$$

**Étape 2 — Additionner et mettre sous forme canonique.**
On obtient $MA^2 + MB^2 = 4t^2 - 12t + 20 = 4(t^2 - 3t + 5)$. Or $t^2 - 3t + 5 = (t-\frac{3}{2})^2 + \frac{11}{4}$, donc
$$MA^2 + MB^2 = 4(t-\tfrac{3}{2})^2 + 11.$$

**Étape 3 — Conclure.**
Cette somme est supérieure ou égale à $11$, avec égalité pour $t = \frac{3}{2}$.

> **Conclusion.** La valeur minimale de $MA^2 + MB^2$ est $\boxed{11}$.`,
    r`**Étape 1 — Exprimer $OM^2$.**
Avec $O(0\,;\,0)$ et $M(3-3t\,;\,4t)$ :
$$OM^2 = (3-3t)^2 + (4t)^2 = 9 - 18t + 9t^2 + 16t^2 = 25t^2 - 18t + 9.$$

**Étape 2 — Minimiser sur $[0\,;\,1]$.**
La forme canonique donne
$$OM^2 = 25\left(t-\frac{9}{25}\right)^2 + 9 - \frac{81}{25} = 25\left(t-\frac{9}{25}\right)^2 + \frac{144}{25}.$$
Le minimum est atteint pour $t = \frac{9}{25}$, qui appartient à $[0\,;\,1]$.

**Étape 3 — Revenir à la longueur.**
Le minimum de $OM^2$ vaut $\frac{144}{25}$, donc le minimum de $OM$ vaut $\sqrt{\frac{144}{25}} = \frac{12}{5} = 2{,}4$. On le vérifie aussi par la distance de $O$ à la droite $(BC)$ d'équation $4x+3y-12=0$ : $\frac{12}{5} = 2{,}4$.

> **Conclusion.** La longueur minimale vaut $\boxed{2{,}4}$.`,
    r`**Étape 1 — Comparer $D(m)^2$ à $5$.**
Comme $D(m) \ge 0$, $D(m) \le \sqrt{5}$ équivaut à $D(m)^2 \le 5$. Or
$$D(m)^2 \le 5 \iff (2m+1)^2 \le 5(m^2+1) \iff 4m^2+4m+1 \le 5m^2+5 \iff 0 \le m^2-4m+4.$$

**Étape 2 — Factoriser.**
Le membre de droite vaut $(m-2)^2$, qui est toujours positif ou nul pour tout réel $m$. L'inégalité est donc vraie pour tout $m$, et il y a égalité si et seulement si $m = 2$.

**Étape 3 — Conclure.**
Ainsi $D(m) \le \sqrt{5}$ pour tout réel $m$, avec égalité en $m = 2$ : le maximum de $D$ sur $\mathbb{R}$ vaut $\sqrt{5}$ et est atteint pour $m = 2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Elle admet un maximum égal à $\sqrt{5}$, atteint pour $m = 2$. ».`,
  ],
  "1re-geometrie-reperee-p6-s0": [
    r`**Étape 1 — Lire les coefficients.**
Pour $ax+by+c=0$, un vecteur normal est $\vec{n}\binom{a}{b}$. Ici $a=3$ et $b=-2$, donc $\vec{n}\binom{3}{-2}$ est normal à $d$.

**Étape 2 — Écarter les autres propositions.**
C $\binom{2}{3}$ est le vecteur directeur $\binom{-b}{a}$. A $\binom{-2}{3}$ et D $\binom{-3}{2}$ ne sont pas colinéaires à $\vec{n}$.

**Étape 3 — Vérifier.**
$\vec{n}\cdot\binom{2}{3}=3\times2+(-2)\times3=0$ : $\vec{n}$ est orthogonal au vecteur directeur.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom{3}{-2}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $5x-2y+1=0$ est du type $ax+by+c=0$ avec $a=5$, $b=-2$ et $c=1$.

**Étape 2 — Construire un vecteur directeur.**
Un vecteur directeur est $\vec{u}\binom{-b}{a}=\binom{2}{5}$.

**Étape 3 — Identifier $k$.**
Le vecteur $\binom{2}{k}$ est directeur si et seulement s'il est colinéaire à $\binom{2}{5}$, donc $k=5$. Vérification : $5\times2-2\times5=0$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître le cas $b=0$.**
Dans $4x-5=0$, on a $a=4$, $b=0$ et $c=-5$. Le coefficient de $y$ est nul : la droite est du type $x=-\dfrac{c}{a}$.

**Étape 2 — Isoler $x$.**
$$4x-5=0 \iff 4x=5 \iff x=\dfrac{5}{4}.$$
L'ensemble des points tels que $x=\dfrac{5}{4}$ est une droite parallèle à l'axe des ordonnées.

**Étape 3 — Vérifier avec le vecteur directeur.**
Avec $b=0$, $\binom{-b}{a}=\binom{0}{4}$, colinéaire à $\binom{0}{1}$ : la droite est bien verticale.

> **Conclusion.** La droite $d$ est « verticale ».`,
    r`**Étape 1 — Utiliser le vecteur normal.**
Une droite passant par $A(x_A\,;\,y_A)$ et de vecteur normal $\vec{n}\binom{a}{b}$ a pour équation $a(x-x_A)+b(y-y_A)=0$. Ici $a=3$, $b=4$, $x_A=2$ et $y_A=-1$.

**Étape 2 — Développer.**
$$3(x-2)+4(y+1)=0 \iff 3x-6+4y+4=0 \iff 3x+4y-2=0.$$

**Étape 3 — Lire $c$ et vérifier.**
On obtient $c=-2$. Contrôle : $3\times2+4\times(-1)-2=6-4-2=0$, donc $A\in d$ et $c=-2$ convient.

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Utiliser l'équation réduite.**
Pour $y=mx+p$ avec $m=\dfrac{2}{3}$ et $p=-1$, un vecteur normal est $\binom{m}{-1}=\binom{\frac{2}{3}}{-1}$.

**Étape 2 — Choisir un multiple entier.**
En multipliant par $3$, on obtient $\binom{2}{-3}$ : c'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
L'équation cartésienne $2x-3y-3=0$ a pour normale $\binom{2}{-3}$ et pour directeur $\binom{3}{2}$. A $\binom{3}{-2}$, B $\binom{2}{3}$ et D $\binom{3}{2}$ ne sont pas normaux.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{2}{-3}$ ».`,
    r`**Étape 1 — Isoler $y$.**
$6x-4y+5=0 \iff -4y=-6x-5 \iff y=\dfrac{6x+5}{4}=\dfrac{3}{2}x+\dfrac{5}{4}$.

**Étape 2 — Identifier $p$.**
Avec $m=-\dfrac{a}{b}=-\dfrac{6}{-4}=\dfrac{3}{2}$ et $p=-\dfrac{c}{b}=-\dfrac{5}{-4}=\dfrac{5}{4}$, l'ordonnée à l'origine vaut $\dfrac{5}{4}$.

**Étape 3 — Vérifier.**
Pour $x=0$, l'équation $6\times0-4y+5=0$ donne $y=\dfrac{5}{4}=1.25$. Le point $(0\,;\,1.25)$ appartient bien à $d$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{1.25}$.`,
    r`**Étape 1 — Lire un vecteur normal.**
Pour $4x-3y+7=0$, on a $a=4$ et $b=-3$ : le vecteur $\binom{4}{-3}$ est normal à $d$.

**Étape 2 — Tester chaque proposition.**
A $\binom{-8}{6}=-2\binom{4}{-3}$ est colinéaire à un vecteur normal : vraie. B $\binom{3}{4}=\binom{-b}{a}$ est un vecteur directeur : fausse. C $\binom{4}{-3}$ est normal : vraie. D $\binom{12}{9}$ n'est pas colinéaire à $\binom{4}{-3}$ : fausse.

**Étape 3 — Conclure.**
Seules les propositions A et C sont vraies.

> **Conclusion.** Bonnes réponses : proposition A : « $\binom{-8}{6}$ » et proposition C : « $\binom{4}{-3}$ ».`,
    r`**Étape 1 — Rappeler le critère.**
Deux équations définissent la même droite si l'on passe de l'une à l'autre en multipliant $a$, $b$ et $c$ par un même réel non nul.

**Étape 2 — Trouver le coefficient.**
En multipliant $2x-5y+3=0$ par $-3$, on obtient $-6x+15y-9=0$, qui est exactement la seconde équation.

**Étape 3 — Vérifier.**
$2x-5y+3=0 \iff -3(2x-5y+3)=0 \iff -6x+15y-9=0$ : les deux équations sont équivalentes.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Lire un vecteur normal de $d$.**
L'équation $2x-y+4=0$ donne le vecteur normal $\vec{n}\binom{2}{-1}$. La parallèle $\Delta$ admet le même vecteur normal.

**Étape 2 — Écrire l'équation de $\Delta$.**
$\Delta$ passe par $A(1\,;\,-2)$ : $2(x-1)-1(y+2)=0$, soit $2x-2-y-2=0$, donc $2x-y-4=0$.

**Étape 3 — Passer en forme réduite.**
$2x-y-4=0 \iff y=2x-4$. Vérification : pour $x=1$, $y=2-4=-2$, donc $A\in\Delta$.

> **Conclusion.** L'équation réduite est $\boxed{y = 2x-4}$.`,
    r`**Étape 1 — Calculer le vecteur normal.**
$\overrightarrow{BC}\binom{-1-3}{2-0}=\binom{-4}{2}$. La droite $d$ passe par $A(1\,;\,4)$ et admet ce vecteur pour normal.

**Étape 2 — Écrire l'équation de $d$.**
$$-4(x-1)+2(y-4)=0 \iff -4x+4+2y-8=0 \iff -4x+2y-4=0.$$

**Étape 3 — Isoler $y$.**
$-4x+2y-4=0 \iff 2y=4x+4 \iff y=2x+2$. L'ordonnée à l'origine est donc $2$. Vérification : $A(1\,;\,4)$ donne $2\times1+2=4$.

> **Conclusion.** L'ordonnée à l'origine de $d$ est $\boxed{2}$.`,
    r`**Étape 1 — Isoler $y$.**
$5x-2y+7=0 \iff -2y=-5x-7 \iff y=\dfrac{5x+7}{2}$.

**Étape 2 — Séparer les termes.**
$$y=\dfrac{5}{2}x+\dfrac{7}{2}.$$
On retrouve $m=-\dfrac{a}{b}=\dfrac{5}{2}$ et $p=-\dfrac{c}{b}=\dfrac{7}{2}$ : c'est la proposition D.

**Étape 3 — Écarter les autres.**
A et B ont un signe erroné, C inverse les rôles de $a$ et $b$. Vérification : $5x-2\left(\dfrac{5}{2}x+\dfrac{7}{2}\right)+7=5x-5x-7+7=0$.

> **Conclusion.** La bonne réponse est la proposition D : « $y=\dfrac{5}{2}x+\dfrac{7}{2}$ ».`,
    r`**Étape 1 — Vecteurs.**
$\overrightarrow{AB}\binom{2}{6}$ est colinéaire à $\binom{1}{3}$. Donc $\binom{3}{-1}$ est normal à $d$ (A vraie) et $\binom{-1}{3}$ n'est pas directeur (B fausse).

**Étape 2 — Équation cartésienne.**
$d$ passe par $A(2\,;\,-1)$ de normale $\binom{3}{-1}$ : $3(x-2)-(y+1)=0$, soit $3x-y-7=0$ (C vraie).

**Étape 3 — Point $C$.**
$3\times0-7-7=-14\neq0$ : $C\notin d$ (D fausse).

> **Conclusion.** Bonnes réponses : proposition A : « Le vecteur $\binom{3}{-1}$ est un vecteur normal à $d$. » et proposition C : « Une équation cartésienne de $d$ est $3x-y-7=0$. ».`,
    r`**Étape 1 — Trouver un vecteur normal à la hauteur.**
La hauteur issue de $A$ est perpendiculaire à $(BC)$ : $\overrightarrow{BC}\binom{4-1}{-1-3}=\binom{3}{-4}$ est un vecteur normal.

**Étape 2 — Écrire l'équation.**
Par $A(-2\,;\,1)$ : $3(x+2)-4(y-1)=0$, soit $3x+6-4y+4=0$, donc $3x-4y+10=0$ : proposition A.

**Étape 3 — Écarter les autres.**
B et D ne contiennent pas $A$. C passe par $A$ mais c'est la parallèle à $(BC)$. Vérification : $3(-2)-4\times1+10=0$.

> **Conclusion.** La bonne réponse est la proposition A : « $3x-4y+10=0$ ».`,
    r`**Étape 1 — Vecteur normal à $\Delta$.**
$d$ a pour vecteur normal $\binom{2}{-3}$. Comme $\Delta\perp d$, ce vecteur dirige $\Delta$ ; ainsi $\binom{3}{2}$ est un vecteur normal à $\Delta$.

**Étape 2 — Équation de $\Delta$.**
$\Delta$ passe par $A(4\,;\,1)$ : $3(x-4)+2(y-1)=0$, soit $3x+2y-14=0$.

**Étape 3 — Intersection avec l'axe des ordonnées.**
On pose $x=0$ : $2y-14=0$, donc $y=7$. Le point $P(0\,;\,7)$ convient. Vérification : $\binom{3}{2}\cdot\binom{2}{-3}=6-6=0$.

> **Conclusion.** L'ordonnée de $P$ est $\boxed{7}$.`,
    r`**Étape 1 — Vecteurs de $d$ et de $\Delta$.**
La droite $d$ : $x-2y+3=0$ a pour vecteur directeur $\binom{2}{1}$. Comme $\Delta\perp d$, ce vecteur est normal à $\Delta$.

**Étape 2 — Équation de $\Delta$.**
$\Delta$ passe par $A(1\,;\,3)$ : $2(x-1)+1(y-3)=0$, soit $2x+y-5=0$.

**Étape 3 — Forme réduite.**
$2x+y-5=0 \iff y=-2x+5$. Vérification : pour $x=1$, $y=3$ ; le produit des coefficients directeurs vaut $\dfrac{1}{2}\times(-2)=-1$.

> **Conclusion.** L'équation réduite est $\boxed{y = -2x+5}$.`,
    r`**Étape 1 — Traduire « parallèle à l'axe des ordonnées ».**
Une droite est parallèle à l'axe des ordonnées si et seulement si elle est verticale, donc d'équation $x=k$ : le coefficient de $y$ doit être nul.

**Étape 2 — Résoudre.**
Dans $(m-1)x+(m+2)y-3=0$, le coefficient de $y$ est $m+2$. Il s'annule pour $m=-2$.

**Étape 3 — Vérifier.**
Pour $m=-2$ : $-3x-3=0$, soit $x=-1$, droite verticale. De plus $m-1=-3\neq0$, donc l'équation est bien celle d'une droite.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Regrouper selon $m$.**
$mx+(m-1)y+3=0 \iff m(x+y)+(-y+3)=0$. Pour que $A(x\,;\,y)$ vérifie l'équation pour tout réel $m$, il faut et il suffit que $x+y=0$ et $-y+3=0$.

**Étape 2 — Résoudre le système.**
$-y+3=0$ donne $y=3$, puis $x=-y=-3$. Le point commun est $A(-3\,;\,3)$.

**Étape 3 — Vérifier.**
$m(-3)+(m-1)\times3+3=-3m+3m-3+3=0$ pour tout $m$. De plus $(m\,;\,m-1)\neq(0\,;\,0)$, donc $d_m$ est bien une droite.

> **Conclusion.** L'ordonnée de $A$ est $\boxed{3}$.`,
    r`**Étape 1 — Vecteurs.**
$\overrightarrow{AB}\binom{3-1}{4-(-1)}=\binom{2}{5}$. La droite $d_m$ a pour vecteur directeur $\binom{-(m+3)}{2m-1}$.

**Étape 2 — Condition de perpendicularité.**
$d_m\perp(AB) \iff \binom{-(m+3)}{2m-1}\cdot\binom{2}{5}=0$, soit $-2(m+3)+5(2m-1)=0$, c'est-à-dire $-2m-6+10m-5=0$.

**Étape 3 — Résoudre.**
$8m-11=0$ donne $m=\dfrac{11}{8}=1.375$. Vérification : pour $m=1.375$, la normale de $d_m$ est $\binom{1.75}{4.375}$, colinéaire à $\binom{2}{5}$.

> **Conclusion.** La valeur cherchée est $\boxed{1.375}$.`,
    r`**Étape 1 — Côté $(AB)$.**
$\overrightarrow{AB}\binom{4}{-2}$ dirige $(AB)$, de normale $\binom{1}{2}$. Par $A(-1\,;\,2)$ : $x+1+2(y-2)=0$, soit $x+2y-3=0$ : B vraie.

**Étape 2 — Hauteur et médiatrice.**
La hauteur issue de $C$, de normale $\binom{2}{-1}$, a pour équation $2(x-2)-(y-5)=0$, soit $2x-y+1=0$ : A vraie. La médiatrice de $[AB]$ passe par $I(1\,;\,1)$ avec cette normale : $2(x-1)-(y-1)=0$, soit $2x-y-1=0$ : C vraie.

**Étape 3 — Point $I$.**
$2\times1-1+1=2\neq0$ : $I$ n'est pas sur la hauteur issue de $C$, D fausse.

> **Conclusion.** Bonnes réponses : A : « La hauteur issue de $C$ a pour équation $2x-y+1=0$. », B : « La droite $(AB)$ a pour équation $x+2y-3=0$. » et C : « La médiatrice de $[AB]$ a pour équation $2x-y-1=0$. ».`,
    r`**Étape 1 — Équation de $\Delta$.**
$d$ a pour normale $\binom{3}{4}$ et pour directeur $\binom{-4}{3}$. Donc $\Delta\perp d$ a pour normale $\binom{4}{-3}$. Par $A(6\,;\,1)$ : $4(x-6)-3(y-1)=0$, soit $4x-3y-21=0$.

**Étape 2 — Intersection $H$.**
On résout $4x-3y=21$ et $3x+4y=12$. En multipliant la première par $4$ et la seconde par $3$, puis en additionnant : $25x=120$, donc $x=\dfrac{24}{5}$. Alors $4y=12-3\times\dfrac{24}{5}=-\dfrac{12}{5}$, donc $y=-\dfrac{3}{5}$.

**Étape 3 — Vérifier.**
$3\times\dfrac{24}{5}-4\times\dfrac{3}{5}=\dfrac{60}{5}=12$ et $4\times\dfrac{24}{5}+3\times\dfrac{3}{5}=\dfrac{105}{5}=21$.

> **Conclusion.** L'ordonnée de $H$ est $\boxed{-0.6}$.`,
  ],
  "1re-geometrie-reperee-p6-s1": [
    r`**Étape 1 — Calculer le déterminant.**
Ici $a=2$, $b=3$, $a'=4$, $b'=6$, donc $ab'-a'b=2\times6-4\times3=12-12=0$ : les droites sont parallèles.

**Étape 2 — Distinguer les deux cas.**
Les triples $(2\,;\,3\,;\,-1)$ et $(4\,;\,6\,;\,5)$ ne sont pas proportionnels : $4=2\times2$, $6=2\times3$, mais $5\neq2\times(-1)$. Elles sont donc strictement parallèles : ni confondues ni sécantes ; de plus $aa'+bb'=26\neq0$ exclut la perpendicularité.

> **Conclusion.** La bonne réponse est la proposition C : « strictement parallèles ».`,
    r`**Étape 1 — Écrire la condition de parallélisme.**
Ici $a=3$, $b=k$, $a'=2$, $b'=5$. Les droites sont parallèles si, et seulement si, $ab'-a'b=0$, soit $3\times5-2k=0$.

**Étape 2 — Résoudre et vérifier.**
On obtient $15-2k=0$, donc $k=\dfrac{15}{2}=7.5$. Pour $k=7.5$, les vecteurs normaux $(3\,;\,7.5)$ et $(2\,;\,5)$ sont colinéaires : $3\times5-2\times7.5=0$. De plus $3\times3\neq2\times(-1)$, donc les droites sont strictement parallèles.

> **Conclusion.** Les droites sont parallèles pour $\boxed{7.5}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $d\colon 5x-2y+1=0$, $a=5$ et $b=-2$ ; pour $d'\colon 3x+4y-7=0$, $a'=3$ et $b'=4$.

**Étape 2 — Appliquer le critère.**
Les droites sont perpendiculaires si, et seulement si, $aa'+bb'=0$. Ici $aa'+bb'=5\times3+(-2)\times4=15-8=7\neq0$ : elles ne sont pas perpendiculaires. L'erreur classique est d'oublier le signe moins de $b=-2$ ou d'écrire $5\times3-2\times4$.

> **Conclusion.** La réponse est « faux » : $aa'+bb'=7\neq0$.`,
    r`**Étape 1 — Justifier que les droites sont sécantes.**
$ab'-a'b=1\times(-1)-2\times1=-3\neq0$ : les droites ne sont pas parallèles, donc elles sont sécantes en un unique point.

**Étape 2 — Résoudre le système.**
De $d'\colon 2x-y=0$ on tire $y=2x$. En remplaçant dans $d$ : $x+2x-3=0$, soit $3x=3$ et $x=1$. Alors $y=2\times1=2$ : le point d'intersection est $(1\,;\,2)$.

**Étape 3 — Vérifier.**
$1+2-3=0$ et $2\times1-2=0$ : les deux équations sont satisfaites.

> **Conclusion.** L'ordonnée du point d'intersection est $\boxed{2}$.`,
    r`**Étape 1 — Égaliser les coefficients.**
$(3\,;\,4)$ et $(6\,;\,8)$ sont colinéaires : les droites sont parallèles. On divise l'équation de $d'$ par $2$ : $d'\colon 3x+4y+6=0$. Ainsi $a=3$, $b=4$, $c=-5$ et $c'=6$.

**Étape 2 — Appliquer la formule.**
$$\delta=\dfrac{\lvert c-c'\rvert}{\sqrt{a^2+b^2}}=\dfrac{\lvert -5-6\rvert}{\sqrt{3^2+4^2}}=\dfrac{11}{5}=2.2.$$

**Étape 3 — Contrôler.**
Sans diviser $d'$ par $2$, on obtiendrait $\dfrac{\lvert -5-12\rvert}{\sqrt{52}}$ : l'égalisation des coefficients est indispensable.

> **Conclusion.** La distance entre $d$ et $d'$ est $\boxed{2.2}$.`,
    r`**Étape 1 — Condition de confusion.**
Les droites sont confondues si, et seulement si, les triples $(a\,;\,b\,;\,c)$ et $(a'\,;\,b'\,;\,c')$ sont proportionnels. Ici $(a\,;\,b\,;\,c)=(2\,;\,-3\,;\,4)$.

**Étape 2 — Tester les propositions.**
- A : $(4\,;\,-6\,;\,8)=2(2\,;\,-3\,;\,4)$ : c'est $d$.
- B : rapport $2$ pour $x$ et $y$, mais $2\neq8$ : strictement parallèle.
- C : rapport $-1$ pour $x$ et $y$, mais $4\neq-4$ : strictement parallèle.
- D : $2\times2-3\times(-3)=13\neq0$ : sécante.

> **Conclusion.** La bonne réponse est la proposition A : « $4x-6y+8=0$ ».`,
    r`**Étape 1 — Parallélisme et perpendicularité.**
$ab'-a'b=3\times(-6)-4\times2=-26\neq0$ : A est fausse. $aa'+bb'=3\times4+2\times(-6)=0$ : B est vraie.

**Étape 2 — Direction et intersection.**
Un vecteur normal à $d'$ est $(4\,;\,-6)$ et $4\times3+(-6)\times2=0$, donc $\vec{u}(3\,;\,2)$ dirige $d'$ : C est vraie. Le système $3x+2y=1$, $4x-6y=-5$ donne $13x=-2$, soit $x=-\dfrac{2}{13}\neq0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $d$ et $d'$ sont perpendiculaires. » et la proposition C : « $\vec{u}(3\,;\,2)$ dirige $d'$. ».`,
    r`**Étape 1 — Écrire l'équation de $\Delta$.**
$\Delta$ est parallèle à $d\colon 2x-3y+1=0$, donc elle a un vecteur normal colinéaire à $(2\,;\,-3)$ et une équation de la forme $2x-3y+c=0$.

**Étape 2 — Déterminer $c$.**
Comme $A(3\,;\,1)\in\Delta$ : $6-3+c=0$, d'où $c=-3$. Ainsi $\Delta\colon 2x-3y-3=0$, soit $y=\dfrac{2}{3}x-1$.

**Étape 3 — Vérifier.**
Pour $x=0$, $y=-1$ et $2\times0-3\times(-1)-3=0$ ; de plus $1\neq-3$, donc $\Delta$ et $d$ sont strictement parallèles.

> **Conclusion.** L'ordonnée à l'origine de $\Delta$ est $\boxed{-1}$.`,
    r`**Étape 1 — Perpendicularité et intersection.**
$aa'+bb'=1\times2+2\times(-1)=0$ : A est vraie. En posant $x=4-2y$ dans $d'$ : $2(4-2y)-y+1=0$, soit $9-5y=0$, d'où $y=\dfrac{9}{5}$ et $x=\dfrac{2}{5}$. C est vraie.

**Étape 2 — Éliminer B et D.**
Pour $O$ : $0+0-4=-4\neq0$, donc B est fausse. La parallèle à $d'$ passant par $O$ a pour équation $2x-y=0$ et non $2x+y=0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d$ et $d'$ sont perpendiculaires. » et la proposition C : « Leur point d'intersection est $\left(\dfrac{2}{5}\,;\,\dfrac{9}{5}\right)$. ».`,
    r`**Étape 1 — Écrire les équations sous forme générale.**
$d\colon y=\dfrac{3}{4}x+1$ équivaut à $3x-4y+4=0$ ; pour $d'$, on divise par $2$ : $3x-4y+\dfrac{5}{2}=0$. Même vecteur normal $(3\,;\,-4)$ : les droites sont parallèles.

**Étape 2 — Calculer la distance.**
Ici $a=3$, $b=4$, $c=4$ et $c'=\dfrac{5}{2}$, donc $\delta=\dfrac{\left\lvert 4-\dfrac{5}{2}\right\rvert}{\sqrt{3^2+4^2}}=\dfrac{\dfrac{3}{2}}{5}=\dfrac{3}{10}=0.3$.

> **Conclusion.** La distance entre $d$ et $d'$ est $\boxed{0.3}$.`,
    r`**Étape 1 — Écrire la condition de parallélisme.**
Ici $a=m-2$, $b=3$, $a'=2$, $b'=m-1$ : $ab'-a'b=(m-2)(m-1)-2\times3=0$.

**Étape 2 — Résoudre.**
En développant : $m^2-3m+2-6=m^2-3m-4=(m-4)(m+1)=0$, donc $m=4$ ou $m=-1$.

**Étape 3 — Vérifier.**
Pour $m=4$ : $2x+3y-1=0$ et $2x+3y+4=0$, strictement parallèles. Pour $m=-1$ : $-3x+3y-1=0$ et $2x-2y+4=0$, strictement parallèles aussi. Les deux valeurs conviennent : C oublie $m=-1$, A et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $m=4$ ou $m=-1$ ».`,
    r`**Étape 1 — Repérer les coefficients.**
Les coefficients de $x$ et $y$ sont déjà égaux : $a=3$, $b=4$, $c=-m$ et $c'=2$. Elles sont parallèles, distinctes si $m\neq-2$.

**Étape 2 — Appliquer la formule.**
$$\delta=\dfrac{\lvert c-c'\rvert}{\sqrt{a^2+b^2}}=\dfrac{\lvert -m-2\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert m+2\rvert}{5}.$$
Comme $m\ge0$, $m+2>0$, donc $\lvert m+2\rvert=m+2$ et $\delta=\dfrac{m+2}{5}$.

**Étape 3 — Contrôler.**
Pour $m=3$ : $\delta=\dfrac{5}{5}=1=\dfrac{3+2}{5}$.

> **Conclusion.** La distance vaut $\boxed{\dfrac{m+2}{5}}$, soit (m+2)/5.`,
    r`**Étape 1 — Regrouper les termes en $m$.**
$$d_m\colon m(x+2y-1)+(2x-3y-9)=0.$$
Si $x+2y-1=0$ et $2x-3y-9=0$, alors $A\in d_m$ pour tout $m$.

**Étape 2 — Résoudre le système.**
De $x=1-2y$ on tire $2(1-2y)-3y-9=0$, soit $-7y-7=0$ et $y=-1$, puis $x=3$. Le point fixe est $A(3\,;\,-1)$. Il est unique car $d_0$ et $d_1$ sont sécantes (déterminant $7\neq0$).

**Étape 3 — Vérifier.**
Pour $m=0$ : $6+3-9=0$ ; pour $m=5$ : $21-7-5-9=0$.

> **Conclusion.** L'ordonnée du point fixe $A$ est $\boxed{-1}$.`,
    r`**Étape 1 — Longueurs.**
$\overrightarrow{AB}(3\,;\,1)$ et $\overrightarrow{AC}(1\,;\,-3)$ donnent $AB=AC=\sqrt{10}$ : C est vraie (isocèle en $A$). $\overrightarrow{BC}(-2\,;\,-4)$ donne $BC=\sqrt{20}\neq\sqrt{10}$ : B est fausse.

**Étape 2 — Angles droits.**
$\overrightarrow{AB}\cdot\overrightarrow{AC}=3-3=0$ : $(AB)\perp(AC)$, rectangle en $A$ : A est vraie. $\overrightarrow{AB}\cdot\overrightarrow{BC}=-6-4=-10\neq0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le triangle $ABC$ est rectangle en $A$. » et la proposition C : « On a $AB=AC=\sqrt{10}$. ».`,
    r`**Étape 1 — Exprimer la distance.**
Les coefficients $(3\,;\,4)$ sont déjà égaux, avec $c=m$ et $c'=-5$, donc $\delta=\dfrac{\lvert m-(-5)\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert m+5\rvert}{5}$.

**Étape 2 — Résoudre $\delta=3$.**
$\dfrac{\lvert m+5\rvert}{5}=3$ équivaut à $\lvert m+5\rvert=15$, soit $m+5=15$ ou $m+5=-15$, c'est-à-dire $m=10$ ou $m=-20$.

**Étape 3 — Vérifier.**
Pour $m=10$ : $\dfrac{15}{5}=3$ ; pour $m=-20$ : $\dfrac{\lvert -15\rvert}{5}=3$. La somme vaut $10-20=-10$.

> **Conclusion.** La somme des deux valeurs de $m$ est $\boxed{-10}$.`,
    r`**Étape 1 — Équation de $(AB)$.**
$\overrightarrow{AB}(4\,;\,-2)$ et le vecteur normal $(1\,;\,2)$ de $d$ donnent $4\times1+(-2)\times2=0$ : $(AB)$ a pour équation $x+2y+c=0$. En $A(0\,;\,4)$ : $8+c=0$, d'où $c=-8$.

**Étape 2 — Distance.**
$(AB)\colon x+2y-8=0$, $d\colon x+2y-3=0$ sont strictement parallèles, de distance
$$\delta=\dfrac{\lvert -8-(-3)\rvert}{\sqrt{1^2+2^2}}=\dfrac{5}{\sqrt{5}}=\sqrt{5}.$$
$(1\,;\,1)\in d$ mais pas dans $(AB)$ : A, B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « Elles sont strictement parallèles et distantes de $\sqrt{5}$. ».`,
    r`**Étape 1 — Parallélisme et perpendicularité.**
$ab'-a'b=m(-m)-2\times2=-m^2-4<0$ : jamais parallèles, A est fausse. $aa'+bb'=2m-2m=0$ : B est vraie.

**Étape 2 — Tester C et D.**
Pour $m=2$ : $2x+2y-4=0$ et $2x-2y+1=0$, déterminant $-8\neq0$ : sécantes, non confondues, C est fausse. Pour $A(0\,;\,2)$ : $0+4-4=0$ pour tout $m$, donc $A\in d_m$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tout réel $m$, $d_m$ et $\Delta_m$ sont perpendiculaires. » et la proposition D : « Toutes les droites $d_m$ passent par $A(0\,;\,2)$. ».`,
    r`**Étape 1 — Intersection de $d_1$ et $d_2$.**
$1\times(-1)-2\times1=-3\neq0$ : $d_1$ et $d_2$ sont sécantes. De $d_1$ on tire $y=2-x$ ; dans $d_2$ : $2x-(2-x)+1=0$, soit $3x=1$ et $x=\dfrac{1}{3}$, puis $y=\dfrac{5}{3}$. Donc $I\left(\dfrac{1}{3}\,;\,\dfrac{5}{3}\right)$.

**Étape 2 — Imposer $I\in d_3$.**
$\dfrac{m}{3}+3\times\dfrac{5}{3}-4=0$, soit $\dfrac{m}{3}+1=0$, donc $m=-3$. Vérification : $-3\times\dfrac{1}{3}+5-4=-1+1=0$.

> **Conclusion.** Les trois droites sont concourantes pour $\boxed{-3}$.`,
    r`**Étape 1 — Parallélisme et angle droit.**
$\overrightarrow{AB}(4\,;\,1)$ et $\overrightarrow{CD}(-4\,;\,-1)$ sont colinéaires : A est vraie. $\overrightarrow{BC}(-1\,;\,4)$ et $\overrightarrow{AB}\cdot\overrightarrow{BC}=0$ : B est vraie.

**Étape 2 — Distance et nature.**
$(AB)\colon x-4y+3=0$ et $(CD)\colon x-4y+20=0$ donnent $\delta=\sqrt{17}\neq17$ : C est fausse. $ABCD$ est un carré de côté $\sqrt{17}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(AB)$ et $(CD)$ sont parallèles. » et la proposition B : « $(AB)$ et $(BC)$ sont perpendiculaires. ».`,
    r`**Étape 1 — Position relative de $d$ et $d'$.**
$2\times(-6)-4\times(-3)=0$ donc $d\parallel d'$ ; $aa'+bb'=2\times4+3\times6=26\neq0$ : A est fausse. $(4\,;\,-6)=2(2\,;\,-3)$ mais $9\neq2$ : non confondues, B est fausse.

**Étape 2 — Distance et droite $\Delta$.**
$d'\colon 2x-3y+\dfrac{9}{2}=0$ donne $\delta=\dfrac{7}{2\sqrt{13}}\neq\dfrac{4}{\sqrt{13}}$ : C est fausse. Enfin $(3\,;\,2)\cdot(2\,;\,-3)=0$, donc $\Delta\perp d$ et $\Delta\perp d'$, D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $\Delta$ est perpendiculaire à $d$ et à $d'$. ».`,
  ],
  "1re-geometrie-reperee-p6-s2": [
    r`**Étape 1 — Reconnaître une droite horizontale.**
La droite $d\colon y=3$ est horizontale, de vecteur normal $\vec{n}(0\,;\,1)$. Le projeté orthogonal $H$ de $M(5\,;\,-2)$ a donc la même abscisse que $M$ et pour ordonnée $3$ : $H(5\,;\,3)$.

**Étape 2 — Calculer la distance.**
$M$ et $H$ ont la même abscisse, donc
$$MH = \lvert 3-(-2)\rvert = 5.$$

**Étape 3 — Vérifier avec la formule.**
Pour $d\colon 0x+1y-3=0$, on trouve $t=-\dfrac{1\times(-2)-3}{1}=5$, d'où $H=M+5\vec{n}=(5\,;\,3)$.

> **Conclusion.** La distance $MH$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Identifier la droite $d$.**
La droite $d\colon x=4$ est verticale : ses points ont pour abscisse $4$ et un vecteur normal est $\vec{n}(1\,;\,0)$.

**Étape 2 — Déterminer $H$.**
$H$ appartient à $d$, donc son abscisse vaut $4$. Comme $\overrightarrow{MH}$ est colinéaire à $\vec{n}(1\,;\,0)$, il est horizontal : l'ordonnée de $H$ est celle de $M$, soit $1$. Ainsi $H(4\,;\,1)$.

**Étape 3 — Éliminer les autres propositions.**
A a pour ordonnée $4$, C échange abscisse et ordonnée de $M$, D inverse les coordonnées de $H$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(4\,;\,1)$ ».`,
    r`**Étape 1 — Calculer $ax_0+by_0+c$.**
Ici $a=3$, $b=4$, $c=-5$ et $M(1\,;\,2)$, donc
$$ax_0+by_0+c = 3\times 1+4\times 2-5 = 3+8-5 = 6.$$

**Étape 2 — Calculer $a^2+b^2$.**
$$a^2+b^2 = 3^2+4^2 = 9+16 = 25.$$

**Étape 3 — Appliquer la formule.**
$$t = -\dfrac{ax_0+by_0+c}{a^2+b^2} = -\dfrac{6}{25} = -0.24.$$

**Étape 4 — Vérifier.**
On obtient $H(1-0.72\,;\,2-0.96) = (0.28\,;\,1.04)$ et $3\times 0.28+4\times 1.04-5 = 0.84+4.16-5 = 0$ : $H\in d$.

> **Conclusion.** On a $\boxed{-0.24}$.`,
    r`**Étape 1 — Comparer $MH$ et $MN$.**
Soit $H$ le projeté orthogonal de $M$ sur $d$ et $N$ un point de $d$ distinct de $H$. Par définition, $(MH)\perp d$, donc le triangle $MHN$ est rectangle en $H$.

**Étape 2 — Utiliser l'hypoténuse.**
Dans ce triangle rectangle, l'hypoténuse $[MN]$ est le plus long des côtés : $MN > MH$. Ainsi $MH$ est la plus petite distance possible entre $M$ et un point de $d$. Si $N=H$, alors $MN=MH$.

**Étape 3 — Conclure.**
Le projeté orthogonal $H$ est bien le point de $d$ le plus proche de $M$ : l'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier $a$, $b$, $c$.**
Pour $d\colon 2x-y+3=0$, on a $a=2$, $b=-1$, $c=3$, donc $\vec{n}(2\,;\,-1)$.

**Étape 2 — Calculer les ingrédients.**
Pour $M(-1\,;\,4)$ :
$$ax_0+by_0+c = 2\times(-1)-4+3 = -3,\qquad a^2+b^2 = 4+1 = 5.$$

**Étape 3 — Calculer l'abscisse de $H$.**
$$x_H = x_0-\dfrac{a(ax_0+by_0+c)}{a^2+b^2} = -1-\dfrac{2\times(-3)}{5} = -1+\dfrac{6}{5} = \dfrac{1}{5} = 0.2.$$

**Étape 4 — Vérifier.**
$y_H = 4-\dfrac{(-1)\times(-3)}{5} = \dfrac{17}{5}$ et $2\times\dfrac{1}{5}-\dfrac{17}{5}+3 = \dfrac{2-17+15}{5} = 0$ : $H\in d$.

> **Conclusion.** L'abscisse de $H$ est $\boxed{0.2}$.`,
    r`**Étape 1 — Calculer $ax_0+by_0+c$.**
Ici $a=1$, $b=2$, $c=-4$ et $M(3\,;\,1)$, donc
$$ax_0+by_0+c = 3+2\times 1-4 = 1.$$

**Étape 2 — Calculer $t$.**
Comme $a^2+b^2 = 1+4 = 5$,
$$t = -\dfrac{1}{5}.$$

**Étape 3 — Obtenir $H$.**
$$H = M+t\vec{n} = \left(3-\dfrac{1}{5}\,;\,1-\dfrac{2}{5}\right) = \left(\dfrac{14}{5}\,;\,\dfrac{3}{5}\right).$$
Vérification : $\dfrac{14}{5}+\dfrac{6}{5}-4 = 0$.

**Étape 4 — Éliminer les autres propositions.**
B correspond à $t=+\dfrac{1}{5}$, C à une inversion de $a$ et $b$, D à l'oubli du dénominateur $5$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\left(\dfrac{14}{5}\,;\,\dfrac{3}{5}\right)$ ».`,
    r`**Étape 1 — Calculer $ax_0+by_0+c$.**
Pour $d\colon x+y-2=0$, on a $a=1$, $b=1$, $c=-2$, $x_0=m$, $y_0=0$, donc
$$ax_0+by_0+c = m+0-2 = m-2.$$

**Étape 2 — Calculer $t$.**
Comme $a^2+b^2=2$,
$$t = -\dfrac{m-2}{2} = \dfrac{2-m}{2}.$$

**Étape 3 — Exprimer l'abscisse de $H$.**
$$x_H = m+t\times 1 = m+\dfrac{2-m}{2} = \dfrac{2m+2-m}{2} = \dfrac{m+2}{2} = \dfrac{m}{2}+1.$$

**Étape 4 — Vérifier.**
Pour $m=0$, on trouve $x_H=1$ : en effet $H(1\,;\,1)\in d$ et $\overrightarrow{MH}(1\,;\,1)$ est normal à $d$. Avec la variable $x$, l'expression est $x/2+1$.

> **Conclusion.** L'abscisse cherchée est $\boxed{x/2+1}$.`,
    r`**Étape 1 — Trouver un vecteur normal à $\Delta$.**
$d\colon 2x-3y+5=0$ a pour vecteur normal $\vec{n}(2\,;\,-3)$ et pour vecteur directeur $\vec{u}(3\,;\,2)$. Comme $\Delta\perp d$, la droite $\Delta$ a pour vecteur normal $\vec{u}(3\,;\,2)$.

**Étape 2 — Déterminer $c$.**
Une équation de $\Delta$ est $3x+2y+c=0$. En utilisant $M(-1\,;\,4)\in\Delta$ :
$$3\times(-1)+2\times 4+c = 0 \iff 5+c = 0 \iff c = -5.$$

**Étape 3 — Vérifier.**
$\Delta\colon 3x+2y-5=0$ passe par $M$ car $-3+8-5=0$. Son vecteur normal $(3\,;\,2)$ vérifie $(3\,;\,2)\cdot(2\,;\,-3) = 6-6 = 0$ : $\Delta\perp d$.

> **Conclusion.** On a $\boxed{-5}$.`,
    r`**Étape 1 — Calculer $H$.**
Pour $d\colon x+y-3=0$, $\vec{n}(1\,;\,1)$, $a^2+b^2=2$ et $ax_0+by_0+c = 2-1-3 = -2$, donc $t = -\dfrac{-2}{2} = 1$ et $H = M+\vec{n} = (3\,;\,0)$ : A est vraie.

**Étape 2 — Calculer $\overrightarrow{MH}$ et $MH$.**
$\overrightarrow{MH} = (3-2\,;\,0+1) = (1\,;\,1)$ : B est vraie. Alors $MH = \sqrt{1^2+1^2} = \sqrt{2}$, donc C est fausse.

**Étape 3 — Vérifier D.**
$(MH)$ passe par $M(2\,;\,-1)$ et $H(3\,;\,0)$, or $2-(-1)-3 = 0$ et $3-0-3 = 0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $H(3\,;\,0)$ », la proposition B : « $\overrightarrow{MH}(1\,;\,1)$ » et la proposition D : « La droite $(MH)$ a pour équation $x-y-3=0$. ».`,
    r`**Étape 1 — Calculer $t$.**
Pour $d\colon 4x-3y+1=0$, on a $\vec{n}(4\,;\,-3)$ et $a^2+b^2=25$. Avec $M(0\,;\,3)$ : $ax_0+by_0+c = 0-9+1 = -8$, donc
$$t = -\dfrac{-8}{25} = \dfrac{8}{25}.$$

**Étape 2 — Calculer $MH$.**
Comme $\overrightarrow{MH} = t\vec{n}$ et $\lVert\vec{n}\rVert = \sqrt{4^2+(-3)^2} = 5$,
$$MH = \lvert t\rvert\times 5 = \dfrac{8}{25}\times 5 = \dfrac{8}{5}.$$

**Étape 3 — Éliminer les autres propositions.**
A oublie la racine carrée dans $a^2+b^2$, B remplace $\sqrt{a^2+b^2}$ par $a+b=7$, D multiplie par $3$ la distance. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{8}{5}$ ».`,
    r`**Étape 1 — Écrire $d$ sous forme cartésienne.**
$y=2x+1$ équivaut à $2x-y+1=0$ : on a $a=2$, $b=-1$, $c=1$ et $\vec{n}(2\,;\,-1)$.

**Étape 2 — Calculer $t$.**
Avec $M(-2\,;\,5)$ :
$$ax_0+by_0+c = 2\times(-2)-5+1 = -8,\qquad a^2+b^2 = 5,$$
donc $t = -\dfrac{-8}{5} = \dfrac{8}{5}$.

**Étape 3 — Calculer l'ordonnée de $H$.**
$$y_H = y_0+b\,t = 5-1\times\dfrac{8}{5} = \dfrac{25}{5}-\dfrac{8}{5} = \dfrac{17}{5} = 3.4.$$
On a aussi $x_H = -2+2\times\dfrac{8}{5} = \dfrac{6}{5}$ et $2\times\dfrac{6}{5}+1 = \dfrac{17}{5}$ : $H\in d$.

> **Conclusion.** L'ordonnée de $H$ est $\boxed{3.4}$.`,
    r`**Étape 1 — Calculer $t$.**
Pour $d\colon x-2y+3=0$, on a $a=1$, $b=-2$, $c=3$ et $\vec{n}(1\,;\,-2)$. Avec $M(4\,;\,1)$ :
$$ax_0+by_0+c = 4-2+3 = 5,\qquad a^2+b^2 = 5,\qquad t = -\dfrac{5}{5} = -1.$$

**Étape 2 — Calculer $H$.**
$$H = M+t\vec{n} = (4-1\,;\,1+2) = (3\,;\,3).$$
Vérification : $3-2\times 3+3 = 0$, donc $H\in d$.

**Étape 3 — Éliminer les autres propositions.**
A correspond à $t=+1$, B à l'erreur $c=-3$, D à une erreur de signe sur l'ordonnée de $M+t\vec{n}$. Seule C donne un point de $d$.

> **Conclusion.** La bonne réponse est la proposition C : « $(3\,;\,3)$ ».`,
    r`**Étape 1 — Calculer $t$ en fonction de $m$.**
Pour $d\colon x+2y-10=0$, $\vec{n}(1\,;\,2)$ et $a^2+b^2=5$. Avec $M_m(m\,;\,2m)$ :
$$ax_0+by_0+c = m+4m-10 = 5(m-2),\qquad t = -\dfrac{5(m-2)}{5} = 2-m.$$

**Étape 2 — Calculer $H_m$.**
$$H_m = M_m+t\vec{n} = (m+2-m\,;\,2m+2(2-m)) = (2\,;\,4).$$
Ainsi $H_m(2\,;\,4)$ pour tout réel $m$ : ce point ne dépend pas de $m$.

**Étape 3 — Éliminer les autres propositions.**
B et D ne sont pas sur $d$ ; C est sur $d$ mais $\overrightarrow{M_0C} = (0\,;\,5)$ n'est pas colinéaire à $\vec{n}(1\,;\,2)$. Seule A convient, et $(2\,;\,4)\in d$ car $2+2\times 4-10=0$.

> **Conclusion.** La bonne réponse est la proposition A : « $(2\,;\,4)$ ».`,
    r`**Étape 1 — Interpréter le minimum.**
Parmi les points de $d$, le plus proche de $O$ est le projeté orthogonal $H$ de $O$ sur $d$. Donc $OM_t$ est minimale lorsque $M_t = H$.

**Étape 2 — Calculer $H$.**
$d\colon y=x+1$ s'écrit $x-y+1=0$ : $\vec{n}(1\,;\,-1)$, $a^2+b^2=2$. Pour $O(0\,;\,0)$, $ax_0+by_0+c = 1$, donc
$$t_H = -\dfrac{1}{2},\qquad H = O-\dfrac{1}{2}(1\,;\,-1) = \left(-\dfrac{1}{2}\,;\,\dfrac{1}{2}\right).$$

**Étape 3 — Lire le paramètre.**
L'abscisse de $H$ vaut $-\dfrac{1}{2}$, d'où le minimum pour $t = -\dfrac{1}{2}$. Pour $t=-1$ ou $t=0$, on obtient $OM_t = 1$, ce qui est plus grand.

> **Conclusion.** La bonne réponse est la proposition D : « $-\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Vérifier que $H$ appartient à $d$.**
$1-2\times 1+1 = 0$, donc $H(1\,;\,1)\in d$. Il reste à imposer que $\overrightarrow{MH}$ soit colinéaire à un vecteur normal de $d$.

**Étape 2 — Traduire la colinéarité.**
Un vecteur normal de $d\colon x-2y+1=0$ est $\vec{n}(1\,;\,-2)$. Or
$$\overrightarrow{MH} = (1-3\,;\,1-m) = (-2\,;\,1-m).$$
La colinéarité s'écrit
$$(-2)\times(-2)-(1-m)\times 1 = 0 \iff 3+m = 0 \iff m = -3.$$

**Étape 3 — Vérifier avec la formule.**
Pour $m=-3$, $M(3\,;\,-3)$ : $ax_0+by_0+c = 3+6+1 = 10$, $t = -\dfrac{10}{5} = -2$, d'où $M+t\vec{n} = (1\,;\,1) = H$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Calculer $ax_0+by_0+c$.**
Pour $d\colon x-2y+3=0$, on a $a=1$, $b=-2$, $c=3$ et $\vec{n}(1\,;\,-2)$. Avec $M_m(m\,;\,-m)$ :
$$ax_0+by_0+c = m-2(-m)+3 = 3m+3.$$

**Étape 2 — Calculer $t$.**
Comme $a^2+b^2=1+4=5$,
$$t = -\dfrac{3m+3}{5}.$$

**Étape 3 — Exprimer l'ordonnée de $H_m$.**
$$y_H = y_0+b\,t = -m+(-2)\times\left(-\dfrac{3m+3}{5}\right) = \dfrac{-5m+6m+6}{5} = \dfrac{m+6}{5}.$$
Pour $m=-1$, $M_{-1}(-1\,;\,1)\in d$, donc $H_{-1}=M_{-1}$ et $y_H = 1 = \dfrac{-1+6}{5}$ : cohérent. Avec la variable $x$, l'expression est $(x+6)/5$.

> **Conclusion.** L'ordonnée cherchée est $\boxed{(x+6)/5}$.`,
    r`**Étape 1 — Situer le minimum.**
Soit $H$ le projeté orthogonal de $A$ sur $d$. Pour tout point $M$ de $d$, le triangle $AHM$ est rectangle en $H$ (ou $M=H$), donc $AM^2 = AH^2+HM^2 \ge AH^2$, avec égalité si et seulement si $M=H$.

**Étape 2 — Calculer $H$.**
Pour $A(1\,;\,-2)$ et $d\colon 3x+4y-10=0$ : $ax_0+by_0+c = 3-8-10 = -15$, $a^2+b^2=25$, donc $t = \dfrac{15}{25} = \dfrac{3}{5}$ et
$$H = A+\dfrac{3}{5}(3\,;\,4) = \left(\dfrac{14}{5}\,;\,\dfrac{2}{5}\right).$$

**Étape 3 — Calculer le minimum.**
$\overrightarrow{AH} = \dfrac{3}{5}(3\,;\,4)$, donc
$$AH^2 = \dfrac{9}{25}(9+16) = \dfrac{9}{25}\times 25 = 9.$$
Le minimum de $AM^2$ est donc $9$, atteint en $H$.

> **Conclusion.** La valeur minimale de $AM^2$ est $\boxed{9}$.`,
    r`**Étape 1 — Exprimer $MA^2+MB^2$ en fonction de $t$.**
Comme $M$ est sur $d\colon y=x+1$ et a pour abscisse $t$, $M(t\,;\,t+1)$. Alors
$$MA^2 = (t-1)^2+(t-1)^2 = 2(t-1)^2,$$
$$MB^2 = (t-3)^2+(t+3)^2 = 2t^2+18,$$
donc $MA^2+MB^2 = 2(t^2-2t+1)+2t^2+18 = 4t^2-4t+20$.

**Étape 2 — Mettre sous forme canonique.**
$$4t^2-4t+20 = 4\left(t-\dfrac{1}{2}\right)^2+19.$$
Cette somme vaut $19$ pour $t=\dfrac{1}{2}$ et elle est strictement supérieure à $19$ sinon.

**Étape 3 — Interpréter.**
Le point est $H\left(\dfrac{1}{2}\,;\,\dfrac{3}{2}\right)$ : c'est le projeté orthogonal sur $d$ du milieu $I(2\,;\,0)$ de $[AB]$.

> **Conclusion.** La somme est minimale pour $\boxed{0.5}$.`,
    r`**Étape 1 — Équation de $(AB)$.**
$\overrightarrow{AB}(4\,;\,2)$ dirige $(AB)$ ; un vecteur normal est $\vec{n}(1\,;\,-2)$ car $4\times 1+2\times(-2)=0$. Donc $(AB)\colon x-2y+c=0$. Avec $A(-1\,;\,2)$ : $-1-4+c=0$, soit $c=5$. Ainsi $(AB)\colon x-2y+5=0$ (et $3-8+5=0$ pour $B$).

**Étape 2 — Calculer $CH$.**
$H$ est le projeté orthogonal de $C(2\,;\,-1)$ sur $(AB)$, donc $\overrightarrow{CH} = t\vec{n}$ avec $a=1$, $b=-2$, $c=5$ :
$$ax_0+by_0+c = 2+2+5 = 9,\qquad a^2+b^2 = 5,\qquad t = -\dfrac{9}{5}.$$
Ainsi $CH = \lvert t\rvert\sqrt{a^2+b^2} = \dfrac{9}{5}\sqrt{5} = \dfrac{9}{\sqrt{5}}$.

**Étape 3 — Calculer l'aire.**
$AB = \sqrt{4^2+2^2} = 2\sqrt{5}$, donc
$$\mathcal{A} = \dfrac{AB\times CH}{2} = \dfrac{2\sqrt{5}\times\dfrac{9}{\sqrt{5}}}{2} = 9.$$

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{9}$.`,
    r`**Étape 1 — Calculer $H$.**
Pour $d\colon x+y-4=0$, on a $\vec{n}(1\,;\,1)$ et $a^2+b^2=2$. Avec $A(1\,;\,1)$ : $ax_0+by_0+c = 1+1-4 = -2$, donc $t = -\dfrac{-2}{2} = 1$ et
$$H = A+\vec{n} = (2\,;\,2).$$
A est vraie et $H\in d$ car $2+2-4=0$.

**Étape 2 — Calculer $A'$ et $AA'$.**
$H$ milieu de $[AA']$ donne $A' = 2H-A = (3\,;\,3)$ : B est fausse. De plus $\overrightarrow{AH}(1\,;\,1)$, donc $AH=\sqrt{2}$ et $AA'=2AH=2\sqrt{2}$ : C est vraie.

**Étape 3 — Vérifier D.**
$(AH)\perp d$ et $H$ est le milieu de $[AA']$ : $d$ est la médiatrice de $[AA']$. Donc tout point $N$ de $d$ vérifie $NA=NA'$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $H(2\,;\,2)$ », la proposition C : « $AA' = 2\sqrt{2}$ » et la proposition D : « Pour tout point $N$ de $d$, $NA = NA'$. ».`,
  ],
  "1re-geometrie-reperee-p6-s3": [
    r`**Étape 1 — Identifier les coefficients.**
La droite $d$ a pour équation $3x-4y+5=0$, donc $a=3$, $b=-4$ et $c=5$. Pour $A(2\,;\,-1)$, on a $x_0=2$ et $y_0=-1$.

**Étape 2 — Appliquer la formule.**
$$d(A,d)=\dfrac{\lvert 3\times 2-4\times(-1)+5\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{\lvert 6+4+5\rvert}{\sqrt{25}}=\dfrac{15}{5}=3.$$

**Étape 3 — Éliminer les autres propositions.**
A oublie que $-4\times(-1)=+4$ et calcule $6-4+5=7$, d'où $\dfrac{7}{5}$. C omet la racine carrée : $\dfrac{15}{25}=\dfrac{3}{5}$. D oublie de diviser par $\sqrt{a^2+b^2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Reconnaître la forme de l'équation.**
La droite $d$ est donnée sous la forme réduite $y=mx+p$ avec $m=\dfrac{3}{4}$ et $p=-2$. Pour $M(1\,;\,2)$, on a $x_0=1$ et $y_0=2$.

**Étape 2 — Appliquer la formule adaptée.**
$$d(M,d)=\dfrac{\lvert mx_0-y_0+p\rvert}{\sqrt{m^2+1}}=\dfrac{\left\lvert \dfrac{3}{4}-2-2\right\rvert}{\sqrt{\dfrac{9}{16}+1}}.$$
Le numérateur vaut $\left\lvert -\dfrac{13}{4}\right\rvert=\dfrac{13}{4}$ et le dénominateur vaut $\sqrt{\dfrac{25}{16}}=\dfrac{5}{4}$.

**Étape 3 — Conclure.**
$$d(M,d)=\dfrac{13/4}{5/4}=\dfrac{13}{5}=2.6.$$

> **Conclusion.** La distance du point $M$ à la droite $d$ est $\boxed{2.6}$.`,
    r`**Étape 1 — Rappeler le critère d'appartenance.**
Un point $A(x_0\,;\,y_0)$ appartient à la droite $d\colon ax+by+c=0$ si et seulement si $ax_0+by_0+c=0$, c'est-à-dire si et seulement si $d(A,d)=0$.

**Étape 2 — Remplacer par les coordonnées de $A$.**
Pour $A(3\,;\,-1)$ et $d\colon 2x+5y-1=0$ :
$$2\times 3+5\times(-1)-1=6-5-1=0.$$

**Étape 3 — Interpréter.**
L'égalité est vérifiée : la distance de $A$ à $d$ est donc nulle, et le point $A$ appartient bien à la droite $d$.

> **Conclusion.** La réponse est « oui » : le point $A$ appartient à la droite $d$.`,
    r`**Étape 1 — Calculer la longueur de la base $AB$.**
Les points $A(0\,;\,0)$ et $B(4\,;\,0)$ sont sur l'axe des abscisses, donc $AB=\sqrt{(4-0)^2+(0-0)^2}=4$.

**Étape 2 — Calculer la distance de $C$ à la droite $(AB)$.**
La droite $(AB)$ est l'axe des abscisses, d'équation $y=0$. La distance de $C(1\,;\,3)$ à cette droite est la valeur absolue de son ordonnée : $d(C,(AB))=3$.

**Étape 3 — Appliquer la formule de l'aire.**
$$\mathcal{A}=\dfrac{1}{2}\times AB\times d(C,(AB))=\dfrac{1}{2}\times 4\times 3=6.$$

**Étape 4 — Vérifier.**
Le triangle a une base de $4$ unités et une hauteur de $3$ unités : son aire vaut bien $6$ unités d'aire.

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{6}$.`,
    r`**Étape 1 — Appliquer la formule à chaque droite.**
Pour $A(1\,;\,1)$ et $d\colon ax+by+c=0$, on calcule $\dfrac{\lvert a+b+c\rvert}{\sqrt{a^2+b^2}}$.

**Étape 2 — Calculer les quatre distances.**
$d_1$ : $\dfrac{\lvert 3+4-17\rvert}{5}=\dfrac{10}{5}=2$.
$d_2$ : $\dfrac{\lvert 4+3-9\rvert}{5}=\dfrac{2}{5}\neq 2$.
$d_3$ : $\dfrac{\lvert 3+4+3\rvert}{5}=\dfrac{10}{5}=2$.
$d_4$ : $\dfrac{\lvert 1+1-4\rvert}{\sqrt{2}}=\dfrac{2}{\sqrt{2}}=\sqrt{2}\neq 2$.

**Étape 3 — Conclure.**
Seules $d_1$ et $d_3$ sont à la distance exactement égale à $2$ du point $A$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d_1\colon 3x+4y-17=0$ » et la proposition C : « $d_3\colon 3x+4y+3=0$ ».`,
    r`**Étape 1 — Vérifier que les droites sont parallèles.**
Les équations $3x+4y-5=0$ et $3x+4y+15=0$ ont les mêmes coefficients pour $x$ et $y$ : les droites $d_1$ et $d_2$ sont bien parallèles.

**Étape 2 — Choisir un point de $d_1$.**
Cherchons un point simple de $d_1$. Pour $y=-1$ : $3x-4-5=0$ donne $3x=9$, donc $x=3$. Le point $P(3\,;\,-1)$ appartient à $d_1$.

**Étape 3 — Calculer la distance de ce point à $d_2$.**
$$d(P,d_2)=\dfrac{\lvert 3\times 3+4\times(-1)+15\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert 9-4+15\rvert}{5}=\dfrac{20}{5}=4.$$

**Étape 4 — Conclure.**
La distance entre deux droites parallèles est constante : elle vaut donc $4$ en tout point de $d_1$.

> **Conclusion.** La distance entre les droites $d_1$ et $d_2$ est $\boxed{4}$.`,
    r`**Étape 1 — Traduire la tangence.**
Le cercle de centre $\Omega$ et de rayon $r$ est tangent à $d$ si et seulement si $d(\Omega,d)=r$. Il faut donc calculer la distance de $\Omega(2\,;\,-1)$ à $d\colon 4x-3y+5=0$.

**Étape 2 — Appliquer la formule.**
$$d(\Omega,d)=\dfrac{\lvert 4\times 2-3\times(-1)+5\rvert}{\sqrt{4^2+(-3)^2}}=\dfrac{\lvert 8+3+5\rvert}{\sqrt{25}}=\dfrac{16}{5}=3.2.$$

**Étape 3 — Écarter les distracteurs.**
A oublie la racine carrée : $\dfrac{16}{25}$. B commet une erreur de signe ($8-3+5=10$, d'où $2$). D confond le rayon avec le dénominateur $\sqrt{25}=5$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{16}{5}$ ».`,
    r`**Étape 1 — Relier $AH$ à la distance de $A$ à $d$.**
$H$ est le projeté orthogonal de $A$ sur $d$, donc la distance $d(A,d)$ est égale à la longueur $AH$.

**Étape 2 — Appliquer la formule.**
Avec $A(3\,;\,1)$ et $d\colon 4x-3y+2=0$ :
$$d(A,d)=\dfrac{\lvert 4\times 3-3\times 1+2\rvert}{\sqrt{4^2+(-3)^2}}=\dfrac{\lvert 12-3+2\rvert}{5}=\dfrac{11}{5}=2.2.$$

**Étape 3 — Vérifier et conclure.**
Le numérateur vaut $12-3+2=11$ et le dénominateur vaut $\sqrt{16+9}=\sqrt{25}=5$, donc $AH=d(A,d)=\dfrac{11}{5}=2.2$.

> **Conclusion.** La longueur $AH$ est égale à $\boxed{2.2}$.`,
    r`**Étape 1 — Traduire la tangence.**
La droite $d_m$ est tangente au cercle $\mathcal{C}$ de centre $A(1\,;\,1)$ et de rayon $2$ si et seulement si $d(A,d_m)=2$.

**Étape 2 — Calculer la distance et résoudre.**
$$d(A,d_m)=\dfrac{\lvert 3\times 1+4\times 1+m\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert m+7\rvert}{5}.$$
On résout $\dfrac{\lvert m+7\rvert}{5}=2$, soit $\lvert m+7\rvert=10$. Donc $m+7=10$ ou $m+7=-10$, c'est-à-dire $m=3$ ou $m=-17$.

**Étape 3 — Écarter les distracteurs.**
B correspond à une erreur de signe sur $m+7$ (en résolvant $\lvert m-7\rvert=10$). C oublie le $7$ et résout $\lvert m\rvert=10$. D oublie la seconde solution.

> **Conclusion.** La bonne réponse est la proposition A : « $m=3$ ou $m=-17$ ».`,
    r`**Étape 1 — Calculer $AB$ et une équation de $(AB)$.**
$\overrightarrow{AB}(4\,;\,1)$ donc $AB=\sqrt{4^2+1^2}=\sqrt{17}$. Un vecteur normal à $(AB)$ est $(1\,;\,-4)$, donc $(AB)$ a une équation de la forme $x-4y+c=0$. Avec $A(-1\,;\,1)$ : $-1-4+c=0$, d'où $c=5$. Ainsi $(AB)\colon x-4y+5=0$.

**Étape 2 — Calculer la distance de $C$ à $(AB)$.**
$$d(C,(AB))=\dfrac{\lvert 1-4\times 4+5\rvert}{\sqrt{1^2+(-4)^2}}=\dfrac{\lvert 1-16+5\rvert}{\sqrt{17}}=\dfrac{10}{\sqrt{17}}.$$

**Étape 3 — Calculer l'aire.**
$$\mathcal{A}=\dfrac{1}{2}\times AB\times d(C,(AB))=\dfrac{1}{2}\times\sqrt{17}\times\dfrac{10}{\sqrt{17}}=5.$$

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{5}$.`,
    r`**Étape 1 — Construire la perpendiculaire à $d$ passant par $A$.**
La droite $d\colon x+y-3=0$ a pour vecteur normal $(1\,;\,1)$, donc pour direction $(1\,;\,-1)$. La perpendiculaire à $d$ passant par $A(2\,;\,3)$ a pour direction $(1\,;\,1)$ : ses points sont de la forme $(2+t\,;\,3+t)$.

**Étape 2 — Trouver le point d'intersection avec $d$.**
Le point $(2+t\,;\,3+t)$ appartient à $d$ si et seulement si $(2+t)+(3+t)-3=0$, soit $2t+2=0$, d'où $t=-1$. On obtient $H(1\,;\,2)$.

**Étape 3 — Écarter les autres propositions.**
A$(2\,;\,1)$ et C$(-1\,;\,4)$ appartiennent à $d$ mais ne sont pas le projeté orthogonal de $A$. B$(0\,;\,1)$ est le symétrique de $A$ par rapport à $d$ et n'appartient pas à $d$.

> **Conclusion.** La bonne réponse est la proposition D : « $(1\,;\,2)$ ».`,
    r`**Étape 1 — Identifier les données.**
La droite $d$ a pour équation $3x+4y-12=0$, donc $a=3$, $b=4$ et $c=-12$. Le point $A_m$ a pour coordonnées $x_0=0$ et $y_0=m$.

**Étape 2 — Appliquer la formule.**
$$d(A_m,d)=\dfrac{\lvert 3\times 0+4\times m-12\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert 4m-12\rvert}{5}.$$

**Étape 3 — Mettre en forme l'expression.**
On factorise $4m-12=4(m-3)$, donc $\lvert 4m-12\rvert=4\lvert m-3\rvert$ et
$$d(A_m,d)=\dfrac{4\lvert m-3\rvert}{5}.$$
Sous la forme attendue par l'application, l'expression est $4*abs(m-3)/5$ (variable $m$).

> **Conclusion.** La distance vaut $\boxed{\dfrac{4\lvert m-3\rvert}{5}}$, soit l'expression « $4*abs(m-3)/5$ ».`,
    r`**Étape 1 — Calculer la distance de $\Omega$ à $d$.**
$$d(\Omega,d)=\dfrac{\lvert 3\times 2+4\times 1+15\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert 6+4+15\rvert}{5}=\dfrac{25}{5}=5.$$

**Étape 2 — Conclure à la tangence.**
Cette distance est égale au rayon $5$ : le cercle est tangent à $d$ et ne le coupe pas en deux points. A est fausse, B est vraie.

**Étape 3 — Déterminer le point de contact.**
C'est le projeté orthogonal $H$ de $\Omega$ sur $d$. La perpendiculaire à $d$ passant par $\Omega(2\,;\,1)$ a pour direction $(3\,;\,4)$ : ses points sont $(2+3t\,;\,1+4t)$. En reportant dans $3x+4y+15=0$ : $25+25t=0$, d'où $t=-1$ et $H(-1\,;\,-3)$. C est fausse, D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Le cercle $\mathcal{C}$ est tangent à la droite $d$. » et la proposition D : « Le point de contact est $H(-1\,;\,-3)$. ».`,
    r`**Étape 1 — Choisir un point de $d_1$.**
Le point $P(1\,;\,1)$ vérifie $3\times 1+4\times 1-7=0$ : il appartient à $d_1$.

**Étape 2 — Écrire la distance entre les deux droites.**
Comme $d_1$ et $d_2$ sont parallèles, la distance entre elles est égale à $d(P,d_2)$ :
$$d(P,d_2)=\dfrac{\lvert 3\times 1+4\times 1+c\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert c+7\rvert}{5}.$$

**Étape 3 — Résoudre l'équation.**
On impose $\dfrac{\lvert c+7\rvert}{5}=3$, soit $\lvert c+7\rvert=15$. Donc $c+7=15$ ou $c+7=-15$, c'est-à-dire $c=8$ ou $c=-22$.

**Étape 4 — Calculer la somme demandée.**
La somme des valeurs possibles de $c$ est $8+(-22)=-14$.

> **Conclusion.** La somme des valeurs possibles de $c$ est $\boxed{-14}$.`,
    r`**Étape 1 — Calculer $AB$ et une équation de $(AB)$.**
$\overrightarrow{AB}(3\,;\,4)$ donc $AB=\sqrt{3^2+4^2}=5$. Un vecteur normal à $(AB)$ est $(4\,;\,-3)$, donc $(AB)$ a une équation de la forme $4x-3y+c=0$. Avec $A(1\,;\,2)$ : $4-6+c=0$, d'où $c=2$. Ainsi $(AB)\colon 4x-3y+2=0$.

**Étape 2 — Calculer la distance de $M$ à $(AB)$.**
Pour $M(t\,;\,0)$ :
$$d(M,(AB))=\dfrac{\lvert 4t-3\times 0+2\rvert}{\sqrt{4^2+(-3)^2}}=\dfrac{\lvert 4t+2\rvert}{5}.$$

**Étape 3 — Calculer l'aire du triangle $AMB$.**
$$\mathcal{A}=\dfrac{1}{2}\times AB\times d(M,(AB))=\dfrac{1}{2}\times 5\times\dfrac{\lvert 4t+2\rvert}{5}=\dfrac{\lvert 4t+2\rvert}{2}=\lvert 2t+1\rvert.$$
Sous la forme attendue par l'application, l'aire est $abs(2*t+1)$ (variable $t$).

> **Conclusion.** L'aire du triangle $AMB$ est $\boxed{\lvert 2t+1\rvert}$, soit l'expression « $abs(2*t+1)$ ».`,
    r`**Étape 1 — Écrire la distance de $A$ à $d_k$.**
Pour $A(1\,;\,0)$ et $d_k\colon kx+y-2=0$ :
$$d(A,d_k)=\dfrac{\lvert k\times 1+0-2\rvert}{\sqrt{k^2+1}}=\dfrac{\lvert k-2\rvert}{\sqrt{k^2+1}}.$$

**Étape 2 — Résoudre $d(A,d_k)=1$.**
On a $\lvert k-2\rvert=\sqrt{k^2+1}$. Les deux membres étant positifs, on élève au carré :
$$(k-2)^2=k^2+1 \iff k^2-4k+4=k^2+1 \iff -4k=-3 \iff k=\dfrac{3}{4}.$$

**Étape 3 — Vérifier et écarter les distracteurs.**
Pour $k=\dfrac{3}{4}$ : $\lvert k-2\rvert=\dfrac{5}{4}$ et $\sqrt{k^2+1}=\sqrt{\dfrac{9}{16}+1}=\dfrac{5}{4}$, donc la distance vaut bien $1$. B inverse la fraction, C vient de l'équation $\lvert k+2\rvert=\sqrt{k^2+1}$ (erreur de signe) qui donne $k=-\dfrac{3}{4}$, et D ne vérifie pas l'équation.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{3}{4}$ ».`,
    r`**Étape 1 — Écrire une équation de la droite passant par $A$ de coefficient directeur $m$.**
La droite $\Delta$ passant par $A(10\,;\,0)$ et de coefficient directeur $m$ a pour équation $y=m(x-10)$, soit $mx-y-10m=0$.

**Étape 2 — Traduire la tangence.**
La droite $\Delta$ est tangente au cercle $\mathcal{C}$ si et seulement si $d(O,\Delta)=6$ :
$$\dfrac{\lvert m\times 0-0-10m\rvert}{\sqrt{m^2+1}}=6, \quad\text{soit}\quad \dfrac{10\lvert m\rvert}{\sqrt{m^2+1}}=6.$$

**Étape 3 — Résoudre l'équation.**
En élevant au carré : $\dfrac{100m^2}{m^2+1}=36$, donc $100m^2=36m^2+36$, soit $64m^2=36$ et $m^2=\dfrac{9}{16}$. Ainsi $m=\dfrac{3}{4}$ ou $m=-\dfrac{3}{4}$. Comme $m>0$, on obtient $m=0.75$.

> **Conclusion.** Le coefficient directeur cherché est $\boxed{0.75}$.`,
    r`**Étape 1 — Calculer $AB$ et une équation de $(AB)$.**
$\overrightarrow{AB}(-6\,;\,2)$ donc $AB=\sqrt{(-6)^2+2^2}=\sqrt{40}=2\sqrt{10}$. Un vecteur normal à $(AB)$ est $(1\,;\,3)$ : en effet $1\times(-6)+3\times 2=0$. Donc $(AB)\colon x+3y+c=0$. Avec $A(4\,;\,3)$ : $4+9+c=0$, d'où $c=-13$. Ainsi $(AB)\colon x+3y-13=0$.

**Étape 2 — Calculer l'aire en fonction de l'abscisse $t$ de $M$.**
Pour $M(t\,;\,0)$ : $d(M,(AB))=\dfrac{\lvert t-13\rvert}{\sqrt{1^2+3^2}}=\dfrac{\lvert t-13\rvert}{\sqrt{10}}$.
$$\mathcal{A}=\dfrac{1}{2}\times 2\sqrt{10}\times\dfrac{\lvert t-13\rvert}{\sqrt{10}}=\lvert t-13\rvert.$$

**Étape 3 — Résoudre $\lvert t-13\rvert=6$.**
On obtient $t-13=6$ ou $t-13=-6$, soit $t=19$ ou $t=7$. Les abscisses possibles sont donc $7$ et $19$ ; $-7$ et $13$ sont exclues.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $7$ » et la proposition B : « $19$ ».`,
    r`**Étape 1 — Déterminer une équation de $(AB)$.**
$\overrightarrow{AB}(-4\,;\,3)$, donc un vecteur normal à $(AB)$ est $(3\,;\,4)$ (car $3\times(-4)+4\times 3=0$). Ainsi $(AB)\colon 3x+4y+c=0$. Avec $A(4\,;\,0)$ : $12+c=0$, d'où $c=-12$ et $(AB)\colon 3x+4y-12=0$.

**Étape 2 — Calculer la distance $OH$.**
$H$ est le projeté orthogonal de $O$ sur $(AB)$, donc
$$OH=d(O,(AB))=\dfrac{\lvert 3\times 0+4\times 0-12\rvert}{\sqrt{3^2+4^2}}=\dfrac{12}{5}=2.4.$$

**Étape 3 — Retrouver $OH$ par l'aire.**
Le triangle $OAB$ est rectangle en $O$ : son aire vaut $\mathcal{A}=\dfrac{1}{2}\times 4\times 3=6$. Avec la base $AB=\sqrt{4^2+3^2}=5$ et la hauteur $OH$ : $\mathcal{A}=\dfrac{1}{2}\times 5\times OH$, donc $OH=\dfrac{12}{5}=2.4$.

> **Conclusion.** La distance $OH$ est égale à $\boxed{2.4}$.`,
    r`**Étape 1 — Traduire la tangence aux axes.**
Le centre est $I(r\,;\,r)$ avec $r>0$. La distance de $I$ à l'axe des abscisses (droite $y=0$) vaut $r$, et la distance de $I$ à l'axe des ordonnées (droite $x=0$) vaut $r$ : le cercle de rayon $r$ est donc bien tangent aux deux axes.

**Étape 2 — Traduire la tangence à $d$.**
Le cercle est tangent à $d\colon 3x+4y-12=0$ si et seulement si $d(I,d)=r$ :
$$\dfrac{\lvert 3r+4r-12\rvert}{\sqrt{3^2+4^2}}=r, \quad\text{soit}\quad \lvert 7r-12\rvert=5r.$$

**Étape 3 — Résoudre et choisir la plus petite valeur.**
On a deux cas : $7r-12=5r$ donne $2r=12$, soit $r=6$ ; $7r-12=-5r$ donne $12r=12$, soit $r=1$. Les deux valeurs sont positives et conviennent ; la plus petite est $r=1$.

> **Conclusion.** La plus petite valeur possible de $r$ est $\boxed{1}$.`,
  ],
  "1re-geometrie-reperee-p6-s4": [
    r`**Étape 1 — Écrire l'équation canonique.**
Le cercle de centre $\Omega(2\,;\,-3)$ et de rayon $4$ a pour équation $(x-2)^2+(y+3)^2=4^2=16$.

**Étape 2 — Développer et identifier.**
$(x-2)^2=x^2-4x+4$ et $(y+3)^2=y^2+6y+9$. Donc $x^2+y^2-4x+6y+4+9-16=0$, soit $x^2+y^2-4x+6y-3=0$. On lit $\gamma=-3$.

**Étape 3 — Vérifier.**
Le centre redonné par la formule est $\left(-\dfrac{\alpha}{2}\,;\,-\dfrac{\beta}{2}\right)=(2\,;\,-3)$ et $x_0^2+y_0^2-\gamma=4+9+3=16=4^2$.

> **Conclusion.** La constante vaut $\boxed{-3}$.`,
    r`**Étape 1 — Regrouper les termes.**
$x^2-6x=(x-3)^2-9$ et $y^2+4y=(y+2)^2-4$. L'équation devient $(x-3)^2+(y+2)^2-9-4-12=0$, soit $(x-3)^2+(y+2)^2=25$.

**Étape 2 — Lire le centre et le rayon.**
On reconnaît $(x-x_0)^2+(y-y_0)^2=r^2$ avec $x_0=3$, $y_0=-2$ et $r^2=25$, donc $r=5$.

**Étape 3 — Éliminer les distracteurs.**
A et D se trompent sur les signes du centre ; C et D prennent $r^2=25$ pour le rayon. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\Omega(3\,;\,-2)$ et $r=5$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
L'équation $x^2+y^2+2x-4y+5=0$ est de la forme $x^2+y^2+\alpha x+\beta y+\gamma=0$ avec $\alpha=2$, $\beta=-4$ et $\gamma=5$.

**Étape 2 — Calculer la quantité discriminante.**
$$\alpha^2+\beta^2-4\gamma=2^2+(-4)^2-4\times5=4+16-20=0.$$
Cette quantité est nulle : l'ensemble est réduit à un seul point.

**Étape 3 — Trouver ce point.**
On a $(x+1)^2-1+(y-2)^2-4+5=0$, soit $(x+1)^2+(y-2)^2=0$. Seul le point $(-1\,;\,2)$ convient.

> **Conclusion.** L'ensemble $\mathcal{E}$ est réduit à un « point ».`,
    r`**Étape 1 — Appliquer la formule de la médiatrice.**
Pour $A(1\,;\,2)$ et $B(4\,;\,6)$, la médiatrice a pour équation $2(x_B-x_A)x+2(y_B-y_A)y+x_A^2+y_A^2-x_B^2-y_B^2=0$.

**Étape 2 — Calculer.**
$2(4-1)x+2(6-2)y+(1^2+2^2)-(4^2+6^2)=0$, soit $6x+8y+5-52=0$, donc $6x+8y-47=0$. Ainsi $c=-47$.

**Étape 3 — Vérifier avec le milieu.**
Le milieu de $[AB]$ est $I\left(\dfrac{5}{2}\,;\,4\right)$ et $6\times\dfrac{5}{2}+8\times4-47=15+32-47=0$.

> **Conclusion.** La constante vaut $\boxed{-47}$.`,
    r`**Étape 1 — Trouver le centre et le rayon du cercle.**
$x^2-4x=(x-2)^2-4$ et $y^2+2y=(y+1)^2-1$, donc $\mathcal{C}$ a pour équation $(x-2)^2+(y+1)^2=25$. Son centre est $\Omega(2\,;\,-1)$ et son rayon vaut $r=5$.

**Étape 2 — Calculer la distance de $\Omega$ à $d$.**
$$d(\Omega\,;\,d)=\dfrac{\lvert 3\times2+4\times(-1)-10\rvert}{\sqrt{3^2+4^2}}=\dfrac{8}{5}=1.6.$$

**Étape 3 — Comparer à $r$.**
$1.6<5$, donc la droite coupe le cercle en deux points distincts.

> **Conclusion.** La droite et le cercle ont $\boxed{2}$ points en commun.`,
    r`**Étape 1 — Réduire l'équation.**
$\mathcal{C}\colon (x-1)^2+(y+3)^2=16$, donc $\Omega(1\,;\,-3)$ et $r=4$ : A est vraie. En $O$, le membre de gauche vaut $-6\neq0$ : B est fausse.

**Étape 2 — Étudier les deux droites.**
La distance de $\Omega$ à $y=1$ vaut $\lvert -3-1\rvert=4=r$ : tangence, C est fausse. La distance à l'axe des abscisses vaut $3<4$ : deux points d'intersection, D est vraie.

> **Conclusion.** Les bonnes réponses sont A : « $\mathcal{C}$ a pour centre $\Omega(1\,;\,-3)$ et pour rayon $4$. » et D : « Le cercle $\mathcal{C}$ coupe l'axe des abscisses en deux points. ».`,
    r`**Étape 1 — Écrire la condition $MA=MB$.**
Un point $M(x\,;\,y)$ appartient à la médiatrice de $[AB]$ si, et seulement si, $MA^2=MB^2$. La formule donne $2(3-(-1))x+2(1-3)y+((-1)^2+3^2)-(3^2+1^2)=0$.

**Étape 2 — Simplifier.**
On obtient $8x-4y+10-10=0$, soit $8x-4y=0$, ou encore $y=2x$.

**Étape 3 — Vérifier.**
Le milieu de $[AB]$ est $I(1\,;\,2)$, qui vérifie $2=2\times1$. De plus $\overrightarrow{AB}(4\,;\,-2)$ et le vecteur directeur $(1\,;\,2)$ de la médiatrice ont pour produit scalaire $4-4=0$.

> **Conclusion.** L'expression cherchée est $\boxed{2x}$.`,
    r`**Étape 1 — Identifier le paramètre.**
La parabole $y=ax^2$ a pour coefficient $a=-\dfrac{1}{4}\neq0$.

**Étape 2 — Trouver le foyer et la directrice.**
Le foyer est $\left(0\,;\,\dfrac{1}{4a}\right)$ et la directrice a pour équation $y=-\dfrac{1}{4a}$. Or $4a=-1$, donc $\dfrac{1}{4a}=-1$ : $F(0\,;\,-1)$ et $\Delta\colon y=1$.

**Étape 3 — Calculer la distance.**
La distance de $F(0\,;\,-1)$ à la droite horizontale $y=1$ vaut $\lvert 1-(-1)\rvert=2$.

> **Conclusion.** La distance entre le foyer et la directrice est $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître les coefficients.**
Dans $x^2+y^2-2mx+4y+4=0$, on a $\alpha=-2m$, $\beta=4$ et $\gamma=4$.

**Étape 2 — Exprimer le rayon.**
La quantité sous la racine vaut $\alpha^2+\beta^2-4\gamma=(-2m)^2+4^2-4\times4=4m^2$. Comme $m>0$, le rayon est $r=\dfrac{1}{2}\sqrt{4m^2}=m$.

**Étape 3 — Résoudre et vérifier.**
On veut $r=3$, donc $m=3$. Pour $m=3$, l'équation devient $x^2+y^2-6x+4y+4=0$, soit $(x-3)^2+(y+2)^2=9$ : c'est bien un cercle de rayon $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Déterminer le centre et le rayon.**
$(x-2)^2-4+(y+3)^2-9+4=0$, donc $\mathcal{C}\colon (x-2)^2+(y+3)^2=9$ : centre $\Omega(2\,;\,-3)$, rayon $r=3$.

**Étape 2 — Écrire la condition de tangence.**
La distance de $\Omega$ à $d_m$ vaut $\dfrac{\lvert 3\times2+4\times(-3)+m\rvert}{\sqrt{3^2+4^2}}=\dfrac{\lvert m-6\rvert}{5}$. La tangence impose $\lvert m-6\rvert=15$.

**Étape 3 — Résoudre.**
$m-6=15$ donne $m=21$ ; $m-6=-15$ donne $m=-9$. Les deux valeurs conviennent.

> **Conclusion.** La bonne réponse est la proposition A : « $m=-9$ ou $m=21$ ».`,
    r`**Étape 1 — Appliquer la formule du milieu.**
$I$ est le milieu de $[AB]$, donc pour tout point $M$ du plan :
$$MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}.$$

**Étape 2 — Remplacer les données.**
Ici $AB=6$, donc $\dfrac{AB^2}{2}=\dfrac{36}{2}=18$, et $MA^2+MB^2=50$ devient $2MI^2+18=50$.

**Étape 3 — Reconnaître le cercle.**
On obtient $2MI^2=32$, soit $MI^2=16$, donc $MI=4$. L'ensemble des points $M$ est donc le cercle de centre $I$ et de rayon $4$.

> **Conclusion.** Le rayon du cercle est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer $a$.**
La parabole $y=ax^2$ passe par $A(2\,;\,3)$, donc $3=a\times2^2=4a$, d'où $a=\dfrac{3}{4}$.

**Étape 2 — Calculer l'ordonnée de la directrice.**
Pour $y=ax^2$, la directrice a pour équation $y=-\dfrac{1}{4a}$. Ici $4a=3$, donc $-\dfrac{1}{4a}=-\dfrac{1}{3}$ et $\Delta\colon y=-\dfrac{1}{3}$.

**Étape 3 — Éliminer les distracteurs.**
A donne le signe opposé, B et D confondent $-\dfrac{1}{4a}$ avec $-a$ ou $a$. Seule C correspond au calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $y=-\dfrac{1}{3}$ ».`,
    r`**Étape 1 — Calculer la quantité discriminante.**
$\alpha=m-1$, $\beta=2$, $\gamma=m+2$, donc $Q=\alpha^2+\beta^2-4\gamma=(m-1)^2+4-4(m+2)=m^2-6m-3$.

**Étape 2 — Tester les quatre affirmations.**
Pour $m=1$, $Q=-8<0$ : $\mathcal{E}_1$ est vide (A vraie). Pour $m=0$, $Q=-3<0$ : $\mathcal{E}_0$ est vide (B fausse). Pour $m=7$, $Q=4>0$ et le rayon vaut $1\neq2$ (C fausse). Or $Q$ croît pour $m\ge3$ et $Q(7)=4>0$, donc $Q>0$ pour $m\ge7$ (D vraie).

> **Conclusion.** Les bonnes réponses sont A : « $\mathcal{E}_1$ est vide. » et D : « $\mathcal{E}_m$ est un cercle pour tout réel $m\ge 7$. ».`,
    r`**Étape 1 — Calculer la quantité sous la racine.**
Ici $\alpha=-2m$, $\beta=4$ et $\gamma=m+4$, donc $\alpha^2+\beta^2-4\gamma=4m^2+16-4m-16=4m(m-1)$.

**Étape 2 — En déduire le rayon.**
Pour $m<0$ ou $m>1$, on a $4m(m-1)>0$ et le rayon vaut
$$r=\dfrac{1}{2}\sqrt{4m(m-1)}=\sqrt{m(m-1)}=\sqrt{m^2-m}.$$

**Étape 3 — Vérifier.**
Pour $m=-1$, l'équation devient $x^2+y^2+2x+4y+3=0$, soit $(x+1)^2+(y+2)^2=2$ : le rayon est $\sqrt{2}=\sqrt{1+1}$.

> **Conclusion.** Le rayon vaut $\boxed{\sqrt{m^2-m}}$.`,
    r`**Étape 1 — Calculer le milieu et $AB^2$.**
Le milieu de $[AB]$ est $I\left(\dfrac{1+5}{2}\,;\,\dfrac{2-4}{2}\right)=(3\,;\,-1)$. De plus $AB^2=(5-1)^2+(-4-2)^2=16+36=52$.

**Étape 2 — Appliquer la formule du milieu.**
Pour tout point $M$, $MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}=2MI^2+26$. La condition $MA^2+MB^2=76$ devient donc $2MI^2+26=76$.

**Étape 3 — Trouver le rayon.**
On obtient $MI^2=25$, soit $MI=5$. L'ensemble est le cercle de centre $I$ et de rayon $5$.

> **Conclusion.** Le rayon du cercle est $\boxed{5}$.`,
    r`**Étape 1 — Réduire l'équation du cercle.**
$(x-3)^2-9+(y+1)^2-1-6=0$, donc $\mathcal{C}\colon (x-3)^2+(y+1)^2=16$ : centre $\Omega(3\,;\,-1)$, rayon $4$.

**Étape 2 — Calculer la distance de $\Omega$ à $d$.**
$$d(\Omega\,;\,d)=\dfrac{\lvert 4\times3+3\times(-1)-7\rvert}{\sqrt{4^2+3^2}}=\dfrac{2}{5}=0.4.$$

**Étape 3 — Comparer et conclure.**
Comme $0.4<4$, la droite coupe le cercle en deux points. A et B sont fausses ; D est erronée.

> **Conclusion.** La bonne réponse est la proposition C : « La droite $d$ coupe $\mathcal{C}$ en deux points et $d(\Omega\,;\,d)=\dfrac{2}{5}$. ».`,
    r`**Étape 1 — Calculer la quantité discriminante.**
$\alpha=-2m$, $\beta=4m$, $\gamma=5m^2-5$, donc $\alpha^2+\beta^2-4\gamma=4m^2+16m^2-20m^2+20=20>0$ pour tout $m$. Le rayon vaut $\dfrac{1}{2}\sqrt{20}=\sqrt{5}$ : A est vraie.

**Étape 2 — Tester B et C.**
Le centre $(m\,;\,-2m)$ vérifie $y=-2x$ : B est fausse. $\mathcal{E}_0\colon x^2+y^2-5=0$ ne contient pas $O$, car $-5\neq0$ : C est fausse.

**Étape 3 — Tester D.**
En $A(1\,;\,1)$ : $5m^2+2m-3=0$, de discriminant $64$, donc $m=-1$ ou $m=\dfrac{3}{5}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $m$, $\mathcal{E}_m$ est un cercle de rayon $\sqrt{5}$. » et la proposition D : « $\mathcal{E}_m$ passe par $A(1\,;\,1)$ pour exactement deux valeurs de $m$. ».`,
    r`**Étape 1 — Déterminer le centre et le rayon.**
$(x-1)^2-1+(y+2)^2-4-20=0$, donc $\mathcal{C}\colon (x-1)^2+(y+2)^2=25$. Le centre est $\Omega(1\,;\,-2)$ et le rayon vaut $r=5$.

**Étape 2 — Calculer la distance de $\Omega$ à $d$.**
$$d(\Omega\,;\,d)=\dfrac{\lvert 3\times1+4\times(-2)-10\rvert}{\sqrt{3^2+4^2}}=\dfrac{15}{5}=3.$$

**Étape 3 — Calculer la corde.**
Soit $H$ le projeté orthogonal de $\Omega$ sur $d$. Dans le triangle rectangle $\Omega HP$, $PH^2=OP^2-OH^2=5^2-3^2=16$, donc $PH=4$. Par symétrie, $H$ est le milieu de $[PQ]$ et $PQ=2PH=8$.

> **Conclusion.** La longueur de la corde est $\boxed{8}$.`,
    r`**Étape 1 — Réduire et trouver $A$, $B$.**
$(x-2)^2+(y+1)^2=9$ : centre $(2\,;\,-1)$, rayon $3$ ; A est vraie. Avec $y=-1$, $(x-2)^2=9$, donc $x=-1$ ou $x=5$ : $A(-1\,;\,-1)$, $B(5\,;\,-1)$, de milieu $I(2\,;\,-1)$. La médiatrice de $[AB]$ est $x=2$ : B est vraie, D est fausse.

**Étape 2 — Utiliser le milieu.**
Pour $M\in\mathcal{C}$, $MI=3$ et $AB=6$, donc $MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}=18+18=36$ : C est vraie.

> **Conclusion.** Les bonnes réponses sont A : « $\mathcal{C}$ a pour centre $(2\,;\,-1)$ et pour rayon $3$. », B : « La médiatrice de $[AB]$ a pour équation $x=2$. » et C : « Pour tout $M\in\mathcal{C}$, $MA^2+MB^2=36$. ».`,
    r`**Étape 1 — Déterminer le centre et le rayon.**
$(x-1)^2-1+(y+2)^2-4-11=0$, donc $\mathcal{C}\colon (x-1)^2+(y+2)^2=16$. Son centre est $\Omega(1\,;\,-2)$ et son rayon vaut $r=4$.

**Étape 2 — Calculer la distance de $\Omega$ à $d_m$.**
$$d(\Omega\,;\,d_m)=\dfrac{\lvert 3\times1-4\times(-2)+m\rvert}{\sqrt{3^2+(-4)^2}}=\dfrac{\lvert m+11\rvert}{5}.$$

**Étape 3 — Traduire l'absence d'intersection.**
Aucun point commun équivaut à $d(\Omega\,;\,d_m)>4$, soit $\lvert m+11\rvert>20$. Donc $m+11>20$ ou $m+11<-20$, c'est-à-dire $m>9$ ou $m<-31$. Les distracteurs A, B et C correspondent à deux intersections, à la tangence et à l'oubli de $m<-31$.

> **Conclusion.** La bonne réponse est la proposition D : « $m<-31$ ou $m>9$ ».`,
  ],
};
