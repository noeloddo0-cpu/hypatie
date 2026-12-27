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
};
