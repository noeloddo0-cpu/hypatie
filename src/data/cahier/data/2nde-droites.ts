import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 2nde-droites (Droites du plan et systèmes). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "2nde-droites-p0-s0": [
    { title: r`Point appartenant à une droite`, prompt: r`Parmi les points suivants, lequel appartient à la droite $d$ d'équation $y = 2x - 3$ ?`, type: "qcm", options: [r`$(1\,;\,1)$`, r`$(1\,;\,-1)$`, r`$(2\,;\,2)$`, r`$(0\,;\,3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ordonnée d'un point d'abscisse donnée`, prompt: r`La droite $d$ a pour équation $y = -3x + 5$. Quelle est l'ordonnée du point de $d$ d'abscisse $2$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Lire le coefficient directeur`, prompt: r`La droite $d$ a pour équation $y = 4x - 1$. Quel est son coefficient directeur ?`, type: "qcm", options: [r`$-1$`, r`$-4$`, r`$4$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine dans une équation générale`, prompt: r`La droite $d$ a pour équation $2x + y - 4 = 0$. Quelle est l'ordonnée du point de $d$ d'abscisse $0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Points vérifiant une équation de droite`, prompt: r`Parmi les points suivants, lesquels appartiennent à la droite $d$ d'équation $y = -x + 2$ ?`, type: "multi", options: [r`$(0\,;\,2)$`, r`$(1\,;\,1)$`, r`$(2\,;\,2)$`, r`$(-1\,;\,3)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Coefficient directeur par deux points`, prompt: r`La droite $d$ passe par $A(1\,;\,2)$ et $B(3\,;\,6)$. Quel est son coefficient directeur ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équation à partir d'un point et du coefficient directeur`, prompt: r`Quelle est l'équation de la droite passant par $A(0\,;\,1)$ et de coefficient directeur $3$ ?`, type: "qcm", options: [r`$y = x + 3$`, r`$y = 3x + 1$`, r`$y = 3x - 1$`, r`$y = -3x + 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine par deux points`, prompt: r`La droite $d$ passe par $A(2\,;\,1)$ et $B(4\,;\,5)$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Reconnaître des droites parallèles`, prompt: r`Les droites $d_1 : y = 2x + 1$ et $d_2 : y = 2x - 4$ sont :`, type: "qcm", options: [r`confondues`, r`sécantes en un seul point`, r`parallèles distinctes`, r`ni parallèles ni sécantes`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intersection et position relative`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour les droites $d_1 : y = 2x + 1$ et $d_2 : y = -x + 4$ ?`, type: "multi", options: [r`Les droites sont sécantes.`, r`Leur point d'intersection est $A(1\,;\,3)$.`, r`Les droites sont parallèles distinctes.`, r`Le système formé par leurs deux équations admet une unique solution.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Déterminer une équation par deux points`, prompt: r`La droite $d$ passe par $A(-1\,;\,3)$ et $B(2\,;\,-3)$. Son équation est $y = mx + p$. Quelle est la valeur de $m + p$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Parallèle passant par un point`, prompt: r`Quelle est l'équation de la droite parallèle à $d : y = 3x - 2$ passant par $A(1\,;\,4)$ ?`, type: "qcm", options: [r`$y = 3x - 2$`, r`$y = -3x + 7$`, r`$y = \frac{1}{3}x + \frac{11}{3}$`, r`$y = 3x + 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intersection de deux droites en écriture générale`, prompt: r`Quel est le point d'intersection des droites $d_1 : 2x + y - 5 = 0$ et $d_2 : x - y + 2 = 0$ ?`, type: "qcm", options: [r`$(1\,;\,3)$`, r`$(3\,;\,1)$`, r`$(1\,;\,-3)$`, r`$(-1\,;\,3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Système sans solution et droites`, prompt: r`Un système de deux équations de droites n'admet aucune solution. Que peut-on conclure pour les deux droites ?`, type: "qcm", options: [r`elles sont confondues`, r`elles sont parallèles distinctes`, r`elles sont sécantes en un seul point`, r`elles sont perpendiculaires`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés d'une droite en écriture générale`, prompt: r`Parmi les affirmations suivantes sur la droite $d : 3x - 2y + 6 = 0$, lesquelles sont vraies ?`, type: "multi", options: [r`La droite $d$ a pour coefficient directeur $\frac{3}{2}$.`, r`La droite $d$ a pour ordonnée à l'origine $3$.`, r`Le point $A(2\,;\,6)$ appartient à $d$.`, r`La droite $d$ passe par l'origine du repère.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paramètre pour des droites parallèles`, prompt: r`Soit $m$ un réel. Les droites $d_1 : y = (m + 1)x + 2$ et $d_2 : y = 3x - 5$ sont parallèles. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Paramètre pour des droites confondues`, prompt: r`Soit $m$ un réel. Pour quelle valeur de $m$ les droites $d_1 : y = 2x + 3$ et $d_2 : y = (m - 1)x + 3$ sont-elles confondues ?`, type: "qcm", options: [r`$m = 1$`, r`$m = 2$`, r`$m = -3$`, r`$m = 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Parallélisme et coefficient inconnu`, prompt: r`Soit $a$ un réel. Les droites $d_1 : y = 2x + 1$ et $d_2 : ax + y - 4 = 0$ sont parallèles. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Équation d'une parallèle explicite`, prompt: r`La droite $d$ passe par $A(1\,;\,2)$ et est parallèle à la droite $\Delta : 2x - y + 1 = 0$. Quelle est l'ordonnée à l'origine de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Synthèse : équations, parallélisme et systèmes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un point appartient à une droite si et seulement si ses coordonnées vérifient l'équation de la droite.`, r`Deux droites d'équations $y = mx + p$ et $y = m'x + p'$ sont parallèles (éventuellement confondues) si et seulement si $m = m'$.`, r`Un système de deux équations de droites qui admet une infinité de solutions correspond à deux droites parallèles distinctes.`, r`Pour vérifier qu'un point appartient à une droite, on remplace $x$ et $y$ par ses coordonnées dans l'équation et on vérifie l'égalité.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "2nde-droites-p1-s0": [
    { title: r`Lire le coefficient directeur`, prompt: r`Dans un repère, la droite $d$ a pour équation $y=-2x+5$. Son coefficient directeur est :`, type: "qcm", options: [r`$-2$`, r`$5$`, r`$2$`, r`$-\dfrac52$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Lire l'ordonnée à l'origine`, prompt: r`Quelle est l'ordonnée à l'origine de la droite d'équation $y=3x-4$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Équation réduite d'une droite verticale`, prompt: r`Vrai ou faux : une droite verticale possède une équation réduite de la forme $y=mx+p$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Ordonnée d'un point de la droite`, prompt: r`On considère la droite $d$ d'équation $y=2x+1$. Quelle est l'ordonnée du point de $d$ d'abscisse $4$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Reconnaître une équation réduite`, prompt: r`Parmi les équations suivantes, lesquelles sont des équations réduites de droites non verticales ?`, type: "multi", options: [r`$y=3x-2$`, r`$y=-x+1$`, r`$x=4$`, r`$y=\dfrac12$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine avec un coefficient`, prompt: r`La droite $d$ a pour équation $y=\dfrac32x-4$. Son ordonnée à l'origine est :`, type: "qcm", options: [r`$\dfrac32$`, r`$-4$`, r`$4$`, r`$-\dfrac32$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Trouver une abscisse connaissant l'ordonnée`, prompt: r`On considère la droite $d$ d'équation $y=-3x+2$. Pour quelle valeur de $x$ a-t-on $y=11$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Abscisse d'un point d'ordonnée connue`, prompt: r`Quelle est l'abscisse du point de la droite $d$ d'équation $y=4x-7$ dont l'ordonnée vaut $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Cas de la droite horizontale`, prompt: r`Vrai ou faux : la droite d'équation $y=7$ est horizontale et son coefficient directeur est $0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Points appartenant à une droite`, prompt: r`Parmi les points suivants, lesquels appartiennent à la droite $d$ d'équation $y=-2x+3$ ?`, type: "multi", options: [r`$A(0\,;\,3)$`, r`$B(1\,;\,1)$`, r`$C(2\,;\,-1)$`, r`$D(-1\,;\,4)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Passer d'une équation générale à l'équation réduite`, prompt: r`La droite $d$ a pour équation $2x-3y+6=0$. Son équation réduite est :`, type: "qcm", options: [r`$y=-\dfrac23x+2$`, r`$y=\dfrac23x-2$`, r`$y=\dfrac23x+2$`, r`$y=\dfrac32x+2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Ordonnée d'un point d'abscisse neuf`, prompt: r`La droite $d$ a pour équation $y=\dfrac23x+1$. Quelle est l'ordonnée du point de $d$ d'abscisse $9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Somme du coefficient et de l'ordonnée`, prompt: r`On considère la droite $d$ d'équation $4x-2y+6=0$. Quelle est la somme de son coefficient directeur et de son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Nature d'une droite verticale`, prompt: r`Dans un repère, la droite $d$ a pour équation $x=5$. Alors :`, type: "qcm", options: [r`son coefficient directeur est $5$`, r`son équation réduite est $y=5x$`, r`elle est horizontale`, r`elle est verticale et n'a pas de coefficient directeur`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les droites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $y=-3$ a pour coefficient directeur $0$.`, r`La droite d'équation $x=2$ a pour ordonnée à l'origine $2$.`, r`La droite d'équation $y=5x$ a pour ordonnée à l'origine $0$.`, r`Le coefficient directeur de la droite d'équation $y=-x+7$ est $1$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Condition d'horizontalité avec paramètre`, prompt: r`La droite d'équation $y=(m^2-9)x+m$ est horizontale lorsque :`, type: "qcm", options: [r`$m=3$ seulement`, r`$m=-3$ seulement`, r`$m=3$ ou $m=-3$`, r`$m=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Ordonnée à l'origine d'une droite horizontale`, prompt: r`La droite d'équation $y=(3m-6)x+m+2$ est horizontale. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Paramètre pour qu'une droite passe par un point`, prompt: r`Soit $A(2\,;\,5)$. La droite d'équation $y=(k-1)x+2k$ passe par $A$. Alors $k$ vaut :`, type: "qcm", options: [r`$\dfrac32$`, r`$2$`, r`$-\dfrac74$`, r`$\dfrac74$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Coefficient directeur d'une droite passant par l'origine`, prompt: r`La droite d'équation $y=(2m-1)x+(m+1)$ passe par l'origine du repère. Quelle est son coefficient directeur ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Propriétés des équations réduites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $y=(a^2+1)x+3$ n'est jamais horizontale.`, r`La droite d'équation $x=2$ ne possède pas d'équation réduite.`, r`La droite d'équation $y=0$ a pour coefficient directeur $0$.`, r`Une droite horizontale n'a pas de coefficient directeur.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "2nde-droites-p1-s1": [
    { title: r`Coefficient directeur entre deux points`, prompt: r`Dans un repère, on donne $A(2\,;\,3)$ et $B(4\,;\,7)$. Le coefficient directeur de la droite $(AB)$ est :`, type: "qcm", options: [r`$4$`, r`$2$`, r`$\dfrac12$`, r`$-2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine de la droite (AB)`, prompt: r`On donne $A(1\,;\,2)$ et $B(3\,;\,8)$. Quelle est l'ordonnée à l'origine de la droite $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Deux points de même abscisse`, prompt: r`Vrai ou faux : si $x_A=x_B$ et $A\ne B$, alors la droite $(AB)$ est verticale. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Coefficient directeur négatif`, prompt: r`On donne $A(-1\,;\,4)$ et $B(3\,;\,0)$. Quel est le coefficient directeur de la droite $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Couples de points de coefficient directeur 2`, prompt: r`Parmi les couples de points suivants, lesquels définissent une droite de coefficient directeur $2$ ?`, type: "multi", options: [r`$A(1\,;\,1)$ et $B(3\,;\,5)$`, r`$A(0\,;\,2)$ et $B(2\,;\,6)$`, r`$A(-1\,;\,3)$ et $B(1\,;\,4)$`, r`$A(2\,;\,5)$ et $B(4\,;\,9)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Équation de la droite (AB)`, prompt: r`On donne $A(-1\,;\,3)$ et $B(2\,;\,-3)$. L'équation réduite de la droite $(AB)$ est :`, type: "qcm", options: [r`$y=2x+5$`, r`$y=-2x-1$`, r`$y=-\dfrac12x+\dfrac52$`, r`$y=-2x+1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine avec coefficient trois`, prompt: r`On donne $A(2\,;\,-1)$ et $B(5\,;\,8)$. Quelle est l'ordonnée à l'origine de la droite $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 2 },
    { title: r`Ordonnée à l'origine d'une droite donnée par deux points`, prompt: r`La droite $(AB)$ passe par $A(1\,;\,5)$ et $B(4\,;\,11)$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Deux points de même ordonnée`, prompt: r`Vrai ou faux : si $A\ne B$ et $y_A=y_B$, alors la droite $(AB)$ est horizontale et son coefficient directeur est $0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Points appartenant à la droite (AB)`, prompt: r`On donne $A(0\,;\,1)$ et $B(2\,;\,5)$. Parmi les points suivants, lesquels appartiennent à la droite $(AB)$ ?`, type: "multi", options: [r`$C(1\,;\,3)$`, r`$D(3\,;\,6)$`, r`$E(-1\,;\,-1)$`, r`$F(4\,;\,9)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Droite passant par deux points de même abscisse`, prompt: r`Dans un repère, on donne $A(2\,;\,1)$ et $B(2\,;\,5)$. La droite $(AB)$ a pour équation :`, type: "qcm", options: [r`$x=2$`, r`$y=4$`, r`$y=2x-3$`, r`$y=2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Coefficient directeur entre deux points éloignés`, prompt: r`On donne $A(-2\,;\,5)$ et $B(4\,;\,-7)$. Quel est le coefficient directeur de la droite $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Ordonnée à l'origine avec un coefficient négatif`, prompt: r`On donne $A(-3\,;\,4)$ et $B(1\,;\,-8)$. Quelle est l'ordonnée à l'origine de la droite $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Équation réduite avec coefficient fractionnaire`, prompt: r`On donne $A(3\,;\,-1)$ et $B(-1\,;\,5)$. L'équation réduite de la droite $(AB)$ est :`, type: "qcm", options: [r`$y=\dfrac32x-\dfrac72$`, r`$y=-\dfrac32x+\dfrac72$`, r`$y=-\dfrac23x+3$`, r`$y=-\dfrac32x-\dfrac72$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Vrai ou faux sur la droite (AB)`, prompt: r`On donne $A(1\,;\,4)$ et $B(3\,;\,10)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient directeur de $(AB)$ est $3$.`, r`L'ordonnée à l'origine de $(AB)$ est $4$.`, r`Le point $C(2\,;\,7)$ appartient à la droite $(AB)$.`, r`Le point $D(-1\,;\,2)$ appartient à la droite $(AB)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Abscisse inconnue avec coefficient directeur imposé`, prompt: r`On donne $A(k\,;\,2)$ et $B(3\,;\,5)$ avec $k\ne3$. Le coefficient directeur de la droite $(AB)$ vaut $1$ lorsque :`, type: "qcm", options: [r`$k=6$`, r`$k=3$`, r`$k=0$`, r`$k=-3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Abscisse inconnue avec coefficient directeur négatif`, prompt: r`On donne $A(2\,;\,3)$ et $B(k\,;\,-1)$ avec $k\ne2$. Le coefficient directeur de la droite $(AB)$ vaut $-2$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Intersection avec l'axe des abscisses`, prompt: r`On donne $A(-1\,;\,2)$ et $B(3\,;\,4)$. La droite $(AB)$ coupe l'axe des abscisses au point d'abscisse :`, type: "qcm", options: [r`$5$`, r`$2$`, r`$-2$`, r`$-5$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Alignement avec une abscisse inconnue`, prompt: r`Les points $A(-1\,;\,2)$, $B(2\,;\,5)$ et $C(k\,;\,11)$ sont alignés. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Propriétés de la droite (AB)`, prompt: r`On donne $A(2\,;\,5)$ et $B(-2\,;\,-3)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ordonnée à l'origine de $(AB)$ est $1$.`, r`La droite $(AB)$ passe par l'origine du repère.`, r`Le point $C(3\,;\,7)$ appartient à la droite $(AB)$.`, r`Le coefficient directeur de $(AB)$ est $-2$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
  ],
  "2nde-droites-p2-s0": [
    { title: r`Reconnaître une équation cartésienne de droite`, prompt: r`Parmi les équations suivantes, laquelle est une équation cartésienne d'une droite du plan ?`, type: "qcm", options: [r`$x^2 + y - 2 = 0$`, r`$0x + 0y - 5 = 0$`, r`$3x - 5y + 2 = 0$`, r`$\frac{1}{x} + y - 1 = 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cas où le coefficient de x est nul`, prompt: r`L'équation $0x + 4y - 12 = 0$ est-elle une équation cartésienne d'une droite du plan ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Abscisse d'un point de la droite`, prompt: r`Un point $M(x\,;\,3)$ appartient à la droite d'équation cartésienne $2x - 4y + 6 = 0$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Point appartenant à une droite donnée`, prompt: r`Lequel des points suivants appartient à la droite d'équation $5x - 2y + 3 = 0$ ?`, type: "qcm", options: [r`$(1\,;\,4)$`, r`$(0\,;\,3)$`, r`$(2\,;\,1)$`, r`$(-1\,;\,1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Équations qui définissent une droite`, prompt: r`Parmi les équations suivantes, lesquelles sont des équations cartésiennes d'une droite du plan ?`, type: "multi", options: [r`$2x - y + 5 = 0$`, r`$x^2 - y = 0$`, r`$-x + 4y - 1 = 0$`, r`$0x + 0y + 7 = 0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Déterminer la constante c`, prompt: r`La droite $d$ passe par $A(2\,;\,-1)$ et a pour équation $4x + 3y + c = 0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 2 },
    { title: r`Équation cartésienne par deux points`, prompt: r`Quelle est une équation cartésienne de la droite passant par $A(1\,;\,3)$ et $B(4\,;\,1)$ ?`, type: "qcm", options: [r`$2x - 3y + 7 = 0$`, r`$2x + 3y - 11 = 0$`, r`$3x - 2y + 3 = 0$`, r`$3x + 2y - 9 = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Droite verticale ou non verticale`, prompt: r`Vrai ou faux : la droite d'équation $3x + 2y - 5 = 0$ est une droite verticale. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Paramètre pour qu'un point soit sur la droite`, prompt: r`La droite $d$ a pour équation $2x - 3y + 6 = 0$. Le point $A(a\,;\,2)$ appartient à $d$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Points sur la droite 2x - 3y + 4 = 0`, prompt: r`Parmi les points suivants, lesquels appartiennent à la droite d'équation $2x - 3y + 4 = 0$ ?`, type: "multi", options: [r`$A(1\,;\,2)$`, r`$B(-2\,;\,0)$`, r`$C(2\,;\,1)$`, r`$D(3\,;\,3)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Paramètre pour que l'équation reste une droite`, prompt: r`Soit $m$ un réel. L'équation $(m - 2)x + (m - 2)y + 5 = 0$ est une équation cartésienne d'une droite pour :`, type: "qcm", options: [r`tout réel $m$`, r`$m = 2$`, r`$m \ne 2$`, r`$m > 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Constante c par deux points`, prompt: r`La droite passant par $A(-1\,;\,2)$ et $B(3\,;\,5)$ a pour équation $3x - 4y + c = 0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Droite verticale sans terme en y`, prompt: r`Vrai ou faux : l'ensemble des points $M(x\,;\,y)$ tels que $2x - 0y + 5 = 0$ est une droite verticale. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Point paramétrique sur une droite`, prompt: r`La droite $d$ a pour équation $3x - y + 2 = 0$. Le point $M(t\,;\,t + 2)$ appartient à $d$ lorsque :`, type: "qcm", options: [r`$t = 1$`, r`$t = -1$`, r`aucune valeur de $t$`, r`$t = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Retrouver le coefficient b`, prompt: r`Dans un repère, la droite $d$ passe par $A(2\,;\,3)$ et $B(-1\,;\,-3)$. Son équation cartésienne s'écrit $2x + by + c = 0$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeur interdite du paramètre`, prompt: r`Soit $m$ un réel. On considère l'équation $(m + 4)x + (3m + 12)y - 2 = 0$. Pour quelle valeur de $m$ cette équation n'est-elle pas une équation cartésienne de droite ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Équations qui définissent vraiment une droite`, prompt: r`Parmi les équations suivantes, lesquelles sont des équations cartésiennes d'une droite du plan ?`, type: "multi", options: [r`$0x + 0y + 4 = 0$`, r`$2x + 1 = 0$`, r`$-3y + 6 = 0$`, r`$x^2 + y^2 - 1 = 0$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Alignement et ordonnée égale`, prompt: r`Dans un repère, on donne $A(-2\,;\,5)$ et $B(4\,;\,5)$. Le point $M(7\,;\,y)$ appartient à la droite $(AB)$. Quelle est la valeur de $y$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Équation de la droite AB passant par l'origine`, prompt: r`Dans un repère, on donne $A(1\,;\,2)$ et $B(3\,;\,6)$. Laquelle des équations suivantes est une équation cartésienne de la droite $(AB)$ ?`, type: "qcm", options: [r`$x - 2y = 0$`, r`$2x + y = 0$`, r`$2x - y = 0$`, r`$2x - y + 4 = 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Alignement de trois points`, prompt: r`Dans un repère, on donne $A(1\,;\,2)$, $B(2\,;\,4)$ et $C(3\,;\,5)$. Les points $A$, $B$ et $C$ sont-ils alignés ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 4 },
  ],
  "2nde-droites-p2-s1": [
    { title: r`Équation réduite d'une droite`, prompt: r`Quelle est l'équation réduite de la droite d'équation cartésienne $4x - 2y + 6 = 0$ ?`, type: "qcm", options: [r`$y = -2x + 3$`, r`$y = 2x + 3$`, r`$y = 2x - 3$`, r`$y = -2x - 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient directeur d'une équation cartésienne`, prompt: r`La droite $d$ a pour équation cartésienne $5x + 2y - 1 = 0$. Quel est le coefficient directeur de $d$ ?`, type: "numeric", answer: { type: "numeric", value: -2.5 }, difficulty: 1 },
    { title: r`Équation réduite d'une droite verticale`, prompt: r`Vrai ou faux : la droite d'équation $7x + 3 = 0$ possède une équation réduite. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 1 },
    { title: r`Nature de la droite 5y + 15 = 0`, prompt: r`La droite d'équation $5y + 15 = 0$ est :`, type: "qcm", options: [r`verticale`, r`horizontale`, r`oblique de coefficient directeur $5$`, r`oblique d'ordonnée à l'origine $5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître une équation réduite`, prompt: r`Parmi les équations suivantes, lesquelles sont des équations réduites de droites ?`, type: "multi", options: [r`$y = 2x - 3$`, r`$y = 4$`, r`$x = 5$`, r`$2x + 3y = 6$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine d'une droite`, prompt: r`La droite $d$ a pour équation cartésienne $3x - 4y + 2 = 0$. Quelle est l'ordonnée à l'origine de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Équation réduite de 6x + 3y - 9 = 0`, prompt: r`Quelle est l'équation réduite de la droite d'équation cartésienne $6x + 3y - 9 = 0$ ?`, type: "qcm", options: [r`$y = 2x + 3$`, r`$y = -2x - 3$`, r`$y = -2x + 3$`, r`$y = -6x + 9$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Droite horizontale 4y - 1 = 0`, prompt: r`Vrai ou faux : la droite d'équation $4y - 1 = 0$ est une droite horizontale. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Somme du coefficient directeur et de l'ordonnée à l'origine`, prompt: r`La droite $d$ a pour équation $7x - 2y + 3 = 0$ et pour équation réduite $y = mx + p$. Calculer $m + p$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Équations cartésiennes d'une droite donnée`, prompt: r`Parmi les équations suivantes, lesquelles sont des équations cartésiennes de la droite d'équation réduite $y = 3x - 2$ ?`, type: "multi", options: [r`$3x - y - 2 = 0$`, r`$6x - 2y - 4 = 0$`, r`$3x + y - 2 = 0$`, r`$-3x + y - 2 = 0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Retrouver a connaissant le coefficient directeur`, prompt: r`La droite d'équation $ax + 4y - 8 = 0$ a pour coefficient directeur $-2$. Quelle est la valeur de $a$ ?`, type: "qcm", options: [r`$8$`, r`$-8$`, r`$2$`, r`$-2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Paramètre pour une droite horizontale`, prompt: r`Soit $m$ un réel. La droite $d_m$ a pour équation $mx + 3y - 6 = 0$. Pour quelle valeur de $m$ la droite $d_m$ est-elle horizontale ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Droite passant par l'origine`, prompt: r`Vrai ou faux : la droite d'équation $2x - 5y + 1 = 0$ passe par l'origine du repère. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Équation cartésienne d'une droite donnée par son équation réduite`, prompt: r`Une droite $d$ a pour équation réduite $y = \frac{5}{2}x - 1$. Laquelle des équations suivantes est une équation cartésienne de $d$ ?`, type: "qcm", options: [r`$5x - 2y - 2 = 0$`, r`$5x + 2y - 2 = 0$`, r`$2x - 5y - 2 = 0$`, r`$5x - 2y + 2 = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Produit de deux coefficients directeurs`, prompt: r`La droite $d_1$ a pour équation $2x - 3y + 6 = 0$ et la droite $d_2$ a pour équation $3x + 2y - 4 = 0$. On note $m_1$ et $m_2$ leurs coefficients directeurs respectifs. Calculer $m_1 \times m_2$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Paramètre pour une droite verticale`, prompt: r`Soit $m$ un réel. La droite $d_m$ a pour équation $(m - 4)x + (2m + 6)y - 5 = 0$. Pour quelle valeur de $m$ la droite $d_m$ est-elle verticale ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Vrai ou faux sur les équations réduites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x = 4$ n'a pas d'équation réduite.`, r`La droite d'équation $y = -\frac{3}{2}x + 1$ a pour équation cartésienne $3x + 2y - 2 = 0$.`, r`La droite d'équation $5y + 2 = 0$ est verticale.`, r`Le coefficient directeur de la droite d'équation $4x + 5y - 2 = 0$ est $\frac{4}{5}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Équation qui n'est pas celle d'une droite`, prompt: r`Laquelle des équations suivantes n'est pas une équation cartésienne de la droite d'équation réduite $y = 2x - 3$ ?`, type: "qcm", options: [r`$2x - y - 3 = 0$`, r`$-2x + y + 3 = 0$`, r`$4x - 2y - 6 = 0$`, r`$2x + y - 3 = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Ordonnée à l'origine par deux points`, prompt: r`Dans un repère, la droite $d$ passe par $A(-2\,;\,5)$ et $B(4\,;\,-1)$. Quelle est la valeur de son ordonnée à l'origine $p$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Ordonnée à l'origine et signe`, prompt: r`Vrai ou faux : la droite d'équation $3x - 2y + 4 = 0$ a pour ordonnée à l'origine $2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
  ],
  "2nde-droites-p2-s2": [
    { title: r`Reconnaître une équation proportionnelle`, prompt: r`Parmi les équations suivantes, laquelle est proportionnelle à l'équation $2x - 3y + 5 = 0$ ?`, type: "qcm", options: [r`$4x - 6y + 10 = 0$`, r`$4x + 6y + 10 = 0$`, r`$2x - 3y + 10 = 0$`, r`$-4x + 6y + 10 = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient a pour deux équations proportionnelles`, prompt: r`Quelle est la valeur de $a$ pour que l'équation $ax + 4y - 6 = 0$ soit proportionnelle à $3x + 2y - 3 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Deux équations qui décrivent la même droite`, prompt: r`Vrai ou faux : les équations $x + y - 1 = 0$ et $2x + 2y - 2 = 0$ représentent la même droite. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Équations proportionnelles à $x - 2y + 3 = 0$`, prompt: r`Parmi les équations suivantes, lesquelles sont proportionnelles à $x - 2y + 3 = 0$ ?`, type: "multi", options: [r`$2x - 4y + 6 = 0$`, r`$-3x + 6y - 9 = 0$`, r`$x - 2y - 3 = 0$`, r`$2x + 4y + 6 = 0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Rapport de proportionnalité entre deux équations`, prompt: r`Les équations $3x - y + 2 = 0$ et $-6x + 2y - 4 = 0$ :`, type: "qcm", options: [r`sont proportionnelles de rapport $2$`, r`sont proportionnelles de rapport $-2$`, r`ne sont pas proportionnelles`, r`sont proportionnelles de rapport $-\frac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Terme constant c pour la même droite`, prompt: r`Quelle est la valeur de $c$ pour que l'équation $4x - 6y + c = 0$ décrive la même droite que $2x - 3y + 1 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Repérer des équations non proportionnelles`, prompt: r`Vrai ou faux : les équations $3x + y - 2 = 0$ et $-6x - 2y + 5 = 0$ sont proportionnelles. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Équation qui ne décrit pas la même droite`, prompt: r`Parmi les équations suivantes, laquelle n'est pas une équation cartésienne de la droite d'équation $x + 3y - 2 = 0$ ?`, type: "qcm", options: [r`$2x + 6y - 4 = 0$`, r`$-x - 3y + 2 = 0$`, r`$3x + 9y - 5 = 0$`, r`$-\frac{1}{2}x - \frac{3}{2}y + 1 = 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Retrouver le terme constant après multiplication`, prompt: r`La droite $d$ a pour équation $5x - 2y + 4 = 0$. Quelle est la valeur de $k$ telle que $15x - 6y + k = 0$ soit une équation de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Couples d'équations proportionnelles`, prompt: r`Parmi les couples d'équations suivants, lesquels sont formés de deux équations proportionnelles ?`, type: "multi", options: [r`$x - y + 1 = 0$ et $-2x + 2y - 2 = 0$`, r`$x + 2y - 3 = 0$ et $3x + 6y - 10 = 0$`, r`$4x - 2y + 6 = 0$ et $2x - y + 3 = 0$`, r`$x + y - 1 = 0$ et $x - y + 1 = 0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Paramètre m dans deux équations proportionnelles`, prompt: r`Pour quelle valeur de $m$ les équations $(m - 1)x + 3y - 2 = 0$ et $4x + 6y - 4 = 0$ sont-elles proportionnelles ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Équation cartésienne par un point et un vecteur directeur`, prompt: r`Laquelle des équations suivantes est une équation cartésienne de la droite passant par $A(2\,;\,-1)$ et de vecteur directeur $\vec{u}(1\,;\,2)$ ?`, type: "qcm", options: [r`$x + 2y = 0$`, r`$x - 2y - 10 = 0$`, r`$2x + y - 3 = 0$`, r`$2x - y - 5 = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriété des équations proportionnelles`, prompt: r`Soit $\lambda \ne 0$. Vrai ou faux : les équations $ax + by + c = 0$ et $\lambda ax + \lambda by + \lambda c = 0$ décrivent la même droite. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Paramètre k pour des équations proportionnelles`, prompt: r`Quelle est la valeur de $k$ pour que $(k + 2)x + 4y - 6 = 0$ et $6x + 8y - 12 = 0$ soient proportionnelles ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Équation non proportionnelle à celle d'une droite`, prompt: r`La droite $d$ a pour équation $3x - 4y + 2 = 0$. Laquelle des équations suivantes n'est pas proportionnelle à celle de $d$ ?`, type: "qcm", options: [r`$6x - 8y + 4 = 0$`, r`$-3x + 4y - 2 = 0$`, r`$9x - 12y + 6 = 0$`, r`$3x + 4y - 2 = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Paramètre m pour deux équations proportionnelles`, prompt: r`Pour quelle valeur de $m$ les équations $(m - 2)x + (m + 1)y - 5 = 0$ et $6x + 15y - 15 = 0$ sont-elles proportionnelles ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Vérifier une proportionnalité avec paramètre`, prompt: r`Vrai ou faux : les équations $(m + 1)x + 3y - 2 = 0$ et $6x + 9y - 6 = 0$ sont proportionnelles lorsque $m = 2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Critère d'équivalence de deux équations cartésiennes`, prompt: r`Soient deux équations cartésiennes $ax + by + c = 0$ et $a'x + b'y + c' = 0$ avec $(a\,;\,b) \ne (0\,;\,0)$ et $(a'\,;\,b') \ne (0\,;\,0)$. Elles décrivent la même droite si et seulement si :`, type: "qcm", options: [r`il existe $\lambda \ne 0$ tel que $a' = \lambda a$, $b' = \lambda b$ et $c' = \lambda c$`, r`$a = a'$, $b = b'$ et $c = c'$`, r`$a' = -a$, $b' = -b$ et $c' = -c$`, r`il existe $\lambda \ne 0$ et $\mu \ne 0$ tels que $a' = \lambda a$, $b' = \lambda b$ et $c' = \mu c$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Déterminer k pour que deux équations soient proportionnelles`, prompt: r`Pour quelle valeur de $k$ les équations $(k - 2)x + (k + 2)y - 3 = 0$ et $6x + 14y - 6 = 0$ sont-elles proportionnelles ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Reconnaître des équations proportionnelles`, prompt: r`Parmi les équations suivantes, lesquelles sont proportionnelles à $2x - 3y + 4 = 0$ ?`, type: "multi", options: [r`$4x + 6y - 8 = 0$`, r`$4x - 6y + 8 = 0$`, r`$6x - 9y + 10 = 0$`, r`$-x + \frac{3}{2}y - 2 = 0$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
  ],
  "2nde-droites-p3-s0": [
    { title: r`Définition d'un vecteur directeur`, prompt: r`Un vecteur directeur d'une droite $d$ est un vecteur non nul $\vec{u}$ tel que, pour tous points $A$ et $B$ de $d$ distincts, $\overrightarrow{AB}$ soit colinéaire à $\vec{u}$. Autrement dit :`, type: "qcm", options: [r`il est perpendiculaire à la droite $d$`, r`il donne la direction de la droite $d$`, r`il donne un point de la droite $d$`, r`il est toujours de norme $1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Vecteur directeur de $2x-3y+1=0$`, prompt: r`Dans un repère, la droite $d$ a pour équation $2x-3y+1=0$. Lequel de ces vecteurs est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(2\,;\,-3)$`, r`$(-2\,;\,3)$`, r`$(3\,;\,2)$`, r`$(2\,;\,3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Le couple $(a\,;\,b)$ est-il directeur ?`, prompt: r`Pour la droite $d : ax+by+c=0$ avec $(a\,;\,b) \ne (0\,;\,0)$, le vecteur $(a\,;\,b)$ est-il un vecteur directeur de $d$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Le vecteur nul peut-il être directeur ?`, prompt: r`Le vecteur nul $\vec{0}$ peut-il être un vecteur directeur d'une droite ?`, type: "qcm", options: [r`Oui, il donne la direction de toute droite.`, r`Non, un vecteur directeur est par définition non nul.`, r`Oui, seulement pour les droites passant par l'origine.`, r`Non, car il n'est colinéaire à aucun vecteur.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ordonnée d'un vecteur directeur`, prompt: r`La droite $d$ a pour équation $4x+y-7=0$. Le vecteur $\vec{u}(-b\,;\,a)$ est un vecteur directeur de $d$. Quelle est son ordonnée ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Tester un vecteur directeur`, prompt: r`Pour la droite $d : 2x-3y+1=0$, le vecteur $(2\,;\,-3)$ est-il un vecteur directeur de $d$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Reconnaître les vecteurs directeurs`, prompt: r`Lesquels de ces vecteurs sont des vecteurs directeurs de la droite $d : 2x-3y+1=0$ ?`, type: "multi", options: [r`$(3\,;\,2)$`, r`$(-3\,;\,-2)$`, r`$(6\,;\,4)$`, r`$(2\,;\,-3)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Multiplier un vecteur directeur`, prompt: r`Soit $\vec{u}$ un vecteur directeur d'une droite $d$. Lequel de ces vecteurs est aussi un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$\vec{0}$`, r`$-2\vec{u}$`, r`$\vec{u}+\vec{w}$ où $\vec{w}$ est un vecteur non colinéaire à $\vec{u}$`, r`$2\vec{u}+\vec{w}$ où $\vec{w}$ est un vecteur non colinéaire à $\vec{u}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des coordonnées d'un directeur`, prompt: r`La droite $d$ a pour équation $x+2y-5=0$. Le vecteur $\vec{u}(-b\,;\,a)$ est un vecteur directeur de $d$. Quelle est la somme de ses coordonnées ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Directeur de la droite $(AB)$`, prompt: r`Dans un repère, on donne $A(1\,;\,2)$ et $B(4\,;\,5)$. Lequel de ces vecteurs est un vecteur directeur de la droite $(AB)$ ?`, type: "qcm", options: [r`$(3\,;\,3)$`, r`$(3\,;\,1)$`, r`$(1\,;\,3)$`, r`$(5\,;\,2)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Déterminer une abscisse inconnue`, prompt: r`Dans un repère, la droite $d$ a pour équation $2x-5y+1=0$. Le vecteur $\vec{u}(m\,;\,3)$ est un vecteur directeur de $d$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 3 },
    { title: r`Vérifier un directeur par le déterminant`, prompt: r`Pour la droite $d : 3x-5y+4=0$, le vecteur $(1\,;\,2)$ est-il un vecteur directeur ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Trois directeurs pour $3x-4y+2=0$`, prompt: r`Lesquels de ces vecteurs sont des vecteurs directeurs de la droite $d : 3x-4y+2=0$ ?`, type: "multi", options: [r`$(4\,;\,3)$`, r`$(-4\,;\,-3)$`, r`$(8\,;\,6)$`, r`$(3\,;\,4)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Trouver $c$ avec un point de la droite`, prompt: r`La droite $d$ a pour équation $3x+2y+c=0$. Le point $A(2\,;\,-1)$ appartient à $d$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Directeur d'une droite paramétrée`, prompt: r`Soit $m$ un réel. La droite $d$ a pour équation $(m+2)x-y+4=0$. Lequel de ces vecteurs est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(m+2\,;\,-1)$`, r`$(1\,;\,m+2)$`, r`$(-1\,;\,m+2)$`, r`$(m+2\,;\,1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Paramètre pour un directeur imposé`, prompt: r`Soit $m$ un réel. La droite $d$ a pour équation $(m-1)x+2y+3=0$. Le vecteur $(2\,;\,1)$ est un vecteur directeur de $d$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Nombre de vecteurs directeurs`, prompt: r`Une droite $d$ admet-elle une infinité de vecteurs directeurs ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Alignement de trois points`, prompt: r`Dans un repère, on donne $A(1\,;\,2)$, $B(3\,;\,6)$ et $C(5\,;\,k)$. Les points $A$, $B$ et $C$ sont alignés. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Affirmation toujours vraie pour $ax+by+c=0$`, prompt: r`Pour une droite $d : ax+by+c=0$ avec $(a\,;\,b) \ne (0\,;\,0)$, laquelle de ces affirmations est toujours vraie ?`, type: "qcm", options: [r`Le vecteur $(a\,;\,b)$ est un vecteur directeur de $d$.`, r`Le vecteur $(-b\,;\,a)$ peut être égal au vecteur nul.`, r`Le vecteur $(b\,;\,-a)$ est un vecteur directeur de $d$.`, r`Tout vecteur non nul est un vecteur directeur de $d$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Paramètre pour un directeur donné`, prompt: r`Soit $m$ un réel. La droite $d$ a pour équation $(m+1)x+(m-2)y+1=0$. Le vecteur $(3\,;\,-1)$ est un vecteur directeur de $d$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: -2.5 }, difficulty: 4 },
  ],
  "2nde-droites-p3-s1": [
    { title: r`Directeur de $y=3x-2$`, prompt: r`La droite $d$ a pour équation $y=3x-2$. Lequel de ces vecteurs est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(3\,;\,-2)$`, r`$(1\,;\,3)$`, r`$(3\,;\,1)$`, r`$(-1\,;\,3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Pente de $y=-2x+5$`, prompt: r`Quelle est la pente de la droite d'équation $y=-2x+5$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Vérifier un directeur de $y=4x+1$`, prompt: r`La droite $d$ a pour équation $y=4x+1$. Le vecteur $(1\,;\,4)$ est-il un vecteur directeur de $d$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Directeur de $y=mx+p$`, prompt: r`Soit $m$ et $p$ deux réels. La droite $d$ a pour équation $y=mx+p$. Lequel de ces vecteurs est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(1\,;\,-m)$`, r`$(m\,;\,1)$`, r`$(1\,;\,m)$`, r`$(m\,;\,-1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Pente de $y=-\dfrac{1}{2}x+3$`, prompt: r`Quelle est la pente de la droite d'équation $y=-\dfrac{1}{2}x+3$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Directeur de $y=2x-1$`, prompt: r`La droite $d$ a pour équation $y=2x-1$, qui s'écrit aussi $2x-y-1=0$. Lequel de ces vecteurs est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(2\,;\,-1)$`, r`$(-1\,;\,2)$`, r`$(1\,;\,2)$`, r`$(-2\,;\,1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Pente de la droite $(AB)$`, prompt: r`Dans un repère, on donne $A(1\,;\,2)$ et $B(4\,;\,11)$. Quelle est la pente de la droite $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Pente et directeur $(1\,;\,-3)$`, prompt: r`La droite $d$ a pour vecteur directeur $(1\,;\,-3)$. Sa pente est-elle égale à $-3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Droites de pente $2$`, prompt: r`Lesquelles de ces droites ont pour pente $2$ ?`, type: "multi", options: [r`$y=2x+1$`, r`$y=2x-5$`, r`$2x-y+3=0$`, r`$y=-2x+1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Pente de $3x-4y+5=0$`, prompt: r`Quelle est la pente de la droite $d$ d'équation $3x-4y+5=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Équation par un point et la pente`, prompt: r`Dans un repère, la droite $d$ passe par $A(1\,;\,2)$ et a pour pente $-2$. Quelle est son équation ?`, type: "qcm", options: [r`$y=-2x+4$`, r`$y=-2x+2$`, r`$y=-2x-4$`, r`$y=2x+4$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Directeur de $2x-y+1=0$`, prompt: r`La droite $d$ a pour équation $2x-y+1=0$. Le vecteur $(1\,;\,2)$ est-il un vecteur directeur de $d$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Trouver l'ordonnée à l'origine`, prompt: r`La droite $d$ a pour équation $y=3x+p$. Elle passe par $A(2\,;\,5)$. Que vaut $p$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Directeurs de $y=-\dfrac{1}{2}x+3$`, prompt: r`Lesquels de ces vecteurs sont des vecteurs directeurs de la droite $d : y=-\dfrac{1}{2}x+3$ ?`, type: "multi", options: [r`$(2\,;\,-1)$`, r`$(1\,;\,2)$`, r`$(-2\,;\,-1)$`, r`$(-2\,;\,1)$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Retrouver un paramètre dans la pente`, prompt: r`La droite $d$ a pour équation $y=(m-1)x+2$. Son vecteur directeur est $(1\,;\,4)$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Paramètre et pente de $(AB)$`, prompt: r`Dans un repère, on donne $A(1\,;\,m)$ et $B(3\,;\,4)$. La pente de la droite $(AB)$ vaut $2$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Directeur de $y=\dfrac{3}{2}x-1$`, prompt: r`La droite $d$ a pour équation $y=\dfrac{3}{2}x-1$. Lequel de ces vecteurs est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(2\,;\,3)$`, r`$(3\,;\,2)$`, r`$(1\,;\,3)$`, r`$(2\,;\,-3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Même pente et parallélisme`, prompt: r`Dans un repère, deux droites distinctes $d_1$ et $d_2$ qui ont la même pente sont-elles parallèles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Ordonnée inconnue et pente`, prompt: r`Dans un repère, on donne $A(2\,;\,-1)$ et $B(5\,;\,y)$ avec $y>0$. La pente de la droite $(AB)$ vaut $2$. Que vaut $y$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Droites de pente $-2$`, prompt: r`Lesquelles de ces droites ont pour pente $-2$ ?`, type: "multi", options: [r`$y=-2x+3$`, r`$y=2x-7$`, r`$2x+y-1=0$`, r`$y=-\dfrac{1}{2}x+3$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
  ],
  "2nde-droites-p3-s2": [
    { title: r`Vecteur normal de $ax+by+c=0$`, prompt: r`Dans un repère orthonormé, pour une droite $d : ax+by+c=0$ avec $(a\,;\,b) \ne (0\,;\,0)$, lequel de ces vecteurs est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$(-b\,;\,a)$`, r`$(a\,;\,b)$`, r`$(b\,;\,-a)$`, r`$(b\,;\,a)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Normal de $3x+4y-5=0$`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $3x+4y-5=0$. Lequel de ces vecteurs est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$(-4\,;\,3)$`, r`$(4\,;\,-3)$`, r`$(3\,;\,4)$`, r`$(4\,;\,3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordonnée du vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $2x-5y+1=0$. Le vecteur $\vec{n}(a\,;\,b)$ est normal à $d$. Quelle est l'ordonnée $b$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Vérifier qu'un vecteur est normal`, prompt: r`Dans un repère orthonormé, pour la droite $d : 2x-3y+1=0$, le vecteur $(2\,;\,-3)$ est-il un vecteur normal à $d$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Repère adapté au vecteur normal`, prompt: r`Dans quel type de repère la notion de vecteur normal à une droite par l'orthogonalité est-elle définie dans le cours ?`, type: "qcm", options: [r`Un repère orthonormé`, r`Un repère quelconque`, r`Un repère oblique seulement`, r`Un repère dont les axes ont des unités différentes`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des coordonnées du normal`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $4x+y-9=0$. Le vecteur $\vec{n}(a\,;\,b)$ est normal à $d$. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Normal ou directeur ?`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $3x+4y-5=0$. Le vecteur $(3\,;\,4)$ est-il un vecteur directeur de $d$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Normaux à $2x-3y+4=0$`, prompt: r`Dans un repère orthonormé, lesquels de ces vecteurs sont normaux à la droite $d : 2x-3y+4=0$ ?`, type: "multi", options: [r`$(2\,;\,-3)$`, r`$(-2\,;\,3)$`, r`$(4\,;\,-6)$`, r`$(3\,;\,2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Directeur de $x-2y+3=0$`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $x-2y+3=0$. Lequel de ces vecteurs est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(1\,;\,-2)$`, r`$(-2\,;\,1)$`, r`$(1\,;\,2)$`, r`$(2\,;\,1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Abscisse d'un directeur`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $2x+7y-4=0$. Le vecteur $\vec{u}(-b\,;\,a)$ est un vecteur directeur de $d$. Quelle est son abscisse ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 2 },
    { title: r`Couple directeur-normal`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $3x-2y+4=0$. Lequel de ces couples donne un vecteur directeur $\vec{u}$ et un vecteur normal $\vec{n}$ de $d$ ?`, type: "qcm", options: [r`$\vec{u}(2\,;\,3)$ et $\vec{n}(3\,;\,-2)$`, r`$\vec{u}(3\,;\,-2)$ et $\vec{n}(2\,;\,3)$`, r`$\vec{u}(-2\,;\,3)$ et $\vec{n}(3\,;\,2)$`, r`$\vec{u}(3\,;\,2)$ et $\vec{n}(2\,;\,-3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Tester un vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $3x-4y+2=0$. Le vecteur $(3\,;\,4)$ est-il un vecteur normal à $d$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Paramètre d'un vecteur normal`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $x+2y-5=0$. Pour quelle valeur de $m$ le vecteur $(m\,;\,-6)$ est-il un vecteur normal à $d$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Normaux à $4x-3y+7=0$`, prompt: r`Dans un repère orthonormé, lesquels de ces vecteurs sont normaux à la droite $d : 4x-3y+7=0$ ?`, type: "multi", options: [r`$(4\,;\,-3)$`, r`$(-4\,;\,3)$`, r`$(3\,;\,4)$`, r`$(8\,;\,6)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Somme des coordonnées du directeur`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $5x-2y+3=0$. Le vecteur $\vec{u}(-b\,;\,a)$ est un vecteur directeur de $d$. Que vaut la somme des coordonnées de $\vec{u}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Paramètre pour un normal imposé`, prompt: r`Dans un repère orthonormé, $m$ est un réel et la droite $d_m$ a pour équation $(m-1)x+3y+2=0$. Le vecteur $(2\,;\,1)$ est un vecteur normal à $d_m$. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Affirmation toujours vraie avec $ax+by+c=0$`, prompt: r`Dans un repère orthonormé, pour une droite $d : ax+by+c=0$ avec $(a\,;\,b) \ne (0\,;\,0)$, laquelle de ces affirmations est toujours vraie ?`, type: "qcm", options: [r`Le vecteur $(a\,;\,b)$ est un vecteur directeur de $d$.`, r`Le vecteur $(-b\,;\,a)$ est un vecteur normal à $d$.`, r`Le vecteur $(b\,;\,-a)$ est un vecteur directeur de $d$.`, r`Le vecteur $(a\,;\,-b)$ est un vecteur normal à $d$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Formule valable dans tout repère`, prompt: r`Dans un repère non orthonormé, la formule donnant le vecteur directeur $(-b\,;\,a)$ d'une droite $ax+by+c=0$ reste-t-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Trouver $c$ avec un point`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $3x-4y+c=0$. Elle passe par $A(2\,;\,1)$. Que vaut $c$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Affirmations vraies pour $2x-3y+1=0$`, prompt: r`Dans un repère orthonormé, pour la droite $d : 2x-3y+1=0$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Le vecteur $(2\,;\,-3)$ est un vecteur normal à $d$.`, r`Le vecteur $(3\,;\,2)$ est un vecteur directeur de $d$.`, r`Le vecteur $(2\,;\,-3)$ est un vecteur directeur de $d$.`, r`Un vecteur normal à $d$ est orthogonal à tout vecteur directeur de $d$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "2nde-droites-p4-s0": [
    { title: r`Coefficient directeur de $y = 3x - 1$`, prompt: r`Quel est le coefficient directeur de la droite d'équation $y = 3x - 1$ ?`, type: "qcm", options: [r`$3$`, r`$-1$`, r`$\dfrac{1}{3}$`, r`$-3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient directeur de la droite $(AB)$`, prompt: r`Dans un repère, on donne $A(1\,;\,2)$ et $B(4\,;\,11)$. Quel est le coefficient directeur de la droite $(AB)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Sens de variation de $y = -2x + 5$`, prompt: r`La droite d'équation $y = -2x + 5$ monte-t-elle lorsque $x$ augmente ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Lecture de $y = -3x + 2$`, prompt: r`Soit $d$ la droite d'équation $y = -3x + 2$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d$ a pour coefficient directeur $-3$.`, r`La droite $d$ descend lorsque $x$ augmente.`, r`Lorsque $x$ augmente de $1$, $y$ diminue de $3$.`, r`La droite $d$ est horizontale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Coefficient directeur avec deux points`, prompt: r`Dans un repère, la droite passant par $A(-1\,;\,2)$ et $B(3\,;\,-6)$ a pour coefficient directeur :`, type: "qcm", options: [r`$2$`, r`$-\dfrac{1}{2}$`, r`$-2$`, r`$\dfrac{1}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coefficient directeur d'une droite`, prompt: r`Quel est le coefficient directeur de la droite passant par $A(-2\,;\,5)$ et $B(2\,;\,-7)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Variation de $y$ quand $x$ augmente de $3$`, prompt: r`Soit $d$ la droite d'équation $y = \dfrac{2}{3}x + 1$. Lorsque $x$ augmente de $3$, comment varie $y$ ?`, type: "qcm", options: [r`$y$ augmente de $2$`, r`$y$ augmente de $3$`, r`$y$ diminue de $2$`, r`$y$ augmente de $\dfrac{2}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Droite horizontale`, prompt: r`La droite passant par $A(0\,;\,4)$ et $B(5\,;\,4)$ est-elle horizontale ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Signe du coefficient directeur`, prompt: r`Soit $d$ une droite non verticale de coefficient directeur $m$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m > 0$, alors $y$ augmente lorsque $x$ augmente.`, r`Si $m < 0$, alors la droite descend.`, r`Si $m = 0$, alors la droite est horizontale.`, r`Si $m = 0$, alors la droite est verticale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Coefficient directeur par l'origine`, prompt: r`Quel est le coefficient directeur de la droite qui passe par l'origine du repère et par le point $A(5\,;\,-2)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.4 }, difficulty: 2 },
    { title: r`Variation de $y$ quand $x$ augmente de $6$`, prompt: r`Une droite a pour coefficient directeur $-\dfrac{2}{3}$. Lorsque $x$ augmente de $6$, de combien varie $y$ ? (Donner la variation signée.)`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Ordonnée d'un point de la droite`, prompt: r`Soient $A(-3\,;\,4)$ et $B(1\,;\,y_B)$ deux points d'une droite de coefficient directeur $2$. Que vaut $y_B$ ?`, type: "qcm", options: [r`$6$`, r`$8$`, r`$10$`, r`$12$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Droite d'équation $y = 3$`, prompt: r`La droite d'équation $y = 3$ est-elle parallèle à l'axe des abscisses ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Droite verticale`, prompt: r`Dans un repère, on considère les points $A(2\,;\,1)$ et $B(2\,;\,5)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite $(AB)$ est verticale.`, r`La droite $(AB)$ n'a pas de coefficient directeur.`, r`La droite $(AB)$ a pour équation $x = 2$.`, r`La droite $(AB)$ a pour coefficient directeur $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient directeur de $2y - 6x + 4 = 0$`, prompt: r`Quel est le coefficient directeur de la droite d'équation $2y - 6x + 4 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Équation réduite passant par deux points`, prompt: r`Soit $d$ la droite passant par $A(-1\,;\,3)$ et $B(2\,;\,-1)$. Parmi ces équations, laquelle est celle de $d$ ?`, type: "qcm", options: [r`$y = \dfrac{4}{3}x + \dfrac{5}{3}$`, r`$y = -\dfrac{4}{3}x + \dfrac{5}{3}$`, r`$y = -\dfrac{4}{3}x + 3$`, r`$y = -\dfrac{3}{4}x + \dfrac{5}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Ordonnée en $x = 0$`, prompt: r`Une droite a pour coefficient directeur $\dfrac{5}{2}$ et passe par $A(4\,;\,-3)$. Quelle est l'ordonnée de la droite en $x = 0$ ?`, type: "numeric", answer: { type: "numeric", value: -13 }, difficulty: 4 },
    { title: r`Décroissance de $y = (1 - \sqrt{2})x + 3$`, prompt: r`La droite d'équation $y = (1 - \sqrt{2})x + 3$ est-elle strictement décroissante sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Coefficient directeur et variations`, prompt: r`Dans un repère, on considère une droite $d$ non verticale de coefficient directeur $m$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour deux points distincts $A$ et $B$ de $d$ avec $x_A \ne x_B$, on a $m = \dfrac{y_B - y_A}{x_B - x_A}$.`, r`Si $m > 0$, alors $y$ augmente lorsque $x$ augmente.`, r`Si $m < 0$, alors $y$ diminue lorsque $x$ augmente.`, r`Une droite verticale a pour coefficient directeur $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Variation de $y$ quand $x$ diminue de $8$`, prompt: r`Le coefficient directeur d'une droite est $-\dfrac{3}{4}$. Lorsque $x$ diminue de $8$, de combien varie $y$ ? (Donner la variation signée.)`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
  ],
  "2nde-droites-p4-s1": [
    { title: r`Ordonnée à l'origine de $y = 4x - 7$`, prompt: r`Quelle est l'ordonnée à l'origine de la droite d'équation $y = 4x - 7$ ?`, type: "qcm", options: [r`$-7$`, r`$4$`, r`$7$`, r`$-4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine de $y = -2x + 9$`, prompt: r`Quelle est l'ordonnée à l'origine de la droite d'équation $y = -2x + 9$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Point d'ordonnée $5$`, prompt: r`La droite d'équation $y = 3x + 5$ passe-t-elle par le point $(0\,;\,5)$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Lecture de $y = 2x - 3$`, prompt: r`Soit $d$ la droite d'équation $y = 2x - 3$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ordonnée à l'origine de $d$ est $-3$.`, r`$d$ passe par le point $(0\,;\,-3)$.`, r`Le coefficient directeur de $d$ est $2$.`, r`$d$ passe par le point $(0\,;\,2)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intersection avec l'axe des ordonnées`, prompt: r`La droite d'équation $y = \dfrac{1}{2}x + 3$ coupe l'axe des ordonnées au point :`, type: "qcm", options: [r`$(3\,;\,0)$`, r`$(0\,;\,3)$`, r`$(0\,;\,\dfrac{1}{2})$`, r`$(\dfrac{1}{2}\,;\,0)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Abscisse à l'origine de $y = 2x - 8$`, prompt: r`Quelle est l'abscisse à l'origine de la droite d'équation $y = 2x - 8$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Intersection avec l'axe des abscisses`, prompt: r`La droite d'équation $y = -3x + 6$ coupe l'axe des abscisses en :`, type: "qcm", options: [r`$x = -2$`, r`$x = 6$`, r`$x = \dfrac{1}{2}$`, r`$x = 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Passage par l'origine`, prompt: r`La droite d'équation $y = 5x - 4$ passe-t-elle par l'origine du repère ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Étude de $y = -x + 4$`, prompt: r`Soit $d$ la droite d'équation $y = -x + 4$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d$ coupe l'axe des ordonnées au point $(0\,;\,4)$.`, r`$d$ coupe l'axe des abscisses au point $(4\,;\,0)$.`, r`L'abscisse à l'origine de $d$ est $4$.`, r`L'ordonnée à l'origine de $d$ est $-4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Abscisse à l'origine de $y = \dfrac{3}{4}x + 6$`, prompt: r`Quelle est l'abscisse à l'origine de la droite d'équation $y = \dfrac{3}{4}x + 6$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 2 },
    { title: r`Ordonnée à l'origine de $2x + 3y - 12 = 0$`, prompt: r`Quelle est l'ordonnée à l'origine de la droite d'équation $2x + 3y - 12 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Équation réduite de $3x - 2y + 8 = 0$`, prompt: r`La droite d'équation $3x - 2y + 8 = 0$ a pour coefficient directeur et ordonnée à l'origine :`, type: "qcm", options: [r`$m = -\dfrac{3}{2}$ et $p = 4$`, r`$m = \dfrac{2}{3}$ et $p = 8$`, r`$m = \dfrac{3}{2}$ et $p = 4$`, r`$m = \dfrac{3}{2}$ et $p = -4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Point d'abscisse $\dfrac{1}{2}$`, prompt: r`La droite d'équation $y = -4x + 2$ passe-t-elle par le point de coordonnées $(\dfrac{1}{2}\,;\,0)$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Étude de $y = \dfrac{2}{5}x - 3$`, prompt: r`Soit $d$ la droite d'équation $y = \dfrac{2}{5}x - 3$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ordonnée à l'origine de $d$ est $-3$.`, r`L'abscisse à l'origine de $d$ est $\dfrac{15}{2}$.`, r`$d$ coupe l'axe des abscisses au point $(\dfrac{15}{2}\,;\,0)$.`, r`$d$ passe par le point $(5\,;\,1)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient directeur et abscisse à l'origine`, prompt: r`Une droite a pour ordonnée à l'origine $5$ et pour abscisse à l'origine $\dfrac{5}{2}$. Quel est son coefficient directeur ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Équation réduite passant par deux points`, prompt: r`Quelle est l'équation réduite de la droite passant par $A(-1\,;\,4)$ et $B(3\,;\,-4)$ ?`, type: "qcm", options: [r`$y = 2x + 2$`, r`$y = -2x + 2$`, r`$y = -2x + 6$`, r`$y = -\dfrac{1}{2}x + 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Ordonnée à l'origine à partir d'un point`, prompt: r`Une droite passe par $A(2\,;\,5)$ et a pour coefficient directeur $3$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Point d'abscisse $2$`, prompt: r`La droite d'équation $3x + 2y - 6 = 0$ passe-t-elle par le point de coordonnées $(2\,;\,0)$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Ordonnée à l'origine et abscisse à l'origine`, prompt: r`Soit $m$ un réel non nul et $d_m$ la droite d'équation $y = mx + 4$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ordonnée à l'origine de $d_m$ est $4$.`, r`L'abscisse à l'origine de $d_m$ est $-\dfrac{4}{m}$.`, r`$d_m$ passe par le point $(0\,;\,4)$.`, r`L'abscisse à l'origine de $d_m$ est $\dfrac{4}{m}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Déterminer $p$`, prompt: r`La droite d'équation $y = -3x + p$ passe par le point $A(2\,;\,-1)$. Quelle est la valeur de $p$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
  ],
  "2nde-droites-p4-s2": [
    { title: r`Critère de parallélisme`, prompt: r`Deux droites non verticales d'équations $y = mx + p$ et $y = m'x + p'$ sont parallèles si et seulement si :`, type: "qcm", options: [r`$m = m'$`, r`$p = p'$`, r`$m = -m'$`, r`$m = p$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Parallèle à $y = 3x - 2$ passant par $A(1\,;\,4)$`, prompt: r`Quelle est l'ordonnée à l'origine de la droite parallèle à $d : y = 3x - 2$ passant par $A(1\,;\,4)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Parallélisme de $y = 2x + 1$ et $y = 2x - 5$`, prompt: r`Les droites d'équations $y = 2x + 1$ et $y = 2x - 5$ sont-elles parallèles ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Critère du même coefficient`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Deux droites non verticales de même coefficient directeur sont parallèles.`, r`Deux droites parallèles non verticales ont le même coefficient directeur.`, r`Les droites d'équations $y = 4x + 1$ et $y = 4x - 3$ sont parallèles.`, r`Les droites d'équations $y = 2x + 1$ et $y = -2x + 1$ sont parallèles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Parallèle à $y = -x + 2$ par l'origine`, prompt: r`Quelle est l'équation de la droite parallèle à $d : y = -x + 2$ passant par l'origine du repère ?`, type: "qcm", options: [r`$y = x$`, r`$y = -x + 1$`, r`$y = -x$`, r`$y = -x - 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Parallèle à $y = -2x + 5$ passant par $A(3\,;\,1)$`, prompt: r`Quelle est l'ordonnée à l'origine de la droite parallèle à $d : y = -2x + 5$ passant par $A(3\,;\,1)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Parallèle à $y = 2x - 1$ passant par $A(1\,;\,5)$`, prompt: r`Quelle est l'équation réduite de la droite parallèle à $d : y = 2x - 1$ passant par $A(1\,;\,5)$ ?`, type: "qcm", options: [r`$y = 2x - 1$`, r`$y = 2x + 3$`, r`$y = -2x + 7$`, r`$y = 2x + 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Parallélisme de $y = 3x - 4$ et $y = 3x + 7$`, prompt: r`La droite d'équation $y = 3x - 4$ est-elle parallèle à la droite d'équation $y = 3x + 7$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Parallèle à $y = -3x + 2$ passant par $A(1\,;\,4)$`, prompt: r`Soient $d : y = -3x + 2$ et $d'$ la droite parallèle à $d$ passant par $A(1\,;\,4)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d'$ a pour coefficient directeur $-3$.`, r`$d'$ a pour équation $y = -3x + 7$.`, r`$d'$ passe par le point $(0\,;\,7)$.`, r`$d'$ a pour équation $y = -3x + 4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Coefficient directeur de $4x - 2y + 3 = 0$`, prompt: r`Quel est le coefficient directeur de la droite parallèle à la droite d'équation $4x - 2y + 3 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Abscisse à l'origine de la parallèle`, prompt: r`Quelle est l'abscisse à l'origine de la droite parallèle à $d : y = \dfrac{2}{3}x - 4$ passant par $A(2\,;\,2)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Parallèle à $2x + 3y - 1 = 0$ passant par $A(3\,;\,-1)$`, prompt: r`Quelle est l'équation réduite de la droite parallèle à la droite d'équation $2x + 3y - 1 = 0$ passant par $A(3\,;\,-1)$ ?`, type: "qcm", options: [r`$y = \dfrac{2}{3}x - 3$`, r`$y = -\dfrac{2}{3}x + 3$`, r`$y = -\dfrac{2}{3}x + 1$`, r`$y = -\dfrac{3}{2}x + \dfrac{7}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Parallélisme de $2x - 3y + 1 = 0$ et $4x - 6y - 5 = 0$`, prompt: r`Les droites d'équations $2x - 3y + 1 = 0$ et $4x - 6y - 5 = 0$ sont-elles parallèles ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Parallèle à $y = 2x + 1$ passant par $A(1\,;\,5)$`, prompt: r`Soient $d : y = 2x + 1$ et $d'$ la droite parallèle à $d$ passant par $A(1\,;\,5)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d'$ a pour coefficient directeur $2$.`, r`$d'$ a pour équation $y = 2x + 3$.`, r`$d'$ passe par le point $(0\,;\,3)$.`, r`$d'$ a pour équation $y = 2x + 5$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Parallélisme avec paramètre $m$`, prompt: r`Pour quelle valeur de $m$ les droites d'équations $y = (m - 2)x + 1$ et $y = 3x - 4$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Parallèle à $3x + 4y - 5 = 0$ passant par $A(2\,;\,-3)$`, prompt: r`Quelle est l'équation réduite de la droite parallèle à la droite d'équation $3x + 4y - 5 = 0$ passant par $A(2\,;\,-3)$ ?`, type: "qcm", options: [r`$y = \dfrac{3}{4}x - \dfrac{9}{2}$`, r`$y = -\dfrac{4}{3}x - \dfrac{1}{3}$`, r`$y = -\dfrac{3}{4}x + \dfrac{5}{4}$`, r`$y = -\dfrac{3}{4}x - \dfrac{3}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Parallélisme avec paramètre dans une équation générale`, prompt: r`Pour quelle valeur de $m$ les droites d'équations $(m + 1)x - 2y + 3 = 0$ et $3x + y - 1 = 0$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 4 },
    { title: r`Parallélisme de $y = \dfrac{3}{2}x + 1$ et $6x - 4y + 5 = 0$`, prompt: r`Les droites d'équations $y = \dfrac{3}{2}x + 1$ et $6x - 4y + 5 = 0$ sont-elles parallèles ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Discussion du parallélisme avec paramètre`, prompt: r`Soit $m$ un réel. Soient $d_m : y = (2m - 1)x + 3$ et $d' : y = 5x - 2$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d_m$ et $d'$ sont parallèles si et seulement si $m = 3$.`, r`Si $m = 0$, alors $d_m$ et $d'$ ne sont pas parallèles.`, r`Si $m = 3$, alors $d_m$ a pour équation $y = 5x + 3$.`, r`$d_m$ et $d'$ ont le même coefficient directeur pour tout réel $m$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Ordonnée à l'origine d'une parallèle`, prompt: r`Soit $d$ la droite passant par $A(-2\,;\,3)$ et $B(2\,;\,-5)$. Quelle est l'ordonnée à l'origine de la droite parallèle à $d$ passant par $C(1\,;\,4)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
  ],
  "2nde-droites-p5-s0": [
    { title: r`Reconnaître des droites parallèles`, prompt: r`Que peut-on dire des droites $d : y=2x+1$ et $d' : y=2x-3$ ?`, type: "qcm", options: [r`Elles sont sécantes.`, r`Elles sont strictement parallèles.`, r`Elles sont confondues.`, r`Elles sont perpendiculaires.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de points communs`, prompt: r`Combien de points communs ont les droites $d : y=3x+1$ et $d' : y=3x+5$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Droites de coefficients directeurs différents`, prompt: r`Que peut-on dire des droites $d : y=-x+4$ et $d' : y=2x+1$ ?`, type: "qcm", options: [r`Aucun point commun.`, r`Deux points communs.`, r`Un unique point commun.`, r`Une infinité de points communs.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Repérer des couples de droites parallèles`, prompt: r`Parmi les couples de droites suivants, lesquels sont formés de deux droites parallèles ?`, type: "multi", options: [r`$d_1 : y=2x+1$ et $d_2 : y=2x-4$`, r`$d_1 : y=3x$ et $d_2 : y=-3x+1$`, r`$d_1 : y=5x-2$ et $d_2 : y=5x-2$`, r`$d_1 : y=x$ et $d_2 : y=2x$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Vocabulaire des droites parallèles`, prompt: r`Deux droites parallèles qui ont tous leurs points en commun, par exemple $d : y=2x+1$ et $d' : y=2x+1$, sont dites ...`, type: "short", answer: { type: "short", accepted: ["confondues", "confondue"] }, difficulty: 1 },
    { title: r`Abscisse d'un point d'intersection`, prompt: r`Les droites $d : y=2x-1$ et $d' : y=-x+5$ se coupent en un point $I$. Donner l'abscisse de $I$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équations générales et parallélisme`, prompt: r`Que peut-on dire des droites $d : 2x-3y+1=0$ et $d' : 4x-6y-5=0$ ?`, type: "qcm", options: [r`Elles sont sécantes.`, r`Elles sont confondues.`, r`Elles sont perpendiculaires.`, r`Elles sont strictement parallèles.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Étude de $y=4x-1$ et $y=4x+3$`, prompt: r`Soient $d : y=4x-1$ et $d' : y=4x+3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Elles sont parallèles.`, r`Elles sont confondues.`, r`Elles sont strictement parallèles.`, r`Elles n'ont aucun point commun.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Équation d'une parallèle`, prompt: r`La droite $\Delta$ est parallèle à $d : y=2x+1$ et passe par $A(0\,;\,3)$. Donner l'expression de $y$ en fonction de $x$ pour la droite $\Delta$.`, type: "expression", answer: { type: "expression", expected: "2*x+3", variable: "x" }, difficulty: 2 },
    { title: r`Paramètre et parallélisme`, prompt: r`Pour quelle valeur de $m$ les droites $d : 2x-y+1=0$ et $d' : 4x+my-3=0$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Droites confondues`, prompt: r`Pour quelle valeur de $c$ les droites $d : 3x-2y+1=0$ et $d' : -6x+4y+c=0$ sont-elles confondues ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Parallélisme et paramètre au carré`, prompt: r`Pour quelles valeurs de $m$ les droites $d : (m-1)x+2y-1=0$ et $d' : 4x+(m+1)y+3=0$ sont-elles strictement parallèles ?`, type: "qcm", options: [r`$\{-3\,;\,3\}$`, r`$\{3\}$`, r`$\{-3\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Intersection et nature des droites`, prompt: r`Soient $d : 2x+y-1=0$ et $d' : x-y+2=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les droites $d$ et $d'$ sont sécantes.`, r`Leur point d'intersection est $I\left(-\frac13\,;\,\frac53\right)$.`, r`La droite $d$ a pour coefficient directeur $-2$.`, r`Les droites $d$ et $d'$ sont perpendiculaires.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Déterminant et paramètre`, prompt: r`Pour quelle valeur de $m$ les droites $d : (m+1)x-3y+2=0$ et $d' : 4x+2y-1=0$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 3 },
    { title: r`Somme des coordonnées d'un point d'intersection`, prompt: r`Les droites $d : 2x-3y+4=0$ et $d' : x+2y-5=0$ se coupent en un point $I$. Donner la somme des coordonnées de $I$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Paramètre et parallélisme : cas multiples`, prompt: r`Pour quelles valeurs de $m$ les droites $d : mx+2y-1=0$ et $d' : 4x+(m+2)y+3=0$ sont-elles parallèles ?`, type: "qcm", options: [r`$\{-4\,;\,2\}$`, r`$\{2\}$`, r`$\{-4\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Déterminer une droite confondue`, prompt: r`Pour quelle valeur de $c$ les droites $d : 2x+3y-5=0$ et $d' : 4x+6y+c=0$ sont-elles confondues ?`, type: "numeric", answer: { type: "numeric", value: -10 }, difficulty: 4 },
    { title: r`Discussion complète selon $m$`, prompt: r`Soient $d : mx+y-1=0$ et $d' : x+my+1=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les droites sont parallèles si et seulement si $m=1$ ou $m=-1$.`, r`Pour $m=1$, elles sont strictement parallèles.`, r`Pour $m=-1$, elles sont confondues.`, r`Pour $m=0$, elles sont parallèles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Parallèle et intersection`, prompt: r`Les droites $d_1 : y=2x+1$ et $d_2 : y=-x+4$ sont sécantes. La parallèle à $d_1$ passant par $B(1\,;\,0)$ coupe $d_2$ en un point $C$. Donner l'abscisse de $C$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Compter les paramètres donnant des sécantes`, prompt: r`Combien d'entiers $m$ de l'intervalle $[-5\,;\,5]$ rendent les droites $d : (m+2)x-3y+1=0$ et $d' : 2x+(m-1)y-4=0$ sécantes ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
  ],
  "2nde-droites-p5-s1": [
    { title: r`Calculer le déterminant de parallélisme`, prompt: r`Pour $d : 2x+3y-1=0$ et $d' : 4x+6y+5=0$, que vaut $ab'-a'b$ ?`, type: "qcm", options: [r`$0$`, r`$12$`, r`$-12$`, r`$24$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Déterminant de deux droites`, prompt: r`Calculer $ab'-a'b$ pour $d : 3x-y+2=0$ et $d' : x+2y-1=0$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Nature de deux droites`, prompt: r`Que peut-on dire des droites $d : x-2y+3=0$ et $d' : 2x-4y+1=0$ ?`, type: "qcm", options: [r`Elles sont sécantes.`, r`Elles sont strictement parallèles.`, r`Elles sont confondues.`, r`Elles sont perpendiculaires.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître des couples de droites parallèles`, prompt: r`Parmi les couples suivants, lesquels sont formés de deux droites parallèles ?`, type: "multi", options: [r`$d : 2x-y+1=0$ et $d' : 4x-2y-3=0$`, r`$d : x+y-1=0$ et $d' : x-y+2=0$`, r`$d : 3x+2y-5=0$ et $d' : 6x+4y-10=0$`, r`$d : x+2y=0$ et $d' : 2x+y=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Différence des ordonnées à l'origine`, prompt: r`Les droites $d : y=3x+1$ et $d' : y=3x+5$ sont parallèles. Que vaut la différence $p'-p$ de leurs ordonnées à l'origine ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 1 },
    { title: r`Paramètre et déterminant`, prompt: r`Pour quelle valeur de $m$ les droites $d : (m-2)x+3y+1=0$ et $d' : 4x-6y+5=0$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Un paramètre sans solution`, prompt: r`Pour quelles valeurs de $m$ les droites $d : (m+1)x-2y+1=0$ et $d' : 3x+(m-2)y-4=0$ sont-elles parallèles ?`, type: "qcm", options: [r`$\{-1\,;\,4\}$`, r`$\{2\}$`, r`$\{-2\,;\,1\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Étude de $2x-3y+4=0$ et $4x-6y+1=0$`, prompt: r`Soient $d : 2x-3y+4=0$ et $d' : 4x-6y+1=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$ab'-a'b=0$`, r`$d$ et $d'$ sont strictement parallèles.`, r`$d$ et $d'$ sont confondues.`, r`$d$ et $d'$ sont sécantes.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Parallèle passant par l'origine`, prompt: r`La droite $d$ a pour équation $2x-3y+5=0$. Donner l'équation réduite de la droite $d'$, parallèle à $d$ et passant par l'origine $O(0\,;\,0)$, sous la forme $y=\dots$`, type: "expression", answer: { type: "expression", expected: "2*x/3", variable: "x" }, difficulty: 2 },
    { title: r`Paramètre et coefficient de $y$`, prompt: r`Pour quelle valeur de $m$ les droites $d : (m+1)x-3y+2=0$ et $d' : 2x+4y-1=0$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: -2.5 }, difficulty: 2 },
    { title: r`Déterminant avec deux paramètres`, prompt: r`Pour quelle valeur de $m$ les droites $d : (m-2)x+(m+1)y-3=0$ et $d' : 4x+2y+1=0$ sont-elles parallèles ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Strictement parallèles pour deux valeurs`, prompt: r`Pour quelles valeurs de $m$ les droites $d : (m-2)x+3y-1=0$ et $d' : 4x+(m+2)y+5=0$ sont-elles strictement parallèles ?`, type: "qcm", options: [r`$\{-4\,;\,4\}$`, r`$\{4\}$`, r`$\{-4\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Étude de $2x-3y+1=0$ et $-4x+6y-2=0$`, prompt: r`Soient $d : 2x-3y+1=0$ et $d' : -4x+6y-2=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$d$ et $d'$ sont parallèles.`, r`$d$ et $d'$ sont confondues.`, r`$d$ et $d'$ sont strictement parallèles.`, r`$d$ et $d'$ sont perpendiculaires.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Trouver le paramètre pour des droites confondues`, prompt: r`Pour quelle valeur de $m$ les droites $d : (m-2)x+3y-1=0$ et $d' : 4x+(m+2)y-2=0$ sont-elles confondues ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Discussion avec des racines carrées`, prompt: r`Soient $d : (m-1)x+2y+1=0$ et $d' : 2x+(m+1)y-3=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$d$ et $d'$ sont parallèles si et seulement si $m=\sqrt5$ ou $m=-\sqrt5$.`, r`Pour $m=\sqrt5$, les droites $d$ et $d'$ sont confondues.`, r`Pour $m=-\sqrt5$, les droites $d$ et $d'$ sont strictement parallèles.`, r`Pour $m=0$, les droites $d$ et $d'$ sont parallèles.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Parallélisme et coordonnées`, prompt: r`Dans un repère, on donne $A(-1\,;\,2)$, $B(3\,;\,m)$ et la droite $d : 2x-y+1=0$. Pour quelle valeur de $m$ la droite $(AB)$ est-elle parallèle à $d$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Nombre de valeurs du paramètre`, prompt: r`Soient $d_m : (m-1)x+(m+2)y-3=0$ et $d'_m : (2m+1)x+(m-3)y+1=0$. Pour combien de valeurs réelles de $m$ les droites $d_m$ et $d'_m$ sont-elles parallèles ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Étude de $2x-y+1=0$ et $(m+1)x+3y-4=0$`, prompt: r`Soient $d : 2x-y+1=0$ et $d' : (m+1)x+3y-4=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $m=-7$, les droites $d$ et $d'$ sont parallèles.`, r`Pour $m=-7$, les droites $d$ et $d'$ sont strictement parallèles.`, r`Pour $m=-7$, les droites $d$ et $d'$ sont confondues.`, r`Pour $m=0$, les droites $d$ et $d'$ sont sécantes.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Produit des paramètres`, prompt: r`Soient $d : (m-1)x+2y-1=0$ et $d' : 3x+(m+3)y+2=0$. Les droites sont strictement parallèles pour deux valeurs de $m$. Donner leur produit.`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 4 },
    { title: r`Somme des paramètres`, prompt: r`Soient $d : (m-1)x+(m+2)y-1=0$ et $d' : (2m-3)x+(m+1)y+2=0$. Les droites sont parallèles pour deux valeurs de $m$. Donner la somme de ces valeurs.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
  ],
  "2nde-droites-p5-s2": [
    { title: r`Reconnaître des droites perpendiculaires`, prompt: r`Dans un repère orthonormé, que peut-on dire des droites $d : y=2x+1$ et $d' : y=-\frac12x+3$ ?`, type: "qcm", options: [r`Elles sont parallèles.`, r`Elles sont confondues.`, r`Elles sont perpendiculaires.`, r`Elles sont sécantes non perpendiculaires.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $aa'+bb'$`, prompt: r`Dans un repère orthonormé, calculer $aa'+bb'$ pour $d : 3x-2y+1=0$ et $d' : 2x+3y-4=0$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Perpendiculaire par l'origine`, prompt: r`Dans un repère orthonormé, quelle est l'équation de la droite perpendiculaire à $d : y=3x-2$ et passant par l'origine ?`, type: "qcm", options: [r`$y=-\frac13x$`, r`$y=\frac13x$`, r`$y=3x$`, r`$y=-3x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Repérer des couples de droites perpendiculaires`, prompt: r`Dans un repère orthonormé, parmi les couples suivants, lesquels sont formés de deux droites perpendiculaires ?`, type: "multi", options: [r`$y=2x+1$ et $y=-\frac12x+4$`, r`$y=-3x+2$ et $y=\frac13x-1$`, r`$y=4x-1$ et $y=\frac14x+2$`, r`$y=x+3$ et $y=-x+1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Condition de perpendicularité`, prompt: r`Dans un repère orthonormé, deux droites non verticales $d : y=mx+p$ et $d' : y=m'x+p'$ sont perpendiculaires si et seulement si $mm'=\dots$ Donner la valeur manquante.`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 1 },
    { title: r`Déterminer un coefficient directeur`, prompt: r`Dans un repère orthonormé, pour quelle valeur de $m$ les droites $d : y=mx+2$ et $d' : y=4x-1$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 2 },
    { title: r`Perpendicularité et équations générales`, prompt: r`Dans un repère orthonormé, que peut-on dire des droites $d : 2x-3y+1=0$ et $d' : 3x+2y-5=0$ ?`, type: "qcm", options: [r`Elles sont parallèles.`, r`Elles sont perpendiculaires.`, r`Elles sont confondues.`, r`Elles sont sécantes non perpendiculaires.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Paramètre et perpendicularité`, prompt: r`Dans un repère orthonormé, pour quelle valeur de $m$ les droites $d : (m-2)x+3y-1=0$ et $d' : 4x+2y+3=0$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Perpendiculaire passant par un point`, prompt: r`Dans un repère orthonormé, la droite $d$ a pour équation $y=2x+1$. Donner l'équation réduite de la droite $d'$, perpendiculaire à $d$ et passant par $A(0\,;\,3)$, sous la forme $y=\dots$`, type: "expression", answer: { type: "expression", expected: "-x/2+3", variable: "x" }, difficulty: 2 },
    { title: r`Étude de $y=\frac12x+1$ et $y=-2x+3$`, prompt: r`Dans un repère orthonormé, soient $d : y=\frac12x+1$ et $d' : y=-2x+3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$d$ et $d'$ sont perpendiculaires.`, r`Le produit de leurs coefficients directeurs vaut $-1$.`, r`$d$ et $d'$ sont parallèles.`, r`Leur point d'intersection a pour abscisse $\frac45$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Deux paramètres dans les coefficients`, prompt: r`Dans un repère orthonormé, pour quelle valeur de $m$ les droites $d : (m+2)x+(m-1)y+1=0$ et $d' : 2x-3y+4=0$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Perpendiculaires pour une valeur`, prompt: r`Dans un repère orthonormé, pour quelle valeur de $m$ les droites $d : (m-1)x+2y-1=0$ et $d' : 3x+(m+1)y+4=0$ sont-elles perpendiculaires ?`, type: "qcm", options: [r`$m=-\frac15$`, r`$m=-5$`, r`$m=5$`, r`$m=\frac15$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Étude de $y=3x-2$ et $x+3y+1=0$`, prompt: r`Dans un repère orthonormé, soient $d : y=3x-2$ et $d' : x+3y+1=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$d$ et $d'$ sont perpendiculaires.`, r`Un vecteur directeur de $d$ est $(1\,;\,3)$.`, r`Le coefficient directeur de $d'$ est $-\frac13$.`, r`$d$ et $d'$ sont parallèles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient directeur d'une perpendiculaire`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$ et $B(5\,;\,5)$. Donner le coefficient directeur de la droite $d'$ perpendiculaire à $(AB)$ et passant par l'origine.`, type: "numeric", answer: { type: "numeric", value: -1.3333333333333333 }, difficulty: 3 },
    { title: r`Une perpendicularité pour tout $m$`, prompt: r`Dans un repère orthonormé, soient $d : (m+1)x+(m-2)y+3=0$ et $d' : (m-2)x-(m+1)y+1=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $m$, les droites $d$ et $d'$ sont perpendiculaires.`, r`Pour $m=2$, la droite $d$ a pour équation $3x+3=0$.`, r`Pour $m=2$, la droite $d'$ a pour équation $-3y+1=0$.`, r`Il existe une valeur de $m$ pour laquelle $d$ et $d'$ sont parallèles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Perpendicularité et coordonnées`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$, $B(4\,;\,0)$, $C(2\,;\,3)$ et $D(4\,;\,m)$. Pour quelle valeur de $m$ les droites $(AB)$ et $(CD)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Paramètre et équation réduite`, prompt: r`Dans un repère orthonormé, pour quelle valeur de $m$ les droites $d : 2x-y+1=0$ et $d' : (m+1)x+3y-4=0$ sont-elles perpendiculaires ?`, type: "qcm", options: [r`$m=-2$`, r`$m=2$`, r`$m=-\frac12$`, r`$m=\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Produit des paramètres`, prompt: r`Dans un repère orthonormé, les droites $d : (m-2)x+(m+1)y-3=0$ et $d' : 4x+(m-1)y+2=0$ sont perpendiculaires pour deux valeurs de $m$. Donner le produit de ces valeurs.`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 4 },
    { title: r`Somme des paramètres`, prompt: r`Dans un repère orthonormé, les droites $d : (m-1)x+2y-1=0$ et $d' : (m+3)x-2y+4=0$ sont perpendiculaires pour deux valeurs de $m$. Donner la somme de ces valeurs.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Pied d'une hauteur`, prompt: r`Dans un repère orthonormé, on donne $A(0\,;\,0)$, $B(4\,;\,2)$ et $C(1\,;\,4)$. La hauteur issue de $C$ dans le triangle $ABC$ coupe la droite $(AB)$ en un point $H$. Donner l'abscisse de $H$.`, type: "numeric", answer: { type: "numeric", value: 2.4 }, difficulty: 4 },
  ],
  "2nde-droites-p6-s0": [
    { title: r`Point d'intersection`, prompt: r`L'intersection des droites $d : 2x - y + 1 = 0$ et $d' : x + y - 4 = 0$ est le point de coordonnées :`, type: "qcm", options: [r`$(1\,;\,3)$`, r`$(3\,;\,1)$`, r`$(-1\,;\,3)$`, r`$(1\,;\,-3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Abscisse d'un point d'intersection`, prompt: r`Les droites $d : y = 4x - 3$ et $d' : y = -x + 7$ se coupent en un point $M$. Quelle est l'abscisse de $M$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Nombre de points communs`, prompt: r`Deux droites $d$ et $d'$ sécantes ont-elles un unique point d'intersection ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Système associé à une intersection`, prompt: r`Soient $d : ax + by + c = 0$ et $d' : a'x + b'y + c' = 0$. Un point $M(x\,;\,y)$ appartient à la fois à $d$ et à $d'$ si et seulement si :`, type: "qcm", options: [r`$(x\,;\,y)$ vérifie la première équation seulement`, r`$ax+by+c=0$`, r`le couple $(x\,;\,y)$ vérifie les deux équations`, r`$x$ vérifie $ax+by+c=0$ et $y$ vérifie $a'x+b'y+c'=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordonnée d'une solution`, prompt: r`Le système formé par $2x - y = 1$ et $6x - 3y = 3$ a pour solutions les couples $(x\,;\,2x-1)$ avec $x$ réel. Quelle est l'ordonnée de la solution dont l'abscisse vaut $0$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Résoudre un système simple`, prompt: r`Quel est l'unique couple solution du système formé par $x + y = 5$ et $x - y = 1$ ?`, type: "qcm", options: [r`$(2\,;\,3)$`, r`$(3\,;\,2)$`, r`$(3\,;\,-2)$`, r`$(1\,;\,4)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordonnée du point d'intersection`, prompt: r`Les droites $d : y = 2x - 1$ et $d' : y = -x + 5$ se coupent en $M$. Quelle est l'ordonnée de $M$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Reconnaître des droites parallèles`, prompt: r`Les droites $d : 2x - y + 1 = 0$ et $d' : 4x - 2y - 2 = 0$ sont-elles strictement parallèles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Situations possibles`, prompt: r`Cocher toutes les situations possibles pour deux droites $d$ et $d'$ du plan.`, type: "multi", options: [r`elles sont sécantes et le système associé a une unique solution`, r`elles sont strictement parallèles et le système associé n'a aucune solution`, r`elles sont confondues et le système associé a une infinité de solutions`, r`elles sont sécantes et le système associé a exactement deux solutions`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Somme des coordonnées`, prompt: r`Les droites $d : y = 3x - 2$ et $d' : y = -x + 6$ se coupent en $M$. Calculer $x_M + y_M$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Système impossible`, prompt: r`Que peut-on dire du système formé par $2x - y = 1$ et $6x - 3y = 4$ ?`, type: "qcm", options: [r`il admet l'unique solution $(2\,;\,3)$`, r`il admet une infinité de solutions`, r`il admet pour solutions les couples $(x\,;\,2x-1)$`, r`il n'admet aucune solution car on aboutit à $0=1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme $x+y$`, prompt: r`Quelle est la somme $x+y$ de l'unique solution du système formé par $2x + 3y = 7$ et $3x - 2y = 4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Vérifier un couple solution`, prompt: r`Le couple $(2\,;\,4)$ est-il solution du système formé par $y = 3x - 2$ et $y = -x + 6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Droites confondues`, prompt: r`Pour les droites $d : 2x - y + 1 = 0$ et $d' : 4x - 2y + 2 = 0$, cocher toutes les affirmations vraies.`, type: "multi", options: [r`les deux droites sont confondues`, r`le système formé par les deux équations a une infinité de solutions`, r`les solutions sont les couples $(x\,;\,2x+1)$ avec $x$ réel`, r`le système formé par les deux équations n'a aucune solution`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $x^2+y^2$`, prompt: r`On considère l'unique solution $(x\,;\,y)$ du système formé par $x + 2y = 5$ et $3x - y = 1$. Calculer $x^2 + y^2$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Déterminer un paramètre`, prompt: r`On considère les droites $d : 2x - y + 1 = 0$ et $d_m : 4x - 2y + m = 0$, où $m$ est un réel. Pour quelle valeur de $m$ les droites $d$ et $d_m$ sont-elles confondues ?`, type: "qcm", options: [r`$m=-2$`, r`$m=0$`, r`$m=2$`, r`$m=4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Point sur une droite`, prompt: r`Quelle est la valeur de $k$ pour que le point $A(2\,;\,k)$ appartienne à la droite $d : 3x - 2y + 1 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 4 },
    { title: r`Synthèse sur les systèmes`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Deux droites confondues ont une infinité de points communs.`, r`Si le système formé par deux équations de droites n'a aucune solution, les droites sont strictement parallèles.`, r`Si deux droites sont sécantes, le système associé admet exactement deux couples solutions.`, r`Résoudre le système, c'est seulement trouver la valeur de $x$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Vérifier un point d'intersection`, prompt: r`Le point $M(2\,;\,5)$ est-il le point d'intersection des droites $d : 3x - y - 1 = 0$ et $d' : x + 2y - 12 = 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Système sans solution`, prompt: r`Que peut-on dire du système formé par $2x + y = 3$ et $4x + 2y = 5$ ?`, type: "qcm", options: [r`il admet l'unique solution $(1\,;\,1)$`, r`il n'admet aucune solution car on aboutit à $0=1$`, r`il admet une infinité de solutions`, r`il admet exactement deux solutions`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "2nde-droites-p7-s0": [
    { title: r`Résoudre par substitution`, prompt: r`Quel est l'unique couple solution du système formé par $y = 2x - 1$ et $3x + y = 9$ ?`, type: "qcm", options: [r`$(3\,;\,2)$`, r`$(2\,;\,3)$`, r`$(2\,;\,5)$`, r`$(1\,;\,1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Abscisse d'une solution`, prompt: r`Quelle est l'abscisse de la solution du système formé par $x + y = 7$ et $3x - y = 5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Isoler une inconnue`, prompt: r`Pour résoudre le système formé par $x + 2y = 5$ et $3x - y = 1$, la seconde équation donne-t-elle $y = 3x - 1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Choisir la bonne substitution`, prompt: r`Quelle est la première étape la plus simple pour résoudre par substitution le système formé par $x = 2y + 1$ et $3x + y = 17$ ?`, type: "qcm", options: [r`remplacer $x$ par $2y+1$ dans $3x+y=17$`, r`remplacer $y$ par $2x+1$ dans $3x+y=17$`, r`additionner les deux équations`, r`multiplier la première équation par $3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Substituer une valeur connue`, prompt: r`Quelle est l'ordonnée de la solution du système formé par $x = 3$ et $2x + y = 11$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Système classique`, prompt: r`Quel est l'unique couple solution du système formé par $x + 2y = 5$ et $3x - y = 1$ ?`, type: "qcm", options: [r`$(2\,;\,1)$`, r`$(1\,;\,3)$`, r`$(1\,;\,2)$`, r`$(-1\,;\,3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordonnée d'une solution`, prompt: r`Quelle est l'ordonnée de la solution du système formé par $y = 3x + 1$ et $2x + y = 11$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Vérifier un couple`, prompt: r`Le couple $(2\,;\,3)$ est-il solution du système formé par $x + y = 5$ et $2x - y = 1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Étapes de la substitution`, prompt: r`Pour résoudre par substitution le système formé par $2x + y = 8$ et $x - y = 1$, cocher toutes les étapes correctes.`, type: "multi", options: [r`isoler $y$ dans la première équation : $y = 8 - 2x$`, r`substituer dans la seconde : $x - (8 - 2x) = 1$`, r`on obtient alors $3x = 9$, donc $x = 3$`, r`on obtient alors $y = 5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calculer $x+y$`, prompt: r`Quelle est la somme $x+y$ de la solution du système formé par $2x - y = 4$ et $x + 3y = 9$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Identifier la solution`, prompt: r`Quel couple est solution du système formé par $3x + 2y = 12$ et $x + y = 5$ ?`, type: "qcm", options: [r`$(3\,;\,2)$`, r`$(1\,;\,4)$`, r`$(2\,;\,4)$`, r`$(2\,;\,3)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme des coordonnées`, prompt: r`Quelle est la somme $x+y$ de la solution du système formé par $2x + 3y = 16$ et $x - y = -2$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Isoler $y$`, prompt: r`Pour résoudre le système formé par $x + 3y = 7$ et $2x - y = 0$, peut-on isoler $y = 2x$ dans la seconde équation ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Résolution guidée`, prompt: r`Cocher toutes les étapes correctes de la résolution par substitution du système formé par $x + y = 6$ et $2x - y = 3$.`, type: "multi", options: [r`isoler $y = 6 - x$ dans la première équation`, r`substituer dans la seconde : $2x - (6 - x) = 3$`, r`on obtient $x = 3$ puis $y = 3$`, r`le couple solution est $(3\,;\,0)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Ordonnée de la solution`, prompt: r`Quelle est l'ordonnée de la solution du système formé par $4x + y = 9$ et $3x - 2y = 4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Paramètre et couple solution`, prompt: r`On considère le système formé par $2x + y = 5$ et $x + m y = 4$, où $m$ est un réel. Pour quelle valeur de $m$ le couple $(2\,;\,1)$ est-il solution ?`, type: "qcm", options: [r`$m=1$`, r`$m=2$`, r`$m=3$`, r`$m=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Calculer $x^2+y^2$`, prompt: r`On considère la solution $(x\,;\,y)$ du système formé par $3x - 2y = 7$ et $x + 4y = 7$. Calculer $x^2 + y^2$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Méthode par substitution`, prompt: r`Cocher toutes les affirmations vraies sur la résolution par substitution.`, type: "multi", options: [r`On isole une inconnue dans l'équation la plus simple.`, r`On remplace ensuite cette inconnue par son expression dans l'autre équation.`, r`Après avoir trouvé $x$, il faut obligatoirement recommencer toute la substitution pour trouver $y$.`, r`Il suffit de vérifier la solution dans une seule des deux équations.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Vérifier une solution`, prompt: r`Le couple $(2\,;\,1)$ est-il solution du système formé par $3x - y = 5$ et $x + 2y = 4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Équation obtenue après substitution`, prompt: r`On considère le système formé par $x + y = 4$ et $2x - y = 5$. Après avoir remplacé $y$ par $4 - x$ dans la seconde équation, quelle équation obtient-on ?`, type: "qcm", options: [r`$3x - 4 = 5$`, r`$x - 4 = 5$`, r`$3x + 4 = 5$`, r`$2x - 4 = 5$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "2nde-droites-p7-s1": [
    { title: r`Combinaison immédiate`, prompt: r`Quel est l'unique couple solution du système formé par $x + y = 4$ et $x - y = 2$ ?`, type: "qcm", options: [r`$(3\,;\,1)$`, r`$(1\,;\,3)$`, r`$(3\,;\,-1)$`, r`$(2\,;\,2)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Éliminer $y$ par addition`, prompt: r`Quelle est l'abscisse de la solution du système formé par $2x + 3y = 7$ et $5x - 3y = 7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Choisir les coefficients`, prompt: r`Dans le système formé par $3x + 2y = 12$ et $2x - 3y = -5$, pour éliminer $y$, multiplie-t-on la première équation par $3$ et la seconde par $2$ avant de les additionner ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Résoudre par combinaison`, prompt: r`Quel est l'unique couple solution du système formé par $2x + 5y = 9$ et $3x - 2y = 4$ ?`, type: "qcm", options: [r`$(1\,;\,2)$`, r`$(2\,;\,-1)$`, r`$(2\,;\,1)$`, r`$(1\,;\,3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $x$ après combinaison`, prompt: r`Dans le système formé par $2x + 5y = 16$ et $x - y = 1$, on multiplie la seconde équation par $5$ et on l'ajoute à la première. Quelle valeur de $x$ obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Éliminer $y$`, prompt: r`Quel est l'unique couple solution du système formé par $3x + 4y = 10$ et $2x - y = 3$ ?`, type: "qcm", options: [r`$(1\,;\,2)$`, r`$(2\,;\,1)$`, r`$(2\,;\,-1)$`, r`$(1\,;\,1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordonnée de la solution`, prompt: r`Quelle est l'ordonnée de la solution du système formé par $3x + 2y = 8$ et $2x - y = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Multiplier par zéro`, prompt: r`Peut-on multiplier une équation d'un système $(S)$ par $0$ sans changer l'ensemble de ses solutions ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Combinaisons possibles`, prompt: r`Pour éliminer une inconnue dans le système formé par $2x + 3y = 7$ et $4x - 5y = 6$, cocher toutes les combinaisons possibles.`, type: "multi", options: [r`multiplier la première par $5$ et la seconde par $3$, puis additionner`, r`multiplier la première par $2$ et la seconde par $-1$, puis additionner`, r`multiplier la première par $4$ et la seconde par $-2$, puis additionner`, r`multiplier la première par $3$ et la seconde par $2$, puis additionner`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Somme des coordonnées`, prompt: r`Quelle est la somme $x+y$ de la solution du système formé par $5x + 2y = 16$ et $3x - y = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Équation après combinaison`, prompt: r`On considère le système formé par $3x + 2y = 12$ et $2x - 3y = -5$. En multipliant la première équation par $3$ et la seconde par $2$, quelle équation obtient-on en les additionnant ?`, type: "qcm", options: [r`$5x = 7$`, r`$13x = 7$`, r`$13x = 46$`, r`$13x = 26$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer $x^2+y^2$`, prompt: r`On considère la solution $(x\,;\,y)$ du système formé par $4x + 3y = 18$ et $2x - 5y = -4$. Calculer $x^2 + y^2$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Réel non nul et solutions`, prompt: r`Multiplier une équation d'un système $(S)$ par un réel non nul modifie-t-il l'ensemble des solutions ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Justification de la méthode`, prompt: r`Cocher toutes les affirmations vraies sur la méthode par combinaison.`, type: "multi", options: [r`Multiplier une équation par un réel non nul ne modifie pas l'ensemble des solutions.`, r`Remplacer une équation par la somme de cette équation et d'un multiple non nul de l'autre est une transformation réversible.`, r`On peut multiplier une équation par $0$ pour éliminer une inconnue.`, r`Après avoir trouvé $x$, on reporte sa valeur dans l'une des équations pour trouver $y$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Ordonnée de la solution`, prompt: r`Quelle est l'ordonnée de la solution du système formé par $7x + 3y = 23$ et $2x + 5y = 19$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Système incompatible`, prompt: r`On considère le système formé par $2x + 3y = 8$ et $4x + 6y = 17$. Pourquoi la méthode par combinaison conduit-elle à une impossibilité ?`, type: "qcm", options: [r`En multipliant la première par $2$ puis en soustrayant, on obtient $0 = 1$`, r`En multipliant la première par $2$ puis en soustrayant, on obtient $0 = 0$`, r`En multipliant la première par $3$ puis en soustrayant, on obtient $0 = 1$`, r`Les deux droites sont confondues`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Infinité de solutions`, prompt: r`On considère le système formé par $2x + 3y = 7$ et $4x + k y = 14$, où $k$ est un réel. Pour quelle valeur de $k$ le système admet-il une infinité de solutions ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Étapes d'une combinaison`, prompt: r`Pour le système formé par $3x + 5y = 19$ et $2x - 3y = 0$, cocher toutes les affirmations vraies.`, type: "multi", options: [r`En multipliant la première par $3$ et la seconde par $5$, on obtient $9x+15y=57$ et $10x-15y=0$.`, r`En additionnant, on obtient $19x=57$, donc $x=3$.`, r`En reportant $x=3$ dans $2x-3y=0$, on obtient $y=2$.`, r`Le couple solution est $(2\,;\,3)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Éliminer $x$ par soustraction`, prompt: r`Dans le système formé par $2x + 3y = 7$ et $4x - y = 1$, peut-on éliminer $x$ en multipliant la première équation par $2$ puis en la soustrayant à la seconde ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Choisir la combinaison`, prompt: r`On considère le système formé par $5x + 2y = 16$ et $3x - 4y = -6$. Pour éliminer $y$ par combinaison, quelle transformation peut-on utiliser ?`, type: "qcm", options: [r`multiplier la première par $3$ et la seconde par $5$, puis additionner`, r`multiplier la première par $4$ et la seconde par $2$, puis soustraire`, r`multiplier la première par $2$ et la seconde par $1$, puis additionner`, r`multiplier la première par $2$ et la seconde par $-1$, puis additionner`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
  ],
  "2nde-droites-p7-s2": [
    { title: r`Reconnaître un système sans solution`, prompt: r`Que peut-on dire du système formé par $2x - y = 1$ et $6x - 3y = 4$ ?`, type: "qcm", options: [r`il admet l'unique solution $(2\,;\,3)$`, r`il admet une infinité de solutions`, r`il n'admet aucune solution`, r`il admet exactement deux solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Solution d'abscisse donnée`, prompt: r`Le système formé par $2x - y = 1$ et $6x - 3y = 3$ a pour solutions les couples $(x\,;\,2x-1)$. Quelle est l'ordonnée de la solution dont l'abscisse vaut $5$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Existence d'une solution`, prompt: r`Le système formé par $2x - y = 1$ et $6x - 3y = 4$ admet-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Équations proportionnelles`, prompt: r`On considère le système formé par $2x - y = 1$ et $6x - 3y = 3$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`la seconde équation est le triple de la première, donc le système a une infinité de solutions`, r`le système n'a aucune solution`, r`le système a pour unique solution $(1\,;\,1)$`, r`la seconde équation est le triple de la première, donc le système n'a aucune solution`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur obtenue après soustraction`, prompt: r`On considère le système formé par $2x - y = 1$ et $6x - 3y = 2$. Après avoir multiplié la première équation par $3$ et l'avoir soustraite à la seconde, quel nombre obtient-on à droite de l'égalité $0 = \ldots$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Ensemble des solutions`, prompt: r`Quel est l'ensemble des solutions du système formé par $2x - y = 1$ et $6x - 3y = 3$ ?`, type: "qcm", options: [r`$S=\{(2\,;\,3)\}$`, r`$S=\varnothing$`, r`$S=\{(x\,;\,2x-1) \mid x \in \mathbb{R}\}$`, r`$S=\{(x\,;\,1-2x) \mid x \in \mathbb{R}\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordonnée d'une solution`, prompt: r`Le système formé par $x + 2y = 4$ et $2x + 4y = 8$ a une infinité de solutions. Quelle est l'ordonnée de la solution dont l'abscisse vaut $2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Droites confondues`, prompt: r`Les droites d'équations $2x - y = 1$ et $6x - 3y = 3$ sont-elles confondues ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Analyse d'un système`, prompt: r`Cocher toutes les affirmations vraies sur le système formé par $2x - y = 1$ et $6x - 3y = 4$.`, type: "multi", options: [r`la seconde équation est le triple de la première sauf pour le terme constant`, r`en soustrayant $3$ fois la première à la seconde, on obtient $0=1$`, r`le système n'admet aucune solution`, r`les droites sont confondues`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Solution particulière`, prompt: r`Le système formé par $3x + y = 5$ et $6x + 2y = 10$ a une infinité de solutions. Quelle est l'ordonnée de la solution dont l'abscisse vaut $0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Paramètre et infinité de solutions`, prompt: r`On considère le système formé par $2x - y = 1$ et $6x - 3y = m$, où $m$ est un réel. Pour quelle valeur de $m$ le système admet-il une infinité de solutions ?`, type: "qcm", options: [r`$m=1$`, r`$m=3$`, r`$m=4$`, r`$m=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Déterminer $k$`, prompt: r`On considère le système formé par $x + 2y = 3$ et $3x + 6y = k$, où $k$ est un réel. Pour quelle valeur de $k$ le système admet-il une infinité de solutions ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Infinité de solutions ou non`, prompt: r`Le système formé par $x + 2y = 3$ et $3x + 6y = 10$ admet-il une infinité de solutions ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Discussion selon $k$`, prompt: r`On considère le système formé par $x + 2y = 3$ et $3x + 6y = k$, où $k$ est un réel. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`si $k=9$, les deux équations sont équivalentes`, r`si $k=9$, le système admet une infinité de solutions`, r`si $k \ne 9$, le système n'admet aucune solution`, r`si $k=10$, le système admet une unique solution`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Ordonnée d'une solution`, prompt: r`Le système formé par $4x - 2y = 6$ et $2x - y = 3$ a une infinité de solutions. Quelle est l'ordonnée de la solution dont l'abscisse vaut $4$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Paramètre et droites confondues`, prompt: r`On considère le système formé par $2x + 3y = 5$ et $4x + k y = 10$, où $k$ est un réel. Pour quelle valeur de $k$ le système admet-il une infinité de solutions ?`, type: "qcm", options: [r`$k=3$`, r`$k=4$`, r`$k=5$`, r`$k=6$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Déterminer $m$`, prompt: r`On considère le système formé par $3x - 2y = 4$ et $6x - 4y = m$, où $m$ est un réel. Pour quelle valeur de $m$ le système admet-il une infinité de solutions ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Nombre de solutions`, prompt: r`Cocher toutes les affirmations vraies sur les systèmes de deux équations linéaires à deux inconnues.`, type: "multi", options: [r`Un système peut avoir exactement deux couples solutions.`, r`Un système peut n'avoir aucune solution.`, r`Un système peut avoir une infinité de solutions.`, r`S'il a une infinité de solutions, les droites associées sont confondues.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Système proportionnel`, prompt: r`Le système formé par $3x - 2y = 4$ et $6x - 4y = 8$ admet-il une infinité de solutions ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Discussion complète`, prompt: r`On considère le système formé par $2x - 3y = 6$ et $4x + m y = 12$, où $m$ est un réel. Quelle affirmation est vraie ?`, type: "qcm", options: [r`le système admet une infinité de solutions exactement lorsque $m=-6$`, r`le système admet une infinité de solutions exactement lorsque $m=6$`, r`le système n'admet aucune solution lorsque $m=-6$`, r`le système admet une unique solution pour tout réel $m$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "2nde-droites-p8-s0": [
    { title: r`Déterminant du système $2x+3y=7$ et $5x-y=4$`, prompt: r`Quel est le déterminant $D$ du système formé des équations $2x+3y=7$ et $5x-y=4$ ?`, type: "numeric", answer: { type: "numeric", value: -17 }, difficulty: 1 },
    { title: r`Formule de $D_x$ dans un système linéaire`, prompt: r`Pour le système $ax+by=c$ et $a'x+b'y=c'$, quelle expression donne $D_x$ ?`, type: "qcm", options: [r`$cb'-c'b$`, r`$ab'-a'b$`, r`$ac'-a'c$`, r`$bc'-b'c$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de $D_x$ pour $4x-y=6$ et $2x+3y=1$`, prompt: r`Quelle est la valeur de $D_x$ pour le système formé des équations $4x-y=6$ et $2x+3y=1$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 1 },
    { title: r`Unicité quand $D \ne 0$`, prompt: r`Vrai ou faux : pour le système $ax+by=c$ et $a'x+b'y=c'$, si $D \ne 0$, alors il admet un unique couple solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Couple solution de $x+y=5$ et $x-y=1$`, prompt: r`Quel couple est solution du système formé des équations $x+y=5$ et $x-y=1$ ?`, type: "qcm", options: [r`$(2\,;\,3)$`, r`$(4\,;\,1)$`, r`$(3\,;\,2)$`, r`$(1\,;\,4)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordonnée de la solution de $4x+3y=17$ et $2x-5y=-11$`, prompt: r`Le système formé des équations $4x+3y=17$ et $2x-5y=-11$ admet un unique couple solution. Quelle est l'ordonnée $y$ de ce couple ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Valeur de $D_x$ pour $2x-5y=3$ et $4x+y=1$`, prompt: r`Quelle est la valeur de $D_x$ pour le système formé des équations $2x-5y=3$ et $4x+y=1$ ?`, type: "qcm", options: [r`$-8$`, r`$-2$`, r`$2$`, r`$8$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Déterminant non nul pour $2x-y=4$ et $x+3y=5$`, prompt: r`Vrai ou faux : le système formé des équations $2x-y=4$ et $x+3y=5$ a pour déterminant $D=7$, donc il admet un unique couple solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Paramètre $m$ annulant le déterminant`, prompt: r`Quelle valeur de $m$ annule le déterminant du système formé des équations $mx+6y=1$ et $2x+3y=4$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Systèmes de déterminant non nul`, prompt: r`Parmi les systèmes suivants, lesquels ont un déterminant $D$ non nul ?`, type: "multi", options: [r`$x+2y=3$ et $2x+4y=5$`, r`$2x-y=1$ et $x+3y=2$`, r`$3x+2y=4$ et $6x+4y=7$`, r`$x-y=2$ et $3x+2y=1$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Somme des coordonnées de la solution`, prompt: r`Quelle est la somme $x+y$ des coordonnées de l'unique solution du système formé des équations $4x+3y=9$ et $2x-5y=11$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Condition d'unicité avec le paramètre $m$`, prompt: r`Pour quelle condition sur $m$ le système formé des équations $mx+y=3$ et $4x+2y=5$ admet-il un unique couple solution ?`, type: "qcm", options: [r`$m = 2$`, r`$m \ne 2$`, r`$m \ne -2$`, r`$m = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Unicité pour $m=3$`, prompt: r`Vrai ou faux : pour $m=3$, le système formé des équations $mx+2y=5$ et $3x-4y=1$ admet un unique couple solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Abscisse imposée et paramètre $m$`, prompt: r`Le système formé des équations $2x+my=5$ et $x-2y=0$ admet un unique couple solution dont l'abscisse vaut $2$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Valeurs de $m$ annulant un déterminant`, prompt: r`Parmi les valeurs suivantes de $m$, lesquelles annulent le déterminant du système formé des équations $(m-1)x+2y=3$ et $4x+(m+1)y=1$ ?`, type: "multi", options: [r`$-3$`, r`$0$`, r`$3$`, r`$9$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Paramètre et somme des coordonnées`, prompt: r`Quelle valeur de $m$ rend la somme des coordonnées de l'unique solution du système formé des équations $mx+3y=4$ et $2x+(m-1)y=1$ égale à $\frac{5}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Expression de $x$ en fonction de $m$`, prompt: r`Pour $m \ne 1$ et $m \ne -1$, le système formé des équations $mx+y=3$ et $x+my=1$ admet un unique couple solution. Quelle est l'expression de $x$ en fonction de $m$ ?`, type: "qcm", options: [r`$\frac{3m+1}{m^2-1}$`, r`$\frac{m-3}{m^2-1}$`, r`$\frac{3m-1}{m^2-1}$`, r`$\frac{3m-1}{m^2+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Unicité pour tout $m$ sauf deux valeurs`, prompt: r`Vrai ou faux : pour tout réel $m$ distinct de $5$ et de $-1$, le système formé des équations $(m-1)x+2y=3$ et $4x+(m-3)y=1$ admet un unique couple solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Systèmes à coordonnées égales`, prompt: r`Parmi les systèmes suivants, lesquels ont un unique couple solution dont les deux coordonnées sont égales ?`, type: "multi", options: [r`$2x+3y=10$ et $3x-y=4$`, r`$4x+3y=7$ et $2x-5y=-3$`, r`$x+2y=5$ et $3x-y=1$`, r`$3x+y=8$ et $x-2y=-2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Paramètre et coordonnées opposées`, prompt: r`Le système formé des équations $(m+1)x+2y=2$ et $3x+(m-2)y=6$ admet un unique couple solution dont les coordonnées sont opposées. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "2nde-droites-p8-s1": [
    { title: r`Déterminant du système $3x-2y=4$ et $6x-4y=9$`, prompt: r`Quel est le déterminant $D$ du système formé des équations $3x-2y=4$ et $6x-4y=9$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Ensemble des solutions de $x-2y=1$ et $2x-4y=2$`, prompt: r`Quel est l'ensemble des solutions du système formé des équations $x-2y=1$ et $2x-4y=2$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$\{(t\,;\,1+2t) \mid t \in \mathbb{R}\}$`, r`$\{(1\,;\,0)\}$`, r`$\{(1+2t\,;\,t) \mid t \in \mathbb{R}\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Système avec $D=0$ et $D_x \ne 0$`, prompt: r`Vrai ou faux : si un système vérifie $D=0$ et $D_x \ne 0$, alors il n'admet aucune solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Nombre de solutions de $2x-y=3$ et $4x-2y=5$`, prompt: r`Combien de solutions le système formé des équations $2x-y=3$ et $4x-2y=5$ admet-il ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Système ayant une infinité de solutions`, prompt: r`Parmi les systèmes suivants, lequel admet une infinité de solutions ?`, type: "qcm", options: [r`$2x+y=3$ et $4x+2y=5$`, r`$3x-y=2$ et $6x-2y=4$`, r`$x+2y=1$ et $3x+6y=4$`, r`$2x-3y=1$ et $x+3y=2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Paramètre $m$ pour un système incompatible`, prompt: r`Quelle valeur de $m$ rend incompatible le système formé des équations $x+2y=3$ et $3x+my=4$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Nature du système $2x-3y=1$ et $4x-6y=2$`, prompt: r`Que peut-on dire du système formé des équations $2x-3y=1$ et $4x-6y=2$ ?`, type: "qcm", options: [r`Aucune solution`, r`Un unique couple solution`, r`Une infinité de couples solutions`, r`Exactement deux couples solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Système proportionnel quand $D=D_x=D_y=0$`, prompt: r`Vrai ou faux : si $D=D_x=D_y=0$, alors les deux équations du système sont proportionnelles et le système admet une infinité de solutions.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Paramètre $m$ pour une infinité de solutions`, prompt: r`Quelle valeur de $m$ donne une infinité de solutions au système formé des équations $2x+3y=5$ et $4x+my=10$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Systèmes incompatibles`, prompt: r`Parmi les systèmes suivants, lesquels sont incompatibles ?`, type: "multi", options: [r`$x+2y=1$ et $2x+4y=5$`, r`$3x-y=4$ et $6x-2y=8$`, r`$2x+3y=5$ et $4x+6y=7$`, r`$x-2y=3$ et $3x+y=1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Paramètre $k$ pour une infinité de solutions`, prompt: r`Pour quelle valeur de $k$ le système formé des équations $3x-2y=1$ et $6x-4y=k$ admet-il une infinité de solutions ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Conclusion quand $D=0$ et $D_x=3$`, prompt: r`Un système vérifie $D=0$ et $D_x=3$. Que peut-on conclure ?`, type: "qcm", options: [r`Le système admet un unique couple solution.`, r`Le système n'a aucune solution.`, r`Le système admet une infinité de solutions.`, r`On ne peut rien conclure sans calculer $D_y$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`$D=0$ et $D_x=0$ suffisent-ils ?`, prompt: r`Vrai ou faux : si $D=0$ et $D_x=0$, alors le système admet nécessairement une infinité de solutions.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Ordonnée pour $x=4$ sur un système indéterminé`, prompt: r`Le système formé des équations $3x+y=5$ et $6x+2y=10$ admet une infinité de solutions. Quelle est la valeur de $y$ lorsqu'une solution vérifie $x=4$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 3 },
    { title: r`Systèmes ayant une infinité de solutions`, prompt: r`Parmi les systèmes suivants, lesquels admettent une infinité de solutions ?`, type: "multi", options: [r`$2x-y=3$ et $6x-3y=9$`, r`$x+2y=4$ et $2x+4y=8$`, r`$3x+2y=1$ et $6x+4y=5$`, r`$4x-y=2$ et $8x-2y=4$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Valeur de $m$ donnant un système incompatible`, prompt: r`Quelle valeur de $m$ rend le système formé des équations $2x+my=3$ et $mx+8y=6$ incompatible ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Infinité de solutions avec un paramètre au carré`, prompt: r`Pour quelle valeur de $m$ le système formé des équations $(m-2)x+2y=1$ et $2x+(m-2)y=1$ admet-il une infinité de solutions ?`, type: "qcm", options: [r`$m=4$`, r`$m=0$`, r`$m=0$ ou $m=4$`, r`Aucune valeur`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Cas $x=1$ et $x=2$`, prompt: r`Vrai ou faux : le système formé des équations $x=1$ et $x=2$ vérifie $D=0$, $D_x=0$ et $D_y \ne 0$ ; il est donc incompatible.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Paramètre $m$ et système incompatible`, prompt: r`Parmi les valeurs suivantes de $m$, lesquelles rendent incompatible le système formé des équations $(m-3)x+4y=1$ et $4x+(m+3)y=3$ ?`, type: "multi", options: [r`$0$`, r`$-5$`, r`$5$`, r`$9$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Somme $a+b$ pour un système indéterminé`, prompt: r`Le système formé des équations $ax+2y=3$ et $4x+by=6$, où $a$ et $b$ sont réels, admet une infinité de solutions. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
  ],
  "2nde-droites-p8-s2": [
    { title: r`Points d'intersection de deux droites parallèles`, prompt: r`Combien de points d'intersection les droites d'équations $2x-3y+1=0$ et $4x-6y+5=0$ ont-elles ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Signification géométrique de $D=0$`, prompt: r`Pour le système formé par deux équations de droites, que signifie $D=0$ géométriquement ?`, type: "qcm", options: [r`Les droites sont sécantes.`, r`Les droites sont parallèles (strictement ou confondues).`, r`Les droites sont perpendiculaires.`, r`Les droites sont confondues.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Sécantes quand $D \ne 0$`, prompt: r`Vrai ou faux : pour deux droites d'équations $ax+by=c$ et $a'x+b'y=c'$, si $D \ne 0$, alors les deux droites sont sécantes en un unique point.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Abscisse du point d'intersection`, prompt: r`Quelle est l'abscisse du point d'intersection des droites d'équations $x+y=4$ et $x-y=2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Position relative avec $D=0$ et $D_x \ne 0$`, prompt: r`Deux droites ont pour équations $ax+by=c$ et $a'x+b'y=c'$, avec $D=0$ et $D_x \ne 0$. Quelle est leur position relative ?`, type: "qcm", options: [r`sécantes`, r`confondues`, r`strictement parallèles`, r`perpendiculaires`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Parallélisme avec le paramètre $m$`, prompt: r`Quelle valeur de $m$ rend les droites d'équations $2x+my=1$ et $4x+3y=5$ parallèles ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Position relative de deux droites`, prompt: r`Quelle est la position relative des droites d'équations $2x-3y+1=0$ et $4x-6y+3=0$ ?`, type: "qcm", options: [r`sécantes`, r`confondues`, r`perpendiculaires`, r`strictement parallèles`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Droites confondues quand $D=D_x=D_y=0$`, prompt: r`Vrai ou faux : pour un système formé par deux équations de droites, si $D=D_x=D_y=0$, alors les deux droites sont confondues.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Ordonnée d'un point de la droite commune`, prompt: r`Les droites d'équations $x-2y+3=0$ et $2x-4y+6=0$ sont confondues. Quelle est l'ordonnée du point de cette droite commune qui a pour abscisse $5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Vrai ou faux sur l'interprétation géométrique`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $D \ne 0$, les deux droites sont sécantes en un unique point.`, r`Si $D=0$ et $D_x \ne 0$, les deux droites sont confondues.`, r`Si $D=D_x=D_y=0$, les deux droites sont confondues.`, r`Si $D=0$, les deux droites n'ont aucun point d'intersection.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Plus grande valeur de $m$ pour des droites parallèles`, prompt: r`Quelle est la plus grande valeur de $m$ pour laquelle les droites d'équations $(m+1)x+2y-3=0$ et $4x+(m-1)y+1=0$ sont parallèles ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Paramètre $m$ pour des droites confondues`, prompt: r`Pour quelle valeur de $m$ les droites d'équations $(m+1)x+2y-3=0$ et $4x+4y-6=0$ sont-elles confondues ?`, type: "qcm", options: [r`$m=1$`, r`$m=2$`, r`$m=-1$`, r`$m=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Le cas $D=0$ impose-t-il $D_x \ne 0$ ?`, prompt: r`Vrai ou faux : si $D=0$, alors nécessairement $D_x \ne 0$ ou $D_y \ne 0$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Valeur de $m$ pour des droites strictement parallèles`, prompt: r`Quelle valeur de $m$ rend les droites d'équations $3x-2y+4=0$ et $6x+my-1=0$ strictement parallèles ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Systèmes correspondant à des droites confondues`, prompt: r`Parmi les systèmes suivants, lesquels correspondent à des droites confondues ?`, type: "multi", options: [r`$2x-y=3$ et $6x-3y=9$`, r`$x+3y=4$ et $3x+9y=12$`, r`$4x+2y=1$ et $2x+y=3$`, r`$5x-2y=7$ et $10x-4y=14$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Parallélisme strict avec le paramètre $m$`, prompt: r`Pour quelle valeur de $m$ les droites d'équations $mx+2y-4=0$ et $8x+my-8=0$ sont-elles strictement parallèles ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Valeur de $m$ donnant des droites confondues`, prompt: r`Pour quelle valeur de $m$ les droites d'équations $(m-2)x+3y-3=0$ et $7x+(m+2)y-7=0$ sont-elles confondues ?`, type: "qcm", options: [r`$m=5$`, r`$m=-5$`, r`$m=5$ ou $m=-5$`, r`$m=2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`$D=0$ implique-t-il l'absence d'intersection ?`, prompt: r`Vrai ou faux : si $D=0$, alors les deux droites sont parallèles et n'ont aucun point d'intersection.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Systèmes de droites strictement parallèles`, prompt: r`Parmi les systèmes suivants, lesquels correspondent à des droites strictement parallèles ?`, type: "multi", options: [r`$x+y=1$ et $2x+2y=2$`, r`$x-2y=1$ et $2x-4y=5$`, r`$3x+y=2$ et $6x+2y=7$`, r`$2x-3y=4$ et $4x-6y=8$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Point d'intersection et troisième droite`, prompt: r`Les droites d'équations $2x-y+3=0$ et $x+3y-2=0$ se coupent en un point $I$. Pour quelle valeur de $m$ la droite d'équation $mx+2y-3=0$ passe-t-elle par $I$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
  ],
  "2nde-droites-p9-s0": [
    { title: r`Équation d'une droite verticale`, prompt: r`Quelle est l'équation de la droite verticale passant par le point $A(3\,;\,-1)$ ?`, type: "qcm", options: [r`$x=3$`, r`$y=-1$`, r`$y=3x-1$`, r`$x=-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Pente d'une droite horizontale`, prompt: r`Quel est le coefficient directeur de la droite horizontale d'équation $y=4$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Coefficient directeur d'une verticale`, prompt: r`La droite d'équation $x=5$ possède-t-elle un coefficient directeur ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Repérer les droites verticales`, prompt: r`Lesquelles des équations suivantes décrivent une droite verticale ?`, type: "multi", options: [r`$x=2$`, r`$y=3$`, r`$2x-4=0$`, r`$y=2x+1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Pente entre deux points`, prompt: r`Donner le coefficient directeur de la droite passant par $A(1\,;\,2)$ et $B(3\,;\,8)$.`, type: "expression", answer: { type: "expression", expected: "3", variable: "x" }, difficulty: 1 },
    { title: r`Vecteur normal ou directeur`, prompt: r`Pour la droite $d : 2x-3y+1=0$, quel vecteur est un vecteur normal ?`, type: "qcm", options: [r`$(3\,;\,2)$`, r`$(2\,;\,-3)$`, r`$(-3\,;\,-2)$`, r`$(2\,;\,3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Pente négative`, prompt: r`Quel est le coefficient directeur de la droite passant par $A(2\,;\,5)$ et $B(4\,;\,1)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Critère d'orthogonalité`, prompt: r`Les droites $d : y=2x+1$ et $d' : y=-\dfrac{1}{2}x+3$ sont-elles perpendiculaires ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Vecteurs directeurs d'une droite`, prompt: r`Lesquels des vecteurs suivants sont des vecteurs directeurs de $d : 2x-3y+1=0$ ?`, type: "multi", options: [r`$(3\,;\,2)$`, r`$(-3\,;\,-2)$`, r`$(2\,;\,-3)$`, r`$(3\,;\,1)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Équation réduite par deux points`, prompt: r`Donner l'expression de $y$ en fonction de $x$ pour la droite passant par $A(0\,;\,1)$ et $B(2\,;\,5)$.`, type: "expression", answer: { type: "expression", expected: "2*x+1", variable: "x" }, difficulty: 2 },
    { title: r`Deux points de même abscisse`, prompt: r`Quelle est l'équation de la droite passant par $A(2\,;\,-1)$ et $B(2\,;\,5)$ ?`, type: "qcm", options: [r`$y=2$`, r`$y=2x-1$`, r`$x=2$`, r`$x=-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Déterminant d'un système`, prompt: r`Quel est le déterminant $D$ du système $\begin{cases} 2x+3y=7 \\ 4x-y=5 \end{cases}$ ?`, type: "numeric", answer: { type: "numeric", value: -14 }, difficulty: 3 },
    { title: r`Parallèles ou confondues`, prompt: r`Les droites $d : 2x-y+1=0$ et $d' : -4x+2y-2=0$ sont-elles strictement parallèles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Interpréter le déterminant`, prompt: r`Lesquelles des affirmations suivantes sur un système de deux équations à deux inconnues sont vraies ?`, type: "multi", options: [r`Si $D=0$, le système peut avoir une infinité de solutions.`, r`Si $D=0$, le système n'a jamais de solution.`, r`Si $D\neq 0$, le système a une unique solution.`, r`Si $D=0$ et $D_x\neq 0$, le système a une unique solution.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Pente d'une équation cartésienne`, prompt: r`Quel est le coefficient directeur de la droite d'équation $2x-3y+1=0$ ?`, type: "expression", answer: { type: "expression", expected: "2/3", variable: "x" }, difficulty: 3 },
    { title: r`Résolution par les formules de Cramer`, prompt: r`Quel couple $(x\,;\,y)$ est solution du système $\begin{cases} 2x+3y=8 \\ 5x-y=3 \end{cases}$ ?`, type: "qcm", options: [r`$(1\,;\,2)$`, r`$(2\,;\,1)$`, r`$(-1\,;\,2)$`, r`$(1\,;\,-2)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Calcul de $D_x$`, prompt: r`Quel est le nombre $D_x$ du système $\begin{cases} 3x-y=5 \\ x+2y=4 \end{cases}$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Vérifier un couple solution`, prompt: r`Le couple $(1\,;\,2)$ vérifie-t-il les deux équations $2x+3y=8$ et $5x-y=3$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître le cas $b=0$`, prompt: r`Lesquelles des équations suivantes décrivent une droite verticale ?`, type: "multi", options: [r`$3x+2=0$`, r`$2y+3=0$`, r`$-5x=0$`, r`$x-4y=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Parallélisme strict et paramètre`, prompt: r`Pour quelle valeur de $m$ les droites $(m-1)x+3y-2=0$ et $2x+3y+1=0$ sont-elles strictement parallèles ?`, type: "expression", answer: { type: "expression", expected: "3", variable: "x" }, difficulty: 4 },
  ],
  "2nde-droites-p10-s0": [
    { title: r`Équation par point et vecteur directeur`, prompt: r`Quelle est une équation cartésienne de la droite passant par $A(1\,;\,2)$ et de vecteur directeur $\vec u(3\,;\,-1)$ ?`, type: "qcm", options: [r`$3x-y-1=0$`, r`$x+3y-7=0$`, r`$x-3y+5=0$`, r`$3x+y-5=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Terme constant de l'équation`, prompt: r`La droite passant par $A(2\,;\,3)$ et de vecteur directeur $\vec u(1\,;\,2)$ a pour équation $-2x+y+c=0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Vérifier une équation`, prompt: r`La droite passant par $O(0\,;\,0)$ et de vecteur directeur $\vec u(1\,;\,1)$ a-t-elle pour équation $y=x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Points d'une droite donnée`, prompt: r`Lesquels des points suivants appartiennent à la droite passant par $A(1\,;\,1)$ et de vecteur directeur $\vec u(2\,;\,1)$ ?`, type: "multi", options: [r`$M_1(1\,;\,1)$`, r`$M_2(3\,;\,2)$`, r`$M_3(0\,;\,1)$`, r`$M_4(-1\,;\,0)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Coefficient directeur`, prompt: r`Quel est le coefficient directeur de la droite passant par $A(-1\,;\,2)$ et de vecteur directeur $\vec u(2\,;\,3)$ ?`, type: "expression", answer: { type: "expression", expected: "3/2", variable: "x" }, difficulty: 1 },
    { title: r`Vecteur directeur vertical`, prompt: r`Quelle est l'équation de la droite passant par $A(4\,;\,-2)$ et de vecteur directeur $\vec u(0\,;\,1)$ ?`, type: "qcm", options: [r`$y=-1$`, r`$y=4$`, r`$x=4$`, r`$x=-2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vecteur directeur horizontal`, prompt: r`La droite passant par $A(-2\,;\,5)$ et de vecteur directeur $\vec u(1\,;\,0)$ a pour équation $y=5$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Appartenance d'un point`, prompt: r`Le point $M(0\,;\,7)$ appartient-il à la droite passant par $A(2\,;\,3)$ et de vecteur directeur $\vec u(1\,;\,-2)$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Vecteurs directeurs d'une droite`, prompt: r`Lesquels des vecteurs suivants sont des vecteurs directeurs de la droite $d : -3x+2y+5=0$ ?`, type: "multi", options: [r`$(2\,;\,3)$`, r`$(-2\,;\,-3)$`, r`$(3\,;\,2)$`, r`$(-4\,;\,-6)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Pente d'une droite`, prompt: r`Quel est le coefficient directeur de la droite passant par $A(3\,;\,-1)$ et de vecteur directeur $\vec u(-2\,;\,5)$ ?`, type: "expression", answer: { type: "expression", expected: "-5/2", variable: "x" }, difficulty: 2 },
    { title: r`Exemple du cours`, prompt: r`Quelle est l'équation cartésienne de la droite passant par $A(2\,;\,-1)$ et de vecteur directeur $\vec u(-1\,;\,3)$ ?`, type: "qcm", options: [r`$x+3y-5=0$`, r`$3x-y-7=0$`, r`$x-3y+5=0$`, r`$3x+y-5=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Paramètre et point imposé`, prompt: r`Pour quelle valeur de $m$ la droite passant par $A(1\,;\,2)$ et de vecteur directeur $\vec u(m\,;\,3)$ contient-elle le point $M(4\,;\,5)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Reconnaître une droite verticale`, prompt: r`La droite passant par $A(1\,;\,0)$ et de vecteur directeur $\vec u(0\,;\,2)$ est-elle verticale ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Équations équivalentes d'une même droite`, prompt: r`Lesquelles des équations suivantes décrivent la droite passant par $A(1\,;\,-1)$ et de vecteur directeur $\vec u(3\,;\,1)$ ?`, type: "multi", options: [r`$x-3y-4=0$`, r`$-x+3y+4=0$`, r`$3x-y-4=0$`, r`$2x-6y+8=0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Déterminer un paramètre`, prompt: r`Pour quelle valeur de $m$ la droite passant par $A(2\,;\,1)$ et de vecteur directeur $\vec u(1\,;\,m)$ passe-t-elle par $B(5\,;\,7)$ ?`, type: "expression", answer: { type: "expression", expected: "2", variable: "x" }, difficulty: 3 },
    { title: r`Vecteur directeur imposé`, prompt: r`La droite $d$ a pour équation $(m+1)x+(m-2)y+3=0$. Pour quelle valeur de $m$ le vecteur $\vec u(1\,;\,1)$ est-il un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$m=\dfrac{1}{2}$`, r`$m=-\dfrac{1}{2}$`, r`$m=2$`, r`$m=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Alignement et paramètre`, prompt: r`Pour quelle valeur de $m$ la droite passant par $A(1\,;\,2)$ et de vecteur directeur $\vec u(m+1\,;\,m)$ passe-t-elle par $B(4\,;\,8)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Deux droites strictement parallèles`, prompt: r`Les droites $d_1$ (passant par $A(1\,;\,2)$, de vecteur directeur $(2\,;\,-1)$) et $d_2$ (passant par $B(0\,;\,3)$, de vecteur directeur $(-4\,;\,2)$) sont-elles strictement parallèles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Repérer les bonnes équations`, prompt: r`Lesquelles des équations suivantes sont une équation cartésienne de la droite passant par $A(-1\,;\,2)$ et de vecteur directeur $\vec u(2\,;\,-2)$ ?`, type: "multi", options: [r`$x+y-1=0$`, r`$2x+2y-2=0$`, r`$x-y+3=0$`, r`$-x-y+1=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Parallélisme avec paramètre`, prompt: r`Soient $A(1\,;\,2)$ et $B(3\,;\,-2)$. Pour quelle valeur de $m$ la droite passant par $A$ et de vecteur directeur $\vec u(m\,;\,2m-1)$ est-elle parallèle à la droite $(AB)$ ?`, type: "expression", answer: { type: "expression", expected: "1/4", variable: "x" }, difficulty: 4 },
  ],
  "2nde-droites-p10-s1": [
    { title: r`Reconnaître une même droite`, prompt: r`Laquelle des équations suivantes décrit la même droite que $2x-3y+1=0$ ?`, type: "qcm", options: [r`$4x-6y+1=0$`, r`$4x-6y+2=0$`, r`$2x+3y+1=0$`, r`$-2x-3y+1=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Terme constant manquant`, prompt: r`Pour quelle valeur de $c$ les équations $3x-2y+1=0$ et $6x-4y+c=0$ décrivent-elles la même droite ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Triplets proportionnels`, prompt: r`Les triplets $(2\,;\,-3\,;\,1)$ et $(4\,;\,-6\,;\,2)$ sont-ils proportionnels ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Équations équivalentes`, prompt: r`Lesquelles des équations suivantes décrivent la même droite que $x+2y-3=0$ ?`, type: "multi", options: [r`$2x+4y-6=0$`, r`$-x-2y+3=0$`, r`$3x+6y-3=0$`, r`$x-2y+3=0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Rapport de proportionnalité`, prompt: r`Quel est le rapport $\mu$ tel que $(a'\,;\,b'\,;\,c')=\mu(a\,;\,b\,;\,c)$ pour $2x-y+5=0$ et $-6x+3y-15=0$ ?`, type: "expression", answer: { type: "expression", expected: "-3", variable: "x" }, difficulty: 1 },
    { title: r`Triplet qui n'est pas une droite`, prompt: r`Lequel des triplets $(a\,;\,b\,;\,c)$ suivants ne définit pas une droite ?`, type: "qcm", options: [r`$(1\,;\,0\,;\,2)$`, r`$(0\,;\,1\,;\,-4)$`, r`$(0\,;\,0\,;\,1)$`, r`$(2\,;\,-3\,;\,5)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Multiplier une équation`, prompt: r`On multiplie l'équation $2x+5y-3=0$ par $4$. Quelle est la valeur du coefficient de $y$ dans la nouvelle équation ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Même droite ou non`, prompt: r`Les équations $2x+y-1=0$ et $4x+2y-3=0$ décrivent-elles la même droite ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Triplets proportionnels à un triplet donné`, prompt: r`Lesquels des triplets suivants sont proportionnels à $(2\,;\,-1\,;\,3)$ ?`, type: "multi", options: [r`$(4\,;\,-2\,;\,6)$`, r`$(-2\,;\,1\,;\,-3)$`, r`$(6\,;\,-3\,;\,8)$`, r`$(1\,;\,-\dfrac{1}{2}\,;\,\dfrac{3}{2})$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Coefficient à retrouver`, prompt: r`Pour quelle valeur de $a'$ les équations $2x-5y+1=0$ et $a'x+5y-1=0$ décrivent-elles la même droite ?`, type: "expression", answer: { type: "expression", expected: "-2", variable: "x" }, difficulty: 2 },
    { title: r`Deux paramètres à accorder`, prompt: r`Quel couple $(m\,;\,c)$ rend les équations $(m-1)x+3y-2=0$ et $2x+6y+c=0$ équivalentes ?`, type: "qcm", options: [r`$(1\,;\,-2)$`, r`$(3\,;\,-6)$`, r`$(2\,;\,4)$`, r`$(2\,;\,-4)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Terme constant après proportionnalité`, prompt: r`La droite $d$ a pour équation $5x-2y+7=0$. La droite $d'$ a pour équation $15x-6y+c=0$. Si $d=d'$, quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 3 },
    { title: r`Proportionnalité négative`, prompt: r`Les triplets $(1\,;\,2\,;\,3)$ et $(-2\,;\,-4\,;\,-6)$ sont-ils proportionnels ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Propriétés de l'unicité`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour deux équations cartésiennes $ax+by+c=0$ et $a'x+b'y+c'=0$ décrivant la même droite ?`, type: "multi", options: [r`Les triplets $(a\,;\,b\,;\,c)$ et $(a'\,;\,b'\,;\,c')$ sont proportionnels.`, r`Les couples $(a\,;\,b)$ et $(a'\,;\,b')$ sont non nuls.`, r`Si $(a'\,;\,b'\,;\,c')=\mu(a\,;\,b\,;\,c)$, alors $c'=\mu c$.`, r`Si $a=a'$ et $b=b'$, alors forcément $c'\neq c$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Terme constant d'une équation proportionnelle`, prompt: r`Pour quelle valeur de $c$ les équations $3x-4y+2=0$ et $-9x+12y+c=0$ décrivent-elles la même droite ?`, type: "expression", answer: { type: "expression", expected: "-6", variable: "x" }, difficulty: 3 },
    { title: r`Quand la droite n'existe pas`, prompt: r`Pour quelle valeur de $m$ l'équation $(m+1)x+(2m-1)y+3=0$ ne définit-elle pas une droite ?`, type: "qcm", options: [r`Aucune valeur de $m$`, r`$m=-1$`, r`$m=\dfrac{1}{2}$`, r`$m=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Normale imposée et point imposé`, prompt: r`Pour quelle valeur de $m$ la droite $(m-2)x+(m+1)y-24=0$ passe-t-elle par $A(1\,;\,2)$ avec un vecteur normal colinéaire à $(2\,;\,3)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Mêmes coefficients`, prompt: r`Si deux équations $ax+by+c=0$ et $a'x+b'y+c'=0$ décrivent la même droite, a-t-on nécessairement $a=a'$, $b=b'$ et $c=c'$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Triplets décrivant une droite donnée`, prompt: r`Lesquels des triplets suivants décrivent la droite d'équation $2x-y+3=0$ ?`, type: "multi", options: [r`$(2\,;\,-1\,;\,3)$`, r`$(-4\,;\,2\,;\,-6)$`, r`$(4\,;\,-2\,;\,5)$`, r`$(1\,;\,-\dfrac{1}{2}\,;\,\dfrac{3}{2})$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Famille et proportionnalité`, prompt: r`Pour quelle valeur de $m$ l'équation $(m^2-1)x+(m-1)y-3(m-1)=0$ décrit-elle la même droite que $2x-y+3=0$ ?`, type: "expression", answer: { type: "expression", expected: "-3", variable: "x" }, difficulty: 4 },
  ],
  "2nde-droites-p10-s2": [
    { title: r`Produit scalaire de deux vecteurs`, prompt: r`Dans un repère orthonormé, quel est le produit scalaire $\vec u\cdot\vec v$ pour $\vec u(2\,;\,-3)$ et $\vec v(4\,;\,1)$ ?`, type: "qcm", options: [r`$5$`, r`$11$`, r`$-5$`, r`$-11$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul d'un produit scalaire`, prompt: r`Quel est le produit scalaire $\vec u\cdot\vec v$ pour $\vec u(3\,;\,2)$ et $\vec v(1\,;\,-4)$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Vecteurs orthogonaux`, prompt: r`Les vecteurs $\vec u(1\,;\,2)$ et $\vec v(2\,;\,-1)$ sont-ils orthogonaux ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Repérer des couples orthogonaux`, prompt: r`Lesquels des couples de vecteurs suivants sont formés de vecteurs orthogonaux ?`, type: "multi", options: [r`$\vec u(1\,;\,2)$ et $\vec v(2\,;\,-1)$`, r`$\vec u(3\,;\,1)$ et $\vec v(-1\,;\,3)$`, r`$\vec u(2\,;\,0)$ et $\vec v(0\,;\,-5)$`, r`$\vec u(1\,;\,1)$ et $\vec v(1\,;\,0)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Produit scalaire à calculer`, prompt: r`Donner la valeur du produit scalaire $\vec u\cdot\vec v$ pour $\vec u(2\,;\,-1)$ et $\vec v(3\,;\,4)$.`, type: "expression", answer: { type: "expression", expected: "2", variable: "x" }, difficulty: 1 },
    { title: r`Orthogonalité de deux droites`, prompt: r`Que peut-on dire des droites $d : 2x-3y+1=0$ et $d' : 3x+2y-5=0$ ?`, type: "qcm", options: [r`Elles sont sécantes mais non perpendiculaires.`, r`Elles sont perpendiculaires.`, r`Elles sont strictement parallèles.`, r`Elles sont confondues.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Paramètre et orthogonalité`, prompt: r`Pour quelle valeur de $m$ les vecteurs $\vec u(2\,;\,3)$ et $\vec v(m\,;\,-4)$ sont-ils orthogonaux ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Orthogonalité et parallélisme`, prompt: r`Les droites $d : y=3x+1$ et $d' : y=3x-2$ sont-elles perpendiculaires ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Droites perpendiculaires à une droite donnée`, prompt: r`Lesquelles des droites suivantes sont perpendiculaires à $d : 2x+y-1=0$ ?`, type: "multi", options: [r`$x-2y+3=0$`, r`$2x-y+5=0$`, r`$x-2y=0$`, r`$-x+2y-4=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Normales orthogonales`, prompt: r`Pour quelle valeur de $m$ les droites $mx+2y-1=0$ et $3x-y+4=0$ sont-elles perpendiculaires ?`, type: "expression", answer: { type: "expression", expected: "2/3", variable: "x" }, difficulty: 2 },
    { title: r`Produit scalaire et orthogonalité`, prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$, $B(4\,;\,6)$, $C(0\,;\,1)$ et $D(2\,;\,-5)$. Que peut-on dire des droites $(AB)$ et $(CD)$ ?`, type: "qcm", options: [r`$\overrightarrow{AB}\cdot\overrightarrow{CD}=30$`, r`Les droites $(AB)$ et $(CD)$ sont perpendiculaires.`, r`$\overrightarrow{AB}\cdot\overrightarrow{CD}=-18$ et les droites $(AB)$ et $(CD)$ ne sont pas perpendiculaires.`, r`Les droites $(AB)$ et $(CD)$ sont parallèles.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre pour un angle droit`, prompt: r`Dans un repère orthonormé, $A(1\,;\,2)$, $B(4\,;\,0)$, $C(0\,;\,1)$ et $D(m\,;\,m)$. Pour quelle valeur de $m$ les droites $(AB)$ et $(CD)$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Triangle rectangle`, prompt: r`Dans un repère orthonormé, $A(1\,;\,1)$, $B(2\,;\,3)$ et $C(4\,;\,2)$. Le triangle $ABC$ est-il rectangle en $B$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Repérer les perpendiculaires`, prompt: r`Lesquelles des droites suivantes sont perpendiculaires à $d : 3x-4y+2=0$ ?`, type: "multi", options: [r`$4x+3y-1=0$`, r`$4x-3y+1=0$`, r`$-8x-6y+5=0$`, r`$3x+4y-7=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Produit scalaire en un sommet`, prompt: r`Dans un repère orthonormé, $A(1\,;\,2)$, $B(3\,;\,-1)$ et $C(0\,;\,4)$. Donner la valeur de $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, type: "expression", answer: { type: "expression", expected: "-8", variable: "x" }, difficulty: 3 },
    { title: r`Orthogonalité avec paramètre`, prompt: r`Pour quelle valeur de $m$ les droites $d_m : (m-1)x+(m+2)y-3=0$ et $d' : 2x-3y+1=0$ sont-elles perpendiculaires ?`, type: "qcm", options: [r`$m=8$`, r`$m=-2$`, r`$m=2$`, r`$m=-8$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Vecteur orthogonal à une droite`, prompt: r`Dans un repère orthonormé, $A(1\,;\,2)$ et $B(4\,;\,5)$. Pour quelle valeur de $m$ le vecteur $\vec u(m\,;\,m+2)$ est-il orthogonal à $\overrightarrow{AB}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Nature d'un triangle`, prompt: r`Dans un repère orthonormé, $A(1\,;\,2)$, $B(3\,;\,4)$ et $C(5\,;\,0)$. Le triangle $ABC$ est-il rectangle en $B$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Propriétés du produit scalaire`, prompt: r`Pour $\vec u(2\,;\,-1)$ et $\vec v(1\,;\,3)$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\vec u\cdot\vec v=-1$`, r`$\vec u\cdot(\vec u+\vec v)=4$`, r`Les vecteurs $\vec u+\vec v$ et $\vec u$ sont orthogonaux.`, r`$\vec u\cdot\vec u=5$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Triangle rectangle en $A$`, prompt: r`Dans un repère orthonormé, $A(1\,;\,2)$, $B(4\,;\,0)$ et $C(m\,;\,1)$. Pour quelle valeur de $m$ le triangle $ABC$ est-il rectangle en $A$ ?`, type: "expression", answer: { type: "expression", expected: "1/3", variable: "x" }, difficulty: 4 },
  ],
  "2nde-droites-p10-s3": [
    { title: r`Déterminant d'un système`, prompt: r`Quel est le déterminant $D$ du système $\begin{cases} 2x+3y=5 \\ x-4y=2 \end{cases}$ ?`, type: "qcm", options: [r`$11$`, r`$-11$`, r`$-5$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Déterminant à calculer`, prompt: r`Quel est le déterminant $D$ du système $\begin{cases} 3x-y=4 \\ 2x+5y=1 \end{cases}$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 1 },
    { title: r`Déterminant nul et parallélisme`, prompt: r`Les droites $2x-y+1=0$ et $4x-2y+5=0$ sont-elles strictement parallèles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Repérer les déterminants non nuls`, prompt: r`Lesquels des systèmes suivants ont un déterminant $D$ non nul ?`, type: "multi", options: [r`$\begin{cases} 2x+y=1 \\ x-y=3 \end{cases}$`, r`$\begin{cases} x+2y=4 \\ 2x+4y=1 \end{cases}$`, r`$\begin{cases} 3x-2y=5 \\ 6x-4y=1 \end{cases}$`, r`$\begin{cases} x+y=2 \\ 2x+3y=1 \end{cases}$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 1 },
    { title: r`Calcul de $D_x$`, prompt: r`Donner la valeur de $D_x$ pour le système $\begin{cases} 2x+y=5 \\ x-3y=1 \end{cases}$.`, type: "expression", answer: { type: "expression", expected: "-16", variable: "x" }, difficulty: 1 },
    { title: r`Système à infinité de solutions`, prompt: r`Que peut-on dire du système $\begin{cases} x+2y=3 \\ 2x+4y=6 \end{cases}$ ?`, type: "qcm", options: [r`Il a une infinité de solutions.`, r`Il a une unique solution.`, r`Il n'a aucune solution.`, r`Il a exactement deux solutions.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre de solutions`, prompt: r`Combien de solutions le système $\begin{cases} 2x-y=1 \\ 4x-2y=5 \end{cases}$ admet-il ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Conséquence de $D=0$`, prompt: r`Si $D=0$, le système a-t-il toujours une infinité de solutions ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Analyser un système incompatible`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour le système $\begin{cases} 2x+y=1 \\ 4x+2y=3 \end{cases}$ ?`, type: "multi", options: [r`$D=0$`, r`$D_x\neq 0$`, r`Le système n'a aucune solution.`, r`Le système a une unique solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résoudre un système simple`, prompt: r`Résoudre le système $\begin{cases} x+y=5 \\ x-y=1 \end{cases}$. Donner la valeur de $x$.`, type: "expression", answer: { type: "expression", expected: "3", variable: "x" }, difficulty: 2 },
    { title: r`Infinité de solutions et paramètre`, prompt: r`Pour quelle valeur de $m$ le système $\begin{cases} mx+y=1 \\ 4x+my=2 \end{cases}$ admet-il une infinité de solutions ?`, type: "qcm", options: [r`$m=-2$`, r`$m=0$`, r`$m=2$`, r`$m=4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre et infinité de solutions`, prompt: r`Pour quelle valeur de $m$ le système $\begin{cases} x+my=2 \\ mx+4y=4 \end{cases}$ admet-il une infinité de solutions ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Système incompatible`, prompt: r`Le système $\begin{cases} 3x+2y=1 \\ 6x+4y=3 \end{cases}$ admet-il une solution ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Discussion complète d'un système`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour le système $\begin{cases} mx+y=1 \\ 4x+my=2 \end{cases}$ ?`, type: "multi", options: [r`Si $m=2$, le système a une infinité de solutions.`, r`Si $m=-2$, le système n'a aucune solution.`, r`Si $m\neq 2$ et $m\neq -2$, le système a une unique solution $\left(\dfrac{1}{m+2}\,;\,\dfrac{2}{m+2}\right)$.`, r`Si $m=0$, le système n'a aucune solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résolution par substitution`, prompt: r`Résoudre le système $\begin{cases} 2x+3y=12 \\ x-y=1 \end{cases}$. Donner la valeur de $y$.`, type: "expression", answer: { type: "expression", expected: "2", variable: "x" }, difficulty: 3 },
    { title: r`Condition de solution unique`, prompt: r`Pour quelles valeurs de $m$ le système $\begin{cases} mx+2y=1 \\ 2x+my=2 \end{cases}$ admet-il une unique solution ?`, type: "qcm", options: [r`$m\neq 2$`, r`$m\neq -2$`, r`Pour tout $m$`, r`$m\neq 2$ et $m\neq -2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Incompatibilité et paramètre`, prompt: r`Pour quelle valeur de $m$ le système $\begin{cases} (m-2)x+(m+1)y=3 \\ 2x+3y=4 \end{cases}$ est-il incompatible ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Déterminant nul et $D_x$`, prompt: r`Dans un système de deux équations à deux inconnues, si $D=0$ et $D_x\neq 0$, le système admet-il une solution unique ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Repérer les valeurs donnant une solution unique`, prompt: r`Pour quelles valeurs de $m$ le système $\begin{cases} (m-1)x+(m+2)y=1 \\ 2x+(m+2)y=3 \end{cases}$ admet-il une solution unique ?`, type: "multi", options: [r`$m=0$`, r`$m=2$`, r`$m=3$`, r`$m=-2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Infinité de solutions et paramètre`, prompt: r`Pour quelle valeur de $m$ le système $\begin{cases} (m+1)x+(m-1)y=2 \\ (m-1)x+(m+1)y=-2 \end{cases}$ admet-il une infinité de solutions ?`, type: "expression", answer: { type: "expression", expected: "0", variable: "x" }, difficulty: 4 },
  ],
  "2nde-droites-p10-s4": [
    { title: r`Trois points alignés`, prompt: r`Dans un repère orthonormé, que peut-on dire des points $A(1\,;\,2)$, $B(3\,;\,6)$ et $C(4\,;\,8)$ ?`, type: "qcm", options: [r`Les trois points sont alignés.`, r`Les trois points forment un triangle rectangle.`, r`$B$ est le milieu du segment $[AC]$.`, r`Les droites $(AB)$ et $(AC)$ sont perpendiculaires.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul d'un déterminant`, prompt: r`Quel est le déterminant $\det(\overrightarrow{AB},\overrightarrow{AC})$ pour $A(0\,;\,0)$, $B(2\,;\,3)$ et $C(4\,;\,7)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Alignement ou non`, prompt: r`Les points $A(1\,;\,1)$, $B(2\,;\,3)$ et $C(3\,;\,5)$ sont-ils alignés ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Points alignés avec $A$ et $B$`, prompt: r`Lesquels des points suivants sont alignés avec $A(1\,;\,2)$ et $B(3\,;\,4)$ ?`, type: "multi", options: [r`$C_1(0\,;\,1)$`, r`$C_2(2\,;\,5)$`, r`$C_3(4\,;\,5)$`, r`$C_4(-1\,;\,0)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Pente de la droite $(AB)$`, prompt: r`Les points $A(1\,;\,2)$, $B(3\,;\,8)$ et $C(0\,;\,-1)$ sont alignés. Donner le coefficient directeur de la droite $(AB)$.`, type: "expression", answer: { type: "expression", expected: "3", variable: "x" }, difficulty: 1 },
    { title: r`Tester l'alignement`, prompt: r`Dans un repère orthonormé, $A(1\,;\,2)$, $B(2\,;\,4)$ et $C(3\,;\,7)$. Que peut-on dire de ces trois points ?`, type: "qcm", options: [r`Ils sont alignés.`, r`Ils ne sont pas alignés.`, r`Les droites $(AB)$ et $(AC)$ sont perpendiculaires.`, r`$C$ est le milieu de $[AB]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Paramètre d'alignement`, prompt: r`Pour quelle valeur de $k$ les points $A(1\,;\,2)$, $B(4\,;\,5)$ et $C(k\,;\,8)$ sont-ils alignés ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Point fixe d'une famille`, prompt: r`Le point $P(1\,;\,-1)$ appartient-il à toutes les droites $d_m : (m-1)x+(m+2)y+3=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés d'une famille de droites`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour la famille $d_m : (m-1)x+(m+2)y+3=0$ ?`, type: "multi", options: [r`Toutes les droites $d_m$ passent par $(1\,;\,-1)$.`, r`Pour tout réel $m$, le couple $(m-1\,;\,m+2)$ n'est pas nul.`, r`La droite $x+y=0$ appartient à la famille.`, r`Il existe $m$ tel que $d_m$ soit horizontale.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Famille et droite horizontale`, prompt: r`Pour quelle valeur de $m$ la droite $d_m : (m-1)x+(m+2)y+3=0$ est-elle horizontale ?`, type: "expression", answer: { type: "expression", expected: "1", variable: "x" }, difficulty: 2 },
    { title: r`Alignement et paramètre`, prompt: r`Pour quelle valeur de $m$ les points $A(1\,;\,2)$, $B(3\,;\,m)$ et $C(4\,;\,5)$ sont-ils alignés ?`, type: "qcm", options: [r`$m=3$`, r`$m=5$`, r`$m=4$`, r`$m=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Alignement avec paramètre`, prompt: r`Pour quelle valeur de $m$ les points $A(1\,;\,0)$, $B(m\,;\,1)$ et $C(m+2\,;\,3)$ sont-ils alignés ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`La droite $x+y=0$ dans la famille`, prompt: r`La droite $x+y=0$ appartient-elle à la famille $d_m : (m-1)x+(m+2)y+3=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Points alignés sur une droite donnée`, prompt: r`Lesquels des points suivants sont alignés avec $A(1\,;\,2)$ et $B(4\,;\,8)$ ?`, type: "multi", options: [r`$C_1(0\,;\,0)$`, r`$C_2(2\,;\,5)$`, r`$C_3(3\,;\,6)$`, r`$C_4(-1\,;\,-2)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Famille et point imposé`, prompt: r`Pour quelle valeur de $m$ la droite $d_m : (m-1)x+(m+2)y+3=0$ passe-t-elle par $A(2\,;\,1)$ ?`, type: "expression", answer: { type: "expression", expected: "-1", variable: "x" }, difficulty: 3 },
    { title: r`Droite exclue de la famille`, prompt: r`La famille $d_m : (m-1)x+(m+2)y+3=0$ passe par un point fixe $P$. Laquelle des droites suivantes, passant par $P$, n'appartient pas à la famille ?`, type: "qcm", options: [r`$x=1$`, r`$y=-1$`, r`$-x+2y+3=0$`, r`$x+y=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Orthogonalité dans une famille`, prompt: r`Pour quelle valeur de $m$ la droite $d_m : (m-1)x+(m+2)y+3=0$ est-elle perpendiculaire à la droite $\Delta : x+2y=0$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Unicité du point fixe`, prompt: r`Le point $P(1\,;\,-1)$ est-il l'unique point commun à toutes les droites $d_m : (m-1)x+(m+2)y+3=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître les droites d'une famille`, prompt: r`Lesquelles des droites suivantes appartiennent à la famille $d_m : (m-1)x+(m+2)y+3=0$ ?`, type: "multi", options: [r`$2x+5y+3=0$`, r`$-x+2y+3=0$`, r`$3x+5y+3=0$`, r`$x-y+3=0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Pente imposée dans une famille`, prompt: r`Pour quelle valeur de $m$ la droite $d_m : (m-1)x+(m+2)y+3=0$ a-t-elle pour coefficient directeur $-2$ ?`, type: "expression", answer: { type: "expression", expected: "-5", variable: "x" }, difficulty: 4 },
  ],
  "2nde-droites-p11-s0": [
    { title: r`Droite verticale ou non verticale`, prompt: r`Parmi les affirmations suivantes, laquelle décrit correctement la droite d'équation $x = 4$ ?`, type: "qcm", options: [r`C'est une droite verticale, sans coefficient directeur.`, r`C'est une droite horizontale, de coefficient directeur $0$.`, r`C'est une droite de coefficient directeur $4$.`, r`C'est une droite de coefficient directeur $-4$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine d'une droite`, prompt: r`La droite $d$ a pour équation $y = 5x - 7$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Coefficient directeur et équation cartésienne`, prompt: r`Quel est le coefficient directeur de la droite d'équation $3x + 2y - 5 = 0$ ?`, type: "qcm", options: [r`$\frac{3}{2}$`, r`$-\frac{3}{2}$`, r`$-3$`, r`$\frac{2}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine depuis une équation cartésienne`, prompt: r`La droite $d$ a pour équation $5x - 2y + 8 = 0$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Reconnaître une droite verticale`, prompt: r`Parmi les équations suivantes, lesquelles représentent une droite verticale ?`, type: "multi", options: [r`$x = 3$`, r`$y = 3$`, r`$x = -1$`, r`$y = 2x$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Équation d'une droite par deux points`, prompt: r`Quelle est l'équation de la droite passant par $A(1\,;\,2)$ et $B(3\,;\,6)$ ?`, type: "qcm", options: [r`$y = 2x$`, r`$y = 2x + 1$`, r`$y = 3x - 1$`, r`$y = x + 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Coefficient directeur par deux points`, prompt: r`Quel est le coefficient directeur de la droite passant par $A(-2\,;\,5)$ et $B(1\,;\,-1)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Lire coefficient directeur et ordonnée à l'origine`, prompt: r`La droite $d$ a pour équation $2x - 3y + 6 = 0$. Quels sont son coefficient directeur et son ordonnée à l'origine ?`, type: "qcm", options: [r`$m = \frac{2}{3}$ et $p = -2$`, r`$m = -\frac{2}{3}$ et $p = 2$`, r`$m = \frac{2}{3}$ et $p = 2$`, r`$m = \frac{2}{3}$ et $p = 6$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine connaissant le coefficient directeur`, prompt: r`Quelle est l'ordonnée à l'origine de la droite passant par $A(2\,;\,3)$ et de coefficient directeur $-4$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Affirmations sur les équations de droites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x = 5$ n'a pas de coefficient directeur.`, r`Toute droite du plan a une équation de la forme $y = mx + p$.`, r`La droite d'équation $y = 7$ est horizontale.`, r`La droite d'équation $x = 5$ passe par le point $(0\,;\,5)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine d'une droite en écriture générale`, prompt: r`La droite $d$ a pour équation $4x + 2y - 6 = 0$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Équation cartésienne par un point et un vecteur directeur`, prompt: r`Quelle est une équation cartésienne de la droite passant par $A(1\,;\,3)$ et de vecteur directeur $\vec{u}(2\,;\,-1)$ ?`, type: "qcm", options: [r`$x + 2y - 7 = 0$`, r`$x - 2y + 5 = 0$`, r`$2x + y - 5 = 0$`, r`$2x - y + 1 = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Droite verticale passant par deux points`, prompt: r`Quelle est l'équation de la droite passant par $A(2\,;\,-1)$ et $B(2\,;\,5)$ ?`, type: "qcm", options: [r`$y = 2$`, r`$x = 2$`, r`$y = 3x - 7$`, r`$x = -2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Droite horizontale passant par deux points`, prompt: r`Quelle est l'équation de la droite passant par $A(-1\,;\,4)$ et $B(3\,;\,4)$ ?`, type: "qcm", options: [r`$y = 4$`, r`$x = 4$`, r`$y = 4x$`, r`$x = -1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Équations équivalentes`, prompt: r`Parmi les équations suivantes, lesquelles sont équivalentes à l'équation $y = -2x + 3$ ?`, type: "multi", options: [r`$2x + y - 3 = 0$`, r`$4x + 2y - 6 = 0$`, r`$2x - y + 3 = 0$`, r`$y + 2x - 3 = 0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Calculer $m + p$ pour une droite par deux points`, prompt: r`La droite $d$ passe par $A(2\,;\,-1)$ et $B(5\,;\,2)$. Elle a pour équation $y = mx + p$. Quelle est la valeur de $m + p$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Vecteur directeur et équation cartésienne`, prompt: r`Quelle est une équation cartésienne de la droite passant par $A(1\,;\,2)$ et de vecteur directeur $\vec{u}(-1\,;\,3)$ ?`, type: "qcm", options: [r`$x - 3y + 5 = 0$`, r`$3x - y + 1 = 0$`, r`$-3x + y - 5 = 0$`, r`$3x + y - 5 = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Intersection avec l'axe des abscisses`, prompt: r`Quelle est l'abscisse du point d'intersection de la droite $d : 2x + 3y - 6 = 0$ avec l'axe des abscisses ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Point appartenant à une droite inconnue`, prompt: r`La droite $d$ passe par $A(1\,;\,-2)$ et $B(4\,;\,7)$. Le point $M(3\,;\,k)$ appartient à $d$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Synthèse sur les équations de droites`, prompt: r`Parmi les affirmations suivantes sur les équations de droites, lesquelles sont vraies ?`, type: "multi", options: [r`L'équation $x = k$ représente une droite verticale pour tout réel $k$.`, r`Une droite verticale possède un coefficient directeur.`, r`Dans l'équation cartésienne $ax + by + c = 0$, le couple $(a\,;\,b)$ peut être égal à $(0\,;\,0)$.`, r`Si $b \neq 0$, la droite $ax + by + c = 0$ a pour coefficient directeur $-\frac{a}{b}$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
  ],
  "2nde-droites-p11-s1": [
    { title: r`Vecteur directeur d'une droite en écriture cartésienne`, prompt: r`La droite $d$ a pour équation $2x + 3y - 5 = 0$. Quel est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(2\,;\,3)$`, r`$(-3\,;\,2)$`, r`$(2\,;\,-3)$`, r`$(3\,;\,2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Vecteur directeur d'une droite $y = mx + p$`, prompt: r`La droite $d$ a pour équation $y = -2x + 5$. Le vecteur $\vec{u}(1\,;\,m)$ est un vecteur directeur de $d$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Vecteur normal d'une droite en écriture cartésienne`, prompt: r`La droite $d$ a pour équation $3x - 4y + 7 = 0$. Quel est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$(-4\,;\,3)$`, r`$(4\,;\,3)$`, r`$(3\,;\,-4)$`, r`$(-3\,;\,4)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Abscisse à l'origine d'une droite`, prompt: r`Quelle est l'abscisse à l'origine de la droite d'équation $y = 2x - 6$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Reconnaître des vecteurs directeurs`, prompt: r`Parmi les vecteurs suivants, lesquels sont des vecteurs directeurs de la droite $d : x - 2y + 4 = 0$ ?`, type: "multi", options: [r`$(2\,;\,1)$`, r`$(4\,;\,2)$`, r`$(-2\,;\,-1)$`, r`$(1\,;\,2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Vecteur normal d'une droite $y = mx + p$`, prompt: r`La droite $d$ a pour équation $y = -3x + 2$. Quel est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$(1\,;\,-3)$`, r`$(-3\,;\,-1)$`, r`$(3\,;\,-1)$`, r`$(1\,;\,3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Abscisse à l'origine avec coefficient directeur`, prompt: r`Quelle est l'abscisse à l'origine de la droite d'équation $y = 3x + 6$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Vecteur directeur et coefficient $-b$`, prompt: r`La droite $d$ a pour équation $4x - y + 2 = 0$. Quel est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(4\,;\,-1)$`, r`$(1\,;\,4)$`, r`$(-1\,;\,4)$`, r`$(4\,;\,1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Compléter un vecteur normal`, prompt: r`La droite $d$ a pour équation $2x + 5y - 10 = 0$. Le vecteur $\vec{n}(2\,;\,k)$ est un vecteur normal à $d$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Vecteurs directeur et normal : affirmations`, prompt: r`La droite $d$ a pour équation $y = 2x - 3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un vecteur directeur de $d$ est $\vec{u}(1\,;\,2)$.`, r`Un vecteur normal à $d$ est $\vec{n}(2\,;\,-1)$.`, r`Le vecteur $\vec{v}(-4\,;\,2)$ est un vecteur normal à $d$.`, r`Le vecteur $\vec{w}(-1\,;\,-2)$ n'est pas un vecteur directeur de $d$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Abscisse à l'origine d'une droite en écriture générale`, prompt: r`Quelle est l'abscisse à l'origine de la droite d'équation $3x - 4y + 12 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Vecteur directeur avec signes opposés`, prompt: r`La droite $d$ a pour équation $2x - 3y + 6 = 0$. Quel est un vecteur directeur de $d$ ?`, type: "qcm", options: [r`$(2\,;\,-3)$`, r`$(-3\,;\,2)$`, r`$(3\,;\,2)$`, r`$(2\,;\,3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Vecteur normal avec fraction`, prompt: r`La droite $d$ a pour équation $y = \frac{1}{2}x + 3$. Quel est un vecteur normal à $d$ ?`, type: "qcm", options: [r`$(2\,;\,-1)$`, r`$(-1\,;\,-2)$`, r`$(2\,;\,1)$`, r`$(1\,;\,-2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Abscisse à l'origine négative`, prompt: r`Quelle est l'abscisse à l'origine de la droite d'équation $y = -5x + 10$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Reconnaître des vecteurs normaux`, prompt: r`Parmi les vecteurs suivants, lesquels sont des vecteurs normaux à la droite $d : 2x - 3y + 1 = 0$ ?`, type: "multi", options: [r`$(2\,;\,-3)$`, r`$(3\,;\,2)$`, r`$(-4\,;\,6)$`, r`$(3\,;\,-2)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Équation cartésienne par point et vecteur normal`, prompt: r`La droite $d$ passe par $A(-1\,;\,3)$ et admet pour vecteur normal $\vec{n}(2\,;\,5)$. Une équation de $d$ est $2x + 5y + c = 0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -13 }, difficulty: 4 },
    { title: r`Reconnaître vecteur directeur et vecteur normal`, prompt: r`La droite $d$ a pour équation $3x + 4y - 5 = 0$. Laquelle des affirmations suivantes est correcte ?`, type: "qcm", options: [r`$\vec{u}(-4\,;\,3)$ est un vecteur directeur de $d$ et $\vec{n}(3\,;\,4)$ est un vecteur normal à $d$.`, r`$\vec{u}(3\,;\,4)$ est un vecteur directeur de $d$ et $\vec{n}(-4\,;\,3)$ est un vecteur normal à $d$.`, r`$\vec{u}(-3\,;\,4)$ est un vecteur directeur de $d$ et $\vec{n}(3\,;\,4)$ est un vecteur normal à $d$.`, r`$\vec{u}(-4\,;\,3)$ est un vecteur directeur de $d$ et $\vec{n}(4\,;\,3)$ est un vecteur normal à $d$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Équation cartésienne par point et vecteur directeur`, prompt: r`La droite $d$ passe par $A(1\,;\,-1)$ et admet pour vecteur directeur $\vec{u}(-2\,;\,5)$. Une équation de $d$ est $5x + 2y + c = 0$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Abscisse à l'origine et vecteur normal`, prompt: r`La droite $d$ a pour équation $y = -2x + 4$. Laquelle des affirmations suivantes donne à la fois l'abscisse à l'origine $x_0$ de $d$ et un vecteur normal à $d$ ?`, type: "qcm", options: [r`$x_0 = 2$ et $\vec{n}(2\,;\,1)$`, r`$x_0 = -2$ et $\vec{n}(2\,;\,1)$`, r`$x_0 = 2$ et $\vec{n}(1\,;\,-2)$`, r`$x_0 = 4$ et $\vec{n}(-2\,;\,-1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur les vecteurs liés à une droite`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour l'équation cartésienne $ax + by + c = 0$, le vecteur de coordonnées $(-b\,;\,a)$ est un vecteur directeur.`, r`Dans un repère orthonormé, le vecteur de coordonnées $(a\,;\,b)$ est un vecteur normal à la droite $ax + by + c = 0$.`, r`Si $d$ a pour équation $y = mx + p$, alors le vecteur $(m\,;\,-1)$ est un vecteur normal à $d$.`, r`Si $m \neq 0$, l'abscisse à l'origine de la droite $y = mx + p$ est $\frac{p}{m}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "2nde-droites-p11-s2": [
    { title: r`Position relative de deux droites parallèles`, prompt: r`Que peut-on dire des droites $d : y = 2x + 1$ et $d' : y = 2x - 3$ ?`, type: "qcm", options: [r`Elles sont sécantes.`, r`Elles sont parallèles distinctes.`, r`Elles sont confondues.`, r`Elles sont perpendiculaires.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Paramètre pour des droites parallèles`, prompt: r`Les droites $d : y = 3x + 2$ et $d' : y = mx - 5$ sont parallèles. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Triplets non proportionnels et parallélisme`, prompt: r`Que peut-on dire des droites $d : 2x + 3y - 1 = 0$ et $d' : 4x + 6y + 5 = 0$ ?`, type: "qcm", options: [r`Elles sont confondues.`, r`Elles sont strictement parallèles.`, r`Elles sont sécantes.`, r`Elles sont perpendiculaires.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $ab' - a'b$`, prompt: r`On donne $d : x + 2y - 1 = 0$ et $d' : 3x - y + 4 = 0$. Quelle est la valeur de $ab' - a'b$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Reconnaître des droites parallèles`, prompt: r`Parmi les équations suivantes, lesquelles représentent une droite parallèle à la droite $d : y = -2x + 5$ ?`, type: "multi", options: [r`$y = -2x + 1$`, r`$y = 2x + 5$`, r`$2x + y - 4 = 0$`, r`$4x + 2y + 3 = 0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Droites perpendiculaires en écriture réduite`, prompt: r`Que peut-on dire des droites $d : y = 2x + 1$ et $d' : y = -\frac{1}{2}x + 3$ ?`, type: "qcm", options: [r`Elles sont parallèles distinctes.`, r`Elles sont confondues.`, r`Elles sont perpendiculaires.`, r`Elles sont sécantes mais non perpendiculaires.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Paramètre pour un parallélisme en écriture générale`, prompt: r`Les droites $d : 2x + ky - 1 = 0$ et $d' : 4x - 6y + 5 = 0$ sont parallèles. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Distinguer confondues et strictement parallèles`, prompt: r`Que peut-on dire des droites $d : 2x - 3y + 1 = 0$ et $d' : 4x - 6y + 3 = 0$ ?`, type: "qcm", options: [r`Elles sont confondues.`, r`Elles sont strictement parallèles.`, r`Elles sont perpendiculaires.`, r`Elles sont sécantes.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Paramètre pour des droites perpendiculaires`, prompt: r`Dans un repère orthonormé, les droites $d : 2x - 4y + 1 = 0$ et $d' : ax + y + 3 = 0$ sont perpendiculaires. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Reconnaître des droites perpendiculaires`, prompt: r`Dans un repère orthonormé, parmi les droites suivantes, lesquelles sont perpendiculaires à la droite $d : y = \frac{1}{2}x + 3$ ?`, type: "multi", options: [r`$y = -2x + 1$`, r`$y = 2x - 1$`, r`$2x + y - 4 = 0$`, r`$x - 2y + 1 = 0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Paramètre pour des droites confondues`, prompt: r`Pour quelle valeur de $k$ les droites $d : 2x - y + 3 = 0$ et $d' : 6x + ky + 9 = 0$ sont-elles confondues ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Triplets proportionnels et droites confondues`, prompt: r`Que peut-on dire des droites $d : 3x + 4y - 2 = 0$ et $d' : 6x + 8y - 4 = 0$ ?`, type: "qcm", options: [r`Elles sont confondues.`, r`Elles sont strictement parallèles.`, r`Elles sont perpendiculaires.`, r`Elles sont sécantes non perpendiculaires.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Coefficient directeur d'une perpendiculaire`, prompt: r`Dans un repère orthonormé, les droites $d : y = \frac{2}{3}x + 1$ et $d' : y = mx - 4$ sont perpendiculaires. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 3 },
    { title: r`Perpendicularité en écriture générale`, prompt: r`Dans un repère orthonormé, que peut-on dire des droites $d : 4x - 2y + 5 = 0$ et $d' : 2x + 4y - 1 = 0$ ?`, type: "qcm", options: [r`Elles sont parallèles distinctes.`, r`Elles sont confondues.`, r`Elles sont sécantes non perpendiculaires.`, r`Elles sont perpendiculaires.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reconnaître des paires de droites confondues`, prompt: r`Parmi les couples de droites suivants, lesquels sont formés de droites confondues ?`, type: "multi", options: [r`$y = 2x + 1$ et $2x - y + 1 = 0$`, r`$y = x - 3$ et $x - y + 3 = 0$`, r`$3x + y - 2 = 0$ et $6x + 2y - 4 = 0$`, r`$x + 2y + 1 = 0$ et $2x + 4y + 3 = 0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Paramètre pour deux droites confondues`, prompt: r`Pour quelle valeur de $m$ les droites $d : 2x + (m - 1)y - 3 = 0$ et $d' : 4x + 6y - 6 = 0$ sont-elles confondues ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Équation d'une perpendiculaire`, prompt: r`Dans un repère orthonormé, quelle équation représente une droite perpendiculaire à la droite $d : 2x + y - 3 = 0$ ?`, type: "qcm", options: [r`$x - 2y + 4 = 0$`, r`$x + 2y - 4 = 0$`, r`$2x - y + 3 = 0$`, r`$2x + y + 1 = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Parallélisme strict et paramètre`, prompt: r`Pour quelle valeur de $k$ les droites $d : 2x + 3y - 1 = 0$ et $d' : 4x + ky + 5 = 0$ sont-elles strictement parallèles ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Position relative sans perpendicularité`, prompt: r`Dans un repère orthonormé, que peut-on dire des droites $d : 3x - y + 2 = 0$ et $d' : x + y - 4 = 0$ ?`, type: "qcm", options: [r`Elles sont parallèles distinctes.`, r`Elles sont confondues.`, r`Elles sont perpendiculaires.`, r`Elles sont sécantes non perpendiculaires.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Synthèse sur les positions relatives`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Deux droites d'équations $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont parallèles si et seulement si $ab' - a'b = 0$.`, r`Si $ab' - a'b = 0$ et que les triplets $(a\,;\,b\,;\,c)$ et $(a'\,;\,b'\,;\,c')$ ne sont pas proportionnels, les droites sont strictement parallèles.`, r`Dans un repère orthonormé, deux droites d'équations $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont perpendiculaires si et seulement si $aa' + bb' = 0$.`, r`Pour deux droites non verticales d'équations $y = mx + p$ et $y = m'x + p'$, on a $mm' = -1$ si et seulement si les droites sont parallèles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "2nde-droites-p11-s3": [
    { title: r`Solution d'un système par le déterminant`, prompt: r`Quelle est la solution du système $\begin{cases} 2x + y = 5 \\ x - y = 1 \end{cases}$ ?`, type: "qcm", options: [r`$(2\,;\,1)$`, r`$(1\,;\,2)$`, r`$(3\,;\,0)$`, r`$(-2\,;\,1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer le déterminant $D$`, prompt: r`Quelle est la valeur du déterminant $D$ du système $\begin{cases} 3x + 2y = 4 \\ x - y = 1 \end{cases}$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Reconnaître une infinité de solutions`, prompt: r`Que peut-on dire du système $\begin{cases} x + y = 2 \\ 2x + 2y = 4 \end{cases}$ ?`, type: "qcm", options: [r`Il n'a aucune solution.`, r`Il admet une unique solution $(1\,;\,1)$.`, r`Il admet une infinité de solutions (droites confondues).`, r`Il admet une unique solution $(0\,;\,2)$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $D_x$`, prompt: r`Quelle est la valeur de $D_x$ pour le système $\begin{cases} 2x + 3y = 7 \\ x - y = 4 \end{cases}$ ?`, type: "numeric", answer: { type: "numeric", value: -19 }, difficulty: 1 },
    { title: r`Reconnaître les systèmes de déterminant nul`, prompt: r`Parmi les systèmes suivants, lesquels ont un déterminant $D$ nul ?`, type: "multi", options: [r`$\begin{cases} 2x + y = 3 \\ 4x + 2y = 6 \end{cases}$`, r`$\begin{cases} x + y = 1 \\ x - y = 3 \end{cases}$`, r`$\begin{cases} 3x - y = 2 \\ 6x - 2y = 5 \end{cases}$`, r`$\begin{cases} x + 2y = 4 \\ 2x + 4y = 9 \end{cases}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Somme des coordonnées de la solution unique`, prompt: r`Le système $\begin{cases} 2x + 3y = 12 \\ x - y = 1 \end{cases}$ admet une unique solution $(x\,;\,y)$. Quelle est la valeur de $x + y$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Système sans solution`, prompt: r`Que peut-on dire du système $\begin{cases} 2x + 3y = 5 \\ 4x + 6y = 12 \end{cases}$ ?`, type: "qcm", options: [r`Il admet une unique solution $(1\,;\,1)$.`, r`Il n'a aucune solution (droites strictement parallèles).`, r`Il admet une infinité de solutions (droites confondues).`, r`Il admet une unique solution $(4\,;\,0)$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer $D_y$`, prompt: r`Quelle est la valeur de $D_y$ pour le système $\begin{cases} 2x - y = 3 \\ x + 2y = 1 \end{cases}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Résoudre un système par les déterminants`, prompt: r`Quelle est la solution du système $\begin{cases} x + 2y = 3 \\ 2x - y = 1 \end{cases}$ ?`, type: "qcm", options: [r`$(1\,;\,1)$`, r`$(1\,;\,-1)$`, r`$(-1\,;\,1)$`, r`$(2\,;\,0)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Interpréter les déterminants`, prompt: r`Parmi les affirmations suivantes sur le système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $D = 0$ et $D_x \neq 0$, le système n'a aucune solution.`, r`Si $D = 0$, le système n'a jamais de solution.`, r`Si $D = D_x = D_y = 0$, le système admet une infinité de solutions.`, r`Si $D \neq 0$, le système admet une unique solution.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Calculer l'ordonnée de la solution unique`, prompt: r`Le système $\begin{cases} 3x - 2y = 4 \\ x + y = 3 \end{cases}$ admet une unique solution $(x\,;\,y)$. Quelle est la valeur de $y$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Système avec infinité de solutions`, prompt: r`Que peut-on dire du système $\begin{cases} 2x + 3y = 7 \\ 4x + 6y = 14 \end{cases}$ ?`, type: "qcm", options: [r`Il n'a aucune solution.`, r`Il admet une unique solution $(2\,;\,1)$.`, r`Il admet une infinité de solutions (droites confondues).`, r`Il admet une unique solution $(1\,;\,\frac{5}{3})$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre pour un système sans solution`, prompt: r`Pour quelle valeur de $k$ le système $\begin{cases} 2x + ky = 5 \\ 4x + 6y = 7 \end{cases}$ n'admet-il aucune solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Résoudre par combinaison linéaire`, prompt: r`Quelle est la solution du système $\begin{cases} 3x + 2y = 7 \\ 2x - y = 0 \end{cases}$ ?`, type: "qcm", options: [r`$(2\,;\,1)$`, r`$(1\,;\,-2)$`, r`$(-1\,;\,2)$`, r`$(1\,;\,2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reconnaître les systèmes à infinité de solutions`, prompt: r`Parmi les systèmes suivants, lesquels admettent une infinité de solutions ?`, type: "multi", options: [r`$\begin{cases} x + y = 2 \\ 3x + 3y = 6 \end{cases}$`, r`$\begin{cases} x + y = 2 \\ 3x + 3y = 7 \end{cases}$`, r`$\begin{cases} 2x - y = 1 \\ 4x - 2y = 2 \end{cases}$`, r`$\begin{cases} 2x - y = 1 \\ 4x - 2y = 3 \end{cases}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Paramètre pour une infinité de solutions`, prompt: r`Pour quelle valeur de $k$ le système $\begin{cases} 2x + 3y = 5 \\ 4x + ky = 10 \end{cases}$ admet-il une infinité de solutions ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Condition pour une solution unique`, prompt: r`Pour quelles valeurs du réel $m$ le système $\begin{cases} x + 2y = 3 \\ 2x + my = 5 \end{cases}$ admet-il une unique solution ?`, type: "qcm", options: [r`$m \neq 4$`, r`$m = 4$`, r`$m \neq 2$`, r`$m = 2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Résolution et somme des coordonnées`, prompt: r`Le système $\begin{cases} 5x - 2y = 4 \\ 3x + y = 9 \end{cases}$ admet une unique solution $(x\,;\,y)$. Quelle est la valeur de $x + y$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Nature d'un système par les déterminants`, prompt: r`Que peut-on dire du système $\begin{cases} 3x - y = 2 \\ 6x - 2y = 5 \end{cases}$ ?`, type: "qcm", options: [r`Il admet une unique solution $(1\,;\,1)$.`, r`Il n'a aucune solution (droites strictement parallèles).`, r`Il admet une infinité de solutions (droites confondues).`, r`Il admet une unique solution $(0\,;\,-2)$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur les systèmes linéaires`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour le système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, on a $D_x = cb' - c'b$.`, r`Si $D \neq 0$, alors $x = \frac{D_x}{D}$ et $y = \frac{D_y}{D}$.`, r`Si $D = 0$ et $D_x = D_y = 0$, les droites sont strictement parallèles.`, r`La méthode par combinaison linéaire consiste à multiplier les équations par des nombres pour éliminer une inconnue par addition.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "2nde-droites-p11-s4": [
    { title: r`Signification exacte de $D = 0$`, prompt: r`Pour un système de deux équations à deux inconnues, que signifie exactement $D = 0$ ?`, type: "qcm", options: [r`Le système n'a aucune solution.`, r`Le système n'a pas de solution unique.`, r`Le système a toujours une infinité de solutions.`, r`Le système a toujours une solution unique.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de solutions d'un système sans solution`, prompt: r`Combien de couples $(x\,;\,y)$ sont solutions du système $\begin{cases} 2x + 3y = 5 \\ 4x + 6y = 12 \end{cases}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Interpréter $mm' = -1$`, prompt: r`Dans un repère orthonormé, deux droites non verticales de coefficients directeurs $m$ et $m'$ vérifient $mm' = -1$. Que peut-on conclure ?`, type: "qcm", options: [r`Elles sont parallèles distinctes.`, r`Elles sont confondues.`, r`Elles sont perpendiculaires.`, r`Elles sont sécantes non perpendiculaires.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Utiliser une solution d'un système à infinité de solutions`, prompt: r`Le système $\begin{cases} x + y = 3 \\ 2x + 2y = 6 \end{cases}$ admet une infinité de solutions. Quelle est la valeur de $x$ pour la solution dont l'ordonnée vaut $y = 1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Vigilance sur la signification de $D = 0$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$D = 0$ signifie que le système n'a pas de solution unique.`, r`$D = 0$ signifie que le système n'a aucune solution.`, r`Si $D = D_x = D_y = 0$, le système a une infinité de solutions.`, r`Si $D \neq 0$, le système peut avoir une infinité de solutions.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Chercher un contre-exemple à « $D = 0$ donc aucune solution »`, prompt: r`Un élève affirme : « Si $D = 0$, alors le système n'a aucune solution. » Quel système contredit cette affirmation ?`, type: "qcm", options: [r`$\begin{cases} x + y = 2 \\ 2x + 2y = 4 \end{cases}$`, r`$\begin{cases} x + y = 1 \\ x - y = 0 \end{cases}$`, r`$\begin{cases} 2x + y = 3 \\ x - y = 1 \end{cases}$`, r`$\begin{cases} 3x + 2y = 4 \\ x + y = 1 \end{cases}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Compter les solutions quand $D = 0$`, prompt: r`Combien de couples $(x\,;\,y)$ sont solutions du système $\begin{cases} 3x + 2y = 4 \\ 6x + 4y = 9 \end{cases}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Reconnaître des droites perpendiculaires`, prompt: r`Dans un repère orthonormé, que peut-on dire des droites $d : y = 3x + 1$ et $d' : y = -\frac{1}{3}x + 2$ ?`, type: "qcm", options: [r`Elles sont parallèles distinctes.`, r`Elles sont perpendiculaires.`, r`Elles sont confondues.`, r`Elles sont sécantes non perpendiculaires.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Vérifier un couple dans les deux équations`, prompt: r`On considère le système $\begin{cases} 3x - y = 5 \\ x + 2y = 5 \end{cases}$. Combien des deux équations le couple $(2\,;\,1)$ vérifie-t-il ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Reconnaître des couples de droites perpendiculaires`, prompt: r`Dans un repère orthonormé, parmi les couples de droites suivants, lesquels sont formés de droites perpendiculaires ?`, type: "multi", options: [r`$y = 2x + 1$ et $y = -\frac{1}{2}x + 4$`, r`$y = 3x - 2$ et $y = 3x + 5$`, r`$y = -x + 1$ et $y = x - 3$`, r`$y = \frac{1}{3}x$ et $y = -3x + 2$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Deux droites de même coefficient directeur`, prompt: r`Dans un repère orthonormé, que peut-on dire des droites $d : y = 4x - 1$ et $d' : y = 4x + 3$ ?`, type: "qcm", options: [r`Elles sont perpendiculaires.`, r`Elles sont confondues.`, r`Elles sont sécantes non perpendiculaires.`, r`Elles sont parallèles distinctes.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Paramètre pour des droites perpendiculaires`, prompt: r`Dans un repère orthonormé, pour quelle valeur de $m$ les droites $d : y = 2x + 1$ et $d' : y = mx + 3$ sont-elles perpendiculaires ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Système avec $D = 0$ dépendant d'un paramètre`, prompt: r`Pour quelle valeur de $k$ le système $\begin{cases} x + 2y = 3 \\ 2x + 4y = k \end{cases}$ admet-il des solutions ?`, type: "qcm", options: [r`$k = 6$`, r`$k \neq 6$`, r`tout réel $k$`, r`aucun réel $k$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vérifier un couple dans un système`, prompt: r`On considère le système $\begin{cases} 2x + 3y = 12 \\ x - y = 1 \end{cases}$. Combien des deux équations le couple $(3\,;\,2)$ vérifie-t-il ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Vigilance sur $mm' = -1$ et la vérification`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dans un repère orthonormé, si $mm' = -1$, les droites sont perpendiculaires et non parallèles.`, r`Dans un repère orthonormé, si $mm' = -1$, les droites sont parallèles.`, r`Un système avec $D = 0$ peut avoir une infinité de solutions.`, r`Pour vérifier une solution, il suffit de la tester dans une seule des deux équations.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Paramètre pour ne pas avoir de solution unique`, prompt: r`Pour quelle valeur de $m$ le système $\begin{cases} (m + 1)x + 2y = 3 \\ 2x + y = 4 \end{cases}$ n'a-t-il pas de solution unique ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Interpréter $D = 0$ avec $D_x \neq 0$`, prompt: r`Un élève calcule les déterminants d'un système et trouve $D = 0$, $D_x = 3$ et $D_y = 0$. Que peut-il conclure ?`, type: "qcm", options: [r`Le système a une unique solution.`, r`Le système n'a aucune solution.`, r`Le système a une infinité de solutions.`, r`On ne peut rien conclure.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Retrouver un paramètre en vérifiant les deux équations`, prompt: r`Le couple $(2\,;\,1)$ est solution du système $\begin{cases} 2x + ay = 5 \\ x - y = 1 \end{cases}$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Piège sur $m = m' = -1$`, prompt: r`Deux droites non verticales ont pour équations $y = mx + p$ et $y = m'x + p'$ avec $m = m' = -1$. Que peut-on dire ?`, type: "qcm", options: [r`Elles sont perpendiculaires car $mm' = -1$.`, r`Elles sont parallèles (éventuellement confondues), et non perpendiculaires.`, r`Elles sont nécessairement confondues.`, r`Elles sont sécantes non perpendiculaires.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse des points de vigilance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dire que $D = 0$ signifie que le système n'a pas de solution unique.`, r`Dans un repère orthonormé, si $mm' = -1$, les deux droites sont perpendiculaires.`, r`Après résolution, il faut vérifier le couple solution dans les deux équations de départ.`, r`Si $D = 0$, le système n'a aucune solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
};

export const solutions: Record<string, string[]> = {
  "2nde-droites-p0-s0": [
    r`**Étape 1 — Rappeler le critère d'appartenance.**
Un point $M(x\,;\,y)$ appartient à la droite $d$ d'équation $y = 2x - 3$ si et seulement si ses coordonnées vérifient l'égalité :
$$y = 2x - 3.$$
On remplace donc $x$ par l'abscisse du point et on calcule l'ordonnée attendue.

**Étape 2 — Tester chacun des points.**
- A : pour $x = 1$, $2 \times 1 - 3 = -1 \neq 1$.
- B : pour $x = 1$, $2 \times 1 - 3 = -1$, ce qui correspond à l'ordonnée $-1$. B vérifie l'équation.
- C : pour $x = 2$, $2 \times 2 - 3 = 1 \neq 2$.
- D : pour $x = 0$, $2 \times 0 - 3 = -3 \neq 3$.

**Étape 3 — Conclure.**
Seul le point de la proposition B vérifie l'équation de la droite $d$.

> **Conclusion.** La bonne réponse est la proposition B : « $(1\,;\,-1)$ ».`,
    r`**Étape 1 — Remplacer $x$ par sa valeur.**
La droite $d$ a pour équation $y = -3x + 5$. Pour trouver l'ordonnée du point d'abscisse $2$, on remplace $x$ par $2$ dans l'équation :
$$y = -3 \times 2 + 5.$$

**Étape 2 — Effectuer le calcul.**
On calcule d'abord le produit $-3 \times 2 = -6$, puis on ajoute $5$ :
$$y = -6 + 5 = -1.$$
Le point de $d$ d'abscisse $2$ est donc $M(2\,;\,-1)$.

**Étape 3 — Vérifier.**
On contrôle que $M(2\,;\,-1)$ vérifie l'équation : $-3 \times 2 + 5 = -6 + 5 = -1$. L'ordonnée cherchée est bien $-1$.

> **Conclusion.** L'ordonnée du point de $d$ d'abscisse $2$ est $\boxed{-1}$.`,
    r`**Étape 1 — Reconnaître la forme réduite.**
L'équation $y = 4x - 1$ est de la forme $y = mx + p$, où $m$ est le coefficient directeur et $p$ l'ordonnée à l'origine. Ici on lit directement $m = 4$ et $p = -1$.

**Étape 2 — Interpréter le coefficient directeur.**
Le coefficient directeur $m = 4$ indique que lorsque l'abscisse augmente de $1$, l'ordonnée augmente de $4$. Le nombre $-1$ est l'ordonnée du point d'intersection avec l'axe des ordonnées, pas le coefficient directeur.

**Étape 3 — Éliminer les autres propositions.**
A donne $-1$, qui est l'ordonnée à l'origine. B donne $-4$, signe opposé. D donne $1$, qui n'apparaît pas comme coefficient. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Traduire la condition $x = 0$.**
Une droite d'équation $2x + y - 4 = 0$ coupe l'axe des ordonnées au point dont l'abscisse est nulle. On remplace donc $x$ par $0$ dans l'équation :
$$2 \times 0 + y - 4 = 0.$$

**Étape 2 — Résoudre l'équation obtenue.**
L'équation devient $y - 4 = 0$, donc :
$$y = 4.$$
Le point d'intersection de la droite avec l'axe des ordonnées est $M(0\,;\,4)$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $0$ et $y$ par $4$ dans $2x + y - 4$, on obtient $0 + 4 - 4 = 0$. L'égalité est vérifiée : l'ordonnée cherchée est bien $4$.

> **Conclusion.** L'ordonnée du point de $d$ d'abscisse $0$ est $\boxed{4}$.`,
    r`**Étape 1 — Écrire le critère d'appartenance.**
Un point $M(x\,;\,y)$ appartient à la droite d'équation $y = -x + 2$ si et seulement si $y = -x + 2$. Pour chaque point, on calcule $-x + 2$ et on compare à l'ordonnée donnée.

**Étape 2 — Tester les quatre points.**
- A $(0\,;\,2)$ : $-0 + 2 = 2$, ce qui correspond à l'ordonnée $2$. A convient.
- B $(1\,;\,1)$ : $-1 + 2 = 1$, ce qui correspond à l'ordonnée $1$. B convient.
- C $(2\,;\,2)$ : $-2 + 2 = 0 \neq 2$. C ne convient pas.
- D $(-1\,;\,3)$ : $-(-1) + 2 = 1 + 2 = 3$, ce qui correspond à l'ordonnée $3$. D convient.

**Étape 3 — Conclure.**
Les points des propositions A, B et D vérifient l'équation ; seul le point de la proposition C ne l'explique pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(0\,;\,2)$ », la proposition B : « $(1\,;\,1)$ » et la proposition D : « $(-1\,;\,3)$ ».`,
    r`**Étape 1 — Rappeler la formule du coefficient directeur.**
Pour deux points distincts $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$, le coefficient directeur de la droite $(AB)$ est :
$$m = \frac{y_B - y_A}{x_B - x_A}.$$
On soustrait les ordonnées et les abscisses dans le même ordre.

**Étape 2 — Appliquer la formule.**
Ici $A(1\,;\,2)$ et $B(3\,;\,6)$, donc :
$$m = \frac{6 - 2}{3 - 1} = \frac{4}{2} = 2.$$

**Étape 3 — Vérifier avec l'équation.**
La droite a une équation de la forme $y = 2x + p$. En utilisant $A(1\,;\,2)$ : $2 = 2 \times 1 + p$, donc $p = 0$. L'équation est $y = 2x$. On vérifie pour $B$ : $2 \times 3 = 6$. Le coefficient directeur est bien $2$.

> **Conclusion.** Le coefficient directeur de la droite est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la forme réduite.**
Une droite de coefficient directeur $3$ a une équation de la forme $y = 3x + p$. Il reste à déterminer l'ordonnée à l'origine $p$ grâce au point $A(0\,;\,1)$.

**Étape 2 — Calculer $p$.**
Comme $A$ appartient à la droite, ses coordonnées vérifient l'équation :
$$1 = 3 \times 0 + p,$$
d'où $p = 1$. L'équation cherchée est donc :
$$y = 3x + 1.$$

**Étape 3 — Éliminer les autres propositions et vérifier.**
A propose $y = x + 3$, dont le coefficient directeur est $1$ et non $3$. C propose $y = 3x - 1$, qui donne $y = -1$ pour $x = 0$ et ne passe donc pas par $A$. D propose $y = -3x + 1$, de coefficient directeur $-3$. Seule la proposition B convient, et elle vérifie bien $3 \times 0 + 1 = 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $y = 3x + 1$ ».`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Avec $A(2\,;\,1)$ et $B(4\,;\,5)$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{5 - 1}{4 - 2} = \frac{4}{2} = 2.$$
L'équation de la droite est donc de la forme $y = 2x + p$.

**Étape 2 — Déterminer $p$ avec le point $A$.**
Comme $A(2\,;\,1)$ appartient à la droite :
$$1 = 2 \times 2 + p = 4 + p,$$
donc $p = 1 - 4 = -3$. L'équation est $y = 2x - 3$.

**Étape 3 — Vérifier avec le point $B$.**
Pour $x = 4$, $2 \times 4 - 3 = 8 - 3 = 5$, ce qui correspond à l'ordonnée de $B$. L'ordonnée à l'origine est bien $p = -3$.

> **Conclusion.** L'ordonnée à l'origine de la droite est $\boxed{-3}$.`,
    r`**Étape 1 — Comparer les coefficients directeurs.**
Les droites $d_1 : y = 2x + 1$ et $d_2 : y = 2x - 4$ ont toutes les deux pour coefficient directeur $2$. Elles ont donc la même direction : elles sont parallèles ou confondues.

**Étape 2 — Comparer les ordonnées à l'origine.**
L'ordonnée à l'origine de $d_1$ vaut $1$, celle de $d_2$ vaut $-4$. Comme $1 \neq -4$, les deux droites n'ont pas le même point d'intersection avec l'axe des ordonnées : elles ne sont pas confondues. Ce sont donc des parallèles distinctes.

**Étape 3 — Éliminer les autres propositions.**
Deux droites parallèles distinctes n'ont aucun point commun : elles ne sont pas sécantes en un seul point (B est faux). Elles ne sont pas confondues (A est faux) et l'alternative « ni parallèles ni sécantes » est absurde ici (D est faux). Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « parallèles distinctes ».`,
    r`**Étape 1 — Chercher le point d'intersection.**
Le point d'intersection vérifie les deux équations à la fois :
$$2x + 1 = -x + 4.$$
En ajoutant $x$ aux deux membres, puis en retranchant $1$ : $3x = 3$, donc $x = 1$. On remplace dans $y = 2x + 1$ : $y = 2 \times 1 + 1 = 3$. Le point d'intersection est $A(1\,;\,3)$.

**Étape 2 — Vérifier dans la seconde équation.**
Pour $x = 1$ dans $y = -x + 4$, on obtient $-1 + 4 = 3$. Les deux droites se coupent bien au point $A(1\,;\,3)$. Comme leurs coefficients directeurs $2$ et $-1$ sont différents, elles sont sécantes et le système admet une unique solution.

**Étape 3 — Éliminer la proposition fausse.**
C est fausse : des droites parallèles distinctes auraient le même coefficient directeur, ce qui n'est pas le cas ici ($2 \neq -1$), et n'auraient aucun point commun. Les propositions A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les droites sont sécantes. », la proposition B : « Leur point d'intersection est $A(1\,;\,3)$. » et la proposition D : « Le système formé par leurs deux équations admet une unique solution. ».`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Avec $A(-1\,;\,3)$ et $B(2\,;\,-3)$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{-3 - 3}{2 - (-1)} = \frac{-6}{3} = -2.$$
L'équation de la droite est donc de la forme $y = -2x + p$.

**Étape 2 — Déterminer l'ordonnée à l'origine.**
En utilisant le point $A(-1\,;\,3)$ :
$$3 = -2 \times (-1) + p = 2 + p,$$
donc $p = 1$. L'équation de la droite est $y = -2x + 1$.

**Étape 3 — Vérifier et calculer $m + p$.**
Pour $B(2\,;\,-3)$ : $-2 \times 2 + 1 = -4 + 1 = -3$, ce qui est correct. Ainsi $m + p = -2 + 1 = -1$.

> **Conclusion.** La valeur de $m + p$ est $\boxed{-1}$.`,
    r`**Étape 1 — Traduire le parallélisme.**
Deux droites parallèles ont le même coefficient directeur. La droite $d : y = 3x - 2$ a pour coefficient directeur $3$. La droite cherchée a donc une équation de la forme :
$$y = 3x + p.$$

**Étape 2 — Déterminer $p$ avec le point $A$.**
La droite passe par $A(1\,;\,4)$, donc ses coordonnées vérifient l'équation :
$$4 = 3 \times 1 + p,$$
d'où $p = 1$. L'équation cherchée est $y = 3x + 1$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $x = 1$, $3 \times 1 + 1 = 4$ : la droite passe bien par $A$. A est la droite $d$ elle-même, qui ne passe pas par $A$ car $3 \times 1 - 2 = 1 \neq 4$. B a pour coefficient directeur $-3$, C pour coefficient directeur $\frac{1}{3}$ : elles ne sont pas parallèles à $d$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $y = 3x + 1$ ».`,
    r`**Étape 1 — Exprimer $y$ en fonction de $x$ dans la première équation.**
La droite $d_1 : 2x + y - 5 = 0$ donne :
$$y = -2x + 5.$$

**Étape 2 — Substituer dans la seconde équation.**
La droite $d_2 : x - y + 2 = 0$ devient, en remplaçant $y$ par $-2x + 5$ :
$$x - (-2x + 5) + 2 = 0 \iff x + 2x - 5 + 2 = 0 \iff 3x - 3 = 0.$$
Ainsi $x = 1$, puis $y = -2 \times 1 + 5 = 3$. Le point d'intersection est $(1\,;\,3)$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
On contrôle : $2 \times 1 + 3 - 5 = 0$ et $1 - 3 + 2 = 0$. Pour B $(3\,;\,1)$ : $2 \times 3 + 1 - 5 = 2 \neq 0$. Pour C $(1\,;\,-3)$ : $2 - 3 - 5 = -6 \neq 0$. Pour D $(-1\,;\,3)$ : $-2 + 3 - 5 = -4 \neq 0$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(1\,;\,3)$ ».`,
    r`**Étape 1 — Interpréter l'absence de solution.**
Un système de deux équations de droites représente les points communs aux deux droites. Dire que le système n'admet aucune solution signifie que les deux droites n'ont aucun point d'intersection.

**Étape 2 — En déduire la position relative des droites.**
Deux droites qui ont un point commun sont sécantes : leurs équations ont des coefficients directeurs différents, comme $y = x$ et $y = -x$, et le système admet une unique solution. Si les deux droites étaient confondues, leurs équations seraient équivalentes, par exemple $y = 2x + 1$ et $2y = 4x + 2$, et le système admettrait une infinité de solutions. Comme il n'y a aucune solution, les droites n'ont aucun point commun : elles sont parallèles et distinctes.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : des droites confondues donnent une infinité de solutions. C est fausse : des droites sécantes donnent une solution unique. D est fausse : des droites perpendiculaires se coupent en un point, donc le système aurait une solution. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « elles sont parallèles distinctes ».`,
    r`**Étape 1 — Mettre l'équation sous forme réduite.**
On isole $y$ dans $3x - 2y + 6 = 0$ :
$$-2y = -3x - 6 \iff y = \frac{3}{2}x + 3.$$
Le coefficient directeur est donc $\frac{3}{2}$ et l'ordonnée à l'origine vaut $3$. Les propositions A et B sont vraies.

**Étape 2 — Tester le point $A(2\,;\,6)$.**
On remplace $x$ par $2$ et $y$ par $6$ dans le membre de gauche :
$$3 \times 2 - 2 \times 6 + 6 = 6 - 12 + 6 = 0.$$
L'égalité est vérifiée, donc $A(2\,;\,6)$ appartient à $d$. La proposition C est vraie.

**Étape 3 — Éliminer la proposition D.**
Pour savoir si $d$ passe par l'origine $O(0\,;\,0)$, on remplace $x$ et $y$ par $0$ :
$$3 \times 0 - 2 \times 0 + 6 = 6 \neq 0.$$
L'origine n'appartient pas à $d$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite $d$ a pour coefficient directeur $\frac{3}{2}$. », la proposition B : « La droite $d$ a pour ordonnée à l'origine $3$. » et la proposition C : « Le point $A(2\,;\,6)$ appartient à $d$. ».`,
    r`**Étape 1 — Identifier les coefficients directeurs.**
La droite $d_1 : y = (m + 1)x + 2$ a pour coefficient directeur $m + 1$. La droite $d_2 : y = 3x - 5$ a pour coefficient directeur $3$.

**Étape 2 — Traduire le parallélisme.**
Deux droites sont parallèles (éventuellement confondues) si et seulement si elles ont le même coefficient directeur. Ici, comme les ordonnées à l'origine $2$ et $-5$ sont différentes, les droites ne peuvent pas être confondues : le parallélisme impose :
$$m + 1 = 3.$$
On en déduit $m = 3 - 1 = 2$.

**Étape 3 — Vérifier.**
Pour $m = 2$, $d_1 : y = 3x + 2$ et $d_2 : y = 3x - 5$. Les deux droites ont bien pour coefficient directeur $3$ et sont parallèles distinctes. La valeur $m = 2$ est unique.

> **Conclusion.** La valeur de $m$ est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la condition pour que deux droites soient confondues.**
Deux droites d'équations $y = mx + p$ et $y = m'x + p'$ sont confondues si et seulement si elles ont le même coefficient directeur et la même ordonnée à l'origine : $m = m'$ et $p = p'$.

**Étape 2 — Appliquer la condition.**
Ici $d_1 : y = 2x + 3$ et $d_2 : y = (m - 1)x + 3$. Les ordonnées à l'origine valent toutes les deux $3$, donc la condition sur $p$ est déjà satisfaite. Il reste à imposer l'égalité des coefficients directeurs :
$$m - 1 = 2,$$
d'où $m = 3$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $m = 3$, $d_2 : y = (3 - 1)x + 3 = 2x + 3$, qui est bien l'équation de $d_1$. Pour $m = 1$, $d_2 : y = 3$ (droite horizontale) ; pour $m = 2$, $d_2 : y = x + 3$ ; pour $m = -3$, $d_2 : y = -4x + 3$ : aucune n'est confondue avec $d_1$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $m = 3$ ».`,
    r`**Étape 1 — Déterminer les coefficients directeurs.**
La droite $d_1 : y = 2x + 1$ a pour coefficient directeur $2$. Pour $d_2 : ax + y - 4 = 0$, on isole $y$ :
$$y = -ax + 4,$$
donc le coefficient directeur de $d_2$ est $-a$.

**Étape 2 — Imposer le parallélisme.**
Les droites $d_1$ et $d_2$ sont parallèles si et seulement si leurs coefficients directeurs sont égaux :
$$-a = 2,$$
soit $a = -2$.

**Étape 3 — Vérifier.**
Pour $a = -2$, $d_2 : -2x + y - 4 = 0$, c'est-à-dire $y = 2x + 4$. Cette droite a le même coefficient directeur $2$ que $d_1$ et une ordonnée à l'origine différente ($4 \neq 1$) : elle est bien parallèle à $d_1$. La valeur $a = -2$ est la seule possible.

> **Conclusion.** La valeur de $a$ est $\boxed{-2}$.`,
    r`**Étape 1 — Trouver le coefficient directeur de $\Delta$.**
La droite $\Delta : 2x - y + 1 = 0$ donne, en isolant $y$ :
$$y = 2x + 1.$$
Son coefficient directeur est $2$. La droite $d$, qui est parallèle à $\Delta$, a donc le même coefficient directeur $2$ et une équation de la forme $y = 2x + p$.

**Étape 2 — Déterminer $p$ avec le point $A$.**
La droite $d$ passe par $A(1\,;\,2)$, donc :
$$2 = 2 \times 1 + p = 2 + p,$$
d'où $p = 0$. L'équation de $d$ est donc $y = 2x$.

**Étape 3 — Conclure sur l'ordonnée à l'origine.**
Dans l'écriture $y = 2x + p$, l'ordonnée à l'origine est $p = 0$. On vérifie que $A(1\,;\,2)$ appartient à $y = 2x$ : $2 \times 1 = 2$. La droite passe par l'origine du repère.

> **Conclusion.** L'ordonnée à l'origine de $d$ est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'équation d'une droite est la condition algébrique que vérifient exactement les coordonnées de ses points. Un point $M(x\,;\,y)$ appartient donc à la droite si et seulement si le couple $(x\,;\,y)$ vérifie l'équation. A est vraie.

**Étape 2 — Vérifier la proposition D et la proposition B.**
- D : pour tester l'appartenance d'un point, on remplace $x$ et $y$ par ses coordonnées dans l'équation ; si l'égalité obtenue est vraie, le point appartient à la droite. D est vraie.
- B : deux droites de la forme $y = mx + p$ et $y = m'x + p'$ sont parallèles (confondues si $p = p'$, distinctes si $p \neq p'$) exactement lorsque $m = m'$. Si $m \neq m'$, le système $mx + p = m'x + p'$ admet une solution unique et les droites sont sécantes. B est vraie.

**Étape 3 — Éliminer la proposition C.**
Un système qui admet une infinité de solutions signifie que les deux équations ont le même ensemble de solutions : les deux droites sont confondues, et non parallèles distinctes. C est fausse. Des droites parallèles distinctes donneraient, elles, un système sans aucune solution.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un point appartient à une droite si et seulement si ses coordonnées vérifient l'équation de la droite. », la proposition B : « Deux droites d'équations $y = mx + p$ et $y = m'x + p'$ sont parallèles (éventuellement confondues) si et seulement si $m = m'$. » et la proposition D : « Pour vérifier qu'un point appartient à une droite, on remplace $x$ et $y$ par ses coordonnées dans l'équation et on vérifie l'égalité. ».`,
  ],
  "2nde-droites-p1-s0": [
    r`**Étape 1 — Reconnaître la forme de l'équation.**
L'équation $y=-2x+5$ est de la forme réduite $y=mx+p$, avec $m=-2$ et $p=5$. Le coefficient directeur est le réel $m$ placé devant $x$.
**Étape 2 — Interpréter les autres nombres.**
Le nombre $5$ est l'ordonnée à l'origine : la droite coupe l'axe des ordonnées au point de coordonnées $(0\,;\,5)$. Le nombre $2$ est l'opposé du coefficient directeur, et $-\dfrac52$ n'apparaît pas dans l'équation.
**Étape 3 — Conclure.**
Le coefficient directeur vaut $-2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-2$ ».`,
    r`**Étape 1 — Identifier la forme réduite.**
La droite a pour équation $y=3x-4$, qui est de la forme $y=mx+p$ avec $m=3$ et $p=-4$.
**Étape 2 — Reconnaître l'ordonnée à l'origine.**
L'ordonnée à l'origine est le réel $p$, c'est-à-dire la valeur de $y$ lorsque $x=0$. Ici, en remplaçant $x$ par $0$, on obtient $y=3\times0-4=-4$.
**Étape 3 — Conclure.**
La droite coupe l'axe des ordonnées au point $(0\,;\,-4)$. L'ordonnée à l'origine est donc $-4$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{-4}$.`,
    r`**Étape 1 — Rappeler la forme d'une droite verticale.**
Une droite verticale est formée de points ayant tous la même abscisse. Elle possède une équation de la forme $x=k$ pour un réel $k$.
**Étape 2 — Expliquer l'absence de coefficient directeur.**
Une équation réduite $y=mx+p$ décrit une droite non verticale : pour chaque abscisse $x$, elle donne une unique ordonnée $y$. Une droite verticale $x=k$ contient une infinité de points d'ordonnées différentes pour la même abscisse $k$ : elle ne peut donc pas s'écrire $y=mx+p$.
**Étape 3 — Conclure.**
Une droite verticale ne possède pas d'équation réduite de la forme $y=mx+p$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'équation de la droite.**
Un point de coordonnées $(x\,;\,y)$ appartient à la droite $d$ d'équation $y=2x+1$ si et seulement si ses coordonnées vérifient l'égalité.
**Étape 2 — Remplacer l'abscisse.**
Pour le point d'abscisse $4$, on remplace $x$ par $4$ :
$$y=2\times4+1=8+1=9.$$
**Étape 3 — Conclure.**
Le point de $d$ d'abscisse $4$ a pour coordonnées $(4\,;\,9)$. Son ordonnée est donc $9$.

> **Conclusion.** L'ordonnée du point est $\boxed{9}$.`,
    r`**Étape 1 — Vérifier les équations de la forme $y=mx+p$.**
$y=3x-2$ est de la forme $y=mx+p$ avec $m=3$ et $p=-2$ : c'est une équation réduite valable. $y=-x+1$ s'écrit $y=(-1)x+1$ : c'est aussi une équation réduite. Enfin $y=\dfrac12$ s'écrit $y=0x+\dfrac12$ : c'est l'équation réduite d'une droite horizontale.
**Étape 2 — Écarter la droite verticale.**
$x=4$ est l'équation d'une droite verticale. Elle n'a pas de coefficient directeur et ne peut pas s'écrire sous la forme $y=mx+p$.
**Étape 3 — Conclure.**
Les équations qui sont des équations réduites de droites non verticales sont $y=3x-2$, $y=-x+1$ et $y=\dfrac12$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $y=3x-2$ », la proposition B : « $y=-x+1$ » et la proposition D : « $y=\dfrac12$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
L'équation $y=\dfrac32x-4$ est de la forme $y=mx+p$. On lit $m=\dfrac32$ et $p=-4$.
**Étape 2 — Reconnaître l'ordonnée à l'origine.**
L'ordonnée à l'origine est la valeur de $y$ pour $x=0$. En remplaçant $x$ par $0$ dans l'équation, on obtient $y=\dfrac32\times0-4=-4$.
**Étape 3 — Éliminer les autres propositions.**
$\dfrac32$ est le coefficient directeur, $4$ est l'opposé de l'ordonnée à l'origine et $-\dfrac32$ est l'opposé du coefficient directeur. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $-4$ ».`,
    r`**Étape 1 — Écrire l'équation vérifiée par $x$.**
Le point de la droite d'ordonnée $11$ a une abscisse $x$ telle que
$$-3x+2=11.$$
**Étape 2 — Résoudre l'équation.**
On soustrait $2$ aux deux membres : $-3x=9$. Puis on divise par $-3$, qui est non nul : $x=\dfrac{9}{-3}=-1$.
**Étape 3 — Vérifier.**
Pour $x=-3$, l'équation de la droite donne $y=-3\times(-3)+2=9+2=11$. La valeur $x=-3$ convient bien.

> **Conclusion.** La valeur de $x$ est $\boxed{-3}$.`,
    r`**Étape 1 — Traduire la condition.**
Un point de la droite $d$ a des coordonnées de la forme $(x\,;\,4x-7)$. On cherche $x$ tel que son ordonnée vaille $5$ :
$$4x-7=5.$$
**Étape 2 — Résoudre.**
On ajoute $7$ aux deux membres : $4x=12$. Puis on divise par $4$ : $x=3$.
**Étape 3 — Vérifier.**
Pour $x=3$, l'ordonnée vaut $4\times3-7=12-7=5$, ce qui correspond bien. Le point cherché est $(3\,;\,5)$. Son abscisse est donc $3$.

> **Conclusion.** L'abscisse cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Identifier le coefficient directeur.**
L'équation $y=7$ peut s'écrire $y=0x+7$. Elle est de la forme $y=mx+p$ avec $m=0$ et $p=7$.
**Étape 2 — Reconnaître la nature de la droite.**
Comme le coefficient directeur est nul, l'ordonnée $y$ reste égale à $7$ pour toutes les valeurs de $x$. L'ensemble des points est donc une droite horizontale, parallèle à l'axe des abscisses.
**Étape 3 — Conclure.**
La droite d'équation $y=7$ est bien horizontale et son coefficient directeur est $0$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Tester le point $A$.**
Pour $A(0\,;\,3)$ : $-2\times0+3=3$, donc $A$ appartient à $d$.
**Étape 2 — Tester $B$ et $C$.**
Pour $B(1\,;\,1)$ : $-2\times1+3=1$, donc $B$ appartient à $d$. Pour $C(2\,;\,-1)$ : $-2\times2+3=-4+3=-1$, donc $C$ appartient à $d$.
**Étape 3 — Tester $D$.**
Pour $D(-1\,;\,4)$ : $-2\times(-1)+3=2+3=5\ne4$, donc $D$ n'appartient pas à $d$. Les points qui conviennent sont $A$, $B$ et $C$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(0\,;\,3)$ », la proposition B : « $B(1\,;\,1)$ » et la proposition C : « $C(2\,;\,-1)$ ».`,
    r`**Étape 1 — Isoler $y$ dans l'équation.**
On part de $2x-3y+6=0$. On soustrait $2x+6$ aux deux membres : $-3y=-2x-6$.
**Étape 2 — Diviser par le coefficient de $y$.**
Comme $-3\ne0$, on divise les deux membres par $-3$ :
$$y=\frac{-2x-6}{-3}=\frac23x+2.$$
On vérifie que le coefficient de $x$ est bien $\dfrac23$ et que le terme constant est $2$.
**Étape 3 — Choisir la proposition.**
L'équation réduite est $y=\dfrac23x+2$, ce qui correspond à la proposition C. Les autres propositions ont un signe ou un coefficient directeur erroné.

> **Conclusion.** La bonne réponse est la proposition C : « $y=\dfrac23x+2$ ».`,
    r`**Étape 1 — Identifier l'équation.**
La droite a pour équation $y=\dfrac23x+1$. Pour trouver l'ordonnée d'un point d'abscisse $9$, on remplace $x$ par $9$.
**Étape 2 — Calculer.**
$$y=\frac23\times9+1=6+1=7.$$
**Étape 3 — Vérifier.**
Le point obtenu a pour coordonnées $(9\,;\,7)$. En reportant dans l'équation : $\dfrac23\times9+1=7$, ce qui confirme le calcul. L'ordonnée cherchée est donc $7$.

> **Conclusion.** L'ordonnée du point est $\boxed{7}$.`,
    r`**Étape 1 — Obtenir l'équation réduite.**
On part de $4x-2y+6=0$. On isole $-2y=-4x-6$, puis on divise par $-2$ :
$$y=\frac{-4x-6}{-2}=2x+3.$$
**Étape 2 — Lire le coefficient directeur et l'ordonnée à l'origine.**
Dans $y=2x+3$, le coefficient directeur est $m=2$ et l'ordonnée à l'origine est $p=3$.
**Étape 3 — Calculer la somme.**
La somme demandée vaut $m+p=2+3=5$. On vérifie que la droite passe bien par $(0\,;\,3)$ et que sa pente est $2$.

> **Conclusion.** La somme demandée est $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître une droite verticale.**
L'équation $x=5$ signifie que tous les points de la droite ont pour abscisse $5$, quelle que soit leur ordonnée. La droite est donc verticale, parallèle à l'axe des ordonnées.
**Étape 2 — Expliquer l'absence de coefficient directeur.**
Une équation réduite $y=mx+p$ décrit une droite non verticale. Ici, on ne peut pas isoler $y$ en fonction de $x$ : la droite n'a donc pas de coefficient directeur.
**Étape 3 — Choisir la proposition.**
La proposition D est correcte. Les propositions A, B et C sont fausses : le coefficient $5$ n'est pas un coefficient directeur et l'équation n'est pas de la forme $y=mx+p$.

> **Conclusion.** La bonne réponse est la proposition D : « elle est verticale et n'a pas de coefficient directeur ».`,
    r`**Étape 1 — Vérifier A.**
La droite d'équation $y=-3$ s'écrit $y=0x-3$. Son coefficient directeur est bien $0$ : A est vraie.
**Étape 2 — Vérifier B et C.**
La droite $x=2$ est verticale : elle n'a pas d'équation réduite $y=mx+p$ et la notion d'ordonnée à l'origine telle que $p$ n'y correspond pas. B est fausse. Pour $y=5x$, le terme constant est nul, donc l'ordonnée à l'origine vaut $0$ : C est vraie.
**Étape 3 — Vérifier D.**
La droite $y=-x+7$ s'écrit $y=(-1)x+7$. Son coefficient directeur est $-1$ et non $1$ : D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $y=-3$ a pour coefficient directeur $0$. » et la proposition C : « La droite d'équation $y=5x$ a pour ordonnée à l'origine $0$. ».`,
    r`**Étape 1 — Traduire l'horizontalité.**
Une droite d'équation $y=mx+p$ est horizontale si et seulement si son coefficient directeur est nul. Ici $m=m^2-9$, donc la droite est horizontale si et seulement si
$$m^2-9=0.$$
**Étape 2 — Résoudre.**
$m^2-9=(m-3)(m+3)$. Le produit est nul si et seulement si $m=3$ ou $m=-3$.
**Étape 3 — Vérifier.**
Pour $m=3$, l'équation devient $y=0x+3$, soit $y=3$, droite horizontale. Pour $m=-3$, elle devient $y=-3$, également horizontale. Les deux valeurs conviennent. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $m=3$ ou $m=-3$ ».`,
    r`**Étape 1 — Utiliser la condition d'horizontalité.**
L'équation $y=(3m-6)x+m+2$ est de la forme $y=m'x+p$ avec $m'=3m-6$ et $p=m+2$. La droite est horizontale si et seulement si $3m-6=0$.
**Étape 2 — Trouver $m$.**
$3m-6=0$ donne $3m=6$, donc $m=2$.
**Étape 3 — Calculer l'ordonnée à l'origine.**
On remplace $m$ par $2$ dans $p=m+2$ : $p=2+2=4$. L'équation de la droite est alors $y=0x+4$, soit $y=4$, et son ordonnée à l'origine vaut bien $4$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{4}$.`,
    r`**Étape 1 — Traduire l'appartenance de $A$ à la droite.**
Le point $A(2\,;\,5)$ appartient à la droite d'équation $y=(k-1)x+2k$ si et seulement si
$$5=(k-1)\times2+2k.$$
**Étape 2 — Développer et résoudre.**
On développe : $5=2k-2+2k=4k-2$. Donc $4k=7$, puis $k=\dfrac74$.
**Étape 3 — Vérifier.**
Pour $k=\dfrac74$, le coefficient vaut $k-1=\dfrac34$ et le terme constant $2k=\dfrac72$. Pour $x=2$, $y=\dfrac34\times2+\dfrac72=\dfrac32+\dfrac72=\dfrac{10}{2}=5$. La valeur $k=\dfrac74$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac74$ ».`,
    r`**Étape 1 — Traduire le passage par l'origine.**
La droite d'équation $y=(2m-1)x+(m+1)$ passe par l'origine $O(0\,;\,0)$ si et seulement si $0=(2m-1)\times0+(m+1)$, c'est-à-dire $m+1=0$.
**Étape 2 — Trouver $m$.**
On obtient $m=-1$. Le coefficient directeur de la droite est alors $2m-1$.
**Étape 3 — Calculer le coefficient directeur.**
En remplaçant $m$ par $-1$ : $2(-1)-1=-2-1=-3$. L'équation est donc $y=-3x$. On vérifie qu'elle passe par l'origine et que son coefficient directeur est $-3$.

> **Conclusion.** Le coefficient directeur est $\boxed{-3}$.`,
    r`**Étape 1 — Vérifier A.**
Pour tout réel $a$, on a $a^2\ge0$, donc $a^2+1\ge1>0$. Le coefficient directeur n'est jamais nul : la droite n'est jamais horizontale. A est vraie.
**Étape 2 — Vérifier B et C.**
La droite d'équation $x=2$ est verticale : elle ne peut pas s'écrire $y=mx+p$ et n'a donc pas d'équation réduite. B est vraie. La droite $y=0$ s'écrit $y=0x+0$ : son coefficient directeur est $0$. C est vraie.
**Étape 3 — Réfuter D.**
Une droite horizontale a pour équation $y=p$, soit $y=0x+p$ : son coefficient directeur est $0$, il n'est pas absent. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $y=(a^2+1)x+3$ n'est jamais horizontale. », la proposition B : « La droite d'équation $x=2$ ne possède pas d'équation réduite. » et la proposition C : « La droite d'équation $y=0$ a pour coefficient directeur $0$. ».`,
  ],
  "2nde-droites-p1-s1": [
    r`**Étape 1 — Appliquer la formule du coefficient directeur.**
Pour deux points distincts $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ avec $x_A\ne x_B$,
$$m=\frac{y_B-y_A}{x_B-x_A}.$$
Ici $m=\dfrac{7-3}{4-2}=\dfrac42=2$.
**Étape 2 — Vérifier la cohérence.**
En passant de $A$ à $B$, l'abscisse augmente de $2$ et l'ordonnée augmente de $4$. Le rapport est bien $2$. On peut aussi vérifier que $y=2x-1$ passe par $A$ et $B$.
**Étape 3 — Choisir la proposition.**
Le coefficient directeur vaut $2$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Calculer le coefficient directeur.**
On a $m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{8-2}{3-1}=\dfrac62=3$.
**Étape 2 — Calculer l'ordonnée à l'origine.**
On utilise $p=y_A-mx_A$ : $p=2-3\times1=2-3=-1$.
**Étape 3 — Vérifier.**
L'équation de $(AB)$ est $y=3x-1$. Pour $x=1$, on obtient $y=2$ ; pour $x=3$, on obtient $y=9-1=8$. Les deux points sont bien sur la droite.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{-1}$.`,
    r`**Étape 1 — Analyser l'égalité des abscisses.**
On donne $x_A=x_B$ et $A\ne B$. Les deux points ont la même abscisse mais des ordonnées différentes, puisque $y_A\ne y_B$.
**Étape 2 — Reconnaître la droite.**
L'ensemble des points ayant pour abscisse $x_A$ est la droite verticale d'équation $x=x_A$. Elle ne peut pas s'écrire $y=mx+p$, car une même abscisse correspondrait à une seule ordonnée.
**Étape 3 — Conclure.**
La droite $(AB)$ est bien verticale : l'affirmation est vraie. Le quotient $\dfrac{y_B-y_A}{x_B-x_A}$ serait d'ailleurs impossible à calculer, puisque son dénominateur est nul.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire le quotient.**
Le coefficient directeur de $(AB)$ est
$$m=\frac{y_B-y_A}{x_B-x_A}=\frac{0-4}{3-(-1)}.$$
**Étape 2 — Calculer.**
Le dénominateur vaut $3+1=4$, donc $m=\dfrac{-4}{4}=-1$.
**Étape 3 — Vérifier.**
L'équation de $(AB)$ est $y=-x+3$, car $p=4-(-1)\times(-1)=3$. Pour $x=3$, $y=-3+3=0$ : le point $B$ vérifie bien l'équation. Le coefficient directeur est donc $-1$.

> **Conclusion.** Le coefficient directeur est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer chaque coefficient directeur.**
Pour chaque couple, on applique $m=\dfrac{y_B-y_A}{x_B-x_A}$.
- Pour A : $m=\dfrac{5-1}{3-1}=\dfrac42=2$.
- Pour B : $m=\dfrac{6-2}{2-0}=\dfrac42=2$.
**Étape 2 — Poursuivre les calculs.**
- Pour C : $m=\dfrac{4-3}{1-(-1)}=\dfrac12$, différent de $2$.
- Pour D : $m=\dfrac{9-5}{4-2}=\dfrac42=2$.
**Étape 3 — Conclure.**
Les couples qui donnent un coefficient directeur égal à $2$ sont A, B et D. Le couple C donne $\dfrac12$, il ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(1\,;\,1)$ et $B(3\,;\,5)$ », la proposition B : « $A(0\,;\,2)$ et $B(2\,;\,6)$ » et la proposition D : « $A(2\,;\,5)$ et $B(4\,;\,9)$ ».`,
    r`**Étape 1 — Calculer le coefficient directeur.**
On a $m=\dfrac{-3-3}{2-(-1)}=\dfrac{-6}{3}=-2$.
**Étape 2 — Calculer l'ordonnée à l'origine.**
$p=y_A-mx_A=3-(-2)\times(-1)=3-2=1$.
**Étape 3 — Vérifier et choisir.**
L'équation réduite est donc $y=-2x+1$. Pour $B(2\,;\,-3)$ : $-2\times2+1=-4+1=-3$, ce qui confirme le résultat. La proposition D correspond à cette équation.

> **Conclusion.** La bonne réponse est la proposition D : « $y=-2x+1$ ».`,
    r`**Étape 1 — Calculer le coefficient directeur.**
On a $m=\dfrac{8-(-1)}{5-2}=\dfrac{8+1}{3}=\dfrac93=3$.
**Étape 2 — Calculer l'ordonnée à l'origine.**
$p=y_A-mx_A=-1-3\times2=-1-6=-7$.
**Étape 3 — Vérifier.**
L'équation de $(AB)$ est $y=3x-7$. Pour $x=2$, $y=-1$ ; pour $x=5$, $y=15-7=8$. Les deux points vérifient bien l'équation, donc $p=-7$. On contrôle ainsi que le coefficient directeur et l'ordonnée à l'origine sont cohérents avec les deux points donnés.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{-7}$.`,
    r`**Étape 1 — Calculer le coefficient directeur.**
$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{11-5}{4-1}=\dfrac63=2$.
**Étape 2 — Calculer l'ordonnée à l'origine.**
$p=y_A-mx_A=5-2\times1=5-2=3$.
**Étape 3 — Vérifier.**
La droite a pour équation $y=2x+3$. Pour $x=1$, on obtient $y=5$ ; pour $x=4$, on obtient $y=8+3=11$, ce qui correspond au point $B$. L'ordonnée à l'origine est donc bien $3$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le coefficient directeur.**
On a $y_A=y_B$, donc $y_B-y_A=0$. Comme $A\ne B$ et que les ordonnées sont égales, les abscisses sont différentes : $x_B-x_A\ne0$. Ainsi
$$m=\frac{y_B-y_A}{x_B-x_A}=\frac{0}{x_B-x_A}=0.$$
**Étape 2 — Identifier la droite.**
L'équation réduite s'écrit $y=0x+p$, soit $y=p$. Tous les points de la droite ont la même ordonnée : la droite est horizontale, parallèle à l'axe des abscisses.
**Étape 3 — Conclure.**
L'affirmation est vraie : une droite horizontale a bien un coefficient directeur, égal à $0$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Déterminer l'équation de $(AB)$.**
Avec $A(0\,;\,1)$ et $B(2\,;\,5)$, on a $m=\dfrac{5-1}{2-0}=\dfrac42=2$. Comme $A$ est sur l'axe des ordonnées, $p=1$. Donc $(AB)$ a pour équation $y=2x+1$.
**Étape 2 — Tester chaque point.**
- $C(1\,;\,3)$ : $2\times1+1=3$, donc $C$ appartient à $(AB)$.
- $D(3\,;\,6)$ : $2\times3+1=7\ne6$, donc $D$ n'appartient pas à $(AB)$.
**Étape 3 — Tester les deux derniers.**
- $E(-1\,;\,-1)$ : $2\times(-1)+1=-1$, donc $E$ appartient à $(AB)$.
- $F(4\,;\,9)$ : $2\times4+1=9$, donc $F$ appartient à $(AB)$.
Les points qui conviennent sont $C$, $E$ et $F$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C(1\,;\,3)$ », la proposition C : « $E(-1\,;\,-1)$ » et la proposition D : « $F(4\,;\,9)$ ».`,
    r`**Étape 1 — Constater l'égalité des abscisses.**
Les points $A(2\,;\,1)$ et $B(2\,;\,5)$ ont la même abscisse $2$ et des ordonnées différentes. La droite $(AB)$ est donc verticale.
**Étape 2 — Déterminer son équation.**
Tous les points de cette droite ont pour abscisse $2$, donc son équation est $x=2$. Elle ne possède pas d'équation réduite de la forme $y=mx+p$.
**Étape 3 — Choisir la proposition.**
L'équation $x=2$ correspond à la proposition A. Les équations $y=4$ et $y=2$ sont horizontales, et $y=2x-3$ passe par $A$ mais pas par $B(2\,;\,5)$.

> **Conclusion.** La bonne réponse est la proposition A : « $x=2$ ».`,
    r`**Étape 1 — Écrire le quotient.**
$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{-7-5}{4-(-2)}$.
**Étape 2 — Calculer.**
Le numérateur vaut $-12$ et le dénominateur vaut $4+2=6$, donc $m=\dfrac{-12}{6}=-2$.
**Étape 3 — Vérifier.**
L'équation de $(AB)$ est $y=-2x+1$. Pour $x=-2$, $y=4+1=5$ ; pour $x=4$, $y=-8+1=-7$. Les deux points sont bien sur la droite, donc le coefficient directeur est $-2$.

> **Conclusion.** Le coefficient directeur est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer le coefficient directeur.**
$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{-8-4}{1-(-3)}=\dfrac{-12}{4}=-3$.
**Étape 2 — Calculer l'ordonnée à l'origine.**
$p=y_A-mx_A=4-(-3)\times(-3)=4-9=-5$.
**Étape 3 — Vérifier.**
L'équation de $(AB)$ est $y=-3x-5$. Pour $A(-3\,;\,4)$ : $-3\times(-3)-5=9-5=4$. Pour $B(1\,;\,-8)$ : $-3-5=-8$. L'ordonnée à l'origine est bien $-5$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{-5}$.`,
    r`**Étape 1 — Calculer le coefficient directeur.**
$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{5-(-1)}{-1-3}=\dfrac{6}{-4}=-\dfrac32$.
**Étape 2 — Calculer l'ordonnée à l'origine.**
$p=y_A-mx_A=-1-\left(-\dfrac32\right)\times3=-1+\dfrac92=\dfrac{-2+9}{2}=\dfrac72$.
**Étape 3 — Vérifier et choisir.**
L'équation réduite est $y=-\dfrac32x+\dfrac72$. Pour $B(-1\,;\,5)$ : $\dfrac32+\dfrac72=\dfrac{10}{2}=5$. La proposition B correspond exactement à cette équation.

> **Conclusion.** La bonne réponse est la proposition B : « $y=-\dfrac32x+\dfrac72$ ».`,
    r`**Étape 1 — Déterminer l'équation de $(AB)$.**
$m=\dfrac{10-4}{3-1}=\dfrac62=3$, puis $p=4-3\times1=1$. Donc $(AB)$ a pour équation $y=3x+1$. Le coefficient directeur est $3$ : l'affirmation A est vraie. L'ordonnée à l'origine est $1$ et non $4$ : l'affirmation B est fausse.
**Étape 2 — Tester le point $C$.**
Pour $C(2\,;\,7)$ : $3\times2+1=7$. Le point $C$ appartient donc à $(AB)$ : l'affirmation C est vraie.
**Étape 3 — Tester le point $D$.**
Pour $D(-1\,;\,2)$ : $3\times(-1)+1=-2\ne2$. Le point $D$ n'appartient pas à $(AB)$ : l'affirmation D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient directeur de $(AB)$ est $3$. » et la proposition C : « Le point $C(2\,;\,7)$ appartient à la droite $(AB)$. ».`,
    r`**Étape 1 — Exprimer le coefficient directeur.**
Comme $k\ne3$, on a $x_B-x_A=3-k\ne0$. Ainsi
$$m=\frac{y_B-y_A}{x_B-x_A}=\frac{5-2}{3-k}=\frac{3}{3-k}.$$
**Étape 2 — Résoudre l'équation $m=1$.**
On veut $\dfrac{3}{3-k}=1$, soit $3=3-k$ puisque $3-k\ne0$. On obtient $k=0$.
**Étape 3 — Vérifier.**
Pour $k=0$, $A(0\,;\,2)$ et $B(3\,;\,5)$ donnent $m=\dfrac{5-2}{3-0}=\dfrac33=1$. La valeur $k=0$ convient, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $k=0$ ».`,
    r`**Étape 1 — Exprimer le coefficient directeur.**
Comme $k\ne2$, le dénominateur $k-2$ est non nul et
$$m=\frac{y_B-y_A}{x_B-x_A}=\frac{-1-3}{k-2}=\frac{-4}{k-2}.$$
**Étape 2 — Traduire la condition $m=-2$.**
On a $\dfrac{-4}{k-2}=-2$, donc $-4=-2(k-2)$, soit $k-2=2$ et $k=4$.
**Étape 3 — Vérifier.**
Pour $k=4$, $B(4\,;\,-1)$ et $A(2\,;\,3)$ donnent $m=\dfrac{-1-3}{4-2}=\dfrac{-4}{2}=-2$. La valeur obtenue est bien $k=4$.

> **Conclusion.** La valeur cherchée est $k=\boxed{4}$.`,
    r`**Étape 1 — Déterminer l'équation de $(AB)$.**
$m=\dfrac{4-2}{3-(-1)}=\dfrac24=\dfrac12$. Puis $p=2-\dfrac12\times(-1)=2+\dfrac12=\dfrac52$. Donc $(AB)$ a pour équation $y=\dfrac12x+\dfrac52$.
**Étape 2 — Chercher l'intersection avec l'axe des abscisses.**
Un point de l'axe des abscisses a pour ordonnée $0$. On résout donc
$$\frac12x+\frac52=0.$$
**Étape 3 — Résoudre.**
On isole $\dfrac12x=-\dfrac52$, puis $x=-5$. Le point d'intersection est $(-5\,;\,0)$ : la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-5$ ».`,
    r`**Étape 1 — Déterminer l'équation de $(AB)$.**
$m=\dfrac{5-2}{2-(-1)}=\dfrac33=1$, puis $p=2-1\times(-1)=3$. La droite $(AB)$ a donc pour équation $y=x+3$.
**Étape 2 — Traduire l'alignement de $C$.**
Le point $C(k\,;\,11)$ appartient à $(AB)$ si et seulement si ses coordonnées vérifient l'équation : $11=k+3$.
**Étape 3 — Résoudre et vérifier.**
On obtient $k=11-3=8$. Pour $C(8\,;\,11)$, on a bien $8+3=11$. Les points $A$, $B$ et $C$ sont alignés sur la droite d'équation $y=x+3$.

> **Conclusion.** La valeur cherchée est $k=\boxed{8}$.`,
    r`**Étape 1 — Déterminer l'équation de $(AB)$.**
$m=\dfrac{-3-5}{-2-2}=\dfrac{-8}{-4}=2$, puis $p=5-2\times2=1$. Donc $(AB)$ a pour équation $y=2x+1$. L'ordonnée à l'origine vaut $1$ : A est vraie. La droite passe par $(0\,;\,1)$ et non par l'origine : B est fausse.
**Étape 2 — Tester le point $C$.**
Pour $C(3\,;\,7)$ : $2\times3+1=7$. Le point $C$ appartient à $(AB)$ : C est vraie.
**Étape 3 — Vérifier le coefficient directeur.**
Le coefficient directeur est $2$ et non $-2$ : D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ordonnée à l'origine de $(AB)$ est $1$. » et la proposition C : « Le point $C(3\,;\,7)$ appartient à la droite $(AB)$. ».`,
  ],
  "2nde-droites-p2-s0": [
    r`**Étape 1 — Rappeler la forme d'une équation cartésienne.**
Une équation cartésienne de droite s'écrit $ax + by + c = 0$ avec $a$, $b$, $c$ réels et $(a\,;\,b) \ne (0\,;\,0)$. Pour la proposition C, on lit $a = 3$, $b = -5$ et $c = 2$ : le couple $(3\,;\,-5)$ n'est pas nul, donc C est une équation cartésienne de droite.

**Étape 2 — Écarter A et D.**
A contient le terme $x^2$ : elle n'est pas de la forme $ax + by + c = 0$. D contient $\frac{1}{x}$, qui n'existe pas pour $x = 0$ : ce n'est pas non plus une équation de la forme attendue.

**Étape 3 — Écarter B.**
Dans B, on a $a = 0$ et $b = 0$ : le couple $(a\,;\,b)$ est nul, ce qui est exclu par le théorème. De plus $0x + 0y - 5 = 0$ équivaut à $-5 = 0$, qui n'a aucune solution. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $3x - 5y + 2 = 0$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Dans $0x + 4y - 12 = 0$, on lit $a = 0$, $b = 4$ et $c = -12$. Le couple $(a\,;\,b) = (0\,;\,4)$ n'est pas le couple nul : la condition $(a\,;\,b) \ne (0\,;\,0)$ est vérifiée.

**Étape 2 — Simplifier l'équation.**
Comme $0x = 0$, l'équation devient $4y - 12 = 0$, soit $4y = 12$, puis $y = 3$. L'ensemble des points $M(x\,;\,y)$ qui la vérifient est donc l'ensemble des points d'ordonnée $3$.

**Étape 3 — Reconnaître la droite.**
Cet ensemble est une droite horizontale (parallèle à l'axe des abscisses). Le fait que le coefficient de $x$ soit nul n'empêche donc pas l'équation de définir une droite.

> **Conclusion.** La réponse est « oui » : l'équation $0x + 4y - 12 = 0$ équivaut à $y = 3$, qui est bien une droite.`,
    r`**Étape 1 — Traduire l'appartenance du point.**
Le point $M(x\,;\,3)$ appartient à la droite d'équation $2x - 4y + 6 = 0$ si et seulement si ses coordonnées vérifient l'équation. On remplace $x$ par $x$ et $y$ par $3$ :
$$2x - 4 \times 3 + 6 = 0.$$

**Étape 2 — Résoudre l'équation obtenue.**
L'équation devient $2x - 12 + 6 = 0$, soit $2x - 6 = 0$, donc $2x = 6$ et $x = 3$.

**Étape 3 — Vérifier.**
Pour $x = 3$, le point est $M(3\,;\,3)$. On calcule $2 \times 3 - 4 \times 3 + 6 = 6 - 12 + 6 = 0$ : l'égalité est bien vérifiée, donc $M(3\,;\,3)$ appartient à la droite.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Tester la proposition A.**
Pour $A(1\,;\,4)$ : $5 \times 1 - 2 \times 4 + 3 = 5 - 8 + 3 = 0$. L'égalité est vérifiée, donc $A(1\,;\,4)$ appartient à la droite d'équation $5x - 2y + 3 = 0$.

**Étape 2 — Tester B et C.**
Pour $B(0\,;\,3)$ : $5 \times 0 - 2 \times 3 + 3 = 0 - 6 + 3 = -3 \ne 0$, donc $B$ n'appartient pas à la droite. Pour $C(2\,;\,1)$ : $5 \times 2 - 2 \times 1 + 3 = 10 - 2 + 3 = 11 \ne 0$, donc $C$ n'appartient pas à la droite.

**Étape 3 — Tester D et conclure.**
Pour $D(-1\,;\,1)$ : $5 \times (-1) - 2 \times 1 + 3 = -5 - 2 + 3 = -4 \ne 0$, donc $D$ n'appartient pas à la droite. Seul le point de la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(1\,;\,4)$ ».`,
    r`**Étape 1 — Valider A et C.**
A : $a = 2$ et $b = -1$, donc $(a\,;\,b) = (2\,;\,-1) \ne (0\,;\,0)$ : c'est une équation cartésienne de droite. C : $a = -1$ et $b = 4$, donc $(a\,;\,b) = (-1\,;\,4) \ne (0\,;\,0)$ : c'est aussi une équation cartésienne de droite.

**Étape 2 — Réfuter B.**
L'équation $x^2 - y = 0$ contient le terme $x^2$ : elle n'est pas de la forme $ax + by + c = 0$ avec $a$, $b$, $c$ réels. Ce n'est donc pas une équation cartésienne de droite.

**Étape 3 — Réfuter D.**
Dans $0x + 0y + 7 = 0$, le couple des coefficients $(a\,;\,b)$ est $(0\,;\,0)$, ce qui est exclu. L'équation équivaut d'ailleurs à $7 = 0$, qui n'a aucune solution. Seules A et C conviennent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x - y + 5 = 0$ » et la proposition C : « $-x + 4y - 1 = 0$ ».`,
    r`**Étape 1 — Remplacer par les coordonnées de $A$.**
La droite $d$ passe par $A(2\,;\,-1)$, donc ses coordonnées vérifient l'équation $4x + 3y + c = 0$ :
$$4 \times 2 + 3 \times (-1) + c = 0.$$

**Étape 2 — Résoudre.**
On obtient $8 - 3 + c = 0$, soit $5 + c = 0$, donc $c = -5$. L'équation est ainsi $4x + 3y - 5 = 0$.

**Étape 3 — Vérifier.**
On remplace à nouveau : $4 \times 2 + 3 \times (-1) - 5 = 8 - 3 - 5 = 0$, l'égalité est vraie. De plus $(a\,;\,b) = (4\,;\,3) \ne (0\,;\,0)$, donc cette équation définit bien une droite.

> **Conclusion.** La valeur cherchée est $c = \boxed{-5}$.`,
    r`**Étape 1 — Utiliser la colinéarité.**
Un point $M(x\,;\,y)$ appartient à $(AB)$ si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AM}$ sont colinéaires, soit $\det(\overrightarrow{AB},\overrightarrow{AM}) = 0$. On calcule $\overrightarrow{AB} = (4 - 1\,;\,1 - 3) = (3\,;\,-2)$ et $\overrightarrow{AM} = (x - 1\,;\,y - 3)$.

**Étape 2 — Développer le déterminant.**
$$3(y - 3) - (-2)(x - 1) = 0 \iff 3y - 9 + 2x - 2 = 0 \iff 2x + 3y - 11 = 0.$$

**Étape 3 — Vérifier et écarter les autres propositions.**
En $B(4\,;\,1)$ : $2 \times 4 + 3 \times 1 - 11 = 8 + 3 - 11 = 0$, donc B passe bien par $A$ et $B$. Pour A, en $B$ : $8 - 3 + 7 = 12 \ne 0$ ; pour C, en $B$ : $12 - 2 + 3 = 13 \ne 0$ ; pour D, en $B$ : $12 + 2 - 9 = 5 \ne 0$. Ces trois droites passent par $A$ mais pas par $B$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2x + 3y - 11 = 0$ ».`,
    r`**Étape 1 — Lire les coefficients.**
Dans $3x + 2y - 5 = 0$, on a $a = 3$, $b = 2$ et $c = -5$. Comme $b = 2 \ne 0$, le cours indique que l'équation équivaut à $y = -\frac{a}{b}x - \frac{c}{b}$.

**Étape 2 — Mettre sous forme réduite.**
On obtient $y = -\frac{3}{2}x + \frac{5}{2}$. C'est l'équation d'une droite non verticale, dont le coefficient directeur vaut $-\frac{3}{2}$.

**Étape 3 — Conclure.**
Une droite verticale a une équation du type $x = k$, c'est-à-dire $ax + c = 0$ avec $b = 0$ et $a \ne 0$. Ici $b \ne 0$, donc la droite n'est pas verticale : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la droite $3x + 2y - 5 = 0$ a pour équation réduite $y = -\frac{3}{2}x + \frac{5}{2}$, elle n'est pas verticale.`,
    r`**Étape 1 — Traduire l'appartenance du point.**
Le point $A(a\,;\,2)$ appartient à la droite $d$ d'équation $2x - 3y + 6 = 0$ si et seulement si :
$$2a - 3 \times 2 + 6 = 0.$$

**Étape 2 — Résoudre.**
L'équation devient $2a - 6 + 6 = 0$, soit $2a = 0$, donc $a = 0$.

**Étape 3 — Vérifier.**
Pour $a = 0$, le point est $A(0\,;\,2)$. On calcule $2 \times 0 - 3 \times 2 + 6 = 0 - 6 + 6 = 0$ : l'égalité est vérifiée, donc $A(0\,;\,2)$ appartient bien à $d$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Tester A et B.**
En $A(1\,;\,2)$ : $2 \times 1 - 3 \times 2 + 4 = 2 - 6 + 4 = 0$, donc $A$ appartient à la droite. En $B(-2\,;\,0)$ : $2 \times (-2) - 3 \times 0 + 4 = -4 + 0 + 4 = 0$, donc $B$ appartient aussi à la droite.

**Étape 2 — Tester C et D.**
En $C(2\,;\,1)$ : $2 \times 2 - 3 \times 1 + 4 = 4 - 3 + 4 = 5 \ne 0$, donc $C$ n'appartient pas à la droite. En $D(3\,;\,3)$ : $2 \times 3 - 3 \times 3 + 4 = 6 - 9 + 4 = 1 \ne 0$, donc $D$ n'appartient pas à la droite.

**Étape 3 — Conclure.**
Les seuls points qui vérifient l'équation sont $A(1\,;\,2)$ et $B(-2\,;\,0)$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(1\,;\,2)$ » et la proposition B : « $B(-2\,;\,0)$ ».`,
    r`**Étape 1 — Appliquer la condition du cours.**
L'équation $ax + by + c = 0$ est une équation cartésienne de droite si et seulement si $(a\,;\,b) \ne (0\,;\,0)$. Ici $a = m - 2$ et $b = m - 2$. Le couple est nul si et seulement si $m - 2 = 0$, c'est-à-dire $m = 2$.

**Étape 2 — Étudier le cas $m = 2$.**
Pour $m = 2$, l'équation devient $0x + 0y + 5 = 0$, soit $5 = 0$ : elle n'a aucune solution et ne définit donc pas une droite. La proposition B est fausse et « tout réel $m$ » (proposition A) aussi.

**Étape 3 — Étudier le cas $m \ne 2$.**
Pour $m \ne 2$, on a $a = m - 2 \ne 0$, donc $(a\,;\,b) \ne (0\,;\,0)$ : l'ensemble des solutions est bien une droite, quelle que soit la position de $m$ par rapport à $2$ (que $m > 2$ ou $m < 2$). La condition est donc exactement $m \ne 2$.

> **Conclusion.** La bonne réponse est la proposition C : « $m \ne 2$ ».`,
    r`**Étape 1 — Vérifier la forme de l'équation.**
La droite passe par $A(-1\,;\,2)$ et $B(3\,;\,5)$, donc $\overrightarrow{AB} = (3 - (-1)\,;\,5 - 2) = (4\,;\,3)$. Pour l'équation $3x - 4y + c = 0$, le vecteur $(-b\,;\,a) = (4\,;\,3)$ est un vecteur directeur : il est bien colinéaire à $\overrightarrow{AB}$. La forme proposée convient.

**Étape 2 — Remplacer par les coordonnées de $A$.**
En $A(-1\,;\,2)$ : $3 \times (-1) - 4 \times 2 + c = 0$, soit $-3 - 8 + c = 0$, donc $c = 11$. L'équation est $3x - 4y + 11 = 0$.

**Étape 3 — Vérifier avec $B$.**
En $B(3\,;\,5)$ : $3 \times 3 - 4 \times 5 + 11 = 9 - 20 + 11 = 0$. L'égalité est vérifiée : la droite d'équation $3x - 4y + 11 = 0$ passe bien par $A$ et $B$.

> **Conclusion.** La valeur cherchée est $c = \boxed{11}$.`,
    r`**Étape 1 — Simplifier l'équation.**
Comme $0y = 0$, l'équation $2x - 0y + 5 = 0$ devient $2x + 5 = 0$, c'est-à-dire $2x = -5$, puis $x = -\frac{5}{2}$.

**Étape 2 — Interpréter l'ensemble des solutions.**
L'ensemble des points $M(x\,;\,y)$ qui vérifient cette équation est l'ensemble des points dont l'abscisse vaut $-\frac{5}{2}$, sans condition sur l'ordonnée. C'est une droite verticale (parallèle à l'axe des ordonnées).

**Étape 3 — Conclure.**
On a bien $b = 0$ et $a = 2 \ne 0$, ce qui correspond au cas « droite verticale » du cours. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $2x - 0y + 5 = 0$ équivaut à $x = -\frac{5}{2}$, qui est une droite verticale.`,
    r`**Étape 1 — Remplacer $x$ et $y$ par les coordonnées de $M$.**
Le point $M(t\,;\,t + 2)$ appartient à la droite $d$ d'équation $3x - y + 2 = 0$ si et seulement si :
$$3t - (t + 2) + 2 = 0.$$

**Étape 2 — Résoudre l'équation.**
On développe : $3t - t - 2 + 2 = 0$, soit $2t = 0$, donc $t = 0$.

**Étape 3 — Vérifier et écarter les autres propositions.**
Pour $t = 0$, on a $M(0\,;\,2)$ et $3 \times 0 - 2 + 2 = 0$ : le point appartient bien à $d$. Pour $t = 1$, $M(1\,;\,3)$ donne $3 - 3 + 2 = 2 \ne 0$ ; pour $t = -1$, $M(-1\,;\,1)$ donne $-3 - 1 + 2 = -2 \ne 0$. Il existe donc bien une valeur de $t$, et c'est $t = 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $t = 0$ ».`,
    r`**Étape 1 — Traduire la colinéarité.**
La droite $d$ passe par $A(2\,;\,3)$ et $B(-1\,;\,-3)$, donc $\overrightarrow{AB} = (-1 - 2\,;\,-3 - 3) = (-3\,;\,-6)$ est un vecteur directeur de $d$. Pour une équation $ax + by + c = 0$, le vecteur $(-b\,;\,a)$ est directeur, donc $(-b\,;\,2)$ doit être colinéaire à $\overrightarrow{AB}$.

**Étape 2 — Calculer $b$.**
Le déterminant de $(-b\,;\,2)$ et de $(-3\,;\,-6)$ est nul :
$$(-b) \times (-6) - 2 \times (-3) = 6b + 6 = 0,$$
d'où $b = -1$. (On peut aussi écrire que $(2\,;\,b)$ est orthogonal à $\overrightarrow{AB}$ : $2 \times (-3) + b \times (-6) = 0$ donne $b = -1$.)

**Étape 3 — Vérifier.**
L'équation est alors $2x - y + c = 0$. En $A(2\,;\,3)$ : $4 - 3 + c = 0$, donc $c = -1$. On contrôle avec $B(-1\,;\,-3)$ : $-2 + 3 - 1 = 0$. La valeur $b = -1$ convient.

> **Conclusion.** La valeur cherchée est $b = \boxed{-1}$.`,
    r`**Étape 1 — Rappeler la condition.**
L'équation $ax + by + c = 0$ définit une droite si et seulement si $(a\,;\,b) \ne (0\,;\,0)$. Elle ne définit donc pas une droite exactement lorsque $a = 0$ et $b = 0$ simultanément.

**Étape 2 — Résoudre les deux conditions.**
Ici $a = m + 4$ et $b = 3m + 12$. On a
$$m + 4 = 0 \iff m = -4 \qquad\text{et}\qquad 3m + 12 = 0 \iff m = -4.$$
Les deux coefficients s'annulent pour la même valeur $m = -4$.

**Étape 3 — Vérifier.**
Pour $m = -4$, l'équation devient $0x + 0y - 2 = 0$, soit $-2 = 0$ : elle n'a aucune solution et ne définit pas une droite. Pour toute autre valeur, par exemple $m = 0$, on obtient $4x + 12y - 2 = 0$ avec $(4\,;\,12) \ne (0\,;\,0)$ : c'est bien une droite.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Valider B et C.**
B : $2x + 1 = 0$ s'écrit $2x + 0y + 1 = 0$ avec $(a\,;\,b) = (2\,;\,0) \ne (0\,;\,0)$ : c'est une équation cartésienne de droite (verticale, $x = -\frac{1}{2}$). C : $-3y + 6 = 0$ s'écrit $0x - 3y + 6 = 0$ avec $(a\,;\,b) = (0\,;\,-3) \ne (0\,;\,0)$ : c'est aussi une équation cartésienne de droite (horizontale, $y = 2$).

**Étape 2 — Réfuter A.**
Dans $0x + 0y + 4 = 0$, le couple $(a\,;\,b)$ est $(0\,;\,0)$, ce qui est exclu. L'équation équivaut à $4 = 0$, impossible : aucun point ne la vérifie.

**Étape 3 — Réfuter D.**
L'équation $x^2 + y^2 - 1 = 0$ contient des termes en $x^2$ et $y^2$ : elle n'est pas de la forme $ax + by + c = 0$ avec $a$, $b$, $c$ réels. Ce n'est donc pas une équation cartésienne de droite.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $2x + 1 = 0$ » et la proposition C : « $-3y + 6 = 0$ ».`,
    r`**Étape 1 — Déterminer la droite $(AB)$.**
Les points $A(-2\,;\,5)$ et $B(4\,;\,5)$ ont la même ordonnée $5$. La droite $(AB)$ est donc horizontale, d'équation $y = 5$, ce qui s'écrit aussi $0x + y - 5 = 0$.

**Étape 2 — Placer le point $M$.**
Le point $M(7\,;\,y)$ appartient à $(AB)$ si et seulement si son ordonnée vaut $5$, donc $y = 5$.

**Étape 3 — Vérifier par le déterminant.**
On a $\overrightarrow{AB} = (6\,;\,0)$ et $\overrightarrow{AM} = (9\,;\,y - 5)$. La condition d'alignement donne
$$6(y - 5) - 0 \times 9 = 0 \iff y - 5 = 0 \iff y = 5.$$
Les deux méthodes concordent.

> **Conclusion.** La valeur cherchée est $y = \boxed{5}$.`,
    r`**Étape 1 — Utiliser la colinéarité.**
On calcule $\overrightarrow{AB} = (3 - 1\,;\,6 - 2) = (2\,;\,4)$. Un point $M(x\,;\,y)$ appartient à $(AB)$ si et seulement si $\det(\overrightarrow{AB},\overrightarrow{AM}) = 0$, avec $\overrightarrow{AM} = (x - 1\,;\,y - 2)$.

**Étape 2 — Développer le déterminant.**
$$2(y - 2) - 4(x - 1) = 0 \iff 2y - 4 - 4x + 4 = 0 \iff -4x + 2y = 0.$$
En divisant par $-2$, on obtient $2x - y = 0$ : c'est l'équation de la proposition C.

**Étape 3 — Vérifier et écarter les autres propositions.**
En $A(1\,;\,2)$ : pour A, $1 - 4 = -3 \ne 0$ ; pour B, $2 + 2 = 4 \ne 0$ ; pour D, $2 - 2 + 4 = 4 \ne 0$. Ces trois équations ne sont pas vérifiées par $A$. Pour C, en $B(3\,;\,6)$ : $2 \times 3 - 6 = 0$, l'égalité est vérifiée. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2x - y = 0$ ».`,
    r`**Étape 1 — Trouver une équation de $(AB)$.**
On a $\overrightarrow{AB} = (2 - 1\,;\,4 - 2) = (1\,;\,2)$. Un point $M(x\,;\,y)$ appartient à $(AB)$ si et seulement si $\det(\overrightarrow{AB},\overrightarrow{AM}) = 0$, avec $\overrightarrow{AM} = (x - 1\,;\,y - 2)$ :
$$1 \times (y - 2) - 2 \times (x - 1) = 0 \iff y - 2 - 2x + 2 = 0 \iff y = 2x.$$

**Étape 2 — Tester le point $C$.**
Pour $C(3\,;\,5)$, on calcule $2x = 2 \times 3 = 6$ et $y = 5$. Comme $5 \ne 6$, le point $C$ ne vérifie pas l'équation $y = 2x$ : il n'appartient pas à la droite $(AB)$.

**Étape 3 — Conclure.**
Les points $A$ et $B$ définissent la droite $(AB)$, et $C$ n'est pas sur cette droite : les trois points ne sont pas alignés.

> **Conclusion.** La réponse est « non » : $C(3\,;\,5)$ ne vérifie pas l'équation $y = 2x$ de la droite $(AB)$.`,
  ],
  "2nde-droites-p2-s1": [
    r`**Étape 1 — Isoler $y$.**
Dans $4x - 2y + 6 = 0$, le coefficient de $y$ est $b = -2 \ne 0$ : l'équation réduite existe. On isole $y$ :
$$-2y = -4x - 6 \iff y = 2x + 3.$$

**Étape 2 — Contrôler avec les formules du cours.**
On a $a = 4$, $b = -2$ et $c = 6$, donc $m = -\frac{a}{b} = -\frac{4}{-2} = 2$ et $p = -\frac{c}{b} = -\frac{6}{-2} = 3$. On retrouve bien $y = 2x + 3$.

**Étape 3 — Écarter les autres propositions.**
A $y = -2x + 3$ a un coefficient directeur de mauvais signe ; C $y = 2x - 3$ a une ordonnée à l'origine de mauvais signe ; D $y = -2x - 3$ se trompe sur les deux signes. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $y = 2x + 3$ ».`,
    r`**Étape 1 — Identifier $a$, $b$ et $c$.**
Dans $5x + 2y - 1 = 0$, on lit $a = 5$, $b = 2$ et $c = -1$. Comme $b \ne 0$, la droite n'est pas verticale et son coefficient directeur vaut $m = -\frac{a}{b}$.

**Étape 2 — Calculer le coefficient directeur.**
$$m = -\frac{5}{2} = -2{,}5.$$
L'équation réduite est donc $y = -2{,}5x + \frac{1}{2}$, puisque $p = -\frac{c}{b} = \frac{1}{2}$.

**Étape 3 — Vérifier.**
En isolant $y$ : $2y = -5x + 1$, puis $y = -2{,}5x + 0{,}5$. Le coefficient directeur est bien $-2{,}5$.

> **Conclusion.** Le coefficient directeur est $\boxed{-2.5}$.`,
    r`**Étape 1 — Repérer le cas $b = 0$.**
Dans $7x + 3 = 0$, on a $a = 7$, $b = 0$ et $c = 3$. Le coefficient de $y$ est nul : le cours indique que la droite est verticale.

**Étape 2 — Simplifier l'équation.**
L'équation équivaut à $7x = -3$, soit $x = -\frac{3}{7}$. L'ensemble des points qui la vérifient est l'ensemble des points d'abscisse $-\frac{3}{7}$.

**Étape 3 — Conclure.**
Une droite verticale ne peut pas s'écrire $y = mx + p$ : son équation réduite n'existe pas. L'affirmation proposée est donc fausse.

> **Conclusion.** La réponse est « faux » : $7x + 3 = 0$ équivaut à $x = -\frac{3}{7}$, droite verticale qui n'a pas d'équation réduite.`,
    r`**Étape 1 — Simplifier l'équation.**
Dans $5y + 15 = 0$, on a $a = 0$ et $b = 5 \ne 0$. En isolant $y$ :
$$5y = -15 \iff y = -3.$$

**Étape 2 — Reconnaître la nature de la droite.**
L'ensemble des points tels que $y = -3$ est l'ensemble des points d'ordonnée $-3$ : c'est une droite horizontale. Son équation réduite est $y = -3$, de coefficient directeur $0$ et d'ordonnée à l'origine $-3$.

**Étape 3 — Écarter les autres propositions.**
A est fausse : une droite verticale a pour équation $x = k$, pas $y = -3$. C et D sont fausses : le coefficient directeur vaut $0$ et non $5$, et l'ordonnée à l'origine vaut $-3$ et non $5$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « horizontale ».`,
    r`**Étape 1 — Valider A et B.**
Une équation réduite de droite est de la forme $y = mx + p$. A : $y = 2x - 3$ a la forme attendue, avec $m = 2$ et $p = -3$ : elle convient. B : $y = 4$ s'écrit $y = 0x + 4$, avec $m = 0$ et $p = 4$ : c'est l'équation réduite d'une droite horizontale, elle convient aussi.

**Étape 2 — Réfuter C.**
$x = 5$ est l'équation d'une droite verticale. Elle n'est pas de la forme $y = mx + p$ : une droite verticale n'a pas d'équation réduite. C est fausse.

**Étape 3 — Réfuter D.**
$2x + 3y = 6$ n'est pas une équation réduite : $y$ n'y est pas isolé. C'est une équation cartésienne, qui donne $y = -\frac{2}{3}x + 2$ après transformation. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $y = 2x - 3$ » et la proposition B : « $y = 4$ ».`,
    r`**Étape 1 — Identifier $b$ et $c$.**
Dans $3x - 4y + 2 = 0$, on lit $a = 3$, $b = -4$ et $c = 2$. Comme $b \ne 0$, l'équation réduite existe et l'ordonnée à l'origine vaut $p = -\frac{c}{b}$.

**Étape 2 — Calculer $p$.**
$$p = -\frac{2}{-4} = \frac{2}{4} = \frac{1}{2} = 0{,}5.$$
L'équation réduite est $y = \frac{3}{4}x + 0{,}5$.

**Étape 3 — Vérifier.**
Si on isole $y$ : $-4y = -3x - 2$, puis $y = \frac{3}{4}x + 0{,}5$. Pour $x = 0$, l'équation cartésienne donne $-4y + 2 = 0$, soit $y = 0{,}5$ : c'est bien l'ordonnée à l'origine.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{0.5}$.`,
    r`**Étape 1 — Appliquer les formules du cours.**
Dans $6x + 3y - 9 = 0$, on a $a = 6$, $b = 3 \ne 0$ et $c = -9$. Donc
$$m = -\frac{a}{b} = -\frac{6}{3} = -2 \qquad\text{et}\qquad p = -\frac{c}{b} = -\frac{-9}{3} = 3.$$

**Étape 2 — Écrire l'équation réduite.**
On obtient $y = -2x + 3$. Vérification directe : $3y = -6x + 9$, donc $y = -2x + 3$.

**Étape 3 — Écarter les autres propositions.**
A $y = 2x + 3$ se trompe sur le signe du coefficient directeur. B $y = -2x - 3$ se trompe sur le signe de l'ordonnée à l'origine. D $y = -6x + 9$ oublie de diviser $a$ et $c$ par $b$ (en réalité par $-b$). Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $y = -2x + 3$ ».`,
    r`**Étape 1 — Simplifier l'équation.**
Dans $4y - 1 = 0$, on a $a = 0$ et $b = 4 \ne 0$. En isolant $y$ :
$$4y = 1 \iff y = \frac{1}{4}.$$

**Étape 2 — Interpréter.**
L'ensemble des points vérifiant $y = \frac{1}{4}$ est l'ensemble des points d'ordonnée $\frac{1}{4}$ : c'est une droite horizontale. Son équation réduite est $y = 0x + \frac{1}{4}$, de coefficient directeur $0$.

**Étape 3 — Conclure.**
L'équation ne fait pas apparaître $x$ et fixe seulement $y$ : la droite est bien horizontale, l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $4y - 1 = 0$ équivaut à $y = \frac{1}{4}$, qui est une droite horizontale.`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Dans $7x - 2y + 3 = 0$, on a $a = 7$, $b = -2 \ne 0$ et $c = 3$. Donc
$$m = -\frac{a}{b} = -\frac{7}{-2} = \frac{7}{2} = 3{,}5.$$

**Étape 2 — Calculer l'ordonnée à l'origine.**
$$p = -\frac{c}{b} = -\frac{3}{-2} = \frac{3}{2} = 1{,}5.$$
L'équation réduite est donc $y = \frac{7}{2}x + \frac{3}{2}$.

**Étape 3 — Additionner et vérifier.**
On a $m + p = \frac{7}{2} + \frac{3}{2} = \frac{10}{2} = 5$. Contrôle : en $x = 0$, l'équation cartésienne donne $-2y + 3 = 0$, donc $y = 1{,}5 = p$ ; en $x = 2$, $y = 7 + 1{,}5 = 8{,}5$ et $7 \times 2 - 2 \times 8{,}5 + 3 = 14 - 17 + 3 = 0$.

> **Conclusion.** On obtient $m + p = \boxed{5}$.`,
    r`**Étape 1 — Valider A.**
$3x - y - 2 = 0 \iff -y = -3x + 2 \iff y = 3x - 2$. La proposition A est une équation cartésienne de la droite donnée.

**Étape 2 — Valider B.**
$6x - 2y - 4 = 0 \iff -2y = -6x + 4 \iff y = 3x - 2$. La proposition B convient aussi (on pouvait aussi diviser l'équation par $2$ pour retrouver $3x - y - 2 = 0$).

**Étape 3 — Réfuter C et D.**
C : $3x + y - 2 = 0 \iff y = -3x + 2$ : le coefficient directeur est $-3$ et non $3$. D : $-3x + y - 2 = 0 \iff y = 3x + 2$ : le coefficient directeur est bon mais l'ordonnée à l'origine vaut $2$ et non $-2$. Seules A et B conviennent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3x - y - 2 = 0$ » et la proposition B : « $6x - 2y - 4 = 0$ ».`,
    r`**Étape 1 — Exprimer le coefficient directeur en fonction de $a$.**
Dans $ax + 4y - 8 = 0$, on a $b = 4 \ne 0$. Le coefficient directeur vaut donc
$$m = -\frac{a}{b} = -\frac{a}{4}.$$

**Étape 2 — Résoudre l'équation.**
On impose $m = -2$ :
$$-\frac{a}{4} = -2 \iff a = 8.$$

**Étape 3 — Vérifier et écarter les autres propositions.**
Pour $a = 8$ : $8x + 4y - 8 = 0 \iff 4y = -8x + 8 \iff y = -2x + 2$, donc le coefficient directeur est bien $-2$. B $a = -8$ donnerait $m = 2$ ; C $a = 2$ donnerait $m = -\frac{1}{2}$ ; D $a = -2$ donnerait $m = \frac{1}{2}$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $8$ ».`,
    r`**Étape 1 — Écrire l'équation réduite.**
Dans $mx + 3y - 6 = 0$, on a $b = 3 \ne 0$, donc l'équation réduite existe :
$$3y = -mx + 6 \iff y = -\frac{m}{3}x + 2.$$
Le coefficient directeur est $-\frac{m}{3}$ et l'ordonnée à l'origine vaut $2$.

**Étape 2 — Imposer la condition « horizontale ».**
Une droite horizontale a un coefficient directeur nul : $-\frac{m}{3} = 0$, ce qui équivaut à $m = 0$.

**Étape 3 — Vérifier.**
Pour $m = 0$, l'équation devient $3y - 6 = 0$, soit $y = 2$ : c'est bien une droite horizontale. Pour $m = 3$ par exemple, on obtient $3x + 3y - 6 = 0$, soit $y = -x + 2$, droite oblique.

> **Conclusion.** La valeur cherchée est $m = \boxed{0}$.`,
    r`**Étape 1 — Tester l'origine du repère.**
Le point $O(0\,;\,0)$ appartient à la droite d'équation $2x - 5y + 1 = 0$ si et seulement si $2 \times 0 - 5 \times 0 + 1 = 0$. Or ce calcul donne $1 \ne 0$ : l'origine n'appartient pas à la droite.

**Étape 2 — Retrouver par l'équation réduite.**
On a $b = -5 \ne 0$, donc $p = -\frac{c}{b} = -\frac{1}{-5} = \frac{1}{5}$. L'équation réduite est $y = \frac{2}{5}x + \frac{1}{5}$. La droite coupe l'axe des ordonnées au point $\left(0\,;\,\frac{1}{5}\right)$ et non en $O$.

**Étape 3 — Conclure.**
L'ordonnée à l'origine n'est pas nulle : la droite ne passe pas par l'origine. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la droite $2x - 5y + 1 = 0$ a pour équation réduite $y = \frac{2}{5}x + \frac{1}{5}$, son ordonnée à l'origine vaut $\frac{1}{5} \ne 0$.`,
    r`**Étape 1 — Passer en forme cartésienne.**
L'équation réduite est $y = \frac{5}{2}x - 1$. En multipliant les deux membres par $2$ :
$$2y = 5x - 2 \iff 5x - 2y - 2 = 0.$$

**Étape 2 — Vérifier avec les formules.**
Dans $5x - 2y - 2 = 0$, on a $a = 5$, $b = -2$ et $c = -2$. Donc $m = -\frac{a}{b} = \frac{5}{2}$ et $p = -\frac{c}{b} = -\frac{-2}{-2} = -1$ : on retrouve bien l'équation réduite de départ.

**Étape 3 — Écarter les autres propositions.**
B $5x + 2y - 2 = 0$ donne $m = -\frac{5}{2}$ ; C $2x - 5y - 2 = 0$ donne $m = \frac{2}{5}$ ; D $5x - 2y + 2 = 0$ donne $p = 1$ et non $-1$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $5x - 2y - 2 = 0$ ».`,
    r`**Étape 1 — Calculer $m_1$.**
Pour $d_1 : 2x - 3y + 6 = 0$, on a $a = 2$ et $b = -3 \ne 0$, donc
$$m_1 = -\frac{a}{b} = -\frac{2}{-3} = \frac{2}{3}.$$
L'équation réduite de $d_1$ est $y = \frac{2}{3}x + 2$.

**Étape 2 — Calculer $m_2$.**
Pour $d_2 : 3x + 2y - 4 = 0$, on a $a = 3$ et $b = 2 \ne 0$, donc
$$m_2 = -\frac{a}{b} = -\frac{3}{2}.$$
L'équation réduite de $d_2$ est $y = -\frac{3}{2}x + 2$.

**Étape 3 — Multiplier.**
$$m_1 \times m_2 = \frac{2}{3} \times \left(-\frac{3}{2}\right) = -1.$$
Les numérateurs et dénominateurs se simplifient : le produit vaut exactement $-1$.

> **Conclusion.** On obtient $m_1 \times m_2 = \boxed{-1}$.`,
    r`**Étape 1 — Traduire la condition « verticale ».**
Dans $(m - 4)x + (2m + 6)y - 5 = 0$, on a $a = m - 4$ et $b = 2m + 6$. Une droite est verticale lorsque $b = 0$ et $a \ne 0$ : l'équation se réduit alors à $ax + c = 0$, soit $x = -\frac{c}{a}$.

**Étape 2 — Résoudre $b = 0$.**
$$2m + 6 = 0 \iff 2m = -6 \iff m = -3.$$
Pour $m = -3$, on a $a = -3 - 4 = -7 \ne 0$ : la condition $a \ne 0$ est bien vérifiée.

**Étape 3 — Vérifier.**
Pour $m = -3$, l'équation devient $-7x + 0y - 5 = 0$, soit $x = -\frac{5}{7}$ : c'est une droite verticale, dont l'équation réduite n'existe pas. La valeur $m = -3$ convient.

> **Conclusion.** La valeur cherchée est $m = \boxed{-3}$.`,
    r`**Étape 1 — Valider A et B.**
A : la droite d'équation $x = 4$ est verticale ; son équation n'est pas de la forme $y = mx + p$, elle n'a donc pas d'équation réduite : A est vraie. B : en multipliant $y = -\frac{3}{2}x + 1$ par $2$, on obtient $2y = -3x + 2$, soit $3x + 2y - 2 = 0$. Réciproquement, dans $3x + 2y - 2 = 0$, $m = -\frac{3}{2}$ et $p = -\frac{-2}{2} = 1$ : B est vraie.

**Étape 2 — Réfuter C.**
$5y + 2 = 0$ équivaut à $y = -\frac{2}{5}$ : c'est une droite horizontale, et non verticale. C est fausse.

**Étape 3 — Réfuter D.**
Pour $4x + 5y - 2 = 0$, on a $a = 4$ et $b = 5$, donc le coefficient directeur vaut $m = -\frac{4}{5}$ et non $\frac{4}{5}$ : D est fausse (erreur de signe). Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x = 4$ n'a pas d'équation réduite. » et la proposition B : « La droite d'équation $y = -\frac{3}{2}x + 1$ a pour équation cartésienne $3x + 2y - 2 = 0$. ».`,
    r`**Étape 1 — Transformer l'équation réduite.**
La droite a pour équation $y = 2x - 3$, soit $2x - y - 3 = 0$. La proposition A est donc une équation cartésienne de cette droite.

**Étape 2 — Reconnaître les équations proportionnelles.**
En multipliant $2x - y - 3 = 0$ par $-1$, on obtient $-2x + y + 3 = 0$ : la proposition B convient. En la multipliant par $2$, on obtient $4x - 2y - 6 = 0$ : la proposition C convient aussi.

**Étape 3 — Tester D.**
$2x + y - 3 = 0$ équivaut à $y = -2x + 3$ : le coefficient directeur est $-2 \ne 2$ et l'ordonnée à l'origine vaut $3 \ne -3$. La proposition D n'est pas une équation cartésienne de la droite $y = 2x - 3$ : c'est elle qui répond à la question.

> **Conclusion.** La bonne réponse est la proposition D : « $2x + y - 3 = 0$ ».`,
    r`**Étape 1 — Obtenir une équation cartésienne de $(AB)$.**
On calcule $\overrightarrow{AB} = (4 - (-2)\,;\,-1 - 5) = (6\,;\,-6)$. Un point $M(x\,;\,y)$ appartient à $(AB)$ si et seulement si $\det(\overrightarrow{AB},\overrightarrow{AM}) = 0$, avec $\overrightarrow{AM} = (x + 2\,;\,y - 5)$ :
$$6(y - 5) - (-6)(x + 2) = 0 \iff 6y - 30 + 6x + 12 = 0 \iff 6x + 6y - 18 = 0.$$
En divisant par $6$ : $x + y - 3 = 0$.

**Étape 2 — Passer à l'équation réduite.**
Dans $x + y - 3 = 0$, on a $b = 1 \ne 0$, donc $y = -x + 3$. L'ordonnée à l'origine est $p = 3$.

**Étape 3 — Vérifier.**
On contrôle avec les deux points : en $A(-2\,;\,5)$, $-(-2) + 3 = 5$ ; en $B(4\,;\,-1)$, $-4 + 3 = -1$. L'équation réduite est bien $y = -x + 3$, donc $p = 3$.

> **Conclusion.** L'ordonnée à l'origine vaut $p = \boxed{3}$.`,
    r`**Étape 1 — Calculer $p$ avec la formule du cours.**
Dans $3x - 2y + 4 = 0$, on lit $a = 3$, $b = -2 \ne 0$ et $c = 4$. L'ordonnée à l'origine vaut
$$p = -\frac{c}{b} = -\frac{4}{-2} = 2.$$

**Étape 2 — Vérifier en isolant $y$.**
On a $-2y = -3x - 4$, donc $y = \frac{3}{2}x + 2$. Pour $x = 0$, on obtient $y = 2$ : la droite coupe l'axe des ordonnées au point $(0\,;\,2)$.

**Étape 3 — Conclure.**
La valeur trouvée est bien $2$, qui correspond à l'ordonnée à l'origine annoncée dans l'énoncé. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : la droite $3x - 2y + 4 = 0$ a pour équation réduite $y = \frac{3}{2}x + 2$, donc son ordonnée à l'origine vaut $2$.`,
  ],
  "2nde-droites-p2-s2": [
    r`**Étape 1 — Rappeler le critère de proportionnalité.**
Deux équations cartésiennes $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont proportionnelles lorsqu'il existe un réel $\lambda \ne 0$ tel que $a' = \lambda a$, $b' = \lambda b$ et $c' = \lambda c$. Elles décrivent alors exactement la même droite.

**Étape 2 — Tester la proposition A.**
En multipliant les trois coefficients de $2x - 3y + 5 = 0$ par $2$, on obtient $4x - 6y + 10 = 0$. La proposition A est donc proportionnelle à l'équation de départ, avec le rapport $\lambda = 2$.

**Étape 3 — Écarter B, C et D.**
B $4x + 6y + 10 = 0$ : le coefficient de $y$ vaut $+6$ alors que $-3 \times 2 = -6$, donc B ne convient pas. C $2x - 3y + 10 = 0$ : pour $\lambda = 1$ sur $x$ et $y$, le terme constant devrait rester $5$ et non devenir $10$. D $-4x + 6y + 10 = 0$ : les deux premiers coefficients imposent $\lambda = -2$, mais alors le terme constant devrait être $-2 \times 5 = -10$ et non $10$.

> **Conclusion.** La bonne réponse est la proposition A : « $4x - 6y + 10 = 0$ ».`,
    r`**Étape 1 — Lire les coefficients de la seconde équation.**
L'équation de référence est $3x + 2y - 3 = 0$, de coefficients $(3\,;\,2\,;\,-3)$. L'équation cherchée est $ax + 4y - 6 = 0$.

**Étape 2 — Trouver le rapport de proportionnalité.**
Pour que les deux équations soient proportionnelles, les coefficients de $y$ et les termes constants doivent avoir le même rapport : $4 = \lambda \times 2$ et $-6 = \lambda \times (-3)$. Dans les deux cas, on trouve $\lambda = 2$.

**Étape 3 — Calculer $a$ et vérifier.**
Le coefficient de $x$ doit donc vérifier $a = \lambda \times 3 = 2 \times 3 = 6$. L'équation devient $6x + 4y - 6 = 0$, qui est bien $2 \times (3x + 2y - 3) = 0$ : les deux équations sont proportionnelles.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Comparer les deux équations.**
La première équation est $x + y - 1 = 0$, de coefficients $(1\,;\,1\,;\,-1)$. La seconde est $2x + 2y - 2 = 0$, de coefficients $(2\,;\,2\,;\,-2)$.

**Étape 2 — Calculer le rapport.**
En multipliant les trois coefficients de la première équation par $2$, on obtient $2 \times 1 = 2$, $2 \times 1 = 2$ et $2 \times (-1) = -2$. La seconde équation est donc exactement $2(x + y - 1) = 0$.

**Étape 3 — Interpréter.**
Comme $2 \ne 0$, l'égalité $2(x + y - 1) = 0$ équivaut à $x + y - 1 = 0$ : les deux équations ont le même ensemble de solutions. Elles sont proportionnelles et représentent la même droite.

> **Conclusion.** La réponse est « vrai » : les deux équations sont proportionnelles et décrivent la même droite.`,
    r`**Étape 1 — Tester A.**
En multipliant $x - 2y + 3 = 0$ par $2$, on obtient $2x - 4y + 6 = 0$. La proposition A est donc proportionnelle, avec $\lambda = 2$.

**Étape 2 — Tester B.**
En multipliant $x - 2y + 3 = 0$ par $-3$, on obtient $-3x + 6y - 9 = 0$. La proposition B est donc proportionnelle, avec $\lambda = -3$.

**Étape 3 — Réfuter C et D.**
Pour C $x - 2y - 3 = 0$, les coefficients de $x$ et $y$ imposent $\lambda = 1$, mais le terme constant vaut $-3$ au lieu de $3$ : ce n'est pas proportionnel. Pour D $2x + 4y + 6 = 0$, le coefficient de $y$ est $+4$ alors que $-2 \times 2 = -4$ : ce n'est pas proportionnel non plus.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x - 4y + 6 = 0$ » et la proposition B : « $-3x + 6y - 9 = 0$ ».`,
    r`**Étape 1 — Calculer les rapports des coefficients.**
Pour passer de $3x - y + 2 = 0$ à $-6x + 2y - 4 = 0$, on calcule le rapport pour chaque coefficient : $\frac{-6}{3} = -2$, $\frac{2}{-1} = -2$ et $\frac{-4}{2} = -2$.

**Étape 2 — Conclure à la proportionnalité.**
Les trois rapports sont égaux à $\lambda = -2$. La seconde équation s'obtient donc en multipliant la première par $-2$ : $-2(3x - y + 2) = -6x + 2y - 4$. Les deux équations sont proportionnelles de rapport $-2$ et décrivent la même droite.

**Étape 3 — Écarter les autres propositions.**
A (rapport $2$) donnerait $6x - 2y + 4 = 0$ ; C est contraire au calcul précédent ; D (rapport $-\frac{1}{2}$) donnerait $-\frac{3}{2}x + \frac{1}{2}y - 1 = 0$, qui n'est pas la seconde équation. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « sont proportionnelles de rapport $-2$ ».`,
    r`**Étape 1 — Utiliser les coefficients de $x$ et de $y$.**
L'équation de référence est $2x - 3y + 1 = 0$ et l'équation cherchée est $4x - 6y + c = 0$. Pour le coefficient de $x$, le rapport vaut $\lambda = \frac{4}{2} = 2$. Pour celui de $y$, on a bien $\frac{-6}{-3} = 2$ : le même rapport convient.

**Étape 2 — En déduire le terme constant.**
La proportionnalité exige que le terme constant soit multiplié par le même nombre $\lambda = 2$. On doit donc avoir $c = 2 \times 1 = 2$.

**Étape 3 — Vérifier.**
Pour $c = 2$, l'équation est $4x - 6y + 2 = 0$, soit $2(2x - 3y + 1) = 0$. Comme $2 \ne 0$, elle est équivalente à $2x - 3y + 1 = 0$ : la droite décrite est bien la même.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Comparer les coefficients.**
Pour $3x + y - 2 = 0$ et $-6x - 2y + 5 = 0$, on calcule les rapports en passant de la première à la seconde : $\frac{-6}{3} = -2$ pour $x$ et $\frac{-2}{1} = -2$ pour $y$.

**Étape 2 — Contrôler le terme constant.**
Les deux premiers rapports sont égaux à $-2$. Si les équations étaient proportionnelles, le terme constant de la seconde devrait donc valoir $-2 \times (-2) = 4$.

**Étape 3 — Conclure.**
Or ce terme constant vaut $5 \ne 4$. Les trois coefficients ne sont pas proportionnels : les deux équations ne décrivent pas la même droite (elles définissent deux droites parallèles distinctes).

> **Conclusion.** La réponse est « faux » : les deux équations ne sont pas proportionnelles.`,
    r`**Étape 1 — Tester A et B.**
A : $2(x + 3y - 2) = 2x + 6y - 4$, on retrouve $2x + 6y - 4 = 0$ avec $\lambda = 2$ : A convient. B : $-1 \times (x + 3y - 2) = -x - 3y + 2$, on retrouve l'équation B avec $\lambda = -1$ : B convient.

**Étape 2 — Tester D.**
D : en multipliant $x + 3y - 2 = 0$ par $-\frac{1}{2}$, on obtient $-\frac{1}{2}x - \frac{3}{2}y + 1 = 0$ : D convient avec $\lambda = -\frac{1}{2}$.

**Étape 3 — Tester C.**
C : les coefficients de $x$ et de $y$, $3$ et $9$, sont bien $3$ fois ceux de $x + 3y - 2 = 0$. Mais le terme constant devrait alors être $3 \times (-2) = -6$, alors qu'il vaut $-5$. C n'est donc pas proportionnelle à l'équation de départ : elle ne décrit pas la même droite.

> **Conclusion.** La bonne réponse est la proposition C : « $3x + 9y - 5 = 0$ ».`,
    r`**Étape 1 — Déterminer le rapport de proportionnalité.**
La droite $d$ a pour équation $5x - 2y + 4 = 0$. Dans l'équation $15x - 6y + k = 0$, les rapports des coefficients de $x$ et de $y$ valent $\frac{15}{5} = 3$ et $\frac{-6}{-2} = 3$. Le rapport est donc $\lambda = 3$.

**Étape 2 — Calculer $k$.**
Pour que les deux équations soient proportionnelles, le terme constant doit être multiplié par le même rapport : $k = 3 \times 4 = 12$.

**Étape 3 — Vérifier.**
Avec $k = 12$, l'équation $15x - 6y + 12 = 0$ s'écrit $3(5x - 2y + 4) = 0$. Comme $3 \ne 0$, elle équivaut à $5x - 2y + 4 = 0$ : c'est bien une équation de $d$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Tester le couple A.**
A : en multipliant $x - y + 1 = 0$ par $-2$, on obtient $-2x + 2y - 2 = 0$. Les deux équations de A sont proportionnelles (rapport $-2$).

**Étape 2 — Tester le couple C.**
C : en multipliant $2x - y + 3 = 0$ par $2$, on obtient $4x - 2y + 6 = 0$. Les deux équations de C sont proportionnelles (rapport $2$).

**Étape 3 — Réfuter B et D.**
B : pour $x$ et $y$, le rapport est $\frac{3}{1} = 3$ et $\frac{6}{2} = 3$, mais le terme constant devrait valoir $3 \times (-3) = -9$ et non $-10$ : B ne convient pas. D : les coefficients de $x$ sont égaux (rapport $1$) mais ceux de $y$ sont opposés (rapport $-1$), donc aucun réel $\lambda$ ne convient : D ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x - y + 1 = 0$ et $-2x + 2y - 2 = 0$ » et la proposition C : « $4x - 2y + 6 = 0$ et $2x - y + 3 = 0$ ».`,
    r`**Étape 1 — Trouver le rapport.**
L'équation de référence est $(m - 1)x + 3y - 2 = 0$ et la seconde est $4x + 6y - 4 = 0$. Pour les coefficients de $y$ et les termes constants, les rapports valent $\frac{6}{3} = 2$ et $\frac{-4}{-2} = 2$. La seconde équation doit donc être $2$ fois la première.

**Étape 2 — Résoudre en $m$.**
Le coefficient de $x$ de la seconde équation est $4$, donc $4 = 2(m - 1)$. On en déduit $m - 1 = 2$, puis $m = 3$.

**Étape 3 — Vérifier.**
Pour $m = 3$, la première équation devient $(3 - 1)x + 3y - 2 = 0$, soit $2x + 3y - 2 = 0$. En la multipliant par $2$, on obtient $4x + 6y - 4 = 0$, qui est bien la seconde équation.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Traduire la colinéarité.**
Un point $M(x\,;\,y)$ appartient à la droite passant par $A(2\,;\,-1)$ et de vecteur directeur $\vec{u}(1\,;\,2)$ si et seulement si $\overrightarrow{AM}(x - 2\,;\,y + 1)$ est colinéaire à $\vec{u}$. Le déterminant doit être nul :
$$1 \times (y + 1) - 2 \times (x - 2) = 0 \iff y + 1 - 2x + 4 = 0 \iff 2x - y - 5 = 0.$$

**Étape 2 — Contrôler par le point et le vecteur.**
Pour $2x - y - 5 = 0$, avec $A(2\,;\,-1)$ : $2 \times 2 - (-1) - 5 = 4 + 1 - 5 = 0$. Un vecteur directeur est $(-b\,;\,a) = (1\,;\,2) = \vec{u}$ : la proposition D convient.

**Étape 3 — Écarter A, B et C.**
A $x + 2y = 0$ et C $2x + y - 3 = 0$ passent par $A$, mais leurs vecteurs directeurs $(-2\,;\,1)$ et $(-1\,;\,2)$ ne sont pas colinéaires à $(1\,;\,2)$. B $x - 2y - 10 = 0$ ne passe pas par $A$, car $2 - 2 \times (-1) - 10 = 2 + 2 - 10 = -6 \ne 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $2x - y - 5 = 0$ ».`,
    r`**Étape 1 — Traduire l'appartenance d'un point.**
Soit $M(x\,;\,y)$ un point du plan. Il appartient à la droite d'équation $ax + by + c = 0$ si et seulement si $ax + by + c = 0$. Il appartient à la droite d'équation $\lambda ax + \lambda by + \lambda c = 0$ si et seulement si $\lambda(ax + by + c) = 0$.

**Étape 2 — Utiliser $\lambda \ne 0$.**
Un produit $\lambda \times (ax + by + c)$ est nul si et seulement si $\lambda = 0$ ou $ax + by + c = 0$. Comme $\lambda \ne 0$ par hypothèse, on a l'équivalence :
$$\lambda(ax + by + c) = 0 \iff ax + by + c = 0.$$

**Étape 3 — Conclure.**
Les deux équations ont donc exactement le même ensemble de solutions. De plus, comme $(a\,;\,b) \ne (0\,;\,0)$ et $\lambda \ne 0$, le couple $(\lambda a\,;\,\lambda b)$ n'est pas nul : la seconde équation est bien une équation cartésienne de la même droite.

> **Conclusion.** La réponse est « vrai » : multiplier les trois coefficients par un réel $\lambda \ne 0$ donne une équation équivalente décrivant la même droite.`,
    r`**Étape 1 — Déterminer le rapport de proportionnalité.**
Comparons $(k + 2)x + 4y - 6 = 0$ et $6x + 8y - 12 = 0$. Les rapports des coefficients de $y$ et des termes constants valent $\frac{8}{4} = 2$ et $\frac{-12}{-6} = 2$. La seconde équation est donc $2$ fois la première.

**Étape 2 — Résoudre l'équation en $k$.**
Le coefficient de $x$ doit vérifier $6 = 2(k + 2)$, soit $k + 2 = 3$, donc $k = 1$.

**Étape 3 — Vérifier.**
Pour $k = 1$, la première équation devient $(1 + 2)x + 4y - 6 = 0$, soit $3x + 4y - 6 = 0$. En la multipliant par $2$, on obtient $6x + 8y - 12 = 0$, qui est bien la seconde équation.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Tester A et B.**
A : $2(3x - 4y + 2) = 6x - 8y + 4$, donc A est proportionnelle avec $\lambda = 2$. B : $-1(3x - 4y + 2) = -3x + 4y - 2$, donc B est proportionnelle avec $\lambda = -1$.

**Étape 2 — Tester C.**
C : $3(3x - 4y + 2) = 9x - 12y + 6$, donc C est proportionnelle avec $\lambda = 3$.

**Étape 3 — Tester D.**
D : le coefficient de $x$ est $3$, comme dans $3x - 4y + 2 = 0$, ce qui imposerait $\lambda = 1$. Mais le coefficient de $y$ vaut $+4$ au lieu de $-4$, et le terme constant vaut $-2$ au lieu de $2$ : aucun réel $\lambda$ ne convient. D n'est donc pas proportionnelle à l'équation de $d$.

> **Conclusion.** La bonne réponse est la proposition D : « $3x + 4y - 2 = 0$ ».`,
    r`**Étape 1 — Déterminer le rapport à partir du terme constant.**
Les équations sont $(m - 2)x + (m + 1)y - 5 = 0$ et $6x + 15y - 15 = 0$. Le rapport des termes constants vaut $\frac{-15}{-5} = 3$. La seconde équation doit donc être $3$ fois la première.

**Étape 2 — Écrire les deux conditions sur $m$.**
Pour le coefficient de $x$ : $6 = 3(m - 2)$, soit $m - 2 = 2$, donc $m = 4$. Pour le coefficient de $y$ : $15 = 3(m + 1)$, soit $m + 1 = 5$, donc $m = 4$. Les deux conditions donnent la même valeur.

**Étape 3 — Vérifier.**
Pour $m = 4$, la première équation devient $(4 - 2)x + (4 + 1)y - 5 = 0$, soit $2x + 5y - 5 = 0$. En la multipliant par $3$, on obtient $6x + 15y - 15 = 0$ : les deux équations sont bien proportionnelles.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Remplacer $m$ par $2$.**
Pour $m = 2$, la première équation devient $(2 + 1)x + 3y - 2 = 0$, soit $3x + 3y - 2 = 0$. La seconde est $6x + 9y - 6 = 0$.

**Étape 2 — Comparer les rapports.**
En passant de la première à la seconde, les rapports valent $\frac{6}{3} = 2$ pour $x$, $\frac{9}{3} = 3$ pour $y$ et $\frac{-6}{-2} = 3$ pour le terme constant. Ils ne sont pas tous égaux : il n'existe aucun réel $\lambda$ tel que la seconde soit $\lambda$ fois la première.

**Étape 3 — Retrouver la valeur correcte de $m$.**
Les coefficients de $y$ et les termes constants imposent $\lambda = 3$. Il faudrait alors $3(m + 1) = 6$, soit $m + 1 = 2$, donc $m = 1$, et non $m = 2$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : pour $m = 2$, les deux équations ne sont pas proportionnelles.`,
    r`**Étape 1 — Sens direct.**
Supposons qu'il existe $\lambda \ne 0$ tel que $a' = \lambda a$, $b' = \lambda b$ et $c' = \lambda c$. Alors l'équation $a'x + b'y + c' = 0$ s'écrit $\lambda(ax + by + c) = 0$. Comme $\lambda \ne 0$, elle équivaut à $ax + by + c = 0$ : les deux équations décrivent la même droite.

**Étape 2 — Sens réciproque.**
Si les deux équations décrivent la même droite, leurs vecteurs normaux $(a\,;\,b)$ et $(a'\,;\,b')$ sont colinéaires : il existe $\lambda \ne 0$ tel que $a' = \lambda a$ et $b' = \lambda b$. En choisissant un point $M_0(x_0\,;\,y_0)$ de la droite, on a $a'x_0 + b'y_0 + c' = 0$ et $ax_0 + by_0 + c = 0$. En remplaçant $a'$ et $b'$, on obtient $\lambda(ax_0 + by_0) + c' = 0$, donc $c' = \lambda c$.

**Étape 3 — Écarter B, C et D.**
B et C ne sont que des cas particuliers ($\lambda = 1$ ou $\lambda = -1$) : ils ne sont pas nécessaires. D est faux car il autorise deux rapports différents $\lambda$ et $\mu$ : par exemple $x + y - 1 = 0$ et $2x + 2y - 3 = 0$ ($\lambda = 2$, $\mu = 3$) ne sont pas proportionnelles et décrivent deux droites parallèles distinctes.

> **Conclusion.** La bonne réponse est la proposition A : « il existe $\lambda \ne 0$ tel que $a' = \lambda a$, $b' = \lambda b$ et $c' = \lambda c$ ».`,
    r`**Étape 1 — Utiliser le terme constant.**
Les équations sont $(k - 2)x + (k + 2)y - 3 = 0$ et $6x + 14y - 6 = 0$. Le rapport des termes constants vaut $\frac{-6}{-3} = 2$. La seconde équation doit donc être $2$ fois la première.

**Étape 2 — Résoudre les deux conditions.**
Pour $x$ : $6 = 2(k - 2)$, soit $k - 2 = 3$, donc $k = 5$. Pour $y$ : $14 = 2(k + 2)$, soit $k + 2 = 7$, donc $k = 5$. Les deux conditions sont compatibles et donnent $k = 5$.

**Étape 3 — Vérifier.**
Pour $k = 5$, la première équation devient $(5 - 2)x + (5 + 2)y - 3 = 0$, soit $3x + 7y - 3 = 0$. En la multipliant par $2$, on obtient $6x + 14y - 6 = 0$, qui est bien la seconde équation.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Tester B.**
En multipliant $2x - 3y + 4 = 0$ par $2$, on obtient $4x - 6y + 8 = 0$. La proposition B est donc proportionnelle, avec $\lambda = 2$.

**Étape 2 — Tester D.**
En multipliant $2x - 3y + 4 = 0$ par $-\frac{1}{2}$, on obtient $-x + \frac{3}{2}y - 2 = 0$. La proposition D est donc proportionnelle, avec $\lambda = -\frac{1}{2}$.

**Étape 3 — Réfuter A et C.**
A $4x + 6y - 8 = 0$ : les coefficients de $x$ et du terme constant imposent $\lambda = 2$, mais alors le coefficient de $y$ devrait être $2 \times (-3) = -6$ et non $+6$ : A ne convient pas. C $6x - 9y + 10 = 0$ : les coefficients de $x$ et de $y$ imposent $\lambda = 3$, mais le terme constant devrait être $3 \times 4 = 12$ et non $10$ : C ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $4x - 6y + 8 = 0$ » et la proposition D : « $-x + \frac{3}{2}y - 2 = 0$ ».`,
  ],
  "2nde-droites-p3-s0": [
    r`**Étape 1 — Rappeler la définition.**
Un vecteur directeur $\vec{u}$ d'une droite $d$ est un vecteur non nul tel que, pour tous points distincts $A$ et $B$ de $d$, le vecteur $\overrightarrow{AB}$ soit colinéaire à $\vec{u}$.

**Étape 2 — Interpréter géométriquement.**
Dire que $\overrightarrow{AB}$ est colinéaire à $\vec{u}$ signifie que les deux vecteurs ont la même direction. Le vecteur $\vec{u}$ donne donc la direction de la droite $d$, sans fixer de point ni imposer une longueur particulière.

**Étape 3 — Éliminer les distracteurs.**
A décrit un vecteur normal, pas un vecteur directeur. C confond vecteur et point. D est faux : un vecteur directeur peut avoir n'importe quelle norme non nulle, par exemple $2$ ou $5$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « il donne la direction de la droite $d$ ».`,
    r`**Étape 1 — Appliquer le théorème du cours.**
Pour une droite $ax+by+c=0$ avec $(a\,;\,b) \ne (0\,;\,0)$, un vecteur directeur est $\vec{u}(-b\,;\,a)$. Ici $a=2$ et $b=-3$.

**Étape 2 — Calculer les coordonnées.**
$-b=-(-3)=3$ et $a=2$, donc $\vec{u}(3\,;\,2)$ est un vecteur directeur de $d$.

**Étape 3 — Éliminer les distracteurs.**
A est le couple $(a\,;\,b)=(2\,;\,-3)$ : c'est un vecteur normal, pas un directeur. B et D ne sont pas colinéaires à $(3\,;\,2)$ : leurs déterminants respectifs avec $(3\,;\,2)$ valent $-2 \times 2-3 \times 3=-13$ et $2 \times 2-3 \times 3=-5$, tous deux non nuls. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(3\,;\,2)$ ».`,
    r`**Étape 1 — Utiliser le théorème.**
Pour $d : ax+by+c=0$ avec $(a\,;\,b) \ne (0\,;\,0)$, le vecteur $\vec{u}(-b\,;\,a)$ est un vecteur directeur.

**Étape 2 — Tester le vecteur $(a\,;\,b)$ par le déterminant.**
Le déterminant de $(a\,;\,b)$ et de $(-b\,;\,a)$ vaut $a \times a-b \times (-b)=a^2+b^2$. Comme $(a\,;\,b) \ne (0\,;\,0)$, on a $a^2+b^2>0$.

**Étape 3 — Conclure.**
Le déterminant n'est jamais nul : $(a\,;\,b)$ n'est pas colinéaire à un vecteur directeur, donc n'est jamais un vecteur directeur. C'est en fait un vecteur normal. La réponse est non.

> **Conclusion.** La réponse est « non » : le vecteur $(a\,;\,b)$ n'est pas un vecteur directeur de $d : ax+by+c=0$.`,
    r`**Étape 1 — Relire la définition.**
Un vecteur directeur d'une droite est, par définition, un vecteur non nul $\vec{u}$ tel que les vecteurs $\overrightarrow{AB}$ formés par deux points distincts de la droite soient colinéaires à $\vec{u}$.

**Étape 2 — Étudier le cas du vecteur nul.**
Le vecteur $\vec{0}$ est colinéaire à tous les vecteurs, mais il est exclu par la condition « non nul ». Il ne peut donc pas donner une direction.

**Étape 3 — Éliminer les distracteurs.**
A et C contredisent la définition. D donne une justification fausse, car $\vec{0}$ est au contraire colinéaire à tout vecteur. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Non, un vecteur directeur est par définition non nul. ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $4x+y-7=0$, on lit $a=4$, $b=1$ et $c=-7$.

**Étape 2 — Calculer le vecteur directeur.**
Le vecteur $\vec{u}(-b\,;\,a)$ vaut donc $\vec{u}(-1\,;\,4)$.

**Étape 3 — Répondre à la question.**
L'abscisse de $\vec{u}$ est $-1$ et son ordonnée est $4$. La question demande l'ordonnée : celle-ci vaut $4$. On peut vérifier que $a(-b)+ba=4 \times (-1)+1 \times 4=0$.

> **Conclusion.** L'ordonnée du vecteur directeur est $\boxed{4}$.`,
    r`**Étape 1 — Calculer un vecteur directeur de référence.**
Pour $d : 2x-3y+1=0$, on a $a=2$ et $b=-3$, donc $\vec{u}(-b\,;\,a)=(3\,;\,2)$ est un vecteur directeur de $d$.

**Étape 2 — Tester la colinéarité.**
Le vecteur $(2\,;\,-3)$ serait directeur si et seulement s'il était colinéaire à $(3\,;\,2)$. Or son déterminant avec $(3\,;\,2)$ vaut $2 \times 2-(-3) \times 3=4+9=13$.

**Étape 3 — Conclure.**
Comme $13 \ne 0$, les vecteurs ne sont pas colinéaires : $(2\,;\,-3)$ n'est pas un vecteur directeur. C'est le vecteur normal $(a\,;\,b)$. La réponse est non.

> **Conclusion.** La réponse est « non » : le vecteur $(2\,;\,-3)$ n'est pas un vecteur directeur de $d : 2x-3y+1=0$.`,
    r`**Étape 1 — Trouver un vecteur directeur de référence.**
Pour $2x-3y+1=0$, on a $a=2$, $b=-3$, donc $\vec{u}(-b\,;\,a)=(3\,;\,2)$ est un vecteur directeur.

**Étape 2 — Tester chaque proposition.**
A : $(3\,;\,2)$ est directeur. B : $(-3\,;\,-2)=-1 \times (3\,;\,2)$ est colinéaire à $\vec{u}$ et non nul, donc directeur. C : $(6\,;\,4)=2 \times (3\,;\,2)$ est aussi directeur.

**Étape 3 — Éliminer D.**
D : le déterminant de $(2\,;\,-3)$ et de $(3\,;\,2)$ vaut $2 \times 2-(-3) \times 3=13 \ne 0$, donc $(2\,;\,-3)$ n'est pas directeur. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $(3\,;\,2)$ », la proposition B : « $(-3\,;\,-2)$ » et la proposition C : « $(6\,;\,4)$ ».`,
    r`**Étape 1 — Rappeler la propriété des vecteurs directeurs.**
Si $\vec{u}$ est un vecteur directeur de $d$, alors les vecteurs directeurs de $d$ sont exactement les vecteurs $\lambda \vec{u}$ avec $\lambda \ne 0$.

**Étape 2 — Vérifier la proposition B.**
Pour $\lambda=-2$, qui est non nul, le vecteur $-2\vec{u}$ est colinéaire à $\vec{u}$ et non nul. C'est donc un vecteur directeur de $d$.

**Étape 3 — Éliminer les distracteurs.**
A est le vecteur nul, exclu. C et D ajoutent un vecteur $\vec{w}$ non colinéaire à $\vec{u}$ : la somme n'est alors pas colinéaire à $\vec{u}$ et ne peut pas être directrice. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-2\vec{u}$ ».`,
    r`**Étape 1 — Lire les coefficients.**
Dans $x+2y-5=0$, on a $a=1$, $b=2$ et $c=-5$.

**Étape 2 — Calculer le vecteur directeur.**
Le vecteur $\vec{u}(-b\,;\,a)$ vaut $\vec{u}(-2\,;\,1)$.

**Étape 3 — Additionner les coordonnées.**
La somme des coordonnées vaut $-2+1=-1$. On peut vérifier que $\vec{u}(-2\,;\,1)$ est bien directeur en calculant $a(-b)+b \times a=1 \times (-2)+2 \times 1=-2+2=0$. Tout vecteur non nul colinéaire à $(-2\,;\,1)$, par exemple $(2\,;\,-1)$, est aussi directeur.

> **Conclusion.** La somme des coordonnées est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $\overrightarrow{AB}$.**
$x_B-x_A=4-1=3$ et $y_B-y_A=5-2=3$. Donc $\overrightarrow{AB}(3\,;\,3)$.

**Étape 2 — Utiliser la définition.**
Pour tous points distincts $A$ et $B$ de la droite $(AB)$, le vecteur $\overrightarrow{AB}$ est colinéaire à lui-même et non nul. Il est donc un vecteur directeur de la droite $(AB)$.

**Étape 3 — Éliminer les distracteurs.**
B, C et D ne sont pas colinéaires à $(3\,;\,3)$. Leurs déterminants avec $(3\,;\,3)$ valent respectivement $3 \times 3-1 \times 3=6$, $1 \times 3-3 \times 3=-6$ et $5 \times 3-2 \times 3=9$, tous non nuls. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(3\,;\,3)$ ».`,
    r`**Étape 1 — Trouver un vecteur directeur de $d$.**
Pour $2x-5y+1=0$, on a $a=2$, $b=-5$, donc $\vec{u}(-b\,;\,a)=(5\,;\,2)$ est un vecteur directeur de $d$.

**Étape 2 — Traduire la condition.**
Le vecteur $(m\,;\,3)$ est directeur de $d$ si et seulement s'il est colinéaire à $(5\,;\,2)$. Leur déterminant doit donc être nul : $m \times 2-3 \times 5=0$.

**Étape 3 — Résoudre et vérifier.**
$2m-15=0$, donc $m=\dfrac{15}{2}=7{,}5$. Le vecteur $(7{,}5\,;\,3)$ est bien colinéaire à $(5\,;\,2)$ car $7{,}5 \times 2-3 \times 5=15-15=0$.

> **Conclusion.** On a $m=\boxed{7.5}$.`,
    r`**Étape 1 — Trouver un vecteur directeur de référence.**
Pour $3x-5y+4=0$, on a $a=3$, $b=-5$, donc $\vec{u}(-b\,;\,a)=(5\,;\,3)$ est un vecteur directeur de $d$.

**Étape 2 — Calculer le déterminant.**
Le déterminant de $(1\,;\,2)$ et de $(5\,;\,3)$ vaut $1 \times 3-2 \times 5=3-10=-7$.

**Étape 3 — Conclure.**
Comme $-7 \ne 0$, le vecteur $(1\,;\,2)$ n'est pas colinéaire à $(5\,;\,3)$ : il n'est donc pas un vecteur directeur de $d$. La réponse est non.

> **Conclusion.** La réponse est « non » : le vecteur $(1\,;\,2)$ n'est pas un vecteur directeur de $d : 3x-5y+4=0$.`,
    r`**Étape 1 — Trouver un vecteur directeur de référence.**
Pour $3x-4y+2=0$, on a $a=3$, $b=-4$, donc $\vec{u}(-b\,;\,a)=(4\,;\,3)$ est un vecteur directeur de $d$.

**Étape 2 — Tester A, B et C.**
A : $(4\,;\,3)$ est directeur. B : $(-4\,;\,-3)=-1 \times (4\,;\,3)$ est non nul et colinéaire à $\vec{u}$, donc directeur. C : $(8\,;\,6)=2 \times (4\,;\,3)$ est aussi directeur.

**Étape 3 — Éliminer D.**
D : le déterminant de $(3\,;\,4)$ et de $(4\,;\,3)$ vaut $3 \times 3-4 \times 4=9-16=-7 \ne 0$, donc $(3\,;\,4)$ n'est pas directeur. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $(4\,;\,3)$ », la proposition B : « $(-4\,;\,-3)$ » et la proposition C : « $(8\,;\,6)$ ».`,
    r`**Étape 1 — Traduire l'appartenance de $A$ à $d$.**
Le point $A(2\,;\,-1)$ appartient à $d : 3x+2y+c=0$ si et seulement si ses coordonnées vérifient l'équation : $3 \times 2+2 \times (-1)+c=0$.

**Étape 2 — Calculer.**
$6-2+c=0$, soit $4+c=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $c=-4$. La droite a pour équation $3x+2y-4=0$, et pour $A(2\,;\,-1)$ : $3 \times 2+2 \times (-1)-4=6-2-4=0$, ce qui confirme le résultat.

> **Conclusion.** On a $c=\boxed{-4}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $(m+2)x-y+4=0$, on a $a=m+2$ et $b=-1$.

**Étape 2 — Appliquer la formule du directeur.**
Un vecteur directeur est $\vec{u}(-b\,;\,a)$. Ici $-b=1$ et $a=m+2$, donc $\vec{u}(1\,;\,m+2)$ est un vecteur directeur de $d$.

**Étape 3 — Éliminer les distracteurs.**
A est le couple $(a\,;\,b)=(m+2\,;\,-1)$, vecteur normal. C et D ne sont pas colinéaires à $(1\,;\,m+2)$ en général : par exemple pour $m=0$, $(1\,;\,2)$ est directeur, tandis que $(-1\,;\,2)$ et $(2\,;\,1)$ ne le sont pas. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(1\,;\,m+2)$ ».`,
    r`**Étape 1 — Exprimer un vecteur directeur.**
Pour $(m-1)x+2y+3=0$, on a $a=m-1$ et $b=2$, donc $\vec{u}(-b\,;\,a)=(-2\,;\,m-1)$ est un vecteur directeur de $d$.

**Étape 2 — Imposer la colinéarité.**
Le vecteur $(2\,;\,1)$ est directeur de $d$ si et seulement s'il est colinéaire à $(-2\,;\,m-1)$. Le déterminant doit être nul : $2 \times (m-1)-1 \times (-2)=0$.

**Étape 3 — Résoudre et vérifier.**
$2m-2+2=0$, donc $2m=0$ et $m=0$. Alors $d$ a pour équation $-x+2y+3=0$, de vecteur directeur $(-2\,;\,-1)$, bien colinéaire à $(2\,;\,1)$.

> **Conclusion.** On a $m=\boxed{0}$.`,
    r`**Étape 1 — Utiliser la propriété fondamentale.**
Si $\vec{u}$ est un vecteur directeur d'une droite $d$, alors tous les vecteurs $\lambda \vec{u}$ avec $\lambda \ne 0$ sont aussi des vecteurs directeurs de $d$.

**Étape 2 — Montrer qu'il y en a une infinité.**
Il existe des réels non nuls en quantité infinie : par exemple $\lambda=1$, $\lambda=2$, $\lambda=3$, etc. Les vecteurs $\vec{u}$, $2\vec{u}$, $3\vec{u}$ sont deux à deux distincts et tous directeurs de $d$.

**Étape 3 — Conclure.**
Une droite possède donc une infinité de vecteurs directeurs : la réponse est oui. On peut aussi les changer en leurs opposés, qui sont directeurs eux aussi.

> **Conclusion.** La réponse est « oui » : une droite admet une infinité de vecteurs directeurs, obtenus en multipliant un directeur par tout réel $\lambda \ne 0$.`,
    r`**Étape 1 — Calculer $\overrightarrow{AB}$ et $\overrightarrow{AC}$.**
$\overrightarrow{AB}(3-1\,;\,6-2)=(2\,;\,4)$ et $\overrightarrow{AC}(5-1\,;\,k-2)=(4\,;\,k-2)$.

**Étape 2 — Traduire l'alignement.**
Les points $A$, $B$ et $C$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, c'est-à-dire si leur déterminant est nul : $2 \times (k-2)-4 \times 4=0$.

**Étape 3 — Résoudre et vérifier.**
$2k-4-16=0$, donc $2k=20$ et $k=10$. Alors $\overrightarrow{AC}(4\,;\,8)=2\overrightarrow{AB}(2\,;\,4)$, ce qui confirme l'alignement.

> **Conclusion.** On a $k=\boxed{10}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Pour $d : ax+by+c=0$ avec $(a\,;\,b) \ne (0\,;\,0)$, le vecteur $\vec{u}(-b\,;\,a)$ est un vecteur directeur de $d$.

**Étape 2 — Étudier la proposition C.**
Le vecteur $(b\,;\,-a)$ est égal à $-\vec{u}$. Il est non nul, car $\vec{u}$ l'est, et colinéaire à $\vec{u}$ : c'est donc aussi un vecteur directeur de $d$. C est vraie.

**Étape 3 — Réfuter les autres propositions.**
A est fausse : $(a\,;\,b)$ est un vecteur normal, et son déterminant avec $\vec{u}$ vaut $a^2+b^2>0$. B est fausse : $(-b\,;\,a)=\vec{0}$ imposerait $a=b=0$, exclu. D est fausse : un vecteur non nul quelconque n'est pas forcément colinéaire à $\vec{u}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Le vecteur $(b\,;\,-a)$ est un vecteur directeur de $d$. ».`,
    r`**Étape 1 — Caractériser un vecteur directeur.**
Pour $d : ax+by+c=0$, le vecteur $\vec{u}(x\,;\,y)$ est directeur si et seulement si $ax+by=0$, car il est alors orthogonal au vecteur normal $(a\,;\,b)$. Ici $a=m+1$ et $b=m-2$.

**Étape 2 — Appliquer au vecteur $(3\,;\,-1)$.**
On doit avoir $(m+1) \times 3+(m-2) \times (-1)=0$, soit $3m+3-m+2=0$.

**Étape 3 — Résoudre et vérifier.**
$2m+5=0$, donc $m=-\dfrac{5}{2}=-2{,}5$. Alors $a=-1{,}5$ et $b=-4{,}5$ ne sont pas nuls tous les deux, et $(-1{,}5) \times 3+(-4{,}5) \times (-1)=-4{,}5+4{,}5=0$.

> **Conclusion.** On a $m=\boxed{-2.5}$.`,
  ],
  "2nde-droites-p3-s1": [
    r`**Étape 1 — Écrire l'équation sous forme générale.**
La droite $y=3x-2$ équivaut à $3x-y-2=0$. On a donc $a=3$ et $b=-1$.

**Étape 2 — Appliquer la formule du vecteur directeur.**
Un vecteur directeur est $\vec{u}(-b\,;\,a)=(1\,;\,3)$. On retrouve la règle : pour $y=mx+p$, le vecteur $(1\,;\,m)$ est directeur.

**Étape 3 — Éliminer les distracteurs.**
A est le couple $(3\,;\,-2)$, qui mélange le coefficient et l'ordonnée à l'origine. C échange les coordonnées de $(1\,;\,3)$. D a une abscisse négative : le déterminant de $(-1\,;\,3)$ et de $(1\,;\,3)$ vaut $-1 \times 3-3 \times 1=-6 \ne 0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(1\,;\,3)$ ».`,
    r`**Étape 1 — Reconnaître la forme $y=mx+p$.**
La droite a pour équation $y=-2x+5$, qui est de la forme $y=mx+p$ avec $m=-2$ et $p=5$.

**Étape 2 — Identifier la pente.**
Dans cette forme, la pente de la droite est le coefficient $m$ placé devant $x$. Ici, la pente vaut donc $-2$.

**Étape 3 — Vérifier.**
Le vecteur directeur $(1\,;\,m)$ vaut $(1\,;\,-2)$ : lorsqu'on augmente l'abscisse de $1$, l'ordonnée diminue de $2$. L'ordonnée à l'origine $5$ n'intervient pas dans la pente.

> **Conclusion.** La pente de la droite est $\boxed{-2}$.`,
    r`**Étape 1 — Passer à la forme générale.**
L'équation $y=4x+1$ s'écrit $4x-y+1=0$, avec $a=4$ et $b=-1$.

**Étape 2 — Calculer un vecteur directeur.**
Un vecteur directeur est $\vec{u}(-b\,;\,a)=(1\,;\,4)$. Le vecteur $(1\,;\,4)$ est donc bien un vecteur directeur de $d$.

**Étape 3 — Conclure.**
On peut aussi lire directement la pente : $m=4$, et pour $y=mx+p$ le vecteur $(1\,;\,m)$ est directeur. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $\vec{u}(1\,;\,4)$ est un vecteur directeur de $d : y=4x+1$.`,
    r`**Étape 1 — Transformer l'équation.**
L'équation $y=mx+p$ équivaut à $mx-y+p=0$. On identifie $a=m$ et $b=-1$.

**Étape 2 — Appliquer la formule.**
Un vecteur directeur de $ax+by+c=0$ est $(-b\,;\,a)$. Ici, $-b=1$ et $a=m$, donc $(1\,;\,m)$ est un vecteur directeur de $d$.

**Étape 3 — Éliminer les distracteurs.**
A $(1\,;\,-m)$ correspondrait à la pente $-m$. B $(m\,;\,1)$ échange les coordonnées. D $(m\,;\,-1)$ est le couple $(a\,;\,b)$, qui est un vecteur normal et non un directeur. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(1\,;\,m)$ ».`,
    r`**Étape 1 — Identifier la forme de l'équation.**
La droite est donnée sous la forme $y=mx+p$ avec $m=-\dfrac{1}{2}$ et $p=3$.

**Étape 2 — Lire la pente.**
La pente est le coefficient directeur $m$, c'est-à-dire $-\dfrac{1}{2}$. En écriture décimale, $-\dfrac{1}{2}=-0{,}5$.

**Étape 3 — Vérifier.**
Le vecteur directeur $(1\,;\,m)$ vaut $\left(1\,;\,-\dfrac{1}{2}\right)$ : quand l'abscisse augmente de $2$, l'ordonnée diminue de $1$, ce qui correspond bien à une pente de $-0{,}5$.

> **Conclusion.** La pente de la droite est $\boxed{-0.5}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $y=2x-1$ s'écrit $2x-y-1=0$. On a donc $a=2$, $b=-1$ et $c=-1$.

**Étape 2 — Calculer le vecteur directeur.**
Un vecteur directeur est $\vec{u}(-b\,;\,a)=(1\,;\,2)$. On vérifie que la pente lue dans $y=2x-1$ est bien $2$.

**Étape 3 — Éliminer les distracteurs.**
A $(2\,;\,-1)$ est le couple $(a\,;\,b)$ : c'est un vecteur normal, pas un directeur. B $(-1\,;\,2)$ a un déterminant $(-1) \times 2-2 \times 1=-4$ avec $(1\,;\,2)$. D $(-2\,;\,1)=-(2\,;\,-1)$ est aussi normal. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(1\,;\,2)$ ».`,
    r`**Étape 1 — Écrire la formule de la pente.**
Pour deux points $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ avec $x_A \ne x_B$, la pente de $(AB)$ est $m=\dfrac{y_B-y_A}{x_B-x_A}$.

**Étape 2 — Remplacer par les coordonnées.**
Ici $x_B-x_A=4-1=3$ et $y_B-y_A=11-2=9$. Donc $m=\dfrac{9}{3}$.

**Étape 3 — Calculer et vérifier.**
$m=3$. Le vecteur directeur $\overrightarrow{AB}(3\,;\,9)$ est bien colinéaire à $(1\,;\,3)$, ce qui confirme une pente égale à $3$.

> **Conclusion.** La pente de la droite $(AB)$ est $\boxed{3}$.`,
    r`**Étape 1 — Relier vecteur directeur et pente.**
Pour une droite d'équation $y=mx+p$, un vecteur directeur est $(1\,;\,m)$. Ici le vecteur directeur donné est $(1\,;\,-3)$.

**Étape 2 — Identifier $m$.**
En comparant la deuxième coordonnée, on lit $m=-3$. La pente de la droite est donc $-3$.

**Étape 3 — Conclure.**
L'affirmation est vraie. On peut vérifier que le vecteur $(1\,;\,-3)$ a bien une variation d'ordonnée de $-3$ pour une variation d'abscisse de $1$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : une droite de vecteur directeur $(1\,;\,-3)$ a pour pente $-3$.`,
    r`**Étape 1 — Lire les pentes des deux premières droites.**
A : $y=2x+1$ est de la forme $y=mx+p$ avec $m=2$. B : $y=2x-5$ a aussi pour pente $2$. A et B conviennent.

**Étape 2 — Étudier C.**
C : $2x-y+3=0$ équivaut à $y=2x+3$, donc la pente vaut $2$. C convient.

**Étape 3 — Éliminer D.**
D : $y=-2x+1$ a pour pente $-2 \ne 2$. D ne convient pas. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $y=2x+1$ », la proposition B : « $y=2x-5$ » et la proposition C : « $2x-y+3=0$ ».`,
    r`**Étape 1 — Isoler $y$.**
L'équation $3x-4y+5=0$ donne $-4y=-3x-5$, puis en divisant par $-4$ : $y=\dfrac{3}{4}x+\dfrac{5}{4}$.

**Étape 2 — Identifier la pente.**
La droite est maintenant sous la forme $y=mx+p$ avec $m=\dfrac{3}{4}$. La pente vaut donc $\dfrac{3}{4}=0{,}75$.

**Étape 3 — Vérifier.**
Un vecteur directeur est $(1\,;\,m)=\left(1\,;\,\dfrac{3}{4}\right)$, ou encore $(4\,;\,3)$ en multipliant par $4$. La pente de $(4\,;\,3)$ est bien $\dfrac{3}{4}$.

> **Conclusion.** La pente de la droite est $\boxed{0.75}$.`,
    r`**Étape 1 — Utiliser la forme $y=mx+p$.**
La pente est $m=-2$, donc l'équation cherchée est de la forme $y=-2x+p$, où $p$ reste à déterminer.

**Étape 2 — Imposer le passage par $A(1\,;\,2)$.**
Le point $A$ appartient à la droite si et seulement si $2=-2 \times 1+p$, soit $2=-2+p$.

**Étape 3 — Résoudre et éliminer les distracteurs.**
On obtient $p=4$, donc $y=-2x+4$. Vérification : pour $x=1$, $-2 \times 1+4=2$. B donne $0$ en $x=1$, C donne $-6$ et D a pour pente $2$ et non $-2$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $y=-2x+4$ ».`,
    r`**Étape 1 — Calculer un vecteur directeur de référence.**
Pour $2x-y+1=0$, on a $a=2$ et $b=-1$, donc $\vec{u}(-b\,;\,a)=(1\,;\,2)$ est un vecteur directeur de $d$.

**Étape 2 — Comparer avec le vecteur proposé.**
Le vecteur $(1\,;\,2)$ est exactement le vecteur directeur trouvé. Il est non nul et colinéaire à lui-même.

**Étape 3 — Conclure.**
La réponse est oui. On peut aussi écrire $y=2x+1$ : la pente vaut $2$ et le vecteur $(1\,;\,m)=(1\,;\,2)$ est directeur.

> **Conclusion.** La réponse est « oui » : le vecteur $(1\,;\,2)$ est un vecteur directeur de $d : 2x-y+1=0$.`,
    r`**Étape 1 — Traduire l'appartenance de $A$.**
La droite $d : y=3x+p$ passe par $A(2\,;\,5)$ si et seulement si $5=3 \times 2+p$.

**Étape 2 — Calculer.**
$5=6+p$, donc $p=5-6=-1$.

**Étape 3 — Vérifier.**
La droite a pour équation $y=3x-1$. Pour $x=2$, on obtient $3 \times 2-1=5$, ce qui correspond bien à l'ordonnée de $A$. On peut aussi lire $p$ directement : $p=y_A-mx_A=5-3 \times 2=5-6=-1$. L'ordonnée à l'origine est donc $-1$.

> **Conclusion.** On a $p=\boxed{-1}$.`,
    r`**Étape 1 — Tester A et B.**
Pour $y=-\dfrac{1}{2}x+3$, la pente vaut $-\dfrac{1}{2}$ et un vecteur directeur est $\left(1\,;\,-\dfrac{1}{2}\right)$. A $(2\,;\,-1)=2 \times \left(1\,;\,-\dfrac{1}{2}\right)$ est directeur. B $(1\,;\,2)$ a une pente $2$, donc n'est pas directeur.

**Étape 2 — Tester C et D.**
C $(-2\,;\,-1)$ a pour pente $\dfrac{-1}{-2}=\dfrac{1}{2}$, différente de $-\dfrac{1}{2}$ : il n'est pas directeur. D $(-2\,;\,1)$ vérifie $(-2) \times \left(-\dfrac{1}{2}\right)=1$ : il est colinéaire à $\left(1\,;\,-\dfrac{1}{2}\right)$, donc directeur.

**Étape 3 — Conclure.**
Les bonnes réponses sont A et D. On peut vérifier que D est l'opposé de $(2\,;\,-1)$, donc colinéaire au même vecteur directeur.

> **Conclusion.** La bonne réponse est la proposition A : « $(2\,;\,-1)$ » et la proposition D : « $(-2\,;\,1)$ ».`,
    r`**Étape 1 — Lire la pente.**
Pour $y=(m-1)x+2$, un vecteur directeur est $(1\,;\,m-1)$. L'énoncé donne le vecteur directeur $(1\,;\,4)$.

**Étape 2 — Identifier la deuxième coordonnée.**
On a donc $m-1=4$, soit $m=4+1$.

**Étape 3 — Calculer et vérifier.**
$m=5$. L'équation devient $y=4x+2$, dont un vecteur directeur est bien $(1\,;\,4)$. Le résultat est cohérent : pour $x$ augmentant de $1$, l'ordonnée augmente de $4$. On peut aussi remplacer $m$ dans le coefficient directeur $m-1$ : $5-1=4$.

> **Conclusion.** On a $m=\boxed{5}$.`,
    r`**Étape 1 — Écrire la pente de $(AB)$.**
Avec $A(1\,;\,m)$ et $B(3\,;\,4)$, la pente vaut $m_{AB}=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{4-m}{3-1}=\dfrac{4-m}{2}$.

**Étape 2 — Imposer la valeur $2$.**
L'énoncé donne $m_{AB}=2$, donc $\dfrac{4-m}{2}=2$, soit $4-m=4$.

**Étape 3 — Résoudre et vérifier.**
On obtient $m=0$. Alors $A(1\,;\,0)$ et $B(3\,;\,4)$ : la pente vaut $\dfrac{4-0}{3-1}=\dfrac{4}{2}=2$, ce qui confirme le résultat.

> **Conclusion.** On a $m=\boxed{0}$.`,
    r`**Étape 1 — Lire la pente et un directeur.**
La droite $y=\dfrac{3}{2}x-1$ a pour pente $\dfrac{3}{2}$. Un vecteur directeur est donc $\left(1\,;\,\dfrac{3}{2}\right)$.

**Étape 2 — Chercher un vecteur à coordonnées entières.**
En multipliant par $2$, on obtient le vecteur colinéaire $(2\,;\,3)$, qui est aussi un vecteur directeur de $d$.

**Étape 3 — Éliminer les distracteurs.**
B $(3\,;\,2)$ a une pente $\dfrac{2}{3}$. C $(1\,;\,3)$ a une pente $3$. D $(2\,;\,-3)$ a une pente $-\dfrac{3}{2}$. Aucun n'est colinéaire à $(2\,;\,3)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(2\,;\,3)$ ».`,
    r`**Étape 1 — Relier pente et vecteur directeur.**
Deux droites d'équations $y=mx+p$ et $y=m'x+p'$ ont pour vecteurs directeurs $(1\,;\,m)$ et $(1\,;\,m')$. Si leurs pentes sont égales, $m=m'$, ces vecteurs sont égaux.

**Étape 2 — Interpréter géométriquement.**
Les deux droites ont alors la même direction. Comme elles sont distinctes, elles n'ont aucun point commun et sont parallèles.

**Étape 3 — Conclure.**
L'affirmation est vraie : la réponse est oui. Deux droites de même pente sont parallèles (éventuellement confondues si $p=p'$).

> **Conclusion.** La réponse est « oui » : deux droites distinctes de même pente sont parallèles.`,
    r`**Étape 1 — Écrire la pente de $(AB)$.**
Avec $A(2\,;\,-1)$ et $B(5\,;\,y)$, la pente est $m_{AB}=\dfrac{y-(-1)}{5-2}=\dfrac{y+1}{3}$.

**Étape 2 — Imposer la pente $2$.**
On a $\dfrac{y+1}{3}=2$, donc $y+1=6$.

**Étape 3 — Résoudre et vérifier.**
$y=5$, qui est bien positif. Alors $B(5\,;\,5)$ et la pente vaut $\dfrac{5-(-1)}{5-2}=\dfrac{6}{3}=2$, ce qui confirme le résultat. On peut aussi écrire l'équation de $(AB)$ : $y=2(x-2)-1=2x-5$, et vérifier qu'en $x=5$ on obtient $y=2 \times 5-5=5$.

> **Conclusion.** On a $y=\boxed{5}$.`,
    r`**Étape 1 — Lire les pentes de A et B.**
A : $y=-2x+3$ a pour pente $-2$, donc A convient. B : $y=2x-7$ a pour pente $2$, donc B ne convient pas.

**Étape 2 — Transformer C.**
C : $2x+y-1=0$ donne $y=-2x+1$, de pente $-2$. C convient.

**Étape 3 — Éliminer D.**
D : $y=-\dfrac{1}{2}x+3$ a pour pente $-\dfrac{1}{2}$, différente de $-2$. D ne convient pas. Les bonnes réponses sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $y=-2x+3$ » et la proposition C : « $2x+y-1=0$ ».`,
  ],
  "2nde-droites-p3-s2": [
    r`**Étape 1 — Énoncer le théorème du cours.**
Dans un repère orthonormé, pour $d : ax+by+c=0$ avec $(a\,;\,b) \ne (0\,;\,0)$, le vecteur $\vec{n}(a\,;\,b)$ est un vecteur normal à $d$.

**Étape 2 — Vérifier l'orthogonalité.**
Un vecteur directeur de $d$ est $\vec{u}(-b\,;\,a)$. Le produit scalaire de $\vec{n}(a\,;\,b)$ et de $\vec{u}(-b\,;\,a)$ vaut $a \times (-b)+b \times a=-ab+ab=0$. Ils sont donc orthogonaux.

**Étape 3 — Éliminer les distracteurs.**
A $(-b\,;\,a)$ et C $(b\,;\,-a)$ sont des vecteurs directeurs, pas normaux. D $(b\,;\,a)$ n'est pas orthogonal à $\vec{u}(-b\,;\,a)$ en général : le produit scalaire vaut $-b^2+a^2$, qui n'est pas toujours nul. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(a\,;\,b)$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $3x+4y-5=0$, on lit $a=3$ et $b=4$.

**Étape 2 — Appliquer la formule du vecteur normal.**
Le vecteur normal est $\vec{n}(a\,;\,b)=(3\,;\,4)$. On peut vérifier avec le vecteur directeur $\vec{u}(-b\,;\,a)=(-4\,;\,3)$ : $3 \times (-4)+4 \times 3=-12+12=0$.

**Étape 3 — Éliminer les distracteurs.**
A $(-4\,;\,3)$ et B $(4\,;\,-3)$ sont colinéaires au vecteur directeur : ce sont des vecteurs directeurs. D $(4\,;\,3)$ n'est pas normal, car $3 \times 4+4 \times 3=12+12=24 \ne 0$ avec $\vec{u}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(3\,;\,4)$ ».`,
    r`**Étape 1 — Repérer $a$ et $b$.**
La droite $d : 2x-5y+1=0$ est de la forme $ax+by+c=0$ avec $a=2$ et $b=-5$.

**Étape 2 — Donner le vecteur normal.**
Dans un repère orthonormé, $\vec{n}(a\,;\,b)=(2\,;\,-5)$ est un vecteur normal à $d$. Son ordonnée est donc $b=-5$.

**Étape 3 — Vérifier.**
Un vecteur directeur de $d$ est $\vec{u}(-b\,;\,a)=(5\,;\,2)$. Le produit scalaire $\vec{n} \cdot \vec{u}=2 \times 5+(-5) \times 2=10-10=0$ confirme l'orthogonalité.

> **Conclusion.** L'ordonnée du vecteur normal est $\boxed{-5}$.`,
    r`**Étape 1 — Lire les coefficients.**
Pour $2x-3y+1=0$, on a $a=2$, $b=-3$ et $c=1$.

**Étape 2 — Appliquer la formule.**
Le vecteur $\vec{n}(a\,;\,b)=(2\,;\,-3)$ est un vecteur normal à $d$ dans un repère orthonormé.

**Étape 3 — Vérifier avec un directeur.**
Un vecteur directeur est $\vec{u}(-b\,;\,a)=(3\,;\,2)$. Le produit scalaire vaut $2 \times 3+(-3) \times 2=6-6=0$ : les vecteurs sont orthogonaux. La réponse est oui.

> **Conclusion.** La réponse est « oui » : le vecteur $(2\,;\,-3)$ est un vecteur normal à $d : 2x-3y+1=0$.`,
    r`**Étape 1 — Rappeler le cadre.**
La notion de vecteur normal par l'orthogonalité fait intervenir le produit scalaire et donc les angles droits. Elle est définie dans le cours dans un repère orthonormé.

**Étape 2 — Expliquer pourquoi les autres repères ne conviennent pas.**
Dans un repère quelconque ou oblique, les axes ne sont pas perpendiculaires et la lecture des coordonnées ne traduit plus l'orthogonalité par le produit scalaire usuel. Si les unités diffèrent sur les axes, les longueurs ne sont pas lues directement non plus.

**Étape 3 — Éliminer les distracteurs.**
B, C et D ne permettent pas d'appliquer la formule $\vec{n}(a\,;\,b)$ comme critère d'orthogonalité. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Un repère orthonormé ».`,
    r`**Étape 1 — Identifier le vecteur normal.**
Pour $4x+y-9=0$, on a $a=4$ et $b=1$. Donc $\vec{n}(a\,;\,b)=(4\,;\,1)$ est normal à $d$.

**Étape 2 — Calculer la somme.**
La somme des coordonnées de $\vec{n}$ vaut $a+b=4+1=5$. Tout vecteur colinéaire non nul à $(4\,;\,1)$, par exemple $(8\,;\,2)$, est aussi un vecteur normal à $d$.

**Étape 3 — Vérifier.**
Un vecteur directeur est $\vec{u}(-b\,;\,a)=(-1\,;\,4)$. On a $\vec{n} \cdot \vec{u}=4 \times (-1)+1 \times 4=-4+4=0$, ce qui confirme que $(4\,;\,1)$ est bien normal. Pour $(8\,;\,2)$, le produit scalaire vaut $8 \times (-1)+2 \times 4=-8+8=0$.

> **Conclusion.** On a $a+b=\boxed{5}$.`,
    r`**Étape 1 — Trouver un vecteur directeur de référence.**
Pour $3x+4y-5=0$, on a $a=3$ et $b=4$, donc $\vec{u}(-b\,;\,a)=(-4\,;\,3)$ est un vecteur directeur.

**Étape 2 — Tester la colinéarité.**
Le vecteur $(3\,;\,4)$ serait directeur s'il était colinéaire à $(-4\,;\,3)$. Leur déterminant vaut $3 \times 3-4 \times (-4)=9+16=25$.

**Étape 3 — Conclure.**
Comme $25 \ne 0$, les vecteurs ne sont pas colinéaires : $(3\,;\,4)$ n'est pas un vecteur directeur. C'est en fait le vecteur normal $(a\,;\,b)$. La réponse est non.

> **Conclusion.** La réponse est « non » : le vecteur $(3\,;\,4)$ est un vecteur normal, pas un vecteur directeur de $d : 3x+4y-5=0$.`,
    r`**Étape 1 — Identifier le vecteur normal de référence.**
Pour $2x-3y+4=0$, on a $a=2$, $b=-3$, donc $\vec{n}(a\,;\,b)=(2\,;\,-3)$ est normal à $d$.

**Étape 2 — Reconnaître les vecteurs colinéaires.**
A $(2\,;\,-3)$ est normal. B $(-2\,;\,3)=-1 \times (2\,;\,-3)$ est colinéaire à $\vec{n}$ et non nul, donc normal. C $(4\,;\,-6)=2 \times (2\,;\,-3)$ est aussi normal.

**Étape 3 — Éliminer D.**
Un vecteur directeur de $d$ est $\vec{u}(3\,;\,2)$. Le produit scalaire de D $(3\,;\,2)$ avec $\vec{u}$ vaut $3 \times 3+2 \times 2=13 \ne 0$. D est même le vecteur directeur, pas un vecteur normal. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $(2\,;\,-3)$ », la proposition B : « $(-2\,;\,3)$ » et la proposition C : « $(4\,;\,-6)$ ».`,
    r`**Étape 1 — Calculer un vecteur directeur.**
Pour $x-2y+3=0$, on a $a=1$, $b=-2$, donc $\vec{u}(-b\,;\,a)=(2\,;\,1)$ est un vecteur directeur.

**Étape 2 — Éliminer A, B et C.**
A $(1\,;\,-2)$ est le vecteur normal $(a\,;\,b)$, pas un directeur. B $(-2\,;\,1)$ donne avec $(2\,;\,1)$ le déterminant $-2 \times 1-1 \times 2=-4 \ne 0$. C $(1\,;\,2)$ donne $1 \times 1-2 \times 2=-3 \ne 0$. Aucun n'est colinéaire à $(2\,;\,1)$.

**Étape 3 — Conclure.**
D $(2\,;\,1)$ est bien le vecteur directeur trouvé. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(2\,;\,1)$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $2x+7y-4=0$, on lit $a=2$ et $b=7$.

**Étape 2 — Calculer le vecteur directeur.**
Le vecteur $\vec{u}(-b\,;\,a)$ vaut $\vec{u}(-7\,;\,2)$. Son abscisse est donc $-7$.

**Étape 3 — Vérifier.**
Le vecteur normal est $\vec{n}(2\,;\,7)$. On vérifie $\vec{n} \cdot \vec{u}=2 \times (-7)+7 \times 2=-14+14=0$, ce qui confirme que $(-7\,;\,2)$ est bien directeur.

> **Conclusion.** L'abscisse du vecteur directeur est $\boxed{-7}$.`,
    r`**Étape 1 — Déterminer un directeur et un normal de $d$.**
Pour $3x-2y+4=0$, on a $a=3$ et $b=-2$. Donc $\vec{n}(a\,;\,b)=(3\,;\,-2)$ est normal et $\vec{u}(-b\,;\,a)=(2\,;\,3)$ est directeur.

**Étape 2 — Vérifier le couple A.**
A propose $\vec{u}(2\,;\,3)$ et $\vec{n}(3\,;\,-2)$ : ce sont exactement les vecteurs trouvés, et $\vec{u} \cdot \vec{n}=2 \times 3+3 \times (-2)=0$. A convient.

**Étape 3 — Éliminer B, C et D.**
B inverse les rôles : $(3\,;\,-2)$ vérifie $3 \times 3+(-2) \times (-2)=13 \ne 0$, donc n'est pas directeur. C : $(-2\,;\,3)$ donne $3 \times (-2)+(-2) \times 3=-12 \ne 0$, pas directeur. D : $(3\,;\,2)$ donne $3 \times 3+(-2) \times 2=5 \ne 0$, pas directeur. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\vec{u}(2\,;\,3)$ et $\vec{n}(3\,;\,-2)$ ».`,
    r`**Étape 1 — Trouver le vecteur normal de $d$.**
Pour $3x-4y+2=0$, on a $a=3$ et $b=-4$, donc $\vec{n}(a\,;\,b)=(3\,;\,-4)$ est un vecteur normal à $d$.

**Étape 2 — Tester le vecteur proposé.**
Le vecteur $(3\,;\,4)$ serait normal s'il était colinéaire à $(3\,;\,-4)$. Leur déterminant vaut $3 \times (-4)-4 \times 3=-12-12=-24$.

**Étape 3 — Conclure.**
Comme $-24 \ne 0$, le vecteur $(3\,;\,4)$ n'est pas colinéaire à $(3\,;\,-4)$ : il n'est pas normal à $d$. La réponse est non. On peut aussi tester avec le directeur $\vec{u}(4\,;\,3)$ : $3 \times 4+4 \times 3=24 \ne 0$.

> **Conclusion.** La réponse est « non » : le vecteur $(3\,;\,4)$ n'est pas un vecteur normal à $d : 3x-4y+2=0$.`,
    r`**Étape 1 — Identifier un vecteur normal de $d$.**
Pour $x+2y-5=0$, on a $a=1$ et $b=2$, donc $\vec{n}(1\,;\,2)$ est un vecteur normal à $d$.

**Étape 2 — Imposer la colinéarité.**
Le vecteur $(m\,;\,-6)$ est normal à $d$ si et seulement s'il est colinéaire à $(1\,;\,2)$. Leur déterminant doit être nul : $m \times 2-(-6) \times 1=0$.

**Étape 3 — Résoudre et vérifier.**
$2m+6=0$, donc $m=-3$. Le vecteur $(-3\,;\,-6)=-3 \times (1\,;\,2)$ est bien colinéaire au vecteur normal. On peut vérifier avec le directeur $\vec{u}(-2\,;\,1)$ : $(-3) \times (-2)+(-6) \times 1=6-6=0$.

> **Conclusion.** On a $m=\boxed{-3}$.`,
    r`**Étape 1 — Identifier le vecteur normal de référence.**
Pour $4x-3y+7=0$, on a $a=4$, $b=-3$, donc $\vec{n}(4\,;\,-3)$ est normal à $d$.

**Étape 2 — Reconnaître A et B.**
A $(4\,;\,-3)$ est le vecteur normal trouvé. B $(-4\,;\,3)=-1 \times (4\,;\,-3)$ est colinéaire à $\vec{n}$, donc normal. A et B conviennent.

**Étape 3 — Éliminer C et D.**
C $(3\,;\,4)$ est un vecteur directeur de $d$ : il n'est pas normal, car son produit scalaire avec lui-même vaut $3 \times 3+4 \times 4=25 \ne 0$. D $(8\,;\,6)$ donne avec le directeur $(3\,;\,4)$ le produit scalaire $8 \times 3+6 \times 4=24+24=48 \ne 0$ : il n'est pas normal. Les bonnes réponses sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « $(4\,;\,-3)$ » et la proposition B : « $(-4\,;\,3)$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $5x-2y+3=0$, on a $a=5$ et $b=-2$.

**Étape 2 — Calculer le vecteur directeur.**
Le vecteur $\vec{u}(-b\,;\,a)$ vaut $\vec{u}(2\,;\,5)$.

**Étape 3 — Additionner et vérifier.**
La somme des coordonnées vaut $2+5=7$. On vérifie que le vecteur normal $(5\,;\,-2)$ est orthogonal à $\vec{u}$ : $5 \times 2+(-2) \times 5=10-10=0$.

> **Conclusion.** La somme des coordonnées est $\boxed{7}$.`,
    r`**Étape 1 — Exprimer le vecteur normal de $d_m$.**
Pour $(m-1)x+3y+2=0$, on a $a=m-1$ et $b=3$. Un vecteur normal est donc $\vec{n}(m-1\,;\,3)$.

**Étape 2 — Imposer la colinéarité avec $(2\,;\,1)$.**
Le vecteur $(2\,;\,1)$ est normal à $d_m$ si et seulement s'il est colinéaire à $(m-1\,;\,3)$. Leur déterminant doit être nul : $(m-1) \times 1-3 \times 2=0$.

**Étape 3 — Résoudre et vérifier.**
$m-1-6=0$, donc $m=7$. Alors $d_7 : 6x+3y+2=0$ a pour vecteur normal $(6\,;\,3)=3 \times (2\,;\,1)$, ce qui confirme le résultat. Un vecteur directeur est $(-3\,;\,6)$, et $2 \times (-3)+1 \times 6=0$.

> **Conclusion.** On a $m=\boxed{7}$.`,
    r`**Étape 1 — Rappeler les formules.**
Pour $d : ax+by+c=0$ avec $(a\,;\,b) \ne (0\,;\,0)$, le vecteur $\vec{n}(a\,;\,b)$ est normal à $d$ et $\vec{u}(-b\,;\,a)$ est directeur.

**Étape 2 — Étudier la proposition C.**
Le vecteur $(b\,;\,-a)$ est égal à $-\vec{u}$. Il est donc non nul et colinéaire à $\vec{u}$ : c'est un vecteur directeur de $d$. C est vraie.

**Étape 3 — Réfuter A, B et D.**
A est fausse : $(a\,;\,b)$ est normal, pas directeur. B est fausse : $(-b\,;\,a)$ est directeur ; il ne peut pas être normal, car il n'est pas orthogonal à lui-même puisque son produit scalaire avec lui-même vaut $a^2+b^2>0$. D est fausse : $(a\,;\,-b)$ n'est pas colinéaire à $(a\,;\,b)$ en général, par exemple pour $a=1$, $b=1$, les vecteurs $(1\,;\,-1)$ et $(1\,;\,1)$ ne le sont pas. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Le vecteur $(b\,;\,-a)$ est un vecteur directeur de $d$. ».`,
    r`**Étape 1 — Justifier la formule du directeur.**
Pour $d : ax+by+c=0$, le vecteur $\vec{u}(-b\,;\,a)$ vérifie $a \times (-b)+b \times a=0$. Cette vérification est un calcul sur les coordonnées et ne fait pas intervenir les longueurs ni les angles du repère : la formule reste vraie dans tout repère.

**Étape 2 — Distinguer avec le vecteur normal.**
En revanche, la notion de vecteur normal au sens géométrique, c'est-à-dire orthogonal à la droite, utilise l'orthogonalité. Elle suppose un repère orthonormé pour que le critère par les coordonnées fonctionne comme dans le cours.

**Étape 3 — Conclure.**
La formule du vecteur directeur $(-b\,;\,a)$ reste vraie dans un repère non orthonormé : la réponse est oui. C'est seulement l'interprétation de $(a\,;\,b)$ comme vecteur normal qui exige un repère orthonormé.

> **Conclusion.** La réponse est « oui » : la formule $\vec{u}(-b\,;\,a)$ pour $ax+by+c=0$ reste vraie dans tout repère.`,
    r`**Étape 1 — Traduire l'appartenance de $A$ à $d$.**
La droite $d : 3x-4y+c=0$ passe par $A(2\,;\,1)$ si et seulement si $3 \times 2-4 \times 1+c=0$.

**Étape 2 — Calculer.**
$6-4+c=0$, soit $2+c=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $c=-2$. La droite a pour équation $3x-4y-2=0$. Pour $A(2\,;\,1)$ : $3 \times 2-4 \times 1-2=6-4-2=0$, ce qui confirme le résultat. Son vecteur normal est $(3\,;\,-4)$ et un vecteur directeur est $(4\,;\,3)$.

> **Conclusion.** On a $c=\boxed{-2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $2x-3y+1=0$, on a $a=2$ et $b=-3$. A : le vecteur normal est $(2\,;\,-3)$, donc A est vraie. Le vecteur directeur est $(-b\,;\,a)=(3\,;\,2)$, donc B est vraie.

**Étape 2 — Réfuter C.**
C affirme que $(2\,;\,-3)$ est directeur. Or c'est le vecteur normal : avec le directeur $(3\,;\,2)$, le déterminant vaut $2 \times 2-(-3) \times 3=4+9=13 \ne 0$. C est fausse.

**Étape 3 — Vérifier D.**
D est la définition même d'un vecteur normal : il est orthogonal à tout vecteur directeur de $d$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Le vecteur $(2\,;\,-3)$ est un vecteur normal à $d$. », la proposition B : « Le vecteur $(3\,;\,2)$ est un vecteur directeur de $d$. » et la proposition D : « Un vecteur normal à $d$ est orthogonal à tout vecteur directeur de $d$. ».`,
  ],
  "2nde-droites-p4-s0": [
    r`**Étape 1 — Identifier la forme de l'équation.**
La droite a pour équation $y = 3x - 1$, qui est de la forme $y = mx + p$ avec $m = 3$ et $p = -1$.

**Étape 2 — Lire le coefficient directeur.**
Le coefficient directeur est le réel $m$ placé devant $x$, donc ici $m = 3$. Le nombre $-1$ est l'ordonnée à l'origine, et non le coefficient directeur.

**Étape 3 — Identifier la bonne réponse.**
La valeur $3$ correspond à la proposition A. Les propositions B et D confondent le coefficient directeur avec l'ordonnée à l'origine ou son opposé, et C donne l'inverse de $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Écrire la formule du coefficient directeur.**
Pour deux points distincts $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ d'une droite non verticale, le coefficient directeur vaut
$$m = \frac{y_B - y_A}{x_B - x_A}.$$

**Étape 2 — Remplacer par les coordonnées.**
Ici $A(1\,;\,2)$ et $B(4\,;\,11)$, donc
$$m = \frac{11 - 2}{4 - 1} = \frac{9}{3} = 3.$$

**Étape 3 — Vérifier.**
En partant de $A$ et en augmentant l'abscisse de $3$ unités, l'ordonnée augmente de $11 - 2 = 9$ unités : le rapport vaut bien $9 \div 3 = 3$. La droite monte, ce qui est cohérent avec un coefficient directeur positif.

> **Conclusion.** Le coefficient directeur est $\boxed{3}$.`,
    r`**Étape 1 — Lire le coefficient directeur.**
La droite a pour équation $y = -2x + 5$, de la forme $y = mx + p$ avec $m = -2$.

**Étape 2 — Interpréter le signe de $m$.**
Comme $m = -2 < 0$, la droite descend lorsque $x$ augmente : $y$ diminue quand $x$ augmente. Elle ne monte donc pas.

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 0$, $y = 5$ ; pour $x = 1$, $y = -2 + 5 = 3$. Lorsque $x$ passe de $0$ à $1$, $y$ passe de $5$ à $3$ et diminue bien. La réponse est donc non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Lire le coefficient directeur et l'ordonnée à l'origine.**
L'équation $y = -3x + 2$ est de la forme $y = mx + p$ avec $m = -3$ et $p = 2$. La proposition A est donc vraie.

**Étape 2 — Interpréter le signe de $m$.**
On a $m = -3 < 0$ : la droite descend lorsque $x$ augmente. La proposition B est vraie et D est fausse, car une droite horizontale aurait $m = 0$.

**Étape 3 — Calculer la variation de $y$.**
Si $x$ augmente de $1$, la variation de $y$ vaut $m \times 1 = -3$ : $y$ diminue de $3$. La proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d$ a pour coefficient directeur $-3$. », la proposition B : « La droite $d$ descend lorsque $x$ augmente. » et la proposition C : « Lorsque $x$ augmente de $1$, $y$ diminue de $3$. ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $A(-1\,;\,2)$ et $B(3\,;\,-6)$, le coefficient directeur de la droite $(AB)$ est
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{-6 - 2}{3 - (-1)}.$$

**Étape 2 — Calculer.**
Le numérateur vaut $-6 - 2 = -8$ et le dénominateur vaut $3 - (-1) = 4$, donc
$$m = \frac{-8}{4} = -2.$$

**Étape 3 — Identifier la bonne réponse.**
Le coefficient directeur est $-2$, ce qui correspond à la proposition C. La proposition A donne l'opposé, B et D donnent l'inverse en valeur absolue ou avec un signe erroné. La droite descend bien, puisque $m < 0$.

> **Conclusion.** La bonne réponse est la proposition C : « $-2$ ».`,
    r`**Étape 1 — Écrire la formule du coefficient directeur.**
Pour la droite passant par $A(-2\,;\,5)$ et $B(2\,;\,-7)$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{-7 - 5}{2 - (-2)}.$$

**Étape 2 — Calculer.**
On obtient
$$m = \frac{-12}{4} = -3.$$
Le coefficient directeur est négatif, donc la droite descend lorsque $x$ augmente.

**Étape 3 — Vérifier.**
Entre $A$ et $B$, l'abscisse augmente de $4$ unités et l'ordonnée diminue de $12$ unités : le rapport des variations est $-12 \div 4 = -3$, ce qui confirme le résultat.

> **Conclusion.** Le coefficient directeur est $\boxed{-3}$.`,
    r`**Étape 1 — Lire le coefficient directeur.**
L'équation $y = \dfrac{2}{3}x + 1$ est de la forme $y = mx + p$ avec $m = \dfrac{2}{3}$.

**Étape 2 — Calculer la variation de $y$.**
Lorsque $x$ augmente de $3$, la variation de $y$ vaut
$$\Delta y = m \times \Delta x = \frac{2}{3} \times 3 = 2.$$
Comme cette variation est positive, $y$ augmente de $2$.

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition A. La proposition B confond la variation de $x$ avec celle de $y$, C se trompe de signe et D donne la variation pour une augmentation de $1$ et non de $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $y$ augmente de $2$ ».`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Les points $A(0\,;\,4)$ et $B(5\,;\,4)$ ont la même ordonnée. Le coefficient directeur de la droite $(AB)$ vaut
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{4 - 4}{5 - 0} = 0.$$

**Étape 2 — Interpréter.**
Un coefficient directeur nul signifie que l'ordonnée ne varie pas lorsque l'abscisse augmente : la droite est horizontale. Son équation est $y = 4$.

**Étape 3 — Conclure.**
La droite passant par $A$ et $B$ est bien horizontale. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A, B et C.**
Le coefficient directeur mesure la variation de $y$ pour une augmentation de $1$ de $x$ :
- si $m > 0$, $y$ augmente lorsque $x$ augmente : A est vraie ;
- si $m < 0$, $y$ diminue lorsque $x$ augmente, donc la droite descend : B est vraie ;
- si $m = 0$, $y$ ne varie pas : la droite est horizontale, donc C est vraie.

**Étape 2 — Éliminer D.**
Une droite verticale a une équation de la forme $x = c$. Son coefficient directeur n'existe pas : on ne peut pas calculer $\dfrac{y_B - y_A}{x_B - x_A}$ car $x_B - x_A = 0$. D est donc fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont les seules vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m > 0$, alors $y$ augmente lorsque $x$ augmente. », la proposition B : « Si $m < 0$, alors la droite descend. » et la proposition C : « Si $m = 0$, alors la droite est horizontale. ».`,
    r`**Étape 1 — Utiliser les deux points de la droite.**
La droite passe par l'origine $O(0\,;\,0)$ et par $A(5\,;\,-2)$. Son coefficient directeur vaut
$$m = \frac{y_A - y_O}{x_A - x_O} = \frac{-2 - 0}{5 - 0} = -\frac{2}{5}.$$

**Étape 2 — Écrire le résultat en décimal.**
On a $-\dfrac{2}{5} = -0{,}4$. Le coefficient directeur est négatif, donc la droite descend, ce qui est cohérent avec le passage de l'origine vers un point d'ordonnée négative.

**Étape 3 — Vérifier.**
L'équation de la droite est $y = -0{,}4x$. Pour $x = 5$, on obtient $y = -0{,}4 \times 5 = -2$, ce qui redonne bien le point $A$.

> **Conclusion.** Le coefficient directeur est $\boxed{-0{,}4}$.`,
    r`**Étape 1 — Relier la variation de $y$ à celle de $x$.**
Pour une droite de coefficient directeur $m$, lorsque $x$ augmente de $\Delta x$, la variation de $y$ est
$$\Delta y = m \times \Delta x.$$

**Étape 2 — Calculer.**
Ici $m = -\dfrac{2}{3}$ et $\Delta x = 6$, donc
$$\Delta y = -\frac{2}{3} \times 6 = -4.$$

**Étape 3 — Interpréter le signe.**
La variation est négative : lorsque $x$ augmente de $6$, $y$ diminue de $4$. Le coefficient directeur étant négatif, la droite descend, ce qui est cohérent avec une variation négative de $y$ quand $x$ augmente.

> **Conclusion.** La variation de $y$ est $\boxed{-4}$.`,
    r`**Étape 1 — Écrire la formule avec les deux points.**
Les points $A(-3\,;\,4)$ et $B(1\,;\,y_B)$ appartiennent à une droite de coefficient directeur $2$, donc
$$2 = \frac{y_B - y_A}{x_B - x_A} = \frac{y_B - 4}{1 - (-3)} = \frac{y_B - 4}{4}.$$

**Étape 2 — Résoudre l'équation.**
On multiplie par $4$ :
$$y_B - 4 = 8 \iff y_B = 12.$$

**Étape 3 — Identifier la bonne réponse.**
On obtient $y_B = 12$, ce qui correspond à la proposition D. La proposition A donne $6$, B donne $8$ et C donne $10$. Vérification : entre $A$ et $B$, $x$ augmente de $4$ et $y$ augmente de $12 - 4 = 8$, donc le rapport vaut $8 \div 4 = 2$.

> **Conclusion.** La bonne réponse est la proposition D : « $12$ ».`,
    r`**Étape 1 — Identifier le coefficient directeur.**
La droite d'équation $y = 3$ s'écrit $y = 0 \times x + 3$ : son coefficient directeur est $m = 0$.

**Étape 2 — Interpréter graphiquement.**
Une droite de coefficient directeur nul est horizontale : elle est parallèle à l'axe des abscisses. Tous ses points ont pour ordonnée $3$.

**Étape 3 — Vérifier.**
Les points $(0\,;\,3)$ et $(4\,;\,3)$ appartiennent à cette droite et ont la même ordonnée ; le coefficient directeur vaut $(3 - 3) \div (4 - 0) = 0$. La droite est bien parallèle à l'axe des abscisses.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer les variations entre $A$ et $B$.**
Les points $A(2\,;\,1)$ et $B(2\,;\,5)$ ont la même abscisse $2$ et des ordonnées différentes. La droite $(AB)$ est donc verticale et a pour équation $x = 2$. Les propositions A et C sont vraies.

**Étape 2 — Examiner le coefficient directeur.**
Le quotient $\dfrac{y_B - y_A}{x_B - x_A}$ ferait intervenir la division par $x_B - x_A = 2 - 2 = 0$, qui n'existe pas. La droite $(AB)$ n'a donc pas de coefficient directeur : la proposition B est vraie.

**Étape 3 — Éliminer D.**
La variation d'ordonnée entre $A$ et $B$ est $5 - 1 = 4$, mais elle correspond à une variation nulle de l'abscisse : elle ne définit pas un coefficient directeur. Dire que le coefficient directeur vaut $4$ n'a aucun sens ici. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite $(AB)$ est verticale. », la proposition B : « La droite $(AB)$ n'a pas de coefficient directeur. » et la proposition C : « La droite $(AB)$ a pour équation $x = 2$. ».`,
    r`**Étape 1 — Isoler $y$.**
On part de l'équation $2y - 6x + 4 = 0$. On ajoute $6x - 4$ aux deux membres :
$$2y = 6x - 4.$$

**Étape 2 — Diviser par $2$.**
On obtient
$$y = \frac{6x - 4}{2} = 3x - 2.$$
L'équation est maintenant de la forme $y = mx + p$ avec $m = 3$ et $p = -2$.

**Étape 3 — Lire le coefficient directeur.**
Le coefficient directeur est le réel $m$ placé devant $x$, donc $m = 3$. La droite monte lorsque $x$ augmente.

> **Conclusion.** Le coefficient directeur est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Pour $A(-1\,;\,3)$ et $B(2\,;\,-1)$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{-1 - 3}{2 - (-1)} = \frac{-4}{3}.$$

**Étape 2 — Calculer l'ordonnée à l'origine.**
Comme $A(-1\,;\,3)$ appartient à la droite,
$$3 = -\frac{4}{3} \times (-1) + p = \frac{4}{3} + p,$$
donc $p = 3 - \dfrac{4}{3} = \dfrac{9}{3} - \dfrac{4}{3} = \dfrac{5}{3}$.
L'équation réduite est donc $y = -\dfrac{4}{3}x + \dfrac{5}{3}$.

**Étape 3 — Vérifier et choisir.**
Pour $x = 2$ : $-\dfrac{4}{3} \times 2 + \dfrac{5}{3} = -\dfrac{8}{3} + \dfrac{5}{3} = -1 = y_B$. La bonne équation correspond à la proposition B. La proposition A se trompe sur le signe de $m$, C sur l'ordonnée à l'origine et D sur la valeur de $m$.

> **Conclusion.** La bonne réponse est la proposition B : « $y = -\dfrac{4}{3}x + \dfrac{5}{3}$ ».`,
    r`**Étape 1 — Utiliser le coefficient directeur et le point $A$.**
L'équation de la droite est de la forme $y = \dfrac{5}{2}x + p$. Comme $A(4\,;\,-3)$ appartient à la droite :
$$-3 = \frac{5}{2} \times 4 + p.$$

**Étape 2 — Résoudre.**
On a $\dfrac{5}{2} \times 4 = 10$, donc
$$-3 = 10 + p \iff p = -13.$$
L'équation réduite est $y = \dfrac{5}{2}x - 13$.

**Étape 3 — Lire l'ordonnée en $x = 0$.**
L'ordonnée de la droite en $x = 0$ est l'ordonnée à l'origine $p$, c'est-à-dire $-13$. On vérifie que la droite passe bien par $(0\,;\,-13)$ et par $(4\,;\,-3)$.

> **Conclusion.** L'ordonnée cherchée est $\boxed{-13}$.`,
    r`**Étape 1 — Lire le coefficient directeur.**
La droite a pour équation $y = (1 - \sqrt{2})x + 3$, donc son coefficient directeur est $m = 1 - \sqrt{2}$.

**Étape 2 — Étudier le signe de $m$.**
On sait que $\sqrt{2} \approx 1{,}414 > 1$, donc
$$1 - \sqrt{2} < 0.$$
Le coefficient directeur est strictement négatif.

**Étape 3 — Conclure sur le sens de variation.**
Une droite dont le coefficient directeur est strictement négatif est strictement décroissante : $y$ diminue lorsque $x$ augmente. La réponse est donc oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Pour deux points distincts $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ d'une droite non verticale, avec $x_A \ne x_B$, le coefficient directeur est par définition
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{\Delta y}{\Delta x}.$$
La proposition A est vraie.

**Étape 2 — Justifier B et C.**
- Si $m > 0$, alors $\Delta y$ et $\Delta x$ ont le même signe : lorsque $x$ augmente, $y$ augmente. B est vraie.
- Si $m < 0$, alors $\Delta y$ et $\Delta x$ sont de signes contraires : lorsque $x$ augmente, $y$ diminue. C est vraie.

**Étape 3 — Éliminer D.**
Une droite verticale a pour équation $x = c$. Le quotient $\dfrac{y_B - y_A}{x_B - x_A}$ n'est pas défini car $x_B - x_A = 0$ : une droite verticale n'a pas de coefficient directeur, et certainement pas $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour deux points distincts $A$ et $B$ de $d$ avec $x_A \ne x_B$, on a $m = \dfrac{y_B - y_A}{x_B - x_A}$. », la proposition B : « Si $m > 0$, alors $y$ augmente lorsque $x$ augmente. » et la proposition C : « Si $m < 0$, alors $y$ diminue lorsque $x$ augmente. ».`,
    r`**Étape 1 — Identifier la variation de $x$.**
Dire que $x$ diminue de $8$ signifie que
$$\Delta x = -8.$$
Le coefficient directeur est $m = -\dfrac{3}{4}$.

**Étape 2 — Calculer la variation de $y$.**
On a
$$\Delta y = m \times \Delta x = \left(-\frac{3}{4}\right) \times (-8) = 6.$$

**Étape 3 — Interpréter.**
Le produit de deux nombres négatifs est positif : lorsque $x$ diminue de $8$, $y$ augmente de $6$. C'est cohérent avec une droite qui descend : quand on va vers la gauche, on monte. La variation demandée est donc $+6$.

> **Conclusion.** La variation de $y$ est $\boxed{6}$.`,
  ],
  "2nde-droites-p4-s1": [
    r`**Étape 1 — Reconnaître l'ordonnée à l'origine.**
La droite a pour équation $y = 4x - 7$, de la forme $y = mx + p$ avec $m = 4$ et $p = -7$. L'ordonnée à l'origine est le réel $p$.

**Étape 2 — Interpréter graphiquement.**
L'ordonnée à l'origine est l'ordonnée du point d'intersection de la droite avec l'axe des ordonnées : ce point a pour coordonnées $(0\,;\,-7)$.

**Étape 3 — Identifier la bonne réponse.**
L'ordonnée à l'origine est $-7$, ce qui correspond à la proposition A. La proposition B donne le coefficient directeur, C l'opposé de l'ordonnée à l'origine et D l'opposé du coefficient directeur.

> **Conclusion.** La bonne réponse est la proposition A : « $-7$ ».`,
    r`**Étape 1 — Identifier $p$ dans l'équation réduite.**
La droite a pour équation $y = -2x + 9$, de la forme $y = mx + p$ avec $m = -2$ et $p = 9$.

**Étape 2 — Conclure.**
L'ordonnée à l'origine est $p = 9$ : la droite coupe l'axe des ordonnées au point $(0\,;\,9)$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $0$ dans l'équation, on obtient $y = -2 \times 0 + 9 = 9$. L'ordonnée du point de la droite d'abscisse $0$ est bien $9$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{9}$.`,
    r`**Étape 1 — Calculer l'ordonnée pour $x = 0$.**
La droite a pour équation $y = 3x + 5$. Pour $x = 0$,
$$y = 3 \times 0 + 5 = 5.$$

**Étape 2 — Conclure sur le point.**
La droite passe donc par le point de coordonnées $(0\,;\,5)$. La réponse à la question est oui.

**Étape 3 — Vérifier avec l'ordonnée à l'origine.**
L'ordonnée à l'origine de la droite $y = 3x + 5$ est $p = 5$, donc la droite coupe l'axe des ordonnées en $(0\,;\,5)$. Le point proposé est bien sur la droite.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Lire le coefficient directeur et l'ordonnée à l'origine.**
L'équation $y = 2x - 3$ est de la forme $y = mx + p$ avec $m = 2$ et $p = -3$. Donc l'ordonnée à l'origine de $d$ est $-3$ (proposition A vraie) et le coefficient directeur est $2$ (proposition C vraie).

**Étape 2 — Vérifier le point $(0\,;\,-3)$.**
Pour $x = 0$, $y = 2 \times 0 - 3 = -3$ : la droite passe bien par $(0\,;\,-3)$. La proposition B est vraie.

**Étape 3 — Éliminer D.**
Pour $x = 0$, l'ordonnée vaut $-3$ et non $2$ : la droite ne passe pas par $(0\,;\,2)$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ordonnée à l'origine de $d$ est $-3$. », la proposition B : « $d$ passe par le point $(0\,;\,-3)$. » et la proposition C : « Le coefficient directeur de $d$ est $2$. ».`,
    r`**Étape 1 — Chercher l'ordonnée pour $x = 0$.**
La droite a pour équation $y = \dfrac{1}{2}x + 3$. Pour $x = 0$,
$$y = \frac{1}{2} \times 0 + 3 = 3.$$

**Étape 2 — Conclure sur le point d'intersection.**
La droite coupe l'axe des ordonnées, qui est l'axe d'équation $x = 0$, au point de coordonnées $(0\,;\,3)$.

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition B. La proposition A inverse les coordonnées, C place le coefficient directeur sur l'axe des ordonnées et D inverse les coordonnées en utilisant le coefficient directeur.

> **Conclusion.** La bonne réponse est la proposition B : « $(0\,;\,3)$ ».`,
    r`**Étape 1 — Traduire « abscisse à l'origine ».**
L'abscisse à l'origine est l'abscisse du point d'intersection de la droite avec l'axe des abscisses. Ce point a pour ordonnée $0$, donc son abscisse vérifie
$$2x - 8 = 0.$$

**Étape 2 — Résoudre.**
On ajoute $8$ puis on divise par $2$ :
$$2x = 8 \iff x = 4.$$
La droite coupe l'axe des abscisses au point $(4\,;\,0)$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $4$ dans l'équation : $y = 2 \times 4 - 8 = 0$. L'abscisse à l'origine est bien $4$.

> **Conclusion.** L'abscisse à l'origine est $\boxed{4}$.`,
    r`**Étape 1 — Écrire la condition d'intersection avec l'axe des abscisses.**
Un point de l'axe des abscisses a pour ordonnée $0$. On résout donc
$$-3x + 6 = 0.$$

**Étape 2 — Résoudre.**
On a
$$-3x = -6 \iff x = \frac{-6}{-3} = 2.$$
La droite coupe l'axe des abscisses au point $(2\,;\,0)$.

**Étape 3 — Identifier la bonne réponse.**
L'abscisse cherchée est $x = 2$, ce qui correspond à la proposition D. La proposition A donne l'opposé, B recopie l'ordonnée à l'origine et C confond avec l'inverse de la valeur trouvée.

> **Conclusion.** La bonne réponse est la proposition D : « $x = 2$ ».`,
    r`**Étape 1 — Tester le passage par l'origine.**
L'origine du repère est le point de coordonnées $(0\,;\,0)$. Une droite passe par l'origine si et seulement si son ordonnée à l'origine est nulle.

**Étape 2 — Calculer l'ordonnée à l'origine.**
Pour la droite $y = 5x - 4$, en $x = 0$, on obtient
$$y = 5 \times 0 - 4 = -4 \ne 0.$$
L'ordonnée à l'origine vaut $-4$ et non $0$.

**Étape 3 — Conclure.**
La droite coupe l'axe des ordonnées au point $(0\,;\,-4)$ et ne passe donc pas par l'origine. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Lire l'ordonnée à l'origine et le coefficient directeur.**
La droite $d$ a pour équation $y = -x + 4$, de la forme $y = mx + p$ avec $m = -1$ et $p = 4$. L'ordonnée à l'origine est $4$ : $d$ coupe l'axe des ordonnées au point $(0\,;\,4)$. La proposition A est vraie et D est fausse.

**Étape 2 — Chercher l'abscisse à l'origine.**
On résout $-x + 4 = 0$, soit $x = 4$. La droite coupe donc l'axe des abscisses au point $(4\,;\,0)$, et son abscisse à l'origine vaut $4$. Les propositions B et C sont vraies.

**Étape 3 — Vérifier.**
Pour $x = 4$, $y = -4 + 4 = 0$, ce qui confirme le point $(4\,;\,0)$. Pour $x = 0$, $y = 4 \ne -4$, ce qui confirme que D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d$ coupe l'axe des ordonnées au point $(0\,;\,4)$. », la proposition B : « $d$ coupe l'axe des abscisses au point $(4\,;\,0)$. » et la proposition C : « L'abscisse à l'origine de $d$ est $4$. ».`,
    r`**Étape 1 — Écrire l'équation vérifiée par l'abscisse à l'origine.**
L'abscisse à l'origine est la solution de
$$\frac{3}{4}x + 6 = 0.$$

**Étape 2 — Résoudre.**
On retranche $6$ :
$$\frac{3}{4}x = -6.$$
On multiplie ensuite par $4$ puis on divise par $3$ :
$$3x = -24 \iff x = -8.$$

**Étape 3 — Vérifier.**
En remplaçant $x$ par $-8$ : $\dfrac{3}{4} \times (-8) + 6 = -6 + 6 = 0$. La droite coupe l'axe des abscisses au point $(-8\,;\,0)$, donc l'abscisse à l'origine est $-8$.

> **Conclusion.** L'abscisse à l'origine est $\boxed{-8}$.`,
    r`**Étape 1 — Isoler $y$.**
On part de $2x + 3y - 12 = 0$. On retranche $2x - 12$ aux deux membres :
$$3y = -2x + 12.$$

**Étape 2 — Diviser par $3$.**
On obtient l'équation réduite
$$y = -\frac{2}{3}x + 4.$$
Elle est de la forme $y = mx + p$ avec $m = -\dfrac{2}{3}$ et $p = 4$.

**Étape 3 — Conclure.**
L'ordonnée à l'origine est $p = 4$ : la droite coupe l'axe des ordonnées au point $(0\,;\,4)$. On vérifie que $(0\,;\,4)$ satisfait l'équation initiale : $2 \times 0 + 3 \times 4 - 12 = 0$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{4}$.`,
    r`**Étape 1 — Isoler $y$.**
On part de $3x - 2y + 8 = 0$. On retranche $3x + 8$ :
$$-2y = -3x - 8.$$

**Étape 2 — Diviser par $-2$.**
En divisant par $-2$, on obtient
$$y = \frac{-3}{-2}x + \frac{-8}{-2} = \frac{3}{2}x + 4.$$
Ainsi le coefficient directeur est $m = \dfrac{3}{2}$ et l'ordonnée à l'origine est $p = 4$.

**Étape 3 — Identifier la bonne réponse.**
Le couple $(m\,;\,p) = \left(\dfrac{3}{2}\,;\,4\right)$ correspond à la proposition C. La proposition A se trompe sur le signe de $m$, B inverse le coefficient directeur et l'ordonnée à l'origine, et D donne $p = -4$.

> **Conclusion.** La bonne réponse est la proposition C : « $m = \dfrac{3}{2}$ et $p = 4$ ».`,
    r`**Étape 1 — Remplacer $x$ par $\dfrac{1}{2}$.**
La droite a pour équation $y = -4x + 2$. Pour $x = \dfrac{1}{2}$,
$$y = -4 \times \frac{1}{2} + 2 = -2 + 2 = 0.$$

**Étape 2 — Conclure.**
Le point de la droite d'abscisse $\dfrac{1}{2}$ a pour ordonnée $0$ : c'est le point $\left(\dfrac{1}{2}\,;\,0\right)$. La droite passe donc par ce point.

**Étape 3 — Vérifier par l'abscisse à l'origine.**
L'abscisse à l'origine de la droite est la solution de $-4x + 2 = 0$, soit $x = \dfrac{2}{4} = \dfrac{1}{2}$. On retrouve bien le point $\left(\dfrac{1}{2}\,;\,0\right)$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Lire l'ordonnée à l'origine.**
La droite $d$ a pour équation $y = \dfrac{2}{5}x - 3$, de la forme $y = mx + p$ avec $m = \dfrac{2}{5}$ et $p = -3$. L'ordonnée à l'origine est donc $-3$ : la proposition A est vraie.

**Étape 2 — Chercher l'abscisse à l'origine.**
On résout
$$\frac{2}{5}x - 3 = 0 \iff \frac{2}{5}x = 3 \iff x = 3 \times \frac{5}{2} = \frac{15}{2}.$$
L'abscisse à l'origine est $\dfrac{15}{2}$ et $d$ coupe l'axe des abscisses au point $\left(\dfrac{15}{2}\,;\,0\right)$. Les propositions B et C sont vraies.

**Étape 3 — Éliminer D.**
Pour $x = 5$, $y = \dfrac{2}{5} \times 5 - 3 = 2 - 3 = -1$. La droite passe par $(5\,;\,-1)$ et non par $(5\,;\,1)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ordonnée à l'origine de $d$ est $-3$. », la proposition B : « L'abscisse à l'origine de $d$ est $\dfrac{15}{2}$. » et la proposition C : « $d$ coupe l'axe des abscisses au point $(\dfrac{15}{2}\,;\,0)$. ».`,
    r`**Étape 1 — Écrire l'équation de la droite.**
La droite a pour ordonnée à l'origine $p = 5$, donc son équation est de la forme
$$y = mx + 5,$$
où $m$ est le coefficient directeur cherché.

**Étape 2 — Utiliser l'abscisse à l'origine.**
L'abscisse à l'origine est $\dfrac{5}{2}$, donc le point $\left(\dfrac{5}{2}\,;\,0\right)$ appartient à la droite :
$$0 = m \times \frac{5}{2} + 5.$$

**Étape 3 — Résoudre.**
On a
$$\frac{5}{2}m = -5 \iff m = -5 \times \frac{2}{5} = -2.$$
On vérifie avec l'équation $y = -2x + 5$ : $-2x + 5 = 0$ donne bien $x = \dfrac{5}{2}$.

> **Conclusion.** Le coefficient directeur est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Pour $A(-1\,;\,4)$ et $B(3\,;\,-4)$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{-4 - 4}{3 - (-1)} = \frac{-8}{4} = -2.$$

**Étape 2 — Calculer l'ordonnée à l'origine.**
La droite a pour équation $y = -2x + p$. Comme $A(-1\,;\,4)$ appartient à la droite :
$$4 = -2 \times (-1) + p = 2 + p,$$
donc $p = 2$. L'équation réduite est $y = -2x + 2$.

**Étape 3 — Vérifier et choisir.**
Pour $x = 3$, $y = -2 \times 3 + 2 = -4$, ce qui correspond bien à $B$. La bonne équation est la proposition B. La proposition A se trompe sur le signe de $m$, C sur l'ordonnée à l'origine et D sur la valeur de $m$.

> **Conclusion.** La bonne réponse est la proposition B : « $y = -2x + 2$ ».`,
    r`**Étape 1 — Écrire l'équation de la droite.**
La droite a pour coefficient directeur $3$, donc son équation est de la forme
$$y = 3x + p,$$
où $p$ est l'ordonnée à l'origine cherchée.

**Étape 2 — Utiliser le point $A(2\,;\,5)$.**
Comme $A$ appartient à la droite :
$$5 = 3 \times 2 + p = 6 + p.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $p = 5 - 6 = -1$. L'équation est $y = 3x - 1$ ; pour $x = 2$, $y = 6 - 1 = 5$, ce qui confirme que la droite passe par $A$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{-1}$.`,
    r`**Étape 1 — Remplacer $x$ et $y$ par les coordonnées du point.**
La droite a pour équation $3x + 2y - 6 = 0$. Pour le point $(2\,;\,0)$, on remplace $x$ par $2$ et $y$ par $0$ :
$$3 \times 2 + 2 \times 0 - 6 = 6 + 0 - 6 = 0.$$

**Étape 2 — Conclure.**
L'égalité est vérifiée : le point $(2\,;\,0)$ appartient donc à la droite. La réponse est oui.

**Étape 3 — Vérifier par l'équation réduite.**
En isolant $y$ : $2y = -3x + 6$, soit $y = -\dfrac{3}{2}x + 3$. Pour $x = 2$, $y = -3 + 3 = 0$. On retrouve bien le point $(2\,;\,0)$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Lire l'ordonnée à l'origine.**
Pour tout réel $m$ non nul, l'équation $y = mx + 4$ est de la forme $y = mx + p$ avec $p = 4$. L'ordonnée à l'origine de $d_m$ est donc $4$ : les propositions A et C sont vraies.

**Étape 2 — Chercher l'abscisse à l'origine.**
Un point de l'axe des abscisses a pour ordonnée $0$. On résout
$$mx + 4 = 0 \iff mx = -4 \iff x = -\frac{4}{m},$$
car $m \ne 0$. L'abscisse à l'origine est $-\dfrac{4}{m}$ : la proposition B est vraie.

**Étape 3 — Éliminer D.**
L'abscisse à l'origine vaut $-\dfrac{4}{m}$ et non $\dfrac{4}{m}$ : la proposition D est fausse. On peut le vérifier avec $m = 1$ : la droite $y = x + 4$ coupe l'axe des abscisses en $x = -4$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ordonnée à l'origine de $d_m$ est $4$. », la proposition B : « L'abscisse à l'origine de $d_m$ est $-\dfrac{4}{m}$. » et la proposition C : « $d_m$ passe par le point $(0\,;\,4)$. ».`,
    r`**Étape 1 — Traduire l'appartenance du point $A$.**
La droite a pour équation $y = -3x + p$. Le point $A(2\,;\,-1)$ appartient à la droite si et seulement si
$$-1 = -3 \times 2 + p.$$

**Étape 2 — Résoudre.**
On a $-3 \times 2 = -6$, donc
$$-1 = -6 + p \iff p = -1 + 6 = 5.$$

**Étape 3 — Vérifier.**
Pour $p = 5$, la droite a pour équation $y = -3x + 5$. En $x = 2$, on obtient $y = -6 + 5 = -1$, ce qui correspond bien à l'ordonnée de $A$. L'ordonnée à l'origine est $5$.

> **Conclusion.** La valeur cherchée est $p = \boxed{5}$.`,
  ],
  "2nde-droites-p4-s2": [
    r`**Étape 1 — Rappeler le critère de parallélisme.**
Deux droites non verticales d'équations $y = mx + p$ et $y = m'x + p'$ ont la même direction si et seulement si elles ont le même coefficient directeur.

**Étape 2 — Conclure.**
Elles sont donc parallèles si et seulement si $m = m'$, ce qui correspond à la proposition A. L'ordonnée à l'origine $p$ ne joue aucun rôle dans le parallélisme : deux droites parallèles peuvent être distinctes ou confondues.

**Étape 3 — Écarter les autres propositions.**
B confond parallélisme et égalité des ordonnées à l'origine, C donnerait des directions symétriques par rapport à un axe horizontal, et D n'a pas de sens géométrique. Par exemple, $y = 2x + 1$ et $y = 2x - 5$ sont parallèles bien que $p \ne p'$.

> **Conclusion.** La bonne réponse est la proposition A : « $m = m'$ ».`,
    r`**Étape 1 — Traduire la condition de parallélisme.**
La droite cherchée est parallèle à $d : y = 3x - 2$, donc elle a le même coefficient directeur $m = 3$. Son équation est de la forme
$$y = 3x + p'.$$

**Étape 2 — Utiliser le point $A(1\,;\,4)$.**
Comme $A$ appartient à la droite :
$$4 = 3 \times 1 + p'.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $p' = 4 - 3 = 1$. La droite a pour équation $y = 3x + 1$ ; en $x = 1$, on retrouve $y = 4$. Son ordonnée à l'origine est $1$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{1}$.`,
    r`**Étape 1 — Lire les coefficients directeurs.**
La première droite a pour équation $y = 2x + 1$, donc son coefficient directeur est $m = 2$. La seconde a pour équation $y = 2x - 5$, donc son coefficient directeur est $m' = 2$.

**Étape 2 — Appliquer le critère.**
On a $m = m' = 2$. Deux droites non verticales qui ont le même coefficient directeur sont parallèles. Leurs ordonnées à l'origine sont différentes, $1$ et $-5$, donc elles sont parallèles et distinctes.

**Étape 3 — Conclure.**
Les deux droites sont bien parallèles : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Deux droites non verticales ont des équations $y = mx + p$ et $y = m'x + p'$. Elles sont parallèles si et seulement si $m = m'$ : les propositions A et B sont donc vraies, l'une énonçant le sens direct et l'autre la réciproque.

**Étape 2 — Vérifier C.**
Les droites $y = 4x + 1$ et $y = 4x - 3$ ont le même coefficient directeur $4$ : elles sont parallèles. La proposition C est vraie.

**Étape 3 — Éliminer D.**
Les droites $y = 2x + 1$ et $y = -2x + 1$ ont pour coefficients directeurs $2$ et $-2$, qui sont différents : elles ne sont pas parallèles. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Deux droites non verticales de même coefficient directeur sont parallèles. », la proposition B : « Deux droites parallèles non verticales ont le même coefficient directeur. » et la proposition C : « Les droites d'équations $y = 4x + 1$ et $y = 4x - 3$ sont parallèles. ».`,
    r`**Étape 1 — Déterminer le coefficient directeur.**
La droite cherchée est parallèle à $d : y = -x + 2$, de coefficient directeur $-1$. Elle a donc pour équation
$$y = -x + p'.$$

**Étape 2 — Utiliser le passage par l'origine.**
L'origine du repère est le point $(0\,;\,0)$. Comme la droite passe par ce point :
$$0 = -0 + p' \iff p' = 0.$$

**Étape 3 — Identifier la bonne réponse.**
L'équation est donc $y = -x$, ce qui correspond à la proposition C. La proposition A utilise le mauvais coefficient directeur, B ne passe pas par l'origine et D possède une ordonnée à l'origine non nulle.

> **Conclusion.** La bonne réponse est la proposition C : « $y = -x$ ».`,
    r`**Étape 1 — Écrire l'équation de la parallèle.**
La droite cherchée est parallèle à $d : y = -2x + 5$ : elle a donc le même coefficient directeur, $m = -2$. Son équation est de la forme
$$y = -2x + p'.$$

**Étape 2 — Utiliser le point $A(3\,;\,1)$.**
Comme $A$ appartient à cette droite :
$$1 = -2 \times 3 + p' = -6 + p'.$$
On en déduit $p' = 1 + 6 = 7$.

**Étape 3 — Vérifier.**
La droite a pour équation $y = -2x + 7$. Pour $x = 3$, $y = -6 + 7 = 1$, ce qui correspond bien au point $A$. L'ordonnée à l'origine est $7$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{7}$.`,
    r`**Étape 1 — Identifier le coefficient directeur.**
La droite $d : y = 2x - 1$ a pour coefficient directeur $2$. Toute droite parallèle à $d$ a donc pour équation
$$y = 2x + p'.$$

**Étape 2 — Déterminer $p'$ avec le point $A(1\,;\,5)$.**
On remplace $x$ par $1$ et $y$ par $5$ :
$$5 = 2 \times 1 + p' \iff p' = 3.$$

**Étape 3 — Identifier la bonne réponse.**
L'équation réduite est $y = 2x + 3$, ce qui correspond à la proposition B. La proposition A est l'équation de $d$ elle-même, C utilise le mauvais signe pour $m$ et D ne passe pas par $A$ car $2 \times 1 + 5 = 7 \ne 5$.

> **Conclusion.** La bonne réponse est la proposition B : « $y = 2x + 3$ ».`,
    r`**Étape 1 — Lire les coefficients directeurs.**
La droite d'équation $y = 3x - 4$ a pour coefficient directeur $3$. La droite d'équation $y = 3x + 7$ a également pour coefficient directeur $3$.

**Étape 2 — Appliquer le critère.**
Les deux droites sont non verticales et ont le même coefficient directeur $3$ : elles sont donc parallèles. Leurs ordonnées à l'origine, $-4$ et $7$, sont différentes, donc elles sont parallèles et distinctes.

**Étape 3 — Conclure.**
Les deux droites sont bien parallèles : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Déterminer la droite $d'$.**
La droite $d : y = -3x + 2$ a pour coefficient directeur $-3$. La droite $d'$, parallèle à $d$, a donc pour équation $y = -3x + p'$. Comme $A(1\,;\,4)$ appartient à $d'$ :
$$4 = -3 \times 1 + p' \iff p' = 7.$$
Ainsi $d' : y = -3x + 7$. Les propositions A et B sont vraies.

**Étape 2 — Vérifier le point $(0\,;\,7)$.**
Pour $x = 0$, $y = -3 \times 0 + 7 = 7$. La droite $d'$ passe par $(0\,;\,7)$, ce qui est cohérent avec l'ordonnée à l'origine $7$. La proposition C est vraie.

**Étape 3 — Éliminer D.**
Avec l'équation $y = -3x + 4$ proposée en D, pour $x = 1$, on obtient $y = -3 + 4 = 1 \ne 4$ : la droite ne passe pas par $A$. De plus, elle est parallèle à $d$ mais ne passe pas par le point imposé. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d'$ a pour coefficient directeur $-3$. », la proposition B : « $d'$ a pour équation $y = -3x + 7$. » et la proposition C : « $d'$ passe par le point $(0\,;\,7)$. ».`,
    r`**Étape 1 — Mettre l'équation sous forme réduite.**
On part de $4x - 2y + 3 = 0$. On isole $-2y$ :
$$-2y = -4x - 3.$$
On divise par $-2$ :
$$y = \frac{-4}{-2}x + \frac{-3}{-2} = 2x + \frac{3}{2}.$$
Le coefficient directeur de cette droite est donc $2$.

**Étape 2 — Utiliser le parallélisme.**
Toute droite parallèle à cette droite a le même coefficient directeur, c'est-à-dire $2$.

**Étape 3 — Conclure.**
Le coefficient directeur cherché est $2$. On peut vérifier que la droite $y = 2x$ est bien parallèle à la droite initiale.

> **Conclusion.** Le coefficient directeur est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer l'équation de la parallèle.**
La droite $d : y = \dfrac{2}{3}x - 4$ a pour coefficient directeur $\dfrac{2}{3}$. La droite cherchée, parallèle à $d$ et passant par $A(2\,;\,2)$, a donc pour équation $y = \dfrac{2}{3}x + p'$ avec
$$2 = \frac{2}{3} \times 2 + p' \iff p' = 2 - \frac{4}{3} = \frac{2}{3}.$$
Son équation est $y = \dfrac{2}{3}x + \dfrac{2}{3}$.

**Étape 2 — Chercher l'abscisse à l'origine.**
On résout
$$\frac{2}{3}x + \frac{2}{3} = 0 \iff \frac{2}{3}x = -\frac{2}{3} \iff x = -1.$$
On peut aussi utiliser la formule $x_0 = -\dfrac{p'}{m} = -\dfrac{2/3}{2/3} = -1$.

**Étape 3 — Vérifier.**
Pour $x = -1$, $y = \dfrac{2}{3} \times (-1) + \dfrac{2}{3} = 0$. La droite coupe bien l'axe des abscisses en $-1$.

> **Conclusion.** L'abscisse à l'origine est $\boxed{-1}$.`,
    r`**Étape 1 — Mettre l'équation de la droite de référence sous forme réduite.**
On part de $2x + 3y - 1 = 0$, donc $3y = -2x + 1$ et
$$y = -\frac{2}{3}x + \frac{1}{3}.$$
Le coefficient directeur est $-\dfrac{2}{3}$.

**Étape 2 — Déterminer la parallèle passant par $A(3\,;\,-1)$.**
La droite cherchée a pour équation $y = -\dfrac{2}{3}x + p'$. Comme $A(3\,;\,-1)$ appartient à cette droite :
$$-1 = -\frac{2}{3} \times 3 + p' = -2 + p' \iff p' = 1.$$
Son équation est donc $y = -\dfrac{2}{3}x + 1$.

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition C. La proposition A utilise le mauvais signe pour le coefficient directeur, B ne passe pas par $A$ (pour $x = 3$, on obtient $y = 1$) et D utilise l'inverse de $-\dfrac{2}{3}$.

> **Conclusion.** La bonne réponse est la proposition C : « $y = -\dfrac{2}{3}x + 1$ ».`,
    r`**Étape 1 — Réduire la première équation.**
De $2x - 3y + 1 = 0$, on tire $-3y = -2x - 1$, puis
$$y = \frac{2}{3}x + \frac{1}{3}.$$
Son coefficient directeur est $\dfrac{2}{3}$.

**Étape 2 — Réduire la seconde équation.**
De $4x - 6y - 5 = 0$, on tire $-6y = -4x + 5$, puis
$$y = \frac{4}{6}x - \frac{5}{6} = \frac{2}{3}x - \frac{5}{6}.$$
Son coefficient directeur est aussi $\dfrac{2}{3}$.

**Étape 3 — Conclure.**
Les deux droites ont le même coefficient directeur $\dfrac{2}{3}$ : elles sont parallèles. Leurs ordonnées à l'origine, $\dfrac{1}{3}$ et $-\dfrac{5}{6}$, sont différentes, donc elles sont distinctes. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Déterminer la droite $d'$.**
La droite $d : y = 2x + 1$ a pour coefficient directeur $2$. La droite $d'$, parallèle à $d$, a donc pour équation $y = 2x + p'$. Comme $A(1\,;\,5)$ appartient à $d'$ :
$$5 = 2 \times 1 + p' \iff p' = 3.$$
Ainsi $d' : y = 2x + 3$. Les propositions A et B sont vraies.

**Étape 2 — Vérifier le point $(0\,;\,3)$.**
Pour $x = 0$, $y = 2 \times 0 + 3 = 3$ : la droite $d'$ passe par $(0\,;\,3)$. La proposition C est vraie.

**Étape 3 — Éliminer D.**
Pour l'équation $y = 2x + 5$ proposée en D, en $x = 1$, on obtient $y = 2 + 5 = 7 \ne 5$ : cette droite ne passe pas par $A(1\,;\,5)$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d'$ a pour coefficient directeur $2$. », la proposition B : « $d'$ a pour équation $y = 2x + 3$. » et la proposition C : « $d'$ passe par le point $(0\,;\,3)$. ».`,
    r`**Étape 1 — Traduire le parallélisme.**
Les droites d'équations $y = (m - 2)x + 1$ et $y = 3x - 4$ sont non verticales. Elles sont parallèles si et seulement si leurs coefficients directeurs sont égaux :
$$m - 2 = 3.$$

**Étape 2 — Résoudre.**
On ajoute $2$ aux deux membres :
$$m = 3 + 2 = 5.$$

**Étape 3 — Vérifier.**
Pour $m = 5$, la première droite a pour équation $y = 3x + 1$. Elle a bien le même coefficient directeur $3$ que la droite $y = 3x - 4$, et leurs ordonnées à l'origine $1$ et $-4$ sont différentes : elles sont parallèles et distinctes.

> **Conclusion.** La valeur cherchée est $m = \boxed{5}$.`,
    r`**Étape 1 — Réduire l'équation de la droite de référence.**
De $3x + 4y - 5 = 0$, on tire $4y = -3x + 5$, puis
$$y = -\frac{3}{4}x + \frac{5}{4}.$$
Son coefficient directeur est $-\dfrac{3}{4}$.

**Étape 2 — Déterminer la parallèle passant par $A(2\,;\,-3)$.**
La droite cherchée a pour équation $y = -\dfrac{3}{4}x + p'$. Comme $A(2\,;\,-3)$ appartient à cette droite :
$$-3 = -\frac{3}{4} \times 2 + p' = -\frac{3}{2} + p' \iff p' = -3 + \frac{3}{2} = -\frac{3}{2}.$$
Son équation réduite est $y = -\dfrac{3}{4}x - \dfrac{3}{2}$.

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition D. Les propositions A et B passent par $A$ mais n'ont pas le bon coefficient directeur, et C est l'équation de la droite initiale.

> **Conclusion.** La bonne réponse est la proposition D : « $y = -\dfrac{3}{4}x - \dfrac{3}{2}$ ».`,
    r`**Étape 1 — Réduire la première équation.**
On part de $(m + 1)x - 2y + 3 = 0$. On isole $-2y$ :
$$-2y = -(m + 1)x - 3.$$
En divisant par $-2$ :
$$y = \frac{m + 1}{2}x + \frac{3}{2}.$$
Son coefficient directeur est $\dfrac{m + 1}{2}$.

**Étape 2 — Réduire la seconde équation.**
De $3x + y - 1 = 0$, on tire
$$y = -3x + 1.$$
Son coefficient directeur est $-3$.

**Étape 3 — Égaler les coefficients directeurs.**
Les deux droites sont parallèles si et seulement si
$$\frac{m + 1}{2} = -3 \iff m + 1 = -6 \iff m = -7.$$
Pour $m = -7$, la première droite a pour équation $y = -3x + \dfrac{3}{2}$, bien parallèle à $y = -3x + 1$.

> **Conclusion.** La valeur cherchée est $m = \boxed{-7}$.`,
    r`**Étape 1 — Lire le coefficient directeur de la première droite.**
La droite d'équation $y = \dfrac{3}{2}x + 1$ a pour coefficient directeur $\dfrac{3}{2}$.

**Étape 2 — Réduire la seconde équation.**
De $6x - 4y + 5 = 0$, on tire $-4y = -6x - 5$, puis
$$y = \frac{-6}{-4}x + \frac{-5}{-4} = \frac{3}{2}x + \frac{5}{4}.$$
Son coefficient directeur est aussi $\dfrac{3}{2}$.

**Étape 3 — Conclure.**
Les deux droites ont le même coefficient directeur $\dfrac{3}{2}$ : elles sont parallèles. Leurs ordonnées à l'origine, $1$ et $\dfrac{5}{4}$, sont différentes, donc elles sont parallèles et distinctes. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Établir la condition de parallélisme.**
Les coefficients directeurs de $d_m$ et $d'$ sont respectivement $2m - 1$ et $5$. Les droites sont parallèles si et seulement si
$$2m - 1 = 5 \iff 2m = 6 \iff m = 3.$$
La proposition A est vraie et D est fausse, car le coefficient directeur de $d_m$ dépend de $m$.

**Étape 2 — Vérifier B.**
Si $m = 0$, alors $d_0$ a pour équation $y = -x + 3$, de coefficient directeur $-1$. Comme $-1 \ne 5$, les droites $d_0$ et $d'$ ne sont pas parallèles. La proposition B est vraie.

**Étape 3 — Vérifier C.**
Si $m = 3$, alors $2m - 1 = 5$ et $d_3$ a pour équation $y = 5x + 3$. La proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d_m$ et $d'$ sont parallèles si et seulement si $m = 3$. », la proposition B : « Si $m = 0$, alors $d_m$ et $d'$ ne sont pas parallèles. » et la proposition C : « Si $m = 3$, alors $d_m$ a pour équation $y = 5x + 3$. ».`,
    r`**Étape 1 — Calculer le coefficient directeur de $d$.**
Pour $A(-2\,;\,3)$ et $B(2\,;\,-5)$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{-5 - 3}{2 - (-2)} = \frac{-8}{4} = -2.$$

**Étape 2 — Déterminer la parallèle passant par $C(1\,;\,4)$.**
La droite cherchée a pour coefficient directeur $-2$ et pour équation $y = -2x + p'$. Comme $C(1\,;\,4)$ appartient à cette droite :
$$4 = -2 \times 1 + p' \iff p' = 6.$$

**Étape 3 — Conclure et vérifier.**
La droite a pour équation $y = -2x + 6$, donc son ordonnée à l'origine est $6$. Pour $x = 1$, on obtient $y = -2 + 6 = 4$, ce qui correspond bien au point $C$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{6}$.`,
  ],
  "2nde-droites-p5-s0": [
    r`**Étape 1 — Comparer les coefficients directeurs.**
Les deux droites sont sous forme réduite. Celle de $d$ est $2$ et celle de $d'$ est $2$. Les coefficients directeurs sont égaux : les droites sont donc parallèles.

**Étape 2 — Comparer les ordonnées à l'origine.**
L'ordonnée à l'origine de $d$ vaut $1$, celle de $d'$ vaut $-3$. Comme $1 \ne -3$, les deux droites sont distinctes : elles n'ont aucun point commun.

**Étape 3 — Éliminer les autres propositions.**
Deux droites parallèles distinctes ne sont pas sécantes et ne sont pas confondues. Elles ne sont pas perpendiculaires car le produit de leurs coefficients directeurs vaut $2 \times 2=4 \ne -1$.

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont strictement parallèles. ».`,
    r`**Étape 1 — Comparer les coefficients directeurs.**
Les droites $d : y=3x+1$ et $d' : y=3x+5$ ont le même coefficient directeur $3$. Elles sont donc parallèles.

**Étape 2 — Comparer les ordonnées à l'origine.**
L'ordonnée à l'origine de $d$ est $1$, celle de $d'$ est $5$. Comme $1 \ne 5$, les droites sont strictement parallèles et ne se rencontrent jamais.

**Étape 3 — Conclure sur le nombre de points communs.**
Deux droites strictement parallèles n'ont aucun point commun. Le nombre de points communs est donc $0$.

> **Conclusion.** Le nombre de points communs est $\boxed{0}$.`,
    r`**Étape 1 — Comparer les coefficients directeurs.**
La droite $d : y=-x+4$ a pour coefficient directeur $-1$, et $d' : y=2x+1$ a pour coefficient directeur $2$. Comme $-1 \ne 2$, les droites ne sont pas parallèles : elles sont sécantes.

**Étape 2 — Justifier l'unicité du point commun.**
Deux droites non parallèles ont exactement un point commun. On peut le vérifier en résolvant $-x+4=2x+1$ : on obtient $3=3x$, soit $x=1$, puis $y=3$. Le point $I(1\,;\,3)$ est l'unique point commun.

**Étape 3 — Éliminer les autres propositions.**
Deux droites distinctes ne peuvent pas avoir deux points communs ni une infinité de points communs, sinon elles seraient confondues. Elles ne sont pas parallèles, donc pas sans point commun. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Un unique point commun. ».`,
    r`**Étape 1 — Étudier le couple A.**
Les droites $d_1 : y=2x+1$ et $d_2 : y=2x-4$ ont le même coefficient directeur $2$ et des ordonnées à l'origine différentes ($1$ et $-4$). Elles sont strictement parallèles : A convient.

**Étape 2 — Étudier les couples B et C.**
B : les coefficients directeurs sont $3$ et $-3$, différents, donc les droites sont sécantes : B ne convient pas. C : les deux équations sont identiques, $d_1$ et $d_2$ sont confondues, donc en particulier parallèles : C convient.

**Étape 3 — Étudier le couple D.**
D : les coefficients directeurs sont $1$ et $2$, différents : les droites sont sécantes et ne sont pas parallèles. D ne convient pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $d_1 : y=2x+1$ et $d_2 : y=2x-4$ » et C : « $d_1 : y=5x-2$ et $d_2 : y=5x-2$ ».`,
    r`**Étape 1 — Rappeler la définition de droites parallèles.**
Deux droites sont parallèles lorsqu'elles ont la même direction, c'est-à-dire lorsque leurs vecteurs directeurs sont colinéaires. Elles peuvent alors être strictement parallèles ou confondues.

**Étape 2 — Utiliser l'hypothèse sur les points communs.**
Si deux droites parallèles ont au moins un point commun, alors ce point appartient aux deux droites. Comme elles ont la même direction et passent par ce point, elles sont entièrement superposées : elles ont tous leurs points en commun.

**Étape 3 — Conclure sur le vocabulaire.**
Deux droites parallèles qui ont tous leurs points en commun, comme $d : y=2x+1$ et $d' : y=2x+1$, sont appelées droites confondues.

> **Conclusion.** Deux telles droites sont dites confondues.`,
    r`**Étape 1 — Écrire l'égalité des ordonnées.**
Au point d'intersection $I$, les deux expressions de $y$ sont égales :
$$2x-1=-x+5.$$

**Étape 2 — Résoudre l'équation.**
On ajoute $x$ et $1$ aux deux membres : $3x=6$, donc $x=2$. L'abscisse de $I$ est donc $2$.

**Étape 3 — Vérifier.**
Pour $x=2$, la première droite donne $y=2 \times 2-1=3$ et la seconde donne $y=-2+5=3$. Le point $I(2\,;\,3)$ appartient bien aux deux droites. Son abscisse est $2$.

> **Conclusion.** L'abscisse du point d'intersection est $\boxed{2}$.`,
    r`**Étape 1 — Lire les coefficients.**
Pour $d : 2x-3y+1=0$, on a $(a\,;\,b\,;\,c)=(2\,;\,-3\,;\,1)$. Pour $d' : 4x-6y-5=0$, on a $(a'\,;\,b'\,;\,c')=(4\,;\,-6\,;\,-5)$.

**Étape 2 — Comparer les coefficients de $x$ et de $y$.**
On remarque $(a'\,;\,b')=(4\,;\,-6)=2 \times (2\,;\,-3)=2(a\,;\,b)$. Les vecteurs normaux sont colinéaires, donc les droites sont parallèles. Le déterminant vaut $a b'-a'b=2 \times (-6)-4 \times (-3)=-12+12=0$.

**Étape 3 — Vérifier si elles sont confondues.**
Si les droites étaient confondues, on aurait aussi $c'=2c$, soit $-5=2 \times 1=2$, ce qui est faux. Les équations ne sont pas proportionnelles : les droites sont strictement parallèles. Le produit $aa'+bb'=2 \times 4+(-3) \times (-6)=26 \ne 0$ exclut aussi la perpendicularité.

> **Conclusion.** La bonne réponse est la proposition D : « Elles sont strictement parallèles. ».`,
    r`**Étape 1 — Comparer les coefficients directeurs.**
Les deux droites sont sous forme réduite : $d : y=4x-1$ et $d' : y=4x+3$. Elles ont le même coefficient directeur $4$, donc elles sont parallèles. L'affirmation A est vraie.

**Étape 2 — Comparer les ordonnées à l'origine.**
L'ordonnée à l'origine de $d$ vaut $-1$, celle de $d'$ vaut $3$. Comme $-1 \ne 3$, les droites ne sont pas confondues : B est fausse. Elles sont donc strictement parallèles : C est vraie.

**Étape 3 — Conclure sur les points communs.**
Deux droites strictement parallèles n'ont aucun point commun : D est vraie. On peut aussi vérifier qu'il n'existe aucun $x$ tel que $4x-1=4x+3$, car cela donnerait $-1=3$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elles sont parallèles. », C : « Elles sont strictement parallèles. » et D : « Elles n'ont aucun point commun. ».`,
    r`**Étape 1 — Utiliser la condition de parallélisme.**
Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur. La droite $d : y=2x+1$ a pour coefficient directeur $2$. La droite $\Delta$, parallèle à $d$, a donc aussi pour coefficient directeur $2$.

**Étape 2 — Déterminer l'ordonnée à l'origine.**
L'équation de $\Delta$ est de la forme $y=2x+p$. Elle passe par $A(0\,;\,3)$, donc $3=2 \times 0+p$, d'où $p=3$.

**Étape 3 — Vérifier.**
La droite $\Delta$ a pour équation $y=2x+3$. Elle passe bien par $A(0\,;\,3)$ et son coefficient directeur est $2$, égal à celui de $d$.

> **Conclusion.** L'expression cherchée est $\boxed{2x+3}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $d : 2x-y+1=0$, on a $a=2$, $b=-1$. Pour $d' : 4x+my-3=0$, on a $a'=4$, $b'=m$.

**Étape 2 — Écrire la condition de parallélisme.**
Les droites sont parallèles si et seulement si $a b'-a'b=0$ :
$$2 \times m-4 \times (-1)=0 \iff 2m+4=0 \iff m=-2.$$

**Étape 3 — Vérifier que les droites ne sont pas confondues.**
Pour $m=-2$, $d' : 4x-2y-3=0$, soit $2(2x-y)-3=0$. Or $d$ donne $2x-y=-1$, donc $2(2x-y)-3=-2-3=-5 \ne 0$ : le point de $d$ ne vérifie pas $d'$. Les droites sont bien strictement parallèles.

> **Conclusion.** La valeur cherchée est $m=\boxed{-2}$.`,
    r`**Étape 1 — Comparer les coefficients de $x$ et de $y$.**
Pour que $d' : -6x+4y+c=0$ soit la même droite que $d : 3x-2y+1=0$, les coefficients doivent être proportionnels. On a $-6=3 \times (-2)$ et $4=-2 \times (-2)$, donc le coefficient de proportionnalité est $k=-2$.

**Étape 2 — Déterminer $c$.**
Pour que les équations soient proportionnelles, il faut aussi $c=k \times 1=-2 \times 1=-2$. L'équation de $d'$ devient alors $-6x+4y-2=0$, soit en divisant par $-2$ : $3x-2y+1=0$.

**Étape 3 — Conclure.**
Pour $c=-2$, les deux équations définissent exactement la même droite : elles sont confondues.

> **Conclusion.** La valeur cherchée est $c=\boxed{-2}$.`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m-1)x+2y-1=0$ et $d' : 4x+(m+1)y+3=0$, le déterminant vaut
$$(m-1)(m+1)-4 \times 2=m^2-1-8=m^2-9.$$

**Étape 2 — Résoudre l'équation de parallélisme.**
Les droites sont parallèles si et seulement si $m^2-9=0$, c'est-à-dire $(m-3)(m+3)=0$. On obtient $m=3$ ou $m=-3$.

**Étape 3 — Vérifier qu'elles sont strictement parallèles.**
Pour $m=3$ : $d : 2x+2y-1=0$ et $d' : 4x+4y+3=0$. Les coefficients sont proportionnels de rapport $2$, mais $3 \ne 2 \times (-1)$, donc les droites sont strictement parallèles. Pour $m=-3$ : $d : -4x+2y-1=0$ et $d' : 4x-2y+3=0$. Le rapport est $-1$, mais $3 \ne -1 \times (-1)=1$, donc elles sont aussi strictement parallèles. L'ensemble des valeurs est $\{-3\,;\,3\}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-3\,;\,3\}$ ».`,
    r`**Étape 1 — Déterminer le point d'intersection.**
On résout le système formé par $2x+y-1=0$ et $x-y+2=0$. En additionnant les deux équations : $3x+1=0$, donc $x=-\frac13$. La seconde donne $y=x+2=-\frac13+2=\frac53$. Ainsi $I\left(-\frac13\,;\,\frac53\right)$ : les droites sont sécantes. A et B sont vraies.

**Étape 2 — Lire les coefficients directeurs.**
$d : 2x+y-1=0$ donne $y=-2x+1$, donc son coefficient directeur est $-2$ : C est vraie. $d' : x-y+2=0$ donne $y=x+2$, donc son coefficient directeur est $1$.

**Étape 3 — Tester la perpendicularité.**
Le produit des coefficients directeurs vaut $(-2) \times 1=-2 \ne -1$. Les droites ne sont pas perpendiculaires : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les droites $d$ et $d'$ sont sécantes. », B : « Leur point d'intersection est $I\left(-\frac13\,;\,\frac53\right)$. » et C : « La droite $d$ a pour coefficient directeur $-2$. ».`,
    r`**Étape 1 — Écrire la condition de parallélisme.**
Pour $d : (m+1)x-3y+2=0$ et $d' : 4x+2y-1=0$, on a $a=m+1$, $b=-3$, $a'=4$, $b'=2$. Le déterminant est
$$(m+1) \times 2-4 \times (-3)=2m+2+12=2m+14.$$

**Étape 2 — Résoudre.**
Les droites sont parallèles si et seulement si $2m+14=0$, soit $2m=-14$, d'où $m=-7$.

**Étape 3 — Vérifier.**
Pour $m=-7$, $d : -6x-3y+2=0$ et $d' : 4x+2y-1=0$. Les rapports des coefficients sont $\frac{4}{-6}=-\frac23$ et $\frac{2}{-3}=-\frac23$, mais $\frac{-1}{2} \ne -\frac23$ : les droites sont strictement parallèles, pas confondues.

> **Conclusion.** La valeur cherchée est $m=\boxed{-7}$.`,
    r`**Étape 1 — Exprimer $x$ en fonction de $y$.**
La droite $d' : x+2y-5=0$ donne $x=5-2y$.

**Étape 2 — Substituer dans l'équation de $d$.**
Dans $d : 2x-3y+4=0$, on remplace $x$ par $5-2y$ :
$$2(5-2y)-3y+4=0 \iff 10-4y-3y+4=0 \iff 14-7y=0.$$
Donc $y=2$, puis $x=5-2 \times 2=1$. Le point d'intersection est $I(1\,;\,2)$.

**Étape 3 — Calculer la somme et vérifier.**
La somme des coordonnées vaut $1+2=3$. Contrôle : $2 \times 1-3 \times 2+4=2-6+4=0$ et $1+2 \times 2-5=1+4-5=0$ : $I$ appartient bien aux deux droites.

> **Conclusion.** La somme des coordonnées est $\boxed{3}$.`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : mx+2y-1=0$ et $d' : 4x+(m+2)y+3=0$ :
$$D=m(m+2)-4 \times 2=m^2+2m-8.$$

**Étape 2 — Résoudre $D=0$.**
On factorise : $m^2+2m-8=(m+4)(m-2)$. Donc $D=0 \iff m=-4$ ou $m=2$. Les valeurs candidates sont $-4$ et $2$.

**Étape 3 — Vérifier qu'elles conviennent.**
Pour $m=-4$ : $d : -4x+2y-1=0$ et $d' : 4x-2y+3=0$. On a $(a'\,;\,b')=-(a\,;\,b)$ mais $3 \ne -(-1)=1$, donc les droites sont strictement parallèles. Pour $m=2$ : $d : 2x+2y-1=0$ et $d' : 4x+4y+3=0$. On a $(a'\,;\,b')=2(a\,;\,b)$ mais $3 \ne 2 \times (-1)=-2$, donc elles sont strictement parallèles. L'ensemble cherché est $\{-4\,;\,2\}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-4\,;\,2\}$ ».`,
    r`**Étape 1 — Comparer les coefficients de $x$ et de $y$.**
Pour $d' : 4x+6y+c=0$ et $d : 2x+3y-5=0$, on a $(4\,;\,6)=2 \times (2\,;\,3)$. Le coefficient de proportionnalité est donc $2$.

**Étape 2 — Déterminer $c$.**
Les deux équations définissent la même droite si et seulement si tous les coefficients sont proportionnels de rapport $2$. Il faut donc $c=2 \times (-5)=-10$.

**Étape 3 — Vérifier.**
Avec $c=-10$, $d' : 4x+6y-10=0$, soit en divisant par $2$ : $2x+3y-5=0$, qui est exactement l'équation de $d$. Les droites sont confondues.

> **Conclusion.** La valeur cherchée est $c=\boxed{-10}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $d : mx+y-1=0$ et $d' : x+my+1=0$, on a $a=m$, $b=1$, $a'=1$, $b'=m$. Donc
$$D=a b'-a'b=m \times m-1 \times 1=m^2-1.$$

**Étape 2 — Discuter suivant les valeurs de $m$.**
Les droites sont parallèles si et seulement si $D=0$, c'est-à-dire $m^2=1$, soit $m=1$ ou $m=-1$. A est vraie. Pour $m=1$ : $d : x+y-1=0$ et $d' : x+y+1=0$ ; les coefficients de $x$ et $y$ sont égaux mais les constantes diffèrent, donc les droites sont strictement parallèles : B est vraie. Pour $m=-1$ : $d : -x+y-1=0$ et $d' : x-y+1=0$. En multipliant la première par $-1$, on retrouve $x-y+1=0$ : les droites sont confondues : C est vraie.

**Étape 3 — Vérifier D.**
Pour $m=0$, $D=0^2-1=-1 \ne 0$ : les droites sont sécantes, pas parallèles. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les droites sont parallèles si et seulement si $m=1$ ou $m=-1$. », B : « Pour $m=1$, elles sont strictement parallèles. » et C : « Pour $m=-1$, elles sont confondues. ».`,
    r`**Étape 1 — Déterminer la parallèle à $d_1$ passant par $B$.**
La droite $d_1 : y=2x+1$ a pour coefficient directeur $2$. Toute parallèle à $d_1$ a donc une équation de la forme $y=2x+p$. Elle passe par $B(1\,;\,0)$, donc $0=2 \times 1+p$, d'où $p=-2$. La parallèle est $\Delta : y=2x-2$.

**Étape 2 — Trouver l'intersection $C$ de $\Delta$ et de $d_2$.**
On résout $2x-2=-x+4$. Ainsi $3x=6$, donc $x=2$, puis $y=2 \times 2-2=2$. Le point $C$ a pour coordonnées $(2\,;\,2)$.

**Étape 3 — Conclure sur l'abscisse.**
L'abscisse de $C$ est $2$. Contrôle : $C(2\,;\,2)$ appartient à $d_2$ car $-2+4=2$, et à $\Delta$ car $2 \times 2-2=2$.

> **Conclusion.** L'abscisse de $C$ est $\boxed{2}$.`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m+2)x-3y+1=0$ et $d' : 2x+(m-1)y-4=0$, on a $a=m+2$, $b=-3$, $a'=2$, $b'=m-1$. Le déterminant vaut
$$D=(m+2)(m-1)-2 \times (-3)=m^2+m-2+6=m^2+m+4.$$

**Étape 2 — Étudier le signe de $D$.**
Le discriminant de $m^2+m+4$ est $\Delta=1^2-4 \times 1 \times 4=1-16=-15<0$. Comme le coefficient de $m^2$ est $1>0$, on a $m^2+m+4>0$ pour tout réel $m$. Le déterminant ne s'annule donc jamais : les droites ne sont jamais parallèles, elles sont toujours sécantes.

**Étape 3 — Compter les entiers de $[-5\,;\,5]$.**
Tous les entiers $m$ de $[-5\,;\,5]$ conviennent, soit $5-(-5)+1=11$ valeurs. Contrôle pour $m=0$ : $D=4 \ne 0$, les droites $2x-3y+1=0$ et $2x-y-4=0$ sont sécantes.

> **Conclusion.** $\boxed{11}$ entiers $m$ de $[-5\,;\,5]$ conviennent.`,
  ],
  "2nde-droites-p5-s1": [
    r`**Étape 1 — Lire les coefficients.**
Pour $d : 2x+3y-1=0$, on a $a=2$, $b=3$. Pour $d' : 4x+6y+5=0$, on a $a'=4$, $b'=6$.

**Étape 2 — Calculer $ab'-a'b$.**
$$ab'-a'b=2 \times 6-4 \times 3=12-12=0.$$
Le déterminant est nul : les droites sont parallèles, ce qui est cohérent avec le fait que $(a'\,;\,b')=2(a\,;\,b)$.

**Étape 3 — Éliminer les autres propositions.**
B propose $12$, qui est seulement le produit $ab'$ ; C propose $-12$, qui est l'opposé de $a'b$ ; D propose $24$, qui est $2 \times 12$. Seule la proposition A donne $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Lire les coefficients.**
Pour $d : 3x-y+2=0$, on a $a=3$, $b=-1$. Pour $d' : x+2y-1=0$, on a $a'=1$, $b'=2$.

**Étape 2 — Appliquer la formule.**
$$ab'-a'b=3 \times 2-1 \times (-1)=6-(-1)=6+1=7.$$

**Étape 3 — Interpréter.**
Le déterminant vaut $7 \ne 0$ : les droites $d$ et $d'$ ne sont pas parallèles, elles sont sécantes. La valeur demandée est bien $7$.

> **Conclusion.** On obtient $ab'-a'b=\boxed{7}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $d : x-2y+3=0$, $a=1$, $b=-2$. Pour $d' : 2x-4y+1=0$, $a'=2$, $b'=-4$. Ainsi
$$ab'-a'b=1 \times (-4)-2 \times (-2)=-4+4=0.$$
Les droites sont donc parallèles.

**Étape 2 — Comparer les coefficients.**
On a $(a'\,;\,b')=(2\,;\,-4)=2 \times (1\,;\,-2)=2(a\,;\,b)$. Si les droites étaient confondues, on aurait aussi $c'=2c$, soit $1=2 \times 3=6$, ce qui est faux.

**Étape 3 — Conclure et éliminer les autres propositions.**
Les équations ne sont pas proportionnelles : les droites sont strictement parallèles. A est faux car elles ont le même déterminant nul, donc ne sont pas sécantes. C est faux car $1 \ne 6$. D est faux car $aa'+bb'=1 \times 2+(-2) \times (-4)=10 \ne 0$.

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont strictement parallèles. ».`,
    r`**Étape 1 — Étudier le couple A.**
Pour $d : 2x-y+1=0$ et $d' : 4x-2y-3=0$ : $ab'-a'b=2 \times (-2)-4 \times (-1)=-4+4=0$. Les droites sont parallèles : A convient.

**Étape 2 — Étudier les couples B et C.**
B : $ab'-a'b=1 \times (-1)-1 \times 1=-2 \ne 0$ : les droites sont sécantes, B ne convient pas. C : $3 \times 4-6 \times 2=12-12=0$ : les droites sont parallèles (et même confondues), C convient.

**Étape 3 — Étudier le couple D.**
D : $ab'-a'b=1 \times 1-2 \times 2=1-4=-3 \ne 0$ : les droites sont sécantes, D ne convient pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $d : 2x-y+1=0$ et $d' : 4x-2y-3=0$ » et C : « $d : 3x+2y-5=0$ et $d' : 6x+4y-10=0$ ».`,
    r`**Étape 1 — Identifier les équations réduites.**
La droite $d$ a pour équation $y=3x+1$, donc $m=3$ et $p=1$. La droite $d'$ a pour équation $y=3x+5$, donc $m'=3$ et $p'=5$.

**Étape 2 — Calculer la différence demandée.**
$$p'-p=5-1=4.$$
On peut vérifier que les droites sont bien parallèles : $m=m'=3$, et comme $p \ne p'$, elles sont strictement parallèles.

**Étape 3 — Conclure.**
La différence des ordonnées à l'origine vaut $p'-p=4$.

> **Conclusion.** La différence vaut $p'-p=4$.`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m-2)x+3y+1=0$ et $d' : 4x-6y+5=0$, on a $a=m-2$, $b=3$, $a'=4$, $b'=-6$. Donc
$$ab'-a'b=(m-2) \times (-6)-4 \times 3=-6m+12-12=-6m.$$

**Étape 2 — Résoudre la condition de parallélisme.**
Les droites sont parallèles si et seulement si $-6m=0$, c'est-à-dire $m=0$.

**Étape 3 — Vérifier.**
Pour $m=0$ : $d : -2x+3y+1=0$ et $d' : 4x-6y+5=0$. On a $(a'\,;\,b')=(4\,;\,-6)=-2 \times (-2\,;\,3)$, mais $5 \ne -2 \times 1=-2$. Les droites sont donc strictement parallèles, ce qui confirme que $m=0$ convient.

> **Conclusion.** La valeur cherchée est $m=\boxed{0}$.`,
    r`**Étape 1 — Calculer le déterminant en fonction de $m$.**
Pour $d : (m+1)x-2y+1=0$ et $d' : 3x+(m-2)y-4=0$ :
$$ab'-a'b=(m+1)(m-2)-3 \times (-2)=m^2-m-2+6=m^2-m+4.$$

**Étape 2 — Étudier le signe de $m^2-m+4$.**
Le discriminant de ce trinôme en $m$ vaut $\Delta=(-1)^2-4 \times 1 \times 4=1-16=-15<0$. Comme le coefficient de $m^2$ est $1>0$, on a $m^2-m+4>0$ pour tout réel $m$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Le déterminant ne s'annule jamais : les droites ne sont jamais parallèles. L'ensemble des valeurs de $m$ est donc $\varnothing$, proposition D. A, B et C proposent des valeurs qui annuleraient à tort le déterminant.

> **Conclusion.** La bonne réponse est la proposition D : « $\varnothing$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $d : 2x-3y+4=0$ et $d' : 4x-6y+1=0$ :
$$ab'-a'b=2 \times (-6)-4 \times (-3)=-12+12=0.$$
L'affirmation A est vraie : les droites sont parallèles.

**Étape 2 — Chercher si elles sont confondues.**
On a $(a'\,;\,b')=(4\,;\,-6)=2 \times (2\,;\,-3)=2(a\,;\,b)$. Les coefficients constants seraient proportionnels si $c'=2c$, soit $1=2 \times 4=8$, ce qui est faux.

**Étape 3 — Conclure sur les autres affirmations.**
Les équations ne sont pas proportionnelles : les droites sont strictement parallèles, donc B est vraie, C est fausse (elles ne sont pas confondues) et D est fausse (elles n'ont aucun point commun).

> **Conclusion.** Les bonnes réponses sont les propositions A : « $ab'-a'b=0$ » et B : « $d$ et $d'$ sont strictement parallèles. ».`,
    r`**Étape 1 — Mettre $d$ sous forme réduite.**
$2x-3y+5=0 \iff 3y=2x+5 \iff y=\frac23x+\frac53$. Le coefficient directeur de $d$ est donc $\frac23$.

**Étape 2 — Utiliser le parallélisme.**
La droite $d'$ est parallèle à $d$, donc elle a le même coefficient directeur $\frac23$. Son équation est de la forme $y=\frac23x+p$.

**Étape 3 — Déterminer $p$ et vérifier.**
$d'$ passe par l'origine $O(0\,;\,0)$, donc $0=\frac23 \times 0+p$, d'où $p=0$. Ainsi $d' : y=\frac23x$, ce qui s'écrit aussi $y=\frac{2x}{3}$. Contrôle : les deux droites ont bien le coefficient directeur $\frac23$ et des ordonnées à l'origine différentes.

> **Conclusion.** L'équation réduite cherchée est $y=\boxed{2x/3}$.`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m+1)x-3y+2=0$ et $d' : 2x+4y-1=0$, on a $a=m+1$, $b=-3$, $a'=2$, $b'=4$. Donc
$$ab'-a'b=(m+1) \times 4-2 \times (-3)=4m+4+6=4m+10.$$

**Étape 2 — Résoudre la condition de parallélisme.**
Les droites sont parallèles si et seulement si $4m+10=0$, soit $4m=-10$, d'où $m=-\frac{10}{4}=-\frac52=-2.5$.

**Étape 3 — Vérifier.**
Pour $m=-2.5$ : $d : -1.5x-3y+2=0$ et $d' : 2x+4y-1=0$. On a $(a'\,;\,b')=-\frac43 \times (-1.5\,;\,-3)$, mais $-\frac43 \times 2=-\frac83 \ne -1$. Les droites sont strictement parallèles, donc la valeur convient.

> **Conclusion.** La valeur cherchée est $m=\boxed{-2.5}$.`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m-2)x+(m+1)y-3=0$ et $d' : 4x+2y+1=0$, on a $a=m-2$, $b=m+1$, $a'=4$, $b'=2$. Ainsi
$$ab'-a'b=(m-2) \times 2-4(m+1)=2m-4-4m-4=-2m-8.$$

**Étape 2 — Résoudre.**
$-2m-8=0 \iff -2m=8 \iff m=-4$. Les droites sont donc parallèles uniquement pour $m=-4$.

**Étape 3 — Vérifier qu'elles ne sont pas confondues.**
Pour $m=-4$ : $d : -6x-3y-3=0$, soit en divisant par $-3$ : $2x+y+1=0$, et $d' : 4x+2y+1=0$. On a $4x+2y+1=2(2x+y)+1$. Or sur $d$, $2x+y=-1$, donc $2(2x+y)+1=-2+1=-1 \ne 0$. Les droites sont strictement parallèles.

> **Conclusion.** La valeur cherchée est $m=\boxed{-4}$.`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m-2)x+3y-1=0$ et $d' : 4x+(m+2)y+5=0$ :
$$ab'-a'b=(m-2)(m+2)-4 \times 3=m^2-4-12=m^2-16.$$

**Étape 2 — Résoudre $ab'-a'b=0$.**
$m^2-16=(m-4)(m+4)=0 \iff m=4$ ou $m=-4$. Les valeurs candidates sont donc $-4$ et $4$.

**Étape 3 — Vérifier qu'elles donnent des droites strictement parallèles.**
Pour $m=4$ : $d : 2x+3y-1=0$ et $d' : 4x+6y+5=0$. On a $(a'\,;\,b')=2(a\,;\,b)$ mais $5 \ne 2 \times (-1)=-2$ : strictement parallèles. Pour $m=-4$ : $d : -6x+3y-1=0$ et $d' : 4x-2y+5=0$. On a $(a'\,;\,b')=-\frac23(a\,;\,b)$ mais $5 \ne -\frac23 \times (-1)=\frac23$ : strictement parallèles. L'ensemble cherché est $\{-4\,;\,4\}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-4\,;\,4\}$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $d : 2x-3y+1=0$ et $d' : -4x+6y-2=0$ :
$$ab'-a'b=2 \times 6-(-4) \times (-3)=12-12=0.$$
Les droites sont parallèles : A est vraie.

**Étape 2 — Tester « confondues ».**
On a $(a'\,;\,b')=(-4\,;\,6)=-2 \times (2\,;\,-3)=-2(a\,;\,b)$. De plus $c'=-2=-2 \times 1=-2c$. Les trois coefficients sont proportionnels de rapport $-2$ : les deux équations définissent la même droite. Elles sont confondues : B est vraie et C est fausse.

**Étape 3 — Tester « perpendiculaires ».**
$aa'+bb'=2 \times (-4)+(-3) \times 6=-8-18=-26 \ne 0$. Les droites ne sont pas perpendiculaires : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $d$ et $d'$ sont parallèles. » et B : « $d$ et $d'$ sont confondues. ».`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m-2)x+3y-1=0$ et $d' : 4x+(m+2)y-2=0$ :
$$ab'-a'b=(m-2)(m+2)-4 \times 3=m^2-4-12=m^2-16.$$

**Étape 2 — Résoudre $ab'-a'b=0$.**
$m^2-16=(m-4)(m+4)=0 \iff m=4$ ou $m=-4$.

**Étape 3 — Tester chaque valeur.**
Pour $m=4$ : $d : 2x+3y-1=0$ et $d' : 4x+6y-2=0$. On a $d' = 2d$, donc les équations sont proportionnelles : les droites sont confondues. Pour $m=-4$ : $d : -6x+3y-1=0$ et $d' : 4x-2y-2=0$. En multipliant $d$ par $-\frac23$, on obtient $4x-2y+\frac23=0 \ne d'$ car $\frac23 \ne -2$ : les droites sont strictement parallèles. La seule valeur donnant des droites confondues est donc $m=4$.

> **Conclusion.** La valeur cherchée est $m=\boxed{4}$.`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m-1)x+2y+1=0$ et $d' : 2x+(m+1)y-3=0$ :
$$ab'-a'b=(m-1)(m+1)-2 \times 2=m^2-1-4=m^2-5.$$
Les droites sont parallèles si et seulement si $m^2-5=0$, soit $m=\sqrt5$ ou $m=-\sqrt5$. A est vraie.

**Étape 2 — Étudier le cas $m=\sqrt5$.**
Alors $d : (\sqrt5-1)x+2y+1=0$ et $d' : 2x+(\sqrt5+1)y-3=0$. Le rapport des coefficients de $x$ est
$$k=\frac{2}{\sqrt5-1}=\frac{2(\sqrt5+1)}{(\sqrt5-1)(\sqrt5+1)}=\frac{\sqrt5+1}{2}.$$
On vérifie $2k=\sqrt5+1$, donc les coefficients de $y$ sont bien proportionnels. Mais pour les constantes, $k \times 1=\frac{\sqrt5+1}{2} \ne -3$. Les droites sont strictement parallèles, pas confondues : B est fausse.

**Étape 3 — Étudier $m=-\sqrt5$ et $m=0$.**
Pour $m=-\sqrt5$, le rapport est $k=\frac{2}{-\sqrt5-1}=\frac{1-\sqrt5}{2}$ ; on a $2k=1-\sqrt5=m+1$, mais $k \times 1=\frac{1-\sqrt5}{2} \ne -3$ : les droites sont strictement parallèles, C est vraie. Pour $m=0$, le déterminant vaut $-5 \ne 0$ : les droites sont sécantes, D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $d$ et $d'$ sont parallèles si et seulement si $m=\sqrt5$ ou $m=-\sqrt5$. » et C : « Pour $m=-\sqrt5$, les droites $d$ et $d'$ sont strictement parallèles. ».`,
    r`**Étape 1 — Calculer un vecteur directeur de $(AB)$.**
On a $A(-1\,;\,2)$ et $B(3\,;\,m)$, donc $\overrightarrow{AB}(3-(-1)\,;\,m-2)=(4\,;\,m-2)$.

**Étape 2 — Trouver un vecteur directeur de $d$.**
La droite $d : 2x-y+1=0$ s'écrit $y=2x+1$. Son coefficient directeur est $2$, donc le vecteur $\vec u(1\,;\,2)$ est un vecteur directeur de $d$.

**Étape 3 — Traduire le parallélisme.**
Les droites $(AB)$ et $d$ sont parallèles si et seulement si $\overrightarrow{AB}$ et $\vec u$ sont colinéaires, c'est-à-dire si et seulement si
$$\det(\overrightarrow{AB},\vec u)=4 \times 2-1 \times (m-2)=8-m+2=10-m=0.$$
On obtient $m=10$. Contrôle : $\overrightarrow{AB}(4\,;\,8)=4\vec u$, les vecteurs sont bien colinéaires.

> **Conclusion.** La valeur cherchée est $m=\boxed{10}$.`,
    r`**Étape 1 — Écrire le déterminant en fonction de $m$.**
Pour $d_m$ et $d'_m$ :
$$ab'-a'b=(m-1)(m-3)-(2m+1)(m+2).$$
On développe : $(m-1)(m-3)=m^2-4m+3$ et $(2m+1)(m+2)=2m^2+5m+2$. Donc
$$ab'-a'b=m^2-4m+3-(2m^2+5m+2)=-m^2-9m+1.$$

**Étape 2 — Résoudre l'équation de parallélisme.**
$-m^2-9m+1=0 \iff m^2+9m-1=0$. Le discriminant vaut
$$\Delta=9^2-4 \times 1 \times (-1)=81+4=85>0.$$

**Étape 3 — Conclure sur le nombre de valeurs.**
Comme $\Delta>0$, l'équation du second degré admet deux solutions réelles distinctes : $m=\frac{-9-\sqrt{85}}{2}$ et $m=\frac{-9+\sqrt{85}}{2}$. Il y a donc $2$ valeurs de $m$ pour lesquelles les droites sont parallèles.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : 2x-y+1=0$ et $d' : (m+1)x+3y-4=0$ :
$$ab'-a'b=2 \times 3-(m+1) \times (-1)=6+m+1=m+7.$$

**Étape 2 — Tester $m=-7$.**
$-7+7=0$, donc $d$ et $d'$ sont parallèles : A est vraie. Pour $m=-7$, $d' : -6x+3y-4=0$. En multipliant $d$ par $-3$, on obtient $-6x+3y-3=0$, dont la constante $-3$ diffère de $-4$. Les droites sont strictement parallèles : B est vraie et C est fausse.

**Étape 3 — Tester $m=0$.**
Pour $m=0$, le déterminant vaut $0+7=7 \ne 0$ : les droites sont sécantes. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $m=-7$, les droites $d$ et $d'$ sont parallèles. », B : « Pour $m=-7$, les droites $d$ et $d'$ sont strictement parallèles. » et D : « Pour $m=0$, les droites $d$ et $d'$ sont sécantes. ».`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m-1)x+2y-1=0$ et $d' : 3x+(m+3)y+2=0$ :
$$ab'-a'b=(m-1)(m+3)-3 \times 2=m^2+2m-3-6=m^2+2m-9.$$
Les valeurs de $m$ cherchées sont les racines de $m^2+2m-9=0$.

**Étape 2 — Écarter le cas des droites confondues.**
Si les droites étaient confondues, les coefficients seraient proportionnels de rapport $k$. La constante donne $k \times (-1)=2$, donc $k=-2$. Le coefficient de $y$ donnerait alors $m+3=k \times 2=-4$, soit $m=-7$. Mais pour $m=-7$, le déterminant vaut $49-14-9=26 \ne 0$. Aucune racine ne donne des droites confondues : les deux valeurs conviennent.

**Étape 3 — Calculer le produit des racines.**
Pour $m^2+2m-9=0$, le produit des racines vaut $\frac{c}{a}=\frac{-9}{1}=-9$.

> **Conclusion.** Le produit des valeurs de $m$ est $\boxed{-9}$.`,
    r`**Étape 1 — Écrire le déterminant.**
Pour $d : (m-1)x+(m+2)y-1=0$ et $d' : (2m-3)x+(m+1)y+2=0$ :
$$ab'-a'b=(m-1)(m+1)-(2m-3)(m+2).$$
Or $(m-1)(m+1)=m^2-1$ et $(2m-3)(m+2)=2m^2+4m-3m-6=2m^2+m-6$. Donc
$$ab'-a'b=m^2-1-(2m^2+m-6)=-m^2-m+5.$$

**Étape 2 — Résoudre l'équation de parallélisme.**
$-m^2-m+5=0 \iff m^2+m-5=0$. Le discriminant vaut $\Delta=1^2-4 \times 1 \times (-5)=1+20=21>0$ : il y a bien deux valeurs distinctes de $m$.

**Étape 3 — Calculer la somme des racines.**
Pour $m^2+m-5=0$, la somme des racines vaut $-\frac{b}{a}=-\frac{1}{1}=-1$. On peut vérifier avec les racines explicites : $\frac{-1-\sqrt{21}}{2}+\frac{-1+\sqrt{21}}{2}=-1$.

> **Conclusion.** La somme des valeurs de $m$ est $\boxed{-1}$.`,
  ],
  "2nde-droites-p5-s2": [
    r`**Étape 1 — Lire les coefficients directeurs.**
La droite $d : y=2x+1$ a pour coefficient directeur $m=2$. La droite $d' : y=-\frac12x+3$ a pour coefficient directeur $m'=-\frac12$.

**Étape 2 — Calculer le produit $mm'$.**
$$mm'=2 \times \left(-\frac12\right)=-1.$$
Dans un repère orthonormé, deux droites non verticales sont perpendiculaires si et seulement si le produit de leurs coefficients directeurs vaut $-1$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Les droites sont perpendiculaires : c'est la proposition C. A et B sont fausses car les coefficients directeurs sont différents ($2 \ne -\frac12$) et les ordonnées à l'origine aussi ($1 \ne 3$). D est fausse puisque la perpendicularité est justement vérifiée.

> **Conclusion.** La bonne réponse est la proposition C : « Elles sont perpendiculaires. ».`,
    r`**Étape 1 — Identifier $a$, $b$, $a'$ et $b'$.**
Pour $d : 3x-2y+1=0$, on a $a=3$ et $b=-2$. Pour $d' : 2x+3y-4=0$, on a $a'=2$ et $b'=3$.

**Étape 2 — Calculer $aa'+bb'$.**
$$aa'+bb'=3 \times 2+(-2) \times 3=6-6=0.$$

**Étape 3 — Interpréter.**
La quantité $aa'+bb'$ est nulle : dans un repère orthonormé, les droites $d$ et $d'$ sont perpendiculaires. La valeur demandée est bien $0$.

> **Conclusion.** On obtient $aa'+bb'=\boxed{0}$.`,
    r`**Étape 1 — Déterminer le coefficient directeur cherché.**
La droite $d : y=3x-2$ a pour coefficient directeur $3$. Une droite perpendiculaire à $d$ a un coefficient directeur $m'$ tel que $3m'=-1$, donc $m'=-\frac13$.

**Étape 2 — Tenir compte du point imposé.**
La droite cherchée passe par l'origine $O(0\,;\,0)$ : son ordonnée à l'origine est donc $0$. Son équation est $y=-\frac13x$.

**Étape 3 — Éliminer les autres propositions.**
B propose $y=\frac13x$ : le produit des coefficients directeurs vaut $3 \times \frac13=1 \ne -1$. C propose $y=3x$, parallèle à $d$ et non perpendiculaire. D propose $y=-3x$ : le produit vaut $-9 \ne -1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $y=-\frac13x$ ».`,
    r`**Étape 1 — Étudier les couples A et B.**
A : $2 \times \left(-\frac12\right)=-1$, les droites sont perpendiculaires : A convient. B : $(-3) \times \frac13=-1$, les droites sont perpendiculaires : B convient.

**Étape 2 — Étudier le couple C.**
C : $4 \times \frac14=1 \ne -1$. Les deux coefficients directeurs sont de même signe : les droites sont sécantes mais non perpendiculaires. C ne convient pas.

**Étape 3 — Étudier le couple D.**
D : $1 \times (-1)=-1$, les droites sont perpendiculaires : D convient.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $y=2x+1$ et $y=-\frac12x+4$ », B : « $y=-3x+2$ et $y=\frac13x-1$ » et D : « $y=x+3$ et $y=-x+1$ ».`,
    r`**Étape 1 — Rappeler le critère de perpendicularité.**
Dans un repère orthonormé, deux droites non verticales $y=mx+p$ et $y=m'x+p'$ sont perpendiculaires si et seulement si leurs vecteurs directeurs $(1\,;\,m)$ et $(1\,;\,m')$ sont orthogonaux. Leur produit scalaire vaut $1 \times 1+m \times m'=1+mm'$.

**Étape 2 — Traduire la condition.**
La perpendicularité équivaut donc à $1+mm'=0$, c'est-à-dire $mm'=-1$.

**Étape 3 — Conclure.**
La valeur manquante est $mm'=-1$.

> **Conclusion.** La valeur manquante est $mm'=-1$.`,
    r`**Étape 1 — Utiliser la condition $mm'=-1$.**
La droite $d' : y=4x-1$ a pour coefficient directeur $m'=4$. La droite $d : y=mx+2$ a pour coefficient directeur $m$. Elles sont perpendiculaires si et seulement si $4m=-1$.

**Étape 2 — Résoudre.**
$$4m=-1 \iff m=-\frac14=-0.25.$$

**Étape 3 — Vérifier.**
Pour $m=-0.25$, le produit des coefficients directeurs vaut $(-0.25) \times 4=-1$. Les droites $d : y=-0.25x+2$ et $d' : y=4x-1$ sont bien perpendiculaires.

> **Conclusion.** La valeur cherchée est $m=\boxed{-0.25}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $d : 2x-3y+1=0$, on a $a=2$, $b=-3$. Pour $d' : 3x+2y-5=0$, on a $a'=3$, $b'=2$.

**Étape 2 — Calculer $aa'+bb'$.**
$$aa'+bb'=2 \times 3+(-3) \times 2=6-6=0.$$
Dans un repère orthonormé, les droites sont donc perpendiculaires. On peut aussi lire les coefficients directeurs : $\frac23$ pour $d$ et $-\frac32$ pour $d'$, et $\frac23 \times \left(-\frac32\right)=-1$.

**Étape 3 — Éliminer les autres propositions.**
A et C sont fausses car le déterminant $ab'-a'b=2 \times 2-3 \times (-3)=4+9=13 \ne 0$ : les droites ne sont pas parallèles. D est fausse car la perpendicularité est vérifiée. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont perpendiculaires. ».`,
    r`**Étape 1 — Écrire la condition de perpendicularité.**
Pour $d : (m-2)x+3y-1=0$ et $d' : 4x+2y+3=0$, on a $a=m-2$, $b=3$, $a'=4$, $b'=2$. Dans un repère orthonormé, les droites sont perpendiculaires si et seulement si
$$aa'+bb'=4(m-2)+3 \times 2=4m-8+6=4m-2=0.$$

**Étape 2 — Résoudre.**
$$4m-2=0 \iff 4m=2 \iff m=\frac12=0.5.$$

**Étape 3 — Vérifier.**
Pour $m=0.5$ : $d : -1.5x+3y-1=0$ et $d' : 4x+2y+3=0$. Alors $aa'+bb'=(-1.5) \times 4+3 \times 2=-6+6=0$, la perpendicularité est confirmée.

> **Conclusion.** La valeur cherchée est $m=\boxed{0.5}$.`,
    r`**Étape 1 — Trouver le coefficient directeur de $d'$.**
La droite $d : y=2x+1$ a pour coefficient directeur $2$. La droite $d'$, perpendiculaire à $d$, a donc un coefficient directeur $m'$ tel que $2m'=-1$, d'où $m'=-\frac12$.

**Étape 2 — Déterminer l'ordonnée à l'origine.**
L'équation de $d'$ est de la forme $y=-\frac12x+p$. Elle passe par $A(0\,;\,3)$, donc $3=-\frac12 \times 0+p$, soit $p=3$. Ainsi $d' : y=-\frac12x+3$, ce qui s'écrit aussi $y=-\frac{x}{2}+3$.

**Étape 3 — Vérifier.**
La droite $d'$ passe bien par $A(0\,;\,3)$ et le produit des coefficients directeurs vaut $2 \times \left(-\frac12\right)=-1$. La forme trouvée est correcte.

> **Conclusion.** L'équation réduite cherchée est $y=\boxed{-x/2+3}$.`,
    r`**Étape 1 — Lire les coefficients directeurs et calculer leur produit.**
Ici $m=\frac12$ et $m'=-2$. Leur produit vaut $mm'=\frac12 \times (-2)=-1$. Dans un repère orthonormé, les droites $d$ et $d'$ sont donc perpendiculaires : A et B sont vraies.

**Étape 2 — Étudier le parallélisme.**
Les coefficients directeurs $\frac12$ et $-2$ sont différents : les droites ne sont pas parallèles. C est fausse.

**Étape 3 — Calculer l'abscisse du point d'intersection.**
On résout $\frac12x+1=-2x+3$. En ajoutant $2x$ et en retranchant $1$ : $\frac52x=2$, donc $x=2 \times \frac25=\frac45$. D est vraie. Contrôle : $y=\frac12 \times \frac45+1=\frac25+1=\frac75$ et $y=-2 \times \frac45+3=-\frac85+3=\frac75$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $d$ et $d'$ sont perpendiculaires. », B : « Le produit de leurs coefficients directeurs vaut $-1$. » et D : « Leur point d'intersection a pour abscisse $\frac45$. ».`,
    r`**Étape 1 — Écrire la condition $aa'+bb'=0$.**
Pour $d : (m+2)x+(m-1)y+1=0$ et $d' : 2x-3y+4=0$, on a $a=m+2$, $b=m-1$, $a'=2$, $b'=-3$. Dans un repère orthonormé :
$$aa'+bb'=2(m+2)-3(m-1)=2m+4-3m+3=-m+7.$$

**Étape 2 — Résoudre.**
Les droites sont perpendiculaires si et seulement si $-m+7=0$, c'est-à-dire $m=7$.

**Étape 3 — Vérifier.**
Pour $m=7$ : $d : 9x+6y+1=0$ et $d' : 2x-3y+4=0$. Alors $aa'+bb'=9 \times 2+6 \times (-3)=18-18=0$ : les droites sont bien perpendiculaires.

> **Conclusion.** La valeur cherchée est $m=\boxed{7}$.`,
    r`**Étape 1 — Écrire la condition de perpendicularité.**
Pour $d : (m-1)x+2y-1=0$ et $d' : 3x+(m+1)y+4=0$ :
$$aa'+bb'=3(m-1)+2(m+1)=3m-3+2m+2=5m-1.$$

**Étape 2 — Résoudre.**
Les droites sont perpendiculaires si et seulement si $5m-1=0$, soit $5m=1$, d'où $m=\frac15$.

**Étape 3 — Conclure et éliminer les autres propositions.**
La valeur trouvée est $m=\frac15$, ce qui correspond à la proposition D. On contrôle : pour $m=\frac15$, $aa'+bb'=5 \times \frac15-1=1-1=0$. A, B et C sont fausses : elles donneraient $5m-1$ égal à $-2$, $-26$ et $24$ respectivement, non nul.

> **Conclusion.** La bonne réponse est la proposition D : « $m=\frac15$ ».`,
    r`**Étape 1 — Lire le coefficient directeur de $d'$.**
$d' : x+3y+1=0 \iff 3y=-x-1 \iff y=-\frac13x-\frac13$. Son coefficient directeur est $-\frac13$. La droite $d : y=3x-2$ a pour coefficient directeur $3$. Comme $3 \times \left(-\frac13\right)=-1$, les droites sont perpendiculaires dans un repère orthonormé : A est vraie.

**Étape 2 — Vérifier le vecteur directeur de $d$.**
Pour $d : y=3x-2$, le coefficient directeur est $3$, donc le vecteur $(1\,;\,3)$ est un vecteur directeur de $d$. B est vraie.

**Étape 3 — Conclure sur C et D.**
Le coefficient directeur de $d'$ est bien $-\frac13$ : C est vraie. Les coefficients directeurs $3$ et $-\frac13$ sont différents : les droites ne sont pas parallèles, D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $d$ et $d'$ sont perpendiculaires. », B : « Un vecteur directeur de $d$ est $(1\,;\,3)$. » et C : « Le coefficient directeur de $d'$ est $-\frac13$. ».`,
    r`**Étape 1 — Calculer le coefficient directeur de $(AB)$.**
Avec $A(1\,;\,2)$ et $B(5\,;\,5)$, le coefficient directeur de $(AB)$ est
$$m_{AB}=\frac{y_B-y_A}{x_B-x_A}=\frac{5-2}{5-1}=\frac34.$$
On peut aussi utiliser le vecteur $\overrightarrow{AB}(4\,;\,3)$.

**Étape 2 — Déterminer le coefficient directeur de $d'$.**
La droite $d'$ est perpendiculaire à $(AB)$ : son coefficient directeur $m'$ vérifie donc $\frac34 \times m'=-1$.

**Étape 3 — Résoudre et vérifier.**
$$m'=-1 \times \frac43=-\frac43.$$
La droite $d'$ passe par l'origine : son équation est $y=-\frac43x$. On vérifie que le produit des coefficients directeurs vaut bien $-1$.

> **Conclusion.** Le coefficient directeur cherché est $m'=\boxed{\frac{-4}{3}}$.`,
    r`**Étape 1 — Calculer $aa'+bb'$ pour tout $m$.**
Pour $d : (m+1)x+(m-2)y+3=0$ et $d' : (m-2)x-(m+1)y+1=0$ :
$$aa'+bb'=(m+1)(m-2)+(m-2) \times (-(m+1))=(m+1)(m-2)-(m-2)(m+1)=0.$$
Cette égalité est vraie pour tout réel $m$, donc $d$ et $d'$ sont perpendiculaires pour tout $m$. A est vraie.

**Étape 2 — Étudier le cas $m=2$.**
Pour $m=2$ : $d : 3x+0y+3=0$, soit $3x+3=0$ : B est vraie. Et $d' : 0x-3y+1=0$, soit $-3y+1=0$ : C est vraie. On observe que $d$ est verticale et $d'$ horizontale, ce qui confirme la perpendicularité.

**Étape 3 — Étudier l'affirmation D.**
Le déterminant vaut $ab'-a'b=(m+1)(-(m+1))-(m-2)(m-2)=-(m+1)^2-(m-2)^2$. C'est une somme de deux carrés dont les deux termes ne s'annulent pas simultanément : elle est toujours strictement négative. Les droites ne sont donc jamais parallèles, D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout réel $m$, les droites $d$ et $d'$ sont perpendiculaires. », B : « Pour $m=2$, la droite $d$ a pour équation $3x+3=0$. » et C : « Pour $m=2$, la droite $d'$ a pour équation $-3y+1=0$. ».`,
    r`**Étape 1 — Calculer les vecteurs directeurs.**
$\overrightarrow{AB}(4-1\,;\,0-2)=(3\,;\,-2)$ et $\overrightarrow{CD}(4-2\,;\,m-3)=(2\,;\,m-3)$. Ces vecteurs dirigent respectivement les droites $(AB)$ et $(CD)$.

**Étape 2 — Traduire la perpendicularité.**
Dans un repère orthonormé, $(AB)$ et $(CD)$ sont perpendiculaires si et seulement si
$$\overrightarrow{AB} \cdot \overrightarrow{CD}=0.$$
On calcule :
$$3 \times 2+(-2)(m-3)=6-2m+6=12-2m.$$

**Étape 3 — Résoudre et vérifier.**
$12-2m=0 \iff 2m=12 \iff m=6$. Contrôle : pour $m=6$, $\overrightarrow{CD}(2\,;\,3)$ et $\overrightarrow{AB} \cdot \overrightarrow{CD}=3 \times 2+(-2) \times 3=0$. Les droites sont bien perpendiculaires.

> **Conclusion.** La valeur cherchée est $m=\boxed{6}$.`,
    r`**Étape 1 — Écrire la condition $aa'+bb'=0$.**
Pour $d : 2x-y+1=0$ et $d' : (m+1)x+3y-4=0$, on a $a=2$, $b=-1$, $a'=m+1$, $b'=3$. Donc
$$aa'+bb'=2(m+1)+(-1) \times 3=2m+2-3=2m-1.$$

**Étape 2 — Résoudre.**
Les droites sont perpendiculaires si et seulement si $2m-1=0$, soit $2m=1$, d'où $m=\frac12$.

**Étape 3 — Conclure et éliminer les autres propositions.**
La valeur est $m=\frac12$, proposition D. Contrôle : pour $m=\frac12$, $aa'+bb'=2 \times \frac12-1=0$. A donne $aa'+bb'=-5$, B donne $3$ et C donne $-2$ : aucune de ces valeurs n'annule $2m-1$.

> **Conclusion.** La bonne réponse est la proposition D : « $m=\frac12$ ».`,
    r`**Étape 1 — Écrire $aa'+bb'$ en fonction de $m$.**
Pour $d : (m-2)x+(m+1)y-3=0$ et $d' : 4x+(m-1)y+2=0$ :
$$aa'+bb'=4(m-2)+(m+1)(m-1)=4m-8+m^2-1=m^2+4m-9.$$
Les valeurs cherchées de $m$ sont les racines de $m^2+4m-9=0$.

**Étape 2 — Vérifier qu'il y a bien deux valeurs.**
Le discriminant vaut $\Delta=4^2-4 \times 1 \times (-9)=16+36=52>0$ : l'équation admet deux racines réelles distinctes.

**Étape 3 — Calculer le produit des racines.**
Pour $m^2+4m-9=0$, le produit des racines vaut $\frac{c}{a}=\frac{-9}{1}=-9$.

> **Conclusion.** Le produit des valeurs de $m$ est $\boxed{-9}$.`,
    r`**Étape 1 — Écrire la condition de perpendicularité.**
Pour $d : (m-1)x+2y-1=0$ et $d' : (m+3)x-2y+4=0$ :
$$aa'+bb'=(m-1)(m+3)+2 \times (-2)=m^2+2m-3-4=m^2+2m-7.$$
Les valeurs cherchées sont les racines de $m^2+2m-7=0$.

**Étape 2 — Vérifier qu'il y a deux valeurs.**
$\Delta=2^2-4 \times 1 \times (-7)=4+28=32>0$ : il y a deux racines réelles distinctes.

**Étape 3 — Calculer la somme des racines.**
La somme des racines d'un trinôme $am^2+bm+c$ vaut $-\frac{b}{a}$. Ici elle vaut $-\frac21=-2$.

> **Conclusion.** La somme des valeurs de $m$ est $\boxed{-2}$.`,
    r`**Étape 1 — Déterminer une équation de $(AB)$.**
$\overrightarrow{AB}(4\,;\,2)$ dirige la droite $(AB)$, donc son coefficient directeur est $\frac24=\frac12$. Comme $(AB)$ passe par $A(0\,;\,0)$, son équation est $y=\frac12x$.

**Étape 2 — Déterminer une équation de la hauteur issue de $C$.**
La hauteur issue de $C$ est perpendiculaire à $(AB)$. Son coefficient directeur $m'$ vérifie donc $\frac12 \times m'=-1$, d'où $m'=-2$. Elle passe par $C(1\,;\,4)$, donc son équation est $y=-2(x-1)+4=-2x+6$.

**Étape 3 — Calculer l'abscisse de $H$.**
$H$ est le point d'intersection de ces deux droites : on résout
$$\frac12x=-2x+6 \iff \frac52x=6 \iff x=6 \times \frac25=\frac{12}{5}=2.4.$$
On vérifie alors $y_H=\frac12 \times 2.4=1.2$, et $\overrightarrow{CH}(2.4-1\,;\,1.2-4)=(1.4\,;\,-2.8)$ est bien colinéaire à $(1\,;\,-2)$, vecteur directeur de la hauteur.

> **Conclusion.** L'abscisse de $H$ est $\boxed{2.4}$.`,
  ],
  "2nde-droites-p6-s0": [
    r`**Étape 1 — Traduire l'appartenance en système.**
Un point commun à $d$ et $d'$ vérifie les deux équations :
$$2x - y + 1 = 0 \quad\text{et}\quad x + y - 4 = 0,$$
soit $2x - y = -1$ et $x + y = 4$.

**Étape 2 — Résoudre.**
En additionnant les deux équations : $3x = 3$, donc $x = 1$. Puis $y = 4 - x = 3$. Le point d'intersection est $(1\,;\,3)$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
Dans $d$ : $2 \times 1 - 3 + 1 = 0$. Dans $d'$ : $1 + 3 - 4 = 0$. B échange abscisse et ordonnée, C et D se trompent sur les signes. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(1\,;\,3)$ ».`,
    r`**Étape 1 — Écrire l'égalité des ordonnées.**
Au point d'intersection $M$, les deux expressions de $y$ sont égales :
$$4x - 3 = -x + 7.$$

**Étape 2 — Résoudre en $x$.**
On ajoute $x$ et $3$ aux deux membres : $5x = 10$, donc $x = 2$. L'abscisse de $M$ est $2$.

**Étape 3 — Vérifier.**
L'ordonnée correspondante vaut $y = 4 \times 2 - 3 = 5$. On vérifie dans $d'$ : $-2 + 7 = 5$. Le point d'intersection est donc $M(2\,;\,5)$, d'abscisse $2$.

> **Conclusion.** L'abscisse de $M$ est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la définition de droites sécantes.**
Deux droites sécantes sont deux droites qui ne sont pas parallèles : elles ont une direction différente et se rencontrent en un point.

**Étape 2 — Traduire en système.**
Le point d'intersection est l'unique point dont les coordonnées vérifient les deux équations de droites. Le système associé admet donc un unique couple solution.

**Étape 3 — Conclure.**
C'est le premier cas du théorème : deux droites sécantes ont exactement un point commun. La réponse est donc positive.

Autrement dit, le système formé par les équations de $d$ et $d'$ admet un unique couple $(x\,;\,y)$.

> **Conclusion.** La réponse est « oui » : deux droites sécantes ont un unique point d'intersection.`,
    r`**Étape 1 — Traduire l'appartenance à $d$.**
Un point $M(x\,;\,y)$ appartient à $d$ si et seulement si ses coordonnées vérifient $ax + by + c = 0$.

**Étape 2 — Traduire l'appartenance à $d'$ et aux deux.**
De même, $M$ appartient à $d'$ si et seulement si $a'x + b'y + c' = 0$. Appartenir aux deux droites signifie donc vérifier simultanément les deux équations.

**Étape 3 — Éliminer les distracteurs et conclure.**
A et B n'imposent qu'une seule équation. D mélange les rôles de $x$ et de $y$ dans les deux équations. C est correcte : le couple $(x\,;\,y)$ doit vérifier les deux équations.

> **Conclusion.** La bonne réponse est la proposition C : « le couple $(x\,;\,y)$ vérifie les deux équations ».`,
    r`**Étape 1 — Reconnaître des équations proportionnelles.**
La seconde équation $6x - 3y = 3$ s'obtient en multipliant la première $2x - y = 1$ par $3$ : $3(2x - y) = 6x - 3y$ et $3 \times 1 = 3$. Les deux équations disent donc la même chose : les droites sont confondues.

**Étape 2 — Écrire les solutions.**
La première équation donne $y = 2x - 1$. Les solutions sont tous les couples $(x\,;\,2x-1)$ avec $x$ réel. Pour $x = 0$, on obtient $y = 2 \times 0 - 1 = -1$.

**Étape 3 — Vérifier.**
Le couple $(0\,;\,-1)$ vérifie $2 \times 0 - (-1) = 1$ et $6 \times 0 - 3 \times (-1) = 3$. L'ordonnée demandée est bien $-1$.

> **Conclusion.** L'ordonnée de la solution d'abscisse $0$ est $\boxed{-1}$.`,
    r`**Étape 1 — Additionner les deux équations.**
$$\begin{cases} x + y = 5 \\ x - y = 1 \end{cases}$$
En additionnant membre à membre : $2x = 6$, donc $x = 3$.

**Étape 2 — Trouver $y$.**
En remplaçant $x$ par $3$ dans $x + y = 5$ : $3 + y = 5$, donc $y = 2$. La solution est $(3\,;\,2)$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
On a $3 + 2 = 5$ et $3 - 2 = 1$. A échange les coordonnées, C se trompe sur le signe de $y$, D ne vérifie pas $x - y = 1$. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(3\,;\,2)$ ».`,
    r`**Étape 1 — Égaler les expressions de $y$.**
Au point d'intersection $M$ :
$$2x - 1 = -x + 5.$$

**Étape 2 — Trouver $x$ puis $y$.**
On ajoute $x$ et $1$ : $3x = 6$, donc $x = 2$. Puis $y = 2 \times 2 - 1 = 3$. Le point d'intersection est $M(2\,;\,3)$.

**Étape 3 — Vérifier.**
Dans $d'$ : $-2 + 5 = 3$, ce qui correspond bien à l'ordonnée trouvée. L'ordonnée de $M$ est donc $3$.

> **Conclusion.** L'ordonnée de $M$ est $\boxed{3}$.`,
    r`**Étape 1 — Comparer les coefficients.**
En multipliant l'équation de $d$ par $2$ : $4x - 2y + 2 = 0$. L'équation de $d'$ est $4x - 2y - 2 = 0$. Les coefficients de $x$ et de $y$ sont proportionnels, mais les termes constants $2$ et $-2$ ne le sont pas.

**Étape 2 — Traduire en système.**
Le système équivaut à $4x - 2y = -2$ et $4x - 2y = 2$. En soustrayant, on obtient $0 = 4$, ce qui est impossible.

**Étape 3 — Conclure.**
Les droites n'ont aucun point commun et ne sont pas confondues : elles sont strictement parallèles. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $d$ et $d'$ sont strictement parallèles.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : deux droites sécantes se coupent en un unique point, donc le système a une unique solution. B est vraie : deux droites strictement parallèles n'ont aucun point commun, donc aucune solution. C est vraie : deux droites confondues ont tous leurs points en commun, d'où une infinité de solutions.

**Étape 2 — Réfuter D.**
D est fausse : deux droites non parallèles se coupent en un seul point, pas en deux. Un système de deux équations de droites ne peut pas avoir exactement deux solutions.

**Étape 3 — Conclure.**
Ainsi, un système de deux équations de droites admet $0$, $1$ ou une infinité de solutions, jamais exactement $2$. Les trois situations possibles sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « elles sont sécantes et le système associé a une unique solution », la proposition B : « elles sont strictement parallèles et le système associé n'a aucune solution » et la proposition C : « elles sont confondues et le système associé a une infinité de solutions ».`,
    r`**Étape 1 — Égaler les expressions de $y$.**
$$3x - 2 = -x + 6.$$

**Étape 2 — Trouver les coordonnées de $M$.**
On ajoute $x$ et $2$ : $4x = 8$, donc $x = 2$. Puis $y = 3 \times 2 - 2 = 4$. Ainsi $M(2\,;\,4)$.

**Étape 3 — Calculer la somme et vérifier.**
$$x_M + y_M = 2 + 4 = 6.$$
On vérifie dans $d'$ : $-2 + 6 = 4$. La somme des coordonnées, qui sont toutes deux positives, vaut bien $6$.

> **Conclusion.** On obtient $x_M + y_M = \boxed{6}$.`,
    r`**Étape 1 — Rendre les coefficients de $y$ opposés.**
En multipliant la première équation $2x - y = 1$ par $3$ :
$$6x - 3y = 3.$$
La seconde équation est $6x - 3y = 4$.

**Étape 2 — Soustraire les deux équations.**
En retranchant la nouvelle première équation à la seconde :
$$(6x - 3y) - (6x - 3y) = 4 - 3, \quad\text{soit}\quad 0 = 1.$$
Cette égalité est impossible : le système n'admet aucune solution.

**Étape 3 — Interpréter et éliminer les distracteurs.**
Les droites sont strictement parallèles. A, B et C supposent des solutions qui n'existent pas. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « il n'admet aucune solution car on aboutit à $0=1$ ».`,
    r`**Étape 1 — Éliminer $y$ par combinaison.**
On multiplie la première équation par $2$ et la seconde par $3$ :
$$4x + 6y = 14, \qquad 9x - 6y = 12.$$

**Étape 2 — Résoudre.**
En additionnant : $13x = 26$, donc $x = 2$. Dans la première équation : $2 \times 2 + 3y = 7$, soit $4 + 3y = 7$, donc $3y = 3$ et $y = 1$. La solution est $(2\,;\,1)$.

**Étape 3 — Calculer la somme et vérifier.**
$$x+y = 2+1 = 3.$$
On vérifie dans la seconde équation : $3 \times 2 - 2 \times 1 = 6 - 2 = 4$. La somme vaut bien $3$.

> **Conclusion.** On obtient $x+y = \boxed{3}$.`,
    r`**Étape 1 — Tester le couple dans la première équation.**
Pour $x = 2$ dans $y = 3x - 2$ :
$$y = 3 \times 2 - 2 = 6 - 2 = 4.$$
Le couple $(2\,;\,4)$ vérifie donc la première équation.

**Étape 2 — Tester le couple dans la seconde équation.**
Pour $x = 2$ dans $y = -x + 6$ :
$$y = -2 + 6 = 4.$$
Le couple $(2\,;\,4)$ vérifie aussi la seconde équation.

**Étape 3 — Conclure.**
Le couple vérifie les deux équations à la fois : c'est bien la solution du système, donc le point d'intersection des deux droites.

> **Conclusion.** La réponse est « oui » : le couple $(2\,;\,4)$ est solution du système.`,
    r`**Étape 1 — Reconnaître deux équations proportionnelles.**
La seconde équation $4x - 2y + 2 = 0$ s'obtient en multipliant la première $2x - y + 1 = 0$ par $2$. Les deux équations sont équivalentes : les droites sont confondues. A est vraie.

**Étape 2 — Décrire les solutions.**
La première équation donne $y = 2x + 1$. Tous les couples $(x\,;\,2x+1)$, avec $x$ réel, sont solutions : il y en a une infinité. B et C sont vraies.

**Étape 3 — Réfuter D.**
D est fausse : les droites confondues ont une infinité de points communs, pas aucun. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « les deux droites sont confondues », la proposition B : « le système formé par les deux équations a une infinité de solutions » et la proposition C : « les solutions sont les couples $(x\,;\,2x+1)$ avec $x$ réel ».`,
    r`**Étape 1 — Exprimer $x$ en fonction de $y$.**
La première équation $x + 2y = 5$ donne $x = 5 - 2y$.

**Étape 2 — Substituer dans la seconde équation.**
$$3(5 - 2y) - y = 1 \iff 15 - 6y - y = 1 \iff -7y = -14 \iff y = 2.$$
Alors $x = 5 - 2 \times 2 = 1$. La solution est $(1\,;\,2)$.

**Étape 3 — Calculer $x^2+y^2$ et vérifier.**
$$x^2+y^2 = 1^2+2^2 = 1+4 = 5.$$
On vérifie : $1 + 2 \times 2 = 5$ et $3 \times 1 - 2 = 1$. Le couple $(1\,;\,2)$ convient bien.

> **Conclusion.** On obtient $x^2+y^2 = \boxed{5}$.`,
    r`**Étape 1 — Comparer les équations.**
En multipliant l'équation de $d$ par $2$ :
$$4x - 2y + 2 = 0.$$
L'équation de $d_m$ est $4x - 2y + m = 0$.

**Étape 2 — Identifier la condition de confusion.**
Les coefficients de $x$ et de $y$ sont déjà les mêmes. Les deux équations sont équivalentes si et seulement si leurs termes constants sont égaux : $m = 2$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $m = 2$, $d_m$ a exactement l'équation de $d$ : les droites sont confondues. Pour $m \ne 2$, les droites sont strictement parallèles. A, B et D ne donnent pas la bonne constante. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $m=2$ ».`,
    r`**Étape 1 — Traduire l'appartenance du point.**
Le point $A(2\,;\,k)$ appartient à $d$ si et seulement si :
$$3 \times 2 - 2 \times k + 1 = 0.$$

**Étape 2 — Résoudre l'équation.**
$$6 - 2k + 1 = 0 \iff 7 - 2k = 0 \iff 2k = 7 \iff k = 3{,}5.$$

**Étape 3 — Vérifier.**
Pour $k = 3{,}5$ : $3 \times 2 - 2 \times 3{,}5 + 1 = 6 - 7 + 1 = 0$. Le point $A(2\,;\,3{,}5)$ appartient bien à la droite $d$.

> **Conclusion.** On obtient $k = \boxed{3{,}5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : deux droites confondues ont tous leurs points en commun, donc une infinité. B est vraie : c'est le théorème des trois cas ; l'absence de solution correspond à des droites strictement parallèles.

**Étape 2 — Réfuter C.**
C est fausse : deux droites sécantes se coupent en un unique point, donc le système admet un unique couple solution, et non exactement deux.

**Étape 3 — Réfuter D.**
D est fausse : résoudre le système, c'est trouver le couple $(x\,;\,y)$ complet et vérifier qu'il satisfait les deux équations de départ, pas seulement la valeur de $x$. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Deux droites confondues ont une infinité de points communs. » et la proposition B : « Si le système formé par deux équations de droites n'a aucune solution, les droites sont strictement parallèles. ».`,
    r`**Étape 1 — Vérifier l'appartenance à $d$.**
Pour $M(2\,;\,5)$ dans $d : 3x - y - 1 = 0$ :
$$3 \times 2 - 5 - 1 = 6 - 5 - 1 = 0.$$
Le point $M$ appartient à $d$.

**Étape 2 — Vérifier l'appartenance à $d'$.**
Pour $M(2\,;\,5)$ dans $d' : x + 2y - 12 = 0$ :
$$2 + 2 \times 5 - 12 = 2 + 10 - 12 = 0.$$
Le point $M$ appartient aussi à $d'$.

**Étape 3 — Conclure.**
Les droites $d$ et $d'$ ne sont pas parallèles (la première a pour équation $y = 3x - 1$, la seconde $y = -\frac{1}{2}x + 6$). Leur unique point commun est donc $M(2\,;\,5)$.

> **Conclusion.** La réponse est « oui » : $M(2\,;\,5)$ est le point d'intersection de $d$ et de $d'$.`,
    r`**Étape 1 — Rendre les coefficients de $x$ et $y$ identiques.**
En multipliant la première équation $2x + y = 3$ par $2$ :
$$4x + 2y = 6.$$
La seconde équation est $4x + 2y = 5$.

**Étape 2 — Soustraire.**
En retranchant la seconde de la première transformée :
$$(4x + 2y) - (4x + 2y) = 6 - 5, \quad\text{soit}\quad 0 = 1.$$
C'est impossible : le système n'admet aucune solution.

**Étape 3 — Interpréter et éliminer les distracteurs.**
Les deux droites ont les mêmes coefficients pour $x$ et $y$ mais des termes constants différents : elles sont strictement parallèles. A, C et D supposent des solutions inexistantes. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « il n'admet aucune solution car on aboutit à $0=1$ ».`,
  ],
  "2nde-droites-p7-s0": [
    r`**Étape 1 — Repérer l'inconnue déjà isolée.**
La première équation donne directement $y = 2x - 1$.

**Étape 2 — Substituer dans la seconde équation.**
On remplace $y$ par $2x - 1$ dans $3x + y = 9$ :
$$3x + (2x - 1) = 9 \iff 5x - 1 = 9 \iff 5x = 10 \iff x = 2.$$

**Étape 3 — Trouver $y$ et vérifier.**
$y = 2 \times 2 - 1 = 3$. On vérifie : $3 \times 2 + 3 = 9$. A échange les coordonnées, C et D ne conviennent pas. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(3\,;\,2)$ ».`,
    r`**Étape 1 — Isoler $y$ dans la première équation.**
$x + y = 7$ donne $y = 7 - x$.

**Étape 2 — Substituer dans la seconde équation.**
$$3x - (7 - x) = 5 \iff 3x - 7 + x = 5 \iff 4x = 12 \iff x = 3.$$

**Étape 3 — Trouver $y$ et vérifier.**
$y = 7 - 3 = 4$. On vérifie dans le système : $3 + 4 = 7$ et $3 \times 3 - 4 = 5$. L'abscisse de la solution $(3\,;\,4)$ est bien $3$.

> **Conclusion.** L'abscisse de la solution est $\boxed{3}$.`,
    r`**Étape 1 — Isoler $y$.**
À partir de $3x - y = 1$, on retranche $3x$ : $-y = 1 - 3x$. En multipliant par $-1$ :
$$y = 3x - 1.$$

**Étape 2 — Vérifier l'expression.**
En remplaçant $y$ par $3x - 1$ dans $3x - y$, on retrouve $3x - (3x - 1) = 1$. L'isolement est correct.

**Étape 3 — Conclure.**
La seconde équation donne bien $y = 3x - 1$, ce qui permet ensuite de substituer dans $x + 2y = 5$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la seconde équation donne $y = 3x - 1$.`,
    r`**Étape 1 — Choisir l'équation la plus simple.**
La première équation $x = 2y + 1$ isole déjà $x$. Il est donc naturel de la substituer dans la seconde.

**Étape 2 — Effectuer la substitution.**
$$3x + y = 17 \iff 3(2y + 1) + y = 17 \iff 6y + 3 + y = 17 \iff 7y = 14 \iff y = 2.$$
Alors $x = 2 \times 2 + 1 = 5$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
On a $3 \times 5 + 2 = 17$. B inverse le rôle de $x$ et $y$, C et D ne sont pas des substitutions. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « remplacer $x$ par $2y+1$ dans $3x+y=17$ ».`,
    r`**Étape 1 — Reporter la valeur de $x$.**
La première équation donne $x = 3$. On remplace dans $2x + y = 11$ :
$$2 \times 3 + y = 11 \iff 6 + y = 11.$$

**Étape 2 — Résoudre.**
On retranche $6$ : $y = 11 - 6 = 5$. La solution du système est donc $(3\,;\,5)$.

**Étape 3 — Vérifier.**
On a bien $2 \times 3 + 5 = 6 + 5 = 11$. L'ordonnée demandée est $5$, et non $6$.

> **Conclusion.** L'ordonnée de la solution est $\boxed{5}$.`,
    r`**Étape 1 — Isoler $y$ dans la seconde équation.**
$3x - y = 1$ donne $y = 3x - 1$.

**Étape 2 — Substituer dans la première équation.**
$$x + 2(3x - 1) = 5 \iff x + 6x - 2 = 5 \iff 7x = 7 \iff x = 1.$$
Puis $y = 3 \times 1 - 1 = 2$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
On a $1 + 2 \times 2 = 5$ et $3 \times 1 - 2 = 1$. A échange les coordonnées, B et D ne vérifient pas les équations. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $(1\,;\,2)$ ».`,
    r`**Étape 1 — Remplacer $y$ par son expression.**
La première équation donne $y = 3x + 1$. Dans la seconde :
$$2x + (3x + 1) = 11.$$

**Étape 2 — Résoudre en $x$ puis en $y$.**
$$5x + 1 = 11 \iff 5x = 10 \iff x = 2.$$
Puis $y = 3 \times 2 + 1 = 7$. La solution est $(2\,;\,7)$.

**Étape 3 — Vérifier.**
On a $2 \times 2 + 7 = 4 + 7 = 11$. L'ordonnée de la solution est donc bien $7$.

> **Conclusion.** L'ordonnée de la solution est $\boxed{7}$.`,
    r`**Étape 1 — Tester la première équation.**
Pour $x = 2$ et $y = 3$ : $x + y = 2 + 3 = 5$. La première équation est vérifiée.

**Étape 2 — Tester la seconde équation.**
Pour $x = 2$ et $y = 3$ : $2x - y = 2 \times 2 - 3 = 4 - 3 = 1$. La seconde équation est vérifiée.

**Étape 3 — Conclure.**
Le couple $(2\,;\,3)$ satisfait les deux équations à la fois : c'est bien la solution du système.

> **Conclusion.** La réponse est « oui » : le couple $(2\,;\,3)$ est solution du système.`,
    r`**Étape 1 — Vérifier A et B.**
A : dans $2x + y = 8$, on isole $y = 8 - 2x$ : vraie. B : en remplaçant $y$ par $8 - 2x$ dans $x - y = 1$, on obtient $x - (8 - 2x) = 1$ : vraie.

**Étape 2 — Vérifier C.**
C : $x - (8 - 2x) = 1$ donne $3x - 8 = 1$, donc $3x = 9$ et $x = 3$ : vraie.

**Étape 3 — Réfuter D.**
D : avec $x = 3$, on a $y = 8 - 2 \times 3 = 2$ et non $5$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « isoler $y$ dans la première équation : $y = 8 - 2x$ », la proposition B : « substituer dans la seconde : $x - (8 - 2x) = 1$ » et la proposition C : « on obtient alors $3x = 9$, donc $x = 3$ ».`,
    r`**Étape 1 — Isoler $y$ dans la première équation.**
$2x - y = 4$ donne $y = 2x - 4$.

**Étape 2 — Substituer dans la seconde équation.**
$$x + 3(2x - 4) = 9 \iff x + 6x - 12 = 9 \iff 7x = 21 \iff x = 3.$$
Alors $y = 2 \times 3 - 4 = 2$.

**Étape 3 — Calculer la somme et vérifier.**
$$x+y = 3+2 = 5.$$
On vérifie : $2 \times 3 - 2 = 4$ et $3 + 3 \times 2 = 9$. La somme vaut bien $5$.

> **Conclusion.** On obtient $x+y = \boxed{5}$.`,
    r`**Étape 1 — Isoler $x$ dans la seconde équation.**
$x + y = 5$ donne $x = 5 - y$.

**Étape 2 — Substituer dans la première équation.**
$$3(5 - y) + 2y = 12 \iff 15 - 3y + 2y = 12 \iff 15 - y = 12 \iff y = 3.$$
Alors $x = 5 - 3 = 2$. La solution est $(2\,;\,3)$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
On a $3 \times 2 + 2 \times 3 = 12$ et $2 + 3 = 5$. A échange les coordonnées, B et C ne vérifient pas la première équation. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $(2\,;\,3)$ ».`,
    r`**Étape 1 — Isoler $x$ dans la seconde équation.**
$x - y = -2$ donne $x = y - 2$.

**Étape 2 — Substituer dans la première équation.**
$$2(y - 2) + 3y = 16 \iff 2y - 4 + 3y = 16 \iff 5y = 20 \iff y = 4.$$
Alors $x = 4 - 2 = 2$. La solution est $(2\,;\,4)$.

**Étape 3 — Calculer la somme et vérifier.**
$$x+y = 2+4 = 6.$$
On vérifie : $2 \times 2 + 3 \times 4 = 4 + 12 = 16$ et $2 - 4 = -2$. La somme vaut bien $6$.

> **Conclusion.** On obtient $x+y = \boxed{6}$.`,
    r`**Étape 1 — Isoler $y$.**
La seconde équation $2x - y = 0$ donne $-y = -2x$, donc $y = 2x$. L'isolement proposé est correct.

**Étape 2 — Poursuivre la résolution.**
En substituant dans $x + 3y = 7$ : $x + 3(2x) = 7$, soit $7x = 7$ et $x = 1$. Puis $y = 2 \times 1 = 2$.

**Étape 3 — Vérifier et conclure.**
La solution est $(1\,;\,2)$ : on a $1 + 3 \times 2 = 7$ et $2 \times 1 - 2 = 0$. L'isolement $y = 2x$ est donc bien possible et utile.

> **Conclusion.** La réponse est « oui » : la seconde équation permet d'isoler $y = 2x$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $x + y = 6$ donne $y = 6 - x$ : vraie. B : en remplaçant $y$ par $6 - x$ dans $2x - y = 3$, on obtient $2x - (6 - x) = 3$ : vraie.

**Étape 2 — Vérifier C.**
C : $2x - (6 - x) = 3$ donne $3x - 6 = 3$, donc $3x = 9$ et $x = 3$. Puis $y = 6 - 3 = 3$ : vraie.

**Étape 3 — Réfuter D.**
D : le couple solution est $(3\,;\,3)$ et non $(3\,;\,0)$, car $3 + 0 = 3 \ne 6$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « isoler $y = 6 - x$ dans la première équation », la proposition B : « substituer dans la seconde : $2x - (6 - x) = 3$ » et la proposition C : « on obtient $x = 3$ puis $y = 3$ ».`,
    r`**Étape 1 — Isoler $y$ dans la première équation.**
$4x + y = 9$ donne $y = 9 - 4x$.

**Étape 2 — Substituer dans la seconde équation.**
$$3x - 2(9 - 4x) = 4 \iff 3x - 18 + 8x = 4 \iff 11x = 22 \iff x = 2.$$
Alors $y = 9 - 4 \times 2 = 9 - 8 = 1$.

**Étape 3 — Vérifier.**
On a $4 \times 2 + 1 = 9$ et $3 \times 2 - 2 \times 1 = 6 - 2 = 4$. L'ordonnée de la solution $(2\,;\,1)$ est donc bien $1$.

> **Conclusion.** L'ordonnée de la solution est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la première équation.**
Pour le couple $(2\,;\,1)$ dans $2x + y = 5$ :
$$2 \times 2 + 1 = 4 + 1 = 5.$$
La première équation est vérifiée.

**Étape 2 — Utiliser la seconde équation.**
Dans $x + m y = 4$ avec $x = 2$ et $y = 1$ :
$$2 + m \times 1 = 4 \iff m = 2.$$

**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $m = 2$, la seconde équation est $x + 2y = 4$ et $2 + 2 \times 1 = 4$. A, C et D donnent $3$, $5$ ou $2$ au lieu de $4$. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $m=2$ ».`,
    r`**Étape 1 — Isoler $x$ dans la seconde équation.**
$x + 4y = 7$ donne $x = 7 - 4y$.

**Étape 2 — Substituer dans la première équation.**
$$3(7 - 4y) - 2y = 7 \iff 21 - 12y - 2y = 7 \iff -14y = -14 \iff y = 1.$$
Alors $x = 7 - 4 \times 1 = 3$. La solution est $(3\,;\,1)$.

**Étape 3 — Calculer $x^2+y^2$ et vérifier.**
$$x^2+y^2 = 3^2+1^2 = 9+1 = 10.$$
On vérifie : $3 \times 3 - 2 \times 1 = 7$ et $3 + 4 \times 1 = 7$.

> **Conclusion.** On obtient $x^2+y^2 = \boxed{10}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : on choisit l'équation où une inconnue est facile à isoler. B est vraie : une fois l'inconnue isolée, on remplace son expression dans l'autre équation pour obtenir une équation à une seule inconnue.

**Étape 2 — Réfuter C.**
C est fausse : après avoir trouvé $x$, on remplace directement sa valeur dans l'expression obtenue pour $y$, sans recommencer toute la substitution.

**Étape 3 — Réfuter D.**
D est fausse : il faut vérifier le couple dans les deux équations de départ, car une solution doit satisfaire les deux à la fois. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On isole une inconnue dans l'équation la plus simple. » et la proposition B : « On remplace ensuite cette inconnue par son expression dans l'autre équation. ».`,
    r`**Étape 1 — Tester la première équation.**
Pour $x = 2$ et $y = 1$ : $3x - y = 3 \times 2 - 1 = 6 - 1 = 5$. La première équation est vérifiée.

**Étape 2 — Tester la seconde équation.**
Pour $x = 2$ et $y = 1$ : $x + 2y = 2 + 2 \times 1 = 2 + 2 = 4$. La seconde équation est vérifiée.

**Étape 3 — Conclure.**
Le couple $(2\,;\,1)$ satisfait les deux équations à la fois : c'est la solution du système.

> **Conclusion.** La réponse est « oui » : le couple $(2\,;\,1)$ est solution du système.`,
    r`**Étape 1 — Remplacer $y$ par $4 - x$.**
La première équation donne $y = 4 - x$. En le reportant dans $2x - y = 5$ :
$$2x - (4 - x) = 5.$$

**Étape 2 — Développer.**
$$2x - 4 + x = 5 \iff 3x - 4 = 5.$$
On retrouve bien l'équation proposée en A. B oublie le terme $2x$ issu de $x$, C se trompe sur le signe de $-4$, D ne développe pas $-(-x)$.

**Étape 3 — Résoudre et vérifier.**
$3x - 4 = 5$ donne $3x = 9$, donc $x = 3$, puis $y = 4 - 3 = 1$. On vérifie : $3 + 1 = 4$ et $2 \times 3 - 1 = 5$.

> **Conclusion.** La bonne réponse est la proposition A : « $3x - 4 = 5$ ».`,
  ],
  "2nde-droites-p7-s1": [
    r`**Étape 1 — Additionner les deux équations.**
Les coefficients de $y$ sont $1$ et $-1$ : ils sont opposés. En additionnant membre à membre :
$$(x+y)+(x-y) = 4+2 \iff 2x = 6 \iff x = 3.$$

**Étape 2 — Trouver $y$.**
En reportant $x = 3$ dans $x + y = 4$ : $3 + y = 4$, donc $y = 1$. La solution est $(3\,;\,1)$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
On a $3+1 = 4$ et $3-1 = 2$. B échange les coordonnées, C et D ne vérifient pas les équations. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(3\,;\,1)$ ».`,
    r`**Étape 1 — Additionner les équations.**
Les coefficients de $y$ sont $3$ et $-3$, opposés. En additionnant :
$$(2x+3y)+(5x-3y) = 7+7 \iff 7x = 14 \iff x = 2.$$

**Étape 2 — Trouver $y$.**
Dans $2x + 3y = 7$ : $4 + 3y = 7$, donc $3y = 3$ et $y = 1$. La solution est $(2\,;\,1)$.

**Étape 3 — Vérifier.**
On a $2 \times 2 + 3 \times 1 = 7$ et $5 \times 2 - 3 \times 1 = 7$. L'abscisse de la solution est bien $2$.

> **Conclusion.** L'abscisse de la solution est $\boxed{2}$.`,
    r`**Étape 1 — Rendre les coefficients de $y$ opposés.**
En multipliant la première équation par $3$ :
$$9x + 6y = 36.$$
En multipliant la seconde par $2$ :
$$4x - 6y = -10.$$

**Étape 2 — Additionner.**
Les coefficients de $y$ sont $6$ et $-6$ : en additionnant, $y$ disparaît et on obtient $13x = 26$, donc $x = 2$, puis $y = 3$.

**Étape 3 — Conclure.**
Les multiplicateurs $3$ et $2$ éliminent bien $y$. La réponse est positive : on peut aussi éliminer $y$ en multipliant la première par $3$ et la seconde par $2$.

> **Conclusion.** La réponse est « oui » : en multipliant par $3$ et par $2$, les coefficients de $y$ deviennent opposés.`,
    r`**Étape 1 — Éliminer $y$.**
On multiplie la première équation par $2$ et la seconde par $5$ :
$$4x + 10y = 18, \qquad 15x - 10y = 20.$$

**Étape 2 — Résoudre.**
En additionnant : $19x = 38$, donc $x = 2$. Dans $2x + 5y = 9$ : $4 + 5y = 9$, donc $5y = 5$ et $y = 1$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
On a $2 \times 2 + 5 \times 1 = 9$ et $3 \times 2 - 2 \times 1 = 4$. A échange les coordonnées, B et D ne conviennent pas. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $(2\,;\,1)$ ».`,
    r`**Étape 1 — Effectuer la combinaison indiquée.**
La seconde équation multipliée par $5$ donne $5x - 5y = 5$. En l'ajoutant à la première :
$$(2x+5y)+(5x-5y) = 16+5 \iff 7x = 21 \iff x = 3.$$

**Étape 2 — Trouver $y$ et vérifier.**
Avec $x - y = 1$ : $3 - y = 1$, donc $y = 2$. On vérifie : $2 \times 3 + 5 \times 2 = 6 + 10 = 16$.

**Étape 3 — Conclure.**
La combinaison élimine bien $y$ et donne $x = 3$. La valeur demandée est donc $3$.

> **Conclusion.** La valeur obtenue est $x = \boxed{3}$.`,
    r`**Étape 1 — Éliminer $y$ par combinaison.**
On multiplie la seconde équation $2x - y = 3$ par $4$ : $8x - 4y = 12$. En l'ajoutant à la première :
$$(3x+4y)+(8x-4y) = 10+12 \iff 11x = 22 \iff x = 2.$$

**Étape 2 — Trouver $y$.**
Dans $2x - y = 3$ : $4 - y = 3$, donc $y = 1$. La solution est $(2\,;\,1)$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
On a $3 \times 2 + 4 \times 1 = 10$ et $2 \times 2 - 1 = 3$. A échange les coordonnées, C et D ne vérifient pas le système. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(2\,;\,1)$ ».`,
    r`**Étape 1 — Éliminer $y$.**
On multiplie la seconde équation $2x - y = 3$ par $2$ : $4x - 2y = 6$. En l'ajoutant à la première :
$$(3x+2y)+(4x-2y) = 8+6 \iff 7x = 14 \iff x = 2.$$

**Étape 2 — Trouver $y$.**
Dans $2x - y = 3$ : $4 - y = 3$, donc $y = 1$. La solution est $(2\,;\,1)$.

**Étape 3 — Vérifier.**
On a $3 \times 2 + 2 \times 1 = 8$ et $2 \times 2 - 1 = 3$. L'ordonnée de la solution est donc bien $1$.

> **Conclusion.** L'ordonnée de la solution est $\boxed{1}$.`,
    r`**Étape 1 — Examiner l'effet d'une multiplication par $0$.**
Multiplier une équation par $0$ la transforme en $0 = 0$, qui est toujours vraie et ne contient plus aucune information sur $x$ et $y$. On perd donc une des deux équations du système.

**Étape 2 — Donner un contre-exemple.**
Le système formé par $x + y = 3$ et $x - y = 1$ a pour unique solution $(2\,;\,1)$. Si on multiplie la seconde équation par $0$, il devient $x + y = 3$ et $0 = 0$ : il admet alors une infinité de solutions $(x\,;\,3-x)$.

**Étape 3 — Conclure.**
On ne peut pas multiplier une équation par $0$ : l'ensemble des solutions change. La réponse est négative.

> **Conclusion.** La réponse est « non » : multiplier par $0$ modifie l'ensemble des solutions.`,
    r`**Étape 1 — Vérifier A.**
En multipliant la première par $5$ et la seconde par $3$ : $10x + 15y = 35$ et $12x - 15y = 18$. En additionnant, les termes en $y$ s'annulent : $22x = 53$. A élimine bien une inconnue.

**Étape 2 — Vérifier B et C.**
B : $4x + 6y = 14$ et $-4x + 5y = -6$ ; en additionnant, $x$ s'élimine. C : $8x + 12y = 28$ et $-8x + 10y = -12$ ; en additionnant, $x$ s'élimine. B et C conviennent.

**Étape 3 — Réfuter D.**
D : $6x + 9y = 21$ et $8x - 10y = 12$. En additionnant, on obtient $14x - y = 33$ : aucune inconnue n'est éliminée. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « multiplier la première par $5$ et la seconde par $3$, puis additionner », la proposition B : « multiplier la première par $2$ et la seconde par $-1$, puis additionner » et la proposition C : « multiplier la première par $4$ et la seconde par $-2$, puis additionner ».`,
    r`**Étape 1 — Éliminer $y$.**
On multiplie la seconde équation $3x - y = 3$ par $2$ : $6x - 2y = 6$. En l'ajoutant à la première :
$$(5x+2y)+(6x-2y) = 16+6 \iff 11x = 22 \iff x = 2.$$

**Étape 2 — Trouver $y$.**
Dans $3x - y = 3$ : $6 - y = 3$, donc $y = 3$. La solution est $(2\,;\,3)$.

**Étape 3 — Calculer la somme et vérifier.**
$$x+y = 2+3 = 5.$$
On vérifie : $5 \times 2 + 2 \times 3 = 10 + 6 = 16$ et $3 \times 2 - 3 = 3$. La somme vaut bien $5$.

> **Conclusion.** On obtient $x+y = \boxed{5}$.`,
    r`**Étape 1 — Effectuer les multiplications.**
Première équation multipliée par $3$ : $9x + 6y = 36$. Seconde équation multipliée par $2$ : $4x - 6y = -10$.

**Étape 2 — Additionner.**
$$(9x+6y)+(4x-6y) = 36+(-10) \iff 13x = 26.$$
On obtient donc $x = 2$, puis $y = 3$ dans la première équation.

**Étape 3 — Vérifier et éliminer les distracteurs.**
A oublie les coefficients, B et C se trompent dans le calcul du membre de droite. On vérifie dans la seconde : $2 \times 2 - 3 \times 3 = 4 - 9 = -5$. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $13x = 26$ ».`,
    r`**Étape 1 — Éliminer $y$.**
On multiplie la première équation par $5$ et la seconde par $3$ :
$$20x + 15y = 90, \qquad 6x - 15y = -12.$$

**Étape 2 — Résoudre.**
En additionnant : $26x = 78$, donc $x = 3$. Dans $4x + 3y = 18$ : $12 + 3y = 18$, donc $3y = 6$ et $y = 2$.

**Étape 3 — Calculer $x^2+y^2$ et vérifier.**
$$x^2+y^2 = 3^2+2^2 = 9+4 = 13.$$
On vérifie : $4 \times 3 + 3 \times 2 = 18$ et $2 \times 3 - 5 \times 2 = 6 - 10 = -4$.

> **Conclusion.** On obtient $x^2+y^2 = \boxed{13}$.`,
    r`**Étape 1 — Rappeler l'effet d'une multiplication par un réel non nul.**
Si $k \ne 0$, l'équation $ax + by = c$ est équivalente à $kax + kby = kc$ : multiplier les deux membres par un même réel non nul ne change pas les solutions.

**Étape 2 — Justifier la réciproque.**
On récupère l'équation de départ en multipliant par $\frac{1}{k}$, qui existe car $k \ne 0$. La transformation est donc réversible : l'ensemble des solutions du système reste identique.

**Étape 3 — Conclure.**
Multiplier une équation par un réel non nul ne modifie pas l'ensemble des solutions. La réponse est négative.

> **Conclusion.** La réponse est « non » : multiplier par un réel non nul conserve l'ensemble des solutions.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $k \ne 0$, multiplier les deux membres d'une équation par $k$ donne une équation équivalente. B est vraie : si on remplace la première équation par $E_1 + kE_2$, on récupère $E_1$ en soustrayant $kE_2$, donc la transformation est réversible.

**Étape 2 — Réfuter C.**
C est fausse : multiplier une équation par $0$ la transforme en $0 = 0$ et fait perdre l'information qu'elle contenait. On ne peut jamais multiplier une équation par $0$.

**Étape 3 — Vérifier D.**
D est vraie : une fois $x$ trouvé, on reporte sa valeur dans l'une des équations pour obtenir une équation en $y$, puis on vérifie le couple dans les deux équations. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Multiplier une équation par un réel non nul ne modifie pas l'ensemble des solutions. », la proposition B : « Remplacer une équation par la somme de cette équation et d'un multiple non nul de l'autre est une transformation réversible. » et la proposition D : « Après avoir trouvé $x$, on reporte sa valeur dans l'une des équations pour trouver $y$. ».`,
    r`**Étape 1 — Éliminer $y$.**
On multiplie la première équation par $5$ et la seconde par $3$ :
$$35x + 15y = 115, \qquad 6x + 15y = 57.$$
En soustrayant la seconde de la première : $29x = 58$, donc $x = 2$.

**Étape 2 — Trouver $y$.**
Dans $7x + 3y = 23$ : $14 + 3y = 23$, donc $3y = 9$ et $y = 3$. La solution est $(2\,;\,3)$.

**Étape 3 — Vérifier.**
On a $7 \times 2 + 3 \times 3 = 14 + 9 = 23$ et $2 \times 2 + 5 \times 3 = 4 + 15 = 19$. L'ordonnée de la solution est donc bien $3$.

> **Conclusion.** L'ordonnée de la solution est $\boxed{3}$.`,
    r`**Étape 1 — Rendre les coefficients identiques.**
En multipliant la première équation $2x + 3y = 8$ par $2$ :
$$4x + 6y = 16.$$
La seconde équation est $4x + 6y = 17$.

**Étape 2 — Soustraire.**
En retranchant la première transformée à la seconde :
$$(4x+6y)-(4x+6y) = 17-16 \iff 0 = 1.$$
Cette égalité est impossible : le système n'admet aucune solution.

**Étape 3 — Interpréter et éliminer les distracteurs.**
B donnerait $0=0$, ce qui est faux ici. C ne choisit pas les bons coefficients pour éliminer une inconnue. D est fausse : les droites sont strictement parallèles, pas confondues. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « En multipliant la première par $2$ puis en soustrayant, on obtient $0 = 1$ ».`,
    r`**Étape 1 — Rendre les deux équations proportionnelles.**
En multipliant la première équation $2x + 3y = 7$ par $2$ :
$$4x + 6y = 14.$$
La seconde équation est $4x + ky = 14$.

**Étape 2 — Identifier $k$.**
Pour que les deux équations soient équivalentes, il faut que les coefficients de $y$ soient égaux : $k = 6$. Les coefficients de $x$ et les termes constants sont déjà identiques.

**Étape 3 — Vérifier.**
Pour $k = 6$, la seconde équation est le double de la première : les droites sont confondues et le système admet une infinité de solutions. Pour $k \ne 6$, les droites sont strictement parallèles et il n'y a aucune solution.

> **Conclusion.** On obtient $k = \boxed{6}$.`,
    r`**Étape 1 — Vérifier A.**
Première équation multipliée par $3$ : $9x + 15y = 57$. Seconde équation multipliée par $5$ : $10x - 15y = 0$. A est vraie.

**Étape 2 — Vérifier B et C.**
En additionnant les deux équations de A : $19x = 57$, donc $x = 3$. B est vraie. En reportant dans $2x - 3y = 0$ : $6 - 3y = 0$, donc $y = 2$. C est vraie.

**Étape 3 — Réfuter D.**
Le couple solution est $(3\,;\,2)$ et non $(2\,;\,3)$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « En multipliant la première par $3$ et la seconde par $5$, on obtient $9x+15y=57$ et $10x-15y=0$. », la proposition B : « En additionnant, on obtient $19x=57$, donc $x=3$. » et la proposition C : « En reportant $x=3$ dans $2x-3y=0$, on obtient $y=2$. ».`,
    r`**Étape 1 — Multiplier la première équation par $2$.**
$$2(2x + 3y) = 2 \times 7 \iff 4x + 6y = 14.$$

**Étape 2 — Soustraire de la seconde équation.**
La seconde équation est $4x - y = 1$. En lui retranchant $4x + 6y = 14$ :
$$(4x-y)-(4x+6y) = 1-14 \iff -7y = -13.$$
Les termes en $x$ s'éliminent bien : il reste une équation en $y$ seulement.

**Étape 3 — Conclure.**
La transformation élimine l'inconnue $x$ et permet de trouver $y = \frac{13}{7}$, puis $x$ par report. La réponse est donc positive.

> **Conclusion.** La réponse est « oui » : cette combinaison élimine $x$.`,
    r`**Étape 1 — Tester A et B.**
A : $15x + 6y = 48$ et $15x - 20y = -30$ ; en additionnant, on obtient $30x - 14y = 18$, donc $y$ n'est pas éliminé : fausse. B : $20x + 8y = 64$ et $6x - 8y = -12$ ; en soustrayant, on obtient $14x + 16y = 76$, donc aucune inconnue n'est éliminée : fausse.

**Étape 2 — Tester C.**
C : en multipliant la première par $2$, on obtient $10x + 4y = 32$. En l'ajoutant à la seconde $3x - 4y = -6$ :
$$13x = 26 \iff x = 2.$$
Les termes en $y$ s'éliminent : C convient.

**Étape 3 — Tester D et vérifier C.**
D : $10x + 4y = 32$ et $-3x + 4y = 6$ donnent $7x + 8y = 38$, donc $y$ n'est pas éliminé : fausse. Avec C, $x = 2$ donne $10 + 2y = 16$, donc $y = 3$. La solution $(2\,;\,3)$ vérifie les deux équations.

> **Conclusion.** La bonne réponse est la proposition C : « multiplier la première par $2$ et la seconde par $1$, puis additionner ».`,
  ],
  "2nde-droites-p7-s2": [
    r`**Étape 1 — Rendre les coefficients de $x$ et $y$ identiques.**
En multipliant la première équation $2x - y = 1$ par $3$ :
$$6x - 3y = 3.$$
La seconde équation est $6x - 3y = 4$.

**Étape 2 — Soustraire.**
En retranchant la première transformée à la seconde :
$$(6x-3y)-(6x-3y) = 4-3 \iff 0 = 1.$$
Cette égalité est impossible.

**Étape 3 — Interpréter.**
Le système n'admet aucune solution : les droites sont strictement parallèles. A, B et D supposent des solutions inexistantes. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « il n'admet aucune solution ».`,
    r`**Étape 1 — Reconnaître des équations équivalentes.**
La seconde équation $6x - 3y = 3$ est le triple de la première $2x - y = 1$. Les deux équations sont donc équivalentes et $y = 2x - 1$.

**Étape 2 — Calculer l'ordonnée pour $x = 5$.**
$$y = 2 \times 5 - 1 = 10 - 1 = 9.$$
La solution d'abscisse $5$ est donc le couple $(5\,;\,9)$.

**Étape 3 — Vérifier.**
On a $2 \times 5 - 9 = 1$ et $6 \times 5 - 3 \times 9 = 30 - 27 = 3$. L'ordonnée demandée est bien $9$.

> **Conclusion.** L'ordonnée de cette solution est $\boxed{9}$.`,
    r`**Étape 1 — Multiplier la première équation par $3$.**
$$3(2x - y) = 3 \times 1 \iff 6x - 3y = 3.$$

**Étape 2 — Comparer avec la seconde équation.**
Le système équivaut à $6x - 3y = 3$ et $6x - 3y = 4$. En soustrayant, on obtient $0 = 1$, ce qui est impossible.

**Étape 3 — Conclure.**
Le système n'a donc aucune solution : les droites sont strictement parallèles. La réponse est négative.

> **Conclusion.** La réponse est « non » : le système formé par $2x - y = 1$ et $6x - 3y = 4$ n'admet aucune solution.`,
    r`**Étape 1 — Comparer les deux équations.**
En multipliant la première équation $2x - y = 1$ par $3$ :
$$3(2x-y) = 6x - 3y \quad\text{et}\quad 3 \times 1 = 3.$$
On obtient $6x - 3y = 3$, qui est exactement la seconde équation.

**Étape 2 — Interpréter.**
Les deux équations sont équivalentes : elles disent la même chose. Le système admet donc une infinité de solutions, de la forme $(x\,;\,2x-1)$ avec $x$ réel.

**Étape 3 — Éliminer les distracteurs.**
B et D supposent une impossibilité qui n'existe pas. C donne le point $(1\,;\,1)$ : il vérifie bien les deux équations, mais ce n'est qu'une solution parmi une infinité. Le système n'a donc pas pour seule solution ce couple. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « la seconde équation est le triple de la première, donc le système a une infinité de solutions ».`,
    r`**Étape 1 — Multiplier la première équation par $3$.**
$$3(2x - y) = 3 \times 1 \iff 6x - 3y = 3.$$

**Étape 2 — Soustraire de la seconde équation.**
La seconde équation est $6x - 3y = 2$. En retranchant $6x - 3y = 3$ :
$$(6x-3y)-(6x-3y) = 2-3 \iff 0 = -1.$$

**Étape 3 — Interpréter.**
L'égalité $0 = -1$ est impossible : le système n'a aucune solution. Le nombre obtenu à droite est bien $-1$.

> **Conclusion.** Le nombre obtenu est $\boxed{-1}$.`,
    r`**Étape 1 — Reconnaître que les équations sont équivalentes.**
La seconde équation $6x - 3y = 3$ est le triple de la première $2x - y = 1$. Les deux équations disent donc la même chose : les droites sont confondues.

**Étape 2 — Exprimer les solutions.**
La première équation donne $y = 2x - 1$. L'ensemble des solutions est donc l'ensemble des couples $(x\,;\,2x-1)$ avec $x \in \mathbb{R}$.

**Étape 3 — Éliminer les distracteurs.**
A ne donne qu'un seul couple, alors qu'il y en a une infinité. B est faux puisque le système a des solutions. D donne $y = 1 - 2x$, qui ne vérifie pas $2x - y = 1$ : en effet $2x - (1 - 2x) = 4x - 1$, qui n'est pas toujours égal à $1$. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $S=\{(x\,;\,2x-1) \mid x \in \mathbb{R}\}$ ».`,
    r`**Étape 1 — Reconnaître des équations proportionnelles.**
La seconde équation $2x + 4y = 8$ s'obtient en multipliant la première $x + 2y = 4$ par $2$. Les droites sont confondues et le système a une infinité de solutions.

**Étape 2 — Calculer $y$ pour $x = 2$.**
Dans $x + 2y = 4$ : $2 + 2y = 4$, donc $2y = 2$ et $y = 1$. La solution d'abscisse $2$ est $(2\,;\,1)$.

**Étape 3 — Vérifier.**
On a $2 + 2 \times 1 = 4$ et $2 \times 2 + 4 \times 1 = 4 + 4 = 8$. L'ordonnée demandée est bien $1$.

> **Conclusion.** L'ordonnée de cette solution est $\boxed{1}$.`,
    r`**Étape 1 — Comparer les équations.**
En multipliant l'équation $2x - y = 1$ par $3$ :
$$6x - 3y = 3.$$
On retrouve exactement l'équation de la seconde droite.

**Étape 2 — Interpréter.**
Les deux équations sont équivalentes : elles ont le même ensemble de solutions et représentent la même droite. Les droites sont donc confondues.

**Étape 3 — Conclure.**
Le système admet une infinité de solutions, de la forme $(x\,;\,2x-1)$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : les droites $2x - y = 1$ et $6x - 3y = 3$ sont confondues.`,
    r`**Étape 1 — Vérifier A et B.**
A : les coefficients $6$ et $-3$ valent le triple de $2$ et $-1$, mais le terme constant $4$ n'est pas le triple de $1$ : vraie. B : en multipliant la première par $3$, on obtient $6x - 3y = 3$ ; la seconde moins cette équation donne $4 - 3 = 1$, soit $0 = 1$ : vraie.

**Étape 2 — Vérifier C.**
C : l'égalité $0 = 1$ est impossible, donc le système n'admet aucune solution : vraie.

**Étape 3 — Réfuter D.**
D : les équations ne sont pas équivalentes, les droites ne sont pas confondues ; elles sont strictement parallèles. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la seconde équation est le triple de la première sauf pour le terme constant », la proposition B : « en soustrayant $3$ fois la première à la seconde, on obtient $0=1$ » et la proposition C : « le système n'admet aucune solution ».`,
    r`**Étape 1 — Reconnaître des équations proportionnelles.**
La seconde équation $6x + 2y = 10$ est le double de la première $3x + y = 5$. Les deux équations sont équivalentes et $y = 5 - 3x$.

**Étape 2 — Calculer $y$ pour $x = 0$.**
$$y = 5 - 3 \times 0 = 5.$$
La solution d'abscisse $0$ est donc le couple $(0\,;\,5)$.

**Étape 3 — Vérifier.**
On a $3 \times 0 + 5 = 5$ et $6 \times 0 + 2 \times 5 = 10$. L'ordonnée demandée est bien $5$.

> **Conclusion.** L'ordonnée de cette solution est $\boxed{5}$.`,
    r`**Étape 1 — Rendre les coefficients identiques.**
En multipliant la première équation $2x - y = 1$ par $3$ :
$$6x - 3y = 3.$$
La seconde équation est $6x - 3y = m$.

**Étape 2 — Identifier la condition.**
Pour que les deux équations soient équivalentes, il faut qu'elles soient identiques : $m = 3$. Alors les droites sont confondues et le système a une infinité de solutions.

**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $m \ne 3$, on obtient $0 = m - 3 \ne 0$, donc aucune solution. A, C et D donnent une impossibilité. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $m=3$ ».`,
    r`**Étape 1 — Rendre les coefficients identiques.**
En multipliant la première équation $x + 2y = 3$ par $3$ :
$$3x + 6y = 9.$$
La seconde équation est $3x + 6y = k$.

**Étape 2 — Identifier $k$.**
Pour que les deux équations soient équivalentes, il faut et il suffit que $k = 9$. Alors les droites sont confondues et le système admet une infinité de solutions.

**Étape 3 — Vérifier les autres cas.**
Si $k \ne 9$, la soustraction donne $0 = k - 9 \ne 0$ : aucune solution. La valeur cherchée est donc bien $9$.

> **Conclusion.** On obtient $k = \boxed{9}$.`,
    r`**Étape 1 — Rendre les coefficients identiques.**
En multipliant la première équation $x + 2y = 3$ par $3$ :
$$3x + 6y = 9.$$
La seconde équation est $3x + 6y = 10$.

**Étape 2 — Soustraire.**
En retranchant la première transformée à la seconde :
$$(3x+6y)-(3x+6y) = 10-9 \iff 0 = 1.$$
Cette égalité est impossible : le système n'admet aucune solution.

**Étape 3 — Conclure.**
Il n'y a pas une infinité de solutions, mais aucune solution : les droites sont strictement parallèles. La réponse est négative.

> **Conclusion.** La réponse est « non » : le système formé par $x + 2y = 3$ et $3x + 6y = 10$ n'admet aucune solution.`,
    r`**Étape 1 — Vérifier A et B.**
A : si $k = 9$, la seconde équation $3x + 6y = 9$ est le triple de $x + 2y = 3$ : les équations sont équivalentes, donc A est vraie. B : des équations équivalentes donnent les mêmes solutions, donc le système a une infinité de solutions : B est vraie.

**Étape 2 — Vérifier C.**
C : si $k \ne 9$, en retranchant $3$ fois la première à la seconde, on obtient $0 = k - 9 \ne 0$ : aucune solution. C est vraie.

**Étape 3 — Réfuter D.**
D : pour $k = 10$, on obtient $0 = 1$, donc aucune solution et non une unique solution. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $k=9$, les deux équations sont équivalentes », la proposition B : « si $k=9$, le système admet une infinité de solutions » et la proposition C : « si $k \ne 9$, le système n'admet aucune solution ».`,
    r`**Étape 1 — Reconnaître des équations équivalentes.**
En divisant la première équation $4x - 2y = 6$ par $2$, on obtient $2x - y = 3$, qui est la seconde équation. Les droites sont confondues et le système a une infinité de solutions.

**Étape 2 — Calculer $y$ pour $x = 4$.**
Dans $2x - y = 3$ : $2 \times 4 - y = 3$, soit $8 - y = 3$, donc $y = 5$.

**Étape 3 — Vérifier.**
On a $4 \times 4 - 2 \times 5 = 16 - 10 = 6$ et $2 \times 4 - 5 = 8 - 5 = 3$. L'ordonnée demandée est bien $5$.

> **Conclusion.** L'ordonnée de cette solution est $\boxed{5}$.`,
    r`**Étape 1 — Rendre les coefficients identiques.**
En multipliant la première équation $2x + 3y = 5$ par $2$ :
$$4x + 6y = 10.$$
La seconde équation est $4x + k y = 10$.

**Étape 2 — Identifier $k$.**
Les coefficients de $x$ et les termes constants sont déjà égaux. Pour que les deux équations soient identiques, il faut $k = 6$. Alors les droites sont confondues et le système admet une infinité de solutions.

**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $k = 6$, la seconde équation est le double de la première. Pour $k \ne 6$, les droites ne sont pas parallèles et le système admet une unique solution. A, B et C ne donnent pas l'équation identique. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $k=6$ ».`,
    r`**Étape 1 — Rendre les coefficients identiques.**
En multipliant la première équation $3x - 2y = 4$ par $2$ :
$$6x - 4y = 8.$$
La seconde équation est $6x - 4y = m$.

**Étape 2 — Identifier $m$.**
Pour que les deux équations soient équivalentes, il faut que $m = 8$. Alors les droites sont confondues et le système admet une infinité de solutions.

**Étape 3 — Vérifier les autres cas.**
Si $m \ne 8$, on obtient $0 = m - 8 \ne 0$ : le système n'admet aucune solution. La valeur cherchée est donc $8$.

> **Conclusion.** On obtient $m = \boxed{8}$.`,
    r`**Étape 1 — Réfuter A.**
A est fausse : un système de deux équations linéaires à deux inconnues ne peut pas avoir exactement deux solutions. Il en a soit $0$, soit $1$, soit une infinité, jamais exactement $2$.

**Étape 2 — Vérifier B et C.**
B est vraie : deux droites strictement parallèles donnent un système sans solution. C est vraie : deux droites confondues donnent une infinité de solutions.

**Étape 3 — Vérifier D.**
D est vraie : si le système a une infinité de solutions, les deux équations sont proportionnelles et représentent la même droite ; les droites associées sont confondues. Les bonnes réponses sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Un système peut n'avoir aucune solution. », la proposition C : « Un système peut avoir une infinité de solutions. » et la proposition D : « S'il a une infinité de solutions, les droites associées sont confondues. ».`,
    r`**Étape 1 — Comparer les équations.**
La seconde équation $6x - 4y = 8$ s'obtient en multipliant la première $3x - 2y = 4$ par $2$. Les deux équations sont donc équivalentes.

**Étape 2 — Interpréter.**
Les deux équations représentent la même droite : les droites sont confondues. Le système admet une infinité de solutions, de la forme $(x\,;\,\frac{3x-4}{2})$ avec $x$ réel.

**Étape 3 — Conclure.**
Tout couple vérifiant la première équation vérifie aussi la seconde. La réponse est positive.

> **Conclusion.** La réponse est « oui » : le système formé par $3x - 2y = 4$ et $6x - 4y = 8$ admet une infinité de solutions.`,
    r`**Étape 1 — Rendre les coefficients de $x$ identiques.**
En multipliant la première équation $2x - 3y = 6$ par $2$ :
$$4x - 6y = 12.$$
La seconde équation est $4x + m y = 12$.

**Étape 2 — Chercher le cas d'infinité de solutions.**
Les termes constants sont déjà égaux. Les deux équations sont identiques lorsque $m = -6$ : la seconde devient $4x - 6y = 12$. Le système admet alors une infinité de solutions.

**Étape 3 — Étudier les autres valeurs de $m$.**
Si $m \ne -6$, les coefficients de $y$ ne sont plus proportionnels de la même façon : le déterminant $2m - 3 \times 4 = 2(m+6)$ est non nul, donc les droites sont sécantes et le système admet une unique solution. Il n'y a jamais de cas sans solution. A est vraie, B, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition A : « le système admet une infinité de solutions exactement lorsque $m=-6$ ».`,
  ],
  "2nde-droites-p8-s0": [
    r`**Étape 1 — Identifier les coefficients.**
Le système est formé des équations $2x+3y=7$ et $5x-y=4$. On lit $a=2$, $b=3$, $a'=5$ et $b'=-1$.

**Étape 2 — Appliquer la formule du déterminant.**
$$D=ab'-a'b=2 \times (-1)-5 \times 3=-2-15=-17.$$

**Étape 3 — Interpréter le résultat.**
Comme $D=-17 \ne 0$, le système admet un unique couple solution d'après la règle de Cramer. Le déterminant vaut donc bien $-17$.

> **Conclusion.** Le déterminant du système est $\boxed{-17}$.`,
    r`**Étape 1 — Rappeler la définition de $D_x$.**
Pour le système $ax+by=c$ et $a'x+b'y=c'$, on pose $D_x=cb'-c'b$ : on remplace la colonne des coefficients de $x$ par celle des seconds membres.

**Étape 2 — Écarter les autres propositions.**
B, $ab'-a'b$, est le déterminant $D$ du système. C, $ac'-a'c$, est $D_y$. D, $bc'-b'c$, n'est ni $D_x$ ni $D_y$ : les rôles de $b$ et $c$ sont inversés.

**Étape 3 — Conclure.**
La seule expression correcte est $cb'-c'b$, qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $cb'-c'b$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour les équations $4x-y=6$ et $2x+3y=1$, on lit $a=4$, $b=-1$, $c=6$, puis $a'=2$, $b'=3$, $c'=1$.

**Étape 2 — Calculer $D_x$.**
$$D_x=cb'-c'b=6 \times 3-1 \times (-1)=18+1=19.$$

**Étape 3 — Vérifier le calcul.**
On multiplie le second membre $c=6$ par $b'=3$, puis on retranche $c'=1$ multiplié par $b=-1$ : cela revient à ajouter $1$. On obtient bien $19$.

> **Conclusion.** La valeur de $D_x$ est $\boxed{19}$.`,
    r`**Étape 1 — Énoncer le théorème de Cramer.**
Pour le système $ax+by=c$ et $a'x+b'y=c'$, si $D=ab'-a'b \ne 0$, alors le système admet un unique couple solution, donné par $x=\frac{D_x}{D}$ et $y=\frac{D_y}{D}$.

**Étape 2 — Appliquer à l'énoncé.**
L'hypothèse $D \ne 0$ est exactement celle du théorème : le déterminant est non nul, donc les formules de Cramer s'appliquent et fournissent un couple solution unique.

**Étape 3 — Conclure.**
L'affirmation est donc vraie, sans calcul supplémentaire.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $x+y=5$ et $x-y=1$, on a $a=1$, $b=1$, $c=5$ et $a'=1$, $b'=-1$, $c'=1$. Donc $D=1 \times (-1)-1 \times 1=-2 \ne 0$.

**Étape 2 — Appliquer les formules de Cramer.**
$D_x=5 \times (-1)-1 \times 1=-6$, donc $x=\frac{-6}{-2}=3$. Puis $D_y=1 \times 1-1 \times 5=-4$, donc $y=\frac{-4}{-2}=2$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Le couple $(3\,;\,2)$ vérifie $3+2=5$ et $3-2=1$. A donne $2-3=-1 \ne 1$ ; B donne $4-1=3 \ne 1$ ; D donne $1-4=-3 \ne 1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(3\,;\,2)$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $4x+3y=17$ et $2x-5y=-11$, on lit $a=4$, $b=3$, $c=17$ et $a'=2$, $b'=-5$, $c'=-11$. Ainsi $D=4 \times (-5)-2 \times 3=-20-6=-26$.

**Étape 2 — Calculer $D_y$.**
$$D_y=ac'-a'c=4 \times (-11)-2 \times 17=-44-34=-78.$$

**Étape 3 — Appliquer Cramer et vérifier.**
$y=\frac{D_y}{D}=\frac{-78}{-26}=3$. On obtient aussi $D_x=17 \times (-5)-(-11) \times 3=-52$ et $x=2$. Vérification : $4 \times 2+3 \times 3=17$ et $2 \times 2-5 \times 3=-11$.

> **Conclusion.** L'ordonnée de la solution est $\boxed{3}$.`,
    r`**Étape 1 — Repérer les coefficients utiles à $D_x$.**
Pour $2x-5y=3$ et $4x+y=1$, on a $a=2$, $b=-5$, $c=3$ et $a'=4$, $b'=1$, $c'=1$.

**Étape 2 — Calculer $D_x$.**
$$D_x=cb'-c'b=3 \times 1-1 \times (-5)=3+5=8.$$

**Étape 3 — Éliminer les autres propositions.**
A, $-8$, est l'opposé du résultat, ce qui correspond à une erreur de signe sur le second terme. B, $-2$, et C, $2$, ne proviennent pas de la formule de $D_x$. Le calcul exact donne $8$, donc la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $8$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $2x-y=4$ et $x+3y=5$, on a $a=2$, $b=-1$, $c=4$ et $a'=1$, $b'=3$, $c'=5$. Donc $D=2 \times 3-1 \times (-1)=6+1=7$.

**Étape 2 — Utiliser le théorème.**
On obtient $D=7 \ne 0$. D'après la règle de Cramer, le système admet donc un unique couple solution : les formules $x=\frac{D_x}{D}$ et $y=\frac{D_y}{D}$ sont bien définies.

**Étape 3 — Conclure.**
L'affirmation qui annonce $D=7$ et l'unicité de la solution est exacte.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire le déterminant en fonction de $m$.**
Pour $mx+6y=1$ et $2x+3y=4$, on lit $a=m$, $b=6$, $a'=2$, $b'=3$. Donc $D=m \times 3-2 \times 6=3m-12$.

**Étape 2 — Résoudre $D=0$.**
$$3m-12=0 \iff 3m=12 \iff m=4.$$

**Étape 3 — Vérifier.**
Pour $m=4$, le système devient $4x+6y=1$ et $2x+3y=4$, et son déterminant vaut $4 \times 3-2 \times 6=12-12=0$. La valeur $m=4$ annule bien le déterminant.

> **Conclusion.** La valeur cherchée est $m=\boxed{4}$.`,
    r`**Étape 1 — Étudier A et B.**
A : $x+2y=3$ et $2x+4y=5$. On a $D=1 \times 4-2 \times 2=4-4=0$ : A ne convient pas. B : $2x-y=1$ et $x+3y=2$. On a $D=2 \times 3-1 \times (-1)=6+1=7 \ne 0$ : B convient.

**Étape 2 — Étudier C.**
C : $3x+2y=4$ et $6x+4y=7$. On a $D=3 \times 4-6 \times 2=12-12=0$ : C ne convient pas.

**Étape 3 — Étudier D et conclure.**
D : $x-y=2$ et $3x+2y=1$. On a $D=1 \times 2-3 \times (-1)=2+3=5 \ne 0$ : D convient. Les systèmes ayant $D \ne 0$ sont ceux des propositions B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $2x-y=1$ et $x+3y=2$ » et la proposition D : « $x-y=2$ et $3x+2y=1$ ».`,
    r`**Étape 1 — Calculer $D$, $D_x$ et $D_y$.**
Pour $4x+3y=9$ et $2x-5y=11$, on a $a=4$, $b=3$, $c=9$ et $a'=2$, $b'=-5$, $c'=11$.
$$D=4 \times (-5)-2 \times 3=-26,\quad D_x=9 \times (-5)-11 \times 3=-78,\quad D_y=4 \times 11-2 \times 9=26.$$

**Étape 2 — Appliquer Cramer.**
$x=\frac{-78}{-26}=3$ et $y=\frac{26}{-26}=-1$. L'unique solution est donc le couple $(3\,;\,-1)$.

**Étape 3 — Calculer la somme et vérifier.**
$x+y=3+(-1)=2$. Vérification : $4 \times 3+3 \times (-1)=12-3=9$ et $2 \times 3-5 \times (-1)=6+5=11$.

> **Conclusion.** La somme des coordonnées vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer le déterminant du système.**
Pour $mx+y=3$ et $4x+2y=5$, on lit $a=m$, $b=1$, $a'=4$, $b'=2$. Donc $D=m \times 2-4 \times 1=2m-4$.

**Étape 2 — Traduire la condition d'unicité.**
D'après la règle de Cramer, le système admet un unique couple solution si et seulement si $D \ne 0$, c'est-à-dire $2m-4 \ne 0$. On résout $2m-4=0$ : $2m=4$, soit $m=2$. La condition est donc $m \ne 2$.

**Étape 3 — Éliminer les autres propositions.**
A, $m=2$, annule $D$ : l'unicité n'est pas garantie. C, $m \ne -2$, est trop large car $m=2$ y figure. D, $m=0$, n'est qu'un cas particulier. Seule B traduit exactement la condition.

> **Conclusion.** La bonne réponse est la proposition B : « $m \ne 2$ ».`,
    r`**Étape 1 — Remplacer $m$ par $3$ dans le système.**
On obtient les équations $3x+2y=5$ et $3x-4y=1$. On lit $a=3$, $b=2$, $c=5$ et $a'=3$, $b'=-4$, $c'=1$.

**Étape 2 — Calculer le déterminant.**
$$D=3 \times (-4)-3 \times 2=-12-6=-18.$$

**Étape 3 — Conclure.**
Comme $D=-18 \ne 0$, la règle de Cramer assure l'existence d'un unique couple solution : les formules $x=\frac{D_x}{D}$ et $y=\frac{D_y}{D}$ sont bien définies. L'affirmation est donc vraie pour $m=3$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'abscisse imposée.**
Le couple solution a pour abscisse $x=2$. L'équation $x-2y=0$ donne $2-2y=0$, donc $2y=2$ et $y=1$.

**Étape 2 — Reporter dans la première équation.**
L'équation $2x+my=5$ devient $2 \times 2+m \times 1=5$, soit $4+m=5$. On en déduit $m=1$.

**Étape 3 — Vérifier l'unicité.**
Pour $m=1$, le déterminant vaut $D=2 \times (-2)-1 \times 1=-4-1=-5 \ne 0$. Le système a donc bien un unique couple solution, qui est $(2\,;\,1)$.

> **Conclusion.** La valeur cherchée est $m=\boxed{1}$.`,
    r`**Étape 1 — Développer le déterminant en fonction de $m$.**
Pour $(m-1)x+2y=3$ et $4x+(m+1)y=1$, on lit $a=m-1$, $b=2$, $a'=4$, $b'=m+1$. Donc
$$D=(m-1)(m+1)-4 \times 2=m^2-1-8=m^2-9.$$

**Étape 2 — Résoudre $D=0$.**
$$m^2-9=0 \iff (m-3)(m+3)=0 \iff m=3 \text{ ou } m=-3.$$

**Étape 3 — Éliminer les autres valeurs.**
En $m=0$, $D=-9 \ne 0$. En $m=9$, $D=81-9=72 \ne 0$. Les seules valeurs proposées qui annulent $D$ sont donc $-3$ et $3$, soit les propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-3$ » et la proposition C : « $3$ ».`,
    r`**Étape 1 — Calculer $D$, $D_x$ et $D_y$ en fonction de $m$.**
Pour $mx+3y=4$ et $2x+(m-1)y=1$, on a $a=m$, $b=3$, $c=4$ et $a'=2$, $b'=m-1$, $c'=1$.
$$D=m(m-1)-2 \times 3=(m-3)(m+2),\quad D_x=4(m-1)-3=4m-7,\quad D_y=m-8.$$

**Étape 2 — Exprimer la somme des coordonnées.**
Pour $m \ne 3$ et $m \ne -2$, l'unique solution vérifie
$$x+y=\frac{D_x+D_y}{D}=\frac{5m-15}{(m-3)(m+2)}=\frac{5(m-3)}{(m-3)(m+2)}=\frac{5}{m+2}.$$

**Étape 3 — Résoudre et vérifier.**
On veut $\frac{5}{m+2}=\frac{5}{4}$, donc $m+2=4$ et $m=2$. Alors $D=(2-3)(2+2)=-4 \ne 0$ : l'unicité est bien assurée.

> **Conclusion.** La valeur cherchée est $m=\boxed{2}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $mx+y=3$ et $x+my=1$, on lit $a=m$, $b=1$, $c=3$ et $a'=1$, $b'=m$, $c'=1$. Donc $D=m \times m-1 \times 1=m^2-1$.

**Étape 2 — Calculer $D_x$.**
$$D_x=cb'-c'b=3 \times m-1 \times 1=3m-1.$$

**Étape 3 — Conclure et éliminer les autres propositions.**
Pour $m \ne 1$ et $m \ne -1$, $D \ne 0$ et $x=\frac{D_x}{D}=\frac{3m-1}{m^2-1}$. A a un numérateur erroné ; B, $\frac{m-3}{m^2-1}$, est en réalité $\frac{D_y}{D}$ ; D a un dénominateur erroné $m^2+1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{3m-1}{m^2-1}$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $(m-1)x+2y=3$ et $4x+(m-3)y=1$, on a $a=m-1$, $b=2$, $a'=4$, $b'=m-3$. Donc
$$D=(m-1)(m-3)-4 \times 2=m^2-4m+3-8=m^2-4m-5.$$

**Étape 2 — Factoriser.**
Les nombres $5$ et $-1$ ont pour somme $4$ et pour produit $-5$, donc $D=(m-5)(m+1)$.

**Étape 3 — Conclure.**
Pour tout réel $m$ distinct de $5$ et de $-1$, les deux facteurs sont non nuls, donc $D \ne 0$. La règle de Cramer donne alors un unique couple solution. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Résoudre les deux premiers systèmes.**
A : $2x+3y=10$ et $3x-y=4$. De la seconde, $y=3x-4$ ; en reportant, $2x+9x-12=10$, donc $11x=22$, $x=2$ et $y=2$ : les coordonnées sont égales. A convient.
B : $4x+3y=7$ et $2x-5y=-3$. Le couple $(1\,;\,1)$ vérifie $4+3=7$ et $2-5=-3$, avec $D=-26 \ne 0$ : B convient.

**Étape 2 — Étudier C.**
C : $x+2y=5$ et $3x-y=1$. De la seconde, $y=3x-1$ ; alors $x+6x-2=5$, donc $7x=7$, $x=1$ et $y=2$. Les coordonnées diffèrent : C ne convient pas.

**Étape 3 — Étudier D et conclure.**
D : $3x+y=8$ et $x-2y=-2$. Le couple $(2\,;\,2)$ vérifie $6+2=8$ et $2-4=-2$, avec $D=-7 \ne 0$ : D convient. Les systèmes qui conviennent sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x+3y=10$ et $3x-y=4$ », la proposition B : « $4x+3y=7$ et $2x-5y=-3$ » et la proposition D : « $3x+y=8$ et $x-2y=-2$ ».`,
    r`**Étape 1 — Traduire « coordonnées opposées ».**
Le couple solution vérifie $y=-x$. En remplaçant dans les deux équations, on obtient $(m+1)x-2x=2$ et $3x-(m-2)x=6$, soit $(m-1)x=2$ et $(5-m)x=6$.

**Étape 2 — Éliminer $x$ et résoudre.**
Les seconds membres sont non nuls, donc $x \ne 0$ et $x=\frac{2}{m-1}=\frac{6}{5-m}$. En multipliant en croix : $2(5-m)=6(m-1)$, soit $10-2m=6m-6$, donc $16=8m$ et $m=2$.

**Étape 3 — Vérifier.**
Pour $m=2$, le système devient $3x+2y=2$ et $3x=6$, d'où $x=2$ et $y=-2$. Alors $D=3 \times 0-3 \times 2=-6 \ne 0$ : la solution est bien unique.

> **Conclusion.** La valeur cherchée est $m=\boxed{2}$.`,
  ],
  "2nde-droites-p8-s1": [
    r`**Étape 1 — Identifier les coefficients.**
Pour $3x-2y=4$ et $6x-4y=9$, on lit $a=3$, $b=-2$, $a'=6$, $b'=-4$.

**Étape 2 — Calculer le déterminant.**
$$D=ab'-a'b=3 \times (-4)-6 \times (-2)=-12+12=0.$$

**Étape 3 — Poursuivre la discussion.**
On calcule $D_x=4 \times (-4)-9 \times (-2)=-16+18=2$. Comme $D=0$ et $D_x \ne 0$, le système est incompatible. Le déterminant demandé est bien nul.

> **Conclusion.** Le déterminant du système est $\boxed{0}$.`,
    r`**Étape 1 — Calculer les trois déterminants.**
Pour $x-2y=1$ et $2x-4y=2$, on a $a=1$, $b=-2$, $c=1$ et $a'=2$, $b'=-4$, $c'=2$.
$$D=1 \times (-4)-2 \times (-2)=0,\quad D_x=1 \times (-4)-2 \times (-2)=0,\quad D_y=1 \times 2-2 \times 1=0.$$

**Étape 2 — Paramétrer les solutions.**
Les deux équations sont proportionnelles : il suffit de résoudre $x-2y=1$, soit $x=1+2y$. En posant $y=t$ avec $t \in \mathbb{R}$, on obtient $x=1+2t$.

**Étape 3 — Conclure et éliminer les autres propositions.**
L'ensemble des solutions est $\{(1+2t\,;\,t) \mid t \in \mathbb{R}\}$. A est faux car $(1\,;\,0)$ convient ; B échange les rôles de $x$ et $y$ ; C ne donne qu'un seul couple. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\{(1+2t\,;\,t) \mid t \in \mathbb{R}\}$ ».`,
    r`**Étape 1 — Rappeler le critère du cours.**
Lorsque $D=0$, les deux équations ne donnent pas un couple solution unique. Si $D_x \ne 0$ ou $D_y \ne 0$, le système est incompatible : il n'admet aucune solution.

**Étape 2 — Appliquer à l'énoncé.**
Ici $D=0$ et $D_x \ne 0$. La condition $D_x \ne 0$ suffit à elle seule à conclure que le système n'a aucune solution ; il n'est pas nécessaire de calculer $D_y$.

**Étape 3 — Conclure.**
L'affirmation correspond exactement au cas d'incompatibilité du cours : elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $2x-y=3$ et $4x-2y=5$, on a $a=2$, $b=-1$, $c=3$ et $a'=4$, $b'=-2$, $c'=5$. Donc $D=2 \times (-2)-4 \times (-1)=-4+4=0$.

**Étape 2 — Calculer $D_x$.**
$$D_x=cb'-c'b=3 \times (-2)-5 \times (-1)=-6+5=-1.$$

**Étape 3 — Conclure sur le nombre de solutions.**
On a $D=0$ et $D_x=-1 \ne 0$ : le système est incompatible. Il n'admet donc aucune solution.

> **Conclusion.** Le nombre de solutions est $\boxed{0}$.`,
    r`**Étape 1 — Tester A et B.**
A : $2x+y=3$ et $4x+2y=5$ donnent $D=2 \times 2-4 \times 1=0$ et $D_x=3 \times 2-5 \times 1=1 \ne 0$ : aucune solution.
B : $3x-y=2$ et $6x-2y=4$ donnent $D=3 \times (-2)-6 \times (-1)=0$, $D_x=2 \times (-2)-4 \times (-1)=0$ et $D_y=3 \times 4-6 \times 2=0$ : infinité de solutions.

**Étape 2 — Tester C.**
C : $x+2y=1$ et $3x+6y=4$ donnent $D=1 \times 6-3 \times 2=0$ et $D_x=1 \times 6-4 \times 2=-2 \ne 0$ : aucune solution.

**Étape 3 — Tester D et conclure.**
D : $2x-3y=1$ et $x+3y=2$ donnent $D=2 \times 3-1 \times (-3)=9 \ne 0$ : unique solution. Seul B a une infinité de solutions.

> **Conclusion.** La bonne réponse est la proposition B : « $3x-y=2$ et $6x-2y=4$ ».`,
    r`**Étape 1 — Écrire le déterminant en fonction de $m$.**
Pour $x+2y=3$ et $3x+my=4$, on a $a=1$, $b=2$, $a'=3$, $b'=m$. Donc $D=1 \times m-3 \times 2=m-6$.

**Étape 2 — Chercher $D=0$.**
$m-6=0$ donne $m=6$. Pour cette valeur, le système devient $x+2y=3$ et $3x+6y=4$.

**Étape 3 — Vérifier l'incompatibilité.**
On a $D=0$. De plus $D_x=3 \times 6-4 \times 2=18-8=10 \ne 0$. Le système est donc bien incompatible pour $m=6$.

> **Conclusion.** La valeur cherchée est $m=\boxed{6}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $2x-3y=1$ et $4x-6y=2$, on lit $a=2$, $b=-3$, $c=1$ et $a'=4$, $b'=-6$, $c'=2$.
$$D=2 \times (-6)-4 \times (-3)=-12+12=0.$$

**Étape 2 — Calculer $D_x$ et $D_y$.**
$D_x=1 \times (-6)-2 \times (-3)=-6+6=0$ et $D_y=2 \times 2-4 \times 1=4-4=0$.

**Étape 3 — Conclure et éliminer.**
On a $D=D_x=D_y=0$ : les équations sont proportionnelles et le système admet une infinité de solutions. A, B et D sont donc exclues ; la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Une infinité de couples solutions ».`,
    r`**Étape 1 — Rappeler le cas d'indétermination.**
Lorsque $D=D_x=D_y=0$, les deux équations sont proportionnelles : elles décrivent la même droite et tout couple vérifiant l'une vérifie l'autre.

**Étape 2 — Interpréter.**
Il y a alors une infinité de couples solutions : on peut paramétrer l'une des coordonnées par un réel $t$ et exprimer l'autre en fonction de $t$.

**Étape 3 — Conclure.**
L'affirmation énonce exactement ce cas du cours : elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire le déterminant en fonction de $m$.**
Pour $2x+3y=5$ et $4x+my=10$, on lit $a=2$, $b=3$, $c=5$ et $a'=4$, $b'=m$, $c'=10$. Donc $D=2m-4 \times 3=2m-12$.

**Étape 2 — Imposer $D=0$.**
$2m-12=0$ donne $2m=12$, soit $m=6$. Le système devient alors $2x+3y=5$ et $4x+6y=10$ : la seconde équation est le double de la première.

**Étape 3 — Vérifier.**
Pour $m=6$, on a aussi $D_x=5 \times 6-10 \times 3=30-30=0$ et $D_y=2 \times 10-4 \times 5=20-20=0$. L'infinité des solutions est confirmée.

> **Conclusion.** La valeur cherchée est $m=\boxed{6}$.`,
    r`**Étape 1 — Étudier A et B.**
A : $x+2y=1$ et $2x+4y=5$. On a $D=0$ et $D_x=1 \times 4-5 \times 2=4-10=-6 \ne 0$ : A est incompatible.
B : $3x-y=4$ et $6x-2y=8$. On a $D=0$, $D_x=4 \times (-2)-8 \times (-1)=0$ et $D_y=3 \times 8-6 \times 4=0$ : B a une infinité de solutions.

**Étape 2 — Étudier C.**
C : $2x+3y=5$ et $4x+6y=7$. On a $D=0$ et $D_x=5 \times 6-7 \times 3=30-21=9 \ne 0$ : C est incompatible.

**Étape 3 — Étudier D et conclure.**
D : $x-2y=3$ et $3x+y=1$. On a $D=1 \times 1-3 \times (-2)=1+6=7 \ne 0$ : D a une unique solution. Les systèmes incompatibles sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x+2y=1$ et $2x+4y=5$ » et la proposition C : « $2x+3y=5$ et $4x+6y=7$ ».`,
    r`**Étape 1 — Calculer $D$, $D_x$ et $D_y$ en fonction de $k$.**
Pour $3x-2y=1$ et $6x-4y=k$, on a $a=3$, $b=-2$, $c=1$ et $a'=6$, $b'=-4$, $c'=k$.
$$D=3 \times (-4)-6 \times (-2)=0,\quad D_x=1 \times (-4)-k \times (-2)=2k-4,\quad D_y=3k-6 \times 1=3k-6.$$

**Étape 2 — Imposer $D_x=D_y=0$.**
$D_x=0$ donne $2k-4=0$, donc $k=2$. Alors $D_y=3 \times 2-6=0$. Les trois déterminants sont donc nuls pour $k=2$.

**Étape 3 — Vérifier.**
Pour $k=2$, le système est $3x-2y=1$ et $6x-4y=2$ ; la seconde équation est le double de la première. Il admet bien une infinité de solutions.

> **Conclusion.** La valeur cherchée est $k=\boxed{2}$.`,
    r`**Étape 1 — Appliquer le critère du cours.**
Lorsque $D=0$, le système n'a pas de solution unique. Si $D_x \ne 0$ ou $D_y \ne 0$, il est incompatible : il n'admet aucune solution.

**Étape 2 — Utiliser l'information donnée.**
Ici $D=0$ et $D_x=3 \ne 0$. La seule condition $D_x \ne 0$ suffit à conclure à l'incompatibilité ; il est inutile de calculer $D_y$.

**Étape 3 — Éliminer les autres propositions.**
A et C sont exclues par $D=0$ (pas de solution unique ni d'infinité). D est fausse car $D_x$ suffit. La proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Le système n'a aucune solution. ».`,
    r`**Étape 1 — Rappeler le critère complet.**
Pour $D=0$, le système a une infinité de solutions si et seulement si $D_x=0$ et $D_y=0$. Si l'un des deux est non nul, le système est incompatible.

**Étape 2 — Chercher un contre-exemple.**
Prenons les équations $x=1$ et $x=2$. On a $a=1$, $b=0$, $c=1$ et $a'=1$, $b'=0$, $c'=2$. Ainsi $D=1 \times 0-1 \times 0=0$ et $D_x=1 \times 0-2 \times 0=0$.

**Étape 3 — Conclure.**
Mais $D_y=1 \times 2-1 \times 1=1 \ne 0$, donc le système est incompatible. L'affirmation est fausse : il faut aussi vérifier $D_y=0$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier que le système est indéterminé.**
Pour $3x+y=5$ et $6x+2y=10$, on a $D=3 \times 2-6 \times 1=0$, $D_x=5 \times 2-10 \times 1=0$ et $D_y=3 \times 10-6 \times 5=0$. La seconde équation est le double de la première : il y a une infinité de solutions.

**Étape 2 — Exprimer $y$ en fonction de $x$.**
L'équation $3x+y=5$ donne $y=5-3x$. Toutes les solutions sont donc les couples $(x\,;\,5-3x)$ avec $x \in \mathbb{R}$.

**Étape 3 — Calculer pour $x=4$.**
On remplace : $y=5-3 \times 4=5-12=-7$. Vérification : $3 \times 4+(-7)=5$ et $6 \times 4+2 \times (-7)=10$.

> **Conclusion.** La valeur cherchée est $y=\boxed{-7}$.`,
    r`**Étape 1 — Étudier A et B.**
A : $2x-y=3$ et $6x-3y=9$. La seconde équation vaut trois fois la première, donc $D=D_x=D_y=0$ : infinité de solutions.
B : $x+2y=4$ et $2x+4y=8$. La seconde équation est le double de la première : infinité de solutions.

**Étape 2 — Étudier C.**
C : $3x+2y=1$ et $6x+4y=5$. On a $D=0$ et $D_x=1 \times 4-5 \times 2=4-10=-6 \ne 0$ : aucune solution.

**Étape 3 — Étudier D et conclure.**
D : $4x-y=2$ et $8x-2y=4$. La seconde équation est le double de la première : infinité de solutions. Les systèmes qui conviennent sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x-y=3$ et $6x-3y=9$ », la proposition B : « $x+2y=4$ et $2x+4y=8$ » et la proposition D : « $4x-y=2$ et $8x-2y=4$ ».`,
    r`**Étape 1 — Calculer le déterminant en fonction de $m$.**
Pour $2x+my=3$ et $mx+8y=6$, on lit $a=2$, $b=m$, $a'=m$, $b'=8$. Donc $D=2 \times 8-m \times m=16-m^2$.

**Étape 2 — Résoudre $D=0$.**
$16-m^2=0 \iff m^2=16 \iff m=4$ ou $m=-4$. Il faut ensuite tester la compatibilité pour chacune de ces valeurs.

**Étape 3 — Tester les deux valeurs.**
Pour $m=4$, le système est $2x+4y=3$ et $4x+8y=6$ : la seconde équation est le double de la première, donc il y a une infinité de solutions, pas incompatibilité. Pour $m=-4$, le système est $2x-4y=3$ et $-4x+8y=6$ ; on a $D=0$ et $D_x=3 \times 8-6 \times (-4)=24+24=48 \ne 0$, donc il est incompatible. La seule valeur qui convient est $m=-4$.

> **Conclusion.** La valeur cherchée est $m=\boxed{-4}$.`,
    r`**Étape 1 — Calculer le déterminant en fonction de $m$.**
Pour $(m-2)x+2y=1$ et $2x+(m-2)y=1$, on a $a=m-2$, $b=2$, $a'=2$, $b'=m-2$. Donc
$$D=(m-2)^2-4=m^2-4m=m(m-4).$$

**Étape 2 — Résoudre $D=0$.**
$m(m-4)=0$ donne $m=0$ ou $m=4$. Pour une infinité de solutions, il faut en plus que $D_x$ et $D_y$ soient nuls.

**Étape 3 — Tester chaque valeur.**
Pour $m=4$, les deux équations deviennent $2x+2y=1$ : elles sont identiques, donc il y a une infinité de solutions. Pour $m=0$, le système est $-2x+2y=1$ et $2x-2y=1$ ; en additionnant, on obtient $0=2$, impossible : aucune solution. Seule la valeur $m=4$ convient, soit la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $m=4$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $x=1$ et $x=2$, on a $a=1$, $b=0$, $c=1$ et $a'=1$, $b'=0$, $c'=2$.

**Étape 2 — Calculer les trois déterminants.**
$$D=1 \times 0-1 \times 0=0,\qquad D_x=1 \times 0-2 \times 0=0,\qquad D_y=1 \times 2-1 \times 1=1.$$
On a bien $D=0$, $D_x=0$ et $D_y=1 \ne 0$.

**Étape 3 — Conclure.**
Comme $D=0$ et $D_y \ne 0$, le système est incompatible : aucune valeur de $x$ ne peut être à la fois égale à $1$ et à $2$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le déterminant en fonction de $m$.**
Pour $(m-3)x+4y=1$ et $4x+(m+3)y=3$, on a $a=m-3$, $b=4$, $a'=4$, $b'=m+3$. Donc
$$D=(m-3)(m+3)-16=m^2-9-16=m^2-25=(m-5)(m+5).$$

**Étape 2 — Tester les valeurs proposées.**
En $m=0$, $D=-25 \ne 0$ : le système a une unique solution. En $m=9$, $D=81-25=56 \ne 0$ : unique solution aussi. En $m=-5$ et en $m=5$, on a $D=0$.

**Étape 3 — Vérifier l'incompatibilité pour $m=-5$ et $m=5$.**
On calcule $D_x=1 \times (m+3)-3 \times 4=m-9$. Pour $m=-5$, $D_x=-14 \ne 0$ ; pour $m=5$, $D_x=-4 \ne 0$. Dans les deux cas, $D=0$ et $D_x \ne 0$ : le système est incompatible. Les valeurs qui conviennent sont $-5$ et $5$, soit les propositions B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $-5$ » et la proposition C : « $5$ ».`,
    r`**Étape 1 — Traduire l'infinité de solutions.**
Pour $ax+2y=3$ et $4x+by=6$, l'infinité de solutions impose $D=D_x=D_y=0$ : les deux équations sont proportionnelles. La seconde s'obtient en multipliant la première par un réel $k$.

**Étape 2 — Déterminer $k$, puis $a$ et $b$.**
Les seconds membres donnent $6=k \times 3$, donc $k=2$. En identifiant les coefficients de $x$ et de $y$ : $4=k a=2a$, donc $a=2$ ; et $b=k \times 2=2 \times 2=4$.

**Étape 3 — Calculer la somme et vérifier.**
Ainsi $a+b=2+4=6$. Vérification : le système devient $2x+2y=3$ et $4x+4y=6$, dont la seconde équation est le double de la première : il admet bien une infinité de solutions.

> **Conclusion.** La valeur cherchée est $a+b=\boxed{6}$.`,
  ],
  "2nde-droites-p8-s2": [
    r`**Étape 1 — Écrire le système associé.**
Les équations $2x-3y+1=0$ et $4x-6y+5=0$ équivalent à $2x-3y=-1$ et $4x-6y=-5$.

**Étape 2 — Calculer $D$ et $D_x$.**
$$D=2 \times (-6)-4 \times (-3)=-12+12=0.$$
Puis $D_x=(-1) \times (-6)-(-5) \times (-3)=6-15=-9 \ne 0$.

**Étape 3 — Interpréter géométriquement.**
Comme $D=0$ et $D_x \ne 0$, le système est incompatible : les droites sont strictement parallèles et n'ont aucun point d'intersection. Le nombre de points d'intersection est donc $0$.

> **Conclusion.** Le nombre de points d'intersection est $\boxed{0}$.`,
    r`**Étape 1 — Relier $D$ aux vecteurs directeurs.**
Pour deux droites d'équations $ax+by=c$ et $a'x+b'y=c'$, on a $D=ab'-a'b=0$ si et seulement si les vecteurs directeurs des deux droites sont colinéaires.

**Étape 2 — Préciser les deux sous-cas.**
Les droites sont alors parallèles : soit strictement parallèles (si $D_x \ne 0$ ou $D_y \ne 0$), soit confondues (si $D=D_x=D_y=0$). Dans les deux cas, elles sont parallèles.

**Étape 3 — Éliminer les autres propositions.**
A, sécantes, correspond à $D \ne 0$. C, perpendiculaires, n'est pas la traduction de $D=0$. D, confondues, n'est qu'un des deux sous-cas. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Les droites sont parallèles (strictement ou confondues). ».`,
    r`**Étape 1 — Interpréter $D \ne 0$.**
Pour les droites d'équations $ax+by=c$ et $a'x+b'y=c'$, la condition $D \ne 0$ signifie que leurs vecteurs directeurs ne sont pas colinéaires : les droites ne sont pas parallèles.

**Étape 2 — Conclure sur l'intersection.**
Deux droites non parallèles du plan sont sécantes et se coupent en un unique point. Le système associé admet donc un unique couple solution, qui correspond aux coordonnées de ce point d'intersection.

**Étape 3 — Vérifier.**
Cette situation est exactement le cas $D \ne 0$ de l'interprétation géométrique du cours : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le déterminant et $D_x$.**
Pour $x+y=4$ et $x-y=2$, on a $a=1$, $b=1$, $c=4$ et $a'=1$, $b'=-1$, $c'=2$. Donc $D=1 \times (-1)-1 \times 1=-2$ et $D_x=4 \times (-1)-2 \times 1=-6$.

**Étape 2 — Appliquer les formules de Cramer.**
$x=\frac{D_x}{D}=\frac{-6}{-2}=3$. On peut calculer $D_y=1 \times 2-1 \times 4=-2$, d'où $y=\frac{-2}{-2}=1$.

**Étape 3 — Vérifier.**
Le point d'intersection est $(3\,;\,1)$ : $3+1=4$ et $3-1=2$. Son abscisse est bien $3$.

> **Conclusion.** L'abscisse du point d'intersection est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser le critère géométrique.**
$D=0$ signifie que les vecteurs directeurs des deux droites sont colinéaires : les droites sont parallèles, soit strictement parallèles, soit confondues.

**Étape 2 — Utiliser $D_x \ne 0$.**
Si les droites étaient confondues, on aurait $D=D_x=D_y=0$. Or $D_x \ne 0$, donc les droites ne sont pas confondues : elles sont strictement parallèles et n'ont aucun point d'intersection.

**Étape 3 — Éliminer les autres propositions.**
A, sécantes, est exclu par $D=0$. B, confondues, est exclu par $D_x \ne 0$. D, perpendiculaires, ne correspond pas au cas. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « strictement parallèles ».`,
    r`**Étape 1 — Écrire la condition de parallélisme.**
Les droites d'équations $2x+my=1$ et $4x+3y=5$ sont parallèles si et seulement si leur déterminant est nul :
$$D=2 \times 3-4 \times m=6-4m=0.$$

**Étape 2 — Résoudre.**
$6-4m=0$ équivaut à $4m=6$, donc $m=\frac{6}{4}=\frac{3}{2}=1.5$.

**Étape 3 — Vérifier le parallélisme.**
Pour $m=1.5$, le système est $2x+1.5y=1$ et $4x+3y=5$. On a $D=0$ et $D_x=1 \times 3-5 \times 1.5=3-7.5=-4.5 \ne 0$ : les droites sont strictement parallèles. La valeur convient.

> **Conclusion.** La valeur cherchée est $m=\boxed{1.5}$.`,
    r`**Étape 1 — Écrire le système associé.**
Les équations $2x-3y+1=0$ et $4x-6y+3=0$ équivalent à $2x-3y=-1$ et $4x-6y=-3$.

**Étape 2 — Calculer $D$ et $D_x$.**
$$D=2 \times (-6)-4 \times (-3)=-12+12=0.$$
Puis $D_x=(-1) \times (-6)-(-3) \times (-3)=6-9=-3 \ne 0$.

**Étape 3 — Conclure et éliminer les autres propositions.**
$D=0$ indique que les droites sont parallèles ; $D_x \ne 0$ indique qu'elles ne sont pas confondues. Elles sont donc strictement parallèles. A, sécantes, et B, confondues, sont exclues ; C, perpendiculaires, aussi. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « strictement parallèles ».`,
    r`**Étape 1 — Rappeler le cas $D=D_x=D_y=0$.**
Lorsque les trois déterminants $D$, $D_x$ et $D_y$ sont nuls, les deux équations du système sont proportionnelles : elles décrivent la même droite.

**Étape 2 — Interpréter géométriquement.**
Les deux droites sont donc confondues : elles ont tous leurs points en commun, soit une infinité de points d'intersection.

**Étape 3 — Conclure.**
L'affirmation correspond exactement à cette interprétation géométrique du cours : elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître des équations proportionnelles.**
L'équation $2x-4y+6=0$ est le double de $x-2y+3=0$ : les deux droites sont confondues. Leur droite commune a pour équation $x-2y+3=0$.

**Étape 2 — Remplacer $x$ par $5$.**
Le point de cette droite d'abscisse $5$ vérifie $5-2y+3=0$, soit $8-2y=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $2y=8$, donc $y=4$. Vérification dans la seconde équation : $2 \times 5-4 \times 4+6=10-16+6=0$. Le point $(5\,;\,4)$ appartient bien à la droite commune.

> **Conclusion.** L'ordonnée cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Analyser A et B.**
A : si $D \ne 0$, les vecteurs directeurs ne sont pas colinéaires, donc les droites sont sécantes en un unique point. Vrai, A convient.
B : si $D=0$ et $D_x \ne 0$, le système est incompatible : les droites sont strictement parallèles, pas confondues. Faux.

**Étape 2 — Analyser C.**
C : si $D=D_x=D_y=0$, les équations sont proportionnelles et les droites sont confondues. Vrai, C convient.

**Étape 3 — Analyser D et conclure.**
D : $D=0$ inclut le cas des droites confondues, qui ont une infinité de points d'intersection. Affirmer qu'elles n'ont aucun point d'intersection est donc faux. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $D \ne 0$, les deux droites sont sécantes en un unique point. » et la proposition C : « Si $D=D_x=D_y=0$, les deux droites sont confondues. ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $(m+1)x+2y-3=0$ et $4x+(m-1)y+1=0$, on lit $a=m+1$, $b=2$, $a'=4$, $b'=m-1$. Donc
$$D=(m+1)(m-1)-4 \times 2=m^2-1-8=m^2-9.$$

**Étape 2 — Résoudre $D=0$.**
$m^2-9=0$ équivaut à $m=3$ ou $m=-3$. Pour ces deux valeurs, les vecteurs directeurs sont colinéaires, donc les droites sont parallèles.

**Étape 3 — Choisir la plus grande valeur.**
La plus grande des deux valeurs est $3$. Vérification : pour $m=3$, les droites ont pour équations $4x+2y-3=0$ et $4x+2y+1=0$ ; elles sont strictement parallèles.

> **Conclusion.** La valeur cherchée est $m=\boxed{3}$.`,
    r`**Étape 1 — Calculer le déterminant en fonction de $m$.**
Pour $(m+1)x+2y-3=0$ et $4x+4y-6=0$, on a $a=m+1$, $b=2$, $a'=4$, $b'=4$. Donc
$$D=(m+1) \times 4-4 \times 2=4m+4-8=4m-4.$$

**Étape 2 — Imposer $D=0$.**
$4m-4=0$ donne $m=1$. Pour cette valeur, la première équation devient $2x+2y-3=0$.

**Étape 3 — Vérifier la confusion.**
La seconde équation est $4x+4y-6=0$, soit $2(2x+2y-3)=0$ : elle est proportionnelle à la première. Les droites sont donc confondues. Les valeurs $m=2$, $m=-1$ et $m=0$ ne donnent pas $D=0$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m=1$ ».`,
    r`**Étape 1 — Rappeler les deux sous-cas de $D=0$.**
Quand $D=0$, les droites sont parallèles. Si $D_x \ne 0$ ou $D_y \ne 0$, elles sont strictement parallèles (système incompatible). Si $D=D_x=D_y=0$, elles sont confondues (infinité de solutions).

**Étape 2 — Chercher un contre-exemple.**
Prenons les équations $x+y=1$ et $2x+2y=2$. La seconde est le double de la première : on a $D=0$, $D_x=0$ et $D_y=0$. Ainsi $D_x \ne 0$ ou $D_y \ne 0$ est faux.

**Étape 3 — Conclure.**
L'affirmation qui impose $D_x \ne 0$ ou $D_y \ne 0$ dès que $D=0$ est donc fausse : le cas des droites confondues est possible.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la condition $D=0$.**
Pour les droites d'équations $3x-2y+4=0$ et $6x+my-1=0$, on a $a=3$, $b=-2$, $a'=6$, $b'=m$. Donc
$$D=3 \times m-6 \times (-2)=3m+12.$$

**Étape 2 — Résoudre.**
$3m+12=0$ équivaut à $3m=-12$, donc $m=-4$. Les droites ont alors pour équations $3x-2y+4=0$ et $6x-4y-1=0$.

**Étape 3 — Vérifier le parallélisme strict.**
En multipliant la première équation par $2$, on obtient $6x-4y+8=0$, qui diffère de $6x-4y-1=0$ par la constante. Les droites ne sont pas confondues : elles sont strictement parallèles.

> **Conclusion.** La valeur cherchée est $m=\boxed{-4}$.`,
    r`**Étape 1 — Tester A et B.**
A : $2x-y=3$ et $6x-3y=9$. La seconde équation est $3$ fois la première : les équations sont proportionnelles, donc les droites sont confondues. A convient.
B : $x+3y=4$ et $3x+9y=12$. La seconde équation est $3$ fois la première : les droites sont confondues. B convient.

**Étape 2 — Tester C.**
C : $4x+2y=1$ et $2x+y=3$. On a $D=4 \times 1-2 \times 2=0$. En multipliant la seconde par $2$, on obtient $4x+2y=6$, différent de $4x+2y=1$ : les droites sont strictement parallèles, pas confondues. C ne convient pas.

**Étape 3 — Tester D et conclure.**
D : $5x-2y=7$ et $10x-4y=14$. La seconde est $2$ fois la première : les droites sont confondues. D convient. Les systèmes confondus sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x-y=3$ et $6x-3y=9$ », la proposition B : « $x+3y=4$ et $3x+9y=12$ » et la proposition D : « $5x-2y=7$ et $10x-4y=14$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $mx+2y-4=0$ et $8x+my-8=0$, on lit $a=m$, $b=2$, $a'=8$, $b'=m$. Donc $D=m \times m-8 \times 2=m^2-16$.

**Étape 2 — Résoudre $D=0$.**
$m^2-16=0$ équivaut à $m=4$ ou $m=-4$. Le parallélisme est assuré pour ces deux valeurs, mais il faut distinguer strictement parallèles et confondues.

**Étape 3 — Tester les deux valeurs.**
Pour $m=4$ : $4x+2y-4=0$ et $8x+4y-8=0=2(4x+2y-4)$ : les droites sont confondues, donc exclues. Pour $m=-4$ : $-4x+2y-4=0$ et $8x-4y-8=0$. En multipliant la première par $-2$, on obtient $8x-4y+8=0$, différent de $8x-4y-8=0$ : les droites sont strictement parallèles. La valeur cherchée est $m=-4$.

> **Conclusion.** La valeur cherchée est $m=\boxed{-4}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $(m-2)x+3y-3=0$ et $7x+(m+2)y-7=0$, on a $a=m-2$, $b=3$, $a'=7$, $b'=m+2$. Donc
$$D=(m-2)(m+2)-3 \times 7=m^2-4-21=m^2-25.$$

**Étape 2 — Résoudre $D=0$.**
$m^2-25=0$ donne $m=5$ ou $m=-5$. Pour des droites confondues, il faut en plus que les coefficients et les constantes soient proportionnels.

**Étape 3 — Tester chaque valeur.**
Pour $m=5$ : $3x+3y-3=0$ et $7x+7y-7=0$, qui donnent toutes deux $x+y-1=0$ : les droites sont confondues. Pour $m=-5$ : $-7x+3y-3=0$ et $7x-3y-7=0$. En multipliant la première par $-1$, on obtient $7x-3y+3=0$, différent de $7x-3y-7=0$ : les droites sont strictement parallèles. Seule la valeur $m=5$ convient, soit la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $m=5$ ».`,
    r`**Étape 1 — Interpréter $D=0$.**
$D=0$ signifie que les droites sont parallèles. Deux sous-cas sont possibles : strictement parallèles (aucun point d'intersection, système incompatible) ou confondues (une infinité de points d'intersection, système indéterminé).

**Étape 2 — Chercher un contre-exemple.**
Les droites d'équations $x+y=1$ et $2x+2y=2$ sont confondues : on a $D=0$, $D_x=0$ et $D_y=0$. Pourtant, elles ont tous leurs points en commun, donc une infinité de points d'intersection.

**Étape 3 — Conclure.**
Affirmer que $D=0$ implique l'absence de point d'intersection est donc faux : cela n'est vrai que dans le cas strictement parallèle.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Tester A et B.**
A : $x+y=1$ et $2x+2y=2$. La seconde est le double de la première : les droites sont confondues, donc pas strictement parallèles. A ne convient pas.
B : $x-2y=1$ et $2x-4y=5$. On a $D=1 \times (-4)-2 \times (-2)=0$ et $D_x=1 \times (-4)-5 \times (-2)=-4+10=6 \ne 0$ : les droites sont strictement parallèles. B convient.

**Étape 2 — Tester C.**
C : $3x+y=2$ et $6x+2y=7$. On a $D=3 \times 2-6 \times 1=0$ et $D_x=2 \times 2-7 \times 1=4-7=-3 \ne 0$ : les droites sont strictement parallèles. C convient.

**Étape 3 — Tester D et conclure.**
D : $2x-3y=4$ et $4x-6y=8$. La seconde est le double de la première : les droites sont confondues. D ne convient pas. Les systèmes strictement parallèles sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x-2y=1$ et $2x-4y=5$ » et la proposition C : « $3x+y=2$ et $6x+2y=7$ ».`,
    r`**Étape 1 — Déterminer le point d'intersection $I$.**
On résout le système formé par $2x-y+3=0$ et $x+3y-2=0$. La première équation donne $y=2x+3$. En reportant dans la seconde : $x+3(2x+3)-2=0$, soit $7x+7=0$, donc $x=-1$ et $y=2 \times (-1)+3=1$. Ainsi $I(-1\,;\,1)$.

**Étape 2 — Écrire que $I$ appartient à la troisième droite.**
La droite d'équation $mx+2y-3=0$ passe par $I(-1\,;\,1)$ si et seulement si $m \times (-1)+2 \times 1-3=0$, soit $-m-1=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $m=-1$. Vérification : pour $m=-1$, l'équation est $-x+2y-3=0$ et en $I(-1\,;\,1)$ : $1+2-3=0$. Le point $I$ appartient bien à cette droite.

> **Conclusion.** La valeur cherchée est $m=\boxed{-1}$.`,
  ],
  "2nde-droites-p9-s0": [
    r`**Étape 1 — Rappeler la forme d'une droite verticale.**
Une droite verticale est formée des points de même abscisse : son équation est $x=k$, où $k$ est une constante.

**Étape 2 — Lire l'abscisse du point.**
Le point $A(3\,;\,-1)$ a pour abscisse $3$, donc la droite verticale qui passe par $A$ a pour équation $x=3$.

**Étape 3 — Éliminer les autres propositions.**
$y=-1$ est la droite horizontale passant par $A$, $y=3x-1$ est une droite oblique, et $x=-1$ passe par le point d'abscisse $-1$. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=3$ ».`,
    r`**Étape 1 — Reconnaître une droite horizontale.**
La droite d'équation $y=4$ est l'ensemble des points dont l'ordonnée vaut $4$. Elle est parallèle à l'axe des abscisses.

**Étape 2 — Calculer le coefficient directeur.**
Pour deux points quelconques de cette droite, $y_B-y_A=4-4=0$, tandis que $x_B-x_A\neq 0$. Le quotient $\dfrac{y_B-y_A}{x_B-x_A}$ vaut donc $0$.

**Étape 3 — Conclure.**
Une droite horizontale a bien un coefficient directeur, égal à $0$. Seule une droite verticale n'en possède pas.

> **Conclusion.** Le coefficient directeur est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la définition du coefficient directeur.**
Pour deux points distincts $A$ et $B$ d'une droite non verticale, le coefficient directeur est $m=\dfrac{y_B-y_A}{x_B-x_A}$. Le dénominateur doit être non nul.

**Étape 2 — Appliquer à la droite $x=5$.**
Tous les points de cette droite ont la même abscisse $5$. Pour deux tels points, $x_B-x_A=5-5=0$, et la division par $0$ n'a pas de sens.

**Étape 3 — Interpréter géométriquement.**
La droite $x=5$ est verticale : elle ne peut pas s'écrire sous la forme $y=mx+p$. On ne peut donc pas lui attribuer un coefficient directeur.

> **Conclusion.** La réponse est « non » : la droite $x=5$ n'a pas de coefficient directeur.`,
    r`**Étape 1 — Tester A et B.**
A : $x=2$ est l'ensemble des points d'abscisse $2$, c'est une droite verticale : A convient. B : $y=3$ est l'ensemble des points d'ordonnée $3$, c'est une droite horizontale : B ne convient pas.

**Étape 2 — Tester C.**
C : $2x-4=0 \iff 2x=4 \iff x=2$. C'est encore l'équation d'une droite verticale : C convient.

**Étape 3 — Tester D.**
D : $y=2x+1$ est l'équation réduite d'une droite de coefficient directeur $2$, donc oblique : D ne convient pas. Les équations qui décrivent une droite verticale sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=2$ » et la proposition C : « $2x-4=0$ ».`,
    r`**Étape 1 — Appliquer la formule du coefficient directeur.**
Pour $A(1\,;\,2)$ et $B(3\,;\,8)$, on calcule les différences dans le même ordre : $m=\dfrac{y_B-y_A}{x_B-x_A}$.

**Étape 2 — Calculer.**
$m=\dfrac{8-2}{3-1}=\dfrac{6}{2}=3$.

**Étape 3 — Vérifier l'ordre des différences.**
En prenant $A$ puis $B$ au dénominateur et $B$ puis $A$ au numérateur, on obtiendrait $\dfrac{2-8}{3-1}=-3$, qui est l'opposé de la pente et non la pente. Le coefficient directeur est bien $3$.

> **Conclusion.** Le coefficient directeur est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la règle des vecteurs.**
Pour une droite d'équation $ax+by+c=0$, un vecteur normal est $(a\,;\,b)$ et un vecteur directeur est $(-b\,;\,a)$.

**Étape 2 — Appliquer à $2x-3y+1=0$.**
Ici $a=2$ et $b=-3$. Un vecteur normal est donc $(a\,;\,b)=(2\,;\,-3)$, et un vecteur directeur est $(-b\,;\,a)=(3\,;\,2)$.

**Étape 3 — Éliminer les autres propositions.**
A est directeur et non normal ; C est l'opposé d'un directeur mais n'est pas normal ; D n'est ni l'un ni l'autre. Seule B donne un vecteur normal.

> **Conclusion.** La bonne réponse est la proposition B : « $(2\,;\,-3)$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Le coefficient directeur de la droite passant par $A(2\,;\,5)$ et $B(4\,;\,1)$ est $m=\dfrac{y_B-y_A}{x_B-x_A}$.

**Étape 2 — Calculer.**
$m=\dfrac{1-5}{4-2}=\dfrac{-4}{2}=-2$.

**Étape 3 — Vérifier l'ordre des différences.**
Si l'on inversait l'ordre en haut seulement, on trouverait $\dfrac{5-1}{4-2}=2$, l'opposé du résultat. En respectant le même ordre pour les deux différences, on obtient bien $-2$.

> **Conclusion.** Le coefficient directeur est $\boxed{-2}$.`,
    r`**Étape 1 — Rappeler le critère d'orthogonalité.**
Deux droites non verticales de coefficients directeurs $m$ et $m'$ sont perpendiculaires si et seulement si $mm'=-1$.

**Étape 2 — Appliquer aux deux droites.**
Ici $m=2$ et $m'=-\dfrac{1}{2}$. Le produit vaut $mm'=2\times\left(-\dfrac{1}{2}\right)=-1$.

**Étape 3 — Conclure.**
La condition $mm'=-1$ est vérifiée : les deux droites sont perpendiculaires. Il ne faut pas confondre cette condition avec celle du parallélisme, qui est $m=m'$.

> **Conclusion.** La réponse est « oui » : les droites $y=2x+1$ et $y=-\dfrac{1}{2}x+3$ sont perpendiculaires.`,
    r`**Étape 1 — Déterminer un vecteur directeur de référence.**
Pour $2x-3y+1=0$, on a $a=2$ et $b=-3$. Un vecteur directeur est $(-b\,;\,a)=(3\,;\,2)$.

**Étape 2 — Reconnaître les vecteurs colinéaires.**
A est exactement $(3\,;\,2)$ : A convient. B est $(-3\,;\,-2)=-1\times(3\,;\,2)$ : il est colinéaire, donc également directeur : B convient.

**Étape 3 — Écarter les autres.**
C est $(2\,;\,-3)=(a\,;\,b)$, c'est un vecteur normal et non directeur. D, $(3\,;\,1)$, n'est pas colinéaire à $(3\,;\,2)$ car $3\times 1-2\times 3=-3\neq 0$. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(3\,;\,2)$ » et la proposition B : « $(-3\,;\,-2)$ ».`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Avec $A(0\,;\,1)$ et $B(2\,;\,5)$, on a $m=\dfrac{5-1}{2-0}=\dfrac{4}{2}=2$.

**Étape 2 — Déterminer l'ordonnée à l'origine.**
L'équation est de la forme $y=2x+p$. Le point $A(0\,;\,1)$ appartient à la droite, donc $1=2\times 0+p$, soit $p=1$.

**Étape 3 — Vérifier avec $B$.**
Pour $x=2$, $y=2\times 2+1=5$ : le point $B$ vérifie bien l'équation. L'équation réduite est donc $y=2x+1$.

> **Conclusion.** L'équation est $y=\boxed{2*x+1}$.`,
    r`**Étape 1 — Repérer le cas particulier.**
Les points $A(2\,;\,-1)$ et $B(2\,;\,5)$ ont la même abscisse $2$. La formule du coefficient directeur conduit à une division par $x_B-x_A=2-2=0$ : elle ne s'applique pas.

**Étape 2 — Identifier la droite.**
Tous les points de la droite ont pour abscisse $2$ : c'est donc la droite verticale d'équation $x=2$. Elle n'a pas de coefficient directeur.

**Étape 3 — Éliminer les autres propositions.**
$y=2$ est horizontale, $y=2x-1$ est oblique et ne passe pas par $B$, $x=-1$ passe par des points d'abscisse $-1$. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=2$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour le système $\begin{cases} 2x+3y=7 \\ 4x-y=5 \end{cases}$, on a $a=2$, $b=3$, $a'=4$ et $b'=-1$.

**Étape 2 — Appliquer la formule du déterminant.**
$D=ab'-a'b=2\times(-1)-4\times 3=-2-12=-14$.

**Étape 3 — Contrôler le signe.**
Le premier produit vaut $-2$ et le second vaut $12$ ; en soustrayant, on obtient bien $-14$. Comme $D\neq 0$, le système admet une unique solution.

> **Conclusion.** Le déterminant vaut $\boxed{-14}$.`,
    r`**Étape 1 — Comparer les coefficients.**
Les droites $2x-y+1=0$ et $-4x+2y-2=0$ ont des coefficients $(2\,;\,-1)$ et $(-4\,;\,2)$. On remarque $(-4\,;\,2)=-2\times(2\,;\,-1)$ : les vecteurs normaux sont colinéaires, donc les droites sont parallèles.

**Étape 2 — Vérifier le terme constant.**
Le triplet complet de la seconde équation est $(-4\,;\,2\,;\,-2)$, et $-2\times(2\,;\,-1\,;\,1)=(-4\,;\,2\,;\,-2)$. Les deux triplets sont proportionnels : les droites sont confondues.

**Étape 3 — Conclure.**
Deux droites confondues ne sont pas strictement parallèles : elles ont tous leurs points en commun.

> **Conclusion.** La réponse est « non » : les deux droites sont confondues, pas strictement parallèles.`,
    r`**Étape 1 — Vérifier l'affirmation A.**
Si $D=0$, les équations sont liées. Le système peut être compatible avec une infinité de solutions, par exemple $x+y=1$ et $2x+2y=2$. A est donc vraie.

**Étape 2 — Réfuter B et vérifier C.**
B est fausse car le système précédent a une infinité de solutions malgré $D=0$. Si $D\neq 0$, les formules de Cramer donnent une unique solution : C est vraie.

**Étape 3 — Réfuter D.**
Si $D=0$ et $D_x\neq 0$, les formules de Cramer ne peuvent pas s'appliquer et le système est incompatible : il n'a aucune solution. D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $D=0$, le système peut avoir une infinité de solutions. » et la proposition C : « Si $D\neq 0$, le système a une unique solution. ».`,
    r`**Étape 1 — Isoler $y$ en fonction de $x$.**
Pour $2x-3y+1=0$, on écrit $-3y=-2x-1$, puis $y=\dfrac{2}{3}x+\dfrac{1}{3}$ en divisant par $-3$.

**Étape 2 — Lire le coefficient directeur.**
L'équation réduite est de la forme $y=mx+p$ avec $m=\dfrac{2}{3}$. Le coefficient directeur est donc $\dfrac{2}{3}$.

**Étape 3 — Contrôler avec la formule.**
Pour $ax+by+c=0$ avec $b\neq 0$, le coefficient directeur vaut $-\dfrac{a}{b}=-\dfrac{2}{-3}=\dfrac{2}{3}$. Les deux méthodes donnent le même résultat.

> **Conclusion.** Le coefficient directeur est $\boxed{2/3}$.`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} 2x+3y=8 \\ 5x-y=3 \end{cases}$, on a $D=2\times(-1)-5\times 3=-2-15=-17$.

**Étape 2 — Calculer $D_x$ et $D_y$.**
$D_x=8\times(-1)-3\times 3=-8-9=-17$, donc $x=\dfrac{D_x}{D}=\dfrac{-17}{-17}=1$. Ensuite $D_y=2\times 3-5\times 8=6-40=-34$, donc $y=\dfrac{D_y}{D}=\dfrac{-34}{-17}=2$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
$2\times 1+3\times 2=8$ et $5\times 1-2=3$ : le couple $(1\,;\,2)$ convient. B, C et D ne vérifient pas la première équation. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $(1\,;\,2)$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $\begin{cases} 3x-y=5 \\ x+2y=4 \end{cases}$, on a $a=3$, $b=-1$, $c=5$ et $a'=1$, $b'=2$, $c'=4$.

**Étape 2 — Appliquer la formule de $D_x$.**
$D_x=cb'-c'b=5\times 2-4\times(-1)=10+4=14$.

**Étape 3 — Contrôler avec $D$.**
$D=ab'-a'b=3\times 2-1\times(-1)=6+1=7$, donc $x=\dfrac{D_x}{D}=\dfrac{14}{7}=2$. En remplaçant dans $x+2y=4$, on trouve $2+2y=4$, soit $y=1$. Le calcul de $D_x$ est cohérent.

> **Conclusion.** On a $\boxed{14}$ pour $D_x$.`,
    r`**Étape 1 — Vérifier dans la première équation.**
Pour $x=1$ et $y=2$, le membre de gauche de $2x+3y=8$ vaut $2\times 1+3\times 2=2+6=8$ : la première équation est vérifiée.

**Étape 2 — Vérifier dans la seconde équation.**
Le membre de gauche de $5x-y=3$ vaut $5\times 1-2=5-2=3$ : la seconde équation est vérifiée elle aussi.

**Étape 3 — Conclure.**
Un couple solution doit vérifier les deux équations de départ. C'est le cas ici, donc $(1\,;\,2)$ est bien solution du système.

> **Conclusion.** La réponse est « oui » : le couple $(1\,;\,2)$ vérifie les deux équations.`,
    r`**Étape 1 — Tester A.**
A : $3x+2=0 \iff 3x=-2 \iff x=-\dfrac{2}{3}$. C'est une droite verticale : A convient.

**Étape 2 — Tester B et C.**
B : $2y+3=0 \iff y=-\dfrac{3}{2}$, droite horizontale : B ne convient pas. C : $-5x=0 \iff x=0$, droite verticale (l'axe des ordonnées) : C convient.

**Étape 3 — Tester D.**
D : $x-4y=0 \iff y=\dfrac{1}{4}x$, droite oblique de coefficient directeur $\dfrac{1}{4}$ : D ne convient pas. Les bonnes équations sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3x+2=0$ » et la proposition C : « $-5x=0$ ».`,
    r`**Étape 1 — Écrire la condition de parallélisme.**
Les droites $(m-1)x+3y-2=0$ et $2x+3y+1=0$ sont parallèles si leurs vecteurs normaux $(m-1\,;\,3)$ et $(2\,;\,3)$ sont colinéaires, donc si $(m-1)\times 3-2\times 3=0$.

**Étape 2 — Résoudre.**
$3(m-1)-6=0 \iff 3m-3-6=0 \iff 3m=9 \iff m=3$.

**Étape 3 — Vérifier le parallélisme strict.**
Pour $m=3$, la première équation devient $2x+3y-2=0$, la seconde est $2x+3y+1=0$. Elles ont le même membre de gauche mais des constantes différentes ($-2\neq 1$) : elles sont strictement parallèles, pas confondues.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "2nde-droites-p10-s0": [
    r`**Étape 1 — Traduire la colinéarité.**
Un point $M(x\,;\,y)$ est sur la droite si et seulement si $\overrightarrow{AM}(x-1\,;\,y-2)$ est colinéaire à $\vec u(3\,;\,-1)$. Le déterminant nul donne $3(y-2)-(-1)(x-1)=0$.

**Étape 2 — Développer.**
On obtient $3y-6+x-1=0$, soit $x+3y-7=0$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $A(1\,;\,2)$, $1+6-7=0$. Un vecteur directeur est $(-b\,;\,a)=(-3\,;\,1)$, colinéaire à $(3\,;\,-1)$. A, C et D ne conviennent pas. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $x+3y-7=0$ ».`,
    r`**Étape 1 — Utiliser la formule du cours.**
Pour $A(2\,;\,3)$ et $\vec u(1\,;\,2)$, on a $p=1$ et $q=2$. L'équation est $-qx+py+(qx_A-py_A)=0$.

**Étape 2 — Calculer le terme constant.**
$c=qx_A-py_A=2\times 2-1\times 3=4-3=1$. L'équation est donc $-2x+y+1=0$.

**Étape 3 — Vérifier.**
Pour $A(2\,;\,3)$ : $-2\times 2+3+1=-4+4=0$. Le vecteur directeur est $(-b\,;\,a)=(-1\,;\,-2)$, colinéaire à $(1\,;\,2)$. On a bien $c=1$.

> **Conclusion.** Le terme constant vaut $\boxed{1}$.`,
    r`**Étape 1 — Former l'équation cartésienne.**
Pour $O(0\,;\,0)$ et $\vec u(1\,;\,1)$, la formule donne $-x+y+(1\times 0-1\times 0)=0$, soit $-x+y=0$.

**Étape 2 — Passer à l'équation réduite.**
En ajoutant $x$ aux deux membres, on obtient $y=x$. La droite passe bien par l'origine et son coefficient directeur est $1$.

**Étape 3 — Vérifier le vecteur directeur.**
Dans $y=x$, en prenant $x=1$, on obtient $y=1$ : le vecteur $(1\,;\,1)$ est bien directeur. L'équation proposée est correcte.

> **Conclusion.** La réponse est « oui » : la droite a bien pour équation $y=x$.`,
    r`**Étape 1 — Déterminer une équation de la droite.**
Pour $A(1\,;\,1)$ et $\vec u(2\,;\,1)$, on obtient $-x+2y+(1\times 1-2\times 1)=0$, soit $-x+2y-1=0$, ou encore $x-2y+1=0$.

**Étape 2 — Tester chaque point.**
$M_1(1\,;\,1)$ : $1-2+1=0$, convient. $M_2(3\,;\,2)$ : $3-4+1=0$, convient. $M_3(0\,;\,1)$ : $0-2+1=-1\neq 0$, ne convient pas.

**Étape 3 — Tester $M_4$.**
$M_4(-1\,;\,0)$ : $-1-0+1=0$, convient. Les points qui appartiennent à la droite sont $M_1$, $M_2$ et $M_4$, soit A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $M_1(1\,;\,1)$ », la proposition B : « $M_2(3\,;\,2)$ » et la proposition D : « $M_4(-1\,;\,0)$ ».`,
    r`**Étape 1 — Lire le coefficient directeur sur le vecteur.**
Pour un vecteur directeur $\vec u(p\,;\,q)$ avec $p\neq 0$, le coefficient directeur de la droite est $m=\dfrac{q}{p}$.

**Étape 2 — Appliquer.**
Ici $\vec u(2\,;\,3)$, donc $p=2$ et $q=3$, d'où $m=\dfrac{3}{2}$.

**Étape 3 — Vérifier avec l'équation cartésienne.**
L'équation est $-3x+2y+(3\times(-1)-2\times 2)=0$, soit $-3x+2y-7=0$. En isolant $y$, on trouve $y=\dfrac{3}{2}x+\dfrac{7}{2}$ : le coefficient directeur est bien $\dfrac{3}{2}$.

> **Conclusion.** Le coefficient directeur est $\boxed{3/2}$.`,
    r`**Étape 1 — Reconnaître le cas $p=0$.**
Le vecteur directeur $\vec u(0\,;\,1)$ est vertical. La droite est donc verticale et son équation est de la forme $x=k$.

**Étape 2 — Utiliser le point $A$.**
La droite passe par $A(4\,;\,-2)$, donc tous ses points ont pour abscisse $4$ : $x=4$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Avec la formule, $a=-q=-1$, $b=p=0$ et $c=qx_A-py_A=1\times 4-0=4$, donc $-x+4=0$, soit $x=4$. $y=-1$, $y=4$ et $x=-2$ ne conviennent pas. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=4$ ».`,
    r`**Étape 1 — Reconnaître une droite horizontale.**
Le vecteur directeur $\vec u(1\,;\,0)$ est horizontal, donc la droite est horizontale. Son équation est de la forme $y=k$, où $k$ est l'ordonnée de tous ses points.

**Étape 2 — Utiliser le point $A$.**
Le point $A(-2\,;\,5)$ appartient à la droite, donc $k=5$ et la droite a pour équation $y=5$.

**Étape 3 — Lire l'ordonnée à l'origine.**
Dans l'équation $y=5$, l'ordonnée à l'origine est la valeur de $y$ lorsque $x=0$, c'est-à-dire $5$. Le coefficient directeur vaut $0$ et l'ordonnée à l'origine vaut bien $5$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{5}$.`,
    r`**Étape 1 — Déterminer l'équation de la droite.**
Pour $A(2\,;\,3)$ et $\vec u(1\,;\,-2)$, on a $a=-q=2$, $b=p=1$ et $c=qx_A-py_A=(-2)\times 2-1\times 3=-7$. L'équation est $2x+y-7=0$.

**Étape 2 — Tester le point $M$.**
Pour $M(0\,;\,7)$ : $2\times 0+7-7=0$. L'égalité est vérifiée, donc $M$ appartient à la droite.

**Étape 3 — Vérifier la colinéarité.**
$\overrightarrow{AM}(0-2\,;\,7-3)=(-2\,;\,4)=-2\times(1\,;\,-2)$, donc $\overrightarrow{AM}$ est colinéaire à $\vec u$. Le point $M$ est bien sur la droite.

> **Conclusion.** La réponse est « oui » : le point $M(0\,;\,7)$ appartient à la droite.`,
    r`**Étape 1 — Lire un vecteur directeur de référence.**
Pour $-3x+2y+5=0$, on a $a=-3$ et $b=2$. Un vecteur directeur est $(-b\,;\,a)=(-2\,;\,-3)$.

**Étape 2 — Reconnaître les vecteurs colinéaires.**
A, $(2\,;\,3)$, est l'opposé de $(-2\,;\,-3)$ : il convient. B est exactement $(-2\,;\,-3)$ : il convient. D, $(-4\,;\,-6)=2\times(-2\,;\,-3)$ : il convient.

**Étape 3 — Écarter C.**
C, $(3\,;\,2)$, n'est pas colinéaire à $(-2\,;\,-3)$ car $(-2)\times 2-(-3)\times 3=-4+9=5\neq 0$. Les bons vecteurs sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(2\,;\,3)$ », la proposition B : « $(-2\,;\,-3)$ » et la proposition D : « $(-4\,;\,-6)$ ».`,
    r`**Étape 1 — Utiliser le vecteur directeur.**
Le coefficient directeur d'une droite de vecteur directeur $\vec u(p\,;\,q)$ avec $p\neq 0$ est $m=\dfrac{q}{p}$.

**Étape 2 — Calculer.**
Ici $\vec u(-2\,;\,5)$, donc $m=\dfrac{5}{-2}=-\dfrac{5}{2}$.

**Étape 3 — Vérifier avec l'équation cartésienne.**
L'équation est $-5x-2y+(5\times 3-(-2)\times(-1))=0$, soit $-5x-2y+13=0$. En isolant $y$, on obtient $y=-\dfrac{5}{2}x+\dfrac{13}{2}$ : le coefficient directeur est bien $-\dfrac{5}{2}$.

> **Conclusion.** Le coefficient directeur est $\boxed{-5/2}$.`,
    r`**Étape 1 — Appliquer la formule du cours.**
Pour $A(2\,;\,-1)$ et $\vec u(-1\,;\,3)$, on a $p=-1$ et $q=3$. Ainsi $a=-q=-3$, $b=p=-1$ et $c=qx_A-py_A=3\times 2-(-1)\times(-1)=6-1=5$.

**Étape 2 — Simplifier l'équation.**
On obtient $-3x-y+5=0$. En multipliant par $-1$, l'équation devient $3x+y-5=0$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $A$ : $3\times 2-1-5=0$. Le vecteur directeur est $(-1\,;\,3)=\vec u$. Les équations A, B et C ne sont pas proportionnelles à $3x+y-5=0$. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $3x+y-5=0$ ».`,
    r`**Étape 1 — Traduire l'appartenance de $M$.**
Un point $M$ appartient à la droite passant par $A$ et de vecteur directeur $\vec u$ si et seulement si $\overrightarrow{AM}$ et $\vec u$ sont colinéaires.

**Étape 2 — Calculer le déterminant.**
$\overrightarrow{AM}(4-1\,;\,5-2)=(3\,;\,3)$ et $\vec u(m\,;\,3)$. La colinéarité donne $3\times 3-3\times m=0$, soit $9-3m=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $m=3$. Pour $m=3$, $\vec u(3\,;\,3)$ est bien colinéaire à $\overrightarrow{AM}(3\,;\,3)$ et $\vec u$ n'est pas nul.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la formule avec $p=0$.**
Pour $A(1\,;\,0)$ et $\vec u(0\,;\,2)$, on a $p=0$ et $q=2$. Donc $a=-2$, $b=0$ et $c=2\times 1-0\times 0=2$, ce qui donne $-2x+2=0$.

**Étape 2 — Simplifier.**
En divisant par $-2$, on obtient $x-1=0$, soit $x=1$.

**Étape 3 — Interpréter.**
L'équation $x=1$ décrit une droite verticale, parallèle à l'axe des ordonnées. Le vecteur $\vec u(0\,;\,2)$ est vertical, ce qui est cohérent.

> **Conclusion.** La réponse est « oui » : la droite est verticale, d'équation $x=1$.`,
    r`**Étape 1 — Déterminer une équation.**
Pour $A(1\,;\,-1)$ et $\vec u(3\,;\,1)$, on a $a=-1$, $b=3$ et $c=1\times 1-3\times(-1)=4$. Une équation est $-x+3y+4=0$, soit $x-3y-4=0$.

**Étape 2 — Reconnaître les équations proportionnelles.**
A est $x-3y-4=0$ : elle convient. B est $-x+3y+4=0=-1\times(x-3y-4)$ : elle convient. D, $2x-6y+8=0$, vaut $2(x-3y+4)$ : le terme constant a le mauvais signe, elle ne convient pas.

**Étape 3 — Écarter C.**
C, $3x-y-4=0$, a pour vecteur normal $(3\,;\,-1)$ et pour vecteur directeur $(1\,;\,3)$, non colinéaire à $(3\,;\,1)$. Les bonnes équations sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x-3y-4=0$ » et la proposition B : « $-x+3y+4=0$ ».`,
    r`**Étape 1 — Traduire l'appartenance de $B$.**
La droite passe par $A(2\,;\,1)$ et par $B(5\,;\,7)$ si et seulement si $\overrightarrow{AB}$ et $\vec u(1\,;\,m)$ sont colinéaires.

**Étape 2 — Calculer le déterminant.**
$\overrightarrow{AB}(5-2\,;\,7-1)=(3\,;\,6)$. La colinéarité donne $3\times m-6\times 1=0$, soit $3m=6$.

**Étape 3 — Résoudre et vérifier.**
On trouve $m=2$. Le vecteur $\vec u(1\,;\,2)$ vérifie alors $\overrightarrow{AB}=3\vec u(1\,;\,2)$ : il est bien directeur et non nul.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Traduire la condition sur le vecteur directeur.**
Pour $ax+by+c=0$, un vecteur directeur est $(-b\,;\,a)$. Ici $a=m+1$ et $b=m-2$, donc $(-b\,;\,a)=(2-m\,;\,m+1)$ doit être colinéaire à $(1\,;\,1)$.

**Étape 2 — Écrire la colinéarité.**
Le déterminant vaut $(2-m)\times 1-(m+1)\times 1=2-m-m-1=1-2m$. Il est nul si et seulement si $m=\dfrac{1}{2}$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $m=\dfrac{1}{2}$, l'équation est $\dfrac{3}{2}x-\dfrac{3}{2}y+3=0$, de vecteur directeur $\left(\dfrac{3}{2}\,;\,\dfrac{3}{2}\right)$, colinéaire à $(1\,;\,1)$. Les autres valeurs ne conviennent pas. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $m=\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Calculer le vecteur $\overrightarrow{AB}$.**
On a $\overrightarrow{AB}(4-1\,;\,8-2)=(3\,;\,6)$.

**Étape 2 — Écrire la condition de colinéarité.**
La droite passe par $B$ si et seulement si $\overrightarrow{AB}(3\,;\,6)$ et $\vec u(m+1\,;\,m)$ sont colinéaires. Le déterminant vaut $3m-6(m+1)=3m-6m-6=-3m-6$.

**Étape 3 — Résoudre et vérifier.**
$-3m-6=0$ donne $m=-2$. Alors $\vec u(-1\,;\,-2)$ et $\overrightarrow{AB}(3\,;\,6)=-3(-1\,;\,-2)$ sont colinéaires, avec $\vec u\neq(0\,;\,0)$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Comparer les vecteurs directeurs.**
Les vecteurs directeurs sont $\vec u_1(2\,;\,-1)$ pour $d_1$ et $\vec u_2(-4\,;\,2)$ pour $d_2$. On remarque $\vec u_2=-2\vec u_1$ : les droites sont parallèles.

**Étape 2 — Calculer l'équation de $d_1$.**
Avec $A(1\,;\,2)$ et $\vec u_1(2\,;\,-1)$, on obtient $x+2y+( (-1)\times 1-2\times 2)=0$, soit $x+2y-5=0$.

**Étape 3 — Tester le point $B$ de $d_2$.**
Pour $B(0\,;\,3)$, $x+2y-5=0+6-5=1\neq 0$ : $B$ n'appartient pas à $d_1$. Les droites sont donc strictement parallèles, pas confondues.

> **Conclusion.** La réponse est « oui » : les droites $d_1$ et $d_2$ sont strictement parallèles.`,
    r`**Étape 1 — Déterminer une équation de référence.**
Pour $A(-1\,;\,2)$ et $\vec u(2\,;\,-2)$, on a $a=-q=2$, $b=p=2$ et $c=qx_A-py_A=(-2)\times(-1)-2\times 2=2-4=-2$. Une équation est $2x+2y-2=0$, soit $x+y-1=0$.

**Étape 2 — Reconnaître les multiples.**
A est $x+y-1=0$ : elle convient. B, $2x+2y-2=0$, est le double de A : elle convient. D, $-x-y+1=0$, est l'opposée de A : elle convient.

**Étape 3 — Écarter C.**
C, $x-y+3=0$, a pour vecteur directeur $(1\,;\,1)$, non colinéaire à $(2\,;\,-2)$. Les bonnes équations sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x+y-1=0$ », la proposition B : « $2x+2y-2=0$ » et la proposition D : « $-x-y+1=0$ ».`,
    r`**Étape 1 — Calculer le vecteur directeur de $(AB)$.**
On a $\overrightarrow{AB}(3-1\,;\,-2-2)=(2\,;\,-4)$.

**Étape 2 — Écrire la condition de parallélisme.**
Les droites sont parallèles si et seulement si $\vec u(m\,;\,2m-1)$ et $\overrightarrow{AB}(2\,;\,-4)$ sont colinéaires. Le déterminant vaut $m\times(-4)-2\times(2m-1)=-4m-4m+2=2-8m$.

**Étape 3 — Résoudre et vérifier.**
$2-8m=0$ donne $m=\dfrac{1}{4}$. Alors $\vec u\left(\dfrac{1}{4}\,;\,-\dfrac{1}{2}\right)=\dfrac{1}{8}(2\,;\,-4)$, il est non nul et colinéaire à $\overrightarrow{AB}$.

> **Conclusion.** La valeur cherchée est $\boxed{1/4}$.`,
  ],
  "2nde-droites-p10-s1": [
    r`**Étape 1 — Comparer les coefficients de $x$ et de $y$.**
Pour $2x-3y+1=0$, le couple $(a\,;\,b)$ vaut $(2\,;\,-3)$. Une équation équivalente doit avoir un couple proportionnel, avec le même rapport pour $a$, $b$ et $c$.
Les propositions A et B ont pour couples $(4\,;\,-6)=2(2\,;\,-3)$, C a $(2\,;\,3)$ et D a $(-2\,;\,-3)$.

**Étape 2 — Vérifier le terme constant.**
Pour A : le triplet $(4\,;\,-6\,;\,1)$ n'est pas proportionnel à $(2\,;\,-3\,;\,1)$, car $4=2\times 2$ et $-6=2\times(-3)$ mais $1\neq 2\times 1$.
Pour B : $(4\,;\,-6\,;\,2)=2(2\,;\,-3\,;\,1)$, donc B convient.

**Étape 3 — Éliminer les autres.**
C et D ne sont même pas proportionnelles pour les coefficients de $x$ et $y$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $4x-6y+2=0$ ».`,
    r`**Étape 1 — Écrire la condition de proportionnalité.**
Les équations $3x-2y+1=0$ et $6x-4y+c=0$ décrivent la même droite si et seulement si les triplets $(3\,;\,-2\,;\,1)$ et $(6\,;\,-4\,;\,c)$ sont proportionnels.

**Étape 2 — Trouver le rapport.**
On a $6=2\times 3$ et $-4=2\times(-2)$ : le rapport de proportionnalité est donc $\mu=2$.

**Étape 3 — Calculer $c$.**
La proportionnalité impose $c=2\times 1=2$. L'équation $6x-4y+2=0$ est bien le double de $3x-2y+1=0$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer les rapports.**
Pour $(2\,;\,-3\,;\,1)$ et $(4\,;\,-6\,;\,2)$, comparons terme à terme : $\dfrac{4}{2}=2$, $\dfrac{-6}{-3}=2$ et $\dfrac{2}{1}=2$.

**Étape 2 — Conclure à la proportionnalité.**
Les trois rapports sont égaux au même nombre $2$. On peut donc écrire $(4\,;\,-6\,;\,2)=2\times(2\,;\,-3\,;\,1)$.

**Étape 3 — Interpréter.**
Les deux triplets sont proportionnels : les équations $2x-3y+1=0$ et $4x-6y+2=0$ décrivent la même droite.

> **Conclusion.** La réponse est « oui » : les triplets $(2\,;\,-3\,;\,1)$ et $(4\,;\,-6\,;\,2)$ sont proportionnels.`,
    r`**Étape 1 — Tester A et B.**
A : $2x+4y-6=0=2(x+2y-3)$ : le triplet est le double de $(1\,;\,2\,;\,-3)$, donc A convient.
B : $-x-2y+3=0=-(x+2y-3)$ : le triplet est l'opposé de $(1\,;\,2\,;\,-3)$, donc B convient.

**Étape 2 — Tester C.**
C : $3x+6y-3=0$. Les coefficients de $x$ et $y$ valent $3$ et $6$, soit $3\times(1\,;\,2)$, mais le terme constant vaut $-3$ au lieu de $3\times(-3)=-9$. C ne convient pas.

**Étape 3 — Tester D.**
D : $x-2y+3=0$ a pour coefficients $(1\,;\,-2)$, non proportionnels à $(1\,;\,2)$. D ne convient pas. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x+4y-6=0$ » et la proposition B : « $-x-2y+3=0$ ».`,
    r`**Étape 1 — Identifier les triplets.**
Pour $2x-y+5=0$, le triplet est $(2\,;\,-1\,;\,5)$. Pour $-6x+3y-15=0$, le triplet est $(-6\,;\,3\,;\,-15)$.

**Étape 2 — Calculer le rapport.**
On divise un coefficient du second triplet par le coefficient correspondant du premier : $\mu=\dfrac{-6}{2}=-3$. Vérifions : $-3\times(-1)=3$ et $-3\times 5=-15$.

**Étape 3 — Conclure.**
Les trois égalités sont vérifiées, donc $(-6\,;\,3\,;\,-15)=-3\times(2\,;\,-1\,;\,5)$. Le rapport est bien $-3$.

> **Conclusion.** Le rapport de proportionnalité est $\boxed{-3}$.`,
    r`**Étape 1 — Rappeler la condition d'existence.**
Une équation $ax+by+c=0$ définit une droite si et seulement si $a$ et $b$ ne sont pas tous les deux nuls : le couple $(a\,;\,b)$ doit être non nul.

**Étape 2 — Tester les triplets.**
A : $(a\,;\,b)=(1\,;\,0)\neq(0\,;\,0)$, donc $x+2=0$ est une droite verticale : elle existe.
B : $(a\,;\,b)=(0\,;\,1)\neq(0\,;\,0)$, donc $y-4=0$ est une droite horizontale : elle existe.
D : $(a\,;\,b)=(2\,;\,-3)\neq(0\,;\,0)$ : la droite existe aussi.

**Étape 3 — Conclure pour C.**
C : $(a\,;\,b)=(0\,;\,0)$, l'équation devient $1=0$, qui n'est vérifiée par aucun point : elle ne définit pas une droite. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $(0\,;\,0\,;\,1)$ ».`,
    r`**Étape 1 — Multiplier chaque terme par $4$.**
L'équation $2x+5y-3=0$ devient $4\times 2x+4\times 5y-4\times 3=0$, soit $8x+20y-12=0$.

**Étape 2 — Lire le coefficient de $y$.**
Dans $8x+20y-12=0$, le coefficient de $y$ est $20$. On peut aussi le voir directement : $4\times 5=20$.

**Étape 3 — Vérifier l'équivalence.**
Les triplets $(8\,;\,20\,;\,-12)$ et $(2\,;\,5\,;\,-3)$ sont proportionnels de rapport $4$ : les deux équations décrivent bien la même droite.

> **Conclusion.** Le coefficient de $y$ vaut $\boxed{20}$.`,
    r`**Étape 1 — Comparer les coefficients de $x$ et de $y$.**
Les triplets sont $(2\,;\,1\,;\,-1)$ et $(4\,;\,2\,;\,-3)$. Pour les coefficients de $x$ et $y$, on a $4=2\times 2$ et $2=2\times 1$ : le rapport serait $2$.

**Étape 2 — Vérifier le terme constant.**
Avec le rapport $2$, le terme constant devrait être $2\times(-1)=-2$. Or il vaut $-3$ dans la seconde équation. Les triplets ne sont donc pas proportionnels.

**Étape 3 — Interpréter.**
Les droites sont parallèles, car leurs vecteurs normaux sont proportionnels, mais elles ne sont pas confondues : elles sont strictement parallèles.

> **Conclusion.** La réponse est « non » : les deux équations ne décrivent pas la même droite.`,
    r`**Étape 1 — Tester A et B.**
A : $(4\,;\,-2\,;\,6)=2\times(2\,;\,-1\,;\,3)$ : A convient.
B : $(-2\,;\,1\,;\,-3)=-1\times(2\,;\,-1\,;\,3)$ : B convient.

**Étape 2 — Tester C.**
C : $(6\,;\,-3\,;\,8)$. Les deux premiers coefficients donnent le rapport $3$, mais $3\times 3=9\neq 8$ : le terme constant ne suit pas. C ne convient pas.

**Étape 3 — Tester D.**
D : $\left(1\,;\,-\dfrac{1}{2}\,;\,\dfrac{3}{2}\right)=\dfrac{1}{2}\times(2\,;\,-1\,;\,3)$ : D convient. Les bons triplets sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(4\,;\,-2\,;\,6)$ », la proposition B : « $(-2\,;\,1\,;\,-3)$ » et la proposition D : « $(1\,;\,-\dfrac{1}{2}\,;\,\dfrac{3}{2})$ ».`,
    r`**Étape 1 — Comparer les coefficients de $y$.**
Pour $2x-5y+1=0$, le coefficient de $y$ est $-5$. Pour $a'x+5y-1=0$, il vaut $5=-1\times(-5)$. Le rapport de proportionnalité doit donc être $\mu=-1$.

**Étape 2 — Déterminer $a'$ et vérifier le terme constant.**
La proportionnalité impose $a'=-1\times 2=-2$. Le terme constant devient alors $-1\times 1=-1$, ce qui correspond bien au terme constant de la seconde équation.

**Étape 3 — Conclure.**
Pour $a'=-2$, la seconde équation est $-2x+5y-1=0=-1\times(2x-5y+1)$. Les deux équations décrivent la même droite.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Écrire la proportionnalité.**
Les triplets $(m-1\,;\,3\,;\,-2)$ et $(2\,;\,6\,;\,c)$ doivent être proportionnels. Le rapport se lit sur les coefficients de $y$ : $\mu=\dfrac{6}{3}=2$.

**Étape 2 — Trouver $m$.**
La proportionnalité des coefficients de $x$ donne $2=2(m-1)$, donc $m-1=1$ et $m=2$.

**Étape 3 — Trouver $c$ et éliminer les autres propositions.**
Le terme constant vérifie $c=2\times(-2)=-4$. Le couple cherché est $(2\,;\,-4)$. Les autres propositions ne vérifient pas les deux conditions. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $(2\,;\,-4)$ ».`,
    r`**Étape 1 — Repérer le rapport.**
Si $d=d'$, les triplets $(5\,;\,-2\,;\,7)$ et $(15\,;\,-6\,;\,c)$ sont proportionnels. Les coefficients de $x$ donnent le rapport $\mu=\dfrac{15}{5}=3$.

**Étape 2 — Vérifier les coefficients de $y$.**
On a bien $3\times(-2)=-6$, ce qui confirme le rapport $3$.

**Étape 3 — Calculer $c$.**
La proportionnalité du terme constant donne $c=3\times 7=21$. Ainsi $15x-6y+21=0$ est le triple de $5x-2y+7=0$.

> **Conclusion.** La valeur cherchée est $\boxed{21}$.`,
    r`**Étape 1 — Calculer les rapports.**
Pour $(1\,;\,2\,;\,3)$ et $(-2\,;\,-4\,;\,-6)$, on obtient $\dfrac{-2}{1}=-2$, $\dfrac{-4}{2}=-2$ et $\dfrac{-6}{3}=-2$.

**Étape 2 — Interpréter.**
Les trois rapports sont égaux à $-2$. On peut donc écrire $(-2\,;\,-4\,;\,-6)=-2\times(1\,;\,2\,;\,3)$.

**Étape 3 — Conclure.**
Les triplets sont proportionnels, avec un rapport négatif. Les équations $x+2y+3=0$ et $-2x-4y-6=0$ décrivent la même droite.

> **Conclusion.** La réponse est « oui » : les triplets $(1\,;\,2\,;\,3)$ et $(-2\,;\,-4\,;\,-6)$ sont proportionnels.`,
    r`**Étape 1 — Vérifier A et B.**
A est le résultat du cours : si deux équations décrivent la même droite, leurs triplets $(a\,;\,b\,;\,c)$ et $(a'\,;\,b'\,;\,c')$ sont proportionnels. A est vraie.
B est vraie aussi : une équation cartésienne de droite doit avoir $(a\,;\,b)\neq(0\,;\,0)$, et la proportionnalité conserve cette condition.

**Étape 2 — Vérifier C.**
Si $(a'\,;\,b'\,;\,c')=\mu(a\,;\,b\,;\,c)$, la troisième coordonnée donne immédiatement $c'=\mu c$. C est vraie.

**Étape 3 — Réfuter D.**
Si $a=a'$ et $b=b'$, la proportionnalité avec $(a\,;\,b)\neq(0\,;\,0)$ impose $\mu=1$, donc $c'=c$. D, qui affirme $c'\neq c$, est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les triplets $(a\,;\,b\,;\,c)$ et $(a'\,;\,b'\,;\,c')$ sont proportionnels. », la proposition B : « Les couples $(a\,;\,b)$ et $(a'\,;\,b')$ sont non nuls. » et la proposition C : « Si $(a'\,;\,b'\,;\,c')=\mu(a\,;\,b\,;\,c)$, alors $c'=\mu c$. ».`,
    r`**Étape 1 — Trouver le rapport.**
Les triplets $(3\,;\,-4\,;\,2)$ et $(-9\,;\,12\,;\,c)$ sont proportionnels si leurs coefficients sont proportionnels. On lit $\mu=\dfrac{-9}{3}=-3$, et l'on vérifie $-3\times(-4)=12$.

**Étape 2 — Calculer $c$.**
La proportionnalité du terme constant donne $c=-3\times 2=-6$.

**Étape 3 — Contrôler.**
Pour $c=-6$, le triplet $(-9\,;\,12\,;\,-6)$ vaut $-3\times(3\,;\,-4\,;\,2)$. Les deux équations $3x-4y+2=0$ et $-9x+12y-6=0$ sont bien équivalentes.

> **Conclusion.** La valeur cherchée est $\boxed{-6}$.`,
    r`**Étape 1 — Écrire la condition d'existence.**
L'équation $(m+1)x+(2m-1)y+3=0$ définit une droite si et seulement si le couple $(m+1\,;\,2m-1)$ n'est pas le couple nul $(0\,;\,0)$, c'est-à-dire que $m+1$ et $2m-1$ ne sont pas nuls tous les deux.

**Étape 2 — Chercher une valeur qui annulerait les deux coefficients.**
Il faudrait simultanément $m+1=0$, soit $m=-1$, et $2m-1=0$, soit $m=\dfrac{1}{2}$. Ces deux conditions sont incompatibles : aucune valeur de $m$ ne peut annuler les deux coefficients à la fois.

**Étape 3 — Éliminer les autres propositions.**
Pour $m=-1$, l'équation devient $-3y+3=0$, qui est une droite horizontale. Pour $m=\dfrac{1}{2}$, elle devient $\dfrac{3}{2}x+3=0$, droite verticale. Pour $m=0$, elle devient $x-y+3=0$, droite oblique. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « Aucune valeur de $m$ ».`,
    r`**Étape 1 — Traduire la condition sur le vecteur normal.**
Pour $(m-2)x+(m+1)y-24=0$, un vecteur normal est $(m-2\,;\,m+1)$. Il est colinéaire à $(2\,;\,3)$ si et seulement si $3(m-2)-2(m+1)=0$.

**Étape 2 — Résoudre.**
On développe : $3m-6-2m-2=0$, soit $m-8=0$, donc $m=8$.

**Étape 3 — Vérifier l'appartenance de $A$.**
Pour $m=8$, la droite devient $6x+9y-24=0$, de vecteur normal $(6\,;\,9)=3(2\,;\,3)$. Pour $A(1\,;\,2)$ : $6\times 1+9\times 2-24=6+18-24=0$. Les deux conditions sont remplies.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler le résultat d'unicité.**
Deux équations décrivant la même droite ont des triplets proportionnels : il existe un réel $\mu\neq 0$ tel que $(a'\,;\,b'\,;\,c')=\mu(a\,;\,b\,;\,c)$.

**Étape 2 — Donner un contre-exemple.**
Les équations $x+y-1=0$ et $2x+2y-2=0$ décrivent la même droite, mais leurs coefficients ne sont pas égaux deux à deux : $2\neq 1$ et $-2\neq -1$. Elles sont seulement proportionnelles, de rapport $2$.

**Étape 3 — Conclure.**
L'égalité coefficient par coefficient n'est donc pas nécessaire : seule la proportionnalité l'est.

> **Conclusion.** La réponse est « non » : deux équations d'une même droite ne sont pas forcément identiques, seulement proportionnelles.`,
    r`**Étape 1 — Tester A et B.**
A : $(2\,;\,-1\,;\,3)$ est le triplet de l'équation donnée : A convient.
B : $(-4\,;\,2\,;\,-6)=-2\times(2\,;\,-1\,;\,3)$ : B convient.

**Étape 2 — Tester C.**
C : $(4\,;\,-2\,;\,5)$. Les coefficients de $x$ et $y$ donnent un rapport $2$, mais $2\times 3=6\neq 5$ : le terme constant ne convient pas. C ne convient pas.

**Étape 3 — Tester D.**
D : $\left(1\,;\,-\dfrac{1}{2}\,;\,\dfrac{3}{2}\right)=\dfrac{1}{2}\times(2\,;\,-1\,;\,3)$ : D convient. Les bons triplets sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(2\,;\,-1\,;\,3)$ », la proposition B : « $(-4\,;\,2\,;\,-6)$ » et la proposition D : « $(1\,;\,-\dfrac{1}{2}\,;\,\dfrac{3}{2})$ ».`,
    r`**Étape 1 — Traiter le cas où le triplet est nul.**
Si $m=1$, l'équation devient $0x+0y+0=0$, qui ne définit pas une droite : $m=1$ est exclu.

**Étape 2 — Factoriser pour $m\neq 1$.**
Pour $m\neq 1$, on peut écrire $(m^2-1)x+(m-1)y-3(m-1)=0$ sous la forme $(m-1)\left[(m+1)x+y-3\right]=0$. L'équation équivaut alors à $(m+1)x+y-3=0$.

**Étape 3 — Imposer l'équivalence avec $2x-y+3=0$.**
Les triplets $(m+1\,;\,1\,;\,-3)$ et $(2\,;\,-1\,;\,3)$ doivent être proportionnels. Avec les coefficients de $y$, le rapport vaut $\mu=\dfrac{-1}{1}=-1$. Donc $m+1=-1\times 2=-2$, soit $m=-3$.

**Étape 4 — Vérifier.**
Pour $m=-3$, l'équation de départ est $8x-4y+12=0$, qui vaut $4(2x-y+3)$ : elle décrit bien la même droite. L'équation factorisée donne $-2x+y-3=0=-1(2x-y+3)$, ce qui confirme le résultat.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
  ],
  "2nde-droites-p10-s2": [
    r`**Étape 1 — Appliquer la formule du produit scalaire.**
Pour $\vec u(p\,;\,q)$ et $\vec v(p'\,;\,q')$, on a $\vec u\cdot\vec v=pp'+qq'$. Ici $p=2$, $q=-3$, $p'=4$ et $q'=1$.

**Étape 2 — Calculer.**
$\vec u\cdot\vec v=2\times 4+(-3)\times 1=8-3=5$.

**Étape 3 — Éliminer les autres propositions.**
Le produit est positif et vaut $5$. Les valeurs $11$, $-5$ et $-11$ proviennent d'erreurs de signe ou d'une addition des coordonnées. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $5$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $\vec u(3\,;\,2)$ et $\vec v(1\,;\,-4)$, le produit scalaire est $\vec u\cdot\vec v=3\times 1+2\times(-4)$.

**Étape 2 — Calculer.**
On obtient $3-8=-5$.

**Étape 3 — Contrôler le signe.**
Les coordonnées des deux vecteurs ont des produits de signes opposés : $3\times 1=3>0$ et $2\times(-4)=-8<0$. La somme est bien négative et vaut $-5$.

> **Conclusion.** Le produit scalaire vaut $\boxed{-5}$.`,
    r`**Étape 1 — Calculer le produit scalaire.**
Pour $\vec u(1\,;\,2)$ et $\vec v(2\,;\,-1)$, on a $\vec u\cdot\vec v=1\times 2+2\times(-1)=2-2=0$.

**Étape 2 — Utiliser le critère d'orthogonalité.**
Dans un repère orthonormé, deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul. Ici c'est bien le cas.

**Étape 3 — Vérifier géométriquement.**
Le vecteur $\vec v(2\,;\,-1)$ est obtenu en échangeant les coordonnées de $\vec u$ et en changeant un signe : c'est un vecteur perpendiculaire à $\vec u$.

> **Conclusion.** La réponse est « oui » : les vecteurs $\vec u(1\,;\,2)$ et $\vec v(2\,;\,-1)$ sont orthogonaux.`,
    r`**Étape 1 — Tester A et B.**
A : $1\times 2+2\times(-1)=2-2=0$ : le couple A est orthogonal. B : $3\times(-1)+1\times 3=-3+3=0$ : le couple B est orthogonal.

**Étape 2 — Tester C.**
C : $2\times 0+0\times(-5)=0+0=0$ : le couple C est orthogonal. Les vecteurs sont portés par les axes de coordonnées, qui sont perpendiculaires.

**Étape 3 — Tester D.**
D : $1\times 1+1\times 0=1\neq 0$ : le couple D n'est pas orthogonal. Les bons couples sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u(1\,;\,2)$ et $\vec v(2\,;\,-1)$ », la proposition B : « $\vec u(3\,;\,1)$ et $\vec v(-1\,;\,3)$ » et la proposition C : « $\vec u(2\,;\,0)$ et $\vec v(0\,;\,-5)$ ».`,
    r`**Étape 1 — Identifier les coordonnées.**
Pour $\vec u(2\,;\,-1)$ et $\vec v(3\,;\,4)$, on a $p=2$, $q=-1$, $p'=3$ et $q'=4$.

**Étape 2 — Appliquer la formule.**
$\vec u\cdot\vec v=pp'+qq'=2\times 3+(-1)\times 4=6-4=2$.

**Étape 3 — Vérifier.**
Le premier produit vaut $6$ et le second $-4$ ; leur somme est bien $2$. Le résultat n'est pas nul, donc les vecteurs ne sont pas orthogonaux.

> **Conclusion.** Le produit scalaire vaut $\boxed{2}$.`,
    r`**Étape 1 — Lire les vecteurs normaux.**
Pour $d : 2x-3y+1=0$, un vecteur normal est $\vec n(2\,;\,-3)$. Pour $d' : 3x+2y-5=0$, un vecteur normal est $\vec n'(3\,;\,2)$.

**Étape 2 — Appliquer le critère des normales.**
Deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux. On calcule $\vec n\cdot\vec n'=2\times 3+(-3)\times 2=6-6=0$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Le produit scalaire est nul, donc les droites sont perpendiculaires. Elles ne sont ni parallèles ni confondues puisque leurs normales ne sont pas colinéaires. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont perpendiculaires. ».`,
    r`**Étape 1 — Écrire la condition d'orthogonalité.**
Les vecteurs $\vec u(2\,;\,3)$ et $\vec v(m\,;\,-4)$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=0$.

**Étape 2 — Calculer le produit scalaire.**
$\vec u\cdot\vec v=2\times m+3\times(-4)=2m-12$.

**Étape 3 — Résoudre.**
$2m-12=0 \iff 2m=12 \iff m=6$. Pour $m=6$, $\vec v(6\,;\,-4)$ vérifie bien $2\times 6+3\times(-4)=12-12=0$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Lire les coefficients directeurs.**
Les droites $d : y=3x+1$ et $d' : y=3x-2$ ont le même coefficient directeur $m=3$.

**Étape 2 — Distinguer parallélisme et orthogonalité.**
Deux droites de coefficients directeurs $m$ et $m'$ sont perpendiculaires si et seulement si $mm'=-1$. Ici $mm'=3\times 3=9\neq -1$.

**Étape 3 — Conclure.**
Comme $m=m'$ et que les ordonnées à l'origine sont différentes ($1\neq -2$), les droites sont strictement parallèles, donc pas perpendiculaires.

> **Conclusion.** La réponse est « non » : les droites $y=3x+1$ et $y=3x-2$ sont strictement parallèles, pas perpendiculaires.`,
    r`**Étape 1 — Lire le vecteur normal de $d$.**
Pour $d : 2x+y-1=0$, un vecteur normal est $\vec n(2\,;\,1)$. Une droite est perpendiculaire à $d$ si et seulement si son vecteur normal $\vec n'$ vérifie $\vec n\cdot\vec n'=0$, soit $2a'+b'=0$.

**Étape 2 — Tester A, B et C.**
A : $x-2y+3=0$ a pour normale $(1\,;\,-2)$ et $2\times 1+1\times(-2)=0$ : A convient.
B : $2x-y+5=0$ a pour normale $(2\,;\,-1)$ et $2\times 2+1\times(-1)=3\neq 0$ : B ne convient pas.
C : $x-2y=0$ a pour normale $(1\,;\,-2)$ et le produit vaut $0$ : C convient.

**Étape 3 — Tester D.**
D : $-x+2y-4=0$ a pour normale $(-1\,;\,2)$ et $2\times(-1)+1\times 2=0$ : D convient. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x-2y+3=0$ », la proposition C : « $x-2y=0$ » et la proposition D : « $-x+2y-4=0$ ».`,
    r`**Étape 1 — Lire les vecteurs normaux.**
Pour $mx+2y-1=0$, un vecteur normal est $(m\,;\,2)$. Pour $3x-y+4=0$, un vecteur normal est $(3\,;\,-1)$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Les droites sont perpendiculaires si et seulement si $(m\,;\,2)\cdot(3\,;\,-1)=0$, c'est-à-dire $3m-2=0$.

**Étape 3 — Résoudre et vérifier.**
$3m-2=0$ donne $m=\dfrac{2}{3}$. Pour cette valeur, le produit scalaire des normales vaut bien $3\times\dfrac{2}{3}-2=0$.

> **Conclusion.** La valeur cherchée est $\boxed{2/3}$.`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$\overrightarrow{AB}(4-1\,;\,6-2)=(3\,;\,4)$ et $\overrightarrow{CD}(2-0\,;\,-5-1)=(2\,;\,-6)$.

**Étape 2 — Calculer le produit scalaire.**
$\overrightarrow{AB}\cdot\overrightarrow{CD}=3\times 2+4\times(-6)=6-24=-18$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Le produit scalaire n'est pas nul, donc les droites $(AB)$ et $(CD)$ ne sont pas perpendiculaires. Le déterminant vaut $3\times(-6)-4\times 2=-26\neq 0$, donc elles ne sont pas parallèles non plus. Les propositions A, B et D sont fausses. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\overrightarrow{AB}\cdot\overrightarrow{CD}=-18$ et les droites $(AB)$ et $(CD)$ ne sont pas perpendiculaires. ».`,
    r`**Étape 1 — Calculer les vecteurs directeurs.**
$\overrightarrow{AB}(4-1\,;\,0-2)=(3\,;\,-2)$ et $\overrightarrow{CD}(m-0\,;\,m-1)=(m\,;\,m-1)$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Les droites $(AB)$ et $(CD)$ sont perpendiculaires si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{CD}=0$. On calcule $3m+(-2)(m-1)=3m-2m+2=m+2$.

**Étape 3 — Résoudre et vérifier.**
$m+2=0$ donne $m=-2$. Alors $D(-2\,;\,-2)$ et $\overrightarrow{CD}(-2\,;\,-3)$, dont le produit scalaire avec $(3\,;\,-2)$ vaut $3\times(-2)+(-2)\times(-3)=-6+6=0$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer les vecteurs issus de $B$.**
$\overrightarrow{BA}(1-2\,;\,1-3)=(-1\,;\,-2)$ et $\overrightarrow{BC}(4-2\,;\,2-3)=(2\,;\,-1)$.

**Étape 2 — Calculer leur produit scalaire.**
$\overrightarrow{BA}\cdot\overrightarrow{BC}=(-1)\times 2+(-2)\times(-1)=-2+2=0$.

**Étape 3 — Conclure.**
Le produit scalaire est nul : les vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BC}$ sont orthogonaux. Les côtés $[BA]$ et $[BC]$ sont donc perpendiculaires en $B$ : le triangle est rectangle en $B$.

> **Conclusion.** La réponse est « oui » : le triangle $ABC$ est rectangle en $B$.`,
    r`**Étape 1 — Lire le vecteur normal de $d$.**
Pour $d : 3x-4y+2=0$, un vecteur normal est $\vec n(3\,;\,-4)$. Une droite d'équation $a'x+b'y+c'=0$ est perpendiculaire à $d$ si et seulement si $(3\,;\,-4)\cdot(a'\,;\,b')=0$, soit $3a'-4b'=0$.

**Étape 2 — Tester A et B.**
A : $4x+3y-1=0$, normale $(4\,;\,3)$, produit $3\times 4-4\times 3=0$ : A convient.
B : $4x-3y+1=0$, normale $(4\,;\,-3)$, produit $12+12=24\neq 0$ : B ne convient pas.

**Étape 3 — Tester C et D.**
C : $-8x-6y+5=0$, normale $(-8\,;\,-6)=2(-4\,;\,-3)$, produit $3\times(-8)-4\times(-6)=-24+24=0$ : C convient.
D : $3x+4y-7=0$, normale $(3\,;\,4)$, produit $9-16=-7\neq 0$ : D ne convient pas. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $4x+3y-1=0$ » et la proposition C : « $-8x-6y+5=0$ ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$\overrightarrow{AB}(3-1\,;\,-1-2)=(2\,;\,-3)$ et $\overrightarrow{AC}(0-1\,;\,4-2)=(-1\,;\,2)$.

**Étape 2 — Calculer le produit scalaire.**
$\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times(-1)+(-3)\times 2=-2-6=-8$.

**Étape 3 — Interpréter.**
Le produit scalaire est négatif, donc l'angle en $A$ est obtus : le triangle n'est pas rectangle en $A$. La valeur demandée est bien $-8$.

> **Conclusion.** Le produit scalaire vaut $\boxed{-8}$.`,
    r`**Étape 1 — Lire les vecteurs normaux.**
Pour $d_m : (m-1)x+(m+2)y-3=0$, une normale est $(m-1\,;\,m+2)$. Pour $d' : 2x-3y+1=0$, une normale est $(2\,;\,-3)$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Les droites sont perpendiculaires si et seulement si le produit scalaire des normales est nul : $2(m-1)-3(m+2)=0$.

**Étape 3 — Résoudre et éliminer les autres propositions.**
On développe : $2m-2-3m-6=0$, soit $-m-8=0$, donc $m=-8$. Pour cette valeur, le produit scalaire vaut bien $0$. Les autres valeurs proposées ne conviennent pas. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $m=-8$ ».`,
    r`**Étape 1 — Calculer le vecteur $\overrightarrow{AB}$.**
On a $\overrightarrow{AB}(4-1\,;\,5-2)=(3\,;\,3)$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Le vecteur $\vec u(m\,;\,m+2)$ est orthogonal à $\overrightarrow{AB}$ si et seulement si $3m+3(m+2)=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $3m+3m+6=0$, soit $6m=-6$ et $m=-1$. Alors $\vec u(-1\,;\,1)$ et $\overrightarrow{AB}\cdot\vec u=3\times(-1)+3\times 1=0$. La valeur convient.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer les vecteurs issus de $B$.**
$\overrightarrow{BA}(1-3\,;\,2-4)=(-2\,;\,-2)$ et $\overrightarrow{BC}(5-3\,;\,0-4)=(2\,;\,-4)$.

**Étape 2 — Calculer le produit scalaire.**
$\overrightarrow{BA}\cdot\overrightarrow{BC}=(-2)\times 2+(-2)\times(-4)=-4+8=4$.

**Étape 3 — Conclure.**
Le produit scalaire n'est pas nul, donc les côtés $[BA]$ et $[BC]$ ne sont pas perpendiculaires. Le triangle $ABC$ n'est pas rectangle en $B$.

> **Conclusion.** La réponse est « non » : le triangle $ABC$ n'est pas rectangle en $B$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\vec u\cdot\vec v=2\times 1+(-1)\times 3=2-3=-1$ : A est vraie.
B : $\vec u+\vec v=(3\,;\,2)$ et $\vec u\cdot(\vec u+\vec v)=2\times 3+(-1)\times 2=6-2=4$ : B est vraie.

**Étape 2 — Vérifier C.**
C : $(\vec u+\vec v)\cdot\vec u=4\neq 0$, donc les vecteurs $\vec u+\vec v$ et $\vec u$ ne sont pas orthogonaux : C est fausse.

**Étape 3 — Vérifier D.**
D : $\vec u\cdot\vec u=2^2+(-1)^2=4+1=5$ : D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u\cdot\vec v=-1$ », la proposition B : « $\vec u\cdot(\vec u+\vec v)=4$ » et la proposition D : « $\vec u\cdot\vec u=5$ ».`,
    r`**Étape 1 — Calculer les vecteurs issus de $A$.**
$\overrightarrow{AB}(4-1\,;\,0-2)=(3\,;\,-2)$ et $\overrightarrow{AC}(m-1\,;\,1-2)=(m-1\,;\,-1)$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Le triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$. Or $3(m-1)+(-2)\times(-1)=3m-3+2=3m-1$.

**Étape 3 — Résoudre et vérifier.**
$3m-1=0$ donne $m=\dfrac{1}{3}$. Pour cette valeur, $\overrightarrow{AC}\left(-\dfrac{2}{3}\,;\,-1\right)$ et le produit scalaire vaut $3\times\left(-\dfrac{2}{3}\right)+2=-2+2=0$. Les points $A$, $B$ et $C$ ne sont pas alignés, le triangle est bien rectangle en $A$.

> **Conclusion.** La valeur cherchée est $\boxed{1/3}$.`,
  ],
  "2nde-droites-p10-s3": [
    r`**Étape 1 — Identifier les coefficients.**
Pour $\begin{cases} 2x+3y=5 \\ x-4y=2 \end{cases}$, on a $a=2$, $b=3$, $a'=1$ et $b'=-4$.

**Étape 2 — Appliquer la formule.**
$D=ab'-a'b=2\times(-4)-1\times 3=-8-3=-11$.

**Étape 3 — Éliminer les autres propositions.**
Le calcul donne $-11$. Les valeurs $11$, $-5$ et $5$ proviennent d'erreurs de signe ou d'ordre dans la soustraction. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $-11$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $\begin{cases} 3x-y=4 \\ 2x+5y=1 \end{cases}$, on a $a=3$, $b=-1$, $a'=2$ et $b'=5$.

**Étape 2 — Calculer.**
$D=ab'-a'b=3\times 5-2\times(-1)=15+2=17$.

**Étape 3 — Contrôler.**
Le premier produit vaut $15$ et le second $-2$ ; en soustrayant, on obtient $15-(-2)=17$. Comme $D\neq 0$, le système admet une unique solution.

> **Conclusion.** Le déterminant vaut $\boxed{17}$.`,
    r`**Étape 1 — Calculer le déterminant des normales.**
Pour $2x-y+1=0$ et $4x-2y+5=0$, on a $D=2\times(-2)-4\times(-1)=-4+4=0$. Les vecteurs normaux sont colinéaires, donc les droites sont parallèles.

**Étape 2 — Vérifier la proportionnalité complète.**
Les triplets sont $(2\,;\,-1\,;\,1)$ et $(4\,;\,-2\,;\,5)$. Le rapport des deux premiers coefficients vaut $2$, mais $2\times 1=2\neq 5$. Les triplets ne sont pas proportionnels.

**Étape 3 — Conclure.**
Les droites sont parallèles sans être confondues : elles sont strictement parallèles.

> **Conclusion.** La réponse est « oui » : les droites $2x-y+1=0$ et $4x-2y+5=0$ sont strictement parallèles.`,
    r`**Étape 1 — Calculer $D$ pour A et B.**
A : $D=2\times(-1)-1\times 1=-3\neq 0$ : A convient.
B : $D=1\times 4-2\times 2=4-4=0$ : B ne convient pas.

**Étape 2 — Calculer $D$ pour C.**
C : $D=3\times(-4)-6\times(-2)=-12+12=0$ : C ne convient pas. Les deux équations sont liées.

**Étape 3 — Calculer $D$ pour D.**
D : $D=1\times 3-2\times 1=3-2=1\neq 0$ : D convient. Les systèmes ayant un déterminant non nul sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{cases} 2x+y=1 \\ x-y=3 \end{cases}$ » et la proposition D : « $\begin{cases} x+y=2 \\ 2x+3y=1 \end{cases}$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $\begin{cases} 2x+y=5 \\ x-3y=1 \end{cases}$, on a $a=2$, $b=1$, $c=5$ et $a'=1$, $b'=-3$, $c'=1$.

**Étape 2 — Appliquer la formule de $D_x$.**
$D_x=cb'-c'b=5\times(-3)-1\times 1=-15-1=-16$.

**Étape 3 — Contrôler avec $D$.**
$D=ab'-a'b=2\times(-3)-1\times 1=-6-1=-7$, donc $x=\dfrac{D_x}{D}=\dfrac{-16}{-7}=\dfrac{16}{7}$. Le calcul de $D_x$ est cohérent avec cette valeur.

> **Conclusion.** On a $D_x=\boxed{-16}$.`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} x+2y=3 \\ 2x+4y=6 \end{cases}$, on a $D=1\times 4-2\times 2=4-4=0$. Le système n'a donc pas de solution unique.

**Étape 2 — Calculer $D_x$ et $D_y$.**
$D_x=3\times 4-6\times 2=12-12=0$ et $D_y=1\times 6-2\times 3=6-6=0$. Les deux numérateurs sont nuls.

**Étape 3 — Interpréter et éliminer les autres propositions.**
Les deux équations sont équivalentes : la seconde est le double de la première. Tout couple $(x\,;\,y)$ vérifiant $x+2y=3$ convient, donc il y a une infinité de solutions. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « Il a une infinité de solutions. ».`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} 2x-y=1 \\ 4x-2y=5 \end{cases}$, on a $D=2\times(-2)-4\times(-1)=-4+4=0$. Le système n'a donc pas une unique solution.

**Étape 2 — Calculer $D_x$.**
$D_x=1\times(-2)-5\times(-1)=-2+5=3\neq 0$.

**Étape 3 — Conclure.**
Le déterminant est nul mais $D_x$ ne l'est pas : les équations sont incompatibles. Le système n'admet aucune solution, soit $0$ solution.

> **Conclusion.** Le système admet $\boxed{0}$ solution.`,
    r`**Étape 1 — Rappeler les deux cas possibles.**
Lorsque $D=0$, les équations sont liées : soit les triplets sont proportionnels et le système a une infinité de solutions, soit ils ne le sont pas et le système n'a aucune solution.

**Étape 2 — Donner un contre-exemple.**
Le système $\begin{cases} 2x-y=1 \\ 4x-2y=5 \end{cases}$ a pour déterminant $D=0$, mais $D_x=3\neq 0$ : il est incompatible et n'a aucune solution.

**Étape 3 — Conclure.**
$D=0$ ne signifie donc pas toujours « infinité de solutions » : il faut examiner $D_x$ et $D_y$ pour trancher.

> **Conclusion.** La réponse est « non » : avec $D=0$, le système peut avoir une infinité de solutions ou aucune solution.`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} 2x+y=1 \\ 4x+2y=3 \end{cases}$, on a $D=2\times 2-4\times 1=4-4=0$. L'affirmation A est vraie.

**Étape 2 — Calculer $D_x$.**
$D_x=1\times 2-3\times 1=2-3=-1\neq 0$. L'affirmation B est vraie.

**Étape 3 — Conclure sur les solutions.**
Comme $D=0$ et $D_x\neq 0$, le système est incompatible : il n'a aucune solution. C est vraie et D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $D=0$ », la proposition B : « $D_x\neq 0$ » et la proposition C : « Le système n'a aucune solution. ».`,
    r`**Étape 1 — Additionner les deux équations.**
$\begin{cases} x+y=5 \\ x-y=1 \end{cases}$ donne, en additionnant membre à membre, $2x=6$, donc $x=3$.

**Étape 2 — Trouver $y$.**
En remplaçant $x=3$ dans $x+y=5$, on obtient $3+y=5$, soit $y=2$.

**Étape 3 — Vérifier.**
On contrôle $x-y=3-2=1$ et $x+y=3+2=5$. Le couple solution est $(3\,;\,2)$, et la valeur demandée de $x$ est $3$.

> **Conclusion.** La valeur de $x$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} mx+y=1 \\ 4x+my=2 \end{cases}$, on a $D=m\times m-4\times 1=m^2-4=(m-2)(m+2)$.

**Étape 2 — Examiner les cas $D=0$.**
$D=0$ pour $m=2$ ou $m=-2$.
Si $m=2$, le système devient $2x+y=1$ et $4x+2y=2$ : la seconde équation est le double de la première, donc il y a une infinité de solutions.
Si $m=-2$, il devient $-2x+y=1$ et $4x-2y=2$. La première donne $4x-2y=-2$, incompatible avec $4x-2y=2$.

**Étape 3 — Choisir la bonne valeur.**
L'infinité de solutions correspond à $m=2$. Les autres valeurs proposées ne donnent pas $D=0$ ou donnent un système incompatible. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $m=2$ ».`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} x+my=2 \\ mx+4y=4 \end{cases}$, on a $D=1\times 4-m\times m=4-m^2=(2-m)(2+m)$.

**Étape 2 — Chercher les valeurs qui annulent $D$.**
$D=0$ équivaut à $m=2$ ou $m=-2$. Pour $m=2$, le système devient $x+2y=2$ et $2x+4y=4$ : la seconde équation est le double de la première, donc il y a une infinité de solutions.

**Étape 3 — Vérifier l'autre valeur.**
Pour $m=-2$, le système devient $x-2y=2$ et $-2x+4y=4$, soit $x-2y=-2$ : les deux équations sont incompatibles. La valeur cherchée est donc $m=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} 3x+2y=1 \\ 6x+4y=3 \end{cases}$, on a $D=3\times 4-6\times 2=12-12=0$. Le système n'a donc pas de solution unique.

**Étape 2 — Calculer $D_x$.**
$D_x=1\times 4-3\times 2=4-6=-2\neq 0$.

**Étape 3 — Conclure.**
Avec $D=0$ et $D_x\neq 0$, les équations sont incompatibles : le système n'admet aucune solution. On peut aussi remarquer que la seconde équation est $2(3x+2y)=3$, soit $3x+2y=\dfrac{3}{2}$, contradictoire avec $3x+2y=1$.

> **Conclusion.** La réponse est « non » : le système $3x+2y=1$ et $6x+4y=3$ n'admet aucune solution.`,
    r`**Étape 1 — Vérifier A et B.**
D'après l'étude du système $\begin{cases} mx+y=1 \\ 4x+my=2 \end{cases}$, on a $D=m^2-4$.
Pour $m=2$ : $D=0$ et les équations sont équivalentes, donc infinité de solutions : A est vraie.
Pour $m=-2$ : les équations sont incompatibles, donc aucune solution : B est vraie.

**Étape 2 — Vérifier C.**
Si $m\neq 2$ et $m\neq -2$, alors $D\neq 0$. Les formules de Cramer donnent $D_x=m-2$ et $D_y=2m-4=2(m-2)$. Comme $D=m^2-4=(m-2)(m+2)$, on obtient $x=\dfrac{1}{m+2}$ et $y=\dfrac{2}{m+2}$ : C est vraie.

**Étape 3 — Réfuter D.**
Pour $m=0$, le système devient $y=1$ et $4x=2$, qui a pour solution $\left(\dfrac{1}{2}\,;\,1\right)$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m=2$, le système a une infinité de solutions. », la proposition B : « Si $m=-2$, le système n'a aucune solution. » et la proposition C : « Si $m\neq 2$ et $m\neq -2$, le système a une unique solution $\left(\dfrac{1}{m+2}\,;\,\dfrac{2}{m+2}\right)$. ».`,
    r`**Étape 1 — Exprimer $x$ en fonction de $y$.**
La seconde équation $x-y=1$ donne $x=y+1$.

**Étape 2 — Substituer dans la première.**
$2(y+1)+3y=12$ donne $2y+2+3y=12$, soit $5y=10$ et $y=2$.

**Étape 3 — Trouver $x$ et vérifier.**
Alors $x=y+1=3$. On contrôle : $2\times 3+3\times 2=6+6=12$ et $3-2=1$. Le couple solution est $(3\,;\,2)$, donc $y=2$. On peut aussi vérifier que le déterminant du système vaut $2\times(-1)-1\times 3=-5\neq 0$, ce qui garantit l'unicité du couple solution.

> **Conclusion.** La valeur de $y$ est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} mx+2y=1 \\ 2x+my=2 \end{cases}$, on a $D=m\times m-2\times 2=m^2-4=(m-2)(m+2)$.

**Étape 2 — Utiliser le critère de Cramer.**
Le système admet une unique solution si et seulement si $D\neq 0$, c'est-à-dire $m\neq 2$ et $m\neq -2$.

**Étape 3 — Éliminer les autres propositions.**
A et B n'excluent qu'une seule valeur ; C est fausse car $m=2$ donne $D=0$. La condition complète est $m\neq 2$ et $m\neq -2$. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $m\neq 2$ et $m\neq -2$ ».`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} (m-2)x+(m+1)y=3 \\ 2x+3y=4 \end{cases}$, on a $D=3(m-2)-2(m+1)=3m-6-2m-2=m-8$.

**Étape 2 — Chercher la valeur qui annule $D$.**
$D=0$ donne $m=8$. Pour cette valeur, le système devient $6x+9y=3$ et $2x+3y=4$.

**Étape 3 — Vérifier l'incompatibilité.**
En multipliant la seconde équation par $3$, on obtient $6x+9y=12$, ce qui contredit $6x+9y=3$. Le système est donc incompatible pour $m=8$. De plus, $D_x=3\times 3-4\times 9=9-36=-27\neq 0$ confirme l'absence de solution.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler les formules de Cramer.**
Quand $D\neq 0$, le système admet une unique solution $x=\dfrac{D_x}{D}$ et $y=\dfrac{D_y}{D}$. Le cas $D=0$ doit être traité séparément.

**Étape 2 — Analyser la condition donnée.**
Ici $D=0$, donc les formules de Cramer ne s'appliquent pas. De plus $D_x\neq 0$ : les équations sont incompatibles et le système n'a aucune solution.

**Étape 3 — Conclure.**
Un système avec $D=0$ et $D_x\neq 0$ ne peut pas avoir de solution unique ; il n'a aucune solution.

> **Conclusion.** La réponse est « non » : si $D=0$ et $D_x\neq 0$, le système n'admet aucune solution.`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} (m-1)x+(m+2)y=1 \\ 2x+(m+2)y=3 \end{cases}$, on a $D=(m-1)(m+2)-2(m+2)=(m+2)(m-3)$.

**Étape 2 — Déterminer les valeurs interdites.**
Le système admet une solution unique si et seulement si $D\neq 0$, c'est-à-dire $m\neq -2$ et $m\neq 3$.

**Étape 3 — Tester les valeurs proposées.**
Pour $m=0$ et $m=2$, on a bien $m\neq -2$ et $m\neq 3$ : ces valeurs conviennent. Pour $m=3$ et $m=-2$, le déterminant est nul : ces valeurs ne conviennent pas. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $m=0$ » et la proposition B : « $m=2$ ».`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} (m+1)x+(m-1)y=2 \\ (m-1)x+(m+1)y=-2 \end{cases}$, on a $D=(m+1)^2-(m-1)^2=4m$.

**Étape 2 — Examiner $D=0$.**
$D=0$ équivaut à $m=0$. Pour $m=0$, le système devient $x-y=2$ et $-x+y=-2$, c'est-à-dire $x-y=2$ et $x-y=2$ : les deux équations sont équivalentes. Il y a donc une infinité de solutions.

**Étape 3 — Vérifier les autres valeurs.**
Pour $m\neq 0$, $D\neq 0$ et le système admet une unique solution : il n'y a pas d'infinité de solutions. La seule valeur convenable est donc $m=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
  ],
  "2nde-droites-p10-s4": [
    r`**Étape 1 — Calculer les vecteurs.**
$\overrightarrow{AB}(3-1\,;\,6-2)=(2\,;\,4)$ et $\overrightarrow{AC}(4-1\,;\,8-2)=(3\,;\,6)$.

**Étape 2 — Calculer le déterminant.**
$\det(\overrightarrow{AB},\overrightarrow{AC})=2\times 6-3\times 4=12-12=0$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Le déterminant est nul, donc les points $A$, $B$ et $C$ sont alignés. Ils ne forment pas un triangle, $B$ n'est pas le milieu de $[AC]$ (le milieu a pour coordonnées $(2{,}5\,;\,5)$) et les droites $(AB)$ et $(AC)$ sont confondues, pas perpendiculaires. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « Les trois points sont alignés. ».`,
    r`**Étape 1 — Calculer les coordonnées des vecteurs.**
$\overrightarrow{AB}(2-0\,;\,3-0)=(2\,;\,3)$ et $\overrightarrow{AC}(4-0\,;\,7-0)=(4\,;\,7)$.

**Étape 2 — Appliquer la formule du déterminant.**
$\det(\overrightarrow{AB},\overrightarrow{AC})=2\times 7-4\times 3=14-12=2$.

**Étape 3 — Interpréter.**
Le déterminant est non nul : les vecteurs ne sont pas colinéaires et les points $A$, $B$, $C$ ne sont pas alignés.

> **Conclusion.** Le déterminant vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer les vecteurs.**
$\overrightarrow{AB}(2-1\,;\,3-1)=(1\,;\,2)$ et $\overrightarrow{AC}(3-1\,;\,5-1)=(2\,;\,4)$.

**Étape 2 — Calculer le déterminant.**
$\det(\overrightarrow{AB},\overrightarrow{AC})=1\times 4-2\times 2=4-4=0$.

**Étape 3 — Conclure.**
Le déterminant est nul, donc $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires. Les points $A$, $B$ et $C$ sont alignés ; on remarque d'ailleurs que $\overrightarrow{AC}=2\overrightarrow{AB}$.

> **Conclusion.** La réponse est « oui » : les points $A(1\,;\,1)$, $B(2\,;\,3)$ et $C(3\,;\,5)$ sont alignés.`,
    r`**Étape 1 — Calculer le vecteur directeur de $(AB)$.**
$\overrightarrow{AB}(3-1\,;\,4-2)=(2\,;\,2)$.

**Étape 2 — Tester chaque point.**
Pour $C_1(0\,;\,1)$ : $\overrightarrow{AC_1}(-1\,;\,-1)$ et $\det=2\times(-1)-(-1)\times 2=0$ : $C_1$ convient.
Pour $C_2(2\,;\,5)$ : $\overrightarrow{AC_2}(1\,;\,3)$ et $\det=2\times 3-1\times 2=4\neq 0$ : $C_2$ ne convient pas.
Pour $C_3(4\,;\,5)$ : $\overrightarrow{AC_3}(3\,;\,3)$ et $\det=2\times 3-3\times 2=0$ : $C_3$ convient.

**Étape 3 — Tester $C_4$.**
Pour $C_4(-1\,;\,0)$ : $\overrightarrow{AC_4}(-2\,;\,-2)$ et $\det=2\times(-2)-(-2)\times 2=0$ : $C_4$ convient. Les bons points sont $C_1$, $C_3$ et $C_4$, soit A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C_1(0\,;\,1)$ », la proposition C : « $C_3(4\,;\,5)$ » et la proposition D : « $C_4(-1\,;\,0)$ ».`,
    r`**Étape 1 — Appliquer la formule du coefficient directeur.**
Pour $A(1\,;\,2)$ et $B(3\,;\,8)$, on a $m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{8-2}{3-1}$.

**Étape 2 — Calculer.**
$m=\dfrac{6}{2}=3$. L'équation réduite de $(AB)$ est de la forme $y=3x+p$.

**Étape 3 — Vérifier l'alignement de $C$.**
Avec $A(1\,;\,2)$, on trouve $2=3\times 1+p$, soit $p=-1$ : la droite a pour équation $y=3x-1$. Pour $C(0\,;\,-1)$ : $3\times 0-1=-1$, donc $C$ appartient bien à $(AB)$. Le coefficient directeur est $3$.

> **Conclusion.** Le coefficient directeur est $\boxed{3}$.`,
    r`**Étape 1 — Calculer les vecteurs.**
$\overrightarrow{AB}(2-1\,;\,4-2)=(1\,;\,2)$ et $\overrightarrow{AC}(3-1\,;\,7-2)=(2\,;\,5)$.

**Étape 2 — Calculer le déterminant.**
$\det(\overrightarrow{AB},\overrightarrow{AC})=1\times 5-2\times 2=5-4=1\neq 0$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Les vecteurs ne sont pas colinéaires, donc les trois points ne sont pas alignés. Le produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}=1\times 2+2\times 5=12\neq 0$ exclut aussi la perpendicularité. Le milieu de $[AB]$ est $(1{,}5\,;\,3)\neq C$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « Ils ne sont pas alignés. ».`,
    r`**Étape 1 — Calculer les vecteurs.**
$\overrightarrow{AB}(4-1\,;\,5-2)=(3\,;\,3)$ et $\overrightarrow{AC}(k-1\,;\,8-2)=(k-1\,;\,6)$.

**Étape 2 — Écrire la condition d'alignement.**
Les points sont alignés si et seulement si $\det(\overrightarrow{AB},\overrightarrow{AC})=0$, soit $3\times 6-3(k-1)=0$.

**Étape 3 — Résoudre et vérifier.**
$18-3k+3=0$ donne $21-3k=0$, soit $k=7$. Pour $k=7$, $\overrightarrow{AC}(6\,;\,6)=2\overrightarrow{AB}$ : les points sont bien alignés.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Remplacer $x$ et $y$ par les coordonnées de $P$.**
Pour $P(1\,;\,-1)$, le membre de gauche de $d_m$ devient $(m-1)\times 1+(m+2)\times(-1)+3$.

**Étape 2 — Simplifier.**
On obtient $m-1-m-2+3=m-m+(-1-2+3)=0$. L'égalité est vraie pour tout réel $m$.

**Étape 3 — Conclure.**
Le point $P(1\,;\,-1)$ vérifie l'équation de $d_m$ pour toute valeur de $m$ : il appartient à toutes les droites de la famille.

> **Conclusion.** La réponse est « oui » : le point $P(1\,;\,-1)$ appartient à toutes les droites $d_m$.`,
    r`**Étape 1 — Vérifier l'affirmation A.**
Pour $x=1$ et $y=-1$, on a $(m-1)- (m+2)+3=m-1-m-2+3=0$ pour tout $m$. Toutes les droites passent donc par $(1\,;\,-1)$ : A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B : $(m-1\,;\,m+2)=(0\,;\,0)$ imposerait $m=1$ et $m=-2$ simultanément, c'est impossible : B est vraie.
C : la droite $x+y=0$ a pour triplet $(1\,;\,1\,;\,0)$, de terme constant nul, alors que celui de $d_m$ vaut toujours $3$ : C est fausse.

**Étape 3 — Vérifier D.**
D : $d_m$ est horizontale si le coefficient de $x$ est nul, soit $m-1=0$ et $m=1$. Alors $d_1$ a pour équation $3y+3=0$, soit $y=-1$ : c'est bien une droite horizontale. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toutes les droites $d_m$ passent par $(1\,;\,-1)$. », la proposition B : « Pour tout réel $m$, le couple $(m-1\,;\,m+2)$ n'est pas nul. » et la proposition D : « Il existe $m$ tel que $d_m$ soit horizontale. ».`,
    r`**Étape 1 — Écrire la condition d'horizontalité.**
Une droite d'équation $ax+by+c=0$ est horizontale si et seulement si $a=0$ et $b\neq 0$. Ici $a=m-1$ et $b=m+2$.

**Étape 2 — Résoudre.**
$a=0$ donne $m-1=0$, soit $m=1$. Pour cette valeur, $b=m+2=3\neq 0$, donc la condition est bien remplie.

**Étape 3 — Vérifier.**
Pour $m=1$, l'équation devient $0x+3y+3=0$, soit $y=-1$. C'est bien une droite horizontale, de coefficient directeur nul.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer les vecteurs.**
$\overrightarrow{AB}(3-1\,;\,m-2)=(2\,;\,m-2)$ et $\overrightarrow{AC}(4-1\,;\,5-2)=(3\,;\,3)$.

**Étape 2 — Écrire la condition d'alignement.**
Les points sont alignés si et seulement si $\det(\overrightarrow{AB},\overrightarrow{AC})=0$, soit $2\times 3-3(m-2)=0$.

**Étape 3 — Résoudre et éliminer les autres propositions.**
On développe : $6-3m+6=0$, donc $12-3m=0$ et $m=4$. Pour $m=4$, $\overrightarrow{AB}(2\,;\,2)$ et $\overrightarrow{AC}(3\,;\,3)$ sont colinéaires. Les valeurs $3$, $5$ et $0$ ne conviennent pas. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $m=4$ ».`,
    r`**Étape 1 — Calculer les vecteurs.**
$\overrightarrow{AB}(m-1\,;\,1-0)=(m-1\,;\,1)$ et $\overrightarrow{AC}(m+2-1\,;\,3-0)=(m+1\,;\,3)$.

**Étape 2 — Écrire le déterminant.**
$\det(\overrightarrow{AB},\overrightarrow{AC})=(m-1)\times 3-(m+1)\times 1=3m-3-m-1=2m-4$.

**Étape 3 — Résoudre et vérifier.**
$2m-4=0$ donne $m=2$. Alors $B(2\,;\,1)$, $C(4\,;\,3)$, $\overrightarrow{AB}(1\,;\,1)$ et $\overrightarrow{AC}(3\,;\,3)=3\overrightarrow{AB}$ : les points sont bien alignés.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Écrire la condition d'appartenance.**
La droite $x+y=0$ appartiendrait à la famille s'il existait $m$ tel que les triplets $(m-1\,;\,m+2\,;\,3)$ et $(1\,;\,1\,;\,0)$ soient proportionnels.

**Étape 2 — Comparer les termes constants.**
Le terme constant de $d_m$ vaut toujours $3$, tandis que celui de $x+y=0$ vaut $0$. La proportionnalité imposerait $3=\mu\times 0=0$, ce qui est impossible.

**Étape 3 — Conclure.**
Aucune valeur de $m$ ne donne l'équation $x+y=0$ : cette droite n'appartient pas à la famille, même si elle passe par le point fixe $(1\,;\,-1)$.

> **Conclusion.** La réponse est « non » : la droite $x+y=0$ n'appartient pas à la famille $d_m$.`,
    r`**Étape 1 — Déterminer la droite $(AB)$.**
$\overrightarrow{AB}(4-1\,;\,8-2)=(3\,;\,6)$, donc le coefficient directeur est $\dfrac{6}{3}=2$. Avec $A(1\,;\,2)$, l'équation est $y=2x$ puisque $2=2\times 1$.

**Étape 2 — Tester $C_1$ et $C_2$.**
$C_1(0\,;\,0)$ : $0=2\times 0$, donc $C_1$ convient. $C_2(2\,;\,5)$ : $2\times 2=4\neq 5$, donc $C_2$ ne convient pas.

**Étape 3 — Tester $C_3$ et $C_4$.**
$C_3(3\,;\,6)$ : $6=2\times 3$, donc $C_3$ convient. $C_4(-1\,;\,-2)$ : $-2=2\times(-1)$, donc $C_4$ convient. Les bons points sont $C_1$, $C_3$ et $C_4$, soit A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C_1(0\,;\,0)$ », la proposition C : « $C_3(3\,;\,6)$ » et la proposition D : « $C_4(-1\,;\,-2)$ ».`,
    r`**Étape 1 — Remplacer $x$ et $y$ par les coordonnées de $A$.**
Pour $A(2\,;\,1)$, l'équation de $d_m$ devient $(m-1)\times 2+(m+2)\times 1+3=0$.

**Étape 2 — Développer et réduire.**
On obtient $2m-2+m+2+3=0$, soit $3m+3=3(m+1)=0$.

**Étape 3 — Résoudre et vérifier.**
$3m+3=0$ donne $m=-1$. Pour $m=-1$, $d_{-1}$ a pour équation $-2x+y+3=0$ ; pour $A(2\,;\,1)$ : $-4+1+3=0$. La valeur convient.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Identifier le point fixe.**
Pour tout $m$, $(m-1)\times 1+(m+2)\times(-1)+3=m-1-m-2+3=0$. Toutes les droites $d_m$ passent donc par $P(1\,;\,-1)$.

**Étape 2 — Tester A, B et C.**
A : $x=1$ s'obtient pour $m=-2$, car $d_{-2} : -3x+3=0$. A appartient à la famille.
B : $y=-1$ s'obtient pour $m=1$, car $d_1 : 3y+3=0$. B appartient à la famille.
C : $-x+2y+3=0$ est $d_0$, donc C appartient à la famille.

**Étape 3 — Tester D.**
D : $x+y=0$ a un terme constant nul, alors que celui de $d_m$ vaut toujours $3$. Aucune valeur de $m$ ne peut donner cette droite : D n'appartient pas à la famille. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $x+y=0$ ».`,
    r`**Étape 1 — Lire les vecteurs normaux.**
Pour $d_m : (m-1)x+(m+2)y+3=0$, un vecteur normal est $(m-1\,;\,m+2)$. Pour $\Delta : x+2y=0$, un vecteur normal est $(1\,;\,2)$.

**Étape 2 — Écrire la condition d'orthogonalité.**
Les deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux : $(m-1)\times 1+(m+2)\times 2=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $m-1+2m+4=0$, soit $3m+3=0$ et $m=-1$. Pour $m=-1$, $d_{-1} : -2x+y+3=0$ a pour normale $(-2\,;\,1)$, et $(-2)\times 1+1\times 2=0$. La valeur convient.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Montrer que $P$ appartient à toutes les droites.**
Pour $P(1\,;\,-1)$ : $(m-1)\times 1+(m+2)\times(-1)+3=m-1-m-2+3=0$ pour tout $m$. Toutes les droites $d_m$ passent donc par $P$.

**Étape 2 — Montrer que les droites sont distinctes.**
Si $d_m=d_n$, les triplets $(m-1\,;\,m+2\,;\,3)$ et $(n-1\,;\,n+2\,;\,3)$ sont proportionnels. Comme leurs termes constants sont égaux à $3$, le rapport vaut $1$, donc $m-1=n-1$ et $m=n$. Ainsi, deux droites $d_m$ et $d_n$ sont distinctes dès que $m\neq n$.

**Étape 3 — Conclure.**
Deux droites distinctes passant par $P$ ne peuvent se rencontrer qu'en $P$ : si elles avaient un autre point commun, elles seraient confondues. Le point $P(1\,;\,-1)$ est donc l'unique point commun à toutes les droites de la famille.

> **Conclusion.** La réponse est « oui » : $P(1\,;\,-1)$ est l'unique point commun à toutes les droites $d_m$.`,
    r`**Étape 1 — Caractériser les droites de la famille.**
Une droite d'équation $ax+by+3=0$ appartient à la famille si et seulement s'il existe $m$ tel que $a=m-1$ et $b=m+2$. En soustrayant, on obtient la condition nécessaire $b-a=3$. Elle est aussi suffisante : $m=a+1$ donne alors $m+2=a+3=b$.

**Étape 2 — Tester A et B.**
A : $2x+5y+3=0$, ici $a=2$ et $b=5$, donc $b-a=3$ : A appartient à la famille (avec $m=3$).
B : $-x+2y+3=0$, ici $a=-1$ et $b=2$, donc $b-a=3$ : B appartient à la famille (avec $m=0$).

**Étape 3 — Tester C et D.**
C : $3x+5y+3=0$, $b-a=5-3=2\neq 3$ : C n'appartient pas à la famille.
D : $x-y+3=0$, $b-a=-1-1=-2\neq 3$ : D n'appartient pas à la famille. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x+5y+3=0$ » et la proposition B : « $-x+2y+3=0$ ».`,
    r`**Étape 1 — Exprimer le coefficient directeur.**
Si $m\neq -2$, on isole $y$ dans $(m-1)x+(m+2)y+3=0$ : $y=-\dfrac{m-1}{m+2}x-\dfrac{3}{m+2}$. Le coefficient directeur est donc $-\dfrac{m-1}{m+2}$.

**Étape 2 — Imposer la valeur $-2$.**
On résout $-\dfrac{m-1}{m+2}=-2$, soit $-\dfrac{m-1}{m+2}+2=0$. En réduisant au même dénominateur : $\dfrac{-(m-1)+2(m+2)}{m+2}=\dfrac{m+5}{m+2}=0$.

**Étape 3 — Résoudre et vérifier.**
$m+5=0$ donne $m=-5$, valeur différente de $-2$. Pour $m=-5$, $d_{-5} : -6x-3y+3=0$, soit $2x+y-1=0$ ou $y=-2x+1$ : le coefficient directeur est bien $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-5}$.`,
  ],
  "2nde-droites-p11-s0": [
    r`**Étape 1 — Interpréter l'équation $x = 4$.**
Une droite d'équation $x = k$ est l'ensemble des points dont l'abscisse vaut $k$. Ici, tous les points de la droite ont pour abscisse $4$ et leur ordonnée est quelconque : la droite est verticale, parallèle à l'axe des ordonnées.

**Étape 2 — Identifier le coefficient directeur.**
Une droite non verticale a une équation de la forme $y = mx + p$, ce qui permet d'exprimer $y$ en fonction de $x$. L'équation $x = 4$ ne permet pas d'écrire $y$ en fonction de $x$ : la droite n'a pas de coefficient directeur (sa pente n'est pas un nombre réel).

**Étape 3 — Éliminer les autres propositions.**
B décrit une droite horizontale, d'équation $y = \text{constante}$, ce qui n'est pas le cas ici. C et D attribuent un coefficient directeur à une droite verticale, ce qui est faux. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « C'est une droite verticale, sans coefficient directeur. ».`,
    r`**Étape 1 — Reconnaître la forme réduite.**
L'équation $y = 5x - 7$ est de la forme $y = mx + p$, avec $m = 5$ pour coefficient directeur et $p$ pour ordonnée à l'origine. On lit directement $p = -7$.

**Étape 2 — Interpréter graphiquement.**
L'ordonnée à l'origine est l'ordonnée du point où la droite coupe l'axe des ordonnées, c'est-à-dire le point d'abscisse $0$. Ici, pour $x = 0$, $y = 5 \times 0 - 7 = -7$ : la droite passe par $(0\,;\,-7)$.

**Étape 3 — Vérifier.**
Le coefficient directeur $5$ n'intervient pas dans l'ordonnée à l'origine : il indique seulement que l'ordonnée augmente de $5$ quand l'abscisse augmente de $1$. L'ordonnée à l'origine est bien $-7$.

> **Conclusion.** L'ordonnée à l'origine de la droite est $\boxed{-7}$.`,
    r`**Étape 1 — Isoler $y$ en fonction de $x$.**
L'équation est $3x + 2y - 5 = 0$. On écrit :
$$2y = -3x + 5, \qquad\text{puis}\qquad y = -\frac{3}{2}x + \frac{5}{2}.$$
La droite est donc non verticale et son coefficient directeur se lit devant $x$.

**Étape 2 — Utiliser la formule $m = -\frac{a}{b}$.**
Dans l'équation cartésienne $ax + by + c = 0$, on a ici $a = 3$ et $b = 2$. Donc :
$$m = -\frac{a}{b} = -\frac{3}{2}.$$

**Étape 3 — Éliminer les autres propositions.**
A donne $\frac{3}{2}$, signe opposé. C donne $-3$, qui oublie la division par $b = 2$. D donne $\frac{2}{3}$, qui échange $a$ et $b$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{3}{2}$ ».`,
    r`**Étape 1 — Identifier $a$, $b$ et $c$.**
L'équation $5x - 2y + 8 = 0$ est de la forme $ax + by + c = 0$ avec $a = 5$, $b = -2$ et $c = 8$. Comme $b \neq 0$, l'ordonnée à l'origine est $p = -\frac{c}{b}$.

**Étape 2 — Calculer $p$.**
$$p = -\frac{8}{-2} = \frac{8}{2} = 4.$$

**Étape 3 — Vérifier en isolant $y$.**
On a $-2y = -5x - 8$, donc en divisant par $-2$ : $y = \frac{5}{2}x + 4$. L'ordonnée à l'origine est bien $4$ ; la droite coupe l'axe des ordonnées en $(0\,;\,4)$.

> **Conclusion.** L'ordonnée à l'origine de la droite est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la forme d'une droite verticale.**
Une droite verticale est parallèle à l'axe des ordonnées : tous ses points ont la même abscisse $k$ et une ordonnée quelconque. Son équation est donc $x = k$. Une droite horizontale, elle, a pour équation $y = k$.

**Étape 2 — Tester chaque équation.**
- A : $x = 3$ est de la forme $x = k$, donc c'est une droite verticale.
- B : $y = 3$ est de la forme $y = k$, donc c'est une droite horizontale.
- C : $x = -1$ est de la forme $x = k$, donc c'est une droite verticale.
- D : $y = 2x$ est de la forme $y = mx + p$ avec $m = 2$ : c'est une droite oblique, non verticale.

**Étape 3 — Conclure.**
Les équations des propositions A et C représentent des droites verticales ; B et D non.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x = 3$ » et la proposition C : « $x = -1$ ».`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Avec $A(1\,;\,2)$ et $B(3\,;\,6)$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{6 - 2}{3 - 1} = \frac{4}{2} = 2.$$
La droite a donc une équation de la forme $y = 2x + p$.

**Étape 2 — Calculer $p$ avec le point $A$.**
On utilise $p = y_A - m x_A$ :
$$p = 2 - 2 \times 1 = 2 - 2 = 0.$$
L'équation est donc $y = 2x$.

**Étape 3 — Vérifier avec $B$ et éliminer les autres propositions.**
Pour $x = 3$, $2 \times 3 = 6$, ce qui correspond à l'ordonnée de $B$. B donne $y = 2x + 1$, qui vaut $3$ en $x = 1$ et non $2$. C donne $y = 3x - 1$, qui vaut $2$ en $x = 1$ mais $8$ en $x = 3$. D donne $y = x + 1$, qui vaut $2$ en $x = 1$ mais $4$ en $x = 3$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $y = 2x$ ».`,
    r`**Étape 1 — Rappeler la formule du coefficient directeur.**
Pour deux points distincts $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ avec $x_A \neq x_B$, le coefficient directeur de $(AB)$ est :
$$m = \frac{y_B - y_A}{x_B - x_A}.$$

**Étape 2 — Appliquer la formule.**
Ici $A(-2\,;\,5)$ et $B(1\,;\,-1)$ :
$$m = \frac{-1 - 5}{1 - (-2)} = \frac{-6}{1 + 2} = \frac{-6}{3} = -2.$$

**Étape 3 — Contrôler le résultat.**
On pouvait aussi écrire $m = \frac{5 - (-1)}{-2 - 1} = \frac{6}{-3} = -2$ : le signe ne dépend pas de l'ordre choisi si l'on soustrait dans le même ordre en haut et en bas. La droite descend, ce qui est cohérent avec un coefficient directeur négatif.

> **Conclusion.** Le coefficient directeur de la droite est $\boxed{-2}$.`,
    r`**Étape 1 — Utiliser les formules $m = -\frac{a}{b}$ et $p = -\frac{c}{b}$.**
Pour $2x - 3y + 6 = 0$, on a $a = 2$, $b = -3$ et $c = 6$. Comme $b \neq 0$ :
$$m = -\frac{2}{-3} = \frac{2}{3}, \qquad p = -\frac{6}{-3} = 2.$$

**Étape 2 — Vérifier en isolant $y$.**
On écrit $-3y = -2x - 6$, puis en divisant par $-3$ :
$$y = \frac{2}{3}x + 2.$$
On retrouve bien $m = \frac{2}{3}$ et $p = 2$.

**Étape 3 — Éliminer les autres propositions.**
A donne $p = -2$, signe erroné. B donne $m = -\frac{2}{3}$, signe erroné. D donne $p = 6$, qui est la valeur de $c$ et non l'ordonnée à l'origine. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $m = \frac{2}{3}$ et $p = 2$ ».`,
    r`**Étape 1 — Écrire l'équation de la droite.**
La droite a pour coefficient directeur $-4$, donc son équation est de la forme :
$$y = -4x + p.$$
On utilise le point $A(2\,;\,3)$ pour déterminer $p$.

**Étape 2 — Calculer $p$.**
Comme $A$ appartient à la droite, $3 = -4 \times 2 + p$, soit $3 = -8 + p$. Donc :
$$p = 3 + 8 = 11.$$
L'équation est $y = -4x + 11$.

**Étape 3 — Vérifier.**
Pour $x = 2$, $-4 \times 2 + 11 = -8 + 11 = 3$, ce qui correspond à l'ordonnée de $A$. L'ordonnée à l'origine est bien $11$, point $(0\,;\,11)$.

> **Conclusion.** L'ordonnée à l'origine de la droite est $\boxed{11}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Une droite verticale a une équation de la forme $x = k$. Elle n'est pas la représentation d'une fonction affine et ne possède pas de coefficient directeur. Ici $x = 5$ est verticale, donc elle n'a pas de coefficient directeur. A est vraie.

**Étape 2 — Éliminer la proposition B et vérifier la proposition C.**
B est fausse : seules les droites non verticales ont une équation de la forme $y = mx + p$ ; la droite $x = 5$ ne peut pas s'écrire ainsi. C est vraie : $y = 7$ est de la forme $y = p$ avec $p = 7$, c'est une droite horizontale.

**Étape 3 — Éliminer la proposition D.**
La droite $x = 5$ est constituée des points dont l'abscisse vaut $5$. Le point $(0\,;\,5)$ a pour abscisse $0 \neq 5$ : il n'appartient pas à cette droite. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x = 5$ n'a pas de coefficient directeur. » et la proposition C : « La droite d'équation $y = 7$ est horizontale. ».`,
    r`**Étape 1 — Identifier les coefficients.**
L'équation $4x + 2y - 6 = 0$ s'écrit sous la forme $ax + by + c = 0$ avec $a = 4$, $b = 2$ et $c = -6$. Comme $b \neq 0$, l'ordonnée à l'origine vaut $p = -\frac{c}{b}$.

**Étape 2 — Calculer $p$.**
$$p = -\frac{-6}{2} = \frac{6}{2} = 3.$$

**Étape 3 — Vérifier.**
En isolant $y$ : $2y = -4x + 6$, donc $y = -2x + 3$. L'ordonnée à l'origine est bien $3$ ; le coefficient directeur est $-2$. La droite coupe l'axe des ordonnées au point $(0\,;\,3)$.

> **Conclusion.** L'ordonnée à l'origine de la droite est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la formule du cours.**
Pour une droite passant par $A(x_A\,;\,y_A)$ et de vecteur directeur $\vec{u}(p\,;\,q)$, une équation cartésienne est :
$$-qx + py + (qx_A - py_A) = 0.$$
Ici $A(1\,;\,3)$ et $\vec{u}(2\,;\,-1)$, donc $p = 2$, $q = -1$, $x_A = 1$ et $y_A = 3$.

**Étape 2 — Remplacer dans la formule.**
$$-(-1)x + 2y + \big((-1) \times 1 - 2 \times 3\big) = 0,$$
ce qui donne :
$$x + 2y + (-1 - 6) = 0 \iff x + 2y - 7 = 0.$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
Le point $A(1\,;\,3)$ vérifie l'équation : $1 + 2 \times 3 - 7 = 1 + 6 - 7 = 0$. Le vecteur $\vec{u}(2\,;\,-1)$ doit être orthogonal au vecteur normal $(1\,;\,2)$ : $1 \times 2 + 2 \times (-1) = 0$, c'est vérifié. Les autres propositions ne contiennent pas les bonnes coordonnées normales. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x + 2y - 7 = 0$ ».`,
    r`**Étape 1 — Observer les abscisses des deux points.**
Les points $A(2\,;\,-1)$ et $B(2\,;\,5)$ ont la même abscisse $x_A = x_B = 2$. La droite $(AB)$ est donc verticale : elle est formée des points d'abscisse $2$ et a pour équation $x = 2$.

**Étape 2 — Justifier l'absence de coefficient directeur.**
La formule $m = \frac{y_B - y_A}{x_B - x_A}$ ferait intervenir $x_B - x_A = 2 - 2 = 0$, et l'on ne peut pas diviser par $0$. Cela confirme que la droite est verticale et n'a pas de coefficient directeur.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Les points $A$ et $B$ vérifient tous deux $x = 2$. A propose $y = 2$ (droite horizontale), C propose $y = 3x - 7$ : elle passe par $A$ car $3 \times 2 - 7 = -1$, mais pas par $B$ car $3 \times 2 - 7 = -1 \neq 5$. D propose $x = -2$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $x = 2$ ».`,
    r`**Étape 1 — Observer les ordonnées des deux points.**
Les points $A(-1\,;\,4)$ et $B(3\,;\,4)$ ont la même ordonnée $y = 4$. La droite $(AB)$ est donc horizontale, parallèle à l'axe des abscisses, et son équation est $y = 4$.

**Étape 2 — Calculer le coefficient directeur.**
On peut appliquer la formule :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{4 - 4}{3 - (-1)} = \frac{0}{4} = 0.$$
Une droite horizontale a bien un coefficient directeur nul, et son équation est $y = 0 \times x + 4 = 4$.

**Étape 3 — Éliminer les autres propositions.**
B propose $x = 4$, droite verticale. C propose $y = 4x$, oblique passant par l'origine et non par $A$ (pour $x = -1$, $y = -4 \neq 4$). D propose $x = -1$, droite verticale passant par $A$ seulement. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $y = 4$ ».`,
    r`**Étape 1 — Transformer l'équation de référence.**
L'équation $y = -2x + 3$ équivaut à $2x + y - 3 = 0$ en ramenant tous les termes dans le membre de gauche. La proposition A est donc équivalente.

**Étape 2 — Reconnaître les équations multiples.**
Une équation obtenue en multipliant les deux membres par un nombre non nul est équivalente.
- B : $4x + 2y - 6 = 2(2x + y - 3)$, donc B est équivalente à $2x + y - 3 = 0$, et donc à $y = -2x + 3$.
- D : $y + 2x - 3 = 0$ s'écrit $2x + y - 3 = 0$, c'est exactement la même équation que A. D est équivalente.

**Étape 3 — Éliminer la proposition C.**
C donne $2x - y + 3 = 0$, soit $y = 2x + 3$ : le coefficient directeur est $2$ au lieu de $-2$. Le point $(0\,;\,3)$ est commun, mais les droites sont différentes (elles se coupent en ce point). C n'est pas équivalente.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x + y - 3 = 0$ », la proposition B : « $4x + 2y - 6 = 0$ » et la proposition D : « $y + 2x - 3 = 0$ ».`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Avec $A(2\,;\,-1)$ et $B(5\,;\,2)$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{2 - (-1)}{5 - 2} = \frac{3}{3} = 1.$$

**Étape 2 — Calculer l'ordonnée à l'origine.**
On utilise $p = y_A - m x_A$ :
$$p = -1 - 1 \times 2 = -3.$$
La droite a donc pour équation $y = x - 3$.

**Étape 3 — Vérifier et calculer $m + p$.**
Pour $B(5\,;\,2)$ : $5 - 3 = 2$, ce qui est correct. On a alors :
$$m + p = 1 + (-3) = -2.$$

> **Conclusion.** La valeur de $m + p$ est $\boxed{-2}$.`,
    r`**Étape 1 — Identifier $p$, $q$ et les coordonnées de $A$.**
Le vecteur directeur est $\vec{u}(-1\,;\,3)$, donc avec la notation $\vec{u}(p\,;\,q)$ on a $p = -1$ et $q = 3$. Le point est $A(1\,;\,2)$, donc $x_A = 1$ et $y_A = 2$.

**Étape 2 — Appliquer la formule $-qx + py + (qx_A - py_A) = 0$.**
$$-3x + (-1)y + \big(3 \times 1 - (-1) \times 2\big) = 0,$$
ce qui donne :
$$-3x - y + (3 + 2) = 0 \iff -3x - y + 5 = 0.$$
En multipliant par $-1$, on obtient $3x + y - 5 = 0$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Le point $A(1\,;\,2)$ vérifie $3 \times 1 + 2 - 5 = 0$. Le vecteur normal est $(3\,;\,1)$ ; son produit scalaire avec $\vec{u}(-1\,;\,3)$ vaut $3 \times (-1) + 1 \times 3 = 0$, donc $\vec{u}$ est bien un vecteur directeur. B et C ne contiennent pas $A$, et A a pour vecteur normal $(1\,;\,-3)$, non orthogonal à $\vec{u}$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $3x + y - 5 = 0$ ».`,
    r`**Étape 1 — Traduire « axe des abscisses ».**
L'axe des abscisses est l'ensemble des points de coordonnées $(x\,;\,0)$ : leur ordonnée est nulle. Le point d'intersection cherché vérifie donc l'équation de la droite avec $y = 0$.

**Étape 2 — Résoudre l'équation obtenue.**
En remplaçant $y$ par $0$ dans $2x + 3y - 6 = 0$ :
$$2x + 3 \times 0 - 6 = 0 \iff 2x - 6 = 0 \iff 2x = 6 \iff x = 3.$$
Le point d'intersection est donc $(3\,;\,0)$.

**Étape 3 — Vérifier.**
On contrôle que $(3\,;\,0)$ appartient à la droite : $2 \times 3 + 3 \times 0 - 6 = 6 - 6 = 0$. Son abscisse est bien $3$.

> **Conclusion.** L'abscisse du point d'intersection avec l'axe des abscisses est $\boxed{3}$.`,
    r`**Étape 1 — Déterminer l'équation de la droite $(AB)$.**
Avec $A(1\,;\,-2)$ et $B(4\,;\,7)$ :
$$m = \frac{7 - (-2)}{4 - 1} = \frac{9}{3} = 3.$$
Puis $p = y_A - m x_A = -2 - 3 \times 1 = -5$. L'équation de $d$ est donc $y = 3x - 5$.

**Étape 2 — Utiliser l'appartenance de $M(3\,;\,k)$.**
Le point $M$ appartient à $d$ si et seulement si son ordonnée $k$ est égale à $3 \times 3 - 5$ :
$$k = 9 - 5 = 4.$$

**Étape 3 — Vérifier.**
On contrôle que $M(3\,;\,4)$ est bien aligné avec $A$ et $B$ : le coefficient directeur entre $A$ et $M$ vaut $\frac{4 - (-2)}{3 - 1} = \frac{6}{2} = 3$, le même qu'entre $A$ et $B$. La valeur de $k$ est donc correcte.

> **Conclusion.** La valeur de $k$ est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tout réel $k$, l'équation $x = k$ est l'ensemble des points d'abscisse $k$ et d'ordonnée quelconque : c'est une droite verticale, parallèle à l'axe des ordonnées. A est vraie.

**Étape 2 — Éliminer la proposition B et la proposition C.**
- B : une droite verticale, d'équation $x = k$, ne peut pas s'écrire $y = mx + p$ ; elle n'a pas de coefficient directeur. B est fausse.
- C : dans $ax + by + c = 0$, si $a = b = 0$, l'équation devient $c = 0$, qui ne définit pas une droite (ensemble vide si $c \neq 0$, plan entier si $c = 0$). La condition est $(a\,;\,b) \neq (0\,;\,0)$. C est fausse.

**Étape 3 — Vérifier la proposition D.**
Si $b \neq 0$, on isole $y$ : $by = -ax - c$, donc $y = -\frac{a}{b}x - \frac{c}{b}$. Le coefficient directeur est bien $-\frac{a}{b}$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $x = k$ représente une droite verticale pour tout réel $k$. » et la proposition D : « Si $b \neq 0$, la droite $ax + by + c = 0$ a pour coefficient directeur $-\frac{a}{b}$. ».`,
  ],
  "2nde-droites-p11-s1": [
    r`**Étape 1 — Rappeler la formule du vecteur directeur.**
Pour une droite d'équation cartésienne $ax + by + c = 0$, le vecteur de coordonnées $(-b\,;\,a)$ est un vecteur directeur de la droite. Ici $a = 2$ et $b = 3$, donc :
$$\vec{u}(-b\,;\,a) = (-3\,;\,2).$$

**Étape 2 — Vérifier l'orthogonalité avec le vecteur normal.**
Le vecteur normal est $\vec{n}(a\,;\,b) = (2\,;\,3)$. On calcule le produit scalaire :
$$\vec{u} \cdot \vec{n} = (-3) \times 2 + 2 \times 3 = -6 + 6 = 0.$$
Le vecteur $(-3\,;\,2)$ est bien orthogonal à $\vec{n}$, donc c'est un vecteur directeur de $d$.

**Étape 3 — Éliminer les autres propositions.**
A $(2\,;\,3)$ est le vecteur normal, pas un vecteur directeur. Pour C $(2\,;\,-3)$, le produit scalaire avec $(2\,;\,3)$ vaut $4 - 9 = -5 \neq 0$ ; pour D $(3\,;\,2)$, il vaut $6 + 6 = 12 \neq 0$ : aucun de ces deux vecteurs n'est directeur. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(-3\,;\,2)$ ».`,
    r`**Étape 1 — Identifier le coefficient directeur.**
L'équation $y = -2x + 5$ est de la forme $y = mx + p$ avec $m = -2$ et $p = 5$. Pour une droite non verticale d'équation $y = mx + p$, le vecteur $\vec{u}(1\,;\,m)$ est un vecteur directeur.

**Étape 2 — Lire les coordonnées du vecteur.**
Ici $\vec{u}(1\,;\,m) = (1\,;\,-2)$. Le nombre $m$ cherché est donc la deuxième coordonnée, soit $-2$.

**Étape 3 — Vérifier.**
On peut aussi écrire $-2x - y + 5 = 0$, c'est-à-dire $2x + y - 5 = 0$ avec $a = 2$, $b = 1$. La formule $(-b\,;\,a)$ donne $(-1\,;\,2)$, qui est l'opposé de $(1\,;\,-2)$ : c'est bien un vecteur directeur de même direction. La valeur de $m$ est $-2$.

> **Conclusion.** La valeur de $m$ est $\boxed{-2}$.`,
    r`**Étape 1 — Appliquer la formule du vecteur normal.**
Pour une droite d'équation $ax + by + c = 0$, le vecteur de coordonnées $(a\,;\,b)$ est un vecteur normal. Ici $a = 3$ et $b = -4$, donc :
$$\vec{n}(a\,;\,b) = (3\,;\,-4).$$

**Étape 2 — Vérifier avec un vecteur directeur.**
Un vecteur directeur est $\vec{u}(-b\,;\,a) = (4\,;\,3)$. On calcule :
$$\vec{n} \cdot \vec{u} = 3 \times 4 + (-4) \times 3 = 12 - 12 = 0.$$
Les deux vecteurs sont orthogonaux, ce qui confirme que $\vec{n}(3\,;\,-4)$ est normal à la droite.

**Étape 3 — Éliminer les autres propositions.**
A $(-4\,;\,3)$ et D $(-3\,;\,4)$ ne sont pas proportionnels à $(3\,;\,-4)$ : ce sont des candidats vecteurs directeurs, pas normaux. B $(4\,;\,3)$ non plus. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(3\,;\,-4)$ ».`,
    r`**Étape 1 — Rappeler la formule de l'abscisse à l'origine.**
Pour une droite non verticale d'équation $y = mx + p$ avec $m \neq 0$, l'abscisse à l'origine est l'abscisse du point où la droite coupe l'axe des abscisses (donc $y = 0$) :
$$x_0 = -\frac{p}{m}.$$

**Étape 2 — Appliquer la formule.**
Ici $m = 2$ et $p = -6$, donc :
$$x_0 = -\frac{-6}{2} = \frac{6}{2} = 3.$$

**Étape 3 — Vérifier.**
Le point d'intersection avec l'axe des abscisses est $(3\,;\,0)$. En remplaçant $x$ par $3$ dans $y = 2x - 6$, on obtient $2 \times 3 - 6 = 0$. L'abscisse à l'origine est bien $3$.

> **Conclusion.** L'abscisse à l'origine de la droite est $\boxed{3}$.`,
    r`**Étape 1 — Déterminer un vecteur directeur de référence.**
Pour la droite $d : x - 2y + 4 = 0$, on a $a = 1$ et $b = -2$. La formule $(-b\,;\,a)$ donne le vecteur directeur :
$$\vec{u}(-b\,;\,a) = (2\,;\,1).$$

**Étape 2 — Reconnaître les multiples non nuls.**
Tout vecteur colinéaire non nul à $\vec{u}(2\,;\,1)$ est aussi un vecteur directeur de $d$.
- A $(2\,;\,1)$ est exactement $\vec{u}$ : convient.
- B $(4\,;\,2) = 2\vec{u}$ : convient.
- C $(-2\,;\,-1) = -\vec{u}$ : convient.
- D $(1\,;\,2)$ : son déterminant avec $\vec{u}$ vaut $2 \times 2 - 1 \times 1 = 3 \neq 0$, les vecteurs ne sont pas colinéaires : ne convient pas.

**Étape 3 — Conclure.**
Les vecteurs des propositions A, B et C sont des vecteurs directeurs de $d$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(2\,;\,1)$ », la proposition B : « $(4\,;\,2)$ » et la proposition C : « $(-2\,;\,-1)$ ».`,
    r`**Étape 1 — Appliquer la formule du vecteur normal.**
Pour une droite non verticale d'équation $y = mx + p$, le vecteur de coordonnées $(m\,;\,-1)$ est un vecteur normal. Ici $m = -3$, donc :
$$\vec{n}(m\,;\,-1) = (-3\,;\,-1).$$

**Étape 2 — Vérifier avec un vecteur directeur.**
La droite $y = -3x + 2$ a pour vecteur directeur $\vec{u}(1\,;\,m) = (1\,;\,-3)$. On calcule le produit scalaire :
$$\vec{n} \cdot \vec{u} = (-3) \times 1 + (-1) \times (-3) = -3 + 3 = 0.$$
Le vecteur $(-3\,;\,-1)$ est bien orthogonal à la droite.

**Étape 3 — Éliminer les autres propositions.**
A $(1\,;\,-3)$ est un vecteur directeur, pas normal. C $(3\,;\,-1)$ et D $(1\,;\,3)$ ne sont pas proportionnels à $(-3\,;\,-1)$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(-3\,;\,-1)$ ».`,
    r`**Étape 1 — Identifier $m$ et $p$.**
La droite a pour équation $y = 3x + 6$, de la forme $y = mx + p$ avec $m = 3$ et $p = 6$. Comme $m \neq 0$, l'abscisse à l'origine existe et vaut $x_0 = -\frac{p}{m}$.

**Étape 2 — Calculer $x_0$.**
$$x_0 = -\frac{6}{3} = -2.$$

**Étape 3 — Vérifier.**
Le point d'intersection avec l'axe des abscisses est $(-2\,;\,0)$. En remplaçant $x$ par $-2$ dans $y = 3x + 6$ : $3 \times (-2) + 6 = -6 + 6 = 0$. L'abscisse à l'origine est bien $-2$.

> **Conclusion.** L'abscisse à l'origine de la droite est $\boxed{-2}$.`,
    r`**Étape 1 — Repérer $a$ et $b$ dans l'équation cartésienne.**
L'équation $4x - y + 2 = 0$ est de la forme $ax + by + c = 0$ avec $a = 4$, $b = -1$ et $c = 2$. Un vecteur directeur est $\vec{u}(-b\,;\,a)$.

**Étape 2 — Calculer ses coordonnées.**
$$\vec{u}(-b\,;\,a) = (-(-1)\,;\,4) = (1\,;\,4).$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
Le vecteur normal est $\vec{n}(4\,;\,-1)$. On contrôle : $(1\,;\,4) \cdot (4\,;\,-1) = 4 - 4 = 0$. A $(4\,;\,-1)$ est le vecteur normal ; C $(-1\,;\,4)$ et D $(4\,;\,1)$ ne sont pas colinéaires à $(1\,;\,4)$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(1\,;\,4)$ ».`,
    r`**Étape 1 — Lire le vecteur normal.**
Pour la droite $d : 2x + 5y - 10 = 0$, on a $a = 2$ et $b = 5$. Le vecteur normal donné par le cours est $\vec{n}(a\,;\,b) = (2\,;\,5)$.

**Étape 2 — Identifier $k$.**
Le vecteur $\vec{n}(2\,;\,k)$ est un vecteur normal à $d$ si et seulement s'il est colinéaire au vecteur $(2\,;\,5)$. Comme la première coordonnée est la même ($2$), le coefficient de colinéarité vaut $1$, donc $k = 5$.

**Étape 3 — Vérifier.**
Tout multiple non nul de $(2\,;\,5)$ est normal à $d$. Le vecteur $(2\,;\,5)$ est bien orthogonal au vecteur directeur $(-5\,;\,2)$ car $2 \times (-5) + 5 \times 2 = -10 + 10 = 0$. La valeur de $k$ est donc $5$.

> **Conclusion.** La valeur de $k$ est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La droite $d$ a pour équation $y = 2x - 3$, donc $m = 2$ et $p = -3$.
- A : un vecteur directeur est $\vec{u}(1\,;\,m) = (1\,;\,2)$. A est vraie.
- B : un vecteur normal est $\vec{n}(m\,;\,-1) = (2\,;\,-1)$. B est vraie.

**Étape 2 — Vérifier la proposition C.**
Le vecteur $\vec{v}(-4\,;\,2)$ vérifie $\vec{v} = -2 \times (2\,;\,-1)$. C'est un multiple non nul du vecteur normal $(2\,;\,-1)$, donc c'est aussi un vecteur normal à $d$. C est vraie.

**Étape 3 — Éliminer la proposition D.**
Le vecteur $\vec{w}(-1\,;\,-2)$ vérifie $\vec{w} = -1 \times (1\,;\,2)$. C'est un multiple non nul du vecteur directeur $(1\,;\,2)$, donc $\vec{w}$ est un vecteur directeur de $d$. L'affirmation « n'est pas un vecteur directeur » est fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un vecteur directeur de $d$ est $\vec{u}(1\,;\,2)$. », la proposition B : « Un vecteur normal à $d$ est $\vec{n}(2\,;\,-1)$. » et la proposition C : « Le vecteur $\vec{v}(-4\,;\,2)$ est un vecteur normal à $d$. ».`,
    r`**Étape 1 — Calculer l'abscisse à l'origine directement.**
L'abscisse à l'origine est l'abscisse du point d'intersection de la droite avec l'axe des abscisses, donc le point où $y = 0$. En remplaçant $y$ par $0$ dans $3x - 4y + 12 = 0$ :
$$3x - 4 \times 0 + 12 = 0 \iff 3x + 12 = 0.$$

**Étape 2 — Résoudre.**
$$3x = -12 \iff x = -4.$$
Le point d'intersection est $(-4\,;\,0)$.

**Étape 3 — Vérifier avec la forme réduite.**
En isolant $y$ : $-4y = -3x - 12$, donc $y = \frac{3}{4}x + 3$. Ici $m = \frac{3}{4}$ et $p = 3$, d'où $x_0 = -\frac{p}{m} = -\frac{3}{3/4} = -3 \times \frac{4}{3} = -4$. On retrouve bien le même résultat.

> **Conclusion.** L'abscisse à l'origine de la droite est $\boxed{-4}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $2x - 3y + 6 = 0$ est de la forme $ax + by + c = 0$ avec $a = 2$ et $b = -3$. Un vecteur directeur est donné par $\vec{u}(-b\,;\,a)$.

**Étape 2 — Calculer les coordonnées.**
$$\vec{u}(-b\,;\,a) = (-(-3)\,;\,2) = (3\,;\,2).$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
Le vecteur normal est $\vec{n}(2\,;\,-3)$. On vérifie : $(3\,;\,2) \cdot (2\,;\,-3) = 6 - 6 = 0$. A $(2\,;\,-3)$ est le vecteur normal. B $(-3\,;\,2)$ est l'opposé de $(3\,;\,-2)$ et n'est pas colinéaire à $(3\,;\,2)$ ; D $(2\,;\,3)$ non plus. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(3\,;\,2)$ ».`,
    r`**Étape 1 — Appliquer la formule du vecteur normal.**
Pour $y = mx + p$, un vecteur normal est $\vec{n}(m\,;\,-1)$. Ici $m = \frac{1}{2}$, donc :
$$\vec{n}\left(\frac{1}{2}\,;\,-1\right).$$

**Étape 2 — Reconnaître un multiple.**
Tout multiple non nul de ce vecteur est aussi un vecteur normal. En multipliant par $2$ :
$$2 \times \left(\frac{1}{2}\,;\,-1\right) = (1\,;\,-2).$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
Un vecteur directeur est $(1\,;\,m) = (1\,;\,\frac{1}{2})$. On contrôle : $(1\,;\,-2) \cdot (1\,;\,\frac{1}{2}) = 1 - 1 = 0$. A $(2\,;\,-1)$ n'est pas colinéaire à $(\frac{1}{2}\,;\,-1)$ : le rapport des premières coordonnées vaut $4$, celui des deuxièmes vaut $1$. B $(-1\,;\,-2)$ et C $(2\,;\,1)$ ne sont pas non plus colinéaires à $\vec{n}$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(1\,;\,-2)$ ».`,
    r`**Étape 1 — Identifier le coefficient directeur et l'ordonnée à l'origine.**
L'équation $y = -5x + 10$ est de la forme $y = mx + p$ avec $m = -5$ et $p = 10$. Comme $m \neq 0$, l'abscisse à l'origine vaut $x_0 = -\frac{p}{m}$.

**Étape 2 — Calculer.**
$$x_0 = -\frac{10}{-5} = \frac{10}{5} = 2.$$
Le point d'intersection avec l'axe des abscisses est $(2\,;\,0)$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $2$ dans $y = -5x + 10$ : $-5 \times 2 + 10 = -10 + 10 = 0$. L'abscisse à l'origine est bien $2$.

> **Conclusion.** L'abscisse à l'origine de la droite est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer un vecteur normal de référence.**
Pour la droite $d : 2x - 3y + 1 = 0$, on a $a = 2$ et $b = -3$. Le vecteur de coordonnées $(a\,;\,b)$ est normal à $d$ :
$$\vec{n}(2\,;\,-3).$$

**Étape 2 — Reconnaître les multiples.**
Tout vecteur colinéaire non nul à $\vec{n}$ est aussi un vecteur normal.
- A $(2\,;\,-3)$ est exactement $\vec{n}$ : convient.
- B $(3\,;\,2)$ : le déterminant avec $\vec{n}$ vaut $2 \times 2 - (-3) \times 3 = 4 + 9 = 13 \neq 0$ : ne convient pas.
- C $(-4\,;\,6) = -2 \times (2\,;\,-3)$ : convient.
- D $(3\,;\,-2)$ : déterminant $2 \times (-2) - (-3) \times 3 = -4 + 9 = 5 \neq 0$ : ne convient pas.

**Étape 3 — Conclure.**
Les vecteurs des propositions A et C sont des vecteurs normaux à $d$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(2\,;\,-3)$ » et la proposition C : « $(-4\,;\,6)$ ».`,
    r`**Étape 1 — Utiliser le vecteur normal donné.**
La droite $d$ admet $\vec{n}(2\,;\,5)$ pour vecteur normal. Une équation cartésienne de $d$ est donc de la forme :
$$2x + 5y + c = 0,$$
où $c$ est un réel à déterminer.

**Étape 2 — Traduire l'appartenance de $A(-1\,;\,3)$.**
Le point $A$ appartient à $d$, donc ses coordonnées vérifient l'équation :
$$2 \times (-1) + 5 \times 3 + c = 0.$$
On obtient $-2 + 15 + c = 0$, soit $13 + c = 0$, d'où $c = -13$.

**Étape 3 — Vérifier.**
L'équation est $2x + 5y - 13 = 0$. Pour $A(-1\,;\,3)$ : $2 \times (-1) + 5 \times 3 - 13 = -2 + 15 - 13 = 0$. Le vecteur normal est bien $(2\,;\,5)$. La valeur de $c$ est $-13$.

> **Conclusion.** La valeur de $c$ est $\boxed{-13}$.`,
    r`**Étape 1 — Déterminer un vecteur directeur et un vecteur normal.**
Pour $d : 3x + 4y - 5 = 0$, on a $a = 3$ et $b = 4$. Un vecteur directeur est :
$$\vec{u}(-b\,;\,a) = (-4\,;\,3),$$
et un vecteur normal est $\vec{n}(a\,;\,b) = (3\,;\,4)$. On vérifie que $\vec{u} \cdot \vec{n} = -4 \times 3 + 3 \times 4 = -12 + 12 = 0$.

**Étape 2 — Tester la proposition A.**
A propose $\vec{u}(-4\,;\,3)$ comme vecteur directeur et $\vec{n}(3\,;\,4)$ comme vecteur normal : ce sont exactement les vecteurs trouvés à l'étape 1. A est correcte.

**Étape 3 — Éliminer les autres propositions.**
B échange les rôles : $(3\,;\,4)$ n'est pas un vecteur directeur et $(-4\,;\,3)$ n'est pas un vecteur normal. C propose $(-3\,;\,4)$ : ce vecteur n'est pas colinéaire à $(-4\,;\,3)$ et son produit scalaire avec $(3\,;\,4)$ vaut $-9 + 16 = 7 \neq 0$. D propose $\vec{n}(4\,;\,3)$ : son produit scalaire avec $\vec{u}(-4\,;\,3)$ vaut $-16 + 9 = -7 \neq 0$, ce n'est donc pas un vecteur normal. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\vec{u}(-4\,;\,3)$ est un vecteur directeur de $d$ et $\vec{n}(3\,;\,4)$ est un vecteur normal à $d$. ».`,
    r`**Étape 1 — Identifier le vecteur normal.**
L'équation proposée est $5x + 2y + c = 0$, de la forme $ax + by + c = 0$ avec $a = 5$ et $b = 2$. Son vecteur normal est donc $\vec{n}(5\,;\,2)$. On vérifie qu'il est bien orthogonal au vecteur directeur $\vec{u}(-2\,;\,5)$ : $5 \times (-2) + 2 \times 5 = -10 + 10 = 0$.

**Étape 2 — Traduire l'appartenance de $A(1\,;\,-1)$.**
Comme $A(1\,;\,-1)$ appartient à $d$ :
$$5 \times 1 + 2 \times (-1) + c = 0,$$
soit $5 - 2 + c = 0$, donc $3 + c = 0$ et $c = -3$.

**Étape 3 — Vérifier.**
L'équation est $5x + 2y - 3 = 0$. Pour $A(1\,;\,-1)$ : $5 - 2 - 3 = 0$. Pour $A$ décalé selon $\vec{u}(-2\,;\,5)$, le vecteur normal reste orthogonal à $\vec{u}$. La valeur de $c$ est bien $-3$.

> **Conclusion.** La valeur de $c$ est $\boxed{-3}$.`,
    r`**Étape 1 — Calculer l'abscisse à l'origine.**
La droite $d$ a pour équation $y = -2x + 4$, donc $m = -2$ et $p = 4$. L'abscisse à l'origine vaut :
$$x_0 = -\frac{p}{m} = -\frac{4}{-2} = 2.$$
Le point d'intersection avec l'axe des abscisses est $(2\,;\,0)$.

**Étape 2 — Déterminer un vecteur normal.**
Pour $y = mx + p$, un vecteur normal est $\vec{n}(m\,;\,-1) = (-2\,;\,-1)$. En multipliant par $-1$, on obtient aussi le vecteur $(2\,;\,1)$, qui est donc un vecteur normal à $d$.

**Étape 3 — Éliminer les autres propositions.**
A propose $x_0 = 2$ et $\vec{n}(2\,;\,1)$ : c'est correct. B donne $x_0 = -2$, faux. C donne le bon $x_0$ mais $\vec{n}(1\,;\,-2)$ n'est pas colinéaire à $(2\,;\,1)$ : faux. D donne $x_0 = 4$, faux. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x_0 = 2$ et $\vec{n}(2\,;\,1)$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $ax + by + c = 0$, le vecteur $\vec{u}(-b\,;\,a)$ est orthogonal au vecteur normal $\vec{n}(a\,;\,b)$ car :
$$(-b) \times a + a \times b = -ab + ab = 0.$$
C'est donc un vecteur directeur de la droite. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
- B : dans un repère orthonormé, le vecteur $\vec{n}(a\,;\,b)$ est orthogonal à $\vec{u}(-b\,;\,a)$, donc il est normal à la droite $ax + by + c = 0$. B est vraie.
- C : si $y = mx + p$, alors $mx - y + p = 0$. En appliquant la formule précédente avec $a = m$ et $b = -1$, un vecteur normal est $(a\,;\,b) = (m\,;\,-1)$. C est vraie.

**Étape 3 — Éliminer la proposition D.**
L'abscisse à l'origine de $y = mx + p$ vérifie $mx + p = 0$, donc $x = -\frac{p}{m}$ et non $\frac{p}{m}$. Par exemple, pour $y = 2x - 6$, l'abscisse à l'origine est $-\frac{-6}{2} = 3$ et non $\frac{-6}{2} = -3$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour l'équation cartésienne $ax + by + c = 0$, le vecteur de coordonnées $(-b\,;\,a)$ est un vecteur directeur. », la proposition B : « Dans un repère orthonormé, le vecteur de coordonnées $(a\,;\,b)$ est un vecteur normal à la droite $ax + by + c = 0$. » et la proposition C : « Si $d$ a pour équation $y = mx + p$, alors le vecteur $(m\,;\,-1)$ est un vecteur normal à $d$. ».`,
  ],
  "2nde-droites-p11-s2": [
    r`**Étape 1 — Comparer les coefficients directeurs.**
Les deux droites sont données sous forme réduite : $d : y = 2x + 1$ a pour coefficient directeur $2$, et $d' : y = 2x - 3$ a pour coefficient directeur $2$. Comme les coefficients directeurs sont égaux ($2 = 2$), les droites sont parallèles (éventuellement confondues).

**Étape 2 — Comparer les ordonnées à l'origine.**
L'ordonnée à l'origine de $d$ vaut $p = 1$, celle de $d'$ vaut $p' = -3$. Comme $p \neq p'$, les droites ne sont pas confondues : elles sont parallèles distinctes et n'ont aucun point d'intersection.

**Étape 3 — Éliminer les autres propositions.**
Deux droites parallèles distinctes ne sont ni sécantes (A), ni confondues (C), ni perpendiculaires (D). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont parallèles distinctes. ».`,
    r`**Étape 1 — Utiliser la condition de parallélisme en forme réduite.**
Pour $d : y = 3x + 2$ et $d' : y = mx - 5$, les droites sont parallèles si et seulement si leurs coefficients directeurs sont égaux :
$$m = 3.$$

**Étape 2 — Vérifier qu'elles ne sont pas confondues.**
Pour $m = 3$, $d' : y = 3x - 5$. Les ordonnées à l'origine sont $2$ et $-5$, différentes : les droites sont parallèles distinctes, ce qui correspond bien à des droites parallèles.

**Étape 3 — Contrôler.**
La condition $m = 3$ est l'unique possibilité : si $m \neq 3$, les deux droites n'ont pas le même coefficient directeur et sont sécantes. La valeur cherchée est donc $3$.

> **Conclusion.** La valeur de $m$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $ab' - a'b$.**
Pour $d : 2x + 3y - 1 = 0$ et $d' : 4x + 6y + 5 = 0$, on a $a = 2$, $b = 3$, $a' = 4$ et $b' = 6$. Donc :
$$ab' - a'b = 2 \times 6 - 4 \times 3 = 12 - 12 = 0.$$
Les droites sont donc parallèles.

**Étape 2 — Tester la proportionnalité des triplets.**
Les triplets sont $(2\,;\,3\,;\,-1)$ et $(4\,;\,6\,;\,5)$. On a $\frac{4}{2} = 2$ et $\frac{6}{3} = 2$, mais $\frac{5}{-1} = -5 \neq 2$. Les triplets ne sont pas proportionnels : les droites ne sont pas confondues.

**Étape 3 — Conclure.**
Parallèles et non confondues, les droites sont strictement parallèles. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont strictement parallèles. ».`,
    r`**Étape 1 — Relever les coefficients.**
La droite $d : x + 2y - 1 = 0$ donne $a = 1$ et $b = 2$. La droite $d' : 3x - y + 4 = 0$ donne $a' = 3$ et $b' = -1$.

**Étape 2 — Appliquer la formule.**
$$ab' - a'b = 1 \times (-1) - 3 \times 2 = -1 - 6 = -7.$$

**Étape 3 — Interpréter le résultat.**
Comme $ab' - a'b = -7 \neq 0$, les droites ne sont pas parallèles : elles sont sécantes en un seul point. Le nombre demandé est bien $-7$.

> **Conclusion.** La valeur de $ab' - a'b$ est $\boxed{-7}$.`,
    r`**Étape 1 — Lire le coefficient directeur de $d$.**
La droite $d : y = -2x + 5$ a pour coefficient directeur $-2$. Toute droite parallèle à $d$ doit avoir le même coefficient directeur $-2$ et une ordonnée à l'origine différente de $5$ pour être distincte.

**Étape 2 — Mettre les propositions sous forme réduite.**
- A : $y = -2x + 1$, coefficient directeur $-2$ : convient.
- B : $y = 2x + 5$, coefficient directeur $2 \neq -2$ : ne convient pas.
- C : $2x + y - 4 = 0$ donne $y = -2x + 4$, coefficient directeur $-2$ : convient.
- D : $4x + 2y + 3 = 0$ donne $2y = -4x - 3$, soit $y = -2x - \frac{3}{2}$, coefficient directeur $-2$ : convient.

**Étape 3 — Conclure.**
Les équations des propositions A, C et D représentent des droites parallèles à $d$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $y = -2x + 1$ », la proposition C : « $2x + y - 4 = 0$ » et la proposition D : « $4x + 2y + 3 = 0$ ».`,
    r`**Étape 1 — Comparer les coefficients directeurs.**
La droite $d : y = 2x + 1$ a pour coefficient directeur $m = 2$. La droite $d' : y = -\frac{1}{2}x + 3$ a pour coefficient directeur $m' = -\frac{1}{2}$. Comme $m \neq m'$, les droites ne sont pas parallèles : elles sont sécantes.

**Étape 2 — Calculer le produit $mm'$.**
$$m \times m' = 2 \times \left(-\frac{1}{2}\right) = -1.$$

**Étape 3 — Conclure.**
Dans un repère orthonormé, deux droites non verticales sont perpendiculaires si et seulement si $mm' = -1$. C'est le cas ici. A et B sont exclues (droites non parallèles), D est exclue car les droites sont perpendiculaires. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Elles sont perpendiculaires. ».`,
    r`**Étape 1 — Écrire la condition de parallélisme.**
Pour $d : 2x + ky - 1 = 0$ et $d' : 4x - 6y + 5 = 0$, on a $a = 2$, $b = k$, $a' = 4$ et $b' = -6$. Les droites sont parallèles si et seulement si :
$$ab' - a'b = 0.$$

**Étape 2 — Calculer et résoudre.**
$$ab' - a'b = 2 \times (-6) - 4 \times k = -12 - 4k.$$
On impose $-12 - 4k = 0$, donc $-4k = 12$, soit $k = -3$.

**Étape 3 — Vérifier.**
Pour $k = -3$, $d : 2x - 3y - 1 = 0$ et $d' : 4x - 6y + 5 = 0$. On a bien $2 \times (-6) - 4 \times (-3) = -12 + 12 = 0$ : les droites sont parallèles (strictement, car les triplets ne sont pas proportionnels). La valeur de $k$ est $-3$.

> **Conclusion.** La valeur de $k$ est $\boxed{-3}$.`,
    r`**Étape 1 — Tester le parallélisme.**
Pour $d : 2x - 3y + 1 = 0$ et $d' : 4x - 6y + 3 = 0$, on a $ab' - a'b = 2 \times (-6) - 4 \times (-3) = -12 + 12 = 0$. Les droites sont donc parallèles.

**Étape 2 — Comparer les triplets.**
Les triplets sont $(2\,;\,-3\,;\,1)$ et $(4\,;\,-6\,;\,3)$. On a $\frac{4}{2} = 2$ et $\frac{-6}{-3} = 2$, mais $\frac{3}{1} = 3 \neq 2$. Les triplets ne sont pas proportionnels : les droites ne sont pas confondues.

**Étape 3 — Conclure.**
Les droites sont parallèles et non confondues : elles sont strictement parallèles. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont strictement parallèles. ».`,
    r`**Étape 1 — Rappeler la condition de perpendicularité.**
Dans un repère orthonormé, deux droites d'équations $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont perpendiculaires si et seulement si leurs vecteurs normaux $(a\,;\,b)$ et $(a'\,;\,b')$ sont orthogonaux :
$$aa' + bb' = 0.$$

**Étape 2 — Appliquer la condition.**
Ici $a = 2$, $b = -4$, $a' = a$ et $b' = 1$. Donc :
$$2 \times a + (-4) \times 1 = 0 \iff 2a - 4 = 0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $2a = 4$, soit $a = 2$. Vérification : $2 \times 2 + (-4) \times 1 = 4 - 4 = 0$. La valeur cherchée est bien $2$.

> **Conclusion.** La valeur de $a$ est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer la pente d'une perpendiculaire.**
La droite $d : y = \frac{1}{2}x + 3$ a pour coefficient directeur $m = \frac{1}{2}$. Une droite non verticale est perpendiculaire à $d$ si et seulement si son coefficient directeur $m'$ vérifie $m m' = -1$, soit :
$$\frac{1}{2} m' = -1 \iff m' = -2.$$

**Étape 2 — Tester chaque proposition.**
- A : $y = -2x + 1$ a pour coefficient directeur $-2$ : convient.
- B : $y = 2x - 1$ a pour coefficient directeur $2 \neq -2$ : ne convient pas.
- C : $2x + y - 4 = 0$ donne $y = -2x + 4$, de coefficient directeur $-2$ : convient.
- D : $x - 2y + 1 = 0$ donne $-2y = -x - 1$, soit $y = \frac{1}{2}x + \frac{1}{2}$, de coefficient directeur $\frac{1}{2}$ : c'est une parallèle, pas une perpendiculaire.

**Étape 3 — Conclure.**
Les propositions A et C donnent des droites perpendiculaires à $d$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $y = -2x + 1$ » et la proposition C : « $2x + y - 4 = 0$ ».`,
    r`**Étape 1 — Écrire la condition de proportionnalité.**
Les droites $d : 2x - y + 3 = 0$ et $d' : 6x + ky + 9 = 0$ sont confondues si et seulement si les triplets $(2\,;\,-1\,;\,3)$ et $(6\,;\,k\,;\,9)$ sont proportionnels.

**Étape 2 — Trouver le coefficient de proportionnalité.**
On compare les coefficients des termes en $x$ et les termes constants :
$$\frac{6}{2} = 3, \qquad \frac{9}{3} = 3.$$
Le coefficient de proportionnalité est donc $3$. On doit avoir $k = 3 \times (-1)$, soit $k = -3$.

**Étape 3 — Vérifier.**
Pour $k = -3$, $d' : 6x - 3y + 9 = 3(2x - y + 3)$, donc l'équation de $d'$ est équivalente à celle de $d$ : les droites sont bien confondues.

> **Conclusion.** La valeur de $k$ est $\boxed{-3}$.`,
    r`**Étape 1 — Vérifier le parallélisme.**
Pour $d : 3x + 4y - 2 = 0$ et $d' : 6x + 8y - 4 = 0$, on a $ab' - a'b = 3 \times 8 - 6 \times 4 = 24 - 24 = 0$. Les droites sont parallèles.

**Étape 2 — Comparer les triplets.**
Les triplets sont $(3\,;\,4\,;\,-2)$ et $(6\,;\,8\,;\,-4)$. On a :
$$\frac{6}{3} = 2, \qquad \frac{8}{4} = 2, \qquad \frac{-4}{-2} = 2.$$
Les trois rapports sont égaux : les triplets sont proportionnels. De plus $d' : 2(3x + 4y - 2) = 0$, donc $d'$ a la même équation que $d$.

**Étape 3 — Conclure.**
Les deux équations définissent la même droite : elles sont confondues. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Elles sont confondues. ».`,
    r`**Étape 1 — Rappeler la condition d'orthogonalité.**
Deux droites non verticales de coefficients directeurs $m$ et $m'$ sont perpendiculaires si et seulement si :
$$m m' = -1.$$
Ici $m = \frac{2}{3}$ et $m' = m$ (la valeur cherchée).

**Étape 2 — Résoudre.**
$$\frac{2}{3} m = -1 \iff m = -1 \times \frac{3}{2} = -\frac{3}{2}.$$

**Étape 3 — Vérifier.**
On contrôle : $\frac{2}{3} \times \left(-\frac{3}{2}\right) = -1$. Les deux droites sont donc perpendiculaires pour $m = -\frac{3}{2} = -1{,}5$.

> **Conclusion.** La valeur de $m$ est $\boxed{-1.5}$.`,
    r`**Étape 1 — Identifier les vecteurs normaux.**
La droite $d : 4x - 2y + 5 = 0$ a pour vecteur normal $\vec{n}(4\,;\,-2)$. La droite $d' : 2x + 4y - 1 = 0$ a pour vecteur normal $\vec{n'}(2\,;\,4)$.

**Étape 2 — Calculer le produit scalaire.**
$$\vec{n} \cdot \vec{n'} = 4 \times 2 + (-2) \times 4 = 8 - 8 = 0.$$
Les vecteurs normaux sont orthogonaux. Dans un repère orthonormé, deux droites sont perpendiculaires si et seulement si $aa' + bb' = 0$, ce qui est le cas ici.

**Étape 3 — Éliminer les autres propositions.**
On peut aussi comparer les coefficients directeurs : $m = -\frac{4}{-2} = 2$ et $m' = -\frac{2}{4} = -\frac{1}{2}$, donc $mm' = -1$. Les droites ne sont ni parallèles (B et A exclues) ni simplement sécantes : elles sont perpendiculaires. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Elles sont perpendiculaires. ».`,
    r`**Étape 1 — Mettre les équations sous forme réduite.**
Pour chaque couple, on isole $y$ dans la seconde équation (ou les deux) pour comparer les coefficients directeurs et les ordonnées à l'origine.
- A : $2x - y + 1 = 0 \iff y = 2x + 1$, ce qui est l'équation de la première droite. A : droites confondues.
- B : $x - y + 3 = 0 \iff y = x + 3$. La première est $y = x - 3$ : même coefficient directeur mais ordonnées à l'origine différentes. B : strictement parallèles.

**Étape 2 — Vérifier les couples C et D avec les triplets.**
- C : triplets $(3\,;\,1\,;\,-2)$ et $(6\,;\,2\,;\,-4)$. Les rapports valent $\frac{6}{3} = 2$, $\frac{2}{1} = 2$ et $\frac{-4}{-2} = 2$ : ils sont proportionnels, donc C : droites confondues.
- D : triplets $(1\,;\,2\,;\,1)$ et $(2\,;\,4\,;\,3)$. Les deux premiers rapports valent $2$, mais $\frac{3}{1} = 3 \neq 2$ : les triplets ne sont pas proportionnels. D : strictement parallèles.

**Étape 3 — Conclure.**
Seuls les couples des propositions A et C sont formés de droites confondues.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $y = 2x + 1$ et $2x - y + 1 = 0$ » et la proposition C : « $3x + y - 2 = 0$ et $6x + 2y - 4 = 0$ ».`,
    r`**Étape 1 — Écrire la condition de proportionnalité.**
Les droites $d : 2x + (m - 1)y - 3 = 0$ et $d' : 4x + 6y - 6 = 0$ sont confondues si et seulement si les triplets $(2\,;\,m - 1\,;\,-3)$ et $(4\,;\,6\,;\,-6)$ sont proportionnels.

**Étape 2 — Déterminer le coefficient de proportionnalité.**
On compare les coefficients de $x$ et les termes constants :
$$\frac{2}{4} = \frac{1}{2}, \qquad \frac{-3}{-6} = \frac{1}{2}.$$
Le rapport est cohérent et vaut $\frac{1}{2}$. Il faut donc que $\frac{m - 1}{6} = \frac{1}{2}$, soit $m - 1 = 3$ et $m = 4$.

**Étape 3 — Vérifier.**
Pour $m = 4$, $d : 2x + 3y - 3 = 0$ et $d' : 4x + 6y - 6 = 2(2x + 3y - 3) = 0$. Les deux équations sont équivalentes : les droites sont bien confondues.

> **Conclusion.** La valeur de $m$ est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer le coefficient directeur de $d$.**
La droite $d : 2x + y - 3 = 0$ donne $y = -2x + 3$, donc son coefficient directeur est $-2$. Une droite perpendiculaire à $d$ (dans un repère orthonormé) a un coefficient directeur $m'$ tel que $(-2)m' = -1$, soit $m' = \frac{1}{2}$.

**Étape 2 — Calculer le coefficient directeur de chaque proposition.**
- A : $x - 2y + 4 = 0 \iff -2y = -x - 4 \iff y = \frac{1}{2}x + 2$ : coefficient directeur $\frac{1}{2}$. Convient.
- B : $x + 2y - 4 = 0 \iff y = -\frac{1}{2}x + 2$ : coefficient directeur $-\frac{1}{2}$. Ne convient pas.
- C : $2x - y + 3 = 0 \iff y = 2x + 3$ : coefficient directeur $2$. Ne convient pas.
- D : $2x + y + 1 = 0 \iff y = -2x - 1$ : coefficient directeur $-2$, c'est une parallèle à $d$. Ne convient pas.

**Étape 3 — Conclure.**
Seule la proposition A donne une droite perpendiculaire à $d$. On peut aussi vérifier avec les vecteurs normaux : $(2\,;\,1) \cdot (1\,;\,-2) = 2 - 2 = 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $x - 2y + 4 = 0$ ».`,
    r`**Étape 1 — Écrire la condition de parallélisme.**
Pour $d : 2x + 3y - 1 = 0$ et $d' : 4x + ky + 5 = 0$, on a $a = 2$, $b = 3$, $a' = 4$, $b' = k$. Les droites sont parallèles si et seulement si :
$$ab' - a'b = 0 \iff 2k - 4 \times 3 = 0.$$

**Étape 2 — Résoudre.**
$$2k - 12 = 0 \iff 2k = 12 \iff k = 6.$$

**Étape 3 — Vérifier que le parallélisme est strict.**
Pour $k = 6$, les triplets sont $(2\,;\,3\,;\,-1)$ et $(4\,;\,6\,;\,5)$. Les rapports des deux premiers coefficients valent $2$, mais $\frac{5}{-1} = -5 \neq 2$ : les triplets ne sont pas proportionnels. Les droites sont donc strictement parallèles, ce qui correspond à la question.

> **Conclusion.** La valeur de $k$ est $\boxed{6}$.`,
    r`**Étape 1 — Trouver les coefficients directeurs.**
Pour $d : 3x - y + 2 = 0$, on isole $y = 3x + 2$, donc le coefficient directeur est $3$. Pour $d' : x + y - 4 = 0$, on isole $y = -x + 4$, donc le coefficient directeur est $-1$.

**Étape 2 — Tester parallélisme et perpendicularité.**
Les coefficients directeurs $3$ et $-1$ sont différents, donc les droites ne sont pas parallèles : elles sont sécantes. Leur produit vaut $3 \times (-1) = -3 \neq -1$, donc elles ne sont pas perpendiculaires.

**Étape 3 — Conclure.**
Les droites sont sécantes mais non perpendiculaires. A et B sont exclues car les droites ne sont pas parallèles, C est exclue car $mm' \neq -1$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Elles sont sécantes non perpendiculaires. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $d : ax + by + c = 0$ et $d' : a'x + b'y + c' = 0$, les vecteurs normaux sont $(a\,;\,b)$ et $(a'\,;\,b')$. Les droites sont parallèles si et seulement si ces vecteurs sont colinéaires, ce qui équivaut à :
$$ab' - a'b = 0.$$
A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
- B : si $ab' - a'b = 0$, les droites sont parallèles. Elles sont confondues exactement lorsque les triplets $(a\,;\,b\,;\,c)$ et $(a'\,;\,b'\,;\,c')$ sont proportionnels. S'ils ne le sont pas, les droites sont parallèles et distinctes, donc strictement parallèles. B est vraie.
- C : dans un repère orthonormé, l'orthogonalité des vecteurs normaux $(a\,;\,b)$ et $(a'\,;\,b')$ équivaut à $aa' + bb' = 0$, ce qui équivaut à la perpendicularité des droites. C est vraie.

**Étape 3 — Éliminer la proposition D.**
Pour deux droites non verticales, $mm' = -1$ caractérise des droites perpendiculaires, et non des droites parallèles. Des droites parallèles vérifient $m = m'$. Par exemple $y = 2x + 1$ et $y = 2x - 3$ sont parallèles et $mm' = 4 \neq -1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Deux droites d'équations $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont parallèles si et seulement si $ab' - a'b = 0$. », la proposition B : « Si $ab' - a'b = 0$ et que les triplets $(a\,;\,b\,;\,c)$ et $(a'\,;\,b'\,;\,c')$ ne sont pas proportionnels, les droites sont strictement parallèles. » et la proposition C : « Dans un repère orthonormé, deux droites d'équations $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont perpendiculaires si et seulement si $aa' + bb' = 0$. ».`,
  ],
  "2nde-droites-p11-s3": [
    r`**Étape 1 — Calculer les déterminants.**
Pour le système $\begin{cases} 2x + y = 5 \\ x - y = 1 \end{cases}$, on a $a = 2$, $b = 1$, $c = 5$, $a' = 1$, $b' = -1$, $c' = 1$.
$$D = ab' - a'b = 2 \times (-1) - 1 \times 1 = -2 - 1 = -3.$$
$$D_x = cb' - c'b = 5 \times (-1) - 1 \times 1 = -5 - 1 = -6.$$

**Étape 2 — Calculer $D_y$ puis $x$ et $y$.**
$$D_y = ac' - a'c = 2 \times 1 - 1 \times 5 = 2 - 5 = -3.$$
Comme $D \neq 0$, le système admet une unique solution :
$$x = \frac{D_x}{D} = \frac{-6}{-3} = 2, \qquad y = \frac{D_y}{D} = \frac{-3}{-3} = 1.$$

**Étape 3 — Vérifier dans les deux équations.**
$2 \times 2 + 1 = 5$ et $2 - 1 = 1$ : le couple $(2\,;\,1)$ vérifie bien les deux équations. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(2\,;\,1)$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Le système $\begin{cases} 3x + 2y = 4 \\ x - y = 1 \end{cases}$ donne $a = 3$, $b = 2$, $a' = 1$ et $b' = -1$.

**Étape 2 — Appliquer la formule $D = ab' - a'b$.**
$$D = 3 \times (-1) - 1 \times 2 = -3 - 2 = -5.$$

**Étape 3 — Interpréter.**
Comme $D = -5 \neq 0$, le système admet une unique solution (les droites sont sécantes). La valeur du déterminant est bien $-5$.

> **Conclusion.** Le déterminant vaut $\boxed{-5}$.`,
    r`**Étape 1 — Calculer $D$, $D_x$ et $D_y$.**
Pour $\begin{cases} x + y = 2 \\ 2x + 2y = 4 \end{cases}$, on a $a = 1$, $b = 1$, $c = 2$, $a' = 2$, $b' = 2$, $c' = 4$.
$$D = 1 \times 2 - 2 \times 1 = 0, \qquad D_x = 2 \times 2 - 4 \times 1 = 0, \qquad D_y = 1 \times 4 - 2 \times 2 = 0.$$

**Étape 2 — Interpréter les déterminants nuls.**
On a $D = D_x = D_y = 0$ : le système admet une infinité de solutions. En effet, la deuxième équation est le double de la première : $2x + 2y = 4 \iff x + y = 2$. Les deux équations représentent la même droite, d'où une infinité de couples solutions.

**Étape 3 — Éliminer les autres propositions.**
Il n'y a ni absence de solution ni solution unique : les droites sont confondues. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Il admet une infinité de solutions (droites confondues). ».`,
    r`**Étape 1 — Relever $c$, $b'$, $c'$ et $b$.**
Pour le système $\begin{cases} 2x + 3y = 7 \\ x - y = 4 \end{cases}$, on a $c = 7$, $b = 3$, $c' = 4$ et $b' = -1$.

**Étape 2 — Appliquer $D_x = cb' - c'b$.**
$$D_x = 7 \times (-1) - 4 \times 3 = -7 - 12 = -19.$$

**Étape 3 — Vérifier le signe.**
On peut aussi calculer $D = 2 \times (-1) - 1 \times 3 = -5 \neq 0$, donc le système a une unique solution $x = \frac{-19}{-5} = 3{,}8$. La valeur de $D_x$ est bien $-19$.

> **Conclusion.** La valeur de $D_x$ est $\boxed{-19}$.`,
    r`**Étape 1 — Calculer $D$ pour chaque système.**
Pour un système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, on calcule $D = ab' - a'b$.
- A : $D = 2 \times 2 - 4 \times 1 = 4 - 4 = 0$. A convient.
- B : $D = 1 \times (-1) - 1 \times 1 = -1 - 1 = -2 \neq 0$. B ne convient pas.
- C : $D = 3 \times (-2) - 6 \times (-1) = -6 + 6 = 0$. C convient.
- D : $D = 1 \times 4 - 2 \times 2 = 4 - 4 = 0$. D convient.

**Étape 2 — Conclure.**
Les systèmes des propositions A, C et D ont un déterminant nul. B a un déterminant égal à $-2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{cases} 2x + y = 3 \\ 4x + 2y = 6 \end{cases}$ », la proposition C : « $\begin{cases} 3x - y = 2 \\ 6x - 2y = 5 \end{cases}$ » et la proposition D : « $\begin{cases} x + 2y = 4 \\ 2x + 4y = 9 \end{cases}$ ».`,
    r`**Étape 1 — Calculer les déterminants.**
Pour $\begin{cases} 2x + 3y = 12 \\ x - y = 1 \end{cases}$, on a $a = 2$, $b = 3$, $c = 12$, $a' = 1$, $b' = -1$, $c' = 1$.
$$D = 2 \times (-1) - 1 \times 3 = -2 - 3 = -5.$$
$$D_x = 12 \times (-1) - 1 \times 3 = -12 - 3 = -15.$$

**Étape 2 — Calculer $D_y$ et la solution.**
$$D_y = 2 \times 1 - 1 \times 12 = 2 - 12 = -10.$$
Comme $D \neq 0$ :
$$x = \frac{-15}{-5} = 3, \qquad y = \frac{-10}{-5} = 2.$$

**Étape 3 — Calculer la somme et vérifier.**
On a $x + y = 3 + 2 = 5$. Vérification : $2 \times 3 + 3 \times 2 = 6 + 6 = 12$ et $3 - 2 = 1$. La somme vaut bien $5$.

> **Conclusion.** La valeur de $x + y$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} 2x + 3y = 5 \\ 4x + 6y = 12 \end{cases}$, on a $a = 2$, $b = 3$, $a' = 4$, $b' = 6$, donc :
$$D = 2 \times 6 - 4 \times 3 = 12 - 12 = 0.$$
Le système n'admet donc pas de solution unique.

**Étape 2 — Calculer $D_x$ et $D_y$.**
$$D_x = 5 \times 6 - 12 \times 3 = 30 - 36 = -6 \neq 0.$$
$$D_y = 2 \times 12 - 4 \times 5 = 24 - 20 = 4 \neq 0.$$
Comme $D = 0$ et $D_x \neq 0$, le système n'a aucune solution.

**Étape 3 — Interpréter géométriquement et éliminer les autres propositions.**
Les équations $2x + 3y = 5$ et $4x + 6y = 12$ (soit $2x + 3y = 6$ après division par $2$) ont la même partie gauche mais des membres de droite différents : les droites sont strictement parallèles. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Il n'a aucune solution (droites strictement parallèles). ».`,
    r`**Étape 1 — Identifier les coefficients.**
Le système $\begin{cases} 2x - y = 3 \\ x + 2y = 1 \end{cases}$ donne $a = 2$, $b = -1$, $c = 3$, $a' = 1$, $b' = 2$, $c' = 1$.

**Étape 2 — Appliquer $D_y = ac' - a'c$.**
$$D_y = 2 \times 1 - 1 \times 3 = 2 - 3 = -1.$$

**Étape 3 — Vérifier.**
Le déterminant principal vaut $D = 2 \times 2 - 1 \times (-1) = 4 + 1 = 5 \neq 0$, donc le système a une unique solution avec $y = \frac{D_y}{D} = -\frac{1}{5}$. La valeur de $D_y$ est bien $-1$.

> **Conclusion.** La valeur de $D_y$ est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer les déterminants.**
Pour $\begin{cases} x + 2y = 3 \\ 2x - y = 1 \end{cases}$, on a $a = 1$, $b = 2$, $c = 3$, $a' = 2$, $b' = -1$, $c' = 1$.
$$D = 1 \times (-1) - 2 \times 2 = -1 - 4 = -5.$$
$$D_x = 3 \times (-1) - 1 \times 2 = -3 - 2 = -5.$$

**Étape 2 — Calculer $D_y$, $x$ et $y$.**
$$D_y = 1 \times 1 - 2 \times 3 = 1 - 6 = -5.$$
Ainsi :
$$x = \frac{-5}{-5} = 1, \qquad y = \frac{-5}{-5} = 1.$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
On contrôle : $1 + 2 \times 1 = 3$ et $2 \times 1 - 1 = 1$. Le couple $(1\,;\,1)$ est bien solution. Les autres couples ne vérifient pas la première équation. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(1\,;\,1)$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $D = 0$, le système n'a pas de solution unique. Si de plus $D_x \neq 0$, la règle du cours indique qu'il n'y a aucune solution (droites strictement parallèles). A est vraie.

**Étape 2 — Éliminer la proposition B et vérifier C.**
- B : $D = 0$ signifie seulement « pas de solution unique » : le système peut avoir aucune solution ou une infinité de solutions. Par exemple, $x + y = 1$ et $2x + 2y = 2$ ont $D = 0$ et une infinité de solutions. B est fausse.
- C : si $D = D_x = D_y = 0$, les équations sont proportionnelles et représentent des droites confondues : le système admet une infinité de solutions. C est vraie.

**Étape 3 — Vérifier la proposition D.**
Si $D \neq 0$, les droites sont sécantes et le système admet une unique solution $x = \frac{D_x}{D}$, $y = \frac{D_y}{D}$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $D = 0$ et $D_x \neq 0$, le système n'a aucune solution. », la proposition C : « Si $D = D_x = D_y = 0$, le système admet une infinité de solutions. » et la proposition D : « Si $D \neq 0$, le système admet une unique solution. ».`,
    r`**Étape 1 — Calculer $D$ et $D_y$.**
Pour $\begin{cases} 3x - 2y = 4 \\ x + y = 3 \end{cases}$, on a $a = 3$, $b = -2$, $c = 4$, $a' = 1$, $b' = 1$, $c' = 3$.
$$D = 3 \times 1 - 1 \times (-2) = 3 + 2 = 5.$$
$$D_y = ac' - a'c = 3 \times 3 - 1 \times 4 = 9 - 4 = 5.$$

**Étape 2 — Calculer $y$.**
Comme $D \neq 0$, le système admet une unique solution et :
$$y = \frac{D_y}{D} = \frac{5}{5} = 1.$$

**Étape 3 — Vérifier.**
On peut trouver $x$ par $D_x = cb' - c'b = 4 \times 1 - 3 \times (-2) = 4 + 6 = 10$, donc $x = \frac{10}{5} = 2$. Vérification : $3 \times 2 - 2 \times 1 = 4$ et $2 + 1 = 3$. L'ordonnée est bien $1$.

> **Conclusion.** La valeur de $y$ est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $D$, $D_x$ et $D_y$.**
Pour $\begin{cases} 2x + 3y = 7 \\ 4x + 6y = 14 \end{cases}$, on a $a = 2$, $b = 3$, $c = 7$, $a' = 4$, $b' = 6$, $c' = 14$.
$$D = 2 \times 6 - 4 \times 3 = 0, \qquad D_x = 7 \times 6 - 14 \times 3 = 42 - 42 = 0.$$
$$D_y = 2 \times 14 - 4 \times 7 = 28 - 28 = 0.$$

**Étape 2 — Interpréter.**
On a $D = D_x = D_y = 0$. La deuxième équation est le double de la première : $4x + 6y = 14 \iff 2x + 3y = 7$. Les deux droites sont confondues ; tout couple vérifiant $2x + 3y = 7$ convient. Il y a donc une infinité de solutions.

**Étape 3 — Éliminer les autres propositions.**
Il n'y a ni solution unique ni absence de solution. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Il admet une infinité de solutions (droites confondues). ».`,
    r`**Étape 1 — Exprimer $D$ en fonction de $k$.**
Pour $\begin{cases} 2x + ky = 5 \\ 4x + 6y = 7 \end{cases}$, on a $a = 2$, $b = k$, $a' = 4$ et $b' = 6$, donc :
$$D = 2 \times 6 - 4 \times k = 12 - 4k.$$

**Étape 2 — Imposer $D = 0$.**
Le système n'a aucune solution seulement si $D = 0$ (sinon il a une solution unique) :
$$12 - 4k = 0 \iff 4k = 12 \iff k = 3.$$

**Étape 3 — Vérifier que le système n'a effectivement aucune solution pour $k = 3$.**
Pour $k = 3$, $D = 0$ et :
$$D_x = 5 \times 6 - 7 \times 3 = 30 - 21 = 9 \neq 0.$$
Comme $D = 0$ et $D_x \neq 0$, le système n'a aucune solution : les droites sont strictement parallèles. La valeur $k = 3$ convient.

> **Conclusion.** La valeur de $k$ est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la seconde équation.**
Le système est $\begin{cases} 3x + 2y = 7 \\ 2x - y = 0 \end{cases}$. La seconde équation donne $y = 2x$.

**Étape 2 — Substituer dans la première équation.**
En remplaçant $y$ par $2x$ :
$$3x + 2(2x) = 7 \iff 3x + 4x = 7 \iff 7x = 7 \iff x = 1.$$
Puis $y = 2 \times 1 = 2$. La solution est $(1\,;\,2)$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
$3 \times 1 + 2 \times 2 = 3 + 4 = 7$ et $2 \times 1 - 2 = 0$. Pour A $(2\,;\,1)$ : $3 \times 2 + 2 \times 1 = 8 \neq 7$. Pour B $(1\,;\,-2)$ : $3 - 4 = -1 \neq 7$. Pour C $(-1\,;\,2)$ : $-3 + 4 = 1 \neq 7$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(1\,;\,2)$ ».`,
    r`**Étape 1 — Calculer $D$ pour chaque système.**
- A : $D = 1 \times 3 - 3 \times 1 = 0$.
- B : $D = 1 \times 3 - 3 \times 1 = 0$.
- C : $D = 2 \times (-2) - 4 \times (-1) = 0$.
- D : $D = 2 \times (-2) - 4 \times (-1) = 0$.
Les quatre systèmes ont un déterminant nul : il faut calculer $D_x$ et $D_y$.

**Étape 2 — Calculer $D_x$ et $D_y$.**
- A : $D_x = 2 \times 3 - 6 \times 1 = 0$ et $D_y = 1 \times 6 - 3 \times 2 = 0$ : infinité de solutions.
- B : $D_x = 2 \times 3 - 7 \times 1 = -1 \neq 0$ : aucune solution.
- C : $D_x = 1 \times (-2) - 2 \times (-1) = 0$ et $D_y = 2 \times 2 - 4 \times 1 = 0$ : infinité de solutions.
- D : $D_x = 1 \times (-2) - 3 \times (-1) = 1 \neq 0$ : aucune solution.

**Étape 3 — Conclure.**
Seuls les systèmes des propositions A et C admettent une infinité de solutions.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{cases} x + y = 2 \\ 3x + 3y = 6 \end{cases}$ » et la proposition C : « $\begin{cases} 2x - y = 1 \\ 4x - 2y = 2 \end{cases}$ ».`,
    r`**Étape 1 — Écrire la condition $D = D_x = D_y = 0$.**
Pour $\begin{cases} 2x + 3y = 5 \\ 4x + ky = 10 \end{cases}$, on a $a = 2$, $b = 3$, $c = 5$, $a' = 4$, $b' = k$, $c' = 10$.
$$D = 2k - 4 \times 3 = 2k - 12.$$
$$D_x = 5k - 10 \times 3 = 5k - 30, \qquad D_y = 2 \times 10 - 4 \times 5 = 20 - 20 = 0.$$

**Étape 2 — Résoudre $D = 0$.**
$$2k - 12 = 0 \iff 2k = 12 \iff k = 6.$$

**Étape 3 — Vérifier $D_x = 0$.**
Pour $k = 6$, $D_x = 5 \times 6 - 30 = 30 - 30 = 0$. On a donc $D = D_x = D_y = 0$ : le système admet une infinité de solutions. Pour $k = 6$, la deuxième équation est d'ailleurs le double de la première. La valeur cherchée est bien $6$.

> **Conclusion.** La valeur de $k$ est $\boxed{6}$.`,
    r`**Étape 1 — Calculer le déterminant $D$.**
Pour $\begin{cases} x + 2y = 3 \\ 2x + my = 5 \end{cases}$, on a $a = 1$, $b = 2$, $a' = 2$, $b' = m$, donc :
$$D = 1 \times m - 2 \times 2 = m - 4.$$

**Étape 2 — Imposer $D \neq 0$.**
Le système admet une unique solution si et seulement si $D \neq 0$ :
$$m - 4 \neq 0 \iff m \neq 4.$$

**Étape 3 — Vérifier le cas $m = 4$ et éliminer les autres propositions.**
Si $m = 4$, alors $D = 0$ et $D_x = 3 \times 4 - 5 \times 2 = 12 - 10 = 2 \neq 0$ : le système n'a aucune solution. La condition est donc bien $m \neq 4$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m \neq 4$ ».`,
    r`**Étape 1 — Isoler $y$ dans la seconde équation.**
Le système est $\begin{cases} 5x - 2y = 4 \\ 3x + y = 9 \end{cases}$. La seconde équation donne :
$$y = 9 - 3x.$$

**Étape 2 — Substituer dans la première équation.**
$$5x - 2(9 - 3x) = 4 \iff 5x - 18 + 6x = 4 \iff 11x = 22 \iff x = 2.$$
Puis $y = 9 - 3 \times 2 = 9 - 6 = 3$. La solution est $(2\,;\,3)$.

**Étape 3 — Calculer la somme et vérifier.**
$$x + y = 2 + 3 = 5.$$
Vérification : $5 \times 2 - 2 \times 3 = 10 - 6 = 4$ et $3 \times 2 + 3 = 9$. La somme vaut bien $5$.

> **Conclusion.** La valeur de $x + y$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $D$.**
Pour $\begin{cases} 3x - y = 2 \\ 6x - 2y = 5 \end{cases}$, on a $a = 3$, $b = -1$, $a' = 6$, $b' = -2$, donc :
$$D = 3 \times (-2) - 6 \times (-1) = -6 + 6 = 0.$$
Le système n'a pas de solution unique.

**Étape 2 — Calculer $D_x$.**
$$D_x = 2 \times (-2) - 5 \times (-1) = -4 + 5 = 1 \neq 0.$$
Comme $D = 0$ et $D_x \neq 0$, le système n'a aucune solution : les droites sont strictement parallèles.

**Étape 3 — Éliminer les autres propositions.**
Les équations $3x - y = 2$ et $6x - 2y = 5$ (soit $3x - y = 2{,}5$ après division par $2$) ont la même partie gauche mais des seconds membres différents : les droites sont parallèles et distinctes. Il n'y a ni solution unique ni infinité de solutions. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Il n'a aucune solution (droites strictement parallèles). ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour le système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, remplacer la première colonne $(a\,;\,a')$ par $(c\,;\,c')$ donne :
$$D_x = \det\begin{pmatrix} c & b \\ c' & b' \end{pmatrix} = cb' - c'b.$$
A est vraie.

**Étape 2 — Vérifier la proposition B et éliminer la proposition C.**
- B : si $D \neq 0$, la règle de Cramer donne l'unique solution $x = \frac{D_x}{D}$ et $y = \frac{D_y}{D}$. B est vraie.
- C : si $D = 0$ et $D_x = D_y = 0$, les équations sont proportionnelles et les droites sont confondues : le système admet une infinité de solutions. Les droites strictement parallèles correspondent à $D = 0$ avec $D_x \neq 0$ ou $D_y \neq 0$. C est fausse.

**Étape 3 — Vérifier la proposition D.**
La méthode par combinaison linéaire consiste à multiplier les deux équations par des nombres bien choisis, puis à les additionner pour éliminer une inconnue. Par exemple, pour éliminer $y$ dans $2x + y = 5$ et $x - y = 1$, on additionne directement les deux équations. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour le système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, on a $D_x = cb' - c'b$. », la proposition B : « Si $D \neq 0$, alors $x = \frac{D_x}{D}$ et $y = \frac{D_y}{D}$. » et la proposition D : « La méthode par combinaison linéaire consiste à multiplier les équations par des nombres pour éliminer une inconnue par addition. ».`,
  ],
  "2nde-droites-p11-s4": [
    r`**Étape 1 — Rappeler ce que traduit $D = 0$.**
Pour un système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, le déterminant est $D = ab' - a'b$. Si $D \neq 0$, le système admet une unique solution. Donc $D = 0$ signifie seulement que le système n'a pas de solution unique.

**Étape 2 — Donner les deux possibilités quand $D = 0$.**
Lorsque $D = 0$, soit $D_x \neq 0$ ou $D_y \neq 0$ et le système n'a aucune solution (droites strictement parallèles), soit $D = D_x = D_y = 0$ et le système a une infinité de solutions (droites confondues).

**Étape 3 — Éliminer les autres propositions.**
A est trop restrictive : $D = 0$ n'entraîne pas l'absence de solution. C est fausse pour la même raison : le système peut n'avoir aucune solution. D est fausse : $D = 0$ exclut justement la solution unique. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Le système n'a pas de solution unique. ».`,
    r`**Étape 1 — Calculer $D$ et $D_x$.**
Pour $\begin{cases} 2x + 3y = 5 \\ 4x + 6y = 12 \end{cases}$, on a $D = 2 \times 6 - 4 \times 3 = 12 - 12 = 0$. Puis :
$$D_x = 5 \times 6 - 12 \times 3 = 30 - 36 = -6 \neq 0.$$

**Étape 2 — Conclure sur le nombre de solutions.**
Comme $D = 0$ et $D_x \neq 0$, le système n'admet aucune solution. Les droites d'équations $2x + 3y = 5$ et $4x + 6y = 12$ (soit $2x + 3y = 6$) sont strictement parallèles.

**Étape 3 — Répondre à la question.**
Il n'existe aucun couple $(x\,;\,y)$ vérifiant les deux équations simultanément. Le nombre de couples solutions est donc $0$.

> **Conclusion.** Le nombre de couples solutions est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la condition de perpendicularité.**
Dans un repère orthonormé, deux droites non verticales de coefficients directeurs $m$ et $m'$ sont perpendiculaires si et seulement si $mm' = -1$. Cette condition n'est jamais celle du parallélisme, qui est $m = m'$.

**Étape 2 — Interpréter $mm' = -1$.**
Ici $mm' = -1$, donc les droites sont perpendiculaires. En particulier, $m$ et $m'$ sont non nuls et de signes contraires ; ils ne peuvent pas être égaux, donc les droites ne sont pas parallèles.

**Étape 3 — Éliminer les autres propositions.**
A et B supposent des droites parallèles ou confondues, ce qui imposerait $m = m'$ et non $mm' = -1$. D parle de droites sécantes non perpendiculaires, ce qui contredit $mm' = -1$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Elles sont perpendiculaires. ».`,
    r`**Étape 1 — Reconnaître un système à infinité de solutions.**
Les équations $x + y = 3$ et $2x + 2y = 6$ sont équivalentes, car la seconde est le double de la première. Les droites sont confondues et le système admet une infinité de couples solutions : tous les couples vérifiant $x + y = 3$.

**Étape 2 — Imposer $y = 1$.**
En remplaçant $y$ par $1$ dans l'équation $x + y = 3$ :
$$x + 1 = 3 \iff x = 2.$$
Le couple correspondant est $(2\,;\,1)$.

**Étape 3 — Vérifier dans les deux équations.**
Pour $(2\,;\,1)$ : $2 + 1 = 3$ et $2 \times 2 + 2 \times 1 = 4 + 2 = 6$. Le couple vérifie bien les deux équations ; l'abscisse cherchée est $2$.

> **Conclusion.** La valeur de $x$ est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $D = 0$, le système n'admet pas de solution unique : soit il n'a aucune solution, soit il a une infinité de solutions. L'affirmation « le système n'a pas de solution unique » est donc exacte. A est vraie.

**Étape 2 — Éliminer la proposition B et vérifier la proposition C.**
- B : $D = 0$ n'entraîne pas l'absence de solution. Par exemple, $x + y = 3$ et $2x + 2y = 6$ ont $D = 0$ et une infinité de solutions. B est fausse.
- C : si $D = D_x = D_y = 0$, les équations de droites sont proportionnelles : les droites sont confondues et le système a une infinité de solutions. C est vraie.

**Étape 3 — Éliminer la proposition D.**
Si $D \neq 0$, la règle du cours donne une unique solution $x = \frac{D_x}{D}$, $y = \frac{D_y}{D}$ ; le système ne peut pas avoir une infinité de solutions. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $D = 0$ signifie que le système n'a pas de solution unique. » et la proposition C : « Si $D = D_x = D_y = 0$, le système a une infinité de solutions. ».`,
    r`**Étape 1 — Analyser le système de la proposition A.**
Pour $\begin{cases} x + y = 2 \\ 2x + 2y = 4 \end{cases}$, on a $D = 1 \times 2 - 2 \times 1 = 0$. La deuxième équation est le double de la première : les deux équations sont équivalentes à $x + y = 2$. Le système admet donc une infinité de solutions, par exemple $(2\,;\,0)$, $(1\,;\,1)$ ou $(0\,;\,2)$.

**Étape 2 — Comparer avec l'affirmation de l'élève.**
L'élève affirme que $D = 0$ entraînerait l'absence de solution. Or le système A a $D = 0$ et possède des solutions : c'est un contre-exemple. A contredit donc l'affirmation.

**Étape 3 — Vérifier les autres propositions.**
- B : $D = 1 \times (-1) - 1 \times 1 = -2 \neq 0$.
- C : $D = 2 \times (-1) - 1 \times 1 = -3 \neq 0$.
- D : $D = 3 \times 1 - 1 \times 2 = 1 \neq 0$.
Les systèmes B, C et D ont un déterminant non nul : ils ne permettent pas de contredire l'affirmation. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{cases} x + y = 2 \\ 2x + 2y = 4 \end{cases}$ ».`,
    r`**Étape 1 — Calculer $D$ et $D_x$.**
Pour $\begin{cases} 3x + 2y = 4 \\ 6x + 4y = 9 \end{cases}$, on a :
$$D = 3 \times 4 - 6 \times 2 = 12 - 12 = 0.$$
$$D_x = 4 \times 4 - 9 \times 2 = 16 - 18 = -2 \neq 0.$$

**Étape 2 — Conclure sur le nombre de solutions.**
Comme $D = 0$ et $D_x \neq 0$, le système n'admet aucune solution. En effet, en multipliant la première équation par $2$, on obtient $6x + 4y = 8$, ce qui contredit $6x + 4y = 9$. Les droites sont strictement parallèles.

**Étape 3 — Répondre.**
Il n'existe aucun couple solution, donc le nombre de couples $(x\,;\,y)$ solutions est $0$.

> **Conclusion.** Le nombre de couples solutions est $\boxed{0}$.`,
    r`**Étape 1 — Lire les coefficients directeurs.**
La droite $d : y = 3x + 1$ a pour coefficient directeur $3$. La droite $d' : y = -\frac{1}{3}x + 2$ a pour coefficient directeur $-\frac{1}{3}$.

**Étape 2 — Calculer le produit.**
$$3 \times \left(-\frac{1}{3}\right) = -1.$$
Dans un repère orthonormé, deux droites non verticales sont perpendiculaires si et seulement si le produit de leurs coefficients directeurs vaut $-1$. C'est le cas ici.

**Étape 3 — Éliminer les autres propositions.**
Les coefficients directeurs sont différents ($3 \neq -\frac{1}{3}$), donc les droites ne sont ni parallèles ni confondues. De plus $mm' = -1$, donc elles ne sont pas seulement sécantes : elles sont perpendiculaires. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont perpendiculaires. ».`,
    r`**Étape 1 — Tester le couple dans la première équation.**
Le système est $\begin{cases} 3x - y = 5 \\ x + 2y = 5 \end{cases}$ et le couple proposé est $(x\,;\,y) = (2\,;\,1)$.
Première équation : $3 \times 2 - 1 = 6 - 1 = 5$. L'égalité est vraie : le couple vérifie la première équation.

**Étape 2 — Tester le couple dans la seconde équation.**
Deuxième équation : $2 + 2 \times 1 = 2 + 2 = 4 \neq 5$. L'égalité est fausse : le couple ne vérifie pas la deuxième équation.

**Étape 3 — Conclure.**
Le couple $(2\,;\,1)$ n'est pas solution du système : il ne vérifie qu'une seule des deux équations de départ. Il faut toujours tester le couple dans les deux équations.

> **Conclusion.** Le couple vérifie $\boxed{1}$ équation.`,
    r`**Étape 1 — Rappeler le critère de perpendicularité.**
Dans un repère orthonormé, deux droites non verticales de coefficients directeurs $m$ et $m'$ sont perpendiculaires si et seulement si $mm' = -1$.

**Étape 2 — Tester chaque couple.**
- A : $m = 2$ et $m' = -\frac{1}{2}$, donc $mm' = 2 \times (-\frac{1}{2}) = -1$ : perpendiculaires.
- B : $m = 3$ et $m' = 3$, donc $mm' = 9 \neq -1$ : parallèles, pas perpendiculaires.
- C : $m = -1$ et $m' = 1$, donc $mm' = -1$ : perpendiculaires.
- D : $m = \frac{1}{3}$ et $m' = -3$, donc $mm' = -1$ : perpendiculaires.

**Étape 3 — Conclure.**
Les couples des propositions A, C et D donnent des droites perpendiculaires ; B donne des droites parallèles.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $y = 2x + 1$ et $y = -\frac{1}{2}x + 4$ », la proposition C : « $y = -x + 1$ et $y = x - 3$ » et la proposition D : « $y = \frac{1}{3}x$ et $y = -3x + 2$ ».`,
    r`**Étape 1 — Comparer les coefficients directeurs.**
Les droites $d : y = 4x - 1$ et $d' : y = 4x + 3$ ont le même coefficient directeur $m = m' = 4$. Elles sont donc parallèles (ou confondues). Leur produit vaut $4 \times 4 = 16 \neq -1$ : elles ne sont pas perpendiculaires. L'égalité $mm' = -1$ ne doit jamais être confondue avec $m = m'$.

**Étape 2 — Comparer les ordonnées à l'origine.**
L'ordonnée à l'origine de $d$ vaut $-1$, celle de $d'$ vaut $3$. Comme $-1 \neq 3$, les droites ne sont pas confondues : elles sont parallèles distinctes et n'ont aucun point commun.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $mm' = 16 \neq -1$. B est fausse car les ordonnées à l'origine diffèrent. C est fausse car des droites parallèles distinctes ne se coupent pas. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Elles sont parallèles distinctes. ».`,
    r`**Étape 1 — Écrire la condition de perpendicularité.**
Dans un repère orthonormé, les droites non verticales $d : y = 2x + 1$ et $d' : y = mx + 3$ sont perpendiculaires si et seulement si :
$$2 \times m = -1.$$

**Étape 2 — Résoudre.**
$$m = -\frac{1}{2} = -0{,}5.$$

**Étape 3 — Vérifier.**
On a bien $2 \times (-0{,}5) = -1$. Les coefficients directeurs sont différents ($2 \neq -0{,}5$), donc les droites ne sont pas parallèles : elles sont bien perpendiculaires pour $m = -0{,}5$.

> **Conclusion.** La valeur de $m$ est $\boxed{-0.5}$.`,
    r`**Étape 1 — Calculer le déterminant $D$.**
Pour $\begin{cases} x + 2y = 3 \\ 2x + 4y = k \end{cases}$, on a $a = 1$, $b = 2$, $a' = 2$, $b' = 4$, donc :
$$D = 1 \times 4 - 2 \times 2 = 0.$$
Le système n'a donc jamais de solution unique : soit il n'a aucune solution, soit il a une infinité de solutions. Il faut regarder $D_x$ et $D_y$.

**Étape 2 — Calculer $D_x$ et $D_y$.**
$$D_x = 3 \times 4 - k \times 2 = 12 - 2k, \qquad D_y = 1 \times k - 2 \times 3 = k - 6.$$
Le système admet des solutions si et seulement si $D_x = D_y = 0$. Or $12 - 2k = 0 \iff k = 6$, et pour $k = 6$, $D_y = 6 - 6 = 0$.

**Étape 3 — Vérifier.**
Pour $k = 6$, la seconde équation $2x + 4y = 6$ est le double de la première $x + 2y = 3$ : les droites sont confondues et le système a une infinité de solutions. Pour $k \neq 6$, les droites sont strictement parallèles et il n'y a aucune solution. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $k = 6$ ».`,
    r`**Étape 1 — Tester le couple dans la première équation.**
Le système est $\begin{cases} 2x + 3y = 12 \\ x - y = 1 \end{cases}$ et le couple proposé est $(3\,;\,2)$.
Première équation : $2 \times 3 + 3 \times 2 = 6 + 6 = 12$. L'égalité est vraie.

**Étape 2 — Tester le couple dans la seconde équation.**
Deuxième équation : $3 - 2 = 1$. L'égalité est vraie.

**Étape 3 — Conclure.**
Le couple $(3\,;\,2)$ vérifie les deux équations de départ : c'est bien la solution du système. Il vérifie donc $2$ équations sur $2$.

> **Conclusion.** Le couple vérifie $\boxed{2}$ équations.`,
    r`**Étape 1 — Vérifier la proposition A et éliminer la proposition B.**
Dans un repère orthonormé, si deux droites non verticales vérifient $mm' = -1$, alors elles sont perpendiculaires. Deux droites perpendiculaires ne sont jamais parallèles (pour des droites parallèles, on a $m = m'$, donc $mm' = m^2 \geq 0$, ce qui ne peut pas valoir $-1$). A est vraie, B est fausse.

**Étape 2 — Vérifier la proposition C.**
$D = 0$ signifie « pas de solution unique » : le système peut avoir une infinité de solutions si $D = D_x = D_y = 0$, ce qui correspond à des droites confondues. Par exemple, $x + y = 2$ et $2x + 2y = 4$ conviennent. C est vraie.

**Étape 3 — Éliminer la proposition D.**
Un couple qui vérifie une seule équation n'est pas solution du système : il doit vérifier les deux équations simultanément. Par exemple, $(2\,;\,1)$ vérifie $3x - y = 5$ mais pas $x + 2y = 5$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans un repère orthonormé, si $mm' = -1$, les droites sont perpendiculaires et non parallèles. » et la proposition C : « Un système avec $D = 0$ peut avoir une infinité de solutions. ».`,
    r`**Étape 1 — Calculer le déterminant $D$.**
Pour $\begin{cases} (m + 1)x + 2y = 3 \\ 2x + y = 4 \end{cases}$, on a $a = m + 1$, $b = 2$, $a' = 2$, $b' = 1$, donc :
$$D = (m + 1) \times 1 - 2 \times 2 = m + 1 - 4 = m - 3.$$

**Étape 2 — Traduire « pas de solution unique ».**
Le système n'a pas de solution unique si et seulement si $D = 0$ (car si $D \neq 0$, il a exactement une solution). On résout :
$$m - 3 = 0 \iff m = 3.$$

**Étape 3 — Vérifier ce qui se passe pour $m = 3$.**
Pour $m = 3$, le système devient $\begin{cases} 4x + 2y = 3 \\ 2x + y = 4 \end{cases}$. En multipliant la seconde par $2$, on obtient $4x + 2y = 8$, ce qui contredit $4x + 2y = 3$. Les droites sont strictement parallèles : le système n'a aucune solution, donc pas de solution unique. La valeur $m = 3$ convient.

> **Conclusion.** La valeur de $m$ est $\boxed{3}$.`,
    r`**Étape 1 — Interpréter $D = 0$.**
L'élève trouve $D = 0$. Le système n'a donc pas de solution unique : soit il n'a aucune solution, soit il a une infinité de solutions. Pour trancher, il faut regarder $D_x$ et $D_y$.

**Étape 2 — Utiliser $D_x = 3 \neq 0$.**
Ici $D = 0$ et $D_x = 3 \neq 0$. La règle du cours indique que le système n'a aucune solution : les droites sont strictement parallèles. En effet, le membre de gauche des équations est proportionnel, mais les seconds membres ne le sont pas, ce qui rend les équations incompatibles.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $D = 0$ exclut une solution unique. C est fausse car il faudrait $D = D_x = D_y = 0$ pour avoir une infinité de solutions. D est fausse : les déterminants donnent une conclusion claire. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Le système n'a aucune solution. ».`,
    r`**Étape 1 — Tester le couple dans la seconde équation.**
Le système est $\begin{cases} 2x + ay = 5 \\ x - y = 1 \end{cases}$ et le couple $(2\,;\,1)$ est solution. Dans la seconde équation : $2 - 1 = 1$. L'égalité est vraie, quelle que soit la valeur de $a$.

**Étape 2 — Utiliser la première équation pour trouver $a$.**
En remplaçant $x$ par $2$ et $y$ par $1$ dans la première équation :
$$2 \times 2 + a \times 1 = 5 \iff 4 + a = 5 \iff a = 1.$$

**Étape 3 — Vérifier dans les deux équations.**
Pour $a = 1$, le système est $\begin{cases} 2x + y = 5 \\ x - y = 1 \end{cases}$. Pour $(2\,;\,1)$ : $2 \times 2 + 1 = 5$ et $2 - 1 = 1$. Le couple vérifie bien les deux équations de départ. La valeur de $a$ est $1$.

> **Conclusion.** La valeur de $a$ est $\boxed{1}$.`,
    r`**Étape 1 — Comparer les coefficients directeurs.**
On a $m = m' = -1$. Deux droites non verticales de même coefficient directeur sont parallèles (éventuellement confondues). Elles ne sont donc pas sécantes.

**Étape 2 — Tester la condition de perpendicularité.**
Le produit des coefficients directeurs vaut :
$$mm' = (-1) \times (-1) = 1 \neq -1.$$
La condition $mm' = -1$ n'est pas satisfaite : les droites ne sont pas perpendiculaires. L'affirmation A confond $mm' = -1$ avec $m = m' = -1$.

**Étape 3 — Distinguer parallèles et confondues.**
Si $p = p'$, les droites sont confondues ; si $p \neq p'$, elles sont strictement parallèles. Elles ne sont donc pas nécessairement confondues (C fausse). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont parallèles (éventuellement confondues), et non perpendiculaires. ».`,
    r`**Étape 1 — Vérifier la proposition A et éliminer la proposition D.**
$D = 0$ signifie que le système n'a pas de solution unique : il peut n'avoir aucune solution ou en avoir une infinité. A est vraie. D affirme que le système n'a aucune solution, ce qui est faux en général (prendre par exemple $x + y = 2$ et $2x + 2y = 4$). D est fausse.

**Étape 2 — Vérifier la proposition B.**
Dans un repère orthonormé, pour deux droites non verticales, la condition $mm' = -1$ est bien la condition de perpendicularité. B est vraie. Attention : elle ne doit jamais être utilisée pour conclure à des droites parallèles.

**Étape 3 — Vérifier la proposition C.**
Après avoir trouvé un couple $(x\,;\,y)$, on le remplace dans les deux équations de départ : si les deux égalités sont vraies, c'est une solution ; si une seule est fausse, ce n'est pas une solution. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dire que $D = 0$ signifie que le système n'a pas de solution unique. », la proposition B : « Dans un repère orthonormé, si $mm' = -1$, les deux droites sont perpendiculaires. » et la proposition C : « Après résolution, il faut vérifier le couple solution dans les deux équations de départ. ».`,
  ],
};
